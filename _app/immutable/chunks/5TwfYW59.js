const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./BYXhIgl4.js","./ClJyjbNC.js"])))=>i.map(i=>d[i]);
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { d as Rh, a as H, f as ne, c as In, e as Zn } from "./YxHnCgn6.js";
import { o as Pr, a as sl } from "./atb9ixuJ.js";
import { h as Gi, aP as Ih, aX as Lh, aY as Oh, aZ as Fh, a_ as ou, Q as Tr, q as Nh, Y as ic, a$ as Dh, r as P, b as Uh, m as Bh, aw as au, v as $r, u as $h, a8 as K, ae as Ft, w as a, a9 as O, b0 as Mt, p as St, B as Ct, t as oe, a as kt, c as L, s as I, x as se, aL as Cn, f as rt, b1 as Uo, b2 as vi, y as Wh, ak as zh } from "./ClJyjbNC.js";
import { d as Qt, a as ae, e as Kn, s as ie } from "./dUS97I7w.js";
import { i as Ee } from "./BW9A9M9w.js";
import { b as hn } from "./xghlidKw.js";
import { _ as Hh, p as bt, c as Vh } from "./Bxr59ScA.js";
import { t as Yh, s as lt, c as Rr } from "./DbZXpVoD.js";
import { d as qh, r as jh, c as Gh, C as sc, a as Xh, t as bs, p as Kh, D as Jh, b as Zh, P as Bo } from "./DwoEiqi5.js";
import { s as he, r as rn, a as Hr, b as On } from "./C3ibL9Ej.js";
import { e as st, i as Os } from "./BYXhIgl4.js";
import { i as lu } from "./DFYZYsRE.js";
let h_;
let __tla = (async () => {
  var _a2;
  function $o(n, e = {}, t, r) {
    for (var i in t) {
      var o = t[i];
      e[i] !== o && (t[i] == null ? n.style.removeProperty(i) : n.style.setProperty(i, o, r));
    }
  }
  function Ot(n, e, t, r) {
    var i = n.__style;
    if (Gi || i !== e) {
      var o = Yh(e, r);
      (!Gi || o !== n.getAttribute("style")) && (o == null ? n.removeAttribute("style") : n.style.cssText = o), n.__style = e;
    } else r && (Array.isArray(r) ? ($o(n, t == null ? void 0 : t[0], r[0]), $o(n, t == null ? void 0 : t[1], r[1], "important")) : $o(n, t, r));
    return r;
  }
  function es(n, e, t = false) {
    if (n.multiple) {
      if (e == null) return;
      if (!Lh(e)) return Oh();
      for (var r of n.options) r.selected = e.includes(Bi(r));
      return;
    }
    for (r of n.options) {
      var i = Bi(r);
      if (Fh(i, e)) {
        r.selected = true;
        return;
      }
    }
    (!t || e !== void 0) && (n.selectedIndex = -1);
  }
  function lo(n) {
    var e = new MutationObserver(() => {
      es(n, n.__value);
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
      if (n.multiple) d = [].map.call(n.querySelectorAll(c), Bi);
      else {
        var h = n.querySelector(c) ?? n.querySelector("option:not([disabled])");
        d = h && Bi(h);
      }
      t(d), n.__value = d, Tr !== null && r.add(Tr);
    }), Nh(() => {
      var o = e();
      if (n === document.activeElement) {
        var c = Tr;
        if (r.has(c)) return;
      }
      if (es(n, o, i), i && o === void 0) {
        var d = n.querySelector(":checked");
        d !== null && (o = Bi(d), t(o));
      }
      n.__value = o, i = false;
    }), lo(n);
  }
  function Bi(n) {
    return "__value" in n ? n.__value : n.value;
  }
  let Wo = null;
  function ep() {
    var _a3, _b2;
    if (Wo === null) {
      var n = Bh("select");
      n.innerHTML = Rh("<option><span>t</span></option>"), Wo = ((_b2 = (_a3 = n.firstChild) == null ? void 0 : _a3.firstChild) == null ? void 0 : _b2.nodeType) === 1;
    }
    return Wo;
  }
  function tp(n, e) {
    var t = Gi;
    ep() || (ic(false), n.textContent = "", n.append(Dh("")));
    try {
      e();
    } finally {
      t && (Gi ? P(n) : (ic(true), Uh(n)));
    }
  }
  function np(n, e, t = e) {
    var r = /* @__PURE__ */ new WeakSet();
    ou(n, "input", async (i) => {
      var o = i ? n.defaultValue : n.value;
      if (o = zo(n) ? Ho(o) : o, t(o), Tr !== null && r.add(Tr), await au(), o !== (o = e())) {
        var c = n.selectionStart, d = n.selectionEnd, h = n.value.length;
        if (n.value = o ?? "", d !== null) {
          var f = n.value.length;
          c === d && d === h && f > h ? (n.selectionStart = f, n.selectionEnd = f) : (n.selectionStart = c, n.selectionEnd = Math.min(d, f));
        }
      }
    }), (Gi && n.defaultValue !== n.value || $r(e) == null && n.value) && (t(zo(n) ? Ho(n.value) : n.value), Tr !== null && r.add(Tr)), $h(() => {
      var i = e();
      if (n === document.activeElement) {
        var o = Tr;
        if (r.has(o)) return;
      }
      zo(n) && i === Ho(n.value) || n.type === "date" && !i && !n.value || i !== n.value && (n.value = i ?? "");
    });
  }
  function zo(n) {
    var e = n.type;
    return e === "number" || e === "range";
  }
  function Ho(n) {
    return n === "" ? null : +n;
  }
  const Nr = [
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
  ], co = "normal";
  function Si(n) {
    return Nr.find((e) => e.id === n) ?? Nr.find((e) => e.id === co);
  }
  function cu(n) {
    const e = n.engineSpeed === 3 ? 1 : n.engineSpeed === 2 ? 0.3333333333333333 : 0.2;
    return n.ticksPerSecond * n.passes * e / (n.every ?? 1);
  }
  async function rp(n = {}) {
    var _a3, _b2, _c2, _d2, _e2, _f2;
    var e;
    (function() {
      var _a4;
      function s(U) {
        U = U.split("-")[0];
        for (var ee = U.split(".").slice(0, 3); ee.length < 3; ) ee.push("00");
        return ee = ee.map((ge, xe, ke) => ge.padStart(2, "0")), ee.join("");
      }
      var l = (U) => [
        U / 1e4 | 0,
        (U / 100 | 0) % 100,
        U % 100
      ].join("."), u = 2147483647, p = typeof process < "u" && ((_a4 = process.versions) == null ? void 0 : _a4.node) ? s(process.versions.node) : u;
      if (p < 180300) throw new Error(`This emscripten-generated code requires node v${l(180300)} (detected v${l(p)})`);
      var v = typeof navigator < "u" && navigator.userAgent;
      if (v) {
        var k = v.includes("Safari/") && !v.includes("Chrome/") && v.match(/Version\/(\d+\.?\d*\.?\d*)/) ? s(v.match(/Version\/(\d+\.?\d*\.?\d*)/)[1]) : u;
        if (k < 15e4) throw new Error(`This emscripten-generated code requires Safari v${l(15e4)} (detected v${k})`);
        var A = v.match(/Firefox\/(\d+(?:\.\d+)?)/) ? parseFloat(v.match(/Firefox\/(\d+(?:\.\d+)?)/)[1]) : u;
        if (A < 79) throw new Error(`This emscripten-generated code requires Firefox v79 (detected v${A})`);
        var F = v.match(/Chrome\/(\d+(?:\.\d+)?)/) ? parseFloat(v.match(/Chrome\/(\d+(?:\.\d+)?)/)[1]) : u;
        if (F < 85) throw new Error(`This emscripten-generated code requires Chrome v85 (detected v${F})`);
      }
    })();
    var t = n, r = !!globalThis.window, i = !!globalThis.WorkerGlobalScope, o = ((_b2 = (_a3 = globalThis.process) == null ? void 0 : _a3.versions) == null ? void 0 : _b2.node) && ((_c2 = globalThis.process) == null ? void 0 : _c2.type) != "renderer", c = !r && !o && !i;
    if (o) {
      const { createRequire: s } = await Hh(async () => {
        const { createRequire: l } = await import("./BYXhIgl4.js").then((u) => u._);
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
      async function p(v) {
        typeof window == "object" ? window.encodeURIComponent(window.location.pathname.substring(0, window.location.pathname.lastIndexOf("/")) + "/") : typeof process > "u" && typeof location < "u" && encodeURIComponent(location.pathname.substring(0, location.pathname.lastIndexOf("/")) + "/");
        var k = "build/micropolisengine.data", A = "micropolisengine.data", F = t.locateFile ? t.locateFile(A, "") : A, U = v.remote_package_size;
        async function ee(ve, Be) {
          if (u) {
            var tt = d("fs").readFileSync(ve);
            return new Uint8Array(tt).buffer;
          }
          t.dataFileDownloads || (t.dataFileDownloads = {});
          try {
            var wt = await fetch(ve);
          } catch (Yn) {
            throw new Error(`Network Error: ${ve}`, {
              e: Yn
            });
          }
          if (!wt.ok) throw new Error(`${wt.status}: ${wt.url}`);
          const pt = [], xt = wt.headers, Ut = Number(xt.get("Content-Length") || Be);
          let an = 0;
          t.setStatus && t.setStatus("Downloading data...");
          const En = wt.body.getReader();
          for (; ; ) {
            var { done: zt, value: Zr } = await En.read();
            if (zt) break;
            pt.push(Zr), an += Zr.length, t.dataFileDownloads[ve] = {
              loaded: an,
              total: Ut
            };
            let Yn = 0, ws = 0;
            for (const rc of Object.values(t.dataFileDownloads)) Yn += rc.loaded, ws += rc.total;
            t.setStatus && t.setStatus(`Downloading data... (${Yn}/${ws})`);
          }
          const Ci = new Uint8Array(pt.map((Yn) => Yn.length).reduce((Yn, ws) => Yn + ws, 0));
          let nc = 0;
          for (const Yn of pt) Ci.set(Yn, nc), nc += Yn.length;
          return Ci.buffer;
        }
        var ge, xe = t.getPreloadedPackage && t.getPreloadedPackage(F, U);
        xe || (ge = ee(F, U));
        async function ke(ve) {
          function Be(xt, Ut) {
            if (!xt) throw new Error(Ut);
          }
          ve.FS_createPath("/", "cities", true, true);
          for (var tt of v.files) {
            var wt = tt.filename;
            ve.addRunDependency(`fp ${wt}`);
          }
          async function pt(xt) {
            Be(xt, "Loading data file failed."), Be(xt.constructor.name === ArrayBuffer.name, "bad input to processPackageData " + xt.constructor.name);
            var Ut = new Uint8Array(xt);
            for (var an of v.files) {
              var En = an.filename, zt = Ut.subarray(an.start, an.end);
              ve.FS_createDataFile(En, null, zt, true, true, true), ve.removeRunDependency(`fp ${En}`);
            }
            ve.removeRunDependency("datafile_build/micropolisengine.data");
          }
          ve.addRunDependency("datafile_build/micropolisengine.data"), ve.preloadResults || (ve.preloadResults = {}), ve.preloadResults[k] = {
            fromCache: false
          }, xe || (xe = await ge), pt(xe);
        }
        t.calledRun ? ke(t) : (t.preRun || (t.preRun = []), t.preRun.push(ke));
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
    }, w = import.meta.url, b = "";
    function y(s) {
      return t.locateFile ? t.locateFile(s, b) : b + s;
    }
    var _, S;
    if (o) {
      if (!(((_e2 = (_d2 = globalThis.process) == null ? void 0 : _d2.versions) == null ? void 0 : _e2.node) && ((_f2 = globalThis.process) == null ? void 0 : _f2.type) != "renderer")) throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");
      var g = d("node:fs");
      w.startsWith("file:") && (b = d("node:path").dirname(d("node:url").fileURLToPath(w)) + "/"), S = (l) => {
        l = R(l) ? new URL(l) : l;
        var u = g.readFileSync(l);
        return x(Buffer.isBuffer(u)), u;
      }, _ = async (l, u = true) => {
        l = R(l) ? new URL(l) : l;
        var p = g.readFileSync(l, u ? void 0 : "utf8");
        return x(u ? Buffer.isBuffer(p) : typeof p == "string"), p;
      }, process.argv.length > 1 && process.argv[1].replace(/\\/g, "/"), process.argv.slice(2), f = (l, u) => {
        throw process.exitCode = l, u;
      };
    } else if (!c) if (r || i) {
      try {
        b = new URL(".", w).href;
      } catch {
      }
      if (!(globalThis.window || globalThis.WorkerGlobalScope)) throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");
      i && (S = (s) => {
        var l = new XMLHttpRequest();
        return l.open("GET", s, false), l.responseType = "arraybuffer", l.send(null), new Uint8Array(l.response);
      }), _ = async (s) => {
        x(!R(s), "readAsync does not work with file:// URLs");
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
    var C = false;
    function x(s, l) {
      s || Q("Assertion failed" + (l ? ": " + l : ""));
    }
    var R = (s) => s.startsWith("file://");
    function D() {
      var s = Fo();
      x((s & 3) == 0), s == 0 && (s += 4), J[s >> 2] = 34821223, J[s + 4 >> 2] = 2310721022, J[0] = 1668509029;
    }
    function j() {
      if (!C) {
        var s = Fo();
        s == 0 && (s += 4);
        var l = J[s >> 2], u = J[s + 4 >> 2];
        (l != 34821223 || u != 2310721022) && Q(`Stack overflow! Stack cookie has been overwritten at ${nt(s)}, expected hex dwords 0x89BACDFE and 0x2135467, but received ${nt(u)} ${nt(l)}`), J[0] != 1668509029 && Q("Runtime error: The application has corrupted its heap memory area (address zero)!");
      }
    }
    (() => {
      var s = new Int16Array(1), l = new Int8Array(s.buffer);
      s[0] = 25459, (l[0] !== 115 || l[1] !== 99) && Q("Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)");
    })();
    function $(s) {
      Object.getOwnPropertyDescriptor(t, s) || Object.defineProperty(t, s, {
        configurable: true,
        set() {
          Q(`Attempt to set \`Module.${s}\` after it has already been processed.  This can happen, for example, when code is injected via '--post-js' rather than '--pre-js'`);
        }
      });
    }
    function te(s) {
      return () => x(false, `call to '${s}' via reference taken before Wasm module initialization`);
    }
    function ue(s) {
      Object.getOwnPropertyDescriptor(t, s) && Q(`\`Module.${s}\` was supplied but \`${s}\` not included in INCOMING_MODULE_JS_API`);
    }
    function Y(s) {
      return s === "FS_createPath" || s === "FS_createDataFile" || s === "FS_createPreloadedFile" || s === "FS_preloadFile" || s === "FS_unlink" || s === "addRunDependency" || s === "FS_createLazyFile" || s === "FS_createDevice" || s === "removeRunDependency";
    }
    function G(s) {
      Z(s);
    }
    function Z(s) {
      Object.getOwnPropertyDescriptor(t, s) || Object.defineProperty(t, s, {
        configurable: true,
        get() {
          var l = `'${s}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)`;
          Y(s) && (l += ". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"), Q(l);
        }
      });
    }
    var pe, me, Me = false;
    function _e() {
      var s = ys.buffer;
      He = new Int8Array(s), gt = new Int16Array(s), ot = new Uint8Array(s), t.HEAPU16 = de = new Uint16Array(s), Ge = new Int32Array(s), J = new Uint32Array(s), Et = new Float32Array(s), re = new Float64Array(s), ze = new BigInt64Array(s), Ze = new BigUint64Array(s);
    }
    x(globalThis.Int32Array && globalThis.Float64Array && Int32Array.prototype.subarray && Int32Array.prototype.set, "JS engine does not provide full typed array support");
    function Oe() {
      if (t.preRun) for (typeof t.preRun == "function" && (t.preRun = [
        t.preRun
      ]); t.preRun.length; ) $e(t.preRun.shift());
      $("preRun"), ut(Te);
    }
    function be() {
      x(!Me), Me = true, j(), !t.noFSInit && !m.initialized && m.init(), Jr.__wasm_call_ctors(), m.ignorePermissions = false;
    }
    function Le() {
      if (j(), t.postRun) for (typeof t.postRun == "function" && (t.postRun = [
        t.postRun
      ]); t.postRun.length; ) fe(t.postRun.shift());
      $("postRun"), ut(V);
    }
    function Q(s) {
      var _a4;
      (_a4 = t.onAbort) == null ? void 0 : _a4.call(t, s), s = `Aborted(${s})`, M(s), C = true;
      var l = new WebAssembly.RuntimeError(s);
      throw me == null ? void 0 : me(l), l;
    }
    function W(s, l) {
      return (...u) => {
        x(Me, `native function \`${s}\` called before runtime initialization`);
        var p = Jr[s];
        return x(p, `exported native function \`${s}\` not found`), x(u.length <= l, `native function \`${s}\` called with ${u.length} args but expects ${l}`), p(...u);
      };
    }
    var z;
    function le() {
      return t.locateFile ? y("micropolisengine.wasm") : new URL("" + new URL("../assets/micropolisengine.B441rtZA.wasm", import.meta.url).href, import.meta.url).href;
    }
    function ye(s) {
      if (s == z && E) return new Uint8Array(E);
      if (S) return S(s);
      throw "both async and sync fetching of the wasm failed";
    }
    async function Re(s) {
      if (!E) try {
        var l = await _(s);
        return new Uint8Array(l);
      } catch {
      }
      return ye(s);
    }
    async function Ne(s, l) {
      try {
        var u = await Re(s), p = await WebAssembly.instantiate(u, l);
        return p;
      } catch (v) {
        M(`failed to asynchronously prepare wasm: ${v}`), R(s) && M(`warning: Loading from a file URI (${s}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`), Q(v);
      }
    }
    async function we(s, l, u) {
      if (!s && !o) try {
        var p = fetch(l, {
          credentials: "same-origin"
        }), v = await WebAssembly.instantiateStreaming(p, u);
        return v;
      } catch (k) {
        M(`wasm streaming compile failed: ${k}`), M("falling back to ArrayBuffer instantiation");
      }
      return Ne(l, u);
    }
    function We() {
      var s = {
        env: ec,
        wasi_snapshot_preview1: ec
      };
      return s;
    }
    async function Je() {
      function s(A, F) {
        return Jr = A.exports, Ph(Jr), _e(), Jr;
      }
      var l = t;
      function u(A) {
        return x(t === l, "the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?"), l = null, s(A.instance);
      }
      var p = We();
      if (t.instantiateWasm) return new Promise((A, F) => {
        try {
          t.instantiateWasm(p, (U, ee) => {
            A(s(U, ee));
          });
        } catch (U) {
          M(`Module.instantiateWasm callback failed with error: ${U}`), F(U);
        }
      });
      z ?? (z = le());
      var v = await we(E, z, p), k = u(v);
      return k;
    }
    class ct {
      constructor(l) {
        __publicField(this, "name", "ExitStatus");
        this.message = `Program terminated with exit(${l})`, this.status = l;
      }
    }
    var gt, Ge, ze, He, Et, re, de, J, Ze, ot, ut = (s) => {
      for (; s.length > 0; ) s.shift()(t);
    }, V = [], fe = (s) => V.push(s), Te = [], $e = (s) => Te.push(s), it = true;
    function nt(s) {
      return x(typeof s == "number", `ptrToString expects a number, got ${typeof s}`), s >>>= 0, "0x" + s.toString(16).padStart(8, "0");
    }
    var qe = (s) => {
      qe.shown || (qe.shown = {}), qe.shown[s] || (qe.shown[s] = 1, o && (s = "warning: " + s), M(s));
    }, Rt = globalThis.TextDecoder && new TextDecoder(), qt = (s, l, u, p) => {
      var v = l + u;
      if (p) return v;
      for (; s[l] && !(l >= v); ) ++l;
      return l;
    }, $t = (s, l = 0, u, p) => {
      var v = qt(s, l, u, p);
      if (v - l > 16 && s.buffer && Rt) return Rt.decode(s.subarray(l, v));
      for (var k = ""; l < v; ) {
        var A = s[l++];
        if (!(A & 128)) {
          k += String.fromCharCode(A);
          continue;
        }
        var F = s[l++] & 63;
        if ((A & 224) == 192) {
          k += String.fromCharCode((A & 31) << 6 | F);
          continue;
        }
        var U = s[l++] & 63;
        if ((A & 240) == 224 ? A = (A & 15) << 12 | F << 6 | U : ((A & 248) != 240 && qe(`Invalid UTF-8 leading byte ${nt(A)} encountered when deserializing a UTF-8 string in wasm memory to a JS string!`), A = (A & 7) << 18 | F << 12 | U << 6 | s[l++] & 63), A < 65536) k += String.fromCharCode(A);
        else {
          var ee = A - 65536;
          k += String.fromCharCode(55296 | ee >> 10, 56320 | ee & 1023);
        }
      }
      return k;
    }, Vt = (s, l, u) => (x(typeof s == "number", `UTF8ToString expects a number (got ${typeof s})`), s ? $t(ot, s, l, u) : ""), Xe = (s, l, u, p) => Q(`Assertion failed: ${Vt(s)}, at: ` + [
      l ? Vt(l) : "unknown filename",
      u,
      p ? Vt(p) : "unknown function"
    ]);
    class at {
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
        l = l ? 1 : 0, He[this.ptr + 12] = l;
      }
      get_caught() {
        return He[this.ptr + 12] != 0;
      }
      set_rethrown(l) {
        l = l ? 1 : 0, He[this.ptr + 13] = l;
      }
      get_rethrown() {
        return He[this.ptr + 13] != 0;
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
    var Ln = (s, l, u) => {
      var p = new at(s);
      p.init(l, u), x(false, "Exception thrown, but exception catching is not enabled. Compile with -sNO_DISABLE_EXCEPTION_CATCHING or -sEXCEPTION_CATCHING_ALLOWED=[..] to catch.");
    }, pn = () => {
      x(Gt.varargs != null);
      var s = Ge[+Gt.varargs >> 2];
      return Gt.varargs += 4, s;
    }, mn = pn, Ke = {
      isAbs: (s) => s.charAt(0) === "/",
      splitPath: (s) => {
        var l = /^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;
        return l.exec(s).slice(1);
      },
      normalizeArray: (s, l) => {
        for (var u = 0, p = s.length - 1; p >= 0; p--) {
          var v = s[p];
          v === "." ? s.splice(p, 1) : v === ".." ? (s.splice(p, 1), u++) : u && (s.splice(p, 1), u--);
        }
        if (l) for (; u; u--) s.unshift("..");
        return s;
      },
      normalize: (s) => {
        var l = Ke.isAbs(s), u = s.slice(-1) === "/";
        return s = Ke.normalizeArray(s.split("/").filter((p) => !!p), !l).join("/"), !s && !l && (s = "."), s && u && (s += "/"), (l ? "/" : "") + s;
      },
      dirname: (s) => {
        var l = Ke.splitPath(s), u = l[0], p = l[1];
        return !u && !p ? "." : (p && (p = p.slice(0, -1)), u + p);
      },
      basename: (s) => s && s.match(/([^\/]+|\/)\/*$/)[1],
      join: (...s) => Ke.normalize(s.join("/")),
      join2: (s, l) => Ke.normalize(s + "/" + l)
    }, cn = () => {
      if (o) {
        var s = d("node:crypto");
        return (l) => s.randomFillSync(l);
      }
      return (l) => (crypto.getRandomValues(l), 0);
    }, gn = (s) => (gn = cn())(s), en = {
      resolve: (...s) => {
        for (var l = "", u = false, p = s.length - 1; p >= -1 && !u; p--) {
          var v = p >= 0 ? s[p] : m.cwd();
          if (typeof v != "string") throw new TypeError("Arguments to path.resolve must be strings");
          if (!v) return "";
          l = v + "/" + l, u = Ke.isAbs(v);
        }
        return l = Ke.normalizeArray(l.split("/").filter((k) => !!k), !u).join("/"), (u ? "/" : "") + l || ".";
      },
      relative: (s, l) => {
        s = en.resolve(s).slice(1), l = en.resolve(l).slice(1);
        function u(ee) {
          for (var ge = 0; ge < ee.length && ee[ge] === ""; ge++) ;
          for (var xe = ee.length - 1; xe >= 0 && ee[xe] === ""; xe--) ;
          return ge > xe ? [] : ee.slice(ge, xe - ge + 1);
        }
        for (var p = u(s.split("/")), v = u(l.split("/")), k = Math.min(p.length, v.length), A = k, F = 0; F < k; F++) if (p[F] !== v[F]) {
          A = F;
          break;
        }
        for (var U = [], F = A; F < p.length; F++) U.push("..");
        return U = U.concat(v.slice(A)), U.join("/");
      }
    }, bn = [], vn = (s) => {
      for (var l = 0, u = 0; u < s.length; ++u) {
        var p = s.charCodeAt(u);
        p <= 127 ? l++ : p <= 2047 ? l += 2 : p >= 55296 && p <= 57343 ? (l += 4, ++u) : l += 3;
      }
      return l;
    }, Wn = (s, l, u, p) => {
      if (x(typeof s == "string", `stringToUTF8Array expects a string (got ${typeof s})`), !(p > 0)) return 0;
      for (var v = u, k = u + p - 1, A = 0; A < s.length; ++A) {
        var F = s.codePointAt(A);
        if (F <= 127) {
          if (u >= k) break;
          l[u++] = F;
        } else if (F <= 2047) {
          if (u + 1 >= k) break;
          l[u++] = 192 | F >> 6, l[u++] = 128 | F & 63;
        } else if (F <= 65535) {
          if (u + 2 >= k) break;
          l[u++] = 224 | F >> 12, l[u++] = 128 | F >> 6 & 63, l[u++] = 128 | F & 63;
        } else {
          if (u + 3 >= k) break;
          F > 1114111 && qe(`Invalid Unicode code point ${nt(F)} encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF).`), l[u++] = 240 | F >> 18, l[u++] = 128 | F >> 12 & 63, l[u++] = 128 | F >> 6 & 63, l[u++] = 128 | F & 63, A++;
        }
      }
      return l[u] = 0, u - v;
    }, nr = (s, l, u) => {
      var p = vn(s) + 1, v = new Array(p), k = Wn(s, v, 0, v.length);
      return v.length = k, v;
    }, pr = () => {
      var _a4;
      if (!bn.length) {
        var s = null;
        if (o) {
          var l = 256, u = Buffer.alloc(l), p = 0, v = process.stdin.fd;
          try {
            p = g.readSync(v, u, 0, l);
          } catch (k) {
            if (k.toString().includes("EOF")) p = 0;
            else throw k;
          }
          p > 0 && (s = u.slice(0, p).toString("utf-8"));
        } else ((_a4 = globalThis.window) == null ? void 0 : _a4.prompt) && (s = window.prompt("Input: "), s !== null && (s += `
`));
        if (!s) return null;
        bn = nr(s);
      }
      return bn.shift();
    }, _n = {
      ttys: [],
      init() {
      },
      shutdown() {
      },
      register(s, l) {
        _n.ttys[s] = {
          input: [],
          output: [],
          ops: l
        }, m.registerDevice(s, _n.stream_ops);
      },
      stream_ops: {
        open(s) {
          var l = _n.ttys[s.node.rdev];
          if (!l) throw new m.ErrnoError(43);
          s.tty = l, s.seekable = false;
        },
        close(s) {
          s.tty.ops.fsync(s.tty);
        },
        fsync(s) {
          s.tty.ops.fsync(s.tty);
        },
        read(s, l, u, p, v) {
          if (!s.tty || !s.tty.ops.get_char) throw new m.ErrnoError(60);
          for (var k = 0, A = 0; A < p; A++) {
            var F;
            try {
              F = s.tty.ops.get_char(s.tty);
            } catch {
              throw new m.ErrnoError(29);
            }
            if (F === void 0 && k === 0) throw new m.ErrnoError(6);
            if (F == null) break;
            k++, l[u + A] = F;
          }
          return k && (s.node.atime = Date.now()), k;
        },
        write(s, l, u, p, v) {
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
          return pr();
        },
        put_char(s, l) {
          l === null || l === 10 ? (T($t(s.output)), s.output = []) : l != 0 && s.output.push(l);
        },
        fsync(s) {
          var _a4;
          ((_a4 = s.output) == null ? void 0 : _a4.length) > 0 && (T($t(s.output)), s.output = []);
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
          l === null || l === 10 ? (M($t(s.output)), s.output = []) : l != 0 && s.output.push(l);
        },
        fsync(s) {
          var _a4;
          ((_a4 = s.output) == null ? void 0 : _a4.length) > 0 && (M($t(s.output)), s.output = []);
        }
      }
    }, dt = (s) => {
      Q("internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported");
    }, Se = {
      ops_table: null,
      mount(s) {
        return Se.createNode(null, "/", 16895, 0);
      },
      createNode(s, l, u, p) {
        if (m.isBlkdev(u) || m.isFIFO(u)) throw new m.ErrnoError(63);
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
            stream: m.chrdev_stream_ops
          }
        });
        var v = m.createNode(s, l, u, p);
        return m.isDir(v.mode) ? (v.node_ops = Se.ops_table.dir.node, v.stream_ops = Se.ops_table.dir.stream, v.contents = {}) : m.isFile(v.mode) ? (v.node_ops = Se.ops_table.file.node, v.stream_ops = Se.ops_table.file.stream, v.usedBytes = 0, v.contents = Se.emptyFileContents ?? (Se.emptyFileContents = new Uint8Array(0))) : m.isLink(v.mode) ? (v.node_ops = Se.ops_table.link.node, v.stream_ops = Se.ops_table.link.stream) : m.isChrdev(v.mode) && (v.node_ops = Se.ops_table.chrdev.node, v.stream_ops = Se.ops_table.chrdev.stream), v.atime = v.mtime = v.ctime = Date.now(), s && (s.contents[l] = v, s.atime = s.mtime = s.ctime = v.atime), v;
      },
      getFileDataAsTypedArray(s) {
        return x(m.isFile(s.mode), "getFileDataAsTypedArray called on non-file"), s.contents.subarray(0, s.usedBytes);
      },
      expandFileStorage(s, l) {
        var u = s.contents.length;
        if (!(u >= l)) {
          var p = 1024 * 1024;
          l = Math.max(l, u * (u < p ? 2 : 1.125) >>> 0), u && (l = Math.max(l, 256));
          var v = Se.getFileDataAsTypedArray(s);
          s.contents = new Uint8Array(l), s.contents.set(v);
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
          l.size !== void 0 && Se.resizeFileStorage(s, l.size);
        },
        lookup(s, l) {
          throw new m.ErrnoError(44);
        },
        mknod(s, l, u, p) {
          return Se.createNode(s, l, u, p);
        },
        rename(s, l, u) {
          var p;
          try {
            p = m.lookupNode(l, u);
          } catch {
          }
          if (p) {
            if (m.isDir(s.mode)) for (var v in p.contents) throw new m.ErrnoError(55);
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
          var p = Se.createNode(s, l, 41471, 0);
          return p.link = u, p;
        },
        readlink(s) {
          if (!m.isLink(s.mode)) throw new m.ErrnoError(28);
          return s.link;
        }
      },
      stream_ops: {
        read(s, l, u, p, v) {
          var k = s.node.contents;
          if (v >= s.node.usedBytes) return 0;
          var A = Math.min(s.node.usedBytes - v, p);
          return x(A >= 0), l.set(k.subarray(v, v + A), u), A;
        },
        write(s, l, u, p, v, k) {
          if (x(l.subarray, "FS.write expects a TypedArray"), l.buffer === He.buffer && (k = false), !p) return 0;
          var A = s.node;
          return A.mtime = A.ctime = Date.now(), k ? (x(v === 0, "canOwn must imply no weird position inside the file"), A.contents = l.subarray(u, u + p), A.usedBytes = p) : A.usedBytes === 0 && v === 0 ? (A.contents = l.slice(u, u + p), A.usedBytes = p) : (Se.expandFileStorage(A, v + p), A.contents.set(l.subarray(u, u + p), v), A.usedBytes = Math.max(A.usedBytes, v + p)), p;
        },
        llseek(s, l, u) {
          var p = l;
          if (u === 1 ? p += s.position : u === 2 && m.isFile(s.node.mode) && (p += s.node.usedBytes), p < 0) throw new m.ErrnoError(28);
          return p;
        },
        mmap(s, l, u, p, v) {
          if (!m.isFile(s.node.mode)) throw new m.ErrnoError(43);
          var k, A, F = s.node.contents;
          if (!(v & 2) && F.buffer === He.buffer) A = false, k = F.byteOffset;
          else {
            if (A = true, k = dt(), !k) throw new m.ErrnoError(48);
            F && ((u > 0 || u + l < F.length) && (F.subarray ? F = F.subarray(u, u + l) : F = Array.prototype.slice.call(F, u, u + l)), He.set(F, k));
          }
          return {
            ptr: k,
            allocated: A
          };
        },
        msync(s, l, u, p, v) {
          return Se.stream_ops.write(s, l, 0, p, u, false), 0;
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
    }, sn = (s) => (typeof s == "string" && (s = nr(s)), s.subarray || (s = new Uint8Array(s)), s), tn = (s, l) => {
      var u = 0;
      return s && (u |= 365), l && (u |= 146), u;
    }, B = (s) => Vt(Zl(s)), X = {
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
      var l = await _(s);
      return x(l, `Loading data file "${s}" failed (no arrayBuffer).`), new Uint8Array(l);
    }, De = (...s) => m.createDataFile(...s), je = (s) => {
      for (var l = s; ; ) {
        if (!ft[s]) return s;
        s = l + Math.random();
      }
    }, Ie = 0, vt = null, ft = {}, Dt = null, un = (s) => {
      var _a4;
      if (Ie--, (_a4 = t.monitorRunDependencies) == null ? void 0 : _a4.call(t, Ie), x(s, "removeRunDependency requires an ID"), x(ft[s]), delete ft[s], Ie == 0 && (Dt !== null && (clearInterval(Dt), Dt = null), vt)) {
        var l = vt;
        vt = null, l();
      }
    }, Sn = (s) => {
      var _a4, _b3;
      Ie++, (_a4 = t.monitorRunDependencies) == null ? void 0 : _a4.call(t, Ie), x(s, "addRunDependency requires an ID"), x(!ft[s]), ft[s] = 1, Dt === null && globalThis.setInterval && (Dt = setInterval(() => {
        if (C) {
          clearInterval(Dt), Dt = null;
          return;
        }
        var l = false;
        for (var u in ft) l || (l = true, M("still waiting on run dependencies:")), M(`dependency: ${u}`);
        l && M("(end of list)");
      }, 1e4), (_b3 = Dt.unref) == null ? void 0 : _b3.call(Dt));
    }, Fn = [], jt = async (s, l) => {
      typeof Browser < "u" && Browser.init();
      for (var u of Fn) if (u.canHandle(l)) return x(u.handle.constructor.name === "AsyncFunction", "Filesystem plugin handlers must be async functions (See #24914)"), u.handle(s, l);
      return s;
    }, nn = async (s, l, u, p, v, k, A, F) => {
      var U = l ? en.resolve(Ke.join2(s, l)) : s, ee = je(`cp ${U}`);
      Sn(ee);
      try {
        var ge = u;
        typeof u == "string" && (ge = await Ae(u)), ge = await jt(ge, U), F == null ? void 0 : F(), k || De(s, l, ge, p, v, A);
      } finally {
        un(ee);
      }
    }, Ht = (s, l, u, p, v, k, A, F, U, ee) => {
      nn(s, l, u, p, v, F, U, ee).then(k).catch(A);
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
          super(Me ? B(s) : "");
          __publicField(this, "name", "ErrnoError");
          this.errno = s;
          for (var l in X) if (X[l] === s) {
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
        l.follow_mount ?? (l.follow_mount = true), Ke.isAbs(s) || (s = m.cwd() + "/" + s);
        e: for (var u = 0; u < 40; u++) {
          for (var p = s.split("/").filter((ee) => !!ee), v = m.root, k = "/", A = 0; A < p.length; A++) {
            var F = A === p.length - 1;
            if (F && l.parent) break;
            if (p[A] !== ".") {
              if (p[A] === "..") {
                if (k = Ke.dirname(k), m.isRoot(v)) {
                  s = k + "/" + p.slice(A + 1).join("/"), u--;
                  continue e;
                } else v = v.parent;
                continue;
              }
              k = Ke.join2(k, p[A]);
              try {
                v = m.lookupNode(v, p[A]);
              } catch (ee) {
                if ((ee == null ? void 0 : ee.errno) === 44 && F && l.noent_okay) return {
                  path: k
                };
                throw ee;
              }
              if (m.isMountpoint(v) && (!F || l.follow_mount) && (v = v.mounted.root), m.isLink(v.mode) && (!F || l.follow)) {
                if (!v.node_ops.readlink) throw new m.ErrnoError(52);
                var U = v.node_ops.readlink(v);
                Ke.isAbs(U) || (U = Ke.dirname(k) + "/" + U), s = U + "/" + p.slice(A + 1).join("/");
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
        for (var p = m.hashName(s.id, l), v = m.nameTable[p]; v; v = v.name_next) {
          var k = v.name;
          if (v.parent.id === s.id && k === l) return v;
        }
        return m.lookup(s, l);
      },
      createNode(s, l, u, p) {
        x(typeof s == "object");
        var v = new m.FSNode(s, l, u, p);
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
        var v = m.nodePermissions(s, "wx");
        if (v) return v;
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
        var _a4, _b3;
        var u = m.createStream(s, l);
        return (_b3 = (_a4 = u.stream_ops) == null ? void 0 : _a4.dup) == null ? void 0 : _b3.call(_a4, u), u;
      },
      doSetAttr(s, l, u) {
        var p = s == null ? void 0 : s.stream_ops.setattr, v = p ? s : l;
        p ?? (p = l.node_ops.setattr), m.checkOpExists(p, 63), p(v, u);
      },
      chrdev_stream_ops: {
        open(s) {
          var _a4, _b3;
          var l = m.getDevice(s.node.rdev);
          s.stream_ops = l.stream_ops, (_b3 = (_a4 = s.stream_ops).open) == null ? void 0 : _b3.call(_a4, s);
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
        function v(F) {
          return x(m.syncFSRequests > 0), m.syncFSRequests--, l(F);
        }
        function k(F) {
          if (F) return k.errored ? void 0 : (k.errored = true, v(F));
          ++p >= u.length && v(null);
        }
        for (var A of u) A.type.syncfs ? A.type.syncfs(A, s, k) : k(null);
      },
      mount(s, l, u) {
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
        var F = {
          type: s,
          opts: l,
          mountpoint: u,
          mounts: []
        }, U = s.mount(F);
        return U.mount = F, F.root = U, p ? m.root = U : k && (k.mounted = F, k.mount && k.mount.mounts.push(F)), U;
      },
      unmount(s) {
        var l = m.lookupPath(s, {
          follow_mount: false
        });
        if (!m.isMountpoint(l.node)) throw new m.ErrnoError(28);
        var u = l.node, p = u.mounted, v = m.getMounts(p);
        for (var [k, A] of Object.entries(m.nameTable)) for (; A; ) {
          var F = A.name_next;
          v.includes(A.mount) && m.destroyNode(A), A = F;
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
        }), v = p.node, k = Ke.basename(s);
        if (!k) throw new m.ErrnoError(28);
        if (k === "." || k === "..") throw new m.ErrnoError(20);
        var A = m.mayCreate(v, k);
        if (A) throw new m.ErrnoError(A);
        if (!v.node_ops.mknod) throw new m.ErrnoError(63);
        return v.node_ops.mknod(v, k, l, u);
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
        for (var v of u) if (v) {
          (p || Ke.isAbs(s)) && (p += "/"), p += v;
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
        if (!en.resolve(s)) throw new m.ErrnoError(44);
        var u = m.lookupPath(l, {
          parent: true
        }), p = u.node;
        if (!p) throw new m.ErrnoError(44);
        var v = Ke.basename(l), k = m.mayCreate(p, v);
        if (k) throw new m.ErrnoError(k);
        if (!p.node_ops.symlink) throw new m.ErrnoError(63);
        return p.node_ops.symlink(p, v, s);
      },
      rename(s, l) {
        var u = Ke.dirname(s), p = Ke.dirname(l), v = Ke.basename(s), k = Ke.basename(l), A, F, U;
        if (A = m.lookupPath(s, {
          parent: true
        }), F = A.node, A = m.lookupPath(l, {
          parent: true
        }), U = A.node, !F || !U) throw new m.ErrnoError(44);
        if (F.mount !== U.mount) throw new m.ErrnoError(75);
        var ee = m.lookupNode(F, v), ge = en.relative(s, p);
        if (ge.charAt(0) !== ".") throw new m.ErrnoError(28);
        if (ge = en.relative(l, u), ge.charAt(0) !== ".") throw new m.ErrnoError(55);
        var xe;
        try {
          xe = m.lookupNode(U, k);
        } catch {
        }
        if (ee !== xe) {
          var ke = m.isDir(ee.mode), ve = m.mayDelete(F, v, ke);
          if (ve) throw new m.ErrnoError(ve);
          if (ve = xe ? m.mayDelete(U, k, ke) : m.mayCreate(U, k), ve) throw new m.ErrnoError(ve);
          if (!F.node_ops.rename) throw new m.ErrnoError(63);
          if (m.isMountpoint(ee) || xe && m.isMountpoint(xe)) throw new m.ErrnoError(10);
          if (U !== F && (ve = m.nodePermissions(F, "w"), ve)) throw new m.ErrnoError(ve);
          m.hashRemoveNode(ee);
          try {
            F.node_ops.rename(ee, U, k), ee.parent = U;
          } catch (Be) {
            throw Be;
          } finally {
            m.hashAddNode(ee);
          }
        }
      },
      rmdir(s) {
        var l = m.lookupPath(s, {
          parent: true
        }), u = l.node, p = Ke.basename(s), v = m.lookupNode(u, p), k = m.mayDelete(u, p, true);
        if (k) throw new m.ErrnoError(k);
        if (!u.node_ops.rmdir) throw new m.ErrnoError(63);
        if (m.isMountpoint(v)) throw new m.ErrnoError(10);
        u.node_ops.rmdir(u, p), m.destroyNode(v);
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
        var p = Ke.basename(s), v = m.lookupNode(u, p), k = m.mayDelete(u, p, false);
        if (k) throw new m.ErrnoError(k);
        if (!u.node_ops.unlink) throw new m.ErrnoError(63);
        if (m.isMountpoint(v)) throw new m.ErrnoError(10);
        u.node_ops.unlink(u, p), m.destroyNode(v);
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
        }), p = u.node, v = m.checkOpExists(p.node_ops.getattr, 63);
        return v(p);
      },
      fstat(s) {
        var l = m.getStreamChecked(s), u = l.node, p = l.stream_ops.getattr, v = p ? l : u;
        return p ?? (p = u.node_ops.getattr), m.checkOpExists(p, 63), p(v);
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
          var v = m.lookupPath(s, {
            follow: !u
          });
          p = v.node;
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
        var v;
        if (typeof s == "string") {
          var k = m.lookupPath(s, {
            follow: !p
          });
          v = k.node;
        } else v = s;
        m.doChown(null, v, p);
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
        }), v = p.node, k = m.checkOpExists(v.node_ops.setattr, 63);
        k(v, {
          atime: l,
          mtime: u
        });
      },
      open(s, l, u = 438) {
        if (s === "") throw new m.ErrnoError(44);
        l = Wt(l), l & 64 ? u = u & 4095 | 32768 : u = 0;
        var p, v;
        if (typeof s == "object") p = s;
        else {
          v = s.endsWith("/");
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
          if (v) throw new m.ErrnoError(31);
          p = m.mknod(s, u | 511, 0), A = true;
        }
        if (!p) throw new m.ErrnoError(44);
        if (m.isChrdev(p.mode) && (l &= -513), l & 65536 && !m.isDir(p.mode)) throw new m.ErrnoError(54);
        if (!A) {
          var F = m.mayOpen(p, l);
          if (F) throw new m.ErrnoError(F);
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
      read(s, l, u, p, v) {
        if (x(u >= 0), p < 0 || v < 0) throw new m.ErrnoError(28);
        if (m.isClosed(s)) throw new m.ErrnoError(8);
        if ((s.flags & 2097155) === 1) throw new m.ErrnoError(8);
        if (m.isDir(s.node.mode)) throw new m.ErrnoError(31);
        if (!s.stream_ops.read) throw new m.ErrnoError(28);
        var k = typeof v < "u";
        if (!k) v = s.position;
        else if (!s.seekable) throw new m.ErrnoError(70);
        var A = s.stream_ops.read(s, l, u, p, v);
        return k || (s.position += A), A;
      },
      write(s, l, u, p, v, k) {
        if (x(u >= 0), x(l.subarray, "FS.write expects a TypedArray"), p < 0 || v < 0) throw new m.ErrnoError(28);
        if (m.isClosed(s)) throw new m.ErrnoError(8);
        if (!(s.flags & 2097155)) throw new m.ErrnoError(8);
        if (m.isDir(s.node.mode)) throw new m.ErrnoError(31);
        if (!s.stream_ops.write) throw new m.ErrnoError(28);
        s.seekable && s.flags & 1024 && m.llseek(s, 0, 2);
        var A = typeof v < "u";
        if (!A) v = s.position;
        else if (!s.seekable) throw new m.ErrnoError(70);
        var F = s.stream_ops.write(s, l, u, p, v, k);
        return A || (s.position += F), F;
      },
      mmap(s, l, u, p, v) {
        if (p & 2 && !(v & 2) && (s.flags & 2097155) !== 2) throw new m.ErrnoError(2);
        if ((s.flags & 2097155) === 1) throw new m.ErrnoError(2);
        if (!s.stream_ops.mmap) throw new m.ErrnoError(43);
        if (!l) throw new m.ErrnoError(28);
        return s.stream_ops.mmap(s, l, u, p, v);
      },
      msync(s, l, u, p, v) {
        return x(u >= 0), s.stream_ops.msync ? s.stream_ops.msync(s, l, u, p, v) : 0;
      },
      ioctl(s, l, u) {
        if (!s.stream_ops.ioctl) throw new m.ErrnoError(59);
        return s.stream_ops.ioctl(s, l, u);
      },
      readFile(s, l = {}) {
        l.flags = l.flags || 0, l.encoding = l.encoding || "binary", l.encoding !== "utf8" && l.encoding !== "binary" && Q(`Invalid encoding type "${l.encoding}"`);
        var u = m.open(s, l.flags), p = m.stat(s), v = p.size, k = new Uint8Array(v);
        return m.read(u, k, 0, v, 0), l.encoding === "utf8" && (k = $t(k)), m.close(u), k;
      },
      writeFile(s, l, u = {}) {
        u.flags = u.flags || 577;
        var p = m.open(s, u.flags, u.mode);
        l = sn(l), m.write(p, l, 0, l.byteLength, void 0, u.canOwn), m.close(p);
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
          write: (p, v, k, A, F) => A,
          llseek: () => 0
        }), m.mkdev("/dev/null", m.makedev(1, 3)), _n.register(m.makedev(5, 0), _n.default_tty_ops), _n.register(m.makedev(6, 0), _n.default_tty1_ops), m.mkdev("/dev/tty", m.makedev(5, 0)), m.mkdev("/dev/tty1", m.makedev(6, 0));
        var s = new Uint8Array(1024), l = 0, u = () => (l === 0 && (gn(s), l = s.byteLength), s[--l]);
        m.createDevice("/dev", "random", u), m.createDevice("/dev", "urandom", u), m.mkdir("/dev/shm"), m.mkdir("/dev/shm/tmp");
      },
      createSpecialDirectories() {
        m.mkdir("/proc");
        var s = m.mkdir("/proc/self");
        m.mkdir("/proc/self/fd"), m.mount({
          mount() {
            var l = m.createNode(s, "fd", 16895, 73);
            return l.stream_ops = {
              llseek: Se.stream_ops.llseek
            }, l.node_ops = {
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
            }, l;
          }
        }, {}, "/proc/self/fd");
      },
      createStandardStreams(s, l, u) {
        s ? m.createDevice("/dev", "stdin", s) : m.symlink("/dev/tty", "/dev/stdin"), l ? m.createDevice("/dev", "stdout", null, l) : m.symlink("/dev/tty", "/dev/stdout"), u ? m.createDevice("/dev", "stderr", null, u) : m.symlink("/dev/tty1", "/dev/stderr");
        var p = m.open("/dev/stdin", 0), v = m.open("/dev/stdout", 1), k = m.open("/dev/stderr", 1);
        x(p.fd === 0, `invalid handle for stdin (${p.fd})`), x(v.fd === 1, `invalid handle for stdout (${v.fd})`), x(k.fd === 2, `invalid handle for stderr (${k.fd})`);
      },
      staticInit() {
        m.nameTable = new Array(4096), m.mount(Se, {}, "/"), m.createDefaultDirectories(), m.createDefaultDevices(), m.createSpecialDirectories(), m.filesystems = {
          MEMFS: Se
        };
      },
      init(s, l, u) {
        x(!m.initialized, "FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)"), m.initialized = true, s ?? (s = t.stdin), l ?? (l = t.stdout), u ?? (u = t.stderr), m.createStandardStreams(s, l, u);
      },
      quit() {
        m.initialized = false, Oo(0);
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
          p.parentExists = true, p.parentPath = u.path, p.parentObject = u.node, p.name = Ke.basename(s), u = m.lookupPath(s, {
            follow: !l
          }), p.exists = true, p.path = u.path, p.object = u.node, p.name = u.node.name, p.isRoot = u.path === "/";
        } catch (v) {
          p.error = v.errno;
        }
        return p;
      },
      createPath(s, l, u, p) {
        s = typeof s == "string" ? s : m.getPath(s);
        for (var v = l.split("/").reverse(); v.length; ) {
          var k = v.pop();
          if (k) {
            var A = Ke.join2(s, k);
            try {
              m.mkdir(A);
            } catch (F) {
              if (F.errno != 20) throw F;
            }
            s = A;
          }
        }
        return A;
      },
      createFile(s, l, u, p, v) {
        var k = Ke.join2(typeof s == "string" ? s : m.getPath(s), l), A = tn(p, v);
        return m.create(k, A);
      },
      createDataFile(s, l, u, p, v, k) {
        var A = l;
        s && (s = typeof s == "string" ? s : m.getPath(s), A = l ? Ke.join2(s, l) : s);
        var F = tn(p, v), U = m.create(A, F);
        if (u) {
          u = sn(u), m.chmod(U, F | 146);
          var ee = m.open(U, 577);
          m.write(ee, u, 0, u.length, 0, k), m.close(ee), m.chmod(U, F);
        }
      },
      createDevice(s, l, u, p) {
        var _a4;
        var v = Ke.join2(typeof s == "string" ? s : m.getPath(s), l), k = tn(!!u, !!p);
        (_a4 = m.createDevice).major ?? (_a4.major = 64);
        var A = m.makedev(m.createDevice.major++, 0);
        return m.registerDevice(A, {
          open(F) {
            F.seekable = false;
          },
          close(F) {
            var _a5;
            ((_a5 = p == null ? void 0 : p.buffer) == null ? void 0 : _a5.length) && p(10);
          },
          read(F, U, ee, ge, xe) {
            for (var ke = 0, ve = 0; ve < ge; ve++) {
              var Be;
              try {
                Be = u();
              } catch {
                throw new m.ErrnoError(29);
              }
              if (Be === void 0 && ke === 0) throw new m.ErrnoError(6);
              if (Be == null) break;
              ke++, U[ee + ve] = Be;
            }
            return ke && (F.node.atime = Date.now()), ke;
          },
          write(F, U, ee, ge, xe) {
            for (var ke = 0; ke < ge; ke++) try {
              p(U[ee + ke]);
            } catch {
              throw new m.ErrnoError(29);
            }
            return ge && (F.node.mtime = F.node.ctime = Date.now()), ke;
          }
        }), m.mkdev(v, k, A);
      },
      forceLoadFile(s) {
        if (s.isDevice || s.isFolder || s.link || s.contents) return true;
        if (globalThis.XMLHttpRequest) Q("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");
        else try {
          s.contents = S(s.url);
        } catch {
          throw new m.ErrnoError(29);
        }
      },
      createLazyFile(s, l, u, p, v) {
        class k {
          constructor() {
            __publicField(this, "lengthKnown", false);
            __publicField(this, "chunks", []);
          }
          get(ke) {
            if (!(ke > this.length - 1 || ke < 0)) {
              var ve = ke % this.chunkSize, Be = ke / this.chunkSize | 0;
              return this.getter(Be)[ve];
            }
          }
          setDataGetter(ke) {
            this.getter = ke;
          }
          cacheLength() {
            var ke = new XMLHttpRequest();
            ke.open("HEAD", u, false), ke.send(null), ke.status >= 200 && ke.status < 300 || ke.status === 304 || Q("Couldn't load " + u + ". Status: " + ke.status);
            var ve = Number(ke.getResponseHeader("Content-length")), Be, tt = (Be = ke.getResponseHeader("Accept-Ranges")) && Be === "bytes", wt = (Be = ke.getResponseHeader("Content-Encoding")) && Be === "gzip", pt = 1024 * 1024;
            tt || (pt = ve);
            var xt = (an, En) => {
              an > En && Q("invalid range (" + an + ", " + En + ") or no bytes requested!"), En > ve - 1 && Q("only " + ve + " bytes available! programmer error!");
              var zt = new XMLHttpRequest();
              return zt.open("GET", u, false), ve !== pt && zt.setRequestHeader("Range", "bytes=" + an + "-" + En), zt.responseType = "arraybuffer", zt.overrideMimeType && zt.overrideMimeType("text/plain; charset=x-user-defined"), zt.send(null), zt.status >= 200 && zt.status < 300 || zt.status === 304 || Q("Couldn't load " + u + ". Status: " + zt.status), zt.response !== void 0 ? new Uint8Array(zt.response || []) : nr(zt.responseText || "");
            }, Ut = this;
            Ut.setDataGetter((an) => {
              var En = an * pt, zt = (an + 1) * pt - 1;
              return zt = Math.min(zt, ve - 1), typeof Ut.chunks[an] > "u" && (Ut.chunks[an] = xt(En, zt)), typeof Ut.chunks[an] > "u" && Q("doXHR failed!"), Ut.chunks[an];
            }), (wt || !ve) && (pt = ve = 1, ve = this.getter(0).length, pt = ve, T("LazyFiles on gzip forces download of the whole file when length is accessed")), this._length = ve, this._chunkSize = pt, this.lengthKnown = true;
          }
          get length() {
            return this.lengthKnown || this.cacheLength(), this._length;
          }
          get chunkSize() {
            return this.lengthKnown || this.cacheLength(), this._chunkSize;
          }
        }
        if (globalThis.XMLHttpRequest) {
          i || Q("Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc");
          var A = new k(), F = {
            isDevice: false,
            contents: A
          };
        } else var F = {
          isDevice: false,
          url: u
        };
        var U = m.createFile(s, l, F, p, v);
        F.contents ? U.contents = F.contents : F.url && (U.contents = null, U.url = F.url), Object.defineProperties(U, {
          usedBytes: {
            get: function() {
              return this.contents.length;
            }
          }
        });
        var ee = {};
        for (const [xe, ke] of Object.entries(U.stream_ops)) ee[xe] = (...ve) => (m.forceLoadFile(U), ke(...ve));
        function ge(xe, ke, ve, Be, tt) {
          var wt = xe.node.contents;
          if (tt >= wt.length) return 0;
          var pt = Math.min(wt.length - tt, Be);
          if (x(pt >= 0), wt.slice) for (var xt = 0; xt < pt; xt++) ke[ve + xt] = wt[tt + xt];
          else for (var xt = 0; xt < pt; xt++) ke[ve + xt] = wt.get(tt + xt);
          return pt;
        }
        return ee.read = (xe, ke, ve, Be, tt) => (m.forceLoadFile(U), ge(xe, ke, ve, Be, tt)), ee.mmap = (xe, ke, ve, Be, tt) => {
          m.forceLoadFile(U);
          var wt = dt();
          if (!wt) throw new m.ErrnoError(48);
          return ge(xe, He, wt, ke, ve), {
            ptr: wt,
            allocated: true
          };
        }, U.stream_ops = ee, U;
      }
    }, Gt = {
      calculateAt(s, l, u) {
        if (Ke.isAbs(l)) return l;
        var p;
        if (s === -100) p = m.cwd();
        else {
          var v = Gt.getStreamFromFD(s);
          p = v.path;
        }
        if (l.length == 0) {
          if (!u) throw new m.ErrnoError(44);
          return p;
        }
        return p + "/" + l;
      },
      writeStat(s, l) {
        J[s >> 2] = l.dev, J[s + 4 >> 2] = l.mode, J[s + 8 >> 2] = l.nlink, J[s + 12 >> 2] = l.uid, J[s + 16 >> 2] = l.gid, J[s + 20 >> 2] = l.rdev, ze[s + 24 >> 3] = BigInt(l.size), Ge[s + 32 >> 2] = 4096, Ge[s + 36 >> 2] = l.blocks;
        var u = l.atime.getTime(), p = l.mtime.getTime(), v = l.ctime.getTime();
        return ze[s + 40 >> 3] = BigInt(Math.floor(u / 1e3)), J[s + 48 >> 2] = u % 1e3 * 1e3 * 1e3, ze[s + 56 >> 3] = BigInt(Math.floor(p / 1e3)), J[s + 64 >> 2] = p % 1e3 * 1e3 * 1e3, ze[s + 72 >> 3] = BigInt(Math.floor(v / 1e3)), J[s + 80 >> 2] = v % 1e3 * 1e3 * 1e3, ze[s + 88 >> 3] = BigInt(l.ino), 0;
      },
      writeStatFs(s, l) {
        J[s + 4 >> 2] = l.bsize, J[s + 60 >> 2] = l.bsize, ze[s + 8 >> 3] = BigInt(l.blocks), ze[s + 16 >> 3] = BigInt(l.bfree), ze[s + 24 >> 3] = BigInt(l.bavail), ze[s + 32 >> 3] = BigInt(l.files), ze[s + 40 >> 3] = BigInt(l.ffree), J[s + 48 >> 2] = l.fsid, J[s + 64 >> 2] = l.flags, J[s + 56 >> 2] = l.namelen;
      },
      doMsync(s, l, u, p, v) {
        if (!m.isFile(l.node.mode)) throw new m.ErrnoError(43);
        if (p & 2) return 0;
        var k = ot.slice(s, s + u);
        m.msync(l, k, v, u, p);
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
    function Mr(s, l, u) {
      Gt.varargs = u;
      try {
        var p = Gt.getStreamFromFD(s);
        switch (l) {
          case 0: {
            var v = pn();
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
            var v = pn();
            return p.flags |= v, 0;
          }
          case 12: {
            var v = mn(), A = 0;
            return gt[v + A >> 1] = 2, 0;
          }
          case 13:
          case 14:
            return 0;
        }
        return -28;
      } catch (F) {
        if (typeof m > "u" || F.name !== "ErrnoError") throw F;
        return -F.errno;
      }
    }
    function jr(s, l, u) {
      Gt.varargs = u;
      try {
        var p = Gt.getStreamFromFD(s);
        switch (l) {
          case 21509:
            return p.tty ? 0 : -59;
          case 21505: {
            if (!p.tty) return -59;
            if (p.tty.ops.ioctl_tcgets) {
              var v = p.tty.ops.ioctl_tcgets(p), k = mn();
              Ge[k >> 2] = v.c_iflag || 0, Ge[k + 4 >> 2] = v.c_oflag || 0, Ge[k + 8 >> 2] = v.c_cflag || 0, Ge[k + 12 >> 2] = v.c_lflag || 0;
              for (var A = 0; A < 32; A++) He[k + A + 17] = v.c_cc[A] || 0;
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
              for (var k = mn(), F = Ge[k >> 2], U = Ge[k + 4 >> 2], ee = Ge[k + 8 >> 2], ge = Ge[k + 12 >> 2], xe = [], A = 0; A < 32; A++) xe.push(He[k + A + 17]);
              return p.tty.ops.ioctl_tcsets(p.tty, l, {
                c_iflag: F,
                c_oflag: U,
                c_cflag: ee,
                c_lflag: ge,
                c_cc: xe
              });
            }
            return 0;
          }
          case 21519: {
            if (!p.tty) return -59;
            var k = mn();
            return Ge[k >> 2] = 0, 0;
          }
          case 21520:
            return p.tty ? -28 : -59;
          case 21537:
          case 21531: {
            var k = mn();
            return m.ioctl(p, l, k);
          }
          case 21523: {
            if (!p.tty) return -59;
            if (p.tty.ops.ioctl_tiocgwinsz) {
              var ke = p.tty.ops.ioctl_tiocgwinsz(p.tty), k = mn();
              gt[k >> 1] = ke[0], gt[k + 2 >> 1] = ke[1];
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
    function Tn(s, l, u, p) {
      Gt.varargs = p;
      try {
        l = Gt.getStr(l), l = Gt.calculateAt(s, l);
        var v = p ? pn() : 0;
        return m.open(l, u, v).fd;
      } catch (k) {
        if (typeof m > "u" || k.name !== "ErrnoError") throw k;
        return -k.errno;
      }
    }
    var mr = () => Q("native code called abort()"), N = (s) => {
      for (var l = ""; ; ) {
        var u = ot[s++];
        if (!u) return l;
        l += String.fromCharCode(u);
      }
    }, ce = {}, Fe = {}, Qe = {}, yt = class extends Error {
      constructor(l) {
        super(l), this.name = "BindingError";
      }
    }, Ce = (s) => {
      throw new yt(s);
    };
    function yn(s, l, u = {}) {
      var p = l.name;
      if (s || Ce(`type "${p}" must have a positive integer typeid pointer`), Fe.hasOwnProperty(s)) {
        if (u.ignoreDuplicateRegistrations) return;
        Ce(`Cannot register type '${p}' twice`);
      }
      if (Fe[s] = l, delete Qe[s], ce.hasOwnProperty(s)) {
        var v = ce[s];
        delete ce[s], v.forEach((k) => k());
      }
    }
    function et(s, l, u = {}) {
      return yn(s, l, u);
    }
    var Yt = (s, l, u) => {
      switch (l) {
        case 1:
          return u ? (p) => He[p] : (p) => ot[p];
        case 2:
          return u ? (p) => gt[p >> 1] : (p) => de[p >> 1];
        case 4:
          return u ? (p) => Ge[p >> 2] : (p) => J[p >> 2];
        case 8:
          return u ? (p) => ze[p >> 3] : (p) => Ze[p >> 3];
        default:
          throw new TypeError(`invalid integer width (${l}): ${s}`);
      }
    }, ht = (s) => {
      if (s === null) return "null";
      var l = typeof s;
      return l === "object" || l === "array" || l === "function" ? s.toString() : "" + s;
    }, dn = (s, l, u, p) => {
      if (l < u || l > p) throw new TypeError(`Passing a number "${ht(l)}" from JS side to C/C++ side to an argument of type "${s}", which is outside the valid range [${u}, ${p}]!`);
    }, Ue = (s, l, u, p, v) => {
      l = N(l);
      const k = p === 0n;
      let A = (F) => F;
      if (k) {
        const F = u * 8;
        A = (U) => BigInt.asUintN(F, U), v = A(v);
      }
      et(s, {
        name: l,
        fromWireType: A,
        toWireType: (F, U) => {
          if (typeof U == "number") U = BigInt(U);
          else if (typeof U != "bigint") throw new TypeError(`Cannot convert "${ht(U)}" to ${l}`);
          return dn(l, U, p, v), U;
        },
        readValueFromPointer: Yt(l, u, !k),
        destructorFunction: null
      });
    }, Pe = (s, l, u, p) => {
      l = N(l), et(s, {
        name: l,
        fromWireType: function(v) {
          return !!v;
        },
        toWireType: function(v, k) {
          return k ? u : p;
        },
        readValueFromPointer: function(v) {
          return this.fromWireType(ot[v]);
        },
        destructorFunction: null
      });
    }, Ve = (s) => ({
      count: s.count,
      deleteScheduled: s.deleteScheduled,
      preservePointerOnDelete: s.preservePointerOnDelete,
      ptr: s.ptr,
      ptrType: s.ptrType,
      smartPtr: s.smartPtr,
      smartPtrType: s.smartPtrType
    }), It = (s) => {
      function l(u) {
        return u.$$.ptrType.registeredClass.name;
      }
      Ce(l(s) + " instance already deleted");
    }, on = false, Cr = (s) => {
    }, zn = (s) => {
      s.smartPtr ? s.smartPtrType.rawDestructor(s.smartPtr) : s.ptrType.registeredClass.rawDestructor(s.ptr);
    }, Hn = (s) => {
      s.count.value -= 1;
      var l = s.count.value === 0;
      l && zn(s);
    }, Gr = (s, l, u) => {
      if (l === u) return s;
      if (u.baseClass === void 0) return null;
      var p = Gr(s, l, u.baseClass);
      return p === null ? null : u.downcast(p);
    }, gr = {}, us = {}, ds = (s, l) => {
      for (l === void 0 && Ce("ptr should not be undefined"); s.baseClass; ) l = s.upcast(l), s = s.baseClass;
      return l;
    }, To = (s, l) => (l = ds(s, l), us[l]), Eo = class extends Error {
      constructor(l) {
        super(l), this.name = "InternalError";
      }
    }, er = (s) => {
      throw new Eo(s);
    }, Xr = (s, l) => {
      (!l.ptrType || !l.ptr) && er("makeClassHandle requires ptr and ptrType");
      var u = !!l.smartPtrType, p = !!l.smartPtr;
      return u !== p && er("Both smartPtrType and smartPtr must be specified"), l.count = {
        value: 1
      }, Pi(Object.create(s, {
        $$: {
          value: l,
          writable: true
        }
      }));
    };
    function fs(s) {
      var l = this.getPointee(s);
      if (!l) return this.destructor(s), null;
      var u = To(this.registeredClass, l);
      if (u !== void 0) {
        if (u.$$.count.value === 0) return u.$$.ptr = l, u.$$.smartPtr = s, u.clone();
        var p = u.clone();
        return this.destructor(s), p;
      }
      function v() {
        return this.isSmartPointer ? Xr(this.registeredClass.instancePrototype, {
          ptrType: this.pointeeType,
          ptr: l,
          smartPtrType: this,
          smartPtr: s
        }) : Xr(this.registeredClass.instancePrototype, {
          ptrType: this,
          ptr: s
        });
      }
      var k = this.registeredClass.getActualType(l), A = gr[k];
      if (!A) return v.call(this);
      var F;
      this.isConst ? F = A.constPointerType : F = A.pointerType;
      var U = Gr(l, this.registeredClass, F.registeredClass);
      return U === null ? v.call(this) : this.isSmartPointer ? Xr(F.registeredClass.instancePrototype, {
        ptrType: F,
        ptr: U,
        smartPtrType: this,
        smartPtr: s
      }) : Xr(F.registeredClass.instancePrototype, {
        ptrType: F,
        ptr: U
      });
    }
    var Pi = (s) => globalThis.FinalizationRegistry ? (on = new FinalizationRegistry((l) => {
      console.warn(l.leakWarning), Hn(l.$$);
    }), Pi = (l) => {
      var u = l.$$, p = !!u.smartPtr;
      if (p) {
        var v = {
          $$: u
        }, k = u.ptrType.registeredClass, A = new Error(`Embind found a leaked C++ instance ${k.name} <${nt(u.ptr)}>.
We'll free it automatically in this case, but this functionality is not reliable across various environments.
Make sure to invoke .delete() manually once you're done with the instance instead.
Originally allocated`);
        "captureStackTrace" in Error && Error.captureStackTrace(A, fs), v.leakWarning = A.stack.replace(/^Error: /, ""), on.register(l, v, l);
      }
      return l;
    }, Cr = (l) => on.unregister(l), Pi(s)) : (Pi = (l) => l, s), af = () => {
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
          if (this.$$.ptr || It(this), this.$$.preservePointerOnDelete) return this.$$.count.value += 1, this;
          var u = Pi(Object.create(Object.getPrototypeOf(this), {
            $$: {
              value: Ve(this.$$)
            }
          }));
          return u.$$.count.value += 1, u.$$.deleteScheduled = false, u;
        },
        delete() {
          this.$$.ptr || It(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && Ce("Object already scheduled for deletion"), Cr(this), Hn(this.$$), this.$$.preservePointerOnDelete || (this.$$.smartPtr = void 0, this.$$.ptr = void 0);
        },
        isDeleted() {
          return !this.$$.ptr;
        },
        deleteLater() {
          return this.$$.ptr || It(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && Ce("Object already scheduled for deletion"), this.$$.deleteScheduled = true, this;
        }
      });
      const l = Symbol.dispose;
      l && (s[l] = s.delete);
    };
    function hs() {
    }
    var ps = (s, l) => Object.defineProperty(l, "name", {
      value: s
    }), Ul = (s, l, u) => {
      if (s[l].overloadTable === void 0) {
        var p = s[l];
        s[l] = function(...v) {
          return s[l].overloadTable.hasOwnProperty(v.length) || Ce(`Function '${u}' called with an invalid number of arguments (${v.length}) - expects one of (${s[l].overloadTable})!`), s[l].overloadTable[v.length].apply(this, v);
        }, s[l].overloadTable = [], s[l].overloadTable[p.argCount] = p;
      }
    }, Mi = (s, l, u) => {
      t.hasOwnProperty(s) ? ((u === void 0 || t[s].overloadTable !== void 0 && t[s].overloadTable[u] !== void 0) && Ce(`Cannot register public name '${s}' twice`), Ul(t, s, s), t[s].overloadTable.hasOwnProperty(u) && Ce(`Cannot register multiple overloads of a function with the same number of arguments (${u})!`), t[s].overloadTable[u] = l) : (t[s] = l, t[s].argCount = u);
    }, lf = 48, cf = 57, uf = (s) => {
      x(typeof s == "string"), s = s.replace(/[^a-zA-Z0-9_]/g, "$");
      var l = s.charCodeAt(0);
      return l >= lf && l <= cf ? `_${s}` : s;
    };
    function df(s, l, u, p, v, k, A, F) {
      this.name = s, this.constructor = l, this.instancePrototype = u, this.rawDestructor = p, this.baseClass = v, this.getActualType = k, this.upcast = A, this.downcast = F, this.pureVirtualFunctions = [];
    }
    var ms = (s, l, u) => {
      for (; l !== u; ) l.upcast || Ce(`Expected null or instance of ${u.name}, got an instance of ${l.name}`), s = l.upcast(s), l = l.baseClass;
      return s;
    };
    function ff(s, l) {
      if (l === null) return this.isReference && Ce(`null is not a valid ${this.name}`), 0;
      l.$$ || Ce(`Cannot pass "${ht(l)}" as a ${this.name}`), l.$$.ptr || Ce(`Cannot pass deleted object as a pointer of type ${this.name}`);
      var u = l.$$.ptrType.registeredClass, p = ms(l.$$.ptr, u, this.registeredClass);
      return p;
    }
    function hf(s, l) {
      var u;
      if (l === null) return this.isReference && Ce(`null is not a valid ${this.name}`), this.isSmartPointer ? (u = this.rawConstructor(), s !== null && s.push(this.rawDestructor, u), u) : 0;
      (!l || !l.$$) && Ce(`Cannot pass "${ht(l)}" as a ${this.name}`), l.$$.ptr || Ce(`Cannot pass deleted object as a pointer of type ${this.name}`), !this.isConst && l.$$.ptrType.isConst && Ce(`Cannot convert argument of type ${l.$$.smartPtrType ? l.$$.smartPtrType.name : l.$$.ptrType.name} to parameter type ${this.name}`);
      var p = l.$$.ptrType.registeredClass;
      if (u = ms(l.$$.ptr, p, this.registeredClass), this.isSmartPointer) switch (l.$$.smartPtr === void 0 && Ce("Passing raw pointer to smart pointer is illegal"), this.sharingPolicy) {
        case 0:
          l.$$.smartPtrType === this ? u = l.$$.smartPtr : Ce(`Cannot convert argument of type ${l.$$.smartPtrType ? l.$$.smartPtrType.name : l.$$.ptrType.name} to parameter type ${this.name}`);
          break;
        case 1:
          u = l.$$.smartPtr;
          break;
        case 2:
          if (l.$$.smartPtrType === this) u = l.$$.smartPtr;
          else {
            var v = l.clone();
            u = this.rawShare(u, Nn.toHandle(() => v.delete())), s !== null && s.push(this.rawDestructor, u);
          }
          break;
        default:
          Ce("Unsupported sharing policy");
      }
      return u;
    }
    function pf(s, l) {
      if (l === null) return this.isReference && Ce(`null is not a valid ${this.name}`), 0;
      l.$$ || Ce(`Cannot pass "${ht(l)}" as a ${this.name}`), l.$$.ptr || Ce(`Cannot pass deleted object as a pointer of type ${this.name}`), l.$$.ptrType.isConst && Ce(`Cannot convert argument of type ${l.$$.ptrType.name} to parameter type ${this.name}`);
      var u = l.$$.ptrType.registeredClass, p = ms(l.$$.ptr, u, this.registeredClass);
      return p;
    }
    function gs(s) {
      return this.fromWireType(J[s >> 2]);
    }
    var mf = () => {
      Object.assign(vs.prototype, {
        getPointee(s) {
          return this.rawGetPointee && (s = this.rawGetPointee(s)), s;
        },
        destructor(s) {
          var _a4;
          (_a4 = this.rawDestructor) == null ? void 0 : _a4.call(this, s);
        },
        readValueFromPointer: gs,
        fromWireType: fs
      });
    };
    function vs(s, l, u, p, v, k, A, F, U, ee, ge) {
      this.name = s, this.registeredClass = l, this.isReference = u, this.isConst = p, this.isSmartPointer = v, this.pointeeType = k, this.sharingPolicy = A, this.rawGetPointee = F, this.rawConstructor = U, this.rawShare = ee, this.rawDestructor = ge, !v && l.baseClass === void 0 ? p ? (this.toWireType = ff, this.destructorFunction = null) : (this.toWireType = pf, this.destructorFunction = null) : this.toWireType = hf;
    }
    var Bl = (s, l, u) => {
      t.hasOwnProperty(s) || er("Replacing nonexistent public symbol"), t[s].overloadTable !== void 0 && u !== void 0 ? t[s].overloadTable[u] = l : (t[s] = l, t[s].argCount = u);
    }, $l = [], gf = (s) => {
      var l = $l[s];
      return l || ($l[s] = l = No.get(s)), x(No.get(s) == l, "JavaScript-side Wasm function table mirror is out of date!"), l;
    }, rr = (s, l, u = false) => {
      x(!u, "Async bindings are only supported with JSPI."), s = N(s);
      function p() {
        var k = gf(l);
        return k;
      }
      var v = p();
      return typeof v != "function" && Ce(`unknown function pointer with signature ${s}: ${l}`), v;
    };
    class vf extends Error {
    }
    var Wl = (s) => {
      var l = Jl(s), u = N(l);
      return vr(l), u;
    }, Kr = (s, l) => {
      var u = [], p = {};
      function v(k) {
        if (!p[k] && !Fe[k]) {
          if (Qe[k]) {
            Qe[k].forEach(v);
            return;
          }
          u.push(k), p[k] = true;
        }
      }
      throw l.forEach(v), new vf(`${s}: ` + u.map(Wl).join([
        ", "
      ]));
    }, ir = (s, l, u) => {
      s.forEach((F) => Qe[F] = l);
      function p(F) {
        var U = u(F);
        U.length !== s.length && er("Mismatched type converter count");
        for (var ee = 0; ee < s.length; ++ee) et(s[ee], U[ee]);
      }
      var v = new Array(l.length), k = [], A = 0;
      for (let [F, U] of l.entries()) Fe.hasOwnProperty(U) ? v[F] = Fe[U] : (k.push(U), ce.hasOwnProperty(U) || (ce[U] = []), ce[U].push(() => {
        v[F] = Fe[U], ++A, A === k.length && p(v);
      }));
      k.length === 0 && p(v);
    }, yf = (s, l, u, p, v, k, A, F, U, ee, ge, xe, ke) => {
      ge = N(ge), k = rr(v, k), F && (F = rr(A, F)), ee && (ee = rr(U, ee)), ke = rr(xe, ke);
      var ve = uf(ge);
      Mi(ve, function() {
        Kr(`Cannot construct ${ge} due to unbound types`, [
          p
        ]);
      }), ir([
        s,
        l,
        u
      ], p ? [
        p
      ] : [], (Be) => {
        var _a4;
        Be = Be[0];
        var tt, wt;
        p ? (tt = Be.registeredClass, wt = tt.instancePrototype) : wt = hs.prototype;
        var pt = ps(ge, function(...Zr) {
          if (Object.getPrototypeOf(this) !== xt) throw new yt(`Use 'new' to construct ${ge}`);
          if (Ut.constructor_body === void 0) throw new yt(`${ge} has no accessible constructor`);
          var Ci = Ut.constructor_body[Zr.length];
          if (Ci === void 0) throw new yt(`Tried to invoke ctor of ${ge} with invalid number of parameters (${Zr.length}) - expected (${Object.keys(Ut.constructor_body).toString()}) parameters instead!`);
          return Ci.apply(this, Zr);
        }), xt = Object.create(wt, {
          constructor: {
            value: pt
          }
        });
        pt.prototype = xt;
        var Ut = new df(ge, pt, xt, ke, tt, k, F, ee);
        Ut.baseClass && ((_a4 = Ut.baseClass).__derivedClasses ?? (_a4.__derivedClasses = []), Ut.baseClass.__derivedClasses.push(Ut));
        var an = new vs(ge, Ut, true, false, false), En = new vs(ge + "*", Ut, false, false, false), zt = new vs(ge + " const*", Ut, false, true, false);
        return gr[s] = {
          pointerType: En,
          constPointerType: zt
        }, Bl(ve, pt), [
          an,
          En,
          zt
        ];
      });
    }, Ao = (s, l) => {
      for (var u = [], p = 0; p < s; p++) u.push(J[l + p * 4 >> 2]);
      return u;
    }, Po = (s) => {
      for (; s.length; ) {
        var l = s.pop(), u = s.pop();
        u(l);
      }
    };
    function zl(s) {
      for (var l = 1; l < s.length; ++l) if (s[l] !== null && s[l].destructorFunction === void 0) return true;
      return false;
    }
    function wf(s, l, u, p, v) {
      if (s < l || s > u) {
        var k = l == u ? l : `${l} to ${u}`;
        v(`function ${p} called with ${s} arguments, expected ${k}`);
      }
    }
    function bf(s, l, u, p) {
      var v = zl(s), k = s.length - 2, A = [], F = [
        "fn"
      ];
      l && F.push("thisWired");
      for (var U = 0; U < k; ++U) A.push(`arg${U}`), F.push(`arg${U}Wired`);
      A = A.join(","), F = F.join(",");
      var ee = `return function (${A}) {
`;
      ee += `checkArgCount(arguments.length, minArgs, maxArgs, humanName, throwBindingError);
`, v && (ee += `var destructors = [];
`);
      var ge = v ? "destructors" : "null", xe = [
        "humanName",
        "throwBindingError",
        "invoker",
        "fn",
        "runDestructors",
        "fromRetWire",
        "toClassParamWire"
      ];
      l && (ee += `var thisWired = toClassParamWire(${ge}, this);
`);
      for (var U = 0; U < k; ++U) {
        var ke = `toArg${U}Wire`;
        ee += `var arg${U}Wired = ${ke}(${ge}, arg${U});
`, xe.push(ke);
      }
      if (ee += (u || p ? "var rv = " : "") + `invoker(${F});
`, v) ee += `runDestructors(destructors);
`;
      else for (var U = l ? 1 : 2; U < s.length; ++U) {
        var ve = U === 1 ? "thisWired" : "arg" + (U - 2) + "Wired";
        s[U].destructorFunction !== null && (ee += `${ve}_dtor(${ve});
`, xe.push(`${ve}_dtor`));
      }
      return u && (ee += `var ret = fromRetWire(rv);
return ret;
`), ee += `}
`, xe.push("checkArgCount", "minArgs", "maxArgs"), ee = `if (arguments.length !== ${xe.length}){ throw new Error(humanName + "Expected ${xe.length} closure arguments " + arguments.length + " given."); }
${ee}`, new Function(xe, ee);
    }
    function _f(s) {
      for (var l = s.length - 2, u = s.length - 1; u >= 2 && s[u].optional; --u) l--;
      return l;
    }
    function Mo(s, l, u, p, v, k) {
      var A = l.length;
      A < 2 && Ce("argTypes array size mismatch! Must at least get return value and 'this' types!"), x(!k, "Async bindings are only supported with JSPI.");
      for (var F = l[1] !== null && u !== null, U = zl(l), ee = !l[0].isVoid, ge = A - 2, xe = _f(l), ke = l[0], ve = l[1], Be = [
        s,
        Ce,
        p,
        v,
        Po,
        ke.fromWireType.bind(ke),
        ve == null ? void 0 : ve.toWireType.bind(ve)
      ], tt = 2; tt < A; ++tt) {
        var wt = l[tt];
        Be.push(wt.toWireType.bind(wt));
      }
      if (!U) for (var tt = F ? 1 : 2; tt < l.length; ++tt) l[tt].destructorFunction !== null && Be.push(l[tt].destructorFunction);
      Be.push(wf, xe, ge);
      var xt = bf(l, F, ee, k)(...Be);
      return ps(s, xt);
    }
    var Sf = (s, l, u, p, v, k) => {
      x(l > 0);
      var A = Ao(l, u);
      v = rr(p, v), ir([], [
        s
      ], (F) => {
        F = F[0];
        var U = `constructor ${F.name}`;
        if (F.registeredClass.constructor_body === void 0 && (F.registeredClass.constructor_body = []), F.registeredClass.constructor_body[l - 1] !== void 0) throw new yt(`Cannot register multiple constructors with identical number of parameters (${l - 1}) for class '${F.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);
        return F.registeredClass.constructor_body[l - 1] = () => {
          Kr(`Cannot construct ${F.name} due to unbound types`, A);
        }, ir([], A, (ee) => (ee.splice(1, 0, null), F.registeredClass.constructor_body[l - 1] = Mo(U, ee, null, v, k), [])), [];
      });
    }, Hl = (s) => {
      s = s.trim();
      const l = s.indexOf("(");
      return l === -1 ? s : (x(s.endsWith(")"), "Parentheses for argument names should match."), s.slice(0, l));
    }, kf = (s, l, u, p, v, k, A, F, U, ee) => {
      var ge = Ao(u, p);
      l = N(l), l = Hl(l), k = rr(v, k, U), ir([], [
        s
      ], (xe) => {
        xe = xe[0];
        var ke = `${xe.name}.${l}`;
        l.startsWith("@@") && (l = Symbol[l.substring(2)]), F && xe.registeredClass.pureVirtualFunctions.push(l);
        function ve() {
          Kr(`Cannot call ${ke} due to unbound types`, ge);
        }
        var Be = xe.registeredClass.instancePrototype, tt = Be[l];
        return tt === void 0 || tt.overloadTable === void 0 && tt.className !== xe.name && tt.argCount === u - 2 ? (ve.argCount = u - 2, ve.className = xe.name, Be[l] = ve) : (Ul(Be, l, ke), Be[l].overloadTable[u - 2] = ve), ir([], ge, (wt) => {
          var pt = Mo(ke, wt, xe, k, A, U);
          return Be[l].overloadTable === void 0 ? (pt.argCount = u - 2, Be[l] = pt) : Be[l].overloadTable[u - 2] = pt, [];
        }), [];
      });
    }, Vl = (s, l, u) => (s instanceof Object || Ce(`${u} with invalid "this": ${s}`), s instanceof l.registeredClass.constructor || Ce(`${u} incompatible with "this" of type ${s.constructor.name}`), s.$$.ptr || Ce(`cannot call emscripten binding method ${u} on deleted object`), ms(s.$$.ptr, s.$$.ptrType.registeredClass, l.registeredClass)), xf = (s, l, u, p, v, k, A, F, U, ee) => {
      l = N(l), v = rr(p, v), ir([], [
        s
      ], (ge) => {
        ge = ge[0];
        var xe = `${ge.name}.${l}`, ke = {
          get() {
            Kr(`Cannot access ${xe} due to unbound types`, [
              u,
              A
            ]);
          },
          enumerable: true,
          configurable: true
        };
        return U ? ke.set = () => Kr(`Cannot access ${xe} due to unbound types`, [
          u,
          A
        ]) : ke.set = (ve) => Ce(xe + " is a read-only property"), Object.defineProperty(ge.registeredClass.instancePrototype, l, ke), ir([], U ? [
          u,
          A
        ] : [
          u
        ], (ve) => {
          var Be = ve[0], tt = {
            get() {
              var pt = Vl(this, ge, xe + " getter");
              return Be.fromWireType(v(k, pt));
            },
            enumerable: true
          };
          if (U) {
            U = rr(F, U);
            var wt = ve[1];
            tt.set = function(pt) {
              var xt = Vl(this, ge, xe + " setter"), Ut = [];
              U(ee, xt, wt.toWireType(Ut, pt)), Po(Ut);
            };
          }
          return Object.defineProperty(ge.registeredClass.instancePrototype, l, tt), [];
        }), [];
      });
    }, Tf = (s, l, u) => {
      s = N(s), ir([], [
        l
      ], (p) => (p = p[0], t[s] = p.fromWireType(u), []));
    }, Yl = [], Vn = [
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
    ], Co = (s) => {
      s > 9 && --Vn[s + 1] === 0 && (x(Vn[s] !== void 0, "Decref for unallocated handle."), Vn[s], Vn[s] = void 0, Yl.push(s));
    }, Nn = {
      toValue: (s) => (s || Ce(`Cannot use deleted val. handle = ${s}`), x(s === 2 || Vn[s] !== void 0 && s % 2 === 0, `invalid handle: ${s}`), Vn[s]),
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
            const l = Yl.pop() || Vn.length;
            return Vn[l] = s, Vn[l + 1] = 1, l;
          }
        }
      }
    }, Ef = {
      name: "emscripten::val",
      fromWireType: (s) => {
        var l = Nn.toValue(s);
        return Co(s), l;
      },
      toWireType: (s, l) => Nn.toHandle(l),
      readValueFromPointer: gs,
      destructorFunction: null
    }, Af = (s) => et(s, Ef), Ro = (s, l, u) => {
      switch (l) {
        case 1:
          return u ? function(p) {
            return this.fromWireType(He[p]);
          } : function(p) {
            return this.fromWireType(ot[p]);
          };
        case 2:
          return u ? function(p) {
            return this.fromWireType(gt[p >> 1]);
          } : function(p) {
            return this.fromWireType(de[p >> 1]);
          };
        case 4:
          return u ? function(p) {
            return this.fromWireType(Ge[p >> 2]);
          } : function(p) {
            return this.fromWireType(J[p >> 2]);
          };
        default:
          throw new TypeError(`invalid integer width (${l}): ${s}`);
      }
    };
    function Pf(s) {
      return s === 0 ? "object" : s === 1 ? "number" : "string";
    }
    var Mf = (s, l, u, p, v) => {
      l = N(l);
      const k = Pf(v);
      switch (k) {
        case "object": {
          let ee = function() {
          };
          ee.values = {}, et(s, {
            name: l,
            constructor: ee,
            valueType: k,
            fromWireType: function(ge) {
              return this.constructor.values[ge];
            },
            toWireType: (ge, xe) => xe.value,
            readValueFromPointer: Ro(l, u, p),
            destructorFunction: null
          }), Mi(l, ee);
          break;
        }
        case "number": {
          var A = {};
          et(s, {
            name: l,
            keysMap: A,
            valueType: k,
            fromWireType: (ee) => ee,
            toWireType: (ee, ge) => ge,
            readValueFromPointer: Ro(l, u, p),
            destructorFunction: null
          }), Mi(l, A), delete t[l].argCount;
          break;
        }
        case "string": {
          var F = {}, U = {}, A = {};
          et(s, {
            name: l,
            valuesMap: F,
            reverseMap: U,
            keysMap: A,
            valueType: k,
            fromWireType: function(ge) {
              return this.reverseMap[ge];
            },
            toWireType: function(ge, xe) {
              return this.valuesMap[xe];
            },
            readValueFromPointer: Ro(l, u, p),
            destructorFunction: null
          }), Mi(l, A), delete t[l].argCount;
          break;
        }
      }
    }, ql = (s, l) => {
      var u = Fe[s];
      return u === void 0 && Ce(`${l} has unknown type ${Wl(s)}`), u;
    }, Cf = (s, l, u) => {
      var p = ql(s, "enum");
      switch (l = N(l), p.valueType) {
        case "object": {
          var v = p.constructor, k = Object.create(p.constructor.prototype, {
            value: {
              value: u
            },
            constructor: {
              value: ps(`${p.name}_${l}`, function() {
              })
            }
          });
          v.values[u] = k, v[l] = k;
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
    }, Rf = (s, l) => {
      switch (l) {
        case 4:
          return function(u) {
            return this.fromWireType(Et[u >> 2]);
          };
        case 8:
          return function(u) {
            return this.fromWireType(re[u >> 3]);
          };
        default:
          throw new TypeError(`invalid float width (${l}): ${s}`);
      }
    }, If = (s, l, u) => {
      l = N(l), et(s, {
        name: l,
        fromWireType: (p) => p,
        toWireType: (p, v) => {
          if (typeof v != "number" && typeof v != "boolean") throw new TypeError(`Cannot convert ${ht(v)} to ${l}`);
          return v;
        },
        readValueFromPointer: Rf(l, u),
        destructorFunction: null
      });
    }, Lf = (s, l, u, p, v, k, A, F) => {
      var U = Ao(l, u);
      s = N(s), s = Hl(s), v = rr(p, v, A), Mi(s, function() {
        Kr(`Cannot call ${s} due to unbound types`, U);
      }, l - 1), ir([], U, (ee) => {
        var ge = [
          ee[0],
          null
        ].concat(ee.slice(1));
        return Bl(s, Mo(s, ge, null, v, k, A), l - 1), [];
      });
    }, Of = (s, l, u, p, v) => {
      l = N(l);
      const k = p === 0;
      let A = (U) => U;
      if (k) {
        var F = 32 - 8 * u;
        A = (U) => U << F >>> F, v = A(v);
      }
      et(s, {
        name: l,
        fromWireType: A,
        toWireType: (U, ee) => {
          if (typeof ee != "number" && typeof ee != "boolean") throw new TypeError(`Cannot convert "${ht(ee)}" to ${l}`);
          return dn(l, ee, p, v), ee;
        },
        readValueFromPointer: Yt(l, u, p !== 0),
        destructorFunction: null
      });
    }, Ff = (s, l, u) => {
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
      ], v = p[l];
      function k(A) {
        var F = J[A >> 2], U = J[A + 4 >> 2];
        return new v(He.buffer, U, F);
      }
      u = N(u), et(s, {
        name: u,
        fromWireType: k,
        readValueFromPointer: k
      }, {
        ignoreDuplicateRegistrations: true
      });
    }, Nf = (s, l, u) => (x(typeof u == "number", "stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), Wn(s, ot, l, u)), Df = (s, l) => {
      l = N(l), et(s, {
        name: l,
        fromWireType(u) {
          var p = J[u >> 2], v = u + 4, k;
          return k = Vt(v, p, true), vr(u), k;
        },
        toWireType(u, p) {
          p instanceof ArrayBuffer && (p = new Uint8Array(p));
          var v, k = typeof p == "string";
          k || ArrayBuffer.isView(p) && p.BYTES_PER_ELEMENT == 1 || Ce("Cannot pass non-string to std::string"), k ? v = vn(p) : v = p.length;
          var A = Lo(4 + v + 1), F = A + 4;
          return J[A >> 2] = v, k ? Nf(p, F, v + 1) : ot.set(p, F), u !== null && u.push(vr, A), A;
        },
        readValueFromPointer: gs,
        destructorFunction(u) {
          vr(u);
        }
      });
    }, jl = globalThis.TextDecoder ? new TextDecoder("utf-16le") : void 0, Uf = (s, l, u) => {
      x(s % 2 == 0, "Pointer passed to UTF16ToString must be aligned to two bytes!");
      var p = s >> 1, v = qt(de, p, l / 2, u);
      if (v - p > 16 && jl) return jl.decode(de.subarray(p, v));
      for (var k = "", A = p; A < v; ++A) {
        var F = de[A];
        k += String.fromCharCode(F);
      }
      return k;
    }, Bf = (s, l, u) => {
      if (x(l % 2 == 0, "Pointer passed to stringToUTF16 must be aligned to two bytes!"), x(typeof u == "number", "stringToUTF16(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), u ?? (u = 2147483647), u < 2) return 0;
      u -= 2;
      for (var p = l, v = u < s.length * 2 ? u / 2 : s.length, k = 0; k < v; ++k) {
        var A = s.charCodeAt(k);
        gt[l >> 1] = A, l += 2;
      }
      return gt[l >> 1] = 0, l - p;
    }, $f = (s) => s.length * 2, Wf = (s, l, u) => {
      x(s % 4 == 0, "Pointer passed to UTF32ToString must be aligned to four bytes!");
      for (var p = "", v = s >> 2, k = 0; !(k >= l / 4); k++) {
        var A = J[v + k];
        if (!A && !u) break;
        p += String.fromCodePoint(A);
      }
      return p;
    }, zf = (s, l, u) => {
      if (x(l % 4 == 0, "Pointer passed to stringToUTF32 must be aligned to four bytes!"), x(typeof u == "number", "stringToUTF32(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), u ?? (u = 2147483647), u < 4) return 0;
      for (var p = l, v = p + u - 4, k = 0; k < s.length; ++k) {
        var A = s.codePointAt(k);
        if (A > 65535 && k++, Ge[l >> 2] = A, l += 4, l + 4 > v) break;
      }
      return Ge[l >> 2] = 0, l - p;
    }, Hf = (s) => {
      for (var l = 0, u = 0; u < s.length; ++u) {
        var p = s.codePointAt(u);
        p > 65535 && u++, l += 4;
      }
      return l;
    }, Vf = (s, l, u) => {
      u = N(u);
      var p, v, k;
      l === 2 ? (p = Uf, v = Bf, k = $f) : (x(l === 4, "only 2-byte and 4-byte strings are currently supported"), p = Wf, v = zf, k = Hf), et(s, {
        name: u,
        fromWireType: (A) => {
          var F = J[A >> 2], U = p(A + 4, F * l, true);
          return vr(A), U;
        },
        toWireType: (A, F) => {
          typeof F != "string" && Ce(`Cannot pass non-string to C++ string type ${u}`);
          var U = k(F), ee = Lo(4 + U + l);
          return J[ee >> 2] = U / l, v(F, ee + 4, U + l), A !== null && A.push(vr, ee), ee;
        },
        readValueFromPointer: gs,
        destructorFunction(A) {
          vr(A);
        }
      });
    }, Yf = (s, l) => {
      l = N(l), et(s, {
        isVoid: true,
        name: l,
        fromWireType: () => {
        },
        toWireType: (u, p) => {
        }
      });
    }, Io = [], qf = (s) => {
      var l = Io.length;
      return Io.push(s), l;
    }, jf = (s, l) => {
      for (var u = new Array(s), p = 0; p < s; ++p) u[p] = ql(J[l + p * 4 >> 2], `parameter ${p}`);
      return u;
    }, Gf = (s, l, u) => {
      var p = [], v = s(p, u);
      return p.length && (J[l >> 2] = Nn.toHandle(p)), v;
    }, Xf = {}, Gl = (s) => {
      var l = Xf[s];
      return l === void 0 ? N(s) : l;
    }, Kf = (s, l, u) => {
      var p = 8, [v, ...k] = jf(s, l), A = v.toWireType.bind(v), F = k.map((ve) => ve.readValueFromPointer.bind(ve));
      s--;
      var U = {
        toValue: Nn.toValue
      }, ee = F.map((ve, Be) => {
        var tt = `argFromPtr${Be}`;
        return U[tt] = ve, `${tt}(args${Be ? "+" + Be * p : ""})`;
      }), ge;
      switch (u) {
        case 0:
          ge = "toValue(handle)";
          break;
        case 2:
          ge = "new (toValue(handle))";
          break;
        case 3:
          ge = "";
          break;
        case 1:
          U.getStringOrSymbol = Gl, ge = "toValue(handle)[getStringOrSymbol(methodName)]";
          break;
      }
      ge += `(${ee})`, v.isVoid || (U.toReturnWire = A, U.emval_returnValue = Gf, ge = `return emval_returnValue(toReturnWire, destructorsRef, ${ge})`), ge = `return function (handle, methodName, destructorsRef, args) {
${ge}
}`;
      var xe = new Function(Object.keys(U), ge)(...Object.values(U)), ke = `methodCaller<(${k.map((ve) => ve.name)}) => ${v.name}>`;
      return qf(ps(ke, xe));
    }, Jf = (s) => {
      s > 9 && (Vn[s + 1] += 1);
    }, Zf = (s, l, u, p, v) => Io[s](l, u, p, v), Qf = () => Nn.toHandle([]), eh = (s) => Nn.toHandle(Gl(s)), th = () => Nn.toHandle({}), nh = (s) => {
      var l = Nn.toValue(s);
      Po(l), Co(s);
    }, rh = (s, l, u) => {
      s = Nn.toValue(s), l = Nn.toValue(l), u = Nn.toValue(u), s[l] = u;
    }, ih = () => Date.now(), sh = () => 2147483648, oh = (s, l) => (x(l, "alignment argument is required"), Math.ceil(s / l) * l), ah = (s) => {
      var l = ys.buffer.byteLength, u = (s - l + 65535) / 65536 | 0;
      try {
        return ys.grow(u), _e(), 1;
      } catch (p) {
        M(`growMemory: Attempted to grow heap from ${l} bytes to ${s} bytes, but got error: ${p}`);
      }
    }, lh = (s) => {
      var l = ot.length;
      s >>>= 0, x(s > l);
      var u = sh();
      if (s > u) return M(`Cannot enlarge memory, requested ${s} bytes, but the limit is ${u} bytes!`), false;
      for (var p = 1; p <= 4; p *= 2) {
        var v = l * (1 + 0.2 / p);
        v = Math.min(v, s + 100663296);
        var k = Math.min(u, oh(Math.max(s, v), 65536)), A = ah(k);
        if (A) return true;
      }
      return M(`Failed to grow the heap from ${l} bytes to ${k} bytes, not enough memory!`), false;
    }, Xl = 0, Kl = () => it || Xl > 0, ch = (s) => {
      var _a4;
      Kl() || ((_a4 = t.onExit) == null ? void 0 : _a4.call(t, s), C = true), f(s, new ct(s));
    }, uh = (s, l) => {
      if (Ch(), Kl() && !l) {
        var u = `program exited (with status: ${s}), but keepRuntimeAlive() is set (counter=${Xl}) due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)`;
        me == null ? void 0 : me(u), M(u);
      }
      ch(s);
    }, dh = uh;
    function fh(s) {
      try {
        var l = Gt.getStreamFromFD(s);
        return m.close(l), 0;
      } catch (u) {
        if (typeof m > "u" || u.name !== "ErrnoError") throw u;
        return u.errno;
      }
    }
    var hh = (s, l, u, p) => {
      for (var v = 0, k = 0; k < u; k++) {
        var A = J[l >> 2], F = J[l + 4 >> 2];
        l += 8;
        var U = m.read(s, He, A, F, p);
        if (U < 0) return -1;
        if (v += U, U < F) break;
      }
      return v;
    };
    function ph(s, l, u, p) {
      try {
        var v = Gt.getStreamFromFD(s), k = hh(v, l, u);
        return J[p >> 2] = k, 0;
      } catch (A) {
        if (typeof m > "u" || A.name !== "ErrnoError") throw A;
        return A.errno;
      }
    }
    var mh = 9007199254740992, gh = -9007199254740992, vh = (s) => s < gh || s > mh ? NaN : Number(s);
    function yh(s, l, u, p) {
      l = vh(l);
      try {
        if (isNaN(l)) return 61;
        var v = Gt.getStreamFromFD(s);
        return m.llseek(v, l, u), ze[p >> 3] = BigInt(v.position), v.getdents && l === 0 && u === 0 && (v.getdents = null), 0;
      } catch (k) {
        if (typeof m > "u" || k.name !== "ErrnoError") throw k;
        return k.errno;
      }
    }
    var wh = (s, l, u, p) => {
      for (var v = 0, k = 0; k < u; k++) {
        var A = J[l >> 2], F = J[l + 4 >> 2];
        l += 8;
        var U = m.write(s, He, A, F, p);
        if (U < 0) return -1;
        if (v += U, U < F) break;
      }
      return v;
    };
    function bh(s, l, u, p) {
      try {
        var v = Gt.getStreamFromFD(s), k = wh(v, l, u);
        return J[p >> 2] = k, 0;
      } catch (A) {
        if (typeof m > "u" || A.name !== "ErrnoError") throw A;
        return A.errno;
      }
    }
    var _h = (...s) => m.createPath(...s), Sh = (...s) => m.unlink(...s), kh = (...s) => m.createLazyFile(...s), xh = (...s) => m.createDevice(...s);
    m.createPreloadedFile = Ht, m.preloadFile = nn, m.staticInit(), af(), mf(), x(Vn.length === 5 * 2);
    {
      if (t.noExitRuntime && (it = t.noExitRuntime), t.preloadPlugins && (Fn = t.preloadPlugins), t.print && (T = t.print), t.printErr && (M = t.printErr), t.wasmBinary && (E = t.wasmBinary), Ah(), t.arguments && t.arguments, t.thisProgram && t.thisProgram, x(typeof t.memoryInitializerPrefixURL > "u", "Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead"), x(typeof t.pthreadMainPrefixURL > "u", "Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead"), x(typeof t.cdInitializerPrefixURL > "u", "Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead"), x(typeof t.filePackagePrefixURL > "u", "Module.filePackagePrefixURL option was removed, use Module.locateFile instead"), x(typeof t.read > "u", "Module.read option was removed"), x(typeof t.readAsync > "u", "Module.readAsync option was removed (modify readAsync in JS)"), x(typeof t.readBinary > "u", "Module.readBinary option was removed (modify readBinary in JS)"), x(typeof t.setWindowTitle > "u", "Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)"), x(typeof t.TOTAL_MEMORY > "u", "Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY"), x(typeof t.ENVIRONMENT > "u", "Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)"), x(typeof t.STACK_SIZE > "u", "STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time"), x(typeof t.wasmMemory > "u", "Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally"), x(typeof t.INITIAL_MEMORY > "u", "Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically"), t.preInit) for (typeof t.preInit == "function" && (t.preInit = [
        t.preInit
      ]); t.preInit.length > 0; ) t.preInit.shift()();
      $("preInit");
    }
    t.addRunDependency = Sn, t.removeRunDependency = un, t.FS_preloadFile = nn, t.FS_unlink = Sh, t.FS_createPath = _h, t.FS_createDevice = xh, t.FS = m, t.FS_createDataFile = De, t.FS_createLazyFile = kh;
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
    Th.forEach(G);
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
    Eh.forEach(Z);
    function Ah() {
      ue("fetchSettings"), ue("logReadFiles"), ue("loadSplitModule"), ue("onMalloc"), ue("onRealloc"), ue("onFree"), ue("onSbrkGrow");
    }
    var Jl = te("___getTypeName"), Lo = te("_malloc"), vr = te("_free"), Oo = te("_fflush"), Fo = te("_emscripten_stack_get_end"), Zl = te("_strerror"), Ql = te("_emscripten_stack_init"), ys = te("wasmMemory"), No = te("wasmTable");
    function Ph(s) {
      x(typeof s.__getTypeName < "u", "missing Wasm export: __getTypeName"), x(typeof s.malloc < "u", "missing Wasm export: malloc"), x(typeof s.free < "u", "missing Wasm export: free"), x(typeof s.fflush < "u", "missing Wasm export: fflush"), x(typeof s.emscripten_stack_get_end < "u", "missing Wasm export: emscripten_stack_get_end"), x(typeof s.emscripten_stack_get_base < "u", "missing Wasm export: emscripten_stack_get_base"), x(typeof s.strerror < "u", "missing Wasm export: strerror"), x(typeof s.emscripten_stack_init < "u", "missing Wasm export: emscripten_stack_init"), x(typeof s.emscripten_stack_get_free < "u", "missing Wasm export: emscripten_stack_get_free"), x(typeof s._emscripten_stack_restore < "u", "missing Wasm export: _emscripten_stack_restore"), x(typeof s._emscripten_stack_alloc < "u", "missing Wasm export: _emscripten_stack_alloc"), x(typeof s.emscripten_stack_get_current < "u", "missing Wasm export: emscripten_stack_get_current"), x(typeof s.memory < "u", "missing Wasm export: memory"), x(typeof s.__indirect_function_table < "u", "missing Wasm export: __indirect_function_table"), Jl = W("__getTypeName", 1), Lo = W("malloc", 1), vr = W("free", 1), Oo = W("fflush", 1), Fo = s.emscripten_stack_get_end, s.emscripten_stack_get_base, Zl = W("strerror", 1), Ql = s.emscripten_stack_init, s.emscripten_stack_get_free, s._emscripten_stack_restore, s._emscripten_stack_alloc, s.emscripten_stack_get_current, ys = t.wasmMemory = s.memory, No = s.__indirect_function_table;
    }
    var ec = {
      __assert_fail: Xe,
      __cxa_throw: Ln,
      __syscall_fcntl64: Mr,
      __syscall_ioctl: jr,
      __syscall_openat: Tn,
      _abort_js: mr,
      _embind_register_bigint: Ue,
      _embind_register_bool: Pe,
      _embind_register_class: yf,
      _embind_register_class_constructor: Sf,
      _embind_register_class_function: kf,
      _embind_register_class_property: xf,
      _embind_register_constant: Tf,
      _embind_register_emval: Af,
      _embind_register_enum: Mf,
      _embind_register_enum_value: Cf,
      _embind_register_float: If,
      _embind_register_function: Lf,
      _embind_register_integer: Of,
      _embind_register_memory_view: Ff,
      _embind_register_std_string: Df,
      _embind_register_std_wstring: Vf,
      _embind_register_void: Yf,
      _emval_create_invoker: Kf,
      _emval_decref: Co,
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
    }, tc;
    function Mh() {
      Ql(), D();
    }
    function Do() {
      if (Ie > 0) {
        vt = Do;
        return;
      }
      if (Mh(), Oe(), Ie > 0) {
        vt = Do;
        return;
      }
      function s() {
        var _a4;
        x(!tc), tc = true, t.calledRun = true, !C && (be(), pe == null ? void 0 : pe(t), (_a4 = t.onRuntimeInitialized) == null ? void 0 : _a4.call(t), $("onRuntimeInitialized"), x(!t._main, 'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]'), Le());
      }
      t.setStatus ? (t.setStatus("Running..."), setTimeout(() => {
        setTimeout(() => t.setStatus(""), 1), s();
      }, 1)) : s(), j();
    }
    function Ch() {
      var _a4;
      var s = T, l = M, u = false;
      T = M = (U) => {
        u = true;
      };
      try {
        Oo(0);
        for (var p of [
          "stdout",
          "stderr"
        ]) {
          var v = m.analyzePath("/dev/" + p);
          if (!v) return;
          var k = v.object, A = k.rdev, F = _n.ttys[A];
          ((_a4 = F == null ? void 0 : F.output) == null ? void 0 : _a4.length) && (u = true);
        }
      } catch {
      }
      T = s, M = l, u && qe("stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.");
    }
    var Jr;
    Jr = await Je(), Do(), Me ? e = t : e = new Promise((s, l) => {
      pe = s, me = l;
    });
    for (const s of Object.keys(t)) s in n || Object.defineProperty(n, s, {
      configurable: true,
      get() {
        Q(`Access to module property ('${s}') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.`);
      }
    });
    return e;
  }
  let _s = null;
  function ip() {
    return _s || (_s = rp({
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
  let sr = null, An = null;
  const Vo = "__MICROPOLIS_SINGLETON__";
  function ol() {
    const n = globalThis;
    return n[Vo] || (n[Vo] = {
      simulator: null,
      engine: null,
      viewCount: 0
    }), n[Vo];
  }
  async function sp() {
    const n = ol();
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
      __publicField(this, "speed", Si(co));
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
    const t = ol();
    if (t.simulator && (An = t.simulator), An ? An.registerRenderCallback(e || (() => {
    })) : (An = new op(), await An.initialize(n, e), An.registerRenderCallback(e || (() => {
    })), An.loadDefaultCityOnce(), An.micropolis.enableDisasters = true, An.setSpeed(An.speed), An.setPaused(false), t.simulator = An), t.viewCount = (t.viewCount || 0) + 1, t.viewCount === 1) try {
      An.setPaused(false);
    } catch {
    }
    return An;
  }
  function lp(n) {
    const e = ol();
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
  function Xi(n) {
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
  let Lt = K(null);
  function ln() {
    var _a3;
    const n = (_a3 = a(Lt)) == null ? void 0 : _a3.micropolis;
    if (!n) throw new Error("micropolisReactive: attach MicropolisSimulator before engine access");
    return n;
  }
  let Hs = K(0), ui = K(0), di = K(0), Vs = K(""), wa = K(""), ba = K(0), _a = K(0), Sa = K(0), Ys = K(0), qs = K(0), js = K(1), $i = K(false), Yo = K(Ft(co)), ka = K(0), qo = K(0), Gs = K(0), wn = K(0), ac = K(0), lc = K(Ft({
    x: 0,
    y: 0,
    w: 0,
    h: 0
  })), Xs = K(0), Fs = K(0), xa = K(0), Ta = K(-1), Ea = K(0), Aa = K(0), Pa = K(false), Ma = K(false), Ni = K(false), Ns = K(Ft({
    visible: false
  })), Ca = K(0), Ra = K(0), Ia = K(0);
  function At() {
    var _a3, _b2;
    const n = (_a3 = a(Lt)) == null ? void 0 : _a3.micropolis;
    n && (O(Hs, n.totalFunds, true), O(ui, n.cityYear, true), O(di, n.cityMonth, true), O(Vs, n.cityName, true), O(wa, n.cityFileName, true), O(Ys, ((_b2 = n.gameLevel) == null ? void 0 : _b2.value) ?? Number(n.gameLevel), true), O(qs, n.simSpeed, true), O(js, n.simPasses, true), O($i, n.simPaused, true), O(Gs, n.cityTax, true), O(Ca, n.cityPop, true), O(Ra, n.cityScore, true), O(Ia, n.cityTime, true));
  }
  let jo = null, Ks = K(null), pu = null, mu = null, gu = null, vu = K(Ft({
    strength: 0,
    at: 0
  }));
  const cc = 2e3;
  let Or = Ft([]);
  class fp {
    autoGoto(e, t, r, i, o) {
      var _a3;
      (_a3 = a(Ks)) == null ? void 0 : _a3(r, i, true);
    }
    didGenerateMap(e, t, r) {
      At(), Mt(wn);
    }
    didLoadCity(e, t, r) {
      At(), Mt(wn);
    }
    didLoadScenario(e, t, r, i) {
      At();
    }
    didLoseGame(e, t) {
      At();
    }
    didSaveCity(e, t, r) {
      At();
    }
    didTool(e, t, r, i, o) {
      Mt(wn);
    }
    didWinGame(e, t) {
      At();
    }
    didntLoadCity(e, t, r) {
    }
    didntSaveCity(e, t, r) {
    }
    makeSound(e, t, r, i, o, c) {
      pu == null ? void 0 : pu(r, i, o, c);
    }
    newGame(e, t) {
      At(), Mt(wn);
    }
    saveCityAs(e, t, r) {
      At();
    }
    sendMessage(e, t, r, i, o, c, d) {
      var _a3, _b2, _c2;
      O(Ta, r, true), O(Ea, i, true), O(Aa, o, true), O(Pa, c, true), O(Ma, d, true);
      const h = Or[Or.length - 1];
      r > 0 && !(h && h.index === r && h.year === a(ui) && h.month === a(di)) && (Or.push({
        index: r,
        x: i,
        y: o,
        picture: c,
        important: d,
        year: a(ui),
        month: a(di)
      }), i >= 0 && o >= 0 && du.has(r) && ((_b2 = (_a3 = a(Lt)) == null ? void 0 : _a3.micropolis) == null ? void 0 : _b2.autoGoto) && ((_c2 = a(Ks)) == null ? void 0 : _c2(i, o, true)), Or.length > cc && Or.splice(0, Or.length - cc));
    }
    showBudgetAndWait(e, t) {
      O(Ni, true), Mt(Xs), mu == null ? void 0 : mu();
    }
    showZoneStatus(e, t, r, i, o, c, d, h, f, w) {
      O(Ns, {
        visible: true,
        tileCategory: r,
        populationDensity: i,
        landValue: o,
        crimeRate: c,
        pollution: d,
        growthRate: h,
        x: f,
        y: w
      }, true);
    }
    simulateRobots(e, t) {
    }
    simulateChurch(e, t, r, i, o) {
    }
    startEarthquake(e, t, r) {
      Mt(wn), O(vu, {
        strength: r,
        at: performance.now()
      }, true), gu == null ? void 0 : gu(r);
    }
    startGame(e, t) {
      At();
    }
    startScenario(e, t, r) {
      At();
    }
    updateBudget(e, t) {
      Mt(Xs);
    }
    updateCityName(e, t, r) {
      O(Vs, r, true);
    }
    updateDate(e, t, r, i) {
      O(ui, r, true), O(di, i, true);
    }
    updateDemand(e, t, r, i, o) {
      O(ba, r, true), O(_a, i, true), O(Sa, o, true);
    }
    updateEvaluation(e, t) {
      Mt(Fs);
    }
    updateFunds(e, t, r) {
      O(Hs, r, true);
    }
    updateGameLevel(e, t, r) {
      O(Ys, r, true);
    }
    updateHistory(e, t) {
      Mt(xa);
    }
    updateMap(e, t) {
      Mt(wn);
    }
    updateOptions(e, t) {
      Mt(ka), At();
    }
    updatePasses(e, t, r) {
      O(js, r, true);
    }
    updatePaused(e, t, r) {
      O($i, r, true);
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
  const hp = new fp();
  function pp() {
    var _a3, _b2, _c2;
    const n = (_a3 = a(Lt)) == null ? void 0 : _a3.micropolis;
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
    const n = (_a3 = a(Lt)) == null ? void 0 : _a3.micropolisengine;
    return n ? {
      w: n.WORLD_W,
      h: n.WORLD_H
    } : null;
  }
  function Go(n, e) {
    const t = yu();
    return !t || n < 0 || e < 0 || n >= t.w || e >= t.h ? null : e * t.w + n;
  }
  const q = {
    get engineCallback() {
      return hp;
    },
    attach(n) {
      var _a3;
      O(Lt, n, true), n.onPausedChange = (e) => {
        O($i, e, true);
      }, n.onSpeedChange = (e) => {
        O(Yo, e.id, true);
      }, n.onTileSetChange = (e) => {
        O(qo, e, true), hu(e);
      }, O(qo, n.tileSet ?? 0, true), O(Yo, ((_a3 = n.speed) == null ? void 0 : _a3.id) ?? co, true), At();
    },
    detach() {
      a(Lt) && (a(Lt).onPausedChange = null, a(Lt).onSpeedChange = null, a(Lt).onTileSetChange = null), O(Lt, null);
    },
    syncFromEngine: At,
    get quake() {
      return a(vu);
    },
    get simulator() {
      return a(Lt);
    },
    get wasmModule() {
      var _a3;
      return ((_a3 = a(Lt)) == null ? void 0 : _a3.micropolisengine) ?? null;
    },
    memory: {
      get mapU16() {
        var _a3;
        return ((_a3 = a(Lt)) == null ? void 0 : _a3.mapData) ?? null;
      },
      get mopU16() {
        var _a3;
        return ((_a3 = a(Lt)) == null ? void 0 : _a3.mopData) ?? null;
      },
      get heapU16() {
        var _a3;
        const n = (_a3 = a(Lt)) == null ? void 0 : _a3.micropolisengine;
        return n ? uu(n) : null;
      },
      get mapWordLength() {
        var _a3;
        const n = (_a3 = a(Lt)) == null ? void 0 : _a3.micropolis;
        return n ? n.getMapSize() / 2 : 0;
      },
      get mopWordLength() {
        var _a3;
        const n = (_a3 = a(Lt)) == null ? void 0 : _a3.micropolis;
        return n ? n.getMopSize() / 2 : 0;
      },
      bounds: yu,
      tileLinearIndex: Go,
      mapByteAddress() {
        var _a3, _b2;
        return ((_b2 = (_a3 = a(Lt)) == null ? void 0 : _a3.micropolis) == null ? void 0 : _b2.getMapAddress()) ?? 0;
      },
      mopByteAddress() {
        var _a3, _b2;
        return ((_b2 = (_a3 = a(Lt)) == null ? void 0 : _a3.micropolis) == null ? void 0 : _b2.getMopAddress()) ?? 0;
      }
    },
    peek: {
      scalars: pp,
      tile(n, e) {
        var _a3;
        const t = (_a3 = a(Lt)) == null ? void 0 : _a3.micropolis;
        return !t || Go(n, e) === null ? null : t.getTile(n, e);
      }
    },
    poke: {
      setTile(n, e, t) {
        const r = ln();
        Go(n, e) !== null && (r.setTile(n, e, t), Mt(wn));
      },
      setFunds(n) {
        ln().setFunds(n), At();
      },
      setCityTax(n) {
        ln().setCityTax(n), At();
      },
      setPasses(n) {
        ln().setPasses(n), At();
      },
      setSpeed(n) {
        ln().setSpeed(n), At();
      },
      setGameLevel(n) {
        ln().setGameLevel(n), At();
      },
      pause() {
        ln().pause(), At();
      },
      resume() {
        ln().resume(), At();
      },
      doTool(n, e, t) {
        const r = ln().doTool(n, e, t);
        return Mt(wn), r;
      },
      loadCity(n) {
        const e = ln().loadCity(n);
        return At(), Mt(wn), e;
      },
      generateSomeRandomCity() {
        ln().generateSomeRandomCity(), At(), Mt(wn);
      },
      clearMap() {
        ln().clearMap(), At(), Mt(wn);
      },
      generateMap(n) {
        ln().generateMap(n), At(), Mt(wn);
      },
      updateMaps() {
        ln().updateMaps(), Mt(wn);
      },
      updateEvaluation() {
        ln().updateEvaluation(), Mt(Fs);
      },
      updateFundsFromEngine() {
        ln().updateFunds(), At();
      },
      doBudget() {
        ln().doBudget(), At(), O(Ni, false);
      },
      setAutoBudget(n) {
        ln().setAutoBudget(n), At();
      },
      bumpMap() {
        Mt(wn);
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
      return Or;
    },
    registerMapCamera(n) {
      jo = n;
    },
    get mapCamera() {
      return (jo == null ? void 0 : jo.get()) ?? null;
    },
    setMapCamera(n) {
      jo == null ? void 0 : jo.set(n);
    },
    panMapTo(n, e, t = false) {
      var _a3;
      (_a3 = a(Ks)) == null ? void 0 : _a3(n, e, t);
    },
    registerSound(n) {
      pu = n;
    },
    clearBudgetModalRequest() {
      O(Ni, false);
    },
    clearZoneStatus() {
      O(Ns, {
        visible: false
      }, true);
    },
    get attachedSimulator() {
      return a(Lt);
    },
    get totalFunds() {
      return a(Hs);
    },
    get cityYear() {
      return a(ui);
    },
    get cityMonth() {
      return a(di);
    },
    get cityName() {
      return a(Vs);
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
      return a(Ys);
    },
    get simSpeed() {
      return a(qs);
    },
    get simPasses() {
      return a(js);
    },
    get simPaused() {
      return a($i);
    },
    get speedId() {
      return a(Yo);
    },
    get tileSet() {
      return a(qo);
    },
    get optionsRevision() {
      return a(ka);
    },
    bumpOptions() {
      Mt(ka);
    },
    get cityTax() {
      return a(Gs);
    },
    get mapRevision() {
      return a(wn);
    },
    get mapCameraRevision() {
      return a(ac);
    },
    bumpMapCameraRevision() {
      Mt(ac);
    },
    get mapView() {
      return a(lc);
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
      return a(Xs);
    },
    get evaluationRevision() {
      return a(Fs);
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
      return a(Ni);
    },
    get zoneStatus() {
      return a(Ns);
    },
    get cityPop() {
      return a(Ca);
    },
    get cityScore() {
      return a(Ra);
    },
    get cityTime() {
      return a(Ia);
    },
    get worldWidth() {
      var _a3, _b2;
      return ((_b2 = (_a3 = a(Lt)) == null ? void 0 : _a3.micropolisengine) == null ? void 0 : _b2.WORLD_W) ?? 0;
    },
    get worldHeight() {
      var _a3, _b2;
      return ((_b2 = (_a3 = a(Lt)) == null ? void 0 : _a3.micropolisengine) == null ? void 0 : _b2.WORLD_H) ?? 0;
    },
    getSnapshot() {
      var _a3, _b2, _c2, _d2;
      return {
        totalFunds: a(Hs),
        cityYear: a(ui),
        cityMonth: a(di),
        cityName: a(Vs),
        cityFileName: a(wa),
        demandR: a(ba),
        demandC: a(_a),
        demandI: a(Sa),
        gameLevel: a(Ys),
        simSpeed: a(qs),
        simPasses: a(js),
        simPaused: a($i),
        cityTax: a(Gs),
        mapRevision: a(wn),
        budgetRevision: a(Xs),
        evaluationRevision: a(Fs),
        historyRevision: a(xa),
        messageIndex: a(Ta),
        messageX: a(Ea),
        messageY: a(Aa),
        messagePicture: a(Pa),
        messageImportant: a(Ma),
        budgetModalRequested: a(Ni),
        zoneStatus: a(Ns),
        cityPop: a(Ca),
        cityScore: a(Ra),
        cityTime: a(Ia),
        worldWidth: ((_b2 = (_a3 = a(Lt)) == null ? void 0 : _a3.micropolisengine) == null ? void 0 : _b2.WORLD_W) ?? 0,
        worldHeight: ((_d2 = (_c2 = a(Lt)) == null ? void 0 : _c2.micropolisengine) == null ? void 0 : _d2.WORLD_H) ?? 0
      };
    }
  }, Qr = 1e-6;
  function Xo(n, e, t) {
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
      this.panX = Xo(e, this.panXMin, this.panXMax), this.panY = Xo(t, this.panYMin, this.panYMax);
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
      ]), f = Math.min(o, d), w = Math.min(c, h);
      return {
        x: f,
        y: w,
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
      ..._p(n),
      ...e
    });
  }
  function _p(n) {
    if (!n) return {};
    const e = {};
    for (const t of yp(n)) e[t] = n[t];
    return e;
  }
  function Sp(n, e) {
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
  class al {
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
      this.canvas = e, this.context = t, this.mapData = r, this.mopData = i, this.mapWidth = o, this.mapHeight = c, this.atlasTileWidth = d, this.atlasTileHeight = h, this.tileLayers = f.map((w) => xp(w, d, h)), this.tileTextureURLs = this.tileLayers.map((w) => w.url), this.panXMax = this.mapWidth, this.panYMax = this.mapHeight, this.syncViewportMapSize();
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
  class Tp extends al {
    constructor() {
      super(...arguments);
      __publicField(this, "atlases", []);
    }
    async initialize(e, t, r, i, o, c, d, h, f) {
      await super.initialize(e, t, r, i, o, c, d, h, f), this.context = t, this.zoom = 1, this.atlases = await Promise.all(this.tileLayers.map((w) => w.url ? Ep(w) : null));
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
    const r = (n == null ? void 0 : n.strideX) ?? (n == null ? void 0 : n.tileWidth) ?? 16, i = (n == null ? void 0 : n.strideY) ?? (n == null ? void 0 : n.tileHeight) ?? 16, o = (n == null ? void 0 : n.atlasWidth) ?? e - ((n == null ? void 0 : n.atlasX) ?? 0), c = (n == null ? void 0 : n.atlasHeight) ?? t - ((n == null ? void 0 : n.atlasY) ?? 0), d = Math.max(1, Math.floor(o / r)), h = Math.max(1, Math.floor(c / i)), f = d * h, w = (n == null ? void 0 : n.tileCount) ?? f, b = (n == null ? void 0 : n.tilesPerSet) ?? w, y = Math.max(1, Math.ceil(b / d)), _ = Math.max(1, Math.floor(c / (y * i)));
    return {
      tilesPerRow: d,
      tilesPerSet: b,
      rowsPerSet: y,
      setsPerTexture: _,
      tileCount: w
    };
  }
  function Mp(n) {
    return n.sampling === "pixel" || n.sampling === "nearest" ? 0 : 1;
  }
  class Cp extends al {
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
  const Ri = 24, Rp = [
    1,
    1,
    1,
    1
  ], Ko = "", Ip = `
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
  class Lp {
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
              arrayStride: Ri * 4,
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
      }), this.upload(Ko, 1, 1, new Uint8Array([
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
      const d = new Float32Array(c.length * Ri), h = [];
      let f = 0;
      for (const y of c) {
        const _ = y.sheetUrl ?? Ko, S = this.sheet(_);
        if (typeof S == "string") continue;
        const g = _ !== Ko;
        let T = g ? y.srcX ?? 0 : 0, M = g ? y.srcY ?? 0 : 0, E = g ? y.srcW ?? S.width : 1, C = g ? y.srcH ?? S.height : 1;
        y.flipX && ([T, E] = [
          T + E,
          -E
        ]), y.flipY && ([M, C] = [
          M + C,
          -C
        ]);
        const x = y.color ?? Rp, R = f * Ri;
        d.set([
          y.x,
          y.y,
          y.w,
          y.h,
          T,
          M,
          E,
          C
        ], R), d.set(x, R + 8), d.set(y.color2 ?? x, R + 12), d.set([
          y.dash ?? 0,
          y.axis === "y" ? 1 : 0,
          y.origin ?? 0,
          y.offset ?? 0
        ], R + 16), d.set([
          y.opacity ?? 1,
          y.rotation ?? 0,
          y.pivotX ?? y.x + y.w / 2,
          y.pivotY ?? y.y + y.h / 2
        ], R + 20);
        const D = h[h.length - 1];
        D && D.bindGroup === S.bindGroup ? D.count++ : h.push({
          bindGroup: S.bindGroup,
          first: f,
          count: 1
        }), f++;
      }
      if (!f) return;
      const w = f * Ri * 4;
      let b = this.buffers[o] ?? null;
      (!b || b.size < w) && (b == null ? void 0 : b.destroy(), b = this.buffers[o] = this.device.createBuffer({
        size: Math.max(1024, 2 ** Math.ceil(Math.log2(w))),
        usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
      })), this.device.queue.writeBuffer(b, 0, d, 0, f * Ri), e.setPipeline(this.pipeline), e.setVertexBuffer(0, b);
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
      return t || (this.sheets.set(e, "loading"), Op(e).then(({ width: r, height: i, data: o }) => {
        var _a3;
        this.upload(e, r, i, o), (_a3 = this.onSheetLoaded) == null ? void 0 : _a3.call(this);
      }).catch(() => this.sheets.set(e, "failed")), "loading");
    }
  }
  async function Op(n) {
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
  const wu = 9, Jo = wu * 4, Np = `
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
              arrayStride: Jo * 4,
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
      const c = new Float32Array(o.length * Jo);
      o.forEach((h, f) => {
        const w = f * Jo;
        c.set([
          h.l,
          h.t,
          h.r,
          h.b,
          h.inner,
          h.code,
          h.outer,
          h.dash
        ], w), c.set(h.innerTL, w + 8), c.set(h.innerBR, w + 12), c.set(h.code1, w + 16), c.set(h.code2, w + 20), c.set(h.outerTL, w + 24), c.set(h.outerBR, w + 28), c.set([
          h.march ?? 0,
          0,
          0,
          0
        ], w + 32);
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
    const r = n.atlasWidth ?? e - n.atlasX, i = n.atlasHeight ?? t - n.atlasY, o = Math.max(1, Math.floor(r / n.strideX)), c = Math.max(1, Math.floor(i / n.strideY)), d = o * c, h = n.tileCount ?? d, f = n.tilesPerSet ?? h, w = Math.max(1, Math.ceil(f / o)), b = Math.max(1, Math.floor(i / (w * n.strideY)));
    return {
      tilesPerRow: o,
      tilesPerSet: f,
      rowsPerSet: w,
      setsPerTexture: b,
      tileCount: h
    };
  }
  class br extends al {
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
      const w = navigator.gpu;
      if (!w) throw new Error("WebGPU is not available in this browser.");
      const b = await w.requestAdapter();
      if (!b) throw new Error("WebGPU adapter unavailable.");
      this.device = await b.requestDevice(), this.presentationFormat = w.getPreferredCanvasFormat(), this.context = t, this.context.configure({
        device: this.device,
        format: this.presentationFormat,
        alphaMode: "opaque"
      }), this.uniformBuffer = this.device.createBuffer({
        size: 7 * 16,
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }), this.mapTexture = this.createUint16Texture(this.mapHeight, this.mapWidth), this.mopTexture = this.createUint16Texture(this.mapHeight, this.mapWidth), this.pipeline = this.createPipeline(), this.overlayGpu = new Lp(this.device, this.presentationFormat), this.frameGpu = new Dp(this.device, this.presentationFormat), this.overlayGpu.onSheetLoaded = () => {
        var _a3;
        return (_a3 = this.onNeedsRender) == null ? void 0 : _a3.call(this);
      }, this.tileLayersGpu = await Promise.all(this.tileLayers.map((y) => y.url ? this.loadTileLayer(y) : null));
    }
    render() {
      var _a3, _b2, _c2;
      if (!this.canvas || !this.context || !this.device || !this.pipeline || !this.uniformBuffer || !this.mapTexture || !this.mopTexture) throw new Error("WebGPUTileRenderer is not initialized.");
      const e = this.tileLayersGpu[this.tileLayer] ?? this.tileLayersGpu.find((w) => w !== null);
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
      const t = this.overlays, r = sc[t.palette] ?? sc.x11, i = this.cursorUnit(), o = t.cursorStyle, c = 0.5 - 0.5 * Math.cos(2 * Math.PI * e / this.throbPeriod);
      return t.tileCursors.map((d) => {
        const [h, f] = this.worldTileToDevice(d.tileX, d.tileY), [w, b] = this.worldTileToDevice(d.tileX + d.tilesW, d.tileY + d.tilesH), y = i + Math.round((d.throb ?? 0) * i * c), _ = Xh(d, r, o.look ?? "bevel");
        return {
          l: bs(h),
          t: bs(f),
          r: bs(w),
          b: bs(b),
          inner: (o.inner ?? 1) * y,
          code: (o.color ?? 1) * y,
          outer: (o.outer ?? 1) * y,
          dash: _.dashed ? (o.dash ?? 4) * i : 0,
          march: (d.march ?? 0) * i,
          ..._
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
  let _u = K(Ft([])), Su = K(Ft([]));
  function Hp(n) {
    O(Su, n, true);
  }
  function Vp(n) {
    O(_u, n, true);
  }
  function Ki() {
    return [
      ...a(Su),
      ...a(_u)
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
  const uo = {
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
  function Gp(n, e = uo) {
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
  function Kp(n, e, t, r = uo) {
    const i = Gp(e, r), o = r.fullSpeedScreenPxPerSec * i, [c, d] = Xp[n];
    return {
      screenDx: c * o * t,
      screenDy: d * o * t
    };
  }
  function Jp(n, e, t = uo) {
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
  function Ss(n, e) {
    return n >= e.edgePx ? 0 : e.ramp(Math.min(1, Math.max(0, (e.edgePx - n) / e.edgePx)));
  }
  function em(n, e, t, r, i = Qp) {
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
      var _a3;
      try {
        (_a3 = this.cutSource) == null ? void 0 : _a3.stop();
      } catch {
      }
      this.cutSource = null;
    }
  }
  const La = "cabinet-voice", uc = [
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
  ], tm = /^(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Deranged|Good News|Hysterical|Jester|Junior|Organ|Pipe Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Ralph|Fred|Grandma|Grandpa|Eddy|Flo|Reed|Rocko|Sandy|Shelley)\b/, fc = (n) => {
    const e = dc.findIndex((t) => t.test(n.name));
    return e < 0 ? dc.length + (tm.test(n.name) ? 1 : 0) : e;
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
  ], Oa = "cabinet-voice-you", Wr = {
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
  }, _t = Ft({
    name: "",
    you: "",
    voices: [],
    volume: Wr.volume.normal,
    rate: Wr.rate.normal,
    pitch: Wr.pitch.normal
  });
  let pc = false;
  function mc() {
    var _a3;
    const n = ((_a3 = globalThis.speechSynthesis) == null ? void 0 : _a3.getVoices()) ?? [];
    _t.voices = n.filter((e) => /^en\b/i.test(e.lang)).sort((e, t) => fc(e) - fc(t) || e.name.localeCompare(t.name));
  }
  function Yr() {
    if (!(pc || typeof window > "u" || !globalThis.speechSynthesis)) {
      pc = true, _t.name = localStorage.getItem(La) ?? "", _t.you = localStorage.getItem(Oa) ?? "";
      for (const [n, e] of Object.entries(Wr)) {
        const t = Number(localStorage.getItem(e.key) ?? NaN);
        _t[n] = Number.isFinite(t) ? Math.min(e.max, Math.max(e.min, t)) : e.normal;
      }
      mc(), speechSynthesis.addEventListener("voiceschanged", mc);
    }
  }
  function gc(n, e) {
    const t = Wr[n];
    _t[n] = Math.min(t.max, Math.max(t.min, e)), _t[n] === t.normal ? localStorage.removeItem(t.key) : localStorage.setItem(t.key, String(_t[n]));
  }
  function nm() {
    return Yr(), {
      volume: _t.volume,
      rate: _t.rate,
      pitch: _t.pitch
    };
  }
  function rm(n) {
    _t.name = n, n ? localStorage.setItem(La, n) : localStorage.removeItem(La);
  }
  function Fa() {
    return Yr(), _t.voices.find((n) => n.name === _t.name) ?? _t.voices[0] ?? null;
  }
  const im = () => {
    var _a3;
    return ((_a3 = _t.voices[0]) == null ? void 0 : _a3.name) ?? "";
  }, sm = () => {
    var _a3;
    return ((_a3 = xu()) == null ? void 0 : _a3.name) ?? "";
  };
  function om(n) {
    _t.you = n, n ? localStorage.setItem(Oa, n) : localStorage.removeItem(Oa);
  }
  function xu() {
    var _a3;
    Yr();
    const n = (_a3 = Fa()) == null ? void 0 : _a3.name, e = _t.voices.filter((r) => r.name !== n), t = (r) => {
      const i = hc.findIndex((o) => o.test(r.name));
      return i < 0 ? hc.length : i;
    };
    return [
      ...e
    ].sort((r, i) => t(r) - t(i))[0] ?? Fa();
  }
  function am() {
    return Yr(), _t.voices.find((n) => n.name === _t.you) ?? xu();
  }
  function fo(n, e = Fa()) {
    const t = new SpeechSynthesisUtterance(n);
    return e && (t.voice = e, t.lang = e.lang), Object.assign(t, nm()), t;
  }
  const lm = (n) => fo(n, am()), ll = [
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
  ], cl = ll.flatMap((n) => n.tools), ts = Object.fromEntries(cl.map((n) => [
    n.id,
    n
  ])), cm = Object.fromEntries(cl.filter((n) => n.shortcut && !n.disabled).map((n) => [
    n.shortcut.toLowerCase(),
    n.id
  ]));
  function ul(n) {
    return "$" + n.cost.toLocaleString("en-US");
  }
  function Tu(n) {
    return `${n.label} ${ul(n)}`;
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
    const o = Js(e, t, n);
    for (let c = o.y; c < o.y + o.h; c++) for (let d = o.x; d < o.x + o.w; d++) {
      const h = r(d, c);
      if (h !== null && h >= i[0] && h <= i[1]) return true;
    }
    return false;
  }
  const hm = (n) => Eu[n] ?? 1;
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
  const Pt = Ft(gm()), Jn = new ku((n) => `/sounds/${n}.mp3`), yi = new ku((n) => `/sounds/${n}.mp3`), vm = {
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
  const dl = (n) => `tools.${n}.label`;
  function bm(n) {
    return typeof n.action == "string" && n.action in ts ? dl(n.action) : n.submenu && n.label ? `pies.${n.label.toLowerCase()}.label` : null;
  }
  const Xn = Ft({
    last: ""
  });
  function _m() {
    if (!Pt.speech) {
      Xn.last = "Speech is off";
      return;
    }
    if (Pt.speechSource === "synth" && !globalThis.speechSynthesis) {
      Xn.last = "This browser has no speech synthesizer";
      return;
    }
    Xn.last = "Trying\u2026", dr = {
      token: "",
      at: 0,
      heard: false
    }, fl(dl("road"), "Road"), setTimeout(() => {
      Xn.last === "Trying\u2026" && (Xn.last = "Nothing started in two seconds: the synthesizer may be stuck. Reloading the page usually frees it.");
    }, 2e3);
  }
  let dr = {
    token: "",
    at: 0,
    heard: false
  };
  const Sm = 2e3;
  let Zs = false;
  function Wi() {
    Zs || (Zs = true, Xn.last = "This browser's synthesizer does not speak: using the recordings instead");
  }
  let vc = false;
  function km() {
    const n = globalThis.speechSynthesis;
    if (vc || !n) return;
    if (vc = true, !n.getVoices().length && Iu()) return Wi();
    const e = new SpeechSynthesisUtterance(".");
    e.volume = 0;
    let t = false;
    e.onstart = e.onend = () => {
      t = true;
    }, e.onerror = (r) => {
      t = true, r.error !== "interrupted" && r.error !== "canceled" && Wi();
    }, n.speak(e), setTimeout(() => {
      t || (n.cancel(), Wi());
    }, 2e3);
  }
  function fl(n, e, t = 1) {
    if (!Pt.speech || !e) return;
    yi.stopCut();
    const r = {
      token: n ?? e,
      at: performance.now(),
      heard: false
    };
    dr = r, !Zs && globalThis.speechSynthesis && Iu() && speechSynthesis.getVoices().length === 0 && Wi();
    const o = (Pt.speechSource === "custom" || Zs) && n ? wm(n) : null;
    if (!o) return Na(e, t, r);
    Pu(), yi.play(o, {
      cut: true,
      volume: _t.volume * t
    }).then((c) => {
      dr === r && (c ? (r.heard = true, Xn.last = `Recording said "${e}"`) : Na(e, t, r));
    });
  }
  function Pu() {
    const n = globalThis.speechSynthesis;
    return !n || !(n.speaking || n.pending) ? false : (n.cancel(), true);
  }
  function Na(n, e, t) {
    const r = globalThis.speechSynthesis;
    if (!r) return;
    const i = (o = true) => {
      if (dr !== t) return;
      const c = fo(n);
      c.onend = () => {
      }, c.volume *= e, c.onstart = () => {
        t.heard = true, Xn.last = `Synthesizer said "${n}"${c.voice ? ` (${c.voice.name})` : ""}`;
      }, c.onerror = (d) => {
        d.error !== "interrupted" && d.error !== "canceled" && (Xn.last = `Synthesizer could not say "${n}": ${d.error}`);
      }, r.paused && r.resume(), r.speak(c), setTimeout(() => {
        dr !== t || t.heard || (r.cancel(), o ? setTimeout(() => i(false), 30) : Wi());
      }, 900);
    };
    Pu() ? setTimeout(() => i(), 30) : i();
  }
  function Mu() {
    var _a3;
    Jn.enabled = Pt.effects, Jn.volume = Pt.volume, yi.enabled = Pt.speech;
    try {
      (_a3 = globalThis.localStorage) == null ? void 0 : _a3.setItem(Au, JSON.stringify(Pt));
    } catch {
    }
  }
  function Ir(n) {
    var _a3;
    Object.assign(Pt, n), Mu(), (n.speech === false || n.speechSource) && ((_a3 = globalThis.speechSynthesis) == null ? void 0 : _a3.cancel(), yi.stopCut());
  }
  function xm() {
    Mu(), Yr();
    const n = () => {
      Jn.unlock(), yi.unlock(), km();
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
    const e = dl(n);
    dr.token === e && dr.heard && performance.now() - dr.at < Sm || fl(e, ((_a3 = ts[n]) == null ? void 0 : _a3.label) ?? n);
  }
  const yc = 0.6, Am = 1.8;
  function Cu() {
    if (!Pt.sorry) {
      Jn.play("bop", {
        volume: 0.5,
        speed: 0.6
      });
      return;
    }
    const n = yc * (Am / yc) ** Math.random();
    Jn.play("Sorry", {
      speed: n
    });
  }
  function hl(n) {
    if (!n) return;
    if (!Pt.speech) {
      Jn.play("woosh", {
        volume: 0.4
      });
      return;
    }
    const e = n.label ?? "";
    fl(bm(n), n.submenu && e ? `${e}?` : e, n.disabled ? Pt.disabledVolume : 1);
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
    dr = n, yi.stopCut(), Na("Thank you!", 1, n);
  }
  function Mm() {
    Jn.play("bop", {
      volume: 0.8,
      speed: 0.7
    });
  }
  function pl() {
    Jn.play("bop", {
      volume: 0.6
    });
  }
  function ml() {
    Jn.play("oop", {
      volume: 0.8
    });
  }
  function Cm(n, e, t = 1) {
    const [r, i] = n, [o, c] = e, d = o - r, h = c - i;
    if (d === 0 && h === 0) return [];
    const f = [];
    if (t <= 1) {
      let b = r, y = i;
      const _ = Math.sign(d), S = Math.sign(h), g = Math.abs(d), T = Math.abs(h);
      let M = 0, E = 0;
      for (; M < g || E < T; ) E >= T || M < g && (M + 0.5) / g < (E + 0.5) / T ? (b += _, M++) : (y += S, E++), f.push([
        b,
        y
      ]);
      return f;
    }
    const w = Math.ceil(Math.max(Math.abs(d), Math.abs(h)) / t);
    for (let b = 1; b <= w; b++) {
      const y = b / w, _ = [
        Math.round(r + d * y),
        Math.round(i + h * y)
      ], S = f[f.length - 1];
      (!S || S[0] !== _[0] || S[1] !== _[1]) && f.push(_);
    }
    return f;
  }
  const gl = "smoke-puff", Rm = 1, Im = "airplane", Lm = 3, Om = "x11-sprite-plane.png", Fm = 48, Nm = 48, Dm = {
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
    engineType: Lm,
    sheet: Om,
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
  ], _g = {
    schema_version: hg,
    id: pg,
    engineType: mg,
    sheet: gg,
    frameWidth: vg,
    frameHeight: yg,
    defaultMeasurements: wg,
    frames: bg
  }, Sg = 1, kg = "tornado", xg = 6, Tg = "x11-sprite-tornado.png", Eg = 48, Ag = 48, Pg = {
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
    schema_version: Sg,
    id: kg,
    engineType: xg,
    sheet: Tg,
    frameWidth: Eg,
    frameHeight: Ag,
    defaultMeasurements: Pg,
    frames: Mg
  }, Rg = 1, Ig = "explosion", Lg = 7, Og = "x11-sprite-explode.png", Fg = 48, Ng = 48, Dg = {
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
    engineType: Lg,
    sheet: Og,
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
  }, Lu = [
    Bm,
    Gm,
    rg,
    fg,
    _g,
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
  const Xg = Lu.map(Gg), Kg = Object.fromEntries(Lu.filter((n) => n.engineType != null).map((n) => [
    n.engineType,
    n.id
  ]));
  function Ou(n, e) {
    return n !== "classic" ? null : Xg.find((t) => t.id === e) ?? null;
  }
  function Jg(n, e) {
    const t = Kg[e];
    return t ? Ou(n, t) : null;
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
  function Zo(n, e) {
    const t = tv(n, e);
    return {
      ...n.defaultMeasurements,
      ...t == null ? void 0 : t.measurements
    };
  }
  function ho(n, e) {
    return e === gl ? Zg() : Ou(n, e);
  }
  function nv(n, e) {
    var _a3, _b2;
    const t = ho(e.packId, e.manifestId);
    if (!t) return null;
    const r = Qg(n), i = ev(n), o = e.xHot ?? ((_a3 = Zo(t, e.frame).hotspot) == null ? void 0 : _a3.x) ?? 0, c = e.yHot ?? ((_b2 = Zo(t, e.frame).hotspot) == null ? void 0 : _b2.y) ?? 0, d = e.scale ?? 1, h = t.frameWidth * r * d, f = t.frameHeight * i * d, [w, b] = n.worldPixelToScreen([
      e.worldX,
      e.worldY
    ]), y = {
      x: w - o * r * d,
      y: b - c * i * d,
      w: h,
      h: f
    }, _ = Zo(t, e.frame), S = Object.entries(_).map(([g, T]) => ({
      id: g,
      x: y.x + T.x * r * d,
      y: y.y + T.y * i * d
    }));
    return {
      bounds: y,
      attachments: S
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
      const o = ho(i.packId, i.manifestId);
      if (!o) continue;
      const c = o.frames.find((M) => M.index === i.frame) ?? o.frames[0], d = {
        ...o.defaultMeasurements,
        ...c == null ? void 0 : c.measurements
      }, h = i.xHot ?? ((_a3 = d.hotspot) == null ? void 0 : _a3.x) ?? 0, f = i.yHot ?? ((_b2 = d.hotspot) == null ? void 0 : _b2.y) ?? 0, w = t * (i.scale ?? 1), [b, y] = e.worldPixelToDevice(i.worldX, i.worldY), _ = b - h * w, S = y - f * w, g = o.frameWidth * w, T = o.frameHeight * w;
      if (i.manifestId === gl) {
        r.push({
          x: Math.round(_ + g / 4),
          y: Math.round(S + T / 4),
          w: Math.round(g / 2),
          h: Math.round(T / 2),
          color: rv(i.tint, i.opacity ?? 0.7)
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
  function Qo(n, e) {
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
      } catch (w) {
        return {
          handled: false,
          message: w.message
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
        const w = await this.propose(e, o);
        return {
          handled: true,
          message: `Command proposal queued for approval: ${w.id}`,
          data: w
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
      var _a3, _b2;
      if (t.approvedProposalId) return false;
      const r = (_a3 = e.policy) == null ? void 0 : _a3.requiresApproval;
      return typeof r == "boolean" ? r : typeof r == "function" ? r(t) : ((_b2 = e.policy) == null ? void 0 : _b2.risk) !== "safe";
    }
  }
  function Da(n) {
    return n === " " ? "space" : n === "+" ? "plus" : n.split("+").map((e) => e.trim()).filter(Boolean).map((e) => {
      const t = e.toLowerCase();
      return t === "cmd" || t === "command" ? "meta" : t === "ctrl" ? "control" : t === "esc" ? "escape" : t === "space" ? "space" : t === "plus" ? "plus" : e.length === 1 ? e : t;
    }).sort((e, t) => bc(e) - bc(t) || e.localeCompare(t)).join("+");
  }
  function uv(n) {
    return {
      ...n,
      labelKey: n.labelKey ?? Qo(n.id, "label"),
      descriptionKey: n.descriptionKey ?? (n.description ? Qo(n.id, "description") : void 0),
      groupKey: n.groupKey ?? (n.group ? Qo(n.id, "group") : void 0)
    };
  }
  function wc(n) {
    const e = [];
    return n.altKey && e.push("alt"), n.ctrlKey && e.push("control"), n.metaKey && e.push("meta"), n.shiftKey && e.push("shift"), n.key === " " ? e.push("space") : n.key === "+" ? e.push("plus") : e.push(n.key.length === 1 ? n.key : n.key.toLowerCase()), Da(e.join("+"));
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
  function po(n) {
    return hv.set(n.name, n), n;
  }
  po({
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
  po({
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
  po({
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
  po({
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
  const vv = new mv(() => Nu(), 1).attach(Bt), Qs = [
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
  ], Du = Object.fromEntries(Qs.map((n) => [
    n.id,
    n
  ])), Uu = 1023, yv = 816, wv = 0, bv = 2, _v = 20, Sv = 48, _c = 4096, Sc = 8192, kv = 42;
  function xv(n, e, t) {
    const r = Math.floor(e.length / t), i = (b) => b === wv || (b & (_c | Sc)) === (_c | Sc), o = (b, y) => {
      if (b < 0 || y < 0 || b >= r || y >= t) return false;
      const _ = e[b * t + y] & Uu;
      return _ >= bv && _ <= _v;
    }, c = [], d = [];
    for (let b = 0; b < r; b++) for (let y = 0; y < t; y++) i(e[b * t + y]) && (d.push([
      b,
      y
    ]), (o(b - 1, y) || o(b + 1, y) || o(b, y - 1) || o(b, y + 1)) && c.push([
      b,
      y
    ]));
    const h = c.length ? c : d;
    if (!h.length) return {
      ok: false,
      why: "There is nowhere here that can flood"
    };
    const [f, w] = h[Math.floor(Math.random() * h.length)];
    return n.setTile(f, w, Sv), n.floodCount = 30, n.sendMessage(kv, f, w, true, true), {
      ok: true
    };
  }
  const Tv = 5, Ev = 6, kc = (n, e) => {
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
  }, Bu = [
    {
      id: "monster",
      label: "Monster",
      make: (n) => kc(n, Tv) ? {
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
        return r.ok || !e ? r : xv(n, e, t);
      }
    },
    {
      id: "meltdown",
      label: "Meltdown",
      make: (n, e) => e && !e.some((t) => (t & Uu) === yv) ? {
        ok: false,
        why: "There is no nuclear power plant to melt down"
      } : (n.makeMeltdown(), ks)
    },
    {
      id: "tornado",
      label: "Tornado",
      make: (n) => kc(n, Ev) ? {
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
  ], eo = [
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
  function _r(n, e = false) {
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
  function Av(n, e, t) {
    if (typeof n.panToKeepWorldAtScreen == "function") {
      n.panToKeepWorldAtScreen(e, t);
      return;
    }
    n.viewport.panToKeepWorldAtScreen(e, t);
  }
  let ea = false;
  function Pv() {
    if (!ea) {
      if (Bt.get("sim.toggle-pause")) {
        ea = true;
        return;
      }
      Bt.registerAll(Mv()), ea = true;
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
            oneOf: cl.filter((n) => !n.disabled).map((n) => n.id)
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
        enabled: Lr,
        run: (n) => {
          const e = n.simulator.micropolis, t = n.simulator.micropolisengine, r = n.args, i = e.getTile(r.x, r.y) & 1023, o = t.WORLD_W, c = t.WORLD_H, d = fm(r.tool, r.x, r.y, (b, y) => b < 0 || y < 0 || b >= o || y >= c ? null : e.getTile(b, y) & 1023), h = e.doTool(um(t, r.tool), r.x, r.y);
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
        enabled: ta,
        preview: ({ simulator: n }) => ({
          label: (n == null ? void 0 : n.paused) ? "Resume simulation" : "Pause simulation"
        }),
        run: ({ simulator: n }) => {
          n && n.setPaused(!n.paused);
        }
      },
      ...Nr.map((n) => ({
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
        enabled: ta,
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
        enabled: Lr,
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
            oneOf: Qs.map((n) => n.id)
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
        enabled: Lr,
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
            oneOf: eo.map((n) => n.label.toLowerCase())
          }
        ],
        policy: {
          risk: "reversible",
          allowLLM: true
        },
        enabled: Lr,
        run: (n) => {
          var _a3;
          const e = (_a3 = n.simulator) == null ? void 0 : _a3.micropolis, t = n.args, r = eo.find((i) => i.label.toLowerCase() === t.level);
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
        enabled: Lr,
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
        enabled: ta,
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
        enabled: qn,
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
        enabled: qn,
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
        enabled: qn,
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
        enabled: qn,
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
        enabled: qn,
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
        enabled: Lr,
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
        enabled: Lr,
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
  function ta(n) {
    return !!n.simulator;
  }
  function Lr(n) {
    var _a3;
    return !!((_a3 = n.simulator) == null ? void 0 : _a3.micropolis);
  }
  function qn(n) {
    return !!n.simulator && !!n.tileRenderer;
  }
  function xs(n, e, t) {
    var _a3;
    const { simulator: r, tileRenderer: i } = n;
    if (!r || !i) return;
    _r(i, false);
    const o = ri(i);
    if (o <= 0) return;
    const c = 48 * Number(((_a3 = n.args) == null ? void 0 : _a3.scale) ?? 1);
    i.panBy(e * c / o, t * c / o), r.render();
  }
  function Ec(n, e) {
    var _a3;
    const t = Number((_a3 = n.args) == null ? void 0 : _a3.factor);
    return Number.isFinite(t) && t > 0.5 && t < 2 ? t : e;
  }
  function Ac(n, e) {
    const { simulator: t, tileRenderer: r } = n;
    !t || !r || (r.zoomBy(e), t.render());
  }
  let Ts = K("road"), ei = K(null), na = K(null), ra = K(0), Ii = K(0);
  const Tt = {
    get activeToolId() {
      return a(Ts);
    },
    get toolRevision() {
      return a(ra);
    },
    setActiveTool(n) {
      var _a3;
      ((_a3 = ts[n]) == null ? void 0 : _a3.disabled) || a(Ts) !== n && (a(Ts) === "query" && q.clearZoneStatus(), O(Ts, n, true), O(na, null), O(ra, a(ra) + 1), Em(n));
    },
    get hoverTile() {
      return a(ei);
    },
    get hoverRevision() {
      return a(Ii);
    },
    setHoverTile(n) {
      var _a3, _b2;
      if (n === null) {
        a(ei) !== null && (O(ei, null), O(Ii, a(Ii) + 1));
        return;
      }
      const e = Math.floor(n[0]), t = Math.floor(n[1]);
      ((_a3 = a(ei)) == null ? void 0 : _a3[0]) === e && ((_b2 = a(ei)) == null ? void 0 : _b2[1]) === t || (O(ei, [
        e,
        t
      ], true), O(Ii, a(Ii) + 1));
    },
    get lastToolFeedback() {
      return a(na);
    },
    setLastToolFeedback(n) {
      O(na, n, true);
    }
  }, $u = "" + new URL("../assets/all.BfktESpU.png", import.meta.url).href, to = 3, Cv = 9, Wu = (n) => Math.max(0.4, Math.min(1.5, n / 600));
  function zu(n, e, t = 0) {
    if (n < 0 || n >= to) return null;
    const r = Cv * e * Math.sin(Math.PI * n / to), i = 1 + 0.25 * Math.sin(t * 2.399), o = t * 1.618, c = 0.6 * Math.sin(2 * Math.PI * 13 * i * n + o) + 0.4 * Math.sin(2 * Math.PI * 21 * n + 1.3 + 2 * o), d = 0.6 * Math.sin(2 * Math.PI * 11 * i * n + 0.7 + 3 * o) + 0.4 * Math.sin(2 * Math.PI * 17 * n + 2.1 + o);
    return [
      r * c,
      r * d
    ];
  }
  function vl(n, e, t = performance.now(), r = 0) {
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
    ].map((i, o) => vl(i, e, t, o + 1));
    return () => r.forEach((i) => i());
  }
  var Iv = ne('<canvas class="tileview-canvas svelte-1ogsnyu" tabindex="0"></canvas>');
  function Lv(n, e) {
    St(e, true);
    const t = {
      ...uo
    }, r = [
      $u
    ], i = 16, o = 16;
    let c = null, d = null, h = null, f = null, w = false, b = false, y = K(false), _ = K(null), S = null, g = false, T = false, M = K(false), E = true, C = 0, x = null, R = false, D = null;
    function j(N, ce) {
      if (!R || !D) return [
        N,
        ce
      ];
      const Fe = N - D[0], Qe = ce - D[1];
      return Math.abs(Fe) >= Math.abs(Qe) ? [
        N,
        D[1]
      ] : [
        D[0],
        ce
      ];
    }
    function $(N) {
      if (!R || !G) return N;
      const ce = N[0] - G[0], Fe = N[1] - G[1];
      return Math.abs(ce) >= Math.abs(Fe) ? [
        N[0],
        G[1]
      ] : [
        G[0],
        N[1]
      ];
    }
    let te = K(false), ue = [
      0,
      0
    ], Y = [
      0,
      0
    ], G = [
      0,
      0
    ], Z = false, pe = false, me = false, Me = false, _e = false, Oe = false, be = 0.05, Le = null, Q = 1e3 / 60, W = [], z = null, le = 0;
    const ye = {};
    let Re = 4, Ne = 100, we = null, We = null, Je = "";
    function ct(N) {
      if (!c) return [
        0,
        0
      ];
      const ce = c.getBoundingClientRect();
      return [
        N.clientX - ce.left,
        N.clientY - ce.top
      ];
    }
    function gt(N) {
      !f || !a(y) || !S || (_r(f, false), ue = ct(N), R = N.ctrlKey, N.shiftKey !== a(te) && O(te, N.shiftKey, true), Av(f, S, $(ue)), $t(), Xe(), Et());
    }
    let Ge = 0, ze = 0;
    function He() {
      if (!c) return {
        vx: 0,
        vy: 0
      };
      const N = c.getBoundingClientRect();
      return em(ue[0], ue[1], N.width, N.height);
    }
    function Et() {
      if (Ge || !(g || a(y)) || !f) return;
      const N = He();
      !N.vx && !N.vy || (ze = performance.now(), Ge = requestAnimationFrame(re));
    }
    function re(N) {
      if (Ge = 0, !(g || a(y)) || !f) return;
      const ce = He();
      if (R && a(y) && G && (Math.abs(ue[0] - G[0]) >= Math.abs(ue[1] - G[1]) ? ce.vy = 0 : ce.vx = 0), !ce.vx && !ce.vy) return;
      const Fe = Math.min(0.05, Math.max(0, (N - ze) / 1e3));
      ze = N, _r(f, false);
      const Qe = ri(f);
      if (Qe > 0) {
        const yt = a(y) ? -1 : 1;
        f.panBy(yt * ce.vx * Fe / Qe, yt * ce.vy * Fe / Qe), a(y) ? S = f.viewport.screenToWorldTile(ue) : (Y = f.viewport.screenToWorldTile(ue), Tt.setHoverTile(Y), De(Y[0], Y[1])), $t(), Xe();
      }
      Ge = requestAnimationFrame(re);
    }
    function de(N) {
      a(y) && (N && a(_) !== null && N.button !== a(_) || (O(y, false), O(_, null), S = null, window.removeEventListener("mousemove", gt), window.removeEventListener("mouseup", de), Xe()));
    }
    function J() {
      window.addEventListener("mousemove", gt), window.addEventListener("mouseup", de);
    }
    function Ze() {
      return {
        source: "keyboard",
        simulator: we,
        tileRenderer: f,
        tileLayersLength: r.length,
        heatFlowRangeLow: Re,
        heatFlowRangeHigh: Ne,
        args: {}
      };
    }
    function ot() {
      return Z || pe || me || Me;
    }
    function ut(N) {
      const ce = {};
      return Z && ye.left != null && (ce.left = N - ye.left), pe && ye.right != null && (ce.right = N - ye.right), me && ye.up != null && (ce.up = N - ye.up), Me && ye.down != null && (ce.down = N - ye.down), ce;
    }
    function V(N, ce = performance.now()) {
      if (!f || !we || N <= 0) return false;
      const Fe = ut(ce);
      if (Object.keys(Fe).length === 0) return false;
      _r(f, false);
      const Qe = ri(f);
      if (Qe <= 0) return false;
      const { screenDx: yt, screenDy: Ce } = Jp(Fe, N, t);
      return yt === 0 && Ce === 0 ? false : (f.panBy(yt / Qe, Ce / Qe), $t(), Xe(), true);
    }
    function fe(N) {
      if (!ot() || !f || !we) {
        z = null, le = 0;
        return;
      }
      z = requestAnimationFrame(fe);
      const ce = le;
      le = N, !(ce <= 0) && V(Math.min((N - ce) / 1e3, 0.05), N);
    }
    function Te() {
      typeof window > "u" || z === null && (le = 0, z = requestAnimationFrame(fe));
    }
    function $e() {
      z !== null && typeof window < "u" && (cancelAnimationFrame(z), z = null), le = 0;
    }
    function it(N) {
      gn();
      const ce = performance.now();
      ye[N] = ce, V(1 / 60, ce), Te();
    }
    function nt(N) {
      delete ye[N], ot() || $e();
    }
    function qe(N) {
      W.indexOf(N) < 0 && W.push(N), Le === null && (Le = setInterval(qt, Q));
    }
    function Rt(N) {
      N === null ? W = [] : W.indexOf(N) >= 0 && W.splice(W.indexOf(N), 1), W.length === 0 && Le !== null && (clearInterval(Le), Le = null);
    }
    function qt() {
      if (!f || !we) return;
      const N = Ze();
      _e && Bt.dispatch("view.zoom-in", N), Oe && Bt.dispatch("view.zoom-out", N);
    }
    function $t() {
      const N = f == null ? void 0 : f.viewport;
      if (!N) return;
      const ce = `${N.panX},${N.panY},${N.zoom},${N.screenWidth},${N.screenHeight},${N.screenZoomFactor}`;
      if (ce === Je) return;
      Je = ce;
      const Fe = f ? ri(f) : 0;
      Fe > 0 && q.setMapView(N.panX, N.panY, N.screenWidth / Fe, N.screenHeight / Fe), q.bumpMapCameraRevision();
    }
    Pv(), Ct(() => {
      q.mapRevision, b && f && Xe();
    });
    async function Vt(N) {
      console.log("TileView.svelte: initialize:", "micropolisSimulator:", N), we = N;
      const ce = N;
      if (gv(() => ce.ticks), !we || !c) return;
      if (w && f) {
        console.log("TileView.svelte: initialize skipped (already initialized)"), X();
        return;
      }
      if (c == null) {
        console.log("TileView.svelte: initialize: canvasGL is null!");
        return;
      }
      const Fe = new URLSearchParams(location.search).get("renderer"), Qe = Fe ? [
        Fe,
        "canvas"
      ] : [
        "webgpu",
        "canvas"
      ], yt = new URLSearchParams(location.search), Ce = (Pe, Ve) => {
        if (!yt.has(Pe)) return Ve;
        const It = yt.get(Pe);
        return It !== "0" && It !== "off" && It !== "false";
      }, yn = Ce("pointer", true), et = Ce("ghost", false);
      E = Ce("ants", true);
      const Yt = bu(c, {
        prefer: Qe
      });
      if (Yt == null) {
        console.log("TileView.svelte: initialize: no supported renderer backend!");
        return;
      }
      h = Yt.backend, d = Yt.webglContext, console.log(`TileView.svelte: using ${h} tile renderer`);
      const ht = we.micropolisengine;
      if (!ht) return;
      const dn = Yt.renderer;
      if (await dn.initialize(c, Yt.context, we.mapData, we.mopData, ht.WORLD_W, ht.WORLD_H, i, o, r), f = dn, dn.zoomMin = 1 / 64, O(M, yn && dn instanceof br, true), Bt.setDefaultContext({
        simulator: we,
        tileRenderer: dn
      }), dn instanceof br && (dn.onNeedsRender = () => Xe(), et)) {
        const Pe = Math.floor(ht.WORLD_W / 2), Ve = Math.floor(ht.WORLD_H / 2);
        vn = [
          {
            tileX: Pe + 3,
            tileY: Ve - 1,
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
      if (b = true, f.panTo(ht.WORLD_W * 0.5, ht.WORLD_H * 0.5), f.zoomTo(1), f.tileLayer = 0, we.setTileSet(dp()), q.registerEarthquake((Pe) => mn(Pe)), q.registerMapCamera({
        get: sn,
        set: tn
      }), q.registerMapPan((Pe, Ve, It) => {
        It ? en(Pe, Ve) : (gn(), f == null ? void 0 : f.panTo(Pe, Ve), Xe());
      }), typeof window < "u" && c.addEventListener("wheel", jt, {
        passive: false
      }), w = true, X(), m(), typeof document < "u") {
        const Pe = () => {
          const Ve = document.hidden;
          we && we.setPaused(Ve), Ve || requestAnimationFrame(() => {
            X(), Xe();
          });
        };
        document.addEventListener("visibilitychange", Pe);
      }
      const Ue = c == null ? void 0 : c.parentElement;
      Ue && typeof ResizeObserver < "u" ? (We = new ResizeObserver((Pe) => {
        requestAnimationFrame(X);
      }), We.observe(Ue), console.log("TileView.svelte: ResizeObserver attached to parent."), requestAnimationFrame(X)) : (console.warn("TileView.svelte: ResizeObserver not supported or parentElement not found. Falling back to window resize."), typeof window < "u" && window.addEventListener("resize", Mr), requestAnimationFrame(X));
    }
    function Xe() {
      if (!(!b || !f || !we) && we.syncMapViews()) {
        f.mapData = we.mapData, f.mopData = we.mopData, f instanceof br && Wt(f);
        try {
          const N = bn();
          N && (f.panX += N[0], f.panY += N[1]), f.render(), N && (f.panX -= N[0], f.panY -= N[1]), $t(), f instanceof br && f.animating() && !C && (C = requestAnimationFrame(() => {
            C = 0, Xe();
          }));
        } catch (N) {
          console.warn("TileView.svelte: render failed:", N);
        }
      }
    }
    let at = 0, Ln = 0, pn = 0;
    function mn(N = 600) {
      at = performance.now(), Ln = Wu(N), pn || (pn = requestAnimationFrame(Ke));
    }
    function Ke() {
      pn = 0, Xe(), performance.now() - at < to * 1e3 && (pn = requestAnimationFrame(Ke));
    }
    let cn = 0;
    function gn() {
      cn && cancelAnimationFrame(cn), cn = 0;
    }
    function en(N, ce) {
      if (!f) return;
      gn();
      const Fe = f.panX, Qe = f.panY, yt = ri(f) || 1, Ce = Math.hypot(N - Fe, ce - Qe) * yt / Math.max(1, Math.min(f.viewport.screenWidth, f.viewport.screenHeight)), yn = Math.max(350, Math.min(1400, 350 + 450 * Math.sqrt(Ce))), et = performance.now(), Yt = () => {
        if (!f) return;
        const ht = Math.min(1, (performance.now() - et) / yn), dn = ht < 0.5 ? 4 * ht * ht * ht : 1 - (-2 * ht + 2) ** 3 / 2;
        f.panTo(Fe + (N - Fe) * dn, Qe + (ce - Qe) * dn), Xe(), cn = ht < 1 ? requestAnimationFrame(Yt) : 0;
      };
      cn = requestAnimationFrame(Yt);
    }
    function bn() {
      if (!at || !f) return null;
      const N = (performance.now() - at) / 1e3;
      if (N >= to) return at = 0, null;
      const ce = ri(f), Fe = zu(N, Ln);
      return ce <= 0 || !Fe ? null : [
        Fe[0] / ce,
        Fe[1] / ce
      ];
    }
    let vn = [], Wn = [];
    function nr(N, ce = []) {
      vn = N, Wn = ce, Xe();
    }
    function pr() {
      return a(M);
    }
    let _n = false;
    function dt(N) {
      _n = N, Xe();
    }
    function Se() {
      return f instanceof br;
    }
    function Wt(N) {
      var _a3;
      const ce = N.overlays;
      ce.sprites = iv(Ki(), {
        worldPixelToDevice: (et, Yt) => N.worldPixelToDevice(et, Yt),
        devicePixelsPerTile: () => N.devicePixelsPerTile(),
        tileWidth: i
      });
      const Fe = vn.map((et) => ({
        march: 8,
        ...et
      })), Qe = Tt.hoverTile, yt = Tt.activeToolId;
      if (Qe && !a(y)) {
        const et = Js(Qe[0], Qe[1], yt), ht = (((_a3 = ts[yt]) == null ? void 0 : _a3.cost) ?? 0) > q.totalFunds ? Zh : {};
        ce.tileCursors = [
          ...Fe,
          {
            tileX: et.x,
            tileY: et.y,
            tilesW: et.w,
            tilesH: et.h,
            tool: yt,
            pressed: T,
            ...T ? {
              throb: 1
            } : {},
            ...E ? {
              march: 8
            } : {},
            ...ht
          }
        ];
      } else ce.tileCursors = Fe;
      const Ce = N.backingStoreScale(), yn = Wn.map((et) => ({
        ...et,
        x: et.x * Ce,
        y: et.y * Ce
      }));
      ce.pointers = a(M) && Qe && !_n ? [
        ...yn,
        {
          x: ue[0] * Ce,
          y: ue[1] * Ce,
          shape: a(y) ? "hand" : "arrow"
        }
      ] : yn;
    }
    Ct(() => {
      Ki(), $r(() => {
        f instanceof br && Xe();
      });
    });
    function sn() {
      return f ? {
        panX: f.panX,
        panY: f.panY,
        zoom: f.zoom
      } : null;
    }
    function tn(N) {
      f && (f.zoomTo(N.zoom), f.panTo(N.panX, N.panY), Xe());
    }
    function B() {
      return f && _r(f, false), (f == null ? void 0 : f.viewport) ?? null;
    }
    function X() {
      if (!c || !f) return;
      const N = c.getBoundingClientRect(), ce = N.width, Fe = N.height, Qe = window.devicePixelRatio || 1, yt = Math.round(ce * Qe), Ce = Math.round(Fe * Qe);
      if (c.width !== yt || c.height !== Ce || yt < 100 || Ce < 100) {
        const yn = Math.max(yt, 100), et = Math.max(Ce, 100);
        if (c.width = yn, c.height = et, console.log(`TileView.svelte: Resized canvas drawing buffer to ${c.width}x${c.height}`), d && d.viewport(0, 0, c.width, c.height), h === "canvas") {
          const ht = c.getContext("2d");
          ht && (f.context = ht);
        }
        const Yt = ce > 0 ? c.width / ce : Qe;
        f.setScreenSize(ce, Fe, Yt, true), Xe();
      } else {
        const yn = ce > 0 ? c.width / ce : Qe;
        f.setScreenSize(ce, Fe, yn, true), Xe();
      }
    }
    function Ae(N) {
      ue = ct(N), R = N.ctrlKey, N.shiftKey !== a(te) && O(te, N.shiftKey, true), f != null && (_r(f, false), Y = f.viewport.screenToWorldTile(ue), Tt.setHoverTile(Y));
    }
    function De(N, ce) {
      if (!(we == null ? void 0 : we.micropolis)) return;
      x || (D = [
        Math.floor(N),
        Math.floor(ce)
      ]);
      const [Fe, Qe] = j(Math.floor(N), Math.floor(ce));
      if ((x == null ? void 0 : x[0]) === Fe && x[1] === Qe) return;
      const yt = Tt.activeToolId, Ce = x ? Cm(x, [
        Fe,
        Qe
      ], hm(yt)) : [
        [
          Fe,
          Qe
        ]
      ];
      if (x = [
        Fe,
        Qe
      ], !Ce.length) return;
      const yn = we;
      (async () => {
        let et = false, Yt = null;
        for (const [ht, dn] of Ce) {
          const Ue = await Bt.dispatch("tool.apply", {
            source: "pointer",
            simulator: yn,
            tileRenderer: f,
            args: {
              tool: yt,
              x: ht,
              y: dn
            }
          });
          Ue.message ? Yt = Ue.message : Ue.handled !== false && (et = true);
        }
        Tt.setLastToolFeedback(et ? null : Yt), et ? Tm(yt) : Yt && Cu(), q.poke.bumpMap();
      })();
    }
    function je(N) {
      return N === 1 || N === 2 && !e.onpie;
    }
    function Ie(N) {
      return a(te) || je(N.button) || N.button === 0 && N.shiftKey;
    }
    function vt(N) {
      if (f) {
        if (gn(), Ae(N), N.button === 2 && e.onpie && !N.shiftKey) {
          N.preventDefault(), e.onpie(N.clientX, N.clientY);
          return;
        }
        if (Ie(N)) {
          N.preventDefault(), _r(f, false), O(y, true), O(_, N.button, true), G = ue, f.panX, f.panY, S = f.viewport.screenToWorldTile(ue), J();
          return;
        }
        N.button === 0 && (x = null, g = true, T = true, De(Y[0], Y[1]), Xe());
      }
    }
    function ft(N) {
      f && (Ae(N), !a(y) && (g && N.buttons & 1 && (De(Y[0], Y[1]), Et()), f instanceof br && Xe()));
    }
    function Dt(N) {
      a(y) && de(N), N.button === 0 && (g = false, T = false, x = null, Xe());
    }
    function un(N) {
      if (!we || !we.micropolis || !f || !we) return;
      const ce = N.key;
      if (ce === "Shift" && O(te, true), ce === "Control" && (R = true), ce.length === 1 && !N.ctrlKey && !N.metaKey && !N.altKey) {
        const Fe = cm[ce.toLowerCase()];
        if (Fe) {
          Tt.setActiveTool(Fe);
          return;
        }
      }
      switch (ce) {
        case " ":
          N.preventDefault(), Bt.dispatchShortcut(wc(N), Sn(N));
          break;
        case "ArrowLeft":
          Z || (Z = true, it("left"));
          break;
        case "ArrowRight":
          pe || (pe = true, it("right"));
          break;
        case "ArrowUp":
          me || (me = true, it("up"));
          break;
        case "ArrowDown":
          Me || (Me = true, it("down"));
          break;
        case ",":
          _e || (_e = true, Bt.dispatch("view.zoom-in", Ze()), qe(ce));
          break;
        case ".":
          Oe || (Oe = true, Bt.dispatch("view.zoom-out", Ze()), qe(ce));
          break;
        case "+":
          N.preventDefault(), Bt.dispatch("tile-layer.next", Sn(N));
          break;
        case "_":
          N.preventDefault(), Bt.dispatch("tile-layer.previous", Sn(N));
          break;
        default:
          Bt.dispatchShortcut(wc(N), Sn(N));
          break;
      }
    }
    function Sn(N, ce = {}) {
      return {
        source: "keyboard",
        event: N,
        target: N.target,
        simulator: we,
        tileRenderer: f,
        tileLayersLength: r.length,
        heatFlowRangeLow: Re,
        heatFlowRangeHigh: Ne,
        args: ce
      };
    }
    function Fn(N) {
      const ce = N.key;
      switch (ce === "Shift" && O(te, false), ce === "Control" && (R = false), ce) {
        case "ArrowLeft":
          Z = false, nt("left");
          break;
        case "ArrowRight":
          pe = false, nt("right");
          break;
        case "ArrowDown":
          Me = false, nt("down");
          break;
        case "ArrowUp":
          me = false, nt("up");
          break;
        case ",":
          _e = false, Rt(ce);
          break;
        case ".":
          Oe = false, Rt(ce);
          break;
      }
    }
    function jt(N) {
      if (!f || !we) return;
      N.preventDefault(), N.stopPropagation();
      const Fe = 1 + (N.deltaY > 0 ? -be : be);
      f.zoomBy(Fe), we.render();
    }
    function nn(N) {
      we && we.setTileSet(N);
    }
    function Ht(N) {
      !f || !we || (f.tileLayer = N, we.render());
    }
    function m() {
      c && document.activeElement !== c && c.focus();
    }
    function Gt(N) {
      if (N.rotationRate) {
        const { alpha: ce, beta: Fe, gamma: Qe } = N.rotationRate;
        console.log(`TileView: handleDeviceMotion: event: ${N} alpha: ${ce} beta: ${Fe} gamma: ${Qe}`);
      }
    }
    Pr(() => {
      if (console.log("TileView.svelte: onMount"), typeof window < "u" && (window.addEventListener("devicemotion", Gt, false), c)) {
        const N = c;
        N.addEventListener("mouseenter", () => {
          N.focus();
        });
      }
    }), sl(() => {
      if (console.log("TileView.svelte: onDestroy"), Rt(null), $e(), typeof window < "u") {
        if (window.removeEventListener("mousemove", gt), window.removeEventListener("mouseup", de), window.removeEventListener("devicemotion", Gt), c) {
          const N = c;
          N.removeEventListener("wheel", jt), N.removeEventListener("mouseenter", () => {
            N.focus();
          });
        }
        window.removeEventListener("resize", Mr);
      }
      w = false, b = false, f = null, We && (We.disconnect(), console.log("TileView.svelte: ResizeObserver disconnected."));
    });
    function Mr() {
      requestAnimationFrame(X);
    }
    var jr = {
      initialize: Vt,
      render: Xe,
      shake: mn,
      setRemoteCursors: nr,
      drawsPointer: pr,
      liftPointer: dt,
      drawsOverlays: Se,
      getView: sn,
      setView: tn,
      getMapViewport: B,
      trackMouse: Ae,
      onmousedown: vt,
      onmousemove: ft,
      onmouseup: Dt,
      onkeydown: un,
      onkeyup: Fn,
      onwheel: jt,
      setTileSet: nn,
      setTileLayer: Ht,
      refocusCanvas: m
    }, Tn = Iv();
    let mr;
    return hn(Tn, (N) => c = N, () => c), oe((N) => mr = Ot(Tn, "", mr, N), [
      () => ({
        cursor: a(M) ? "none" : pm(Tt.activeToolId, a(y), a(te))
      })
    ]), ae("mousedown", Tn, vt), ae("mousemove", Tn, ft), ae("mouseup", Tn, Dt), ae("keydown", Tn, un), ae("keyup", Tn, Fn), Kn("mouseleave", Tn, () => {
      a(y) || (g = false, T = false, x = null, Tt.setHoverTile(null), Xe());
    }), ae("contextmenu", Tn, (N) => N.preventDefault()), H(n, Tn), kt(jr);
  }
  Qt([
    "mousedown",
    "mousemove",
    "mouseup",
    "keydown",
    "keyup",
    "contextmenu"
  ]);
  const Ua = "micropolis-tools-shown", Ba = "micropolis-tools-width", Sr = 96, Hu = 360;
  function Ov() {
    var _a3;
    try {
      return ((_a3 = globalThis.localStorage) == null ? void 0 : _a3.getItem(Ua)) !== "0";
    } catch {
      return true;
    }
  }
  function Fv() {
    var _a3;
    try {
      const n = Number((_a3 = globalThis.localStorage) == null ? void 0 : _a3.getItem(Ba));
      return Number.isFinite(n) && n > 0 ? Math.max(Sr, Math.min(Hu, n)) : null;
    } catch {
      return null;
    }
  }
  const Xt = Ft({
    shown: Ov(),
    width: Fv()
  });
  function ii(n) {
    Xt.width = n === null ? null : Math.round(Math.max(Sr, Math.min(Hu, n)));
    try {
      Xt.width === null ? localStorage.removeItem(Ba) : localStorage.setItem(Ba, String(Xt.width));
    } catch {
    }
  }
  function Ds() {
    Xt.shown = !Xt.shown;
    try {
      Xt.shown ? localStorage.removeItem(Ua) : localStorage.setItem(Ua, "0");
    } catch {
    }
  }
  let Vu = null;
  function Pc(n) {
    Vu = n;
  }
  function Mc(n, e) {
    Vu == null ? void 0 : Vu(n, e);
  }
  var Nv = ne('<span class="ghost svelte-1r4g0cb" aria-hidden="true"> </span>'), Dv = ne('<span class="afterimage svelte-1r4g0cb" data-part="afterimage"><!> <span class="now svelte-1r4g0cb"> </span></span>');
  function $a(n, e) {
    St(e, true);
    let t = bt(e, "ghosts", 19, () => []), r = bt(e, "linger", 3, 240), i = K(Ft([])), o = K(0), c = null, d = 0;
    Ct(() => {
      const _ = e.value, S = t();
      if (c !== null && c !== _) {
        const g = performance.now(), T = [
          c,
          ...S
        ].filter((E) => E !== _), M = $r(() => a(i).filter((E) => g - E.at < r()));
        O(i, [
          ...M,
          ...T.map((E) => ({
            text: E,
            at: g,
            id: d++
          }))
        ], true);
      }
      c = _;
    }), Ct(() => {
      if (!a(i).length) return;
      let _ = requestAnimationFrame(function S(g) {
        O(o, g, true), a(i).some((T) => g - T.at < r()) ? _ = requestAnimationFrame(S) : O(i, [], true);
      });
      return () => cancelAnimationFrame(_);
    });
    const h = (_) => Math.max(0, 1 - (a(o) - _.at) / r());
    var f = Dv(), w = L(f);
    st(w, 17, () => a(i), (_) => _.id, (_, S) => {
      var g = Nv();
      let T;
      var M = L(g, true);
      P(g), oe((E) => {
        T = Ot(g, "", T, E), ie(M, a(S).text);
      }, [
        () => ({
          "--fade": h(a(S))
        })
      ]), H(_, g);
    });
    var b = I(w, 2), y = L(b, true);
    P(b), P(f), oe(() => ie(y, e.value)), H(n, f), kt();
  }
  var Uv = ne('<span class="date svelte-12d2vi7" data-part="date"><!> <!></span>');
  function Bv(n, e) {
    St(e, true);
    let t = bt(e, "monthNames", 3, Yp), r = bt(e, "linger", 3, 240), i = null;
    const o = se(() => {
      const w = {
        month: e.month,
        year: e.year
      }, b = i ? qp(i, w) : {
        months: [],
        years: []
      };
      return i = w, b;
    }), c = (w) => t()[(w % 12 + 12) % 12] ?? "";
    var d = Uv(), h = L(d);
    {
      let w = se(() => c(e.month)), b = se(() => a(o).months.map(c));
      $a(h, {
        get value() {
          return a(w);
        },
        get ghosts() {
          return a(b);
        },
        get linger() {
          return r();
        }
      });
    }
    var f = I(h, 2);
    {
      let w = se(() => String(e.year)), b = se(() => a(o).years.map(String));
      $a(f, {
        get value() {
          return a(w);
        },
        get ghosts() {
          return a(b);
        },
        get linger() {
          return r();
        }
      });
    }
    P(d), H(n, d), kt();
  }
  var $v = ne('<div class="gauge svelte-14mg002" role="meter"><div class="track svelte-14mg002"><div class="bar svelte-14mg002"></div> <div class="zero svelte-14mg002"></div></div> <span class="key svelte-14mg002"> </span></div>'), Wv = ne('<div data-panel-body="demand"></div>');
  function Yu(n, e) {
    St(e, true);
    let t = bt(e, "compact", 3, false);
    const r = se(() => {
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
    st(i, 21, () => a(r), (c) => c.key, (c, d) => {
      var h = $v();
      he(h, "aria-valuemin", -100), he(h, "aria-valuemax", 100);
      var f = L(h), w = L(f);
      let b;
      Cn(2), P(f);
      var y = I(f, 2), _ = L(y, true);
      P(y), P(h), oe((S, g) => {
        he(h, "aria-label", `${a(d).name ?? ""} demand`), he(h, "aria-valuenow", S), b = Ot(w, "", b, g), ie(_, a(d).key);
      }, [
        () => Math.round(a(d).value * 100),
        () => ({
          background: a(d).colour,
          height: `${Math.abs(a(d).value) * 50}%`,
          bottom: a(d).value >= 0 ? "50%" : `${50 - Math.abs(a(d).value) * 50}%`
        })
      ]), H(c, h);
    }), P(i), oe(() => o = lt(i, 1, "demand svelte-14mg002", null, o, {
      compact: t()
    })), H(n, i), kt();
  }
  const no = Ft({
    open: false
  });
  function qu() {
    no.open = !no.open;
  }
  var zv = ne('<div class="hud-feedback svelte-15fxgtu"> </div>'), Hv = ne('<div data-shake="" aria-live="polite"><div class="hud-row hud-row-primary svelte-15fxgtu"><span class="hud-funds svelte-15fxgtu"><!></span> <span class="hud-date svelte-15fxgtu"><!> </span></div> <div class="hud-row hud-meta svelte-15fxgtu"><span class="hud-rci svelte-15fxgtu"><!></span> <span class="hud-tax svelte-15fxgtu"> </span> <span> </span> <button type="button" class="hud-help svelte-15fxgtu" title="Keys and help (?)" aria-label="Keys and help">?</button></div> <!></div>');
  function Vv(n, e) {
    St(e, true);
    const t = se(() => q.totalFunds), r = se(() => `${q.cityMonth}/${q.cityYear} \xB7 ${q.cityName || "Micropolis"}`), i = se(() => q.simPaused ? "Paused" : Si(q.speedId).label), o = se(() => `Tax ${q.cityTax}%`);
    let c = K(null), d = K(null), h = K(false);
    const f = (Z, pe) => {
      const me = pe == null ? void 0 : pe.getBoundingClientRect();
      return !!me && Z.clientX >= me.left && Z.clientX <= me.right && Z.clientY >= me.top && Z.clientY <= me.bottom;
    };
    Ct(() => {
      const Z = (pe) => {
        O(h, f(pe, a(c)) && !f(pe, a(d)), true);
      };
      return addEventListener("pointermove", Z, {
        passive: true
      }), () => removeEventListener("pointermove", Z);
    });
    var w = Hv();
    let b;
    var y = L(w), _ = L(y), S = L(_);
    {
      let Z = se(() => `$${a(t).toLocaleString()}`);
      $a(S, {
        get value() {
          return a(Z);
        }
      });
    }
    P(_);
    var g = I(_, 2), T = L(g);
    Bv(T, {
      get month() {
        return q.cityMonth;
      },
      get year() {
        return q.cityYear;
      }
    });
    var M = I(T);
    P(g), P(y);
    var E = I(y, 2), C = L(E), x = L(C);
    Yu(x, {
      compact: true
    }), P(C);
    var R = I(C, 2), D = L(R, true);
    P(R);
    var j = I(R, 2);
    let $;
    var te = L(j, true);
    P(j);
    var ue = I(j, 2);
    hn(ue, (Z) => O(d, Z), () => a(d)), P(E);
    var Y = I(E, 2);
    {
      var G = (Z) => {
        var pe = zv(), me = L(pe, true);
        P(pe), oe(() => ie(me, Tt.lastToolFeedback)), H(Z, pe);
      };
      Ee(Y, (Z) => {
        Tt.lastToolFeedback && Z(G);
      });
    }
    P(w), hn(w, (Z) => O(c, Z), () => a(c)), oe(() => {
      b = lt(w, 1, "game-hud svelte-15fxgtu", null, b, {
        "beside-toggle": !Xt.shown,
        "see-through": a(h)
      }), he(g, "title", a(r)), ie(M, ` \xB7 ${(q.cityName || "Micropolis") ?? ""}`), ie(D, a(o)), $ = lt(j, 1, "hud-speed svelte-15fxgtu", null, $, {
        paused: q.simPaused
      }), ie(te, a(i));
    }), ae("click", ue, function(...Z) {
      qu == null ? void 0 : qu.apply(this, Z);
    }), H(n, w), kt();
  }
  Qt([
    "click"
  ]);
  const Yv = [
    {
      title: "Tools",
      rows: ll.flatMap((n) => n.tools.filter((e) => e.shortcut).map((e) => ({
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
  var qv = ne('<div class="help-row svelte-11f9ikf"><dt class="svelte-11f9ikf"><kbd class="svelte-11f9ikf"> </kbd></dt> <dd class="svelte-11f9ikf"> </dd></div>'), jv = ne('<section class="help-section svelte-11f9ikf"><h3 class="svelte-11f9ikf"> </h3> <dl class="help-list svelte-11f9ikf"></dl></section>'), Gv = ne('<div class="help-backdrop svelte-11f9ikf" role="presentation"></div> <div class="help-modal svelte-11f9ikf" role="dialog" aria-labelledby="help-title" aria-modal="true"><header class="help-header svelte-11f9ikf"><h2 id="help-title" class="svelte-11f9ikf">Keyboard shortcuts</h2> <button type="button" class="help-close svelte-11f9ikf" aria-label="Close help">\xD7</button></header> <div class="help-body svelte-11f9ikf"></div> <section class="help-section help-more svelte-11f9ikf"><h3 class="svelte-11f9ikf">Read more</h3> <ul class="svelte-11f9ikf"><li><a href="/guide.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Playing Micropolis</a>: this screen, its panels and keys</li> <li><a href="/manual/tutorial.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Tutorial</a>: build a city step by step</li> <li><a href="/manual/reference.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Reference</a>: every tool, window and menu</li> <li><a href="/manual/inside.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Inside the simulator</a>: how the city works</li> <li><a href="/manual/index.html" target="_blank" rel="noopener" class="svelte-11f9ikf">The whole manual</a></li> <li><a href="/about.html" target="_blank" rel="noopener" class="svelte-11f9ikf">About Micropolis</a></li></ul></section> <p class="help-footer svelte-11f9ikf">Micropolis in WebAssembly \u2014 classic SimCity lineage, ported by Don Hopkins. <a href="https://github.com/SimHacker/MicropolisCore" target="_blank" rel="noopener noreferrer" class="svelte-11f9ikf">GitHub</a></p></div>', 1);
  function Xv(n, e) {
    St(e, true);
    const t = se(() => no.open);
    function r() {
      no.open = false;
    }
    const i = qu;
    function o(f) {
      return f.key === "?" || f.key === "/" && f.shiftKey;
    }
    Pr(() => {
      const f = (w) => {
        if (o(w)) {
          w.preventDefault(), w.stopImmediatePropagation(), i();
          return;
        }
        if (a(t)) {
          if (w.key === "Escape") {
            w.preventDefault(), w.stopImmediatePropagation(), r();
            return;
          }
          w.stopImmediatePropagation();
        }
      };
      return window.addEventListener("keydown", f, true), () => window.removeEventListener("keydown", f, true);
    });
    var c = In(), d = rt(c);
    {
      var h = (f) => {
        var w = Gv(), b = rt(w), y = I(b, 2), _ = L(y), S = I(L(_), 2);
        P(_);
        var g = I(_, 2);
        st(g, 21, () => Yv, (T) => T.title, (T, M) => {
          var E = jv(), C = L(E), x = L(C, true);
          P(C);
          var R = I(C, 2);
          st(R, 21, () => a(M).rows, (D) => D.keys + D.action, (D, j) => {
            var $ = qv(), te = L($), ue = L(te), Y = L(ue, true);
            P(ue), P(te);
            var G = I(te, 2), Z = L(G, true);
            P(G), P($), oe(() => {
              ie(Y, a(j).keys), ie(Z, a(j).action);
            }), H(D, $);
          }), P(R), P(E), oe(() => ie(x, a(M).title)), H(T, E);
        }), P(g), Cn(4), P(y), ae("click", b, r), ae("click", S, r), H(f, w);
      };
      Ee(d, (f) => {
        a(t) && f(h);
      });
    }
    H(n, c), kt();
  }
  Qt([
    "click"
  ]);
  const fn = "center", Rn = (n) => (n % 360 + 360) % 360, yl = (n, e) => Rn(Math.atan2(n, -e) * 180 / Math.PI), ju = (n) => {
    const e = n * Math.PI / 180;
    return {
      x: Math.sin(e),
      y: -Math.cos(e)
    };
  }, Dr = (n, e) => {
    const t = Math.abs(Rn(n) - Rn(e));
    return t > 180 ? 360 - t : t;
  }, Wa = 1e-9, Gu = (n, e) => n.subtend >= 360 || Dr(e, n.direction) <= n.subtend / 2 + Wa, Xu = (n, e) => e.inner ?? n.center.radius, Kv = (n, e, t) => t >= Xu(n, e) && (e.outer == null || t < e.outer);
  function Jv(n, e, t) {
    const r = Math.hypot(e, t);
    if (r < n.center.radius) return n.center.target ? fn : null;
    const i = yl(e, t);
    let o = null;
    for (const c of n.slices) c.enabled === false || !Kv(n, c, r) || !Gu(c, i) || (!o || Dr(i, c.direction) < Dr(i, o.direction) - Wa || Math.abs(Dr(i, c.direction) - Dr(i, o.direction)) <= Wa && (c.ring ?? 0) < (o.ring ?? 0)) && (o = c);
    return (o == null ? void 0 : o.id) ?? null;
  }
  function za(n, e, t) {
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
    for (const c of r) (c.ring ?? 0) !== i || !Gu(c, e) || (!o || Dr(e, c.direction) < Dr(e, o.direction)) && (o = c);
    return (o == null ? void 0 : o.id) ?? null;
  }
  function Cc(n, e, t) {
    const r = Xu(n, e), i = e.outer ?? t, o = (b) => +b.toFixed(3);
    if (e.subtend >= 360) {
      const b = (y) => `M ${o(y)} 0 A ${o(y)} ${o(y)} 0 1 1 ${o(-y)} 0 A ${o(y)} ${o(y)} 0 1 1 ${o(y)} 0 Z`;
      return r > 0 ? `${b(i)} ${b(r)}` : b(i);
    }
    const c = e.direction - e.subtend / 2, d = e.direction + e.subtend / 2, h = (b, y) => {
      const _ = ju(b);
      return `${o(_.x * y)} ${o(_.y * y)}`;
    }, f = e.subtend > 180 ? 1 : 0, w = r > 0 ? `L ${h(d, r)} A ${o(r)} ${o(r)} 0 ${f} 0 ${h(c, r)}` : "L 0 0";
    return `M ${h(c, i)} A ${o(i)} ${o(i)} 0 ${f} 1 ${h(d, i)} ${w} Z`;
  }
  function Ku(n) {
    const { count: e, first: t = 0, clockwise: r = true, gap: i = 0, inner: o, outer: c, ring: d } = n;
    if (!(e >= 1)) return [];
    const h = 360 / e, f = n.prefix ?? (d ? `r${d}s` : "s");
    return Array.from({
      length: e
    }, (w, b) => {
      var _a3;
      const y = {
        id: ((_a3 = n.ids) == null ? void 0 : _a3[b]) ?? `${f}${b}`,
        direction: Rn(t + (r ? 1 : -1) * b * h),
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
      const d = t[(c + r - 1) % r].direction, h = t[(c + 1) % r].direction, f = r === 1 ? 180 : Rn(o.direction - d) / 2, w = r === 1 ? 180 : Rn(h - o.direction) / 2, b = {
        id: o.id,
        direction: Rn(o.direction + (w - f) / 2),
        subtend: Math.max(0, f + w - i)
      };
      return e.inner !== void 0 && (b.inner = e.inner), e.outer !== void 0 && (b.outer = e.outer), e.ring !== void 0 && (b.ring = e.ring), b;
    });
  }
  const ia = 10;
  function Qv(n, e, t = false, r = {}) {
    const i = Rn(n), o = ju(i), c = i <= ia || i >= 360 - ia, d = Math.abs(i - 180) <= ia;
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
    const f = i < 180, w = Math.abs(i - 90) <= 22.5 || Math.abs(i - 270) <= 22.5, b = i < 90 || i > 270, y = r.justify === "away" ? w ? "middle" : b ? "bottom" : "top" : "first", _ = r.flow === "away" ? f ? "right" : "left" : y === "bottom" ? "up" : "down";
    return {
      ...h,
      anchor: f ? "start" : "end",
      baseline: "middle",
      justify: y,
      flow: _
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
    ].map((S) => ({
      ...S,
      direction: Rn(S.direction)
    })).sort((S, g) => S.direction - g.direction), i = r.map((S, g) => {
      const T = r[(g + 1) % r.length], M = r.length === 1 ? 360 : Rn(T.direction - S.direction) || 360;
      return {
        from: S.direction,
        size: M,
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
      direction: Rn(S.from + S.size * g / (S.count + 1)),
      pinned: false
    });
    d.sort((S, g) => S.direction - g.direction);
    const f = d.length;
    if (f === 1) return Zv(d, t);
    const w = (S) => Rn(d[(S + 1) % f].direction - d[S].direction) || 360, b = d.map((S, g) => w(g) / 2), y = d.map((S, g) => w((g + f - 1) % f) / 2);
    d.forEach((S, g) => {
      if (!S.pinned) return;
      const T = Math.min(y[g], b[g]);
      y[g] = b[g] = T, b[(g + f - 1) % f] = w((g + f - 1) % f) - T, y[(g + 1) % f] = w(g) - T;
    });
    const _ = t.gap ?? 0;
    return d.map((S, g) => {
      const T = S.direction - y[g], M = S.direction + b[g], E = {
        id: S.id,
        direction: Rn((T + M) / 2),
        subtend: Math.max(0, M - T - _)
      };
      return t.inner !== void 0 && (E.inner = t.inner), t.outer !== void 0 && (E.outer = t.outer), t.ring !== void 0 && (E.ring = t.ring), E;
    });
  }
  const ty = 12;
  function zi(n, e = []) {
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
  const Rc = (n) => !!n && n.kind !== "linear";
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
  const Hi = "back";
  function ny(n, e, t = "Back") {
    if (n.keepShape) return n;
    const r = n.shape.slices.map((d) => n.items[d.id]).filter((d) => !!d), i = r.map((d, h) => `i${h}`), o = ey([
      {
        id: Hi,
        direction: e + 180
      }
    ], i), c = {
      [Hi]: {
        label: t,
        action: Hi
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
      const i = (((_b2 = this.pie.shape.slices.find((w) => w.id === e.split(".")[0])) == null ? void 0 : _b2.direction) ?? 0) * Math.PI / 180, o = (w, b) => w * Math.sin(i) - b * Math.cos(i), c = t.most ?? 1 / 0, [d, h] = [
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
      this.current = Ha(this.pie.shape, e) ?? this.current, this.current !== r && (this.nudged = 0), this.visible = true, this.clock(t);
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
      if (this.pie.linear) return za(this.targets, this.x, this.y);
      const e = this.pie.shape, t = () => Math.hypot(this.sx, this.sy) >= this.policy.minMotion ? Ha(e, yl(this.sx, this.sy)) : this.current;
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
      return za(this.targets, this.x, this.y) ?? Jv(this.pie.shape, this.x, this.y);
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
  var sy = ne('<span class="state svelte-aa7qmt" aria-hidden="true"> </span>'), oy = ne('<span class="mark svelte-aa7qmt" aria-hidden="true"> </span>'), ay = ne('<span tabindex="-1"><!> <!></span>'), ly = Zn('<circle class="shadow svelte-aa7qmt"></circle>'), cy = Zn("<path></path>"), uy = Zn('<path class="lit svelte-aa7qmt"></path>'), dy = Zn('<line class="edge svelte-aa7qmt"></line>'), fy = Zn("<line></line>"), hy = Zn('<line class="notch passed svelte-aa7qmt"></line>'), py = Zn('<circle r="5" class="virtual svelte-aa7qmt"></circle><circle r="1.5" class="virtual-dot svelte-aa7qmt"></circle>', 1), my = ne("<div><!> <!></div>"), gy = ne('<span class="title svelte-aa7qmt"> </span>'), vy = ne("<span> </span>"), yy = ne('<div role="menu"><svg width="2" height="2" viewBox="-1 -1 2 2" overflow="visible" aria-hidden="true" class="svelte-aa7qmt"><defs><radialGradient gradientUnits="userSpaceOnUse" cx="0" cy="0"><stop offset="0"></stop><stop></stop><stop offset="1" stop-opacity="0"></stop></radialGradient></defs><!><!><!><!><!><!><circle></circle><!></svg> <!> <!> <!> <span class="spoken svelte-aa7qmt" aria-live="assertive"> </span> <span class="spoken svelte-aa7qmt" aria-live="polite"> </span></div>');
  function wl(n, e) {
    St(e, true);
    const t = (B, X = Uo, Ae = Uo, De = Uo) => {
      const je = se(() => X().radio ? "menuitemradio" : X().checked !== void 0 ? "menuitemcheckbox" : "menuitem");
      var Ie = ay(), vt = L(Ie);
      {
        var ft = (jt) => {
          var nn = sy(), Ht = L(nn, true);
          P(nn), oe(() => ie(Ht, X().radio ? X().checked ? "\u25C9" : "\u25CB" : X().checked ? "\u2611" : "\u2610")), H(jt, nn);
        };
        Ee(vt, (jt) => {
          a(je) !== "menuitem" && jt(ft);
        });
      }
      var Dt = I(vt, 1, true), un = I(Dt);
      {
        var Sn = (jt) => {
          var nn = oy(), Ht = L(nn, true);
          P(nn), oe((m) => ie(Ht, m), [
            () => T(X())
          ]), H(jt, nn);
        }, Fn = se(() => T(X()));
        Ee(un, (jt) => {
          a(Fn) && jt(Sn);
        });
      }
      P(Ie), oe((jt, nn) => {
        lt(Ie, 1, Rr([
          "label",
          {
            entry: De(),
            current: a(R) === Ae(),
            off: X().disabled,
            readout: X().readout,
            info: X().info || X().readout,
            wrap: X().wrap
          }
        ]), "svelte-aa7qmt"), he(Ie, "role", a(je)), he(Ie, "aria-checked", a(je) === "menuitem" ? void 0 : !!X().checked), Ot(Ie, jt), he(Ie, "aria-disabled", X().disabled || void 0), he(Ie, "aria-haspopup", X().submenu ? "menu" : void 0), he(Ie, "aria-roledescription", X().info || X().readout ? "information" : void 0), he(Ie, "title", X().about), he(Ie, "data-target", Ae()), ie(Dt, nn);
      }, [
        () => Lc(X().colors),
        () => mn(X(), Ae())
      ]), ae("click", Ie, () => Wn(Ae())), H(B, Ie);
    }, r = {
      pie: "\u{1F967}",
      menu: "\u2630",
      command: ""
    };
    let i = bt(e, "pressed", 3, true), o = bt(e, "pinned", 3, false), c = bt(e, "policy", 19, () => ({})), d = bt(e, "shadow", 19, () => ({})), h = bt(e, "lock", 3, false), f = bt(e, "backSlice", 3, false), w = bt(e, "title", 3, true), b = bt(e, "describe", 3, true), y = bt(e, "edgeSlide", 3, false), _ = bt(e, "marks", 3, r), S = bt(e, "layout", 19, () => ({})), g = null;
    const T = (B) => {
      if (!_()) return "";
      const X = {
        ...r,
        ..._()
      };
      return B.submenu ? Rc(B.submenu) ? X.pie : X.menu : B.info || B.readout || B.disabled ? "" : X.command;
    };
    let M = K(Ft([]));
    const E = se(() => a(M).length ? a(M)[a(M).length - 1].pie : e.pie), C = se(() => a(M).length ? a(M)[a(M).length - 1].at : e.at);
    let x = {
      x: 0,
      y: 0
    }, R = K(null), D = K(false), j = K(0), $ = K(0), te = 0, ue = K(void 0);
    const Y = se(() => {
      var _a3;
      return ((_a3 = a(E).labels) == null ? void 0 : _a3.radius) ?? 60;
    }), G = se(() => e.radius ?? a(Y) + 44), Z = se(() => a(E).shape.center.radius), pe = se(() => e.edge ?? a(Z) + Math.max(12, (a(Y) - a(Z)) * 0.55)), me = se(() => d().radius ?? a(Y) + 64), Me = se(() => a(me) + 96), _e = se(() => d().opacity ?? 0.78), Oe = se(() => a(E).linear ? 4 : 10), be = se(() => !!a(E).linear), Le = 96;
    let Q = K(Ft({
      top: -(a(Y) + 24),
      bottom: a(Y) + 24
    }));
    const W = (B, X) => {
      const Ae = B * Math.PI / 180;
      return {
        x: +(Math.sin(Ae) * X).toFixed(3),
        y: +(-Math.cos(Ae) * X).toFixed(3)
      };
    }, z = se(() => a(E).shape.slices.length < 2 ? [] : a(E).shape.slices.map((B) => B.direction - B.subtend / 2)), le = se(() => a(R) && a(R) !== fn ? a(E).shape.slices.find((B) => (B.id === a(R) || a(R).startsWith(`${B.id}.`)) && !!a(E).items[B.id]) : void 0), ye = `pie-shadow-${Math.random().toString(36).slice(2, 9)}`, Re = {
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
    let Ne = null;
    function we(B, X) {
      Ne && Ne.item !== B && We(), !(!(B == null ? void 0 : B.preview) || B.disabled || (Ne == null ? void 0 : Ne.n) === X) && (Ne = {
        item: B,
        n: X
      }, B.preview(X));
    }
    function We() {
      var _a3, _b2;
      const B = Ne;
      Ne = null, (_b2 = B == null ? void 0 : (_a3 = B.item).preview) == null ? void 0 : _b2.call(_a3, null);
    }
    function Je() {
      var _a3;
      if (g) {
        if (O(j, g.pulled, true), g.open) {
          const B = g.current && g.current !== fn ? Pn(a(E), g.current) : void 0;
          (B == null ? void 0 : B.pull) && O($, g.pullFrom(g.current), true), we(B, a(j));
        }
        g.current !== a(R) && (O(R, g.current, true), (_a3 = e.onhighlight) == null ? void 0 : _a3.call(e, a(R), a(R) ? Pn(a(E), a(R)) : void 0)), O(D, o() || g.visible, true);
      }
    }
    function ct(B, X = false) {
      var _a3, _b2;
      if (Je(), !!B) {
        if ("read" in B) {
          Se(B.read);
          return;
        }
        if ("cancelled" in B && !X && a(M).length && (B = {
          chosen: Hi
        }), "chosen" in B) {
          const Ae = B.chosen, De = Ae === fn ? void 0 : Pn(a(E), Ae);
          if ((De == null ? void 0 : De.preview) && ((Ne == null ? void 0 : Ne.item) !== De && we(De, 1), Ne = null), Ae === Hi && a(M).length) {
            O(M, a(M).slice(0, -1).map((je, Ie, vt) => Ie === vt.length - 1 ? {
              ...je,
              at: {
                ...x
              }
            } : je), true), a(M).length || O(gt, {
              ...x
            }, true), Xe(false);
            return;
          }
          if (De && Rc(De.submenu)) {
            const je = a(E).shape.slices.find((Ie) => Ie.id === Ae.split(".")[0]);
            O(M, [
              ...a(M),
              {
                pie: f() ? ny(De.submenu, (je == null ? void 0 : je.direction) ?? 0) : De.submenu,
                at: {
                  ...x
                }
              }
            ], true), Xe(false);
            return;
          }
          at(), O(M, [], true), ut(), (_a3 = e.onchoose) == null ? void 0 : _a3.call(e, Ae, De);
          return;
        }
        at(), O(M, [], true), ut(), (_b2 = e.oncancel) == null ? void 0 : _b2.call(e);
      }
    }
    let gt = K(null);
    const Ge = se(() => a(gt) ?? e.at);
    let ze = K(Ft({
      x: 0,
      y: 0
    }));
    const He = se(() => {
      const B = (a(M).length ? a(C) : a(Ge)) ?? e.at;
      return B ? {
        x: B.x + a(ze).x,
        y: B.y + a(ze).y
      } : null;
    });
    let Et = K(null), re = null, de = false, J = false;
    const Ze = () => typeof document < "u" && !!document.pointerLockElement;
    function ot() {
      var _a3, _b2;
      if (Ze() || typeof document > "u") return;
      const B = document.documentElement;
      try {
        const X = (_a3 = B.requestPointerLock) == null ? void 0 : _a3.call(B);
        J = true, (_b2 = X == null ? void 0 : X.catch) == null ? void 0 : _b2.call(X, () => J = false);
      } catch {
        J = false;
      }
    }
    function ut() {
      J && (J = false, typeof document < "u" && document.pointerLockElement === document.documentElement && document.exitPointerLock());
    }
    function V() {
      const B = a(He);
      g && B && Ze() && O(Et, {
        x: B.x + g.x,
        y: B.y + g.y
      }, true);
    }
    Ct(() => (a(He), $r(V), document.addEventListener("pointerlockchange", V), () => document.removeEventListener("pointerlockchange", V)));
    function fe(B) {
      x = {
        x: B.clientX,
        y: B.clientY
      };
      const X = a(He), Ae = re;
      if (re = {
        x: B.clientX,
        y: B.clientY
      }, !g || !X) return;
      const De = !!document.pointerLockElement;
      if (De ? g.motion(B.movementX, B.movementY, B.timeStamp) : (a(ze).x || a(ze).y) && de && Ae ? g.motion(B.clientX - Ae.x, B.clientY - Ae.y, B.timeStamp) : g.pointer(B.clientX - X.x, B.clientY - X.y, B.timeStamp), O(Et, De || (a(ze).x || a(ze).y) && de ? {
        x: X.x + g.x,
        y: X.y + g.y
      } : null, true), a(Et) && !De) {
        const je = za(g.targets, B.clientX - X.x, B.clientY - X.y);
        je && (g.current = je);
      }
      Je();
    }
    function Te(B) {
      !g || o() || (B.preventDefault(), B.stopPropagation());
    }
    function $e() {
      const B = (De) => {
        De.preventDefault(), De.stopPropagation(), X();
      }, X = () => {
        window.removeEventListener("click", B, true), clearTimeout(Ae);
      };
      window.addEventListener("click", B, true);
      const Ae = setTimeout(X, 400);
    }
    function it(B) {
      !g || o() || (B.preventDefault(), B.stopPropagation(), g.press(B.timeStamp), Je());
    }
    function nt(B) {
      !g || o() || (B.preventDefault(), B.stopPropagation(), de = false, Ze() || O(Et, null), ct(g.release(B.timeStamp)), g || $e());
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
    function qt(B) {
      qe.delete(B.key);
    }
    function $t(B) {
      var _a3, _b2;
      if (!g) return;
      if (B.key === "Escape") {
        B.preventDefault(), ct(g.cancel(), true);
        return;
      }
      if (Rt[B.key] && a(be)) {
        B.preventDefault(), B.stopPropagation(), g.step(B.key === "ArrowDown" || B.key === "ArrowRight" ? 1 : -1, B.timeStamp), Je();
        return;
      }
      if (Rt[B.key]) {
        B.preventDefault(), B.stopPropagation(), qe.add(B.key);
        let De = 0, je = 0;
        for (const Ie of qe) De += Rt[Ie][0], je += Rt[Ie][1];
        (De || je) && g.aim(yl(De, je), B.timeStamp), Je();
        return;
      }
      if (B.key === "Tab") {
        B.preventDefault(), B.stopPropagation(), g.step(B.shiftKey ? -1 : 1, B.timeStamp), Je();
        return;
      }
      if (B.key === "Enter" || B.key === " ") {
        B.preventDefault(), B.stopPropagation(), ct(g.choose(B.timeStamp), true);
        return;
      }
      if ((B.key === "+" || B.key === "=" || B.key === "-") && a(R) && ((_a3 = Pn(a(E), a(R))) == null ? void 0 : _a3.pull)) {
        B.preventDefault(), B.stopPropagation(), g.nudge(B.key === "-" ? -1 : 1), Je();
        return;
      }
      const X = Re[B.code];
      if (X === void 0) return;
      B.preventDefault();
      const Ae = X === "center" ? a(E).shape.center.target ? fn : null : Ha(a(E).shape, X);
      Ae && (Ae === fn || a(E).items[Ae] && !((_b2 = a(E).items[Ae]) == null ? void 0 : _b2.disabled)) && ct({
        chosen: Ae
      });
    }
    function Vt() {
      g && (g.tick(performance.now()), Je(), a(D) || (te = requestAnimationFrame(Vt)));
    }
    function Xe(B = i()) {
      if (at(), !e.at) return;
      O(ze, {
        x: 0,
        y: 0
      }, true), O(Et, null), re = a(M).length || a(gt) ? {
        ...x
      } : {
        ...e.at
      }, g = new iy(a(E), c());
      const X = performance.now();
      de = B && !o(), de && !a(M).length && !a(gt) && ({
        ...e.at
      }, h() && ot()), B && !o() ? g.press(X) : g.openClicked(X), Je(), V(), window.addEventListener("pointermove", fe, true), window.addEventListener("pointerdown", it, true), window.addEventListener("pointerup", nt, true), window.addEventListener("keydown", $t, true), window.addEventListener("keyup", qt, true);
      for (const Ae of [
        "mousedown",
        "mouseup",
        "click",
        "auxclick",
        "contextmenu"
      ]) window.addEventListener(Ae, Te, true);
      a(D) || (te = requestAnimationFrame(Vt));
    }
    function at() {
      if (We(), g = null, O(R, null), O(j, 0), O(D, false), !(typeof window > "u")) {
        cancelAnimationFrame(te), window.removeEventListener("pointermove", fe, true), window.removeEventListener("pointerdown", it, true), window.removeEventListener("pointerup", nt, true), window.removeEventListener("keydown", $t, true), window.removeEventListener("keyup", qt, true);
        for (const B of [
          "mousedown",
          "mouseup",
          "click",
          "auxclick",
          "contextmenu"
        ]) window.removeEventListener(B, Te, true);
        qe.clear();
      }
    }
    Ct(() => (e.at, e.pie, o(), $r(() => {
      O(M, [], true), O(gt, null), Xe();
    }), () => $r(at))), sl(() => {
      at(), ut();
    }), Ct(() => {
      if (!a(D) || !a(ue) || !e.at) return;
      const B = a(ue), X = a(He) ?? e.at, Ae = requestAnimationFrame(() => {
        var _a3;
        if (!g) return;
        const De = [
          ...B.querySelectorAll(".group")
        ].map((je) => je.getBoundingClientRect());
        if (De.length) {
          const je = a(be) ? -1 / 0 : a(pe), Ie = Math.round(Math.min(-je, ...De.map((ft) => ft.top - X.y))), vt = Math.round(Math.max(je, ...De.map((ft) => ft.bottom - X.y)));
          (Ie !== a(Q).top || vt !== a(Q).bottom) && O(Q, {
            top: Ie,
            bottom: vt
          }, true);
        }
        if (De.length && !a(ze).x && !a(ze).y && !Ln && typeof innerWidth == "number") {
          const Ie = (_a3 = B.querySelector(".title")) == null ? void 0 : _a3.getBoundingClientRect(), ft = b() && (!!a(E).note || Object.values(a(E).items).some((Ht) => Ht == null ? void 0 : Ht.about)) ? [
            ...De,
            {
              left: X.x,
              right: X.x,
              top: X.y + a(Q).bottom + a(Oe),
              bottom: X.y + a(Q).bottom + a(Oe) + Le
            }
          ] : [
            ...De
          ];
          Ie && ft.push({
            left: X.x - Ie.width / 2,
            right: X.x + Ie.width / 2,
            top: X.y + a(Q).top - a(Oe) - Ie.height,
            bottom: X.y + a(Q).top - a(Oe)
          });
          const Dt = Math.min(...ft.map((Ht) => Ht.left)), un = Math.max(...ft.map((Ht) => Ht.right)), Sn = Math.min(...ft.map((Ht) => Ht.top)), Fn = Math.max(...ft.map((Ht) => Ht.bottom)), jt = Dt < 4 ? 4 - Dt : un > innerWidth - 4 ? innerWidth - 4 - un : 0, nn = Sn < 4 ? 4 - Sn : Fn > innerHeight - 4 ? innerHeight - 4 - Fn : 0;
          if (jt || nn) {
            const Ht = {
              x: Math.round(jt),
              y: Math.round(nn)
            };
            y() ? pn(Ht) : O(ze, Ht, true);
            return;
          }
        }
        g.targets = [
          ...B.querySelectorAll("[data-target]")
        ].map((je) => {
          const Ie = je.getBoundingClientRect();
          return {
            id: je.dataset.target ?? "",
            x: Ie.left - X.x,
            y: Ie.top - X.y,
            w: Ie.width,
            h: Ie.height
          };
        });
      });
      return () => cancelAnimationFrame(Ae);
    });
    let Ln = false;
    function pn(B) {
      Ln = true;
      const X = performance.now(), Ae = 180, De = (je) => {
        const Ie = Math.min(1, (je - X) / Ae), vt = 1 - (1 - Ie) ** 3;
        O(ze, {
          x: Math.round(B.x * vt),
          y: Math.round(B.y * vt)
        }, true);
        const ft = a(He);
        g && ft && (de || Ze()) && O(Et, {
          x: ft.x + g.x,
          y: ft.y + g.y
        }, true), Ie < 1 && g ? requestAnimationFrame(De) : Ln = false;
      };
      requestAnimationFrame(De);
    }
    const mn = (B, X) => {
      var _a3;
      return ((_a3 = B == null ? void 0 : B.pull) == null ? void 0 : _a3.text) && a(R) === X && a(j) ? B.pull.text(a(j)) : B == null ? void 0 : B.label;
    }, Ke = se(() => {
      const B = a(R) && a(R) !== fn ? Pn(a(E), a(R)) : void 0, X = (B == null ? void 0 : B.pull) && a(E).shape.slices.find((je) => {
        var _a3;
        return je.id === ((_a3 = a(R)) == null ? void 0 : _a3.split(".")[0]);
      });
      if (!(B == null ? void 0 : B.pull) || !X) return [];
      const { step: Ae, most: De = 1 / 0 } = B.pull;
      return Array.from({
        length: Math.max(0, Math.min(De, Math.floor(a(j)) + Math.ceil(120 / Ae), 400) - 1)
      }, (je, Ie) => {
        const vt = W(X.direction, a($) + (Ie + 1) * Ae), [ft, Dt] = [
          W(X.direction + 90, 1).x,
          W(X.direction + 90, 1).y
        ], un = (Ie + 2) % 10 && Ae < 10 ? 4 : 9;
        return {
          x1: vt.x - ft * un,
          y1: vt.y - Dt * un,
          x2: vt.x + ft * un,
          y2: vt.y + Dt * un,
          passed: Ie + 2 <= a(j)
        };
      });
    }), cn = se(() => {
      var _a3;
      const B = a(R) && a(R) !== fn ? Pn(a(E), a(R)) : void 0, X = ((_a3 = B == null ? void 0 : B.pull) == null ? void 0 : _a3.smooth) && a(E).shape.slices.find((Ae) => {
        var _a4;
        return Ae.id === ((_a4 = a(R)) == null ? void 0 : _a4.split(".")[0]);
      });
      return !(B == null ? void 0 : B.pull) || !X ? null : {
        a: W(X.direction, a(Z)),
        b: W(X.direction, a(j) <= 1 ? a(Z) + (a($) - a(Z)) * a(j) : a($) + (a(j) - 1) * B.pull.step)
      };
    });
    let gn = K(null), en = K(0);
    Ct(() => {
      a(vn), a(He), a(ze);
      const B = a(gn);
      if (!B || typeof innerWidth != "number") return;
      const X = requestAnimationFrame(() => {
        const Ae = B.getBoundingClientRect(), De = 4, je = Ae.left - a(en), Ie = Ae.right - a(en);
        O(en, je < De ? De - je : Ie > innerWidth - De ? innerWidth - De - Ie : 0, true);
      });
      return () => cancelAnimationFrame(X);
    });
    const bn = se(() => {
      var _a3;
      return a(R) && a(R) !== fn ? ((_a3 = Pn(a(E), a(R))) == null ? void 0 : _a3.about) ?? "" : "";
    }), vn = se(() => a(bn) || (a(R) ? "" : a(E).note ?? ""));
    function Wn(B) {
      var _a3;
      const X = Pn(a(E), B);
      !o() || !X || X.disabled || ((X.info || X.readout) && !X.submenu ? Se(B) : (_a3 = e.onchoose) == null ? void 0 : _a3.call(e, B, X));
    }
    function nr(B) {
      const X = {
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
      }[B.anchor], Ae = {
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
      }[B.justify], je = B.flow === "up" || B.flow === "down" ? {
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
        translate: `${X[0]} ${Ae[0]}`,
        origin: `${X[1]} ${Ae[1]}`,
        align: je
      };
    }
    const pr = (B) => (B ?? "").replace(/\s*\n\s*/g, " "), _n = (B) => B ? B.submenu ? ", submenu" : B.info || B.readout ? ", information" : B.disabled ? ", unavailable" : B.radio || B.checked !== void 0 ? B.checked ? ", checked" : ", not checked" : "" : "";
    let dt = K("");
    function Se(B) {
      var _a3;
      const X = Pn(a(E), B), Ae = [
        pr(X == null ? void 0 : X.label),
        X == null ? void 0 : X.about
      ].filter(Boolean).join(". ");
      O(dt, a(dt) === Ae ? `${Ae} ` : Ae, true), (_a3 = e.onread) == null ? void 0 : _a3.call(e, B, X);
    }
    var Wt = In(), sn = rt(Wt);
    {
      var tn = (B) => {
        const X = se(() => a(He) ?? e.at);
        var Ae = yy();
        let De;
        var je = L(Ae), Ie = L(je), vt = L(Ie), ft = L(vt);
        Ot(ft, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var Dt = I(ft);
        Ot(Dt, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var un = I(Dt);
        Ot(un, "", {}, {
          "stop-color": "var(--pie-shadow)"
        }), P(vt), P(Ie);
        var Sn = I(Ie);
        {
          var Fn = (Ue) => {
            var Pe = ly();
            oe(() => {
              he(Pe, "r", a(Me)), he(Pe, "fill", `url(#${ye})`);
            }), H(Ue, Pe);
          };
          Ee(Sn, (Ue) => {
            a(be) || Ue(Fn);
          });
        }
        var jt = I(Sn);
        {
          var nn = (Ue) => {
            var Pe = In(), Ve = rt(Pe);
            st(Ve, 17, () => a(E).shape.slices, (It) => It.id, (It, on) => {
              const Cr = se(() => a(E).items[a(on).id]);
              var zn = cy();
              oe((Hn) => {
                var _a3;
                he(zn, "d", Hn), he(zn, "data-slot", a(on).id), lt(zn, 0, Rr([
                  "hit",
                  {
                    off: !a(Cr) || a(on).enabled === false || ((_a3 = a(Cr)) == null ? void 0 : _a3.disabled)
                  }
                ]), "svelte-aa7qmt");
              }, [
                () => Cc(a(E).shape, a(on), a(G))
              ]), ae("click", zn, () => Wn(a(on).id)), H(It, zn);
            }), H(Ue, Pe);
          };
          Ee(jt, (Ue) => {
            o() && !a(be) && Ue(nn);
          });
        }
        var Ht = I(jt);
        {
          var m = (Ue) => {
            var Pe = uy();
            oe((Ve) => he(Pe, "d", Ve), [
              () => Cc(a(E).shape, a(le), a(pe))
            ]), H(Ue, Pe);
          };
          Ee(Ht, (Ue) => {
            a(le) && !a(be) && Ue(m);
          });
        }
        var Gt = I(Ht);
        st(Gt, 17, () => a(be) ? [] : a(z), Os, (Ue, Pe) => {
          const Ve = se(() => W(a(Pe), a(Z))), It = se(() => W(a(Pe), a(pe)));
          var on = dy();
          oe(() => {
            he(on, "x1", a(Ve).x), he(on, "y1", a(Ve).y), he(on, "x2", a(It).x), he(on, "y2", a(It).y);
          }), H(Ue, on);
        });
        var Mr = I(Gt);
        st(Mr, 17, () => a(Ke), Os, (Ue, Pe) => {
          var Ve = fy();
          oe(() => {
            he(Ve, "x1", a(Pe).x1), he(Ve, "y1", a(Pe).y1), he(Ve, "x2", a(Pe).x2), he(Ve, "y2", a(Pe).y2), lt(Ve, 0, Rr([
              "notch",
              {
                passed: a(Pe).passed
              }
            ]), "svelte-aa7qmt");
          }), H(Ue, Ve);
        });
        var jr = I(Mr);
        {
          var Tn = (Ue) => {
            var Pe = hy();
            oe(() => {
              he(Pe, "x1", a(cn).a.x), he(Pe, "y1", a(cn).a.y), he(Pe, "x2", a(cn).b.x), he(Pe, "y2", a(cn).b.y);
            }), H(Ue, Pe);
          };
          Ee(jr, (Ue) => {
            a(cn) && Ue(Tn);
          });
        }
        var mr = I(jr), N = I(mr);
        {
          var ce = (Ue) => {
            var Pe = py(), Ve = rt(Pe), It = I(Ve);
            oe(() => {
              he(Ve, "cx", a(Et).x - a(X).x), he(Ve, "cy", a(Et).y - a(X).y), he(It, "cx", a(Et).x - a(X).x), he(It, "cy", a(Et).y - a(X).y);
            }), H(Ue, Pe);
          };
          Ee(N, (Ue) => {
            a(Et) && Ue(ce);
          });
        }
        P(je);
        var Fe = I(je, 2);
        st(Fe, 17, () => a(E).shape.slices, (Ue) => Ue.id, (Ue, Pe) => {
          const Ve = se(() => a(E).items[a(Pe).id]);
          var It = In(), on = rt(It);
          {
            var Cr = (zn) => {
              const Hn = se(() => {
                var _a3;
                return Qv(a(Pe).direction, a(Y), (_a3 = a(E).labels) == null ? void 0 : _a3.rotate, {
                  ...S(),
                  ...a(E).labels,
                  ...a(Ve).layout
                });
              }), Gr = se(() => nr(a(Hn)));
              var gr = my();
              let us;
              var ds = L(gr);
              {
                var To = (er) => {
                  t(er, () => a(Ve), () => a(Pe).id, () => false);
                };
                Ee(ds, (er) => {
                  a(Ve).label && er(To);
                });
              }
              var Eo = I(ds, 2);
              st(Eo, 17, () => a(Ve).list ?? [], Os, (er, Xr, fs) => {
                t(er, () => a(Xr), () => `${a(Pe).id}.${fs}`, () => true);
              }), P(gr), oe(() => {
                lt(gr, 1, Rr([
                  "group",
                  `flow-${a(Hn).flow}`
                ]), "svelte-aa7qmt"), us = Ot(gr, "", us, {
                  left: `${a(Hn).x ?? ""}px`,
                  top: `${a(Hn).y ?? ""}px`,
                  translate: a(Gr).translate,
                  "transform-origin": a(Gr).origin,
                  "align-items": a(be) ? "stretch" : a(Gr).align,
                  transform: a(Hn).rotate ? `rotate(${a(Hn).rotate}deg)` : void 0
                });
              }), H(zn, gr);
            };
            Ee(on, (zn) => {
              var _a3;
              a(Ve) && (a(Ve).label || ((_a3 = a(Ve).list) == null ? void 0 : _a3.length)) && zn(Cr);
            });
          }
          H(Ue, It);
        });
        var Qe = I(Fe, 2);
        {
          var yt = (Ue) => {
            var Pe = gy();
            let Ve;
            var It = L(Pe, true);
            P(Pe), oe(() => {
              Ve = Ot(Pe, "", Ve, {
                "--t": `${a(Q).top - a(Oe)}px`
              }), ie(It, a(E).label);
            }), H(Ue, Pe);
          };
          Ee(Qe, (Ue) => {
            w() && a(E).label && Ue(yt);
          });
        }
        var Ce = I(Qe, 2);
        {
          var yn = (Ue) => {
            var Pe = vy();
            let Ve;
            var It = L(Pe, true);
            P(Pe), hn(Pe, (on) => O(gn, on), () => a(gn)), oe(() => {
              lt(Pe, 1, Rr([
                "about",
                {
                  note: !a(bn)
                }
              ]), "svelte-aa7qmt"), Ve = Ot(Pe, "", Ve, {
                "--d": `${a(Q).bottom + a(Oe)}px`,
                "--dw": "416px",
                "--dh": "96px",
                "--ds": `${a(en) ?? ""}px`
              }), ie(It, a(vn));
            }), H(Ue, Pe);
          };
          Ee(Ce, (Ue) => {
            b() && a(vn) && Ue(yn);
          });
        }
        var et = I(Ce, 2), Yt = L(et, true);
        P(et);
        var ht = I(et, 2), dn = L(ht, true);
        P(ht), P(Ae), hn(Ae, (Ue) => O(ue, Ue), () => a(ue)), oe((Ue, Pe) => {
          lt(Ae, 1, Rr([
            "pie",
            {
              pinned: o(),
              linear: a(be)
            }
          ]), "svelte-aa7qmt"), De = Ot(Ae, Ue, De, {
            left: `${a(X).x ?? ""}px`,
            top: `${a(X).y ?? ""}px`
          }), he(Ae, "aria-label", a(E).label ?? "Pie menu"), he(vt, "id", ye), he(vt, "r", a(Me)), he(ft, "stop-opacity", a(_e)), he(Dt, "offset", a(me) / a(Me)), he(Dt, "stop-opacity", a(_e)), he(mr, "r", a(be) ? 0 : a(Z)), lt(mr, 0, Rr([
            "center",
            {
              current: a(R) === fn,
              target: a(E).shape.center.target
            }
          ]), "svelte-aa7qmt"), ie(Yt, Pe), ie(dn, a(dt));
        }, [
          () => Lc({
            ...e.colors,
            ...a(E).colors
          }),
          () => a(R) === fn ? "Centre" : a(R) ? `${pr(mn(Pn(a(E), a(R)), a(R)))}${_n(Pn(a(E), a(R)))}${a(bn) ? `. ${a(bn)}` : ""}` : ""
        ]), H(B, Ae);
      };
      Ee(sn, (B) => {
        e.at && a(D) && B(tn);
      });
    }
    H(n, Wt), kt();
  }
  Qt([
    "click"
  ]);
  var wy = Zn('<rect height="1"></rect>'), by = Zn('<svg class="svg-pointer svelte-psqoir" data-part="pointer" aria-hidden="true" shape-rendering="crispEdges"></svg>');
  function _y(n, e) {
    St(e, true);
    let t = bt(e, "hotX", 3, 0), r = bt(e, "hotY", 3, 0), i = bt(e, "at", 19, () => ({
      x: 0,
      y: 0
    })), o = bt(e, "scale", 3, 1), c = bt(e, "dark", 3, "#000"), d = bt(e, "light", 3, "#fff"), h = K(Ft(i().x)), f = K(Ft(i().y));
    const w = se(() => {
      const g = [];
      return e.rows.forEach((T, M) => {
        let E = 0;
        for (; E < T.length; ) {
          const C = T[E];
          if (C !== "X" && C !== ".") {
            E++;
            continue;
          }
          let x = E;
          for (; x < T.length && T[x] === C; ) x++;
          g.push({
            x: E,
            y: M,
            w: x - E,
            dark: C === "X"
          }), E = x;
        }
      }), g;
    }), b = se(() => Math.max(...e.rows.map((g) => g.length)));
    function y(g) {
      O(h, g.clientX, true), O(f, g.clientY, true);
    }
    var _ = by();
    Kn("pointermove", vi, y), Kn("pointerdown", vi, y);
    let S;
    st(_, 21, () => a(w), Os, (g, T) => {
      var M = wy();
      oe(() => {
        he(M, "x", a(T).x), he(M, "y", a(T).y), he(M, "width", a(T).w), he(M, "fill", a(T).dark ? c() : d());
      }), H(g, M);
    }), P(_), oe(() => {
      he(_, "width", a(b) * o()), he(_, "height", e.rows.length * o()), he(_, "viewBox", `0 0 ${a(b) ?? ""} ${e.rows.length ?? ""}`), S = Ot(_, "", S, {
        left: `${a(h) - t() * o()}px`,
        top: `${a(f) - r() * o()}px`
      });
    }), H(n, _), kt();
  }
  function yr(n) {
    const e = ts[n];
    return {
      label: e.label,
      about: e.disabled ? `${e.label}: not yet` : `${e.label}, ${ul(e)}`,
      action: n,
      ...e.disabled ? {
        disabled: true
      } : {}
    };
  }
  const sa = (n) => ((90 - n) % 360 + 360) % 360;
  function Sy() {
    const n = zi({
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
    ].map(yr)), e = zi({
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
    ].map(yr));
    return zi({
      count: 8,
      first: sa(0),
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
  let zr = null, fr = K(false), ns = K(0);
  function rs() {
    var _a3;
    return ((_a3 = q.attachedSimulator) == null ? void 0 : _a3.micropolis) ?? null;
  }
  function Ty() {
    q.budgetRevision, q.totalFunds, q.cityTax;
    const n = rs(), e = (h) => {
      if (!n) return {
        percent: 1,
        requested: 0,
        granted: 0
      };
      const f = n[`${h}Percent`], w = Number(n[`${h}Fund`]);
      return {
        percent: f,
        requested: w,
        granted: Math.floor(w * f)
      };
    }, t = e("road"), r = e("police"), i = e("fire"), o = n ? Number(n.taxFund) : 0, c = n ? Number(n.totalFunds) : 0, d = o - t.granted - r.granted - i.granted;
    return {
      tax: (n == null ? void 0 : n.cityTax) ?? 0,
      road: t,
      police: r,
      fire: i,
      collected: o,
      cashFlow: d,
      previous: c - (a(fr) ? d : 0),
      current: c,
      auto: (n == null ? void 0 : n.autoBudget) ?? true,
      waiting: a(fr)
    };
  }
  function Zu(n) {
    rs() && (q.poke.setCityTax(Math.max(0, Math.min(20, Math.round(n)))), Mt(ns));
  }
  function Qu(n, e) {
    const t = rs();
    t && (t.setFundingPercent(ky[n], Math.max(0, Math.min(1, e))), Mt(ns));
  }
  function Ey(n) {
    rs() && (q.poke.setAutoBudget(n), Mt(ns));
  }
  function Ay() {
    const n = q.attachedSimulator;
    n && zr && !zr.wasPaused && n.setPaused(false), q.syncFromEngine();
  }
  function ed() {
    a(fr) && (O(fr, false), q.clearBudgetModalRequest(), Ay(), zr = null, Mt(ns));
  }
  function Py() {
    if (!(!a(fr) || !zr)) {
      Zu(zr.tax);
      for (const n of Ju) Qu(n, zr.percents[n]);
      ed();
    }
  }
  function My() {
    const n = rs(), e = q.attachedSimulator;
    !n || !e || (a(fr) || (zr = {
      tax: n.cityTax,
      percents: {
        road: n.roadPercent,
        police: n.policePercent,
        fire: n.firePercent
      },
      wasPaused: e.paused
    }), O(fr, true), queueMicrotask(() => {
      a(fr) && (e.setPaused(true), q.syncFromEngine());
    }), Mt(ns));
  }
  function Cy() {
    return q.registerBudgetWait(My), () => q.registerBudgetWait(null);
  }
  function Ry() {
    return a(fr);
  }
  const Iy = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  }), td = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  }), kr = (n) => (n < 0 ? "-$" : "$") + Iy.format(Math.abs(n)), Vi = (n) => td.format(n), Oc = (n) => (n > 0 ? "+" : "") + td.format(n), Ly = [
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
  ], bl = (n, e) => `${Ly[n] ?? ""} ${e}`;
  var Oy = ne('<p class="waiting svelte-16u5g1o" role="status">The year is waiting for its budget.</p>'), Fy = ne('<div class="service indent svelte-16u5g1o"><label class="slider svelte-16u5g1o"><span class="name svelte-16u5g1o"> </span> <input type="range" min="0" max="100" step="1" class="svelte-16u5g1o"/> <span class="num svelte-16u5g1o"> </span></label> <div class="detail svelte-16u5g1o"> </div></div>'), Ny = ne('<button type="button" class="svelte-16u5g1o">Cancel</button>'), Dy = ne('<div data-panel-body="budget"><!> <section class="group"><h3 class="group-title">Taxes</h3> <label class="slider indent svelte-16u5g1o"><span class="name svelte-16u5g1o">Tax rate:</span> <input type="range" min="0" max="20" step="1" class="svelte-16u5g1o"/> <span class="num svelte-16u5g1o"> </span></label></section> <section class="group"><h3 class="group-title">Funding</h3> <!></section> <section class="group"><h3 class="group-title">This year</h3> <dl class="rows"><dt>Taxes collected</dt> <dd> </dd> <dt>Cash flow</dt> <dd> </dd> <dt>Previous funds</dt> <dd> </dd> <dt>Current funds</dt> <dd> </dd></dl></section> <div class="controls svelte-16u5g1o"><label class="check svelte-16u5g1o"><input type="checkbox"/> Auto-budget</label> <label class="check svelte-16u5g1o"><input type="checkbox"/> Pause</label></div> <div class="actions svelte-16u5g1o"><!> <button type="button" class="continue svelte-16u5g1o"> </button></div></div>');
  function Uy(n, e) {
    St(e, true);
    const t = se(Ty), r = se(() => q.simPaused), i = () => void Bt.dispatch("sim.toggle-pause", {
      source: "panel"
    });
    function o() {
      a(t).waiting && ed(), q.simPaused && i();
    }
    var c = Dy(), d = L(c);
    {
      var h = (Q) => {
        var W = Oy();
        H(Q, W);
      };
      Ee(d, (Q) => {
        a(t).waiting && Q(h);
      });
    }
    var f = I(d, 2), w = I(L(f), 2), b = I(L(w), 2);
    rn(b);
    var y = I(b, 2), _ = L(y);
    P(y), P(w), P(f);
    var S = I(f, 2), g = I(L(S), 2);
    st(g, 16, () => Ju, (Q) => Q, (Q, W) => {
      const z = se(() => a(t)[W]);
      var le = Fy(), ye = L(le), Re = L(ye), Ne = L(Re);
      P(Re);
      var we = I(Re, 2);
      rn(we);
      var We = I(we, 2), Je = L(We);
      P(We), P(ye);
      var ct = I(ye, 2), gt = L(ct);
      P(ct), P(le), oe((Ge, ze, He, Et) => {
        ie(Ne, `${xy[W] ?? ""}:`), Hr(we, Ge), ie(Je, `${ze ?? ""}%`), ie(gt, `${He ?? ""} of ${Et ?? ""} requested`);
      }, [
        () => Math.round(a(z).percent * 100),
        () => Math.round(a(z).percent * 100),
        () => kr(a(z).granted),
        () => kr(a(z).requested)
      ]), ae("input", we, (Ge) => Qu(W, Number(Ge.currentTarget.value) / 100)), H(Q, le);
    }), P(S);
    var T = I(S, 2), M = I(L(T), 2), E = I(L(M), 2), C = L(E, true);
    P(E);
    var x = I(E, 4);
    let R;
    var D = L(x, true);
    P(x);
    var j = I(x, 4), $ = L(j, true);
    P(j);
    var te = I(j, 4), ue = L(te, true);
    P(te), P(M), P(T);
    var Y = I(T, 2), G = L(Y), Z = L(G);
    rn(Z), Cn(), P(G);
    var pe = I(G, 2), me = L(pe);
    rn(me), Cn(), P(pe), P(Y);
    var Me = I(Y, 2), _e = L(Me);
    {
      var Oe = (Q) => {
        var W = Ny();
        ae("click", W, function(...z) {
          Py == null ? void 0 : Py.apply(this, z);
        }), H(Q, W);
      };
      Ee(_e, (Q) => {
        a(t).waiting && Q(Oe);
      });
    }
    var be = I(_e, 2), Le = L(be, true);
    P(be), P(Me), P(c), oe((Q, W, z, le) => {
      Hr(b, a(t).tax), ie(_, `${a(t).tax ?? ""}%`), ie(C, Q), R = lt(x, 1, "", null, R, {
        negative: a(t).cashFlow < 0,
        positive: a(t).cashFlow > 0
      }), ie(D, W), ie($, z), ie(ue, le), On(Z, a(t).auto), On(me, a(r)), be.disabled = !a(r) && !a(t).waiting, ie(Le, a(t).waiting ? "Accept and continue" : "Continue");
    }, [
      () => kr(a(t).collected),
      () => kr(a(t).cashFlow),
      () => kr(a(t).previous),
      () => kr(a(t).current)
    ]), ae("input", b, (Q) => Zu(Number(Q.currentTarget.value))), ae("change", Z, (Q) => Ey(Q.currentTarget.checked)), ae("change", me, i), ae("click", be, o), H(n, c), kt();
  }
  Qt([
    "input",
    "change",
    "click"
  ]);
  const fi = "/tmp/micropolis-scratch.cty";
  function nd(n) {
    const e = n.FS;
    if (!e) throw new Error("the engine was built without its file system exported (makefile EXPORTED_RUNTIME_METHODS)");
    try {
      e.mkdir("/tmp");
    } catch {
    }
    return e;
  }
  function Us(n, e) {
    const t = nd(n);
    if (!e.saveFile(fi)) throw new Error("the engine could not save the city");
    const r = t.readFile(fi).slice();
    return t.unlink(fi), r;
  }
  function Va(n, e, t) {
    const r = nd(n);
    r.writeFile(fi, t);
    const i = e.loadCity(fi);
    return r.unlink(fi), i;
  }
  const By = "micropolis", ro = "cities";
  function $y() {
    return new Promise((n, e) => {
      const t = indexedDB.open(By, 1);
      t.onupgradeneeded = () => {
        t.result.objectStoreNames.contains(ro) || t.result.createObjectStore(ro, {
          keyPath: "id"
        });
      }, t.onsuccess = () => n(t.result), t.onerror = () => e(t.error);
    });
  }
  async function mo(n, e) {
    const t = await $y();
    try {
      return await new Promise((r, i) => {
        const o = e(t.transaction(ro, n).objectStore(ro));
        o.onsuccess = () => r(o.result), o.onerror = () => i(o.error);
      });
    } finally {
      t.close();
    }
  }
  async function Wy() {
    return (await mo("readonly", (e) => e.getAll())).map(({ bytes: e, game: t, ...r }) => r).sort((e, t) => t.savedAt - e.savedAt);
  }
  async function zy(n) {
    const e = {
      ...n,
      id: n.id ?? crypto.randomUUID(),
      savedAt: Date.now()
    };
    await mo("readwrite", (o) => o.put(e));
    const { bytes: t, game: r, ...i } = e;
    return i;
  }
  async function oa(n) {
    return mo("readonly", (e) => e.get(n));
  }
  async function Hy(n) {
    await mo("readwrite", (e) => e.delete(n));
  }
  function Es(n, e) {
    const t = URL.createObjectURL(new Blob([
      n
    ], {
      type: "application/octet-stream"
    })), r = document.createElement("a");
    r.href = t, r.download = e, r.click(), setTimeout(() => URL.revokeObjectURL(t), 1e3);
  }
  const Vy = (n) => `${n.trim().replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "city"}.cty`, _l = Symbol.for("yaml.alias"), Ya = Symbol.for("yaml.document"), Ar = Symbol.for("yaml.map"), rd = Symbol.for("yaml.pair"), tr = Symbol.for("yaml.scalar"), ki = Symbol.for("yaml.seq"), $n = Symbol.for("yaml.node.type"), xi = (n) => !!n && typeof n == "object" && n[$n] === _l, is = (n) => !!n && typeof n == "object" && n[$n] === Ya, ss = (n) => !!n && typeof n == "object" && n[$n] === Ar, Zt = (n) => !!n && typeof n == "object" && n[$n] === rd, Nt = (n) => !!n && typeof n == "object" && n[$n] === tr, os = (n) => !!n && typeof n == "object" && n[$n] === ki;
  function Kt(n) {
    if (n && typeof n == "object") switch (n[$n]) {
      case Ar:
      case ki:
        return true;
    }
    return false;
  }
  function Jt(n) {
    if (n && typeof n == "object") switch (n[$n]) {
      case _l:
      case Ar:
      case tr:
      case ki:
        return true;
    }
    return false;
  }
  const id = (n) => (Nt(n) || Kt(n)) && !!n.anchor, Fr = Symbol("break visit"), Yy = Symbol("skip children"), Yi = Symbol("remove node");
  function Ti(n, e) {
    const t = qy(e);
    is(n) ? oi(null, n.contents, t, Object.freeze([
      n
    ])) === Yi && (n.contents = null) : oi(null, n, t, Object.freeze([]));
  }
  Ti.BREAK = Fr;
  Ti.SKIP = Yy;
  Ti.REMOVE = Yi;
  function oi(n, e, t, r) {
    const i = jy(n, e, t, r);
    if (Jt(i) || Zt(i)) return Gy(n, r, i), oi(n, i, t, r);
    if (typeof i != "symbol") {
      if (Kt(e)) {
        r = Object.freeze(r.concat(e));
        for (let o = 0; o < e.items.length; ++o) {
          const c = oi(o, e.items[o], t, r);
          if (typeof c == "number") o = c - 1;
          else {
            if (c === Fr) return Fr;
            c === Yi && (e.items.splice(o, 1), o -= 1);
          }
        }
      } else if (Zt(e)) {
        r = Object.freeze(r.concat(e));
        const o = oi("key", e.key, t, r);
        if (o === Fr) return Fr;
        o === Yi && (e.key = null);
        const c = oi("value", e.value, t, r);
        if (c === Fr) return Fr;
        c === Yi && (e.value = null);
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
    if (ss(e)) return (_a3 = t.Map) == null ? void 0 : _a3.call(t, n, e, r);
    if (os(e)) return (_b2 = t.Seq) == null ? void 0 : _b2.call(t, n, e, r);
    if (Zt(e)) return (_c2 = t.Pair) == null ? void 0 : _c2.call(t, n, e, r);
    if (Nt(e)) return (_d2 = t.Scalar) == null ? void 0 : _d2.call(t, n, e, r);
    if (xi(e)) return (_e = t.Alias) == null ? void 0 : _e.call(t, n, e, r);
  }
  function Gy(n, e, t) {
    const r = e[e.length - 1];
    if (Kt(r)) r.items[n] = t;
    else if (Zt(r)) n === "key" ? r.key = t : r.value = t;
    else if (is(r)) r.contents = t;
    else {
      const i = xi(r) ? "alias" : "scalar";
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
        Ti(e.contents, (c, d) => {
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
    return Ti(n, {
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
      if (!is(e)) throw new TypeError("A document argument is required");
      const c = {
        anchors: /* @__PURE__ */ new Map(),
        doc: e,
        keep: true,
        mapAsMap: t === true,
        mapKeyWarned: false,
        maxAliasCount: typeof r == "number" ? r : 100
      }, d = Bn(this, "", c);
      if (typeof i == "function") for (const { count: h, res: f } of c.anchors.values()) i(f, h);
      return typeof o == "function" ? ai(o, {
        "": d
      }, "", d) : d;
    }
  }
  class kl extends Sl {
    constructor(e) {
      super(_l), this.source = e, Object.defineProperty(this, "tag", {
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
          (xi(c) || id(c)) && r.push(c);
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
      if (o >= 0 && (d.count += 1, d.aliasCount === 0 && (d.aliasCount = Bs(i, c, r)), d.count * d.aliasCount > o)) {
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
  function Bs(n, e, t) {
    if (xi(e)) {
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
  const ld = (n) => !n || typeof n != "function" && typeof n != "object";
  class Ye extends Sl {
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
  Ye.BLOCK_FOLDED = "BLOCK_FOLDED";
  Ye.BLOCK_LITERAL = "BLOCK_LITERAL";
  Ye.PLAIN = "PLAIN";
  Ye.QUOTE_DOUBLE = "QUOTE_DOUBLE";
  Ye.QUOTE_SINGLE = "QUOTE_SINGLE";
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
  function Ji(n, e, t) {
    var _a3, _b2, _c2;
    if (is(n) && (n = n.contents), Jt(n)) return n;
    if (Zt(n)) {
      const b = (_b2 = (_a3 = t.schema[Ar]).createNode) == null ? void 0 : _b2.call(_a3, t.schema, null, t);
      return b.items.push(n), b;
    }
    (n instanceof String || n instanceof Number || n instanceof Boolean || typeof BigInt < "u" && n instanceof BigInt) && (n = n.valueOf());
    const { aliasDuplicateObjects: r, onAnchor: i, onTagObj: o, schema: c, sourceObjects: d } = t;
    let h;
    if (r && n && typeof n == "object") {
      if (h = d.get(n), h) return h.anchor ?? (h.anchor = i(n)), new kl(h.anchor);
      h = {
        anchor: null,
        node: null
      }, d.set(n, h);
    }
    (e == null ? void 0 : e.startsWith("!!")) && (e = Zy + e.slice(2));
    let f = Qy(n, e, c.tags);
    if (!f) {
      if (n && typeof n.toJSON == "function" && (n = n.toJSON()), !n || typeof n != "object") {
        const b = new Ye(n);
        return h && (h.node = b), b;
      }
      f = n instanceof Map ? c[Ar] : Symbol.iterator in Object(n) ? c[ki] : c[Ar];
    }
    o && (o(f), delete t.onTagObj);
    const w = (f == null ? void 0 : f.createNode) ? f.createNode(t.schema, n, t) : typeof ((_c2 = f == null ? void 0 : f.nodeClass) == null ? void 0 : _c2.from) == "function" ? f.nodeClass.from(t.schema, n, t) : new Ye(n);
    return e ? w.tag = e : f.default || (w.tag = f.tag), h && (h.node = w), w;
  }
  function io(n, e, t) {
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
    return Ji(r, void 0, {
      aliasDuplicateObjects: false,
      keepUndefined: false,
      onAnchor: () => {
        throw new Error("This should not happen, please report a bug.");
      },
      schema: n,
      sourceObjects: /* @__PURE__ */ new Map()
    });
  }
  const Di = (n) => n == null || typeof n == "object" && !!n[Symbol.iterator]().next().done;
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
      if (Di(e)) this.add(t);
      else {
        const [r, ...i] = e, o = this.get(r, true);
        if (Kt(o)) o.addIn(i, t);
        else if (o === void 0 && this.schema) this.set(r, io(this.schema, i, t));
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
        else if (o === void 0 && this.schema) this.set(r, io(this.schema, i, t));
        else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${i}`);
      }
    }
  }
  const e0 = (n) => n.replace(/^(?!$)(?: $)?/gm, "#");
  function ar(n, e) {
    return /^\n+$/.test(n) ? n.substring(1) : e ? n.replace(/^(?! *$)/gm, e) : n;
  }
  const Ur = (n, e, t) => n.endsWith(`
`) ? ar(t, e) : t.includes(`
`) ? `
` + ar(t, e) : (n.endsWith(" ") ? "" : " ") + t, ud = "flow", qa = "block", $s = "quoted";
  function go(n, e, t = "flow", { indentAtStart: r, lineWidth: i = 80, minContentWidth: o = 20, onFold: c, onOverflow: d } = {}) {
    if (!i || i < 0) return n;
    i < o && (o = 0);
    const h = Math.max(1 + o, 1 + i - e.length);
    if (n.length <= h) return n;
    const f = [], w = {};
    let b = i - e.length;
    typeof r == "number" && (r > i - Math.max(2, o) ? f.push(0) : b = i - r);
    let y, _, S = false, g = -1, T = -1, M = -1;
    t === qa && (g = Fc(n, g, e.length), g !== -1 && (b = g + h));
    for (let C; C = n[g += 1]; ) {
      if (t === $s && C === "\\") {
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
        M = g;
      }
      if (C === `
`) t === qa && (g = Fc(n, g, e.length)), b = g + e.length + h, y = void 0;
      else {
        if (C === " " && _ && _ !== " " && _ !== `
` && _ !== "	") {
          const x = n[g + 1];
          x && x !== " " && x !== `
` && x !== "	" && (y = g);
        }
        if (g >= b) if (y) f.push(y), b = y + h, y = void 0;
        else if (t === $s) {
          for (; _ === " " || _ === "	"; ) _ = C, C = n[g += 1], S = true;
          const x = g > M + 1 ? g - 2 : T - 1;
          if (w[x]) return n;
          f.push(x), w[x] = true, b = x + h, y = void 0;
        } else S = true;
      }
      _ = C;
    }
    if (S && d && d(), f.length === 0) return n;
    c && c();
    let E = n.slice(0, f[0]);
    for (let C = 0; C < f.length; ++C) {
      const x = f[C], R = f[C + 1] || n.length;
      x === 0 ? E = `
${e}${n.slice(0, R)}` : (t === $s && w[x] && (E += `${n[x]}\\`), E += `
${e}${n.slice(x + 1, R)}`);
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
  const vo = (n, e) => ({
    indentAtStart: e ? n.indent.length : n.indentAtStart,
    lineWidth: n.options.lineWidth,
    minContentWidth: n.options.minContentWidth
  }), yo = (n) => /^(%|---|\.\.\.)/m.test(n);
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
  function qi(n, e) {
    const t = JSON.stringify(n);
    if (e.options.doubleQuotedAsJSON) return t;
    const { implicitKey: r } = e, i = e.options.doubleQuotedMinMultiLineLength, o = e.indent || (yo(n) ? "  " : "");
    let c = "", d = 0;
    for (let h = 0, f = t[h]; f; f = t[++h]) if (f === " " && t[h + 1] === "\\" && t[h + 2] === "n" && (c += t.slice(d, h) + "\\ ", h += 1, d = h, f = "\\"), f === "\\") switch (t[h + 1]) {
      case "u":
        {
          c += t.slice(d, h);
          const w = t.substr(h + 2, 4);
          switch (w) {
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
              w.substr(0, 2) === "00" ? c += "\\x" + w.substr(2) : c += t.substr(h, 6);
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
    return c = d ? c + t.slice(d) : t, r ? c : go(c, o, $s, vo(e, false));
  }
  function ja(n, e) {
    if (e.options.singleQuote === false || e.implicitKey && n.includes(`
`) || /[ \t]\n|\n[ \t]/.test(n)) return qi(n, e);
    const t = e.indent || (yo(n) ? "  " : ""), r = "'" + n.replace(/'/g, "''").replace(/\n+/g, `$&
${t}`) + "'";
    return e.implicitKey ? r : go(r, t, ud, vo(e, false));
  }
  function li(n, e) {
    const { singleQuote: t } = e.options;
    let r;
    if (t === false) r = qi;
    else {
      const i = n.includes('"'), o = n.includes("'");
      i && !o ? r = ja : o && !i ? r = qi : r = t ? ja : qi;
    }
    return r(n, e);
  }
  let Ga;
  try {
    Ga = new RegExp(`(^|(?<!
))
+(?!
|$)`, "g");
  } catch {
    Ga = /\n+(?!\n|$)/g;
  }
  function Ws({ comment: n, type: e, value: t }, r, i, o) {
    const { blockQuote: c, commentString: d, lineWidth: h } = r.options;
    if (!c || /\n[\t ]+$/.test(t)) return li(t, r);
    const f = r.indent || (r.forceBlockIndent || yo(t) ? "  " : ""), w = c === "literal" ? true : c === "folded" || e === Ye.BLOCK_FOLDED ? false : e === Ye.BLOCK_LITERAL ? true : !t0(t, h, f.length);
    if (!t) return w ? `|
` : `>
`;
    let b, y;
    for (y = t.length; y > 0; --y) {
      const R = t[y - 1];
      if (R !== `
` && R !== "	" && R !== " ") break;
    }
    let _ = t.substring(y);
    const S = _.indexOf(`
`);
    S === -1 ? b = "-" : t === _ || S !== _.length - 1 ? (b = "+", o && o()) : b = "", _ && (t = t.slice(0, -_.length), _[_.length - 1] === `
` && (_ = _.slice(0, -1)), _ = _.replace(Ga, `$&${f}`));
    let g = false, T, M = -1;
    for (T = 0; T < t.length; ++T) {
      const R = t[T];
      if (R === " ") g = true;
      else if (R === `
`) M = T;
      else break;
    }
    let E = t.substring(0, M < T ? M + 1 : T);
    E && (t = t.substring(E.length), E = E.replace(/\n+/g, `$&${f}`));
    let x = (g ? f ? "2" : "1" : "") + b;
    if (n && (x += " " + d(n.replace(/ ?[\r\n]+/g, " ")), i && i()), !w) {
      const R = t.replace(/\n+/g, `
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g, "$1$2").replace(/\n+/g, `$&${f}`);
      let D = false;
      const j = vo(r, true);
      c !== "folded" && e !== Ye.BLOCK_FOLDED && (j.onOverflow = () => {
        D = true;
      });
      const $ = go(`${E}${R}${_}`, f, qa, j);
      if (!D) return `>${x}
${f}${$}`;
    }
    return t = t.replace(/\n+/g, `$&${f}`), `|${x}
${f}${E}${t}${_}`;
  }
  function n0(n, e, t, r) {
    const { type: i, value: o } = n, { actualString: c, implicitKey: d, indent: h, indentStep: f, inFlow: w } = e;
    if (d && o.includes(`
`) || w && /[[\]{},]/.test(o)) return li(o, e);
    if (/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(o)) return d || w || !o.includes(`
`) ? li(o, e) : Ws(n, e, t, r);
    if (!d && !w && i !== Ye.PLAIN && o.includes(`
`)) return Ws(n, e, t, r);
    if (yo(o)) {
      if (h === "") return e.forceBlockIndent = true, Ws(n, e, t, r);
      if (d && h === f) return li(o, e);
    }
    const b = o.replace(/\n+/g, `$&
${h}`);
    if (c) {
      const y = (g) => {
        var _a3;
        return g.default && g.tag !== "tag:yaml.org,2002:str" && ((_a3 = g.test) == null ? void 0 : _a3.test(b));
      }, { compat: _, tags: S } = e.doc.schema;
      if (S.some(y) || (_ == null ? void 0 : _.some(y))) return li(o, e);
    }
    return d ? b : go(b, h, ud, vo(e, false));
  }
  function xl(n, e, t, r) {
    const { implicitKey: i, inFlow: o } = e, c = typeof n.value == "string" ? n : Object.assign({}, n, {
      value: String(n.value)
    });
    let { type: d } = n;
    d !== Ye.QUOTE_DOUBLE && /[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(c.value) && (d = Ye.QUOTE_DOUBLE);
    const h = (w) => {
      switch (w) {
        case Ye.BLOCK_FOLDED:
        case Ye.BLOCK_LITERAL:
          return i || o ? li(c.value, e) : Ws(c, e, t, r);
        case Ye.QUOTE_DOUBLE:
          return qi(c.value, e);
        case Ye.QUOTE_SINGLE:
          return ja(c.value, e);
        case Ye.PLAIN:
          return n0(c, e, t, r);
        default:
          return null;
      }
    };
    let f = h(d);
    if (f === null) {
      const { defaultKeyType: w, defaultStringType: b } = e.options, y = i && w || b;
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
  function wi(n, e, t, r) {
    var _a3;
    if (Zt(n)) return n.toString(e, t, r);
    if (xi(n)) {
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
    const d = typeof i.stringify == "function" ? i.stringify(o, e, t, r) : Nt(o) ? xl(o, e, t, r) : o.toString(e, t, r);
    return c ? Nt(o) || d[0] === "{" || d[0] === "[" ? `${c} ${d}` : `${c}
${e.indent}${d}` : d;
  }
  function s0({ key: n, value: e }, t, r, i) {
    const { allNullValues: o, doc: c, indent: d, indentStep: h, options: { commentString: f, indentSeq: w, simpleKeys: b } } = t;
    let y = Jt(n) && n.comment || null;
    if (b) {
      if (y) throw new Error("With simple keys, key nodes cannot have comments");
      if (Kt(n) || !Jt(n) && typeof n == "object") {
        const j = "With simple keys, collection cannot be used as a key value";
        throw new Error(j);
      }
    }
    let _ = !b && (!n || y && e == null && !t.inFlow || Kt(n) || (Nt(n) ? n.type === Ye.BLOCK_FOLDED || n.type === Ye.BLOCK_LITERAL : typeof n == "object"));
    t = Object.assign({}, t, {
      allNullValues: false,
      implicitKey: !_ && (b || !o),
      indent: d + h
    });
    let S = false, g = false, T = wi(n, t, () => S = true, () => g = true);
    if (!_ && !t.inFlow && T.length > 1024) {
      if (b) throw new Error("With simple keys, single line scalar must not span more than 1024 characters");
      _ = true;
    }
    if (t.inFlow) {
      if (o || e == null) return S && r && r(), T === "" ? "?" : _ ? `? ${T}` : T;
    } else if (o && !b || e == null && _) return T = `? ${T}`, y && !S ? T += Ur(T, t.indent, f(y)) : g && i && i(), T;
    S && (y = null), _ ? (y && (T += Ur(T, t.indent, f(y))), T = `? ${T}
${d}:`) : (T = `${T}:`, y && (T += Ur(T, t.indent, f(y))));
    let M, E, C;
    Jt(e) ? (M = !!e.spaceBefore, E = e.commentBefore, C = e.comment) : (M = false, E = null, C = null, e && typeof e == "object" && (e = c.createNode(e))), t.implicitKey = false, !_ && !y && Nt(e) && (t.indentAtStart = T.length + 1), g = false, !w && h.length >= 2 && !t.inFlow && !_ && os(e) && !e.flow && !e.tag && !e.anchor && (t.indent = t.indent.substring(2));
    let x = false;
    const R = wi(e, t, () => x = true, () => g = true);
    let D = " ";
    if (y || M || E) {
      if (D = M ? `
` : "", E) {
        const j = f(E);
        D += `
${ar(j, t.indent)}`;
      }
      R === "" && !t.inFlow ? D === `
` && C && (D = `

`) : D += `
${t.indent}`;
    } else if (!_ && Kt(e)) {
      const j = R[0], $ = R.indexOf(`
`), te = $ !== -1, ue = t.inFlow ?? e.flow ?? e.items.length === 0;
      if (te || !ue) {
        let Y = false;
        if (te && (j === "&" || j === "!")) {
          let G = R.indexOf(" ");
          j === "&" && G !== -1 && G < $ && R[G + 1] === "!" && (G = R.indexOf(" ", G + 1)), (G === -1 || $ < G) && (Y = true);
        }
        Y || (D = `
${t.indent}`);
      }
    } else (R === "" || R[0] === `
`) && (D = "");
    return T += D + R, t.inFlow ? x && r && r() : C && !x ? T += Ur(T, t.indent, f(C)) : g && i && i(), T;
  }
  function fd(n, e) {
    (n === "debug" || n === "warn") && console.warn(e);
  }
  const As = "<<", hr = {
    identify: (n) => n === As || typeof n == "symbol" && n.description === As,
    default: "key",
    tag: "tag:yaml.org,2002:merge",
    test: /^<<$/,
    resolve: () => Object.assign(new Ye(Symbol(As)), {
      addToJSMap: hd
    }),
    stringify: () => As
  }, o0 = (n, e) => (hr.identify(e) || Nt(e) && (!e.type || e.type === Ye.PLAIN) && hr.identify(e.value)) && (n == null ? void 0 : n.doc.schema.tags.some((t) => t.tag === hr.tag && t.default));
  function hd(n, e, t) {
    const r = pd(n, t);
    if (os(r)) for (const i of r.items) aa(n, e, i);
    else if (Array.isArray(r)) for (const i of r) aa(n, e, i);
    else aa(n, e, r);
  }
  function aa(n, e, t) {
    const r = pd(n, t);
    if (!ss(r)) throw new Error("Merge sources must be maps or map aliases");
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
    return n && xi(e) ? e.resolve(n.doc, n) : e;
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
  function Tl(n, e, t) {
    const r = Ji(n, void 0, t), i = Ji(e, void 0, t);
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
    const { indent: h, options: { commentString: f } } = t, w = Object.assign({}, t, {
      indent: o,
      type: null
    });
    let b = false;
    const y = [];
    for (let S = 0; S < e.length; ++S) {
      const g = e[S];
      let T = null;
      if (Jt(g)) !b && g.spaceBefore && y.push(""), so(t, y, g.commentBefore, b), g.comment && (T = g.comment);
      else if (Zt(g)) {
        const E = Jt(g.key) ? g.key : null;
        E && (!b && E.spaceBefore && y.push(""), so(t, y, E.commentBefore, b));
      }
      b = false;
      let M = wi(g, w, () => T = null, () => b = true);
      T && (M += Ur(M, o, f(T))), b && T && (b = false), y.push(r + M);
    }
    let _;
    if (y.length === 0) _ = i.start + i.end;
    else {
      _ = y[0];
      for (let S = 1; S < y.length; ++S) {
        const g = y[S];
        _ += g ? `
${h}${g}` : `
`;
      }
    }
    return n ? (_ += `
` + ar(f(n), h), d && d()) : b && c && c(), _;
  }
  function c0({ items: n }, e, { flowChars: t, itemIndent: r }) {
    const { indent: i, indentStep: o, flowCollectionPadding: c, options: { commentString: d } } = e;
    r += o;
    const h = Object.assign({}, e, {
      indent: r,
      inFlow: true,
      type: null
    });
    let f = false, w = 0;
    const b = [];
    for (let S = 0; S < n.length; ++S) {
      const g = n[S];
      let T = null;
      if (Jt(g)) g.spaceBefore && b.push(""), so(e, b, g.commentBefore, false), g.comment && (T = g.comment);
      else if (Zt(g)) {
        const E = Jt(g.key) ? g.key : null;
        E && (E.spaceBefore && b.push(""), so(e, b, E.commentBefore, false), E.comment && (f = true));
        const C = Jt(g.value) ? g.value : null;
        C ? (C.comment && (T = C.comment), C.commentBefore && (f = true)) : g.value == null && (E == null ? void 0 : E.comment) && (T = E.comment);
      }
      T && (f = true);
      let M = wi(g, h, () => T = null);
      f || (f = b.length > w || M.includes(`
`)), S < n.length - 1 ? M += "," : e.options.trailingComma && (e.options.lineWidth > 0 && (f || (f = b.reduce((E, C) => E + C.length + 2, 2) + (M.length + 2) > e.options.lineWidth)), f && (M += ",")), T && (M += Ur(M, r, d(T))), b.push(M), w = b.length;
    }
    const { start: y, end: _ } = t;
    if (b.length === 0) return y + _;
    if (!f) {
      const S = b.reduce((g, T) => g + T.length + 2, 2);
      f = e.options.lineWidth > 0 && S > e.options.lineWidth;
    }
    if (f) {
      let S = y;
      for (const g of b) S += g ? `
${o}${i}${g}` : `
`;
      return `${S}
${i}${_}`;
    } else return `${y}${c}${b.join(" ")}${c}${_}`;
  }
  function so({ indent: n, options: { commentString: e } }, t, r, i) {
    if (r && i && (r = r.replace(/^\n+/, "")), r) {
      const o = ar(e(r), n);
      t.push(o.trimStart());
    }
  }
  function Br(n, e) {
    const t = Nt(e) ? e.value : e;
    for (const r of n) if (Zt(r) && (r.key === e || r.key === t || Nt(r.key) && r.key.value === t)) return r;
  }
  class Un extends cd {
    static get tagName() {
      return "tag:yaml.org,2002:map";
    }
    constructor(e) {
      super(Ar, e), this.items = [];
    }
    static from(e, t, r) {
      const { keepUndefined: i, replacer: o } = r, c = new this(e), d = (h, f) => {
        if (typeof o == "function") f = o.call(t, h, f);
        else if (Array.isArray(o) && !o.includes(h)) return;
        (f !== void 0 || i) && c.items.push(Tl(h, f, r));
      };
      if (t instanceof Map) for (const [h, f] of t) d(h, f);
      else if (t && typeof t == "object") for (const h of Object.keys(t)) d(h, t[h]);
      return typeof e.sortMapEntries == "function" && c.items.sort(e.sortMapEntries), c;
    }
    add(e, t) {
      var _a3;
      let r;
      Zt(e) ? r = e : !e || typeof e != "object" || !("key" in e) ? r = new xn(e, e == null ? void 0 : e.value) : r = new xn(e.key, e.value);
      const i = Br(this.items, r.key), o = (_a3 = this.schema) == null ? void 0 : _a3.sortMapEntries;
      if (i) {
        if (!t) throw new Error(`Key ${r.key} already set`);
        Nt(i.value) && ld(r.value) ? i.value.value = r.value : i.value = r.value;
      } else if (o) {
        const c = this.items.findIndex((d) => o(r, d) < 0);
        c === -1 ? this.items.push(r) : this.items.splice(c, 0, r);
      } else this.items.push(r);
    }
    delete(e) {
      const t = Br(this.items, e);
      return t ? this.items.splice(this.items.indexOf(t), 1).length > 0 : false;
    }
    get(e, t) {
      var _a3;
      const i = (_a3 = Br(this.items, e)) == null ? void 0 : _a3.value;
      return (!t && Nt(i) ? i.value : i) ?? void 0;
    }
    has(e) {
      return !!Br(this.items, e);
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
  const Ei = {
    collection: "map",
    default: true,
    nodeClass: Un,
    tag: "tag:yaml.org,2002:map",
    resolve(n, e) {
      return ss(n) || e("Expected a mapping for this tag"), n;
    },
    createNode: (n, e, t) => Un.from(n, e, t)
  };
  class Vr extends cd {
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
          o.items.push(Ji(d, void 0, r));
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
    nodeClass: Vr,
    tag: "tag:yaml.org,2002:seq",
    resolve(n, e) {
      return os(n) || e("Expected a sequence for this tag"), n;
    },
    createNode: (n, e, t) => Vr.from(n, e, t)
  }, wo = {
    identify: (n) => typeof n == "string",
    default: true,
    tag: "tag:yaml.org,2002:str",
    resolve: (n) => n,
    stringify(n, e, t, r) {
      return e = Object.assign({
        actualString: true
      }, e), xl(n, e, t, r);
    }
  }, bo = {
    identify: (n) => n == null,
    createNode: () => new Ye(null),
    default: true,
    tag: "tag:yaml.org,2002:null",
    test: /^(?:~|[Nn]ull|NULL)?$/,
    resolve: () => new Ye(null),
    stringify: ({ source: n }, e) => typeof n == "string" && bo.test.test(n) ? n : e.options.nullStr
  }, El = {
    identify: (n) => typeof n == "boolean",
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,
    resolve: (n) => new Ye(n[0] === "t" || n[0] === "T"),
    stringify({ source: n, value: e }, t) {
      if (n && El.test.test(n)) {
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
      const e = new Ye(parseFloat(n)), t = n.indexOf(".");
      return t !== -1 && n[n.length - 1] === "0" && (e.minFractionDigits = n.length - t - 1), e;
    },
    stringify: Qn
  }, _o = (n) => typeof n == "bigint" || Number.isInteger(n), Al = (n, e, t, { intAsBigInt: r }) => r ? BigInt(n) : parseInt(n.substring(e), t);
  function bd(n, e, t) {
    const { value: r } = n;
    return _o(r) && r >= 0 ? t + r.toString(e) : Qn(n);
  }
  const _d = {
    identify: (n) => _o(n) && n >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^0o[0-7]+$/,
    resolve: (n, e, t) => Al(n, 2, 8, t),
    stringify: (n) => bd(n, 8, "0o")
  }, Sd = {
    identify: _o,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9]+$/,
    resolve: (n, e, t) => Al(n, 0, 10, t),
    stringify: Qn
  }, kd = {
    identify: (n) => _o(n) && n >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^0x[0-9a-fA-F]+$/,
    resolve: (n, e, t) => Al(n, 2, 16, t),
    stringify: (n) => bd(n, 16, "0x")
  }, u0 = [
    Ei,
    Ai,
    wo,
    bo,
    El,
    _d,
    Sd,
    kd,
    vd,
    yd,
    wd
  ];
  function Nc(n) {
    return typeof n == "bigint" || Number.isInteger(n);
  }
  const Ms = ({ value: n }) => JSON.stringify(n), d0 = [
    {
      identify: (n) => typeof n == "string",
      default: true,
      tag: "tag:yaml.org,2002:str",
      resolve: (n) => n,
      stringify: Ms
    },
    {
      identify: (n) => n == null,
      createNode: () => new Ye(null),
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
  ], f0 = {
    default: true,
    tag: "",
    test: /^/,
    resolve(n, e) {
      return e(`Unresolved plain scalar ${JSON.stringify(n)}`), n;
    }
  }, h0 = [
    Ei,
    Ai
  ].concat(d0, f0), Pl = {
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
      if (e ?? (e = Ye.BLOCK_LITERAL), e !== Ye.QUOTE_DOUBLE) {
        const h = Math.max(r.options.lineWidth - r.indent.length, r.options.minContentWidth), f = Math.ceil(d.length / h), w = new Array(f);
        for (let b = 0, y = 0; b < f; ++b, y += h) w[b] = d.substr(y, h);
        d = w.join(e === Ye.BLOCK_LITERAL ? `
` : " ");
      }
      return xl({
        comment: n,
        type: e,
        value: d
      }, r, i, o);
    }
  };
  function xd(n, e) {
    if (os(n)) for (let t = 0; t < n.items.length; ++t) {
      let r = n.items[t];
      if (!Zt(r)) {
        if (ss(r)) {
          r.items.length > 1 && e("Each pair must have its own sequence indicator");
          const i = r.items[0] || new xn(new Ye(null));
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
      i.items.push(Tl(d, h, t));
    }
    return i;
  }
  const Ml = {
    collection: "seq",
    default: false,
    tag: "tag:yaml.org,2002:pairs",
    resolve: xd,
    createNode: Td
  };
  class hi extends Vr {
    constructor() {
      super(), this.add = Un.prototype.add.bind(this), this.delete = Un.prototype.delete.bind(this), this.get = Un.prototype.get.bind(this), this.has = Un.prototype.has.bind(this), this.set = Un.prototype.set.bind(this), this.tag = hi.tag;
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
  hi.tag = "tag:yaml.org,2002:omap";
  const Cl = {
    collection: "seq",
    identify: (n) => n instanceof Map,
    nodeClass: hi,
    default: false,
    tag: "tag:yaml.org,2002:omap",
    resolve(n, e) {
      const t = xd(n, e), r = [];
      for (const { key: i } of t.items) Nt(i) && (r.includes(i.value) ? e(`Ordered maps must not include duplicate keys: ${i.value}`) : r.push(i.value));
      return Object.assign(new hi(), t);
    },
    createNode: (n, e, t) => hi.from(n, e, t)
  };
  function Ed({ value: n, source: e }, t) {
    return e && (n ? Ad : Pd).test.test(e) ? e : n ? t.options.trueStr : t.options.falseStr;
  }
  const Ad = {
    identify: (n) => n === true,
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,
    resolve: () => new Ye(true),
    stringify: Ed
  }, Pd = {
    identify: (n) => n === false,
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,
    resolve: () => new Ye(false),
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
      const e = new Ye(parseFloat(n.replace(/_/g, ""))), t = n.indexOf(".");
      if (t !== -1) {
        const r = n.substring(t + 1).replace(/_/g, "");
        r[r.length - 1] === "0" && (e.minFractionDigits = r.length);
      }
      return e;
    },
    stringify: Qn
  }, as = (n) => typeof n == "bigint" || Number.isInteger(n);
  function So(n, e, t, { intAsBigInt: r }) {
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
    if (as(r)) {
      const i = r.toString(e);
      return r < 0 ? "-" + t + i.substr(1) : t + i;
    }
    return Qn(n);
  }
  const v0 = {
    identify: as,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "BIN",
    test: /^[-+]?0b[0-1_]+$/,
    resolve: (n, e, t) => So(n, 2, 2, t),
    stringify: (n) => Rl(n, 2, "0b")
  }, y0 = {
    identify: as,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^[-+]?0[0-7_]+$/,
    resolve: (n, e, t) => So(n, 1, 8, t),
    stringify: (n) => Rl(n, 8, "0")
  }, w0 = {
    identify: as,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9][0-9_]*$/,
    resolve: (n, e, t) => So(n, 0, 10, t),
    stringify: Qn
  }, b0 = {
    identify: as,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^[-+]?0x[0-9a-fA-F_]+$/,
    resolve: (n, e, t) => So(n, 2, 16, t),
    stringify: (n) => Rl(n, 16, "0x")
  };
  class pi extends Un {
    constructor(e) {
      super(e), this.tag = pi.tag;
    }
    add(e) {
      let t;
      Zt(e) ? t = e : e && typeof e == "object" && "key" in e && "value" in e && e.value === null ? t = new xn(e.key, null) : t = new xn(e, null), Br(this.items, t.key) || this.items.push(t);
    }
    get(e, t) {
      const r = Br(this.items, e);
      return !t && Zt(r) ? Nt(r.key) ? r.key.value : r.key : r;
    }
    set(e, t) {
      if (typeof t != "boolean") throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof t}`);
      const r = Br(this.items, e);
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
      if (t && Symbol.iterator in Object(t)) for (let c of t) typeof i == "function" && (c = i.call(t, c, c)), o.items.push(Tl(c, null, r));
      return o;
    }
  }
  pi.tag = "tag:yaml.org,2002:set";
  const Il = {
    collection: "map",
    identify: (n) => n instanceof Set,
    nodeClass: pi,
    default: false,
    tag: "tag:yaml.org,2002:set",
    createNode: (n, e, t) => pi.from(n, e, t),
    resolve(n, e) {
      if (ss(n)) {
        if (n.hasAllNullValues(true)) return Object.assign(new pi(), n);
        e("Set items must all have null values");
      } else e("Expected a mapping for this tag");
      return n;
    }
  };
  function Ll(n, e) {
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
    resolve: (n, e, { intAsBigInt: t }) => Ll(n, t),
    stringify: Md
  }, Rd = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "TIME",
    test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,
    resolve: (n) => Ll(n, false),
    stringify: Md
  }, ko = {
    identify: (n) => n instanceof Date,
    default: true,
    tag: "tag:yaml.org,2002:timestamp",
    test: RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),
    resolve(n) {
      const e = n.match(ko.test);
      if (!e) throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");
      const [, t, r, i, o, c, d] = e.map(Number), h = e[7] ? Number((e[7] + "00").substr(1, 3)) : 0;
      let f = Date.UTC(t, r - 1, i, o || 0, c || 0, d || 0, h);
      const w = e[8];
      if (w && w !== "Z") {
        let b = Ll(w, false);
        Math.abs(b) < 30 && (b *= 60), f -= 6e4 * b;
      }
      return new Date(f);
    },
    stringify: ({ value: n }) => (n == null ? void 0 : n.toISOString().replace(/(T00:00:00)?\.000Z$/, "")) ?? ""
  }, Dc = [
    Ei,
    Ai,
    wo,
    bo,
    Ad,
    Pd,
    v0,
    y0,
    w0,
    b0,
    p0,
    m0,
    g0,
    Pl,
    hr,
    Cl,
    Ml,
    Il,
    Cd,
    Rd,
    ko
  ], Uc = /* @__PURE__ */ new Map([
    [
      "core",
      u0
    ],
    [
      "failsafe",
      [
        Ei,
        Ai,
        wo
      ]
    ],
    [
      "json",
      h0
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
    binary: Pl,
    bool: El,
    float: wd,
    floatExp: yd,
    floatNaN: vd,
    floatTime: Rd,
    int: Sd,
    intHex: kd,
    intOct: _d,
    intTime: Cd,
    map: Ei,
    merge: hr,
    null: bo,
    omap: Cl,
    pairs: Ml,
    seq: Ai,
    set: Il,
    timestamp: ko
  }, _0 = {
    "tag:yaml.org,2002:binary": Pl,
    "tag:yaml.org,2002:merge": hr,
    "tag:yaml.org,2002:omap": Cl,
    "tag:yaml.org,2002:pairs": Ml,
    "tag:yaml.org,2002:set": Il,
    "tag:yaml.org,2002:timestamp": ko
  };
  function la(n, e, t) {
    const r = Uc.get(e);
    if (r && !n) return t && !r.includes(hr) ? r.concat(hr) : r.slice();
    let i = r;
    if (!i) if (Array.isArray(n)) i = [];
    else {
      const o = Array.from(Uc.keys()).filter((c) => c !== "yaml11").map((c) => JSON.stringify(c)).join(", ");
      throw new Error(`Unknown schema "${e}"; use one of ${o} or define customTags array`);
    }
    if (Array.isArray(n)) for (const o of n) i = i.concat(o);
    else typeof n == "function" && (i = n(i.slice()));
    return t && (i = i.concat(hr)), i.reduce((o, c) => {
      const d = typeof c == "string" ? Bc[c] : c;
      if (!d) {
        const h = JSON.stringify(c), f = Object.keys(Bc).map((w) => JSON.stringify(w)).join(", ");
        throw new Error(`Unknown custom tag ${h}; use one of ${f}`);
      }
      return o.includes(d) || o.push(d), o;
    }, []);
  }
  const S0 = (n, e) => n.key < e.key ? -1 : n.key > e.key ? 1 : 0;
  class Ol {
    constructor({ compat: e, customTags: t, merge: r, resolveKnownTags: i, schema: o, sortMapEntries: c, toStringDefaults: d }) {
      this.compat = Array.isArray(e) ? la(e, "compat") : e ? la(null, e) : null, this.name = typeof o == "string" && o || "core", this.knownTags = i ? _0 : {}, this.tags = la(t, this.name, r), this.toStringOptions = d ?? null, Object.defineProperty(this, Ar, {
        value: Ei
      }), Object.defineProperty(this, tr, {
        value: wo
      }), Object.defineProperty(this, ki, {
        value: Ai
      }), this.sortMapEntries = typeof c == "function" ? c : c === true ? S0 : null;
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
          const w = o(n.contents.commentBefore);
          t.push(ar(w, ""));
        }
        i.forceBlockIndent = !!n.comment, d = n.contents.comment;
      }
      const h = d ? void 0 : () => c = true;
      let f = wi(n.contents, i, () => d = null, h);
      d && (f += Ur(f, "", o(d))), (f[0] === "|" || f[0] === ">") && t[t.length - 1] === "---" ? t[t.length - 1] = `--- ${f}` : t.push(f);
    } else t.push(wi(n.contents, i));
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
  class ls {
    constructor(e, t, r) {
      this.commentBefore = null, this.comment = null, this.errors = [], this.warnings = [], Object.defineProperty(this, $n, {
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
      (r == null ? void 0 : r._directives) ? (this.directives = r._directives.atDocument(), this.directives.yaml.explicit && (c = this.directives.yaml.version)) : this.directives = new kn({
        version: c
      }), this.setSchema(c, r), this.contents = e === void 0 ? null : this.createNode(e, i, r);
    }
    clone() {
      const e = Object.create(ls.prototype, {
        [$n]: {
          value: Ya
        }
      });
      return e.commentBefore = this.commentBefore, e.comment = this.comment, e.errors = this.errors.slice(), e.warnings = this.warnings.slice(), e.options = Object.assign({}, this.options), this.directives && (e.directives = this.directives.clone()), e.schema = this.schema.clone(), e.contents = Jt(this.contents) ? this.contents.clone(e.schema) : this.contents, this.range && (e.range = this.range.slice()), e;
    }
    add(e) {
      ti(this.contents) && this.contents.add(e);
    }
    addIn(e, t) {
      ti(this.contents) && this.contents.addIn(e, t);
    }
    createAlias(e, t) {
      if (!e.anchor) {
        const r = od(this);
        e.anchor = !t || r.has(t) ? ad(t || "a", r) : t;
      }
      return new kl(e.anchor);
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
      const { aliasDuplicateObjects: o, anchorPrefix: c, flow: d, keepUndefined: h, onTagObj: f, tag: w } = r ?? {}, { onAnchor: b, setAnchors: y, sourceObjects: _ } = Jy(this, c || "a"), S = {
        aliasDuplicateObjects: o ?? true,
        keepUndefined: h ?? false,
        onAnchor: b,
        onTagObj: f,
        replacer: i,
        schema: this.schema,
        sourceObjects: _
      }, g = Ji(e, w, S);
      return d && Kt(g) && (g.flow = true), y(), g;
    }
    createPair(e, t, r = {}) {
      const i = this.createNode(e, null, r), o = this.createNode(t, null, r);
      return new xn(i, o);
    }
    delete(e) {
      return ti(this.contents) ? this.contents.delete(e) : false;
    }
    deleteIn(e) {
      return Di(e) ? this.contents == null ? false : (this.contents = null, true) : ti(this.contents) ? this.contents.deleteIn(e) : false;
    }
    get(e, t) {
      return Kt(this.contents) ? this.contents.get(e, t) : void 0;
    }
    getIn(e, t) {
      return Di(e) ? !t && Nt(this.contents) ? this.contents.value : this.contents : Kt(this.contents) ? this.contents.getIn(e, t) : void 0;
    }
    has(e) {
      return Kt(this.contents) ? this.contents.has(e) : false;
    }
    hasIn(e) {
      return Di(e) ? this.contents !== void 0 : Kt(this.contents) ? this.contents.hasIn(e) : false;
    }
    set(e, t) {
      this.contents == null ? this.contents = io(this.schema, [
        e
      ], t) : ti(this.contents) && this.contents.set(e, t);
    }
    setIn(e, t) {
      Di(e) ? this.contents = t : this.contents == null ? this.contents = io(this.schema, Array.from(e), t) : ti(this.contents) && this.contents.setIn(e, t);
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
      if (typeof o == "function") for (const { count: f, res: w } of d.anchors.values()) o(w, f);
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
      return k0(this, e);
    }
  }
  function ti(n) {
    if (Kt(n)) return true;
    throw new Error("Expected a YAML collection as document contents");
  }
  class Id extends Error {
    constructor(e, t, r, i) {
      super(), this.name = e, this.code = r, this.message = i, this.pos = t;
    }
  }
  class Ui extends Id {
    constructor(e, t, r) {
      super("YAMLParseError", e, t, r);
    }
  }
  class x0 extends Id {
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
    let h = false, f = d, w = d, b = "", y = "", _ = false, S = false, g = null, T = null, M = null, E = null, C = null, x = null, R = null;
    for (const $ of n) switch (S && ($.type !== "space" && $.type !== "newline" && $.type !== "comma" && o($.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), S = false), g && (f && $.type !== "comment" && $.type !== "newline" && o(g, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), g = null), $.type) {
      case "space":
        !e && (t !== "doc-start" || (r == null ? void 0 : r.type) !== "flow-collection") && $.source.includes("	") && (g = $), w = true;
        break;
      case "comment": {
        w || o($, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
        const te = $.source.substring(1) || " ";
        b ? b += y + te : b = te, y = "", f = false;
        break;
      }
      case "newline":
        f ? b ? b += $.source : (!x || t !== "seq-item-ind") && (h = true) : y += $.source, f = true, _ = true, (T || M) && (E = $), w = true;
        break;
      case "anchor":
        T && o($, "MULTIPLE_ANCHORS", "A node can have at most one anchor"), $.source.endsWith(":") && o($.offset + $.source.length - 1, "BAD_ALIAS", "Anchor ending in : is ambiguous", true), T = $, R ?? (R = $.offset), f = false, w = false, S = true;
        break;
      case "tag": {
        M && o($, "MULTIPLE_TAGS", "A node can have at most one tag"), M = $, R ?? (R = $.offset), f = false, w = false, S = true;
        break;
      }
      case t:
        (T || M) && o($, "BAD_PROP_ORDER", `Anchors and tags must be after the ${$.source} indicator`), x && o($, "UNEXPECTED_TOKEN", `Unexpected ${$.source} in ${e ?? "collection"}`), x = $, f = t === "seq-item-ind" || t === "explicit-key-ind", w = false;
        break;
      case "comma":
        if (e) {
          C && o($, "UNEXPECTED_TOKEN", `Unexpected , in ${e}`), C = $, f = false, w = false;
          break;
        }
      default:
        o($, "UNEXPECTED_TOKEN", `Unexpected ${$.type} token`), f = false, w = false;
    }
    const D = n[n.length - 1], j = D ? D.offset + D.source.length : i;
    return S && r && r.type !== "space" && r.type !== "newline" && r.type !== "comma" && (r.type !== "scalar" || r.source !== "") && o(r.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), g && (f && g.indent <= c || (r == null ? void 0 : r.type) === "block-map" || (r == null ? void 0 : r.type) === "block-seq") && o(g, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), {
      comma: C,
      found: x,
      spaceBefore: h,
      comment: b,
      hasNewline: _,
      anchor: T,
      tag: M,
      newlineAfterProp: E,
      end: j,
      start: R ?? j
    };
  }
  function Zi(n) {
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
          if (Zi(e.key) || Zi(e.value)) return true;
        }
        return false;
      default:
        return true;
    }
  }
  function Xa(n, e, t) {
    if ((e == null ? void 0 : e.type) === "flow-collection") {
      const r = e.end[0];
      r.indent === n && (r.source === "]" || r.source === "}") && Zi(e) && t(r, "BAD_INDENT", "Flow end indicator should be more indented than parent", true);
    }
  }
  function Ld(n, e, t) {
    const { uniqueKeys: r } = n.options;
    if (r === false) return false;
    const i = typeof r == "function" ? r : (o, c) => o === c || Nt(o) && Nt(c) && o.value === c.value;
    return e.some((o) => i(o.key, t));
  }
  const Wc = "All mapping items must start at the same column";
  function T0({ composeNode: n, composeEmptyNode: e }, t, r, i, o) {
    var _a3;
    const c = (o == null ? void 0 : o.nodeClass) ?? Un, d = new c(t.schema);
    t.atRoot && (t.atRoot = false);
    let h = r.offset, f = null;
    for (const w of r.items) {
      const { start: b, key: y, sep: _, value: S } = w, g = bi(b, {
        indicator: "explicit-key-ind",
        next: y ?? (_ == null ? void 0 : _[0]),
        offset: h,
        onError: i,
        parentIndent: r.indent,
        startOnNewline: true
      }), T = !g.found;
      if (T) {
        if (y && (y.type === "block-seq" ? i(h, "BLOCK_AS_IMPLICIT_KEY", "A block sequence may not be used as an implicit map key") : "indent" in y && y.indent !== r.indent && i(h, "BAD_INDENT", Wc)), !g.anchor && !g.tag && !_) {
          f = g.end, g.comment && (d.comment ? d.comment += `
` + g.comment : d.comment = g.comment);
          continue;
        }
        (g.newlineAfterProp || Zi(y)) && i(y ?? b[b.length - 1], "MULTILINE_IMPLICIT_KEY", "Implicit keys need to be on a single line");
      } else ((_a3 = g.found) == null ? void 0 : _a3.indent) !== r.indent && i(h, "BAD_INDENT", Wc);
      t.atKey = true;
      const M = g.end, E = y ? n(t, y, g, i) : e(t, M, b, null, g, i);
      t.schema.compat && Xa(r.indent, y, i), t.atKey = false, Ld(t, d.items, E) && i(M, "DUPLICATE_KEY", "Map keys must be unique");
      const C = bi(_ ?? [], {
        indicator: "map-value-ind",
        next: S,
        offset: E.range[2],
        onError: i,
        parentIndent: r.indent,
        startOnNewline: !y || y.type === "block-scalar"
      });
      if (h = C.end, C.found) {
        T && ((S == null ? void 0 : S.type) === "block-map" && !C.hasNewline && i(h, "BLOCK_AS_IMPLICIT_KEY", "Nested mappings are not allowed in compact mappings"), t.options.strict && g.start < C.found.offset - 1024 && i(E.range, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));
        const x = S ? n(t, S, C, i) : e(t, h, _, null, C, i);
        t.schema.compat && Xa(r.indent, S, i), h = x.range[2];
        const R = new xn(E, x);
        t.options.keepSourceTokens && (R.srcToken = w), d.items.push(R);
      } else {
        T && i(E.range, "MISSING_CHAR", "Implicit map keys need to be followed by map values"), C.comment && (E.comment ? E.comment += `
` + C.comment : E.comment = C.comment);
        const x = new xn(E);
        t.options.keepSourceTokens && (x.srcToken = w), d.items.push(x);
      }
    }
    return f && f < h && i(f, "IMPOSSIBLE", "Map comment with trailing content"), d.range = [
      r.offset,
      h,
      f ?? h
    ], d;
  }
  function E0({ composeNode: n, composeEmptyNode: e }, t, r, i, o) {
    const c = (o == null ? void 0 : o.nodeClass) ?? Vr, d = new c(t.schema);
    t.atRoot && (t.atRoot = false), t.atKey && (t.atKey = false);
    let h = r.offset, f = null;
    for (const { start: w, value: b } of r.items) {
      const y = bi(w, {
        indicator: "seq-item-ind",
        next: b,
        offset: h,
        onError: i,
        parentIndent: r.indent,
        startOnNewline: true
      });
      if (!y.found) if (y.anchor || y.tag || b) (b == null ? void 0 : b.type) === "block-seq" ? i(y.end, "BAD_INDENT", "All sequence items must start at the same column") : i(h, "MISSING_CHAR", "Sequence item without - indicator");
      else {
        f = y.end, y.comment && (d.comment = y.comment);
        continue;
      }
      const _ = b ? n(t, b, y, i) : e(t, y.end, w, null, y, i);
      t.schema.compat && Xa(r.indent, b, i), h = _.range[2], d.items.push(_);
    }
    return d.range = [
      r.offset,
      h,
      f ?? h
    ], d;
  }
  function cs(n, e, t, r) {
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
            const w = h.substring(1) || " ";
            i ? i += c + w : i = w, c = "";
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
  function A0({ composeNode: n, composeEmptyNode: e }, t, r, i, o) {
    var _a3;
    const c = r.start.source === "{", d = c ? "flow map" : "flow sequence", h = (o == null ? void 0 : o.nodeClass) ?? (c ? Un : Vr), f = new h(t.schema);
    f.flow = true;
    const w = t.atRoot;
    w && (t.atRoot = false), t.atKey && (t.atKey = false);
    let b = r.offset + r.start.source.length;
    for (let T = 0; T < r.items.length; ++T) {
      const M = r.items[T], { start: E, key: C, sep: x, value: R } = M, D = bi(E, {
        flow: d,
        indicator: "explicit-key-ind",
        next: C ?? (x == null ? void 0 : x[0]),
        offset: b,
        onError: i,
        parentIndent: r.indent,
        startOnNewline: false
      });
      if (!D.found) {
        if (!D.anchor && !D.tag && !x && !R) {
          T === 0 && D.comma ? i(D.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${d}`) : T < r.items.length - 1 && i(D.start, "UNEXPECTED_TOKEN", `Unexpected empty item in ${d}`), D.comment && (f.comment ? f.comment += `
` + D.comment : f.comment = D.comment), b = D.end;
          continue;
        }
        !c && t.options.strict && Zi(C) && i(C, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
      }
      if (T === 0) D.comma && i(D.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${d}`);
      else if (D.comma || i(D.start, "MISSING_CHAR", `Missing , between ${d} items`), D.comment) {
        let j = "";
        e: for (const $ of E) switch ($.type) {
          case "comma":
          case "space":
            break;
          case "comment":
            j = $.source.substring(1);
            break e;
          default:
            break e;
        }
        if (j) {
          let $ = f.items[f.items.length - 1];
          Zt($) && ($ = $.value ?? $.key), $.comment ? $.comment += `
` + j : $.comment = j, D.comment = D.comment.substring(j.length + 1);
        }
      }
      if (!c && !x && !D.found) {
        const j = R ? n(t, R, D, i) : e(t, D.end, x, null, D, i);
        f.items.push(j), b = j.range[2], ua(R) && i(j.range, "BLOCK_IN_FLOW", ca);
      } else {
        t.atKey = true;
        const j = D.end, $ = C ? n(t, C, D, i) : e(t, j, E, null, D, i);
        ua(C) && i($.range, "BLOCK_IN_FLOW", ca), t.atKey = false;
        const te = bi(x ?? [], {
          flow: d,
          indicator: "map-value-ind",
          next: R,
          offset: $.range[2],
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
        } else R && ("source" in R && ((_a3 = R.source) == null ? void 0 : _a3[0]) === ":" ? i(R, "MISSING_CHAR", `Missing space after : in ${d}`) : i(te.start, "MISSING_CHAR", `Missing , or : between ${d} items`));
        const ue = R ? n(t, R, te, i) : te.found ? e(t, te.end, x, null, te, i) : null;
        ue ? ua(R) && i(ue.range, "BLOCK_IN_FLOW", ca) : te.comment && ($.comment ? $.comment += `
` + te.comment : $.comment = te.comment);
        const Y = new xn($, ue);
        if (t.options.keepSourceTokens && (Y.srcToken = M), c) {
          const G = f;
          Ld(t, G.items, $) && i(j, "DUPLICATE_KEY", "Map keys must be unique"), G.items.push(Y);
        } else {
          const G = new Un(t.schema);
          G.flow = true, G.items.push(Y);
          const Z = (ue ?? $).range;
          G.range = [
            $.range[0],
            Z[1],
            Z[2]
          ], f.items.push(G);
        }
        b = ue ? ue.range[2] : te.end;
      }
    }
    const y = c ? "}" : "]", [_, ...S] = r.end;
    let g = b;
    if ((_ == null ? void 0 : _.source) === y) g = _.offset + _.source.length;
    else {
      const T = d[0].toUpperCase() + d.substring(1), M = w ? `${T} must end with a ${y}` : `${T} in block collection must be sufficiently indented and end with a ${y}`;
      i(b, w ? "MISSING_CHAR" : "BAD_INDENT", M), _ && _.source.length !== 1 && S.unshift(_);
    }
    if (S.length > 0) {
      const T = cs(S, g, t.options.strict, i);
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
  function da(n, e, t, r, i, o) {
    const c = t.type === "block-map" ? T0(n, e, t, r, o) : t.type === "block-seq" ? E0(n, e, t, r, o) : A0(n, e, t, r, o), d = c.constructor;
    return i === "!" || i === d.tagName ? (c.tag = d.tagName, c) : (i && (c.tag = i), c);
  }
  function P0(n, e, t, r, i) {
    var _a3;
    const o = r.tag, c = o ? e.directives.tagName(o.source, (y) => i(o, "TAG_RESOLVE_FAILED", y)) : null;
    if (t.type === "block-seq") {
      const { anchor: y, newlineAfterProp: _ } = r, S = y && o ? y.offset > o.offset ? y : o : y ?? o;
      S && (!_ || _.offset < S.offset) && i(S, "MISSING_CHAR", "Missing newline after block sequence props");
    }
    const d = t.type === "block-map" ? "map" : t.type === "block-seq" ? "seq" : t.start.source === "{" ? "map" : "seq";
    if (!o || !c || c === "!" || c === Un.tagName && d === "map" || c === Vr.tagName && d === "seq") return da(n, e, t, i, c);
    let h = e.schema.tags.find((y) => y.tag === c && y.collection === d);
    if (!h) {
      const y = e.schema.knownTags[c];
      if ((y == null ? void 0 : y.collection) === d) e.schema.tags.push(Object.assign({}, y, {
        default: false
      })), h = y;
      else return y ? i(o, "BAD_COLLECTION_TYPE", `${y.tag} used for ${d} collection, but expects ${y.collection ?? "scalar"}`, true) : i(o, "TAG_RESOLVE_FAILED", `Unresolved tag: ${c}`, true), da(n, e, t, i, c);
    }
    const f = da(n, e, t, i, c, h), w = ((_a3 = h.resolve) == null ? void 0 : _a3.call(h, f, (y) => i(o, "TAG_RESOLVE_FAILED", y), e.options)) ?? f, b = Jt(w) ? w : new Ye(w);
    return b.range = f.range, b.tag = c, (h == null ? void 0 : h.format) && (b.format = h.format), b;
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
    const o = i.mode === ">" ? Ye.BLOCK_FOLDED : Ye.BLOCK_LITERAL, c = e.source ? R0(e.source) : [];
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
    let h = e.indent + i.indent, f = e.offset + i.length, w = 0;
    for (let g = 0; g < d; ++g) {
      const [T, M] = c[g];
      if (M === "" || M === "\r") i.indent === 0 && T.length > h && (h = T.length);
      else {
        T.length < h && t(f + T.length, "MISSING_CHAR", "Block scalars with more-indented leading empty lines must use an explicit indentation indicator"), i.indent === 0 && (h = T.length), w = g, h === 0 && !n.atRoot && t(f, "BAD_INDENT", "Block scalar values in collections must be indented");
        break;
      }
      f += T.length + M.length + 1;
    }
    for (let g = c.length - 1; g >= d; --g) c[g][0].length > h && (d = g + 1);
    let b = "", y = "", _ = false;
    for (let g = 0; g < w; ++g) b += c[g][0].slice(h) + `
`;
    for (let g = w; g < d; ++g) {
      let [T, M] = c[g];
      f += T.length + M.length + 1;
      const E = M[M.length - 1] === "\r";
      if (E && (M = M.slice(0, -1)), M && T.length < h) {
        const x = `Block scalar lines must not be less indented than their ${i.indent ? "explicit indentation indicator" : "first line"}`;
        t(f - M.length - (E ? 2 : 1), "BAD_INDENT", x), T = "";
      }
      o === Ye.BLOCK_LITERAL ? (b += y + T.slice(h) + M, y = `
`) : T.length > h || M[0] === "	" ? (y === " " ? y = `
` : !_ && y === `
` && (y = `

`), b += y + T.slice(h) + M, y = `
`, _ = true) : M === "" ? y === `
` ? b += `
` : y = `
` : (b += y + M, y = " ", _ = false);
    }
    switch (i.chomp) {
      case "-":
        break;
      case "+":
        for (let g = d; g < c.length; ++g) b += `
` + c[g][0].slice(h);
        b[b.length - 1] !== `
` && (b += `
`);
        break;
      default:
        b += `
`;
    }
    const S = r + i.length + e.source.length;
    return {
      value: b,
      type: o,
      comment: i.comment,
      range: [
        r,
        S,
        S
      ]
    };
  }
  function C0({ offset: n, props: e }, t, r) {
    if (e[0].type !== "block-scalar-header") return r(e[0], "IMPOSSIBLE", "Block scalar header not found"), null;
    const { source: i } = e[0], o = i[0];
    let c = 0, d = "", h = -1;
    for (let y = 1; y < i.length; ++y) {
      const _ = i[y];
      if (!d && (_ === "-" || _ === "+")) d = _;
      else {
        const S = Number(_);
        !c && S ? c = S : h === -1 && (h = n + y);
      }
    }
    h !== -1 && r(h, "UNEXPECTED_TOKEN", `Block scalar header includes extra characters: ${i}`);
    let f = false, w = "", b = i.length;
    for (let y = 1; y < e.length; ++y) {
      const _ = e[y];
      switch (_.type) {
        case "space":
          f = true;
        case "newline":
          b += _.source.length;
          break;
        case "comment":
          t && !f && r(_, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters"), b += _.source.length, w = _.source.substring(1);
          break;
        case "error":
          r(_, "UNEXPECTED_TOKEN", _.message), b += _.source.length;
          break;
        default: {
          const S = `Unexpected token in block scalar header: ${_.type}`;
          r(_, "UNEXPECTED_TOKEN", S);
          const g = _.source;
          g && typeof g == "string" && (b += g.length);
        }
      }
    }
    return {
      mode: o,
      indent: c,
      chomp: d,
      comment: w,
      length: b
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
    const f = (y, _, S) => t(r + y, _, S);
    switch (i) {
      case "scalar":
        d = Ye.PLAIN, h = L0(o, f);
        break;
      case "single-quoted-scalar":
        d = Ye.QUOTE_SINGLE, h = O0(o, f);
        break;
      case "double-quoted-scalar":
        d = Ye.QUOTE_DOUBLE, h = F0(o, f);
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
    const w = r + o.length, b = cs(c, w, e, t);
    return {
      value: h,
      type: d,
      comment: b.comment,
      range: [
        r,
        w,
        b.offset
      ]
    };
  }
  function L0(n, e) {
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
  function O0(n, e) {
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
    const { value: i, type: o, comment: c, range: d } = e.type === "block-scalar" ? M0(n, e, r) : I0(e, n.options.strict, r), h = t ? n.directives.tagName(t.source, (b) => r(t, "TAG_RESOLVE_FAILED", b)) : null;
    let f;
    n.options.stringKeys && n.atKey ? f = n.schema[tr] : h ? f = B0(n.schema, i, h, t, r) : e.type === "scalar" ? f = $0(n, i, e, r) : f = n.schema[tr];
    let w;
    try {
      const b = f.resolve(i, (y) => r(t ?? e, "TAG_RESOLVE_FAILED", y), n.options);
      w = Nt(b) ? b : new Ye(b);
    } catch (b) {
      const y = b instanceof Error ? b.message : String(b);
      r(t ?? e, "TAG_RESOLVE_FAILED", y), w = new Ye(i);
    }
    return w.range = d, w.source = i, o && (w.type = o), h && (w.tag = h), f.format && (w.format = f.format), c && (w.comment = c), w;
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
        const h = e.tagString(c.tag), f = e.tagString(d.tag), w = `Value may be parsed as either ${h} or ${f}`;
        o(i, "TAG_RESOLVE_FAILED", w, true);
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
    composeEmptyNode: Fl
  };
  function Nd(n, e, t, r) {
    const i = n.atKey, { spaceBefore: o, comment: c, anchor: d, tag: h } = t;
    let f, w = true;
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
        } catch (b) {
          const y = b instanceof Error ? b.message : String(b);
          r(e, "RESOURCE_EXHAUSTION", y);
        }
        break;
      default: {
        const b = e.type === "error" ? e.message : `Unsupported token (type: ${e.type})`;
        r(e, "UNEXPECTED_TOKEN", b), w = false;
      }
    }
    return f ?? (f = Fl(n, e.offset, void 0, null, t, r)), d && f.anchor === "" && r(d, "BAD_ALIAS", "Anchor cannot be an empty string"), i && n.options.stringKeys && (!Nt(f) || typeof f.value != "string" || f.tag && f.tag !== "tag:yaml.org,2002:str") && r(h ?? e, "NON_STRING_KEY", "With stringKeys, all keys must be strings"), o && (f.spaceBefore = true), c && (e.type === "scalar" && e.source === "" ? f.comment = c : f.commentBefore = c), n.options.keepSourceTokens && w && (f.srcToken = e), f;
  }
  function Fl(n, e, t, r, { spaceBefore: i, comment: o, anchor: c, tag: d, end: h }, f) {
    const w = {
      type: "scalar",
      offset: W0(e, t, r),
      indent: -1,
      source: ""
    }, b = Fd(n, w, d, f);
    return c && (b.anchor = c.source.substring(1), b.anchor === "" && f(c, "BAD_ALIAS", "Anchor cannot be an empty string")), i && (b.spaceBefore = true), o && (b.comment = o, b.range[2] = h), b;
  }
  function H0({ options: n }, { offset: e, source: t, end: r }, i) {
    const o = new kl(t.substring(1));
    o.source === "" && i(e, "BAD_ALIAS", "Alias cannot be an empty string"), o.source.endsWith(":") && i(e + t.length - 1, "BAD_ALIAS", "Alias ending in : is ambiguous", true);
    const c = e + t.length, d = cs(r, c, n.strict, i);
    return o.range = [
      e,
      c,
      d.offset
    ], d.comment && (o.comment = d.comment), o;
  }
  function V0(n, e, { offset: t, start: r, value: i, end: o }, c) {
    const d = Object.assign({
      _directives: e
    }, n), h = new ls(void 0, d), f = {
      atKey: false,
      atRoot: true,
      directives: h.directives,
      options: h.options,
      schema: h.schema
    }, w = bi(r, {
      indicator: "doc-start",
      next: i ?? (o == null ? void 0 : o[0]),
      offset: t,
      onError: c,
      parentIndent: 0,
      startOnNewline: true
    });
    w.found && (h.directives.docStart = true, i && (i.type === "block-map" || i.type === "block-seq") && !w.hasNewline && c(w.end, "MISSING_CHAR", "Block collection cannot start on same line with directives-end marker")), h.contents = i ? Nd(f, i, w, c) : Fl(f, w.end, r, null, w, c);
    const b = h.contents.range[2], y = cs(o, b, false, c);
    return y.comment && (h.comment = y.comment), h.range = [
      t,
      b,
      y.offset
    ], h;
  }
  function Li(n) {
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
        const c = Li(t);
        o ? this.warnings.push(new x0(c, r, i)) : this.errors.push(new Ui(c, r, i));
      }, this.directives = new kn({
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
            const o = Li(e);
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
          const t = e.source ? `${e.message}: ${JSON.stringify(e.source)}` : e.message, r = new Ui(Li(e), "UNEXPECTED_TOKEN", t);
          this.atDirectives || !this.doc ? this.errors.push(r) : this.doc.errors.push(r);
          break;
        }
        case "doc-end": {
          if (!this.doc) {
            const r = "Unexpected doc-end without preceding document";
            this.errors.push(new Ui(Li(e), "UNEXPECTED_TOKEN", r));
            break;
          }
          this.doc.directives.docEnd = true;
          const t = cs(e.end, e.offset + e.source.length, this.doc.options.strict, this.onError);
          if (this.decorate(this.doc, true), t.comment) {
            const r = this.doc.comment;
            this.doc.comment = r ? `${r}
${t.comment}` : t.comment;
          }
          this.doc.range[2] = t.offset;
          break;
        }
        default:
          this.errors.push(new Ui(Li(e), "UNEXPECTED_TOKEN", `Unsupported token ${e.type}`));
      }
    }
    *end(e = false, t = -1) {
      if (this.doc) this.decorate(this.doc, true), yield this.doc, this.doc = null;
      else if (e) {
        const r = Object.assign({
          _directives: this.directives
        }, this.options), i = new ls(void 0, r);
        this.atDirectives && this.onError(t, "MISSING_CHAR", "Missing directives-end indicator line"), i.range = [
          0,
          t,
          t
        ], this.decorate(i, false), yield i;
      }
    }
  }
  const Dd = "\uFEFF", Ud = "", Bd = "", Ka = "";
  function q0(n) {
    switch (n) {
      case Dd:
        return "byte-order-mark";
      case Ud:
        return "doc-mode";
      case Bd:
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
  const Hc = new Set("0123456789ABCDEFabcdef"), j0 = new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"), Cs = new Set(",[]{}"), G0 = new Set(` ,[]{}
\r	`), fa = (n) => !n || G0.has(n);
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
          return yield* this.pushUntil(fa), "flow";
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
      return yield Ka, yield* this.pushToIndex(e + 1, true), yield* this.parseLineStart();
    }
    *parsePlainScalar() {
      const e = this.flowLevel > 0;
      let t = this.pos - 1, r = this.pos - 1, i;
      for (; i = this.buffer[++r]; ) if (i === ":") {
        const o = this.buffer[r + 1];
        if (jn(o) || e && Cs.has(o)) break;
        t = r;
      } else if (jn(i)) {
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
          if (jn(t) || e && Cs.has(t)) return e ? this.flowKey && (this.flowKey = false) : this.indentNext = this.indentValue + 1, (yield* this.pushCount(1)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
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
  function xr(n, e) {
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
  function Yc(n) {
    if (n.start.type === "flow-seq-start") for (const e of n.items) e.sep && !e.value && !xr(e.start, "explicit-key-ind") && !xr(e.sep, "map-value-ind") && (e.key && (e.value = e.key), delete e.key, $d(e.value) ? e.value.end ? Array.prototype.push.apply(e.value.end, e.sep) : e.value.end = e.sep : Array.prototype.push.apply(e.start, e.sep), delete e.sep);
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
            else if (xr(t.sep, "map-value-ind")) this.stack.push({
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
            else if ($d(t.key) && !xr(t.sep, "newline")) {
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
            else if (xr(t.start, "newline")) Object.assign(t, {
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
            }) : xr(t.sep, "map-value-ind") ? this.stack.push({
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
                if (!t.explicitKey && t.sep && !xr(t.sep, "newline")) {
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
          t.value || xr(t.start, "seq-item-ind") ? e.items.push({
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
      c.errors.push(new Ui(d.range.slice(0, 2), "MULTIPLE_DOCS", "Source contains multiple documents; please use YAML.parseAllDocuments()"));
      break;
    }
    return r && t && (c.errors.forEach($c(n, t)), c.warnings.forEach($c(n, t))), c;
  }
  function mi(n, e, t) {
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
    return is(n) && !r ? n.toString(t) : new ls(n, r, t).toString(t);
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
    for (const [_, S] of n) {
      const g = t.encode(_), T = tw(S), M = new Uint8Array(30 + g.length), E = new DataView(M.buffer);
      E.setUint32(0, 67324752, true), E.setUint16(4, 20, true), E.setUint16(6, 2048, true), E.setUint16(8, 0, true), E.setUint16(10, r, true), E.setUint16(12, i, true), E.setUint32(14, T, true), E.setUint32(18, S.length, true), E.setUint32(22, S.length, true), E.setUint16(26, g.length, true), M.set(g, 30);
      const C = new Uint8Array(46 + g.length), x = new DataView(C.buffer);
      x.setUint32(0, 33639248, true), x.setUint16(4, 20, true), x.setUint16(6, 20, true), x.setUint16(8, 2048, true), x.setUint16(10, 0, true), x.setUint16(12, r, true), x.setUint16(14, i, true), x.setUint32(16, T, true), x.setUint32(20, S.length, true), x.setUint32(24, S.length, true), x.setUint16(28, g.length, true), x.setUint32(42, d, true), C.set(g, 46), o.push(M, S), c.push(C), d += M.length + S.length;
    }
    const h = c.reduce((_, S) => _ + S.length, 0), f = new Uint8Array(22), w = new DataView(f.buffer);
    w.setUint32(0, 101010256, true), w.setUint16(8, n.length, true), w.setUint16(10, n.length, true), w.setUint32(12, h, true), w.setUint32(16, d, true);
    const b = new Uint8Array(d + h + f.length);
    let y = 0;
    for (const _ of [
      ...o,
      ...c,
      f
    ]) b.set(_, y), y += _.length;
    return b;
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
      const h = e.getUint16(i + 10, true), f = e.getUint32(i + 20, true), w = e.getUint16(i + 28, true), b = e.getUint16(i + 30, true), y = e.getUint16(i + 32, true), _ = e.getUint32(i + 42, true), S = o.decode(n.subarray(i + 46, i + 46 + w)), g = _ + 30 + e.getUint16(_ + 26, true) + e.getUint16(_ + 28, true), T = n.subarray(g, g + f);
      S.endsWith("/") || (h === 0 ? c.set(S, T.slice()) : h === 8 && c.set(S, await iw(T))), i += 46 + w + b + y;
    }
    return c;
  }
  const zd = "MICROPOLIS-GAME.yml", Hd = "city.cty", Vd = "city.mop", Yd = 27120, ow = `# MICROPOLIS-GAME.yml: a Micropolis game, saved with everything about how it was being played.
# It is an instance of the micropolis-game skill (skills/micropolis-game in MicropolisCore): the
# city is city.cty, the standard SimCity file any SimCity plays; city.mop adds each tile's tile
# set. Recorded play, snapshots and the journal go in the folders this file names.
`, aw = (n) => ow + Ja(n, {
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
  const ha = (n, e, t = []) => rw(lw(n, e, t));
  async function pa(n) {
    var _a3, _b2;
    if (!Wd(n)) return {
      game: null,
      city: n,
      files: /* @__PURE__ */ new Map()
    };
    const e = await sw(n), t = e.get(zd), r = t ? mi(new TextDecoder().decode(t)) : null, i = e.get(((_a3 = r == null ? void 0 : r.city) == null ? void 0 : _a3.tiles) ?? Vd) ?? e.get(((_b2 = r == null ? void 0 : r.city) == null ? void 0 : _b2.file) ?? Hd) ?? null;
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
  ], xo = (n) => zs.find((e) => e.id === n) ?? null;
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
  function qc(n) {
    const e = parseInt(n.slice(1), 16), t = e >> 16 & 255, r = e >> 8 & 255, i = e & 255;
    return (255 << 24 | i << 16 | r << 8 | t) >>> 0;
  }
  const Za = "micropolis-map-overlay";
  function dw() {
    var _a3, _b2;
    try {
      return ((_b2 = xo((_a3 = globalThis.localStorage) == null ? void 0 : _a3.getItem(Za))) == null ? void 0 : _b2.id) ?? "";
    } catch {
      return "";
    }
  }
  const or = Ft({
    id: dw()
  });
  function Qa(n) {
    var _a3;
    or.id = ((_a3 = xo(n)) == null ? void 0 : _a3.id) ?? "";
    try {
      or.id ? localStorage.setItem(Za, or.id) : localStorage.removeItem(Za);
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
  ], fw = (n) => typeof n == "string" && qd.includes(n), jd = "micropolis-stack", si = 220, hw = 640;
  function el() {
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
    const e = el();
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
  const Xd = (n) => Math.round(Math.max(si, Math.min(hw, n))), pw = 40, mw = 2e3, Kd = (n) => Math.round(Math.max(pw, Math.min(mw, n)));
  function gw() {
    var _a3;
    try {
      const n = (_a3 = globalThis.localStorage) == null ? void 0 : _a3.getItem(jd);
      return n ? Gd(JSON.parse(n)) : el();
    } catch {
      return el();
    }
  }
  const mt = Ft(gw()), oo = Ft({
    panel: null,
    at: 0
  });
  function qr() {
    var _a3;
    try {
      (_a3 = globalThis.localStorage) == null ? void 0 : _a3.setItem(jd, JSON.stringify(mt));
    } catch {
    }
  }
  function Nl(n) {
    return mt.entries.find((e) => e.panel === n);
  }
  function ao(n, e) {
    const t = Nl(n);
    t && (t.open = e, qr());
  }
  function vw(n) {
    const e = Nl(n);
    e && ao(n, !e.open);
  }
  function tl(n, e) {
    const t = mt.entries.findIndex((r) => r.panel === n);
    if (t < 0) return -1;
    for (let r = t + e; r >= 0 && r < mt.entries.length; r += e) if (mt.entries[r].open) return r;
    return -1;
  }
  function jc(n, e) {
    const t = mt.entries.findIndex((o) => o.panel === n), r = tl(n, e);
    if (t < 0 || r < 0) return;
    const [i] = mt.entries.splice(t, 1);
    mt.entries.splice(r, 0, i), qr();
  }
  function ji(n, e) {
    const t = Nl(n);
    t && (e === null ? delete t.height : t.height = Kd(e), qr());
  }
  function Gc(n, e) {
    const t = mt.entries.findIndex((i) => i.panel === n);
    if (t < 0) return;
    const [r] = mt.entries.splice(t, 1);
    e === "top" ? mt.entries.unshift(r) : mt.entries.push(r), qr();
  }
  function ga(n) {
    mt.shown = n, qr();
  }
  function Is(n) {
    mt.width = Xd(n), qr();
  }
  function Qi(n) {
    mt.shown = true, ao(n, true), oo.panel = n, oo.at = Date.now();
  }
  const yw = () => JSON.stringify(mt, null, 2);
  function ww(n) {
    const e = Gd(JSON.parse(n));
    Object.assign(mt, e), qr();
  }
  const bw = "Micropolis City - Don Hopkins' Web Edition";
  function Xc(n, e = crypto.randomUUID(), t) {
    var _a3;
    const r = q, i = (_a3 = r.simulator) == null ? void 0 : _a3.micropolis, o = r.mapCamera, c = {
      ...o ? {
        view: {
          panX: va(o.panX),
          panY: va(o.panY),
          zoom: va(o.zoom, 4)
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
      text: Xi(h.index),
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
  const va = (n, e = 2) => Math.round(n * 10 ** e) / 10 ** e;
  function _w(n) {
    const e = n.ui ?? {}, t = q.simulator;
    if (e.panels) try {
      ww(JSON.stringify(e.panels));
    } catch {
    }
    e.tool_palette && (e.tool_palette.shown !== Xt.shown && Ds(), ii(e.tool_palette.width ?? null)), typeof e.tile_set == "number" && t && (t.setTileSet(e.tile_set), hu(e.tile_set)), e.overlay !== void 0 && Qa(e.overlay ?? ""), e.tool && Tt.setActiveTool(e.tool), e.speed && Si(e.speed).id === e.speed && Bt.dispatch(`sim.speed.${e.speed}`, {
      source: "panel"
    }), typeof e.paused == "boolean" && t && t.setPaused(e.paused), e.view && q.setMapCamera(e.view);
  }
  var Sw = ne('<li class="svelte-1m9rd6u"><button type="button" role="option" title="Click to see it; double-click to load it"><span class="city-name svelte-1m9rd6u"> </span> <span class="facts svelte-1m9rd6u"> </span></button></li>'), kw = ne("<dt>Score</dt><dd> </dd>", 1), xw = ne("<dt>Level</dt><dd> </dd>", 1), Tw = ne("<dt>Speed</dt><dd> </dd>", 1), Ew = ne("<dt>Tile set</dt><dd> </dd>", 1), Aw = ne("<dt>Overlay</dt><dd> </dd>", 1), Pw = ne("<dt>Messages</dt><dd> </dd>", 1), Mw = ne("<!> <!> <!> <!> <!> <!>", 1), Cw = ne('<div class="detail svelte-1m9rd6u"><dl class="rows"><dt>Saved</dt> <dd> </dd> <!></dl> <div class="buttons svelte-1m9rd6u"><button type="button" class="primary svelte-1m9rd6u">Load</button> <button type="button" class="svelte-1m9rd6u">Overwrite</button> <button type="button" class="svelte-1m9rd6u">Download</button> <button type="button" class="danger svelte-1m9rd6u">Delete</button></div></div>'), Rw = ne('<ul class="saved svelte-1m9rd6u" role="listbox" aria-label="Saved games"></ul> <!>', 1), Iw = ne('<p class="none">No games saved yet.</p>'), Lw = ne("<option> </option>"), Ow = ne("<option> </option>"), Fw = ne('<option>Load scenario or city\u2026</option><optgroup label="Scenarios"></optgroup><hr/><optgroup label="Cities"></optgroup>', 1), Nw = ne('<p class="note svelte-1m9rd6u" role="status"> </p>'), Dw = ne('<div data-panel-body="city"><section class="group"><h3 class="group-title">This city</h3> <div class="indent stack svelte-1m9rd6u"><label class="name-row svelte-1m9rd6u"><span>Name:</span> <input type="text" class="svelte-1m9rd6u"/></label> <div class="buttons svelte-1m9rd6u"><button type="button" class="primary svelte-1m9rd6u" title="Save the game in this browser, as a new saved game">Save in browser</button> <button type="button" title="The city as a standard .cty file, which any SimCity plays" class="svelte-1m9rd6u">Download City</button> <button type="button" title="The whole game as a zip: the city, the panels, the view and the rest, as you have it now" class="svelte-1m9rd6u">Download Game</button> <button type="button" class="svelte-1m9rd6u">Open file\u2026</button></div> <input type="file" accept=".cty,.mop,.zip,application/zip,application/octet-stream" hidden=""/></div></section> <section class="group"><h3 class="group-title">Saved in this browser</h3> <!></section> <section class="group"><h3 class="group-title">Start over</h3> <div class="indent stack svelte-1m9rd6u"><select aria-label="Load scenario or city" class="svelte-1m9rd6u"><!></select> <button type="button" class="svelte-1m9rd6u">New random city</button></div></section> <!></div>');
  function Uw(n, e) {
    St(e, true);
    let t = K(Ft([])), r = K(""), i = K(null), o = K(null), c = K("");
    const d = () => q.attachedSimulator, h = se(() => {
      var _a3;
      return (((_a3 = d()) == null ? void 0 : _a3.cityFileNames) ?? []).map((re) => {
        const de = re.split("/").pop().replace(/\.cty$/, ""), J = de.startsWith("scenario_"), Ze = de.replace(/^scenario_/, "").replace(/_/g, " ").replace(/\b\w/g, (ot) => ot.toUpperCase());
        return {
          path: re,
          name: Ze,
          scenario: J
        };
      }).sort((re, de) => Number(de.scenario) - Number(re.scenario) || re.name.localeCompare(de.name));
    }), f = se(() => a(h).filter((re) => re.scenario)), w = se(() => a(h).filter((re) => !re.scenario));
    async function b() {
      try {
        O(t, await Wy(), true);
      } catch {
        O(i, "This browser will not keep cities.");
      }
    }
    Pr(() => {
      b(), O(r, q.cityName || "", true);
    });
    function y(re, de) {
      const J = d();
      J && (de && J.micropolis && J.micropolis.setCityName(de), J.syncMapViews(), J.render(), q.syncFromEngine(), q.poke.bumpMap(), O(r, q.cityName || a(r), true), O(i, `Loaded ${re}.`));
    }
    let _ = null;
    const S = () => a(r).trim() || q.cityName || "My City";
    function g() {
      const re = S(), de = Xc(re, _ == null ? void 0 : _.id, _);
      return _ = de, de;
    }
    function T(re, de) {
      const J = new Set(a(t).filter((ut) => ut.id !== de).map((ut) => ut.name.toLowerCase()));
      if (!J.has(re.toLowerCase())) return re;
      const Ze = re.replace(/\s+\d+$/, "");
      let ot = 2;
      for (; J.has(`${Ze} ${ot}`.toLowerCase()); ) ot++;
      return `${Ze} ${ot}`;
    }
    async function M(re) {
      const de = d();
      if (!(de == null ? void 0 : de.micropolis) || !de.micropolisengine) return;
      const J = de.micropolis, Ze = re ? re.name : T(S()), ot = {
        ...g(),
        name: Ze
      }, ut = await zy({
        ...re ? {
          id: re.id
        } : {},
        name: Ze,
        year: q.cityYear,
        month: q.cityMonth,
        population: Number(J.cityPop),
        funds: Number(J.totalFunds),
        bytes: ha(ot, Us(de.micropolisengine, J))
      });
      O(i, re ? `Saved over ${Ze}.` : `Saved ${Ze} in this browser.`, true), await b(), await D(ut.id);
    }
    const E = () => M();
    let C = K(null), x = K(null);
    const R = se(() => a(t).find((re) => re.id === a(C)) ?? null);
    async function D(re) {
      O(C, re, true), O(x, null);
      const de = await oa(re);
      !de || a(C) !== re || O(x, de.game ? mi(de.game) : (await pa(de.bytes)).game, true);
    }
    async function j() {
      var _a3;
      if (!a(C)) return;
      const re = (_a3 = a(R)) == null ? void 0 : _a3.name;
      await Hy(a(C)), O(C, null), O(x, null), await b(), O(i, `Deleted ${re}.`);
    }
    async function $(re) {
      const de = d(), J = await oa(re);
      if (!(de == null ? void 0 : de.micropolis) || !de.micropolisengine || !J) return;
      const Ze = await pa(J.bytes), ot = Ze.game ?? (J.game ? mi(J.game) : null);
      if (!Ze.city || !Va(de.micropolisengine, de.micropolis, Ze.city)) {
        O(i, `Could not load ${J.name}.`);
        return;
      }
      y(J.name, J.name), te(ot);
    }
    function te(re) {
      _ = re, re && _w(re);
    }
    async function ue(re) {
      const de = await oa(re);
      de && (Wd(de.bytes) ? Es(de.bytes, ma(de.name)) : Es(ha(de.game ? mi(de.game) : Xc(de.name), de.bytes), ma(de.name)));
    }
    function Y() {
      const re = d();
      !(re == null ? void 0 : re.micropolis) || !re.micropolisengine || Es(Us(re.micropolisengine, re.micropolis).slice(0, Yd), Vy(S()));
    }
    function G() {
      const re = d();
      !(re == null ? void 0 : re.micropolis) || !re.micropolisengine || Es(ha(g(), Us(re.micropolisengine, re.micropolis)), ma(S()));
    }
    async function Z(re) {
      var _a3;
      const de = d();
      if (!re || !(de == null ? void 0 : de.micropolis) || !de.micropolisengine) return;
      let J;
      try {
        J = await pa(new Uint8Array(await re.arrayBuffer()));
      } catch {
        O(i, `${re.name} is not a city or a game.`);
        return;
      }
      const Ze = ((_a3 = J.game) == null ? void 0 : _a3.name) ?? re.name.replace(/(\.micropolis)?\.(zip|cty|mop)$/i, "").replace(/[_-]+/g, " ");
      if (!J.city || !Va(de.micropolisengine, de.micropolis, J.city)) {
        O(i, `${re.name} is not a city or a game.`);
        return;
      }
      y(re.name, Ze), te(J.game);
    }
    function pe(re) {
      const de = d();
      if (!(de == null ? void 0 : de.micropolis) || !re) return;
      const J = a(h).find((ot) => ot.path === re), Ze = J ? J.scenario ? `the ${J.name} scenario` : J.name : re;
      _ = null, de.micropolis.loadCity(re) ? y(Ze, J == null ? void 0 : J.name) : O(i, `Could not load ${re}.`), O(c, "");
    }
    async function me() {
      _ = null, await Bt.dispatch("city.generate-random", {
        source: "panel"
      }), y("a new random city");
    }
    var Me = Dw(), _e = L(Me), Oe = I(L(_e), 2), be = L(Oe), Le = I(L(be), 2);
    rn(Le), P(be);
    var Q = I(be, 2), W = L(Q), z = I(W, 2), le = I(z, 2), ye = I(le, 2);
    P(Q);
    var Re = I(Q, 2);
    hn(Re, (re) => O(o, re), () => a(o)), P(Oe), P(_e);
    var Ne = I(_e, 2), we = I(L(Ne), 2);
    {
      var We = (re) => {
        var de = Rw(), J = rt(de);
        st(J, 21, () => a(t), (ut) => ut.id, (ut, V) => {
          var fe = Sw(), Te = L(fe);
          let $e;
          var it = L(Te), nt = L(it, true);
          P(it);
          var qe = I(it, 2), Rt = L(qe);
          P(qe), P(Te), P(fe), oe((qt, $t, Vt) => {
            $e = lt(Te, 1, "open svelte-1m9rd6u", null, $e, {
              selected: a(C) === a(V).id
            }), he(Te, "aria-selected", a(C) === a(V).id), ie(nt, a(V).name), ie(Rt, `${qt ?? ""} \xB7 pop. ${$t ?? ""} \xB7 ${Vt ?? ""}`);
          }, [
            () => bl(a(V).month, a(V).year),
            () => Vi(a(V).population),
            () => kr(a(V).funds)
          ]), ae("click", Te, () => D(a(V).id)), ae("dblclick", Te, () => $(a(V).id)), H(ut, fe);
        }), P(J);
        var Ze = I(J, 2);
        {
          var ot = (ut) => {
            var V = Cw(), fe = L(V), Te = I(L(fe), 2), $e = L(Te, true);
            P(Te);
            var it = I(Te, 2);
            {
              var nt = (Xe) => {
                const at = se(() => a(x));
                var Ln = Mw(), pn = rt(Ln);
                {
                  var mn = (dt) => {
                    var Se = kw(), Wt = I(rt(Se)), sn = L(Wt, true);
                    P(Wt), oe((tn) => ie(sn, tn), [
                      () => Vi(a(at).city.score)
                    ]), H(dt, Se);
                  };
                  Ee(pn, (dt) => {
                    a(at).city.score !== void 0 && dt(mn);
                  });
                }
                var Ke = I(pn, 2);
                {
                  var cn = (dt) => {
                    var Se = xw(), Wt = I(rt(Se)), sn = L(Wt, true);
                    P(Wt), oe((tn) => ie(sn, tn), [
                      () => {
                        var _a3;
                        return ((_a3 = eo.find((tn) => tn.value === a(at).city.level)) == null ? void 0 : _a3.label) ?? a(at).city.level;
                      }
                    ]), H(dt, Se);
                  };
                  Ee(Ke, (dt) => {
                    a(at).city.level !== void 0 && dt(cn);
                  });
                }
                var gn = I(Ke, 2);
                {
                  var en = (dt) => {
                    var Se = Tw(), Wt = I(rt(Se)), sn = L(Wt);
                    P(Wt), oe((tn) => ie(sn, `${tn ?? ""}${a(at).ui.paused ? ", paused" : ""}`), [
                      () => Si(a(at).ui.speed).label
                    ]), H(dt, Se);
                  };
                  Ee(gn, (dt) => {
                    var _a3;
                    ((_a3 = a(at).ui) == null ? void 0 : _a3.speed) && dt(en);
                  });
                }
                var bn = I(gn, 2);
                {
                  var vn = (dt) => {
                    var Se = Ew(), Wt = I(rt(Se)), sn = L(Wt, true);
                    P(Wt), oe(() => {
                      var _a3;
                      return ie(sn, ((_a3 = Gn[a(at).ui.tile_set]) == null ? void 0 : _a3.label) ?? a(at).ui.tile_set);
                    }), H(dt, Se);
                  };
                  Ee(bn, (dt) => {
                    var _a3;
                    ((_a3 = a(at).ui) == null ? void 0 : _a3.tile_set) !== void 0 && dt(vn);
                  });
                }
                var Wn = I(bn, 2);
                {
                  var nr = (dt) => {
                    var Se = Aw(), Wt = I(rt(Se)), sn = L(Wt, true);
                    P(Wt), oe((tn) => ie(sn, tn), [
                      () => {
                        var _a3;
                        return ((_a3 = xo(a(at).ui.overlay)) == null ? void 0 : _a3.label) ?? a(at).ui.overlay;
                      }
                    ]), H(dt, Se);
                  };
                  Ee(Wn, (dt) => {
                    var _a3;
                    ((_a3 = a(at).ui) == null ? void 0 : _a3.overlay) && dt(nr);
                  });
                }
                var pr = I(Wn, 2);
                {
                  var _n = (dt) => {
                    var Se = Pw(), Wt = I(rt(Se)), sn = L(Wt, true);
                    P(Wt), oe((tn) => ie(sn, tn), [
                      () => Vi(a(at).messages.length)
                    ]), H(dt, Se);
                  };
                  Ee(pr, (dt) => {
                    var _a3;
                    ((_a3 = a(at).messages) == null ? void 0 : _a3.length) && dt(_n);
                  });
                }
                H(Xe, Ln);
              };
              Ee(it, (Xe) => {
                a(x) && Xe(nt);
              });
            }
            P(fe);
            var qe = I(fe, 2), Rt = L(qe), qt = I(Rt, 2), $t = I(qt, 2), Vt = I($t, 2);
            P(qe), P(V), oe((Xe) => {
              ie($e, Xe), he(qt, "title", `Save the game as it is now over ${a(R).name ?? ""}`);
            }, [
              () => new Date(a(R).savedAt).toLocaleString()
            ]), ae("click", Rt, () => $(a(R).id)), ae("click", qt, () => M(a(R))), ae("click", $t, () => ue(a(R).id)), ae("click", Vt, j), H(ut, V);
          };
          Ee(Ze, (ut) => {
            a(R) && ut(ot);
          });
        }
        H(re, de);
      }, Je = (re) => {
        var de = Iw();
        H(re, de);
      };
      Ee(we, (re) => {
        a(t).length ? re(We) : re(Je, -1);
      });
    }
    P(Ne);
    var ct = I(Ne, 2), gt = I(L(ct), 2), Ge = L(gt);
    tp(Ge, () => {
      var re = L(Ge), de = Fw(), J = rt(de);
      J.value = J.__value = "";
      var Ze = I(J);
      st(Ze, 21, () => a(f), (ut) => ut.path, (ut, V) => {
        var fe = Lw(), Te = L(fe, true);
        P(fe);
        var $e = {};
        oe(() => {
          ie(Te, a(V).name), $e !== ($e = a(V).path) && (fe.value = (fe.__value = a(V).path) ?? "");
        }), H(ut, fe);
      }), P(Ze);
      var ot = I(Ze, 2);
      st(ot, 21, () => a(w), (ut) => ut.path, (ut, V) => {
        var fe = Ow(), Te = L(fe, true);
        P(fe);
        var $e = {};
        oe(() => {
          ie(Te, a(V).name), $e !== ($e = a(V).path) && (fe.value = (fe.__value = a(V).path) ?? "");
        }), H(ut, fe);
      }), P(ot), H(re, de);
    });
    var ze = I(Ge, 2);
    P(gt), P(ct);
    var He = I(ct, 2);
    {
      var Et = (re) => {
        var de = Nw(), J = L(de, true);
        P(de), oe(() => ie(J, a(i))), H(re, de);
      };
      Ee(He, (re) => {
        a(i) && re(Et);
      });
    }
    P(Me), oe(() => he(Le, "placeholder", q.cityName || "My City")), np(Le, () => a(r), (re) => O(r, re)), ae("click", W, E), ae("click", z, Y), ae("click", le, G), ae("click", ye, () => {
      var _a3;
      return (_a3 = a(o)) == null ? void 0 : _a3.click();
    }), ae("change", Re, (re) => {
      var _a3;
      return Z((_a3 = re.currentTarget.files) == null ? void 0 : _a3[0]);
    }), ae("change", Ge, () => pe(a(c))), Qh(Ge, () => a(c), (re) => O(c, re)), ae("click", ze, me), H(n, Me), kt();
  }
  Qt([
    "click",
    "change",
    "dblclick"
  ]);
  const gi = {
    helicopter: 2,
    monster: 5,
    tornado: 6
  }, Bw = {
    21: gi.monster,
    22: gi.tornado,
    41: gi.helicopter
  }, $w = (n) => Bw[n.index] ?? null, Jd = (n) => n.important || up.has(n.index), Ww = (n) => du.has(n.index), Oi = () => q.messageLog.filter(Jd), wr = Ft({
    at: null
  }), Dn = {
    get list() {
      return Oi();
    },
    get index() {
      const n = Oi().length;
      return wr.at === null ? n - 1 : Math.min(wr.at, n - 1);
    },
    get current() {
      return Oi()[this.index] ?? null;
    },
    get following() {
      return wr.at === null;
    },
    previous() {
      const n = this.index;
      n > 0 && (wr.at = n - 1);
    },
    next() {
      const n = this.index, e = Oi().length;
      wr.at = n + 1 >= e - 1 ? null : n + 1;
    },
    newest() {
      wr.at = null;
    },
    hold(n) {
      n >= 0 && (wr.at = n);
    },
    show(n) {
      const e = Oi();
      for (let t = e.length - 1; t >= 0; t--) if (e[t].index === n) return wr.at = t === e.length - 1 ? null : t, true;
      return false;
    }
  };
  var zw = ne('<button type="button" class="svelte-1dqtq2z"> </button>'), Hw = ne('<div data-panel-body="disasters"><section class="group"><h3 class="group-title">Do not click!</h3> <div class="indent buttons svelte-1dqtq2z"></div></section> <label class="check svelte-1dqtq2z"><input type="checkbox"/> Disasters also happen on their own</label></div>');
  function Vw(n, e) {
    St(e, true);
    const t = se(() => {
      var _a3;
      q.optionsRevision;
      const b = (_a3 = q.attachedSimulator) == null ? void 0 : _a3.micropolis;
      return b ? Du.disasters.get(b) : false;
    }), r = {
      monster: 21,
      tornado: 22
    };
    async function i(b) {
      var _a3;
      const y = await Bt.dispatch(`disaster.${b}`, {
        source: "panel"
      });
      if (y.handled !== false) {
        const _ = q.messageX, S = q.messageY;
        _ >= 0 && S >= 0 && q.panMapTo(_, S, true), Qi("notice");
        return;
      }
      if ((_a3 = y.data) == null ? void 0 : _a3.busy) {
        Mm(), r[b] !== void 0 && Dn.show(r[b]) && Qi("notice"), Tt.setLastToolFeedback(y.message ?? null);
        return;
      }
      y.message && (Cu(), Tt.setLastToolFeedback(y.message));
    }
    async function o(b) {
      await Bt.dispatch("options.set", {
        source: "panel",
        args: {
          option: "disasters",
          on: b
        }
      }), q.bumpOptions();
    }
    var c = Hw(), d = L(c), h = I(L(d), 2);
    st(h, 21, () => Bu, (b) => b.id, (b, y) => {
      var _ = zw(), S = L(_, true);
      P(_), oe(() => ie(S, a(y).label)), ae("click", _, () => i(a(y).id)), H(b, _);
    }), P(h), P(d);
    var f = I(d, 2), w = L(f);
    rn(w), Cn(), P(f), P(c), oe(() => On(w, a(t))), ae("change", w, (b) => o(b.currentTarget.checked)), H(n, c), kt();
  }
  Qt([
    "click",
    "change"
  ]);
  var Yw = ne('<label class="check svelte-1kbrrw1"><input type="checkbox"/> <span> </span></label>'), qw = ne("<option> </option>"), jw = ne('<label class="check svelte-1kbrrw1"><input type="radio" name="game-level"/> </label>'), Gw = ne('<div data-panel-body="options"><section class="group"><h3 class="group-title">Options</h3> <div class="indent list svelte-1kbrrw1"></div></section> <section class="group"><h3 class="group-title">Tile set</h3> <div class="indent"><select aria-label="Tile set" class="svelte-1kbrrw1"></select> <span class="keys svelte-1kbrrw1"><kbd class="svelte-1kbrrw1">-</kbd> <kbd class="svelte-1kbrrw1">=</kbd></span></div></section> <section class="group"><h3 class="group-title">Game level</h3> <div class="indent levels svelte-1kbrrw1" role="radiogroup" aria-label="Game level"></div></section></div>');
  function Xw(n, e) {
    St(e, true);
    const t = se(() => {
      var _a3;
      q.optionsRevision, q.gameLevel;
      const S = (_a3 = q.attachedSimulator) == null ? void 0 : _a3.micropolis;
      return {
        on: Object.fromEntries(Qs.map((g) => [
          g.id,
          S ? g.get(S) : false
        ])),
        level: q.gameLevel
      };
    });
    async function r(S, g) {
      await Bt.dispatch("options.set", {
        source: "panel",
        args: {
          option: S,
          on: g
        }
      }), q.bumpOptions();
    }
    async function i(S) {
      await Bt.dispatch("options.level", {
        source: "panel",
        args: {
          level: S.toLowerCase()
        }
      }), q.syncFromEngine();
    }
    var o = Gw(), c = L(o), d = I(L(c), 2);
    st(d, 21, () => Qs, (S) => S.id, (S, g) => {
      var T = Yw(), M = L(T);
      rn(M);
      var E = I(M, 2), C = L(E, true);
      P(E), P(T), oe(() => {
        he(T, "title", a(g).about), On(M, a(t).on[a(g).id]), ie(C, a(g).label);
      }), ae("change", M, (x) => r(a(g).id, x.currentTarget.checked)), H(S, T);
    }), P(d), P(c);
    var h = I(c, 2), f = I(L(h), 2), w = L(f);
    st(w, 21, () => Gn, (S) => S.id, (S, g) => {
      var T = qw(), M = L(T, true);
      P(T);
      var E = {};
      oe(() => {
        ie(M, a(g).label), E !== (E = a(g).id) && (T.value = (T.__value = a(g).id) ?? "");
      }), H(S, T);
    }), P(w);
    var b;
    lo(w), Cn(2), P(f), P(h);
    var y = I(h, 2), _ = I(L(y), 2);
    st(_, 21, () => eo, (S) => S.value, (S, g) => {
      var T = jw(), M = L(T);
      rn(M);
      var E = I(M);
      P(T), oe(() => {
        On(M, a(t).level === a(g).value), ie(E, ` ${a(g).label ?? ""}`);
      }), ae("change", M, () => i(a(g).label)), H(S, T);
    }), P(_), P(y), P(o), oe(() => {
      var _a3, _b2, _c2;
      b !== (b = (_a3 = Gn[q.tileSet]) == null ? void 0 : _a3.id) && (w.value = (w.__value = (_b2 = Gn[q.tileSet]) == null ? void 0 : _b2.id) ?? "", es(w, (_c2 = Gn[q.tileSet]) == null ? void 0 : _c2.id));
    }), ae("change", w, (S) => void Bt.dispatch("tile-set.set", {
      source: "panel",
      args: {
        set: S.currentTarget.value
      }
    })), H(n, o), kt();
  }
  Qt([
    "change"
  ]);
  var Kw = ne("<span> </span>"), Jw = ne('<div data-panel-body="speed"><section class="group"><h3 class="group-title">Speed</h3> <label class="indent speed svelte-pp38xc"><span class="name"> </span> <span class="rate svelte-pp38xc" title="Simulation steps a second"> </span> <kbd title="Its key" class="svelte-pp38xc"> </kbd> <input type="range" min="0" step="1" class="svelte-pp38xc"/> <span class="notches svelte-pp38xc" aria-hidden="true"></span></label></section> <label class="pause svelte-pp38xc"><input type="checkbox"/> Pause <kbd class="svelte-pp38xc">0</kbd></label></div>');
  function Zw(n, e) {
    St(e, true);
    const t = se(() => Si(q.speedId)), r = se(() => Nr.indexOf(a(t))), i = (C) => {
      const x = Nr[C];
      x && x.id !== q.speedId && Bt.dispatch(`sim.speed.${x.id}`, {
        source: "panel"
      });
    }, o = () => void Bt.dispatch("sim.toggle-pause", {
      source: "panel"
    });
    var c = Jw(), d = L(c), h = I(L(d), 2), f = L(h), w = L(f, true);
    P(f);
    var b = I(f, 2), y = L(b);
    P(b);
    var _ = I(b, 2), S = L(_, true);
    P(_);
    var g = I(_, 2);
    rn(g);
    var T = I(g, 2);
    st(T, 23, () => Nr, (C) => C.id, (C, x, R) => {
      var D = Kw();
      let j;
      var $ = L(D, true);
      P(D), oe(() => {
        he(D, "title", a(x).label), j = lt(D, 1, "svelte-pp38xc", null, j, {
          on: a(R) === a(r)
        }), ie($, a(x).key);
      }), H(C, D);
    }), P(T), P(h), P(d);
    var M = I(d, 2), E = L(M);
    rn(E), Cn(2), P(M), P(c), oe((C) => {
      ie(w, a(t).label), ie(y, `${C ?? ""} steps/s`), ie(S, a(t).key), he(g, "max", Nr.length - 1), Hr(g, a(r)), he(g, "aria-valuetext", a(t).label), On(E, q.simPaused);
    }, [
      () => Math.round(cu(a(t)))
    ]), ae("input", g, (C) => i(Number(C.currentTarget.value))), ae("change", E, o), H(n, c), kt();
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
  var rb = ne("<dt> </dt> <dd> </dd>", 1), ib = ne('<dl class="rows"></dl>'), sb = ne('<p class="none">No complaints yet.</p>'), ob = ne('<div data-panel-body="evaluation"><section class="group"><h3 class="group-title">Public opinion</h3> <p class="question indent">Is the mayor doing a good job?</p> <dl class="rows"><dt>Yes</dt> <dd> </dd> <dt>No</dt> <dd> </dd></dl></section> <section class="group"><h3 class="group-title">Worst problems</h3> <!></section> <section class="group"><h3 class="group-title">Statistics</h3> <dl class="rows"><dt>Population</dt> <dd> </dd> <dt>Net migration</dt> <dd> </dd> <dt>Assessed value</dt> <dd> </dd> <dt>Category</dt> <dd> </dd> <dt>Game level</dt> <dd> </dd></dl></section> <section class="group"><h3 class="group-title">Score</h3> <dl class="rows"><dt>Overall</dt> <dd> </dd> <dt>Annual change</dt> <dd> </dd></dl></section></div>');
  function ab(n, e) {
    St(e, true);
    const t = se(nb);
    var r = ob(), i = L(r), o = I(L(i), 4), c = I(L(o), 2), d = L(c);
    P(c);
    var h = I(c, 4), f = L(h);
    P(h), P(o), P(i);
    var w = I(i, 2), b = I(L(w), 2);
    {
      var y = (Oe) => {
        var be = ib();
        st(be, 21, () => a(t).problems, (Le) => Le.name, (Le, Q) => {
          var W = rb(), z = rt(W), le = L(z, true);
          P(z);
          var ye = I(z, 2), Re = L(ye);
          P(ye), oe(() => {
            ie(le, a(Q).name), ie(Re, `${a(Q).percent ?? ""}%`);
          }), H(Le, W);
        }), P(be), H(Oe, be);
      }, _ = (Oe) => {
        var be = sb();
        H(Oe, be);
      };
      Ee(b, (Oe) => {
        a(t).problems.length ? Oe(y) : Oe(_, -1);
      });
    }
    P(w);
    var S = I(w, 2), g = I(L(S), 2), T = I(L(g), 2), M = L(T, true);
    P(T);
    var E = I(T, 4);
    let C;
    var x = L(E, true);
    P(E);
    var R = I(E, 4), D = L(R, true);
    P(R);
    var j = I(R, 4), $ = L(j, true);
    P(j);
    var te = I(j, 4), ue = L(te, true);
    P(te), P(g), P(S);
    var Y = I(S, 2), G = I(L(Y), 2), Z = I(L(G), 2), pe = L(Z, true);
    P(Z);
    var me = I(Z, 4);
    let Me;
    var _e = L(me, true);
    P(me), P(G), P(Y), P(r), oe((Oe, be, Le, Q, W) => {
      ie(d, `${a(t).yes ?? ""}%`), ie(f, `${a(t).no ?? ""}%`), ie(M, Oe), C = lt(E, 1, "", null, C, {
        positive: a(t).migration > 0,
        negative: a(t).migration < 0
      }), ie(x, be), ie(D, Le), ie($, a(t).cityClass), ie(ue, a(t).gameLevel), ie(pe, Q), Me = lt(me, 1, "", null, Me, {
        positive: a(t).scoreChange > 0,
        negative: a(t).scoreChange < 0
      }), ie(_e, W);
    }, [
      () => Vi(a(t).population),
      () => Oc(a(t).migration),
      () => kr(a(t).assessedValue),
      () => Vi(a(t).score),
      () => Oc(a(t).scoreChange)
    ]), H(n, r), kt();
  }
  const nl = [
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
    for (const o of nl) {
      const c = e.getHistorySeries(o.type, cb[n]);
      t.set(o.id, c.slice().reverse());
    }
    const r = Math.max(...Jc.flatMap((o) => t.get(o))), i = r > 128 ? 128 / r : 1;
    return nl.map((o) => {
      const c = Jc.includes(o.id) ? i : 1;
      return {
        info: o,
        values: t.get(o.id).map((d) => Math.max(0, Math.min(255, d * c)) / 256)
      };
    });
  }
  var db = ne('<label class="svelte-13wj123"><input type="radio" name="graph-scale"/> </label>'), fb = Zn('<line x1="0" stroke="#a0a0a0" stroke-width="0.5" vector-effect="non-scaling-stroke"></line>'), hb = Zn('<polyline fill="none" stroke-width="2" vector-effect="non-scaling-stroke"></polyline>'), pb = ne('<label class="key svelte-13wj123"><input type="checkbox"/> <span class="swatch svelte-13wj123"></span> </label>'), mb = ne('<div class="graph svelte-13wj123" data-panel-body="graph"><div class="scales svelte-13wj123" role="radiogroup" aria-label="Time span"></div> <svg preserveAspectRatio="none" role="img" aria-label="City history graph" class="svelte-13wj123"><rect fill="#bfbfbf"></rect><!><!></svg> <div role="separator" aria-orientation="horizontal" aria-label="Make the graph taller or shorter" title="Drag to make the graph taller or shorter; double-click for its own height"></div> <div class="legend svelte-13wj123"></div></div>');
  function gb(n, e) {
    St(e, true);
    let t = K(false);
    function r(C) {
      if (C.button !== 0) return;
      const x = C.currentTarget, R = x.closest(".body");
      if (!R) return;
      C.preventDefault(), x.setPointerCapture(C.pointerId), O(t, true);
      const D = C.clientY, j = R.getBoundingClientRect().height, $ = (ue) => ji("graph", j + (ue.clientY - D)), te = () => {
        O(t, false), x.removeEventListener("pointermove", $), x.removeEventListener("pointerup", te), x.removeEventListener("pointercancel", te);
      };
      x.addEventListener("pointermove", $), x.addEventListener("pointerup", te), x.addEventListener("pointercancel", te);
    }
    let i = K("ten"), o = Ft({
      res: true,
      com: true,
      ind: true,
      money: true,
      crime: true,
      pollution: true
    });
    const c = se(() => ub(a(i))), d = 240, h = 128;
    function f(C) {
      const x = C.length > 1 ? d / (C.length - 1) : d;
      return C.map((R, D) => `${(D * x).toFixed(1)},${(h - R * h).toFixed(1)}`).join(" ");
    }
    var w = mb(), b = L(w);
    st(b, 21, () => Object.entries(lb), ([C, x]) => C, (C, x) => {
      var R = se(() => Wh(a(x), 2));
      let D = () => a(R)[0], j = () => a(R)[1];
      var $ = db(), te = L($);
      rn(te);
      var ue = I(te);
      P($), oe(() => {
        Hr(te, D()), On(te, a(i) === D()), ie(ue, ` ${j() ?? ""}`);
      }), ae("change", te, () => O(i, D(), true)), H(C, $);
    }), P(b);
    var y = I(b, 2);
    he(y, "viewBox", "0 0 240 128");
    var _ = L(y);
    he(_, "width", d), he(_, "height", h);
    var S = I(_);
    st(S, 16, () => [
      0.25,
      0.5,
      0.75
    ], (C) => C, (C, x) => {
      var R = fb();
      he(R, "x2", d), oe(() => {
        he(R, "y1", h * x), he(R, "y2", h * x);
      }), H(C, R);
    });
    var g = I(S);
    st(g, 17, () => a(c), (C) => C.info.id, (C, x) => {
      var R = In(), D = rt(R);
      {
        var j = ($) => {
          var te = hb();
          oe((ue) => {
            he(te, "points", ue), he(te, "stroke", a(x).info.colour);
          }, [
            () => f(a(x).values)
          ]), H($, te);
        };
        Ee(D, ($) => {
          o[a(x).info.id] && $(j);
        });
      }
      H(C, R);
    }), P(y);
    var T = I(y, 2);
    let M;
    var E = I(T, 2);
    st(E, 21, () => nl, (C) => C.id, (C, x) => {
      var R = pb(), D = L(R);
      rn(D);
      var j = I(D, 2);
      let $;
      var te = I(j);
      P(R), oe(() => {
        On(D, o[a(x).id]), $ = Ot(j, "", $, {
          background: a(x).colour
        }), ie(te, ` ${a(x).label ?? ""}`);
      }), ae("change", D, (ue) => o[a(x).id] = ue.currentTarget.checked), H(C, R);
    }), P(E), P(w), oe(() => M = lt(T, 1, "split svelte-13wj123", null, M, {
      active: a(t)
    })), ae("pointerdown", T, r), ae("dblclick", T, () => ji("graph", null)), H(n, w), kt();
  }
  Qt([
    "change",
    "pointerdown",
    "dblclick"
  ]);
  var vb = ne('<button type="button" class="text place svelte-61lacj" title="Go there"> </button>'), yb = ne('<span class="text svelte-61lacj"> </span>'), wb = ne('<li><span class="when svelte-61lacj"> </span> <!></li>'), bb = ne('<ol class="svelte-61lacj"></ol>'), _b = ne('<p class="none svelte-61lacj">No messages yet.</p>'), Sb = ne('<div class="messages svelte-61lacj" data-panel-body="messages"><!></div>');
  function kb(n, e) {
    St(e, true);
    const t = se(() => [
      ...q.messageLog
    ].reverse());
    var r = Sb(), i = L(r);
    {
      var o = (d) => {
        var h = bb();
        st(h, 23, () => a(t), (f, w) => a(t).length - w, (f, w) => {
          var b = wb();
          let y;
          var _ = L(b), S = L(_, true);
          P(_);
          var g = I(_, 2);
          {
            var T = (E) => {
              var C = vb(), x = L(C, true);
              P(C), oe((R) => ie(x, R), [
                () => Xi(a(w).index)
              ]), ae("click", C, () => q.panMapTo(a(w).x, a(w).y, true)), H(E, C);
            }, M = (E) => {
              var C = yb(), x = L(C, true);
              P(C), oe((R) => ie(x, R), [
                () => Xi(a(w).index)
              ]), H(E, C);
            };
            Ee(g, (E) => {
              a(w).x >= 0 && a(w).y >= 0 ? E(T) : E(M, -1);
            });
          }
          P(b), oe((E) => {
            y = lt(b, 1, "svelte-61lacj", null, y, {
              important: a(w).important
            }), ie(S, E);
          }, [
            () => bl(a(w).month, a(w).year)
          ]), H(f, b);
        }), P(h), H(d, h);
      }, c = (d) => {
        var h = _b();
        H(d, h);
      };
      Ee(i, (d) => {
        a(t).length ? d(o) : d(c, -1);
      });
    }
    P(r), H(n, r), kt();
  }
  Qt([
    "click"
  ]);
  const xb = "" + new URL("../assets/tilessm.CqZprp4v.png", import.meta.url).href;
  var Tb = ne("<option> </option>"), Eb = ne('<span class="swatch svelte-6tafd5" title="Falling"></span>'), Ab = ne('<span class="swatch svelte-6tafd5" title="More of it, more of these pixels"></span> <!>', 1), Pb = ne('<div data-panel-body="map" class="map-panel svelte-6tafd5"><label class="choose svelte-6tafd5"><span>Overlay:</span> <button type="button" class="pie-button svelte-6tafd5" title="Choose an overlay from a pie menu" aria-label="Choose an overlay from a pie menu">\u{1F967}</button> <select class="svelte-6tafd5"><option>None</option><!></select> <!></label> <div class="map svelte-6tafd5" role="img" aria-label="The whole city; press or drag to move the map there"><canvas></canvas> <canvas class="over svelte-6tafd5"></canvas></div></div> <!>', 1);
  function Mb(n, e) {
    St(e, true);
    const t = zi({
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
    let r = K(null), i = K(true);
    function o(V) {
      V.preventDefault(), V.currentTarget.setPointerCapture(V.pointerId), O(i, true), O(r, {
        x: V.clientX,
        y: V.clientY
      }, true);
    }
    function c(V) {
      if (V.key !== "Enter" && V.key !== " ") return;
      V.preventDefault();
      const fe = V.currentTarget.getBoundingClientRect();
      O(i, false), O(r, {
        x: fe.left + fe.width / 2,
        y: fe.top + fe.height / 2
      }, true);
    }
    function d(V, fe) {
      O(r, null), pl(), typeof (fe == null ? void 0 : fe.action) == "string" && Qa(fe.action);
    }
    function h() {
      O(r, null), ml();
    }
    const f = 3, w = 1023, b = 250, y = 100;
    let _ = K(null), S = K(null), g = K(null), T = K(120), M = K(100), E = K(Ft({
      left: 0,
      top: 0,
      width: 0,
      height: 0
    }));
    const C = se(() => xo(or.id));
    let x = null, R = 0, D = null;
    async function j() {
      const V = new Image();
      V.src = xb, await V.decode();
      const fe = document.createElement("canvas");
      fe.width = V.width, fe.height = V.height;
      const Te = fe.getContext("2d");
      Te.drawImage(V, 0, 0);
      const $e = new Uint32Array(Te.getImageData(0, 0, V.width, V.height).data.buffer);
      R = Math.floor(V.height / f), x = new Uint32Array(R * f * f);
      for (let it = 0; it < R; it++) for (let nt = 0; nt < f; nt++) for (let qe = 0; qe < f; qe++) x[it * 9 + nt * f + qe] = $e[(it * f + nt) * V.width + qe];
    }
    function $() {
      const V = q.memory.mapU16, fe = q.memory.bounds();
      if (!V || !fe || !x || !a(S)) return;
      (fe.w !== a(T) || fe.h !== a(M)) && (O(T, fe.w, true), O(M, fe.h, true));
      const Te = a(T) * f, $e = a(M) * f;
      (!D || D.width !== Te || D.height !== $e) && (D = new ImageData(Te, $e));
      const it = new Uint32Array(D.data.buffer);
      for (let nt = 0; nt < a(T); nt++) for (let qe = 0; qe < a(M); qe++) {
        let Rt = V[nt * a(M) + qe] & w;
        Rt >= R && (Rt = 0);
        const qt = Rt * 9, $t = qe * f * Te + nt * f;
        for (let Vt = 0; Vt < f; Vt++) for (let Xe = 0; Xe < f; Xe++) it[$t + Vt * Te + Xe] = x[qt + Vt * f + Xe];
      }
      (a(S).width !== Te || a(S).height !== $e) && (a(S).width = Te, a(S).height = $e, te()), a(S).getContext("2d").putImageData(D, 0, 0);
    }
    function te() {
      if (!a(_) || !a(S) || !a(g) || !a(S).width) return;
      const V = a(_).getBoundingClientRect(), fe = Math.min(V.width / a(S).width, V.height / a(S).height), Te = a(S).width * fe, $e = a(S).height * fe;
      O(E, {
        left: (V.width - Te) / 2,
        top: (V.height - $e) / 2,
        width: Te,
        height: $e
      }, true), O(_e, fe < 1);
      const it = window.devicePixelRatio || 1, nt = Math.max(1, Math.round(Te * it)), qe = Math.max(1, Math.round($e * it));
      (a(g).width !== nt || a(g).height !== qe) && (a(g).width = nt, a(g).height = qe), Me();
    }
    let ue = null, Y = null, G = null, Z = 2654435769;
    function pe() {
      return Z ^= Z << 13, Z ^= Z >>> 17, Z ^= Z << 5, (Z >>> 0) / 4294967296;
    }
    function me() {
      var _a3;
      const V = (_a3 = q.simulator) == null ? void 0 : _a3.micropolis;
      if (!a(C) || !(V == null ? void 0 : V.getDataMap)) {
        ue = null;
        return;
      }
      const fe = V.getDataMap(a(C).which);
      (fe == null ? void 0 : fe.data) && (Y = {
        data: [],
        blockSize: fe.blockSize,
        width: fe.width,
        height: fe.height
      }, ue = cw(a(C), fe));
    }
    function Me() {
      if (!a(g) || !a(g).width) return;
      const V = a(g).getContext("2d"), fe = a(g).width, Te = a(g).height;
      if (V.clearRect(0, 0, fe, Te), a(C) && ue && Y) {
        (!G || G.width !== fe || G.height !== Te) && (G = new ImageData(fe, Te));
        const $t = new Uint32Array(G.data.buffer);
        $t.fill(0);
        const Vt = qc(a(C).color), Xe = qc(a(C).negative ?? a(C).color), at = Y.blockSize, Ln = Y.height, pn = a(T) / fe, mn = a(M) / Te;
        for (let Ke = 0; Ke < Te; Ke++) {
          const cn = Math.floor((Ke + 0.5) * mn / at), gn = Ke * fe;
          for (let en = 0; en < fe; en++) {
            const bn = Math.floor((en + 0.5) * pn / at), vn = ue[bn * Ln + cn];
            vn !== 0 && pe() < Math.abs(vn) * uw && ($t[gn + en] = vn > 0 ? Vt : Xe);
          }
        }
        V.putImageData(G, 0, 0);
      }
      const $e = q.mapView;
      if ($e.w <= 0) return;
      const it = fe / a(T), nt = Te / a(M), qe = window.devicePixelRatio || 1, Rt = ($e.x - $e.w / 2) * it, qt = ($e.y - $e.h / 2) * nt;
      V.lineWidth = 2 * qe, V.strokeStyle = "rgba(0, 0, 0, 0.7)", V.strokeRect(Rt + qe, qt + qe, $e.w * it, $e.h * nt), V.lineWidth = 1.5 * qe, V.strokeStyle = "#ffffff", V.strokeRect(Rt, qt, $e.w * it, $e.h * nt);
    }
    Ct(() => {
      q.mapView, Me();
    }), Ct(() => {
      q.mapRevision, $(), me();
    }), Ct(() => {
      or.id, me(), Me();
    });
    let _e = K(false);
    Ct(() => {
      const V = q.quake;
      if (!(!V.strength || !a(_))) return vl(a(_), V.strength, V.at);
    }), Pr(() => {
      const V = new ResizeObserver(te);
      a(_) && V.observe(a(_));
      let fe = 0, Te = 0;
      return j().then(() => {
        $(), me(), te(), fe = window.setInterval(() => {
          $(), me();
        }, b), Te = window.setInterval(() => {
          a(C) && Me();
        }, y);
      }), () => {
        clearInterval(fe), clearInterval(Te), V.disconnect();
      };
    });
    function Oe(V) {
      if (!a(_) || a(E).width <= 0) return null;
      const fe = a(_).getBoundingClientRect(), Te = (V.clientX - fe.left - a(E).left) / a(E).width * a(T), $e = (V.clientY - fe.top - a(E).top) / a(E).height * a(M);
      return [
        Math.max(0, Math.min(a(T), Te)),
        Math.max(0, Math.min(a(M), $e))
      ];
    }
    function be(V) {
      V.preventDefault();
      const fe = Math.exp(-V.deltaY * (V.deltaMode === 1 ? 0.05 : 15e-4)), Te = Math.max(0.8, Math.min(1.25, fe));
      Bt.dispatch(Te > 1 ? "view.zoom-in" : "view.zoom-out", {
        source: "panel",
        args: {
          factor: Te
        }
      });
    }
    let Le = false;
    function Q(V) {
      const fe = Oe(V);
      fe && q.panMapTo(fe[0], fe[1]);
    }
    function W(V) {
      var _a3;
      V.button === 0 && (Le = true, (_a3 = a(_)) == null ? void 0 : _a3.setPointerCapture(V.pointerId), Q(V));
    }
    function z(V) {
      Le && Q(V);
    }
    function le(V) {
      var _a3;
      Le = false, (_a3 = a(_)) == null ? void 0 : _a3.releasePointerCapture(V.pointerId);
    }
    var ye = Pb(), Re = rt(ye), Ne = L(Re), we = I(L(Ne), 2), We = I(we, 2), Je = L(We);
    Je.value = Je.__value = "";
    var ct = I(Je);
    st(ct, 17, () => zs, (V) => V.id, (V, fe) => {
      var Te = Tb(), $e = L(Te, true);
      P(Te);
      var it = {};
      oe(() => {
        ie($e, a(fe).label), it !== (it = a(fe).id) && (Te.value = (Te.__value = a(fe).id) ?? "");
      }), H(V, Te);
    }), P(We);
    var gt;
    lo(We);
    var Ge = I(We, 2);
    {
      var ze = (V) => {
        var fe = Ab(), Te = rt(fe);
        let $e;
        var it = I(Te, 2);
        {
          var nt = (qe) => {
            var Rt = Eb();
            let qt;
            oe(() => qt = Ot(Rt, "", qt, {
              background: a(C).negative
            })), H(qe, Rt);
          };
          Ee(it, (qe) => {
            a(C).negative && qe(nt);
          });
        }
        oe(() => $e = Ot(Te, "", $e, {
          background: a(C).color
        })), H(V, fe);
      };
      Ee(Ge, (V) => {
        a(C) && V(ze);
      });
    }
    P(Ne);
    var He = I(Ne, 2);
    let Et;
    var re = L(He);
    let de;
    hn(re, (V) => O(S, V), () => a(S));
    var J = I(re, 2);
    let Ze;
    hn(J, (V) => O(g, V), () => a(g)), P(He), hn(He, (V) => O(_, V), () => a(_)), P(Re);
    var ot = I(Re, 2);
    {
      var ut = (V) => {
        wl(V, {
          get pie() {
            return t;
          },
          get at() {
            return a(r);
          },
          get pressed() {
            return a(i);
          },
          onchoose: d,
          oncancel: h,
          onhighlight: (fe, Te) => hl(Te)
        });
      };
      Ee(ot, (V) => {
        a(r) && V(ut);
      });
    }
    oe(() => {
      gt !== (gt = or.id) && (We.value = (We.__value = or.id) ?? "", es(We, or.id)), Et = Ot(He, "", Et, {
        "aspect-ratio": `${a(T) ?? ""} / ${a(M) ?? ""}`
      }), de = lt(re, 1, "city svelte-6tafd5", null, de, {
        shrunk: a(_e)
      }), Ze = Ot(J, "", Ze, {
        left: `${a(E).left ?? ""}px`,
        top: `${a(E).top ?? ""}px`,
        width: `${a(E).width ?? ""}px`,
        height: `${a(E).height ?? ""}px`
      });
    }), ae("pointerdown", we, o), ae("contextmenu", we, (V) => V.preventDefault()), ae("keydown", we, c), ae("change", We, (V) => Qa(V.currentTarget.value)), ae("pointerdown", He, W), ae("pointermove", He, z), ae("pointerup", He, le), Kn("pointercancel", He, le), Kn("wheel", He, be), H(n, ye), kt();
  }
  Qt([
    "pointerdown",
    "contextmenu",
    "keydown",
    "change",
    "pointermove",
    "pointerup"
  ]);
  var Cb = ne('<div class="sprite-smoke svelte-1mg280h"></div>'), Rb = ne('<div class="sprite-sheet svelte-1mg280h"></div>');
  function Zd(n, e) {
    St(e, true);
    const t = se(() => nv(e.viewport, e.instance)), r = se(() => ho(e.instance.packId, e.instance.manifestId)), i = se(() => {
      var _a3, _b2;
      return ((_a3 = a(r)) == null ? void 0 : _a3.frames.find((f) => f.index === e.instance.frame)) ?? ((_b2 = a(r)) == null ? void 0 : _b2.frames[0]);
    }), o = se(() => e.instance.manifestId === gl);
    var c = In(), d = rt(c);
    {
      var h = (f) => {
        var w = In(), b = rt(w);
        {
          var y = (S) => {
            var g = Cb();
            let T;
            oe(() => T = Ot(g, "", T, {
              left: `${a(t).bounds.x + a(t).bounds.w * 0.25}px`,
              top: `${a(t).bounds.y + a(t).bounds.h * 0.25}px`,
              width: `${a(t).bounds.w * 0.5}px`,
              height: `${a(t).bounds.h * 0.5}px`,
              "background-color": e.instance.tint ?? "#ffffff",
              opacity: e.instance.opacity ?? 0.7,
              "z-index": e.instance.zIndex ?? 50
            })), H(S, g);
          }, _ = (S) => {
            var g = Rb();
            let T;
            oe(() => {
              var _a3, _b2;
              return T = Ot(g, "", T, {
                left: `${a(t).bounds.x ?? ""}px`,
                top: `${a(t).bounds.y ?? ""}px`,
                width: `${a(t).bounds.w ?? ""}px`,
                height: `${a(t).bounds.h ?? ""}px`,
                "background-image": `url(${a(r).sheetUrl ?? ""})`,
                "background-position": `-${(((_a3 = a(i)) == null ? void 0 : _a3.atlas.x) ?? 0) * (a(t).bounds.w / a(r).frameWidth)}px -${(((_b2 = a(i)) == null ? void 0 : _b2.atlas.y) ?? 0) * (a(t).bounds.h / a(r).frameHeight)}px`,
                "background-size": `${(a(r).frames.length > 0 ? (a(r).frames[a(r).frames.length - 1].atlas.x + a(r).frameWidth) * (a(t).bounds.w / a(r).frameWidth) : a(t).bounds.w) ?? ""}px ${a(t).bounds.h ?? ""}px`,
                opacity: e.instance.opacity ?? 1,
                "z-index": e.instance.zIndex ?? 10,
                transform: e.instance.heading != null ? `rotate(${e.instance.heading}rad)` : void 0,
                "transform-origin": "center center"
              });
            }), H(S, g);
          };
          Ee(b, (S) => {
            a(o) ? S(y) : S(_, -1);
          });
        }
        H(f, w);
      };
      Ee(d, (f) => {
        a(t) && a(r) && f(h);
      });
    }
    H(n, c), kt();
  }
  var Ib = ne('<div class="head svelte-1qhr7s7"><button type="button" class="step svelte-1qhr7s7" title="Earlier notice">\u2039</button> <span class="count svelte-1qhr7s7"> </span> <button type="button" class="step svelte-1qhr7s7" title="Later notice">\u203A</button> <span class="when svelte-1qhr7s7"> </span></div> <p class="text svelte-1qhr7s7"> </p>', 1), Lb = ne('<p class="none">No notices yet. Disasters and other news show here, with a view of the place.</p>'), Ob = ne('<div class="sprites svelte-1qhr7s7" aria-hidden="true"></div>'), Fb = ne('<span class="follow svelte-1qhr7s7"> </span>'), Nb = ne('<div data-panel-body="notice" class="notice svelte-1qhr7s7"><!> <div><canvas aria-label="A live view of the place; press to take the map there" class="svelte-1qhr7s7"></canvas> <!> <!></div></div>');
  function Db(n, e) {
    St(e, true);
    const t = 16, r = 0, i = {
      23: r,
      42: 9,
      20: 18,
      21: 30,
      22: 30,
      41: 30
    }, o = 24, c = se(() => Dn.current), d = se(() => Dn.list.length), h = se(() => Dn.index), f = se(() => a(c) !== null && a(c).x >= 0 && a(c).y >= 0), w = se(() => a(c) ? $w(a(c)) : null), b = se(() => a(w) === gi.monster ? "the monster" : a(w) === gi.tornado ? "the tornado" : a(w) === gi.helicopter ? "the helicopter" : null);
    let y = K(null), _ = K(null), S = null, g = o, T = K(false);
    Ct(() => {
      const W = a(c) ? i[a(c).index] ?? o : o;
      O(T, W === r), a(T) || (g = W), D(), j();
    });
    let M = {
      x: 0,
      y: 0
    }, E = K(false), C = K(null);
    const x = se(() => a(C) ? Ki() : []);
    function R() {
      if (a(w) === null) return null;
      const W = Ki().find((Re) => Re.id.startsWith(`engine-${a(w)}-`));
      if (!W) return null;
      const z = ho(W.packId, W.manifestId), le = (z == null ? void 0 : z.frameWidth) ?? 0, ye = (z == null ? void 0 : z.frameHeight) ?? 0;
      return [
        (W.worldX - (W.xHot ?? 0) + le / 2) / t,
        (W.worldY - (W.yHot ?? 0) + ye / 2) / t
      ];
    }
    function D() {
      var _a3;
      if (!S || !a(_)) return;
      const W = a(_).getBoundingClientRect();
      if (W.width <= 0 || W.height <= 0) return;
      const z = window.devicePixelRatio || 1;
      if (a(T)) {
        const Re = (_a3 = q.simulator) == null ? void 0 : _a3.micropolisengine, Ne = (Re == null ? void 0 : Re.WORLD_W) ?? 120, we = (Re == null ? void 0 : Re.WORLD_H) ?? 100;
        g = Math.min(W.width / Ne, W.height / we);
      }
      const le = Math.round(W.width * z), ye = Math.round(W.height * z);
      (a(_).width !== le || a(_).height !== ye) && (a(_).width = le, a(_).height = ye), S.setScreenSize(W.width, W.height, z, false), S.zoomTo(g * z / (S.atlasTileWidth * 4)), _r(S, false);
    }
    function j() {
      const W = q.simulator;
      if (!S || !W || !a(f) || !a(c) || !W.syncMapViews()) return;
      S.mapData = W.mapData, S.mopData = W.mopData;
      const z = R();
      O(E, z !== null);
      const le = W.micropolisengine;
      M = z ? {
        x: z[0],
        y: z[1]
      } : a(T) && le ? {
        x: le.WORLD_W / 2,
        y: le.WORLD_H / 2
      } : {
        x: a(c).x + 0.5,
        y: a(c).y + 0.5
      }, S.panTo(M.x, M.y), S.render();
      const ye = a(_).getBoundingClientRect(), Re = g / t, Ne = M.x * t, we = M.y * t;
      O(C, {
        zoom: Re,
        tileWidth: 1,
        tileHeight: 1,
        worldPixelToScreen: ([We, Je]) => [
          (We - Ne) * Re + ye.width / 2,
          (Je - we) * Re + ye.height / 2
        ]
      }, true);
    }
    let $ = Dn.list.length;
    Ct(() => {
      const W = Dn.list;
      W.length > $ && W.slice($).some(Ww) ? Dn.newest() : W.length > $ && Dn.following && Dn.hold($ - 1), $ = W.length;
    }), Ct(() => {
      const W = q.quake;
      if (!(!W.strength || !a(y))) return vl(a(y), W.strength, W.at);
    }), Pr(() => {
      let W = 0, z = 0, le = false;
      const ye = new ResizeObserver(() => {
        D(), j();
      });
      a(y) && ye.observe(a(y));
      let Re = false;
      async function Ne() {
        const We = q.simulator, Je = We == null ? void 0 : We.micropolisengine;
        if (!a(_) || !We || !Je || !We.syncMapViews()) return;
        Re = true;
        const ct = bu(a(_), {
          prefer: [
            "canvas"
          ]
        });
        ct && (await ct.renderer.initialize(a(_), ct.context, We.mapData, We.mopData, Je.WORLD_W, Je.WORLD_H, t, t, [
          $u
        ]), !le && (S = ct.renderer, D()));
      }
      const we = (We) => {
        !S && !Re && Ne(), S && We - z > 50 && (z = We, j()), W = requestAnimationFrame(we);
      };
      return W = requestAnimationFrame(we), () => {
        le = true, cancelAnimationFrame(W), ye.disconnect();
      };
    });
    function te() {
      q.panMapTo(M.x, M.y, true);
    }
    function ue(W) {
      W.preventDefault(), O(T, false), g = Math.max(2, Math.min(64, g * (W.deltaY > 0 ? 0.9 : 1.1))), D(), j();
    }
    var Y = Nb(), G = L(Y);
    {
      var Z = (W) => {
        var z = Ib(), le = rt(z), ye = L(le), Re = I(ye, 2), Ne = L(Re);
        P(Re);
        var we = I(Re, 2), We = I(we, 2), Je = L(We, true);
        P(We), P(le);
        var ct = I(le, 2), gt = L(ct, true);
        P(ct), oe((Ge, ze) => {
          ye.disabled = a(h) <= 0, ie(Ne, `${a(h) + 1} of ${a(d) ?? ""}`), we.disabled = a(h) >= a(d) - 1, ie(Je, Ge), ie(gt, ze);
        }, [
          () => bl(a(c).month, a(c).year),
          () => Xi(a(c).index)
        ]), ae("click", ye, () => Dn.previous()), ae("click", we, () => Dn.next()), H(W, z);
      }, pe = (W) => {
        var z = Lb();
        H(W, z);
      };
      Ee(G, (W) => {
        a(c) ? W(Z) : W(pe, -1);
      });
    }
    var me = I(G, 2);
    let Me;
    var _e = L(me);
    hn(_e, (W) => O(_, W), () => a(_));
    var Oe = I(_e, 2);
    {
      var be = (W) => {
        var z = Ob();
        st(z, 21, () => a(x), (le) => le.id, (le, ye) => {
          Zd(le, {
            get instance() {
              return a(ye);
            },
            get viewport() {
              return a(C);
            }
          });
        }), P(z), H(W, z);
      };
      Ee(Oe, (W) => {
        a(C) && W(be);
      });
    }
    var Le = I(Oe, 2);
    {
      var Q = (W) => {
        var z = Fb(), le = L(z, true);
        P(z), oe((ye) => ie(le, ye), [
          () => a(E) ? `Following ${a(b)}` : `${a(b)[0].toUpperCase()}${a(b).slice(1)} is gone`
        ]), H(W, z);
      };
      Ee(Le, (W) => {
        a(b) && W(Q);
      });
    }
    P(me), hn(me, (W) => O(y, W), () => a(y)), P(Y), oe(() => Me = lt(me, 1, "view svelte-1qhr7s7", null, Me, {
      hidden: !a(f)
    })), ae("pointerdown", _e, te), Kn("wheel", _e, ue), H(n, Y), kt();
  }
  Qt([
    "click",
    "pointerdown"
  ]);
  var Ub = ne("<option> </option>"), Bb = ne('<select class="voice svelte-gb7ov"><option> </option><!></select>');
  function $b(n, e) {
    St(e, true);
    let t = bt(e, "sample", 3, ""), r = bt(e, "yours", 3, false);
    Pr(Yr);
    function i(h) {
      r() ? om(h) : rm(h), speechSynthesis.cancel();
      const f = t() || (r() ? "This is how you will sound." : "This is how the Machine Room will sound.");
      speechSynthesis.speak(r() ? lm(f) : fo(f));
    }
    var o = In(), c = rt(o);
    {
      var d = (h) => {
        var f = Bb(), w = L(f), b = L(w);
        P(w), w.value = w.__value = "";
        var y = I(w);
        st(y, 17, () => _t.voices, (S) => S.voiceURI, (S, g) => {
          var T = Ub(), M = L(T);
          P(T);
          var E = {};
          oe(() => {
            ie(M, `${a(g).name ?? ""}${a(g).localService ? "" : " (online)"}`), E !== (E = a(g).name) && (T.value = (T.__value = a(g).name) ?? "");
          }), H(S, T);
        }), P(f);
        var _;
        lo(f), oe((S) => {
          he(f, "aria-label", r() ? "Your voice" : "Voice"), he(f, "title", r() ? "The voice that says what you type, when the machine reads aloud" : "The voice the Machine Room speaks with, on every page"), ie(b, `Default (${S ?? ""})`), _ !== (_ = r() ? _t.you : _t.name) && (f.value = (f.__value = r() ? _t.you : _t.name) ?? "", es(f, r() ? _t.you : _t.name));
        }, [
          () => r() ? sm() : im()
        ]), ae("change", f, (S) => i(S.currentTarget.value)), H(h, f);
      };
      Ee(c, (h) => {
        _t.voices.length && h(d);
      });
    }
    H(n, o), kt();
  }
  Qt([
    "change"
  ]);
  var Wb = ne('<label class="svelte-1vahjyp"> <input type="range" class="svelte-1vahjyp"/> <output class="svelte-1vahjyp"> </output></label>'), zb = ne('<span class="tone svelte-1vahjyp" role="group" aria-label="Volume, speed and pitch"></span>');
  function Hb(n, e) {
    St(e, false), Pr(Yr);
    const t = Object.keys(Wr);
    function r() {
      const o = speechSynthesis.speaking || speechSynthesis.pending;
      o && speechSynthesis.cancel();
      const c = () => speechSynthesis.speak(fo("This is how the Machine Room will sound."));
      o ? setTimeout(c, 30) : c();
    }
    lu();
    var i = zb();
    st(i, 5, () => t, (o) => o, (o, c) => {
      const d = zh(() => Wr[a(c)]);
      var h = Wb(), f = L(h), w = I(f);
      rn(w);
      var b = I(w, 2), y = L(b, true);
      P(b), P(h), oe((_) => {
        he(h, "title", `${a(d).label ?? ""} of every voice, ${a(d).min ?? ""} to ${a(d).max ?? ""}; ${a(d).normal ?? ""} is normal. Double-click to set it back.`), ie(f, `${a(d).label ?? ""} `), he(w, "min", a(d).min), he(w, "max", a(d).max), he(w, "step", a(d).step), Hr(w, _t[a(c)]), ie(y, _);
      }, [
        () => _t[a(c)].toFixed(2)
      ]), ae("input", w, (_) => gc(a(c), Number(_.currentTarget.value))), ae("change", w, r), ae("dblclick", w, () => {
        gc(a(c), a(d).normal), r();
      }), H(o, h);
    }), P(i), H(n, i), kt();
  }
  Qt([
    "input",
    "change",
    "dblclick"
  ]);
  var Vb = ne('<span class="status svelte-2nsgm5"> </span>'), Yb = ne(`<div class="sound-settings" data-part="sound-settings" data-panel-body="sound" role="group" aria-label="Sound and speech"><section class="group"><h3 class="group-title">Effects</h3> <div class="indent stack svelte-2nsgm5"><label class="check svelte-2nsgm5"><input type="checkbox"/> Play sound effects</label> <label title="Polite Canadian sorrow: off, a refusal is a quiet boop instead"><input type="checkbox"/> Say "Sorry" when a tool can't</label> <label><span>Volume:</span> <input type="range" min="0" max="1" step="0.05" class="svelte-2nsgm5"/></label></div></section> <section class="group"><h3 class="group-title">Speech</h3> <div class="indent stack svelte-2nsgm5"><label class="check svelte-2nsgm5"><input type="checkbox"/> Speak names of tools and pie items</label> <label><span>Disabled items:</span> <input type="range" min="0" max="1" step="0.05" title="How loud the names of items you cannot choose are" class="svelte-2nsgm5"/></label> <fieldset class="source svelte-2nsgm5"><legend class="svelte-2nsgm5">Spoken with:</legend> <label class="check indent svelte-2nsgm5"><input type="radio" name="speech-source" value="custom"/> Recordings, else the synthesizer</label> <label class="check indent svelte-2nsgm5"><input type="radio" name="speech-source" value="synth"/> The synthesizer only</label></fieldset> <div class="try indent svelte-2nsgm5"><button type="button">Try it</button> <!></div></div></section> <section class="group"><h3 class="group-title">Voice</h3> <div class="indent stack voice svelte-2nsgm5"><!> <!></div></section></div>`);
  function qb(n, e) {
    St(e, false), lu();
    var t = Yb(), r = L(t), i = I(L(r), 2), o = L(i), c = L(o);
    rn(c), Cn(), P(o);
    var d = I(o, 2);
    let h;
    var f = L(d);
    rn(f), Cn(), P(d);
    var w = I(d, 2);
    let b;
    var y = I(L(w), 2);
    rn(y), P(w), P(i), P(r);
    var _ = I(r, 2), S = I(L(_), 2), g = L(S), T = L(g);
    rn(T), Cn(), P(g);
    var M = I(g, 2);
    let E;
    var C = I(L(M), 2);
    rn(C), P(M);
    var x = I(M, 2), R = I(L(x), 2), D = L(R);
    rn(D), Cn(), P(R);
    var j = I(R, 2), $ = L(j);
    rn($), Cn(), P(j), P(x);
    var te = I(x, 2), ue = L(te), Y = I(ue, 2);
    {
      var G = (_e) => {
        var Oe = Vb(), be = L(Oe, true);
        P(Oe), oe(() => ie(be, Xn.last)), H(_e, Oe);
      };
      Ee(Y, (_e) => {
        Xn.last && _e(G);
      });
    }
    P(te), P(S), P(_);
    var Z = I(_, 2), pe = I(L(Z), 2), me = L(pe);
    $b(me, {
      sample: "Residential"
    });
    var Me = I(me, 2);
    Hb(Me, {}), P(pe), P(Z), P(t), oe(() => {
      On(c, Pt.effects), h = lt(d, 1, "check svelte-2nsgm5", null, h, {
        off: !Pt.effects
      }), On(f, Pt.sorry), f.disabled = !Pt.effects, b = lt(w, 1, "slider svelte-2nsgm5", null, b, {
        off: !Pt.effects
      }), Hr(y, Pt.volume), y.disabled = !Pt.effects, On(T, Pt.speech), E = lt(M, 1, "slider svelte-2nsgm5", null, E, {
        off: !Pt.speech
      }), Hr(C, Pt.disabledVolume), C.disabled = !Pt.speech, x.disabled = !Pt.speech, On(D, Pt.speechSource === "custom"), On($, Pt.speechSource === "synth"), ue.disabled = !Pt.speech;
    }), ae("change", c, (_e) => Ir({
      effects: _e.currentTarget.checked
    })), ae("change", f, (_e) => Ir({
      sorry: _e.currentTarget.checked
    })), ae("input", y, (_e) => Ir({
      volume: Number(_e.currentTarget.value)
    })), ae("change", T, (_e) => Ir({
      speech: _e.currentTarget.checked
    })), ae("input", C, (_e) => Ir({
      disabledVolume: Number(_e.currentTarget.value)
    })), ae("change", D, () => Ir({
      speechSource: "custom"
    })), ae("change", $, () => Ir({
      speechSource: "synth"
    })), ae("click", ue, function(..._e) {
      _m == null ? void 0 : _m.apply(this, _e);
    }), H(n, t), kt();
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
  var jb = ne('<div class="release svelte-f6d2vr" role="status">Release<br/>to<br/> </div>'), Gb = ne('<button type="button" class="chip svelte-f6d2vr"> </button>'), Xb = ne(`<section data-shake=""><header role="button" tabindex="0" aria-haspopup="menu" title="Press for the panel's pie: up, down, top, bottom, fit, close" class="svelte-f6d2vr"><h2 class="svelte-f6d2vr"> </h2> <button type="button" class="close svelte-f6d2vr" title="Close">\xD7</button></header> <div><!></div> <div class="edge svelte-f6d2vr" role="separator" aria-orientation="horizontal" title="Drag to resize; double-click for its own height"></div></section>`), Kb = ne('<aside><!> <div role="separator" aria-orientation="vertical" aria-label="Resize panels"></div> <nav class="strip svelte-f6d2vr" aria-label="Panels" data-shake=""></nav> <div class="panels svelte-f6d2vr"></div></aside>'), Jb = ne('<div role="separator" aria-orientation="vertical" aria-label="Pull out the panels" title="Pull out the panels"></div> <!> <button type="button" class="toggle svelte-f6d2vr" data-shake=""> </button> <!>', 1);
  function Zb(n, e) {
    St(e, true);
    let t = K(null);
    Ct(() => {
      Ry() && $r(() => Qi("budget"));
    });
    let r = K(null);
    Ct(() => {
      const Y = oo.panel;
      oo.at, Y && au().then(() => {
        var _a3, _b2;
        (_b2 = (_a3 = a(t)) == null ? void 0 : _a3.querySelector(`[data-stack-panel="${Y}"]`)) == null ? void 0 : _b2.scrollIntoView({
          block: "nearest",
          behavior: "smooth"
        }), O(r, Y, true), setTimeout(() => O(r, null), 1200);
      });
    });
    let i = K(null);
    function o(Y) {
      var _a3;
      const G = tl(Y, -1) < 0, Z = tl(Y, 1) < 0, pe = mt.entries.findIndex((Me) => Me.panel === Y), me = (Me, _e, Oe = false, be) => ({
        label: Me,
        action: _e,
        ...be ? {
          about: be
        } : {},
        ...Oe ? {
          disabled: true
        } : {}
      });
      return zi({
        count: 6,
        first: 0,
        clockwise: true,
        label: ya[Y].title
      }, [
        me("Up", "up", G, "Up past the panel above"),
        me("Close", "close", false, "Close this panel"),
        me("Fit", "fit", ((_a3 = mt.entries[pe]) == null ? void 0 : _a3.height) === void 0, "Back to its own height"),
        me("Down", "down", Z, "Down past the panel below"),
        me("Bottom", "bottom", Z, "To the bottom of the stack"),
        me("Top", "top", G, "To the top of the stack")
      ]);
    }
    function c(Y, G) {
      Y.button !== 0 && Y.button !== 2 || Y.target.closest("button") || (Y.preventDefault(), Y.currentTarget.setPointerCapture(Y.pointerId), O(i, {
        id: G,
        pie: o(G),
        at: {
          x: Y.clientX,
          y: Y.clientY
        },
        pressed: true
      }, true));
    }
    function d(Y, G) {
      if (Y.key !== "Enter" && Y.key !== " " || Y.target !== Y.currentTarget) return;
      Y.preventDefault();
      const Z = Y.currentTarget.getBoundingClientRect();
      O(i, {
        id: G,
        pie: o(G),
        at: {
          x: Z.left + Z.width / 2,
          y: Z.top + Z.height / 2
        },
        pressed: false
      }, true);
    }
    function h(Y, G) {
      var _a3;
      const Z = (_a3 = a(i)) == null ? void 0 : _a3.id;
      if (O(i, null), !(!Z || typeof (G == null ? void 0 : G.action) != "string")) switch (pl(), G.action) {
        case "up":
          jc(Z, -1);
          break;
        case "down":
          jc(Z, 1);
          break;
        case "top":
          Gc(Z, "top");
          break;
        case "bottom":
          Gc(Z, "bottom");
          break;
        case "fit":
          ji(Z, null);
          break;
        case "close":
          ao(Z, false);
          break;
      }
    }
    function f() {
      O(i, null), ml();
    }
    function w(Y, G) {
      var _a3;
      const Z = Y.currentTarget, pe = (_a3 = Z.parentElement) == null ? void 0 : _a3.querySelector(".body");
      if (!pe) return;
      Y.preventDefault(), Z.setPointerCapture(Y.pointerId);
      const me = Y.clientY, Me = pe.getBoundingClientRect().height, _e = (be) => ji(G, Me + (be.clientY - me)), Oe = () => {
        Z.removeEventListener("pointermove", _e), Z.removeEventListener("pointerup", Oe);
      };
      Z.addEventListener("pointermove", _e), Z.addEventListener("pointerup", Oe);
    }
    const b = 60, y = 6;
    let _ = K(null), S = K(false);
    function g(Y) {
      O(S, true);
      const G = Y.currentTarget;
      G.setPointerCapture(Y.pointerId);
      const Z = Y.clientX, pe = mt.width, me = pe <= si;
      O(_, me ? "close" : null, true);
      const Me = (Oe) => {
        const be = pe + (Z - Oe.clientX);
        O(_, me ? be > si + y ? null : "close" : be < si - b ? "close" : null, true), Is(be);
      }, _e = () => {
        G.removeEventListener("pointermove", Me), G.removeEventListener("pointerup", _e), G.removeEventListener("pointercancel", _e), a(_) === "close" && (Is(pe), ga(false)), O(_, null), O(S, false);
      };
      G.addEventListener("pointermove", Me), G.addEventListener("pointerup", _e), G.addEventListener("pointercancel", _e);
    }
    function T(Y) {
      const G = Y.target;
      Y.button !== 0 || G !== Y.currentTarget && !G.classList.contains("panels") || (Y.preventDefault(), g(Y));
    }
    function M(Y) {
      if (mt.shown) return;
      O(S, true);
      const G = Y.currentTarget;
      G.setPointerCapture(Y.pointerId);
      const Z = Y.clientX;
      Is(si), ga(true), O(_, "open");
      const pe = (Me) => {
        Is(Math.max(si, Z - Me.clientX));
      }, me = () => {
        G.removeEventListener("pointermove", pe), G.removeEventListener("pointerup", me), G.removeEventListener("pointercancel", me), O(_, null), O(S, false);
      };
      G.addEventListener("pointermove", pe), G.addEventListener("pointerup", me), G.addEventListener("pointercancel", me);
    }
    var E = Jb(), C = rt(E);
    let x;
    var R = I(C, 2);
    {
      var D = (Y) => {
        var G = Kb();
        let Z, pe;
        var me = L(G);
        {
          var Me = (Q) => {
            var W = jb(), z = I(L(W), 4, true);
            P(W), oe(() => ie(z, a(_) === "open" ? "Open" : "Close")), H(Q, W);
          };
          Ee(me, (Q) => {
            a(_) && Q(Me);
          });
        }
        var _e = I(me, 2);
        let Oe;
        var be = I(_e, 2);
        st(be, 21, () => mt.entries, (Q) => Q.panel, (Q, W) => {
          var z = Gb(), le = L(z, true);
          P(z), oe(() => {
            he(z, "aria-pressed", a(W).open), ie(le, ya[a(W).panel].title);
          }), ae("click", z, () => vw(a(W).panel)), H(Q, z);
        }), P(be);
        var Le = I(be, 2);
        st(Le, 23, () => mt.entries, (Q) => Q.panel, (Q, W) => {
          var z = In(), le = rt(z);
          {
            var ye = (Re) => {
              const Ne = se(() => ya[a(W).panel]);
              var we = Xb();
              let We;
              var Je = L(we), ct = L(Je), gt = L(ct, true);
              P(ct);
              var Ge = I(ct, 2);
              P(Je);
              var ze = I(Je, 2);
              let He, Et;
              var re = L(ze);
              Vh(re, () => a(Ne).body, (J, Ze) => {
                Ze(J, {});
              }), P(ze);
              var de = I(ze, 2);
              P(we), oe(() => {
                We = lt(we, 1, "panel svelte-f6d2vr", null, We, {
                  flash: a(r) === a(W).panel
                }), he(we, "data-stack-panel", a(W).panel), he(we, "aria-label", a(Ne).title), he(Je, "aria-label", `${a(Ne).title ?? ""}: panel menu`), ie(gt, a(Ne).title), he(Ge, "aria-label", `Close ${a(Ne).title ?? ""}`), He = lt(ze, 1, "body svelte-f6d2vr", null, He, {
                  sized: a(W).height !== void 0
                }), Et = Ot(ze, "", Et, {
                  height: a(W).height !== void 0 ? `${a(W).height}px` : null
                }), he(de, "aria-label", `Resize ${a(Ne).title ?? ""}`);
              }), ae("pointerdown", Je, (J) => c(J, a(W).panel)), ae("keydown", Je, (J) => d(J, a(W).panel)), ae("contextmenu", Je, (J) => J.preventDefault()), ae("click", Ge, () => ao(a(W).panel, false)), ae("pointerdown", de, (J) => w(J, a(W).panel)), ae("dblclick", de, () => ji(a(W).panel, null)), H(Re, we);
            };
            Ee(le, (Re) => {
              a(W).open && Re(ye);
            });
          }
          H(Q, z);
        }), P(Le), P(G), hn(G, (Q) => O(t, Q), () => a(t)), oe(() => {
          Z = lt(G, 1, "stack svelte-f6d2vr", null, Z, {
            closing: a(_) === "close",
            opening: a(_) === "open"
          }), he(G, "aria-label", `${mt.name ?? ""} panels`), pe = Ot(G, "", pe, {
            width: `${mt.width ?? ""}px`
          }), Oe = lt(_e, 1, "resize svelte-f6d2vr", null, Oe, {
            active: a(S)
          });
        }), ae("pointerdown", G, T), ae("pointerdown", _e, g), H(Y, G);
      };
      Ee(R, (Y) => {
        mt.shown && Y(D);
      });
    }
    var j = I(R, 2), $ = L(j, true);
    P(j);
    var te = I(j, 2);
    {
      var ue = (Y) => {
        wl(Y, {
          get pie() {
            return a(i).pie;
          },
          get at() {
            return a(i).at;
          },
          get pressed() {
            return a(i).pressed;
          },
          onchoose: h,
          oncancel: f,
          onhighlight: (G, Z) => hl(Z)
        });
      };
      Ee(te, (Y) => {
        a(i) && Y(ue);
      });
    }
    oe(() => {
      x = lt(C, 1, "grip svelte-f6d2vr", null, x, {
        active: a(S),
        open: mt.shown
      }), he(j, "aria-expanded", mt.shown), he(j, "title", mt.shown ? "Hide the panels" : "Show the panels"), he(j, "aria-label", mt.shown ? "Hide the panels" : "Show the panels"), ie($, mt.shown ? "\xBB" : "\xAB");
    }), ae("pointerdown", C, M), ae("click", j, () => ga(!mt.shown)), H(n, E), kt();
  }
  Qt([
    "pointerdown",
    "click",
    "keydown",
    "contextmenu",
    "dblclick"
  ]);
  var Qb = ne('<div class="release svelte-1dqac8y" role="status">Release<br/>to<br/> </div>'), e1 = ne('<div class="tool-group-label svelte-1dqac8y"> </div>'), t1 = ne('<button type="button"><span class="tool-key svelte-1dqac8y"> </span> <span class="tool-name svelte-1dqac8y"> </span> <span class="tool-price svelte-1dqac8y"> </span></button>'), n1 = ne("<!> <!>", 1), r1 = ne('<nav aria-label="City tools" data-shake=""><!> <div role="separator" aria-orientation="vertical" aria-label="Resize the tools" title="Drag to resize; double-click for its own width"></div> <h2 class="title svelte-1dqac8y"><button type="button" class="pie-button svelte-1dqac8y" title="The tool pie: every tool, round the pointer. Hold the right button anywhere on the map to pop it up there." aria-label="Open the tool pie">\u{1F967}</button> Tools</h2> <div class="tools svelte-1dqac8y"></div> <a class="support svelte-1dqac8y" href="https://www.patreon.com/DonHopkins" target="_blank" rel="noopener noreferrer" title="Don Hopkins on Patreon: Micropolis is free software"><span aria-hidden="true">\u{1F64F}</span> Please Support<br/>Free Software <span class="heart svelte-1dqac8y" aria-hidden="true">\u2665</span></a> <div class="info svelte-1dqac8y"><a href="/about.html" target="_blank" rel="noopener" class="svelte-1dqac8y">About</a> <a href="/license.html" target="_blank" rel="noopener" class="svelte-1dqac8y">License</a></div></nav>'), i1 = ne('<div role="separator" aria-orientation="vertical" aria-label="Pull out the tools" title="Pull out the tools"></div> <button type="button" class="toggle svelte-1dqac8y" data-shake=""> </button> <!>', 1);
  function s1(n, e) {
    St(e, true);
    function t(E) {
      Tt.setActiveTool(E);
    }
    const r = 4, i = 6;
    let o = K(null), c = K(false), d = K(null);
    function h(E) {
      var _a3;
      O(c, true);
      const C = E.currentTarget;
      C.setPointerCapture(E.pointerId);
      const x = E.clientX, R = Xt.width, D = ((_a3 = a(d)) == null ? void 0 : _a3.getBoundingClientRect().width) ?? Sr, j = D <= Sr + 1;
      O(o, j ? "close" : null, true);
      const $ = (ue) => {
        const Y = D + (ue.clientX - x);
        O(o, j ? Y > Sr + i ? null : "close" : Y < Sr - r ? "close" : null, true), ii(Y);
      }, te = () => {
        C.removeEventListener("pointermove", $), C.removeEventListener("pointerup", te), C.removeEventListener("pointercancel", te), a(o) === "close" && (ii(R), Ds()), O(o, null), O(c, false);
      };
      C.addEventListener("pointermove", $), C.addEventListener("pointerup", te), C.addEventListener("pointercancel", te);
    }
    function f(E) {
      const C = E.target;
      E.button !== 0 || C !== E.currentTarget && !C.classList.contains("tools") || (E.preventDefault(), h(E));
    }
    function w(E) {
      if (Xt.shown) return;
      O(c, true);
      const C = E.currentTarget;
      C.setPointerCapture(E.pointerId);
      const x = E.clientX;
      ii(Sr), Ds(), O(o, "open");
      const R = (j) => {
        ii(Math.max(Sr, j.clientX - x));
      }, D = () => {
        C.removeEventListener("pointermove", R), C.removeEventListener("pointerup", D), C.removeEventListener("pointercancel", D), O(o, null), O(c, false);
      };
      C.addEventListener("pointermove", R), C.addEventListener("pointerup", D), C.addEventListener("pointercancel", D);
    }
    var b = i1(), y = rt(b);
    let _;
    var S = I(y, 2), g = L(S, true);
    P(S);
    var T = I(S, 2);
    {
      var M = (E) => {
        var C = r1();
        let x, R;
        var D = L(C);
        {
          var j = (pe) => {
            var me = Qb(), Me = I(L(me), 4, true);
            P(me), oe(() => ie(Me, a(o) === "open" ? "Open" : "Close")), H(pe, me);
          };
          Ee(D, (pe) => {
            a(o) && pe(j);
          });
        }
        var $ = I(D, 2);
        let te;
        var ue = I($, 2), Y = L(ue);
        Cn(), P(ue);
        var G = I(ue, 2);
        st(G, 21, () => ll, (pe) => pe.id, (pe, me) => {
          var Me = n1(), _e = rt(Me);
          {
            var Oe = (Le) => {
              var Q = e1(), W = L(Q, true);
              P(Q), oe(() => ie(W, a(me).label)), H(Le, Q);
            };
            Ee(_e, (Le) => {
              a(me).label && Le(Oe);
            });
          }
          var be = I(_e, 2);
          st(be, 17, () => a(me).tools, (Le) => Le.id, (Le, Q) => {
            var W = t1();
            let z;
            var le = L(W), ye = L(le, true);
            P(le);
            var Re = I(le, 2), Ne = L(Re, true);
            P(Re);
            var we = I(Re, 2), We = L(we, true);
            P(we), P(W), oe((Je, ct) => {
              z = lt(W, 1, "tool-item svelte-1dqac8y", null, z, {
                active: Tt.activeToolId === a(Q).id
              }), W.disabled = a(Q).disabled, he(W, "title", Je), ie(ye, a(Q).shortcut ? `${a(Q).shortcut}:` : ""), ie(Ne, a(Q).label), ie(We, ct);
            }, [
              () => a(Q).disabled ? `${a(Q).label}: not yet` : `${a(Q).shortcut}: ${Tu(a(Q))}`,
              () => ul(a(Q))
            ]), ae("click", W, () => t(a(Q).id)), H(Le, W);
          }), H(pe, Me);
        }), P(G);
        var Z = I(G, 2);
        Cn(2), P(C), hn(C, (pe) => O(d, pe), () => a(d)), oe(() => {
          x = lt(C, 1, "toolbar svelte-1dqac8y", null, x, {
            closing: a(o) === "close",
            opening: a(o) === "open",
            sized: Xt.width !== null
          }), R = Ot(C, "", R, {
            width: Xt.width !== null ? `${Xt.width}px` : null
          }), te = lt($, 1, "resize svelte-1dqac8y", null, te, {
            active: a(c)
          });
        }), ae("pointerdown", C, f), ae("pointerdown", $, h), ae("dblclick", $, () => ii(null)), ae("pointerdown", Y, (pe) => {
          pe.preventDefault(), pe.currentTarget.setPointerCapture(pe.pointerId), Mc(pe.clientX, pe.clientY);
        }), ae("contextmenu", Y, (pe) => pe.preventDefault()), ae("keydown", Y, (pe) => {
          if (pe.key !== "Enter" && pe.key !== " ") return;
          pe.preventDefault();
          const me = pe.currentTarget.getBoundingClientRect();
          Mc(me.left + me.width / 2, me.top + me.height / 2);
        }), ae("click", Z, function(...pe) {
          Pm == null ? void 0 : Pm.apply(this, pe);
        }), H(E, C);
      };
      Ee(T, (E) => {
        Xt.shown && E(M);
      });
    }
    oe(() => {
      _ = lt(y, 1, "grip svelte-1dqac8y", null, _, {
        active: a(c),
        open: Xt.shown
      }), he(S, "aria-expanded", Xt.shown), he(S, "title", Xt.shown ? "Hide the tools (the tool pie has them all)" : "Show the tools"), he(S, "aria-label", Xt.shown ? "Hide the tools" : "Show the tools"), ie(g, Xt.shown ? "\xAB" : "\xBB");
    }), ae("pointerdown", y, w), ae("click", S, function(...E) {
      Ds == null ? void 0 : Ds.apply(this, E);
    }), H(n, b), kt();
  }
  Qt([
    "pointerdown",
    "click",
    "dblclick",
    "contextmenu",
    "keydown"
  ]);
  var o1 = ne('<span class="coords svelte-zc36ri"> </span>'), a1 = ne('<div data-shake="" aria-live="polite" role="status"><button type="button" class="open svelte-zc36ri" title="Show in the side panel"><span class="message-text svelte-zc36ri"> </span> <!></button></div>');
  function l1(n, e) {
    St(e, true);
    function t() {
      const _ = q.messageIndex;
      _ < 0 || (Jd({
        index: _,
        important: q.messageImportant
      }) && Dn.show(_) ? Qi("notice") : Qi("messages"));
    }
    const r = "Welcome to Micropolis.", i = se(() => q.messageIndex >= 0 ? Xi(q.messageIndex) : r), o = se(() => q.messageIndex >= 0 && q.messageX >= 0);
    var c = a1();
    let d;
    var h = L(c), f = L(h), w = L(f, true);
    P(f);
    var b = I(f, 2);
    {
      var y = (_) => {
        var S = o1(), g = L(S);
        P(S), oe(() => ie(g, `(${q.messageX ?? ""}, ${q.messageY ?? ""})`)), H(_, S);
      };
      Ee(b, (_) => {
        a(o) && _(y);
      });
    }
    P(h), P(c), oe(() => {
      d = lt(c, 1, "message-bar svelte-zc36ri", null, d, {
        important: q.messageImportant
      }), h.disabled = q.messageIndex < 0, ie(w, a(i));
    }), ae("click", h, t), H(n, c), kt();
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
  ], Qc = (n) => Zc[n - 1] ?? Zc[0], Fi = (n) => c1[n - 1] ?? String(n);
  var u1 = ne('<div class="zone-panel svelte-149p5rt" data-shake="" role="dialog"><div class="zone-header svelte-149p5rt"><span class="zone-title svelte-149p5rt"> </span> <span class="zone-tile svelte-149p5rt"> </span> <button type="button" class="zone-close svelte-149p5rt">Close</button></div> <dl class="zone-stats svelte-149p5rt"><div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Density</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Land value</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Crime</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Pollution</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Growth</dt> <dd class="svelte-149p5rt"> </dd></div></dl></div>');
  function d1(n, e) {
    St(e, true);
    const t = se(() => q.zoneStatus);
    function r() {
      q.clearZoneStatus();
    }
    var i = In(), o = rt(i);
    {
      var c = (d) => {
        var h = u1(), f = L(h), w = L(f), b = L(w, true);
        P(w);
        var y = I(w, 2), _ = L(y);
        P(y);
        var S = I(y, 2);
        P(f);
        var g = I(f, 2), T = L(g), M = I(L(T), 2), E = L(M, true);
        P(M), P(T);
        var C = I(T, 2), x = I(L(C), 2), R = L(x, true);
        P(x), P(C);
        var D = I(C, 2), j = I(L(D), 2), $ = L(j, true);
        P(j), P(D);
        var te = I(D, 2), ue = I(L(te), 2), Y = L(ue, true);
        P(ue), P(te);
        var G = I(te, 2), Z = I(L(G), 2), pe = L(Z, true);
        P(Z), P(G), P(g), P(h), oe((me, Me, _e, Oe, be, Le, Q) => {
          he(h, "aria-label", `Zone query: ${me ?? ""}`), ie(b, Me), ie(_, `Tile ${a(t).x ?? ""}, ${a(t).y ?? ""}`), ie(E, _e), ie(R, Oe), ie($, be), ie(Y, Le), ie(pe, Q);
        }, [
          () => Qc(a(t).tileCategory),
          () => Qc(a(t).tileCategory),
          () => Fi(a(t).populationDensity),
          () => Fi(a(t).landValue),
          () => Fi(a(t).crimeRate),
          () => Fi(a(t).pollution),
          () => Fi(a(t).growthRate)
        ]), ae("click", S, r), H(d, h);
      };
      Ee(o, (d) => {
        a(t).visible && Tt.activeToolId === "query" && d(c);
      });
    }
    H(n, i), kt();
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
      const [h, f] = this.worldToLayer(e, t), w = Math.max(1, d / this.scale), b = w * w, y = Math.max(0, Math.floor(h - w)), _ = Math.min(this.width - 1, Math.ceil(h + w)), S = Math.max(0, Math.floor(f - w)), g = Math.min(this.height - 1, Math.ceil(f + w));
      for (let T = S; T <= g; T++) for (let M = y; M <= _; M++) {
        const E = M - h, C = T - f;
        if (E * E + C * C > b) continue;
        const x = 1 - Math.sqrt(E * E + C * C) / w, R = (T * this.width + M) * 4, D = c * x;
        this.data[R] = Math.min(255, this.data[R] + r * D), this.data[R + 1] = Math.min(255, this.data[R + 1] + i * D), this.data[R + 2] = Math.min(255, this.data[R + 2] + o * D), this.data[R + 3] = Math.min(255, this.data[R + 3] + D * 255);
      }
    }
    depositHex(e, t, r, i, o) {
      const c = h1(r);
      this.deposit(e, t, c[0], c[1], c[2], i, o);
    }
    fillFromTileGrid(e, t, r, i, o = 16, c = 16) {
      const d = p1(e, t * r);
      for (let h = 0; h < this.height; h++) for (let f = 0; f < this.width; f++) {
        const w = (f + 0.5) * this.scale / o, b = (h + 0.5) * this.scale / c, y = Math.min(t - 1, Math.max(0, Math.floor(w))), _ = Math.min(r - 1, Math.max(0, Math.floor(b))), S = e[_ * t + y] ?? 0, g = d > 0 ? S / d : 0, [T, M, E, C] = i(g), x = (h * this.width + f) * 4;
        this.data[x] = T, this.data[x + 1] = M, this.data[x + 2] = E, this.data[x + 3] = C;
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
        for (let w = 0; w < 4; w++) {
          const b = f + w, y = (t[b - 4] + t[b + 4] + t[b - i * 4] + t[b + i * 4] + t[b]) / 5;
          r[b] = Math.min(255, y * c + t[b] * (1 - c) * e);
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
  const _i = /* @__PURE__ */ new Map();
  function m1(n, e, t, r) {
    let i = _i.get(n);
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
    }, _i.set(n, i)), i.layer;
  }
  function g1(n) {
    var _a3;
    return (_a3 = _i.get(n)) == null ? void 0 : _a3.layer;
  }
  function v1(n, e, t, r = "source-over") {
    const i = e.getCanvas(), o = t.screenToWorldPixel([
      0,
      0
    ]), c = t.screenToWorldPixel([
      t.screenWidth,
      t.screenHeight
    ]), d = Math.max(0, Math.min(o[0], c[0])), h = Math.max(0, Math.min(o[1], c[1])), f = Math.min(e.worldWidth, Math.max(o[0], c[0])), w = Math.min(e.worldHeight, Math.max(o[1], c[1])), b = Math.floor(d / e.scale), y = Math.floor(h / e.scale), _ = Math.max(1, Math.ceil((f - d) / e.scale)), S = Math.max(1, Math.ceil((w - h) / e.scale)), [g, T] = t.worldPixelToScreen([
      d,
      h
    ]), [M, E] = t.worldPixelToScreen([
      f,
      w
    ]), C = M - g, x = E - T;
    n.save(), n.globalCompositeOperation = r, n.drawImage(i, b, y, _, S, g, T, C, x), n.restore();
  }
  function y1() {
    for (const n of _i.values()) n.animate && n.layer.step();
  }
  function w1() {
    return [
      ..._i.keys()
    ];
  }
  function b1(n) {
    var _a3;
    return ((_a3 = _i.get(n)) == null ? void 0 : _a3.blend) ?? "source-over";
  }
  var _1 = ne('<canvas class="atmospheric-layer-canvas svelte-kh3ffg" aria-hidden="true"></canvas>');
  function S1(n, e) {
    St(e, true);
    let t = K(null);
    function r() {
      if (!a(t)) return;
      const c = a(t).getContext("2d");
      if (c) {
        c.clearRect(0, 0, a(t).width, a(t).height);
        for (const d of w1()) {
          const h = g1(d);
          h && v1(c, h, e.viewport, b1(d));
        }
      }
    }
    Ct(() => {
      e.viewport.panX, e.viewport.panY, e.viewport.zoom, e.viewport.screenWidth, e.viewport.screenHeight, r();
    }), Ct(() => {
      a(t) && (a(t).width = e.viewport.screenWidth, a(t).height = e.viewport.screenHeight, r());
    });
    var i = {
      refresh: r
    }, o = _1();
    return hn(o, (c) => O(t, c), () => a(t)), H(n, o), kt(i);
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
        for (const [w, b] of f) i.push({
          x: o + w * r,
          y: t + b * r
        });
        if (i.length > 0) {
          const w = i[i.length - 1];
          i.push({
            x: w.x,
            y: w.y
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
      const f = Math.atan2(d, c), w = Math.max(1, Math.ceil(h / e));
      for (let b = 0; b < w; b++) {
        const y = b / w;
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
  ], A1 = "skywriting-smoke", Ls = 14, P1 = 0.55, M1 = 8, C1 = 2;
  let lr = K(false), cr = K(960), ur = K(320), ci = K(0), Dl = K("#ff6688"), Er = K(false), Mn = K(null);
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
    return O(lr, !a(lr)), a(lr) && O(Mn, null), a(lr);
  }
  function ru() {
    return a(lr);
  }
  function I1(n) {
    if (!a(lr) || n.target instanceof HTMLInputElement || n.target instanceof HTMLTextAreaElement) return false;
    const e = n.key;
    return e === "ArrowLeft" ? (O(cr, a(cr) - Ls), O(ci, Math.PI, true), O(Er, true), n.preventDefault(), true) : e === "ArrowRight" ? (O(cr, a(cr) + Ls), O(ci, 0), O(Er, true), n.preventDefault(), true) : e === "ArrowUp" ? (O(ur, a(ur) - Ls), O(ci, -Math.PI / 2), O(Er, true), n.preventDefault(), true) : e === "ArrowDown" ? (O(ur, a(ur) + Ls), O(ci, Math.PI / 2), O(Er, true), n.preventDefault(), true) : e === " " ? (O(Er, true), n.preventDefault(), true) : e.length === 1 && /[a-zA-Z0-9!?.\- ]/.test(e) ? (O1(e), n.preventDefault(), true) : false;
  }
  function L1(n) {
    return a(lr) ? n.key === " " ? (O(Er, false), true) : [
      "ArrowLeft",
      "ArrowRight",
      "ArrowUp",
      "ArrowDown"
    ].includes(n.key) ? (O(Er, false), true) : false : false;
  }
  function O1(n) {
    const t = Qd(n, a(cr), a(ur), 12), r = ef(t, 4);
    r.length !== 0 && O(Mn, {
      text: n,
      color: a(Dl),
      path: r,
      index: 0
    }, true);
  }
  function rf(n, e = {}) {
    const { w: t, h: r } = tf(), i = e.pixelScale ?? 12, o = Qd(n, e.centerWorldX ?? t * 0.15, e.centerWorldY ?? r * 0.2, i), c = ef(o, 4);
    c.length !== 0 && (O(cr, c[0].x, true), O(ur, c[0].y, true), O(Mn, {
      text: n,
      color: e.color ?? a(Dl),
      path: c,
      index: 0
    }, true), sf());
  }
  function F1() {
    if (y1(), a(lr) && a(Er) && nu(a(cr), a(ur), a(Dl)), a(Mn)) {
      for (let n = 0; n < C1 && a(Mn).index < a(Mn).path.length; n++) {
        const e = a(Mn).path[a(Mn).index];
        a(Mn).index += 1, O(cr, e.x, true), O(ur, e.y, true), O(ci, e.heading, true), nu(e.x, e.y, a(Mn).color);
      }
      a(Mn).index >= a(Mn).path.length && O(Mn, null);
    }
    sf();
  }
  function sf() {
    const n = [];
    (a(lr) || a(Mn)) && n.push({
      id: "skywriting-airplane",
      source: "plugin",
      manifestId: "airplane",
      packId: "classic",
      frame: 2,
      worldX: a(cr),
      worldY: a(ur),
      heading: a(ci),
      zIndex: 100
    }), Vp(n);
  }
  function N1() {
    const n = q.cityPop;
    for (const e of E1) n >= e.pop && !tu.has(e.pop) && (tu.add(e.pop), rf(e.message, {
      color: e.color
    }));
  }
  var D1 = ne("<!> <!>", 1), U1 = ne('<div class="software-sprite-layer svelte-ulsoaj" aria-hidden="true"><!></div>');
  function B1(n, e) {
    St(e, true);
    let t = bt(e, "simulator", 3, null), r = bt(e, "draw", 3, true), i = K(null);
    const o = se(Ki), c = se(() => e.getViewport() ?? null);
    function d() {
      var _a3, _b2;
      const _ = ((_a3 = t()) == null ? void 0 : _a3.micropolis) ?? null;
      _ && Hp(k1(_, "classic")), N1(), F1(), (_b2 = a(i)) == null ? void 0 : _b2.refresh();
    }
    function h(_) {
      if (_.key === "`" || _.key === "F9") {
        const S = nf();
        console.info(`Skywriting pilot: ${S ? "ON" : "OFF"} (arrows + space = smoke, type letters to paint)`), _.preventDefault();
        return;
      }
      ru() && I1(_);
    }
    function f(_) {
      ru() && L1(_);
    }
    Ct(() => {
      q.cityPop, q.mapRevision, d();
    }), Ct(() => {
      if (typeof requestAnimationFrame > "u") return;
      let _ = 0;
      const S = () => {
        d(), _ = requestAnimationFrame(S);
      };
      return _ = requestAnimationFrame(S), () => cancelAnimationFrame(_);
    });
    var w = U1();
    Kn("keydown", vi, h), Kn("keyup", vi, f);
    var b = L(w);
    {
      var y = (_) => {
        var S = D1(), g = rt(S);
        hn(S1(g, {
          get viewport() {
            return a(c);
          }
        }), (E) => O(i, E, true), () => a(i));
        var T = I(g, 2);
        {
          var M = (E) => {
            var C = In(), x = rt(C);
            st(x, 17, () => a(o), (R) => R.id, (R, D) => {
              Zd(R, {
                get instance() {
                  return a(D);
                },
                get viewport() {
                  return a(c);
                }
              });
            }), H(E, C);
          };
          Ee(T, (E) => {
            r() && E(M);
          });
        }
        H(_, S);
      };
      Ee(b, (_) => {
        a(c) && _(y);
      });
    }
    P(w), H(n, w), kt();
  }
  var $1 = ne("<div></div>"), W1 = ne('<div class="cursor-label svelte-fhhs4o"> </div>'), z1 = ne('<div class="cursor-avatar svelte-fhhs4o" aria-hidden="true"></div>'), H1 = ne("<!> <!> <!>", 1), V1 = ne('<div class="cursor-layer-root" aria-hidden="true"></div>'), Y1 = ne('<div class="cursor-layer-dev svelte-fhhs4o" aria-hidden="true"></div>'), q1 = ne("<!> <!>", 1);
  function j1(n, e) {
    St(e, true);
    let t = bt(e, "backend", 3, "dom"), r = bt(e, "presences", 19, () => []), i = bt(e, "dev", 3, false), o = bt(e, "domFrameRects", 19, () => ({}));
    const c = se(() => t() === "webgpu" || t() === "both"), d = se(() => t() === "dom" || t() === "svg" || t() === "both");
    Ct(() => {
      a(c) && e.sink && e.sink.setPresences(r());
    });
    const h = Ft(kp()), f = se(() => r().filter((R) => {
      var _a3;
      return R.visible ? (((_a3 = R.representations.dom) == null ? void 0 : _a3.length) ?? 0) > 0 ? true : a(d) && R.anchorSpace === "world-tile" : false;
    }));
    function w(R) {
      var _a3;
      const D = R.playerId, j = [];
      return R.anchorSpace === "world-tile" && j.push(`editing-tool-cursor/${D}/inner/bounds`, `editing-tool-cursor/${D}/outer/bounds`), (R.anchorSpace === "screen" || ((_a3 = R.avatar) == null ? void 0 : _a3.attachTo) === "pointer") && j.push(`pointer-cursors/${D}/hotspot/point`), R.avatar && j.push(`player-avatars/${D}/icon/bounds`), j;
    }
    function b() {
      return [
        ...new Set(r().flatMap((R) => w(R)))
      ];
    }
    function y(R) {
      return R.representations.dom ?? [];
    }
    function _() {
      const R = {};
      for (const D of r()) D.visible && (D.anchorSpace === "world-tile" && D.tile && (R[`editing-tool-cursor/${D.playerId}`] = {
        toolId: D.toolId,
        tileX: D.tile.x,
        tileY: D.tile.y,
        tw: D.tile.w ?? 1,
        th: D.tile.h ?? 1,
        styleId: D.styleId,
        rimPolicy: D.rimPolicy ?? (D.local ? "fat" : "thin")
      }), D.anchorSpace === "world-pixel" && D.worldPx && (R[`world-strokes/${D.playerId}`] = {
        toolId: D.toolId,
        x: D.worldPx.x,
        y: D.worldPx.y,
        stroke: D.stroke
      }), D.screen && (R[`pointer-cursors/${D.playerId}`] = {
        x: D.screen.x,
        y: D.screen.y,
        visible: D.visible
      }), D.avatar && (R[`player-avatars/${D.playerId}`] = {
        spriteId: D.avatar.spriteId,
        attachTo: D.avatar.attachTo
      }));
      return R;
    }
    function S() {
      if (!a(c) || !e.stage) return;
      const R = _();
      Object.keys(R).length > 0 && e.stage.measureWrite({
        op: "write",
        schema_version: 1,
        patches: R
      }), e.stage.render();
      const D = b();
      if (D.length > 0) {
        const j = e.stage.measurePatch(D, h.frame);
        Sp(h, j);
      }
    }
    function g(R) {
      return h.values[R];
    }
    Ct(() => {
      r(), e.localPointer, S();
    });
    var T = q1(), M = rt(T);
    {
      var E = (R) => {
        var D = V1();
        st(D, 21, () => a(f), (j) => j.playerId, (j, $) => {
          var te = H1(), ue = rt(te);
          {
            var Y = (be) => {
              const Le = se(() => o()[a($).playerId]), Q = se(() => g(`editing-tool-cursor/${a($).playerId}/outer/bounds`));
              var W = In(), z = rt(W);
              {
                var le = (ye) => {
                  const Re = se(() => a(Le) ?? a(Q).bounds);
                  var Ne = $1();
                  let we;
                  oe(() => {
                    we = lt(Ne, 1, "cursor-tool-frame svelte-fhhs4o", null, we, {
                      local: a($).local
                    }), Ot(Ne, `left:${a(Re).x ?? ""}px; top:${a(Re).y ?? ""}px; width:${a(Re).w ?? ""}px; height:${a(Re).h ?? ""}px;`);
                  }), H(ye, Ne);
                };
                Ee(z, (ye) => {
                  var _a3;
                  (a(Le) || ((_a3 = a(Q)) == null ? void 0 : _a3.bounds)) && ye(le);
                });
              }
              H(be, W);
            }, G = se(() => y(a($)).includes("label") || y(a($)).length === 0 && a($).anchorSpace === "world-tile");
            Ee(ue, (be) => {
              a(G) && be(Y);
            });
          }
          var Z = I(ue, 2);
          {
            var pe = (be) => {
              const Le = se(() => g(`editing-tool-cursor/${a($).playerId}/outer/bounds`));
              var Q = In(), W = rt(Q);
              {
                var z = (le) => {
                  var ye = W1(), Re = L(ye, true);
                  P(ye), oe(() => {
                    Ot(ye, `left:${a(Le).bounds.x ?? ""}px; top:${a(Le).bounds.y + a(Le).bounds.h}px;`), ie(Re, a($).toolId);
                  }), H(le, ye);
                };
                Ee(W, (le) => {
                  var _a3;
                  ((_a3 = a(Le)) == null ? void 0 : _a3.bounds) && le(z);
                });
              }
              H(be, Q);
            }, me = se(() => y(a($)).includes("label"));
            Ee(Z, (be) => {
              a(me) && be(pe);
            });
          }
          var Me = I(Z, 2);
          {
            var _e = (be) => {
              const Le = se(() => g(`player-avatars/${a($).playerId}/icon/bounds`));
              var Q = In(), W = rt(Q);
              {
                var z = (le) => {
                  var ye = z1();
                  oe(() => Ot(ye, `left:${a(Le).bounds.x ?? ""}px; top:${a(Le).bounds.y ?? ""}px; width:${a(Le).bounds.w ?? ""}px; height:${a(Le).bounds.h ?? ""}px;`)), H(le, ye);
                };
                Ee(W, (le) => {
                  var _a3;
                  ((_a3 = a(Le)) == null ? void 0 : _a3.bounds) && le(z);
                });
              }
              H(be, Q);
            }, Oe = se(() => y(a($)).includes("avatar") && a($).avatar);
            Ee(Me, (be) => {
              a(Oe) && be(_e);
            });
          }
          H(j, te);
        }), P(D), H(R, D);
      };
      Ee(M, (R) => {
        a(d) && R(E);
      });
    }
    var C = I(M, 2);
    {
      var x = (R) => {
        var D = Y1();
        oe(() => Ot(D, `left:${e.localPointer.x ?? ""}px; top:${e.localPointer.y ?? ""}px;`)), H(R, D);
      };
      Ee(C, (R) => {
        i() && e.localPointer && !e.stage && R(x);
      });
    }
    H(n, T), kt();
  }
  const rl = "SNAPSHOT.yml", il = "programs/micropolis/city.mop", of = "programs/micropolis/city.yml", iu = new TextEncoder(), su = new TextDecoder();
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
          rl,
          iu.encode(Ja(o))
        ],
        [
          il,
          Us(n, e)
        ],
        [
          of,
          iu.encode(Ja(c))
        ]
      ]
    };
  }
  function X1(n, e, t) {
    var _a3;
    const r = (f) => {
      var _a4;
      return (_a4 = t.find(([w]) => w === f)) == null ? void 0 : _a4[1];
    }, i = r(rl);
    if (!i) throw new Error(`a snapshot has ${rl}`);
    const o = mi(su.decode(i));
    if ((o == null ? void 0 : o.format) !== "snapshot" || o.version !== 1 || ((_a3 = o.requires) == null ? void 0 : _a3.program) !== "micropolis") throw new Error("not a Micropolis snapshot");
    const c = r(il);
    if (!c) throw new Error(`the snapshot has no ${il}`);
    if (!Va(n, e, c)) throw new Error("the engine could not load the snapshot's city");
    const d = r(of), h = d ? mi(su.decode(d)) : {};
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
        return n.ticks = c.cycles, d.view && r.set(d.view), d.speed && n.setSpeed(Si(d.speed)), n.syncMapViews(), n.render(), d;
      },
      commands: e,
      log: t,
      ticks: () => n.ticks
    };
    return globalThis.micropolisPort = i, i;
  }
  var J1 = ne("<!> <!>", 1), Z1 = ne('<div class="view-container svelte-1cyu9st" role="application" aria-label="Micropolis"><!> <div class="play-main svelte-1cyu9st"><div class="map-stack svelte-1cyu9st"><!> <!> <!> <!> <!> <!> <!></div> <!></div> <!></div>');
  h_ = function(n, e) {
    St(e, true);
    let t = null, r = K(null), i = null, o = K(false);
    const c = Sy();
    let d = K(null), h = K(false);
    Ct(() => {
      const z = () => O(h, !!document.pointerLockElement);
      return document.addEventListener("pointerlockchange", z), () => document.removeEventListener("pointerlockchange", z);
    });
    const f = se(() => {
      var _a3;
      return a(d) !== null && (((_a3 = a(r)) == null ? void 0 : _a3.drawsPointer()) ?? false);
    });
    Ct(() => {
      var _a3;
      (_a3 = a(r)) == null ? void 0 : _a3.liftPointer(a(f)), document.body.classList.toggle("pointer-lifted", a(f));
    });
    function w(z, le) {
      O(d, {
        x: z,
        y: le
      }, true);
    }
    Pc(w);
    function b(z, le) {
      pl(), typeof (le == null ? void 0 : le.action) == "string" && Tt.setActiveTool(le.action), O(d, null);
    }
    function y() {
      ml(), O(d, null);
    }
    function _(z) {
      const le = z.target;
      if (!le || le.tagName === "CANVAS" || le.isContentEditable || le.tagName === "TEXTAREA" || le.tagName === "SELECT") return true;
      if (le.tagName === "INPUT") {
        const ye = le.type;
        if (![
          "range",
          "checkbox",
          "radio",
          "button",
          "submit",
          "reset"
        ].includes(ye) || ye === "range" && /^(Arrow|Page|Home|End)/.test(z.key)) return true;
      }
      return !!((z.key === " " || z.key === "Enter") && le.closest('input, button, [role="button"], a'));
    }
    function S(z) {
      var _a3;
      z.defaultPrevented || _(z) || ((_a3 = a(r)) == null ? void 0 : _a3.onkeydown(z));
    }
    function g(z) {
      var _a3, _b2;
      ((_a3 = z.target) == null ? void 0 : _a3.tagName) !== "CANVAS" && ((_b2 = a(r)) == null ? void 0 : _b2.onkeyup(z));
    }
    let T = K(null);
    Ct(() => {
      const z = q.quake;
      if (!(!z.strength || !a(T))) return Rv(a(T), z.strength, z.at);
    });
    function M(z) {
      var _a3;
      ((_a3 = z.target) == null ? void 0 : _a3.closest('input:not([type=range]):not([type=checkbox]):not([type=radio]), textarea, [contenteditable="true"]')) || z.preventDefault();
    }
    function E() {
      var _a3;
      return ((_a3 = a(r)) == null ? void 0 : _a3.getMapViewport()) ?? null;
    }
    const C = "local", x = se(() => {
      Tt.toolRevision, Tt.hoverRevision;
      const z = Tt.hoverTile, le = Tt.activeToolId;
      if (!z) return [];
      const ye = Js(z[0], z[1], le);
      return [
        {
          playerId: C,
          local: true,
          toolId: le,
          anchorSpace: "world-tile",
          visible: true,
          tile: ye,
          rimPolicy: "fat",
          representations: {
            dom: []
          }
        }
      ];
    }), R = se(() => {
      var _a3, _b2;
      q.mapCameraRevision, Tt.toolRevision, Tt.hoverRevision;
      const z = Tt.hoverTile, le = Tt.activeToolId, ye = (_b2 = (_a3 = a(r)) == null ? void 0 : _a3.getMapViewport) == null ? void 0 : _b2.call(_a3);
      if (!z || !ye || ye.screenWidth <= 0 || ye.screenHeight <= 0) return {};
      const Re = Js(z[0], z[1], le), Ne = Zp(ye, Re.x, Re.y, Re.w, Re.h);
      return Ne.w <= 0 || Ne.h <= 0 ? {} : {
        [C]: Ne
      };
    });
    let D = null, j = null;
    Pr(async () => {
      var _a3;
      if (console.log("MicropolisView: onMount: initializing micropolisengine..."), D = xm(), j = Cy(), i = () => {
        var _a4, _b2;
        (_b2 = (_a4 = a(r)) == null ? void 0 : _a4.render) == null ? void 0 : _b2.call(_a4);
      }, t = await ap(q.engineCallback, i), q.attach(t), t.setPaused(true), t.syncMapViews(), await a(r).initialize(t), O(o, ((_a3 = a(r)) == null ? void 0 : _a3.drawsOverlays()) ?? false, true), K1(t, Bt, vv, {
        get: () => {
          var _a4;
          return ((_a4 = a(r)) == null ? void 0 : _a4.getView()) ?? null;
        },
        set: (z) => {
          var _a4;
          return (_a4 = a(r)) == null ? void 0 : _a4.setView(z);
        },
        tool: () => Tt.activeToolId
      }), t.setPaused(false), console.log("MicropolisView: onMount:", "micropolisSimulator:", t), typeof window < "u") {
        const z = window;
        z.micropolisSkywrite = rf, z.micropolisSkyPilot = nf;
      }
    }), sl(() => {
      console.log("MicropolisView: onDestroy"), D == null ? void 0 : D(), j == null ? void 0 : j(), q.registerMapPan(null), q.registerMapCamera(null), Pc(null), q.registerEarthquake(null), q.detach(), lp(i || void 0);
    });
    var $ = Z1();
    Kn("keydown", vi, S), Kn("keyup", vi, g);
    var te = L($);
    s1(te, {});
    var ue = I(te, 2), Y = L(ue), G = L(Y);
    hn(Lv(G, {
      onpie: w
    }), (z) => O(r, z, true), () => a(r));
    var Z = I(G, 2);
    {
      let z = se(() => !a(o));
      B1(Z, {
        getViewport: E,
        get simulator() {
          return t;
        },
        get draw() {
          return a(z);
        }
      });
    }
    var pe = I(Z, 2);
    {
      var me = (z) => {
        j1(z, {
          backend: "dom",
          get presences() {
            return a(x);
          },
          get domFrameRects() {
            return a(R);
          }
        });
      };
      Ee(pe, (z) => {
        a(o) || z(me);
      });
    }
    var Me = I(pe, 2);
    Vv(Me, {});
    var _e = I(Me, 2);
    d1(_e, {});
    var Oe = I(_e, 2);
    Xv(Oe, {});
    var be = I(Oe, 2);
    {
      var Le = (z) => {
        var le = J1(), ye = rt(le);
        wl(ye, {
          get pie() {
            return c;
          },
          get at() {
            return a(d);
          },
          pressed: true,
          onchoose: b,
          oncancel: y,
          onhighlight: (we, We) => hl(We)
        });
        var Re = I(ye, 2);
        {
          var Ne = (we) => {
            _y(we, {
              get rows() {
                return Bo.rows;
              },
              get hotX() {
                return Bo.hotX;
              },
              get hotY() {
                return Bo.hotY;
              },
              get at() {
                return a(d);
              }
            });
          };
          Ee(Re, (we) => {
            a(f) && !a(h) && we(Ne);
          });
        }
        H(z, le);
      };
      Ee(be, (z) => {
        a(d) && z(Le);
      });
    }
    P(Y);
    var Q = I(Y, 2);
    l1(Q, {}), P(ue);
    var W = I(ue, 2);
    Zb(W, {}), P($), hn($, (z) => O(T, z), () => a(T)), Kn("dragstart", $, (z) => z.preventDefault()), ae("contextmenu", $, M), H(n, $), kt();
  };
  Qt([
    "contextmenu"
  ]);
})();
export {
  h_ as M,
  __tla
};
