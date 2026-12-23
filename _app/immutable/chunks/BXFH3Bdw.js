const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./BYXhIgl4.js","./ClJyjbNC.js"])))=>i.map(i=>d[i]);
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { d as Rh, a as z, f as Z, c as In, e as Zn } from "./YxHnCgn6.js";
import { o as Ar, a as il } from "./atb9ixuJ.js";
import { h as qi, aP as Ih, aX as Oh, aY as Lh, aZ as Fh, a_ as ou, Q as xr, q as Nh, Y as rc, a$ as Dh, r as M, b as Uh, m as Bh, aw as au, v as Br, u as $h, a8 as X, ae as Ft, w as l, a9 as F, b0 as Pt, p as St, B as Mt, t as ae, a as _t, c as I, s as R, x as ne, aL as Cn, f as rt, b1 as No, b2 as pi, y as Wh, ak as zh } from "./ClJyjbNC.js";
import { d as Qt, a as le, e as Kn, s as ie } from "./dUS97I7w.js";
import { i as Ee } from "./BW9A9M9w.js";
import { b as hn } from "./xghlidKw.js";
import { _ as Hh, p as yt, c as Vh } from "./Bxr59ScA.js";
import { t as Yh, s as bt, c as Cr } from "./DbZXpVoD.js";
import { d as qh, r as jh, c as Gh, C as ic, a as Xh, t as ys, p as Kh, D as Jh, b as Zh, P as Do } from "./DwoEiqi5.js";
import { s as de, r as rn, a as zr, b as Ln } from "./C3ibL9Ej.js";
import { e as st, i as Is } from "./BYXhIgl4.js";
import { i as lu } from "./DFYZYsRE.js";
let hS;
let __tla = (async () => {
  var _a2;
  function Uo(n, e = {}, t, r) {
    for (var i in t) {
      var o = t[i];
      e[i] !== o && (t[i] == null ? n.style.removeProperty(i) : n.style.setProperty(i, o, r));
    }
  }
  function Lt(n, e, t, r) {
    var i = n.__style;
    if (qi || i !== e) {
      var o = Yh(e, r);
      (!qi || o !== n.getAttribute("style")) && (o == null ? n.removeAttribute("style") : n.style.cssText = o), n.__style = e;
    } else r && (Array.isArray(r) ? (Uo(n, t == null ? void 0 : t[0], r[0]), Uo(n, t == null ? void 0 : t[1], r[1], "important")) : Uo(n, t, r));
    return r;
  }
  function Zi(n, e, t = false) {
    if (n.multiple) {
      if (e == null) return;
      if (!Oh(e)) return Lh();
      for (var r of n.options) r.selected = e.includes(Di(r));
      return;
    }
    for (r of n.options) {
      var i = Di(r);
      if (Fh(i, e)) {
        r.selected = true;
        return;
      }
    }
    (!t || e !== void 0) && (n.selectedIndex = -1);
  }
  function oo(n) {
    var e = new MutationObserver(() => {
      Zi(n, n.__value);
    });
    e.observe(n, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: [
        "value"
      ]
    }), Ih(() => {
      e.disconnect();
    });
  }
  function Qh(n, e, t = e) {
    var r = /* @__PURE__ */ new WeakSet(), i = true;
    ou(n, "change", (o) => {
      var c = o ? "[selected]" : ":checked", d;
      if (n.multiple) d = [].map.call(n.querySelectorAll(c), Di);
      else {
        var h = n.querySelector(c) ?? n.querySelector("option:not([disabled])");
        d = h && Di(h);
      }
      t(d), n.__value = d, xr !== null && r.add(xr);
    }), Nh(() => {
      var o = e();
      if (n === document.activeElement) {
        var c = xr;
        if (r.has(c)) return;
      }
      if (Zi(n, o, i), i && o === void 0) {
        var d = n.querySelector(":checked");
        d !== null && (o = Di(d), t(o));
      }
      n.__value = o, i = false;
    }), oo(n);
  }
  function Di(n) {
    return "__value" in n ? n.__value : n.value;
  }
  let Bo = null;
  function ep() {
    var _a3, _b2;
    if (Bo === null) {
      var n = Bh("select");
      n.innerHTML = Rh("<option><span>t</span></option>"), Bo = ((_b2 = (_a3 = n.firstChild) == null ? void 0 : _a3.firstChild) == null ? void 0 : _b2.nodeType) === 1;
    }
    return Bo;
  }
  function tp(n, e) {
    var t = qi;
    ep() || (rc(false), n.textContent = "", n.append(Dh("")));
    try {
      e();
    } finally {
      t && (qi ? M(n) : (rc(true), Uh(n)));
    }
  }
  function np(n, e, t = e) {
    var r = /* @__PURE__ */ new WeakSet();
    ou(n, "input", async (i) => {
      var o = i ? n.defaultValue : n.value;
      if (o = $o(n) ? Wo(o) : o, t(o), xr !== null && r.add(xr), await au(), o !== (o = e())) {
        var c = n.selectionStart, d = n.selectionEnd, h = n.value.length;
        if (n.value = o ?? "", d !== null) {
          var f = n.value.length;
          c === d && d === h && f > h ? (n.selectionStart = f, n.selectionEnd = f) : (n.selectionStart = c, n.selectionEnd = Math.min(d, f));
        }
      }
    }), (qi && n.defaultValue !== n.value || Br(e) == null && n.value) && (t($o(n) ? Wo(n.value) : n.value), xr !== null && r.add(xr)), $h(() => {
      var i = e();
      if (n === document.activeElement) {
        var o = xr;
        if (r.has(o)) return;
      }
      $o(n) && i === Wo(n.value) || n.type === "date" && !i && !n.value || i !== n.value && (n.value = i ?? "");
    });
  }
  function $o(n) {
    var e = n.type;
    return e === "number" || e === "range";
  }
  function Wo(n) {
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
  ], ao = "normal";
  function wi(n) {
    return Fr.find((e) => e.id === n) ?? Fr.find((e) => e.id === ao);
  }
  function cu(n) {
    const e = n.engineSpeed === 3 ? 1 : n.engineSpeed === 2 ? 0.3333333333333333 : 0.2;
    return n.ticksPerSecond * n.passes * e / (n.every ?? 1);
  }
  async function rp(n = {}) {
    var _a3, _b2, _c2, _d2, _e, _f2;
    var e;
    (function() {
      var _a4;
      function s(D) {
        D = D.split("-")[0];
        for (var K = D.split(".").slice(0, 3); K.length < 3; ) K.push("00");
        return K = K.map((fe, xe, _e2) => fe.padStart(2, "0")), K.join("");
      }
      var a = (D) => [
        D / 1e4 | 0,
        (D / 100 | 0) % 100,
        D % 100
      ].join("."), u = 2147483647, p = typeof process < "u" && ((_a4 = process.versions) == null ? void 0 : _a4.node) ? s(process.versions.node) : u;
      if (p < 180300) throw new Error(`This emscripten-generated code requires node v${a(180300)} (detected v${a(p)})`);
      var v = typeof navigator < "u" && navigator.userAgent;
      if (v) {
        var x = v.includes("Safari/") && !v.includes("Chrome/") && v.match(/Version\/(\d+\.?\d*\.?\d*)/) ? s(v.match(/Version\/(\d+\.?\d*\.?\d*)/)[1]) : u;
        if (x < 15e4) throw new Error(`This emscripten-generated code requires Safari v${a(15e4)} (detected v${x})`);
        var P = v.match(/Firefox\/(\d+(?:\.\d+)?)/) ? parseFloat(v.match(/Firefox\/(\d+(?:\.\d+)?)/)[1]) : u;
        if (P < 79) throw new Error(`This emscripten-generated code requires Firefox v79 (detected v${P})`);
        var O = v.match(/Chrome\/(\d+(?:\.\d+)?)/) ? parseFloat(v.match(/Chrome\/(\d+(?:\.\d+)?)/)[1]) : u;
        if (O < 85) throw new Error(`This emscripten-generated code requires Chrome v85 (detected v${O})`);
      }
    })();
    var t = n, r = !!globalThis.window, i = !!globalThis.WorkerGlobalScope, o = ((_b2 = (_a3 = globalThis.process) == null ? void 0 : _a3.versions) == null ? void 0 : _b2.node) && ((_c2 = globalThis.process) == null ? void 0 : _c2.type) != "renderer", c = !r && !o && !i;
    if (o) {
      const { createRequire: s } = await Hh(async () => {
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
        var x = "build/micropolisengine.data", P = "micropolisengine.data", O = t.locateFile ? t.locateFile(P, "") : P, D = v.remote_package_size;
        async function K(ge, Be) {
          if (u) {
            var et = d("fs").readFileSync(ge);
            return new Uint8Array(et).buffer;
          }
          t.dataFileDownloads || (t.dataFileDownloads = {});
          try {
            var vt = await fetch(ge);
          } catch (Yn) {
            throw new Error(`Network Error: ${ge}`, {
              e: Yn
            });
          }
          if (!vt.ok) throw new Error(`${vt.status}: ${vt.url}`);
          const ft = [], xt = vt.headers, Ut = Number(xt.get("Content-Length") || Be);
          let an = 0;
          t.setStatus && t.setStatus("Downloading data...");
          const En = vt.body.getReader();
          for (; ; ) {
            var { done: zt, value: Jr } = await En.read();
            if (zt) break;
            ft.push(Jr), an += Jr.length, t.dataFileDownloads[ge] = {
              loaded: an,
              total: Ut
            };
            let Yn = 0, vs = 0;
            for (const nc of Object.values(t.dataFileDownloads)) Yn += nc.loaded, vs += nc.total;
            t.setStatus && t.setStatus(`Downloading data... (${Yn}/${vs})`);
          }
          const Ai = new Uint8Array(ft.map((Yn) => Yn.length).reduce((Yn, vs) => Yn + vs, 0));
          let tc = 0;
          for (const Yn of ft) Ai.set(Yn, tc), tc += Yn.length;
          return Ai.buffer;
        }
        var fe, xe = t.getPreloadedPackage && t.getPreloadedPackage(O, D);
        xe || (fe = K(O, D));
        async function _e2(ge) {
          function Be(xt, Ut) {
            if (!xt) throw new Error(Ut);
          }
          ge.FS_createPath("/", "cities", true, true);
          for (var et of v.files) {
            var vt = et.filename;
            ge.addRunDependency(`fp ${vt}`);
          }
          async function ft(xt) {
            Be(xt, "Loading data file failed."), Be(xt.constructor.name === ArrayBuffer.name, "bad input to processPackageData " + xt.constructor.name);
            var Ut = new Uint8Array(xt);
            for (var an of v.files) {
              var En = an.filename, zt = Ut.subarray(an.start, an.end);
              ge.FS_createDataFile(En, null, zt, true, true, true), ge.removeRunDependency(`fp ${En}`);
            }
            ge.removeRunDependency("datafile_build/micropolisengine.data");
          }
          ge.addRunDependency("datafile_build/micropolisengine.data"), ge.preloadResults || (ge.preloadResults = {}), ge.preloadResults[x] = {
            fromCache: false
          }, xe || (xe = await fe), ft(xe);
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
    function y(s) {
      return t.locateFile ? t.locateFile(s, w) : w + s;
    }
    var k, _;
    if (o) {
      if (!(((_e = (_d2 = globalThis.process) == null ? void 0 : _d2.versions) == null ? void 0 : _e.node) && ((_f2 = globalThis.process) == null ? void 0 : _f2.type) != "renderer")) throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");
      var m = d("node:fs");
      b.startsWith("file:") && (w = d("node:path").dirname(d("node:url").fileURLToPath(b)) + "/"), _ = (a) => {
        a = C(a) ? new URL(a) : a;
        var u = m.readFileSync(a);
        return T(Buffer.isBuffer(u)), u;
      }, k = async (a, u = true) => {
        a = C(a) ? new URL(a) : a;
        var p = m.readFileSync(a, u ? void 0 : "utf8");
        return T(u ? Buffer.isBuffer(p) : typeof p == "string"), p;
      }, process.argv.length > 1 && process.argv[1].replace(/\\/g, "/"), process.argv.slice(2), f = (a, u) => {
        throw process.exitCode = a, u;
      };
    } else if (!c) if (r || i) {
      try {
        w = new URL(".", b).href;
      } catch {
      }
      if (!(globalThis.window || globalThis.WorkerGlobalScope)) throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");
      i && (_ = (s) => {
        var a = new XMLHttpRequest();
        return a.open("GET", s, false), a.responseType = "arraybuffer", a.send(null), new Uint8Array(a.response);
      }), k = async (s) => {
        T(!C(s), "readAsync does not work with file:// URLs");
        var a = await fetch(s, {
          credentials: "same-origin"
        });
        if (a.ok) return a.arrayBuffer();
        throw new Error(a.status + " : " + a.url);
      };
    } else throw new Error("environment detection error");
    var S = console.log.bind(console), A = console.error.bind(console);
    T(!c, "shell environment detected but not enabled at build time.  Add `shell` to `-sENVIRONMENT` to enable.");
    var E;
    globalThis.WebAssembly || A("no native wasm support detected");
    var N = false;
    function T(s, a) {
      s || he("Assertion failed" + (a ? ": " + a : ""));
    }
    var C = (s) => s.startsWith("file://");
    function B() {
      var s = Oo();
      T((s & 3) == 0), s == 0 && (s += 4), J[s >> 2] = 34821223, J[s + 4 >> 2] = 2310721022, J[0] = 1668509029;
    }
    function Q() {
      if (!N) {
        var s = Oo();
        s == 0 && (s += 4);
        var a = J[s >> 2], u = J[s + 4 >> 2];
        (a != 34821223 || u != 2310721022) && he(`Stack overflow! Stack cookie has been overwritten at ${tt(s)}, expected hex dwords 0x89BACDFE and 0x2135467, but received ${tt(u)} ${tt(a)}`), J[0] != 1668509029 && he("Runtime error: The application has corrupted its heap memory area (address zero)!");
      }
    }
    (() => {
      var s = new Int16Array(1), a = new Int8Array(s.buffer);
      s[0] = 25459, (a[0] !== 115 || a[1] !== 99) && he("Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)");
    })();
    function U(s) {
      Object.getOwnPropertyDescriptor(t, s) || Object.defineProperty(t, s, {
        configurable: true,
        set() {
          he(`Attempt to set \`Module.${s}\` after it has already been processed.  This can happen, for example, when code is injected via '--post-js' rather than '--pre-js'`);
        }
      });
    }
    function j(s) {
      return () => T(false, `call to '${s}' via reference taken before Wasm module initialization`);
    }
    function H(s) {
      Object.getOwnPropertyDescriptor(t, s) && he(`\`Module.${s}\` was supplied but \`${s}\` not included in INCOMING_MODULE_JS_API`);
    }
    function ce(s) {
      return s === "FS_createPath" || s === "FS_createDataFile" || s === "FS_createPreloadedFile" || s === "FS_preloadFile" || s === "FS_unlink" || s === "addRunDependency" || s === "FS_createLazyFile" || s === "FS_createDevice" || s === "removeRunDependency";
    }
    function re(s) {
      te(s);
    }
    function te(s) {
      Object.getOwnPropertyDescriptor(t, s) || Object.defineProperty(t, s, {
        configurable: true,
        get() {
          var a = `'${s}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)`;
          ce(s) && (a += ". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"), he(a);
        }
      });
    }
    var Oe, ke, Re = false;
    function pe() {
      var s = gs.buffer;
      Ne = new Int8Array(s), pt = new Int16Array(s), ot = new Uint8Array(s), t.HEAPU16 = me = new Uint16Array(s), Ke = new Int32Array(s), J = new Uint32Array(s), Ct = new Float32Array(s), ee = new Float64Array(s), Ye = new BigInt64Array(s), Qe = new BigUint64Array(s);
    }
    T(globalThis.Int32Array && globalThis.Float64Array && Int32Array.prototype.subarray && Int32Array.prototype.set, "JS engine does not provide full typed array support");
    function ye() {
      if (t.preRun) for (typeof t.preRun == "function" && (t.preRun = [
        t.preRun
      ]); t.preRun.length; ) We(t.preRun.shift());
      U("preRun"), lt(Te);
    }
    function be() {
      T(!Re), Re = true, Q(), !t.noFSInit && !g.initialized && g.init(), Kr.__wasm_call_ctors(), g.ignorePermissions = false;
    }
    function Fe() {
      if (Q(), t.postRun) for (typeof t.postRun == "function" && (t.postRun = [
        t.postRun
      ]); t.postRun.length; ) ue(t.postRun.shift());
      U("postRun"), lt(V);
    }
    function he(s) {
      var _a4;
      (_a4 = t.onAbort) == null ? void 0 : _a4.call(t, s), s = `Aborted(${s})`, A(s), N = true;
      var a = new WebAssembly.RuntimeError(s);
      throw ke == null ? void 0 : ke(a), a;
    }
    function Y(s, a) {
      return (...u) => {
        T(Re, `native function \`${s}\` called before runtime initialization`);
        var p = Kr[s];
        return T(p, `exported native function \`${s}\` not found`), T(u.length <= a, `native function \`${s}\` called with ${u.length} args but expects ${a}`), p(...u);
      };
    }
    var W;
    function se() {
      return t.locateFile ? y("micropolisengine.wasm") : new URL("" + new URL("../assets/micropolisengine.B441rtZA.wasm", import.meta.url).href, import.meta.url).href;
    }
    function ve(s) {
      if (s == W && E) return new Uint8Array(E);
      if (_) return _(s);
      throw "both async and sync fetching of the wasm failed";
    }
    async function Me(s) {
      if (!E) try {
        var a = await k(s);
        return new Uint8Array(a);
      } catch {
      }
      return ve(s);
    }
    async function $e(s, a) {
      try {
        var u = await Me(s), p = await WebAssembly.instantiate(u, a);
        return p;
      } catch (v) {
        A(`failed to asynchronously prepare wasm: ${v}`), C(s) && A(`warning: Loading from a file URI (${s}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`), he(v);
      }
    }
    async function we(s, a, u) {
      if (!s && !o) try {
        var p = fetch(a, {
          credentials: "same-origin"
        }), v = await WebAssembly.instantiateStreaming(p, u);
        return v;
      } catch (x) {
        A(`wasm streaming compile failed: ${x}`), A("falling back to ArrayBuffer instantiation");
      }
      return $e(a, u);
    }
    function Ve() {
      var s = {
        env: Ql,
        wasi_snapshot_preview1: Ql
      };
      return s;
    }
    async function nt() {
      function s(P, O) {
        return Kr = P.exports, Ph(Kr), pe(), Kr;
      }
      var a = t;
      function u(P) {
        return T(t === a, "the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?"), a = null, s(P.instance);
      }
      var p = Ve();
      if (t.instantiateWasm) return new Promise((P, O) => {
        try {
          t.instantiateWasm(p, (D, K) => {
            P(s(D, K));
          });
        } catch (D) {
          A(`Module.instantiateWasm callback failed with error: ${D}`), O(D);
        }
      });
      W ?? (W = se());
      var v = await we(E, W, p), x = u(v);
      return x;
    }
    class kt {
      constructor(a) {
        __publicField(this, "name", "ExitStatus");
        this.message = `Program terminated with exit(${a})`, this.status = a;
      }
    }
    var pt, Ke, Ye, Ne, Ct, ee, me, J, Qe, ot, lt = (s) => {
      for (; s.length > 0; ) s.shift()(t);
    }, V = [], ue = (s) => V.push(s), Te = [], We = (s) => Te.push(s), it = true;
    function tt(s) {
      return T(typeof s == "number", `ptrToString expects a number, got ${typeof s}`), s >>>= 0, "0x" + s.toString(16).padStart(8, "0");
    }
    var qe = (s) => {
      qe.shown || (qe.shown = {}), qe.shown[s] || (qe.shown[s] = 1, o && (s = "warning: " + s), A(s));
    }, Rt = globalThis.TextDecoder && new TextDecoder(), qt = (s, a, u, p) => {
      var v = a + u;
      if (p) return v;
      for (; s[a] && !(a >= v); ) ++a;
      return a;
    }, $t = (s, a = 0, u, p) => {
      var v = qt(s, a, u, p);
      if (v - a > 16 && s.buffer && Rt) return Rt.decode(s.subarray(a, v));
      for (var x = ""; a < v; ) {
        var P = s[a++];
        if (!(P & 128)) {
          x += String.fromCharCode(P);
          continue;
        }
        var O = s[a++] & 63;
        if ((P & 224) == 192) {
          x += String.fromCharCode((P & 31) << 6 | O);
          continue;
        }
        var D = s[a++] & 63;
        if ((P & 240) == 224 ? P = (P & 15) << 12 | O << 6 | D : ((P & 248) != 240 && qe(`Invalid UTF-8 leading byte ${tt(P)} encountered when deserializing a UTF-8 string in wasm memory to a JS string!`), P = (P & 7) << 18 | O << 12 | D << 6 | s[a++] & 63), P < 65536) x += String.fromCharCode(P);
        else {
          var K = P - 65536;
          x += String.fromCharCode(55296 | K >> 10, 56320 | K & 1023);
        }
      }
      return x;
    }, Vt = (s, a, u) => (T(typeof s == "number", `UTF8ToString expects a number (got ${typeof s})`), s ? $t(ot, s, a, u) : ""), Ge = (s, a, u, p) => he(`Assertion failed: ${Vt(s)}, at: ` + [
      a ? Vt(a) : "unknown filename",
      u,
      p ? Vt(p) : "unknown function"
    ]);
    class at {
      constructor(a) {
        this.excPtr = a, this.ptr = a - 24;
      }
      set_type(a) {
        J[this.ptr + 4 >> 2] = a;
      }
      get_type() {
        return J[this.ptr + 4 >> 2];
      }
      set_destructor(a) {
        J[this.ptr + 8 >> 2] = a;
      }
      get_destructor() {
        return J[this.ptr + 8 >> 2];
      }
      set_caught(a) {
        a = a ? 1 : 0, Ne[this.ptr + 12] = a;
      }
      get_caught() {
        return Ne[this.ptr + 12] != 0;
      }
      set_rethrown(a) {
        a = a ? 1 : 0, Ne[this.ptr + 13] = a;
      }
      get_rethrown() {
        return Ne[this.ptr + 13] != 0;
      }
      init(a, u) {
        this.set_adjusted_ptr(0), this.set_type(a), this.set_destructor(u);
      }
      set_adjusted_ptr(a) {
        J[this.ptr + 16 >> 2] = a;
      }
      get_adjusted_ptr() {
        return J[this.ptr + 16 >> 2];
      }
    }
    var On = (s, a, u) => {
      var p = new at(s);
      p.init(a, u), T(false, "Exception thrown, but exception catching is not enabled. Compile with -sNO_DISABLE_EXCEPTION_CATCHING or -sEXCEPTION_CATCHING_ALLOWED=[..] to catch.");
    }, pn = () => {
      T(Gt.varargs != null);
      var s = Ke[+Gt.varargs >> 2];
      return Gt.varargs += 4, s;
    }, mn = pn, Xe = {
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
        var a = Xe.isAbs(s), u = s.slice(-1) === "/";
        return s = Xe.normalizeArray(s.split("/").filter((p) => !!p), !a).join("/"), !s && !a && (s = "."), s && u && (s += "/"), (a ? "/" : "") + s;
      },
      dirname: (s) => {
        var a = Xe.splitPath(s), u = a[0], p = a[1];
        return !u && !p ? "." : (p && (p = p.slice(0, -1)), u + p);
      },
      basename: (s) => s && s.match(/([^\/]+|\/)\/*$/)[1],
      join: (...s) => Xe.normalize(s.join("/")),
      join2: (s, a) => Xe.normalize(s + "/" + a)
    }, cn = () => {
      if (o) {
        var s = d("node:crypto");
        return (a) => s.randomFillSync(a);
      }
      return (a) => (crypto.getRandomValues(a), 0);
    }, gn = (s) => (gn = cn())(s), en = {
      resolve: (...s) => {
        for (var a = "", u = false, p = s.length - 1; p >= -1 && !u; p--) {
          var v = p >= 0 ? s[p] : g.cwd();
          if (typeof v != "string") throw new TypeError("Arguments to path.resolve must be strings");
          if (!v) return "";
          a = v + "/" + a, u = Xe.isAbs(v);
        }
        return a = Xe.normalizeArray(a.split("/").filter((x) => !!x), !u).join("/"), (u ? "/" : "") + a || ".";
      },
      relative: (s, a) => {
        s = en.resolve(s).slice(1), a = en.resolve(a).slice(1);
        function u(K) {
          for (var fe = 0; fe < K.length && K[fe] === ""; fe++) ;
          for (var xe = K.length - 1; xe >= 0 && K[xe] === ""; xe--) ;
          return fe > xe ? [] : K.slice(fe, xe - fe + 1);
        }
        for (var p = u(s.split("/")), v = u(a.split("/")), x = Math.min(p.length, v.length), P = x, O = 0; O < x; O++) if (p[O] !== v[O]) {
          P = O;
          break;
        }
        for (var D = [], O = P; O < p.length; O++) D.push("..");
        return D = D.concat(v.slice(P)), D.join("/");
      }
    }, bn = [], vn = (s) => {
      for (var a = 0, u = 0; u < s.length; ++u) {
        var p = s.charCodeAt(u);
        p <= 127 ? a++ : p <= 2047 ? a += 2 : p >= 55296 && p <= 57343 ? (a += 4, ++u) : a += 3;
      }
      return a;
    }, Wn = (s, a, u, p) => {
      if (T(typeof s == "string", `stringToUTF8Array expects a string (got ${typeof s})`), !(p > 0)) return 0;
      for (var v = u, x = u + p - 1, P = 0; P < s.length; ++P) {
        var O = s.codePointAt(P);
        if (O <= 127) {
          if (u >= x) break;
          a[u++] = O;
        } else if (O <= 2047) {
          if (u + 1 >= x) break;
          a[u++] = 192 | O >> 6, a[u++] = 128 | O & 63;
        } else if (O <= 65535) {
          if (u + 2 >= x) break;
          a[u++] = 224 | O >> 12, a[u++] = 128 | O >> 6 & 63, a[u++] = 128 | O & 63;
        } else {
          if (u + 3 >= x) break;
          O > 1114111 && qe(`Invalid Unicode code point ${tt(O)} encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF).`), a[u++] = 240 | O >> 18, a[u++] = 128 | O >> 12 & 63, a[u++] = 128 | O >> 6 & 63, a[u++] = 128 | O & 63, P++;
        }
      }
      return a[u] = 0, u - v;
    }, nr = (s, a, u) => {
      var p = vn(s) + 1, v = new Array(p), x = Wn(s, v, 0, v.length);
      return v.length = x, v;
    }, pr = () => {
      var _a4;
      if (!bn.length) {
        var s = null;
        if (o) {
          var a = 256, u = Buffer.alloc(a), p = 0, v = process.stdin.fd;
          try {
            p = m.readSync(v, u, 0, a);
          } catch (x) {
            if (x.toString().includes("EOF")) p = 0;
            else throw x;
          }
          p > 0 && (s = u.slice(0, p).toString("utf-8"));
        } else ((_a4 = globalThis.window) == null ? void 0 : _a4.prompt) && (s = window.prompt("Input: "), s !== null && (s += `
`));
        if (!s) return null;
        bn = nr(s);
      }
      return bn.shift();
    }, Sn = {
      ttys: [],
      init() {
      },
      shutdown() {
      },
      register(s, a) {
        Sn.ttys[s] = {
          input: [],
          output: [],
          ops: a
        }, g.registerDevice(s, Sn.stream_ops);
      },
      stream_ops: {
        open(s) {
          var a = Sn.ttys[s.node.rdev];
          if (!a) throw new g.ErrnoError(43);
          s.tty = a, s.seekable = false;
        },
        close(s) {
          s.tty.ops.fsync(s.tty);
        },
        fsync(s) {
          s.tty.ops.fsync(s.tty);
        },
        read(s, a, u, p, v) {
          if (!s.tty || !s.tty.ops.get_char) throw new g.ErrnoError(60);
          for (var x = 0, P = 0; P < p; P++) {
            var O;
            try {
              O = s.tty.ops.get_char(s.tty);
            } catch {
              throw new g.ErrnoError(29);
            }
            if (O === void 0 && x === 0) throw new g.ErrnoError(6);
            if (O == null) break;
            x++, a[u + P] = O;
          }
          return x && (s.node.atime = Date.now()), x;
        },
        write(s, a, u, p, v) {
          if (!s.tty || !s.tty.ops.put_char) throw new g.ErrnoError(60);
          try {
            for (var x = 0; x < p; x++) s.tty.ops.put_char(s.tty, a[u + x]);
          } catch {
            throw new g.ErrnoError(29);
          }
          return p && (s.node.mtime = s.node.ctime = Date.now()), x;
        }
      },
      default_tty_ops: {
        get_char(s) {
          return pr();
        },
        put_char(s, a) {
          a === null || a === 10 ? (S($t(s.output)), s.output = []) : a != 0 && s.output.push(a);
        },
        fsync(s) {
          var _a4;
          ((_a4 = s.output) == null ? void 0 : _a4.length) > 0 && (S($t(s.output)), s.output = []);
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
          a === null || a === 10 ? (A($t(s.output)), s.output = []) : a != 0 && s.output.push(a);
        },
        fsync(s) {
          var _a4;
          ((_a4 = s.output) == null ? void 0 : _a4.length) > 0 && (A($t(s.output)), s.output = []);
        }
      }
    }, ct = (s) => {
      he("internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported");
    }, Se = {
      ops_table: null,
      mount(s) {
        return Se.createNode(null, "/", 16895, 0);
      },
      createNode(s, a, u, p) {
        if (g.isBlkdev(u) || g.isFIFO(u)) throw new g.ErrnoError(63);
        Se.ops_table || (Se.ops_table = {
          dir: {
            node: {
              getattr: Se.node_ops.getattr,
              setattr: Se.node_ops.setattr,
              lookup: Se.node_ops.lookup,
              mknod: Se.node_ops.mknod,
              rename: Se.node_ops.rename,
              unlink: Se.node_ops.unlink,
              rmdir: Se.node_ops.rmdir,
              readdir: Se.node_ops.readdir,
              symlink: Se.node_ops.symlink
            },
            stream: {
              llseek: Se.stream_ops.llseek
            }
          },
          file: {
            node: {
              getattr: Se.node_ops.getattr,
              setattr: Se.node_ops.setattr
            },
            stream: {
              llseek: Se.stream_ops.llseek,
              read: Se.stream_ops.read,
              write: Se.stream_ops.write,
              mmap: Se.stream_ops.mmap,
              msync: Se.stream_ops.msync
            }
          },
          link: {
            node: {
              getattr: Se.node_ops.getattr,
              setattr: Se.node_ops.setattr,
              readlink: Se.node_ops.readlink
            },
            stream: {}
          },
          chrdev: {
            node: {
              getattr: Se.node_ops.getattr,
              setattr: Se.node_ops.setattr
            },
            stream: g.chrdev_stream_ops
          }
        });
        var v = g.createNode(s, a, u, p);
        return g.isDir(v.mode) ? (v.node_ops = Se.ops_table.dir.node, v.stream_ops = Se.ops_table.dir.stream, v.contents = {}) : g.isFile(v.mode) ? (v.node_ops = Se.ops_table.file.node, v.stream_ops = Se.ops_table.file.stream, v.usedBytes = 0, v.contents = Se.emptyFileContents ?? (Se.emptyFileContents = new Uint8Array(0))) : g.isLink(v.mode) ? (v.node_ops = Se.ops_table.link.node, v.stream_ops = Se.ops_table.link.stream) : g.isChrdev(v.mode) && (v.node_ops = Se.ops_table.chrdev.node, v.stream_ops = Se.ops_table.chrdev.stream), v.atime = v.mtime = v.ctime = Date.now(), s && (s.contents[a] = v, s.atime = s.mtime = s.ctime = v.atime), v;
      },
      getFileDataAsTypedArray(s) {
        return T(g.isFile(s.mode), "getFileDataAsTypedArray called on non-file"), s.contents.subarray(0, s.usedBytes);
      },
      expandFileStorage(s, a) {
        var u = s.contents.length;
        if (!(u >= a)) {
          var p = 1024 * 1024;
          a = Math.max(a, u * (u < p ? 2 : 1.125) >>> 0), u && (a = Math.max(a, 256));
          var v = Se.getFileDataAsTypedArray(s);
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
          return a.dev = g.isChrdev(s.mode) ? s.id : 1, a.ino = s.id, a.mode = s.mode, a.nlink = 1, a.uid = 0, a.gid = 0, a.rdev = s.rdev, g.isDir(s.mode) ? a.size = 4096 : g.isFile(s.mode) ? a.size = s.usedBytes : g.isLink(s.mode) ? a.size = s.link.length : a.size = 0, a.atime = new Date(s.atime), a.mtime = new Date(s.mtime), a.ctime = new Date(s.ctime), a.blksize = 4096, a.blocks = Math.ceil(a.size / a.blksize), a;
        },
        setattr(s, a) {
          for (const u of [
            "mode",
            "atime",
            "mtime",
            "ctime"
          ]) a[u] != null && (s[u] = a[u]);
          a.size !== void 0 && Se.resizeFileStorage(s, a.size);
        },
        lookup(s, a) {
          throw new g.ErrnoError(44);
        },
        mknod(s, a, u, p) {
          return Se.createNode(s, a, u, p);
        },
        rename(s, a, u) {
          var p;
          try {
            p = g.lookupNode(a, u);
          } catch {
          }
          if (p) {
            if (g.isDir(s.mode)) for (var v in p.contents) throw new g.ErrnoError(55);
            g.hashRemoveNode(p);
          }
          delete s.parent.contents[s.name], a.contents[u] = s, s.name = u, a.ctime = a.mtime = s.parent.ctime = s.parent.mtime = Date.now();
        },
        unlink(s, a) {
          delete s.contents[a], s.ctime = s.mtime = Date.now();
        },
        rmdir(s, a) {
          var u = g.lookupNode(s, a);
          for (var p in u.contents) throw new g.ErrnoError(55);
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
          var p = Se.createNode(s, a, 41471, 0);
          return p.link = u, p;
        },
        readlink(s) {
          if (!g.isLink(s.mode)) throw new g.ErrnoError(28);
          return s.link;
        }
      },
      stream_ops: {
        read(s, a, u, p, v) {
          var x = s.node.contents;
          if (v >= s.node.usedBytes) return 0;
          var P = Math.min(s.node.usedBytes - v, p);
          return T(P >= 0), a.set(x.subarray(v, v + P), u), P;
        },
        write(s, a, u, p, v, x) {
          if (T(a.subarray, "FS.write expects a TypedArray"), a.buffer === Ne.buffer && (x = false), !p) return 0;
          var P = s.node;
          return P.mtime = P.ctime = Date.now(), x ? (T(v === 0, "canOwn must imply no weird position inside the file"), P.contents = a.subarray(u, u + p), P.usedBytes = p) : P.usedBytes === 0 && v === 0 ? (P.contents = a.slice(u, u + p), P.usedBytes = p) : (Se.expandFileStorage(P, v + p), P.contents.set(a.subarray(u, u + p), v), P.usedBytes = Math.max(P.usedBytes, v + p)), p;
        },
        llseek(s, a, u) {
          var p = a;
          if (u === 1 ? p += s.position : u === 2 && g.isFile(s.node.mode) && (p += s.node.usedBytes), p < 0) throw new g.ErrnoError(28);
          return p;
        },
        mmap(s, a, u, p, v) {
          if (!g.isFile(s.node.mode)) throw new g.ErrnoError(43);
          var x, P, O = s.node.contents;
          if (!(v & 2) && O.buffer === Ne.buffer) P = false, x = O.byteOffset;
          else {
            if (P = true, x = ct(), !x) throw new g.ErrnoError(48);
            O && ((u > 0 || u + a < O.length) && (O.subarray ? O = O.subarray(u, u + a) : O = Array.prototype.slice.call(O, u, u + a)), Ne.set(O, x));
          }
          return {
            ptr: x,
            allocated: P
          };
        },
        msync(s, a, u, p, v) {
          return Se.stream_ops.write(s, a, 0, p, u, false), 0;
        }
      }
    }, Wt = (s) => {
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
    }, sn = (s) => (typeof s == "string" && (s = nr(s)), s.subarray || (s = new Uint8Array(s)), s), tn = (s, a) => {
      var u = 0;
      return s && (u |= 365), a && (u |= 146), u;
    }, $ = (s) => Vt(Jl(s)), G = {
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
    }, Ae = async (s) => {
      var a = await k(s);
      return T(a, `Loading data file "${s}" failed (no arrayBuffer).`), new Uint8Array(a);
    }, De = (...s) => g.createDataFile(...s), je = (s) => {
      for (var a = s; ; ) {
        if (!ut[s]) return s;
        s = a + Math.random();
      }
    }, Ie = 0, mt = null, ut = {}, Dt = null, un = (s) => {
      var _a4;
      if (Ie--, (_a4 = t.monitorRunDependencies) == null ? void 0 : _a4.call(t, Ie), T(s, "removeRunDependency requires an ID"), T(ut[s]), delete ut[s], Ie == 0 && (Dt !== null && (clearInterval(Dt), Dt = null), mt)) {
        var a = mt;
        mt = null, a();
      }
    }, _n = (s) => {
      var _a4, _b3;
      Ie++, (_a4 = t.monitorRunDependencies) == null ? void 0 : _a4.call(t, Ie), T(s, "addRunDependency requires an ID"), T(!ut[s]), ut[s] = 1, Dt === null && globalThis.setInterval && (Dt = setInterval(() => {
        if (N) {
          clearInterval(Dt), Dt = null;
          return;
        }
        var a = false;
        for (var u in ut) a || (a = true, A("still waiting on run dependencies:")), A(`dependency: ${u}`);
        a && A("(end of list)");
      }, 1e4), (_b3 = Dt.unref) == null ? void 0 : _b3.call(Dt));
    }, Fn = [], jt = async (s, a) => {
      typeof Browser < "u" && Browser.init();
      for (var u of Fn) if (u.canHandle(a)) return T(u.handle.constructor.name === "AsyncFunction", "Filesystem plugin handlers must be async functions (See #24914)"), u.handle(s, a);
      return s;
    }, nn = async (s, a, u, p, v, x, P, O) => {
      var D = a ? en.resolve(Xe.join2(s, a)) : s, K = je(`cp ${D}`);
      _n(K);
      try {
        var fe = u;
        typeof u == "string" && (fe = await Ae(u)), fe = await jt(fe, D), O == null ? void 0 : O(), x || De(s, a, fe, p, v, P);
      } finally {
        un(K);
      }
    }, Ht = (s, a, u, p, v, x, P, O, D, K) => {
      nn(s, a, u, p, v, O, D, K).then(x).catch(P);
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
          super(Re ? $(s) : "");
          __publicField(this, "name", "ErrnoError");
          this.errno = s;
          for (var a in G) if (G[a] === s) {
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
          s || (s = this), this.parent = s, this.mount = s.mount, this.id = g.nextInode++, this.name = a, this.mode = u, this.rdev = p, this.atime = this.mtime = this.ctime = Date.now();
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
      lookupPath(s, a = {}) {
        if (!s) throw new g.ErrnoError(44);
        a.follow_mount ?? (a.follow_mount = true), Xe.isAbs(s) || (s = g.cwd() + "/" + s);
        e: for (var u = 0; u < 40; u++) {
          for (var p = s.split("/").filter((K) => !!K), v = g.root, x = "/", P = 0; P < p.length; P++) {
            var O = P === p.length - 1;
            if (O && a.parent) break;
            if (p[P] !== ".") {
              if (p[P] === "..") {
                if (x = Xe.dirname(x), g.isRoot(v)) {
                  s = x + "/" + p.slice(P + 1).join("/"), u--;
                  continue e;
                } else v = v.parent;
                continue;
              }
              x = Xe.join2(x, p[P]);
              try {
                v = g.lookupNode(v, p[P]);
              } catch (K) {
                if ((K == null ? void 0 : K.errno) === 44 && O && a.noent_okay) return {
                  path: x
                };
                throw K;
              }
              if (g.isMountpoint(v) && (!O || a.follow_mount) && (v = v.mounted.root), g.isLink(v.mode) && (!O || a.follow)) {
                if (!v.node_ops.readlink) throw new g.ErrnoError(52);
                var D = v.node_ops.readlink(v);
                Xe.isAbs(D) || (D = Xe.dirname(x) + "/" + D), s = D + "/" + p.slice(P + 1).join("/");
                continue e;
              }
            }
          }
          return {
            path: x,
            node: v
          };
        }
        throw new g.ErrnoError(32);
      },
      getPath(s) {
        for (var a; ; ) {
          if (g.isRoot(s)) {
            var u = s.mount.mountpoint;
            return a ? u[u.length - 1] !== "/" ? `${u}/${a}` : u + a : u;
          }
          a = a ? `${s.name}/${a}` : s.name, s = s.parent;
        }
      },
      hashName(s, a) {
        for (var u = 0, p = 0; p < a.length; p++) u = (u << 5) - u + a.charCodeAt(p) | 0;
        return (s + u >>> 0) % g.nameTable.length;
      },
      hashAddNode(s) {
        var a = g.hashName(s.parent.id, s.name);
        s.name_next = g.nameTable[a], g.nameTable[a] = s;
      },
      hashRemoveNode(s) {
        var a = g.hashName(s.parent.id, s.name);
        if (g.nameTable[a] === s) g.nameTable[a] = s.name_next;
        else for (var u = g.nameTable[a]; u; ) {
          if (u.name_next === s) {
            u.name_next = s.name_next;
            break;
          }
          u = u.name_next;
        }
      },
      lookupNode(s, a) {
        var u = g.mayLookup(s);
        if (u) throw new g.ErrnoError(u);
        for (var p = g.hashName(s.id, a), v = g.nameTable[p]; v; v = v.name_next) {
          var x = v.name;
          if (v.parent.id === s.id && x === a) return v;
        }
        return g.lookup(s, a);
      },
      createNode(s, a, u, p) {
        T(typeof s == "object");
        var v = new g.FSNode(s, a, u, p);
        return g.hashAddNode(v), v;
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
        var a = [
          "r",
          "w",
          "rw"
        ][s & 3];
        return s & 512 && (a += "w"), a;
      },
      nodePermissions(s, a) {
        return g.ignorePermissions ? 0 : a.includes("r") && !(s.mode & 292) || a.includes("w") && !(s.mode & 146) || a.includes("x") && !(s.mode & 73) ? 2 : 0;
      },
      mayLookup(s) {
        if (!g.isDir(s.mode)) return 54;
        var a = g.nodePermissions(s, "x");
        return a || (s.node_ops.lookup ? 0 : 2);
      },
      mayCreate(s, a) {
        if (!g.isDir(s.mode)) return 54;
        try {
          var u = g.lookupNode(s, a);
          return 20;
        } catch {
        }
        return g.nodePermissions(s, "wx");
      },
      mayDelete(s, a, u) {
        var p;
        try {
          p = g.lookupNode(s, a);
        } catch (x) {
          return x.errno;
        }
        var v = g.nodePermissions(s, "wx");
        if (v) return v;
        if (u) {
          if (!g.isDir(p.mode)) return 54;
          if (g.isRoot(p) || g.getPath(p) === g.cwd()) return 10;
        } else if (g.isDir(p.mode)) return 31;
        return 0;
      },
      mayOpen(s, a) {
        if (!s) return 44;
        if (g.isLink(s.mode)) return 32;
        var u = g.flagsToPermissionString(a);
        return g.isDir(s.mode) && (u !== "r" || a & 576) ? 31 : g.nodePermissions(s, u);
      },
      checkOpExists(s, a) {
        if (!s) throw new g.ErrnoError(a);
        return s;
      },
      MAX_OPEN_FDS: 4096,
      nextfd() {
        for (var s = 0; s <= g.MAX_OPEN_FDS; s++) if (!g.streams[s]) return s;
        throw new g.ErrnoError(33);
      },
      getStreamChecked(s) {
        var a = g.getStream(s);
        if (!a) throw new g.ErrnoError(8);
        return a;
      },
      getStream: (s) => g.streams[s],
      createStream(s, a = -1) {
        return T(a >= -1), s = Object.assign(new g.FSStream(), s), a == -1 && (a = g.nextfd()), s.fd = a, g.streams[a] = s, s;
      },
      closeStream(s) {
        g.streams[s] = null;
      },
      dupStream(s, a = -1) {
        var _a4, _b3;
        var u = g.createStream(s, a);
        return (_b3 = (_a4 = u.stream_ops) == null ? void 0 : _a4.dup) == null ? void 0 : _b3.call(_a4, u), u;
      },
      doSetAttr(s, a, u) {
        var p = s == null ? void 0 : s.stream_ops.setattr, v = p ? s : a;
        p ?? (p = a.node_ops.setattr), g.checkOpExists(p, 63), p(v, u);
      },
      chrdev_stream_ops: {
        open(s) {
          var _a4, _b3;
          var a = g.getDevice(s.node.rdev);
          s.stream_ops = a.stream_ops, (_b3 = (_a4 = s.stream_ops).open) == null ? void 0 : _b3.call(_a4, s);
        },
        llseek() {
          throw new g.ErrnoError(70);
        }
      },
      major: (s) => s >> 8,
      minor: (s) => s & 255,
      makedev: (s, a) => s << 8 | a,
      registerDevice(s, a) {
        g.devices[s] = {
          stream_ops: a
        };
      },
      getDevice: (s) => g.devices[s],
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
        typeof s == "function" && (a = s, s = false), g.syncFSRequests++, g.syncFSRequests > 1 && A(`warning: ${g.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);
        var u = g.getMounts(g.root.mount), p = 0;
        function v(O) {
          return T(g.syncFSRequests > 0), g.syncFSRequests--, a(O);
        }
        function x(O) {
          if (O) return x.errored ? void 0 : (x.errored = true, v(O));
          ++p >= u.length && v(null);
        }
        for (var P of u) P.type.syncfs ? P.type.syncfs(P, s, x) : x(null);
      },
      mount(s, a, u) {
        if (typeof s == "string") throw s;
        var p = u === "/", v = !u, x;
        if (p && g.root) throw new g.ErrnoError(10);
        if (!p && !v) {
          var P = g.lookupPath(u, {
            follow_mount: false
          });
          if (u = P.path, x = P.node, g.isMountpoint(x)) throw new g.ErrnoError(10);
          if (!g.isDir(x.mode)) throw new g.ErrnoError(54);
        }
        var O = {
          type: s,
          opts: a,
          mountpoint: u,
          mounts: []
        }, D = s.mount(O);
        return D.mount = O, O.root = D, p ? g.root = D : x && (x.mounted = O, x.mount && x.mount.mounts.push(O)), D;
      },
      unmount(s) {
        var a = g.lookupPath(s, {
          follow_mount: false
        });
        if (!g.isMountpoint(a.node)) throw new g.ErrnoError(28);
        var u = a.node, p = u.mounted, v = g.getMounts(p);
        for (var [x, P] of Object.entries(g.nameTable)) for (; P; ) {
          var O = P.name_next;
          v.includes(P.mount) && g.destroyNode(P), P = O;
        }
        u.mounted = null;
        var D = u.mount.mounts.indexOf(p);
        T(D !== -1), u.mount.mounts.splice(D, 1);
      },
      lookup(s, a) {
        return s.node_ops.lookup(s, a);
      },
      mknod(s, a, u) {
        var p = g.lookupPath(s, {
          parent: true
        }), v = p.node, x = Xe.basename(s);
        if (!x) throw new g.ErrnoError(28);
        if (x === "." || x === "..") throw new g.ErrnoError(20);
        var P = g.mayCreate(v, x);
        if (P) throw new g.ErrnoError(P);
        if (!v.node_ops.mknod) throw new g.ErrnoError(63);
        return v.node_ops.mknod(v, x, a, u);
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
        var a = {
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
        return s.node_ops.statfs && Object.assign(a, s.node_ops.statfs(s.mount.opts.root)), a;
      },
      create(s, a = 438) {
        return a &= 4095, a |= 32768, g.mknod(s, a, 0);
      },
      mkdir(s, a = 511) {
        return a &= 1023, a |= 16384, g.mknod(s, a, 0);
      },
      mkdirTree(s, a) {
        var u = s.split("/"), p = "";
        for (var v of u) if (v) {
          (p || Xe.isAbs(s)) && (p += "/"), p += v;
          try {
            g.mkdir(p, a);
          } catch (x) {
            if (x.errno != 20) throw x;
          }
        }
      },
      mkdev(s, a, u) {
        return typeof u > "u" && (u = a, a = 438), a |= 8192, g.mknod(s, a, u);
      },
      symlink(s, a) {
        if (!en.resolve(s)) throw new g.ErrnoError(44);
        var u = g.lookupPath(a, {
          parent: true
        }), p = u.node;
        if (!p) throw new g.ErrnoError(44);
        var v = Xe.basename(a), x = g.mayCreate(p, v);
        if (x) throw new g.ErrnoError(x);
        if (!p.node_ops.symlink) throw new g.ErrnoError(63);
        return p.node_ops.symlink(p, v, s);
      },
      rename(s, a) {
        var u = Xe.dirname(s), p = Xe.dirname(a), v = Xe.basename(s), x = Xe.basename(a), P, O, D;
        if (P = g.lookupPath(s, {
          parent: true
        }), O = P.node, P = g.lookupPath(a, {
          parent: true
        }), D = P.node, !O || !D) throw new g.ErrnoError(44);
        if (O.mount !== D.mount) throw new g.ErrnoError(75);
        var K = g.lookupNode(O, v), fe = en.relative(s, p);
        if (fe.charAt(0) !== ".") throw new g.ErrnoError(28);
        if (fe = en.relative(a, u), fe.charAt(0) !== ".") throw new g.ErrnoError(55);
        var xe;
        try {
          xe = g.lookupNode(D, x);
        } catch {
        }
        if (K !== xe) {
          var _e2 = g.isDir(K.mode), ge = g.mayDelete(O, v, _e2);
          if (ge) throw new g.ErrnoError(ge);
          if (ge = xe ? g.mayDelete(D, x, _e2) : g.mayCreate(D, x), ge) throw new g.ErrnoError(ge);
          if (!O.node_ops.rename) throw new g.ErrnoError(63);
          if (g.isMountpoint(K) || xe && g.isMountpoint(xe)) throw new g.ErrnoError(10);
          if (D !== O && (ge = g.nodePermissions(O, "w"), ge)) throw new g.ErrnoError(ge);
          g.hashRemoveNode(K);
          try {
            O.node_ops.rename(K, D, x), K.parent = D;
          } catch (Be) {
            throw Be;
          } finally {
            g.hashAddNode(K);
          }
        }
      },
      rmdir(s) {
        var a = g.lookupPath(s, {
          parent: true
        }), u = a.node, p = Xe.basename(s), v = g.lookupNode(u, p), x = g.mayDelete(u, p, true);
        if (x) throw new g.ErrnoError(x);
        if (!u.node_ops.rmdir) throw new g.ErrnoError(63);
        if (g.isMountpoint(v)) throw new g.ErrnoError(10);
        u.node_ops.rmdir(u, p), g.destroyNode(v);
      },
      readdir(s) {
        var a = g.lookupPath(s, {
          follow: true
        }), u = a.node, p = g.checkOpExists(u.node_ops.readdir, 54);
        return p(u);
      },
      unlink(s) {
        var a = g.lookupPath(s, {
          parent: true
        }), u = a.node;
        if (!u) throw new g.ErrnoError(44);
        var p = Xe.basename(s), v = g.lookupNode(u, p), x = g.mayDelete(u, p, false);
        if (x) throw new g.ErrnoError(x);
        if (!u.node_ops.unlink) throw new g.ErrnoError(63);
        if (g.isMountpoint(v)) throw new g.ErrnoError(10);
        u.node_ops.unlink(u, p), g.destroyNode(v);
      },
      readlink(s) {
        var a = g.lookupPath(s), u = a.node;
        if (!u) throw new g.ErrnoError(44);
        if (!u.node_ops.readlink) throw new g.ErrnoError(28);
        return u.node_ops.readlink(u);
      },
      stat(s, a) {
        var u = g.lookupPath(s, {
          follow: !a
        }), p = u.node, v = g.checkOpExists(p.node_ops.getattr, 63);
        return v(p);
      },
      fstat(s) {
        var a = g.getStreamChecked(s), u = a.node, p = a.stream_ops.getattr, v = p ? a : u;
        return p ?? (p = u.node_ops.getattr), g.checkOpExists(p, 63), p(v);
      },
      lstat(s) {
        return g.stat(s, true);
      },
      doChmod(s, a, u, p) {
        g.doSetAttr(s, a, {
          mode: u & 4095 | a.mode & -4096,
          ctime: Date.now(),
          dontFollow: p
        });
      },
      chmod(s, a, u) {
        var p;
        if (typeof s == "string") {
          var v = g.lookupPath(s, {
            follow: !u
          });
          p = v.node;
        } else p = s;
        g.doChmod(null, p, a, u);
      },
      lchmod(s, a) {
        g.chmod(s, a, true);
      },
      fchmod(s, a) {
        var u = g.getStreamChecked(s);
        g.doChmod(u, u.node, a, false);
      },
      doChown(s, a, u) {
        g.doSetAttr(s, a, {
          timestamp: Date.now(),
          dontFollow: u
        });
      },
      chown(s, a, u, p) {
        var v;
        if (typeof s == "string") {
          var x = g.lookupPath(s, {
            follow: !p
          });
          v = x.node;
        } else v = s;
        g.doChown(null, v, p);
      },
      lchown(s, a, u) {
        g.chown(s, a, u, true);
      },
      fchown(s, a, u) {
        var p = g.getStreamChecked(s);
        g.doChown(p, p.node, false);
      },
      doTruncate(s, a, u) {
        if (g.isDir(a.mode)) throw new g.ErrnoError(31);
        if (!g.isFile(a.mode)) throw new g.ErrnoError(28);
        var p = g.nodePermissions(a, "w");
        if (p) throw new g.ErrnoError(p);
        g.doSetAttr(s, a, {
          size: u,
          timestamp: Date.now()
        });
      },
      truncate(s, a) {
        if (a < 0) throw new g.ErrnoError(28);
        var u;
        if (typeof s == "string") {
          var p = g.lookupPath(s, {
            follow: true
          });
          u = p.node;
        } else u = s;
        g.doTruncate(null, u, a);
      },
      ftruncate(s, a) {
        var u = g.getStreamChecked(s);
        if (a < 0 || !(u.flags & 2097155)) throw new g.ErrnoError(28);
        g.doTruncate(u, u.node, a);
      },
      utime(s, a, u) {
        var p = g.lookupPath(s, {
          follow: true
        }), v = p.node, x = g.checkOpExists(v.node_ops.setattr, 63);
        x(v, {
          atime: a,
          mtime: u
        });
      },
      open(s, a, u = 438) {
        if (s === "") throw new g.ErrnoError(44);
        a = Wt(a), a & 64 ? u = u & 4095 | 32768 : u = 0;
        var p, v;
        if (typeof s == "object") p = s;
        else {
          v = s.endsWith("/");
          var x = g.lookupPath(s, {
            follow: !(a & 131072),
            noent_okay: true
          });
          p = x.node, s = x.path;
        }
        var P = false;
        if (a & 64) if (p) {
          if (a & 128) throw new g.ErrnoError(20);
        } else {
          if (v) throw new g.ErrnoError(31);
          p = g.mknod(s, u | 511, 0), P = true;
        }
        if (!p) throw new g.ErrnoError(44);
        if (g.isChrdev(p.mode) && (a &= -513), a & 65536 && !g.isDir(p.mode)) throw new g.ErrnoError(54);
        if (!P) {
          var O = g.mayOpen(p, a);
          if (O) throw new g.ErrnoError(O);
        }
        a & 512 && !P && g.truncate(p, 0), a &= -131713;
        var D = g.createStream({
          node: p,
          path: g.getPath(p),
          flags: a,
          seekable: true,
          position: 0,
          stream_ops: p.stream_ops,
          ungotten: [],
          error: false
        });
        return D.stream_ops.open && D.stream_ops.open(D), P && g.chmod(p, u & 511), D;
      },
      close(s) {
        if (g.isClosed(s)) throw new g.ErrnoError(8);
        s.getdents && (s.getdents = null);
        try {
          s.stream_ops.close && s.stream_ops.close(s);
        } catch (a) {
          throw a;
        } finally {
          g.closeStream(s.fd);
        }
        s.fd = null;
      },
      isClosed(s) {
        return s.fd === null;
      },
      llseek(s, a, u) {
        if (g.isClosed(s)) throw new g.ErrnoError(8);
        if (!s.seekable || !s.stream_ops.llseek) throw new g.ErrnoError(70);
        if (u != 0 && u != 1 && u != 2) throw new g.ErrnoError(28);
        return s.position = s.stream_ops.llseek(s, a, u), s.ungotten = [], s.position;
      },
      read(s, a, u, p, v) {
        if (T(u >= 0), p < 0 || v < 0) throw new g.ErrnoError(28);
        if (g.isClosed(s)) throw new g.ErrnoError(8);
        if ((s.flags & 2097155) === 1) throw new g.ErrnoError(8);
        if (g.isDir(s.node.mode)) throw new g.ErrnoError(31);
        if (!s.stream_ops.read) throw new g.ErrnoError(28);
        var x = typeof v < "u";
        if (!x) v = s.position;
        else if (!s.seekable) throw new g.ErrnoError(70);
        var P = s.stream_ops.read(s, a, u, p, v);
        return x || (s.position += P), P;
      },
      write(s, a, u, p, v, x) {
        if (T(u >= 0), T(a.subarray, "FS.write expects a TypedArray"), p < 0 || v < 0) throw new g.ErrnoError(28);
        if (g.isClosed(s)) throw new g.ErrnoError(8);
        if (!(s.flags & 2097155)) throw new g.ErrnoError(8);
        if (g.isDir(s.node.mode)) throw new g.ErrnoError(31);
        if (!s.stream_ops.write) throw new g.ErrnoError(28);
        s.seekable && s.flags & 1024 && g.llseek(s, 0, 2);
        var P = typeof v < "u";
        if (!P) v = s.position;
        else if (!s.seekable) throw new g.ErrnoError(70);
        var O = s.stream_ops.write(s, a, u, p, v, x);
        return P || (s.position += O), O;
      },
      mmap(s, a, u, p, v) {
        if (p & 2 && !(v & 2) && (s.flags & 2097155) !== 2) throw new g.ErrnoError(2);
        if ((s.flags & 2097155) === 1) throw new g.ErrnoError(2);
        if (!s.stream_ops.mmap) throw new g.ErrnoError(43);
        if (!a) throw new g.ErrnoError(28);
        return s.stream_ops.mmap(s, a, u, p, v);
      },
      msync(s, a, u, p, v) {
        return T(u >= 0), s.stream_ops.msync ? s.stream_ops.msync(s, a, u, p, v) : 0;
      },
      ioctl(s, a, u) {
        if (!s.stream_ops.ioctl) throw new g.ErrnoError(59);
        return s.stream_ops.ioctl(s, a, u);
      },
      readFile(s, a = {}) {
        a.flags = a.flags || 0, a.encoding = a.encoding || "binary", a.encoding !== "utf8" && a.encoding !== "binary" && he(`Invalid encoding type "${a.encoding}"`);
        var u = g.open(s, a.flags), p = g.stat(s), v = p.size, x = new Uint8Array(v);
        return g.read(u, x, 0, v, 0), a.encoding === "utf8" && (x = $t(x)), g.close(u), x;
      },
      writeFile(s, a, u = {}) {
        u.flags = u.flags || 577;
        var p = g.open(s, u.flags, u.mode);
        a = sn(a), g.write(p, a, 0, a.byteLength, void 0, u.canOwn), g.close(p);
      },
      cwd: () => g.currentPath,
      chdir(s) {
        var a = g.lookupPath(s, {
          follow: true
        });
        if (a.node === null) throw new g.ErrnoError(44);
        if (!g.isDir(a.node.mode)) throw new g.ErrnoError(54);
        var u = g.nodePermissions(a.node, "x");
        if (u) throw new g.ErrnoError(u);
        g.currentPath = a.path;
      },
      createDefaultDirectories() {
        g.mkdir("/tmp"), g.mkdir("/home"), g.mkdir("/home/web_user");
      },
      createDefaultDevices() {
        g.mkdir("/dev"), g.registerDevice(g.makedev(1, 3), {
          read: () => 0,
          write: (p, v, x, P, O) => P,
          llseek: () => 0
        }), g.mkdev("/dev/null", g.makedev(1, 3)), Sn.register(g.makedev(5, 0), Sn.default_tty_ops), Sn.register(g.makedev(6, 0), Sn.default_tty1_ops), g.mkdev("/dev/tty", g.makedev(5, 0)), g.mkdev("/dev/tty1", g.makedev(6, 0));
        var s = new Uint8Array(1024), a = 0, u = () => (a === 0 && (gn(s), a = s.byteLength), s[--a]);
        g.createDevice("/dev", "random", u), g.createDevice("/dev", "urandom", u), g.mkdir("/dev/shm"), g.mkdir("/dev/shm/tmp");
      },
      createSpecialDirectories() {
        g.mkdir("/proc");
        var s = g.mkdir("/proc/self");
        g.mkdir("/proc/self/fd"), g.mount({
          mount() {
            var a = g.createNode(s, "fd", 16895, 73);
            return a.stream_ops = {
              llseek: Se.stream_ops.llseek
            }, a.node_ops = {
              lookup(u, p) {
                var v = +p, x = g.getStreamChecked(v), P = {
                  parent: null,
                  mount: {
                    mountpoint: "fake"
                  },
                  node_ops: {
                    readlink: () => x.path
                  },
                  id: v + 1
                };
                return P.parent = P, P;
              },
              readdir() {
                return Array.from(g.streams.entries()).filter(([u, p]) => p).map(([u, p]) => u.toString());
              }
            }, a;
          }
        }, {}, "/proc/self/fd");
      },
      createStandardStreams(s, a, u) {
        s ? g.createDevice("/dev", "stdin", s) : g.symlink("/dev/tty", "/dev/stdin"), a ? g.createDevice("/dev", "stdout", null, a) : g.symlink("/dev/tty", "/dev/stdout"), u ? g.createDevice("/dev", "stderr", null, u) : g.symlink("/dev/tty1", "/dev/stderr");
        var p = g.open("/dev/stdin", 0), v = g.open("/dev/stdout", 1), x = g.open("/dev/stderr", 1);
        T(p.fd === 0, `invalid handle for stdin (${p.fd})`), T(v.fd === 1, `invalid handle for stdout (${v.fd})`), T(x.fd === 2, `invalid handle for stderr (${x.fd})`);
      },
      staticInit() {
        g.nameTable = new Array(4096), g.mount(Se, {}, "/"), g.createDefaultDirectories(), g.createDefaultDevices(), g.createSpecialDirectories(), g.filesystems = {
          MEMFS: Se
        };
      },
      init(s, a, u) {
        T(!g.initialized, "FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)"), g.initialized = true, s ?? (s = t.stdin), a ?? (a = t.stdout), u ?? (u = t.stderr), g.createStandardStreams(s, a, u);
      },
      quit() {
        g.initialized = false, Io(0);
        for (var s of g.streams) s && g.close(s);
      },
      findObject(s, a) {
        var u = g.analyzePath(s, a);
        return u.exists ? u.object : null;
      },
      analyzePath(s, a) {
        try {
          var u = g.lookupPath(s, {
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
          var u = g.lookupPath(s, {
            parent: true
          });
          p.parentExists = true, p.parentPath = u.path, p.parentObject = u.node, p.name = Xe.basename(s), u = g.lookupPath(s, {
            follow: !a
          }), p.exists = true, p.path = u.path, p.object = u.node, p.name = u.node.name, p.isRoot = u.path === "/";
        } catch (v) {
          p.error = v.errno;
        }
        return p;
      },
      createPath(s, a, u, p) {
        s = typeof s == "string" ? s : g.getPath(s);
        for (var v = a.split("/").reverse(); v.length; ) {
          var x = v.pop();
          if (x) {
            var P = Xe.join2(s, x);
            try {
              g.mkdir(P);
            } catch (O) {
              if (O.errno != 20) throw O;
            }
            s = P;
          }
        }
        return P;
      },
      createFile(s, a, u, p, v) {
        var x = Xe.join2(typeof s == "string" ? s : g.getPath(s), a), P = tn(p, v);
        return g.create(x, P);
      },
      createDataFile(s, a, u, p, v, x) {
        var P = a;
        s && (s = typeof s == "string" ? s : g.getPath(s), P = a ? Xe.join2(s, a) : s);
        var O = tn(p, v), D = g.create(P, O);
        if (u) {
          u = sn(u), g.chmod(D, O | 146);
          var K = g.open(D, 577);
          g.write(K, u, 0, u.length, 0, x), g.close(K), g.chmod(D, O);
        }
      },
      createDevice(s, a, u, p) {
        var _a4;
        var v = Xe.join2(typeof s == "string" ? s : g.getPath(s), a), x = tn(!!u, !!p);
        (_a4 = g.createDevice).major ?? (_a4.major = 64);
        var P = g.makedev(g.createDevice.major++, 0);
        return g.registerDevice(P, {
          open(O) {
            O.seekable = false;
          },
          close(O) {
            var _a5;
            ((_a5 = p == null ? void 0 : p.buffer) == null ? void 0 : _a5.length) && p(10);
          },
          read(O, D, K, fe, xe) {
            for (var _e2 = 0, ge = 0; ge < fe; ge++) {
              var Be;
              try {
                Be = u();
              } catch {
                throw new g.ErrnoError(29);
              }
              if (Be === void 0 && _e2 === 0) throw new g.ErrnoError(6);
              if (Be == null) break;
              _e2++, D[K + ge] = Be;
            }
            return _e2 && (O.node.atime = Date.now()), _e2;
          },
          write(O, D, K, fe, xe) {
            for (var _e2 = 0; _e2 < fe; _e2++) try {
              p(D[K + _e2]);
            } catch {
              throw new g.ErrnoError(29);
            }
            return fe && (O.node.mtime = O.node.ctime = Date.now()), _e2;
          }
        }), g.mkdev(v, x, P);
      },
      forceLoadFile(s) {
        if (s.isDevice || s.isFolder || s.link || s.contents) return true;
        if (globalThis.XMLHttpRequest) he("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");
        else try {
          s.contents = _(s.url);
        } catch {
          throw new g.ErrnoError(29);
        }
      },
      createLazyFile(s, a, u, p, v) {
        class x {
          constructor() {
            __publicField(this, "lengthKnown", false);
            __publicField(this, "chunks", []);
          }
          get(_e2) {
            if (!(_e2 > this.length - 1 || _e2 < 0)) {
              var ge = _e2 % this.chunkSize, Be = _e2 / this.chunkSize | 0;
              return this.getter(Be)[ge];
            }
          }
          setDataGetter(_e2) {
            this.getter = _e2;
          }
          cacheLength() {
            var _e2 = new XMLHttpRequest();
            _e2.open("HEAD", u, false), _e2.send(null), _e2.status >= 200 && _e2.status < 300 || _e2.status === 304 || he("Couldn't load " + u + ". Status: " + _e2.status);
            var ge = Number(_e2.getResponseHeader("Content-length")), Be, et = (Be = _e2.getResponseHeader("Accept-Ranges")) && Be === "bytes", vt = (Be = _e2.getResponseHeader("Content-Encoding")) && Be === "gzip", ft = 1024 * 1024;
            et || (ft = ge);
            var xt = (an, En) => {
              an > En && he("invalid range (" + an + ", " + En + ") or no bytes requested!"), En > ge - 1 && he("only " + ge + " bytes available! programmer error!");
              var zt = new XMLHttpRequest();
              return zt.open("GET", u, false), ge !== ft && zt.setRequestHeader("Range", "bytes=" + an + "-" + En), zt.responseType = "arraybuffer", zt.overrideMimeType && zt.overrideMimeType("text/plain; charset=x-user-defined"), zt.send(null), zt.status >= 200 && zt.status < 300 || zt.status === 304 || he("Couldn't load " + u + ". Status: " + zt.status), zt.response !== void 0 ? new Uint8Array(zt.response || []) : nr(zt.responseText || "");
            }, Ut = this;
            Ut.setDataGetter((an) => {
              var En = an * ft, zt = (an + 1) * ft - 1;
              return zt = Math.min(zt, ge - 1), typeof Ut.chunks[an] > "u" && (Ut.chunks[an] = xt(En, zt)), typeof Ut.chunks[an] > "u" && he("doXHR failed!"), Ut.chunks[an];
            }), (vt || !ge) && (ft = ge = 1, ge = this.getter(0).length, ft = ge, S("LazyFiles on gzip forces download of the whole file when length is accessed")), this._length = ge, this._chunkSize = ft, this.lengthKnown = true;
          }
          get length() {
            return this.lengthKnown || this.cacheLength(), this._length;
          }
          get chunkSize() {
            return this.lengthKnown || this.cacheLength(), this._chunkSize;
          }
        }
        if (globalThis.XMLHttpRequest) {
          i || he("Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc");
          var P = new x(), O = {
            isDevice: false,
            contents: P
          };
        } else var O = {
          isDevice: false,
          url: u
        };
        var D = g.createFile(s, a, O, p, v);
        O.contents ? D.contents = O.contents : O.url && (D.contents = null, D.url = O.url), Object.defineProperties(D, {
          usedBytes: {
            get: function() {
              return this.contents.length;
            }
          }
        });
        var K = {};
        for (const [xe, _e2] of Object.entries(D.stream_ops)) K[xe] = (...ge) => (g.forceLoadFile(D), _e2(...ge));
        function fe(xe, _e2, ge, Be, et) {
          var vt = xe.node.contents;
          if (et >= vt.length) return 0;
          var ft = Math.min(vt.length - et, Be);
          if (T(ft >= 0), vt.slice) for (var xt = 0; xt < ft; xt++) _e2[ge + xt] = vt[et + xt];
          else for (var xt = 0; xt < ft; xt++) _e2[ge + xt] = vt.get(et + xt);
          return ft;
        }
        return K.read = (xe, _e2, ge, Be, et) => (g.forceLoadFile(D), fe(xe, _e2, ge, Be, et)), K.mmap = (xe, _e2, ge, Be, et) => {
          g.forceLoadFile(D);
          var vt = ct();
          if (!vt) throw new g.ErrnoError(48);
          return fe(xe, Ne, vt, _e2, ge), {
            ptr: vt,
            allocated: true
          };
        }, D.stream_ops = K, D;
      }
    }, Gt = {
      calculateAt(s, a, u) {
        if (Xe.isAbs(a)) return a;
        var p;
        if (s === -100) p = g.cwd();
        else {
          var v = Gt.getStreamFromFD(s);
          p = v.path;
        }
        if (a.length == 0) {
          if (!u) throw new g.ErrnoError(44);
          return p;
        }
        return p + "/" + a;
      },
      writeStat(s, a) {
        J[s >> 2] = a.dev, J[s + 4 >> 2] = a.mode, J[s + 8 >> 2] = a.nlink, J[s + 12 >> 2] = a.uid, J[s + 16 >> 2] = a.gid, J[s + 20 >> 2] = a.rdev, Ye[s + 24 >> 3] = BigInt(a.size), Ke[s + 32 >> 2] = 4096, Ke[s + 36 >> 2] = a.blocks;
        var u = a.atime.getTime(), p = a.mtime.getTime(), v = a.ctime.getTime();
        return Ye[s + 40 >> 3] = BigInt(Math.floor(u / 1e3)), J[s + 48 >> 2] = u % 1e3 * 1e3 * 1e3, Ye[s + 56 >> 3] = BigInt(Math.floor(p / 1e3)), J[s + 64 >> 2] = p % 1e3 * 1e3 * 1e3, Ye[s + 72 >> 3] = BigInt(Math.floor(v / 1e3)), J[s + 80 >> 2] = v % 1e3 * 1e3 * 1e3, Ye[s + 88 >> 3] = BigInt(a.ino), 0;
      },
      writeStatFs(s, a) {
        J[s + 4 >> 2] = a.bsize, J[s + 60 >> 2] = a.bsize, Ye[s + 8 >> 3] = BigInt(a.blocks), Ye[s + 16 >> 3] = BigInt(a.bfree), Ye[s + 24 >> 3] = BigInt(a.bavail), Ye[s + 32 >> 3] = BigInt(a.files), Ye[s + 40 >> 3] = BigInt(a.ffree), J[s + 48 >> 2] = a.fsid, J[s + 64 >> 2] = a.flags, J[s + 56 >> 2] = a.namelen;
      },
      doMsync(s, a, u, p, v) {
        if (!g.isFile(a.node.mode)) throw new g.ErrnoError(43);
        if (p & 2) return 0;
        var x = ot.slice(s, s + u);
        g.msync(a, x, v, u, p);
      },
      getStreamFromFD(s) {
        var a = g.getStreamChecked(s);
        return a;
      },
      varargs: void 0,
      getStr(s) {
        var a = Vt(s);
        return a;
      }
    };
    function Pr(s, a, u) {
      Gt.varargs = u;
      try {
        var p = Gt.getStreamFromFD(s);
        switch (a) {
          case 0: {
            var v = pn();
            if (v < 0) return -28;
            for (; g.streams[v]; ) v++;
            var x;
            return x = g.dupStream(p, v), x.fd;
          }
          case 1:
          case 2:
            return 0;
          case 3:
            return p.flags;
          case 4: {
            var v = pn();
            return p.flags |= v, 0;
          }
          case 12: {
            var v = mn(), P = 0;
            return pt[v + P >> 1] = 2, 0;
          }
          case 13:
          case 14:
            return 0;
        }
        return -28;
      } catch (O) {
        if (typeof g > "u" || O.name !== "ErrnoError") throw O;
        return -O.errno;
      }
    }
    function qr(s, a, u) {
      Gt.varargs = u;
      try {
        var p = Gt.getStreamFromFD(s);
        switch (a) {
          case 21509:
            return p.tty ? 0 : -59;
          case 21505: {
            if (!p.tty) return -59;
            if (p.tty.ops.ioctl_tcgets) {
              var v = p.tty.ops.ioctl_tcgets(p), x = mn();
              Ke[x >> 2] = v.c_iflag || 0, Ke[x + 4 >> 2] = v.c_oflag || 0, Ke[x + 8 >> 2] = v.c_cflag || 0, Ke[x + 12 >> 2] = v.c_lflag || 0;
              for (var P = 0; P < 32; P++) Ne[x + P + 17] = v.c_cc[P] || 0;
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
              for (var x = mn(), O = Ke[x >> 2], D = Ke[x + 4 >> 2], K = Ke[x + 8 >> 2], fe = Ke[x + 12 >> 2], xe = [], P = 0; P < 32; P++) xe.push(Ne[x + P + 17]);
              return p.tty.ops.ioctl_tcsets(p.tty, a, {
                c_iflag: O,
                c_oflag: D,
                c_cflag: K,
                c_lflag: fe,
                c_cc: xe
              });
            }
            return 0;
          }
          case 21519: {
            if (!p.tty) return -59;
            var x = mn();
            return Ke[x >> 2] = 0, 0;
          }
          case 21520:
            return p.tty ? -28 : -59;
          case 21537:
          case 21531: {
            var x = mn();
            return g.ioctl(p, a, x);
          }
          case 21523: {
            if (!p.tty) return -59;
            if (p.tty.ops.ioctl_tiocgwinsz) {
              var _e2 = p.tty.ops.ioctl_tiocgwinsz(p.tty), x = mn();
              pt[x >> 1] = _e2[0], pt[x + 2 >> 1] = _e2[1];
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
      } catch (ge) {
        if (typeof g > "u" || ge.name !== "ErrnoError") throw ge;
        return -ge.errno;
      }
    }
    function Tn(s, a, u, p) {
      Gt.varargs = p;
      try {
        a = Gt.getStr(a), a = Gt.calculateAt(s, a);
        var v = p ? pn() : 0;
        return g.open(a, u, v).fd;
      } catch (x) {
        if (typeof g > "u" || x.name !== "ErrnoError") throw x;
        return -x.errno;
      }
    }
    var mr = () => he("native code called abort()"), L = (s) => {
      for (var a = ""; ; ) {
        var u = ot[s++];
        if (!u) return a;
        a += String.fromCharCode(u);
      }
    }, oe = {}, Le = {}, Je = {}, gt = class extends Error {
      constructor(a) {
        super(a), this.name = "BindingError";
      }
    }, Ce = (s) => {
      throw new gt(s);
    };
    function yn(s, a, u = {}) {
      var p = a.name;
      if (s || Ce(`type "${p}" must have a positive integer typeid pointer`), Le.hasOwnProperty(s)) {
        if (u.ignoreDuplicateRegistrations) return;
        Ce(`Cannot register type '${p}' twice`);
      }
      if (Le[s] = a, delete Je[s], oe.hasOwnProperty(s)) {
        var v = oe[s];
        delete oe[s], v.forEach((x) => x());
      }
    }
    function Ze(s, a, u = {}) {
      return yn(s, a, u);
    }
    var Yt = (s, a, u) => {
      switch (a) {
        case 1:
          return u ? (p) => Ne[p] : (p) => ot[p];
        case 2:
          return u ? (p) => pt[p >> 1] : (p) => me[p >> 1];
        case 4:
          return u ? (p) => Ke[p >> 2] : (p) => J[p >> 2];
        case 8:
          return u ? (p) => Ye[p >> 3] : (p) => Qe[p >> 3];
        default:
          throw new TypeError(`invalid integer width (${a}): ${s}`);
      }
    }, dt = (s) => {
      if (s === null) return "null";
      var a = typeof s;
      return a === "object" || a === "array" || a === "function" ? s.toString() : "" + s;
    }, dn = (s, a, u, p) => {
      if (a < u || a > p) throw new TypeError(`Passing a number "${dt(a)}" from JS side to C/C++ side to an argument of type "${s}", which is outside the valid range [${u}, ${p}]!`);
    }, Ue = (s, a, u, p, v) => {
      a = L(a);
      const x = p === 0n;
      let P = (O) => O;
      if (x) {
        const O = u * 8;
        P = (D) => BigInt.asUintN(O, D), v = P(v);
      }
      Ze(s, {
        name: a,
        fromWireType: P,
        toWireType: (O, D) => {
          if (typeof D == "number") D = BigInt(D);
          else if (typeof D != "bigint") throw new TypeError(`Cannot convert "${dt(D)}" to ${a}`);
          return dn(a, D, p, v), D;
        },
        readValueFromPointer: Yt(a, u, !x),
        destructorFunction: null
      });
    }, Pe = (s, a, u, p) => {
      a = L(a), Ze(s, {
        name: a,
        fromWireType: function(v) {
          return !!v;
        },
        toWireType: function(v, x) {
          return x ? u : p;
        },
        readValueFromPointer: function(v) {
          return this.fromWireType(ot[v]);
        },
        destructorFunction: null
      });
    }, ze = (s) => ({
      count: s.count,
      deleteScheduled: s.deleteScheduled,
      preservePointerOnDelete: s.preservePointerOnDelete,
      ptr: s.ptr,
      ptrType: s.ptrType,
      smartPtr: s.smartPtr,
      smartPtrType: s.smartPtrType
    }), It = (s) => {
      function a(u) {
        return u.$$.ptrType.registeredClass.name;
      }
      Ce(a(s) + " instance already deleted");
    }, on = false, Mr = (s) => {
    }, zn = (s) => {
      s.smartPtr ? s.smartPtrType.rawDestructor(s.smartPtr) : s.ptrType.registeredClass.rawDestructor(s.ptr);
    }, Hn = (s) => {
      s.count.value -= 1;
      var a = s.count.value === 0;
      a && zn(s);
    }, jr = (s, a, u) => {
      if (a === u) return s;
      if (u.baseClass === void 0) return null;
      var p = jr(s, a, u.baseClass);
      return p === null ? null : u.downcast(p);
    }, gr = {}, ls = {}, cs = (s, a) => {
      for (a === void 0 && Ce("ptr should not be undefined"); s.baseClass; ) a = s.upcast(a), s = s.baseClass;
      return a;
    }, ko = (s, a) => (a = cs(s, a), ls[a]), xo = class extends Error {
      constructor(a) {
        super(a), this.name = "InternalError";
      }
    }, er = (s) => {
      throw new xo(s);
    }, Gr = (s, a) => {
      (!a.ptrType || !a.ptr) && er("makeClassHandle requires ptr and ptrType");
      var u = !!a.smartPtrType, p = !!a.smartPtr;
      return u !== p && er("Both smartPtrType and smartPtr must be specified"), a.count = {
        value: 1
      }, Ti(Object.create(s, {
        $$: {
          value: a,
          writable: true
        }
      }));
    };
    function us(s) {
      var a = this.getPointee(s);
      if (!a) return this.destructor(s), null;
      var u = ko(this.registeredClass, a);
      if (u !== void 0) {
        if (u.$$.count.value === 0) return u.$$.ptr = a, u.$$.smartPtr = s, u.clone();
        var p = u.clone();
        return this.destructor(s), p;
      }
      function v() {
        return this.isSmartPointer ? Gr(this.registeredClass.instancePrototype, {
          ptrType: this.pointeeType,
          ptr: a,
          smartPtrType: this,
          smartPtr: s
        }) : Gr(this.registeredClass.instancePrototype, {
          ptrType: this,
          ptr: s
        });
      }
      var x = this.registeredClass.getActualType(a), P = gr[x];
      if (!P) return v.call(this);
      var O;
      this.isConst ? O = P.constPointerType : O = P.pointerType;
      var D = jr(a, this.registeredClass, O.registeredClass);
      return D === null ? v.call(this) : this.isSmartPointer ? Gr(O.registeredClass.instancePrototype, {
        ptrType: O,
        ptr: D,
        smartPtrType: this,
        smartPtr: s
      }) : Gr(O.registeredClass.instancePrototype, {
        ptrType: O,
        ptr: D
      });
    }
    var Ti = (s) => globalThis.FinalizationRegistry ? (on = new FinalizationRegistry((a) => {
      console.warn(a.leakWarning), Hn(a.$$);
    }), Ti = (a) => {
      var u = a.$$, p = !!u.smartPtr;
      if (p) {
        var v = {
          $$: u
        }, x = u.ptrType.registeredClass, P = new Error(`Embind found a leaked C++ instance ${x.name} <${tt(u.ptr)}>.
We'll free it automatically in this case, but this functionality is not reliable across various environments.
Make sure to invoke .delete() manually once you're done with the instance instead.
Originally allocated`);
        "captureStackTrace" in Error && Error.captureStackTrace(P, us), v.leakWarning = P.stack.replace(/^Error: /, ""), on.register(a, v, a);
      }
      return a;
    }, Mr = (a) => on.unregister(a), Ti(s)) : (Ti = (a) => a, s), af = () => {
      let s = ds.prototype;
      Object.assign(s, {
        isAliasOf(u) {
          if (!(this instanceof ds) || !(u instanceof ds)) return false;
          var p = this.$$.ptrType.registeredClass, v = this.$$.ptr;
          u.$$ = u.$$;
          for (var x = u.$$.ptrType.registeredClass, P = u.$$.ptr; p.baseClass; ) v = p.upcast(v), p = p.baseClass;
          for (; x.baseClass; ) P = x.upcast(P), x = x.baseClass;
          return p === x && v === P;
        },
        clone() {
          if (this.$$.ptr || It(this), this.$$.preservePointerOnDelete) return this.$$.count.value += 1, this;
          var u = Ti(Object.create(Object.getPrototypeOf(this), {
            $$: {
              value: ze(this.$$)
            }
          }));
          return u.$$.count.value += 1, u.$$.deleteScheduled = false, u;
        },
        delete() {
          this.$$.ptr || It(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && Ce("Object already scheduled for deletion"), Mr(this), Hn(this.$$), this.$$.preservePointerOnDelete || (this.$$.smartPtr = void 0, this.$$.ptr = void 0);
        },
        isDeleted() {
          return !this.$$.ptr;
        },
        deleteLater() {
          return this.$$.ptr || It(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && Ce("Object already scheduled for deletion"), this.$$.deleteScheduled = true, this;
        }
      });
      const a = Symbol.dispose;
      a && (s[a] = s.delete);
    };
    function ds() {
    }
    var fs = (s, a) => Object.defineProperty(a, "name", {
      value: s
    }), Dl = (s, a, u) => {
      if (s[a].overloadTable === void 0) {
        var p = s[a];
        s[a] = function(...v) {
          return s[a].overloadTable.hasOwnProperty(v.length) || Ce(`Function '${u}' called with an invalid number of arguments (${v.length}) - expects one of (${s[a].overloadTable})!`), s[a].overloadTable[v.length].apply(this, v);
        }, s[a].overloadTable = [], s[a].overloadTable[p.argCount] = p;
      }
    }, Ei = (s, a, u) => {
      t.hasOwnProperty(s) ? ((u === void 0 || t[s].overloadTable !== void 0 && t[s].overloadTable[u] !== void 0) && Ce(`Cannot register public name '${s}' twice`), Dl(t, s, s), t[s].overloadTable.hasOwnProperty(u) && Ce(`Cannot register multiple overloads of a function with the same number of arguments (${u})!`), t[s].overloadTable[u] = a) : (t[s] = a, t[s].argCount = u);
    }, lf = 48, cf = 57, uf = (s) => {
      T(typeof s == "string"), s = s.replace(/[^a-zA-Z0-9_]/g, "$");
      var a = s.charCodeAt(0);
      return a >= lf && a <= cf ? `_${s}` : s;
    };
    function df(s, a, u, p, v, x, P, O) {
      this.name = s, this.constructor = a, this.instancePrototype = u, this.rawDestructor = p, this.baseClass = v, this.getActualType = x, this.upcast = P, this.downcast = O, this.pureVirtualFunctions = [];
    }
    var hs = (s, a, u) => {
      for (; a !== u; ) a.upcast || Ce(`Expected null or instance of ${u.name}, got an instance of ${a.name}`), s = a.upcast(s), a = a.baseClass;
      return s;
    };
    function ff(s, a) {
      if (a === null) return this.isReference && Ce(`null is not a valid ${this.name}`), 0;
      a.$$ || Ce(`Cannot pass "${dt(a)}" as a ${this.name}`), a.$$.ptr || Ce(`Cannot pass deleted object as a pointer of type ${this.name}`);
      var u = a.$$.ptrType.registeredClass, p = hs(a.$$.ptr, u, this.registeredClass);
      return p;
    }
    function hf(s, a) {
      var u;
      if (a === null) return this.isReference && Ce(`null is not a valid ${this.name}`), this.isSmartPointer ? (u = this.rawConstructor(), s !== null && s.push(this.rawDestructor, u), u) : 0;
      (!a || !a.$$) && Ce(`Cannot pass "${dt(a)}" as a ${this.name}`), a.$$.ptr || Ce(`Cannot pass deleted object as a pointer of type ${this.name}`), !this.isConst && a.$$.ptrType.isConst && Ce(`Cannot convert argument of type ${a.$$.smartPtrType ? a.$$.smartPtrType.name : a.$$.ptrType.name} to parameter type ${this.name}`);
      var p = a.$$.ptrType.registeredClass;
      if (u = hs(a.$$.ptr, p, this.registeredClass), this.isSmartPointer) switch (a.$$.smartPtr === void 0 && Ce("Passing raw pointer to smart pointer is illegal"), this.sharingPolicy) {
        case 0:
          a.$$.smartPtrType === this ? u = a.$$.smartPtr : Ce(`Cannot convert argument of type ${a.$$.smartPtrType ? a.$$.smartPtrType.name : a.$$.ptrType.name} to parameter type ${this.name}`);
          break;
        case 1:
          u = a.$$.smartPtr;
          break;
        case 2:
          if (a.$$.smartPtrType === this) u = a.$$.smartPtr;
          else {
            var v = a.clone();
            u = this.rawShare(u, Nn.toHandle(() => v.delete())), s !== null && s.push(this.rawDestructor, u);
          }
          break;
        default:
          Ce("Unsupported sharing policy");
      }
      return u;
    }
    function pf(s, a) {
      if (a === null) return this.isReference && Ce(`null is not a valid ${this.name}`), 0;
      a.$$ || Ce(`Cannot pass "${dt(a)}" as a ${this.name}`), a.$$.ptr || Ce(`Cannot pass deleted object as a pointer of type ${this.name}`), a.$$.ptrType.isConst && Ce(`Cannot convert argument of type ${a.$$.ptrType.name} to parameter type ${this.name}`);
      var u = a.$$.ptrType.registeredClass, p = hs(a.$$.ptr, u, this.registeredClass);
      return p;
    }
    function ps(s) {
      return this.fromWireType(J[s >> 2]);
    }
    var mf = () => {
      Object.assign(ms.prototype, {
        getPointee(s) {
          return this.rawGetPointee && (s = this.rawGetPointee(s)), s;
        },
        destructor(s) {
          var _a4;
          (_a4 = this.rawDestructor) == null ? void 0 : _a4.call(this, s);
        },
        readValueFromPointer: ps,
        fromWireType: us
      });
    };
    function ms(s, a, u, p, v, x, P, O, D, K, fe) {
      this.name = s, this.registeredClass = a, this.isReference = u, this.isConst = p, this.isSmartPointer = v, this.pointeeType = x, this.sharingPolicy = P, this.rawGetPointee = O, this.rawConstructor = D, this.rawShare = K, this.rawDestructor = fe, !v && a.baseClass === void 0 ? p ? (this.toWireType = ff, this.destructorFunction = null) : (this.toWireType = pf, this.destructorFunction = null) : this.toWireType = hf;
    }
    var Ul = (s, a, u) => {
      t.hasOwnProperty(s) || er("Replacing nonexistent public symbol"), t[s].overloadTable !== void 0 && u !== void 0 ? t[s].overloadTable[u] = a : (t[s] = a, t[s].argCount = u);
    }, Bl = [], gf = (s) => {
      var a = Bl[s];
      return a || (Bl[s] = a = Lo.get(s)), T(Lo.get(s) == a, "JavaScript-side Wasm function table mirror is out of date!"), a;
    }, rr = (s, a, u = false) => {
      T(!u, "Async bindings are only supported with JSPI."), s = L(s);
      function p() {
        var x = gf(a);
        return x;
      }
      var v = p();
      return typeof v != "function" && Ce(`unknown function pointer with signature ${s}: ${a}`), v;
    };
    class vf extends Error {
    }
    var $l = (s) => {
      var a = Kl(s), u = L(a);
      return vr(a), u;
    }, Xr = (s, a) => {
      var u = [], p = {};
      function v(x) {
        if (!p[x] && !Le[x]) {
          if (Je[x]) {
            Je[x].forEach(v);
            return;
          }
          u.push(x), p[x] = true;
        }
      }
      throw a.forEach(v), new vf(`${s}: ` + u.map($l).join([
        ", "
      ]));
    }, ir = (s, a, u) => {
      s.forEach((O) => Je[O] = a);
      function p(O) {
        var D = u(O);
        D.length !== s.length && er("Mismatched type converter count");
        for (var K = 0; K < s.length; ++K) Ze(s[K], D[K]);
      }
      var v = new Array(a.length), x = [], P = 0;
      for (let [O, D] of a.entries()) Le.hasOwnProperty(D) ? v[O] = Le[D] : (x.push(D), oe.hasOwnProperty(D) || (oe[D] = []), oe[D].push(() => {
        v[O] = Le[D], ++P, P === x.length && p(v);
      }));
      x.length === 0 && p(v);
    }, yf = (s, a, u, p, v, x, P, O, D, K, fe, xe, _e2) => {
      fe = L(fe), x = rr(v, x), O && (O = rr(P, O)), K && (K = rr(D, K)), _e2 = rr(xe, _e2);
      var ge = uf(fe);
      Ei(ge, function() {
        Xr(`Cannot construct ${fe} due to unbound types`, [
          p
        ]);
      }), ir([
        s,
        a,
        u
      ], p ? [
        p
      ] : [], (Be) => {
        var _a4;
        Be = Be[0];
        var et, vt;
        p ? (et = Be.registeredClass, vt = et.instancePrototype) : vt = ds.prototype;
        var ft = fs(fe, function(...Jr) {
          if (Object.getPrototypeOf(this) !== xt) throw new gt(`Use 'new' to construct ${fe}`);
          if (Ut.constructor_body === void 0) throw new gt(`${fe} has no accessible constructor`);
          var Ai = Ut.constructor_body[Jr.length];
          if (Ai === void 0) throw new gt(`Tried to invoke ctor of ${fe} with invalid number of parameters (${Jr.length}) - expected (${Object.keys(Ut.constructor_body).toString()}) parameters instead!`);
          return Ai.apply(this, Jr);
        }), xt = Object.create(vt, {
          constructor: {
            value: ft
          }
        });
        ft.prototype = xt;
        var Ut = new df(fe, ft, xt, _e2, et, x, O, K);
        Ut.baseClass && ((_a4 = Ut.baseClass).__derivedClasses ?? (_a4.__derivedClasses = []), Ut.baseClass.__derivedClasses.push(Ut));
        var an = new ms(fe, Ut, true, false, false), En = new ms(fe + "*", Ut, false, false, false), zt = new ms(fe + " const*", Ut, false, true, false);
        return gr[s] = {
          pointerType: En,
          constPointerType: zt
        }, Ul(ge, ft), [
          an,
          En,
          zt
        ];
      });
    }, To = (s, a) => {
      for (var u = [], p = 0; p < s; p++) u.push(J[a + p * 4 >> 2]);
      return u;
    }, Eo = (s) => {
      for (; s.length; ) {
        var a = s.pop(), u = s.pop();
        u(a);
      }
    };
    function Wl(s) {
      for (var a = 1; a < s.length; ++a) if (s[a] !== null && s[a].destructorFunction === void 0) return true;
      return false;
    }
    function wf(s, a, u, p, v) {
      if (s < a || s > u) {
        var x = a == u ? a : `${a} to ${u}`;
        v(`function ${p} called with ${s} arguments, expected ${x}`);
      }
    }
    function bf(s, a, u, p) {
      var v = Wl(s), x = s.length - 2, P = [], O = [
        "fn"
      ];
      a && O.push("thisWired");
      for (var D = 0; D < x; ++D) P.push(`arg${D}`), O.push(`arg${D}Wired`);
      P = P.join(","), O = O.join(",");
      var K = `return function (${P}) {
`;
      K += `checkArgCount(arguments.length, minArgs, maxArgs, humanName, throwBindingError);
`, v && (K += `var destructors = [];
`);
      var fe = v ? "destructors" : "null", xe = [
        "humanName",
        "throwBindingError",
        "invoker",
        "fn",
        "runDestructors",
        "fromRetWire",
        "toClassParamWire"
      ];
      a && (K += `var thisWired = toClassParamWire(${fe}, this);
`);
      for (var D = 0; D < x; ++D) {
        var _e2 = `toArg${D}Wire`;
        K += `var arg${D}Wired = ${_e2}(${fe}, arg${D});
`, xe.push(_e2);
      }
      if (K += (u || p ? "var rv = " : "") + `invoker(${O});
`, v) K += `runDestructors(destructors);
`;
      else for (var D = a ? 1 : 2; D < s.length; ++D) {
        var ge = D === 1 ? "thisWired" : "arg" + (D - 2) + "Wired";
        s[D].destructorFunction !== null && (K += `${ge}_dtor(${ge});
`, xe.push(`${ge}_dtor`));
      }
      return u && (K += `var ret = fromRetWire(rv);
return ret;
`), K += `}
`, xe.push("checkArgCount", "minArgs", "maxArgs"), K = `if (arguments.length !== ${xe.length}){ throw new Error(humanName + "Expected ${xe.length} closure arguments " + arguments.length + " given."); }
${K}`, new Function(xe, K);
    }
    function Sf(s) {
      for (var a = s.length - 2, u = s.length - 1; u >= 2 && s[u].optional; --u) a--;
      return a;
    }
    function Ao(s, a, u, p, v, x) {
      var P = a.length;
      P < 2 && Ce("argTypes array size mismatch! Must at least get return value and 'this' types!"), T(!x, "Async bindings are only supported with JSPI.");
      for (var O = a[1] !== null && u !== null, D = Wl(a), K = !a[0].isVoid, fe = P - 2, xe = Sf(a), _e2 = a[0], ge = a[1], Be = [
        s,
        Ce,
        p,
        v,
        Eo,
        _e2.fromWireType.bind(_e2),
        ge == null ? void 0 : ge.toWireType.bind(ge)
      ], et = 2; et < P; ++et) {
        var vt = a[et];
        Be.push(vt.toWireType.bind(vt));
      }
      if (!D) for (var et = O ? 1 : 2; et < a.length; ++et) a[et].destructorFunction !== null && Be.push(a[et].destructorFunction);
      Be.push(wf, xe, fe);
      var xt = bf(a, O, K, x)(...Be);
      return fs(s, xt);
    }
    var _f = (s, a, u, p, v, x) => {
      T(a > 0);
      var P = To(a, u);
      v = rr(p, v), ir([], [
        s
      ], (O) => {
        O = O[0];
        var D = `constructor ${O.name}`;
        if (O.registeredClass.constructor_body === void 0 && (O.registeredClass.constructor_body = []), O.registeredClass.constructor_body[a - 1] !== void 0) throw new gt(`Cannot register multiple constructors with identical number of parameters (${a - 1}) for class '${O.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);
        return O.registeredClass.constructor_body[a - 1] = () => {
          Xr(`Cannot construct ${O.name} due to unbound types`, P);
        }, ir([], P, (K) => (K.splice(1, 0, null), O.registeredClass.constructor_body[a - 1] = Ao(D, K, null, v, x), [])), [];
      });
    }, zl = (s) => {
      s = s.trim();
      const a = s.indexOf("(");
      return a === -1 ? s : (T(s.endsWith(")"), "Parentheses for argument names should match."), s.slice(0, a));
    }, kf = (s, a, u, p, v, x, P, O, D, K) => {
      var fe = To(u, p);
      a = L(a), a = zl(a), x = rr(v, x, D), ir([], [
        s
      ], (xe) => {
        xe = xe[0];
        var _e2 = `${xe.name}.${a}`;
        a.startsWith("@@") && (a = Symbol[a.substring(2)]), O && xe.registeredClass.pureVirtualFunctions.push(a);
        function ge() {
          Xr(`Cannot call ${_e2} due to unbound types`, fe);
        }
        var Be = xe.registeredClass.instancePrototype, et = Be[a];
        return et === void 0 || et.overloadTable === void 0 && et.className !== xe.name && et.argCount === u - 2 ? (ge.argCount = u - 2, ge.className = xe.name, Be[a] = ge) : (Dl(Be, a, _e2), Be[a].overloadTable[u - 2] = ge), ir([], fe, (vt) => {
          var ft = Ao(_e2, vt, xe, x, P, D);
          return Be[a].overloadTable === void 0 ? (ft.argCount = u - 2, Be[a] = ft) : Be[a].overloadTable[u - 2] = ft, [];
        }), [];
      });
    }, Hl = (s, a, u) => (s instanceof Object || Ce(`${u} with invalid "this": ${s}`), s instanceof a.registeredClass.constructor || Ce(`${u} incompatible with "this" of type ${s.constructor.name}`), s.$$.ptr || Ce(`cannot call emscripten binding method ${u} on deleted object`), hs(s.$$.ptr, s.$$.ptrType.registeredClass, a.registeredClass)), xf = (s, a, u, p, v, x, P, O, D, K) => {
      a = L(a), v = rr(p, v), ir([], [
        s
      ], (fe) => {
        fe = fe[0];
        var xe = `${fe.name}.${a}`, _e2 = {
          get() {
            Xr(`Cannot access ${xe} due to unbound types`, [
              u,
              P
            ]);
          },
          enumerable: true,
          configurable: true
        };
        return D ? _e2.set = () => Xr(`Cannot access ${xe} due to unbound types`, [
          u,
          P
        ]) : _e2.set = (ge) => Ce(xe + " is a read-only property"), Object.defineProperty(fe.registeredClass.instancePrototype, a, _e2), ir([], D ? [
          u,
          P
        ] : [
          u
        ], (ge) => {
          var Be = ge[0], et = {
            get() {
              var ft = Hl(this, fe, xe + " getter");
              return Be.fromWireType(v(x, ft));
            },
            enumerable: true
          };
          if (D) {
            D = rr(O, D);
            var vt = ge[1];
            et.set = function(ft) {
              var xt = Hl(this, fe, xe + " setter"), Ut = [];
              D(K, xt, vt.toWireType(Ut, ft)), Eo(Ut);
            };
          }
          return Object.defineProperty(fe.registeredClass.instancePrototype, a, et), [];
        }), [];
      });
    }, Tf = (s, a, u) => {
      s = L(s), ir([], [
        a
      ], (p) => (p = p[0], t[s] = p.fromWireType(u), []));
    }, Vl = [], Vn = [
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
    ], Po = (s) => {
      s > 9 && --Vn[s + 1] === 0 && (T(Vn[s] !== void 0, "Decref for unallocated handle."), Vn[s], Vn[s] = void 0, Vl.push(s));
    }, Nn = {
      toValue: (s) => (s || Ce(`Cannot use deleted val. handle = ${s}`), T(s === 2 || Vn[s] !== void 0 && s % 2 === 0, `invalid handle: ${s}`), Vn[s]),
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
            const a = Vl.pop() || Vn.length;
            return Vn[a] = s, Vn[a + 1] = 1, a;
          }
        }
      }
    }, Ef = {
      name: "emscripten::val",
      fromWireType: (s) => {
        var a = Nn.toValue(s);
        return Po(s), a;
      },
      toWireType: (s, a) => Nn.toHandle(a),
      readValueFromPointer: ps,
      destructorFunction: null
    }, Af = (s) => Ze(s, Ef), Mo = (s, a, u) => {
      switch (a) {
        case 1:
          return u ? function(p) {
            return this.fromWireType(Ne[p]);
          } : function(p) {
            return this.fromWireType(ot[p]);
          };
        case 2:
          return u ? function(p) {
            return this.fromWireType(pt[p >> 1]);
          } : function(p) {
            return this.fromWireType(me[p >> 1]);
          };
        case 4:
          return u ? function(p) {
            return this.fromWireType(Ke[p >> 2]);
          } : function(p) {
            return this.fromWireType(J[p >> 2]);
          };
        default:
          throw new TypeError(`invalid integer width (${a}): ${s}`);
      }
    };
    function Pf(s) {
      return s === 0 ? "object" : s === 1 ? "number" : "string";
    }
    var Mf = (s, a, u, p, v) => {
      a = L(a);
      const x = Pf(v);
      switch (x) {
        case "object": {
          let K = function() {
          };
          K.values = {}, Ze(s, {
            name: a,
            constructor: K,
            valueType: x,
            fromWireType: function(fe) {
              return this.constructor.values[fe];
            },
            toWireType: (fe, xe) => xe.value,
            readValueFromPointer: Mo(a, u, p),
            destructorFunction: null
          }), Ei(a, K);
          break;
        }
        case "number": {
          var P = {};
          Ze(s, {
            name: a,
            keysMap: P,
            valueType: x,
            fromWireType: (K) => K,
            toWireType: (K, fe) => fe,
            readValueFromPointer: Mo(a, u, p),
            destructorFunction: null
          }), Ei(a, P), delete t[a].argCount;
          break;
        }
        case "string": {
          var O = {}, D = {}, P = {};
          Ze(s, {
            name: a,
            valuesMap: O,
            reverseMap: D,
            keysMap: P,
            valueType: x,
            fromWireType: function(fe) {
              return this.reverseMap[fe];
            },
            toWireType: function(fe, xe) {
              return this.valuesMap[xe];
            },
            readValueFromPointer: Mo(a, u, p),
            destructorFunction: null
          }), Ei(a, P), delete t[a].argCount;
          break;
        }
      }
    }, Yl = (s, a) => {
      var u = Le[s];
      return u === void 0 && Ce(`${a} has unknown type ${$l(s)}`), u;
    }, Cf = (s, a, u) => {
      var p = Yl(s, "enum");
      switch (a = L(a), p.valueType) {
        case "object": {
          var v = p.constructor, x = Object.create(p.constructor.prototype, {
            value: {
              value: u
            },
            constructor: {
              value: fs(`${p.name}_${a}`, function() {
              })
            }
          });
          v.values[u] = x, v[a] = x;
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
    }, Rf = (s, a) => {
      switch (a) {
        case 4:
          return function(u) {
            return this.fromWireType(Ct[u >> 2]);
          };
        case 8:
          return function(u) {
            return this.fromWireType(ee[u >> 3]);
          };
        default:
          throw new TypeError(`invalid float width (${a}): ${s}`);
      }
    }, If = (s, a, u) => {
      a = L(a), Ze(s, {
        name: a,
        fromWireType: (p) => p,
        toWireType: (p, v) => {
          if (typeof v != "number" && typeof v != "boolean") throw new TypeError(`Cannot convert ${dt(v)} to ${a}`);
          return v;
        },
        readValueFromPointer: Rf(a, u),
        destructorFunction: null
      });
    }, Of = (s, a, u, p, v, x, P, O) => {
      var D = To(a, u);
      s = L(s), s = zl(s), v = rr(p, v, P), Ei(s, function() {
        Xr(`Cannot call ${s} due to unbound types`, D);
      }, a - 1), ir([], D, (K) => {
        var fe = [
          K[0],
          null
        ].concat(K.slice(1));
        return Ul(s, Ao(s, fe, null, v, x, P), a - 1), [];
      });
    }, Lf = (s, a, u, p, v) => {
      a = L(a);
      const x = p === 0;
      let P = (D) => D;
      if (x) {
        var O = 32 - 8 * u;
        P = (D) => D << O >>> O, v = P(v);
      }
      Ze(s, {
        name: a,
        fromWireType: P,
        toWireType: (D, K) => {
          if (typeof K != "number" && typeof K != "boolean") throw new TypeError(`Cannot convert "${dt(K)}" to ${a}`);
          return dn(a, K, p, v), K;
        },
        readValueFromPointer: Yt(a, u, p !== 0),
        destructorFunction: null
      });
    }, Ff = (s, a, u) => {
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
      function x(P) {
        var O = J[P >> 2], D = J[P + 4 >> 2];
        return new v(Ne.buffer, D, O);
      }
      u = L(u), Ze(s, {
        name: u,
        fromWireType: x,
        readValueFromPointer: x
      }, {
        ignoreDuplicateRegistrations: true
      });
    }, Nf = (s, a, u) => (T(typeof u == "number", "stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), Wn(s, ot, a, u)), Df = (s, a) => {
      a = L(a), Ze(s, {
        name: a,
        fromWireType(u) {
          var p = J[u >> 2], v = u + 4, x;
          return x = Vt(v, p, true), vr(u), x;
        },
        toWireType(u, p) {
          p instanceof ArrayBuffer && (p = new Uint8Array(p));
          var v, x = typeof p == "string";
          x || ArrayBuffer.isView(p) && p.BYTES_PER_ELEMENT == 1 || Ce("Cannot pass non-string to std::string"), x ? v = vn(p) : v = p.length;
          var P = Ro(4 + v + 1), O = P + 4;
          return J[P >> 2] = v, x ? Nf(p, O, v + 1) : ot.set(p, O), u !== null && u.push(vr, P), P;
        },
        readValueFromPointer: ps,
        destructorFunction(u) {
          vr(u);
        }
      });
    }, ql = globalThis.TextDecoder ? new TextDecoder("utf-16le") : void 0, Uf = (s, a, u) => {
      T(s % 2 == 0, "Pointer passed to UTF16ToString must be aligned to two bytes!");
      var p = s >> 1, v = qt(me, p, a / 2, u);
      if (v - p > 16 && ql) return ql.decode(me.subarray(p, v));
      for (var x = "", P = p; P < v; ++P) {
        var O = me[P];
        x += String.fromCharCode(O);
      }
      return x;
    }, Bf = (s, a, u) => {
      if (T(a % 2 == 0, "Pointer passed to stringToUTF16 must be aligned to two bytes!"), T(typeof u == "number", "stringToUTF16(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), u ?? (u = 2147483647), u < 2) return 0;
      u -= 2;
      for (var p = a, v = u < s.length * 2 ? u / 2 : s.length, x = 0; x < v; ++x) {
        var P = s.charCodeAt(x);
        pt[a >> 1] = P, a += 2;
      }
      return pt[a >> 1] = 0, a - p;
    }, $f = (s) => s.length * 2, Wf = (s, a, u) => {
      T(s % 4 == 0, "Pointer passed to UTF32ToString must be aligned to four bytes!");
      for (var p = "", v = s >> 2, x = 0; !(x >= a / 4); x++) {
        var P = J[v + x];
        if (!P && !u) break;
        p += String.fromCodePoint(P);
      }
      return p;
    }, zf = (s, a, u) => {
      if (T(a % 4 == 0, "Pointer passed to stringToUTF32 must be aligned to four bytes!"), T(typeof u == "number", "stringToUTF32(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), u ?? (u = 2147483647), u < 4) return 0;
      for (var p = a, v = p + u - 4, x = 0; x < s.length; ++x) {
        var P = s.codePointAt(x);
        if (P > 65535 && x++, Ke[a >> 2] = P, a += 4, a + 4 > v) break;
      }
      return Ke[a >> 2] = 0, a - p;
    }, Hf = (s) => {
      for (var a = 0, u = 0; u < s.length; ++u) {
        var p = s.codePointAt(u);
        p > 65535 && u++, a += 4;
      }
      return a;
    }, Vf = (s, a, u) => {
      u = L(u);
      var p, v, x;
      a === 2 ? (p = Uf, v = Bf, x = $f) : (T(a === 4, "only 2-byte and 4-byte strings are currently supported"), p = Wf, v = zf, x = Hf), Ze(s, {
        name: u,
        fromWireType: (P) => {
          var O = J[P >> 2], D = p(P + 4, O * a, true);
          return vr(P), D;
        },
        toWireType: (P, O) => {
          typeof O != "string" && Ce(`Cannot pass non-string to C++ string type ${u}`);
          var D = x(O), K = Ro(4 + D + a);
          return J[K >> 2] = D / a, v(O, K + 4, D + a), P !== null && P.push(vr, K), K;
        },
        readValueFromPointer: ps,
        destructorFunction(P) {
          vr(P);
        }
      });
    }, Yf = (s, a) => {
      a = L(a), Ze(s, {
        isVoid: true,
        name: a,
        fromWireType: () => {
        },
        toWireType: (u, p) => {
        }
      });
    }, Co = [], qf = (s) => {
      var a = Co.length;
      return Co.push(s), a;
    }, jf = (s, a) => {
      for (var u = new Array(s), p = 0; p < s; ++p) u[p] = Yl(J[a + p * 4 >> 2], `parameter ${p}`);
      return u;
    }, Gf = (s, a, u) => {
      var p = [], v = s(p, u);
      return p.length && (J[a >> 2] = Nn.toHandle(p)), v;
    }, Xf = {}, jl = (s) => {
      var a = Xf[s];
      return a === void 0 ? L(s) : a;
    }, Kf = (s, a, u) => {
      var p = 8, [v, ...x] = jf(s, a), P = v.toWireType.bind(v), O = x.map((ge) => ge.readValueFromPointer.bind(ge));
      s--;
      var D = {
        toValue: Nn.toValue
      }, K = O.map((ge, Be) => {
        var et = `argFromPtr${Be}`;
        return D[et] = ge, `${et}(args${Be ? "+" + Be * p : ""})`;
      }), fe;
      switch (u) {
        case 0:
          fe = "toValue(handle)";
          break;
        case 2:
          fe = "new (toValue(handle))";
          break;
        case 3:
          fe = "";
          break;
        case 1:
          D.getStringOrSymbol = jl, fe = "toValue(handle)[getStringOrSymbol(methodName)]";
          break;
      }
      fe += `(${K})`, v.isVoid || (D.toReturnWire = P, D.emval_returnValue = Gf, fe = `return emval_returnValue(toReturnWire, destructorsRef, ${fe})`), fe = `return function (handle, methodName, destructorsRef, args) {
${fe}
}`;
      var xe = new Function(Object.keys(D), fe)(...Object.values(D)), _e2 = `methodCaller<(${x.map((ge) => ge.name)}) => ${v.name}>`;
      return qf(fs(_e2, xe));
    }, Jf = (s) => {
      s > 9 && (Vn[s + 1] += 1);
    }, Zf = (s, a, u, p, v) => Co[s](a, u, p, v), Qf = () => Nn.toHandle([]), eh = (s) => Nn.toHandle(jl(s)), th = () => Nn.toHandle({}), nh = (s) => {
      var a = Nn.toValue(s);
      Eo(a), Po(s);
    }, rh = (s, a, u) => {
      s = Nn.toValue(s), a = Nn.toValue(a), u = Nn.toValue(u), s[a] = u;
    }, ih = () => Date.now(), sh = () => 2147483648, oh = (s, a) => (T(a, "alignment argument is required"), Math.ceil(s / a) * a), ah = (s) => {
      var a = gs.buffer.byteLength, u = (s - a + 65535) / 65536 | 0;
      try {
        return gs.grow(u), pe(), 1;
      } catch (p) {
        A(`growMemory: Attempted to grow heap from ${a} bytes to ${s} bytes, but got error: ${p}`);
      }
    }, lh = (s) => {
      var a = ot.length;
      s >>>= 0, T(s > a);
      var u = sh();
      if (s > u) return A(`Cannot enlarge memory, requested ${s} bytes, but the limit is ${u} bytes!`), false;
      for (var p = 1; p <= 4; p *= 2) {
        var v = a * (1 + 0.2 / p);
        v = Math.min(v, s + 100663296);
        var x = Math.min(u, oh(Math.max(s, v), 65536)), P = ah(x);
        if (P) return true;
      }
      return A(`Failed to grow the heap from ${a} bytes to ${x} bytes, not enough memory!`), false;
    }, Gl = 0, Xl = () => it || Gl > 0, ch = (s) => {
      var _a4;
      Xl() || ((_a4 = t.onExit) == null ? void 0 : _a4.call(t, s), N = true), f(s, new kt(s));
    }, uh = (s, a) => {
      if (Ch(), Xl() && !a) {
        var u = `program exited (with status: ${s}), but keepRuntimeAlive() is set (counter=${Gl}) due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)`;
        ke == null ? void 0 : ke(u), A(u);
      }
      ch(s);
    }, dh = uh;
    function fh(s) {
      try {
        var a = Gt.getStreamFromFD(s);
        return g.close(a), 0;
      } catch (u) {
        if (typeof g > "u" || u.name !== "ErrnoError") throw u;
        return u.errno;
      }
    }
    var hh = (s, a, u, p) => {
      for (var v = 0, x = 0; x < u; x++) {
        var P = J[a >> 2], O = J[a + 4 >> 2];
        a += 8;
        var D = g.read(s, Ne, P, O, p);
        if (D < 0) return -1;
        if (v += D, D < O) break;
      }
      return v;
    };
    function ph(s, a, u, p) {
      try {
        var v = Gt.getStreamFromFD(s), x = hh(v, a, u);
        return J[p >> 2] = x, 0;
      } catch (P) {
        if (typeof g > "u" || P.name !== "ErrnoError") throw P;
        return P.errno;
      }
    }
    var mh = 9007199254740992, gh = -9007199254740992, vh = (s) => s < gh || s > mh ? NaN : Number(s);
    function yh(s, a, u, p) {
      a = vh(a);
      try {
        if (isNaN(a)) return 61;
        var v = Gt.getStreamFromFD(s);
        return g.llseek(v, a, u), Ye[p >> 3] = BigInt(v.position), v.getdents && a === 0 && u === 0 && (v.getdents = null), 0;
      } catch (x) {
        if (typeof g > "u" || x.name !== "ErrnoError") throw x;
        return x.errno;
      }
    }
    var wh = (s, a, u, p) => {
      for (var v = 0, x = 0; x < u; x++) {
        var P = J[a >> 2], O = J[a + 4 >> 2];
        a += 8;
        var D = g.write(s, Ne, P, O, p);
        if (D < 0) return -1;
        if (v += D, D < O) break;
      }
      return v;
    };
    function bh(s, a, u, p) {
      try {
        var v = Gt.getStreamFromFD(s), x = wh(v, a, u);
        return J[p >> 2] = x, 0;
      } catch (P) {
        if (typeof g > "u" || P.name !== "ErrnoError") throw P;
        return P.errno;
      }
    }
    var Sh = (...s) => g.createPath(...s), _h = (...s) => g.unlink(...s), kh = (...s) => g.createLazyFile(...s), xh = (...s) => g.createDevice(...s);
    g.createPreloadedFile = Ht, g.preloadFile = nn, g.staticInit(), af(), mf(), T(Vn.length === 5 * 2);
    {
      if (t.noExitRuntime && (it = t.noExitRuntime), t.preloadPlugins && (Fn = t.preloadPlugins), t.print && (S = t.print), t.printErr && (A = t.printErr), t.wasmBinary && (E = t.wasmBinary), Ah(), t.arguments && t.arguments, t.thisProgram && t.thisProgram, T(typeof t.memoryInitializerPrefixURL > "u", "Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead"), T(typeof t.pthreadMainPrefixURL > "u", "Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead"), T(typeof t.cdInitializerPrefixURL > "u", "Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead"), T(typeof t.filePackagePrefixURL > "u", "Module.filePackagePrefixURL option was removed, use Module.locateFile instead"), T(typeof t.read > "u", "Module.read option was removed"), T(typeof t.readAsync > "u", "Module.readAsync option was removed (modify readAsync in JS)"), T(typeof t.readBinary > "u", "Module.readBinary option was removed (modify readBinary in JS)"), T(typeof t.setWindowTitle > "u", "Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)"), T(typeof t.TOTAL_MEMORY > "u", "Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY"), T(typeof t.ENVIRONMENT > "u", "Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)"), T(typeof t.STACK_SIZE > "u", "STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time"), T(typeof t.wasmMemory > "u", "Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally"), T(typeof t.INITIAL_MEMORY > "u", "Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically"), t.preInit) for (typeof t.preInit == "function" && (t.preInit = [
        t.preInit
      ]); t.preInit.length > 0; ) t.preInit.shift()();
      U("preInit");
    }
    t.addRunDependency = _n, t.removeRunDependency = un, t.FS_preloadFile = nn, t.FS_unlink = _h, t.FS_createPath = Sh, t.FS_createDevice = xh, t.FS = g, t.FS_createDataFile = De, t.FS_createLazyFile = kh;
    var Th = [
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
    Th.forEach(re);
    var Eh = [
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
    Eh.forEach(te);
    function Ah() {
      H("fetchSettings"), H("logReadFiles"), H("loadSplitModule"), H("onMalloc"), H("onRealloc"), H("onFree"), H("onSbrkGrow");
    }
    var Kl = j("___getTypeName"), Ro = j("_malloc"), vr = j("_free"), Io = j("_fflush"), Oo = j("_emscripten_stack_get_end"), Jl = j("_strerror"), Zl = j("_emscripten_stack_init"), gs = j("wasmMemory"), Lo = j("wasmTable");
    function Ph(s) {
      T(typeof s.__getTypeName < "u", "missing Wasm export: __getTypeName"), T(typeof s.malloc < "u", "missing Wasm export: malloc"), T(typeof s.free < "u", "missing Wasm export: free"), T(typeof s.fflush < "u", "missing Wasm export: fflush"), T(typeof s.emscripten_stack_get_end < "u", "missing Wasm export: emscripten_stack_get_end"), T(typeof s.emscripten_stack_get_base < "u", "missing Wasm export: emscripten_stack_get_base"), T(typeof s.strerror < "u", "missing Wasm export: strerror"), T(typeof s.emscripten_stack_init < "u", "missing Wasm export: emscripten_stack_init"), T(typeof s.emscripten_stack_get_free < "u", "missing Wasm export: emscripten_stack_get_free"), T(typeof s._emscripten_stack_restore < "u", "missing Wasm export: _emscripten_stack_restore"), T(typeof s._emscripten_stack_alloc < "u", "missing Wasm export: _emscripten_stack_alloc"), T(typeof s.emscripten_stack_get_current < "u", "missing Wasm export: emscripten_stack_get_current"), T(typeof s.memory < "u", "missing Wasm export: memory"), T(typeof s.__indirect_function_table < "u", "missing Wasm export: __indirect_function_table"), Kl = Y("__getTypeName", 1), Ro = Y("malloc", 1), vr = Y("free", 1), Io = Y("fflush", 1), Oo = s.emscripten_stack_get_end, s.emscripten_stack_get_base, Jl = Y("strerror", 1), Zl = s.emscripten_stack_init, s.emscripten_stack_get_free, s._emscripten_stack_restore, s._emscripten_stack_alloc, s.emscripten_stack_get_current, gs = t.wasmMemory = s.memory, Lo = s.__indirect_function_table;
    }
    var Ql = {
      __assert_fail: Ge,
      __cxa_throw: On,
      __syscall_fcntl64: Pr,
      __syscall_ioctl: qr,
      __syscall_openat: Tn,
      _abort_js: mr,
      _embind_register_bigint: Ue,
      _embind_register_bool: Pe,
      _embind_register_class: yf,
      _embind_register_class_constructor: _f,
      _embind_register_class_function: kf,
      _embind_register_class_property: xf,
      _embind_register_constant: Tf,
      _embind_register_emval: Af,
      _embind_register_enum: Mf,
      _embind_register_enum_value: Cf,
      _embind_register_float: If,
      _embind_register_function: Of,
      _embind_register_integer: Lf,
      _embind_register_memory_view: Ff,
      _embind_register_std_string: Df,
      _embind_register_std_wstring: Vf,
      _embind_register_void: Yf,
      _emval_create_invoker: Kf,
      _emval_decref: Po,
      _emval_incref: Jf,
      _emval_invoke: Zf,
      _emval_new_array: Qf,
      _emval_new_cstring: eh,
      _emval_new_object: th,
      _emval_run_destructors: nh,
      _emval_set_property: rh,
      emscripten_date_now: ih,
      emscripten_resize_heap: lh,
      exit: dh,
      fd_close: fh,
      fd_read: ph,
      fd_seek: yh,
      fd_write: bh
    }, ec;
    function Mh() {
      Zl(), B();
    }
    function Fo() {
      if (Ie > 0) {
        mt = Fo;
        return;
      }
      if (Mh(), ye(), Ie > 0) {
        mt = Fo;
        return;
      }
      function s() {
        var _a4;
        T(!ec), ec = true, t.calledRun = true, !N && (be(), Oe == null ? void 0 : Oe(t), (_a4 = t.onRuntimeInitialized) == null ? void 0 : _a4.call(t), U("onRuntimeInitialized"), T(!t._main, 'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]'), Fe());
      }
      t.setStatus ? (t.setStatus("Running..."), setTimeout(() => {
        setTimeout(() => t.setStatus(""), 1), s();
      }, 1)) : s(), Q();
    }
    function Ch() {
      var _a4;
      var s = S, a = A, u = false;
      S = A = (D) => {
        u = true;
      };
      try {
        Io(0);
        for (var p of [
          "stdout",
          "stderr"
        ]) {
          var v = g.analyzePath("/dev/" + p);
          if (!v) return;
          var x = v.object, P = x.rdev, O = Sn.ttys[P];
          ((_a4 = O == null ? void 0 : O.output) == null ? void 0 : _a4.length) && (u = true);
        }
      } catch {
      }
      S = s, A = a, u && qe("stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.");
    }
    var Kr;
    Kr = await nt(), Fo(), Re ? e = t : e = new Promise((s, a) => {
      Oe = s, ke = a;
    });
    for (const s of Object.keys(t)) s in n || Object.defineProperty(n, s, {
      configurable: true,
      get() {
        he(`Access to module property ('${s}') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.`);
      }
    });
    return e;
  }
  let ws = null;
  function ip() {
    return ws || (ws = rp({
      print: (n) => console.log("micropolisengine:", n),
      printErr: (n) => console.error("micropolisengine: ERROR:", n),
      setStatus: (n) => console.log("micropolisengine: status:", n),
      locateFile: (n) => n.startsWith("/") ? n : `/${n}`,
      onRuntimeInitialized: () => console.log("micropolisengine: runtime initialized")
    }), ws);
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
  function sc(n, e) {
    const t = uu(n);
    if (!t) return null;
    const r = e.getMapAddress() / 2, i = r + e.getMapSize() / 2, o = t.subarray(r, i), c = e.getMopAddress() / 2, d = c + e.getMopSize() / 2, h = t.subarray(c, d);
    return {
      mapData: o,
      mopData: h
    };
  }
  let sr = null, An = null;
  const zo = "__MICROPOLIS_SINGLETON__";
  function sl() {
    const n = globalThis;
    return n[zo] || (n[zo] = {
      simulator: null,
      engine: null,
      viewCount: 0
    }), n[zo];
  }
  async function sp() {
    const n = sl();
    return n.engine ? (sr = n.engine, sr) : sr ? (n.engine = sr, sr) : (sr = await ip(), n.engine = sr, sr);
  }
  class op {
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
      __publicField(this, "speed", wi(ao));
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
      if (this.disposed = false, this.micropolisengine = await sp(), this.micropolisengine === null) {
        console.warn("MicropolisSimulator: error loading engine module.");
        return;
      }
      if (this.micropolis = new sr.Micropolis(), this.micropolis === null) {
        console.warn("MicropolisSimulator: error creating Micropolis instance.");
        return;
      }
      e ? (this.callback = new this.micropolisengine.JSCallback(e), this.micropolis.setCallback(this.callback, this)) : this.callback = null, this.render = t || (() => {
      });
      const r = sc(this.micropolisengine, this.micropolis);
      r ? (this.mapData = r.mapData, this.mopData = r.mopData) : console.warn("MicropolisSimulator: HEAPU16 view unavailable; mapData/mopData left null"), this.micropolis.init(), this.isInitialized = true;
    }
    syncMapViews() {
      if (!this.micropolisengine || !this.micropolis) return false;
      const e = sc(this.micropolisengine, this.micropolis);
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
  async function ap(n, e) {
    const t = sl();
    if (t.simulator && (An = t.simulator), An ? An.registerRenderCallback(e || (() => {
    })) : (An = new op(), await An.initialize(n, e), An.registerRenderCallback(e || (() => {
    })), An.loadDefaultCityOnce(), An.micropolis.enableDisasters = true, An.setSpeed(An.speed), An.setPaused(false), t.simulator = An), t.viewCount = (t.viewCount || 0) + 1, t.viewCount === 1) try {
      An.setPaused(false);
    } catch {
    }
    return An;
  }
  function lp(n) {
    const e = sl();
    if (e.simulator && (n && e.simulator.unregisterRenderCallback(n), e.viewCount = Math.max(0, (e.viewCount || 0) - 1), e.viewCount, e.viewCount === 0)) try {
      e.simulator.setPaused(true);
    } catch {
    }
  }
  const cp = {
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
  function ji(n) {
    return n < 0 ? "" : cp[n] ?? `City message #${n}`;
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
  ]), up = /* @__PURE__ */ new Set([
    20,
    23,
    41,
    42
  ]), Gn = [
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
  function dp() {
    var _a3;
    try {
      const n = Number((_a3 = globalThis.localStorage) == null ? void 0 : _a3.getItem(fu));
      return Number.isInteger(n) && n >= 0 && n < Gn.length ? n : 0;
    } catch {
      return 0;
    }
  }
  function hu(n) {
    var _a3;
    try {
      (_a3 = globalThis.localStorage) == null ? void 0 : _a3.setItem(fu, String(n));
    } catch {
    }
  }
  let Ot = X(null);
  function ln() {
    var _a3;
    const n = (_a3 = l(Ot)) == null ? void 0 : _a3.micropolis;
    if (!n) throw new Error("micropolisReactive: attach MicropolisSimulator before engine access");
    return n;
  }
  let Ws = X(0), ai = X(0), li = X(0), zs = X(""), va = X(""), ya = X(0), wa = X(0), ba = X(0), Hs = X(0), Vs = X(0), Ys = X(1), Ui = X(false), Ho = X(Ft(ao)), Sa = X(0), Vo = X(0), qs = X(0), wn = X(0), oc = X(0), ac = X(Ft({
    x: 0,
    y: 0,
    w: 0,
    h: 0
  })), js = X(0), Os = X(0), _a = X(0), ka = X(-1), xa = X(0), Ta = X(0), Ea = X(false), Aa = X(false), Oi = X(false), Ls = X(Ft({
    visible: false
  })), Pa = X(0), Ma = X(0), Ca = X(0);
  function Et() {
    var _a3, _b2;
    const n = (_a3 = l(Ot)) == null ? void 0 : _a3.micropolis;
    n && (F(Ws, n.totalFunds, true), F(ai, n.cityYear, true), F(li, n.cityMonth, true), F(zs, n.cityName, true), F(va, n.cityFileName, true), F(Hs, ((_b2 = n.gameLevel) == null ? void 0 : _b2.value) ?? Number(n.gameLevel), true), F(Vs, n.simSpeed, true), F(Ys, n.simPasses, true), F(Ui, n.simPaused, true), F(qs, n.cityTax, true), F(Pa, n.cityPop, true), F(Ma, n.cityScore, true), F(Ca, n.cityTime, true));
  }
  let Yo = null, Gs = X(null), pu = null, mu = null, gu = null, vu = X(Ft({
    strength: 0,
    at: 0
  }));
  const lc = 2e3;
  let Or = Ft([]);
  class fp {
    autoGoto(e, t, r, i, o) {
      var _a3;
      (_a3 = l(Gs)) == null ? void 0 : _a3(r, i, true);
    }
    didGenerateMap(e, t, r) {
      Et(), Pt(wn);
    }
    didLoadCity(e, t, r) {
      Et(), Pt(wn);
    }
    didLoadScenario(e, t, r, i) {
      Et();
    }
    didLoseGame(e, t) {
      Et();
    }
    didSaveCity(e, t, r) {
      Et();
    }
    didTool(e, t, r, i, o) {
      Pt(wn);
    }
    didWinGame(e, t) {
      Et();
    }
    didntLoadCity(e, t, r) {
    }
    didntSaveCity(e, t, r) {
    }
    makeSound(e, t, r, i, o, c) {
      pu == null ? void 0 : pu(r, i, o, c);
    }
    newGame(e, t) {
      Et(), Pt(wn);
    }
    saveCityAs(e, t, r) {
      Et();
    }
    sendMessage(e, t, r, i, o, c, d) {
      var _a3, _b2, _c2;
      F(ka, r, true), F(xa, i, true), F(Ta, o, true), F(Ea, c, true), F(Aa, d, true);
      const h = Or[Or.length - 1];
      r > 0 && !(h && h.index === r && h.year === l(ai) && h.month === l(li)) && (Or.push({
        index: r,
        x: i,
        y: o,
        picture: c,
        important: d,
        year: l(ai),
        month: l(li)
      }), i >= 0 && o >= 0 && du.has(r) && ((_b2 = (_a3 = l(Ot)) == null ? void 0 : _a3.micropolis) == null ? void 0 : _b2.autoGoto) && ((_c2 = l(Gs)) == null ? void 0 : _c2(i, o, true)), Or.length > lc && Or.splice(0, Or.length - lc));
    }
    showBudgetAndWait(e, t) {
      F(Oi, true), Pt(js), mu == null ? void 0 : mu();
    }
    showZoneStatus(e, t, r, i, o, c, d, h, f, b) {
      F(Ls, {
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
      Pt(wn), F(vu, {
        strength: r,
        at: performance.now()
      }, true), gu == null ? void 0 : gu(r);
    }
    startGame(e, t) {
      Et();
    }
    startScenario(e, t, r) {
      Et();
    }
    updateBudget(e, t) {
      Pt(js);
    }
    updateCityName(e, t, r) {
      F(zs, r, true);
    }
    updateDate(e, t, r, i) {
      F(ai, r, true), F(li, i, true);
    }
    updateDemand(e, t, r, i, o) {
      F(ya, r, true), F(wa, i, true), F(ba, o, true);
    }
    updateEvaluation(e, t) {
      Pt(Os);
    }
    updateFunds(e, t, r) {
      F(Ws, r, true);
    }
    updateGameLevel(e, t, r) {
      F(Hs, r, true);
    }
    updateHistory(e, t) {
      Pt(_a);
    }
    updateMap(e, t) {
      Pt(wn);
    }
    updateOptions(e, t) {
      Pt(Sa), Et();
    }
    updatePasses(e, t, r) {
      F(Ys, r, true);
    }
    updatePaused(e, t, r) {
      F(Ui, r, true);
    }
    updateSpeed(e, t, r) {
      F(Vs, r, true);
    }
    updateTaxRate(e, t, r) {
      F(qs, r, true);
    }
    delete() {
    }
  }
  const hp = new fp();
  function pp() {
    var _a3, _b2, _c2;
    const n = (_a3 = l(Ot)) == null ? void 0 : _a3.micropolis;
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
    var _a3;
    const n = (_a3 = l(Ot)) == null ? void 0 : _a3.micropolisengine;
    return n ? {
      w: n.WORLD_W,
      h: n.WORLD_H
    } : null;
  }
  function qo(n, e) {
    const t = yu();
    return !t || n < 0 || e < 0 || n >= t.w || e >= t.h ? null : e * t.w + n;
  }
  const q = {
    get engineCallback() {
      return hp;
    },
    attach(n) {
      var _a3;
      F(Ot, n, true), n.onPausedChange = (e) => {
        F(Ui, e, true);
      }, n.onSpeedChange = (e) => {
        F(Ho, e.id, true);
      }, n.onTileSetChange = (e) => {
        F(Vo, e, true), hu(e);
      }, F(Vo, n.tileSet ?? 0, true), F(Ho, ((_a3 = n.speed) == null ? void 0 : _a3.id) ?? ao, true), Et();
    },
    detach() {
      l(Ot) && (l(Ot).onPausedChange = null, l(Ot).onSpeedChange = null, l(Ot).onTileSetChange = null), F(Ot, null);
    },
    syncFromEngine: Et,
    get quake() {
      return l(vu);
    },
    get simulator() {
      return l(Ot);
    },
    get wasmModule() {
      var _a3;
      return ((_a3 = l(Ot)) == null ? void 0 : _a3.micropolisengine) ?? null;
    },
    memory: {
      get mapU16() {
        var _a3;
        return ((_a3 = l(Ot)) == null ? void 0 : _a3.mapData) ?? null;
      },
      get mopU16() {
        var _a3;
        return ((_a3 = l(Ot)) == null ? void 0 : _a3.mopData) ?? null;
      },
      get heapU16() {
        var _a3;
        const n = (_a3 = l(Ot)) == null ? void 0 : _a3.micropolisengine;
        return n ? uu(n) : null;
      },
      get mapWordLength() {
        var _a3;
        const n = (_a3 = l(Ot)) == null ? void 0 : _a3.micropolis;
        return n ? n.getMapSize() / 2 : 0;
      },
      get mopWordLength() {
        var _a3;
        const n = (_a3 = l(Ot)) == null ? void 0 : _a3.micropolis;
        return n ? n.getMopSize() / 2 : 0;
      },
      bounds: yu,
      tileLinearIndex: qo,
      mapByteAddress() {
        var _a3, _b2;
        return ((_b2 = (_a3 = l(Ot)) == null ? void 0 : _a3.micropolis) == null ? void 0 : _b2.getMapAddress()) ?? 0;
      },
      mopByteAddress() {
        var _a3, _b2;
        return ((_b2 = (_a3 = l(Ot)) == null ? void 0 : _a3.micropolis) == null ? void 0 : _b2.getMopAddress()) ?? 0;
      }
    },
    peek: {
      scalars: pp,
      tile(n, e) {
        var _a3;
        const t = (_a3 = l(Ot)) == null ? void 0 : _a3.micropolis;
        return !t || qo(n, e) === null ? null : t.getTile(n, e);
      }
    },
    poke: {
      setTile(n, e, t) {
        const r = ln();
        qo(n, e) !== null && (r.setTile(n, e, t), Pt(wn));
      },
      setFunds(n) {
        ln().setFunds(n), Et();
      },
      setCityTax(n) {
        ln().setCityTax(n), Et();
      },
      setPasses(n) {
        ln().setPasses(n), Et();
      },
      setSpeed(n) {
        ln().setSpeed(n), Et();
      },
      setGameLevel(n) {
        ln().setGameLevel(n), Et();
      },
      pause() {
        ln().pause(), Et();
      },
      resume() {
        ln().resume(), Et();
      },
      doTool(n, e, t) {
        const r = ln().doTool(n, e, t);
        return Pt(wn), r;
      },
      loadCity(n) {
        const e = ln().loadCity(n);
        return Et(), Pt(wn), e;
      },
      generateSomeRandomCity() {
        ln().generateSomeRandomCity(), Et(), Pt(wn);
      },
      clearMap() {
        ln().clearMap(), Et(), Pt(wn);
      },
      generateMap(n) {
        ln().generateMap(n), Et(), Pt(wn);
      },
      updateMaps() {
        ln().updateMaps(), Pt(wn);
      },
      updateEvaluation() {
        ln().updateEvaluation(), Pt(Os);
      },
      updateFundsFromEngine() {
        ln().updateFunds(), Et();
      },
      doBudget() {
        ln().doBudget(), Et(), F(Oi, false);
      },
      setAutoBudget(n) {
        ln().setAutoBudget(n), Et();
      },
      bumpMap() {
        Pt(wn);
      }
    },
    registerMapPan(n) {
      F(Gs, n, true);
    },
    registerEarthquake(n) {
      gu = n;
    },
    registerBudgetWait(n) {
      mu = n;
    },
    get messageLog() {
      return Or;
    },
    registerMapCamera(n) {
      Yo = n;
    },
    get mapCamera() {
      return (Yo == null ? void 0 : Yo.get()) ?? null;
    },
    setMapCamera(n) {
      Yo == null ? void 0 : Yo.set(n);
    },
    panMapTo(n, e, t = false) {
      var _a3;
      (_a3 = l(Gs)) == null ? void 0 : _a3(n, e, t);
    },
    registerSound(n) {
      pu = n;
    },
    clearBudgetModalRequest() {
      F(Oi, false);
    },
    clearZoneStatus() {
      F(Ls, {
        visible: false
      }, true);
    },
    get attachedSimulator() {
      return l(Ot);
    },
    get totalFunds() {
      return l(Ws);
    },
    get cityYear() {
      return l(ai);
    },
    get cityMonth() {
      return l(li);
    },
    get cityName() {
      return l(zs);
    },
    get cityFileName() {
      return l(va);
    },
    get demandR() {
      return l(ya);
    },
    get demandC() {
      return l(wa);
    },
    get demandI() {
      return l(ba);
    },
    get gameLevel() {
      return l(Hs);
    },
    get simSpeed() {
      return l(Vs);
    },
    get simPasses() {
      return l(Ys);
    },
    get simPaused() {
      return l(Ui);
    },
    get speedId() {
      return l(Ho);
    },
    get tileSet() {
      return l(Vo);
    },
    get optionsRevision() {
      return l(Sa);
    },
    bumpOptions() {
      Pt(Sa);
    },
    get cityTax() {
      return l(qs);
    },
    get mapRevision() {
      return l(wn);
    },
    get mapCameraRevision() {
      return l(oc);
    },
    bumpMapCameraRevision() {
      Pt(oc);
    },
    get mapView() {
      return l(ac);
    },
    setMapView(n, e, t, r) {
      F(ac, {
        x: n,
        y: e,
        w: t,
        h: r
      }, true);
    },
    get budgetRevision() {
      return l(js);
    },
    get evaluationRevision() {
      return l(Os);
    },
    get historyRevision() {
      return l(_a);
    },
    get messageIndex() {
      return l(ka);
    },
    get messageX() {
      return l(xa);
    },
    get messageY() {
      return l(Ta);
    },
    get messagePicture() {
      return l(Ea);
    },
    get messageImportant() {
      return l(Aa);
    },
    get budgetModalRequested() {
      return l(Oi);
    },
    get zoneStatus() {
      return l(Ls);
    },
    get cityPop() {
      return l(Pa);
    },
    get cityScore() {
      return l(Ma);
    },
    get cityTime() {
      return l(Ca);
    },
    get worldWidth() {
      var _a3, _b2;
      return ((_b2 = (_a3 = l(Ot)) == null ? void 0 : _a3.micropolisengine) == null ? void 0 : _b2.WORLD_W) ?? 0;
    },
    get worldHeight() {
      var _a3, _b2;
      return ((_b2 = (_a3 = l(Ot)) == null ? void 0 : _a3.micropolisengine) == null ? void 0 : _b2.WORLD_H) ?? 0;
    },
    getSnapshot() {
      var _a3, _b2, _c2, _d2;
      return {
        totalFunds: l(Ws),
        cityYear: l(ai),
        cityMonth: l(li),
        cityName: l(zs),
        cityFileName: l(va),
        demandR: l(ya),
        demandC: l(wa),
        demandI: l(ba),
        gameLevel: l(Hs),
        simSpeed: l(Vs),
        simPasses: l(Ys),
        simPaused: l(Ui),
        cityTax: l(qs),
        mapRevision: l(wn),
        budgetRevision: l(js),
        evaluationRevision: l(Os),
        historyRevision: l(_a),
        messageIndex: l(ka),
        messageX: l(xa),
        messageY: l(Ta),
        messagePicture: l(Ea),
        messageImportant: l(Aa),
        budgetModalRequested: l(Oi),
        zoneStatus: l(Ls),
        cityPop: l(Pa),
        cityScore: l(Ma),
        cityTime: l(Ca),
        worldWidth: ((_b2 = (_a3 = l(Ot)) == null ? void 0 : _a3.micropolisengine) == null ? void 0 : _b2.WORLD_W) ?? 0,
        worldHeight: ((_d2 = (_c2 = l(Ot)) == null ? void 0 : _c2.micropolisengine) == null ? void 0 : _d2.WORLD_H) ?? 0
      };
    }
  }, Zr = 1e-6;
  function jo(n, e, t) {
    return Math.max(e, Math.min(t, n));
  }
  class mp {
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
      this.panX = jo(e, this.panXMin, this.panXMax), this.panY = jo(t, this.panYMin, this.panYMax);
    }
    panBy(e, t) {
      this.panTo(this.panX + e, this.panY + t);
    }
    panToKeepWorldAtScreen(e, t) {
      const r = this.effectiveZoom();
      if (Math.abs(r) < Zr || Math.abs(this.tileWidth) < Zr || Math.abs(this.tileHeight) < Zr) return;
      const [i, o] = e, [c, d] = t, h = i - (c - this.screenWidth * this.screenAnchorX) / (r * this.tileWidth), f = o - (d - this.screenHeight * this.screenAnchorY) / (r * this.tileHeight);
      this.panTo(h, f);
    }
    zoomTo(e) {
      this.zoom = jo(e, this.zoomMin, this.zoomMax);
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
      if (Math.abs(r) < Zr || Math.abs(i) < Zr || Math.abs(o) < Zr) return t.fill(0), t[8] = 1, t;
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
  const gp = [
    "ok",
    "space",
    "bounds",
    "points",
    "_constraints",
    "_meta"
  ];
  function vp(n) {
    return gp.includes(n);
  }
  function yp(n) {
    return n ? Object.keys(n).filter((e) => !vp(e)) : [];
  }
  function wp(n) {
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
  function bp(n, e) {
    return wp({
      ok: (n == null ? void 0 : n.ok) ?? true,
      space: (n == null ? void 0 : n.space) ?? "screen",
      bounds: n == null ? void 0 : n.bounds,
      points: n == null ? void 0 : n.points,
      _constraints: n == null ? void 0 : n._constraints,
      _meta: n == null ? void 0 : n._meta,
      ...Sp(n),
      ...e
    });
  }
  function Sp(n) {
    if (!n) return {};
    const e = {};
    for (const t of yp(n)) e[t] = n[t];
    return e;
  }
  function _p(n, e) {
    let t = false;
    e.frame > n.frame && (n.frame = e.frame);
    for (const r of e.removed ?? []) r in n.values && (delete n.values[r], t = true);
    for (const [r, i] of Object.entries(e.updates ?? {})) {
      const o = n.values[r];
      (!o || JSON.stringify(o) !== JSON.stringify(i)) && (n.values[r] = i, t = true);
    }
    for (const [r, i] of Object.entries(e.propUpdates ?? {})) {
      const o = bp(n.values[r], i), c = n.values[r];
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
  function kp(n) {
    return {
      frame: 0,
      values: {}
    };
  }
  function xp(n, e, t) {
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
      __publicField(this, "viewport", new mp());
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
      this.canvas = e, this.context = t, this.mapData = r, this.mopData = i, this.mapWidth = o, this.mapHeight = c, this.atlasTileWidth = d, this.atlasTileHeight = h, this.tileLayers = f.map((b) => xp(b, d, h)), this.tileTextureURLs = this.tileLayers.map((b) => b.url), this.panXMax = this.mapWidth, this.panYMax = this.mapHeight, this.syncViewportMapSize();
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
  class Tp extends ol {
    constructor() {
      super(...arguments);
      __publicField(this, "atlases", []);
    }
    async initialize(e, t, r, i, o, c, d, h, f) {
      await super.initialize(e, t, r, i, o, c, d, h, f), this.context = t, this.zoom = 1, this.atlases = await Promise.all(this.tileLayers.map((b) => b.url ? Ep(b) : null));
    }
    render() {
      var _a3;
      if (!this.canvas || !this.context) throw new Error("CanvasTileRenderer requires an initialized canvas and 2D context.");
      const e = this.atlases[this.tileLayer] ?? this.atlases.find((o) => o !== null);
      if (!e) return;
      this.syncViewportScreenScale(false);
      const t = qh({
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
      const r = jh(t, this.mapData, e, this.mopData), i = new Uint8ClampedArray(r.data);
      this.context.putImageData(new ImageData(i, r.width, r.height), 0, 0);
    }
  }
  async function Ep(n) {
    const e = await Ap(n.url), t = document.createElement("canvas");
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
  function Ap(n) {
    return new Promise((e, t) => {
      const r = new Image();
      r.onload = () => e(r), r.onerror = () => t(new Error(`Failed to load tile atlas: ${n}`)), r.src = n;
    });
  }
  function Pp(n, e, t) {
    const r = (n == null ? void 0 : n.strideX) ?? (n == null ? void 0 : n.tileWidth) ?? 16, i = (n == null ? void 0 : n.strideY) ?? (n == null ? void 0 : n.tileHeight) ?? 16, o = (n == null ? void 0 : n.atlasWidth) ?? e - ((n == null ? void 0 : n.atlasX) ?? 0), c = (n == null ? void 0 : n.atlasHeight) ?? t - ((n == null ? void 0 : n.atlasY) ?? 0), d = Math.max(1, Math.floor(o / r)), h = Math.max(1, Math.floor(c / i)), f = d * h, b = (n == null ? void 0 : n.tileCount) ?? f, w = (n == null ? void 0 : n.tilesPerSet) ?? b, y = Math.max(1, Math.ceil(w / d)), k = Math.max(1, Math.floor(c / (y * i)));
    return {
      tilesPerRow: d,
      tilesPerSet: w,
      rowsPerSet: y,
      setsPerTexture: k,
      tileCount: b
    };
  }
  function Mp(n) {
    return n.sampling === "pixel" || n.sampling === "nearest" ? 0 : 1;
  }
  class Cp extends ol {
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
              this.tilesWidth = f.width, this.tilesHeight = f.height, this.tileSetInfos[r] = Pp(this.tileLayers[r], f.width, f.height), this.context.bindTexture(this.context.TEXTURE_2D, i), this.context.texImage2D(this.context.TEXTURE_2D, 0, this.context.RGBA, this.context.RGBA, this.context.UNSIGNED_BYTE, f), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_WRAP_S, this.context.CLAMP_TO_EDGE), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_WRAP_T, this.context.CLAMP_TO_EDGE), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_MIN_FILTER, this.textureMinFilter(this.tileLayers[r])), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_MAG_FILTER, this.textureMagFilter(this.tileLayers[r])), ((_a4 = this.tileLayers[r]) == null ? void 0 : _a4.mipmaps) === "gpu" && this.context.generateMipmap(this.context.TEXTURE_2D), d();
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
      this.context.uniform4f(this.tileProgramInfo.uniformLocations.tileSourceStride, e.tileWidth, e.tileHeight, e.strideX, e.strideY), this.context.uniform4f(this.tileProgramInfo.uniformLocations.tileSetInfo, t.tilesPerRow, t.tilesPerSet, t.rowsPerSet, t.setsPerTexture), this.context.uniform4f(this.tileProgramInfo.uniformLocations.tileAtlasRect, e.atlasX, e.atlasY, e.atlasWidth ?? this.tilesWidth - e.atlasX, e.atlasHeight ?? this.tilesHeight - e.atlasY), this.context.uniform4f(this.tileProgramInfo.uniformLocations.tilePolicy, t.tileCount, e.wrap === "repeat" ? 1 : 0, Mp(e), 0), this.context.uniform2f(this.tileProgramInfo.uniformLocations.tileRotateLayer, this.tileRotate, this.tileLayer), this.context.activeTexture(this.context.TEXTURE0), this.context.bindTexture(this.context.TEXTURE_2D, this.mapTexture), this.context.texSubImage2D(this.context.TEXTURE_2D, 0, 0, 0, this.mapHeight, this.mapWidth, this.context.RED_INTEGER, this.context.UNSIGNED_SHORT, this.mapData), this.context.uniform1i(this.tileProgramInfo.uniformLocations.map, 0), this.context.activeTexture(this.context.TEXTURE1), this.context.bindTexture(this.context.TEXTURE_2D, this.mopTexture), this.context.texSubImage2D(this.context.TEXTURE_2D, 0, 0, 0, this.mapHeight, this.mapWidth, this.context.RED_INTEGER, this.context.UNSIGNED_SHORT, this.mopData), this.context.uniform1i(this.tileProgramInfo.uniformLocations.mop, 1);
      for (let r = 0; r < this.tileLayerCount; r++) {
        const i = this.tilesTextures[r], o = this.tileProgramInfo.uniformLocations.tiles[r], c = this.context.TEXTURE2 + r;
        this.context.activeTexture(c), this.context.bindTexture(this.context.TEXTURE_2D, i), this.context.uniform1i(o, 2 + r);
      }
      this.context.uniform2f(this.tileProgramInfo.uniformLocations.mapSize, this.mapHeight, this.mapWidth), this.context.bindBuffer(this.context.ARRAY_BUFFER, this.tileBufferInfo.position), this.context.vertexAttribPointer(this.tileProgramInfo.attributeLocations.position, 3, this.context.FLOAT, false, 0, 0), this.context.enableVertexAttribArray(this.tileProgramInfo.attributeLocations.position), this.updateScreenTileArray(), this.context.bindBuffer(this.context.ARRAY_BUFFER, this.tileBufferInfo.screenTile), this.context.vertexAttribPointer(this.tileProgramInfo.attributeLocations.screenTile, 2, this.context.FLOAT, false, 0, 0), this.context.enableVertexAttribArray(this.tileProgramInfo.attributeLocations.screenTile), this.context.bindBuffer(this.context.ELEMENT_ARRAY_BUFFER, this.tileBufferInfo.indices), this.context.drawElements(this.context.TRIANGLES, 6, this.context.UNSIGNED_SHORT, 0);
    }
  }
  const Pi = 24, Rp = [
    1,
    1,
    1,
    1
  ], Go = "", Ip = `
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
  class Op {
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
        code: Ip
      });
      this.pipeline = e.createRenderPipeline({
        layout: "auto",
        vertex: {
          module: r,
          entryPoint: "vs",
          buffers: [
            {
              arrayStride: Pi * 4,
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
      const c = i.flatMap((y) => y.quads);
      if (!c.length) return;
      this.device.queue.writeBuffer(this.screenBuffer, 0, new Float32Array([
        t,
        r,
        0,
        0
      ]));
      const d = new Float32Array(c.length * Pi), h = [];
      let f = 0;
      for (const y of c) {
        const k = y.sheetUrl ?? Go, _ = this.sheet(k);
        if (typeof _ == "string") continue;
        const m = k !== Go;
        let S = m ? y.srcX ?? 0 : 0, A = m ? y.srcY ?? 0 : 0, E = m ? y.srcW ?? _.width : 1, N = m ? y.srcH ?? _.height : 1;
        y.flipX && ([S, E] = [
          S + E,
          -E
        ]), y.flipY && ([A, N] = [
          A + N,
          -N
        ]);
        const T = y.color ?? Rp, C = f * Pi;
        d.set([
          y.x,
          y.y,
          y.w,
          y.h,
          S,
          A,
          E,
          N
        ], C), d.set(T, C + 8), d.set(y.color2 ?? T, C + 12), d.set([
          y.dash ?? 0,
          y.axis === "y" ? 1 : 0,
          y.origin ?? 0,
          y.offset ?? 0
        ], C + 16), d.set([
          y.opacity ?? 1,
          y.rotation ?? 0,
          y.pivotX ?? y.x + y.w / 2,
          y.pivotY ?? y.y + y.h / 2
        ], C + 20);
        const B = h[h.length - 1];
        B && B.bindGroup === _.bindGroup ? B.count++ : h.push({
          bindGroup: _.bindGroup,
          first: f,
          count: 1
        }), f++;
      }
      if (!f) return;
      const b = f * Pi * 4;
      let w = this.buffers[o] ?? null;
      (!w || w.size < b) && (w == null ? void 0 : w.destroy(), w = this.buffers[o] = this.device.createBuffer({
        size: Math.max(1024, 2 ** Math.ceil(Math.log2(b))),
        usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
      })), this.device.queue.writeBuffer(w, 0, d, 0, f * Pi), e.setPipeline(this.pipeline), e.setVertexBuffer(0, w);
      for (const y of h) e.setBindGroup(0, y.bindGroup), e.draw(6, y.count, 0, y.first);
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
      return t || (this.sheets.set(e, "loading"), Lp(e).then(({ width: r, height: i, data: o }) => {
        var _a3;
        this.upload(e, r, i, o), (_a3 = this.onSheetLoaded) == null ? void 0 : _a3.call(this);
      }).catch(() => this.sheets.set(e, "failed")), "loading");
    }
  }
  async function Lp(n) {
    const e = await fetch(n);
    if (!e.ok) throw new Error(`sprite sheet ${n}: ${e.status}`);
    const t = await createImageBitmap(await e.blob(), {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none"
    }), i = new OffscreenCanvas(t.width, t.height).getContext("2d");
    i.drawImage(t, 0, 0);
    const o = i.getImageData(0, 0, t.width, t.height);
    return Fp(o.data), {
      width: o.width,
      height: o.height,
      data: o.data
    };
  }
  function Fp(n) {
    for (let i = 3; i < n.length; i += 4) if (n[i] < 255) return;
    const [e, t, r] = [
      n[0],
      n[1],
      n[2]
    ];
    for (let i = 0; i < n.length; i += 4) n[i] === e && n[i + 1] === t && n[i + 2] === r && (n[i + 3] = 0);
  }
  const wu = 9, Xo = wu * 4, Np = `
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
  class Dp {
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
        code: Np
      });
      this.pipeline = e.createRenderPipeline({
        layout: "auto",
        vertex: {
          module: r,
          entryPoint: "vs",
          buffers: [
            {
              arrayStride: Xo * 4,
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
      var _a3;
      if (!o.length) return;
      this.device.queue.writeBuffer(this.frameBuffer, 0, new Float32Array([
        t,
        r,
        i,
        0
      ]));
      const c = new Float32Array(o.length * Xo);
      o.forEach((h, f) => {
        const b = f * Xo;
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
  function Up() {
    return {
      sprites: [],
      extra: [],
      tileCursors: [],
      pointers: [],
      cursorScale: "auto",
      cursorSteps: Jh,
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
  function Bp(n, e, t) {
    const r = n.atlasWidth ?? e - n.atlasX, i = n.atlasHeight ?? t - n.atlasY, o = Math.max(1, Math.floor(r / n.strideX)), c = Math.max(1, Math.floor(i / n.strideY)), d = o * c, h = n.tileCount ?? d, f = n.tilesPerSet ?? h, b = Math.max(1, Math.ceil(f / o)), w = Math.max(1, Math.floor(i / (b * n.strideY)));
    return {
      tilesPerRow: o,
      tilesPerSet: f,
      rowsPerSet: b,
      setsPerTexture: w,
      tileCount: h
    };
  }
  class br extends ol {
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
      __publicField(this, "overlays", Up());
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
      }), this.mapTexture = this.createUint16Texture(this.mapHeight, this.mapWidth), this.mopTexture = this.createUint16Texture(this.mapHeight, this.mapWidth), this.pipeline = this.createPipeline(), this.overlayGpu = new Op(this.device, this.presentationFormat), this.frameGpu = new Dp(this.device, this.presentationFormat), this.overlayGpu.onSheetLoaded = () => {
        var _a3;
        return (_a3 = this.onNeedsRender) == null ? void 0 : _a3.call(this);
      }, this.tileLayersGpu = await Promise.all(this.tileLayers.map((y) => y.url ? this.loadTileLayer(y) : null));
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
      return e.cursorScale !== "auto" ? Math.max(1, Math.round(e.cursorScale)) : Gh(this.devicePixelsPerTile(), e.cursorSteps);
    }
    animating() {
      return this.overlays.show.tileCursors && this.overlays.tileCursors.some((e) => !!e.march || !!e.throb);
    }
    tileCursorLayer(e) {
      const t = this.overlays, r = ic[t.palette] ?? ic.x11, i = this.cursorUnit(), o = t.cursorStyle, c = 0.5 - 0.5 * Math.cos(2 * Math.PI * e / this.throbPeriod);
      return t.tileCursors.map((d) => {
        const [h, f] = this.worldTileToDevice(d.tileX, d.tileY), [b, w] = this.worldTileToDevice(d.tileX + d.tilesW, d.tileY + d.tilesH), y = i + Math.round((d.throb ?? 0) * i * c), k = Xh(d, r, o.look ?? "bevel");
        return {
          l: ys(h),
          t: ys(f),
          r: ys(b),
          b: ys(w),
          inner: (o.inner ?? 1) * y,
          code: (o.color ?? 1) * y,
          outer: (o.outer ?? 1) * y,
          dash: k.dashed ? (o.dash ?? 4) * i : 0,
          march: (d.march ?? 0) * i,
          ...k
        };
      });
    }
    pointerLayer() {
      const e = this.overlays, t = e.pointerScale === "auto" ? Math.max(1, Math.round(this.backingStoreScale())) : e.pointerScale;
      return e.pointers.flatMap((r) => Kh(r, t));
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
      const o = $p(r * 2, 256), c = new Uint8Array(o * i), d = new Uint8Array(t.buffer, t.byteOffset, t.byteLength);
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
      const t = await Wp(e.url), r = this.device.createTexture({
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
        info: Bp(e, t.width, t.height)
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
  function $p(n, e) {
    return Math.ceil(n / e) * e;
  }
  async function Wp(n) {
    const e = await new Promise((t, r) => {
      const i = new Image();
      i.onload = () => t(i), i.onerror = () => r(new Error(`Failed to load tile texture: ${n}`)), i.src = n;
    });
    return createImageBitmap(e);
  }
  const zp = [
    "webgpu",
    "canvas"
  ];
  function bu(n, e = {}) {
    const t = e.prefer ?? zp;
    for (const r of t) {
      if (r === "webgpu" && typeof navigator < "u" && navigator.gpu) {
        const i = n.getContext("webgpu");
        if (i) return {
          backend: "webgpu",
          renderer: new br(),
          context: i,
          webglContext: null
        };
      }
      if (r === "webgl") {
        const i = n.getContext("webgl2");
        if (i) return {
          backend: "webgl",
          renderer: new Cp(),
          context: i,
          webglContext: i
        };
      }
      if (r === "canvas") {
        const i = n.getContext("2d");
        if (i) return {
          backend: "canvas",
          renderer: new Tp(),
          context: i,
          webglContext: null
        };
      }
    }
    return null;
  }
  let Su = X(Ft([])), _u = X(Ft([]));
  function Hp(n) {
    F(_u, n, true);
  }
  function Vp(n) {
    F(Su, n, true);
  }
  function Gi() {
    return [
      ...l(_u),
      ...l(Su)
    ].sort((n, e) => (n.zIndex ?? 0) - (e.zIndex ?? 0));
  }
  const Yp = [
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
  function qp(n, e) {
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
  const lo = {
    fullSpeedScreenPxPerSec: 2400,
    rampMs: 2e3,
    minFactor: 0.15,
    curve: "smoothstep"
  };
  function jp(n, e) {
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
  function Gp(n, e = lo) {
    if (e.rampMs <= 0) return 1;
    const t = jp(n / e.rampMs, e.curve);
    return e.minFactor + (1 - e.minFactor) * t;
  }
  const Xp = {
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
  function Kp(n, e, t, r = lo) {
    const i = Gp(e, r), o = r.fullSpeedScreenPxPerSec * i, [c, d] = Xp[n];
    return {
      screenDx: c * o * t,
      screenDy: d * o * t
    };
  }
  function Jp(n, e, t = lo) {
    let r = 0, i = 0;
    for (const o of Object.keys(n)) {
      const c = n[o];
      if (c == null) continue;
      const d = Kp(o, c, e, t);
      r += d.screenDx, i += d.screenDy;
    }
    return {
      screenDx: r,
      screenDy: i
    };
  }
  function Zp(n, e, t, r = 1, i = 1) {
    const o = n.worldTileToScreenRect(e, t, r, i);
    return {
      x: o.x,
      y: o.y,
      w: o.w,
      h: o.h
    };
  }
  const Qp = {
    edgePx: 64,
    maxVelocityPxPerSec: 1200,
    ramp: (n) => n * n
  };
  function bs(n, e) {
    return n >= e.edgePx ? 0 : e.ramp(Math.min(1, Math.max(0, (e.edgePx - n) / e.edgePx)));
  }
  function em(n, e, t, r, i = Qp) {
    const o = (bs(t - n, i) - bs(n, i)) * i.maxVelocityPxPerSec, c = (bs(r - e, i) - bs(e, i)) * i.maxVelocityPxPerSec;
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
      var _a3;
      try {
        (_a3 = this.cutSource) == null ? void 0 : _a3.stop();
      } catch {
      }
      this.cutSource = null;
    }
  }
  const Ra = "cabinet-voice", cc = [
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
  ], uc = [
    ...cc.map((n) => new RegExp(`^${n} \\((Premium|Enhanced)\\)`)),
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
    ...cc.map((n) => new RegExp(`^${n}\\b`)),
    /^Microsoft (Zira|Hazel|Susan)\b/
  ], tm = /^(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Deranged|Good News|Hysterical|Jester|Junior|Organ|Pipe Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Ralph|Fred|Grandma|Grandpa|Eddy|Flo|Reed|Rocko|Sandy|Shelley)\b/, dc = (n) => {
    const e = uc.findIndex((t) => t.test(n.name));
    return e < 0 ? uc.length + (tm.test(n.name) ? 1 : 0) : e;
  }, fc = [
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
  ], Ia = "cabinet-voice-you", $r = {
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
  }, wt = Ft({
    name: "",
    you: "",
    voices: [],
    volume: $r.volume.normal,
    rate: $r.rate.normal,
    pitch: $r.pitch.normal
  });
  let hc = false;
  function pc() {
    var _a3;
    const n = ((_a3 = globalThis.speechSynthesis) == null ? void 0 : _a3.getVoices()) ?? [];
    wt.voices = n.filter((e) => /^en\b/i.test(e.lang)).sort((e, t) => dc(e) - dc(t) || e.name.localeCompare(t.name));
  }
  function Vr() {
    if (!(hc || typeof window > "u" || !globalThis.speechSynthesis)) {
      hc = true, wt.name = localStorage.getItem(Ra) ?? "", wt.you = localStorage.getItem(Ia) ?? "";
      for (const [n, e] of Object.entries($r)) {
        const t = Number(localStorage.getItem(e.key) ?? NaN);
        wt[n] = Number.isFinite(t) ? Math.min(e.max, Math.max(e.min, t)) : e.normal;
      }
      pc(), speechSynthesis.addEventListener("voiceschanged", pc);
    }
  }
  function mc(n, e) {
    const t = $r[n];
    wt[n] = Math.min(t.max, Math.max(t.min, e)), wt[n] === t.normal ? localStorage.removeItem(t.key) : localStorage.setItem(t.key, String(wt[n]));
  }
  function nm() {
    return Vr(), {
      volume: wt.volume,
      rate: wt.rate,
      pitch: wt.pitch
    };
  }
  function rm(n) {
    wt.name = n, n ? localStorage.setItem(Ra, n) : localStorage.removeItem(Ra);
  }
  function Oa() {
    return Vr(), wt.voices.find((n) => n.name === wt.name) ?? wt.voices[0] ?? null;
  }
  const im = () => {
    var _a3;
    return ((_a3 = wt.voices[0]) == null ? void 0 : _a3.name) ?? "";
  }, sm = () => {
    var _a3;
    return ((_a3 = xu()) == null ? void 0 : _a3.name) ?? "";
  };
  function om(n) {
    wt.you = n, n ? localStorage.setItem(Ia, n) : localStorage.removeItem(Ia);
  }
  function xu() {
    var _a3;
    Vr();
    const n = (_a3 = Oa()) == null ? void 0 : _a3.name, e = wt.voices.filter((r) => r.name !== n), t = (r) => {
      const i = fc.findIndex((o) => o.test(r.name));
      return i < 0 ? fc.length : i;
    };
    return [
      ...e
    ].sort((r, i) => t(r) - t(i))[0] ?? Oa();
  }
  function am() {
    return Vr(), wt.voices.find((n) => n.name === wt.you) ?? xu();
  }
  function co(n, e = Oa()) {
    const t = new SpeechSynthesisUtterance(n);
    return e && (t.voice = e, t.lang = e.lang), Object.assign(t, nm()), t;
  }
  const lm = (n) => co(n, am()), al = [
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
  ], ll = al.flatMap((n) => n.tools), Qi = Object.fromEntries(ll.map((n) => [
    n.id,
    n
  ])), cm = Object.fromEntries(ll.filter((n) => n.shortcut && !n.disabled).map((n) => [
    n.shortcut.toLowerCase(),
    n.id
  ]));
  function cl(n) {
    return "$" + n.cost.toLocaleString("en-US");
  }
  function Tu(n) {
    return `${n.label} ${cl(n)}`;
  }
  function um(n, e) {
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
  }, dm = {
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
  function fm(n, e, t, r) {
    const i = dm[n];
    if (!i) return false;
    const o = Xs(e, t, n);
    for (let c = o.y; c < o.y + o.h; c++) for (let d = o.x; d < o.x + o.w; d++) {
      const h = r(d, c);
      if (h !== null && h >= i[0] && h <= i[1]) return true;
    }
    return false;
  }
  const hm = (n) => Eu[n] ?? 1;
  function Xs(n, e, t) {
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
  function pm(n, e, t = false) {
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
  function mm(n, e, t, r, i = false) {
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
  function gm() {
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
      const e = JSON.parse(((_a3 = globalThis.localStorage) == null ? void 0 : _a3.getItem(Au)) ?? "{}");
      return typeof e.speakPies == "boolean" && e.speech === void 0 && (e.speech = e.speakPies), delete e.speakPies, {
        ...n,
        ...e
      };
    } catch {
      return n;
    }
  }
  const At = Ft(gm()), Jn = new ku((n) => `/sounds/${n}.mp3`), mi = new ku((n) => `/sounds/${n}.mp3`), vm = {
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
  }, ym = {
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
  function wm(n) {
    return ym[n] ?? null;
  }
  const ul = (n) => `tools.${n}.label`;
  function bm(n) {
    return typeof n.action == "string" && n.action in Qi ? ul(n.action) : n.submenu && n.label ? `pies.${n.label.toLowerCase()}.label` : null;
  }
  const Xn = Ft({
    last: ""
  });
  function Sm() {
    if (!At.speech) {
      Xn.last = "Speech is off";
      return;
    }
    if (At.speechSource === "synth" && !globalThis.speechSynthesis) {
      Xn.last = "This browser has no speech synthesizer";
      return;
    }
    Xn.last = "Trying\u2026", dr = {
      token: "",
      at: 0,
      heard: false
    }, dl(ul("road"), "Road"), setTimeout(() => {
      Xn.last === "Trying\u2026" && (Xn.last = "Nothing started in two seconds: the synthesizer may be stuck. Reloading the page usually frees it.");
    }, 2e3);
  }
  let dr = {
    token: "",
    at: 0,
    heard: false
  };
  const _m = 2e3;
  let Ks = false;
  function Bi() {
    Ks || (Ks = true, Xn.last = "This browser's synthesizer does not speak: using the recordings instead");
  }
  let gc = false;
  function km() {
    const n = globalThis.speechSynthesis;
    if (gc || !n) return;
    if (gc = true, !n.getVoices().length && Iu()) return Bi();
    const e = new SpeechSynthesisUtterance(".");
    e.volume = 0;
    let t = false;
    e.onstart = e.onend = () => {
      t = true;
    }, e.onerror = (r) => {
      t = true, r.error !== "interrupted" && r.error !== "canceled" && Bi();
    }, n.speak(e), setTimeout(() => {
      t || (n.cancel(), Bi());
    }, 2e3);
  }
  function dl(n, e, t = 1) {
    if (!At.speech || !e) return;
    mi.stopCut();
    const r = {
      token: n ?? e,
      at: performance.now(),
      heard: false
    };
    dr = r, !Ks && globalThis.speechSynthesis && Iu() && speechSynthesis.getVoices().length === 0 && Bi();
    const o = (At.speechSource === "custom" || Ks) && n ? wm(n) : null;
    if (!o) return La(e, t, r);
    Pu(), mi.play(o, {
      cut: true,
      volume: wt.volume * t
    }).then((c) => {
      dr === r && (c ? (r.heard = true, Xn.last = `Recording said "${e}"`) : La(e, t, r));
    });
  }
  function Pu() {
    const n = globalThis.speechSynthesis;
    return !n || !(n.speaking || n.pending) ? false : (n.cancel(), true);
  }
  function La(n, e, t) {
    const r = globalThis.speechSynthesis;
    if (!r) return;
    const i = (o = true) => {
      if (dr !== t) return;
      const c = co(n);
      c.onend = () => {
      }, c.volume *= e, c.onstart = () => {
        t.heard = true, Xn.last = `Synthesizer said "${n}"${c.voice ? ` (${c.voice.name})` : ""}`;
      }, c.onerror = (d) => {
        d.error !== "interrupted" && d.error !== "canceled" && (Xn.last = `Synthesizer could not say "${n}": ${d.error}`);
      }, r.paused && r.resume(), r.speak(c), setTimeout(() => {
        dr !== t || t.heard || (r.cancel(), o ? setTimeout(() => i(false), 30) : Bi());
      }, 900);
    };
    Pu() ? setTimeout(() => i(), 30) : i();
  }
  function Mu() {
    var _a3;
    Jn.enabled = At.effects, Jn.volume = At.volume, mi.enabled = At.speech;
    try {
      (_a3 = globalThis.localStorage) == null ? void 0 : _a3.setItem(Au, JSON.stringify(At));
    } catch {
    }
  }
  function Rr(n) {
    var _a3;
    Object.assign(At, n), Mu(), (n.speech === false || n.speechSource) && ((_a3 = globalThis.speechSynthesis) == null ? void 0 : _a3.cancel(), mi.stopCut());
  }
  function xm() {
    Mu(), Vr();
    const n = () => {
      Jn.unlock(), mi.unlock(), km();
    };
    return addEventListener("pointerdown", n, {
      capture: true
    }), addEventListener("keydown", n, {
      capture: true
    }), q.registerSound((e, t) => {
      Jn.play(t.replace("-", ""));
    }), () => {
      removeEventListener("pointerdown", n, {
        capture: true
      }), removeEventListener("keydown", n, {
        capture: true
      }), q.registerSound(null);
    };
  }
  function Tm(n) {
    const e = vm[n];
    e && Jn.play(e[0], {
      speed: e[1] / 100
    });
  }
  function Em(n) {
    var _a3;
    const e = ul(n);
    dr.token === e && dr.heard && performance.now() - dr.at < _m || dl(e, ((_a3 = Qi[n]) == null ? void 0 : _a3.label) ?? n);
  }
  const vc = 0.6, Am = 1.8;
  function Cu() {
    if (!At.sorry) {
      Jn.play("bop", {
        volume: 0.5,
        speed: 0.6
      });
      return;
    }
    const n = vc * (Am / vc) ** Math.random();
    Jn.play("Sorry", {
      speed: n
    });
  }
  function fl(n) {
    if (!n) return;
    if (!At.speech) {
      Jn.play("woosh", {
        volume: 0.4
      });
      return;
    }
    const e = n.label ?? "";
    dl(bm(n), n.submenu && e ? `${e}?` : e, n.disabled ? At.disabledVolume : 1);
  }
  let Ru = false;
  function Iu() {
    return Ru || performance.now() > 3e3;
  }
  globalThis.speechSynthesis && ((_a2 = speechSynthesis.addEventListener) == null ? void 0 : _a2.call(speechSynthesis, "voiceschanged", () => {
    Ru = true;
  }));
  function Pm() {
    const n = {
      token: "thanks",
      at: performance.now(),
      heard: false
    };
    dr = n, mi.stopCut(), La("Thank you!", 1, n);
  }
  function Mm() {
    Jn.play("bop", {
      volume: 0.8,
      speed: 0.7
    });
  }
  function hl() {
    Jn.play("bop", {
      volume: 0.6
    });
  }
  function pl() {
    Jn.play("oop", {
      volume: 0.8
    });
  }
  function Cm(n, e, t = 1) {
    const [r, i] = n, [o, c] = e, d = o - r, h = c - i;
    if (d === 0 && h === 0) return [];
    const f = [];
    if (t <= 1) {
      let w = r, y = i;
      const k = Math.sign(d), _ = Math.sign(h), m = Math.abs(d), S = Math.abs(h);
      let A = 0, E = 0;
      for (; A < m || E < S; ) E >= S || A < m && (A + 0.5) / m < (E + 0.5) / S ? (w += k, A++) : (y += _, E++), f.push([
        w,
        y
      ]);
      return f;
    }
    const b = Math.ceil(Math.max(Math.abs(d), Math.abs(h)) / t);
    for (let w = 1; w <= b; w++) {
      const y = w / b, k = [
        Math.round(r + d * y),
        Math.round(i + h * y)
      ], _ = f[f.length - 1];
      (!_ || _[0] !== k[0] || _[1] !== k[1]) && f.push(k);
    }
    return f;
  }
  const ml = "smoke-puff", Rm = 1, Im = "airplane", Om = 3, Lm = "x11-sprite-plane.png", Fm = 48, Nm = 48, Dm = {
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
  }, Um = [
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
  ], Bm = {
    schema_version: Rm,
    id: Im,
    engineType: Om,
    sheet: Lm,
    frameWidth: Fm,
    frameHeight: Nm,
    defaultMeasurements: Dm,
    frames: Um
  }, $m = 1, Wm = "helicopter", zm = 2, Hm = "x11-sprite-chopper.png", Vm = 32, Ym = 32, qm = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: -8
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
    schema_version: $m,
    id: Wm,
    engineType: zm,
    sheet: Hm,
    frameWidth: Vm,
    frameHeight: Ym,
    defaultMeasurements: qm,
    frames: jm
  }, Xm = 1, Km = "train", Jm = 1, Zm = "x11-sprite-train.png", Qm = 32, eg = 32, tg = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: -8
    }
  }, ng = [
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
  ], rg = {
    schema_version: Xm,
    id: Km,
    engineType: Jm,
    sheet: Zm,
    frameWidth: Qm,
    frameHeight: eg,
    defaultMeasurements: tg,
    frames: ng
  }, ig = 1, sg = "ship", og = 4, ag = "x11-sprite-ship.png", lg = 48, cg = 48, ug = {
    hotspot: {
      kind: "attachment",
      x: 48,
      y: 0
    }
  }, dg = [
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
  ], fg = {
    schema_version: ig,
    id: sg,
    engineType: og,
    sheet: ag,
    frameWidth: lg,
    frameHeight: cg,
    defaultMeasurements: ug,
    frames: dg
  }, hg = 1, pg = "monster", mg = 5, gg = "x11-sprite-monster.png", vg = 48, yg = 48, wg = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 16
    }
  }, bg = [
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
    schema_version: hg,
    id: pg,
    engineType: mg,
    sheet: gg,
    frameWidth: vg,
    frameHeight: yg,
    defaultMeasurements: wg,
    frames: bg
  }, _g = 1, kg = "tornado", xg = 6, Tg = "x11-sprite-tornado.png", Eg = 48, Ag = 48, Pg = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 36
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
    }
  ], Cg = {
    schema_version: _g,
    id: kg,
    engineType: xg,
    sheet: Tg,
    frameWidth: Eg,
    frameHeight: Ag,
    defaultMeasurements: Pg,
    frames: Mg
  }, Rg = 1, Ig = "explosion", Og = 7, Lg = "x11-sprite-explode.png", Fg = 48, Ng = 48, Dg = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 16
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
  ], Bg = {
    schema_version: Rg,
    id: Ig,
    engineType: Og,
    sheet: Lg,
    frameWidth: Fg,
    frameHeight: Ng,
    defaultMeasurements: Dg,
    frames: Ug
  }, $g = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAhAAAAAwCAYAAABAM0OWAAAOXElEQVR42u1d7XXjKhAd3tkmsg2kDEtlpAGnDKQynAZchlAZbiApg/cjHi3GfAgJoUGee05Odp3EBsTM3LnAAMBgMBgMBoORCMFDwGDkwzAMuus6aJpmek0pBUqN0DSnp9e7roO2bdkOGQwGw8TpdNI8CoxXgvZASqmHYXh6fRgGthEGg1El/tuaPDCJYLwSlFLO103lgXH8xAm/eDQYjBWZGGdY7FBiONoccSkNtgIxDEPVtsF2Hbd3rbU+nU5aSsljxWCkOtBXD5xSygdHwgTCP1eOGJBchKF24nD0Z5aLQGittZFHMYlgMFIczD1Y6mEYXtJ4pJST80BHwgTC7WiPHIyQMKACcTRixHM6njwwiWAwFmYor0ggTPKAZIqdh588HJlAYD+P1D97iYZJhNsHoO0ziWAwEh3M+fz9kgTCRR5eVYV5dfIAAHA+fx+yj0wi5pMIe6yO6gseOgmgD9OfA/RlK2x2CuPr6+9LOoyu6wDg3278rutAKQV93/NZfwDQGrTvpMKRHKmLNB5pGcOGUgq0pulo9VNsK4O+74VSCq7X94fTOV3XQS4SQSnAoe9DQ68dU38084fiBOJ8/qbv6Cf724Y8oOMoSR4oZwG/Wap+cDRKqUMXUjoqkW7bVthBEUDTPLZtmPhDkCtEIt7eLtC2bTYSYSoaEyvX+0c5+6gyhTbl7A+rJqxAPE7uyf7WSeku8tC2Lby9XYorD1SzgNPppE1VprQj3ws1EOkcc86c/5RIhB3E9ggKfd8LKeUqJQL3UQ3DoH19qD1gk48XrJqUAfU9EDoAbO9cJ2jvecC+79VnVw0CCuTBN9ZHlPT1r/lqKaU290BIKQ+1nupa36e2J4JS5c+7T5i9JwKPfvuqmFLbV+Fr41Hmdy1trn3cscgM6U2UZuCPEQmfM3SRB7gHDkpGTM2p2DURco4XBcOx9kA8zKc9A1jOsTE3CPqIxN7kkGKbkFT6SEQKaaC2Cdk8fXcEAmHHiBo2Ch9i7Gs5hZFioDaZoKY8UMwC7LaYioNZrU9Kqa26GasNnooDshWIvTPxNW0w3wPH2rQJF5HYmzCZ7aASbENKRCyxoXyXiq/ttZ7QoajyzCX2VY99DQpEKonwGTkV5YFqFhCqvmiSCBzbpe19eo4ElgpcCsQujtDyhUuCjusZ+dQ5ChU3fctmVHxRSIlI8UUl7HQtgdhzOXdNn+z+GAUSmfSwAhGf+D5joKg81JoFuArtpBIAqmuvVBSItZkrEpCaJN2QTVNqo0+JmIOt7HBpwA0lY3vM/bVF3Hx32uzRj7lEqMZll+oJhM/JziEPVJSHWD9qUoFSlAifs6UUICgtYaTOCV9Qo7z5FR3uVnaQU2FZokRsMY9s37bGjqnsPcE+remPa0mudFBO6Yfd5hpUkyfjNe/BSD3VQDVr2VJ5yO2QfBknxWdgr1GnOMlQxkNlPlHbA7FkrFzkgfImrZAdr7WxnOvLVpXaWSRiq0CcgyBSOykSIEX/Nv7e/50yj0rHs1QCUXLc/+QkDk3TAH59fv4AwG36+b0io1ZKwTiOJAsH9X0vmqZ5Omdtn3MH+K3zIKWEpmlAKaXX9AmrVeIEWFNYyXdGHJ/LOI6kxhzH9j6OU/vv4619dTSklN7z8JQqXX59/YXLZf84a46tayxD42wX/rKeEbkExtXPUP/X2NpaezLbdL2+A8Dj+Nq+Z4eia3oYhn/tbVtQw+BsR2yMS9ul+XlN0zh9q7r3zRecXW1GXwozl1m7rlsV88w23PsA5jOZ016llPbZ65r2/cllsMagTo7z42NwDjxlItG2rTCLtbjIw/X6PpGHXI6oRMDIQXa2IG0AoLu+h0brWSQiVExnKyertdZIdOzPM0mQ/frPz2eQ+Pj+3vyZEELknte2A2ma5sm5esmDENBJSbI8u+2HctpYaN6tsXv8rtQF2raHYRjA5X+2HG878BgBF9YGXHOeQcLepvWBd5zGDhOU3M8wJU4u7Qu2Hcc2JPwtTaqGYdBLxvvPmgFxEQfEbwW+W9DIqRKJtm0Fyj4h5WGLzN7HlHOQEqoqRN/3AqTUnScLM0lEzAFsmeW4GLwvG8fXbQXCtpdQNp/b0YUyRHveucjD9foOTQNkyYNPfZg7P4Zh0Jhhm76gRFvnKBHbZuvjkxL4e7/JvurZ0sD2O6Yn6LrnMS6phLRtC6fTaRWJwOfRNM2kVqMKYRI8+/+u111/syYeJBOIueuePgXC838NAFkyrS0Chk95ML9vmdmbbD8kIc6RESmqEEgi+r4HKaW+Xj+dJCIWVE2WvjV842y/7itl7fr7LWR21/iESIRNnE3y8PZ2ASHKEIfT6aSXBs3QHLg7Yq8PUx5p2EVc1841nz/0KREQWNJbn7j8C7aWX9sriZsC79Lga5J1s4z++/sVvr7+TraJ1y6cz9/T6ymv+X7ncnmD0+k0EcA1CgQ+i3EcRdM0WkoJSimQUj7MR58yju1A0uAgGNsuYaRumAopELHP2JtI+O62cJGHHJliQD4UPgcX2lATM/pUKTGHnJhCJKQEJ4mIBZRN1SwhHurLh4KwTaRdeyBmy+wZTWEcR6GUimbpPvJQQnVA4uBa0tkDWmttElMzO1dqXPx45syfmBqXl0A0ziW49/frNI/NgLsmsPrew/xuBjycuxlIifjt60X/Bt4L+vv7b1wAX//n62/3RPhmJMQ3uN1O8PFh/+zxd5S6TX3ItQfiHh8fSIAZJ1wbJo0Yln3eRN9QA+glF3OYnTQlmBSHLWa0rwR5QAfqIg+m011q2FqD7jr5JB8mj9mGQPmsFJG4b+x7yMJiROK+PLNp21KJ9OfnD1wubw/Z/9xnugWRNi81c81hx02pIAstWeDOdhyncRyBwkGP0HgtmW9IkkLzwNj34LSBvu+F1lrnmiOuJau2bQXu/VlDiubYbizor+mTY1/UtDE0pOiGNmqX8oNmsjhnLPB3TeVly7bGFQjLgNOk21v097zvqXXW7CsWFIQQIqQ8zMkcli4N+OTDHDIpFTlxmRIhdWxn+lzVJZ8Q8TspU5byUk9hbK3AuezNRR5wya7UfodxHIVNIpCExTLWOVnt3O92xn27dQ+b8SzCujrbdz0fHHOfDaCCqAF07kTLDLh2thtZQo2qWyVPkYSWNM12+trkShi3Dsg5xsxu767L1XohwKoDkVoyutQZc1eVPV+dh63OObvOYGPdhvP5W5/P3xoAnv699vuc38Hz7mabSqpBc8/I71VjIXbxkV0HwlWYZq9z5ZEiUdoY/+KwL+qa82XO09AX9mvOl92mHHMu5EdcS5Nzik3lmMe+mglzS8TXcGPo2udUW1Xlrf1KfAlj4fG1z88f+Pi4PWSHexxfmyNH+45qutZ9tzhC6JMPzZ8vYZ85pcTS2QOOM2YRPz+f8PFx8y5nlFi+iDlg16kkIQTo+/FUcwkD/79HhmAuY/iUB3PJrvSzX9OvOftkfIrKnFMYZrBesmwZ8h+h95NS6pgNrPGXJmlY+qxNm3X59BrmUMwvl1Yf1rZ5b7+4uBNA/DKtNRUmc1e6i5WRfbgyOVA5Dd9rTqZWE/OPVeujVOnUViRcCsTe7cU2hpQH+5puyqWr59pmrB+YYYdU0LWVKNcorqGqrRSqglK7CyNXjKipD3Ypa6gRpuRGmUC4yEOqMedYeoldZGNLiKHPqF1GDJXiDkm5FLNhLOm+11JFyjibxNkmDzU5UN89GDmJ0Jr3WmOTUsrJ/lOeTanbUUO2W2scq+1iqurJAwUFYo7BeMlDwuVYuS5yymngsQttKBtBjPzElAiK/aFyF0aMPPiUB8q3WZZSCLfKaJe0x/ZbthIXyka37n9tNwGn+qPa2lw1gdhLgXAZjG00pnxrG1lqW6ldJV2rjJh6pXoNSgRFArFEeahNxdr6Ns7FBMLiEEuDublkYauXoWe4NXmi5gtzJaI19WOy78Q6P6xARCayy7gMmRmy7qre8eHVdhvnHOWhViUCM3sqBGKt8lCTLB0ipHu2a4t5in4s9PxK2L5P/ayZQFSfzbMCsdyofI4Pg2lOo8p5pCqHg6ola0wJWLiHAJ8bdSWCkgIRUh7MIJRy5JoyifDZP4W5sYWPMFWXvdbuXfOm9jjGBKKwYdjZobn7fG8nYi5bbGFUFCZaTeuQc3bM26QhpHZRCxRUFIiQ8hDKaOeQCcrLGUfa0JcawPGZl7T7oxEICoryaxGI3/qR2qVA7PUQkETEjkoe0YlQNuS5xCFV8aIU3CgoEDHlYY79zCES1G2htuOoeey+rM+15xpHRMZiBcImEPvufoaXyURqWofMmSFSVCL2ViBSlYejkNPQHHsVArGH4khlHxijHP7b6o3x9jUKEAIElUupSsGqhkiyEpkQQuB9J+KOpdXq7ndnwPX6/lD/vus62JNE+K7zLkEect9t0bYtPiYxGRbRufVKsKtb7lV9UJjY4SJExoEIxF6O04f7PeoPRnbkpYxaIO5+J8d79X0v3t4u0LYtGRKxB5H2lEbPeiV3LUHCnlsULqfbOnGornQxg+EgEEWqn6UiVvWxdvA6JJ09EXvsgVi75+GIiJWnPoICcfS9XYwXUyButw+SHR7HURw5C3m4TOhF1WVUIjAj2zP7vFzein6e2Ufse07loUaIJ3X9WGjbVtR4WRWDEWTFFDZQhtrHT+n4SoRxZLd4MS37s7dWAVBdA4CpsNArKw8MBmNzcr6N48Tsx876mCUzSpMIzMZRnSm1Rox2YKogW342kiO8dhgAXlp5YDAYlakOrkIz9nlszv4ZpYHFkUofbyu532avPjIYDEZ28uC6rOoVijkxGBzUGQzG0ZFtE6WvzsLRj00xGCHgkgUfrWMwGEfDn1xvhOuu9q53pUZoGvX0+sNpAQbjBUgEg8FgMBgMBoPBYLw0/gcTjWyen08+0AAAAABJRU5ErkJggg==", Wg = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAAgCAYAAAD9qabkAAAHjklEQVR42u1d7XXzKgwWPVkiXcb2GO8C6RiYMZIF7hg4y6Rj6P5IlCgEgzBg0zack1O3tUGgr0cSJgoWNARA398VgIJ3+7MNEVCptwz8TuYCIH1y7nm339u01m++/7C2kyq/xLvze6TP5BqlNxJ5t7/ojCU6WH2wms/+dSSC2D7t1lrUWiP9/Ak0/wYUnqsfvH2U8Pwha1RSCYke+oTGpc8aRoAveinjoxSonwSpjTFqHHWzhqo1/ubIfkznUmT/I0f5tdYYE9JSSrjUGNUyAlwQ+KK7DMgRFmOMatmrDsOg+r5vHqVM0/SSn4it6xr8bVb2JQ/drCoCAEo81dahRGkkssYz5LlC6zvnndb0UETnWsYqZb4UnlCoElvPNfnbrOzHHrgtIHZddzcCt+viE9lacbcyZK7QcuWSKvlahiAXYtfM/fA8hdTzt5LzWkP2P1LgBi0iwb7z+T8AuIiEYQkcKV1JyA0H1sqJ8DWcpgmstff6ujQPwuPBmt4JAbAfhqqJ19zcT9/3MAyD0loH9ym0lPNaS/Z3KZ1M0/T0e9f9g/P5HLxnDe8zDIO60vNAIefzWdUQwlKMCPU1DINyDam1FvthgJxYsAT9XIioP86DuXu2in+n23peNykZ1QJ/c5tPzl0eVIEdWmvsug6pWWuRx1hd12EsXi0Jf2gsRHwKR2IhyRIksnVshwBorUVE3AyixuLsliA1yaakjxb4K33elXOeg1uS29ilEnazOAgAMI4jPIcEZ9X3/SqJIK01TtMEpBBXJHIBgM9VEUho0Ql6lkIfFuA+Z6WUcukwxkRDgqXeKfbcOI5gjCk2pvQZ37x5qJrrkamKMNdia14X9TzknfQhJAeitYghAPK45HXJ60usUCkE4NKBiDQ+AlyKIgDJve5YsYRoSt/uPXfPdmuHwwUlxqgmApIgk9Jr7s73cLjck30+emLJw9I8roV8Hgjgcvf+HIVn66BE8a67vp5DAFqQ2gbApcE1RAwaifpGhPviudcSmrkBcg1SbJ/EUnhK684NgWT9ayjj4XC508GNUc64KeEfd0Bzyh/qMybvvo/r9EobgdhzZASIlq7rxHro9p0cAnRdhwT9XbgLlUtOBG84DRye8U0pPjjqhUUKFADd+4BPoccPhwsej/sXCOxAwyR4npqMpbnS9TRNMI4jGmNUqfEkUHS/PwLAdfzjsYfTqX6CjMsBrUPpDUm3MfjvXjkjRfv+/oLT6VPFkBIleXP576OF66FUDlQK46lDsrBECP0MDZrK+ND97vjuwhhjVCgrOte3r4TZDwNM1opoJiMwjiMMw+DGaC/xYmxN5v5/OFxwvz8+Md+97vs+GJ9K+CHdDcqV0M1NpPYZ+z/FuqG5f319e5XR17fvb8/Kf+WhtfaJv6FGcsf75rmEmFLGSvHXqgaizyDExnD7/kixPNSpj8kPz2mqvolHMNOdNDdGWutFJRHezzAMivrg1y00Em4f4+majGDNxKcPZpJg1niPwVqLxhjFDY7PEMQ8ce1GoYh77dK7pNF+hpAB5HoSaztotM3BxeNx7xX8aZrgfD5HYU/IutLizSk7/Z088NzzD/rmvX8u/OXQv+97cEMiX6WgJPwPJcFC/8sJA0j4aa25R3ZDgZwwiCHZOw9preeaD3UgwIsjkhjG2BoRfUoppbVGmj/Rd70+ini6W8qkr69vOB6vg35/f8Ejjl4GJXNiIanySwQsxQNzhrqwlMeMJVGRE2ah61GoHNd1XVUDTeVg3/g1y8G+3A7RQGOXyIHQOs+FemR8JEYWEZDelBxHAwAa6XrpCUpcDqZpQu4QaE2kebDF2UiqBNTIhPqedSsPa5TAErKyIg+YQoe0IsNLQVCoFJoyNmWiqcX4sbQk5yuB8bZkXKk81OJx7rNuKdTdpBfrc5cDRUpkkaXjIyLy+PxmB5PgXg0kwiApOl4JS20ECnkAbvmvFn/9zVDrt08AuIAxn0+b0ZZ4/piM8+Sdj8fSZFupEDiEBE6nT0VVGNKXe9Iwh55QTX4OAZR+k8ln0WpY1NpzSe1T+GYmOHsgggigBPqYq7/TnoS6COAxv5Sk45K9AFvLTJbc3pBAEVrm3vbiSln6jTDajJM7iZ98nkDq24MEx3N3QkpCAM/r4Cg9w2Dp2L75SRxDzphbO4xc2ecbx3Id6Yui13oNlASIE7z1QQ1bGJKtvFPoHuLHc0x+eTIAISFbUxlLzXlLfpWQfb5dmCP3jyXE8PeuJ2tB8m56quenOjYvvUiPYXKPcypF1xbnCdQ6VzFn3Ne8xid03T8AAHjN06SP3+Kc18h5SWhLORSUaEG8liN5xSY7N8XheS3P71qrLZBIDWv8m9AHzz2UgOIteOSWjgRLkXtJ2FZMX30QvVTMz8cIGYAt2xbHk2+RB5EagVrnQm6V+/mNx88XPbPR9dS1lLRF5d8SifwV9NGSR27hWPDSektt8VZgvqOpZmtpD34oPltzLOmRW3RfLn2t7AeJzbnkUWRb8bd2o6Pms7/D8f09cG2jj1Zq27W/k+H9fZR5bfdegp/dWkQftTzxb/TIDcjP8oTC+6ug3+jjraA/u/0P+rggDXgUNLkAAAAASUVORK5CYII=", zg = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKAAAAAgCAYAAACVf3P1AAACr0lEQVR42u1bUXKEIAxNOnsv4GTRkwEnoz8bG6nbKqgLbN5Mp2tbnUieL3nBAigUCoVCoXgDsOZk732Sx8451CVV3ALvfUopJQBIAJCMMctnXR3FLeRjAubIlVGheIVH6YkhBCajKOgIkNJwD1v+s5ZbDY7XOVfdYjWdFP4yxgyrgHmb0fr9ycok4255jb9q1G+apqHbDGstWGvBGLNSeWsttEZCjhfwt+gRUbMkfNReYGQSokhm4tbi+Z1J2EI5Xsgn4usFX0q+PxP7S/UlWlDCFfk2ckNEY5oQeaNbybnSBJTiiFqFEMBaC0QE1loIIWze6zuVsHfyVZsQY8yVJmRzxFODow25MSZ57xMRLfeaN/rvMiav4uBYiWj5PGwJvqoMczKXJxgrxUWcfyQhMUacpglYZVgBt1TnznL8n/JJFY8x4rAEvJp88zyf01g/z1+52YMkZPJxCX5XT/gX+TgmbhlaJ1+zCggAP+Q7ETHG0vOaUMKRlK8bF4yIi/LwXK7kGCvLeIwRpRG5Wwn3Kh/H2oufaHYO6L0H5xwQ0SrhkmBHjrmfrHHs8zwjAKTcFV/tjvcqn4ixG2DpguSLnZeA0oXna18x2jmrNBFRyokuS/RZa7FH+eTveiNfcQmW5DhbAZ1zKBPGSZbJ/i+2rb8/sy+a5xll8l/2hPXbdpvbayMoX7UC3DAHbB5754RQ9kLA5hy0tzlfty64B+xxx1vlc0/Z5W1Aub49u917XDDix5JQki/GCIhY7bx5Fppfq6c53yUElE/188XHZ9H4zBehpRKGEFYvMcQYiwbg+TrLfd1RyFftglfkg9XuxUf+c5J0x7Vkyftoec2RDEcxAXlBeMditXX2oQRkY5KrY80IRhJwRKeLNU/7qxEFKBR3uWAln0KhUCgUCoVCoTiCb0mdhBMUJkvTAAAAAElFTkSuQmCC", Hg = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAYAAAAAwCAYAAAAYeq1+AAANKElEQVR42u1d25Xbug6FvPKbAq4bSAPzL00Bp4BpYBpIAbIKSAPTQAo4Bcj6nwbSgG8BKQDnw6YMQSBFUnx5TKzlNY7lyHxsABsgSAFUqVKlSpUqVapUqVKlSpUqVapUqVKlyrPKBesY1PGrsl/w9qpSpRo+q++UYjyrEa9jsdP4f/bv+Nm/P6sTcOh3CMNRpUqVSn7t5BC7823bzv+g759h4tu2xc/+HT77d7ADwbHZNvq671T29Tjt3duXlGNRCcdO8kv1v7ixjOYA8NbZX90P+Hn+A+r9E0QBs+G/9TeA8imj/+jKuKf91PGlGIe9vzG3F9evvU48Jgng/fb5rUfFqdTuMH0xO4J84/Ut1o0pavYbwtJBc2xUtEP7+vP8Z2ffufKZlPGC5UcHodqXop+7fwOV4nN5GT6QqcgXm6NHjVKldlPy5d8vZQsUHm4YuJlKft90uhwlAlDsX0r5fI000ColMzN+Fe1Qx0c/i9eWZ00NlRe9mPC/TwdqOibNfErX/PSLZT/mz+TUcHpdjuIAGmIAqfEjjBgfGzCLCULK8iTGP01T4hC9dEMRMgceq6/+qZBmI/K114EQ6ZhUqY+SMedq0MONs6T7FBdLJ6BLc16ipYyCOwBkwKadfexU0BoU4zjiOI5Gzx+e/dsY/EdIBYVaD4jVV7/7YlByk2oeTamPkG3N5SS22ha3XSZb8Ld7g3EcYRxHtMd4ONJ3yGsIHiWkVe28t7fvewQAOJ/P8Ld703p5xQAwGcBTsOPgSskXSquUrY+W81UKMdnSiTjtQhYFcAL8t3uD8/kMyo4om+I3P359+FaQEShEAUxs6PqXGv+u625/3+D7+ffif70MHzQtkIHN6RaXUi0yWf3OIoX28/wHpmlClk3xvXdWkYjBLAQbgcYxuj62bYvTNK0WtvWL2jnmRxqrFBHjWm46j8oW0HFTxl/ZDwCA0+kEAIDDMDR2RI/rsu69sY3hU0DNPUWi/d7r62tTrhLr26WM/+l0UhNGnEA3OwFq/DGpAyjVUIrtQKlKhhrPK05y9tFNqSj+27adMaLXgbLxDnddRgBYkRxGdjLotI7UlIF7igeAa85fMv4rfqB1AsGdVNiJ8FOA4tkcMiew+kLXdaAU5GXN7gqNdNwZQ0BjYzT+VEFSKUNohVfVPgobbkpejk70fY8SydE7gSom+6GIMWX+1E6ez2e+eNw46pb1d6JFAH3fwzAM0LatpwKkZj7awZtL+qZpAuwBmuHuBNTkqcnkq/5u7D+X0mf53dW+CV1oXAZW/BifhP9hGAokBjIGaF56ywmkdQCp05n+7UQ4ioOiw4ayMcrmhMGKPE6HsBMigpzmt1bvpf+bTuxyg2wiFv3jxp9GB1fjf/Fsj9OYbC3KbVyX1griCx9Tg/EHfdsfqzae6QXmNk4G/CNc89ELZqrmhq9vvDitaYRo83JdLqw++Nk8nU43AA0KGYRpmiScL/Qj3J4R2b41YSbkfnMTAxqGYWEg07I673THPJDKM9N+hWH+Vh4bpRBShYsKKOq9GvOt6xkjssVO2Q3jb8mG8q8FbOFfYHclslfkY071lkcCzPg7pLX2zZdUNUPxQvVStd90ves6eH19tbCRLu2+f5djg2OEpn6ordlvq/XtDRABaBdLxYnhXi4dk3OvBOj7fj7Mbsv4r5k/7Dy/536WDD1UjufNFWCmaZrfn7tp5Zh012lEdlvoQ0hYlvkyfMC/8L9FOZwuWthmQzFTAW740eHfnrXljWyo8Ue25KWMP2f+6GwrnEjY/GrbFtWiNM0mKAfL8W57XZErqmtt2xId8Nmpu8i3GyOBrutmjDfDfdz7vrcoEfXLLEStAtKlT1SnZMYZisWFYxfUM9szf5/fX7N+aaFUhd+qDRTYCjy0rVvXKbMDWFd63EozY2AGKU54OwAATjBwJpSZNZtzzxL+KU7CMrtoOrKKeqlDo07ab7HSLQqR1ol4O6iD5VhX65Gm6yb8E0fXhBhn20hAs0YQFC/fchjaK6iGyCzOK9RECigODBr+UuavwLVk/j798KvI6fteHE8a3pqu6xbplfH/1f0AuJ9rhKFSF7R4XAGet0kxIWU0EQBOfY/5KmiOzvNLjSTrT+YFf3nRlxIG7nyFCpXVXO6Fheuhijy6om3mxl+6Hl+W43yLBGYnoNrIsa8pHsCQDjdJCoiyO8aAEoW89safpnwocLquE5m/bPyTtNeYcuAMf+u6TiRFtH++gVl4SEzTVWqc27adjSb2iwF2WNROLybDwhl12nTo5qLp3EYaKVoYf4ecuF4HTYcquo61+nzrehqnq8c+tTM0HaRLXxF7uhsnh9Adk7yyZGTW+dxQSuuvPKZqHxpymnP+sRXYrAht284vPu6666a9GjpnEEps86LUIPGFPMhSTWOeY4obbmhkw5PyoT+Lti+ID2fL0gKlGfthyI0t1hR2OeE0jbl0PU0EsMq/Z6gOgtD5R7cqoO0qiGx1vZmqfcxtslkDCCVSDpSH32Q9IGgljkuFhMZpF4Ejmyq4wvYBIF/wlbDvz/yd52EzBZQS/0pi7nHIVx2UYSOYUA1RQriOapBtqn220z5Bjc9KIf52b1K52m5R5aUbi8COc2Y/FlJeVEpV5V8Y3i4DLRP/8nEcnPjwBV/K/OOkPPVkTLcIfDqdAh+zLuN/m/CE0YMt7EtOgJS25rChcgiMQslW3/d4q6qZ/4LTKYLxZBzHuX2k5Gtud9u2i8/VC9NtSkLTi47nnvcOr6hpONT8LscR9su5kMvk0qfi0LLdy/LCPO2lbaLjKenDNvbD9gMtsJgY+4HmR3+PLezT+VBz1Pc9ro+SzhlPahrPJ86+rjWqUswDSEEvGX/aB0yvuFjAKxrwTRii484VgRouN0zFI0Jb+Dc7gHRtpU7JxtjYG//0jiDmS9/fODpvg31u/Mn3nOWwD0j6QWA7fhfX7DbFKImWx0W1+4+uuvtV+8Ro44WXezWZrH4TJk1hf9yETYUEXxhmrDYhidiugpNy1aHTFy5t1TlKXc7fLuUZR3ebzNjXp7l8+rZtN12qg6jt8q3MO+wDvX4QTEael1jmkn/g//D9/HvlBOyrfWIYGf1uw+YGyJSv1IZTUgRqUKVdk1ROp5Ng4FKdcirjX9oHQBx7Ikd1vTc9znzL+NtjP/743jF5gcfFvt0eEpvqIJvTWS3HNXwIs38nZNwKjlt4u1pYpTtrpRxMk7zSJGUlS6rTFd3uv1UhoZPbuS5NuvOB9Ph32wkfV8ZxRF31jHu1Tyln8Jf/cKAQtpRjnxt/tXdimibrsdiZAtILPzxK6oQdOwzPiqZpWlUWqEhAMxEaBYgNumPg5zWYPjs2JfbJtlaaMtrlPB6zRDEU/9v7AGKvIc33R55GUONmx/y3TphMbYR10XLJj0W9WC8oc+xzgsOZ/6/uh3Nq8RBLiTmL9t94kQ5U38+/V+22r3WOm1LYf49jIY/sc1fUrbwoNWTsNNFEhuCCtviX9SCJ08XP/n2V7lTHmdvl/I/ZNzvajVueR0CGTAOZnMA0TbvSPgEcgJ9cz6SBRUool9Ct5oYQzDLnf2zSgVtSPpdFuJIYkb2i+uRFlwtjx2zrGcrQ0ocIJZ6XeUMhX/Nyz/lfEoxnDOJ08ajcK0NXTJFAZgfgPkCMAWXKF0IzTdPKCdB/bzP/nApgCr23WPUj5EplXJkiAd2iWKhzi1zbzJm++YFIUedltZtcl+5cM/9HxM+x2aczKfrqnqLiTkAisMvdytb3DYy2YM9E5QMWZTLQjfXTtuR6+HUVadekbhezUhaXhbGQ+M/9TOy2bVF3ro7aUauODNfj/ythb6sv5fdVtzgMHgU1wbf0+ylAzInI8eDz6hRi94srwTiOWuP/q/uR7Hm1tF3KKbljPyz7Nx2nTI/5iHy8wxfBYok659+mJqMCZEoBhWLzlZHnBjd3AtLBeXJ4HK+t9AHguvYkfHg6WoyJxvg/C75z9zNlRmH9Gwf3G9jL9/Nv7asM8Sl9zL0I9lgPQQ83R+u+87woNWg8Rxrq+Fz7tuafT95nOibV+LvM2SXi7vJQ5dd2D6jnnxziA/yrGbxctc4556Dcsdc5Ac1xwvgIfQrF/nUPVpGNf8rnEXwFJ1FqeambBC8DDZ9DjMWqSmXS1eDbj9H1r+QEXJ4oFRb/Fy3rtik9Di3cEeqZf8XZM0b0UfYB4Abgb59nrcvWPaUn/2RVRXQPmy9IDw0DuJaGckeQqm24jjxmYxwf+7K+vQwfi8VeuJ2rUzYZerbo4pL01F1LIHovUiCAvBDmtwiWMy9ZF3wfTTSlck3aJqzxn3ABmHIxgfFXqQLwzZ1tuTmXl+EDwVsRqeEN+cxg13tV4/9oktvQIQO5qRQz7jDk8X5VHoNkHuJ1ZoE7/spoeKsxr5LOAakUVK70T5VHkTx26aA34D75KF4ieSniMX0BnVmVKk5+gJ55lfv8qypVCjOe1bhWeQrJ8PjHKlWqVKlSpUoVjfwHayNAk4W2lYEAAAAASUVORK5CYII=", Vg = "" + new URL("../assets/x11-sprite-monster.CQ0rjkuc.png", import.meta.url).href, Yg = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJAAAAAwCAYAAAD+WvNWAAAE20lEQVR42u1c7ZKrIAwNTt9LeDL1ydQn4/4xTjY3+NEaSHbLTGcr1e054eQDpAJ827dpt77v8zAMeRiGvHVl7Me/+JKuxfNbtHme7353pnwOOP24RtP273x2di49puN4F9+LGzulFKQTY4wwjiP0fZ9jjBBjzOM47p+v6xo2Q+a+73/0UxHhMen/0bb/81gr8MkAEAjfHTPyQBwoIo4LsW/9QUtA+L3DMORlWbhNRUHEGGGaph/n0GvWdQ10HD6xfSh57bIsME3T/vkwDDnGCMuyQIxxHxwEhX0AAEgUz6ef4/GZwTQi0TiOovE3g8MwDLAsC6zrCn3f/zcQxOgAAHyAdntKgrsbdej19HvGcQR0XG7zcRz3MaHnvSvajwREjylgBIpCQkFQYdGIRY+PxIOD9rSA0JjU+PSYi17iciZ6DSfA6Ij4ERPFjFyobT8UDtyNpl0hvENKKSBwFAASWJZlFxIVCBobX1IaRKCcpIZ45nn+LxJw3Gh0jvmKaDaDn/Z9knolwXDHpoJHQUl25320H3HfrYPCUfri3suB88h0pV2IRI+nMOTEIww1PMd0lHKPvPwp/LQepSkUswOPPKX3d6L/Ozw6SfkkUoQrnlBSOY8667rCNE37e8n478wEztJwSilIKZdHHu69JVFJTvX0jAzTF7UHFQ+3+VHUKYmHjEFAwWCB/VENhJGHe4DkhVIdwQfrJLyrzWBoHUELYCyWpRRAa42zwp/UbaqpuFTPHY3HEX4+DmwG+vksrLSGgCGUguTGx4E5CPEShqwppNIMR5osUFGd1UIFLirrQBQzFQsvpGndWgP72UW5VCfxviOwFyJRFfGU1oKucrHAA/GmlC5j18TdPRGhjmogPiU21MKdVWorPLCsuCMeTdzhU08orZuUZgSGItBtLi1SmHXM4UkiV0KoVHi2FpBXHhYwv7RJ8vUIjEhIZPubLYjoKgeh0MVBMcFDwivYvG0Ke6ewJjcDSySCpShknYMFvF3NAcIIhOsOfPUTGm77uDtZELD/SbyPCSilFPjWCX6/hd+ZtzYQpa0sZ8sUrSKoBbxqWyeuTjFrr07/Nuyt8Xa1PYOT7PvedDqQagqK3VIN1wJv15JsjLF4Y9V6XWEB99WFUE28oSbBs/029O6w1TUhi7hb4u1aejElZEU8vw23Nt5qAiqtT1hv3nDXxqsqIFpMH214slZEe8PdEm+zCFTIyeY92gvukohcFdFSkcc3OwlL7GZqCY+4b2D2UQMhoZIns7BqTjyecEuY6funxVNFQJifjzZ5W0wFXnFTzDXwvloS9DQb84ab71XXSrWvlgStbSr7ALvZwl8bq7qAeF4WPDd4EIx17K3s3Gwl+uli7ou9Ddauhld4bEfYrS18XsCqNg5VaiC6pcCL9/LfXVnG3xJrp+0VdBeip20bnvGznaDZpYCk2YDH2ZYn/C3wdjVIeRSPNDBeNtLXxKsiIJqP6eNdvDXEbp0D2rsF3k7bC7w26RcmViNQ6Rcx2jMwtVlYSimwp4q6TF/eZo8t8KqmMDJzcScebxzmecbHL1d9iohqET1Nk9vCmXFwlXJrYlZdSHzyR/wtBoSuBXngQZ8dtKWzrPW4vSoC+rb24gfy1H13KcxzI14M2l6sVb+5H4Avhy+Hv+0FXx6n7R/TxFVLNfJEQgAAAABJRU5ErkJggg==", qg = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAASAAAAAwCAYAAACxIqevAAAIBklEQVR42u1dWXbsKgzEd33Zx10GyTKyj7c/7kfifhhrBAnobukcn87goexGRUkInFJYWFhYWFhYWFhYWJiJlZRKSanEkwgLexKHFe+bUzm3+vfAPw9//dn+LLUjmn2Ye8NGGubx1df+Sk7lPPY8d/v76DVQx8w/56wxeD43y2uUlMox0ednPKOwlY5dUimlv9ccPV7TO156/VRtgl6zJoBLj8uEOL2K4oIv0dfT4P/OH1MUTo+SsTpf2BuSUC/xeJBPt7MLyaIlsBGiofBo9tHi5/4GkZ8H+fTgDwtDcwmi3qzY9o4m+IUkVPIvcTaKCFVahvg59SJx/IcyrBQRid8wiT1LfYV6evG8ySgJzVI9avwCEjr3o8jHijyp43ucGToGusa5X0tWns/f0tr7DAJ6M8IiHbjYhyweSojdJ+8VMtROZ600RsKxnZRSENGbhGJonqHsM9xLqjhEBZVC39/OivWmCgjls0vopMUfNqORTUzc1oli6TXPHEnbSFaQTzd+IBSzUG7aY0fwW4Zp4fRhtwY5m+TE+Z1TIZQqJyR03np/aOvFL8lPtaNZZvgzvPV0Mhr8EgLBckKP+y2pnEnq7/xRtKOF2/lPhGA2pOBJQK1SuVXLFpkjtQ5M1c7cHBdzsqIb5SE3IX5pY4bw30aWCl+xiw2H7xIacfkgMHR9R8d/NpaWOATmiNOGqvM9LMFwQ0TGqobB8Ex0nZqESl/tTPszVNSoLU1owyfu3rT1R+RzSfrRLquk9Cj+MEuFk2W9/40EZuaFIBIqBDml/z/b43vCk9GGitW3oESa4BqZ27mM7oEtQBSGWL25HFUie5Gy2ZqMsPzBDhW3ovAKIRcoBFt5bxwRPX5u8yAJDuUsGhVGFD2KU/sMrPBjUz56jC1cNCbLFcSwFRlx5PNMRIQpHOoep4+QIUnjG0kieSTvBkTN8r5gYJ7dlBCXmOOF4afajYWNVl6Lw6vy5OEV1JAwlbDN/CMBibSJTY6IZmLnlBCoioQVxFzuaTSHJcmhYfVAZJFiwkeu2NCQycO0BN5LkJb4tSHYSrXifm1WIeS9wrHbyBBDQFxINjUHlK6kghbtlXs4Rqo9QcJ6tNFxlcyaMI4kuQTnmTQq6Ny/ViJQoppSKuf/6s/e0bOVs9bb+3iavM+uOSGUSPKdVERqaeH8Ku75SsJiqv7H8juT1jFRf2dJtxphu5C143fUzt/qIo8CEN4k/M8dgj0hAXHhI7sBimJ1zgpqrC3mS16IqCmyTlBrcg8WyWCwhsrgfi7kIMQPqQdONZ2bNf5ZhhZZeuDXJGh3HBXrJqHiN5zNKoKC/50Lf6XFjEvwG4QZVslZiii0+FtVo/0/2F6T30JyI/gt8mGuCmiVYnBRc3mN8rn0KlzolZERs4zX2HgT/e2ZaxOqaSxP1XufKCEl//COUlkRhj0ZAVGJ2ZFtShI6X5PkoMzVhpNONUHUwutStSNdXsRL1VELx0uGysmixJJKN4mmOQvLafFr7bB0atEFjzkLeku+lOMrHSfu4/j5+fxUPcTjd0H03+Nd1c8ngwW4p8sOn81new+Di7pDjnEuhA7hh87fLjSPfXf1c7HCD91Djb9uv6dz/v3679A6NXVMfQ/g8/nFxy0w77UIPYd/qaLgRmG2UUBM4eFtS8xIkrMaassDWCVKfR/Zr6qby/tAy6pqVAwafjmrUO7c0tfraEMnMARLa3J3Zuf3wC8NvXZLQEsxk0PYE+aHUQR0wZIAAsowCVEVvqMNFzs3hl+LAyxUnISfIqfv/EF+948h+5TcVlH0yHN5YvUjorz3nDCyijvLcz4ezoydi8VHzAeDCMgVN5B4pvBrek2uhKCnV8aKEVlsBR89kswJkxCHp+NHjdFOpKko5JuFDXQ8hgRb5YPNx+J6dE3PKjmXFL8k3OTISRUiMktc3Gajj6otRiV5Lba/mrRiaQ+kd4OmZ1Bx/oovGs3rYAuMZfjeoHyQVz5Fi1+lgpT3JVFAOzjxqhKPFcrpz7sSEDaK0pKSVo6b48RGd+rRttz0Lp/N/5U90HGkw2o074b/83c7KkLJd/IEz5V+RqBuRJTgZ+NWxY0UA0Lzx3qfP7Qved40fzoQ10ZC7UgbUubXAN5hNrF0EmkbdpFLlU6siIaeqQh/ZvAn2eTWXgXErfQoydFA+7UTXaFjdkv6osWYQTavn6eCnBZyTIiAsIYyS+5TKzGy+DO91rMFAY3mMTTXl76kcFenluIPe5GkmKR+iiIbbkH2GQoIWrcZ3AfBT63DTFVMQ2s5e6kAyXeibYce+Gf6RhDTiygfqiGPvo7Zew4Y9yYMboIlN19MSkCjyq13lULJcSteMb0qjxT2RgQkfqle8ZldfXkVT9G/Dueh/hSz3C+jggPv0moX9Jc6OYSfIyYP/N3fWxBRmAUxaF8ouEL9iELP1B/CWKmHZ8QfqYywtyE7LnwZ6Y3FdUIOC9tLr00t1TGCf0V9UiiisCAggjyoXNFuzjeCfwfy8bY/4XZhXnL8LPY8P61kOrTEhGUIwBUaShQbRRwa/D3LaayaxhFzysKGYnSvBmShgERvXbVWcAmvMWrDL2iW+yj+Wepn5G0dEboFkbwkfpXjepYRpOb980n2eh/p8L12lcWwsLBO9TJKPtjL+zzxX4bUhTkZbOi+HV5f0aFo8Ie6CQuVJiAIa8eoc0AQaVgrq1mOPYM0gpjCwhY61G4OuDshxChYWJiheSwCHxYWFhbmYP8A30eM9u9EhssAAAAASUVORK5CYII=", jg = {
    "x11-sprite-plane.png": $g,
    "x11-sprite-chopper.png": Wg,
    "x11-sprite-train.png": zg,
    "x11-sprite-ship.png": Hg,
    "x11-sprite-monster.png": Vg,
    "x11-sprite-tornado.png": Yg,
    "x11-sprite-explode.png": qg
  }, Ou = [
    Bm,
    Gm,
    rg,
    fg,
    Sg,
    Cg,
    Bg
  ];
  function Gg(n) {
    const e = n.sheet ? jg[n.sheet] ?? n.sheet : "";
    return {
      ...n,
      sheetUrl: e
    };
  }
  const Xg = Ou.map(Gg), Kg = Object.fromEntries(Ou.filter((n) => n.engineType != null).map((n) => [
    n.engineType,
    n.id
  ]));
  function Lu(n, e) {
    return n !== "classic" ? null : Xg.find((t) => t.id === e) ?? null;
  }
  function Jg(n, e) {
    const t = Kg[e];
    return t ? Lu(n, t) : null;
  }
  function Zg() {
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
  function Qg(n) {
    return n.zoom * n.tileWidth;
  }
  function ev(n) {
    return n.zoom * n.tileHeight;
  }
  function tv(n, e) {
    return n.frames.find((t) => t.index === e) ?? n.frames[0];
  }
  function Ko(n, e) {
    const t = tv(n, e);
    return {
      ...n.defaultMeasurements,
      ...t == null ? void 0 : t.measurements
    };
  }
  function uo(n, e) {
    return e === ml ? Zg() : Lu(n, e);
  }
  function nv(n, e) {
    var _a3, _b2;
    const t = uo(e.packId, e.manifestId);
    if (!t) return null;
    const r = Qg(n), i = ev(n), o = e.xHot ?? ((_a3 = Ko(t, e.frame).hotspot) == null ? void 0 : _a3.x) ?? 0, c = e.yHot ?? ((_b2 = Ko(t, e.frame).hotspot) == null ? void 0 : _b2.y) ?? 0, d = e.scale ?? 1, h = t.frameWidth * r * d, f = t.frameHeight * i * d, [b, w] = n.worldPixelToScreen([
      e.worldX,
      e.worldY
    ]), y = {
      x: b - o * r * d,
      y: w - c * i * d,
      w: h,
      h: f
    }, k = Ko(t, e.frame), _ = Object.entries(k).map(([m, S]) => ({
      id: m,
      x: y.x + S.x * r * d,
      y: y.y + S.y * i * d
    }));
    return {
      bounds: y,
      attachments: _
    };
  }
  function rv(n, e) {
    const t = /^#([0-9a-f]{6})$/i.exec(n ?? "#ffffff"), r = t ? parseInt(t[1], 16) : 16777215;
    return [
      (r >> 16 & 255) / 255,
      (r >> 8 & 255) / 255,
      (r & 255) / 255,
      e
    ];
  }
  function iv(n, e) {
    var _a3, _b2;
    const t = e.devicePixelsPerTile() / e.tileWidth, r = [];
    for (const i of n) {
      const o = uo(i.packId, i.manifestId);
      if (!o) continue;
      const c = o.frames.find((A) => A.index === i.frame) ?? o.frames[0], d = {
        ...o.defaultMeasurements,
        ...c == null ? void 0 : c.measurements
      }, h = i.xHot ?? ((_a3 = d.hotspot) == null ? void 0 : _a3.x) ?? 0, f = i.yHot ?? ((_b2 = d.hotspot) == null ? void 0 : _b2.y) ?? 0, b = t * (i.scale ?? 1), [w, y] = e.worldPixelToDevice(i.worldX, i.worldY), k = w - h * b, _ = y - f * b, m = o.frameWidth * b, S = o.frameHeight * b;
      if (i.manifestId === ml) {
        r.push({
          x: Math.round(k + m / 4),
          y: Math.round(_ + S / 4),
          w: Math.round(m / 2),
          h: Math.round(S / 2),
          color: rv(i.tint, i.opacity ?? 0.7)
        });
        continue;
      }
      !o.sheetUrl || !c || r.push({
        sheetUrl: o.sheetUrl,
        x: Math.round(k),
        y: Math.round(_),
        w: Math.round(m),
        h: Math.round(S),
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
  const sv = (n) => n.flag === true || n.type === "boolean";
  function ov(n, e = []) {
    const t = (r) => {
      const i = r.oneOf ? r.oneOf.join("|") : r.name.toUpperCase(), o = sv(r) ? r.type === "boolean" ? `--${r.name}` : `--${r.name} ${i}` : i;
      return r.optional ? `[${o}]` : o;
    };
    return [
      n,
      ...e.map(t)
    ].join(" ");
  }
  function av(n) {
    const e = n.startsWith("$") ? /^\$[0-9a-f]+$/i.test(n) ? parseInt(n.slice(1), 16) : NaN : n.trim() === "" ? NaN : Number(n);
    if (!Number.isFinite(e)) throw new Error(`${n} is not a number`);
    return e;
  }
  function lv(n, e, t = {}) {
    const r = {};
    for (const i of Object.keys(t)) if (!e.some((o) => o.name === i)) throw new Error(`${n} has no ${i}`);
    for (const i of e) {
      const o = t[i.name];
      if (o == null) {
        if (!i.optional) throw new Error(`${i.name} is missing: ${ov(n, e)}`);
        continue;
      }
      if (i.type === "boolean") {
        if (typeof o != "boolean") throw new Error(`${i.name} is true or false`);
        r[i.name] = o;
      } else if (i.type === "number" || i.type === "integer") {
        const c = typeof o == "number" ? o : av(String(o));
        if (i.type === "integer" && !Number.isInteger(c)) throw new Error(`${i.name} is a whole number`);
        r[i.name] = c;
      } else r[i.name] = String(o);
      if (i.oneOf && !i.oneOf.includes(String(o))) throw new Error(`${i.name} is one of ${i.oneOf.join(", ")}`);
    }
    return r;
  }
  function Jo(n, e) {
    return `commands.${n}.${e}`;
  }
  class cv {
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
      const t = uv(e);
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
        i = lv(e, r.args, t.args ?? {});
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
      const r = this.shortcuts.get(Fa(e));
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
        id: dv(e),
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
      for (const r of t) this.shortcuts.set(Fa(r), e.id);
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
  function Fa(n) {
    return n === " " ? "space" : n === "+" ? "plus" : n.split("+").map((e) => e.trim()).filter(Boolean).map((e) => {
      const t = e.toLowerCase();
      return t === "cmd" || t === "command" ? "meta" : t === "ctrl" ? "control" : t === "esc" ? "escape" : t === "space" ? "space" : t === "plus" ? "plus" : e.length === 1 ? e : t;
    }).sort((e, t) => wc(e) - wc(t) || e.localeCompare(t)).join("+");
  }
  function uv(n) {
    return {
      ...n,
      labelKey: n.labelKey ?? Jo(n.id, "label"),
      descriptionKey: n.descriptionKey ?? (n.description ? Jo(n.id, "description") : void 0),
      groupKey: n.groupKey ?? (n.group ? Jo(n.id, "group") : void 0)
    };
  }
  function yc(n) {
    const e = [];
    return n.altKey && e.push("alt"), n.ctrlKey && e.push("control"), n.metaKey && e.push("meta"), n.shiftKey && e.push("shift"), n.key === " " ? e.push("space") : n.key === "+" ? e.push("plus") : e.push(n.key.length === 1 ? n.key : n.key.toLowerCase()), Fa(e.join("+"));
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
  function dv(n) {
    const e = Math.random().toString(36).slice(2, 8);
    return `${n}:${Date.now().toString(36)}:${e}`;
  }
  function fv(n, e, t = {}) {
    return {
      stream: n,
      timebase: e,
      devices: t,
      events: []
    };
  }
  const hv = /* @__PURE__ */ new Map();
  function fo(n) {
    return hv.set(n.name, n), n;
  }
  fo({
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
  fo({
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
  fo({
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
  const Fu = "command";
  fo({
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
  function pv(n, e) {
    return n.subscribe(({ command: t, context: r, result: i }) => {
      r.source === "replay" || (i == null ? void 0 : i.handled) === false || e(Fu, "do", t.id, JSON.stringify(r.args ?? {}), String(r.source ?? ""), String(r.actor ?? ""));
    });
  }
  class mv {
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
      return (_a3 = this.stop) == null ? void 0 : _a3.call(this), this.stop = pv(e, (t, r, ...i) => {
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
      const t = fv(e, this.timebase, {
        [Fu]: {
          dialect: "command"
        }
      });
      return t.events = [
        ...this.events
      ], t;
    }
  }
  const Bt = new cv();
  let Nu = () => 0;
  function gv(n) {
    Nu = n;
  }
  const vv = new mv(() => Nu(), 1).attach(Bt), Js = [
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
  ], Du = Object.fromEntries(Js.map((n) => [
    n.id,
    n
  ])), Uu = 1023, yv = 816, wv = 0, bv = 2, Sv = 20, _v = 48, bc = 4096, Sc = 8192, kv = 42;
  function xv(n, e, t) {
    const r = Math.floor(e.length / t), i = (w) => w === wv || (w & (bc | Sc)) === (bc | Sc), o = (w, y) => {
      if (w < 0 || y < 0 || w >= r || y >= t) return false;
      const k = e[w * t + y] & Uu;
      return k >= bv && k <= Sv;
    }, c = [], d = [];
    for (let w = 0; w < r; w++) for (let y = 0; y < t; y++) i(e[w * t + y]) && (d.push([
      w,
      y
    ]), (o(w - 1, y) || o(w + 1, y) || o(w, y - 1) || o(w, y + 1)) && c.push([
      w,
      y
    ]));
    const h = c.length ? c : d;
    if (!h.length) return {
      ok: false,
      why: "There is nowhere here that can flood"
    };
    const [f, b] = h[Math.floor(Math.random() * h.length)];
    return n.setTile(f, b, _v), n.floodCount = 30, n.sendMessage(kv, f, b, true, true), {
      ok: true
    };
  }
  const Tv = 5, Ev = 6, _c = (n, e) => {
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
  const Ss = {
    ok: true
  }, Bu = [
    {
      id: "monster",
      label: "Monster",
      make: (n) => _c(n, Tv) ? {
        ok: false,
        busy: true,
        why: "The monster is still about"
      } : (n.makeMonster(), Ss)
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
        return r.ok || !e ? r : xv(n, e, t);
      }
    },
    {
      id: "meltdown",
      label: "Meltdown",
      make: (n, e) => e && !e.some((t) => (t & Uu) === yv) ? {
        ok: false,
        why: "There is no nuclear power plant to melt down"
      } : (n.makeMeltdown(), Ss)
    },
    {
      id: "tornado",
      label: "Tornado",
      make: (n) => _c(n, Ev) ? {
        ok: false,
        busy: true,
        why: "The tornado is still about"
      } : (n.makeTornado(), Ss)
    },
    {
      id: "earthquake",
      label: "Earthquake",
      make: (n) => (n.makeEarthquake(), Ss)
    }
  ], Zs = [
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
  function Sr(n, e = false) {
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
  function ni(n) {
    if (typeof n.cssPixelsPerTile == "function") return n.cssPixelsPerTile();
    const e = n.canvas;
    if (!e) return 0;
    const t = e.getBoundingClientRect(), r = t.width > 0 ? t.width : e.clientWidth;
    return r <= 0 ? 0 : n.atlasTileWidth * 4 * n.zoom / (e.width / r);
  }
  function Av(n, e, t) {
    if (typeof n.panToKeepWorldAtScreen == "function") {
      n.panToKeepWorldAtScreen(e, t);
      return;
    }
    n.viewport.panToKeepWorldAtScreen(e, t);
  }
  let Zo = false;
  function Pv() {
    if (!Zo) {
      if (Bt.get("sim.toggle-pause")) {
        Zo = true;
        return;
      }
      Bt.registerAll(Mv()), Zo = true;
    }
  }
  function Mv() {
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
        enabled: Ir,
        run: (n) => {
          const e = n.simulator.micropolis, t = n.simulator.micropolisengine, r = n.args, i = e.getTile(r.x, r.y) & 1023, o = t.WORLD_W, c = t.WORLD_H, d = fm(r.tool, r.x, r.y, (w, y) => w < 0 || y < 0 || w >= o || y >= c ? null : e.getTile(w, y) & 1023), h = e.doTool(um(t, r.tool), r.x, r.y);
          n.simulator.render();
          const f = mm(t, h, r.tool, i, d);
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
        enabled: Qo,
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
        enabled: Qo,
        run: ({ simulator: e }) => {
          e && (e.setSpeed(n), e.setPaused(false));
        }
      })),
      ...Bu.map((n) => ({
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
            oneOf: Js.map((n) => n.id)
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
          var _a3;
          const e = (_a3 = n.simulator) == null ? void 0 : _a3.micropolis, t = n.args, r = Du[t.option];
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
            oneOf: Zs.map((n) => n.label.toLowerCase())
          }
        ],
        policy: {
          risk: "reversible",
          allowLLM: true
        },
        enabled: Ir,
        run: (n) => {
          var _a3;
          const e = (_a3 = n.simulator) == null ? void 0 : _a3.micropolis, t = n.args, r = Zs.find((i) => i.label.toLowerCase() === t.level);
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
        enabled: qn,
        run: ({ simulator: n }) => {
          n && n.setTileSet((n.tileSet + 1) % Gn.length);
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
        enabled: qn,
        run: ({ simulator: n }) => {
          n && n.setTileSet((n.tileSet + Gn.length - 1) % Gn.length);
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
            oneOf: Gn.map((n) => n.id)
          }
        ],
        policy: {
          risk: "safe",
          allowLLM: true
        },
        enabled: Qo,
        run: (n) => {
          const e = Gn.findIndex((t) => t.id === n.args.set);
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
        enabled: qn,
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
        enabled: qn,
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
        enabled: qn,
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
        enabled: qn,
        run: (n) => _s(n, -1, 0)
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
        enabled: qn,
        run: (n) => _s(n, 1, 0)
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
        enabled: qn,
        run: (n) => _s(n, 0, -1)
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
        enabled: qn,
        run: (n) => _s(n, 0, 1)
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
        enabled: qn,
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
        enabled: qn,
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
  function Qo(n) {
    return !!n.simulator;
  }
  function Ir(n) {
    var _a3;
    return !!((_a3 = n.simulator) == null ? void 0 : _a3.micropolis);
  }
  function qn(n) {
    return !!n.simulator && !!n.tileRenderer;
  }
  function _s(n, e, t) {
    var _a3;
    const { simulator: r, tileRenderer: i } = n;
    if (!r || !i) return;
    Sr(i, false);
    const o = ni(i);
    if (o <= 0) return;
    const c = 48 * Number(((_a3 = n.args) == null ? void 0 : _a3.scale) ?? 1);
    i.panBy(e * c / o, t * c / o), r.render();
  }
  function Tc(n, e) {
    var _a3;
    const t = Number((_a3 = n.args) == null ? void 0 : _a3.factor);
    return Number.isFinite(t) && t > 0.5 && t < 2 ? t : e;
  }
  function Ec(n, e) {
    const { simulator: t, tileRenderer: r } = n;
    !t || !r || (r.zoomBy(e), t.render());
  }
  let ks = X("road"), Qr = X(null), ea = X(null), ta = X(0), Mi = X(0);
  const Tt = {
    get activeToolId() {
      return l(ks);
    },
    get toolRevision() {
      return l(ta);
    },
    setActiveTool(n) {
      var _a3;
      ((_a3 = Qi[n]) == null ? void 0 : _a3.disabled) || l(ks) !== n && (l(ks) === "query" && q.clearZoneStatus(), F(ks, n, true), F(ea, null), F(ta, l(ta) + 1), Em(n));
    },
    get hoverTile() {
      return l(Qr);
    },
    get hoverRevision() {
      return l(Mi);
    },
    setHoverTile(n) {
      var _a3, _b2;
      if (n === null) {
        l(Qr) !== null && (F(Qr, null), F(Mi, l(Mi) + 1));
        return;
      }
      const e = Math.floor(n[0]), t = Math.floor(n[1]);
      ((_a3 = l(Qr)) == null ? void 0 : _a3[0]) === e && ((_b2 = l(Qr)) == null ? void 0 : _b2[1]) === t || (F(Qr, [
        e,
        t
      ], true), F(Mi, l(Mi) + 1));
    },
    get lastToolFeedback() {
      return l(ea);
    },
    setLastToolFeedback(n) {
      F(ea, n, true);
    }
  }, $u = "" + new URL("../assets/all.BfktESpU.png", import.meta.url).href, Qs = 3, Cv = 9, Wu = (n) => Math.max(0.4, Math.min(1.5, n / 600));
  function zu(n, e, t = 0) {
    if (n < 0 || n >= Qs) return null;
    const r = Cv * e * Math.sin(Math.PI * n / Qs), i = 1 + 0.25 * Math.sin(t * 2.399), o = t * 1.618, c = 0.6 * Math.sin(2 * Math.PI * 13 * i * n + o) + 0.4 * Math.sin(2 * Math.PI * 21 * n + 1.3 + 2 * o), d = 0.6 * Math.sin(2 * Math.PI * 11 * i * n + 0.7 + 3 * o) + 0.4 * Math.sin(2 * Math.PI * 17 * n + 2.1 + o);
    return [
      r * c,
      r * d
    ];
  }
  function gl(n, e, t = performance.now(), r = 0) {
    const i = Wu(e);
    let o = 0;
    const c = () => {
      const d = zu((performance.now() - t) / 1e3, i, r);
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
  var Iv = Z('<canvas class="tileview-canvas svelte-1ogsnyu" tabindex="0"></canvas>');
  function Ov(n, e) {
    St(e, true);
    const t = {
      ...lo
    }, r = [
      $u
    ], i = 16, o = 16;
    let c = null, d = null, h = null, f = null, b = false, w = false, y = X(false), k = X(null), _ = null, m = false, S = false, A = X(false), E = true, N = 0, T = null, C = false, B = null;
    function Q(L, oe) {
      if (!C || !B) return [
        L,
        oe
      ];
      const Le = L - B[0], Je = oe - B[1];
      return Math.abs(Le) >= Math.abs(Je) ? [
        L,
        B[1]
      ] : [
        B[0],
        oe
      ];
    }
    function U(L) {
      if (!C || !re) return L;
      const oe = L[0] - re[0], Le = L[1] - re[1];
      return Math.abs(oe) >= Math.abs(Le) ? [
        L[0],
        re[1]
      ] : [
        re[0],
        L[1]
      ];
    }
    let j = X(false), H = [
      0,
      0
    ], ce = [
      0,
      0
    ], re = [
      0,
      0
    ], te = false, Oe = false, ke = false, Re = false, pe = false, ye = false, be = 0.05, Fe = null, he = 1e3 / 60, Y = [], W = null, se = 0;
    const ve = {};
    let Me = 4, $e = 100, we = null, Ve = null, nt = "";
    function kt(L) {
      if (!c) return [
        0,
        0
      ];
      const oe = c.getBoundingClientRect();
      return [
        L.clientX - oe.left,
        L.clientY - oe.top
      ];
    }
    function pt(L) {
      !f || !l(y) || !_ || (Sr(f, false), H = kt(L), C = L.ctrlKey, L.shiftKey !== l(j) && F(j, L.shiftKey, true), Av(f, _, U(H)), $t(), Ge(), Ct());
    }
    let Ke = 0, Ye = 0;
    function Ne() {
      if (!c) return {
        vx: 0,
        vy: 0
      };
      const L = c.getBoundingClientRect();
      return em(H[0], H[1], L.width, L.height);
    }
    function Ct() {
      if (Ke || !(m || l(y)) || !f) return;
      const L = Ne();
      !L.vx && !L.vy || (Ye = performance.now(), Ke = requestAnimationFrame(ee));
    }
    function ee(L) {
      if (Ke = 0, !(m || l(y)) || !f) return;
      const oe = Ne();
      if (C && l(y) && re && (Math.abs(H[0] - re[0]) >= Math.abs(H[1] - re[1]) ? oe.vy = 0 : oe.vx = 0), !oe.vx && !oe.vy) return;
      const Le = Math.min(0.05, Math.max(0, (L - Ye) / 1e3));
      Ye = L, Sr(f, false);
      const Je = ni(f);
      if (Je > 0) {
        const gt = l(y) ? -1 : 1;
        f.panBy(gt * oe.vx * Le / Je, gt * oe.vy * Le / Je), l(y) ? _ = f.viewport.screenToWorldTile(H) : (ce = f.viewport.screenToWorldTile(H), Tt.setHoverTile(ce), De(ce[0], ce[1])), $t(), Ge();
      }
      Ke = requestAnimationFrame(ee);
    }
    function me(L) {
      l(y) && (L && l(k) !== null && L.button !== l(k) || (F(y, false), F(k, null), _ = null, window.removeEventListener("mousemove", pt), window.removeEventListener("mouseup", me), Ge()));
    }
    function J() {
      window.addEventListener("mousemove", pt), window.addEventListener("mouseup", me);
    }
    function Qe() {
      return {
        source: "keyboard",
        simulator: we,
        tileRenderer: f,
        tileLayersLength: r.length,
        heatFlowRangeLow: Me,
        heatFlowRangeHigh: $e,
        args: {}
      };
    }
    function ot() {
      return te || Oe || ke || Re;
    }
    function lt(L) {
      const oe = {};
      return te && ve.left != null && (oe.left = L - ve.left), Oe && ve.right != null && (oe.right = L - ve.right), ke && ve.up != null && (oe.up = L - ve.up), Re && ve.down != null && (oe.down = L - ve.down), oe;
    }
    function V(L, oe = performance.now()) {
      if (!f || !we || L <= 0) return false;
      const Le = lt(oe);
      if (Object.keys(Le).length === 0) return false;
      Sr(f, false);
      const Je = ni(f);
      if (Je <= 0) return false;
      const { screenDx: gt, screenDy: Ce } = Jp(Le, L, t);
      return gt === 0 && Ce === 0 ? false : (f.panBy(gt / Je, Ce / Je), $t(), Ge(), true);
    }
    function ue(L) {
      if (!ot() || !f || !we) {
        W = null, se = 0;
        return;
      }
      W = requestAnimationFrame(ue);
      const oe = se;
      se = L, !(oe <= 0) && V(Math.min((L - oe) / 1e3, 0.05), L);
    }
    function Te() {
      typeof window > "u" || W === null && (se = 0, W = requestAnimationFrame(ue));
    }
    function We() {
      W !== null && typeof window < "u" && (cancelAnimationFrame(W), W = null), se = 0;
    }
    function it(L) {
      gn();
      const oe = performance.now();
      ve[L] = oe, V(1 / 60, oe), Te();
    }
    function tt(L) {
      delete ve[L], ot() || We();
    }
    function qe(L) {
      Y.indexOf(L) < 0 && Y.push(L), Fe === null && (Fe = setInterval(qt, he));
    }
    function Rt(L) {
      L === null ? Y = [] : Y.indexOf(L) >= 0 && Y.splice(Y.indexOf(L), 1), Y.length === 0 && Fe !== null && (clearInterval(Fe), Fe = null);
    }
    function qt() {
      if (!f || !we) return;
      const L = Qe();
      pe && Bt.dispatch("view.zoom-in", L), ye && Bt.dispatch("view.zoom-out", L);
    }
    function $t() {
      const L = f == null ? void 0 : f.viewport;
      if (!L) return;
      const oe = `${L.panX},${L.panY},${L.zoom},${L.screenWidth},${L.screenHeight},${L.screenZoomFactor}`;
      if (oe === nt) return;
      nt = oe;
      const Le = f ? ni(f) : 0;
      Le > 0 && q.setMapView(L.panX, L.panY, L.screenWidth / Le, L.screenHeight / Le), q.bumpMapCameraRevision();
    }
    Pv(), Mt(() => {
      q.mapRevision, w && f && Ge();
    });
    async function Vt(L) {
      console.log("TileView.svelte: initialize:", "micropolisSimulator:", L), we = L;
      const oe = L;
      if (gv(() => oe.ticks), !we || !c) return;
      if (b && f) {
        console.log("TileView.svelte: initialize skipped (already initialized)"), G();
        return;
      }
      if (c == null) {
        console.log("TileView.svelte: initialize: canvasGL is null!");
        return;
      }
      const Le = new URLSearchParams(location.search).get("renderer"), Je = Le ? [
        Le,
        "canvas"
      ] : [
        "webgpu",
        "canvas"
      ], gt = new URLSearchParams(location.search), Ce = (Pe, ze) => {
        if (!gt.has(Pe)) return ze;
        const It = gt.get(Pe);
        return It !== "0" && It !== "off" && It !== "false";
      }, yn = Ce("pointer", true), Ze = Ce("ghost", false);
      E = Ce("ants", true);
      const Yt = bu(c, {
        prefer: Je
      });
      if (Yt == null) {
        console.log("TileView.svelte: initialize: no supported renderer backend!");
        return;
      }
      h = Yt.backend, d = Yt.webglContext, console.log(`TileView.svelte: using ${h} tile renderer`);
      const dt = we.micropolisengine;
      if (!dt) return;
      const dn = Yt.renderer;
      if (await dn.initialize(c, Yt.context, we.mapData, we.mopData, dt.WORLD_W, dt.WORLD_H, i, o, r), f = dn, dn.zoomMin = 1 / 64, F(A, yn && dn instanceof br, true), Bt.setDefaultContext({
        simulator: we,
        tileRenderer: dn
      }), dn instanceof br && (dn.onNeedsRender = () => Ge(), Ze)) {
        const Pe = Math.floor(dt.WORLD_W / 2), ze = Math.floor(dt.WORLD_H / 2);
        vn = [
          {
            tileX: Pe + 3,
            tileY: ze - 1,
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
      if (w = true, f.panTo(dt.WORLD_W * 0.5, dt.WORLD_H * 0.5), f.zoomTo(1), f.tileLayer = 0, we.setTileSet(dp()), q.registerEarthquake((Pe) => mn(Pe)), q.registerMapCamera({
        get: sn,
        set: tn
      }), q.registerMapPan((Pe, ze, It) => {
        It ? en(Pe, ze) : (gn(), f == null ? void 0 : f.panTo(Pe, ze), Ge());
      }), typeof window < "u" && c.addEventListener("wheel", jt, {
        passive: false
      }), b = true, G(), g(), typeof document < "u") {
        const Pe = () => {
          const ze = document.hidden;
          we && we.setPaused(ze), ze || requestAnimationFrame(() => {
            G(), Ge();
          });
        };
        document.addEventListener("visibilitychange", Pe);
      }
      const Ue = c == null ? void 0 : c.parentElement;
      Ue && typeof ResizeObserver < "u" ? (Ve = new ResizeObserver((Pe) => {
        requestAnimationFrame(G);
      }), Ve.observe(Ue), console.log("TileView.svelte: ResizeObserver attached to parent."), requestAnimationFrame(G)) : (console.warn("TileView.svelte: ResizeObserver not supported or parentElement not found. Falling back to window resize."), typeof window < "u" && window.addEventListener("resize", Pr), requestAnimationFrame(G));
    }
    function Ge() {
      if (!(!w || !f || !we) && we.syncMapViews()) {
        f.mapData = we.mapData, f.mopData = we.mopData, f instanceof br && Wt(f);
        try {
          const L = bn();
          L && (f.panX += L[0], f.panY += L[1]), f.render(), L && (f.panX -= L[0], f.panY -= L[1]), $t(), f instanceof br && f.animating() && !N && (N = requestAnimationFrame(() => {
            N = 0, Ge();
          }));
        } catch (L) {
          console.warn("TileView.svelte: render failed:", L);
        }
      }
    }
    let at = 0, On = 0, pn = 0;
    function mn(L = 600) {
      at = performance.now(), On = Wu(L), pn || (pn = requestAnimationFrame(Xe));
    }
    function Xe() {
      pn = 0, Ge(), performance.now() - at < Qs * 1e3 && (pn = requestAnimationFrame(Xe));
    }
    let cn = 0;
    function gn() {
      cn && cancelAnimationFrame(cn), cn = 0;
    }
    function en(L, oe) {
      if (!f) return;
      gn();
      const Le = f.panX, Je = f.panY, gt = ni(f) || 1, Ce = Math.hypot(L - Le, oe - Je) * gt / Math.max(1, Math.min(f.viewport.screenWidth, f.viewport.screenHeight)), yn = Math.max(350, Math.min(1400, 350 + 450 * Math.sqrt(Ce))), Ze = performance.now(), Yt = () => {
        if (!f) return;
        const dt = Math.min(1, (performance.now() - Ze) / yn), dn = dt < 0.5 ? 4 * dt * dt * dt : 1 - (-2 * dt + 2) ** 3 / 2;
        f.panTo(Le + (L - Le) * dn, Je + (oe - Je) * dn), Ge(), cn = dt < 1 ? requestAnimationFrame(Yt) : 0;
      };
      cn = requestAnimationFrame(Yt);
    }
    function bn() {
      if (!at || !f) return null;
      const L = (performance.now() - at) / 1e3;
      if (L >= Qs) return at = 0, null;
      const oe = ni(f), Le = zu(L, On);
      return oe <= 0 || !Le ? null : [
        Le[0] / oe,
        Le[1] / oe
      ];
    }
    let vn = [], Wn = [];
    function nr(L, oe = []) {
      vn = L, Wn = oe, Ge();
    }
    function pr() {
      return l(A);
    }
    let Sn = false;
    function ct(L) {
      Sn = L, Ge();
    }
    function Se() {
      return f instanceof br;
    }
    function Wt(L) {
      var _a3;
      const oe = L.overlays;
      oe.sprites = iv(Gi(), {
        worldPixelToDevice: (Ze, Yt) => L.worldPixelToDevice(Ze, Yt),
        devicePixelsPerTile: () => L.devicePixelsPerTile(),
        tileWidth: i
      });
      const Le = vn.map((Ze) => ({
        march: 8,
        ...Ze
      })), Je = Tt.hoverTile, gt = Tt.activeToolId;
      if (Je && !l(y)) {
        const Ze = Xs(Je[0], Je[1], gt), dt = (((_a3 = Qi[gt]) == null ? void 0 : _a3.cost) ?? 0) > q.totalFunds ? Zh : {};
        oe.tileCursors = [
          ...Le,
          {
            tileX: Ze.x,
            tileY: Ze.y,
            tilesW: Ze.w,
            tilesH: Ze.h,
            tool: gt,
            pressed: S,
            ...S ? {
              throb: 1
            } : {},
            ...E ? {
              march: 8
            } : {},
            ...dt
          }
        ];
      } else oe.tileCursors = Le;
      const Ce = L.backingStoreScale(), yn = Wn.map((Ze) => ({
        ...Ze,
        x: Ze.x * Ce,
        y: Ze.y * Ce
      }));
      oe.pointers = l(A) && Je && !Sn ? [
        ...yn,
        {
          x: H[0] * Ce,
          y: H[1] * Ce,
          shape: l(y) ? "hand" : "arrow"
        }
      ] : yn;
    }
    Mt(() => {
      Gi(), Br(() => {
        f instanceof br && Ge();
      });
    });
    function sn() {
      return f ? {
        panX: f.panX,
        panY: f.panY,
        zoom: f.zoom
      } : null;
    }
    function tn(L) {
      f && (f.zoomTo(L.zoom), f.panTo(L.panX, L.panY), Ge());
    }
    function $() {
      return f && Sr(f, false), (f == null ? void 0 : f.viewport) ?? null;
    }
    function G() {
      if (!c || !f) return;
      const L = c.getBoundingClientRect(), oe = L.width, Le = L.height, Je = window.devicePixelRatio || 1, gt = Math.round(oe * Je), Ce = Math.round(Le * Je);
      if (c.width !== gt || c.height !== Ce || gt < 100 || Ce < 100) {
        const yn = Math.max(gt, 100), Ze = Math.max(Ce, 100);
        if (c.width = yn, c.height = Ze, console.log(`TileView.svelte: Resized canvas drawing buffer to ${c.width}x${c.height}`), d && d.viewport(0, 0, c.width, c.height), h === "canvas") {
          const dt = c.getContext("2d");
          dt && (f.context = dt);
        }
        const Yt = oe > 0 ? c.width / oe : Je;
        f.setScreenSize(oe, Le, Yt, true), Ge();
      } else {
        const yn = oe > 0 ? c.width / oe : Je;
        f.setScreenSize(oe, Le, yn, true), Ge();
      }
    }
    function Ae(L) {
      H = kt(L), C = L.ctrlKey, L.shiftKey !== l(j) && F(j, L.shiftKey, true), f != null && (Sr(f, false), ce = f.viewport.screenToWorldTile(H), Tt.setHoverTile(ce));
    }
    function De(L, oe) {
      if (!(we == null ? void 0 : we.micropolis)) return;
      T || (B = [
        Math.floor(L),
        Math.floor(oe)
      ]);
      const [Le, Je] = Q(Math.floor(L), Math.floor(oe));
      if ((T == null ? void 0 : T[0]) === Le && T[1] === Je) return;
      const gt = Tt.activeToolId, Ce = T ? Cm(T, [
        Le,
        Je
      ], hm(gt)) : [
        [
          Le,
          Je
        ]
      ];
      if (T = [
        Le,
        Je
      ], !Ce.length) return;
      const yn = we;
      (async () => {
        let Ze = false, Yt = null;
        for (const [dt, dn] of Ce) {
          const Ue = await Bt.dispatch("tool.apply", {
            source: "pointer",
            simulator: yn,
            tileRenderer: f,
            args: {
              tool: gt,
              x: dt,
              y: dn
            }
          });
          Ue.message ? Yt = Ue.message : Ue.handled !== false && (Ze = true);
        }
        Tt.setLastToolFeedback(Ze ? null : Yt), Ze ? Tm(gt) : Yt && Cu(), q.poke.bumpMap();
      })();
    }
    function je(L) {
      return L === 1 || L === 2 && !e.onpie;
    }
    function Ie(L) {
      return l(j) || je(L.button) || L.button === 0 && L.shiftKey;
    }
    function mt(L) {
      if (f) {
        if (gn(), Ae(L), L.button === 2 && e.onpie && !L.shiftKey) {
          L.preventDefault(), e.onpie(L.clientX, L.clientY);
          return;
        }
        if (Ie(L)) {
          L.preventDefault(), Sr(f, false), F(y, true), F(k, L.button, true), re = H, f.panX, f.panY, _ = f.viewport.screenToWorldTile(H), J();
          return;
        }
        L.button === 0 && (T = null, m = true, S = true, De(ce[0], ce[1]), Ge());
      }
    }
    function ut(L) {
      f && (Ae(L), !l(y) && (m && L.buttons & 1 && (De(ce[0], ce[1]), Ct()), f instanceof br && Ge()));
    }
    function Dt(L) {
      l(y) && me(L), L.button === 0 && (m = false, S = false, T = null, Ge());
    }
    function un(L) {
      if (!we || !we.micropolis || !f || !we) return;
      const oe = L.key;
      if (oe === "Shift" && F(j, true), oe === "Control" && (C = true), oe.length === 1 && !L.ctrlKey && !L.metaKey && !L.altKey) {
        const Le = cm[oe.toLowerCase()];
        if (Le) {
          Tt.setActiveTool(Le);
          return;
        }
      }
      switch (oe) {
        case " ":
          L.preventDefault(), Bt.dispatchShortcut(yc(L), _n(L));
          break;
        case "ArrowLeft":
          te || (te = true, it("left"));
          break;
        case "ArrowRight":
          Oe || (Oe = true, it("right"));
          break;
        case "ArrowUp":
          ke || (ke = true, it("up"));
          break;
        case "ArrowDown":
          Re || (Re = true, it("down"));
          break;
        case ",":
          pe || (pe = true, Bt.dispatch("view.zoom-in", Qe()), qe(oe));
          break;
        case ".":
          ye || (ye = true, Bt.dispatch("view.zoom-out", Qe()), qe(oe));
          break;
        case "+":
          L.preventDefault(), Bt.dispatch("tile-layer.next", _n(L));
          break;
        case "_":
          L.preventDefault(), Bt.dispatch("tile-layer.previous", _n(L));
          break;
        default:
          Bt.dispatchShortcut(yc(L), _n(L));
          break;
      }
    }
    function _n(L, oe = {}) {
      return {
        source: "keyboard",
        event: L,
        target: L.target,
        simulator: we,
        tileRenderer: f,
        tileLayersLength: r.length,
        heatFlowRangeLow: Me,
        heatFlowRangeHigh: $e,
        args: oe
      };
    }
    function Fn(L) {
      const oe = L.key;
      switch (oe === "Shift" && F(j, false), oe === "Control" && (C = false), oe) {
        case "ArrowLeft":
          te = false, tt("left");
          break;
        case "ArrowRight":
          Oe = false, tt("right");
          break;
        case "ArrowDown":
          Re = false, tt("down");
          break;
        case "ArrowUp":
          ke = false, tt("up");
          break;
        case ",":
          pe = false, Rt(oe);
          break;
        case ".":
          ye = false, Rt(oe);
          break;
      }
    }
    function jt(L) {
      if (!f || !we) return;
      L.preventDefault(), L.stopPropagation();
      const Le = 1 + (L.deltaY > 0 ? -be : be);
      f.zoomBy(Le), we.render();
    }
    function nn(L) {
      we && we.setTileSet(L);
    }
    function Ht(L) {
      !f || !we || (f.tileLayer = L, we.render());
    }
    function g() {
      c && document.activeElement !== c && c.focus();
    }
    function Gt(L) {
      if (L.rotationRate) {
        const { alpha: oe, beta: Le, gamma: Je } = L.rotationRate;
        console.log(`TileView: handleDeviceMotion: event: ${L} alpha: ${oe} beta: ${Le} gamma: ${Je}`);
      }
    }
    Ar(() => {
      if (console.log("TileView.svelte: onMount"), typeof window < "u" && (window.addEventListener("devicemotion", Gt, false), c)) {
        const L = c;
        L.addEventListener("mouseenter", () => {
          L.focus();
        });
      }
    }), il(() => {
      if (console.log("TileView.svelte: onDestroy"), Rt(null), We(), typeof window < "u") {
        if (window.removeEventListener("mousemove", pt), window.removeEventListener("mouseup", me), window.removeEventListener("devicemotion", Gt), c) {
          const L = c;
          L.removeEventListener("wheel", jt), L.removeEventListener("mouseenter", () => {
            L.focus();
          });
        }
        window.removeEventListener("resize", Pr);
      }
      b = false, w = false, f = null, Ve && (Ve.disconnect(), console.log("TileView.svelte: ResizeObserver disconnected."));
    });
    function Pr() {
      requestAnimationFrame(G);
    }
    var qr = {
      initialize: Vt,
      render: Ge,
      shake: mn,
      setRemoteCursors: nr,
      drawsPointer: pr,
      liftPointer: ct,
      drawsOverlays: Se,
      getView: sn,
      setView: tn,
      getMapViewport: $,
      trackMouse: Ae,
      onmousedown: mt,
      onmousemove: ut,
      onmouseup: Dt,
      onkeydown: un,
      onkeyup: Fn,
      onwheel: jt,
      setTileSet: nn,
      setTileLayer: Ht,
      refocusCanvas: g
    }, Tn = Iv();
    let mr;
    return hn(Tn, (L) => c = L, () => c), ae((L) => mr = Lt(Tn, "", mr, L), [
      () => ({
        cursor: l(A) ? "none" : pm(Tt.activeToolId, l(y), l(j))
      })
    ]), le("mousedown", Tn, mt), le("mousemove", Tn, ut), le("mouseup", Tn, Dt), le("keydown", Tn, un), le("keyup", Tn, Fn), Kn("mouseleave", Tn, () => {
      l(y) || (m = false, S = false, T = null, Tt.setHoverTile(null), Ge());
    }), le("contextmenu", Tn, (L) => L.preventDefault()), z(n, Tn), _t(qr);
  }
  Qt([
    "mousedown",
    "mousemove",
    "mouseup",
    "keydown",
    "keyup",
    "contextmenu"
  ]);
  const Na = "micropolis-tools-shown", Da = "micropolis-tools-width", $i = 96, Hu = 360;
  function Lv() {
    var _a3;
    try {
      return ((_a3 = globalThis.localStorage) == null ? void 0 : _a3.getItem(Na)) !== "0";
    } catch {
      return true;
    }
  }
  function Fv() {
    var _a3;
    try {
      const n = Number((_a3 = globalThis.localStorage) == null ? void 0 : _a3.getItem(Da));
      return Number.isFinite(n) && n > 0 ? Math.max($i, Math.min(Hu, n)) : null;
    } catch {
      return null;
    }
  }
  const Xt = Ft({
    shown: Lv(),
    width: Fv()
  });
  function Fs(n) {
    Xt.width = n === null ? null : Math.round(Math.max($i, Math.min(Hu, n)));
    try {
      Xt.width === null ? localStorage.removeItem(Da) : localStorage.setItem(Da, String(Xt.width));
    } catch {
    }
  }
  function Li() {
    Xt.shown = !Xt.shown;
    try {
      Xt.shown ? localStorage.removeItem(Na) : localStorage.setItem(Na, "0");
    } catch {
    }
  }
  let Vu = null;
  function Ac(n) {
    Vu = n;
  }
  function Pc(n, e) {
    Vu == null ? void 0 : Vu(n, e);
  }
  var Nv = Z('<span class="ghost svelte-1r4g0cb" aria-hidden="true"> </span>'), Dv = Z('<span class="afterimage svelte-1r4g0cb" data-part="afterimage"><!> <span class="now svelte-1r4g0cb"> </span></span>');
  function Ua(n, e) {
    St(e, true);
    let t = yt(e, "ghosts", 19, () => []), r = yt(e, "linger", 3, 240), i = X(Ft([])), o = X(0), c = null, d = 0;
    Mt(() => {
      const k = e.value, _ = t();
      if (c !== null && c !== k) {
        const m = performance.now(), S = [
          c,
          ..._
        ].filter((E) => E !== k), A = Br(() => l(i).filter((E) => m - E.at < r()));
        F(i, [
          ...A,
          ...S.map((E) => ({
            text: E,
            at: m,
            id: d++
          }))
        ], true);
      }
      c = k;
    }), Mt(() => {
      if (!l(i).length) return;
      let k = requestAnimationFrame(function _(m) {
        F(o, m, true), l(i).some((S) => m - S.at < r()) ? k = requestAnimationFrame(_) : F(i, [], true);
      });
      return () => cancelAnimationFrame(k);
    });
    const h = (k) => Math.max(0, 1 - (l(o) - k.at) / r());
    var f = Dv(), b = I(f);
    st(b, 17, () => l(i), (k) => k.id, (k, _) => {
      var m = Nv();
      let S;
      var A = I(m, true);
      M(m), ae((E) => {
        S = Lt(m, "", S, E), ie(A, l(_).text);
      }, [
        () => ({
          "--fade": h(l(_))
        })
      ]), z(k, m);
    });
    var w = R(b, 2), y = I(w, true);
    M(w), M(f), ae(() => ie(y, e.value)), z(n, f), _t();
  }
  var Uv = Z('<span class="date svelte-12d2vi7" data-part="date"><!> <!></span>');
  function Bv(n, e) {
    St(e, true);
    let t = yt(e, "monthNames", 3, Yp), r = yt(e, "linger", 3, 240), i = null;
    const o = ne(() => {
      const b = {
        month: e.month,
        year: e.year
      }, w = i ? qp(i, b) : {
        months: [],
        years: []
      };
      return i = b, w;
    }), c = (b) => t()[(b % 12 + 12) % 12] ?? "";
    var d = Uv(), h = I(d);
    {
      let b = ne(() => c(e.month)), w = ne(() => l(o).months.map(c));
      Ua(h, {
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
    var f = R(h, 2);
    {
      let b = ne(() => String(e.year)), w = ne(() => l(o).years.map(String));
      Ua(f, {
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
    M(d), z(n, d), _t();
  }
  var $v = Z('<div class="gauge svelte-14mg002" role="meter"><div class="track svelte-14mg002"><div class="bar svelte-14mg002"></div> <div class="zero svelte-14mg002"></div></div> <span class="key svelte-14mg002"> </span></div>'), Wv = Z('<div data-panel-body="demand"></div>');
  function Yu(n, e) {
    St(e, true);
    let t = yt(e, "compact", 3, false);
    const r = ne(() => {
      var _a3, _b2;
      q.demandR, q.demandC, q.demandI, q.cityTime;
      const d = ((_b2 = (_a3 = q.attachedSimulator) == null ? void 0 : _a3.micropolis) == null ? void 0 : _b2.getDemands()) ?? {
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
    var i = Wv();
    let o;
    st(i, 21, () => l(r), (c) => c.key, (c, d) => {
      var h = $v();
      de(h, "aria-valuemin", -100), de(h, "aria-valuemax", 100);
      var f = I(h), b = I(f);
      let w;
      Cn(2), M(f);
      var y = R(f, 2), k = I(y, true);
      M(y), M(h), ae((_, m) => {
        de(h, "aria-label", `${l(d).name ?? ""} demand`), de(h, "aria-valuenow", _), w = Lt(b, "", w, m), ie(k, l(d).key);
      }, [
        () => Math.round(l(d).value * 100),
        () => ({
          background: l(d).colour,
          height: `${Math.abs(l(d).value) * 50}%`,
          bottom: l(d).value >= 0 ? "50%" : `${50 - Math.abs(l(d).value) * 50}%`
        })
      ]), z(c, h);
    }), M(i), ae(() => o = bt(i, 1, "demand svelte-14mg002", null, o, {
      compact: t()
    })), z(n, i), _t();
  }
  const eo = Ft({
    open: false
  });
  function qu() {
    eo.open = !eo.open;
  }
  var zv = Z('<div class="hud-feedback svelte-15fxgtu"> </div>'), Hv = Z('<div data-shake="" aria-live="polite"><div class="hud-row hud-row-primary svelte-15fxgtu"><span class="hud-funds svelte-15fxgtu"><!></span> <span class="hud-date svelte-15fxgtu"><!> </span></div> <div class="hud-row hud-meta svelte-15fxgtu"><span class="hud-rci svelte-15fxgtu"><!></span> <span class="hud-tax svelte-15fxgtu"> </span> <span> </span> <button type="button" class="hud-help svelte-15fxgtu" title="Keys and help (?)" aria-label="Keys and help">?</button></div> <!></div>');
  function Vv(n, e) {
    St(e, true);
    const t = ne(() => q.totalFunds), r = ne(() => `${q.cityMonth}/${q.cityYear} \xB7 ${q.cityName || "Micropolis"}`), i = ne(() => q.simPaused ? "Paused" : wi(q.speedId).label), o = ne(() => `Tax ${q.cityTax}%`);
    let c = X(null), d = X(null), h = X(false);
    const f = (te, Oe) => {
      const ke = Oe == null ? void 0 : Oe.getBoundingClientRect();
      return !!ke && te.clientX >= ke.left && te.clientX <= ke.right && te.clientY >= ke.top && te.clientY <= ke.bottom;
    };
    Mt(() => {
      const te = (Oe) => {
        F(h, f(Oe, l(c)) && !f(Oe, l(d)), true);
      };
      return addEventListener("pointermove", te, {
        passive: true
      }), () => removeEventListener("pointermove", te);
    });
    var b = Hv();
    let w;
    var y = I(b), k = I(y), _ = I(k);
    {
      let te = ne(() => `$${l(t).toLocaleString()}`);
      Ua(_, {
        get value() {
          return l(te);
        }
      });
    }
    M(k);
    var m = R(k, 2), S = I(m);
    Bv(S, {
      get month() {
        return q.cityMonth;
      },
      get year() {
        return q.cityYear;
      }
    });
    var A = R(S);
    M(m), M(y);
    var E = R(y, 2), N = I(E), T = I(N);
    Yu(T, {
      compact: true
    }), M(N);
    var C = R(N, 2), B = I(C, true);
    M(C);
    var Q = R(C, 2);
    let U;
    var j = I(Q, true);
    M(Q);
    var H = R(Q, 2);
    hn(H, (te) => F(d, te), () => l(d)), M(E);
    var ce = R(E, 2);
    {
      var re = (te) => {
        var Oe = zv(), ke = I(Oe, true);
        M(Oe), ae(() => ie(ke, Tt.lastToolFeedback)), z(te, Oe);
      };
      Ee(ce, (te) => {
        Tt.lastToolFeedback && te(re);
      });
    }
    M(b), hn(b, (te) => F(c, te), () => l(c)), ae(() => {
      w = bt(b, 1, "game-hud svelte-15fxgtu", null, w, {
        "beside-toggle": !Xt.shown,
        "see-through": l(h)
      }), de(m, "title", l(r)), ie(A, ` \xB7 ${(q.cityName || "Micropolis") ?? ""}`), ie(B, l(o)), U = bt(Q, 1, "hud-speed svelte-15fxgtu", null, U, {
        paused: q.simPaused
      }), ie(j, l(i));
    }), le("click", H, function(...te) {
      qu == null ? void 0 : qu.apply(this, te);
    }), z(n, b), _t();
  }
  Qt([
    "click"
  ]);
  const Yv = [
    {
      title: "Tools",
      rows: al.flatMap((n) => n.tools.filter((e) => e.shortcut).map((e) => ({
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
  var qv = Z('<div class="help-row svelte-11f9ikf"><dt class="svelte-11f9ikf"><kbd class="svelte-11f9ikf"> </kbd></dt> <dd class="svelte-11f9ikf"> </dd></div>'), jv = Z('<section class="help-section svelte-11f9ikf"><h3 class="svelte-11f9ikf"> </h3> <dl class="help-list svelte-11f9ikf"></dl></section>'), Gv = Z('<div class="help-backdrop svelte-11f9ikf" role="presentation"></div> <div class="help-modal svelte-11f9ikf" role="dialog" aria-labelledby="help-title" aria-modal="true"><header class="help-header svelte-11f9ikf"><h2 id="help-title" class="svelte-11f9ikf">Keyboard shortcuts</h2> <button type="button" class="help-close svelte-11f9ikf" aria-label="Close help">\xD7</button></header> <div class="help-body svelte-11f9ikf"></div> <section class="help-section help-more svelte-11f9ikf"><h3 class="svelte-11f9ikf">Read more</h3> <ul class="svelte-11f9ikf"><li><a href="/guide.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Playing Micropolis</a>: this screen, its panels and keys</li> <li><a href="/manual/tutorial.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Tutorial</a>: build a city step by step</li> <li><a href="/manual/reference.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Reference</a>: every tool, window and menu</li> <li><a href="/manual/inside.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Inside the simulator</a>: how the city works</li> <li><a href="/manual/index.html" target="_blank" rel="noopener" class="svelte-11f9ikf">The whole manual</a></li> <li><a href="/about.html" target="_blank" rel="noopener" class="svelte-11f9ikf">About Micropolis</a></li></ul></section> <p class="help-footer svelte-11f9ikf">Micropolis in WebAssembly \u2014 classic SimCity lineage, ported by Don Hopkins. <a href="https://github.com/SimHacker/MicropolisCore" target="_blank" rel="noopener noreferrer" class="svelte-11f9ikf">GitHub</a></p></div>', 1);
  function Xv(n, e) {
    St(e, true);
    const t = ne(() => eo.open);
    function r() {
      eo.open = false;
    }
    const i = qu;
    function o(f) {
      return f.key === "?" || f.key === "/" && f.shiftKey;
    }
    Ar(() => {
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
    var c = In(), d = rt(c);
    {
      var h = (f) => {
        var b = Gv(), w = rt(b), y = R(w, 2), k = I(y), _ = R(I(k), 2);
        M(k);
        var m = R(k, 2);
        st(m, 21, () => Yv, (S) => S.title, (S, A) => {
          var E = jv(), N = I(E), T = I(N, true);
          M(N);
          var C = R(N, 2);
          st(C, 21, () => l(A).rows, (B) => B.keys + B.action, (B, Q) => {
            var U = qv(), j = I(U), H = I(j), ce = I(H, true);
            M(H), M(j);
            var re = R(j, 2), te = I(re, true);
            M(re), M(U), ae(() => {
              ie(ce, l(Q).keys), ie(te, l(Q).action);
            }), z(B, U);
          }), M(C), M(E), ae(() => ie(T, l(A).title)), z(S, E);
        }), M(m), Cn(4), M(y), le("click", w, r), le("click", _, r), z(f, b);
      };
      Ee(d, (f) => {
        l(t) && f(h);
      });
    }
    z(n, c), _t();
  }
  Qt([
    "click"
  ]);
  const fn = "center", Rn = (n) => (n % 360 + 360) % 360, vl = (n, e) => Rn(Math.atan2(n, -e) * 180 / Math.PI), ju = (n) => {
    const e = n * Math.PI / 180;
    return {
      x: Math.sin(e),
      y: -Math.cos(e)
    };
  }, Nr = (n, e) => {
    const t = Math.abs(Rn(n) - Rn(e));
    return t > 180 ? 360 - t : t;
  }, Ba = 1e-9, Gu = (n, e) => n.subtend >= 360 || Nr(e, n.direction) <= n.subtend / 2 + Ba, Xu = (n, e) => e.inner ?? n.center.radius, Kv = (n, e, t) => t >= Xu(n, e) && (e.outer == null || t < e.outer);
  function Jv(n, e, t) {
    const r = Math.hypot(e, t);
    if (r < n.center.radius) return n.center.target ? fn : null;
    const i = vl(e, t);
    let o = null;
    for (const c of n.slices) c.enabled === false || !Kv(n, c, r) || !Gu(c, i) || (!o || Nr(i, c.direction) < Nr(i, o.direction) - Ba || Math.abs(Nr(i, c.direction) - Nr(i, o.direction)) <= Ba && (c.ring ?? 0) < (o.ring ?? 0)) && (o = c);
    return (o == null ? void 0 : o.id) ?? null;
  }
  function $a(n, e, t) {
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
    for (const c of r) (c.ring ?? 0) !== i || !Gu(c, e) || (!o || Nr(e, c.direction) < Nr(e, o.direction)) && (o = c);
    return (o == null ? void 0 : o.id) ?? null;
  }
  function Mc(n, e, t) {
    const r = Xu(n, e), i = e.outer ?? t, o = (w) => +w.toFixed(3);
    if (e.subtend >= 360) {
      const w = (y) => `M ${o(y)} 0 A ${o(y)} ${o(y)} 0 1 1 ${o(-y)} 0 A ${o(y)} ${o(y)} 0 1 1 ${o(y)} 0 Z`;
      return r > 0 ? `${w(i)} ${w(r)}` : w(i);
    }
    const c = e.direction - e.subtend / 2, d = e.direction + e.subtend / 2, h = (w, y) => {
      const k = ju(w);
      return `${o(k.x * y)} ${o(k.y * y)}`;
    }, f = e.subtend > 180 ? 1 : 0, b = r > 0 ? `L ${h(d, r)} A ${o(r)} ${o(r)} 0 ${f} 0 ${h(c, r)}` : "L 0 0";
    return `M ${h(c, i)} A ${o(i)} ${o(i)} 0 ${f} 1 ${h(d, i)} ${b} Z`;
  }
  function Ku(n) {
    const { count: e, first: t = 0, clockwise: r = true, gap: i = 0, inner: o, outer: c, ring: d } = n;
    if (!(e >= 1)) return [];
    const h = 360 / e, f = n.prefix ?? (d ? `r${d}s` : "s");
    return Array.from({
      length: e
    }, (b, w) => {
      var _a3;
      const y = {
        id: ((_a3 = n.ids) == null ? void 0 : _a3[w]) ?? `${f}${w}`,
        direction: Rn(t + (r ? 1 : -1) * w * h),
        subtend: Math.max(0, h - i)
      };
      return o !== void 0 && (y.inner = o), c !== void 0 && (y.outer = c), d !== void 0 && (y.ring = d), y;
    });
  }
  function Zv(n, e = {}) {
    const t = [
      ...n
    ].map((o) => ({
      ...o,
      direction: Rn(o.direction)
    })).sort((o, c) => o.direction - c.direction), r = t.length, i = e.gap ?? 0;
    return t.map((o, c) => {
      const d = t[(c + r - 1) % r].direction, h = t[(c + 1) % r].direction, f = r === 1 ? 180 : Rn(o.direction - d) / 2, b = r === 1 ? 180 : Rn(h - o.direction) / 2, w = {
        id: o.id,
        direction: Rn(o.direction + (b - f) / 2),
        subtend: Math.max(0, f + b - i)
      };
      return e.inner !== void 0 && (w.inner = e.inner), e.outer !== void 0 && (w.outer = e.outer), e.ring !== void 0 && (w.ring = e.ring), w;
    });
  }
  const na = 10;
  function Qv(n, e, t = false, r = {}) {
    const i = Rn(n), o = ju(i), c = i <= na || i >= 360 - na, d = Math.abs(i - 180) <= na;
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
    const f = i < 180, b = Math.abs(i - 90) <= 22.5 || Math.abs(i - 270) <= 22.5, w = i < 90 || i > 270, y = r.justify === "away" ? b ? "middle" : w ? "bottom" : "top" : "first", k = r.flow === "away" ? f ? "right" : "left" : y === "bottom" ? "up" : "down";
    return {
      ...h,
      anchor: f ? "start" : "end",
      baseline: "middle",
      justify: y,
      flow: k
    };
  }
  function ey(n, e, t = {}) {
    if (!n.length) return Ku({
      ...t,
      count: e.length,
      ids: e
    });
    const r = [
      ...n
    ].map((_) => ({
      ..._,
      direction: Rn(_.direction)
    })).sort((_, m) => _.direction - m.direction), i = r.map((_, m) => {
      const S = r[(m + 1) % r.length], A = r.length === 1 ? 360 : Rn(S.direction - _.direction) || 360;
      return {
        from: _.direction,
        size: A,
        count: 0,
        share: 0
      };
    }), o = i.reduce((_, m) => _ + m.size, 0);
    for (const _ of i) _.share = e.length * _.size / o, _.count = Math.floor(_.share);
    let c = e.length - i.reduce((_, m) => _ + m.count, 0);
    for (const _ of [
      ...i
    ].sort((m, S) => S.share - S.count - (m.share - m.count))) {
      if (c-- <= 0) break;
      _.count++;
    }
    const d = r.map((_) => ({
      ..._,
      pinned: true
    }));
    let h = 0;
    for (const _ of i) for (let m = 1; m <= _.count; m++) d.push({
      id: e[h++],
      direction: Rn(_.from + _.size * m / (_.count + 1)),
      pinned: false
    });
    d.sort((_, m) => _.direction - m.direction);
    const f = d.length;
    if (f === 1) return Zv(d, t);
    const b = (_) => Rn(d[(_ + 1) % f].direction - d[_].direction) || 360, w = d.map((_, m) => b(m) / 2), y = d.map((_, m) => b((m + f - 1) % f) / 2);
    d.forEach((_, m) => {
      if (!_.pinned) return;
      const S = Math.min(y[m], w[m]);
      y[m] = w[m] = S, w[(m + f - 1) % f] = b((m + f - 1) % f) - S, y[(m + 1) % f] = b(m) - S;
    });
    const k = t.gap ?? 0;
    return d.map((_, m) => {
      const S = _.direction - y[m], A = _.direction + w[m], E = {
        id: _.id,
        direction: Rn((S + A) / 2),
        subtend: Math.max(0, A - S - k)
      };
      return t.inner !== void 0 && (E.inner = t.inner), t.outer !== void 0 && (E.outer = t.outer), t.ring !== void 0 && (E.ring = t.ring), E;
    });
  }
  const ty = 12;
  function Wi(n, e = []) {
    const t = n.count ?? e.length, r = n.evenify === false ? 0 : n.evenify === true || n.evenify === void 0 ? ty : n.evenify, i = t % 2 === 1 && t + 1 <= r ? t + 1 : t, o = Ku({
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
  const Cc = (n) => !!n && n.kind !== "linear";
  function Pn(n, e) {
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
  const zi = "back";
  function ny(n, e, t = "Back") {
    if (n.keepShape) return n;
    const r = n.shape.slices.map((d) => n.items[d.id]).filter((d) => !!d), i = r.map((d, h) => `i${h}`), o = ey([
      {
        id: zi,
        direction: e + 180
      }
    ], i), c = {
      [zi]: {
        label: t,
        action: zi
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
  const Rc = {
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
  function Ic(n) {
    return n ? Object.keys(Rc).filter((e) => n[e]).map((e) => `${Rc[e]}:${n[e]}`).join(";") : "";
  }
  const ry = {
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
  class iy {
    constructor(e, t = {}) {
      this.pie = e, this.phase = "closed", this.current = null, this.targets = [], this.x = 0, this.y = 0, this.movedAt = 0, this.furthest = 0, this.sx = 0, this.sy = 0, this.visible = false, this.restX = 0, this.restY = 0, this.nudged = 0, this.policy = {
        ...ry,
        ...t
      };
    }
    get open() {
      return this.phase !== "closed";
    }
    get pulled() {
      var _a3, _b2;
      const e = this.current;
      if (e === null || e === fn) return 0;
      const t = (_a3 = Pn(this.pie, e)) == null ? void 0 : _a3.pull;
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
      this.phase = "pressed", this.movedAt = e, this.visible = false, this.nudged = 0, this.x = this.y = this.sx = this.sy = this.furthest = this.restX = this.restY = 0, this.current = this.pie.shape.center.target && !this.pie.linear ? fn : null, this.pie.linear && (this.visible = true), this.clock(e);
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
      var _a3, _b2;
      const e = this.pie.shape.center.target ? [
        fn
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
      if (this.pie.linear) return $a(this.targets, this.x, this.y);
      const e = this.pie.shape, t = () => Math.hypot(this.sx, this.sy) >= this.policy.minMotion ? Wa(e, vl(this.sx, this.sy)) : this.current;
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
      return $a(this.targets, this.x, this.y) ?? Jv(this.pie.shape, this.x, this.y);
    }
    choosable(e) {
      if (e === null) return false;
      if (e === fn) return !!this.pie.shape.center.target;
      const t = Pn(this.pie, e);
      return t && t.list && !t.label ? false : t ? !t.disabled && (!(t.readout || t.info) || !!t.submenu) : this.policy.chooseEmpty;
    }
    release(e) {
      if (this.clock(e), this.phase === "closed") return null;
      if (this.phase === "pressed" && this.furthest <= this.policy.clickRadius && (this.current !== fn || !this.policy.clickChoosesCenter) && this.policy.stayOpenOnClick) return this.phase = "clicked", this.visible = true, null;
      const r = this.current;
      return this.readable(r) ? this.stayToRead(r) : (this.close(), this.choosable(r) ? {
        chosen: r
      } : {
        cancelled: true
      });
    }
    readable(e) {
      if (e === null || e === fn) return false;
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
  var sy = Z('<span class="state svelte-aa7qmt" aria-hidden="true"> </span>'), oy = Z('<span class="mark svelte-aa7qmt" aria-hidden="true"> </span>'), ay = Z('<span tabindex="-1"><!> <!></span>'), ly = Zn('<circle class="shadow svelte-aa7qmt"></circle>'), cy = Zn("<path></path>"), uy = Zn('<path class="lit svelte-aa7qmt"></path>'), dy = Zn('<line class="edge svelte-aa7qmt"></line>'), fy = Zn("<line></line>"), hy = Zn('<line class="notch passed svelte-aa7qmt"></line>'), py = Zn('<circle r="5" class="virtual svelte-aa7qmt"></circle><circle r="1.5" class="virtual-dot svelte-aa7qmt"></circle>', 1), my = Z("<div><!> <!></div>"), gy = Z('<span class="title svelte-aa7qmt"> </span>'), vy = Z("<span> </span>"), yy = Z('<div role="menu"><svg width="2" height="2" viewBox="-1 -1 2 2" overflow="visible" aria-hidden="true" class="svelte-aa7qmt"><defs><radialGradient gradientUnits="userSpaceOnUse" cx="0" cy="0"><stop offset="0"></stop><stop></stop><stop offset="1" stop-opacity="0"></stop></radialGradient></defs><!><!><!><!><!><!><circle></circle><!></svg> <!> <!> <!> <span class="spoken svelte-aa7qmt" aria-live="assertive"> </span> <span class="spoken svelte-aa7qmt" aria-live="polite"> </span></div>');
  function yl(n, e) {
    St(e, true);
    const t = ($, G = No, Ae = No, De = No) => {
      const je = ne(() => G().radio ? "menuitemradio" : G().checked !== void 0 ? "menuitemcheckbox" : "menuitem");
      var Ie = ay(), mt = I(Ie);
      {
        var ut = (jt) => {
          var nn = sy(), Ht = I(nn, true);
          M(nn), ae(() => ie(Ht, G().radio ? G().checked ? "\u25C9" : "\u25CB" : G().checked ? "\u2611" : "\u2610")), z(jt, nn);
        };
        Ee(mt, (jt) => {
          l(je) !== "menuitem" && jt(ut);
        });
      }
      var Dt = R(mt, 1, true), un = R(Dt);
      {
        var _n = (jt) => {
          var nn = oy(), Ht = I(nn, true);
          M(nn), ae((g) => ie(Ht, g), [
            () => S(G())
          ]), z(jt, nn);
        }, Fn = ne(() => S(G()));
        Ee(un, (jt) => {
          l(Fn) && jt(_n);
        });
      }
      M(Ie), ae((jt, nn) => {
        bt(Ie, 1, Cr([
          "label",
          {
            entry: De(),
            current: l(C) === Ae(),
            off: G().disabled,
            readout: G().readout,
            info: G().info || G().readout,
            wrap: G().wrap
          }
        ]), "svelte-aa7qmt"), de(Ie, "role", l(je)), de(Ie, "aria-checked", l(je) === "menuitem" ? void 0 : !!G().checked), Lt(Ie, jt), de(Ie, "aria-disabled", G().disabled || void 0), de(Ie, "aria-haspopup", G().submenu ? "menu" : void 0), de(Ie, "aria-roledescription", G().info || G().readout ? "information" : void 0), de(Ie, "title", G().about), de(Ie, "data-target", Ae()), ie(Dt, nn);
      }, [
        () => Ic(G().colors),
        () => mn(G(), Ae())
      ]), le("click", Ie, () => Wn(Ae())), z($, Ie);
    }, r = {
      pie: "\u{1F967}",
      menu: "\u2630",
      command: ""
    };
    let i = yt(e, "pressed", 3, true), o = yt(e, "pinned", 3, false), c = yt(e, "policy", 19, () => ({})), d = yt(e, "shadow", 19, () => ({})), h = yt(e, "lock", 3, false), f = yt(e, "backSlice", 3, false), b = yt(e, "title", 3, true), w = yt(e, "describe", 3, true), y = yt(e, "edgeSlide", 3, false), k = yt(e, "marks", 3, r), _ = yt(e, "layout", 19, () => ({})), m = null;
    const S = ($) => {
      if (!k()) return "";
      const G = {
        ...r,
        ...k()
      };
      return $.submenu ? Cc($.submenu) ? G.pie : G.menu : $.info || $.readout || $.disabled ? "" : G.command;
    };
    let A = X(Ft([]));
    const E = ne(() => l(A).length ? l(A)[l(A).length - 1].pie : e.pie), N = ne(() => l(A).length ? l(A)[l(A).length - 1].at : e.at);
    let T = {
      x: 0,
      y: 0
    }, C = X(null), B = X(false), Q = X(0), U = X(0), j = 0, H = X(void 0);
    const ce = ne(() => {
      var _a3;
      return ((_a3 = l(E).labels) == null ? void 0 : _a3.radius) ?? 60;
    }), re = ne(() => e.radius ?? l(ce) + 44), te = ne(() => l(E).shape.center.radius), Oe = ne(() => e.edge ?? l(te) + Math.max(12, (l(ce) - l(te)) * 0.55)), ke = ne(() => d().radius ?? l(ce) + 64), Re = ne(() => l(ke) + 96), pe = ne(() => d().opacity ?? 0.78), ye = ne(() => l(E).linear ? 4 : 10), be = ne(() => !!l(E).linear), Fe = 96;
    let he = X(Ft({
      top: -(l(ce) + 24),
      bottom: l(ce) + 24
    }));
    const Y = ($, G) => {
      const Ae = $ * Math.PI / 180;
      return {
        x: +(Math.sin(Ae) * G).toFixed(3),
        y: +(-Math.cos(Ae) * G).toFixed(3)
      };
    }, W = ne(() => l(E).shape.slices.length < 2 ? [] : l(E).shape.slices.map(($) => $.direction - $.subtend / 2)), se = ne(() => l(C) && l(C) !== fn ? l(E).shape.slices.find(($) => ($.id === l(C) || l(C).startsWith(`${$.id}.`)) && !!l(E).items[$.id]) : void 0), ve = `pie-shadow-${Math.random().toString(36).slice(2, 9)}`, Me = {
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
    let $e = null;
    function we($, G) {
      $e && $e.item !== $ && Ve(), !(!($ == null ? void 0 : $.preview) || $.disabled || ($e == null ? void 0 : $e.n) === G) && ($e = {
        item: $,
        n: G
      }, $.preview(G));
    }
    function Ve() {
      var _a3, _b2;
      const $ = $e;
      $e = null, (_b2 = $ == null ? void 0 : (_a3 = $.item).preview) == null ? void 0 : _b2.call(_a3, null);
    }
    function nt() {
      var _a3;
      if (m) {
        if (F(Q, m.pulled, true), m.open) {
          const $ = m.current && m.current !== fn ? Pn(l(E), m.current) : void 0;
          ($ == null ? void 0 : $.pull) && F(U, m.pullFrom(m.current), true), we($, l(Q));
        }
        m.current !== l(C) && (F(C, m.current, true), (_a3 = e.onhighlight) == null ? void 0 : _a3.call(e, l(C), l(C) ? Pn(l(E), l(C)) : void 0)), F(B, o() || m.visible, true);
      }
    }
    function kt($, G = false) {
      var _a3, _b2;
      if (nt(), !!$) {
        if ("read" in $) {
          Se($.read);
          return;
        }
        if ("cancelled" in $ && !G && l(A).length && ($ = {
          chosen: zi
        }), "chosen" in $) {
          const Ae = $.chosen, De = Ae === fn ? void 0 : Pn(l(E), Ae);
          if ((De == null ? void 0 : De.preview) && (($e == null ? void 0 : $e.item) !== De && we(De, 1), $e = null), Ae === zi && l(A).length) {
            F(A, l(A).slice(0, -1).map((je, Ie, mt) => Ie === mt.length - 1 ? {
              ...je,
              at: {
                ...T
              }
            } : je), true), l(A).length || F(pt, {
              ...T
            }, true), Ge(false);
            return;
          }
          if (De && Cc(De.submenu)) {
            const je = l(E).shape.slices.find((Ie) => Ie.id === Ae.split(".")[0]);
            F(A, [
              ...l(A),
              {
                pie: f() ? ny(De.submenu, (je == null ? void 0 : je.direction) ?? 0) : De.submenu,
                at: {
                  ...T
                }
              }
            ], true), Ge(false);
            return;
          }
          at(), F(A, [], true), lt(), (_a3 = e.onchoose) == null ? void 0 : _a3.call(e, Ae, De);
          return;
        }
        at(), F(A, [], true), lt(), (_b2 = e.oncancel) == null ? void 0 : _b2.call(e);
      }
    }
    let pt = X(null);
    const Ke = ne(() => l(pt) ?? e.at);
    let Ye = X(Ft({
      x: 0,
      y: 0
    }));
    const Ne = ne(() => {
      const $ = (l(A).length ? l(N) : l(Ke)) ?? e.at;
      return $ ? {
        x: $.x + l(Ye).x,
        y: $.y + l(Ye).y
      } : null;
    });
    let Ct = X(null), ee = null, me = false, J = false;
    const Qe = () => typeof document < "u" && !!document.pointerLockElement;
    function ot() {
      var _a3, _b2;
      if (Qe() || typeof document > "u") return;
      const $ = document.documentElement;
      try {
        const G = (_a3 = $.requestPointerLock) == null ? void 0 : _a3.call($);
        J = true, (_b2 = G == null ? void 0 : G.catch) == null ? void 0 : _b2.call(G, () => J = false);
      } catch {
        J = false;
      }
    }
    function lt() {
      J && (J = false, typeof document < "u" && document.pointerLockElement === document.documentElement && document.exitPointerLock());
    }
    function V() {
      const $ = l(Ne);
      m && $ && Qe() && F(Ct, {
        x: $.x + m.x,
        y: $.y + m.y
      }, true);
    }
    Mt(() => (l(Ne), Br(V), document.addEventListener("pointerlockchange", V), () => document.removeEventListener("pointerlockchange", V)));
    function ue($) {
      T = {
        x: $.clientX,
        y: $.clientY
      };
      const G = l(Ne), Ae = ee;
      if (ee = {
        x: $.clientX,
        y: $.clientY
      }, !m || !G) return;
      const De = !!document.pointerLockElement;
      if (De ? m.motion($.movementX, $.movementY, $.timeStamp) : (l(Ye).x || l(Ye).y) && me && Ae ? m.motion($.clientX - Ae.x, $.clientY - Ae.y, $.timeStamp) : m.pointer($.clientX - G.x, $.clientY - G.y, $.timeStamp), F(Ct, De || (l(Ye).x || l(Ye).y) && me ? {
        x: G.x + m.x,
        y: G.y + m.y
      } : null, true), l(Ct) && !De) {
        const je = $a(m.targets, $.clientX - G.x, $.clientY - G.y);
        je && (m.current = je);
      }
      nt();
    }
    function Te($) {
      !m || o() || ($.preventDefault(), $.stopPropagation());
    }
    function We() {
      const $ = (De) => {
        De.preventDefault(), De.stopPropagation(), G();
      }, G = () => {
        window.removeEventListener("click", $, true), clearTimeout(Ae);
      };
      window.addEventListener("click", $, true);
      const Ae = setTimeout(G, 400);
    }
    function it($) {
      !m || o() || ($.preventDefault(), $.stopPropagation(), m.press($.timeStamp), nt());
    }
    function tt($) {
      !m || o() || ($.preventDefault(), $.stopPropagation(), me = false, Qe() || F(Ct, null), kt(m.release($.timeStamp)), m || We());
    }
    const qe = /* @__PURE__ */ new Set(), Rt = {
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
    function qt($) {
      qe.delete($.key);
    }
    function $t($) {
      var _a3, _b2;
      if (!m) return;
      if ($.key === "Escape") {
        $.preventDefault(), kt(m.cancel(), true);
        return;
      }
      if (Rt[$.key] && l(be)) {
        $.preventDefault(), $.stopPropagation(), m.step($.key === "ArrowDown" || $.key === "ArrowRight" ? 1 : -1, $.timeStamp), nt();
        return;
      }
      if (Rt[$.key]) {
        $.preventDefault(), $.stopPropagation(), qe.add($.key);
        let De = 0, je = 0;
        for (const Ie of qe) De += Rt[Ie][0], je += Rt[Ie][1];
        (De || je) && m.aim(vl(De, je), $.timeStamp), nt();
        return;
      }
      if ($.key === "Tab") {
        $.preventDefault(), $.stopPropagation(), m.step($.shiftKey ? -1 : 1, $.timeStamp), nt();
        return;
      }
      if ($.key === "Enter" || $.key === " ") {
        $.preventDefault(), $.stopPropagation(), kt(m.choose($.timeStamp), true);
        return;
      }
      if (($.key === "+" || $.key === "=" || $.key === "-") && l(C) && ((_a3 = Pn(l(E), l(C))) == null ? void 0 : _a3.pull)) {
        $.preventDefault(), $.stopPropagation(), m.nudge($.key === "-" ? -1 : 1), nt();
        return;
      }
      const G = Me[$.code];
      if (G === void 0) return;
      $.preventDefault();
      const Ae = G === "center" ? l(E).shape.center.target ? fn : null : Wa(l(E).shape, G);
      Ae && (Ae === fn || l(E).items[Ae] && !((_b2 = l(E).items[Ae]) == null ? void 0 : _b2.disabled)) && kt({
        chosen: Ae
      });
    }
    function Vt() {
      m && (m.tick(performance.now()), nt(), l(B) || (j = requestAnimationFrame(Vt)));
    }
    function Ge($ = i()) {
      if (at(), !e.at) return;
      F(Ye, {
        x: 0,
        y: 0
      }, true), F(Ct, null), ee = l(A).length || l(pt) ? {
        ...T
      } : {
        ...e.at
      }, m = new iy(l(E), c());
      const G = performance.now();
      me = $ && !o(), me && !l(A).length && !l(pt) && ({
        ...e.at
      }, h() && ot()), $ && !o() ? m.press(G) : m.openClicked(G), nt(), V(), window.addEventListener("pointermove", ue, true), window.addEventListener("pointerdown", it, true), window.addEventListener("pointerup", tt, true), window.addEventListener("keydown", $t, true), window.addEventListener("keyup", qt, true);
      for (const Ae of [
        "mousedown",
        "mouseup",
        "click",
        "auxclick",
        "contextmenu"
      ]) window.addEventListener(Ae, Te, true);
      l(B) || (j = requestAnimationFrame(Vt));
    }
    function at() {
      if (Ve(), m = null, F(C, null), F(Q, 0), F(B, false), !(typeof window > "u")) {
        cancelAnimationFrame(j), window.removeEventListener("pointermove", ue, true), window.removeEventListener("pointerdown", it, true), window.removeEventListener("pointerup", tt, true), window.removeEventListener("keydown", $t, true), window.removeEventListener("keyup", qt, true);
        for (const $ of [
          "mousedown",
          "mouseup",
          "click",
          "auxclick",
          "contextmenu"
        ]) window.removeEventListener($, Te, true);
        qe.clear();
      }
    }
    Mt(() => (e.at, e.pie, o(), Br(() => {
      F(A, [], true), F(pt, null), Ge();
    }), () => Br(at))), il(() => {
      at(), lt();
    }), Mt(() => {
      if (!l(B) || !l(H) || !e.at) return;
      const $ = l(H), G = l(Ne) ?? e.at, Ae = requestAnimationFrame(() => {
        var _a3;
        if (!m) return;
        const De = [
          ...$.querySelectorAll(".group")
        ].map((je) => je.getBoundingClientRect());
        if (De.length) {
          const je = l(be) ? -1 / 0 : l(Oe), Ie = Math.round(Math.min(-je, ...De.map((ut) => ut.top - G.y))), mt = Math.round(Math.max(je, ...De.map((ut) => ut.bottom - G.y)));
          (Ie !== l(he).top || mt !== l(he).bottom) && F(he, {
            top: Ie,
            bottom: mt
          }, true);
        }
        if (De.length && !l(Ye).x && !l(Ye).y && !On && typeof innerWidth == "number") {
          const Ie = (_a3 = $.querySelector(".title")) == null ? void 0 : _a3.getBoundingClientRect(), ut = w() && (!!l(E).note || Object.values(l(E).items).some((Ht) => Ht == null ? void 0 : Ht.about)) ? [
            ...De,
            {
              left: G.x,
              right: G.x,
              top: G.y + l(he).bottom + l(ye),
              bottom: G.y + l(he).bottom + l(ye) + Fe
            }
          ] : [
            ...De
          ];
          Ie && ut.push({
            left: G.x - Ie.width / 2,
            right: G.x + Ie.width / 2,
            top: G.y + l(he).top - l(ye) - Ie.height,
            bottom: G.y + l(he).top - l(ye)
          });
          const Dt = Math.min(...ut.map((Ht) => Ht.left)), un = Math.max(...ut.map((Ht) => Ht.right)), _n = Math.min(...ut.map((Ht) => Ht.top)), Fn = Math.max(...ut.map((Ht) => Ht.bottom)), jt = Dt < 4 ? 4 - Dt : un > innerWidth - 4 ? innerWidth - 4 - un : 0, nn = _n < 4 ? 4 - _n : Fn > innerHeight - 4 ? innerHeight - 4 - Fn : 0;
          if (jt || nn) {
            const Ht = {
              x: Math.round(jt),
              y: Math.round(nn)
            };
            y() ? pn(Ht) : F(Ye, Ht, true);
            return;
          }
        }
        m.targets = [
          ...$.querySelectorAll("[data-target]")
        ].map((je) => {
          const Ie = je.getBoundingClientRect();
          return {
            id: je.dataset.target ?? "",
            x: Ie.left - G.x,
            y: Ie.top - G.y,
            w: Ie.width,
            h: Ie.height
          };
        });
      });
      return () => cancelAnimationFrame(Ae);
    });
    let On = false;
    function pn($) {
      On = true;
      const G = performance.now(), Ae = 180, De = (je) => {
        const Ie = Math.min(1, (je - G) / Ae), mt = 1 - (1 - Ie) ** 3;
        F(Ye, {
          x: Math.round($.x * mt),
          y: Math.round($.y * mt)
        }, true);
        const ut = l(Ne);
        m && ut && (me || Qe()) && F(Ct, {
          x: ut.x + m.x,
          y: ut.y + m.y
        }, true), Ie < 1 && m ? requestAnimationFrame(De) : On = false;
      };
      requestAnimationFrame(De);
    }
    const mn = ($, G) => {
      var _a3;
      return ((_a3 = $ == null ? void 0 : $.pull) == null ? void 0 : _a3.text) && l(C) === G && l(Q) ? $.pull.text(l(Q)) : $ == null ? void 0 : $.label;
    }, Xe = ne(() => {
      const $ = l(C) && l(C) !== fn ? Pn(l(E), l(C)) : void 0, G = ($ == null ? void 0 : $.pull) && l(E).shape.slices.find((je) => {
        var _a3;
        return je.id === ((_a3 = l(C)) == null ? void 0 : _a3.split(".")[0]);
      });
      if (!($ == null ? void 0 : $.pull) || !G) return [];
      const { step: Ae, most: De = 1 / 0 } = $.pull;
      return Array.from({
        length: Math.max(0, Math.min(De, Math.floor(l(Q)) + Math.ceil(120 / Ae), 400) - 1)
      }, (je, Ie) => {
        const mt = Y(G.direction, l(U) + (Ie + 1) * Ae), [ut, Dt] = [
          Y(G.direction + 90, 1).x,
          Y(G.direction + 90, 1).y
        ], un = (Ie + 2) % 10 && Ae < 10 ? 4 : 9;
        return {
          x1: mt.x - ut * un,
          y1: mt.y - Dt * un,
          x2: mt.x + ut * un,
          y2: mt.y + Dt * un,
          passed: Ie + 2 <= l(Q)
        };
      });
    }), cn = ne(() => {
      var _a3;
      const $ = l(C) && l(C) !== fn ? Pn(l(E), l(C)) : void 0, G = ((_a3 = $ == null ? void 0 : $.pull) == null ? void 0 : _a3.smooth) && l(E).shape.slices.find((Ae) => {
        var _a4;
        return Ae.id === ((_a4 = l(C)) == null ? void 0 : _a4.split(".")[0]);
      });
      return !($ == null ? void 0 : $.pull) || !G ? null : {
        a: Y(G.direction, l(te)),
        b: Y(G.direction, l(Q) <= 1 ? l(te) + (l(U) - l(te)) * l(Q) : l(U) + (l(Q) - 1) * $.pull.step)
      };
    });
    let gn = X(null), en = X(0);
    Mt(() => {
      l(vn), l(Ne), l(Ye);
      const $ = l(gn);
      if (!$ || typeof innerWidth != "number") return;
      const G = requestAnimationFrame(() => {
        const Ae = $.getBoundingClientRect(), De = 4, je = Ae.left - l(en), Ie = Ae.right - l(en);
        F(en, je < De ? De - je : Ie > innerWidth - De ? innerWidth - De - Ie : 0, true);
      });
      return () => cancelAnimationFrame(G);
    });
    const bn = ne(() => {
      var _a3;
      return l(C) && l(C) !== fn ? ((_a3 = Pn(l(E), l(C))) == null ? void 0 : _a3.about) ?? "" : "";
    }), vn = ne(() => l(bn) || (l(C) ? "" : l(E).note ?? ""));
    function Wn($) {
      var _a3;
      const G = Pn(l(E), $);
      !o() || !G || G.disabled || ((G.info || G.readout) && !G.submenu ? Se($) : (_a3 = e.onchoose) == null ? void 0 : _a3.call(e, $, G));
    }
    function nr($) {
      const G = {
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
      }[$.anchor], Ae = {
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
      }[$.justify], je = $.flow === "up" || $.flow === "down" ? {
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
        translate: `${G[0]} ${Ae[0]}`,
        origin: `${G[1]} ${Ae[1]}`,
        align: je
      };
    }
    const pr = ($) => ($ ?? "").replace(/\s*\n\s*/g, " "), Sn = ($) => $ ? $.submenu ? ", submenu" : $.info || $.readout ? ", information" : $.disabled ? ", unavailable" : $.radio || $.checked !== void 0 ? $.checked ? ", checked" : ", not checked" : "" : "";
    let ct = X("");
    function Se($) {
      var _a3;
      const G = Pn(l(E), $), Ae = [
        pr(G == null ? void 0 : G.label),
        G == null ? void 0 : G.about
      ].filter(Boolean).join(". ");
      F(ct, l(ct) === Ae ? `${Ae} ` : Ae, true), (_a3 = e.onread) == null ? void 0 : _a3.call(e, $, G);
    }
    var Wt = In(), sn = rt(Wt);
    {
      var tn = ($) => {
        const G = ne(() => l(Ne) ?? e.at);
        var Ae = yy();
        let De;
        var je = I(Ae), Ie = I(je), mt = I(Ie), ut = I(mt);
        Lt(ut, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var Dt = R(ut);
        Lt(Dt, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var un = R(Dt);
        Lt(un, "", {}, {
          "stop-color": "var(--pie-shadow)"
        }), M(mt), M(Ie);
        var _n = R(Ie);
        {
          var Fn = (Ue) => {
            var Pe = ly();
            ae(() => {
              de(Pe, "r", l(Re)), de(Pe, "fill", `url(#${ve})`);
            }), z(Ue, Pe);
          };
          Ee(_n, (Ue) => {
            l(be) || Ue(Fn);
          });
        }
        var jt = R(_n);
        {
          var nn = (Ue) => {
            var Pe = In(), ze = rt(Pe);
            st(ze, 17, () => l(E).shape.slices, (It) => It.id, (It, on) => {
              const Mr = ne(() => l(E).items[l(on).id]);
              var zn = cy();
              ae((Hn) => {
                var _a3;
                de(zn, "d", Hn), de(zn, "data-slot", l(on).id), bt(zn, 0, Cr([
                  "hit",
                  {
                    off: !l(Mr) || l(on).enabled === false || ((_a3 = l(Mr)) == null ? void 0 : _a3.disabled)
                  }
                ]), "svelte-aa7qmt");
              }, [
                () => Mc(l(E).shape, l(on), l(re))
              ]), le("click", zn, () => Wn(l(on).id)), z(It, zn);
            }), z(Ue, Pe);
          };
          Ee(jt, (Ue) => {
            o() && !l(be) && Ue(nn);
          });
        }
        var Ht = R(jt);
        {
          var g = (Ue) => {
            var Pe = uy();
            ae((ze) => de(Pe, "d", ze), [
              () => Mc(l(E).shape, l(se), l(Oe))
            ]), z(Ue, Pe);
          };
          Ee(Ht, (Ue) => {
            l(se) && !l(be) && Ue(g);
          });
        }
        var Gt = R(Ht);
        st(Gt, 17, () => l(be) ? [] : l(W), Is, (Ue, Pe) => {
          const ze = ne(() => Y(l(Pe), l(te))), It = ne(() => Y(l(Pe), l(Oe)));
          var on = dy();
          ae(() => {
            de(on, "x1", l(ze).x), de(on, "y1", l(ze).y), de(on, "x2", l(It).x), de(on, "y2", l(It).y);
          }), z(Ue, on);
        });
        var Pr = R(Gt);
        st(Pr, 17, () => l(Xe), Is, (Ue, Pe) => {
          var ze = fy();
          ae(() => {
            de(ze, "x1", l(Pe).x1), de(ze, "y1", l(Pe).y1), de(ze, "x2", l(Pe).x2), de(ze, "y2", l(Pe).y2), bt(ze, 0, Cr([
              "notch",
              {
                passed: l(Pe).passed
              }
            ]), "svelte-aa7qmt");
          }), z(Ue, ze);
        });
        var qr = R(Pr);
        {
          var Tn = (Ue) => {
            var Pe = hy();
            ae(() => {
              de(Pe, "x1", l(cn).a.x), de(Pe, "y1", l(cn).a.y), de(Pe, "x2", l(cn).b.x), de(Pe, "y2", l(cn).b.y);
            }), z(Ue, Pe);
          };
          Ee(qr, (Ue) => {
            l(cn) && Ue(Tn);
          });
        }
        var mr = R(qr), L = R(mr);
        {
          var oe = (Ue) => {
            var Pe = py(), ze = rt(Pe), It = R(ze);
            ae(() => {
              de(ze, "cx", l(Ct).x - l(G).x), de(ze, "cy", l(Ct).y - l(G).y), de(It, "cx", l(Ct).x - l(G).x), de(It, "cy", l(Ct).y - l(G).y);
            }), z(Ue, Pe);
          };
          Ee(L, (Ue) => {
            l(Ct) && Ue(oe);
          });
        }
        M(je);
        var Le = R(je, 2);
        st(Le, 17, () => l(E).shape.slices, (Ue) => Ue.id, (Ue, Pe) => {
          const ze = ne(() => l(E).items[l(Pe).id]);
          var It = In(), on = rt(It);
          {
            var Mr = (zn) => {
              const Hn = ne(() => {
                var _a3;
                return Qv(l(Pe).direction, l(ce), (_a3 = l(E).labels) == null ? void 0 : _a3.rotate, {
                  ..._(),
                  ...l(E).labels,
                  ...l(ze).layout
                });
              }), jr = ne(() => nr(l(Hn)));
              var gr = my();
              let ls;
              var cs = I(gr);
              {
                var ko = (er) => {
                  t(er, () => l(ze), () => l(Pe).id, () => false);
                };
                Ee(cs, (er) => {
                  l(ze).label && er(ko);
                });
              }
              var xo = R(cs, 2);
              st(xo, 17, () => l(ze).list ?? [], Is, (er, Gr, us) => {
                t(er, () => l(Gr), () => `${l(Pe).id}.${us}`, () => true);
              }), M(gr), ae(() => {
                bt(gr, 1, Cr([
                  "group",
                  `flow-${l(Hn).flow}`
                ]), "svelte-aa7qmt"), ls = Lt(gr, "", ls, {
                  left: `${l(Hn).x ?? ""}px`,
                  top: `${l(Hn).y ?? ""}px`,
                  translate: l(jr).translate,
                  "transform-origin": l(jr).origin,
                  "align-items": l(be) ? "stretch" : l(jr).align,
                  transform: l(Hn).rotate ? `rotate(${l(Hn).rotate}deg)` : void 0
                });
              }), z(zn, gr);
            };
            Ee(on, (zn) => {
              var _a3;
              l(ze) && (l(ze).label || ((_a3 = l(ze).list) == null ? void 0 : _a3.length)) && zn(Mr);
            });
          }
          z(Ue, It);
        });
        var Je = R(Le, 2);
        {
          var gt = (Ue) => {
            var Pe = gy();
            let ze;
            var It = I(Pe, true);
            M(Pe), ae(() => {
              ze = Lt(Pe, "", ze, {
                "--t": `${l(he).top - l(ye)}px`
              }), ie(It, l(E).label);
            }), z(Ue, Pe);
          };
          Ee(Je, (Ue) => {
            b() && l(E).label && Ue(gt);
          });
        }
        var Ce = R(Je, 2);
        {
          var yn = (Ue) => {
            var Pe = vy();
            let ze;
            var It = I(Pe, true);
            M(Pe), hn(Pe, (on) => F(gn, on), () => l(gn)), ae(() => {
              bt(Pe, 1, Cr([
                "about",
                {
                  note: !l(bn)
                }
              ]), "svelte-aa7qmt"), ze = Lt(Pe, "", ze, {
                "--d": `${l(he).bottom + l(ye)}px`,
                "--dw": "416px",
                "--dh": "96px",
                "--ds": `${l(en) ?? ""}px`
              }), ie(It, l(vn));
            }), z(Ue, Pe);
          };
          Ee(Ce, (Ue) => {
            w() && l(vn) && Ue(yn);
          });
        }
        var Ze = R(Ce, 2), Yt = I(Ze, true);
        M(Ze);
        var dt = R(Ze, 2), dn = I(dt, true);
        M(dt), M(Ae), hn(Ae, (Ue) => F(H, Ue), () => l(H)), ae((Ue, Pe) => {
          bt(Ae, 1, Cr([
            "pie",
            {
              pinned: o(),
              linear: l(be)
            }
          ]), "svelte-aa7qmt"), De = Lt(Ae, Ue, De, {
            left: `${l(G).x ?? ""}px`,
            top: `${l(G).y ?? ""}px`
          }), de(Ae, "aria-label", l(E).label ?? "Pie menu"), de(mt, "id", ve), de(mt, "r", l(Re)), de(ut, "stop-opacity", l(pe)), de(Dt, "offset", l(ke) / l(Re)), de(Dt, "stop-opacity", l(pe)), de(mr, "r", l(be) ? 0 : l(te)), bt(mr, 0, Cr([
            "center",
            {
              current: l(C) === fn,
              target: l(E).shape.center.target
            }
          ]), "svelte-aa7qmt"), ie(Yt, Pe), ie(dn, l(ct));
        }, [
          () => Ic({
            ...e.colors,
            ...l(E).colors
          }),
          () => l(C) === fn ? "Centre" : l(C) ? `${pr(mn(Pn(l(E), l(C)), l(C)))}${Sn(Pn(l(E), l(C)))}${l(bn) ? `. ${l(bn)}` : ""}` : ""
        ]), z($, Ae);
      };
      Ee(sn, ($) => {
        e.at && l(B) && $(tn);
      });
    }
    z(n, Wt), _t();
  }
  Qt([
    "click"
  ]);
  var wy = Zn('<rect height="1"></rect>'), by = Zn('<svg class="svg-pointer svelte-psqoir" data-part="pointer" aria-hidden="true" shape-rendering="crispEdges"></svg>');
  function Sy(n, e) {
    St(e, true);
    let t = yt(e, "hotX", 3, 0), r = yt(e, "hotY", 3, 0), i = yt(e, "at", 19, () => ({
      x: 0,
      y: 0
    })), o = yt(e, "scale", 3, 1), c = yt(e, "dark", 3, "#000"), d = yt(e, "light", 3, "#fff"), h = X(Ft(i().x)), f = X(Ft(i().y));
    const b = ne(() => {
      const m = [];
      return e.rows.forEach((S, A) => {
        let E = 0;
        for (; E < S.length; ) {
          const N = S[E];
          if (N !== "X" && N !== ".") {
            E++;
            continue;
          }
          let T = E;
          for (; T < S.length && S[T] === N; ) T++;
          m.push({
            x: E,
            y: A,
            w: T - E,
            dark: N === "X"
          }), E = T;
        }
      }), m;
    }), w = ne(() => Math.max(...e.rows.map((m) => m.length)));
    function y(m) {
      F(h, m.clientX, true), F(f, m.clientY, true);
    }
    var k = by();
    Kn("pointermove", pi, y), Kn("pointerdown", pi, y);
    let _;
    st(k, 21, () => l(b), Is, (m, S) => {
      var A = wy();
      ae(() => {
        de(A, "x", l(S).x), de(A, "y", l(S).y), de(A, "width", l(S).w), de(A, "fill", l(S).dark ? c() : d());
      }), z(m, A);
    }), M(k), ae(() => {
      de(k, "width", l(w) * o()), de(k, "height", e.rows.length * o()), de(k, "viewBox", `0 0 ${l(w) ?? ""} ${e.rows.length ?? ""}`), _ = Lt(k, "", _, {
        left: `${l(h) - t() * o()}px`,
        top: `${l(f) - r() * o()}px`
      });
    }), z(n, k), _t();
  }
  function yr(n) {
    const e = Qi[n];
    return {
      label: e.label,
      about: e.disabled ? `${e.label}: not yet` : `${e.label}, ${cl(e)}`,
      action: n,
      ...e.disabled ? {
        disabled: true
      } : {}
    };
  }
  const ra = (n) => ((90 - n) % 360 + 360) % 360;
  function _y() {
    const n = Wi({
      count: 6,
      first: ra(270),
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
    ].map(yr)), e = Wi({
      count: 6,
      first: ra(270),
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
    ].map(yr));
    return Wi({
      count: 8,
      first: ra(0),
      clockwise: false,
      label: "Tools",
      note: "Point at a tool, let go"
    }, [
      yr("road"),
      yr("bulldoze"),
      {
        label: "Zone",
        about: "Zones, police, fire, query",
        submenu: n
      },
      yr("wire"),
      yr("rail"),
      yr("chalk"),
      {
        label: "Build",
        about: "Power, ports, stadium, park",
        submenu: e
      },
      yr("eraser")
    ]);
  }
  const Ju = [
    "road",
    "police",
    "fire"
  ], ky = {
    road: 0,
    police: 1,
    fire: 2
  }, xy = {
    road: "Transportation",
    police: "Police",
    fire: "Fire"
  };
  let Wr = null, fr = X(false), es = X(0);
  function ts() {
    var _a3;
    return ((_a3 = q.attachedSimulator) == null ? void 0 : _a3.micropolis) ?? null;
  }
  function Ty() {
    q.budgetRevision, q.totalFunds, q.cityTax;
    const n = ts(), e = (h) => {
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
      previous: c - (l(fr) ? d : 0),
      current: c,
      auto: (n == null ? void 0 : n.autoBudget) ?? true,
      waiting: l(fr)
    };
  }
  function Zu(n) {
    ts() && (q.poke.setCityTax(Math.max(0, Math.min(20, Math.round(n)))), Pt(es));
  }
  function Qu(n, e) {
    const t = ts();
    t && (t.setFundingPercent(ky[n], Math.max(0, Math.min(1, e))), Pt(es));
  }
  function Ey(n) {
    ts() && (q.poke.setAutoBudget(n), Pt(es));
  }
  function Ay() {
    const n = q.attachedSimulator;
    n && Wr && !Wr.wasPaused && n.setPaused(false), q.syncFromEngine();
  }
  function ed() {
    l(fr) && (F(fr, false), q.clearBudgetModalRequest(), Ay(), Wr = null, Pt(es));
  }
  function Py() {
    if (!(!l(fr) || !Wr)) {
      Zu(Wr.tax);
      for (const n of Ju) Qu(n, Wr.percents[n]);
      ed();
    }
  }
  function My() {
    const n = ts(), e = q.attachedSimulator;
    !n || !e || (l(fr) || (Wr = {
      tax: n.cityTax,
      percents: {
        road: n.roadPercent,
        police: n.policePercent,
        fire: n.firePercent
      },
      wasPaused: e.paused
    }), F(fr, true), queueMicrotask(() => {
      l(fr) && (e.setPaused(true), q.syncFromEngine());
    }), Pt(es));
  }
  function Cy() {
    return q.registerBudgetWait(My), () => q.registerBudgetWait(null);
  }
  function Ry() {
    return l(fr);
  }
  const Iy = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  }), td = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  }), _r = (n) => (n < 0 ? "-$" : "$") + Iy.format(Math.abs(n)), Hi = (n) => td.format(n), Oc = (n) => (n > 0 ? "+" : "") + td.format(n), Oy = [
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
  ], wl = (n, e) => `${Oy[n] ?? ""} ${e}`;
  var Ly = Z('<p class="waiting svelte-16u5g1o" role="status">The year is waiting for its budget.</p>'), Fy = Z('<div class="service indent svelte-16u5g1o"><label class="slider svelte-16u5g1o"><span class="name svelte-16u5g1o"> </span> <input type="range" min="0" max="100" step="1" class="svelte-16u5g1o"/> <span class="num svelte-16u5g1o"> </span></label> <div class="detail svelte-16u5g1o"> </div></div>'), Ny = Z('<button type="button" class="svelte-16u5g1o">Cancel</button>'), Dy = Z('<div data-panel-body="budget"><!> <section class="group"><h3 class="group-title">Taxes</h3> <label class="slider indent svelte-16u5g1o"><span class="name svelte-16u5g1o">Tax rate:</span> <input type="range" min="0" max="20" step="1" class="svelte-16u5g1o"/> <span class="num svelte-16u5g1o"> </span></label></section> <section class="group"><h3 class="group-title">Funding</h3> <!></section> <section class="group"><h3 class="group-title">This year</h3> <dl class="rows"><dt>Taxes collected</dt> <dd> </dd> <dt>Cash flow</dt> <dd> </dd> <dt>Previous funds</dt> <dd> </dd> <dt>Current funds</dt> <dd> </dd></dl></section> <div class="controls svelte-16u5g1o"><label class="check svelte-16u5g1o"><input type="checkbox"/> Auto-budget</label> <label class="check svelte-16u5g1o"><input type="checkbox"/> Pause</label></div> <div class="actions svelte-16u5g1o"><!> <button type="button" class="continue svelte-16u5g1o"> </button></div></div>');
  function Uy(n, e) {
    St(e, true);
    const t = ne(Ty), r = ne(() => q.simPaused), i = () => void Bt.dispatch("sim.toggle-pause", {
      source: "panel"
    });
    function o() {
      l(t).waiting && ed(), q.simPaused && i();
    }
    var c = Dy(), d = I(c);
    {
      var h = (he) => {
        var Y = Ly();
        z(he, Y);
      };
      Ee(d, (he) => {
        l(t).waiting && he(h);
      });
    }
    var f = R(d, 2), b = R(I(f), 2), w = R(I(b), 2);
    rn(w);
    var y = R(w, 2), k = I(y);
    M(y), M(b), M(f);
    var _ = R(f, 2), m = R(I(_), 2);
    st(m, 16, () => Ju, (he) => he, (he, Y) => {
      const W = ne(() => l(t)[Y]);
      var se = Fy(), ve = I(se), Me = I(ve), $e = I(Me);
      M(Me);
      var we = R(Me, 2);
      rn(we);
      var Ve = R(we, 2), nt = I(Ve);
      M(Ve), M(ve);
      var kt = R(ve, 2), pt = I(kt);
      M(kt), M(se), ae((Ke, Ye, Ne, Ct) => {
        ie($e, `${xy[Y] ?? ""}:`), zr(we, Ke), ie(nt, `${Ye ?? ""}%`), ie(pt, `${Ne ?? ""} of ${Ct ?? ""} requested`);
      }, [
        () => Math.round(l(W).percent * 100),
        () => Math.round(l(W).percent * 100),
        () => _r(l(W).granted),
        () => _r(l(W).requested)
      ]), le("input", we, (Ke) => Qu(Y, Number(Ke.currentTarget.value) / 100)), z(he, se);
    }), M(_);
    var S = R(_, 2), A = R(I(S), 2), E = R(I(A), 2), N = I(E, true);
    M(E);
    var T = R(E, 4);
    let C;
    var B = I(T, true);
    M(T);
    var Q = R(T, 4), U = I(Q, true);
    M(Q);
    var j = R(Q, 4), H = I(j, true);
    M(j), M(A), M(S);
    var ce = R(S, 2), re = I(ce), te = I(re);
    rn(te), Cn(), M(re);
    var Oe = R(re, 2), ke = I(Oe);
    rn(ke), Cn(), M(Oe), M(ce);
    var Re = R(ce, 2), pe = I(Re);
    {
      var ye = (he) => {
        var Y = Ny();
        le("click", Y, function(...W) {
          Py == null ? void 0 : Py.apply(this, W);
        }), z(he, Y);
      };
      Ee(pe, (he) => {
        l(t).waiting && he(ye);
      });
    }
    var be = R(pe, 2), Fe = I(be, true);
    M(be), M(Re), M(c), ae((he, Y, W, se) => {
      zr(w, l(t).tax), ie(k, `${l(t).tax ?? ""}%`), ie(N, he), C = bt(T, 1, "", null, C, {
        negative: l(t).cashFlow < 0,
        positive: l(t).cashFlow > 0
      }), ie(B, Y), ie(U, W), ie(H, se), Ln(te, l(t).auto), Ln(ke, l(r)), be.disabled = !l(r) && !l(t).waiting, ie(Fe, l(t).waiting ? "Accept and continue" : "Continue");
    }, [
      () => _r(l(t).collected),
      () => _r(l(t).cashFlow),
      () => _r(l(t).previous),
      () => _r(l(t).current)
    ]), le("input", w, (he) => Zu(Number(he.currentTarget.value))), le("change", te, (he) => Ey(he.currentTarget.checked)), le("change", ke, i), le("click", be, o), z(n, c), _t();
  }
  Qt([
    "input",
    "change",
    "click"
  ]);
  const ci = "/tmp/micropolis-scratch.cty";
  function nd(n) {
    const e = n.FS;
    if (!e) throw new Error("the engine was built without its file system exported (makefile EXPORTED_RUNTIME_METHODS)");
    try {
      e.mkdir("/tmp");
    } catch {
    }
    return e;
  }
  function Ns(n, e) {
    const t = nd(n);
    if (!e.saveFile(ci)) throw new Error("the engine could not save the city");
    const r = t.readFile(ci).slice();
    return t.unlink(ci), r;
  }
  function za(n, e, t) {
    const r = nd(n);
    r.writeFile(ci, t);
    const i = e.loadCity(ci);
    return r.unlink(ci), i;
  }
  const By = "micropolis", to = "cities";
  function $y() {
    return new Promise((n, e) => {
      const t = indexedDB.open(By, 1);
      t.onupgradeneeded = () => {
        t.result.objectStoreNames.contains(to) || t.result.createObjectStore(to, {
          keyPath: "id"
        });
      }, t.onsuccess = () => n(t.result), t.onerror = () => e(t.error);
    });
  }
  async function ho(n, e) {
    const t = await $y();
    try {
      return await new Promise((r, i) => {
        const o = e(t.transaction(to, n).objectStore(to));
        o.onsuccess = () => r(o.result), o.onerror = () => i(o.error);
      });
    } finally {
      t.close();
    }
  }
  async function Wy() {
    return (await ho("readonly", (e) => e.getAll())).map(({ bytes: e, game: t, ...r }) => r).sort((e, t) => t.savedAt - e.savedAt);
  }
  async function zy(n) {
    const e = {
      ...n,
      id: n.id ?? crypto.randomUUID(),
      savedAt: Date.now()
    };
    await ho("readwrite", (o) => o.put(e));
    const { bytes: t, game: r, ...i } = e;
    return i;
  }
  async function ia(n) {
    return ho("readonly", (e) => e.get(n));
  }
  async function Hy(n) {
    await ho("readwrite", (e) => e.delete(n));
  }
  function xs(n, e) {
    const t = URL.createObjectURL(new Blob([
      n
    ], {
      type: "application/octet-stream"
    })), r = document.createElement("a");
    r.href = t, r.download = e, r.click(), setTimeout(() => URL.revokeObjectURL(t), 1e3);
  }
  const Vy = (n) => `${n.trim().replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "city"}.cty`, bl = Symbol.for("yaml.alias"), Ha = Symbol.for("yaml.document"), Er = Symbol.for("yaml.map"), rd = Symbol.for("yaml.pair"), tr = Symbol.for("yaml.scalar"), bi = Symbol.for("yaml.seq"), $n = Symbol.for("yaml.node.type"), Si = (n) => !!n && typeof n == "object" && n[$n] === bl, ns = (n) => !!n && typeof n == "object" && n[$n] === Ha, rs = (n) => !!n && typeof n == "object" && n[$n] === Er, Zt = (n) => !!n && typeof n == "object" && n[$n] === rd, Nt = (n) => !!n && typeof n == "object" && n[$n] === tr, is = (n) => !!n && typeof n == "object" && n[$n] === bi;
  function Kt(n) {
    if (n && typeof n == "object") switch (n[$n]) {
      case Er:
      case bi:
        return true;
    }
    return false;
  }
  function Jt(n) {
    if (n && typeof n == "object") switch (n[$n]) {
      case bl:
      case Er:
      case tr:
      case bi:
        return true;
    }
    return false;
  }
  const id = (n) => (Nt(n) || Kt(n)) && !!n.anchor, Lr = Symbol("break visit"), Yy = Symbol("skip children"), Vi = Symbol("remove node");
  function _i(n, e) {
    const t = qy(e);
    ns(n) ? ri(null, n.contents, t, Object.freeze([
      n
    ])) === Vi && (n.contents = null) : ri(null, n, t, Object.freeze([]));
  }
  _i.BREAK = Lr;
  _i.SKIP = Yy;
  _i.REMOVE = Vi;
  function ri(n, e, t, r) {
    const i = jy(n, e, t, r);
    if (Jt(i) || Zt(i)) return Gy(n, r, i), ri(n, i, t, r);
    if (typeof i != "symbol") {
      if (Kt(e)) {
        r = Object.freeze(r.concat(e));
        for (let o = 0; o < e.items.length; ++o) {
          const c = ri(o, e.items[o], t, r);
          if (typeof c == "number") o = c - 1;
          else {
            if (c === Lr) return Lr;
            c === Vi && (e.items.splice(o, 1), o -= 1);
          }
        }
      } else if (Zt(e)) {
        r = Object.freeze(r.concat(e));
        const o = ri("key", e.key, t, r);
        if (o === Lr) return Lr;
        o === Vi && (e.key = null);
        const c = ri("value", e.value, t, r);
        if (c === Lr) return Lr;
        c === Vi && (e.value = null);
      }
    }
    return i;
  }
  function qy(n) {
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
  function jy(n, e, t, r) {
    var _a3, _b2, _c2, _d2, _e;
    if (typeof t == "function") return t(n, e, r);
    if (rs(e)) return (_a3 = t.Map) == null ? void 0 : _a3.call(t, n, e, r);
    if (is(e)) return (_b2 = t.Seq) == null ? void 0 : _b2.call(t, n, e, r);
    if (Zt(e)) return (_c2 = t.Pair) == null ? void 0 : _c2.call(t, n, e, r);
    if (Nt(e)) return (_d2 = t.Scalar) == null ? void 0 : _d2.call(t, n, e, r);
    if (Si(e)) return (_e = t.Alias) == null ? void 0 : _e.call(t, n, e, r);
  }
  function Gy(n, e, t) {
    const r = e[e.length - 1];
    if (Kt(r)) r.items[n] = t;
    else if (Zt(r)) n === "key" ? r.key = t : r.value = t;
    else if (ns(r)) r.contents = t;
    else {
      const i = Si(r) ? "alias" : "scalar";
      throw new Error(`Cannot replace node with ${i} parent`);
    }
  }
  const Xy = {
    "!": "%21",
    ",": "%2C",
    "[": "%5B",
    "]": "%5D",
    "{": "%7B",
    "}": "%7D"
  }, Ky = (n) => n.replace(/[!,[\]{}]/g, (e) => Xy[e]);
  class kn {
    constructor(e, t) {
      this.docStart = null, this.docEnd = false, this.yaml = Object.assign({}, kn.defaultYaml, e), this.tags = Object.assign({}, kn.defaultTags, t);
    }
    clone() {
      const e = new kn(this.yaml, this.tags);
      return e.docStart = this.docStart, e;
    }
    atDocument() {
      const e = new kn(this.yaml, this.tags);
      switch (this.yaml.version) {
        case "1.1":
          this.atNextDocument = true;
          break;
        case "1.2":
          this.atNextDocument = false, this.yaml = {
            explicit: kn.defaultYaml.explicit,
            version: "1.2"
          }, this.tags = Object.assign({}, kn.defaultTags);
          break;
      }
      return e;
    }
    add(e, t) {
      this.atNextDocument && (this.yaml = {
        explicit: kn.defaultYaml.explicit,
        version: "1.1"
      }, this.tags = Object.assign({}, kn.defaultTags), this.atNextDocument = false);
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
      for (const [t, r] of Object.entries(this.tags)) if (e.startsWith(r)) return t + Ky(e.substring(r.length));
      return e[0] === "!" ? e : `!<${e}>`;
    }
    toString(e) {
      const t = this.yaml.explicit ? [
        `%YAML ${this.yaml.version || "1.2"}`
      ] : [], r = Object.entries(this.tags);
      let i;
      if (e && r.length > 0 && Jt(e.contents)) {
        const o = {};
        _i(e.contents, (c, d) => {
          Jt(d) && d.tag && (o[d.tag] = true);
        }), i = Object.keys(o);
      } else i = [];
      for (const [o, c] of r) o === "!!" && c === "tag:yaml.org,2002:" || (!e || i.some((d) => d.startsWith(c))) && t.push(`%TAG ${o} ${c}`);
      return t.join(`
`);
    }
  }
  kn.defaultYaml = {
    explicit: false,
    version: "1.2"
  };
  kn.defaultTags = {
    "!!": "tag:yaml.org,2002:"
  };
  function sd(n) {
    if (/[\x00-\x19\s,[\]{}]/.test(n)) {
      const t = `Anchor must not contain whitespace or control characters: ${JSON.stringify(n)}`;
      throw new Error(t);
    }
    return true;
  }
  function od(n) {
    const e = /* @__PURE__ */ new Set();
    return _i(n, {
      Value(t, r) {
        r.anchor && e.add(r.anchor);
      }
    }), e;
  }
  function ad(n, e) {
    for (let t = 1; ; ++t) {
      const r = `${n}${t}`;
      if (!e.has(r)) return r;
    }
  }
  function Jy(n, e) {
    const t = [], r = /* @__PURE__ */ new Map();
    let i = null;
    return {
      onAnchor: (o) => {
        t.push(o), i ?? (i = od(n));
        const c = ad(e, i);
        return i.add(c), c;
      },
      setAnchors: () => {
        for (const o of t) {
          const c = r.get(o);
          if (typeof c == "object" && c.anchor && (Nt(c.node) || Kt(c.node))) c.node.anchor = c.anchor;
          else {
            const d = new Error("Failed to resolve repeated object (this should not happen)");
            throw d.source = o, d;
          }
        }
      },
      sourceObjects: r
    };
  }
  function ii(n, e, t, r) {
    if (r && typeof r == "object") if (Array.isArray(r)) for (let i = 0, o = r.length; i < o; ++i) {
      const c = r[i], d = ii(n, r, String(i), c);
      d === void 0 ? delete r[i] : d !== c && (r[i] = d);
    }
    else if (r instanceof Map) for (const i of Array.from(r.keys())) {
      const o = r.get(i), c = ii(n, r, i, o);
      c === void 0 ? r.delete(i) : c !== o && r.set(i, c);
    }
    else if (r instanceof Set) for (const i of Array.from(r)) {
      const o = ii(n, r, i, i);
      o === void 0 ? r.delete(i) : o !== i && (r.delete(i), r.add(o));
    }
    else for (const [i, o] of Object.entries(r)) {
      const c = ii(n, r, i, o);
      c === void 0 ? delete r[i] : c !== o && (r[i] = c);
    }
    return n.call(e, t, r);
  }
  function Bn(n, e, t) {
    if (Array.isArray(n)) return n.map((r, i) => Bn(r, String(i), t));
    if (n && typeof n.toJSON == "function") {
      if (!t || !id(n)) return n.toJSON(e, t);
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
  class Sl {
    constructor(e) {
      Object.defineProperty(this, $n, {
        value: e
      });
    }
    clone() {
      const e = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
      return this.range && (e.range = this.range.slice()), e;
    }
    toJS(e, { mapAsMap: t, maxAliasCount: r, onAnchor: i, reviver: o } = {}) {
      if (!ns(e)) throw new TypeError("A document argument is required");
      const c = {
        anchors: /* @__PURE__ */ new Map(),
        doc: e,
        keep: true,
        mapAsMap: t === true,
        mapKeyWarned: false,
        maxAliasCount: typeof r == "number" ? r : 100
      }, d = Bn(this, "", c);
      if (typeof i == "function") for (const { count: h, res: f } of c.anchors.values()) i(f, h);
      return typeof o == "function" ? ii(o, {
        "": d
      }, "", d) : d;
    }
  }
  class _l extends Sl {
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
      (t == null ? void 0 : t.aliasResolveCache) ? r = t.aliasResolveCache : (r = [], _i(e, {
        Node: (o, c) => {
          (Si(c) || id(c)) && r.push(c);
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
      if (d || (Bn(c, null, t), d = r.get(c)), (d == null ? void 0 : d.res) === void 0) {
        const h = "This should not happen: Alias anchor was not resolved?";
        throw new ReferenceError(h);
      }
      if (o >= 0 && (d.count += 1, d.aliasCount === 0 && (d.aliasCount = Ds(i, c, r)), d.count * d.aliasCount > o)) {
        const h = "Excessive alias count indicates a resource exhaustion attack";
        throw new ReferenceError(h);
      }
      return d.res;
    }
    toString(e, t, r) {
      const i = `*${this.source}`;
      if (e) {
        if (sd(this.source), e.options.verifyAliasOrder && !e.anchors.has(this.source)) {
          const o = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
          throw new Error(o);
        }
        if (e.implicitKey) return `${i} `;
      }
      return i;
    }
  }
  function Ds(n, e, t) {
    if (Si(e)) {
      const r = e.resolve(n), i = t && r && t.get(r);
      return i ? i.count * i.aliasCount : 0;
    } else if (Kt(e)) {
      let r = 0;
      for (const i of e.items) {
        const o = Ds(n, i, t);
        o > r && (r = o);
      }
      return r;
    } else if (Zt(e)) {
      const r = Ds(n, e.key, t), i = Ds(n, e.value, t);
      return Math.max(r, i);
    }
    return 1;
  }
  const ld = (n) => !n || typeof n != "function" && typeof n != "object";
  class He extends Sl {
    constructor(e) {
      super(tr), this.value = e;
    }
    toJSON(e, t) {
      return (t == null ? void 0 : t.keep) ? this.value : Bn(this.value, e, t);
    }
    toString() {
      return String(this.value);
    }
  }
  He.BLOCK_FOLDED = "BLOCK_FOLDED";
  He.BLOCK_LITERAL = "BLOCK_LITERAL";
  He.PLAIN = "PLAIN";
  He.QUOTE_DOUBLE = "QUOTE_DOUBLE";
  He.QUOTE_SINGLE = "QUOTE_SINGLE";
  const Zy = "tag:yaml.org,2002:";
  function Qy(n, e, t) {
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
  function Xi(n, e, t) {
    var _a3, _b2, _c2;
    if (ns(n) && (n = n.contents), Jt(n)) return n;
    if (Zt(n)) {
      const w = (_b2 = (_a3 = t.schema[Er]).createNode) == null ? void 0 : _b2.call(_a3, t.schema, null, t);
      return w.items.push(n), w;
    }
    (n instanceof String || n instanceof Number || n instanceof Boolean || typeof BigInt < "u" && n instanceof BigInt) && (n = n.valueOf());
    const { aliasDuplicateObjects: r, onAnchor: i, onTagObj: o, schema: c, sourceObjects: d } = t;
    let h;
    if (r && n && typeof n == "object") {
      if (h = d.get(n), h) return h.anchor ?? (h.anchor = i(n)), new _l(h.anchor);
      h = {
        anchor: null,
        node: null
      }, d.set(n, h);
    }
    (e == null ? void 0 : e.startsWith("!!")) && (e = Zy + e.slice(2));
    let f = Qy(n, e, c.tags);
    if (!f) {
      if (n && typeof n.toJSON == "function" && (n = n.toJSON()), !n || typeof n != "object") {
        const w = new He(n);
        return h && (h.node = w), w;
      }
      f = n instanceof Map ? c[Er] : Symbol.iterator in Object(n) ? c[bi] : c[Er];
    }
    o && (o(f), delete t.onTagObj);
    const b = (f == null ? void 0 : f.createNode) ? f.createNode(t.schema, n, t) : typeof ((_c2 = f == null ? void 0 : f.nodeClass) == null ? void 0 : _c2.from) == "function" ? f.nodeClass.from(t.schema, n, t) : new He(n);
    return e ? b.tag = e : f.default || (b.tag = f.tag), h && (h.node = b), b;
  }
  function no(n, e, t) {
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
    return Xi(r, void 0, {
      aliasDuplicateObjects: false,
      keepUndefined: false,
      onAnchor: () => {
        throw new Error("This should not happen, please report a bug.");
      },
      schema: n,
      sourceObjects: /* @__PURE__ */ new Map()
    });
  }
  const Fi = (n) => n == null || typeof n == "object" && !!n[Symbol.iterator]().next().done;
  class cd extends Sl {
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
      if (Fi(e)) this.add(t);
      else {
        const [r, ...i] = e, o = this.get(r, true);
        if (Kt(o)) o.addIn(i, t);
        else if (o === void 0 && this.schema) this.set(r, no(this.schema, i, t));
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
      return i.length === 0 ? !t && Nt(o) ? o.value : o : Kt(o) ? o.getIn(i, t) : void 0;
    }
    hasAllNullValues(e) {
      return this.items.every((t) => {
        if (!Zt(t)) return false;
        const r = t.value;
        return r == null || e && Nt(r) && r.value == null && !r.commentBefore && !r.comment && !r.tag;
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
        else if (o === void 0 && this.schema) this.set(r, no(this.schema, i, t));
        else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${i}`);
      }
    }
  }
  const e0 = (n) => n.replace(/^(?!$)(?: $)?/gm, "#");
  function ar(n, e) {
    return /^\n+$/.test(n) ? n.substring(1) : e ? n.replace(/^(?! *$)/gm, e) : n;
  }
  const Dr = (n, e, t) => n.endsWith(`
`) ? ar(t, e) : t.includes(`
`) ? `
` + ar(t, e) : (n.endsWith(" ") ? "" : " ") + t, ud = "flow", Va = "block", Us = "quoted";
  function po(n, e, t = "flow", { indentAtStart: r, lineWidth: i = 80, minContentWidth: o = 20, onFold: c, onOverflow: d } = {}) {
    if (!i || i < 0) return n;
    i < o && (o = 0);
    const h = Math.max(1 + o, 1 + i - e.length);
    if (n.length <= h) return n;
    const f = [], b = {};
    let w = i - e.length;
    typeof r == "number" && (r > i - Math.max(2, o) ? f.push(0) : w = i - r);
    let y, k, _ = false, m = -1, S = -1, A = -1;
    t === Va && (m = Lc(n, m, e.length), m !== -1 && (w = m + h));
    for (let N; N = n[m += 1]; ) {
      if (t === Us && N === "\\") {
        switch (S = m, n[m + 1]) {
          case "x":
            m += 3;
            break;
          case "u":
            m += 5;
            break;
          case "U":
            m += 9;
            break;
          default:
            m += 1;
        }
        A = m;
      }
      if (N === `
`) t === Va && (m = Lc(n, m, e.length)), w = m + e.length + h, y = void 0;
      else {
        if (N === " " && k && k !== " " && k !== `
` && k !== "	") {
          const T = n[m + 1];
          T && T !== " " && T !== `
` && T !== "	" && (y = m);
        }
        if (m >= w) if (y) f.push(y), w = y + h, y = void 0;
        else if (t === Us) {
          for (; k === " " || k === "	"; ) k = N, N = n[m += 1], _ = true;
          const T = m > A + 1 ? m - 2 : S - 1;
          if (b[T]) return n;
          f.push(T), b[T] = true, w = T + h, y = void 0;
        } else _ = true;
      }
      k = N;
    }
    if (_ && d && d(), f.length === 0) return n;
    c && c();
    let E = n.slice(0, f[0]);
    for (let N = 0; N < f.length; ++N) {
      const T = f[N], C = f[N + 1] || n.length;
      T === 0 ? E = `
${e}${n.slice(0, C)}` : (t === Us && b[T] && (E += `${n[T]}\\`), E += `
${e}${n.slice(T + 1, C)}`);
    }
    return E;
  }
  function Lc(n, e, t) {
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
  const mo = (n, e) => ({
    indentAtStart: e ? n.indent.length : n.indentAtStart,
    lineWidth: n.options.lineWidth,
    minContentWidth: n.options.minContentWidth
  }), go = (n) => /^(%|---|\.\.\.)/m.test(n);
  function t0(n, e, t) {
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
  function Yi(n, e) {
    const t = JSON.stringify(n);
    if (e.options.doubleQuotedAsJSON) return t;
    const { implicitKey: r } = e, i = e.options.doubleQuotedMinMultiLineLength, o = e.indent || (go(n) ? "  " : "");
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
    return c = d ? c + t.slice(d) : t, r ? c : po(c, o, Us, mo(e, false));
  }
  function Ya(n, e) {
    if (e.options.singleQuote === false || e.implicitKey && n.includes(`
`) || /[ \t]\n|\n[ \t]/.test(n)) return Yi(n, e);
    const t = e.indent || (go(n) ? "  " : ""), r = "'" + n.replace(/'/g, "''").replace(/\n+/g, `$&
${t}`) + "'";
    return e.implicitKey ? r : po(r, t, ud, mo(e, false));
  }
  function si(n, e) {
    const { singleQuote: t } = e.options;
    let r;
    if (t === false) r = Yi;
    else {
      const i = n.includes('"'), o = n.includes("'");
      i && !o ? r = Ya : o && !i ? r = Yi : r = t ? Ya : Yi;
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
  function Bs({ comment: n, type: e, value: t }, r, i, o) {
    const { blockQuote: c, commentString: d, lineWidth: h } = r.options;
    if (!c || /\n[\t ]+$/.test(t)) return si(t, r);
    const f = r.indent || (r.forceBlockIndent || go(t) ? "  " : ""), b = c === "literal" ? true : c === "folded" || e === He.BLOCK_FOLDED ? false : e === He.BLOCK_LITERAL ? true : !t0(t, h, f.length);
    if (!t) return b ? `|
` : `>
`;
    let w, y;
    for (y = t.length; y > 0; --y) {
      const C = t[y - 1];
      if (C !== `
` && C !== "	" && C !== " ") break;
    }
    let k = t.substring(y);
    const _ = k.indexOf(`
`);
    _ === -1 ? w = "-" : t === k || _ !== k.length - 1 ? (w = "+", o && o()) : w = "", k && (t = t.slice(0, -k.length), k[k.length - 1] === `
` && (k = k.slice(0, -1)), k = k.replace(qa, `$&${f}`));
    let m = false, S, A = -1;
    for (S = 0; S < t.length; ++S) {
      const C = t[S];
      if (C === " ") m = true;
      else if (C === `
`) A = S;
      else break;
    }
    let E = t.substring(0, A < S ? A + 1 : S);
    E && (t = t.substring(E.length), E = E.replace(/\n+/g, `$&${f}`));
    let T = (m ? f ? "2" : "1" : "") + w;
    if (n && (T += " " + d(n.replace(/ ?[\r\n]+/g, " ")), i && i()), !b) {
      const C = t.replace(/\n+/g, `
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g, "$1$2").replace(/\n+/g, `$&${f}`);
      let B = false;
      const Q = mo(r, true);
      c !== "folded" && e !== He.BLOCK_FOLDED && (Q.onOverflow = () => {
        B = true;
      });
      const U = po(`${E}${C}${k}`, f, Va, Q);
      if (!B) return `>${T}
${f}${U}`;
    }
    return t = t.replace(/\n+/g, `$&${f}`), `|${T}
${f}${E}${t}${k}`;
  }
  function n0(n, e, t, r) {
    const { type: i, value: o } = n, { actualString: c, implicitKey: d, indent: h, indentStep: f, inFlow: b } = e;
    if (d && o.includes(`
`) || b && /[[\]{},]/.test(o)) return si(o, e);
    if (/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(o)) return d || b || !o.includes(`
`) ? si(o, e) : Bs(n, e, t, r);
    if (!d && !b && i !== He.PLAIN && o.includes(`
`)) return Bs(n, e, t, r);
    if (go(o)) {
      if (h === "") return e.forceBlockIndent = true, Bs(n, e, t, r);
      if (d && h === f) return si(o, e);
    }
    const w = o.replace(/\n+/g, `$&
${h}`);
    if (c) {
      const y = (m) => {
        var _a3;
        return m.default && m.tag !== "tag:yaml.org,2002:str" && ((_a3 = m.test) == null ? void 0 : _a3.test(w));
      }, { compat: k, tags: _ } = e.doc.schema;
      if (_.some(y) || (k == null ? void 0 : k.some(y))) return si(o, e);
    }
    return d ? w : po(w, h, ud, mo(e, false));
  }
  function kl(n, e, t, r) {
    const { implicitKey: i, inFlow: o } = e, c = typeof n.value == "string" ? n : Object.assign({}, n, {
      value: String(n.value)
    });
    let { type: d } = n;
    d !== He.QUOTE_DOUBLE && /[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(c.value) && (d = He.QUOTE_DOUBLE);
    const h = (b) => {
      switch (b) {
        case He.BLOCK_FOLDED:
        case He.BLOCK_LITERAL:
          return i || o ? si(c.value, e) : Bs(c, e, t, r);
        case He.QUOTE_DOUBLE:
          return Yi(c.value, e);
        case He.QUOTE_SINGLE:
          return Ya(c.value, e);
        case He.PLAIN:
          return n0(c, e, t, r);
        default:
          return null;
      }
    };
    let f = h(d);
    if (f === null) {
      const { defaultKeyType: b, defaultStringType: w } = e.options, y = i && b || w;
      if (f = h(y), f === null) throw new Error(`Unsupported default string type ${y}`);
    }
    return f;
  }
  function dd(n, e) {
    const t = Object.assign({
      blockQuote: true,
      commentString: e0,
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
  function r0(n, e) {
    var _a3;
    if (e.tag) {
      const i = n.filter((o) => o.tag === e.tag);
      if (i.length > 0) return i.find((o) => o.format === e.format) ?? i[0];
    }
    let t, r;
    if (Nt(e)) {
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
  function i0(n, e, { anchors: t, doc: r }) {
    if (!r.directives) return "";
    const i = [], o = (Nt(n) || Kt(n)) && n.anchor;
    o && sd(o) && (t.add(o), i.push(`&${o}`));
    const c = n.tag ?? (e.default ? null : e.tag);
    return c && i.push(r.directives.tagString(c)), i.join(" ");
  }
  function gi(n, e, t, r) {
    var _a3;
    if (Zt(n)) return n.toString(e, t, r);
    if (Si(n)) {
      if (e.doc.directives) return n.toString(e);
      if ((_a3 = e.resolvedAliases) == null ? void 0 : _a3.has(n)) throw new TypeError("Cannot stringify circular structure without alias nodes");
      e.resolvedAliases ? e.resolvedAliases.add(n) : e.resolvedAliases = /* @__PURE__ */ new Set([
        n
      ]), n = n.resolve(e.doc);
    }
    let i;
    const o = Jt(n) ? n : e.doc.createNode(n, {
      onTagObj: (h) => i = h
    });
    i ?? (i = r0(e.doc.schema.tags, o));
    const c = i0(o, i, e);
    c.length > 0 && (e.indentAtStart = (e.indentAtStart ?? 0) + c.length + 1);
    const d = typeof i.stringify == "function" ? i.stringify(o, e, t, r) : Nt(o) ? kl(o, e, t, r) : o.toString(e, t, r);
    return c ? Nt(o) || d[0] === "{" || d[0] === "[" ? `${c} ${d}` : `${c}
${e.indent}${d}` : d;
  }
  function s0({ key: n, value: e }, t, r, i) {
    const { allNullValues: o, doc: c, indent: d, indentStep: h, options: { commentString: f, indentSeq: b, simpleKeys: w } } = t;
    let y = Jt(n) && n.comment || null;
    if (w) {
      if (y) throw new Error("With simple keys, key nodes cannot have comments");
      if (Kt(n) || !Jt(n) && typeof n == "object") {
        const Q = "With simple keys, collection cannot be used as a key value";
        throw new Error(Q);
      }
    }
    let k = !w && (!n || y && e == null && !t.inFlow || Kt(n) || (Nt(n) ? n.type === He.BLOCK_FOLDED || n.type === He.BLOCK_LITERAL : typeof n == "object"));
    t = Object.assign({}, t, {
      allNullValues: false,
      implicitKey: !k && (w || !o),
      indent: d + h
    });
    let _ = false, m = false, S = gi(n, t, () => _ = true, () => m = true);
    if (!k && !t.inFlow && S.length > 1024) {
      if (w) throw new Error("With simple keys, single line scalar must not span more than 1024 characters");
      k = true;
    }
    if (t.inFlow) {
      if (o || e == null) return _ && r && r(), S === "" ? "?" : k ? `? ${S}` : S;
    } else if (o && !w || e == null && k) return S = `? ${S}`, y && !_ ? S += Dr(S, t.indent, f(y)) : m && i && i(), S;
    _ && (y = null), k ? (y && (S += Dr(S, t.indent, f(y))), S = `? ${S}
${d}:`) : (S = `${S}:`, y && (S += Dr(S, t.indent, f(y))));
    let A, E, N;
    Jt(e) ? (A = !!e.spaceBefore, E = e.commentBefore, N = e.comment) : (A = false, E = null, N = null, e && typeof e == "object" && (e = c.createNode(e))), t.implicitKey = false, !k && !y && Nt(e) && (t.indentAtStart = S.length + 1), m = false, !b && h.length >= 2 && !t.inFlow && !k && is(e) && !e.flow && !e.tag && !e.anchor && (t.indent = t.indent.substring(2));
    let T = false;
    const C = gi(e, t, () => T = true, () => m = true);
    let B = " ";
    if (y || A || E) {
      if (B = A ? `
` : "", E) {
        const Q = f(E);
        B += `
${ar(Q, t.indent)}`;
      }
      C === "" && !t.inFlow ? B === `
` && N && (B = `

`) : B += `
${t.indent}`;
    } else if (!k && Kt(e)) {
      const Q = C[0], U = C.indexOf(`
`), j = U !== -1, H = t.inFlow ?? e.flow ?? e.items.length === 0;
      if (j || !H) {
        let ce = false;
        if (j && (Q === "&" || Q === "!")) {
          let re = C.indexOf(" ");
          Q === "&" && re !== -1 && re < U && C[re + 1] === "!" && (re = C.indexOf(" ", re + 1)), (re === -1 || U < re) && (ce = true);
        }
        ce || (B = `
${t.indent}`);
      }
    } else (C === "" || C[0] === `
`) && (B = "");
    return S += B + C, t.inFlow ? T && r && r() : N && !T ? S += Dr(S, t.indent, f(N)) : m && i && i(), S;
  }
  function fd(n, e) {
    (n === "debug" || n === "warn") && console.warn(e);
  }
  const Ts = "<<", hr = {
    identify: (n) => n === Ts || typeof n == "symbol" && n.description === Ts,
    default: "key",
    tag: "tag:yaml.org,2002:merge",
    test: /^<<$/,
    resolve: () => Object.assign(new He(Symbol(Ts)), {
      addToJSMap: hd
    }),
    stringify: () => Ts
  }, o0 = (n, e) => (hr.identify(e) || Nt(e) && (!e.type || e.type === He.PLAIN) && hr.identify(e.value)) && (n == null ? void 0 : n.doc.schema.tags.some((t) => t.tag === hr.tag && t.default));
  function hd(n, e, t) {
    const r = pd(n, t);
    if (is(r)) for (const i of r.items) sa(n, e, i);
    else if (Array.isArray(r)) for (const i of r) sa(n, e, i);
    else sa(n, e, r);
  }
  function sa(n, e, t) {
    const r = pd(n, t);
    if (!rs(r)) throw new Error("Merge sources must be maps or map aliases");
    const i = r.toJSON(null, n, Map);
    for (const [o, c] of i) e instanceof Map ? e.has(o) || e.set(o, c) : e instanceof Set ? e.add(o) : Object.prototype.hasOwnProperty.call(e, o) || Object.defineProperty(e, o, {
      value: c,
      writable: true,
      enumerable: true,
      configurable: true
    });
    return e;
  }
  function pd(n, e) {
    return n && Si(e) ? e.resolve(n.doc, n) : e;
  }
  function md(n, e, { key: t, value: r }) {
    if (Jt(t) && t.addToJSMap) t.addToJSMap(n, e, r);
    else if (o0(n, t)) hd(n, e, r);
    else {
      const i = Bn(t, "", n);
      if (e instanceof Map) e.set(i, Bn(r, i, n));
      else if (e instanceof Set) e.add(i);
      else {
        const o = a0(t, i, n), c = Bn(r, o, n);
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
  function a0(n, e, t) {
    if (e === null) return "";
    if (typeof e != "object") return String(e);
    if (Jt(n) && (t == null ? void 0 : t.doc)) {
      const r = dd(t.doc, {});
      r.anchors = /* @__PURE__ */ new Set();
      for (const o of t.anchors.keys()) r.anchors.add(o.anchor);
      r.inFlow = true, r.inStringifyKey = true;
      const i = n.toString(r);
      if (!t.mapKeyWarned) {
        let o = JSON.stringify(i);
        o.length > 40 && (o = o.substring(0, 36) + '..."'), fd(t.doc.options.logLevel, `Keys with collection values will be stringified due to JS Object restrictions: ${o}. Set mapAsMap: true to use object keys.`), t.mapKeyWarned = true;
      }
      return i;
    }
    return JSON.stringify(e);
  }
  function xl(n, e, t) {
    const r = Xi(n, void 0, t), i = Xi(e, void 0, t);
    return new xn(r, i);
  }
  class xn {
    constructor(e, t = null) {
      Object.defineProperty(this, $n, {
        value: rd
      }), this.key = e, this.value = t;
    }
    clone(e) {
      let { key: t, value: r } = this;
      return Jt(t) && (t = t.clone(e)), Jt(r) && (r = r.clone(e)), new xn(t, r);
    }
    toJSON(e, t) {
      const r = (t == null ? void 0 : t.mapAsMap) ? /* @__PURE__ */ new Map() : {};
      return md(t, r, this);
    }
    toString(e, t, r) {
      return (e == null ? void 0 : e.doc) ? s0(this, e, t, r) : JSON.stringify(this);
    }
  }
  function gd(n, e, t) {
    return (e.inFlow ?? n.flow ? c0 : l0)(n, e, t);
  }
  function l0({ comment: n, items: e }, t, { blockItemPrefix: r, flowChars: i, itemIndent: o, onChompKeep: c, onComment: d }) {
    const { indent: h, options: { commentString: f } } = t, b = Object.assign({}, t, {
      indent: o,
      type: null
    });
    let w = false;
    const y = [];
    for (let _ = 0; _ < e.length; ++_) {
      const m = e[_];
      let S = null;
      if (Jt(m)) !w && m.spaceBefore && y.push(""), ro(t, y, m.commentBefore, w), m.comment && (S = m.comment);
      else if (Zt(m)) {
        const E = Jt(m.key) ? m.key : null;
        E && (!w && E.spaceBefore && y.push(""), ro(t, y, E.commentBefore, w));
      }
      w = false;
      let A = gi(m, b, () => S = null, () => w = true);
      S && (A += Dr(A, o, f(S))), w && S && (w = false), y.push(r + A);
    }
    let k;
    if (y.length === 0) k = i.start + i.end;
    else {
      k = y[0];
      for (let _ = 1; _ < y.length; ++_) {
        const m = y[_];
        k += m ? `
${h}${m}` : `
`;
      }
    }
    return n ? (k += `
` + ar(f(n), h), d && d()) : w && c && c(), k;
  }
  function c0({ items: n }, e, { flowChars: t, itemIndent: r }) {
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
      const m = n[_];
      let S = null;
      if (Jt(m)) m.spaceBefore && w.push(""), ro(e, w, m.commentBefore, false), m.comment && (S = m.comment);
      else if (Zt(m)) {
        const E = Jt(m.key) ? m.key : null;
        E && (E.spaceBefore && w.push(""), ro(e, w, E.commentBefore, false), E.comment && (f = true));
        const N = Jt(m.value) ? m.value : null;
        N ? (N.comment && (S = N.comment), N.commentBefore && (f = true)) : m.value == null && (E == null ? void 0 : E.comment) && (S = E.comment);
      }
      S && (f = true);
      let A = gi(m, h, () => S = null);
      f || (f = w.length > b || A.includes(`
`)), _ < n.length - 1 ? A += "," : e.options.trailingComma && (e.options.lineWidth > 0 && (f || (f = w.reduce((E, N) => E + N.length + 2, 2) + (A.length + 2) > e.options.lineWidth)), f && (A += ",")), S && (A += Dr(A, r, d(S))), w.push(A), b = w.length;
    }
    const { start: y, end: k } = t;
    if (w.length === 0) return y + k;
    if (!f) {
      const _ = w.reduce((m, S) => m + S.length + 2, 2);
      f = e.options.lineWidth > 0 && _ > e.options.lineWidth;
    }
    if (f) {
      let _ = y;
      for (const m of w) _ += m ? `
${o}${i}${m}` : `
`;
      return `${_}
${i}${k}`;
    } else return `${y}${c}${w.join(" ")}${c}${k}`;
  }
  function ro({ indent: n, options: { commentString: e } }, t, r, i) {
    if (r && i && (r = r.replace(/^\n+/, "")), r) {
      const o = ar(e(r), n);
      t.push(o.trimStart());
    }
  }
  function Ur(n, e) {
    const t = Nt(e) ? e.value : e;
    for (const r of n) if (Zt(r) && (r.key === e || r.key === t || Nt(r.key) && r.key.value === t)) return r;
  }
  class Un extends cd {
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
        (f !== void 0 || i) && c.items.push(xl(h, f, r));
      };
      if (t instanceof Map) for (const [h, f] of t) d(h, f);
      else if (t && typeof t == "object") for (const h of Object.keys(t)) d(h, t[h]);
      return typeof e.sortMapEntries == "function" && c.items.sort(e.sortMapEntries), c;
    }
    add(e, t) {
      var _a3;
      let r;
      Zt(e) ? r = e : !e || typeof e != "object" || !("key" in e) ? r = new xn(e, e == null ? void 0 : e.value) : r = new xn(e.key, e.value);
      const i = Ur(this.items, r.key), o = (_a3 = this.schema) == null ? void 0 : _a3.sortMapEntries;
      if (i) {
        if (!t) throw new Error(`Key ${r.key} already set`);
        Nt(i.value) && ld(r.value) ? i.value.value = r.value : i.value = r.value;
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
      var _a3;
      const i = (_a3 = Ur(this.items, e)) == null ? void 0 : _a3.value;
      return (!t && Nt(i) ? i.value : i) ?? void 0;
    }
    has(e) {
      return !!Ur(this.items, e);
    }
    set(e, t) {
      this.add(new xn(e, t), true);
    }
    toJSON(e, t, r) {
      const i = r ? new r() : (t == null ? void 0 : t.mapAsMap) ? /* @__PURE__ */ new Map() : {};
      (t == null ? void 0 : t.onCreate) && t.onCreate(i);
      for (const o of this.items) md(t, i, o);
      return i;
    }
    toString(e, t, r) {
      if (!e) return JSON.stringify(this);
      for (const i of this.items) if (!Zt(i)) throw new Error(`Map items must all be pairs; found ${JSON.stringify(i)} instead`);
      return !e.allNullValues && this.hasAllNullValues(false) && (e = Object.assign({}, e, {
        allNullValues: true
      })), gd(this, e, {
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
  const ki = {
    collection: "map",
    default: true,
    nodeClass: Un,
    tag: "tag:yaml.org,2002:map",
    resolve(n, e) {
      return rs(n) || e("Expected a mapping for this tag"), n;
    },
    createNode: (n, e, t) => Un.from(n, e, t)
  };
  class Hr extends cd {
    static get tagName() {
      return "tag:yaml.org,2002:seq";
    }
    constructor(e) {
      super(bi, e), this.items = [];
    }
    add(e) {
      this.items.push(e);
    }
    delete(e) {
      const t = Es(e);
      return typeof t != "number" ? false : this.items.splice(t, 1).length > 0;
    }
    get(e, t) {
      const r = Es(e);
      if (typeof r != "number") return;
      const i = this.items[r];
      return !t && Nt(i) ? i.value : i;
    }
    has(e) {
      const t = Es(e);
      return typeof t == "number" && t < this.items.length;
    }
    set(e, t) {
      const r = Es(e);
      if (typeof r != "number") throw new Error(`Expected a valid index, not ${e}.`);
      const i = this.items[r];
      Nt(i) && ld(t) ? i.value = t : this.items[r] = t;
    }
    toJSON(e, t) {
      const r = [];
      (t == null ? void 0 : t.onCreate) && t.onCreate(r);
      let i = 0;
      for (const o of this.items) r.push(Bn(o, String(i++), t));
      return r;
    }
    toString(e, t, r) {
      return e ? gd(this, e, {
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
          o.items.push(Xi(d, void 0, r));
        }
      }
      return o;
    }
  }
  function Es(n) {
    let e = Nt(n) ? n.value : n;
    return e && typeof e == "string" && (e = Number(e)), typeof e == "number" && Number.isInteger(e) && e >= 0 ? e : null;
  }
  const xi = {
    collection: "seq",
    default: true,
    nodeClass: Hr,
    tag: "tag:yaml.org,2002:seq",
    resolve(n, e) {
      return is(n) || e("Expected a sequence for this tag"), n;
    },
    createNode: (n, e, t) => Hr.from(n, e, t)
  }, vo = {
    identify: (n) => typeof n == "string",
    default: true,
    tag: "tag:yaml.org,2002:str",
    resolve: (n) => n,
    stringify(n, e, t, r) {
      return e = Object.assign({
        actualString: true
      }, e), kl(n, e, t, r);
    }
  }, yo = {
    identify: (n) => n == null,
    createNode: () => new He(null),
    default: true,
    tag: "tag:yaml.org,2002:null",
    test: /^(?:~|[Nn]ull|NULL)?$/,
    resolve: () => new He(null),
    stringify: ({ source: n }, e) => typeof n == "string" && yo.test.test(n) ? n : e.options.nullStr
  }, Tl = {
    identify: (n) => typeof n == "boolean",
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,
    resolve: (n) => new He(n[0] === "t" || n[0] === "T"),
    stringify({ source: n, value: e }, t) {
      if (n && Tl.test.test(n)) {
        const r = n[0] === "t" || n[0] === "T";
        if (e === r) return n;
      }
      return e ? t.options.trueStr : t.options.falseStr;
    }
  };
  function Qn({ format: n, minFractionDigits: e, tag: t, value: r }) {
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
  const vd = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
    resolve: (n) => n.slice(-3).toLowerCase() === "nan" ? NaN : n[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
    stringify: Qn
  }, yd = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "EXP",
    test: /^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,
    resolve: (n) => parseFloat(n),
    stringify(n) {
      const e = Number(n.value);
      return isFinite(e) ? e.toExponential() : Qn(n);
    }
  }, wd = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,
    resolve(n) {
      const e = new He(parseFloat(n)), t = n.indexOf(".");
      return t !== -1 && n[n.length - 1] === "0" && (e.minFractionDigits = n.length - t - 1), e;
    },
    stringify: Qn
  }, wo = (n) => typeof n == "bigint" || Number.isInteger(n), El = (n, e, t, { intAsBigInt: r }) => r ? BigInt(n) : parseInt(n.substring(e), t);
  function bd(n, e, t) {
    const { value: r } = n;
    return wo(r) && r >= 0 ? t + r.toString(e) : Qn(n);
  }
  const Sd = {
    identify: (n) => wo(n) && n >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^0o[0-7]+$/,
    resolve: (n, e, t) => El(n, 2, 8, t),
    stringify: (n) => bd(n, 8, "0o")
  }, _d = {
    identify: wo,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9]+$/,
    resolve: (n, e, t) => El(n, 0, 10, t),
    stringify: Qn
  }, kd = {
    identify: (n) => wo(n) && n >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^0x[0-9a-fA-F]+$/,
    resolve: (n, e, t) => El(n, 2, 16, t),
    stringify: (n) => bd(n, 16, "0x")
  }, u0 = [
    ki,
    xi,
    vo,
    yo,
    Tl,
    Sd,
    _d,
    kd,
    vd,
    yd,
    wd
  ];
  function Fc(n) {
    return typeof n == "bigint" || Number.isInteger(n);
  }
  const As = ({ value: n }) => JSON.stringify(n), d0 = [
    {
      identify: (n) => typeof n == "string",
      default: true,
      tag: "tag:yaml.org,2002:str",
      resolve: (n) => n,
      stringify: As
    },
    {
      identify: (n) => n == null,
      createNode: () => new He(null),
      default: true,
      tag: "tag:yaml.org,2002:null",
      test: /^null$/,
      resolve: () => null,
      stringify: As
    },
    {
      identify: (n) => typeof n == "boolean",
      default: true,
      tag: "tag:yaml.org,2002:bool",
      test: /^true$|^false$/,
      resolve: (n) => n === "true",
      stringify: As
    },
    {
      identify: Fc,
      default: true,
      tag: "tag:yaml.org,2002:int",
      test: /^-?(?:0|[1-9][0-9]*)$/,
      resolve: (n, e, { intAsBigInt: t }) => t ? BigInt(n) : parseInt(n, 10),
      stringify: ({ value: n }) => Fc(n) ? n.toString() : JSON.stringify(n)
    },
    {
      identify: (n) => typeof n == "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      test: /^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,
      resolve: (n) => parseFloat(n),
      stringify: As
    }
  ], f0 = {
    default: true,
    tag: "",
    test: /^/,
    resolve(n, e) {
      return e(`Unresolved plain scalar ${JSON.stringify(n)}`), n;
    }
  }, h0 = [
    ki,
    xi
  ].concat(d0, f0), Al = {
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
      if (e ?? (e = He.BLOCK_LITERAL), e !== He.QUOTE_DOUBLE) {
        const h = Math.max(r.options.lineWidth - r.indent.length, r.options.minContentWidth), f = Math.ceil(d.length / h), b = new Array(f);
        for (let w = 0, y = 0; w < f; ++w, y += h) b[w] = d.substr(y, h);
        d = b.join(e === He.BLOCK_LITERAL ? `
` : " ");
      }
      return kl({
        comment: n,
        type: e,
        value: d
      }, r, i, o);
    }
  };
  function xd(n, e) {
    if (is(n)) for (let t = 0; t < n.items.length; ++t) {
      let r = n.items[t];
      if (!Zt(r)) {
        if (rs(r)) {
          r.items.length > 1 && e("Each pair must have its own sequence indicator");
          const i = r.items[0] || new xn(new He(null));
          if (r.commentBefore && (i.key.commentBefore = i.key.commentBefore ? `${r.commentBefore}
${i.key.commentBefore}` : r.commentBefore), r.comment) {
            const o = i.value ?? i.key;
            o.comment = o.comment ? `${r.comment}
${o.comment}` : r.comment;
          }
          r = i;
        }
        n.items[t] = Zt(r) ? r : new xn(r);
      }
    }
    else e("Expected a sequence for this tag");
    return n;
  }
  function Td(n, e, t) {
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
      i.items.push(xl(d, h, t));
    }
    return i;
  }
  const Pl = {
    collection: "seq",
    default: false,
    tag: "tag:yaml.org,2002:pairs",
    resolve: xd,
    createNode: Td
  };
  class ui extends Hr {
    constructor() {
      super(), this.add = Un.prototype.add.bind(this), this.delete = Un.prototype.delete.bind(this), this.get = Un.prototype.get.bind(this), this.has = Un.prototype.has.bind(this), this.set = Un.prototype.set.bind(this), this.tag = ui.tag;
    }
    toJSON(e, t) {
      if (!t) return super.toJSON(e);
      const r = /* @__PURE__ */ new Map();
      (t == null ? void 0 : t.onCreate) && t.onCreate(r);
      for (const i of this.items) {
        let o, c;
        if (Zt(i) ? (o = Bn(i.key, "", t), c = Bn(i.value, o, t)) : o = Bn(i, "", t), r.has(o)) throw new Error("Ordered maps must not include duplicate keys");
        r.set(o, c);
      }
      return r;
    }
    static from(e, t, r) {
      const i = Td(e, t, r), o = new this();
      return o.items = i.items, o;
    }
  }
  ui.tag = "tag:yaml.org,2002:omap";
  const Ml = {
    collection: "seq",
    identify: (n) => n instanceof Map,
    nodeClass: ui,
    default: false,
    tag: "tag:yaml.org,2002:omap",
    resolve(n, e) {
      const t = xd(n, e), r = [];
      for (const { key: i } of t.items) Nt(i) && (r.includes(i.value) ? e(`Ordered maps must not include duplicate keys: ${i.value}`) : r.push(i.value));
      return Object.assign(new ui(), t);
    },
    createNode: (n, e, t) => ui.from(n, e, t)
  };
  function Ed({ value: n, source: e }, t) {
    return e && (n ? Ad : Pd).test.test(e) ? e : n ? t.options.trueStr : t.options.falseStr;
  }
  const Ad = {
    identify: (n) => n === true,
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,
    resolve: () => new He(true),
    stringify: Ed
  }, Pd = {
    identify: (n) => n === false,
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,
    resolve: () => new He(false),
    stringify: Ed
  }, p0 = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
    resolve: (n) => n.slice(-3).toLowerCase() === "nan" ? NaN : n[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
    stringify: Qn
  }, m0 = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "EXP",
    test: /^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,
    resolve: (n) => parseFloat(n.replace(/_/g, "")),
    stringify(n) {
      const e = Number(n.value);
      return isFinite(e) ? e.toExponential() : Qn(n);
    }
  }, g0 = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,
    resolve(n) {
      const e = new He(parseFloat(n.replace(/_/g, ""))), t = n.indexOf(".");
      if (t !== -1) {
        const r = n.substring(t + 1).replace(/_/g, "");
        r[r.length - 1] === "0" && (e.minFractionDigits = r.length);
      }
      return e;
    },
    stringify: Qn
  }, ss = (n) => typeof n == "bigint" || Number.isInteger(n);
  function bo(n, e, t, { intAsBigInt: r }) {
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
    if (ss(r)) {
      const i = r.toString(e);
      return r < 0 ? "-" + t + i.substr(1) : t + i;
    }
    return Qn(n);
  }
  const v0 = {
    identify: ss,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "BIN",
    test: /^[-+]?0b[0-1_]+$/,
    resolve: (n, e, t) => bo(n, 2, 2, t),
    stringify: (n) => Cl(n, 2, "0b")
  }, y0 = {
    identify: ss,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^[-+]?0[0-7_]+$/,
    resolve: (n, e, t) => bo(n, 1, 8, t),
    stringify: (n) => Cl(n, 8, "0")
  }, w0 = {
    identify: ss,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9][0-9_]*$/,
    resolve: (n, e, t) => bo(n, 0, 10, t),
    stringify: Qn
  }, b0 = {
    identify: ss,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^[-+]?0x[0-9a-fA-F_]+$/,
    resolve: (n, e, t) => bo(n, 2, 16, t),
    stringify: (n) => Cl(n, 16, "0x")
  };
  class di extends Un {
    constructor(e) {
      super(e), this.tag = di.tag;
    }
    add(e) {
      let t;
      Zt(e) ? t = e : e && typeof e == "object" && "key" in e && "value" in e && e.value === null ? t = new xn(e.key, null) : t = new xn(e, null), Ur(this.items, t.key) || this.items.push(t);
    }
    get(e, t) {
      const r = Ur(this.items, e);
      return !t && Zt(r) ? Nt(r.key) ? r.key.value : r.key : r;
    }
    set(e, t) {
      if (typeof t != "boolean") throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof t}`);
      const r = Ur(this.items, e);
      r && !t ? this.items.splice(this.items.indexOf(r), 1) : !r && t && this.items.push(new xn(e));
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
  di.tag = "tag:yaml.org,2002:set";
  const Rl = {
    collection: "map",
    identify: (n) => n instanceof Set,
    nodeClass: di,
    default: false,
    tag: "tag:yaml.org,2002:set",
    createNode: (n, e, t) => di.from(n, e, t),
    resolve(n, e) {
      if (rs(n)) {
        if (n.hasAllNullValues(true)) return Object.assign(new di(), n);
        e("Set items must all have null values");
      } else e("Expected a mapping for this tag");
      return n;
    }
  };
  function Il(n, e) {
    const t = n[0], r = t === "-" || t === "+" ? n.substring(1) : n, i = (c) => e ? BigInt(c) : Number(c), o = r.replace(/_/g, "").split(":").reduce((c, d) => c * i(60) + i(d), i(0));
    return t === "-" ? i(-1) * o : o;
  }
  function Md(n) {
    let { value: e } = n, t = (c) => c;
    if (typeof e == "bigint") t = (c) => BigInt(c);
    else if (isNaN(e) || !isFinite(e)) return Qn(n);
    let r = "";
    e < 0 && (r = "-", e *= t(-1));
    const i = t(60), o = [
      e % i
    ];
    return e < 60 ? o.unshift(0) : (e = (e - o[0]) / i, o.unshift(e % i), e >= 60 && (e = (e - o[0]) / i, o.unshift(e))), r + o.map((c) => String(c).padStart(2, "0")).join(":").replace(/000000\d*$/, "");
  }
  const Cd = {
    identify: (n) => typeof n == "bigint" || Number.isInteger(n),
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "TIME",
    test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,
    resolve: (n, e, { intAsBigInt: t }) => Il(n, t),
    stringify: Md
  }, Rd = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "TIME",
    test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,
    resolve: (n) => Il(n, false),
    stringify: Md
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
        let w = Il(b, false);
        Math.abs(w) < 30 && (w *= 60), f -= 6e4 * w;
      }
      return new Date(f);
    },
    stringify: ({ value: n }) => (n == null ? void 0 : n.toISOString().replace(/(T00:00:00)?\.000Z$/, "")) ?? ""
  }, Nc = [
    ki,
    xi,
    vo,
    yo,
    Ad,
    Pd,
    v0,
    y0,
    w0,
    b0,
    p0,
    m0,
    g0,
    Al,
    hr,
    Ml,
    Pl,
    Rl,
    Cd,
    Rd,
    So
  ], Dc = /* @__PURE__ */ new Map([
    [
      "core",
      u0
    ],
    [
      "failsafe",
      [
        ki,
        xi,
        vo
      ]
    ],
    [
      "json",
      h0
    ],
    [
      "yaml11",
      Nc
    ],
    [
      "yaml-1.1",
      Nc
    ]
  ]), Uc = {
    binary: Al,
    bool: Tl,
    float: wd,
    floatExp: yd,
    floatNaN: vd,
    floatTime: Rd,
    int: _d,
    intHex: kd,
    intOct: Sd,
    intTime: Cd,
    map: ki,
    merge: hr,
    null: yo,
    omap: Ml,
    pairs: Pl,
    seq: xi,
    set: Rl,
    timestamp: So
  }, S0 = {
    "tag:yaml.org,2002:binary": Al,
    "tag:yaml.org,2002:merge": hr,
    "tag:yaml.org,2002:omap": Ml,
    "tag:yaml.org,2002:pairs": Pl,
    "tag:yaml.org,2002:set": Rl,
    "tag:yaml.org,2002:timestamp": So
  };
  function oa(n, e, t) {
    const r = Dc.get(e);
    if (r && !n) return t && !r.includes(hr) ? r.concat(hr) : r.slice();
    let i = r;
    if (!i) if (Array.isArray(n)) i = [];
    else {
      const o = Array.from(Dc.keys()).filter((c) => c !== "yaml11").map((c) => JSON.stringify(c)).join(", ");
      throw new Error(`Unknown schema "${e}"; use one of ${o} or define customTags array`);
    }
    if (Array.isArray(n)) for (const o of n) i = i.concat(o);
    else typeof n == "function" && (i = n(i.slice()));
    return t && (i = i.concat(hr)), i.reduce((o, c) => {
      const d = typeof c == "string" ? Uc[c] : c;
      if (!d) {
        const h = JSON.stringify(c), f = Object.keys(Uc).map((b) => JSON.stringify(b)).join(", ");
        throw new Error(`Unknown custom tag ${h}; use one of ${f}`);
      }
      return o.includes(d) || o.push(d), o;
    }, []);
  }
  const _0 = (n, e) => n.key < e.key ? -1 : n.key > e.key ? 1 : 0;
  class Ol {
    constructor({ compat: e, customTags: t, merge: r, resolveKnownTags: i, schema: o, sortMapEntries: c, toStringDefaults: d }) {
      this.compat = Array.isArray(e) ? oa(e, "compat") : e ? oa(null, e) : null, this.name = typeof o == "string" && o || "core", this.knownTags = i ? S0 : {}, this.tags = oa(t, this.name, r), this.toStringOptions = d ?? null, Object.defineProperty(this, Er, {
        value: ki
      }), Object.defineProperty(this, tr, {
        value: vo
      }), Object.defineProperty(this, bi, {
        value: xi
      }), this.sortMapEntries = typeof c == "function" ? c : c === true ? _0 : null;
    }
    clone() {
      const e = Object.create(Ol.prototype, Object.getOwnPropertyDescriptors(this));
      return e.tags = this.tags.slice(), e;
    }
  }
  function k0(n, e) {
    var _a3;
    const t = [];
    let r = e.directives === true;
    if (e.directives !== false && n.directives) {
      const h = n.directives.toString(n);
      h ? (t.push(h), r = true) : n.directives.docStart && (r = true);
    }
    r && t.push("---");
    const i = dd(n, e), { commentString: o } = i.options;
    if (n.commentBefore) {
      t.length !== 1 && t.unshift("");
      const h = o(n.commentBefore);
      t.unshift(ar(h, ""));
    }
    let c = false, d = null;
    if (n.contents) {
      if (Jt(n.contents)) {
        if (n.contents.spaceBefore && r && t.push(""), n.contents.commentBefore) {
          const b = o(n.contents.commentBefore);
          t.push(ar(b, ""));
        }
        i.forceBlockIndent = !!n.comment, d = n.contents.comment;
      }
      const h = d ? void 0 : () => c = true;
      let f = gi(n.contents, i, () => d = null, h);
      d && (f += Dr(f, "", o(d))), (f[0] === "|" || f[0] === ">") && t[t.length - 1] === "---" ? t[t.length - 1] = `--- ${f}` : t.push(f);
    } else t.push(gi(n.contents, i));
    if ((_a3 = n.directives) == null ? void 0 : _a3.docEnd) if (n.comment) {
      const h = o(n.comment);
      h.includes(`
`) ? (t.push("..."), t.push(ar(h, ""))) : t.push(`... ${h}`);
    } else t.push("...");
    else {
      let h = n.comment;
      h && c && (h = h.replace(/^\n+/, "")), h && ((!c || d) && t[t.length - 1] !== "" && t.push(""), t.push(ar(o(h), "")));
    }
    return t.join(`
`) + `
`;
  }
  class os {
    constructor(e, t, r) {
      this.commentBefore = null, this.comment = null, this.errors = [], this.warnings = [], Object.defineProperty(this, $n, {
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
      (r == null ? void 0 : r._directives) ? (this.directives = r._directives.atDocument(), this.directives.yaml.explicit && (c = this.directives.yaml.version)) : this.directives = new kn({
        version: c
      }), this.setSchema(c, r), this.contents = e === void 0 ? null : this.createNode(e, i, r);
    }
    clone() {
      const e = Object.create(os.prototype, {
        [$n]: {
          value: Ha
        }
      });
      return e.commentBefore = this.commentBefore, e.comment = this.comment, e.errors = this.errors.slice(), e.warnings = this.warnings.slice(), e.options = Object.assign({}, this.options), this.directives && (e.directives = this.directives.clone()), e.schema = this.schema.clone(), e.contents = Jt(this.contents) ? this.contents.clone(e.schema) : this.contents, this.range && (e.range = this.range.slice()), e;
    }
    add(e) {
      ei(this.contents) && this.contents.add(e);
    }
    addIn(e, t) {
      ei(this.contents) && this.contents.addIn(e, t);
    }
    createAlias(e, t) {
      if (!e.anchor) {
        const r = od(this);
        e.anchor = !t || r.has(t) ? ad(t || "a", r) : t;
      }
      return new _l(e.anchor);
    }
    createNode(e, t, r) {
      let i;
      if (typeof t == "function") e = t.call({
        "": e
      }, "", e), i = t;
      else if (Array.isArray(t)) {
        const S = (E) => typeof E == "number" || E instanceof String || E instanceof Number, A = t.filter(S).map(String);
        A.length > 0 && (t = t.concat(A)), i = t;
      } else r === void 0 && t && (r = t, t = void 0);
      const { aliasDuplicateObjects: o, anchorPrefix: c, flow: d, keepUndefined: h, onTagObj: f, tag: b } = r ?? {}, { onAnchor: w, setAnchors: y, sourceObjects: k } = Jy(this, c || "a"), _ = {
        aliasDuplicateObjects: o ?? true,
        keepUndefined: h ?? false,
        onAnchor: w,
        onTagObj: f,
        replacer: i,
        schema: this.schema,
        sourceObjects: k
      }, m = Xi(e, b, _);
      return d && Kt(m) && (m.flow = true), y(), m;
    }
    createPair(e, t, r = {}) {
      const i = this.createNode(e, null, r), o = this.createNode(t, null, r);
      return new xn(i, o);
    }
    delete(e) {
      return ei(this.contents) ? this.contents.delete(e) : false;
    }
    deleteIn(e) {
      return Fi(e) ? this.contents == null ? false : (this.contents = null, true) : ei(this.contents) ? this.contents.deleteIn(e) : false;
    }
    get(e, t) {
      return Kt(this.contents) ? this.contents.get(e, t) : void 0;
    }
    getIn(e, t) {
      return Fi(e) ? !t && Nt(this.contents) ? this.contents.value : this.contents : Kt(this.contents) ? this.contents.getIn(e, t) : void 0;
    }
    has(e) {
      return Kt(this.contents) ? this.contents.has(e) : false;
    }
    hasIn(e) {
      return Fi(e) ? this.contents !== void 0 : Kt(this.contents) ? this.contents.hasIn(e) : false;
    }
    set(e, t) {
      this.contents == null ? this.contents = no(this.schema, [
        e
      ], t) : ei(this.contents) && this.contents.set(e, t);
    }
    setIn(e, t) {
      Fi(e) ? this.contents = t : this.contents == null ? this.contents = no(this.schema, Array.from(e), t) : ei(this.contents) && this.contents.setIn(e, t);
    }
    setSchema(e, t = {}) {
      typeof e == "number" && (e = String(e));
      let r;
      switch (e) {
        case "1.1":
          this.directives ? this.directives.yaml.version = "1.1" : this.directives = new kn({
            version: "1.1"
          }), r = {
            resolveKnownTags: false,
            schema: "yaml-1.1"
          };
          break;
        case "1.2":
        case "next":
          this.directives ? this.directives.yaml.version = e : this.directives = new kn({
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
      else if (r) this.schema = new Ol(Object.assign(r, t));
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
      }, h = Bn(this.contents, t ?? "", d);
      if (typeof o == "function") for (const { count: f, res: b } of d.anchors.values()) o(b, f);
      return typeof c == "function" ? ii(c, {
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
      return k0(this, e);
    }
  }
  function ei(n) {
    if (Kt(n)) return true;
    throw new Error("Expected a YAML collection as document contents");
  }
  class Id extends Error {
    constructor(e, t, r, i) {
      super(), this.name = e, this.code = r, this.message = i, this.pos = t;
    }
  }
  class Ni extends Id {
    constructor(e, t, r) {
      super("YAMLParseError", e, t, r);
    }
  }
  class x0 extends Id {
    constructor(e, t, r) {
      super("YAMLWarning", e, t, r);
    }
  }
  const Bc = (n, e) => (t) => {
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
  function vi(n, { flow: e, indicator: t, next: r, offset: i, onError: o, parentIndent: c, startOnNewline: d }) {
    let h = false, f = d, b = d, w = "", y = "", k = false, _ = false, m = null, S = null, A = null, E = null, N = null, T = null, C = null;
    for (const U of n) switch (_ && (U.type !== "space" && U.type !== "newline" && U.type !== "comma" && o(U.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), _ = false), m && (f && U.type !== "comment" && U.type !== "newline" && o(m, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), m = null), U.type) {
      case "space":
        !e && (t !== "doc-start" || (r == null ? void 0 : r.type) !== "flow-collection") && U.source.includes("	") && (m = U), b = true;
        break;
      case "comment": {
        b || o(U, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
        const j = U.source.substring(1) || " ";
        w ? w += y + j : w = j, y = "", f = false;
        break;
      }
      case "newline":
        f ? w ? w += U.source : (!T || t !== "seq-item-ind") && (h = true) : y += U.source, f = true, k = true, (S || A) && (E = U), b = true;
        break;
      case "anchor":
        S && o(U, "MULTIPLE_ANCHORS", "A node can have at most one anchor"), U.source.endsWith(":") && o(U.offset + U.source.length - 1, "BAD_ALIAS", "Anchor ending in : is ambiguous", true), S = U, C ?? (C = U.offset), f = false, b = false, _ = true;
        break;
      case "tag": {
        A && o(U, "MULTIPLE_TAGS", "A node can have at most one tag"), A = U, C ?? (C = U.offset), f = false, b = false, _ = true;
        break;
      }
      case t:
        (S || A) && o(U, "BAD_PROP_ORDER", `Anchors and tags must be after the ${U.source} indicator`), T && o(U, "UNEXPECTED_TOKEN", `Unexpected ${U.source} in ${e ?? "collection"}`), T = U, f = t === "seq-item-ind" || t === "explicit-key-ind", b = false;
        break;
      case "comma":
        if (e) {
          N && o(U, "UNEXPECTED_TOKEN", `Unexpected , in ${e}`), N = U, f = false, b = false;
          break;
        }
      default:
        o(U, "UNEXPECTED_TOKEN", `Unexpected ${U.type} token`), f = false, b = false;
    }
    const B = n[n.length - 1], Q = B ? B.offset + B.source.length : i;
    return _ && r && r.type !== "space" && r.type !== "newline" && r.type !== "comma" && (r.type !== "scalar" || r.source !== "") && o(r.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), m && (f && m.indent <= c || (r == null ? void 0 : r.type) === "block-map" || (r == null ? void 0 : r.type) === "block-seq") && o(m, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), {
      comma: N,
      found: T,
      spaceBefore: h,
      comment: w,
      hasNewline: k,
      anchor: S,
      tag: A,
      newlineAfterProp: E,
      end: Q,
      start: C ?? Q
    };
  }
  function Ki(n) {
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
          if (Ki(e.key) || Ki(e.value)) return true;
        }
        return false;
      default:
        return true;
    }
  }
  function ja(n, e, t) {
    if ((e == null ? void 0 : e.type) === "flow-collection") {
      const r = e.end[0];
      r.indent === n && (r.source === "]" || r.source === "}") && Ki(e) && t(r, "BAD_INDENT", "Flow end indicator should be more indented than parent", true);
    }
  }
  function Od(n, e, t) {
    const { uniqueKeys: r } = n.options;
    if (r === false) return false;
    const i = typeof r == "function" ? r : (o, c) => o === c || Nt(o) && Nt(c) && o.value === c.value;
    return e.some((o) => i(o.key, t));
  }
  const $c = "All mapping items must start at the same column";
  function T0({ composeNode: n, composeEmptyNode: e }, t, r, i, o) {
    var _a3;
    const c = (o == null ? void 0 : o.nodeClass) ?? Un, d = new c(t.schema);
    t.atRoot && (t.atRoot = false);
    let h = r.offset, f = null;
    for (const b of r.items) {
      const { start: w, key: y, sep: k, value: _ } = b, m = vi(w, {
        indicator: "explicit-key-ind",
        next: y ?? (k == null ? void 0 : k[0]),
        offset: h,
        onError: i,
        parentIndent: r.indent,
        startOnNewline: true
      }), S = !m.found;
      if (S) {
        if (y && (y.type === "block-seq" ? i(h, "BLOCK_AS_IMPLICIT_KEY", "A block sequence may not be used as an implicit map key") : "indent" in y && y.indent !== r.indent && i(h, "BAD_INDENT", $c)), !m.anchor && !m.tag && !k) {
          f = m.end, m.comment && (d.comment ? d.comment += `
` + m.comment : d.comment = m.comment);
          continue;
        }
        (m.newlineAfterProp || Ki(y)) && i(y ?? w[w.length - 1], "MULTILINE_IMPLICIT_KEY", "Implicit keys need to be on a single line");
      } else ((_a3 = m.found) == null ? void 0 : _a3.indent) !== r.indent && i(h, "BAD_INDENT", $c);
      t.atKey = true;
      const A = m.end, E = y ? n(t, y, m, i) : e(t, A, w, null, m, i);
      t.schema.compat && ja(r.indent, y, i), t.atKey = false, Od(t, d.items, E) && i(A, "DUPLICATE_KEY", "Map keys must be unique");
      const N = vi(k ?? [], {
        indicator: "map-value-ind",
        next: _,
        offset: E.range[2],
        onError: i,
        parentIndent: r.indent,
        startOnNewline: !y || y.type === "block-scalar"
      });
      if (h = N.end, N.found) {
        S && ((_ == null ? void 0 : _.type) === "block-map" && !N.hasNewline && i(h, "BLOCK_AS_IMPLICIT_KEY", "Nested mappings are not allowed in compact mappings"), t.options.strict && m.start < N.found.offset - 1024 && i(E.range, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));
        const T = _ ? n(t, _, N, i) : e(t, h, k, null, N, i);
        t.schema.compat && ja(r.indent, _, i), h = T.range[2];
        const C = new xn(E, T);
        t.options.keepSourceTokens && (C.srcToken = b), d.items.push(C);
      } else {
        S && i(E.range, "MISSING_CHAR", "Implicit map keys need to be followed by map values"), N.comment && (E.comment ? E.comment += `
` + N.comment : E.comment = N.comment);
        const T = new xn(E);
        t.options.keepSourceTokens && (T.srcToken = b), d.items.push(T);
      }
    }
    return f && f < h && i(f, "IMPOSSIBLE", "Map comment with trailing content"), d.range = [
      r.offset,
      h,
      f ?? h
    ], d;
  }
  function E0({ composeNode: n, composeEmptyNode: e }, t, r, i, o) {
    const c = (o == null ? void 0 : o.nodeClass) ?? Hr, d = new c(t.schema);
    t.atRoot && (t.atRoot = false), t.atKey && (t.atKey = false);
    let h = r.offset, f = null;
    for (const { start: b, value: w } of r.items) {
      const y = vi(b, {
        indicator: "seq-item-ind",
        next: w,
        offset: h,
        onError: i,
        parentIndent: r.indent,
        startOnNewline: true
      });
      if (!y.found) if (y.anchor || y.tag || w) (w == null ? void 0 : w.type) === "block-seq" ? i(y.end, "BAD_INDENT", "All sequence items must start at the same column") : i(h, "MISSING_CHAR", "Sequence item without - indicator");
      else {
        f = y.end, y.comment && (d.comment = y.comment);
        continue;
      }
      const k = w ? n(t, w, y, i) : e(t, y.end, b, null, y, i);
      t.schema.compat && ja(r.indent, w, i), h = k.range[2], d.items.push(k);
    }
    return d.range = [
      r.offset,
      h,
      f ?? h
    ], d;
  }
  function as(n, e, t, r) {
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
  const aa = "Block collections are not allowed within flow collections", la = (n) => n && (n.type === "block-map" || n.type === "block-seq");
  function A0({ composeNode: n, composeEmptyNode: e }, t, r, i, o) {
    var _a3;
    const c = r.start.source === "{", d = c ? "flow map" : "flow sequence", h = (o == null ? void 0 : o.nodeClass) ?? (c ? Un : Hr), f = new h(t.schema);
    f.flow = true;
    const b = t.atRoot;
    b && (t.atRoot = false), t.atKey && (t.atKey = false);
    let w = r.offset + r.start.source.length;
    for (let S = 0; S < r.items.length; ++S) {
      const A = r.items[S], { start: E, key: N, sep: T, value: C } = A, B = vi(E, {
        flow: d,
        indicator: "explicit-key-ind",
        next: N ?? (T == null ? void 0 : T[0]),
        offset: w,
        onError: i,
        parentIndent: r.indent,
        startOnNewline: false
      });
      if (!B.found) {
        if (!B.anchor && !B.tag && !T && !C) {
          S === 0 && B.comma ? i(B.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${d}`) : S < r.items.length - 1 && i(B.start, "UNEXPECTED_TOKEN", `Unexpected empty item in ${d}`), B.comment && (f.comment ? f.comment += `
` + B.comment : f.comment = B.comment), w = B.end;
          continue;
        }
        !c && t.options.strict && Ki(N) && i(N, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
      }
      if (S === 0) B.comma && i(B.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${d}`);
      else if (B.comma || i(B.start, "MISSING_CHAR", `Missing , between ${d} items`), B.comment) {
        let Q = "";
        e: for (const U of E) switch (U.type) {
          case "comma":
          case "space":
            break;
          case "comment":
            Q = U.source.substring(1);
            break e;
          default:
            break e;
        }
        if (Q) {
          let U = f.items[f.items.length - 1];
          Zt(U) && (U = U.value ?? U.key), U.comment ? U.comment += `
` + Q : U.comment = Q, B.comment = B.comment.substring(Q.length + 1);
        }
      }
      if (!c && !T && !B.found) {
        const Q = C ? n(t, C, B, i) : e(t, B.end, T, null, B, i);
        f.items.push(Q), w = Q.range[2], la(C) && i(Q.range, "BLOCK_IN_FLOW", aa);
      } else {
        t.atKey = true;
        const Q = B.end, U = N ? n(t, N, B, i) : e(t, Q, E, null, B, i);
        la(N) && i(U.range, "BLOCK_IN_FLOW", aa), t.atKey = false;
        const j = vi(T ?? [], {
          flow: d,
          indicator: "map-value-ind",
          next: C,
          offset: U.range[2],
          onError: i,
          parentIndent: r.indent,
          startOnNewline: false
        });
        if (j.found) {
          if (!c && !B.found && t.options.strict) {
            if (T) for (const re of T) {
              if (re === j.found) break;
              if (re.type === "newline") {
                i(re, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
                break;
              }
            }
            B.start < j.found.offset - 1024 && i(j.found, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit flow sequence key");
          }
        } else C && ("source" in C && ((_a3 = C.source) == null ? void 0 : _a3[0]) === ":" ? i(C, "MISSING_CHAR", `Missing space after : in ${d}`) : i(j.start, "MISSING_CHAR", `Missing , or : between ${d} items`));
        const H = C ? n(t, C, j, i) : j.found ? e(t, j.end, T, null, j, i) : null;
        H ? la(C) && i(H.range, "BLOCK_IN_FLOW", aa) : j.comment && (U.comment ? U.comment += `
` + j.comment : U.comment = j.comment);
        const ce = new xn(U, H);
        if (t.options.keepSourceTokens && (ce.srcToken = A), c) {
          const re = f;
          Od(t, re.items, U) && i(Q, "DUPLICATE_KEY", "Map keys must be unique"), re.items.push(ce);
        } else {
          const re = new Un(t.schema);
          re.flow = true, re.items.push(ce);
          const te = (H ?? U).range;
          re.range = [
            U.range[0],
            te[1],
            te[2]
          ], f.items.push(re);
        }
        w = H ? H.range[2] : j.end;
      }
    }
    const y = c ? "}" : "]", [k, ..._] = r.end;
    let m = w;
    if ((k == null ? void 0 : k.source) === y) m = k.offset + k.source.length;
    else {
      const S = d[0].toUpperCase() + d.substring(1), A = b ? `${S} must end with a ${y}` : `${S} in block collection must be sufficiently indented and end with a ${y}`;
      i(w, b ? "MISSING_CHAR" : "BAD_INDENT", A), k && k.source.length !== 1 && _.unshift(k);
    }
    if (_.length > 0) {
      const S = as(_, m, t.options.strict, i);
      S.comment && (f.comment ? f.comment += `
` + S.comment : f.comment = S.comment), f.range = [
        r.offset,
        m,
        S.offset
      ];
    } else f.range = [
      r.offset,
      m,
      m
    ];
    return f;
  }
  function ca(n, e, t, r, i, o) {
    const c = t.type === "block-map" ? T0(n, e, t, r, o) : t.type === "block-seq" ? E0(n, e, t, r, o) : A0(n, e, t, r, o), d = c.constructor;
    return i === "!" || i === d.tagName ? (c.tag = d.tagName, c) : (i && (c.tag = i), c);
  }
  function P0(n, e, t, r, i) {
    var _a3;
    const o = r.tag, c = o ? e.directives.tagName(o.source, (y) => i(o, "TAG_RESOLVE_FAILED", y)) : null;
    if (t.type === "block-seq") {
      const { anchor: y, newlineAfterProp: k } = r, _ = y && o ? y.offset > o.offset ? y : o : y ?? o;
      _ && (!k || k.offset < _.offset) && i(_, "MISSING_CHAR", "Missing newline after block sequence props");
    }
    const d = t.type === "block-map" ? "map" : t.type === "block-seq" ? "seq" : t.start.source === "{" ? "map" : "seq";
    if (!o || !c || c === "!" || c === Un.tagName && d === "map" || c === Hr.tagName && d === "seq") return ca(n, e, t, i, c);
    let h = e.schema.tags.find((y) => y.tag === c && y.collection === d);
    if (!h) {
      const y = e.schema.knownTags[c];
      if ((y == null ? void 0 : y.collection) === d) e.schema.tags.push(Object.assign({}, y, {
        default: false
      })), h = y;
      else return y ? i(o, "BAD_COLLECTION_TYPE", `${y.tag} used for ${d} collection, but expects ${y.collection ?? "scalar"}`, true) : i(o, "TAG_RESOLVE_FAILED", `Unresolved tag: ${c}`, true), ca(n, e, t, i, c);
    }
    const f = ca(n, e, t, i, c, h), b = ((_a3 = h.resolve) == null ? void 0 : _a3.call(h, f, (y) => i(o, "TAG_RESOLVE_FAILED", y), e.options)) ?? f, w = Jt(b) ? b : new He(b);
    return w.range = f.range, w.tag = c, (h == null ? void 0 : h.format) && (w.format = h.format), w;
  }
  function M0(n, e, t) {
    const r = e.offset, i = C0(e, n.options.strict, t);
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
    const o = i.mode === ">" ? He.BLOCK_FOLDED : He.BLOCK_LITERAL, c = e.source ? R0(e.source) : [];
    let d = c.length;
    for (let m = c.length - 1; m >= 0; --m) {
      const S = c[m][1];
      if (S === "" || S === "\r") d = m;
      else break;
    }
    if (d === 0) {
      const m = i.chomp === "+" && c.length > 0 ? `
`.repeat(Math.max(1, c.length - 1)) : "";
      let S = r + i.length;
      return e.source && (S += e.source.length), {
        value: m,
        type: o,
        comment: i.comment,
        range: [
          r,
          S,
          S
        ]
      };
    }
    let h = e.indent + i.indent, f = e.offset + i.length, b = 0;
    for (let m = 0; m < d; ++m) {
      const [S, A] = c[m];
      if (A === "" || A === "\r") i.indent === 0 && S.length > h && (h = S.length);
      else {
        S.length < h && t(f + S.length, "MISSING_CHAR", "Block scalars with more-indented leading empty lines must use an explicit indentation indicator"), i.indent === 0 && (h = S.length), b = m, h === 0 && !n.atRoot && t(f, "BAD_INDENT", "Block scalar values in collections must be indented");
        break;
      }
      f += S.length + A.length + 1;
    }
    for (let m = c.length - 1; m >= d; --m) c[m][0].length > h && (d = m + 1);
    let w = "", y = "", k = false;
    for (let m = 0; m < b; ++m) w += c[m][0].slice(h) + `
`;
    for (let m = b; m < d; ++m) {
      let [S, A] = c[m];
      f += S.length + A.length + 1;
      const E = A[A.length - 1] === "\r";
      if (E && (A = A.slice(0, -1)), A && S.length < h) {
        const T = `Block scalar lines must not be less indented than their ${i.indent ? "explicit indentation indicator" : "first line"}`;
        t(f - A.length - (E ? 2 : 1), "BAD_INDENT", T), S = "";
      }
      o === He.BLOCK_LITERAL ? (w += y + S.slice(h) + A, y = `
`) : S.length > h || A[0] === "	" ? (y === " " ? y = `
` : !k && y === `
` && (y = `

`), w += y + S.slice(h) + A, y = `
`, k = true) : A === "" ? y === `
` ? w += `
` : y = `
` : (w += y + A, y = " ", k = false);
    }
    switch (i.chomp) {
      case "-":
        break;
      case "+":
        for (let m = d; m < c.length; ++m) w += `
` + c[m][0].slice(h);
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
  function C0({ offset: n, props: e }, t, r) {
    if (e[0].type !== "block-scalar-header") return r(e[0], "IMPOSSIBLE", "Block scalar header not found"), null;
    const { source: i } = e[0], o = i[0];
    let c = 0, d = "", h = -1;
    for (let y = 1; y < i.length; ++y) {
      const k = i[y];
      if (!d && (k === "-" || k === "+")) d = k;
      else {
        const _ = Number(k);
        !c && _ ? c = _ : h === -1 && (h = n + y);
      }
    }
    h !== -1 && r(h, "UNEXPECTED_TOKEN", `Block scalar header includes extra characters: ${i}`);
    let f = false, b = "", w = i.length;
    for (let y = 1; y < e.length; ++y) {
      const k = e[y];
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
          const m = k.source;
          m && typeof m == "string" && (w += m.length);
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
  function R0(n) {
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
  function I0(n, e, t) {
    const { offset: r, type: i, source: o, end: c } = n;
    let d, h;
    const f = (y, k, _) => t(r + y, k, _);
    switch (i) {
      case "scalar":
        d = He.PLAIN, h = O0(o, f);
        break;
      case "single-quoted-scalar":
        d = He.QUOTE_SINGLE, h = L0(o, f);
        break;
      case "double-quoted-scalar":
        d = He.QUOTE_DOUBLE, h = F0(o, f);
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
    const b = r + o.length, w = as(c, b, e, t);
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
  function O0(n, e) {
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
    return t && e(0, "BAD_SCALAR_START", `Plain value cannot start with ${t}`), Ld(n);
  }
  function L0(n, e) {
    return (n[n.length - 1] !== "'" || n.length === 1) && e(n.length, "MISSING_CHAR", "Missing closing 'quote"), Ld(n.slice(1, -1)).replace(/''/g, "'");
  }
  function Ld(n) {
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
  function F0(n, e) {
    let t = "";
    for (let r = 1; r < n.length - 1; ++r) {
      const i = n[r];
      if (!(i === "\r" && n[r + 1] === `
`)) if (i === `
`) {
        const { fold: o, offset: c } = N0(n, r);
        t += o, r = c;
      } else if (i === "\\") {
        let o = n[++r];
        const c = D0[o];
        if (c) t += c;
        else if (o === `
`) for (o = n[r + 1]; o === " " || o === "	"; ) o = n[++r + 1];
        else if (o === "\r" && n[r + 1] === `
`) for (o = n[++r + 1]; o === " " || o === "	"; ) o = n[++r + 1];
        else if (o === "x" || o === "u" || o === "U") {
          const d = o === "x" ? 2 : o === "u" ? 4 : 8;
          t += U0(n, r + 1, d, e), r += d;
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
  function N0(n, e) {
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
  const D0 = {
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
  function U0(n, e, t, r) {
    const i = n.substr(e, t), c = i.length === t && /^[0-9a-fA-F]+$/.test(i) ? parseInt(i, 16) : NaN;
    try {
      return String.fromCodePoint(c);
    } catch {
      const d = n.substr(e - 2, t + 2);
      return r(e - 2, "BAD_DQ_ESCAPE", `Invalid escape sequence ${d}`), d;
    }
  }
  function Fd(n, e, t, r) {
    const { value: i, type: o, comment: c, range: d } = e.type === "block-scalar" ? M0(n, e, r) : I0(e, n.options.strict, r), h = t ? n.directives.tagName(t.source, (w) => r(t, "TAG_RESOLVE_FAILED", w)) : null;
    let f;
    n.options.stringKeys && n.atKey ? f = n.schema[tr] : h ? f = B0(n.schema, i, h, t, r) : e.type === "scalar" ? f = $0(n, i, e, r) : f = n.schema[tr];
    let b;
    try {
      const w = f.resolve(i, (y) => r(t ?? e, "TAG_RESOLVE_FAILED", y), n.options);
      b = Nt(w) ? w : new He(w);
    } catch (w) {
      const y = w instanceof Error ? w.message : String(w);
      r(t ?? e, "TAG_RESOLVE_FAILED", y), b = new He(i);
    }
    return b.range = d, b.source = i, o && (b.type = o), h && (b.tag = h), f.format && (b.format = f.format), c && (b.comment = c), b;
  }
  function B0(n, e, t, r, i) {
    var _a3;
    if (t === "!") return n[tr];
    const o = [];
    for (const d of n.tags) if (!d.collection && d.tag === t) if (d.default && d.test) o.push(d);
    else return d;
    for (const d of o) if ((_a3 = d.test) == null ? void 0 : _a3.test(e)) return d;
    const c = n.knownTags[t];
    return c && !c.collection ? (n.tags.push(Object.assign({}, c, {
      default: false,
      test: void 0
    })), c) : (i(r, "TAG_RESOLVE_FAILED", `Unresolved tag: ${t}`, t !== "tag:yaml.org,2002:str"), n[tr]);
  }
  function $0({ atKey: n, directives: e, schema: t }, r, i, o) {
    const c = t.tags.find((d) => {
      var _a3;
      return (d.default === true || n && d.default === "key") && ((_a3 = d.test) == null ? void 0 : _a3.test(r));
    }) || t[tr];
    if (t.compat) {
      const d = t.compat.find((h) => {
        var _a3;
        return h.default && ((_a3 = h.test) == null ? void 0 : _a3.test(r));
      }) ?? t[tr];
      if (c.tag !== d.tag) {
        const h = e.tagString(c.tag), f = e.tagString(d.tag), b = `Value may be parsed as either ${h} or ${f}`;
        o(i, "TAG_RESOLVE_FAILED", b, true);
      }
    }
    return c;
  }
  function W0(n, e, t) {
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
  const z0 = {
    composeNode: Nd,
    composeEmptyNode: Ll
  };
  function Nd(n, e, t, r) {
    const i = n.atKey, { spaceBefore: o, comment: c, anchor: d, tag: h } = t;
    let f, b = true;
    switch (e.type) {
      case "alias":
        f = H0(n, e, r), (d || h) && r(e, "ALIAS_PROPS", "An alias node must not specify any properties");
        break;
      case "scalar":
      case "single-quoted-scalar":
      case "double-quoted-scalar":
      case "block-scalar":
        f = Fd(n, e, h, r), d && (f.anchor = d.source.substring(1));
        break;
      case "block-map":
      case "block-seq":
      case "flow-collection":
        try {
          f = P0(z0, n, e, t, r), d && (f.anchor = d.source.substring(1));
        } catch (w) {
          const y = w instanceof Error ? w.message : String(w);
          r(e, "RESOURCE_EXHAUSTION", y);
        }
        break;
      default: {
        const w = e.type === "error" ? e.message : `Unsupported token (type: ${e.type})`;
        r(e, "UNEXPECTED_TOKEN", w), b = false;
      }
    }
    return f ?? (f = Ll(n, e.offset, void 0, null, t, r)), d && f.anchor === "" && r(d, "BAD_ALIAS", "Anchor cannot be an empty string"), i && n.options.stringKeys && (!Nt(f) || typeof f.value != "string" || f.tag && f.tag !== "tag:yaml.org,2002:str") && r(h ?? e, "NON_STRING_KEY", "With stringKeys, all keys must be strings"), o && (f.spaceBefore = true), c && (e.type === "scalar" && e.source === "" ? f.comment = c : f.commentBefore = c), n.options.keepSourceTokens && b && (f.srcToken = e), f;
  }
  function Ll(n, e, t, r, { spaceBefore: i, comment: o, anchor: c, tag: d, end: h }, f) {
    const b = {
      type: "scalar",
      offset: W0(e, t, r),
      indent: -1,
      source: ""
    }, w = Fd(n, b, d, f);
    return c && (w.anchor = c.source.substring(1), w.anchor === "" && f(c, "BAD_ALIAS", "Anchor cannot be an empty string")), i && (w.spaceBefore = true), o && (w.comment = o, w.range[2] = h), w;
  }
  function H0({ options: n }, { offset: e, source: t, end: r }, i) {
    const o = new _l(t.substring(1));
    o.source === "" && i(e, "BAD_ALIAS", "Alias cannot be an empty string"), o.source.endsWith(":") && i(e + t.length - 1, "BAD_ALIAS", "Alias ending in : is ambiguous", true);
    const c = e + t.length, d = as(r, c, n.strict, i);
    return o.range = [
      e,
      c,
      d.offset
    ], d.comment && (o.comment = d.comment), o;
  }
  function V0(n, e, { offset: t, start: r, value: i, end: o }, c) {
    const d = Object.assign({
      _directives: e
    }, n), h = new os(void 0, d), f = {
      atKey: false,
      atRoot: true,
      directives: h.directives,
      options: h.options,
      schema: h.schema
    }, b = vi(r, {
      indicator: "doc-start",
      next: i ?? (o == null ? void 0 : o[0]),
      offset: t,
      onError: c,
      parentIndent: 0,
      startOnNewline: true
    });
    b.found && (h.directives.docStart = true, i && (i.type === "block-map" || i.type === "block-seq") && !b.hasNewline && c(b.end, "MISSING_CHAR", "Block collection cannot start on same line with directives-end marker")), h.contents = i ? Nd(f, i, b, c) : Ll(f, b.end, r, null, b, c);
    const w = h.contents.range[2], y = as(o, w, false, c);
    return y.comment && (h.comment = y.comment), h.range = [
      t,
      w,
      y.offset
    ], h;
  }
  function Ci(n) {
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
  function Wc(n) {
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
  class Y0 {
    constructor(e = {}) {
      this.doc = null, this.atDirectives = false, this.prelude = [], this.errors = [], this.warnings = [], this.onError = (t, r, i, o) => {
        const c = Ci(t);
        o ? this.warnings.push(new x0(c, r, i)) : this.errors.push(new Ni(c, r, i));
      }, this.directives = new kn({
        version: e.version || "1.2"
      }), this.options = e;
    }
    decorate(e, t) {
      const { comment: r, afterEmptyLine: i } = Wc(this.prelude);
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
        comment: Wc(this.prelude).comment,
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
            const o = Ci(e);
            o[0] += t, this.onError(o, "BAD_DIRECTIVE", r, i);
          }), this.prelude.push(e.source), this.atDirectives = true;
          break;
        case "document": {
          const t = V0(this.options, this.directives, e, this.onError);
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
          const t = e.source ? `${e.message}: ${JSON.stringify(e.source)}` : e.message, r = new Ni(Ci(e), "UNEXPECTED_TOKEN", t);
          this.atDirectives || !this.doc ? this.errors.push(r) : this.doc.errors.push(r);
          break;
        }
        case "doc-end": {
          if (!this.doc) {
            const r = "Unexpected doc-end without preceding document";
            this.errors.push(new Ni(Ci(e), "UNEXPECTED_TOKEN", r));
            break;
          }
          this.doc.directives.docEnd = true;
          const t = as(e.end, e.offset + e.source.length, this.doc.options.strict, this.onError);
          if (this.decorate(this.doc, true), t.comment) {
            const r = this.doc.comment;
            this.doc.comment = r ? `${r}
${t.comment}` : t.comment;
          }
          this.doc.range[2] = t.offset;
          break;
        }
        default:
          this.errors.push(new Ni(Ci(e), "UNEXPECTED_TOKEN", `Unsupported token ${e.type}`));
      }
    }
    *end(e = false, t = -1) {
      if (this.doc) this.decorate(this.doc, true), yield this.doc, this.doc = null;
      else if (e) {
        const r = Object.assign({
          _directives: this.directives
        }, this.options), i = new os(void 0, r);
        this.atDirectives && this.onError(t, "MISSING_CHAR", "Missing directives-end indicator line"), i.range = [
          0,
          t,
          t
        ], this.decorate(i, false), yield i;
      }
    }
  }
  const Dd = "\uFEFF", Ud = "", Bd = "", Ga = "";
  function q0(n) {
    switch (n) {
      case Dd:
        return "byte-order-mark";
      case Ud:
        return "doc-mode";
      case Bd:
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
  function jn(n) {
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
  const zc = new Set("0123456789ABCDEFabcdef"), j0 = new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"), Ps = new Set(",[]{}"), G0 = new Set(` ,[]{}
\r	`), ua = (n) => !n || G0.has(n);
  class X0 {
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
        if ((r === "---" || r === "...") && jn(this.buffer[e + 3])) return -1;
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
      if (e[0] === Dd && (yield* this.pushCount(1), e = e.substring(1)), e[0] === "%") {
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
      return yield Ud, yield* this.parseLineStart();
    }
    *parseLineStart() {
      const e = this.charAt(0);
      if (!e && !this.atEnd) return this.setNext("line-start");
      if (e === "-" || e === ".") {
        if (!this.atEnd && !this.hasChars(4)) return this.setNext("line-start");
        const t = this.peek(3);
        if ((t === "---" || t === "...") && jn(this.charAt(3))) return yield* this.pushCount(3), this.indentValue = 0, this.indentNext = 0, t === "---" ? "doc" : "stream";
      }
      return this.indentValue = yield* this.pushSpaces(false), this.indentNext > this.indentValue && !jn(this.charAt(1)) && (this.indentNext = this.indentValue), yield* this.parseBlockStart();
    }
    *parseBlockStart() {
      const [e, t] = this.peek(2);
      if (!t && !this.atEnd) return this.setNext("block-start");
      if ((e === "-" || e === "?" || e === ":") && jn(t)) {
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
          return yield* this.pushUntil(ua), "doc";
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
      if ((r !== -1 && r < this.indentNext && i[0] !== "#" || r === 0 && (i.startsWith("---") || i.startsWith("...")) && jn(i[3])) && !(r === this.indentNext - 1 && this.flowLevel === 1 && (i[0] === "]" || i[0] === "}"))) return this.flowLevel = 0, yield Bd, yield* this.parseLineStart();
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
          return yield* this.pushUntil(ua), "flow";
        case '"':
        case "'":
          return this.flowKey = true, yield* this.parseQuotedScalar();
        case ":": {
          const c = this.charAt(1);
          if (this.flowKey || jn(c) || c === ",") return this.flowKey = false, yield* this.pushCount(1), yield* this.pushSpaces(true), "flow";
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
      return yield* this.pushUntil((t) => jn(t) || t === "#");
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
        if (jn(o) || e && Ps.has(o)) break;
        t = r;
      } else if (jn(i)) {
        let o = this.buffer[r + 1];
        if (i === "\r" && (o === `
` ? (r += 1, i = `
`, o = this.buffer[r + 1]) : t = r), o === "#" || e && Ps.has(o)) break;
        if (i === `
`) {
          const c = this.continueScalar(r + 1);
          if (c === -1) break;
          r = Math.max(r, c - 2);
        }
      } else {
        if (e && Ps.has(i)) break;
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
          return (yield* this.pushUntil(ua)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
        case "-":
        case "?":
        case ":": {
          const e = this.flowLevel > 0, t = this.charAt(1);
          if (jn(t) || e && Ps.has(t)) return e ? this.flowKey && (this.flowKey = false) : this.indentNext = this.indentValue + 1, (yield* this.pushCount(1)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
        }
      }
      return 0;
    }
    *pushTag() {
      if (this.charAt(1) === "<") {
        let e = this.pos + 2, t = this.buffer[e];
        for (; !jn(t) && t !== ">"; ) t = this.buffer[++e];
        return yield* this.pushToIndex(t === ">" ? e + 1 : e, false);
      } else {
        let e = this.pos + 1, t = this.buffer[e];
        for (; t; ) if (j0.has(t)) t = this.buffer[++e];
        else if (t === "%" && zc.has(this.buffer[e + 1]) && zc.has(this.buffer[e + 2])) t = this.buffer[e += 3];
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
  class K0 {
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
  function kr(n, e) {
    for (let t = 0; t < n.length; ++t) if (n[t].type === e) return true;
    return false;
  }
  function Hc(n) {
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
  function $d(n) {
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
  function Ms(n) {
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
  function ti(n) {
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
  function Vc(n) {
    if (n.start.type === "flow-seq-start") for (const e of n.items) e.sep && !e.value && !kr(e.start, "explicit-key-ind") && !kr(e.sep, "map-value-ind") && (e.key && (e.value = e.key), delete e.key, $d(e.value) ? e.value.end ? Array.prototype.push.apply(e.value.end, e.sep) : e.value.end = e.sep : Array.prototype.push.apply(e.start, e.sep), delete e.sep);
  }
  class J0 {
    constructor(e) {
      this.atNewLine = true, this.atScalar = false, this.indent = 0, this.offset = 0, this.onKeyLine = false, this.stack = [], this.source = "", this.type = "", this.lexer = new X0(), this.onNewLine = e;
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
      const t = q0(e);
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
        switch (t.type === "block-scalar" ? t.indent = "indent" in r ? r.indent : 0 : t.type === "flow-collection" && r.type === "document" && (t.indent = 0), t.type === "flow-collection" && Vc(t), r.type) {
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
          i && !i.sep && !i.value && i.start.length > 0 && Hc(i.start) === -1 && (t.indent === 0 || i.start.every((o) => o.type !== "comment" || o.indent < t.indent)) && (r.type === "document" ? r.end = i.start : r.items.push({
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
          Hc(e.start) !== -1 ? (yield* this.pop(), yield* this.step()) : e.start.push(this.sourceToken);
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
        const t = Ms(this.peek(2)), r = ti(t);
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
            else if (kr(t.sep, "map-value-ind")) this.stack.push({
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
            else if ($d(t.key) && !kr(t.sep, "newline")) {
              const c = ti(t.start), d = t.key, h = t.sep;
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
            else if (kr(t.start, "newline")) Object.assign(t, {
              key: null,
              sep: [
                this.sourceToken
              ]
            });
            else {
              const c = ti(t.start);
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
            }) : kr(t.sep, "map-value-ind") ? this.stack.push({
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
                if (!t.explicitKey && t.sep && !kr(t.sep, "newline")) {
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
          t.value || kr(t.start, "seq-item-ind") ? e.items.push({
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
          const i = Ms(r), o = ti(i);
          Vc(e);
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
          const t = Ms(e), r = ti(t);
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
          const t = Ms(e), r = ti(t);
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
  function Z0(n) {
    const e = n.prettyErrors !== false;
    return {
      lineCounter: n.lineCounter || e && new K0() || null,
      prettyErrors: e
    };
  }
  function Q0(n, e = {}) {
    const { lineCounter: t, prettyErrors: r } = Z0(e), i = new J0(t == null ? void 0 : t.addNewLine), o = new Y0(e);
    let c = null;
    for (const d of o.compose(i.parse(n), true, n.length)) if (!c) c = d;
    else if (c.options.logLevel !== "silent") {
      c.errors.push(new Ni(d.range.slice(0, 2), "MULTIPLE_DOCS", "Source contains multiple documents; please use YAML.parseAllDocuments()"));
      break;
    }
    return r && t && (c.errors.forEach(Bc(n, t)), c.warnings.forEach(Bc(n, t))), c;
  }
  function fi(n, e, t) {
    let r;
    const i = Q0(n, t);
    if (!i) return null;
    if (i.warnings.forEach((o) => fd(i.options.logLevel, o)), i.errors.length > 0) {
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
    return ns(n) && !r ? n.toString(t) : new os(n, r, t).toString(t);
  }
  const ew = (() => {
    const n = new Uint32Array(256);
    for (let e = 0; e < 256; e++) {
      let t = e;
      for (let r = 0; r < 8; r++) t = t & 1 ? 3988292384 ^ t >>> 1 : t >>> 1;
      n[e] = t >>> 0;
    }
    return n;
  })();
  function tw(n) {
    let e = 4294967295;
    for (let t = 0; t < n.length; t++) e = ew[(e ^ n[t]) & 255] ^ e >>> 8;
    return (e ^ 4294967295) >>> 0;
  }
  function nw(n) {
    const e = n.getHours() << 11 | n.getMinutes() << 5 | Math.floor(n.getSeconds() / 2), t = Math.max(1980, n.getFullYear()) - 1980 << 9 | n.getMonth() + 1 << 5 | n.getDate();
    return [
      e,
      t
    ];
  }
  function rw(n, e = /* @__PURE__ */ new Date()) {
    const t = new TextEncoder(), [r, i] = nw(e), o = [], c = [];
    let d = 0;
    for (const [k, _] of n) {
      const m = t.encode(k), S = tw(_), A = new Uint8Array(30 + m.length), E = new DataView(A.buffer);
      E.setUint32(0, 67324752, true), E.setUint16(4, 20, true), E.setUint16(6, 2048, true), E.setUint16(8, 0, true), E.setUint16(10, r, true), E.setUint16(12, i, true), E.setUint32(14, S, true), E.setUint32(18, _.length, true), E.setUint32(22, _.length, true), E.setUint16(26, m.length, true), A.set(m, 30);
      const N = new Uint8Array(46 + m.length), T = new DataView(N.buffer);
      T.setUint32(0, 33639248, true), T.setUint16(4, 20, true), T.setUint16(6, 20, true), T.setUint16(8, 2048, true), T.setUint16(10, 0, true), T.setUint16(12, r, true), T.setUint16(14, i, true), T.setUint32(16, S, true), T.setUint32(20, _.length, true), T.setUint32(24, _.length, true), T.setUint16(28, m.length, true), T.setUint32(42, d, true), N.set(m, 46), o.push(A, _), c.push(N), d += A.length + _.length;
    }
    const h = c.reduce((k, _) => k + _.length, 0), f = new Uint8Array(22), b = new DataView(f.buffer);
    b.setUint32(0, 101010256, true), b.setUint16(8, n.length, true), b.setUint16(10, n.length, true), b.setUint32(12, h, true), b.setUint32(16, d, true);
    const w = new Uint8Array(d + h + f.length);
    let y = 0;
    for (const k of [
      ...o,
      ...c,
      f
    ]) w.set(k, y), y += k.length;
    return w;
  }
  const Wd = (n) => n.length > 4 && n[0] === 80 && n[1] === 75 && n[2] === 3 && n[3] === 4;
  async function iw(n) {
    const e = new Blob([
      n
    ]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
    return new Uint8Array(await new Response(e).arrayBuffer());
  }
  async function sw(n) {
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
      const h = e.getUint16(i + 10, true), f = e.getUint32(i + 20, true), b = e.getUint16(i + 28, true), w = e.getUint16(i + 30, true), y = e.getUint16(i + 32, true), k = e.getUint32(i + 42, true), _ = o.decode(n.subarray(i + 46, i + 46 + b)), m = k + 30 + e.getUint16(k + 26, true) + e.getUint16(k + 28, true), S = n.subarray(m, m + f);
      _.endsWith("/") || (h === 0 ? c.set(_, S.slice()) : h === 8 && c.set(_, await iw(S))), i += 46 + b + w + y;
    }
    return c;
  }
  const zd = "MICROPOLIS-GAME.yml", Hd = "city.cty", Vd = "city.mop", Yd = 27120, ow = `# MICROPOLIS-GAME.yml: a Micropolis game, saved with everything about how it was being played.
# It is an instance of the micropolis-game skill (skills/micropolis-game in MicropolisCore): the
# city is city.cty, the standard SimCity file any SimCity plays; city.mop adds each tile's tile
# set. Recorded play, snapshots and the journal go in the folders this file names.
`, aw = (n) => ow + Xa(n, {
    lineWidth: 100
  });
  function lw(n, e, t = []) {
    const r = new TextEncoder();
    return [
      [
        zd,
        r.encode(aw(n))
      ],
      [
        Hd,
        e.slice(0, Yd)
      ],
      [
        Vd,
        e
      ],
      ...t
    ];
  }
  const da = (n, e, t = []) => rw(lw(n, e, t));
  async function fa(n) {
    var _a3, _b2;
    if (!Wd(n)) return {
      game: null,
      city: n,
      files: /* @__PURE__ */ new Map()
    };
    const e = await sw(n), t = e.get(zd), r = t ? fi(new TextDecoder().decode(t)) : null, i = e.get(((_a3 = r == null ? void 0 : r.city) == null ? void 0 : _a3.tiles) ?? Vd) ?? e.get(((_b2 = r == null ? void 0 : r.city) == null ? void 0 : _b2.file) ?? Hd) ?? null;
    return {
      game: r,
      city: i,
      files: e
    };
  }
  const ha = (n) => `${n.trim().replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "city"}.micropolis.zip`, $s = [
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
  ], _o = (n) => $s.find((e) => e.id === n) ?? null;
  function cw(n, e) {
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
  const uw = 0.5;
  function Yc(n) {
    const e = parseInt(n.slice(1), 16), t = e >> 16 & 255, r = e >> 8 & 255, i = e & 255;
    return (255 << 24 | i << 16 | r << 8 | t) >>> 0;
  }
  const Ka = "micropolis-map-overlay";
  function dw() {
    var _a3, _b2;
    try {
      return ((_b2 = _o((_a3 = globalThis.localStorage) == null ? void 0 : _a3.getItem(Ka))) == null ? void 0 : _b2.id) ?? "";
    } catch {
      return "";
    }
  }
  const or = Ft({
    id: dw()
  });
  function Ja(n) {
    var _a3;
    or.id = ((_a3 = _o(n)) == null ? void 0 : _a3.id) ?? "";
    try {
      or.id ? localStorage.setItem(Ka, or.id) : localStorage.removeItem(Ka);
    } catch {
    }
  }
  const qd = [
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
  ], fw = (n) => typeof n == "string" && qd.includes(n), jd = "micropolis-stack", Za = 220, hw = 640;
  function Qa() {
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
  function Gd(n) {
    const e = Qa();
    if (!n || typeof n != "object") return e;
    const t = n;
    if (t.format !== "micropolis-stack") return e;
    const r = /* @__PURE__ */ new Set(), i = [];
    for (const o of Array.isArray(t.entries) ? t.entries : []) {
      if (!o || !fw(o.panel) || r.has(o.panel)) continue;
      r.add(o.panel);
      const c = typeof o.height == "number" ? Kd(o.height) : void 0;
      i.push(c === void 0 ? {
        panel: o.panel,
        open: !!o.open
      } : {
        panel: o.panel,
        open: !!o.open,
        height: c
      });
    }
    for (const o of qd) r.has(o) || i.push({
      panel: o,
      open: false
    });
    return {
      ...e,
      name: typeof t.name == "string" ? t.name : e.name,
      shown: typeof t.shown == "boolean" ? t.shown : e.shown,
      width: typeof t.width == "number" ? Xd(t.width) : e.width,
      entries: i
    };
  }
  const Xd = (n) => Math.round(Math.max(Za, Math.min(hw, n))), pw = 40, mw = 2e3, Kd = (n) => Math.round(Math.max(pw, Math.min(mw, n)));
  function gw() {
    var _a3;
    try {
      const n = (_a3 = globalThis.localStorage) == null ? void 0 : _a3.getItem(jd);
      return n ? Gd(JSON.parse(n)) : Qa();
    } catch {
      return Qa();
    }
  }
  const ht = Ft(gw()), io = Ft({
    panel: null,
    at: 0
  });
  function Yr() {
    var _a3;
    try {
      (_a3 = globalThis.localStorage) == null ? void 0 : _a3.setItem(jd, JSON.stringify(ht));
    } catch {
    }
  }
  function Fl(n) {
    return ht.entries.find((e) => e.panel === n);
  }
  function so(n, e) {
    const t = Fl(n);
    t && (t.open = e, Yr());
  }
  function vw(n) {
    const e = Fl(n);
    e && so(n, !e.open);
  }
  function el(n, e) {
    const t = ht.entries.findIndex((r) => r.panel === n);
    if (t < 0) return -1;
    for (let r = t + e; r >= 0 && r < ht.entries.length; r += e) if (ht.entries[r].open) return r;
    return -1;
  }
  function qc(n, e) {
    const t = ht.entries.findIndex((o) => o.panel === n), r = el(n, e);
    if (t < 0 || r < 0) return;
    const [i] = ht.entries.splice(t, 1);
    ht.entries.splice(r, 0, i), Yr();
  }
  function pa(n, e) {
    const t = Fl(n);
    t && (e === null ? delete t.height : t.height = Kd(e), Yr());
  }
  function jc(n, e) {
    const t = ht.entries.findIndex((i) => i.panel === n);
    if (t < 0) return;
    const [r] = ht.entries.splice(t, 1);
    e === "top" ? ht.entries.unshift(r) : ht.entries.push(r), Yr();
  }
  function Cs(n) {
    ht.shown = n, Yr();
  }
  function Gc(n) {
    ht.width = Xd(n), Yr();
  }
  function Ji(n) {
    ht.shown = true, so(n, true), io.panel = n, io.at = Date.now();
  }
  const yw = () => JSON.stringify(ht, null, 2);
  function ww(n) {
    const e = Gd(JSON.parse(n));
    Object.assign(ht, e), Yr();
  }
  const bw = "Micropolis City - Don Hopkins' Web Edition";
  function Xc(n, e = crypto.randomUUID(), t) {
    var _a3;
    const r = q, i = (_a3 = r.simulator) == null ? void 0 : _a3.micropolis, o = r.mapCamera, c = {
      ...o ? {
        view: {
          panX: ma(o.panX),
          panY: ma(o.panY),
          zoom: ma(o.zoom, 4)
        }
      } : {},
      tool: Tt.activeToolId,
      speed: r.speedId,
      paused: r.simPaused,
      tile_set: r.tileSet,
      overlay: or.id || void 0,
      panels: JSON.parse(yw()),
      tool_palette: {
        shown: Xt.shown,
        width: Xt.width
      }
    }, d = r.messageLog.slice(-500).map((h) => ({
      year: h.year,
      month: h.month,
      index: h.index,
      text: ji(h.index),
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
      saved_by: bw,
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
  const ma = (n, e = 2) => Math.round(n * 10 ** e) / 10 ** e;
  function Sw(n) {
    const e = n.ui ?? {}, t = q.simulator;
    if (e.panels) try {
      ww(JSON.stringify(e.panels));
    } catch {
    }
    e.tool_palette && (e.tool_palette.shown !== Xt.shown && Li(), Fs(e.tool_palette.width ?? null)), typeof e.tile_set == "number" && t && (t.setTileSet(e.tile_set), hu(e.tile_set)), e.overlay !== void 0 && Ja(e.overlay ?? ""), e.tool && Tt.setActiveTool(e.tool), e.speed && wi(e.speed).id === e.speed && Bt.dispatch(`sim.speed.${e.speed}`, {
      source: "panel"
    }), typeof e.paused == "boolean" && t && t.setPaused(e.paused), e.view && q.setMapCamera(e.view);
  }
  var _w = Z('<li class="svelte-1m9rd6u"><button type="button" role="option" title="Click to see it; double-click to load it"><span class="city-name svelte-1m9rd6u"> </span> <span class="facts svelte-1m9rd6u"> </span></button></li>'), kw = Z("<dt>Score</dt><dd> </dd>", 1), xw = Z("<dt>Level</dt><dd> </dd>", 1), Tw = Z("<dt>Speed</dt><dd> </dd>", 1), Ew = Z("<dt>Tile set</dt><dd> </dd>", 1), Aw = Z("<dt>Overlay</dt><dd> </dd>", 1), Pw = Z("<dt>Messages</dt><dd> </dd>", 1), Mw = Z("<!> <!> <!> <!> <!> <!>", 1), Cw = Z('<div class="detail svelte-1m9rd6u"><dl class="rows"><dt>Saved</dt> <dd> </dd> <!></dl> <div class="buttons svelte-1m9rd6u"><button type="button" class="primary svelte-1m9rd6u">Load</button> <button type="button" class="svelte-1m9rd6u">Overwrite</button> <button type="button" class="svelte-1m9rd6u">Download</button> <button type="button" class="danger svelte-1m9rd6u">Delete</button></div></div>'), Rw = Z('<ul class="saved svelte-1m9rd6u" role="listbox" aria-label="Saved games"></ul> <!>', 1), Iw = Z('<p class="none">No games saved yet.</p>'), Ow = Z("<option> </option>"), Lw = Z("<option> </option>"), Fw = Z('<option>Load scenario or city\u2026</option><optgroup label="Scenarios"></optgroup><hr/><optgroup label="Cities"></optgroup>', 1), Nw = Z('<p class="note svelte-1m9rd6u" role="status"> </p>'), Dw = Z('<div data-panel-body="city"><section class="group"><h3 class="group-title">This city</h3> <div class="indent stack svelte-1m9rd6u"><label class="name-row svelte-1m9rd6u"><span>Name:</span> <input type="text" class="svelte-1m9rd6u"/></label> <div class="buttons svelte-1m9rd6u"><button type="button" class="primary svelte-1m9rd6u" title="Save the game in this browser, as a new saved game">Save in browser</button> <button type="button" title="The city as a standard .cty file, which any SimCity plays" class="svelte-1m9rd6u">Download City</button> <button type="button" title="The whole game as a zip: the city, the panels, the view and the rest, as you have it now" class="svelte-1m9rd6u">Download Game</button> <button type="button" class="svelte-1m9rd6u">Open file\u2026</button></div> <input type="file" accept=".cty,.mop,.zip,application/zip,application/octet-stream" hidden=""/></div></section> <section class="group"><h3 class="group-title">Saved in this browser</h3> <!></section> <section class="group"><h3 class="group-title">Start over</h3> <div class="indent stack svelte-1m9rd6u"><select aria-label="Load scenario or city" class="svelte-1m9rd6u"><!></select> <button type="button" class="svelte-1m9rd6u">New random city</button></div></section> <!></div>');
  function Uw(n, e) {
    St(e, true);
    let t = X(Ft([])), r = X(""), i = X(null), o = X(null), c = X("");
    const d = () => q.attachedSimulator, h = ne(() => {
      var _a3;
      return (((_a3 = d()) == null ? void 0 : _a3.cityFileNames) ?? []).map((ee) => {
        const me = ee.split("/").pop().replace(/\.cty$/, ""), J = me.startsWith("scenario_"), Qe = me.replace(/^scenario_/, "").replace(/_/g, " ").replace(/\b\w/g, (ot) => ot.toUpperCase());
        return {
          path: ee,
          name: Qe,
          scenario: J
        };
      }).sort((ee, me) => Number(me.scenario) - Number(ee.scenario) || ee.name.localeCompare(me.name));
    }), f = ne(() => l(h).filter((ee) => ee.scenario)), b = ne(() => l(h).filter((ee) => !ee.scenario));
    async function w() {
      try {
        F(t, await Wy(), true);
      } catch {
        F(i, "This browser will not keep cities.");
      }
    }
    Ar(() => {
      w(), F(r, q.cityName || "", true);
    });
    function y(ee, me) {
      const J = d();
      J && (me && J.micropolis && J.micropolis.setCityName(me), J.syncMapViews(), J.render(), q.syncFromEngine(), q.poke.bumpMap(), F(r, q.cityName || l(r), true), F(i, `Loaded ${ee}.`));
    }
    let k = null;
    const _ = () => l(r).trim() || q.cityName || "My City";
    function m() {
      const ee = _(), me = Xc(ee, k == null ? void 0 : k.id, k);
      return k = me, me;
    }
    function S(ee, me) {
      const J = new Set(l(t).filter((lt) => lt.id !== me).map((lt) => lt.name.toLowerCase()));
      if (!J.has(ee.toLowerCase())) return ee;
      const Qe = ee.replace(/\s+\d+$/, "");
      let ot = 2;
      for (; J.has(`${Qe} ${ot}`.toLowerCase()); ) ot++;
      return `${Qe} ${ot}`;
    }
    async function A(ee) {
      const me = d();
      if (!(me == null ? void 0 : me.micropolis) || !me.micropolisengine) return;
      const J = me.micropolis, Qe = ee ? ee.name : S(_()), ot = {
        ...m(),
        name: Qe
      }, lt = await zy({
        ...ee ? {
          id: ee.id
        } : {},
        name: Qe,
        year: q.cityYear,
        month: q.cityMonth,
        population: Number(J.cityPop),
        funds: Number(J.totalFunds),
        bytes: da(ot, Ns(me.micropolisengine, J))
      });
      F(i, ee ? `Saved over ${Qe}.` : `Saved ${Qe} in this browser.`, true), await w(), await B(lt.id);
    }
    const E = () => A();
    let N = X(null), T = X(null);
    const C = ne(() => l(t).find((ee) => ee.id === l(N)) ?? null);
    async function B(ee) {
      F(N, ee, true), F(T, null);
      const me = await ia(ee);
      !me || l(N) !== ee || F(T, me.game ? fi(me.game) : (await fa(me.bytes)).game, true);
    }
    async function Q() {
      var _a3;
      if (!l(N)) return;
      const ee = (_a3 = l(C)) == null ? void 0 : _a3.name;
      await Hy(l(N)), F(N, null), F(T, null), await w(), F(i, `Deleted ${ee}.`);
    }
    async function U(ee) {
      const me = d(), J = await ia(ee);
      if (!(me == null ? void 0 : me.micropolis) || !me.micropolisengine || !J) return;
      const Qe = await fa(J.bytes), ot = Qe.game ?? (J.game ? fi(J.game) : null);
      if (!Qe.city || !za(me.micropolisengine, me.micropolis, Qe.city)) {
        F(i, `Could not load ${J.name}.`);
        return;
      }
      y(J.name, J.name), j(ot);
    }
    function j(ee) {
      k = ee, ee && Sw(ee);
    }
    async function H(ee) {
      const me = await ia(ee);
      me && (Wd(me.bytes) ? xs(me.bytes, ha(me.name)) : xs(da(me.game ? fi(me.game) : Xc(me.name), me.bytes), ha(me.name)));
    }
    function ce() {
      const ee = d();
      !(ee == null ? void 0 : ee.micropolis) || !ee.micropolisengine || xs(Ns(ee.micropolisengine, ee.micropolis).slice(0, Yd), Vy(_()));
    }
    function re() {
      const ee = d();
      !(ee == null ? void 0 : ee.micropolis) || !ee.micropolisengine || xs(da(m(), Ns(ee.micropolisengine, ee.micropolis)), ha(_()));
    }
    async function te(ee) {
      var _a3;
      const me = d();
      if (!ee || !(me == null ? void 0 : me.micropolis) || !me.micropolisengine) return;
      let J;
      try {
        J = await fa(new Uint8Array(await ee.arrayBuffer()));
      } catch {
        F(i, `${ee.name} is not a city or a game.`);
        return;
      }
      const Qe = ((_a3 = J.game) == null ? void 0 : _a3.name) ?? ee.name.replace(/(\.micropolis)?\.(zip|cty|mop)$/i, "").replace(/[_-]+/g, " ");
      if (!J.city || !za(me.micropolisengine, me.micropolis, J.city)) {
        F(i, `${ee.name} is not a city or a game.`);
        return;
      }
      y(ee.name, Qe), j(J.game);
    }
    function Oe(ee) {
      const me = d();
      if (!(me == null ? void 0 : me.micropolis) || !ee) return;
      const J = l(h).find((ot) => ot.path === ee), Qe = J ? J.scenario ? `the ${J.name} scenario` : J.name : ee;
      k = null, me.micropolis.loadCity(ee) ? y(Qe, J == null ? void 0 : J.name) : F(i, `Could not load ${ee}.`), F(c, "");
    }
    async function ke() {
      k = null, await Bt.dispatch("city.generate-random", {
        source: "panel"
      }), y("a new random city");
    }
    var Re = Dw(), pe = I(Re), ye = R(I(pe), 2), be = I(ye), Fe = R(I(be), 2);
    rn(Fe), M(be);
    var he = R(be, 2), Y = I(he), W = R(Y, 2), se = R(W, 2), ve = R(se, 2);
    M(he);
    var Me = R(he, 2);
    hn(Me, (ee) => F(o, ee), () => l(o)), M(ye), M(pe);
    var $e = R(pe, 2), we = R(I($e), 2);
    {
      var Ve = (ee) => {
        var me = Rw(), J = rt(me);
        st(J, 21, () => l(t), (lt) => lt.id, (lt, V) => {
          var ue = _w(), Te = I(ue);
          let We;
          var it = I(Te), tt = I(it, true);
          M(it);
          var qe = R(it, 2), Rt = I(qe);
          M(qe), M(Te), M(ue), ae((qt, $t, Vt) => {
            We = bt(Te, 1, "open svelte-1m9rd6u", null, We, {
              selected: l(N) === l(V).id
            }), de(Te, "aria-selected", l(N) === l(V).id), ie(tt, l(V).name), ie(Rt, `${qt ?? ""} \xB7 pop. ${$t ?? ""} \xB7 ${Vt ?? ""}`);
          }, [
            () => wl(l(V).month, l(V).year),
            () => Hi(l(V).population),
            () => _r(l(V).funds)
          ]), le("click", Te, () => B(l(V).id)), le("dblclick", Te, () => U(l(V).id)), z(lt, ue);
        }), M(J);
        var Qe = R(J, 2);
        {
          var ot = (lt) => {
            var V = Cw(), ue = I(V), Te = R(I(ue), 2), We = I(Te, true);
            M(Te);
            var it = R(Te, 2);
            {
              var tt = (Ge) => {
                const at = ne(() => l(T));
                var On = Mw(), pn = rt(On);
                {
                  var mn = (ct) => {
                    var Se = kw(), Wt = R(rt(Se)), sn = I(Wt, true);
                    M(Wt), ae((tn) => ie(sn, tn), [
                      () => Hi(l(at).city.score)
                    ]), z(ct, Se);
                  };
                  Ee(pn, (ct) => {
                    l(at).city.score !== void 0 && ct(mn);
                  });
                }
                var Xe = R(pn, 2);
                {
                  var cn = (ct) => {
                    var Se = xw(), Wt = R(rt(Se)), sn = I(Wt, true);
                    M(Wt), ae((tn) => ie(sn, tn), [
                      () => {
                        var _a3;
                        return ((_a3 = Zs.find((tn) => tn.value === l(at).city.level)) == null ? void 0 : _a3.label) ?? l(at).city.level;
                      }
                    ]), z(ct, Se);
                  };
                  Ee(Xe, (ct) => {
                    l(at).city.level !== void 0 && ct(cn);
                  });
                }
                var gn = R(Xe, 2);
                {
                  var en = (ct) => {
                    var Se = Tw(), Wt = R(rt(Se)), sn = I(Wt);
                    M(Wt), ae((tn) => ie(sn, `${tn ?? ""}${l(at).ui.paused ? ", paused" : ""}`), [
                      () => wi(l(at).ui.speed).label
                    ]), z(ct, Se);
                  };
                  Ee(gn, (ct) => {
                    var _a3;
                    ((_a3 = l(at).ui) == null ? void 0 : _a3.speed) && ct(en);
                  });
                }
                var bn = R(gn, 2);
                {
                  var vn = (ct) => {
                    var Se = Ew(), Wt = R(rt(Se)), sn = I(Wt, true);
                    M(Wt), ae(() => {
                      var _a3;
                      return ie(sn, ((_a3 = Gn[l(at).ui.tile_set]) == null ? void 0 : _a3.label) ?? l(at).ui.tile_set);
                    }), z(ct, Se);
                  };
                  Ee(bn, (ct) => {
                    var _a3;
                    ((_a3 = l(at).ui) == null ? void 0 : _a3.tile_set) !== void 0 && ct(vn);
                  });
                }
                var Wn = R(bn, 2);
                {
                  var nr = (ct) => {
                    var Se = Aw(), Wt = R(rt(Se)), sn = I(Wt, true);
                    M(Wt), ae((tn) => ie(sn, tn), [
                      () => {
                        var _a3;
                        return ((_a3 = _o(l(at).ui.overlay)) == null ? void 0 : _a3.label) ?? l(at).ui.overlay;
                      }
                    ]), z(ct, Se);
                  };
                  Ee(Wn, (ct) => {
                    var _a3;
                    ((_a3 = l(at).ui) == null ? void 0 : _a3.overlay) && ct(nr);
                  });
                }
                var pr = R(Wn, 2);
                {
                  var Sn = (ct) => {
                    var Se = Pw(), Wt = R(rt(Se)), sn = I(Wt, true);
                    M(Wt), ae((tn) => ie(sn, tn), [
                      () => Hi(l(at).messages.length)
                    ]), z(ct, Se);
                  };
                  Ee(pr, (ct) => {
                    var _a3;
                    ((_a3 = l(at).messages) == null ? void 0 : _a3.length) && ct(Sn);
                  });
                }
                z(Ge, On);
              };
              Ee(it, (Ge) => {
                l(T) && Ge(tt);
              });
            }
            M(ue);
            var qe = R(ue, 2), Rt = I(qe), qt = R(Rt, 2), $t = R(qt, 2), Vt = R($t, 2);
            M(qe), M(V), ae((Ge) => {
              ie(We, Ge), de(qt, "title", `Save the game as it is now over ${l(C).name ?? ""}`);
            }, [
              () => new Date(l(C).savedAt).toLocaleString()
            ]), le("click", Rt, () => U(l(C).id)), le("click", qt, () => A(l(C))), le("click", $t, () => H(l(C).id)), le("click", Vt, Q), z(lt, V);
          };
          Ee(Qe, (lt) => {
            l(C) && lt(ot);
          });
        }
        z(ee, me);
      }, nt = (ee) => {
        var me = Iw();
        z(ee, me);
      };
      Ee(we, (ee) => {
        l(t).length ? ee(Ve) : ee(nt, -1);
      });
    }
    M($e);
    var kt = R($e, 2), pt = R(I(kt), 2), Ke = I(pt);
    tp(Ke, () => {
      var ee = I(Ke), me = Fw(), J = rt(me);
      J.value = J.__value = "";
      var Qe = R(J);
      st(Qe, 21, () => l(f), (lt) => lt.path, (lt, V) => {
        var ue = Ow(), Te = I(ue, true);
        M(ue);
        var We = {};
        ae(() => {
          ie(Te, l(V).name), We !== (We = l(V).path) && (ue.value = (ue.__value = l(V).path) ?? "");
        }), z(lt, ue);
      }), M(Qe);
      var ot = R(Qe, 2);
      st(ot, 21, () => l(b), (lt) => lt.path, (lt, V) => {
        var ue = Lw(), Te = I(ue, true);
        M(ue);
        var We = {};
        ae(() => {
          ie(Te, l(V).name), We !== (We = l(V).path) && (ue.value = (ue.__value = l(V).path) ?? "");
        }), z(lt, ue);
      }), M(ot), z(ee, me);
    });
    var Ye = R(Ke, 2);
    M(pt), M(kt);
    var Ne = R(kt, 2);
    {
      var Ct = (ee) => {
        var me = Nw(), J = I(me, true);
        M(me), ae(() => ie(J, l(i))), z(ee, me);
      };
      Ee(Ne, (ee) => {
        l(i) && ee(Ct);
      });
    }
    M(Re), ae(() => de(Fe, "placeholder", q.cityName || "My City")), np(Fe, () => l(r), (ee) => F(r, ee)), le("click", Y, E), le("click", W, ce), le("click", se, re), le("click", ve, () => {
      var _a3;
      return (_a3 = l(o)) == null ? void 0 : _a3.click();
    }), le("change", Me, (ee) => {
      var _a3;
      return te((_a3 = ee.currentTarget.files) == null ? void 0 : _a3[0]);
    }), le("change", Ke, () => Oe(l(c))), Qh(Ke, () => l(c), (ee) => F(c, ee)), le("click", Ye, ke), z(n, Re), _t();
  }
  Qt([
    "click",
    "change",
    "dblclick"
  ]);
  const hi = {
    helicopter: 2,
    monster: 5,
    tornado: 6
  }, Bw = {
    21: hi.monster,
    22: hi.tornado,
    41: hi.helicopter
  }, $w = (n) => Bw[n.index] ?? null, Jd = (n) => n.important || up.has(n.index), Ww = (n) => du.has(n.index), Ri = () => q.messageLog.filter(Jd), wr = Ft({
    at: null
  }), Dn = {
    get list() {
      return Ri();
    },
    get index() {
      const n = Ri().length;
      return wr.at === null ? n - 1 : Math.min(wr.at, n - 1);
    },
    get current() {
      return Ri()[this.index] ?? null;
    },
    get following() {
      return wr.at === null;
    },
    previous() {
      const n = this.index;
      n > 0 && (wr.at = n - 1);
    },
    next() {
      const n = this.index, e = Ri().length;
      wr.at = n + 1 >= e - 1 ? null : n + 1;
    },
    newest() {
      wr.at = null;
    },
    hold(n) {
      n >= 0 && (wr.at = n);
    },
    show(n) {
      const e = Ri();
      for (let t = e.length - 1; t >= 0; t--) if (e[t].index === n) return wr.at = t === e.length - 1 ? null : t, true;
      return false;
    }
  };
  var zw = Z('<button type="button" class="svelte-1dqtq2z"> </button>'), Hw = Z('<div data-panel-body="disasters"><section class="group"><h3 class="group-title">Do not click!</h3> <div class="indent buttons svelte-1dqtq2z"></div></section> <label class="check svelte-1dqtq2z"><input type="checkbox"/> Disasters also happen on their own</label></div>');
  function Vw(n, e) {
    St(e, true);
    const t = ne(() => {
      var _a3;
      q.optionsRevision;
      const w = (_a3 = q.attachedSimulator) == null ? void 0 : _a3.micropolis;
      return w ? Du.disasters.get(w) : false;
    }), r = {
      monster: 21,
      tornado: 22
    };
    async function i(w) {
      var _a3;
      const y = await Bt.dispatch(`disaster.${w}`, {
        source: "panel"
      });
      if (y.handled !== false) {
        const k = q.messageX, _ = q.messageY;
        k >= 0 && _ >= 0 && q.panMapTo(k, _, true), Ji("notice");
        return;
      }
      if ((_a3 = y.data) == null ? void 0 : _a3.busy) {
        Mm(), r[w] !== void 0 && Dn.show(r[w]) && Ji("notice"), Tt.setLastToolFeedback(y.message ?? null);
        return;
      }
      y.message && (Cu(), Tt.setLastToolFeedback(y.message));
    }
    async function o(w) {
      await Bt.dispatch("options.set", {
        source: "panel",
        args: {
          option: "disasters",
          on: w
        }
      }), q.bumpOptions();
    }
    var c = Hw(), d = I(c), h = R(I(d), 2);
    st(h, 21, () => Bu, (w) => w.id, (w, y) => {
      var k = zw(), _ = I(k, true);
      M(k), ae(() => ie(_, l(y).label)), le("click", k, () => i(l(y).id)), z(w, k);
    }), M(h), M(d);
    var f = R(d, 2), b = I(f);
    rn(b), Cn(), M(f), M(c), ae(() => Ln(b, l(t))), le("change", b, (w) => o(w.currentTarget.checked)), z(n, c), _t();
  }
  Qt([
    "click",
    "change"
  ]);
  var Yw = Z('<label class="check svelte-1kbrrw1"><input type="checkbox"/> <span> </span></label>'), qw = Z("<option> </option>"), jw = Z('<label class="check svelte-1kbrrw1"><input type="radio" name="game-level"/> </label>'), Gw = Z('<div data-panel-body="options"><section class="group"><h3 class="group-title">Options</h3> <div class="indent list svelte-1kbrrw1"></div></section> <section class="group"><h3 class="group-title">Tile set</h3> <div class="indent"><select aria-label="Tile set" class="svelte-1kbrrw1"></select> <span class="keys svelte-1kbrrw1"><kbd class="svelte-1kbrrw1">-</kbd> <kbd class="svelte-1kbrrw1">=</kbd></span></div></section> <section class="group"><h3 class="group-title">Game level</h3> <div class="indent levels svelte-1kbrrw1" role="radiogroup" aria-label="Game level"></div></section></div>');
  function Xw(n, e) {
    St(e, true);
    const t = ne(() => {
      var _a3;
      q.optionsRevision, q.gameLevel;
      const _ = (_a3 = q.attachedSimulator) == null ? void 0 : _a3.micropolis;
      return {
        on: Object.fromEntries(Js.map((m) => [
          m.id,
          _ ? m.get(_) : false
        ])),
        level: q.gameLevel
      };
    });
    async function r(_, m) {
      await Bt.dispatch("options.set", {
        source: "panel",
        args: {
          option: _,
          on: m
        }
      }), q.bumpOptions();
    }
    async function i(_) {
      await Bt.dispatch("options.level", {
        source: "panel",
        args: {
          level: _.toLowerCase()
        }
      }), q.syncFromEngine();
    }
    var o = Gw(), c = I(o), d = R(I(c), 2);
    st(d, 21, () => Js, (_) => _.id, (_, m) => {
      var S = Yw(), A = I(S);
      rn(A);
      var E = R(A, 2), N = I(E, true);
      M(E), M(S), ae(() => {
        de(S, "title", l(m).about), Ln(A, l(t).on[l(m).id]), ie(N, l(m).label);
      }), le("change", A, (T) => r(l(m).id, T.currentTarget.checked)), z(_, S);
    }), M(d), M(c);
    var h = R(c, 2), f = R(I(h), 2), b = I(f);
    st(b, 21, () => Gn, (_) => _.id, (_, m) => {
      var S = qw(), A = I(S, true);
      M(S);
      var E = {};
      ae(() => {
        ie(A, l(m).label), E !== (E = l(m).id) && (S.value = (S.__value = l(m).id) ?? "");
      }), z(_, S);
    }), M(b);
    var w;
    oo(b), Cn(2), M(f), M(h);
    var y = R(h, 2), k = R(I(y), 2);
    st(k, 21, () => Zs, (_) => _.value, (_, m) => {
      var S = jw(), A = I(S);
      rn(A);
      var E = R(A);
      M(S), ae(() => {
        Ln(A, l(t).level === l(m).value), ie(E, ` ${l(m).label ?? ""}`);
      }), le("change", A, () => i(l(m).label)), z(_, S);
    }), M(k), M(y), M(o), ae(() => {
      var _a3, _b2, _c2;
      w !== (w = (_a3 = Gn[q.tileSet]) == null ? void 0 : _a3.id) && (b.value = (b.__value = (_b2 = Gn[q.tileSet]) == null ? void 0 : _b2.id) ?? "", Zi(b, (_c2 = Gn[q.tileSet]) == null ? void 0 : _c2.id));
    }), le("change", b, (_) => void Bt.dispatch("tile-set.set", {
      source: "panel",
      args: {
        set: _.currentTarget.value
      }
    })), z(n, o), _t();
  }
  Qt([
    "change"
  ]);
  var Kw = Z("<span> </span>"), Jw = Z('<div data-panel-body="speed"><section class="group"><h3 class="group-title">Speed</h3> <label class="indent speed svelte-pp38xc"><span class="name"> </span> <span class="rate svelte-pp38xc" title="Simulation steps a second"> </span> <kbd title="Its key" class="svelte-pp38xc"> </kbd> <input type="range" min="0" step="1" class="svelte-pp38xc"/> <span class="notches svelte-pp38xc" aria-hidden="true"></span></label></section> <label class="pause svelte-pp38xc"><input type="checkbox"/> Pause <kbd class="svelte-pp38xc">0</kbd></label></div>');
  function Zw(n, e) {
    St(e, true);
    const t = ne(() => wi(q.speedId)), r = ne(() => Fr.indexOf(l(t))), i = (N) => {
      const T = Fr[N];
      T && T.id !== q.speedId && Bt.dispatch(`sim.speed.${T.id}`, {
        source: "panel"
      });
    }, o = () => void Bt.dispatch("sim.toggle-pause", {
      source: "panel"
    });
    var c = Jw(), d = I(c), h = R(I(d), 2), f = I(h), b = I(f, true);
    M(f);
    var w = R(f, 2), y = I(w);
    M(w);
    var k = R(w, 2), _ = I(k, true);
    M(k);
    var m = R(k, 2);
    rn(m);
    var S = R(m, 2);
    st(S, 23, () => Fr, (N) => N.id, (N, T, C) => {
      var B = Kw();
      let Q;
      var U = I(B, true);
      M(B), ae(() => {
        de(B, "title", l(T).label), Q = bt(B, 1, "svelte-pp38xc", null, Q, {
          on: l(C) === l(r)
        }), ie(U, l(T).key);
      }), z(N, B);
    }), M(S), M(h), M(d);
    var A = R(d, 2), E = I(A);
    rn(E), Cn(2), M(A), M(c), ae((N) => {
      ie(b, l(t).label), ie(y, `${N ?? ""} steps/s`), ie(_, l(t).key), de(m, "max", Fr.length - 1), zr(m, l(r)), de(m, "aria-valuetext", l(t).label), Ln(E, q.simPaused);
    }, [
      () => Math.round(cu(l(t)))
    ]), le("input", m, (N) => i(Number(N.currentTarget.value))), le("change", E, o), z(n, c), _t();
  }
  Qt([
    "input",
    "change"
  ]);
  const Qw = [
    "Crime",
    "Pollution",
    "Housing costs",
    "Taxes",
    "Traffic",
    "Unemployment",
    "Fires"
  ], eb = [
    "Village",
    "Town",
    "City",
    "Capital",
    "Metropolis",
    "Megalopolis"
  ], tb = [
    "Easy",
    "Medium",
    "Hard"
  ], Kc = (n) => (n == null ? void 0 : n.value) ?? Number(n);
  function nb() {
    var _a3;
    q.evaluationRevision, q.cityPop, q.cityScore;
    const n = ((_a3 = q.attachedSimulator) == null ? void 0 : _a3.micropolis) ?? null;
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
        name: Qw[o] ?? `Problem ${o}`,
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
      cityClass: eb[Kc(n.cityClass)] ?? "",
      gameLevel: tb[Kc(n.gameLevel)] ?? "",
      score: n.cityScore,
      scoreChange: n.cityScoreDelta
    };
  }
  var rb = Z("<dt> </dt> <dd> </dd>", 1), ib = Z('<dl class="rows"></dl>'), sb = Z('<p class="none">No complaints yet.</p>'), ob = Z('<div data-panel-body="evaluation"><section class="group"><h3 class="group-title">Public opinion</h3> <p class="question indent">Is the mayor doing a good job?</p> <dl class="rows"><dt>Yes</dt> <dd> </dd> <dt>No</dt> <dd> </dd></dl></section> <section class="group"><h3 class="group-title">Worst problems</h3> <!></section> <section class="group"><h3 class="group-title">Statistics</h3> <dl class="rows"><dt>Population</dt> <dd> </dd> <dt>Net migration</dt> <dd> </dd> <dt>Assessed value</dt> <dd> </dd> <dt>Category</dt> <dd> </dd> <dt>Game level</dt> <dd> </dd></dl></section> <section class="group"><h3 class="group-title">Score</h3> <dl class="rows"><dt>Overall</dt> <dd> </dd> <dt>Annual change</dt> <dd> </dd></dl></section></div>');
  function ab(n, e) {
    St(e, true);
    const t = ne(nb);
    var r = ob(), i = I(r), o = R(I(i), 4), c = R(I(o), 2), d = I(c);
    M(c);
    var h = R(c, 4), f = I(h);
    M(h), M(o), M(i);
    var b = R(i, 2), w = R(I(b), 2);
    {
      var y = (ye) => {
        var be = ib();
        st(be, 21, () => l(t).problems, (Fe) => Fe.name, (Fe, he) => {
          var Y = rb(), W = rt(Y), se = I(W, true);
          M(W);
          var ve = R(W, 2), Me = I(ve);
          M(ve), ae(() => {
            ie(se, l(he).name), ie(Me, `${l(he).percent ?? ""}%`);
          }), z(Fe, Y);
        }), M(be), z(ye, be);
      }, k = (ye) => {
        var be = sb();
        z(ye, be);
      };
      Ee(w, (ye) => {
        l(t).problems.length ? ye(y) : ye(k, -1);
      });
    }
    M(b);
    var _ = R(b, 2), m = R(I(_), 2), S = R(I(m), 2), A = I(S, true);
    M(S);
    var E = R(S, 4);
    let N;
    var T = I(E, true);
    M(E);
    var C = R(E, 4), B = I(C, true);
    M(C);
    var Q = R(C, 4), U = I(Q, true);
    M(Q);
    var j = R(Q, 4), H = I(j, true);
    M(j), M(m), M(_);
    var ce = R(_, 2), re = R(I(ce), 2), te = R(I(re), 2), Oe = I(te, true);
    M(te);
    var ke = R(te, 4);
    let Re;
    var pe = I(ke, true);
    M(ke), M(re), M(ce), M(r), ae((ye, be, Fe, he, Y) => {
      ie(d, `${l(t).yes ?? ""}%`), ie(f, `${l(t).no ?? ""}%`), ie(A, ye), N = bt(E, 1, "", null, N, {
        positive: l(t).migration > 0,
        negative: l(t).migration < 0
      }), ie(T, be), ie(B, Fe), ie(U, l(t).cityClass), ie(H, l(t).gameLevel), ie(Oe, he), Re = bt(ke, 1, "", null, Re, {
        positive: l(t).scoreChange > 0,
        negative: l(t).scoreChange < 0
      }), ie(pe, Y);
    }, [
      () => Hi(l(t).population),
      () => Oc(l(t).migration),
      () => _r(l(t).assessedValue),
      () => Hi(l(t).score),
      () => Oc(l(t).scoreChange)
    ]), z(n, r), _t();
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
  ], lb = {
    ten: "10 years",
    "hundred-twenty": "120 years"
  }, cb = {
    ten: 0,
    "hundred-twenty": 1
  }, Jc = [
    "res",
    "com",
    "ind"
  ];
  function ub(n) {
    var _a3;
    q.historyRevision, q.cityTime;
    const e = ((_a3 = q.attachedSimulator) == null ? void 0 : _a3.micropolis) ?? null;
    if (!e) return [];
    const t = /* @__PURE__ */ new Map();
    for (const o of tl) {
      const c = e.getHistorySeries(o.type, cb[n]);
      t.set(o.id, c.slice().reverse());
    }
    const r = Math.max(...Jc.flatMap((o) => t.get(o))), i = r > 128 ? 128 / r : 1;
    return tl.map((o) => {
      const c = Jc.includes(o.id) ? i : 1;
      return {
        info: o,
        values: t.get(o.id).map((d) => Math.max(0, Math.min(255, d * c)) / 256)
      };
    });
  }
  var db = Z('<label class="svelte-13wj123"><input type="radio" name="graph-scale"/> </label>'), fb = Zn('<line x1="0" stroke="#a0a0a0" stroke-width="0.5" vector-effect="non-scaling-stroke"></line>'), hb = Zn('<polyline fill="none" stroke-width="2" vector-effect="non-scaling-stroke"></polyline>'), pb = Z('<label class="key svelte-13wj123"><input type="checkbox"/> <span class="swatch svelte-13wj123"></span> </label>'), mb = Z('<div class="graph svelte-13wj123" data-panel-body="graph"><div class="scales svelte-13wj123" role="radiogroup" aria-label="Time span"></div> <svg preserveAspectRatio="none" role="img" aria-label="City history graph" class="svelte-13wj123"><rect fill="#bfbfbf"></rect><!><!></svg> <div class="legend svelte-13wj123"></div></div>');
  function gb(n, e) {
    St(e, true);
    let t = X("ten"), r = Ft({
      res: true,
      com: true,
      ind: true,
      money: true,
      crime: true,
      pollution: true
    });
    const i = ne(() => ub(l(t))), o = 240, c = 128;
    function d(m) {
      const S = m.length > 1 ? o / (m.length - 1) : o;
      return m.map((A, E) => `${(E * S).toFixed(1)},${(c - A * c).toFixed(1)}`).join(" ");
    }
    var h = mb(), f = I(h);
    st(f, 21, () => Object.entries(lb), ([m, S]) => m, (m, S) => {
      var A = ne(() => Wh(l(S), 2));
      let E = () => l(A)[0], N = () => l(A)[1];
      var T = db(), C = I(T);
      rn(C);
      var B = R(C);
      M(T), ae(() => {
        zr(C, E()), Ln(C, l(t) === E()), ie(B, ` ${N() ?? ""}`);
      }), le("change", C, () => F(t, E(), true)), z(m, T);
    }), M(f);
    var b = R(f, 2);
    de(b, "viewBox", "0 0 240 128");
    var w = I(b);
    de(w, "width", o), de(w, "height", c);
    var y = R(w);
    st(y, 16, () => [
      0.25,
      0.5,
      0.75
    ], (m) => m, (m, S) => {
      var A = fb();
      de(A, "x2", o), ae(() => {
        de(A, "y1", c * S), de(A, "y2", c * S);
      }), z(m, A);
    });
    var k = R(y);
    st(k, 17, () => l(i), (m) => m.info.id, (m, S) => {
      var A = In(), E = rt(A);
      {
        var N = (T) => {
          var C = hb();
          ae((B) => {
            de(C, "points", B), de(C, "stroke", l(S).info.colour);
          }, [
            () => d(l(S).values)
          ]), z(T, C);
        };
        Ee(E, (T) => {
          r[l(S).info.id] && T(N);
        });
      }
      z(m, A);
    }), M(b);
    var _ = R(b, 2);
    st(_, 21, () => tl, (m) => m.id, (m, S) => {
      var A = pb(), E = I(A);
      rn(E);
      var N = R(E, 2);
      let T;
      var C = R(N);
      M(A), ae(() => {
        Ln(E, r[l(S).id]), T = Lt(N, "", T, {
          background: l(S).colour
        }), ie(C, ` ${l(S).label ?? ""}`);
      }), le("change", E, (B) => r[l(S).id] = B.currentTarget.checked), z(m, A);
    }), M(_), M(h), z(n, h), _t();
  }
  Qt([
    "change"
  ]);
  var vb = Z('<button type="button" class="text place svelte-61lacj" title="Go there"> </button>'), yb = Z('<span class="text svelte-61lacj"> </span>'), wb = Z('<li><span class="when svelte-61lacj"> </span> <!></li>'), bb = Z('<ol class="svelte-61lacj"></ol>'), Sb = Z('<p class="none svelte-61lacj">No messages yet.</p>'), _b = Z('<div class="messages svelte-61lacj" data-panel-body="messages"><!></div>');
  function kb(n, e) {
    St(e, true);
    const t = ne(() => [
      ...q.messageLog
    ].reverse());
    var r = _b(), i = I(r);
    {
      var o = (d) => {
        var h = bb();
        st(h, 23, () => l(t), (f, b) => l(t).length - b, (f, b) => {
          var w = wb();
          let y;
          var k = I(w), _ = I(k, true);
          M(k);
          var m = R(k, 2);
          {
            var S = (E) => {
              var N = vb(), T = I(N, true);
              M(N), ae((C) => ie(T, C), [
                () => ji(l(b).index)
              ]), le("click", N, () => q.panMapTo(l(b).x, l(b).y, true)), z(E, N);
            }, A = (E) => {
              var N = yb(), T = I(N, true);
              M(N), ae((C) => ie(T, C), [
                () => ji(l(b).index)
              ]), z(E, N);
            };
            Ee(m, (E) => {
              l(b).x >= 0 && l(b).y >= 0 ? E(S) : E(A, -1);
            });
          }
          M(w), ae((E) => {
            y = bt(w, 1, "svelte-61lacj", null, y, {
              important: l(b).important
            }), ie(_, E);
          }, [
            () => wl(l(b).month, l(b).year)
          ]), z(f, w);
        }), M(h), z(d, h);
      }, c = (d) => {
        var h = Sb();
        z(d, h);
      };
      Ee(i, (d) => {
        l(t).length ? d(o) : d(c, -1);
      });
    }
    M(r), z(n, r), _t();
  }
  Qt([
    "click"
  ]);
  const xb = "" + new URL("../assets/tilessm.CqZprp4v.png", import.meta.url).href;
  var Tb = Z("<option> </option>"), Eb = Z('<span class="swatch svelte-6tafd5" title="Falling"></span>'), Ab = Z('<span class="swatch svelte-6tafd5" title="More of it, more of these pixels"></span> <!>', 1), Pb = Z('<div data-panel-body="map" class="map-panel svelte-6tafd5"><label class="choose svelte-6tafd5"><span>Overlay:</span> <button type="button" class="pie-button svelte-6tafd5" title="Choose an overlay from a pie menu" aria-label="Choose an overlay from a pie menu">\u{1F967}</button> <select class="svelte-6tafd5"><option>None</option><!></select> <!></label> <div class="map svelte-6tafd5" role="img" aria-label="The whole city; press or drag to move the map there"><canvas></canvas> <canvas class="over svelte-6tafd5"></canvas></div></div> <!>', 1);
  function Mb(n, e) {
    St(e, true);
    const t = Wi({
      count: 10,
      first: 0,
      clockwise: true,
      label: "Overlay"
    }, [
      ...$s.slice(0, 5).map((V) => ({
        label: V.label,
        action: V.id
      })),
      {
        label: "None",
        action: ""
      },
      ...$s.slice(5).map((V) => ({
        label: V.label,
        action: V.id
      }))
    ]);
    let r = X(null), i = X(true);
    function o(V) {
      V.preventDefault(), F(i, true), F(r, {
        x: V.clientX,
        y: V.clientY
      }, true);
    }
    function c(V) {
      if (V.key !== "Enter" && V.key !== " ") return;
      V.preventDefault();
      const ue = V.currentTarget.getBoundingClientRect();
      F(i, false), F(r, {
        x: ue.left + ue.width / 2,
        y: ue.top + ue.height / 2
      }, true);
    }
    function d(V, ue) {
      F(r, null), hl(), typeof (ue == null ? void 0 : ue.action) == "string" && Ja(ue.action);
    }
    function h() {
      F(r, null), pl();
    }
    const f = 3, b = 1023, w = 250, y = 100;
    let k = X(null), _ = X(null), m = X(null), S = X(120), A = X(100), E = X(Ft({
      left: 0,
      top: 0,
      width: 0,
      height: 0
    }));
    const N = ne(() => _o(or.id));
    let T = null, C = 0, B = null;
    async function Q() {
      const V = new Image();
      V.src = xb, await V.decode();
      const ue = document.createElement("canvas");
      ue.width = V.width, ue.height = V.height;
      const Te = ue.getContext("2d");
      Te.drawImage(V, 0, 0);
      const We = new Uint32Array(Te.getImageData(0, 0, V.width, V.height).data.buffer);
      C = Math.floor(V.height / f), T = new Uint32Array(C * f * f);
      for (let it = 0; it < C; it++) for (let tt = 0; tt < f; tt++) for (let qe = 0; qe < f; qe++) T[it * 9 + tt * f + qe] = We[(it * f + tt) * V.width + qe];
    }
    function U() {
      const V = q.memory.mapU16, ue = q.memory.bounds();
      if (!V || !ue || !T || !l(_)) return;
      (ue.w !== l(S) || ue.h !== l(A)) && (F(S, ue.w, true), F(A, ue.h, true));
      const Te = l(S) * f, We = l(A) * f;
      (!B || B.width !== Te || B.height !== We) && (B = new ImageData(Te, We));
      const it = new Uint32Array(B.data.buffer);
      for (let tt = 0; tt < l(S); tt++) for (let qe = 0; qe < l(A); qe++) {
        let Rt = V[tt * l(A) + qe] & b;
        Rt >= C && (Rt = 0);
        const qt = Rt * 9, $t = qe * f * Te + tt * f;
        for (let Vt = 0; Vt < f; Vt++) for (let Ge = 0; Ge < f; Ge++) it[$t + Vt * Te + Ge] = T[qt + Vt * f + Ge];
      }
      (l(_).width !== Te || l(_).height !== We) && (l(_).width = Te, l(_).height = We, j()), l(_).getContext("2d").putImageData(B, 0, 0);
    }
    function j() {
      if (!l(k) || !l(_) || !l(m) || !l(_).width) return;
      const V = l(k).getBoundingClientRect(), ue = Math.min(V.width / l(_).width, V.height / l(_).height), Te = l(_).width * ue, We = l(_).height * ue;
      F(E, {
        left: (V.width - Te) / 2,
        top: (V.height - We) / 2,
        width: Te,
        height: We
      }, true), F(pe, ue < 1);
      const it = window.devicePixelRatio || 1, tt = Math.max(1, Math.round(Te * it)), qe = Math.max(1, Math.round(We * it));
      (l(m).width !== tt || l(m).height !== qe) && (l(m).width = tt, l(m).height = qe), Re();
    }
    let H = null, ce = null, re = null, te = 2654435769;
    function Oe() {
      return te ^= te << 13, te ^= te >>> 17, te ^= te << 5, (te >>> 0) / 4294967296;
    }
    function ke() {
      var _a3;
      const V = (_a3 = q.simulator) == null ? void 0 : _a3.micropolis;
      if (!l(N) || !(V == null ? void 0 : V.getDataMap)) {
        H = null;
        return;
      }
      const ue = V.getDataMap(l(N).which);
      (ue == null ? void 0 : ue.data) && (ce = {
        data: [],
        blockSize: ue.blockSize,
        width: ue.width,
        height: ue.height
      }, H = cw(l(N), ue));
    }
    function Re() {
      if (!l(m) || !l(m).width) return;
      const V = l(m).getContext("2d"), ue = l(m).width, Te = l(m).height;
      if (V.clearRect(0, 0, ue, Te), l(N) && H && ce) {
        (!re || re.width !== ue || re.height !== Te) && (re = new ImageData(ue, Te));
        const $t = new Uint32Array(re.data.buffer);
        $t.fill(0);
        const Vt = Yc(l(N).color), Ge = Yc(l(N).negative ?? l(N).color), at = ce.blockSize, On = ce.height, pn = l(S) / ue, mn = l(A) / Te;
        for (let Xe = 0; Xe < Te; Xe++) {
          const cn = Math.floor((Xe + 0.5) * mn / at), gn = Xe * ue;
          for (let en = 0; en < ue; en++) {
            const bn = Math.floor((en + 0.5) * pn / at), vn = H[bn * On + cn];
            vn !== 0 && Oe() < Math.abs(vn) * uw && ($t[gn + en] = vn > 0 ? Vt : Ge);
          }
        }
        V.putImageData(re, 0, 0);
      }
      const We = q.mapView;
      if (We.w <= 0) return;
      const it = ue / l(S), tt = Te / l(A), qe = window.devicePixelRatio || 1, Rt = (We.x - We.w / 2) * it, qt = (We.y - We.h / 2) * tt;
      V.lineWidth = 2 * qe, V.strokeStyle = "rgba(0, 0, 0, 0.7)", V.strokeRect(Rt + qe, qt + qe, We.w * it, We.h * tt), V.lineWidth = 1.5 * qe, V.strokeStyle = "#ffffff", V.strokeRect(Rt, qt, We.w * it, We.h * tt);
    }
    Mt(() => {
      q.mapView, Re();
    }), Mt(() => {
      q.mapRevision, U(), ke();
    }), Mt(() => {
      or.id, ke(), Re();
    });
    let pe = X(false);
    Mt(() => {
      const V = q.quake;
      if (!(!V.strength || !l(k))) return gl(l(k), V.strength, V.at);
    }), Ar(() => {
      const V = new ResizeObserver(j);
      l(k) && V.observe(l(k));
      let ue = 0, Te = 0;
      return Q().then(() => {
        U(), ke(), j(), ue = window.setInterval(() => {
          U(), ke();
        }, w), Te = window.setInterval(() => {
          l(N) && Re();
        }, y);
      }), () => {
        clearInterval(ue), clearInterval(Te), V.disconnect();
      };
    });
    function ye(V) {
      if (!l(k) || l(E).width <= 0) return null;
      const ue = l(k).getBoundingClientRect(), Te = (V.clientX - ue.left - l(E).left) / l(E).width * l(S), We = (V.clientY - ue.top - l(E).top) / l(E).height * l(A);
      return [
        Math.max(0, Math.min(l(S), Te)),
        Math.max(0, Math.min(l(A), We))
      ];
    }
    function be(V) {
      V.preventDefault();
      const ue = Math.exp(-V.deltaY * (V.deltaMode === 1 ? 0.05 : 15e-4)), Te = Math.max(0.8, Math.min(1.25, ue));
      Bt.dispatch(Te > 1 ? "view.zoom-in" : "view.zoom-out", {
        source: "panel",
        args: {
          factor: Te
        }
      });
    }
    let Fe = false;
    function he(V) {
      const ue = ye(V);
      ue && q.panMapTo(ue[0], ue[1]);
    }
    function Y(V) {
      var _a3;
      V.button === 0 && (Fe = true, (_a3 = l(k)) == null ? void 0 : _a3.setPointerCapture(V.pointerId), he(V));
    }
    function W(V) {
      Fe && he(V);
    }
    function se(V) {
      var _a3;
      Fe = false, (_a3 = l(k)) == null ? void 0 : _a3.releasePointerCapture(V.pointerId);
    }
    var ve = Pb(), Me = rt(ve), $e = I(Me), we = R(I($e), 2), Ve = R(we, 2), nt = I(Ve);
    nt.value = nt.__value = "";
    var kt = R(nt);
    st(kt, 17, () => $s, (V) => V.id, (V, ue) => {
      var Te = Tb(), We = I(Te, true);
      M(Te);
      var it = {};
      ae(() => {
        ie(We, l(ue).label), it !== (it = l(ue).id) && (Te.value = (Te.__value = l(ue).id) ?? "");
      }), z(V, Te);
    }), M(Ve);
    var pt;
    oo(Ve);
    var Ke = R(Ve, 2);
    {
      var Ye = (V) => {
        var ue = Ab(), Te = rt(ue);
        let We;
        var it = R(Te, 2);
        {
          var tt = (qe) => {
            var Rt = Eb();
            let qt;
            ae(() => qt = Lt(Rt, "", qt, {
              background: l(N).negative
            })), z(qe, Rt);
          };
          Ee(it, (qe) => {
            l(N).negative && qe(tt);
          });
        }
        ae(() => We = Lt(Te, "", We, {
          background: l(N).color
        })), z(V, ue);
      };
      Ee(Ke, (V) => {
        l(N) && V(Ye);
      });
    }
    M($e);
    var Ne = R($e, 2);
    let Ct;
    var ee = I(Ne);
    let me;
    hn(ee, (V) => F(_, V), () => l(_));
    var J = R(ee, 2);
    let Qe;
    hn(J, (V) => F(m, V), () => l(m)), M(Ne), hn(Ne, (V) => F(k, V), () => l(k)), M(Me);
    var ot = R(Me, 2);
    {
      var lt = (V) => {
        yl(V, {
          get pie() {
            return t;
          },
          get at() {
            return l(r);
          },
          get pressed() {
            return l(i);
          },
          onchoose: d,
          oncancel: h,
          onhighlight: (ue, Te) => fl(Te)
        });
      };
      Ee(ot, (V) => {
        l(r) && V(lt);
      });
    }
    ae(() => {
      pt !== (pt = or.id) && (Ve.value = (Ve.__value = or.id) ?? "", Zi(Ve, or.id)), Ct = Lt(Ne, "", Ct, {
        "aspect-ratio": `${l(S) ?? ""} / ${l(A) ?? ""}`
      }), me = bt(ee, 1, "city svelte-6tafd5", null, me, {
        shrunk: l(pe)
      }), Qe = Lt(J, "", Qe, {
        left: `${l(E).left ?? ""}px`,
        top: `${l(E).top ?? ""}px`,
        width: `${l(E).width ?? ""}px`,
        height: `${l(E).height ?? ""}px`
      });
    }), le("pointerdown", we, o), le("contextmenu", we, (V) => V.preventDefault()), le("keydown", we, c), le("change", Ve, (V) => Ja(V.currentTarget.value)), le("pointerdown", Ne, Y), le("pointermove", Ne, W), le("pointerup", Ne, se), Kn("pointercancel", Ne, se), Kn("wheel", Ne, be), z(n, ve), _t();
  }
  Qt([
    "pointerdown",
    "contextmenu",
    "keydown",
    "change",
    "pointermove",
    "pointerup"
  ]);
  var Cb = Z('<div class="sprite-smoke svelte-1mg280h"></div>'), Rb = Z('<div class="sprite-sheet svelte-1mg280h"></div>');
  function Zd(n, e) {
    St(e, true);
    const t = ne(() => nv(e.viewport, e.instance)), r = ne(() => uo(e.instance.packId, e.instance.manifestId)), i = ne(() => {
      var _a3, _b2;
      return ((_a3 = l(r)) == null ? void 0 : _a3.frames.find((f) => f.index === e.instance.frame)) ?? ((_b2 = l(r)) == null ? void 0 : _b2.frames[0]);
    }), o = ne(() => e.instance.manifestId === ml);
    var c = In(), d = rt(c);
    {
      var h = (f) => {
        var b = In(), w = rt(b);
        {
          var y = (_) => {
            var m = Cb();
            let S;
            ae(() => S = Lt(m, "", S, {
              left: `${l(t).bounds.x + l(t).bounds.w * 0.25}px`,
              top: `${l(t).bounds.y + l(t).bounds.h * 0.25}px`,
              width: `${l(t).bounds.w * 0.5}px`,
              height: `${l(t).bounds.h * 0.5}px`,
              "background-color": e.instance.tint ?? "#ffffff",
              opacity: e.instance.opacity ?? 0.7,
              "z-index": e.instance.zIndex ?? 50
            })), z(_, m);
          }, k = (_) => {
            var m = Rb();
            let S;
            ae(() => {
              var _a3, _b2;
              return S = Lt(m, "", S, {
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
            }), z(_, m);
          };
          Ee(w, (_) => {
            l(o) ? _(y) : _(k, -1);
          });
        }
        z(f, b);
      };
      Ee(d, (f) => {
        l(t) && l(r) && f(h);
      });
    }
    z(n, c), _t();
  }
  var Ib = Z('<div class="head svelte-1qhr7s7"><button type="button" class="step svelte-1qhr7s7" title="Earlier notice">\u2039</button> <span class="count svelte-1qhr7s7"> </span> <button type="button" class="step svelte-1qhr7s7" title="Later notice">\u203A</button> <span class="when svelte-1qhr7s7"> </span></div> <p class="text svelte-1qhr7s7"> </p>', 1), Ob = Z('<p class="none">No notices yet. Disasters and other news show here, with a view of the place.</p>'), Lb = Z('<div class="sprites svelte-1qhr7s7" aria-hidden="true"></div>'), Fb = Z('<span class="follow svelte-1qhr7s7"> </span>'), Nb = Z('<div data-panel-body="notice" class="notice svelte-1qhr7s7"><!> <div><canvas aria-label="A live view of the place; press to take the map there" class="svelte-1qhr7s7"></canvas> <!> <!></div></div>');
  function Db(n, e) {
    St(e, true);
    const t = 16, r = 0, i = {
      23: r,
      42: 9,
      20: 18,
      21: 30,
      22: 30,
      41: 30
    }, o = 24, c = ne(() => Dn.current), d = ne(() => Dn.list.length), h = ne(() => Dn.index), f = ne(() => l(c) !== null && l(c).x >= 0 && l(c).y >= 0), b = ne(() => l(c) ? $w(l(c)) : null), w = ne(() => l(b) === hi.monster ? "the monster" : l(b) === hi.tornado ? "the tornado" : l(b) === hi.helicopter ? "the helicopter" : null);
    let y = X(null), k = X(null), _ = null, m = o, S = X(false);
    Mt(() => {
      const Y = l(c) ? i[l(c).index] ?? o : o;
      F(S, Y === r), l(S) || (m = Y), B(), Q();
    });
    let A = {
      x: 0,
      y: 0
    }, E = X(false), N = X(null);
    const T = ne(() => l(N) ? Gi() : []);
    function C() {
      if (l(b) === null) return null;
      const Y = Gi().find((Me) => Me.id.startsWith(`engine-${l(b)}-`));
      if (!Y) return null;
      const W = uo(Y.packId, Y.manifestId), se = (W == null ? void 0 : W.frameWidth) ?? 0, ve = (W == null ? void 0 : W.frameHeight) ?? 0;
      return [
        (Y.worldX - (Y.xHot ?? 0) + se / 2) / t,
        (Y.worldY - (Y.yHot ?? 0) + ve / 2) / t
      ];
    }
    function B() {
      var _a3;
      if (!_ || !l(k)) return;
      const Y = l(k).getBoundingClientRect();
      if (Y.width <= 0 || Y.height <= 0) return;
      const W = window.devicePixelRatio || 1;
      if (l(S)) {
        const Me = (_a3 = q.simulator) == null ? void 0 : _a3.micropolisengine, $e = (Me == null ? void 0 : Me.WORLD_W) ?? 120, we = (Me == null ? void 0 : Me.WORLD_H) ?? 100;
        m = Math.min(Y.width / $e, Y.height / we);
      }
      const se = Math.round(Y.width * W), ve = Math.round(Y.height * W);
      (l(k).width !== se || l(k).height !== ve) && (l(k).width = se, l(k).height = ve), _.setScreenSize(Y.width, Y.height, W, false), _.zoomTo(m * W / (_.atlasTileWidth * 4)), Sr(_, false);
    }
    function Q() {
      const Y = q.simulator;
      if (!_ || !Y || !l(f) || !l(c) || !Y.syncMapViews()) return;
      _.mapData = Y.mapData, _.mopData = Y.mopData;
      const W = C();
      F(E, W !== null);
      const se = Y.micropolisengine;
      A = W ? {
        x: W[0],
        y: W[1]
      } : l(S) && se ? {
        x: se.WORLD_W / 2,
        y: se.WORLD_H / 2
      } : {
        x: l(c).x + 0.5,
        y: l(c).y + 0.5
      }, _.panTo(A.x, A.y), _.render();
      const ve = l(k).getBoundingClientRect(), Me = m / t, $e = A.x * t, we = A.y * t;
      F(N, {
        zoom: Me,
        tileWidth: 1,
        tileHeight: 1,
        worldPixelToScreen: ([Ve, nt]) => [
          (Ve - $e) * Me + ve.width / 2,
          (nt - we) * Me + ve.height / 2
        ]
      }, true);
    }
    let U = Dn.list.length;
    Mt(() => {
      const Y = Dn.list;
      Y.length > U && Y.slice(U).some(Ww) ? Dn.newest() : Y.length > U && Dn.following && Dn.hold(U - 1), U = Y.length;
    }), Mt(() => {
      const Y = q.quake;
      if (!(!Y.strength || !l(y))) return gl(l(y), Y.strength, Y.at);
    }), Ar(() => {
      let Y = 0, W = 0, se = false;
      const ve = new ResizeObserver(() => {
        B(), Q();
      });
      l(y) && ve.observe(l(y));
      let Me = false;
      async function $e() {
        const Ve = q.simulator, nt = Ve == null ? void 0 : Ve.micropolisengine;
        if (!l(k) || !Ve || !nt || !Ve.syncMapViews()) return;
        Me = true;
        const kt = bu(l(k), {
          prefer: [
            "canvas"
          ]
        });
        kt && (await kt.renderer.initialize(l(k), kt.context, Ve.mapData, Ve.mopData, nt.WORLD_W, nt.WORLD_H, t, t, [
          $u
        ]), !se && (_ = kt.renderer, B()));
      }
      const we = (Ve) => {
        !_ && !Me && $e(), _ && Ve - W > 50 && (W = Ve, Q()), Y = requestAnimationFrame(we);
      };
      return Y = requestAnimationFrame(we), () => {
        se = true, cancelAnimationFrame(Y), ve.disconnect();
      };
    });
    function j() {
      q.panMapTo(A.x, A.y, true);
    }
    function H(Y) {
      Y.preventDefault(), F(S, false), m = Math.max(2, Math.min(64, m * (Y.deltaY > 0 ? 0.9 : 1.1))), B(), Q();
    }
    var ce = Nb(), re = I(ce);
    {
      var te = (Y) => {
        var W = Ib(), se = rt(W), ve = I(se), Me = R(ve, 2), $e = I(Me);
        M(Me);
        var we = R(Me, 2), Ve = R(we, 2), nt = I(Ve, true);
        M(Ve), M(se);
        var kt = R(se, 2), pt = I(kt, true);
        M(kt), ae((Ke, Ye) => {
          ve.disabled = l(h) <= 0, ie($e, `${l(h) + 1} of ${l(d) ?? ""}`), we.disabled = l(h) >= l(d) - 1, ie(nt, Ke), ie(pt, Ye);
        }, [
          () => wl(l(c).month, l(c).year),
          () => ji(l(c).index)
        ]), le("click", ve, () => Dn.previous()), le("click", we, () => Dn.next()), z(Y, W);
      }, Oe = (Y) => {
        var W = Ob();
        z(Y, W);
      };
      Ee(re, (Y) => {
        l(c) ? Y(te) : Y(Oe, -1);
      });
    }
    var ke = R(re, 2);
    let Re;
    var pe = I(ke);
    hn(pe, (Y) => F(k, Y), () => l(k));
    var ye = R(pe, 2);
    {
      var be = (Y) => {
        var W = Lb();
        st(W, 21, () => l(T), (se) => se.id, (se, ve) => {
          Zd(se, {
            get instance() {
              return l(ve);
            },
            get viewport() {
              return l(N);
            }
          });
        }), M(W), z(Y, W);
      };
      Ee(ye, (Y) => {
        l(N) && Y(be);
      });
    }
    var Fe = R(ye, 2);
    {
      var he = (Y) => {
        var W = Fb(), se = I(W, true);
        M(W), ae((ve) => ie(se, ve), [
          () => l(E) ? `Following ${l(w)}` : `${l(w)[0].toUpperCase()}${l(w).slice(1)} is gone`
        ]), z(Y, W);
      };
      Ee(Fe, (Y) => {
        l(w) && Y(he);
      });
    }
    M(ke), hn(ke, (Y) => F(y, Y), () => l(y)), M(ce), ae(() => Re = bt(ke, 1, "view svelte-1qhr7s7", null, Re, {
      hidden: !l(f)
    })), le("pointerdown", pe, j), Kn("wheel", pe, H), z(n, ce), _t();
  }
  Qt([
    "click",
    "pointerdown"
  ]);
  var Ub = Z("<option> </option>"), Bb = Z('<select class="voice svelte-gb7ov"><option> </option><!></select>');
  function $b(n, e) {
    St(e, true);
    let t = yt(e, "sample", 3, ""), r = yt(e, "yours", 3, false);
    Ar(Vr);
    function i(h) {
      r() ? om(h) : rm(h), speechSynthesis.cancel();
      const f = t() || (r() ? "This is how you will sound." : "This is how the Machine Room will sound.");
      speechSynthesis.speak(r() ? lm(f) : co(f));
    }
    var o = In(), c = rt(o);
    {
      var d = (h) => {
        var f = Bb(), b = I(f), w = I(b);
        M(b), b.value = b.__value = "";
        var y = R(b);
        st(y, 17, () => wt.voices, (_) => _.voiceURI, (_, m) => {
          var S = Ub(), A = I(S);
          M(S);
          var E = {};
          ae(() => {
            ie(A, `${l(m).name ?? ""}${l(m).localService ? "" : " (online)"}`), E !== (E = l(m).name) && (S.value = (S.__value = l(m).name) ?? "");
          }), z(_, S);
        }), M(f);
        var k;
        oo(f), ae((_) => {
          de(f, "aria-label", r() ? "Your voice" : "Voice"), de(f, "title", r() ? "The voice that says what you type, when the machine reads aloud" : "The voice the Machine Room speaks with, on every page"), ie(w, `Default (${_ ?? ""})`), k !== (k = r() ? wt.you : wt.name) && (f.value = (f.__value = r() ? wt.you : wt.name) ?? "", Zi(f, r() ? wt.you : wt.name));
        }, [
          () => r() ? sm() : im()
        ]), le("change", f, (_) => i(_.currentTarget.value)), z(h, f);
      };
      Ee(c, (h) => {
        wt.voices.length && h(d);
      });
    }
    z(n, o), _t();
  }
  Qt([
    "change"
  ]);
  var Wb = Z('<label class="svelte-1vahjyp"> <input type="range" class="svelte-1vahjyp"/> <output class="svelte-1vahjyp"> </output></label>'), zb = Z('<span class="tone svelte-1vahjyp" role="group" aria-label="Volume, speed and pitch"></span>');
  function Hb(n, e) {
    St(e, false), Ar(Vr);
    const t = Object.keys($r);
    function r() {
      const o = speechSynthesis.speaking || speechSynthesis.pending;
      o && speechSynthesis.cancel();
      const c = () => speechSynthesis.speak(co("This is how the Machine Room will sound."));
      o ? setTimeout(c, 30) : c();
    }
    lu();
    var i = zb();
    st(i, 5, () => t, (o) => o, (o, c) => {
      const d = zh(() => $r[l(c)]);
      var h = Wb(), f = I(h), b = R(f);
      rn(b);
      var w = R(b, 2), y = I(w, true);
      M(w), M(h), ae((k) => {
        de(h, "title", `${l(d).label ?? ""} of every voice, ${l(d).min ?? ""} to ${l(d).max ?? ""}; ${l(d).normal ?? ""} is normal. Double-click to set it back.`), ie(f, `${l(d).label ?? ""} `), de(b, "min", l(d).min), de(b, "max", l(d).max), de(b, "step", l(d).step), zr(b, wt[l(c)]), ie(y, k);
      }, [
        () => wt[l(c)].toFixed(2)
      ]), le("input", b, (k) => mc(l(c), Number(k.currentTarget.value))), le("change", b, r), le("dblclick", b, () => {
        mc(l(c), l(d).normal), r();
      }), z(o, h);
    }), M(i), z(n, i), _t();
  }
  Qt([
    "input",
    "change",
    "dblclick"
  ]);
  var Vb = Z('<span class="status svelte-2nsgm5"> </span>'), Yb = Z(`<div class="sound-settings" data-part="sound-settings" data-panel-body="sound" role="group" aria-label="Sound and speech"><section class="group"><h3 class="group-title">Effects</h3> <div class="indent stack svelte-2nsgm5"><label class="check svelte-2nsgm5"><input type="checkbox"/> Play sound effects</label> <label title="Polite Canadian sorrow: off, a refusal is a quiet boop instead"><input type="checkbox"/> Say "Sorry" when a tool can't</label> <label><span>Volume:</span> <input type="range" min="0" max="1" step="0.05" class="svelte-2nsgm5"/></label></div></section> <section class="group"><h3 class="group-title">Speech</h3> <div class="indent stack svelte-2nsgm5"><label class="check svelte-2nsgm5"><input type="checkbox"/> Speak names of tools and pie items</label> <label><span>Disabled items:</span> <input type="range" min="0" max="1" step="0.05" title="How loud the names of items you cannot choose are" class="svelte-2nsgm5"/></label> <fieldset class="source svelte-2nsgm5"><legend class="svelte-2nsgm5">Spoken with:</legend> <label class="check indent svelte-2nsgm5"><input type="radio" name="speech-source" value="custom"/> Recordings, else the synthesizer</label> <label class="check indent svelte-2nsgm5"><input type="radio" name="speech-source" value="synth"/> The synthesizer only</label></fieldset> <div class="try indent svelte-2nsgm5"><button type="button">Try it</button> <!></div></div></section> <section class="group"><h3 class="group-title">Voice</h3> <div class="indent stack voice svelte-2nsgm5"><!> <!></div></section></div>`);
  function qb(n, e) {
    St(e, false), lu();
    var t = Yb(), r = I(t), i = R(I(r), 2), o = I(i), c = I(o);
    rn(c), Cn(), M(o);
    var d = R(o, 2);
    let h;
    var f = I(d);
    rn(f), Cn(), M(d);
    var b = R(d, 2);
    let w;
    var y = R(I(b), 2);
    rn(y), M(b), M(i), M(r);
    var k = R(r, 2), _ = R(I(k), 2), m = I(_), S = I(m);
    rn(S), Cn(), M(m);
    var A = R(m, 2);
    let E;
    var N = R(I(A), 2);
    rn(N), M(A);
    var T = R(A, 2), C = R(I(T), 2), B = I(C);
    rn(B), Cn(), M(C);
    var Q = R(C, 2), U = I(Q);
    rn(U), Cn(), M(Q), M(T);
    var j = R(T, 2), H = I(j), ce = R(H, 2);
    {
      var re = (pe) => {
        var ye = Vb(), be = I(ye, true);
        M(ye), ae(() => ie(be, Xn.last)), z(pe, ye);
      };
      Ee(ce, (pe) => {
        Xn.last && pe(re);
      });
    }
    M(j), M(_), M(k);
    var te = R(k, 2), Oe = R(I(te), 2), ke = I(Oe);
    $b(ke, {
      sample: "Residential"
    });
    var Re = R(ke, 2);
    Hb(Re, {}), M(Oe), M(te), M(t), ae(() => {
      Ln(c, At.effects), h = bt(d, 1, "check svelte-2nsgm5", null, h, {
        off: !At.effects
      }), Ln(f, At.sorry), f.disabled = !At.effects, w = bt(b, 1, "slider svelte-2nsgm5", null, w, {
        off: !At.effects
      }), zr(y, At.volume), y.disabled = !At.effects, Ln(S, At.speech), E = bt(A, 1, "slider svelte-2nsgm5", null, E, {
        off: !At.speech
      }), zr(N, At.disabledVolume), N.disabled = !At.speech, T.disabled = !At.speech, Ln(B, At.speechSource === "custom"), Ln(U, At.speechSource === "synth"), H.disabled = !At.speech;
    }), le("change", c, (pe) => Rr({
      effects: pe.currentTarget.checked
    })), le("change", f, (pe) => Rr({
      sorry: pe.currentTarget.checked
    })), le("input", y, (pe) => Rr({
      volume: Number(pe.currentTarget.value)
    })), le("change", S, (pe) => Rr({
      speech: pe.currentTarget.checked
    })), le("input", N, (pe) => Rr({
      disabledVolume: Number(pe.currentTarget.value)
    })), le("change", B, () => Rr({
      speechSource: "custom"
    })), le("change", U, () => Rr({
      speechSource: "synth"
    })), le("click", H, function(...pe) {
      Sm == null ? void 0 : Sm.apply(this, pe);
    }), z(n, t), _t();
  }
  Qt([
    "change",
    "input",
    "click"
  ]);
  const ga = {
    map: {
      id: "map",
      title: "Map",
      body: Mb
    },
    city: {
      id: "city",
      title: "City",
      body: Uw
    },
    speed: {
      id: "speed",
      title: "Speed",
      body: Zw
    },
    demand: {
      id: "demand",
      title: "Demand",
      body: Yu
    },
    budget: {
      id: "budget",
      title: "Budget",
      body: Uy
    },
    evaluation: {
      id: "evaluation",
      title: "Evaluation",
      body: ab
    },
    graph: {
      id: "graph",
      title: "Graphs",
      body: gb
    },
    notice: {
      id: "notice",
      title: "Notice",
      body: Db
    },
    messages: {
      id: "messages",
      title: "Messages",
      body: kb
    },
    options: {
      id: "options",
      title: "Options",
      body: Xw
    },
    disasters: {
      id: "disasters",
      title: "Disasters",
      body: Vw
    },
    sound: {
      id: "sound",
      title: "Sound",
      body: qb
    }
  };
  var jb = Z('<div class="release svelte-f6d2vr" role="status">Release<br/>to<br/>Close</div>'), Gb = Z('<button type="button" class="chip svelte-f6d2vr"> </button>'), Xb = Z(`<section data-shake=""><header role="button" tabindex="0" aria-haspopup="menu" title="Press for the panel's pie: up, down, top, bottom, fit, close" class="svelte-f6d2vr"><h2 class="svelte-f6d2vr"> </h2> <button type="button" class="close svelte-f6d2vr" title="Close">\xD7</button></header> <div><!></div> <div class="edge svelte-f6d2vr" role="separator" aria-orientation="horizontal" title="Drag to resize; double-click for its own height"></div></section>`), Kb = Z('<aside><!> <div class="resize svelte-f6d2vr" role="separator" aria-orientation="vertical" aria-label="Resize panels"></div> <nav class="strip svelte-f6d2vr" aria-label="Panels" data-shake=""></nav> <div class="panels svelte-f6d2vr"></div></aside>'), Jb = Z('<div role="separator" aria-orientation="vertical" aria-label="Pull out the panels" title="Pull out the panels"></div> <!> <button type="button" class="toggle svelte-f6d2vr" data-shake=""> </button> <!>', 1);
  function Zb(n, e) {
    St(e, true);
    let t = X(null);
    Mt(() => {
      Ry() && Br(() => Ji("budget"));
    });
    let r = X(null);
    Mt(() => {
      const U = io.panel;
      io.at, U && au().then(() => {
        var _a3, _b2;
        (_b2 = (_a3 = l(t)) == null ? void 0 : _a3.querySelector(`[data-stack-panel="${U}"]`)) == null ? void 0 : _b2.scrollIntoView({
          block: "nearest",
          behavior: "smooth"
        }), F(r, U, true), setTimeout(() => F(r, null), 1200);
      });
    });
    let i = X(null);
    function o(U) {
      var _a3;
      const j = el(U, -1) < 0, H = el(U, 1) < 0, ce = ht.entries.findIndex((te) => te.panel === U), re = (te, Oe, ke = false, Re) => ({
        label: te,
        action: Oe,
        ...Re ? {
          about: Re
        } : {},
        ...ke ? {
          disabled: true
        } : {}
      });
      return Wi({
        count: 6,
        first: 0,
        clockwise: true,
        label: ga[U].title
      }, [
        re("Up", "up", j, "Up past the panel above"),
        re("Close", "close", false, "Close this panel"),
        re("Fit", "fit", ((_a3 = ht.entries[ce]) == null ? void 0 : _a3.height) === void 0, "Back to its own height"),
        re("Down", "down", H, "Down past the panel below"),
        re("Bottom", "bottom", H, "To the bottom of the stack"),
        re("Top", "top", j, "To the top of the stack")
      ]);
    }
    function c(U, j) {
      U.button !== 0 && U.button !== 2 || U.target.closest("button") || (U.preventDefault(), F(i, {
        id: j,
        pie: o(j),
        at: {
          x: U.clientX,
          y: U.clientY
        },
        pressed: true
      }, true));
    }
    function d(U, j) {
      if (U.key !== "Enter" && U.key !== " " || U.target !== U.currentTarget) return;
      U.preventDefault();
      const H = U.currentTarget.getBoundingClientRect();
      F(i, {
        id: j,
        pie: o(j),
        at: {
          x: H.left + H.width / 2,
          y: H.top + H.height / 2
        },
        pressed: false
      }, true);
    }
    function h(U, j) {
      var _a3;
      const H = (_a3 = l(i)) == null ? void 0 : _a3.id;
      if (F(i, null), !(!H || typeof (j == null ? void 0 : j.action) != "string")) switch (hl(), j.action) {
        case "up":
          qc(H, -1);
          break;
        case "down":
          qc(H, 1);
          break;
        case "top":
          jc(H, "top");
          break;
        case "bottom":
          jc(H, "bottom");
          break;
        case "fit":
          pa(H, null);
          break;
        case "close":
          so(H, false);
          break;
      }
    }
    function f() {
      F(i, null), pl();
    }
    function b(U, j) {
      var _a3;
      const H = U.currentTarget, ce = (_a3 = H.parentElement) == null ? void 0 : _a3.querySelector(".body");
      if (!ce) return;
      U.preventDefault(), H.setPointerCapture(U.pointerId);
      const re = U.clientY, te = ce.getBoundingClientRect().height, Oe = (Re) => pa(j, te + (Re.clientY - re)), ke = () => {
        H.removeEventListener("pointermove", Oe), H.removeEventListener("pointerup", ke);
      };
      H.addEventListener("pointermove", Oe), H.addEventListener("pointerup", ke);
    }
    const w = 60;
    let y = X(false);
    function k(U) {
      const j = U.currentTarget;
      j.setPointerCapture(U.pointerId);
      const H = U.clientX, ce = ht.width, re = (Oe) => {
        const ke = ce + (H - Oe.clientX);
        F(y, ke < Za - w), Gc(ke);
      }, te = () => {
        j.removeEventListener("pointermove", re), j.removeEventListener("pointerup", te), j.removeEventListener("pointercancel", te), l(y) && (F(y, false), Gc(ce), Cs(false));
      };
      j.addEventListener("pointermove", re), j.addEventListener("pointerup", te), j.addEventListener("pointercancel", te);
    }
    function _(U) {
      if (ht.shown) return;
      const j = U.currentTarget;
      j.setPointerCapture(U.pointerId);
      const H = U.clientX;
      Cs(true), F(y, true);
      const ce = (te) => {
        F(y, H - te.clientX < Za - w);
      }, re = () => {
        j.removeEventListener("pointermove", ce), j.removeEventListener("pointerup", re), j.removeEventListener("pointercancel", re), l(y) && Cs(false), F(y, false);
      };
      j.addEventListener("pointermove", ce), j.addEventListener("pointerup", re), j.addEventListener("pointercancel", re);
    }
    var m = Jb(), S = rt(m);
    let A;
    var E = R(S, 2);
    {
      var N = (U) => {
        var j = Kb();
        let H, ce;
        var re = I(j);
        {
          var te = (pe) => {
            var ye = jb();
            z(pe, ye);
          };
          Ee(re, (pe) => {
            l(y) && pe(te);
          });
        }
        var Oe = R(re, 2), ke = R(Oe, 2);
        st(ke, 21, () => ht.entries, (pe) => pe.panel, (pe, ye) => {
          var be = Gb(), Fe = I(be, true);
          M(be), ae(() => {
            de(be, "aria-pressed", l(ye).open), ie(Fe, ga[l(ye).panel].title);
          }), le("click", be, () => vw(l(ye).panel)), z(pe, be);
        }), M(ke);
        var Re = R(ke, 2);
        st(Re, 23, () => ht.entries, (pe) => pe.panel, (pe, ye) => {
          var be = In(), Fe = rt(be);
          {
            var he = (Y) => {
              const W = ne(() => ga[l(ye).panel]);
              var se = Xb();
              let ve;
              var Me = I(se), $e = I(Me), we = I($e, true);
              M($e);
              var Ve = R($e, 2);
              M(Me);
              var nt = R(Me, 2);
              let kt, pt;
              var Ke = I(nt);
              Vh(Ke, () => l(W).body, (Ne, Ct) => {
                Ct(Ne, {});
              }), M(nt);
              var Ye = R(nt, 2);
              M(se), ae(() => {
                ve = bt(se, 1, "panel svelte-f6d2vr", null, ve, {
                  flash: l(r) === l(ye).panel
                }), de(se, "data-stack-panel", l(ye).panel), de(se, "aria-label", l(W).title), de(Me, "aria-label", `${l(W).title ?? ""}: panel menu`), ie(we, l(W).title), de(Ve, "aria-label", `Close ${l(W).title ?? ""}`), kt = bt(nt, 1, "body svelte-f6d2vr", null, kt, {
                  sized: l(ye).height !== void 0
                }), pt = Lt(nt, "", pt, {
                  height: l(ye).height !== void 0 ? `${l(ye).height}px` : null
                }), de(Ye, "aria-label", `Resize ${l(W).title ?? ""}`);
              }), le("pointerdown", Me, (Ne) => c(Ne, l(ye).panel)), le("keydown", Me, (Ne) => d(Ne, l(ye).panel)), le("contextmenu", Me, (Ne) => Ne.preventDefault()), le("click", Ve, () => so(l(ye).panel, false)), le("pointerdown", Ye, (Ne) => b(Ne, l(ye).panel)), le("dblclick", Ye, () => pa(l(ye).panel, null)), z(Y, se);
            };
            Ee(Fe, (Y) => {
              l(ye).open && Y(he);
            });
          }
          z(pe, be);
        }), M(Re), M(j), hn(j, (pe) => F(t, pe), () => l(t)), ae(() => {
          H = bt(j, 1, "stack svelte-f6d2vr", null, H, {
            closing: l(y)
          }), de(j, "aria-label", `${ht.name ?? ""} panels`), ce = Lt(j, "", ce, {
            width: `${ht.width ?? ""}px`
          });
        }), le("pointerdown", Oe, k), z(U, j);
      };
      Ee(E, (U) => {
        ht.shown && U(N);
      });
    }
    var T = R(E, 2), C = I(T, true);
    M(T);
    var B = R(T, 2);
    {
      var Q = (U) => {
        yl(U, {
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
          onhighlight: (j, H) => fl(H)
        });
      };
      Ee(B, (U) => {
        l(i) && U(Q);
      });
    }
    ae(() => {
      A = bt(S, 1, "grip svelte-f6d2vr", null, A, {
        open: ht.shown
      }), de(T, "aria-expanded", ht.shown), de(T, "title", ht.shown ? "Hide the panels" : "Show the panels"), de(T, "aria-label", ht.shown ? "Hide the panels" : "Show the panels"), ie(C, ht.shown ? "\xBB" : "\xAB");
    }), le("pointerdown", S, _), le("click", T, () => Cs(!ht.shown)), z(n, m), _t();
  }
  Qt([
    "pointerdown",
    "click",
    "keydown",
    "contextmenu",
    "dblclick"
  ]);
  var Qb = Z('<div class="release svelte-1dqac8y" role="status">Release<br/>to<br/>Close</div>'), e1 = Z('<div class="tool-group-label svelte-1dqac8y"> </div>'), t1 = Z('<button type="button"><span class="tool-key svelte-1dqac8y"> </span> <span class="tool-name svelte-1dqac8y"> </span> <span class="tool-price svelte-1dqac8y"> </span></button>'), n1 = Z("<!> <!>", 1), r1 = Z('<nav aria-label="City tools" data-shake=""><!> <div class="resize svelte-1dqac8y" role="separator" aria-orientation="vertical" aria-label="Resize the tools" title="Drag to resize; double-click for its own width"></div> <h2 class="title svelte-1dqac8y"><button type="button" class="pie-button svelte-1dqac8y" title="The tool pie: every tool, round the pointer. Hold the right button anywhere on the map to pop it up there." aria-label="Open the tool pie">\u{1F967}</button> Tools</h2> <div class="tools svelte-1dqac8y"></div> <a class="support svelte-1dqac8y" href="https://www.patreon.com/DonHopkins" target="_blank" rel="noopener noreferrer" title="Don Hopkins on Patreon: Micropolis is free software"><span aria-hidden="true">\u{1F64F}</span> Please Support<br/>Free Software <span class="heart svelte-1dqac8y" aria-hidden="true">\u2665</span></a> <div class="info svelte-1dqac8y"><a href="/about.html" target="_blank" rel="noopener" class="svelte-1dqac8y">About</a> <a href="/license.html" target="_blank" rel="noopener" class="svelte-1dqac8y">License</a></div></nav>'), i1 = Z('<div role="separator" aria-orientation="vertical" aria-label="Pull out the tools" title="Pull out the tools"></div> <button type="button" class="toggle svelte-1dqac8y" data-shake=""> </button> <!>', 1);
  function s1(n, e) {
    St(e, true);
    function t(m) {
      Tt.setActiveTool(m);
    }
    const r = 4;
    let i = X(false), o = X(null);
    function c(m) {
      var _a3;
      const S = m.currentTarget;
      S.setPointerCapture(m.pointerId);
      const A = m.clientX, E = Xt.width, N = ((_a3 = l(o)) == null ? void 0 : _a3.getBoundingClientRect().width) ?? $i, T = (B) => {
        const Q = N + (B.clientX - A);
        F(i, Q < $i - r), Fs(Q);
      }, C = () => {
        S.removeEventListener("pointermove", T), S.removeEventListener("pointerup", C), S.removeEventListener("pointercancel", C), l(i) && (F(i, false), Fs(E), Li());
      };
      S.addEventListener("pointermove", T), S.addEventListener("pointerup", C), S.addEventListener("pointercancel", C);
    }
    function d(m) {
      if (Xt.shown) return;
      const S = m.currentTarget;
      S.setPointerCapture(m.pointerId);
      const A = m.clientX;
      Li(), F(i, true);
      const E = (T) => {
        F(i, T.clientX - A < $i - 40);
      }, N = () => {
        S.removeEventListener("pointermove", E), S.removeEventListener("pointerup", N), S.removeEventListener("pointercancel", N), l(i) && Li(), F(i, false);
      };
      S.addEventListener("pointermove", E), S.addEventListener("pointerup", N), S.addEventListener("pointercancel", N);
    }
    var h = i1(), f = rt(h);
    let b;
    var w = R(f, 2), y = I(w, true);
    M(w);
    var k = R(w, 2);
    {
      var _ = (m) => {
        var S = r1();
        let A, E;
        var N = I(S);
        {
          var T = (H) => {
            var ce = Qb();
            z(H, ce);
          };
          Ee(N, (H) => {
            l(i) && H(T);
          });
        }
        var C = R(N, 2), B = R(C, 2), Q = I(B);
        Cn(), M(B);
        var U = R(B, 2);
        st(U, 21, () => al, (H) => H.id, (H, ce) => {
          var re = n1(), te = rt(re);
          {
            var Oe = (Re) => {
              var pe = e1(), ye = I(pe, true);
              M(pe), ae(() => ie(ye, l(ce).label)), z(Re, pe);
            };
            Ee(te, (Re) => {
              l(ce).label && Re(Oe);
            });
          }
          var ke = R(te, 2);
          st(ke, 17, () => l(ce).tools, (Re) => Re.id, (Re, pe) => {
            var ye = t1();
            let be;
            var Fe = I(ye), he = I(Fe, true);
            M(Fe);
            var Y = R(Fe, 2), W = I(Y, true);
            M(Y);
            var se = R(Y, 2), ve = I(se, true);
            M(se), M(ye), ae((Me, $e) => {
              be = bt(ye, 1, "tool-item svelte-1dqac8y", null, be, {
                active: Tt.activeToolId === l(pe).id
              }), ye.disabled = l(pe).disabled, de(ye, "title", Me), ie(he, l(pe).shortcut ? `${l(pe).shortcut}:` : ""), ie(W, l(pe).label), ie(ve, $e);
            }, [
              () => l(pe).disabled ? `${l(pe).label}: not yet` : `${l(pe).shortcut}: ${Tu(l(pe))}`,
              () => cl(l(pe))
            ]), le("click", ye, () => t(l(pe).id)), z(Re, ye);
          }), z(H, re);
        }), M(U);
        var j = R(U, 2);
        Cn(2), M(S), hn(S, (H) => F(o, H), () => l(o)), ae(() => {
          A = bt(S, 1, "toolbar svelte-1dqac8y", null, A, {
            closing: l(i),
            sized: Xt.width !== null
          }), E = Lt(S, "", E, {
            width: Xt.width !== null ? `${Xt.width}px` : null
          });
        }), le("pointerdown", C, c), le("dblclick", C, () => Fs(null)), le("pointerdown", Q, (H) => {
          H.preventDefault(), Pc(H.clientX, H.clientY);
        }), le("contextmenu", Q, (H) => H.preventDefault()), le("keydown", Q, (H) => {
          if (H.key !== "Enter" && H.key !== " ") return;
          H.preventDefault();
          const ce = H.currentTarget.getBoundingClientRect();
          Pc(ce.left + ce.width / 2, ce.top + ce.height / 2);
        }), le("click", j, function(...H) {
          Pm == null ? void 0 : Pm.apply(this, H);
        }), z(m, S);
      };
      Ee(k, (m) => {
        Xt.shown && m(_);
      });
    }
    ae(() => {
      b = bt(f, 1, "grip svelte-1dqac8y", null, b, {
        open: Xt.shown
      }), de(w, "aria-expanded", Xt.shown), de(w, "title", Xt.shown ? "Hide the tools (the tool pie has them all)" : "Show the tools"), de(w, "aria-label", Xt.shown ? "Hide the tools" : "Show the tools"), ie(y, Xt.shown ? "\xAB" : "\xBB");
    }), le("pointerdown", f, d), le("click", w, function(...m) {
      Li == null ? void 0 : Li.apply(this, m);
    }), z(n, h), _t();
  }
  Qt([
    "pointerdown",
    "click",
    "dblclick",
    "contextmenu",
    "keydown"
  ]);
  var o1 = Z('<span class="coords svelte-zc36ri"> </span>'), a1 = Z('<div data-shake="" aria-live="polite" role="status"><button type="button" class="open svelte-zc36ri" title="Show in the side panel"><span class="message-text svelte-zc36ri"> </span> <!></button></div>');
  function l1(n, e) {
    St(e, true);
    function t() {
      const k = q.messageIndex;
      k < 0 || (Jd({
        index: k,
        important: q.messageImportant
      }) && Dn.show(k) ? Ji("notice") : Ji("messages"));
    }
    const r = "Welcome to Micropolis.", i = ne(() => q.messageIndex >= 0 ? ji(q.messageIndex) : r), o = ne(() => q.messageIndex >= 0 && q.messageX >= 0);
    var c = a1();
    let d;
    var h = I(c), f = I(h), b = I(f, true);
    M(f);
    var w = R(f, 2);
    {
      var y = (k) => {
        var _ = o1(), m = I(_);
        M(_), ae(() => ie(m, `(${q.messageX ?? ""}, ${q.messageY ?? ""})`)), z(k, _);
      };
      Ee(w, (k) => {
        l(o) && k(y);
      });
    }
    M(h), M(c), ae(() => {
      d = bt(c, 1, "message-bar svelte-zc36ri", null, d, {
        important: q.messageImportant
      }), h.disabled = q.messageIndex < 0, ie(b, l(i));
    }), le("click", h, t), z(n, c), _t();
  }
  Qt([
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
  ], c1 = [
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
  ], Qc = (n) => Zc[n - 1] ?? Zc[0], Ii = (n) => c1[n - 1] ?? String(n);
  var u1 = Z('<div class="zone-panel svelte-149p5rt" data-shake="" role="dialog"><div class="zone-header svelte-149p5rt"><span class="zone-title svelte-149p5rt"> </span> <span class="zone-tile svelte-149p5rt"> </span> <button type="button" class="zone-close svelte-149p5rt">Close</button></div> <dl class="zone-stats svelte-149p5rt"><div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Density</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Land value</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Crime</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Pollution</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Growth</dt> <dd class="svelte-149p5rt"> </dd></div></dl></div>');
  function d1(n, e) {
    St(e, true);
    const t = ne(() => q.zoneStatus);
    function r() {
      q.clearZoneStatus();
    }
    var i = In(), o = rt(i);
    {
      var c = (d) => {
        var h = u1(), f = I(h), b = I(f), w = I(b, true);
        M(b);
        var y = R(b, 2), k = I(y);
        M(y);
        var _ = R(y, 2);
        M(f);
        var m = R(f, 2), S = I(m), A = R(I(S), 2), E = I(A, true);
        M(A), M(S);
        var N = R(S, 2), T = R(I(N), 2), C = I(T, true);
        M(T), M(N);
        var B = R(N, 2), Q = R(I(B), 2), U = I(Q, true);
        M(Q), M(B);
        var j = R(B, 2), H = R(I(j), 2), ce = I(H, true);
        M(H), M(j);
        var re = R(j, 2), te = R(I(re), 2), Oe = I(te, true);
        M(te), M(re), M(m), M(h), ae((ke, Re, pe, ye, be, Fe, he) => {
          de(h, "aria-label", `Zone query: ${ke ?? ""}`), ie(w, Re), ie(k, `Tile ${l(t).x ?? ""}, ${l(t).y ?? ""}`), ie(E, pe), ie(C, ye), ie(U, be), ie(ce, Fe), ie(Oe, he);
        }, [
          () => Qc(l(t).tileCategory),
          () => Qc(l(t).tileCategory),
          () => Ii(l(t).populationDensity),
          () => Ii(l(t).landValue),
          () => Ii(l(t).crimeRate),
          () => Ii(l(t).pollution),
          () => Ii(l(t).growthRate)
        ]), le("click", _, r), z(d, h);
      };
      Ee(o, (d) => {
        l(t).visible && Tt.activeToolId === "query" && d(c);
      });
    }
    z(n, i), _t();
  }
  Qt([
    "click"
  ]);
  class f1 {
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
      const [h, f] = this.worldToLayer(e, t), b = Math.max(1, d / this.scale), w = b * b, y = Math.max(0, Math.floor(h - b)), k = Math.min(this.width - 1, Math.ceil(h + b)), _ = Math.max(0, Math.floor(f - b)), m = Math.min(this.height - 1, Math.ceil(f + b));
      for (let S = _; S <= m; S++) for (let A = y; A <= k; A++) {
        const E = A - h, N = S - f;
        if (E * E + N * N > w) continue;
        const T = 1 - Math.sqrt(E * E + N * N) / b, C = (S * this.width + A) * 4, B = c * T;
        this.data[C] = Math.min(255, this.data[C] + r * B), this.data[C + 1] = Math.min(255, this.data[C + 1] + i * B), this.data[C + 2] = Math.min(255, this.data[C + 2] + o * B), this.data[C + 3] = Math.min(255, this.data[C + 3] + B * 255);
      }
    }
    depositHex(e, t, r, i, o) {
      const c = h1(r);
      this.deposit(e, t, c[0], c[1], c[2], i, o);
    }
    fillFromTileGrid(e, t, r, i, o = 16, c = 16) {
      const d = p1(e, t * r);
      for (let h = 0; h < this.height; h++) for (let f = 0; f < this.width; f++) {
        const b = (f + 0.5) * this.scale / o, w = (h + 0.5) * this.scale / c, y = Math.min(t - 1, Math.max(0, Math.floor(b))), k = Math.min(r - 1, Math.max(0, Math.floor(w))), _ = e[k * t + y] ?? 0, m = d > 0 ? _ / d : 0, [S, A, E, N] = i(m), T = (h * this.width + f) * 4;
        this.data[T] = S, this.data[T + 1] = A, this.data[T + 2] = E, this.data[T + 3] = N;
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
          const w = f + b, y = (t[w - 4] + t[w + 4] + t[w - i * 4] + t[w + i * 4] + t[w]) / 5;
          r[w] = Math.min(255, y * c + t[w] * (1 - c) * e);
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
  function h1(n) {
    const e = n.replace("#", ""), t = parseInt(e.length === 3 ? e.split("").map((r) => r + r).join("") : e, 16);
    return [
      t >> 16 & 255,
      t >> 8 & 255,
      t & 255
    ];
  }
  function p1(n, e) {
    let t = 0;
    for (let r = 0; r < e; r++) {
      const i = n[r] ?? 0;
      i > t && (t = i);
    }
    return t;
  }
  const yi = /* @__PURE__ */ new Map();
  function m1(n, e, t, r) {
    let i = yi.get(n);
    return i || (i = {
      layer: new f1(n, {
        worldWidth: e,
        worldHeight: t,
        scale: 2,
        flow: (r == null ? void 0 : r.flow) ?? 0.4,
        fade: (r == null ? void 0 : r.fade) ?? 0.988
      }),
      blend: (r == null ? void 0 : r.blend) ?? "source-over",
      animate: r == null ? void 0 : r.animate
    }, yi.set(n, i)), i.layer;
  }
  function g1(n) {
    var _a3;
    return (_a3 = yi.get(n)) == null ? void 0 : _a3.layer;
  }
  function v1(n, e, t, r = "source-over") {
    const i = e.getCanvas(), o = t.screenToWorldPixel([
      0,
      0
    ]), c = t.screenToWorldPixel([
      t.screenWidth,
      t.screenHeight
    ]), d = Math.max(0, Math.min(o[0], c[0])), h = Math.max(0, Math.min(o[1], c[1])), f = Math.min(e.worldWidth, Math.max(o[0], c[0])), b = Math.min(e.worldHeight, Math.max(o[1], c[1])), w = Math.floor(d / e.scale), y = Math.floor(h / e.scale), k = Math.max(1, Math.ceil((f - d) / e.scale)), _ = Math.max(1, Math.ceil((b - h) / e.scale)), [m, S] = t.worldPixelToScreen([
      d,
      h
    ]), [A, E] = t.worldPixelToScreen([
      f,
      b
    ]), N = A - m, T = E - S;
    n.save(), n.globalCompositeOperation = r, n.drawImage(i, w, y, k, _, m, S, N, T), n.restore();
  }
  function y1() {
    for (const n of yi.values()) n.animate && n.layer.step();
  }
  function w1() {
    return [
      ...yi.keys()
    ];
  }
  function b1(n) {
    var _a3;
    return ((_a3 = yi.get(n)) == null ? void 0 : _a3.blend) ?? "source-over";
  }
  var S1 = Z('<canvas class="atmospheric-layer-canvas svelte-kh3ffg" aria-hidden="true"></canvas>');
  function _1(n, e) {
    St(e, true);
    let t = X(null);
    function r() {
      if (!l(t)) return;
      const c = l(t).getContext("2d");
      if (c) {
        c.clearRect(0, 0, l(t).width, l(t).height);
        for (const d of w1()) {
          const h = g1(d);
          h && v1(c, h, e.viewport, b1(d));
        }
      }
    }
    Mt(() => {
      e.viewport.panX, e.viewport.panY, e.viewport.zoom, e.viewport.screenWidth, e.viewport.screenHeight, r();
    }), Mt(() => {
      l(t) && (l(t).width = e.viewport.screenWidth, l(t).height = e.viewport.screenHeight, r());
    });
    var i = {
      refresh: r
    }, o = S1();
    return hn(o, (c) => F(t, c), () => l(t)), z(n, o), _t(i);
  }
  function k1(n, e) {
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
      const d = Jg(e, c.type);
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
  }, x1 = 6, T1 = 2;
  function Qd(n, e, t, r) {
    const i = [];
    let o = e;
    const c = n.toUpperCase();
    for (const d of c) {
      const h = eu[d] ?? eu[" "];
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
      o += (x1 + T1) * r;
    }
    return i;
  }
  function ef(n, e) {
    const t = [];
    for (let r = 0; r < n.length - 1; r++) {
      const i = n[r], o = n[r + 1], c = o.x - i.x, d = o.y - i.y, h = Math.hypot(c, d);
      if (h < 0.5) continue;
      const f = Math.atan2(d, c), b = Math.max(1, Math.ceil(h / e));
      for (let w = 0; w < b; w++) {
        const y = w / b;
        t.push({
          x: i.x + c * y,
          y: i.y + d * y,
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
  const E1 = [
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
  ], A1 = "skywriting-smoke", Rs = 14, P1 = 0.55, M1 = 8, C1 = 2;
  let lr = X(false), cr = X(960), ur = X(320), oi = X(0), Nl = X("#ff6688"), Tr = X(false), Mn = X(null);
  const tu = /* @__PURE__ */ new Set();
  function tf() {
    const n = q.wasmModule, e = 16;
    return {
      w: ((n == null ? void 0 : n.WORLD_W) ?? 120) * e,
      h: ((n == null ? void 0 : n.WORLD_H) ?? 100) * e
    };
  }
  function R1() {
    const { w: n, h: e } = tf();
    return m1(A1, n, e, {
      animate: true
    });
  }
  function nu(n, e, t) {
    R1().depositHex(n, e, t, P1, M1);
  }
  function nf() {
    return F(lr, !l(lr)), l(lr) && F(Mn, null), l(lr);
  }
  function ru() {
    return l(lr);
  }
  function I1(n) {
    if (!l(lr) || n.target instanceof HTMLInputElement || n.target instanceof HTMLTextAreaElement) return false;
    const e = n.key;
    return e === "ArrowLeft" ? (F(cr, l(cr) - Rs), F(oi, Math.PI, true), F(Tr, true), n.preventDefault(), true) : e === "ArrowRight" ? (F(cr, l(cr) + Rs), F(oi, 0), F(Tr, true), n.preventDefault(), true) : e === "ArrowUp" ? (F(ur, l(ur) - Rs), F(oi, -Math.PI / 2), F(Tr, true), n.preventDefault(), true) : e === "ArrowDown" ? (F(ur, l(ur) + Rs), F(oi, Math.PI / 2), F(Tr, true), n.preventDefault(), true) : e === " " ? (F(Tr, true), n.preventDefault(), true) : e.length === 1 && /[a-zA-Z0-9!?.\- ]/.test(e) ? (L1(e), n.preventDefault(), true) : false;
  }
  function O1(n) {
    return l(lr) ? n.key === " " ? (F(Tr, false), true) : [
      "ArrowLeft",
      "ArrowRight",
      "ArrowUp",
      "ArrowDown"
    ].includes(n.key) ? (F(Tr, false), true) : false : false;
  }
  function L1(n) {
    const t = Qd(n, l(cr), l(ur), 12), r = ef(t, 4);
    r.length !== 0 && F(Mn, {
      text: n,
      color: l(Nl),
      path: r,
      index: 0
    }, true);
  }
  function rf(n, e = {}) {
    const { w: t, h: r } = tf(), i = e.pixelScale ?? 12, o = Qd(n, e.centerWorldX ?? t * 0.15, e.centerWorldY ?? r * 0.2, i), c = ef(o, 4);
    c.length !== 0 && (F(cr, c[0].x, true), F(ur, c[0].y, true), F(Mn, {
      text: n,
      color: e.color ?? l(Nl),
      path: c,
      index: 0
    }, true), sf());
  }
  function F1() {
    if (y1(), l(lr) && l(Tr) && nu(l(cr), l(ur), l(Nl)), l(Mn)) {
      for (let n = 0; n < C1 && l(Mn).index < l(Mn).path.length; n++) {
        const e = l(Mn).path[l(Mn).index];
        l(Mn).index += 1, F(cr, e.x, true), F(ur, e.y, true), F(oi, e.heading, true), nu(e.x, e.y, l(Mn).color);
      }
      l(Mn).index >= l(Mn).path.length && F(Mn, null);
    }
    sf();
  }
  function sf() {
    const n = [];
    (l(lr) || l(Mn)) && n.push({
      id: "skywriting-airplane",
      source: "plugin",
      manifestId: "airplane",
      packId: "classic",
      frame: 2,
      worldX: l(cr),
      worldY: l(ur),
      heading: l(oi),
      zIndex: 100
    }), Vp(n);
  }
  function N1() {
    const n = q.cityPop;
    for (const e of E1) n >= e.pop && !tu.has(e.pop) && (tu.add(e.pop), rf(e.message, {
      color: e.color
    }));
  }
  var D1 = Z("<!> <!>", 1), U1 = Z('<div class="software-sprite-layer svelte-ulsoaj" aria-hidden="true"><!></div>');
  function B1(n, e) {
    St(e, true);
    let t = yt(e, "simulator", 3, null), r = yt(e, "draw", 3, true), i = X(null);
    const o = ne(Gi), c = ne(() => e.getViewport() ?? null);
    function d() {
      var _a3, _b2;
      const k = ((_a3 = t()) == null ? void 0 : _a3.micropolis) ?? null;
      k && Hp(k1(k, "classic")), N1(), F1(), (_b2 = l(i)) == null ? void 0 : _b2.refresh();
    }
    function h(k) {
      if (k.key === "`" || k.key === "F9") {
        const _ = nf();
        console.info(`Skywriting pilot: ${_ ? "ON" : "OFF"} (arrows + space = smoke, type letters to paint)`), k.preventDefault();
        return;
      }
      ru() && I1(k);
    }
    function f(k) {
      ru() && O1(k);
    }
    Mt(() => {
      q.cityPop, q.mapRevision, d();
    }), Mt(() => {
      if (typeof requestAnimationFrame > "u") return;
      let k = 0;
      const _ = () => {
        d(), k = requestAnimationFrame(_);
      };
      return k = requestAnimationFrame(_), () => cancelAnimationFrame(k);
    });
    var b = U1();
    Kn("keydown", pi, h), Kn("keyup", pi, f);
    var w = I(b);
    {
      var y = (k) => {
        var _ = D1(), m = rt(_);
        hn(_1(m, {
          get viewport() {
            return l(c);
          }
        }), (E) => F(i, E, true), () => l(i));
        var S = R(m, 2);
        {
          var A = (E) => {
            var N = In(), T = rt(N);
            st(T, 17, () => l(o), (C) => C.id, (C, B) => {
              Zd(C, {
                get instance() {
                  return l(B);
                },
                get viewport() {
                  return l(c);
                }
              });
            }), z(E, N);
          };
          Ee(S, (E) => {
            r() && E(A);
          });
        }
        z(k, _);
      };
      Ee(w, (k) => {
        l(c) && k(y);
      });
    }
    M(b), z(n, b), _t();
  }
  var $1 = Z("<div></div>"), W1 = Z('<div class="cursor-label svelte-fhhs4o"> </div>'), z1 = Z('<div class="cursor-avatar svelte-fhhs4o" aria-hidden="true"></div>'), H1 = Z("<!> <!> <!>", 1), V1 = Z('<div class="cursor-layer-root" aria-hidden="true"></div>'), Y1 = Z('<div class="cursor-layer-dev svelte-fhhs4o" aria-hidden="true"></div>'), q1 = Z("<!> <!>", 1);
  function j1(n, e) {
    St(e, true);
    let t = yt(e, "backend", 3, "dom"), r = yt(e, "presences", 19, () => []), i = yt(e, "dev", 3, false), o = yt(e, "domFrameRects", 19, () => ({}));
    const c = ne(() => t() === "webgpu" || t() === "both"), d = ne(() => t() === "dom" || t() === "svg" || t() === "both");
    Mt(() => {
      l(c) && e.sink && e.sink.setPresences(r());
    });
    const h = Ft(kp()), f = ne(() => r().filter((C) => {
      var _a3;
      return C.visible ? (((_a3 = C.representations.dom) == null ? void 0 : _a3.length) ?? 0) > 0 ? true : l(d) && C.anchorSpace === "world-tile" : false;
    }));
    function b(C) {
      var _a3;
      const B = C.playerId, Q = [];
      return C.anchorSpace === "world-tile" && Q.push(`editing-tool-cursor/${B}/inner/bounds`, `editing-tool-cursor/${B}/outer/bounds`), (C.anchorSpace === "screen" || ((_a3 = C.avatar) == null ? void 0 : _a3.attachTo) === "pointer") && Q.push(`pointer-cursors/${B}/hotspot/point`), C.avatar && Q.push(`player-avatars/${B}/icon/bounds`), Q;
    }
    function w() {
      return [
        ...new Set(r().flatMap((C) => b(C)))
      ];
    }
    function y(C) {
      return C.representations.dom ?? [];
    }
    function k() {
      const C = {};
      for (const B of r()) B.visible && (B.anchorSpace === "world-tile" && B.tile && (C[`editing-tool-cursor/${B.playerId}`] = {
        toolId: B.toolId,
        tileX: B.tile.x,
        tileY: B.tile.y,
        tw: B.tile.w ?? 1,
        th: B.tile.h ?? 1,
        styleId: B.styleId,
        rimPolicy: B.rimPolicy ?? (B.local ? "fat" : "thin")
      }), B.anchorSpace === "world-pixel" && B.worldPx && (C[`world-strokes/${B.playerId}`] = {
        toolId: B.toolId,
        x: B.worldPx.x,
        y: B.worldPx.y,
        stroke: B.stroke
      }), B.screen && (C[`pointer-cursors/${B.playerId}`] = {
        x: B.screen.x,
        y: B.screen.y,
        visible: B.visible
      }), B.avatar && (C[`player-avatars/${B.playerId}`] = {
        spriteId: B.avatar.spriteId,
        attachTo: B.avatar.attachTo
      }));
      return C;
    }
    function _() {
      if (!l(c) || !e.stage) return;
      const C = k();
      Object.keys(C).length > 0 && e.stage.measureWrite({
        op: "write",
        schema_version: 1,
        patches: C
      }), e.stage.render();
      const B = w();
      if (B.length > 0) {
        const Q = e.stage.measurePatch(B, h.frame);
        _p(h, Q);
      }
    }
    function m(C) {
      return h.values[C];
    }
    Mt(() => {
      r(), e.localPointer, _();
    });
    var S = q1(), A = rt(S);
    {
      var E = (C) => {
        var B = V1();
        st(B, 21, () => l(f), (Q) => Q.playerId, (Q, U) => {
          var j = H1(), H = rt(j);
          {
            var ce = (be) => {
              const Fe = ne(() => o()[l(U).playerId]), he = ne(() => m(`editing-tool-cursor/${l(U).playerId}/outer/bounds`));
              var Y = In(), W = rt(Y);
              {
                var se = (ve) => {
                  const Me = ne(() => l(Fe) ?? l(he).bounds);
                  var $e = $1();
                  let we;
                  ae(() => {
                    we = bt($e, 1, "cursor-tool-frame svelte-fhhs4o", null, we, {
                      local: l(U).local
                    }), Lt($e, `left:${l(Me).x ?? ""}px; top:${l(Me).y ?? ""}px; width:${l(Me).w ?? ""}px; height:${l(Me).h ?? ""}px;`);
                  }), z(ve, $e);
                };
                Ee(W, (ve) => {
                  var _a3;
                  (l(Fe) || ((_a3 = l(he)) == null ? void 0 : _a3.bounds)) && ve(se);
                });
              }
              z(be, Y);
            }, re = ne(() => y(l(U)).includes("label") || y(l(U)).length === 0 && l(U).anchorSpace === "world-tile");
            Ee(H, (be) => {
              l(re) && be(ce);
            });
          }
          var te = R(H, 2);
          {
            var Oe = (be) => {
              const Fe = ne(() => m(`editing-tool-cursor/${l(U).playerId}/outer/bounds`));
              var he = In(), Y = rt(he);
              {
                var W = (se) => {
                  var ve = W1(), Me = I(ve, true);
                  M(ve), ae(() => {
                    Lt(ve, `left:${l(Fe).bounds.x ?? ""}px; top:${l(Fe).bounds.y + l(Fe).bounds.h}px;`), ie(Me, l(U).toolId);
                  }), z(se, ve);
                };
                Ee(Y, (se) => {
                  var _a3;
                  ((_a3 = l(Fe)) == null ? void 0 : _a3.bounds) && se(W);
                });
              }
              z(be, he);
            }, ke = ne(() => y(l(U)).includes("label"));
            Ee(te, (be) => {
              l(ke) && be(Oe);
            });
          }
          var Re = R(te, 2);
          {
            var pe = (be) => {
              const Fe = ne(() => m(`player-avatars/${l(U).playerId}/icon/bounds`));
              var he = In(), Y = rt(he);
              {
                var W = (se) => {
                  var ve = z1();
                  ae(() => Lt(ve, `left:${l(Fe).bounds.x ?? ""}px; top:${l(Fe).bounds.y ?? ""}px; width:${l(Fe).bounds.w ?? ""}px; height:${l(Fe).bounds.h ?? ""}px;`)), z(se, ve);
                };
                Ee(Y, (se) => {
                  var _a3;
                  ((_a3 = l(Fe)) == null ? void 0 : _a3.bounds) && se(W);
                });
              }
              z(be, he);
            }, ye = ne(() => y(l(U)).includes("avatar") && l(U).avatar);
            Ee(Re, (be) => {
              l(ye) && be(pe);
            });
          }
          z(Q, j);
        }), M(B), z(C, B);
      };
      Ee(A, (C) => {
        l(d) && C(E);
      });
    }
    var N = R(A, 2);
    {
      var T = (C) => {
        var B = Y1();
        ae(() => Lt(B, `left:${e.localPointer.x ?? ""}px; top:${e.localPointer.y ?? ""}px;`)), z(C, B);
      };
      Ee(N, (C) => {
        i() && e.localPointer && !e.stage && C(T);
      });
    }
    z(n, S), _t();
  }
  const nl = "SNAPSHOT.yml", rl = "programs/micropolis/city.mop", of = "programs/micropolis/city.yml", iu = new TextEncoder(), su = new TextDecoder();
  function G1(n, e, t, r = {}, i = "micropolis") {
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
          iu.encode(Xa(o))
        ],
        [
          rl,
          Ns(n, e)
        ],
        [
          of,
          iu.encode(Xa(c))
        ]
      ]
    };
  }
  function X1(n, e, t) {
    var _a3;
    const r = (f) => {
      var _a4;
      return (_a4 = t.find(([b]) => b === f)) == null ? void 0 : _a4[1];
    }, i = r(nl);
    if (!i) throw new Error(`a snapshot has ${nl}`);
    const o = fi(su.decode(i));
    if ((o == null ? void 0 : o.format) !== "snapshot" || o.version !== 1 || ((_a3 = o.requires) == null ? void 0 : _a3.program) !== "micropolis") throw new Error("not a Micropolis snapshot");
    const c = r(rl);
    if (!c) throw new Error(`the snapshot has no ${rl}`);
    if (!za(n, e, c)) throw new Error("the engine could not load the snapshot's city");
    const d = r(of), h = d ? fi(su.decode(d)) : {};
    return h.name && e.setCityName(h.name), {
      header: o,
      sidecar: h
    };
  }
  function K1(n, e, t, r) {
    const i = {
      take() {
        const o = r.get();
        return G1(n.micropolisengine, n.micropolis, n.ticks, {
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
        return n.ticks = c.cycles, d.view && r.set(d.view), d.speed && n.setSpeed(wi(d.speed)), n.syncMapViews(), n.render(), d;
      },
      commands: e,
      log: t,
      ticks: () => n.ticks
    };
    return globalThis.micropolisPort = i, i;
  }
  var J1 = Z("<!> <!>", 1), Z1 = Z('<div class="view-container svelte-1cyu9st" role="application" aria-label="Micropolis"><!> <div class="play-main svelte-1cyu9st"><div class="map-stack svelte-1cyu9st"><!> <!> <!> <!> <!> <!> <!></div> <!></div> <!></div>');
  hS = function(n, e) {
    St(e, true);
    let t = null, r = X(null), i = null, o = X(false);
    const c = _y();
    let d = X(null), h = X(false);
    Mt(() => {
      const W = () => F(h, !!document.pointerLockElement);
      return document.addEventListener("pointerlockchange", W), () => document.removeEventListener("pointerlockchange", W);
    });
    const f = ne(() => {
      var _a3;
      return l(d) !== null && (((_a3 = l(r)) == null ? void 0 : _a3.drawsPointer()) ?? false);
    });
    Mt(() => {
      var _a3;
      (_a3 = l(r)) == null ? void 0 : _a3.liftPointer(l(f)), document.body.classList.toggle("pointer-lifted", l(f));
    });
    function b(W, se) {
      F(d, {
        x: W,
        y: se
      }, true);
    }
    Ac(b);
    function w(W, se) {
      hl(), typeof (se == null ? void 0 : se.action) == "string" && Tt.setActiveTool(se.action), F(d, null);
    }
    function y() {
      pl(), F(d, null);
    }
    function k(W) {
      const se = W.target;
      if (!se || se.tagName === "CANVAS" || se.isContentEditable || se.tagName === "TEXTAREA" || se.tagName === "SELECT") return true;
      if (se.tagName === "INPUT") {
        const ve = se.type;
        if (![
          "range",
          "checkbox",
          "radio",
          "button",
          "submit",
          "reset"
        ].includes(ve) || ve === "range" && /^(Arrow|Page|Home|End)/.test(W.key)) return true;
      }
      return !!((W.key === " " || W.key === "Enter") && se.closest('input, button, [role="button"], a'));
    }
    function _(W) {
      var _a3;
      W.defaultPrevented || k(W) || ((_a3 = l(r)) == null ? void 0 : _a3.onkeydown(W));
    }
    function m(W) {
      var _a3, _b2;
      ((_a3 = W.target) == null ? void 0 : _a3.tagName) !== "CANVAS" && ((_b2 = l(r)) == null ? void 0 : _b2.onkeyup(W));
    }
    let S = X(null);
    Mt(() => {
      const W = q.quake;
      if (!(!W.strength || !l(S))) return Rv(l(S), W.strength, W.at);
    });
    function A(W) {
      var _a3;
      ((_a3 = W.target) == null ? void 0 : _a3.closest('input:not([type=range]):not([type=checkbox]):not([type=radio]), textarea, [contenteditable="true"]')) || W.preventDefault();
    }
    function E() {
      var _a3;
      return ((_a3 = l(r)) == null ? void 0 : _a3.getMapViewport()) ?? null;
    }
    const N = "local", T = ne(() => {
      Tt.toolRevision, Tt.hoverRevision;
      const W = Tt.hoverTile, se = Tt.activeToolId;
      if (!W) return [];
      const ve = Xs(W[0], W[1], se);
      return [
        {
          playerId: N,
          local: true,
          toolId: se,
          anchorSpace: "world-tile",
          visible: true,
          tile: ve,
          rimPolicy: "fat",
          representations: {
            dom: []
          }
        }
      ];
    }), C = ne(() => {
      var _a3, _b2;
      q.mapCameraRevision, Tt.toolRevision, Tt.hoverRevision;
      const W = Tt.hoverTile, se = Tt.activeToolId, ve = (_b2 = (_a3 = l(r)) == null ? void 0 : _a3.getMapViewport) == null ? void 0 : _b2.call(_a3);
      if (!W || !ve || ve.screenWidth <= 0 || ve.screenHeight <= 0) return {};
      const Me = Xs(W[0], W[1], se), $e = Zp(ve, Me.x, Me.y, Me.w, Me.h);
      return $e.w <= 0 || $e.h <= 0 ? {} : {
        [N]: $e
      };
    });
    let B = null, Q = null;
    Ar(async () => {
      var _a3;
      if (console.log("MicropolisView: onMount: initializing micropolisengine..."), B = xm(), Q = Cy(), i = () => {
        var _a4, _b2;
        (_b2 = (_a4 = l(r)) == null ? void 0 : _a4.render) == null ? void 0 : _b2.call(_a4);
      }, t = await ap(q.engineCallback, i), q.attach(t), t.setPaused(true), t.syncMapViews(), await l(r).initialize(t), F(o, ((_a3 = l(r)) == null ? void 0 : _a3.drawsOverlays()) ?? false, true), K1(t, Bt, vv, {
        get: () => {
          var _a4;
          return ((_a4 = l(r)) == null ? void 0 : _a4.getView()) ?? null;
        },
        set: (W) => {
          var _a4;
          return (_a4 = l(r)) == null ? void 0 : _a4.setView(W);
        },
        tool: () => Tt.activeToolId
      }), t.setPaused(false), console.log("MicropolisView: onMount:", "micropolisSimulator:", t), typeof window < "u") {
        const W = window;
        W.micropolisSkywrite = rf, W.micropolisSkyPilot = nf;
      }
    }), il(() => {
      console.log("MicropolisView: onDestroy"), B == null ? void 0 : B(), Q == null ? void 0 : Q(), q.registerMapPan(null), q.registerMapCamera(null), Ac(null), q.registerEarthquake(null), q.detach(), lp(i || void 0);
    });
    var U = Z1();
    Kn("keydown", pi, _), Kn("keyup", pi, m);
    var j = I(U);
    s1(j, {});
    var H = R(j, 2), ce = I(H), re = I(ce);
    hn(Ov(re, {
      onpie: b
    }), (W) => F(r, W, true), () => l(r));
    var te = R(re, 2);
    {
      let W = ne(() => !l(o));
      B1(te, {
        getViewport: E,
        get simulator() {
          return t;
        },
        get draw() {
          return l(W);
        }
      });
    }
    var Oe = R(te, 2);
    {
      var ke = (W) => {
        j1(W, {
          backend: "dom",
          get presences() {
            return l(T);
          },
          get domFrameRects() {
            return l(C);
          }
        });
      };
      Ee(Oe, (W) => {
        l(o) || W(ke);
      });
    }
    var Re = R(Oe, 2);
    Vv(Re, {});
    var pe = R(Re, 2);
    d1(pe, {});
    var ye = R(pe, 2);
    Xv(ye, {});
    var be = R(ye, 2);
    {
      var Fe = (W) => {
        var se = J1(), ve = rt(se);
        yl(ve, {
          get pie() {
            return c;
          },
          get at() {
            return l(d);
          },
          pressed: true,
          onchoose: w,
          oncancel: y,
          onhighlight: (we, Ve) => fl(Ve)
        });
        var Me = R(ve, 2);
        {
          var $e = (we) => {
            Sy(we, {
              get rows() {
                return Do.rows;
              },
              get hotX() {
                return Do.hotX;
              },
              get hotY() {
                return Do.hotY;
              },
              get at() {
                return l(d);
              }
            });
          };
          Ee(Me, (we) => {
            l(f) && !l(h) && we($e);
          });
        }
        z(W, se);
      };
      Ee(be, (W) => {
        l(d) && W(Fe);
      });
    }
    M(ce);
    var he = R(ce, 2);
    l1(he, {}), M(H);
    var Y = R(H, 2);
    Zb(Y, {}), M(U), hn(U, (W) => F(S, W), () => l(S)), Kn("dragstart", U, (W) => W.preventDefault()), le("contextmenu", U, A), z(n, U), _t();
  };
  Qt([
    "contextmenu"
  ]);
})();
export {
  hS as M,
  __tla
};
