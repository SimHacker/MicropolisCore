const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["../chunks/CDvuLx0b.js","../chunks/BPZvntZR.js"])))=>i.map(i=>d[i]);
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { d as Zf, a as H, f as J, c as tn, e as Dn } from "../chunks/B8bUjyzX.js";
import { h as Di, aP as eh, aX as th, aY as nh, aZ as rh, a_ as Nc, Q as mr, q as ih, Y as Cl, a$ as sh, r as R, b as oh, m as ah, aw as Dc, v as Or, u as lh, a8 as K, ae as Tt, w as l, a9 as D, b0 as mt, p as nt, B as xt, t as pe, a as rt, s as L, c as F, x as ee, aL as kn, f as ft, b1 as So, b2 as di, y as ch, ak as uh, z as dh, $ as fh } from "../chunks/BPZvntZR.js";
import { i as Ce } from "../chunks/DI2Qphga.js";
import { s as ie, r as Bt, a as Ur, b as yn, h as hh } from "../chunks/BSBYg75e.js";
import { o as yr, a as La } from "../chunks/CHus_oDB.js";
import { d as Dt, a as be, e as Ln, s as oe } from "../chunks/BDLH_9VD.js";
import { b as Qt } from "../chunks/uM4Bw_GR.js";
import { _ as ph, p as lt, c as mh } from "../chunks/DXFHK7JX.js";
import { t as gh, s as yt, c as kr } from "../chunks/DZ0eVbnv.js";
import { d as vh, r as yh, c as wh, C as Il, a as bh, t as as, p as Sh, D as _h, b as kh, P as _o } from "../chunks/DwoEiqi5.js";
import { e as Ge, i as ws } from "../chunks/CDvuLx0b.js";
import { i as Na } from "../chunks/2u7M6wXz.js";
let h1, u1;
let __tla = (async () => {
  function ko(n, e = {}, t, r) {
    for (var i in t) {
      var o = t[i];
      e[i] !== o && (t[i] == null ? n.style.removeProperty(i) : n.style.setProperty(i, o, r));
    }
  }
  function kt(n, e, t, r) {
    var i = n.__style;
    if (Di || i !== e) {
      var o = gh(e, r);
      (!Di || o !== n.getAttribute("style")) && (o == null ? n.removeAttribute("style") : n.style.cssText = o), n.__style = e;
    } else r && (Array.isArray(r) ? (ko(n, t == null ? void 0 : t[0], r[0]), ko(n, t == null ? void 0 : t[1], r[1], "important")) : ko(n, t, r));
    return r;
  }
  function Vs(n, e, t = false) {
    if (n.multiple) {
      if (e == null) return;
      if (!th(e)) return nh();
      for (var r of n.options) r.selected = e.includes(Ii(r));
      return;
    }
    for (r of n.options) {
      var i = Ii(r);
      if (rh(i, e)) {
        r.selected = true;
        return;
      }
    }
    (!t || e !== void 0) && (n.selectedIndex = -1);
  }
  function Da(n) {
    var e = new MutationObserver(() => {
      Vs(n, n.__value);
    });
    e.observe(n, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: [
        "value"
      ]
    }), eh(() => {
      e.disconnect();
    });
  }
  function Uc(n, e, t = e) {
    var r = /* @__PURE__ */ new WeakSet(), i = true;
    Nc(n, "change", (o) => {
      var c = o ? "[selected]" : ":checked", d;
      if (n.multiple) d = [].map.call(n.querySelectorAll(c), Ii);
      else {
        var h = n.querySelector(c) ?? n.querySelector("option:not([disabled])");
        d = h && Ii(h);
      }
      t(d), n.__value = d, mr !== null && r.add(mr);
    }), ih(() => {
      var o = e();
      if (n === document.activeElement) {
        var c = mr;
        if (r.has(c)) return;
      }
      if (Vs(n, o, i), i && o === void 0) {
        var d = n.querySelector(":checked");
        d !== null && (o = Ii(d), t(o));
      }
      n.__value = o, i = false;
    }), Da(n);
  }
  function Ii(n) {
    return "__value" in n ? n.__value : n.value;
  }
  let xo = null;
  function xh() {
    var _a2, _b2;
    if (xo === null) {
      var n = ah("select");
      n.innerHTML = Zf("<option><span>t</span></option>"), xo = ((_b2 = (_a2 = n.firstChild) == null ? void 0 : _a2.firstChild) == null ? void 0 : _b2.nodeType) === 1;
    }
    return xo;
  }
  function Th(n, e) {
    var t = Di;
    xh() || (Cl(false), n.textContent = "", n.append(sh("")));
    try {
      e();
    } finally {
      t && (Di ? R(n) : (Cl(true), oh(n)));
    }
  }
  function Eh(n, e, t = e) {
    var r = /* @__PURE__ */ new WeakSet();
    Nc(n, "input", async (i) => {
      var o = i ? n.defaultValue : n.value;
      if (o = To(n) ? Eo(o) : o, t(o), mr !== null && r.add(mr), await Dc(), o !== (o = e())) {
        var c = n.selectionStart, d = n.selectionEnd, h = n.value.length;
        if (n.value = o ?? "", d !== null) {
          var f = n.value.length;
          c === d && d === h && f > h ? (n.selectionStart = f, n.selectionEnd = f) : (n.selectionStart = c, n.selectionEnd = Math.min(d, f));
        }
      }
    }), (Di && n.defaultValue !== n.value || Or(e) == null && n.value) && (t(To(n) ? Eo(n.value) : n.value), mr !== null && r.add(mr)), lh(() => {
      var i = e();
      if (n === document.activeElement) {
        var o = mr;
        if (r.has(o)) return;
      }
      To(n) && i === Eo(n.value) || n.type === "date" && !i && !n.value || i !== n.value && (n.value = i ?? "");
    });
  }
  function To(n) {
    var e = n.type;
    return e === "number" || e === "range";
  }
  function Eo(n) {
    return n === "" ? null : +n;
  }
  const Ah = false;
  function Ph() {
    return {
      layoutMode: "fill"
    };
  }
  let Rr, Ys;
  u1 = Object.freeze(Object.defineProperty({
    __proto__: null,
    load: Ph,
    prerender: Ah
  }, Symbol.toStringTag, {
    value: "Module"
  }));
  Rr = [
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
  ];
  Ys = "normal";
  function js(n) {
    return Rr.find((e) => e.id === n) ?? Rr.find((e) => e.id === Ys);
  }
  function Bc(n) {
    const e = n.engineSpeed === 3 ? 1 : n.engineSpeed === 2 ? 0.3333333333333333 : 0.2;
    return n.ticksPerSecond * n.passes * e / (n.every ?? 1);
  }
  async function Mh(n = {}) {
    var _a2, _b2, _c2, _d2, _e2, _f2;
    var e;
    (function() {
      var _a3;
      function s(N) {
        N = N.split("-")[0];
        for (var X = N.split(".").slice(0, 3); X.length < 3; ) X.push("00");
        return X = X.map((ae, xe, ke) => ae.padStart(2, "0")), X.join("");
      }
      var a = (N) => [
        N / 1e4 | 0,
        (N / 100 | 0) % 100,
        N % 100
      ].join("."), u = 2147483647, p = typeof process < "u" && ((_a3 = process.versions) == null ? void 0 : _a3.node) ? s(process.versions.node) : u;
      if (p < 180300) throw new Error(`This emscripten-generated code requires node v${a(180300)} (detected v${a(p)})`);
      var v = typeof navigator < "u" && navigator.userAgent;
      if (v) {
        var S = v.includes("Safari/") && !v.includes("Chrome/") && v.match(/Version\/(\d+\.?\d*\.?\d*)/) ? s(v.match(/Version\/(\d+\.?\d*\.?\d*)/)[1]) : u;
        if (S < 15e4) throw new Error(`This emscripten-generated code requires Safari v${a(15e4)} (detected v${S})`);
        var T = v.match(/Firefox\/(\d+(?:\.\d+)?)/) ? parseFloat(v.match(/Firefox\/(\d+(?:\.\d+)?)/)[1]) : u;
        if (T < 79) throw new Error(`This emscripten-generated code requires Firefox v79 (detected v${T})`);
        var C = v.match(/Chrome\/(\d+(?:\.\d+)?)/) ? parseFloat(v.match(/Chrome\/(\d+(?:\.\d+)?)/)[1]) : u;
        if (C < 85) throw new Error(`This emscripten-generated code requires Chrome v85 (detected v${C})`);
      }
    })();
    var t = n, r = !!globalThis.window, i = !!globalThis.WorkerGlobalScope, o = ((_b2 = (_a2 = globalThis.process) == null ? void 0 : _a2.versions) == null ? void 0 : _b2.node) && ((_c2 = globalThis.process) == null ? void 0 : _c2.type) != "renderer", c = !r && !o && !i;
    if (o) {
      const { createRequire: s } = await ph(async () => {
        const { createRequire: a } = await import("../chunks/CDvuLx0b.js").then((u) => u._);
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
        var S = "build/micropolisengine.data", T = "micropolisengine.data", C = t.locateFile ? t.locateFile(T, "") : T, N = v.remote_package_size;
        async function X(ue, Ne) {
          if (u) {
            var je = d("fs").readFileSync(ue);
            return new Uint8Array(je).buffer;
          }
          t.dataFileDownloads || (t.dataFileDownloads = {});
          try {
            var at = await fetch(ue);
          } catch (In) {
            throw new Error(`Network Error: ${ue}`, {
              e: In
            });
          }
          if (!at.ok) throw new Error(`${at.status}: ${at.url}`);
          const tt = [], ut = at.headers, St = Number(ut.get("Content-Length") || Ne);
          let Ht = 0;
          t.setStatus && t.setStatus("Downloading data...");
          const on = at.body.getReader();
          for (; ; ) {
            var { done: Et, value: Xr } = await on.read();
            if (Et) break;
            tt.push(Xr), Ht += Xr.length, t.dataFileDownloads[ue] = {
              loaded: Ht,
              total: St
            };
            let In = 0, os = 0;
            for (const Rl of Object.values(t.dataFileDownloads)) In += Rl.loaded, os += Rl.total;
            t.setStatus && t.setStatus(`Downloading data... (${In}/${os})`);
          }
          const ki = new Uint8Array(tt.map((In) => In.length).reduce((In, os) => In + os, 0));
          let Ml = 0;
          for (const In of tt) ki.set(In, Ml), Ml += In.length;
          return ki.buffer;
        }
        var ae, xe = t.getPreloadedPackage && t.getPreloadedPackage(C, N);
        xe || (ae = X(C, N));
        async function ke(ue) {
          function Ne(ut, St) {
            if (!ut) throw new Error(St);
          }
          ue.FS_createPath("/", "cities", true, true);
          for (var je of v.files) {
            var at = je.filename;
            ue.addRunDependency(`fp ${at}`);
          }
          async function tt(ut) {
            Ne(ut, "Loading data file failed."), Ne(ut.constructor.name === ArrayBuffer.name, "bad input to processPackageData " + ut.constructor.name);
            var St = new Uint8Array(ut);
            for (var Ht of v.files) {
              var on = Ht.filename, Et = St.subarray(Ht.start, Ht.end);
              ue.FS_createDataFile(on, null, Et, true, true, true), ue.removeRunDependency(`fp ${on}`);
            }
            ue.removeRunDependency("datafile_build/micropolisengine.data");
          }
          ue.addRunDependency("datafile_build/micropolisengine.data"), ue.preloadResults || (ue.preloadResults = {}), ue.preloadResults[S] = {
            fromCache: false
          }, xe || (xe = await ae), tt(xe);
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
    var f = (s, a) => {
      throw a;
    }, w = import.meta.url, b = "";
    function y(s) {
      return t.locateFile ? t.locateFile(s, b) : b + s;
    }
    var x, k;
    if (o) {
      if (!(((_e2 = (_d2 = globalThis.process) == null ? void 0 : _d2.versions) == null ? void 0 : _e2.node) && ((_f2 = globalThis.process) == null ? void 0 : _f2.type) != "renderer")) throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");
      var g = d("node:fs");
      w.startsWith("file:") && (b = d("node:path").dirname(d("node:url").fileURLToPath(w)) + "/"), k = (a) => {
        a = A(a) ? new URL(a) : a;
        var u = g.readFileSync(a);
        return E(Buffer.isBuffer(u)), u;
      }, x = async (a, u = true) => {
        a = A(a) ? new URL(a) : a;
        var p = g.readFileSync(a, u ? void 0 : "utf8");
        return E(u ? Buffer.isBuffer(p) : typeof p == "string"), p;
      }, process.argv.length > 1 && process.argv[1].replace(/\\/g, "/"), process.argv.slice(2), f = (a, u) => {
        throw process.exitCode = a, u;
      };
    } else if (!c) if (r || i) {
      try {
        b = new URL(".", w).href;
      } catch {
      }
      if (!(globalThis.window || globalThis.WorkerGlobalScope)) throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");
      i && (k = (s) => {
        var a = new XMLHttpRequest();
        return a.open("GET", s, false), a.responseType = "arraybuffer", a.send(null), new Uint8Array(a.response);
      }), x = async (s) => {
        E(!A(s), "readAsync does not work with file:// URLs");
        var a = await fetch(s, {
          credentials: "same-origin"
        });
        if (a.ok) return a.arrayBuffer();
        throw new Error(a.status + " : " + a.url);
      };
    } else throw new Error("environment detection error");
    var _ = console.log.bind(console), M = console.error.bind(console);
    E(!c, "shell environment detected but not enabled at build time.  Add `shell` to `-sENVIRONMENT` to enable.");
    var P;
    globalThis.WebAssembly || M("no native wasm support detected");
    var B = false;
    function E(s, a) {
      s || Y("Assertion failed" + (a ? ": " + a : ""));
    }
    var A = (s) => s.startsWith("file://");
    function O() {
      var s = yo();
      E((s & 3) == 0), s == 0 && (s += 4), he[s >> 2] = 34821223, he[s + 4 >> 2] = 2310721022, he[0] = 1668509029;
    }
    function W() {
      if (!B) {
        var s = yo();
        s == 0 && (s += 4);
        var a = he[s >> 2], u = he[s + 4 >> 2];
        (a != 34821223 || u != 2310721022) && Y(`Stack overflow! Stack cookie has been overwritten at ${Xt(s)}, expected hex dwords 0x89BACDFE and 0x2135467, but received ${Xt(u)} ${Xt(a)}`), he[0] != 1668509029 && Y("Runtime error: The application has corrupted its heap memory area (address zero)!");
      }
    }
    (() => {
      var s = new Int16Array(1), a = new Int8Array(s.buffer);
      s[0] = 25459, (a[0] !== 115 || a[1] !== 99) && Y("Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)");
    })();
    function $(s) {
      Object.getOwnPropertyDescriptor(t, s) || Object.defineProperty(t, s, {
        configurable: true,
        set() {
          Y(`Attempt to set \`Module.${s}\` after it has already been processed.  This can happen, for example, when code is injected via '--post-js' rather than '--pre-js'`);
        }
      });
    }
    function Q(s) {
      return () => E(false, `call to '${s}' via reference taken before Wasm module initialization`);
    }
    function te(s) {
      Object.getOwnPropertyDescriptor(t, s) && Y(`\`Module.${s}\` was supplied but \`${s}\` not included in INCOMING_MODULE_JS_API`);
    }
    function ge(s) {
      return s === "FS_createPath" || s === "FS_createDataFile" || s === "FS_createPreloadedFile" || s === "FS_preloadFile" || s === "FS_unlink" || s === "addRunDependency" || s === "FS_createLazyFile" || s === "FS_createDevice" || s === "removeRunDependency";
    }
    function fe(s) {
      ce(s);
    }
    function ce(s) {
      Object.getOwnPropertyDescriptor(t, s) || Object.defineProperty(t, s, {
        configurable: true,
        get() {
          var a = `'${s}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)`;
          ge(s) && (a += ". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"), Y(a);
        }
      });
    }
    var Pe, Se, Ue = false;
    function Oe() {
      var s = ss.buffer;
      ye = new Int8Array(s), Be = new Int16Array(s), Mt = new Uint8Array(s), t.HEAPU16 = Ye = new Uint16Array(s), q = new Int32Array(s), he = new Uint32Array(s), Ie = new Float32Array(s), Je = new Float64Array(s), ne = new BigInt64Array(s), Pt = new BigUint64Array(s);
    }
    E(globalThis.Int32Array && globalThis.Float64Array && Int32Array.prototype.subarray && Int32Array.prototype.set, "JS engine does not provide full typed array support");
    function Z() {
      if (t.preRun) for (typeof t.preRun == "function" && (t.preRun = [
        t.preRun
      ]); t.preRun.length; ) rr(t.preRun.shift());
      $("preRun"), dn(Bn);
    }
    function se() {
      E(!Ue), Ue = true, W(), !t.noFSInit && !m.initialized && m.init(), Gr.__wasm_call_ctors(), m.ignorePermissions = false;
    }
    function ve() {
      if (W(), t.postRun) for (typeof t.postRun == "function" && (t.postRun = [
        t.postRun
      ]); t.postRun.length; ) rn(t.postRun.shift());
      $("postRun"), dn(Yt);
    }
    function Y(s) {
      var _a3;
      (_a3 = t.onAbort) == null ? void 0 : _a3.call(t, s), s = `Aborted(${s})`, M(s), B = true;
      var a = new WebAssembly.RuntimeError(s);
      throw Se == null ? void 0 : Se(a), a;
    }
    function _e(s, a) {
      return (...u) => {
        E(Ue, `native function \`${s}\` called before runtime initialization`);
        var p = Gr[s];
        return E(p, `exported native function \`${s}\` not found`), E(u.length <= a, `native function \`${s}\` called with ${u.length} args but expects ${a}`), p(...u);
      };
    }
    var G;
    function we() {
      return t.locateFile ? y("micropolisengine.wasm") : new URL("" + new URL("../assets/micropolisengine.Cu1FrRZ9.wasm", import.meta.url).href, import.meta.url).href;
    }
    function z(s) {
      if (s == G && P) return new Uint8Array(P);
      if (k) return k(s);
      throw "both async and sync fetching of the wasm failed";
    }
    async function le(s) {
      if (!P) try {
        var a = await x(s);
        return new Uint8Array(a);
      } catch {
      }
      return z(s);
    }
    async function me(s, a) {
      try {
        var u = await le(s), p = await WebAssembly.instantiate(u, a);
        return p;
      } catch (v) {
        M(`failed to asynchronously prepare wasm: ${v}`), A(s) && M(`warning: Loading from a file URI (${s}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`), Y(v);
      }
    }
    async function de(s, a, u) {
      if (!s && !o) try {
        var p = fetch(a, {
          credentials: "same-origin"
        }), v = await WebAssembly.instantiateStreaming(p, u);
        return v;
      } catch (S) {
        M(`wasm streaming compile failed: ${S}`), M("falling back to ArrayBuffer instantiation");
      }
      return me(a, u);
    }
    function Xe() {
      var s = {
        env: Al,
        wasi_snapshot_preview1: Al
      };
      return s;
    }
    async function qe() {
      function s(T, C) {
        return Gr = T.exports, Kf(Gr), Oe(), Gr;
      }
      var a = t;
      function u(T) {
        return E(t === a, "the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?"), a = null, s(T.instance);
      }
      var p = Xe();
      if (t.instantiateWasm) return new Promise((T, C) => {
        try {
          t.instantiateWasm(p, (N, X) => {
            T(s(N, X));
          });
        } catch (N) {
          M(`Module.instantiateWasm callback failed with error: ${N}`), C(N);
        }
      });
      G ?? (G = we());
      var v = await de(P, G, p), S = u(v);
      return S;
    }
    class it {
      constructor(a) {
        __publicField(this, "name", "ExitStatus");
        this.message = `Program terminated with exit(${a})`, this.status = a;
      }
    }
    var Be, q, ne, ye, Ie, Je, Ye, he, Pt, Mt, dn = (s) => {
      for (; s.length > 0; ) s.shift()(t);
    }, Yt = [], rn = (s) => Yt.push(s), Bn = [], rr = (s) => Bn.push(s), wn = true;
    function Xt(s) {
      return E(typeof s == "number", `ptrToString expects a number, got ${typeof s}`), s >>>= 0, "0x" + s.toString(16).padStart(8, "0");
    }
    var $t = (s) => {
      $t.shown || ($t.shown = {}), $t.shown[s] || ($t.shown[s] = 1, o && (s = "warning: " + s), M(s));
    }, fn = globalThis.TextDecoder && new TextDecoder(), jn = (s, a, u, p) => {
      var v = a + u;
      if (p) return v;
      for (; s[a] && !(a >= v); ) ++a;
      return a;
    }, Wt = (s, a = 0, u, p) => {
      var v = jn(s, a, u, p);
      if (v - a > 16 && s.buffer && fn) return fn.decode(s.subarray(a, v));
      for (var S = ""; a < v; ) {
        var T = s[a++];
        if (!(T & 128)) {
          S += String.fromCharCode(T);
          continue;
        }
        var C = s[a++] & 63;
        if ((T & 224) == 192) {
          S += String.fromCharCode((T & 31) << 6 | C);
          continue;
        }
        var N = s[a++] & 63;
        if ((T & 240) == 224 ? T = (T & 15) << 12 | C << 6 | N : ((T & 248) != 240 && $t(`Invalid UTF-8 leading byte ${Xt(T)} encountered when deserializing a UTF-8 string in wasm memory to a JS string!`), T = (T & 7) << 18 | C << 12 | N << 6 | s[a++] & 63), T < 65536) S += String.fromCharCode(T);
        else {
          var X = T - 65536;
          S += String.fromCharCode(55296 | X >> 10, 56320 | X & 1023);
        }
      }
      return S;
    }, hn = (s, a, u) => (E(typeof s == "number", `UTF8ToString expects a number (got ${typeof s})`), s ? Wt(Mt, s, a, u) : ""), Qe = (s, a, u, p) => Y(`Assertion failed: ${hn(s)}, at: ` + [
      a ? hn(a) : "unknown filename",
      u,
      p ? hn(p) : "unknown function"
    ]);
    class pn {
      constructor(a) {
        this.excPtr = a, this.ptr = a - 24;
      }
      set_type(a) {
        he[this.ptr + 4 >> 2] = a;
      }
      get_type() {
        return he[this.ptr + 4 >> 2];
      }
      set_destructor(a) {
        he[this.ptr + 8 >> 2] = a;
      }
      get_destructor() {
        return he[this.ptr + 8 >> 2];
      }
      set_caught(a) {
        a = a ? 1 : 0, ye[this.ptr + 12] = a;
      }
      get_caught() {
        return ye[this.ptr + 12] != 0;
      }
      set_rethrown(a) {
        a = a ? 1 : 0, ye[this.ptr + 13] = a;
      }
      get_rethrown() {
        return ye[this.ptr + 13] != 0;
      }
      init(a, u) {
        this.set_adjusted_ptr(0), this.set_type(a), this.set_destructor(u);
      }
      set_adjusted_ptr(a) {
        he[this.ptr + 16 >> 2] = a;
      }
      get_adjusted_ptr() {
        return he[this.ptr + 16 >> 2];
      }
    }
    var ir = (s, a, u) => {
      var p = new pn(s);
      p.init(a, u), E(false, "Exception thrown, but exception catching is not enabled. Compile with -sNO_DISABLE_EXCEPTION_CATCHING or -sEXCEPTION_CATCHING_ALLOWED=[..] to catch.");
    }, An = () => {
      E(Ft.varargs != null);
      var s = q[+Ft.varargs >> 2];
      return Ft.varargs += 4, s;
    }, bn = An, Ke = {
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
        var a = Ke.isAbs(s), u = s.slice(-1) === "/";
        return s = Ke.normalizeArray(s.split("/").filter((p) => !!p), !a).join("/"), !s && !a && (s = "."), s && u && (s += "/"), (a ? "/" : "") + s;
      },
      dirname: (s) => {
        var a = Ke.splitPath(s), u = a[0], p = a[1];
        return !u && !p ? "." : (p && (p = p.slice(0, -1)), u + p);
      },
      basename: (s) => s && s.match(/([^\/]+|\/)\/*$/)[1],
      join: (...s) => Ke.normalize(s.join("/")),
      join2: (s, a) => Ke.normalize(s + "/" + a)
    }, mn = () => {
      if (o) {
        var s = d("node:crypto");
        return (a) => s.randomFillSync(a);
      }
      return (a) => (crypto.getRandomValues(a), 0);
    }, Pn = (s) => (Pn = mn())(s), gn = {
      resolve: (...s) => {
        for (var a = "", u = false, p = s.length - 1; p >= -1 && !u; p--) {
          var v = p >= 0 ? s[p] : m.cwd();
          if (typeof v != "string") throw new TypeError("Arguments to path.resolve must be strings");
          if (!v) return "";
          a = v + "/" + a, u = Ke.isAbs(v);
        }
        return a = Ke.normalizeArray(a.split("/").filter((S) => !!S), !u).join("/"), (u ? "/" : "") + a || ".";
      },
      relative: (s, a) => {
        s = gn.resolve(s).slice(1), a = gn.resolve(a).slice(1);
        function u(X) {
          for (var ae = 0; ae < X.length && X[ae] === ""; ae++) ;
          for (var xe = X.length - 1; xe >= 0 && X[xe] === ""; xe--) ;
          return ae > xe ? [] : X.slice(ae, xe - ae + 1);
        }
        for (var p = u(s.split("/")), v = u(a.split("/")), S = Math.min(p.length, v.length), T = S, C = 0; C < S; C++) if (p[C] !== v[C]) {
          T = C;
          break;
        }
        for (var N = [], C = T; C < p.length; C++) N.push("..");
        return N = N.concat(v.slice(T)), N.join("/");
      }
    }, $n = [], Wn = (s) => {
      for (var a = 0, u = 0; u < s.length; ++u) {
        var p = s.charCodeAt(u);
        p <= 127 ? a++ : p <= 2047 ? a += 2 : p >= 55296 && p <= 57343 ? (a += 4, ++u) : a += 3;
      }
      return a;
    }, sr = (s, a, u, p) => {
      if (E(typeof s == "string", `stringToUTF8Array expects a string (got ${typeof s})`), !(p > 0)) return 0;
      for (var v = u, S = u + p - 1, T = 0; T < s.length; ++T) {
        var C = s.codePointAt(T);
        if (C <= 127) {
          if (u >= S) break;
          a[u++] = C;
        } else if (C <= 2047) {
          if (u + 1 >= S) break;
          a[u++] = 192 | C >> 6, a[u++] = 128 | C & 63;
        } else if (C <= 65535) {
          if (u + 2 >= S) break;
          a[u++] = 224 | C >> 12, a[u++] = 128 | C >> 6 & 63, a[u++] = 128 | C & 63;
        } else {
          if (u + 3 >= S) break;
          C > 1114111 && $t(`Invalid Unicode code point ${Xt(C)} encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF).`), a[u++] = 240 | C >> 18, a[u++] = 128 | C >> 12 & 63, a[u++] = 128 | C >> 6 & 63, a[u++] = 128 | C & 63, T++;
        }
      }
      return a[u] = 0, u - v;
    }, wr = (s, a, u) => {
      var p = Wn(s) + 1, v = new Array(p), S = sr(s, v, 0, v.length);
      return v.length = S, v;
    }, Wr = () => {
      var _a3;
      if (!$n.length) {
        var s = null;
        if (o) {
          var a = 256, u = Buffer.alloc(a), p = 0, v = process.stdin.fd;
          try {
            p = g.readSync(v, u, 0, a);
          } catch (S) {
            if (S.toString().includes("EOF")) p = 0;
            else throw S;
          }
          p > 0 && (s = u.slice(0, p).toString("utf-8"));
        } else ((_a3 = globalThis.window) == null ? void 0 : _a3.prompt) && (s = window.prompt("Input: "), s !== null && (s += `
`));
        if (!s) return null;
        $n = wr(s);
      }
      return $n.shift();
    }, vn = {
      ttys: [],
      init() {
      },
      shutdown() {
      },
      register(s, a) {
        vn.ttys[s] = {
          input: [],
          output: [],
          ops: a
        }, m.registerDevice(s, vn.stream_ops);
      },
      stream_ops: {
        open(s) {
          var a = vn.ttys[s.node.rdev];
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
          for (var S = 0, T = 0; T < p; T++) {
            var C;
            try {
              C = s.tty.ops.get_char(s.tty);
            } catch {
              throw new m.ErrnoError(29);
            }
            if (C === void 0 && S === 0) throw new m.ErrnoError(6);
            if (C == null) break;
            S++, a[u + T] = C;
          }
          return S && (s.node.atime = Date.now()), S;
        },
        write(s, a, u, p, v) {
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
          a === null || a === 10 ? (_(Wt(s.output)), s.output = []) : a != 0 && s.output.push(a);
        },
        fsync(s) {
          var _a3;
          ((_a3 = s.output) == null ? void 0 : _a3.length) > 0 && (_(Wt(s.output)), s.output = []);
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
          var _a3;
          ((_a3 = s.output) == null ? void 0 : _a3.length) > 0 && (M(Wt(s.output)), s.output = []);
        }
      }
    }, or = (s) => {
      Y("internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported");
    }, De = {
      ops_table: null,
      mount(s) {
        return De.createNode(null, "/", 16895, 0);
      },
      createNode(s, a, u, p) {
        if (m.isBlkdev(u) || m.isFIFO(u)) throw new m.ErrnoError(63);
        De.ops_table || (De.ops_table = {
          dir: {
            node: {
              getattr: De.node_ops.getattr,
              setattr: De.node_ops.setattr,
              lookup: De.node_ops.lookup,
              mknod: De.node_ops.mknod,
              rename: De.node_ops.rename,
              unlink: De.node_ops.unlink,
              rmdir: De.node_ops.rmdir,
              readdir: De.node_ops.readdir,
              symlink: De.node_ops.symlink
            },
            stream: {
              llseek: De.stream_ops.llseek
            }
          },
          file: {
            node: {
              getattr: De.node_ops.getattr,
              setattr: De.node_ops.setattr
            },
            stream: {
              llseek: De.stream_ops.llseek,
              read: De.stream_ops.read,
              write: De.stream_ops.write,
              mmap: De.stream_ops.mmap,
              msync: De.stream_ops.msync
            }
          },
          link: {
            node: {
              getattr: De.node_ops.getattr,
              setattr: De.node_ops.setattr,
              readlink: De.node_ops.readlink
            },
            stream: {}
          },
          chrdev: {
            node: {
              getattr: De.node_ops.getattr,
              setattr: De.node_ops.setattr
            },
            stream: m.chrdev_stream_ops
          }
        });
        var v = m.createNode(s, a, u, p);
        return m.isDir(v.mode) ? (v.node_ops = De.ops_table.dir.node, v.stream_ops = De.ops_table.dir.stream, v.contents = {}) : m.isFile(v.mode) ? (v.node_ops = De.ops_table.file.node, v.stream_ops = De.ops_table.file.stream, v.usedBytes = 0, v.contents = De.emptyFileContents ?? (De.emptyFileContents = new Uint8Array(0))) : m.isLink(v.mode) ? (v.node_ops = De.ops_table.link.node, v.stream_ops = De.ops_table.link.stream) : m.isChrdev(v.mode) && (v.node_ops = De.ops_table.chrdev.node, v.stream_ops = De.ops_table.chrdev.stream), v.atime = v.mtime = v.ctime = Date.now(), s && (s.contents[a] = v, s.atime = s.mtime = s.ctime = v.atime), v;
      },
      getFileDataAsTypedArray(s) {
        return E(m.isFile(s.mode), "getFileDataAsTypedArray called on non-file"), s.contents.subarray(0, s.usedBytes);
      },
      expandFileStorage(s, a) {
        var u = s.contents.length;
        if (!(u >= a)) {
          var p = 1024 * 1024;
          a = Math.max(a, u * (u < p ? 2 : 1.125) >>> 0), u && (a = Math.max(a, 256));
          var v = De.getFileDataAsTypedArray(s);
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
          a.size !== void 0 && De.resizeFileStorage(s, a.size);
        },
        lookup(s, a) {
          throw new m.ErrnoError(44);
        },
        mknod(s, a, u, p) {
          return De.createNode(s, a, u, p);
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
          var p = De.createNode(s, a, 41471, 0);
          return p.link = u, p;
        },
        readlink(s) {
          if (!m.isLink(s.mode)) throw new m.ErrnoError(28);
          return s.link;
        }
      },
      stream_ops: {
        read(s, a, u, p, v) {
          var S = s.node.contents;
          if (v >= s.node.usedBytes) return 0;
          var T = Math.min(s.node.usedBytes - v, p);
          return E(T >= 0), a.set(S.subarray(v, v + T), u), T;
        },
        write(s, a, u, p, v, S) {
          if (E(a.subarray, "FS.write expects a TypedArray"), a.buffer === ye.buffer && (S = false), !p) return 0;
          var T = s.node;
          return T.mtime = T.ctime = Date.now(), S ? (E(v === 0, "canOwn must imply no weird position inside the file"), T.contents = a.subarray(u, u + p), T.usedBytes = p) : T.usedBytes === 0 && v === 0 ? (T.contents = a.slice(u, u + p), T.usedBytes = p) : (De.expandFileStorage(T, v + p), T.contents.set(a.subarray(u, u + p), v), T.usedBytes = Math.max(T.usedBytes, v + p)), p;
        },
        llseek(s, a, u) {
          var p = a;
          if (u === 1 ? p += s.position : u === 2 && m.isFile(s.node.mode) && (p += s.node.usedBytes), p < 0) throw new m.ErrnoError(28);
          return p;
        },
        mmap(s, a, u, p, v) {
          if (!m.isFile(s.node.mode)) throw new m.ErrnoError(43);
          var S, T, C = s.node.contents;
          if (!(v & 2) && C.buffer === ye.buffer) T = false, S = C.byteOffset;
          else {
            if (T = true, S = or(), !S) throw new m.ErrnoError(48);
            C && ((u > 0 || u + a < C.length) && (C.subarray ? C = C.subarray(u, u + a) : C = Array.prototype.slice.call(C, u, u + a)), ye.set(C, S));
          }
          return {
            ptr: S,
            allocated: T
          };
        },
        msync(s, a, u, p, v) {
          return De.stream_ops.write(s, a, 0, p, u, false), 0;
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
    }, Hr = (s) => (typeof s == "string" && (s = wr(s)), s.subarray || (s = new Uint8Array(s)), s), br = (s, a) => {
      var u = 0;
      return s && (u |= 365), a && (u |= 146), u;
    }, U = (s) => hn(Tl(s)), V = {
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
      var a = await x(s);
      return E(a, `Loading data file "${s}" failed (no arrayBuffer).`), new Uint8Array(a);
    }, Fe = (...s) => m.createDataFile(...s), ze = (s) => {
      for (var a = s; ; ) {
        if (!Ze[s]) return s;
        s = a + Math.random();
      }
    }, Me = 0, st = null, Ze = {}, bt = null, jt = (s) => {
      var _a3;
      if (Me--, (_a3 = t.monitorRunDependencies) == null ? void 0 : _a3.call(t, Me), E(s, "removeRunDependency requires an ID"), E(Ze[s]), delete Ze[s], Me == 0 && (bt !== null && (clearInterval(bt), bt = null), st)) {
        var a = st;
        st = null, a();
      }
    }, Zt = (s) => {
      var _a3, _b3;
      Me++, (_a3 = t.monitorRunDependencies) == null ? void 0 : _a3.call(t, Me), E(s, "addRunDependency requires an ID"), E(!Ze[s]), Ze[s] = 1, bt === null && globalThis.setInterval && (bt = setInterval(() => {
        if (B) {
          clearInterval(bt), bt = null;
          return;
        }
        var a = false;
        for (var u in Ze) a || (a = true, M("still waiting on run dependencies:")), M(`dependency: ${u}`);
        a && M("(end of list)");
      }, 1e4), (_b3 = bt.unref) == null ? void 0 : _b3.call(bt));
    }, Sn = [], It = async (s, a) => {
      typeof Browser < "u" && Browser.init();
      for (var u of Sn) if (u.canHandle(a)) return E(u.handle.constructor.name === "AsyncFunction", "Filesystem plugin handlers must be async functions (See #24914)"), u.handle(s, a);
      return s;
    }, Ut = async (s, a, u, p, v, S, T, C) => {
      var N = a ? gn.resolve(Ke.join2(s, a)) : s, X = ze(`cp ${N}`);
      Zt(X);
      try {
        var ae = u;
        typeof u == "string" && (ae = await Te(u)), ae = await It(ae, N), C == null ? void 0 : C(), S || Fe(s, a, ae, p, v, T);
      } finally {
        jt(X);
      }
    }, Rt = (s, a, u, p, v, S, T, C, N, X) => {
      Ut(s, a, u, p, v, C, N, X).then(S).catch(T);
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
          super(Ue ? U(s) : "");
          __publicField(this, "name", "ErrnoError");
          this.errno = s;
          for (var a in V) if (V[a] === s) {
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
        a.follow_mount ?? (a.follow_mount = true), Ke.isAbs(s) || (s = m.cwd() + "/" + s);
        e: for (var u = 0; u < 40; u++) {
          for (var p = s.split("/").filter((X) => !!X), v = m.root, S = "/", T = 0; T < p.length; T++) {
            var C = T === p.length - 1;
            if (C && a.parent) break;
            if (p[T] !== ".") {
              if (p[T] === "..") {
                if (S = Ke.dirname(S), m.isRoot(v)) {
                  s = S + "/" + p.slice(T + 1).join("/"), u--;
                  continue e;
                } else v = v.parent;
                continue;
              }
              S = Ke.join2(S, p[T]);
              try {
                v = m.lookupNode(v, p[T]);
              } catch (X) {
                if ((X == null ? void 0 : X.errno) === 44 && C && a.noent_okay) return {
                  path: S
                };
                throw X;
              }
              if (m.isMountpoint(v) && (!C || a.follow_mount) && (v = v.mounted.root), m.isLink(v.mode) && (!C || a.follow)) {
                if (!v.node_ops.readlink) throw new m.ErrnoError(52);
                var N = v.node_ops.readlink(v);
                Ke.isAbs(N) || (N = Ke.dirname(S) + "/" + N), s = N + "/" + p.slice(T + 1).join("/");
                continue e;
              }
            }
          }
          return {
            path: S,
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
          var S = v.name;
          if (v.parent.id === s.id && S === a) return v;
        }
        return m.lookup(s, a);
      },
      createNode(s, a, u, p) {
        E(typeof s == "object");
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
        } catch (S) {
          return S.errno;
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
        return E(a >= -1), s = Object.assign(new m.FSStream(), s), a == -1 && (a = m.nextfd()), s.fd = a, m.streams[a] = s, s;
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
        typeof s == "function" && (a = s, s = false), m.syncFSRequests++, m.syncFSRequests > 1 && M(`warning: ${m.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);
        var u = m.getMounts(m.root.mount), p = 0;
        function v(C) {
          return E(m.syncFSRequests > 0), m.syncFSRequests--, a(C);
        }
        function S(C) {
          if (C) return S.errored ? void 0 : (S.errored = true, v(C));
          ++p >= u.length && v(null);
        }
        for (var T of u) T.type.syncfs ? T.type.syncfs(T, s, S) : S(null);
      },
      mount(s, a, u) {
        if (typeof s == "string") throw s;
        var p = u === "/", v = !u, S;
        if (p && m.root) throw new m.ErrnoError(10);
        if (!p && !v) {
          var T = m.lookupPath(u, {
            follow_mount: false
          });
          if (u = T.path, S = T.node, m.isMountpoint(S)) throw new m.ErrnoError(10);
          if (!m.isDir(S.mode)) throw new m.ErrnoError(54);
        }
        var C = {
          type: s,
          opts: a,
          mountpoint: u,
          mounts: []
        }, N = s.mount(C);
        return N.mount = C, C.root = N, p ? m.root = N : S && (S.mounted = C, S.mount && S.mount.mounts.push(C)), N;
      },
      unmount(s) {
        var a = m.lookupPath(s, {
          follow_mount: false
        });
        if (!m.isMountpoint(a.node)) throw new m.ErrnoError(28);
        var u = a.node, p = u.mounted, v = m.getMounts(p);
        for (var [S, T] of Object.entries(m.nameTable)) for (; T; ) {
          var C = T.name_next;
          v.includes(T.mount) && m.destroyNode(T), T = C;
        }
        u.mounted = null;
        var N = u.mount.mounts.indexOf(p);
        E(N !== -1), u.mount.mounts.splice(N, 1);
      },
      lookup(s, a) {
        return s.node_ops.lookup(s, a);
      },
      mknod(s, a, u) {
        var p = m.lookupPath(s, {
          parent: true
        }), v = p.node, S = Ke.basename(s);
        if (!S) throw new m.ErrnoError(28);
        if (S === "." || S === "..") throw new m.ErrnoError(20);
        var T = m.mayCreate(v, S);
        if (T) throw new m.ErrnoError(T);
        if (!v.node_ops.mknod) throw new m.ErrnoError(63);
        return v.node_ops.mknod(v, S, a, u);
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
          (p || Ke.isAbs(s)) && (p += "/"), p += v;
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
        if (!gn.resolve(s)) throw new m.ErrnoError(44);
        var u = m.lookupPath(a, {
          parent: true
        }), p = u.node;
        if (!p) throw new m.ErrnoError(44);
        var v = Ke.basename(a), S = m.mayCreate(p, v);
        if (S) throw new m.ErrnoError(S);
        if (!p.node_ops.symlink) throw new m.ErrnoError(63);
        return p.node_ops.symlink(p, v, s);
      },
      rename(s, a) {
        var u = Ke.dirname(s), p = Ke.dirname(a), v = Ke.basename(s), S = Ke.basename(a), T, C, N;
        if (T = m.lookupPath(s, {
          parent: true
        }), C = T.node, T = m.lookupPath(a, {
          parent: true
        }), N = T.node, !C || !N) throw new m.ErrnoError(44);
        if (C.mount !== N.mount) throw new m.ErrnoError(75);
        var X = m.lookupNode(C, v), ae = gn.relative(s, p);
        if (ae.charAt(0) !== ".") throw new m.ErrnoError(28);
        if (ae = gn.relative(a, u), ae.charAt(0) !== ".") throw new m.ErrnoError(55);
        var xe;
        try {
          xe = m.lookupNode(N, S);
        } catch {
        }
        if (X !== xe) {
          var ke = m.isDir(X.mode), ue = m.mayDelete(C, v, ke);
          if (ue) throw new m.ErrnoError(ue);
          if (ue = xe ? m.mayDelete(N, S, ke) : m.mayCreate(N, S), ue) throw new m.ErrnoError(ue);
          if (!C.node_ops.rename) throw new m.ErrnoError(63);
          if (m.isMountpoint(X) || xe && m.isMountpoint(xe)) throw new m.ErrnoError(10);
          if (N !== C && (ue = m.nodePermissions(C, "w"), ue)) throw new m.ErrnoError(ue);
          m.hashRemoveNode(X);
          try {
            C.node_ops.rename(X, N, S), X.parent = N;
          } catch (Ne) {
            throw Ne;
          } finally {
            m.hashAddNode(X);
          }
        }
      },
      rmdir(s) {
        var a = m.lookupPath(s, {
          parent: true
        }), u = a.node, p = Ke.basename(s), v = m.lookupNode(u, p), S = m.mayDelete(u, p, true);
        if (S) throw new m.ErrnoError(S);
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
        var p = Ke.basename(s), v = m.lookupNode(u, p), S = m.mayDelete(u, p, false);
        if (S) throw new m.ErrnoError(S);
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
          var S = m.lookupPath(s, {
            follow: !p
          });
          v = S.node;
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
        }), v = p.node, S = m.checkOpExists(v.node_ops.setattr, 63);
        S(v, {
          atime: a,
          mtime: u
        });
      },
      open(s, a, u = 438) {
        if (s === "") throw new m.ErrnoError(44);
        a = zr(a), a & 64 ? u = u & 4095 | 32768 : u = 0;
        var p, v;
        if (typeof s == "object") p = s;
        else {
          v = s.endsWith("/");
          var S = m.lookupPath(s, {
            follow: !(a & 131072),
            noent_okay: true
          });
          p = S.node, s = S.path;
        }
        var T = false;
        if (a & 64) if (p) {
          if (a & 128) throw new m.ErrnoError(20);
        } else {
          if (v) throw new m.ErrnoError(31);
          p = m.mknod(s, u | 511, 0), T = true;
        }
        if (!p) throw new m.ErrnoError(44);
        if (m.isChrdev(p.mode) && (a &= -513), a & 65536 && !m.isDir(p.mode)) throw new m.ErrnoError(54);
        if (!T) {
          var C = m.mayOpen(p, a);
          if (C) throw new m.ErrnoError(C);
        }
        a & 512 && !T && m.truncate(p, 0), a &= -131713;
        var N = m.createStream({
          node: p,
          path: m.getPath(p),
          flags: a,
          seekable: true,
          position: 0,
          stream_ops: p.stream_ops,
          ungotten: [],
          error: false
        });
        return N.stream_ops.open && N.stream_ops.open(N), T && m.chmod(p, u & 511), N;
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
        if (E(u >= 0), p < 0 || v < 0) throw new m.ErrnoError(28);
        if (m.isClosed(s)) throw new m.ErrnoError(8);
        if ((s.flags & 2097155) === 1) throw new m.ErrnoError(8);
        if (m.isDir(s.node.mode)) throw new m.ErrnoError(31);
        if (!s.stream_ops.read) throw new m.ErrnoError(28);
        var S = typeof v < "u";
        if (!S) v = s.position;
        else if (!s.seekable) throw new m.ErrnoError(70);
        var T = s.stream_ops.read(s, a, u, p, v);
        return S || (s.position += T), T;
      },
      write(s, a, u, p, v, S) {
        if (E(u >= 0), E(a.subarray, "FS.write expects a TypedArray"), p < 0 || v < 0) throw new m.ErrnoError(28);
        if (m.isClosed(s)) throw new m.ErrnoError(8);
        if (!(s.flags & 2097155)) throw new m.ErrnoError(8);
        if (m.isDir(s.node.mode)) throw new m.ErrnoError(31);
        if (!s.stream_ops.write) throw new m.ErrnoError(28);
        s.seekable && s.flags & 1024 && m.llseek(s, 0, 2);
        var T = typeof v < "u";
        if (!T) v = s.position;
        else if (!s.seekable) throw new m.ErrnoError(70);
        var C = s.stream_ops.write(s, a, u, p, v, S);
        return T || (s.position += C), C;
      },
      mmap(s, a, u, p, v) {
        if (p & 2 && !(v & 2) && (s.flags & 2097155) !== 2) throw new m.ErrnoError(2);
        if ((s.flags & 2097155) === 1) throw new m.ErrnoError(2);
        if (!s.stream_ops.mmap) throw new m.ErrnoError(43);
        if (!a) throw new m.ErrnoError(28);
        return s.stream_ops.mmap(s, a, u, p, v);
      },
      msync(s, a, u, p, v) {
        return E(u >= 0), s.stream_ops.msync ? s.stream_ops.msync(s, a, u, p, v) : 0;
      },
      ioctl(s, a, u) {
        if (!s.stream_ops.ioctl) throw new m.ErrnoError(59);
        return s.stream_ops.ioctl(s, a, u);
      },
      readFile(s, a = {}) {
        a.flags = a.flags || 0, a.encoding = a.encoding || "binary", a.encoding !== "utf8" && a.encoding !== "binary" && Y(`Invalid encoding type "${a.encoding}"`);
        var u = m.open(s, a.flags), p = m.stat(s), v = p.size, S = new Uint8Array(v);
        return m.read(u, S, 0, v, 0), a.encoding === "utf8" && (S = Wt(S)), m.close(u), S;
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
          write: (p, v, S, T, C) => T,
          llseek: () => 0
        }), m.mkdev("/dev/null", m.makedev(1, 3)), vn.register(m.makedev(5, 0), vn.default_tty_ops), vn.register(m.makedev(6, 0), vn.default_tty1_ops), m.mkdev("/dev/tty", m.makedev(5, 0)), m.mkdev("/dev/tty1", m.makedev(6, 0));
        var s = new Uint8Array(1024), a = 0, u = () => (a === 0 && (Pn(s), a = s.byteLength), s[--a]);
        m.createDevice("/dev", "random", u), m.createDevice("/dev", "urandom", u), m.mkdir("/dev/shm"), m.mkdir("/dev/shm/tmp");
      },
      createSpecialDirectories() {
        m.mkdir("/proc");
        var s = m.mkdir("/proc/self");
        m.mkdir("/proc/self/fd"), m.mount({
          mount() {
            var a = m.createNode(s, "fd", 16895, 73);
            return a.stream_ops = {
              llseek: De.stream_ops.llseek
            }, a.node_ops = {
              lookup(u, p) {
                var v = +p, S = m.getStreamChecked(v), T = {
                  parent: null,
                  mount: {
                    mountpoint: "fake"
                  },
                  node_ops: {
                    readlink: () => S.path
                  },
                  id: v + 1
                };
                return T.parent = T, T;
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
        var p = m.open("/dev/stdin", 0), v = m.open("/dev/stdout", 1), S = m.open("/dev/stderr", 1);
        E(p.fd === 0, `invalid handle for stdin (${p.fd})`), E(v.fd === 1, `invalid handle for stdout (${v.fd})`), E(S.fd === 2, `invalid handle for stderr (${S.fd})`);
      },
      staticInit() {
        m.nameTable = new Array(4096), m.mount(De, {}, "/"), m.createDefaultDirectories(), m.createDefaultDevices(), m.createSpecialDirectories(), m.filesystems = {
          MEMFS: De
        };
      },
      init(s, a, u) {
        E(!m.initialized, "FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)"), m.initialized = true, s ?? (s = t.stdin), a ?? (a = t.stdout), u ?? (u = t.stderr), m.createStandardStreams(s, a, u);
      },
      quit() {
        m.initialized = false, vo(0);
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
          p.parentExists = true, p.parentPath = u.path, p.parentObject = u.node, p.name = Ke.basename(s), u = m.lookupPath(s, {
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
          var S = v.pop();
          if (S) {
            var T = Ke.join2(s, S);
            try {
              m.mkdir(T);
            } catch (C) {
              if (C.errno != 20) throw C;
            }
            s = T;
          }
        }
        return T;
      },
      createFile(s, a, u, p, v) {
        var S = Ke.join2(typeof s == "string" ? s : m.getPath(s), a), T = br(p, v);
        return m.create(S, T);
      },
      createDataFile(s, a, u, p, v, S) {
        var T = a;
        s && (s = typeof s == "string" ? s : m.getPath(s), T = a ? Ke.join2(s, a) : s);
        var C = br(p, v), N = m.create(T, C);
        if (u) {
          u = Hr(u), m.chmod(N, C | 146);
          var X = m.open(N, 577);
          m.write(X, u, 0, u.length, 0, S), m.close(X), m.chmod(N, C);
        }
      },
      createDevice(s, a, u, p) {
        var _a3;
        var v = Ke.join2(typeof s == "string" ? s : m.getPath(s), a), S = br(!!u, !!p);
        (_a3 = m.createDevice).major ?? (_a3.major = 64);
        var T = m.makedev(m.createDevice.major++, 0);
        return m.registerDevice(T, {
          open(C) {
            C.seekable = false;
          },
          close(C) {
            var _a4;
            ((_a4 = p == null ? void 0 : p.buffer) == null ? void 0 : _a4.length) && p(10);
          },
          read(C, N, X, ae, xe) {
            for (var ke = 0, ue = 0; ue < ae; ue++) {
              var Ne;
              try {
                Ne = u();
              } catch {
                throw new m.ErrnoError(29);
              }
              if (Ne === void 0 && ke === 0) throw new m.ErrnoError(6);
              if (Ne == null) break;
              ke++, N[X + ue] = Ne;
            }
            return ke && (C.node.atime = Date.now()), ke;
          },
          write(C, N, X, ae, xe) {
            for (var ke = 0; ke < ae; ke++) try {
              p(N[X + ke]);
            } catch {
              throw new m.ErrnoError(29);
            }
            return ae && (C.node.mtime = C.node.ctime = Date.now()), ke;
          }
        }), m.mkdev(v, S, T);
      },
      forceLoadFile(s) {
        if (s.isDevice || s.isFolder || s.link || s.contents) return true;
        if (globalThis.XMLHttpRequest) Y("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");
        else try {
          s.contents = k(s.url);
        } catch {
          throw new m.ErrnoError(29);
        }
      },
      createLazyFile(s, a, u, p, v) {
        class S {
          constructor() {
            __publicField(this, "lengthKnown", false);
            __publicField(this, "chunks", []);
          }
          get(ke) {
            if (!(ke > this.length - 1 || ke < 0)) {
              var ue = ke % this.chunkSize, Ne = ke / this.chunkSize | 0;
              return this.getter(Ne)[ue];
            }
          }
          setDataGetter(ke) {
            this.getter = ke;
          }
          cacheLength() {
            var ke = new XMLHttpRequest();
            ke.open("HEAD", u, false), ke.send(null), ke.status >= 200 && ke.status < 300 || ke.status === 304 || Y("Couldn't load " + u + ". Status: " + ke.status);
            var ue = Number(ke.getResponseHeader("Content-length")), Ne, je = (Ne = ke.getResponseHeader("Accept-Ranges")) && Ne === "bytes", at = (Ne = ke.getResponseHeader("Content-Encoding")) && Ne === "gzip", tt = 1024 * 1024;
            je || (tt = ue);
            var ut = (Ht, on) => {
              Ht > on && Y("invalid range (" + Ht + ", " + on + ") or no bytes requested!"), on > ue - 1 && Y("only " + ue + " bytes available! programmer error!");
              var Et = new XMLHttpRequest();
              return Et.open("GET", u, false), ue !== tt && Et.setRequestHeader("Range", "bytes=" + Ht + "-" + on), Et.responseType = "arraybuffer", Et.overrideMimeType && Et.overrideMimeType("text/plain; charset=x-user-defined"), Et.send(null), Et.status >= 200 && Et.status < 300 || Et.status === 304 || Y("Couldn't load " + u + ". Status: " + Et.status), Et.response !== void 0 ? new Uint8Array(Et.response || []) : wr(Et.responseText || "");
            }, St = this;
            St.setDataGetter((Ht) => {
              var on = Ht * tt, Et = (Ht + 1) * tt - 1;
              return Et = Math.min(Et, ue - 1), typeof St.chunks[Ht] > "u" && (St.chunks[Ht] = ut(on, Et)), typeof St.chunks[Ht] > "u" && Y("doXHR failed!"), St.chunks[Ht];
            }), (at || !ue) && (tt = ue = 1, ue = this.getter(0).length, tt = ue, _("LazyFiles on gzip forces download of the whole file when length is accessed")), this._length = ue, this._chunkSize = tt, this.lengthKnown = true;
          }
          get length() {
            return this.lengthKnown || this.cacheLength(), this._length;
          }
          get chunkSize() {
            return this.lengthKnown || this.cacheLength(), this._chunkSize;
          }
        }
        if (globalThis.XMLHttpRequest) {
          i || Y("Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc");
          var T = new S(), C = {
            isDevice: false,
            contents: T
          };
        } else var C = {
          isDevice: false,
          url: u
        };
        var N = m.createFile(s, a, C, p, v);
        C.contents ? N.contents = C.contents : C.url && (N.contents = null, N.url = C.url), Object.defineProperties(N, {
          usedBytes: {
            get: function() {
              return this.contents.length;
            }
          }
        });
        var X = {};
        for (const [xe, ke] of Object.entries(N.stream_ops)) X[xe] = (...ue) => (m.forceLoadFile(N), ke(...ue));
        function ae(xe, ke, ue, Ne, je) {
          var at = xe.node.contents;
          if (je >= at.length) return 0;
          var tt = Math.min(at.length - je, Ne);
          if (E(tt >= 0), at.slice) for (var ut = 0; ut < tt; ut++) ke[ue + ut] = at[je + ut];
          else for (var ut = 0; ut < tt; ut++) ke[ue + ut] = at.get(je + ut);
          return tt;
        }
        return X.read = (xe, ke, ue, Ne, je) => (m.forceLoadFile(N), ae(xe, ke, ue, Ne, je)), X.mmap = (xe, ke, ue, Ne, je) => {
          m.forceLoadFile(N);
          var at = or();
          if (!at) throw new m.ErrnoError(48);
          return ae(xe, ye, at, ke, ue), {
            ptr: at,
            allocated: true
          };
        }, N.stream_ops = X, N;
      }
    }, Ft = {
      calculateAt(s, a, u) {
        if (Ke.isAbs(a)) return a;
        var p;
        if (s === -100) p = m.cwd();
        else {
          var v = Ft.getStreamFromFD(s);
          p = v.path;
        }
        if (a.length == 0) {
          if (!u) throw new m.ErrnoError(44);
          return p;
        }
        return p + "/" + a;
      },
      writeStat(s, a) {
        he[s >> 2] = a.dev, he[s + 4 >> 2] = a.mode, he[s + 8 >> 2] = a.nlink, he[s + 12 >> 2] = a.uid, he[s + 16 >> 2] = a.gid, he[s + 20 >> 2] = a.rdev, ne[s + 24 >> 3] = BigInt(a.size), q[s + 32 >> 2] = 4096, q[s + 36 >> 2] = a.blocks;
        var u = a.atime.getTime(), p = a.mtime.getTime(), v = a.ctime.getTime();
        return ne[s + 40 >> 3] = BigInt(Math.floor(u / 1e3)), he[s + 48 >> 2] = u % 1e3 * 1e3 * 1e3, ne[s + 56 >> 3] = BigInt(Math.floor(p / 1e3)), he[s + 64 >> 2] = p % 1e3 * 1e3 * 1e3, ne[s + 72 >> 3] = BigInt(Math.floor(v / 1e3)), he[s + 80 >> 2] = v % 1e3 * 1e3 * 1e3, ne[s + 88 >> 3] = BigInt(a.ino), 0;
      },
      writeStatFs(s, a) {
        he[s + 4 >> 2] = a.bsize, he[s + 60 >> 2] = a.bsize, ne[s + 8 >> 3] = BigInt(a.blocks), ne[s + 16 >> 3] = BigInt(a.bfree), ne[s + 24 >> 3] = BigInt(a.bavail), ne[s + 32 >> 3] = BigInt(a.files), ne[s + 40 >> 3] = BigInt(a.ffree), he[s + 48 >> 2] = a.fsid, he[s + 64 >> 2] = a.flags, he[s + 56 >> 2] = a.namelen;
      },
      doMsync(s, a, u, p, v) {
        if (!m.isFile(a.node.mode)) throw new m.ErrnoError(43);
        if (p & 2) return 0;
        var S = Mt.slice(s, s + u);
        m.msync(a, S, v, u, p);
      },
      getStreamFromFD(s) {
        var a = m.getStreamChecked(s);
        return a;
      },
      varargs: void 0,
      getStr(s) {
        var a = hn(s);
        return a;
      }
    };
    function Sr(s, a, u) {
      Ft.varargs = u;
      try {
        var p = Ft.getStreamFromFD(s);
        switch (a) {
          case 0: {
            var v = An();
            if (v < 0) return -28;
            for (; m.streams[v]; ) v++;
            var S;
            return S = m.dupStream(p, v), S.fd;
          }
          case 1:
          case 2:
            return 0;
          case 3:
            return p.flags;
          case 4: {
            var v = An();
            return p.flags |= v, 0;
          }
          case 12: {
            var v = bn(), T = 0;
            return Be[v + T >> 1] = 2, 0;
          }
          case 13:
          case 14:
            return 0;
        }
        return -28;
      } catch (C) {
        if (typeof m > "u" || C.name !== "ErrnoError") throw C;
        return -C.errno;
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
              var v = p.tty.ops.ioctl_tcgets(p), S = bn();
              q[S >> 2] = v.c_iflag || 0, q[S + 4 >> 2] = v.c_oflag || 0, q[S + 8 >> 2] = v.c_cflag || 0, q[S + 12 >> 2] = v.c_lflag || 0;
              for (var T = 0; T < 32; T++) ye[S + T + 17] = v.c_cc[T] || 0;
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
              for (var S = bn(), C = q[S >> 2], N = q[S + 4 >> 2], X = q[S + 8 >> 2], ae = q[S + 12 >> 2], xe = [], T = 0; T < 32; T++) xe.push(ye[S + T + 17]);
              return p.tty.ops.ioctl_tcsets(p.tty, a, {
                c_iflag: C,
                c_oflag: N,
                c_cflag: X,
                c_lflag: ae,
                c_cc: xe
              });
            }
            return 0;
          }
          case 21519: {
            if (!p.tty) return -59;
            var S = bn();
            return q[S >> 2] = 0, 0;
          }
          case 21520:
            return p.tty ? -28 : -59;
          case 21537:
          case 21531: {
            var S = bn();
            return m.ioctl(p, a, S);
          }
          case 21523: {
            if (!p.tty) return -59;
            if (p.tty.ops.ioctl_tiocgwinsz) {
              var ke = p.tty.ops.ioctl_tiocgwinsz(p.tty), S = bn();
              Be[S >> 1] = ke[0], Be[S + 2 >> 1] = ke[1];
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
      } catch (ue) {
        if (typeof m > "u" || ue.name !== "ErrnoError") throw ue;
        return -ue.errno;
      }
    }
    function sn(s, a, u, p) {
      Ft.varargs = p;
      try {
        a = Ft.getStr(a), a = Ft.calculateAt(s, a);
        var v = p ? An() : 0;
        return m.open(a, u, v).fd;
      } catch (S) {
        if (typeof m > "u" || S.name !== "ErrnoError") throw S;
        return -S.errno;
      }
    }
    var ar = () => Y("native code called abort()"), I = (s) => {
      for (var a = ""; ; ) {
        var u = Mt[s++];
        if (!u) return a;
        a += String.fromCharCode(u);
      }
    }, re = {}, Re = {}, He = {}, ot = class extends Error {
      constructor(a) {
        super(a), this.name = "BindingError";
      }
    }, Ae = (s) => {
      throw new ot(s);
    };
    function Kt(s, a, u = {}) {
      var p = a.name;
      if (s || Ae(`type "${p}" must have a positive integer typeid pointer`), Re.hasOwnProperty(s)) {
        if (u.ignoreDuplicateRegistrations) return;
        Ae(`Cannot register type '${p}' twice`);
      }
      if (Re[s] = a, delete He[s], re.hasOwnProperty(s)) {
        var v = re[s];
        delete re[s], v.forEach((S) => S());
      }
    }
    function Ve(s, a, u = {}) {
      return Kt(s, a, u);
    }
    var Ct = (s, a, u) => {
      switch (a) {
        case 1:
          return u ? (p) => ye[p] : (p) => Mt[p];
        case 2:
          return u ? (p) => Be[p >> 1] : (p) => Ye[p >> 1];
        case 4:
          return u ? (p) => q[p >> 2] : (p) => he[p >> 2];
        case 8:
          return u ? (p) => ne[p >> 3] : (p) => Pt[p >> 3];
        default:
          throw new TypeError(`invalid integer width (${a}): ${s}`);
      }
    }, et = (s) => {
      if (s === null) return "null";
      var a = typeof s;
      return a === "object" || a === "array" || a === "function" ? s.toString() : "" + s;
    }, qt = (s, a, u, p) => {
      if (a < u || a > p) throw new TypeError(`Passing a number "${et(a)}" from JS side to C/C++ side to an argument of type "${s}", which is outside the valid range [${u}, ${p}]!`);
    }, Le = (s, a, u, p, v) => {
      a = I(a);
      const S = p === 0n;
      let T = (C) => C;
      if (S) {
        const C = u * 8;
        T = (N) => BigInt.asUintN(C, N), v = T(v);
      }
      Ve(s, {
        name: a,
        fromWireType: T,
        toWireType: (C, N) => {
          if (typeof N == "number") N = BigInt(N);
          else if (typeof N != "bigint") throw new TypeError(`Cannot convert "${et(N)}" to ${a}`);
          return qt(a, N, p, v), N;
        },
        readValueFromPointer: Ct(a, u, !S),
        destructorFunction: null
      });
    }, Ee = (s, a, u, p) => {
      a = I(a), Ve(s, {
        name: a,
        fromWireType: function(v) {
          return !!v;
        },
        toWireType: function(v, S) {
          return S ? u : p;
        },
        readValueFromPointer: function(v) {
          return this.fromWireType(Mt[v]);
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
    }), gt = (s) => {
      function a(u) {
        return u.$$.ptrType.registeredClass.name;
      }
      Ae(a(s) + " instance already deleted");
    }, zt = false, _r = (s) => {
    }, Mn = (s) => {
      s.smartPtr ? s.smartPtrType.rawDestructor(s.smartPtr) : s.ptrType.registeredClass.rawDestructor(s.ptr);
    }, Rn = (s) => {
      s.count.value -= 1;
      var a = s.count.value === 0;
      a && Mn(s);
    }, Yr = (s, a, u) => {
      if (a === u) return s;
      if (u.baseClass === void 0) return null;
      var p = Yr(s, a, u.baseClass);
      return p === null ? null : u.downcast(p);
    }, lr = {}, Ji = {}, Qi = (s, a) => {
      for (a === void 0 && Ae("ptr should not be undefined"); s.baseClass; ) a = s.upcast(a), s = s.baseClass;
      return a;
    }, ao = (s, a) => (a = Qi(s, a), Ji[a]), lo = class extends Error {
      constructor(a) {
        super(a), this.name = "InternalError";
      }
    }, zn = (s) => {
      throw new lo(s);
    }, jr = (s, a) => {
      (!a.ptrType || !a.ptr) && zn("makeClassHandle requires ptr and ptrType");
      var u = !!a.smartPtrType, p = !!a.smartPtr;
      return u !== p && zn("Both smartPtrType and smartPtr must be specified"), a.count = {
        value: 1
      }, Si(Object.create(s, {
        $$: {
          value: a,
          writable: true
        }
      }));
    };
    function Zi(s) {
      var a = this.getPointee(s);
      if (!a) return this.destructor(s), null;
      var u = ao(this.registeredClass, a);
      if (u !== void 0) {
        if (u.$$.count.value === 0) return u.$$.ptr = a, u.$$.smartPtr = s, u.clone();
        var p = u.clone();
        return this.destructor(s), p;
      }
      function v() {
        return this.isSmartPointer ? jr(this.registeredClass.instancePrototype, {
          ptrType: this.pointeeType,
          ptr: a,
          smartPtrType: this,
          smartPtr: s
        }) : jr(this.registeredClass.instancePrototype, {
          ptrType: this,
          ptr: s
        });
      }
      var S = this.registeredClass.getActualType(a), T = lr[S];
      if (!T) return v.call(this);
      var C;
      this.isConst ? C = T.constPointerType : C = T.pointerType;
      var N = Yr(a, this.registeredClass, C.registeredClass);
      return N === null ? v.call(this) : this.isSmartPointer ? jr(C.registeredClass.instancePrototype, {
        ptrType: C,
        ptr: N,
        smartPtrType: this,
        smartPtr: s
      }) : jr(C.registeredClass.instancePrototype, {
        ptrType: C,
        ptr: N
      });
    }
    var Si = (s) => globalThis.FinalizationRegistry ? (zt = new FinalizationRegistry((a) => {
      console.warn(a.leakWarning), Rn(a.$$);
    }), Si = (a) => {
      var u = a.$$, p = !!u.smartPtr;
      if (p) {
        var v = {
          $$: u
        }, S = u.ptrType.registeredClass, T = new Error(`Embind found a leaked C++ instance ${S.name} <${Xt(u.ptr)}>.
We'll free it automatically in this case, but this functionality is not reliable across various environments.
Make sure to invoke .delete() manually once you're done with the instance instead.
Originally allocated`);
        "captureStackTrace" in Error && Error.captureStackTrace(T, Zi), v.leakWarning = T.stack.replace(/^Error: /, ""), zt.register(a, v, a);
      }
      return a;
    }, _r = (a) => zt.unregister(a), Si(s)) : (Si = (a) => a, s), Pd = () => {
      let s = es.prototype;
      Object.assign(s, {
        isAliasOf(u) {
          if (!(this instanceof es) || !(u instanceof es)) return false;
          var p = this.$$.ptrType.registeredClass, v = this.$$.ptr;
          u.$$ = u.$$;
          for (var S = u.$$.ptrType.registeredClass, T = u.$$.ptr; p.baseClass; ) v = p.upcast(v), p = p.baseClass;
          for (; S.baseClass; ) T = S.upcast(T), S = S.baseClass;
          return p === S && v === T;
        },
        clone() {
          if (this.$$.ptr || gt(this), this.$$.preservePointerOnDelete) return this.$$.count.value += 1, this;
          var u = Si(Object.create(Object.getPrototypeOf(this), {
            $$: {
              value: $e(this.$$)
            }
          }));
          return u.$$.count.value += 1, u.$$.deleteScheduled = false, u;
        },
        delete() {
          this.$$.ptr || gt(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && Ae("Object already scheduled for deletion"), _r(this), Rn(this.$$), this.$$.preservePointerOnDelete || (this.$$.smartPtr = void 0, this.$$.ptr = void 0);
        },
        isDeleted() {
          return !this.$$.ptr;
        },
        deleteLater() {
          return this.$$.ptr || gt(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && Ae("Object already scheduled for deletion"), this.$$.deleteScheduled = true, this;
        }
      });
      const a = Symbol.dispose;
      a && (s[a] = s.delete);
    };
    function es() {
    }
    var ts = (s, a) => Object.defineProperty(a, "name", {
      value: s
    }), dl = (s, a, u) => {
      if (s[a].overloadTable === void 0) {
        var p = s[a];
        s[a] = function(...v) {
          return s[a].overloadTable.hasOwnProperty(v.length) || Ae(`Function '${u}' called with an invalid number of arguments (${v.length}) - expects one of (${s[a].overloadTable})!`), s[a].overloadTable[v.length].apply(this, v);
        }, s[a].overloadTable = [], s[a].overloadTable[p.argCount] = p;
      }
    }, _i = (s, a, u) => {
      t.hasOwnProperty(s) ? ((u === void 0 || t[s].overloadTable !== void 0 && t[s].overloadTable[u] !== void 0) && Ae(`Cannot register public name '${s}' twice`), dl(t, s, s), t[s].overloadTable.hasOwnProperty(u) && Ae(`Cannot register multiple overloads of a function with the same number of arguments (${u})!`), t[s].overloadTable[u] = a) : (t[s] = a, t[s].argCount = u);
    }, Md = 48, Rd = 57, Cd = (s) => {
      E(typeof s == "string"), s = s.replace(/[^a-zA-Z0-9_]/g, "$");
      var a = s.charCodeAt(0);
      return a >= Md && a <= Rd ? `_${s}` : s;
    };
    function Id(s, a, u, p, v, S, T, C) {
      this.name = s, this.constructor = a, this.instancePrototype = u, this.rawDestructor = p, this.baseClass = v, this.getActualType = S, this.upcast = T, this.downcast = C, this.pureVirtualFunctions = [];
    }
    var ns = (s, a, u) => {
      for (; a !== u; ) a.upcast || Ae(`Expected null or instance of ${u.name}, got an instance of ${a.name}`), s = a.upcast(s), a = a.baseClass;
      return s;
    };
    function Fd(s, a) {
      if (a === null) return this.isReference && Ae(`null is not a valid ${this.name}`), 0;
      a.$$ || Ae(`Cannot pass "${et(a)}" as a ${this.name}`), a.$$.ptr || Ae(`Cannot pass deleted object as a pointer of type ${this.name}`);
      var u = a.$$.ptrType.registeredClass, p = ns(a.$$.ptr, u, this.registeredClass);
      return p;
    }
    function Od(s, a) {
      var u;
      if (a === null) return this.isReference && Ae(`null is not a valid ${this.name}`), this.isSmartPointer ? (u = this.rawConstructor(), s !== null && s.push(this.rawDestructor, u), u) : 0;
      (!a || !a.$$) && Ae(`Cannot pass "${et(a)}" as a ${this.name}`), a.$$.ptr || Ae(`Cannot pass deleted object as a pointer of type ${this.name}`), !this.isConst && a.$$.ptrType.isConst && Ae(`Cannot convert argument of type ${a.$$.smartPtrType ? a.$$.smartPtrType.name : a.$$.ptrType.name} to parameter type ${this.name}`);
      var p = a.$$.ptrType.registeredClass;
      if (u = ns(a.$$.ptr, p, this.registeredClass), this.isSmartPointer) switch (a.$$.smartPtr === void 0 && Ae("Passing raw pointer to smart pointer is illegal"), this.sharingPolicy) {
        case 0:
          a.$$.smartPtrType === this ? u = a.$$.smartPtr : Ae(`Cannot convert argument of type ${a.$$.smartPtrType ? a.$$.smartPtrType.name : a.$$.ptrType.name} to parameter type ${this.name}`);
          break;
        case 1:
          u = a.$$.smartPtr;
          break;
        case 2:
          if (a.$$.smartPtrType === this) u = a.$$.smartPtr;
          else {
            var v = a.clone();
            u = this.rawShare(u, _n.toHandle(() => v.delete())), s !== null && s.push(this.rawDestructor, u);
          }
          break;
        default:
          Ae("Unsupported sharing policy");
      }
      return u;
    }
    function Ld(s, a) {
      if (a === null) return this.isReference && Ae(`null is not a valid ${this.name}`), 0;
      a.$$ || Ae(`Cannot pass "${et(a)}" as a ${this.name}`), a.$$.ptr || Ae(`Cannot pass deleted object as a pointer of type ${this.name}`), a.$$.ptrType.isConst && Ae(`Cannot convert argument of type ${a.$$.ptrType.name} to parameter type ${this.name}`);
      var u = a.$$.ptrType.registeredClass, p = ns(a.$$.ptr, u, this.registeredClass);
      return p;
    }
    function rs(s) {
      return this.fromWireType(he[s >> 2]);
    }
    var Nd = () => {
      Object.assign(is.prototype, {
        getPointee(s) {
          return this.rawGetPointee && (s = this.rawGetPointee(s)), s;
        },
        destructor(s) {
          var _a3;
          (_a3 = this.rawDestructor) == null ? void 0 : _a3.call(this, s);
        },
        readValueFromPointer: rs,
        fromWireType: Zi
      });
    };
    function is(s, a, u, p, v, S, T, C, N, X, ae) {
      this.name = s, this.registeredClass = a, this.isReference = u, this.isConst = p, this.isSmartPointer = v, this.pointeeType = S, this.sharingPolicy = T, this.rawGetPointee = C, this.rawConstructor = N, this.rawShare = X, this.rawDestructor = ae, !v && a.baseClass === void 0 ? p ? (this.toWireType = Fd, this.destructorFunction = null) : (this.toWireType = Ld, this.destructorFunction = null) : this.toWireType = Od;
    }
    var fl = (s, a, u) => {
      t.hasOwnProperty(s) || zn("Replacing nonexistent public symbol"), t[s].overloadTable !== void 0 && u !== void 0 ? t[s].overloadTable[u] = a : (t[s] = a, t[s].argCount = u);
    }, hl = [], Dd = (s) => {
      var a = hl[s];
      return a || (hl[s] = a = wo.get(s)), E(wo.get(s) == a, "JavaScript-side Wasm function table mirror is out of date!"), a;
    }, qn = (s, a, u = false) => {
      E(!u, "Async bindings are only supported with JSPI."), s = I(s);
      function p() {
        var S = Dd(a);
        return S;
      }
      var v = p();
      return typeof v != "function" && Ae(`unknown function pointer with signature ${s}: ${a}`), v;
    };
    class Ud extends Error {
    }
    var pl = (s) => {
      var a = xl(s), u = I(a);
      return cr(a), u;
    }, qr = (s, a) => {
      var u = [], p = {};
      function v(S) {
        if (!p[S] && !Re[S]) {
          if (He[S]) {
            He[S].forEach(v);
            return;
          }
          u.push(S), p[S] = true;
        }
      }
      throw a.forEach(v), new Ud(`${s}: ` + u.map(pl).join([
        ", "
      ]));
    }, Gn = (s, a, u) => {
      s.forEach((C) => He[C] = a);
      function p(C) {
        var N = u(C);
        N.length !== s.length && zn("Mismatched type converter count");
        for (var X = 0; X < s.length; ++X) Ve(s[X], N[X]);
      }
      var v = new Array(a.length), S = [], T = 0;
      for (let [C, N] of a.entries()) Re.hasOwnProperty(N) ? v[C] = Re[N] : (S.push(N), re.hasOwnProperty(N) || (re[N] = []), re[N].push(() => {
        v[C] = Re[N], ++T, T === S.length && p(v);
      }));
      S.length === 0 && p(v);
    }, Bd = (s, a, u, p, v, S, T, C, N, X, ae, xe, ke) => {
      ae = I(ae), S = qn(v, S), C && (C = qn(T, C)), X && (X = qn(N, X)), ke = qn(xe, ke);
      var ue = Cd(ae);
      _i(ue, function() {
        qr(`Cannot construct ${ae} due to unbound types`, [
          p
        ]);
      }), Gn([
        s,
        a,
        u
      ], p ? [
        p
      ] : [], (Ne) => {
        var _a3;
        Ne = Ne[0];
        var je, at;
        p ? (je = Ne.registeredClass, at = je.instancePrototype) : at = es.prototype;
        var tt = ts(ae, function(...Xr) {
          if (Object.getPrototypeOf(this) !== ut) throw new ot(`Use 'new' to construct ${ae}`);
          if (St.constructor_body === void 0) throw new ot(`${ae} has no accessible constructor`);
          var ki = St.constructor_body[Xr.length];
          if (ki === void 0) throw new ot(`Tried to invoke ctor of ${ae} with invalid number of parameters (${Xr.length}) - expected (${Object.keys(St.constructor_body).toString()}) parameters instead!`);
          return ki.apply(this, Xr);
        }), ut = Object.create(at, {
          constructor: {
            value: tt
          }
        });
        tt.prototype = ut;
        var St = new Id(ae, tt, ut, ke, je, S, C, X);
        St.baseClass && ((_a3 = St.baseClass).__derivedClasses ?? (_a3.__derivedClasses = []), St.baseClass.__derivedClasses.push(St));
        var Ht = new is(ae, St, true, false, false), on = new is(ae + "*", St, false, false, false), Et = new is(ae + " const*", St, false, true, false);
        return lr[s] = {
          pointerType: on,
          constPointerType: Et
        }, fl(ue, tt), [
          Ht,
          on,
          Et
        ];
      });
    }, co = (s, a) => {
      for (var u = [], p = 0; p < s; p++) u.push(he[a + p * 4 >> 2]);
      return u;
    }, uo = (s) => {
      for (; s.length; ) {
        var a = s.pop(), u = s.pop();
        u(a);
      }
    };
    function ml(s) {
      for (var a = 1; a < s.length; ++a) if (s[a] !== null && s[a].destructorFunction === void 0) return true;
      return false;
    }
    function $d(s, a, u, p, v) {
      if (s < a || s > u) {
        var S = a == u ? a : `${a} to ${u}`;
        v(`function ${p} called with ${s} arguments, expected ${S}`);
      }
    }
    function Wd(s, a, u, p) {
      var v = ml(s), S = s.length - 2, T = [], C = [
        "fn"
      ];
      a && C.push("thisWired");
      for (var N = 0; N < S; ++N) T.push(`arg${N}`), C.push(`arg${N}Wired`);
      T = T.join(","), C = C.join(",");
      var X = `return function (${T}) {
`;
      X += `checkArgCount(arguments.length, minArgs, maxArgs, humanName, throwBindingError);
`, v && (X += `var destructors = [];
`);
      var ae = v ? "destructors" : "null", xe = [
        "humanName",
        "throwBindingError",
        "invoker",
        "fn",
        "runDestructors",
        "fromRetWire",
        "toClassParamWire"
      ];
      a && (X += `var thisWired = toClassParamWire(${ae}, this);
`);
      for (var N = 0; N < S; ++N) {
        var ke = `toArg${N}Wire`;
        X += `var arg${N}Wired = ${ke}(${ae}, arg${N});
`, xe.push(ke);
      }
      if (X += (u || p ? "var rv = " : "") + `invoker(${C});
`, v) X += `runDestructors(destructors);
`;
      else for (var N = a ? 1 : 2; N < s.length; ++N) {
        var ue = N === 1 ? "thisWired" : "arg" + (N - 2) + "Wired";
        s[N].destructorFunction !== null && (X += `${ue}_dtor(${ue});
`, xe.push(`${ue}_dtor`));
      }
      return u && (X += `var ret = fromRetWire(rv);
return ret;
`), X += `}
`, xe.push("checkArgCount", "minArgs", "maxArgs"), X = `if (arguments.length !== ${xe.length}){ throw new Error(humanName + "Expected ${xe.length} closure arguments " + arguments.length + " given."); }
${X}`, new Function(xe, X);
    }
    function zd(s) {
      for (var a = s.length - 2, u = s.length - 1; u >= 2 && s[u].optional; --u) a--;
      return a;
    }
    function fo(s, a, u, p, v, S) {
      var T = a.length;
      T < 2 && Ae("argTypes array size mismatch! Must at least get return value and 'this' types!"), E(!S, "Async bindings are only supported with JSPI.");
      for (var C = a[1] !== null && u !== null, N = ml(a), X = !a[0].isVoid, ae = T - 2, xe = zd(a), ke = a[0], ue = a[1], Ne = [
        s,
        Ae,
        p,
        v,
        uo,
        ke.fromWireType.bind(ke),
        ue == null ? void 0 : ue.toWireType.bind(ue)
      ], je = 2; je < T; ++je) {
        var at = a[je];
        Ne.push(at.toWireType.bind(at));
      }
      if (!N) for (var je = C ? 1 : 2; je < a.length; ++je) a[je].destructorFunction !== null && Ne.push(a[je].destructorFunction);
      Ne.push($d, xe, ae);
      var ut = Wd(a, C, X, S)(...Ne);
      return ts(s, ut);
    }
    var Hd = (s, a, u, p, v, S) => {
      E(a > 0);
      var T = co(a, u);
      v = qn(p, v), Gn([], [
        s
      ], (C) => {
        C = C[0];
        var N = `constructor ${C.name}`;
        if (C.registeredClass.constructor_body === void 0 && (C.registeredClass.constructor_body = []), C.registeredClass.constructor_body[a - 1] !== void 0) throw new ot(`Cannot register multiple constructors with identical number of parameters (${a - 1}) for class '${C.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);
        return C.registeredClass.constructor_body[a - 1] = () => {
          qr(`Cannot construct ${C.name} due to unbound types`, T);
        }, Gn([], T, (X) => (X.splice(1, 0, null), C.registeredClass.constructor_body[a - 1] = fo(N, X, null, v, S), [])), [];
      });
    }, gl = (s) => {
      s = s.trim();
      const a = s.indexOf("(");
      return a === -1 ? s : (E(s.endsWith(")"), "Parentheses for argument names should match."), s.slice(0, a));
    }, Vd = (s, a, u, p, v, S, T, C, N, X) => {
      var ae = co(u, p);
      a = I(a), a = gl(a), S = qn(v, S, N), Gn([], [
        s
      ], (xe) => {
        xe = xe[0];
        var ke = `${xe.name}.${a}`;
        a.startsWith("@@") && (a = Symbol[a.substring(2)]), C && xe.registeredClass.pureVirtualFunctions.push(a);
        function ue() {
          qr(`Cannot call ${ke} due to unbound types`, ae);
        }
        var Ne = xe.registeredClass.instancePrototype, je = Ne[a];
        return je === void 0 || je.overloadTable === void 0 && je.className !== xe.name && je.argCount === u - 2 ? (ue.argCount = u - 2, ue.className = xe.name, Ne[a] = ue) : (dl(Ne, a, ke), Ne[a].overloadTable[u - 2] = ue), Gn([], ae, (at) => {
          var tt = fo(ke, at, xe, S, T, N);
          return Ne[a].overloadTable === void 0 ? (tt.argCount = u - 2, Ne[a] = tt) : Ne[a].overloadTable[u - 2] = tt, [];
        }), [];
      });
    }, vl = (s, a, u) => (s instanceof Object || Ae(`${u} with invalid "this": ${s}`), s instanceof a.registeredClass.constructor || Ae(`${u} incompatible with "this" of type ${s.constructor.name}`), s.$$.ptr || Ae(`cannot call emscripten binding method ${u} on deleted object`), ns(s.$$.ptr, s.$$.ptrType.registeredClass, a.registeredClass)), Yd = (s, a, u, p, v, S, T, C, N, X) => {
      a = I(a), v = qn(p, v), Gn([], [
        s
      ], (ae) => {
        ae = ae[0];
        var xe = `${ae.name}.${a}`, ke = {
          get() {
            qr(`Cannot access ${xe} due to unbound types`, [
              u,
              T
            ]);
          },
          enumerable: true,
          configurable: true
        };
        return N ? ke.set = () => qr(`Cannot access ${xe} due to unbound types`, [
          u,
          T
        ]) : ke.set = (ue) => Ae(xe + " is a read-only property"), Object.defineProperty(ae.registeredClass.instancePrototype, a, ke), Gn([], N ? [
          u,
          T
        ] : [
          u
        ], (ue) => {
          var Ne = ue[0], je = {
            get() {
              var tt = vl(this, ae, xe + " getter");
              return Ne.fromWireType(v(S, tt));
            },
            enumerable: true
          };
          if (N) {
            N = qn(C, N);
            var at = ue[1];
            je.set = function(tt) {
              var ut = vl(this, ae, xe + " setter"), St = [];
              N(X, ut, at.toWireType(St, tt)), uo(St);
            };
          }
          return Object.defineProperty(ae.registeredClass.instancePrototype, a, je), [];
        }), [];
      });
    }, jd = (s, a, u) => {
      s = I(s), Gn([], [
        a
      ], (p) => (p = p[0], t[s] = p.fromWireType(u), []));
    }, yl = [], Cn = [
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
    ], ho = (s) => {
      s > 9 && --Cn[s + 1] === 0 && (E(Cn[s] !== void 0, "Decref for unallocated handle."), Cn[s], Cn[s] = void 0, yl.push(s));
    }, _n = {
      toValue: (s) => (s || Ae(`Cannot use deleted val. handle = ${s}`), E(s === 2 || Cn[s] !== void 0 && s % 2 === 0, `invalid handle: ${s}`), Cn[s]),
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
            const a = yl.pop() || Cn.length;
            return Cn[a] = s, Cn[a + 1] = 1, a;
          }
        }
      }
    }, qd = {
      name: "emscripten::val",
      fromWireType: (s) => {
        var a = _n.toValue(s);
        return ho(s), a;
      },
      toWireType: (s, a) => _n.toHandle(a),
      readValueFromPointer: rs,
      destructorFunction: null
    }, Gd = (s) => Ve(s, qd), po = (s, a, u) => {
      switch (a) {
        case 1:
          return u ? function(p) {
            return this.fromWireType(ye[p]);
          } : function(p) {
            return this.fromWireType(Mt[p]);
          };
        case 2:
          return u ? function(p) {
            return this.fromWireType(Be[p >> 1]);
          } : function(p) {
            return this.fromWireType(Ye[p >> 1]);
          };
        case 4:
          return u ? function(p) {
            return this.fromWireType(q[p >> 2]);
          } : function(p) {
            return this.fromWireType(he[p >> 2]);
          };
        default:
          throw new TypeError(`invalid integer width (${a}): ${s}`);
      }
    };
    function Xd(s) {
      return s === 0 ? "object" : s === 1 ? "number" : "string";
    }
    var Kd = (s, a, u, p, v) => {
      a = I(a);
      const S = Xd(v);
      switch (S) {
        case "object": {
          let X = function() {
          };
          X.values = {}, Ve(s, {
            name: a,
            constructor: X,
            valueType: S,
            fromWireType: function(ae) {
              return this.constructor.values[ae];
            },
            toWireType: (ae, xe) => xe.value,
            readValueFromPointer: po(a, u, p),
            destructorFunction: null
          }), _i(a, X);
          break;
        }
        case "number": {
          var T = {};
          Ve(s, {
            name: a,
            keysMap: T,
            valueType: S,
            fromWireType: (X) => X,
            toWireType: (X, ae) => ae,
            readValueFromPointer: po(a, u, p),
            destructorFunction: null
          }), _i(a, T), delete t[a].argCount;
          break;
        }
        case "string": {
          var C = {}, N = {}, T = {};
          Ve(s, {
            name: a,
            valuesMap: C,
            reverseMap: N,
            keysMap: T,
            valueType: S,
            fromWireType: function(ae) {
              return this.reverseMap[ae];
            },
            toWireType: function(ae, xe) {
              return this.valuesMap[xe];
            },
            readValueFromPointer: po(a, u, p),
            destructorFunction: null
          }), _i(a, T), delete t[a].argCount;
          break;
        }
      }
    }, wl = (s, a) => {
      var u = Re[s];
      return u === void 0 && Ae(`${a} has unknown type ${pl(s)}`), u;
    }, Jd = (s, a, u) => {
      var p = wl(s, "enum");
      switch (a = I(a), p.valueType) {
        case "object": {
          var v = p.constructor, S = Object.create(p.constructor.prototype, {
            value: {
              value: u
            },
            constructor: {
              value: ts(`${p.name}_${a}`, function() {
              })
            }
          });
          v.values[u] = S, v[a] = S;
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
    }, Qd = (s, a) => {
      switch (a) {
        case 4:
          return function(u) {
            return this.fromWireType(Ie[u >> 2]);
          };
        case 8:
          return function(u) {
            return this.fromWireType(Je[u >> 3]);
          };
        default:
          throw new TypeError(`invalid float width (${a}): ${s}`);
      }
    }, Zd = (s, a, u) => {
      a = I(a), Ve(s, {
        name: a,
        fromWireType: (p) => p,
        toWireType: (p, v) => {
          if (typeof v != "number" && typeof v != "boolean") throw new TypeError(`Cannot convert ${et(v)} to ${a}`);
          return v;
        },
        readValueFromPointer: Qd(a, u),
        destructorFunction: null
      });
    }, ef = (s, a, u, p, v, S, T, C) => {
      var N = co(a, u);
      s = I(s), s = gl(s), v = qn(p, v, T), _i(s, function() {
        qr(`Cannot call ${s} due to unbound types`, N);
      }, a - 1), Gn([], N, (X) => {
        var ae = [
          X[0],
          null
        ].concat(X.slice(1));
        return fl(s, fo(s, ae, null, v, S, T), a - 1), [];
      });
    }, tf = (s, a, u, p, v) => {
      a = I(a);
      const S = p === 0;
      let T = (N) => N;
      if (S) {
        var C = 32 - 8 * u;
        T = (N) => N << C >>> C, v = T(v);
      }
      Ve(s, {
        name: a,
        fromWireType: T,
        toWireType: (N, X) => {
          if (typeof X != "number" && typeof X != "boolean") throw new TypeError(`Cannot convert "${et(X)}" to ${a}`);
          return qt(a, X, p, v), X;
        },
        readValueFromPointer: Ct(a, u, p !== 0),
        destructorFunction: null
      });
    }, nf = (s, a, u) => {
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
      function S(T) {
        var C = he[T >> 2], N = he[T + 4 >> 2];
        return new v(ye.buffer, N, C);
      }
      u = I(u), Ve(s, {
        name: u,
        fromWireType: S,
        readValueFromPointer: S
      }, {
        ignoreDuplicateRegistrations: true
      });
    }, rf = (s, a, u) => (E(typeof u == "number", "stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), sr(s, Mt, a, u)), sf = (s, a) => {
      a = I(a), Ve(s, {
        name: a,
        fromWireType(u) {
          var p = he[u >> 2], v = u + 4, S;
          return S = hn(v, p, true), cr(u), S;
        },
        toWireType(u, p) {
          p instanceof ArrayBuffer && (p = new Uint8Array(p));
          var v, S = typeof p == "string";
          S || ArrayBuffer.isView(p) && p.BYTES_PER_ELEMENT == 1 || Ae("Cannot pass non-string to std::string"), S ? v = Wn(p) : v = p.length;
          var T = go(4 + v + 1), C = T + 4;
          return he[T >> 2] = v, S ? rf(p, C, v + 1) : Mt.set(p, C), u !== null && u.push(cr, T), T;
        },
        readValueFromPointer: rs,
        destructorFunction(u) {
          cr(u);
        }
      });
    }, bl = globalThis.TextDecoder ? new TextDecoder("utf-16le") : void 0, of = (s, a, u) => {
      E(s % 2 == 0, "Pointer passed to UTF16ToString must be aligned to two bytes!");
      var p = s >> 1, v = jn(Ye, p, a / 2, u);
      if (v - p > 16 && bl) return bl.decode(Ye.subarray(p, v));
      for (var S = "", T = p; T < v; ++T) {
        var C = Ye[T];
        S += String.fromCharCode(C);
      }
      return S;
    }, af = (s, a, u) => {
      if (E(a % 2 == 0, "Pointer passed to stringToUTF16 must be aligned to two bytes!"), E(typeof u == "number", "stringToUTF16(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), u ?? (u = 2147483647), u < 2) return 0;
      u -= 2;
      for (var p = a, v = u < s.length * 2 ? u / 2 : s.length, S = 0; S < v; ++S) {
        var T = s.charCodeAt(S);
        Be[a >> 1] = T, a += 2;
      }
      return Be[a >> 1] = 0, a - p;
    }, lf = (s) => s.length * 2, cf = (s, a, u) => {
      E(s % 4 == 0, "Pointer passed to UTF32ToString must be aligned to four bytes!");
      for (var p = "", v = s >> 2, S = 0; !(S >= a / 4); S++) {
        var T = he[v + S];
        if (!T && !u) break;
        p += String.fromCodePoint(T);
      }
      return p;
    }, uf = (s, a, u) => {
      if (E(a % 4 == 0, "Pointer passed to stringToUTF32 must be aligned to four bytes!"), E(typeof u == "number", "stringToUTF32(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), u ?? (u = 2147483647), u < 4) return 0;
      for (var p = a, v = p + u - 4, S = 0; S < s.length; ++S) {
        var T = s.codePointAt(S);
        if (T > 65535 && S++, q[a >> 2] = T, a += 4, a + 4 > v) break;
      }
      return q[a >> 2] = 0, a - p;
    }, df = (s) => {
      for (var a = 0, u = 0; u < s.length; ++u) {
        var p = s.codePointAt(u);
        p > 65535 && u++, a += 4;
      }
      return a;
    }, ff = (s, a, u) => {
      u = I(u);
      var p, v, S;
      a === 2 ? (p = of, v = af, S = lf) : (E(a === 4, "only 2-byte and 4-byte strings are currently supported"), p = cf, v = uf, S = df), Ve(s, {
        name: u,
        fromWireType: (T) => {
          var C = he[T >> 2], N = p(T + 4, C * a, true);
          return cr(T), N;
        },
        toWireType: (T, C) => {
          typeof C != "string" && Ae(`Cannot pass non-string to C++ string type ${u}`);
          var N = S(C), X = go(4 + N + a);
          return he[X >> 2] = N / a, v(C, X + 4, N + a), T !== null && T.push(cr, X), X;
        },
        readValueFromPointer: rs,
        destructorFunction(T) {
          cr(T);
        }
      });
    }, hf = (s, a) => {
      a = I(a), Ve(s, {
        isVoid: true,
        name: a,
        fromWireType: () => {
        },
        toWireType: (u, p) => {
        }
      });
    }, mo = [], pf = (s) => {
      var a = mo.length;
      return mo.push(s), a;
    }, mf = (s, a) => {
      for (var u = new Array(s), p = 0; p < s; ++p) u[p] = wl(he[a + p * 4 >> 2], `parameter ${p}`);
      return u;
    }, gf = (s, a, u) => {
      var p = [], v = s(p, u);
      return p.length && (he[a >> 2] = _n.toHandle(p)), v;
    }, vf = {}, Sl = (s) => {
      var a = vf[s];
      return a === void 0 ? I(s) : a;
    }, yf = (s, a, u) => {
      var p = 8, [v, ...S] = mf(s, a), T = v.toWireType.bind(v), C = S.map((ue) => ue.readValueFromPointer.bind(ue));
      s--;
      var N = {
        toValue: _n.toValue
      }, X = C.map((ue, Ne) => {
        var je = `argFromPtr${Ne}`;
        return N[je] = ue, `${je}(args${Ne ? "+" + Ne * p : ""})`;
      }), ae;
      switch (u) {
        case 0:
          ae = "toValue(handle)";
          break;
        case 2:
          ae = "new (toValue(handle))";
          break;
        case 3:
          ae = "";
          break;
        case 1:
          N.getStringOrSymbol = Sl, ae = "toValue(handle)[getStringOrSymbol(methodName)]";
          break;
      }
      ae += `(${X})`, v.isVoid || (N.toReturnWire = T, N.emval_returnValue = gf, ae = `return emval_returnValue(toReturnWire, destructorsRef, ${ae})`), ae = `return function (handle, methodName, destructorsRef, args) {
${ae}
}`;
      var xe = new Function(Object.keys(N), ae)(...Object.values(N)), ke = `methodCaller<(${S.map((ue) => ue.name)}) => ${v.name}>`;
      return pf(ts(ke, xe));
    }, wf = (s) => {
      s > 9 && (Cn[s + 1] += 1);
    }, bf = (s, a, u, p, v) => mo[s](a, u, p, v), Sf = () => _n.toHandle([]), _f = (s) => _n.toHandle(Sl(s)), kf = () => _n.toHandle({}), xf = (s) => {
      var a = _n.toValue(s);
      uo(a), ho(s);
    }, Tf = (s, a, u) => {
      s = _n.toValue(s), a = _n.toValue(a), u = _n.toValue(u), s[a] = u;
    }, Ef = () => Date.now(), Af = () => 2147483648, Pf = (s, a) => (E(a, "alignment argument is required"), Math.ceil(s / a) * a), Mf = (s) => {
      var a = ss.buffer.byteLength, u = (s - a + 65535) / 65536 | 0;
      try {
        return ss.grow(u), Oe(), 1;
      } catch (p) {
        M(`growMemory: Attempted to grow heap from ${a} bytes to ${s} bytes, but got error: ${p}`);
      }
    }, Rf = (s) => {
      var a = Mt.length;
      s >>>= 0, E(s > a);
      var u = Af();
      if (s > u) return M(`Cannot enlarge memory, requested ${s} bytes, but the limit is ${u} bytes!`), false;
      for (var p = 1; p <= 4; p *= 2) {
        var v = a * (1 + 0.2 / p);
        v = Math.min(v, s + 100663296);
        var S = Math.min(u, Pf(Math.max(s, v), 65536)), T = Mf(S);
        if (T) return true;
      }
      return M(`Failed to grow the heap from ${a} bytes to ${S} bytes, not enough memory!`), false;
    }, _l = 0, kl = () => wn || _l > 0, Cf = (s) => {
      var _a3;
      kl() || ((_a3 = t.onExit) == null ? void 0 : _a3.call(t, s), B = true), f(s, new it(s));
    }, If = (s, a) => {
      if (Qf(), kl() && !a) {
        var u = `program exited (with status: ${s}), but keepRuntimeAlive() is set (counter=${_l}) due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)`;
        Se == null ? void 0 : Se(u), M(u);
      }
      Cf(s);
    }, Ff = If;
    function Of(s) {
      try {
        var a = Ft.getStreamFromFD(s);
        return m.close(a), 0;
      } catch (u) {
        if (typeof m > "u" || u.name !== "ErrnoError") throw u;
        return u.errno;
      }
    }
    var Lf = (s, a, u, p) => {
      for (var v = 0, S = 0; S < u; S++) {
        var T = he[a >> 2], C = he[a + 4 >> 2];
        a += 8;
        var N = m.read(s, ye, T, C, p);
        if (N < 0) return -1;
        if (v += N, N < C) break;
      }
      return v;
    };
    function Nf(s, a, u, p) {
      try {
        var v = Ft.getStreamFromFD(s), S = Lf(v, a, u);
        return he[p >> 2] = S, 0;
      } catch (T) {
        if (typeof m > "u" || T.name !== "ErrnoError") throw T;
        return T.errno;
      }
    }
    var Df = 9007199254740992, Uf = -9007199254740992, Bf = (s) => s < Uf || s > Df ? NaN : Number(s);
    function $f(s, a, u, p) {
      a = Bf(a);
      try {
        if (isNaN(a)) return 61;
        var v = Ft.getStreamFromFD(s);
        return m.llseek(v, a, u), ne[p >> 3] = BigInt(v.position), v.getdents && a === 0 && u === 0 && (v.getdents = null), 0;
      } catch (S) {
        if (typeof m > "u" || S.name !== "ErrnoError") throw S;
        return S.errno;
      }
    }
    var Wf = (s, a, u, p) => {
      for (var v = 0, S = 0; S < u; S++) {
        var T = he[a >> 2], C = he[a + 4 >> 2];
        a += 8;
        var N = m.write(s, ye, T, C, p);
        if (N < 0) return -1;
        if (v += N, N < C) break;
      }
      return v;
    };
    function zf(s, a, u, p) {
      try {
        var v = Ft.getStreamFromFD(s), S = Wf(v, a, u);
        return he[p >> 2] = S, 0;
      } catch (T) {
        if (typeof m > "u" || T.name !== "ErrnoError") throw T;
        return T.errno;
      }
    }
    var Hf = (...s) => m.createPath(...s), Vf = (...s) => m.unlink(...s), Yf = (...s) => m.createLazyFile(...s), jf = (...s) => m.createDevice(...s);
    m.createPreloadedFile = Rt, m.preloadFile = Ut, m.staticInit(), Pd(), Nd(), E(Cn.length === 5 * 2);
    {
      if (t.noExitRuntime && (wn = t.noExitRuntime), t.preloadPlugins && (Sn = t.preloadPlugins), t.print && (_ = t.print), t.printErr && (M = t.printErr), t.wasmBinary && (P = t.wasmBinary), Xf(), t.arguments && t.arguments, t.thisProgram && t.thisProgram, E(typeof t.memoryInitializerPrefixURL > "u", "Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead"), E(typeof t.pthreadMainPrefixURL > "u", "Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead"), E(typeof t.cdInitializerPrefixURL > "u", "Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead"), E(typeof t.filePackagePrefixURL > "u", "Module.filePackagePrefixURL option was removed, use Module.locateFile instead"), E(typeof t.read > "u", "Module.read option was removed"), E(typeof t.readAsync > "u", "Module.readAsync option was removed (modify readAsync in JS)"), E(typeof t.readBinary > "u", "Module.readBinary option was removed (modify readBinary in JS)"), E(typeof t.setWindowTitle > "u", "Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)"), E(typeof t.TOTAL_MEMORY > "u", "Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY"), E(typeof t.ENVIRONMENT > "u", "Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)"), E(typeof t.STACK_SIZE > "u", "STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time"), E(typeof t.wasmMemory > "u", "Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally"), E(typeof t.INITIAL_MEMORY > "u", "Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically"), t.preInit) for (typeof t.preInit == "function" && (t.preInit = [
        t.preInit
      ]); t.preInit.length > 0; ) t.preInit.shift()();
      $("preInit");
    }
    t.addRunDependency = Zt, t.removeRunDependency = jt, t.FS_preloadFile = Ut, t.FS_unlink = Vf, t.FS_createPath = Hf, t.FS_createDevice = jf, t.FS = m, t.FS_createDataFile = Fe, t.FS_createLazyFile = Yf;
    var qf = [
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
    qf.forEach(fe);
    var Gf = [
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
    Gf.forEach(ce);
    function Xf() {
      te("fetchSettings"), te("logReadFiles"), te("loadSplitModule"), te("onMalloc"), te("onRealloc"), te("onFree"), te("onSbrkGrow");
    }
    var xl = Q("___getTypeName"), go = Q("_malloc"), cr = Q("_free"), vo = Q("_fflush"), yo = Q("_emscripten_stack_get_end"), Tl = Q("_strerror"), El = Q("_emscripten_stack_init"), ss = Q("wasmMemory"), wo = Q("wasmTable");
    function Kf(s) {
      E(typeof s.__getTypeName < "u", "missing Wasm export: __getTypeName"), E(typeof s.malloc < "u", "missing Wasm export: malloc"), E(typeof s.free < "u", "missing Wasm export: free"), E(typeof s.fflush < "u", "missing Wasm export: fflush"), E(typeof s.emscripten_stack_get_end < "u", "missing Wasm export: emscripten_stack_get_end"), E(typeof s.emscripten_stack_get_base < "u", "missing Wasm export: emscripten_stack_get_base"), E(typeof s.strerror < "u", "missing Wasm export: strerror"), E(typeof s.emscripten_stack_init < "u", "missing Wasm export: emscripten_stack_init"), E(typeof s.emscripten_stack_get_free < "u", "missing Wasm export: emscripten_stack_get_free"), E(typeof s._emscripten_stack_restore < "u", "missing Wasm export: _emscripten_stack_restore"), E(typeof s._emscripten_stack_alloc < "u", "missing Wasm export: _emscripten_stack_alloc"), E(typeof s.emscripten_stack_get_current < "u", "missing Wasm export: emscripten_stack_get_current"), E(typeof s.memory < "u", "missing Wasm export: memory"), E(typeof s.__indirect_function_table < "u", "missing Wasm export: __indirect_function_table"), xl = _e("__getTypeName", 1), go = _e("malloc", 1), cr = _e("free", 1), vo = _e("fflush", 1), yo = s.emscripten_stack_get_end, s.emscripten_stack_get_base, Tl = _e("strerror", 1), El = s.emscripten_stack_init, s.emscripten_stack_get_free, s._emscripten_stack_restore, s._emscripten_stack_alloc, s.emscripten_stack_get_current, ss = t.wasmMemory = s.memory, wo = s.__indirect_function_table;
    }
    var Al = {
      __assert_fail: Qe,
      __cxa_throw: ir,
      __syscall_fcntl64: Sr,
      __syscall_ioctl: Vr,
      __syscall_openat: sn,
      _abort_js: ar,
      _embind_register_bigint: Le,
      _embind_register_bool: Ee,
      _embind_register_class: Bd,
      _embind_register_class_constructor: Hd,
      _embind_register_class_function: Vd,
      _embind_register_class_property: Yd,
      _embind_register_constant: jd,
      _embind_register_emval: Gd,
      _embind_register_enum: Kd,
      _embind_register_enum_value: Jd,
      _embind_register_float: Zd,
      _embind_register_function: ef,
      _embind_register_integer: tf,
      _embind_register_memory_view: nf,
      _embind_register_std_string: sf,
      _embind_register_std_wstring: ff,
      _embind_register_void: hf,
      _emval_create_invoker: yf,
      _emval_decref: ho,
      _emval_incref: wf,
      _emval_invoke: bf,
      _emval_new_array: Sf,
      _emval_new_cstring: _f,
      _emval_new_object: kf,
      _emval_run_destructors: xf,
      _emval_set_property: Tf,
      emscripten_date_now: Ef,
      emscripten_resize_heap: Rf,
      exit: Ff,
      fd_close: Of,
      fd_read: Nf,
      fd_seek: $f,
      fd_write: zf
    }, Pl;
    function Jf() {
      El(), O();
    }
    function bo() {
      if (Me > 0) {
        st = bo;
        return;
      }
      if (Jf(), Z(), Me > 0) {
        st = bo;
        return;
      }
      function s() {
        var _a3;
        E(!Pl), Pl = true, t.calledRun = true, !B && (se(), Pe == null ? void 0 : Pe(t), (_a3 = t.onRuntimeInitialized) == null ? void 0 : _a3.call(t), $("onRuntimeInitialized"), E(!t._main, 'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]'), ve());
      }
      t.setStatus ? (t.setStatus("Running..."), setTimeout(() => {
        setTimeout(() => t.setStatus(""), 1), s();
      }, 1)) : s(), W();
    }
    function Qf() {
      var _a3;
      var s = _, a = M, u = false;
      _ = M = (N) => {
        u = true;
      };
      try {
        vo(0);
        for (var p of [
          "stdout",
          "stderr"
        ]) {
          var v = m.analyzePath("/dev/" + p);
          if (!v) return;
          var S = v.object, T = S.rdev, C = vn.ttys[T];
          ((_a3 = C == null ? void 0 : C.output) == null ? void 0 : _a3.length) && (u = true);
        }
      } catch {
      }
      _ = s, M = a, u && $t("stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.");
    }
    var Gr;
    Gr = await qe(), bo(), Ue ? e = t : e = new Promise((s, a) => {
      Pe = s, Se = a;
    });
    for (const s of Object.keys(t)) s in n || Object.defineProperty(n, s, {
      configurable: true,
      get() {
        Y(`Access to module property ('${s}') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.`);
      }
    });
    return e;
  }
  let ls = null;
  function Rh() {
    return ls || (ls = Mh({
      print: (n) => console.log("micropolisengine:", n),
      printErr: (n) => console.error("micropolisengine: ERROR:", n),
      setStatus: (n) => console.log("micropolisengine: status:", n),
      locateFile: (n) => n.startsWith("/") ? n : `/${n}`,
      onRuntimeInitialized: () => console.log("micropolisengine: runtime initialized")
    }), ls);
  }
  function $c(n) {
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
  function Fl(n, e) {
    const t = $c(n);
    if (!t) return null;
    const r = e.getMapAddress() / 2, i = r + e.getMapSize() / 2, o = t.subarray(r, i), c = e.getMopAddress() / 2, d = c + e.getMopSize() / 2, h = t.subarray(c, d);
    return {
      mapData: o,
      mopData: h
    };
  }
  let Xn = null, an = null;
  const Ao = "__MICROPOLIS_SINGLETON__";
  function Ua() {
    const n = globalThis;
    return n[Ao] || (n[Ao] = {
      simulator: null,
      engine: null,
      viewCount: 0
    }), n[Ao];
  }
  async function Ch() {
    const n = Ua();
    return n.engine ? (Xn = n.engine, Xn) : Xn ? (n.engine = Xn, Xn) : (Xn = await Rh(), n.engine = Xn, Xn);
  }
  class Ih {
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
      __publicField(this, "speed", js(Ys));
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
      if (this.disposed = false, this.micropolisengine = await Ch(), this.micropolisengine === null) {
        console.warn("MicropolisSimulator: error loading engine module.");
        return;
      }
      if (this.micropolis = new Xn.Micropolis(), this.micropolis === null) {
        console.warn("MicropolisSimulator: error creating Micropolis instance.");
        return;
      }
      e ? (this.callback = new this.micropolisengine.JSCallback(e), this.micropolis.setCallback(this.callback, this)) : this.callback = null, this.render = t || (() => {
      });
      const r = Fl(this.micropolisengine, this.micropolis);
      r ? (this.mapData = r.mapData, this.mopData = r.mopData) : console.warn("MicropolisSimulator: HEAPU16 view unavailable; mapData/mopData left null"), this.micropolis.init(), this.isInitialized = true;
    }
    syncMapViews() {
      if (!this.micropolisengine || !this.micropolis) return false;
      const e = Fl(this.micropolisengine, this.micropolis);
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
  async function Fh(n, e) {
    const t = Ua();
    if (t.simulator && (an = t.simulator), an ? an.registerRenderCallback(e || (() => {
    })) : (an = new Ih(), await an.initialize(n, e), an.registerRenderCallback(e || (() => {
    })), an.loadDefaultCityOnce(), an.micropolis.enableDisasters = true, an.setSpeed(an.speed), an.setPaused(false), t.simulator = an), t.viewCount = (t.viewCount || 0) + 1, t.viewCount === 1) try {
      an.setPaused(false);
    } catch {
    }
    return an;
  }
  function Oh(n) {
    const e = Ua();
    if (e.simulator && (n && e.simulator.unregisterRenderCallback(n), e.viewCount = Math.max(0, (e.viewCount || 0) - 1), e.viewCount, e.viewCount === 0)) try {
      e.simulator.setPaused(true);
    } catch {
    }
  }
  const Hn = [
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
  ], Wc = "micropolis-tile-set";
  function Lh() {
    var _a2;
    try {
      const n = Number((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Wc));
      return Number.isInteger(n) && n >= 0 && n < Hn.length ? n : 0;
    } catch {
      return 0;
    }
  }
  function Nh(n) {
    var _a2;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem(Wc, String(n));
    } catch {
    }
  }
  let _t = K(null);
  function Vt() {
    var _a2;
    const n = (_a2 = l(_t)) == null ? void 0 : _a2.micropolis;
    if (!n) throw new Error("micropolisReactive: attach MicropolisSimulator before engine access");
    return n;
  }
  let Es = K(0), si = K(0), oi = K(0), As = K(""), Ko = K(""), Jo = K(0), Qo = K(0), Zo = K(0), Ps = K(0), Ms = K(0), Rs = K(1), Fi = K(false), Po = K(Tt(Ys)), ea = K(0), Mo = K(0), Cs = K(0), Jt = K(0), Ol = K(0), Ll = K(Tt({
    x: 0,
    y: 0,
    w: 0,
    h: 0
  })), Is = K(0), bs = K(0), ta = K(0), na = K(-1), ra = K(0), ia = K(0), sa = K(false), oa = K(false), Mi = K(false), Ss = K(Tt({
    visible: false
  })), aa = K(0), la = K(0), ca = K(0);
  function ht() {
    var _a2, _b2;
    const n = (_a2 = l(_t)) == null ? void 0 : _a2.micropolis;
    n && (D(Es, n.totalFunds, true), D(si, n.cityYear, true), D(oi, n.cityMonth, true), D(As, n.cityName, true), D(Ko, n.cityFileName, true), D(Ps, ((_b2 = n.gameLevel) == null ? void 0 : _b2.value) ?? Number(n.gameLevel), true), D(Ms, n.simSpeed, true), D(Rs, n.simPasses, true), D(Fi, n.simPaused, true), D(Cs, n.cityTax, true), D(aa, n.cityPop, true), D(la, n.cityScore, true), D(ca, n.cityTime, true));
  }
  let ua = K(null), zc = null, Hc = null, Vc = null, Yc = K(Tt({
    strength: 0,
    at: 0
  }));
  const Nl = 2e3;
  let Ar = Tt([]);
  class Dh {
    autoGoto(e, t, r, i, o) {
      var _a2;
      (_a2 = l(ua)) == null ? void 0 : _a2(r, i, true);
    }
    didGenerateMap(e, t, r) {
      ht(), mt(Jt);
    }
    didLoadCity(e, t, r) {
      ht(), mt(Jt);
    }
    didLoadScenario(e, t, r, i) {
      ht();
    }
    didLoseGame(e, t) {
      ht();
    }
    didSaveCity(e, t, r) {
      ht();
    }
    didTool(e, t, r, i, o) {
      mt(Jt);
    }
    didWinGame(e, t) {
      ht();
    }
    didntLoadCity(e, t, r) {
    }
    didntSaveCity(e, t, r) {
    }
    makeSound(e, t, r, i, o, c) {
      zc == null ? void 0 : zc(r, i, o, c);
    }
    newGame(e, t) {
      ht(), mt(Jt);
    }
    saveCityAs(e, t, r) {
      ht();
    }
    sendMessage(e, t, r, i, o, c, d) {
      D(na, r, true), D(ra, i, true), D(ia, o, true), D(sa, c, true), D(oa, d, true);
      const h = Ar[Ar.length - 1];
      r > 0 && !(h && h.index === r && h.year === l(si) && h.month === l(oi)) && (Ar.push({
        index: r,
        x: i,
        y: o,
        picture: c,
        important: d,
        year: l(si),
        month: l(oi)
      }), Ar.length > Nl && Ar.splice(0, Ar.length - Nl));
    }
    showBudgetAndWait(e, t) {
      D(Mi, true), mt(Is), Hc == null ? void 0 : Hc();
    }
    showZoneStatus(e, t, r, i, o, c, d, h, f, w) {
      D(Ss, {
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
      mt(Jt), D(Yc, {
        strength: r,
        at: performance.now()
      }, true), Vc == null ? void 0 : Vc(r);
    }
    startGame(e, t) {
      ht();
    }
    startScenario(e, t, r) {
      ht();
    }
    updateBudget(e, t) {
      mt(Is);
    }
    updateCityName(e, t, r) {
      D(As, r, true);
    }
    updateDate(e, t, r, i) {
      D(si, r, true), D(oi, i, true);
    }
    updateDemand(e, t, r, i, o) {
      D(Jo, r, true), D(Qo, i, true), D(Zo, o, true);
    }
    updateEvaluation(e, t) {
      mt(bs);
    }
    updateFunds(e, t, r) {
      D(Es, r, true);
    }
    updateGameLevel(e, t, r) {
      D(Ps, r, true);
    }
    updateHistory(e, t) {
      mt(ta);
    }
    updateMap(e, t) {
      mt(Jt);
    }
    updateOptions(e, t) {
      mt(ea), ht();
    }
    updatePasses(e, t, r) {
      D(Rs, r, true);
    }
    updatePaused(e, t, r) {
      D(Fi, r, true);
    }
    updateSpeed(e, t, r) {
      D(Ms, r, true);
    }
    updateTaxRate(e, t, r) {
      D(Cs, r, true);
    }
    delete() {
    }
  }
  const Uh = new Dh();
  function Bh() {
    var _a2, _b2, _c2;
    const n = (_a2 = l(_t)) == null ? void 0 : _a2.micropolis;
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
  function jc() {
    var _a2;
    const n = (_a2 = l(_t)) == null ? void 0 : _a2.micropolisengine;
    return n ? {
      w: n.WORLD_W,
      h: n.WORLD_H
    } : null;
  }
  function Ro(n, e) {
    const t = jc();
    return !t || n < 0 || e < 0 || n >= t.w || e >= t.h ? null : e * t.w + n;
  }
  const j = {
    get engineCallback() {
      return Uh;
    },
    attach(n) {
      var _a2;
      D(_t, n, true), n.onPausedChange = (e) => {
        D(Fi, e, true);
      }, n.onSpeedChange = (e) => {
        D(Po, e.id, true);
      }, n.onTileSetChange = (e) => {
        D(Mo, e, true), Nh(e);
      }, D(Mo, n.tileSet ?? 0, true), D(Po, ((_a2 = n.speed) == null ? void 0 : _a2.id) ?? Ys, true), ht();
    },
    detach() {
      l(_t) && (l(_t).onPausedChange = null, l(_t).onSpeedChange = null, l(_t).onTileSetChange = null), D(_t, null);
    },
    syncFromEngine: ht,
    get quake() {
      return l(Yc);
    },
    get simulator() {
      return l(_t);
    },
    get wasmModule() {
      var _a2;
      return ((_a2 = l(_t)) == null ? void 0 : _a2.micropolisengine) ?? null;
    },
    memory: {
      get mapU16() {
        var _a2;
        return ((_a2 = l(_t)) == null ? void 0 : _a2.mapData) ?? null;
      },
      get mopU16() {
        var _a2;
        return ((_a2 = l(_t)) == null ? void 0 : _a2.mopData) ?? null;
      },
      get heapU16() {
        var _a2;
        const n = (_a2 = l(_t)) == null ? void 0 : _a2.micropolisengine;
        return n ? $c(n) : null;
      },
      get mapWordLength() {
        var _a2;
        const n = (_a2 = l(_t)) == null ? void 0 : _a2.micropolis;
        return n ? n.getMapSize() / 2 : 0;
      },
      get mopWordLength() {
        var _a2;
        const n = (_a2 = l(_t)) == null ? void 0 : _a2.micropolis;
        return n ? n.getMopSize() / 2 : 0;
      },
      bounds: jc,
      tileLinearIndex: Ro,
      mapByteAddress() {
        var _a2, _b2;
        return ((_b2 = (_a2 = l(_t)) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.getMapAddress()) ?? 0;
      },
      mopByteAddress() {
        var _a2, _b2;
        return ((_b2 = (_a2 = l(_t)) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.getMopAddress()) ?? 0;
      }
    },
    peek: {
      scalars: Bh,
      tile(n, e) {
        var _a2;
        const t = (_a2 = l(_t)) == null ? void 0 : _a2.micropolis;
        return !t || Ro(n, e) === null ? null : t.getTile(n, e);
      }
    },
    poke: {
      setTile(n, e, t) {
        const r = Vt();
        Ro(n, e) !== null && (r.setTile(n, e, t), mt(Jt));
      },
      setFunds(n) {
        Vt().setFunds(n), ht();
      },
      setCityTax(n) {
        Vt().setCityTax(n), ht();
      },
      setPasses(n) {
        Vt().setPasses(n), ht();
      },
      setSpeed(n) {
        Vt().setSpeed(n), ht();
      },
      setGameLevel(n) {
        Vt().setGameLevel(n), ht();
      },
      pause() {
        Vt().pause(), ht();
      },
      resume() {
        Vt().resume(), ht();
      },
      doTool(n, e, t) {
        const r = Vt().doTool(n, e, t);
        return mt(Jt), r;
      },
      loadCity(n) {
        const e = Vt().loadCity(n);
        return ht(), mt(Jt), e;
      },
      generateSomeRandomCity() {
        Vt().generateSomeRandomCity(), ht(), mt(Jt);
      },
      clearMap() {
        Vt().clearMap(), ht(), mt(Jt);
      },
      generateMap(n) {
        Vt().generateMap(n), ht(), mt(Jt);
      },
      updateMaps() {
        Vt().updateMaps(), mt(Jt);
      },
      updateEvaluation() {
        Vt().updateEvaluation(), mt(bs);
      },
      updateFundsFromEngine() {
        Vt().updateFunds(), ht();
      },
      doBudget() {
        Vt().doBudget(), ht(), D(Mi, false);
      },
      setAutoBudget(n) {
        Vt().setAutoBudget(n), ht();
      },
      bumpMap() {
        mt(Jt);
      }
    },
    registerMapPan(n) {
      D(ua, n, true);
    },
    registerEarthquake(n) {
      Vc = n;
    },
    registerBudgetWait(n) {
      Hc = n;
    },
    get messageLog() {
      return Ar;
    },
    panMapTo(n, e, t = false) {
      var _a2;
      (_a2 = l(ua)) == null ? void 0 : _a2(n, e, t);
    },
    registerSound(n) {
      zc = n;
    },
    clearBudgetModalRequest() {
      D(Mi, false);
    },
    clearZoneStatus() {
      D(Ss, {
        visible: false
      }, true);
    },
    get attachedSimulator() {
      return l(_t);
    },
    get totalFunds() {
      return l(Es);
    },
    get cityYear() {
      return l(si);
    },
    get cityMonth() {
      return l(oi);
    },
    get cityName() {
      return l(As);
    },
    get cityFileName() {
      return l(Ko);
    },
    get demandR() {
      return l(Jo);
    },
    get demandC() {
      return l(Qo);
    },
    get demandI() {
      return l(Zo);
    },
    get gameLevel() {
      return l(Ps);
    },
    get simSpeed() {
      return l(Ms);
    },
    get simPasses() {
      return l(Rs);
    },
    get simPaused() {
      return l(Fi);
    },
    get speedId() {
      return l(Po);
    },
    get tileSet() {
      return l(Mo);
    },
    get optionsRevision() {
      return l(ea);
    },
    bumpOptions() {
      mt(ea);
    },
    get cityTax() {
      return l(Cs);
    },
    get mapRevision() {
      return l(Jt);
    },
    get mapCameraRevision() {
      return l(Ol);
    },
    bumpMapCameraRevision() {
      mt(Ol);
    },
    get mapView() {
      return l(Ll);
    },
    setMapView(n, e, t, r) {
      D(Ll, {
        x: n,
        y: e,
        w: t,
        h: r
      }, true);
    },
    get budgetRevision() {
      return l(Is);
    },
    get evaluationRevision() {
      return l(bs);
    },
    get historyRevision() {
      return l(ta);
    },
    get messageIndex() {
      return l(na);
    },
    get messageX() {
      return l(ra);
    },
    get messageY() {
      return l(ia);
    },
    get messagePicture() {
      return l(sa);
    },
    get messageImportant() {
      return l(oa);
    },
    get budgetModalRequested() {
      return l(Mi);
    },
    get zoneStatus() {
      return l(Ss);
    },
    get cityPop() {
      return l(aa);
    },
    get cityScore() {
      return l(la);
    },
    get cityTime() {
      return l(ca);
    },
    get worldWidth() {
      var _a2, _b2;
      return ((_b2 = (_a2 = l(_t)) == null ? void 0 : _a2.micropolisengine) == null ? void 0 : _b2.WORLD_W) ?? 0;
    },
    get worldHeight() {
      var _a2, _b2;
      return ((_b2 = (_a2 = l(_t)) == null ? void 0 : _a2.micropolisengine) == null ? void 0 : _b2.WORLD_H) ?? 0;
    },
    getSnapshot() {
      var _a2, _b2, _c2, _d2;
      return {
        totalFunds: l(Es),
        cityYear: l(si),
        cityMonth: l(oi),
        cityName: l(As),
        cityFileName: l(Ko),
        demandR: l(Jo),
        demandC: l(Qo),
        demandI: l(Zo),
        gameLevel: l(Ps),
        simSpeed: l(Ms),
        simPasses: l(Rs),
        simPaused: l(Fi),
        cityTax: l(Cs),
        mapRevision: l(Jt),
        budgetRevision: l(Is),
        evaluationRevision: l(bs),
        historyRevision: l(ta),
        messageIndex: l(na),
        messageX: l(ra),
        messageY: l(ia),
        messagePicture: l(sa),
        messageImportant: l(oa),
        budgetModalRequested: l(Mi),
        zoneStatus: l(Ss),
        cityPop: l(aa),
        cityScore: l(la),
        cityTime: l(ca),
        worldWidth: ((_b2 = (_a2 = l(_t)) == null ? void 0 : _a2.micropolisengine) == null ? void 0 : _b2.WORLD_W) ?? 0,
        worldHeight: ((_d2 = (_c2 = l(_t)) == null ? void 0 : _c2.micropolisengine) == null ? void 0 : _d2.WORLD_H) ?? 0
      };
    }
  }, Kr = 1e-6;
  function Co(n, e, t) {
    return Math.max(e, Math.min(t, n));
  }
  class $h {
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
      this.panX = Co(e, this.panXMin, this.panXMax), this.panY = Co(t, this.panYMin, this.panYMax);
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
      this.zoom = Co(e, this.zoomMin, this.zoomMax);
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
  const Wh = [
    "ok",
    "space",
    "bounds",
    "points",
    "_constraints",
    "_meta"
  ];
  function zh(n) {
    return Wh.includes(n);
  }
  function Hh(n) {
    return n ? Object.keys(n).filter((e) => !zh(e)) : [];
  }
  function Vh(n) {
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
  function Yh(n, e) {
    return Vh({
      ok: (n == null ? void 0 : n.ok) ?? true,
      space: (n == null ? void 0 : n.space) ?? "screen",
      bounds: n == null ? void 0 : n.bounds,
      points: n == null ? void 0 : n.points,
      _constraints: n == null ? void 0 : n._constraints,
      _meta: n == null ? void 0 : n._meta,
      ...jh(n),
      ...e
    });
  }
  function jh(n) {
    if (!n) return {};
    const e = {};
    for (const t of Hh(n)) e[t] = n[t];
    return e;
  }
  function qh(n, e) {
    let t = false;
    e.frame > n.frame && (n.frame = e.frame);
    for (const r of e.removed ?? []) r in n.values && (delete n.values[r], t = true);
    for (const [r, i] of Object.entries(e.updates ?? {})) {
      const o = n.values[r];
      (!o || JSON.stringify(o) !== JSON.stringify(i)) && (n.values[r] = i, t = true);
    }
    for (const [r, i] of Object.entries(e.propUpdates ?? {})) {
      const o = Yh(n.values[r], i), c = n.values[r];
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
  function Gh(n) {
    return {
      frame: 0,
      values: {}
    };
  }
  function Xh(n, e, t) {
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
  class Ba {
    constructor() {
      __publicField(this, "canvas");
      __publicField(this, "context");
      __publicField(this, "mapData", new Uint16Array(1));
      __publicField(this, "mopData", new Uint16Array(1));
      __publicField(this, "mapWidth", 120);
      __publicField(this, "mapHeight", 100);
      __publicField(this, "viewport", new $h());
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
      this.canvas = e, this.context = t, this.mapData = r, this.mopData = i, this.mapWidth = o, this.mapHeight = c, this.atlasTileWidth = d, this.atlasTileHeight = h, this.tileLayers = f.map((w) => Xh(w, d, h)), this.tileTextureURLs = this.tileLayers.map((w) => w.url), this.panXMax = this.mapWidth, this.panYMax = this.mapHeight, this.syncViewportMapSize();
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
  class Kh extends Ba {
    constructor() {
      super(...arguments);
      __publicField(this, "atlases", []);
    }
    async initialize(e, t, r, i, o, c, d, h, f) {
      await super.initialize(e, t, r, i, o, c, d, h, f), this.context = t, this.zoom = 1, this.atlases = await Promise.all(this.tileLayers.map((w) => w.url ? Jh(w) : null));
    }
    render() {
      var _a2;
      if (!this.canvas || !this.context) throw new Error("CanvasTileRenderer requires an initialized canvas and 2D context.");
      const e = this.atlases[this.tileLayer] ?? this.atlases.find((o) => o !== null);
      if (!e) return;
      this.syncViewportScreenScale(false);
      const t = vh({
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
      const r = yh(t, this.mapData, e, this.mopData), i = new Uint8ClampedArray(r.data);
      this.context.putImageData(new ImageData(i, r.width, r.height), 0, 0);
    }
  }
  async function Jh(n) {
    const e = await Qh(n.url), t = document.createElement("canvas");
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
  function Qh(n) {
    return new Promise((e, t) => {
      const r = new Image();
      r.onload = () => e(r), r.onerror = () => t(new Error(`Failed to load tile atlas: ${n}`)), r.src = n;
    });
  }
  function Zh(n, e, t) {
    const r = (n == null ? void 0 : n.strideX) ?? (n == null ? void 0 : n.tileWidth) ?? 16, i = (n == null ? void 0 : n.strideY) ?? (n == null ? void 0 : n.tileHeight) ?? 16, o = (n == null ? void 0 : n.atlasWidth) ?? e - ((n == null ? void 0 : n.atlasX) ?? 0), c = (n == null ? void 0 : n.atlasHeight) ?? t - ((n == null ? void 0 : n.atlasY) ?? 0), d = Math.max(1, Math.floor(o / r)), h = Math.max(1, Math.floor(c / i)), f = d * h, w = (n == null ? void 0 : n.tileCount) ?? f, b = (n == null ? void 0 : n.tilesPerSet) ?? w, y = Math.max(1, Math.ceil(b / d)), x = Math.max(1, Math.floor(c / (y * i)));
    return {
      tilesPerRow: d,
      tilesPerSet: b,
      rowsPerSet: y,
      setsPerTexture: x,
      tileCount: w
    };
  }
  function ep(n) {
    return n.sampling === "pixel" || n.sampling === "nearest" ? 0 : 1;
  }
  class tp extends Ba {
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
              this.tilesWidth = f.width, this.tilesHeight = f.height, this.tileSetInfos[r] = Zh(this.tileLayers[r], f.width, f.height), this.context.bindTexture(this.context.TEXTURE_2D, i), this.context.texImage2D(this.context.TEXTURE_2D, 0, this.context.RGBA, this.context.RGBA, this.context.UNSIGNED_BYTE, f), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_WRAP_S, this.context.CLAMP_TO_EDGE), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_WRAP_T, this.context.CLAMP_TO_EDGE), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_MIN_FILTER, this.textureMinFilter(this.tileLayers[r])), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_MAG_FILTER, this.textureMagFilter(this.tileLayers[r])), ((_a3 = this.tileLayers[r]) == null ? void 0 : _a3.mipmaps) === "gpu" && this.context.generateMipmap(this.context.TEXTURE_2D), d();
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
      this.context.uniform4f(this.tileProgramInfo.uniformLocations.tileSourceStride, e.tileWidth, e.tileHeight, e.strideX, e.strideY), this.context.uniform4f(this.tileProgramInfo.uniformLocations.tileSetInfo, t.tilesPerRow, t.tilesPerSet, t.rowsPerSet, t.setsPerTexture), this.context.uniform4f(this.tileProgramInfo.uniformLocations.tileAtlasRect, e.atlasX, e.atlasY, e.atlasWidth ?? this.tilesWidth - e.atlasX, e.atlasHeight ?? this.tilesHeight - e.atlasY), this.context.uniform4f(this.tileProgramInfo.uniformLocations.tilePolicy, t.tileCount, e.wrap === "repeat" ? 1 : 0, ep(e), 0), this.context.uniform2f(this.tileProgramInfo.uniformLocations.tileRotateLayer, this.tileRotate, this.tileLayer), this.context.activeTexture(this.context.TEXTURE0), this.context.bindTexture(this.context.TEXTURE_2D, this.mapTexture), this.context.texSubImage2D(this.context.TEXTURE_2D, 0, 0, 0, this.mapHeight, this.mapWidth, this.context.RED_INTEGER, this.context.UNSIGNED_SHORT, this.mapData), this.context.uniform1i(this.tileProgramInfo.uniformLocations.map, 0), this.context.activeTexture(this.context.TEXTURE1), this.context.bindTexture(this.context.TEXTURE_2D, this.mopTexture), this.context.texSubImage2D(this.context.TEXTURE_2D, 0, 0, 0, this.mapHeight, this.mapWidth, this.context.RED_INTEGER, this.context.UNSIGNED_SHORT, this.mopData), this.context.uniform1i(this.tileProgramInfo.uniformLocations.mop, 1);
      for (let r = 0; r < this.tileLayerCount; r++) {
        const i = this.tilesTextures[r], o = this.tileProgramInfo.uniformLocations.tiles[r], c = this.context.TEXTURE2 + r;
        this.context.activeTexture(c), this.context.bindTexture(this.context.TEXTURE_2D, i), this.context.uniform1i(o, 2 + r);
      }
      this.context.uniform2f(this.tileProgramInfo.uniformLocations.mapSize, this.mapHeight, this.mapWidth), this.context.bindBuffer(this.context.ARRAY_BUFFER, this.tileBufferInfo.position), this.context.vertexAttribPointer(this.tileProgramInfo.attributeLocations.position, 3, this.context.FLOAT, false, 0, 0), this.context.enableVertexAttribArray(this.tileProgramInfo.attributeLocations.position), this.updateScreenTileArray(), this.context.bindBuffer(this.context.ARRAY_BUFFER, this.tileBufferInfo.screenTile), this.context.vertexAttribPointer(this.tileProgramInfo.attributeLocations.screenTile, 2, this.context.FLOAT, false, 0, 0), this.context.enableVertexAttribArray(this.tileProgramInfo.attributeLocations.screenTile), this.context.bindBuffer(this.context.ELEMENT_ARRAY_BUFFER, this.tileBufferInfo.indices), this.context.drawElements(this.context.TRIANGLES, 6, this.context.UNSIGNED_SHORT, 0);
    }
  }
  const xi = 24, np = [
    1,
    1,
    1,
    1
  ], Io = "", rp = `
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
  class ip {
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
        code: rp
      });
      this.pipeline = e.createRenderPipeline({
        layout: "auto",
        vertex: {
          module: r,
          entryPoint: "vs",
          buffers: [
            {
              arrayStride: xi * 4,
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
      }), this.upload(Io, 1, 1, new Uint8Array([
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
      const d = new Float32Array(c.length * xi), h = [];
      let f = 0;
      for (const y of c) {
        const x = y.sheetUrl ?? Io, k = this.sheet(x);
        if (typeof k == "string") continue;
        const g = x !== Io;
        let _ = g ? y.srcX ?? 0 : 0, M = g ? y.srcY ?? 0 : 0, P = g ? y.srcW ?? k.width : 1, B = g ? y.srcH ?? k.height : 1;
        y.flipX && ([_, P] = [
          _ + P,
          -P
        ]), y.flipY && ([M, B] = [
          M + B,
          -B
        ]);
        const E = y.color ?? np, A = f * xi;
        d.set([
          y.x,
          y.y,
          y.w,
          y.h,
          _,
          M,
          P,
          B
        ], A), d.set(E, A + 8), d.set(y.color2 ?? E, A + 12), d.set([
          y.dash ?? 0,
          y.axis === "y" ? 1 : 0,
          y.origin ?? 0,
          y.offset ?? 0
        ], A + 16), d.set([
          y.opacity ?? 1,
          y.rotation ?? 0,
          y.pivotX ?? y.x + y.w / 2,
          y.pivotY ?? y.y + y.h / 2
        ], A + 20);
        const O = h[h.length - 1];
        O && O.bindGroup === k.bindGroup ? O.count++ : h.push({
          bindGroup: k.bindGroup,
          first: f,
          count: 1
        }), f++;
      }
      if (!f) return;
      const w = f * xi * 4;
      let b = this.buffers[o] ?? null;
      (!b || b.size < w) && (b == null ? void 0 : b.destroy(), b = this.buffers[o] = this.device.createBuffer({
        size: Math.max(1024, 2 ** Math.ceil(Math.log2(w))),
        usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
      })), this.device.queue.writeBuffer(b, 0, d, 0, f * xi), e.setPipeline(this.pipeline), e.setVertexBuffer(0, b);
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
      return t || (this.sheets.set(e, "loading"), sp(e).then(({ width: r, height: i, data: o }) => {
        var _a2;
        this.upload(e, r, i, o), (_a2 = this.onSheetLoaded) == null ? void 0 : _a2.call(this);
      }).catch(() => this.sheets.set(e, "failed")), "loading");
    }
  }
  async function sp(n) {
    const e = await fetch(n);
    if (!e.ok) throw new Error(`sprite sheet ${n}: ${e.status}`);
    const t = await createImageBitmap(await e.blob(), {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none"
    }), i = new OffscreenCanvas(t.width, t.height).getContext("2d");
    i.drawImage(t, 0, 0);
    const o = i.getImageData(0, 0, t.width, t.height);
    return op(o.data), {
      width: o.width,
      height: o.height,
      data: o.data
    };
  }
  function op(n) {
    for (let i = 3; i < n.length; i += 4) if (n[i] < 255) return;
    const [e, t, r] = [
      n[0],
      n[1],
      n[2]
    ];
    for (let i = 0; i < n.length; i += 4) n[i] === e && n[i + 1] === t && n[i + 2] === r && (n[i + 3] = 0);
  }
  const qc = 9, Fo = qc * 4, ap = `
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
  class lp {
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
        code: ap
      });
      this.pipeline = e.createRenderPipeline({
        layout: "auto",
        vertex: {
          module: r,
          entryPoint: "vs",
          buffers: [
            {
              arrayStride: Fo * 4,
              stepMode: "instance",
              attributes: Array.from({
                length: qc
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
      const c = new Float32Array(o.length * Fo);
      o.forEach((h, f) => {
        const w = f * Fo;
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
      (!this.buffer || this.buffer.size < d) && ((_a2 = this.buffer) == null ? void 0 : _a2.destroy(), this.buffer = this.device.createBuffer({
        size: Math.max(1024, 2 ** Math.ceil(Math.log2(d))),
        usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
      })), this.device.queue.writeBuffer(this.buffer, 0, c), e.setPipeline(this.pipeline), e.setBindGroup(0, this.bindGroup), e.setVertexBuffer(0, this.buffer), e.draw(6, o.length);
    }
  }
  function cp() {
    return {
      sprites: [],
      extra: [],
      tileCursors: [],
      pointers: [],
      cursorScale: "auto",
      cursorSteps: _h,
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
  function up(n, e, t) {
    const r = n.atlasWidth ?? e - n.atlasX, i = n.atlasHeight ?? t - n.atlasY, o = Math.max(1, Math.floor(r / n.strideX)), c = Math.max(1, Math.floor(i / n.strideY)), d = o * c, h = n.tileCount ?? d, f = n.tilesPerSet ?? h, w = Math.max(1, Math.ceil(f / o)), b = Math.max(1, Math.floor(i / (w * n.strideY)));
    return {
      tilesPerRow: o,
      tilesPerSet: f,
      rowsPerSet: w,
      setsPerTexture: b,
      tileCount: h
    };
  }
  class dr extends Ba {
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
      __publicField(this, "overlays", cp());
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
      }), this.mapTexture = this.createUint16Texture(this.mapHeight, this.mapWidth), this.mopTexture = this.createUint16Texture(this.mapHeight, this.mapWidth), this.pipeline = this.createPipeline(), this.overlayGpu = new ip(this.device, this.presentationFormat), this.frameGpu = new lp(this.device, this.presentationFormat), this.overlayGpu.onSheetLoaded = () => {
        var _a2;
        return (_a2 = this.onNeedsRender) == null ? void 0 : _a2.call(this);
      }, this.tileLayersGpu = await Promise.all(this.tileLayers.map((y) => y.url ? this.loadTileLayer(y) : null));
    }
    render() {
      var _a2, _b2, _c2;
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
      return e.cursorScale !== "auto" ? Math.max(1, Math.round(e.cursorScale)) : wh(this.devicePixelsPerTile(), e.cursorSteps);
    }
    animating() {
      return this.overlays.show.tileCursors && this.overlays.tileCursors.some((e) => !!e.march || !!e.throb);
    }
    tileCursorLayer(e) {
      const t = this.overlays, r = Il[t.palette] ?? Il.x11, i = this.cursorUnit(), o = t.cursorStyle, c = 0.5 - 0.5 * Math.cos(2 * Math.PI * e / this.throbPeriod);
      return t.tileCursors.map((d) => {
        const [h, f] = this.worldTileToDevice(d.tileX, d.tileY), [w, b] = this.worldTileToDevice(d.tileX + d.tilesW, d.tileY + d.tilesH), y = i + Math.round((d.throb ?? 0) * i * c), x = bh(d, r, o.look ?? "bevel");
        return {
          l: as(h),
          t: as(f),
          r: as(w),
          b: as(b),
          inner: (o.inner ?? 1) * y,
          code: (o.color ?? 1) * y,
          outer: (o.outer ?? 1) * y,
          dash: x.dashed ? (o.dash ?? 4) * i : 0,
          march: (d.march ?? 0) * i,
          ...x
        };
      });
    }
    pointerLayer() {
      const e = this.overlays, t = e.pointerScale === "auto" ? Math.max(1, Math.round(this.backingStoreScale())) : e.pointerScale;
      return e.pointers.flatMap((r) => Sh(r, t));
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
      const o = dp(r * 2, 256), c = new Uint8Array(o * i), d = new Uint8Array(t.buffer, t.byteOffset, t.byteLength);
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
      const t = await fp(e.url), r = this.device.createTexture({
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
        info: up(e, t.width, t.height)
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
  function dp(n, e) {
    return Math.ceil(n / e) * e;
  }
  async function fp(n) {
    const e = await new Promise((t, r) => {
      const i = new Image();
      i.onload = () => t(i), i.onerror = () => r(new Error(`Failed to load tile texture: ${n}`)), i.src = n;
    });
    return createImageBitmap(e);
  }
  const hp = [
    "webgpu",
    "canvas"
  ];
  function Gc(n, e = {}) {
    const t = e.prefer ?? hp;
    for (const r of t) {
      if (r === "webgpu" && typeof navigator < "u" && navigator.gpu) {
        const i = n.getContext("webgpu");
        if (i) return {
          backend: "webgpu",
          renderer: new dr(),
          context: i,
          webglContext: null
        };
      }
      if (r === "webgl") {
        const i = n.getContext("webgl2");
        if (i) return {
          backend: "webgl",
          renderer: new tp(),
          context: i,
          webglContext: i
        };
      }
      if (r === "canvas") {
        const i = n.getContext("2d");
        if (i) return {
          backend: "canvas",
          renderer: new Kh(),
          context: i,
          webglContext: null
        };
      }
    }
    return null;
  }
  let Xc = K(Tt([])), Kc = K(Tt([]));
  function pp(n) {
    D(Kc, n, true);
  }
  function mp(n) {
    D(Xc, n, true);
  }
  function Ui() {
    return [
      ...l(Kc),
      ...l(Xc)
    ].sort((n, e) => (n.zIndex ?? 0) - (e.zIndex ?? 0));
  }
  const gp = [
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
  function vp(n, e) {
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
  const qs = {
    fullSpeedScreenPxPerSec: 2400,
    rampMs: 2e3,
    minFactor: 0.15,
    curve: "smoothstep"
  };
  function yp(n, e) {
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
  function wp(n, e = qs) {
    if (e.rampMs <= 0) return 1;
    const t = yp(n / e.rampMs, e.curve);
    return e.minFactor + (1 - e.minFactor) * t;
  }
  const bp = {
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
  function Sp(n, e, t, r = qs) {
    const i = wp(e, r), o = r.fullSpeedScreenPxPerSec * i, [c, d] = bp[n];
    return {
      screenDx: c * o * t,
      screenDy: d * o * t
    };
  }
  function _p(n, e, t = qs) {
    let r = 0, i = 0;
    for (const o of Object.keys(n)) {
      const c = n[o];
      if (c == null) continue;
      const d = Sp(o, c, e, t);
      r += d.screenDx, i += d.screenDy;
    }
    return {
      screenDx: r,
      screenDy: i
    };
  }
  function kp(n, e, t, r = 1, i = 1) {
    const o = n.worldTileToScreenRect(e, t, r, i);
    return {
      x: o.x,
      y: o.y,
      w: o.w,
      h: o.h
    };
  }
  const xp = {
    edgePx: 64,
    maxVelocityPxPerSec: 1200,
    ramp: (n) => n * n
  };
  function cs(n, e) {
    return n >= e.edgePx ? 0 : e.ramp(Math.min(1, Math.max(0, (e.edgePx - n) / e.edgePx)));
  }
  function Tp(n, e, t, r, i = xp) {
    const o = (cs(t - n, i) - cs(n, i)) * i.maxVelocityPxPerSec, c = (cs(r - e, i) - cs(e, i)) * i.maxVelocityPxPerSec;
    return {
      vx: o,
      vy: c
    };
  }
  class Jc {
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
  const da = "cabinet-voice", Dl = [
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
  ], Ul = [
    ...Dl.map((n) => new RegExp(`^${n} \\((Premium|Enhanced)\\)`)),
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
    ...Dl.map((n) => new RegExp(`^${n}\\b`)),
    /^Microsoft (Zira|Hazel|Susan)\b/
  ], Ep = /^(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Deranged|Good News|Hysterical|Jester|Junior|Organ|Pipe Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Ralph|Fred|Grandma|Grandpa|Eddy|Flo|Reed|Rocko|Sandy|Shelley)\b/, Bl = (n) => {
    const e = Ul.findIndex((t) => t.test(n.name));
    return e < 0 ? Ul.length + (Ep.test(n.name) ? 1 : 0) : e;
  }, $l = [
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
  ], fa = "cabinet-voice-you", Lr = {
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
  }, ct = Tt({
    name: "",
    you: "",
    voices: [],
    volume: Lr.volume.normal,
    rate: Lr.rate.normal,
    pitch: Lr.pitch.normal
  });
  let Wl = false;
  function zl() {
    var _a2;
    const n = ((_a2 = globalThis.speechSynthesis) == null ? void 0 : _a2.getVoices()) ?? [];
    ct.voices = n.filter((e) => /^en\b/i.test(e.lang)).sort((e, t) => Bl(e) - Bl(t) || e.name.localeCompare(t.name));
  }
  function $r() {
    if (!(Wl || typeof window > "u" || !globalThis.speechSynthesis)) {
      Wl = true, ct.name = localStorage.getItem(da) ?? "", ct.you = localStorage.getItem(fa) ?? "";
      for (const [n, e] of Object.entries(Lr)) {
        const t = Number(localStorage.getItem(e.key) ?? NaN);
        ct[n] = Number.isFinite(t) ? Math.min(e.max, Math.max(e.min, t)) : e.normal;
      }
      zl(), speechSynthesis.addEventListener("voiceschanged", zl);
    }
  }
  function Hl(n, e) {
    const t = Lr[n];
    ct[n] = Math.min(t.max, Math.max(t.min, e)), ct[n] === t.normal ? localStorage.removeItem(t.key) : localStorage.setItem(t.key, String(ct[n]));
  }
  function Ap() {
    return $r(), {
      volume: ct.volume,
      rate: ct.rate,
      pitch: ct.pitch
    };
  }
  function Pp(n) {
    ct.name = n, n ? localStorage.setItem(da, n) : localStorage.removeItem(da);
  }
  function ha() {
    return $r(), ct.voices.find((n) => n.name === ct.name) ?? ct.voices[0] ?? null;
  }
  const Mp = () => {
    var _a2;
    return ((_a2 = ct.voices[0]) == null ? void 0 : _a2.name) ?? "";
  }, Rp = () => {
    var _a2;
    return ((_a2 = Qc()) == null ? void 0 : _a2.name) ?? "";
  };
  function Cp(n) {
    ct.you = n, n ? localStorage.setItem(fa, n) : localStorage.removeItem(fa);
  }
  function Qc() {
    var _a2;
    $r();
    const n = (_a2 = ha()) == null ? void 0 : _a2.name, e = ct.voices.filter((r) => r.name !== n), t = (r) => {
      const i = $l.findIndex((o) => o.test(r.name));
      return i < 0 ? $l.length : i;
    };
    return [
      ...e
    ].sort((r, i) => t(r) - t(i))[0] ?? ha();
  }
  function Ip() {
    return $r(), ct.voices.find((n) => n.name === ct.you) ?? Qc();
  }
  function Gs(n, e = ha()) {
    const t = new SpeechSynthesisUtterance(n);
    return e && (t.voice = e, t.lang = e.lang), Object.assign(t, Ap()), t;
  }
  const Fp = (n) => Gs(n, Ip()), $a = [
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
  ], Wa = $a.flatMap((n) => n.tools), zi = Object.fromEntries(Wa.map((n) => [
    n.id,
    n
  ])), Op = Object.fromEntries(Wa.filter((n) => n.shortcut && !n.disabled).map((n) => [
    n.shortcut.toLowerCase(),
    n.id
  ]));
  function za(n) {
    return "$" + n.cost.toLocaleString("en-US");
  }
  function Zc(n) {
    return `${n.label} ${za(n)}`;
  }
  function Lp(n, e) {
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
  const eu = {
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
  }, Np = {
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
  function Dp(n, e, t, r) {
    const i = Np[n];
    if (!i) return false;
    const o = Fs(e, t, n);
    for (let c = o.y; c < o.y + o.h; c++) for (let d = o.x; d < o.x + o.w; d++) {
      const h = r(d, c);
      if (h !== null && h >= i[0] && h <= i[1]) return true;
    }
    return false;
  }
  const Up = (n) => eu[n] ?? 1;
  function Fs(n, e, t) {
    const r = eu[t];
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
  function Bp(n, e, t = false) {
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
  function $p(n, e, t, r, i = false) {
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
  const tu = "micropolis-sound";
  function Wp() {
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
      const e = JSON.parse(((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(tu)) ?? "{}");
      return typeof e.speakPies == "boolean" && e.speech === void 0 && (e.speech = e.speakPies), delete e.speakPies, {
        ...n,
        ...e
      };
    } catch {
      return n;
    }
  }
  const pt = Tt(Wp()), Nn = new Jc((n) => `/sounds/${n}.mp3`), Bi = new Jc((n) => `/sounds/${n}.mp3`), zp = {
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
  }, Hp = {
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
  function Vp(n) {
    return Hp[n] ?? null;
  }
  const Ha = (n) => `tools.${n}.label`;
  function Yp(n) {
    return typeof n.action == "string" && n.action in zi ? Ha(n.action) : n.submenu && n.label ? `pies.${n.label.toLowerCase()}.label` : null;
  }
  const Vn = Tt({
    last: ""
  });
  function jp() {
    if (!pt.speech) {
      Vn.last = "Speech is off";
      return;
    }
    if (pt.speechSource === "synth" && !globalThis.speechSynthesis) {
      Vn.last = "This browser has no speech synthesizer";
      return;
    }
    Vn.last = "Trying\u2026", Nr = {
      token: "",
      at: 0,
      heard: false
    }, Xs(Ha("road"), "Road"), setTimeout(() => {
      Vn.last === "Trying\u2026" && (Vn.last = "Nothing started in two seconds: the synthesizer may be stuck. Reloading the page usually frees it.");
    }, 2e3);
  }
  let Nr = {
    token: "",
    at: 0,
    heard: false
  };
  const qp = 2e3;
  function Xs(n, e, t = 1) {
    if (!pt.speech || !e) return;
    Bi.stopCut();
    const r = {
      token: n ?? e,
      at: performance.now(),
      heard: false
    };
    Nr = r;
    const i = pt.speechSource === "custom" && n ? Vp(n) : null;
    if (!i) return Vl(e, t, r);
    nu(), Bi.play(i, {
      cut: true,
      volume: ct.volume * t
    }).then((o) => {
      Nr === r && (o ? (r.heard = true, Vn.last = `Recording said "${e}"`) : Vl(e, t, r));
    });
  }
  function nu() {
    const n = globalThis.speechSynthesis;
    return !n || !(n.speaking || n.pending) ? false : (n.cancel(), true);
  }
  function Vl(n, e, t) {
    const r = globalThis.speechSynthesis;
    if (!r) return;
    const i = () => {
      if (Nr !== t) return;
      const o = Gs(n);
      o.volume *= e, o.onstart = () => {
        t.heard = true, Vn.last = `Synthesizer said "${n}"${o.voice ? ` (${o.voice.name})` : ""}`;
      }, o.onerror = (c) => {
        c.error !== "interrupted" && c.error !== "canceled" && (Vn.last = `Synthesizer could not say "${n}": ${c.error}`);
      }, r.paused && r.resume(), r.speak(o);
    };
    nu() ? setTimeout(i, 30) : i();
  }
  function ru() {
    var _a2;
    Nn.enabled = pt.effects, Nn.volume = pt.volume, Bi.enabled = pt.speech;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem(tu, JSON.stringify(pt));
    } catch {
    }
  }
  function xr(n) {
    var _a2;
    Object.assign(pt, n), ru(), (n.speech === false || n.speechSource) && ((_a2 = globalThis.speechSynthesis) == null ? void 0 : _a2.cancel(), Bi.stopCut());
  }
  function Gp() {
    ru(), $r();
    const n = () => {
      Nn.unlock(), Bi.unlock();
    };
    return addEventListener("pointerdown", n, {
      capture: true
    }), addEventListener("keydown", n, {
      capture: true
    }), j.registerSound((e, t) => {
      Nn.play(t.replace("-", ""));
    }), () => {
      removeEventListener("pointerdown", n, {
        capture: true
      }), removeEventListener("keydown", n, {
        capture: true
      }), j.registerSound(null);
    };
  }
  function Xp(n) {
    const e = zp[n];
    e && Nn.play(e[0], {
      speed: e[1] / 100
    });
  }
  function Kp(n) {
    var _a2;
    const e = Ha(n);
    Nr.token === e && Nr.heard && performance.now() - Nr.at < qp || Xs(e, ((_a2 = zi[n]) == null ? void 0 : _a2.label) ?? n);
  }
  const Yl = 0.6, Jp = 1.8;
  function iu() {
    if (!pt.sorry) {
      Nn.play("bop", {
        volume: 0.5,
        speed: 0.6
      });
      return;
    }
    const n = Yl * (Jp / Yl) ** Math.random();
    Nn.play("Sorry", {
      speed: n
    });
  }
  function su(n) {
    if (!n) return;
    if (!pt.speech) {
      Nn.play("woosh", {
        volume: 0.4
      });
      return;
    }
    const e = n.label ?? "";
    Xs(Yp(n), n.submenu && e ? `${e}?` : e, n.disabled ? pt.disabledVolume : 1);
  }
  function Qp() {
    Xs(null, "Thank you!");
  }
  function Zp() {
    Nn.play("bop", {
      volume: 0.8,
      speed: 0.7
    });
  }
  function ou() {
    Nn.play("bop", {
      volume: 0.6
    });
  }
  function au() {
    Nn.play("oop", {
      volume: 0.8
    });
  }
  function em(n, e, t = 1) {
    const [r, i] = n, [o, c] = e, d = o - r, h = c - i;
    if (d === 0 && h === 0) return [];
    const f = [];
    if (t <= 1) {
      let b = r, y = i;
      const x = Math.sign(d), k = Math.sign(h), g = Math.abs(d), _ = Math.abs(h);
      let M = 0, P = 0;
      for (; M < g || P < _; ) P >= _ || M < g && (M + 0.5) / g < (P + 0.5) / _ ? (b += x, M++) : (y += k, P++), f.push([
        b,
        y
      ]);
      return f;
    }
    const w = Math.ceil(Math.max(Math.abs(d), Math.abs(h)) / t);
    for (let b = 1; b <= w; b++) {
      const y = b / w, x = [
        Math.round(r + d * y),
        Math.round(i + h * y)
      ], k = f[f.length - 1];
      (!k || k[0] !== x[0] || k[1] !== x[1]) && f.push(x);
    }
    return f;
  }
  const Va = "smoke-puff", tm = 1, nm = "airplane", rm = 3, im = "x11-sprite-plane.png", sm = 48, om = 48, am = {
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
  }, lm = [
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
  ], cm = {
    schema_version: tm,
    id: nm,
    engineType: rm,
    sheet: im,
    frameWidth: sm,
    frameHeight: om,
    defaultMeasurements: am,
    frames: lm
  }, um = 1, dm = "helicopter", fm = 2, hm = "x11-sprite-chopper.png", pm = 32, mm = 32, gm = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: -8
    }
  }, vm = [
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
  ], ym = {
    schema_version: um,
    id: dm,
    engineType: fm,
    sheet: hm,
    frameWidth: pm,
    frameHeight: mm,
    defaultMeasurements: gm,
    frames: vm
  }, wm = 1, bm = "train", Sm = 1, _m = "x11-sprite-train.png", km = 32, xm = 32, Tm = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: -8
    }
  }, Em = [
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
  ], Am = {
    schema_version: wm,
    id: bm,
    engineType: Sm,
    sheet: _m,
    frameWidth: km,
    frameHeight: xm,
    defaultMeasurements: Tm,
    frames: Em
  }, Pm = 1, Mm = "ship", Rm = 4, Cm = "x11-sprite-ship.png", Im = 48, Fm = 48, Om = {
    hotspot: {
      kind: "attachment",
      x: 48,
      y: 0
    }
  }, Lm = [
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
  ], Nm = {
    schema_version: Pm,
    id: Mm,
    engineType: Rm,
    sheet: Cm,
    frameWidth: Im,
    frameHeight: Fm,
    defaultMeasurements: Om,
    frames: Lm
  }, Dm = 1, Um = "monster", Bm = 5, $m = "x11-sprite-monster.png", Wm = 48, zm = 48, Hm = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 16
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
  ], Ym = {
    schema_version: Dm,
    id: Um,
    engineType: Bm,
    sheet: $m,
    frameWidth: Wm,
    frameHeight: zm,
    defaultMeasurements: Hm,
    frames: Vm
  }, jm = 1, qm = "tornado", Gm = 6, Xm = "x11-sprite-tornado.png", Km = 48, Jm = 48, Qm = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 36
    }
  }, Zm = [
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
  ], eg = {
    schema_version: jm,
    id: qm,
    engineType: Gm,
    sheet: Xm,
    frameWidth: Km,
    frameHeight: Jm,
    defaultMeasurements: Qm,
    frames: Zm
  }, tg = 1, ng = "explosion", rg = 7, ig = "x11-sprite-explode.png", sg = 48, og = 48, ag = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 16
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
  }, ug = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAhAAAAAwCAYAAABAM0OWAAAOXElEQVR42u1d7XXjKhAd3tkmsg2kDEtlpAGnDKQynAZchlAZbiApg/cjHi3GfAgJoUGee05Odp3EBsTM3LnAAMBgMBgMBoORCMFDwGDkwzAMuus6aJpmek0pBUqN0DSnp9e7roO2bdkOGQwGw8TpdNI8CoxXgvZASqmHYXh6fRgGthEGg1El/tuaPDCJYLwSlFLO103lgXH8xAm/eDQYjBWZGGdY7FBiONoccSkNtgIxDEPVtsF2Hbd3rbU+nU5aSsljxWCkOtBXD5xSygdHwgTCP1eOGJBchKF24nD0Z5aLQGittZFHMYlgMFIczD1Y6mEYXtJ4pJST80BHwgTC7WiPHIyQMKACcTRixHM6njwwiWAwFmYor0ggTPKAZIqdh588HJlAYD+P1D97iYZJhNsHoO0ziWAwEh3M+fz9kgTCRR5eVYV5dfIAAHA+fx+yj0wi5pMIe6yO6gseOgmgD9OfA/RlK2x2CuPr6+9LOoyu6wDg3278rutAKQV93/NZfwDQGrTvpMKRHKmLNB5pGcOGUgq0pulo9VNsK4O+74VSCq7X94fTOV3XQS4SQSnAoe9DQ68dU38084fiBOJ8/qbv6Cf724Y8oOMoSR4oZwG/Wap+cDRKqUMXUjoqkW7bVthBEUDTPLZtmPhDkCtEIt7eLtC2bTYSYSoaEyvX+0c5+6gyhTbl7A+rJqxAPE7uyf7WSeku8tC2Lby9XYorD1SzgNPppE1VprQj3ws1EOkcc86c/5RIhB3E9ggKfd8LKeUqJQL3UQ3DoH19qD1gk48XrJqUAfU9EDoAbO9cJ2jvecC+79VnVw0CCuTBN9ZHlPT1r/lqKaU290BIKQ+1nupa36e2J4JS5c+7T5i9JwKPfvuqmFLbV+Fr41Hmdy1trn3cscgM6U2UZuCPEQmfM3SRB7gHDkpGTM2p2DURco4XBcOx9kA8zKc9A1jOsTE3CPqIxN7kkGKbkFT6SEQKaaC2Cdk8fXcEAmHHiBo2Ch9i7Gs5hZFioDaZoKY8UMwC7LaYioNZrU9Kqa26GasNnooDshWIvTPxNW0w3wPH2rQJF5HYmzCZ7aASbENKRCyxoXyXiq/ttZ7QoajyzCX2VY99DQpEKonwGTkV5YFqFhCqvmiSCBzbpe19eo4ElgpcCsQujtDyhUuCjusZ+dQ5ChU3fctmVHxRSIlI8UUl7HQtgdhzOXdNn+z+GAUSmfSwAhGf+D5joKg81JoFuArtpBIAqmuvVBSItZkrEpCaJN2QTVNqo0+JmIOt7HBpwA0lY3vM/bVF3Hx32uzRj7lEqMZll+oJhM/JziEPVJSHWD9qUoFSlAifs6UUICgtYaTOCV9Qo7z5FR3uVnaQU2FZokRsMY9s37bGjqnsPcE+remPa0mudFBO6Yfd5hpUkyfjNe/BSD3VQDVr2VJ5yO2QfBknxWdgr1GnOMlQxkNlPlHbA7FkrFzkgfImrZAdr7WxnOvLVpXaWSRiq0CcgyBSOykSIEX/Nv7e/50yj0rHs1QCUXLc/+QkDk3TAH59fv4AwG36+b0io1ZKwTiOJAsH9X0vmqZ5Omdtn3MH+K3zIKWEpmlAKaXX9AmrVeIEWFNYyXdGHJ/LOI6kxhzH9j6OU/vv4619dTSklN7z8JQqXX59/YXLZf84a46tayxD42wX/rKeEbkExtXPUP/X2NpaezLbdL2+A8Dj+Nq+Z4eia3oYhn/tbVtQw+BsR2yMS9ul+XlN0zh9q7r3zRecXW1GXwozl1m7rlsV88w23PsA5jOZ016llPbZ65r2/cllsMagTo7z42NwDjxlItG2rTCLtbjIw/X6PpGHXI6oRMDIQXa2IG0AoLu+h0brWSQiVExnKyertdZIdOzPM0mQ/frPz2eQ+Pj+3vyZEELknte2A2ma5sm5esmDENBJSbI8u+2HctpYaN6tsXv8rtQF2raHYRjA5X+2HG878BgBF9YGXHOeQcLepvWBd5zGDhOU3M8wJU4u7Qu2Hcc2JPwtTaqGYdBLxvvPmgFxEQfEbwW+W9DIqRKJtm0Fyj4h5WGLzN7HlHOQEqoqRN/3AqTUnScLM0lEzAFsmeW4GLwvG8fXbQXCtpdQNp/b0YUyRHveucjD9foOTQNkyYNPfZg7P4Zh0Jhhm76gRFvnKBHbZuvjkxL4e7/JvurZ0sD2O6Yn6LrnMS6phLRtC6fTaRWJwOfRNM2kVqMKYRI8+/+u111/syYeJBOIueuePgXC838NAFkyrS0Chk95ML9vmdmbbD8kIc6RESmqEEgi+r4HKaW+Xj+dJCIWVE2WvjV842y/7itl7fr7LWR21/iESIRNnE3y8PZ2ASHKEIfT6aSXBs3QHLg7Yq8PUx5p2EVc1841nz/0KREQWNJbn7j8C7aWX9sriZsC79Lga5J1s4z++/sVvr7+TraJ1y6cz9/T6ymv+X7ncnmD0+k0EcA1CgQ+i3EcRdM0WkoJSimQUj7MR58yju1A0uAgGNsuYaRumAopELHP2JtI+O62cJGHHJliQD4UPgcX2lATM/pUKTGHnJhCJKQEJ4mIBZRN1SwhHurLh4KwTaRdeyBmy+wZTWEcR6GUimbpPvJQQnVA4uBa0tkDWmttElMzO1dqXPx45syfmBqXl0A0ziW49/frNI/NgLsmsPrew/xuBjycuxlIifjt60X/Bt4L+vv7b1wAX//n62/3RPhmJMQ3uN1O8PFh/+zxd5S6TX3ItQfiHh8fSIAZJ1wbJo0Yln3eRN9QA+glF3OYnTQlmBSHLWa0rwR5QAfqIg+m011q2FqD7jr5JB8mj9mGQPmsFJG4b+x7yMJiROK+PLNp21KJ9OfnD1wubw/Z/9xnugWRNi81c81hx02pIAstWeDOdhyncRyBwkGP0HgtmW9IkkLzwNj34LSBvu+F1lrnmiOuJau2bQXu/VlDiubYbizor+mTY1/UtDE0pOiGNmqX8oNmsjhnLPB3TeVly7bGFQjLgNOk21v097zvqXXW7CsWFIQQIqQ8zMkcli4N+OTDHDIpFTlxmRIhdWxn+lzVJZ8Q8TspU5byUk9hbK3AuezNRR5wya7UfodxHIVNIpCExTLWOVnt3O92xn27dQ+b8SzCujrbdz0fHHOfDaCCqAF07kTLDLh2thtZQo2qWyVPkYSWNM12+trkShi3Dsg5xsxu767L1XohwKoDkVoyutQZc1eVPV+dh63OObvOYGPdhvP5W5/P3xoAnv699vuc38Hz7mabSqpBc8/I71VjIXbxkV0HwlWYZq9z5ZEiUdoY/+KwL+qa82XO09AX9mvOl92mHHMu5EdcS5Nzik3lmMe+mglzS8TXcGPo2udUW1Xlrf1KfAlj4fG1z88f+Pi4PWSHexxfmyNH+45qutZ9tzhC6JMPzZ8vYZ85pcTS2QOOM2YRPz+f8PFx8y5nlFi+iDlg16kkIQTo+/FUcwkD/79HhmAuY/iUB3PJrvSzX9OvOftkfIrKnFMYZrBesmwZ8h+h95NS6pgNrPGXJmlY+qxNm3X59BrmUMwvl1Yf1rZ5b7+4uBNA/DKtNRUmc1e6i5WRfbgyOVA5Dd9rTqZWE/OPVeujVOnUViRcCsTe7cU2hpQH+5puyqWr59pmrB+YYYdU0LWVKNcorqGqrRSqglK7CyNXjKipD3Ypa6gRpuRGmUC4yEOqMedYeoldZGNLiKHPqF1GDJXiDkm5FLNhLOm+11JFyjibxNkmDzU5UN89GDmJ0Jr3WmOTUsrJ/lOeTanbUUO2W2scq+1iqurJAwUFYo7BeMlDwuVYuS5yymngsQttKBtBjPzElAiK/aFyF0aMPPiUB8q3WZZSCLfKaJe0x/ZbthIXyka37n9tNwGn+qPa2lw1gdhLgXAZjG00pnxrG1lqW6ldJV2rjJh6pXoNSgRFArFEeahNxdr6Ns7FBMLiEEuDublkYauXoWe4NXmi5gtzJaI19WOy78Q6P6xARCayy7gMmRmy7qre8eHVdhvnHOWhViUCM3sqBGKt8lCTLB0ipHu2a4t5in4s9PxK2L5P/ayZQFSfzbMCsdyofI4Pg2lOo8p5pCqHg6ola0wJWLiHAJ8bdSWCkgIRUh7MIJRy5JoyifDZP4W5sYWPMFWXvdbuXfOm9jjGBKKwYdjZobn7fG8nYi5bbGFUFCZaTeuQc3bM26QhpHZRCxRUFIiQ8hDKaOeQCcrLGUfa0JcawPGZl7T7oxEICoryaxGI3/qR2qVA7PUQkETEjkoe0YlQNuS5xCFV8aIU3CgoEDHlYY79zCES1G2htuOoeey+rM+15xpHRMZiBcImEPvufoaXyURqWofMmSFSVCL2ViBSlYejkNPQHHsVArGH4khlHxijHP7b6o3x9jUKEAIElUupSsGqhkiyEpkQQuB9J+KOpdXq7ndnwPX6/lD/vus62JNE+K7zLkEect9t0bYtPiYxGRbRufVKsKtb7lV9UJjY4SJExoEIxF6O04f7PeoPRnbkpYxaIO5+J8d79X0v3t4u0LYtGRKxB5H2lEbPeiV3LUHCnlsULqfbOnGornQxg+EgEEWqn6UiVvWxdvA6JJ09EXvsgVi75+GIiJWnPoICcfS9XYwXUyButw+SHR7HURw5C3m4TOhF1WVUIjAj2zP7vFzein6e2Ufse07loUaIJ3X9WGjbVtR4WRWDEWTFFDZQhtrHT+n4SoRxZLd4MS37s7dWAVBdA4CpsNArKw8MBmNzcr6N48Tsx876mCUzSpMIzMZRnSm1Rox2YKogW342kiO8dhgAXlp5YDAYlakOrkIz9nlszv4ZpYHFkUofbyu532avPjIYDEZ28uC6rOoVijkxGBzUGQzG0ZFtE6WvzsLRj00xGCHgkgUfrWMwGEfDn1xvhOuu9q53pUZoGvX0+sNpAQbjBUgEg8FgMBgMBoPBYLw0/gcTjWyen08+0AAAAABJRU5ErkJggg==", dg = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAAgCAYAAAD9qabkAAAHjklEQVR42u1d7XXzKgwWPVkiXcb2GO8C6RiYMZIF7hg4y6Rj6P5IlCgEgzBg0zack1O3tUGgr0cSJgoWNARA398VgIJ3+7MNEVCptwz8TuYCIH1y7nm339u01m++/7C2kyq/xLvze6TP5BqlNxJ5t7/ojCU6WH2wms/+dSSC2D7t1lrUWiP9/Ak0/wYUnqsfvH2U8Pwha1RSCYke+oTGpc8aRoAveinjoxSonwSpjTFqHHWzhqo1/ubIfkznUmT/I0f5tdYYE9JSSrjUGNUyAlwQ+KK7DMgRFmOMatmrDsOg+r5vHqVM0/SSn4it6xr8bVb2JQ/drCoCAEo81dahRGkkssYz5LlC6zvnndb0UETnWsYqZb4UnlCoElvPNfnbrOzHHrgtIHZddzcCt+viE9lacbcyZK7QcuWSKvlahiAXYtfM/fA8hdTzt5LzWkP2P1LgBi0iwb7z+T8AuIiEYQkcKV1JyA0H1sqJ8DWcpgmstff6ujQPwuPBmt4JAbAfhqqJ19zcT9/3MAyD0loH9ym0lPNaS/Z3KZ1M0/T0e9f9g/P5HLxnDe8zDIO60vNAIefzWdUQwlKMCPU1DINyDam1FvthgJxYsAT9XIioP86DuXu2in+n23peNykZ1QJ/c5tPzl0eVIEdWmvsug6pWWuRx1hd12EsXi0Jf2gsRHwKR2IhyRIksnVshwBorUVE3AyixuLsliA1yaakjxb4K33elXOeg1uS29ilEnazOAgAMI4jPIcEZ9X3/SqJIK01TtMEpBBXJHIBgM9VEUho0Ql6lkIfFuA+Z6WUcukwxkRDgqXeKfbcOI5gjCk2pvQZ37x5qJrrkamKMNdia14X9TzknfQhJAeitYghAPK45HXJ60usUCkE4NKBiDQ+AlyKIgDJve5YsYRoSt/uPXfPdmuHwwUlxqgmApIgk9Jr7s73cLjck30+emLJw9I8roV8Hgjgcvf+HIVn66BE8a67vp5DAFqQ2gbApcE1RAwaifpGhPviudcSmrkBcg1SbJ/EUnhK684NgWT9ayjj4XC508GNUc64KeEfd0Bzyh/qMybvvo/r9EobgdhzZASIlq7rxHro9p0cAnRdhwT9XbgLlUtOBG84DRye8U0pPjjqhUUKFADd+4BPoccPhwsej/sXCOxAwyR4npqMpbnS9TRNMI4jGmNUqfEkUHS/PwLAdfzjsYfTqX6CjMsBrUPpDUm3MfjvXjkjRfv+/oLT6VPFkBIleXP576OF66FUDlQK46lDsrBECP0MDZrK+ND97vjuwhhjVCgrOte3r4TZDwNM1opoJiMwjiMMw+DGaC/xYmxN5v5/OFxwvz8+Md+97vs+GJ9K+CHdDcqV0M1NpPYZ+z/FuqG5f319e5XR17fvb8/Kf+WhtfaJv6FGcsf75rmEmFLGSvHXqgaizyDExnD7/kixPNSpj8kPz2mqvolHMNOdNDdGWutFJRHezzAMivrg1y00Em4f4+majGDNxKcPZpJg1niPwVqLxhjFDY7PEMQ8ce1GoYh77dK7pNF+hpAB5HoSaztotM3BxeNx7xX8aZrgfD5HYU/IutLizSk7/Z088NzzD/rmvX8u/OXQv+97cEMiX6WgJPwPJcFC/8sJA0j4aa25R3ZDgZwwiCHZOw9preeaD3UgwIsjkhjG2BoRfUoppbVGmj/Rd70+ini6W8qkr69vOB6vg35/f8Ejjl4GJXNiIanySwQsxQNzhrqwlMeMJVGRE2ah61GoHNd1XVUDTeVg3/g1y8G+3A7RQGOXyIHQOs+FemR8JEYWEZDelBxHAwAa6XrpCUpcDqZpQu4QaE2kebDF2UiqBNTIhPqedSsPa5TAErKyIg+YQoe0IsNLQVCoFJoyNmWiqcX4sbQk5yuB8bZkXKk81OJx7rNuKdTdpBfrc5cDRUpkkaXjIyLy+PxmB5PgXg0kwiApOl4JS20ECnkAbvmvFn/9zVDrt08AuIAxn0+b0ZZ4/piM8+Sdj8fSZFupEDiEBE6nT0VVGNKXe9Iwh55QTX4OAZR+k8ln0WpY1NpzSe1T+GYmOHsgggigBPqYq7/TnoS6COAxv5Sk45K9AFvLTJbc3pBAEVrm3vbiSln6jTDajJM7iZ98nkDq24MEx3N3QkpCAM/r4Cg9w2Dp2L75SRxDzphbO4xc2ecbx3Id6Yui13oNlASIE7z1QQ1bGJKtvFPoHuLHc0x+eTIAISFbUxlLzXlLfpWQfb5dmCP3jyXE8PeuJ2tB8m56quenOjYvvUiPYXKPcypF1xbnCdQ6VzFn3Ne8xid03T8AAHjN06SP3+Kc18h5SWhLORSUaEG8liN5xSY7N8XheS3P71qrLZBIDWv8m9AHzz2UgOIteOSWjgRLkXtJ2FZMX30QvVTMz8cIGYAt2xbHk2+RB5EagVrnQm6V+/mNx88XPbPR9dS1lLRF5d8SifwV9NGSR27hWPDSektt8VZgvqOpZmtpD34oPltzLOmRW3RfLn2t7AeJzbnkUWRb8bd2o6Pms7/D8f09cG2jj1Zq27W/k+H9fZR5bfdegp/dWkQftTzxb/TIDcjP8oTC+6ug3+jjraA/u/0P+rggDXgUNLkAAAAASUVORK5CYII=", fg = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKAAAAAgCAYAAACVf3P1AAACr0lEQVR42u1bUXKEIAxNOnsv4GTRkwEnoz8bG6nbKqgLbN5Mp2tbnUieL3nBAigUCoVCoXgDsOZk732Sx8451CVV3ALvfUopJQBIAJCMMctnXR3FLeRjAubIlVGheIVH6YkhBCajKOgIkNJwD1v+s5ZbDY7XOVfdYjWdFP4yxgyrgHmb0fr9ycok4255jb9q1G+apqHbDGstWGvBGLNSeWsttEZCjhfwt+gRUbMkfNReYGQSokhm4tbi+Z1J2EI5Xsgn4usFX0q+PxP7S/UlWlDCFfk2ckNEY5oQeaNbybnSBJTiiFqFEMBaC0QE1loIIWze6zuVsHfyVZsQY8yVJmRzxFODow25MSZ57xMRLfeaN/rvMiav4uBYiWj5PGwJvqoMczKXJxgrxUWcfyQhMUacpglYZVgBt1TnznL8n/JJFY8x4rAEvJp88zyf01g/z1+52YMkZPJxCX5XT/gX+TgmbhlaJ1+zCggAP+Q7ETHG0vOaUMKRlK8bF4yIi/LwXK7kGCvLeIwRpRG5Wwn3Kh/H2oufaHYO6L0H5xwQ0SrhkmBHjrmfrHHs8zwjAKTcFV/tjvcqn4ixG2DpguSLnZeA0oXna18x2jmrNBFRyokuS/RZa7FH+eTveiNfcQmW5DhbAZ1zKBPGSZbJ/i+2rb8/sy+a5xll8l/2hPXbdpvbayMoX7UC3DAHbB5754RQ9kLA5hy0tzlfty64B+xxx1vlc0/Z5W1Aub49u917XDDix5JQki/GCIhY7bx5Fppfq6c53yUElE/188XHZ9H4zBehpRKGEFYvMcQYiwbg+TrLfd1RyFftglfkg9XuxUf+c5J0x7Vkyftoec2RDEcxAXlBeMditXX2oQRkY5KrY80IRhJwRKeLNU/7qxEFKBR3uWAln0KhUCgUCoVCoTiCb0mdhBMUJkvTAAAAAElFTkSuQmCC", hg = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAYAAAAAwCAYAAAAYeq1+AAANKElEQVR42u1d25Xbug6FvPKbAq4bSAPzL00Bp4BpYBpIAbIKSAPTQAo4Bcj6nwbSgG8BKQDnw6YMQSBFUnx5TKzlNY7lyHxsABsgSAFUqVKlSpUqVapUqVKlSpUqVapUqVKlyrPKBesY1PGrsl/w9qpSpRo+q++UYjyrEa9jsdP4f/bv+Nm/P6sTcOh3CMNRpUqVSn7t5BC7823bzv+g759h4tu2xc/+HT77d7ADwbHZNvq671T29Tjt3duXlGNRCcdO8kv1v7ixjOYA8NbZX90P+Hn+A+r9E0QBs+G/9TeA8imj/+jKuKf91PGlGIe9vzG3F9evvU48Jgng/fb5rUfFqdTuMH0xO4J84/Ut1o0pavYbwtJBc2xUtEP7+vP8Z2ffufKZlPGC5UcHodqXop+7fwOV4nN5GT6QqcgXm6NHjVKldlPy5d8vZQsUHm4YuJlKft90uhwlAlDsX0r5fI000ColMzN+Fe1Qx0c/i9eWZ00NlRe9mPC/TwdqOibNfErX/PSLZT/mz+TUcHpdjuIAGmIAqfEjjBgfGzCLCULK8iTGP01T4hC9dEMRMgceq6/+qZBmI/K114EQ6ZhUqY+SMedq0MONs6T7FBdLJ6BLc16ipYyCOwBkwKadfexU0BoU4zjiOI5Gzx+e/dsY/EdIBYVaD4jVV7/7YlByk2oeTamPkG3N5SS22ha3XSZb8Ld7g3EcYRxHtMd4ONJ3yGsIHiWkVe28t7fvewQAOJ/P8Ld703p5xQAwGcBTsOPgSskXSquUrY+W81UKMdnSiTjtQhYFcAL8t3uD8/kMyo4om+I3P359+FaQEShEAUxs6PqXGv+u625/3+D7+ffif70MHzQtkIHN6RaXUi0yWf3OIoX28/wHpmlClk3xvXdWkYjBLAQbgcYxuj62bYvTNK0WtvWL2jnmRxqrFBHjWm46j8oW0HFTxl/ZDwCA0+kEAIDDMDR2RI/rsu69sY3hU0DNPUWi/d7r62tTrhLr26WM/+l0UhNGnEA3OwFq/DGpAyjVUIrtQKlKhhrPK05y9tFNqSj+27adMaLXgbLxDnddRgBYkRxGdjLotI7UlIF7igeAa85fMv4rfqB1AsGdVNiJ8FOA4tkcMiew+kLXdaAU5GXN7gqNdNwZQ0BjYzT+VEFSKUNohVfVPgobbkpejk70fY8SydE7gSom+6GIMWX+1E6ez2e+eNw46pb1d6JFAH3fwzAM0LatpwKkZj7awZtL+qZpAuwBmuHuBNTkqcnkq/5u7D+X0mf53dW+CV1oXAZW/BifhP9hGAokBjIGaF56ywmkdQCp05n+7UQ4ioOiw4ayMcrmhMGKPE6HsBMigpzmt1bvpf+bTuxyg2wiFv3jxp9GB1fjf/Fsj9OYbC3KbVyX1griCx9Tg/EHfdsfqzae6QXmNk4G/CNc89ELZqrmhq9vvDitaYRo83JdLqw++Nk8nU43AA0KGYRpmiScL/Qj3J4R2b41YSbkfnMTAxqGYWEg07I673THPJDKM9N+hWH+Vh4bpRBShYsKKOq9GvOt6xkjssVO2Q3jb8mG8q8FbOFfYHclslfkY071lkcCzPg7pLX2zZdUNUPxQvVStd90ves6eH19tbCRLu2+f5djg2OEpn6ordlvq/XtDRABaBdLxYnhXi4dk3OvBOj7fj7Mbsv4r5k/7Dy/536WDD1UjufNFWCmaZrfn7tp5Zh012lEdlvoQ0hYlvkyfMC/8L9FOZwuWthmQzFTAW740eHfnrXljWyo8Ue25KWMP2f+6GwrnEjY/GrbFtWiNM0mKAfL8W57XZErqmtt2xId8Nmpu8i3GyOBrutmjDfDfdz7vrcoEfXLLEStAtKlT1SnZMYZisWFYxfUM9szf5/fX7N+aaFUhd+qDRTYCjy0rVvXKbMDWFd63EozY2AGKU54OwAATjBwJpSZNZtzzxL+KU7CMrtoOrKKeqlDo07ab7HSLQqR1ol4O6iD5VhX65Gm6yb8E0fXhBhn20hAs0YQFC/fchjaK6iGyCzOK9RECigODBr+UuavwLVk/j798KvI6fteHE8a3pqu6xbplfH/1f0AuJ9rhKFSF7R4XAGet0kxIWU0EQBOfY/5KmiOzvNLjSTrT+YFf3nRlxIG7nyFCpXVXO6Fheuhijy6om3mxl+6Hl+W43yLBGYnoNrIsa8pHsCQDjdJCoiyO8aAEoW89safpnwocLquE5m/bPyTtNeYcuAMf+u6TiRFtH++gVl4SEzTVWqc27adjSb2iwF2WNROLybDwhl12nTo5qLp3EYaKVoYf4ecuF4HTYcquo61+nzrehqnq8c+tTM0HaRLXxF7uhsnh9Adk7yyZGTW+dxQSuuvPKZqHxpymnP+sRXYrAht284vPu6666a9GjpnEEps86LUIPGFPMhSTWOeY4obbmhkw5PyoT+Lti+ID2fL0gKlGfthyI0t1hR2OeE0jbl0PU0EsMq/Z6gOgtD5R7cqoO0qiGx1vZmqfcxtslkDCCVSDpSH32Q9IGgljkuFhMZpF4Ejmyq4wvYBIF/wlbDvz/yd52EzBZQS/0pi7nHIVx2UYSOYUA1RQriOapBtqn220z5Bjc9KIf52b1K52m5R5aUbi8COc2Y/FlJeVEpV5V8Y3i4DLRP/8nEcnPjwBV/K/OOkPPVkTLcIfDqdAh+zLuN/m/CE0YMt7EtOgJS25rChcgiMQslW3/d4q6qZ/4LTKYLxZBzHuX2k5Gtud9u2i8/VC9NtSkLTi47nnvcOr6hpONT8LscR9su5kMvk0qfi0LLdy/LCPO2lbaLjKenDNvbD9gMtsJgY+4HmR3+PLezT+VBz1Pc9ro+SzhlPahrPJ86+rjWqUswDSEEvGX/aB0yvuFjAKxrwTRii484VgRouN0zFI0Jb+Dc7gHRtpU7JxtjYG//0jiDmS9/fODpvg31u/Mn3nOWwD0j6QWA7fhfX7DbFKImWx0W1+4+uuvtV+8Ro44WXezWZrH4TJk1hf9yETYUEXxhmrDYhidiugpNy1aHTFy5t1TlKXc7fLuUZR3ebzNjXp7l8+rZtN12qg6jt8q3MO+wDvX4QTEael1jmkn/g//D9/HvlBOyrfWIYGf1uw+YGyJSv1IZTUgRqUKVdk1ROp5Ng4FKdcirjX9oHQBx7Ikd1vTc9znzL+NtjP/743jF5gcfFvt0eEpvqIJvTWS3HNXwIs38nZNwKjlt4u1pYpTtrpRxMk7zSJGUlS6rTFd3uv1UhoZPbuS5NuvOB9Ph32wkfV8ZxRF31jHu1Tyln8Jf/cKAQtpRjnxt/tXdimibrsdiZAtILPzxK6oQdOwzPiqZpWlUWqEhAMxEaBYgNumPg5zWYPjs2JfbJtlaaMtrlPB6zRDEU/9v7AGKvIc33R55GUONmx/y3TphMbYR10XLJj0W9WC8oc+xzgsOZ/6/uh3Nq8RBLiTmL9t94kQ5U38+/V+22r3WOm1LYf49jIY/sc1fUrbwoNWTsNNFEhuCCtviX9SCJ08XP/n2V7lTHmdvl/I/ZNzvajVueR0CGTAOZnMA0TbvSPgEcgJ9cz6SBRUool9Ct5oYQzDLnf2zSgVtSPpdFuJIYkb2i+uRFlwtjx2zrGcrQ0ocIJZ6XeUMhX/Nyz/lfEoxnDOJ08ajcK0NXTJFAZgfgPkCMAWXKF0IzTdPKCdB/bzP/nApgCr23WPUj5EplXJkiAd2iWKhzi1zbzJm++YFIUedltZtcl+5cM/9HxM+x2aczKfrqnqLiTkAisMvdytb3DYy2YM9E5QMWZTLQjfXTtuR6+HUVadekbhezUhaXhbGQ+M/9TOy2bVF3ro7aUauODNfj/ythb6sv5fdVtzgMHgU1wbf0+ylAzInI8eDz6hRi94srwTiOWuP/q/uR7Hm1tF3KKbljPyz7Nx2nTI/5iHy8wxfBYok659+mJqMCZEoBhWLzlZHnBjd3AtLBeXJ4HK+t9AHguvYkfHg6WoyJxvg/C75z9zNlRmH9Gwf3G9jL9/Nv7asM8Sl9zL0I9lgPQQ83R+u+87woNWg8Rxrq+Fz7tuafT95nOibV+LvM2SXi7vJQ5dd2D6jnnxziA/yrGbxctc4556Dcsdc5Ac1xwvgIfQrF/nUPVpGNf8rnEXwFJ1FqeambBC8DDZ9DjMWqSmXS1eDbj9H1r+QEXJ4oFRb/Fy3rtik9Di3cEeqZf8XZM0b0UfYB4Abgb59nrcvWPaUn/2RVRXQPmy9IDw0DuJaGckeQqm24jjxmYxwf+7K+vQwfi8VeuJ2rUzYZerbo4pL01F1LIHovUiCAvBDmtwiWMy9ZF3wfTTSlck3aJqzxn3ABmHIxgfFXqQLwzZ1tuTmXl+EDwVsRqeEN+cxg13tV4/9oktvQIQO5qRQz7jDk8X5VHoNkHuJ1ZoE7/spoeKsxr5LOAakUVK70T5VHkTx26aA34D75KF4ieSniMX0BnVmVKk5+gJ55lfv8qypVCjOe1bhWeQrJ8PjHKlWqVKlSpUoVjfwHayNAk4W2lYEAAAAASUVORK5CYII=", pg = "" + new URL("../assets/x11-sprite-monster.CQ0rjkuc.png", import.meta.url).href, mg = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJAAAAAwCAYAAAD+WvNWAAAE20lEQVR42u1c7ZKrIAwNTt9LeDL1ydQn4/4xTjY3+NEaSHbLTGcr1e054eQDpAJ827dpt77v8zAMeRiGvHVl7Me/+JKuxfNbtHme7353pnwOOP24RtP273x2di49puN4F9+LGzulFKQTY4wwjiP0fZ9jjBBjzOM47p+v6xo2Q+a+73/0UxHhMen/0bb/81gr8MkAEAjfHTPyQBwoIo4LsW/9QUtA+L3DMORlWbhNRUHEGGGaph/n0GvWdQ10HD6xfSh57bIsME3T/vkwDDnGCMuyQIxxHxwEhX0AAEgUz6ef4/GZwTQi0TiOovE3g8MwDLAsC6zrCn3f/zcQxOgAAHyAdntKgrsbdej19HvGcQR0XG7zcRz3MaHnvSvajwREjylgBIpCQkFQYdGIRY+PxIOD9rSA0JjU+PSYi17iciZ6DSfA6Ij4ERPFjFyobT8UDtyNpl0hvENKKSBwFAASWJZlFxIVCBobX1IaRKCcpIZ45nn+LxJw3Gh0jvmKaDaDn/Z9knolwXDHpoJHQUl25320H3HfrYPCUfri3suB88h0pV2IRI+nMOTEIww1PMd0lHKPvPwp/LQepSkUswOPPKX3d6L/Ozw6SfkkUoQrnlBSOY8667rCNE37e8n478wEztJwSilIKZdHHu69JVFJTvX0jAzTF7UHFQ+3+VHUKYmHjEFAwWCB/VENhJGHe4DkhVIdwQfrJLyrzWBoHUELYCyWpRRAa42zwp/UbaqpuFTPHY3HEX4+DmwG+vksrLSGgCGUguTGx4E5CPEShqwppNIMR5osUFGd1UIFLirrQBQzFQsvpGndWgP72UW5VCfxviOwFyJRFfGU1oKucrHAA/GmlC5j18TdPRGhjmogPiU21MKdVWorPLCsuCMeTdzhU08orZuUZgSGItBtLi1SmHXM4UkiV0KoVHi2FpBXHhYwv7RJ8vUIjEhIZPubLYjoKgeh0MVBMcFDwivYvG0Ke6ewJjcDSySCpShknYMFvF3NAcIIhOsOfPUTGm77uDtZELD/SbyPCSilFPjWCX6/hd+ZtzYQpa0sZ8sUrSKoBbxqWyeuTjFrr07/Nuyt8Xa1PYOT7PvedDqQagqK3VIN1wJv15JsjLF4Y9V6XWEB99WFUE28oSbBs/029O6w1TUhi7hb4u1aejElZEU8vw23Nt5qAiqtT1hv3nDXxqsqIFpMH214slZEe8PdEm+zCFTIyeY92gvukohcFdFSkcc3OwlL7GZqCY+4b2D2UQMhoZIns7BqTjyecEuY6funxVNFQJifjzZ5W0wFXnFTzDXwvloS9DQb84ab71XXSrWvlgStbSr7ALvZwl8bq7qAeF4WPDd4EIx17K3s3Gwl+uli7ou9Ddauhld4bEfYrS18XsCqNg5VaiC6pcCL9/LfXVnG3xJrp+0VdBeip20bnvGznaDZpYCk2YDH2ZYn/C3wdjVIeRSPNDBeNtLXxKsiIJqP6eNdvDXEbp0D2rsF3k7bC7w26RcmViNQ6Rcx2jMwtVlYSimwp4q6TF/eZo8t8KqmMDJzcScebxzmecbHL1d9iohqET1Nk9vCmXFwlXJrYlZdSHzyR/wtBoSuBXngQZ8dtKWzrPW4vSoC+rb24gfy1H13KcxzI14M2l6sVb+5H4Avhy+Hv+0FXx6n7R/TxFVLNfJEQgAAAABJRU5ErkJggg==", gg = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAASAAAAAwCAYAAACxIqevAAAIBklEQVR42u1dWXbsKgzEd33Zx10GyTKyj7c/7kfifhhrBAnobukcn87goexGRUkInFJYWFhYWFhYWFhYWJiJlZRKSanEkwgLexKHFe+bUzm3+vfAPw9//dn+LLUjmn2Ye8NGGubx1df+Sk7lPPY8d/v76DVQx8w/56wxeD43y2uUlMox0ednPKOwlY5dUimlv9ccPV7TO156/VRtgl6zJoBLj8uEOL2K4oIv0dfT4P/OH1MUTo+SsTpf2BuSUC/xeJBPt7MLyaIlsBGiofBo9tHi5/4GkZ8H+fTgDwtDcwmi3qzY9o4m+IUkVPIvcTaKCFVahvg59SJx/IcyrBQRid8wiT1LfYV6evG8ySgJzVI9avwCEjr3o8jHijyp43ucGToGusa5X0tWns/f0tr7DAJ6M8IiHbjYhyweSojdJ+8VMtROZ600RsKxnZRSENGbhGJonqHsM9xLqjhEBZVC39/OivWmCgjls0vopMUfNqORTUzc1oli6TXPHEnbSFaQTzd+IBSzUG7aY0fwW4Zp4fRhtwY5m+TE+Z1TIZQqJyR03np/aOvFL8lPtaNZZvgzvPV0Mhr8EgLBckKP+y2pnEnq7/xRtKOF2/lPhGA2pOBJQK1SuVXLFpkjtQ5M1c7cHBdzsqIb5SE3IX5pY4bw30aWCl+xiw2H7xIacfkgMHR9R8d/NpaWOATmiNOGqvM9LMFwQ0TGqobB8Ex0nZqESl/tTPszVNSoLU1owyfu3rT1R+RzSfrRLquk9Cj+MEuFk2W9/40EZuaFIBIqBDml/z/b43vCk9GGitW3oESa4BqZ27mM7oEtQBSGWL25HFUie5Gy2ZqMsPzBDhW3ovAKIRcoBFt5bxwRPX5u8yAJDuUsGhVGFD2KU/sMrPBjUz56jC1cNCbLFcSwFRlx5PNMRIQpHOoep4+QIUnjG0kieSTvBkTN8r5gYJ7dlBCXmOOF4afajYWNVl6Lw6vy5OEV1JAwlbDN/CMBibSJTY6IZmLnlBCoioQVxFzuaTSHJcmhYfVAZJFiwkeu2NCQycO0BN5LkJb4tSHYSrXifm1WIeS9wrHbyBBDQFxINjUHlK6kghbtlXs4Rqo9QcJ6tNFxlcyaMI4kuQTnmTQq6Ny/ViJQoppSKuf/6s/e0bOVs9bb+3iavM+uOSGUSPKdVERqaeH8Ku75SsJiqv7H8juT1jFRf2dJtxphu5C143fUzt/qIo8CEN4k/M8dgj0hAXHhI7sBimJ1zgpqrC3mS16IqCmyTlBrcg8WyWCwhsrgfi7kIMQPqQdONZ2bNf5ZhhZZeuDXJGh3HBXrJqHiN5zNKoKC/50Lf6XFjEvwG4QZVslZiii0+FtVo/0/2F6T30JyI/gt8mGuCmiVYnBRc3mN8rn0KlzolZERs4zX2HgT/e2ZaxOqaSxP1XufKCEl//COUlkRhj0ZAVGJ2ZFtShI6X5PkoMzVhpNONUHUwutStSNdXsRL1VELx0uGysmixJJKN4mmOQvLafFr7bB0atEFjzkLeku+lOMrHSfu4/j5+fxUPcTjd0H03+Nd1c8ngwW4p8sOn81new+Di7pDjnEuhA7hh87fLjSPfXf1c7HCD91Djb9uv6dz/v3679A6NXVMfQ/g8/nFxy0w77UIPYd/qaLgRmG2UUBM4eFtS8xIkrMaassDWCVKfR/Zr6qby/tAy6pqVAwafjmrUO7c0tfraEMnMARLa3J3Zuf3wC8NvXZLQEsxk0PYE+aHUQR0wZIAAsowCVEVvqMNFzs3hl+LAyxUnISfIqfv/EF+948h+5TcVlH0yHN5YvUjorz3nDCyijvLcz4ezoydi8VHzAeDCMgVN5B4pvBrek2uhKCnV8aKEVlsBR89kswJkxCHp+NHjdFOpKko5JuFDXQ8hgRb5YPNx+J6dE3PKjmXFL8k3OTISRUiMktc3Gajj6otRiV5Lba/mrRiaQ+kd4OmZ1Bx/oovGs3rYAuMZfjeoHyQVz5Fi1+lgpT3JVFAOzjxqhKPFcrpz7sSEDaK0pKSVo6b48RGd+rRttz0Lp/N/5U90HGkw2o074b/83c7KkLJd/IEz5V+RqBuRJTgZ+NWxY0UA0Lzx3qfP7Qved40fzoQ10ZC7UgbUubXAN5hNrF0EmkbdpFLlU6siIaeqQh/ZvAn2eTWXgXErfQoydFA+7UTXaFjdkv6osWYQTavn6eCnBZyTIiAsIYyS+5TKzGy+DO91rMFAY3mMTTXl76kcFenluIPe5GkmKR+iiIbbkH2GQoIWrcZ3AfBT63DTFVMQ2s5e6kAyXeibYce+Gf6RhDTiygfqiGPvo7Zew4Y9yYMboIlN19MSkCjyq13lULJcSteMb0qjxT2RgQkfqle8ZldfXkVT9G/Dueh/hSz3C+jggPv0moX9Jc6OYSfIyYP/N3fWxBRmAUxaF8ouEL9iELP1B/CWKmHZ8QfqYywtyE7LnwZ6Y3FdUIOC9tLr00t1TGCf0V9UiiisCAggjyoXNFuzjeCfwfy8bY/4XZhXnL8LPY8P61kOrTEhGUIwBUaShQbRRwa/D3LaayaxhFzysKGYnSvBmShgERvXbVWcAmvMWrDL2iW+yj+Wepn5G0dEboFkbwkfpXjepYRpOb980n2eh/p8L12lcWwsLBO9TJKPtjL+zzxX4bUhTkZbOi+HV5f0aFo8Ie6CQuVJiAIa8eoc0AQaVgrq1mOPYM0gpjCwhY61G4OuDshxChYWJiheSwCHxYWFhbmYP8A30eM9u9EhssAAAAASUVORK5CYII=", vg = {
    "x11-sprite-plane.png": ug,
    "x11-sprite-chopper.png": dg,
    "x11-sprite-train.png": fg,
    "x11-sprite-ship.png": hg,
    "x11-sprite-monster.png": pg,
    "x11-sprite-tornado.png": mg,
    "x11-sprite-explode.png": gg
  }, lu = [
    cm,
    ym,
    Am,
    Nm,
    Ym,
    eg,
    cg
  ];
  function yg(n) {
    const e = n.sheet ? vg[n.sheet] ?? n.sheet : "";
    return {
      ...n,
      sheetUrl: e
    };
  }
  const wg = lu.map(yg), bg = Object.fromEntries(lu.filter((n) => n.engineType != null).map((n) => [
    n.engineType,
    n.id
  ]));
  function cu(n, e) {
    return n !== "classic" ? null : wg.find((t) => t.id === e) ?? null;
  }
  function Sg(n, e) {
    const t = bg[e];
    return t ? cu(n, t) : null;
  }
  function _g() {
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
  function kg(n) {
    return n.zoom * n.tileWidth;
  }
  function xg(n) {
    return n.zoom * n.tileHeight;
  }
  function Tg(n, e) {
    return n.frames.find((t) => t.index === e) ?? n.frames[0];
  }
  function Oo(n, e) {
    const t = Tg(n, e);
    return {
      ...n.defaultMeasurements,
      ...t == null ? void 0 : t.measurements
    };
  }
  function Ks(n, e) {
    return e === Va ? _g() : cu(n, e);
  }
  function Eg(n, e) {
    var _a2, _b2;
    const t = Ks(e.packId, e.manifestId);
    if (!t) return null;
    const r = kg(n), i = xg(n), o = e.xHot ?? ((_a2 = Oo(t, e.frame).hotspot) == null ? void 0 : _a2.x) ?? 0, c = e.yHot ?? ((_b2 = Oo(t, e.frame).hotspot) == null ? void 0 : _b2.y) ?? 0, d = e.scale ?? 1, h = t.frameWidth * r * d, f = t.frameHeight * i * d, [w, b] = n.worldPixelToScreen([
      e.worldX,
      e.worldY
    ]), y = {
      x: w - o * r * d,
      y: b - c * i * d,
      w: h,
      h: f
    }, x = Oo(t, e.frame), k = Object.entries(x).map(([g, _]) => ({
      id: g,
      x: y.x + _.x * r * d,
      y: y.y + _.y * i * d
    }));
    return {
      bounds: y,
      attachments: k
    };
  }
  function Ag(n, e) {
    const t = /^#([0-9a-f]{6})$/i.exec(n ?? "#ffffff"), r = t ? parseInt(t[1], 16) : 16777215;
    return [
      (r >> 16 & 255) / 255,
      (r >> 8 & 255) / 255,
      (r & 255) / 255,
      e
    ];
  }
  function Pg(n, e) {
    var _a2, _b2;
    const t = e.devicePixelsPerTile() / e.tileWidth, r = [];
    for (const i of n) {
      const o = Ks(i.packId, i.manifestId);
      if (!o) continue;
      const c = o.frames.find((M) => M.index === i.frame) ?? o.frames[0], d = {
        ...o.defaultMeasurements,
        ...c == null ? void 0 : c.measurements
      }, h = i.xHot ?? ((_a2 = d.hotspot) == null ? void 0 : _a2.x) ?? 0, f = i.yHot ?? ((_b2 = d.hotspot) == null ? void 0 : _b2.y) ?? 0, w = t * (i.scale ?? 1), [b, y] = e.worldPixelToDevice(i.worldX, i.worldY), x = b - h * w, k = y - f * w, g = o.frameWidth * w, _ = o.frameHeight * w;
      if (i.manifestId === Va) {
        r.push({
          x: Math.round(x + g / 4),
          y: Math.round(k + _ / 4),
          w: Math.round(g / 2),
          h: Math.round(_ / 2),
          color: Ag(i.tint, i.opacity ?? 0.7)
        });
        continue;
      }
      !o.sheetUrl || !c || r.push({
        sheetUrl: o.sheetUrl,
        x: Math.round(x),
        y: Math.round(k),
        w: Math.round(g),
        h: Math.round(_),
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
  const Mg = (n) => n.flag === true || n.type === "boolean";
  function Rg(n, e = []) {
    const t = (r) => {
      const i = r.oneOf ? r.oneOf.join("|") : r.name.toUpperCase(), o = Mg(r) ? r.type === "boolean" ? `--${r.name}` : `--${r.name} ${i}` : i;
      return r.optional ? `[${o}]` : o;
    };
    return [
      n,
      ...e.map(t)
    ].join(" ");
  }
  function Cg(n) {
    const e = n.startsWith("$") ? /^\$[0-9a-f]+$/i.test(n) ? parseInt(n.slice(1), 16) : NaN : n.trim() === "" ? NaN : Number(n);
    if (!Number.isFinite(e)) throw new Error(`${n} is not a number`);
    return e;
  }
  function Ig(n, e, t = {}) {
    const r = {};
    for (const i of Object.keys(t)) if (!e.some((o) => o.name === i)) throw new Error(`${n} has no ${i}`);
    for (const i of e) {
      const o = t[i.name];
      if (o == null) {
        if (!i.optional) throw new Error(`${i.name} is missing: ${Rg(n, e)}`);
        continue;
      }
      if (i.type === "boolean") {
        if (typeof o != "boolean") throw new Error(`${i.name} is true or false`);
        r[i.name] = o;
      } else if (i.type === "number" || i.type === "integer") {
        const c = typeof o == "number" ? o : Cg(String(o));
        if (i.type === "integer" && !Number.isInteger(c)) throw new Error(`${i.name} is a whole number`);
        r[i.name] = c;
      } else r[i.name] = String(o);
      if (i.oneOf && !i.oneOf.includes(String(o))) throw new Error(`${i.name} is one of ${i.oneOf.join(", ")}`);
    }
    return r;
  }
  function Lo(n, e) {
    return `commands.${n}.${e}`;
  }
  class Fg {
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
      const t = Og(e);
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
        i = Ig(e, r.args, t.args ?? {});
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
      const r = this.shortcuts.get(pa(e));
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
        id: Lg(e),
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
      for (const r of t) this.shortcuts.set(pa(r), e.id);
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
  function pa(n) {
    return n === " " ? "space" : n === "+" ? "plus" : n.split("+").map((e) => e.trim()).filter(Boolean).map((e) => {
      const t = e.toLowerCase();
      return t === "cmd" || t === "command" ? "meta" : t === "ctrl" ? "control" : t === "esc" ? "escape" : t === "space" ? "space" : t === "plus" ? "plus" : e.length === 1 ? e : t;
    }).sort((e, t) => ql(e) - ql(t) || e.localeCompare(t)).join("+");
  }
  function Og(n) {
    return {
      ...n,
      labelKey: n.labelKey ?? Lo(n.id, "label"),
      descriptionKey: n.descriptionKey ?? (n.description ? Lo(n.id, "description") : void 0),
      groupKey: n.groupKey ?? (n.group ? Lo(n.id, "group") : void 0)
    };
  }
  function jl(n) {
    const e = [];
    return n.altKey && e.push("alt"), n.ctrlKey && e.push("control"), n.metaKey && e.push("meta"), n.shiftKey && e.push("shift"), n.key === " " ? e.push("space") : n.key === "+" ? e.push("plus") : e.push(n.key.length === 1 ? n.key : n.key.toLowerCase()), pa(e.join("+"));
  }
  function ql(n) {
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
  function Lg(n) {
    const e = Math.random().toString(36).slice(2, 8);
    return `${n}:${Date.now().toString(36)}:${e}`;
  }
  function Ng(n, e, t = {}) {
    return {
      stream: n,
      timebase: e,
      devices: t,
      events: []
    };
  }
  const Dg = /* @__PURE__ */ new Map();
  function Js(n) {
    return Dg.set(n.name, n), n;
  }
  Js({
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
  Js({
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
  Js({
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
  const uu = "command";
  Js({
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
  function Ug(n, e) {
    return n.subscribe(({ command: t, context: r, result: i }) => {
      r.source === "replay" || (i == null ? void 0 : i.handled) === false || e(uu, "do", t.id, JSON.stringify(r.args ?? {}), String(r.source ?? ""), String(r.actor ?? ""));
    });
  }
  class Bg {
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
      return (_a2 = this.stop) == null ? void 0 : _a2.call(this), this.stop = Ug(e, (t, r, ...i) => {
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
      const t = Ng(e, this.timebase, {
        [uu]: {
          dialect: "command"
        }
      });
      return t.events = [
        ...this.events
      ], t;
    }
  }
  const At = new Fg();
  let du = () => 0;
  function $g(n) {
    du = n;
  }
  const Wg = new Bg(() => du(), 1).attach(At), Os = [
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
  ], fu = Object.fromEntries(Os.map((n) => [
    n.id,
    n
  ])), zg = 1023, Hg = 816, Vg = 5, Yg = 6, Gl = (n, e) => {
    try {
      return (n.getActiveSprites() ?? []).some((t) => t.type === e && t.frame !== 0);
    } catch {
      return false;
    }
  }, Xl = (n) => {
    if (!n) return 0;
    let e = 0;
    for (let t = 0; t < n.length; t++) e = e * 31 + n[t] | 0;
    return e;
  };
  function Kl(n, e, t, r) {
    if (!n) return t(), {
      ok: true
    };
    const i = Xl(n);
    for (let o = 0; o < e; o++) if (t(), Xl(n) !== i) return {
      ok: true
    };
    return {
      ok: false,
      why: r
    };
  }
  const us = {
    ok: true
  }, hu = [
    {
      id: "monster",
      label: "Monster",
      make: (n) => Gl(n, Vg) ? {
        ok: false,
        busy: true,
        why: "The monster is still about"
      } : (n.makeMonster(), us)
    },
    {
      id: "fire",
      label: "Fire",
      make: (n, e) => Kl(e, 40, () => n.makeFire(), "Nothing here will burn")
    },
    {
      id: "flood",
      label: "Flood",
      make: (n, e) => Kl(e, 20, () => n.makeFlood(), "There is no shore to flood")
    },
    {
      id: "meltdown",
      label: "Meltdown",
      make: (n, e) => e && !e.some((t) => (t & zg) === Hg) ? {
        ok: false,
        why: "There is no nuclear power plant to melt down"
      } : (n.makeMeltdown(), us)
    },
    {
      id: "tornado",
      label: "Tornado",
      make: (n) => Gl(n, Yg) ? {
        ok: false,
        busy: true,
        why: "The tornado is still about"
      } : (n.makeTornado(), us)
    },
    {
      id: "earthquake",
      label: "Earthquake",
      make: (n) => (n.makeEarthquake(), us)
    }
  ], ma = [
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
  function fr(n, e = false) {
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
  function jg(n, e, t) {
    if (typeof n.panToKeepWorldAtScreen == "function") {
      n.panToKeepWorldAtScreen(e, t);
      return;
    }
    n.viewport.panToKeepWorldAtScreen(e, t);
  }
  let No = false;
  function qg() {
    if (!No) {
      if (At.get("sim.toggle-pause")) {
        No = true;
        return;
      }
      At.registerAll(Gg()), No = true;
    }
  }
  function Gg() {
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
            oneOf: Wa.filter((n) => !n.disabled).map((n) => n.id)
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
        enabled: Tr,
        run: (n) => {
          const e = n.simulator.micropolis, t = n.simulator.micropolisengine, r = n.args, i = e.getTile(r.x, r.y) & 1023, o = t.WORLD_W, c = t.WORLD_H, d = Dp(r.tool, r.x, r.y, (b, y) => b < 0 || y < 0 || b >= o || y >= c ? null : e.getTile(b, y) & 1023), h = e.doTool(Lp(t, r.tool), r.x, r.y);
          n.simulator.render();
          const f = $p(t, h, r.tool, i, d);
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
        enabled: Do,
        preview: ({ simulator: n }) => ({
          label: (n == null ? void 0 : n.paused) ? "Resume simulation" : "Pause simulation"
        }),
        run: ({ simulator: n }) => {
          n && n.setPaused(!n.paused);
        }
      },
      ...Rr.map((n) => ({
        id: `sim.speed.${n.id}`,
        label: n.label,
        description: `Run the city at ${n.label}: about ${Math.round(Bc(n))} steps a second`,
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
        enabled: Do,
        run: ({ simulator: e }) => {
          e && (e.setSpeed(n), e.setPaused(false));
        }
      })),
      ...hu.map((n) => ({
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
        enabled: Tr,
        run: ({ simulator: e }) => {
          if (!(e == null ? void 0 : e.micropolis)) return;
          e.syncMapViews();
          const t = n.make(e.micropolis, e.mapData);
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
            oneOf: Os.map((n) => n.id)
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
        enabled: Tr,
        run: (n) => {
          var _a2;
          const e = (_a2 = n.simulator) == null ? void 0 : _a2.micropolis, t = n.args, r = fu[t.option];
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
            oneOf: ma.map((n) => n.label.toLowerCase())
          }
        ],
        policy: {
          risk: "reversible",
          allowLLM: true
        },
        enabled: Tr,
        run: (n) => {
          var _a2;
          const e = (_a2 = n.simulator) == null ? void 0 : _a2.micropolis, t = n.args, r = ma.find((i) => i.label.toLowerCase() === t.level);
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
        enabled: Tr,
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
        enabled: Fn,
        run: ({ simulator: n }) => {
          n && n.setTileSet((n.tileSet + 1) % Hn.length);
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
        enabled: Fn,
        run: ({ simulator: n }) => {
          n && n.setTileSet((n.tileSet + Hn.length - 1) % Hn.length);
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
            oneOf: Hn.map((n) => n.id)
          }
        ],
        policy: {
          risk: "safe",
          allowLLM: true
        },
        enabled: Do,
        run: (n) => {
          const e = Hn.findIndex((t) => t.id === n.args.set);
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
        enabled: Fn,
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
        enabled: Fn,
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
        enabled: Fn,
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
        enabled: Fn,
        run: (n) => ds(n, -1, 0)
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
        enabled: Fn,
        run: (n) => ds(n, 1, 0)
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
        enabled: Fn,
        run: (n) => ds(n, 0, -1)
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
        enabled: Fn,
        run: (n) => ds(n, 0, 1)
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
        enabled: Fn,
        run: (n) => Ql(n, Jl(n, 1.025))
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
        enabled: Fn,
        run: (n) => Ql(n, Jl(n, 0.975))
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
        enabled: Tr,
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
        enabled: Tr,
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
  function Do(n) {
    return !!n.simulator;
  }
  function Tr(n) {
    var _a2;
    return !!((_a2 = n.simulator) == null ? void 0 : _a2.micropolis);
  }
  function Fn(n) {
    return !!n.simulator && !!n.tileRenderer;
  }
  function ds(n, e, t) {
    var _a2;
    const { simulator: r, tileRenderer: i } = n;
    if (!r || !i) return;
    fr(i, false);
    const o = ei(i);
    if (o <= 0) return;
    const c = 48 * Number(((_a2 = n.args) == null ? void 0 : _a2.scale) ?? 1);
    i.panBy(e * c / o, t * c / o), r.render();
  }
  function Jl(n, e) {
    var _a2;
    const t = Number((_a2 = n.args) == null ? void 0 : _a2.factor);
    return Number.isFinite(t) && t > 0.5 && t < 2 ? t : e;
  }
  function Ql(n, e) {
    const { simulator: t, tileRenderer: r } = n;
    !t || !r || (r.zoomBy(e), t.render());
  }
  let fs = K("road"), Jr = K(null), Uo = K(null), Bo = K(0), Ti = K(0);
  const vt = {
    get activeToolId() {
      return l(fs);
    },
    get toolRevision() {
      return l(Bo);
    },
    setActiveTool(n) {
      var _a2;
      ((_a2 = zi[n]) == null ? void 0 : _a2.disabled) || l(fs) !== n && (l(fs) === "query" && j.clearZoneStatus(), D(fs, n, true), D(Uo, null), D(Bo, l(Bo) + 1), Kp(n));
    },
    get hoverTile() {
      return l(Jr);
    },
    get hoverRevision() {
      return l(Ti);
    },
    setHoverTile(n) {
      var _a2, _b2;
      if (n === null) {
        l(Jr) !== null && (D(Jr, null), D(Ti, l(Ti) + 1));
        return;
      }
      const e = Math.floor(n[0]), t = Math.floor(n[1]);
      ((_a2 = l(Jr)) == null ? void 0 : _a2[0]) === e && ((_b2 = l(Jr)) == null ? void 0 : _b2[1]) === t || (D(Jr, [
        e,
        t
      ], true), D(Ti, l(Ti) + 1));
    },
    get lastToolFeedback() {
      return l(Uo);
    },
    setLastToolFeedback(n) {
      D(Uo, n, true);
    }
  }, pu = "" + new URL("../assets/all.BfktESpU.png", import.meta.url).href, Ls = 3, Xg = 9, mu = (n) => Math.max(0.4, Math.min(1.5, n / 600));
  function gu(n, e, t = 0) {
    if (n < 0 || n >= Ls) return null;
    const r = Xg * e * Math.sin(Math.PI * n / Ls), i = 1 + 0.25 * Math.sin(t * 2.399), o = t * 1.618, c = 0.6 * Math.sin(2 * Math.PI * 13 * i * n + o) + 0.4 * Math.sin(2 * Math.PI * 21 * n + 1.3 + 2 * o), d = 0.6 * Math.sin(2 * Math.PI * 11 * i * n + 0.7 + 3 * o) + 0.4 * Math.sin(2 * Math.PI * 17 * n + 2.1 + o);
    return [
      r * c,
      r * d
    ];
  }
  function Ya(n, e, t = performance.now(), r = 0) {
    const i = mu(e);
    let o = 0;
    const c = () => {
      const d = gu((performance.now() - t) / 1e3, i, r);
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
  function Kg(n, e, t) {
    const r = [
      ...n.querySelectorAll("[data-shake]")
    ].map((i, o) => Ya(i, e, t, o + 1));
    return () => r.forEach((i) => i());
  }
  var Jg = J('<canvas class="tileview-canvas svelte-1ogsnyu" tabindex="0"></canvas>');
  function Qg(n, e) {
    nt(e, true);
    const t = {
      ...qs
    }, r = [
      pu
    ], i = 16, o = 16;
    let c = null, d = null, h = null, f = null, w = false, b = false, y = K(false), x = K(null), k = null, g = false, _ = false, M = K(false), P = true, B = 0, E = null, A = false, O = null;
    function W(I, re) {
      if (!A || !O) return [
        I,
        re
      ];
      const Re = I - O[0], He = re - O[1];
      return Math.abs(Re) >= Math.abs(He) ? [
        I,
        O[1]
      ] : [
        O[0],
        re
      ];
    }
    function $(I) {
      if (!A || !fe) return I;
      const re = I[0] - fe[0], Re = I[1] - fe[1];
      return Math.abs(re) >= Math.abs(Re) ? [
        I[0],
        fe[1]
      ] : [
        fe[0],
        I[1]
      ];
    }
    let Q = K(false), te = [
      0,
      0
    ], ge = [
      0,
      0
    ], fe = [
      0,
      0
    ], ce = false, Pe = false, Se = false, Ue = false, Oe = false, Z = false, se = 0.05, ve = null, Y = 1e3 / 60, _e = [], G = null, we = 0;
    const z = {};
    let le = 4, me = 100, de = null, Xe = null, qe = "";
    function it(I) {
      if (!c) return [
        0,
        0
      ];
      const re = c.getBoundingClientRect();
      return [
        I.clientX - re.left,
        I.clientY - re.top
      ];
    }
    function Be(I) {
      !f || !l(y) || !k || (fr(f, false), te = it(I), A = I.ctrlKey, I.shiftKey !== l(Q) && D(Q, I.shiftKey, true), jg(f, k, $(te)), Wt(), Qe(), Ie());
    }
    let q = 0, ne = 0;
    function ye() {
      if (!c) return {
        vx: 0,
        vy: 0
      };
      const I = c.getBoundingClientRect();
      return Tp(te[0], te[1], I.width, I.height);
    }
    function Ie() {
      if (q || !(g || l(y)) || !f) return;
      const I = ye();
      !I.vx && !I.vy || (ne = performance.now(), q = requestAnimationFrame(Je));
    }
    function Je(I) {
      if (q = 0, !(g || l(y)) || !f) return;
      const re = ye();
      if (A && l(y) && fe && (Math.abs(te[0] - fe[0]) >= Math.abs(te[1] - fe[1]) ? re.vy = 0 : re.vx = 0), !re.vx && !re.vy) return;
      const Re = Math.min(0.05, Math.max(0, (I - ne) / 1e3));
      ne = I, fr(f, false);
      const He = ei(f);
      if (He > 0) {
        const ot = l(y) ? -1 : 1;
        f.panBy(ot * re.vx * Re / He, ot * re.vy * Re / He), l(y) ? k = f.viewport.screenToWorldTile(te) : (ge = f.viewport.screenToWorldTile(te), vt.setHoverTile(ge), Fe(ge[0], ge[1])), Wt(), Qe();
      }
      q = requestAnimationFrame(Je);
    }
    function Ye(I) {
      l(y) && (I && l(x) !== null && I.button !== l(x) || (D(y, false), D(x, null), k = null, window.removeEventListener("mousemove", Be), window.removeEventListener("mouseup", Ye), Qe()));
    }
    function he() {
      window.addEventListener("mousemove", Be), window.addEventListener("mouseup", Ye);
    }
    function Pt() {
      return {
        source: "keyboard",
        simulator: de,
        tileRenderer: f,
        tileLayersLength: r.length,
        heatFlowRangeLow: le,
        heatFlowRangeHigh: me,
        args: {}
      };
    }
    function Mt() {
      return ce || Pe || Se || Ue;
    }
    function dn(I) {
      const re = {};
      return ce && z.left != null && (re.left = I - z.left), Pe && z.right != null && (re.right = I - z.right), Se && z.up != null && (re.up = I - z.up), Ue && z.down != null && (re.down = I - z.down), re;
    }
    function Yt(I, re = performance.now()) {
      if (!f || !de || I <= 0) return false;
      const Re = dn(re);
      if (Object.keys(Re).length === 0) return false;
      fr(f, false);
      const He = ei(f);
      if (He <= 0) return false;
      const { screenDx: ot, screenDy: Ae } = _p(Re, I, t);
      return ot === 0 && Ae === 0 ? false : (f.panBy(ot / He, Ae / He), Wt(), Qe(), true);
    }
    function rn(I) {
      if (!Mt() || !f || !de) {
        G = null, we = 0;
        return;
      }
      G = requestAnimationFrame(rn);
      const re = we;
      we = I, !(re <= 0) && Yt(Math.min((I - re) / 1e3, 0.05), I);
    }
    function Bn() {
      typeof window > "u" || G === null && (we = 0, G = requestAnimationFrame(rn));
    }
    function rr() {
      G !== null && typeof window < "u" && (cancelAnimationFrame(G), G = null), we = 0;
    }
    function wn(I) {
      Pn();
      const re = performance.now();
      z[I] = re, Yt(1 / 60, re), Bn();
    }
    function Xt(I) {
      delete z[I], Mt() || rr();
    }
    function $t(I) {
      _e.indexOf(I) < 0 && _e.push(I), ve === null && (ve = setInterval(jn, Y));
    }
    function fn(I) {
      I === null ? _e = [] : _e.indexOf(I) >= 0 && _e.splice(_e.indexOf(I), 1), _e.length === 0 && ve !== null && (clearInterval(ve), ve = null);
    }
    function jn() {
      if (!f || !de) return;
      const I = Pt();
      Oe && At.dispatch("view.zoom-in", I), Z && At.dispatch("view.zoom-out", I);
    }
    function Wt() {
      const I = f == null ? void 0 : f.viewport;
      if (!I) return;
      const re = `${I.panX},${I.panY},${I.zoom},${I.screenWidth},${I.screenHeight},${I.screenZoomFactor}`;
      if (re === qe) return;
      qe = re;
      const Re = f ? ei(f) : 0;
      Re > 0 && j.setMapView(I.panX, I.panY, I.screenWidth / Re, I.screenHeight / Re), j.bumpMapCameraRevision();
    }
    qg(), xt(() => {
      j.mapRevision, b && f && Qe();
    });
    async function hn(I) {
      console.log("TileView.svelte: initialize:", "micropolisSimulator:", I), de = I;
      const re = I;
      if ($g(() => re.ticks), !de || !c) return;
      if (w && f) {
        console.log("TileView.svelte: initialize skipped (already initialized)"), V();
        return;
      }
      if (c == null) {
        console.log("TileView.svelte: initialize: canvasGL is null!");
        return;
      }
      const Re = new URLSearchParams(location.search).get("renderer"), He = Re ? [
        Re,
        "canvas"
      ] : [
        "webgpu",
        "canvas"
      ], ot = new URLSearchParams(location.search), Ae = (Ee, $e) => {
        if (!ot.has(Ee)) return $e;
        const gt = ot.get(Ee);
        return gt !== "0" && gt !== "off" && gt !== "false";
      }, Kt = Ae("pointer", true), Ve = Ae("ghost", false);
      P = Ae("ants", true);
      const Ct = Gc(c, {
        prefer: He
      });
      if (Ct == null) {
        console.log("TileView.svelte: initialize: no supported renderer backend!");
        return;
      }
      h = Ct.backend, d = Ct.webglContext, console.log(`TileView.svelte: using ${h} tile renderer`);
      const et = de.micropolisengine;
      if (!et) return;
      const qt = Ct.renderer;
      if (await qt.initialize(c, Ct.context, de.mapData, de.mopData, et.WORLD_W, et.WORLD_H, i, o, r), f = qt, qt.zoomMin = 1 / 64, D(M, Kt && qt instanceof dr, true), At.setDefaultContext({
        simulator: de,
        tileRenderer: qt
      }), qt instanceof dr && (qt.onNeedsRender = () => Qe(), Ve)) {
        const Ee = Math.floor(et.WORLD_W / 2), $e = Math.floor(et.WORLD_H / 2);
        Wn = [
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
      if (b = true, f.panTo(et.WORLD_W * 0.5, et.WORLD_H * 0.5), f.zoomTo(1), f.tileLayer = 0, de.setTileSet(Lh()), j.registerEarthquake((Ee) => bn(Ee)), j.registerMapPan((Ee, $e, gt) => {
        gt ? gn(Ee, $e) : (Pn(), f == null ? void 0 : f.panTo(Ee, $e), Qe());
      }), typeof window < "u" && c.addEventListener("wheel", It, {
        passive: false
      }), w = true, V(), m(), typeof document < "u") {
        const Ee = () => {
          const $e = document.hidden;
          de && de.setPaused($e), $e || requestAnimationFrame(() => {
            V(), Qe();
          });
        };
        document.addEventListener("visibilitychange", Ee);
      }
      const Le = c == null ? void 0 : c.parentElement;
      Le && typeof ResizeObserver < "u" ? (Xe = new ResizeObserver((Ee) => {
        requestAnimationFrame(V);
      }), Xe.observe(Le), console.log("TileView.svelte: ResizeObserver attached to parent."), requestAnimationFrame(V)) : (console.warn("TileView.svelte: ResizeObserver not supported or parentElement not found. Falling back to window resize."), typeof window < "u" && window.addEventListener("resize", Sr), requestAnimationFrame(V));
    }
    function Qe() {
      if (!(!b || !f || !de) && de.syncMapViews()) {
        f.mapData = de.mapData, f.mopData = de.mopData, f instanceof dr && zr(f);
        try {
          const I = $n();
          I && (f.panX += I[0], f.panY += I[1]), f.render(), I && (f.panX -= I[0], f.panY -= I[1]), Wt(), f instanceof dr && f.animating() && !B && (B = requestAnimationFrame(() => {
            B = 0, Qe();
          }));
        } catch (I) {
          console.warn("TileView.svelte: render failed:", I);
        }
      }
    }
    let pn = 0, ir = 0, An = 0;
    function bn(I = 600) {
      pn = performance.now(), ir = mu(I), An || (An = requestAnimationFrame(Ke));
    }
    function Ke() {
      An = 0, Qe(), performance.now() - pn < Ls * 1e3 && (An = requestAnimationFrame(Ke));
    }
    let mn = 0;
    function Pn() {
      mn && cancelAnimationFrame(mn), mn = 0;
    }
    function gn(I, re) {
      if (!f) return;
      Pn();
      const Re = f.panX, He = f.panY, ot = ei(f) || 1, Ae = Math.hypot(I - Re, re - He) * ot / Math.max(1, Math.min(f.viewport.screenWidth, f.viewport.screenHeight)), Kt = Math.max(350, Math.min(1400, 350 + 450 * Math.sqrt(Ae))), Ve = performance.now(), Ct = () => {
        if (!f) return;
        const et = Math.min(1, (performance.now() - Ve) / Kt), qt = et < 0.5 ? 4 * et * et * et : 1 - (-2 * et + 2) ** 3 / 2;
        f.panTo(Re + (I - Re) * qt, He + (re - He) * qt), Qe(), mn = et < 1 ? requestAnimationFrame(Ct) : 0;
      };
      mn = requestAnimationFrame(Ct);
    }
    function $n() {
      if (!pn || !f) return null;
      const I = (performance.now() - pn) / 1e3;
      if (I >= Ls) return pn = 0, null;
      const re = ei(f), Re = gu(I, ir);
      return re <= 0 || !Re ? null : [
        Re[0] / re,
        Re[1] / re
      ];
    }
    let Wn = [], sr = [];
    function wr(I, re = []) {
      Wn = I, sr = re, Qe();
    }
    function Wr() {
      return l(M);
    }
    let vn = false;
    function or(I) {
      vn = I, Qe();
    }
    function De() {
      return f instanceof dr;
    }
    function zr(I) {
      var _a2;
      const re = I.overlays;
      re.sprites = Pg(Ui(), {
        worldPixelToDevice: (Ve, Ct) => I.worldPixelToDevice(Ve, Ct),
        devicePixelsPerTile: () => I.devicePixelsPerTile(),
        tileWidth: i
      });
      const Re = Wn.map((Ve) => ({
        march: 8,
        ...Ve
      })), He = vt.hoverTile, ot = vt.activeToolId;
      if (He && !l(y)) {
        const Ve = Fs(He[0], He[1], ot), et = (((_a2 = zi[ot]) == null ? void 0 : _a2.cost) ?? 0) > j.totalFunds ? kh : {};
        re.tileCursors = [
          ...Re,
          {
            tileX: Ve.x,
            tileY: Ve.y,
            tilesW: Ve.w,
            tilesH: Ve.h,
            tool: ot,
            pressed: _,
            ..._ ? {
              throb: 1
            } : {},
            ...P ? {
              march: 8
            } : {},
            ...et
          }
        ];
      } else re.tileCursors = Re;
      const Ae = I.backingStoreScale(), Kt = sr.map((Ve) => ({
        ...Ve,
        x: Ve.x * Ae,
        y: Ve.y * Ae
      }));
      re.pointers = l(M) && He && !vn ? [
        ...Kt,
        {
          x: te[0] * Ae,
          y: te[1] * Ae,
          shape: l(y) ? "hand" : "arrow"
        }
      ] : Kt;
    }
    xt(() => {
      Ui(), Or(() => {
        f instanceof dr && Qe();
      });
    });
    function Hr() {
      return f ? {
        panX: f.panX,
        panY: f.panY,
        zoom: f.zoom
      } : null;
    }
    function br(I) {
      f && (f.zoomTo(I.zoom), f.panTo(I.panX, I.panY), Qe());
    }
    function U() {
      return f && fr(f, false), (f == null ? void 0 : f.viewport) ?? null;
    }
    function V() {
      if (!c || !f) return;
      const I = c.getBoundingClientRect(), re = I.width, Re = I.height, He = window.devicePixelRatio || 1, ot = Math.round(re * He), Ae = Math.round(Re * He);
      if (c.width !== ot || c.height !== Ae || ot < 100 || Ae < 100) {
        const Kt = Math.max(ot, 100), Ve = Math.max(Ae, 100);
        if (c.width = Kt, c.height = Ve, console.log(`TileView.svelte: Resized canvas drawing buffer to ${c.width}x${c.height}`), d && d.viewport(0, 0, c.width, c.height), h === "canvas") {
          const et = c.getContext("2d");
          et && (f.context = et);
        }
        const Ct = re > 0 ? c.width / re : He;
        f.setScreenSize(re, Re, Ct, true), Qe();
      } else {
        const Kt = re > 0 ? c.width / re : He;
        f.setScreenSize(re, Re, Kt, true), Qe();
      }
    }
    function Te(I) {
      te = it(I), A = I.ctrlKey, I.shiftKey !== l(Q) && D(Q, I.shiftKey, true), f != null && (fr(f, false), ge = f.viewport.screenToWorldTile(te), vt.setHoverTile(ge));
    }
    function Fe(I, re) {
      if (!(de == null ? void 0 : de.micropolis)) return;
      E || (O = [
        Math.floor(I),
        Math.floor(re)
      ]);
      const [Re, He] = W(Math.floor(I), Math.floor(re));
      if ((E == null ? void 0 : E[0]) === Re && E[1] === He) return;
      const ot = vt.activeToolId, Ae = E ? em(E, [
        Re,
        He
      ], Up(ot)) : [
        [
          Re,
          He
        ]
      ];
      if (E = [
        Re,
        He
      ], !Ae.length) return;
      const Kt = de;
      (async () => {
        let Ve = false, Ct = null;
        for (const [et, qt] of Ae) {
          const Le = await At.dispatch("tool.apply", {
            source: "pointer",
            simulator: Kt,
            tileRenderer: f,
            args: {
              tool: ot,
              x: et,
              y: qt
            }
          });
          Le.message ? Ct = Le.message : Le.handled !== false && (Ve = true);
        }
        vt.setLastToolFeedback(Ve ? null : Ct), Ve ? Xp(ot) : Ct && iu(), j.poke.bumpMap();
      })();
    }
    function ze(I) {
      return I === 1 || I === 2 && !e.onpie;
    }
    function Me(I) {
      return l(Q) || ze(I.button) || I.button === 0 && I.shiftKey;
    }
    function st(I) {
      if (f) {
        if (Pn(), Te(I), I.button === 2 && e.onpie && !I.shiftKey) {
          I.preventDefault(), e.onpie(I.clientX, I.clientY);
          return;
        }
        if (Me(I)) {
          I.preventDefault(), fr(f, false), D(y, true), D(x, I.button, true), fe = te, f.panX, f.panY, k = f.viewport.screenToWorldTile(te), he();
          return;
        }
        I.button === 0 && (E = null, g = true, _ = true, Fe(ge[0], ge[1]), Qe());
      }
    }
    function Ze(I) {
      f && (Te(I), !l(y) && (g && I.buttons & 1 && (Fe(ge[0], ge[1]), Ie()), f instanceof dr && Qe()));
    }
    function bt(I) {
      l(y) && Ye(I), I.button === 0 && (g = false, _ = false, E = null, Qe());
    }
    function jt(I) {
      if (!de || !de.micropolis || !f || !de) return;
      const re = I.key;
      if (re === "Shift" && D(Q, true), re === "Control" && (A = true), re.length === 1 && !I.ctrlKey && !I.metaKey && !I.altKey) {
        const Re = Op[re.toLowerCase()];
        if (Re) {
          vt.setActiveTool(Re);
          return;
        }
      }
      switch (re) {
        case " ":
          I.preventDefault(), At.dispatchShortcut(jl(I), Zt(I));
          break;
        case "ArrowLeft":
          ce || (ce = true, wn("left"));
          break;
        case "ArrowRight":
          Pe || (Pe = true, wn("right"));
          break;
        case "ArrowUp":
          Se || (Se = true, wn("up"));
          break;
        case "ArrowDown":
          Ue || (Ue = true, wn("down"));
          break;
        case ",":
          Oe || (Oe = true, At.dispatch("view.zoom-in", Pt()), $t(re));
          break;
        case ".":
          Z || (Z = true, At.dispatch("view.zoom-out", Pt()), $t(re));
          break;
        case "+":
          I.preventDefault(), At.dispatch("tile-layer.next", Zt(I));
          break;
        case "_":
          I.preventDefault(), At.dispatch("tile-layer.previous", Zt(I));
          break;
        default:
          At.dispatchShortcut(jl(I), Zt(I));
          break;
      }
    }
    function Zt(I, re = {}) {
      return {
        source: "keyboard",
        event: I,
        target: I.target,
        simulator: de,
        tileRenderer: f,
        tileLayersLength: r.length,
        heatFlowRangeLow: le,
        heatFlowRangeHigh: me,
        args: re
      };
    }
    function Sn(I) {
      const re = I.key;
      switch (re === "Shift" && D(Q, false), re === "Control" && (A = false), re) {
        case "ArrowLeft":
          ce = false, Xt("left");
          break;
        case "ArrowRight":
          Pe = false, Xt("right");
          break;
        case "ArrowDown":
          Ue = false, Xt("down");
          break;
        case "ArrowUp":
          Se = false, Xt("up");
          break;
        case ",":
          Oe = false, fn(re);
          break;
        case ".":
          Z = false, fn(re);
          break;
      }
    }
    function It(I) {
      if (!f || !de) return;
      I.preventDefault(), I.stopPropagation();
      const Re = 1 + (I.deltaY > 0 ? -se : se);
      f.zoomBy(Re), de.render();
    }
    function Ut(I) {
      de && de.setTileSet(I);
    }
    function Rt(I) {
      !f || !de || (f.tileLayer = I, de.render());
    }
    function m() {
      c && document.activeElement !== c && c.focus();
    }
    function Ft(I) {
      if (I.rotationRate) {
        const { alpha: re, beta: Re, gamma: He } = I.rotationRate;
        console.log(`TileView: handleDeviceMotion: event: ${I} alpha: ${re} beta: ${Re} gamma: ${He}`);
      }
    }
    yr(() => {
      if (console.log("TileView.svelte: onMount"), typeof window < "u" && (window.addEventListener("devicemotion", Ft, false), c)) {
        const I = c;
        I.addEventListener("mouseenter", () => {
          I.focus();
        });
      }
    }), La(() => {
      if (console.log("TileView.svelte: onDestroy"), fn(null), rr(), typeof window < "u") {
        if (window.removeEventListener("mousemove", Be), window.removeEventListener("mouseup", Ye), window.removeEventListener("devicemotion", Ft), c) {
          const I = c;
          I.removeEventListener("wheel", It), I.removeEventListener("mouseenter", () => {
            I.focus();
          });
        }
        window.removeEventListener("resize", Sr);
      }
      w = false, b = false, f = null, Xe && (Xe.disconnect(), console.log("TileView.svelte: ResizeObserver disconnected."));
    });
    function Sr() {
      requestAnimationFrame(V);
    }
    var Vr = {
      initialize: hn,
      render: Qe,
      shake: bn,
      setRemoteCursors: wr,
      drawsPointer: Wr,
      liftPointer: or,
      drawsOverlays: De,
      getView: Hr,
      setView: br,
      getMapViewport: U,
      trackMouse: Te,
      onmousedown: st,
      onmousemove: Ze,
      onmouseup: bt,
      onkeydown: jt,
      onkeyup: Sn,
      onwheel: It,
      setTileSet: Ut,
      setTileLayer: Rt,
      refocusCanvas: m
    }, sn = Jg();
    let ar;
    return Qt(sn, (I) => c = I, () => c), pe((I) => ar = kt(sn, "", ar, I), [
      () => ({
        cursor: l(M) ? "none" : Bp(vt.activeToolId, l(y), l(Q))
      })
    ]), be("mousedown", sn, st), be("mousemove", sn, Ze), be("mouseup", sn, bt), be("keydown", sn, jt), be("keyup", sn, Sn), Ln("mouseleave", sn, () => {
      l(y) || (g = false, _ = false, E = null, vt.setHoverTile(null), Qe());
    }), be("contextmenu", sn, (I) => I.preventDefault()), H(n, sn), rt(Vr);
  }
  Dt([
    "mousedown",
    "mousemove",
    "mouseup",
    "keydown",
    "keyup",
    "contextmenu"
  ]);
  const ga = "micropolis-tools-shown";
  function Zg() {
    var _a2;
    try {
      return ((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(ga)) !== "0";
    } catch {
      return true;
    }
  }
  const Kn = Tt({
    shown: Zg()
  });
  function ev() {
    Kn.shown = !Kn.shown;
    try {
      Kn.shown ? localStorage.removeItem(ga) : localStorage.setItem(ga, "0");
    } catch {
    }
  }
  var tv = J('<span class="ghost svelte-1r4g0cb" aria-hidden="true"> </span>'), nv = J('<span class="afterimage svelte-1r4g0cb" data-part="afterimage"><!> <span class="now svelte-1r4g0cb"> </span></span>');
  function va(n, e) {
    nt(e, true);
    let t = lt(e, "ghosts", 19, () => []), r = lt(e, "linger", 3, 240), i = K(Tt([])), o = K(0), c = null, d = 0;
    xt(() => {
      const x = e.value, k = t();
      if (c !== null && c !== x) {
        const g = performance.now(), _ = [
          c,
          ...k
        ].filter((P) => P !== x), M = Or(() => l(i).filter((P) => g - P.at < r()));
        D(i, [
          ...M,
          ..._.map((P) => ({
            text: P,
            at: g,
            id: d++
          }))
        ], true);
      }
      c = x;
    }), xt(() => {
      if (!l(i).length) return;
      let x = requestAnimationFrame(function k(g) {
        D(o, g, true), l(i).some((_) => g - _.at < r()) ? x = requestAnimationFrame(k) : D(i, [], true);
      });
      return () => cancelAnimationFrame(x);
    });
    const h = (x) => Math.max(0, 1 - (l(o) - x.at) / r());
    var f = nv(), w = F(f);
    Ge(w, 17, () => l(i), (x) => x.id, (x, k) => {
      var g = tv();
      let _;
      var M = F(g, true);
      R(g), pe((P) => {
        _ = kt(g, "", _, P), oe(M, l(k).text);
      }, [
        () => ({
          "--fade": h(l(k))
        })
      ]), H(x, g);
    });
    var b = L(w, 2), y = F(b, true);
    R(b), R(f), pe(() => oe(y, e.value)), H(n, f), rt();
  }
  var rv = J('<span class="date svelte-12d2vi7" data-part="date"><!> <!></span>');
  function iv(n, e) {
    nt(e, true);
    let t = lt(e, "monthNames", 3, gp), r = lt(e, "linger", 3, 240), i = null;
    const o = ee(() => {
      const w = {
        month: e.month,
        year: e.year
      }, b = i ? vp(i, w) : {
        months: [],
        years: []
      };
      return i = w, b;
    }), c = (w) => t()[(w % 12 + 12) % 12] ?? "";
    var d = rv(), h = F(d);
    {
      let w = ee(() => c(e.month)), b = ee(() => l(o).months.map(c));
      va(h, {
        get value() {
          return l(w);
        },
        get ghosts() {
          return l(b);
        },
        get linger() {
          return r();
        }
      });
    }
    var f = L(h, 2);
    {
      let w = ee(() => String(e.year)), b = ee(() => l(o).years.map(String));
      va(f, {
        get value() {
          return l(w);
        },
        get ghosts() {
          return l(b);
        },
        get linger() {
          return r();
        }
      });
    }
    R(d), H(n, d), rt();
  }
  var sv = J('<div class="gauge svelte-14mg002" role="meter"><div class="track svelte-14mg002"><div class="bar svelte-14mg002"></div> <div class="zero svelte-14mg002"></div></div> <span class="key svelte-14mg002"> </span></div>'), ov = J('<div data-panel-body="demand"></div>');
  function vu(n, e) {
    nt(e, true);
    let t = lt(e, "compact", 3, false);
    const r = ee(() => {
      var _a2, _b2;
      j.demandR, j.demandC, j.demandI, j.cityTime;
      const d = ((_b2 = (_a2 = j.attachedSimulator) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.getDemands()) ?? {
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
    var i = ov();
    let o;
    Ge(i, 21, () => l(r), (c) => c.key, (c, d) => {
      var h = sv();
      ie(h, "aria-valuemin", -100), ie(h, "aria-valuemax", 100);
      var f = F(h), w = F(f);
      let b;
      kn(2), R(f);
      var y = L(f, 2), x = F(y, true);
      R(y), R(h), pe((k, g) => {
        ie(h, "aria-label", `${l(d).name ?? ""} demand`), ie(h, "aria-valuenow", k), b = kt(w, "", b, g), oe(x, l(d).key);
      }, [
        () => Math.round(l(d).value * 100),
        () => ({
          background: l(d).colour,
          height: `${Math.abs(l(d).value) * 50}%`,
          bottom: l(d).value >= 0 ? "50%" : `${50 - Math.abs(l(d).value) * 50}%`
        })
      ]), H(c, h);
    }), R(i), pe(() => o = yt(i, 1, "demand svelte-14mg002", null, o, {
      compact: t()
    })), H(n, i), rt();
  }
  const Ns = Tt({
    open: false
  });
  function yu() {
    Ns.open = !Ns.open;
  }
  var av = J('<div class="hud-feedback svelte-15fxgtu"> </div>'), lv = J('<div data-shake="" aria-live="polite"><div class="hud-row hud-row-primary svelte-15fxgtu"><span class="hud-funds svelte-15fxgtu"><!></span> <span class="hud-date svelte-15fxgtu"><!> </span></div> <div class="hud-row hud-meta svelte-15fxgtu"><span class="hud-rci svelte-15fxgtu"><!></span> <span class="hud-tax svelte-15fxgtu"> </span> <span> </span> <button type="button" class="hud-help svelte-15fxgtu" title="Keys and help (?)" aria-label="Keys and help">?</button></div> <!></div>');
  function cv(n, e) {
    nt(e, true);
    const t = ee(() => j.totalFunds), r = ee(() => `${j.cityMonth}/${j.cityYear} \xB7 ${j.cityName || "Micropolis"}`), i = ee(() => j.simPaused ? "Paused" : js(j.speedId).label), o = ee(() => `Tax ${j.cityTax}%`);
    let c = K(null), d = K(null), h = K(false);
    const f = (ce, Pe) => {
      const Se = Pe == null ? void 0 : Pe.getBoundingClientRect();
      return !!Se && ce.clientX >= Se.left && ce.clientX <= Se.right && ce.clientY >= Se.top && ce.clientY <= Se.bottom;
    };
    xt(() => {
      const ce = (Pe) => {
        D(h, f(Pe, l(c)) && !f(Pe, l(d)), true);
      };
      return addEventListener("pointermove", ce, {
        passive: true
      }), () => removeEventListener("pointermove", ce);
    });
    var w = lv();
    let b;
    var y = F(w), x = F(y), k = F(x);
    {
      let ce = ee(() => `$${l(t).toLocaleString()}`);
      va(k, {
        get value() {
          return l(ce);
        }
      });
    }
    R(x);
    var g = L(x, 2), _ = F(g);
    iv(_, {
      get month() {
        return j.cityMonth;
      },
      get year() {
        return j.cityYear;
      }
    });
    var M = L(_);
    R(g), R(y);
    var P = L(y, 2), B = F(P), E = F(B);
    vu(E, {
      compact: true
    }), R(B);
    var A = L(B, 2), O = F(A, true);
    R(A);
    var W = L(A, 2);
    let $;
    var Q = F(W, true);
    R(W);
    var te = L(W, 2);
    Qt(te, (ce) => D(d, ce), () => l(d)), R(P);
    var ge = L(P, 2);
    {
      var fe = (ce) => {
        var Pe = av(), Se = F(Pe, true);
        R(Pe), pe(() => oe(Se, vt.lastToolFeedback)), H(ce, Pe);
      };
      Ce(ge, (ce) => {
        vt.lastToolFeedback && ce(fe);
      });
    }
    R(w), Qt(w, (ce) => D(c, ce), () => l(c)), pe(() => {
      b = yt(w, 1, "game-hud svelte-15fxgtu", null, b, {
        "beside-toggle": !Kn.shown,
        "see-through": l(h)
      }), ie(g, "title", l(r)), oe(M, ` \xB7 ${(j.cityName || "Micropolis") ?? ""}`), oe(O, l(o)), $ = yt(W, 1, "hud-speed svelte-15fxgtu", null, $, {
        paused: j.simPaused
      }), oe(Q, l(i));
    }), be("click", te, function(...ce) {
      yu == null ? void 0 : yu.apply(this, ce);
    }), H(n, w), rt();
  }
  Dt([
    "click"
  ]);
  const uv = [
    {
      title: "Tools",
      rows: $a.flatMap((n) => n.tools.filter((e) => e.shortcut).map((e) => ({
        keys: e.shortcut,
        action: Zc(e)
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
  var dv = J('<div class="help-row svelte-11f9ikf"><dt class="svelte-11f9ikf"><kbd class="svelte-11f9ikf"> </kbd></dt> <dd class="svelte-11f9ikf"> </dd></div>'), fv = J('<section class="help-section svelte-11f9ikf"><h3 class="svelte-11f9ikf"> </h3> <dl class="help-list svelte-11f9ikf"></dl></section>'), hv = J('<div class="help-backdrop svelte-11f9ikf" role="presentation"></div> <div class="help-modal svelte-11f9ikf" role="dialog" aria-labelledby="help-title" aria-modal="true"><header class="help-header svelte-11f9ikf"><h2 id="help-title" class="svelte-11f9ikf">Keyboard shortcuts</h2> <button type="button" class="help-close svelte-11f9ikf" aria-label="Close help">\xD7</button></header> <div class="help-body svelte-11f9ikf"></div> <section class="help-section help-more svelte-11f9ikf"><h3 class="svelte-11f9ikf">Read more</h3> <ul class="svelte-11f9ikf"><li><a href="/pages/play-guide" target="_blank" rel="noopener" class="svelte-11f9ikf">Playing Micropolis</a>: this screen, its panels and keys</li> <li><a href="/manual/tutorial.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Tutorial</a>: build a city step by step</li> <li><a href="/manual/reference.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Reference</a>: every tool, window and menu</li> <li><a href="/manual/inside.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Inside the simulator</a>: how the city works</li> <li><a href="/manual/index.html" target="_blank" rel="noopener" class="svelte-11f9ikf">The whole manual</a></li> <li><a href="/pages/about" target="_blank" rel="noopener" class="svelte-11f9ikf">About Micropolis</a></li></ul></section> <p class="help-footer svelte-11f9ikf">Micropolis in WebAssembly \u2014 classic SimCity lineage, ported by Don Hopkins. <a href="https://github.com/SimHacker/MicropolisCore" target="_blank" rel="noopener noreferrer" class="svelte-11f9ikf">GitHub</a></p></div>', 1);
  function pv(n, e) {
    nt(e, true);
    const t = ee(() => Ns.open);
    function r() {
      Ns.open = false;
    }
    const i = yu;
    function o(f) {
      return f.key === "?" || f.key === "/" && f.shiftKey;
    }
    yr(() => {
      const f = (w) => {
        if (o(w)) {
          w.preventDefault(), w.stopImmediatePropagation(), i();
          return;
        }
        if (l(t)) {
          if (w.key === "Escape") {
            w.preventDefault(), w.stopImmediatePropagation(), r();
            return;
          }
          w.stopImmediatePropagation();
        }
      };
      return window.addEventListener("keydown", f, true), () => window.removeEventListener("keydown", f, true);
    });
    var c = tn(), d = ft(c);
    {
      var h = (f) => {
        var w = hv(), b = ft(w), y = L(b, 2), x = F(y), k = L(F(x), 2);
        R(x);
        var g = L(x, 2);
        Ge(g, 21, () => uv, (_) => _.title, (_, M) => {
          var P = fv(), B = F(P), E = F(B, true);
          R(B);
          var A = L(B, 2);
          Ge(A, 21, () => l(M).rows, (O) => O.keys + O.action, (O, W) => {
            var $ = dv(), Q = F($), te = F(Q), ge = F(te, true);
            R(te), R(Q);
            var fe = L(Q, 2), ce = F(fe, true);
            R(fe), R($), pe(() => {
              oe(ge, l(W).keys), oe(ce, l(W).action);
            }), H(O, $);
          }), R(A), R(P), pe(() => oe(E, l(M).title)), H(_, P);
        }), R(g), kn(4), R(y), be("click", b, r), be("click", k, r), H(f, w);
      };
      Ce(d, (f) => {
        l(t) && f(h);
      });
    }
    H(n, c), rt();
  }
  Dt([
    "click"
  ]);
  const Gt = "center", un = (n) => (n % 360 + 360) % 360, ja = (n, e) => un(Math.atan2(n, -e) * 180 / Math.PI), wu = (n) => {
    const e = n * Math.PI / 180;
    return {
      x: Math.sin(e),
      y: -Math.cos(e)
    };
  }, Cr = (n, e) => {
    const t = Math.abs(un(n) - un(e));
    return t > 180 ? 360 - t : t;
  }, ya = 1e-9, bu = (n, e) => n.subtend >= 360 || Cr(e, n.direction) <= n.subtend / 2 + ya, Su = (n, e) => e.inner ?? n.center.radius, mv = (n, e, t) => t >= Su(n, e) && (e.outer == null || t < e.outer);
  function gv(n, e, t) {
    const r = Math.hypot(e, t);
    if (r < n.center.radius) return n.center.target ? Gt : null;
    const i = ja(e, t);
    let o = null;
    for (const c of n.slices) c.enabled === false || !mv(n, c, r) || !bu(c, i) || (!o || Cr(i, c.direction) < Cr(i, o.direction) - ya || Math.abs(Cr(i, c.direction) - Cr(i, o.direction)) <= ya && (c.ring ?? 0) < (o.ring ?? 0)) && (o = c);
    return (o == null ? void 0 : o.id) ?? null;
  }
  function wa(n, e, t) {
    for (let r = n.length - 1; r >= 0; r--) {
      const i = n[r];
      if (e >= i.x && e < i.x + i.w && t >= i.y && t < i.y + i.h) return i.id;
    }
    return null;
  }
  function ba(n, e, t) {
    const r = n.slices.filter((c) => c.enabled !== false);
    if (!r.length) return null;
    const i = Math.min(...r.map((c) => c.ring ?? 0));
    let o = null;
    for (const c of r) (c.ring ?? 0) !== i || !bu(c, e) || (!o || Cr(e, c.direction) < Cr(e, o.direction)) && (o = c);
    return (o == null ? void 0 : o.id) ?? null;
  }
  function Zl(n, e, t) {
    const r = Su(n, e), i = e.outer ?? t, o = (b) => +b.toFixed(3);
    if (e.subtend >= 360) {
      const b = (y) => `M ${o(y)} 0 A ${o(y)} ${o(y)} 0 1 1 ${o(-y)} 0 A ${o(y)} ${o(y)} 0 1 1 ${o(y)} 0 Z`;
      return r > 0 ? `${b(i)} ${b(r)}` : b(i);
    }
    const c = e.direction - e.subtend / 2, d = e.direction + e.subtend / 2, h = (b, y) => {
      const x = wu(b);
      return `${o(x.x * y)} ${o(x.y * y)}`;
    }, f = e.subtend > 180 ? 1 : 0, w = r > 0 ? `L ${h(d, r)} A ${o(r)} ${o(r)} 0 ${f} 0 ${h(c, r)}` : "L 0 0";
    return `M ${h(c, i)} A ${o(i)} ${o(i)} 0 ${f} 1 ${h(d, i)} ${w} Z`;
  }
  function _u(n) {
    const { count: e, first: t = 0, clockwise: r = true, gap: i = 0, inner: o, outer: c, ring: d } = n;
    if (!(e >= 1)) return [];
    const h = 360 / e, f = n.prefix ?? (d ? `r${d}s` : "s");
    return Array.from({
      length: e
    }, (w, b) => {
      var _a2;
      const y = {
        id: ((_a2 = n.ids) == null ? void 0 : _a2[b]) ?? `${f}${b}`,
        direction: un(t + (r ? 1 : -1) * b * h),
        subtend: Math.max(0, h - i)
      };
      return o !== void 0 && (y.inner = o), c !== void 0 && (y.outer = c), d !== void 0 && (y.ring = d), y;
    });
  }
  function vv(n, e = {}) {
    const t = [
      ...n
    ].map((o) => ({
      ...o,
      direction: un(o.direction)
    })).sort((o, c) => o.direction - c.direction), r = t.length, i = e.gap ?? 0;
    return t.map((o, c) => {
      const d = t[(c + r - 1) % r].direction, h = t[(c + 1) % r].direction, f = r === 1 ? 180 : un(o.direction - d) / 2, w = r === 1 ? 180 : un(h - o.direction) / 2, b = {
        id: o.id,
        direction: un(o.direction + (w - f) / 2),
        subtend: Math.max(0, f + w - i)
      };
      return e.inner !== void 0 && (b.inner = e.inner), e.outer !== void 0 && (b.outer = e.outer), e.ring !== void 0 && (b.ring = e.ring), b;
    });
  }
  const $o = 10;
  function yv(n, e, t = false, r = {}) {
    const i = un(n), o = wu(i), c = i <= $o || i >= 360 - $o, d = Math.abs(i - 180) <= $o;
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
    const f = i < 180, w = Math.abs(i - 90) <= 22.5 || Math.abs(i - 270) <= 22.5, b = i < 90 || i > 270, y = r.justify === "away" ? w ? "middle" : b ? "bottom" : "top" : "first", x = r.flow === "away" ? f ? "right" : "left" : y === "bottom" ? "up" : "down";
    return {
      ...h,
      anchor: f ? "start" : "end",
      baseline: "middle",
      justify: y,
      flow: x
    };
  }
  function wv(n, e, t = {}) {
    if (!n.length) return _u({
      ...t,
      count: e.length,
      ids: e
    });
    const r = [
      ...n
    ].map((k) => ({
      ...k,
      direction: un(k.direction)
    })).sort((k, g) => k.direction - g.direction), i = r.map((k, g) => {
      const _ = r[(g + 1) % r.length], M = r.length === 1 ? 360 : un(_.direction - k.direction) || 360;
      return {
        from: k.direction,
        size: M,
        count: 0,
        share: 0
      };
    }), o = i.reduce((k, g) => k + g.size, 0);
    for (const k of i) k.share = e.length * k.size / o, k.count = Math.floor(k.share);
    let c = e.length - i.reduce((k, g) => k + g.count, 0);
    for (const k of [
      ...i
    ].sort((g, _) => _.share - _.count - (g.share - g.count))) {
      if (c-- <= 0) break;
      k.count++;
    }
    const d = r.map((k) => ({
      ...k,
      pinned: true
    }));
    let h = 0;
    for (const k of i) for (let g = 1; g <= k.count; g++) d.push({
      id: e[h++],
      direction: un(k.from + k.size * g / (k.count + 1)),
      pinned: false
    });
    d.sort((k, g) => k.direction - g.direction);
    const f = d.length;
    if (f === 1) return vv(d, t);
    const w = (k) => un(d[(k + 1) % f].direction - d[k].direction) || 360, b = d.map((k, g) => w(g) / 2), y = d.map((k, g) => w((g + f - 1) % f) / 2);
    d.forEach((k, g) => {
      if (!k.pinned) return;
      const _ = Math.min(y[g], b[g]);
      y[g] = b[g] = _, b[(g + f - 1) % f] = w((g + f - 1) % f) - _, y[(g + 1) % f] = w(g) - _;
    });
    const x = t.gap ?? 0;
    return d.map((k, g) => {
      const _ = k.direction - y[g], M = k.direction + b[g], P = {
        id: k.id,
        direction: un((_ + M) / 2),
        subtend: Math.max(0, M - _ - x)
      };
      return t.inner !== void 0 && (P.inner = t.inner), t.outer !== void 0 && (P.outer = t.outer), t.ring !== void 0 && (P.ring = t.ring), P;
    });
  }
  const bv = 12;
  function _s(n, e = []) {
    const t = n.count ?? e.length, r = n.evenify === false ? 0 : n.evenify === true || n.evenify === void 0 ? bv : n.evenify, i = t % 2 === 1 && t + 1 <= r ? t + 1 : t, o = _u({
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
      }
    };
  }
  const ec = (n) => !!n && n.kind !== "linear";
  function ln(n, e) {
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
  const Oi = "back";
  function Sv(n, e, t = "Back") {
    if (n.keepShape) return n;
    const r = n.shape.slices.map((d) => n.items[d.id]).filter((d) => !!d), i = r.map((d, h) => `i${h}`), o = wv([
      {
        id: Oi,
        direction: e + 180
      }
    ], i), c = {
      [Oi]: {
        label: t,
        action: Oi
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
  const tc = {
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
  function nc(n) {
    return n ? Object.keys(tc).filter((e) => n[e]).map((e) => `${tc[e]}:${n[e]}`).join(";") : "";
  }
  const _v = {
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
  class kv {
    constructor(e, t = {}) {
      this.pie = e, this.phase = "closed", this.current = null, this.targets = [], this.x = 0, this.y = 0, this.movedAt = 0, this.furthest = 0, this.sx = 0, this.sy = 0, this.visible = false, this.restX = 0, this.restY = 0, this.nudged = 0, this.policy = {
        ..._v,
        ...t
      };
    }
    get open() {
      return this.phase !== "closed";
    }
    get pulled() {
      var _a2, _b2;
      const e = this.current;
      if (e === null || e === Gt) return 0;
      const t = (_a2 = ln(this.pie, e)) == null ? void 0 : _a2.pull;
      if (!t) return 1;
      const i = (((_b2 = this.pie.shape.slices.find((w) => w.id === e.split(".")[0])) == null ? void 0 : _b2.direction) ?? 0) * Math.PI / 180, o = (w, b) => w * Math.sin(i) - b * Math.cos(i), c = t.most ?? 1 / 0, [d, h] = [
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
      this.current = ba(this.pie.shape, e) ?? this.current, this.current !== r && (this.nudged = 0), this.visible = true, this.clock(t);
    }
    choices() {
      var _a2, _b2;
      const e = this.pie.shape.center.target ? [
        Gt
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
      if (this.pie.linear) return wa(this.targets, this.x, this.y);
      const e = this.pie.shape, t = () => Math.hypot(this.sx, this.sy) >= this.policy.minMotion ? ba(e, ja(this.sx, this.sy)) : this.current;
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
      return wa(this.targets, this.x, this.y) ?? gv(this.pie.shape, this.x, this.y);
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
  var xv = J('<span class="state svelte-aa7qmt" aria-hidden="true"> </span>'), Tv = J('<span class="mark svelte-aa7qmt" aria-hidden="true"> </span>'), Ev = J('<span tabindex="-1"><!> <!></span>'), Av = Dn('<circle class="shadow svelte-aa7qmt"></circle>'), Pv = Dn("<path></path>"), Mv = Dn('<path class="lit svelte-aa7qmt"></path>'), Rv = Dn('<line class="edge svelte-aa7qmt"></line>'), Cv = Dn("<line></line>"), Iv = Dn('<line class="notch passed svelte-aa7qmt"></line>'), Fv = Dn('<circle r="5" class="virtual svelte-aa7qmt"></circle><circle r="1.5" class="virtual-dot svelte-aa7qmt"></circle>', 1), Ov = J("<div><!> <!></div>"), Lv = J('<span class="title svelte-aa7qmt"> </span>'), Nv = J("<span> </span>"), Dv = J('<div role="menu"><svg width="2" height="2" viewBox="-1 -1 2 2" overflow="visible" aria-hidden="true" class="svelte-aa7qmt"><defs><radialGradient gradientUnits="userSpaceOnUse" cx="0" cy="0"><stop offset="0"></stop><stop></stop><stop offset="1" stop-opacity="0"></stop></radialGradient></defs><!><!><!><!><!><!><circle></circle><!></svg> <!> <!> <!> <span class="spoken svelte-aa7qmt" aria-live="assertive"> </span> <span class="spoken svelte-aa7qmt" aria-live="polite"> </span></div>');
  function ku(n, e) {
    nt(e, true);
    const t = (U, V = So, Te = So, Fe = So) => {
      const ze = ee(() => V().radio ? "menuitemradio" : V().checked !== void 0 ? "menuitemcheckbox" : "menuitem");
      var Me = Ev(), st = F(Me);
      {
        var Ze = (It) => {
          var Ut = xv(), Rt = F(Ut, true);
          R(Ut), pe(() => oe(Rt, V().radio ? V().checked ? "\u25C9" : "\u25CB" : V().checked ? "\u2611" : "\u2610")), H(It, Ut);
        };
        Ce(st, (It) => {
          l(ze) !== "menuitem" && It(Ze);
        });
      }
      var bt = L(st, 1, true), jt = L(bt);
      {
        var Zt = (It) => {
          var Ut = Tv(), Rt = F(Ut, true);
          R(Ut), pe((m) => oe(Rt, m), [
            () => _(V())
          ]), H(It, Ut);
        }, Sn = ee(() => _(V()));
        Ce(jt, (It) => {
          l(Sn) && It(Zt);
        });
      }
      R(Me), pe((It, Ut) => {
        yt(Me, 1, kr([
          "label",
          {
            entry: Fe(),
            current: l(A) === Te(),
            off: V().disabled,
            readout: V().readout,
            info: V().info || V().readout,
            wrap: V().wrap
          }
        ]), "svelte-aa7qmt"), ie(Me, "role", l(ze)), ie(Me, "aria-checked", l(ze) === "menuitem" ? void 0 : !!V().checked), kt(Me, It), ie(Me, "aria-disabled", V().disabled || void 0), ie(Me, "aria-haspopup", V().submenu ? "menu" : void 0), ie(Me, "aria-roledescription", V().info || V().readout ? "information" : void 0), ie(Me, "title", V().about), ie(Me, "data-target", Te()), oe(bt, Ut);
      }, [
        () => nc(V().colors),
        () => bn(V(), Te())
      ]), be("click", Me, () => sr(Te())), H(U, Me);
    }, r = {
      pie: "\u{1F967}",
      menu: "\u2630",
      command: ""
    };
    let i = lt(e, "pressed", 3, true), o = lt(e, "pinned", 3, false), c = lt(e, "policy", 19, () => ({})), d = lt(e, "shadow", 19, () => ({})), h = lt(e, "lock", 3, false), f = lt(e, "backSlice", 3, false), w = lt(e, "title", 3, true), b = lt(e, "describe", 3, true), y = lt(e, "edgeSlide", 3, false), x = lt(e, "marks", 3, r), k = lt(e, "layout", 19, () => ({})), g = null;
    const _ = (U) => {
      if (!x()) return "";
      const V = {
        ...r,
        ...x()
      };
      return U.submenu ? ec(U.submenu) ? V.pie : V.menu : U.info || U.readout || U.disabled ? "" : V.command;
    };
    let M = K(Tt([]));
    const P = ee(() => l(M).length ? l(M)[l(M).length - 1].pie : e.pie), B = ee(() => l(M).length ? l(M)[l(M).length - 1].at : e.at);
    let E = {
      x: 0,
      y: 0
    }, A = K(null), O = K(false), W = K(0), $ = K(0), Q = 0, te = K(void 0);
    const ge = ee(() => {
      var _a2;
      return ((_a2 = l(P).labels) == null ? void 0 : _a2.radius) ?? 60;
    }), fe = ee(() => e.radius ?? l(ge) + 44), ce = ee(() => l(P).shape.center.radius), Pe = ee(() => e.edge ?? l(ce) + Math.max(12, (l(ge) - l(ce)) * 0.55)), Se = ee(() => d().radius ?? l(ge) + 64), Ue = ee(() => l(Se) + 96), Oe = ee(() => d().opacity ?? 0.78), Z = ee(() => l(P).linear ? 4 : 10), se = ee(() => !!l(P).linear), ve = 96;
    let Y = K(Tt({
      top: -(l(ge) + 24),
      bottom: l(ge) + 24
    }));
    const _e = (U, V) => {
      const Te = U * Math.PI / 180;
      return {
        x: +(Math.sin(Te) * V).toFixed(3),
        y: +(-Math.cos(Te) * V).toFixed(3)
      };
    }, G = ee(() => l(P).shape.slices.length < 2 ? [] : l(P).shape.slices.map((U) => U.direction - U.subtend / 2)), we = ee(() => l(A) && l(A) !== Gt ? l(P).shape.slices.find((U) => (U.id === l(A) || l(A).startsWith(`${U.id}.`)) && !!l(P).items[U.id]) : void 0), z = `pie-shadow-${Math.random().toString(36).slice(2, 9)}`, le = {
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
    let me = null;
    function de(U, V) {
      me && me.item !== U && Xe(), !(!(U == null ? void 0 : U.preview) || U.disabled || (me == null ? void 0 : me.n) === V) && (me = {
        item: U,
        n: V
      }, U.preview(V));
    }
    function Xe() {
      var _a2, _b2;
      const U = me;
      me = null, (_b2 = U == null ? void 0 : (_a2 = U.item).preview) == null ? void 0 : _b2.call(_a2, null);
    }
    function qe() {
      var _a2;
      if (g) {
        if (D(W, g.pulled, true), g.open) {
          const U = g.current && g.current !== Gt ? ln(l(P), g.current) : void 0;
          (U == null ? void 0 : U.pull) && D($, g.pullFrom(g.current), true), de(U, l(W));
        }
        g.current !== l(A) && (D(A, g.current, true), (_a2 = e.onhighlight) == null ? void 0 : _a2.call(e, l(A), l(A) ? ln(l(P), l(A)) : void 0)), D(O, o() || g.visible, true);
      }
    }
    function it(U, V = false) {
      var _a2, _b2;
      if (qe(), !!U) {
        if ("read" in U) {
          De(U.read);
          return;
        }
        if ("cancelled" in U && !V && l(M).length && (U = {
          chosen: Oi
        }), "chosen" in U) {
          const Te = U.chosen, Fe = Te === Gt ? void 0 : ln(l(P), Te);
          if ((Fe == null ? void 0 : Fe.preview) && ((me == null ? void 0 : me.item) !== Fe && de(Fe, 1), me = null), Te === Oi && l(M).length) {
            D(M, l(M).slice(0, -1).map((ze, Me, st) => Me === st.length - 1 ? {
              ...ze,
              at: {
                ...E
              }
            } : ze), true), l(M).length || D(Be, {
              ...E
            }, true), Qe(false);
            return;
          }
          if (Fe && ec(Fe.submenu)) {
            const ze = l(P).shape.slices.find((Me) => Me.id === Te.split(".")[0]);
            D(M, [
              ...l(M),
              {
                pie: f() ? Sv(Fe.submenu, (ze == null ? void 0 : ze.direction) ?? 0) : Fe.submenu,
                at: {
                  ...E
                }
              }
            ], true), Qe(false);
            return;
          }
          pn(), D(M, [], true), dn(), (_a2 = e.onchoose) == null ? void 0 : _a2.call(e, Te, Fe);
          return;
        }
        pn(), D(M, [], true), dn(), (_b2 = e.oncancel) == null ? void 0 : _b2.call(e);
      }
    }
    let Be = K(null);
    const q = ee(() => l(Be) ?? e.at);
    let ne = K(Tt({
      x: 0,
      y: 0
    }));
    const ye = ee(() => {
      const U = (l(M).length ? l(B) : l(q)) ?? e.at;
      return U ? {
        x: U.x + l(ne).x,
        y: U.y + l(ne).y
      } : null;
    });
    let Ie = K(null), Je = null, Ye = false, he = false;
    const Pt = () => typeof document < "u" && !!document.pointerLockElement;
    function Mt() {
      var _a2, _b2;
      if (Pt() || typeof document > "u") return;
      const U = document.documentElement;
      try {
        const V = (_a2 = U.requestPointerLock) == null ? void 0 : _a2.call(U);
        he = true, (_b2 = V == null ? void 0 : V.catch) == null ? void 0 : _b2.call(V, () => he = false);
      } catch {
        he = false;
      }
    }
    function dn() {
      he && (he = false, typeof document < "u" && document.pointerLockElement === document.documentElement && document.exitPointerLock());
    }
    function Yt() {
      const U = l(ye);
      g && U && Pt() && D(Ie, {
        x: U.x + g.x,
        y: U.y + g.y
      }, true);
    }
    xt(() => (l(ye), Or(Yt), document.addEventListener("pointerlockchange", Yt), () => document.removeEventListener("pointerlockchange", Yt)));
    function rn(U) {
      E = {
        x: U.clientX,
        y: U.clientY
      };
      const V = l(ye), Te = Je;
      if (Je = {
        x: U.clientX,
        y: U.clientY
      }, !g || !V) return;
      const Fe = !!document.pointerLockElement;
      if (Fe ? g.motion(U.movementX, U.movementY, U.timeStamp) : (l(ne).x || l(ne).y) && Ye && Te ? g.motion(U.clientX - Te.x, U.clientY - Te.y, U.timeStamp) : g.pointer(U.clientX - V.x, U.clientY - V.y, U.timeStamp), D(Ie, Fe || (l(ne).x || l(ne).y) && Ye ? {
        x: V.x + g.x,
        y: V.y + g.y
      } : null, true), l(Ie) && !Fe) {
        const ze = wa(g.targets, U.clientX - V.x, U.clientY - V.y);
        ze && (g.current = ze);
      }
      qe();
    }
    function Bn(U) {
      !g || o() || (U.preventDefault(), U.stopPropagation());
    }
    function rr() {
      const U = (Fe) => {
        Fe.preventDefault(), Fe.stopPropagation(), V();
      }, V = () => {
        window.removeEventListener("click", U, true), clearTimeout(Te);
      };
      window.addEventListener("click", U, true);
      const Te = setTimeout(V, 400);
    }
    function wn(U) {
      !g || o() || (U.preventDefault(), U.stopPropagation(), g.press(U.timeStamp), qe());
    }
    function Xt(U) {
      !g || o() || (U.preventDefault(), U.stopPropagation(), Ye = false, Pt() || D(Ie, null), it(g.release(U.timeStamp)), g || rr());
    }
    const $t = /* @__PURE__ */ new Set(), fn = {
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
    function jn(U) {
      $t.delete(U.key);
    }
    function Wt(U) {
      var _a2, _b2;
      if (!g) return;
      if (U.key === "Escape") {
        U.preventDefault(), it(g.cancel(), true);
        return;
      }
      if (fn[U.key] && l(se)) {
        U.preventDefault(), U.stopPropagation(), g.step(U.key === "ArrowDown" || U.key === "ArrowRight" ? 1 : -1, U.timeStamp), qe();
        return;
      }
      if (fn[U.key]) {
        U.preventDefault(), U.stopPropagation(), $t.add(U.key);
        let Fe = 0, ze = 0;
        for (const Me of $t) Fe += fn[Me][0], ze += fn[Me][1];
        (Fe || ze) && g.aim(ja(Fe, ze), U.timeStamp), qe();
        return;
      }
      if (U.key === "Tab") {
        U.preventDefault(), U.stopPropagation(), g.step(U.shiftKey ? -1 : 1, U.timeStamp), qe();
        return;
      }
      if (U.key === "Enter" || U.key === " ") {
        U.preventDefault(), U.stopPropagation(), it(g.choose(U.timeStamp), true);
        return;
      }
      if ((U.key === "+" || U.key === "=" || U.key === "-") && l(A) && ((_a2 = ln(l(P), l(A))) == null ? void 0 : _a2.pull)) {
        U.preventDefault(), U.stopPropagation(), g.nudge(U.key === "-" ? -1 : 1), qe();
        return;
      }
      const V = le[U.code];
      if (V === void 0) return;
      U.preventDefault();
      const Te = V === "center" ? l(P).shape.center.target ? Gt : null : ba(l(P).shape, V);
      Te && (Te === Gt || l(P).items[Te] && !((_b2 = l(P).items[Te]) == null ? void 0 : _b2.disabled)) && it({
        chosen: Te
      });
    }
    function hn() {
      g && (g.tick(performance.now()), qe(), l(O) || (Q = requestAnimationFrame(hn)));
    }
    function Qe(U = i()) {
      if (pn(), !e.at) return;
      D(ne, {
        x: 0,
        y: 0
      }, true), D(Ie, null), Je = l(M).length || l(Be) ? {
        ...E
      } : {
        ...e.at
      }, g = new kv(l(P), c());
      const V = performance.now();
      Ye = U && !o(), Ye && !l(M).length && !l(Be) && ({
        ...e.at
      }, h() && Mt()), U && !o() ? g.press(V) : g.openClicked(V), qe(), Yt(), window.addEventListener("pointermove", rn, true), window.addEventListener("pointerdown", wn, true), window.addEventListener("pointerup", Xt, true), window.addEventListener("keydown", Wt, true), window.addEventListener("keyup", jn, true);
      for (const Te of [
        "mousedown",
        "mouseup",
        "click",
        "auxclick",
        "contextmenu"
      ]) window.addEventListener(Te, Bn, true);
      l(O) || (Q = requestAnimationFrame(hn));
    }
    function pn() {
      if (Xe(), g = null, D(A, null), D(W, 0), D(O, false), !(typeof window > "u")) {
        cancelAnimationFrame(Q), window.removeEventListener("pointermove", rn, true), window.removeEventListener("pointerdown", wn, true), window.removeEventListener("pointerup", Xt, true), window.removeEventListener("keydown", Wt, true), window.removeEventListener("keyup", jn, true);
        for (const U of [
          "mousedown",
          "mouseup",
          "click",
          "auxclick",
          "contextmenu"
        ]) window.removeEventListener(U, Bn, true);
        $t.clear();
      }
    }
    xt(() => (e.at, e.pie, o(), Or(() => {
      D(M, [], true), D(Be, null), Qe();
    }), () => Or(pn))), La(() => {
      pn(), dn();
    }), xt(() => {
      if (!l(O) || !l(te) || !e.at) return;
      const U = l(te), V = l(ye) ?? e.at, Te = requestAnimationFrame(() => {
        var _a2;
        if (!g) return;
        const Fe = [
          ...U.querySelectorAll(".group")
        ].map((ze) => ze.getBoundingClientRect());
        if (Fe.length) {
          const ze = l(se) ? -1 / 0 : l(Pe), Me = Math.round(Math.min(-ze, ...Fe.map((Ze) => Ze.top - V.y))), st = Math.round(Math.max(ze, ...Fe.map((Ze) => Ze.bottom - V.y)));
          (Me !== l(Y).top || st !== l(Y).bottom) && D(Y, {
            top: Me,
            bottom: st
          }, true);
        }
        if (Fe.length && !l(ne).x && !l(ne).y && !ir && typeof innerWidth == "number") {
          const Me = (_a2 = U.querySelector(".title")) == null ? void 0 : _a2.getBoundingClientRect(), Ze = b() && (!!l(P).note || Object.values(l(P).items).some((Rt) => Rt == null ? void 0 : Rt.about)) ? [
            ...Fe,
            {
              left: V.x,
              right: V.x,
              top: V.y + l(Y).bottom + l(Z),
              bottom: V.y + l(Y).bottom + l(Z) + ve
            }
          ] : [
            ...Fe
          ];
          Me && Ze.push({
            left: V.x - Me.width / 2,
            right: V.x + Me.width / 2,
            top: V.y + l(Y).top - l(Z) - Me.height,
            bottom: V.y + l(Y).top - l(Z)
          });
          const bt = Math.min(...Ze.map((Rt) => Rt.left)), jt = Math.max(...Ze.map((Rt) => Rt.right)), Zt = Math.min(...Ze.map((Rt) => Rt.top)), Sn = Math.max(...Ze.map((Rt) => Rt.bottom)), It = bt < 4 ? 4 - bt : jt > innerWidth - 4 ? innerWidth - 4 - jt : 0, Ut = Zt < 4 ? 4 - Zt : Sn > innerHeight - 4 ? innerHeight - 4 - Sn : 0;
          if (It || Ut) {
            const Rt = {
              x: Math.round(It),
              y: Math.round(Ut)
            };
            y() ? An(Rt) : D(ne, Rt, true);
            return;
          }
        }
        g.targets = [
          ...U.querySelectorAll("[data-target]")
        ].map((ze) => {
          const Me = ze.getBoundingClientRect();
          return {
            id: ze.dataset.target ?? "",
            x: Me.left - V.x,
            y: Me.top - V.y,
            w: Me.width,
            h: Me.height
          };
        });
      });
      return () => cancelAnimationFrame(Te);
    });
    let ir = false;
    function An(U) {
      ir = true;
      const V = performance.now(), Te = 180, Fe = (ze) => {
        const Me = Math.min(1, (ze - V) / Te), st = 1 - (1 - Me) ** 3;
        D(ne, {
          x: Math.round(U.x * st),
          y: Math.round(U.y * st)
        }, true);
        const Ze = l(ye);
        g && Ze && (Ye || Pt()) && D(Ie, {
          x: Ze.x + g.x,
          y: Ze.y + g.y
        }, true), Me < 1 && g ? requestAnimationFrame(Fe) : ir = false;
      };
      requestAnimationFrame(Fe);
    }
    const bn = (U, V) => {
      var _a2;
      return ((_a2 = U == null ? void 0 : U.pull) == null ? void 0 : _a2.text) && l(A) === V && l(W) ? U.pull.text(l(W)) : U == null ? void 0 : U.label;
    }, Ke = ee(() => {
      const U = l(A) && l(A) !== Gt ? ln(l(P), l(A)) : void 0, V = (U == null ? void 0 : U.pull) && l(P).shape.slices.find((ze) => {
        var _a2;
        return ze.id === ((_a2 = l(A)) == null ? void 0 : _a2.split(".")[0]);
      });
      if (!(U == null ? void 0 : U.pull) || !V) return [];
      const { step: Te, most: Fe = 1 / 0 } = U.pull;
      return Array.from({
        length: Math.max(0, Math.min(Fe, Math.floor(l(W)) + Math.ceil(120 / Te), 400) - 1)
      }, (ze, Me) => {
        const st = _e(V.direction, l($) + (Me + 1) * Te), [Ze, bt] = [
          _e(V.direction + 90, 1).x,
          _e(V.direction + 90, 1).y
        ], jt = (Me + 2) % 10 && Te < 10 ? 4 : 9;
        return {
          x1: st.x - Ze * jt,
          y1: st.y - bt * jt,
          x2: st.x + Ze * jt,
          y2: st.y + bt * jt,
          passed: Me + 2 <= l(W)
        };
      });
    }), mn = ee(() => {
      var _a2;
      const U = l(A) && l(A) !== Gt ? ln(l(P), l(A)) : void 0, V = ((_a2 = U == null ? void 0 : U.pull) == null ? void 0 : _a2.smooth) && l(P).shape.slices.find((Te) => {
        var _a3;
        return Te.id === ((_a3 = l(A)) == null ? void 0 : _a3.split(".")[0]);
      });
      return !(U == null ? void 0 : U.pull) || !V ? null : {
        a: _e(V.direction, l(ce)),
        b: _e(V.direction, l(W) <= 1 ? l(ce) + (l($) - l(ce)) * l(W) : l($) + (l(W) - 1) * U.pull.step)
      };
    });
    let Pn = K(null), gn = K(0);
    xt(() => {
      l(Wn), l(ye), l(ne);
      const U = l(Pn);
      if (!U || typeof innerWidth != "number") return;
      const V = requestAnimationFrame(() => {
        const Te = U.getBoundingClientRect(), Fe = 4, ze = Te.left - l(gn), Me = Te.right - l(gn);
        D(gn, ze < Fe ? Fe - ze : Me > innerWidth - Fe ? innerWidth - Fe - Me : 0, true);
      });
      return () => cancelAnimationFrame(V);
    });
    const $n = ee(() => {
      var _a2;
      return l(A) && l(A) !== Gt ? ((_a2 = ln(l(P), l(A))) == null ? void 0 : _a2.about) ?? "" : "";
    }), Wn = ee(() => l($n) || (l(A) ? "" : l(P).note ?? ""));
    function sr(U) {
      var _a2;
      const V = ln(l(P), U);
      !o() || !V || V.disabled || ((V.info || V.readout) && !V.submenu ? De(U) : (_a2 = e.onchoose) == null ? void 0 : _a2.call(e, U, V));
    }
    function wr(U) {
      const V = {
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
        translate: `${V[0]} ${Te[0]}`,
        origin: `${V[1]} ${Te[1]}`,
        align: ze
      };
    }
    const Wr = (U) => (U ?? "").replace(/\s*\n\s*/g, " "), vn = (U) => U ? U.submenu ? ", submenu" : U.info || U.readout ? ", information" : U.disabled ? ", unavailable" : U.radio || U.checked !== void 0 ? U.checked ? ", checked" : ", not checked" : "" : "";
    let or = K("");
    function De(U) {
      var _a2;
      const V = ln(l(P), U), Te = [
        Wr(V == null ? void 0 : V.label),
        V == null ? void 0 : V.about
      ].filter(Boolean).join(". ");
      D(or, l(or) === Te ? `${Te} ` : Te, true), (_a2 = e.onread) == null ? void 0 : _a2.call(e, U, V);
    }
    var zr = tn(), Hr = ft(zr);
    {
      var br = (U) => {
        const V = ee(() => l(ye) ?? e.at);
        var Te = Dv();
        let Fe;
        var ze = F(Te), Me = F(ze), st = F(Me), Ze = F(st);
        kt(Ze, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var bt = L(Ze);
        kt(bt, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var jt = L(bt);
        kt(jt, "", {}, {
          "stop-color": "var(--pie-shadow)"
        }), R(st), R(Me);
        var Zt = L(Me);
        {
          var Sn = (Le) => {
            var Ee = Av();
            pe(() => {
              ie(Ee, "r", l(Ue)), ie(Ee, "fill", `url(#${z})`);
            }), H(Le, Ee);
          };
          Ce(Zt, (Le) => {
            l(se) || Le(Sn);
          });
        }
        var It = L(Zt);
        {
          var Ut = (Le) => {
            var Ee = tn(), $e = ft(Ee);
            Ge($e, 17, () => l(P).shape.slices, (gt) => gt.id, (gt, zt) => {
              const _r = ee(() => l(P).items[l(zt).id]);
              var Mn = Pv();
              pe((Rn) => {
                var _a2;
                ie(Mn, "d", Rn), ie(Mn, "data-slot", l(zt).id), yt(Mn, 0, kr([
                  "hit",
                  {
                    off: !l(_r) || l(zt).enabled === false || ((_a2 = l(_r)) == null ? void 0 : _a2.disabled)
                  }
                ]), "svelte-aa7qmt");
              }, [
                () => Zl(l(P).shape, l(zt), l(fe))
              ]), be("click", Mn, () => sr(l(zt).id)), H(gt, Mn);
            }), H(Le, Ee);
          };
          Ce(It, (Le) => {
            o() && !l(se) && Le(Ut);
          });
        }
        var Rt = L(It);
        {
          var m = (Le) => {
            var Ee = Mv();
            pe(($e) => ie(Ee, "d", $e), [
              () => Zl(l(P).shape, l(we), l(Pe))
            ]), H(Le, Ee);
          };
          Ce(Rt, (Le) => {
            l(we) && !l(se) && Le(m);
          });
        }
        var Ft = L(Rt);
        Ge(Ft, 17, () => l(se) ? [] : l(G), ws, (Le, Ee) => {
          const $e = ee(() => _e(l(Ee), l(ce))), gt = ee(() => _e(l(Ee), l(Pe)));
          var zt = Rv();
          pe(() => {
            ie(zt, "x1", l($e).x), ie(zt, "y1", l($e).y), ie(zt, "x2", l(gt).x), ie(zt, "y2", l(gt).y);
          }), H(Le, zt);
        });
        var Sr = L(Ft);
        Ge(Sr, 17, () => l(Ke), ws, (Le, Ee) => {
          var $e = Cv();
          pe(() => {
            ie($e, "x1", l(Ee).x1), ie($e, "y1", l(Ee).y1), ie($e, "x2", l(Ee).x2), ie($e, "y2", l(Ee).y2), yt($e, 0, kr([
              "notch",
              {
                passed: l(Ee).passed
              }
            ]), "svelte-aa7qmt");
          }), H(Le, $e);
        });
        var Vr = L(Sr);
        {
          var sn = (Le) => {
            var Ee = Iv();
            pe(() => {
              ie(Ee, "x1", l(mn).a.x), ie(Ee, "y1", l(mn).a.y), ie(Ee, "x2", l(mn).b.x), ie(Ee, "y2", l(mn).b.y);
            }), H(Le, Ee);
          };
          Ce(Vr, (Le) => {
            l(mn) && Le(sn);
          });
        }
        var ar = L(Vr), I = L(ar);
        {
          var re = (Le) => {
            var Ee = Fv(), $e = ft(Ee), gt = L($e);
            pe(() => {
              ie($e, "cx", l(Ie).x - l(V).x), ie($e, "cy", l(Ie).y - l(V).y), ie(gt, "cx", l(Ie).x - l(V).x), ie(gt, "cy", l(Ie).y - l(V).y);
            }), H(Le, Ee);
          };
          Ce(I, (Le) => {
            l(Ie) && Le(re);
          });
        }
        R(ze);
        var Re = L(ze, 2);
        Ge(Re, 17, () => l(P).shape.slices, (Le) => Le.id, (Le, Ee) => {
          const $e = ee(() => l(P).items[l(Ee).id]);
          var gt = tn(), zt = ft(gt);
          {
            var _r = (Mn) => {
              const Rn = ee(() => {
                var _a2;
                return yv(l(Ee).direction, l(ge), (_a2 = l(P).labels) == null ? void 0 : _a2.rotate, {
                  ...k(),
                  ...l(P).labels,
                  ...l($e).layout
                });
              }), Yr = ee(() => wr(l(Rn)));
              var lr = Ov();
              let Ji;
              var Qi = F(lr);
              {
                var ao = (zn) => {
                  t(zn, () => l($e), () => l(Ee).id, () => false);
                };
                Ce(Qi, (zn) => {
                  l($e).label && zn(ao);
                });
              }
              var lo = L(Qi, 2);
              Ge(lo, 17, () => l($e).list ?? [], ws, (zn, jr, Zi) => {
                t(zn, () => l(jr), () => `${l(Ee).id}.${Zi}`, () => true);
              }), R(lr), pe(() => {
                yt(lr, 1, kr([
                  "group",
                  `flow-${l(Rn).flow}`
                ]), "svelte-aa7qmt"), Ji = kt(lr, "", Ji, {
                  left: `${l(Rn).x ?? ""}px`,
                  top: `${l(Rn).y ?? ""}px`,
                  translate: l(Yr).translate,
                  "transform-origin": l(Yr).origin,
                  "align-items": l(se) ? "stretch" : l(Yr).align,
                  transform: l(Rn).rotate ? `rotate(${l(Rn).rotate}deg)` : void 0
                });
              }), H(Mn, lr);
            };
            Ce(zt, (Mn) => {
              var _a2;
              l($e) && (l($e).label || ((_a2 = l($e).list) == null ? void 0 : _a2.length)) && Mn(_r);
            });
          }
          H(Le, gt);
        });
        var He = L(Re, 2);
        {
          var ot = (Le) => {
            var Ee = Lv();
            let $e;
            var gt = F(Ee, true);
            R(Ee), pe(() => {
              $e = kt(Ee, "", $e, {
                "--t": `${l(Y).top - l(Z)}px`
              }), oe(gt, l(P).label);
            }), H(Le, Ee);
          };
          Ce(He, (Le) => {
            w() && l(P).label && Le(ot);
          });
        }
        var Ae = L(He, 2);
        {
          var Kt = (Le) => {
            var Ee = Nv();
            let $e;
            var gt = F(Ee, true);
            R(Ee), Qt(Ee, (zt) => D(Pn, zt), () => l(Pn)), pe(() => {
              yt(Ee, 1, kr([
                "about",
                {
                  note: !l($n)
                }
              ]), "svelte-aa7qmt"), $e = kt(Ee, "", $e, {
                "--d": `${l(Y).bottom + l(Z)}px`,
                "--dw": "416px",
                "--dh": "96px",
                "--ds": `${l(gn) ?? ""}px`
              }), oe(gt, l(Wn));
            }), H(Le, Ee);
          };
          Ce(Ae, (Le) => {
            b() && l(Wn) && Le(Kt);
          });
        }
        var Ve = L(Ae, 2), Ct = F(Ve, true);
        R(Ve);
        var et = L(Ve, 2), qt = F(et, true);
        R(et), R(Te), Qt(Te, (Le) => D(te, Le), () => l(te)), pe((Le, Ee) => {
          yt(Te, 1, kr([
            "pie",
            {
              pinned: o(),
              linear: l(se)
            }
          ]), "svelte-aa7qmt"), Fe = kt(Te, Le, Fe, {
            left: `${l(V).x ?? ""}px`,
            top: `${l(V).y ?? ""}px`
          }), ie(Te, "aria-label", l(P).label ?? "Pie menu"), ie(st, "id", z), ie(st, "r", l(Ue)), ie(Ze, "stop-opacity", l(Oe)), ie(bt, "offset", l(Se) / l(Ue)), ie(bt, "stop-opacity", l(Oe)), ie(ar, "r", l(se) ? 0 : l(ce)), yt(ar, 0, kr([
            "center",
            {
              current: l(A) === Gt,
              target: l(P).shape.center.target
            }
          ]), "svelte-aa7qmt"), oe(Ct, Ee), oe(qt, l(or));
        }, [
          () => nc({
            ...e.colors,
            ...l(P).colors
          }),
          () => l(A) === Gt ? "Centre" : l(A) ? `${Wr(bn(ln(l(P), l(A)), l(A)))}${vn(ln(l(P), l(A)))}${l($n) ? `. ${l($n)}` : ""}` : ""
        ]), H(U, Te);
      };
      Ce(Hr, (U) => {
        e.at && l(O) && U(br);
      });
    }
    H(n, zr), rt();
  }
  Dt([
    "click"
  ]);
  var Uv = Dn('<rect height="1"></rect>'), Bv = Dn('<svg class="svg-pointer svelte-psqoir" data-part="pointer" aria-hidden="true" shape-rendering="crispEdges"></svg>');
  function $v(n, e) {
    nt(e, true);
    let t = lt(e, "hotX", 3, 0), r = lt(e, "hotY", 3, 0), i = lt(e, "at", 19, () => ({
      x: 0,
      y: 0
    })), o = lt(e, "scale", 3, 1), c = lt(e, "dark", 3, "#000"), d = lt(e, "light", 3, "#fff"), h = K(Tt(i().x)), f = K(Tt(i().y));
    const w = ee(() => {
      const g = [];
      return e.rows.forEach((_, M) => {
        let P = 0;
        for (; P < _.length; ) {
          const B = _[P];
          if (B !== "X" && B !== ".") {
            P++;
            continue;
          }
          let E = P;
          for (; E < _.length && _[E] === B; ) E++;
          g.push({
            x: P,
            y: M,
            w: E - P,
            dark: B === "X"
          }), P = E;
        }
      }), g;
    }), b = ee(() => Math.max(...e.rows.map((g) => g.length)));
    function y(g) {
      D(h, g.clientX, true), D(f, g.clientY, true);
    }
    var x = Bv();
    Ln("pointermove", di, y), Ln("pointerdown", di, y);
    let k;
    Ge(x, 21, () => l(w), ws, (g, _) => {
      var M = Uv();
      pe(() => {
        ie(M, "x", l(_).x), ie(M, "y", l(_).y), ie(M, "width", l(_).w), ie(M, "fill", l(_).dark ? c() : d());
      }), H(g, M);
    }), R(x), pe(() => {
      ie(x, "width", l(b) * o()), ie(x, "height", e.rows.length * o()), ie(x, "viewBox", `0 0 ${l(b) ?? ""} ${e.rows.length ?? ""}`), k = kt(x, "", k, {
        left: `${l(h) - t() * o()}px`,
        top: `${l(f) - r() * o()}px`
      });
    }), H(n, x), rt();
  }
  function ur(n) {
    const e = zi[n];
    return {
      label: e.label,
      about: e.disabled ? `${e.label}: not yet` : `${e.label}, ${za(e)}`,
      action: n,
      ...e.disabled ? {
        disabled: true
      } : {}
    };
  }
  const Wo = (n) => ((90 - n) % 360 + 360) % 360;
  function Wv() {
    const n = _s({
      count: 6,
      first: Wo(270),
      clockwise: false,
      label: "Zone"
    }, [
      "query",
      "police",
      "ind",
      "com",
      "res",
      "fire"
    ].map(ur)), e = _s({
      count: 6,
      first: Wo(270),
      clockwise: false,
      label: "Build"
    }, [
      "airport",
      "nuclear",
      "seaport",
      "park",
      "stadium",
      "coal"
    ].map(ur));
    return _s({
      count: 8,
      first: Wo(0),
      clockwise: false,
      label: "Tools"
    }, [
      ur("road"),
      ur("bulldoze"),
      {
        label: "Zone",
        about: "Zones and services: residential, commercial, industrial, police, fire, query",
        submenu: n
      },
      ur("wire"),
      ur("rail"),
      ur("chalk"),
      {
        label: "Build",
        about: "Buildings: power plants, seaport, airport, stadium, park",
        submenu: e
      },
      ur("eraser")
    ]);
  }
  const xu = [
    "road",
    "police",
    "fire"
  ], zv = {
    road: 0,
    police: 1,
    fire: 2
  }, Hv = {
    road: "Transportation",
    police: "Police",
    fire: "Fire"
  };
  let Dr = null, tr = K(false), Hi = K(0);
  function Vi() {
    var _a2;
    return ((_a2 = j.attachedSimulator) == null ? void 0 : _a2.micropolis) ?? null;
  }
  function Vv() {
    j.budgetRevision, j.totalFunds, j.cityTax;
    const n = Vi(), e = (h) => {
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
      previous: c - (l(tr) ? d : 0),
      current: c,
      auto: (n == null ? void 0 : n.autoBudget) ?? true,
      waiting: l(tr)
    };
  }
  function Tu(n) {
    Vi() && (j.poke.setCityTax(Math.max(0, Math.min(20, Math.round(n)))), mt(Hi));
  }
  function Eu(n, e) {
    const t = Vi();
    t && (t.setFundingPercent(zv[n], Math.max(0, Math.min(1, e))), mt(Hi));
  }
  function Yv(n) {
    Vi() && (j.poke.setAutoBudget(n), mt(Hi));
  }
  function jv() {
    const n = j.attachedSimulator;
    n && Dr && !Dr.wasPaused && n.setPaused(false), j.syncFromEngine();
  }
  function Au() {
    l(tr) && (D(tr, false), j.clearBudgetModalRequest(), jv(), Dr = null, mt(Hi));
  }
  function qv() {
    if (!(!l(tr) || !Dr)) {
      Tu(Dr.tax);
      for (const n of xu) Eu(n, Dr.percents[n]);
      Au();
    }
  }
  function Gv() {
    const n = Vi(), e = j.attachedSimulator;
    !n || !e || (l(tr) || (Dr = {
      tax: n.cityTax,
      percents: {
        road: n.roadPercent,
        police: n.policePercent,
        fire: n.firePercent
      },
      wasPaused: e.paused
    }), D(tr, true), queueMicrotask(() => {
      l(tr) && (e.setPaused(true), j.syncFromEngine());
    }), mt(Hi));
  }
  function Xv() {
    return j.registerBudgetWait(Gv), () => j.registerBudgetWait(null);
  }
  function Kv() {
    return l(tr);
  }
  const Jv = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  }), Pu = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  }), hr = (n) => (n < 0 ? "-$" : "$") + Jv.format(Math.abs(n)), Sa = (n) => Pu.format(n), rc = (n) => (n > 0 ? "+" : "") + Pu.format(n), Qv = [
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
  ], qa = (n, e) => `${Qv[n] ?? ""} ${e}`;
  var Zv = J('<p class="waiting svelte-16u5g1o" role="status">The year is waiting for its budget.</p>'), ey = J('<div class="service indent svelte-16u5g1o"><label class="slider svelte-16u5g1o"><span class="name svelte-16u5g1o"> </span> <input type="range" min="0" max="100" step="1" class="svelte-16u5g1o"/> <span class="num svelte-16u5g1o"> </span></label> <div class="detail svelte-16u5g1o"> </div></div>'), ty = J('<button type="button" class="svelte-16u5g1o">Cancel</button>'), ny = J('<div data-panel-body="budget"><!> <section class="group"><h3 class="group-title">Taxes</h3> <label class="slider indent svelte-16u5g1o"><span class="name svelte-16u5g1o">Tax rate:</span> <input type="range" min="0" max="20" step="1" class="svelte-16u5g1o"/> <span class="num svelte-16u5g1o"> </span></label></section> <section class="group"><h3 class="group-title">Funding</h3> <!></section> <section class="group"><h3 class="group-title">This year</h3> <dl class="rows"><dt>Taxes collected</dt> <dd> </dd> <dt>Cash flow</dt> <dd> </dd> <dt>Previous funds</dt> <dd> </dd> <dt>Current funds</dt> <dd> </dd></dl></section> <div class="controls svelte-16u5g1o"><label class="check svelte-16u5g1o"><input type="checkbox"/> Auto-budget</label> <label class="check svelte-16u5g1o"><input type="checkbox"/> Pause</label></div> <div class="actions svelte-16u5g1o"><!> <button type="button" class="continue svelte-16u5g1o"> </button></div></div>');
  function ry(n, e) {
    nt(e, true);
    const t = ee(Vv), r = ee(() => j.simPaused), i = () => void At.dispatch("sim.toggle-pause", {
      source: "panel"
    });
    function o() {
      l(t).waiting && Au(), j.simPaused && i();
    }
    var c = ny(), d = F(c);
    {
      var h = (Y) => {
        var _e = Zv();
        H(Y, _e);
      };
      Ce(d, (Y) => {
        l(t).waiting && Y(h);
      });
    }
    var f = L(d, 2), w = L(F(f), 2), b = L(F(w), 2);
    Bt(b);
    var y = L(b, 2), x = F(y);
    R(y), R(w), R(f);
    var k = L(f, 2), g = L(F(k), 2);
    Ge(g, 16, () => xu, (Y) => Y, (Y, _e) => {
      const G = ee(() => l(t)[_e]);
      var we = ey(), z = F(we), le = F(z), me = F(le);
      R(le);
      var de = L(le, 2);
      Bt(de);
      var Xe = L(de, 2), qe = F(Xe);
      R(Xe), R(z);
      var it = L(z, 2), Be = F(it);
      R(it), R(we), pe((q, ne, ye, Ie) => {
        oe(me, `${Hv[_e] ?? ""}:`), Ur(de, q), oe(qe, `${ne ?? ""}%`), oe(Be, `${ye ?? ""} of ${Ie ?? ""} requested`);
      }, [
        () => Math.round(l(G).percent * 100),
        () => Math.round(l(G).percent * 100),
        () => hr(l(G).granted),
        () => hr(l(G).requested)
      ]), be("input", de, (q) => Eu(_e, Number(q.currentTarget.value) / 100)), H(Y, we);
    }), R(k);
    var _ = L(k, 2), M = L(F(_), 2), P = L(F(M), 2), B = F(P, true);
    R(P);
    var E = L(P, 4);
    let A;
    var O = F(E, true);
    R(E);
    var W = L(E, 4), $ = F(W, true);
    R(W);
    var Q = L(W, 4), te = F(Q, true);
    R(Q), R(M), R(_);
    var ge = L(_, 2), fe = F(ge), ce = F(fe);
    Bt(ce), kn(), R(fe);
    var Pe = L(fe, 2), Se = F(Pe);
    Bt(Se), kn(), R(Pe), R(ge);
    var Ue = L(ge, 2), Oe = F(Ue);
    {
      var Z = (Y) => {
        var _e = ty();
        be("click", _e, function(...G) {
          qv == null ? void 0 : qv.apply(this, G);
        }), H(Y, _e);
      };
      Ce(Oe, (Y) => {
        l(t).waiting && Y(Z);
      });
    }
    var se = L(Oe, 2), ve = F(se, true);
    R(se), R(Ue), R(c), pe((Y, _e, G, we) => {
      Ur(b, l(t).tax), oe(x, `${l(t).tax ?? ""}%`), oe(B, Y), A = yt(E, 1, "", null, A, {
        negative: l(t).cashFlow < 0,
        positive: l(t).cashFlow > 0
      }), oe(O, _e), oe($, G), oe(te, we), yn(ce, l(t).auto), yn(Se, l(r)), se.disabled = !l(r) && !l(t).waiting, oe(ve, l(t).waiting ? "Accept and continue" : "Continue");
    }, [
      () => hr(l(t).collected),
      () => hr(l(t).cashFlow),
      () => hr(l(t).previous),
      () => hr(l(t).current)
    ]), be("input", b, (Y) => Tu(Number(Y.currentTarget.value))), be("change", ce, (Y) => Yv(Y.currentTarget.checked)), be("change", Se, i), be("click", se, o), H(n, c), rt();
  }
  Dt([
    "input",
    "change",
    "click"
  ]);
  const ai = "/tmp/micropolis-scratch.cty";
  function Mu(n) {
    const e = n.FS;
    if (!e) throw new Error("the engine was built without its file system exported (makefile EXPORTED_RUNTIME_METHODS)");
    try {
      e.mkdir("/tmp");
    } catch {
    }
    return e;
  }
  function _a(n, e) {
    const t = Mu(n);
    if (!e.saveFile(ai)) throw new Error("the engine could not save the city");
    const r = t.readFile(ai).slice();
    return t.unlink(ai), r;
  }
  function ka(n, e, t) {
    const r = Mu(n);
    r.writeFile(ai, t);
    const i = e.loadCity(ai);
    return r.unlink(ai), i;
  }
  const iy = "micropolis", Ds = "cities";
  function sy() {
    return new Promise((n, e) => {
      const t = indexedDB.open(iy, 1);
      t.onupgradeneeded = () => {
        t.result.objectStoreNames.contains(Ds) || t.result.createObjectStore(Ds, {
          keyPath: "id"
        });
      }, t.onsuccess = () => n(t.result), t.onerror = () => e(t.error);
    });
  }
  async function Qs(n, e) {
    const t = await sy();
    try {
      return await new Promise((r, i) => {
        const o = e(t.transaction(Ds, n).objectStore(Ds));
        o.onsuccess = () => r(o.result), o.onerror = () => i(o.error);
      });
    } finally {
      t.close();
    }
  }
  async function oy() {
    return (await Qs("readonly", (e) => e.getAll())).map(({ bytes: e, ...t }) => t).sort((e, t) => t.savedAt - e.savedAt);
  }
  async function ay(n) {
    const e = {
      ...n,
      id: n.id ?? crypto.randomUUID(),
      savedAt: Date.now()
    };
    await Qs("readwrite", (i) => i.put(e));
    const { bytes: t, ...r } = e;
    return r;
  }
  async function ic(n) {
    return Qs("readonly", (e) => e.get(n));
  }
  async function ly(n) {
    await Qs("readwrite", (e) => e.delete(n));
  }
  function sc(n, e) {
    const t = URL.createObjectURL(new Blob([
      n
    ], {
      type: "application/octet-stream"
    })), r = document.createElement("a");
    r.href = t, r.download = e, r.click(), setTimeout(() => URL.revokeObjectURL(t), 1e3);
  }
  const oc = (n) => `${n.trim().replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "city"}.cty`;
  var cy = J('<li class="svelte-1m9rd6u"><button type="button" class="open svelte-1m9rd6u"><span class="city-name svelte-1m9rd6u"> </span> <span class="facts svelte-1m9rd6u"> </span></button> <span class="actions svelte-1m9rd6u"><button type="button" class="svelte-1m9rd6u">\u2913</button> <button type="button" class="svelte-1m9rd6u">\xD7</button></span></li>'), uy = J('<ul class="saved svelte-1m9rd6u"></ul>'), dy = J('<p class="none">No cities saved yet.</p>'), fy = J("<option> </option>"), hy = J("<option> </option>"), py = J('<option>Load scenario or city\u2026</option><optgroup label="Scenarios"></optgroup><hr/><optgroup label="Cities"></optgroup>', 1), my = J('<p class="note svelte-1m9rd6u" role="status"> </p>'), gy = J('<div data-panel-body="city"><section class="group"><h3 class="group-title">This city</h3> <div class="indent stack svelte-1m9rd6u"><label class="name-row svelte-1m9rd6u"><span>Name:</span> <input type="text" class="svelte-1m9rd6u"/></label> <div class="buttons svelte-1m9rd6u"><button type="button" class="primary svelte-1m9rd6u">Save in browser</button> <button type="button" class="svelte-1m9rd6u">Download</button> <button type="button" class="svelte-1m9rd6u">Open file\u2026</button></div> <input type="file" accept=".cty,application/octet-stream" hidden=""/></div></section> <section class="group"><h3 class="group-title">Saved in this browser</h3> <!></section> <section class="group"><h3 class="group-title">Start over</h3> <div class="indent stack svelte-1m9rd6u"><select aria-label="Load scenario or city" class="svelte-1m9rd6u"><!></select> <button type="button" class="svelte-1m9rd6u">New random city</button></div></section> <!></div>');
  function vy(n, e) {
    nt(e, true);
    let t = K(Tt([])), r = K(""), i = K(null), o = K(null), c = K("");
    const d = () => j.attachedSimulator, h = ee(() => {
      var _a2;
      return (((_a2 = d()) == null ? void 0 : _a2.cityFileNames) ?? []).map((z) => {
        const le = z.split("/").pop().replace(/\.cty$/, ""), me = le.startsWith("scenario_"), de = le.replace(/^scenario_/, "").replace(/_/g, " ").replace(/\b\w/g, (Xe) => Xe.toUpperCase());
        return {
          path: z,
          name: de,
          scenario: me
        };
      }).sort((z, le) => Number(le.scenario) - Number(z.scenario) || z.name.localeCompare(le.name));
    }), f = ee(() => l(h).filter((z) => z.scenario)), w = ee(() => l(h).filter((z) => !z.scenario));
    async function b() {
      try {
        D(t, await oy(), true);
      } catch {
        D(i, "This browser will not keep cities.");
      }
    }
    yr(() => {
      b(), D(r, j.cityName || "", true);
    });
    function y(z, le) {
      const me = d();
      me && (le && me.micropolis && me.micropolis.setCityName(le), me.syncMapViews(), me.render(), j.syncFromEngine(), j.poke.bumpMap(), D(r, j.cityName || l(r), true), D(i, `Loaded ${z}.`));
    }
    async function x() {
      const z = d();
      if (!(z == null ? void 0 : z.micropolis) || !z.micropolisengine) return;
      const le = z.micropolis, me = l(r).trim() || j.cityName || "My City";
      await ay({
        name: me,
        year: j.cityYear,
        month: j.cityMonth,
        population: Number(le.cityPop),
        funds: Number(le.totalFunds),
        bytes: _a(z.micropolisengine, le)
      }), D(i, `Saved ${me} in this browser.`), await b();
    }
    async function k(z) {
      const le = d(), me = await ic(z);
      !(le == null ? void 0 : le.micropolis) || !le.micropolisengine || !me || (ka(le.micropolisengine, le.micropolis, me.bytes) ? y(me.name, me.name) : D(i, `Could not load ${me.name}.`));
    }
    async function g(z) {
      const le = await ic(z);
      le && sc(le.bytes, oc(le.name));
    }
    async function _(z) {
      await ly(z), await b();
    }
    function M() {
      const z = d();
      !(z == null ? void 0 : z.micropolis) || !z.micropolisengine || sc(_a(z.micropolisengine, z.micropolis), oc(l(r) || j.cityName || "city"));
    }
    async function P(z) {
      const le = d();
      if (!z || !(le == null ? void 0 : le.micropolis) || !le.micropolisengine) return;
      const me = new Uint8Array(await z.arrayBuffer());
      ka(le.micropolisengine, le.micropolis, me) ? y(z.name, z.name.replace(/\.cty$/i, "").replace(/[_-]+/g, " ")) : D(i, `${z.name} is not a city file.`);
    }
    function B(z) {
      const le = d();
      if (!(le == null ? void 0 : le.micropolis) || !z) return;
      const me = l(h).find((Xe) => Xe.path === z), de = me ? me.scenario ? `the ${me.name} scenario` : me.name : z;
      le.micropolis.loadCity(z) ? y(de, me == null ? void 0 : me.name) : D(i, `Could not load ${z}.`), D(c, "");
    }
    async function E() {
      await At.dispatch("city.generate-random", {
        source: "panel"
      }), y("a new random city");
    }
    var A = gy(), O = F(A), W = L(F(O), 2), $ = F(W), Q = L(F($), 2);
    Bt(Q), R($);
    var te = L($, 2), ge = F(te), fe = L(ge, 2), ce = L(fe, 2);
    R(te);
    var Pe = L(te, 2);
    Qt(Pe, (z) => D(o, z), () => l(o)), R(W), R(O);
    var Se = L(O, 2), Ue = L(F(Se), 2);
    {
      var Oe = (z) => {
        var le = uy();
        Ge(le, 21, () => l(t), (me) => me.id, (me, de) => {
          var Xe = cy(), qe = F(Xe), it = F(qe), Be = F(it, true);
          R(it);
          var q = L(it, 2), ne = F(q);
          R(q), R(qe);
          var ye = L(qe, 2), Ie = F(ye), Je = L(Ie, 2);
          R(ye), R(Xe), pe((Ye, he, Pt) => {
            ie(qe, "title", `Load ${l(de).name ?? ""}`), oe(Be, l(de).name), oe(ne, `${Ye ?? ""} \xB7 pop. ${he ?? ""} \xB7 ${Pt ?? ""}`), ie(Ie, "title", `Download ${l(de).name ?? ""}`), ie(Ie, "aria-label", `Download ${l(de).name ?? ""}`), ie(Je, "title", `Forget ${l(de).name ?? ""}`), ie(Je, "aria-label", `Forget ${l(de).name ?? ""}`);
          }, [
            () => qa(l(de).month, l(de).year),
            () => Sa(l(de).population),
            () => hr(l(de).funds)
          ]), be("click", qe, () => k(l(de).id)), be("click", Ie, () => g(l(de).id)), be("click", Je, () => _(l(de).id)), H(me, Xe);
        }), R(le), H(z, le);
      }, Z = (z) => {
        var le = dy();
        H(z, le);
      };
      Ce(Ue, (z) => {
        l(t).length ? z(Oe) : z(Z, -1);
      });
    }
    R(Se);
    var se = L(Se, 2), ve = L(F(se), 2), Y = F(ve);
    Th(Y, () => {
      var z = F(Y), le = py(), me = ft(le);
      me.value = me.__value = "";
      var de = L(me);
      Ge(de, 21, () => l(f), (qe) => qe.path, (qe, it) => {
        var Be = fy(), q = F(Be, true);
        R(Be);
        var ne = {};
        pe(() => {
          oe(q, l(it).name), ne !== (ne = l(it).path) && (Be.value = (Be.__value = l(it).path) ?? "");
        }), H(qe, Be);
      }), R(de);
      var Xe = L(de, 2);
      Ge(Xe, 21, () => l(w), (qe) => qe.path, (qe, it) => {
        var Be = hy(), q = F(Be, true);
        R(Be);
        var ne = {};
        pe(() => {
          oe(q, l(it).name), ne !== (ne = l(it).path) && (Be.value = (Be.__value = l(it).path) ?? "");
        }), H(qe, Be);
      }), R(Xe), H(z, le);
    });
    var _e = L(Y, 2);
    R(ve), R(se);
    var G = L(se, 2);
    {
      var we = (z) => {
        var le = my(), me = F(le, true);
        R(le), pe(() => oe(me, l(i))), H(z, le);
      };
      Ce(G, (z) => {
        l(i) && z(we);
      });
    }
    R(A), pe(() => ie(Q, "placeholder", j.cityName || "My City")), Eh(Q, () => l(r), (z) => D(r, z)), be("click", ge, x), be("click", fe, M), be("click", ce, () => {
      var _a2;
      return (_a2 = l(o)) == null ? void 0 : _a2.click();
    }), be("change", Pe, (z) => {
      var _a2;
      return P((_a2 = z.currentTarget.files) == null ? void 0 : _a2[0]);
    }), be("change", Y, () => B(l(c))), Uc(Y, () => l(c), (z) => D(c, z)), be("click", _e, E), H(n, A), rt();
  }
  Dt([
    "click",
    "change"
  ]);
  const li = {
    helicopter: 2,
    monster: 5,
    tornado: 6
  }, yy = {
    21: li.monster,
    22: li.tornado,
    41: li.helicopter
  }, wy = (n) => yy[n.index] ?? null, Ei = () => j.messageLog.filter((n) => n.important), Er = Tt({
    at: null
  }), Mr = {
    get list() {
      return Ei();
    },
    get index() {
      const n = Ei().length;
      return Er.at === null ? n - 1 : Math.min(Er.at, n - 1);
    },
    get current() {
      return Ei()[this.index] ?? null;
    },
    get following() {
      return Er.at === null;
    },
    previous() {
      const n = this.index;
      n > 0 && (Er.at = n - 1);
    },
    next() {
      const n = this.index, e = Ei().length;
      Er.at = n + 1 >= e - 1 ? null : n + 1;
    },
    newest() {
      Er.at = null;
    },
    show(n) {
      const e = Ei();
      for (let t = e.length - 1; t >= 0; t--) if (e[t].index === n) return Er.at = t === e.length - 1 ? null : t, true;
      return false;
    }
  }, Ru = [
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
  ], by = (n) => typeof n == "string" && Ru.includes(n), Cu = "micropolis-stack", Iu = 220, Sy = 640;
  function xa() {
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
  function _y(n) {
    const e = xa();
    if (!n || typeof n != "object") return e;
    const t = n;
    if (t.format !== "micropolis-stack") return e;
    const r = /* @__PURE__ */ new Set(), i = [];
    for (const o of Array.isArray(t.entries) ? t.entries : []) {
      if (!o || !by(o.panel) || r.has(o.panel)) continue;
      r.add(o.panel);
      const c = typeof o.height == "number" ? Ou(o.height) : void 0;
      i.push(c === void 0 ? {
        panel: o.panel,
        open: !!o.open
      } : {
        panel: o.panel,
        open: !!o.open,
        height: c
      });
    }
    for (const o of Ru) r.has(o) || i.push({
      panel: o,
      open: false
    });
    return {
      ...e,
      name: typeof t.name == "string" ? t.name : e.name,
      shown: typeof t.shown == "boolean" ? t.shown : e.shown,
      width: typeof t.width == "number" ? Fu(t.width) : e.width,
      entries: i
    };
  }
  const Fu = (n) => Math.round(Math.max(Iu, Math.min(Sy, n))), ky = 40, xy = 2e3, Ou = (n) => Math.round(Math.max(ky, Math.min(xy, n)));
  function Ty() {
    var _a2;
    try {
      const n = (_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Cu);
      return n ? _y(JSON.parse(n)) : xa();
    } catch {
      return xa();
    }
  }
  const dt = Tt(Ty()), Us = Tt({
    panel: null,
    at: 0
  });
  function mi() {
    var _a2;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem(Cu, JSON.stringify(dt));
    } catch {
    }
  }
  function Ga(n) {
    return dt.entries.find((e) => e.panel === n);
  }
  function Bs(n, e) {
    const t = Ga(n);
    t && (t.open = e, mi());
  }
  function Ey(n) {
    const e = Ga(n);
    e && Bs(n, !e.open);
  }
  function Ta(n, e) {
    const t = dt.entries.findIndex((r) => r.panel === n);
    if (t < 0) return -1;
    for (let r = t + e; r >= 0 && r < dt.entries.length; r += e) if (dt.entries[r].open) return r;
    return -1;
  }
  function ac(n, e) {
    const t = dt.entries.findIndex((o) => o.panel === n), r = Ta(n, e);
    if (t < 0 || r < 0) return;
    const [i] = dt.entries.splice(t, 1);
    dt.entries.splice(r, 0, i), mi();
  }
  function zo(n, e) {
    const t = Ga(n);
    t && (e === null ? delete t.height : t.height = Ou(e), mi());
  }
  function lc(n, e) {
    const t = dt.entries.findIndex((i) => i.panel === n);
    if (t < 0) return;
    const [r] = dt.entries.splice(t, 1);
    e === "top" ? dt.entries.unshift(r) : dt.entries.push(r), mi();
  }
  function cc(n) {
    dt.shown = n, mi();
  }
  function uc(n) {
    dt.width = Fu(n), mi();
  }
  function $s(n) {
    dt.shown = true, Bs(n, true), Us.panel = n, Us.at = Date.now();
  }
  var Ay = J('<button type="button" class="svelte-1dqtq2z"> </button>'), Py = J('<div data-panel-body="disasters"><section class="group"><h3 class="group-title">Make one happen</h3> <div class="indent buttons svelte-1dqtq2z"></div></section> <label class="check svelte-1dqtq2z"><input type="checkbox"/> Disasters also happen on their own</label></div>');
  function My(n, e) {
    nt(e, true);
    const t = ee(() => {
      var _a2;
      j.optionsRevision;
      const b = (_a2 = j.attachedSimulator) == null ? void 0 : _a2.micropolis;
      return b ? fu.disasters.get(b) : false;
    }), r = {
      monster: 21,
      tornado: 22
    };
    async function i(b) {
      var _a2;
      const y = await At.dispatch(`disaster.${b}`, {
        source: "panel"
      });
      if (y.handled === false) {
        if ((_a2 = y.data) == null ? void 0 : _a2.busy) {
          Zp(), r[b] !== void 0 && Mr.show(r[b]) && $s("notice"), vt.setLastToolFeedback(y.message ?? null);
          return;
        }
        y.message && (iu(), vt.setLastToolFeedback(y.message));
      }
    }
    async function o(b) {
      await At.dispatch("options.set", {
        source: "panel",
        args: {
          option: "disasters",
          on: b
        }
      }), j.bumpOptions();
    }
    var c = Py(), d = F(c), h = L(F(d), 2);
    Ge(h, 21, () => hu, (b) => b.id, (b, y) => {
      var x = Ay(), k = F(x, true);
      R(x), pe(() => oe(k, l(y).label)), be("click", x, () => i(l(y).id)), H(b, x);
    }), R(h), R(d);
    var f = L(d, 2), w = F(f);
    Bt(w), kn(), R(f), R(c), pe(() => yn(w, l(t))), be("change", w, (b) => o(b.currentTarget.checked)), H(n, c), rt();
  }
  Dt([
    "click",
    "change"
  ]);
  var Ry = J('<label class="check svelte-1kbrrw1"><input type="checkbox"/> <span> </span></label>'), Cy = J("<option> </option>"), Iy = J('<label class="check svelte-1kbrrw1"><input type="radio" name="game-level"/> </label>'), Fy = J('<div data-panel-body="options"><section class="group"><h3 class="group-title">Options</h3> <div class="indent list svelte-1kbrrw1"></div></section> <section class="group"><h3 class="group-title">Tile set</h3> <div class="indent"><select aria-label="Tile set" class="svelte-1kbrrw1"></select> <span class="keys svelte-1kbrrw1"><kbd class="svelte-1kbrrw1">-</kbd> <kbd class="svelte-1kbrrw1">=</kbd></span></div></section> <section class="group"><h3 class="group-title">Game level</h3> <div class="indent levels svelte-1kbrrw1" role="radiogroup" aria-label="Game level"></div></section></div>');
  function Oy(n, e) {
    nt(e, true);
    const t = ee(() => {
      var _a2;
      j.optionsRevision, j.gameLevel;
      const k = (_a2 = j.attachedSimulator) == null ? void 0 : _a2.micropolis;
      return {
        on: Object.fromEntries(Os.map((g) => [
          g.id,
          k ? g.get(k) : false
        ])),
        level: j.gameLevel
      };
    });
    async function r(k, g) {
      await At.dispatch("options.set", {
        source: "panel",
        args: {
          option: k,
          on: g
        }
      }), j.bumpOptions();
    }
    async function i(k) {
      await At.dispatch("options.level", {
        source: "panel",
        args: {
          level: k.toLowerCase()
        }
      }), j.syncFromEngine();
    }
    var o = Fy(), c = F(o), d = L(F(c), 2);
    Ge(d, 21, () => Os, (k) => k.id, (k, g) => {
      var _ = Ry(), M = F(_);
      Bt(M);
      var P = L(M, 2), B = F(P, true);
      R(P), R(_), pe(() => {
        ie(_, "title", l(g).about), yn(M, l(t).on[l(g).id]), oe(B, l(g).label);
      }), be("change", M, (E) => r(l(g).id, E.currentTarget.checked)), H(k, _);
    }), R(d), R(c);
    var h = L(c, 2), f = L(F(h), 2), w = F(f);
    Ge(w, 21, () => Hn, (k) => k.id, (k, g) => {
      var _ = Cy(), M = F(_, true);
      R(_);
      var P = {};
      pe(() => {
        oe(M, l(g).label), P !== (P = l(g).id) && (_.value = (_.__value = l(g).id) ?? "");
      }), H(k, _);
    }), R(w);
    var b;
    Da(w), kn(2), R(f), R(h);
    var y = L(h, 2), x = L(F(y), 2);
    Ge(x, 21, () => ma, (k) => k.value, (k, g) => {
      var _ = Iy(), M = F(_);
      Bt(M);
      var P = L(M);
      R(_), pe(() => {
        yn(M, l(t).level === l(g).value), oe(P, ` ${l(g).label ?? ""}`);
      }), be("change", M, () => i(l(g).label)), H(k, _);
    }), R(x), R(y), R(o), pe(() => {
      var _a2, _b2, _c2;
      b !== (b = (_a2 = Hn[j.tileSet]) == null ? void 0 : _a2.id) && (w.value = (w.__value = (_b2 = Hn[j.tileSet]) == null ? void 0 : _b2.id) ?? "", Vs(w, (_c2 = Hn[j.tileSet]) == null ? void 0 : _c2.id));
    }), be("change", w, (k) => void At.dispatch("tile-set.set", {
      source: "panel",
      args: {
        set: k.currentTarget.value
      }
    })), H(n, o), rt();
  }
  Dt([
    "change"
  ]);
  var Ly = J("<span> </span>"), Ny = J('<div data-panel-body="speed"><section class="group"><h3 class="group-title">Speed</h3> <label class="indent speed svelte-pp38xc"><span class="name"> </span> <span class="rate svelte-pp38xc" title="Simulation steps a second"> </span> <kbd title="Its key" class="svelte-pp38xc"> </kbd> <input type="range" min="0" step="1" class="svelte-pp38xc"/> <span class="notches svelte-pp38xc" aria-hidden="true"></span></label></section> <label class="pause svelte-pp38xc"><input type="checkbox"/> Pause <kbd class="svelte-pp38xc">0</kbd></label></div>');
  function Dy(n, e) {
    nt(e, true);
    const t = ee(() => js(j.speedId)), r = ee(() => Rr.indexOf(l(t))), i = (B) => {
      const E = Rr[B];
      E && E.id !== j.speedId && At.dispatch(`sim.speed.${E.id}`, {
        source: "panel"
      });
    }, o = () => void At.dispatch("sim.toggle-pause", {
      source: "panel"
    });
    var c = Ny(), d = F(c), h = L(F(d), 2), f = F(h), w = F(f, true);
    R(f);
    var b = L(f, 2), y = F(b);
    R(b);
    var x = L(b, 2), k = F(x, true);
    R(x);
    var g = L(x, 2);
    Bt(g);
    var _ = L(g, 2);
    Ge(_, 23, () => Rr, (B) => B.id, (B, E, A) => {
      var O = Ly();
      let W;
      var $ = F(O, true);
      R(O), pe(() => {
        ie(O, "title", l(E).label), W = yt(O, 1, "svelte-pp38xc", null, W, {
          on: l(A) === l(r)
        }), oe($, l(E).key);
      }), H(B, O);
    }), R(_), R(h), R(d);
    var M = L(d, 2), P = F(M);
    Bt(P), kn(2), R(M), R(c), pe((B) => {
      oe(w, l(t).label), oe(y, `${B ?? ""} steps/s`), oe(k, l(t).key), ie(g, "max", Rr.length - 1), Ur(g, l(r)), ie(g, "aria-valuetext", l(t).label), yn(P, j.simPaused);
    }, [
      () => Math.round(Bc(l(t)))
    ]), be("input", g, (B) => i(Number(B.currentTarget.value))), be("change", P, o), H(n, c), rt();
  }
  Dt([
    "input",
    "change"
  ]);
  const Uy = [
    "Crime",
    "Pollution",
    "Housing costs",
    "Taxes",
    "Traffic",
    "Unemployment",
    "Fires"
  ], By = [
    "Village",
    "Town",
    "City",
    "Capital",
    "Metropolis",
    "Megalopolis"
  ], $y = [
    "Easy",
    "Medium",
    "Hard"
  ], dc = (n) => (n == null ? void 0 : n.value) ?? Number(n);
  function Wy() {
    var _a2;
    j.evaluationRevision, j.cityPop, j.cityScore;
    const n = ((_a2 = j.attachedSimulator) == null ? void 0 : _a2.micropolis) ?? null;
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
        name: Uy[o] ?? `Problem ${o}`,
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
      cityClass: By[dc(n.cityClass)] ?? "",
      gameLevel: $y[dc(n.gameLevel)] ?? "",
      score: n.cityScore,
      scoreChange: n.cityScoreDelta
    };
  }
  var zy = J("<dt> </dt> <dd> </dd>", 1), Hy = J('<dl class="rows"></dl>'), Vy = J('<p class="none">No complaints yet.</p>'), Yy = J('<div data-panel-body="evaluation"><section class="group"><h3 class="group-title">Public opinion</h3> <p class="question indent">Is the mayor doing a good job?</p> <dl class="rows"><dt>Yes</dt> <dd> </dd> <dt>No</dt> <dd> </dd></dl></section> <section class="group"><h3 class="group-title">Worst problems</h3> <!></section> <section class="group"><h3 class="group-title">Statistics</h3> <dl class="rows"><dt>Population</dt> <dd> </dd> <dt>Net migration</dt> <dd> </dd> <dt>Assessed value</dt> <dd> </dd> <dt>Category</dt> <dd> </dd> <dt>Game level</dt> <dd> </dd></dl></section> <section class="group"><h3 class="group-title">Score</h3> <dl class="rows"><dt>Overall</dt> <dd> </dd> <dt>Annual change</dt> <dd> </dd></dl></section></div>');
  function jy(n, e) {
    nt(e, true);
    const t = ee(Wy);
    var r = Yy(), i = F(r), o = L(F(i), 4), c = L(F(o), 2), d = F(c);
    R(c);
    var h = L(c, 4), f = F(h);
    R(h), R(o), R(i);
    var w = L(i, 2), b = L(F(w), 2);
    {
      var y = (Z) => {
        var se = Hy();
        Ge(se, 21, () => l(t).problems, (ve) => ve.name, (ve, Y) => {
          var _e = zy(), G = ft(_e), we = F(G, true);
          R(G);
          var z = L(G, 2), le = F(z);
          R(z), pe(() => {
            oe(we, l(Y).name), oe(le, `${l(Y).percent ?? ""}%`);
          }), H(ve, _e);
        }), R(se), H(Z, se);
      }, x = (Z) => {
        var se = Vy();
        H(Z, se);
      };
      Ce(b, (Z) => {
        l(t).problems.length ? Z(y) : Z(x, -1);
      });
    }
    R(w);
    var k = L(w, 2), g = L(F(k), 2), _ = L(F(g), 2), M = F(_, true);
    R(_);
    var P = L(_, 4);
    let B;
    var E = F(P, true);
    R(P);
    var A = L(P, 4), O = F(A, true);
    R(A);
    var W = L(A, 4), $ = F(W, true);
    R(W);
    var Q = L(W, 4), te = F(Q, true);
    R(Q), R(g), R(k);
    var ge = L(k, 2), fe = L(F(ge), 2), ce = L(F(fe), 2), Pe = F(ce, true);
    R(ce);
    var Se = L(ce, 4);
    let Ue;
    var Oe = F(Se, true);
    R(Se), R(fe), R(ge), R(r), pe((Z, se, ve, Y, _e) => {
      oe(d, `${l(t).yes ?? ""}%`), oe(f, `${l(t).no ?? ""}%`), oe(M, Z), B = yt(P, 1, "", null, B, {
        positive: l(t).migration > 0,
        negative: l(t).migration < 0
      }), oe(E, se), oe(O, ve), oe($, l(t).cityClass), oe(te, l(t).gameLevel), oe(Pe, Y), Ue = yt(Se, 1, "", null, Ue, {
        positive: l(t).scoreChange > 0,
        negative: l(t).scoreChange < 0
      }), oe(Oe, _e);
    }, [
      () => Sa(l(t).population),
      () => rc(l(t).migration),
      () => hr(l(t).assessedValue),
      () => Sa(l(t).score),
      () => rc(l(t).scoreChange)
    ]), H(n, r), rt();
  }
  const Ea = [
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
  ], qy = {
    ten: "10 years",
    "hundred-twenty": "120 years"
  }, Gy = {
    ten: 0,
    "hundred-twenty": 1
  }, fc = [
    "res",
    "com",
    "ind"
  ];
  function Xy(n) {
    var _a2;
    j.historyRevision, j.cityTime;
    const e = ((_a2 = j.attachedSimulator) == null ? void 0 : _a2.micropolis) ?? null;
    if (!e) return [];
    const t = /* @__PURE__ */ new Map();
    for (const o of Ea) {
      const c = e.getHistorySeries(o.type, Gy[n]);
      t.set(o.id, c.slice().reverse());
    }
    const r = Math.max(...fc.flatMap((o) => t.get(o))), i = r > 128 ? 128 / r : 1;
    return Ea.map((o) => {
      const c = fc.includes(o.id) ? i : 1;
      return {
        info: o,
        values: t.get(o.id).map((d) => Math.max(0, Math.min(255, d * c)) / 256)
      };
    });
  }
  var Ky = J('<label class="svelte-13wj123"><input type="radio" name="graph-scale"/> </label>'), Jy = Dn('<line x1="0" stroke="#a0a0a0" stroke-width="0.5" vector-effect="non-scaling-stroke"></line>'), Qy = Dn('<polyline fill="none" stroke-width="2" vector-effect="non-scaling-stroke"></polyline>'), Zy = J('<label class="key svelte-13wj123"><input type="checkbox"/> <span class="swatch svelte-13wj123"></span> </label>'), e0 = J('<div class="graph svelte-13wj123" data-panel-body="graph"><div class="scales svelte-13wj123" role="radiogroup" aria-label="Time span"></div> <svg preserveAspectRatio="none" role="img" aria-label="City history graph" class="svelte-13wj123"><rect fill="#bfbfbf"></rect><!><!></svg> <div class="legend svelte-13wj123"></div></div>');
  function t0(n, e) {
    nt(e, true);
    let t = K("ten"), r = Tt({
      res: true,
      com: true,
      ind: true,
      money: true,
      crime: true,
      pollution: true
    });
    const i = ee(() => Xy(l(t))), o = 240, c = 128;
    function d(g) {
      const _ = g.length > 1 ? o / (g.length - 1) : o;
      return g.map((M, P) => `${(P * _).toFixed(1)},${(c - M * c).toFixed(1)}`).join(" ");
    }
    var h = e0(), f = F(h);
    Ge(f, 21, () => Object.entries(qy), ([g, _]) => g, (g, _) => {
      var M = ee(() => ch(l(_), 2));
      let P = () => l(M)[0], B = () => l(M)[1];
      var E = Ky(), A = F(E);
      Bt(A);
      var O = L(A);
      R(E), pe(() => {
        Ur(A, P()), yn(A, l(t) === P()), oe(O, ` ${B() ?? ""}`);
      }), be("change", A, () => D(t, P(), true)), H(g, E);
    }), R(f);
    var w = L(f, 2);
    ie(w, "viewBox", "0 0 240 128");
    var b = F(w);
    ie(b, "width", o), ie(b, "height", c);
    var y = L(b);
    Ge(y, 16, () => [
      0.25,
      0.5,
      0.75
    ], (g) => g, (g, _) => {
      var M = Jy();
      ie(M, "x2", o), pe(() => {
        ie(M, "y1", c * _), ie(M, "y2", c * _);
      }), H(g, M);
    });
    var x = L(y);
    Ge(x, 17, () => l(i), (g) => g.info.id, (g, _) => {
      var M = tn(), P = ft(M);
      {
        var B = (E) => {
          var A = Qy();
          pe((O) => {
            ie(A, "points", O), ie(A, "stroke", l(_).info.colour);
          }, [
            () => d(l(_).values)
          ]), H(E, A);
        };
        Ce(P, (E) => {
          r[l(_).info.id] && E(B);
        });
      }
      H(g, M);
    }), R(w);
    var k = L(w, 2);
    Ge(k, 21, () => Ea, (g) => g.id, (g, _) => {
      var M = Zy(), P = F(M);
      Bt(P);
      var B = L(P, 2);
      let E;
      var A = L(B);
      R(M), pe(() => {
        yn(P, r[l(_).id]), E = kt(B, "", E, {
          background: l(_).colour
        }), oe(A, ` ${l(_).label ?? ""}`);
      }), be("change", P, (O) => r[l(_).id] = O.currentTarget.checked), H(g, M);
    }), R(k), R(h), H(n, h), rt();
  }
  Dt([
    "change"
  ]);
  const n0 = {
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
  function Ws(n) {
    return n < 0 ? "" : n0[n] ?? `City message #${n}`;
  }
  var r0 = J('<button type="button" class="text place svelte-61lacj" title="Go there"> </button>'), i0 = J('<span class="text svelte-61lacj"> </span>'), s0 = J('<li><span class="when svelte-61lacj"> </span> <!></li>'), o0 = J('<ol class="svelte-61lacj"></ol>'), a0 = J('<p class="none svelte-61lacj">No messages yet.</p>'), l0 = J('<div class="messages svelte-61lacj" data-panel-body="messages"><!></div>');
  function c0(n, e) {
    nt(e, true);
    const t = ee(() => [
      ...j.messageLog
    ].reverse());
    var r = l0(), i = F(r);
    {
      var o = (d) => {
        var h = o0();
        Ge(h, 23, () => l(t), (f, w) => l(t).length - w, (f, w) => {
          var b = s0();
          let y;
          var x = F(b), k = F(x, true);
          R(x);
          var g = L(x, 2);
          {
            var _ = (P) => {
              var B = r0(), E = F(B, true);
              R(B), pe((A) => oe(E, A), [
                () => Ws(l(w).index)
              ]), be("click", B, () => j.panMapTo(l(w).x, l(w).y, true)), H(P, B);
            }, M = (P) => {
              var B = i0(), E = F(B, true);
              R(B), pe((A) => oe(E, A), [
                () => Ws(l(w).index)
              ]), H(P, B);
            };
            Ce(g, (P) => {
              l(w).x >= 0 && l(w).y >= 0 ? P(_) : P(M, -1);
            });
          }
          R(b), pe((P) => {
            y = yt(b, 1, "svelte-61lacj", null, y, {
              important: l(w).important
            }), oe(k, P);
          }, [
            () => qa(l(w).month, l(w).year)
          ]), H(f, b);
        }), R(h), H(d, h);
      }, c = (d) => {
        var h = a0();
        H(d, h);
      };
      Ce(i, (d) => {
        l(t).length ? d(o) : d(c, -1);
      });
    }
    R(r), H(n, r), rt();
  }
  Dt([
    "click"
  ]);
  const u0 = "" + new URL("../assets/tilessm.CqZprp4v.png", import.meta.url).href, Lu = [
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
  ], hc = (n) => Lu.find((e) => e.id === n) ?? null;
  function d0(n, e) {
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
  const f0 = 0.5;
  function pc(n) {
    const e = parseInt(n.slice(1), 16), t = e >> 16 & 255, r = e >> 8 & 255, i = e & 255;
    return (255 << 24 | i << 16 | r << 8 | t) >>> 0;
  }
  var h0 = J("<option> </option>"), p0 = J('<span class="swatch svelte-6tafd5" title="Falling"></span>'), m0 = J('<span class="swatch svelte-6tafd5" title="More of it, more of these pixels"></span> <!>', 1), g0 = J('<div data-panel-body="map" class="map-panel svelte-6tafd5"><div class="map svelte-6tafd5" role="img" aria-label="The whole city; press or drag to move the map there"><canvas></canvas> <canvas class="over svelte-6tafd5"></canvas></div> <label class="choose svelte-6tafd5"><span>Overlay:</span> <select class="svelte-6tafd5"><option>None</option><!></select> <!></label></div>');
  function v0(n, e) {
    nt(e, true);
    const t = 3, r = 1023, i = 250, o = 100, c = "micropolis-map-overlay";
    let d = K(null), h = K(null), f = K(null), w = K(120), b = K(100), y = K(Tt({
      left: 0,
      top: 0,
      width: 0,
      height: 0
    })), x = K("");
    const k = ee(() => hc(l(x)));
    let g = null, _ = 0, M = null;
    async function P() {
      const q = new Image();
      q.src = u0, await q.decode();
      const ne = document.createElement("canvas");
      ne.width = q.width, ne.height = q.height;
      const ye = ne.getContext("2d");
      ye.drawImage(q, 0, 0);
      const Ie = new Uint32Array(ye.getImageData(0, 0, q.width, q.height).data.buffer);
      _ = Math.floor(q.height / t), g = new Uint32Array(_ * t * t);
      for (let Je = 0; Je < _; Je++) for (let Ye = 0; Ye < t; Ye++) for (let he = 0; he < t; he++) g[Je * 9 + Ye * t + he] = Ie[(Je * t + Ye) * q.width + he];
    }
    function B() {
      const q = j.memory.mapU16, ne = j.memory.bounds();
      if (!q || !ne || !g || !l(h)) return;
      (ne.w !== l(w) || ne.h !== l(b)) && (D(w, ne.w, true), D(b, ne.h, true));
      const ye = l(w) * t, Ie = l(b) * t;
      (!M || M.width !== ye || M.height !== Ie) && (M = new ImageData(ye, Ie));
      const Je = new Uint32Array(M.data.buffer);
      for (let Ye = 0; Ye < l(w); Ye++) for (let he = 0; he < l(b); he++) {
        let Pt = q[Ye * l(b) + he] & r;
        Pt >= _ && (Pt = 0);
        const Mt = Pt * 9, dn = he * t * ye + Ye * t;
        for (let Yt = 0; Yt < t; Yt++) for (let rn = 0; rn < t; rn++) Je[dn + Yt * ye + rn] = g[Mt + Yt * t + rn];
      }
      (l(h).width !== ye || l(h).height !== Ie) && (l(h).width = ye, l(h).height = Ie, E()), l(h).getContext("2d").putImageData(M, 0, 0);
    }
    function E() {
      if (!l(d) || !l(h) || !l(f) || !l(h).width) return;
      const q = l(d).getBoundingClientRect(), ne = Math.min(q.width / l(h).width, q.height / l(h).height), ye = l(h).width * ne, Ie = l(h).height * ne;
      D(y, {
        left: (q.width - ye) / 2,
        top: (q.height - Ie) / 2,
        width: ye,
        height: Ie
      }, true), D(fe, ne < 1);
      const Je = window.devicePixelRatio || 1, Ye = Math.max(1, Math.round(ye * Je)), he = Math.max(1, Math.round(Ie * Je));
      (l(f).width !== Ye || l(f).height !== he) && (l(f).width = Ye, l(f).height = he), ge();
    }
    let A = null, O = null, W = null, $ = 2654435769;
    function Q() {
      return $ ^= $ << 13, $ ^= $ >>> 17, $ ^= $ << 5, ($ >>> 0) / 4294967296;
    }
    function te() {
      var _a2;
      const q = (_a2 = j.simulator) == null ? void 0 : _a2.micropolis;
      if (!l(k) || !(q == null ? void 0 : q.getDataMap)) {
        A = null;
        return;
      }
      const ne = q.getDataMap(l(k).which);
      (ne == null ? void 0 : ne.data) && (O = {
        data: [],
        blockSize: ne.blockSize,
        width: ne.width,
        height: ne.height
      }, A = d0(l(k), ne));
    }
    function ge() {
      if (!l(f) || !l(f).width) return;
      const q = l(f).getContext("2d"), ne = l(f).width, ye = l(f).height;
      if (q.clearRect(0, 0, ne, ye), l(k) && A && O) {
        (!W || W.width !== ne || W.height !== ye) && (W = new ImageData(ne, ye));
        const dn = new Uint32Array(W.data.buffer);
        dn.fill(0);
        const Yt = pc(l(k).color), rn = pc(l(k).negative ?? l(k).color), Bn = O.blockSize, rr = O.height, wn = l(w) / ne, Xt = l(b) / ye;
        for (let $t = 0; $t < ye; $t++) {
          const fn = Math.floor(($t + 0.5) * Xt / Bn), jn = $t * ne;
          for (let Wt = 0; Wt < ne; Wt++) {
            const hn = Math.floor((Wt + 0.5) * wn / Bn), Qe = A[hn * rr + fn];
            Qe !== 0 && Q() < Math.abs(Qe) * f0 && (dn[jn + Wt] = Qe > 0 ? Yt : rn);
          }
        }
        q.putImageData(W, 0, 0);
      }
      const Ie = j.mapView;
      if (Ie.w <= 0) return;
      const Je = ne / l(w), Ye = ye / l(b), he = window.devicePixelRatio || 1, Pt = (Ie.x - Ie.w / 2) * Je, Mt = (Ie.y - Ie.h / 2) * Ye;
      q.lineWidth = 2 * he, q.strokeStyle = "rgba(0, 0, 0, 0.7)", q.strokeRect(Pt + he, Mt + he, Ie.w * Je, Ie.h * Ye), q.lineWidth = 1.5 * he, q.strokeStyle = "#ffffff", q.strokeRect(Pt, Mt, Ie.w * Je, Ie.h * Ye);
    }
    xt(() => {
      j.mapView, ge();
    }), xt(() => {
      j.mapRevision, B(), te();
    }), xt(() => {
      const q = l(x);
      te(), ge();
      try {
        q ? localStorage.setItem(c, q) : localStorage.removeItem(c);
      } catch {
      }
    });
    let fe = K(false);
    xt(() => {
      const q = j.quake;
      if (!(!q.strength || !l(d))) return Ya(l(d), q.strength, q.at);
    }), yr(() => {
      var _a2;
      try {
        D(x, ((_a2 = hc(localStorage.getItem(c))) == null ? void 0 : _a2.id) ?? "", true);
      } catch {
      }
      const q = new ResizeObserver(E);
      l(d) && q.observe(l(d));
      let ne = 0, ye = 0;
      return P().then(() => {
        B(), te(), E(), ne = window.setInterval(() => {
          B(), te();
        }, i), ye = window.setInterval(() => {
          l(k) && ge();
        }, o);
      }), () => {
        clearInterval(ne), clearInterval(ye), q.disconnect();
      };
    });
    function ce(q) {
      if (!l(d) || l(y).width <= 0) return null;
      const ne = l(d).getBoundingClientRect(), ye = (q.clientX - ne.left - l(y).left) / l(y).width * l(w), Ie = (q.clientY - ne.top - l(y).top) / l(y).height * l(b);
      return [
        Math.max(0, Math.min(l(w), ye)),
        Math.max(0, Math.min(l(b), Ie))
      ];
    }
    function Pe(q) {
      q.preventDefault();
      const ne = Math.exp(-q.deltaY * (q.deltaMode === 1 ? 0.05 : 15e-4)), ye = Math.max(0.8, Math.min(1.25, ne));
      At.dispatch(ye > 1 ? "view.zoom-in" : "view.zoom-out", {
        source: "panel",
        args: {
          factor: ye
        }
      });
    }
    let Se = false;
    function Ue(q) {
      const ne = ce(q);
      ne && j.panMapTo(ne[0], ne[1]);
    }
    function Oe(q) {
      var _a2;
      q.button === 0 && (Se = true, (_a2 = l(d)) == null ? void 0 : _a2.setPointerCapture(q.pointerId), Ue(q));
    }
    function Z(q) {
      Se && Ue(q);
    }
    function se(q) {
      var _a2;
      Se = false, (_a2 = l(d)) == null ? void 0 : _a2.releasePointerCapture(q.pointerId);
    }
    var ve = g0(), Y = F(ve);
    let _e;
    var G = F(Y);
    let we;
    Qt(G, (q) => D(h, q), () => l(h));
    var z = L(G, 2);
    let le;
    Qt(z, (q) => D(f, q), () => l(f)), R(Y), Qt(Y, (q) => D(d, q), () => l(d));
    var me = L(Y, 2), de = L(F(me), 2), Xe = F(de);
    Xe.value = Xe.__value = "";
    var qe = L(Xe);
    Ge(qe, 17, () => Lu, (q) => q.id, (q, ne) => {
      var ye = h0(), Ie = F(ye, true);
      R(ye);
      var Je = {};
      pe(() => {
        oe(Ie, l(ne).label), Je !== (Je = l(ne).id) && (ye.value = (ye.__value = l(ne).id) ?? "");
      }), H(q, ye);
    }), R(de);
    var it = L(de, 2);
    {
      var Be = (q) => {
        var ne = m0(), ye = ft(ne);
        let Ie;
        var Je = L(ye, 2);
        {
          var Ye = (he) => {
            var Pt = p0();
            let Mt;
            pe(() => Mt = kt(Pt, "", Mt, {
              background: l(k).negative
            })), H(he, Pt);
          };
          Ce(Je, (he) => {
            l(k).negative && he(Ye);
          });
        }
        pe(() => Ie = kt(ye, "", Ie, {
          background: l(k).color
        })), H(q, ne);
      };
      Ce(it, (q) => {
        l(k) && q(Be);
      });
    }
    R(me), R(ve), pe(() => {
      _e = kt(Y, "", _e, {
        "aspect-ratio": `${l(w) ?? ""} / ${l(b) ?? ""}`
      }), we = yt(G, 1, "city svelte-6tafd5", null, we, {
        shrunk: l(fe)
      }), le = kt(z, "", le, {
        left: `${l(y).left ?? ""}px`,
        top: `${l(y).top ?? ""}px`,
        width: `${l(y).width ?? ""}px`,
        height: `${l(y).height ?? ""}px`
      });
    }), be("pointerdown", Y, Oe), be("pointermove", Y, Z), be("pointerup", Y, se), Ln("pointercancel", Y, se), Ln("wheel", Y, Pe), Uc(de, () => l(x), (q) => D(x, q)), H(n, ve), rt();
  }
  Dt([
    "pointerdown",
    "pointermove",
    "pointerup"
  ]);
  var y0 = J('<div class="sprite-smoke svelte-1mg280h"></div>'), w0 = J('<div class="sprite-sheet svelte-1mg280h"></div>');
  function Nu(n, e) {
    nt(e, true);
    const t = ee(() => Eg(e.viewport, e.instance)), r = ee(() => Ks(e.instance.packId, e.instance.manifestId)), i = ee(() => {
      var _a2, _b2;
      return ((_a2 = l(r)) == null ? void 0 : _a2.frames.find((f) => f.index === e.instance.frame)) ?? ((_b2 = l(r)) == null ? void 0 : _b2.frames[0]);
    }), o = ee(() => e.instance.manifestId === Va);
    var c = tn(), d = ft(c);
    {
      var h = (f) => {
        var w = tn(), b = ft(w);
        {
          var y = (k) => {
            var g = y0();
            let _;
            pe(() => _ = kt(g, "", _, {
              left: `${l(t).bounds.x + l(t).bounds.w * 0.25}px`,
              top: `${l(t).bounds.y + l(t).bounds.h * 0.25}px`,
              width: `${l(t).bounds.w * 0.5}px`,
              height: `${l(t).bounds.h * 0.5}px`,
              "background-color": e.instance.tint ?? "#ffffff",
              opacity: e.instance.opacity ?? 0.7,
              "z-index": e.instance.zIndex ?? 50
            })), H(k, g);
          }, x = (k) => {
            var g = w0();
            let _;
            pe(() => {
              var _a2, _b2;
              return _ = kt(g, "", _, {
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
            }), H(k, g);
          };
          Ce(b, (k) => {
            l(o) ? k(y) : k(x, -1);
          });
        }
        H(f, w);
      };
      Ce(d, (f) => {
        l(t) && l(r) && f(h);
      });
    }
    H(n, c), rt();
  }
  var b0 = J('<div class="head svelte-1qhr7s7"><button type="button" class="step svelte-1qhr7s7" title="Earlier notice">\u2039</button> <span class="count svelte-1qhr7s7"> </span> <button type="button" class="step svelte-1qhr7s7" title="Later notice">\u203A</button> <span class="when svelte-1qhr7s7"> </span></div> <p class="text svelte-1qhr7s7"> </p>', 1), S0 = J('<p class="none">No notices yet. Disasters and other news show here, with a view of the place.</p>'), _0 = J('<div class="sprites svelte-1qhr7s7" aria-hidden="true"></div>'), k0 = J('<span class="follow svelte-1qhr7s7"> </span>'), x0 = J('<div data-panel-body="notice" class="notice svelte-1qhr7s7"><!> <div><canvas aria-label="A live view of the place; press to take the map there" class="svelte-1qhr7s7"></canvas> <!> <!></div></div>');
  function T0(n, e) {
    nt(e, true);
    const t = 16, r = 20, i = ee(() => Mr.current), o = ee(() => Mr.list.length), c = ee(() => Mr.index), d = ee(() => l(i) !== null && l(i).x >= 0 && l(i).y >= 0), h = ee(() => l(i) ? wy(l(i)) : null), f = ee(() => l(h) === li.monster ? "the monster" : l(h) === li.tornado ? "the tornado" : l(h) === li.helicopter ? "the helicopter" : null);
    let w = K(null), b = K(null), y = null, x = r, k = {
      x: 0,
      y: 0
    }, g = K(false), _ = K(null);
    const M = ee(() => l(_) ? Ui() : []);
    function P() {
      if (l(h) === null) return null;
      const Z = Ui().find((_e) => _e.id.startsWith(`engine-${l(h)}-`));
      if (!Z) return null;
      const se = Ks(Z.packId, Z.manifestId), ve = (se == null ? void 0 : se.frameWidth) ?? 0, Y = (se == null ? void 0 : se.frameHeight) ?? 0;
      return [
        (Z.worldX - (Z.xHot ?? 0) + ve / 2) / t,
        (Z.worldY - (Z.yHot ?? 0) + Y / 2) / t
      ];
    }
    function B() {
      if (!y || !l(b)) return;
      const Z = l(b).getBoundingClientRect();
      if (Z.width <= 0 || Z.height <= 0) return;
      const se = window.devicePixelRatio || 1, ve = Math.round(Z.width * se), Y = Math.round(Z.height * se);
      (l(b).width !== ve || l(b).height !== Y) && (l(b).width = ve, l(b).height = Y), y.setScreenSize(Z.width, Z.height, se, false), y.zoomTo(x * se / (y.atlasTileWidth * 4)), fr(y, false);
    }
    function E() {
      const Z = j.simulator;
      if (!y || !Z || !l(d) || !l(i) || !Z.syncMapViews()) return;
      y.mapData = Z.mapData, y.mopData = Z.mopData;
      const se = P();
      D(g, se !== null), k = se ? {
        x: se[0],
        y: se[1]
      } : {
        x: l(i).x + 0.5,
        y: l(i).y + 0.5
      }, y.panTo(k.x, k.y), y.render();
      const ve = l(b).getBoundingClientRect(), Y = x / t, _e = k.x * t, G = k.y * t;
      D(_, {
        zoom: Y,
        tileWidth: 1,
        tileHeight: 1,
        worldPixelToScreen: ([we, z]) => [
          (we - _e) * Y + ve.width / 2,
          (z - G) * Y + ve.height / 2
        ]
      }, true);
    }
    xt(() => {
      const Z = j.quake;
      if (!(!Z.strength || !l(w))) return Ya(l(w), Z.strength, Z.at);
    }), yr(() => {
      let Z = 0, se = 0, ve = false;
      const Y = new ResizeObserver(() => {
        B(), E();
      });
      l(w) && Y.observe(l(w));
      let _e = false;
      async function G() {
        const z = j.simulator, le = z == null ? void 0 : z.micropolisengine;
        if (!l(b) || !z || !le || !z.syncMapViews()) return;
        _e = true;
        const me = Gc(l(b), {
          prefer: [
            "canvas"
          ]
        });
        me && (await me.renderer.initialize(l(b), me.context, z.mapData, z.mopData, le.WORLD_W, le.WORLD_H, t, t, [
          pu
        ]), !ve && (y = me.renderer, B()));
      }
      const we = (z) => {
        !y && !_e && G(), y && z - se > 50 && (se = z, E()), Z = requestAnimationFrame(we);
      };
      return Z = requestAnimationFrame(we), () => {
        ve = true, cancelAnimationFrame(Z), Y.disconnect();
      };
    });
    function A() {
      j.panMapTo(k.x, k.y, true);
    }
    function O(Z) {
      Z.preventDefault(), x = Math.max(6, Math.min(64, x * (Z.deltaY > 0 ? 0.9 : 1.1))), B(), E();
    }
    var W = x0(), $ = F(W);
    {
      var Q = (Z) => {
        var se = b0(), ve = ft(se), Y = F(ve), _e = L(Y, 2), G = F(_e);
        R(_e);
        var we = L(_e, 2), z = L(we, 2), le = F(z, true);
        R(z), R(ve);
        var me = L(ve, 2), de = F(me, true);
        R(me), pe((Xe, qe) => {
          Y.disabled = l(c) <= 0, oe(G, `${l(c) + 1} of ${l(o) ?? ""}`), we.disabled = l(c) >= l(o) - 1, oe(le, Xe), oe(de, qe);
        }, [
          () => qa(l(i).month, l(i).year),
          () => Ws(l(i).index)
        ]), be("click", Y, () => Mr.previous()), be("click", we, () => Mr.next()), H(Z, se);
      }, te = (Z) => {
        var se = S0();
        H(Z, se);
      };
      Ce($, (Z) => {
        l(i) ? Z(Q) : Z(te, -1);
      });
    }
    var ge = L($, 2);
    let fe;
    var ce = F(ge);
    Qt(ce, (Z) => D(b, Z), () => l(b));
    var Pe = L(ce, 2);
    {
      var Se = (Z) => {
        var se = _0();
        Ge(se, 21, () => l(M), (ve) => ve.id, (ve, Y) => {
          Nu(ve, {
            get instance() {
              return l(Y);
            },
            get viewport() {
              return l(_);
            }
          });
        }), R(se), H(Z, se);
      };
      Ce(Pe, (Z) => {
        l(_) && Z(Se);
      });
    }
    var Ue = L(Pe, 2);
    {
      var Oe = (Z) => {
        var se = k0(), ve = F(se, true);
        R(se), pe((Y) => oe(ve, Y), [
          () => l(g) ? `Following ${l(f)}` : `${l(f)[0].toUpperCase()}${l(f).slice(1)} is gone`
        ]), H(Z, se);
      };
      Ce(Ue, (Z) => {
        l(f) && Z(Oe);
      });
    }
    R(ge), Qt(ge, (Z) => D(w, Z), () => l(w)), R(W), pe(() => fe = yt(ge, 1, "view svelte-1qhr7s7", null, fe, {
      hidden: !l(d)
    })), be("pointerdown", ce, A), Ln("wheel", ce, O), H(n, W), rt();
  }
  Dt([
    "click",
    "pointerdown"
  ]);
  var E0 = J("<option> </option>"), A0 = J('<select class="voice svelte-gb7ov"><option> </option><!></select>');
  function P0(n, e) {
    nt(e, true);
    let t = lt(e, "sample", 3, ""), r = lt(e, "yours", 3, false);
    yr($r);
    function i(h) {
      r() ? Cp(h) : Pp(h), speechSynthesis.cancel();
      const f = t() || (r() ? "This is how you will sound." : "This is how the Machine Room will sound.");
      speechSynthesis.speak(r() ? Fp(f) : Gs(f));
    }
    var o = tn(), c = ft(o);
    {
      var d = (h) => {
        var f = A0(), w = F(f), b = F(w);
        R(w), w.value = w.__value = "";
        var y = L(w);
        Ge(y, 17, () => ct.voices, (k) => k.voiceURI, (k, g) => {
          var _ = E0(), M = F(_);
          R(_);
          var P = {};
          pe(() => {
            oe(M, `${l(g).name ?? ""}${l(g).localService ? "" : " (online)"}`), P !== (P = l(g).name) && (_.value = (_.__value = l(g).name) ?? "");
          }), H(k, _);
        }), R(f);
        var x;
        Da(f), pe((k) => {
          ie(f, "aria-label", r() ? "Your voice" : "Voice"), ie(f, "title", r() ? "The voice that says what you type, when the machine reads aloud" : "The voice the Machine Room speaks with, on every page"), oe(b, `Default (${k ?? ""})`), x !== (x = r() ? ct.you : ct.name) && (f.value = (f.__value = r() ? ct.you : ct.name) ?? "", Vs(f, r() ? ct.you : ct.name));
        }, [
          () => r() ? Rp() : Mp()
        ]), be("change", f, (k) => i(k.currentTarget.value)), H(h, f);
      };
      Ce(c, (h) => {
        ct.voices.length && h(d);
      });
    }
    H(n, o), rt();
  }
  Dt([
    "change"
  ]);
  var M0 = J('<label class="svelte-1vahjyp"> <input type="range" class="svelte-1vahjyp"/> <output class="svelte-1vahjyp"> </output></label>'), R0 = J('<span class="tone svelte-1vahjyp" role="group" aria-label="Volume, speed and pitch"></span>');
  function C0(n, e) {
    nt(e, false), yr($r);
    const t = Object.keys(Lr);
    function r() {
      const o = speechSynthesis.speaking || speechSynthesis.pending;
      o && speechSynthesis.cancel();
      const c = () => speechSynthesis.speak(Gs("This is how the Machine Room will sound."));
      o ? setTimeout(c, 30) : c();
    }
    Na();
    var i = R0();
    Ge(i, 5, () => t, (o) => o, (o, c) => {
      const d = uh(() => Lr[l(c)]);
      var h = M0(), f = F(h), w = L(f);
      Bt(w);
      var b = L(w, 2), y = F(b, true);
      R(b), R(h), pe((x) => {
        ie(h, "title", `${l(d).label ?? ""} of every voice, ${l(d).min ?? ""} to ${l(d).max ?? ""}; ${l(d).normal ?? ""} is normal. Double-click to set it back.`), oe(f, `${l(d).label ?? ""} `), ie(w, "min", l(d).min), ie(w, "max", l(d).max), ie(w, "step", l(d).step), Ur(w, ct[l(c)]), oe(y, x);
      }, [
        () => ct[l(c)].toFixed(2)
      ]), be("input", w, (x) => Hl(l(c), Number(x.currentTarget.value))), be("change", w, r), be("dblclick", w, () => {
        Hl(l(c), l(d).normal), r();
      }), H(o, h);
    }), R(i), H(n, i), rt();
  }
  Dt([
    "input",
    "change",
    "dblclick"
  ]);
  var I0 = J('<span class="status svelte-2nsgm5"> </span>'), F0 = J(`<div class="sound-settings" data-part="sound-settings" data-panel-body="sound" role="group" aria-label="Sound and speech"><section class="group"><h3 class="group-title">Effects</h3> <div class="indent stack svelte-2nsgm5"><label class="check svelte-2nsgm5"><input type="checkbox"/> Play sound effects</label> <label title="Polite Canadian sorrow: off, a refusal is a quiet boop instead"><input type="checkbox"/> Say "Sorry" when a tool can't</label> <label><span>Volume:</span> <input type="range" min="0" max="1" step="0.05" class="svelte-2nsgm5"/></label></div></section> <section class="group"><h3 class="group-title">Speech</h3> <div class="indent stack svelte-2nsgm5"><label class="check svelte-2nsgm5"><input type="checkbox"/> Speak names of tools and pie items</label> <label><span>Disabled items:</span> <input type="range" min="0" max="1" step="0.05" title="How loud the names of items you cannot choose are" class="svelte-2nsgm5"/></label> <fieldset class="source svelte-2nsgm5"><legend class="svelte-2nsgm5">Spoken with:</legend> <label class="check indent svelte-2nsgm5"><input type="radio" name="speech-source" value="custom"/> Recordings, else the synthesizer</label> <label class="check indent svelte-2nsgm5"><input type="radio" name="speech-source" value="synth"/> The synthesizer only</label></fieldset> <div class="try indent svelte-2nsgm5"><button type="button">Try it</button> <!></div></div></section> <section class="group"><h3 class="group-title">Voice</h3> <div class="indent stack voice svelte-2nsgm5"><!> <!></div></section></div>`);
  function O0(n, e) {
    nt(e, false), Na();
    var t = F0(), r = F(t), i = L(F(r), 2), o = F(i), c = F(o);
    Bt(c), kn(), R(o);
    var d = L(o, 2);
    let h;
    var f = F(d);
    Bt(f), kn(), R(d);
    var w = L(d, 2);
    let b;
    var y = L(F(w), 2);
    Bt(y), R(w), R(i), R(r);
    var x = L(r, 2), k = L(F(x), 2), g = F(k), _ = F(g);
    Bt(_), kn(), R(g);
    var M = L(g, 2);
    let P;
    var B = L(F(M), 2);
    Bt(B), R(M);
    var E = L(M, 2), A = L(F(E), 2), O = F(A);
    Bt(O), kn(), R(A);
    var W = L(A, 2), $ = F(W);
    Bt($), kn(), R(W), R(E);
    var Q = L(E, 2), te = F(Q), ge = L(te, 2);
    {
      var fe = (Oe) => {
        var Z = I0(), se = F(Z, true);
        R(Z), pe(() => oe(se, Vn.last)), H(Oe, Z);
      };
      Ce(ge, (Oe) => {
        Vn.last && Oe(fe);
      });
    }
    R(Q), R(k), R(x);
    var ce = L(x, 2), Pe = L(F(ce), 2), Se = F(Pe);
    P0(Se, {
      sample: "Residential"
    });
    var Ue = L(Se, 2);
    C0(Ue, {}), R(Pe), R(ce), R(t), pe(() => {
      yn(c, pt.effects), h = yt(d, 1, "check svelte-2nsgm5", null, h, {
        off: !pt.effects
      }), yn(f, pt.sorry), f.disabled = !pt.effects, b = yt(w, 1, "slider svelte-2nsgm5", null, b, {
        off: !pt.effects
      }), Ur(y, pt.volume), y.disabled = !pt.effects, yn(_, pt.speech), P = yt(M, 1, "slider svelte-2nsgm5", null, P, {
        off: !pt.speech
      }), Ur(B, pt.disabledVolume), B.disabled = !pt.speech, E.disabled = !pt.speech, yn(O, pt.speechSource === "custom"), yn($, pt.speechSource === "synth"), te.disabled = !pt.speech;
    }), be("change", c, (Oe) => xr({
      effects: Oe.currentTarget.checked
    })), be("change", f, (Oe) => xr({
      sorry: Oe.currentTarget.checked
    })), be("input", y, (Oe) => xr({
      volume: Number(Oe.currentTarget.value)
    })), be("change", _, (Oe) => xr({
      speech: Oe.currentTarget.checked
    })), be("input", B, (Oe) => xr({
      disabledVolume: Number(Oe.currentTarget.value)
    })), be("change", O, () => xr({
      speechSource: "custom"
    })), be("change", $, () => xr({
      speechSource: "synth"
    })), be("click", te, function(...Oe) {
      jp == null ? void 0 : jp.apply(this, Oe);
    }), H(n, t), rt();
  }
  Dt([
    "change",
    "input",
    "click"
  ]);
  const Ho = {
    map: {
      id: "map",
      title: "Map",
      body: v0
    },
    city: {
      id: "city",
      title: "City",
      body: vy
    },
    speed: {
      id: "speed",
      title: "Speed",
      body: Dy
    },
    demand: {
      id: "demand",
      title: "Demand",
      body: vu
    },
    budget: {
      id: "budget",
      title: "Budget",
      body: ry
    },
    evaluation: {
      id: "evaluation",
      title: "Evaluation",
      body: jy
    },
    graph: {
      id: "graph",
      title: "Graphs",
      body: t0
    },
    notice: {
      id: "notice",
      title: "Notice",
      body: T0
    },
    messages: {
      id: "messages",
      title: "Messages",
      body: c0
    },
    options: {
      id: "options",
      title: "Options",
      body: Oy
    },
    disasters: {
      id: "disasters",
      title: "Disasters",
      body: My
    },
    sound: {
      id: "sound",
      title: "Sound",
      body: O0
    }
  };
  var L0 = J('<div class="release svelte-f6d2vr" role="status">Release to close</div>'), N0 = J('<button type="button" class="chip svelte-f6d2vr"> </button>'), D0 = J(`<section data-shake=""><header role="button" tabindex="0" aria-haspopup="menu" title="Press for the panel's pie: up, down, top, bottom, fit, close" class="svelte-f6d2vr"><h2 class="svelte-f6d2vr"> </h2> <button type="button" class="close svelte-f6d2vr" title="Close">\xD7</button></header> <div><!></div> <div class="edge svelte-f6d2vr" role="separator" aria-orientation="horizontal" title="Drag to resize; double-click for its own height"></div></section>`), U0 = J('<aside><!> <div class="resize svelte-f6d2vr" role="separator" aria-orientation="vertical" aria-label="Resize panels"></div> <nav class="strip svelte-f6d2vr" aria-label="Panels" data-shake=""></nav> <div class="panels svelte-f6d2vr"></div></aside>'), B0 = J('<!> <button type="button" class="toggle svelte-f6d2vr" data-shake=""> </button> <!>', 1);
  function $0(n, e) {
    nt(e, true);
    let t = K(null);
    xt(() => {
      Kv() && Or(() => $s("budget"));
    });
    let r = K(null);
    xt(() => {
      const A = Us.panel;
      Us.at, A && Dc().then(() => {
        var _a2, _b2;
        (_b2 = (_a2 = l(t)) == null ? void 0 : _a2.querySelector(`[data-stack-panel="${A}"]`)) == null ? void 0 : _b2.scrollIntoView({
          block: "nearest",
          behavior: "smooth"
        }), D(r, A, true), setTimeout(() => D(r, null), 1200);
      });
    });
    let i = K(null);
    function o(A) {
      var _a2;
      const O = Ta(A, -1) < 0, W = Ta(A, 1) < 0, $ = dt.entries.findIndex((te) => te.panel === A), Q = (te, ge, fe = false, ce) => ({
        label: te,
        action: ge,
        ...ce ? {
          about: ce
        } : {},
        ...fe ? {
          disabled: true
        } : {}
      });
      return _s({
        count: 6,
        first: 0,
        clockwise: true,
        label: Ho[A].title
      }, [
        Q("Up", "up", O, "Up past the panel above"),
        Q("Close", "close", false, "Close this panel"),
        Q("Fit", "fit", ((_a2 = dt.entries[$]) == null ? void 0 : _a2.height) === void 0, "Back to its own height"),
        Q("Down", "down", W, "Down past the panel below"),
        Q("Bottom", "bottom", W, "To the bottom of the stack"),
        Q("Top", "top", O, "To the top of the stack")
      ]);
    }
    function c(A, O) {
      A.button !== 0 && A.button !== 2 || A.target.closest("button") || (A.preventDefault(), D(i, {
        id: O,
        pie: o(O),
        at: {
          x: A.clientX,
          y: A.clientY
        },
        pressed: true
      }, true));
    }
    function d(A, O) {
      if (A.key !== "Enter" && A.key !== " " || A.target !== A.currentTarget) return;
      A.preventDefault();
      const W = A.currentTarget.getBoundingClientRect();
      D(i, {
        id: O,
        pie: o(O),
        at: {
          x: W.left + W.width / 2,
          y: W.top + W.height / 2
        },
        pressed: false
      }, true);
    }
    function h(A, O) {
      var _a2;
      const W = (_a2 = l(i)) == null ? void 0 : _a2.id;
      if (D(i, null), !(!W || typeof (O == null ? void 0 : O.action) != "string")) switch (ou(), O.action) {
        case "up":
          ac(W, -1);
          break;
        case "down":
          ac(W, 1);
          break;
        case "top":
          lc(W, "top");
          break;
        case "bottom":
          lc(W, "bottom");
          break;
        case "fit":
          zo(W, null);
          break;
        case "close":
          Bs(W, false);
          break;
      }
    }
    function f() {
      D(i, null), au();
    }
    function w(A, O) {
      var _a2;
      const W = A.currentTarget, $ = (_a2 = W.parentElement) == null ? void 0 : _a2.querySelector(".body");
      if (!$) return;
      A.preventDefault(), W.setPointerCapture(A.pointerId);
      const Q = A.clientY, te = $.getBoundingClientRect().height, ge = (ce) => zo(O, te + (ce.clientY - Q)), fe = () => {
        W.removeEventListener("pointermove", ge), W.removeEventListener("pointerup", fe);
      };
      W.addEventListener("pointermove", ge), W.addEventListener("pointerup", fe);
    }
    const b = 60;
    let y = K(false);
    function x(A) {
      const O = A.currentTarget;
      O.setPointerCapture(A.pointerId);
      const W = A.clientX, $ = dt.width, Q = (ge) => {
        const fe = $ + (W - ge.clientX);
        D(y, fe < Iu - b), uc(fe);
      }, te = () => {
        O.removeEventListener("pointermove", Q), O.removeEventListener("pointerup", te), O.removeEventListener("pointercancel", te), l(y) && (D(y, false), uc($), cc(false));
      };
      O.addEventListener("pointermove", Q), O.addEventListener("pointerup", te), O.addEventListener("pointercancel", te);
    }
    var k = B0(), g = ft(k);
    {
      var _ = (A) => {
        var O = U0();
        let W, $;
        var Q = F(O);
        {
          var te = (Pe) => {
            var Se = L0();
            H(Pe, Se);
          };
          Ce(Q, (Pe) => {
            l(y) && Pe(te);
          });
        }
        var ge = L(Q, 2), fe = L(ge, 2);
        Ge(fe, 21, () => dt.entries, (Pe) => Pe.panel, (Pe, Se) => {
          var Ue = N0(), Oe = F(Ue, true);
          R(Ue), pe(() => {
            ie(Ue, "aria-pressed", l(Se).open), oe(Oe, Ho[l(Se).panel].title);
          }), be("click", Ue, () => Ey(l(Se).panel)), H(Pe, Ue);
        }), R(fe);
        var ce = L(fe, 2);
        Ge(ce, 23, () => dt.entries, (Pe) => Pe.panel, (Pe, Se) => {
          var Ue = tn(), Oe = ft(Ue);
          {
            var Z = (se) => {
              const ve = ee(() => Ho[l(Se).panel]);
              var Y = D0();
              let _e;
              var G = F(Y), we = F(G), z = F(we, true);
              R(we);
              var le = L(we, 2);
              R(G);
              var me = L(G, 2);
              let de, Xe;
              var qe = F(me);
              mh(qe, () => l(ve).body, (Be, q) => {
                q(Be, {});
              }), R(me);
              var it = L(me, 2);
              R(Y), pe(() => {
                _e = yt(Y, 1, "panel svelte-f6d2vr", null, _e, {
                  flash: l(r) === l(Se).panel
                }), ie(Y, "data-stack-panel", l(Se).panel), ie(Y, "aria-label", l(ve).title), ie(G, "aria-label", `${l(ve).title ?? ""}: panel menu`), oe(z, l(ve).title), ie(le, "aria-label", `Close ${l(ve).title ?? ""}`), de = yt(me, 1, "body svelte-f6d2vr", null, de, {
                  sized: l(Se).height !== void 0
                }), Xe = kt(me, "", Xe, {
                  height: l(Se).height !== void 0 ? `${l(Se).height}px` : null
                }), ie(it, "aria-label", `Resize ${l(ve).title ?? ""}`);
              }), be("pointerdown", G, (Be) => c(Be, l(Se).panel)), be("keydown", G, (Be) => d(Be, l(Se).panel)), be("contextmenu", G, (Be) => Be.preventDefault()), be("click", le, () => Bs(l(Se).panel, false)), be("pointerdown", it, (Be) => w(Be, l(Se).panel)), be("dblclick", it, () => zo(l(Se).panel, null)), H(se, Y);
            };
            Ce(Oe, (se) => {
              l(Se).open && se(Z);
            });
          }
          H(Pe, Ue);
        }), R(ce), R(O), Qt(O, (Pe) => D(t, Pe), () => l(t)), pe(() => {
          W = yt(O, 1, "stack svelte-f6d2vr", null, W, {
            closing: l(y)
          }), ie(O, "aria-label", `${dt.name ?? ""} panels`), $ = kt(O, "", $, {
            width: `${dt.width ?? ""}px`
          });
        }), be("pointerdown", ge, x), H(A, O);
      };
      Ce(g, (A) => {
        dt.shown && A(_);
      });
    }
    var M = L(g, 2), P = F(M, true);
    R(M);
    var B = L(M, 2);
    {
      var E = (A) => {
        ku(A, {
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
          onhighlight: (O, W) => su(W)
        });
      };
      Ce(B, (A) => {
        l(i) && A(E);
      });
    }
    pe(() => {
      ie(M, "aria-expanded", dt.shown), ie(M, "title", dt.shown ? "Hide the panels" : "Show the panels"), ie(M, "aria-label", dt.shown ? "Hide the panels" : "Show the panels"), oe(P, dt.shown ? "\xBB" : "\xAB");
    }), be("click", M, () => cc(!dt.shown)), H(n, k), rt();
  }
  Dt([
    "pointerdown",
    "click",
    "keydown",
    "contextmenu",
    "dblclick"
  ]);
  var W0 = J('<div class="tool-group-label svelte-1dqac8y"> </div>'), z0 = J('<button type="button"><span class="tool-key svelte-1dqac8y"> </span> <span class="tool-name svelte-1dqac8y"> </span> <span class="tool-price svelte-1dqac8y"> </span></button>'), H0 = J("<!> <!>", 1), V0 = J('<nav class="toolbar svelte-1dqac8y" aria-label="City tools" data-shake=""><h2 class="title svelte-1dqac8y">Tools</h2> <!> <a class="support svelte-1dqac8y" href="https://www.patreon.com/DonHopkins" target="_blank" rel="noopener noreferrer" title="Don Hopkins on Patreon: Micropolis is free software">Please Support Free Software</a></nav>'), Y0 = J('<button type="button" class="toggle svelte-1dqac8y" data-shake=""> </button> <!>', 1);
  function j0(n, e) {
    nt(e, false);
    function t(h) {
      vt.setActiveTool(h);
    }
    Na();
    var r = Y0(), i = ft(r), o = F(i, true);
    R(i);
    var c = L(i, 2);
    {
      var d = (h) => {
        var f = V0(), w = L(F(f), 2);
        Ge(w, 1, () => $a, (y) => y.id, (y, x) => {
          var k = H0(), g = ft(k);
          {
            var _ = (P) => {
              var B = W0(), E = F(B, true);
              R(B), pe(() => oe(E, l(x).label)), H(P, B);
            };
            Ce(g, (P) => {
              l(x).label && P(_);
            });
          }
          var M = L(g, 2);
          Ge(M, 1, () => l(x).tools, (P) => P.id, (P, B) => {
            var E = z0();
            let A;
            var O = F(E), W = F(O, true);
            R(O);
            var $ = L(O, 2), Q = F($, true);
            R($);
            var te = L($, 2), ge = F(te, true);
            R(te), R(E), pe((fe, ce) => {
              A = yt(E, 1, "tool-item svelte-1dqac8y", null, A, {
                active: vt.activeToolId === l(B).id
              }), E.disabled = l(B).disabled, ie(E, "title", fe), oe(W, l(B).shortcut ? `${l(B).shortcut}:` : "\xA0\xA0"), oe(Q, l(B).label), oe(ge, ce);
            }, [
              () => l(B).disabled ? `${l(B).label}: not yet` : `${l(B).shortcut}: ${Zc(l(B))}`,
              () => za(l(B))
            ]), be("click", E, () => t(l(B).id)), H(P, E);
          }), H(y, k);
        });
        var b = L(w, 2);
        R(f), be("click", b, function(...y) {
          Qp == null ? void 0 : Qp.apply(this, y);
        }), H(h, f);
      };
      Ce(c, (h) => {
        Kn.shown && h(d);
      });
    }
    pe(() => {
      ie(i, "aria-expanded", Kn.shown), ie(i, "title", Kn.shown ? "Hide the tools (the tool pie has them all)" : "Show the tools"), ie(i, "aria-label", Kn.shown ? "Hide the tools" : "Show the tools"), oe(o, Kn.shown ? "\xAB" : "\xBB");
    }), be("click", i, function(...h) {
      ev == null ? void 0 : ev.apply(this, h);
    }), H(n, r), rt();
  }
  Dt([
    "click"
  ]);
  var q0 = J('<span class="coords svelte-zc36ri"> </span>'), G0 = J('<div data-shake="" aria-live="polite" role="status"><button type="button" class="open svelte-zc36ri" title="Show in the side panel"><span class="message-text svelte-zc36ri"> </span> <!></button></div>');
  function X0(n, e) {
    nt(e, true);
    function t() {
      const x = j.messageIndex;
      x < 0 || (j.messageImportant && Mr.show(x) ? $s("notice") : $s("messages"));
    }
    const r = "Welcome to Micropolis.", i = ee(() => j.messageIndex >= 0 ? Ws(j.messageIndex) : r), o = ee(() => j.messageIndex >= 0 && j.messageX >= 0);
    var c = G0();
    let d;
    var h = F(c), f = F(h), w = F(f, true);
    R(f);
    var b = L(f, 2);
    {
      var y = (x) => {
        var k = q0(), g = F(k);
        R(k), pe(() => oe(g, `(${j.messageX ?? ""}, ${j.messageY ?? ""})`)), H(x, k);
      };
      Ce(b, (x) => {
        l(o) && x(y);
      });
    }
    R(h), R(c), pe(() => {
      d = yt(c, 1, "message-bar svelte-zc36ri", null, d, {
        important: j.messageImportant
      }), h.disabled = j.messageIndex < 0, oe(w, l(i));
    }), be("click", h, t), H(n, c), rt();
  }
  Dt([
    "click"
  ]);
  const mc = [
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
  ], K0 = [
    "Low",
    "Medium",
    "High",
    "Very High",
    "Slum",
    "Lower Class",
    "Middle Class",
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
  ], gc = (n) => mc[n - 1] ?? mc[0], Ai = (n) => K0[n - 1] ?? String(n);
  var J0 = J('<div class="zone-panel svelte-149p5rt" data-shake="" role="dialog"><div class="zone-header svelte-149p5rt"><span class="zone-title svelte-149p5rt"> </span> <span class="zone-tile svelte-149p5rt"> </span> <button type="button" class="zone-close svelte-149p5rt">Close</button></div> <dl class="zone-stats svelte-149p5rt"><div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Density</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Land value</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Crime</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Pollution</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Growth</dt> <dd class="svelte-149p5rt"> </dd></div></dl></div>');
  function Q0(n, e) {
    nt(e, true);
    const t = ee(() => j.zoneStatus);
    function r() {
      j.clearZoneStatus();
    }
    var i = tn(), o = ft(i);
    {
      var c = (d) => {
        var h = J0(), f = F(h), w = F(f), b = F(w, true);
        R(w);
        var y = L(w, 2), x = F(y);
        R(y);
        var k = L(y, 2);
        R(f);
        var g = L(f, 2), _ = F(g), M = L(F(_), 2), P = F(M, true);
        R(M), R(_);
        var B = L(_, 2), E = L(F(B), 2), A = F(E, true);
        R(E), R(B);
        var O = L(B, 2), W = L(F(O), 2), $ = F(W, true);
        R(W), R(O);
        var Q = L(O, 2), te = L(F(Q), 2), ge = F(te, true);
        R(te), R(Q);
        var fe = L(Q, 2), ce = L(F(fe), 2), Pe = F(ce, true);
        R(ce), R(fe), R(g), R(h), pe((Se, Ue, Oe, Z, se, ve, Y) => {
          ie(h, "aria-label", `Zone query: ${Se ?? ""}`), oe(b, Ue), oe(x, `Tile ${l(t).x ?? ""}, ${l(t).y ?? ""}`), oe(P, Oe), oe(A, Z), oe($, se), oe(ge, ve), oe(Pe, Y);
        }, [
          () => gc(l(t).tileCategory),
          () => gc(l(t).tileCategory),
          () => Ai(l(t).populationDensity),
          () => Ai(l(t).landValue),
          () => Ai(l(t).crimeRate),
          () => Ai(l(t).pollution),
          () => Ai(l(t).growthRate)
        ]), be("click", k, r), H(d, h);
      };
      Ce(o, (d) => {
        l(t).visible && vt.activeToolId === "query" && d(c);
      });
    }
    H(n, i), rt();
  }
  Dt([
    "click"
  ]);
  class Z0 {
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
      const [h, f] = this.worldToLayer(e, t), w = Math.max(1, d / this.scale), b = w * w, y = Math.max(0, Math.floor(h - w)), x = Math.min(this.width - 1, Math.ceil(h + w)), k = Math.max(0, Math.floor(f - w)), g = Math.min(this.height - 1, Math.ceil(f + w));
      for (let _ = k; _ <= g; _++) for (let M = y; M <= x; M++) {
        const P = M - h, B = _ - f;
        if (P * P + B * B > b) continue;
        const E = 1 - Math.sqrt(P * P + B * B) / w, A = (_ * this.width + M) * 4, O = c * E;
        this.data[A] = Math.min(255, this.data[A] + r * O), this.data[A + 1] = Math.min(255, this.data[A + 1] + i * O), this.data[A + 2] = Math.min(255, this.data[A + 2] + o * O), this.data[A + 3] = Math.min(255, this.data[A + 3] + O * 255);
      }
    }
    depositHex(e, t, r, i, o) {
      const c = ew(r);
      this.deposit(e, t, c[0], c[1], c[2], i, o);
    }
    fillFromTileGrid(e, t, r, i, o = 16, c = 16) {
      const d = tw(e, t * r);
      for (let h = 0; h < this.height; h++) for (let f = 0; f < this.width; f++) {
        const w = (f + 0.5) * this.scale / o, b = (h + 0.5) * this.scale / c, y = Math.min(t - 1, Math.max(0, Math.floor(w))), x = Math.min(r - 1, Math.max(0, Math.floor(b))), k = e[x * t + y] ?? 0, g = d > 0 ? k / d : 0, [_, M, P, B] = i(g), E = (h * this.width + f) * 4;
        this.data[E] = _, this.data[E + 1] = M, this.data[E + 2] = P, this.data[E + 3] = B;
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
  function ew(n) {
    const e = n.replace("#", ""), t = parseInt(e.length === 3 ? e.split("").map((r) => r + r).join("") : e, 16);
    return [
      t >> 16 & 255,
      t >> 8 & 255,
      t & 255
    ];
  }
  function tw(n, e) {
    let t = 0;
    for (let r = 0; r < e; r++) {
      const i = n[r] ?? 0;
      i > t && (t = i);
    }
    return t;
  }
  const fi = /* @__PURE__ */ new Map();
  function nw(n, e, t, r) {
    let i = fi.get(n);
    return i || (i = {
      layer: new Z0(n, {
        worldWidth: e,
        worldHeight: t,
        scale: 2,
        flow: (r == null ? void 0 : r.flow) ?? 0.4,
        fade: (r == null ? void 0 : r.fade) ?? 0.988
      }),
      blend: (r == null ? void 0 : r.blend) ?? "source-over",
      animate: r == null ? void 0 : r.animate
    }, fi.set(n, i)), i.layer;
  }
  function rw(n) {
    var _a2;
    return (_a2 = fi.get(n)) == null ? void 0 : _a2.layer;
  }
  function iw(n, e, t, r = "source-over") {
    const i = e.getCanvas(), o = t.screenToWorldPixel([
      0,
      0
    ]), c = t.screenToWorldPixel([
      t.screenWidth,
      t.screenHeight
    ]), d = Math.max(0, Math.min(o[0], c[0])), h = Math.max(0, Math.min(o[1], c[1])), f = Math.min(e.worldWidth, Math.max(o[0], c[0])), w = Math.min(e.worldHeight, Math.max(o[1], c[1])), b = Math.floor(d / e.scale), y = Math.floor(h / e.scale), x = Math.max(1, Math.ceil((f - d) / e.scale)), k = Math.max(1, Math.ceil((w - h) / e.scale)), [g, _] = t.worldPixelToScreen([
      d,
      h
    ]), [M, P] = t.worldPixelToScreen([
      f,
      w
    ]), B = M - g, E = P - _;
    n.save(), n.globalCompositeOperation = r, n.drawImage(i, b, y, x, k, g, _, B, E), n.restore();
  }
  function sw() {
    for (const n of fi.values()) n.animate && n.layer.step();
  }
  function ow() {
    return [
      ...fi.keys()
    ];
  }
  function aw(n) {
    var _a2;
    return ((_a2 = fi.get(n)) == null ? void 0 : _a2.blend) ?? "source-over";
  }
  var lw = J('<canvas class="atmospheric-layer-canvas svelte-kh3ffg" aria-hidden="true"></canvas>');
  function cw(n, e) {
    nt(e, true);
    let t = K(null);
    function r() {
      if (!l(t)) return;
      const c = l(t).getContext("2d");
      if (c) {
        c.clearRect(0, 0, l(t).width, l(t).height);
        for (const d of ow()) {
          const h = rw(d);
          h && iw(c, h, e.viewport, aw(d));
        }
      }
    }
    xt(() => {
      e.viewport.panX, e.viewport.panY, e.viewport.zoom, e.viewport.screenWidth, e.viewport.screenHeight, r();
    }), xt(() => {
      l(t) && (l(t).width = e.viewport.screenWidth, l(t).height = e.viewport.screenHeight, r());
    });
    var i = {
      refresh: r
    }, o = lw();
    return Qt(o, (c) => D(t, c), () => l(t)), H(n, o), rt(i);
  }
  function uw(n, e) {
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
      const d = Sg(e, c.type);
      d && i.push({
        id: `engine-${c.type}-${o}`,
        source: "engine",
        manifestId: d.id,
        packId: e,
        frame: c.frame - 1,
        worldX: c.x,
        worldY: c.y,
        xHot: c.xHot,
        yHot: c.yHot
      });
    }
    return i;
  }
  const vc = {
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
  }, dw = 6, fw = 2;
  function Du(n, e, t, r) {
    const i = [];
    let o = e;
    const c = n.toUpperCase();
    for (const d of c) {
      const h = vc[d] ?? vc[" "];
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
      o += (dw + fw) * r;
    }
    return i;
  }
  function Uu(n, e) {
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
  const hw = [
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
  ], pw = "skywriting-smoke", hs = 14, mw = 0.55, gw = 8, vw = 2;
  let Jn = K(false), Qn = K(960), Zn = K(320), ti = K(0), Xa = K("#ff6688"), gr = K(false), cn = K(null);
  const yc = /* @__PURE__ */ new Set();
  function Bu() {
    const n = j.wasmModule, e = 16;
    return {
      w: ((n == null ? void 0 : n.WORLD_W) ?? 120) * e,
      h: ((n == null ? void 0 : n.WORLD_H) ?? 100) * e
    };
  }
  function yw() {
    const { w: n, h: e } = Bu();
    return nw(pw, n, e, {
      animate: true
    });
  }
  function wc(n, e, t) {
    yw().depositHex(n, e, t, mw, gw);
  }
  function $u() {
    return D(Jn, !l(Jn)), l(Jn) && D(cn, null), l(Jn);
  }
  function bc() {
    return l(Jn);
  }
  function ww(n) {
    if (!l(Jn) || n.target instanceof HTMLInputElement || n.target instanceof HTMLTextAreaElement) return false;
    const e = n.key;
    return e === "ArrowLeft" ? (D(Qn, l(Qn) - hs), D(ti, Math.PI, true), D(gr, true), n.preventDefault(), true) : e === "ArrowRight" ? (D(Qn, l(Qn) + hs), D(ti, 0), D(gr, true), n.preventDefault(), true) : e === "ArrowUp" ? (D(Zn, l(Zn) - hs), D(ti, -Math.PI / 2), D(gr, true), n.preventDefault(), true) : e === "ArrowDown" ? (D(Zn, l(Zn) + hs), D(ti, Math.PI / 2), D(gr, true), n.preventDefault(), true) : e === " " ? (D(gr, true), n.preventDefault(), true) : e.length === 1 && /[a-zA-Z0-9!?.\- ]/.test(e) ? (Sw(e), n.preventDefault(), true) : false;
  }
  function bw(n) {
    return l(Jn) ? n.key === " " ? (D(gr, false), true) : [
      "ArrowLeft",
      "ArrowRight",
      "ArrowUp",
      "ArrowDown"
    ].includes(n.key) ? (D(gr, false), true) : false : false;
  }
  function Sw(n) {
    const t = Du(n, l(Qn), l(Zn), 12), r = Uu(t, 4);
    r.length !== 0 && D(cn, {
      text: n,
      color: l(Xa),
      path: r,
      index: 0
    }, true);
  }
  function Wu(n, e = {}) {
    const { w: t, h: r } = Bu(), i = e.pixelScale ?? 12, o = Du(n, e.centerWorldX ?? t * 0.15, e.centerWorldY ?? r * 0.2, i), c = Uu(o, 4);
    c.length !== 0 && (D(Qn, c[0].x, true), D(Zn, c[0].y, true), D(cn, {
      text: n,
      color: e.color ?? l(Xa),
      path: c,
      index: 0
    }, true), zu());
  }
  function _w() {
    if (sw(), l(Jn) && l(gr) && wc(l(Qn), l(Zn), l(Xa)), l(cn)) {
      for (let n = 0; n < vw && l(cn).index < l(cn).path.length; n++) {
        const e = l(cn).path[l(cn).index];
        l(cn).index += 1, D(Qn, e.x, true), D(Zn, e.y, true), D(ti, e.heading, true), wc(e.x, e.y, l(cn).color);
      }
      l(cn).index >= l(cn).path.length && D(cn, null);
    }
    zu();
  }
  function zu() {
    const n = [];
    (l(Jn) || l(cn)) && n.push({
      id: "skywriting-airplane",
      source: "plugin",
      manifestId: "airplane",
      packId: "classic",
      frame: 2,
      worldX: l(Qn),
      worldY: l(Zn),
      heading: l(ti),
      zIndex: 100
    }), mp(n);
  }
  function kw() {
    const n = j.cityPop;
    for (const e of hw) n >= e.pop && !yc.has(e.pop) && (yc.add(e.pop), Wu(e.message, {
      color: e.color
    }));
  }
  var xw = J("<!> <!>", 1), Tw = J('<div class="software-sprite-layer svelte-ulsoaj" aria-hidden="true"><!></div>');
  function Ew(n, e) {
    nt(e, true);
    let t = lt(e, "simulator", 3, null), r = lt(e, "draw", 3, true), i = K(null);
    const o = ee(Ui), c = ee(() => e.getViewport() ?? null);
    function d() {
      var _a2, _b2;
      const x = ((_a2 = t()) == null ? void 0 : _a2.micropolis) ?? null;
      x && pp(uw(x, "classic")), kw(), _w(), (_b2 = l(i)) == null ? void 0 : _b2.refresh();
    }
    function h(x) {
      if (x.key === "`" || x.key === "F9") {
        const k = $u();
        console.info(`Skywriting pilot: ${k ? "ON" : "OFF"} (arrows + space = smoke, type letters to paint)`), x.preventDefault();
        return;
      }
      bc() && ww(x);
    }
    function f(x) {
      bc() && bw(x);
    }
    xt(() => {
      j.cityPop, j.mapRevision, d();
    }), xt(() => {
      if (typeof requestAnimationFrame > "u") return;
      let x = 0;
      const k = () => {
        d(), x = requestAnimationFrame(k);
      };
      return x = requestAnimationFrame(k), () => cancelAnimationFrame(x);
    });
    var w = Tw();
    Ln("keydown", di, h), Ln("keyup", di, f);
    var b = F(w);
    {
      var y = (x) => {
        var k = xw(), g = ft(k);
        Qt(cw(g, {
          get viewport() {
            return l(c);
          }
        }), (P) => D(i, P, true), () => l(i));
        var _ = L(g, 2);
        {
          var M = (P) => {
            var B = tn(), E = ft(B);
            Ge(E, 17, () => l(o), (A) => A.id, (A, O) => {
              Nu(A, {
                get instance() {
                  return l(O);
                },
                get viewport() {
                  return l(c);
                }
              });
            }), H(P, B);
          };
          Ce(_, (P) => {
            r() && P(M);
          });
        }
        H(x, k);
      };
      Ce(b, (x) => {
        l(c) && x(y);
      });
    }
    R(w), H(n, w), rt();
  }
  var Aw = J("<div></div>"), Pw = J('<div class="cursor-label svelte-fhhs4o"> </div>'), Mw = J('<div class="cursor-avatar svelte-fhhs4o" aria-hidden="true"></div>'), Rw = J("<!> <!> <!>", 1), Cw = J('<div class="cursor-layer-root" aria-hidden="true"></div>'), Iw = J('<div class="cursor-layer-dev svelte-fhhs4o" aria-hidden="true"></div>'), Fw = J("<!> <!>", 1);
  function Ow(n, e) {
    nt(e, true);
    let t = lt(e, "backend", 3, "dom"), r = lt(e, "presences", 19, () => []), i = lt(e, "dev", 3, false), o = lt(e, "domFrameRects", 19, () => ({}));
    const c = ee(() => t() === "webgpu" || t() === "both"), d = ee(() => t() === "dom" || t() === "svg" || t() === "both");
    xt(() => {
      l(c) && e.sink && e.sink.setPresences(r());
    });
    const h = Tt(Gh()), f = ee(() => r().filter((A) => {
      var _a2;
      return A.visible ? (((_a2 = A.representations.dom) == null ? void 0 : _a2.length) ?? 0) > 0 ? true : l(d) && A.anchorSpace === "world-tile" : false;
    }));
    function w(A) {
      var _a2;
      const O = A.playerId, W = [];
      return A.anchorSpace === "world-tile" && W.push(`editing-tool-cursor/${O}/inner/bounds`, `editing-tool-cursor/${O}/outer/bounds`), (A.anchorSpace === "screen" || ((_a2 = A.avatar) == null ? void 0 : _a2.attachTo) === "pointer") && W.push(`pointer-cursors/${O}/hotspot/point`), A.avatar && W.push(`player-avatars/${O}/icon/bounds`), W;
    }
    function b() {
      return [
        ...new Set(r().flatMap((A) => w(A)))
      ];
    }
    function y(A) {
      return A.representations.dom ?? [];
    }
    function x() {
      const A = {};
      for (const O of r()) O.visible && (O.anchorSpace === "world-tile" && O.tile && (A[`editing-tool-cursor/${O.playerId}`] = {
        toolId: O.toolId,
        tileX: O.tile.x,
        tileY: O.tile.y,
        tw: O.tile.w ?? 1,
        th: O.tile.h ?? 1,
        styleId: O.styleId,
        rimPolicy: O.rimPolicy ?? (O.local ? "fat" : "thin")
      }), O.anchorSpace === "world-pixel" && O.worldPx && (A[`world-strokes/${O.playerId}`] = {
        toolId: O.toolId,
        x: O.worldPx.x,
        y: O.worldPx.y,
        stroke: O.stroke
      }), O.screen && (A[`pointer-cursors/${O.playerId}`] = {
        x: O.screen.x,
        y: O.screen.y,
        visible: O.visible
      }), O.avatar && (A[`player-avatars/${O.playerId}`] = {
        spriteId: O.avatar.spriteId,
        attachTo: O.avatar.attachTo
      }));
      return A;
    }
    function k() {
      if (!l(c) || !e.stage) return;
      const A = x();
      Object.keys(A).length > 0 && e.stage.measureWrite({
        op: "write",
        schema_version: 1,
        patches: A
      }), e.stage.render();
      const O = b();
      if (O.length > 0) {
        const W = e.stage.measurePatch(O, h.frame);
        qh(h, W);
      }
    }
    function g(A) {
      return h.values[A];
    }
    xt(() => {
      r(), e.localPointer, k();
    });
    var _ = Fw(), M = ft(_);
    {
      var P = (A) => {
        var O = Cw();
        Ge(O, 21, () => l(f), (W) => W.playerId, (W, $) => {
          var Q = Rw(), te = ft(Q);
          {
            var ge = (se) => {
              const ve = ee(() => o()[l($).playerId]), Y = ee(() => g(`editing-tool-cursor/${l($).playerId}/outer/bounds`));
              var _e = tn(), G = ft(_e);
              {
                var we = (z) => {
                  const le = ee(() => l(ve) ?? l(Y).bounds);
                  var me = Aw();
                  let de;
                  pe(() => {
                    de = yt(me, 1, "cursor-tool-frame svelte-fhhs4o", null, de, {
                      local: l($).local
                    }), kt(me, `left:${l(le).x ?? ""}px; top:${l(le).y ?? ""}px; width:${l(le).w ?? ""}px; height:${l(le).h ?? ""}px;`);
                  }), H(z, me);
                };
                Ce(G, (z) => {
                  var _a2;
                  (l(ve) || ((_a2 = l(Y)) == null ? void 0 : _a2.bounds)) && z(we);
                });
              }
              H(se, _e);
            }, fe = ee(() => y(l($)).includes("label") || y(l($)).length === 0 && l($).anchorSpace === "world-tile");
            Ce(te, (se) => {
              l(fe) && se(ge);
            });
          }
          var ce = L(te, 2);
          {
            var Pe = (se) => {
              const ve = ee(() => g(`editing-tool-cursor/${l($).playerId}/outer/bounds`));
              var Y = tn(), _e = ft(Y);
              {
                var G = (we) => {
                  var z = Pw(), le = F(z, true);
                  R(z), pe(() => {
                    kt(z, `left:${l(ve).bounds.x ?? ""}px; top:${l(ve).bounds.y + l(ve).bounds.h}px;`), oe(le, l($).toolId);
                  }), H(we, z);
                };
                Ce(_e, (we) => {
                  var _a2;
                  ((_a2 = l(ve)) == null ? void 0 : _a2.bounds) && we(G);
                });
              }
              H(se, Y);
            }, Se = ee(() => y(l($)).includes("label"));
            Ce(ce, (se) => {
              l(Se) && se(Pe);
            });
          }
          var Ue = L(ce, 2);
          {
            var Oe = (se) => {
              const ve = ee(() => g(`player-avatars/${l($).playerId}/icon/bounds`));
              var Y = tn(), _e = ft(Y);
              {
                var G = (we) => {
                  var z = Mw();
                  pe(() => kt(z, `left:${l(ve).bounds.x ?? ""}px; top:${l(ve).bounds.y ?? ""}px; width:${l(ve).bounds.w ?? ""}px; height:${l(ve).bounds.h ?? ""}px;`)), H(we, z);
                };
                Ce(_e, (we) => {
                  var _a2;
                  ((_a2 = l(ve)) == null ? void 0 : _a2.bounds) && we(G);
                });
              }
              H(se, Y);
            }, Z = ee(() => y(l($)).includes("avatar") && l($).avatar);
            Ce(Ue, (se) => {
              l(Z) && se(Oe);
            });
          }
          H(W, Q);
        }), R(O), H(A, O);
      };
      Ce(M, (A) => {
        l(d) && A(P);
      });
    }
    var B = L(M, 2);
    {
      var E = (A) => {
        var O = Iw();
        pe(() => kt(O, `left:${e.localPointer.x ?? ""}px; top:${e.localPointer.y ?? ""}px;`)), H(A, O);
      };
      Ce(B, (A) => {
        i() && e.localPointer && !e.stage && A(E);
      });
    }
    H(n, _), rt();
  }
  const Ka = Symbol.for("yaml.alias"), Aa = Symbol.for("yaml.document"), vr = Symbol.for("yaml.map"), Hu = Symbol.for("yaml.pair"), Yn = Symbol.for("yaml.scalar"), gi = Symbol.for("yaml.seq"), En = Symbol.for("yaml.node.type"), vi = (n) => !!n && typeof n == "object" && n[En] === Ka, Yi = (n) => !!n && typeof n == "object" && n[En] === Aa, ji = (n) => !!n && typeof n == "object" && n[En] === vr, Nt = (n) => !!n && typeof n == "object" && n[En] === Hu, wt = (n) => !!n && typeof n == "object" && n[En] === Yn, qi = (n) => !!n && typeof n == "object" && n[En] === gi;
  function Ot(n) {
    if (n && typeof n == "object") switch (n[En]) {
      case vr:
      case gi:
        return true;
    }
    return false;
  }
  function Lt(n) {
    if (n && typeof n == "object") switch (n[En]) {
      case Ka:
      case vr:
      case Yn:
      case gi:
        return true;
    }
    return false;
  }
  const Vu = (n) => (wt(n) || Ot(n)) && !!n.anchor, Pr = Symbol("break visit"), Lw = Symbol("skip children"), Li = Symbol("remove node");
  function yi(n, e) {
    const t = Nw(e);
    Yi(n) ? ni(null, n.contents, t, Object.freeze([
      n
    ])) === Li && (n.contents = null) : ni(null, n, t, Object.freeze([]));
  }
  yi.BREAK = Pr;
  yi.SKIP = Lw;
  yi.REMOVE = Li;
  function ni(n, e, t, r) {
    const i = Dw(n, e, t, r);
    if (Lt(i) || Nt(i)) return Uw(n, r, i), ni(n, i, t, r);
    if (typeof i != "symbol") {
      if (Ot(e)) {
        r = Object.freeze(r.concat(e));
        for (let o = 0; o < e.items.length; ++o) {
          const c = ni(o, e.items[o], t, r);
          if (typeof c == "number") o = c - 1;
          else {
            if (c === Pr) return Pr;
            c === Li && (e.items.splice(o, 1), o -= 1);
          }
        }
      } else if (Nt(e)) {
        r = Object.freeze(r.concat(e));
        const o = ni("key", e.key, t, r);
        if (o === Pr) return Pr;
        o === Li && (e.key = null);
        const c = ni("value", e.value, t, r);
        if (c === Pr) return Pr;
        c === Li && (e.value = null);
      }
    }
    return i;
  }
  function Nw(n) {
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
  function Dw(n, e, t, r) {
    var _a2, _b2, _c2, _d2, _e;
    if (typeof t == "function") return t(n, e, r);
    if (ji(e)) return (_a2 = t.Map) == null ? void 0 : _a2.call(t, n, e, r);
    if (qi(e)) return (_b2 = t.Seq) == null ? void 0 : _b2.call(t, n, e, r);
    if (Nt(e)) return (_c2 = t.Pair) == null ? void 0 : _c2.call(t, n, e, r);
    if (wt(e)) return (_d2 = t.Scalar) == null ? void 0 : _d2.call(t, n, e, r);
    if (vi(e)) return (_e = t.Alias) == null ? void 0 : _e.call(t, n, e, r);
  }
  function Uw(n, e, t) {
    const r = e[e.length - 1];
    if (Ot(r)) r.items[n] = t;
    else if (Nt(r)) n === "key" ? r.key = t : r.value = t;
    else if (Yi(r)) r.contents = t;
    else {
      const i = vi(r) ? "alias" : "scalar";
      throw new Error(`Cannot replace node with ${i} parent`);
    }
  }
  const Bw = {
    "!": "%21",
    ",": "%2C",
    "[": "%5B",
    "]": "%5D",
    "{": "%7B",
    "}": "%7D"
  }, $w = (n) => n.replace(/[!,[\]{}]/g, (e) => Bw[e]);
  class en {
    constructor(e, t) {
      this.docStart = null, this.docEnd = false, this.yaml = Object.assign({}, en.defaultYaml, e), this.tags = Object.assign({}, en.defaultTags, t);
    }
    clone() {
      const e = new en(this.yaml, this.tags);
      return e.docStart = this.docStart, e;
    }
    atDocument() {
      const e = new en(this.yaml, this.tags);
      switch (this.yaml.version) {
        case "1.1":
          this.atNextDocument = true;
          break;
        case "1.2":
          this.atNextDocument = false, this.yaml = {
            explicit: en.defaultYaml.explicit,
            version: "1.2"
          }, this.tags = Object.assign({}, en.defaultTags);
          break;
      }
      return e;
    }
    add(e, t) {
      this.atNextDocument && (this.yaml = {
        explicit: en.defaultYaml.explicit,
        version: "1.1"
      }, this.tags = Object.assign({}, en.defaultTags), this.atNextDocument = false);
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
      for (const [t, r] of Object.entries(this.tags)) if (e.startsWith(r)) return t + $w(e.substring(r.length));
      return e[0] === "!" ? e : `!<${e}>`;
    }
    toString(e) {
      const t = this.yaml.explicit ? [
        `%YAML ${this.yaml.version || "1.2"}`
      ] : [], r = Object.entries(this.tags);
      let i;
      if (e && r.length > 0 && Lt(e.contents)) {
        const o = {};
        yi(e.contents, (c, d) => {
          Lt(d) && d.tag && (o[d.tag] = true);
        }), i = Object.keys(o);
      } else i = [];
      for (const [o, c] of r) o === "!!" && c === "tag:yaml.org,2002:" || (!e || i.some((d) => d.startsWith(c))) && t.push(`%TAG ${o} ${c}`);
      return t.join(`
`);
    }
  }
  en.defaultYaml = {
    explicit: false,
    version: "1.2"
  };
  en.defaultTags = {
    "!!": "tag:yaml.org,2002:"
  };
  function Yu(n) {
    if (/[\x00-\x19\s,[\]{}]/.test(n)) {
      const t = `Anchor must not contain whitespace or control characters: ${JSON.stringify(n)}`;
      throw new Error(t);
    }
    return true;
  }
  function ju(n) {
    const e = /* @__PURE__ */ new Set();
    return yi(n, {
      Value(t, r) {
        r.anchor && e.add(r.anchor);
      }
    }), e;
  }
  function qu(n, e) {
    for (let t = 1; ; ++t) {
      const r = `${n}${t}`;
      if (!e.has(r)) return r;
    }
  }
  function Ww(n, e) {
    const t = [], r = /* @__PURE__ */ new Map();
    let i = null;
    return {
      onAnchor: (o) => {
        t.push(o), i ?? (i = ju(n));
        const c = qu(e, i);
        return i.add(c), c;
      },
      setAnchors: () => {
        for (const o of t) {
          const c = r.get(o);
          if (typeof c == "object" && c.anchor && (wt(c.node) || Ot(c.node))) c.node.anchor = c.anchor;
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
  function Tn(n, e, t) {
    if (Array.isArray(n)) return n.map((r, i) => Tn(r, String(i), t));
    if (n && typeof n.toJSON == "function") {
      if (!t || !Vu(n)) return n.toJSON(e, t);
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
  class Ja {
    constructor(e) {
      Object.defineProperty(this, En, {
        value: e
      });
    }
    clone() {
      const e = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
      return this.range && (e.range = this.range.slice()), e;
    }
    toJS(e, { mapAsMap: t, maxAliasCount: r, onAnchor: i, reviver: o } = {}) {
      if (!Yi(e)) throw new TypeError("A document argument is required");
      const c = {
        anchors: /* @__PURE__ */ new Map(),
        doc: e,
        keep: true,
        mapAsMap: t === true,
        mapKeyWarned: false,
        maxAliasCount: typeof r == "number" ? r : 100
      }, d = Tn(this, "", c);
      if (typeof i == "function") for (const { count: h, res: f } of c.anchors.values()) i(f, h);
      return typeof o == "function" ? ri(o, {
        "": d
      }, "", d) : d;
    }
  }
  class Qa extends Ja {
    constructor(e) {
      super(Ka), this.source = e, Object.defineProperty(this, "tag", {
        set() {
          throw new Error("Alias nodes cannot have tags");
        }
      });
    }
    resolve(e, t) {
      if ((t == null ? void 0 : t.maxAliasCount) === 0) throw new ReferenceError("Alias resolution is disabled");
      let r;
      (t == null ? void 0 : t.aliasResolveCache) ? r = t.aliasResolveCache : (r = [], yi(e, {
        Node: (o, c) => {
          (vi(c) || Vu(c)) && r.push(c);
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
      if (d || (Tn(c, null, t), d = r.get(c)), (d == null ? void 0 : d.res) === void 0) {
        const h = "This should not happen: Alias anchor was not resolved?";
        throw new ReferenceError(h);
      }
      if (o >= 0 && (d.count += 1, d.aliasCount === 0 && (d.aliasCount = ks(i, c, r)), d.count * d.aliasCount > o)) {
        const h = "Excessive alias count indicates a resource exhaustion attack";
        throw new ReferenceError(h);
      }
      return d.res;
    }
    toString(e, t, r) {
      const i = `*${this.source}`;
      if (e) {
        if (Yu(this.source), e.options.verifyAliasOrder && !e.anchors.has(this.source)) {
          const o = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
          throw new Error(o);
        }
        if (e.implicitKey) return `${i} `;
      }
      return i;
    }
  }
  function ks(n, e, t) {
    if (vi(e)) {
      const r = e.resolve(n), i = t && r && t.get(r);
      return i ? i.count * i.aliasCount : 0;
    } else if (Ot(e)) {
      let r = 0;
      for (const i of e.items) {
        const o = ks(n, i, t);
        o > r && (r = o);
      }
      return r;
    } else if (Nt(e)) {
      const r = ks(n, e.key, t), i = ks(n, e.value, t);
      return Math.max(r, i);
    }
    return 1;
  }
  const Gu = (n) => !n || typeof n != "function" && typeof n != "object";
  class We extends Ja {
    constructor(e) {
      super(Yn), this.value = e;
    }
    toJSON(e, t) {
      return (t == null ? void 0 : t.keep) ? this.value : Tn(this.value, e, t);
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
  const zw = "tag:yaml.org,2002:";
  function Hw(n, e, t) {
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
  function $i(n, e, t) {
    var _a2, _b2, _c2;
    if (Yi(n) && (n = n.contents), Lt(n)) return n;
    if (Nt(n)) {
      const b = (_b2 = (_a2 = t.schema[vr]).createNode) == null ? void 0 : _b2.call(_a2, t.schema, null, t);
      return b.items.push(n), b;
    }
    (n instanceof String || n instanceof Number || n instanceof Boolean || typeof BigInt < "u" && n instanceof BigInt) && (n = n.valueOf());
    const { aliasDuplicateObjects: r, onAnchor: i, onTagObj: o, schema: c, sourceObjects: d } = t;
    let h;
    if (r && n && typeof n == "object") {
      if (h = d.get(n), h) return h.anchor ?? (h.anchor = i(n)), new Qa(h.anchor);
      h = {
        anchor: null,
        node: null
      }, d.set(n, h);
    }
    (e == null ? void 0 : e.startsWith("!!")) && (e = zw + e.slice(2));
    let f = Hw(n, e, c.tags);
    if (!f) {
      if (n && typeof n.toJSON == "function" && (n = n.toJSON()), !n || typeof n != "object") {
        const b = new We(n);
        return h && (h.node = b), b;
      }
      f = n instanceof Map ? c[vr] : Symbol.iterator in Object(n) ? c[gi] : c[vr];
    }
    o && (o(f), delete t.onTagObj);
    const w = (f == null ? void 0 : f.createNode) ? f.createNode(t.schema, n, t) : typeof ((_c2 = f == null ? void 0 : f.nodeClass) == null ? void 0 : _c2.from) == "function" ? f.nodeClass.from(t.schema, n, t) : new We(n);
    return e ? w.tag = e : f.default || (w.tag = f.tag), h && (h.node = w), w;
  }
  function zs(n, e, t) {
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
    return $i(r, void 0, {
      aliasDuplicateObjects: false,
      keepUndefined: false,
      onAnchor: () => {
        throw new Error("This should not happen, please report a bug.");
      },
      schema: n,
      sourceObjects: /* @__PURE__ */ new Map()
    });
  }
  const Ri = (n) => n == null || typeof n == "object" && !!n[Symbol.iterator]().next().done;
  class Xu extends Ja {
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
      return e && (t.schema = e), t.items = t.items.map((r) => Lt(r) || Nt(r) ? r.clone(e) : r), this.range && (t.range = this.range.slice()), t;
    }
    addIn(e, t) {
      if (Ri(e)) this.add(t);
      else {
        const [r, ...i] = e, o = this.get(r, true);
        if (Ot(o)) o.addIn(i, t);
        else if (o === void 0 && this.schema) this.set(r, zs(this.schema, i, t));
        else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${i}`);
      }
    }
    deleteIn(e) {
      const [t, ...r] = e;
      if (r.length === 0) return this.delete(t);
      const i = this.get(t, true);
      if (Ot(i)) return i.deleteIn(r);
      throw new Error(`Expected YAML collection at ${t}. Remaining path: ${r}`);
    }
    getIn(e, t) {
      const [r, ...i] = e, o = this.get(r, true);
      return i.length === 0 ? !t && wt(o) ? o.value : o : Ot(o) ? o.getIn(i, t) : void 0;
    }
    hasAllNullValues(e) {
      return this.items.every((t) => {
        if (!Nt(t)) return false;
        const r = t.value;
        return r == null || e && wt(r) && r.value == null && !r.commentBefore && !r.comment && !r.tag;
      });
    }
    hasIn(e) {
      const [t, ...r] = e;
      if (r.length === 0) return this.has(t);
      const i = this.get(t, true);
      return Ot(i) ? i.hasIn(r) : false;
    }
    setIn(e, t) {
      const [r, ...i] = e;
      if (i.length === 0) this.set(r, t);
      else {
        const o = this.get(r, true);
        if (Ot(o)) o.setIn(i, t);
        else if (o === void 0 && this.schema) this.set(r, zs(this.schema, i, t));
        else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${i}`);
      }
    }
  }
  const Vw = (n) => n.replace(/^(?!$)(?: $)?/gm, "#");
  function er(n, e) {
    return /^\n+$/.test(n) ? n.substring(1) : e ? n.replace(/^(?! *$)/gm, e) : n;
  }
  const Ir = (n, e, t) => n.endsWith(`
`) ? er(t, e) : t.includes(`
`) ? `
` + er(t, e) : (n.endsWith(" ") ? "" : " ") + t, Ku = "flow", Pa = "block", xs = "quoted";
  function Zs(n, e, t = "flow", { indentAtStart: r, lineWidth: i = 80, minContentWidth: o = 20, onFold: c, onOverflow: d } = {}) {
    if (!i || i < 0) return n;
    i < o && (o = 0);
    const h = Math.max(1 + o, 1 + i - e.length);
    if (n.length <= h) return n;
    const f = [], w = {};
    let b = i - e.length;
    typeof r == "number" && (r > i - Math.max(2, o) ? f.push(0) : b = i - r);
    let y, x, k = false, g = -1, _ = -1, M = -1;
    t === Pa && (g = Sc(n, g, e.length), g !== -1 && (b = g + h));
    for (let B; B = n[g += 1]; ) {
      if (t === xs && B === "\\") {
        switch (_ = g, n[g + 1]) {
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
      if (B === `
`) t === Pa && (g = Sc(n, g, e.length)), b = g + e.length + h, y = void 0;
      else {
        if (B === " " && x && x !== " " && x !== `
` && x !== "	") {
          const E = n[g + 1];
          E && E !== " " && E !== `
` && E !== "	" && (y = g);
        }
        if (g >= b) if (y) f.push(y), b = y + h, y = void 0;
        else if (t === xs) {
          for (; x === " " || x === "	"; ) x = B, B = n[g += 1], k = true;
          const E = g > M + 1 ? g - 2 : _ - 1;
          if (w[E]) return n;
          f.push(E), w[E] = true, b = E + h, y = void 0;
        } else k = true;
      }
      x = B;
    }
    if (k && d && d(), f.length === 0) return n;
    c && c();
    let P = n.slice(0, f[0]);
    for (let B = 0; B < f.length; ++B) {
      const E = f[B], A = f[B + 1] || n.length;
      E === 0 ? P = `
${e}${n.slice(0, A)}` : (t === xs && w[E] && (P += `${n[E]}\\`), P += `
${e}${n.slice(E + 1, A)}`);
    }
    return P;
  }
  function Sc(n, e, t) {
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
  const eo = (n, e) => ({
    indentAtStart: e ? n.indent.length : n.indentAtStart,
    lineWidth: n.options.lineWidth,
    minContentWidth: n.options.minContentWidth
  }), to = (n) => /^(%|---|\.\.\.)/m.test(n);
  function Yw(n, e, t) {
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
  function Ni(n, e) {
    const t = JSON.stringify(n);
    if (e.options.doubleQuotedAsJSON) return t;
    const { implicitKey: r } = e, i = e.options.doubleQuotedMinMultiLineLength, o = e.indent || (to(n) ? "  " : "");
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
    return c = d ? c + t.slice(d) : t, r ? c : Zs(c, o, xs, eo(e, false));
  }
  function Ma(n, e) {
    if (e.options.singleQuote === false || e.implicitKey && n.includes(`
`) || /[ \t]\n|\n[ \t]/.test(n)) return Ni(n, e);
    const t = e.indent || (to(n) ? "  " : ""), r = "'" + n.replace(/'/g, "''").replace(/\n+/g, `$&
${t}`) + "'";
    return e.implicitKey ? r : Zs(r, t, Ku, eo(e, false));
  }
  function ii(n, e) {
    const { singleQuote: t } = e.options;
    let r;
    if (t === false) r = Ni;
    else {
      const i = n.includes('"'), o = n.includes("'");
      i && !o ? r = Ma : o && !i ? r = Ni : r = t ? Ma : Ni;
    }
    return r(n, e);
  }
  let Ra;
  try {
    Ra = new RegExp(`(^|(?<!
))
+(?!
|$)`, "g");
  } catch {
    Ra = /\n+(?!\n|$)/g;
  }
  function Ts({ comment: n, type: e, value: t }, r, i, o) {
    const { blockQuote: c, commentString: d, lineWidth: h } = r.options;
    if (!c || /\n[\t ]+$/.test(t)) return ii(t, r);
    const f = r.indent || (r.forceBlockIndent || to(t) ? "  " : ""), w = c === "literal" ? true : c === "folded" || e === We.BLOCK_FOLDED ? false : e === We.BLOCK_LITERAL ? true : !Yw(t, h, f.length);
    if (!t) return w ? `|
` : `>
`;
    let b, y;
    for (y = t.length; y > 0; --y) {
      const A = t[y - 1];
      if (A !== `
` && A !== "	" && A !== " ") break;
    }
    let x = t.substring(y);
    const k = x.indexOf(`
`);
    k === -1 ? b = "-" : t === x || k !== x.length - 1 ? (b = "+", o && o()) : b = "", x && (t = t.slice(0, -x.length), x[x.length - 1] === `
` && (x = x.slice(0, -1)), x = x.replace(Ra, `$&${f}`));
    let g = false, _, M = -1;
    for (_ = 0; _ < t.length; ++_) {
      const A = t[_];
      if (A === " ") g = true;
      else if (A === `
`) M = _;
      else break;
    }
    let P = t.substring(0, M < _ ? M + 1 : _);
    P && (t = t.substring(P.length), P = P.replace(/\n+/g, `$&${f}`));
    let E = (g ? f ? "2" : "1" : "") + b;
    if (n && (E += " " + d(n.replace(/ ?[\r\n]+/g, " ")), i && i()), !w) {
      const A = t.replace(/\n+/g, `
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g, "$1$2").replace(/\n+/g, `$&${f}`);
      let O = false;
      const W = eo(r, true);
      c !== "folded" && e !== We.BLOCK_FOLDED && (W.onOverflow = () => {
        O = true;
      });
      const $ = Zs(`${P}${A}${x}`, f, Pa, W);
      if (!O) return `>${E}
${f}${$}`;
    }
    return t = t.replace(/\n+/g, `$&${f}`), `|${E}
${f}${P}${t}${x}`;
  }
  function jw(n, e, t, r) {
    const { type: i, value: o } = n, { actualString: c, implicitKey: d, indent: h, indentStep: f, inFlow: w } = e;
    if (d && o.includes(`
`) || w && /[[\]{},]/.test(o)) return ii(o, e);
    if (/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(o)) return d || w || !o.includes(`
`) ? ii(o, e) : Ts(n, e, t, r);
    if (!d && !w && i !== We.PLAIN && o.includes(`
`)) return Ts(n, e, t, r);
    if (to(o)) {
      if (h === "") return e.forceBlockIndent = true, Ts(n, e, t, r);
      if (d && h === f) return ii(o, e);
    }
    const b = o.replace(/\n+/g, `$&
${h}`);
    if (c) {
      const y = (g) => {
        var _a2;
        return g.default && g.tag !== "tag:yaml.org,2002:str" && ((_a2 = g.test) == null ? void 0 : _a2.test(b));
      }, { compat: x, tags: k } = e.doc.schema;
      if (k.some(y) || (x == null ? void 0 : x.some(y))) return ii(o, e);
    }
    return d ? b : Zs(b, h, Ku, eo(e, false));
  }
  function Za(n, e, t, r) {
    const { implicitKey: i, inFlow: o } = e, c = typeof n.value == "string" ? n : Object.assign({}, n, {
      value: String(n.value)
    });
    let { type: d } = n;
    d !== We.QUOTE_DOUBLE && /[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(c.value) && (d = We.QUOTE_DOUBLE);
    const h = (w) => {
      switch (w) {
        case We.BLOCK_FOLDED:
        case We.BLOCK_LITERAL:
          return i || o ? ii(c.value, e) : Ts(c, e, t, r);
        case We.QUOTE_DOUBLE:
          return Ni(c.value, e);
        case We.QUOTE_SINGLE:
          return Ma(c.value, e);
        case We.PLAIN:
          return jw(c, e, t, r);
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
  function Ju(n, e) {
    const t = Object.assign({
      blockQuote: true,
      commentString: Vw,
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
  function qw(n, e) {
    var _a2;
    if (e.tag) {
      const i = n.filter((o) => o.tag === e.tag);
      if (i.length > 0) return i.find((o) => o.format === e.format) ?? i[0];
    }
    let t, r;
    if (wt(e)) {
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
  function Gw(n, e, { anchors: t, doc: r }) {
    if (!r.directives) return "";
    const i = [], o = (wt(n) || Ot(n)) && n.anchor;
    o && Yu(o) && (t.add(o), i.push(`&${o}`));
    const c = n.tag ?? (e.default ? null : e.tag);
    return c && i.push(r.directives.tagString(c)), i.join(" ");
  }
  function hi(n, e, t, r) {
    var _a2;
    if (Nt(n)) return n.toString(e, t, r);
    if (vi(n)) {
      if (e.doc.directives) return n.toString(e);
      if ((_a2 = e.resolvedAliases) == null ? void 0 : _a2.has(n)) throw new TypeError("Cannot stringify circular structure without alias nodes");
      e.resolvedAliases ? e.resolvedAliases.add(n) : e.resolvedAliases = /* @__PURE__ */ new Set([
        n
      ]), n = n.resolve(e.doc);
    }
    let i;
    const o = Lt(n) ? n : e.doc.createNode(n, {
      onTagObj: (h) => i = h
    });
    i ?? (i = qw(e.doc.schema.tags, o));
    const c = Gw(o, i, e);
    c.length > 0 && (e.indentAtStart = (e.indentAtStart ?? 0) + c.length + 1);
    const d = typeof i.stringify == "function" ? i.stringify(o, e, t, r) : wt(o) ? Za(o, e, t, r) : o.toString(e, t, r);
    return c ? wt(o) || d[0] === "{" || d[0] === "[" ? `${c} ${d}` : `${c}
${e.indent}${d}` : d;
  }
  function Xw({ key: n, value: e }, t, r, i) {
    const { allNullValues: o, doc: c, indent: d, indentStep: h, options: { commentString: f, indentSeq: w, simpleKeys: b } } = t;
    let y = Lt(n) && n.comment || null;
    if (b) {
      if (y) throw new Error("With simple keys, key nodes cannot have comments");
      if (Ot(n) || !Lt(n) && typeof n == "object") {
        const W = "With simple keys, collection cannot be used as a key value";
        throw new Error(W);
      }
    }
    let x = !b && (!n || y && e == null && !t.inFlow || Ot(n) || (wt(n) ? n.type === We.BLOCK_FOLDED || n.type === We.BLOCK_LITERAL : typeof n == "object"));
    t = Object.assign({}, t, {
      allNullValues: false,
      implicitKey: !x && (b || !o),
      indent: d + h
    });
    let k = false, g = false, _ = hi(n, t, () => k = true, () => g = true);
    if (!x && !t.inFlow && _.length > 1024) {
      if (b) throw new Error("With simple keys, single line scalar must not span more than 1024 characters");
      x = true;
    }
    if (t.inFlow) {
      if (o || e == null) return k && r && r(), _ === "" ? "?" : x ? `? ${_}` : _;
    } else if (o && !b || e == null && x) return _ = `? ${_}`, y && !k ? _ += Ir(_, t.indent, f(y)) : g && i && i(), _;
    k && (y = null), x ? (y && (_ += Ir(_, t.indent, f(y))), _ = `? ${_}
${d}:`) : (_ = `${_}:`, y && (_ += Ir(_, t.indent, f(y))));
    let M, P, B;
    Lt(e) ? (M = !!e.spaceBefore, P = e.commentBefore, B = e.comment) : (M = false, P = null, B = null, e && typeof e == "object" && (e = c.createNode(e))), t.implicitKey = false, !x && !y && wt(e) && (t.indentAtStart = _.length + 1), g = false, !w && h.length >= 2 && !t.inFlow && !x && qi(e) && !e.flow && !e.tag && !e.anchor && (t.indent = t.indent.substring(2));
    let E = false;
    const A = hi(e, t, () => E = true, () => g = true);
    let O = " ";
    if (y || M || P) {
      if (O = M ? `
` : "", P) {
        const W = f(P);
        O += `
${er(W, t.indent)}`;
      }
      A === "" && !t.inFlow ? O === `
` && B && (O = `

`) : O += `
${t.indent}`;
    } else if (!x && Ot(e)) {
      const W = A[0], $ = A.indexOf(`
`), Q = $ !== -1, te = t.inFlow ?? e.flow ?? e.items.length === 0;
      if (Q || !te) {
        let ge = false;
        if (Q && (W === "&" || W === "!")) {
          let fe = A.indexOf(" ");
          W === "&" && fe !== -1 && fe < $ && A[fe + 1] === "!" && (fe = A.indexOf(" ", fe + 1)), (fe === -1 || $ < fe) && (ge = true);
        }
        ge || (O = `
${t.indent}`);
      }
    } else (A === "" || A[0] === `
`) && (O = "");
    return _ += O + A, t.inFlow ? E && r && r() : B && !E ? _ += Ir(_, t.indent, f(B)) : g && i && i(), _;
  }
  function Qu(n, e) {
    (n === "debug" || n === "warn") && console.warn(e);
  }
  const ps = "<<", nr = {
    identify: (n) => n === ps || typeof n == "symbol" && n.description === ps,
    default: "key",
    tag: "tag:yaml.org,2002:merge",
    test: /^<<$/,
    resolve: () => Object.assign(new We(Symbol(ps)), {
      addToJSMap: Zu
    }),
    stringify: () => ps
  }, Kw = (n, e) => (nr.identify(e) || wt(e) && (!e.type || e.type === We.PLAIN) && nr.identify(e.value)) && (n == null ? void 0 : n.doc.schema.tags.some((t) => t.tag === nr.tag && t.default));
  function Zu(n, e, t) {
    const r = ed(n, t);
    if (qi(r)) for (const i of r.items) Vo(n, e, i);
    else if (Array.isArray(r)) for (const i of r) Vo(n, e, i);
    else Vo(n, e, r);
  }
  function Vo(n, e, t) {
    const r = ed(n, t);
    if (!ji(r)) throw new Error("Merge sources must be maps or map aliases");
    const i = r.toJSON(null, n, Map);
    for (const [o, c] of i) e instanceof Map ? e.has(o) || e.set(o, c) : e instanceof Set ? e.add(o) : Object.prototype.hasOwnProperty.call(e, o) || Object.defineProperty(e, o, {
      value: c,
      writable: true,
      enumerable: true,
      configurable: true
    });
    return e;
  }
  function ed(n, e) {
    return n && vi(e) ? e.resolve(n.doc, n) : e;
  }
  function td(n, e, { key: t, value: r }) {
    if (Lt(t) && t.addToJSMap) t.addToJSMap(n, e, r);
    else if (Kw(n, t)) Zu(n, e, r);
    else {
      const i = Tn(t, "", n);
      if (e instanceof Map) e.set(i, Tn(r, i, n));
      else if (e instanceof Set) e.add(i);
      else {
        const o = Jw(t, i, n), c = Tn(r, o, n);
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
  function Jw(n, e, t) {
    if (e === null) return "";
    if (typeof e != "object") return String(e);
    if (Lt(n) && (t == null ? void 0 : t.doc)) {
      const r = Ju(t.doc, {});
      r.anchors = /* @__PURE__ */ new Set();
      for (const o of t.anchors.keys()) r.anchors.add(o.anchor);
      r.inFlow = true, r.inStringifyKey = true;
      const i = n.toString(r);
      if (!t.mapKeyWarned) {
        let o = JSON.stringify(i);
        o.length > 40 && (o = o.substring(0, 36) + '..."'), Qu(t.doc.options.logLevel, `Keys with collection values will be stringified due to JS Object restrictions: ${o}. Set mapAsMap: true to use object keys.`), t.mapKeyWarned = true;
      }
      return i;
    }
    return JSON.stringify(e);
  }
  function el(n, e, t) {
    const r = $i(n, void 0, t), i = $i(e, void 0, t);
    return new nn(r, i);
  }
  class nn {
    constructor(e, t = null) {
      Object.defineProperty(this, En, {
        value: Hu
      }), this.key = e, this.value = t;
    }
    clone(e) {
      let { key: t, value: r } = this;
      return Lt(t) && (t = t.clone(e)), Lt(r) && (r = r.clone(e)), new nn(t, r);
    }
    toJSON(e, t) {
      const r = (t == null ? void 0 : t.mapAsMap) ? /* @__PURE__ */ new Map() : {};
      return td(t, r, this);
    }
    toString(e, t, r) {
      return (e == null ? void 0 : e.doc) ? Xw(this, e, t, r) : JSON.stringify(this);
    }
  }
  function nd(n, e, t) {
    return (e.inFlow ?? n.flow ? Zw : Qw)(n, e, t);
  }
  function Qw({ comment: n, items: e }, t, { blockItemPrefix: r, flowChars: i, itemIndent: o, onChompKeep: c, onComment: d }) {
    const { indent: h, options: { commentString: f } } = t, w = Object.assign({}, t, {
      indent: o,
      type: null
    });
    let b = false;
    const y = [];
    for (let k = 0; k < e.length; ++k) {
      const g = e[k];
      let _ = null;
      if (Lt(g)) !b && g.spaceBefore && y.push(""), Hs(t, y, g.commentBefore, b), g.comment && (_ = g.comment);
      else if (Nt(g)) {
        const P = Lt(g.key) ? g.key : null;
        P && (!b && P.spaceBefore && y.push(""), Hs(t, y, P.commentBefore, b));
      }
      b = false;
      let M = hi(g, w, () => _ = null, () => b = true);
      _ && (M += Ir(M, o, f(_))), b && _ && (b = false), y.push(r + M);
    }
    let x;
    if (y.length === 0) x = i.start + i.end;
    else {
      x = y[0];
      for (let k = 1; k < y.length; ++k) {
        const g = y[k];
        x += g ? `
${h}${g}` : `
`;
      }
    }
    return n ? (x += `
` + er(f(n), h), d && d()) : b && c && c(), x;
  }
  function Zw({ items: n }, e, { flowChars: t, itemIndent: r }) {
    const { indent: i, indentStep: o, flowCollectionPadding: c, options: { commentString: d } } = e;
    r += o;
    const h = Object.assign({}, e, {
      indent: r,
      inFlow: true,
      type: null
    });
    let f = false, w = 0;
    const b = [];
    for (let k = 0; k < n.length; ++k) {
      const g = n[k];
      let _ = null;
      if (Lt(g)) g.spaceBefore && b.push(""), Hs(e, b, g.commentBefore, false), g.comment && (_ = g.comment);
      else if (Nt(g)) {
        const P = Lt(g.key) ? g.key : null;
        P && (P.spaceBefore && b.push(""), Hs(e, b, P.commentBefore, false), P.comment && (f = true));
        const B = Lt(g.value) ? g.value : null;
        B ? (B.comment && (_ = B.comment), B.commentBefore && (f = true)) : g.value == null && (P == null ? void 0 : P.comment) && (_ = P.comment);
      }
      _ && (f = true);
      let M = hi(g, h, () => _ = null);
      f || (f = b.length > w || M.includes(`
`)), k < n.length - 1 ? M += "," : e.options.trailingComma && (e.options.lineWidth > 0 && (f || (f = b.reduce((P, B) => P + B.length + 2, 2) + (M.length + 2) > e.options.lineWidth)), f && (M += ",")), _ && (M += Ir(M, r, d(_))), b.push(M), w = b.length;
    }
    const { start: y, end: x } = t;
    if (b.length === 0) return y + x;
    if (!f) {
      const k = b.reduce((g, _) => g + _.length + 2, 2);
      f = e.options.lineWidth > 0 && k > e.options.lineWidth;
    }
    if (f) {
      let k = y;
      for (const g of b) k += g ? `
${o}${i}${g}` : `
`;
      return `${k}
${i}${x}`;
    } else return `${y}${c}${b.join(" ")}${c}${x}`;
  }
  function Hs({ indent: n, options: { commentString: e } }, t, r, i) {
    if (r && i && (r = r.replace(/^\n+/, "")), r) {
      const o = er(e(r), n);
      t.push(o.trimStart());
    }
  }
  function Fr(n, e) {
    const t = wt(e) ? e.value : e;
    for (const r of n) if (Nt(r) && (r.key === e || r.key === t || wt(r.key) && r.key.value === t)) return r;
  }
  class xn extends Xu {
    static get tagName() {
      return "tag:yaml.org,2002:map";
    }
    constructor(e) {
      super(vr, e), this.items = [];
    }
    static from(e, t, r) {
      const { keepUndefined: i, replacer: o } = r, c = new this(e), d = (h, f) => {
        if (typeof o == "function") f = o.call(t, h, f);
        else if (Array.isArray(o) && !o.includes(h)) return;
        (f !== void 0 || i) && c.items.push(el(h, f, r));
      };
      if (t instanceof Map) for (const [h, f] of t) d(h, f);
      else if (t && typeof t == "object") for (const h of Object.keys(t)) d(h, t[h]);
      return typeof e.sortMapEntries == "function" && c.items.sort(e.sortMapEntries), c;
    }
    add(e, t) {
      var _a2;
      let r;
      Nt(e) ? r = e : !e || typeof e != "object" || !("key" in e) ? r = new nn(e, e == null ? void 0 : e.value) : r = new nn(e.key, e.value);
      const i = Fr(this.items, r.key), o = (_a2 = this.schema) == null ? void 0 : _a2.sortMapEntries;
      if (i) {
        if (!t) throw new Error(`Key ${r.key} already set`);
        wt(i.value) && Gu(r.value) ? i.value.value = r.value : i.value = r.value;
      } else if (o) {
        const c = this.items.findIndex((d) => o(r, d) < 0);
        c === -1 ? this.items.push(r) : this.items.splice(c, 0, r);
      } else this.items.push(r);
    }
    delete(e) {
      const t = Fr(this.items, e);
      return t ? this.items.splice(this.items.indexOf(t), 1).length > 0 : false;
    }
    get(e, t) {
      var _a2;
      const i = (_a2 = Fr(this.items, e)) == null ? void 0 : _a2.value;
      return (!t && wt(i) ? i.value : i) ?? void 0;
    }
    has(e) {
      return !!Fr(this.items, e);
    }
    set(e, t) {
      this.add(new nn(e, t), true);
    }
    toJSON(e, t, r) {
      const i = r ? new r() : (t == null ? void 0 : t.mapAsMap) ? /* @__PURE__ */ new Map() : {};
      (t == null ? void 0 : t.onCreate) && t.onCreate(i);
      for (const o of this.items) td(t, i, o);
      return i;
    }
    toString(e, t, r) {
      if (!e) return JSON.stringify(this);
      for (const i of this.items) if (!Nt(i)) throw new Error(`Map items must all be pairs; found ${JSON.stringify(i)} instead`);
      return !e.allNullValues && this.hasAllNullValues(false) && (e = Object.assign({}, e, {
        allNullValues: true
      })), nd(this, e, {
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
  const wi = {
    collection: "map",
    default: true,
    nodeClass: xn,
    tag: "tag:yaml.org,2002:map",
    resolve(n, e) {
      return ji(n) || e("Expected a mapping for this tag"), n;
    },
    createNode: (n, e, t) => xn.from(n, e, t)
  };
  class Br extends Xu {
    static get tagName() {
      return "tag:yaml.org,2002:seq";
    }
    constructor(e) {
      super(gi, e), this.items = [];
    }
    add(e) {
      this.items.push(e);
    }
    delete(e) {
      const t = ms(e);
      return typeof t != "number" ? false : this.items.splice(t, 1).length > 0;
    }
    get(e, t) {
      const r = ms(e);
      if (typeof r != "number") return;
      const i = this.items[r];
      return !t && wt(i) ? i.value : i;
    }
    has(e) {
      const t = ms(e);
      return typeof t == "number" && t < this.items.length;
    }
    set(e, t) {
      const r = ms(e);
      if (typeof r != "number") throw new Error(`Expected a valid index, not ${e}.`);
      const i = this.items[r];
      wt(i) && Gu(t) ? i.value = t : this.items[r] = t;
    }
    toJSON(e, t) {
      const r = [];
      (t == null ? void 0 : t.onCreate) && t.onCreate(r);
      let i = 0;
      for (const o of this.items) r.push(Tn(o, String(i++), t));
      return r;
    }
    toString(e, t, r) {
      return e ? nd(this, e, {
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
          o.items.push($i(d, void 0, r));
        }
      }
      return o;
    }
  }
  function ms(n) {
    let e = wt(n) ? n.value : n;
    return e && typeof e == "string" && (e = Number(e)), typeof e == "number" && Number.isInteger(e) && e >= 0 ? e : null;
  }
  const bi = {
    collection: "seq",
    default: true,
    nodeClass: Br,
    tag: "tag:yaml.org,2002:seq",
    resolve(n, e) {
      return qi(n) || e("Expected a sequence for this tag"), n;
    },
    createNode: (n, e, t) => Br.from(n, e, t)
  }, no = {
    identify: (n) => typeof n == "string",
    default: true,
    tag: "tag:yaml.org,2002:str",
    resolve: (n) => n,
    stringify(n, e, t, r) {
      return e = Object.assign({
        actualString: true
      }, e), Za(n, e, t, r);
    }
  }, ro = {
    identify: (n) => n == null,
    createNode: () => new We(null),
    default: true,
    tag: "tag:yaml.org,2002:null",
    test: /^(?:~|[Nn]ull|NULL)?$/,
    resolve: () => new We(null),
    stringify: ({ source: n }, e) => typeof n == "string" && ro.test.test(n) ? n : e.options.nullStr
  }, tl = {
    identify: (n) => typeof n == "boolean",
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,
    resolve: (n) => new We(n[0] === "t" || n[0] === "T"),
    stringify({ source: n, value: e }, t) {
      if (n && tl.test.test(n)) {
        const r = n[0] === "t" || n[0] === "T";
        if (e === r) return n;
      }
      return e ? t.options.trueStr : t.options.falseStr;
    }
  };
  function Un({ format: n, minFractionDigits: e, tag: t, value: r }) {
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
  const rd = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
    resolve: (n) => n.slice(-3).toLowerCase() === "nan" ? NaN : n[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
    stringify: Un
  }, id = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "EXP",
    test: /^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,
    resolve: (n) => parseFloat(n),
    stringify(n) {
      const e = Number(n.value);
      return isFinite(e) ? e.toExponential() : Un(n);
    }
  }, sd = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,
    resolve(n) {
      const e = new We(parseFloat(n)), t = n.indexOf(".");
      return t !== -1 && n[n.length - 1] === "0" && (e.minFractionDigits = n.length - t - 1), e;
    },
    stringify: Un
  }, io = (n) => typeof n == "bigint" || Number.isInteger(n), nl = (n, e, t, { intAsBigInt: r }) => r ? BigInt(n) : parseInt(n.substring(e), t);
  function od(n, e, t) {
    const { value: r } = n;
    return io(r) && r >= 0 ? t + r.toString(e) : Un(n);
  }
  const ad = {
    identify: (n) => io(n) && n >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^0o[0-7]+$/,
    resolve: (n, e, t) => nl(n, 2, 8, t),
    stringify: (n) => od(n, 8, "0o")
  }, ld = {
    identify: io,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9]+$/,
    resolve: (n, e, t) => nl(n, 0, 10, t),
    stringify: Un
  }, cd = {
    identify: (n) => io(n) && n >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^0x[0-9a-fA-F]+$/,
    resolve: (n, e, t) => nl(n, 2, 16, t),
    stringify: (n) => od(n, 16, "0x")
  }, eb = [
    wi,
    bi,
    no,
    ro,
    tl,
    ad,
    ld,
    cd,
    rd,
    id,
    sd
  ];
  function _c(n) {
    return typeof n == "bigint" || Number.isInteger(n);
  }
  const gs = ({ value: n }) => JSON.stringify(n), tb = [
    {
      identify: (n) => typeof n == "string",
      default: true,
      tag: "tag:yaml.org,2002:str",
      resolve: (n) => n,
      stringify: gs
    },
    {
      identify: (n) => n == null,
      createNode: () => new We(null),
      default: true,
      tag: "tag:yaml.org,2002:null",
      test: /^null$/,
      resolve: () => null,
      stringify: gs
    },
    {
      identify: (n) => typeof n == "boolean",
      default: true,
      tag: "tag:yaml.org,2002:bool",
      test: /^true$|^false$/,
      resolve: (n) => n === "true",
      stringify: gs
    },
    {
      identify: _c,
      default: true,
      tag: "tag:yaml.org,2002:int",
      test: /^-?(?:0|[1-9][0-9]*)$/,
      resolve: (n, e, { intAsBigInt: t }) => t ? BigInt(n) : parseInt(n, 10),
      stringify: ({ value: n }) => _c(n) ? n.toString() : JSON.stringify(n)
    },
    {
      identify: (n) => typeof n == "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      test: /^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,
      resolve: (n) => parseFloat(n),
      stringify: gs
    }
  ], nb = {
    default: true,
    tag: "",
    test: /^/,
    resolve(n, e) {
      return e(`Unresolved plain scalar ${JSON.stringify(n)}`), n;
    }
  }, rb = [
    wi,
    bi
  ].concat(tb, nb), rl = {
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
        const h = Math.max(r.options.lineWidth - r.indent.length, r.options.minContentWidth), f = Math.ceil(d.length / h), w = new Array(f);
        for (let b = 0, y = 0; b < f; ++b, y += h) w[b] = d.substr(y, h);
        d = w.join(e === We.BLOCK_LITERAL ? `
` : " ");
      }
      return Za({
        comment: n,
        type: e,
        value: d
      }, r, i, o);
    }
  };
  function ud(n, e) {
    if (qi(n)) for (let t = 0; t < n.items.length; ++t) {
      let r = n.items[t];
      if (!Nt(r)) {
        if (ji(r)) {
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
  function dd(n, e, t) {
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
      i.items.push(el(d, h, t));
    }
    return i;
  }
  const il = {
    collection: "seq",
    default: false,
    tag: "tag:yaml.org,2002:pairs",
    resolve: ud,
    createNode: dd
  };
  class ci extends Br {
    constructor() {
      super(), this.add = xn.prototype.add.bind(this), this.delete = xn.prototype.delete.bind(this), this.get = xn.prototype.get.bind(this), this.has = xn.prototype.has.bind(this), this.set = xn.prototype.set.bind(this), this.tag = ci.tag;
    }
    toJSON(e, t) {
      if (!t) return super.toJSON(e);
      const r = /* @__PURE__ */ new Map();
      (t == null ? void 0 : t.onCreate) && t.onCreate(r);
      for (const i of this.items) {
        let o, c;
        if (Nt(i) ? (o = Tn(i.key, "", t), c = Tn(i.value, o, t)) : o = Tn(i, "", t), r.has(o)) throw new Error("Ordered maps must not include duplicate keys");
        r.set(o, c);
      }
      return r;
    }
    static from(e, t, r) {
      const i = dd(e, t, r), o = new this();
      return o.items = i.items, o;
    }
  }
  ci.tag = "tag:yaml.org,2002:omap";
  const sl = {
    collection: "seq",
    identify: (n) => n instanceof Map,
    nodeClass: ci,
    default: false,
    tag: "tag:yaml.org,2002:omap",
    resolve(n, e) {
      const t = ud(n, e), r = [];
      for (const { key: i } of t.items) wt(i) && (r.includes(i.value) ? e(`Ordered maps must not include duplicate keys: ${i.value}`) : r.push(i.value));
      return Object.assign(new ci(), t);
    },
    createNode: (n, e, t) => ci.from(n, e, t)
  };
  function fd({ value: n, source: e }, t) {
    return e && (n ? hd : pd).test.test(e) ? e : n ? t.options.trueStr : t.options.falseStr;
  }
  const hd = {
    identify: (n) => n === true,
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,
    resolve: () => new We(true),
    stringify: fd
  }, pd = {
    identify: (n) => n === false,
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,
    resolve: () => new We(false),
    stringify: fd
  }, ib = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
    resolve: (n) => n.slice(-3).toLowerCase() === "nan" ? NaN : n[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
    stringify: Un
  }, sb = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "EXP",
    test: /^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,
    resolve: (n) => parseFloat(n.replace(/_/g, "")),
    stringify(n) {
      const e = Number(n.value);
      return isFinite(e) ? e.toExponential() : Un(n);
    }
  }, ob = {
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
    stringify: Un
  }, Gi = (n) => typeof n == "bigint" || Number.isInteger(n);
  function so(n, e, t, { intAsBigInt: r }) {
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
  function ol(n, e, t) {
    const { value: r } = n;
    if (Gi(r)) {
      const i = r.toString(e);
      return r < 0 ? "-" + t + i.substr(1) : t + i;
    }
    return Un(n);
  }
  const ab = {
    identify: Gi,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "BIN",
    test: /^[-+]?0b[0-1_]+$/,
    resolve: (n, e, t) => so(n, 2, 2, t),
    stringify: (n) => ol(n, 2, "0b")
  }, lb = {
    identify: Gi,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^[-+]?0[0-7_]+$/,
    resolve: (n, e, t) => so(n, 1, 8, t),
    stringify: (n) => ol(n, 8, "0")
  }, cb = {
    identify: Gi,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9][0-9_]*$/,
    resolve: (n, e, t) => so(n, 0, 10, t),
    stringify: Un
  }, ub = {
    identify: Gi,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^[-+]?0x[0-9a-fA-F_]+$/,
    resolve: (n, e, t) => so(n, 2, 16, t),
    stringify: (n) => ol(n, 16, "0x")
  };
  class ui extends xn {
    constructor(e) {
      super(e), this.tag = ui.tag;
    }
    add(e) {
      let t;
      Nt(e) ? t = e : e && typeof e == "object" && "key" in e && "value" in e && e.value === null ? t = new nn(e.key, null) : t = new nn(e, null), Fr(this.items, t.key) || this.items.push(t);
    }
    get(e, t) {
      const r = Fr(this.items, e);
      return !t && Nt(r) ? wt(r.key) ? r.key.value : r.key : r;
    }
    set(e, t) {
      if (typeof t != "boolean") throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof t}`);
      const r = Fr(this.items, e);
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
      if (t && Symbol.iterator in Object(t)) for (let c of t) typeof i == "function" && (c = i.call(t, c, c)), o.items.push(el(c, null, r));
      return o;
    }
  }
  ui.tag = "tag:yaml.org,2002:set";
  const al = {
    collection: "map",
    identify: (n) => n instanceof Set,
    nodeClass: ui,
    default: false,
    tag: "tag:yaml.org,2002:set",
    createNode: (n, e, t) => ui.from(n, e, t),
    resolve(n, e) {
      if (ji(n)) {
        if (n.hasAllNullValues(true)) return Object.assign(new ui(), n);
        e("Set items must all have null values");
      } else e("Expected a mapping for this tag");
      return n;
    }
  };
  function ll(n, e) {
    const t = n[0], r = t === "-" || t === "+" ? n.substring(1) : n, i = (c) => e ? BigInt(c) : Number(c), o = r.replace(/_/g, "").split(":").reduce((c, d) => c * i(60) + i(d), i(0));
    return t === "-" ? i(-1) * o : o;
  }
  function md(n) {
    let { value: e } = n, t = (c) => c;
    if (typeof e == "bigint") t = (c) => BigInt(c);
    else if (isNaN(e) || !isFinite(e)) return Un(n);
    let r = "";
    e < 0 && (r = "-", e *= t(-1));
    const i = t(60), o = [
      e % i
    ];
    return e < 60 ? o.unshift(0) : (e = (e - o[0]) / i, o.unshift(e % i), e >= 60 && (e = (e - o[0]) / i, o.unshift(e))), r + o.map((c) => String(c).padStart(2, "0")).join(":").replace(/000000\d*$/, "");
  }
  const gd = {
    identify: (n) => typeof n == "bigint" || Number.isInteger(n),
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "TIME",
    test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,
    resolve: (n, e, { intAsBigInt: t }) => ll(n, t),
    stringify: md
  }, vd = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "TIME",
    test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,
    resolve: (n) => ll(n, false),
    stringify: md
  }, oo = {
    identify: (n) => n instanceof Date,
    default: true,
    tag: "tag:yaml.org,2002:timestamp",
    test: RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),
    resolve(n) {
      const e = n.match(oo.test);
      if (!e) throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");
      const [, t, r, i, o, c, d] = e.map(Number), h = e[7] ? Number((e[7] + "00").substr(1, 3)) : 0;
      let f = Date.UTC(t, r - 1, i, o || 0, c || 0, d || 0, h);
      const w = e[8];
      if (w && w !== "Z") {
        let b = ll(w, false);
        Math.abs(b) < 30 && (b *= 60), f -= 6e4 * b;
      }
      return new Date(f);
    },
    stringify: ({ value: n }) => (n == null ? void 0 : n.toISOString().replace(/(T00:00:00)?\.000Z$/, "")) ?? ""
  }, kc = [
    wi,
    bi,
    no,
    ro,
    hd,
    pd,
    ab,
    lb,
    cb,
    ub,
    ib,
    sb,
    ob,
    rl,
    nr,
    sl,
    il,
    al,
    gd,
    vd,
    oo
  ], xc = /* @__PURE__ */ new Map([
    [
      "core",
      eb
    ],
    [
      "failsafe",
      [
        wi,
        bi,
        no
      ]
    ],
    [
      "json",
      rb
    ],
    [
      "yaml11",
      kc
    ],
    [
      "yaml-1.1",
      kc
    ]
  ]), Tc = {
    binary: rl,
    bool: tl,
    float: sd,
    floatExp: id,
    floatNaN: rd,
    floatTime: vd,
    int: ld,
    intHex: cd,
    intOct: ad,
    intTime: gd,
    map: wi,
    merge: nr,
    null: ro,
    omap: sl,
    pairs: il,
    seq: bi,
    set: al,
    timestamp: oo
  }, db = {
    "tag:yaml.org,2002:binary": rl,
    "tag:yaml.org,2002:merge": nr,
    "tag:yaml.org,2002:omap": sl,
    "tag:yaml.org,2002:pairs": il,
    "tag:yaml.org,2002:set": al,
    "tag:yaml.org,2002:timestamp": oo
  };
  function Yo(n, e, t) {
    const r = xc.get(e);
    if (r && !n) return t && !r.includes(nr) ? r.concat(nr) : r.slice();
    let i = r;
    if (!i) if (Array.isArray(n)) i = [];
    else {
      const o = Array.from(xc.keys()).filter((c) => c !== "yaml11").map((c) => JSON.stringify(c)).join(", ");
      throw new Error(`Unknown schema "${e}"; use one of ${o} or define customTags array`);
    }
    if (Array.isArray(n)) for (const o of n) i = i.concat(o);
    else typeof n == "function" && (i = n(i.slice()));
    return t && (i = i.concat(nr)), i.reduce((o, c) => {
      const d = typeof c == "string" ? Tc[c] : c;
      if (!d) {
        const h = JSON.stringify(c), f = Object.keys(Tc).map((w) => JSON.stringify(w)).join(", ");
        throw new Error(`Unknown custom tag ${h}; use one of ${f}`);
      }
      return o.includes(d) || o.push(d), o;
    }, []);
  }
  const fb = (n, e) => n.key < e.key ? -1 : n.key > e.key ? 1 : 0;
  class cl {
    constructor({ compat: e, customTags: t, merge: r, resolveKnownTags: i, schema: o, sortMapEntries: c, toStringDefaults: d }) {
      this.compat = Array.isArray(e) ? Yo(e, "compat") : e ? Yo(null, e) : null, this.name = typeof o == "string" && o || "core", this.knownTags = i ? db : {}, this.tags = Yo(t, this.name, r), this.toStringOptions = d ?? null, Object.defineProperty(this, vr, {
        value: wi
      }), Object.defineProperty(this, Yn, {
        value: no
      }), Object.defineProperty(this, gi, {
        value: bi
      }), this.sortMapEntries = typeof c == "function" ? c : c === true ? fb : null;
    }
    clone() {
      const e = Object.create(cl.prototype, Object.getOwnPropertyDescriptors(this));
      return e.tags = this.tags.slice(), e;
    }
  }
  function hb(n, e) {
    var _a2;
    const t = [];
    let r = e.directives === true;
    if (e.directives !== false && n.directives) {
      const h = n.directives.toString(n);
      h ? (t.push(h), r = true) : n.directives.docStart && (r = true);
    }
    r && t.push("---");
    const i = Ju(n, e), { commentString: o } = i.options;
    if (n.commentBefore) {
      t.length !== 1 && t.unshift("");
      const h = o(n.commentBefore);
      t.unshift(er(h, ""));
    }
    let c = false, d = null;
    if (n.contents) {
      if (Lt(n.contents)) {
        if (n.contents.spaceBefore && r && t.push(""), n.contents.commentBefore) {
          const w = o(n.contents.commentBefore);
          t.push(er(w, ""));
        }
        i.forceBlockIndent = !!n.comment, d = n.contents.comment;
      }
      const h = d ? void 0 : () => c = true;
      let f = hi(n.contents, i, () => d = null, h);
      d && (f += Ir(f, "", o(d))), (f[0] === "|" || f[0] === ">") && t[t.length - 1] === "---" ? t[t.length - 1] = `--- ${f}` : t.push(f);
    } else t.push(hi(n.contents, i));
    if ((_a2 = n.directives) == null ? void 0 : _a2.docEnd) if (n.comment) {
      const h = o(n.comment);
      h.includes(`
`) ? (t.push("..."), t.push(er(h, ""))) : t.push(`... ${h}`);
    } else t.push("...");
    else {
      let h = n.comment;
      h && c && (h = h.replace(/^\n+/, "")), h && ((!c || d) && t[t.length - 1] !== "" && t.push(""), t.push(er(o(h), "")));
    }
    return t.join(`
`) + `
`;
  }
  class Xi {
    constructor(e, t, r) {
      this.commentBefore = null, this.comment = null, this.errors = [], this.warnings = [], Object.defineProperty(this, En, {
        value: Aa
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
      (r == null ? void 0 : r._directives) ? (this.directives = r._directives.atDocument(), this.directives.yaml.explicit && (c = this.directives.yaml.version)) : this.directives = new en({
        version: c
      }), this.setSchema(c, r), this.contents = e === void 0 ? null : this.createNode(e, i, r);
    }
    clone() {
      const e = Object.create(Xi.prototype, {
        [En]: {
          value: Aa
        }
      });
      return e.commentBefore = this.commentBefore, e.comment = this.comment, e.errors = this.errors.slice(), e.warnings = this.warnings.slice(), e.options = Object.assign({}, this.options), this.directives && (e.directives = this.directives.clone()), e.schema = this.schema.clone(), e.contents = Lt(this.contents) ? this.contents.clone(e.schema) : this.contents, this.range && (e.range = this.range.slice()), e;
    }
    add(e) {
      Qr(this.contents) && this.contents.add(e);
    }
    addIn(e, t) {
      Qr(this.contents) && this.contents.addIn(e, t);
    }
    createAlias(e, t) {
      if (!e.anchor) {
        const r = ju(this);
        e.anchor = !t || r.has(t) ? qu(t || "a", r) : t;
      }
      return new Qa(e.anchor);
    }
    createNode(e, t, r) {
      let i;
      if (typeof t == "function") e = t.call({
        "": e
      }, "", e), i = t;
      else if (Array.isArray(t)) {
        const _ = (P) => typeof P == "number" || P instanceof String || P instanceof Number, M = t.filter(_).map(String);
        M.length > 0 && (t = t.concat(M)), i = t;
      } else r === void 0 && t && (r = t, t = void 0);
      const { aliasDuplicateObjects: o, anchorPrefix: c, flow: d, keepUndefined: h, onTagObj: f, tag: w } = r ?? {}, { onAnchor: b, setAnchors: y, sourceObjects: x } = Ww(this, c || "a"), k = {
        aliasDuplicateObjects: o ?? true,
        keepUndefined: h ?? false,
        onAnchor: b,
        onTagObj: f,
        replacer: i,
        schema: this.schema,
        sourceObjects: x
      }, g = $i(e, w, k);
      return d && Ot(g) && (g.flow = true), y(), g;
    }
    createPair(e, t, r = {}) {
      const i = this.createNode(e, null, r), o = this.createNode(t, null, r);
      return new nn(i, o);
    }
    delete(e) {
      return Qr(this.contents) ? this.contents.delete(e) : false;
    }
    deleteIn(e) {
      return Ri(e) ? this.contents == null ? false : (this.contents = null, true) : Qr(this.contents) ? this.contents.deleteIn(e) : false;
    }
    get(e, t) {
      return Ot(this.contents) ? this.contents.get(e, t) : void 0;
    }
    getIn(e, t) {
      return Ri(e) ? !t && wt(this.contents) ? this.contents.value : this.contents : Ot(this.contents) ? this.contents.getIn(e, t) : void 0;
    }
    has(e) {
      return Ot(this.contents) ? this.contents.has(e) : false;
    }
    hasIn(e) {
      return Ri(e) ? this.contents !== void 0 : Ot(this.contents) ? this.contents.hasIn(e) : false;
    }
    set(e, t) {
      this.contents == null ? this.contents = zs(this.schema, [
        e
      ], t) : Qr(this.contents) && this.contents.set(e, t);
    }
    setIn(e, t) {
      Ri(e) ? this.contents = t : this.contents == null ? this.contents = zs(this.schema, Array.from(e), t) : Qr(this.contents) && this.contents.setIn(e, t);
    }
    setSchema(e, t = {}) {
      typeof e == "number" && (e = String(e));
      let r;
      switch (e) {
        case "1.1":
          this.directives ? this.directives.yaml.version = "1.1" : this.directives = new en({
            version: "1.1"
          }), r = {
            resolveKnownTags: false,
            schema: "yaml-1.1"
          };
          break;
        case "1.2":
        case "next":
          this.directives ? this.directives.yaml.version = e : this.directives = new en({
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
      else if (r) this.schema = new cl(Object.assign(r, t));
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
      }, h = Tn(this.contents, t ?? "", d);
      if (typeof o == "function") for (const { count: f, res: w } of d.anchors.values()) o(w, f);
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
      return hb(this, e);
    }
  }
  function Qr(n) {
    if (Ot(n)) return true;
    throw new Error("Expected a YAML collection as document contents");
  }
  class yd extends Error {
    constructor(e, t, r, i) {
      super(), this.name = e, this.code = r, this.message = i, this.pos = t;
    }
  }
  class Ci extends yd {
    constructor(e, t, r) {
      super("YAMLParseError", e, t, r);
    }
  }
  class pb extends yd {
    constructor(e, t, r) {
      super("YAMLWarning", e, t, r);
    }
  }
  const Ec = (n, e) => (t) => {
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
  function pi(n, { flow: e, indicator: t, next: r, offset: i, onError: o, parentIndent: c, startOnNewline: d }) {
    let h = false, f = d, w = d, b = "", y = "", x = false, k = false, g = null, _ = null, M = null, P = null, B = null, E = null, A = null;
    for (const $ of n) switch (k && ($.type !== "space" && $.type !== "newline" && $.type !== "comma" && o($.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), k = false), g && (f && $.type !== "comment" && $.type !== "newline" && o(g, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), g = null), $.type) {
      case "space":
        !e && (t !== "doc-start" || (r == null ? void 0 : r.type) !== "flow-collection") && $.source.includes("	") && (g = $), w = true;
        break;
      case "comment": {
        w || o($, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
        const Q = $.source.substring(1) || " ";
        b ? b += y + Q : b = Q, y = "", f = false;
        break;
      }
      case "newline":
        f ? b ? b += $.source : (!E || t !== "seq-item-ind") && (h = true) : y += $.source, f = true, x = true, (_ || M) && (P = $), w = true;
        break;
      case "anchor":
        _ && o($, "MULTIPLE_ANCHORS", "A node can have at most one anchor"), $.source.endsWith(":") && o($.offset + $.source.length - 1, "BAD_ALIAS", "Anchor ending in : is ambiguous", true), _ = $, A ?? (A = $.offset), f = false, w = false, k = true;
        break;
      case "tag": {
        M && o($, "MULTIPLE_TAGS", "A node can have at most one tag"), M = $, A ?? (A = $.offset), f = false, w = false, k = true;
        break;
      }
      case t:
        (_ || M) && o($, "BAD_PROP_ORDER", `Anchors and tags must be after the ${$.source} indicator`), E && o($, "UNEXPECTED_TOKEN", `Unexpected ${$.source} in ${e ?? "collection"}`), E = $, f = t === "seq-item-ind" || t === "explicit-key-ind", w = false;
        break;
      case "comma":
        if (e) {
          B && o($, "UNEXPECTED_TOKEN", `Unexpected , in ${e}`), B = $, f = false, w = false;
          break;
        }
      default:
        o($, "UNEXPECTED_TOKEN", `Unexpected ${$.type} token`), f = false, w = false;
    }
    const O = n[n.length - 1], W = O ? O.offset + O.source.length : i;
    return k && r && r.type !== "space" && r.type !== "newline" && r.type !== "comma" && (r.type !== "scalar" || r.source !== "") && o(r.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), g && (f && g.indent <= c || (r == null ? void 0 : r.type) === "block-map" || (r == null ? void 0 : r.type) === "block-seq") && o(g, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), {
      comma: B,
      found: E,
      spaceBefore: h,
      comment: b,
      hasNewline: x,
      anchor: _,
      tag: M,
      newlineAfterProp: P,
      end: W,
      start: A ?? W
    };
  }
  function Wi(n) {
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
          if (Wi(e.key) || Wi(e.value)) return true;
        }
        return false;
      default:
        return true;
    }
  }
  function Ca(n, e, t) {
    if ((e == null ? void 0 : e.type) === "flow-collection") {
      const r = e.end[0];
      r.indent === n && (r.source === "]" || r.source === "}") && Wi(e) && t(r, "BAD_INDENT", "Flow end indicator should be more indented than parent", true);
    }
  }
  function wd(n, e, t) {
    const { uniqueKeys: r } = n.options;
    if (r === false) return false;
    const i = typeof r == "function" ? r : (o, c) => o === c || wt(o) && wt(c) && o.value === c.value;
    return e.some((o) => i(o.key, t));
  }
  const Ac = "All mapping items must start at the same column";
  function mb({ composeNode: n, composeEmptyNode: e }, t, r, i, o) {
    var _a2;
    const c = (o == null ? void 0 : o.nodeClass) ?? xn, d = new c(t.schema);
    t.atRoot && (t.atRoot = false);
    let h = r.offset, f = null;
    for (const w of r.items) {
      const { start: b, key: y, sep: x, value: k } = w, g = pi(b, {
        indicator: "explicit-key-ind",
        next: y ?? (x == null ? void 0 : x[0]),
        offset: h,
        onError: i,
        parentIndent: r.indent,
        startOnNewline: true
      }), _ = !g.found;
      if (_) {
        if (y && (y.type === "block-seq" ? i(h, "BLOCK_AS_IMPLICIT_KEY", "A block sequence may not be used as an implicit map key") : "indent" in y && y.indent !== r.indent && i(h, "BAD_INDENT", Ac)), !g.anchor && !g.tag && !x) {
          f = g.end, g.comment && (d.comment ? d.comment += `
` + g.comment : d.comment = g.comment);
          continue;
        }
        (g.newlineAfterProp || Wi(y)) && i(y ?? b[b.length - 1], "MULTILINE_IMPLICIT_KEY", "Implicit keys need to be on a single line");
      } else ((_a2 = g.found) == null ? void 0 : _a2.indent) !== r.indent && i(h, "BAD_INDENT", Ac);
      t.atKey = true;
      const M = g.end, P = y ? n(t, y, g, i) : e(t, M, b, null, g, i);
      t.schema.compat && Ca(r.indent, y, i), t.atKey = false, wd(t, d.items, P) && i(M, "DUPLICATE_KEY", "Map keys must be unique");
      const B = pi(x ?? [], {
        indicator: "map-value-ind",
        next: k,
        offset: P.range[2],
        onError: i,
        parentIndent: r.indent,
        startOnNewline: !y || y.type === "block-scalar"
      });
      if (h = B.end, B.found) {
        _ && ((k == null ? void 0 : k.type) === "block-map" && !B.hasNewline && i(h, "BLOCK_AS_IMPLICIT_KEY", "Nested mappings are not allowed in compact mappings"), t.options.strict && g.start < B.found.offset - 1024 && i(P.range, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));
        const E = k ? n(t, k, B, i) : e(t, h, x, null, B, i);
        t.schema.compat && Ca(r.indent, k, i), h = E.range[2];
        const A = new nn(P, E);
        t.options.keepSourceTokens && (A.srcToken = w), d.items.push(A);
      } else {
        _ && i(P.range, "MISSING_CHAR", "Implicit map keys need to be followed by map values"), B.comment && (P.comment ? P.comment += `
` + B.comment : P.comment = B.comment);
        const E = new nn(P);
        t.options.keepSourceTokens && (E.srcToken = w), d.items.push(E);
      }
    }
    return f && f < h && i(f, "IMPOSSIBLE", "Map comment with trailing content"), d.range = [
      r.offset,
      h,
      f ?? h
    ], d;
  }
  function gb({ composeNode: n, composeEmptyNode: e }, t, r, i, o) {
    const c = (o == null ? void 0 : o.nodeClass) ?? Br, d = new c(t.schema);
    t.atRoot && (t.atRoot = false), t.atKey && (t.atKey = false);
    let h = r.offset, f = null;
    for (const { start: w, value: b } of r.items) {
      const y = pi(w, {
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
      const x = b ? n(t, b, y, i) : e(t, y.end, w, null, y, i);
      t.schema.compat && Ca(r.indent, b, i), h = x.range[2], d.items.push(x);
    }
    return d.range = [
      r.offset,
      h,
      f ?? h
    ], d;
  }
  function Ki(n, e, t, r) {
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
  const jo = "Block collections are not allowed within flow collections", qo = (n) => n && (n.type === "block-map" || n.type === "block-seq");
  function vb({ composeNode: n, composeEmptyNode: e }, t, r, i, o) {
    var _a2;
    const c = r.start.source === "{", d = c ? "flow map" : "flow sequence", h = (o == null ? void 0 : o.nodeClass) ?? (c ? xn : Br), f = new h(t.schema);
    f.flow = true;
    const w = t.atRoot;
    w && (t.atRoot = false), t.atKey && (t.atKey = false);
    let b = r.offset + r.start.source.length;
    for (let _ = 0; _ < r.items.length; ++_) {
      const M = r.items[_], { start: P, key: B, sep: E, value: A } = M, O = pi(P, {
        flow: d,
        indicator: "explicit-key-ind",
        next: B ?? (E == null ? void 0 : E[0]),
        offset: b,
        onError: i,
        parentIndent: r.indent,
        startOnNewline: false
      });
      if (!O.found) {
        if (!O.anchor && !O.tag && !E && !A) {
          _ === 0 && O.comma ? i(O.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${d}`) : _ < r.items.length - 1 && i(O.start, "UNEXPECTED_TOKEN", `Unexpected empty item in ${d}`), O.comment && (f.comment ? f.comment += `
` + O.comment : f.comment = O.comment), b = O.end;
          continue;
        }
        !c && t.options.strict && Wi(B) && i(B, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
      }
      if (_ === 0) O.comma && i(O.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${d}`);
      else if (O.comma || i(O.start, "MISSING_CHAR", `Missing , between ${d} items`), O.comment) {
        let W = "";
        e: for (const $ of P) switch ($.type) {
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
` + W : $.comment = W, O.comment = O.comment.substring(W.length + 1);
        }
      }
      if (!c && !E && !O.found) {
        const W = A ? n(t, A, O, i) : e(t, O.end, E, null, O, i);
        f.items.push(W), b = W.range[2], qo(A) && i(W.range, "BLOCK_IN_FLOW", jo);
      } else {
        t.atKey = true;
        const W = O.end, $ = B ? n(t, B, O, i) : e(t, W, P, null, O, i);
        qo(B) && i($.range, "BLOCK_IN_FLOW", jo), t.atKey = false;
        const Q = pi(E ?? [], {
          flow: d,
          indicator: "map-value-ind",
          next: A,
          offset: $.range[2],
          onError: i,
          parentIndent: r.indent,
          startOnNewline: false
        });
        if (Q.found) {
          if (!c && !O.found && t.options.strict) {
            if (E) for (const fe of E) {
              if (fe === Q.found) break;
              if (fe.type === "newline") {
                i(fe, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
                break;
              }
            }
            O.start < Q.found.offset - 1024 && i(Q.found, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit flow sequence key");
          }
        } else A && ("source" in A && ((_a2 = A.source) == null ? void 0 : _a2[0]) === ":" ? i(A, "MISSING_CHAR", `Missing space after : in ${d}`) : i(Q.start, "MISSING_CHAR", `Missing , or : between ${d} items`));
        const te = A ? n(t, A, Q, i) : Q.found ? e(t, Q.end, E, null, Q, i) : null;
        te ? qo(A) && i(te.range, "BLOCK_IN_FLOW", jo) : Q.comment && ($.comment ? $.comment += `
` + Q.comment : $.comment = Q.comment);
        const ge = new nn($, te);
        if (t.options.keepSourceTokens && (ge.srcToken = M), c) {
          const fe = f;
          wd(t, fe.items, $) && i(W, "DUPLICATE_KEY", "Map keys must be unique"), fe.items.push(ge);
        } else {
          const fe = new xn(t.schema);
          fe.flow = true, fe.items.push(ge);
          const ce = (te ?? $).range;
          fe.range = [
            $.range[0],
            ce[1],
            ce[2]
          ], f.items.push(fe);
        }
        b = te ? te.range[2] : Q.end;
      }
    }
    const y = c ? "}" : "]", [x, ...k] = r.end;
    let g = b;
    if ((x == null ? void 0 : x.source) === y) g = x.offset + x.source.length;
    else {
      const _ = d[0].toUpperCase() + d.substring(1), M = w ? `${_} must end with a ${y}` : `${_} in block collection must be sufficiently indented and end with a ${y}`;
      i(b, w ? "MISSING_CHAR" : "BAD_INDENT", M), x && x.source.length !== 1 && k.unshift(x);
    }
    if (k.length > 0) {
      const _ = Ki(k, g, t.options.strict, i);
      _.comment && (f.comment ? f.comment += `
` + _.comment : f.comment = _.comment), f.range = [
        r.offset,
        g,
        _.offset
      ];
    } else f.range = [
      r.offset,
      g,
      g
    ];
    return f;
  }
  function Go(n, e, t, r, i, o) {
    const c = t.type === "block-map" ? mb(n, e, t, r, o) : t.type === "block-seq" ? gb(n, e, t, r, o) : vb(n, e, t, r, o), d = c.constructor;
    return i === "!" || i === d.tagName ? (c.tag = d.tagName, c) : (i && (c.tag = i), c);
  }
  function yb(n, e, t, r, i) {
    var _a2;
    const o = r.tag, c = o ? e.directives.tagName(o.source, (y) => i(o, "TAG_RESOLVE_FAILED", y)) : null;
    if (t.type === "block-seq") {
      const { anchor: y, newlineAfterProp: x } = r, k = y && o ? y.offset > o.offset ? y : o : y ?? o;
      k && (!x || x.offset < k.offset) && i(k, "MISSING_CHAR", "Missing newline after block sequence props");
    }
    const d = t.type === "block-map" ? "map" : t.type === "block-seq" ? "seq" : t.start.source === "{" ? "map" : "seq";
    if (!o || !c || c === "!" || c === xn.tagName && d === "map" || c === Br.tagName && d === "seq") return Go(n, e, t, i, c);
    let h = e.schema.tags.find((y) => y.tag === c && y.collection === d);
    if (!h) {
      const y = e.schema.knownTags[c];
      if ((y == null ? void 0 : y.collection) === d) e.schema.tags.push(Object.assign({}, y, {
        default: false
      })), h = y;
      else return y ? i(o, "BAD_COLLECTION_TYPE", `${y.tag} used for ${d} collection, but expects ${y.collection ?? "scalar"}`, true) : i(o, "TAG_RESOLVE_FAILED", `Unresolved tag: ${c}`, true), Go(n, e, t, i, c);
    }
    const f = Go(n, e, t, i, c, h), w = ((_a2 = h.resolve) == null ? void 0 : _a2.call(h, f, (y) => i(o, "TAG_RESOLVE_FAILED", y), e.options)) ?? f, b = Lt(w) ? w : new We(w);
    return b.range = f.range, b.tag = c, (h == null ? void 0 : h.format) && (b.format = h.format), b;
  }
  function wb(n, e, t) {
    const r = e.offset, i = bb(e, n.options.strict, t);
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
    const o = i.mode === ">" ? We.BLOCK_FOLDED : We.BLOCK_LITERAL, c = e.source ? Sb(e.source) : [];
    let d = c.length;
    for (let g = c.length - 1; g >= 0; --g) {
      const _ = c[g][1];
      if (_ === "" || _ === "\r") d = g;
      else break;
    }
    if (d === 0) {
      const g = i.chomp === "+" && c.length > 0 ? `
`.repeat(Math.max(1, c.length - 1)) : "";
      let _ = r + i.length;
      return e.source && (_ += e.source.length), {
        value: g,
        type: o,
        comment: i.comment,
        range: [
          r,
          _,
          _
        ]
      };
    }
    let h = e.indent + i.indent, f = e.offset + i.length, w = 0;
    for (let g = 0; g < d; ++g) {
      const [_, M] = c[g];
      if (M === "" || M === "\r") i.indent === 0 && _.length > h && (h = _.length);
      else {
        _.length < h && t(f + _.length, "MISSING_CHAR", "Block scalars with more-indented leading empty lines must use an explicit indentation indicator"), i.indent === 0 && (h = _.length), w = g, h === 0 && !n.atRoot && t(f, "BAD_INDENT", "Block scalar values in collections must be indented");
        break;
      }
      f += _.length + M.length + 1;
    }
    for (let g = c.length - 1; g >= d; --g) c[g][0].length > h && (d = g + 1);
    let b = "", y = "", x = false;
    for (let g = 0; g < w; ++g) b += c[g][0].slice(h) + `
`;
    for (let g = w; g < d; ++g) {
      let [_, M] = c[g];
      f += _.length + M.length + 1;
      const P = M[M.length - 1] === "\r";
      if (P && (M = M.slice(0, -1)), M && _.length < h) {
        const E = `Block scalar lines must not be less indented than their ${i.indent ? "explicit indentation indicator" : "first line"}`;
        t(f - M.length - (P ? 2 : 1), "BAD_INDENT", E), _ = "";
      }
      o === We.BLOCK_LITERAL ? (b += y + _.slice(h) + M, y = `
`) : _.length > h || M[0] === "	" ? (y === " " ? y = `
` : !x && y === `
` && (y = `

`), b += y + _.slice(h) + M, y = `
`, x = true) : M === "" ? y === `
` ? b += `
` : y = `
` : (b += y + M, y = " ", x = false);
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
    const k = r + i.length + e.source.length;
    return {
      value: b,
      type: o,
      comment: i.comment,
      range: [
        r,
        k,
        k
      ]
    };
  }
  function bb({ offset: n, props: e }, t, r) {
    if (e[0].type !== "block-scalar-header") return r(e[0], "IMPOSSIBLE", "Block scalar header not found"), null;
    const { source: i } = e[0], o = i[0];
    let c = 0, d = "", h = -1;
    for (let y = 1; y < i.length; ++y) {
      const x = i[y];
      if (!d && (x === "-" || x === "+")) d = x;
      else {
        const k = Number(x);
        !c && k ? c = k : h === -1 && (h = n + y);
      }
    }
    h !== -1 && r(h, "UNEXPECTED_TOKEN", `Block scalar header includes extra characters: ${i}`);
    let f = false, w = "", b = i.length;
    for (let y = 1; y < e.length; ++y) {
      const x = e[y];
      switch (x.type) {
        case "space":
          f = true;
        case "newline":
          b += x.source.length;
          break;
        case "comment":
          t && !f && r(x, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters"), b += x.source.length, w = x.source.substring(1);
          break;
        case "error":
          r(x, "UNEXPECTED_TOKEN", x.message), b += x.source.length;
          break;
        default: {
          const k = `Unexpected token in block scalar header: ${x.type}`;
          r(x, "UNEXPECTED_TOKEN", k);
          const g = x.source;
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
  function Sb(n) {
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
  function _b(n, e, t) {
    const { offset: r, type: i, source: o, end: c } = n;
    let d, h;
    const f = (y, x, k) => t(r + y, x, k);
    switch (i) {
      case "scalar":
        d = We.PLAIN, h = kb(o, f);
        break;
      case "single-quoted-scalar":
        d = We.QUOTE_SINGLE, h = xb(o, f);
        break;
      case "double-quoted-scalar":
        d = We.QUOTE_DOUBLE, h = Tb(o, f);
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
    const w = r + o.length, b = Ki(c, w, e, t);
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
  function kb(n, e) {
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
    return t && e(0, "BAD_SCALAR_START", `Plain value cannot start with ${t}`), bd(n);
  }
  function xb(n, e) {
    return (n[n.length - 1] !== "'" || n.length === 1) && e(n.length, "MISSING_CHAR", "Missing closing 'quote"), bd(n.slice(1, -1)).replace(/''/g, "'");
  }
  function bd(n) {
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
  function Tb(n, e) {
    let t = "";
    for (let r = 1; r < n.length - 1; ++r) {
      const i = n[r];
      if (!(i === "\r" && n[r + 1] === `
`)) if (i === `
`) {
        const { fold: o, offset: c } = Eb(n, r);
        t += o, r = c;
      } else if (i === "\\") {
        let o = n[++r];
        const c = Ab[o];
        if (c) t += c;
        else if (o === `
`) for (o = n[r + 1]; o === " " || o === "	"; ) o = n[++r + 1];
        else if (o === "\r" && n[r + 1] === `
`) for (o = n[++r + 1]; o === " " || o === "	"; ) o = n[++r + 1];
        else if (o === "x" || o === "u" || o === "U") {
          const d = o === "x" ? 2 : o === "u" ? 4 : 8;
          t += Pb(n, r + 1, d, e), r += d;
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
  function Eb(n, e) {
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
  const Ab = {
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
  function Pb(n, e, t, r) {
    const i = n.substr(e, t), c = i.length === t && /^[0-9a-fA-F]+$/.test(i) ? parseInt(i, 16) : NaN;
    try {
      return String.fromCodePoint(c);
    } catch {
      const d = n.substr(e - 2, t + 2);
      return r(e - 2, "BAD_DQ_ESCAPE", `Invalid escape sequence ${d}`), d;
    }
  }
  function Sd(n, e, t, r) {
    const { value: i, type: o, comment: c, range: d } = e.type === "block-scalar" ? wb(n, e, r) : _b(e, n.options.strict, r), h = t ? n.directives.tagName(t.source, (b) => r(t, "TAG_RESOLVE_FAILED", b)) : null;
    let f;
    n.options.stringKeys && n.atKey ? f = n.schema[Yn] : h ? f = Mb(n.schema, i, h, t, r) : e.type === "scalar" ? f = Rb(n, i, e, r) : f = n.schema[Yn];
    let w;
    try {
      const b = f.resolve(i, (y) => r(t ?? e, "TAG_RESOLVE_FAILED", y), n.options);
      w = wt(b) ? b : new We(b);
    } catch (b) {
      const y = b instanceof Error ? b.message : String(b);
      r(t ?? e, "TAG_RESOLVE_FAILED", y), w = new We(i);
    }
    return w.range = d, w.source = i, o && (w.type = o), h && (w.tag = h), f.format && (w.format = f.format), c && (w.comment = c), w;
  }
  function Mb(n, e, t, r, i) {
    var _a2;
    if (t === "!") return n[Yn];
    const o = [];
    for (const d of n.tags) if (!d.collection && d.tag === t) if (d.default && d.test) o.push(d);
    else return d;
    for (const d of o) if ((_a2 = d.test) == null ? void 0 : _a2.test(e)) return d;
    const c = n.knownTags[t];
    return c && !c.collection ? (n.tags.push(Object.assign({}, c, {
      default: false,
      test: void 0
    })), c) : (i(r, "TAG_RESOLVE_FAILED", `Unresolved tag: ${t}`, t !== "tag:yaml.org,2002:str"), n[Yn]);
  }
  function Rb({ atKey: n, directives: e, schema: t }, r, i, o) {
    const c = t.tags.find((d) => {
      var _a2;
      return (d.default === true || n && d.default === "key") && ((_a2 = d.test) == null ? void 0 : _a2.test(r));
    }) || t[Yn];
    if (t.compat) {
      const d = t.compat.find((h) => {
        var _a2;
        return h.default && ((_a2 = h.test) == null ? void 0 : _a2.test(r));
      }) ?? t[Yn];
      if (c.tag !== d.tag) {
        const h = e.tagString(c.tag), f = e.tagString(d.tag), w = `Value may be parsed as either ${h} or ${f}`;
        o(i, "TAG_RESOLVE_FAILED", w, true);
      }
    }
    return c;
  }
  function Cb(n, e, t) {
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
  const Ib = {
    composeNode: _d,
    composeEmptyNode: ul
  };
  function _d(n, e, t, r) {
    const i = n.atKey, { spaceBefore: o, comment: c, anchor: d, tag: h } = t;
    let f, w = true;
    switch (e.type) {
      case "alias":
        f = Fb(n, e, r), (d || h) && r(e, "ALIAS_PROPS", "An alias node must not specify any properties");
        break;
      case "scalar":
      case "single-quoted-scalar":
      case "double-quoted-scalar":
      case "block-scalar":
        f = Sd(n, e, h, r), d && (f.anchor = d.source.substring(1));
        break;
      case "block-map":
      case "block-seq":
      case "flow-collection":
        try {
          f = yb(Ib, n, e, t, r), d && (f.anchor = d.source.substring(1));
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
    return f ?? (f = ul(n, e.offset, void 0, null, t, r)), d && f.anchor === "" && r(d, "BAD_ALIAS", "Anchor cannot be an empty string"), i && n.options.stringKeys && (!wt(f) || typeof f.value != "string" || f.tag && f.tag !== "tag:yaml.org,2002:str") && r(h ?? e, "NON_STRING_KEY", "With stringKeys, all keys must be strings"), o && (f.spaceBefore = true), c && (e.type === "scalar" && e.source === "" ? f.comment = c : f.commentBefore = c), n.options.keepSourceTokens && w && (f.srcToken = e), f;
  }
  function ul(n, e, t, r, { spaceBefore: i, comment: o, anchor: c, tag: d, end: h }, f) {
    const w = {
      type: "scalar",
      offset: Cb(e, t, r),
      indent: -1,
      source: ""
    }, b = Sd(n, w, d, f);
    return c && (b.anchor = c.source.substring(1), b.anchor === "" && f(c, "BAD_ALIAS", "Anchor cannot be an empty string")), i && (b.spaceBefore = true), o && (b.comment = o, b.range[2] = h), b;
  }
  function Fb({ options: n }, { offset: e, source: t, end: r }, i) {
    const o = new Qa(t.substring(1));
    o.source === "" && i(e, "BAD_ALIAS", "Alias cannot be an empty string"), o.source.endsWith(":") && i(e + t.length - 1, "BAD_ALIAS", "Alias ending in : is ambiguous", true);
    const c = e + t.length, d = Ki(r, c, n.strict, i);
    return o.range = [
      e,
      c,
      d.offset
    ], d.comment && (o.comment = d.comment), o;
  }
  function Ob(n, e, { offset: t, start: r, value: i, end: o }, c) {
    const d = Object.assign({
      _directives: e
    }, n), h = new Xi(void 0, d), f = {
      atKey: false,
      atRoot: true,
      directives: h.directives,
      options: h.options,
      schema: h.schema
    }, w = pi(r, {
      indicator: "doc-start",
      next: i ?? (o == null ? void 0 : o[0]),
      offset: t,
      onError: c,
      parentIndent: 0,
      startOnNewline: true
    });
    w.found && (h.directives.docStart = true, i && (i.type === "block-map" || i.type === "block-seq") && !w.hasNewline && c(w.end, "MISSING_CHAR", "Block collection cannot start on same line with directives-end marker")), h.contents = i ? _d(f, i, w, c) : ul(f, w.end, r, null, w, c);
    const b = h.contents.range[2], y = Ki(o, b, false, c);
    return y.comment && (h.comment = y.comment), h.range = [
      t,
      b,
      y.offset
    ], h;
  }
  function Pi(n) {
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
  function Pc(n) {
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
  class Lb {
    constructor(e = {}) {
      this.doc = null, this.atDirectives = false, this.prelude = [], this.errors = [], this.warnings = [], this.onError = (t, r, i, o) => {
        const c = Pi(t);
        o ? this.warnings.push(new pb(c, r, i)) : this.errors.push(new Ci(c, r, i));
      }, this.directives = new en({
        version: e.version || "1.2"
      }), this.options = e;
    }
    decorate(e, t) {
      const { comment: r, afterEmptyLine: i } = Pc(this.prelude);
      if (r) {
        const o = e.contents;
        if (t) e.comment = e.comment ? `${e.comment}
${r}` : r;
        else if (i || e.directives.docStart || !o) e.commentBefore = r;
        else if (Ot(o) && !o.flow && o.items.length > 0) {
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
        comment: Pc(this.prelude).comment,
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
            const o = Pi(e);
            o[0] += t, this.onError(o, "BAD_DIRECTIVE", r, i);
          }), this.prelude.push(e.source), this.atDirectives = true;
          break;
        case "document": {
          const t = Ob(this.options, this.directives, e, this.onError);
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
          const t = e.source ? `${e.message}: ${JSON.stringify(e.source)}` : e.message, r = new Ci(Pi(e), "UNEXPECTED_TOKEN", t);
          this.atDirectives || !this.doc ? this.errors.push(r) : this.doc.errors.push(r);
          break;
        }
        case "doc-end": {
          if (!this.doc) {
            const r = "Unexpected doc-end without preceding document";
            this.errors.push(new Ci(Pi(e), "UNEXPECTED_TOKEN", r));
            break;
          }
          this.doc.directives.docEnd = true;
          const t = Ki(e.end, e.offset + e.source.length, this.doc.options.strict, this.onError);
          if (this.decorate(this.doc, true), t.comment) {
            const r = this.doc.comment;
            this.doc.comment = r ? `${r}
${t.comment}` : t.comment;
          }
          this.doc.range[2] = t.offset;
          break;
        }
        default:
          this.errors.push(new Ci(Pi(e), "UNEXPECTED_TOKEN", `Unsupported token ${e.type}`));
      }
    }
    *end(e = false, t = -1) {
      if (this.doc) this.decorate(this.doc, true), yield this.doc, this.doc = null;
      else if (e) {
        const r = Object.assign({
          _directives: this.directives
        }, this.options), i = new Xi(void 0, r);
        this.atDirectives && this.onError(t, "MISSING_CHAR", "Missing directives-end indicator line"), i.range = [
          0,
          t,
          t
        ], this.decorate(i, false), yield i;
      }
    }
  }
  const kd = "\uFEFF", xd = "", Td = "", Ia = "";
  function Nb(n) {
    switch (n) {
      case kd:
        return "byte-order-mark";
      case xd:
        return "doc-mode";
      case Td:
        return "flow-error-end";
      case Ia:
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
  function On(n) {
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
  const Mc = new Set("0123456789ABCDEFabcdef"), Db = new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"), vs = new Set(",[]{}"), Ub = new Set(` ,[]{}
\r	`), Xo = (n) => !n || Ub.has(n);
  class Bb {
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
        if ((r === "---" || r === "...") && On(this.buffer[e + 3])) return -1;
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
      if (e[0] === kd && (yield* this.pushCount(1), e = e.substring(1)), e[0] === "%") {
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
      return yield xd, yield* this.parseLineStart();
    }
    *parseLineStart() {
      const e = this.charAt(0);
      if (!e && !this.atEnd) return this.setNext("line-start");
      if (e === "-" || e === ".") {
        if (!this.atEnd && !this.hasChars(4)) return this.setNext("line-start");
        const t = this.peek(3);
        if ((t === "---" || t === "...") && On(this.charAt(3))) return yield* this.pushCount(3), this.indentValue = 0, this.indentNext = 0, t === "---" ? "doc" : "stream";
      }
      return this.indentValue = yield* this.pushSpaces(false), this.indentNext > this.indentValue && !On(this.charAt(1)) && (this.indentNext = this.indentValue), yield* this.parseBlockStart();
    }
    *parseBlockStart() {
      const [e, t] = this.peek(2);
      if (!t && !this.atEnd) return this.setNext("block-start");
      if ((e === "-" || e === "?" || e === ":") && On(t)) {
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
          return yield* this.pushUntil(Xo), "doc";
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
      if ((r !== -1 && r < this.indentNext && i[0] !== "#" || r === 0 && (i.startsWith("---") || i.startsWith("...")) && On(i[3])) && !(r === this.indentNext - 1 && this.flowLevel === 1 && (i[0] === "]" || i[0] === "}"))) return this.flowLevel = 0, yield Td, yield* this.parseLineStart();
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
          return yield* this.pushUntil(Xo), "flow";
        case '"':
        case "'":
          return this.flowKey = true, yield* this.parseQuotedScalar();
        case ":": {
          const c = this.charAt(1);
          if (this.flowKey || On(c) || c === ",") return this.flowKey = false, yield* this.pushCount(1), yield* this.pushSpaces(true), "flow";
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
      return yield* this.pushUntil((t) => On(t) || t === "#");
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
      return yield Ia, yield* this.pushToIndex(e + 1, true), yield* this.parseLineStart();
    }
    *parsePlainScalar() {
      const e = this.flowLevel > 0;
      let t = this.pos - 1, r = this.pos - 1, i;
      for (; i = this.buffer[++r]; ) if (i === ":") {
        const o = this.buffer[r + 1];
        if (On(o) || e && vs.has(o)) break;
        t = r;
      } else if (On(i)) {
        let o = this.buffer[r + 1];
        if (i === "\r" && (o === `
` ? (r += 1, i = `
`, o = this.buffer[r + 1]) : t = r), o === "#" || e && vs.has(o)) break;
        if (i === `
`) {
          const c = this.continueScalar(r + 1);
          if (c === -1) break;
          r = Math.max(r, c - 2);
        }
      } else {
        if (e && vs.has(i)) break;
        t = r;
      }
      return !i && !this.atEnd ? this.setNext("plain-scalar") : (yield Ia, yield* this.pushToIndex(t + 1, true), e ? "flow" : "doc");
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
          return (yield* this.pushUntil(Xo)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
        case "-":
        case "?":
        case ":": {
          const e = this.flowLevel > 0, t = this.charAt(1);
          if (On(t) || e && vs.has(t)) return e ? this.flowKey && (this.flowKey = false) : this.indentNext = this.indentValue + 1, (yield* this.pushCount(1)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
        }
      }
      return 0;
    }
    *pushTag() {
      if (this.charAt(1) === "<") {
        let e = this.pos + 2, t = this.buffer[e];
        for (; !On(t) && t !== ">"; ) t = this.buffer[++e];
        return yield* this.pushToIndex(t === ">" ? e + 1 : e, false);
      } else {
        let e = this.pos + 1, t = this.buffer[e];
        for (; t; ) if (Db.has(t)) t = this.buffer[++e];
        else if (t === "%" && Mc.has(this.buffer[e + 1]) && Mc.has(this.buffer[e + 2])) t = this.buffer[e += 3];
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
  class $b {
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
  function pr(n, e) {
    for (let t = 0; t < n.length; ++t) if (n[t].type === e) return true;
    return false;
  }
  function Rc(n) {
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
  function Ed(n) {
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
  function ys(n) {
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
  function Cc(n) {
    if (n.start.type === "flow-seq-start") for (const e of n.items) e.sep && !e.value && !pr(e.start, "explicit-key-ind") && !pr(e.sep, "map-value-ind") && (e.key && (e.value = e.key), delete e.key, Ed(e.value) ? e.value.end ? Array.prototype.push.apply(e.value.end, e.sep) : e.value.end = e.sep : Array.prototype.push.apply(e.start, e.sep), delete e.sep);
  }
  class Wb {
    constructor(e) {
      this.atNewLine = true, this.atScalar = false, this.indent = 0, this.offset = 0, this.onKeyLine = false, this.stack = [], this.source = "", this.type = "", this.lexer = new Bb(), this.onNewLine = e;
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
      const t = Nb(e);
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
        switch (t.type === "block-scalar" ? t.indent = "indent" in r ? r.indent : 0 : t.type === "flow-collection" && r.type === "document" && (t.indent = 0), t.type === "flow-collection" && Cc(t), r.type) {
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
          i && !i.sep && !i.value && i.start.length > 0 && Rc(i.start) === -1 && (t.indent === 0 || i.start.every((o) => o.type !== "comment" || o.indent < t.indent)) && (r.type === "document" ? r.end = i.start : r.items.push({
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
          Rc(e.start) !== -1 ? (yield* this.pop(), yield* this.step()) : e.start.push(this.sourceToken);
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
        const t = ys(this.peek(2)), r = Zr(t);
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
            else if (pr(t.sep, "map-value-ind")) this.stack.push({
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
            else if (Ed(t.key) && !pr(t.sep, "newline")) {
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
            else if (pr(t.start, "newline")) Object.assign(t, {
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
            }) : pr(t.sep, "map-value-ind") ? this.stack.push({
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
                if (!t.explicitKey && t.sep && !pr(t.sep, "newline")) {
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
          t.value || pr(t.start, "seq-item-ind") ? e.items.push({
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
          const i = ys(r), o = Zr(i);
          Cc(e);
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
          const t = ys(e), r = Zr(t);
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
          const t = ys(e), r = Zr(t);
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
  function zb(n) {
    const e = n.prettyErrors !== false;
    return {
      lineCounter: n.lineCounter || e && new $b() || null,
      prettyErrors: e
    };
  }
  function Hb(n, e = {}) {
    const { lineCounter: t, prettyErrors: r } = zb(e), i = new Wb(t == null ? void 0 : t.addNewLine), o = new Lb(e);
    let c = null;
    for (const d of o.compose(i.parse(n), true, n.length)) if (!c) c = d;
    else if (c.options.logLevel !== "silent") {
      c.errors.push(new Ci(d.range.slice(0, 2), "MULTIPLE_DOCS", "Source contains multiple documents; please use YAML.parseAllDocuments()"));
      break;
    }
    return r && t && (c.errors.forEach(Ec(n, t)), c.warnings.forEach(Ec(n, t))), c;
  }
  function Ic(n, e, t) {
    let r;
    const i = Hb(n, t);
    if (!i) return null;
    if (i.warnings.forEach((o) => Qu(i.options.logLevel, o)), i.errors.length > 0) {
      if (i.options.logLevel !== "silent") throw i.errors[0];
      i.errors = [];
    }
    return i.toJS(Object.assign({
      reviver: r
    }, t));
  }
  function Fc(n, e, t) {
    let r = null;
    if (Array.isArray(e) && (r = e), n === void 0) {
      const { keepUndefined: i } = {};
      if (!i) return;
    }
    return Yi(n) && !r ? n.toString(t) : new Xi(n, r, t).toString(t);
  }
  const Fa = "SNAPSHOT.yml", Oa = "programs/micropolis/city.mop", Ad = "programs/micropolis/city.yml", Oc = new TextEncoder(), Lc = new TextDecoder();
  function Vb(n, e, t, r = {}, i = "micropolis") {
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
          Fa,
          Oc.encode(Fc(o))
        ],
        [
          Oa,
          _a(n, e)
        ],
        [
          Ad,
          Oc.encode(Fc(c))
        ]
      ]
    };
  }
  function Yb(n, e, t) {
    var _a2;
    const r = (f) => {
      var _a3;
      return (_a3 = t.find(([w]) => w === f)) == null ? void 0 : _a3[1];
    }, i = r(Fa);
    if (!i) throw new Error(`a snapshot has ${Fa}`);
    const o = Ic(Lc.decode(i));
    if ((o == null ? void 0 : o.format) !== "snapshot" || o.version !== 1 || ((_a2 = o.requires) == null ? void 0 : _a2.program) !== "micropolis") throw new Error("not a Micropolis snapshot");
    const c = r(Oa);
    if (!c) throw new Error(`the snapshot has no ${Oa}`);
    if (!ka(n, e, c)) throw new Error("the engine could not load the snapshot's city");
    const d = r(Ad), h = d ? Ic(Lc.decode(d)) : {};
    return h.name && e.setCityName(h.name), {
      header: o,
      sidecar: h
    };
  }
  function jb(n, e, t, r) {
    const i = {
      take() {
        const o = r.get();
        return Vb(n.micropolisengine, n.micropolis, n.ticks, {
          ...o ? {
            view: o
          } : {},
          tool: r.tool(),
          speed: n.speed.id,
          paused: n.paused
        });
      },
      put(o) {
        const { header: c, sidecar: d } = Yb(n.micropolisengine, n.micropolis, o);
        return n.ticks = c.cycles, d.view && r.set(d.view), d.speed && n.setSpeed(js(d.speed)), n.syncMapViews(), n.render(), d;
      },
      commands: e,
      log: t,
      ticks: () => n.ticks
    };
    return globalThis.micropolisPort = i, i;
  }
  var qb = J("<!> <!>", 1), Gb = J('<div class="view-container svelte-1cyu9st" role="application" aria-label="Micropolis"><!> <div class="play-main svelte-1cyu9st"><div class="map-stack svelte-1cyu9st"><!> <!> <!> <!> <!> <!> <!></div> <!></div> <!></div>');
  function Xb(n, e) {
    nt(e, true);
    let t = null, r = K(null), i = null, o = K(false);
    const c = Wv();
    let d = K(null), h = K(false);
    xt(() => {
      const G = () => D(h, !!document.pointerLockElement);
      return document.addEventListener("pointerlockchange", G), () => document.removeEventListener("pointerlockchange", G);
    });
    const f = ee(() => {
      var _a2;
      return l(d) !== null && (((_a2 = l(r)) == null ? void 0 : _a2.drawsPointer()) ?? false);
    });
    xt(() => {
      var _a2;
      (_a2 = l(r)) == null ? void 0 : _a2.liftPointer(l(f)), document.body.classList.toggle("pointer-lifted", l(f));
    });
    function w(G, we) {
      D(d, {
        x: G,
        y: we
      }, true);
    }
    function b(G, we) {
      ou(), typeof (we == null ? void 0 : we.action) == "string" && vt.setActiveTool(we.action), D(d, null);
    }
    function y() {
      au(), D(d, null);
    }
    function x(G) {
      const we = G.target;
      if (!we || we.tagName === "CANVAS" || we.isContentEditable || we.tagName === "TEXTAREA" || we.tagName === "SELECT") return true;
      if (we.tagName === "INPUT") {
        const z = we.type;
        if (![
          "range",
          "checkbox",
          "radio",
          "button",
          "submit",
          "reset"
        ].includes(z) || z === "range" && /^(Arrow|Page|Home|End)/.test(G.key)) return true;
      }
      return !!((G.key === " " || G.key === "Enter") && we.closest('input, button, [role="button"], a'));
    }
    function k(G) {
      var _a2;
      G.defaultPrevented || x(G) || ((_a2 = l(r)) == null ? void 0 : _a2.onkeydown(G));
    }
    function g(G) {
      var _a2, _b2;
      ((_a2 = G.target) == null ? void 0 : _a2.tagName) !== "CANVAS" && ((_b2 = l(r)) == null ? void 0 : _b2.onkeyup(G));
    }
    let _ = K(null);
    xt(() => {
      const G = j.quake;
      if (!(!G.strength || !l(_))) return Kg(l(_), G.strength, G.at);
    });
    function M(G) {
      var _a2;
      ((_a2 = G.target) == null ? void 0 : _a2.closest('input:not([type=range]):not([type=checkbox]):not([type=radio]), textarea, [contenteditable="true"]')) || G.preventDefault();
    }
    function P() {
      var _a2;
      return ((_a2 = l(r)) == null ? void 0 : _a2.getMapViewport()) ?? null;
    }
    const B = "local", E = ee(() => {
      vt.toolRevision, vt.hoverRevision;
      const G = vt.hoverTile, we = vt.activeToolId;
      if (!G) return [];
      const z = Fs(G[0], G[1], we);
      return [
        {
          playerId: B,
          local: true,
          toolId: we,
          anchorSpace: "world-tile",
          visible: true,
          tile: z,
          rimPolicy: "fat",
          representations: {
            dom: []
          }
        }
      ];
    }), A = ee(() => {
      var _a2, _b2;
      j.mapCameraRevision, vt.toolRevision, vt.hoverRevision;
      const G = vt.hoverTile, we = vt.activeToolId, z = (_b2 = (_a2 = l(r)) == null ? void 0 : _a2.getMapViewport) == null ? void 0 : _b2.call(_a2);
      if (!G || !z || z.screenWidth <= 0 || z.screenHeight <= 0) return {};
      const le = Fs(G[0], G[1], we), me = kp(z, le.x, le.y, le.w, le.h);
      return me.w <= 0 || me.h <= 0 ? {} : {
        [B]: me
      };
    });
    let O = null, W = null;
    yr(async () => {
      var _a2;
      if (console.log("MicropolisView: onMount: initializing micropolisengine..."), O = Gp(), W = Xv(), i = () => {
        var _a3, _b2;
        (_b2 = (_a3 = l(r)) == null ? void 0 : _a3.render) == null ? void 0 : _b2.call(_a3);
      }, t = await Fh(j.engineCallback, i), j.attach(t), t.setPaused(true), t.syncMapViews(), await l(r).initialize(t), D(o, ((_a2 = l(r)) == null ? void 0 : _a2.drawsOverlays()) ?? false, true), jb(t, At, Wg, {
        get: () => {
          var _a3;
          return ((_a3 = l(r)) == null ? void 0 : _a3.getView()) ?? null;
        },
        set: (G) => {
          var _a3;
          return (_a3 = l(r)) == null ? void 0 : _a3.setView(G);
        },
        tool: () => vt.activeToolId
      }), t.setPaused(false), console.log("MicropolisView: onMount:", "micropolisSimulator:", t), typeof window < "u") {
        const G = window;
        G.micropolisSkywrite = Wu, G.micropolisSkyPilot = $u;
      }
    }), La(() => {
      console.log("MicropolisView: onDestroy"), O == null ? void 0 : O(), W == null ? void 0 : W(), j.registerMapPan(null), j.registerEarthquake(null), j.detach(), Oh(i || void 0);
    });
    var $ = Gb();
    Ln("keydown", di, k), Ln("keyup", di, g);
    var Q = F($);
    j0(Q, {});
    var te = L(Q, 2), ge = F(te), fe = F(ge);
    Qt(Qg(fe, {
      onpie: w
    }), (G) => D(r, G, true), () => l(r));
    var ce = L(fe, 2);
    {
      let G = ee(() => !l(o));
      Ew(ce, {
        getViewport: P,
        get simulator() {
          return t;
        },
        get draw() {
          return l(G);
        }
      });
    }
    var Pe = L(ce, 2);
    {
      var Se = (G) => {
        Ow(G, {
          backend: "dom",
          get presences() {
            return l(E);
          },
          get domFrameRects() {
            return l(A);
          }
        });
      };
      Ce(Pe, (G) => {
        l(o) || G(Se);
      });
    }
    var Ue = L(Pe, 2);
    cv(Ue, {});
    var Oe = L(Ue, 2);
    Q0(Oe, {});
    var Z = L(Oe, 2);
    pv(Z, {});
    var se = L(Z, 2);
    {
      var ve = (G) => {
        var we = qb(), z = ft(we);
        ku(z, {
          get pie() {
            return c;
          },
          get at() {
            return l(d);
          },
          pressed: true,
          onchoose: b,
          oncancel: y,
          onhighlight: (de, Xe) => su(Xe)
        });
        var le = L(z, 2);
        {
          var me = (de) => {
            $v(de, {
              get rows() {
                return _o.rows;
              },
              get hotX() {
                return _o.hotX;
              },
              get hotY() {
                return _o.hotY;
              },
              get at() {
                return l(d);
              }
            });
          };
          Ce(le, (de) => {
            l(f) && !l(h) && de(me);
          });
        }
        H(G, we);
      };
      Ce(se, (G) => {
        l(d) && G(ve);
      });
    }
    R(ge);
    var Y = L(ge, 2);
    X0(Y, {}), R(te);
    var _e = L(te, 2);
    $0(_e, {}), R($), Qt($, (G) => D(_, G), () => l(_)), Ln("dragstart", $, (G) => G.preventDefault()), be("contextmenu", $, M), H(n, $), rt();
  }
  Dt([
    "contextmenu"
  ]);
  var Kb = J('<meta name="description"/>'), Jb = J('<div class="micropolis-container svelte-3ycfbr"><!></div>');
  h1 = function(n, e) {
    nt(e, true);
    const t = ee(() => {
      var _a2, _b2;
      return ((_b2 = (_a2 = e.data) == null ? void 0 : _a2.node) == null ? void 0 : _b2.title) ?? "Micropolis City";
    }), r = ee(() => {
      var _a2, _b2;
      return ((_b2 = (_a2 = e.data) == null ? void 0 : _a2.node) == null ? void 0 : _b2.description) ?? "";
    });
    var i = Jb();
    hh("3ycfbr", (c) => {
      var d = tn(), h = ft(d);
      {
        var f = (w) => {
          var b = Kb();
          pe(() => ie(b, "content", l(r))), H(w, b);
        };
        Ce(h, (w) => {
          l(r) && w(f);
        });
      }
      dh(() => {
        fh.title = l(t) ?? "";
      }), H(c, d);
    });
    var o = F(i);
    Xb(o, {}), R(i), H(n, i), rt();
  };
})();
export {
  __tla,
  h1 as component,
  u1 as universal
};
