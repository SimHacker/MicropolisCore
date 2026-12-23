const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./BYXhIgl4.js","./ClJyjbNC.js"])))=>i.map(i=>d[i]);
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { d as ph, a as q, f as ee, c as gn, e as Wn } from "./YxHnCgn6.js";
import { o as Sr, a as Ha } from "./atb9ixuJ.js";
import { h as $i, aP as mh, aX as gh, aY as vh, aZ as yh, a_ as Yc, Q as yr, q as wh, Y as Bl, a$ as bh, r as M, b as Sh, m as _h, aw as qc, v as Fr, u as kh, a8 as G, ae as kt, w as l, a9 as N, b0 as gt, p as ut, B as yt, t as he, a as dt, c as L, s as O, x as re, aL as bn, f as vt, b1 as Eo, b2 as di, y as xh, ak as Th } from "./ClJyjbNC.js";
import { d as Dt, a as ye, e as Bn, s as ue } from "./dUS97I7w.js";
import { i as Ie } from "./BW9A9M9w.js";
import { b as Xt } from "./xghlidKw.js";
import { _ as Eh, p as lt, c as Ah } from "./Bxr59ScA.js";
import { t as Ph, s as ft, c as Er } from "./DbZXpVoD.js";
import { d as Mh, r as Rh, c as Ch, C as $l, a as Ih, t as us, p as Lh, D as Oh, b as Fh, P as Ao } from "./DwoEiqi5.js";
import { s as ae, r as Bt, a as Ur, b as Sn } from "./C3ibL9Ej.js";
import { e as Ze, i as xs } from "./BYXhIgl4.js";
import { i as jc } from "./DFYZYsRE.js";
let P1;
let __tla = (async () => {
  var _a2;
  function Po(n, e = {}, t, r) {
    for (var i in t) {
      var o = t[i];
      e[i] !== o && (t[i] == null ? n.style.removeProperty(i) : n.style.setProperty(i, o, r));
    }
  }
  function _t(n, e, t, r) {
    var i = n.__style;
    if ($i || i !== e) {
      var o = Ph(e, r);
      (!$i || o !== n.getAttribute("style")) && (o == null ? n.removeAttribute("style") : n.style.cssText = o), n.__style = e;
    } else r && (Array.isArray(r) ? (Po(n, t == null ? void 0 : t[0], r[0]), Po(n, t == null ? void 0 : t[1], r[1], "important")) : Po(n, t, r));
    return r;
  }
  function Ks(n, e, t = false) {
    if (n.multiple) {
      if (e == null) return;
      if (!gh(e)) return vh();
      for (var r of n.options) r.selected = e.includes(Li(r));
      return;
    }
    for (r of n.options) {
      var i = Li(r);
      if (yh(i, e)) {
        r.selected = true;
        return;
      }
    }
    (!t || e !== void 0) && (n.selectedIndex = -1);
  }
  function Va(n) {
    var e = new MutationObserver(() => {
      Ks(n, n.__value);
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
  function Xc(n, e, t = e) {
    var r = /* @__PURE__ */ new WeakSet(), i = true;
    Yc(n, "change", (o) => {
      var c = o ? "[selected]" : ":checked", d;
      if (n.multiple) d = [].map.call(n.querySelectorAll(c), Li);
      else {
        var p = n.querySelector(c) ?? n.querySelector("option:not([disabled])");
        d = p && Li(p);
      }
      t(d), n.__value = d, yr !== null && r.add(yr);
    }), wh(() => {
      var o = e();
      if (n === document.activeElement) {
        var c = yr;
        if (r.has(c)) return;
      }
      if (Ks(n, o, i), i && o === void 0) {
        var d = n.querySelector(":checked");
        d !== null && (o = Li(d), t(o));
      }
      n.__value = o, i = false;
    }), Va(n);
  }
  function Li(n) {
    return "__value" in n ? n.__value : n.value;
  }
  let Mo = null;
  function Nh() {
    var _a3, _b2;
    if (Mo === null) {
      var n = _h("select");
      n.innerHTML = ph("<option><span>t</span></option>"), Mo = ((_b2 = (_a3 = n.firstChild) == null ? void 0 : _a3.firstChild) == null ? void 0 : _b2.nodeType) === 1;
    }
    return Mo;
  }
  function Dh(n, e) {
    var t = $i;
    Nh() || (Bl(false), n.textContent = "", n.append(bh("")));
    try {
      e();
    } finally {
      t && ($i ? M(n) : (Bl(true), Sh(n)));
    }
  }
  function Uh(n, e, t = e) {
    var r = /* @__PURE__ */ new WeakSet();
    Yc(n, "input", async (i) => {
      var o = i ? n.defaultValue : n.value;
      if (o = Ro(n) ? Co(o) : o, t(o), yr !== null && r.add(yr), await qc(), o !== (o = e())) {
        var c = n.selectionStart, d = n.selectionEnd, p = n.value.length;
        if (n.value = o ?? "", d !== null) {
          var f = n.value.length;
          c === d && d === p && f > p ? (n.selectionStart = f, n.selectionEnd = f) : (n.selectionStart = c, n.selectionEnd = Math.min(d, f));
        }
      }
    }), ($i && n.defaultValue !== n.value || Fr(e) == null && n.value) && (t(Ro(n) ? Co(n.value) : n.value), yr !== null && r.add(yr)), kh(() => {
      var i = e();
      if (n === document.activeElement) {
        var o = yr;
        if (r.has(o)) return;
      }
      Ro(n) && i === Co(n.value) || n.type === "date" && !i && !n.value || i !== n.value && (n.value = i ?? "");
    });
  }
  function Ro(n) {
    var e = n.type;
    return e === "number" || e === "range";
  }
  function Co(n) {
    return n === "" ? null : +n;
  }
  const Cr = [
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
  ], Js = "normal";
  function Zs(n) {
    return Cr.find((e) => e.id === n) ?? Cr.find((e) => e.id === Js);
  }
  function Gc(n) {
    const e = n.engineSpeed === 3 ? 1 : n.engineSpeed === 2 ? 0.3333333333333333 : 0.2;
    return n.ticksPerSecond * n.passes * e / (n.every ?? 1);
  }
  async function Bh(n = {}) {
    var _a3, _b2, _c2, _d2, _e2, _f2;
    var e;
    (function() {
      var _a4;
      function s(D) {
        D = D.split("-")[0];
        for (var K = D.split(".").slice(0, 3); K.length < 3; ) K.push("00");
        return K = K.map((de, xe, Se) => de.padStart(2, "0")), K.join("");
      }
      var a = (D) => [
        D / 1e4 | 0,
        (D / 100 | 0) % 100,
        D % 100
      ].join("."), u = 2147483647, h = typeof process < "u" && ((_a4 = process.versions) == null ? void 0 : _a4.node) ? s(process.versions.node) : u;
      if (h < 180300) throw new Error(`This emscripten-generated code requires node v${a(180300)} (detected v${a(h)})`);
      var v = typeof navigator < "u" && navigator.userAgent;
      if (v) {
        var _ = v.includes("Safari/") && !v.includes("Chrome/") && v.match(/Version\/(\d+\.?\d*\.?\d*)/) ? s(v.match(/Version\/(\d+\.?\d*\.?\d*)/)[1]) : u;
        if (_ < 15e4) throw new Error(`This emscripten-generated code requires Safari v${a(15e4)} (detected v${_})`);
        var A = v.match(/Firefox\/(\d+(?:\.\d+)?)/) ? parseFloat(v.match(/Firefox\/(\d+(?:\.\d+)?)/)[1]) : u;
        if (A < 79) throw new Error(`This emscripten-generated code requires Firefox v79 (detected v${A})`);
        var C = v.match(/Chrome\/(\d+(?:\.\d+)?)/) ? parseFloat(v.match(/Chrome\/(\d+(?:\.\d+)?)/)[1]) : u;
        if (C < 85) throw new Error(`This emscripten-generated code requires Chrome v85 (detected v${C})`);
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
      async function h(v) {
        typeof window == "object" ? window.encodeURIComponent(window.location.pathname.substring(0, window.location.pathname.lastIndexOf("/")) + "/") : typeof process > "u" && typeof location < "u" && encodeURIComponent(location.pathname.substring(0, location.pathname.lastIndexOf("/")) + "/");
        var _ = "build/micropolisengine.data", A = "micropolisengine.data", C = t.locateFile ? t.locateFile(A, "") : A, D = v.remote_package_size;
        async function K(fe, De) {
          if (u) {
            var Ke = d("fs").readFileSync(fe);
            return new Uint8Array(Ke).buffer;
          }
          t.dataFileDownloads || (t.dataFileDownloads = {});
          try {
            var ot = await fetch(fe);
          } catch (Fn) {
            throw new Error(`Network Error: ${fe}`, {
              e: Fn
            });
          }
          if (!ot.ok) throw new Error(`${ot.status}: ${ot.url}`);
          const nt = [], ht = ot.headers, At = Number(ht.get("Content-Length") || De);
          let Wt = 0;
          t.setStatus && t.setStatus("Downloading data...");
          const dn = ot.body.getReader();
          for (; ; ) {
            var { done: Pt, value: Gr } = await dn.read();
            if (Pt) break;
            nt.push(Gr), Wt += Gr.length, t.dataFileDownloads[fe] = {
              loaded: Wt,
              total: At
            };
            let Fn = 0, cs = 0;
            for (const Ul of Object.values(t.dataFileDownloads)) Fn += Ul.loaded, cs += Ul.total;
            t.setStatus && t.setStatus(`Downloading data... (${Fn}/${cs})`);
          }
          const xi = new Uint8Array(nt.map((Fn) => Fn.length).reduce((Fn, cs) => Fn + cs, 0));
          let Dl = 0;
          for (const Fn of nt) xi.set(Fn, Dl), Dl += Fn.length;
          return xi.buffer;
        }
        var de, xe = t.getPreloadedPackage && t.getPreloadedPackage(C, D);
        xe || (de = K(C, D));
        async function Se(fe) {
          function De(ht, At) {
            if (!ht) throw new Error(At);
          }
          fe.FS_createPath("/", "cities", true, true);
          for (var Ke of v.files) {
            var ot = Ke.filename;
            fe.addRunDependency(`fp ${ot}`);
          }
          async function nt(ht) {
            De(ht, "Loading data file failed."), De(ht.constructor.name === ArrayBuffer.name, "bad input to processPackageData " + ht.constructor.name);
            var At = new Uint8Array(ht);
            for (var Wt of v.files) {
              var dn = Wt.filename, Pt = At.subarray(Wt.start, Wt.end);
              fe.FS_createDataFile(dn, null, Pt, true, true, true), fe.removeRunDependency(`fp ${dn}`);
            }
            fe.removeRunDependency("datafile_build/micropolisengine.data");
          }
          fe.addRunDependency("datafile_build/micropolisengine.data"), fe.preloadResults || (fe.preloadResults = {}), fe.preloadResults[_] = {
            fromCache: false
          }, xe || (xe = await de), nt(xe);
        }
        t.calledRun ? Se(t) : (t.preRun || (t.preRun = []), t.preRun.push(Se));
      }
      h({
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
    var p = t.preRun.slice();
    if (!t.preRun) throw "Module.preRun should exist because file support used it; did a pre-js delete it?";
    p.forEach((s) => {
      if (t.preRun.indexOf(s) < 0) throw "All preRun tasks that exist before user pre-js code should remain after; did you replace Module or modify Module.preRun?";
    });
    var f = (s, a) => {
      throw a;
    }, b = import.meta.url, w = "";
    function y(s) {
      return t.locateFile ? t.locateFile(s, w) : w + s;
    }
    var x, k;
    if (o) {
      if (!(((_e2 = (_d2 = globalThis.process) == null ? void 0 : _d2.versions) == null ? void 0 : _e2.node) && ((_f2 = globalThis.process) == null ? void 0 : _f2.type) != "renderer")) throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");
      var m = d("node:fs");
      b.startsWith("file:") && (w = d("node:path").dirname(d("node:url").fileURLToPath(b)) + "/"), k = (a) => {
        a = R(a) ? new URL(a) : a;
        var u = m.readFileSync(a);
        return E(Buffer.isBuffer(u)), u;
      }, x = async (a, u = true) => {
        a = R(a) ? new URL(a) : a;
        var h = m.readFileSync(a, u ? void 0 : "utf8");
        return E(u ? Buffer.isBuffer(h) : typeof h == "string"), h;
      }, process.argv.length > 1 && process.argv[1].replace(/\\/g, "/"), process.argv.slice(2), f = (a, u) => {
        throw process.exitCode = a, u;
      };
    } else if (!c) if (r || i) {
      try {
        w = new URL(".", b).href;
      } catch {
      }
      if (!(globalThis.window || globalThis.WorkerGlobalScope)) throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");
      i && (k = (s) => {
        var a = new XMLHttpRequest();
        return a.open("GET", s, false), a.responseType = "arraybuffer", a.send(null), new Uint8Array(a.response);
      }), x = async (s) => {
        E(!R(s), "readAsync does not work with file:// URLs");
        var a = await fetch(s, {
          credentials: "same-origin"
        });
        if (a.ok) return a.arrayBuffer();
        throw new Error(a.status + " : " + a.url);
      };
    } else throw new Error("environment detection error");
    var S = console.log.bind(console), P = console.error.bind(console);
    E(!c, "shell environment detected but not enabled at build time.  Add `shell` to `-sENVIRONMENT` to enable.");
    var T;
    globalThis.WebAssembly || P("no native wasm support detected");
    var $ = false;
    function E(s, a) {
      s || ce("Assertion failed" + (a ? ": " + a : ""));
    }
    var R = (s) => s.startsWith("file://");
    function B() {
      var s = ko();
      E((s & 3) == 0), s == 0 && (s += 4), ge[s >> 2] = 34821223, ge[s + 4 >> 2] = 2310721022, ge[0] = 1668509029;
    }
    function Z() {
      if (!$) {
        var s = ko();
        s == 0 && (s += 4);
        var a = ge[s >> 2], u = ge[s + 4 >> 2];
        (a != 34821223 || u != 2310721022) && ce(`Stack overflow! Stack cookie has been overwritten at ${Kt(s)}, expected hex dwords 0x89BACDFE and 0x2135467, but received ${Kt(u)} ${Kt(a)}`), ge[0] != 1668509029 && ce("Runtime error: The application has corrupted its heap memory area (address zero)!");
      }
    }
    (() => {
      var s = new Int16Array(1), a = new Int8Array(s.buffer);
      s[0] = 25459, (a[0] !== 115 || a[1] !== 99) && ce("Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)");
    })();
    function F(s) {
      Object.getOwnPropertyDescriptor(t, s) || Object.defineProperty(t, s, {
        configurable: true,
        set() {
          ce(`Attempt to set \`Module.${s}\` after it has already been processed.  This can happen, for example, when code is injected via '--post-js' rather than '--pre-js'`);
        }
      });
    }
    function H(s) {
      return () => E(false, `call to '${s}' via reference taken before Wasm module initialization`);
    }
    function J(s) {
      Object.getOwnPropertyDescriptor(t, s) && ce(`\`Module.${s}\` was supplied but \`${s}\` not included in INCOMING_MODULE_JS_API`);
    }
    function pe(s) {
      return s === "FS_createPath" || s === "FS_createDataFile" || s === "FS_createPreloadedFile" || s === "FS_preloadFile" || s === "FS_unlink" || s === "addRunDependency" || s === "FS_createLazyFile" || s === "FS_createDevice" || s === "removeRunDependency";
    }
    function ie(s) {
      le(s);
    }
    function le(s) {
      Object.getOwnPropertyDescriptor(t, s) || Object.defineProperty(t, s, {
        configurable: true,
        get() {
          var a = `'${s}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)`;
          pe(s) && (a += ". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"), ce(a);
        }
      });
    }
    var Te, me, Me = false;
    function we() {
      var s = ls.buffer;
      ne = new Int8Array(s), ze = new Int16Array(s), Tt = new Uint8Array(s), t.HEAPU16 = Xe = new Uint16Array(s), He = new Int32Array(s), ge = new Uint32Array(s), ke = new Float32Array(s), Ye = new Float64Array(s), Y = new BigInt64Array(s), Je = new BigUint64Array(s);
    }
    E(globalThis.Int32Array && globalThis.Float64Array && Int32Array.prototype.subarray && Int32Array.prototype.set, "JS engine does not provide full typed array support");
    function be() {
      if (t.preRun) for (typeof t.preRun == "function" && (t.preRun = [
        t.preRun
      ]); t.preRun.length; ) Xn(t.preRun.shift());
      F("preRun"), Gt(cn);
    }
    function _e() {
      E(!Me), Me = true, Z(), !t.noFSInit && !g.initialized && g.init(), Xr.__wasm_call_ctors(), g.ignorePermissions = false;
    }
    function Le() {
      if (Z(), t.postRun) for (typeof t.postRun == "function" && (t.postRun = [
        t.postRun
      ]); t.postRun.length; ) ln(t.postRun.shift());
      F("postRun"), Gt(rn);
    }
    function ce(s) {
      var _a4;
      (_a4 = t.onAbort) == null ? void 0 : _a4.call(t, s), s = `Aborted(${s})`, P(s), $ = true;
      var a = new WebAssembly.RuntimeError(s);
      throw me == null ? void 0 : me(a), a;
    }
    function V(s, a) {
      return (...u) => {
        E(Me, `native function \`${s}\` called before runtime initialization`);
        var h = Xr[s];
        return E(h, `exported native function \`${s}\` not found`), E(u.length <= a, `native function \`${s}\` called with ${u.length} args but expects ${a}`), h(...u);
      };
    }
    var z;
    function se() {
      return t.locateFile ? y("micropolisengine.wasm") : new URL("" + new URL("../assets/micropolisengine.B441rtZA.wasm", import.meta.url).href, import.meta.url).href;
    }
    function W(s) {
      if (s == z && T) return new Uint8Array(T);
      if (k) return k(s);
      throw "both async and sync fetching of the wasm failed";
    }
    async function Q(s) {
      if (!T) try {
        var a = await x(s);
        return new Uint8Array(a);
      } catch {
      }
      return W(s);
    }
    async function ve(s, a) {
      try {
        var u = await Q(s), h = await WebAssembly.instantiate(u, a);
        return h;
      } catch (v) {
        P(`failed to asynchronously prepare wasm: ${v}`), R(s) && P(`warning: Loading from a file URI (${s}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`), ce(v);
      }
    }
    async function te(s, a, u) {
      if (!s && !o) try {
        var h = fetch(a, {
          credentials: "same-origin"
        }), v = await WebAssembly.instantiateStreaming(h, u);
        return v;
      } catch (_) {
        P(`wasm streaming compile failed: ${_}`), P("falling back to ArrayBuffer instantiation");
      }
      return ve(a, u);
    }
    function Be() {
      var s = {
        env: Fl,
        wasi_snapshot_preview1: Fl
      };
      return s;
    }
    async function Fe() {
      function s(A, C) {
        return Xr = A.exports, dh(Xr), we(), Xr;
      }
      var a = t;
      function u(A) {
        return E(t === a, "the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?"), a = null, s(A.instance);
      }
      var h = Be();
      if (t.instantiateWasm) return new Promise((A, C) => {
        try {
          t.instantiateWasm(h, (D, K) => {
            A(s(D, K));
          });
        } catch (D) {
          P(`Module.instantiateWasm callback failed with error: ${D}`), C(D);
        }
      });
      z ?? (z = se());
      var v = await te(T, z, h), _ = u(v);
      return _;
    }
    class Ge {
      constructor(a) {
        __publicField(this, "name", "ExitStatus");
        this.message = `Program terminated with exit(${a})`, this.status = a;
      }
    }
    var ze, He, Y, ne, ke, Ye, Xe, ge, Je, Tt, Gt = (s) => {
      for (; s.length > 0; ) s.shift()(t);
    }, rn = [], ln = (s) => rn.push(s), cn = [], Xn = (s) => cn.push(s), _n = true;
    function Kt(s) {
      return E(typeof s == "number", `ptrToString expects a number, got ${typeof s}`), s >>>= 0, "0x" + s.toString(16).padStart(8, "0");
    }
    var Jt = (s) => {
      Jt.shown || (Jt.shown = {}), Jt.shown[s] || (Jt.shown[s] = 1, o && (s = "warning: " + s), P(s));
    }, Zt = globalThis.TextDecoder && new TextDecoder(), Gn = (s, a, u, h) => {
      var v = a + u;
      if (h) return v;
      for (; s[a] && !(a >= v); ) ++a;
      return a;
    }, Qt = (s, a = 0, u, h) => {
      var v = Gn(s, a, u, h);
      if (v - a > 16 && s.buffer && Zt) return Zt.decode(s.subarray(a, v));
      for (var _ = ""; a < v; ) {
        var A = s[a++];
        if (!(A & 128)) {
          _ += String.fromCharCode(A);
          continue;
        }
        var C = s[a++] & 63;
        if ((A & 224) == 192) {
          _ += String.fromCharCode((A & 31) << 6 | C);
          continue;
        }
        var D = s[a++] & 63;
        if ((A & 240) == 224 ? A = (A & 15) << 12 | C << 6 | D : ((A & 248) != 240 && Jt(`Invalid UTF-8 leading byte ${Kt(A)} encountered when deserializing a UTF-8 string in wasm memory to a JS string!`), A = (A & 7) << 18 | C << 12 | D << 6 | s[a++] & 63), A < 65536) _ += String.fromCharCode(A);
        else {
          var K = A - 65536;
          _ += String.fromCharCode(55296 | K >> 10, 56320 | K & 1023);
        }
      }
      return _;
    }, en = (s, a, u) => (E(typeof s == "number", `UTF8ToString expects a number (got ${typeof s})`), s ? Qt(Tt, s, a, u) : ""), rt = (s, a, u, h) => ce(`Assertion failed: ${en(s)}, at: ` + [
      a ? en(a) : "unknown filename",
      u,
      h ? en(h) : "unknown function"
    ]);
    class Vt {
      constructor(a) {
        this.excPtr = a, this.ptr = a - 24;
      }
      set_type(a) {
        ge[this.ptr + 4 >> 2] = a;
      }
      get_type() {
        return ge[this.ptr + 4 >> 2];
      }
      set_destructor(a) {
        ge[this.ptr + 8 >> 2] = a;
      }
      get_destructor() {
        return ge[this.ptr + 8 >> 2];
      }
      set_caught(a) {
        a = a ? 1 : 0, ne[this.ptr + 12] = a;
      }
      get_caught() {
        return ne[this.ptr + 12] != 0;
      }
      set_rethrown(a) {
        a = a ? 1 : 0, ne[this.ptr + 13] = a;
      }
      get_rethrown() {
        return ne[this.ptr + 13] != 0;
      }
      init(a, u) {
        this.set_adjusted_ptr(0), this.set_type(a), this.set_destructor(u);
      }
      set_adjusted_ptr(a) {
        ge[this.ptr + 16 >> 2] = a;
      }
      get_adjusted_ptr() {
        return ge[this.ptr + 16 >> 2];
      }
    }
    var or = (s, a, u) => {
      var h = new Vt(s);
      h.init(a, u), E(false, "Exception thrown, but exception catching is not enabled. Compile with -sNO_DISABLE_EXCEPTION_CATCHING or -sEXCEPTION_CATCHING_ALLOWED=[..] to catch.");
    }, Rn = () => {
      E(Lt.varargs != null);
      var s = He[+Lt.varargs >> 2];
      return Lt.varargs += 4, s;
    }, kn = Rn, Qe = {
      isAbs: (s) => s.charAt(0) === "/",
      splitPath: (s) => {
        var a = /^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;
        return a.exec(s).slice(1);
      },
      normalizeArray: (s, a) => {
        for (var u = 0, h = s.length - 1; h >= 0; h--) {
          var v = s[h];
          v === "." ? s.splice(h, 1) : v === ".." ? (s.splice(h, 1), u++) : u && (s.splice(h, 1), u--);
        }
        if (a) for (; u; u--) s.unshift("..");
        return s;
      },
      normalize: (s) => {
        var a = Qe.isAbs(s), u = s.slice(-1) === "/";
        return s = Qe.normalizeArray(s.split("/").filter((h) => !!h), !a).join("/"), !s && !a && (s = "."), s && u && (s += "/"), (a ? "/" : "") + s;
      },
      dirname: (s) => {
        var a = Qe.splitPath(s), u = a[0], h = a[1];
        return !u && !h ? "." : (h && (h = h.slice(0, -1)), u + h);
      },
      basename: (s) => s && s.match(/([^\/]+|\/)\/*$/)[1],
      join: (...s) => Qe.normalize(s.join("/")),
      join2: (s, a) => Qe.normalize(s + "/" + a)
    }, vn = () => {
      if (o) {
        var s = d("node:crypto");
        return (a) => s.randomFillSync(a);
      }
      return (a) => (crypto.getRandomValues(a), 0);
    }, Cn = (s) => (Cn = vn())(s), yn = {
      resolve: (...s) => {
        for (var a = "", u = false, h = s.length - 1; h >= -1 && !u; h--) {
          var v = h >= 0 ? s[h] : g.cwd();
          if (typeof v != "string") throw new TypeError("Arguments to path.resolve must be strings");
          if (!v) return "";
          a = v + "/" + a, u = Qe.isAbs(v);
        }
        return a = Qe.normalizeArray(a.split("/").filter((_) => !!_), !u).join("/"), (u ? "/" : "") + a || ".";
      },
      relative: (s, a) => {
        s = yn.resolve(s).slice(1), a = yn.resolve(a).slice(1);
        function u(K) {
          for (var de = 0; de < K.length && K[de] === ""; de++) ;
          for (var xe = K.length - 1; xe >= 0 && K[xe] === ""; xe--) ;
          return de > xe ? [] : K.slice(de, xe - de + 1);
        }
        for (var h = u(s.split("/")), v = u(a.split("/")), _ = Math.min(h.length, v.length), A = _, C = 0; C < _; C++) if (h[C] !== v[C]) {
          A = C;
          break;
        }
        for (var D = [], C = A; C < h.length; C++) D.push("..");
        return D = D.concat(v.slice(A)), D.join("/");
      }
    }, Hn = [], Vn = (s) => {
      for (var a = 0, u = 0; u < s.length; ++u) {
        var h = s.charCodeAt(u);
        h <= 127 ? a++ : h <= 2047 ? a += 2 : h >= 55296 && h <= 57343 ? (a += 4, ++u) : a += 3;
      }
      return a;
    }, ar = (s, a, u, h) => {
      if (E(typeof s == "string", `stringToUTF8Array expects a string (got ${typeof s})`), !(h > 0)) return 0;
      for (var v = u, _ = u + h - 1, A = 0; A < s.length; ++A) {
        var C = s.codePointAt(A);
        if (C <= 127) {
          if (u >= _) break;
          a[u++] = C;
        } else if (C <= 2047) {
          if (u + 1 >= _) break;
          a[u++] = 192 | C >> 6, a[u++] = 128 | C & 63;
        } else if (C <= 65535) {
          if (u + 2 >= _) break;
          a[u++] = 224 | C >> 12, a[u++] = 128 | C >> 6 & 63, a[u++] = 128 | C & 63;
        } else {
          if (u + 3 >= _) break;
          C > 1114111 && Jt(`Invalid Unicode code point ${Kt(C)} encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF).`), a[u++] = 240 | C >> 18, a[u++] = 128 | C >> 12 & 63, a[u++] = 128 | C >> 6 & 63, a[u++] = 128 | C & 63, A++;
        }
      }
      return a[u] = 0, u - v;
    }, _r = (s, a, u) => {
      var h = Vn(s) + 1, v = new Array(h), _ = ar(s, v, 0, v.length);
      return v.length = _, v;
    }, Wr = () => {
      var _a4;
      if (!Hn.length) {
        var s = null;
        if (o) {
          var a = 256, u = Buffer.alloc(a), h = 0, v = process.stdin.fd;
          try {
            h = m.readSync(v, u, 0, a);
          } catch (_) {
            if (_.toString().includes("EOF")) h = 0;
            else throw _;
          }
          h > 0 && (s = u.slice(0, h).toString("utf-8"));
        } else ((_a4 = globalThis.window) == null ? void 0 : _a4.prompt) && (s = window.prompt("Input: "), s !== null && (s += `
`));
        if (!s) return null;
        Hn = _r(s);
      }
      return Hn.shift();
    }, wn = {
      ttys: [],
      init() {
      },
      shutdown() {
      },
      register(s, a) {
        wn.ttys[s] = {
          input: [],
          output: [],
          ops: a
        }, g.registerDevice(s, wn.stream_ops);
      },
      stream_ops: {
        open(s) {
          var a = wn.ttys[s.node.rdev];
          if (!a) throw new g.ErrnoError(43);
          s.tty = a, s.seekable = false;
        },
        close(s) {
          s.tty.ops.fsync(s.tty);
        },
        fsync(s) {
          s.tty.ops.fsync(s.tty);
        },
        read(s, a, u, h, v) {
          if (!s.tty || !s.tty.ops.get_char) throw new g.ErrnoError(60);
          for (var _ = 0, A = 0; A < h; A++) {
            var C;
            try {
              C = s.tty.ops.get_char(s.tty);
            } catch {
              throw new g.ErrnoError(29);
            }
            if (C === void 0 && _ === 0) throw new g.ErrnoError(6);
            if (C == null) break;
            _++, a[u + A] = C;
          }
          return _ && (s.node.atime = Date.now()), _;
        },
        write(s, a, u, h, v) {
          if (!s.tty || !s.tty.ops.put_char) throw new g.ErrnoError(60);
          try {
            for (var _ = 0; _ < h; _++) s.tty.ops.put_char(s.tty, a[u + _]);
          } catch {
            throw new g.ErrnoError(29);
          }
          return h && (s.node.mtime = s.node.ctime = Date.now()), _;
        }
      },
      default_tty_ops: {
        get_char(s) {
          return Wr();
        },
        put_char(s, a) {
          a === null || a === 10 ? (S(Qt(s.output)), s.output = []) : a != 0 && s.output.push(a);
        },
        fsync(s) {
          var _a4;
          ((_a4 = s.output) == null ? void 0 : _a4.length) > 0 && (S(Qt(s.output)), s.output = []);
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
          a === null || a === 10 ? (P(Qt(s.output)), s.output = []) : a != 0 && s.output.push(a);
        },
        fsync(s) {
          var _a4;
          ((_a4 = s.output) == null ? void 0 : _a4.length) > 0 && (P(Qt(s.output)), s.output = []);
        }
      }
    }, lr = (s) => {
      ce("internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported");
    }, Ue = {
      ops_table: null,
      mount(s) {
        return Ue.createNode(null, "/", 16895, 0);
      },
      createNode(s, a, u, h) {
        if (g.isBlkdev(u) || g.isFIFO(u)) throw new g.ErrnoError(63);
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
            stream: g.chrdev_stream_ops
          }
        });
        var v = g.createNode(s, a, u, h);
        return g.isDir(v.mode) ? (v.node_ops = Ue.ops_table.dir.node, v.stream_ops = Ue.ops_table.dir.stream, v.contents = {}) : g.isFile(v.mode) ? (v.node_ops = Ue.ops_table.file.node, v.stream_ops = Ue.ops_table.file.stream, v.usedBytes = 0, v.contents = Ue.emptyFileContents ?? (Ue.emptyFileContents = new Uint8Array(0))) : g.isLink(v.mode) ? (v.node_ops = Ue.ops_table.link.node, v.stream_ops = Ue.ops_table.link.stream) : g.isChrdev(v.mode) && (v.node_ops = Ue.ops_table.chrdev.node, v.stream_ops = Ue.ops_table.chrdev.stream), v.atime = v.mtime = v.ctime = Date.now(), s && (s.contents[a] = v, s.atime = s.mtime = s.ctime = v.atime), v;
      },
      getFileDataAsTypedArray(s) {
        return E(g.isFile(s.mode), "getFileDataAsTypedArray called on non-file"), s.contents.subarray(0, s.usedBytes);
      },
      expandFileStorage(s, a) {
        var u = s.contents.length;
        if (!(u >= a)) {
          var h = 1024 * 1024;
          a = Math.max(a, u * (u < h ? 2 : 1.125) >>> 0), u && (a = Math.max(a, 256));
          var v = Ue.getFileDataAsTypedArray(s);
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
          a.size !== void 0 && Ue.resizeFileStorage(s, a.size);
        },
        lookup(s, a) {
          throw new g.ErrnoError(44);
        },
        mknod(s, a, u, h) {
          return Ue.createNode(s, a, u, h);
        },
        rename(s, a, u) {
          var h;
          try {
            h = g.lookupNode(a, u);
          } catch {
          }
          if (h) {
            if (g.isDir(s.mode)) for (var v in h.contents) throw new g.ErrnoError(55);
            g.hashRemoveNode(h);
          }
          delete s.parent.contents[s.name], a.contents[u] = s, s.name = u, a.ctime = a.mtime = s.parent.ctime = s.parent.mtime = Date.now();
        },
        unlink(s, a) {
          delete s.contents[a], s.ctime = s.mtime = Date.now();
        },
        rmdir(s, a) {
          var u = g.lookupNode(s, a);
          for (var h in u.contents) throw new g.ErrnoError(55);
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
          var h = Ue.createNode(s, a, 41471, 0);
          return h.link = u, h;
        },
        readlink(s) {
          if (!g.isLink(s.mode)) throw new g.ErrnoError(28);
          return s.link;
        }
      },
      stream_ops: {
        read(s, a, u, h, v) {
          var _ = s.node.contents;
          if (v >= s.node.usedBytes) return 0;
          var A = Math.min(s.node.usedBytes - v, h);
          return E(A >= 0), a.set(_.subarray(v, v + A), u), A;
        },
        write(s, a, u, h, v, _) {
          if (E(a.subarray, "FS.write expects a TypedArray"), a.buffer === ne.buffer && (_ = false), !h) return 0;
          var A = s.node;
          return A.mtime = A.ctime = Date.now(), _ ? (E(v === 0, "canOwn must imply no weird position inside the file"), A.contents = a.subarray(u, u + h), A.usedBytes = h) : A.usedBytes === 0 && v === 0 ? (A.contents = a.slice(u, u + h), A.usedBytes = h) : (Ue.expandFileStorage(A, v + h), A.contents.set(a.subarray(u, u + h), v), A.usedBytes = Math.max(A.usedBytes, v + h)), h;
        },
        llseek(s, a, u) {
          var h = a;
          if (u === 1 ? h += s.position : u === 2 && g.isFile(s.node.mode) && (h += s.node.usedBytes), h < 0) throw new g.ErrnoError(28);
          return h;
        },
        mmap(s, a, u, h, v) {
          if (!g.isFile(s.node.mode)) throw new g.ErrnoError(43);
          var _, A, C = s.node.contents;
          if (!(v & 2) && C.buffer === ne.buffer) A = false, _ = C.byteOffset;
          else {
            if (A = true, _ = lr(), !_) throw new g.ErrnoError(48);
            C && ((u > 0 || u + a < C.length) && (C.subarray ? C = C.subarray(u, u + a) : C = Array.prototype.slice.call(C, u, u + a)), ne.set(C, _));
          }
          return {
            ptr: _,
            allocated: A
          };
        },
        msync(s, a, u, h, v) {
          return Ue.stream_ops.write(s, a, 0, h, u, false), 0;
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
    }, U = (s) => en(Ll(s)), X = {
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
    }, Ee = async (s) => {
      var a = await x(s);
      return E(a, `Loading data file "${s}" failed (no arrayBuffer).`), new Uint8Array(a);
    }, Oe = (...s) => g.createDataFile(...s), Ve = (s) => {
      for (var a = s; ; ) {
        if (!et[s]) return s;
        s = a + Math.random();
      }
    }, Re = 0, it = null, et = {}, Et = null, Yt = (s) => {
      var _a4;
      if (Re--, (_a4 = t.monitorRunDependencies) == null ? void 0 : _a4.call(t, Re), E(s, "removeRunDependency requires an ID"), E(et[s]), delete et[s], Re == 0 && (Et !== null && (clearInterval(Et), Et = null), it)) {
        var a = it;
        it = null, a();
      }
    }, sn = (s) => {
      var _a4, _b3;
      Re++, (_a4 = t.monitorRunDependencies) == null ? void 0 : _a4.call(t, Re), E(s, "addRunDependency requires an ID"), E(!et[s]), et[s] = 1, Et === null && globalThis.setInterval && (Et = setInterval(() => {
        if ($) {
          clearInterval(Et), Et = null;
          return;
        }
        var a = false;
        for (var u in et) a || (a = true, P("still waiting on run dependencies:")), P(`dependency: ${u}`);
        a && P("(end of list)");
      }, 1e4), (_b3 = Et.unref) == null ? void 0 : _b3.call(Et));
    }, xn = [], It = async (s, a) => {
      typeof Browser < "u" && Browser.init();
      for (var u of xn) if (u.canHandle(a)) return E(u.handle.constructor.name === "AsyncFunction", "Filesystem plugin handlers must be async functions (See #24914)"), u.handle(s, a);
      return s;
    }, Ut = async (s, a, u, h, v, _, A, C) => {
      var D = a ? yn.resolve(Qe.join2(s, a)) : s, K = Ve(`cp ${D}`);
      sn(K);
      try {
        var de = u;
        typeof u == "string" && (de = await Ee(u)), de = await It(de, D), C == null ? void 0 : C(), _ || Oe(s, a, de, h, v, A);
      } finally {
        Yt(K);
      }
    }, Rt = (s, a, u, h, v, _, A, C, D, K) => {
      Ut(s, a, u, h, v, C, D, K).then(_).catch(A);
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
          super(Me ? U(s) : "");
          __publicField(this, "name", "ErrnoError");
          this.errno = s;
          for (var a in X) if (X[a] === s) {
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
        constructor(s, a, u, h) {
          __publicField(this, "node_ops", {});
          __publicField(this, "stream_ops", {});
          __publicField(this, "readMode", 365);
          __publicField(this, "writeMode", 146);
          __publicField(this, "mounted", null);
          s || (s = this), this.parent = s, this.mount = s.mount, this.id = g.nextInode++, this.name = a, this.mode = u, this.rdev = h, this.atime = this.mtime = this.ctime = Date.now();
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
        a.follow_mount ?? (a.follow_mount = true), Qe.isAbs(s) || (s = g.cwd() + "/" + s);
        e: for (var u = 0; u < 40; u++) {
          for (var h = s.split("/").filter((K) => !!K), v = g.root, _ = "/", A = 0; A < h.length; A++) {
            var C = A === h.length - 1;
            if (C && a.parent) break;
            if (h[A] !== ".") {
              if (h[A] === "..") {
                if (_ = Qe.dirname(_), g.isRoot(v)) {
                  s = _ + "/" + h.slice(A + 1).join("/"), u--;
                  continue e;
                } else v = v.parent;
                continue;
              }
              _ = Qe.join2(_, h[A]);
              try {
                v = g.lookupNode(v, h[A]);
              } catch (K) {
                if ((K == null ? void 0 : K.errno) === 44 && C && a.noent_okay) return {
                  path: _
                };
                throw K;
              }
              if (g.isMountpoint(v) && (!C || a.follow_mount) && (v = v.mounted.root), g.isLink(v.mode) && (!C || a.follow)) {
                if (!v.node_ops.readlink) throw new g.ErrnoError(52);
                var D = v.node_ops.readlink(v);
                Qe.isAbs(D) || (D = Qe.dirname(_) + "/" + D), s = D + "/" + h.slice(A + 1).join("/");
                continue e;
              }
            }
          }
          return {
            path: _,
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
        for (var u = 0, h = 0; h < a.length; h++) u = (u << 5) - u + a.charCodeAt(h) | 0;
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
        for (var h = g.hashName(s.id, a), v = g.nameTable[h]; v; v = v.name_next) {
          var _ = v.name;
          if (v.parent.id === s.id && _ === a) return v;
        }
        return g.lookup(s, a);
      },
      createNode(s, a, u, h) {
        E(typeof s == "object");
        var v = new g.FSNode(s, a, u, h);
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
        var h;
        try {
          h = g.lookupNode(s, a);
        } catch (_) {
          return _.errno;
        }
        var v = g.nodePermissions(s, "wx");
        if (v) return v;
        if (u) {
          if (!g.isDir(h.mode)) return 54;
          if (g.isRoot(h) || g.getPath(h) === g.cwd()) return 10;
        } else if (g.isDir(h.mode)) return 31;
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
        return E(a >= -1), s = Object.assign(new g.FSStream(), s), a == -1 && (a = g.nextfd()), s.fd = a, g.streams[a] = s, s;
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
        var h = s == null ? void 0 : s.stream_ops.setattr, v = h ? s : a;
        h ?? (h = a.node_ops.setattr), g.checkOpExists(h, 63), h(v, u);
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
          var h = u.pop();
          a.push(h), u.push(...h.mounts);
        }
        return a;
      },
      syncfs(s, a) {
        typeof s == "function" && (a = s, s = false), g.syncFSRequests++, g.syncFSRequests > 1 && P(`warning: ${g.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);
        var u = g.getMounts(g.root.mount), h = 0;
        function v(C) {
          return E(g.syncFSRequests > 0), g.syncFSRequests--, a(C);
        }
        function _(C) {
          if (C) return _.errored ? void 0 : (_.errored = true, v(C));
          ++h >= u.length && v(null);
        }
        for (var A of u) A.type.syncfs ? A.type.syncfs(A, s, _) : _(null);
      },
      mount(s, a, u) {
        if (typeof s == "string") throw s;
        var h = u === "/", v = !u, _;
        if (h && g.root) throw new g.ErrnoError(10);
        if (!h && !v) {
          var A = g.lookupPath(u, {
            follow_mount: false
          });
          if (u = A.path, _ = A.node, g.isMountpoint(_)) throw new g.ErrnoError(10);
          if (!g.isDir(_.mode)) throw new g.ErrnoError(54);
        }
        var C = {
          type: s,
          opts: a,
          mountpoint: u,
          mounts: []
        }, D = s.mount(C);
        return D.mount = C, C.root = D, h ? g.root = D : _ && (_.mounted = C, _.mount && _.mount.mounts.push(C)), D;
      },
      unmount(s) {
        var a = g.lookupPath(s, {
          follow_mount: false
        });
        if (!g.isMountpoint(a.node)) throw new g.ErrnoError(28);
        var u = a.node, h = u.mounted, v = g.getMounts(h);
        for (var [_, A] of Object.entries(g.nameTable)) for (; A; ) {
          var C = A.name_next;
          v.includes(A.mount) && g.destroyNode(A), A = C;
        }
        u.mounted = null;
        var D = u.mount.mounts.indexOf(h);
        E(D !== -1), u.mount.mounts.splice(D, 1);
      },
      lookup(s, a) {
        return s.node_ops.lookup(s, a);
      },
      mknod(s, a, u) {
        var h = g.lookupPath(s, {
          parent: true
        }), v = h.node, _ = Qe.basename(s);
        if (!_) throw new g.ErrnoError(28);
        if (_ === "." || _ === "..") throw new g.ErrnoError(20);
        var A = g.mayCreate(v, _);
        if (A) throw new g.ErrnoError(A);
        if (!v.node_ops.mknod) throw new g.ErrnoError(63);
        return v.node_ops.mknod(v, _, a, u);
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
        var u = s.split("/"), h = "";
        for (var v of u) if (v) {
          (h || Qe.isAbs(s)) && (h += "/"), h += v;
          try {
            g.mkdir(h, a);
          } catch (_) {
            if (_.errno != 20) throw _;
          }
        }
      },
      mkdev(s, a, u) {
        return typeof u > "u" && (u = a, a = 438), a |= 8192, g.mknod(s, a, u);
      },
      symlink(s, a) {
        if (!yn.resolve(s)) throw new g.ErrnoError(44);
        var u = g.lookupPath(a, {
          parent: true
        }), h = u.node;
        if (!h) throw new g.ErrnoError(44);
        var v = Qe.basename(a), _ = g.mayCreate(h, v);
        if (_) throw new g.ErrnoError(_);
        if (!h.node_ops.symlink) throw new g.ErrnoError(63);
        return h.node_ops.symlink(h, v, s);
      },
      rename(s, a) {
        var u = Qe.dirname(s), h = Qe.dirname(a), v = Qe.basename(s), _ = Qe.basename(a), A, C, D;
        if (A = g.lookupPath(s, {
          parent: true
        }), C = A.node, A = g.lookupPath(a, {
          parent: true
        }), D = A.node, !C || !D) throw new g.ErrnoError(44);
        if (C.mount !== D.mount) throw new g.ErrnoError(75);
        var K = g.lookupNode(C, v), de = yn.relative(s, h);
        if (de.charAt(0) !== ".") throw new g.ErrnoError(28);
        if (de = yn.relative(a, u), de.charAt(0) !== ".") throw new g.ErrnoError(55);
        var xe;
        try {
          xe = g.lookupNode(D, _);
        } catch {
        }
        if (K !== xe) {
          var Se = g.isDir(K.mode), fe = g.mayDelete(C, v, Se);
          if (fe) throw new g.ErrnoError(fe);
          if (fe = xe ? g.mayDelete(D, _, Se) : g.mayCreate(D, _), fe) throw new g.ErrnoError(fe);
          if (!C.node_ops.rename) throw new g.ErrnoError(63);
          if (g.isMountpoint(K) || xe && g.isMountpoint(xe)) throw new g.ErrnoError(10);
          if (D !== C && (fe = g.nodePermissions(C, "w"), fe)) throw new g.ErrnoError(fe);
          g.hashRemoveNode(K);
          try {
            C.node_ops.rename(K, D, _), K.parent = D;
          } catch (De) {
            throw De;
          } finally {
            g.hashAddNode(K);
          }
        }
      },
      rmdir(s) {
        var a = g.lookupPath(s, {
          parent: true
        }), u = a.node, h = Qe.basename(s), v = g.lookupNode(u, h), _ = g.mayDelete(u, h, true);
        if (_) throw new g.ErrnoError(_);
        if (!u.node_ops.rmdir) throw new g.ErrnoError(63);
        if (g.isMountpoint(v)) throw new g.ErrnoError(10);
        u.node_ops.rmdir(u, h), g.destroyNode(v);
      },
      readdir(s) {
        var a = g.lookupPath(s, {
          follow: true
        }), u = a.node, h = g.checkOpExists(u.node_ops.readdir, 54);
        return h(u);
      },
      unlink(s) {
        var a = g.lookupPath(s, {
          parent: true
        }), u = a.node;
        if (!u) throw new g.ErrnoError(44);
        var h = Qe.basename(s), v = g.lookupNode(u, h), _ = g.mayDelete(u, h, false);
        if (_) throw new g.ErrnoError(_);
        if (!u.node_ops.unlink) throw new g.ErrnoError(63);
        if (g.isMountpoint(v)) throw new g.ErrnoError(10);
        u.node_ops.unlink(u, h), g.destroyNode(v);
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
        }), h = u.node, v = g.checkOpExists(h.node_ops.getattr, 63);
        return v(h);
      },
      fstat(s) {
        var a = g.getStreamChecked(s), u = a.node, h = a.stream_ops.getattr, v = h ? a : u;
        return h ?? (h = u.node_ops.getattr), g.checkOpExists(h, 63), h(v);
      },
      lstat(s) {
        return g.stat(s, true);
      },
      doChmod(s, a, u, h) {
        g.doSetAttr(s, a, {
          mode: u & 4095 | a.mode & -4096,
          ctime: Date.now(),
          dontFollow: h
        });
      },
      chmod(s, a, u) {
        var h;
        if (typeof s == "string") {
          var v = g.lookupPath(s, {
            follow: !u
          });
          h = v.node;
        } else h = s;
        g.doChmod(null, h, a, u);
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
      chown(s, a, u, h) {
        var v;
        if (typeof s == "string") {
          var _ = g.lookupPath(s, {
            follow: !h
          });
          v = _.node;
        } else v = s;
        g.doChown(null, v, h);
      },
      lchown(s, a, u) {
        g.chown(s, a, u, true);
      },
      fchown(s, a, u) {
        var h = g.getStreamChecked(s);
        g.doChown(h, h.node, false);
      },
      doTruncate(s, a, u) {
        if (g.isDir(a.mode)) throw new g.ErrnoError(31);
        if (!g.isFile(a.mode)) throw new g.ErrnoError(28);
        var h = g.nodePermissions(a, "w");
        if (h) throw new g.ErrnoError(h);
        g.doSetAttr(s, a, {
          size: u,
          timestamp: Date.now()
        });
      },
      truncate(s, a) {
        if (a < 0) throw new g.ErrnoError(28);
        var u;
        if (typeof s == "string") {
          var h = g.lookupPath(s, {
            follow: true
          });
          u = h.node;
        } else u = s;
        g.doTruncate(null, u, a);
      },
      ftruncate(s, a) {
        var u = g.getStreamChecked(s);
        if (a < 0 || !(u.flags & 2097155)) throw new g.ErrnoError(28);
        g.doTruncate(u, u.node, a);
      },
      utime(s, a, u) {
        var h = g.lookupPath(s, {
          follow: true
        }), v = h.node, _ = g.checkOpExists(v.node_ops.setattr, 63);
        _(v, {
          atime: a,
          mtime: u
        });
      },
      open(s, a, u = 438) {
        if (s === "") throw new g.ErrnoError(44);
        a = zr(a), a & 64 ? u = u & 4095 | 32768 : u = 0;
        var h, v;
        if (typeof s == "object") h = s;
        else {
          v = s.endsWith("/");
          var _ = g.lookupPath(s, {
            follow: !(a & 131072),
            noent_okay: true
          });
          h = _.node, s = _.path;
        }
        var A = false;
        if (a & 64) if (h) {
          if (a & 128) throw new g.ErrnoError(20);
        } else {
          if (v) throw new g.ErrnoError(31);
          h = g.mknod(s, u | 511, 0), A = true;
        }
        if (!h) throw new g.ErrnoError(44);
        if (g.isChrdev(h.mode) && (a &= -513), a & 65536 && !g.isDir(h.mode)) throw new g.ErrnoError(54);
        if (!A) {
          var C = g.mayOpen(h, a);
          if (C) throw new g.ErrnoError(C);
        }
        a & 512 && !A && g.truncate(h, 0), a &= -131713;
        var D = g.createStream({
          node: h,
          path: g.getPath(h),
          flags: a,
          seekable: true,
          position: 0,
          stream_ops: h.stream_ops,
          ungotten: [],
          error: false
        });
        return D.stream_ops.open && D.stream_ops.open(D), A && g.chmod(h, u & 511), D;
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
      read(s, a, u, h, v) {
        if (E(u >= 0), h < 0 || v < 0) throw new g.ErrnoError(28);
        if (g.isClosed(s)) throw new g.ErrnoError(8);
        if ((s.flags & 2097155) === 1) throw new g.ErrnoError(8);
        if (g.isDir(s.node.mode)) throw new g.ErrnoError(31);
        if (!s.stream_ops.read) throw new g.ErrnoError(28);
        var _ = typeof v < "u";
        if (!_) v = s.position;
        else if (!s.seekable) throw new g.ErrnoError(70);
        var A = s.stream_ops.read(s, a, u, h, v);
        return _ || (s.position += A), A;
      },
      write(s, a, u, h, v, _) {
        if (E(u >= 0), E(a.subarray, "FS.write expects a TypedArray"), h < 0 || v < 0) throw new g.ErrnoError(28);
        if (g.isClosed(s)) throw new g.ErrnoError(8);
        if (!(s.flags & 2097155)) throw new g.ErrnoError(8);
        if (g.isDir(s.node.mode)) throw new g.ErrnoError(31);
        if (!s.stream_ops.write) throw new g.ErrnoError(28);
        s.seekable && s.flags & 1024 && g.llseek(s, 0, 2);
        var A = typeof v < "u";
        if (!A) v = s.position;
        else if (!s.seekable) throw new g.ErrnoError(70);
        var C = s.stream_ops.write(s, a, u, h, v, _);
        return A || (s.position += C), C;
      },
      mmap(s, a, u, h, v) {
        if (h & 2 && !(v & 2) && (s.flags & 2097155) !== 2) throw new g.ErrnoError(2);
        if ((s.flags & 2097155) === 1) throw new g.ErrnoError(2);
        if (!s.stream_ops.mmap) throw new g.ErrnoError(43);
        if (!a) throw new g.ErrnoError(28);
        return s.stream_ops.mmap(s, a, u, h, v);
      },
      msync(s, a, u, h, v) {
        return E(u >= 0), s.stream_ops.msync ? s.stream_ops.msync(s, a, u, h, v) : 0;
      },
      ioctl(s, a, u) {
        if (!s.stream_ops.ioctl) throw new g.ErrnoError(59);
        return s.stream_ops.ioctl(s, a, u);
      },
      readFile(s, a = {}) {
        a.flags = a.flags || 0, a.encoding = a.encoding || "binary", a.encoding !== "utf8" && a.encoding !== "binary" && ce(`Invalid encoding type "${a.encoding}"`);
        var u = g.open(s, a.flags), h = g.stat(s), v = h.size, _ = new Uint8Array(v);
        return g.read(u, _, 0, v, 0), a.encoding === "utf8" && (_ = Qt(_)), g.close(u), _;
      },
      writeFile(s, a, u = {}) {
        u.flags = u.flags || 577;
        var h = g.open(s, u.flags, u.mode);
        a = Hr(a), g.write(h, a, 0, a.byteLength, void 0, u.canOwn), g.close(h);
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
          write: (h, v, _, A, C) => A,
          llseek: () => 0
        }), g.mkdev("/dev/null", g.makedev(1, 3)), wn.register(g.makedev(5, 0), wn.default_tty_ops), wn.register(g.makedev(6, 0), wn.default_tty1_ops), g.mkdev("/dev/tty", g.makedev(5, 0)), g.mkdev("/dev/tty1", g.makedev(6, 0));
        var s = new Uint8Array(1024), a = 0, u = () => (a === 0 && (Cn(s), a = s.byteLength), s[--a]);
        g.createDevice("/dev", "random", u), g.createDevice("/dev", "urandom", u), g.mkdir("/dev/shm"), g.mkdir("/dev/shm/tmp");
      },
      createSpecialDirectories() {
        g.mkdir("/proc");
        var s = g.mkdir("/proc/self");
        g.mkdir("/proc/self/fd"), g.mount({
          mount() {
            var a = g.createNode(s, "fd", 16895, 73);
            return a.stream_ops = {
              llseek: Ue.stream_ops.llseek
            }, a.node_ops = {
              lookup(u, h) {
                var v = +h, _ = g.getStreamChecked(v), A = {
                  parent: null,
                  mount: {
                    mountpoint: "fake"
                  },
                  node_ops: {
                    readlink: () => _.path
                  },
                  id: v + 1
                };
                return A.parent = A, A;
              },
              readdir() {
                return Array.from(g.streams.entries()).filter(([u, h]) => h).map(([u, h]) => u.toString());
              }
            }, a;
          }
        }, {}, "/proc/self/fd");
      },
      createStandardStreams(s, a, u) {
        s ? g.createDevice("/dev", "stdin", s) : g.symlink("/dev/tty", "/dev/stdin"), a ? g.createDevice("/dev", "stdout", null, a) : g.symlink("/dev/tty", "/dev/stdout"), u ? g.createDevice("/dev", "stderr", null, u) : g.symlink("/dev/tty1", "/dev/stderr");
        var h = g.open("/dev/stdin", 0), v = g.open("/dev/stdout", 1), _ = g.open("/dev/stderr", 1);
        E(h.fd === 0, `invalid handle for stdin (${h.fd})`), E(v.fd === 1, `invalid handle for stdout (${v.fd})`), E(_.fd === 2, `invalid handle for stderr (${_.fd})`);
      },
      staticInit() {
        g.nameTable = new Array(4096), g.mount(Ue, {}, "/"), g.createDefaultDirectories(), g.createDefaultDevices(), g.createSpecialDirectories(), g.filesystems = {
          MEMFS: Ue
        };
      },
      init(s, a, u) {
        E(!g.initialized, "FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)"), g.initialized = true, s ?? (s = t.stdin), a ?? (a = t.stdout), u ?? (u = t.stderr), g.createStandardStreams(s, a, u);
      },
      quit() {
        g.initialized = false, _o(0);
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
        var h = {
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
          h.parentExists = true, h.parentPath = u.path, h.parentObject = u.node, h.name = Qe.basename(s), u = g.lookupPath(s, {
            follow: !a
          }), h.exists = true, h.path = u.path, h.object = u.node, h.name = u.node.name, h.isRoot = u.path === "/";
        } catch (v) {
          h.error = v.errno;
        }
        return h;
      },
      createPath(s, a, u, h) {
        s = typeof s == "string" ? s : g.getPath(s);
        for (var v = a.split("/").reverse(); v.length; ) {
          var _ = v.pop();
          if (_) {
            var A = Qe.join2(s, _);
            try {
              g.mkdir(A);
            } catch (C) {
              if (C.errno != 20) throw C;
            }
            s = A;
          }
        }
        return A;
      },
      createFile(s, a, u, h, v) {
        var _ = Qe.join2(typeof s == "string" ? s : g.getPath(s), a), A = kr(h, v);
        return g.create(_, A);
      },
      createDataFile(s, a, u, h, v, _) {
        var A = a;
        s && (s = typeof s == "string" ? s : g.getPath(s), A = a ? Qe.join2(s, a) : s);
        var C = kr(h, v), D = g.create(A, C);
        if (u) {
          u = Hr(u), g.chmod(D, C | 146);
          var K = g.open(D, 577);
          g.write(K, u, 0, u.length, 0, _), g.close(K), g.chmod(D, C);
        }
      },
      createDevice(s, a, u, h) {
        var _a4;
        var v = Qe.join2(typeof s == "string" ? s : g.getPath(s), a), _ = kr(!!u, !!h);
        (_a4 = g.createDevice).major ?? (_a4.major = 64);
        var A = g.makedev(g.createDevice.major++, 0);
        return g.registerDevice(A, {
          open(C) {
            C.seekable = false;
          },
          close(C) {
            var _a5;
            ((_a5 = h == null ? void 0 : h.buffer) == null ? void 0 : _a5.length) && h(10);
          },
          read(C, D, K, de, xe) {
            for (var Se = 0, fe = 0; fe < de; fe++) {
              var De;
              try {
                De = u();
              } catch {
                throw new g.ErrnoError(29);
              }
              if (De === void 0 && Se === 0) throw new g.ErrnoError(6);
              if (De == null) break;
              Se++, D[K + fe] = De;
            }
            return Se && (C.node.atime = Date.now()), Se;
          },
          write(C, D, K, de, xe) {
            for (var Se = 0; Se < de; Se++) try {
              h(D[K + Se]);
            } catch {
              throw new g.ErrnoError(29);
            }
            return de && (C.node.mtime = C.node.ctime = Date.now()), Se;
          }
        }), g.mkdev(v, _, A);
      },
      forceLoadFile(s) {
        if (s.isDevice || s.isFolder || s.link || s.contents) return true;
        if (globalThis.XMLHttpRequest) ce("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");
        else try {
          s.contents = k(s.url);
        } catch {
          throw new g.ErrnoError(29);
        }
      },
      createLazyFile(s, a, u, h, v) {
        class _ {
          constructor() {
            __publicField(this, "lengthKnown", false);
            __publicField(this, "chunks", []);
          }
          get(Se) {
            if (!(Se > this.length - 1 || Se < 0)) {
              var fe = Se % this.chunkSize, De = Se / this.chunkSize | 0;
              return this.getter(De)[fe];
            }
          }
          setDataGetter(Se) {
            this.getter = Se;
          }
          cacheLength() {
            var Se = new XMLHttpRequest();
            Se.open("HEAD", u, false), Se.send(null), Se.status >= 200 && Se.status < 300 || Se.status === 304 || ce("Couldn't load " + u + ". Status: " + Se.status);
            var fe = Number(Se.getResponseHeader("Content-length")), De, Ke = (De = Se.getResponseHeader("Accept-Ranges")) && De === "bytes", ot = (De = Se.getResponseHeader("Content-Encoding")) && De === "gzip", nt = 1024 * 1024;
            Ke || (nt = fe);
            var ht = (Wt, dn) => {
              Wt > dn && ce("invalid range (" + Wt + ", " + dn + ") or no bytes requested!"), dn > fe - 1 && ce("only " + fe + " bytes available! programmer error!");
              var Pt = new XMLHttpRequest();
              return Pt.open("GET", u, false), fe !== nt && Pt.setRequestHeader("Range", "bytes=" + Wt + "-" + dn), Pt.responseType = "arraybuffer", Pt.overrideMimeType && Pt.overrideMimeType("text/plain; charset=x-user-defined"), Pt.send(null), Pt.status >= 200 && Pt.status < 300 || Pt.status === 304 || ce("Couldn't load " + u + ". Status: " + Pt.status), Pt.response !== void 0 ? new Uint8Array(Pt.response || []) : _r(Pt.responseText || "");
            }, At = this;
            At.setDataGetter((Wt) => {
              var dn = Wt * nt, Pt = (Wt + 1) * nt - 1;
              return Pt = Math.min(Pt, fe - 1), typeof At.chunks[Wt] > "u" && (At.chunks[Wt] = ht(dn, Pt)), typeof At.chunks[Wt] > "u" && ce("doXHR failed!"), At.chunks[Wt];
            }), (ot || !fe) && (nt = fe = 1, fe = this.getter(0).length, nt = fe, S("LazyFiles on gzip forces download of the whole file when length is accessed")), this._length = fe, this._chunkSize = nt, this.lengthKnown = true;
          }
          get length() {
            return this.lengthKnown || this.cacheLength(), this._length;
          }
          get chunkSize() {
            return this.lengthKnown || this.cacheLength(), this._chunkSize;
          }
        }
        if (globalThis.XMLHttpRequest) {
          i || ce("Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc");
          var A = new _(), C = {
            isDevice: false,
            contents: A
          };
        } else var C = {
          isDevice: false,
          url: u
        };
        var D = g.createFile(s, a, C, h, v);
        C.contents ? D.contents = C.contents : C.url && (D.contents = null, D.url = C.url), Object.defineProperties(D, {
          usedBytes: {
            get: function() {
              return this.contents.length;
            }
          }
        });
        var K = {};
        for (const [xe, Se] of Object.entries(D.stream_ops)) K[xe] = (...fe) => (g.forceLoadFile(D), Se(...fe));
        function de(xe, Se, fe, De, Ke) {
          var ot = xe.node.contents;
          if (Ke >= ot.length) return 0;
          var nt = Math.min(ot.length - Ke, De);
          if (E(nt >= 0), ot.slice) for (var ht = 0; ht < nt; ht++) Se[fe + ht] = ot[Ke + ht];
          else for (var ht = 0; ht < nt; ht++) Se[fe + ht] = ot.get(Ke + ht);
          return nt;
        }
        return K.read = (xe, Se, fe, De, Ke) => (g.forceLoadFile(D), de(xe, Se, fe, De, Ke)), K.mmap = (xe, Se, fe, De, Ke) => {
          g.forceLoadFile(D);
          var ot = lr();
          if (!ot) throw new g.ErrnoError(48);
          return de(xe, ne, ot, Se, fe), {
            ptr: ot,
            allocated: true
          };
        }, D.stream_ops = K, D;
      }
    }, Lt = {
      calculateAt(s, a, u) {
        if (Qe.isAbs(a)) return a;
        var h;
        if (s === -100) h = g.cwd();
        else {
          var v = Lt.getStreamFromFD(s);
          h = v.path;
        }
        if (a.length == 0) {
          if (!u) throw new g.ErrnoError(44);
          return h;
        }
        return h + "/" + a;
      },
      writeStat(s, a) {
        ge[s >> 2] = a.dev, ge[s + 4 >> 2] = a.mode, ge[s + 8 >> 2] = a.nlink, ge[s + 12 >> 2] = a.uid, ge[s + 16 >> 2] = a.gid, ge[s + 20 >> 2] = a.rdev, Y[s + 24 >> 3] = BigInt(a.size), He[s + 32 >> 2] = 4096, He[s + 36 >> 2] = a.blocks;
        var u = a.atime.getTime(), h = a.mtime.getTime(), v = a.ctime.getTime();
        return Y[s + 40 >> 3] = BigInt(Math.floor(u / 1e3)), ge[s + 48 >> 2] = u % 1e3 * 1e3 * 1e3, Y[s + 56 >> 3] = BigInt(Math.floor(h / 1e3)), ge[s + 64 >> 2] = h % 1e3 * 1e3 * 1e3, Y[s + 72 >> 3] = BigInt(Math.floor(v / 1e3)), ge[s + 80 >> 2] = v % 1e3 * 1e3 * 1e3, Y[s + 88 >> 3] = BigInt(a.ino), 0;
      },
      writeStatFs(s, a) {
        ge[s + 4 >> 2] = a.bsize, ge[s + 60 >> 2] = a.bsize, Y[s + 8 >> 3] = BigInt(a.blocks), Y[s + 16 >> 3] = BigInt(a.bfree), Y[s + 24 >> 3] = BigInt(a.bavail), Y[s + 32 >> 3] = BigInt(a.files), Y[s + 40 >> 3] = BigInt(a.ffree), ge[s + 48 >> 2] = a.fsid, ge[s + 64 >> 2] = a.flags, ge[s + 56 >> 2] = a.namelen;
      },
      doMsync(s, a, u, h, v) {
        if (!g.isFile(a.node.mode)) throw new g.ErrnoError(43);
        if (h & 2) return 0;
        var _ = Tt.slice(s, s + u);
        g.msync(a, _, v, u, h);
      },
      getStreamFromFD(s) {
        var a = g.getStreamChecked(s);
        return a;
      },
      varargs: void 0,
      getStr(s) {
        var a = en(s);
        return a;
      }
    };
    function xr(s, a, u) {
      Lt.varargs = u;
      try {
        var h = Lt.getStreamFromFD(s);
        switch (a) {
          case 0: {
            var v = Rn();
            if (v < 0) return -28;
            for (; g.streams[v]; ) v++;
            var _;
            return _ = g.dupStream(h, v), _.fd;
          }
          case 1:
          case 2:
            return 0;
          case 3:
            return h.flags;
          case 4: {
            var v = Rn();
            return h.flags |= v, 0;
          }
          case 12: {
            var v = kn(), A = 0;
            return ze[v + A >> 1] = 2, 0;
          }
          case 13:
          case 14:
            return 0;
        }
        return -28;
      } catch (C) {
        if (typeof g > "u" || C.name !== "ErrnoError") throw C;
        return -C.errno;
      }
    }
    function Vr(s, a, u) {
      Lt.varargs = u;
      try {
        var h = Lt.getStreamFromFD(s);
        switch (a) {
          case 21509:
            return h.tty ? 0 : -59;
          case 21505: {
            if (!h.tty) return -59;
            if (h.tty.ops.ioctl_tcgets) {
              var v = h.tty.ops.ioctl_tcgets(h), _ = kn();
              He[_ >> 2] = v.c_iflag || 0, He[_ + 4 >> 2] = v.c_oflag || 0, He[_ + 8 >> 2] = v.c_cflag || 0, He[_ + 12 >> 2] = v.c_lflag || 0;
              for (var A = 0; A < 32; A++) ne[_ + A + 17] = v.c_cc[A] || 0;
              return 0;
            }
            return 0;
          }
          case 21510:
          case 21511:
          case 21512:
            return h.tty ? 0 : -59;
          case 21506:
          case 21507:
          case 21508: {
            if (!h.tty) return -59;
            if (h.tty.ops.ioctl_tcsets) {
              for (var _ = kn(), C = He[_ >> 2], D = He[_ + 4 >> 2], K = He[_ + 8 >> 2], de = He[_ + 12 >> 2], xe = [], A = 0; A < 32; A++) xe.push(ne[_ + A + 17]);
              return h.tty.ops.ioctl_tcsets(h.tty, a, {
                c_iflag: C,
                c_oflag: D,
                c_cflag: K,
                c_lflag: de,
                c_cc: xe
              });
            }
            return 0;
          }
          case 21519: {
            if (!h.tty) return -59;
            var _ = kn();
            return He[_ >> 2] = 0, 0;
          }
          case 21520:
            return h.tty ? -28 : -59;
          case 21537:
          case 21531: {
            var _ = kn();
            return g.ioctl(h, a, _);
          }
          case 21523: {
            if (!h.tty) return -59;
            if (h.tty.ops.ioctl_tiocgwinsz) {
              var Se = h.tty.ops.ioctl_tiocgwinsz(h.tty), _ = kn();
              ze[_ >> 1] = Se[0], ze[_ + 2 >> 1] = Se[1];
            }
            return 0;
          }
          case 21524:
            return h.tty ? 0 : -59;
          case 21515:
            return h.tty ? 0 : -59;
          default:
            return -28;
        }
      } catch (fe) {
        if (typeof g > "u" || fe.name !== "ErrnoError") throw fe;
        return -fe.errno;
      }
    }
    function un(s, a, u, h) {
      Lt.varargs = h;
      try {
        a = Lt.getStr(a), a = Lt.calculateAt(s, a);
        var v = h ? Rn() : 0;
        return g.open(a, u, v).fd;
      } catch (_) {
        if (typeof g > "u" || _.name !== "ErrnoError") throw _;
        return -_.errno;
      }
    }
    var cr = () => ce("native code called abort()"), I = (s) => {
      for (var a = ""; ; ) {
        var u = Tt[s++];
        if (!u) return a;
        a += String.fromCharCode(u);
      }
    }, oe = {}, Ce = {}, qe = {}, st = class extends Error {
      constructor(a) {
        super(a), this.name = "BindingError";
      }
    }, Pe = (s) => {
      throw new st(s);
    };
    function tn(s, a, u = {}) {
      var h = a.name;
      if (s || Pe(`type "${h}" must have a positive integer typeid pointer`), Ce.hasOwnProperty(s)) {
        if (u.ignoreDuplicateRegistrations) return;
        Pe(`Cannot register type '${h}' twice`);
      }
      if (Ce[s] = a, delete qe[s], oe.hasOwnProperty(s)) {
        var v = oe[s];
        delete oe[s], v.forEach((_) => _());
      }
    }
    function je(s, a, u = {}) {
      return tn(s, a, u);
    }
    var Ct = (s, a, u) => {
      switch (a) {
        case 1:
          return u ? (h) => ne[h] : (h) => Tt[h];
        case 2:
          return u ? (h) => ze[h >> 1] : (h) => Xe[h >> 1];
        case 4:
          return u ? (h) => He[h >> 2] : (h) => ge[h >> 2];
        case 8:
          return u ? (h) => Y[h >> 3] : (h) => Je[h >> 3];
        default:
          throw new TypeError(`invalid integer width (${a}): ${s}`);
      }
    }, tt = (s) => {
      if (s === null) return "null";
      var a = typeof s;
      return a === "object" || a === "array" || a === "function" ? s.toString() : "" + s;
    }, qt = (s, a, u, h) => {
      if (a < u || a > h) throw new TypeError(`Passing a number "${tt(a)}" from JS side to C/C++ side to an argument of type "${s}", which is outside the valid range [${u}, ${h}]!`);
    }, Ne = (s, a, u, h, v) => {
      a = I(a);
      const _ = h === 0n;
      let A = (C) => C;
      if (_) {
        const C = u * 8;
        A = (D) => BigInt.asUintN(C, D), v = A(v);
      }
      je(s, {
        name: a,
        fromWireType: A,
        toWireType: (C, D) => {
          if (typeof D == "number") D = BigInt(D);
          else if (typeof D != "bigint") throw new TypeError(`Cannot convert "${tt(D)}" to ${a}`);
          return qt(a, D, h, v), D;
        },
        readValueFromPointer: Ct(a, u, !_),
        destructorFunction: null
      });
    }, Ae = (s, a, u, h) => {
      a = I(a), je(s, {
        name: a,
        fromWireType: function(v) {
          return !!v;
        },
        toWireType: function(v, _) {
          return _ ? u : h;
        },
        readValueFromPointer: function(v) {
          return this.fromWireType(Tt[v]);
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
    }), wt = (s) => {
      function a(u) {
        return u.$$.ptrType.registeredClass.name;
      }
      Pe(a(s) + " instance already deleted");
    }, $t = false, Tr = (s) => {
    }, In = (s) => {
      s.smartPtr ? s.smartPtrType.rawDestructor(s.smartPtr) : s.ptrType.registeredClass.rawDestructor(s.ptr);
    }, Ln = (s) => {
      s.count.value -= 1;
      var a = s.count.value === 0;
      a && In(s);
    }, Yr = (s, a, u) => {
      if (a === u) return s;
      if (u.baseClass === void 0) return null;
      var h = Yr(s, a, u.baseClass);
      return h === null ? null : u.downcast(h);
    }, ur = {}, es = {}, ts = (s, a) => {
      for (a === void 0 && Pe("ptr should not be undefined"); s.baseClass; ) a = s.upcast(a), s = s.baseClass;
      return a;
    }, ho = (s, a) => (a = ts(s, a), es[a]), po = class extends Error {
      constructor(a) {
        super(a), this.name = "InternalError";
      }
    }, Yn = (s) => {
      throw new po(s);
    }, qr = (s, a) => {
      (!a.ptrType || !a.ptr) && Yn("makeClassHandle requires ptr and ptrType");
      var u = !!a.smartPtrType, h = !!a.smartPtr;
      return u !== h && Yn("Both smartPtrType and smartPtr must be specified"), a.count = {
        value: 1
      }, _i(Object.create(s, {
        $$: {
          value: a,
          writable: true
        }
      }));
    };
    function ns(s) {
      var a = this.getPointee(s);
      if (!a) return this.destructor(s), null;
      var u = ho(this.registeredClass, a);
      if (u !== void 0) {
        if (u.$$.count.value === 0) return u.$$.ptr = a, u.$$.smartPtr = s, u.clone();
        var h = u.clone();
        return this.destructor(s), h;
      }
      function v() {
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
      var _ = this.registeredClass.getActualType(a), A = ur[_];
      if (!A) return v.call(this);
      var C;
      this.isConst ? C = A.constPointerType : C = A.pointerType;
      var D = Yr(a, this.registeredClass, C.registeredClass);
      return D === null ? v.call(this) : this.isSmartPointer ? qr(C.registeredClass.instancePrototype, {
        ptrType: C,
        ptr: D,
        smartPtrType: this,
        smartPtr: s
      }) : qr(C.registeredClass.instancePrototype, {
        ptrType: C,
        ptr: D
      });
    }
    var _i = (s) => globalThis.FinalizationRegistry ? ($t = new FinalizationRegistry((a) => {
      console.warn(a.leakWarning), Ln(a.$$);
    }), _i = (a) => {
      var u = a.$$, h = !!u.smartPtr;
      if (h) {
        var v = {
          $$: u
        }, _ = u.ptrType.registeredClass, A = new Error(`Embind found a leaked C++ instance ${_.name} <${Kt(u.ptr)}>.
We'll free it automatically in this case, but this functionality is not reliable across various environments.
Make sure to invoke .delete() manually once you're done with the instance instead.
Originally allocated`);
        "captureStackTrace" in Error && Error.captureStackTrace(A, ns), v.leakWarning = A.stack.replace(/^Error: /, ""), $t.register(a, v, a);
      }
      return a;
    }, Tr = (a) => $t.unregister(a), _i(s)) : (_i = (a) => a, s), Hd = () => {
      let s = rs.prototype;
      Object.assign(s, {
        isAliasOf(u) {
          if (!(this instanceof rs) || !(u instanceof rs)) return false;
          var h = this.$$.ptrType.registeredClass, v = this.$$.ptr;
          u.$$ = u.$$;
          for (var _ = u.$$.ptrType.registeredClass, A = u.$$.ptr; h.baseClass; ) v = h.upcast(v), h = h.baseClass;
          for (; _.baseClass; ) A = _.upcast(A), _ = _.baseClass;
          return h === _ && v === A;
        },
        clone() {
          if (this.$$.ptr || wt(this), this.$$.preservePointerOnDelete) return this.$$.count.value += 1, this;
          var u = _i(Object.create(Object.getPrototypeOf(this), {
            $$: {
              value: $e(this.$$)
            }
          }));
          return u.$$.count.value += 1, u.$$.deleteScheduled = false, u;
        },
        delete() {
          this.$$.ptr || wt(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && Pe("Object already scheduled for deletion"), Tr(this), Ln(this.$$), this.$$.preservePointerOnDelete || (this.$$.smartPtr = void 0, this.$$.ptr = void 0);
        },
        isDeleted() {
          return !this.$$.ptr;
        },
        deleteLater() {
          return this.$$.ptr || wt(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && Pe("Object already scheduled for deletion"), this.$$.deleteScheduled = true, this;
        }
      });
      const a = Symbol.dispose;
      a && (s[a] = s.delete);
    };
    function rs() {
    }
    var is = (s, a) => Object.defineProperty(a, "name", {
      value: s
    }), wl = (s, a, u) => {
      if (s[a].overloadTable === void 0) {
        var h = s[a];
        s[a] = function(...v) {
          return s[a].overloadTable.hasOwnProperty(v.length) || Pe(`Function '${u}' called with an invalid number of arguments (${v.length}) - expects one of (${s[a].overloadTable})!`), s[a].overloadTable[v.length].apply(this, v);
        }, s[a].overloadTable = [], s[a].overloadTable[h.argCount] = h;
      }
    }, ki = (s, a, u) => {
      t.hasOwnProperty(s) ? ((u === void 0 || t[s].overloadTable !== void 0 && t[s].overloadTable[u] !== void 0) && Pe(`Cannot register public name '${s}' twice`), wl(t, s, s), t[s].overloadTable.hasOwnProperty(u) && Pe(`Cannot register multiple overloads of a function with the same number of arguments (${u})!`), t[s].overloadTable[u] = a) : (t[s] = a, t[s].argCount = u);
    }, Vd = 48, Yd = 57, qd = (s) => {
      E(typeof s == "string"), s = s.replace(/[^a-zA-Z0-9_]/g, "$");
      var a = s.charCodeAt(0);
      return a >= Vd && a <= Yd ? `_${s}` : s;
    };
    function jd(s, a, u, h, v, _, A, C) {
      this.name = s, this.constructor = a, this.instancePrototype = u, this.rawDestructor = h, this.baseClass = v, this.getActualType = _, this.upcast = A, this.downcast = C, this.pureVirtualFunctions = [];
    }
    var ss = (s, a, u) => {
      for (; a !== u; ) a.upcast || Pe(`Expected null or instance of ${u.name}, got an instance of ${a.name}`), s = a.upcast(s), a = a.baseClass;
      return s;
    };
    function Xd(s, a) {
      if (a === null) return this.isReference && Pe(`null is not a valid ${this.name}`), 0;
      a.$$ || Pe(`Cannot pass "${tt(a)}" as a ${this.name}`), a.$$.ptr || Pe(`Cannot pass deleted object as a pointer of type ${this.name}`);
      var u = a.$$.ptrType.registeredClass, h = ss(a.$$.ptr, u, this.registeredClass);
      return h;
    }
    function Gd(s, a) {
      var u;
      if (a === null) return this.isReference && Pe(`null is not a valid ${this.name}`), this.isSmartPointer ? (u = this.rawConstructor(), s !== null && s.push(this.rawDestructor, u), u) : 0;
      (!a || !a.$$) && Pe(`Cannot pass "${tt(a)}" as a ${this.name}`), a.$$.ptr || Pe(`Cannot pass deleted object as a pointer of type ${this.name}`), !this.isConst && a.$$.ptrType.isConst && Pe(`Cannot convert argument of type ${a.$$.smartPtrType ? a.$$.smartPtrType.name : a.$$.ptrType.name} to parameter type ${this.name}`);
      var h = a.$$.ptrType.registeredClass;
      if (u = ss(a.$$.ptr, h, this.registeredClass), this.isSmartPointer) switch (a.$$.smartPtr === void 0 && Pe("Passing raw pointer to smart pointer is illegal"), this.sharingPolicy) {
        case 0:
          a.$$.smartPtrType === this ? u = a.$$.smartPtr : Pe(`Cannot convert argument of type ${a.$$.smartPtrType ? a.$$.smartPtrType.name : a.$$.ptrType.name} to parameter type ${this.name}`);
          break;
        case 1:
          u = a.$$.smartPtr;
          break;
        case 2:
          if (a.$$.smartPtrType === this) u = a.$$.smartPtr;
          else {
            var v = a.clone();
            u = this.rawShare(u, Tn.toHandle(() => v.delete())), s !== null && s.push(this.rawDestructor, u);
          }
          break;
        default:
          Pe("Unsupported sharing policy");
      }
      return u;
    }
    function Kd(s, a) {
      if (a === null) return this.isReference && Pe(`null is not a valid ${this.name}`), 0;
      a.$$ || Pe(`Cannot pass "${tt(a)}" as a ${this.name}`), a.$$.ptr || Pe(`Cannot pass deleted object as a pointer of type ${this.name}`), a.$$.ptrType.isConst && Pe(`Cannot convert argument of type ${a.$$.ptrType.name} to parameter type ${this.name}`);
      var u = a.$$.ptrType.registeredClass, h = ss(a.$$.ptr, u, this.registeredClass);
      return h;
    }
    function os(s) {
      return this.fromWireType(ge[s >> 2]);
    }
    var Jd = () => {
      Object.assign(as.prototype, {
        getPointee(s) {
          return this.rawGetPointee && (s = this.rawGetPointee(s)), s;
        },
        destructor(s) {
          var _a4;
          (_a4 = this.rawDestructor) == null ? void 0 : _a4.call(this, s);
        },
        readValueFromPointer: os,
        fromWireType: ns
      });
    };
    function as(s, a, u, h, v, _, A, C, D, K, de) {
      this.name = s, this.registeredClass = a, this.isReference = u, this.isConst = h, this.isSmartPointer = v, this.pointeeType = _, this.sharingPolicy = A, this.rawGetPointee = C, this.rawConstructor = D, this.rawShare = K, this.rawDestructor = de, !v && a.baseClass === void 0 ? h ? (this.toWireType = Xd, this.destructorFunction = null) : (this.toWireType = Kd, this.destructorFunction = null) : this.toWireType = Gd;
    }
    var bl = (s, a, u) => {
      t.hasOwnProperty(s) || Yn("Replacing nonexistent public symbol"), t[s].overloadTable !== void 0 && u !== void 0 ? t[s].overloadTable[u] = a : (t[s] = a, t[s].argCount = u);
    }, Sl = [], Zd = (s) => {
      var a = Sl[s];
      return a || (Sl[s] = a = xo.get(s)), E(xo.get(s) == a, "JavaScript-side Wasm function table mirror is out of date!"), a;
    }, Kn = (s, a, u = false) => {
      E(!u, "Async bindings are only supported with JSPI."), s = I(s);
      function h() {
        var _ = Zd(a);
        return _;
      }
      var v = h();
      return typeof v != "function" && Pe(`unknown function pointer with signature ${s}: ${a}`), v;
    };
    class Qd extends Error {
    }
    var _l = (s) => {
      var a = Il(s), u = I(a);
      return dr(a), u;
    }, jr = (s, a) => {
      var u = [], h = {};
      function v(_) {
        if (!h[_] && !Ce[_]) {
          if (qe[_]) {
            qe[_].forEach(v);
            return;
          }
          u.push(_), h[_] = true;
        }
      }
      throw a.forEach(v), new Qd(`${s}: ` + u.map(_l).join([
        ", "
      ]));
    }, Jn = (s, a, u) => {
      s.forEach((C) => qe[C] = a);
      function h(C) {
        var D = u(C);
        D.length !== s.length && Yn("Mismatched type converter count");
        for (var K = 0; K < s.length; ++K) je(s[K], D[K]);
      }
      var v = new Array(a.length), _ = [], A = 0;
      for (let [C, D] of a.entries()) Ce.hasOwnProperty(D) ? v[C] = Ce[D] : (_.push(D), oe.hasOwnProperty(D) || (oe[D] = []), oe[D].push(() => {
        v[C] = Ce[D], ++A, A === _.length && h(v);
      }));
      _.length === 0 && h(v);
    }, ef = (s, a, u, h, v, _, A, C, D, K, de, xe, Se) => {
      de = I(de), _ = Kn(v, _), C && (C = Kn(A, C)), K && (K = Kn(D, K)), Se = Kn(xe, Se);
      var fe = qd(de);
      ki(fe, function() {
        jr(`Cannot construct ${de} due to unbound types`, [
          h
        ]);
      }), Jn([
        s,
        a,
        u
      ], h ? [
        h
      ] : [], (De) => {
        var _a4;
        De = De[0];
        var Ke, ot;
        h ? (Ke = De.registeredClass, ot = Ke.instancePrototype) : ot = rs.prototype;
        var nt = is(de, function(...Gr) {
          if (Object.getPrototypeOf(this) !== ht) throw new st(`Use 'new' to construct ${de}`);
          if (At.constructor_body === void 0) throw new st(`${de} has no accessible constructor`);
          var xi = At.constructor_body[Gr.length];
          if (xi === void 0) throw new st(`Tried to invoke ctor of ${de} with invalid number of parameters (${Gr.length}) - expected (${Object.keys(At.constructor_body).toString()}) parameters instead!`);
          return xi.apply(this, Gr);
        }), ht = Object.create(ot, {
          constructor: {
            value: nt
          }
        });
        nt.prototype = ht;
        var At = new jd(de, nt, ht, Se, Ke, _, C, K);
        At.baseClass && ((_a4 = At.baseClass).__derivedClasses ?? (_a4.__derivedClasses = []), At.baseClass.__derivedClasses.push(At));
        var Wt = new as(de, At, true, false, false), dn = new as(de + "*", At, false, false, false), Pt = new as(de + " const*", At, false, true, false);
        return ur[s] = {
          pointerType: dn,
          constPointerType: Pt
        }, bl(fe, nt), [
          Wt,
          dn,
          Pt
        ];
      });
    }, mo = (s, a) => {
      for (var u = [], h = 0; h < s; h++) u.push(ge[a + h * 4 >> 2]);
      return u;
    }, go = (s) => {
      for (; s.length; ) {
        var a = s.pop(), u = s.pop();
        u(a);
      }
    };
    function kl(s) {
      for (var a = 1; a < s.length; ++a) if (s[a] !== null && s[a].destructorFunction === void 0) return true;
      return false;
    }
    function tf(s, a, u, h, v) {
      if (s < a || s > u) {
        var _ = a == u ? a : `${a} to ${u}`;
        v(`function ${h} called with ${s} arguments, expected ${_}`);
      }
    }
    function nf(s, a, u, h) {
      var v = kl(s), _ = s.length - 2, A = [], C = [
        "fn"
      ];
      a && C.push("thisWired");
      for (var D = 0; D < _; ++D) A.push(`arg${D}`), C.push(`arg${D}Wired`);
      A = A.join(","), C = C.join(",");
      var K = `return function (${A}) {
`;
      K += `checkArgCount(arguments.length, minArgs, maxArgs, humanName, throwBindingError);
`, v && (K += `var destructors = [];
`);
      var de = v ? "destructors" : "null", xe = [
        "humanName",
        "throwBindingError",
        "invoker",
        "fn",
        "runDestructors",
        "fromRetWire",
        "toClassParamWire"
      ];
      a && (K += `var thisWired = toClassParamWire(${de}, this);
`);
      for (var D = 0; D < _; ++D) {
        var Se = `toArg${D}Wire`;
        K += `var arg${D}Wired = ${Se}(${de}, arg${D});
`, xe.push(Se);
      }
      if (K += (u || h ? "var rv = " : "") + `invoker(${C});
`, v) K += `runDestructors(destructors);
`;
      else for (var D = a ? 1 : 2; D < s.length; ++D) {
        var fe = D === 1 ? "thisWired" : "arg" + (D - 2) + "Wired";
        s[D].destructorFunction !== null && (K += `${fe}_dtor(${fe});
`, xe.push(`${fe}_dtor`));
      }
      return u && (K += `var ret = fromRetWire(rv);
return ret;
`), K += `}
`, xe.push("checkArgCount", "minArgs", "maxArgs"), K = `if (arguments.length !== ${xe.length}){ throw new Error(humanName + "Expected ${xe.length} closure arguments " + arguments.length + " given."); }
${K}`, new Function(xe, K);
    }
    function rf(s) {
      for (var a = s.length - 2, u = s.length - 1; u >= 2 && s[u].optional; --u) a--;
      return a;
    }
    function vo(s, a, u, h, v, _) {
      var A = a.length;
      A < 2 && Pe("argTypes array size mismatch! Must at least get return value and 'this' types!"), E(!_, "Async bindings are only supported with JSPI.");
      for (var C = a[1] !== null && u !== null, D = kl(a), K = !a[0].isVoid, de = A - 2, xe = rf(a), Se = a[0], fe = a[1], De = [
        s,
        Pe,
        h,
        v,
        go,
        Se.fromWireType.bind(Se),
        fe == null ? void 0 : fe.toWireType.bind(fe)
      ], Ke = 2; Ke < A; ++Ke) {
        var ot = a[Ke];
        De.push(ot.toWireType.bind(ot));
      }
      if (!D) for (var Ke = C ? 1 : 2; Ke < a.length; ++Ke) a[Ke].destructorFunction !== null && De.push(a[Ke].destructorFunction);
      De.push(tf, xe, de);
      var ht = nf(a, C, K, _)(...De);
      return is(s, ht);
    }
    var sf = (s, a, u, h, v, _) => {
      E(a > 0);
      var A = mo(a, u);
      v = Kn(h, v), Jn([], [
        s
      ], (C) => {
        C = C[0];
        var D = `constructor ${C.name}`;
        if (C.registeredClass.constructor_body === void 0 && (C.registeredClass.constructor_body = []), C.registeredClass.constructor_body[a - 1] !== void 0) throw new st(`Cannot register multiple constructors with identical number of parameters (${a - 1}) for class '${C.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);
        return C.registeredClass.constructor_body[a - 1] = () => {
          jr(`Cannot construct ${C.name} due to unbound types`, A);
        }, Jn([], A, (K) => (K.splice(1, 0, null), C.registeredClass.constructor_body[a - 1] = vo(D, K, null, v, _), [])), [];
      });
    }, xl = (s) => {
      s = s.trim();
      const a = s.indexOf("(");
      return a === -1 ? s : (E(s.endsWith(")"), "Parentheses for argument names should match."), s.slice(0, a));
    }, of = (s, a, u, h, v, _, A, C, D, K) => {
      var de = mo(u, h);
      a = I(a), a = xl(a), _ = Kn(v, _, D), Jn([], [
        s
      ], (xe) => {
        xe = xe[0];
        var Se = `${xe.name}.${a}`;
        a.startsWith("@@") && (a = Symbol[a.substring(2)]), C && xe.registeredClass.pureVirtualFunctions.push(a);
        function fe() {
          jr(`Cannot call ${Se} due to unbound types`, de);
        }
        var De = xe.registeredClass.instancePrototype, Ke = De[a];
        return Ke === void 0 || Ke.overloadTable === void 0 && Ke.className !== xe.name && Ke.argCount === u - 2 ? (fe.argCount = u - 2, fe.className = xe.name, De[a] = fe) : (wl(De, a, Se), De[a].overloadTable[u - 2] = fe), Jn([], de, (ot) => {
          var nt = vo(Se, ot, xe, _, A, D);
          return De[a].overloadTable === void 0 ? (nt.argCount = u - 2, De[a] = nt) : De[a].overloadTable[u - 2] = nt, [];
        }), [];
      });
    }, Tl = (s, a, u) => (s instanceof Object || Pe(`${u} with invalid "this": ${s}`), s instanceof a.registeredClass.constructor || Pe(`${u} incompatible with "this" of type ${s.constructor.name}`), s.$$.ptr || Pe(`cannot call emscripten binding method ${u} on deleted object`), ss(s.$$.ptr, s.$$.ptrType.registeredClass, a.registeredClass)), af = (s, a, u, h, v, _, A, C, D, K) => {
      a = I(a), v = Kn(h, v), Jn([], [
        s
      ], (de) => {
        de = de[0];
        var xe = `${de.name}.${a}`, Se = {
          get() {
            jr(`Cannot access ${xe} due to unbound types`, [
              u,
              A
            ]);
          },
          enumerable: true,
          configurable: true
        };
        return D ? Se.set = () => jr(`Cannot access ${xe} due to unbound types`, [
          u,
          A
        ]) : Se.set = (fe) => Pe(xe + " is a read-only property"), Object.defineProperty(de.registeredClass.instancePrototype, a, Se), Jn([], D ? [
          u,
          A
        ] : [
          u
        ], (fe) => {
          var De = fe[0], Ke = {
            get() {
              var nt = Tl(this, de, xe + " getter");
              return De.fromWireType(v(_, nt));
            },
            enumerable: true
          };
          if (D) {
            D = Kn(C, D);
            var ot = fe[1];
            Ke.set = function(nt) {
              var ht = Tl(this, de, xe + " setter"), At = [];
              D(K, ht, ot.toWireType(At, nt)), go(At);
            };
          }
          return Object.defineProperty(de.registeredClass.instancePrototype, a, Ke), [];
        }), [];
      });
    }, lf = (s, a, u) => {
      s = I(s), Jn([], [
        a
      ], (h) => (h = h[0], t[s] = h.fromWireType(u), []));
    }, El = [], On = [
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
    ], yo = (s) => {
      s > 9 && --On[s + 1] === 0 && (E(On[s] !== void 0, "Decref for unallocated handle."), On[s], On[s] = void 0, El.push(s));
    }, Tn = {
      toValue: (s) => (s || Pe(`Cannot use deleted val. handle = ${s}`), E(s === 2 || On[s] !== void 0 && s % 2 === 0, `invalid handle: ${s}`), On[s]),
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
            const a = El.pop() || On.length;
            return On[a] = s, On[a + 1] = 1, a;
          }
        }
      }
    }, cf = {
      name: "emscripten::val",
      fromWireType: (s) => {
        var a = Tn.toValue(s);
        return yo(s), a;
      },
      toWireType: (s, a) => Tn.toHandle(a),
      readValueFromPointer: os,
      destructorFunction: null
    }, uf = (s) => je(s, cf), wo = (s, a, u) => {
      switch (a) {
        case 1:
          return u ? function(h) {
            return this.fromWireType(ne[h]);
          } : function(h) {
            return this.fromWireType(Tt[h]);
          };
        case 2:
          return u ? function(h) {
            return this.fromWireType(ze[h >> 1]);
          } : function(h) {
            return this.fromWireType(Xe[h >> 1]);
          };
        case 4:
          return u ? function(h) {
            return this.fromWireType(He[h >> 2]);
          } : function(h) {
            return this.fromWireType(ge[h >> 2]);
          };
        default:
          throw new TypeError(`invalid integer width (${a}): ${s}`);
      }
    };
    function df(s) {
      return s === 0 ? "object" : s === 1 ? "number" : "string";
    }
    var ff = (s, a, u, h, v) => {
      a = I(a);
      const _ = df(v);
      switch (_) {
        case "object": {
          let K = function() {
          };
          K.values = {}, je(s, {
            name: a,
            constructor: K,
            valueType: _,
            fromWireType: function(de) {
              return this.constructor.values[de];
            },
            toWireType: (de, xe) => xe.value,
            readValueFromPointer: wo(a, u, h),
            destructorFunction: null
          }), ki(a, K);
          break;
        }
        case "number": {
          var A = {};
          je(s, {
            name: a,
            keysMap: A,
            valueType: _,
            fromWireType: (K) => K,
            toWireType: (K, de) => de,
            readValueFromPointer: wo(a, u, h),
            destructorFunction: null
          }), ki(a, A), delete t[a].argCount;
          break;
        }
        case "string": {
          var C = {}, D = {}, A = {};
          je(s, {
            name: a,
            valuesMap: C,
            reverseMap: D,
            keysMap: A,
            valueType: _,
            fromWireType: function(de) {
              return this.reverseMap[de];
            },
            toWireType: function(de, xe) {
              return this.valuesMap[xe];
            },
            readValueFromPointer: wo(a, u, h),
            destructorFunction: null
          }), ki(a, A), delete t[a].argCount;
          break;
        }
      }
    }, Al = (s, a) => {
      var u = Ce[s];
      return u === void 0 && Pe(`${a} has unknown type ${_l(s)}`), u;
    }, hf = (s, a, u) => {
      var h = Al(s, "enum");
      switch (a = I(a), h.valueType) {
        case "object": {
          var v = h.constructor, _ = Object.create(h.constructor.prototype, {
            value: {
              value: u
            },
            constructor: {
              value: is(`${h.name}_${a}`, function() {
              })
            }
          });
          v.values[u] = _, v[a] = _;
          break;
        }
        case "number": {
          h.keysMap[a] = u;
          break;
        }
        case "string": {
          h.valuesMap[a] = u, h.reverseMap[u] = a, h.keysMap[a] = a;
          break;
        }
      }
    }, pf = (s, a) => {
      switch (a) {
        case 4:
          return function(u) {
            return this.fromWireType(ke[u >> 2]);
          };
        case 8:
          return function(u) {
            return this.fromWireType(Ye[u >> 3]);
          };
        default:
          throw new TypeError(`invalid float width (${a}): ${s}`);
      }
    }, mf = (s, a, u) => {
      a = I(a), je(s, {
        name: a,
        fromWireType: (h) => h,
        toWireType: (h, v) => {
          if (typeof v != "number" && typeof v != "boolean") throw new TypeError(`Cannot convert ${tt(v)} to ${a}`);
          return v;
        },
        readValueFromPointer: pf(a, u),
        destructorFunction: null
      });
    }, gf = (s, a, u, h, v, _, A, C) => {
      var D = mo(a, u);
      s = I(s), s = xl(s), v = Kn(h, v, A), ki(s, function() {
        jr(`Cannot call ${s} due to unbound types`, D);
      }, a - 1), Jn([], D, (K) => {
        var de = [
          K[0],
          null
        ].concat(K.slice(1));
        return bl(s, vo(s, de, null, v, _, A), a - 1), [];
      });
    }, vf = (s, a, u, h, v) => {
      a = I(a);
      const _ = h === 0;
      let A = (D) => D;
      if (_) {
        var C = 32 - 8 * u;
        A = (D) => D << C >>> C, v = A(v);
      }
      je(s, {
        name: a,
        fromWireType: A,
        toWireType: (D, K) => {
          if (typeof K != "number" && typeof K != "boolean") throw new TypeError(`Cannot convert "${tt(K)}" to ${a}`);
          return qt(a, K, h, v), K;
        },
        readValueFromPointer: Ct(a, u, h !== 0),
        destructorFunction: null
      });
    }, yf = (s, a, u) => {
      var h = [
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
      ], v = h[a];
      function _(A) {
        var C = ge[A >> 2], D = ge[A + 4 >> 2];
        return new v(ne.buffer, D, C);
      }
      u = I(u), je(s, {
        name: u,
        fromWireType: _,
        readValueFromPointer: _
      }, {
        ignoreDuplicateRegistrations: true
      });
    }, wf = (s, a, u) => (E(typeof u == "number", "stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), ar(s, Tt, a, u)), bf = (s, a) => {
      a = I(a), je(s, {
        name: a,
        fromWireType(u) {
          var h = ge[u >> 2], v = u + 4, _;
          return _ = en(v, h, true), dr(u), _;
        },
        toWireType(u, h) {
          h instanceof ArrayBuffer && (h = new Uint8Array(h));
          var v, _ = typeof h == "string";
          _ || ArrayBuffer.isView(h) && h.BYTES_PER_ELEMENT == 1 || Pe("Cannot pass non-string to std::string"), _ ? v = Vn(h) : v = h.length;
          var A = So(4 + v + 1), C = A + 4;
          return ge[A >> 2] = v, _ ? wf(h, C, v + 1) : Tt.set(h, C), u !== null && u.push(dr, A), A;
        },
        readValueFromPointer: os,
        destructorFunction(u) {
          dr(u);
        }
      });
    }, Pl = globalThis.TextDecoder ? new TextDecoder("utf-16le") : void 0, Sf = (s, a, u) => {
      E(s % 2 == 0, "Pointer passed to UTF16ToString must be aligned to two bytes!");
      var h = s >> 1, v = Gn(Xe, h, a / 2, u);
      if (v - h > 16 && Pl) return Pl.decode(Xe.subarray(h, v));
      for (var _ = "", A = h; A < v; ++A) {
        var C = Xe[A];
        _ += String.fromCharCode(C);
      }
      return _;
    }, _f = (s, a, u) => {
      if (E(a % 2 == 0, "Pointer passed to stringToUTF16 must be aligned to two bytes!"), E(typeof u == "number", "stringToUTF16(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), u ?? (u = 2147483647), u < 2) return 0;
      u -= 2;
      for (var h = a, v = u < s.length * 2 ? u / 2 : s.length, _ = 0; _ < v; ++_) {
        var A = s.charCodeAt(_);
        ze[a >> 1] = A, a += 2;
      }
      return ze[a >> 1] = 0, a - h;
    }, kf = (s) => s.length * 2, xf = (s, a, u) => {
      E(s % 4 == 0, "Pointer passed to UTF32ToString must be aligned to four bytes!");
      for (var h = "", v = s >> 2, _ = 0; !(_ >= a / 4); _++) {
        var A = ge[v + _];
        if (!A && !u) break;
        h += String.fromCodePoint(A);
      }
      return h;
    }, Tf = (s, a, u) => {
      if (E(a % 4 == 0, "Pointer passed to stringToUTF32 must be aligned to four bytes!"), E(typeof u == "number", "stringToUTF32(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), u ?? (u = 2147483647), u < 4) return 0;
      for (var h = a, v = h + u - 4, _ = 0; _ < s.length; ++_) {
        var A = s.codePointAt(_);
        if (A > 65535 && _++, He[a >> 2] = A, a += 4, a + 4 > v) break;
      }
      return He[a >> 2] = 0, a - h;
    }, Ef = (s) => {
      for (var a = 0, u = 0; u < s.length; ++u) {
        var h = s.codePointAt(u);
        h > 65535 && u++, a += 4;
      }
      return a;
    }, Af = (s, a, u) => {
      u = I(u);
      var h, v, _;
      a === 2 ? (h = Sf, v = _f, _ = kf) : (E(a === 4, "only 2-byte and 4-byte strings are currently supported"), h = xf, v = Tf, _ = Ef), je(s, {
        name: u,
        fromWireType: (A) => {
          var C = ge[A >> 2], D = h(A + 4, C * a, true);
          return dr(A), D;
        },
        toWireType: (A, C) => {
          typeof C != "string" && Pe(`Cannot pass non-string to C++ string type ${u}`);
          var D = _(C), K = So(4 + D + a);
          return ge[K >> 2] = D / a, v(C, K + 4, D + a), A !== null && A.push(dr, K), K;
        },
        readValueFromPointer: os,
        destructorFunction(A) {
          dr(A);
        }
      });
    }, Pf = (s, a) => {
      a = I(a), je(s, {
        isVoid: true,
        name: a,
        fromWireType: () => {
        },
        toWireType: (u, h) => {
        }
      });
    }, bo = [], Mf = (s) => {
      var a = bo.length;
      return bo.push(s), a;
    }, Rf = (s, a) => {
      for (var u = new Array(s), h = 0; h < s; ++h) u[h] = Al(ge[a + h * 4 >> 2], `parameter ${h}`);
      return u;
    }, Cf = (s, a, u) => {
      var h = [], v = s(h, u);
      return h.length && (ge[a >> 2] = Tn.toHandle(h)), v;
    }, If = {}, Ml = (s) => {
      var a = If[s];
      return a === void 0 ? I(s) : a;
    }, Lf = (s, a, u) => {
      var h = 8, [v, ..._] = Rf(s, a), A = v.toWireType.bind(v), C = _.map((fe) => fe.readValueFromPointer.bind(fe));
      s--;
      var D = {
        toValue: Tn.toValue
      }, K = C.map((fe, De) => {
        var Ke = `argFromPtr${De}`;
        return D[Ke] = fe, `${Ke}(args${De ? "+" + De * h : ""})`;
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
          D.getStringOrSymbol = Ml, de = "toValue(handle)[getStringOrSymbol(methodName)]";
          break;
      }
      de += `(${K})`, v.isVoid || (D.toReturnWire = A, D.emval_returnValue = Cf, de = `return emval_returnValue(toReturnWire, destructorsRef, ${de})`), de = `return function (handle, methodName, destructorsRef, args) {
${de}
}`;
      var xe = new Function(Object.keys(D), de)(...Object.values(D)), Se = `methodCaller<(${_.map((fe) => fe.name)}) => ${v.name}>`;
      return Mf(is(Se, xe));
    }, Of = (s) => {
      s > 9 && (On[s + 1] += 1);
    }, Ff = (s, a, u, h, v) => bo[s](a, u, h, v), Nf = () => Tn.toHandle([]), Df = (s) => Tn.toHandle(Ml(s)), Uf = () => Tn.toHandle({}), Bf = (s) => {
      var a = Tn.toValue(s);
      go(a), yo(s);
    }, $f = (s, a, u) => {
      s = Tn.toValue(s), a = Tn.toValue(a), u = Tn.toValue(u), s[a] = u;
    }, Wf = () => Date.now(), zf = () => 2147483648, Hf = (s, a) => (E(a, "alignment argument is required"), Math.ceil(s / a) * a), Vf = (s) => {
      var a = ls.buffer.byteLength, u = (s - a + 65535) / 65536 | 0;
      try {
        return ls.grow(u), we(), 1;
      } catch (h) {
        P(`growMemory: Attempted to grow heap from ${a} bytes to ${s} bytes, but got error: ${h}`);
      }
    }, Yf = (s) => {
      var a = Tt.length;
      s >>>= 0, E(s > a);
      var u = zf();
      if (s > u) return P(`Cannot enlarge memory, requested ${s} bytes, but the limit is ${u} bytes!`), false;
      for (var h = 1; h <= 4; h *= 2) {
        var v = a * (1 + 0.2 / h);
        v = Math.min(v, s + 100663296);
        var _ = Math.min(u, Hf(Math.max(s, v), 65536)), A = Vf(_);
        if (A) return true;
      }
      return P(`Failed to grow the heap from ${a} bytes to ${_} bytes, not enough memory!`), false;
    }, Rl = 0, Cl = () => _n || Rl > 0, qf = (s) => {
      var _a4;
      Cl() || ((_a4 = t.onExit) == null ? void 0 : _a4.call(t, s), $ = true), f(s, new Ge(s));
    }, jf = (s, a) => {
      if (hh(), Cl() && !a) {
        var u = `program exited (with status: ${s}), but keepRuntimeAlive() is set (counter=${Rl}) due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)`;
        me == null ? void 0 : me(u), P(u);
      }
      qf(s);
    }, Xf = jf;
    function Gf(s) {
      try {
        var a = Lt.getStreamFromFD(s);
        return g.close(a), 0;
      } catch (u) {
        if (typeof g > "u" || u.name !== "ErrnoError") throw u;
        return u.errno;
      }
    }
    var Kf = (s, a, u, h) => {
      for (var v = 0, _ = 0; _ < u; _++) {
        var A = ge[a >> 2], C = ge[a + 4 >> 2];
        a += 8;
        var D = g.read(s, ne, A, C, h);
        if (D < 0) return -1;
        if (v += D, D < C) break;
      }
      return v;
    };
    function Jf(s, a, u, h) {
      try {
        var v = Lt.getStreamFromFD(s), _ = Kf(v, a, u);
        return ge[h >> 2] = _, 0;
      } catch (A) {
        if (typeof g > "u" || A.name !== "ErrnoError") throw A;
        return A.errno;
      }
    }
    var Zf = 9007199254740992, Qf = -9007199254740992, eh = (s) => s < Qf || s > Zf ? NaN : Number(s);
    function th(s, a, u, h) {
      a = eh(a);
      try {
        if (isNaN(a)) return 61;
        var v = Lt.getStreamFromFD(s);
        return g.llseek(v, a, u), Y[h >> 3] = BigInt(v.position), v.getdents && a === 0 && u === 0 && (v.getdents = null), 0;
      } catch (_) {
        if (typeof g > "u" || _.name !== "ErrnoError") throw _;
        return _.errno;
      }
    }
    var nh = (s, a, u, h) => {
      for (var v = 0, _ = 0; _ < u; _++) {
        var A = ge[a >> 2], C = ge[a + 4 >> 2];
        a += 8;
        var D = g.write(s, ne, A, C, h);
        if (D < 0) return -1;
        if (v += D, D < C) break;
      }
      return v;
    };
    function rh(s, a, u, h) {
      try {
        var v = Lt.getStreamFromFD(s), _ = nh(v, a, u);
        return ge[h >> 2] = _, 0;
      } catch (A) {
        if (typeof g > "u" || A.name !== "ErrnoError") throw A;
        return A.errno;
      }
    }
    var ih = (...s) => g.createPath(...s), sh = (...s) => g.unlink(...s), oh = (...s) => g.createLazyFile(...s), ah = (...s) => g.createDevice(...s);
    g.createPreloadedFile = Rt, g.preloadFile = Ut, g.staticInit(), Hd(), Jd(), E(On.length === 5 * 2);
    {
      if (t.noExitRuntime && (_n = t.noExitRuntime), t.preloadPlugins && (xn = t.preloadPlugins), t.print && (S = t.print), t.printErr && (P = t.printErr), t.wasmBinary && (T = t.wasmBinary), uh(), t.arguments && t.arguments, t.thisProgram && t.thisProgram, E(typeof t.memoryInitializerPrefixURL > "u", "Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead"), E(typeof t.pthreadMainPrefixURL > "u", "Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead"), E(typeof t.cdInitializerPrefixURL > "u", "Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead"), E(typeof t.filePackagePrefixURL > "u", "Module.filePackagePrefixURL option was removed, use Module.locateFile instead"), E(typeof t.read > "u", "Module.read option was removed"), E(typeof t.readAsync > "u", "Module.readAsync option was removed (modify readAsync in JS)"), E(typeof t.readBinary > "u", "Module.readBinary option was removed (modify readBinary in JS)"), E(typeof t.setWindowTitle > "u", "Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)"), E(typeof t.TOTAL_MEMORY > "u", "Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY"), E(typeof t.ENVIRONMENT > "u", "Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)"), E(typeof t.STACK_SIZE > "u", "STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time"), E(typeof t.wasmMemory > "u", "Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally"), E(typeof t.INITIAL_MEMORY > "u", "Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically"), t.preInit) for (typeof t.preInit == "function" && (t.preInit = [
        t.preInit
      ]); t.preInit.length > 0; ) t.preInit.shift()();
      F("preInit");
    }
    t.addRunDependency = sn, t.removeRunDependency = Yt, t.FS_preloadFile = Ut, t.FS_unlink = sh, t.FS_createPath = ih, t.FS_createDevice = ah, t.FS = g, t.FS_createDataFile = Oe, t.FS_createLazyFile = oh;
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
    lh.forEach(ie);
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
    ch.forEach(le);
    function uh() {
      J("fetchSettings"), J("logReadFiles"), J("loadSplitModule"), J("onMalloc"), J("onRealloc"), J("onFree"), J("onSbrkGrow");
    }
    var Il = H("___getTypeName"), So = H("_malloc"), dr = H("_free"), _o = H("_fflush"), ko = H("_emscripten_stack_get_end"), Ll = H("_strerror"), Ol = H("_emscripten_stack_init"), ls = H("wasmMemory"), xo = H("wasmTable");
    function dh(s) {
      E(typeof s.__getTypeName < "u", "missing Wasm export: __getTypeName"), E(typeof s.malloc < "u", "missing Wasm export: malloc"), E(typeof s.free < "u", "missing Wasm export: free"), E(typeof s.fflush < "u", "missing Wasm export: fflush"), E(typeof s.emscripten_stack_get_end < "u", "missing Wasm export: emscripten_stack_get_end"), E(typeof s.emscripten_stack_get_base < "u", "missing Wasm export: emscripten_stack_get_base"), E(typeof s.strerror < "u", "missing Wasm export: strerror"), E(typeof s.emscripten_stack_init < "u", "missing Wasm export: emscripten_stack_init"), E(typeof s.emscripten_stack_get_free < "u", "missing Wasm export: emscripten_stack_get_free"), E(typeof s._emscripten_stack_restore < "u", "missing Wasm export: _emscripten_stack_restore"), E(typeof s._emscripten_stack_alloc < "u", "missing Wasm export: _emscripten_stack_alloc"), E(typeof s.emscripten_stack_get_current < "u", "missing Wasm export: emscripten_stack_get_current"), E(typeof s.memory < "u", "missing Wasm export: memory"), E(typeof s.__indirect_function_table < "u", "missing Wasm export: __indirect_function_table"), Il = V("__getTypeName", 1), So = V("malloc", 1), dr = V("free", 1), _o = V("fflush", 1), ko = s.emscripten_stack_get_end, s.emscripten_stack_get_base, Ll = V("strerror", 1), Ol = s.emscripten_stack_init, s.emscripten_stack_get_free, s._emscripten_stack_restore, s._emscripten_stack_alloc, s.emscripten_stack_get_current, ls = t.wasmMemory = s.memory, xo = s.__indirect_function_table;
    }
    var Fl = {
      __assert_fail: rt,
      __cxa_throw: or,
      __syscall_fcntl64: xr,
      __syscall_ioctl: Vr,
      __syscall_openat: un,
      _abort_js: cr,
      _embind_register_bigint: Ne,
      _embind_register_bool: Ae,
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
      _emval_create_invoker: Lf,
      _emval_decref: yo,
      _emval_incref: Of,
      _emval_invoke: Ff,
      _emval_new_array: Nf,
      _emval_new_cstring: Df,
      _emval_new_object: Uf,
      _emval_run_destructors: Bf,
      _emval_set_property: $f,
      emscripten_date_now: Wf,
      emscripten_resize_heap: Yf,
      exit: Xf,
      fd_close: Gf,
      fd_read: Jf,
      fd_seek: th,
      fd_write: rh
    }, Nl;
    function fh() {
      Ol(), B();
    }
    function To() {
      if (Re > 0) {
        it = To;
        return;
      }
      if (fh(), be(), Re > 0) {
        it = To;
        return;
      }
      function s() {
        var _a4;
        E(!Nl), Nl = true, t.calledRun = true, !$ && (_e(), Te == null ? void 0 : Te(t), (_a4 = t.onRuntimeInitialized) == null ? void 0 : _a4.call(t), F("onRuntimeInitialized"), E(!t._main, 'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]'), Le());
      }
      t.setStatus ? (t.setStatus("Running..."), setTimeout(() => {
        setTimeout(() => t.setStatus(""), 1), s();
      }, 1)) : s(), Z();
    }
    function hh() {
      var _a4;
      var s = S, a = P, u = false;
      S = P = (D) => {
        u = true;
      };
      try {
        _o(0);
        for (var h of [
          "stdout",
          "stderr"
        ]) {
          var v = g.analyzePath("/dev/" + h);
          if (!v) return;
          var _ = v.object, A = _.rdev, C = wn.ttys[A];
          ((_a4 = C == null ? void 0 : C.output) == null ? void 0 : _a4.length) && (u = true);
        }
      } catch {
      }
      S = s, P = a, u && Jt("stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.");
    }
    var Xr;
    Xr = await Fe(), To(), Me ? e = t : e = new Promise((s, a) => {
      Te = s, me = a;
    });
    for (const s of Object.keys(t)) s in n || Object.defineProperty(n, s, {
      configurable: true,
      get() {
        ce(`Access to module property ('${s}') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.`);
      }
    });
    return e;
  }
  let ds = null;
  function $h() {
    return ds || (ds = Bh({
      print: (n) => console.log("micropolisengine:", n),
      printErr: (n) => console.error("micropolisengine: ERROR:", n),
      setStatus: (n) => console.log("micropolisengine: status:", n),
      locateFile: (n) => n.startsWith("/") ? n : `/${n}`,
      onRuntimeInitialized: () => console.log("micropolisengine: runtime initialized")
    }), ds);
  }
  function Kc(n) {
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
  function Wl(n, e) {
    const t = Kc(n);
    if (!t) return null;
    const r = e.getMapAddress() / 2, i = r + e.getMapSize() / 2, o = t.subarray(r, i), c = e.getMopAddress() / 2, d = c + e.getMopSize() / 2, p = t.subarray(c, d);
    return {
      mapData: o,
      mopData: p
    };
  }
  let Zn = null, fn = null;
  const Io = "__MICROPOLIS_SINGLETON__";
  function Ya() {
    const n = globalThis;
    return n[Io] || (n[Io] = {
      simulator: null,
      engine: null,
      viewCount: 0
    }), n[Io];
  }
  async function Wh() {
    const n = Ya();
    return n.engine ? (Zn = n.engine, Zn) : Zn ? (n.engine = Zn, Zn) : (Zn = await $h(), n.engine = Zn, Zn);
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
      __publicField(this, "speed", Zs(Js));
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
      if (this.micropolis = new Zn.Micropolis(), this.micropolis === null) {
        console.warn("MicropolisSimulator: error creating Micropolis instance.");
        return;
      }
      e ? (this.callback = new this.micropolisengine.JSCallback(e), this.micropolis.setCallback(this.callback, this)) : this.callback = null, this.render = t || (() => {
      });
      const r = Wl(this.micropolisengine, this.micropolis);
      r ? (this.mapData = r.mapData, this.mopData = r.mopData) : console.warn("MicropolisSimulator: HEAPU16 view unavailable; mapData/mopData left null"), this.micropolis.init(), this.isInitialized = true;
    }
    syncMapViews() {
      if (!this.micropolisengine || !this.micropolis) return false;
      const e = Wl(this.micropolisengine, this.micropolis);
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
    const t = Ya();
    if (t.simulator && (fn = t.simulator), fn ? fn.registerRenderCallback(e || (() => {
    })) : (fn = new zh(), await fn.initialize(n, e), fn.registerRenderCallback(e || (() => {
    })), fn.loadDefaultCityOnce(), fn.micropolis.enableDisasters = true, fn.setSpeed(fn.speed), fn.setPaused(false), t.simulator = fn), t.viewCount = (t.viewCount || 0) + 1, t.viewCount === 1) try {
      fn.setPaused(false);
    } catch {
    }
    return fn;
  }
  function Vh(n) {
    const e = Ya();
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
  function Cs(n) {
    return n < 0 ? "" : Yh[n] ?? `City message #${n}`;
  }
  const Jc = /* @__PURE__ */ new Set([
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
  ], Zc = "micropolis-tile-set";
  function jh() {
    var _a3;
    try {
      const n = Number((_a3 = globalThis.localStorage) == null ? void 0 : _a3.getItem(Zc));
      return Number.isInteger(n) && n >= 0 && n < qn.length ? n : 0;
    } catch {
      return 0;
    }
  }
  function Xh(n) {
    var _a3;
    try {
      (_a3 = globalThis.localStorage) == null ? void 0 : _a3.setItem(Zc, String(n));
    } catch {
    }
  }
  let bt = G(null);
  function zt() {
    var _a3;
    const n = (_a3 = l(bt)) == null ? void 0 : _a3.micropolis;
    if (!n) throw new Error("micropolisReactive: attach MicropolisSimulator before engine access");
    return n;
  }
  let Is = G(0), si = G(0), oi = G(0), Ls = G(""), na = G(""), ra = G(0), ia = G(0), sa = G(0), Os = G(0), Fs = G(0), Ns = G(1), Oi = G(false), Lo = G(kt(Js)), oa = G(0), Oo = G(0), Ds = G(0), nn = G(0), zl = G(0), Hl = G(kt({
    x: 0,
    y: 0,
    w: 0,
    h: 0
  })), Us = G(0), Ts = G(0), aa = G(0), la = G(-1), ca = G(0), ua = G(0), da = G(false), fa = G(false), Ri = G(false), Es = G(kt({
    visible: false
  })), ha = G(0), pa = G(0), ma = G(0);
  function pt() {
    var _a3, _b2;
    const n = (_a3 = l(bt)) == null ? void 0 : _a3.micropolis;
    n && (N(Is, n.totalFunds, true), N(si, n.cityYear, true), N(oi, n.cityMonth, true), N(Ls, n.cityName, true), N(na, n.cityFileName, true), N(Os, ((_b2 = n.gameLevel) == null ? void 0 : _b2.value) ?? Number(n.gameLevel), true), N(Fs, n.simSpeed, true), N(Ns, n.simPasses, true), N(Oi, n.simPaused, true), N(Ds, n.cityTax, true), N(ha, n.cityPop, true), N(pa, n.cityScore, true), N(ma, n.cityTime, true));
  }
  let Bs = G(null), Qc = null, eu = null, tu = null, nu = G(kt({
    strength: 0,
    at: 0
  }));
  const Vl = 2e3;
  let Mr = kt([]);
  class Gh {
    autoGoto(e, t, r, i, o) {
      var _a3;
      (_a3 = l(Bs)) == null ? void 0 : _a3(r, i, true);
    }
    didGenerateMap(e, t, r) {
      pt(), gt(nn);
    }
    didLoadCity(e, t, r) {
      pt(), gt(nn);
    }
    didLoadScenario(e, t, r, i) {
      pt();
    }
    didLoseGame(e, t) {
      pt();
    }
    didSaveCity(e, t, r) {
      pt();
    }
    didTool(e, t, r, i, o) {
      gt(nn);
    }
    didWinGame(e, t) {
      pt();
    }
    didntLoadCity(e, t, r) {
    }
    didntSaveCity(e, t, r) {
    }
    makeSound(e, t, r, i, o, c) {
      Qc == null ? void 0 : Qc(r, i, o, c);
    }
    newGame(e, t) {
      pt(), gt(nn);
    }
    saveCityAs(e, t, r) {
      pt();
    }
    sendMessage(e, t, r, i, o, c, d) {
      var _a3, _b2, _c2;
      N(la, r, true), N(ca, i, true), N(ua, o, true), N(da, c, true), N(fa, d, true);
      const p = Mr[Mr.length - 1];
      r > 0 && !(p && p.index === r && p.year === l(si) && p.month === l(oi)) && (Mr.push({
        index: r,
        x: i,
        y: o,
        picture: c,
        important: d,
        year: l(si),
        month: l(oi)
      }), i >= 0 && o >= 0 && Jc.has(r) && ((_b2 = (_a3 = l(bt)) == null ? void 0 : _a3.micropolis) == null ? void 0 : _b2.autoGoto) && ((_c2 = l(Bs)) == null ? void 0 : _c2(i, o, true)), Mr.length > Vl && Mr.splice(0, Mr.length - Vl));
    }
    showBudgetAndWait(e, t) {
      N(Ri, true), gt(Us), eu == null ? void 0 : eu();
    }
    showZoneStatus(e, t, r, i, o, c, d, p, f, b) {
      N(Es, {
        visible: true,
        tileCategory: r,
        populationDensity: i,
        landValue: o,
        crimeRate: c,
        pollution: d,
        growthRate: p,
        x: f,
        y: b
      }, true);
    }
    simulateRobots(e, t) {
    }
    simulateChurch(e, t, r, i, o) {
    }
    startEarthquake(e, t, r) {
      gt(nn), N(nu, {
        strength: r,
        at: performance.now()
      }, true), tu == null ? void 0 : tu(r);
    }
    startGame(e, t) {
      pt();
    }
    startScenario(e, t, r) {
      pt();
    }
    updateBudget(e, t) {
      gt(Us);
    }
    updateCityName(e, t, r) {
      N(Ls, r, true);
    }
    updateDate(e, t, r, i) {
      N(si, r, true), N(oi, i, true);
    }
    updateDemand(e, t, r, i, o) {
      N(ra, r, true), N(ia, i, true), N(sa, o, true);
    }
    updateEvaluation(e, t) {
      gt(Ts);
    }
    updateFunds(e, t, r) {
      N(Is, r, true);
    }
    updateGameLevel(e, t, r) {
      N(Os, r, true);
    }
    updateHistory(e, t) {
      gt(aa);
    }
    updateMap(e, t) {
      gt(nn);
    }
    updateOptions(e, t) {
      gt(oa), pt();
    }
    updatePasses(e, t, r) {
      N(Ns, r, true);
    }
    updatePaused(e, t, r) {
      N(Oi, r, true);
    }
    updateSpeed(e, t, r) {
      N(Fs, r, true);
    }
    updateTaxRate(e, t, r) {
      N(Ds, r, true);
    }
    delete() {
    }
  }
  const Kh = new Gh();
  function Jh() {
    var _a3, _b2, _c2;
    const n = (_a3 = l(bt)) == null ? void 0 : _a3.micropolis;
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
  function ru() {
    var _a3;
    const n = (_a3 = l(bt)) == null ? void 0 : _a3.micropolisengine;
    return n ? {
      w: n.WORLD_W,
      h: n.WORLD_H
    } : null;
  }
  function Fo(n, e) {
    const t = ru();
    return !t || n < 0 || e < 0 || n >= t.w || e >= t.h ? null : e * t.w + n;
  }
  const j = {
    get engineCallback() {
      return Kh;
    },
    attach(n) {
      var _a3;
      N(bt, n, true), n.onPausedChange = (e) => {
        N(Oi, e, true);
      }, n.onSpeedChange = (e) => {
        N(Lo, e.id, true);
      }, n.onTileSetChange = (e) => {
        N(Oo, e, true), Xh(e);
      }, N(Oo, n.tileSet ?? 0, true), N(Lo, ((_a3 = n.speed) == null ? void 0 : _a3.id) ?? Js, true), pt();
    },
    detach() {
      l(bt) && (l(bt).onPausedChange = null, l(bt).onSpeedChange = null, l(bt).onTileSetChange = null), N(bt, null);
    },
    syncFromEngine: pt,
    get quake() {
      return l(nu);
    },
    get simulator() {
      return l(bt);
    },
    get wasmModule() {
      var _a3;
      return ((_a3 = l(bt)) == null ? void 0 : _a3.micropolisengine) ?? null;
    },
    memory: {
      get mapU16() {
        var _a3;
        return ((_a3 = l(bt)) == null ? void 0 : _a3.mapData) ?? null;
      },
      get mopU16() {
        var _a3;
        return ((_a3 = l(bt)) == null ? void 0 : _a3.mopData) ?? null;
      },
      get heapU16() {
        var _a3;
        const n = (_a3 = l(bt)) == null ? void 0 : _a3.micropolisengine;
        return n ? Kc(n) : null;
      },
      get mapWordLength() {
        var _a3;
        const n = (_a3 = l(bt)) == null ? void 0 : _a3.micropolis;
        return n ? n.getMapSize() / 2 : 0;
      },
      get mopWordLength() {
        var _a3;
        const n = (_a3 = l(bt)) == null ? void 0 : _a3.micropolis;
        return n ? n.getMopSize() / 2 : 0;
      },
      bounds: ru,
      tileLinearIndex: Fo,
      mapByteAddress() {
        var _a3, _b2;
        return ((_b2 = (_a3 = l(bt)) == null ? void 0 : _a3.micropolis) == null ? void 0 : _b2.getMapAddress()) ?? 0;
      },
      mopByteAddress() {
        var _a3, _b2;
        return ((_b2 = (_a3 = l(bt)) == null ? void 0 : _a3.micropolis) == null ? void 0 : _b2.getMopAddress()) ?? 0;
      }
    },
    peek: {
      scalars: Jh,
      tile(n, e) {
        var _a3;
        const t = (_a3 = l(bt)) == null ? void 0 : _a3.micropolis;
        return !t || Fo(n, e) === null ? null : t.getTile(n, e);
      }
    },
    poke: {
      setTile(n, e, t) {
        const r = zt();
        Fo(n, e) !== null && (r.setTile(n, e, t), gt(nn));
      },
      setFunds(n) {
        zt().setFunds(n), pt();
      },
      setCityTax(n) {
        zt().setCityTax(n), pt();
      },
      setPasses(n) {
        zt().setPasses(n), pt();
      },
      setSpeed(n) {
        zt().setSpeed(n), pt();
      },
      setGameLevel(n) {
        zt().setGameLevel(n), pt();
      },
      pause() {
        zt().pause(), pt();
      },
      resume() {
        zt().resume(), pt();
      },
      doTool(n, e, t) {
        const r = zt().doTool(n, e, t);
        return gt(nn), r;
      },
      loadCity(n) {
        const e = zt().loadCity(n);
        return pt(), gt(nn), e;
      },
      generateSomeRandomCity() {
        zt().generateSomeRandomCity(), pt(), gt(nn);
      },
      clearMap() {
        zt().clearMap(), pt(), gt(nn);
      },
      generateMap(n) {
        zt().generateMap(n), pt(), gt(nn);
      },
      updateMaps() {
        zt().updateMaps(), gt(nn);
      },
      updateEvaluation() {
        zt().updateEvaluation(), gt(Ts);
      },
      updateFundsFromEngine() {
        zt().updateFunds(), pt();
      },
      doBudget() {
        zt().doBudget(), pt(), N(Ri, false);
      },
      setAutoBudget(n) {
        zt().setAutoBudget(n), pt();
      },
      bumpMap() {
        gt(nn);
      }
    },
    registerMapPan(n) {
      N(Bs, n, true);
    },
    registerEarthquake(n) {
      tu = n;
    },
    registerBudgetWait(n) {
      eu = n;
    },
    get messageLog() {
      return Mr;
    },
    panMapTo(n, e, t = false) {
      var _a3;
      (_a3 = l(Bs)) == null ? void 0 : _a3(n, e, t);
    },
    registerSound(n) {
      Qc = n;
    },
    clearBudgetModalRequest() {
      N(Ri, false);
    },
    clearZoneStatus() {
      N(Es, {
        visible: false
      }, true);
    },
    get attachedSimulator() {
      return l(bt);
    },
    get totalFunds() {
      return l(Is);
    },
    get cityYear() {
      return l(si);
    },
    get cityMonth() {
      return l(oi);
    },
    get cityName() {
      return l(Ls);
    },
    get cityFileName() {
      return l(na);
    },
    get demandR() {
      return l(ra);
    },
    get demandC() {
      return l(ia);
    },
    get demandI() {
      return l(sa);
    },
    get gameLevel() {
      return l(Os);
    },
    get simSpeed() {
      return l(Fs);
    },
    get simPasses() {
      return l(Ns);
    },
    get simPaused() {
      return l(Oi);
    },
    get speedId() {
      return l(Lo);
    },
    get tileSet() {
      return l(Oo);
    },
    get optionsRevision() {
      return l(oa);
    },
    bumpOptions() {
      gt(oa);
    },
    get cityTax() {
      return l(Ds);
    },
    get mapRevision() {
      return l(nn);
    },
    get mapCameraRevision() {
      return l(zl);
    },
    bumpMapCameraRevision() {
      gt(zl);
    },
    get mapView() {
      return l(Hl);
    },
    setMapView(n, e, t, r) {
      N(Hl, {
        x: n,
        y: e,
        w: t,
        h: r
      }, true);
    },
    get budgetRevision() {
      return l(Us);
    },
    get evaluationRevision() {
      return l(Ts);
    },
    get historyRevision() {
      return l(aa);
    },
    get messageIndex() {
      return l(la);
    },
    get messageX() {
      return l(ca);
    },
    get messageY() {
      return l(ua);
    },
    get messagePicture() {
      return l(da);
    },
    get messageImportant() {
      return l(fa);
    },
    get budgetModalRequested() {
      return l(Ri);
    },
    get zoneStatus() {
      return l(Es);
    },
    get cityPop() {
      return l(ha);
    },
    get cityScore() {
      return l(pa);
    },
    get cityTime() {
      return l(ma);
    },
    get worldWidth() {
      var _a3, _b2;
      return ((_b2 = (_a3 = l(bt)) == null ? void 0 : _a3.micropolisengine) == null ? void 0 : _b2.WORLD_W) ?? 0;
    },
    get worldHeight() {
      var _a3, _b2;
      return ((_b2 = (_a3 = l(bt)) == null ? void 0 : _a3.micropolisengine) == null ? void 0 : _b2.WORLD_H) ?? 0;
    },
    getSnapshot() {
      var _a3, _b2, _c2, _d2;
      return {
        totalFunds: l(Is),
        cityYear: l(si),
        cityMonth: l(oi),
        cityName: l(Ls),
        cityFileName: l(na),
        demandR: l(ra),
        demandC: l(ia),
        demandI: l(sa),
        gameLevel: l(Os),
        simSpeed: l(Fs),
        simPasses: l(Ns),
        simPaused: l(Oi),
        cityTax: l(Ds),
        mapRevision: l(nn),
        budgetRevision: l(Us),
        evaluationRevision: l(Ts),
        historyRevision: l(aa),
        messageIndex: l(la),
        messageX: l(ca),
        messageY: l(ua),
        messagePicture: l(da),
        messageImportant: l(fa),
        budgetModalRequested: l(Ri),
        zoneStatus: l(Es),
        cityPop: l(ha),
        cityScore: l(pa),
        cityTime: l(ma),
        worldWidth: ((_b2 = (_a3 = l(bt)) == null ? void 0 : _a3.micropolisengine) == null ? void 0 : _b2.WORLD_W) ?? 0,
        worldHeight: ((_d2 = (_c2 = l(bt)) == null ? void 0 : _c2.micropolisengine) == null ? void 0 : _d2.WORLD_H) ?? 0
      };
    }
  }, Kr = 1e-6;
  function No(n, e, t) {
    return Math.max(e, Math.min(t, n));
  }
  class Zh {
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
      this.panX = No(e, this.panXMin, this.panXMax), this.panY = No(t, this.panYMin, this.panYMax);
    }
    panBy(e, t) {
      this.panTo(this.panX + e, this.panY + t);
    }
    panToKeepWorldAtScreen(e, t) {
      const r = this.effectiveZoom();
      if (Math.abs(r) < Kr || Math.abs(this.tileWidth) < Kr || Math.abs(this.tileHeight) < Kr) return;
      const [i, o] = e, [c, d] = t, p = i - (c - this.screenWidth * this.screenAnchorX) / (r * this.tileWidth), f = o - (d - this.screenHeight * this.screenAnchorY) / (r * this.tileHeight);
      this.panTo(p, f);
    }
    zoomTo(e) {
      this.zoom = No(e, this.zoomMin, this.zoomMax);
    }
    zoomBy(e) {
      this.zoomTo(this.zoom * e);
    }
    screenToWorldTile(e) {
      const [t, r] = e, i = t - this.screenWidth * this.screenAnchorX, o = r - this.screenHeight * this.screenAnchorY, c = i / this.effectiveZoom(), d = o / this.effectiveZoom(), p = c / this.tileWidth + this.panX, f = d / this.tileHeight + this.panY;
      return [
        p,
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
      const [t, r] = e, i = t - this.panX, o = r - this.panY, c = this.effectiveZoom(), d = i * c * this.tileWidth + this.screenWidth * this.screenAnchorX, p = o * c * this.tileHeight + this.screenHeight * this.screenAnchorY;
      return [
        d,
        p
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
      ]), [d, p] = this.worldTileToScreen([
        e + r,
        t + i
      ]), f = Math.min(o, d), b = Math.min(c, p);
      return {
        x: f,
        y: b,
        w: Math.abs(d - o),
        h: Math.abs(p - c)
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
        const [d, p] = this.screenToWorldTile(c);
        t = Math.min(t, d), r = Math.min(r, p), i = Math.max(i, d), o = Math.max(o, p);
      }
      return {
        minX: t,
        minY: r,
        maxX: i,
        maxY: o
      };
    }
  }
  const Qh = [
    "ok",
    "space",
    "bounds",
    "points",
    "_constraints",
    "_meta"
  ];
  function ep(n) {
    return Qh.includes(n);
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
  class qa {
    constructor() {
      __publicField(this, "canvas");
      __publicField(this, "context");
      __publicField(this, "mapData", new Uint16Array(1));
      __publicField(this, "mopData", new Uint16Array(1));
      __publicField(this, "mapWidth", 120);
      __publicField(this, "mapHeight", 100);
      __publicField(this, "viewport", new Zh());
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
    async initialize(e, t, r, i, o, c, d, p, f) {
      this.canvas = e, this.context = t, this.mapData = r, this.mopData = i, this.mapWidth = o, this.mapHeight = c, this.atlasTileWidth = d, this.atlasTileHeight = p, this.tileLayers = f.map((b) => ap(b, d, p)), this.tileTextureURLs = this.tileLayers.map((b) => b.url), this.panXMax = this.mapWidth, this.panYMax = this.mapHeight, this.syncViewportMapSize();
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
  class lp extends qa {
    constructor() {
      super(...arguments);
      __publicField(this, "atlases", []);
    }
    async initialize(e, t, r, i, o, c, d, p, f) {
      await super.initialize(e, t, r, i, o, c, d, p, f), this.context = t, this.zoom = 1, this.atlases = await Promise.all(this.tileLayers.map((b) => b.url ? cp(b) : null));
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
    const r = (n == null ? void 0 : n.strideX) ?? (n == null ? void 0 : n.tileWidth) ?? 16, i = (n == null ? void 0 : n.strideY) ?? (n == null ? void 0 : n.tileHeight) ?? 16, o = (n == null ? void 0 : n.atlasWidth) ?? e - ((n == null ? void 0 : n.atlasX) ?? 0), c = (n == null ? void 0 : n.atlasHeight) ?? t - ((n == null ? void 0 : n.atlasY) ?? 0), d = Math.max(1, Math.floor(o / r)), p = Math.max(1, Math.floor(c / i)), f = d * p, b = (n == null ? void 0 : n.tileCount) ?? f, w = (n == null ? void 0 : n.tilesPerSet) ?? b, y = Math.max(1, Math.ceil(w / d)), x = Math.max(1, Math.floor(c / (y * i)));
    return {
      tilesPerRow: d,
      tilesPerSet: w,
      rowsPerSet: y,
      setsPerTexture: x,
      tileCount: b
    };
  }
  function fp(n) {
    return n.sampling === "pixel" || n.sampling === "nearest" ? 0 : 1;
  }
  class hp extends qa {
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
    async initialize(e, t, r, i, o, c, d, p, f) {
      await super.initialize(e, t, r, i, o, c, d, p, f), this.context = t, this.zoom = 1, this.tileProgramInfo = this.createShaderProgram(), this.tileBufferInfo = this.createBuffers(), this.mapTexture = this.createMapTexture(r, o, c), this.mopTexture = this.createMapTexture(i, o, c), await this.loadTextures(f);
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
          const c = new Promise((d, p) => {
            if (!this.context) {
              p(new Error("GL context is not initialized."));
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
                p(new Error("GL context is not initialized."));
                return;
              }
              this.tilesWidth = f.width, this.tilesHeight = f.height, this.tileSetInfos[r] = dp(this.tileLayers[r], f.width, f.height), this.context.bindTexture(this.context.TEXTURE_2D, i), this.context.texImage2D(this.context.TEXTURE_2D, 0, this.context.RGBA, this.context.RGBA, this.context.UNSIGNED_BYTE, f), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_WRAP_S, this.context.CLAMP_TO_EDGE), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_WRAP_T, this.context.CLAMP_TO_EDGE), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_MIN_FILTER, this.textureMinFilter(this.tileLayers[r])), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_MAG_FILTER, this.textureMagFilter(this.tileLayers[r])), ((_a4 = this.tileLayers[r]) == null ? void 0 : _a4.mipmaps) === "gpu" && this.context.generateMipmap(this.context.TEXTURE_2D), d();
            }, f.onerror = () => {
              p(new Error(`Failed to load texture ${r} at ${o}`));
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
          for (const [p, f] of Object.entries(d)) if (d === null) throw new Error(`Shader uniform location not found: ${c} ${p}`);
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
  ], Do = "", mp = `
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
      }), this.upload(Do, 1, 1, new Uint8Array([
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
      const d = new Float32Array(c.length * Ti), p = [];
      let f = 0;
      for (const y of c) {
        const x = y.sheetUrl ?? Do, k = this.sheet(x);
        if (typeof k == "string") continue;
        const m = x !== Do;
        let S = m ? y.srcX ?? 0 : 0, P = m ? y.srcY ?? 0 : 0, T = m ? y.srcW ?? k.width : 1, $ = m ? y.srcH ?? k.height : 1;
        y.flipX && ([S, T] = [
          S + T,
          -T
        ]), y.flipY && ([P, $] = [
          P + $,
          -$
        ]);
        const E = y.color ?? pp, R = f * Ti;
        d.set([
          y.x,
          y.y,
          y.w,
          y.h,
          S,
          P,
          T,
          $
        ], R), d.set(E, R + 8), d.set(y.color2 ?? E, R + 12), d.set([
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
        const B = p[p.length - 1];
        B && B.bindGroup === k.bindGroup ? B.count++ : p.push({
          bindGroup: k.bindGroup,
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
      for (const y of p) e.setBindGroup(0, y.bindGroup), e.draw(6, y.count, 0, y.first);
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
  const iu = 9, Uo = iu * 4, wp = `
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
              arrayStride: Uo * 4,
              stepMode: "instance",
              attributes: Array.from({
                length: iu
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
      const c = new Float32Array(o.length * Uo);
      o.forEach((p, f) => {
        const b = f * Uo;
        c.set([
          p.l,
          p.t,
          p.r,
          p.b,
          p.inner,
          p.code,
          p.outer,
          p.dash
        ], b), c.set(p.innerTL, b + 8), c.set(p.innerBR, b + 12), c.set(p.code1, b + 16), c.set(p.code2, b + 20), c.set(p.outerTL, b + 24), c.set(p.outerBR, b + 28), c.set([
          p.march ?? 0,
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
      cursorSteps: Oh,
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
    const r = n.atlasWidth ?? e - n.atlasX, i = n.atlasHeight ?? t - n.atlasY, o = Math.max(1, Math.floor(r / n.strideX)), c = Math.max(1, Math.floor(i / n.strideY)), d = o * c, p = n.tileCount ?? d, f = n.tilesPerSet ?? p, b = Math.max(1, Math.ceil(f / o)), w = Math.max(1, Math.floor(i / (b * n.strideY)));
    return {
      tilesPerRow: o,
      tilesPerSet: f,
      rowsPerSet: b,
      setsPerTexture: w,
      tileCount: p
    };
  }
  class pr extends qa {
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
    async initialize(e, t, r, i, o, c, d, p, f) {
      await super.initialize(e, t, r, i, o, c, d, p, f), this.zoom = 1;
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
      const c = this.overlays, d = this.canvas.width, p = this.canvas.height;
      (_a3 = this.overlayGpu) == null ? void 0 : _a3.encode(o, d, p, [
        {
          name: "sprites",
          quads: c.show.sprites ? c.sprites : []
        },
        ...c.extra
      ], 0);
      const f = performance.now() / 1e3;
      c.show.tileCursors && ((_b2 = this.frameGpu) == null ? void 0 : _b2.encode(o, d, p, f, this.tileCursorLayer(f))), (_c2 = this.overlayGpu) == null ? void 0 : _c2.encode(o, d, p, [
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
      return e.cursorScale !== "auto" ? Math.max(1, Math.round(e.cursorScale)) : Ch(this.devicePixelsPerTile(), e.cursorSteps);
    }
    animating() {
      return this.overlays.show.tileCursors && this.overlays.tileCursors.some((e) => !!e.march || !!e.throb);
    }
    tileCursorLayer(e) {
      const t = this.overlays, r = $l[t.palette] ?? $l.x11, i = this.cursorUnit(), o = t.cursorStyle, c = 0.5 - 0.5 * Math.cos(2 * Math.PI * e / this.throbPeriod);
      return t.tileCursors.map((d) => {
        const [p, f] = this.worldTileToDevice(d.tileX, d.tileY), [b, w] = this.worldTileToDevice(d.tileX + d.tilesW, d.tileY + d.tilesH), y = i + Math.round((d.throb ?? 0) * i * c), x = Ih(d, r, o.look ?? "bevel");
        return {
          l: us(p),
          t: us(f),
          r: us(b),
          b: us(w),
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
      return e.pointers.flatMap((r) => Lh(r, t));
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
      for (let p = 0; p < i; p += 1) c.set(d.subarray(p * r * 2, (p + 1) * r * 2), p * o);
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
  function su(n, e = {}) {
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
  let ou = G(kt([])), au = G(kt([]));
  function Ep(n) {
    N(au, n, true);
  }
  function Ap(n) {
    N(ou, n, true);
  }
  function Wi() {
    return [
      ...l(au),
      ...l(ou)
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
  const Qs = {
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
  function Cp(n, e = Qs) {
    if (e.rampMs <= 0) return 1;
    const t = Rp(n / e.rampMs, e.curve);
    return e.minFactor + (1 - e.minFactor) * t;
  }
  const Ip = {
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
  function Lp(n, e, t, r = Qs) {
    const i = Cp(e, r), o = r.fullSpeedScreenPxPerSec * i, [c, d] = Ip[n];
    return {
      screenDx: c * o * t,
      screenDy: d * o * t
    };
  }
  function Op(n, e, t = Qs) {
    let r = 0, i = 0;
    for (const o of Object.keys(n)) {
      const c = n[o];
      if (c == null) continue;
      const d = Lp(o, c, e, t);
      r += d.screenDx, i += d.screenDy;
    }
    return {
      screenDx: r,
      screenDy: i
    };
  }
  function Fp(n, e, t, r = 1, i = 1) {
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
  function fs(n, e) {
    return n >= e.edgePx ? 0 : e.ramp(Math.min(1, Math.max(0, (e.edgePx - n) / e.edgePx)));
  }
  function Dp(n, e, t, r, i = Np) {
    const o = (fs(t - n, i) - fs(n, i)) * i.maxVelocityPxPerSec, c = (fs(r - e, i) - fs(e, i)) * i.maxVelocityPxPerSec;
    return {
      vx: o,
      vy: c
    };
  }
  class lu {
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
  const ga = "cabinet-voice", Yl = [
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
  ], ql = [
    ...Yl.map((n) => new RegExp(`^${n} \\((Premium|Enhanced)\\)`)),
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
    ...Yl.map((n) => new RegExp(`^${n}\\b`)),
    /^Microsoft (Zira|Hazel|Susan)\b/
  ], Up = /^(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Deranged|Good News|Hysterical|Jester|Junior|Organ|Pipe Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Ralph|Fred|Grandma|Grandpa|Eddy|Flo|Reed|Rocko|Sandy|Shelley)\b/, jl = (n) => {
    const e = ql.findIndex((t) => t.test(n.name));
    return e < 0 ? ql.length + (Up.test(n.name) ? 1 : 0) : e;
  }, Xl = [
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
  ], va = "cabinet-voice-you", Nr = {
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
  }, ct = kt({
    name: "",
    you: "",
    voices: [],
    volume: Nr.volume.normal,
    rate: Nr.rate.normal,
    pitch: Nr.pitch.normal
  });
  let Gl = false;
  function Kl() {
    var _a3;
    const n = ((_a3 = globalThis.speechSynthesis) == null ? void 0 : _a3.getVoices()) ?? [];
    ct.voices = n.filter((e) => /^en\b/i.test(e.lang)).sort((e, t) => jl(e) - jl(t) || e.name.localeCompare(t.name));
  }
  function $r() {
    if (!(Gl || typeof window > "u" || !globalThis.speechSynthesis)) {
      Gl = true, ct.name = localStorage.getItem(ga) ?? "", ct.you = localStorage.getItem(va) ?? "";
      for (const [n, e] of Object.entries(Nr)) {
        const t = Number(localStorage.getItem(e.key) ?? NaN);
        ct[n] = Number.isFinite(t) ? Math.min(e.max, Math.max(e.min, t)) : e.normal;
      }
      Kl(), speechSynthesis.addEventListener("voiceschanged", Kl);
    }
  }
  function Jl(n, e) {
    const t = Nr[n];
    ct[n] = Math.min(t.max, Math.max(t.min, e)), ct[n] === t.normal ? localStorage.removeItem(t.key) : localStorage.setItem(t.key, String(ct[n]));
  }
  function Bp() {
    return $r(), {
      volume: ct.volume,
      rate: ct.rate,
      pitch: ct.pitch
    };
  }
  function $p(n) {
    ct.name = n, n ? localStorage.setItem(ga, n) : localStorage.removeItem(ga);
  }
  function ya() {
    return $r(), ct.voices.find((n) => n.name === ct.name) ?? ct.voices[0] ?? null;
  }
  const Wp = () => {
    var _a3;
    return ((_a3 = ct.voices[0]) == null ? void 0 : _a3.name) ?? "";
  }, zp = () => {
    var _a3;
    return ((_a3 = cu()) == null ? void 0 : _a3.name) ?? "";
  };
  function Hp(n) {
    ct.you = n, n ? localStorage.setItem(va, n) : localStorage.removeItem(va);
  }
  function cu() {
    var _a3;
    $r();
    const n = (_a3 = ya()) == null ? void 0 : _a3.name, e = ct.voices.filter((r) => r.name !== n), t = (r) => {
      const i = Xl.findIndex((o) => o.test(r.name));
      return i < 0 ? Xl.length : i;
    };
    return [
      ...e
    ].sort((r, i) => t(r) - t(i))[0] ?? ya();
  }
  function Vp() {
    return $r(), ct.voices.find((n) => n.name === ct.you) ?? cu();
  }
  function eo(n, e = ya()) {
    const t = new SpeechSynthesisUtterance(n);
    return e && (t.voice = e, t.lang = e.lang), Object.assign(t, Bp()), t;
  }
  const Yp = (n) => eo(n, Vp()), ja = [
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
  ], Xa = ja.flatMap((n) => n.tools), Yi = Object.fromEntries(Xa.map((n) => [
    n.id,
    n
  ])), qp = Object.fromEntries(Xa.filter((n) => n.shortcut && !n.disabled).map((n) => [
    n.shortcut.toLowerCase(),
    n.id
  ]));
  function Ga(n) {
    return "$" + n.cost.toLocaleString("en-US");
  }
  function uu(n) {
    return `${n.label} ${Ga(n)}`;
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
  const du = {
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
  }, Xp = {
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
  function Gp(n, e, t, r) {
    const i = Xp[n];
    if (!i) return false;
    const o = $s(e, t, n);
    for (let c = o.y; c < o.y + o.h; c++) for (let d = o.x; d < o.x + o.w; d++) {
      const p = r(d, c);
      if (p !== null && p >= i[0] && p <= i[1]) return true;
    }
    return false;
  }
  const Kp = (n) => du[n] ?? 1;
  function $s(n, e, t) {
    const r = du[t];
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
  function Zp(n, e, t, r, i = false) {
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
  const fu = "micropolis-sound";
  function Qp() {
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
      const e = JSON.parse(((_a3 = globalThis.localStorage) == null ? void 0 : _a3.getItem(fu)) ?? "{}");
      return typeof e.speakPies == "boolean" && e.speech === void 0 && (e.speech = e.speakPies), delete e.speakPies, {
        ...n,
        ...e
      };
    } catch {
      return n;
    }
  }
  const mt = kt(Qp()), $n = new lu((n) => `/sounds/${n}.mp3`), fi = new lu((n) => `/sounds/${n}.mp3`), em = {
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
  const Ka = (n) => `tools.${n}.label`;
  function rm(n) {
    return typeof n.action == "string" && n.action in Yi ? Ka(n.action) : n.submenu && n.label ? `pies.${n.label.toLowerCase()}.label` : null;
  }
  const Un = kt({
    last: ""
  });
  function im() {
    if (!mt.speech) {
      Un.last = "Speech is off";
      return;
    }
    if (mt.speechSource === "synth" && !globalThis.speechSynthesis) {
      Un.last = "This browser has no speech synthesizer";
      return;
    }
    Un.last = "Trying\u2026", rr = {
      token: "",
      at: 0,
      heard: false
    }, Ja(Ka("road"), "Road"), setTimeout(() => {
      Un.last === "Trying\u2026" && (Un.last = "Nothing started in two seconds: the synthesizer may be stuck. Reloading the page usually frees it.");
    }, 2e3);
  }
  let rr = {
    token: "",
    at: 0,
    heard: false
  };
  const sm = 2e3;
  let Ws = false;
  function Fi() {
    Ws || (Ws = true, Un.last = "This browser's synthesizer does not speak: using the recordings instead");
  }
  let Zl = false;
  function om() {
    const n = globalThis.speechSynthesis;
    if (Zl || !n) return;
    if (Zl = true, !n.getVoices().length && yu()) return Fi();
    const e = new SpeechSynthesisUtterance(".");
    e.volume = 0;
    let t = false;
    e.onstart = e.onend = () => {
      t = true;
    }, e.onerror = (r) => {
      t = true, r.error !== "interrupted" && r.error !== "canceled" && Fi();
    }, n.speak(e), setTimeout(() => {
      t || (n.cancel(), Fi());
    }, 2e3);
  }
  function Ja(n, e, t = 1) {
    if (!mt.speech || !e) return;
    fi.stopCut();
    const r = {
      token: n ?? e,
      at: performance.now(),
      heard: false
    };
    rr = r, !Ws && globalThis.speechSynthesis && yu() && speechSynthesis.getVoices().length === 0 && Fi();
    const o = (mt.speechSource === "custom" || Ws) && n ? nm(n) : null;
    if (!o) return wa(e, t, r);
    hu(), fi.play(o, {
      cut: true,
      volume: ct.volume * t
    }).then((c) => {
      rr === r && (c ? (r.heard = true, Un.last = `Recording said "${e}"`) : wa(e, t, r));
    });
  }
  function hu() {
    const n = globalThis.speechSynthesis;
    return !n || !(n.speaking || n.pending) ? false : (n.cancel(), true);
  }
  function wa(n, e, t) {
    const r = globalThis.speechSynthesis;
    if (!r) return;
    const i = (o = true) => {
      if (rr !== t) return;
      const c = eo(n);
      c.onend = () => {
      }, c.volume *= e, c.onstart = () => {
        t.heard = true, Un.last = `Synthesizer said "${n}"${c.voice ? ` (${c.voice.name})` : ""}`;
      }, c.onerror = (d) => {
        d.error !== "interrupted" && d.error !== "canceled" && (Un.last = `Synthesizer could not say "${n}": ${d.error}`);
      }, r.paused && r.resume(), r.speak(c), setTimeout(() => {
        rr !== t || t.heard || (r.cancel(), o ? setTimeout(() => i(false), 30) : Fi());
      }, 900);
    };
    hu() ? setTimeout(() => i(), 30) : i();
  }
  function pu() {
    var _a3;
    $n.enabled = mt.effects, $n.volume = mt.volume, fi.enabled = mt.speech;
    try {
      (_a3 = globalThis.localStorage) == null ? void 0 : _a3.setItem(fu, JSON.stringify(mt));
    } catch {
    }
  }
  function Ar(n) {
    var _a3;
    Object.assign(mt, n), pu(), (n.speech === false || n.speechSource) && ((_a3 = globalThis.speechSynthesis) == null ? void 0 : _a3.cancel(), fi.stopCut());
  }
  function am() {
    pu(), $r();
    const n = () => {
      $n.unlock(), fi.unlock(), om();
    };
    return addEventListener("pointerdown", n, {
      capture: true
    }), addEventListener("keydown", n, {
      capture: true
    }), j.registerSound((e, t) => {
      $n.play(t.replace("-", ""));
    }), () => {
      removeEventListener("pointerdown", n, {
        capture: true
      }), removeEventListener("keydown", n, {
        capture: true
      }), j.registerSound(null);
    };
  }
  function lm(n) {
    const e = em[n];
    e && $n.play(e[0], {
      speed: e[1] / 100
    });
  }
  function cm(n) {
    var _a3;
    const e = Ka(n);
    rr.token === e && rr.heard && performance.now() - rr.at < sm || Ja(e, ((_a3 = Yi[n]) == null ? void 0 : _a3.label) ?? n);
  }
  const Ql = 0.6, um = 1.8;
  function mu() {
    if (!mt.sorry) {
      $n.play("bop", {
        volume: 0.5,
        speed: 0.6
      });
      return;
    }
    const n = Ql * (um / Ql) ** Math.random();
    $n.play("Sorry", {
      speed: n
    });
  }
  function gu(n) {
    if (!n) return;
    if (!mt.speech) {
      $n.play("woosh", {
        volume: 0.4
      });
      return;
    }
    const e = n.label ?? "";
    Ja(rm(n), n.submenu && e ? `${e}?` : e, n.disabled ? mt.disabledVolume : 1);
  }
  let vu = false;
  function yu() {
    return vu || performance.now() > 3e3;
  }
  globalThis.speechSynthesis && ((_a2 = speechSynthesis.addEventListener) == null ? void 0 : _a2.call(speechSynthesis, "voiceschanged", () => {
    vu = true;
  }));
  function dm() {
    const n = {
      token: "thanks",
      at: performance.now(),
      heard: false
    };
    rr = n, fi.stopCut(), wa("Thank you!", 1, n);
  }
  function fm() {
    $n.play("bop", {
      volume: 0.8,
      speed: 0.7
    });
  }
  function wu() {
    $n.play("bop", {
      volume: 0.6
    });
  }
  function bu() {
    $n.play("oop", {
      volume: 0.8
    });
  }
  function hm(n, e, t = 1) {
    const [r, i] = n, [o, c] = e, d = o - r, p = c - i;
    if (d === 0 && p === 0) return [];
    const f = [];
    if (t <= 1) {
      let w = r, y = i;
      const x = Math.sign(d), k = Math.sign(p), m = Math.abs(d), S = Math.abs(p);
      let P = 0, T = 0;
      for (; P < m || T < S; ) T >= S || P < m && (P + 0.5) / m < (T + 0.5) / S ? (w += x, P++) : (y += k, T++), f.push([
        w,
        y
      ]);
      return f;
    }
    const b = Math.ceil(Math.max(Math.abs(d), Math.abs(p)) / t);
    for (let w = 1; w <= b; w++) {
      const y = w / b, x = [
        Math.round(r + d * y),
        Math.round(i + p * y)
      ], k = f[f.length - 1];
      (!k || k[0] !== x[0] || k[1] !== x[1]) && f.push(x);
    }
    return f;
  }
  const Za = "smoke-puff", pm = 1, mm = "airplane", gm = 3, vm = "x11-sprite-plane.png", ym = 48, wm = 48, bm = {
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
  ], Cm = {
    schema_version: km,
    id: xm,
    engineType: Tm,
    sheet: Em,
    frameWidth: Am,
    frameHeight: Pm,
    defaultMeasurements: Mm,
    frames: Rm
  }, Im = 1, Lm = "train", Om = 1, Fm = "x11-sprite-train.png", Nm = 32, Dm = 32, Um = {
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
    schema_version: Im,
    id: Lm,
    engineType: Om,
    sheet: Fm,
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
  ], Gm = {
    schema_version: Wm,
    id: zm,
    engineType: Hm,
    sheet: Vm,
    frameWidth: Ym,
    frameHeight: qm,
    defaultMeasurements: jm,
    frames: Xm
  }, Km = 1, Jm = "monster", Zm = 5, Qm = "x11-sprite-monster.png", eg = 48, tg = 48, ng = {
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
    engineType: Zm,
    sheet: Qm,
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
  }, Su = [
    _m,
    Cm,
    $m,
    Gm,
    ig,
    hg,
    _g
  ];
  function Cg(n) {
    const e = n.sheet ? Rg[n.sheet] ?? n.sheet : "";
    return {
      ...n,
      sheetUrl: e
    };
  }
  const Ig = Su.map(Cg), Lg = Object.fromEntries(Su.filter((n) => n.engineType != null).map((n) => [
    n.engineType,
    n.id
  ]));
  function _u(n, e) {
    return n !== "classic" ? null : Ig.find((t) => t.id === e) ?? null;
  }
  function Og(n, e) {
    const t = Lg[e];
    return t ? _u(n, t) : null;
  }
  function Fg() {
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
  function Bo(n, e) {
    const t = Ug(n, e);
    return {
      ...n.defaultMeasurements,
      ...t == null ? void 0 : t.measurements
    };
  }
  function to(n, e) {
    return e === Za ? Fg() : _u(n, e);
  }
  function Bg(n, e) {
    var _a3, _b2;
    const t = to(e.packId, e.manifestId);
    if (!t) return null;
    const r = Ng(n), i = Dg(n), o = e.xHot ?? ((_a3 = Bo(t, e.frame).hotspot) == null ? void 0 : _a3.x) ?? 0, c = e.yHot ?? ((_b2 = Bo(t, e.frame).hotspot) == null ? void 0 : _b2.y) ?? 0, d = e.scale ?? 1, p = t.frameWidth * r * d, f = t.frameHeight * i * d, [b, w] = n.worldPixelToScreen([
      e.worldX,
      e.worldY
    ]), y = {
      x: b - o * r * d,
      y: w - c * i * d,
      w: p,
      h: f
    }, x = Bo(t, e.frame), k = Object.entries(x).map(([m, S]) => ({
      id: m,
      x: y.x + S.x * r * d,
      y: y.y + S.y * i * d
    }));
    return {
      bounds: y,
      attachments: k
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
      const o = to(i.packId, i.manifestId);
      if (!o) continue;
      const c = o.frames.find((P) => P.index === i.frame) ?? o.frames[0], d = {
        ...o.defaultMeasurements,
        ...c == null ? void 0 : c.measurements
      }, p = i.xHot ?? ((_a3 = d.hotspot) == null ? void 0 : _a3.x) ?? 0, f = i.yHot ?? ((_b2 = d.hotspot) == null ? void 0 : _b2.y) ?? 0, b = t * (i.scale ?? 1), [w, y] = e.worldPixelToDevice(i.worldX, i.worldY), x = w - p * b, k = y - f * b, m = o.frameWidth * b, S = o.frameHeight * b;
      if (i.manifestId === Za) {
        r.push({
          x: Math.round(x + m / 4),
          y: Math.round(k + S / 4),
          w: Math.round(m / 2),
          h: Math.round(S / 2),
          color: $g(i.tint, i.opacity ?? 0.7)
        });
        continue;
      }
      !o.sheetUrl || !c || r.push({
        sheetUrl: o.sheetUrl,
        x: Math.round(x),
        y: Math.round(k),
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
  function $o(n, e) {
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
      const c = await r.run(o), d = this.normalizeResult(c), p = d.undo ?? ((_a3 = r.undo) == null ? void 0 : _a3.call(r, o));
      p && this.undoStack.push(p);
      const f = {
        command: r,
        context: o,
        result: d
      };
      return this.emit(f), d;
    }
    async dispatchShortcut(e, t = {}) {
      const r = this.shortcuts.get(ba(e));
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
        id: Xg(e),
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
      for (const r of t) this.shortcuts.set(ba(r), e.id);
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
  function ba(n) {
    return n === " " ? "space" : n === "+" ? "plus" : n.split("+").map((e) => e.trim()).filter(Boolean).map((e) => {
      const t = e.toLowerCase();
      return t === "cmd" || t === "command" ? "meta" : t === "ctrl" ? "control" : t === "esc" ? "escape" : t === "space" ? "space" : t === "plus" ? "plus" : e.length === 1 ? e : t;
    }).sort((e, t) => tc(e) - tc(t) || e.localeCompare(t)).join("+");
  }
  function jg(n) {
    return {
      ...n,
      labelKey: n.labelKey ?? $o(n.id, "label"),
      descriptionKey: n.descriptionKey ?? (n.description ? $o(n.id, "description") : void 0),
      groupKey: n.groupKey ?? (n.group ? $o(n.id, "group") : void 0)
    };
  }
  function ec(n) {
    const e = [];
    return n.altKey && e.push("alt"), n.ctrlKey && e.push("control"), n.metaKey && e.push("meta"), n.shiftKey && e.push("shift"), n.key === " " ? e.push("space") : n.key === "+" ? e.push("plus") : e.push(n.key.length === 1 ? n.key : n.key.toLowerCase()), ba(e.join("+"));
  }
  function tc(n) {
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
  function Xg(n) {
    const e = Math.random().toString(36).slice(2, 8);
    return `${n}:${Date.now().toString(36)}:${e}`;
  }
  function Gg(n, e, t = {}) {
    return {
      stream: n,
      timebase: e,
      devices: t,
      events: []
    };
  }
  const Kg = /* @__PURE__ */ new Map();
  function no(n) {
    return Kg.set(n.name, n), n;
  }
  no({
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
  no({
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
  no({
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
  const ku = "command";
  no({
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
      r.source === "replay" || (i == null ? void 0 : i.handled) === false || e(ku, "do", t.id, JSON.stringify(r.args ?? {}), String(r.source ?? ""), String(r.actor ?? ""));
    });
  }
  class Zg {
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
      const t = Gg(e, this.timebase, {
        [ku]: {
          dialect: "command"
        }
      });
      return t.events = [
        ...this.events
      ], t;
    }
  }
  const Mt = new qg();
  let xu = () => 0;
  function Qg(n) {
    xu = n;
  }
  const ev = new Zg(() => xu(), 1).attach(Mt), zs = [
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
  ], Tu = Object.fromEntries(zs.map((n) => [
    n.id,
    n
  ])), Eu = 1023, tv = 816, nv = 0, rv = 2, iv = 20, sv = 48, nc = 4096, rc = 8192, ov = 42;
  function av(n, e, t) {
    const r = Math.floor(e.length / t), i = (w) => w === nv || (w & (nc | rc)) === (nc | rc), o = (w, y) => {
      if (w < 0 || y < 0 || w >= r || y >= t) return false;
      const x = e[w * t + y] & Eu;
      return x >= rv && x <= iv;
    }, c = [], d = [];
    for (let w = 0; w < r; w++) for (let y = 0; y < t; y++) i(e[w * t + y]) && (d.push([
      w,
      y
    ]), (o(w - 1, y) || o(w + 1, y) || o(w, y - 1) || o(w, y + 1)) && c.push([
      w,
      y
    ]));
    const p = c.length ? c : d;
    if (!p.length) return {
      ok: false,
      why: "There is nowhere here that can flood"
    };
    const [f, b] = p[Math.floor(Math.random() * p.length)];
    return n.setTile(f, b, sv), n.floodCount = 30, n.sendMessage(ov, f, b, true, true), {
      ok: true
    };
  }
  const lv = 5, cv = 6, ic = (n, e) => {
    try {
      return (n.getActiveSprites() ?? []).some((t) => t.type === e && t.frame !== 0);
    } catch {
      return false;
    }
  }, sc = (n) => {
    if (!n) return 0;
    let e = 0;
    for (let t = 0; t < n.length; t++) e = e * 31 + n[t] | 0;
    return e;
  };
  function oc(n, e, t, r) {
    if (!n) return t(), {
      ok: true
    };
    const i = sc(n);
    for (let o = 0; o < e; o++) if (t(), sc(n) !== i) return {
      ok: true
    };
    return {
      ok: false,
      why: r
    };
  }
  const hs = {
    ok: true
  }, Au = [
    {
      id: "monster",
      label: "Monster",
      make: (n) => ic(n, lv) ? {
        ok: false,
        busy: true,
        why: "The monster is still about"
      } : (n.makeMonster(), hs)
    },
    {
      id: "fire",
      label: "Fire",
      make: (n, e) => oc(e, 40, () => n.makeFire(), "Nothing here will burn")
    },
    {
      id: "flood",
      label: "Flood",
      make: (n, e, t) => {
        const r = oc(e, 20, () => n.makeFlood(), "");
        return r.ok || !e ? r : av(n, e, t);
      }
    },
    {
      id: "meltdown",
      label: "Meltdown",
      make: (n, e) => e && !e.some((t) => (t & Eu) === tv) ? {
        ok: false,
        why: "There is no nuclear power plant to melt down"
      } : (n.makeMeltdown(), hs)
    },
    {
      id: "tornado",
      label: "Tornado",
      make: (n) => ic(n, cv) ? {
        ok: false,
        busy: true,
        why: "The tornado is still about"
      } : (n.makeTornado(), hs)
    },
    {
      id: "earthquake",
      label: "Earthquake",
      make: (n) => (n.makeEarthquake(), hs)
    }
  ], Sa = [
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
    const p = n.atlasTileWidth * 4 * n.zoom / c;
    n.viewport.setScreenSize(i, o), n.viewport.configure({
      tileWidth: 1,
      tileHeight: 1,
      screenZoomFactor: p / d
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
  let Wo = false;
  function dv() {
    if (!Wo) {
      if (Mt.get("sim.toggle-pause")) {
        Wo = true;
        return;
      }
      Mt.registerAll(fv()), Wo = true;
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
            oneOf: Xa.filter((n) => !n.disabled).map((n) => n.id)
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
          const e = n.simulator.micropolis, t = n.simulator.micropolisengine, r = n.args, i = e.getTile(r.x, r.y) & 1023, o = t.WORLD_W, c = t.WORLD_H, d = Gp(r.tool, r.x, r.y, (w, y) => w < 0 || y < 0 || w >= o || y >= c ? null : e.getTile(w, y) & 1023), p = e.doTool(jp(t, r.tool), r.x, r.y);
          n.simulator.render();
          const f = Zp(t, p, r.tool, i, d);
          return {
            handled: p.value === t.ToolResult.TOOLRESULT_OK.value,
            ...f ? {
              message: f
            } : {},
            data: {
              result: p.value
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
        enabled: zo,
        preview: ({ simulator: n }) => ({
          label: (n == null ? void 0 : n.paused) ? "Resume simulation" : "Pause simulation"
        }),
        run: ({ simulator: n }) => {
          n && n.setPaused(!n.paused);
        }
      },
      ...Cr.map((n) => ({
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
        enabled: zo,
        run: ({ simulator: e }) => {
          e && (e.setSpeed(n), e.setPaused(false));
        }
      })),
      ...Au.map((n) => ({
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
            oneOf: zs.map((n) => n.id)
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
          const e = (_a3 = n.simulator) == null ? void 0 : _a3.micropolis, t = n.args, r = Tu[t.option];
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
            oneOf: Sa.map((n) => n.label.toLowerCase())
          }
        ],
        policy: {
          risk: "reversible",
          allowLLM: true
        },
        enabled: Pr,
        run: (n) => {
          var _a3;
          const e = (_a3 = n.simulator) == null ? void 0 : _a3.micropolis, t = n.args, r = Sa.find((i) => i.label.toLowerCase() === t.level);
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
        enabled: Nn,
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
        enabled: Nn,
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
        enabled: zo,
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
        enabled: Nn,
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
        enabled: Nn,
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
        enabled: Nn,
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
        enabled: Nn,
        run: (n) => ps(n, -1, 0)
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
        enabled: Nn,
        run: (n) => ps(n, 1, 0)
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
        enabled: Nn,
        run: (n) => ps(n, 0, -1)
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
        enabled: Nn,
        run: (n) => ps(n, 0, 1)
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
        enabled: Nn,
        run: (n) => lc(n, ac(n, 1.025))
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
        enabled: Nn,
        run: (n) => lc(n, ac(n, 0.975))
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
  function zo(n) {
    return !!n.simulator;
  }
  function Pr(n) {
    var _a3;
    return !!((_a3 = n.simulator) == null ? void 0 : _a3.micropolis);
  }
  function Nn(n) {
    return !!n.simulator && !!n.tileRenderer;
  }
  function ps(n, e, t) {
    var _a3;
    const { simulator: r, tileRenderer: i } = n;
    if (!r || !i) return;
    mr(i, false);
    const o = ei(i);
    if (o <= 0) return;
    const c = 48 * Number(((_a3 = n.args) == null ? void 0 : _a3.scale) ?? 1);
    i.panBy(e * c / o, t * c / o), r.render();
  }
  function ac(n, e) {
    var _a3;
    const t = Number((_a3 = n.args) == null ? void 0 : _a3.factor);
    return Number.isFinite(t) && t > 0.5 && t < 2 ? t : e;
  }
  function lc(n, e) {
    const { simulator: t, tileRenderer: r } = n;
    !t || !r || (r.zoomBy(e), t.render());
  }
  let ms = G("road"), Jr = G(null), Ho = G(null), Vo = G(0), Ei = G(0);
  const St = {
    get activeToolId() {
      return l(ms);
    },
    get toolRevision() {
      return l(Vo);
    },
    setActiveTool(n) {
      var _a3;
      ((_a3 = Yi[n]) == null ? void 0 : _a3.disabled) || l(ms) !== n && (l(ms) === "query" && j.clearZoneStatus(), N(ms, n, true), N(Ho, null), N(Vo, l(Vo) + 1), cm(n));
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
      return l(Ho);
    },
    setLastToolFeedback(n) {
      N(Ho, n, true);
    }
  }, Pu = "" + new URL("../assets/all.BfktESpU.png", import.meta.url).href, Hs = 3, hv = 9, Mu = (n) => Math.max(0.4, Math.min(1.5, n / 600));
  function Ru(n, e, t = 0) {
    if (n < 0 || n >= Hs) return null;
    const r = hv * e * Math.sin(Math.PI * n / Hs), i = 1 + 0.25 * Math.sin(t * 2.399), o = t * 1.618, c = 0.6 * Math.sin(2 * Math.PI * 13 * i * n + o) + 0.4 * Math.sin(2 * Math.PI * 21 * n + 1.3 + 2 * o), d = 0.6 * Math.sin(2 * Math.PI * 11 * i * n + 0.7 + 3 * o) + 0.4 * Math.sin(2 * Math.PI * 17 * n + 2.1 + o);
    return [
      r * c,
      r * d
    ];
  }
  function Qa(n, e, t = performance.now(), r = 0) {
    const i = Mu(e);
    let o = 0;
    const c = () => {
      const d = Ru((performance.now() - t) / 1e3, i, r);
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
    ].map((i, o) => Qa(i, e, t, o + 1));
    return () => r.forEach((i) => i());
  }
  var mv = ee('<canvas class="tileview-canvas svelte-1ogsnyu" tabindex="0"></canvas>');
  function gv(n, e) {
    ut(e, true);
    const t = {
      ...Qs
    }, r = [
      Pu
    ], i = 16, o = 16;
    let c = null, d = null, p = null, f = null, b = false, w = false, y = G(false), x = G(null), k = null, m = false, S = false, P = G(false), T = true, $ = 0, E = null, R = false, B = null;
    function Z(I, oe) {
      if (!R || !B) return [
        I,
        oe
      ];
      const Ce = I - B[0], qe = oe - B[1];
      return Math.abs(Ce) >= Math.abs(qe) ? [
        I,
        B[1]
      ] : [
        B[0],
        oe
      ];
    }
    function F(I) {
      if (!R || !ie) return I;
      const oe = I[0] - ie[0], Ce = I[1] - ie[1];
      return Math.abs(oe) >= Math.abs(Ce) ? [
        I[0],
        ie[1]
      ] : [
        ie[0],
        I[1]
      ];
    }
    let H = G(false), J = [
      0,
      0
    ], pe = [
      0,
      0
    ], ie = [
      0,
      0
    ], le = false, Te = false, me = false, Me = false, we = false, be = false, _e = 0.05, Le = null, ce = 1e3 / 60, V = [], z = null, se = 0;
    const W = {};
    let Q = 4, ve = 100, te = null, Be = null, Fe = "";
    function Ge(I) {
      if (!c) return [
        0,
        0
      ];
      const oe = c.getBoundingClientRect();
      return [
        I.clientX - oe.left,
        I.clientY - oe.top
      ];
    }
    function ze(I) {
      !f || !l(y) || !k || (mr(f, false), J = Ge(I), R = I.ctrlKey, I.shiftKey !== l(H) && N(H, I.shiftKey, true), uv(f, k, F(J)), Qt(), rt(), ke());
    }
    let He = 0, Y = 0;
    function ne() {
      if (!c) return {
        vx: 0,
        vy: 0
      };
      const I = c.getBoundingClientRect();
      return Dp(J[0], J[1], I.width, I.height);
    }
    function ke() {
      if (He || !(m || l(y)) || !f) return;
      const I = ne();
      !I.vx && !I.vy || (Y = performance.now(), He = requestAnimationFrame(Ye));
    }
    function Ye(I) {
      if (He = 0, !(m || l(y)) || !f) return;
      const oe = ne();
      if (R && l(y) && ie && (Math.abs(J[0] - ie[0]) >= Math.abs(J[1] - ie[1]) ? oe.vy = 0 : oe.vx = 0), !oe.vx && !oe.vy) return;
      const Ce = Math.min(0.05, Math.max(0, (I - Y) / 1e3));
      Y = I, mr(f, false);
      const qe = ei(f);
      if (qe > 0) {
        const st = l(y) ? -1 : 1;
        f.panBy(st * oe.vx * Ce / qe, st * oe.vy * Ce / qe), l(y) ? k = f.viewport.screenToWorldTile(J) : (pe = f.viewport.screenToWorldTile(J), St.setHoverTile(pe), Oe(pe[0], pe[1])), Qt(), rt();
      }
      He = requestAnimationFrame(Ye);
    }
    function Xe(I) {
      l(y) && (I && l(x) !== null && I.button !== l(x) || (N(y, false), N(x, null), k = null, window.removeEventListener("mousemove", ze), window.removeEventListener("mouseup", Xe), rt()));
    }
    function ge() {
      window.addEventListener("mousemove", ze), window.addEventListener("mouseup", Xe);
    }
    function Je() {
      return {
        source: "keyboard",
        simulator: te,
        tileRenderer: f,
        tileLayersLength: r.length,
        heatFlowRangeLow: Q,
        heatFlowRangeHigh: ve,
        args: {}
      };
    }
    function Tt() {
      return le || Te || me || Me;
    }
    function Gt(I) {
      const oe = {};
      return le && W.left != null && (oe.left = I - W.left), Te && W.right != null && (oe.right = I - W.right), me && W.up != null && (oe.up = I - W.up), Me && W.down != null && (oe.down = I - W.down), oe;
    }
    function rn(I, oe = performance.now()) {
      if (!f || !te || I <= 0) return false;
      const Ce = Gt(oe);
      if (Object.keys(Ce).length === 0) return false;
      mr(f, false);
      const qe = ei(f);
      if (qe <= 0) return false;
      const { screenDx: st, screenDy: Pe } = Op(Ce, I, t);
      return st === 0 && Pe === 0 ? false : (f.panBy(st / qe, Pe / qe), Qt(), rt(), true);
    }
    function ln(I) {
      if (!Tt() || !f || !te) {
        z = null, se = 0;
        return;
      }
      z = requestAnimationFrame(ln);
      const oe = se;
      se = I, !(oe <= 0) && rn(Math.min((I - oe) / 1e3, 0.05), I);
    }
    function cn() {
      typeof window > "u" || z === null && (se = 0, z = requestAnimationFrame(ln));
    }
    function Xn() {
      z !== null && typeof window < "u" && (cancelAnimationFrame(z), z = null), se = 0;
    }
    function _n(I) {
      Cn();
      const oe = performance.now();
      W[I] = oe, rn(1 / 60, oe), cn();
    }
    function Kt(I) {
      delete W[I], Tt() || Xn();
    }
    function Jt(I) {
      V.indexOf(I) < 0 && V.push(I), Le === null && (Le = setInterval(Gn, ce));
    }
    function Zt(I) {
      I === null ? V = [] : V.indexOf(I) >= 0 && V.splice(V.indexOf(I), 1), V.length === 0 && Le !== null && (clearInterval(Le), Le = null);
    }
    function Gn() {
      if (!f || !te) return;
      const I = Je();
      we && Mt.dispatch("view.zoom-in", I), be && Mt.dispatch("view.zoom-out", I);
    }
    function Qt() {
      const I = f == null ? void 0 : f.viewport;
      if (!I) return;
      const oe = `${I.panX},${I.panY},${I.zoom},${I.screenWidth},${I.screenHeight},${I.screenZoomFactor}`;
      if (oe === Fe) return;
      Fe = oe;
      const Ce = f ? ei(f) : 0;
      Ce > 0 && j.setMapView(I.panX, I.panY, I.screenWidth / Ce, I.screenHeight / Ce), j.bumpMapCameraRevision();
    }
    dv(), yt(() => {
      j.mapRevision, w && f && rt();
    });
    async function en(I) {
      console.log("TileView.svelte: initialize:", "micropolisSimulator:", I), te = I;
      const oe = I;
      if (Qg(() => oe.ticks), !te || !c) return;
      if (b && f) {
        console.log("TileView.svelte: initialize skipped (already initialized)"), X();
        return;
      }
      if (c == null) {
        console.log("TileView.svelte: initialize: canvasGL is null!");
        return;
      }
      const Ce = new URLSearchParams(location.search).get("renderer"), qe = Ce ? [
        Ce,
        "canvas"
      ] : [
        "webgpu",
        "canvas"
      ], st = new URLSearchParams(location.search), Pe = (Ae, $e) => {
        if (!st.has(Ae)) return $e;
        const wt = st.get(Ae);
        return wt !== "0" && wt !== "off" && wt !== "false";
      }, tn = Pe("pointer", true), je = Pe("ghost", false);
      T = Pe("ants", true);
      const Ct = su(c, {
        prefer: qe
      });
      if (Ct == null) {
        console.log("TileView.svelte: initialize: no supported renderer backend!");
        return;
      }
      p = Ct.backend, d = Ct.webglContext, console.log(`TileView.svelte: using ${p} tile renderer`);
      const tt = te.micropolisengine;
      if (!tt) return;
      const qt = Ct.renderer;
      if (await qt.initialize(c, Ct.context, te.mapData, te.mopData, tt.WORLD_W, tt.WORLD_H, i, o, r), f = qt, qt.zoomMin = 1 / 64, N(P, tn && qt instanceof pr, true), Mt.setDefaultContext({
        simulator: te,
        tileRenderer: qt
      }), qt instanceof pr && (qt.onNeedsRender = () => rt(), je)) {
        const Ae = Math.floor(tt.WORLD_W / 2), $e = Math.floor(tt.WORLD_H / 2);
        Vn = [
          {
            tileX: Ae + 3,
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
      if (w = true, f.panTo(tt.WORLD_W * 0.5, tt.WORLD_H * 0.5), f.zoomTo(1), f.tileLayer = 0, te.setTileSet(jh()), j.registerEarthquake((Ae) => kn(Ae)), j.registerMapPan((Ae, $e, wt) => {
        wt ? yn(Ae, $e) : (Cn(), f == null ? void 0 : f.panTo(Ae, $e), rt());
      }), typeof window < "u" && c.addEventListener("wheel", It, {
        passive: false
      }), b = true, X(), g(), typeof document < "u") {
        const Ae = () => {
          const $e = document.hidden;
          te && te.setPaused($e), $e || requestAnimationFrame(() => {
            X(), rt();
          });
        };
        document.addEventListener("visibilitychange", Ae);
      }
      const Ne = c == null ? void 0 : c.parentElement;
      Ne && typeof ResizeObserver < "u" ? (Be = new ResizeObserver((Ae) => {
        requestAnimationFrame(X);
      }), Be.observe(Ne), console.log("TileView.svelte: ResizeObserver attached to parent."), requestAnimationFrame(X)) : (console.warn("TileView.svelte: ResizeObserver not supported or parentElement not found. Falling back to window resize."), typeof window < "u" && window.addEventListener("resize", xr), requestAnimationFrame(X));
    }
    function rt() {
      if (!(!w || !f || !te) && te.syncMapViews()) {
        f.mapData = te.mapData, f.mopData = te.mopData, f instanceof pr && zr(f);
        try {
          const I = Hn();
          I && (f.panX += I[0], f.panY += I[1]), f.render(), I && (f.panX -= I[0], f.panY -= I[1]), Qt(), f instanceof pr && f.animating() && !$ && ($ = requestAnimationFrame(() => {
            $ = 0, rt();
          }));
        } catch (I) {
          console.warn("TileView.svelte: render failed:", I);
        }
      }
    }
    let Vt = 0, or = 0, Rn = 0;
    function kn(I = 600) {
      Vt = performance.now(), or = Mu(I), Rn || (Rn = requestAnimationFrame(Qe));
    }
    function Qe() {
      Rn = 0, rt(), performance.now() - Vt < Hs * 1e3 && (Rn = requestAnimationFrame(Qe));
    }
    let vn = 0;
    function Cn() {
      vn && cancelAnimationFrame(vn), vn = 0;
    }
    function yn(I, oe) {
      if (!f) return;
      Cn();
      const Ce = f.panX, qe = f.panY, st = ei(f) || 1, Pe = Math.hypot(I - Ce, oe - qe) * st / Math.max(1, Math.min(f.viewport.screenWidth, f.viewport.screenHeight)), tn = Math.max(350, Math.min(1400, 350 + 450 * Math.sqrt(Pe))), je = performance.now(), Ct = () => {
        if (!f) return;
        const tt = Math.min(1, (performance.now() - je) / tn), qt = tt < 0.5 ? 4 * tt * tt * tt : 1 - (-2 * tt + 2) ** 3 / 2;
        f.panTo(Ce + (I - Ce) * qt, qe + (oe - qe) * qt), rt(), vn = tt < 1 ? requestAnimationFrame(Ct) : 0;
      };
      vn = requestAnimationFrame(Ct);
    }
    function Hn() {
      if (!Vt || !f) return null;
      const I = (performance.now() - Vt) / 1e3;
      if (I >= Hs) return Vt = 0, null;
      const oe = ei(f), Ce = Ru(I, or);
      return oe <= 0 || !Ce ? null : [
        Ce[0] / oe,
        Ce[1] / oe
      ];
    }
    let Vn = [], ar = [];
    function _r(I, oe = []) {
      Vn = I, ar = oe, rt();
    }
    function Wr() {
      return l(P);
    }
    let wn = false;
    function lr(I) {
      wn = I, rt();
    }
    function Ue() {
      return f instanceof pr;
    }
    function zr(I) {
      var _a3;
      const oe = I.overlays;
      oe.sprites = Wg(Wi(), {
        worldPixelToDevice: (je, Ct) => I.worldPixelToDevice(je, Ct),
        devicePixelsPerTile: () => I.devicePixelsPerTile(),
        tileWidth: i
      });
      const Ce = Vn.map((je) => ({
        march: 8,
        ...je
      })), qe = St.hoverTile, st = St.activeToolId;
      if (qe && !l(y)) {
        const je = $s(qe[0], qe[1], st), tt = (((_a3 = Yi[st]) == null ? void 0 : _a3.cost) ?? 0) > j.totalFunds ? Fh : {};
        oe.tileCursors = [
          ...Ce,
          {
            tileX: je.x,
            tileY: je.y,
            tilesW: je.w,
            tilesH: je.h,
            tool: st,
            pressed: S,
            ...S ? {
              throb: 1
            } : {},
            ...T ? {
              march: 8
            } : {},
            ...tt
          }
        ];
      } else oe.tileCursors = Ce;
      const Pe = I.backingStoreScale(), tn = ar.map((je) => ({
        ...je,
        x: je.x * Pe,
        y: je.y * Pe
      }));
      oe.pointers = l(P) && qe && !wn ? [
        ...tn,
        {
          x: J[0] * Pe,
          y: J[1] * Pe,
          shape: l(y) ? "hand" : "arrow"
        }
      ] : tn;
    }
    yt(() => {
      Wi(), Fr(() => {
        f instanceof pr && rt();
      });
    });
    function Hr() {
      return f ? {
        panX: f.panX,
        panY: f.panY,
        zoom: f.zoom
      } : null;
    }
    function kr(I) {
      f && (f.zoomTo(I.zoom), f.panTo(I.panX, I.panY), rt());
    }
    function U() {
      return f && mr(f, false), (f == null ? void 0 : f.viewport) ?? null;
    }
    function X() {
      if (!c || !f) return;
      const I = c.getBoundingClientRect(), oe = I.width, Ce = I.height, qe = window.devicePixelRatio || 1, st = Math.round(oe * qe), Pe = Math.round(Ce * qe);
      if (c.width !== st || c.height !== Pe || st < 100 || Pe < 100) {
        const tn = Math.max(st, 100), je = Math.max(Pe, 100);
        if (c.width = tn, c.height = je, console.log(`TileView.svelte: Resized canvas drawing buffer to ${c.width}x${c.height}`), d && d.viewport(0, 0, c.width, c.height), p === "canvas") {
          const tt = c.getContext("2d");
          tt && (f.context = tt);
        }
        const Ct = oe > 0 ? c.width / oe : qe;
        f.setScreenSize(oe, Ce, Ct, true), rt();
      } else {
        const tn = oe > 0 ? c.width / oe : qe;
        f.setScreenSize(oe, Ce, tn, true), rt();
      }
    }
    function Ee(I) {
      J = Ge(I), R = I.ctrlKey, I.shiftKey !== l(H) && N(H, I.shiftKey, true), f != null && (mr(f, false), pe = f.viewport.screenToWorldTile(J), St.setHoverTile(pe));
    }
    function Oe(I, oe) {
      if (!(te == null ? void 0 : te.micropolis)) return;
      E || (B = [
        Math.floor(I),
        Math.floor(oe)
      ]);
      const [Ce, qe] = Z(Math.floor(I), Math.floor(oe));
      if ((E == null ? void 0 : E[0]) === Ce && E[1] === qe) return;
      const st = St.activeToolId, Pe = E ? hm(E, [
        Ce,
        qe
      ], Kp(st)) : [
        [
          Ce,
          qe
        ]
      ];
      if (E = [
        Ce,
        qe
      ], !Pe.length) return;
      const tn = te;
      (async () => {
        let je = false, Ct = null;
        for (const [tt, qt] of Pe) {
          const Ne = await Mt.dispatch("tool.apply", {
            source: "pointer",
            simulator: tn,
            tileRenderer: f,
            args: {
              tool: st,
              x: tt,
              y: qt
            }
          });
          Ne.message ? Ct = Ne.message : Ne.handled !== false && (je = true);
        }
        St.setLastToolFeedback(je ? null : Ct), je ? lm(st) : Ct && mu(), j.poke.bumpMap();
      })();
    }
    function Ve(I) {
      return I === 1 || I === 2 && !e.onpie;
    }
    function Re(I) {
      return l(H) || Ve(I.button) || I.button === 0 && I.shiftKey;
    }
    function it(I) {
      if (f) {
        if (Cn(), Ee(I), I.button === 2 && e.onpie && !I.shiftKey) {
          I.preventDefault(), e.onpie(I.clientX, I.clientY);
          return;
        }
        if (Re(I)) {
          I.preventDefault(), mr(f, false), N(y, true), N(x, I.button, true), ie = J, f.panX, f.panY, k = f.viewport.screenToWorldTile(J), ge();
          return;
        }
        I.button === 0 && (E = null, m = true, S = true, Oe(pe[0], pe[1]), rt());
      }
    }
    function et(I) {
      f && (Ee(I), !l(y) && (m && I.buttons & 1 && (Oe(pe[0], pe[1]), ke()), f instanceof pr && rt()));
    }
    function Et(I) {
      l(y) && Xe(I), I.button === 0 && (m = false, S = false, E = null, rt());
    }
    function Yt(I) {
      if (!te || !te.micropolis || !f || !te) return;
      const oe = I.key;
      if (oe === "Shift" && N(H, true), oe === "Control" && (R = true), oe.length === 1 && !I.ctrlKey && !I.metaKey && !I.altKey) {
        const Ce = qp[oe.toLowerCase()];
        if (Ce) {
          St.setActiveTool(Ce);
          return;
        }
      }
      switch (oe) {
        case " ":
          I.preventDefault(), Mt.dispatchShortcut(ec(I), sn(I));
          break;
        case "ArrowLeft":
          le || (le = true, _n("left"));
          break;
        case "ArrowRight":
          Te || (Te = true, _n("right"));
          break;
        case "ArrowUp":
          me || (me = true, _n("up"));
          break;
        case "ArrowDown":
          Me || (Me = true, _n("down"));
          break;
        case ",":
          we || (we = true, Mt.dispatch("view.zoom-in", Je()), Jt(oe));
          break;
        case ".":
          be || (be = true, Mt.dispatch("view.zoom-out", Je()), Jt(oe));
          break;
        case "+":
          I.preventDefault(), Mt.dispatch("tile-layer.next", sn(I));
          break;
        case "_":
          I.preventDefault(), Mt.dispatch("tile-layer.previous", sn(I));
          break;
        default:
          Mt.dispatchShortcut(ec(I), sn(I));
          break;
      }
    }
    function sn(I, oe = {}) {
      return {
        source: "keyboard",
        event: I,
        target: I.target,
        simulator: te,
        tileRenderer: f,
        tileLayersLength: r.length,
        heatFlowRangeLow: Q,
        heatFlowRangeHigh: ve,
        args: oe
      };
    }
    function xn(I) {
      const oe = I.key;
      switch (oe === "Shift" && N(H, false), oe === "Control" && (R = false), oe) {
        case "ArrowLeft":
          le = false, Kt("left");
          break;
        case "ArrowRight":
          Te = false, Kt("right");
          break;
        case "ArrowDown":
          Me = false, Kt("down");
          break;
        case "ArrowUp":
          me = false, Kt("up");
          break;
        case ",":
          we = false, Zt(oe);
          break;
        case ".":
          be = false, Zt(oe);
          break;
      }
    }
    function It(I) {
      if (!f || !te) return;
      I.preventDefault(), I.stopPropagation();
      const Ce = 1 + (I.deltaY > 0 ? -_e : _e);
      f.zoomBy(Ce), te.render();
    }
    function Ut(I) {
      te && te.setTileSet(I);
    }
    function Rt(I) {
      !f || !te || (f.tileLayer = I, te.render());
    }
    function g() {
      c && document.activeElement !== c && c.focus();
    }
    function Lt(I) {
      if (I.rotationRate) {
        const { alpha: oe, beta: Ce, gamma: qe } = I.rotationRate;
        console.log(`TileView: handleDeviceMotion: event: ${I} alpha: ${oe} beta: ${Ce} gamma: ${qe}`);
      }
    }
    Sr(() => {
      if (console.log("TileView.svelte: onMount"), typeof window < "u" && (window.addEventListener("devicemotion", Lt, false), c)) {
        const I = c;
        I.addEventListener("mouseenter", () => {
          I.focus();
        });
      }
    }), Ha(() => {
      if (console.log("TileView.svelte: onDestroy"), Zt(null), Xn(), typeof window < "u") {
        if (window.removeEventListener("mousemove", ze), window.removeEventListener("mouseup", Xe), window.removeEventListener("devicemotion", Lt), c) {
          const I = c;
          I.removeEventListener("wheel", It), I.removeEventListener("mouseenter", () => {
            I.focus();
          });
        }
        window.removeEventListener("resize", xr);
      }
      b = false, w = false, f = null, Be && (Be.disconnect(), console.log("TileView.svelte: ResizeObserver disconnected."));
    });
    function xr() {
      requestAnimationFrame(X);
    }
    var Vr = {
      initialize: en,
      render: rt,
      shake: kn,
      setRemoteCursors: _r,
      drawsPointer: Wr,
      liftPointer: lr,
      drawsOverlays: Ue,
      getView: Hr,
      setView: kr,
      getMapViewport: U,
      trackMouse: Ee,
      onmousedown: it,
      onmousemove: et,
      onmouseup: Et,
      onkeydown: Yt,
      onkeyup: xn,
      onwheel: It,
      setTileSet: Ut,
      setTileLayer: Rt,
      refocusCanvas: g
    }, un = mv();
    let cr;
    return Xt(un, (I) => c = I, () => c), he((I) => cr = _t(un, "", cr, I), [
      () => ({
        cursor: l(P) ? "none" : Jp(St.activeToolId, l(y), l(H))
      })
    ]), ye("mousedown", un, it), ye("mousemove", un, et), ye("mouseup", un, Et), ye("keydown", un, Yt), ye("keyup", un, xn), Bn("mouseleave", un, () => {
      l(y) || (m = false, S = false, E = null, St.setHoverTile(null), rt());
    }), ye("contextmenu", un, (I) => I.preventDefault()), q(n, un), dt(Vr);
  }
  Dt([
    "mousedown",
    "mousemove",
    "mouseup",
    "keydown",
    "keyup",
    "contextmenu"
  ]);
  const _a = "micropolis-tools-shown", ka = "micropolis-tools-width", Ni = 96, Cu = 360;
  function vv() {
    var _a3;
    try {
      return ((_a3 = globalThis.localStorage) == null ? void 0 : _a3.getItem(_a)) !== "0";
    } catch {
      return true;
    }
  }
  function yv() {
    var _a3;
    try {
      const n = Number((_a3 = globalThis.localStorage) == null ? void 0 : _a3.getItem(ka));
      return Number.isFinite(n) && n > 0 ? Math.max(Ni, Math.min(Cu, n)) : null;
    } catch {
      return null;
    }
  }
  const Ht = kt({
    shown: vv(),
    width: yv()
  });
  function Yo(n) {
    Ht.width = n === null ? null : Math.round(Math.max(Ni, Math.min(Cu, n)));
    try {
      Ht.width === null ? localStorage.removeItem(ka) : localStorage.setItem(ka, String(Ht.width));
    } catch {
    }
  }
  function gs() {
    Ht.shown = !Ht.shown;
    try {
      Ht.shown ? localStorage.removeItem(_a) : localStorage.setItem(_a, "0");
    } catch {
    }
  }
  var wv = ee('<span class="ghost svelte-1r4g0cb" aria-hidden="true"> </span>'), bv = ee('<span class="afterimage svelte-1r4g0cb" data-part="afterimage"><!> <span class="now svelte-1r4g0cb"> </span></span>');
  function xa(n, e) {
    ut(e, true);
    let t = lt(e, "ghosts", 19, () => []), r = lt(e, "linger", 3, 240), i = G(kt([])), o = G(0), c = null, d = 0;
    yt(() => {
      const x = e.value, k = t();
      if (c !== null && c !== x) {
        const m = performance.now(), S = [
          c,
          ...k
        ].filter((T) => T !== x), P = Fr(() => l(i).filter((T) => m - T.at < r()));
        N(i, [
          ...P,
          ...S.map((T) => ({
            text: T,
            at: m,
            id: d++
          }))
        ], true);
      }
      c = x;
    }), yt(() => {
      if (!l(i).length) return;
      let x = requestAnimationFrame(function k(m) {
        N(o, m, true), l(i).some((S) => m - S.at < r()) ? x = requestAnimationFrame(k) : N(i, [], true);
      });
      return () => cancelAnimationFrame(x);
    });
    const p = (x) => Math.max(0, 1 - (l(o) - x.at) / r());
    var f = bv(), b = L(f);
    Ze(b, 17, () => l(i), (x) => x.id, (x, k) => {
      var m = wv();
      let S;
      var P = L(m, true);
      M(m), he((T) => {
        S = _t(m, "", S, T), ue(P, l(k).text);
      }, [
        () => ({
          "--fade": p(l(k))
        })
      ]), q(x, m);
    });
    var w = O(b, 2), y = L(w, true);
    M(w), M(f), he(() => ue(y, e.value)), q(n, f), dt();
  }
  var Sv = ee('<span class="date svelte-12d2vi7" data-part="date"><!> <!></span>');
  function _v(n, e) {
    ut(e, true);
    let t = lt(e, "monthNames", 3, Pp), r = lt(e, "linger", 3, 240), i = null;
    const o = re(() => {
      const b = {
        month: e.month,
        year: e.year
      }, w = i ? Mp(i, b) : {
        months: [],
        years: []
      };
      return i = b, w;
    }), c = (b) => t()[(b % 12 + 12) % 12] ?? "";
    var d = Sv(), p = L(d);
    {
      let b = re(() => c(e.month)), w = re(() => l(o).months.map(c));
      xa(p, {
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
    var f = O(p, 2);
    {
      let b = re(() => String(e.year)), w = re(() => l(o).years.map(String));
      xa(f, {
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
    M(d), q(n, d), dt();
  }
  var kv = ee('<div class="gauge svelte-14mg002" role="meter"><div class="track svelte-14mg002"><div class="bar svelte-14mg002"></div> <div class="zero svelte-14mg002"></div></div> <span class="key svelte-14mg002"> </span></div>'), xv = ee('<div data-panel-body="demand"></div>');
  function Iu(n, e) {
    ut(e, true);
    let t = lt(e, "compact", 3, false);
    const r = re(() => {
      var _a3, _b2;
      j.demandR, j.demandC, j.demandI, j.cityTime;
      const d = ((_b2 = (_a3 = j.attachedSimulator) == null ? void 0 : _a3.micropolis) == null ? void 0 : _b2.getDemands()) ?? {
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
    Ze(i, 21, () => l(r), (c) => c.key, (c, d) => {
      var p = kv();
      ae(p, "aria-valuemin", -100), ae(p, "aria-valuemax", 100);
      var f = L(p), b = L(f);
      let w;
      bn(2), M(f);
      var y = O(f, 2), x = L(y, true);
      M(y), M(p), he((k, m) => {
        ae(p, "aria-label", `${l(d).name ?? ""} demand`), ae(p, "aria-valuenow", k), w = _t(b, "", w, m), ue(x, l(d).key);
      }, [
        () => Math.round(l(d).value * 100),
        () => ({
          background: l(d).colour,
          height: `${Math.abs(l(d).value) * 50}%`,
          bottom: l(d).value >= 0 ? "50%" : `${50 - Math.abs(l(d).value) * 50}%`
        })
      ]), q(c, p);
    }), M(i), he(() => o = ft(i, 1, "demand svelte-14mg002", null, o, {
      compact: t()
    })), q(n, i), dt();
  }
  const Vs = kt({
    open: false
  });
  function Lu() {
    Vs.open = !Vs.open;
  }
  var Tv = ee('<div class="hud-feedback svelte-15fxgtu"> </div>'), Ev = ee('<div data-shake="" aria-live="polite"><div class="hud-row hud-row-primary svelte-15fxgtu"><span class="hud-funds svelte-15fxgtu"><!></span> <span class="hud-date svelte-15fxgtu"><!> </span></div> <div class="hud-row hud-meta svelte-15fxgtu"><span class="hud-rci svelte-15fxgtu"><!></span> <span class="hud-tax svelte-15fxgtu"> </span> <span> </span> <button type="button" class="hud-help svelte-15fxgtu" title="Keys and help (?)" aria-label="Keys and help">?</button></div> <!></div>');
  function Av(n, e) {
    ut(e, true);
    const t = re(() => j.totalFunds), r = re(() => `${j.cityMonth}/${j.cityYear} \xB7 ${j.cityName || "Micropolis"}`), i = re(() => j.simPaused ? "Paused" : Zs(j.speedId).label), o = re(() => `Tax ${j.cityTax}%`);
    let c = G(null), d = G(null), p = G(false);
    const f = (le, Te) => {
      const me = Te == null ? void 0 : Te.getBoundingClientRect();
      return !!me && le.clientX >= me.left && le.clientX <= me.right && le.clientY >= me.top && le.clientY <= me.bottom;
    };
    yt(() => {
      const le = (Te) => {
        N(p, f(Te, l(c)) && !f(Te, l(d)), true);
      };
      return addEventListener("pointermove", le, {
        passive: true
      }), () => removeEventListener("pointermove", le);
    });
    var b = Ev();
    let w;
    var y = L(b), x = L(y), k = L(x);
    {
      let le = re(() => `$${l(t).toLocaleString()}`);
      xa(k, {
        get value() {
          return l(le);
        }
      });
    }
    M(x);
    var m = O(x, 2), S = L(m);
    _v(S, {
      get month() {
        return j.cityMonth;
      },
      get year() {
        return j.cityYear;
      }
    });
    var P = O(S);
    M(m), M(y);
    var T = O(y, 2), $ = L(T), E = L($);
    Iu(E, {
      compact: true
    }), M($);
    var R = O($, 2), B = L(R, true);
    M(R);
    var Z = O(R, 2);
    let F;
    var H = L(Z, true);
    M(Z);
    var J = O(Z, 2);
    Xt(J, (le) => N(d, le), () => l(d)), M(T);
    var pe = O(T, 2);
    {
      var ie = (le) => {
        var Te = Tv(), me = L(Te, true);
        M(Te), he(() => ue(me, St.lastToolFeedback)), q(le, Te);
      };
      Ie(pe, (le) => {
        St.lastToolFeedback && le(ie);
      });
    }
    M(b), Xt(b, (le) => N(c, le), () => l(c)), he(() => {
      w = ft(b, 1, "game-hud svelte-15fxgtu", null, w, {
        "beside-toggle": !Ht.shown,
        "see-through": l(p)
      }), ae(m, "title", l(r)), ue(P, ` \xB7 ${(j.cityName || "Micropolis") ?? ""}`), ue(B, l(o)), F = ft(Z, 1, "hud-speed svelte-15fxgtu", null, F, {
        paused: j.simPaused
      }), ue(H, l(i));
    }), ye("click", J, function(...le) {
      Lu == null ? void 0 : Lu.apply(this, le);
    }), q(n, b), dt();
  }
  Dt([
    "click"
  ]);
  const Pv = [
    {
      title: "Tools",
      rows: ja.flatMap((n) => n.tools.filter((e) => e.shortcut).map((e) => ({
        keys: e.shortcut,
        action: uu(e)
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
  var Mv = ee('<div class="help-row svelte-11f9ikf"><dt class="svelte-11f9ikf"><kbd class="svelte-11f9ikf"> </kbd></dt> <dd class="svelte-11f9ikf"> </dd></div>'), Rv = ee('<section class="help-section svelte-11f9ikf"><h3 class="svelte-11f9ikf"> </h3> <dl class="help-list svelte-11f9ikf"></dl></section>'), Cv = ee('<div class="help-backdrop svelte-11f9ikf" role="presentation"></div> <div class="help-modal svelte-11f9ikf" role="dialog" aria-labelledby="help-title" aria-modal="true"><header class="help-header svelte-11f9ikf"><h2 id="help-title" class="svelte-11f9ikf">Keyboard shortcuts</h2> <button type="button" class="help-close svelte-11f9ikf" aria-label="Close help">\xD7</button></header> <div class="help-body svelte-11f9ikf"></div> <section class="help-section help-more svelte-11f9ikf"><h3 class="svelte-11f9ikf">Read more</h3> <ul class="svelte-11f9ikf"><li><a href="/guide.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Playing Micropolis</a>: this screen, its panels and keys</li> <li><a href="/manual/tutorial.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Tutorial</a>: build a city step by step</li> <li><a href="/manual/reference.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Reference</a>: every tool, window and menu</li> <li><a href="/manual/inside.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Inside the simulator</a>: how the city works</li> <li><a href="/manual/index.html" target="_blank" rel="noopener" class="svelte-11f9ikf">The whole manual</a></li> <li><a href="/about.html" target="_blank" rel="noopener" class="svelte-11f9ikf">About Micropolis</a></li></ul></section> <p class="help-footer svelte-11f9ikf">Micropolis in WebAssembly \u2014 classic SimCity lineage, ported by Don Hopkins. <a href="https://github.com/SimHacker/MicropolisCore" target="_blank" rel="noopener noreferrer" class="svelte-11f9ikf">GitHub</a></p></div>', 1);
  function Iv(n, e) {
    ut(e, true);
    const t = re(() => Vs.open);
    function r() {
      Vs.open = false;
    }
    const i = Lu;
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
    var c = gn(), d = vt(c);
    {
      var p = (f) => {
        var b = Cv(), w = vt(b), y = O(w, 2), x = L(y), k = O(L(x), 2);
        M(x);
        var m = O(x, 2);
        Ze(m, 21, () => Pv, (S) => S.title, (S, P) => {
          var T = Rv(), $ = L(T), E = L($, true);
          M($);
          var R = O($, 2);
          Ze(R, 21, () => l(P).rows, (B) => B.keys + B.action, (B, Z) => {
            var F = Mv(), H = L(F), J = L(H), pe = L(J, true);
            M(J), M(H);
            var ie = O(H, 2), le = L(ie, true);
            M(ie), M(F), he(() => {
              ue(pe, l(Z).keys), ue(le, l(Z).action);
            }), q(B, F);
          }), M(R), M(T), he(() => ue(E, l(P).title)), q(S, T);
        }), M(m), bn(4), M(y), ye("click", w, r), ye("click", k, r), q(f, b);
      };
      Ie(d, (f) => {
        l(t) && f(p);
      });
    }
    q(n, c), dt();
  }
  Dt([
    "click"
  ]);
  const jt = "center", mn = (n) => (n % 360 + 360) % 360, el = (n, e) => mn(Math.atan2(n, -e) * 180 / Math.PI), Ou = (n) => {
    const e = n * Math.PI / 180;
    return {
      x: Math.sin(e),
      y: -Math.cos(e)
    };
  }, Ir = (n, e) => {
    const t = Math.abs(mn(n) - mn(e));
    return t > 180 ? 360 - t : t;
  }, Ta = 1e-9, Fu = (n, e) => n.subtend >= 360 || Ir(e, n.direction) <= n.subtend / 2 + Ta, Nu = (n, e) => e.inner ?? n.center.radius, Lv = (n, e, t) => t >= Nu(n, e) && (e.outer == null || t < e.outer);
  function Ov(n, e, t) {
    const r = Math.hypot(e, t);
    if (r < n.center.radius) return n.center.target ? jt : null;
    const i = el(e, t);
    let o = null;
    for (const c of n.slices) c.enabled === false || !Lv(n, c, r) || !Fu(c, i) || (!o || Ir(i, c.direction) < Ir(i, o.direction) - Ta || Math.abs(Ir(i, c.direction) - Ir(i, o.direction)) <= Ta && (c.ring ?? 0) < (o.ring ?? 0)) && (o = c);
    return (o == null ? void 0 : o.id) ?? null;
  }
  function Ea(n, e, t) {
    for (let r = n.length - 1; r >= 0; r--) {
      const i = n[r];
      if (e >= i.x && e < i.x + i.w && t >= i.y && t < i.y + i.h) return i.id;
    }
    return null;
  }
  function Aa(n, e, t) {
    const r = n.slices.filter((c) => c.enabled !== false);
    if (!r.length) return null;
    const i = Math.min(...r.map((c) => c.ring ?? 0));
    let o = null;
    for (const c of r) (c.ring ?? 0) !== i || !Fu(c, e) || (!o || Ir(e, c.direction) < Ir(e, o.direction)) && (o = c);
    return (o == null ? void 0 : o.id) ?? null;
  }
  function cc(n, e, t) {
    const r = Nu(n, e), i = e.outer ?? t, o = (w) => +w.toFixed(3);
    if (e.subtend >= 360) {
      const w = (y) => `M ${o(y)} 0 A ${o(y)} ${o(y)} 0 1 1 ${o(-y)} 0 A ${o(y)} ${o(y)} 0 1 1 ${o(y)} 0 Z`;
      return r > 0 ? `${w(i)} ${w(r)}` : w(i);
    }
    const c = e.direction - e.subtend / 2, d = e.direction + e.subtend / 2, p = (w, y) => {
      const x = Ou(w);
      return `${o(x.x * y)} ${o(x.y * y)}`;
    }, f = e.subtend > 180 ? 1 : 0, b = r > 0 ? `L ${p(d, r)} A ${o(r)} ${o(r)} 0 ${f} 0 ${p(c, r)}` : "L 0 0";
    return `M ${p(c, i)} A ${o(i)} ${o(i)} 0 ${f} 1 ${p(d, i)} ${b} Z`;
  }
  function Du(n) {
    const { count: e, first: t = 0, clockwise: r = true, gap: i = 0, inner: o, outer: c, ring: d } = n;
    if (!(e >= 1)) return [];
    const p = 360 / e, f = n.prefix ?? (d ? `r${d}s` : "s");
    return Array.from({
      length: e
    }, (b, w) => {
      var _a3;
      const y = {
        id: ((_a3 = n.ids) == null ? void 0 : _a3[w]) ?? `${f}${w}`,
        direction: mn(t + (r ? 1 : -1) * w * p),
        subtend: Math.max(0, p - i)
      };
      return o !== void 0 && (y.inner = o), c !== void 0 && (y.outer = c), d !== void 0 && (y.ring = d), y;
    });
  }
  function Fv(n, e = {}) {
    const t = [
      ...n
    ].map((o) => ({
      ...o,
      direction: mn(o.direction)
    })).sort((o, c) => o.direction - c.direction), r = t.length, i = e.gap ?? 0;
    return t.map((o, c) => {
      const d = t[(c + r - 1) % r].direction, p = t[(c + 1) % r].direction, f = r === 1 ? 180 : mn(o.direction - d) / 2, b = r === 1 ? 180 : mn(p - o.direction) / 2, w = {
        id: o.id,
        direction: mn(o.direction + (b - f) / 2),
        subtend: Math.max(0, f + b - i)
      };
      return e.inner !== void 0 && (w.inner = e.inner), e.outer !== void 0 && (w.outer = e.outer), e.ring !== void 0 && (w.ring = e.ring), w;
    });
  }
  const qo = 10;
  function Nv(n, e, t = false, r = {}) {
    const i = mn(n), o = Ou(i), c = i <= qo || i >= 360 - qo, d = Math.abs(i - 180) <= qo;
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
    const p = {
      x: o.x * e,
      y: o.y * e,
      rotate: 0
    };
    if (c) return {
      ...p,
      anchor: "middle",
      baseline: "auto",
      justify: "bottom",
      flow: "up"
    };
    if (d) return {
      ...p,
      anchor: "middle",
      baseline: "hanging",
      justify: "top",
      flow: "down"
    };
    const f = i < 180, b = Math.abs(i - 90) <= 22.5 || Math.abs(i - 270) <= 22.5, w = i < 90 || i > 270, y = r.justify === "away" ? b ? "middle" : w ? "bottom" : "top" : "first", x = r.flow === "away" ? f ? "right" : "left" : y === "bottom" ? "up" : "down";
    return {
      ...p,
      anchor: f ? "start" : "end",
      baseline: "middle",
      justify: y,
      flow: x
    };
  }
  function Dv(n, e, t = {}) {
    if (!n.length) return Du({
      ...t,
      count: e.length,
      ids: e
    });
    const r = [
      ...n
    ].map((k) => ({
      ...k,
      direction: mn(k.direction)
    })).sort((k, m) => k.direction - m.direction), i = r.map((k, m) => {
      const S = r[(m + 1) % r.length], P = r.length === 1 ? 360 : mn(S.direction - k.direction) || 360;
      return {
        from: k.direction,
        size: P,
        count: 0,
        share: 0
      };
    }), o = i.reduce((k, m) => k + m.size, 0);
    for (const k of i) k.share = e.length * k.size / o, k.count = Math.floor(k.share);
    let c = e.length - i.reduce((k, m) => k + m.count, 0);
    for (const k of [
      ...i
    ].sort((m, S) => S.share - S.count - (m.share - m.count))) {
      if (c-- <= 0) break;
      k.count++;
    }
    const d = r.map((k) => ({
      ...k,
      pinned: true
    }));
    let p = 0;
    for (const k of i) for (let m = 1; m <= k.count; m++) d.push({
      id: e[p++],
      direction: mn(k.from + k.size * m / (k.count + 1)),
      pinned: false
    });
    d.sort((k, m) => k.direction - m.direction);
    const f = d.length;
    if (f === 1) return Fv(d, t);
    const b = (k) => mn(d[(k + 1) % f].direction - d[k].direction) || 360, w = d.map((k, m) => b(m) / 2), y = d.map((k, m) => b((m + f - 1) % f) / 2);
    d.forEach((k, m) => {
      if (!k.pinned) return;
      const S = Math.min(y[m], w[m]);
      y[m] = w[m] = S, w[(m + f - 1) % f] = b((m + f - 1) % f) - S, y[(m + 1) % f] = b(m) - S;
    });
    const x = t.gap ?? 0;
    return d.map((k, m) => {
      const S = k.direction - y[m], P = k.direction + w[m], T = {
        id: k.id,
        direction: mn((S + P) / 2),
        subtend: Math.max(0, P - S - x)
      };
      return t.inner !== void 0 && (T.inner = t.inner), t.outer !== void 0 && (T.outer = t.outer), t.ring !== void 0 && (T.ring = t.ring), T;
    });
  }
  const Uv = 12;
  function As(n, e = []) {
    const t = n.count ?? e.length, r = n.evenify === false ? 0 : n.evenify === true || n.evenify === void 0 ? Uv : n.evenify, i = t % 2 === 1 && t + 1 <= r ? t + 1 : t, o = Du({
      ...n,
      count: i
    }), c = {};
    return o.forEach((d, p) => {
      const f = e[p];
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
  const uc = (n) => !!n && n.kind !== "linear";
  function hn(n, e) {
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
  const Di = "back";
  function Bv(n, e, t = "Back") {
    if (n.keepShape) return n;
    const r = n.shape.slices.map((d) => n.items[d.id]).filter((d) => !!d), i = r.map((d, p) => `i${p}`), o = Dv([
      {
        id: Di,
        direction: e + 180
      }
    ], i), c = {
      [Di]: {
        label: t,
        action: Di
      }
    };
    return r.forEach((d, p) => c[i[p]] = d), {
      ...n,
      shape: {
        ...n.shape,
        slices: o
      },
      items: c
    };
  }
  const dc = {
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
  function fc(n) {
    return n ? Object.keys(dc).filter((e) => n[e]).map((e) => `${dc[e]}:${n[e]}`).join(";") : "";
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
      if (e === null || e === jt) return 0;
      const t = (_a3 = hn(this.pie, e)) == null ? void 0 : _a3.pull;
      if (!t) return 1;
      const i = (((_b2 = this.pie.shape.slices.find((b) => b.id === e.split(".")[0])) == null ? void 0 : _b2.direction) ?? 0) * Math.PI / 180, o = (b, w) => b * Math.sin(i) - w * Math.cos(i), c = t.most ?? 1 / 0, [d, p] = [
        this.pullFrom(e),
        this.pie.shape.center.radius
      ], f = this.visible && Math.hypot(this.x, this.y) >= p ? o(this.x, this.y) - d : 0;
      return t.smooth ? Math.min(c, Math.max(0, 1 + f / (f > 0 ? t.step : Math.max(1, d - p)) + this.nudged / 10)) : Math.min(c, Math.max(1, 1 + Math.max(0, Math.floor(f / t.step)) + this.nudged));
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
      this.phase = "pressed", this.movedAt = e, this.visible = false, this.nudged = 0, this.x = this.y = this.sx = this.sy = this.furthest = this.restX = this.restY = 0, this.current = this.pie.shape.center.target && !this.pie.linear ? jt : null, this.pie.linear && (this.visible = true), this.clock(e);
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
      this.current = Aa(this.pie.shape, e) ?? this.current, this.current !== r && (this.nudged = 0), this.visible = true, this.clock(t);
    }
    choices() {
      var _a3, _b2;
      const e = this.pie.shape.center.target ? [
        jt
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
      if (this.pie.linear) return Ea(this.targets, this.x, this.y);
      const e = this.pie.shape, t = () => Math.hypot(this.sx, this.sy) >= this.policy.minMotion ? Aa(e, el(this.sx, this.sy)) : this.current;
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
      return Ea(this.targets, this.x, this.y) ?? Ov(this.pie.shape, this.x, this.y);
    }
    choosable(e) {
      if (e === null) return false;
      if (e === jt) return !!this.pie.shape.center.target;
      const t = hn(this.pie, e);
      return t && t.list && !t.label ? false : t ? !t.disabled && (!(t.readout || t.info) || !!t.submenu) : this.policy.chooseEmpty;
    }
    release(e) {
      if (this.clock(e), this.phase === "closed") return null;
      if (this.phase === "pressed" && this.furthest <= this.policy.clickRadius && (this.current !== jt || !this.policy.clickChoosesCenter) && this.policy.stayOpenOnClick) return this.phase = "clicked", this.visible = true, null;
      const r = this.current;
      return this.readable(r) ? this.stayToRead(r) : (this.close(), this.choosable(r) ? {
        chosen: r
      } : {
        cancelled: true
      });
    }
    readable(e) {
      if (e === null || e === jt) return false;
      const t = hn(this.pie, e);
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
  var zv = ee('<span class="state svelte-aa7qmt" aria-hidden="true"> </span>'), Hv = ee('<span class="mark svelte-aa7qmt" aria-hidden="true"> </span>'), Vv = ee('<span tabindex="-1"><!> <!></span>'), Yv = Wn('<circle class="shadow svelte-aa7qmt"></circle>'), qv = Wn("<path></path>"), jv = Wn('<path class="lit svelte-aa7qmt"></path>'), Xv = Wn('<line class="edge svelte-aa7qmt"></line>'), Gv = Wn("<line></line>"), Kv = Wn('<line class="notch passed svelte-aa7qmt"></line>'), Jv = Wn('<circle r="5" class="virtual svelte-aa7qmt"></circle><circle r="1.5" class="virtual-dot svelte-aa7qmt"></circle>', 1), Zv = ee("<div><!> <!></div>"), Qv = ee('<span class="title svelte-aa7qmt"> </span>'), ey = ee("<span> </span>"), ty = ee('<div role="menu"><svg width="2" height="2" viewBox="-1 -1 2 2" overflow="visible" aria-hidden="true" class="svelte-aa7qmt"><defs><radialGradient gradientUnits="userSpaceOnUse" cx="0" cy="0"><stop offset="0"></stop><stop></stop><stop offset="1" stop-opacity="0"></stop></radialGradient></defs><!><!><!><!><!><!><circle></circle><!></svg> <!> <!> <!> <span class="spoken svelte-aa7qmt" aria-live="assertive"> </span> <span class="spoken svelte-aa7qmt" aria-live="polite"> </span></div>');
  function Uu(n, e) {
    ut(e, true);
    const t = (U, X = Eo, Ee = Eo, Oe = Eo) => {
      const Ve = re(() => X().radio ? "menuitemradio" : X().checked !== void 0 ? "menuitemcheckbox" : "menuitem");
      var Re = Vv(), it = L(Re);
      {
        var et = (It) => {
          var Ut = zv(), Rt = L(Ut, true);
          M(Ut), he(() => ue(Rt, X().radio ? X().checked ? "\u25C9" : "\u25CB" : X().checked ? "\u2611" : "\u2610")), q(It, Ut);
        };
        Ie(it, (It) => {
          l(Ve) !== "menuitem" && It(et);
        });
      }
      var Et = O(it, 1, true), Yt = O(Et);
      {
        var sn = (It) => {
          var Ut = Hv(), Rt = L(Ut, true);
          M(Ut), he((g) => ue(Rt, g), [
            () => S(X())
          ]), q(It, Ut);
        }, xn = re(() => S(X()));
        Ie(Yt, (It) => {
          l(xn) && It(sn);
        });
      }
      M(Re), he((It, Ut) => {
        ft(Re, 1, Er([
          "label",
          {
            entry: Oe(),
            current: l(R) === Ee(),
            off: X().disabled,
            readout: X().readout,
            info: X().info || X().readout,
            wrap: X().wrap
          }
        ]), "svelte-aa7qmt"), ae(Re, "role", l(Ve)), ae(Re, "aria-checked", l(Ve) === "menuitem" ? void 0 : !!X().checked), _t(Re, It), ae(Re, "aria-disabled", X().disabled || void 0), ae(Re, "aria-haspopup", X().submenu ? "menu" : void 0), ae(Re, "aria-roledescription", X().info || X().readout ? "information" : void 0), ae(Re, "title", X().about), ae(Re, "data-target", Ee()), ue(Et, Ut);
      }, [
        () => fc(X().colors),
        () => kn(X(), Ee())
      ]), ye("click", Re, () => ar(Ee())), q(U, Re);
    }, r = {
      pie: "\u{1F967}",
      menu: "\u2630",
      command: ""
    };
    let i = lt(e, "pressed", 3, true), o = lt(e, "pinned", 3, false), c = lt(e, "policy", 19, () => ({})), d = lt(e, "shadow", 19, () => ({})), p = lt(e, "lock", 3, false), f = lt(e, "backSlice", 3, false), b = lt(e, "title", 3, true), w = lt(e, "describe", 3, true), y = lt(e, "edgeSlide", 3, false), x = lt(e, "marks", 3, r), k = lt(e, "layout", 19, () => ({})), m = null;
    const S = (U) => {
      if (!x()) return "";
      const X = {
        ...r,
        ...x()
      };
      return U.submenu ? uc(U.submenu) ? X.pie : X.menu : U.info || U.readout || U.disabled ? "" : X.command;
    };
    let P = G(kt([]));
    const T = re(() => l(P).length ? l(P)[l(P).length - 1].pie : e.pie), $ = re(() => l(P).length ? l(P)[l(P).length - 1].at : e.at);
    let E = {
      x: 0,
      y: 0
    }, R = G(null), B = G(false), Z = G(0), F = G(0), H = 0, J = G(void 0);
    const pe = re(() => {
      var _a3;
      return ((_a3 = l(T).labels) == null ? void 0 : _a3.radius) ?? 60;
    }), ie = re(() => e.radius ?? l(pe) + 44), le = re(() => l(T).shape.center.radius), Te = re(() => e.edge ?? l(le) + Math.max(12, (l(pe) - l(le)) * 0.55)), me = re(() => d().radius ?? l(pe) + 64), Me = re(() => l(me) + 96), we = re(() => d().opacity ?? 0.78), be = re(() => l(T).linear ? 4 : 10), _e = re(() => !!l(T).linear), Le = 96;
    let ce = G(kt({
      top: -(l(pe) + 24),
      bottom: l(pe) + 24
    }));
    const V = (U, X) => {
      const Ee = U * Math.PI / 180;
      return {
        x: +(Math.sin(Ee) * X).toFixed(3),
        y: +(-Math.cos(Ee) * X).toFixed(3)
      };
    }, z = re(() => l(T).shape.slices.length < 2 ? [] : l(T).shape.slices.map((U) => U.direction - U.subtend / 2)), se = re(() => l(R) && l(R) !== jt ? l(T).shape.slices.find((U) => (U.id === l(R) || l(R).startsWith(`${U.id}.`)) && !!l(T).items[U.id]) : void 0), W = `pie-shadow-${Math.random().toString(36).slice(2, 9)}`, Q = {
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
    let ve = null;
    function te(U, X) {
      ve && ve.item !== U && Be(), !(!(U == null ? void 0 : U.preview) || U.disabled || (ve == null ? void 0 : ve.n) === X) && (ve = {
        item: U,
        n: X
      }, U.preview(X));
    }
    function Be() {
      var _a3, _b2;
      const U = ve;
      ve = null, (_b2 = U == null ? void 0 : (_a3 = U.item).preview) == null ? void 0 : _b2.call(_a3, null);
    }
    function Fe() {
      var _a3;
      if (m) {
        if (N(Z, m.pulled, true), m.open) {
          const U = m.current && m.current !== jt ? hn(l(T), m.current) : void 0;
          (U == null ? void 0 : U.pull) && N(F, m.pullFrom(m.current), true), te(U, l(Z));
        }
        m.current !== l(R) && (N(R, m.current, true), (_a3 = e.onhighlight) == null ? void 0 : _a3.call(e, l(R), l(R) ? hn(l(T), l(R)) : void 0)), N(B, o() || m.visible, true);
      }
    }
    function Ge(U, X = false) {
      var _a3, _b2;
      if (Fe(), !!U) {
        if ("read" in U) {
          Ue(U.read);
          return;
        }
        if ("cancelled" in U && !X && l(P).length && (U = {
          chosen: Di
        }), "chosen" in U) {
          const Ee = U.chosen, Oe = Ee === jt ? void 0 : hn(l(T), Ee);
          if ((Oe == null ? void 0 : Oe.preview) && ((ve == null ? void 0 : ve.item) !== Oe && te(Oe, 1), ve = null), Ee === Di && l(P).length) {
            N(P, l(P).slice(0, -1).map((Ve, Re, it) => Re === it.length - 1 ? {
              ...Ve,
              at: {
                ...E
              }
            } : Ve), true), l(P).length || N(ze, {
              ...E
            }, true), rt(false);
            return;
          }
          if (Oe && uc(Oe.submenu)) {
            const Ve = l(T).shape.slices.find((Re) => Re.id === Ee.split(".")[0]);
            N(P, [
              ...l(P),
              {
                pie: f() ? Bv(Oe.submenu, (Ve == null ? void 0 : Ve.direction) ?? 0) : Oe.submenu,
                at: {
                  ...E
                }
              }
            ], true), rt(false);
            return;
          }
          Vt(), N(P, [], true), Gt(), (_a3 = e.onchoose) == null ? void 0 : _a3.call(e, Ee, Oe);
          return;
        }
        Vt(), N(P, [], true), Gt(), (_b2 = e.oncancel) == null ? void 0 : _b2.call(e);
      }
    }
    let ze = G(null);
    const He = re(() => l(ze) ?? e.at);
    let Y = G(kt({
      x: 0,
      y: 0
    }));
    const ne = re(() => {
      const U = (l(P).length ? l($) : l(He)) ?? e.at;
      return U ? {
        x: U.x + l(Y).x,
        y: U.y + l(Y).y
      } : null;
    });
    let ke = G(null), Ye = null, Xe = false, ge = false;
    const Je = () => typeof document < "u" && !!document.pointerLockElement;
    function Tt() {
      var _a3, _b2;
      if (Je() || typeof document > "u") return;
      const U = document.documentElement;
      try {
        const X = (_a3 = U.requestPointerLock) == null ? void 0 : _a3.call(U);
        ge = true, (_b2 = X == null ? void 0 : X.catch) == null ? void 0 : _b2.call(X, () => ge = false);
      } catch {
        ge = false;
      }
    }
    function Gt() {
      ge && (ge = false, typeof document < "u" && document.pointerLockElement === document.documentElement && document.exitPointerLock());
    }
    function rn() {
      const U = l(ne);
      m && U && Je() && N(ke, {
        x: U.x + m.x,
        y: U.y + m.y
      }, true);
    }
    yt(() => (l(ne), Fr(rn), document.addEventListener("pointerlockchange", rn), () => document.removeEventListener("pointerlockchange", rn)));
    function ln(U) {
      E = {
        x: U.clientX,
        y: U.clientY
      };
      const X = l(ne), Ee = Ye;
      if (Ye = {
        x: U.clientX,
        y: U.clientY
      }, !m || !X) return;
      const Oe = !!document.pointerLockElement;
      if (Oe ? m.motion(U.movementX, U.movementY, U.timeStamp) : (l(Y).x || l(Y).y) && Xe && Ee ? m.motion(U.clientX - Ee.x, U.clientY - Ee.y, U.timeStamp) : m.pointer(U.clientX - X.x, U.clientY - X.y, U.timeStamp), N(ke, Oe || (l(Y).x || l(Y).y) && Xe ? {
        x: X.x + m.x,
        y: X.y + m.y
      } : null, true), l(ke) && !Oe) {
        const Ve = Ea(m.targets, U.clientX - X.x, U.clientY - X.y);
        Ve && (m.current = Ve);
      }
      Fe();
    }
    function cn(U) {
      !m || o() || (U.preventDefault(), U.stopPropagation());
    }
    function Xn() {
      const U = (Oe) => {
        Oe.preventDefault(), Oe.stopPropagation(), X();
      }, X = () => {
        window.removeEventListener("click", U, true), clearTimeout(Ee);
      };
      window.addEventListener("click", U, true);
      const Ee = setTimeout(X, 400);
    }
    function _n(U) {
      !m || o() || (U.preventDefault(), U.stopPropagation(), m.press(U.timeStamp), Fe());
    }
    function Kt(U) {
      !m || o() || (U.preventDefault(), U.stopPropagation(), Xe = false, Je() || N(ke, null), Ge(m.release(U.timeStamp)), m || Xn());
    }
    const Jt = /* @__PURE__ */ new Set(), Zt = {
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
      Jt.delete(U.key);
    }
    function Qt(U) {
      var _a3, _b2;
      if (!m) return;
      if (U.key === "Escape") {
        U.preventDefault(), Ge(m.cancel(), true);
        return;
      }
      if (Zt[U.key] && l(_e)) {
        U.preventDefault(), U.stopPropagation(), m.step(U.key === "ArrowDown" || U.key === "ArrowRight" ? 1 : -1, U.timeStamp), Fe();
        return;
      }
      if (Zt[U.key]) {
        U.preventDefault(), U.stopPropagation(), Jt.add(U.key);
        let Oe = 0, Ve = 0;
        for (const Re of Jt) Oe += Zt[Re][0], Ve += Zt[Re][1];
        (Oe || Ve) && m.aim(el(Oe, Ve), U.timeStamp), Fe();
        return;
      }
      if (U.key === "Tab") {
        U.preventDefault(), U.stopPropagation(), m.step(U.shiftKey ? -1 : 1, U.timeStamp), Fe();
        return;
      }
      if (U.key === "Enter" || U.key === " ") {
        U.preventDefault(), U.stopPropagation(), Ge(m.choose(U.timeStamp), true);
        return;
      }
      if ((U.key === "+" || U.key === "=" || U.key === "-") && l(R) && ((_a3 = hn(l(T), l(R))) == null ? void 0 : _a3.pull)) {
        U.preventDefault(), U.stopPropagation(), m.nudge(U.key === "-" ? -1 : 1), Fe();
        return;
      }
      const X = Q[U.code];
      if (X === void 0) return;
      U.preventDefault();
      const Ee = X === "center" ? l(T).shape.center.target ? jt : null : Aa(l(T).shape, X);
      Ee && (Ee === jt || l(T).items[Ee] && !((_b2 = l(T).items[Ee]) == null ? void 0 : _b2.disabled)) && Ge({
        chosen: Ee
      });
    }
    function en() {
      m && (m.tick(performance.now()), Fe(), l(B) || (H = requestAnimationFrame(en)));
    }
    function rt(U = i()) {
      if (Vt(), !e.at) return;
      N(Y, {
        x: 0,
        y: 0
      }, true), N(ke, null), Ye = l(P).length || l(ze) ? {
        ...E
      } : {
        ...e.at
      }, m = new Wv(l(T), c());
      const X = performance.now();
      Xe = U && !o(), Xe && !l(P).length && !l(ze) && ({
        ...e.at
      }, p() && Tt()), U && !o() ? m.press(X) : m.openClicked(X), Fe(), rn(), window.addEventListener("pointermove", ln, true), window.addEventListener("pointerdown", _n, true), window.addEventListener("pointerup", Kt, true), window.addEventListener("keydown", Qt, true), window.addEventListener("keyup", Gn, true);
      for (const Ee of [
        "mousedown",
        "mouseup",
        "click",
        "auxclick",
        "contextmenu"
      ]) window.addEventListener(Ee, cn, true);
      l(B) || (H = requestAnimationFrame(en));
    }
    function Vt() {
      if (Be(), m = null, N(R, null), N(Z, 0), N(B, false), !(typeof window > "u")) {
        cancelAnimationFrame(H), window.removeEventListener("pointermove", ln, true), window.removeEventListener("pointerdown", _n, true), window.removeEventListener("pointerup", Kt, true), window.removeEventListener("keydown", Qt, true), window.removeEventListener("keyup", Gn, true);
        for (const U of [
          "mousedown",
          "mouseup",
          "click",
          "auxclick",
          "contextmenu"
        ]) window.removeEventListener(U, cn, true);
        Jt.clear();
      }
    }
    yt(() => (e.at, e.pie, o(), Fr(() => {
      N(P, [], true), N(ze, null), rt();
    }), () => Fr(Vt))), Ha(() => {
      Vt(), Gt();
    }), yt(() => {
      if (!l(B) || !l(J) || !e.at) return;
      const U = l(J), X = l(ne) ?? e.at, Ee = requestAnimationFrame(() => {
        var _a3;
        if (!m) return;
        const Oe = [
          ...U.querySelectorAll(".group")
        ].map((Ve) => Ve.getBoundingClientRect());
        if (Oe.length) {
          const Ve = l(_e) ? -1 / 0 : l(Te), Re = Math.round(Math.min(-Ve, ...Oe.map((et) => et.top - X.y))), it = Math.round(Math.max(Ve, ...Oe.map((et) => et.bottom - X.y)));
          (Re !== l(ce).top || it !== l(ce).bottom) && N(ce, {
            top: Re,
            bottom: it
          }, true);
        }
        if (Oe.length && !l(Y).x && !l(Y).y && !or && typeof innerWidth == "number") {
          const Re = (_a3 = U.querySelector(".title")) == null ? void 0 : _a3.getBoundingClientRect(), et = w() && (!!l(T).note || Object.values(l(T).items).some((Rt) => Rt == null ? void 0 : Rt.about)) ? [
            ...Oe,
            {
              left: X.x,
              right: X.x,
              top: X.y + l(ce).bottom + l(be),
              bottom: X.y + l(ce).bottom + l(be) + Le
            }
          ] : [
            ...Oe
          ];
          Re && et.push({
            left: X.x - Re.width / 2,
            right: X.x + Re.width / 2,
            top: X.y + l(ce).top - l(be) - Re.height,
            bottom: X.y + l(ce).top - l(be)
          });
          const Et = Math.min(...et.map((Rt) => Rt.left)), Yt = Math.max(...et.map((Rt) => Rt.right)), sn = Math.min(...et.map((Rt) => Rt.top)), xn = Math.max(...et.map((Rt) => Rt.bottom)), It = Et < 4 ? 4 - Et : Yt > innerWidth - 4 ? innerWidth - 4 - Yt : 0, Ut = sn < 4 ? 4 - sn : xn > innerHeight - 4 ? innerHeight - 4 - xn : 0;
          if (It || Ut) {
            const Rt = {
              x: Math.round(It),
              y: Math.round(Ut)
            };
            y() ? Rn(Rt) : N(Y, Rt, true);
            return;
          }
        }
        m.targets = [
          ...U.querySelectorAll("[data-target]")
        ].map((Ve) => {
          const Re = Ve.getBoundingClientRect();
          return {
            id: Ve.dataset.target ?? "",
            x: Re.left - X.x,
            y: Re.top - X.y,
            w: Re.width,
            h: Re.height
          };
        });
      });
      return () => cancelAnimationFrame(Ee);
    });
    let or = false;
    function Rn(U) {
      or = true;
      const X = performance.now(), Ee = 180, Oe = (Ve) => {
        const Re = Math.min(1, (Ve - X) / Ee), it = 1 - (1 - Re) ** 3;
        N(Y, {
          x: Math.round(U.x * it),
          y: Math.round(U.y * it)
        }, true);
        const et = l(ne);
        m && et && (Xe || Je()) && N(ke, {
          x: et.x + m.x,
          y: et.y + m.y
        }, true), Re < 1 && m ? requestAnimationFrame(Oe) : or = false;
      };
      requestAnimationFrame(Oe);
    }
    const kn = (U, X) => {
      var _a3;
      return ((_a3 = U == null ? void 0 : U.pull) == null ? void 0 : _a3.text) && l(R) === X && l(Z) ? U.pull.text(l(Z)) : U == null ? void 0 : U.label;
    }, Qe = re(() => {
      const U = l(R) && l(R) !== jt ? hn(l(T), l(R)) : void 0, X = (U == null ? void 0 : U.pull) && l(T).shape.slices.find((Ve) => {
        var _a3;
        return Ve.id === ((_a3 = l(R)) == null ? void 0 : _a3.split(".")[0]);
      });
      if (!(U == null ? void 0 : U.pull) || !X) return [];
      const { step: Ee, most: Oe = 1 / 0 } = U.pull;
      return Array.from({
        length: Math.max(0, Math.min(Oe, Math.floor(l(Z)) + Math.ceil(120 / Ee), 400) - 1)
      }, (Ve, Re) => {
        const it = V(X.direction, l(F) + (Re + 1) * Ee), [et, Et] = [
          V(X.direction + 90, 1).x,
          V(X.direction + 90, 1).y
        ], Yt = (Re + 2) % 10 && Ee < 10 ? 4 : 9;
        return {
          x1: it.x - et * Yt,
          y1: it.y - Et * Yt,
          x2: it.x + et * Yt,
          y2: it.y + Et * Yt,
          passed: Re + 2 <= l(Z)
        };
      });
    }), vn = re(() => {
      var _a3;
      const U = l(R) && l(R) !== jt ? hn(l(T), l(R)) : void 0, X = ((_a3 = U == null ? void 0 : U.pull) == null ? void 0 : _a3.smooth) && l(T).shape.slices.find((Ee) => {
        var _a4;
        return Ee.id === ((_a4 = l(R)) == null ? void 0 : _a4.split(".")[0]);
      });
      return !(U == null ? void 0 : U.pull) || !X ? null : {
        a: V(X.direction, l(le)),
        b: V(X.direction, l(Z) <= 1 ? l(le) + (l(F) - l(le)) * l(Z) : l(F) + (l(Z) - 1) * U.pull.step)
      };
    });
    let Cn = G(null), yn = G(0);
    yt(() => {
      l(Vn), l(ne), l(Y);
      const U = l(Cn);
      if (!U || typeof innerWidth != "number") return;
      const X = requestAnimationFrame(() => {
        const Ee = U.getBoundingClientRect(), Oe = 4, Ve = Ee.left - l(yn), Re = Ee.right - l(yn);
        N(yn, Ve < Oe ? Oe - Ve : Re > innerWidth - Oe ? innerWidth - Oe - Re : 0, true);
      });
      return () => cancelAnimationFrame(X);
    });
    const Hn = re(() => {
      var _a3;
      return l(R) && l(R) !== jt ? ((_a3 = hn(l(T), l(R))) == null ? void 0 : _a3.about) ?? "" : "";
    }), Vn = re(() => l(Hn) || (l(R) ? "" : l(T).note ?? ""));
    function ar(U) {
      var _a3;
      const X = hn(l(T), U);
      !o() || !X || X.disabled || ((X.info || X.readout) && !X.submenu ? Ue(U) : (_a3 = e.onchoose) == null ? void 0 : _a3.call(e, U, X));
    }
    function _r(U) {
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
      }[U.anchor], Ee = {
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
      }[U.justify], Ve = U.flow === "up" || U.flow === "down" ? {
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
        translate: `${X[0]} ${Ee[0]}`,
        origin: `${X[1]} ${Ee[1]}`,
        align: Ve
      };
    }
    const Wr = (U) => (U ?? "").replace(/\s*\n\s*/g, " "), wn = (U) => U ? U.submenu ? ", submenu" : U.info || U.readout ? ", information" : U.disabled ? ", unavailable" : U.radio || U.checked !== void 0 ? U.checked ? ", checked" : ", not checked" : "" : "";
    let lr = G("");
    function Ue(U) {
      var _a3;
      const X = hn(l(T), U), Ee = [
        Wr(X == null ? void 0 : X.label),
        X == null ? void 0 : X.about
      ].filter(Boolean).join(". ");
      N(lr, l(lr) === Ee ? `${Ee} ` : Ee, true), (_a3 = e.onread) == null ? void 0 : _a3.call(e, U, X);
    }
    var zr = gn(), Hr = vt(zr);
    {
      var kr = (U) => {
        const X = re(() => l(ne) ?? e.at);
        var Ee = ty();
        let Oe;
        var Ve = L(Ee), Re = L(Ve), it = L(Re), et = L(it);
        _t(et, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var Et = O(et);
        _t(Et, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var Yt = O(Et);
        _t(Yt, "", {}, {
          "stop-color": "var(--pie-shadow)"
        }), M(it), M(Re);
        var sn = O(Re);
        {
          var xn = (Ne) => {
            var Ae = Yv();
            he(() => {
              ae(Ae, "r", l(Me)), ae(Ae, "fill", `url(#${W})`);
            }), q(Ne, Ae);
          };
          Ie(sn, (Ne) => {
            l(_e) || Ne(xn);
          });
        }
        var It = O(sn);
        {
          var Ut = (Ne) => {
            var Ae = gn(), $e = vt(Ae);
            Ze($e, 17, () => l(T).shape.slices, (wt) => wt.id, (wt, $t) => {
              const Tr = re(() => l(T).items[l($t).id]);
              var In = qv();
              he((Ln) => {
                var _a3;
                ae(In, "d", Ln), ae(In, "data-slot", l($t).id), ft(In, 0, Er([
                  "hit",
                  {
                    off: !l(Tr) || l($t).enabled === false || ((_a3 = l(Tr)) == null ? void 0 : _a3.disabled)
                  }
                ]), "svelte-aa7qmt");
              }, [
                () => cc(l(T).shape, l($t), l(ie))
              ]), ye("click", In, () => ar(l($t).id)), q(wt, In);
            }), q(Ne, Ae);
          };
          Ie(It, (Ne) => {
            o() && !l(_e) && Ne(Ut);
          });
        }
        var Rt = O(It);
        {
          var g = (Ne) => {
            var Ae = jv();
            he(($e) => ae(Ae, "d", $e), [
              () => cc(l(T).shape, l(se), l(Te))
            ]), q(Ne, Ae);
          };
          Ie(Rt, (Ne) => {
            l(se) && !l(_e) && Ne(g);
          });
        }
        var Lt = O(Rt);
        Ze(Lt, 17, () => l(_e) ? [] : l(z), xs, (Ne, Ae) => {
          const $e = re(() => V(l(Ae), l(le))), wt = re(() => V(l(Ae), l(Te)));
          var $t = Xv();
          he(() => {
            ae($t, "x1", l($e).x), ae($t, "y1", l($e).y), ae($t, "x2", l(wt).x), ae($t, "y2", l(wt).y);
          }), q(Ne, $t);
        });
        var xr = O(Lt);
        Ze(xr, 17, () => l(Qe), xs, (Ne, Ae) => {
          var $e = Gv();
          he(() => {
            ae($e, "x1", l(Ae).x1), ae($e, "y1", l(Ae).y1), ae($e, "x2", l(Ae).x2), ae($e, "y2", l(Ae).y2), ft($e, 0, Er([
              "notch",
              {
                passed: l(Ae).passed
              }
            ]), "svelte-aa7qmt");
          }), q(Ne, $e);
        });
        var Vr = O(xr);
        {
          var un = (Ne) => {
            var Ae = Kv();
            he(() => {
              ae(Ae, "x1", l(vn).a.x), ae(Ae, "y1", l(vn).a.y), ae(Ae, "x2", l(vn).b.x), ae(Ae, "y2", l(vn).b.y);
            }), q(Ne, Ae);
          };
          Ie(Vr, (Ne) => {
            l(vn) && Ne(un);
          });
        }
        var cr = O(Vr), I = O(cr);
        {
          var oe = (Ne) => {
            var Ae = Jv(), $e = vt(Ae), wt = O($e);
            he(() => {
              ae($e, "cx", l(ke).x - l(X).x), ae($e, "cy", l(ke).y - l(X).y), ae(wt, "cx", l(ke).x - l(X).x), ae(wt, "cy", l(ke).y - l(X).y);
            }), q(Ne, Ae);
          };
          Ie(I, (Ne) => {
            l(ke) && Ne(oe);
          });
        }
        M(Ve);
        var Ce = O(Ve, 2);
        Ze(Ce, 17, () => l(T).shape.slices, (Ne) => Ne.id, (Ne, Ae) => {
          const $e = re(() => l(T).items[l(Ae).id]);
          var wt = gn(), $t = vt(wt);
          {
            var Tr = (In) => {
              const Ln = re(() => {
                var _a3;
                return Nv(l(Ae).direction, l(pe), (_a3 = l(T).labels) == null ? void 0 : _a3.rotate, {
                  ...k(),
                  ...l(T).labels,
                  ...l($e).layout
                });
              }), Yr = re(() => _r(l(Ln)));
              var ur = Zv();
              let es;
              var ts = L(ur);
              {
                var ho = (Yn) => {
                  t(Yn, () => l($e), () => l(Ae).id, () => false);
                };
                Ie(ts, (Yn) => {
                  l($e).label && Yn(ho);
                });
              }
              var po = O(ts, 2);
              Ze(po, 17, () => l($e).list ?? [], xs, (Yn, qr, ns) => {
                t(Yn, () => l(qr), () => `${l(Ae).id}.${ns}`, () => true);
              }), M(ur), he(() => {
                ft(ur, 1, Er([
                  "group",
                  `flow-${l(Ln).flow}`
                ]), "svelte-aa7qmt"), es = _t(ur, "", es, {
                  left: `${l(Ln).x ?? ""}px`,
                  top: `${l(Ln).y ?? ""}px`,
                  translate: l(Yr).translate,
                  "transform-origin": l(Yr).origin,
                  "align-items": l(_e) ? "stretch" : l(Yr).align,
                  transform: l(Ln).rotate ? `rotate(${l(Ln).rotate}deg)` : void 0
                });
              }), q(In, ur);
            };
            Ie($t, (In) => {
              var _a3;
              l($e) && (l($e).label || ((_a3 = l($e).list) == null ? void 0 : _a3.length)) && In(Tr);
            });
          }
          q(Ne, wt);
        });
        var qe = O(Ce, 2);
        {
          var st = (Ne) => {
            var Ae = Qv();
            let $e;
            var wt = L(Ae, true);
            M(Ae), he(() => {
              $e = _t(Ae, "", $e, {
                "--t": `${l(ce).top - l(be)}px`
              }), ue(wt, l(T).label);
            }), q(Ne, Ae);
          };
          Ie(qe, (Ne) => {
            b() && l(T).label && Ne(st);
          });
        }
        var Pe = O(qe, 2);
        {
          var tn = (Ne) => {
            var Ae = ey();
            let $e;
            var wt = L(Ae, true);
            M(Ae), Xt(Ae, ($t) => N(Cn, $t), () => l(Cn)), he(() => {
              ft(Ae, 1, Er([
                "about",
                {
                  note: !l(Hn)
                }
              ]), "svelte-aa7qmt"), $e = _t(Ae, "", $e, {
                "--d": `${l(ce).bottom + l(be)}px`,
                "--dw": "416px",
                "--dh": "96px",
                "--ds": `${l(yn) ?? ""}px`
              }), ue(wt, l(Vn));
            }), q(Ne, Ae);
          };
          Ie(Pe, (Ne) => {
            w() && l(Vn) && Ne(tn);
          });
        }
        var je = O(Pe, 2), Ct = L(je, true);
        M(je);
        var tt = O(je, 2), qt = L(tt, true);
        M(tt), M(Ee), Xt(Ee, (Ne) => N(J, Ne), () => l(J)), he((Ne, Ae) => {
          ft(Ee, 1, Er([
            "pie",
            {
              pinned: o(),
              linear: l(_e)
            }
          ]), "svelte-aa7qmt"), Oe = _t(Ee, Ne, Oe, {
            left: `${l(X).x ?? ""}px`,
            top: `${l(X).y ?? ""}px`
          }), ae(Ee, "aria-label", l(T).label ?? "Pie menu"), ae(it, "id", W), ae(it, "r", l(Me)), ae(et, "stop-opacity", l(we)), ae(Et, "offset", l(me) / l(Me)), ae(Et, "stop-opacity", l(we)), ae(cr, "r", l(_e) ? 0 : l(le)), ft(cr, 0, Er([
            "center",
            {
              current: l(R) === jt,
              target: l(T).shape.center.target
            }
          ]), "svelte-aa7qmt"), ue(Ct, Ae), ue(qt, l(lr));
        }, [
          () => fc({
            ...e.colors,
            ...l(T).colors
          }),
          () => l(R) === jt ? "Centre" : l(R) ? `${Wr(kn(hn(l(T), l(R)), l(R)))}${wn(hn(l(T), l(R)))}${l(Hn) ? `. ${l(Hn)}` : ""}` : ""
        ]), q(U, Ee);
      };
      Ie(Hr, (U) => {
        e.at && l(B) && U(kr);
      });
    }
    q(n, zr), dt();
  }
  Dt([
    "click"
  ]);
  var ny = Wn('<rect height="1"></rect>'), ry = Wn('<svg class="svg-pointer svelte-psqoir" data-part="pointer" aria-hidden="true" shape-rendering="crispEdges"></svg>');
  function iy(n, e) {
    ut(e, true);
    let t = lt(e, "hotX", 3, 0), r = lt(e, "hotY", 3, 0), i = lt(e, "at", 19, () => ({
      x: 0,
      y: 0
    })), o = lt(e, "scale", 3, 1), c = lt(e, "dark", 3, "#000"), d = lt(e, "light", 3, "#fff"), p = G(kt(i().x)), f = G(kt(i().y));
    const b = re(() => {
      const m = [];
      return e.rows.forEach((S, P) => {
        let T = 0;
        for (; T < S.length; ) {
          const $ = S[T];
          if ($ !== "X" && $ !== ".") {
            T++;
            continue;
          }
          let E = T;
          for (; E < S.length && S[E] === $; ) E++;
          m.push({
            x: T,
            y: P,
            w: E - T,
            dark: $ === "X"
          }), T = E;
        }
      }), m;
    }), w = re(() => Math.max(...e.rows.map((m) => m.length)));
    function y(m) {
      N(p, m.clientX, true), N(f, m.clientY, true);
    }
    var x = ry();
    Bn("pointermove", di, y), Bn("pointerdown", di, y);
    let k;
    Ze(x, 21, () => l(b), xs, (m, S) => {
      var P = ny();
      he(() => {
        ae(P, "x", l(S).x), ae(P, "y", l(S).y), ae(P, "width", l(S).w), ae(P, "fill", l(S).dark ? c() : d());
      }), q(m, P);
    }), M(x), he(() => {
      ae(x, "width", l(w) * o()), ae(x, "height", e.rows.length * o()), ae(x, "viewBox", `0 0 ${l(w) ?? ""} ${e.rows.length ?? ""}`), k = _t(x, "", k, {
        left: `${l(p) - t() * o()}px`,
        top: `${l(f) - r() * o()}px`
      });
    }), q(n, x), dt();
  }
  function fr(n) {
    const e = Yi[n];
    return {
      label: e.label,
      about: e.disabled ? `${e.label}: not yet` : `${e.label}, ${Ga(e)}`,
      action: n,
      ...e.disabled ? {
        disabled: true
      } : {}
    };
  }
  const jo = (n) => ((90 - n) % 360 + 360) % 360;
  function sy() {
    const n = As({
      count: 6,
      first: jo(270),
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
    ].map(fr)), e = As({
      count: 6,
      first: jo(270),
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
    return As({
      count: 8,
      first: jo(0),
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
  const Bu = [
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
  let Dr = null, ir = G(false), qi = G(0);
  function ji() {
    var _a3;
    return ((_a3 = j.attachedSimulator) == null ? void 0 : _a3.micropolis) ?? null;
  }
  function ly() {
    j.budgetRevision, j.totalFunds, j.cityTax;
    const n = ji(), e = (p) => {
      if (!n) return {
        percent: 1,
        requested: 0,
        granted: 0
      };
      const f = n[`${p}Percent`], b = Number(n[`${p}Fund`]);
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
      previous: c - (l(ir) ? d : 0),
      current: c,
      auto: (n == null ? void 0 : n.autoBudget) ?? true,
      waiting: l(ir)
    };
  }
  function $u(n) {
    ji() && (j.poke.setCityTax(Math.max(0, Math.min(20, Math.round(n)))), gt(qi));
  }
  function Wu(n, e) {
    const t = ji();
    t && (t.setFundingPercent(oy[n], Math.max(0, Math.min(1, e))), gt(qi));
  }
  function cy(n) {
    ji() && (j.poke.setAutoBudget(n), gt(qi));
  }
  function uy() {
    const n = j.attachedSimulator;
    n && Dr && !Dr.wasPaused && n.setPaused(false), j.syncFromEngine();
  }
  function zu() {
    l(ir) && (N(ir, false), j.clearBudgetModalRequest(), uy(), Dr = null, gt(qi));
  }
  function dy() {
    if (!(!l(ir) || !Dr)) {
      $u(Dr.tax);
      for (const n of Bu) Wu(n, Dr.percents[n]);
      zu();
    }
  }
  function fy() {
    const n = ji(), e = j.attachedSimulator;
    !n || !e || (l(ir) || (Dr = {
      tax: n.cityTax,
      percents: {
        road: n.roadPercent,
        police: n.policePercent,
        fire: n.firePercent
      },
      wasPaused: e.paused
    }), N(ir, true), queueMicrotask(() => {
      l(ir) && (e.setPaused(true), j.syncFromEngine());
    }), gt(qi));
  }
  function hy() {
    return j.registerBudgetWait(fy), () => j.registerBudgetWait(null);
  }
  function py() {
    return l(ir);
  }
  const my = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  }), Hu = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  }), gr = (n) => (n < 0 ? "-$" : "$") + my.format(Math.abs(n)), Pa = (n) => Hu.format(n), hc = (n) => (n > 0 ? "+" : "") + Hu.format(n), gy = [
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
  ], tl = (n, e) => `${gy[n] ?? ""} ${e}`;
  var vy = ee('<p class="waiting svelte-16u5g1o" role="status">The year is waiting for its budget.</p>'), yy = ee('<div class="service indent svelte-16u5g1o"><label class="slider svelte-16u5g1o"><span class="name svelte-16u5g1o"> </span> <input type="range" min="0" max="100" step="1" class="svelte-16u5g1o"/> <span class="num svelte-16u5g1o"> </span></label> <div class="detail svelte-16u5g1o"> </div></div>'), wy = ee('<button type="button" class="svelte-16u5g1o">Cancel</button>'), by = ee('<div data-panel-body="budget"><!> <section class="group"><h3 class="group-title">Taxes</h3> <label class="slider indent svelte-16u5g1o"><span class="name svelte-16u5g1o">Tax rate:</span> <input type="range" min="0" max="20" step="1" class="svelte-16u5g1o"/> <span class="num svelte-16u5g1o"> </span></label></section> <section class="group"><h3 class="group-title">Funding</h3> <!></section> <section class="group"><h3 class="group-title">This year</h3> <dl class="rows"><dt>Taxes collected</dt> <dd> </dd> <dt>Cash flow</dt> <dd> </dd> <dt>Previous funds</dt> <dd> </dd> <dt>Current funds</dt> <dd> </dd></dl></section> <div class="controls svelte-16u5g1o"><label class="check svelte-16u5g1o"><input type="checkbox"/> Auto-budget</label> <label class="check svelte-16u5g1o"><input type="checkbox"/> Pause</label></div> <div class="actions svelte-16u5g1o"><!> <button type="button" class="continue svelte-16u5g1o"> </button></div></div>');
  function Sy(n, e) {
    ut(e, true);
    const t = re(ly), r = re(() => j.simPaused), i = () => void Mt.dispatch("sim.toggle-pause", {
      source: "panel"
    });
    function o() {
      l(t).waiting && zu(), j.simPaused && i();
    }
    var c = by(), d = L(c);
    {
      var p = (ce) => {
        var V = vy();
        q(ce, V);
      };
      Ie(d, (ce) => {
        l(t).waiting && ce(p);
      });
    }
    var f = O(d, 2), b = O(L(f), 2), w = O(L(b), 2);
    Bt(w);
    var y = O(w, 2), x = L(y);
    M(y), M(b), M(f);
    var k = O(f, 2), m = O(L(k), 2);
    Ze(m, 16, () => Bu, (ce) => ce, (ce, V) => {
      const z = re(() => l(t)[V]);
      var se = yy(), W = L(se), Q = L(W), ve = L(Q);
      M(Q);
      var te = O(Q, 2);
      Bt(te);
      var Be = O(te, 2), Fe = L(Be);
      M(Be), M(W);
      var Ge = O(W, 2), ze = L(Ge);
      M(Ge), M(se), he((He, Y, ne, ke) => {
        ue(ve, `${ay[V] ?? ""}:`), Ur(te, He), ue(Fe, `${Y ?? ""}%`), ue(ze, `${ne ?? ""} of ${ke ?? ""} requested`);
      }, [
        () => Math.round(l(z).percent * 100),
        () => Math.round(l(z).percent * 100),
        () => gr(l(z).granted),
        () => gr(l(z).requested)
      ]), ye("input", te, (He) => Wu(V, Number(He.currentTarget.value) / 100)), q(ce, se);
    }), M(k);
    var S = O(k, 2), P = O(L(S), 2), T = O(L(P), 2), $ = L(T, true);
    M(T);
    var E = O(T, 4);
    let R;
    var B = L(E, true);
    M(E);
    var Z = O(E, 4), F = L(Z, true);
    M(Z);
    var H = O(Z, 4), J = L(H, true);
    M(H), M(P), M(S);
    var pe = O(S, 2), ie = L(pe), le = L(ie);
    Bt(le), bn(), M(ie);
    var Te = O(ie, 2), me = L(Te);
    Bt(me), bn(), M(Te), M(pe);
    var Me = O(pe, 2), we = L(Me);
    {
      var be = (ce) => {
        var V = wy();
        ye("click", V, function(...z) {
          dy == null ? void 0 : dy.apply(this, z);
        }), q(ce, V);
      };
      Ie(we, (ce) => {
        l(t).waiting && ce(be);
      });
    }
    var _e = O(we, 2), Le = L(_e, true);
    M(_e), M(Me), M(c), he((ce, V, z, se) => {
      Ur(w, l(t).tax), ue(x, `${l(t).tax ?? ""}%`), ue($, ce), R = ft(E, 1, "", null, R, {
        negative: l(t).cashFlow < 0,
        positive: l(t).cashFlow > 0
      }), ue(B, V), ue(F, z), ue(J, se), Sn(le, l(t).auto), Sn(me, l(r)), _e.disabled = !l(r) && !l(t).waiting, ue(Le, l(t).waiting ? "Accept and continue" : "Continue");
    }, [
      () => gr(l(t).collected),
      () => gr(l(t).cashFlow),
      () => gr(l(t).previous),
      () => gr(l(t).current)
    ]), ye("input", w, (ce) => $u(Number(ce.currentTarget.value))), ye("change", le, (ce) => cy(ce.currentTarget.checked)), ye("change", me, i), ye("click", _e, o), q(n, c), dt();
  }
  Dt([
    "input",
    "change",
    "click"
  ]);
  const ai = "/tmp/micropolis-scratch.cty";
  function Vu(n) {
    const e = n.FS;
    if (!e) throw new Error("the engine was built without its file system exported (makefile EXPORTED_RUNTIME_METHODS)");
    try {
      e.mkdir("/tmp");
    } catch {
    }
    return e;
  }
  function Ma(n, e) {
    const t = Vu(n);
    if (!e.saveFile(ai)) throw new Error("the engine could not save the city");
    const r = t.readFile(ai).slice();
    return t.unlink(ai), r;
  }
  function Ra(n, e, t) {
    const r = Vu(n);
    r.writeFile(ai, t);
    const i = e.loadCity(ai);
    return r.unlink(ai), i;
  }
  const _y = "micropolis", Ys = "cities";
  function ky() {
    return new Promise((n, e) => {
      const t = indexedDB.open(_y, 1);
      t.onupgradeneeded = () => {
        t.result.objectStoreNames.contains(Ys) || t.result.createObjectStore(Ys, {
          keyPath: "id"
        });
      }, t.onsuccess = () => n(t.result), t.onerror = () => e(t.error);
    });
  }
  async function ro(n, e) {
    const t = await ky();
    try {
      return await new Promise((r, i) => {
        const o = e(t.transaction(Ys, n).objectStore(Ys));
        o.onsuccess = () => r(o.result), o.onerror = () => i(o.error);
      });
    } finally {
      t.close();
    }
  }
  async function xy() {
    return (await ro("readonly", (e) => e.getAll())).map(({ bytes: e, ...t }) => t).sort((e, t) => t.savedAt - e.savedAt);
  }
  async function Ty(n) {
    const e = {
      ...n,
      id: n.id ?? crypto.randomUUID(),
      savedAt: Date.now()
    };
    await ro("readwrite", (i) => i.put(e));
    const { bytes: t, ...r } = e;
    return r;
  }
  async function pc(n) {
    return ro("readonly", (e) => e.get(n));
  }
  async function Ey(n) {
    await ro("readwrite", (e) => e.delete(n));
  }
  function mc(n, e) {
    const t = URL.createObjectURL(new Blob([
      n
    ], {
      type: "application/octet-stream"
    })), r = document.createElement("a");
    r.href = t, r.download = e, r.click(), setTimeout(() => URL.revokeObjectURL(t), 1e3);
  }
  const gc = (n) => `${n.trim().replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "city"}.cty`;
  var Ay = ee('<li class="svelte-1m9rd6u"><button type="button" class="open svelte-1m9rd6u"><span class="city-name svelte-1m9rd6u"> </span> <span class="facts svelte-1m9rd6u"> </span></button> <span class="actions svelte-1m9rd6u"><button type="button" class="svelte-1m9rd6u">\u2913</button> <button type="button" class="svelte-1m9rd6u">\xD7</button></span></li>'), Py = ee('<ul class="saved svelte-1m9rd6u"></ul>'), My = ee('<p class="none">No cities saved yet.</p>'), Ry = ee("<option> </option>"), Cy = ee("<option> </option>"), Iy = ee('<option>Load scenario or city\u2026</option><optgroup label="Scenarios"></optgroup><hr/><optgroup label="Cities"></optgroup>', 1), Ly = ee('<p class="note svelte-1m9rd6u" role="status"> </p>'), Oy = ee('<div data-panel-body="city"><section class="group"><h3 class="group-title">This city</h3> <div class="indent stack svelte-1m9rd6u"><label class="name-row svelte-1m9rd6u"><span>Name:</span> <input type="text" class="svelte-1m9rd6u"/></label> <div class="buttons svelte-1m9rd6u"><button type="button" class="primary svelte-1m9rd6u">Save in browser</button> <button type="button" class="svelte-1m9rd6u">Download</button> <button type="button" class="svelte-1m9rd6u">Open file\u2026</button></div> <input type="file" accept=".cty,application/octet-stream" hidden=""/></div></section> <section class="group"><h3 class="group-title">Saved in this browser</h3> <!></section> <section class="group"><h3 class="group-title">Start over</h3> <div class="indent stack svelte-1m9rd6u"><select aria-label="Load scenario or city" class="svelte-1m9rd6u"><!></select> <button type="button" class="svelte-1m9rd6u">New random city</button></div></section> <!></div>');
  function Fy(n, e) {
    ut(e, true);
    let t = G(kt([])), r = G(""), i = G(null), o = G(null), c = G("");
    const d = () => j.attachedSimulator, p = re(() => {
      var _a3;
      return (((_a3 = d()) == null ? void 0 : _a3.cityFileNames) ?? []).map((W) => {
        const Q = W.split("/").pop().replace(/\.cty$/, ""), ve = Q.startsWith("scenario_"), te = Q.replace(/^scenario_/, "").replace(/_/g, " ").replace(/\b\w/g, (Be) => Be.toUpperCase());
        return {
          path: W,
          name: te,
          scenario: ve
        };
      }).sort((W, Q) => Number(Q.scenario) - Number(W.scenario) || W.name.localeCompare(Q.name));
    }), f = re(() => l(p).filter((W) => W.scenario)), b = re(() => l(p).filter((W) => !W.scenario));
    async function w() {
      try {
        N(t, await xy(), true);
      } catch {
        N(i, "This browser will not keep cities.");
      }
    }
    Sr(() => {
      w(), N(r, j.cityName || "", true);
    });
    function y(W, Q) {
      const ve = d();
      ve && (Q && ve.micropolis && ve.micropolis.setCityName(Q), ve.syncMapViews(), ve.render(), j.syncFromEngine(), j.poke.bumpMap(), N(r, j.cityName || l(r), true), N(i, `Loaded ${W}.`));
    }
    async function x() {
      const W = d();
      if (!(W == null ? void 0 : W.micropolis) || !W.micropolisengine) return;
      const Q = W.micropolis, ve = l(r).trim() || j.cityName || "My City";
      await Ty({
        name: ve,
        year: j.cityYear,
        month: j.cityMonth,
        population: Number(Q.cityPop),
        funds: Number(Q.totalFunds),
        bytes: Ma(W.micropolisengine, Q)
      }), N(i, `Saved ${ve} in this browser.`), await w();
    }
    async function k(W) {
      const Q = d(), ve = await pc(W);
      !(Q == null ? void 0 : Q.micropolis) || !Q.micropolisengine || !ve || (Ra(Q.micropolisengine, Q.micropolis, ve.bytes) ? y(ve.name, ve.name) : N(i, `Could not load ${ve.name}.`));
    }
    async function m(W) {
      const Q = await pc(W);
      Q && mc(Q.bytes, gc(Q.name));
    }
    async function S(W) {
      await Ey(W), await w();
    }
    function P() {
      const W = d();
      !(W == null ? void 0 : W.micropolis) || !W.micropolisengine || mc(Ma(W.micropolisengine, W.micropolis), gc(l(r) || j.cityName || "city"));
    }
    async function T(W) {
      const Q = d();
      if (!W || !(Q == null ? void 0 : Q.micropolis) || !Q.micropolisengine) return;
      const ve = new Uint8Array(await W.arrayBuffer());
      Ra(Q.micropolisengine, Q.micropolis, ve) ? y(W.name, W.name.replace(/\.cty$/i, "").replace(/[_-]+/g, " ")) : N(i, `${W.name} is not a city file.`);
    }
    function $(W) {
      const Q = d();
      if (!(Q == null ? void 0 : Q.micropolis) || !W) return;
      const ve = l(p).find((Be) => Be.path === W), te = ve ? ve.scenario ? `the ${ve.name} scenario` : ve.name : W;
      Q.micropolis.loadCity(W) ? y(te, ve == null ? void 0 : ve.name) : N(i, `Could not load ${W}.`), N(c, "");
    }
    async function E() {
      await Mt.dispatch("city.generate-random", {
        source: "panel"
      }), y("a new random city");
    }
    var R = Oy(), B = L(R), Z = O(L(B), 2), F = L(Z), H = O(L(F), 2);
    Bt(H), M(F);
    var J = O(F, 2), pe = L(J), ie = O(pe, 2), le = O(ie, 2);
    M(J);
    var Te = O(J, 2);
    Xt(Te, (W) => N(o, W), () => l(o)), M(Z), M(B);
    var me = O(B, 2), Me = O(L(me), 2);
    {
      var we = (W) => {
        var Q = Py();
        Ze(Q, 21, () => l(t), (ve) => ve.id, (ve, te) => {
          var Be = Ay(), Fe = L(Be), Ge = L(Fe), ze = L(Ge, true);
          M(Ge);
          var He = O(Ge, 2), Y = L(He);
          M(He), M(Fe);
          var ne = O(Fe, 2), ke = L(ne), Ye = O(ke, 2);
          M(ne), M(Be), he((Xe, ge, Je) => {
            ae(Fe, "title", `Load ${l(te).name ?? ""}`), ue(ze, l(te).name), ue(Y, `${Xe ?? ""} \xB7 pop. ${ge ?? ""} \xB7 ${Je ?? ""}`), ae(ke, "title", `Download ${l(te).name ?? ""}`), ae(ke, "aria-label", `Download ${l(te).name ?? ""}`), ae(Ye, "title", `Forget ${l(te).name ?? ""}`), ae(Ye, "aria-label", `Forget ${l(te).name ?? ""}`);
          }, [
            () => tl(l(te).month, l(te).year),
            () => Pa(l(te).population),
            () => gr(l(te).funds)
          ]), ye("click", Fe, () => k(l(te).id)), ye("click", ke, () => m(l(te).id)), ye("click", Ye, () => S(l(te).id)), q(ve, Be);
        }), M(Q), q(W, Q);
      }, be = (W) => {
        var Q = My();
        q(W, Q);
      };
      Ie(Me, (W) => {
        l(t).length ? W(we) : W(be, -1);
      });
    }
    M(me);
    var _e = O(me, 2), Le = O(L(_e), 2), ce = L(Le);
    Dh(ce, () => {
      var W = L(ce), Q = Iy(), ve = vt(Q);
      ve.value = ve.__value = "";
      var te = O(ve);
      Ze(te, 21, () => l(f), (Fe) => Fe.path, (Fe, Ge) => {
        var ze = Ry(), He = L(ze, true);
        M(ze);
        var Y = {};
        he(() => {
          ue(He, l(Ge).name), Y !== (Y = l(Ge).path) && (ze.value = (ze.__value = l(Ge).path) ?? "");
        }), q(Fe, ze);
      }), M(te);
      var Be = O(te, 2);
      Ze(Be, 21, () => l(b), (Fe) => Fe.path, (Fe, Ge) => {
        var ze = Cy(), He = L(ze, true);
        M(ze);
        var Y = {};
        he(() => {
          ue(He, l(Ge).name), Y !== (Y = l(Ge).path) && (ze.value = (ze.__value = l(Ge).path) ?? "");
        }), q(Fe, ze);
      }), M(Be), q(W, Q);
    });
    var V = O(ce, 2);
    M(Le), M(_e);
    var z = O(_e, 2);
    {
      var se = (W) => {
        var Q = Ly(), ve = L(Q, true);
        M(Q), he(() => ue(ve, l(i))), q(W, Q);
      };
      Ie(z, (W) => {
        l(i) && W(se);
      });
    }
    M(R), he(() => ae(H, "placeholder", j.cityName || "My City")), Uh(H, () => l(r), (W) => N(r, W)), ye("click", pe, x), ye("click", ie, P), ye("click", le, () => {
      var _a3;
      return (_a3 = l(o)) == null ? void 0 : _a3.click();
    }), ye("change", Te, (W) => {
      var _a3;
      return T((_a3 = W.currentTarget.files) == null ? void 0 : _a3[0]);
    }), ye("change", ce, () => $(l(c))), Xc(ce, () => l(c), (W) => N(c, W)), ye("click", V, E), q(n, R), dt();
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
  }, Dy = (n) => Ny[n.index] ?? null, Yu = (n) => n.important || qh.has(n.index), Uy = (n) => Jc.has(n.index), Ai = () => j.messageLog.filter(Yu), hr = kt({
    at: null
  }), En = {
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
  }, qu = [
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
  ], By = (n) => typeof n == "string" && qu.includes(n), ju = "micropolis-stack", Ca = 220, $y = 640;
  function Ia() {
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
    const e = Ia();
    if (!n || typeof n != "object") return e;
    const t = n;
    if (t.format !== "micropolis-stack") return e;
    const r = /* @__PURE__ */ new Set(), i = [];
    for (const o of Array.isArray(t.entries) ? t.entries : []) {
      if (!o || !By(o.panel) || r.has(o.panel)) continue;
      r.add(o.panel);
      const c = typeof o.height == "number" ? Gu(o.height) : void 0;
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
      width: typeof t.width == "number" ? Xu(t.width) : e.width,
      entries: i
    };
  }
  const Xu = (n) => Math.round(Math.max(Ca, Math.min($y, n))), zy = 40, Hy = 2e3, Gu = (n) => Math.round(Math.max(zy, Math.min(Hy, n)));
  function Vy() {
    var _a3;
    try {
      const n = (_a3 = globalThis.localStorage) == null ? void 0 : _a3.getItem(ju);
      return n ? Wy(JSON.parse(n)) : Ia();
    } catch {
      return Ia();
    }
  }
  const at = kt(Vy()), qs = kt({
    panel: null,
    at: 0
  });
  function gi() {
    var _a3;
    try {
      (_a3 = globalThis.localStorage) == null ? void 0 : _a3.setItem(ju, JSON.stringify(at));
    } catch {
    }
  }
  function nl(n) {
    return at.entries.find((e) => e.panel === n);
  }
  function js(n, e) {
    const t = nl(n);
    t && (t.open = e, gi());
  }
  function Yy(n) {
    const e = nl(n);
    e && js(n, !e.open);
  }
  function La(n, e) {
    const t = at.entries.findIndex((r) => r.panel === n);
    if (t < 0) return -1;
    for (let r = t + e; r >= 0 && r < at.entries.length; r += e) if (at.entries[r].open) return r;
    return -1;
  }
  function vc(n, e) {
    const t = at.entries.findIndex((o) => o.panel === n), r = La(n, e);
    if (t < 0 || r < 0) return;
    const [i] = at.entries.splice(t, 1);
    at.entries.splice(r, 0, i), gi();
  }
  function Xo(n, e) {
    const t = nl(n);
    t && (e === null ? delete t.height : t.height = Gu(e), gi());
  }
  function yc(n, e) {
    const t = at.entries.findIndex((i) => i.panel === n);
    if (t < 0) return;
    const [r] = at.entries.splice(t, 1);
    e === "top" ? at.entries.unshift(r) : at.entries.push(r), gi();
  }
  function vs(n) {
    at.shown = n, gi();
  }
  function wc(n) {
    at.width = Xu(n), gi();
  }
  function zi(n) {
    at.shown = true, js(n, true), qs.panel = n, qs.at = Date.now();
  }
  var qy = ee('<button type="button" class="svelte-1dqtq2z"> </button>'), jy = ee('<div data-panel-body="disasters"><section class="group"><h3 class="group-title">Do not click!</h3> <div class="indent buttons svelte-1dqtq2z"></div></section> <label class="check svelte-1dqtq2z"><input type="checkbox"/> Disasters also happen on their own</label></div>');
  function Xy(n, e) {
    ut(e, true);
    const t = re(() => {
      var _a3;
      j.optionsRevision;
      const w = (_a3 = j.attachedSimulator) == null ? void 0 : _a3.micropolis;
      return w ? Tu.disasters.get(w) : false;
    }), r = {
      monster: 21,
      tornado: 22
    };
    async function i(w) {
      var _a3;
      const y = await Mt.dispatch(`disaster.${w}`, {
        source: "panel"
      });
      if (y.handled !== false) {
        const x = j.messageX, k = j.messageY;
        x >= 0 && k >= 0 && j.panMapTo(x, k, true), zi("notice");
        return;
      }
      if ((_a3 = y.data) == null ? void 0 : _a3.busy) {
        fm(), r[w] !== void 0 && En.show(r[w]) && zi("notice"), St.setLastToolFeedback(y.message ?? null);
        return;
      }
      y.message && (mu(), St.setLastToolFeedback(y.message));
    }
    async function o(w) {
      await Mt.dispatch("options.set", {
        source: "panel",
        args: {
          option: "disasters",
          on: w
        }
      }), j.bumpOptions();
    }
    var c = jy(), d = L(c), p = O(L(d), 2);
    Ze(p, 21, () => Au, (w) => w.id, (w, y) => {
      var x = qy(), k = L(x, true);
      M(x), he(() => ue(k, l(y).label)), ye("click", x, () => i(l(y).id)), q(w, x);
    }), M(p), M(d);
    var f = O(d, 2), b = L(f);
    Bt(b), bn(), M(f), M(c), he(() => Sn(b, l(t))), ye("change", b, (w) => o(w.currentTarget.checked)), q(n, c), dt();
  }
  Dt([
    "click",
    "change"
  ]);
  var Gy = ee('<label class="check svelte-1kbrrw1"><input type="checkbox"/> <span> </span></label>'), Ky = ee("<option> </option>"), Jy = ee('<label class="check svelte-1kbrrw1"><input type="radio" name="game-level"/> </label>'), Zy = ee('<div data-panel-body="options"><section class="group"><h3 class="group-title">Options</h3> <div class="indent list svelte-1kbrrw1"></div></section> <section class="group"><h3 class="group-title">Tile set</h3> <div class="indent"><select aria-label="Tile set" class="svelte-1kbrrw1"></select> <span class="keys svelte-1kbrrw1"><kbd class="svelte-1kbrrw1">-</kbd> <kbd class="svelte-1kbrrw1">=</kbd></span></div></section> <section class="group"><h3 class="group-title">Game level</h3> <div class="indent levels svelte-1kbrrw1" role="radiogroup" aria-label="Game level"></div></section></div>');
  function Qy(n, e) {
    ut(e, true);
    const t = re(() => {
      var _a3;
      j.optionsRevision, j.gameLevel;
      const k = (_a3 = j.attachedSimulator) == null ? void 0 : _a3.micropolis;
      return {
        on: Object.fromEntries(zs.map((m) => [
          m.id,
          k ? m.get(k) : false
        ])),
        level: j.gameLevel
      };
    });
    async function r(k, m) {
      await Mt.dispatch("options.set", {
        source: "panel",
        args: {
          option: k,
          on: m
        }
      }), j.bumpOptions();
    }
    async function i(k) {
      await Mt.dispatch("options.level", {
        source: "panel",
        args: {
          level: k.toLowerCase()
        }
      }), j.syncFromEngine();
    }
    var o = Zy(), c = L(o), d = O(L(c), 2);
    Ze(d, 21, () => zs, (k) => k.id, (k, m) => {
      var S = Gy(), P = L(S);
      Bt(P);
      var T = O(P, 2), $ = L(T, true);
      M(T), M(S), he(() => {
        ae(S, "title", l(m).about), Sn(P, l(t).on[l(m).id]), ue($, l(m).label);
      }), ye("change", P, (E) => r(l(m).id, E.currentTarget.checked)), q(k, S);
    }), M(d), M(c);
    var p = O(c, 2), f = O(L(p), 2), b = L(f);
    Ze(b, 21, () => qn, (k) => k.id, (k, m) => {
      var S = Ky(), P = L(S, true);
      M(S);
      var T = {};
      he(() => {
        ue(P, l(m).label), T !== (T = l(m).id) && (S.value = (S.__value = l(m).id) ?? "");
      }), q(k, S);
    }), M(b);
    var w;
    Va(b), bn(2), M(f), M(p);
    var y = O(p, 2), x = O(L(y), 2);
    Ze(x, 21, () => Sa, (k) => k.value, (k, m) => {
      var S = Jy(), P = L(S);
      Bt(P);
      var T = O(P);
      M(S), he(() => {
        Sn(P, l(t).level === l(m).value), ue(T, ` ${l(m).label ?? ""}`);
      }), ye("change", P, () => i(l(m).label)), q(k, S);
    }), M(x), M(y), M(o), he(() => {
      var _a3, _b2, _c2;
      w !== (w = (_a3 = qn[j.tileSet]) == null ? void 0 : _a3.id) && (b.value = (b.__value = (_b2 = qn[j.tileSet]) == null ? void 0 : _b2.id) ?? "", Ks(b, (_c2 = qn[j.tileSet]) == null ? void 0 : _c2.id));
    }), ye("change", b, (k) => void Mt.dispatch("tile-set.set", {
      source: "panel",
      args: {
        set: k.currentTarget.value
      }
    })), q(n, o), dt();
  }
  Dt([
    "change"
  ]);
  var e0 = ee("<span> </span>"), t0 = ee('<div data-panel-body="speed"><section class="group"><h3 class="group-title">Speed</h3> <label class="indent speed svelte-pp38xc"><span class="name"> </span> <span class="rate svelte-pp38xc" title="Simulation steps a second"> </span> <kbd title="Its key" class="svelte-pp38xc"> </kbd> <input type="range" min="0" step="1" class="svelte-pp38xc"/> <span class="notches svelte-pp38xc" aria-hidden="true"></span></label></section> <label class="pause svelte-pp38xc"><input type="checkbox"/> Pause <kbd class="svelte-pp38xc">0</kbd></label></div>');
  function n0(n, e) {
    ut(e, true);
    const t = re(() => Zs(j.speedId)), r = re(() => Cr.indexOf(l(t))), i = ($) => {
      const E = Cr[$];
      E && E.id !== j.speedId && Mt.dispatch(`sim.speed.${E.id}`, {
        source: "panel"
      });
    }, o = () => void Mt.dispatch("sim.toggle-pause", {
      source: "panel"
    });
    var c = t0(), d = L(c), p = O(L(d), 2), f = L(p), b = L(f, true);
    M(f);
    var w = O(f, 2), y = L(w);
    M(w);
    var x = O(w, 2), k = L(x, true);
    M(x);
    var m = O(x, 2);
    Bt(m);
    var S = O(m, 2);
    Ze(S, 23, () => Cr, ($) => $.id, ($, E, R) => {
      var B = e0();
      let Z;
      var F = L(B, true);
      M(B), he(() => {
        ae(B, "title", l(E).label), Z = ft(B, 1, "svelte-pp38xc", null, Z, {
          on: l(R) === l(r)
        }), ue(F, l(E).key);
      }), q($, B);
    }), M(S), M(p), M(d);
    var P = O(d, 2), T = L(P);
    Bt(T), bn(2), M(P), M(c), he(($) => {
      ue(b, l(t).label), ue(y, `${$ ?? ""} steps/s`), ue(k, l(t).key), ae(m, "max", Cr.length - 1), Ur(m, l(r)), ae(m, "aria-valuetext", l(t).label), Sn(T, j.simPaused);
    }, [
      () => Math.round(Gc(l(t)))
    ]), ye("input", m, ($) => i(Number($.currentTarget.value))), ye("change", T, o), q(n, c), dt();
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
  ], bc = (n) => (n == null ? void 0 : n.value) ?? Number(n);
  function o0() {
    var _a3;
    j.evaluationRevision, j.cityPop, j.cityScore;
    const n = ((_a3 = j.attachedSimulator) == null ? void 0 : _a3.micropolis) ?? null;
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
      cityClass: i0[bc(n.cityClass)] ?? "",
      gameLevel: s0[bc(n.gameLevel)] ?? "",
      score: n.cityScore,
      scoreChange: n.cityScoreDelta
    };
  }
  var a0 = ee("<dt> </dt> <dd> </dd>", 1), l0 = ee('<dl class="rows"></dl>'), c0 = ee('<p class="none">No complaints yet.</p>'), u0 = ee('<div data-panel-body="evaluation"><section class="group"><h3 class="group-title">Public opinion</h3> <p class="question indent">Is the mayor doing a good job?</p> <dl class="rows"><dt>Yes</dt> <dd> </dd> <dt>No</dt> <dd> </dd></dl></section> <section class="group"><h3 class="group-title">Worst problems</h3> <!></section> <section class="group"><h3 class="group-title">Statistics</h3> <dl class="rows"><dt>Population</dt> <dd> </dd> <dt>Net migration</dt> <dd> </dd> <dt>Assessed value</dt> <dd> </dd> <dt>Category</dt> <dd> </dd> <dt>Game level</dt> <dd> </dd></dl></section> <section class="group"><h3 class="group-title">Score</h3> <dl class="rows"><dt>Overall</dt> <dd> </dd> <dt>Annual change</dt> <dd> </dd></dl></section></div>');
  function d0(n, e) {
    ut(e, true);
    const t = re(o0);
    var r = u0(), i = L(r), o = O(L(i), 4), c = O(L(o), 2), d = L(c);
    M(c);
    var p = O(c, 4), f = L(p);
    M(p), M(o), M(i);
    var b = O(i, 2), w = O(L(b), 2);
    {
      var y = (be) => {
        var _e = l0();
        Ze(_e, 21, () => l(t).problems, (Le) => Le.name, (Le, ce) => {
          var V = a0(), z = vt(V), se = L(z, true);
          M(z);
          var W = O(z, 2), Q = L(W);
          M(W), he(() => {
            ue(se, l(ce).name), ue(Q, `${l(ce).percent ?? ""}%`);
          }), q(Le, V);
        }), M(_e), q(be, _e);
      }, x = (be) => {
        var _e = c0();
        q(be, _e);
      };
      Ie(w, (be) => {
        l(t).problems.length ? be(y) : be(x, -1);
      });
    }
    M(b);
    var k = O(b, 2), m = O(L(k), 2), S = O(L(m), 2), P = L(S, true);
    M(S);
    var T = O(S, 4);
    let $;
    var E = L(T, true);
    M(T);
    var R = O(T, 4), B = L(R, true);
    M(R);
    var Z = O(R, 4), F = L(Z, true);
    M(Z);
    var H = O(Z, 4), J = L(H, true);
    M(H), M(m), M(k);
    var pe = O(k, 2), ie = O(L(pe), 2), le = O(L(ie), 2), Te = L(le, true);
    M(le);
    var me = O(le, 4);
    let Me;
    var we = L(me, true);
    M(me), M(ie), M(pe), M(r), he((be, _e, Le, ce, V) => {
      ue(d, `${l(t).yes ?? ""}%`), ue(f, `${l(t).no ?? ""}%`), ue(P, be), $ = ft(T, 1, "", null, $, {
        positive: l(t).migration > 0,
        negative: l(t).migration < 0
      }), ue(E, _e), ue(B, Le), ue(F, l(t).cityClass), ue(J, l(t).gameLevel), ue(Te, ce), Me = ft(me, 1, "", null, Me, {
        positive: l(t).scoreChange > 0,
        negative: l(t).scoreChange < 0
      }), ue(we, V);
    }, [
      () => Pa(l(t).population),
      () => hc(l(t).migration),
      () => gr(l(t).assessedValue),
      () => Pa(l(t).score),
      () => hc(l(t).scoreChange)
    ]), q(n, r), dt();
  }
  const Oa = [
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
  }, Sc = [
    "res",
    "com",
    "ind"
  ];
  function p0(n) {
    var _a3;
    j.historyRevision, j.cityTime;
    const e = ((_a3 = j.attachedSimulator) == null ? void 0 : _a3.micropolis) ?? null;
    if (!e) return [];
    const t = /* @__PURE__ */ new Map();
    for (const o of Oa) {
      const c = e.getHistorySeries(o.type, h0[n]);
      t.set(o.id, c.slice().reverse());
    }
    const r = Math.max(...Sc.flatMap((o) => t.get(o))), i = r > 128 ? 128 / r : 1;
    return Oa.map((o) => {
      const c = Sc.includes(o.id) ? i : 1;
      return {
        info: o,
        values: t.get(o.id).map((d) => Math.max(0, Math.min(255, d * c)) / 256)
      };
    });
  }
  var m0 = ee('<label class="svelte-13wj123"><input type="radio" name="graph-scale"/> </label>'), g0 = Wn('<line x1="0" stroke="#a0a0a0" stroke-width="0.5" vector-effect="non-scaling-stroke"></line>'), v0 = Wn('<polyline fill="none" stroke-width="2" vector-effect="non-scaling-stroke"></polyline>'), y0 = ee('<label class="key svelte-13wj123"><input type="checkbox"/> <span class="swatch svelte-13wj123"></span> </label>'), w0 = ee('<div class="graph svelte-13wj123" data-panel-body="graph"><div class="scales svelte-13wj123" role="radiogroup" aria-label="Time span"></div> <svg preserveAspectRatio="none" role="img" aria-label="City history graph" class="svelte-13wj123"><rect fill="#bfbfbf"></rect><!><!></svg> <div class="legend svelte-13wj123"></div></div>');
  function b0(n, e) {
    ut(e, true);
    let t = G("ten"), r = kt({
      res: true,
      com: true,
      ind: true,
      money: true,
      crime: true,
      pollution: true
    });
    const i = re(() => p0(l(t))), o = 240, c = 128;
    function d(m) {
      const S = m.length > 1 ? o / (m.length - 1) : o;
      return m.map((P, T) => `${(T * S).toFixed(1)},${(c - P * c).toFixed(1)}`).join(" ");
    }
    var p = w0(), f = L(p);
    Ze(f, 21, () => Object.entries(f0), ([m, S]) => m, (m, S) => {
      var P = re(() => xh(l(S), 2));
      let T = () => l(P)[0], $ = () => l(P)[1];
      var E = m0(), R = L(E);
      Bt(R);
      var B = O(R);
      M(E), he(() => {
        Ur(R, T()), Sn(R, l(t) === T()), ue(B, ` ${$() ?? ""}`);
      }), ye("change", R, () => N(t, T(), true)), q(m, E);
    }), M(f);
    var b = O(f, 2);
    ae(b, "viewBox", "0 0 240 128");
    var w = L(b);
    ae(w, "width", o), ae(w, "height", c);
    var y = O(w);
    Ze(y, 16, () => [
      0.25,
      0.5,
      0.75
    ], (m) => m, (m, S) => {
      var P = g0();
      ae(P, "x2", o), he(() => {
        ae(P, "y1", c * S), ae(P, "y2", c * S);
      }), q(m, P);
    });
    var x = O(y);
    Ze(x, 17, () => l(i), (m) => m.info.id, (m, S) => {
      var P = gn(), T = vt(P);
      {
        var $ = (E) => {
          var R = v0();
          he((B) => {
            ae(R, "points", B), ae(R, "stroke", l(S).info.colour);
          }, [
            () => d(l(S).values)
          ]), q(E, R);
        };
        Ie(T, (E) => {
          r[l(S).info.id] && E($);
        });
      }
      q(m, P);
    }), M(b);
    var k = O(b, 2);
    Ze(k, 21, () => Oa, (m) => m.id, (m, S) => {
      var P = y0(), T = L(P);
      Bt(T);
      var $ = O(T, 2);
      let E;
      var R = O($);
      M(P), he(() => {
        Sn(T, r[l(S).id]), E = _t($, "", E, {
          background: l(S).colour
        }), ue(R, ` ${l(S).label ?? ""}`);
      }), ye("change", T, (B) => r[l(S).id] = B.currentTarget.checked), q(m, P);
    }), M(k), M(p), q(n, p), dt();
  }
  Dt([
    "change"
  ]);
  var S0 = ee('<button type="button" class="text place svelte-61lacj" title="Go there"> </button>'), _0 = ee('<span class="text svelte-61lacj"> </span>'), k0 = ee('<li><span class="when svelte-61lacj"> </span> <!></li>'), x0 = ee('<ol class="svelte-61lacj"></ol>'), T0 = ee('<p class="none svelte-61lacj">No messages yet.</p>'), E0 = ee('<div class="messages svelte-61lacj" data-panel-body="messages"><!></div>');
  function A0(n, e) {
    ut(e, true);
    const t = re(() => [
      ...j.messageLog
    ].reverse());
    var r = E0(), i = L(r);
    {
      var o = (d) => {
        var p = x0();
        Ze(p, 23, () => l(t), (f, b) => l(t).length - b, (f, b) => {
          var w = k0();
          let y;
          var x = L(w), k = L(x, true);
          M(x);
          var m = O(x, 2);
          {
            var S = (T) => {
              var $ = S0(), E = L($, true);
              M($), he((R) => ue(E, R), [
                () => Cs(l(b).index)
              ]), ye("click", $, () => j.panMapTo(l(b).x, l(b).y, true)), q(T, $);
            }, P = (T) => {
              var $ = _0(), E = L($, true);
              M($), he((R) => ue(E, R), [
                () => Cs(l(b).index)
              ]), q(T, $);
            };
            Ie(m, (T) => {
              l(b).x >= 0 && l(b).y >= 0 ? T(S) : T(P, -1);
            });
          }
          M(w), he((T) => {
            y = ft(w, 1, "svelte-61lacj", null, y, {
              important: l(b).important
            }), ue(k, T);
          }, [
            () => tl(l(b).month, l(b).year)
          ]), q(f, w);
        }), M(p), q(d, p);
      }, c = (d) => {
        var p = T0();
        q(d, p);
      };
      Ie(i, (d) => {
        l(t).length ? d(o) : d(c, -1);
      });
    }
    M(r), q(n, r), dt();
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
  ], _c = (n) => Ku.find((e) => e.id === n) ?? null;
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
  function kc(n) {
    const e = parseInt(n.slice(1), 16), t = e >> 16 & 255, r = e >> 8 & 255, i = e & 255;
    return (255 << 24 | i << 16 | r << 8 | t) >>> 0;
  }
  var C0 = ee("<option> </option>"), I0 = ee('<span class="swatch svelte-6tafd5" title="Falling"></span>'), L0 = ee('<span class="swatch svelte-6tafd5" title="More of it, more of these pixels"></span> <!>', 1), O0 = ee('<div data-panel-body="map" class="map-panel svelte-6tafd5"><label class="choose svelte-6tafd5"><span>Overlay:</span> <select class="svelte-6tafd5"><option>None</option><!></select> <!></label> <div class="map svelte-6tafd5" role="img" aria-label="The whole city; press or drag to move the map there"><canvas></canvas> <canvas class="over svelte-6tafd5"></canvas></div></div>');
  function F0(n, e) {
    ut(e, true);
    const t = 3, r = 1023, i = 250, o = 100, c = "micropolis-map-overlay";
    let d = G(null), p = G(null), f = G(null), b = G(120), w = G(100), y = G(kt({
      left: 0,
      top: 0,
      width: 0,
      height: 0
    }));
    function x() {
      var _a3;
      try {
        return ((_a3 = _c(localStorage.getItem(c))) == null ? void 0 : _a3.id) ?? "";
      } catch {
        return "";
      }
    }
    let k = G(kt(x()));
    const m = re(() => _c(l(k)));
    let S = null, P = 0, T = null;
    async function $() {
      const Y = new Image();
      Y.src = P0, await Y.decode();
      const ne = document.createElement("canvas");
      ne.width = Y.width, ne.height = Y.height;
      const ke = ne.getContext("2d");
      ke.drawImage(Y, 0, 0);
      const Ye = new Uint32Array(ke.getImageData(0, 0, Y.width, Y.height).data.buffer);
      P = Math.floor(Y.height / t), S = new Uint32Array(P * t * t);
      for (let Xe = 0; Xe < P; Xe++) for (let ge = 0; ge < t; ge++) for (let Je = 0; Je < t; Je++) S[Xe * 9 + ge * t + Je] = Ye[(Xe * t + ge) * Y.width + Je];
    }
    function E() {
      const Y = j.memory.mapU16, ne = j.memory.bounds();
      if (!Y || !ne || !S || !l(p)) return;
      (ne.w !== l(b) || ne.h !== l(w)) && (N(b, ne.w, true), N(w, ne.h, true));
      const ke = l(b) * t, Ye = l(w) * t;
      (!T || T.width !== ke || T.height !== Ye) && (T = new ImageData(ke, Ye));
      const Xe = new Uint32Array(T.data.buffer);
      for (let ge = 0; ge < l(b); ge++) for (let Je = 0; Je < l(w); Je++) {
        let Tt = Y[ge * l(w) + Je] & r;
        Tt >= P && (Tt = 0);
        const Gt = Tt * 9, rn = Je * t * ke + ge * t;
        for (let ln = 0; ln < t; ln++) for (let cn = 0; cn < t; cn++) Xe[rn + ln * ke + cn] = S[Gt + ln * t + cn];
      }
      (l(p).width !== ke || l(p).height !== Ye) && (l(p).width = ke, l(p).height = Ye, R()), l(p).getContext("2d").putImageData(T, 0, 0);
    }
    function R() {
      if (!l(d) || !l(p) || !l(f) || !l(p).width) return;
      const Y = l(d).getBoundingClientRect(), ne = Math.min(Y.width / l(p).width, Y.height / l(p).height), ke = l(p).width * ne, Ye = l(p).height * ne;
      N(y, {
        left: (Y.width - ke) / 2,
        top: (Y.height - Ye) / 2,
        width: ke,
        height: Ye
      }, true), N(le, ne < 1);
      const Xe = window.devicePixelRatio || 1, ge = Math.max(1, Math.round(ke * Xe)), Je = Math.max(1, Math.round(Ye * Xe));
      (l(f).width !== ge || l(f).height !== Je) && (l(f).width = ge, l(f).height = Je), ie();
    }
    let B = null, Z = null, F = null, H = 2654435769;
    function J() {
      return H ^= H << 13, H ^= H >>> 17, H ^= H << 5, (H >>> 0) / 4294967296;
    }
    function pe() {
      var _a3;
      const Y = (_a3 = j.simulator) == null ? void 0 : _a3.micropolis;
      if (!l(m) || !(Y == null ? void 0 : Y.getDataMap)) {
        B = null;
        return;
      }
      const ne = Y.getDataMap(l(m).which);
      (ne == null ? void 0 : ne.data) && (Z = {
        data: [],
        blockSize: ne.blockSize,
        width: ne.width,
        height: ne.height
      }, B = M0(l(m), ne));
    }
    function ie() {
      if (!l(f) || !l(f).width) return;
      const Y = l(f).getContext("2d"), ne = l(f).width, ke = l(f).height;
      if (Y.clearRect(0, 0, ne, ke), l(m) && B && Z) {
        (!F || F.width !== ne || F.height !== ke) && (F = new ImageData(ne, ke));
        const rn = new Uint32Array(F.data.buffer);
        rn.fill(0);
        const ln = kc(l(m).color), cn = kc(l(m).negative ?? l(m).color), Xn = Z.blockSize, _n = Z.height, Kt = l(b) / ne, Jt = l(w) / ke;
        for (let Zt = 0; Zt < ke; Zt++) {
          const Gn = Math.floor((Zt + 0.5) * Jt / Xn), Qt = Zt * ne;
          for (let en = 0; en < ne; en++) {
            const rt = Math.floor((en + 0.5) * Kt / Xn), Vt = B[rt * _n + Gn];
            Vt !== 0 && J() < Math.abs(Vt) * R0 && (rn[Qt + en] = Vt > 0 ? ln : cn);
          }
        }
        Y.putImageData(F, 0, 0);
      }
      const Ye = j.mapView;
      if (Ye.w <= 0) return;
      const Xe = ne / l(b), ge = ke / l(w), Je = window.devicePixelRatio || 1, Tt = (Ye.x - Ye.w / 2) * Xe, Gt = (Ye.y - Ye.h / 2) * ge;
      Y.lineWidth = 2 * Je, Y.strokeStyle = "rgba(0, 0, 0, 0.7)", Y.strokeRect(Tt + Je, Gt + Je, Ye.w * Xe, Ye.h * ge), Y.lineWidth = 1.5 * Je, Y.strokeStyle = "#ffffff", Y.strokeRect(Tt, Gt, Ye.w * Xe, Ye.h * ge);
    }
    yt(() => {
      j.mapView, ie();
    }), yt(() => {
      j.mapRevision, E(), pe();
    }), yt(() => {
      const Y = l(k);
      pe(), ie();
      try {
        Y ? localStorage.setItem(c, Y) : localStorage.removeItem(c);
      } catch {
      }
    });
    let le = G(false);
    yt(() => {
      const Y = j.quake;
      if (!(!Y.strength || !l(d))) return Qa(l(d), Y.strength, Y.at);
    }), Sr(() => {
      const Y = new ResizeObserver(R);
      l(d) && Y.observe(l(d));
      let ne = 0, ke = 0;
      return $().then(() => {
        E(), pe(), R(), ne = window.setInterval(() => {
          E(), pe();
        }, i), ke = window.setInterval(() => {
          l(m) && ie();
        }, o);
      }), () => {
        clearInterval(ne), clearInterval(ke), Y.disconnect();
      };
    });
    function Te(Y) {
      if (!l(d) || l(y).width <= 0) return null;
      const ne = l(d).getBoundingClientRect(), ke = (Y.clientX - ne.left - l(y).left) / l(y).width * l(b), Ye = (Y.clientY - ne.top - l(y).top) / l(y).height * l(w);
      return [
        Math.max(0, Math.min(l(b), ke)),
        Math.max(0, Math.min(l(w), Ye))
      ];
    }
    function me(Y) {
      Y.preventDefault();
      const ne = Math.exp(-Y.deltaY * (Y.deltaMode === 1 ? 0.05 : 15e-4)), ke = Math.max(0.8, Math.min(1.25, ne));
      Mt.dispatch(ke > 1 ? "view.zoom-in" : "view.zoom-out", {
        source: "panel",
        args: {
          factor: ke
        }
      });
    }
    let Me = false;
    function we(Y) {
      const ne = Te(Y);
      ne && j.panMapTo(ne[0], ne[1]);
    }
    function be(Y) {
      var _a3;
      Y.button === 0 && (Me = true, (_a3 = l(d)) == null ? void 0 : _a3.setPointerCapture(Y.pointerId), we(Y));
    }
    function _e(Y) {
      Me && we(Y);
    }
    function Le(Y) {
      var _a3;
      Me = false, (_a3 = l(d)) == null ? void 0 : _a3.releasePointerCapture(Y.pointerId);
    }
    var ce = O0(), V = L(ce), z = O(L(V), 2), se = L(z);
    se.value = se.__value = "";
    var W = O(se);
    Ze(W, 17, () => Ku, (Y) => Y.id, (Y, ne) => {
      var ke = C0(), Ye = L(ke, true);
      M(ke);
      var Xe = {};
      he(() => {
        ue(Ye, l(ne).label), Xe !== (Xe = l(ne).id) && (ke.value = (ke.__value = l(ne).id) ?? "");
      }), q(Y, ke);
    }), M(z);
    var Q = O(z, 2);
    {
      var ve = (Y) => {
        var ne = L0(), ke = vt(ne);
        let Ye;
        var Xe = O(ke, 2);
        {
          var ge = (Je) => {
            var Tt = I0();
            let Gt;
            he(() => Gt = _t(Tt, "", Gt, {
              background: l(m).negative
            })), q(Je, Tt);
          };
          Ie(Xe, (Je) => {
            l(m).negative && Je(ge);
          });
        }
        he(() => Ye = _t(ke, "", Ye, {
          background: l(m).color
        })), q(Y, ne);
      };
      Ie(Q, (Y) => {
        l(m) && Y(ve);
      });
    }
    M(V);
    var te = O(V, 2);
    let Be;
    var Fe = L(te);
    let Ge;
    Xt(Fe, (Y) => N(p, Y), () => l(p));
    var ze = O(Fe, 2);
    let He;
    Xt(ze, (Y) => N(f, Y), () => l(f)), M(te), Xt(te, (Y) => N(d, Y), () => l(d)), M(ce), he(() => {
      Be = _t(te, "", Be, {
        "aspect-ratio": `${l(b) ?? ""} / ${l(w) ?? ""}`
      }), Ge = ft(Fe, 1, "city svelte-6tafd5", null, Ge, {
        shrunk: l(le)
      }), He = _t(ze, "", He, {
        left: `${l(y).left ?? ""}px`,
        top: `${l(y).top ?? ""}px`,
        width: `${l(y).width ?? ""}px`,
        height: `${l(y).height ?? ""}px`
      });
    }), Xc(z, () => l(k), (Y) => N(k, Y)), ye("pointerdown", te, be), ye("pointermove", te, _e), ye("pointerup", te, Le), Bn("pointercancel", te, Le), Bn("wheel", te, me), q(n, ce), dt();
  }
  Dt([
    "pointerdown",
    "pointermove",
    "pointerup"
  ]);
  var N0 = ee('<div class="sprite-smoke svelte-1mg280h"></div>'), D0 = ee('<div class="sprite-sheet svelte-1mg280h"></div>');
  function Ju(n, e) {
    ut(e, true);
    const t = re(() => Bg(e.viewport, e.instance)), r = re(() => to(e.instance.packId, e.instance.manifestId)), i = re(() => {
      var _a3, _b2;
      return ((_a3 = l(r)) == null ? void 0 : _a3.frames.find((f) => f.index === e.instance.frame)) ?? ((_b2 = l(r)) == null ? void 0 : _b2.frames[0]);
    }), o = re(() => e.instance.manifestId === Za);
    var c = gn(), d = vt(c);
    {
      var p = (f) => {
        var b = gn(), w = vt(b);
        {
          var y = (k) => {
            var m = N0();
            let S;
            he(() => S = _t(m, "", S, {
              left: `${l(t).bounds.x + l(t).bounds.w * 0.25}px`,
              top: `${l(t).bounds.y + l(t).bounds.h * 0.25}px`,
              width: `${l(t).bounds.w * 0.5}px`,
              height: `${l(t).bounds.h * 0.5}px`,
              "background-color": e.instance.tint ?? "#ffffff",
              opacity: e.instance.opacity ?? 0.7,
              "z-index": e.instance.zIndex ?? 50
            })), q(k, m);
          }, x = (k) => {
            var m = D0();
            let S;
            he(() => {
              var _a3, _b2;
              return S = _t(m, "", S, {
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
            }), q(k, m);
          };
          Ie(w, (k) => {
            l(o) ? k(y) : k(x, -1);
          });
        }
        q(f, b);
      };
      Ie(d, (f) => {
        l(t) && l(r) && f(p);
      });
    }
    q(n, c), dt();
  }
  var U0 = ee('<div class="head svelte-1qhr7s7"><button type="button" class="step svelte-1qhr7s7" title="Earlier notice">\u2039</button> <span class="count svelte-1qhr7s7"> </span> <button type="button" class="step svelte-1qhr7s7" title="Later notice">\u203A</button> <span class="when svelte-1qhr7s7"> </span></div> <p class="text svelte-1qhr7s7"> </p>', 1), B0 = ee('<p class="none">No notices yet. Disasters and other news show here, with a view of the place.</p>'), $0 = ee('<div class="sprites svelte-1qhr7s7" aria-hidden="true"></div>'), W0 = ee('<span class="follow svelte-1qhr7s7"> </span>'), z0 = ee('<div data-panel-body="notice" class="notice svelte-1qhr7s7"><!> <div><canvas aria-label="A live view of the place; press to take the map there" class="svelte-1qhr7s7"></canvas> <!> <!></div></div>');
  function H0(n, e) {
    ut(e, true);
    const t = 16, r = 0, i = {
      23: r,
      42: 9,
      20: 18,
      21: 30,
      22: 30,
      41: 30
    }, o = 24, c = re(() => En.current), d = re(() => En.list.length), p = re(() => En.index), f = re(() => l(c) !== null && l(c).x >= 0 && l(c).y >= 0), b = re(() => l(c) ? Dy(l(c)) : null), w = re(() => l(b) === li.monster ? "the monster" : l(b) === li.tornado ? "the tornado" : l(b) === li.helicopter ? "the helicopter" : null);
    let y = G(null), x = G(null), k = null, m = o, S = G(false);
    yt(() => {
      const V = l(c) ? i[l(c).index] ?? o : o;
      N(S, V === r), l(S) || (m = V), B(), Z();
    });
    let P = {
      x: 0,
      y: 0
    }, T = G(false), $ = G(null);
    const E = re(() => l($) ? Wi() : []);
    function R() {
      if (l(b) === null) return null;
      const V = Wi().find((Q) => Q.id.startsWith(`engine-${l(b)}-`));
      if (!V) return null;
      const z = to(V.packId, V.manifestId), se = (z == null ? void 0 : z.frameWidth) ?? 0, W = (z == null ? void 0 : z.frameHeight) ?? 0;
      return [
        (V.worldX - (V.xHot ?? 0) + se / 2) / t,
        (V.worldY - (V.yHot ?? 0) + W / 2) / t
      ];
    }
    function B() {
      var _a3;
      if (!k || !l(x)) return;
      const V = l(x).getBoundingClientRect();
      if (V.width <= 0 || V.height <= 0) return;
      const z = window.devicePixelRatio || 1;
      if (l(S)) {
        const Q = (_a3 = j.simulator) == null ? void 0 : _a3.micropolisengine, ve = (Q == null ? void 0 : Q.WORLD_W) ?? 120, te = (Q == null ? void 0 : Q.WORLD_H) ?? 100;
        m = Math.min(V.width / ve, V.height / te);
      }
      const se = Math.round(V.width * z), W = Math.round(V.height * z);
      (l(x).width !== se || l(x).height !== W) && (l(x).width = se, l(x).height = W), k.setScreenSize(V.width, V.height, z, false), k.zoomTo(m * z / (k.atlasTileWidth * 4)), mr(k, false);
    }
    function Z() {
      const V = j.simulator;
      if (!k || !V || !l(f) || !l(c) || !V.syncMapViews()) return;
      k.mapData = V.mapData, k.mopData = V.mopData;
      const z = R();
      N(T, z !== null);
      const se = V.micropolisengine;
      P = z ? {
        x: z[0],
        y: z[1]
      } : l(S) && se ? {
        x: se.WORLD_W / 2,
        y: se.WORLD_H / 2
      } : {
        x: l(c).x + 0.5,
        y: l(c).y + 0.5
      }, k.panTo(P.x, P.y), k.render();
      const W = l(x).getBoundingClientRect(), Q = m / t, ve = P.x * t, te = P.y * t;
      N($, {
        zoom: Q,
        tileWidth: 1,
        tileHeight: 1,
        worldPixelToScreen: ([Be, Fe]) => [
          (Be - ve) * Q + W.width / 2,
          (Fe - te) * Q + W.height / 2
        ]
      }, true);
    }
    let F = En.list.length;
    yt(() => {
      const V = En.list;
      V.length > F && V.slice(F).some(Uy) ? En.newest() : V.length > F && En.following && En.hold(F - 1), F = V.length;
    }), yt(() => {
      const V = j.quake;
      if (!(!V.strength || !l(y))) return Qa(l(y), V.strength, V.at);
    }), Sr(() => {
      let V = 0, z = 0, se = false;
      const W = new ResizeObserver(() => {
        B(), Z();
      });
      l(y) && W.observe(l(y));
      let Q = false;
      async function ve() {
        const Be = j.simulator, Fe = Be == null ? void 0 : Be.micropolisengine;
        if (!l(x) || !Be || !Fe || !Be.syncMapViews()) return;
        Q = true;
        const Ge = su(l(x), {
          prefer: [
            "canvas"
          ]
        });
        Ge && (await Ge.renderer.initialize(l(x), Ge.context, Be.mapData, Be.mopData, Fe.WORLD_W, Fe.WORLD_H, t, t, [
          Pu
        ]), !se && (k = Ge.renderer, B()));
      }
      const te = (Be) => {
        !k && !Q && ve(), k && Be - z > 50 && (z = Be, Z()), V = requestAnimationFrame(te);
      };
      return V = requestAnimationFrame(te), () => {
        se = true, cancelAnimationFrame(V), W.disconnect();
      };
    });
    function H() {
      j.panMapTo(P.x, P.y, true);
    }
    function J(V) {
      V.preventDefault(), N(S, false), m = Math.max(2, Math.min(64, m * (V.deltaY > 0 ? 0.9 : 1.1))), B(), Z();
    }
    var pe = z0(), ie = L(pe);
    {
      var le = (V) => {
        var z = U0(), se = vt(z), W = L(se), Q = O(W, 2), ve = L(Q);
        M(Q);
        var te = O(Q, 2), Be = O(te, 2), Fe = L(Be, true);
        M(Be), M(se);
        var Ge = O(se, 2), ze = L(Ge, true);
        M(Ge), he((He, Y) => {
          W.disabled = l(p) <= 0, ue(ve, `${l(p) + 1} of ${l(d) ?? ""}`), te.disabled = l(p) >= l(d) - 1, ue(Fe, He), ue(ze, Y);
        }, [
          () => tl(l(c).month, l(c).year),
          () => Cs(l(c).index)
        ]), ye("click", W, () => En.previous()), ye("click", te, () => En.next()), q(V, z);
      }, Te = (V) => {
        var z = B0();
        q(V, z);
      };
      Ie(ie, (V) => {
        l(c) ? V(le) : V(Te, -1);
      });
    }
    var me = O(ie, 2);
    let Me;
    var we = L(me);
    Xt(we, (V) => N(x, V), () => l(x));
    var be = O(we, 2);
    {
      var _e = (V) => {
        var z = $0();
        Ze(z, 21, () => l(E), (se) => se.id, (se, W) => {
          Ju(se, {
            get instance() {
              return l(W);
            },
            get viewport() {
              return l($);
            }
          });
        }), M(z), q(V, z);
      };
      Ie(be, (V) => {
        l($) && V(_e);
      });
    }
    var Le = O(be, 2);
    {
      var ce = (V) => {
        var z = W0(), se = L(z, true);
        M(z), he((W) => ue(se, W), [
          () => l(T) ? `Following ${l(w)}` : `${l(w)[0].toUpperCase()}${l(w).slice(1)} is gone`
        ]), q(V, z);
      };
      Ie(Le, (V) => {
        l(w) && V(ce);
      });
    }
    M(me), Xt(me, (V) => N(y, V), () => l(y)), M(pe), he(() => Me = ft(me, 1, "view svelte-1qhr7s7", null, Me, {
      hidden: !l(f)
    })), ye("pointerdown", we, H), Bn("wheel", we, J), q(n, pe), dt();
  }
  Dt([
    "click",
    "pointerdown"
  ]);
  var V0 = ee("<option> </option>"), Y0 = ee('<select class="voice svelte-gb7ov"><option> </option><!></select>');
  function q0(n, e) {
    ut(e, true);
    let t = lt(e, "sample", 3, ""), r = lt(e, "yours", 3, false);
    Sr($r);
    function i(p) {
      r() ? Hp(p) : $p(p), speechSynthesis.cancel();
      const f = t() || (r() ? "This is how you will sound." : "This is how the Machine Room will sound.");
      speechSynthesis.speak(r() ? Yp(f) : eo(f));
    }
    var o = gn(), c = vt(o);
    {
      var d = (p) => {
        var f = Y0(), b = L(f), w = L(b);
        M(b), b.value = b.__value = "";
        var y = O(b);
        Ze(y, 17, () => ct.voices, (k) => k.voiceURI, (k, m) => {
          var S = V0(), P = L(S);
          M(S);
          var T = {};
          he(() => {
            ue(P, `${l(m).name ?? ""}${l(m).localService ? "" : " (online)"}`), T !== (T = l(m).name) && (S.value = (S.__value = l(m).name) ?? "");
          }), q(k, S);
        }), M(f);
        var x;
        Va(f), he((k) => {
          ae(f, "aria-label", r() ? "Your voice" : "Voice"), ae(f, "title", r() ? "The voice that says what you type, when the machine reads aloud" : "The voice the Machine Room speaks with, on every page"), ue(w, `Default (${k ?? ""})`), x !== (x = r() ? ct.you : ct.name) && (f.value = (f.__value = r() ? ct.you : ct.name) ?? "", Ks(f, r() ? ct.you : ct.name));
        }, [
          () => r() ? zp() : Wp()
        ]), ye("change", f, (k) => i(k.currentTarget.value)), q(p, f);
      };
      Ie(c, (p) => {
        ct.voices.length && p(d);
      });
    }
    q(n, o), dt();
  }
  Dt([
    "change"
  ]);
  var j0 = ee('<label class="svelte-1vahjyp"> <input type="range" class="svelte-1vahjyp"/> <output class="svelte-1vahjyp"> </output></label>'), X0 = ee('<span class="tone svelte-1vahjyp" role="group" aria-label="Volume, speed and pitch"></span>');
  function G0(n, e) {
    ut(e, false), Sr($r);
    const t = Object.keys(Nr);
    function r() {
      const o = speechSynthesis.speaking || speechSynthesis.pending;
      o && speechSynthesis.cancel();
      const c = () => speechSynthesis.speak(eo("This is how the Machine Room will sound."));
      o ? setTimeout(c, 30) : c();
    }
    jc();
    var i = X0();
    Ze(i, 5, () => t, (o) => o, (o, c) => {
      const d = Th(() => Nr[l(c)]);
      var p = j0(), f = L(p), b = O(f);
      Bt(b);
      var w = O(b, 2), y = L(w, true);
      M(w), M(p), he((x) => {
        ae(p, "title", `${l(d).label ?? ""} of every voice, ${l(d).min ?? ""} to ${l(d).max ?? ""}; ${l(d).normal ?? ""} is normal. Double-click to set it back.`), ue(f, `${l(d).label ?? ""} `), ae(b, "min", l(d).min), ae(b, "max", l(d).max), ae(b, "step", l(d).step), Ur(b, ct[l(c)]), ue(y, x);
      }, [
        () => ct[l(c)].toFixed(2)
      ]), ye("input", b, (x) => Jl(l(c), Number(x.currentTarget.value))), ye("change", b, r), ye("dblclick", b, () => {
        Jl(l(c), l(d).normal), r();
      }), q(o, p);
    }), M(i), q(n, i), dt();
  }
  Dt([
    "input",
    "change",
    "dblclick"
  ]);
  var K0 = ee('<span class="status svelte-2nsgm5"> </span>'), J0 = ee(`<div class="sound-settings" data-part="sound-settings" data-panel-body="sound" role="group" aria-label="Sound and speech"><section class="group"><h3 class="group-title">Effects</h3> <div class="indent stack svelte-2nsgm5"><label class="check svelte-2nsgm5"><input type="checkbox"/> Play sound effects</label> <label title="Polite Canadian sorrow: off, a refusal is a quiet boop instead"><input type="checkbox"/> Say "Sorry" when a tool can't</label> <label><span>Volume:</span> <input type="range" min="0" max="1" step="0.05" class="svelte-2nsgm5"/></label></div></section> <section class="group"><h3 class="group-title">Speech</h3> <div class="indent stack svelte-2nsgm5"><label class="check svelte-2nsgm5"><input type="checkbox"/> Speak names of tools and pie items</label> <label><span>Disabled items:</span> <input type="range" min="0" max="1" step="0.05" title="How loud the names of items you cannot choose are" class="svelte-2nsgm5"/></label> <fieldset class="source svelte-2nsgm5"><legend class="svelte-2nsgm5">Spoken with:</legend> <label class="check indent svelte-2nsgm5"><input type="radio" name="speech-source" value="custom"/> Recordings, else the synthesizer</label> <label class="check indent svelte-2nsgm5"><input type="radio" name="speech-source" value="synth"/> The synthesizer only</label></fieldset> <div class="try indent svelte-2nsgm5"><button type="button">Try it</button> <!></div></div></section> <section class="group"><h3 class="group-title">Voice</h3> <div class="indent stack voice svelte-2nsgm5"><!> <!></div></section></div>`);
  function Z0(n, e) {
    ut(e, false), jc();
    var t = J0(), r = L(t), i = O(L(r), 2), o = L(i), c = L(o);
    Bt(c), bn(), M(o);
    var d = O(o, 2);
    let p;
    var f = L(d);
    Bt(f), bn(), M(d);
    var b = O(d, 2);
    let w;
    var y = O(L(b), 2);
    Bt(y), M(b), M(i), M(r);
    var x = O(r, 2), k = O(L(x), 2), m = L(k), S = L(m);
    Bt(S), bn(), M(m);
    var P = O(m, 2);
    let T;
    var $ = O(L(P), 2);
    Bt($), M(P);
    var E = O(P, 2), R = O(L(E), 2), B = L(R);
    Bt(B), bn(), M(R);
    var Z = O(R, 2), F = L(Z);
    Bt(F), bn(), M(Z), M(E);
    var H = O(E, 2), J = L(H), pe = O(J, 2);
    {
      var ie = (we) => {
        var be = K0(), _e = L(be, true);
        M(be), he(() => ue(_e, Un.last)), q(we, be);
      };
      Ie(pe, (we) => {
        Un.last && we(ie);
      });
    }
    M(H), M(k), M(x);
    var le = O(x, 2), Te = O(L(le), 2), me = L(Te);
    q0(me, {
      sample: "Residential"
    });
    var Me = O(me, 2);
    G0(Me, {}), M(Te), M(le), M(t), he(() => {
      Sn(c, mt.effects), p = ft(d, 1, "check svelte-2nsgm5", null, p, {
        off: !mt.effects
      }), Sn(f, mt.sorry), f.disabled = !mt.effects, w = ft(b, 1, "slider svelte-2nsgm5", null, w, {
        off: !mt.effects
      }), Ur(y, mt.volume), y.disabled = !mt.effects, Sn(S, mt.speech), T = ft(P, 1, "slider svelte-2nsgm5", null, T, {
        off: !mt.speech
      }), Ur($, mt.disabledVolume), $.disabled = !mt.speech, E.disabled = !mt.speech, Sn(B, mt.speechSource === "custom"), Sn(F, mt.speechSource === "synth"), J.disabled = !mt.speech;
    }), ye("change", c, (we) => Ar({
      effects: we.currentTarget.checked
    })), ye("change", f, (we) => Ar({
      sorry: we.currentTarget.checked
    })), ye("input", y, (we) => Ar({
      volume: Number(we.currentTarget.value)
    })), ye("change", S, (we) => Ar({
      speech: we.currentTarget.checked
    })), ye("input", $, (we) => Ar({
      disabledVolume: Number(we.currentTarget.value)
    })), ye("change", B, () => Ar({
      speechSource: "custom"
    })), ye("change", F, () => Ar({
      speechSource: "synth"
    })), ye("click", J, function(...we) {
      im == null ? void 0 : im.apply(this, we);
    }), q(n, t), dt();
  }
  Dt([
    "change",
    "input",
    "click"
  ]);
  const Go = {
    map: {
      id: "map",
      title: "Map",
      body: F0
    },
    city: {
      id: "city",
      title: "City",
      body: Fy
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
      body: Qy
    },
    disasters: {
      id: "disasters",
      title: "Disasters",
      body: Xy
    },
    sound: {
      id: "sound",
      title: "Sound",
      body: Z0
    }
  };
  var Q0 = ee('<div class="release svelte-f6d2vr" role="status">Release<br/>to<br/>Close</div>'), ew = ee('<button type="button" class="chip svelte-f6d2vr"> </button>'), tw = ee(`<section data-shake=""><header role="button" tabindex="0" aria-haspopup="menu" title="Press for the panel's pie: up, down, top, bottom, fit, close" class="svelte-f6d2vr"><h2 class="svelte-f6d2vr"> </h2> <button type="button" class="close svelte-f6d2vr" title="Close">\xD7</button></header> <div><!></div> <div class="edge svelte-f6d2vr" role="separator" aria-orientation="horizontal" title="Drag to resize; double-click for its own height"></div></section>`), nw = ee('<aside><!> <div class="resize svelte-f6d2vr" role="separator" aria-orientation="vertical" aria-label="Resize panels"></div> <nav class="strip svelte-f6d2vr" aria-label="Panels" data-shake=""></nav> <div class="panels svelte-f6d2vr"></div></aside>'), rw = ee('<div role="separator" aria-orientation="vertical" aria-label="Pull out the panels" title="Pull out the panels"></div> <!> <button type="button" class="toggle svelte-f6d2vr" data-shake=""> </button> <!>', 1);
  function iw(n, e) {
    ut(e, true);
    let t = G(null);
    yt(() => {
      py() && Fr(() => zi("budget"));
    });
    let r = G(null);
    yt(() => {
      const F = qs.panel;
      qs.at, F && qc().then(() => {
        var _a3, _b2;
        (_b2 = (_a3 = l(t)) == null ? void 0 : _a3.querySelector(`[data-stack-panel="${F}"]`)) == null ? void 0 : _b2.scrollIntoView({
          block: "nearest",
          behavior: "smooth"
        }), N(r, F, true), setTimeout(() => N(r, null), 1200);
      });
    });
    let i = G(null);
    function o(F) {
      var _a3;
      const H = La(F, -1) < 0, J = La(F, 1) < 0, pe = at.entries.findIndex((le) => le.panel === F), ie = (le, Te, me = false, Me) => ({
        label: le,
        action: Te,
        ...Me ? {
          about: Me
        } : {},
        ...me ? {
          disabled: true
        } : {}
      });
      return As({
        count: 6,
        first: 0,
        clockwise: true,
        label: Go[F].title
      }, [
        ie("Up", "up", H, "Up past the panel above"),
        ie("Close", "close", false, "Close this panel"),
        ie("Fit", "fit", ((_a3 = at.entries[pe]) == null ? void 0 : _a3.height) === void 0, "Back to its own height"),
        ie("Down", "down", J, "Down past the panel below"),
        ie("Bottom", "bottom", J, "To the bottom of the stack"),
        ie("Top", "top", H, "To the top of the stack")
      ]);
    }
    function c(F, H) {
      F.button !== 0 && F.button !== 2 || F.target.closest("button") || (F.preventDefault(), N(i, {
        id: H,
        pie: o(H),
        at: {
          x: F.clientX,
          y: F.clientY
        },
        pressed: true
      }, true));
    }
    function d(F, H) {
      if (F.key !== "Enter" && F.key !== " " || F.target !== F.currentTarget) return;
      F.preventDefault();
      const J = F.currentTarget.getBoundingClientRect();
      N(i, {
        id: H,
        pie: o(H),
        at: {
          x: J.left + J.width / 2,
          y: J.top + J.height / 2
        },
        pressed: false
      }, true);
    }
    function p(F, H) {
      var _a3;
      const J = (_a3 = l(i)) == null ? void 0 : _a3.id;
      if (N(i, null), !(!J || typeof (H == null ? void 0 : H.action) != "string")) switch (wu(), H.action) {
        case "up":
          vc(J, -1);
          break;
        case "down":
          vc(J, 1);
          break;
        case "top":
          yc(J, "top");
          break;
        case "bottom":
          yc(J, "bottom");
          break;
        case "fit":
          Xo(J, null);
          break;
        case "close":
          js(J, false);
          break;
      }
    }
    function f() {
      N(i, null), bu();
    }
    function b(F, H) {
      var _a3;
      const J = F.currentTarget, pe = (_a3 = J.parentElement) == null ? void 0 : _a3.querySelector(".body");
      if (!pe) return;
      F.preventDefault(), J.setPointerCapture(F.pointerId);
      const ie = F.clientY, le = pe.getBoundingClientRect().height, Te = (Me) => Xo(H, le + (Me.clientY - ie)), me = () => {
        J.removeEventListener("pointermove", Te), J.removeEventListener("pointerup", me);
      };
      J.addEventListener("pointermove", Te), J.addEventListener("pointerup", me);
    }
    const w = 60;
    let y = G(false);
    function x(F) {
      const H = F.currentTarget;
      H.setPointerCapture(F.pointerId);
      const J = F.clientX, pe = at.width, ie = (Te) => {
        const me = pe + (J - Te.clientX);
        N(y, me < Ca - w), wc(me);
      }, le = () => {
        H.removeEventListener("pointermove", ie), H.removeEventListener("pointerup", le), H.removeEventListener("pointercancel", le), l(y) && (N(y, false), wc(pe), vs(false));
      };
      H.addEventListener("pointermove", ie), H.addEventListener("pointerup", le), H.addEventListener("pointercancel", le);
    }
    function k(F) {
      if (at.shown) return;
      const H = F.currentTarget;
      H.setPointerCapture(F.pointerId);
      const J = F.clientX;
      vs(true), N(y, true);
      const pe = (le) => {
        N(y, J - le.clientX < Ca - w);
      }, ie = () => {
        H.removeEventListener("pointermove", pe), H.removeEventListener("pointerup", ie), H.removeEventListener("pointercancel", ie), l(y) && vs(false), N(y, false);
      };
      H.addEventListener("pointermove", pe), H.addEventListener("pointerup", ie), H.addEventListener("pointercancel", ie);
    }
    var m = rw(), S = vt(m);
    let P;
    var T = O(S, 2);
    {
      var $ = (F) => {
        var H = nw();
        let J, pe;
        var ie = L(H);
        {
          var le = (we) => {
            var be = Q0();
            q(we, be);
          };
          Ie(ie, (we) => {
            l(y) && we(le);
          });
        }
        var Te = O(ie, 2), me = O(Te, 2);
        Ze(me, 21, () => at.entries, (we) => we.panel, (we, be) => {
          var _e = ew(), Le = L(_e, true);
          M(_e), he(() => {
            ae(_e, "aria-pressed", l(be).open), ue(Le, Go[l(be).panel].title);
          }), ye("click", _e, () => Yy(l(be).panel)), q(we, _e);
        }), M(me);
        var Me = O(me, 2);
        Ze(Me, 23, () => at.entries, (we) => we.panel, (we, be) => {
          var _e = gn(), Le = vt(_e);
          {
            var ce = (V) => {
              const z = re(() => Go[l(be).panel]);
              var se = tw();
              let W;
              var Q = L(se), ve = L(Q), te = L(ve, true);
              M(ve);
              var Be = O(ve, 2);
              M(Q);
              var Fe = O(Q, 2);
              let Ge, ze;
              var He = L(Fe);
              Ah(He, () => l(z).body, (ne, ke) => {
                ke(ne, {});
              }), M(Fe);
              var Y = O(Fe, 2);
              M(se), he(() => {
                W = ft(se, 1, "panel svelte-f6d2vr", null, W, {
                  flash: l(r) === l(be).panel
                }), ae(se, "data-stack-panel", l(be).panel), ae(se, "aria-label", l(z).title), ae(Q, "aria-label", `${l(z).title ?? ""}: panel menu`), ue(te, l(z).title), ae(Be, "aria-label", `Close ${l(z).title ?? ""}`), Ge = ft(Fe, 1, "body svelte-f6d2vr", null, Ge, {
                  sized: l(be).height !== void 0
                }), ze = _t(Fe, "", ze, {
                  height: l(be).height !== void 0 ? `${l(be).height}px` : null
                }), ae(Y, "aria-label", `Resize ${l(z).title ?? ""}`);
              }), ye("pointerdown", Q, (ne) => c(ne, l(be).panel)), ye("keydown", Q, (ne) => d(ne, l(be).panel)), ye("contextmenu", Q, (ne) => ne.preventDefault()), ye("click", Be, () => js(l(be).panel, false)), ye("pointerdown", Y, (ne) => b(ne, l(be).panel)), ye("dblclick", Y, () => Xo(l(be).panel, null)), q(V, se);
            };
            Ie(Le, (V) => {
              l(be).open && V(ce);
            });
          }
          q(we, _e);
        }), M(Me), M(H), Xt(H, (we) => N(t, we), () => l(t)), he(() => {
          J = ft(H, 1, "stack svelte-f6d2vr", null, J, {
            closing: l(y)
          }), ae(H, "aria-label", `${at.name ?? ""} panels`), pe = _t(H, "", pe, {
            width: `${at.width ?? ""}px`
          });
        }), ye("pointerdown", Te, x), q(F, H);
      };
      Ie(T, (F) => {
        at.shown && F($);
      });
    }
    var E = O(T, 2), R = L(E, true);
    M(E);
    var B = O(E, 2);
    {
      var Z = (F) => {
        Uu(F, {
          get pie() {
            return l(i).pie;
          },
          get at() {
            return l(i).at;
          },
          get pressed() {
            return l(i).pressed;
          },
          onchoose: p,
          oncancel: f,
          onhighlight: (H, J) => gu(J)
        });
      };
      Ie(B, (F) => {
        l(i) && F(Z);
      });
    }
    he(() => {
      P = ft(S, 1, "grip svelte-f6d2vr", null, P, {
        open: at.shown
      }), ae(E, "aria-expanded", at.shown), ae(E, "title", at.shown ? "Hide the panels" : "Show the panels"), ae(E, "aria-label", at.shown ? "Hide the panels" : "Show the panels"), ue(R, at.shown ? "\xBB" : "\xAB");
    }), ye("pointerdown", S, k), ye("click", E, () => vs(!at.shown)), q(n, m), dt();
  }
  Dt([
    "pointerdown",
    "click",
    "keydown",
    "contextmenu",
    "dblclick"
  ]);
  var sw = ee('<div class="release svelte-1dqac8y" role="status">Release<br/>to<br/>Close</div>'), ow = ee('<div class="tool-group-label svelte-1dqac8y"> </div>'), aw = ee('<button type="button"><span class="tool-key svelte-1dqac8y"> </span> <span class="tool-name svelte-1dqac8y"> </span> <span class="tool-price svelte-1dqac8y"> </span></button>'), lw = ee("<!> <!>", 1), cw = ee('<nav aria-label="City tools" data-shake=""><!> <div class="resize svelte-1dqac8y" role="separator" aria-orientation="vertical" aria-label="Resize the tools" title="Drag to resize; double-click for its own width"></div> <h2 class="title svelte-1dqac8y">Tools</h2> <div class="tools svelte-1dqac8y"></div> <a class="support svelte-1dqac8y" href="https://www.patreon.com/DonHopkins" target="_blank" rel="noopener noreferrer" title="Don Hopkins on Patreon: Micropolis is free software"><span aria-hidden="true">\u{1F64F}</span> Please Support<br/>Free Software <span class="heart svelte-1dqac8y" aria-hidden="true">\u2665</span></a> <div class="info svelte-1dqac8y"><a href="/about.html" target="_blank" rel="noopener" class="svelte-1dqac8y">About</a> <a href="/license.html" target="_blank" rel="noopener" class="svelte-1dqac8y">License</a></div></nav>'), uw = ee('<div role="separator" aria-orientation="vertical" aria-label="Pull out the tools" title="Pull out the tools"></div> <button type="button" class="toggle svelte-1dqac8y" data-shake=""> </button> <!>', 1);
  function dw(n, e) {
    ut(e, true);
    function t(m) {
      St.setActiveTool(m);
    }
    const r = 4;
    let i = G(false), o = G(null);
    function c(m) {
      var _a3;
      const S = m.currentTarget;
      S.setPointerCapture(m.pointerId);
      const P = m.clientX, T = Ht.width, $ = ((_a3 = l(o)) == null ? void 0 : _a3.getBoundingClientRect().width) ?? Ni, E = (B) => {
        const Z = $ + (B.clientX - P);
        N(i, Z < Ni - r), Yo(Z);
      }, R = () => {
        S.removeEventListener("pointermove", E), S.removeEventListener("pointerup", R), S.removeEventListener("pointercancel", R), l(i) && (N(i, false), Yo(T), gs());
      };
      S.addEventListener("pointermove", E), S.addEventListener("pointerup", R), S.addEventListener("pointercancel", R);
    }
    function d(m) {
      if (Ht.shown) return;
      const S = m.currentTarget;
      S.setPointerCapture(m.pointerId);
      const P = m.clientX;
      gs(), N(i, true);
      const T = (E) => {
        N(i, E.clientX - P < Ni - 40);
      }, $ = () => {
        S.removeEventListener("pointermove", T), S.removeEventListener("pointerup", $), S.removeEventListener("pointercancel", $), l(i) && gs(), N(i, false);
      };
      S.addEventListener("pointermove", T), S.addEventListener("pointerup", $), S.addEventListener("pointercancel", $);
    }
    var p = uw(), f = vt(p);
    let b;
    var w = O(f, 2), y = L(w, true);
    M(w);
    var x = O(w, 2);
    {
      var k = (m) => {
        var S = cw();
        let P, T;
        var $ = L(S);
        {
          var E = (F) => {
            var H = sw();
            q(F, H);
          };
          Ie($, (F) => {
            l(i) && F(E);
          });
        }
        var R = O($, 2), B = O(R, 4);
        Ze(B, 21, () => ja, (F) => F.id, (F, H) => {
          var J = lw(), pe = vt(J);
          {
            var ie = (Te) => {
              var me = ow(), Me = L(me, true);
              M(me), he(() => ue(Me, l(H).label)), q(Te, me);
            };
            Ie(pe, (Te) => {
              l(H).label && Te(ie);
            });
          }
          var le = O(pe, 2);
          Ze(le, 17, () => l(H).tools, (Te) => Te.id, (Te, me) => {
            var Me = aw();
            let we;
            var be = L(Me), _e = L(be, true);
            M(be);
            var Le = O(be, 2), ce = L(Le, true);
            M(Le);
            var V = O(Le, 2), z = L(V, true);
            M(V), M(Me), he((se, W) => {
              we = ft(Me, 1, "tool-item svelte-1dqac8y", null, we, {
                active: St.activeToolId === l(me).id
              }), Me.disabled = l(me).disabled, ae(Me, "title", se), ue(_e, l(me).shortcut ? `${l(me).shortcut}:` : ""), ue(ce, l(me).label), ue(z, W);
            }, [
              () => l(me).disabled ? `${l(me).label}: not yet` : `${l(me).shortcut}: ${uu(l(me))}`,
              () => Ga(l(me))
            ]), ye("click", Me, () => t(l(me).id)), q(Te, Me);
          }), q(F, J);
        }), M(B);
        var Z = O(B, 2);
        bn(2), M(S), Xt(S, (F) => N(o, F), () => l(o)), he(() => {
          P = ft(S, 1, "toolbar svelte-1dqac8y", null, P, {
            closing: l(i),
            sized: Ht.width !== null
          }), T = _t(S, "", T, {
            width: Ht.width !== null ? `${Ht.width}px` : null
          });
        }), ye("pointerdown", R, c), ye("dblclick", R, () => Yo(null)), ye("click", Z, function(...F) {
          dm == null ? void 0 : dm.apply(this, F);
        }), q(m, S);
      };
      Ie(x, (m) => {
        Ht.shown && m(k);
      });
    }
    he(() => {
      b = ft(f, 1, "grip svelte-1dqac8y", null, b, {
        open: Ht.shown
      }), ae(w, "aria-expanded", Ht.shown), ae(w, "title", Ht.shown ? "Hide the tools (the tool pie has them all)" : "Show the tools"), ae(w, "aria-label", Ht.shown ? "Hide the tools" : "Show the tools"), ue(y, Ht.shown ? "\xAB" : "\xBB");
    }), ye("pointerdown", f, d), ye("click", w, function(...m) {
      gs == null ? void 0 : gs.apply(this, m);
    }), q(n, p), dt();
  }
  Dt([
    "pointerdown",
    "click",
    "dblclick"
  ]);
  var fw = ee('<span class="coords svelte-zc36ri"> </span>'), hw = ee('<div data-shake="" aria-live="polite" role="status"><button type="button" class="open svelte-zc36ri" title="Show in the side panel"><span class="message-text svelte-zc36ri"> </span> <!></button></div>');
  function pw(n, e) {
    ut(e, true);
    function t() {
      const x = j.messageIndex;
      x < 0 || (Yu({
        index: x,
        important: j.messageImportant
      }) && En.show(x) ? zi("notice") : zi("messages"));
    }
    const r = "Welcome to Micropolis.", i = re(() => j.messageIndex >= 0 ? Cs(j.messageIndex) : r), o = re(() => j.messageIndex >= 0 && j.messageX >= 0);
    var c = hw();
    let d;
    var p = L(c), f = L(p), b = L(f, true);
    M(f);
    var w = O(f, 2);
    {
      var y = (x) => {
        var k = fw(), m = L(k);
        M(k), he(() => ue(m, `(${j.messageX ?? ""}, ${j.messageY ?? ""})`)), q(x, k);
      };
      Ie(w, (x) => {
        l(o) && x(y);
      });
    }
    M(p), M(c), he(() => {
      d = ft(c, 1, "message-bar svelte-zc36ri", null, d, {
        important: j.messageImportant
      }), p.disabled = j.messageIndex < 0, ue(b, l(i));
    }), ye("click", p, t), q(n, c), dt();
  }
  Dt([
    "click"
  ]);
  const xc = [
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
  ], Tc = (n) => xc[n - 1] ?? xc[0], Pi = (n) => mw[n - 1] ?? String(n);
  var gw = ee('<div class="zone-panel svelte-149p5rt" data-shake="" role="dialog"><div class="zone-header svelte-149p5rt"><span class="zone-title svelte-149p5rt"> </span> <span class="zone-tile svelte-149p5rt"> </span> <button type="button" class="zone-close svelte-149p5rt">Close</button></div> <dl class="zone-stats svelte-149p5rt"><div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Density</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Land value</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Crime</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Pollution</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Growth</dt> <dd class="svelte-149p5rt"> </dd></div></dl></div>');
  function vw(n, e) {
    ut(e, true);
    const t = re(() => j.zoneStatus);
    function r() {
      j.clearZoneStatus();
    }
    var i = gn(), o = vt(i);
    {
      var c = (d) => {
        var p = gw(), f = L(p), b = L(f), w = L(b, true);
        M(b);
        var y = O(b, 2), x = L(y);
        M(y);
        var k = O(y, 2);
        M(f);
        var m = O(f, 2), S = L(m), P = O(L(S), 2), T = L(P, true);
        M(P), M(S);
        var $ = O(S, 2), E = O(L($), 2), R = L(E, true);
        M(E), M($);
        var B = O($, 2), Z = O(L(B), 2), F = L(Z, true);
        M(Z), M(B);
        var H = O(B, 2), J = O(L(H), 2), pe = L(J, true);
        M(J), M(H);
        var ie = O(H, 2), le = O(L(ie), 2), Te = L(le, true);
        M(le), M(ie), M(m), M(p), he((me, Me, we, be, _e, Le, ce) => {
          ae(p, "aria-label", `Zone query: ${me ?? ""}`), ue(w, Me), ue(x, `Tile ${l(t).x ?? ""}, ${l(t).y ?? ""}`), ue(T, we), ue(R, be), ue(F, _e), ue(pe, Le), ue(Te, ce);
        }, [
          () => Tc(l(t).tileCategory),
          () => Tc(l(t).tileCategory),
          () => Pi(l(t).populationDensity),
          () => Pi(l(t).landValue),
          () => Pi(l(t).crimeRate),
          () => Pi(l(t).pollution),
          () => Pi(l(t).growthRate)
        ]), ye("click", k, r), q(d, p);
      };
      Ie(o, (d) => {
        l(t).visible && St.activeToolId === "query" && d(c);
      });
    }
    q(n, i), dt();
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
      const [p, f] = this.worldToLayer(e, t), b = Math.max(1, d / this.scale), w = b * b, y = Math.max(0, Math.floor(p - b)), x = Math.min(this.width - 1, Math.ceil(p + b)), k = Math.max(0, Math.floor(f - b)), m = Math.min(this.height - 1, Math.ceil(f + b));
      for (let S = k; S <= m; S++) for (let P = y; P <= x; P++) {
        const T = P - p, $ = S - f;
        if (T * T + $ * $ > w) continue;
        const E = 1 - Math.sqrt(T * T + $ * $) / b, R = (S * this.width + P) * 4, B = c * E;
        this.data[R] = Math.min(255, this.data[R] + r * B), this.data[R + 1] = Math.min(255, this.data[R + 1] + i * B), this.data[R + 2] = Math.min(255, this.data[R + 2] + o * B), this.data[R + 3] = Math.min(255, this.data[R + 3] + B * 255);
      }
    }
    depositHex(e, t, r, i, o) {
      const c = ww(r);
      this.deposit(e, t, c[0], c[1], c[2], i, o);
    }
    fillFromTileGrid(e, t, r, i, o = 16, c = 16) {
      const d = bw(e, t * r);
      for (let p = 0; p < this.height; p++) for (let f = 0; f < this.width; f++) {
        const b = (f + 0.5) * this.scale / o, w = (p + 0.5) * this.scale / c, y = Math.min(t - 1, Math.max(0, Math.floor(b))), x = Math.min(r - 1, Math.max(0, Math.floor(w))), k = e[x * t + y] ?? 0, m = d > 0 ? k / d : 0, [S, P, T, $] = i(m), E = (p * this.width + f) * 4;
        this.data[E] = S, this.data[E + 1] = P, this.data[E + 2] = T, this.data[E + 3] = $;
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
      for (let d = 1; d < o - 1; d++) for (let p = 1; p < i - 1; p++) {
        const f = (d * i + p) * 4;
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
    ]), d = Math.max(0, Math.min(o[0], c[0])), p = Math.max(0, Math.min(o[1], c[1])), f = Math.min(e.worldWidth, Math.max(o[0], c[0])), b = Math.min(e.worldHeight, Math.max(o[1], c[1])), w = Math.floor(d / e.scale), y = Math.floor(p / e.scale), x = Math.max(1, Math.ceil((f - d) / e.scale)), k = Math.max(1, Math.ceil((b - p) / e.scale)), [m, S] = t.worldPixelToScreen([
      d,
      p
    ]), [P, T] = t.worldPixelToScreen([
      f,
      b
    ]), $ = P - m, E = T - S;
    n.save(), n.globalCompositeOperation = r, n.drawImage(i, w, y, x, k, m, S, $, E), n.restore();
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
  var Aw = ee('<canvas class="atmospheric-layer-canvas svelte-kh3ffg" aria-hidden="true"></canvas>');
  function Pw(n, e) {
    ut(e, true);
    let t = G(null);
    function r() {
      if (!l(t)) return;
      const c = l(t).getContext("2d");
      if (c) {
        c.clearRect(0, 0, l(t).width, l(t).height);
        for (const d of Tw()) {
          const p = _w(d);
          p && kw(c, p, e.viewport, Ew(d));
        }
      }
    }
    yt(() => {
      e.viewport.panX, e.viewport.panY, e.viewport.zoom, e.viewport.screenWidth, e.viewport.screenHeight, r();
    }), yt(() => {
      l(t) && (l(t).width = e.viewport.screenWidth, l(t).height = e.viewport.screenHeight, r());
    });
    var i = {
      refresh: r
    }, o = Aw();
    return Xt(o, (c) => N(t, c), () => l(t)), q(n, o), dt(i);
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
      const d = Og(e, c.type);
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
  const Ec = {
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
  }, Rw = 6, Cw = 2;
  function Zu(n, e, t, r) {
    const i = [];
    let o = e;
    const c = n.toUpperCase();
    for (const d of c) {
      const p = Ec[d] ?? Ec[" "];
      for (const f of p) {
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
      o += (Rw + Cw) * r;
    }
    return i;
  }
  function Qu(n, e) {
    const t = [];
    for (let r = 0; r < n.length - 1; r++) {
      const i = n[r], o = n[r + 1], c = o.x - i.x, d = o.y - i.y, p = Math.hypot(c, d);
      if (p < 0.5) continue;
      const f = Math.atan2(d, c), b = Math.max(1, Math.ceil(p / e));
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
  const Iw = [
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
  ], Lw = "skywriting-smoke", ys = 14, Ow = 0.55, Fw = 8, Nw = 2;
  let Qn = G(false), er = G(960), tr = G(320), ti = G(0), rl = G("#ff6688"), wr = G(false), pn = G(null);
  const Ac = /* @__PURE__ */ new Set();
  function ed() {
    const n = j.wasmModule, e = 16;
    return {
      w: ((n == null ? void 0 : n.WORLD_W) ?? 120) * e,
      h: ((n == null ? void 0 : n.WORLD_H) ?? 100) * e
    };
  }
  function Dw() {
    const { w: n, h: e } = ed();
    return Sw(Lw, n, e, {
      animate: true
    });
  }
  function Pc(n, e, t) {
    Dw().depositHex(n, e, t, Ow, Fw);
  }
  function td() {
    return N(Qn, !l(Qn)), l(Qn) && N(pn, null), l(Qn);
  }
  function Mc() {
    return l(Qn);
  }
  function Uw(n) {
    if (!l(Qn) || n.target instanceof HTMLInputElement || n.target instanceof HTMLTextAreaElement) return false;
    const e = n.key;
    return e === "ArrowLeft" ? (N(er, l(er) - ys), N(ti, Math.PI, true), N(wr, true), n.preventDefault(), true) : e === "ArrowRight" ? (N(er, l(er) + ys), N(ti, 0), N(wr, true), n.preventDefault(), true) : e === "ArrowUp" ? (N(tr, l(tr) - ys), N(ti, -Math.PI / 2), N(wr, true), n.preventDefault(), true) : e === "ArrowDown" ? (N(tr, l(tr) + ys), N(ti, Math.PI / 2), N(wr, true), n.preventDefault(), true) : e === " " ? (N(wr, true), n.preventDefault(), true) : e.length === 1 && /[a-zA-Z0-9!?.\- ]/.test(e) ? ($w(e), n.preventDefault(), true) : false;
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
    const t = Zu(n, l(er), l(tr), 12), r = Qu(t, 4);
    r.length !== 0 && N(pn, {
      text: n,
      color: l(rl),
      path: r,
      index: 0
    }, true);
  }
  function nd(n, e = {}) {
    const { w: t, h: r } = ed(), i = e.pixelScale ?? 12, o = Zu(n, e.centerWorldX ?? t * 0.15, e.centerWorldY ?? r * 0.2, i), c = Qu(o, 4);
    c.length !== 0 && (N(er, c[0].x, true), N(tr, c[0].y, true), N(pn, {
      text: n,
      color: e.color ?? l(rl),
      path: c,
      index: 0
    }, true), rd());
  }
  function Ww() {
    if (xw(), l(Qn) && l(wr) && Pc(l(er), l(tr), l(rl)), l(pn)) {
      for (let n = 0; n < Nw && l(pn).index < l(pn).path.length; n++) {
        const e = l(pn).path[l(pn).index];
        l(pn).index += 1, N(er, e.x, true), N(tr, e.y, true), N(ti, e.heading, true), Pc(e.x, e.y, l(pn).color);
      }
      l(pn).index >= l(pn).path.length && N(pn, null);
    }
    rd();
  }
  function rd() {
    const n = [];
    (l(Qn) || l(pn)) && n.push({
      id: "skywriting-airplane",
      source: "plugin",
      manifestId: "airplane",
      packId: "classic",
      frame: 2,
      worldX: l(er),
      worldY: l(tr),
      heading: l(ti),
      zIndex: 100
    }), Ap(n);
  }
  function zw() {
    const n = j.cityPop;
    for (const e of Iw) n >= e.pop && !Ac.has(e.pop) && (Ac.add(e.pop), nd(e.message, {
      color: e.color
    }));
  }
  var Hw = ee("<!> <!>", 1), Vw = ee('<div class="software-sprite-layer svelte-ulsoaj" aria-hidden="true"><!></div>');
  function Yw(n, e) {
    ut(e, true);
    let t = lt(e, "simulator", 3, null), r = lt(e, "draw", 3, true), i = G(null);
    const o = re(Wi), c = re(() => e.getViewport() ?? null);
    function d() {
      var _a3, _b2;
      const x = ((_a3 = t()) == null ? void 0 : _a3.micropolis) ?? null;
      x && Ep(Mw(x, "classic")), zw(), Ww(), (_b2 = l(i)) == null ? void 0 : _b2.refresh();
    }
    function p(x) {
      if (x.key === "`" || x.key === "F9") {
        const k = td();
        console.info(`Skywriting pilot: ${k ? "ON" : "OFF"} (arrows + space = smoke, type letters to paint)`), x.preventDefault();
        return;
      }
      Mc() && Uw(x);
    }
    function f(x) {
      Mc() && Bw(x);
    }
    yt(() => {
      j.cityPop, j.mapRevision, d();
    }), yt(() => {
      if (typeof requestAnimationFrame > "u") return;
      let x = 0;
      const k = () => {
        d(), x = requestAnimationFrame(k);
      };
      return x = requestAnimationFrame(k), () => cancelAnimationFrame(x);
    });
    var b = Vw();
    Bn("keydown", di, p), Bn("keyup", di, f);
    var w = L(b);
    {
      var y = (x) => {
        var k = Hw(), m = vt(k);
        Xt(Pw(m, {
          get viewport() {
            return l(c);
          }
        }), (T) => N(i, T, true), () => l(i));
        var S = O(m, 2);
        {
          var P = (T) => {
            var $ = gn(), E = vt($);
            Ze(E, 17, () => l(o), (R) => R.id, (R, B) => {
              Ju(R, {
                get instance() {
                  return l(B);
                },
                get viewport() {
                  return l(c);
                }
              });
            }), q(T, $);
          };
          Ie(S, (T) => {
            r() && T(P);
          });
        }
        q(x, k);
      };
      Ie(w, (x) => {
        l(c) && x(y);
      });
    }
    M(b), q(n, b), dt();
  }
  var qw = ee("<div></div>"), jw = ee('<div class="cursor-label svelte-fhhs4o"> </div>'), Xw = ee('<div class="cursor-avatar svelte-fhhs4o" aria-hidden="true"></div>'), Gw = ee("<!> <!> <!>", 1), Kw = ee('<div class="cursor-layer-root" aria-hidden="true"></div>'), Jw = ee('<div class="cursor-layer-dev svelte-fhhs4o" aria-hidden="true"></div>'), Zw = ee("<!> <!>", 1);
  function Qw(n, e) {
    ut(e, true);
    let t = lt(e, "backend", 3, "dom"), r = lt(e, "presences", 19, () => []), i = lt(e, "dev", 3, false), o = lt(e, "domFrameRects", 19, () => ({}));
    const c = re(() => t() === "webgpu" || t() === "both"), d = re(() => t() === "dom" || t() === "svg" || t() === "both");
    yt(() => {
      l(c) && e.sink && e.sink.setPresences(r());
    });
    const p = kt(op()), f = re(() => r().filter((R) => {
      var _a3;
      return R.visible ? (((_a3 = R.representations.dom) == null ? void 0 : _a3.length) ?? 0) > 0 ? true : l(d) && R.anchorSpace === "world-tile" : false;
    }));
    function b(R) {
      var _a3;
      const B = R.playerId, Z = [];
      return R.anchorSpace === "world-tile" && Z.push(`editing-tool-cursor/${B}/inner/bounds`, `editing-tool-cursor/${B}/outer/bounds`), (R.anchorSpace === "screen" || ((_a3 = R.avatar) == null ? void 0 : _a3.attachTo) === "pointer") && Z.push(`pointer-cursors/${B}/hotspot/point`), R.avatar && Z.push(`player-avatars/${B}/icon/bounds`), Z;
    }
    function w() {
      return [
        ...new Set(r().flatMap((R) => b(R)))
      ];
    }
    function y(R) {
      return R.representations.dom ?? [];
    }
    function x() {
      const R = {};
      for (const B of r()) B.visible && (B.anchorSpace === "world-tile" && B.tile && (R[`editing-tool-cursor/${B.playerId}`] = {
        toolId: B.toolId,
        tileX: B.tile.x,
        tileY: B.tile.y,
        tw: B.tile.w ?? 1,
        th: B.tile.h ?? 1,
        styleId: B.styleId,
        rimPolicy: B.rimPolicy ?? (B.local ? "fat" : "thin")
      }), B.anchorSpace === "world-pixel" && B.worldPx && (R[`world-strokes/${B.playerId}`] = {
        toolId: B.toolId,
        x: B.worldPx.x,
        y: B.worldPx.y,
        stroke: B.stroke
      }), B.screen && (R[`pointer-cursors/${B.playerId}`] = {
        x: B.screen.x,
        y: B.screen.y,
        visible: B.visible
      }), B.avatar && (R[`player-avatars/${B.playerId}`] = {
        spriteId: B.avatar.spriteId,
        attachTo: B.avatar.attachTo
      }));
      return R;
    }
    function k() {
      if (!l(c) || !e.stage) return;
      const R = x();
      Object.keys(R).length > 0 && e.stage.measureWrite({
        op: "write",
        schema_version: 1,
        patches: R
      }), e.stage.render();
      const B = w();
      if (B.length > 0) {
        const Z = e.stage.measurePatch(B, p.frame);
        sp(p, Z);
      }
    }
    function m(R) {
      return p.values[R];
    }
    yt(() => {
      r(), e.localPointer, k();
    });
    var S = Zw(), P = vt(S);
    {
      var T = (R) => {
        var B = Kw();
        Ze(B, 21, () => l(f), (Z) => Z.playerId, (Z, F) => {
          var H = Gw(), J = vt(H);
          {
            var pe = (_e) => {
              const Le = re(() => o()[l(F).playerId]), ce = re(() => m(`editing-tool-cursor/${l(F).playerId}/outer/bounds`));
              var V = gn(), z = vt(V);
              {
                var se = (W) => {
                  const Q = re(() => l(Le) ?? l(ce).bounds);
                  var ve = qw();
                  let te;
                  he(() => {
                    te = ft(ve, 1, "cursor-tool-frame svelte-fhhs4o", null, te, {
                      local: l(F).local
                    }), _t(ve, `left:${l(Q).x ?? ""}px; top:${l(Q).y ?? ""}px; width:${l(Q).w ?? ""}px; height:${l(Q).h ?? ""}px;`);
                  }), q(W, ve);
                };
                Ie(z, (W) => {
                  var _a3;
                  (l(Le) || ((_a3 = l(ce)) == null ? void 0 : _a3.bounds)) && W(se);
                });
              }
              q(_e, V);
            }, ie = re(() => y(l(F)).includes("label") || y(l(F)).length === 0 && l(F).anchorSpace === "world-tile");
            Ie(J, (_e) => {
              l(ie) && _e(pe);
            });
          }
          var le = O(J, 2);
          {
            var Te = (_e) => {
              const Le = re(() => m(`editing-tool-cursor/${l(F).playerId}/outer/bounds`));
              var ce = gn(), V = vt(ce);
              {
                var z = (se) => {
                  var W = jw(), Q = L(W, true);
                  M(W), he(() => {
                    _t(W, `left:${l(Le).bounds.x ?? ""}px; top:${l(Le).bounds.y + l(Le).bounds.h}px;`), ue(Q, l(F).toolId);
                  }), q(se, W);
                };
                Ie(V, (se) => {
                  var _a3;
                  ((_a3 = l(Le)) == null ? void 0 : _a3.bounds) && se(z);
                });
              }
              q(_e, ce);
            }, me = re(() => y(l(F)).includes("label"));
            Ie(le, (_e) => {
              l(me) && _e(Te);
            });
          }
          var Me = O(le, 2);
          {
            var we = (_e) => {
              const Le = re(() => m(`player-avatars/${l(F).playerId}/icon/bounds`));
              var ce = gn(), V = vt(ce);
              {
                var z = (se) => {
                  var W = Xw();
                  he(() => _t(W, `left:${l(Le).bounds.x ?? ""}px; top:${l(Le).bounds.y ?? ""}px; width:${l(Le).bounds.w ?? ""}px; height:${l(Le).bounds.h ?? ""}px;`)), q(se, W);
                };
                Ie(V, (se) => {
                  var _a3;
                  ((_a3 = l(Le)) == null ? void 0 : _a3.bounds) && se(z);
                });
              }
              q(_e, ce);
            }, be = re(() => y(l(F)).includes("avatar") && l(F).avatar);
            Ie(Me, (_e) => {
              l(be) && _e(we);
            });
          }
          q(Z, H);
        }), M(B), q(R, B);
      };
      Ie(P, (R) => {
        l(d) && R(T);
      });
    }
    var $ = O(P, 2);
    {
      var E = (R) => {
        var B = Jw();
        he(() => _t(B, `left:${e.localPointer.x ?? ""}px; top:${e.localPointer.y ?? ""}px;`)), q(R, B);
      };
      Ie($, (R) => {
        i() && e.localPointer && !e.stage && R(E);
      });
    }
    q(n, S), dt();
  }
  const il = Symbol.for("yaml.alias"), Fa = Symbol.for("yaml.document"), br = Symbol.for("yaml.map"), id = Symbol.for("yaml.pair"), jn = Symbol.for("yaml.scalar"), vi = Symbol.for("yaml.seq"), Mn = Symbol.for("yaml.node.type"), yi = (n) => !!n && typeof n == "object" && n[Mn] === il, Xi = (n) => !!n && typeof n == "object" && n[Mn] === Fa, Gi = (n) => !!n && typeof n == "object" && n[Mn] === br, Nt = (n) => !!n && typeof n == "object" && n[Mn] === id, xt = (n) => !!n && typeof n == "object" && n[Mn] === jn, Ki = (n) => !!n && typeof n == "object" && n[Mn] === vi;
  function Ot(n) {
    if (n && typeof n == "object") switch (n[Mn]) {
      case br:
      case vi:
        return true;
    }
    return false;
  }
  function Ft(n) {
    if (n && typeof n == "object") switch (n[Mn]) {
      case il:
      case br:
      case jn:
      case vi:
        return true;
    }
    return false;
  }
  const sd = (n) => (xt(n) || Ot(n)) && !!n.anchor, Rr = Symbol("break visit"), eb = Symbol("skip children"), Ui = Symbol("remove node");
  function wi(n, e) {
    const t = tb(e);
    Xi(n) ? ni(null, n.contents, t, Object.freeze([
      n
    ])) === Ui && (n.contents = null) : ni(null, n, t, Object.freeze([]));
  }
  wi.BREAK = Rr;
  wi.SKIP = eb;
  wi.REMOVE = Ui;
  function ni(n, e, t, r) {
    const i = nb(n, e, t, r);
    if (Ft(i) || Nt(i)) return rb(n, r, i), ni(n, i, t, r);
    if (typeof i != "symbol") {
      if (Ot(e)) {
        r = Object.freeze(r.concat(e));
        for (let o = 0; o < e.items.length; ++o) {
          const c = ni(o, e.items[o], t, r);
          if (typeof c == "number") o = c - 1;
          else {
            if (c === Rr) return Rr;
            c === Ui && (e.items.splice(o, 1), o -= 1);
          }
        }
      } else if (Nt(e)) {
        r = Object.freeze(r.concat(e));
        const o = ni("key", e.key, t, r);
        if (o === Rr) return Rr;
        o === Ui && (e.key = null);
        const c = ni("value", e.value, t, r);
        if (c === Rr) return Rr;
        c === Ui && (e.value = null);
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
    if (Ki(e)) return (_b2 = t.Seq) == null ? void 0 : _b2.call(t, n, e, r);
    if (Nt(e)) return (_c2 = t.Pair) == null ? void 0 : _c2.call(t, n, e, r);
    if (xt(e)) return (_d2 = t.Scalar) == null ? void 0 : _d2.call(t, n, e, r);
    if (yi(e)) return (_e = t.Alias) == null ? void 0 : _e.call(t, n, e, r);
  }
  function rb(n, e, t) {
    const r = e[e.length - 1];
    if (Ot(r)) r.items[n] = t;
    else if (Nt(r)) n === "key" ? r.key = t : r.value = t;
    else if (Xi(r)) r.contents = t;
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
  class on {
    constructor(e, t) {
      this.docStart = null, this.docEnd = false, this.yaml = Object.assign({}, on.defaultYaml, e), this.tags = Object.assign({}, on.defaultTags, t);
    }
    clone() {
      const e = new on(this.yaml, this.tags);
      return e.docStart = this.docStart, e;
    }
    atDocument() {
      const e = new on(this.yaml, this.tags);
      switch (this.yaml.version) {
        case "1.1":
          this.atNextDocument = true;
          break;
        case "1.2":
          this.atNextDocument = false, this.yaml = {
            explicit: on.defaultYaml.explicit,
            version: "1.2"
          }, this.tags = Object.assign({}, on.defaultTags);
          break;
      }
      return e;
    }
    add(e, t) {
      this.atNextDocument && (this.yaml = {
        explicit: on.defaultYaml.explicit,
        version: "1.1"
      }, this.tags = Object.assign({}, on.defaultTags), this.atNextDocument = false);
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
      if (e && r.length > 0 && Ft(e.contents)) {
        const o = {};
        wi(e.contents, (c, d) => {
          Ft(d) && d.tag && (o[d.tag] = true);
        }), i = Object.keys(o);
      } else i = [];
      for (const [o, c] of r) o === "!!" && c === "tag:yaml.org,2002:" || (!e || i.some((d) => d.startsWith(c))) && t.push(`%TAG ${o} ${c}`);
      return t.join(`
`);
    }
  }
  on.defaultYaml = {
    explicit: false,
    version: "1.2"
  };
  on.defaultTags = {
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
          if (typeof c == "object" && c.anchor && (xt(c.node) || Ot(c.node))) c.node.anchor = c.anchor;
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
  function Pn(n, e, t) {
    if (Array.isArray(n)) return n.map((r, i) => Pn(r, String(i), t));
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
  class sl {
    constructor(e) {
      Object.defineProperty(this, Mn, {
        value: e
      });
    }
    clone() {
      const e = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
      return this.range && (e.range = this.range.slice()), e;
    }
    toJS(e, { mapAsMap: t, maxAliasCount: r, onAnchor: i, reviver: o } = {}) {
      if (!Xi(e)) throw new TypeError("A document argument is required");
      const c = {
        anchors: /* @__PURE__ */ new Map(),
        doc: e,
        keep: true,
        mapAsMap: t === true,
        mapKeyWarned: false,
        maxAliasCount: typeof r == "number" ? r : 100
      }, d = Pn(this, "", c);
      if (typeof i == "function") for (const { count: p, res: f } of c.anchors.values()) i(f, p);
      return typeof o == "function" ? ri(o, {
        "": d
      }, "", d) : d;
    }
  }
  class ol extends sl {
    constructor(e) {
      super(il), this.source = e, Object.defineProperty(this, "tag", {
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
        const p = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
        throw new ReferenceError(p);
      }
      let d = r.get(c);
      if (d || (Pn(c, null, t), d = r.get(c)), (d == null ? void 0 : d.res) === void 0) {
        const p = "This should not happen: Alias anchor was not resolved?";
        throw new ReferenceError(p);
      }
      if (o >= 0 && (d.count += 1, d.aliasCount === 0 && (d.aliasCount = Ps(i, c, r)), d.count * d.aliasCount > o)) {
        const p = "Excessive alias count indicates a resource exhaustion attack";
        throw new ReferenceError(p);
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
  function Ps(n, e, t) {
    if (yi(e)) {
      const r = e.resolve(n), i = t && r && t.get(r);
      return i ? i.count * i.aliasCount : 0;
    } else if (Ot(e)) {
      let r = 0;
      for (const i of e.items) {
        const o = Ps(n, i, t);
        o > r && (r = o);
      }
      return r;
    } else if (Nt(e)) {
      const r = Ps(n, e.key, t), i = Ps(n, e.value, t);
      return Math.max(r, i);
    }
    return 1;
  }
  const cd = (n) => !n || typeof n != "function" && typeof n != "object";
  class We extends sl {
    constructor(e) {
      super(jn), this.value = e;
    }
    toJSON(e, t) {
      return (t == null ? void 0 : t.keep) ? this.value : Pn(this.value, e, t);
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
  function Hi(n, e, t) {
    var _a3, _b2, _c2;
    if (Xi(n) && (n = n.contents), Ft(n)) return n;
    if (Nt(n)) {
      const w = (_b2 = (_a3 = t.schema[br]).createNode) == null ? void 0 : _b2.call(_a3, t.schema, null, t);
      return w.items.push(n), w;
    }
    (n instanceof String || n instanceof Number || n instanceof Boolean || typeof BigInt < "u" && n instanceof BigInt) && (n = n.valueOf());
    const { aliasDuplicateObjects: r, onAnchor: i, onTagObj: o, schema: c, sourceObjects: d } = t;
    let p;
    if (r && n && typeof n == "object") {
      if (p = d.get(n), p) return p.anchor ?? (p.anchor = i(n)), new ol(p.anchor);
      p = {
        anchor: null,
        node: null
      }, d.set(n, p);
    }
    (e == null ? void 0 : e.startsWith("!!")) && (e = ab + e.slice(2));
    let f = lb(n, e, c.tags);
    if (!f) {
      if (n && typeof n.toJSON == "function" && (n = n.toJSON()), !n || typeof n != "object") {
        const w = new We(n);
        return p && (p.node = w), w;
      }
      f = n instanceof Map ? c[br] : Symbol.iterator in Object(n) ? c[vi] : c[br];
    }
    o && (o(f), delete t.onTagObj);
    const b = (f == null ? void 0 : f.createNode) ? f.createNode(t.schema, n, t) : typeof ((_c2 = f == null ? void 0 : f.nodeClass) == null ? void 0 : _c2.from) == "function" ? f.nodeClass.from(t.schema, n, t) : new We(n);
    return e ? b.tag = e : f.default || (b.tag = f.tag), p && (p.node = b), b;
  }
  function Xs(n, e, t) {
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
    return Hi(r, void 0, {
      aliasDuplicateObjects: false,
      keepUndefined: false,
      onAnchor: () => {
        throw new Error("This should not happen, please report a bug.");
      },
      schema: n,
      sourceObjects: /* @__PURE__ */ new Map()
    });
  }
  const Ci = (n) => n == null || typeof n == "object" && !!n[Symbol.iterator]().next().done;
  class ud extends sl {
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
      return e && (t.schema = e), t.items = t.items.map((r) => Ft(r) || Nt(r) ? r.clone(e) : r), this.range && (t.range = this.range.slice()), t;
    }
    addIn(e, t) {
      if (Ci(e)) this.add(t);
      else {
        const [r, ...i] = e, o = this.get(r, true);
        if (Ot(o)) o.addIn(i, t);
        else if (o === void 0 && this.schema) this.set(r, Xs(this.schema, i, t));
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
      return i.length === 0 ? !t && xt(o) ? o.value : o : Ot(o) ? o.getIn(i, t) : void 0;
    }
    hasAllNullValues(e) {
      return this.items.every((t) => {
        if (!Nt(t)) return false;
        const r = t.value;
        return r == null || e && xt(r) && r.value == null && !r.commentBefore && !r.comment && !r.tag;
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
        else if (o === void 0 && this.schema) this.set(r, Xs(this.schema, i, t));
        else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${i}`);
      }
    }
  }
  const cb = (n) => n.replace(/^(?!$)(?: $)?/gm, "#");
  function nr(n, e) {
    return /^\n+$/.test(n) ? n.substring(1) : e ? n.replace(/^(?! *$)/gm, e) : n;
  }
  const Lr = (n, e, t) => n.endsWith(`
`) ? nr(t, e) : t.includes(`
`) ? `
` + nr(t, e) : (n.endsWith(" ") ? "" : " ") + t, dd = "flow", Na = "block", Ms = "quoted";
  function io(n, e, t = "flow", { indentAtStart: r, lineWidth: i = 80, minContentWidth: o = 20, onFold: c, onOverflow: d } = {}) {
    if (!i || i < 0) return n;
    i < o && (o = 0);
    const p = Math.max(1 + o, 1 + i - e.length);
    if (n.length <= p) return n;
    const f = [], b = {};
    let w = i - e.length;
    typeof r == "number" && (r > i - Math.max(2, o) ? f.push(0) : w = i - r);
    let y, x, k = false, m = -1, S = -1, P = -1;
    t === Na && (m = Rc(n, m, e.length), m !== -1 && (w = m + p));
    for (let $; $ = n[m += 1]; ) {
      if (t === Ms && $ === "\\") {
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
        P = m;
      }
      if ($ === `
`) t === Na && (m = Rc(n, m, e.length)), w = m + e.length + p, y = void 0;
      else {
        if ($ === " " && x && x !== " " && x !== `
` && x !== "	") {
          const E = n[m + 1];
          E && E !== " " && E !== `
` && E !== "	" && (y = m);
        }
        if (m >= w) if (y) f.push(y), w = y + p, y = void 0;
        else if (t === Ms) {
          for (; x === " " || x === "	"; ) x = $, $ = n[m += 1], k = true;
          const E = m > P + 1 ? m - 2 : S - 1;
          if (b[E]) return n;
          f.push(E), b[E] = true, w = E + p, y = void 0;
        } else k = true;
      }
      x = $;
    }
    if (k && d && d(), f.length === 0) return n;
    c && c();
    let T = n.slice(0, f[0]);
    for (let $ = 0; $ < f.length; ++$) {
      const E = f[$], R = f[$ + 1] || n.length;
      E === 0 ? T = `
${e}${n.slice(0, R)}` : (t === Ms && b[E] && (T += `${n[E]}\\`), T += `
${e}${n.slice(E + 1, R)}`);
    }
    return T;
  }
  function Rc(n, e, t) {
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
  const so = (n, e) => ({
    indentAtStart: e ? n.indent.length : n.indentAtStart,
    lineWidth: n.options.lineWidth,
    minContentWidth: n.options.minContentWidth
  }), oo = (n) => /^(%|---|\.\.\.)/m.test(n);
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
  function Bi(n, e) {
    const t = JSON.stringify(n);
    if (e.options.doubleQuotedAsJSON) return t;
    const { implicitKey: r } = e, i = e.options.doubleQuotedMinMultiLineLength, o = e.indent || (oo(n) ? "  " : "");
    let c = "", d = 0;
    for (let p = 0, f = t[p]; f; f = t[++p]) if (f === " " && t[p + 1] === "\\" && t[p + 2] === "n" && (c += t.slice(d, p) + "\\ ", p += 1, d = p, f = "\\"), f === "\\") switch (t[p + 1]) {
      case "u":
        {
          c += t.slice(d, p);
          const b = t.substr(p + 2, 4);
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
              b.substr(0, 2) === "00" ? c += "\\x" + b.substr(2) : c += t.substr(p, 6);
          }
          p += 5, d = p + 1;
        }
        break;
      case "n":
        if (r || t[p + 2] === '"' || t.length < i) p += 1;
        else {
          for (c += t.slice(d, p) + `

`; t[p + 2] === "\\" && t[p + 3] === "n" && t[p + 4] !== '"'; ) c += `
`, p += 2;
          c += o, t[p + 2] === " " && (c += "\\"), p += 1, d = p + 1;
        }
        break;
      default:
        p += 1;
    }
    return c = d ? c + t.slice(d) : t, r ? c : io(c, o, Ms, so(e, false));
  }
  function Da(n, e) {
    if (e.options.singleQuote === false || e.implicitKey && n.includes(`
`) || /[ \t]\n|\n[ \t]/.test(n)) return Bi(n, e);
    const t = e.indent || (oo(n) ? "  " : ""), r = "'" + n.replace(/'/g, "''").replace(/\n+/g, `$&
${t}`) + "'";
    return e.implicitKey ? r : io(r, t, dd, so(e, false));
  }
  function ii(n, e) {
    const { singleQuote: t } = e.options;
    let r;
    if (t === false) r = Bi;
    else {
      const i = n.includes('"'), o = n.includes("'");
      i && !o ? r = Da : o && !i ? r = Bi : r = t ? Da : Bi;
    }
    return r(n, e);
  }
  let Ua;
  try {
    Ua = new RegExp(`(^|(?<!
))
+(?!
|$)`, "g");
  } catch {
    Ua = /\n+(?!\n|$)/g;
  }
  function Rs({ comment: n, type: e, value: t }, r, i, o) {
    const { blockQuote: c, commentString: d, lineWidth: p } = r.options;
    if (!c || /\n[\t ]+$/.test(t)) return ii(t, r);
    const f = r.indent || (r.forceBlockIndent || oo(t) ? "  " : ""), b = c === "literal" ? true : c === "folded" || e === We.BLOCK_FOLDED ? false : e === We.BLOCK_LITERAL ? true : !ub(t, p, f.length);
    if (!t) return b ? `|
` : `>
`;
    let w, y;
    for (y = t.length; y > 0; --y) {
      const R = t[y - 1];
      if (R !== `
` && R !== "	" && R !== " ") break;
    }
    let x = t.substring(y);
    const k = x.indexOf(`
`);
    k === -1 ? w = "-" : t === x || k !== x.length - 1 ? (w = "+", o && o()) : w = "", x && (t = t.slice(0, -x.length), x[x.length - 1] === `
` && (x = x.slice(0, -1)), x = x.replace(Ua, `$&${f}`));
    let m = false, S, P = -1;
    for (S = 0; S < t.length; ++S) {
      const R = t[S];
      if (R === " ") m = true;
      else if (R === `
`) P = S;
      else break;
    }
    let T = t.substring(0, P < S ? P + 1 : S);
    T && (t = t.substring(T.length), T = T.replace(/\n+/g, `$&${f}`));
    let E = (m ? f ? "2" : "1" : "") + w;
    if (n && (E += " " + d(n.replace(/ ?[\r\n]+/g, " ")), i && i()), !b) {
      const R = t.replace(/\n+/g, `
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g, "$1$2").replace(/\n+/g, `$&${f}`);
      let B = false;
      const Z = so(r, true);
      c !== "folded" && e !== We.BLOCK_FOLDED && (Z.onOverflow = () => {
        B = true;
      });
      const F = io(`${T}${R}${x}`, f, Na, Z);
      if (!B) return `>${E}
${f}${F}`;
    }
    return t = t.replace(/\n+/g, `$&${f}`), `|${E}
${f}${T}${t}${x}`;
  }
  function db(n, e, t, r) {
    const { type: i, value: o } = n, { actualString: c, implicitKey: d, indent: p, indentStep: f, inFlow: b } = e;
    if (d && o.includes(`
`) || b && /[[\]{},]/.test(o)) return ii(o, e);
    if (/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(o)) return d || b || !o.includes(`
`) ? ii(o, e) : Rs(n, e, t, r);
    if (!d && !b && i !== We.PLAIN && o.includes(`
`)) return Rs(n, e, t, r);
    if (oo(o)) {
      if (p === "") return e.forceBlockIndent = true, Rs(n, e, t, r);
      if (d && p === f) return ii(o, e);
    }
    const w = o.replace(/\n+/g, `$&
${p}`);
    if (c) {
      const y = (m) => {
        var _a3;
        return m.default && m.tag !== "tag:yaml.org,2002:str" && ((_a3 = m.test) == null ? void 0 : _a3.test(w));
      }, { compat: x, tags: k } = e.doc.schema;
      if (k.some(y) || (x == null ? void 0 : x.some(y))) return ii(o, e);
    }
    return d ? w : io(w, p, dd, so(e, false));
  }
  function al(n, e, t, r) {
    const { implicitKey: i, inFlow: o } = e, c = typeof n.value == "string" ? n : Object.assign({}, n, {
      value: String(n.value)
    });
    let { type: d } = n;
    d !== We.QUOTE_DOUBLE && /[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(c.value) && (d = We.QUOTE_DOUBLE);
    const p = (b) => {
      switch (b) {
        case We.BLOCK_FOLDED:
        case We.BLOCK_LITERAL:
          return i || o ? ii(c.value, e) : Rs(c, e, t, r);
        case We.QUOTE_DOUBLE:
          return Bi(c.value, e);
        case We.QUOTE_SINGLE:
          return Da(c.value, e);
        case We.PLAIN:
          return db(c, e, t, r);
        default:
          return null;
      }
    };
    let f = p(d);
    if (f === null) {
      const { defaultKeyType: b, defaultStringType: w } = e.options, y = i && b || w;
      if (f = p(y), f === null) throw new Error(`Unsupported default string type ${y}`);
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
    if (xt(e)) {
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
    const i = [], o = (xt(n) || Ot(n)) && n.anchor;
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
    const o = Ft(n) ? n : e.doc.createNode(n, {
      onTagObj: (p) => i = p
    });
    i ?? (i = fb(e.doc.schema.tags, o));
    const c = hb(o, i, e);
    c.length > 0 && (e.indentAtStart = (e.indentAtStart ?? 0) + c.length + 1);
    const d = typeof i.stringify == "function" ? i.stringify(o, e, t, r) : xt(o) ? al(o, e, t, r) : o.toString(e, t, r);
    return c ? xt(o) || d[0] === "{" || d[0] === "[" ? `${c} ${d}` : `${c}
${e.indent}${d}` : d;
  }
  function pb({ key: n, value: e }, t, r, i) {
    const { allNullValues: o, doc: c, indent: d, indentStep: p, options: { commentString: f, indentSeq: b, simpleKeys: w } } = t;
    let y = Ft(n) && n.comment || null;
    if (w) {
      if (y) throw new Error("With simple keys, key nodes cannot have comments");
      if (Ot(n) || !Ft(n) && typeof n == "object") {
        const Z = "With simple keys, collection cannot be used as a key value";
        throw new Error(Z);
      }
    }
    let x = !w && (!n || y && e == null && !t.inFlow || Ot(n) || (xt(n) ? n.type === We.BLOCK_FOLDED || n.type === We.BLOCK_LITERAL : typeof n == "object"));
    t = Object.assign({}, t, {
      allNullValues: false,
      implicitKey: !x && (w || !o),
      indent: d + p
    });
    let k = false, m = false, S = pi(n, t, () => k = true, () => m = true);
    if (!x && !t.inFlow && S.length > 1024) {
      if (w) throw new Error("With simple keys, single line scalar must not span more than 1024 characters");
      x = true;
    }
    if (t.inFlow) {
      if (o || e == null) return k && r && r(), S === "" ? "?" : x ? `? ${S}` : S;
    } else if (o && !w || e == null && x) return S = `? ${S}`, y && !k ? S += Lr(S, t.indent, f(y)) : m && i && i(), S;
    k && (y = null), x ? (y && (S += Lr(S, t.indent, f(y))), S = `? ${S}
${d}:`) : (S = `${S}:`, y && (S += Lr(S, t.indent, f(y))));
    let P, T, $;
    Ft(e) ? (P = !!e.spaceBefore, T = e.commentBefore, $ = e.comment) : (P = false, T = null, $ = null, e && typeof e == "object" && (e = c.createNode(e))), t.implicitKey = false, !x && !y && xt(e) && (t.indentAtStart = S.length + 1), m = false, !b && p.length >= 2 && !t.inFlow && !x && Ki(e) && !e.flow && !e.tag && !e.anchor && (t.indent = t.indent.substring(2));
    let E = false;
    const R = pi(e, t, () => E = true, () => m = true);
    let B = " ";
    if (y || P || T) {
      if (B = P ? `
` : "", T) {
        const Z = f(T);
        B += `
${nr(Z, t.indent)}`;
      }
      R === "" && !t.inFlow ? B === `
` && $ && (B = `

`) : B += `
${t.indent}`;
    } else if (!x && Ot(e)) {
      const Z = R[0], F = R.indexOf(`
`), H = F !== -1, J = t.inFlow ?? e.flow ?? e.items.length === 0;
      if (H || !J) {
        let pe = false;
        if (H && (Z === "&" || Z === "!")) {
          let ie = R.indexOf(" ");
          Z === "&" && ie !== -1 && ie < F && R[ie + 1] === "!" && (ie = R.indexOf(" ", ie + 1)), (ie === -1 || F < ie) && (pe = true);
        }
        pe || (B = `
${t.indent}`);
      }
    } else (R === "" || R[0] === `
`) && (B = "");
    return S += B + R, t.inFlow ? E && r && r() : $ && !E ? S += Lr(S, t.indent, f($)) : m && i && i(), S;
  }
  function hd(n, e) {
    (n === "debug" || n === "warn") && console.warn(e);
  }
  const ws = "<<", sr = {
    identify: (n) => n === ws || typeof n == "symbol" && n.description === ws,
    default: "key",
    tag: "tag:yaml.org,2002:merge",
    test: /^<<$/,
    resolve: () => Object.assign(new We(Symbol(ws)), {
      addToJSMap: pd
    }),
    stringify: () => ws
  }, mb = (n, e) => (sr.identify(e) || xt(e) && (!e.type || e.type === We.PLAIN) && sr.identify(e.value)) && (n == null ? void 0 : n.doc.schema.tags.some((t) => t.tag === sr.tag && t.default));
  function pd(n, e, t) {
    const r = md(n, t);
    if (Ki(r)) for (const i of r.items) Ko(n, e, i);
    else if (Array.isArray(r)) for (const i of r) Ko(n, e, i);
    else Ko(n, e, r);
  }
  function Ko(n, e, t) {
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
    if (Ft(t) && t.addToJSMap) t.addToJSMap(n, e, r);
    else if (mb(n, t)) pd(n, e, r);
    else {
      const i = Pn(t, "", n);
      if (e instanceof Map) e.set(i, Pn(r, i, n));
      else if (e instanceof Set) e.add(i);
      else {
        const o = gb(t, i, n), c = Pn(r, o, n);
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
    if (Ft(n) && (t == null ? void 0 : t.doc)) {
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
  function ll(n, e, t) {
    const r = Hi(n, void 0, t), i = Hi(e, void 0, t);
    return new an(r, i);
  }
  class an {
    constructor(e, t = null) {
      Object.defineProperty(this, Mn, {
        value: id
      }), this.key = e, this.value = t;
    }
    clone(e) {
      let { key: t, value: r } = this;
      return Ft(t) && (t = t.clone(e)), Ft(r) && (r = r.clone(e)), new an(t, r);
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
    const { indent: p, options: { commentString: f } } = t, b = Object.assign({}, t, {
      indent: o,
      type: null
    });
    let w = false;
    const y = [];
    for (let k = 0; k < e.length; ++k) {
      const m = e[k];
      let S = null;
      if (Ft(m)) !w && m.spaceBefore && y.push(""), Gs(t, y, m.commentBefore, w), m.comment && (S = m.comment);
      else if (Nt(m)) {
        const T = Ft(m.key) ? m.key : null;
        T && (!w && T.spaceBefore && y.push(""), Gs(t, y, T.commentBefore, w));
      }
      w = false;
      let P = pi(m, b, () => S = null, () => w = true);
      S && (P += Lr(P, o, f(S))), w && S && (w = false), y.push(r + P);
    }
    let x;
    if (y.length === 0) x = i.start + i.end;
    else {
      x = y[0];
      for (let k = 1; k < y.length; ++k) {
        const m = y[k];
        x += m ? `
${p}${m}` : `
`;
      }
    }
    return n ? (x += `
` + nr(f(n), p), d && d()) : w && c && c(), x;
  }
  function yb({ items: n }, e, { flowChars: t, itemIndent: r }) {
    const { indent: i, indentStep: o, flowCollectionPadding: c, options: { commentString: d } } = e;
    r += o;
    const p = Object.assign({}, e, {
      indent: r,
      inFlow: true,
      type: null
    });
    let f = false, b = 0;
    const w = [];
    for (let k = 0; k < n.length; ++k) {
      const m = n[k];
      let S = null;
      if (Ft(m)) m.spaceBefore && w.push(""), Gs(e, w, m.commentBefore, false), m.comment && (S = m.comment);
      else if (Nt(m)) {
        const T = Ft(m.key) ? m.key : null;
        T && (T.spaceBefore && w.push(""), Gs(e, w, T.commentBefore, false), T.comment && (f = true));
        const $ = Ft(m.value) ? m.value : null;
        $ ? ($.comment && (S = $.comment), $.commentBefore && (f = true)) : m.value == null && (T == null ? void 0 : T.comment) && (S = T.comment);
      }
      S && (f = true);
      let P = pi(m, p, () => S = null);
      f || (f = w.length > b || P.includes(`
`)), k < n.length - 1 ? P += "," : e.options.trailingComma && (e.options.lineWidth > 0 && (f || (f = w.reduce((T, $) => T + $.length + 2, 2) + (P.length + 2) > e.options.lineWidth)), f && (P += ",")), S && (P += Lr(P, r, d(S))), w.push(P), b = w.length;
    }
    const { start: y, end: x } = t;
    if (w.length === 0) return y + x;
    if (!f) {
      const k = w.reduce((m, S) => m + S.length + 2, 2);
      f = e.options.lineWidth > 0 && k > e.options.lineWidth;
    }
    if (f) {
      let k = y;
      for (const m of w) k += m ? `
${o}${i}${m}` : `
`;
      return `${k}
${i}${x}`;
    } else return `${y}${c}${w.join(" ")}${c}${x}`;
  }
  function Gs({ indent: n, options: { commentString: e } }, t, r, i) {
    if (r && i && (r = r.replace(/^\n+/, "")), r) {
      const o = nr(e(r), n);
      t.push(o.trimStart());
    }
  }
  function Or(n, e) {
    const t = xt(e) ? e.value : e;
    for (const r of n) if (Nt(r) && (r.key === e || r.key === t || xt(r.key) && r.key.value === t)) return r;
  }
  class An extends ud {
    static get tagName() {
      return "tag:yaml.org,2002:map";
    }
    constructor(e) {
      super(br, e), this.items = [];
    }
    static from(e, t, r) {
      const { keepUndefined: i, replacer: o } = r, c = new this(e), d = (p, f) => {
        if (typeof o == "function") f = o.call(t, p, f);
        else if (Array.isArray(o) && !o.includes(p)) return;
        (f !== void 0 || i) && c.items.push(ll(p, f, r));
      };
      if (t instanceof Map) for (const [p, f] of t) d(p, f);
      else if (t && typeof t == "object") for (const p of Object.keys(t)) d(p, t[p]);
      return typeof e.sortMapEntries == "function" && c.items.sort(e.sortMapEntries), c;
    }
    add(e, t) {
      var _a3;
      let r;
      Nt(e) ? r = e : !e || typeof e != "object" || !("key" in e) ? r = new an(e, e == null ? void 0 : e.value) : r = new an(e.key, e.value);
      const i = Or(this.items, r.key), o = (_a3 = this.schema) == null ? void 0 : _a3.sortMapEntries;
      if (i) {
        if (!t) throw new Error(`Key ${r.key} already set`);
        xt(i.value) && cd(r.value) ? i.value.value = r.value : i.value = r.value;
      } else if (o) {
        const c = this.items.findIndex((d) => o(r, d) < 0);
        c === -1 ? this.items.push(r) : this.items.splice(c, 0, r);
      } else this.items.push(r);
    }
    delete(e) {
      const t = Or(this.items, e);
      return t ? this.items.splice(this.items.indexOf(t), 1).length > 0 : false;
    }
    get(e, t) {
      var _a3;
      const i = (_a3 = Or(this.items, e)) == null ? void 0 : _a3.value;
      return (!t && xt(i) ? i.value : i) ?? void 0;
    }
    has(e) {
      return !!Or(this.items, e);
    }
    set(e, t) {
      this.add(new an(e, t), true);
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
    nodeClass: An,
    tag: "tag:yaml.org,2002:map",
    resolve(n, e) {
      return Gi(n) || e("Expected a mapping for this tag"), n;
    },
    createNode: (n, e, t) => An.from(n, e, t)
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
      const t = bs(e);
      return typeof t != "number" ? false : this.items.splice(t, 1).length > 0;
    }
    get(e, t) {
      const r = bs(e);
      if (typeof r != "number") return;
      const i = this.items[r];
      return !t && xt(i) ? i.value : i;
    }
    has(e) {
      const t = bs(e);
      return typeof t == "number" && t < this.items.length;
    }
    set(e, t) {
      const r = bs(e);
      if (typeof r != "number") throw new Error(`Expected a valid index, not ${e}.`);
      const i = this.items[r];
      xt(i) && cd(t) ? i.value = t : this.items[r] = t;
    }
    toJSON(e, t) {
      const r = [];
      (t == null ? void 0 : t.onCreate) && t.onCreate(r);
      let i = 0;
      for (const o of this.items) r.push(Pn(o, String(i++), t));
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
            const p = t instanceof Set ? d : String(c++);
            d = i.call(t, p, d);
          }
          o.items.push(Hi(d, void 0, r));
        }
      }
      return o;
    }
  }
  function bs(n) {
    let e = xt(n) ? n.value : n;
    return e && typeof e == "string" && (e = Number(e)), typeof e == "number" && Number.isInteger(e) && e >= 0 ? e : null;
  }
  const Si = {
    collection: "seq",
    default: true,
    nodeClass: Br,
    tag: "tag:yaml.org,2002:seq",
    resolve(n, e) {
      return Ki(n) || e("Expected a sequence for this tag"), n;
    },
    createNode: (n, e, t) => Br.from(n, e, t)
  }, ao = {
    identify: (n) => typeof n == "string",
    default: true,
    tag: "tag:yaml.org,2002:str",
    resolve: (n) => n,
    stringify(n, e, t, r) {
      return e = Object.assign({
        actualString: true
      }, e), al(n, e, t, r);
    }
  }, lo = {
    identify: (n) => n == null,
    createNode: () => new We(null),
    default: true,
    tag: "tag:yaml.org,2002:null",
    test: /^(?:~|[Nn]ull|NULL)?$/,
    resolve: () => new We(null),
    stringify: ({ source: n }, e) => typeof n == "string" && lo.test.test(n) ? n : e.options.nullStr
  }, cl = {
    identify: (n) => typeof n == "boolean",
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,
    resolve: (n) => new We(n[0] === "t" || n[0] === "T"),
    stringify({ source: n, value: e }, t) {
      if (n && cl.test.test(n)) {
        const r = n[0] === "t" || n[0] === "T";
        if (e === r) return n;
      }
      return e ? t.options.trueStr : t.options.falseStr;
    }
  };
  function zn({ format: n, minFractionDigits: e, tag: t, value: r }) {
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
    stringify: zn
  }, wd = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "EXP",
    test: /^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,
    resolve: (n) => parseFloat(n),
    stringify(n) {
      const e = Number(n.value);
      return isFinite(e) ? e.toExponential() : zn(n);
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
    stringify: zn
  }, co = (n) => typeof n == "bigint" || Number.isInteger(n), ul = (n, e, t, { intAsBigInt: r }) => r ? BigInt(n) : parseInt(n.substring(e), t);
  function Sd(n, e, t) {
    const { value: r } = n;
    return co(r) && r >= 0 ? t + r.toString(e) : zn(n);
  }
  const _d = {
    identify: (n) => co(n) && n >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^0o[0-7]+$/,
    resolve: (n, e, t) => ul(n, 2, 8, t),
    stringify: (n) => Sd(n, 8, "0o")
  }, kd = {
    identify: co,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9]+$/,
    resolve: (n, e, t) => ul(n, 0, 10, t),
    stringify: zn
  }, xd = {
    identify: (n) => co(n) && n >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^0x[0-9a-fA-F]+$/,
    resolve: (n, e, t) => ul(n, 2, 16, t),
    stringify: (n) => Sd(n, 16, "0x")
  }, wb = [
    bi,
    Si,
    ao,
    lo,
    cl,
    _d,
    kd,
    xd,
    yd,
    wd,
    bd
  ];
  function Cc(n) {
    return typeof n == "bigint" || Number.isInteger(n);
  }
  const Ss = ({ value: n }) => JSON.stringify(n), bb = [
    {
      identify: (n) => typeof n == "string",
      default: true,
      tag: "tag:yaml.org,2002:str",
      resolve: (n) => n,
      stringify: Ss
    },
    {
      identify: (n) => n == null,
      createNode: () => new We(null),
      default: true,
      tag: "tag:yaml.org,2002:null",
      test: /^null$/,
      resolve: () => null,
      stringify: Ss
    },
    {
      identify: (n) => typeof n == "boolean",
      default: true,
      tag: "tag:yaml.org,2002:bool",
      test: /^true$|^false$/,
      resolve: (n) => n === "true",
      stringify: Ss
    },
    {
      identify: Cc,
      default: true,
      tag: "tag:yaml.org,2002:int",
      test: /^-?(?:0|[1-9][0-9]*)$/,
      resolve: (n, e, { intAsBigInt: t }) => t ? BigInt(n) : parseInt(n, 10),
      stringify: ({ value: n }) => Cc(n) ? n.toString() : JSON.stringify(n)
    },
    {
      identify: (n) => typeof n == "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      test: /^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,
      resolve: (n) => parseFloat(n),
      stringify: Ss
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
  ].concat(bb, Sb), dl = {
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
        let p = "";
        for (let f = 0; f < c.length; ++f) p += String.fromCharCode(c[f]);
        d = btoa(p);
      } else throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");
      if (e ?? (e = We.BLOCK_LITERAL), e !== We.QUOTE_DOUBLE) {
        const p = Math.max(r.options.lineWidth - r.indent.length, r.options.minContentWidth), f = Math.ceil(d.length / p), b = new Array(f);
        for (let w = 0, y = 0; w < f; ++w, y += p) b[w] = d.substr(y, p);
        d = b.join(e === We.BLOCK_LITERAL ? `
` : " ");
      }
      return al({
        comment: n,
        type: e,
        value: d
      }, r, i, o);
    }
  };
  function Td(n, e) {
    if (Ki(n)) for (let t = 0; t < n.items.length; ++t) {
      let r = n.items[t];
      if (!Nt(r)) {
        if (Gi(r)) {
          r.items.length > 1 && e("Each pair must have its own sequence indicator");
          const i = r.items[0] || new an(new We(null));
          if (r.commentBefore && (i.key.commentBefore = i.key.commentBefore ? `${r.commentBefore}
${i.key.commentBefore}` : r.commentBefore), r.comment) {
            const o = i.value ?? i.key;
            o.comment = o.comment ? `${r.comment}
${o.comment}` : r.comment;
          }
          r = i;
        }
        n.items[t] = Nt(r) ? r : new an(r);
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
      let d, p;
      if (Array.isArray(c)) if (c.length === 2) d = c[0], p = c[1];
      else throw new TypeError(`Expected [key, value] tuple: ${c}`);
      else if (c && c instanceof Object) {
        const f = Object.keys(c);
        if (f.length === 1) d = f[0], p = c[d];
        else throw new TypeError(`Expected tuple with one key, not ${f.length} keys`);
      } else d = c;
      i.items.push(ll(d, p, t));
    }
    return i;
  }
  const fl = {
    collection: "seq",
    default: false,
    tag: "tag:yaml.org,2002:pairs",
    resolve: Td,
    createNode: Ed
  };
  class ci extends Br {
    constructor() {
      super(), this.add = An.prototype.add.bind(this), this.delete = An.prototype.delete.bind(this), this.get = An.prototype.get.bind(this), this.has = An.prototype.has.bind(this), this.set = An.prototype.set.bind(this), this.tag = ci.tag;
    }
    toJSON(e, t) {
      if (!t) return super.toJSON(e);
      const r = /* @__PURE__ */ new Map();
      (t == null ? void 0 : t.onCreate) && t.onCreate(r);
      for (const i of this.items) {
        let o, c;
        if (Nt(i) ? (o = Pn(i.key, "", t), c = Pn(i.value, o, t)) : o = Pn(i, "", t), r.has(o)) throw new Error("Ordered maps must not include duplicate keys");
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
  const hl = {
    collection: "seq",
    identify: (n) => n instanceof Map,
    nodeClass: ci,
    default: false,
    tag: "tag:yaml.org,2002:omap",
    resolve(n, e) {
      const t = Td(n, e), r = [];
      for (const { key: i } of t.items) xt(i) && (r.includes(i.value) ? e(`Ordered maps must not include duplicate keys: ${i.value}`) : r.push(i.value));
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
    stringify: zn
  }, xb = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "EXP",
    test: /^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,
    resolve: (n) => parseFloat(n.replace(/_/g, "")),
    stringify(n) {
      const e = Number(n.value);
      return isFinite(e) ? e.toExponential() : zn(n);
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
    stringify: zn
  }, Ji = (n) => typeof n == "bigint" || Number.isInteger(n);
  function uo(n, e, t, { intAsBigInt: r }) {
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
  function pl(n, e, t) {
    const { value: r } = n;
    if (Ji(r)) {
      const i = r.toString(e);
      return r < 0 ? "-" + t + i.substr(1) : t + i;
    }
    return zn(n);
  }
  const Eb = {
    identify: Ji,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "BIN",
    test: /^[-+]?0b[0-1_]+$/,
    resolve: (n, e, t) => uo(n, 2, 2, t),
    stringify: (n) => pl(n, 2, "0b")
  }, Ab = {
    identify: Ji,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^[-+]?0[0-7_]+$/,
    resolve: (n, e, t) => uo(n, 1, 8, t),
    stringify: (n) => pl(n, 8, "0")
  }, Pb = {
    identify: Ji,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9][0-9_]*$/,
    resolve: (n, e, t) => uo(n, 0, 10, t),
    stringify: zn
  }, Mb = {
    identify: Ji,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^[-+]?0x[0-9a-fA-F_]+$/,
    resolve: (n, e, t) => uo(n, 2, 16, t),
    stringify: (n) => pl(n, 16, "0x")
  };
  class ui extends An {
    constructor(e) {
      super(e), this.tag = ui.tag;
    }
    add(e) {
      let t;
      Nt(e) ? t = e : e && typeof e == "object" && "key" in e && "value" in e && e.value === null ? t = new an(e.key, null) : t = new an(e, null), Or(this.items, t.key) || this.items.push(t);
    }
    get(e, t) {
      const r = Or(this.items, e);
      return !t && Nt(r) ? xt(r.key) ? r.key.value : r.key : r;
    }
    set(e, t) {
      if (typeof t != "boolean") throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof t}`);
      const r = Or(this.items, e);
      r && !t ? this.items.splice(this.items.indexOf(r), 1) : !r && t && this.items.push(new an(e));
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
      if (t && Symbol.iterator in Object(t)) for (let c of t) typeof i == "function" && (c = i.call(t, c, c)), o.items.push(ll(c, null, r));
      return o;
    }
  }
  ui.tag = "tag:yaml.org,2002:set";
  const ml = {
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
  function gl(n, e) {
    const t = n[0], r = t === "-" || t === "+" ? n.substring(1) : n, i = (c) => e ? BigInt(c) : Number(c), o = r.replace(/_/g, "").split(":").reduce((c, d) => c * i(60) + i(d), i(0));
    return t === "-" ? i(-1) * o : o;
  }
  function Rd(n) {
    let { value: e } = n, t = (c) => c;
    if (typeof e == "bigint") t = (c) => BigInt(c);
    else if (isNaN(e) || !isFinite(e)) return zn(n);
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
    resolve: (n, e, { intAsBigInt: t }) => gl(n, t),
    stringify: Rd
  }, Id = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "TIME",
    test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,
    resolve: (n) => gl(n, false),
    stringify: Rd
  }, fo = {
    identify: (n) => n instanceof Date,
    default: true,
    tag: "tag:yaml.org,2002:timestamp",
    test: RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),
    resolve(n) {
      const e = n.match(fo.test);
      if (!e) throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");
      const [, t, r, i, o, c, d] = e.map(Number), p = e[7] ? Number((e[7] + "00").substr(1, 3)) : 0;
      let f = Date.UTC(t, r - 1, i, o || 0, c || 0, d || 0, p);
      const b = e[8];
      if (b && b !== "Z") {
        let w = gl(b, false);
        Math.abs(w) < 30 && (w *= 60), f -= 6e4 * w;
      }
      return new Date(f);
    },
    stringify: ({ value: n }) => (n == null ? void 0 : n.toISOString().replace(/(T00:00:00)?\.000Z$/, "")) ?? ""
  }, Ic = [
    bi,
    Si,
    ao,
    lo,
    Pd,
    Md,
    Eb,
    Ab,
    Pb,
    Mb,
    kb,
    xb,
    Tb,
    dl,
    sr,
    hl,
    fl,
    ml,
    Cd,
    Id,
    fo
  ], Lc = /* @__PURE__ */ new Map([
    [
      "core",
      wb
    ],
    [
      "failsafe",
      [
        bi,
        Si,
        ao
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
  ]), Oc = {
    binary: dl,
    bool: cl,
    float: bd,
    floatExp: wd,
    floatNaN: yd,
    floatTime: Id,
    int: kd,
    intHex: xd,
    intOct: _d,
    intTime: Cd,
    map: bi,
    merge: sr,
    null: lo,
    omap: hl,
    pairs: fl,
    seq: Si,
    set: ml,
    timestamp: fo
  }, Rb = {
    "tag:yaml.org,2002:binary": dl,
    "tag:yaml.org,2002:merge": sr,
    "tag:yaml.org,2002:omap": hl,
    "tag:yaml.org,2002:pairs": fl,
    "tag:yaml.org,2002:set": ml,
    "tag:yaml.org,2002:timestamp": fo
  };
  function Jo(n, e, t) {
    const r = Lc.get(e);
    if (r && !n) return t && !r.includes(sr) ? r.concat(sr) : r.slice();
    let i = r;
    if (!i) if (Array.isArray(n)) i = [];
    else {
      const o = Array.from(Lc.keys()).filter((c) => c !== "yaml11").map((c) => JSON.stringify(c)).join(", ");
      throw new Error(`Unknown schema "${e}"; use one of ${o} or define customTags array`);
    }
    if (Array.isArray(n)) for (const o of n) i = i.concat(o);
    else typeof n == "function" && (i = n(i.slice()));
    return t && (i = i.concat(sr)), i.reduce((o, c) => {
      const d = typeof c == "string" ? Oc[c] : c;
      if (!d) {
        const p = JSON.stringify(c), f = Object.keys(Oc).map((b) => JSON.stringify(b)).join(", ");
        throw new Error(`Unknown custom tag ${p}; use one of ${f}`);
      }
      return o.includes(d) || o.push(d), o;
    }, []);
  }
  const Cb = (n, e) => n.key < e.key ? -1 : n.key > e.key ? 1 : 0;
  class vl {
    constructor({ compat: e, customTags: t, merge: r, resolveKnownTags: i, schema: o, sortMapEntries: c, toStringDefaults: d }) {
      this.compat = Array.isArray(e) ? Jo(e, "compat") : e ? Jo(null, e) : null, this.name = typeof o == "string" && o || "core", this.knownTags = i ? Rb : {}, this.tags = Jo(t, this.name, r), this.toStringOptions = d ?? null, Object.defineProperty(this, br, {
        value: bi
      }), Object.defineProperty(this, jn, {
        value: ao
      }), Object.defineProperty(this, vi, {
        value: Si
      }), this.sortMapEntries = typeof c == "function" ? c : c === true ? Cb : null;
    }
    clone() {
      const e = Object.create(vl.prototype, Object.getOwnPropertyDescriptors(this));
      return e.tags = this.tags.slice(), e;
    }
  }
  function Ib(n, e) {
    var _a3;
    const t = [];
    let r = e.directives === true;
    if (e.directives !== false && n.directives) {
      const p = n.directives.toString(n);
      p ? (t.push(p), r = true) : n.directives.docStart && (r = true);
    }
    r && t.push("---");
    const i = fd(n, e), { commentString: o } = i.options;
    if (n.commentBefore) {
      t.length !== 1 && t.unshift("");
      const p = o(n.commentBefore);
      t.unshift(nr(p, ""));
    }
    let c = false, d = null;
    if (n.contents) {
      if (Ft(n.contents)) {
        if (n.contents.spaceBefore && r && t.push(""), n.contents.commentBefore) {
          const b = o(n.contents.commentBefore);
          t.push(nr(b, ""));
        }
        i.forceBlockIndent = !!n.comment, d = n.contents.comment;
      }
      const p = d ? void 0 : () => c = true;
      let f = pi(n.contents, i, () => d = null, p);
      d && (f += Lr(f, "", o(d))), (f[0] === "|" || f[0] === ">") && t[t.length - 1] === "---" ? t[t.length - 1] = `--- ${f}` : t.push(f);
    } else t.push(pi(n.contents, i));
    if ((_a3 = n.directives) == null ? void 0 : _a3.docEnd) if (n.comment) {
      const p = o(n.comment);
      p.includes(`
`) ? (t.push("..."), t.push(nr(p, ""))) : t.push(`... ${p}`);
    } else t.push("...");
    else {
      let p = n.comment;
      p && c && (p = p.replace(/^\n+/, "")), p && ((!c || d) && t[t.length - 1] !== "" && t.push(""), t.push(nr(o(p), "")));
    }
    return t.join(`
`) + `
`;
  }
  class Zi {
    constructor(e, t, r) {
      this.commentBefore = null, this.comment = null, this.errors = [], this.warnings = [], Object.defineProperty(this, Mn, {
        value: Fa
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
      (r == null ? void 0 : r._directives) ? (this.directives = r._directives.atDocument(), this.directives.yaml.explicit && (c = this.directives.yaml.version)) : this.directives = new on({
        version: c
      }), this.setSchema(c, r), this.contents = e === void 0 ? null : this.createNode(e, i, r);
    }
    clone() {
      const e = Object.create(Zi.prototype, {
        [Mn]: {
          value: Fa
        }
      });
      return e.commentBefore = this.commentBefore, e.comment = this.comment, e.errors = this.errors.slice(), e.warnings = this.warnings.slice(), e.options = Object.assign({}, this.options), this.directives && (e.directives = this.directives.clone()), e.schema = this.schema.clone(), e.contents = Ft(this.contents) ? this.contents.clone(e.schema) : this.contents, this.range && (e.range = this.range.slice()), e;
    }
    add(e) {
      Zr(this.contents) && this.contents.add(e);
    }
    addIn(e, t) {
      Zr(this.contents) && this.contents.addIn(e, t);
    }
    createAlias(e, t) {
      if (!e.anchor) {
        const r = ad(this);
        e.anchor = !t || r.has(t) ? ld(t || "a", r) : t;
      }
      return new ol(e.anchor);
    }
    createNode(e, t, r) {
      let i;
      if (typeof t == "function") e = t.call({
        "": e
      }, "", e), i = t;
      else if (Array.isArray(t)) {
        const S = (T) => typeof T == "number" || T instanceof String || T instanceof Number, P = t.filter(S).map(String);
        P.length > 0 && (t = t.concat(P)), i = t;
      } else r === void 0 && t && (r = t, t = void 0);
      const { aliasDuplicateObjects: o, anchorPrefix: c, flow: d, keepUndefined: p, onTagObj: f, tag: b } = r ?? {}, { onAnchor: w, setAnchors: y, sourceObjects: x } = ob(this, c || "a"), k = {
        aliasDuplicateObjects: o ?? true,
        keepUndefined: p ?? false,
        onAnchor: w,
        onTagObj: f,
        replacer: i,
        schema: this.schema,
        sourceObjects: x
      }, m = Hi(e, b, k);
      return d && Ot(m) && (m.flow = true), y(), m;
    }
    createPair(e, t, r = {}) {
      const i = this.createNode(e, null, r), o = this.createNode(t, null, r);
      return new an(i, o);
    }
    delete(e) {
      return Zr(this.contents) ? this.contents.delete(e) : false;
    }
    deleteIn(e) {
      return Ci(e) ? this.contents == null ? false : (this.contents = null, true) : Zr(this.contents) ? this.contents.deleteIn(e) : false;
    }
    get(e, t) {
      return Ot(this.contents) ? this.contents.get(e, t) : void 0;
    }
    getIn(e, t) {
      return Ci(e) ? !t && xt(this.contents) ? this.contents.value : this.contents : Ot(this.contents) ? this.contents.getIn(e, t) : void 0;
    }
    has(e) {
      return Ot(this.contents) ? this.contents.has(e) : false;
    }
    hasIn(e) {
      return Ci(e) ? this.contents !== void 0 : Ot(this.contents) ? this.contents.hasIn(e) : false;
    }
    set(e, t) {
      this.contents == null ? this.contents = Xs(this.schema, [
        e
      ], t) : Zr(this.contents) && this.contents.set(e, t);
    }
    setIn(e, t) {
      Ci(e) ? this.contents = t : this.contents == null ? this.contents = Xs(this.schema, Array.from(e), t) : Zr(this.contents) && this.contents.setIn(e, t);
    }
    setSchema(e, t = {}) {
      typeof e == "number" && (e = String(e));
      let r;
      switch (e) {
        case "1.1":
          this.directives ? this.directives.yaml.version = "1.1" : this.directives = new on({
            version: "1.1"
          }), r = {
            resolveKnownTags: false,
            schema: "yaml-1.1"
          };
          break;
        case "1.2":
        case "next":
          this.directives ? this.directives.yaml.version = e : this.directives = new on({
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
      else if (r) this.schema = new vl(Object.assign(r, t));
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
      }, p = Pn(this.contents, t ?? "", d);
      if (typeof o == "function") for (const { count: f, res: b } of d.anchors.values()) o(b, f);
      return typeof c == "function" ? ri(c, {
        "": p
      }, "", p) : p;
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
      return Ib(this, e);
    }
  }
  function Zr(n) {
    if (Ot(n)) return true;
    throw new Error("Expected a YAML collection as document contents");
  }
  class Ld extends Error {
    constructor(e, t, r, i) {
      super(), this.name = e, this.code = r, this.message = i, this.pos = t;
    }
  }
  class Ii extends Ld {
    constructor(e, t, r) {
      super("YAMLParseError", e, t, r);
    }
  }
  class Lb extends Ld {
    constructor(e, t, r) {
      super("YAMLWarning", e, t, r);
    }
  }
  const Fc = (n, e) => (t) => {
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
      const p = t.linePos[1];
      (p == null ? void 0 : p.line) === r && p.col > i && (d = Math.max(1, Math.min(p.col - i, 80 - o)));
      const f = " ".repeat(o) + "^".repeat(d);
      t.message += `:

${c}
${f}
`;
    }
  };
  function mi(n, { flow: e, indicator: t, next: r, offset: i, onError: o, parentIndent: c, startOnNewline: d }) {
    let p = false, f = d, b = d, w = "", y = "", x = false, k = false, m = null, S = null, P = null, T = null, $ = null, E = null, R = null;
    for (const F of n) switch (k && (F.type !== "space" && F.type !== "newline" && F.type !== "comma" && o(F.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), k = false), m && (f && F.type !== "comment" && F.type !== "newline" && o(m, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), m = null), F.type) {
      case "space":
        !e && (t !== "doc-start" || (r == null ? void 0 : r.type) !== "flow-collection") && F.source.includes("	") && (m = F), b = true;
        break;
      case "comment": {
        b || o(F, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
        const H = F.source.substring(1) || " ";
        w ? w += y + H : w = H, y = "", f = false;
        break;
      }
      case "newline":
        f ? w ? w += F.source : (!E || t !== "seq-item-ind") && (p = true) : y += F.source, f = true, x = true, (S || P) && (T = F), b = true;
        break;
      case "anchor":
        S && o(F, "MULTIPLE_ANCHORS", "A node can have at most one anchor"), F.source.endsWith(":") && o(F.offset + F.source.length - 1, "BAD_ALIAS", "Anchor ending in : is ambiguous", true), S = F, R ?? (R = F.offset), f = false, b = false, k = true;
        break;
      case "tag": {
        P && o(F, "MULTIPLE_TAGS", "A node can have at most one tag"), P = F, R ?? (R = F.offset), f = false, b = false, k = true;
        break;
      }
      case t:
        (S || P) && o(F, "BAD_PROP_ORDER", `Anchors and tags must be after the ${F.source} indicator`), E && o(F, "UNEXPECTED_TOKEN", `Unexpected ${F.source} in ${e ?? "collection"}`), E = F, f = t === "seq-item-ind" || t === "explicit-key-ind", b = false;
        break;
      case "comma":
        if (e) {
          $ && o(F, "UNEXPECTED_TOKEN", `Unexpected , in ${e}`), $ = F, f = false, b = false;
          break;
        }
      default:
        o(F, "UNEXPECTED_TOKEN", `Unexpected ${F.type} token`), f = false, b = false;
    }
    const B = n[n.length - 1], Z = B ? B.offset + B.source.length : i;
    return k && r && r.type !== "space" && r.type !== "newline" && r.type !== "comma" && (r.type !== "scalar" || r.source !== "") && o(r.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), m && (f && m.indent <= c || (r == null ? void 0 : r.type) === "block-map" || (r == null ? void 0 : r.type) === "block-seq") && o(m, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), {
      comma: $,
      found: E,
      spaceBefore: p,
      comment: w,
      hasNewline: x,
      anchor: S,
      tag: P,
      newlineAfterProp: T,
      end: Z,
      start: R ?? Z
    };
  }
  function Vi(n) {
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
          if (Vi(e.key) || Vi(e.value)) return true;
        }
        return false;
      default:
        return true;
    }
  }
  function Ba(n, e, t) {
    if ((e == null ? void 0 : e.type) === "flow-collection") {
      const r = e.end[0];
      r.indent === n && (r.source === "]" || r.source === "}") && Vi(e) && t(r, "BAD_INDENT", "Flow end indicator should be more indented than parent", true);
    }
  }
  function Od(n, e, t) {
    const { uniqueKeys: r } = n.options;
    if (r === false) return false;
    const i = typeof r == "function" ? r : (o, c) => o === c || xt(o) && xt(c) && o.value === c.value;
    return e.some((o) => i(o.key, t));
  }
  const Nc = "All mapping items must start at the same column";
  function Ob({ composeNode: n, composeEmptyNode: e }, t, r, i, o) {
    var _a3;
    const c = (o == null ? void 0 : o.nodeClass) ?? An, d = new c(t.schema);
    t.atRoot && (t.atRoot = false);
    let p = r.offset, f = null;
    for (const b of r.items) {
      const { start: w, key: y, sep: x, value: k } = b, m = mi(w, {
        indicator: "explicit-key-ind",
        next: y ?? (x == null ? void 0 : x[0]),
        offset: p,
        onError: i,
        parentIndent: r.indent,
        startOnNewline: true
      }), S = !m.found;
      if (S) {
        if (y && (y.type === "block-seq" ? i(p, "BLOCK_AS_IMPLICIT_KEY", "A block sequence may not be used as an implicit map key") : "indent" in y && y.indent !== r.indent && i(p, "BAD_INDENT", Nc)), !m.anchor && !m.tag && !x) {
          f = m.end, m.comment && (d.comment ? d.comment += `
` + m.comment : d.comment = m.comment);
          continue;
        }
        (m.newlineAfterProp || Vi(y)) && i(y ?? w[w.length - 1], "MULTILINE_IMPLICIT_KEY", "Implicit keys need to be on a single line");
      } else ((_a3 = m.found) == null ? void 0 : _a3.indent) !== r.indent && i(p, "BAD_INDENT", Nc);
      t.atKey = true;
      const P = m.end, T = y ? n(t, y, m, i) : e(t, P, w, null, m, i);
      t.schema.compat && Ba(r.indent, y, i), t.atKey = false, Od(t, d.items, T) && i(P, "DUPLICATE_KEY", "Map keys must be unique");
      const $ = mi(x ?? [], {
        indicator: "map-value-ind",
        next: k,
        offset: T.range[2],
        onError: i,
        parentIndent: r.indent,
        startOnNewline: !y || y.type === "block-scalar"
      });
      if (p = $.end, $.found) {
        S && ((k == null ? void 0 : k.type) === "block-map" && !$.hasNewline && i(p, "BLOCK_AS_IMPLICIT_KEY", "Nested mappings are not allowed in compact mappings"), t.options.strict && m.start < $.found.offset - 1024 && i(T.range, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));
        const E = k ? n(t, k, $, i) : e(t, p, x, null, $, i);
        t.schema.compat && Ba(r.indent, k, i), p = E.range[2];
        const R = new an(T, E);
        t.options.keepSourceTokens && (R.srcToken = b), d.items.push(R);
      } else {
        S && i(T.range, "MISSING_CHAR", "Implicit map keys need to be followed by map values"), $.comment && (T.comment ? T.comment += `
` + $.comment : T.comment = $.comment);
        const E = new an(T);
        t.options.keepSourceTokens && (E.srcToken = b), d.items.push(E);
      }
    }
    return f && f < p && i(f, "IMPOSSIBLE", "Map comment with trailing content"), d.range = [
      r.offset,
      p,
      f ?? p
    ], d;
  }
  function Fb({ composeNode: n, composeEmptyNode: e }, t, r, i, o) {
    const c = (o == null ? void 0 : o.nodeClass) ?? Br, d = new c(t.schema);
    t.atRoot && (t.atRoot = false), t.atKey && (t.atKey = false);
    let p = r.offset, f = null;
    for (const { start: b, value: w } of r.items) {
      const y = mi(b, {
        indicator: "seq-item-ind",
        next: w,
        offset: p,
        onError: i,
        parentIndent: r.indent,
        startOnNewline: true
      });
      if (!y.found) if (y.anchor || y.tag || w) (w == null ? void 0 : w.type) === "block-seq" ? i(y.end, "BAD_INDENT", "All sequence items must start at the same column") : i(p, "MISSING_CHAR", "Sequence item without - indicator");
      else {
        f = y.end, y.comment && (d.comment = y.comment);
        continue;
      }
      const x = w ? n(t, w, y, i) : e(t, y.end, b, null, y, i);
      t.schema.compat && Ba(r.indent, w, i), p = x.range[2], d.items.push(x);
    }
    return d.range = [
      r.offset,
      p,
      f ?? p
    ], d;
  }
  function Qi(n, e, t, r) {
    let i = "";
    if (n) {
      let o = false, c = "";
      for (const d of n) {
        const { source: p, type: f } = d;
        switch (f) {
          case "space":
            o = true;
            break;
          case "comment": {
            t && !o && r(d, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
            const b = p.substring(1) || " ";
            i ? i += c + b : i = b, c = "";
            break;
          }
          case "newline":
            i && (c += p), o = true;
            break;
          default:
            r(d, "UNEXPECTED_TOKEN", `Unexpected ${f} at node end`);
        }
        e += p.length;
      }
    }
    return {
      comment: i,
      offset: e
    };
  }
  const Zo = "Block collections are not allowed within flow collections", Qo = (n) => n && (n.type === "block-map" || n.type === "block-seq");
  function Nb({ composeNode: n, composeEmptyNode: e }, t, r, i, o) {
    var _a3;
    const c = r.start.source === "{", d = c ? "flow map" : "flow sequence", p = (o == null ? void 0 : o.nodeClass) ?? (c ? An : Br), f = new p(t.schema);
    f.flow = true;
    const b = t.atRoot;
    b && (t.atRoot = false), t.atKey && (t.atKey = false);
    let w = r.offset + r.start.source.length;
    for (let S = 0; S < r.items.length; ++S) {
      const P = r.items[S], { start: T, key: $, sep: E, value: R } = P, B = mi(T, {
        flow: d,
        indicator: "explicit-key-ind",
        next: $ ?? (E == null ? void 0 : E[0]),
        offset: w,
        onError: i,
        parentIndent: r.indent,
        startOnNewline: false
      });
      if (!B.found) {
        if (!B.anchor && !B.tag && !E && !R) {
          S === 0 && B.comma ? i(B.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${d}`) : S < r.items.length - 1 && i(B.start, "UNEXPECTED_TOKEN", `Unexpected empty item in ${d}`), B.comment && (f.comment ? f.comment += `
` + B.comment : f.comment = B.comment), w = B.end;
          continue;
        }
        !c && t.options.strict && Vi($) && i($, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
      }
      if (S === 0) B.comma && i(B.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${d}`);
      else if (B.comma || i(B.start, "MISSING_CHAR", `Missing , between ${d} items`), B.comment) {
        let Z = "";
        e: for (const F of T) switch (F.type) {
          case "comma":
          case "space":
            break;
          case "comment":
            Z = F.source.substring(1);
            break e;
          default:
            break e;
        }
        if (Z) {
          let F = f.items[f.items.length - 1];
          Nt(F) && (F = F.value ?? F.key), F.comment ? F.comment += `
` + Z : F.comment = Z, B.comment = B.comment.substring(Z.length + 1);
        }
      }
      if (!c && !E && !B.found) {
        const Z = R ? n(t, R, B, i) : e(t, B.end, E, null, B, i);
        f.items.push(Z), w = Z.range[2], Qo(R) && i(Z.range, "BLOCK_IN_FLOW", Zo);
      } else {
        t.atKey = true;
        const Z = B.end, F = $ ? n(t, $, B, i) : e(t, Z, T, null, B, i);
        Qo($) && i(F.range, "BLOCK_IN_FLOW", Zo), t.atKey = false;
        const H = mi(E ?? [], {
          flow: d,
          indicator: "map-value-ind",
          next: R,
          offset: F.range[2],
          onError: i,
          parentIndent: r.indent,
          startOnNewline: false
        });
        if (H.found) {
          if (!c && !B.found && t.options.strict) {
            if (E) for (const ie of E) {
              if (ie === H.found) break;
              if (ie.type === "newline") {
                i(ie, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
                break;
              }
            }
            B.start < H.found.offset - 1024 && i(H.found, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit flow sequence key");
          }
        } else R && ("source" in R && ((_a3 = R.source) == null ? void 0 : _a3[0]) === ":" ? i(R, "MISSING_CHAR", `Missing space after : in ${d}`) : i(H.start, "MISSING_CHAR", `Missing , or : between ${d} items`));
        const J = R ? n(t, R, H, i) : H.found ? e(t, H.end, E, null, H, i) : null;
        J ? Qo(R) && i(J.range, "BLOCK_IN_FLOW", Zo) : H.comment && (F.comment ? F.comment += `
` + H.comment : F.comment = H.comment);
        const pe = new an(F, J);
        if (t.options.keepSourceTokens && (pe.srcToken = P), c) {
          const ie = f;
          Od(t, ie.items, F) && i(Z, "DUPLICATE_KEY", "Map keys must be unique"), ie.items.push(pe);
        } else {
          const ie = new An(t.schema);
          ie.flow = true, ie.items.push(pe);
          const le = (J ?? F).range;
          ie.range = [
            F.range[0],
            le[1],
            le[2]
          ], f.items.push(ie);
        }
        w = J ? J.range[2] : H.end;
      }
    }
    const y = c ? "}" : "]", [x, ...k] = r.end;
    let m = w;
    if ((x == null ? void 0 : x.source) === y) m = x.offset + x.source.length;
    else {
      const S = d[0].toUpperCase() + d.substring(1), P = b ? `${S} must end with a ${y}` : `${S} in block collection must be sufficiently indented and end with a ${y}`;
      i(w, b ? "MISSING_CHAR" : "BAD_INDENT", P), x && x.source.length !== 1 && k.unshift(x);
    }
    if (k.length > 0) {
      const S = Qi(k, m, t.options.strict, i);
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
  function ea(n, e, t, r, i, o) {
    const c = t.type === "block-map" ? Ob(n, e, t, r, o) : t.type === "block-seq" ? Fb(n, e, t, r, o) : Nb(n, e, t, r, o), d = c.constructor;
    return i === "!" || i === d.tagName ? (c.tag = d.tagName, c) : (i && (c.tag = i), c);
  }
  function Db(n, e, t, r, i) {
    var _a3;
    const o = r.tag, c = o ? e.directives.tagName(o.source, (y) => i(o, "TAG_RESOLVE_FAILED", y)) : null;
    if (t.type === "block-seq") {
      const { anchor: y, newlineAfterProp: x } = r, k = y && o ? y.offset > o.offset ? y : o : y ?? o;
      k && (!x || x.offset < k.offset) && i(k, "MISSING_CHAR", "Missing newline after block sequence props");
    }
    const d = t.type === "block-map" ? "map" : t.type === "block-seq" ? "seq" : t.start.source === "{" ? "map" : "seq";
    if (!o || !c || c === "!" || c === An.tagName && d === "map" || c === Br.tagName && d === "seq") return ea(n, e, t, i, c);
    let p = e.schema.tags.find((y) => y.tag === c && y.collection === d);
    if (!p) {
      const y = e.schema.knownTags[c];
      if ((y == null ? void 0 : y.collection) === d) e.schema.tags.push(Object.assign({}, y, {
        default: false
      })), p = y;
      else return y ? i(o, "BAD_COLLECTION_TYPE", `${y.tag} used for ${d} collection, but expects ${y.collection ?? "scalar"}`, true) : i(o, "TAG_RESOLVE_FAILED", `Unresolved tag: ${c}`, true), ea(n, e, t, i, c);
    }
    const f = ea(n, e, t, i, c, p), b = ((_a3 = p.resolve) == null ? void 0 : _a3.call(p, f, (y) => i(o, "TAG_RESOLVE_FAILED", y), e.options)) ?? f, w = Ft(b) ? b : new We(b);
    return w.range = f.range, w.tag = c, (p == null ? void 0 : p.format) && (w.format = p.format), w;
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
    let p = e.indent + i.indent, f = e.offset + i.length, b = 0;
    for (let m = 0; m < d; ++m) {
      const [S, P] = c[m];
      if (P === "" || P === "\r") i.indent === 0 && S.length > p && (p = S.length);
      else {
        S.length < p && t(f + S.length, "MISSING_CHAR", "Block scalars with more-indented leading empty lines must use an explicit indentation indicator"), i.indent === 0 && (p = S.length), b = m, p === 0 && !n.atRoot && t(f, "BAD_INDENT", "Block scalar values in collections must be indented");
        break;
      }
      f += S.length + P.length + 1;
    }
    for (let m = c.length - 1; m >= d; --m) c[m][0].length > p && (d = m + 1);
    let w = "", y = "", x = false;
    for (let m = 0; m < b; ++m) w += c[m][0].slice(p) + `
`;
    for (let m = b; m < d; ++m) {
      let [S, P] = c[m];
      f += S.length + P.length + 1;
      const T = P[P.length - 1] === "\r";
      if (T && (P = P.slice(0, -1)), P && S.length < p) {
        const E = `Block scalar lines must not be less indented than their ${i.indent ? "explicit indentation indicator" : "first line"}`;
        t(f - P.length - (T ? 2 : 1), "BAD_INDENT", E), S = "";
      }
      o === We.BLOCK_LITERAL ? (w += y + S.slice(p) + P, y = `
`) : S.length > p || P[0] === "	" ? (y === " " ? y = `
` : !x && y === `
` && (y = `

`), w += y + S.slice(p) + P, y = `
`, x = true) : P === "" ? y === `
` ? w += `
` : y = `
` : (w += y + P, y = " ", x = false);
    }
    switch (i.chomp) {
      case "-":
        break;
      case "+":
        for (let m = d; m < c.length; ++m) w += `
` + c[m][0].slice(p);
        w[w.length - 1] !== `
` && (w += `
`);
        break;
      default:
        w += `
`;
    }
    const k = r + i.length + e.source.length;
    return {
      value: w,
      type: o,
      comment: i.comment,
      range: [
        r,
        k,
        k
      ]
    };
  }
  function Bb({ offset: n, props: e }, t, r) {
    if (e[0].type !== "block-scalar-header") return r(e[0], "IMPOSSIBLE", "Block scalar header not found"), null;
    const { source: i } = e[0], o = i[0];
    let c = 0, d = "", p = -1;
    for (let y = 1; y < i.length; ++y) {
      const x = i[y];
      if (!d && (x === "-" || x === "+")) d = x;
      else {
        const k = Number(x);
        !c && k ? c = k : p === -1 && (p = n + y);
      }
    }
    p !== -1 && r(p, "UNEXPECTED_TOKEN", `Block scalar header includes extra characters: ${i}`);
    let f = false, b = "", w = i.length;
    for (let y = 1; y < e.length; ++y) {
      const x = e[y];
      switch (x.type) {
        case "space":
          f = true;
        case "newline":
          w += x.source.length;
          break;
        case "comment":
          t && !f && r(x, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters"), w += x.source.length, b = x.source.substring(1);
          break;
        case "error":
          r(x, "UNEXPECTED_TOKEN", x.message), w += x.source.length;
          break;
        default: {
          const k = `Unexpected token in block scalar header: ${x.type}`;
          r(x, "UNEXPECTED_TOKEN", k);
          const m = x.source;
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
    let d, p;
    const f = (y, x, k) => t(r + y, x, k);
    switch (i) {
      case "scalar":
        d = We.PLAIN, p = zb(o, f);
        break;
      case "single-quoted-scalar":
        d = We.QUOTE_SINGLE, p = Hb(o, f);
        break;
      case "double-quoted-scalar":
        d = We.QUOTE_DOUBLE, p = Vb(o, f);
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
      value: p,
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
    return t && e(0, "BAD_SCALAR_START", `Plain value cannot start with ${t}`), Fd(n);
  }
  function Hb(n, e) {
    return (n[n.length - 1] !== "'" || n.length === 1) && e(n.length, "MISSING_CHAR", "Missing closing 'quote"), Fd(n.slice(1, -1)).replace(/''/g, "'");
  }
  function Fd(n) {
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
    const { value: i, type: o, comment: c, range: d } = e.type === "block-scalar" ? Ub(n, e, r) : Wb(e, n.options.strict, r), p = t ? n.directives.tagName(t.source, (w) => r(t, "TAG_RESOLVE_FAILED", w)) : null;
    let f;
    n.options.stringKeys && n.atKey ? f = n.schema[jn] : p ? f = Xb(n.schema, i, p, t, r) : e.type === "scalar" ? f = Gb(n, i, e, r) : f = n.schema[jn];
    let b;
    try {
      const w = f.resolve(i, (y) => r(t ?? e, "TAG_RESOLVE_FAILED", y), n.options);
      b = xt(w) ? w : new We(w);
    } catch (w) {
      const y = w instanceof Error ? w.message : String(w);
      r(t ?? e, "TAG_RESOLVE_FAILED", y), b = new We(i);
    }
    return b.range = d, b.source = i, o && (b.type = o), p && (b.tag = p), f.format && (b.format = f.format), c && (b.comment = c), b;
  }
  function Xb(n, e, t, r, i) {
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
  function Gb({ atKey: n, directives: e, schema: t }, r, i, o) {
    const c = t.tags.find((d) => {
      var _a3;
      return (d.default === true || n && d.default === "key") && ((_a3 = d.test) == null ? void 0 : _a3.test(r));
    }) || t[jn];
    if (t.compat) {
      const d = t.compat.find((p) => {
        var _a3;
        return p.default && ((_a3 = p.test) == null ? void 0 : _a3.test(r));
      }) ?? t[jn];
      if (c.tag !== d.tag) {
        const p = e.tagString(c.tag), f = e.tagString(d.tag), b = `Value may be parsed as either ${p} or ${f}`;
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
    composeEmptyNode: yl
  };
  function Dd(n, e, t, r) {
    const i = n.atKey, { spaceBefore: o, comment: c, anchor: d, tag: p } = t;
    let f, b = true;
    switch (e.type) {
      case "alias":
        f = Zb(n, e, r), (d || p) && r(e, "ALIAS_PROPS", "An alias node must not specify any properties");
        break;
      case "scalar":
      case "single-quoted-scalar":
      case "double-quoted-scalar":
      case "block-scalar":
        f = Nd(n, e, p, r), d && (f.anchor = d.source.substring(1));
        break;
      case "block-map":
      case "block-seq":
      case "flow-collection":
        try {
          f = Db(Jb, n, e, t, r), d && (f.anchor = d.source.substring(1));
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
    return f ?? (f = yl(n, e.offset, void 0, null, t, r)), d && f.anchor === "" && r(d, "BAD_ALIAS", "Anchor cannot be an empty string"), i && n.options.stringKeys && (!xt(f) || typeof f.value != "string" || f.tag && f.tag !== "tag:yaml.org,2002:str") && r(p ?? e, "NON_STRING_KEY", "With stringKeys, all keys must be strings"), o && (f.spaceBefore = true), c && (e.type === "scalar" && e.source === "" ? f.comment = c : f.commentBefore = c), n.options.keepSourceTokens && b && (f.srcToken = e), f;
  }
  function yl(n, e, t, r, { spaceBefore: i, comment: o, anchor: c, tag: d, end: p }, f) {
    const b = {
      type: "scalar",
      offset: Kb(e, t, r),
      indent: -1,
      source: ""
    }, w = Nd(n, b, d, f);
    return c && (w.anchor = c.source.substring(1), w.anchor === "" && f(c, "BAD_ALIAS", "Anchor cannot be an empty string")), i && (w.spaceBefore = true), o && (w.comment = o, w.range[2] = p), w;
  }
  function Zb({ options: n }, { offset: e, source: t, end: r }, i) {
    const o = new ol(t.substring(1));
    o.source === "" && i(e, "BAD_ALIAS", "Alias cannot be an empty string"), o.source.endsWith(":") && i(e + t.length - 1, "BAD_ALIAS", "Alias ending in : is ambiguous", true);
    const c = e + t.length, d = Qi(r, c, n.strict, i);
    return o.range = [
      e,
      c,
      d.offset
    ], d.comment && (o.comment = d.comment), o;
  }
  function Qb(n, e, { offset: t, start: r, value: i, end: o }, c) {
    const d = Object.assign({
      _directives: e
    }, n), p = new Zi(void 0, d), f = {
      atKey: false,
      atRoot: true,
      directives: p.directives,
      options: p.options,
      schema: p.schema
    }, b = mi(r, {
      indicator: "doc-start",
      next: i ?? (o == null ? void 0 : o[0]),
      offset: t,
      onError: c,
      parentIndent: 0,
      startOnNewline: true
    });
    b.found && (p.directives.docStart = true, i && (i.type === "block-map" || i.type === "block-seq") && !b.hasNewline && c(b.end, "MISSING_CHAR", "Block collection cannot start on same line with directives-end marker")), p.contents = i ? Dd(f, i, b, c) : yl(f, b.end, r, null, b, c);
    const w = p.contents.range[2], y = Qi(o, w, false, c);
    return y.comment && (p.comment = y.comment), p.range = [
      t,
      w,
      y.offset
    ], p;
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
  function Dc(n) {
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
        o ? this.warnings.push(new Lb(c, r, i)) : this.errors.push(new Ii(c, r, i));
      }, this.directives = new on({
        version: e.version || "1.2"
      }), this.options = e;
    }
    decorate(e, t) {
      const { comment: r, afterEmptyLine: i } = Dc(this.prelude);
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
        comment: Dc(this.prelude).comment,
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
          const t = Qb(this.options, this.directives, e, this.onError);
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
          const t = e.source ? `${e.message}: ${JSON.stringify(e.source)}` : e.message, r = new Ii(Mi(e), "UNEXPECTED_TOKEN", t);
          this.atDirectives || !this.doc ? this.errors.push(r) : this.doc.errors.push(r);
          break;
        }
        case "doc-end": {
          if (!this.doc) {
            const r = "Unexpected doc-end without preceding document";
            this.errors.push(new Ii(Mi(e), "UNEXPECTED_TOKEN", r));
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
          this.errors.push(new Ii(Mi(e), "UNEXPECTED_TOKEN", `Unsupported token ${e.type}`));
      }
    }
    *end(e = false, t = -1) {
      if (this.doc) this.decorate(this.doc, true), yield this.doc, this.doc = null;
      else if (e) {
        const r = Object.assign({
          _directives: this.directives
        }, this.options), i = new Zi(void 0, r);
        this.atDirectives && this.onError(t, "MISSING_CHAR", "Missing directives-end indicator line"), i.range = [
          0,
          t,
          t
        ], this.decorate(i, false), yield i;
      }
    }
  }
  const Ud = "\uFEFF", Bd = "", $d = "", $a = "";
  function t1(n) {
    switch (n) {
      case Ud:
        return "byte-order-mark";
      case Bd:
        return "doc-mode";
      case $d:
        return "flow-error-end";
      case $a:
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
  function Dn(n) {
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
  const Uc = new Set("0123456789ABCDEFabcdef"), n1 = new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"), _s = new Set(",[]{}"), r1 = new Set(` ,[]{}
\r	`), ta = (n) => !n || r1.has(n);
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
        if ((r === "---" || r === "...") && Dn(this.buffer[e + 3])) return -1;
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
        if ((t === "---" || t === "...") && Dn(this.charAt(3))) return yield* this.pushCount(3), this.indentValue = 0, this.indentNext = 0, t === "---" ? "doc" : "stream";
      }
      return this.indentValue = yield* this.pushSpaces(false), this.indentNext > this.indentValue && !Dn(this.charAt(1)) && (this.indentNext = this.indentValue), yield* this.parseBlockStart();
    }
    *parseBlockStart() {
      const [e, t] = this.peek(2);
      if (!t && !this.atEnd) return this.setNext("block-start");
      if ((e === "-" || e === "?" || e === ":") && Dn(t)) {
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
          return yield* this.pushUntil(ta), "doc";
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
      if ((r !== -1 && r < this.indentNext && i[0] !== "#" || r === 0 && (i.startsWith("---") || i.startsWith("...")) && Dn(i[3])) && !(r === this.indentNext - 1 && this.flowLevel === 1 && (i[0] === "]" || i[0] === "}"))) return this.flowLevel = 0, yield $d, yield* this.parseLineStart();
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
          return yield* this.pushUntil(ta), "flow";
        case '"':
        case "'":
          return this.flowKey = true, yield* this.parseQuotedScalar();
        case ":": {
          const c = this.charAt(1);
          if (this.flowKey || Dn(c) || c === ",") return this.flowKey = false, yield* this.pushCount(1), yield* this.pushSpaces(true), "flow";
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
      return yield* this.pushUntil((t) => Dn(t) || t === "#");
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
      return yield $a, yield* this.pushToIndex(e + 1, true), yield* this.parseLineStart();
    }
    *parsePlainScalar() {
      const e = this.flowLevel > 0;
      let t = this.pos - 1, r = this.pos - 1, i;
      for (; i = this.buffer[++r]; ) if (i === ":") {
        const o = this.buffer[r + 1];
        if (Dn(o) || e && _s.has(o)) break;
        t = r;
      } else if (Dn(i)) {
        let o = this.buffer[r + 1];
        if (i === "\r" && (o === `
` ? (r += 1, i = `
`, o = this.buffer[r + 1]) : t = r), o === "#" || e && _s.has(o)) break;
        if (i === `
`) {
          const c = this.continueScalar(r + 1);
          if (c === -1) break;
          r = Math.max(r, c - 2);
        }
      } else {
        if (e && _s.has(i)) break;
        t = r;
      }
      return !i && !this.atEnd ? this.setNext("plain-scalar") : (yield $a, yield* this.pushToIndex(t + 1, true), e ? "flow" : "doc");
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
          return (yield* this.pushUntil(ta)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
        case "-":
        case "?":
        case ":": {
          const e = this.flowLevel > 0, t = this.charAt(1);
          if (Dn(t) || e && _s.has(t)) return e ? this.flowKey && (this.flowKey = false) : this.indentNext = this.indentValue + 1, (yield* this.pushCount(1)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
        }
      }
      return 0;
    }
    *pushTag() {
      if (this.charAt(1) === "<") {
        let e = this.pos + 2, t = this.buffer[e];
        for (; !Dn(t) && t !== ">"; ) t = this.buffer[++e];
        return yield* this.pushToIndex(t === ">" ? e + 1 : e, false);
      } else {
        let e = this.pos + 1, t = this.buffer[e];
        for (; t; ) if (n1.has(t)) t = this.buffer[++e];
        else if (t === "%" && Uc.has(this.buffer[e + 1]) && Uc.has(this.buffer[e + 2])) t = this.buffer[e += 3];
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
  function Bc(n) {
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
  function ks(n) {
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
  function Qr(n) {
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
  function $c(n) {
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
        switch (t.type === "block-scalar" ? t.indent = "indent" in r ? r.indent : 0 : t.type === "flow-collection" && r.type === "document" && (t.indent = 0), t.type === "flow-collection" && $c(t), r.type) {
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
          i && !i.sep && !i.value && i.start.length > 0 && Bc(i.start) === -1 && (t.indent === 0 || i.start.every((o) => o.type !== "comment" || o.indent < t.indent)) && (r.type === "document" ? r.end = i.start : r.items.push({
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
          Bc(e.start) !== -1 ? (yield* this.pop(), yield* this.step()) : e.start.push(this.sourceToken);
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
        const t = ks(this.peek(2)), r = Qr(t);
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
            const p = t.sep[d];
            switch (p.type) {
              case "newline":
                c.push(d);
                break;
              case "space":
                break;
              case "comment":
                p.indent > e.indent && (c.length = 0);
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
              const c = Qr(t.start), d = t.key, p = t.sep;
              p.push(this.sourceToken), delete t.key, delete t.sep, this.stack.push({
                type: "block-map",
                offset: this.offset,
                indent: this.indent,
                items: [
                  {
                    start: c,
                    key: d,
                    sep: p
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
              const c = Qr(t.start);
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
          const i = ks(r), o = Qr(i);
          $c(e);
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
          const t = ks(e), r = Qr(t);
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
          const t = ks(e), r = Qr(t);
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
      c.errors.push(new Ii(d.range.slice(0, 2), "MULTIPLE_DOCS", "Source contains multiple documents; please use YAML.parseAllDocuments()"));
      break;
    }
    return r && t && (c.errors.forEach(Fc(n, t)), c.warnings.forEach(Fc(n, t))), c;
  }
  function Wc(n, e, t) {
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
  function zc(n, e, t) {
    let r = null;
    if (Array.isArray(e) && (r = e), n === void 0) {
      const { keepUndefined: i } = {};
      if (!i) return;
    }
    return Xi(n) && !r ? n.toString(t) : new Zi(n, r, t).toString(t);
  }
  const Wa = "SNAPSHOT.yml", za = "programs/micropolis/city.mop", zd = "programs/micropolis/city.yml", Hc = new TextEncoder(), Vc = new TextDecoder();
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
          Wa,
          Hc.encode(zc(o))
        ],
        [
          za,
          Ma(n, e)
        ],
        [
          zd,
          Hc.encode(zc(c))
        ]
      ]
    };
  }
  function u1(n, e, t) {
    var _a3;
    const r = (f) => {
      var _a4;
      return (_a4 = t.find(([b]) => b === f)) == null ? void 0 : _a4[1];
    }, i = r(Wa);
    if (!i) throw new Error(`a snapshot has ${Wa}`);
    const o = Wc(Vc.decode(i));
    if ((o == null ? void 0 : o.format) !== "snapshot" || o.version !== 1 || ((_a3 = o.requires) == null ? void 0 : _a3.program) !== "micropolis") throw new Error("not a Micropolis snapshot");
    const c = r(za);
    if (!c) throw new Error(`the snapshot has no ${za}`);
    if (!Ra(n, e, c)) throw new Error("the engine could not load the snapshot's city");
    const d = r(zd), p = d ? Wc(Vc.decode(d)) : {};
    return p.name && e.setCityName(p.name), {
      header: o,
      sidecar: p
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
        return n.ticks = c.cycles, d.view && r.set(d.view), d.speed && n.setSpeed(Zs(d.speed)), n.syncMapViews(), n.render(), d;
      },
      commands: e,
      log: t,
      ticks: () => n.ticks
    };
    return globalThis.micropolisPort = i, i;
  }
  var f1 = ee("<!> <!>", 1), h1 = ee('<div class="view-container svelte-1cyu9st" role="application" aria-label="Micropolis"><!> <div class="play-main svelte-1cyu9st"><div class="map-stack svelte-1cyu9st"><!> <!> <!> <!> <!> <!> <!></div> <!></div> <!></div>');
  P1 = function(n, e) {
    ut(e, true);
    let t = null, r = G(null), i = null, o = G(false);
    const c = sy();
    let d = G(null), p = G(false);
    yt(() => {
      const z = () => N(p, !!document.pointerLockElement);
      return document.addEventListener("pointerlockchange", z), () => document.removeEventListener("pointerlockchange", z);
    });
    const f = re(() => {
      var _a3;
      return l(d) !== null && (((_a3 = l(r)) == null ? void 0 : _a3.drawsPointer()) ?? false);
    });
    yt(() => {
      var _a3;
      (_a3 = l(r)) == null ? void 0 : _a3.liftPointer(l(f)), document.body.classList.toggle("pointer-lifted", l(f));
    });
    function b(z, se) {
      N(d, {
        x: z,
        y: se
      }, true);
    }
    function w(z, se) {
      wu(), typeof (se == null ? void 0 : se.action) == "string" && St.setActiveTool(se.action), N(d, null);
    }
    function y() {
      bu(), N(d, null);
    }
    function x(z) {
      const se = z.target;
      if (!se || se.tagName === "CANVAS" || se.isContentEditable || se.tagName === "TEXTAREA" || se.tagName === "SELECT") return true;
      if (se.tagName === "INPUT") {
        const W = se.type;
        if (![
          "range",
          "checkbox",
          "radio",
          "button",
          "submit",
          "reset"
        ].includes(W) || W === "range" && /^(Arrow|Page|Home|End)/.test(z.key)) return true;
      }
      return !!((z.key === " " || z.key === "Enter") && se.closest('input, button, [role="button"], a'));
    }
    function k(z) {
      var _a3;
      z.defaultPrevented || x(z) || ((_a3 = l(r)) == null ? void 0 : _a3.onkeydown(z));
    }
    function m(z) {
      var _a3, _b2;
      ((_a3 = z.target) == null ? void 0 : _a3.tagName) !== "CANVAS" && ((_b2 = l(r)) == null ? void 0 : _b2.onkeyup(z));
    }
    let S = G(null);
    yt(() => {
      const z = j.quake;
      if (!(!z.strength || !l(S))) return pv(l(S), z.strength, z.at);
    });
    function P(z) {
      var _a3;
      ((_a3 = z.target) == null ? void 0 : _a3.closest('input:not([type=range]):not([type=checkbox]):not([type=radio]), textarea, [contenteditable="true"]')) || z.preventDefault();
    }
    function T() {
      var _a3;
      return ((_a3 = l(r)) == null ? void 0 : _a3.getMapViewport()) ?? null;
    }
    const $ = "local", E = re(() => {
      St.toolRevision, St.hoverRevision;
      const z = St.hoverTile, se = St.activeToolId;
      if (!z) return [];
      const W = $s(z[0], z[1], se);
      return [
        {
          playerId: $,
          local: true,
          toolId: se,
          anchorSpace: "world-tile",
          visible: true,
          tile: W,
          rimPolicy: "fat",
          representations: {
            dom: []
          }
        }
      ];
    }), R = re(() => {
      var _a3, _b2;
      j.mapCameraRevision, St.toolRevision, St.hoverRevision;
      const z = St.hoverTile, se = St.activeToolId, W = (_b2 = (_a3 = l(r)) == null ? void 0 : _a3.getMapViewport) == null ? void 0 : _b2.call(_a3);
      if (!z || !W || W.screenWidth <= 0 || W.screenHeight <= 0) return {};
      const Q = $s(z[0], z[1], se), ve = Fp(W, Q.x, Q.y, Q.w, Q.h);
      return ve.w <= 0 || ve.h <= 0 ? {} : {
        [$]: ve
      };
    });
    let B = null, Z = null;
    Sr(async () => {
      var _a3;
      if (console.log("MicropolisView: onMount: initializing micropolisengine..."), B = am(), Z = hy(), i = () => {
        var _a4, _b2;
        (_b2 = (_a4 = l(r)) == null ? void 0 : _a4.render) == null ? void 0 : _b2.call(_a4);
      }, t = await Hh(j.engineCallback, i), j.attach(t), t.setPaused(true), t.syncMapViews(), await l(r).initialize(t), N(o, ((_a3 = l(r)) == null ? void 0 : _a3.drawsOverlays()) ?? false, true), d1(t, Mt, ev, {
        get: () => {
          var _a4;
          return ((_a4 = l(r)) == null ? void 0 : _a4.getView()) ?? null;
        },
        set: (z) => {
          var _a4;
          return (_a4 = l(r)) == null ? void 0 : _a4.setView(z);
        },
        tool: () => St.activeToolId
      }), t.setPaused(false), console.log("MicropolisView: onMount:", "micropolisSimulator:", t), typeof window < "u") {
        const z = window;
        z.micropolisSkywrite = nd, z.micropolisSkyPilot = td;
      }
    }), Ha(() => {
      console.log("MicropolisView: onDestroy"), B == null ? void 0 : B(), Z == null ? void 0 : Z(), j.registerMapPan(null), j.registerEarthquake(null), j.detach(), Vh(i || void 0);
    });
    var F = h1();
    Bn("keydown", di, k), Bn("keyup", di, m);
    var H = L(F);
    dw(H, {});
    var J = O(H, 2), pe = L(J), ie = L(pe);
    Xt(gv(ie, {
      onpie: b
    }), (z) => N(r, z, true), () => l(r));
    var le = O(ie, 2);
    {
      let z = re(() => !l(o));
      Yw(le, {
        getViewport: T,
        get simulator() {
          return t;
        },
        get draw() {
          return l(z);
        }
      });
    }
    var Te = O(le, 2);
    {
      var me = (z) => {
        Qw(z, {
          backend: "dom",
          get presences() {
            return l(E);
          },
          get domFrameRects() {
            return l(R);
          }
        });
      };
      Ie(Te, (z) => {
        l(o) || z(me);
      });
    }
    var Me = O(Te, 2);
    Av(Me, {});
    var we = O(Me, 2);
    vw(we, {});
    var be = O(we, 2);
    Iv(be, {});
    var _e = O(be, 2);
    {
      var Le = (z) => {
        var se = f1(), W = vt(se);
        Uu(W, {
          get pie() {
            return c;
          },
          get at() {
            return l(d);
          },
          pressed: true,
          onchoose: w,
          oncancel: y,
          onhighlight: (te, Be) => gu(Be)
        });
        var Q = O(W, 2);
        {
          var ve = (te) => {
            iy(te, {
              get rows() {
                return Ao.rows;
              },
              get hotX() {
                return Ao.hotX;
              },
              get hotY() {
                return Ao.hotY;
              },
              get at() {
                return l(d);
              }
            });
          };
          Ie(Q, (te) => {
            l(f) && !l(p) && te(ve);
          });
        }
        q(z, se);
      };
      Ie(_e, (z) => {
        l(d) && z(Le);
      });
    }
    M(pe);
    var ce = O(pe, 2);
    pw(ce, {}), M(J);
    var V = O(J, 2);
    iw(V, {}), M(F), Xt(F, (z) => N(S, z), () => l(S)), Bn("dragstart", F, (z) => z.preventDefault()), ye("contextmenu", F, P), q(n, F), dt();
  };
  Dt([
    "contextmenu"
  ]);
})();
export {
  P1 as M,
  __tla
};
