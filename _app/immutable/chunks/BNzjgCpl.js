const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./CDYpnzuA.js","./CA9PJL_Y.js"])))=>i.map(i=>d[i]);
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { d as Rp, a as q, f as ie, c as $n, e as cr } from "./BAyo8LJ7.js";
import { o as zr, a as Wl } from "./Dc8Kb7To.js";
import { q as Zu, v as gr, u as ed, G as Ip, aX as Lp, h as gs, aP as Op, aY as Fp, aZ as Dp, a_ as Np, a$ as td, Q as Nr, Y as Wc, b0 as Up, r as S, b as Bp, m as $p, aw as Va, a8 as X, ae as Rt, w as a, a9 as R, b1 as Ut, p as St, B as ft, t as ge, a as _t, c as M, s as P, x as he, aL as sn, b2 as Wr, f as vt, b3 as ua, y as Wp, ak as zp } from "./CA9PJL_Y.js";
import { d as on, a as ee, e as An, s as re } from "./D2oPMndJ.js";
import { i as Ie } from "./CXdrlzJn.js";
import { b as un } from "./Tlk7i9BK.js";
import { _ as Hp, p as Mt, c as qp } from "./BjLvNcFg.js";
import { t as Vp, s as tt, c as pr } from "./DxIA99IJ.js";
import { D as Yp, C as zc, c as jp, t as zs, p as Gp, a as Xp, d as Kp, r as Jp, b as Qp, P as da } from "./BtSAfBMJ.js";
import { s as fe, r as qt, a as Hn, b as Un } from "./C7jpQuc8.js";
import { e as ct, i as no } from "./CDYpnzuA.js";
import { i as zl } from "./BSApA5TW.js";
let d_;
let __tla = (async () => {
  function Gn(t, e, n) {
    Zu(() => {
      var r = gr(() => e(t, n == null ? void 0 : n()) || {});
      if (n && (r == null ? void 0 : r.update)) {
        var i = false, o = {};
        ed(() => {
          var c = n();
          Ip(c), i && Lp(o, c) && (o = c, r.update(c));
        }), i = true;
      }
      if (r == null ? void 0 : r.destroy) return () => r.destroy();
    });
  }
  function fa(t, e = {}, n, r) {
    for (var i in n) {
      var o = n[i];
      e[i] !== o && (n[i] == null ? t.style.removeProperty(i) : t.style.setProperty(i, o, r));
    }
  }
  function Et(t, e, n, r) {
    var i = t.__style;
    if (gs || i !== e) {
      var o = Vp(e, r);
      (!gs || o !== t.getAttribute("style")) && (o == null ? t.removeAttribute("style") : t.style.cssText = o), t.__style = e;
    } else r && (Array.isArray(r) ? (fa(t, n == null ? void 0 : n[0], r[0]), fa(t, n == null ? void 0 : n[1], r[1], "important")) : fa(t, n, r));
    return r;
  }
  function _s(t, e, n = false) {
    if (t.multiple) {
      if (e == null) return;
      if (!Fp(e)) return Dp();
      for (var r of t.options) r.selected = e.includes(os(r));
      return;
    }
    for (r of t.options) {
      var i = os(r);
      if (Np(i, e)) {
        r.selected = true;
        return;
      }
    }
    (!n || e !== void 0) && (t.selectedIndex = -1);
  }
  function Do(t) {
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
    }), Op(() => {
      e.disconnect();
    });
  }
  function Zp(t, e, n = e) {
    var r = /* @__PURE__ */ new WeakSet(), i = true;
    td(t, "change", (o) => {
      var c = o ? "[selected]" : ":checked", u;
      if (t.multiple) u = [].map.call(t.querySelectorAll(c), os);
      else {
        var f = t.querySelector(c) ?? t.querySelector("option:not([disabled])");
        u = f && os(f);
      }
      n(u), t.__value = u, Nr !== null && r.add(Nr);
    }), Zu(() => {
      var o = e();
      if (t === document.activeElement) {
        var c = Nr;
        if (r.has(c)) return;
      }
      if (_s(t, o, i), i && o === void 0) {
        var u = t.querySelector(":checked");
        u !== null && (o = os(u), n(o));
      }
      t.__value = o, i = false;
    }), Do(t);
  }
  function os(t) {
    return "__value" in t ? t.__value : t.value;
  }
  let ha = null;
  function em() {
    var _a2, _b2;
    if (ha === null) {
      var t = $p("select");
      t.innerHTML = Rp("<option><span>t</span></option>"), ha = ((_b2 = (_a2 = t.firstChild) == null ? void 0 : _a2.firstChild) == null ? void 0 : _b2.nodeType) === 1;
    }
    return ha;
  }
  function tm(t, e) {
    var n = gs;
    em() || (Wc(false), t.textContent = "", t.append(Up("")));
    try {
      e();
    } finally {
      n && (gs ? S(t) : (Wc(true), Bp(t)));
    }
  }
  function nm(t, e, n = e) {
    var r = /* @__PURE__ */ new WeakSet();
    td(t, "input", async (i) => {
      var o = i ? t.defaultValue : t.value;
      if (o = pa(t) ? ma(o) : o, n(o), Nr !== null && r.add(Nr), await Va(), o !== (o = e())) {
        var c = t.selectionStart, u = t.selectionEnd, f = t.value.length;
        if (t.value = o ?? "", u !== null) {
          var h = t.value.length;
          c === u && u === f && h > f ? (t.selectionStart = h, t.selectionEnd = h) : (t.selectionStart = c, t.selectionEnd = Math.min(u, h));
        }
      }
    }), (gs && t.defaultValue !== t.value || gr(e) == null && t.value) && (n(pa(t) ? ma(t.value) : t.value), Nr !== null && r.add(Nr)), ed(() => {
      var i = e();
      if (t === document.activeElement) {
        var o = Nr;
        if (r.has(o)) return;
      }
      pa(t) && i === ma(t.value) || t.type === "date" && !i && !t.value || i !== t.value && (t.value = i ?? "");
    });
  }
  function pa(t) {
    var e = t.type;
    return e === "number" || e === "range";
  }
  function ma(t) {
    return t === "" ? null : +t;
  }
  const lr = [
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
  ], No = "normal";
  function $i(t) {
    return lr.find((e) => e.id === t) ?? lr.find((e) => e.id === No);
  }
  function nd(t) {
    const e = t.engineSpeed === 3 ? 1 : t.engineSpeed === 2 ? 0.3333333333333333 : 0.2;
    return t.ticksPerSecond * t.passes * e / (t.every ?? 1);
  }
  async function rm(t = {}) {
    var _a2, _b2, _c2, _d2, _e2, _f2;
    var e;
    (function() {
      var _a3;
      function s(W) {
        W = W.split("-")[0];
        for (var de = W.split(".").slice(0, 3); de.length < 3; ) de.push("00");
        return de = de.map((Ee, Ue, De) => Ee.padStart(2, "0")), de.join("");
      }
      var l = (W) => [
        W / 1e4 | 0,
        (W / 100 | 0) % 100,
        W % 100
      ].join("."), d = 2147483647, p = typeof process < "u" && ((_a3 = process.versions) == null ? void 0 : _a3.node) ? s(process.versions.node) : d;
      if (p < 180300) throw new Error(`This emscripten-generated code requires node v${l(180300)} (detected v${l(p)})`);
      var w = typeof navigator < "u" && navigator.userAgent;
      if (w) {
        var E = w.includes("Safari/") && !w.includes("Chrome/") && w.match(/Version\/(\d+\.?\d*\.?\d*)/) ? s(w.match(/Version\/(\d+\.?\d*\.?\d*)/)[1]) : d;
        if (E < 15e4) throw new Error(`This emscripten-generated code requires Safari v${l(15e4)} (detected v${E})`);
        var C = w.match(/Firefox\/(\d+(?:\.\d+)?)/) ? parseFloat(w.match(/Firefox\/(\d+(?:\.\d+)?)/)[1]) : d;
        if (C < 79) throw new Error(`This emscripten-generated code requires Firefox v79 (detected v${C})`);
        var F = w.match(/Chrome\/(\d+(?:\.\d+)?)/) ? parseFloat(w.match(/Chrome\/(\d+(?:\.\d+)?)/)[1]) : d;
        if (F < 85) throw new Error(`This emscripten-generated code requires Chrome v85 (detected v${F})`);
      }
    })();
    var n = t, r = !!globalThis.window, i = !!globalThis.WorkerGlobalScope, o = ((_b2 = (_a2 = globalThis.process) == null ? void 0 : _a2.versions) == null ? void 0 : _b2.node) && ((_c2 = globalThis.process) == null ? void 0 : _c2.type) != "renderer", c = !r && !o && !i;
    if (o) {
      const { createRequire: s } = await Hp(async () => {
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
        var E = "build/micropolisengine.data", C = "micropolisengine.data", F = n.locateFile ? n.locateFile(C, "") : C, W = w.remote_package_size;
        async function de(Ae, Je) {
          if (d) {
            var pt = u("fs").readFileSync(Ae);
            return new Uint8Array(pt).buffer;
          }
          n.dataFileDownloads || (n.dataFileDownloads = {});
          try {
            var Pt = await fetch(Ae);
          } catch (ir) {
            throw new Error(`Network Error: ${Ae}`, {
              e: ir
            });
          }
          if (!Pt.ok) throw new Error(`${Pt.status}: ${Pt.url}`);
          const Tt = [], Nt = Pt.headers, Kt = Number(Nt.get("Content-Length") || Je);
          let kn = 0;
          n.setStatus && n.setStatus("Downloading data...");
          const On = Pt.body.getReader();
          for (; ; ) {
            var { done: Zt, value: gi } = await On.read();
            if (Zt) break;
            Tt.push(gi), kn += gi.length, n.dataFileDownloads[Ae] = {
              loaded: kn,
              total: Kt
            };
            let ir = 0, Ws = 0;
            for (const $c of Object.values(n.dataFileDownloads)) ir += $c.loaded, Ws += $c.total;
            n.setStatus && n.setStatus(`Downloading data... (${ir}/${Ws})`);
          }
          const Gi = new Uint8Array(Tt.map((ir) => ir.length).reduce((ir, Ws) => ir + Ws, 0));
          let Bc = 0;
          for (const ir of Tt) Gi.set(ir, Bc), Bc += ir.length;
          return Gi.buffer;
        }
        var Ee, Ue = n.getPreloadedPackage && n.getPreloadedPackage(F, W);
        Ue || (Ee = de(F, W));
        async function De(Ae) {
          function Je(Nt, Kt) {
            if (!Nt) throw new Error(Kt);
          }
          Ae.FS_createPath("/", "cities", true, true);
          for (var pt of w.files) {
            var Pt = pt.filename;
            Ae.addRunDependency(`fp ${Pt}`);
          }
          async function Tt(Nt) {
            Je(Nt, "Loading data file failed."), Je(Nt.constructor.name === ArrayBuffer.name, "bad input to processPackageData " + Nt.constructor.name);
            var Kt = new Uint8Array(Nt);
            for (var kn of w.files) {
              var On = kn.filename, Zt = Kt.subarray(kn.start, kn.end);
              Ae.FS_createDataFile(On, null, Zt, true, true, true), Ae.removeRunDependency(`fp ${On}`);
            }
            Ae.removeRunDependency("datafile_build/micropolisengine.data");
          }
          Ae.addRunDependency("datafile_build/micropolisengine.data"), Ae.preloadResults || (Ae.preloadResults = {}), Ae.preloadResults[E] = {
            fromCache: false
          }, Ue || (Ue = await Ee), Tt(Ue);
        }
        n.calledRun ? De(n) : (n.preRun || (n.preRun = []), n.preRun.push(De));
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
    var f = n.preRun.slice();
    if (!n.preRun) throw "Module.preRun should exist because file support used it; did a pre-js delete it?";
    f.forEach((s) => {
      if (n.preRun.indexOf(s) < 0) throw "All preRun tasks that exist before user pre-js code should remain after; did you replace Module or modify Module.preRun?";
    });
    var h = (s, l) => {
      throw l;
    }, v = import.meta.url, g = "";
    function m(s) {
      return n.locateFile ? n.locateFile(s, g) : g + s;
    }
    var k, x;
    if (o) {
      if (!(((_e2 = (_d2 = globalThis.process) == null ? void 0 : _d2.versions) == null ? void 0 : _e2.node) && ((_f2 = globalThis.process) == null ? void 0 : _f2.type) != "renderer")) throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");
      var b = u("node:fs");
      v.startsWith("file:") && (g = u("node:path").dirname(u("node:url").fileURLToPath(v)) + "/"), x = (l) => {
        l = I(l) ? new URL(l) : l;
        var d = b.readFileSync(l);
        return T(Buffer.isBuffer(d)), d;
      }, k = async (l, d = true) => {
        l = I(l) ? new URL(l) : l;
        var p = b.readFileSync(l, d ? void 0 : "utf8");
        return T(d ? Buffer.isBuffer(p) : typeof p == "string"), p;
      }, process.argv.length > 1 && process.argv[1].replace(/\\/g, "/"), process.argv.slice(2), h = (l, d) => {
        throw process.exitCode = l, d;
      };
    } else if (!c) if (r || i) {
      try {
        g = new URL(".", v).href;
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
    var _;
    globalThis.WebAssembly || L("no native wasm support detected");
    var N = false;
    function T(s, l) {
      s || ve("Assertion failed" + (l ? ": " + l : ""));
    }
    var I = (s) => s.startsWith("file://");
    function O() {
      var s = aa();
      T((s & 3) == 0), s == 0 && (s += 4), V[s >> 2] = 34821223, V[s + 4 >> 2] = 2310721022, V[0] = 1668509029;
    }
    function B() {
      if (!N) {
        var s = aa();
        s == 0 && (s += 4);
        var l = V[s >> 2], d = V[s + 4 >> 2];
        (l != 34821223 || d != 2310721022) && ve(`Stack overflow! Stack cookie has been overwritten at ${je(s)}, expected hex dwords 0x89BACDFE and 0x2135467, but received ${je(d)} ${je(l)}`), V[0] != 1668509029 && ve("Runtime error: The application has corrupted its heap memory area (address zero)!");
      }
    }
    (() => {
      var s = new Int16Array(1), l = new Int8Array(s.buffer);
      s[0] = 25459, (l[0] !== 115 || l[1] !== 99) && ve("Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)");
    })();
    function z(s) {
      Object.getOwnPropertyDescriptor(n, s) || Object.defineProperty(n, s, {
        configurable: true,
        set() {
          ve(`Attempt to set \`Module.${s}\` after it has already been processed.  This can happen, for example, when code is injected via '--post-js' rather than '--pre-js'`);
        }
      });
    }
    function ce(s) {
      return () => T(false, `call to '${s}' via reference taken before Wasm module initialization`);
    }
    function ae(s) {
      Object.getOwnPropertyDescriptor(n, s) && ve(`\`Module.${s}\` was supplied but \`${s}\` not included in INCOMING_MODULE_JS_API`);
    }
    function ye(s) {
      return s === "FS_createPath" || s === "FS_createDataFile" || s === "FS_createPreloadedFile" || s === "FS_preloadFile" || s === "FS_unlink" || s === "addRunDependency" || s === "FS_createLazyFile" || s === "FS_createDevice" || s === "removeRunDependency";
    }
    function G(s) {
      le(s);
    }
    function le(s) {
      Object.getOwnPropertyDescriptor(n, s) || Object.defineProperty(n, s, {
        configurable: true,
        get() {
          var l = `'${s}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)`;
          ye(s) && (l += ". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"), ve(l);
        }
      });
    }
    var Te, pe, Ce = false;
    function se() {
      var s = $s.buffer;
      Re = new Int8Array(s), te = new Int16Array(s), Ne = new Uint8Array(s), n.HEAPU16 = ue = new Uint16Array(s), ne = new Int32Array(s), V = new Uint32Array(s), ut = new Float32Array(s), Y = new Float64Array(s), Le = new BigInt64Array(s), Ye = new BigUint64Array(s);
    }
    T(globalThis.Int32Array && globalThis.Float64Array && Int32Array.prototype.subarray && Int32Array.prototype.set, "JS engine does not provide full typed array support");
    function be() {
      if (n.preRun) for (typeof n.preRun == "function" && (n.preRun = [
        n.preRun
      ]); n.preRun.length; ) xe(n.preRun.shift());
      z("preRun"), Be(j);
    }
    function Se() {
      T(!Ce), Ce = true, B(), !n.noFSInit && !y.initialized && y.init(), mi.__wasm_call_ctors(), y.ignorePermissions = false;
    }
    function Me() {
      if (B(), n.postRun) for (typeof n.postRun == "function" && (n.postRun = [
        n.postRun
      ]); n.postRun.length; ) Ze(n.postRun.shift());
      z("postRun"), Be(rt);
    }
    function ve(s) {
      var _a3;
      (_a3 = n.onAbort) == null ? void 0 : _a3.call(n, s), s = `Aborted(${s})`, L(s), N = true;
      var l = new WebAssembly.RuntimeError(s);
      throw pe == null ? void 0 : pe(l), l;
    }
    function H(s, l) {
      return (...d) => {
        T(Ce, `native function \`${s}\` called before runtime initialization`);
        var p = mi[s];
        return T(p, `exported native function \`${s}\` not found`), T(d.length <= l, `native function \`${s}\` called with ${d.length} args but expects ${l}`), p(...d);
      };
    }
    var Z;
    function we() {
      return n.locateFile ? m("micropolisengine.wasm") : new URL("" + new URL("../assets/micropolisengine.B441rtZA.wasm", import.meta.url).href, import.meta.url).href;
    }
    function _e(s) {
      if (s == Z && _) return new Uint8Array(_);
      if (x) return x(s);
      throw "both async and sync fetching of the wasm failed";
    }
    async function Q(s) {
      if (!_) try {
        var l = await k(s);
        return new Uint8Array(l);
      } catch {
      }
      return _e(s);
    }
    async function ke(s, l) {
      try {
        var d = await Q(s), p = await WebAssembly.instantiate(d, l);
        return p;
      } catch (w) {
        L(`failed to asynchronously prepare wasm: ${w}`), I(s) && L(`warning: Loading from a file URI (${s}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`), ve(w);
      }
    }
    async function Ve(s, l, d) {
      if (!s && !o) try {
        var p = fetch(l, {
          credentials: "same-origin"
        }), w = await WebAssembly.instantiateStreaming(p, d);
        return w;
      } catch (E) {
        L(`wasm streaming compile failed: ${E}`), L("falling back to ArrayBuffer instantiation");
      }
      return ke(l, d);
    }
    function Ke() {
      var s = {
        env: Nc,
        wasi_snapshot_preview1: Nc
      };
      return s;
    }
    async function J() {
      function s(C, F) {
        return mi = C.exports, Pp(mi), se(), mi;
      }
      var l = n;
      function d(C) {
        return T(n === l, "the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?"), l = null, s(C.instance);
      }
      var p = Ke();
      if (n.instantiateWasm) return new Promise((C, F) => {
        try {
          n.instantiateWasm(p, (W, de) => {
            C(s(W, de));
          });
        } catch (W) {
          L(`Module.instantiateWasm callback failed with error: ${W}`), F(W);
        }
      });
      Z ?? (Z = we());
      var w = await Ve(_, Z, p), E = d(w);
      return E;
    }
    class U {
      constructor(l) {
        __publicField(this, "name", "ExitStatus");
        this.message = `Program terminated with exit(${l})`, this.status = l;
      }
    }
    var te, ne, Le, Re, ut, Y, ue, V, Ye, Ne, Be = (s) => {
      for (; s.length > 0; ) s.shift()(n);
    }, rt = [], Ze = (s) => rt.push(s), j = [], xe = (s) => j.push(s), We = true;
    function je(s) {
      return T(typeof s == "number", `ptrToString expects a number, got ${typeof s}`), s >>>= 0, "0x" + s.toString(16).padStart(8, "0");
    }
    var ot = (s) => {
      ot.shown || (ot.shown = {}), ot.shown[s] || (ot.shown[s] = 1, o && (s = "warning: " + s), L(s));
    }, bt = globalThis.TextDecoder && new TextDecoder(), Pe = (s, l, d, p) => {
      var w = l + d;
      if (p) return w;
      for (; s[l] && !(l >= w); ) ++l;
      return l;
    }, $e = (s, l = 0, d, p) => {
      var w = Pe(s, l, d, p);
      if (w - l > 16 && s.buffer && bt) return bt.decode(s.subarray(l, w));
      for (var E = ""; l < w; ) {
        var C = s[l++];
        if (!(C & 128)) {
          E += String.fromCharCode(C);
          continue;
        }
        var F = s[l++] & 63;
        if ((C & 224) == 192) {
          E += String.fromCharCode((C & 31) << 6 | F);
          continue;
        }
        var W = s[l++] & 63;
        if ((C & 240) == 224 ? C = (C & 15) << 12 | F << 6 | W : ((C & 248) != 240 && ot(`Invalid UTF-8 leading byte ${je(C)} encountered when deserializing a UTF-8 string in wasm memory to a JS string!`), C = (C & 7) << 18 | F << 12 | W << 6 | s[l++] & 63), C < 65536) E += String.fromCharCode(C);
        else {
          var de = C - 65536;
          E += String.fromCharCode(55296 | de >> 10, 56320 | de & 1023);
        }
      }
      return E;
    }, ze = (s, l, d) => (T(typeof s == "number", `UTF8ToString expects a number (got ${typeof s})`), s ? $e(Ne, s, l, d) : ""), It = (s, l, d, p) => ve(`Assertion failed: ${ze(s)}, at: ` + [
      l ? ze(l) : "unknown filename",
      d,
      p ? ze(p) : "unknown function"
    ]);
    class wt {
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
        l = l ? 1 : 0, Re[this.ptr + 12] = l;
      }
      get_caught() {
        return Re[this.ptr + 12] != 0;
      }
      set_rethrown(l) {
        l = l ? 1 : 0, Re[this.ptr + 13] = l;
      }
      get_rethrown() {
        return Re[this.ptr + 13] != 0;
      }
      init(l, d) {
        this.set_adjusted_ptr(0), this.set_type(l), this.set_destructor(d);
      }
      set_adjusted_ptr(l) {
        V[this.ptr + 16 >> 2] = l;
      }
      get_adjusted_ptr() {
        return V[this.ptr + 16 >> 2];
      }
    }
    var Jt = (s, l, d) => {
      var p = new wt(s);
      p.init(l, d), T(false, "Exception thrown, but exception catching is not enabled. Compile with -sNO_DISABLE_EXCEPTION_CATCHING or -sEXCEPTION_CATCHING_ALLOWED=[..] to catch.");
    }, Lt = () => {
      T(kt.varargs != null);
      var s = ne[+kt.varargs >> 2];
      return kt.varargs += 4, s;
    }, jt = Lt, at = {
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
        var l = at.isAbs(s), d = s.slice(-1) === "/";
        return s = at.normalizeArray(s.split("/").filter((p) => !!p), !l).join("/"), !s && !l && (s = "."), s && d && (s += "/"), (l ? "/" : "") + s;
      },
      dirname: (s) => {
        var l = at.splitPath(s), d = l[0], p = l[1];
        return !d && !p ? "." : (p && (p = p.slice(0, -1)), d + p);
      },
      basename: (s) => s && s.match(/([^\/]+|\/)\/*$/)[1],
      join: (...s) => at.normalize(s.join("/")),
      join2: (s, l) => at.normalize(s + "/" + l)
    }, tn = () => {
      if (o) {
        var s = u("node:crypto");
        return (l) => s.randomFillSync(l);
      }
      return (l) => (crypto.getRandomValues(l), 0);
    }, an = (s) => (an = tn())(s), hn = {
      resolve: (...s) => {
        for (var l = "", d = false, p = s.length - 1; p >= -1 && !d; p--) {
          var w = p >= 0 ? s[p] : y.cwd();
          if (typeof w != "string") throw new TypeError("Arguments to path.resolve must be strings");
          if (!w) return "";
          l = w + "/" + l, d = at.isAbs(w);
        }
        return l = at.normalizeArray(l.split("/").filter((E) => !!E), !d).join("/"), (d ? "/" : "") + l || ".";
      },
      relative: (s, l) => {
        s = hn.resolve(s).slice(1), l = hn.resolve(l).slice(1);
        function d(de) {
          for (var Ee = 0; Ee < de.length && de[Ee] === ""; Ee++) ;
          for (var Ue = de.length - 1; Ue >= 0 && de[Ue] === ""; Ue--) ;
          return Ee > Ue ? [] : de.slice(Ee, Ue - Ee + 1);
        }
        for (var p = d(s.split("/")), w = d(l.split("/")), E = Math.min(p.length, w.length), C = E, F = 0; F < E; F++) if (p[F] !== w[F]) {
          C = F;
          break;
        }
        for (var W = [], F = C; F < p.length; F++) W.push("..");
        return W = W.concat(w.slice(C)), W.join("/");
      }
    }, gn = [], en = (s) => {
      for (var l = 0, d = 0; d < s.length; ++d) {
        var p = s.charCodeAt(d);
        p <= 127 ? l++ : p <= 2047 ? l += 2 : p >= 55296 && p <= 57343 ? (l += 4, ++d) : l += 3;
      }
      return l;
    }, vn = (s, l, d, p) => {
      if (T(typeof s == "string", `stringToUTF8Array expects a string (got ${typeof s})`), !(p > 0)) return 0;
      for (var w = d, E = d + p - 1, C = 0; C < s.length; ++C) {
        var F = s.codePointAt(C);
        if (F <= 127) {
          if (d >= E) break;
          l[d++] = F;
        } else if (F <= 2047) {
          if (d + 1 >= E) break;
          l[d++] = 192 | F >> 6, l[d++] = 128 | F & 63;
        } else if (F <= 65535) {
          if (d + 2 >= E) break;
          l[d++] = 224 | F >> 12, l[d++] = 128 | F >> 6 & 63, l[d++] = 128 | F & 63;
        } else {
          if (d + 3 >= E) break;
          F > 1114111 && ot(`Invalid Unicode code point ${je(F)} encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF).`), l[d++] = 240 | F >> 18, l[d++] = 128 | F >> 12 & 63, l[d++] = 128 | F >> 6 & 63, l[d++] = 128 | F & 63, C++;
        }
      }
      return l[d] = 0, d - w;
    }, yn = (s, l, d) => {
      var p = en(s) + 1, w = new Array(p), E = vn(s, w, 0, w.length);
      return w.length = E, w;
    }, dr = () => {
      var _a3;
      if (!gn.length) {
        var s = null;
        if (o) {
          var l = 256, d = Buffer.alloc(l), p = 0, w = process.stdin.fd;
          try {
            p = b.readSync(w, d, 0, l);
          } catch (E) {
            if (E.toString().includes("EOF")) p = 0;
            else throw E;
          }
          p > 0 && (s = d.slice(0, p).toString("utf-8"));
        } else ((_a3 = globalThis.window) == null ? void 0 : _a3.prompt) && (s = window.prompt("Input: "), s !== null && (s += `
`));
        if (!s) return null;
        gn = yn(s);
      }
      return gn.shift();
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
        }, y.registerDevice(s, Sn.stream_ops);
      },
      stream_ops: {
        open(s) {
          var l = Sn.ttys[s.node.rdev];
          if (!l) throw new y.ErrnoError(43);
          s.tty = l, s.seekable = false;
        },
        close(s) {
          s.tty.ops.fsync(s.tty);
        },
        fsync(s) {
          s.tty.ops.fsync(s.tty);
        },
        read(s, l, d, p, w) {
          if (!s.tty || !s.tty.ops.get_char) throw new y.ErrnoError(60);
          for (var E = 0, C = 0; C < p; C++) {
            var F;
            try {
              F = s.tty.ops.get_char(s.tty);
            } catch {
              throw new y.ErrnoError(29);
            }
            if (F === void 0 && E === 0) throw new y.ErrnoError(6);
            if (F == null) break;
            E++, l[d + C] = F;
          }
          return E && (s.node.atime = Date.now()), E;
        },
        write(s, l, d, p, w) {
          if (!s.tty || !s.tty.ops.put_char) throw new y.ErrnoError(60);
          try {
            for (var E = 0; E < p; E++) s.tty.ops.put_char(s.tty, l[d + E]);
          } catch {
            throw new y.ErrnoError(29);
          }
          return p && (s.node.mtime = s.node.ctime = Date.now()), E;
        }
      },
      default_tty_ops: {
        get_char(s) {
          return dr();
        },
        put_char(s, l) {
          l === null || l === 10 ? (A($e(s.output)), s.output = []) : l != 0 && s.output.push(l);
        },
        fsync(s) {
          var _a3;
          ((_a3 = s.output) == null ? void 0 : _a3.length) > 0 && (A($e(s.output)), s.output = []);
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
          l === null || l === 10 ? (L($e(s.output)), s.output = []) : l != 0 && s.output.push(l);
        },
        fsync(s) {
          var _a3;
          ((_a3 = s.output) == null ? void 0 : _a3.length) > 0 && (L($e(s.output)), s.output = []);
        }
      }
    }, it = (s) => {
      ve("internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported");
    }, Oe = {
      ops_table: null,
      mount(s) {
        return Oe.createNode(null, "/", 16895, 0);
      },
      createNode(s, l, d, p) {
        if (y.isBlkdev(d) || y.isFIFO(d)) throw new y.ErrnoError(63);
        Oe.ops_table || (Oe.ops_table = {
          dir: {
            node: {
              getattr: Oe.node_ops.getattr,
              setattr: Oe.node_ops.setattr,
              lookup: Oe.node_ops.lookup,
              mknod: Oe.node_ops.mknod,
              rename: Oe.node_ops.rename,
              unlink: Oe.node_ops.unlink,
              rmdir: Oe.node_ops.rmdir,
              readdir: Oe.node_ops.readdir,
              symlink: Oe.node_ops.symlink
            },
            stream: {
              llseek: Oe.stream_ops.llseek
            }
          },
          file: {
            node: {
              getattr: Oe.node_ops.getattr,
              setattr: Oe.node_ops.setattr
            },
            stream: {
              llseek: Oe.stream_ops.llseek,
              read: Oe.stream_ops.read,
              write: Oe.stream_ops.write,
              mmap: Oe.stream_ops.mmap,
              msync: Oe.stream_ops.msync
            }
          },
          link: {
            node: {
              getattr: Oe.node_ops.getattr,
              setattr: Oe.node_ops.setattr,
              readlink: Oe.node_ops.readlink
            },
            stream: {}
          },
          chrdev: {
            node: {
              getattr: Oe.node_ops.getattr,
              setattr: Oe.node_ops.setattr
            },
            stream: y.chrdev_stream_ops
          }
        });
        var w = y.createNode(s, l, d, p);
        return y.isDir(w.mode) ? (w.node_ops = Oe.ops_table.dir.node, w.stream_ops = Oe.ops_table.dir.stream, w.contents = {}) : y.isFile(w.mode) ? (w.node_ops = Oe.ops_table.file.node, w.stream_ops = Oe.ops_table.file.stream, w.usedBytes = 0, w.contents = Oe.emptyFileContents ?? (Oe.emptyFileContents = new Uint8Array(0))) : y.isLink(w.mode) ? (w.node_ops = Oe.ops_table.link.node, w.stream_ops = Oe.ops_table.link.stream) : y.isChrdev(w.mode) && (w.node_ops = Oe.ops_table.chrdev.node, w.stream_ops = Oe.ops_table.chrdev.stream), w.atime = w.mtime = w.ctime = Date.now(), s && (s.contents[l] = w, s.atime = s.mtime = s.ctime = w.atime), w;
      },
      getFileDataAsTypedArray(s) {
        return T(y.isFile(s.mode), "getFileDataAsTypedArray called on non-file"), s.contents.subarray(0, s.usedBytes);
      },
      expandFileStorage(s, l) {
        var d = s.contents.length;
        if (!(d >= l)) {
          var p = 1024 * 1024;
          l = Math.max(l, d * (d < p ? 2 : 1.125) >>> 0), d && (l = Math.max(l, 256));
          var w = Oe.getFileDataAsTypedArray(s);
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
          return l.dev = y.isChrdev(s.mode) ? s.id : 1, l.ino = s.id, l.mode = s.mode, l.nlink = 1, l.uid = 0, l.gid = 0, l.rdev = s.rdev, y.isDir(s.mode) ? l.size = 4096 : y.isFile(s.mode) ? l.size = s.usedBytes : y.isLink(s.mode) ? l.size = s.link.length : l.size = 0, l.atime = new Date(s.atime), l.mtime = new Date(s.mtime), l.ctime = new Date(s.ctime), l.blksize = 4096, l.blocks = Math.ceil(l.size / l.blksize), l;
        },
        setattr(s, l) {
          for (const d of [
            "mode",
            "atime",
            "mtime",
            "ctime"
          ]) l[d] != null && (s[d] = l[d]);
          l.size !== void 0 && Oe.resizeFileStorage(s, l.size);
        },
        lookup(s, l) {
          throw new y.ErrnoError(44);
        },
        mknod(s, l, d, p) {
          return Oe.createNode(s, l, d, p);
        },
        rename(s, l, d) {
          var p;
          try {
            p = y.lookupNode(l, d);
          } catch {
          }
          if (p) {
            if (y.isDir(s.mode)) for (var w in p.contents) throw new y.ErrnoError(55);
            y.hashRemoveNode(p);
          }
          delete s.parent.contents[s.name], l.contents[d] = s, s.name = d, l.ctime = l.mtime = s.parent.ctime = s.parent.mtime = Date.now();
        },
        unlink(s, l) {
          delete s.contents[l], s.ctime = s.mtime = Date.now();
        },
        rmdir(s, l) {
          var d = y.lookupNode(s, l);
          for (var p in d.contents) throw new y.ErrnoError(55);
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
          var p = Oe.createNode(s, l, 41471, 0);
          return p.link = d, p;
        },
        readlink(s) {
          if (!y.isLink(s.mode)) throw new y.ErrnoError(28);
          return s.link;
        }
      },
      stream_ops: {
        read(s, l, d, p, w) {
          var E = s.node.contents;
          if (w >= s.node.usedBytes) return 0;
          var C = Math.min(s.node.usedBytes - w, p);
          return T(C >= 0), l.set(E.subarray(w, w + C), d), C;
        },
        write(s, l, d, p, w, E) {
          if (T(l.subarray, "FS.write expects a TypedArray"), l.buffer === Re.buffer && (E = false), !p) return 0;
          var C = s.node;
          return C.mtime = C.ctime = Date.now(), E ? (T(w === 0, "canOwn must imply no weird position inside the file"), C.contents = l.subarray(d, d + p), C.usedBytes = p) : C.usedBytes === 0 && w === 0 ? (C.contents = l.slice(d, d + p), C.usedBytes = p) : (Oe.expandFileStorage(C, w + p), C.contents.set(l.subarray(d, d + p), w), C.usedBytes = Math.max(C.usedBytes, w + p)), p;
        },
        llseek(s, l, d) {
          var p = l;
          if (d === 1 ? p += s.position : d === 2 && y.isFile(s.node.mode) && (p += s.node.usedBytes), p < 0) throw new y.ErrnoError(28);
          return p;
        },
        mmap(s, l, d, p, w) {
          if (!y.isFile(s.node.mode)) throw new y.ErrnoError(43);
          var E, C, F = s.node.contents;
          if (!(w & 2) && F.buffer === Re.buffer) C = false, E = F.byteOffset;
          else {
            if (C = true, E = it(), !E) throw new y.ErrnoError(48);
            F && ((d > 0 || d + l < F.length) && (F.subarray ? F = F.subarray(d, d + l) : F = Array.prototype.slice.call(F, d, d + l)), Re.set(F, E));
          }
          return {
            ptr: E,
            allocated: C
          };
        },
        msync(s, l, d, p, w) {
          return Oe.stream_ops.write(s, l, 0, p, d, false), 0;
        }
      }
    }, Gt = (s) => {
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
    }, bn = (s) => (typeof s == "string" && (s = yn(s)), s.subarray || (s = new Uint8Array(s)), s), ln = (s, l) => {
      var d = 0;
      return s && (d |= 365), l && (d |= 146), d;
    }, qr = (s) => ze(Fc(s)), ui = {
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
    }, Zn = async (s) => {
      var l = await k(s);
      return T(l, `Loading data file "${s}" failed (no arrayBuffer).`), new Uint8Array(l);
    }, Pr = (...s) => y.createDataFile(...s), $ = (s) => {
      for (var l = s; ; ) {
        if (!et[s]) return s;
        s = l + Math.random();
      }
    }, oe = 0, Fe = null, et = {}, st = null, Qe = (s) => {
      var _a3;
      if (oe--, (_a3 = n.monitorRunDependencies) == null ? void 0 : _a3.call(n, oe), T(s, "removeRunDependency requires an ID"), T(et[s]), delete et[s], oe == 0 && (st !== null && (clearInterval(st), st = null), Fe)) {
        var l = Fe;
        Fe = null, l();
      }
    }, yt = (s) => {
      var _a3, _b3;
      oe++, (_a3 = n.monitorRunDependencies) == null ? void 0 : _a3.call(n, oe), T(s, "addRunDependency requires an ID"), T(!et[s]), et[s] = 1, st === null && globalThis.setInterval && (st = setInterval(() => {
        if (N) {
          clearInterval(st), st = null;
          return;
        }
        var l = false;
        for (var d in et) l || (l = true, L("still waiting on run dependencies:")), L(`dependency: ${d}`);
        l && L("(end of list)");
      }, 1e4), (_b3 = st.unref) == null ? void 0 : _b3.call(st));
    }, gt = [], nn = async (s, l) => {
      typeof Browser < "u" && Browser.init();
      for (var d of gt) if (d.canHandle(l)) return T(d.handle.constructor.name === "AsyncFunction", "Filesystem plugin handlers must be async functions (See #24914)"), d.handle(s, l);
      return s;
    }, xt = async (s, l, d, p, w, E, C, F) => {
      var W = l ? hn.resolve(at.join2(s, l)) : s, de = $(`cp ${W}`);
      yt(de);
      try {
        var Ee = d;
        typeof d == "string" && (Ee = await Zn(d)), Ee = await nn(Ee, W), F == null ? void 0 : F(), E || Pr(s, l, Ee, p, w, C);
      } finally {
        Qe(de);
      }
    }, Mn = (s, l, d, p, w, E, C, F, W, de) => {
      xt(s, l, d, p, w, F, W, de).then(E).catch(C);
    }, y = {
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
          super(Ce ? qr(s) : "");
          __publicField(this, "name", "ErrnoError");
          this.errno = s;
          for (var l in ui) if (ui[l] === s) {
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
          s || (s = this), this.parent = s, this.mount = s.mount, this.id = y.nextInode++, this.name = l, this.mode = d, this.rdev = p, this.atime = this.mtime = this.ctime = Date.now();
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
          return y.isDir(this.mode);
        }
        get isDevice() {
          return y.isChrdev(this.mode);
        }
      },
      lookupPath(s, l = {}) {
        if (!s) throw new y.ErrnoError(44);
        l.follow_mount ?? (l.follow_mount = true), at.isAbs(s) || (s = y.cwd() + "/" + s);
        e: for (var d = 0; d < 40; d++) {
          for (var p = s.split("/").filter((de) => !!de), w = y.root, E = "/", C = 0; C < p.length; C++) {
            var F = C === p.length - 1;
            if (F && l.parent) break;
            if (p[C] !== ".") {
              if (p[C] === "..") {
                if (E = at.dirname(E), y.isRoot(w)) {
                  s = E + "/" + p.slice(C + 1).join("/"), d--;
                  continue e;
                } else w = w.parent;
                continue;
              }
              E = at.join2(E, p[C]);
              try {
                w = y.lookupNode(w, p[C]);
              } catch (de) {
                if ((de == null ? void 0 : de.errno) === 44 && F && l.noent_okay) return {
                  path: E
                };
                throw de;
              }
              if (y.isMountpoint(w) && (!F || l.follow_mount) && (w = w.mounted.root), y.isLink(w.mode) && (!F || l.follow)) {
                if (!w.node_ops.readlink) throw new y.ErrnoError(52);
                var W = w.node_ops.readlink(w);
                at.isAbs(W) || (W = at.dirname(E) + "/" + W), s = W + "/" + p.slice(C + 1).join("/");
                continue e;
              }
            }
          }
          return {
            path: E,
            node: w
          };
        }
        throw new y.ErrnoError(32);
      },
      getPath(s) {
        for (var l; ; ) {
          if (y.isRoot(s)) {
            var d = s.mount.mountpoint;
            return l ? d[d.length - 1] !== "/" ? `${d}/${l}` : d + l : d;
          }
          l = l ? `${s.name}/${l}` : s.name, s = s.parent;
        }
      },
      hashName(s, l) {
        for (var d = 0, p = 0; p < l.length; p++) d = (d << 5) - d + l.charCodeAt(p) | 0;
        return (s + d >>> 0) % y.nameTable.length;
      },
      hashAddNode(s) {
        var l = y.hashName(s.parent.id, s.name);
        s.name_next = y.nameTable[l], y.nameTable[l] = s;
      },
      hashRemoveNode(s) {
        var l = y.hashName(s.parent.id, s.name);
        if (y.nameTable[l] === s) y.nameTable[l] = s.name_next;
        else for (var d = y.nameTable[l]; d; ) {
          if (d.name_next === s) {
            d.name_next = s.name_next;
            break;
          }
          d = d.name_next;
        }
      },
      lookupNode(s, l) {
        var d = y.mayLookup(s);
        if (d) throw new y.ErrnoError(d);
        for (var p = y.hashName(s.id, l), w = y.nameTable[p]; w; w = w.name_next) {
          var E = w.name;
          if (w.parent.id === s.id && E === l) return w;
        }
        return y.lookup(s, l);
      },
      createNode(s, l, d, p) {
        T(typeof s == "object");
        var w = new y.FSNode(s, l, d, p);
        return y.hashAddNode(w), w;
      },
      destroyNode(s) {
        y.hashRemoveNode(s);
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
        return y.ignorePermissions ? 0 : l.includes("r") && !(s.mode & 292) || l.includes("w") && !(s.mode & 146) || l.includes("x") && !(s.mode & 73) ? 2 : 0;
      },
      mayLookup(s) {
        if (!y.isDir(s.mode)) return 54;
        var l = y.nodePermissions(s, "x");
        return l || (s.node_ops.lookup ? 0 : 2);
      },
      mayCreate(s, l) {
        if (!y.isDir(s.mode)) return 54;
        try {
          var d = y.lookupNode(s, l);
          return 20;
        } catch {
        }
        return y.nodePermissions(s, "wx");
      },
      mayDelete(s, l, d) {
        var p;
        try {
          p = y.lookupNode(s, l);
        } catch (E) {
          return E.errno;
        }
        var w = y.nodePermissions(s, "wx");
        if (w) return w;
        if (d) {
          if (!y.isDir(p.mode)) return 54;
          if (y.isRoot(p) || y.getPath(p) === y.cwd()) return 10;
        } else if (y.isDir(p.mode)) return 31;
        return 0;
      },
      mayOpen(s, l) {
        if (!s) return 44;
        if (y.isLink(s.mode)) return 32;
        var d = y.flagsToPermissionString(l);
        return y.isDir(s.mode) && (d !== "r" || l & 576) ? 31 : y.nodePermissions(s, d);
      },
      checkOpExists(s, l) {
        if (!s) throw new y.ErrnoError(l);
        return s;
      },
      MAX_OPEN_FDS: 4096,
      nextfd() {
        for (var s = 0; s <= y.MAX_OPEN_FDS; s++) if (!y.streams[s]) return s;
        throw new y.ErrnoError(33);
      },
      getStreamChecked(s) {
        var l = y.getStream(s);
        if (!l) throw new y.ErrnoError(8);
        return l;
      },
      getStream: (s) => y.streams[s],
      createStream(s, l = -1) {
        return T(l >= -1), s = Object.assign(new y.FSStream(), s), l == -1 && (l = y.nextfd()), s.fd = l, y.streams[l] = s, s;
      },
      closeStream(s) {
        y.streams[s] = null;
      },
      dupStream(s, l = -1) {
        var _a3, _b3;
        var d = y.createStream(s, l);
        return (_b3 = (_a3 = d.stream_ops) == null ? void 0 : _a3.dup) == null ? void 0 : _b3.call(_a3, d), d;
      },
      doSetAttr(s, l, d) {
        var p = s == null ? void 0 : s.stream_ops.setattr, w = p ? s : l;
        p ?? (p = l.node_ops.setattr), y.checkOpExists(p, 63), p(w, d);
      },
      chrdev_stream_ops: {
        open(s) {
          var _a3, _b3;
          var l = y.getDevice(s.node.rdev);
          s.stream_ops = l.stream_ops, (_b3 = (_a3 = s.stream_ops).open) == null ? void 0 : _b3.call(_a3, s);
        },
        llseek() {
          throw new y.ErrnoError(70);
        }
      },
      major: (s) => s >> 8,
      minor: (s) => s & 255,
      makedev: (s, l) => s << 8 | l,
      registerDevice(s, l) {
        y.devices[s] = {
          stream_ops: l
        };
      },
      getDevice: (s) => y.devices[s],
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
        typeof s == "function" && (l = s, s = false), y.syncFSRequests++, y.syncFSRequests > 1 && L(`warning: ${y.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);
        var d = y.getMounts(y.root.mount), p = 0;
        function w(F) {
          return T(y.syncFSRequests > 0), y.syncFSRequests--, l(F);
        }
        function E(F) {
          if (F) return E.errored ? void 0 : (E.errored = true, w(F));
          ++p >= d.length && w(null);
        }
        for (var C of d) C.type.syncfs ? C.type.syncfs(C, s, E) : E(null);
      },
      mount(s, l, d) {
        if (typeof s == "string") throw s;
        var p = d === "/", w = !d, E;
        if (p && y.root) throw new y.ErrnoError(10);
        if (!p && !w) {
          var C = y.lookupPath(d, {
            follow_mount: false
          });
          if (d = C.path, E = C.node, y.isMountpoint(E)) throw new y.ErrnoError(10);
          if (!y.isDir(E.mode)) throw new y.ErrnoError(54);
        }
        var F = {
          type: s,
          opts: l,
          mountpoint: d,
          mounts: []
        }, W = s.mount(F);
        return W.mount = F, F.root = W, p ? y.root = W : E && (E.mounted = F, E.mount && E.mount.mounts.push(F)), W;
      },
      unmount(s) {
        var l = y.lookupPath(s, {
          follow_mount: false
        });
        if (!y.isMountpoint(l.node)) throw new y.ErrnoError(28);
        var d = l.node, p = d.mounted, w = y.getMounts(p);
        for (var [E, C] of Object.entries(y.nameTable)) for (; C; ) {
          var F = C.name_next;
          w.includes(C.mount) && y.destroyNode(C), C = F;
        }
        d.mounted = null;
        var W = d.mount.mounts.indexOf(p);
        T(W !== -1), d.mount.mounts.splice(W, 1);
      },
      lookup(s, l) {
        return s.node_ops.lookup(s, l);
      },
      mknod(s, l, d) {
        var p = y.lookupPath(s, {
          parent: true
        }), w = p.node, E = at.basename(s);
        if (!E) throw new y.ErrnoError(28);
        if (E === "." || E === "..") throw new y.ErrnoError(20);
        var C = y.mayCreate(w, E);
        if (C) throw new y.ErrnoError(C);
        if (!w.node_ops.mknod) throw new y.ErrnoError(63);
        return w.node_ops.mknod(w, E, l, d);
      },
      statfs(s) {
        return y.statfsNode(y.lookupPath(s, {
          follow: true
        }).node);
      },
      statfsStream(s) {
        return y.statfsNode(s.node);
      },
      statfsNode(s) {
        var l = {
          bsize: 4096,
          frsize: 4096,
          blocks: 1e6,
          bfree: 5e5,
          bavail: 5e5,
          files: y.nextInode,
          ffree: y.nextInode - 1,
          fsid: 42,
          flags: 2,
          namelen: 255
        };
        return s.node_ops.statfs && Object.assign(l, s.node_ops.statfs(s.mount.opts.root)), l;
      },
      create(s, l = 438) {
        return l &= 4095, l |= 32768, y.mknod(s, l, 0);
      },
      mkdir(s, l = 511) {
        return l &= 1023, l |= 16384, y.mknod(s, l, 0);
      },
      mkdirTree(s, l) {
        var d = s.split("/"), p = "";
        for (var w of d) if (w) {
          (p || at.isAbs(s)) && (p += "/"), p += w;
          try {
            y.mkdir(p, l);
          } catch (E) {
            if (E.errno != 20) throw E;
          }
        }
      },
      mkdev(s, l, d) {
        return typeof d > "u" && (d = l, l = 438), l |= 8192, y.mknod(s, l, d);
      },
      symlink(s, l) {
        if (!hn.resolve(s)) throw new y.ErrnoError(44);
        var d = y.lookupPath(l, {
          parent: true
        }), p = d.node;
        if (!p) throw new y.ErrnoError(44);
        var w = at.basename(l), E = y.mayCreate(p, w);
        if (E) throw new y.ErrnoError(E);
        if (!p.node_ops.symlink) throw new y.ErrnoError(63);
        return p.node_ops.symlink(p, w, s);
      },
      rename(s, l) {
        var d = at.dirname(s), p = at.dirname(l), w = at.basename(s), E = at.basename(l), C, F, W;
        if (C = y.lookupPath(s, {
          parent: true
        }), F = C.node, C = y.lookupPath(l, {
          parent: true
        }), W = C.node, !F || !W) throw new y.ErrnoError(44);
        if (F.mount !== W.mount) throw new y.ErrnoError(75);
        var de = y.lookupNode(F, w), Ee = hn.relative(s, p);
        if (Ee.charAt(0) !== ".") throw new y.ErrnoError(28);
        if (Ee = hn.relative(l, d), Ee.charAt(0) !== ".") throw new y.ErrnoError(55);
        var Ue;
        try {
          Ue = y.lookupNode(W, E);
        } catch {
        }
        if (de !== Ue) {
          var De = y.isDir(de.mode), Ae = y.mayDelete(F, w, De);
          if (Ae) throw new y.ErrnoError(Ae);
          if (Ae = Ue ? y.mayDelete(W, E, De) : y.mayCreate(W, E), Ae) throw new y.ErrnoError(Ae);
          if (!F.node_ops.rename) throw new y.ErrnoError(63);
          if (y.isMountpoint(de) || Ue && y.isMountpoint(Ue)) throw new y.ErrnoError(10);
          if (W !== F && (Ae = y.nodePermissions(F, "w"), Ae)) throw new y.ErrnoError(Ae);
          y.hashRemoveNode(de);
          try {
            F.node_ops.rename(de, W, E), de.parent = W;
          } catch (Je) {
            throw Je;
          } finally {
            y.hashAddNode(de);
          }
        }
      },
      rmdir(s) {
        var l = y.lookupPath(s, {
          parent: true
        }), d = l.node, p = at.basename(s), w = y.lookupNode(d, p), E = y.mayDelete(d, p, true);
        if (E) throw new y.ErrnoError(E);
        if (!d.node_ops.rmdir) throw new y.ErrnoError(63);
        if (y.isMountpoint(w)) throw new y.ErrnoError(10);
        d.node_ops.rmdir(d, p), y.destroyNode(w);
      },
      readdir(s) {
        var l = y.lookupPath(s, {
          follow: true
        }), d = l.node, p = y.checkOpExists(d.node_ops.readdir, 54);
        return p(d);
      },
      unlink(s) {
        var l = y.lookupPath(s, {
          parent: true
        }), d = l.node;
        if (!d) throw new y.ErrnoError(44);
        var p = at.basename(s), w = y.lookupNode(d, p), E = y.mayDelete(d, p, false);
        if (E) throw new y.ErrnoError(E);
        if (!d.node_ops.unlink) throw new y.ErrnoError(63);
        if (y.isMountpoint(w)) throw new y.ErrnoError(10);
        d.node_ops.unlink(d, p), y.destroyNode(w);
      },
      readlink(s) {
        var l = y.lookupPath(s), d = l.node;
        if (!d) throw new y.ErrnoError(44);
        if (!d.node_ops.readlink) throw new y.ErrnoError(28);
        return d.node_ops.readlink(d);
      },
      stat(s, l) {
        var d = y.lookupPath(s, {
          follow: !l
        }), p = d.node, w = y.checkOpExists(p.node_ops.getattr, 63);
        return w(p);
      },
      fstat(s) {
        var l = y.getStreamChecked(s), d = l.node, p = l.stream_ops.getattr, w = p ? l : d;
        return p ?? (p = d.node_ops.getattr), y.checkOpExists(p, 63), p(w);
      },
      lstat(s) {
        return y.stat(s, true);
      },
      doChmod(s, l, d, p) {
        y.doSetAttr(s, l, {
          mode: d & 4095 | l.mode & -4096,
          ctime: Date.now(),
          dontFollow: p
        });
      },
      chmod(s, l, d) {
        var p;
        if (typeof s == "string") {
          var w = y.lookupPath(s, {
            follow: !d
          });
          p = w.node;
        } else p = s;
        y.doChmod(null, p, l, d);
      },
      lchmod(s, l) {
        y.chmod(s, l, true);
      },
      fchmod(s, l) {
        var d = y.getStreamChecked(s);
        y.doChmod(d, d.node, l, false);
      },
      doChown(s, l, d) {
        y.doSetAttr(s, l, {
          timestamp: Date.now(),
          dontFollow: d
        });
      },
      chown(s, l, d, p) {
        var w;
        if (typeof s == "string") {
          var E = y.lookupPath(s, {
            follow: !p
          });
          w = E.node;
        } else w = s;
        y.doChown(null, w, p);
      },
      lchown(s, l, d) {
        y.chown(s, l, d, true);
      },
      fchown(s, l, d) {
        var p = y.getStreamChecked(s);
        y.doChown(p, p.node, false);
      },
      doTruncate(s, l, d) {
        if (y.isDir(l.mode)) throw new y.ErrnoError(31);
        if (!y.isFile(l.mode)) throw new y.ErrnoError(28);
        var p = y.nodePermissions(l, "w");
        if (p) throw new y.ErrnoError(p);
        y.doSetAttr(s, l, {
          size: d,
          timestamp: Date.now()
        });
      },
      truncate(s, l) {
        if (l < 0) throw new y.ErrnoError(28);
        var d;
        if (typeof s == "string") {
          var p = y.lookupPath(s, {
            follow: true
          });
          d = p.node;
        } else d = s;
        y.doTruncate(null, d, l);
      },
      ftruncate(s, l) {
        var d = y.getStreamChecked(s);
        if (l < 0 || !(d.flags & 2097155)) throw new y.ErrnoError(28);
        y.doTruncate(d, d.node, l);
      },
      utime(s, l, d) {
        var p = y.lookupPath(s, {
          follow: true
        }), w = p.node, E = y.checkOpExists(w.node_ops.setattr, 63);
        E(w, {
          atime: l,
          mtime: d
        });
      },
      open(s, l, d = 438) {
        if (s === "") throw new y.ErrnoError(44);
        l = Gt(l), l & 64 ? d = d & 4095 | 32768 : d = 0;
        var p, w;
        if (typeof s == "object") p = s;
        else {
          w = s.endsWith("/");
          var E = y.lookupPath(s, {
            follow: !(l & 131072),
            noent_okay: true
          });
          p = E.node, s = E.path;
        }
        var C = false;
        if (l & 64) if (p) {
          if (l & 128) throw new y.ErrnoError(20);
        } else {
          if (w) throw new y.ErrnoError(31);
          p = y.mknod(s, d | 511, 0), C = true;
        }
        if (!p) throw new y.ErrnoError(44);
        if (y.isChrdev(p.mode) && (l &= -513), l & 65536 && !y.isDir(p.mode)) throw new y.ErrnoError(54);
        if (!C) {
          var F = y.mayOpen(p, l);
          if (F) throw new y.ErrnoError(F);
        }
        l & 512 && !C && y.truncate(p, 0), l &= -131713;
        var W = y.createStream({
          node: p,
          path: y.getPath(p),
          flags: l,
          seekable: true,
          position: 0,
          stream_ops: p.stream_ops,
          ungotten: [],
          error: false
        });
        return W.stream_ops.open && W.stream_ops.open(W), C && y.chmod(p, d & 511), W;
      },
      close(s) {
        if (y.isClosed(s)) throw new y.ErrnoError(8);
        s.getdents && (s.getdents = null);
        try {
          s.stream_ops.close && s.stream_ops.close(s);
        } catch (l) {
          throw l;
        } finally {
          y.closeStream(s.fd);
        }
        s.fd = null;
      },
      isClosed(s) {
        return s.fd === null;
      },
      llseek(s, l, d) {
        if (y.isClosed(s)) throw new y.ErrnoError(8);
        if (!s.seekable || !s.stream_ops.llseek) throw new y.ErrnoError(70);
        if (d != 0 && d != 1 && d != 2) throw new y.ErrnoError(28);
        return s.position = s.stream_ops.llseek(s, l, d), s.ungotten = [], s.position;
      },
      read(s, l, d, p, w) {
        if (T(d >= 0), p < 0 || w < 0) throw new y.ErrnoError(28);
        if (y.isClosed(s)) throw new y.ErrnoError(8);
        if ((s.flags & 2097155) === 1) throw new y.ErrnoError(8);
        if (y.isDir(s.node.mode)) throw new y.ErrnoError(31);
        if (!s.stream_ops.read) throw new y.ErrnoError(28);
        var E = typeof w < "u";
        if (!E) w = s.position;
        else if (!s.seekable) throw new y.ErrnoError(70);
        var C = s.stream_ops.read(s, l, d, p, w);
        return E || (s.position += C), C;
      },
      write(s, l, d, p, w, E) {
        if (T(d >= 0), T(l.subarray, "FS.write expects a TypedArray"), p < 0 || w < 0) throw new y.ErrnoError(28);
        if (y.isClosed(s)) throw new y.ErrnoError(8);
        if (!(s.flags & 2097155)) throw new y.ErrnoError(8);
        if (y.isDir(s.node.mode)) throw new y.ErrnoError(31);
        if (!s.stream_ops.write) throw new y.ErrnoError(28);
        s.seekable && s.flags & 1024 && y.llseek(s, 0, 2);
        var C = typeof w < "u";
        if (!C) w = s.position;
        else if (!s.seekable) throw new y.ErrnoError(70);
        var F = s.stream_ops.write(s, l, d, p, w, E);
        return C || (s.position += F), F;
      },
      mmap(s, l, d, p, w) {
        if (p & 2 && !(w & 2) && (s.flags & 2097155) !== 2) throw new y.ErrnoError(2);
        if ((s.flags & 2097155) === 1) throw new y.ErrnoError(2);
        if (!s.stream_ops.mmap) throw new y.ErrnoError(43);
        if (!l) throw new y.ErrnoError(28);
        return s.stream_ops.mmap(s, l, d, p, w);
      },
      msync(s, l, d, p, w) {
        return T(d >= 0), s.stream_ops.msync ? s.stream_ops.msync(s, l, d, p, w) : 0;
      },
      ioctl(s, l, d) {
        if (!s.stream_ops.ioctl) throw new y.ErrnoError(59);
        return s.stream_ops.ioctl(s, l, d);
      },
      readFile(s, l = {}) {
        l.flags = l.flags || 0, l.encoding = l.encoding || "binary", l.encoding !== "utf8" && l.encoding !== "binary" && ve(`Invalid encoding type "${l.encoding}"`);
        var d = y.open(s, l.flags), p = y.stat(s), w = p.size, E = new Uint8Array(w);
        return y.read(d, E, 0, w, 0), l.encoding === "utf8" && (E = $e(E)), y.close(d), E;
      },
      writeFile(s, l, d = {}) {
        d.flags = d.flags || 577;
        var p = y.open(s, d.flags, d.mode);
        l = bn(l), y.write(p, l, 0, l.byteLength, void 0, d.canOwn), y.close(p);
      },
      cwd: () => y.currentPath,
      chdir(s) {
        var l = y.lookupPath(s, {
          follow: true
        });
        if (l.node === null) throw new y.ErrnoError(44);
        if (!y.isDir(l.node.mode)) throw new y.ErrnoError(54);
        var d = y.nodePermissions(l.node, "x");
        if (d) throw new y.ErrnoError(d);
        y.currentPath = l.path;
      },
      createDefaultDirectories() {
        y.mkdir("/tmp"), y.mkdir("/home"), y.mkdir("/home/web_user");
      },
      createDefaultDevices() {
        y.mkdir("/dev"), y.registerDevice(y.makedev(1, 3), {
          read: () => 0,
          write: (p, w, E, C, F) => C,
          llseek: () => 0
        }), y.mkdev("/dev/null", y.makedev(1, 3)), Sn.register(y.makedev(5, 0), Sn.default_tty_ops), Sn.register(y.makedev(6, 0), Sn.default_tty1_ops), y.mkdev("/dev/tty", y.makedev(5, 0)), y.mkdev("/dev/tty1", y.makedev(6, 0));
        var s = new Uint8Array(1024), l = 0, d = () => (l === 0 && (an(s), l = s.byteLength), s[--l]);
        y.createDevice("/dev", "random", d), y.createDevice("/dev", "urandom", d), y.mkdir("/dev/shm"), y.mkdir("/dev/shm/tmp");
      },
      createSpecialDirectories() {
        y.mkdir("/proc");
        var s = y.mkdir("/proc/self");
        y.mkdir("/proc/self/fd"), y.mount({
          mount() {
            var l = y.createNode(s, "fd", 16895, 73);
            return l.stream_ops = {
              llseek: Oe.stream_ops.llseek
            }, l.node_ops = {
              lookup(d, p) {
                var w = +p, E = y.getStreamChecked(w), C = {
                  parent: null,
                  mount: {
                    mountpoint: "fake"
                  },
                  node_ops: {
                    readlink: () => E.path
                  },
                  id: w + 1
                };
                return C.parent = C, C;
              },
              readdir() {
                return Array.from(y.streams.entries()).filter(([d, p]) => p).map(([d, p]) => d.toString());
              }
            }, l;
          }
        }, {}, "/proc/self/fd");
      },
      createStandardStreams(s, l, d) {
        s ? y.createDevice("/dev", "stdin", s) : y.symlink("/dev/tty", "/dev/stdin"), l ? y.createDevice("/dev", "stdout", null, l) : y.symlink("/dev/tty", "/dev/stdout"), d ? y.createDevice("/dev", "stderr", null, d) : y.symlink("/dev/tty1", "/dev/stderr");
        var p = y.open("/dev/stdin", 0), w = y.open("/dev/stdout", 1), E = y.open("/dev/stderr", 1);
        T(p.fd === 0, `invalid handle for stdin (${p.fd})`), T(w.fd === 1, `invalid handle for stdout (${w.fd})`), T(E.fd === 2, `invalid handle for stderr (${E.fd})`);
      },
      staticInit() {
        y.nameTable = new Array(4096), y.mount(Oe, {}, "/"), y.createDefaultDirectories(), y.createDefaultDevices(), y.createSpecialDirectories(), y.filesystems = {
          MEMFS: Oe
        };
      },
      init(s, l, d) {
        T(!y.initialized, "FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)"), y.initialized = true, s ?? (s = n.stdin), l ?? (l = n.stdout), d ?? (d = n.stderr), y.createStandardStreams(s, l, d);
      },
      quit() {
        y.initialized = false, oa(0);
        for (var s of y.streams) s && y.close(s);
      },
      findObject(s, l) {
        var d = y.analyzePath(s, l);
        return d.exists ? d.object : null;
      },
      analyzePath(s, l) {
        try {
          var d = y.lookupPath(s, {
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
          var d = y.lookupPath(s, {
            parent: true
          });
          p.parentExists = true, p.parentPath = d.path, p.parentObject = d.node, p.name = at.basename(s), d = y.lookupPath(s, {
            follow: !l
          }), p.exists = true, p.path = d.path, p.object = d.node, p.name = d.node.name, p.isRoot = d.path === "/";
        } catch (w) {
          p.error = w.errno;
        }
        return p;
      },
      createPath(s, l, d, p) {
        s = typeof s == "string" ? s : y.getPath(s);
        for (var w = l.split("/").reverse(); w.length; ) {
          var E = w.pop();
          if (E) {
            var C = at.join2(s, E);
            try {
              y.mkdir(C);
            } catch (F) {
              if (F.errno != 20) throw F;
            }
            s = C;
          }
        }
        return C;
      },
      createFile(s, l, d, p, w) {
        var E = at.join2(typeof s == "string" ? s : y.getPath(s), l), C = ln(p, w);
        return y.create(E, C);
      },
      createDataFile(s, l, d, p, w, E) {
        var C = l;
        s && (s = typeof s == "string" ? s : y.getPath(s), C = l ? at.join2(s, l) : s);
        var F = ln(p, w), W = y.create(C, F);
        if (d) {
          d = bn(d), y.chmod(W, F | 146);
          var de = y.open(W, 577);
          y.write(de, d, 0, d.length, 0, E), y.close(de), y.chmod(W, F);
        }
      },
      createDevice(s, l, d, p) {
        var _a3;
        var w = at.join2(typeof s == "string" ? s : y.getPath(s), l), E = ln(!!d, !!p);
        (_a3 = y.createDevice).major ?? (_a3.major = 64);
        var C = y.makedev(y.createDevice.major++, 0);
        return y.registerDevice(C, {
          open(F) {
            F.seekable = false;
          },
          close(F) {
            var _a4;
            ((_a4 = p == null ? void 0 : p.buffer) == null ? void 0 : _a4.length) && p(10);
          },
          read(F, W, de, Ee, Ue) {
            for (var De = 0, Ae = 0; Ae < Ee; Ae++) {
              var Je;
              try {
                Je = d();
              } catch {
                throw new y.ErrnoError(29);
              }
              if (Je === void 0 && De === 0) throw new y.ErrnoError(6);
              if (Je == null) break;
              De++, W[de + Ae] = Je;
            }
            return De && (F.node.atime = Date.now()), De;
          },
          write(F, W, de, Ee, Ue) {
            for (var De = 0; De < Ee; De++) try {
              p(W[de + De]);
            } catch {
              throw new y.ErrnoError(29);
            }
            return Ee && (F.node.mtime = F.node.ctime = Date.now()), De;
          }
        }), y.mkdev(w, E, C);
      },
      forceLoadFile(s) {
        if (s.isDevice || s.isFolder || s.link || s.contents) return true;
        if (globalThis.XMLHttpRequest) ve("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");
        else try {
          s.contents = x(s.url);
        } catch {
          throw new y.ErrnoError(29);
        }
      },
      createLazyFile(s, l, d, p, w) {
        class E {
          constructor() {
            __publicField(this, "lengthKnown", false);
            __publicField(this, "chunks", []);
          }
          get(De) {
            if (!(De > this.length - 1 || De < 0)) {
              var Ae = De % this.chunkSize, Je = De / this.chunkSize | 0;
              return this.getter(Je)[Ae];
            }
          }
          setDataGetter(De) {
            this.getter = De;
          }
          cacheLength() {
            var De = new XMLHttpRequest();
            De.open("HEAD", d, false), De.send(null), De.status >= 200 && De.status < 300 || De.status === 304 || ve("Couldn't load " + d + ". Status: " + De.status);
            var Ae = Number(De.getResponseHeader("Content-length")), Je, pt = (Je = De.getResponseHeader("Accept-Ranges")) && Je === "bytes", Pt = (Je = De.getResponseHeader("Content-Encoding")) && Je === "gzip", Tt = 1024 * 1024;
            pt || (Tt = Ae);
            var Nt = (kn, On) => {
              kn > On && ve("invalid range (" + kn + ", " + On + ") or no bytes requested!"), On > Ae - 1 && ve("only " + Ae + " bytes available! programmer error!");
              var Zt = new XMLHttpRequest();
              return Zt.open("GET", d, false), Ae !== Tt && Zt.setRequestHeader("Range", "bytes=" + kn + "-" + On), Zt.responseType = "arraybuffer", Zt.overrideMimeType && Zt.overrideMimeType("text/plain; charset=x-user-defined"), Zt.send(null), Zt.status >= 200 && Zt.status < 300 || Zt.status === 304 || ve("Couldn't load " + d + ". Status: " + Zt.status), Zt.response !== void 0 ? new Uint8Array(Zt.response || []) : yn(Zt.responseText || "");
            }, Kt = this;
            Kt.setDataGetter((kn) => {
              var On = kn * Tt, Zt = (kn + 1) * Tt - 1;
              return Zt = Math.min(Zt, Ae - 1), typeof Kt.chunks[kn] > "u" && (Kt.chunks[kn] = Nt(On, Zt)), typeof Kt.chunks[kn] > "u" && ve("doXHR failed!"), Kt.chunks[kn];
            }), (Pt || !Ae) && (Tt = Ae = 1, Ae = this.getter(0).length, Tt = Ae, A("LazyFiles on gzip forces download of the whole file when length is accessed")), this._length = Ae, this._chunkSize = Tt, this.lengthKnown = true;
          }
          get length() {
            return this.lengthKnown || this.cacheLength(), this._length;
          }
          get chunkSize() {
            return this.lengthKnown || this.cacheLength(), this._chunkSize;
          }
        }
        if (globalThis.XMLHttpRequest) {
          i || ve("Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc");
          var C = new E(), F = {
            isDevice: false,
            contents: C
          };
        } else var F = {
          isDevice: false,
          url: d
        };
        var W = y.createFile(s, l, F, p, w);
        F.contents ? W.contents = F.contents : F.url && (W.contents = null, W.url = F.url), Object.defineProperties(W, {
          usedBytes: {
            get: function() {
              return this.contents.length;
            }
          }
        });
        var de = {};
        for (const [Ue, De] of Object.entries(W.stream_ops)) de[Ue] = (...Ae) => (y.forceLoadFile(W), De(...Ae));
        function Ee(Ue, De, Ae, Je, pt) {
          var Pt = Ue.node.contents;
          if (pt >= Pt.length) return 0;
          var Tt = Math.min(Pt.length - pt, Je);
          if (T(Tt >= 0), Pt.slice) for (var Nt = 0; Nt < Tt; Nt++) De[Ae + Nt] = Pt[pt + Nt];
          else for (var Nt = 0; Nt < Tt; Nt++) De[Ae + Nt] = Pt.get(pt + Nt);
          return Tt;
        }
        return de.read = (Ue, De, Ae, Je, pt) => (y.forceLoadFile(W), Ee(Ue, De, Ae, Je, pt)), de.mmap = (Ue, De, Ae, Je, pt) => {
          y.forceLoadFile(W);
          var Pt = it();
          if (!Pt) throw new y.ErrnoError(48);
          return Ee(Ue, Re, Pt, De, Ae), {
            ptr: Pt,
            allocated: true
          };
        }, W.stream_ops = de, W;
      }
    }, kt = {
      calculateAt(s, l, d) {
        if (at.isAbs(l)) return l;
        var p;
        if (s === -100) p = y.cwd();
        else {
          var w = kt.getStreamFromFD(s);
          p = w.path;
        }
        if (l.length == 0) {
          if (!d) throw new y.ErrnoError(44);
          return p;
        }
        return p + "/" + l;
      },
      writeStat(s, l) {
        V[s >> 2] = l.dev, V[s + 4 >> 2] = l.mode, V[s + 8 >> 2] = l.nlink, V[s + 12 >> 2] = l.uid, V[s + 16 >> 2] = l.gid, V[s + 20 >> 2] = l.rdev, Le[s + 24 >> 3] = BigInt(l.size), ne[s + 32 >> 2] = 4096, ne[s + 36 >> 2] = l.blocks;
        var d = l.atime.getTime(), p = l.mtime.getTime(), w = l.ctime.getTime();
        return Le[s + 40 >> 3] = BigInt(Math.floor(d / 1e3)), V[s + 48 >> 2] = d % 1e3 * 1e3 * 1e3, Le[s + 56 >> 3] = BigInt(Math.floor(p / 1e3)), V[s + 64 >> 2] = p % 1e3 * 1e3 * 1e3, Le[s + 72 >> 3] = BigInt(Math.floor(w / 1e3)), V[s + 80 >> 2] = w % 1e3 * 1e3 * 1e3, Le[s + 88 >> 3] = BigInt(l.ino), 0;
      },
      writeStatFs(s, l) {
        V[s + 4 >> 2] = l.bsize, V[s + 60 >> 2] = l.bsize, Le[s + 8 >> 3] = BigInt(l.blocks), Le[s + 16 >> 3] = BigInt(l.bfree), Le[s + 24 >> 3] = BigInt(l.bavail), Le[s + 32 >> 3] = BigInt(l.files), Le[s + 40 >> 3] = BigInt(l.ffree), V[s + 48 >> 2] = l.fsid, V[s + 64 >> 2] = l.flags, V[s + 56 >> 2] = l.namelen;
      },
      doMsync(s, l, d, p, w) {
        if (!y.isFile(l.node.mode)) throw new y.ErrnoError(43);
        if (p & 2) return 0;
        var E = Ne.slice(s, s + d);
        y.msync(l, E, w, d, p);
      },
      getStreamFromFD(s) {
        var l = y.getStreamChecked(s);
        return l;
      },
      varargs: void 0,
      getStr(s) {
        var l = ze(s);
        return l;
      }
    };
    function pn(s, l, d) {
      kt.varargs = d;
      try {
        var p = kt.getStreamFromFD(s);
        switch (l) {
          case 0: {
            var w = Lt();
            if (w < 0) return -28;
            for (; y.streams[w]; ) w++;
            var E;
            return E = y.dupStream(p, w), E.fd;
          }
          case 1:
          case 2:
            return 0;
          case 3:
            return p.flags;
          case 4: {
            var w = Lt();
            return p.flags |= w, 0;
          }
          case 12: {
            var w = jt(), C = 0;
            return te[w + C >> 1] = 2, 0;
          }
          case 13:
          case 14:
            return 0;
        }
        return -28;
      } catch (F) {
        if (typeof y > "u" || F.name !== "ErrnoError") throw F;
        return -F.errno;
      }
    }
    function Wn(s, l, d) {
      kt.varargs = d;
      try {
        var p = kt.getStreamFromFD(s);
        switch (l) {
          case 21509:
            return p.tty ? 0 : -59;
          case 21505: {
            if (!p.tty) return -59;
            if (p.tty.ops.ioctl_tcgets) {
              var w = p.tty.ops.ioctl_tcgets(p), E = jt();
              ne[E >> 2] = w.c_iflag || 0, ne[E + 4 >> 2] = w.c_oflag || 0, ne[E + 8 >> 2] = w.c_cflag || 0, ne[E + 12 >> 2] = w.c_lflag || 0;
              for (var C = 0; C < 32; C++) Re[E + C + 17] = w.c_cc[C] || 0;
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
              for (var E = jt(), F = ne[E >> 2], W = ne[E + 4 >> 2], de = ne[E + 8 >> 2], Ee = ne[E + 12 >> 2], Ue = [], C = 0; C < 32; C++) Ue.push(Re[E + C + 17]);
              return p.tty.ops.ioctl_tcsets(p.tty, l, {
                c_iflag: F,
                c_oflag: W,
                c_cflag: de,
                c_lflag: Ee,
                c_cc: Ue
              });
            }
            return 0;
          }
          case 21519: {
            if (!p.tty) return -59;
            var E = jt();
            return ne[E >> 2] = 0, 0;
          }
          case 21520:
            return p.tty ? -28 : -59;
          case 21537:
          case 21531: {
            var E = jt();
            return y.ioctl(p, l, E);
          }
          case 21523: {
            if (!p.tty) return -59;
            if (p.tty.ops.ioctl_tiocgwinsz) {
              var De = p.tty.ops.ioctl_tiocgwinsz(p.tty), E = jt();
              te[E >> 1] = De[0], te[E + 2 >> 1] = De[1];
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
      } catch (Ae) {
        if (typeof y > "u" || Ae.name !== "ErrnoError") throw Ae;
        return -Ae.errno;
      }
    }
    function er(s, l, d, p) {
      kt.varargs = p;
      try {
        l = kt.getStr(l), l = kt.calculateAt(s, l);
        var w = p ? Lt() : 0;
        return y.open(l, d, w).fd;
      } catch (E) {
        if (typeof y > "u" || E.name !== "ErrnoError") throw E;
        return -E.errno;
      }
    }
    var Bt = () => ve("native code called abort()"), Qt = (s) => {
      for (var l = ""; ; ) {
        var d = Ne[s++];
        if (!d) return l;
        l += String.fromCharCode(d);
      }
    }, D = {}, me = {}, Xe = {}, lt = class extends Error {
      constructor(l) {
        super(l), this.name = "BindingError";
      }
    }, He = (s) => {
      throw new lt(s);
    };
    function Xt(s, l, d = {}) {
      var p = l.name;
      if (s || He(`type "${p}" must have a positive integer typeid pointer`), me.hasOwnProperty(s)) {
        if (d.ignoreDuplicateRegistrations) return;
        He(`Cannot register type '${p}' twice`);
      }
      if (me[s] = l, delete Xe[s], D.hasOwnProperty(s)) {
        var w = D[s];
        delete D[s], w.forEach((E) => E());
      }
    }
    function Ot(s, l, d = {}) {
      return Xt(s, l, d);
    }
    var Ft = (s, l, d) => {
      switch (l) {
        case 1:
          return d ? (p) => Re[p] : (p) => Ne[p];
        case 2:
          return d ? (p) => te[p >> 1] : (p) => ue[p >> 1];
        case 4:
          return d ? (p) => ne[p >> 2] : (p) => V[p >> 2];
        case 8:
          return d ? (p) => Le[p >> 3] : (p) => Ye[p >> 3];
        default:
          throw new TypeError(`invalid integer width (${l}): ${s}`);
      }
    }, $t = (s) => {
      if (s === null) return "null";
      var l = typeof s;
      return l === "object" || l === "array" || l === "function" ? s.toString() : "" + s;
    }, Dt = (s, l, d, p) => {
      if (l < d || l > p) throw new TypeError(`Passing a number "${$t(l)}" from JS side to C/C++ side to an argument of type "${s}", which is outside the valid range [${d}, ${p}]!`);
    }, wn = (s, l, d, p, w) => {
      l = Qt(l);
      const E = p === 0n;
      let C = (F) => F;
      if (E) {
        const F = d * 8;
        C = (W) => BigInt.asUintN(F, W), w = C(w);
      }
      Ot(s, {
        name: l,
        fromWireType: C,
        toWireType: (F, W) => {
          if (typeof W == "number") W = BigInt(W);
          else if (typeof W != "bigint") throw new TypeError(`Cannot convert "${$t(W)}" to ${l}`);
          return Dt(l, W, p, w), W;
        },
        readValueFromPointer: Ft(l, d, !E),
        destructorFunction: null
      });
    }, tr = (s, l, d, p) => {
      l = Qt(l), Ot(s, {
        name: l,
        fromWireType: function(w) {
          return !!w;
        },
        toWireType: function(w, E) {
          return E ? d : p;
        },
        readValueFromPointer: function(w) {
          return this.fromWireType(Ne[w]);
        },
        destructorFunction: null
      });
    }, di = (s) => ({
      count: s.count,
      deleteScheduled: s.deleteScheduled,
      preservePointerOnDelete: s.preservePointerOnDelete,
      ptr: s.ptr,
      ptrType: s.ptrType,
      smartPtr: s.smartPtr,
      smartPtrType: s.smartPtrType
    }), Ge = (s) => {
      function l(d) {
        return d.$$.ptrType.registeredClass.name;
      }
      He(l(s) + " instance already deleted");
    }, qe = false, ht = (s) => {
    }, Cn = (s) => {
      s.smartPtr ? s.smartPtrType.rawDestructor(s.smartPtr) : s.ptrType.registeredClass.rawDestructor(s.ptr);
    }, _n = (s) => {
      s.count.value -= 1;
      var l = s.count.value === 0;
      l && Cn(s);
    }, Vr = (s, l, d) => {
      if (l === d) return s;
      if (d.baseClass === void 0) return null;
      var p = Vr(s, l, d.baseClass);
      return p === null ? null : d.downcast(p);
    }, Vn = {}, fr = {}, Yi = (s, l) => {
      for (l === void 0 && He("ptr should not be undefined"); s.baseClass; ) l = s.upcast(l), s = s.baseClass;
      return l;
    }, Mr = (s, l) => (l = Yi(s, l), fr[l]), Os = class extends Error {
      constructor(l) {
        super(l), this.name = "InternalError";
      }
    }, Yr = (s) => {
      throw new Os(s);
    }, fi = (s, l) => {
      (!l.ptrType || !l.ptr) && Yr("makeClassHandle requires ptr and ptrType");
      var d = !!l.smartPtrType, p = !!l.smartPtr;
      return d !== p && Yr("Both smartPtrType and smartPtr must be specified"), l.count = {
        value: 1
      }, nr(Object.create(s, {
        $$: {
          value: l,
          writable: true
        }
      }));
    };
    function Fs(s) {
      var l = this.getPointee(s);
      if (!l) return this.destructor(s), null;
      var d = Mr(this.registeredClass, l);
      if (d !== void 0) {
        if (d.$$.count.value === 0) return d.$$.ptr = l, d.$$.smartPtr = s, d.clone();
        var p = d.clone();
        return this.destructor(s), p;
      }
      function w() {
        return this.isSmartPointer ? fi(this.registeredClass.instancePrototype, {
          ptrType: this.pointeeType,
          ptr: l,
          smartPtrType: this,
          smartPtr: s
        }) : fi(this.registeredClass.instancePrototype, {
          ptrType: this,
          ptr: s
        });
      }
      var E = this.registeredClass.getActualType(l), C = Vn[E];
      if (!C) return w.call(this);
      var F;
      this.isConst ? F = C.constPointerType : F = C.pointerType;
      var W = Vr(l, this.registeredClass, F.registeredClass);
      return W === null ? w.call(this) : this.isSmartPointer ? fi(F.registeredClass.instancePrototype, {
        ptrType: F,
        ptr: W,
        smartPtrType: this,
        smartPtr: s
      }) : fi(F.registeredClass.instancePrototype, {
        ptrType: F,
        ptr: W
      });
    }
    var nr = (s) => globalThis.FinalizationRegistry ? (qe = new FinalizationRegistry((l) => {
      console.warn(l.leakWarning), _n(l.$$);
    }), nr = (l) => {
      var d = l.$$, p = !!d.smartPtr;
      if (p) {
        var w = {
          $$: d
        }, E = d.ptrType.registeredClass, C = new Error(`Embind found a leaked C++ instance ${E.name} <${je(d.ptr)}>.
We'll free it automatically in this case, but this functionality is not reliable across various environments.
Make sure to invoke .delete() manually once you're done with the instance instead.
Originally allocated`);
        "captureStackTrace" in Error && Error.captureStackTrace(C, Fs), w.leakWarning = C.stack.replace(/^Error: /, ""), qe.register(l, w, l);
      }
      return l;
    }, ht = (l) => qe.unregister(l), nr(s)) : (nr = (l) => l, s), Qo = () => {
      let s = hi.prototype;
      Object.assign(s, {
        isAliasOf(d) {
          if (!(this instanceof hi) || !(d instanceof hi)) return false;
          var p = this.$$.ptrType.registeredClass, w = this.$$.ptr;
          d.$$ = d.$$;
          for (var E = d.$$.ptrType.registeredClass, C = d.$$.ptr; p.baseClass; ) w = p.upcast(w), p = p.baseClass;
          for (; E.baseClass; ) C = E.upcast(C), E = E.baseClass;
          return p === E && w === C;
        },
        clone() {
          if (this.$$.ptr || Ge(this), this.$$.preservePointerOnDelete) return this.$$.count.value += 1, this;
          var d = nr(Object.create(Object.getPrototypeOf(this), {
            $$: {
              value: di(this.$$)
            }
          }));
          return d.$$.count.value += 1, d.$$.deleteScheduled = false, d;
        },
        delete() {
          this.$$.ptr || Ge(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && He("Object already scheduled for deletion"), ht(this), _n(this.$$), this.$$.preservePointerOnDelete || (this.$$.smartPtr = void 0, this.$$.ptr = void 0);
        },
        isDeleted() {
          return !this.$$.ptr;
        },
        deleteLater() {
          return this.$$.ptr || Ge(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && He("Object already scheduled for deletion"), this.$$.deleteScheduled = true, this;
        }
      });
      const l = Symbol.dispose;
      l && (s[l] = s.delete);
    };
    function hi() {
    }
    var Ds = (s, l) => Object.defineProperty(l, "name", {
      value: s
    }), kc = (s, l, d) => {
      if (s[l].overloadTable === void 0) {
        var p = s[l];
        s[l] = function(...w) {
          return s[l].overloadTable.hasOwnProperty(w.length) || He(`Function '${d}' called with an invalid number of arguments (${w.length}) - expects one of (${s[l].overloadTable})!`), s[l].overloadTable[w.length].apply(this, w);
        }, s[l].overloadTable = [], s[l].overloadTable[p.argCount] = p;
      }
    }, ji = (s, l, d) => {
      n.hasOwnProperty(s) ? ((d === void 0 || n[s].overloadTable !== void 0 && n[s].overloadTable[d] !== void 0) && He(`Cannot register public name '${s}' twice`), kc(n, s, s), n[s].overloadTable.hasOwnProperty(d) && He(`Cannot register multiple overloads of a function with the same number of arguments (${d})!`), n[s].overloadTable[d] = l) : (n[s] = l, n[s].argCount = d);
    }, lh = 48, ch = 57, uh = (s) => {
      T(typeof s == "string"), s = s.replace(/[^a-zA-Z0-9_]/g, "$");
      var l = s.charCodeAt(0);
      return l >= lh && l <= ch ? `_${s}` : s;
    };
    function dh(s, l, d, p, w, E, C, F) {
      this.name = s, this.constructor = l, this.instancePrototype = d, this.rawDestructor = p, this.baseClass = w, this.getActualType = E, this.upcast = C, this.downcast = F, this.pureVirtualFunctions = [];
    }
    var Ns = (s, l, d) => {
      for (; l !== d; ) l.upcast || He(`Expected null or instance of ${d.name}, got an instance of ${l.name}`), s = l.upcast(s), l = l.baseClass;
      return s;
    };
    function fh(s, l) {
      if (l === null) return this.isReference && He(`null is not a valid ${this.name}`), 0;
      l.$$ || He(`Cannot pass "${$t(l)}" as a ${this.name}`), l.$$.ptr || He(`Cannot pass deleted object as a pointer of type ${this.name}`);
      var d = l.$$.ptrType.registeredClass, p = Ns(l.$$.ptr, d, this.registeredClass);
      return p;
    }
    function hh(s, l) {
      var d;
      if (l === null) return this.isReference && He(`null is not a valid ${this.name}`), this.isSmartPointer ? (d = this.rawConstructor(), s !== null && s.push(this.rawDestructor, d), d) : 0;
      (!l || !l.$$) && He(`Cannot pass "${$t(l)}" as a ${this.name}`), l.$$.ptr || He(`Cannot pass deleted object as a pointer of type ${this.name}`), !this.isConst && l.$$.ptrType.isConst && He(`Cannot convert argument of type ${l.$$.smartPtrType ? l.$$.smartPtrType.name : l.$$.ptrType.name} to parameter type ${this.name}`);
      var p = l.$$.ptrType.registeredClass;
      if (d = Ns(l.$$.ptr, p, this.registeredClass), this.isSmartPointer) switch (l.$$.smartPtr === void 0 && He("Passing raw pointer to smart pointer is illegal"), this.sharingPolicy) {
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
            d = this.rawShare(d, Yn.toHandle(() => w.delete())), s !== null && s.push(this.rawDestructor, d);
          }
          break;
        default:
          He("Unsupported sharing policy");
      }
      return d;
    }
    function ph(s, l) {
      if (l === null) return this.isReference && He(`null is not a valid ${this.name}`), 0;
      l.$$ || He(`Cannot pass "${$t(l)}" as a ${this.name}`), l.$$.ptr || He(`Cannot pass deleted object as a pointer of type ${this.name}`), l.$$.ptrType.isConst && He(`Cannot convert argument of type ${l.$$.ptrType.name} to parameter type ${this.name}`);
      var d = l.$$.ptrType.registeredClass, p = Ns(l.$$.ptr, d, this.registeredClass);
      return p;
    }
    function Us(s) {
      return this.fromWireType(V[s >> 2]);
    }
    var mh = () => {
      Object.assign(Bs.prototype, {
        getPointee(s) {
          return this.rawGetPointee && (s = this.rawGetPointee(s)), s;
        },
        destructor(s) {
          var _a3;
          (_a3 = this.rawDestructor) == null ? void 0 : _a3.call(this, s);
        },
        readValueFromPointer: Us,
        fromWireType: Fs
      });
    };
    function Bs(s, l, d, p, w, E, C, F, W, de, Ee) {
      this.name = s, this.registeredClass = l, this.isReference = d, this.isConst = p, this.isSmartPointer = w, this.pointeeType = E, this.sharingPolicy = C, this.rawGetPointee = F, this.rawConstructor = W, this.rawShare = de, this.rawDestructor = Ee, !w && l.baseClass === void 0 ? p ? (this.toWireType = fh, this.destructorFunction = null) : (this.toWireType = ph, this.destructorFunction = null) : this.toWireType = hh;
    }
    var Sc = (s, l, d) => {
      n.hasOwnProperty(s) || Yr("Replacing nonexistent public symbol"), n[s].overloadTable !== void 0 && d !== void 0 ? n[s].overloadTable[d] = l : (n[s] = l, n[s].argCount = d);
    }, _c = [], gh = (s) => {
      var l = _c[s];
      return l || (_c[s] = l = la.get(s)), T(la.get(s) == l, "JavaScript-side Wasm function table mirror is out of date!"), l;
    }, yr = (s, l, d = false) => {
      T(!d, "Async bindings are only supported with JSPI."), s = Qt(s);
      function p() {
        var E = gh(l);
        return E;
      }
      var w = p();
      return typeof w != "function" && He(`unknown function pointer with signature ${s}: ${l}`), w;
    };
    class vh extends Error {
    }
    var xc = (s) => {
      var l = Oc(s), d = Qt(l);
      return Cr(l), d;
    }, pi = (s, l) => {
      var d = [], p = {};
      function w(E) {
        if (!p[E] && !me[E]) {
          if (Xe[E]) {
            Xe[E].forEach(w);
            return;
          }
          d.push(E), p[E] = true;
        }
      }
      throw l.forEach(w), new vh(`${s}: ` + d.map(xc).join([
        ", "
      ]));
    }, br = (s, l, d) => {
      s.forEach((F) => Xe[F] = l);
      function p(F) {
        var W = d(F);
        W.length !== s.length && Yr("Mismatched type converter count");
        for (var de = 0; de < s.length; ++de) Ot(s[de], W[de]);
      }
      var w = new Array(l.length), E = [], C = 0;
      for (let [F, W] of l.entries()) me.hasOwnProperty(W) ? w[F] = me[W] : (E.push(W), D.hasOwnProperty(W) || (D[W] = []), D[W].push(() => {
        w[F] = me[W], ++C, C === E.length && p(w);
      }));
      E.length === 0 && p(w);
    }, yh = (s, l, d, p, w, E, C, F, W, de, Ee, Ue, De) => {
      Ee = Qt(Ee), E = yr(w, E), F && (F = yr(C, F)), de && (de = yr(W, de)), De = yr(Ue, De);
      var Ae = uh(Ee);
      ji(Ae, function() {
        pi(`Cannot construct ${Ee} due to unbound types`, [
          p
        ]);
      }), br([
        s,
        l,
        d
      ], p ? [
        p
      ] : [], (Je) => {
        var _a3;
        Je = Je[0];
        var pt, Pt;
        p ? (pt = Je.registeredClass, Pt = pt.instancePrototype) : Pt = hi.prototype;
        var Tt = Ds(Ee, function(...gi) {
          if (Object.getPrototypeOf(this) !== Nt) throw new lt(`Use 'new' to construct ${Ee}`);
          if (Kt.constructor_body === void 0) throw new lt(`${Ee} has no accessible constructor`);
          var Gi = Kt.constructor_body[gi.length];
          if (Gi === void 0) throw new lt(`Tried to invoke ctor of ${Ee} with invalid number of parameters (${gi.length}) - expected (${Object.keys(Kt.constructor_body).toString()}) parameters instead!`);
          return Gi.apply(this, gi);
        }), Nt = Object.create(Pt, {
          constructor: {
            value: Tt
          }
        });
        Tt.prototype = Nt;
        var Kt = new dh(Ee, Tt, Nt, De, pt, E, F, de);
        Kt.baseClass && ((_a3 = Kt.baseClass).__derivedClasses ?? (_a3.__derivedClasses = []), Kt.baseClass.__derivedClasses.push(Kt));
        var kn = new Bs(Ee, Kt, true, false, false), On = new Bs(Ee + "*", Kt, false, false, false), Zt = new Bs(Ee + " const*", Kt, false, true, false);
        return Vn[s] = {
          pointerType: On,
          constPointerType: Zt
        }, Sc(Ae, Tt), [
          kn,
          On,
          Zt
        ];
      });
    }, Zo = (s, l) => {
      for (var d = [], p = 0; p < s; p++) d.push(V[l + p * 4 >> 2]);
      return d;
    }, ea = (s) => {
      for (; s.length; ) {
        var l = s.pop(), d = s.pop();
        d(l);
      }
    };
    function Tc(s) {
      for (var l = 1; l < s.length; ++l) if (s[l] !== null && s[l].destructorFunction === void 0) return true;
      return false;
    }
    function bh(s, l, d, p, w) {
      if (s < l || s > d) {
        var E = l == d ? l : `${l} to ${d}`;
        w(`function ${p} called with ${s} arguments, expected ${E}`);
      }
    }
    function wh(s, l, d, p) {
      var w = Tc(s), E = s.length - 2, C = [], F = [
        "fn"
      ];
      l && F.push("thisWired");
      for (var W = 0; W < E; ++W) C.push(`arg${W}`), F.push(`arg${W}Wired`);
      C = C.join(","), F = F.join(",");
      var de = `return function (${C}) {
`;
      de += `checkArgCount(arguments.length, minArgs, maxArgs, humanName, throwBindingError);
`, w && (de += `var destructors = [];
`);
      var Ee = w ? "destructors" : "null", Ue = [
        "humanName",
        "throwBindingError",
        "invoker",
        "fn",
        "runDestructors",
        "fromRetWire",
        "toClassParamWire"
      ];
      l && (de += `var thisWired = toClassParamWire(${Ee}, this);
`);
      for (var W = 0; W < E; ++W) {
        var De = `toArg${W}Wire`;
        de += `var arg${W}Wired = ${De}(${Ee}, arg${W});
`, Ue.push(De);
      }
      if (de += (d || p ? "var rv = " : "") + `invoker(${F});
`, w) de += `runDestructors(destructors);
`;
      else for (var W = l ? 1 : 2; W < s.length; ++W) {
        var Ae = W === 1 ? "thisWired" : "arg" + (W - 2) + "Wired";
        s[W].destructorFunction !== null && (de += `${Ae}_dtor(${Ae});
`, Ue.push(`${Ae}_dtor`));
      }
      return d && (de += `var ret = fromRetWire(rv);
return ret;
`), de += `}
`, Ue.push("checkArgCount", "minArgs", "maxArgs"), de = `if (arguments.length !== ${Ue.length}){ throw new Error(humanName + "Expected ${Ue.length} closure arguments " + arguments.length + " given."); }
${de}`, new Function(Ue, de);
    }
    function kh(s) {
      for (var l = s.length - 2, d = s.length - 1; d >= 2 && s[d].optional; --d) l--;
      return l;
    }
    function ta(s, l, d, p, w, E) {
      var C = l.length;
      C < 2 && He("argTypes array size mismatch! Must at least get return value and 'this' types!"), T(!E, "Async bindings are only supported with JSPI.");
      for (var F = l[1] !== null && d !== null, W = Tc(l), de = !l[0].isVoid, Ee = C - 2, Ue = kh(l), De = l[0], Ae = l[1], Je = [
        s,
        He,
        p,
        w,
        ea,
        De.fromWireType.bind(De),
        Ae == null ? void 0 : Ae.toWireType.bind(Ae)
      ], pt = 2; pt < C; ++pt) {
        var Pt = l[pt];
        Je.push(Pt.toWireType.bind(Pt));
      }
      if (!W) for (var pt = F ? 1 : 2; pt < l.length; ++pt) l[pt].destructorFunction !== null && Je.push(l[pt].destructorFunction);
      Je.push(bh, Ue, Ee);
      var Nt = wh(l, F, de, E)(...Je);
      return Ds(s, Nt);
    }
    var Sh = (s, l, d, p, w, E) => {
      T(l > 0);
      var C = Zo(l, d);
      w = yr(p, w), br([], [
        s
      ], (F) => {
        F = F[0];
        var W = `constructor ${F.name}`;
        if (F.registeredClass.constructor_body === void 0 && (F.registeredClass.constructor_body = []), F.registeredClass.constructor_body[l - 1] !== void 0) throw new lt(`Cannot register multiple constructors with identical number of parameters (${l - 1}) for class '${F.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);
        return F.registeredClass.constructor_body[l - 1] = () => {
          pi(`Cannot construct ${F.name} due to unbound types`, C);
        }, br([], C, (de) => (de.splice(1, 0, null), F.registeredClass.constructor_body[l - 1] = ta(W, de, null, w, E), [])), [];
      });
    }, Ec = (s) => {
      s = s.trim();
      const l = s.indexOf("(");
      return l === -1 ? s : (T(s.endsWith(")"), "Parentheses for argument names should match."), s.slice(0, l));
    }, _h = (s, l, d, p, w, E, C, F, W, de) => {
      var Ee = Zo(d, p);
      l = Qt(l), l = Ec(l), E = yr(w, E, W), br([], [
        s
      ], (Ue) => {
        Ue = Ue[0];
        var De = `${Ue.name}.${l}`;
        l.startsWith("@@") && (l = Symbol[l.substring(2)]), F && Ue.registeredClass.pureVirtualFunctions.push(l);
        function Ae() {
          pi(`Cannot call ${De} due to unbound types`, Ee);
        }
        var Je = Ue.registeredClass.instancePrototype, pt = Je[l];
        return pt === void 0 || pt.overloadTable === void 0 && pt.className !== Ue.name && pt.argCount === d - 2 ? (Ae.argCount = d - 2, Ae.className = Ue.name, Je[l] = Ae) : (kc(Je, l, De), Je[l].overloadTable[d - 2] = Ae), br([], Ee, (Pt) => {
          var Tt = ta(De, Pt, Ue, E, C, W);
          return Je[l].overloadTable === void 0 ? (Tt.argCount = d - 2, Je[l] = Tt) : Je[l].overloadTable[d - 2] = Tt, [];
        }), [];
      });
    }, Ac = (s, l, d) => (s instanceof Object || He(`${d} with invalid "this": ${s}`), s instanceof l.registeredClass.constructor || He(`${d} incompatible with "this" of type ${s.constructor.name}`), s.$$.ptr || He(`cannot call emscripten binding method ${d} on deleted object`), Ns(s.$$.ptr, s.$$.ptrType.registeredClass, l.registeredClass)), xh = (s, l, d, p, w, E, C, F, W, de) => {
      l = Qt(l), w = yr(p, w), br([], [
        s
      ], (Ee) => {
        Ee = Ee[0];
        var Ue = `${Ee.name}.${l}`, De = {
          get() {
            pi(`Cannot access ${Ue} due to unbound types`, [
              d,
              C
            ]);
          },
          enumerable: true,
          configurable: true
        };
        return W ? De.set = () => pi(`Cannot access ${Ue} due to unbound types`, [
          d,
          C
        ]) : De.set = (Ae) => He(Ue + " is a read-only property"), Object.defineProperty(Ee.registeredClass.instancePrototype, l, De), br([], W ? [
          d,
          C
        ] : [
          d
        ], (Ae) => {
          var Je = Ae[0], pt = {
            get() {
              var Tt = Ac(this, Ee, Ue + " getter");
              return Je.fromWireType(w(E, Tt));
            },
            enumerable: true
          };
          if (W) {
            W = yr(F, W);
            var Pt = Ae[1];
            pt.set = function(Tt) {
              var Nt = Ac(this, Ee, Ue + " setter"), Kt = [];
              W(de, Nt, Pt.toWireType(Kt, Tt)), ea(Kt);
            };
          }
          return Object.defineProperty(Ee.registeredClass.instancePrototype, l, pt), [];
        }), [];
      });
    }, Th = (s, l, d) => {
      s = Qt(s), br([], [
        l
      ], (p) => (p = p[0], n[s] = p.fromWireType(d), []));
    }, Pc = [], rr = [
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
    ], na = (s) => {
      s > 9 && --rr[s + 1] === 0 && (T(rr[s] !== void 0, "Decref for unallocated handle."), rr[s], rr[s] = void 0, Pc.push(s));
    }, Yn = {
      toValue: (s) => (s || He(`Cannot use deleted val. handle = ${s}`), T(s === 2 || rr[s] !== void 0 && s % 2 === 0, `invalid handle: ${s}`), rr[s]),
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
            const l = Pc.pop() || rr.length;
            return rr[l] = s, rr[l + 1] = 1, l;
          }
        }
      }
    }, Eh = {
      name: "emscripten::val",
      fromWireType: (s) => {
        var l = Yn.toValue(s);
        return na(s), l;
      },
      toWireType: (s, l) => Yn.toHandle(l),
      readValueFromPointer: Us,
      destructorFunction: null
    }, Ah = (s) => Ot(s, Eh), ra = (s, l, d) => {
      switch (l) {
        case 1:
          return d ? function(p) {
            return this.fromWireType(Re[p]);
          } : function(p) {
            return this.fromWireType(Ne[p]);
          };
        case 2:
          return d ? function(p) {
            return this.fromWireType(te[p >> 1]);
          } : function(p) {
            return this.fromWireType(ue[p >> 1]);
          };
        case 4:
          return d ? function(p) {
            return this.fromWireType(ne[p >> 2]);
          } : function(p) {
            return this.fromWireType(V[p >> 2]);
          };
        default:
          throw new TypeError(`invalid integer width (${l}): ${s}`);
      }
    };
    function Ph(s) {
      return s === 0 ? "object" : s === 1 ? "number" : "string";
    }
    var Mh = (s, l, d, p, w) => {
      l = Qt(l);
      const E = Ph(w);
      switch (E) {
        case "object": {
          let de = function() {
          };
          de.values = {}, Ot(s, {
            name: l,
            constructor: de,
            valueType: E,
            fromWireType: function(Ee) {
              return this.constructor.values[Ee];
            },
            toWireType: (Ee, Ue) => Ue.value,
            readValueFromPointer: ra(l, d, p),
            destructorFunction: null
          }), ji(l, de);
          break;
        }
        case "number": {
          var C = {};
          Ot(s, {
            name: l,
            keysMap: C,
            valueType: E,
            fromWireType: (de) => de,
            toWireType: (de, Ee) => Ee,
            readValueFromPointer: ra(l, d, p),
            destructorFunction: null
          }), ji(l, C), delete n[l].argCount;
          break;
        }
        case "string": {
          var F = {}, W = {}, C = {};
          Ot(s, {
            name: l,
            valuesMap: F,
            reverseMap: W,
            keysMap: C,
            valueType: E,
            fromWireType: function(Ee) {
              return this.reverseMap[Ee];
            },
            toWireType: function(Ee, Ue) {
              return this.valuesMap[Ue];
            },
            readValueFromPointer: ra(l, d, p),
            destructorFunction: null
          }), ji(l, C), delete n[l].argCount;
          break;
        }
      }
    }, Mc = (s, l) => {
      var d = me[s];
      return d === void 0 && He(`${l} has unknown type ${xc(s)}`), d;
    }, Ch = (s, l, d) => {
      var p = Mc(s, "enum");
      switch (l = Qt(l), p.valueType) {
        case "object": {
          var w = p.constructor, E = Object.create(p.constructor.prototype, {
            value: {
              value: d
            },
            constructor: {
              value: Ds(`${p.name}_${l}`, function() {
              })
            }
          });
          w.values[d] = E, w[l] = E;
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
    }, Rh = (s, l) => {
      switch (l) {
        case 4:
          return function(d) {
            return this.fromWireType(ut[d >> 2]);
          };
        case 8:
          return function(d) {
            return this.fromWireType(Y[d >> 3]);
          };
        default:
          throw new TypeError(`invalid float width (${l}): ${s}`);
      }
    }, Ih = (s, l, d) => {
      l = Qt(l), Ot(s, {
        name: l,
        fromWireType: (p) => p,
        toWireType: (p, w) => {
          if (typeof w != "number" && typeof w != "boolean") throw new TypeError(`Cannot convert ${$t(w)} to ${l}`);
          return w;
        },
        readValueFromPointer: Rh(l, d),
        destructorFunction: null
      });
    }, Lh = (s, l, d, p, w, E, C, F) => {
      var W = Zo(l, d);
      s = Qt(s), s = Ec(s), w = yr(p, w, C), ji(s, function() {
        pi(`Cannot call ${s} due to unbound types`, W);
      }, l - 1), br([], W, (de) => {
        var Ee = [
          de[0],
          null
        ].concat(de.slice(1));
        return Sc(s, ta(s, Ee, null, w, E, C), l - 1), [];
      });
    }, Oh = (s, l, d, p, w) => {
      l = Qt(l);
      const E = p === 0;
      let C = (W) => W;
      if (E) {
        var F = 32 - 8 * d;
        C = (W) => W << F >>> F, w = C(w);
      }
      Ot(s, {
        name: l,
        fromWireType: C,
        toWireType: (W, de) => {
          if (typeof de != "number" && typeof de != "boolean") throw new TypeError(`Cannot convert "${$t(de)}" to ${l}`);
          return Dt(l, de, p, w), de;
        },
        readValueFromPointer: Ft(l, d, p !== 0),
        destructorFunction: null
      });
    }, Fh = (s, l, d) => {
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
      function E(C) {
        var F = V[C >> 2], W = V[C + 4 >> 2];
        return new w(Re.buffer, W, F);
      }
      d = Qt(d), Ot(s, {
        name: d,
        fromWireType: E,
        readValueFromPointer: E
      }, {
        ignoreDuplicateRegistrations: true
      });
    }, Dh = (s, l, d) => (T(typeof d == "number", "stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), vn(s, Ne, l, d)), Nh = (s, l) => {
      l = Qt(l), Ot(s, {
        name: l,
        fromWireType(d) {
          var p = V[d >> 2], w = d + 4, E;
          return E = ze(w, p, true), Cr(d), E;
        },
        toWireType(d, p) {
          p instanceof ArrayBuffer && (p = new Uint8Array(p));
          var w, E = typeof p == "string";
          E || ArrayBuffer.isView(p) && p.BYTES_PER_ELEMENT == 1 || He("Cannot pass non-string to std::string"), E ? w = en(p) : w = p.length;
          var C = sa(4 + w + 1), F = C + 4;
          return V[C >> 2] = w, E ? Dh(p, F, w + 1) : Ne.set(p, F), d !== null && d.push(Cr, C), C;
        },
        readValueFromPointer: Us,
        destructorFunction(d) {
          Cr(d);
        }
      });
    }, Cc = globalThis.TextDecoder ? new TextDecoder("utf-16le") : void 0, Uh = (s, l, d) => {
      T(s % 2 == 0, "Pointer passed to UTF16ToString must be aligned to two bytes!");
      var p = s >> 1, w = Pe(ue, p, l / 2, d);
      if (w - p > 16 && Cc) return Cc.decode(ue.subarray(p, w));
      for (var E = "", C = p; C < w; ++C) {
        var F = ue[C];
        E += String.fromCharCode(F);
      }
      return E;
    }, Bh = (s, l, d) => {
      if (T(l % 2 == 0, "Pointer passed to stringToUTF16 must be aligned to two bytes!"), T(typeof d == "number", "stringToUTF16(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), d ?? (d = 2147483647), d < 2) return 0;
      d -= 2;
      for (var p = l, w = d < s.length * 2 ? d / 2 : s.length, E = 0; E < w; ++E) {
        var C = s.charCodeAt(E);
        te[l >> 1] = C, l += 2;
      }
      return te[l >> 1] = 0, l - p;
    }, $h = (s) => s.length * 2, Wh = (s, l, d) => {
      T(s % 4 == 0, "Pointer passed to UTF32ToString must be aligned to four bytes!");
      for (var p = "", w = s >> 2, E = 0; !(E >= l / 4); E++) {
        var C = V[w + E];
        if (!C && !d) break;
        p += String.fromCodePoint(C);
      }
      return p;
    }, zh = (s, l, d) => {
      if (T(l % 4 == 0, "Pointer passed to stringToUTF32 must be aligned to four bytes!"), T(typeof d == "number", "stringToUTF32(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), d ?? (d = 2147483647), d < 4) return 0;
      for (var p = l, w = p + d - 4, E = 0; E < s.length; ++E) {
        var C = s.codePointAt(E);
        if (C > 65535 && E++, ne[l >> 2] = C, l += 4, l + 4 > w) break;
      }
      return ne[l >> 2] = 0, l - p;
    }, Hh = (s) => {
      for (var l = 0, d = 0; d < s.length; ++d) {
        var p = s.codePointAt(d);
        p > 65535 && d++, l += 4;
      }
      return l;
    }, qh = (s, l, d) => {
      d = Qt(d);
      var p, w, E;
      l === 2 ? (p = Uh, w = Bh, E = $h) : (T(l === 4, "only 2-byte and 4-byte strings are currently supported"), p = Wh, w = zh, E = Hh), Ot(s, {
        name: d,
        fromWireType: (C) => {
          var F = V[C >> 2], W = p(C + 4, F * l, true);
          return Cr(C), W;
        },
        toWireType: (C, F) => {
          typeof F != "string" && He(`Cannot pass non-string to C++ string type ${d}`);
          var W = E(F), de = sa(4 + W + l);
          return V[de >> 2] = W / l, w(F, de + 4, W + l), C !== null && C.push(Cr, de), de;
        },
        readValueFromPointer: Us,
        destructorFunction(C) {
          Cr(C);
        }
      });
    }, Vh = (s, l) => {
      l = Qt(l), Ot(s, {
        isVoid: true,
        name: l,
        fromWireType: () => {
        },
        toWireType: (d, p) => {
        }
      });
    }, ia = [], Yh = (s) => {
      var l = ia.length;
      return ia.push(s), l;
    }, jh = (s, l) => {
      for (var d = new Array(s), p = 0; p < s; ++p) d[p] = Mc(V[l + p * 4 >> 2], `parameter ${p}`);
      return d;
    }, Gh = (s, l, d) => {
      var p = [], w = s(p, d);
      return p.length && (V[l >> 2] = Yn.toHandle(p)), w;
    }, Xh = {}, Rc = (s) => {
      var l = Xh[s];
      return l === void 0 ? Qt(s) : l;
    }, Kh = (s, l, d) => {
      var p = 8, [w, ...E] = jh(s, l), C = w.toWireType.bind(w), F = E.map((Ae) => Ae.readValueFromPointer.bind(Ae));
      s--;
      var W = {
        toValue: Yn.toValue
      }, de = F.map((Ae, Je) => {
        var pt = `argFromPtr${Je}`;
        return W[pt] = Ae, `${pt}(args${Je ? "+" + Je * p : ""})`;
      }), Ee;
      switch (d) {
        case 0:
          Ee = "toValue(handle)";
          break;
        case 2:
          Ee = "new (toValue(handle))";
          break;
        case 3:
          Ee = "";
          break;
        case 1:
          W.getStringOrSymbol = Rc, Ee = "toValue(handle)[getStringOrSymbol(methodName)]";
          break;
      }
      Ee += `(${de})`, w.isVoid || (W.toReturnWire = C, W.emval_returnValue = Gh, Ee = `return emval_returnValue(toReturnWire, destructorsRef, ${Ee})`), Ee = `return function (handle, methodName, destructorsRef, args) {
${Ee}
}`;
      var Ue = new Function(Object.keys(W), Ee)(...Object.values(W)), De = `methodCaller<(${E.map((Ae) => Ae.name)}) => ${w.name}>`;
      return Yh(Ds(De, Ue));
    }, Jh = (s) => {
      s > 9 && (rr[s + 1] += 1);
    }, Qh = (s, l, d, p, w) => ia[s](l, d, p, w), Zh = () => Yn.toHandle([]), ep = (s) => Yn.toHandle(Rc(s)), tp = () => Yn.toHandle({}), np = (s) => {
      var l = Yn.toValue(s);
      ea(l), na(s);
    }, rp = (s, l, d) => {
      s = Yn.toValue(s), l = Yn.toValue(l), d = Yn.toValue(d), s[l] = d;
    }, ip = () => Date.now(), sp = () => 2147483648, op = (s, l) => (T(l, "alignment argument is required"), Math.ceil(s / l) * l), ap = (s) => {
      var l = $s.buffer.byteLength, d = (s - l + 65535) / 65536 | 0;
      try {
        return $s.grow(d), se(), 1;
      } catch (p) {
        L(`growMemory: Attempted to grow heap from ${l} bytes to ${s} bytes, but got error: ${p}`);
      }
    }, lp = (s) => {
      var l = Ne.length;
      s >>>= 0, T(s > l);
      var d = sp();
      if (s > d) return L(`Cannot enlarge memory, requested ${s} bytes, but the limit is ${d} bytes!`), false;
      for (var p = 1; p <= 4; p *= 2) {
        var w = l * (1 + 0.2 / p);
        w = Math.min(w, s + 100663296);
        var E = Math.min(d, op(Math.max(s, w), 65536)), C = ap(E);
        if (C) return true;
      }
      return L(`Failed to grow the heap from ${l} bytes to ${E} bytes, not enough memory!`), false;
    }, Ic = 0, Lc = () => We || Ic > 0, cp = (s) => {
      var _a3;
      Lc() || ((_a3 = n.onExit) == null ? void 0 : _a3.call(n, s), N = true), h(s, new U(s));
    }, up = (s, l) => {
      if (Cp(), Lc() && !l) {
        var d = `program exited (with status: ${s}), but keepRuntimeAlive() is set (counter=${Ic}) due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)`;
        pe == null ? void 0 : pe(d), L(d);
      }
      cp(s);
    }, dp = up;
    function fp(s) {
      try {
        var l = kt.getStreamFromFD(s);
        return y.close(l), 0;
      } catch (d) {
        if (typeof y > "u" || d.name !== "ErrnoError") throw d;
        return d.errno;
      }
    }
    var hp = (s, l, d, p) => {
      for (var w = 0, E = 0; E < d; E++) {
        var C = V[l >> 2], F = V[l + 4 >> 2];
        l += 8;
        var W = y.read(s, Re, C, F, p);
        if (W < 0) return -1;
        if (w += W, W < F) break;
      }
      return w;
    };
    function pp(s, l, d, p) {
      try {
        var w = kt.getStreamFromFD(s), E = hp(w, l, d);
        return V[p >> 2] = E, 0;
      } catch (C) {
        if (typeof y > "u" || C.name !== "ErrnoError") throw C;
        return C.errno;
      }
    }
    var mp = 9007199254740992, gp = -9007199254740992, vp = (s) => s < gp || s > mp ? NaN : Number(s);
    function yp(s, l, d, p) {
      l = vp(l);
      try {
        if (isNaN(l)) return 61;
        var w = kt.getStreamFromFD(s);
        return y.llseek(w, l, d), Le[p >> 3] = BigInt(w.position), w.getdents && l === 0 && d === 0 && (w.getdents = null), 0;
      } catch (E) {
        if (typeof y > "u" || E.name !== "ErrnoError") throw E;
        return E.errno;
      }
    }
    var bp = (s, l, d, p) => {
      for (var w = 0, E = 0; E < d; E++) {
        var C = V[l >> 2], F = V[l + 4 >> 2];
        l += 8;
        var W = y.write(s, Re, C, F, p);
        if (W < 0) return -1;
        if (w += W, W < F) break;
      }
      return w;
    };
    function wp(s, l, d, p) {
      try {
        var w = kt.getStreamFromFD(s), E = bp(w, l, d);
        return V[p >> 2] = E, 0;
      } catch (C) {
        if (typeof y > "u" || C.name !== "ErrnoError") throw C;
        return C.errno;
      }
    }
    var kp = (...s) => y.createPath(...s), Sp = (...s) => y.unlink(...s), _p = (...s) => y.createLazyFile(...s), xp = (...s) => y.createDevice(...s);
    y.createPreloadedFile = Mn, y.preloadFile = xt, y.staticInit(), Qo(), mh(), T(rr.length === 5 * 2);
    {
      if (n.noExitRuntime && (We = n.noExitRuntime), n.preloadPlugins && (gt = n.preloadPlugins), n.print && (A = n.print), n.printErr && (L = n.printErr), n.wasmBinary && (_ = n.wasmBinary), Ap(), n.arguments && n.arguments, n.thisProgram && n.thisProgram, T(typeof n.memoryInitializerPrefixURL > "u", "Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead"), T(typeof n.pthreadMainPrefixURL > "u", "Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead"), T(typeof n.cdInitializerPrefixURL > "u", "Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead"), T(typeof n.filePackagePrefixURL > "u", "Module.filePackagePrefixURL option was removed, use Module.locateFile instead"), T(typeof n.read > "u", "Module.read option was removed"), T(typeof n.readAsync > "u", "Module.readAsync option was removed (modify readAsync in JS)"), T(typeof n.readBinary > "u", "Module.readBinary option was removed (modify readBinary in JS)"), T(typeof n.setWindowTitle > "u", "Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)"), T(typeof n.TOTAL_MEMORY > "u", "Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY"), T(typeof n.ENVIRONMENT > "u", "Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)"), T(typeof n.STACK_SIZE > "u", "STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time"), T(typeof n.wasmMemory > "u", "Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally"), T(typeof n.INITIAL_MEMORY > "u", "Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically"), n.preInit) for (typeof n.preInit == "function" && (n.preInit = [
        n.preInit
      ]); n.preInit.length > 0; ) n.preInit.shift()();
      z("preInit");
    }
    n.addRunDependency = yt, n.removeRunDependency = Qe, n.FS_preloadFile = xt, n.FS_unlink = Sp, n.FS_createPath = kp, n.FS_createDevice = xp, n.FS = y, n.FS_createDataFile = Pr, n.FS_createLazyFile = _p;
    var Tp = [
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
    Tp.forEach(G);
    var Ep = [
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
    Ep.forEach(le);
    function Ap() {
      ae("fetchSettings"), ae("logReadFiles"), ae("loadSplitModule"), ae("onMalloc"), ae("onRealloc"), ae("onFree"), ae("onSbrkGrow");
    }
    var Oc = ce("___getTypeName"), sa = ce("_malloc"), Cr = ce("_free"), oa = ce("_fflush"), aa = ce("_emscripten_stack_get_end"), Fc = ce("_strerror"), Dc = ce("_emscripten_stack_init"), $s = ce("wasmMemory"), la = ce("wasmTable");
    function Pp(s) {
      T(typeof s.__getTypeName < "u", "missing Wasm export: __getTypeName"), T(typeof s.malloc < "u", "missing Wasm export: malloc"), T(typeof s.free < "u", "missing Wasm export: free"), T(typeof s.fflush < "u", "missing Wasm export: fflush"), T(typeof s.emscripten_stack_get_end < "u", "missing Wasm export: emscripten_stack_get_end"), T(typeof s.emscripten_stack_get_base < "u", "missing Wasm export: emscripten_stack_get_base"), T(typeof s.strerror < "u", "missing Wasm export: strerror"), T(typeof s.emscripten_stack_init < "u", "missing Wasm export: emscripten_stack_init"), T(typeof s.emscripten_stack_get_free < "u", "missing Wasm export: emscripten_stack_get_free"), T(typeof s._emscripten_stack_restore < "u", "missing Wasm export: _emscripten_stack_restore"), T(typeof s._emscripten_stack_alloc < "u", "missing Wasm export: _emscripten_stack_alloc"), T(typeof s.emscripten_stack_get_current < "u", "missing Wasm export: emscripten_stack_get_current"), T(typeof s.memory < "u", "missing Wasm export: memory"), T(typeof s.__indirect_function_table < "u", "missing Wasm export: __indirect_function_table"), Oc = H("__getTypeName", 1), sa = H("malloc", 1), Cr = H("free", 1), oa = H("fflush", 1), aa = s.emscripten_stack_get_end, s.emscripten_stack_get_base, Fc = H("strerror", 1), Dc = s.emscripten_stack_init, s.emscripten_stack_get_free, s._emscripten_stack_restore, s._emscripten_stack_alloc, s.emscripten_stack_get_current, $s = n.wasmMemory = s.memory, la = s.__indirect_function_table;
    }
    var Nc = {
      __assert_fail: It,
      __cxa_throw: Jt,
      __syscall_fcntl64: pn,
      __syscall_ioctl: Wn,
      __syscall_openat: er,
      _abort_js: Bt,
      _embind_register_bigint: wn,
      _embind_register_bool: tr,
      _embind_register_class: yh,
      _embind_register_class_constructor: Sh,
      _embind_register_class_function: _h,
      _embind_register_class_property: xh,
      _embind_register_constant: Th,
      _embind_register_emval: Ah,
      _embind_register_enum: Mh,
      _embind_register_enum_value: Ch,
      _embind_register_float: Ih,
      _embind_register_function: Lh,
      _embind_register_integer: Oh,
      _embind_register_memory_view: Fh,
      _embind_register_std_string: Nh,
      _embind_register_std_wstring: qh,
      _embind_register_void: Vh,
      _emval_create_invoker: Kh,
      _emval_decref: na,
      _emval_incref: Jh,
      _emval_invoke: Qh,
      _emval_new_array: Zh,
      _emval_new_cstring: ep,
      _emval_new_object: tp,
      _emval_run_destructors: np,
      _emval_set_property: rp,
      emscripten_date_now: ip,
      emscripten_resize_heap: lp,
      exit: dp,
      fd_close: fp,
      fd_read: pp,
      fd_seek: yp,
      fd_write: wp
    }, Uc;
    function Mp() {
      Dc(), O();
    }
    function ca() {
      if (oe > 0) {
        Fe = ca;
        return;
      }
      if (Mp(), be(), oe > 0) {
        Fe = ca;
        return;
      }
      function s() {
        var _a3;
        T(!Uc), Uc = true, n.calledRun = true, !N && (Se(), Te == null ? void 0 : Te(n), (_a3 = n.onRuntimeInitialized) == null ? void 0 : _a3.call(n), z("onRuntimeInitialized"), T(!n._main, 'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]'), Me());
      }
      n.setStatus ? (n.setStatus("Running..."), setTimeout(() => {
        setTimeout(() => n.setStatus(""), 1), s();
      }, 1)) : s(), B();
    }
    function Cp() {
      var _a3;
      var s = A, l = L, d = false;
      A = L = (W) => {
        d = true;
      };
      try {
        oa(0);
        for (var p of [
          "stdout",
          "stderr"
        ]) {
          var w = y.analyzePath("/dev/" + p);
          if (!w) return;
          var E = w.object, C = E.rdev, F = Sn.ttys[C];
          ((_a3 = F == null ? void 0 : F.output) == null ? void 0 : _a3.length) && (d = true);
        }
      } catch {
      }
      A = s, L = l, d && ot("stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.");
    }
    var mi;
    mi = await J(), ca(), Ce ? e = n : e = new Promise((s, l) => {
      Te = s, pe = l;
    });
    for (const s of Object.keys(n)) s in t || Object.defineProperty(t, s, {
      configurable: true,
      get() {
        ve(`Access to module property ('${s}') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.`);
      }
    });
    return e;
  }
  const zn = (t) => t;
  function Ya(t) {
    return true;
  }
  let Hs = null;
  function im() {
    return Hs || (Hs = rm({
      print: (t) => console.log("micropolisengine:", t),
      printErr: (t) => console.error("micropolisengine: ERROR:", t),
      setStatus: (t) => console.log("micropolisengine: status:", t),
      locateFile: (t) => zn(t.startsWith("/") ? t : `/${t}`),
      onRuntimeInitialized: () => console.log("micropolisengine: runtime initialized")
    }), Hs);
  }
  function rd(t) {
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
  function Hc(t, e) {
    const n = rd(t);
    if (!n) return null;
    const r = e.getMapAddress() / 2, i = r + e.getMapSize() / 2, o = n.subarray(r, i), c = e.getMopAddress() / 2, u = c + e.getMopSize() / 2, f = n.subarray(c, u);
    return {
      mapData: o,
      mopData: f
    };
  }
  let wr = null, Fn = null;
  const ga = "__MICROPOLIS_SINGLETON__";
  function Hl() {
    const t = globalThis;
    return t[ga] || (t[ga] = {
      simulator: null,
      engine: null,
      viewCount: 0
    }), t[ga];
  }
  async function sm() {
    const t = Hl();
    return t.engine ? (wr = t.engine, wr) : wr ? (t.engine = wr, wr) : (wr = await im(), t.engine = wr, wr);
  }
  class om {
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
      __publicField(this, "speed", $i(No));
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
      if (this.disposed = false, this.micropolisengine = await sm(), this.micropolisengine === null) {
        console.warn("MicropolisSimulator: error loading engine module.");
        return;
      }
      if (this.micropolis = new wr.Micropolis(), this.micropolis === null) {
        console.warn("MicropolisSimulator: error creating Micropolis instance.");
        return;
      }
      e ? (this.callback = new this.micropolisengine.JSCallback(e), this.micropolis.setCallback(this.callback, this)) : this.callback = null, this.render = n || (() => {
      });
      const r = Hc(this.micropolisengine, this.micropolis);
      r ? (this.mapData = r.mapData, this.mopData = r.mopData) : console.warn("MicropolisSimulator: HEAPU16 view unavailable; mapData/mopData left null"), this.micropolis.init(), this.isInitialized = true;
    }
    syncMapViews() {
      if (!this.micropolisengine || !this.micropolis) return false;
      const e = Hc(this.micropolisengine, this.micropolis);
      return e ? (this.mapData = e.mapData, this.mopData = e.mopData, true) : false;
    }
    fillMopTiles(e) {
      if (this.mopData) for (let n = 0; n < this.mopData.length; n++) this.mopData[n] = e;
    }
    rotateMapTiles(e) {
      if (!this.mapData || !this.micropolisengine) return;
      const n = 1023, r = this.micropolisengine.WORLD_W * this.micropolisengine.WORLD_H;
      for (let i = 0; i < this.mapData.length; i++) {
        let o = this.mapData[i], c = o & n;
        c += e + 10 * r, c %= r, o = o & ~n | c & n, this.mapData[i] = o;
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
  async function am(t, e) {
    const n = Hl();
    if (n.simulator && (Fn = n.simulator), Fn ? Fn.registerRenderCallback(e || (() => {
    })) : (Fn = new om(), await Fn.initialize(t, e), Fn.registerRenderCallback(e || (() => {
    })), Fn.loadDefaultCityOnce(), Fn.micropolis.enableDisasters = true, Fn.setSpeed(Fn.speed), Fn.setPaused(false), n.simulator = Fn), n.viewCount = (n.viewCount || 0) + 1, n.viewCount === 1) try {
      Fn.setPaused(false);
    } catch {
    }
    return Fn;
  }
  function lm(t) {
    const e = Hl();
    if (e.simulator && (t && e.simulator.unregisterRenderCallback(t), e.viewCount = Math.max(0, (e.viewCount || 0) - 1), e.viewCount, e.viewCount === 0)) try {
      e.simulator.setPaused(true);
    } catch {
    }
  }
  const cm = {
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
  function Oi(t) {
    return t < 0 ? "" : cm[t] ?? `City message #${t}`;
  }
  const id = /* @__PURE__ */ new Set([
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
  ]), um = /* @__PURE__ */ new Set([
    20,
    23,
    41,
    42
  ]), ar = [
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
  ], sd = "micropolis-tile-set";
  function dm() {
    var _a2;
    try {
      const t = Number((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(sd));
      return Number.isInteger(t) && t >= 0 && t < ar.length ? t : 0;
    } catch {
      return 0;
    }
  }
  function ql(t) {
    var _a2;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem(sd, String(t));
    } catch {
    }
  }
  let Vt = X(null);
  function xn() {
    var _a2;
    const t = (_a2 = a(Vt)) == null ? void 0 : _a2.micropolis;
    if (!t) throw new Error("micropolisReactive: attach MicropolisSimulator before engine access");
    return t;
  }
  let po = X(0), ei = X(0), ti = X(0), mo = X(""), ja = X(""), Ga = X(0), Xa = X(0), Ka = X(0), go = X(0), vo = X(0), yo = X(1), as = X(false), va = X(Rt(No)), Ja = X(0), ya = X(0), bo = X(0), Tn = X(0), qc = X(0), Vc = X(Rt({
    x: 0,
    y: 0,
    w: 0,
    h: 0
  })), wo = X(0), ro = X(0), Qa = X(0), Za = X(-1), el = X(0), tl = X(0), nl = X(false), rl = X(false), ts = X(false), io = X(Rt({
    visible: false
  })), il = X(0), sl = X(0), ol = X(0);
  function Wt() {
    var _a2, _b2;
    const t = (_a2 = a(Vt)) == null ? void 0 : _a2.micropolis;
    t && (R(po, t.totalFunds, true), R(ei, t.cityYear, true), R(ti, t.cityMonth, true), R(mo, t.cityName, true), R(ja, t.cityFileName, true), R(go, ((_b2 = t.gameLevel) == null ? void 0 : _b2.value) ?? Number(t.gameLevel), true), R(vo, t.simSpeed, true), R(yo, t.simPasses, true), R(as, t.simPaused, true), R(bo, t.cityTax, true), R(il, t.cityPop, true), R(sl, t.cityScore, true), R(ol, t.cityTime, true));
  }
  let ba = null, ko = X(null), od = null, ad = null, al = null;
  const ll = /* @__PURE__ */ new Set();
  function wa() {
    for (const t of ll) try {
      t();
    } catch (e) {
      console.warn("a city-replaced listener failed:", e);
    }
  }
  const cl = /* @__PURE__ */ new Set();
  let ul = X(Rt({
    strength: 0,
    at: 0
  }));
  const Yc = 2e3;
  let Xr = Rt([]);
  class fm {
    autoGoto(e, n, r, i, o) {
      var _a2;
      (_a2 = a(ko)) == null ? void 0 : _a2(r, i, true);
    }
    didGenerateMap(e, n, r) {
      Wt(), Ut(Tn), wa();
    }
    didLoadCity(e, n, r) {
      Wt(), Ut(Tn), wa();
    }
    didLoadScenario(e, n, r, i) {
      Wt(), wa();
    }
    didLoseGame(e, n) {
      Wt();
    }
    didSaveCity(e, n, r) {
      Wt();
    }
    didTool(e, n, r, i, o) {
      Ut(Tn);
    }
    didWinGame(e, n) {
      Wt();
    }
    didntLoadCity(e, n, r) {
    }
    didntSaveCity(e, n, r) {
    }
    makeSound(e, n, r, i, o, c) {
      od == null ? void 0 : od(r, i, o, c);
    }
    newGame(e, n) {
      Wt(), Ut(Tn);
    }
    saveCityAs(e, n, r) {
      Wt();
    }
    sendMessage(e, n, r, i, o, c, u) {
      var _a2, _b2, _c;
      R(Za, r, true), R(el, i, true), R(tl, o, true), R(nl, c, true), R(rl, u, true);
      const f = Xr[Xr.length - 1];
      if (r > 0 && !(f && f.index === r && f.year === a(ei) && f.month === a(ti))) {
        Xr.push({
          index: r,
          x: i,
          y: o,
          picture: c,
          important: u,
          year: a(ei),
          month: a(ti)
        });
        for (const h of cl) try {
          h({
            index: r,
            x: i,
            y: o,
            important: u,
            year: a(ei),
            month: a(ti)
          });
        } catch (v) {
          console.warn("a city message listener failed:", v);
        }
        i >= 0 && o >= 0 && id.has(r) && ((_b2 = (_a2 = a(Vt)) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.autoGoto) && ((_c = a(ko)) == null ? void 0 : _c(i, o, true)), Xr.length > Yc && Xr.splice(0, Xr.length - Yc);
      }
    }
    showBudgetAndWait(e, n) {
      R(ts, true), Ut(wo), ad == null ? void 0 : ad();
    }
    showZoneStatus(e, n, r, i, o, c, u, f, h, v) {
      R(io, {
        visible: true,
        tileCategory: r,
        populationDensity: i,
        landValue: o,
        crimeRate: c,
        pollution: u,
        growthRate: f,
        x: h,
        y: v
      }, true);
    }
    simulateRobots(e, n) {
    }
    simulateChurch(e, n, r, i, o) {
    }
    startEarthquake(e, n, r) {
      Ut(Tn), R(ul, {
        strength: r,
        at: performance.now()
      }, true), al == null ? void 0 : al(r);
    }
    startGame(e, n) {
      Wt();
    }
    startScenario(e, n, r) {
      Wt();
    }
    updateBudget(e, n) {
      Ut(wo);
    }
    updateCityName(e, n, r) {
      R(mo, r, true);
    }
    updateDate(e, n, r, i) {
      R(ei, r, true), R(ti, i, true);
    }
    updateDemand(e, n, r, i, o) {
      R(Ga, r, true), R(Xa, i, true), R(Ka, o, true);
    }
    updateEvaluation(e, n) {
      Ut(ro);
    }
    updateFunds(e, n, r) {
      R(po, r, true);
    }
    updateGameLevel(e, n, r) {
      R(go, r, true);
    }
    updateHistory(e, n) {
      Ut(Qa);
    }
    updateMap(e, n) {
      Ut(Tn);
    }
    updateOptions(e, n) {
      Ut(Ja), Wt();
    }
    updatePasses(e, n, r) {
      R(yo, r, true);
    }
    updatePaused(e, n, r) {
      R(as, r, true);
    }
    updateSpeed(e, n, r) {
      R(vo, r, true);
    }
    updateTaxRate(e, n, r) {
      R(bo, r, true);
    }
    delete() {
    }
  }
  const hm = new fm();
  function pm() {
    var _a2, _b2, _c;
    const t = (_a2 = a(Vt)) == null ? void 0 : _a2.micropolis;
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
  function ld() {
    var _a2;
    const t = (_a2 = a(Vt)) == null ? void 0 : _a2.micropolisengine;
    return t ? {
      w: t.WORLD_W,
      h: t.WORLD_H
    } : null;
  }
  function ka(t, e) {
    const n = ld();
    return !n || t < 0 || e < 0 || t >= n.w || e >= n.h ? null : e * n.w + t;
  }
  const K = {
    get engineCallback() {
      return hm;
    },
    attach(t) {
      var _a2;
      R(Vt, t, true), t.onPausedChange = (e) => {
        R(as, e, true);
      }, t.onSpeedChange = (e) => {
        R(va, e.id, true);
      }, t.onTileSetChange = (e) => {
        R(ya, e, true), ql(e);
      }, R(ya, t.tileSet ?? 0, true), R(va, ((_a2 = t.speed) == null ? void 0 : _a2.id) ?? No, true), Wt();
    },
    detach() {
      a(Vt) && (a(Vt).onPausedChange = null, a(Vt).onSpeedChange = null, a(Vt).onTileSetChange = null), R(Vt, null);
    },
    syncFromEngine: Wt,
    get quake() {
      return a(ul);
    },
    get simulator() {
      return a(Vt);
    },
    get wasmModule() {
      var _a2;
      return ((_a2 = a(Vt)) == null ? void 0 : _a2.micropolisengine) ?? null;
    },
    memory: {
      get mapU16() {
        var _a2;
        return ((_a2 = a(Vt)) == null ? void 0 : _a2.mapData) ?? null;
      },
      get mopU16() {
        var _a2;
        return ((_a2 = a(Vt)) == null ? void 0 : _a2.mopData) ?? null;
      },
      get heapU16() {
        var _a2;
        const t = (_a2 = a(Vt)) == null ? void 0 : _a2.micropolisengine;
        return t ? rd(t) : null;
      },
      get mapWordLength() {
        var _a2;
        const t = (_a2 = a(Vt)) == null ? void 0 : _a2.micropolis;
        return t ? t.getMapSize() / 2 : 0;
      },
      get mopWordLength() {
        var _a2;
        const t = (_a2 = a(Vt)) == null ? void 0 : _a2.micropolis;
        return t ? t.getMopSize() / 2 : 0;
      },
      bounds: ld,
      tileLinearIndex: ka,
      mapByteAddress() {
        var _a2, _b2;
        return ((_b2 = (_a2 = a(Vt)) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.getMapAddress()) ?? 0;
      },
      mopByteAddress() {
        var _a2, _b2;
        return ((_b2 = (_a2 = a(Vt)) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.getMopAddress()) ?? 0;
      }
    },
    peek: {
      scalars: pm,
      tile(t, e) {
        var _a2;
        const n = (_a2 = a(Vt)) == null ? void 0 : _a2.micropolis;
        return !n || ka(t, e) === null ? null : n.getTile(t, e);
      }
    },
    poke: {
      setTile(t, e, n) {
        const r = xn();
        ka(t, e) !== null && (r.setTile(t, e, n), Ut(Tn));
      },
      setFunds(t) {
        xn().setFunds(t), Wt();
      },
      setCityTax(t) {
        xn().setCityTax(t), Wt();
      },
      setPasses(t) {
        xn().setPasses(t), Wt();
      },
      setSpeed(t) {
        xn().setSpeed(t), Wt();
      },
      setGameLevel(t) {
        xn().setGameLevel(t), Wt();
      },
      pause() {
        xn().pause(), Wt();
      },
      resume() {
        xn().resume(), Wt();
      },
      doTool(t, e, n) {
        const r = xn().doTool(t, e, n);
        return Ut(Tn), r;
      },
      loadCity(t) {
        const e = xn().loadCity(t);
        return Wt(), Ut(Tn), e;
      },
      generateSomeRandomCity() {
        xn().generateSomeRandomCity(), Wt(), Ut(Tn);
      },
      clearMap() {
        xn().clearMap(), Wt(), Ut(Tn);
      },
      generateMap(t) {
        xn().generateMap(t), Wt(), Ut(Tn);
      },
      updateMaps() {
        xn().updateMaps(), Ut(Tn);
      },
      updateEvaluation() {
        xn().updateEvaluation(), Ut(ro);
      },
      updateFundsFromEngine() {
        xn().updateFunds(), Wt();
      },
      doBudget() {
        xn().doBudget(), Wt(), R(ts, false);
      },
      setAutoBudget(t) {
        xn().setAutoBudget(t), Wt();
      },
      bumpMap() {
        Ut(Tn);
      }
    },
    registerMapPan(t) {
      R(ko, t, true);
    },
    registerEarthquake(t) {
      al = t;
    },
    onCityReplaced(t) {
      return ll.add(t), () => void ll.delete(t);
    },
    onCityMessage(t) {
      return cl.add(t), () => void cl.delete(t);
    },
    shakeFor(t) {
      Ut(Tn), R(ul, {
        strength: t,
        at: performance.now()
      }, true), al == null ? void 0 : al(t);
    },
    registerBudgetWait(t) {
      ad = t;
    },
    get messageLog() {
      return Xr;
    },
    registerMapCamera(t) {
      ba = t;
    },
    get mapCamera() {
      return (ba == null ? void 0 : ba.get()) ?? null;
    },
    setMapCamera(t) {
      ba == null ? void 0 : ba.set(t);
    },
    panMapTo(t, e, n = false) {
      var _a2;
      (_a2 = a(ko)) == null ? void 0 : _a2(t, e, n);
    },
    registerSound(t) {
      od = t;
    },
    clearBudgetModalRequest() {
      R(ts, false);
    },
    clearZoneStatus() {
      R(io, {
        visible: false
      }, true);
    },
    get attachedSimulator() {
      return a(Vt);
    },
    get totalFunds() {
      return a(po);
    },
    get cityYear() {
      return a(ei);
    },
    get cityMonth() {
      return a(ti);
    },
    get cityName() {
      return a(mo);
    },
    get cityFileName() {
      return a(ja);
    },
    get demandR() {
      return a(Ga);
    },
    get demandC() {
      return a(Xa);
    },
    get demandI() {
      return a(Ka);
    },
    get gameLevel() {
      return a(go);
    },
    get simSpeed() {
      return a(vo);
    },
    get simPasses() {
      return a(yo);
    },
    get simPaused() {
      return a(as);
    },
    get speedId() {
      return a(va);
    },
    get tileSet() {
      return a(ya);
    },
    get optionsRevision() {
      return a(Ja);
    },
    bumpOptions() {
      Ut(Ja);
    },
    get cityTax() {
      return a(bo);
    },
    get mapRevision() {
      return a(Tn);
    },
    get mapCameraRevision() {
      return a(qc);
    },
    bumpMapCameraRevision() {
      Ut(qc);
    },
    get mapView() {
      return a(Vc);
    },
    setMapView(t, e, n, r) {
      R(Vc, {
        x: t,
        y: e,
        w: n,
        h: r
      }, true);
    },
    get budgetRevision() {
      return a(wo);
    },
    get evaluationRevision() {
      return a(ro);
    },
    get historyRevision() {
      return a(Qa);
    },
    get messageIndex() {
      return a(Za);
    },
    get messageX() {
      return a(el);
    },
    get messageY() {
      return a(tl);
    },
    get messagePicture() {
      return a(nl);
    },
    get messageImportant() {
      return a(rl);
    },
    get budgetModalRequested() {
      return a(ts);
    },
    get zoneStatus() {
      return a(io);
    },
    get cityPop() {
      return a(il);
    },
    get cityScore() {
      return a(sl);
    },
    get cityTime() {
      return a(ol);
    },
    get worldWidth() {
      var _a2, _b2;
      return ((_b2 = (_a2 = a(Vt)) == null ? void 0 : _a2.micropolisengine) == null ? void 0 : _b2.WORLD_W) ?? 0;
    },
    get worldHeight() {
      var _a2, _b2;
      return ((_b2 = (_a2 = a(Vt)) == null ? void 0 : _a2.micropolisengine) == null ? void 0 : _b2.WORLD_H) ?? 0;
    },
    getSnapshot() {
      var _a2, _b2, _c, _d2;
      return {
        totalFunds: a(po),
        cityYear: a(ei),
        cityMonth: a(ti),
        cityName: a(mo),
        cityFileName: a(ja),
        demandR: a(Ga),
        demandC: a(Xa),
        demandI: a(Ka),
        gameLevel: a(go),
        simSpeed: a(vo),
        simPasses: a(yo),
        simPaused: a(as),
        cityTax: a(bo),
        mapRevision: a(Tn),
        budgetRevision: a(wo),
        evaluationRevision: a(ro),
        historyRevision: a(Qa),
        messageIndex: a(Za),
        messageX: a(el),
        messageY: a(tl),
        messagePicture: a(nl),
        messageImportant: a(rl),
        budgetModalRequested: a(ts),
        zoneStatus: a(io),
        cityPop: a(il),
        cityScore: a(sl),
        cityTime: a(ol),
        worldWidth: ((_b2 = (_a2 = a(Vt)) == null ? void 0 : _a2.micropolisengine) == null ? void 0 : _b2.WORLD_W) ?? 0,
        worldHeight: ((_d2 = (_c = a(Vt)) == null ? void 0 : _c.micropolisengine) == null ? void 0 : _d2.WORLD_H) ?? 0
      };
    }
  }, vi = 1e-6;
  function Sa(t, e, n) {
    return Math.max(e, Math.min(n, t));
  }
  class mm {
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
      this.panX = Sa(e, this.panXMin, this.panXMax), this.panY = Sa(n, this.panYMin, this.panYMax);
    }
    panBy(e, n) {
      this.panTo(this.panX + e, this.panY + n);
    }
    panToKeepWorldAtScreen(e, n) {
      const r = this.effectiveZoom();
      if (Math.abs(r) < vi || Math.abs(this.tileWidth) < vi || Math.abs(this.tileHeight) < vi) return;
      const [i, o] = e, [c, u] = n, f = i - (c - this.screenWidth * this.screenAnchorX) / (r * this.tileWidth), h = o - (u - this.screenHeight * this.screenAnchorY) / (r * this.tileHeight);
      this.panTo(f, h);
    }
    zoomTo(e) {
      this.zoom = Sa(e, this.zoomMin, this.zoomMax);
    }
    zoomBy(e) {
      this.zoomTo(this.zoom * e);
    }
    screenToWorldTile(e) {
      const [n, r] = e, i = n - this.screenWidth * this.screenAnchorX, o = r - this.screenHeight * this.screenAnchorY, c = i / this.effectiveZoom(), u = o / this.effectiveZoom(), f = c / this.tileWidth + this.panX, h = u / this.tileHeight + this.panY;
      return [
        f,
        h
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
      const [n, r] = e, i = n - this.panX, o = r - this.panY, c = this.effectiveZoom(), u = i * c * this.tileWidth + this.screenWidth * this.screenAnchorX, f = o * c * this.tileHeight + this.screenHeight * this.screenAnchorY;
      return [
        u,
        f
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
      const n = e ?? new Float32Array(9), r = this.effectiveZoom(), i = this.tileWidth, o = this.tileHeight;
      return n[0] = r * i, n[1] = 0, n[2] = 0, n[3] = 0, n[4] = r * o, n[5] = 0, n[6] = this.screenWidth * this.screenAnchorX - this.panX * r * i, n[7] = this.screenHeight * this.screenAnchorY - this.panY * r * o, n[8] = 1, n;
    }
    screenToWorldTileMatrix(e) {
      const n = e ?? new Float32Array(9), r = this.effectiveZoom(), i = this.tileWidth, o = this.tileHeight;
      if (Math.abs(r) < vi || Math.abs(i) < vi || Math.abs(o) < vi) return n.fill(0), n[8] = 1, n;
      const c = 1 / (r * i), u = 1 / (r * o);
      return n[0] = c, n[1] = 0, n[2] = 0, n[3] = 0, n[4] = u, n[5] = 0, n[6] = this.panX - this.screenWidth * this.screenAnchorX * c, n[7] = this.panY - this.screenHeight * this.screenAnchorY * u, n[8] = 1, n;
    }
    transformWorldTileToScreen(e, n) {
      const [r, i] = e, o = this.worldTileToScreenMatrix(), c = n ?? [
        0,
        0
      ];
      return c[0] = o[0] * r + o[3] * i + o[6], c[1] = o[1] * r + o[4] * i + o[7], c;
    }
    worldTileToScreenRect(e, n, r, i) {
      const [o, c] = this.worldTileToScreen([
        e,
        n
      ]), [u, f] = this.worldTileToScreen([
        e + r,
        n + i
      ]), h = Math.min(o, u), v = Math.min(c, f);
      return {
        x: h,
        y: v,
        w: Math.abs(u - o),
        h: Math.abs(f - c)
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
      let n = 1 / 0, r = 1 / 0, i = -1 / 0, o = -1 / 0;
      for (const c of e) {
        const [u, f] = this.screenToWorldTile(c);
        n = Math.min(n, u), r = Math.min(r, f), i = Math.max(i, u), o = Math.max(o, f);
      }
      return {
        minX: n,
        minY: r,
        maxX: i,
        maxY: o
      };
    }
  }
  const gm = [
    "ok",
    "space",
    "bounds",
    "points",
    "_constraints",
    "_meta"
  ];
  function vm(t) {
    return gm.includes(t);
  }
  function ym(t) {
    return t ? Object.keys(t).filter((e) => !vm(e)) : [];
  }
  function bm(t) {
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
  function wm(t, e) {
    return bm({
      ok: (t == null ? void 0 : t.ok) ?? true,
      space: (t == null ? void 0 : t.space) ?? "screen",
      bounds: t == null ? void 0 : t.bounds,
      points: t == null ? void 0 : t.points,
      _constraints: t == null ? void 0 : t._constraints,
      _meta: t == null ? void 0 : t._meta,
      ...km(t),
      ...e
    });
  }
  function km(t) {
    if (!t) return {};
    const e = {};
    for (const n of ym(t)) e[n] = t[n];
    return e;
  }
  function Sm(t, e) {
    let n = false;
    e.frame > t.frame && (t.frame = e.frame);
    for (const r of e.removed ?? []) r in t.values && (delete t.values[r], n = true);
    for (const [r, i] of Object.entries(e.updates ?? {})) {
      const o = t.values[r];
      (!o || JSON.stringify(o) !== JSON.stringify(i)) && (t.values[r] = i, n = true);
    }
    for (const [r, i] of Object.entries(e.propUpdates ?? {})) {
      const o = wm(t.values[r], i), c = t.values[r];
      (!c || JSON.stringify(c) !== JSON.stringify(o)) && (t.values[r] = o, n = true);
    }
    for (const [r, i] of Object.entries(e.propRemoved ?? {})) {
      const o = t.values[r];
      if (!o) continue;
      let c = false;
      for (const u of i) u in o && (delete o[u], c = true);
      c && (n = true);
    }
    return n;
  }
  function _m(t) {
    return {
      frame: 0,
      values: {}
    };
  }
  function xm(t, e, n) {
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
      rowsPerSet: t.rowsPerSet,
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
  class Vl {
    constructor() {
      __publicField(this, "canvas");
      __publicField(this, "context");
      __publicField(this, "mapData", new Uint16Array(1));
      __publicField(this, "mopData", new Uint16Array(1));
      __publicField(this, "mapWidth", 120);
      __publicField(this, "mapHeight", 100);
      __publicField(this, "viewport", new mm());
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
    async initialize(e, n, r, i, o, c, u, f, h) {
      this.canvas = e, this.context = n, this.mapData = r, this.mopData = i, this.mapWidth = o, this.mapHeight = c, this.atlasTileWidth = u, this.atlasTileHeight = f, this.tileLayers = h.map((v) => xm(v, u, f)), this.tileTextureURLs = this.tileLayers.map((v) => v.url), this.panXMax = this.mapWidth, this.panYMax = this.mapHeight, this.syncViewportMapSize();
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
      const o = this.atlasTileWidth * 4 * this.zoom / r;
      this.viewport.configure({
        tileWidth: 1,
        tileHeight: 1,
        screenZoomFactor: o / i
      }), n && this.updatePanBounds();
    }
    devicePixelsPerTile() {
      return this.atlasTileWidth * 4 * this.zoom;
    }
    worldTileToDevice(e, n) {
      var _a2, _b2;
      const r = ((_a2 = this.canvas) == null ? void 0 : _a2.width) ?? 0, i = ((_b2 = this.canvas) == null ? void 0 : _b2.height) ?? 0, o = this.atlasTileWidth * 4 * this.zoom, c = this.atlasTileHeight * 4 * this.zoom;
      return [
        r / 2 + (e - this.panX) * o,
        i / 2 + (n - this.panY) * c
      ];
    }
    worldPixelToDevice(e, n) {
      return this.worldTileToDevice(e / this.atlasTileWidth, n / this.atlasTileHeight);
    }
    updatePanBounds() {
      if (this.cssPixelsPerTile() <= 0 || this.viewport.screenWidth <= 0 || this.viewport.screenHeight <= 0) return;
      const n = 0, r = this.mapWidth, i = 0, o = this.mapHeight;
      this.viewport.configure({
        panXMin: n,
        panXMax: r,
        panYMin: i,
        panYMax: o
      }), (this.viewport.panX < n || this.viewport.panX > r || this.viewport.panY < i || this.viewport.panY > o) && this.viewport.panTo(this.viewport.panX, this.viewport.panY);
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
  const Xi = 24, Tm = [
    1,
    1,
    1,
    1
  ], _a = "", Em = `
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
  class Am {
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
        code: Em
      }), i = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT, o = e.createBindGroupLayout({
        entries: [
          {
            binding: 0,
            visibility: i,
            buffer: {
              type: "uniform"
            }
          },
          {
            binding: 1,
            visibility: i,
            texture: {
              sampleType: "float"
            }
          },
          {
            binding: 2,
            visibility: GPUShaderStage.FRAGMENT,
            sampler: {
              type: "filtering"
            }
          }
        ]
      });
      this.pipeline = e.createRenderPipeline({
        layout: e.createPipelineLayout({
          bindGroupLayouts: [
            o
          ]
        }),
        vertex: {
          module: r,
          entryPoint: "vs",
          buffers: [
            {
              arrayStride: Xi * 4,
              stepMode: "instance",
              attributes: [
                0,
                1,
                2,
                3,
                4,
                5
              ].map((c) => ({
                shaderLocation: c,
                offset: c * 16,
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
      }), this.upload(_a, 1, 1, new Uint8Array([
        255,
        255,
        255,
        255
      ]));
    }
    encode(e, n, r, i, o = 0) {
      const c = i.flatMap((m) => m.quads);
      if (!c.length) return;
      this.device.queue.writeBuffer(this.screenBuffer, 0, new Float32Array([
        n,
        r,
        0,
        0
      ]));
      const u = new Float32Array(c.length * Xi), f = [];
      let h = 0;
      for (const m of c) {
        const k = m.sheetUrl ?? _a, x = this.sheet(k);
        if (typeof x == "string") continue;
        const b = k !== _a;
        let A = b ? m.srcX ?? 0 : 0, L = b ? m.srcY ?? 0 : 0, _ = b ? m.srcW ?? x.width : 1, N = b ? m.srcH ?? x.height : 1;
        m.flipX && ([A, _] = [
          A + _,
          -_
        ]), m.flipY && ([L, N] = [
          L + N,
          -N
        ]);
        const T = m.color ?? Tm, I = h * Xi;
        u.set([
          m.x,
          m.y,
          m.w,
          m.h,
          A,
          L,
          _,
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
        const O = f[f.length - 1];
        O && O.bindGroup === x.bindGroup ? O.count++ : f.push({
          bindGroup: x.bindGroup,
          first: h,
          count: 1
        }), h++;
      }
      if (!h) return;
      const v = h * Xi * 4;
      let g = this.buffers[o] ?? null;
      (!g || g.size < v) && (g == null ? void 0 : g.destroy(), g = this.buffers[o] = this.device.createBuffer({
        size: Math.max(1024, 2 ** Math.ceil(Math.log2(v))),
        usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
      })), this.device.queue.writeBuffer(g, 0, u, 0, h * Xi), e.setPipeline(this.pipeline), e.setVertexBuffer(0, g);
      for (const m of f) e.setBindGroup(0, m.bindGroup), e.draw(6, m.count, 0, m.first);
    }
    upload(e, n, r, i) {
      const o = this.device.createTexture({
        size: [
          n,
          r,
          1
        ],
        format: "rgba8unorm",
        usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
      });
      this.device.queue.writeTexture({
        texture: o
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
        width: n,
        height: r
      });
    }
    sheet(e) {
      const n = this.sheets.get(e);
      return n || (this.sheets.set(e, "loading"), cd(e).then(({ width: r, height: i, data: o }) => {
        var _a2;
        this.upload(e, r, i, o), (_a2 = this.onSheetLoaded) == null ? void 0 : _a2.call(this);
      }).catch(() => this.sheets.set(e, "failed")), "loading");
    }
  }
  async function cd(t) {
    const e = await fetch(t);
    if (!e.ok) throw new Error(`sprite sheet ${t}: ${e.status}`);
    const n = await createImageBitmap(await e.blob(), {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none"
    }), i = new OffscreenCanvas(n.width, n.height).getContext("2d");
    i.drawImage(n, 0, 0);
    const o = i.getImageData(0, 0, n.width, n.height);
    return Pm(o.data), {
      width: o.width,
      height: o.height,
      data: o.data
    };
  }
  function Pm(t) {
    for (let i = 3; i < t.length; i += 4) if (t[i] < 255) return;
    const [e, n, r] = [
      t[0],
      t[1],
      t[2]
    ];
    for (let i = 0; i < t.length; i += 4) t[i] === e && t[i + 1] === n && t[i + 2] === r && (t[i + 3] = 0);
  }
  function so(t) {
    return `rgba(${Math.round(t[0] * 255)},${Math.round(t[1] * 255)},${Math.round(t[2] * 255)},${t[3]})`;
  }
  function Mm(t) {
    return !t || t[0] >= 1 && t[1] >= 1 && t[2] >= 1;
  }
  class Cm {
    constructor() {
      __publicField(this, "sheets", /* @__PURE__ */ new Map());
      __publicField(this, "scratch", null);
      __publicField(this, "onSheetLoaded", null);
    }
    drawQuads(e, n) {
      for (const r of n) {
        const i = r.opacity ?? 1;
        if (i <= 0) continue;
        e.save();
        const o = r.rotation ?? 0;
        if (o) {
          const c = r.pivotX ?? r.x + r.w / 2, u = r.pivotY ?? r.y + r.h / 2;
          e.translate(c, u), e.rotate(o), e.translate(-c, -u);
        }
        e.globalAlpha = i, r.sheetUrl ? this.drawSheetQuad(e, r) : r.dash && r.color2 ? this.drawDashedQuad(e, r) : (e.fillStyle = so(r.color ?? [
          1,
          1,
          1,
          1
        ]), e.fillRect(r.x, r.y, r.w, r.h)), e.restore();
      }
    }
    drawFrames(e, n, r) {
      for (const i of n) Im(e, i, r);
    }
    drawSheetQuad(e, n) {
      const r = this.sheet(n.sheetUrl);
      if (typeof r == "string") return;
      const i = n.srcX ?? 0, o = n.srcY ?? 0, c = n.srcW ?? r.width, u = n.srcH ?? r.height;
      let f = r, h = i, v = o;
      const g = n.color;
      if (!Mm(g)) {
        const m = this.scratch ?? (this.scratch = document.createElement("canvas"));
        (m.width < c || m.height < u) && (m.width = Math.max(m.width, c), m.height = Math.max(m.height, u));
        const k = m.getContext("2d");
        k.globalCompositeOperation = "copy", k.drawImage(r, i, o, c, u, 0, 0, c, u), k.globalCompositeOperation = "multiply", k.fillStyle = so([
          g[0],
          g[1],
          g[2],
          1
        ]), k.fillRect(0, 0, c, u), k.globalCompositeOperation = "destination-in", k.drawImage(r, i, o, c, u, 0, 0, c, u), k.globalCompositeOperation = "source-over", f = m, h = 0, v = 0;
      }
      g && g[3] < 1 && (e.globalAlpha *= g[3]), e.imageSmoothingEnabled = false, e.translate(n.x + (n.flipX ? n.w : 0), n.y + (n.flipY ? n.h : 0)), e.scale(n.flipX ? -1 : 1, n.flipY ? -1 : 1), e.drawImage(f, h, v, c, u, 0, 0, n.w, n.h);
    }
    drawDashedQuad(e, n) {
      const r = n.axis === "y", i = r ? n.y : n.x, o = r ? n.h : n.w, c = n.dash, u = n.origin ?? 0, f = n.offset ?? 0, h = (v) => {
        const g = Math.floor((i + v + 0.5 - u + f) / c);
        return g - 2 * Math.floor(g / 2) > 0.5 ? n.color2 : n.color ?? [
          1,
          1,
          1,
          1
        ];
      };
      Rm(Math.ceil(o), h, (v, g, m) => {
        e.fillStyle = so(m), r ? e.fillRect(n.x, n.y + v, n.w, g) : e.fillRect(n.x + v, n.y, g, n.h);
      });
    }
    sheet(e) {
      const n = this.sheets.get(e);
      return n || (this.sheets.set(e, "loading"), cd(e).then(({ width: r, height: i, data: o }) => {
        var _a2;
        const c = document.createElement("canvas");
        c.width = r, c.height = i, c.getContext("2d").putImageData(new ImageData(o, r, i), 0, 0), this.sheets.set(e, c), (_a2 = this.onSheetLoaded) == null ? void 0 : _a2.call(this);
      }).catch(() => this.sheets.set(e, "failed")), "loading");
    }
  }
  function Rm(t, e, n) {
    let r = 0;
    for (; r < t; ) {
      const i = e(r);
      let o = r + 1;
      for (; o < t && e(o) === i; ) o++;
      n(r, o - r, i), r = o;
    }
  }
  function Im(t, e, n) {
    const { l: r, t: i, r: o, b: c } = e, u = e.inner, f = e.code, h = e.outer, v = u + f + h;
    if (v <= 0) return;
    const g = u + f, m = r - g, k = i - g, x = o + g, b = c + g, A = x - m, L = b - k, _ = (e.march ?? 0) * n, N = (B, z) => {
      const ce = B + 0.5, ae = z + 0.5, ye = Math.floor(Math.max(r - ce, ce - o, i - ae, ae - c));
      if (ye < 0 || ye >= v) return null;
      const G = ae < i, le = ae > c, Te = !G && !le && ce < r, pe = G || Te;
      if (ye < u) return pe ? e.innerTL : e.innerBR;
      if (ye < g) {
        if (e.dash <= 0) return e.code1;
        let Ce;
        G ? Ce = ce - m : !Te && !le ? Ce = A + (ae - k) : le ? Ce = A + L + (x - ce) : Ce = 2 * A + L + (b - ae);
        const se = Math.floor((Ce - _) / e.dash);
        return se - 2 * Math.floor(se / 2) > 0.5 ? e.code2 : e.code1;
      }
      return pe ? e.outerTL : e.outerBR;
    }, T = (B, z, ce, ae, ye) => {
      !ae || ae[3] <= 0 || (t.fillStyle = so(ae), ye ? t.fillRect(B, z, 1, ce) : t.fillRect(B, z, ce, 1));
    }, I = (B) => {
      const z = r - v;
      let ce = 0;
      const ae = o - r + 2 * v;
      for (; ce < ae; ) {
        const ye = N(z + ce, B);
        let G = ce + 1;
        for (; G < ae && N(z + G, B) === ye; ) G++;
        T(z + ce, B, G - ce, ye, false), ce = G;
      }
    };
    for (let B = i - v; B < i; B++) I(B);
    for (let B = c; B < c + v; B++) I(B);
    const O = (B) => {
      let z = 0;
      const ce = c - i;
      for (; z < ce; ) {
        const ae = N(B, i + z);
        let ye = z + 1;
        for (; ye < ce && N(B, i + ye) === ae; ) ye++;
        T(B, i + z, ye - z, ae, true), z = ye;
      }
    };
    for (let B = r - v; B < r; B++) O(B);
    for (let B = o; B < o + v; B++) O(B);
  }
  function ud() {
    return {
      sprites: [],
      extra: [],
      tileCursors: [],
      pointers: [],
      cursorScale: "auto",
      cursorSteps: Yp,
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
  const Lm = 0.6;
  function Yl(t, e) {
    return t.cursorScale !== "auto" ? Math.max(1, Math.round(t.cursorScale)) : Xp(e.devicePixelsPerTile(), t.cursorSteps);
  }
  function dd(t) {
    return t.show.tileCursors && t.tileCursors.some((e) => !!e.march || !!e.throb);
  }
  function fd(t, e, n) {
    if (!t.show.tileCursors) return [];
    const r = zc[t.palette] ?? zc.x11, i = Yl(t, e), o = t.cursorStyle, c = 0.5 - 0.5 * Math.cos(2 * Math.PI * n / Lm);
    return t.tileCursors.map((u) => {
      const [f, h] = e.worldTileToDevice(u.tileX, u.tileY), [v, g] = e.worldTileToDevice(u.tileX + u.tilesW, u.tileY + u.tilesH), m = i + Math.round((u.throb ?? 0) * i * c), k = jp(u, r, o.look ?? "bevel");
      return {
        l: zs(f),
        t: zs(h),
        r: zs(v),
        b: zs(g),
        inner: (o.inner ?? 1) * m,
        code: (o.color ?? 1) * m,
        outer: (o.outer ?? 1) * m,
        dash: k.dashed ? (o.dash ?? 4) * i : 0,
        march: (u.march ?? 0) * i,
        ...k
      };
    });
  }
  function hd(t, e) {
    if (!t.show.pointers) return [];
    const n = t.pointerScale === "auto" ? Math.max(1, Math.round(e.backingStoreScale())) : t.pointerScale;
    return t.pointers.flatMap((r) => Gp(r, n));
  }
  class pd extends Vl {
    constructor() {
      super();
      __publicField(this, "atlases", []);
      __publicField(this, "overlayCanvas", new Cm());
      __publicField(this, "drawnTiles", null);
      __publicField(this, "drawnKey", "");
      __publicField(this, "drawnAtlas", null);
      __publicField(this, "drawnMap", null);
      __publicField(this, "drawnMop", null);
      __publicField(this, "overlays", ud());
      __publicField(this, "onNeedsRender", null);
      this.overlayCanvas.onSheetLoaded = () => {
        var _a2;
        return (_a2 = this.onNeedsRender) == null ? void 0 : _a2.call(this);
      };
    }
    cursorUnit() {
      return Yl(this.overlays, this);
    }
    animating() {
      return dd(this.overlays);
    }
    async initialize(e, n, r, i, o, c, u, f, h) {
      await super.initialize(e, n, r, i, o, c, u, f, h), this.context = n, this.zoom = 1, this.atlases = await Promise.all(this.tileLayers.map((v) => v.url ? Om(v) : null));
    }
    render() {
      var _a2;
      if (!this.canvas || !this.context) throw new Error("CanvasTileRenderer requires an initialized canvas and 2D context.");
      const e = this.atlases[this.tileLayer] ?? this.atlases.find((i) => i !== null);
      if (!e) return;
      this.syncViewportScreenScale(false);
      const n = [
        this.canvas.width,
        this.canvas.height,
        this.panX,
        this.panY,
        this.zoom,
        this.tileLayer,
        this.tileWidth,
        this.tileHeight
      ].join(","), r = !jc(this.drawnMap, this.mapData) || !jc(this.drawnMop, this.mopData);
      if (!this.drawnTiles || n !== this.drawnKey || e !== this.drawnAtlas || r) {
        const i = Kp({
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
        const o = Jp(i, this.mapData, e, this.mopData), c = new Uint8ClampedArray(o.data), u = this.drawnTiles ?? (this.drawnTiles = document.createElement("canvas"));
        u.width = o.width, u.height = o.height, u.getContext("2d").putImageData(new ImageData(c, o.width, o.height), 0, 0), this.drawnKey = n, this.drawnAtlas = e, this.drawnMap = Gc(this.drawnMap, this.mapData), this.drawnMop = Gc(this.drawnMop, this.mopData);
      }
      this.context.save(), this.context.globalCompositeOperation = "copy", this.context.imageSmoothingEnabled = false, this.context.drawImage(this.drawnTiles, 0, 0), this.context.restore(), this.drawOverlays(this.context);
    }
    drawOverlays(e) {
      const n = this.overlays;
      e.save(), e.imageSmoothingEnabled = false, e.globalCompositeOperation = "source-over", this.overlayCanvas.drawQuads(e, [
        ...n.show.sprites ? n.sprites : [],
        ...n.extra.flatMap((i) => i.quads)
      ]);
      const r = performance.now() / 1e3;
      this.overlayCanvas.drawFrames(e, fd(n, this, r), r), this.overlayCanvas.drawQuads(e, hd(n, this)), e.restore();
    }
  }
  function jc(t, e) {
    if (!t || !e || t.length !== e.length) return false;
    for (let n = 0; n < t.length; n++) if (t[n] !== e[n]) return false;
    return true;
  }
  function Gc(t, e) {
    return e ? ((!t || t.length !== e.length) && (t = new Uint16Array(e.length)), t.set(e), t) : null;
  }
  async function Om(t) {
    const e = await Fm(t.url), n = document.createElement("canvas");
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
      rowsPerSet: t.rowsPerSet,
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
  function Fm(t) {
    return new Promise((e, n) => {
      const r = new Image();
      r.crossOrigin = "anonymous", r.onload = () => e(r), r.onerror = () => n(new Error(`Failed to load tile atlas: ${t}`)), r.src = t;
    });
  }
  function Dm(t, e, n) {
    const r = (t == null ? void 0 : t.strideX) ?? (t == null ? void 0 : t.tileWidth) ?? 16, i = (t == null ? void 0 : t.strideY) ?? (t == null ? void 0 : t.tileHeight) ?? 16, o = (t == null ? void 0 : t.atlasWidth) ?? e - ((t == null ? void 0 : t.atlasX) ?? 0), c = (t == null ? void 0 : t.atlasHeight) ?? n - ((t == null ? void 0 : t.atlasY) ?? 0), u = Math.max(1, Math.floor(o / r)), f = Math.max(1, Math.floor(c / i)), h = u * f, v = (t == null ? void 0 : t.tileCount) ?? h, g = (t == null ? void 0 : t.tilesPerSet) ?? v, m = (t == null ? void 0 : t.rowsPerSet) ?? Math.max(1, Math.ceil(g / u)), k = Math.max(1, Math.floor(c / (m * i)));
    return {
      tilesPerRow: u,
      tilesPerSet: g,
      rowsPerSet: m,
      setsPerTexture: k,
      tileCount: v
    };
  }
  function Nm(t) {
    return t.sampling === "pixel" || t.sampling === "nearest" ? 0 : 1;
  }
  class Um extends Vl {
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
    async initialize(e, n, r, i, o, c, u, f, h) {
      await super.initialize(e, n, r, i, o, c, u, f, h), this.context = n, this.zoom = 1, this.tileProgramInfo = this.createShaderProgram(), this.tileBufferInfo = this.createBuffers(), this.mapTexture = this.createMapTexture(r, o, c), this.mopTexture = this.createMapTexture(i, o, c), await this.loadTextures(h);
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
        const i = this.tilesTextures[r] = this.context.createTexture(), o = ((_a2 = this.tileLayers[r]) == null ? void 0 : _a2.url) || null;
        if (o) {
          const c = new Promise((u, f) => {
            if (!this.context) {
              f(new Error("GL context is not initialized."));
              return;
            }
            this.context.bindTexture(this.context.TEXTURE_2D, i), this.context.texImage2D(this.context.TEXTURE_2D, 0, this.context.RGBA, 1, 1, 0, this.context.RGBA, this.context.UNSIGNED_BYTE, new Uint8Array([
              0,
              0,
              0,
              255
            ]));
            const h = new Image();
            h.crossOrigin = "anonymous", h.onload = () => {
              var _a3;
              if (!this.context) {
                f(new Error("GL context is not initialized."));
                return;
              }
              this.tilesWidth = h.width, this.tilesHeight = h.height, this.tileSetInfos[r] = Dm(this.tileLayers[r], h.width, h.height), this.context.bindTexture(this.context.TEXTURE_2D, i), this.context.texImage2D(this.context.TEXTURE_2D, 0, this.context.RGBA, this.context.RGBA, this.context.UNSIGNED_BYTE, h), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_WRAP_S, this.context.CLAMP_TO_EDGE), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_WRAP_T, this.context.CLAMP_TO_EDGE), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_MIN_FILTER, this.textureMinFilter(this.tileLayers[r])), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_MAG_FILTER, this.textureMagFilter(this.tileLayers[r])), ((_a3 = this.tileLayers[r]) == null ? void 0 : _a3.mipmaps) === "gpu" && this.context.generateMipmap(this.context.TEXTURE_2D), u();
            }, h.onerror = () => {
              f(new Error(`Failed to load texture ${r} at ${o}`));
            }, h.src = o;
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
      for (const [c, u] of Object.entries(i)) if (u === -1) throw new Error(`Shader attribute location not found: ${c}`);
      for (const [c, u] of Object.entries(o)) {
        if (u === null) throw new Error(`Shader uniform location not found: ${c}`);
        if (c == "tiles") {
          if (u.length != this.tileLayerCount) throw new Error(`Shader uniform location not found: ${c}`);
          for (const [f, h] of Object.entries(u)) if (u === null) throw new Error(`Shader uniform location not found: ${c} ${f}`);
        }
      }
      return {
        program: r,
        attributeLocations: i,
        uniformLocations: o
      };
    }
    compileShaders(e, n) {
      if (!this.context) throw new Error("The WebGL context is not initialized.");
      const r = this.loadShader(this.context.VERTEX_SHADER, e), i = this.loadShader(this.context.FRAGMENT_SHADER, n), o = this.context.createProgram();
      if (!o) throw new Error("Unable to create shader program");
      if (this.context.attachShader(o, r), this.context.attachShader(o, i), this.context.linkProgram(o), !this.context.getProgramParameter(o, this.context.LINK_STATUS)) {
        const c = this.context.getProgramInfoLog(o);
        throw this.context.deleteProgram(o), new Error("Failed to link shader program: " + c);
      }
      return o;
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
      var e = this.panX * this.tileWidth, n = this.panY * this.tileHeight, r = 4 * this.zoom, i = (e - this.screenWidth / r) / this.tileWidth, o = (e + this.screenWidth / r) / this.tileWidth, c = (n - this.screenHeight / r) / this.tileHeight, u = (n + this.screenHeight / r) / this.tileHeight;
      this.screenTileArray.set([
        i,
        c,
        o,
        c,
        i,
        u,
        o,
        c,
        i,
        u,
        o,
        u
      ]), this.context.bindBuffer(this.context.ARRAY_BUFFER, this.tileBufferInfo.screenTile), this.context.bufferSubData(this.context.ARRAY_BUFFER, 0, this.screenTileArray);
    }
    render() {
      if (!this.canvas || !this.context || !this.tileProgramInfo || !this.tileBufferInfo || !this.tilesTextures || !this.mapTexture || !this.mopTexture) throw new Error("The canvas, WebGL context, shaders, or textures are not properly initialized.");
      this.syncViewportScreenScale(false), this.context.viewport(0, 0, this.context.drawingBufferWidth, this.context.drawingBufferHeight), this.context.useProgram(this.tileProgramInfo.program);
      const e = this.tileLayers[this.tileLayer] ?? this.tileLayers.find((r) => r.url), n = this.tileSetInfos[this.tileLayer] ?? this.tileSetInfos.find(Boolean);
      if (!e || !n) throw new Error("The selected tile layer is not loaded.");
      this.context.uniform4f(this.tileProgramInfo.uniformLocations.tileSourceStride, e.tileWidth, e.tileHeight, e.strideX, e.strideY), this.context.uniform4f(this.tileProgramInfo.uniformLocations.tileSetInfo, n.tilesPerRow, n.tilesPerSet, n.rowsPerSet, n.setsPerTexture), this.context.uniform4f(this.tileProgramInfo.uniformLocations.tileAtlasRect, e.atlasX, e.atlasY, e.atlasWidth ?? this.tilesWidth - e.atlasX, e.atlasHeight ?? this.tilesHeight - e.atlasY), this.context.uniform4f(this.tileProgramInfo.uniformLocations.tilePolicy, n.tileCount, e.wrap === "repeat" ? 1 : 0, Nm(e), 0), this.context.uniform2f(this.tileProgramInfo.uniformLocations.tileRotateLayer, this.tileRotate, this.tileLayer), this.context.activeTexture(this.context.TEXTURE0), this.context.bindTexture(this.context.TEXTURE_2D, this.mapTexture), this.context.texSubImage2D(this.context.TEXTURE_2D, 0, 0, 0, this.mapHeight, this.mapWidth, this.context.RED_INTEGER, this.context.UNSIGNED_SHORT, this.mapData), this.context.uniform1i(this.tileProgramInfo.uniformLocations.map, 0), this.context.activeTexture(this.context.TEXTURE1), this.context.bindTexture(this.context.TEXTURE_2D, this.mopTexture), this.context.texSubImage2D(this.context.TEXTURE_2D, 0, 0, 0, this.mapHeight, this.mapWidth, this.context.RED_INTEGER, this.context.UNSIGNED_SHORT, this.mopData), this.context.uniform1i(this.tileProgramInfo.uniformLocations.mop, 1);
      for (let r = 0; r < this.tileLayerCount; r++) {
        const i = this.tilesTextures[r], o = this.tileProgramInfo.uniformLocations.tiles[r], c = this.context.TEXTURE2 + r;
        this.context.activeTexture(c), this.context.bindTexture(this.context.TEXTURE_2D, i), this.context.uniform1i(o, 2 + r);
      }
      this.context.uniform2f(this.tileProgramInfo.uniformLocations.mapSize, this.mapHeight, this.mapWidth), this.context.bindBuffer(this.context.ARRAY_BUFFER, this.tileBufferInfo.position), this.context.vertexAttribPointer(this.tileProgramInfo.attributeLocations.position, 3, this.context.FLOAT, false, 0, 0), this.context.enableVertexAttribArray(this.tileProgramInfo.attributeLocations.position), this.updateScreenTileArray(), this.context.bindBuffer(this.context.ARRAY_BUFFER, this.tileBufferInfo.screenTile), this.context.vertexAttribPointer(this.tileProgramInfo.attributeLocations.screenTile, 2, this.context.FLOAT, false, 0, 0), this.context.enableVertexAttribArray(this.tileProgramInfo.attributeLocations.screenTile), this.context.bindBuffer(this.context.ELEMENT_ARRAY_BUFFER, this.tileBufferInfo.indices), this.context.drawElements(this.context.TRIANGLES, 6, this.context.UNSIGNED_SHORT, 0);
    }
  }
  const md = 9, xa = md * 4, Bm = `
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
  class $m {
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
        code: Bm
      });
      this.pipeline = e.createRenderPipeline({
        layout: "auto",
        vertex: {
          module: r,
          entryPoint: "vs",
          buffers: [
            {
              arrayStride: xa * 4,
              stepMode: "instance",
              attributes: Array.from({
                length: md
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
    encode(e, n, r, i, o) {
      var _a2;
      if (!o.length) return;
      this.device.queue.writeBuffer(this.frameBuffer, 0, new Float32Array([
        n,
        r,
        i,
        0
      ]));
      const c = new Float32Array(o.length * xa);
      o.forEach((f, h) => {
        const v = h * xa;
        c.set([
          f.l,
          f.t,
          f.r,
          f.b,
          f.inner,
          f.code,
          f.outer,
          f.dash
        ], v), c.set(f.innerTL, v + 8), c.set(f.innerBR, v + 12), c.set(f.code1, v + 16), c.set(f.code2, v + 20), c.set(f.outerTL, v + 24), c.set(f.outerBR, v + 28), c.set([
          f.march ?? 0,
          0,
          0,
          0
        ], v + 32);
      });
      const u = c.byteLength;
      (!this.buffer || this.buffer.size < u) && ((_a2 = this.buffer) == null ? void 0 : _a2.destroy(), this.buffer = this.device.createBuffer({
        size: Math.max(1024, 2 ** Math.ceil(Math.log2(u))),
        usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
      })), this.device.queue.writeBuffer(this.buffer, 0, c), e.setPipeline(this.pipeline), e.setBindGroup(0, this.bindGroup), e.setVertexBuffer(0, this.buffer), e.draw(6, o.length);
    }
  }
  function Wm(t, e, n) {
    const r = t.atlasWidth ?? e - t.atlasX, i = t.atlasHeight ?? n - t.atlasY, o = Math.max(1, Math.floor(r / t.strideX)), c = Math.max(1, Math.floor(i / t.strideY)), u = o * c, f = t.tileCount ?? u, h = t.tilesPerSet ?? f, v = t.rowsPerSet ?? Math.max(1, Math.ceil(h / o)), g = Math.max(1, Math.floor(i / (v * t.strideY)));
    return {
      tilesPerRow: o,
      tilesPerSet: h,
      rowsPerSet: v,
      setsPerTexture: g,
      tileCount: f
    };
  }
  class dl extends Vl {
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
      __publicField(this, "overlays", ud());
      __publicField(this, "onNeedsRender", null);
      __publicField(this, "failure", null);
      __publicField(this, "onFailure", null);
    }
    async initialize(e, n, r, i, o, c, u, f, h) {
      await super.initialize(e, n, r, i, o, c, u, f, h), this.zoom = 1;
      const v = navigator.gpu;
      if (!v) throw new Error("WebGPU is not available in this browser.");
      const g = await v.requestAdapter();
      if (!g) throw new Error("WebGPU adapter unavailable.");
      this.device = await g.requestDevice(), this.device.addEventListener("uncapturederror", (m) => {
        var _a2;
        this.failure === null && (this.failure = m.error.message || "WebGPU error", (_a2 = this.onFailure) == null ? void 0 : _a2.call(this, this.failure));
      }), this.presentationFormat = v.getPreferredCanvasFormat(), this.context = n, this.context.configure({
        device: this.device,
        format: this.presentationFormat,
        alphaMode: "opaque"
      }), this.uniformBuffer = this.device.createBuffer({
        size: 7 * 16,
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }), this.mapTexture = this.createUint16Texture(this.mapHeight, this.mapWidth), this.mopTexture = this.createUint16Texture(this.mapHeight, this.mapWidth), this.pipeline = this.createPipeline(), this.overlayGpu = new Am(this.device, this.presentationFormat), this.frameGpu = new $m(this.device, this.presentationFormat), this.overlayGpu.onSheetLoaded = () => {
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
      const c = this.overlays, u = this.canvas.width, f = this.canvas.height;
      (_a2 = this.overlayGpu) == null ? void 0 : _a2.encode(o, u, f, [
        {
          name: "sprites",
          quads: c.show.sprites ? c.sprites : []
        },
        ...c.extra
      ], 0);
      const h = performance.now() / 1e3;
      (_b2 = this.frameGpu) == null ? void 0 : _b2.encode(o, u, f, h, fd(c, this, h)), (_c = this.overlayGpu) == null ? void 0 : _c.encode(o, u, f, [
        {
          name: "pointers",
          quads: hd(c, this)
        }
      ], 1), o.end(), this.device.queue.submit([
        i.finish()
      ]);
    }
    cursorUnit() {
      return Yl(this.overlays, this);
    }
    animating() {
      return dd(this.overlays);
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
      const o = zm(r * 2, 256), c = new Uint8Array(o * i), u = new Uint8Array(n.buffer, n.byteOffset, n.byteLength);
      for (let f = 0; f < i; f += 1) c.set(u.subarray(f * r * 2, (f + 1) * r * 2), f * o);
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
      const n = await Hm(e.url), r = this.device.createTexture({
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
        info: Wm(e, n.width, n.height)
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
  function zm(t, e) {
    return Math.ceil(t / e) * e;
  }
  async function Hm(t) {
    const e = await new Promise((n, r) => {
      const i = new Image();
      i.crossOrigin = "anonymous", i.onload = () => n(i), i.onerror = () => r(new Error(`Failed to load tile texture: ${t}`)), i.src = t;
    });
    return createImageBitmap(e);
  }
  const qm = [
    "webgpu",
    "canvas"
  ];
  function gd(t, e = {}) {
    const n = e.prefer ?? qm;
    for (const r of n) {
      if (r === "webgpu" && typeof navigator < "u" && navigator.gpu) {
        const i = t.getContext("webgpu");
        if (i) return {
          backend: "webgpu",
          renderer: new dl(),
          context: i,
          webglContext: null
        };
      }
      if (r === "webgl") {
        const i = t.getContext("webgl2");
        if (i) return {
          backend: "webgl",
          renderer: new Um(),
          context: i,
          webglContext: i
        };
      }
      if (r === "canvas") {
        const i = t.getContext("2d");
        if (i) return {
          backend: "canvas",
          renderer: new pd(),
          context: i,
          webglContext: null
        };
      }
    }
    return null;
  }
  let vd = X(Rt([])), yd = X(Rt([]));
  function Vm(t) {
    R(yd, t, true);
  }
  function Ym(t) {
    R(vd, t, true);
  }
  function vs() {
    return [
      ...a(yd),
      ...a(vd)
    ].sort((t, e) => (t.zIndex ?? 0) - (e.zIndex ?? 0));
  }
  const jm = [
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
  function Gm(t, e) {
    let n = e.year - t.year;
    n < 0 && (n = 1), n > 9 && (n = 9);
    let r = e.month - t.month + 12 * n;
    r > 11 && (r = 11), (r === 1 || r < 0) && (r = 0);
    const i = [];
    for (let c = 0, u = t.month; c < r; c++, u = (u + 1) % 12) i.push(u);
    const o = [];
    if (r && e.year !== t.year) for (let c = Math.max(t.year, e.year - 10); c < e.year; c++) o.push(c);
    return {
      months: i,
      years: o
    };
  }
  const Uo = {
    fullSpeedScreenPxPerSec: 2400,
    rampMs: 2e3,
    minFactor: 0.15,
    curve: "smoothstep"
  };
  function Xm(t, e) {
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
  function Km(t, e = Uo) {
    if (e.rampMs <= 0) return 1;
    const n = Xm(t / e.rampMs, e.curve);
    return e.minFactor + (1 - e.minFactor) * n;
  }
  const Jm = {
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
  function Qm(t, e, n, r = Uo) {
    const i = Km(e, r), o = r.fullSpeedScreenPxPerSec * i, [c, u] = Jm[t];
    return {
      screenDx: c * o * n,
      screenDy: u * o * n
    };
  }
  function Zm(t, e, n = Uo) {
    let r = 0, i = 0;
    for (const o of Object.keys(t)) {
      const c = t[o];
      if (c == null) continue;
      const u = Qm(o, c, e, n);
      r += u.screenDx, i += u.screenDy;
    }
    return {
      screenDx: r,
      screenDy: i
    };
  }
  function eg(t, e, n, r = 1, i = 1) {
    const o = t.worldTileToScreenRect(e, n, r, i);
    return {
      x: o.x,
      y: o.y,
      w: o.w,
      h: o.h
    };
  }
  const tg = {
    edgePx: 64,
    maxVelocityPxPerSec: 1200,
    ramp: (t) => t * t
  };
  function qs(t, e) {
    return t >= e.edgePx ? 0 : e.ramp(Math.min(1, Math.max(0, (e.edgePx - t) / e.edgePx)));
  }
  function ng(t, e, n, r, i = tg) {
    const o = (qs(n - t, i) - qs(t, i)) * i.maxVelocityPxPerSec, c = (qs(r - e, i) - qs(e, i)) * i.maxVelocityPxPerSec;
    return {
      vx: o,
      vy: c
    };
  }
  class bd {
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
      const r = this.context, i = n.cut ? ++this.cutAsked : 0, o = this.hushes;
      return n.cut && this.stopCut(), this.buffer(e).then((c) => {
        if (!c || n.cut && i !== this.cutAsked || o !== this.hushes) return false;
        const u = r.createBufferSource();
        u.buffer = c, u.playbackRate.value = n.speed ?? 1;
        const f = r.createGain();
        return f.gain.value = Math.max(0, Math.min(1, (n.volume ?? 1) * this.volume)), u.connect(f).connect(r.destination), u.start(), this.sounding.add(u), u.onended = () => this.sounding.delete(u), n.cut && (this.cutSource = u), true;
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
  const fl = "cabinet-voice", Xc = [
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
  ], Kc = [
    ...Xc.map((t) => new RegExp(`^${t} \\((Premium|Enhanced)\\)`)),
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
    ...Xc.map((t) => new RegExp(`^${t}\\b`)),
    /^Microsoft (Zira|Hazel|Susan)\b/
  ], rg = /^(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Deranged|Good News|Hysterical|Jester|Junior|Organ|Pipe Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Ralph|Fred|Grandma|Grandpa|Eddy|Flo|Reed|Rocko|Sandy|Shelley)\b/, Jc = (t) => {
    const e = Kc.findIndex((r) => r.test(t.name)), n = e < 0 ? Kc.length + (rg.test(t.name) ? 1 : 0) : e;
    return (t.localService === false ? 1e3 : 0) + n;
  }, Qc = [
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
  ], hl = "cabinet-voice-you", si = {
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
  }, At = Rt({
    name: "",
    you: "",
    voices: [],
    volume: si.volume.normal,
    rate: si.rate.normal,
    pitch: si.pitch.normal
  });
  let Zc = false;
  function eu() {
    var _a2;
    const t = ((_a2 = globalThis.speechSynthesis) == null ? void 0 : _a2.getVoices()) ?? [];
    At.voices = t.filter((e) => /^en\b/i.test(e.lang)).sort((e, n) => Jc(e) - Jc(n) || e.name.localeCompare(n.name));
  }
  function Hr() {
    if (!(Zc || typeof window > "u" || !globalThis.speechSynthesis)) {
      Zc = true, At.name = localStorage.getItem(fl) ?? "", At.you = localStorage.getItem(hl) ?? "";
      for (const [t, e] of Object.entries(si)) {
        const n = Number(localStorage.getItem(e.key) ?? NaN);
        At[t] = Number.isFinite(n) ? Math.min(e.max, Math.max(e.min, n)) : e.normal;
      }
      eu(), speechSynthesis.addEventListener("voiceschanged", eu);
    }
  }
  function tu(t, e) {
    const n = si[t];
    At[t] = Math.min(n.max, Math.max(n.min, e)), At[t] === n.normal ? localStorage.removeItem(n.key) : localStorage.setItem(n.key, String(At[t]));
  }
  function ig() {
    return Hr(), {
      volume: At.volume,
      rate: At.rate,
      pitch: At.pitch
    };
  }
  function sg(t) {
    At.name = t, t ? localStorage.setItem(fl, t) : localStorage.removeItem(fl);
  }
  function pl() {
    return Hr(), At.voices.find((t) => t.name === At.name) ?? At.voices[0] ?? null;
  }
  function nu() {
    return Hr(), At.voices.find((t) => t.localService !== false) ?? null;
  }
  const og = () => {
    var _a2;
    return ((_a2 = At.voices[0]) == null ? void 0 : _a2.name) ?? "";
  }, ag = () => {
    var _a2;
    return ((_a2 = wd()) == null ? void 0 : _a2.name) ?? "";
  };
  function lg(t) {
    At.you = t, t ? localStorage.setItem(hl, t) : localStorage.removeItem(hl);
  }
  function wd() {
    var _a2;
    Hr();
    const t = (_a2 = pl()) == null ? void 0 : _a2.name, e = At.voices.filter((r) => r.name !== t), n = (r) => {
      const i = Qc.findIndex((o) => o.test(r.name));
      return i < 0 ? Qc.length : i;
    };
    return [
      ...e
    ].sort((r, i) => n(r) - n(i))[0] ?? pl();
  }
  function cg() {
    return Hr(), At.voices.find((t) => t.name === At.you) ?? wd();
  }
  function ys(t, e = pl()) {
    const n = new SpeechSynthesisUtterance(t);
    return e && (n.voice = e, n.lang = e.lang), Object.assign(n, ig()), n;
  }
  const ug = (t) => ys(t, cg()), jl = [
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
  ], Gl = jl.flatMap((t) => t.tools), xs = Object.fromEntries(Gl.map((t) => [
    t.id,
    t
  ])), dg = Object.fromEntries(Gl.filter((t) => t.shortcut && !t.disabled).map((t) => [
    t.shortcut.toLowerCase(),
    t.id
  ]));
  function Xl(t) {
    return "$" + t.cost.toLocaleString("en-US");
  }
  function kd(t) {
    return `${t.label} ${Xl(t)}`;
  }
  function fg(t, e) {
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
  const Sd = {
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
  }, hg = {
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
  function pg(t, e, n, r) {
    const i = hg[t];
    if (!i) return false;
    const o = So(e, n, t);
    for (let c = o.y; c < o.y + o.h; c++) for (let u = o.x; u < o.x + o.w; u++) {
      const f = r(u, c);
      if (f !== null && f >= i[0] && f <= i[1]) return true;
    }
    return false;
  }
  const mg = (t) => Sd[t] ?? 1;
  function So(t, e, n) {
    const r = Sd[n];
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
  function gg(t, e, n = false) {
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
  function vg(t, e, n, r, i = false) {
    const o = typeof e == "number" ? e : e.value, c = t.ToolResult;
    if (i && o !== c.TOOLRESULT_NO_MONEY.value) return null;
    if (o === c.TOOLRESULT_NO_MONEY.value) return "Not enough money";
    if (o === c.TOOLRESULT_NEED_BULLDOZE.value) return "Bulldoze first";
    if (o !== c.TOOLRESULT_FAILED.value || n === "query") return null;
    if (n === "bulldoze") {
      const u = t.Tiles;
      return r === void 0 || r === u.DIRT.value ? null : r >= u.WATER_LOW.value && r <= u.WATER_HIGH.value ? "Can't bulldoze water" : null;
    }
    return "Can't build here";
  }
  const _d = "micropolis-sound";
  function yg() {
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
      const e = JSON.parse(((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(_d)) ?? "{}");
      return typeof e.speakPies == "boolean" && e.speech === void 0 && (e.speech = e.speakPies), delete e.speakPies, {
        ...t,
        ...e
      };
    } catch {
      return t;
    }
  }
  const zt = Rt(yg()), qn = new bd((t) => zn(`/sounds/${t}.mp3`)), Fi = new bd((t) => zn(`/sounds/${t}.mp3`)), bg = {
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
  }, wg = {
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
  function kg(t) {
    return wg[t] ?? null;
  }
  const Kl = (t) => `tools.${t}.label`;
  function Sg(t) {
    return typeof t.action == "string" && t.action in xs ? Kl(t.action) : t.submenu && t.label ? `pies.${t.label.toLowerCase()}.label` : null;
  }
  const mr = Rt({
    last: ""
  });
  function _g() {
    if (!zt.speech) {
      mr.last = "Speech is off";
      return;
    }
    if (zt.speechSource === "synth" && !globalThis.speechSynthesis) {
      mr.last = "This browser has no speech synthesizer";
      return;
    }
    mr.last = "Trying\u2026", Tr = {
      token: "",
      at: 0,
      heard: false
    }, Jl(Kl("road"), "Road"), setTimeout(() => {
      mr.last === "Trying\u2026" && (mr.last = "Nothing started in two seconds: the synthesizer may be stuck. Reloading the page usually frees it.");
    }, 2e3);
  }
  let Tr = {
    token: "",
    at: 0,
    heard: false
  };
  const xg = 2e3;
  function Jl(t, e, n = 1) {
    if (!zt.speech || !e) return;
    Fi.stopCut();
    const r = {
      token: t ?? e,
      at: performance.now(),
      heard: false
    };
    Tr = r;
    const i = zt.speechSource === "custom" && t ? kg(t) : null;
    if (!i) return ml(e, n, r);
    xd(), Fi.play(i, {
      cut: true,
      volume: At.volume * n
    }).then((o) => {
      Tr === r && (o ? (r.heard = true, mr.last = `Recording said "${e}"`) : ml(e, n, r));
    });
  }
  function xd() {
    const t = globalThis.speechSynthesis;
    return !t || !(t.speaking || t.pending) ? false : (t.cancel(), true);
  }
  function ml(t, e, n) {
    const r = globalThis.speechSynthesis;
    if (!r) return;
    const i = (o = false) => {
      if (Tr !== n) return;
      const c = o ? ys(t, nu() ?? void 0) : ys(t);
      c.onend = () => {
      }, c.volume *= e, c.onstart = () => {
        n.heard = true, mr.last = `Synthesizer said "${t}"${c.voice ? ` (${c.voice.name})` : ""}`;
      }, c.onerror = (u) => {
        u.error !== "interrupted" && u.error !== "canceled" && (mr.last = `Synthesizer could not say "${t}": ${u.error}`);
      }, r.paused && r.resume(), r.speak(c), !o && c.voice && c.voice.localService === false && nu() && setTimeout(() => {
        Tr !== n || n.heard || (r.cancel(), setTimeout(() => i(true), 30));
      }, 1e3);
    };
    xd() ? setTimeout(() => i(), 30) : i();
  }
  function Td() {
    var _a2;
    qn.enabled = zt.effects, qn.volume = zt.volume, Fi.enabled = zt.speech;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem(_d, JSON.stringify(zt));
    } catch {
    }
  }
  function jr(t) {
    var _a2;
    Object.assign(zt, t), Td(), (t.speech === false || t.speechSource) && ((_a2 = globalThis.speechSynthesis) == null ? void 0 : _a2.cancel(), Fi.stopCut());
  }
  function Tg() {
    Td(), Hr();
    const t = () => {
      qn.unlock(), Fi.unlock();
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
  function Eg(t) {
    const e = bg[t];
    e && qn.play(e[0], {
      speed: e[1] / 100
    });
  }
  function Ag(t) {
    var _a2;
    const e = Kl(t);
    Tr.token === e && Tr.heard && performance.now() - Tr.at < xg || Jl(e, ((_a2 = xs[t]) == null ? void 0 : _a2.label) ?? t);
  }
  const ru = 0.6, Pg = 1.8;
  function Ed() {
    if (!zt.sorry) {
      qn.play("bop", {
        volume: 0.5,
        speed: 0.6
      });
      return;
    }
    const t = ru * (Pg / ru) ** Math.random();
    qn.play("Sorry", {
      speed: t
    });
  }
  function _o(t) {
    if (!t) return;
    if (!zt.speech) {
      qn.play("woosh", {
        volume: 0.4
      });
      return;
    }
    const e = t.label ?? "";
    Jl(Sg(t), t.submenu && e ? `${e}?` : e, t.disabled ? zt.disabledVolume : 1);
  }
  function Mg() {
    const t = {
      token: "thanks",
      at: performance.now(),
      heard: false
    };
    Tr = t, Fi.stopCut(), ml("Thank you!", 1, t);
  }
  function Cg() {
    qn.play("bop", {
      volume: 0.8,
      speed: 0.7
    });
  }
  function xo() {
    qn.play("bop", {
      volume: 0.6
    });
  }
  function To() {
    qn.play("oop", {
      volume: 0.8
    });
  }
  function Rg(t) {
    t <= 0.02 || qn.play("ExplosionLow", {
      volume: Math.min(1, t),
      speed: 0.55 + 0.25 * t
    });
  }
  function Ig() {
    qn.stopAll();
  }
  function Lg(t, e, n = 1) {
    const [r, i] = t, [o, c] = e, u = o - r, f = c - i;
    if (u === 0 && f === 0) return [];
    const h = [];
    if (n <= 1) {
      let g = r, m = i;
      const k = Math.sign(u), x = Math.sign(f), b = Math.abs(u), A = Math.abs(f);
      let L = 0, _ = 0;
      for (; L < b || _ < A; ) _ >= A || L < b && (L + 0.5) / b < (_ + 0.5) / A ? (g += k, L++) : (m += x, _++), h.push([
        g,
        m
      ]);
      return h;
    }
    const v = Math.ceil(Math.max(Math.abs(u), Math.abs(f)) / n);
    for (let g = 1; g <= v; g++) {
      const m = g / v, k = [
        Math.round(r + u * m),
        Math.round(i + f * m)
      ], x = h[h.length - 1];
      (!x || x[0] !== k[0] || x[1] !== k[1]) && h.push(k);
    }
    return h;
  }
  const Ql = "smoke-puff", Og = 1, Fg = "airplane", Dg = 3, Ng = "x11-sprite-plane.png", Ug = 48, Bg = 48, $g = {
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
  }, Wg = [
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
  ], zg = {
    schema_version: Og,
    id: Fg,
    engineType: Dg,
    sheet: Ng,
    frameWidth: Ug,
    frameHeight: Bg,
    defaultMeasurements: $g,
    frames: Wg
  }, Hg = 1, qg = "helicopter", Vg = 2, Yg = "x11-sprite-chopper.png", jg = 32, Gg = 32, Xg = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: -8
    }
  }, Kg = [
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
  ], Jg = {
    schema_version: Hg,
    id: qg,
    engineType: Vg,
    sheet: Yg,
    frameWidth: jg,
    frameHeight: Gg,
    defaultMeasurements: Xg,
    frames: Kg
  }, Qg = 1, Zg = "train", ev = 1, tv = "x11-sprite-train.png", nv = 32, rv = 32, iv = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: -8
    }
  }, sv = [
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
  ], ov = {
    schema_version: Qg,
    id: Zg,
    engineType: ev,
    sheet: tv,
    frameWidth: nv,
    frameHeight: rv,
    defaultMeasurements: iv,
    frames: sv
  }, av = 1, lv = "ship", cv = 4, uv = "x11-sprite-ship.png", dv = 48, fv = 48, hv = {
    hotspot: {
      kind: "attachment",
      x: 48,
      y: 0
    }
  }, pv = [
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
  ], mv = {
    schema_version: av,
    id: lv,
    engineType: cv,
    sheet: uv,
    frameWidth: dv,
    frameHeight: fv,
    defaultMeasurements: hv,
    frames: pv
  }, gv = 1, vv = "monster", yv = 5, bv = "x11-sprite-monster.png", wv = 48, kv = 48, Sv = {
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
  ], xv = {
    schema_version: gv,
    id: vv,
    engineType: yv,
    sheet: bv,
    frameWidth: wv,
    frameHeight: kv,
    defaultMeasurements: Sv,
    frames: _v
  }, Tv = 1, Ev = "tornado", Av = 6, Pv = "x11-sprite-tornado.png", Mv = 48, Cv = 48, Rv = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 36
    }
  }, Iv = [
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
  ], Lv = {
    schema_version: Tv,
    id: Ev,
    engineType: Av,
    sheet: Pv,
    frameWidth: Mv,
    frameHeight: Cv,
    defaultMeasurements: Rv,
    frames: Iv
  }, Ov = 1, Fv = "explosion", Dv = 7, Nv = "x11-sprite-explode.png", Uv = 48, Bv = 48, $v = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 16
    }
  }, Wv = [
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
  ], zv = {
    schema_version: Ov,
    id: Fv,
    engineType: Dv,
    sheet: Nv,
    frameWidth: Uv,
    frameHeight: Bv,
    defaultMeasurements: $v,
    frames: Wv
  }, Hv = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAhAAAAAwCAYAAABAM0OWAAAOXElEQVR42u1d7XXjKhAd3tkmsg2kDEtlpAGnDKQynAZchlAZbiApg/cjHi3GfAgJoUGee05Odp3EBsTM3LnAAMBgMBgMBoORCMFDwGDkwzAMuus6aJpmek0pBUqN0DSnp9e7roO2bdkOGQwGw8TpdNI8CoxXgvZASqmHYXh6fRgGthEGg1El/tuaPDCJYLwSlFLO103lgXH8xAm/eDQYjBWZGGdY7FBiONoccSkNtgIxDEPVtsF2Hbd3rbU+nU5aSsljxWCkOtBXD5xSygdHwgTCP1eOGJBchKF24nD0Z5aLQGittZFHMYlgMFIczD1Y6mEYXtJ4pJST80BHwgTC7WiPHIyQMKACcTRixHM6njwwiWAwFmYor0ggTPKAZIqdh588HJlAYD+P1D97iYZJhNsHoO0ziWAwEh3M+fz9kgTCRR5eVYV5dfIAAHA+fx+yj0wi5pMIe6yO6gseOgmgD9OfA/RlK2x2CuPr6+9LOoyu6wDg3278rutAKQV93/NZfwDQGrTvpMKRHKmLNB5pGcOGUgq0pulo9VNsK4O+74VSCq7X94fTOV3XQS4SQSnAoe9DQ68dU38084fiBOJ8/qbv6Cf724Y8oOMoSR4oZwG/Wap+cDRKqUMXUjoqkW7bVthBEUDTPLZtmPhDkCtEIt7eLtC2bTYSYSoaEyvX+0c5+6gyhTbl7A+rJqxAPE7uyf7WSeku8tC2Lby9XYorD1SzgNPppE1VprQj3ws1EOkcc86c/5RIhB3E9ggKfd8LKeUqJQL3UQ3DoH19qD1gk48XrJqUAfU9EDoAbO9cJ2jvecC+79VnVw0CCuTBN9ZHlPT1r/lqKaU290BIKQ+1nupa36e2J4JS5c+7T5i9JwKPfvuqmFLbV+Fr41Hmdy1trn3cscgM6U2UZuCPEQmfM3SRB7gHDkpGTM2p2DURco4XBcOx9kA8zKc9A1jOsTE3CPqIxN7kkGKbkFT6SEQKaaC2Cdk8fXcEAmHHiBo2Ch9i7Gs5hZFioDaZoKY8UMwC7LaYioNZrU9Kqa26GasNnooDshWIvTPxNW0w3wPH2rQJF5HYmzCZ7aASbENKRCyxoXyXiq/ttZ7QoajyzCX2VY99DQpEKonwGTkV5YFqFhCqvmiSCBzbpe19eo4ElgpcCsQujtDyhUuCjusZ+dQ5ChU3fctmVHxRSIlI8UUl7HQtgdhzOXdNn+z+GAUSmfSwAhGf+D5joKg81JoFuArtpBIAqmuvVBSItZkrEpCaJN2QTVNqo0+JmIOt7HBpwA0lY3vM/bVF3Hx32uzRj7lEqMZll+oJhM/JziEPVJSHWD9qUoFSlAifs6UUICgtYaTOCV9Qo7z5FR3uVnaQU2FZokRsMY9s37bGjqnsPcE+remPa0mudFBO6Yfd5hpUkyfjNe/BSD3VQDVr2VJ5yO2QfBknxWdgr1GnOMlQxkNlPlHbA7FkrFzkgfImrZAdr7WxnOvLVpXaWSRiq0CcgyBSOykSIEX/Nv7e/50yj0rHs1QCUXLc/+QkDk3TAH59fv4AwG36+b0io1ZKwTiOJAsH9X0vmqZ5Omdtn3MH+K3zIKWEpmlAKaXX9AmrVeIEWFNYyXdGHJ/LOI6kxhzH9j6OU/vv4619dTSklN7z8JQqXX59/YXLZf84a46tayxD42wX/rKeEbkExtXPUP/X2NpaezLbdL2+A8Dj+Nq+Z4eia3oYhn/tbVtQw+BsR2yMS9ul+XlN0zh9q7r3zRecXW1GXwozl1m7rlsV88w23PsA5jOZ016llPbZ65r2/cllsMagTo7z42NwDjxlItG2rTCLtbjIw/X6PpGHXI6oRMDIQXa2IG0AoLu+h0brWSQiVExnKyertdZIdOzPM0mQ/frPz2eQ+Pj+3vyZEELknte2A2ma5sm5esmDENBJSbI8u+2HctpYaN6tsXv8rtQF2raHYRjA5X+2HG878BgBF9YGXHOeQcLepvWBd5zGDhOU3M8wJU4u7Qu2Hcc2JPwtTaqGYdBLxvvPmgFxEQfEbwW+W9DIqRKJtm0Fyj4h5WGLzN7HlHOQEqoqRN/3AqTUnScLM0lEzAFsmeW4GLwvG8fXbQXCtpdQNp/b0YUyRHveucjD9foOTQNkyYNPfZg7P4Zh0Jhhm76gRFvnKBHbZuvjkxL4e7/JvurZ0sD2O6Yn6LrnMS6phLRtC6fTaRWJwOfRNM2kVqMKYRI8+/+u111/syYeJBOIueuePgXC838NAFkyrS0Chk95ML9vmdmbbD8kIc6RESmqEEgi+r4HKaW+Xj+dJCIWVE2WvjV842y/7itl7fr7LWR21/iESIRNnE3y8PZ2ASHKEIfT6aSXBs3QHLg7Yq8PUx5p2EVc1841nz/0KREQWNJbn7j8C7aWX9sriZsC79Lga5J1s4z++/sVvr7+TraJ1y6cz9/T6ymv+X7ncnmD0+k0EcA1CgQ+i3EcRdM0WkoJSimQUj7MR58yju1A0uAgGNsuYaRumAopELHP2JtI+O62cJGHHJliQD4UPgcX2lATM/pUKTGHnJhCJKQEJ4mIBZRN1SwhHurLh4KwTaRdeyBmy+wZTWEcR6GUimbpPvJQQnVA4uBa0tkDWmttElMzO1dqXPx45syfmBqXl0A0ziW49/frNI/NgLsmsPrew/xuBjycuxlIifjt60X/Bt4L+vv7b1wAX//n62/3RPhmJMQ3uN1O8PFh/+zxd5S6TX3ItQfiHh8fSIAZJ1wbJo0Yln3eRN9QA+glF3OYnTQlmBSHLWa0rwR5QAfqIg+m011q2FqD7jr5JB8mj9mGQPmsFJG4b+x7yMJiROK+PLNp21KJ9OfnD1wubw/Z/9xnugWRNi81c81hx02pIAstWeDOdhyncRyBwkGP0HgtmW9IkkLzwNj34LSBvu+F1lrnmiOuJau2bQXu/VlDiubYbizor+mTY1/UtDE0pOiGNmqX8oNmsjhnLPB3TeVly7bGFQjLgNOk21v097zvqXXW7CsWFIQQIqQ8zMkcli4N+OTDHDIpFTlxmRIhdWxn+lzVJZ8Q8TspU5byUk9hbK3AuezNRR5wya7UfodxHIVNIpCExTLWOVnt3O92xn27dQ+b8SzCujrbdz0fHHOfDaCCqAF07kTLDLh2thtZQo2qWyVPkYSWNM12+trkShi3Dsg5xsxu767L1XohwKoDkVoyutQZc1eVPV+dh63OObvOYGPdhvP5W5/P3xoAnv699vuc38Hz7mabSqpBc8/I71VjIXbxkV0HwlWYZq9z5ZEiUdoY/+KwL+qa82XO09AX9mvOl92mHHMu5EdcS5Nzik3lmMe+mglzS8TXcGPo2udUW1Xlrf1KfAlj4fG1z88f+Pi4PWSHexxfmyNH+45qutZ9tzhC6JMPzZ8vYZ85pcTS2QOOM2YRPz+f8PFx8y5nlFi+iDlg16kkIQTo+/FUcwkD/79HhmAuY/iUB3PJrvSzX9OvOftkfIrKnFMYZrBesmwZ8h+h95NS6pgNrPGXJmlY+qxNm3X59BrmUMwvl1Yf1rZ5b7+4uBNA/DKtNRUmc1e6i5WRfbgyOVA5Dd9rTqZWE/OPVeujVOnUViRcCsTe7cU2hpQH+5puyqWr59pmrB+YYYdU0LWVKNcorqGqrRSqglK7CyNXjKipD3Ypa6gRpuRGmUC4yEOqMedYeoldZGNLiKHPqF1GDJXiDkm5FLNhLOm+11JFyjibxNkmDzU5UN89GDmJ0Jr3WmOTUsrJ/lOeTanbUUO2W2scq+1iqurJAwUFYo7BeMlDwuVYuS5yymngsQttKBtBjPzElAiK/aFyF0aMPPiUB8q3WZZSCLfKaJe0x/ZbthIXyka37n9tNwGn+qPa2lw1gdhLgXAZjG00pnxrG1lqW6ldJV2rjJh6pXoNSgRFArFEeahNxdr6Ns7FBMLiEEuDublkYauXoWe4NXmi5gtzJaI19WOy78Q6P6xARCayy7gMmRmy7qre8eHVdhvnHOWhViUCM3sqBGKt8lCTLB0ipHu2a4t5in4s9PxK2L5P/ayZQFSfzbMCsdyofI4Pg2lOo8p5pCqHg6ola0wJWLiHAJ8bdSWCkgIRUh7MIJRy5JoyifDZP4W5sYWPMFWXvdbuXfOm9jjGBKKwYdjZobn7fG8nYi5bbGFUFCZaTeuQc3bM26QhpHZRCxRUFIiQ8hDKaOeQCcrLGUfa0JcawPGZl7T7oxEICoryaxGI3/qR2qVA7PUQkETEjkoe0YlQNuS5xCFV8aIU3CgoEDHlYY79zCES1G2htuOoeey+rM+15xpHRMZiBcImEPvufoaXyURqWofMmSFSVCL2ViBSlYejkNPQHHsVArGH4khlHxijHP7b6o3x9jUKEAIElUupSsGqhkiyEpkQQuB9J+KOpdXq7ndnwPX6/lD/vus62JNE+K7zLkEect9t0bYtPiYxGRbRufVKsKtb7lV9UJjY4SJExoEIxF6O04f7PeoPRnbkpYxaIO5+J8d79X0v3t4u0LYtGRKxB5H2lEbPeiV3LUHCnlsULqfbOnGornQxg+EgEEWqn6UiVvWxdvA6JJ09EXvsgVi75+GIiJWnPoICcfS9XYwXUyButw+SHR7HURw5C3m4TOhF1WVUIjAj2zP7vFzein6e2Ufse07loUaIJ3X9WGjbVtR4WRWDEWTFFDZQhtrHT+n4SoRxZLd4MS37s7dWAVBdA4CpsNArKw8MBmNzcr6N48Tsx876mCUzSpMIzMZRnSm1Rox2YKogW342kiO8dhgAXlp5YDAYlakOrkIz9nlszv4ZpYHFkUofbyu532avPjIYDEZ28uC6rOoVijkxGBzUGQzG0ZFtE6WvzsLRj00xGCHgkgUfrWMwGEfDn1xvhOuu9q53pUZoGvX0+sNpAQbjBUgEg8FgMBgMBoPBYLw0/gcTjWyen08+0AAAAABJRU5ErkJggg==", qv = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAAgCAYAAAD9qabkAAAHjklEQVR42u1d7XXzKgwWPVkiXcb2GO8C6RiYMZIF7hg4y6Rj6P5IlCgEgzBg0zack1O3tUGgr0cSJgoWNARA398VgIJ3+7MNEVCptwz8TuYCIH1y7nm339u01m++/7C2kyq/xLvze6TP5BqlNxJ5t7/ojCU6WH2wms/+dSSC2D7t1lrUWiP9/Ak0/wYUnqsfvH2U8Pwha1RSCYke+oTGpc8aRoAveinjoxSonwSpjTFqHHWzhqo1/ubIfkznUmT/I0f5tdYYE9JSSrjUGNUyAlwQ+KK7DMgRFmOMatmrDsOg+r5vHqVM0/SSn4it6xr8bVb2JQ/drCoCAEo81dahRGkkssYz5LlC6zvnndb0UETnWsYqZb4UnlCoElvPNfnbrOzHHrgtIHZddzcCt+viE9lacbcyZK7QcuWSKvlahiAXYtfM/fA8hdTzt5LzWkP2P1LgBi0iwb7z+T8AuIiEYQkcKV1JyA0H1sqJ8DWcpgmstff6ujQPwuPBmt4JAbAfhqqJ19zcT9/3MAyD0loH9ym0lPNaS/Z3KZ1M0/T0e9f9g/P5HLxnDe8zDIO60vNAIefzWdUQwlKMCPU1DINyDam1FvthgJxYsAT9XIioP86DuXu2in+n23peNykZ1QJ/c5tPzl0eVIEdWmvsug6pWWuRx1hd12EsXi0Jf2gsRHwKR2IhyRIksnVshwBorUVE3AyixuLsliA1yaakjxb4K33elXOeg1uS29ilEnazOAgAMI4jPIcEZ9X3/SqJIK01TtMEpBBXJHIBgM9VEUho0Ql6lkIfFuA+Z6WUcukwxkRDgqXeKfbcOI5gjCk2pvQZ37x5qJrrkamKMNdia14X9TzknfQhJAeitYghAPK45HXJ60usUCkE4NKBiDQ+AlyKIgDJve5YsYRoSt/uPXfPdmuHwwUlxqgmApIgk9Jr7s73cLjck30+emLJw9I8roV8Hgjgcvf+HIVn66BE8a67vp5DAFqQ2gbApcE1RAwaifpGhPviudcSmrkBcg1SbJ/EUnhK684NgWT9ayjj4XC508GNUc64KeEfd0Bzyh/qMybvvo/r9EobgdhzZASIlq7rxHro9p0cAnRdhwT9XbgLlUtOBG84DRye8U0pPjjqhUUKFADd+4BPoccPhwsej/sXCOxAwyR4npqMpbnS9TRNMI4jGmNUqfEkUHS/PwLAdfzjsYfTqX6CjMsBrUPpDUm3MfjvXjkjRfv+/oLT6VPFkBIleXP576OF66FUDlQK46lDsrBECP0MDZrK+ND97vjuwhhjVCgrOte3r4TZDwNM1opoJiMwjiMMw+DGaC/xYmxN5v5/OFxwvz8+Md+97vs+GJ9K+CHdDcqV0M1NpPYZ+z/FuqG5f319e5XR17fvb8/Kf+WhtfaJv6FGcsf75rmEmFLGSvHXqgaizyDExnD7/kixPNSpj8kPz2mqvolHMNOdNDdGWutFJRHezzAMivrg1y00Em4f4+majGDNxKcPZpJg1niPwVqLxhjFDY7PEMQ8ce1GoYh77dK7pNF+hpAB5HoSaztotM3BxeNx7xX8aZrgfD5HYU/IutLizSk7/Z088NzzD/rmvX8u/OXQv+97cEMiX6WgJPwPJcFC/8sJA0j4aa25R3ZDgZwwiCHZOw9preeaD3UgwIsjkhjG2BoRfUoppbVGmj/Rd70+ini6W8qkr69vOB6vg35/f8Ejjl4GJXNiIanySwQsxQNzhrqwlMeMJVGRE2ah61GoHNd1XVUDTeVg3/g1y8G+3A7RQGOXyIHQOs+FemR8JEYWEZDelBxHAwAa6XrpCUpcDqZpQu4QaE2kebDF2UiqBNTIhPqedSsPa5TAErKyIg+YQoe0IsNLQVCoFJoyNmWiqcX4sbQk5yuB8bZkXKk81OJx7rNuKdTdpBfrc5cDRUpkkaXjIyLy+PxmB5PgXg0kwiApOl4JS20ECnkAbvmvFn/9zVDrt08AuIAxn0+b0ZZ4/piM8+Sdj8fSZFupEDiEBE6nT0VVGNKXe9Iwh55QTX4OAZR+k8ln0WpY1NpzSe1T+GYmOHsgggigBPqYq7/TnoS6COAxv5Sk45K9AFvLTJbc3pBAEVrm3vbiSln6jTDajJM7iZ98nkDq24MEx3N3QkpCAM/r4Cg9w2Dp2L75SRxDzphbO4xc2ecbx3Id6Yui13oNlASIE7z1QQ1bGJKtvFPoHuLHc0x+eTIAISFbUxlLzXlLfpWQfb5dmCP3jyXE8PeuJ2tB8m56quenOjYvvUiPYXKPcypF1xbnCdQ6VzFn3Ne8xid03T8AAHjN06SP3+Kc18h5SWhLORSUaEG8liN5xSY7N8XheS3P71qrLZBIDWv8m9AHzz2UgOIteOSWjgRLkXtJ2FZMX30QvVTMz8cIGYAt2xbHk2+RB5EagVrnQm6V+/mNx88XPbPR9dS1lLRF5d8SifwV9NGSR27hWPDSektt8VZgvqOpZmtpD34oPltzLOmRW3RfLn2t7AeJzbnkUWRb8bd2o6Pms7/D8f09cG2jj1Zq27W/k+H9fZR5bfdegp/dWkQftTzxb/TIDcjP8oTC+6ug3+jjraA/u/0P+rggDXgUNLkAAAAASUVORK5CYII=", Vv = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKAAAAAgCAYAAACVf3P1AAACr0lEQVR42u1bUXKEIAxNOnsv4GTRkwEnoz8bG6nbKqgLbN5Mp2tbnUieL3nBAigUCoVCoXgDsOZk732Sx8451CVV3ALvfUopJQBIAJCMMctnXR3FLeRjAubIlVGheIVH6YkhBCajKOgIkNJwD1v+s5ZbDY7XOVfdYjWdFP4yxgyrgHmb0fr9ycok4255jb9q1G+apqHbDGstWGvBGLNSeWsttEZCjhfwt+gRUbMkfNReYGQSokhm4tbi+Z1J2EI5Xsgn4usFX0q+PxP7S/UlWlDCFfk2ckNEY5oQeaNbybnSBJTiiFqFEMBaC0QE1loIIWze6zuVsHfyVZsQY8yVJmRzxFODow25MSZ57xMRLfeaN/rvMiav4uBYiWj5PGwJvqoMczKXJxgrxUWcfyQhMUacpglYZVgBt1TnznL8n/JJFY8x4rAEvJp88zyf01g/z1+52YMkZPJxCX5XT/gX+TgmbhlaJ1+zCggAP+Q7ETHG0vOaUMKRlK8bF4yIi/LwXK7kGCvLeIwRpRG5Wwn3Kh/H2oufaHYO6L0H5xwQ0SrhkmBHjrmfrHHs8zwjAKTcFV/tjvcqn4ixG2DpguSLnZeA0oXna18x2jmrNBFRyokuS/RZa7FH+eTveiNfcQmW5DhbAZ1zKBPGSZbJ/i+2rb8/sy+a5xll8l/2hPXbdpvbayMoX7UC3DAHbB5754RQ9kLA5hy0tzlfty64B+xxx1vlc0/Z5W1Aub49u917XDDix5JQki/GCIhY7bx5Fppfq6c53yUElE/188XHZ9H4zBehpRKGEFYvMcQYiwbg+TrLfd1RyFftglfkg9XuxUf+c5J0x7Vkyftoec2RDEcxAXlBeMditXX2oQRkY5KrY80IRhJwRKeLNU/7qxEFKBR3uWAln0KhUCgUCoVCoTiCb0mdhBMUJkvTAAAAAElFTkSuQmCC", Yv = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAYAAAAAwCAYAAAAYeq1+AAANKElEQVR42u1d25Xbug6FvPKbAq4bSAPzL00Bp4BpYBpIAbIKSAPTQAo4Bcj6nwbSgG8BKQDnw6YMQSBFUnx5TKzlNY7lyHxsABsgSAFUqVKlSpUqVapUqVKlSpUqVapUqVKlyrPKBesY1PGrsl/w9qpSpRo+q++UYjyrEa9jsdP4f/bv+Nm/P6sTcOh3CMNRpUqVSn7t5BC7823bzv+g759h4tu2xc/+HT77d7ADwbHZNvq671T29Tjt3duXlGNRCcdO8kv1v7ixjOYA8NbZX90P+Hn+A+r9E0QBs+G/9TeA8imj/+jKuKf91PGlGIe9vzG3F9evvU48Jgng/fb5rUfFqdTuMH0xO4J84/Ut1o0pavYbwtJBc2xUtEP7+vP8Z2ffufKZlPGC5UcHodqXop+7fwOV4nN5GT6QqcgXm6NHjVKldlPy5d8vZQsUHm4YuJlKft90uhwlAlDsX0r5fI000ColMzN+Fe1Qx0c/i9eWZ00NlRe9mPC/TwdqOibNfErX/PSLZT/mz+TUcHpdjuIAGmIAqfEjjBgfGzCLCULK8iTGP01T4hC9dEMRMgceq6/+qZBmI/K114EQ6ZhUqY+SMedq0MONs6T7FBdLJ6BLc16ipYyCOwBkwKadfexU0BoU4zjiOI5Gzx+e/dsY/EdIBYVaD4jVV7/7YlByk2oeTamPkG3N5SS22ha3XSZb8Ld7g3EcYRxHtMd4ONJ3yGsIHiWkVe28t7fvewQAOJ/P8Ld703p5xQAwGcBTsOPgSskXSquUrY+W81UKMdnSiTjtQhYFcAL8t3uD8/kMyo4om+I3P359+FaQEShEAUxs6PqXGv+u625/3+D7+ffif70MHzQtkIHN6RaXUi0yWf3OIoX28/wHpmlClk3xvXdWkYjBLAQbgcYxuj62bYvTNK0WtvWL2jnmRxqrFBHjWm46j8oW0HFTxl/ZDwCA0+kEAIDDMDR2RI/rsu69sY3hU0DNPUWi/d7r62tTrhLr26WM/+l0UhNGnEA3OwFq/DGpAyjVUIrtQKlKhhrPK05y9tFNqSj+27adMaLXgbLxDnddRgBYkRxGdjLotI7UlIF7igeAa85fMv4rfqB1AsGdVNiJ8FOA4tkcMiew+kLXdaAU5GXN7gqNdNwZQ0BjYzT+VEFSKUNohVfVPgobbkpejk70fY8SydE7gSom+6GIMWX+1E6ez2e+eNw46pb1d6JFAH3fwzAM0LatpwKkZj7awZtL+qZpAuwBmuHuBNTkqcnkq/5u7D+X0mf53dW+CV1oXAZW/BifhP9hGAokBjIGaF56ywmkdQCp05n+7UQ4ioOiw4ayMcrmhMGKPE6HsBMigpzmt1bvpf+bTuxyg2wiFv3jxp9GB1fjf/Fsj9OYbC3KbVyX1griCx9Tg/EHfdsfqzae6QXmNk4G/CNc89ELZqrmhq9vvDitaYRo83JdLqw++Nk8nU43AA0KGYRpmiScL/Qj3J4R2b41YSbkfnMTAxqGYWEg07I673THPJDKM9N+hWH+Vh4bpRBShYsKKOq9GvOt6xkjssVO2Q3jb8mG8q8FbOFfYHclslfkY071lkcCzPg7pLX2zZdUNUPxQvVStd90ves6eH19tbCRLu2+f5djg2OEpn6ordlvq/XtDRABaBdLxYnhXi4dk3OvBOj7fj7Mbsv4r5k/7Dy/536WDD1UjufNFWCmaZrfn7tp5Zh012lEdlvoQ0hYlvkyfMC/8L9FOZwuWthmQzFTAW740eHfnrXljWyo8Ue25KWMP2f+6GwrnEjY/GrbFtWiNM0mKAfL8W57XZErqmtt2xId8Nmpu8i3GyOBrutmjDfDfdz7vrcoEfXLLEStAtKlT1SnZMYZisWFYxfUM9szf5/fX7N+aaFUhd+qDRTYCjy0rVvXKbMDWFd63EozY2AGKU54OwAATjBwJpSZNZtzzxL+KU7CMrtoOrKKeqlDo07ab7HSLQqR1ol4O6iD5VhX65Gm6yb8E0fXhBhn20hAs0YQFC/fchjaK6iGyCzOK9RECigODBr+UuavwLVk/j798KvI6fteHE8a3pqu6xbplfH/1f0AuJ9rhKFSF7R4XAGet0kxIWU0EQBOfY/5KmiOzvNLjSTrT+YFf3nRlxIG7nyFCpXVXO6Fheuhijy6om3mxl+6Hl+W43yLBGYnoNrIsa8pHsCQDjdJCoiyO8aAEoW89safpnwocLquE5m/bPyTtNeYcuAMf+u6TiRFtH++gVl4SEzTVWqc27adjSb2iwF2WNROLybDwhl12nTo5qLp3EYaKVoYf4ecuF4HTYcquo61+nzrehqnq8c+tTM0HaRLXxF7uhsnh9Adk7yyZGTW+dxQSuuvPKZqHxpymnP+sRXYrAht284vPu6666a9GjpnEEps86LUIPGFPMhSTWOeY4obbmhkw5PyoT+Lti+ID2fL0gKlGfthyI0t1hR2OeE0jbl0PU0EsMq/Z6gOgtD5R7cqoO0qiGx1vZmqfcxtslkDCCVSDpSH32Q9IGgljkuFhMZpF4Ejmyq4wvYBIF/wlbDvz/yd52EzBZQS/0pi7nHIVx2UYSOYUA1RQriOapBtqn220z5Bjc9KIf52b1K52m5R5aUbi8COc2Y/FlJeVEpV5V8Y3i4DLRP/8nEcnPjwBV/K/OOkPPVkTLcIfDqdAh+zLuN/m/CE0YMt7EtOgJS25rChcgiMQslW3/d4q6qZ/4LTKYLxZBzHuX2k5Gtud9u2i8/VC9NtSkLTi47nnvcOr6hpONT8LscR9su5kMvk0qfi0LLdy/LCPO2lbaLjKenDNvbD9gMtsJgY+4HmR3+PLezT+VBz1Pc9ro+SzhlPahrPJ86+rjWqUswDSEEvGX/aB0yvuFjAKxrwTRii484VgRouN0zFI0Jb+Dc7gHRtpU7JxtjYG//0jiDmS9/fODpvg31u/Mn3nOWwD0j6QWA7fhfX7DbFKImWx0W1+4+uuvtV+8Ro44WXezWZrH4TJk1hf9yETYUEXxhmrDYhidiugpNy1aHTFy5t1TlKXc7fLuUZR3ebzNjXp7l8+rZtN12qg6jt8q3MO+wDvX4QTEael1jmkn/g//D9/HvlBOyrfWIYGf1uw+YGyJSv1IZTUgRqUKVdk1ROp5Ng4FKdcirjX9oHQBx7Ikd1vTc9znzL+NtjP/743jF5gcfFvt0eEpvqIJvTWS3HNXwIs38nZNwKjlt4u1pYpTtrpRxMk7zSJGUlS6rTFd3uv1UhoZPbuS5NuvOB9Ph32wkfV8ZxRF31jHu1Tyln8Jf/cKAQtpRjnxt/tXdimibrsdiZAtILPzxK6oQdOwzPiqZpWlUWqEhAMxEaBYgNumPg5zWYPjs2JfbJtlaaMtrlPB6zRDEU/9v7AGKvIc33R55GUONmx/y3TphMbYR10XLJj0W9WC8oc+xzgsOZ/6/uh3Nq8RBLiTmL9t94kQ5U38+/V+22r3WOm1LYf49jIY/sc1fUrbwoNWTsNNFEhuCCtviX9SCJ08XP/n2V7lTHmdvl/I/ZNzvajVueR0CGTAOZnMA0TbvSPgEcgJ9cz6SBRUool9Ct5oYQzDLnf2zSgVtSPpdFuJIYkb2i+uRFlwtjx2zrGcrQ0ocIJZ6XeUMhX/Nyz/lfEoxnDOJ08ajcK0NXTJFAZgfgPkCMAWXKF0IzTdPKCdB/bzP/nApgCr23WPUj5EplXJkiAd2iWKhzi1zbzJm++YFIUedltZtcl+5cM/9HxM+x2aczKfrqnqLiTkAisMvdytb3DYy2YM9E5QMWZTLQjfXTtuR6+HUVadekbhezUhaXhbGQ+M/9TOy2bVF3ro7aUauODNfj/ythb6sv5fdVtzgMHgU1wbf0+ylAzInI8eDz6hRi94srwTiOWuP/q/uR7Hm1tF3KKbljPyz7Nx2nTI/5iHy8wxfBYok659+mJqMCZEoBhWLzlZHnBjd3AtLBeXJ4HK+t9AHguvYkfHg6WoyJxvg/C75z9zNlRmH9Gwf3G9jL9/Nv7asM8Sl9zL0I9lgPQQ83R+u+87woNWg8Rxrq+Fz7tuafT95nOibV+LvM2SXi7vJQ5dd2D6jnnxziA/yrGbxctc4556Dcsdc5Ac1xwvgIfQrF/nUPVpGNf8rnEXwFJ1FqeambBC8DDZ9DjMWqSmXS1eDbj9H1r+QEXJ4oFRb/Fy3rtik9Di3cEeqZf8XZM0b0UfYB4Abgb59nrcvWPaUn/2RVRXQPmy9IDw0DuJaGckeQqm24jjxmYxwf+7K+vQwfi8VeuJ2rUzYZerbo4pL01F1LIHovUiCAvBDmtwiWMy9ZF3wfTTSlck3aJqzxn3ABmHIxgfFXqQLwzZ1tuTmXl+EDwVsRqeEN+cxg13tV4/9oktvQIQO5qRQz7jDk8X5VHoNkHuJ1ZoE7/spoeKsxr5LOAakUVK70T5VHkTx26aA34D75KF4ieSniMX0BnVmVKk5+gJ55lfv8qypVCjOe1bhWeQrJ8PjHKlWqVKlSpUoVjfwHayNAk4W2lYEAAAAASUVORK5CYII=", jv = "" + new URL("../assets/x11-sprite-monster.CQ0rjkuc.png", import.meta.url).href, Gv = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJAAAAAwCAYAAAD+WvNWAAAE20lEQVR42u1c7ZKrIAwNTt9LeDL1ydQn4/4xTjY3+NEaSHbLTGcr1e054eQDpAJ827dpt77v8zAMeRiGvHVl7Me/+JKuxfNbtHme7353pnwOOP24RtP273x2di49puN4F9+LGzulFKQTY4wwjiP0fZ9jjBBjzOM47p+v6xo2Q+a+73/0UxHhMen/0bb/81gr8MkAEAjfHTPyQBwoIo4LsW/9QUtA+L3DMORlWbhNRUHEGGGaph/n0GvWdQ10HD6xfSh57bIsME3T/vkwDDnGCMuyQIxxHxwEhX0AAEgUz6ef4/GZwTQi0TiOovE3g8MwDLAsC6zrCn3f/zcQxOgAAHyAdntKgrsbdej19HvGcQR0XG7zcRz3MaHnvSvajwREjylgBIpCQkFQYdGIRY+PxIOD9rSA0JjU+PSYi17iciZ6DSfA6Ij4ERPFjFyobT8UDtyNpl0hvENKKSBwFAASWJZlFxIVCBobX1IaRKCcpIZ45nn+LxJw3Gh0jvmKaDaDn/Z9knolwXDHpoJHQUl25320H3HfrYPCUfri3suB88h0pV2IRI+nMOTEIww1PMd0lHKPvPwp/LQepSkUswOPPKX3d6L/Ozw6SfkkUoQrnlBSOY8667rCNE37e8n478wEztJwSilIKZdHHu69JVFJTvX0jAzTF7UHFQ+3+VHUKYmHjEFAwWCB/VENhJGHe4DkhVIdwQfrJLyrzWBoHUELYCyWpRRAa42zwp/UbaqpuFTPHY3HEX4+DmwG+vksrLSGgCGUguTGx4E5CPEShqwppNIMR5osUFGd1UIFLirrQBQzFQsvpGndWgP72UW5VCfxviOwFyJRFfGU1oKucrHAA/GmlC5j18TdPRGhjmogPiU21MKdVWorPLCsuCMeTdzhU08orZuUZgSGItBtLi1SmHXM4UkiV0KoVHi2FpBXHhYwv7RJ8vUIjEhIZPubLYjoKgeh0MVBMcFDwivYvG0Ke6ewJjcDSySCpShknYMFvF3NAcIIhOsOfPUTGm77uDtZELD/SbyPCSilFPjWCX6/hd+ZtzYQpa0sZ8sUrSKoBbxqWyeuTjFrr07/Nuyt8Xa1PYOT7PvedDqQagqK3VIN1wJv15JsjLF4Y9V6XWEB99WFUE28oSbBs/029O6w1TUhi7hb4u1aejElZEU8vw23Nt5qAiqtT1hv3nDXxqsqIFpMH214slZEe8PdEm+zCFTIyeY92gvukohcFdFSkcc3OwlL7GZqCY+4b2D2UQMhoZIns7BqTjyecEuY6funxVNFQJifjzZ5W0wFXnFTzDXwvloS9DQb84ab71XXSrWvlgStbSr7ALvZwl8bq7qAeF4WPDd4EIx17K3s3Gwl+uli7ou9Ddauhld4bEfYrS18XsCqNg5VaiC6pcCL9/LfXVnG3xJrp+0VdBeip20bnvGznaDZpYCk2YDH2ZYn/C3wdjVIeRSPNDBeNtLXxKsiIJqP6eNdvDXEbp0D2rsF3k7bC7w26RcmViNQ6Rcx2jMwtVlYSimwp4q6TF/eZo8t8KqmMDJzcScebxzmecbHL1d9iohqET1Nk9vCmXFwlXJrYlZdSHzyR/wtBoSuBXngQZ8dtKWzrPW4vSoC+rb24gfy1H13KcxzI14M2l6sVb+5H4Avhy+Hv+0FXx6n7R/TxFVLNfJEQgAAAABJRU5ErkJggg==", Xv = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAASAAAAAwCAYAAACxIqevAAAIBklEQVR42u1dWXbsKgzEd33Zx10GyTKyj7c/7kfifhhrBAnobukcn87goexGRUkInFJYWFhYWFhYWFhYWJiJlZRKSanEkwgLexKHFe+bUzm3+vfAPw9//dn+LLUjmn2Ye8NGGubx1df+Sk7lPPY8d/v76DVQx8w/56wxeD43y2uUlMox0ednPKOwlY5dUimlv9ccPV7TO156/VRtgl6zJoBLj8uEOL2K4oIv0dfT4P/OH1MUTo+SsTpf2BuSUC/xeJBPt7MLyaIlsBGiofBo9tHi5/4GkZ8H+fTgDwtDcwmi3qzY9o4m+IUkVPIvcTaKCFVahvg59SJx/IcyrBQRid8wiT1LfYV6evG8ySgJzVI9avwCEjr3o8jHijyp43ucGToGusa5X0tWns/f0tr7DAJ6M8IiHbjYhyweSojdJ+8VMtROZ600RsKxnZRSENGbhGJonqHsM9xLqjhEBZVC39/OivWmCgjls0vopMUfNqORTUzc1oli6TXPHEnbSFaQTzd+IBSzUG7aY0fwW4Zp4fRhtwY5m+TE+Z1TIZQqJyR03np/aOvFL8lPtaNZZvgzvPV0Mhr8EgLBckKP+y2pnEnq7/xRtKOF2/lPhGA2pOBJQK1SuVXLFpkjtQ5M1c7cHBdzsqIb5SE3IX5pY4bw30aWCl+xiw2H7xIacfkgMHR9R8d/NpaWOATmiNOGqvM9LMFwQ0TGqobB8Ex0nZqESl/tTPszVNSoLU1owyfu3rT1R+RzSfrRLquk9Cj+MEuFk2W9/40EZuaFIBIqBDml/z/b43vCk9GGitW3oESa4BqZ27mM7oEtQBSGWL25HFUie5Gy2ZqMsPzBDhW3ovAKIRcoBFt5bxwRPX5u8yAJDuUsGhVGFD2KU/sMrPBjUz56jC1cNCbLFcSwFRlx5PNMRIQpHOoep4+QIUnjG0kieSTvBkTN8r5gYJ7dlBCXmOOF4afajYWNVl6Lw6vy5OEV1JAwlbDN/CMBibSJTY6IZmLnlBCoioQVxFzuaTSHJcmhYfVAZJFiwkeu2NCQycO0BN5LkJb4tSHYSrXifm1WIeS9wrHbyBBDQFxINjUHlK6kghbtlXs4Rqo9QcJ6tNFxlcyaMI4kuQTnmTQq6Ny/ViJQoppSKuf/6s/e0bOVs9bb+3iavM+uOSGUSPKdVERqaeH8Ku75SsJiqv7H8juT1jFRf2dJtxphu5C143fUzt/qIo8CEN4k/M8dgj0hAXHhI7sBimJ1zgpqrC3mS16IqCmyTlBrcg8WyWCwhsrgfi7kIMQPqQdONZ2bNf5ZhhZZeuDXJGh3HBXrJqHiN5zNKoKC/50Lf6XFjEvwG4QZVslZiii0+FtVo/0/2F6T30JyI/gt8mGuCmiVYnBRc3mN8rn0KlzolZERs4zX2HgT/e2ZaxOqaSxP1XufKCEl//COUlkRhj0ZAVGJ2ZFtShI6X5PkoMzVhpNONUHUwutStSNdXsRL1VELx0uGysmixJJKN4mmOQvLafFr7bB0atEFjzkLeku+lOMrHSfu4/j5+fxUPcTjd0H03+Nd1c8ngwW4p8sOn81new+Di7pDjnEuhA7hh87fLjSPfXf1c7HCD91Djb9uv6dz/v3679A6NXVMfQ/g8/nFxy0w77UIPYd/qaLgRmG2UUBM4eFtS8xIkrMaassDWCVKfR/Zr6qby/tAy6pqVAwafjmrUO7c0tfraEMnMARLa3J3Zuf3wC8NvXZLQEsxk0PYE+aHUQR0wZIAAsowCVEVvqMNFzs3hl+LAyxUnISfIqfv/EF+948h+5TcVlH0yHN5YvUjorz3nDCyijvLcz4ezoydi8VHzAeDCMgVN5B4pvBrek2uhKCnV8aKEVlsBR89kswJkxCHp+NHjdFOpKko5JuFDXQ8hgRb5YPNx+J6dE3PKjmXFL8k3OTISRUiMktc3Gajj6otRiV5Lba/mrRiaQ+kd4OmZ1Bx/oovGs3rYAuMZfjeoHyQVz5Fi1+lgpT3JVFAOzjxqhKPFcrpz7sSEDaK0pKSVo6b48RGd+rRttz0Lp/N/5U90HGkw2o074b/83c7KkLJd/IEz5V+RqBuRJTgZ+NWxY0UA0Lzx3qfP7Qved40fzoQ10ZC7UgbUubXAN5hNrF0EmkbdpFLlU6siIaeqQh/ZvAn2eTWXgXErfQoydFA+7UTXaFjdkv6osWYQTavn6eCnBZyTIiAsIYyS+5TKzGy+DO91rMFAY3mMTTXl76kcFenluIPe5GkmKR+iiIbbkH2GQoIWrcZ3AfBT63DTFVMQ2s5e6kAyXeibYce+Gf6RhDTiygfqiGPvo7Zew4Y9yYMboIlN19MSkCjyq13lULJcSteMb0qjxT2RgQkfqle8ZldfXkVT9G/Dueh/hSz3C+jggPv0moX9Jc6OYSfIyYP/N3fWxBRmAUxaF8ouEL9iELP1B/CWKmHZ8QfqYywtyE7LnwZ6Y3FdUIOC9tLr00t1TGCf0V9UiiisCAggjyoXNFuzjeCfwfy8bY/4XZhXnL8LPY8P61kOrTEhGUIwBUaShQbRRwa/D3LaayaxhFzysKGYnSvBmShgERvXbVWcAmvMWrDL2iW+yj+Wepn5G0dEboFkbwkfpXjepYRpOb980n2eh/p8L12lcWwsLBO9TJKPtjL+zzxX4bUhTkZbOi+HV5f0aFo8Ie6CQuVJiAIa8eoc0AQaVgrq1mOPYM0gpjCwhY61G4OuDshxChYWJiheSwCHxYWFhbmYP8A30eM9u9EhssAAAAASUVORK5CYII=", Kv = {
    "x11-sprite-plane.png": Hv,
    "x11-sprite-chopper.png": qv,
    "x11-sprite-train.png": Vv,
    "x11-sprite-ship.png": Yv,
    "x11-sprite-monster.png": jv,
    "x11-sprite-tornado.png": Gv,
    "x11-sprite-explode.png": Xv
  }, Ad = [
    zg,
    Jg,
    ov,
    mv,
    xv,
    Lv,
    zv
  ];
  function Jv(t) {
    const e = t.sheet ? Kv[t.sheet] ?? t.sheet : "";
    return {
      ...t,
      sheetUrl: e
    };
  }
  const Qv = Ad.map(Jv), Zv = Object.fromEntries(Ad.filter((t) => t.engineType != null).map((t) => [
    t.engineType,
    t.id
  ]));
  function Pd(t, e) {
    return t !== "classic" ? null : Qv.find((n) => n.id === e) ?? null;
  }
  function ey(t, e) {
    const n = Zv[e];
    return n ? Pd(t, n) : null;
  }
  function ty() {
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
  function ny(t) {
    return t.zoom * t.tileWidth;
  }
  function ry(t) {
    return t.zoom * t.tileHeight;
  }
  function iy(t, e) {
    return t.frames.find((n) => n.index === e) ?? t.frames[0];
  }
  function Ta(t, e) {
    const n = iy(t, e);
    return {
      ...t.defaultMeasurements,
      ...n == null ? void 0 : n.measurements
    };
  }
  function Bo(t, e) {
    return e === Ql ? ty() : Pd(t, e);
  }
  function sy(t, e) {
    var _a2, _b2;
    const n = Bo(e.packId, e.manifestId);
    if (!n) return null;
    const r = ny(t), i = ry(t), o = e.xHot ?? ((_a2 = Ta(n, e.frame).hotspot) == null ? void 0 : _a2.x) ?? 0, c = e.yHot ?? ((_b2 = Ta(n, e.frame).hotspot) == null ? void 0 : _b2.y) ?? 0, u = e.scale ?? 1, f = n.frameWidth * r * u, h = n.frameHeight * i * u, [v, g] = t.worldPixelToScreen([
      e.worldX,
      e.worldY
    ]), m = {
      x: v - o * r * u,
      y: g - c * i * u,
      w: f,
      h
    }, k = Ta(n, e.frame), x = Object.entries(k).map(([b, A]) => ({
      id: b,
      x: m.x + A.x * r * u,
      y: m.y + A.y * i * u
    }));
    return {
      bounds: m,
      attachments: x
    };
  }
  function oy(t, e) {
    const n = /^#([0-9a-f]{6})$/i.exec(t ?? "#ffffff"), r = n ? parseInt(n[1], 16) : 16777215;
    return [
      (r >> 16 & 255) / 255,
      (r >> 8 & 255) / 255,
      (r & 255) / 255,
      e
    ];
  }
  function ay(t, e) {
    var _a2, _b2;
    const n = e.devicePixelsPerTile() / e.tileWidth, r = [];
    for (const i of t) {
      const o = Bo(i.packId, i.manifestId);
      if (!o) continue;
      const c = o.frames.find((L) => L.index === i.frame) ?? o.frames[0], u = {
        ...o.defaultMeasurements,
        ...c == null ? void 0 : c.measurements
      }, f = i.xHot ?? ((_a2 = u.hotspot) == null ? void 0 : _a2.x) ?? 0, h = i.yHot ?? ((_b2 = u.hotspot) == null ? void 0 : _b2.y) ?? 0, v = n * (i.scale ?? 1), [g, m] = e.worldPixelToDevice(i.worldX, i.worldY), k = g - f * v, x = m - h * v, b = o.frameWidth * v, A = o.frameHeight * v;
      if (i.manifestId === Ql) {
        r.push({
          x: Math.round(k + b / 4),
          y: Math.round(x + A / 4),
          w: Math.round(b / 2),
          h: Math.round(A / 2),
          color: oy(i.tint, i.opacity ?? 0.7)
        });
        continue;
      }
      !o.sheetUrl || !c || r.push({
        sheetUrl: o.sheetUrl,
        x: Math.round(k),
        y: Math.round(x),
        w: Math.round(b),
        h: Math.round(A),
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
  const ly = (t) => t.flag === true || t.type === "boolean";
  function cy(t, e = []) {
    const n = (r) => {
      const i = r.oneOf ? r.oneOf.join("|") : r.name.toUpperCase(), o = ly(r) ? r.type === "boolean" ? `--${r.name}` : `--${r.name} ${i}` : i;
      return r.optional ? `[${o}]` : o;
    };
    return [
      t,
      ...e.map(n)
    ].join(" ");
  }
  function uy(t) {
    const e = t.startsWith("$") ? /^\$[0-9a-f]+$/i.test(t) ? parseInt(t.slice(1), 16) : NaN : t.trim() === "" ? NaN : Number(t);
    if (!Number.isFinite(e)) throw new Error(`${t} is not a number`);
    return e;
  }
  function dy(t, e, n = {}) {
    const r = {};
    for (const i of Object.keys(n)) if (!e.some((o) => o.name === i)) throw new Error(`${t} has no ${i}`);
    for (const i of e) {
      const o = n[i.name];
      if (o == null) {
        if (!i.optional) throw new Error(`${i.name} is missing: ${cy(t, e)}`);
        continue;
      }
      if (i.type === "boolean") {
        if (typeof o != "boolean") throw new Error(`${i.name} is true or false`);
        r[i.name] = o;
      } else if (i.type === "number" || i.type === "integer") {
        const c = typeof o == "number" ? o : uy(String(o));
        if (i.type === "integer" && !Number.isInteger(c)) throw new Error(`${i.name} is a whole number`);
        r[i.name] = c;
      } else r[i.name] = String(o);
      if (i.oneOf && !i.oneOf.includes(String(o))) throw new Error(`${i.name} is one of ${i.oneOf.join(", ")}`);
    }
    return r;
  }
  function Ea(t, e) {
    return `commands.${t}.${e}`;
  }
  class fy {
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
      const n = hy(e);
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
        i = dy(e, r.args, n.args ?? {});
      } catch (v) {
        return {
          handled: false,
          message: v.message
        };
      }
      const o = {
        ...n,
        ...i ? {
          args: i
        } : {},
        commandId: e,
        now: n.now ?? Date.now()
      };
      if (!this.isEnabled(e, o)) return {
        handled: false,
        message: `Command disabled: ${e}`
      };
      if (n.source === "llm" && this.requiresApproval(r, o)) {
        const v = await this.propose(e, o);
        return {
          handled: true,
          message: `Command proposal queued for approval: ${v.id}`,
          data: v
        };
      }
      const c = await r.run(o), u = this.normalizeResult(c), f = u.undo ?? ((_a2 = r.undo) == null ? void 0 : _a2.call(r, o));
      f && this.undoStack.push(f);
      const h = {
        command: r,
        context: o,
        result: u
      };
      return this.emit(h), u;
    }
    async dispatchShortcut(e, n = {}) {
      const r = this.shortcuts.get(gl(e));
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
      const o = await this.preview(e, i), c = {
        id: py(e),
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
      for (const r of n) this.shortcuts.set(gl(r), e.id);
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
  function gl(t) {
    return t === " " ? "space" : t === "+" ? "plus" : t.split("+").map((e) => e.trim()).filter(Boolean).map((e) => {
      const n = e.toLowerCase();
      return n === "cmd" || n === "command" ? "meta" : n === "ctrl" ? "control" : n === "esc" ? "escape" : n === "space" ? "space" : n === "plus" ? "plus" : e.length === 1 ? e : n;
    }).sort((e, n) => su(e) - su(n) || e.localeCompare(n)).join("+");
  }
  function hy(t) {
    return {
      ...t,
      labelKey: t.labelKey ?? Ea(t.id, "label"),
      descriptionKey: t.descriptionKey ?? (t.description ? Ea(t.id, "description") : void 0),
      groupKey: t.groupKey ?? (t.group ? Ea(t.id, "group") : void 0)
    };
  }
  function iu(t) {
    const e = [];
    return t.altKey && e.push("alt"), t.ctrlKey && e.push("control"), t.metaKey && e.push("meta"), t.shiftKey && e.push("shift"), t.key === " " ? e.push("space") : t.key === "+" ? e.push("plus") : e.push(t.key.length === 1 ? t.key : t.key.toLowerCase()), gl(e.join("+"));
  }
  function su(t) {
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
  function py(t) {
    const e = Math.random().toString(36).slice(2, 8);
    return `${t}:${Date.now().toString(36)}:${e}`;
  }
  function my(t, e, n = {}) {
    return {
      stream: t,
      timebase: e,
      devices: n,
      events: []
    };
  }
  const gy = /* @__PURE__ */ new Map();
  function $o(t) {
    return gy.set(t.name, t), t;
  }
  $o({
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
  $o({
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
  $o({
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
  const Md = "command";
  $o({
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
  function vy(t, e) {
    return t.subscribe(({ command: n, context: r, result: i }) => {
      r.source === "replay" || (i == null ? void 0 : i.handled) === false || e(Md, "do", n.id, JSON.stringify(r.args ?? {}), String(r.source ?? ""), String(r.actor ?? ""));
    });
  }
  class yy {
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
      return (_a2 = this.stop) == null ? void 0 : _a2.call(this), this.stop = vy(e, (n, r, ...i) => {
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
      const n = my(e, this.timebase, {
        [Md]: {
          dialect: "command"
        }
      });
      return n.events = [
        ...this.events
      ], n;
    }
  }
  const Ht = new fy();
  let Cd = () => 0;
  function by(t) {
    Cd = t;
  }
  const wy = new yy(() => Cd(), 1).attach(Ht), bs = [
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
  ], Rd = Object.fromEntries(bs.map((t) => [
    t.id,
    t
  ])), Id = 1023, ky = 816, Sy = 0, _y = 2, xy = 20, Ty = 48, ou = 4096, au = 8192, Ey = 42;
  function Ay(t, e, n) {
    const r = Math.floor(e.length / n), i = (g) => g === Sy || (g & (ou | au)) === (ou | au), o = (g, m) => {
      if (g < 0 || m < 0 || g >= r || m >= n) return false;
      const k = e[g * n + m] & Id;
      return k >= _y && k <= xy;
    }, c = [], u = [];
    for (let g = 0; g < r; g++) for (let m = 0; m < n; m++) i(e[g * n + m]) && (u.push([
      g,
      m
    ]), (o(g - 1, m) || o(g + 1, m) || o(g, m - 1) || o(g, m + 1)) && c.push([
      g,
      m
    ]));
    const f = c.length ? c : u;
    if (!f.length) return {
      ok: false,
      why: "There is nowhere here that can flood"
    };
    const [h, v] = f[Math.floor(Math.random() * f.length)];
    return t.setTile(h, v, Ty), t.floodCount = 30, t.sendMessage(Ey, h, v, true, true), {
      ok: true
    };
  }
  const Py = 5, My = 6, lu = (t, e) => {
    try {
      return (t.getActiveSprites() ?? []).some((n) => n.type === e && n.frame !== 0);
    } catch {
      return false;
    }
  }, cu = (t) => {
    if (!t) return 0;
    let e = 0;
    for (let n = 0; n < t.length; n++) e = e * 31 + t[n] | 0;
    return e;
  };
  function uu(t, e, n, r) {
    if (!t) return n(), {
      ok: true
    };
    const i = cu(t);
    for (let o = 0; o < e; o++) if (n(), cu(t) !== i) return {
      ok: true
    };
    return {
      ok: false,
      why: r
    };
  }
  const Vs = {
    ok: true
  }, vl = [
    {
      id: "monster",
      label: "Monster",
      make: (t) => lu(t, Py) ? {
        ok: false,
        busy: true,
        why: "The monster is still about"
      } : (t.makeMonster(), Vs)
    },
    {
      id: "fire",
      label: "Fire",
      make: (t, e) => uu(e, 40, () => t.makeFire(), "Nothing here will burn")
    },
    {
      id: "flood",
      label: "Flood",
      make: (t, e, n) => {
        const r = uu(e, 20, () => t.makeFlood(), "");
        return r.ok || !e ? r : Ay(t, e, n);
      }
    },
    {
      id: "meltdown",
      label: "Meltdown",
      make: (t, e) => e && !e.some((n) => (n & Id) === ky) ? {
        ok: false,
        why: "There is no nuclear power plant to melt down"
      } : (t.makeMeltdown(), Vs)
    },
    {
      id: "tornado",
      label: "Tornado",
      make: (t) => lu(t, My) ? {
        ok: false,
        busy: true,
        why: "The tornado is still about"
      } : (t.makeTornado(), Vs)
    },
    {
      id: "earthquake",
      label: "Earthquake",
      make: (t) => (t.makeEarthquake(), Vs)
    }
  ], Eo = [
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
  function Lr(t, e = false) {
    if (typeof t.syncViewportScreenScale == "function") {
      t.syncViewportScreenScale(e);
      return;
    }
    const n = t.canvas;
    if (!n) return;
    const r = n.getBoundingClientRect(), i = r.width > 0 ? r.width : n.clientWidth, o = r.height > 0 ? r.height : n.clientHeight;
    if (i <= 0 || o <= 0) return;
    const c = n.width / i;
    if (typeof t.setScreenSize == "function" && t.setScreenSize.length >= 3) {
      t.setScreenSize(i, o, c, e);
      return;
    }
    const u = t.viewport.zoom;
    if (u <= 0 || c <= 0) return;
    const f = t.atlasTileWidth * 4 * t.zoom / c;
    t.viewport.setScreenSize(i, o), t.viewport.configure({
      tileWidth: 1,
      tileHeight: 1,
      screenZoomFactor: f / u
    });
  }
  function ki(t) {
    if (typeof t.cssPixelsPerTile == "function") return t.cssPixelsPerTile();
    const e = t.canvas;
    if (!e) return 0;
    const n = e.getBoundingClientRect(), r = n.width > 0 ? n.width : e.clientWidth;
    return r <= 0 ? 0 : t.atlasTileWidth * 4 * t.zoom / (e.width / r);
  }
  function Cy(t, e, n) {
    if (typeof t.panToKeepWorldAtScreen == "function") {
      t.panToKeepWorldAtScreen(e, n);
      return;
    }
    t.viewport.panToKeepWorldAtScreen(e, n);
  }
  const Ao = 3, Ry = 9, Ld = 2e3, Od = (t) => t >= Ld ? Math.min(10, t / 600) : Math.max(0.4, Math.min(1.5, t / 600)), Fd = 10, Iy = 4, Ly = 2;
  let Dd = Fd;
  function Oy(t) {
    Dd = Math.max(3, Math.min(30, t));
  }
  const Nd = (t) => t >= Ld ? Dd : Ao, du = (t) => {
    const e = Math.max(0, Math.min(1, t));
    return e * e * e * (e * (e * 6 - 15) + 10);
  };
  function ns(t, e = Ao) {
    if (t < 0 || t >= e) return 0;
    if (e <= Ao) return Math.sin(Math.PI * t / e);
    const n = Math.min(Iy, e * 0.4), r = Math.min(Ly, e * 0.25);
    return Math.min(du(t / n) ** 2, du((e - t) / r));
  }
  function Ud(t, e, n = 0, r = Ao) {
    if (t < 0 || t >= r) return null;
    const i = Ry * e * ns(t, r), o = 1 + 0.25 * Math.sin(n * 2.399), c = n * 1.618, u = 0.6 * Math.sin(2 * Math.PI * 13 * o * t + c) + 0.4 * Math.sin(2 * Math.PI * 21 * t + 1.3 + 2 * c), f = 0.6 * Math.sin(2 * Math.PI * 11 * o * t + 0.7 + 3 * c) + 0.4 * Math.sin(2 * Math.PI * 17 * t + 2.1 + c);
    return [
      i * u,
      i * f
    ];
  }
  function Zl(t, e, n = performance.now(), r = 0) {
    const i = Od(e), o = Nd(e);
    let c = 0;
    const u = () => {
      const f = Ud((performance.now() - n) / 1e3, i, r, o);
      if (!f) {
        t.style.transform = "", c = 0;
        return;
      }
      t.style.transform = `translate(${f[0].toFixed(2)}px, ${f[1].toFixed(2)}px)`, c = requestAnimationFrame(u);
    };
    return c = requestAnimationFrame(u), () => {
      cancelAnimationFrame(c), t.style.transform = "";
    };
  }
  function Fy(t, e, n) {
    const r = [
      ...t.querySelectorAll("[data-shake]")
    ].map((i, o) => Zl(i, e, n, o + 1));
    return () => r.forEach((i) => i());
  }
  const Bd = [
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
  ], Ts = [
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
  ], xi = 128, ls = 960, $d = 10, mt = {
    melting: false,
    rule: "melt",
    flow: -7,
    edges: "wrap",
    steps: 1,
    offset: 0,
    quakeEnergy: 10,
    quakeSeconds: Fd,
    quaking: false
  }, yl = /* @__PURE__ */ new Set();
  function Dy(t) {
    return yl.add(t), t({
      ...mt
    }), () => void yl.delete(t);
  }
  const In = () => yl.forEach((t) => t({
    ...mt
  }));
  function Ny(t, e) {
    var _a2;
    const n = t == null ? void 0 : t.micropolis;
    n && (mt.melting = n.heatSteps > 0, mt.rule = n.heatRule === 1 ? "eco" : "melt", mt.flow = n.heatFlow, mt.edges = ((_a2 = Ts.find((r) => r.wrap === n.heatWrap)) == null ? void 0 : _a2.id) ?? "wrap", n.heatSteps > 0 && (mt.steps = n.heatSteps), In());
  }
  const Wo = (t, e, n) => Math.max(e, Math.min(n, Math.round(t)));
  function Uy(t, e) {
    mt.flow = Wo(e, -xi, xi), t.micropolis.heatFlow = mt.flow, In();
  }
  function By(t, e) {
    mt.edges = e, t.micropolis.heatWrap = Ts.find((n) => n.id === e).wrap, In();
  }
  function $y(t, e) {
    mt.steps = Wo(e, 1, $d), mt.melting && (t.micropolis.heatSteps = mt.steps), In();
  }
  function Wy(t, e, n) {
    mt.offset = (Math.round(n) % ls + ls) % ls, mt.melting && e && Wd(t, e, mt.offset), In();
  }
  function Wd(t, e, n) {
    e.tileRotate && t.rotateMapTiles(e.tileRotate), e.tileRotate = n, cs = n ? e : null, n && t.rotateMapTiles(-n), t.render();
  }
  let cs = null;
  function zy(t) {
    cs && (cs.tileRotate = 0), cs = null;
    const e = t == null ? void 0 : t.micropolis;
    e && (e.heatSteps = 0), mt.melting && (mt.melting = false, In());
  }
  function Hy(t, e, n) {
    const r = t.micropolis;
    mt.rule = e, !mt.melting && n && Wd(t, n, mt.offset), r.heatRule = e === "eco" ? 1 : 0, r.heatFlow = mt.flow, r.heatWrap = Ts.find((i) => i.id === mt.edges).wrap, r.heatSteps = mt.steps, mt.melting = true, t.render(), In();
  }
  function qy(t, e) {
    const n = t.micropolis;
    (e == null ? void 0 : e.tileRotate) && (t.rotateMapTiles(e.tileRotate), e.tileRotate = 0), cs = null, n.heatSteps = 0, mt.melting = false, t.render(), In();
  }
  const Vy = [
    1e4,
    1e5,
    1e6
  ], Yy = 2e9;
  function zd(t, e) {
    const n = t.micropolis, r = Math.max(0, Math.min(Yy, Number(n.totalFunds) + Math.round(e)));
    return n.setFunds(r), t.render(), r;
  }
  const jy = 1e4;
  function Gy(t, e = Math.random) {
    const n = zd(t, jy), r = e() < 0.25;
    return r && t.micropolis.makeEarthquake(), {
      funds: n,
      quake: r
    };
  }
  const us = /* @__PURE__ */ new Set(), bl = /* @__PURE__ */ new Set();
  function Xy(t) {
    return bl.add(t), () => void bl.delete(t);
  }
  function Ky(t) {
    return us.add(t), () => void us.delete(t);
  }
  function Jy(t) {
    mt.quakeEnergy = Wo(t, 1, 10), In();
  }
  function Qy(t) {
    mt.quakeSeconds = Wo(t, 3, 30), In();
  }
  let Kr = null;
  function Zy() {
    Kr == null ? void 0 : Kr();
  }
  const eb = (t) => 2e3 + 400 * t, fu = 1023, hu = 20, tb = 44, nb = 56, rb = 2048, ib = 4096;
  function sb(t, e = Math.random, n = setInterval, r = clearInterval, i = () => Date.now()) {
    const o = t.micropolis, c = t.mapData, u = mt.quakeSeconds, f = 0.3 + 0.7 * (mt.quakeEnergy - 1) / 9;
    if (Oy(u), mt.quaking = true, In(), o.makeEarthquake(), us.forEach((_) => _(eb(mt.quakeEnergy))), !c) {
      const _ = setTimeout(() => {
        Kr = null, mt.quaking = false, In();
      }, u * 1e3);
      return Kr = () => {
        clearTimeout(_), Kr = null, mt.quaking = false, us.forEach((N) => N(0)), In();
      }, 0;
    }
    const h = [];
    for (let _ = 0; _ < c.length; _++) (c[_] & fu) > hu && h.push(_);
    for (let _ = h.length - 1; _ > 0; _--) {
      const N = Math.floor(e() * (_ + 1));
      [h[_], h[N]] = [
        h[N],
        h[_]
      ];
    }
    const v = 0.05, g = Array.from({
      length: Math.ceil(u / v)
    }, (_, N) => ns(N * v, u)).reduce((_, N) => _ + N, 0), m = (_) => {
      let N = 0;
      for (let T = 0; T * v < Math.min(_, u); T++) N += ns(T * v, u);
      return f * (_ >= u ? 1 : N / g);
    }, k = i();
    let x = 0, b = -1, A;
    return Kr = () => {
      r(A), Kr = null, mt.quaking = false, us.forEach((_) => _(0)), In();
    }, A = n(() => {
      const _ = (i() - k) / 1e3;
      if (_ - b >= 0.8 && _ < u) {
        b = _;
        const T = ns(_, u);
        bl.forEach((I) => I(T));
      }
      const N = Math.floor(h.length * m(_));
      for (; x < N; x++) {
        const T = h[x];
        if ((c[T] & fu) <= hu) continue;
        const I = e() < 0.15 + 0.3 * ns(_, u);
        c[T] = I ? nb + Math.floor(e() * 8) | rb : tb + Math.floor(e() * 4) | ib;
      }
      t.syncMapViews(), t.render(), _ >= u && (r(A), Kr = null, mt.quaking = false, In());
    }, 100), Math.floor(h.length * f);
  }
  let Aa = false;
  function ob() {
    if (!Aa) {
      if (Ht.get("sim.toggle-pause")) {
        Aa = true;
        return;
      }
      Ht.registerAll(ab()), Aa = true;
    }
  }
  function ab() {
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
            oneOf: Gl.filter((t) => !t.disabled).map((t) => t.id)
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
        enabled: mn,
        run: (t) => {
          const e = t.simulator.micropolis, n = t.simulator.micropolisengine, r = t.args, i = e.getTile(r.x, r.y) & 1023, o = n.WORLD_W, c = n.WORLD_H, u = pg(r.tool, r.x, r.y, (g, m) => g < 0 || m < 0 || g >= o || m >= c ? null : e.getTile(g, m) & 1023), f = e.doTool(fg(n, r.tool), r.x, r.y);
          t.simulator.render();
          const h = vg(n, f, r.tool, i, u);
          return {
            handled: f.value === n.ToolResult.TOOLRESULT_OK.value,
            ...h ? {
              message: h
            } : {},
            data: {
              result: f.value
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
        enabled: Pa,
        preview: ({ simulator: t }) => ({
          label: (t == null ? void 0 : t.paused) ? "Resume simulation" : "Pause simulation"
        }),
        run: ({ simulator: t }) => {
          t && t.setPaused(!t.paused);
        }
      },
      ...lr.map((t) => ({
        id: `sim.speed.${t.id}`,
        label: t.label,
        description: `Run the city at ${t.label}: about ${Math.round(nd(t))} steps a second`,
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
        enabled: Pa,
        run: ({ simulator: e }) => {
          e && (e.setSpeed(t), e.setPaused(false));
        }
      })),
      ...vl.map((t) => ({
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
        enabled: mn,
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
            oneOf: bs.map((t) => t.id)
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
        enabled: mn,
        run: (t) => {
          var _a2;
          const e = (_a2 = t.simulator) == null ? void 0 : _a2.micropolis, n = t.args, r = Rd[n.option];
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
            oneOf: Eo.map((t) => t.label.toLowerCase())
          }
        ],
        policy: {
          risk: "reversible",
          allowLLM: true
        },
        enabled: mn,
        run: (t) => {
          var _a2;
          const e = (_a2 = t.simulator) == null ? void 0 : _a2.micropolis, n = t.args, r = Eo.find((i) => i.label.toLowerCase() === n.level);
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
        enabled: mn,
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
          "pie-menu"
        ],
        policy: {
          risk: "safe",
          allowLLM: true
        },
        enabled: hr,
        run: ({ simulator: t }) => {
          t && t.setTileSet((t.tileSet + 1) % ar.length);
        }
      },
      {
        id: "tile-set.previous",
        label: "Previous Tile Set",
        icon: "tiles",
        context: [
          "view",
          "pie-menu"
        ],
        policy: {
          risk: "safe",
          allowLLM: true
        },
        enabled: hr,
        run: ({ simulator: t }) => {
          t && t.setTileSet((t.tileSet + ar.length - 1) % ar.length);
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
            oneOf: ar.map((t) => t.id)
          }
        ],
        policy: {
          risk: "safe",
          allowLLM: true
        },
        enabled: Pa,
        run: (t) => {
          const e = ar.findIndex((n) => n.id === t.args.set);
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
          "pie-menu"
        ],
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
          "pie-menu"
        ],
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
            oneOf: Bd.map((t) => t.id)
          }
        ],
        policy: {
          risk: "destructive",
          allowLLM: true,
          requiresApproval: true
        },
        enabled: mn,
        run: (t) => Hy(t.simulator, t.args.rule, t.tileRenderer)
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
        enabled: mn,
        run: (t) => qy(t.simulator, t.tileRenderer)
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
        enabled: mn,
        run: (t) => Wy(t.simulator, t.tileRenderer, t.args.offset)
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
        enabled: mn,
        run: (t) => ({
          handled: true,
          message: `Funds: $${zd(t.simulator, t.args.amount).toLocaleString()}`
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
        enabled: mn,
        run: (t) => {
          const e = Gy(t.simulator);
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
        enabled: mn,
        run: ({ simulator: t }) => {
          var _a2;
          const e = t.micropolis, n = ((_a2 = t.micropolisengine) == null ? void 0 : _a2.WORLD_H) ?? 100, r = vl.map((i) => [
            i.label,
            i.make(e, t.mapData, n)
          ]).filter(([, i]) => !i.ok).map(([i, o]) => `${i}: ${o.why || "not now"}`);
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
        enabled: mn,
        run: (t) => ({
          handled: true,
          message: `${sb(t.simulator).toLocaleString()} tiles going`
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
        enabled: mn,
        run: () => (Zy(), {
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
        enabled: mn,
        run: (t) => Jy(t.args.energy)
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
        enabled: mn,
        run: (t) => Qy(t.args.seconds)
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
        enabled: mn,
        run: (t) => Uy(t.simulator, t.args.flow)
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
            oneOf: Ts.map((t) => t.id)
          }
        ],
        policy: {
          risk: "reversible",
          allowLLM: true
        },
        enabled: mn,
        run: (t) => By(t.simulator, t.args.edges)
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
        enabled: mn,
        run: (t) => $y(t.simulator, t.args.steps)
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
        run: (t) => Ys(t, -1, 0)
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
        run: (t) => Ys(t, 1, 0)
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
        run: (t) => Ys(t, 0, -1)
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
        run: (t) => Ys(t, 0, 1)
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
        run: (t) => mu(t, pu(t, 1.025))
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
        run: (t) => mu(t, pu(t, 0.975))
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
        enabled: mn,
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
        enabled: mn,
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
  function Pa(t) {
    return !!t.simulator;
  }
  function mn(t) {
    var _a2;
    return !!((_a2 = t.simulator) == null ? void 0 : _a2.micropolis);
  }
  function hr(t) {
    return !!t.simulator && !!t.tileRenderer;
  }
  function Ys(t, e, n) {
    var _a2;
    const { simulator: r, tileRenderer: i } = t;
    if (!r || !i) return;
    Lr(i, false);
    const o = ki(i);
    if (o <= 0) return;
    const c = 48 * Number(((_a2 = t.args) == null ? void 0 : _a2.scale) ?? 1);
    i.panBy(e * c / o, n * c / o), r.render();
  }
  function pu(t, e) {
    var _a2;
    const n = Number((_a2 = t.args) == null ? void 0 : _a2.factor);
    return Number.isFinite(n) && n > 0.5 && n < 2 ? n : e;
  }
  function mu(t, e) {
    const { simulator: n, tileRenderer: r } = t;
    !n || !r || (r.zoomBy(e), n.render());
  }
  let js = X("road"), yi = X(null), Ma = X(null), Ca = X(0), Ki = X(0);
  const Ct = {
    get activeToolId() {
      return a(js);
    },
    get toolRevision() {
      return a(Ca);
    },
    setActiveTool(t) {
      var _a2;
      ((_a2 = xs[t]) == null ? void 0 : _a2.disabled) || a(js) !== t && (a(js) === "query" && K.clearZoneStatus(), R(js, t, true), R(Ma, null), R(Ca, a(Ca) + 1), Ag(t));
    },
    get hoverTile() {
      return a(yi);
    },
    get hoverRevision() {
      return a(Ki);
    },
    setHoverTile(t) {
      var _a2, _b2;
      if (t === null) {
        a(yi) !== null && (R(yi, null), R(Ki, a(Ki) + 1));
        return;
      }
      const e = Math.floor(t[0]), n = Math.floor(t[1]);
      ((_a2 = a(yi)) == null ? void 0 : _a2[0]) === e && ((_b2 = a(yi)) == null ? void 0 : _b2[1]) === n || (R(yi, [
        e,
        n
      ], true), R(Ki, a(Ki) + 1));
    },
    get lastToolFeedback() {
      return a(Ma);
    },
    setLastToolFeedback(t) {
      R(Ma, t, true);
    }
  }, Hd = "" + new URL("../assets/all.BfktESpU.png", import.meta.url).href;
  var lb = ie('<canvas class="tileview-canvas svelte-1ogsnyu" tabindex="0"></canvas>');
  function cb(t, e) {
    St(e, true);
    const n = {
      ...Uo
    }, r = [
      {
        url: Hd,
        tileCount: 960,
        tilesPerSet: 960,
        rowsPerSet: 32
      }
    ], i = 16, o = 16;
    let c = null, u = null, f = null, h = null, v = false, g = false, m = X(false), k = X(null), x = null, b = false, A = false, L = X(false);
    function _(D) {
      return D instanceof dl || D instanceof pd ? D : null;
    }
    let N = true, T = 0, I = null, O = false, B = null;
    function z(D, me) {
      if (!O || !B) return [
        D,
        me
      ];
      const Xe = D - B[0], lt = me - B[1];
      return Math.abs(Xe) >= Math.abs(lt) ? [
        D,
        B[1]
      ] : [
        B[0],
        me
      ];
    }
    function ce(D) {
      if (!O || !le) return D;
      const me = D[0] - le[0], Xe = D[1] - le[1];
      return Math.abs(me) >= Math.abs(Xe) ? [
        D[0],
        le[1]
      ] : [
        le[0],
        D[1]
      ];
    }
    let ae = X(false), ye = [
      0,
      0
    ], G = [
      0,
      0
    ], le = [
      0,
      0
    ], Te = false, pe = false, Ce = false, se = false, be = false, Se = false, Me = 0.05, ve = null, H = 1e3 / 60, Z = [], we = null, _e = 0;
    const Q = {};
    let ke = null, Ve = null, Ke = "";
    function J(D) {
      if (!c) return [
        0,
        0
      ];
      const me = c.getBoundingClientRect();
      return [
        D.clientX - me.left,
        D.clientY - me.top
      ];
    }
    function U(D) {
      !h || !a(m) || !x || (Lr(h, false), ye = J(D), O = D.ctrlKey, D.shiftKey !== a(ae) && R(ae, D.shiftKey, true), Cy(h, x, ce(ye)), Pe(), ze(), Re());
    }
    let te = 0, ne = 0;
    function Le() {
      if (!c) return {
        vx: 0,
        vy: 0
      };
      const D = c.getBoundingClientRect();
      return ng(ye[0], ye[1], D.width, D.height);
    }
    function Re() {
      if (te || !(b || a(m)) || !h) return;
      const D = Le();
      !D.vx && !D.vy || (ne = performance.now(), te = requestAnimationFrame(ut));
    }
    function ut(D) {
      if (te = 0, !(b || a(m)) || !h) return;
      const me = Le();
      if (O && a(m) && le && (Math.abs(ye[0] - le[0]) >= Math.abs(ye[1] - le[1]) ? me.vy = 0 : me.vx = 0), !me.vx && !me.vy) return;
      const Xe = Math.min(0.05, Math.max(0, (D - ne) / 1e3));
      ne = D, Lr(h, false);
      const lt = ki(h);
      if (lt > 0) {
        const He = a(m) ? -1 : 1;
        h.panBy(He * me.vx * Xe / lt, He * me.vy * Xe / lt), a(m) ? x = h.viewport.screenToWorldTile(ye) : (G = gn(), Ct.setHoverTile(G), $(G[0], G[1])), Pe(), ze();
      }
      te = requestAnimationFrame(ut);
    }
    function Y(D) {
      a(m) && (D && a(k) !== null && D.button !== a(k) || (R(m, false), R(k, null), x = null, window.removeEventListener("mousemove", U), window.removeEventListener("mouseup", Y), ze()));
    }
    function ue() {
      window.addEventListener("mousemove", U), window.addEventListener("mouseup", Y);
    }
    function V() {
      return {
        source: "keyboard",
        simulator: ke,
        tileRenderer: h,
        tileLayersLength: r.length,
        args: {}
      };
    }
    function Ye() {
      return Te || pe || Ce || se;
    }
    function Ne(D) {
      const me = {};
      return Te && Q.left != null && (me.left = D - Q.left), pe && Q.right != null && (me.right = D - Q.right), Ce && Q.up != null && (me.up = D - Q.up), se && Q.down != null && (me.down = D - Q.down), me;
    }
    function Be(D, me = performance.now()) {
      if (!h || !ke || D <= 0) return false;
      const Xe = Ne(me);
      if (Object.keys(Xe).length === 0) return false;
      Lr(h, false);
      const lt = ki(h);
      if (lt <= 0) return false;
      const { screenDx: He, screenDy: Xt } = Zm(Xe, D, n);
      return He === 0 && Xt === 0 ? false : (h.panBy(He / lt, Xt / lt), Pe(), ze(), true);
    }
    function rt(D) {
      if (!Ye() || !h || !ke) {
        we = null, _e = 0;
        return;
      }
      we = requestAnimationFrame(rt);
      const me = _e;
      _e = D, !(me <= 0) && Be(Math.min((D - me) / 1e3, 0.05), D);
    }
    function Ze() {
      typeof window > "u" || we === null && (_e = 0, we = requestAnimationFrame(rt));
    }
    function j() {
      we !== null && typeof window < "u" && (cancelAnimationFrame(we), we = null), _e = 0;
    }
    function xe(D) {
      an();
      const me = performance.now();
      Q[D] = me, Be(1 / 60, me), Ze();
    }
    function We(D) {
      delete Q[D], Ye() || j();
    }
    function je(D) {
      Z.indexOf(D) < 0 && Z.push(D), ve === null && (ve = setInterval(bt, H));
    }
    function ot(D) {
      D === null ? Z = [] : Z.indexOf(D) >= 0 && Z.splice(Z.indexOf(D), 1), Z.length === 0 && ve !== null && (clearInterval(ve), ve = null);
    }
    function bt() {
      if (!h || !ke) return;
      const D = V();
      be && Ht.dispatch("view.zoom-in", D), Se && Ht.dispatch("view.zoom-out", D);
    }
    function Pe() {
      const D = h == null ? void 0 : h.viewport;
      if (!D) return;
      const me = `${D.panX},${D.panY},${D.zoom},${D.screenWidth},${D.screenHeight},${D.screenZoomFactor}`;
      if (me === Ke) return;
      Ke = me;
      const Xe = h ? ki(h) : 0;
      Xe > 0 && K.setMapView(D.panX, D.panY, D.screenWidth / Xe, D.screenHeight / Xe), K.bumpMapCameraRevision();
    }
    ob(), ft(() => {
      K.mapRevision, g && h && ze();
    });
    async function $e(D) {
      console.log("TileView.svelte: initialize:", "micropolisSimulator:", D), ke = D;
      const me = D;
      if (by(() => me.ticks), !ke || !c) return;
      if (v && h) {
        console.log("TileView.svelte: initialize skipped (already initialized)"), Zn();
        return;
      }
      if (c == null) {
        console.log("TileView.svelte: initialize: canvasGL is null!");
        return;
      }
      const Xe = new URLSearchParams(location.search).get("renderer"), lt = Xe ? [
        Xe,
        "canvas"
      ] : [
        "webgpu",
        "canvas"
      ], He = new URLSearchParams(location.search), Xt = (Ge, qe) => {
        if (!He.has(Ge)) return qe;
        const ht = He.get(Ge);
        return ht !== "0" && ht !== "off" && ht !== "false";
      }, Ot = Xt("pointer", true), Ft = Xt("ghost", false);
      N = Xt("ants", true);
      const $t = gd(c, {
        prefer: lt
      });
      if ($t == null) {
        console.log("TileView.svelte: initialize: no supported renderer backend!");
        return;
      }
      f = $t.backend, u = $t.webglContext, console.log(`TileView.svelte: using ${f} tile renderer`);
      const Dt = ke.micropolisengine;
      if (!Dt) return;
      const wn = $t.renderer;
      await wn.initialize(c, $t.context, ke.mapData, ke.mopData, Dt.WORLD_W, Dt.WORLD_H, i, o, r), h = wn, wn.zoomMin = 1 / 64, R(L, Ot && _(wn) !== null, true);
      const tr = _(wn);
      if (tr && (tr.onNeedsRender = () => ze()), Ht.setDefaultContext({
        simulator: ke,
        tileRenderer: wn
      }), wn instanceof dl) {
        const Ge = (qe) => {
          console.warn(`TileView.svelte: WebGPU failed, showing the system pointer: ${qe}`), R(L, false), ze();
        };
        if (wn.onFailure = Ge, wn.failure !== null && Ge(wn.failure), Ft) {
          const qe = Math.floor(Dt.WORLD_W / 2), ht = Math.floor(Dt.WORLD_H / 2);
          vn = [
            {
              tileX: qe + 3,
              tileY: ht - 1,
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
      }
      if (g = true, h.panTo(Dt.WORLD_W * 0.5, Dt.WORLD_H * 0.5), h.zoomTo(1), h.tileLayer = 0, ke.setTileSet(dm()), K.registerEarthquake((Ge) => jt(Ge)), K.registerMapCamera({
        get: ln,
        set: qr
      }), K.registerMapPan((Ge, qe, ht) => {
        ht ? hn(Ge, qe) : (an(), h == null ? void 0 : h.panTo(Ge, qe), ze());
      }), typeof window < "u" && c.addEventListener("wheel", xt, {
        passive: false
      }), v = true, Zn(), kt(), typeof document < "u") {
        const Ge = () => {
          const qe = document.hidden;
          ke && ke.setPaused(qe), qe || requestAnimationFrame(() => {
            Zn(), ze();
          });
        };
        document.addEventListener("visibilitychange", Ge);
      }
      const di = c == null ? void 0 : c.parentElement;
      di && typeof ResizeObserver < "u" ? (Ve = new ResizeObserver((Ge) => {
        requestAnimationFrame(Zn);
      }), Ve.observe(di), console.log("TileView.svelte: ResizeObserver attached to parent."), requestAnimationFrame(Zn)) : (console.warn("TileView.svelte: ResizeObserver not supported or parentElement not found. Falling back to window resize."), typeof window < "u" && window.addEventListener("resize", Wn), requestAnimationFrame(Zn));
    }
    function ze() {
      if (!g || !h || !ke || !ke.syncMapViews()) return;
      h.mapData = ke.mapData, h.mopData = ke.mopData;
      const D = _(h);
      D && bn(D);
      try {
        const me = en();
        me && (h.panX += me[0], h.panY += me[1]), h.render(), me && (h.panX -= me[0], h.panY -= me[1]), Pe(), D && D.animating() && !T && (T = requestAnimationFrame(() => {
          T = 0, ze();
        }));
      } catch (me) {
        console.warn("TileView.svelte: render failed:", me);
      }
    }
    let It = 0, wt = 0, Jt = 0, Lt = 0;
    function jt(D = 600) {
      if (D <= 0) {
        It = 0;
        return;
      }
      It = performance.now(), wt = Od(D), Jt = Nd(D), Lt || (Lt = requestAnimationFrame(at));
    }
    function at() {
      Lt = 0, h && Ct.hoverTile !== null && !a(m) && (G = gn(), Ct.setHoverTile(G), b && $(G[0], G[1])), ze(), performance.now() - It < Jt * 1e3 && (Lt = requestAnimationFrame(at));
    }
    let tn = 0;
    function an() {
      tn && cancelAnimationFrame(tn), tn = 0;
    }
    function hn(D, me) {
      if (!h) return;
      an();
      const Xe = h.panX, lt = h.panY, He = ki(h) || 1, Xt = Math.hypot(D - Xe, me - lt) * He / Math.max(1, Math.min(h.viewport.screenWidth, h.viewport.screenHeight)), Ot = Math.max(350, Math.min(1400, 350 + 450 * Math.sqrt(Xt))), Ft = performance.now(), $t = () => {
        if (!h) return;
        const Dt = Math.min(1, (performance.now() - Ft) / Ot), wn = Dt < 0.5 ? 4 * Dt * Dt * Dt : 1 - (-2 * Dt + 2) ** 3 / 2;
        h.panTo(Xe + (D - Xe) * wn, lt + (me - lt) * wn), ze(), tn = Dt < 1 ? requestAnimationFrame($t) : 0;
      };
      tn = requestAnimationFrame($t);
    }
    function gn() {
      const D = h.viewport.screenToWorldTile(ye), me = en();
      return me ? [
        D[0] + me[0],
        D[1] + me[1]
      ] : D;
    }
    function en() {
      if (!It || !h) return null;
      const D = (performance.now() - It) / 1e3;
      if (D >= Jt) return It = 0, null;
      const me = ki(h), Xe = Ud(D, wt, 0, Jt);
      return me <= 0 || !Xe ? null : [
        Xe[0] / me,
        Xe[1] / me
      ];
    }
    let vn = [], yn = [];
    function dr(D, me = []) {
      vn = D, yn = me, ze();
    }
    function Sn() {
      return a(L);
    }
    let it = false;
    function Oe(D) {
      it = D, ze();
    }
    function Gt() {
      return _(h) !== null;
    }
    function bn(D) {
      var _a2;
      const me = D.overlays;
      me.sprites = ay(vs(), {
        worldPixelToDevice: (Ft, $t) => D.worldPixelToDevice(Ft, $t),
        devicePixelsPerTile: () => D.devicePixelsPerTile(),
        tileWidth: i
      });
      const Xe = vn.map((Ft) => ({
        march: 8,
        ...Ft
      })), lt = Ct.hoverTile, He = Ct.activeToolId;
      if (lt && !a(m) && !a(ae)) {
        const Ft = So(lt[0], lt[1], He), Dt = (((_a2 = xs[He]) == null ? void 0 : _a2.cost) ?? 0) > K.totalFunds ? Qp : {};
        me.tileCursors = [
          ...Xe,
          {
            tileX: Ft.x,
            tileY: Ft.y,
            tilesW: Ft.w,
            tilesH: Ft.h,
            tool: He,
            pressed: A,
            ...A ? {
              throb: 1
            } : {},
            ...N ? {
              march: 8
            } : {},
            ...Dt
          }
        ];
      } else me.tileCursors = Xe;
      const Xt = D.backingStoreScale(), Ot = yn.map((Ft) => ({
        ...Ft,
        x: Ft.x * Xt,
        y: Ft.y * Xt
      }));
      me.pointers = a(L) && lt && !it ? [
        ...Ot,
        {
          x: ye[0] * Xt,
          y: ye[1] * Xt,
          shape: a(m) ? "hand" : a(ae) ? "open-hand" : "arrow"
        }
      ] : Ot;
    }
    ft(() => {
      vs(), gr(() => {
        _(h) && ze();
      });
    });
    function ln() {
      return h ? {
        panX: h.panX,
        panY: h.panY,
        zoom: h.zoom
      } : null;
    }
    function qr(D) {
      h && (h.zoomTo(D.zoom), h.panTo(D.panX, D.panY), ze());
    }
    function ui() {
      return h && Lr(h, false), (h == null ? void 0 : h.viewport) ?? null;
    }
    function Zn() {
      if (!c || !h) return;
      const D = c.getBoundingClientRect(), me = D.width, Xe = D.height, lt = window.devicePixelRatio || 1, He = Math.round(me * lt), Xt = Math.round(Xe * lt);
      if (c.width !== He || c.height !== Xt || He < 100 || Xt < 100) {
        const Ot = Math.max(He, 100), Ft = Math.max(Xt, 100);
        if (c.width = Ot, c.height = Ft, console.log(`TileView.svelte: Resized canvas drawing buffer to ${c.width}x${c.height}`), u && u.viewport(0, 0, c.width, c.height), f === "canvas") {
          const Dt = c.getContext("2d");
          Dt && (h.context = Dt);
        }
        const $t = me > 0 ? c.width / me : lt;
        h.setScreenSize(me, Xe, $t, true), ze();
      } else {
        const Ot = me > 0 ? c.width / me : lt;
        h.setScreenSize(me, Xe, Ot, true), ze();
      }
    }
    function Pr(D) {
      ye = J(D), O = D.ctrlKey, D.shiftKey !== a(ae) && R(ae, D.shiftKey, true), h != null && (Lr(h, false), G = gn(), Ct.setHoverTile(G));
    }
    function $(D, me) {
      if (!(ke == null ? void 0 : ke.micropolis)) return;
      I || (B = [
        Math.floor(D),
        Math.floor(me)
      ]);
      const [Xe, lt] = z(Math.floor(D), Math.floor(me));
      if ((I == null ? void 0 : I[0]) === Xe && I[1] === lt) return;
      const He = Ct.activeToolId, Xt = I ? Lg(I, [
        Xe,
        lt
      ], mg(He)) : [
        [
          Xe,
          lt
        ]
      ];
      if (I = [
        Xe,
        lt
      ], !Xt.length) return;
      const Ot = ke;
      (async () => {
        let Ft = false, $t = null;
        for (const [Dt, wn] of Xt) {
          const tr = await Ht.dispatch("tool.apply", {
            source: "pointer",
            simulator: Ot,
            tileRenderer: h,
            args: {
              tool: He,
              x: Dt,
              y: wn
            }
          });
          tr.message ? $t = tr.message : tr.handled !== false && (Ft = true);
        }
        Ct.setLastToolFeedback(Ft ? null : $t), Ft ? Eg(He) : $t && Ed(), K.poke.bumpMap();
      })();
    }
    function oe(D) {
      return D === 1 || D === 2 && !e.onpie;
    }
    function Fe(D) {
      return a(ae) || oe(D.button) || D.button === 0 && D.shiftKey;
    }
    function et(D) {
      if (h) {
        if (an(), Pr(D), D.button === 2 && e.onpie && !D.shiftKey) {
          D.preventDefault(), e.onpie(D.clientX, D.clientY);
          return;
        }
        if (Fe(D)) {
          D.preventDefault(), Lr(h, false), R(m, true), R(k, D.button, true), le = ye, h.panX, h.panY, x = h.viewport.screenToWorldTile(ye), ue();
          return;
        }
        D.button === 0 && (I = null, b = true, A = true, $(G[0], G[1]), ze());
      }
    }
    function st(D) {
      h && (Pr(D), !a(m) && (b && D.buttons & 1 && ($(G[0], G[1]), Re()), _(h) && ze()));
    }
    function Qe(D) {
      a(m) && Y(D), D.button === 0 && (b = false, A = false, I = null, ze());
    }
    function yt(D) {
      if (!ke || !ke.micropolis || !h || !ke) return;
      const me = D.key;
      if (me === "Shift" && (R(ae, true), ze()), me === "Control" && (O = true), me.length === 1 && !D.ctrlKey && !D.metaKey && !D.altKey) {
        const Xe = dg[me.toLowerCase()];
        if (Xe) {
          Ct.setActiveTool(Xe);
          return;
        }
      }
      switch (me) {
        case " ":
          D.preventDefault(), Ht.dispatchShortcut(iu(D), gt(D));
          break;
        case "ArrowLeft":
          Te || (Te = true, xe("left"));
          break;
        case "ArrowRight":
          pe || (pe = true, xe("right"));
          break;
        case "ArrowUp":
          Ce || (Ce = true, xe("up"));
          break;
        case "ArrowDown":
          se || (se = true, xe("down"));
          break;
        case ",":
          be || (be = true, Ht.dispatch("view.zoom-in", V()), je(me));
          break;
        case ".":
          Se || (Se = true, Ht.dispatch("view.zoom-out", V()), je(me));
          break;
        case "+":
          D.preventDefault(), Ht.dispatch("tile-layer.next", gt(D));
          break;
        case "_":
          D.preventDefault(), Ht.dispatch("tile-layer.previous", gt(D));
          break;
        default:
          Ht.dispatchShortcut(iu(D), gt(D));
          break;
      }
    }
    function gt(D, me = {}) {
      return {
        source: "keyboard",
        event: D,
        target: D.target,
        simulator: ke,
        tileRenderer: h,
        tileLayersLength: r.length,
        args: me
      };
    }
    function nn(D) {
      const me = D.key;
      switch (me === "Shift" && (R(ae, false), ze()), me === "Control" && (O = false), me) {
        case "ArrowLeft":
          Te = false, We("left");
          break;
        case "ArrowRight":
          pe = false, We("right");
          break;
        case "ArrowDown":
          se = false, We("down");
          break;
        case "ArrowUp":
          Ce = false, We("up");
          break;
        case ",":
          be = false, ot(me);
          break;
        case ".":
          Se = false, ot(me);
          break;
      }
    }
    function xt(D) {
      if (!h || !ke) return;
      D.preventDefault(), D.stopPropagation();
      const Xe = 1 + (D.deltaY > 0 ? -Me : Me);
      h.zoomBy(Xe), ke.render();
    }
    function Mn(D) {
      ke && ke.setTileSet(D);
    }
    function y(D) {
      !h || !ke || (h.tileLayer = D, ke.render());
    }
    function kt() {
      c && document.activeElement !== c && c.focus();
    }
    function pn(D) {
      if (D.rotationRate) {
        const { alpha: me, beta: Xe, gamma: lt } = D.rotationRate;
        console.log(`TileView: handleDeviceMotion: event: ${D} alpha: ${me} beta: ${Xe} gamma: ${lt}`);
      }
    }
    zr(() => {
      if (console.log("TileView.svelte: onMount"), typeof window < "u" && (window.addEventListener("devicemotion", pn, false), c)) {
        const D = c;
        D.addEventListener("mouseenter", () => {
          D.focus();
        });
      }
    }), Wl(() => {
      if (console.log("TileView.svelte: onDestroy"), ot(null), j(), typeof window < "u") {
        if (window.removeEventListener("mousemove", U), window.removeEventListener("mouseup", Y), window.removeEventListener("devicemotion", pn), c) {
          const D = c;
          D.removeEventListener("wheel", xt), D.removeEventListener("mouseenter", () => {
            D.focus();
          });
        }
        window.removeEventListener("resize", Wn);
      }
      v = false, g = false, h = null, Ve && (Ve.disconnect(), console.log("TileView.svelte: ResizeObserver disconnected."));
    });
    function Wn() {
      requestAnimationFrame(Zn);
    }
    var er = {
      initialize: $e,
      render: ze,
      shake: jt,
      setRemoteCursors: dr,
      drawsPointer: Sn,
      liftPointer: Oe,
      drawsOverlays: Gt,
      getView: ln,
      setView: qr,
      getMapViewport: ui,
      trackMouse: Pr,
      onmousedown: et,
      onmousemove: st,
      onmouseup: Qe,
      onkeydown: yt,
      onkeyup: nn,
      onwheel: xt,
      setTileSet: Mn,
      setTileLayer: y,
      refocusCanvas: kt
    }, Bt = lb();
    let Qt;
    return un(Bt, (D) => c = D, () => c), ge((D) => Qt = Et(Bt, "", Qt, D), [
      () => ({
        cursor: a(L) ? "none" : gg(Ct.activeToolId, a(m), a(ae))
      })
    ]), ee("mousedown", Bt, et), ee("mousemove", Bt, st), ee("mouseup", Bt, Qe), ee("keydown", Bt, yt), ee("keyup", Bt, nn), An("mouseleave", Bt, () => {
      a(m) || (b = false, A = false, I = null, Ct.setHoverTile(null), ze());
    }), ee("contextmenu", Bt, (D) => D.preventDefault()), q(t, Bt), _t(er);
  }
  on([
    "mousedown",
    "mousemove",
    "mouseup",
    "keydown",
    "keyup",
    "contextmenu"
  ]);
  const wl = "micropolis-tools-shown", kl = "micropolis-tools-width", Or = 110, qd = 360;
  function ub() {
    var _a2;
    try {
      return ((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(wl)) !== "0";
    } catch {
      return true;
    }
  }
  function db() {
    var _a2;
    try {
      const t = Number((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(kl));
      return Number.isFinite(t) && t > 0 ? Math.max(Or, Math.min(qd, t)) : null;
    } catch {
      return null;
    }
  }
  const rn = Rt({
    shown: ub(),
    width: db()
  });
  function Si(t) {
    rn.width = t === null ? null : Math.round(Math.max(Or, Math.min(qd, t)));
    try {
      rn.width === null ? localStorage.removeItem(kl) : localStorage.setItem(kl, String(rn.width));
    } catch {
    }
  }
  function oo() {
    rn.shown = !rn.shown;
    try {
      rn.shown ? localStorage.removeItem(wl) : localStorage.setItem(wl, "0");
    } catch {
    }
  }
  let Vd = null;
  function gu(t) {
    Vd = t;
  }
  function vu(t, e) {
    Vd == null ? void 0 : Vd(t, e);
  }
  var fb = ie('<span class="ghost svelte-1r4g0cb" aria-hidden="true"> </span>'), hb = ie('<span class="afterimage svelte-1r4g0cb" data-part="afterimage"><!> <span class="now svelte-1r4g0cb"> </span></span>');
  function Sl(t, e) {
    St(e, true);
    let n = Mt(e, "ghosts", 19, () => []), r = Mt(e, "linger", 3, 240), i = X(Rt([])), o = X(0), c = null, u = 0;
    ft(() => {
      const k = e.value, x = n();
      if (c !== null && c !== k) {
        const b = performance.now(), A = [
          c,
          ...x
        ].filter((_) => _ !== k), L = gr(() => a(i).filter((_) => b - _.at < r()));
        R(i, [
          ...L,
          ...A.map((_) => ({
            text: _,
            at: b,
            id: u++
          }))
        ], true);
      }
      c = k;
    }), ft(() => {
      if (!a(i).length) return;
      let k = requestAnimationFrame(function x(b) {
        R(o, b, true), a(i).some((A) => b - A.at < r()) ? k = requestAnimationFrame(x) : R(i, [], true);
      });
      return () => cancelAnimationFrame(k);
    });
    const f = (k) => Math.max(0, 1 - (a(o) - k.at) / r());
    var h = hb(), v = M(h);
    ct(v, 17, () => a(i), (k) => k.id, (k, x) => {
      var b = fb();
      let A;
      var L = M(b, true);
      S(b), ge((_) => {
        A = Et(b, "", A, _), re(L, a(x).text);
      }, [
        () => ({
          "--fade": f(a(x))
        })
      ]), q(k, b);
    });
    var g = P(v, 2), m = M(g, true);
    S(g), S(h), ge(() => re(m, e.value)), q(t, h), _t();
  }
  var pb = ie('<span class="date svelte-12d2vi7" data-part="date"><!> <!></span>');
  function mb(t, e) {
    St(e, true);
    let n = Mt(e, "monthNames", 3, jm), r = Mt(e, "linger", 3, 240), i = null;
    const o = he(() => {
      const v = {
        month: e.month,
        year: e.year
      }, g = i ? Gm(i, v) : {
        months: [],
        years: []
      };
      return i = v, g;
    }), c = (v) => n()[(v % 12 + 12) % 12] ?? "";
    var u = pb(), f = M(u);
    {
      let v = he(() => c(e.month)), g = he(() => a(o).months.map(c));
      Sl(f, {
        get value() {
          return a(v);
        },
        get ghosts() {
          return a(g);
        },
        get linger() {
          return r();
        }
      });
    }
    var h = P(f, 2);
    {
      let v = he(() => String(e.year)), g = he(() => a(o).years.map(String));
      Sl(h, {
        get value() {
          return a(v);
        },
        get ghosts() {
          return a(g);
        },
        get linger() {
          return r();
        }
      });
    }
    S(u), q(t, u), _t();
  }
  var gb = ie('<div class="gauge svelte-14mg002" role="meter"><div class="track svelte-14mg002"><div class="bar svelte-14mg002"></div> <div class="zero svelte-14mg002"></div></div> <span class="key svelte-14mg002"> </span></div>'), vb = ie('<div data-panel-body="demand"></div>');
  function Yd(t, e) {
    St(e, true);
    let n = Mt(e, "compact", 3, false);
    const r = he(() => {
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
    var i = vb();
    let o;
    ct(i, 21, () => a(r), (c) => c.key, (c, u) => {
      var f = gb();
      fe(f, "aria-valuemin", -100), fe(f, "aria-valuemax", 100);
      var h = M(f), v = M(h);
      let g;
      sn(2), S(h);
      var m = P(h, 2), k = M(m, true);
      S(m), S(f), ge((x, b) => {
        fe(f, "aria-label", `${a(u).name ?? ""} demand`), fe(f, "aria-valuenow", x), g = Et(v, "", g, b), re(k, a(u).key);
      }, [
        () => Math.round(a(u).value * 100),
        () => ({
          background: a(u).colour,
          height: `${Math.abs(a(u).value) * 50}%`,
          bottom: a(u).value >= 0 ? "50%" : `${50 - Math.abs(a(u).value) * 50}%`
        })
      ]), q(c, f);
    }), S(i), ge(() => o = tt(i, 1, "demand svelte-14mg002", null, o, {
      compact: n()
    })), q(t, i), _t();
  }
  const Po = Rt({
    open: false
  });
  function jd() {
    Po.open = !Po.open;
  }
  const Pn = Rt({
    text: "",
    x: 0,
    y: 0,
    below: 0
  });
  function Ji() {
    Pn.text = "";
  }
  function Xn(t, e) {
    let n = e;
    const r = () => {
      const i = t.getBoundingClientRect();
      Pn.text = n, Pn.x = i.left + i.width / 2, Pn.y = i.bottom + 6, Pn.below = i.top;
    };
    return t.addEventListener("pointerenter", r), t.addEventListener("pointerleave", Ji), t.addEventListener("pointerdown", Ji), {
      update(i) {
        n = i, Pn.text && r();
      },
      destroy() {
        t.removeEventListener("pointerenter", r), t.removeEventListener("pointerleave", Ji), t.removeEventListener("pointerdown", Ji), Ji();
      }
    };
  }
  const _l = [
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
  ], yb = (t) => typeof t == "string" && _l.includes(t), Gd = "micropolis-stack", _i = 220, bb = 640;
  function xl() {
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
  function Xd(t) {
    const e = xl();
    if (!t || typeof t != "object") return e;
    const n = t;
    if (n.format !== "micropolis-stack") return e;
    const r = /* @__PURE__ */ new Set(), i = [];
    for (const o of Array.isArray(n.entries) ? n.entries : []) {
      if (!o || !yb(o.panel) || r.has(o.panel)) continue;
      r.add(o.panel);
      const c = typeof o.height == "number" ? Zd(o.height) : void 0;
      i.push(c === void 0 ? {
        panel: o.panel,
        open: !!o.open
      } : {
        panel: o.panel,
        open: !!o.open,
        height: c
      });
    }
    return _l.forEach((o, c) => {
      if (r.has(o)) return;
      const u = _l.slice(0, c).reverse().find((h) => r.has(h)), f = u ? i.findIndex((h) => h.panel === u) + 1 : i.length;
      i.splice(f, 0, {
        panel: o,
        open: false
      }), r.add(o);
    }), {
      ...e,
      name: typeof n.name == "string" ? n.name : e.name,
      shown: typeof n.shown == "boolean" ? n.shown : e.shown,
      width: typeof n.width == "number" ? Kd(n.width) : e.width,
      entries: i
    };
  }
  const Kd = (t) => Math.round(Math.max(_i, Math.min(bb, t))), Jd = 40, Qd = 2e3, Zd = (t) => Math.round(Math.max(Jd, Math.min(Qd, t)));
  function wb() {
    var _a2;
    try {
      const t = (_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Gd);
      return t ? Xd(JSON.parse(t)) : xl();
    } catch {
      return xl();
    }
  }
  const dt = Rt(wb()), Mo = Rt({
    panel: null,
    at: 0
  });
  function ci() {
    var _a2;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem(Gd, JSON.stringify(dt));
    } catch {
    }
  }
  function ec(t) {
    return dt.entries.find((e) => e.panel === t);
  }
  function ws(t, e) {
    const n = ec(t);
    n && (n.open = e, ci());
  }
  function Ra(t) {
    const e = ec(t);
    e && ws(t, !e.open);
  }
  function Tl(t, e) {
    const n = dt.entries.findIndex((r) => r.panel === t);
    if (n < 0) return -1;
    for (let r = n + e; r >= 0 && r < dt.entries.length; r += e) if (dt.entries[r].open) return r;
    return -1;
  }
  function yu(t, e) {
    const n = dt.entries.findIndex((o) => o.panel === t), r = Tl(t, e);
    if (n < 0 || r < 0) return;
    const [i] = dt.entries.splice(n, 1);
    dt.entries.splice(r, 0, i), ci();
  }
  function Zr(t, e) {
    const n = ec(t);
    n && (e === null ? delete n.height : n.height = Zd(e), ci());
  }
  function bu(t, e) {
    const n = dt.entries.findIndex((i) => i.panel === t);
    if (n < 0) return;
    const [r] = dt.entries.splice(n, 1);
    e === "top" ? dt.entries.unshift(r) : dt.entries.push(r), ci();
  }
  function ao(t) {
    dt.shown = t, ci();
  }
  function Gs(t) {
    dt.width = Kd(t), ci();
  }
  function Di(t) {
    dt.shown = true, ws(t, true), Mo.panel = t, Mo.at = Date.now();
  }
  let El = null;
  function wu(t) {
    El = t;
  }
  let Jr = null;
  const ku = () => JSON.stringify({
    shown: dt.shown,
    entries: dt.entries
  });
  function kb(t, e) {
    if (Jr && Jr.key === t && Jr.after === ku()) {
      const o = Jr;
      if (Jr = null, !o.shown) ao(false);
      else if (o.opened.length) for (const c of o.opened) ws(c, false);
      else El == null ? void 0 : El.set(o.scroll);
      return;
    }
    const n = dt.shown, r = (El == null ? void 0 : El.get()) ?? 0, i = e.filter((o) => {
      var _a2;
      return !((_a2 = dt.entries.find((c) => c.panel === o)) == null ? void 0 : _a2.open);
    });
    for (const o of e) Di(o);
    Jr = {
      key: t,
      shown: n,
      opened: i,
      scroll: r,
      after: ku()
    };
  }
  function Sb() {
    Jr = null;
  }
  const _b = () => JSON.stringify(dt, null, 2);
  function xb(t) {
    const e = Xd(JSON.parse(t));
    Object.assign(dt, e), ci();
  }
  const ef = [
    "road",
    "police",
    "fire"
  ], Tb = {
    road: 0,
    police: 1,
    fire: 2
  }, Eb = {
    road: "Transportation",
    police: "Police",
    fire: "Fire"
  };
  let oi = null, Er = X(false), Es = X(0);
  function As() {
    var _a2;
    return ((_a2 = K.attachedSimulator) == null ? void 0 : _a2.micropolis) ?? null;
  }
  function Ab() {
    K.budgetRevision, K.totalFunds, K.cityTax;
    const t = As(), e = (f) => {
      if (!t) return {
        percent: 1,
        requested: 0,
        granted: 0
      };
      const h = t[`${f}Percent`], v = Number(t[`${f}Fund`]);
      return {
        percent: h,
        requested: v,
        granted: Math.floor(v * h)
      };
    }, n = e("road"), r = e("police"), i = e("fire"), o = t ? Number(t.taxFund) : 0, c = t ? Number(t.totalFunds) : 0, u = o - n.granted - r.granted - i.granted;
    return {
      tax: (t == null ? void 0 : t.cityTax) ?? 0,
      road: n,
      police: r,
      fire: i,
      collected: o,
      cashFlow: u,
      previous: c - (a(Er) ? u : 0),
      current: c,
      auto: (t == null ? void 0 : t.autoBudget) ?? true,
      waiting: a(Er)
    };
  }
  function tc(t) {
    As() && (K.poke.setCityTax(Math.max(0, Math.min(20, Math.round(t)))), Ut(Es));
  }
  function tf(t, e) {
    const n = As();
    n && (n.setFundingPercent(Tb[t], Math.max(0, Math.min(1, e))), Ut(Es));
  }
  function Pb(t) {
    As() && (K.poke.setAutoBudget(t), Ut(Es));
  }
  function Mb() {
    const t = K.attachedSimulator;
    t && oi && !oi.wasPaused && t.setPaused(false), K.syncFromEngine();
  }
  function nf() {
    a(Er) && (R(Er, false), K.clearBudgetModalRequest(), Mb(), oi = null, Ut(Es));
  }
  function Cb() {
    if (!(!a(Er) || !oi)) {
      tc(oi.tax);
      for (const t of ef) tf(t, oi.percents[t]);
      nf();
    }
  }
  function Rb() {
    const t = As(), e = K.attachedSimulator;
    !t || !e || (a(Er) || (oi = {
      tax: t.cityTax,
      percents: {
        road: t.roadPercent,
        police: t.policePercent,
        fire: t.firePercent
      },
      wasPaused: e.paused
    }), R(Er, true), queueMicrotask(() => {
      a(Er) && (e.setPaused(true), K.syncFromEngine());
    }), Ut(Es));
  }
  function Ib() {
    return K.registerBudgetWait(Rb), () => K.registerBudgetWait(null);
  }
  function Lb() {
    return a(Er);
  }
  var Ob = ie('<div class="scrub svelte-15fxgtu" role="group"><div class="scrub-head svelte-15fxgtu"><span> </span><span class="scrub-value svelte-15fxgtu"> </span></div> <input type="range" step="1" class="svelte-15fxgtu"/> <div class="scrub-ends svelte-15fxgtu"><span> </span><span> </span></div></div>'), Fb = ie('<div class="hud-feedback svelte-15fxgtu"> </div>'), Db = ie('<div data-shake="" aria-live="polite"><div class="hud-row hud-row-primary svelte-15fxgtu"><button type="button" class="hot hud-funds svelte-15fxgtu"><!></button> <span class="hud-date svelte-15fxgtu"><button type="button" class="hot svelte-15fxgtu"><!></button> \xB7 <button type="button" class="hot svelte-15fxgtu"> </button></span></div> <div class="hud-row hud-meta svelte-15fxgtu"><button type="button" class="hot hud-rci svelte-15fxgtu"><!></button> <button type="button" class="hot hud-tax svelte-15fxgtu"> </button> <button type="button"> </button> <button type="button" class="hot hud-help svelte-15fxgtu" aria-label="Keys and help">?</button></div> <!> <!></div>');
  function Nb(t, e) {
    St(e, true);
    const n = he(() => K.totalFunds), r = he(() => `${K.cityMonth}/${K.cityYear} \xB7 ${K.cityName || "Micropolis"}`), i = he(() => K.simPaused ? "Paused" : $i(K.speedId).label), o = he(() => `Tax: ${K.cityTax}%`);
    let c = X(null), u = X(null), f = X(false);
    const h = (J, U) => {
      const te = U == null ? void 0 : U.getBoundingClientRect();
      return !!te && J.clientX >= te.left && J.clientX <= te.right && J.clientY >= te.top && J.clientY <= te.bottom;
    };
    ft(() => {
      const J = (U) => {
        R(f, h(U, a(c)) || a(m) !== null, true);
      };
      return addEventListener("pointermove", J, {
        passive: true
      }), () => removeEventListener("pointermove", J);
    });
    const v = (...J) => kb(`hud-${J.join("+")}`, J), g = 240;
    let m = X(null);
    const k = (J) => J === "tax" ? {
      min: 0,
      max: 20
    } : {
      min: 0,
      max: lr.length - 1
    }, x = (J) => J === "tax" ? K.cityTax : Math.max(0, lr.findIndex((U) => U.id === K.speedId));
    function b(J, U) {
      if (J === "tax") U !== K.cityTax && tc(U);
      else {
        const te = lr[U];
        te && te.id !== K.speedId && Ht.dispatch(`sim.speed.${te.id}`, {
          source: "panel"
        });
      }
    }
    const A = he(() => a(m) ? x(a(m).kind) : 0), L = he(() => {
      var _a2;
      return a(m) ? a(m).kind === "tax" ? `${a(A)}%` : ((_a2 = lr[a(A)]) == null ? void 0 : _a2.label) ?? "" : "";
    });
    function _(J, U) {
      if (J.button !== 0) return;
      J.preventDefault();
      const te = J.currentTarget;
      te.setPointerCapture(J.pointerId);
      const { min: ne, max: Le } = k(U), Re = x(U), ut = te.getBoundingClientRect(), Y = Math.max(4, Math.min(innerWidth - g - 4, J.clientX - (Re - ne) / (Le - ne) * g));
      R(m, {
        kind: U,
        left: Y,
        top: ut.bottom + 6,
        startX: J.clientX,
        start: Re,
        dragging: true,
        moved: false
      }, true);
    }
    function N(J) {
      var _a2;
      if (!((_a2 = a(m)) == null ? void 0 : _a2.dragging)) return;
      const { min: U, max: te } = k(a(m).kind);
      Math.abs(J.clientX - a(m).startX) > 3 && (a(m).moved = true);
      const ne = Math.max(U, Math.min(te, Math.round(a(m).start + (J.clientX - a(m).startX) / g * (te - U))));
      b(a(m).kind, ne);
    }
    function T() {
      if (!a(m)) return;
      const { kind: J, moved: U } = a(m);
      R(m, null), U || v(J === "tax" ? "budget" : "speed");
    }
    function I(J) {
      var _a2;
      !a(m) || a(m).dragging || ((_a2 = J.target) == null ? void 0 : _a2.closest(".scrub, .hud-tax, .hud-speed")) || R(m, null);
    }
    function O(J) {
      if (!a(m)) return;
      if (J.key === "Escape") {
        R(m, null);
        return;
      }
      const U = J.key === "ArrowRight" || J.key === "ArrowUp" ? 1 : J.key === "ArrowLeft" || J.key === "ArrowDown" ? -1 : 0;
      if (!U) return;
      J.preventDefault(), J.stopPropagation();
      const { min: te, max: ne } = k(a(m).kind);
      b(a(m).kind, Math.max(te, Math.min(ne, x(a(m).kind) + U)));
    }
    var B = Db();
    An("pointerdown", Wr, I), An("keydown", Wr, O, true);
    let z;
    var ce = M(B), ae = M(ce), ye = M(ae);
    {
      let J = he(() => `$${a(n).toLocaleString()}`);
      Sl(ye, {
        get value() {
          return a(J);
        }
      });
    }
    S(ae), Gn(ae, (J, U) => Xn == null ? void 0 : Xn(J, U), () => "Money: click to see the Budget; click again to put it away");
    var G = P(ae, 2), le = M(G), Te = M(le);
    mb(Te, {
      get month() {
        return K.cityMonth;
      },
      get year() {
        return K.cityYear;
      }
    }), S(le), Gn(le, (J, U) => Xn == null ? void 0 : Xn(J, U), () => "The date: click to see the Graphs; click again to put them away");
    var pe = P(le, 2), Ce = M(pe, true);
    S(pe), Gn(pe, (J, U) => Xn == null ? void 0 : Xn(J, U), () => "The city: click to see how it is doing, its Evaluation; click again to put it away"), S(G), S(ce);
    var se = P(ce, 2), be = M(se), Se = M(be);
    Yd(Se, {
      compact: true
    }), S(be), Gn(be, (J, U) => Xn == null ? void 0 : Xn(J, U), () => "Demand for residential, commercial and industrial zones: click to see the Demand panel");
    var Me = P(be, 2), ve = M(Me, true);
    S(Me), Gn(Me, (J, U) => Xn == null ? void 0 : Xn(J, U), () => "Tax: press and drag right for higher, left for lower. Click to see the Budget; click again to put it away");
    var H = P(Me, 2);
    let Z;
    var we = M(H, true);
    S(H), Gn(H, (J, U) => Xn == null ? void 0 : Xn(J, U), () => "Speed: press and drag right for faster, left for slower. Click to see the Speed panel; click again to put it away");
    var _e = P(H, 2);
    un(_e, (J) => R(u, J), () => a(u)), Gn(_e, (J, U) => Xn == null ? void 0 : Xn(J, U), () => "Keys and help (or press ?)"), S(se);
    var Q = P(se, 2);
    {
      var ke = (J) => {
        const U = he(() => k(a(m).kind));
        var te = Ob();
        let ne;
        var Le = M(te), Re = M(Le), ut = M(Re, true);
        S(Re);
        var Y = P(Re), ue = M(Y, true);
        S(Y), S(Le);
        var V = P(Le, 2);
        qt(V);
        var Ye = P(V, 2), Ne = M(Ye), Be = M(Ne, true);
        S(Ne);
        var rt = P(Ne), Ze = M(rt, true);
        S(rt), S(Ye), S(te), ge(() => {
          fe(te, "aria-label", a(m).kind === "tax" ? "Tax rate" : "Speed"), ne = Et(te, "", ne, {
            left: `${a(m).left ?? ""}px`,
            top: `${a(m).top ?? ""}px`,
            width: "240px"
          }), re(ut, a(m).kind === "tax" ? "Tax" : "Speed"), re(ue, a(L)), fe(V, "min", a(U).min), fe(V, "max", a(U).max), Hn(V, a(A)), fe(V, "aria-label", a(m).kind === "tax" ? "Tax rate" : "Speed"), re(Be, a(m).kind === "tax" ? "lower" : "slower"), re(Ze, a(m).kind === "tax" ? "higher" : "faster");
        }), ee("input", V, (j) => a(m) && b(a(m).kind, Number(j.currentTarget.value))), q(J, te);
      };
      Ie(Q, (J) => {
        a(m) && J(ke);
      });
    }
    var Ve = P(Q, 2);
    {
      var Ke = (J) => {
        var U = Fb(), te = M(U, true);
        S(U), ge(() => re(te, Ct.lastToolFeedback)), q(J, U);
      };
      Ie(Ve, (J) => {
        Ct.lastToolFeedback && J(Ke);
      });
    }
    S(B), un(B, (J) => R(c, J), () => a(c)), ge(() => {
      z = tt(B, 1, "game-hud svelte-15fxgtu", null, z, {
        "beside-toggle": !rn.shown,
        "see-through": a(f)
      }), fe(G, "title", a(r)), re(Ce, K.cityName || "Micropolis"), re(ve, a(o)), Z = tt(H, 1, "hot hud-speed svelte-15fxgtu", null, Z, {
        paused: K.simPaused
      }), re(we, a(i));
    }), ee("click", ae, () => v("budget")), ee("click", le, () => v("graph")), ee("click", pe, () => v("evaluation")), ee("click", be, () => v("demand")), ee("pointerdown", Me, (J) => _(J, "tax")), ee("pointermove", Me, N), ee("pointerup", Me, T), An("pointercancel", Me, T), ee("pointerdown", H, (J) => _(J, "speed")), ee("pointermove", H, N), ee("pointerup", H, T), An("pointercancel", H, T), ee("click", _e, function(...J) {
      jd == null ? void 0 : jd.apply(this, J);
    }), q(t, B), _t();
  }
  on([
    "click",
    "pointerdown",
    "pointermove",
    "pointerup",
    "input"
  ]);
  const Ub = [
    {
      title: "Tools",
      rows: jl.flatMap((t) => t.tools.filter((e) => e.shortcut).map((e) => ({
        keys: e.shortcut,
        action: kd(e)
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
      rows: []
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
  var Bb = ie('<div class="help-row svelte-11f9ikf"><dt class="svelte-11f9ikf"><kbd class="svelte-11f9ikf"> </kbd></dt> <dd class="svelte-11f9ikf"> </dd></div>'), $b = ie('<section class="help-section svelte-11f9ikf"><h3 class="svelte-11f9ikf"> </h3> <dl class="help-list svelte-11f9ikf"></dl></section>'), Wb = ie('<div class="help-backdrop svelte-11f9ikf" role="presentation"></div> <div class="help-modal svelte-11f9ikf" role="dialog" aria-labelledby="help-title" aria-modal="true"><header class="help-header svelte-11f9ikf"><h2 id="help-title" class="svelte-11f9ikf">Keyboard shortcuts</h2> <button type="button" class="help-close svelte-11f9ikf" aria-label="Close help">\xD7</button></header> <div class="help-body svelte-11f9ikf"></div> <section class="help-section help-more svelte-11f9ikf"><h3 class="svelte-11f9ikf">Read more</h3> <ul class="svelte-11f9ikf"><li><a target="_blank" rel="noopener" class="svelte-11f9ikf">Playing Micropolis</a>: this screen, its panels and keys</li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">Tutorial</a>: build a city step by step</li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">Reference</a>: every tool, window and menu</li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">Inside the simulator</a>: how the city works</li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">The whole manual</a></li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">About Micropolis</a></li></ul></section> <p class="help-footer svelte-11f9ikf">Micropolis in WebAssembly \u2014 classic SimCity lineage, ported by Don Hopkins. <a href="https://github.com/SimHacker/MicropolisCore" target="_blank" rel="noopener noreferrer" class="svelte-11f9ikf">GitHub</a></p></div>', 1);
  function zb(t, e) {
    St(e, true);
    const n = he(() => Po.open);
    function r() {
      Po.open = false;
    }
    const i = jd;
    function o(h) {
      return h.key === "?" || h.key === "/" && h.shiftKey;
    }
    zr(() => {
      const h = (v) => {
        if (!(!a(n) && !Ya())) {
          if (o(v)) {
            v.preventDefault(), v.stopImmediatePropagation(), i();
            return;
          }
          if (a(n)) {
            if (v.key === "Escape") {
              v.preventDefault(), v.stopImmediatePropagation(), r();
              return;
            }
            v.stopImmediatePropagation();
          }
        }
      };
      return window.addEventListener("keydown", h, true), () => window.removeEventListener("keydown", h, true);
    });
    var c = $n(), u = vt(c);
    {
      var f = (h) => {
        var v = Wb(), g = vt(v), m = P(g, 2), k = M(m), x = P(M(k), 2);
        S(k);
        var b = P(k, 2);
        ct(b, 21, () => Ub, (Te) => Te.title, (Te, pe) => {
          var Ce = $b(), se = M(Ce), be = M(se, true);
          S(se);
          var Se = P(se, 2);
          ct(Se, 21, () => a(pe).rows, (Me) => Me.keys + Me.action, (Me, ve) => {
            var H = Bb(), Z = M(H), we = M(Z), _e = M(we, true);
            S(we), S(Z);
            var Q = P(Z, 2), ke = M(Q, true);
            S(Q), S(H), ge(() => {
              re(_e, a(ve).keys), re(ke, a(ve).action);
            }), q(Me, H);
          }), S(Se), S(Ce), ge(() => re(be, a(pe).title)), q(Te, Ce);
        }), S(b);
        var A = P(b, 2), L = P(M(A), 2), _ = M(L), N = M(_);
        sn(), S(_);
        var T = P(_, 2), I = M(T);
        sn(), S(T);
        var O = P(T, 2), B = M(O);
        sn(), S(O);
        var z = P(O, 2), ce = M(z);
        sn(), S(z);
        var ae = P(z, 2), ye = M(ae);
        S(ae);
        var G = P(ae, 2), le = M(G);
        S(G), S(L), S(A), sn(2), S(m), ge((Te, pe, Ce, se, be, Se) => {
          fe(N, "href", Te), fe(I, "href", pe), fe(B, "href", Ce), fe(ce, "href", se), fe(ye, "href", be), fe(le, "href", Se);
        }, [
          () => zn("/guide.html"),
          () => zn("/manual/tutorial.html"),
          () => zn("/manual/reference.html"),
          () => zn("/manual/inside.html"),
          () => zn("/manual/index.html"),
          () => zn("/about.html")
        ]), ee("click", g, r), ee("click", x, r), q(h, v);
      };
      Ie(u, (h) => {
        a(n) && h(f);
      });
    }
    q(t, c), _t();
  }
  on([
    "click"
  ]);
  const En = "center", Bn = (t) => (t % 360 + 360) % 360, nc = (t, e) => Bn(Math.atan2(t, -e) * 180 / Math.PI), rc = (t) => {
    const e = t * Math.PI / 180;
    return {
      x: Math.sin(e),
      y: -Math.cos(e)
    };
  }, ni = (t, e) => {
    const n = Math.abs(Bn(t) - Bn(e));
    return n > 180 ? 360 - n : n;
  }, Al = 1e-9, rf = (t, e) => t.subtend >= 360 || ni(e, t.direction) <= t.subtend / 2 + Al, sf = (t, e) => e.inner ?? t.center.radius, Hb = (t, e, n) => n >= sf(t, e) && (e.outer == null || n < e.outer);
  function qb(t, e, n) {
    const r = Math.hypot(e, n);
    if (r < t.center.radius) return t.center.target ? En : null;
    const i = nc(e, n);
    let o = null;
    for (const c of t.slices) c.enabled === false || !Hb(t, c, r) || !rf(c, i) || (!o || ni(i, c.direction) < ni(i, o.direction) - Al || Math.abs(ni(i, c.direction) - ni(i, o.direction)) <= Al && (c.ring ?? 0) < (o.ring ?? 0)) && (o = c);
    return (o == null ? void 0 : o.id) ?? null;
  }
  function Su(t, e, n) {
    for (let r = t.length - 1; r >= 0; r--) {
      const i = t[r];
      if (e >= i.x && e < i.x + i.w && n >= i.y && n < i.y + i.h) return i.id;
    }
    return null;
  }
  function Pl(t, e, n) {
    const r = t.slices.filter((c) => c.enabled !== false);
    if (!r.length) return null;
    const i = Math.min(...r.map((c) => c.ring ?? 0));
    let o = null;
    for (const c of r) (c.ring ?? 0) !== i || !rf(c, e) || (!o || ni(e, c.direction) < ni(e, o.direction)) && (o = c);
    return (o == null ? void 0 : o.id) ?? null;
  }
  function _u(t, e, n) {
    const r = sf(t, e), i = e.outer ?? n, o = (g) => +g.toFixed(3);
    if (e.subtend >= 360) {
      const g = (m) => `M ${o(m)} 0 A ${o(m)} ${o(m)} 0 1 1 ${o(-m)} 0 A ${o(m)} ${o(m)} 0 1 1 ${o(m)} 0 Z`;
      return r > 0 ? `${g(i)} ${g(r)}` : g(i);
    }
    const c = e.direction - e.subtend / 2, u = e.direction + e.subtend / 2, f = (g, m) => {
      const k = rc(g);
      return `${o(k.x * m)} ${o(k.y * m)}`;
    }, h = e.subtend > 180 ? 1 : 0, v = r > 0 ? `L ${f(u, r)} A ${o(r)} ${o(r)} 0 ${h} 0 ${f(c, r)}` : "L 0 0";
    return `M ${f(c, i)} A ${o(i)} ${o(i)} 0 ${h} 1 ${f(u, i)} ${v} Z`;
  }
  function of(t) {
    const { count: e, first: n = 0, clockwise: r = true, gap: i = 0, inner: o, outer: c, ring: u } = t;
    if (!(e >= 1)) return [];
    const f = 360 / e, h = t.prefix ?? (u ? `r${u}s` : "s");
    return Array.from({
      length: e
    }, (v, g) => {
      var _a2;
      const m = {
        id: ((_a2 = t.ids) == null ? void 0 : _a2[g]) ?? `${h}${g}`,
        direction: Bn(n + (r ? 1 : -1) * g * f),
        subtend: Math.max(0, f - i)
      };
      return o !== void 0 && (m.inner = o), c !== void 0 && (m.outer = c), u !== void 0 && (m.ring = u), m;
    });
  }
  function Vb(t, e = {}) {
    const n = [
      ...t
    ].map((o) => ({
      ...o,
      direction: Bn(o.direction)
    })).sort((o, c) => o.direction - c.direction), r = n.length, i = e.gap ?? 0;
    return n.map((o, c) => {
      const u = n[(c + r - 1) % r].direction, f = n[(c + 1) % r].direction, h = r === 1 ? 180 : Bn(o.direction - u) / 2, v = r === 1 ? 180 : Bn(f - o.direction) / 2, g = {
        id: o.id,
        direction: Bn(o.direction + (v - h) / 2),
        subtend: Math.max(0, h + v - i)
      };
      return e.inner !== void 0 && (g.inner = e.inner), e.outer !== void 0 && (g.outer = e.outer), e.ring !== void 0 && (g.ring = e.ring), g;
    });
  }
  const Ia = 10;
  function Yb(t, e, n = false, r = {}) {
    const i = Bn(t), o = rc(i), c = i <= Ia || i >= 360 - Ia, u = Math.abs(i - 180) <= Ia;
    if (n) {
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
    const f = {
      x: o.x * e,
      y: o.y * e,
      rotate: 0
    };
    if (c) return {
      ...f,
      anchor: "middle",
      baseline: "auto",
      justify: "bottom",
      flow: "up"
    };
    if (u) return {
      ...f,
      anchor: "middle",
      baseline: "hanging",
      justify: "top",
      flow: "down"
    };
    const h = i < 180, v = Math.abs(i - 90) <= 22.5 || Math.abs(i - 270) <= 22.5, g = i < 90 || i > 270, m = r.justify === "away" ? v ? "middle" : g ? "bottom" : "top" : "first", k = r.flow === "away" ? h ? "right" : "left" : m === "bottom" ? "up" : "down";
    return {
      ...f,
      anchor: h ? "start" : "end",
      baseline: "middle",
      justify: m,
      flow: k
    };
  }
  function jb(t, e, n = {}) {
    if (!t.length) return of({
      ...n,
      count: e.length,
      ids: e
    });
    const r = [
      ...t
    ].map((x) => ({
      ...x,
      direction: Bn(x.direction)
    })).sort((x, b) => x.direction - b.direction), i = r.map((x, b) => {
      const A = r[(b + 1) % r.length], L = r.length === 1 ? 360 : Bn(A.direction - x.direction) || 360;
      return {
        from: x.direction,
        size: L,
        count: 0,
        share: 0
      };
    }), o = i.reduce((x, b) => x + b.size, 0);
    for (const x of i) x.share = e.length * x.size / o, x.count = Math.floor(x.share);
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
    let f = 0;
    for (const x of i) for (let b = 1; b <= x.count; b++) u.push({
      id: e[f++],
      direction: Bn(x.from + x.size * b / (x.count + 1)),
      pinned: false
    });
    u.sort((x, b) => x.direction - b.direction);
    const h = u.length;
    if (h === 1) return Vb(u, n);
    const v = (x) => Bn(u[(x + 1) % h].direction - u[x].direction) || 360, g = u.map((x, b) => v(b) / 2), m = u.map((x, b) => v((b + h - 1) % h) / 2);
    u.forEach((x, b) => {
      if (!x.pinned) return;
      const A = Math.min(m[b], g[b]);
      m[b] = g[b] = A, g[(b + h - 1) % h] = v((b + h - 1) % h) - A, m[(b + 1) % h] = v(b) - A;
    });
    const k = n.gap ?? 0;
    return u.map((x, b) => {
      const A = x.direction - m[b], L = x.direction + g[b], _ = {
        id: x.id,
        direction: Bn((A + L) / 2),
        subtend: Math.max(0, L - A - k)
      };
      return n.inner !== void 0 && (_.inner = n.inner), n.outer !== void 0 && (_.outer = n.outer), n.ring !== void 0 && (_.ring = n.ring), _;
    });
  }
  function Gb(t, e, n, r = {}) {
    const i = r.gap ?? 4, o = r.step ?? 2, c = r.max ?? n + 240, u = (f) => {
      const h = t.map((v) => {
        const g = f - e;
        return {
          left: v.left + v.dx * g,
          right: v.right + v.dx * g,
          top: v.top + v.dy * g,
          bottom: v.bottom + v.dy * g
        };
      });
      for (let v = 0; v < h.length; v++) for (let g = v + 1; g < h.length; g++) {
        const m = h[v], k = h[g];
        if (m.left < k.right + i && k.left < m.right + i && m.top < k.bottom + i && k.top < m.bottom + i) return true;
      }
      return false;
    };
    for (let f = n; f < c; f += o) if (!u(f)) return f;
    return c;
  }
  const Xb = 12;
  function ai(t, e = []) {
    const n = t.count ?? e.length, r = t.evenify === false ? 0 : t.evenify === "always" ? 1 / 0 : t.evenify === true || t.evenify === void 0 ? Xb : t.evenify, i = n % 2 === 1 && n + 1 <= r ? n + 1 : n, o = of({
      ...t,
      count: i
    }), c = {};
    return o.forEach((u, f) => {
      const h = e[f];
      h && (c[u.id] = h);
    }), {
      kind: "pie",
      label: t.label,
      shape: {
        center: t.center ?? {
          radius: 12
        },
        slices: o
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
  const xu = (t) => !!t && t.kind !== "linear";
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
  const ds = "back";
  function Kb(t, e, n = "Back") {
    if (t.keepShape) return t;
    const r = t.shape.slices.map((u) => t.items[u.id]).filter((u) => !!u), i = r.map((u, f) => `i${f}`), o = jb([
      {
        id: ds,
        direction: e + 180
      }
    ], i), c = {
      [ds]: {
        label: n,
        action: ds
      }
    };
    return r.forEach((u, f) => c[i[f]] = u), {
      ...t,
      shape: {
        ...t.shape,
        slices: o
      },
      items: c
    };
  }
  const Tu = {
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
  function Eu(t) {
    return t ? Object.keys(Tu).filter((e) => t[e]).map((e) => `${Tu[e]}:${t[e]}`).join(";") : "";
  }
  const Jb = {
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
  class Qb {
    constructor(e, n = {}) {
      this.pie = e, this.phase = "closed", this.current = null, this.targets = [], this.x = 0, this.y = 0, this.movedAt = 0, this.furthest = 0, this.sx = 0, this.sy = 0, this.visible = false, this.restX = 0, this.restY = 0, this.nudged = 0, this.policy = {
        ...Jb,
        ...n
      };
    }
    get open() {
      return this.phase !== "closed";
    }
    get pulled() {
      var _a2, _b2;
      const e = this.current;
      if (e === null || e === En) return 0;
      const n = (_a2 = Dn(this.pie, e)) == null ? void 0 : _a2.pull;
      if (!n) return 1;
      const i = (((_b2 = this.pie.shape.slices.find((v) => v.id === e.split(".")[0])) == null ? void 0 : _b2.direction) ?? 0) * Math.PI / 180, o = (v, g) => v * Math.sin(i) - g * Math.cos(i), c = n.most ?? 1 / 0, [u, f] = [
        this.pullFrom(e),
        this.pie.shape.center.radius
      ], h = this.visible && Math.hypot(this.x, this.y) >= f ? o(this.x, this.y) - u : 0;
      return n.smooth ? Math.min(c, Math.max(0, 1 + h / (h > 0 ? n.step : Math.max(1, u - f)) + this.nudged / 10)) : Math.min(c, Math.max(1, 1 + Math.max(0, Math.floor(h / n.step)) + this.nudged));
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
      this.phase = "pressed", this.movedAt = e, this.visible = false, this.nudged = 0, this.x = this.y = this.sx = this.sy = this.furthest = this.restX = this.restY = 0, this.current = this.pie.shape.center.target && !this.pie.linear ? En : null, this.pie.linear && (this.visible = true), this.clock(e);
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
      const o = this.current;
      this.current = this.pick(), this.current !== o && (this.nudged = 0);
    }
    aim(e, n) {
      if (this.phase === "closed") return;
      const r = this.current;
      this.current = Pl(this.pie.shape, e) ?? this.current, this.current !== r && (this.nudged = 0), this.visible = true, this.clock(n);
    }
    choices() {
      var _a2, _b2;
      const e = this.pie.shape.center.target ? [
        En
      ] : [];
      for (const n of this.pie.shape.slices) {
        const r = this.pie.items[n.id];
        n.enabled === false || !r || ((r.label || !((_a2 = r.list) == null ? void 0 : _a2.length)) && e.push(n.id), (_b2 = r.list) == null ? void 0 : _b2.forEach((i, o) => e.push(`${n.id}.${o}`)));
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
      if (this.pie.linear) return Su(this.targets, this.x, this.y);
      const e = this.pie.shape, n = () => Math.hypot(this.sx, this.sy) >= this.policy.minMotion ? Pl(e, nc(this.sx, this.sy)) : this.current;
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
      return Su(this.targets, this.x, this.y) ?? qb(this.pie.shape, this.x, this.y);
    }
    choosable(e) {
      if (e === null) return false;
      if (e === En) return !!this.pie.shape.center.target;
      const n = Dn(this.pie, e);
      return n && n.list && !n.label ? false : n ? !n.disabled && (!(n.readout || n.info) || !!n.submenu) : this.policy.chooseEmpty;
    }
    release(e) {
      if (this.clock(e), this.phase === "closed") return null;
      if (this.phase === "pressed" && this.furthest <= this.policy.clickRadius && (this.current !== En || !this.policy.clickChoosesCenter) && this.policy.stayOpenOnClick) return this.phase = "clicked", this.visible = true, null;
      const r = this.current;
      return this.readable(r) ? this.stayToRead(r) : (this.close(), this.choosable(r) ? {
        chosen: r
      } : {
        cancelled: true
      });
    }
    readable(e) {
      if (e === null || e === En) return false;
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
  var Zb = ie('<span class="state svelte-aa7qmt" aria-hidden="true"> </span>'), ew = ie('<span class="mark svelte-aa7qmt" aria-hidden="true"> </span>'), tw = ie('<span tabindex="-1"><!> <!></span>'), nw = cr('<circle class="shadow svelte-aa7qmt"></circle>'), rw = cr("<path></path>"), iw = cr('<path class="lit svelte-aa7qmt"></path>'), sw = cr('<line class="edge svelte-aa7qmt"></line>'), ow = cr("<line></line>"), aw = cr('<line class="notch passed svelte-aa7qmt"></line>'), lw = ie("<div><!> <!></div>"), cw = ie('<span class="title svelte-aa7qmt"> </span>'), uw = ie("<span> </span>"), dw = ie('<div role="menu"><svg width="2" height="2" viewBox="-1 -1 2 2" overflow="visible" aria-hidden="true" class="svelte-aa7qmt"><defs><radialGradient gradientUnits="userSpaceOnUse" cx="0" cy="0"><stop offset="0"></stop><stop></stop><stop></stop><stop offset="1" stop-opacity="0"></stop></radialGradient></defs><!><!><!><!><!><!><circle></circle></svg> <!> <!> <!> <span class="spoken svelte-aa7qmt" aria-live="assertive"> </span> <span class="spoken svelte-aa7qmt" aria-live="polite"> </span></div>'), fw = cr('<svg class="virtual-pointer svelte-aa7qmt" width="13" height="20" viewBox="0 0 13 20" aria-hidden="true"><path d="M1 1 L1 16 L5 12 L8 19 L10 18 L7 11 L12 11 Z" fill="#000" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"></path></svg>'), hw = ie("<!>  <!>", 1);
  function Co(t, e) {
    St(e, true);
    const n = ($, oe = ua, Fe = ua, et = ua) => {
      const st = he(() => oe().radio ? "menuitemradio" : oe().checked !== void 0 ? "menuitemcheckbox" : "menuitem");
      var Qe = tw(), yt = M(Qe);
      {
        var gt = (kt) => {
          var pn = Zb(), Wn = M(pn, true);
          S(pn), ge(() => re(Wn, oe().radio ? oe().checked ? "\u25C9" : "\u25CB" : oe().checked ? "\u2611" : "\u2610")), q(kt, pn);
        };
        Ie(yt, (kt) => {
          a(st) !== "menuitem" && kt(gt);
        });
      }
      var nn = P(yt, 1, true), xt = P(nn);
      {
        var Mn = (kt) => {
          var pn = ew(), Wn = M(pn, true);
          S(pn), ge((er) => re(Wn, er), [
            () => A(oe())
          ]), q(kt, pn);
        }, y = he(() => A(oe()));
        Ie(xt, (kt) => {
          a(y) && kt(Mn);
        });
      }
      S(Qe), ge((kt, pn) => {
        tt(Qe, 1, pr([
          "label",
          {
            entry: et(),
            current: a(I) === Fe(),
            off: oe().disabled,
            readout: oe().readout,
            info: oe().info || oe().readout,
            wrap: oe().wrap
          }
        ]), "svelte-aa7qmt"), fe(Qe, "role", a(st)), fe(Qe, "aria-checked", a(st) === "menuitem" ? void 0 : !!oe().checked), Et(Qe, kt), fe(Qe, "aria-disabled", oe().disabled || void 0), fe(Qe, "aria-haspopup", oe().submenu ? "menu" : void 0), fe(Qe, "aria-roledescription", oe().info || oe().readout ? "information" : void 0), fe(Qe, "title", oe().about), fe(Qe, "data-target", Fe()), re(nn, pn);
      }, [
        () => Eu(oe().colors),
        () => tn(oe(), Fe())
      ]), ee("click", Qe, () => dr(Fe())), q($, Qe);
    }, r = {
      pie: "\u{1F967}",
      menu: "\u2630",
      command: ""
    };
    let i = Mt(e, "pressed", 3, true), o = Mt(e, "pinned", 3, false), c = Mt(e, "policy", 19, () => ({})), u = Mt(e, "shadow", 19, () => ({})), f = Mt(e, "lock", 3, false), h = Mt(e, "backSlice", 3, false), v = Mt(e, "title", 3, true), g = Mt(e, "describe", 3, true), m = Mt(e, "edgeSlide", 3, false), k = Mt(e, "marks", 3, r), x = Mt(e, "layout", 19, () => ({})), b = null;
    const A = ($) => {
      if (!k()) return "";
      const oe = {
        ...r,
        ...k()
      };
      return $.submenu ? xu($.submenu) ? oe.pie : oe.menu : $.info || $.readout || $.disabled ? "" : oe.command;
    };
    let L = X(Rt([]));
    const _ = he(() => a(L).length ? a(L)[a(L).length - 1].pie : e.pie), N = he(() => a(L).length ? a(L)[a(L).length - 1].at : e.at);
    let T = {
      x: 0,
      y: 0
    }, I = X(null), O = X(false), B = X(0), z = X(0), ce = 0, ae = X(void 0), ye = X(null);
    const G = he(() => {
      var _a2;
      return ((_a2 = a(_).labels) == null ? void 0 : _a2.radius) ?? 60;
    }), le = he(() => a(ye) && a(ye).pie === a(_) ? a(ye).radius : a(G)), Te = he(() => e.radius ?? a(le) + 44), pe = he(() => a(_).shape.center.radius), Ce = he(() => e.edge ?? a(pe) + Math.max(12, (a(le) - a(pe)) * 0.55)), se = he(() => u().radius ?? a(le) + 64), be = he(() => a(se) + 96), Se = he(() => u().opacity ?? 0.72), Me = he(() => a(Se) * 0.55), ve = he(() => a(_).linear ? 4 : 10), H = he(() => !!a(_).linear), Z = 96;
    let we = X(Rt({
      top: -(a(le) + 24),
      bottom: a(le) + 24
    }));
    const _e = ($, oe) => {
      const Fe = $ * Math.PI / 180;
      return {
        x: +(Math.sin(Fe) * oe).toFixed(3),
        y: +(-Math.cos(Fe) * oe).toFixed(3)
      };
    }, Q = he(() => a(_).shape.slices.length < 2 ? [] : a(_).shape.slices.map(($) => $.direction - $.subtend / 2)), ke = he(() => a(I) && a(I) !== En ? a(_).shape.slices.find(($) => ($.id === a(I) || a(I).startsWith(`${$.id}.`)) && !!a(_).items[$.id]) : void 0), Ve = `pie-shadow-${Math.random().toString(36).slice(2, 9)}`, Ke = {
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
    let J = null;
    function U($, oe) {
      J && J.item !== $ && te(), !(!($ == null ? void 0 : $.preview) || $.disabled || (J == null ? void 0 : J.n) === oe) && (J = {
        item: $,
        n: oe
      }, $.preview(oe));
    }
    function te() {
      var _a2, _b2;
      const $ = J;
      J = null, (_b2 = $ == null ? void 0 : (_a2 = $.item).preview) == null ? void 0 : _b2.call(_a2, null);
    }
    function ne() {
      var _a2;
      if (b) {
        if (R(B, b.pulled, true), b.open) {
          const $ = b.current && b.current !== En ? Dn(a(_), b.current) : void 0;
          ($ == null ? void 0 : $.pull) && R(z, b.pullFrom(b.current), true), U($, a(B));
        }
        b.current !== a(I) && (R(I, b.current, true), (_a2 = e.onhighlight) == null ? void 0 : _a2.call(e, a(I), a(I) ? Dn(a(_), a(I)) : void 0)), R(O, o() || b.visible, true);
      }
    }
    function Le($, oe = false) {
      var _a2, _b2;
      if (ne(), !!$) {
        if ("read" in $) {
          bn($.read);
          return;
        }
        if ("cancelled" in $ && !oe && a(L).length && ($ = {
          chosen: ds
        }), "chosen" in $) {
          const Fe = $.chosen, et = Fe === En ? void 0 : Dn(a(_), Fe);
          if ((et == null ? void 0 : et.preview) && ((J == null ? void 0 : J.item) !== et && U(et, 1), J = null), Fe === ds && a(L).length) {
            R(L, a(L).slice(0, -1).map((st, Qe, yt) => Qe === yt.length - 1 ? {
              ...st,
              at: {
                ...T
              }
            } : st), true), a(L).length || R(Re, {
              ...T
            }, true), Jt(false);
            return;
          }
          if (et && xu(et.submenu)) {
            const st = a(_).shape.slices.find((Qe) => Qe.id === Fe.split(".")[0]);
            R(L, [
              ...a(L),
              {
                pie: h() ? Kb(et.submenu, (st == null ? void 0 : st.direction) ?? 0) : et.submenu,
                at: {
                  ...T
                }
              }
            ], true), Jt(false);
            return;
          }
          Lt(), R(L, [], true), Ze(), (_a2 = e.onchoose) == null ? void 0 : _a2.call(e, Fe, et);
          return;
        }
        Lt(), R(L, [], true), Ze(), (_b2 = e.oncancel) == null ? void 0 : _b2.call(e);
      }
    }
    let Re = X(null);
    const ut = he(() => a(Re) ?? e.at);
    let Y = X(Rt({
      x: 0,
      y: 0
    }));
    const ue = he(() => {
      const $ = (a(L).length ? a(N) : a(ut)) ?? e.at;
      return $ ? {
        x: $.x + a(Y).x,
        y: $.y + a(Y).y
      } : null;
    });
    let V = X(null), Ye = false, Ne = false;
    const Be = () => typeof document < "u" && !!document.pointerLockElement;
    function rt() {
      var _a2, _b2;
      if (Be() || typeof document > "u") return;
      const $ = document.documentElement;
      try {
        const oe = (_a2 = $.requestPointerLock) == null ? void 0 : _a2.call($);
        Ne = true, (_b2 = oe == null ? void 0 : oe.catch) == null ? void 0 : _b2.call(oe, () => Ne = false);
      } catch {
        Ne = false;
      }
    }
    function Ze() {
      Ne && (Ne = false, typeof document < "u" && document.pointerLockElement === document.documentElement && document.exitPointerLock());
    }
    function j() {
      const $ = a(ue);
      b && $ && Be() && R(V, {
        x: $.x + b.x,
        y: $.y + b.y
      }, true);
    }
    ft(() => (a(ue), gr(j), document.addEventListener("pointerlockchange", j), () => document.removeEventListener("pointerlockchange", j)));
    function xe($) {
      T = {
        x: $.clientX,
        y: $.clientY
      };
      const oe = a(ue);
      if ($.clientX, $.clientY, !b || !oe) return;
      const Fe = !!document.pointerLockElement;
      Fe ? b.motion($.movementX, $.movementY, $.timeStamp) : b.pointer($.clientX - oe.x, $.clientY - oe.y, $.timeStamp), R(V, Fe ? {
        x: oe.x + b.x,
        y: oe.y + b.y
      } : null, true), ne();
    }
    function We($) {
      !b || o() || ($.preventDefault(), $.stopPropagation());
    }
    function je() {
      const $ = (et) => {
        et.preventDefault(), et.stopPropagation(), oe();
      }, oe = () => {
        window.removeEventListener("click", $, true), clearTimeout(Fe);
      };
      window.addEventListener("click", $, true);
      const Fe = setTimeout(oe, 400);
    }
    function ot($) {
      !b || o() || ($.preventDefault(), $.stopPropagation(), b.press($.timeStamp), ne());
    }
    function bt($) {
      !b || o() || ($.preventDefault(), $.stopPropagation(), Ye = false, Be() || R(V, null), Le(b.release($.timeStamp)), b || je());
    }
    const Pe = /* @__PURE__ */ new Set(), $e = {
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
    function ze($) {
      Pe.delete($.key);
    }
    function It($) {
      var _a2, _b2;
      if (!b) return;
      if ($.key === "Escape") {
        $.preventDefault(), Le(b.cancel(), true);
        return;
      }
      if ($e[$.key] && a(H)) {
        $.preventDefault(), $.stopPropagation(), b.step($.key === "ArrowDown" || $.key === "ArrowRight" ? 1 : -1, $.timeStamp), ne();
        return;
      }
      if ($e[$.key]) {
        $.preventDefault(), $.stopPropagation(), Pe.add($.key);
        let et = 0, st = 0;
        for (const Qe of Pe) et += $e[Qe][0], st += $e[Qe][1];
        (et || st) && b.aim(nc(et, st), $.timeStamp), ne();
        return;
      }
      if ($.key === "Tab") {
        $.preventDefault(), $.stopPropagation(), b.step($.shiftKey ? -1 : 1, $.timeStamp), ne();
        return;
      }
      if ($.key === "Enter" || $.key === " ") {
        $.preventDefault(), $.stopPropagation(), Le(b.choose($.timeStamp), true);
        return;
      }
      if (($.key === "+" || $.key === "=" || $.key === "-") && a(I) && ((_a2 = Dn(a(_), a(I))) == null ? void 0 : _a2.pull)) {
        $.preventDefault(), $.stopPropagation(), b.nudge($.key === "-" ? -1 : 1), ne();
        return;
      }
      const oe = Ke[$.code];
      if (oe === void 0) return;
      $.preventDefault();
      const Fe = oe === "center" ? a(_).shape.center.target ? En : null : Pl(a(_).shape, oe);
      Fe && (Fe === En || a(_).items[Fe] && !((_b2 = a(_).items[Fe]) == null ? void 0 : _b2.disabled)) && Le({
        chosen: Fe
      });
    }
    function wt() {
      b && (b.tick(performance.now()), ne(), a(O) || (ce = requestAnimationFrame(wt)));
    }
    function Jt($ = i()) {
      if (Lt(), !e.at) return;
      R(Y, {
        x: 0,
        y: 0
      }, true), R(V, null), a(L).length || a(Re) ? {
        ...T
      } : {
        ...e.at
      }, b = new Qb(a(_), c());
      const oe = performance.now();
      Ye = $ && !o(), Ye && !a(L).length && !a(Re) && ({
        ...e.at
      }, f() && rt()), $ && !o() ? b.press(oe) : b.openClicked(oe), ne(), j(), window.addEventListener("pointermove", xe, true), window.addEventListener("pointerdown", ot, true), window.addEventListener("pointerup", bt, true), window.addEventListener("keydown", It, true), window.addEventListener("keyup", ze, true);
      for (const Fe of [
        "mousedown",
        "mouseup",
        "click",
        "auxclick",
        "contextmenu"
      ]) window.addEventListener(Fe, We, true);
      a(O) || (ce = requestAnimationFrame(wt));
    }
    function Lt() {
      if (te(), b = null, R(I, null), R(B, 0), R(O, false), !(typeof window > "u")) {
        cancelAnimationFrame(ce), window.removeEventListener("pointermove", xe, true), window.removeEventListener("pointerdown", ot, true), window.removeEventListener("pointerup", bt, true), window.removeEventListener("keydown", It, true), window.removeEventListener("keyup", ze, true);
        for (const $ of [
          "mousedown",
          "mouseup",
          "click",
          "auxclick",
          "contextmenu"
        ]) window.removeEventListener($, We, true);
        Pe.clear();
      }
    }
    ft(() => (e.at, e.pie, o(), gr(() => {
      R(L, [], true), R(Re, null), Jt();
    }), () => gr(Lt))), Wl(() => {
      Lt(), Ze();
    }), ft(() => {
      if (!a(O) || !a(ae) || !e.at) return;
      const $ = a(ae), oe = a(ue) ?? e.at, Fe = a(le), et = requestAnimationFrame(() => {
        var _a2, _b2;
        if (!b) return;
        const st = (_a2 = a(_).labels) == null ? void 0 : _a2.fit;
        if (st && !a(H)) {
          const yt = [
            ...$.querySelectorAll(".group[data-dir]")
          ].map((xt) => {
            const Mn = xt.getBoundingClientRect(), y = rc(Number(xt.dataset.dir));
            return {
              left: Mn.left - oe.x,
              right: Mn.right - oe.x,
              top: Mn.top - oe.y,
              bottom: Mn.bottom - oe.y,
              dx: y.x,
              dy: y.y
            };
          }), gt = typeof st == "object" ? st : {}, nn = Gb(yt, Fe, a(G), gt);
          if (nn !== Fe) {
            R(ye, {
              pie: a(_),
              radius: nn
            });
            return;
          }
        }
        const Qe = [
          ...$.querySelectorAll(".group")
        ].map((yt) => yt.getBoundingClientRect());
        if (Qe.length) {
          const yt = a(H) ? -1 / 0 : a(Ce), gt = Math.round(Math.min(-yt, ...Qe.map((xt) => xt.top - oe.y))), nn = Math.round(Math.max(yt, ...Qe.map((xt) => xt.bottom - oe.y)));
          (gt !== a(we).top || nn !== a(we).bottom) && R(we, {
            top: gt,
            bottom: nn
          }, true);
        }
        if (Qe.length && !a(Y).x && !a(Y).y && !jt && typeof innerWidth == "number") {
          const gt = (_b2 = $.querySelector(".title")) == null ? void 0 : _b2.getBoundingClientRect(), xt = g() && (!!a(_).note || Object.values(a(_).items).some((Bt) => Bt == null ? void 0 : Bt.about)) ? [
            ...Qe,
            {
              left: oe.x,
              right: oe.x,
              top: oe.y + a(we).bottom + a(ve),
              bottom: oe.y + a(we).bottom + a(ve) + Z
            }
          ] : [
            ...Qe
          ];
          gt && xt.push({
            left: oe.x - gt.width / 2,
            right: oe.x + gt.width / 2,
            top: oe.y + a(we).top - a(ve) - gt.height,
            bottom: oe.y + a(we).top - a(ve)
          });
          const Mn = Math.min(...xt.map((Bt) => Bt.left)), y = Math.max(...xt.map((Bt) => Bt.right)), kt = Math.min(...xt.map((Bt) => Bt.top)), pn = Math.max(...xt.map((Bt) => Bt.bottom)), Wn = Mn < 4 ? 4 - Mn : y > innerWidth - 4 ? innerWidth - 4 - y : 0, er = kt < 4 ? 4 - kt : pn > innerHeight - 4 ? innerHeight - 4 - pn : 0;
          if (Wn || er) {
            const Bt = {
              x: Math.round(Wn),
              y: Math.round(er)
            };
            m() ? at(Bt) : R(Y, Bt, true);
            return;
          }
        }
        b.targets = [
          ...$.querySelectorAll("[data-target]")
        ].map((yt) => {
          const gt = yt.getBoundingClientRect();
          return {
            id: yt.dataset.target ?? "",
            x: gt.left - oe.x,
            y: gt.top - oe.y,
            w: gt.width,
            h: gt.height
          };
        });
      });
      return () => cancelAnimationFrame(et);
    });
    let jt = false;
    function at($) {
      jt = true;
      const oe = performance.now(), Fe = 180, et = (st) => {
        const Qe = Math.min(1, (st - oe) / Fe), yt = 1 - (1 - Qe) ** 3;
        R(Y, {
          x: Math.round($.x * yt),
          y: Math.round($.y * yt)
        }, true);
        const gt = a(ue);
        b && gt && Be() && R(V, {
          x: gt.x + b.x,
          y: gt.y + b.y
        }, true), Qe < 1 && b ? requestAnimationFrame(et) : jt = false;
      };
      requestAnimationFrame(et);
    }
    const tn = ($, oe) => {
      var _a2;
      return ((_a2 = $ == null ? void 0 : $.pull) == null ? void 0 : _a2.text) && a(I) === oe && a(B) ? $.pull.text(a(B)) : $ == null ? void 0 : $.label;
    }, an = he(() => {
      const $ = a(I) && a(I) !== En ? Dn(a(_), a(I)) : void 0, oe = ($ == null ? void 0 : $.pull) && a(_).shape.slices.find((st) => {
        var _a2;
        return st.id === ((_a2 = a(I)) == null ? void 0 : _a2.split(".")[0]);
      });
      if (!($ == null ? void 0 : $.pull) || !oe) return [];
      const { step: Fe, most: et = 1 / 0 } = $.pull;
      return Array.from({
        length: Math.max(0, Math.min(et, Math.floor(a(B)) + Math.ceil(120 / Fe), 400) - 1)
      }, (st, Qe) => {
        const yt = _e(oe.direction, a(z) + (Qe + 1) * Fe), [gt, nn] = [
          _e(oe.direction + 90, 1).x,
          _e(oe.direction + 90, 1).y
        ], xt = (Qe + 2) % 10 && Fe < 10 ? 4 : 9;
        return {
          x1: yt.x - gt * xt,
          y1: yt.y - nn * xt,
          x2: yt.x + gt * xt,
          y2: yt.y + nn * xt,
          passed: Qe + 2 <= a(B)
        };
      });
    }), hn = he(() => {
      var _a2;
      const $ = a(I) && a(I) !== En ? Dn(a(_), a(I)) : void 0, oe = ((_a2 = $ == null ? void 0 : $.pull) == null ? void 0 : _a2.smooth) && a(_).shape.slices.find((Fe) => {
        var _a3;
        return Fe.id === ((_a3 = a(I)) == null ? void 0 : _a3.split(".")[0]);
      });
      return !($ == null ? void 0 : $.pull) || !oe ? null : {
        a: _e(oe.direction, a(pe)),
        b: _e(oe.direction, a(B) <= 1 ? a(pe) + (a(z) - a(pe)) * a(B) : a(z) + (a(B) - 1) * $.pull.step)
      };
    });
    let gn = X(null), en = X(0);
    ft(() => {
      a(yn), a(ue), a(Y);
      const $ = a(gn);
      if (!$ || typeof innerWidth != "number") return;
      const oe = requestAnimationFrame(() => {
        const Fe = $.getBoundingClientRect(), et = 4, st = Fe.left - a(en), Qe = Fe.right - a(en);
        R(en, st < et ? et - st : Qe > innerWidth - et ? innerWidth - et - Qe : 0, true);
      });
      return () => cancelAnimationFrame(oe);
    });
    const vn = he(() => {
      var _a2;
      return a(I) && a(I) !== En ? ((_a2 = Dn(a(_), a(I))) == null ? void 0 : _a2.about) ?? "" : "";
    }), yn = he(() => a(vn) || (a(I) ? "" : a(_).note ?? ""));
    function dr($) {
      var _a2;
      const oe = Dn(a(_), $);
      !o() || !oe || oe.disabled || ((oe.info || oe.readout) && !oe.submenu ? bn($) : (_a2 = e.onchoose) == null ? void 0 : _a2.call(e, $, oe));
    }
    function Sn($) {
      const oe = {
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
      }[$.anchor], Fe = {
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
      }[$.justify], st = $.flow === "up" || $.flow === "down" ? {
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
        translate: `${oe[0]} ${Fe[0]}`,
        origin: `${oe[1]} ${Fe[1]}`,
        align: st
      };
    }
    const it = ($) => ($ ?? "").replace(/\s*\n\s*/g, " "), Oe = ($) => $ ? $.submenu ? ", submenu" : $.info || $.readout ? ", information" : $.disabled ? ", unavailable" : $.radio || $.checked !== void 0 ? $.checked ? ", checked" : ", not checked" : "" : "";
    let Gt = X("");
    function bn($) {
      var _a2;
      const oe = Dn(a(_), $), Fe = [
        it(oe == null ? void 0 : oe.label),
        oe == null ? void 0 : oe.about
      ].filter(Boolean).join(". ");
      R(Gt, a(Gt) === Fe ? `${Fe} ` : Fe, true), (_a2 = e.onread) == null ? void 0 : _a2.call(e, $, oe);
    }
    var ln = hw(), qr = vt(ln);
    {
      var ui = ($) => {
        const oe = he(() => a(ue) ?? e.at);
        var Fe = dw();
        let et;
        var st = M(Fe), Qe = M(st), yt = M(Qe), gt = M(yt);
        Et(gt, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var nn = P(gt);
        Et(nn, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var xt = P(nn);
        Et(xt, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var Mn = P(xt);
        Et(Mn, "", {}, {
          "stop-color": "var(--pie-shadow)"
        }), S(yt), S(Qe);
        var y = P(Qe);
        {
          var kt = (Ge) => {
            var qe = nw();
            ge(() => {
              fe(qe, "r", a(be)), fe(qe, "fill", `url(#${Ve})`);
            }), q(Ge, qe);
          };
          Ie(y, (Ge) => {
            a(H) || Ge(kt);
          });
        }
        var pn = P(y);
        {
          var Wn = (Ge) => {
            var qe = $n(), ht = vt(qe);
            ct(ht, 17, () => a(_).shape.slices, (Cn) => Cn.id, (Cn, _n) => {
              const Vr = he(() => a(_).items[a(_n).id]);
              var Vn = rw();
              ge((fr) => {
                var _a2;
                fe(Vn, "d", fr), fe(Vn, "data-slot", a(_n).id), tt(Vn, 0, pr([
                  "hit",
                  {
                    off: !a(Vr) || a(_n).enabled === false || ((_a2 = a(Vr)) == null ? void 0 : _a2.disabled)
                  }
                ]), "svelte-aa7qmt");
              }, [
                () => _u(a(_).shape, a(_n), a(Te))
              ]), ee("click", Vn, () => dr(a(_n).id)), q(Cn, Vn);
            }), q(Ge, qe);
          };
          Ie(pn, (Ge) => {
            o() && !a(H) && Ge(Wn);
          });
        }
        var er = P(pn);
        {
          var Bt = (Ge) => {
            var qe = iw();
            ge((ht) => fe(qe, "d", ht), [
              () => _u(a(_).shape, a(ke), a(Ce))
            ]), q(Ge, qe);
          };
          Ie(er, (Ge) => {
            a(ke) && !a(H) && Ge(Bt);
          });
        }
        var Qt = P(er);
        ct(Qt, 17, () => a(H) ? [] : a(Q), no, (Ge, qe) => {
          const ht = he(() => _e(a(qe), a(pe))), Cn = he(() => _e(a(qe), a(Ce)));
          var _n = sw();
          ge(() => {
            fe(_n, "x1", a(ht).x), fe(_n, "y1", a(ht).y), fe(_n, "x2", a(Cn).x), fe(_n, "y2", a(Cn).y);
          }), q(Ge, _n);
        });
        var D = P(Qt);
        ct(D, 17, () => a(an), no, (Ge, qe) => {
          var ht = ow();
          ge(() => {
            fe(ht, "x1", a(qe).x1), fe(ht, "y1", a(qe).y1), fe(ht, "x2", a(qe).x2), fe(ht, "y2", a(qe).y2), tt(ht, 0, pr([
              "notch",
              {
                passed: a(qe).passed
              }
            ]), "svelte-aa7qmt");
          }), q(Ge, ht);
        });
        var me = P(D);
        {
          var Xe = (Ge) => {
            var qe = aw();
            ge(() => {
              fe(qe, "x1", a(hn).a.x), fe(qe, "y1", a(hn).a.y), fe(qe, "x2", a(hn).b.x), fe(qe, "y2", a(hn).b.y);
            }), q(Ge, qe);
          };
          Ie(me, (Ge) => {
            a(hn) && Ge(Xe);
          });
        }
        var lt = P(me);
        S(st);
        var He = P(st, 2);
        ct(He, 17, () => a(_).shape.slices, (Ge) => Ge.id, (Ge, qe) => {
          const ht = he(() => a(_).items[a(qe).id]);
          var Cn = $n(), _n = vt(Cn);
          {
            var Vr = (Vn) => {
              const fr = he(() => {
                var _a2;
                return Yb(a(qe).direction, a(le), (_a2 = a(_).labels) == null ? void 0 : _a2.rotate, {
                  ...x(),
                  ...a(_).labels,
                  ...a(ht).layout
                });
              }), Yi = he(() => Sn(a(fr)));
              var Mr = lw();
              let Os;
              var Yr = M(Mr);
              {
                var fi = (nr) => {
                  n(nr, () => a(ht), () => a(qe).id, () => false);
                };
                Ie(Yr, (nr) => {
                  a(ht).label && nr(fi);
                });
              }
              var Fs = P(Yr, 2);
              ct(Fs, 17, () => a(ht).list ?? [], no, (nr, Qo, hi) => {
                n(nr, () => a(Qo), () => `${a(qe).id}.${hi}`, () => true);
              }), S(Mr), ge(() => {
                tt(Mr, 1, pr([
                  "group",
                  `flow-${a(fr).flow}`
                ]), "svelte-aa7qmt"), fe(Mr, "data-dir", a(qe).direction), Os = Et(Mr, "", Os, {
                  left: `${a(fr).x ?? ""}px`,
                  top: `${a(fr).y ?? ""}px`,
                  translate: a(Yi).translate,
                  "transform-origin": a(Yi).origin,
                  "align-items": a(H) ? "stretch" : a(Yi).align,
                  transform: a(fr).rotate ? `rotate(${a(fr).rotate}deg)` : void 0
                });
              }), q(Vn, Mr);
            };
            Ie(_n, (Vn) => {
              var _a2;
              a(ht) && (a(ht).label || ((_a2 = a(ht).list) == null ? void 0 : _a2.length)) && Vn(Vr);
            });
          }
          q(Ge, Cn);
        });
        var Xt = P(He, 2);
        {
          var Ot = (Ge) => {
            var qe = cw();
            let ht;
            var Cn = M(qe, true);
            S(qe), ge(() => {
              ht = Et(qe, "", ht, {
                "--t": `${a(we).top - a(ve)}px`
              }), re(Cn, a(_).label);
            }), q(Ge, qe);
          };
          Ie(Xt, (Ge) => {
            v() && a(_).label && Ge(Ot);
          });
        }
        var Ft = P(Xt, 2);
        {
          var $t = (Ge) => {
            var qe = uw();
            let ht;
            var Cn = M(qe, true);
            S(qe), un(qe, (_n) => R(gn, _n), () => a(gn)), ge(() => {
              tt(qe, 1, pr([
                "about",
                {
                  note: !a(vn)
                }
              ]), "svelte-aa7qmt"), ht = Et(qe, "", ht, {
                "--d": `${a(we).bottom + a(ve)}px`,
                "--dw": "416px",
                "--dh": "96px",
                "--ds": `${a(en) ?? ""}px`
              }), re(Cn, a(yn));
            }), q(Ge, qe);
          };
          Ie(Ft, (Ge) => {
            g() && a(yn) && Ge($t);
          });
        }
        var Dt = P(Ft, 2), wn = M(Dt, true);
        S(Dt);
        var tr = P(Dt, 2), di = M(tr, true);
        S(tr), S(Fe), un(Fe, (Ge) => R(ae, Ge), () => a(ae)), ge((Ge, qe) => {
          tt(Fe, 1, pr([
            "pie",
            {
              pinned: o(),
              linear: a(H)
            }
          ]), "svelte-aa7qmt"), et = Et(Fe, Ge, et, {
            left: `${a(oe).x ?? ""}px`,
            top: `${a(oe).y ?? ""}px`
          }), fe(Fe, "aria-label", a(_).label ?? "Pie menu"), fe(yt, "id", Ve), fe(yt, "r", a(be)), fe(gt, "stop-opacity", a(Me)), fe(nn, "offset", 0.55 * a(le) / a(be)), fe(nn, "stop-opacity", a(Me)), fe(xt, "offset", a(se) / a(be)), fe(xt, "stop-opacity", a(Se)), fe(lt, "r", a(H) ? 0 : a(pe)), tt(lt, 0, pr([
            "center",
            {
              current: a(I) === En,
              target: a(_).shape.center.target
            }
          ]), "svelte-aa7qmt"), re(wn, qe), re(di, a(Gt));
        }, [
          () => Eu({
            ...e.colors,
            ...a(_).colors
          }),
          () => a(I) === En ? "Centre" : a(I) ? `${it(tn(Dn(a(_), a(I)), a(I)))}${Oe(Dn(a(_), a(I)))}${a(vn) ? `. ${a(vn)}` : ""}` : ""
        ]), q($, Fe);
      };
      Ie(qr, ($) => {
        e.at && a(O) && $(ui);
      });
    }
    var Zn = P(qr, 2);
    {
      var Pr = ($) => {
        var oe = fw();
        let Fe;
        ge(() => Fe = Et(oe, "", Fe, {
          left: `${a(V).x ?? ""}px`,
          top: `${a(V).y ?? ""}px`
        })), q($, oe);
      };
      Ie(Zn, ($) => {
        a(V) && $(Pr);
      });
    }
    q(t, ln), _t();
  }
  on([
    "click"
  ]);
  var pw = cr('<rect height="1"></rect>'), mw = cr('<svg class="svg-pointer svelte-psqoir" data-part="pointer" aria-hidden="true" shape-rendering="crispEdges"></svg>');
  function gw(t, e) {
    St(e, true);
    let n = Mt(e, "hotX", 3, 0), r = Mt(e, "hotY", 3, 0), i = Mt(e, "at", 19, () => ({
      x: 0,
      y: 0
    })), o = Mt(e, "scale", 3, 1), c = Mt(e, "dark", 3, "#000"), u = Mt(e, "light", 3, "#fff"), f = X(Rt(i().x)), h = X(Rt(i().y));
    const v = he(() => {
      const b = [];
      return e.rows.forEach((A, L) => {
        let _ = 0;
        for (; _ < A.length; ) {
          const N = A[_];
          if (N !== "X" && N !== ".") {
            _++;
            continue;
          }
          let T = _;
          for (; T < A.length && A[T] === N; ) T++;
          b.push({
            x: _,
            y: L,
            w: T - _,
            dark: N === "X"
          }), _ = T;
        }
      }), b;
    }), g = he(() => Math.max(...e.rows.map((b) => b.length)));
    function m(b) {
      R(f, b.clientX, true), R(h, b.clientY, true);
    }
    var k = mw();
    An("pointermove", Wr, m), An("pointerdown", Wr, m);
    let x;
    ct(k, 21, () => a(v), no, (b, A) => {
      var L = pw();
      ge(() => {
        fe(L, "x", a(A).x), fe(L, "y", a(A).y), fe(L, "width", a(A).w), fe(L, "fill", a(A).dark ? c() : u());
      }), q(b, L);
    }), S(k), ge(() => {
      fe(k, "width", a(g) * o()), fe(k, "height", e.rows.length * o()), fe(k, "viewBox", `0 0 ${a(g) ?? ""} ${e.rows.length ?? ""}`), x = Et(k, "", x, {
        left: `${a(f) - n() * o()}px`,
        top: `${a(h) - r() * o()}px`
      });
    }), q(t, k), _t();
  }
  const Au = {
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
    const e = xs[t];
    return {
      label: e.label,
      about: e.disabled ? [
        `${e.label}: not ready yet`,
        Au[t]
      ].filter(Boolean).join(`
`) : [
        `${e.label}, ${Xl(e)}`,
        Au[t]
      ].filter(Boolean).join(`
`),
      action: t,
      ...e.disabled ? {
        disabled: true
      } : {}
    };
  }
  const La = (t) => ((90 - t) % 360 + 360) % 360;
  function vw() {
    const t = ai({
      count: 6,
      first: La(270),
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
    ].map(Rr)), e = ai({
      count: 6,
      first: La(270),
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
    return ai({
      count: 8,
      first: La(0),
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
  var yw = ie('<div class="instant-tip svelte-g597px" role="tooltip"> </div>');
  function bw(t, e) {
    St(e, true);
    let n = X(null), r = X(0), i = X(0);
    ft(() => {
      if (Pn.text, Pn.x, Pn.y, !a(n) || !Pn.text) return;
      const f = a(n).getBoundingClientRect();
      R(r, Math.max(6, Math.min(innerWidth - f.width - 6, Pn.x - f.width / 2)), true), R(i, Pn.y + f.height > innerHeight - 6 ? Math.max(6, Pn.below - f.height - 6) : Pn.y, true);
    });
    var o = $n(), c = vt(o);
    {
      var u = (f) => {
        var h = yw();
        let v;
        var g = M(h, true);
        S(h), un(h, (m) => R(n, m), () => a(n)), ge(() => {
          v = Et(h, "", v, {
            left: `${a(r) ?? ""}px`,
            top: `${a(i) ?? ""}px`
          }), re(g, Pn.text);
        }), q(f, h);
      };
      Ie(c, (f) => {
        Pn.text && f(u);
      });
    }
    q(t, o), _t();
  }
  const Br = Rt({
    open: 0,
    x: 0,
    y: 0
  });
  if (typeof window < "u") {
    const t = (e) => {
      Br.x = e.clientX, Br.y = e.clientY;
    };
    addEventListener("pointermove", t, {
      capture: true,
      passive: true
    }), addEventListener("pointerdown", t, {
      capture: true,
      passive: true
    });
  }
  function Ro() {
    return gr(() => Br.open++), () => {
      gr(() => Br.open = Math.max(0, Br.open - 1));
    };
  }
  const Io = typeof location > "u" ? false : new URLSearchParams(location.search).get("lock") === "1", ww = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  }), af = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  }), Fr = (t) => (t < 0 ? "-$" : "$") + ww.format(Math.abs(t)), fs = (t) => af.format(t), Pu = (t) => (t > 0 ? "+" : "") + af.format(t), kw = [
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
  ], ic = (t, e) => `${kw[t] ?? ""} ${e}`;
  var Sw = ie('<p class="waiting svelte-16u5g1o" role="status">The year is waiting for its budget.</p>'), _w = ie('<div class="service indent svelte-16u5g1o"><label class="slider svelte-16u5g1o"><span class="name svelte-16u5g1o"> </span> <input type="range" min="0" max="100" step="1" class="svelte-16u5g1o"/> <span class="num svelte-16u5g1o"> </span></label> <div class="detail svelte-16u5g1o"> </div></div>'), xw = ie('<button type="button" class="svelte-16u5g1o">Cancel</button>'), Tw = ie('<div data-panel-body="budget"><!> <section class="group"><h3 class="group-title">Taxes</h3> <label class="slider indent svelte-16u5g1o"><span class="name svelte-16u5g1o">Tax rate:</span> <input type="range" min="0" max="20" step="1" class="svelte-16u5g1o"/> <span class="num svelte-16u5g1o"> </span></label></section> <section class="group"><h3 class="group-title">Funding</h3> <!></section> <section class="group"><h3 class="group-title">This year</h3> <dl class="rows"><dt>Taxes collected</dt> <dd> </dd> <dt>Cash flow</dt> <dd> </dd> <dt>Previous funds</dt> <dd> </dd> <dt>Current funds</dt> <dd> </dd></dl></section> <div class="controls svelte-16u5g1o"><label class="check svelte-16u5g1o"><input type="checkbox"/> Auto-budget</label> <label class="check svelte-16u5g1o"><input type="checkbox"/> Pause</label></div> <div class="actions svelte-16u5g1o"><!> <button type="button" class="continue svelte-16u5g1o"> </button></div></div>');
  function Ew(t, e) {
    St(e, true);
    const n = he(Ab), r = he(() => K.simPaused), i = () => void Ht.dispatch("sim.toggle-pause", {
      source: "panel"
    });
    function o() {
      a(n).waiting && nf(), K.simPaused && i();
    }
    var c = Tw(), u = M(c);
    {
      var f = (ve) => {
        var H = Sw();
        q(ve, H);
      };
      Ie(u, (ve) => {
        a(n).waiting && ve(f);
      });
    }
    var h = P(u, 2), v = P(M(h), 2), g = P(M(v), 2);
    qt(g);
    var m = P(g, 2), k = M(m);
    S(m), S(v), S(h);
    var x = P(h, 2), b = P(M(x), 2);
    ct(b, 16, () => ef, (ve) => ve, (ve, H) => {
      const Z = he(() => a(n)[H]);
      var we = _w(), _e = M(we), Q = M(_e), ke = M(Q);
      S(Q);
      var Ve = P(Q, 2);
      qt(Ve);
      var Ke = P(Ve, 2), J = M(Ke);
      S(Ke), S(_e);
      var U = P(_e, 2), te = M(U);
      S(U), S(we), ge((ne, Le, Re, ut) => {
        re(ke, `${Eb[H] ?? ""}:`), Hn(Ve, ne), re(J, `${Le ?? ""}%`), re(te, `${Re ?? ""} of ${ut ?? ""} requested`);
      }, [
        () => Math.round(a(Z).percent * 100),
        () => Math.round(a(Z).percent * 100),
        () => Fr(a(Z).granted),
        () => Fr(a(Z).requested)
      ]), ee("input", Ve, (ne) => tf(H, Number(ne.currentTarget.value) / 100)), q(ve, we);
    }), S(x);
    var A = P(x, 2), L = P(M(A), 2), _ = P(M(L), 2), N = M(_, true);
    S(_);
    var T = P(_, 4);
    let I;
    var O = M(T, true);
    S(T);
    var B = P(T, 4), z = M(B, true);
    S(B);
    var ce = P(B, 4), ae = M(ce, true);
    S(ce), S(L), S(A);
    var ye = P(A, 2), G = M(ye), le = M(G);
    qt(le), sn(), S(G);
    var Te = P(G, 2), pe = M(Te);
    qt(pe), sn(), S(Te), S(ye);
    var Ce = P(ye, 2), se = M(Ce);
    {
      var be = (ve) => {
        var H = xw();
        ee("click", H, function(...Z) {
          Cb == null ? void 0 : Cb.apply(this, Z);
        }), q(ve, H);
      };
      Ie(se, (ve) => {
        a(n).waiting && ve(be);
      });
    }
    var Se = P(se, 2), Me = M(Se, true);
    S(Se), S(Ce), S(c), ge((ve, H, Z, we) => {
      Hn(g, a(n).tax), re(k, `${a(n).tax ?? ""}%`), re(N, ve), I = tt(T, 1, "", null, I, {
        negative: a(n).cashFlow < 0,
        positive: a(n).cashFlow > 0
      }), re(O, H), re(z, Z), re(ae, we), Un(le, a(n).auto), Un(pe, a(r)), Se.disabled = !a(r) && !a(n).waiting, re(Me, a(n).waiting ? "Accept and continue" : "Continue");
    }, [
      () => Fr(a(n).collected),
      () => Fr(a(n).cashFlow),
      () => Fr(a(n).previous),
      () => Fr(a(n).current)
    ]), ee("input", g, (ve) => tc(Number(ve.currentTarget.value))), ee("change", le, (ve) => Pb(ve.currentTarget.checked)), ee("change", pe, i), ee("click", Se, o), q(t, c), _t();
  }
  on([
    "input",
    "change",
    "click"
  ]);
  const Mi = "/tmp/micropolis-scratch.cty";
  function lf(t) {
    const e = t.FS;
    if (!e) throw new Error("the engine was built without its file system exported (makefile EXPORTED_RUNTIME_METHODS)");
    try {
      e.mkdir("/tmp");
    } catch {
    }
    return e;
  }
  function lo(t, e) {
    const n = lf(t);
    if (!e.saveFile(Mi)) throw new Error("the engine could not save the city");
    const r = n.readFile(Mi).slice();
    return n.unlink(Mi), r;
  }
  function Ml(t, e, n) {
    const r = lf(t);
    r.writeFile(Mi, n);
    const i = e.loadCity(Mi);
    return r.unlink(Mi), i;
  }
  const Aw = "micropolis", Lo = "cities";
  function Pw() {
    return new Promise((t, e) => {
      const n = indexedDB.open(Aw, 1);
      n.onupgradeneeded = () => {
        n.result.objectStoreNames.contains(Lo) || n.result.createObjectStore(Lo, {
          keyPath: "id"
        });
      }, n.onsuccess = () => t(n.result), n.onerror = () => e(n.error);
    });
  }
  async function zo(t, e) {
    const n = await Pw();
    try {
      return await new Promise((r, i) => {
        const o = e(n.transaction(Lo, t).objectStore(Lo));
        o.onsuccess = () => r(o.result), o.onerror = () => i(o.error);
      });
    } finally {
      n.close();
    }
  }
  async function Mw() {
    return (await zo("readonly", (e) => e.getAll())).map(({ bytes: e, game: n, ...r }) => r).sort((e, n) => n.savedAt - e.savedAt);
  }
  async function Cw(t) {
    const e = {
      ...t,
      id: t.id ?? crypto.randomUUID(),
      savedAt: Date.now()
    };
    await zo("readwrite", (o) => o.put(e));
    const { bytes: n, game: r, ...i } = e;
    return i;
  }
  async function Oa(t) {
    return zo("readonly", (e) => e.get(t));
  }
  async function Rw(t) {
    await zo("readwrite", (e) => e.delete(t));
  }
  function Xs(t, e) {
    const n = URL.createObjectURL(new Blob([
      t
    ], {
      type: "application/octet-stream"
    })), r = document.createElement("a");
    r.href = n, r.download = e, r.click(), setTimeout(() => URL.revokeObjectURL(n), 1e3);
  }
  const Iw = (t) => `${t.trim().replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "city"}.cty`, sc = Symbol.for("yaml.alias"), Cl = Symbol.for("yaml.document"), $r = Symbol.for("yaml.map"), cf = Symbol.for("yaml.pair"), vr = Symbol.for("yaml.scalar"), Wi = Symbol.for("yaml.seq"), Qn = Symbol.for("yaml.node.type"), zi = (t) => !!t && typeof t == "object" && t[Qn] === sc, Ps = (t) => !!t && typeof t == "object" && t[Qn] === Cl, Ms = (t) => !!t && typeof t == "object" && t[Qn] === $r, fn = (t) => !!t && typeof t == "object" && t[Qn] === cf, Yt = (t) => !!t && typeof t == "object" && t[Qn] === vr, Cs = (t) => !!t && typeof t == "object" && t[Qn] === Wi;
  function cn(t) {
    if (t && typeof t == "object") switch (t[Qn]) {
      case $r:
      case Wi:
        return true;
    }
    return false;
  }
  function dn(t) {
    if (t && typeof t == "object") switch (t[Qn]) {
      case sc:
      case $r:
      case vr:
      case Wi:
        return true;
    }
    return false;
  }
  const uf = (t) => (Yt(t) || cn(t)) && !!t.anchor, Qr = Symbol("break visit"), Lw = Symbol("skip children"), hs = Symbol("remove node");
  function Hi(t, e) {
    const n = Ow(e);
    Ps(t) ? Ti(null, t.contents, n, Object.freeze([
      t
    ])) === hs && (t.contents = null) : Ti(null, t, n, Object.freeze([]));
  }
  Hi.BREAK = Qr;
  Hi.SKIP = Lw;
  Hi.REMOVE = hs;
  function Ti(t, e, n, r) {
    const i = Fw(t, e, n, r);
    if (dn(i) || fn(i)) return Dw(t, r, i), Ti(t, i, n, r);
    if (typeof i != "symbol") {
      if (cn(e)) {
        r = Object.freeze(r.concat(e));
        for (let o = 0; o < e.items.length; ++o) {
          const c = Ti(o, e.items[o], n, r);
          if (typeof c == "number") o = c - 1;
          else {
            if (c === Qr) return Qr;
            c === hs && (e.items.splice(o, 1), o -= 1);
          }
        }
      } else if (fn(e)) {
        r = Object.freeze(r.concat(e));
        const o = Ti("key", e.key, n, r);
        if (o === Qr) return Qr;
        o === hs && (e.key = null);
        const c = Ti("value", e.value, n, r);
        if (c === Qr) return Qr;
        c === hs && (e.value = null);
      }
    }
    return i;
  }
  function Ow(t) {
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
  function Fw(t, e, n, r) {
    var _a2, _b2, _c, _d2, _e;
    if (typeof n == "function") return n(t, e, r);
    if (Ms(e)) return (_a2 = n.Map) == null ? void 0 : _a2.call(n, t, e, r);
    if (Cs(e)) return (_b2 = n.Seq) == null ? void 0 : _b2.call(n, t, e, r);
    if (fn(e)) return (_c = n.Pair) == null ? void 0 : _c.call(n, t, e, r);
    if (Yt(e)) return (_d2 = n.Scalar) == null ? void 0 : _d2.call(n, t, e, r);
    if (zi(e)) return (_e = n.Alias) == null ? void 0 : _e.call(n, t, e, r);
  }
  function Dw(t, e, n) {
    const r = e[e.length - 1];
    if (cn(r)) r.items[t] = n;
    else if (fn(r)) t === "key" ? r.key = n : r.value = n;
    else if (Ps(r)) r.contents = n;
    else {
      const i = zi(r) ? "alias" : "scalar";
      throw new Error(`Cannot replace node with ${i} parent`);
    }
  }
  const Nw = {
    "!": "%21",
    ",": "%2C",
    "[": "%5B",
    "]": "%5D",
    "{": "%7B",
    "}": "%7D"
  }, Uw = (t) => t.replace(/[!,[\]{}]/g, (e) => Nw[e]);
  class Rn {
    constructor(e, n) {
      this.docStart = null, this.docEnd = false, this.yaml = Object.assign({}, Rn.defaultYaml, e), this.tags = Object.assign({}, Rn.defaultTags, n);
    }
    clone() {
      const e = new Rn(this.yaml, this.tags);
      return e.docStart = this.docStart, e;
    }
    atDocument() {
      const e = new Rn(this.yaml, this.tags);
      switch (this.yaml.version) {
        case "1.1":
          this.atNextDocument = true;
          break;
        case "1.2":
          this.atNextDocument = false, this.yaml = {
            explicit: Rn.defaultYaml.explicit,
            version: "1.2"
          }, this.tags = Object.assign({}, Rn.defaultTags);
          break;
      }
      return e;
    }
    add(e, n) {
      this.atNextDocument && (this.yaml = {
        explicit: Rn.defaultYaml.explicit,
        version: "1.1"
      }, this.tags = Object.assign({}, Rn.defaultTags), this.atNextDocument = false);
      const r = e.trim().split(/[ \t]+/), i = r.shift();
      switch (i) {
        case "%TAG": {
          if (r.length !== 2 && (n(0, "%TAG directive should contain exactly two parts"), r.length < 2)) return false;
          const [o, c] = r;
          return this.tags[o] = c, true;
        }
        case "%YAML": {
          if (this.yaml.explicit = true, r.length !== 1) return n(0, "%YAML directive should contain exactly one part"), false;
          const [o] = r;
          if (o === "1.1" || o === "1.2") return this.yaml.version = o, true;
          {
            const c = /^\d+\.\d+$/.test(o);
            return n(6, `Unsupported YAML version ${o}`, c), false;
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
      const o = this.tags[r];
      if (o) try {
        return o + decodeURIComponent(i);
      } catch (c) {
        return n(String(c)), null;
      }
      return r === "!" ? e : (n(`Could not resolve tag: ${e}`), null);
    }
    tagString(e) {
      for (const [n, r] of Object.entries(this.tags)) if (e.startsWith(r)) return n + Uw(e.substring(r.length));
      return e[0] === "!" ? e : `!<${e}>`;
    }
    toString(e) {
      const n = this.yaml.explicit ? [
        `%YAML ${this.yaml.version || "1.2"}`
      ] : [], r = Object.entries(this.tags);
      let i;
      if (e && r.length > 0 && dn(e.contents)) {
        const o = {};
        Hi(e.contents, (c, u) => {
          dn(u) && u.tag && (o[u.tag] = true);
        }), i = Object.keys(o);
      } else i = [];
      for (const [o, c] of r) o === "!!" && c === "tag:yaml.org,2002:" || (!e || i.some((u) => u.startsWith(c))) && n.push(`%TAG ${o} ${c}`);
      return n.join(`
`);
    }
  }
  Rn.defaultYaml = {
    explicit: false,
    version: "1.2"
  };
  Rn.defaultTags = {
    "!!": "tag:yaml.org,2002:"
  };
  function df(t) {
    if (/[\x00-\x19\s,[\]{}]/.test(t)) {
      const n = `Anchor must not contain whitespace or control characters: ${JSON.stringify(t)}`;
      throw new Error(n);
    }
    return true;
  }
  function ff(t) {
    const e = /* @__PURE__ */ new Set();
    return Hi(t, {
      Value(n, r) {
        r.anchor && e.add(r.anchor);
      }
    }), e;
  }
  function hf(t, e) {
    for (let n = 1; ; ++n) {
      const r = `${t}${n}`;
      if (!e.has(r)) return r;
    }
  }
  function Bw(t, e) {
    const n = [], r = /* @__PURE__ */ new Map();
    let i = null;
    return {
      onAnchor: (o) => {
        n.push(o), i ?? (i = ff(t));
        const c = hf(e, i);
        return i.add(c), c;
      },
      setAnchors: () => {
        for (const o of n) {
          const c = r.get(o);
          if (typeof c == "object" && c.anchor && (Yt(c.node) || cn(c.node))) c.node.anchor = c.anchor;
          else {
            const u = new Error("Failed to resolve repeated object (this should not happen)");
            throw u.source = o, u;
          }
        }
      },
      sourceObjects: r
    };
  }
  function Ei(t, e, n, r) {
    if (r && typeof r == "object") if (Array.isArray(r)) for (let i = 0, o = r.length; i < o; ++i) {
      const c = r[i], u = Ei(t, r, String(i), c);
      u === void 0 ? delete r[i] : u !== c && (r[i] = u);
    }
    else if (r instanceof Map) for (const i of Array.from(r.keys())) {
      const o = r.get(i), c = Ei(t, r, i, o);
      c === void 0 ? r.delete(i) : c !== o && r.set(i, c);
    }
    else if (r instanceof Set) for (const i of Array.from(r)) {
      const o = Ei(t, r, i, i);
      o === void 0 ? r.delete(i) : o !== i && (r.delete(i), r.add(o));
    }
    else for (const [i, o] of Object.entries(r)) {
      const c = Ei(t, r, i, o);
      c === void 0 ? delete r[i] : c !== o && (r[i] = c);
    }
    return t.call(e, n, r);
  }
  function Jn(t, e, n) {
    if (Array.isArray(t)) return t.map((r, i) => Jn(r, String(i), n));
    if (t && typeof t.toJSON == "function") {
      if (!n || !uf(t)) return t.toJSON(e, n);
      const r = {
        aliasCount: 0,
        count: 1,
        res: void 0
      };
      n.anchors.set(t, r), n.onCreate = (o) => {
        r.res = o, delete n.onCreate;
      };
      const i = t.toJSON(e, n);
      return n.onCreate && n.onCreate(i), i;
    }
    return typeof t == "bigint" && !(n == null ? void 0 : n.keep) ? Number(t) : t;
  }
  class oc {
    constructor(e) {
      Object.defineProperty(this, Qn, {
        value: e
      });
    }
    clone() {
      const e = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
      return this.range && (e.range = this.range.slice()), e;
    }
    toJS(e, { mapAsMap: n, maxAliasCount: r, onAnchor: i, reviver: o } = {}) {
      if (!Ps(e)) throw new TypeError("A document argument is required");
      const c = {
        anchors: /* @__PURE__ */ new Map(),
        doc: e,
        keep: true,
        mapAsMap: n === true,
        mapKeyWarned: false,
        maxAliasCount: typeof r == "number" ? r : 100
      }, u = Jn(this, "", c);
      if (typeof i == "function") for (const { count: f, res: h } of c.anchors.values()) i(h, f);
      return typeof o == "function" ? Ei(o, {
        "": u
      }, "", u) : u;
    }
  }
  class ac extends oc {
    constructor(e) {
      super(sc), this.source = e, Object.defineProperty(this, "tag", {
        set() {
          throw new Error("Alias nodes cannot have tags");
        }
      });
    }
    resolve(e, n) {
      if ((n == null ? void 0 : n.maxAliasCount) === 0) throw new ReferenceError("Alias resolution is disabled");
      let r;
      (n == null ? void 0 : n.aliasResolveCache) ? r = n.aliasResolveCache : (r = [], Hi(e, {
        Node: (o, c) => {
          (zi(c) || uf(c)) && r.push(c);
        }
      }), n && (n.aliasResolveCache = r));
      let i;
      for (const o of r) {
        if (o === this) break;
        o.anchor === this.source && (i = o);
      }
      return i;
    }
    toJSON(e, n) {
      if (!n) return {
        source: this.source
      };
      const { anchors: r, doc: i, maxAliasCount: o } = n, c = this.resolve(i, n);
      if (!c) {
        const f = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
        throw new ReferenceError(f);
      }
      let u = r.get(c);
      if (u || (Jn(c, null, n), u = r.get(c)), (u == null ? void 0 : u.res) === void 0) {
        const f = "This should not happen: Alias anchor was not resolved?";
        throw new ReferenceError(f);
      }
      if (o >= 0 && (u.count += 1, u.aliasCount === 0 && (u.aliasCount = co(i, c, r)), u.count * u.aliasCount > o)) {
        const f = "Excessive alias count indicates a resource exhaustion attack";
        throw new ReferenceError(f);
      }
      return u.res;
    }
    toString(e, n, r) {
      const i = `*${this.source}`;
      if (e) {
        if (df(this.source), e.options.verifyAliasOrder && !e.anchors.has(this.source)) {
          const o = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
          throw new Error(o);
        }
        if (e.implicitKey) return `${i} `;
      }
      return i;
    }
  }
  function co(t, e, n) {
    if (zi(e)) {
      const r = e.resolve(t), i = n && r && n.get(r);
      return i ? i.count * i.aliasCount : 0;
    } else if (cn(e)) {
      let r = 0;
      for (const i of e.items) {
        const o = co(t, i, n);
        o > r && (r = o);
      }
      return r;
    } else if (fn(e)) {
      const r = co(t, e.key, n), i = co(t, e.value, n);
      return Math.max(r, i);
    }
    return 1;
  }
  const pf = (t) => !t || typeof t != "function" && typeof t != "object";
  class nt extends oc {
    constructor(e) {
      super(vr), this.value = e;
    }
    toJSON(e, n) {
      return (n == null ? void 0 : n.keep) ? this.value : Jn(this.value, e, n);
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
  const $w = "tag:yaml.org,2002:";
  function Ww(t, e, n) {
    if (e) {
      const r = n.filter((o) => o.tag === e), i = r.find((o) => !o.format) ?? r[0];
      if (!i) throw new Error(`Tag ${e} not found`);
      return i;
    }
    return n.find((r) => {
      var _a2;
      return ((_a2 = r.identify) == null ? void 0 : _a2.call(r, t)) && !r.format;
    });
  }
  function ks(t, e, n) {
    var _a2, _b2, _c;
    if (Ps(t) && (t = t.contents), dn(t)) return t;
    if (fn(t)) {
      const g = (_b2 = (_a2 = n.schema[$r]).createNode) == null ? void 0 : _b2.call(_a2, n.schema, null, n);
      return g.items.push(t), g;
    }
    (t instanceof String || t instanceof Number || t instanceof Boolean || typeof BigInt < "u" && t instanceof BigInt) && (t = t.valueOf());
    const { aliasDuplicateObjects: r, onAnchor: i, onTagObj: o, schema: c, sourceObjects: u } = n;
    let f;
    if (r && t && typeof t == "object") {
      if (f = u.get(t), f) return f.anchor ?? (f.anchor = i(t)), new ac(f.anchor);
      f = {
        anchor: null,
        node: null
      }, u.set(t, f);
    }
    (e == null ? void 0 : e.startsWith("!!")) && (e = $w + e.slice(2));
    let h = Ww(t, e, c.tags);
    if (!h) {
      if (t && typeof t.toJSON == "function" && (t = t.toJSON()), !t || typeof t != "object") {
        const g = new nt(t);
        return f && (f.node = g), g;
      }
      h = t instanceof Map ? c[$r] : Symbol.iterator in Object(t) ? c[Wi] : c[$r];
    }
    o && (o(h), delete n.onTagObj);
    const v = (h == null ? void 0 : h.createNode) ? h.createNode(n.schema, t, n) : typeof ((_c = h == null ? void 0 : h.nodeClass) == null ? void 0 : _c.from) == "function" ? h.nodeClass.from(n.schema, t, n) : new nt(t);
    return e ? v.tag = e : h.default || (v.tag = h.tag), f && (f.node = v), v;
  }
  function Oo(t, e, n) {
    let r = n;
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
    return ks(r, void 0, {
      aliasDuplicateObjects: false,
      keepUndefined: false,
      onAnchor: () => {
        throw new Error("This should not happen, please report a bug.");
      },
      schema: t,
      sourceObjects: /* @__PURE__ */ new Map()
    });
  }
  const rs = (t) => t == null || typeof t == "object" && !!t[Symbol.iterator]().next().done;
  class mf extends oc {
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
      return e && (n.schema = e), n.items = n.items.map((r) => dn(r) || fn(r) ? r.clone(e) : r), this.range && (n.range = this.range.slice()), n;
    }
    addIn(e, n) {
      if (rs(e)) this.add(n);
      else {
        const [r, ...i] = e, o = this.get(r, true);
        if (cn(o)) o.addIn(i, n);
        else if (o === void 0 && this.schema) this.set(r, Oo(this.schema, i, n));
        else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${i}`);
      }
    }
    deleteIn(e) {
      const [n, ...r] = e;
      if (r.length === 0) return this.delete(n);
      const i = this.get(n, true);
      if (cn(i)) return i.deleteIn(r);
      throw new Error(`Expected YAML collection at ${n}. Remaining path: ${r}`);
    }
    getIn(e, n) {
      const [r, ...i] = e, o = this.get(r, true);
      return i.length === 0 ? !n && Yt(o) ? o.value : o : cn(o) ? o.getIn(i, n) : void 0;
    }
    hasAllNullValues(e) {
      return this.items.every((n) => {
        if (!fn(n)) return false;
        const r = n.value;
        return r == null || e && Yt(r) && r.value == null && !r.commentBefore && !r.comment && !r.tag;
      });
    }
    hasIn(e) {
      const [n, ...r] = e;
      if (r.length === 0) return this.has(n);
      const i = this.get(n, true);
      return cn(i) ? i.hasIn(r) : false;
    }
    setIn(e, n) {
      const [r, ...i] = e;
      if (i.length === 0) this.set(r, n);
      else {
        const o = this.get(r, true);
        if (cn(o)) o.setIn(i, n);
        else if (o === void 0 && this.schema) this.set(r, Oo(this.schema, i, n));
        else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${i}`);
      }
    }
  }
  const zw = (t) => t.replace(/^(?!$)(?: $)?/gm, "#");
  function kr(t, e) {
    return /^\n+$/.test(t) ? t.substring(1) : e ? t.replace(/^(?! *$)/gm, e) : t;
  }
  const ri = (t, e, n) => t.endsWith(`
`) ? kr(n, e) : n.includes(`
`) ? `
` + kr(n, e) : (t.endsWith(" ") ? "" : " ") + n, gf = "flow", Rl = "block", uo = "quoted";
  function Ho(t, e, n = "flow", { indentAtStart: r, lineWidth: i = 80, minContentWidth: o = 20, onFold: c, onOverflow: u } = {}) {
    if (!i || i < 0) return t;
    i < o && (o = 0);
    const f = Math.max(1 + o, 1 + i - e.length);
    if (t.length <= f) return t;
    const h = [], v = {};
    let g = i - e.length;
    typeof r == "number" && (r > i - Math.max(2, o) ? h.push(0) : g = i - r);
    let m, k, x = false, b = -1, A = -1, L = -1;
    n === Rl && (b = Mu(t, b, e.length), b !== -1 && (g = b + f));
    for (let N; N = t[b += 1]; ) {
      if (n === uo && N === "\\") {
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
`) n === Rl && (b = Mu(t, b, e.length)), g = b + e.length + f, m = void 0;
      else {
        if (N === " " && k && k !== " " && k !== `
` && k !== "	") {
          const T = t[b + 1];
          T && T !== " " && T !== `
` && T !== "	" && (m = b);
        }
        if (b >= g) if (m) h.push(m), g = m + f, m = void 0;
        else if (n === uo) {
          for (; k === " " || k === "	"; ) k = N, N = t[b += 1], x = true;
          const T = b > L + 1 ? b - 2 : A - 1;
          if (v[T]) return t;
          h.push(T), v[T] = true, g = T + f, m = void 0;
        } else x = true;
      }
      k = N;
    }
    if (x && u && u(), h.length === 0) return t;
    c && c();
    let _ = t.slice(0, h[0]);
    for (let N = 0; N < h.length; ++N) {
      const T = h[N], I = h[N + 1] || t.length;
      T === 0 ? _ = `
${e}${t.slice(0, I)}` : (n === uo && v[T] && (_ += `${t[T]}\\`), _ += `
${e}${t.slice(T + 1, I)}`);
    }
    return _;
  }
  function Mu(t, e, n) {
    let r = e, i = e + 1, o = t[i];
    for (; o === " " || o === "	"; ) if (e < i + n) o = t[++e];
    else {
      do
        o = t[++e];
      while (o && o !== `
`);
      r = e, i = e + 1, o = t[i];
    }
    return r;
  }
  const qo = (t, e) => ({
    indentAtStart: e ? t.indent.length : t.indentAtStart,
    lineWidth: t.options.lineWidth,
    minContentWidth: t.options.minContentWidth
  }), Vo = (t) => /^(%|---|\.\.\.)/m.test(t);
  function Hw(t, e, n) {
    if (!e || e < 0) return false;
    const r = e - n, i = t.length;
    if (i <= r) return false;
    for (let o = 0, c = 0; o < i; ++o) if (t[o] === `
`) {
      if (o - c > r) return true;
      if (c = o + 1, i - c <= r) return false;
    }
    return true;
  }
  function ps(t, e) {
    const n = JSON.stringify(t);
    if (e.options.doubleQuotedAsJSON) return n;
    const { implicitKey: r } = e, i = e.options.doubleQuotedMinMultiLineLength, o = e.indent || (Vo(t) ? "  " : "");
    let c = "", u = 0;
    for (let f = 0, h = n[f]; h; h = n[++f]) if (h === " " && n[f + 1] === "\\" && n[f + 2] === "n" && (c += n.slice(u, f) + "\\ ", f += 1, u = f, h = "\\"), h === "\\") switch (n[f + 1]) {
      case "u":
        {
          c += n.slice(u, f);
          const v = n.substr(f + 2, 4);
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
              v.substr(0, 2) === "00" ? c += "\\x" + v.substr(2) : c += n.substr(f, 6);
          }
          f += 5, u = f + 1;
        }
        break;
      case "n":
        if (r || n[f + 2] === '"' || n.length < i) f += 1;
        else {
          for (c += n.slice(u, f) + `

`; n[f + 2] === "\\" && n[f + 3] === "n" && n[f + 4] !== '"'; ) c += `
`, f += 2;
          c += o, n[f + 2] === " " && (c += "\\"), f += 1, u = f + 1;
        }
        break;
      default:
        f += 1;
    }
    return c = u ? c + n.slice(u) : n, r ? c : Ho(c, o, uo, qo(e, false));
  }
  function Il(t, e) {
    if (e.options.singleQuote === false || e.implicitKey && t.includes(`
`) || /[ \t]\n|\n[ \t]/.test(t)) return ps(t, e);
    const n = e.indent || (Vo(t) ? "  " : ""), r = "'" + t.replace(/'/g, "''").replace(/\n+/g, `$&
${n}`) + "'";
    return e.implicitKey ? r : Ho(r, n, gf, qo(e, false));
  }
  function Ai(t, e) {
    const { singleQuote: n } = e.options;
    let r;
    if (n === false) r = ps;
    else {
      const i = t.includes('"'), o = t.includes("'");
      i && !o ? r = Il : o && !i ? r = ps : r = n ? Il : ps;
    }
    return r(t, e);
  }
  let Ll;
  try {
    Ll = new RegExp(`(^|(?<!
))
+(?!
|$)`, "g");
  } catch {
    Ll = /\n+(?!\n|$)/g;
  }
  function fo({ comment: t, type: e, value: n }, r, i, o) {
    const { blockQuote: c, commentString: u, lineWidth: f } = r.options;
    if (!c || /\n[\t ]+$/.test(n)) return Ai(n, r);
    const h = r.indent || (r.forceBlockIndent || Vo(n) ? "  " : ""), v = c === "literal" ? true : c === "folded" || e === nt.BLOCK_FOLDED ? false : e === nt.BLOCK_LITERAL ? true : !Hw(n, f, h.length);
    if (!n) return v ? `|
` : `>
`;
    let g, m;
    for (m = n.length; m > 0; --m) {
      const I = n[m - 1];
      if (I !== `
` && I !== "	" && I !== " ") break;
    }
    let k = n.substring(m);
    const x = k.indexOf(`
`);
    x === -1 ? g = "-" : n === k || x !== k.length - 1 ? (g = "+", o && o()) : g = "", k && (n = n.slice(0, -k.length), k[k.length - 1] === `
` && (k = k.slice(0, -1)), k = k.replace(Ll, `$&${h}`));
    let b = false, A, L = -1;
    for (A = 0; A < n.length; ++A) {
      const I = n[A];
      if (I === " ") b = true;
      else if (I === `
`) L = A;
      else break;
    }
    let _ = n.substring(0, L < A ? L + 1 : A);
    _ && (n = n.substring(_.length), _ = _.replace(/\n+/g, `$&${h}`));
    let T = (b ? h ? "2" : "1" : "") + g;
    if (t && (T += " " + u(t.replace(/ ?[\r\n]+/g, " ")), i && i()), !v) {
      const I = n.replace(/\n+/g, `
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g, "$1$2").replace(/\n+/g, `$&${h}`);
      let O = false;
      const B = qo(r, true);
      c !== "folded" && e !== nt.BLOCK_FOLDED && (B.onOverflow = () => {
        O = true;
      });
      const z = Ho(`${_}${I}${k}`, h, Rl, B);
      if (!O) return `>${T}
${h}${z}`;
    }
    return n = n.replace(/\n+/g, `$&${h}`), `|${T}
${h}${_}${n}${k}`;
  }
  function qw(t, e, n, r) {
    const { type: i, value: o } = t, { actualString: c, implicitKey: u, indent: f, indentStep: h, inFlow: v } = e;
    if (u && o.includes(`
`) || v && /[[\]{},]/.test(o)) return Ai(o, e);
    if (/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(o)) return u || v || !o.includes(`
`) ? Ai(o, e) : fo(t, e, n, r);
    if (!u && !v && i !== nt.PLAIN && o.includes(`
`)) return fo(t, e, n, r);
    if (Vo(o)) {
      if (f === "") return e.forceBlockIndent = true, fo(t, e, n, r);
      if (u && f === h) return Ai(o, e);
    }
    const g = o.replace(/\n+/g, `$&
${f}`);
    if (c) {
      const m = (b) => {
        var _a2;
        return b.default && b.tag !== "tag:yaml.org,2002:str" && ((_a2 = b.test) == null ? void 0 : _a2.test(g));
      }, { compat: k, tags: x } = e.doc.schema;
      if (x.some(m) || (k == null ? void 0 : k.some(m))) return Ai(o, e);
    }
    return u ? g : Ho(g, f, gf, qo(e, false));
  }
  function lc(t, e, n, r) {
    const { implicitKey: i, inFlow: o } = e, c = typeof t.value == "string" ? t : Object.assign({}, t, {
      value: String(t.value)
    });
    let { type: u } = t;
    u !== nt.QUOTE_DOUBLE && /[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(c.value) && (u = nt.QUOTE_DOUBLE);
    const f = (v) => {
      switch (v) {
        case nt.BLOCK_FOLDED:
        case nt.BLOCK_LITERAL:
          return i || o ? Ai(c.value, e) : fo(c, e, n, r);
        case nt.QUOTE_DOUBLE:
          return ps(c.value, e);
        case nt.QUOTE_SINGLE:
          return Il(c.value, e);
        case nt.PLAIN:
          return qw(c, e, n, r);
        default:
          return null;
      }
    };
    let h = f(u);
    if (h === null) {
      const { defaultKeyType: v, defaultStringType: g } = e.options, m = i && v || g;
      if (h = f(m), h === null) throw new Error(`Unsupported default string type ${m}`);
    }
    return h;
  }
  function vf(t, e) {
    const n = Object.assign({
      blockQuote: true,
      commentString: zw,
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
  function Vw(t, e) {
    var _a2;
    if (e.tag) {
      const i = t.filter((o) => o.tag === e.tag);
      if (i.length > 0) return i.find((o) => o.format === e.format) ?? i[0];
    }
    let n, r;
    if (Yt(e)) {
      r = e.value;
      let i = t.filter((o) => {
        var _a3;
        return (_a3 = o.identify) == null ? void 0 : _a3.call(o, r);
      });
      if (i.length > 1) {
        const o = i.filter((c) => c.test);
        o.length > 0 && (i = o);
      }
      n = i.find((o) => o.format === e.format) ?? i.find((o) => !o.format);
    } else r = e, n = t.find((i) => i.nodeClass && r instanceof i.nodeClass);
    if (!n) {
      const i = ((_a2 = r == null ? void 0 : r.constructor) == null ? void 0 : _a2.name) ?? (r === null ? "null" : typeof r);
      throw new Error(`Tag not resolved for ${i} value`);
    }
    return n;
  }
  function Yw(t, e, { anchors: n, doc: r }) {
    if (!r.directives) return "";
    const i = [], o = (Yt(t) || cn(t)) && t.anchor;
    o && df(o) && (n.add(o), i.push(`&${o}`));
    const c = t.tag ?? (e.default ? null : e.tag);
    return c && i.push(r.directives.tagString(c)), i.join(" ");
  }
  function Ni(t, e, n, r) {
    var _a2;
    if (fn(t)) return t.toString(e, n, r);
    if (zi(t)) {
      if (e.doc.directives) return t.toString(e);
      if ((_a2 = e.resolvedAliases) == null ? void 0 : _a2.has(t)) throw new TypeError("Cannot stringify circular structure without alias nodes");
      e.resolvedAliases ? e.resolvedAliases.add(t) : e.resolvedAliases = /* @__PURE__ */ new Set([
        t
      ]), t = t.resolve(e.doc);
    }
    let i;
    const o = dn(t) ? t : e.doc.createNode(t, {
      onTagObj: (f) => i = f
    });
    i ?? (i = Vw(e.doc.schema.tags, o));
    const c = Yw(o, i, e);
    c.length > 0 && (e.indentAtStart = (e.indentAtStart ?? 0) + c.length + 1);
    const u = typeof i.stringify == "function" ? i.stringify(o, e, n, r) : Yt(o) ? lc(o, e, n, r) : o.toString(e, n, r);
    return c ? Yt(o) || u[0] === "{" || u[0] === "[" ? `${c} ${u}` : `${c}
${e.indent}${u}` : u;
  }
  function jw({ key: t, value: e }, n, r, i) {
    const { allNullValues: o, doc: c, indent: u, indentStep: f, options: { commentString: h, indentSeq: v, simpleKeys: g } } = n;
    let m = dn(t) && t.comment || null;
    if (g) {
      if (m) throw new Error("With simple keys, key nodes cannot have comments");
      if (cn(t) || !dn(t) && typeof t == "object") {
        const B = "With simple keys, collection cannot be used as a key value";
        throw new Error(B);
      }
    }
    let k = !g && (!t || m && e == null && !n.inFlow || cn(t) || (Yt(t) ? t.type === nt.BLOCK_FOLDED || t.type === nt.BLOCK_LITERAL : typeof t == "object"));
    n = Object.assign({}, n, {
      allNullValues: false,
      implicitKey: !k && (g || !o),
      indent: u + f
    });
    let x = false, b = false, A = Ni(t, n, () => x = true, () => b = true);
    if (!k && !n.inFlow && A.length > 1024) {
      if (g) throw new Error("With simple keys, single line scalar must not span more than 1024 characters");
      k = true;
    }
    if (n.inFlow) {
      if (o || e == null) return x && r && r(), A === "" ? "?" : k ? `? ${A}` : A;
    } else if (o && !g || e == null && k) return A = `? ${A}`, m && !x ? A += ri(A, n.indent, h(m)) : b && i && i(), A;
    x && (m = null), k ? (m && (A += ri(A, n.indent, h(m))), A = `? ${A}
${u}:`) : (A = `${A}:`, m && (A += ri(A, n.indent, h(m))));
    let L, _, N;
    dn(e) ? (L = !!e.spaceBefore, _ = e.commentBefore, N = e.comment) : (L = false, _ = null, N = null, e && typeof e == "object" && (e = c.createNode(e))), n.implicitKey = false, !k && !m && Yt(e) && (n.indentAtStart = A.length + 1), b = false, !v && f.length >= 2 && !n.inFlow && !k && Cs(e) && !e.flow && !e.tag && !e.anchor && (n.indent = n.indent.substring(2));
    let T = false;
    const I = Ni(e, n, () => T = true, () => b = true);
    let O = " ";
    if (m || L || _) {
      if (O = L ? `
` : "", _) {
        const B = h(_);
        O += `
${kr(B, n.indent)}`;
      }
      I === "" && !n.inFlow ? O === `
` && N && (O = `

`) : O += `
${n.indent}`;
    } else if (!k && cn(e)) {
      const B = I[0], z = I.indexOf(`
`), ce = z !== -1, ae = n.inFlow ?? e.flow ?? e.items.length === 0;
      if (ce || !ae) {
        let ye = false;
        if (ce && (B === "&" || B === "!")) {
          let G = I.indexOf(" ");
          B === "&" && G !== -1 && G < z && I[G + 1] === "!" && (G = I.indexOf(" ", G + 1)), (G === -1 || z < G) && (ye = true);
        }
        ye || (O = `
${n.indent}`);
      }
    } else (I === "" || I[0] === `
`) && (O = "");
    return A += O + I, n.inFlow ? T && r && r() : N && !T ? A += ri(A, n.indent, h(N)) : b && i && i(), A;
  }
  function yf(t, e) {
    (t === "debug" || t === "warn") && console.warn(e);
  }
  const Ks = "<<", Ar = {
    identify: (t) => t === Ks || typeof t == "symbol" && t.description === Ks,
    default: "key",
    tag: "tag:yaml.org,2002:merge",
    test: /^<<$/,
    resolve: () => Object.assign(new nt(Symbol(Ks)), {
      addToJSMap: bf
    }),
    stringify: () => Ks
  }, Gw = (t, e) => (Ar.identify(e) || Yt(e) && (!e.type || e.type === nt.PLAIN) && Ar.identify(e.value)) && (t == null ? void 0 : t.doc.schema.tags.some((n) => n.tag === Ar.tag && n.default));
  function bf(t, e, n) {
    const r = wf(t, n);
    if (Cs(r)) for (const i of r.items) Fa(t, e, i);
    else if (Array.isArray(r)) for (const i of r) Fa(t, e, i);
    else Fa(t, e, r);
  }
  function Fa(t, e, n) {
    const r = wf(t, n);
    if (!Ms(r)) throw new Error("Merge sources must be maps or map aliases");
    const i = r.toJSON(null, t, Map);
    for (const [o, c] of i) e instanceof Map ? e.has(o) || e.set(o, c) : e instanceof Set ? e.add(o) : Object.prototype.hasOwnProperty.call(e, o) || Object.defineProperty(e, o, {
      value: c,
      writable: true,
      enumerable: true,
      configurable: true
    });
    return e;
  }
  function wf(t, e) {
    return t && zi(e) ? e.resolve(t.doc, t) : e;
  }
  function kf(t, e, { key: n, value: r }) {
    if (dn(n) && n.addToJSMap) n.addToJSMap(t, e, r);
    else if (Gw(t, n)) bf(t, e, r);
    else {
      const i = Jn(n, "", t);
      if (e instanceof Map) e.set(i, Jn(r, i, t));
      else if (e instanceof Set) e.add(i);
      else {
        const o = Xw(n, i, t), c = Jn(r, o, t);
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
  function Xw(t, e, n) {
    if (e === null) return "";
    if (typeof e != "object") return String(e);
    if (dn(t) && (n == null ? void 0 : n.doc)) {
      const r = vf(n.doc, {});
      r.anchors = /* @__PURE__ */ new Set();
      for (const o of n.anchors.keys()) r.anchors.add(o.anchor);
      r.inFlow = true, r.inStringifyKey = true;
      const i = t.toString(r);
      if (!n.mapKeyWarned) {
        let o = JSON.stringify(i);
        o.length > 40 && (o = o.substring(0, 36) + '..."'), yf(n.doc.options.logLevel, `Keys with collection values will be stringified due to JS Object restrictions: ${o}. Set mapAsMap: true to use object keys.`), n.mapKeyWarned = true;
      }
      return i;
    }
    return JSON.stringify(e);
  }
  function cc(t, e, n) {
    const r = ks(t, void 0, n), i = ks(e, void 0, n);
    return new Ln(r, i);
  }
  class Ln {
    constructor(e, n = null) {
      Object.defineProperty(this, Qn, {
        value: cf
      }), this.key = e, this.value = n;
    }
    clone(e) {
      let { key: n, value: r } = this;
      return dn(n) && (n = n.clone(e)), dn(r) && (r = r.clone(e)), new Ln(n, r);
    }
    toJSON(e, n) {
      const r = (n == null ? void 0 : n.mapAsMap) ? /* @__PURE__ */ new Map() : {};
      return kf(n, r, this);
    }
    toString(e, n, r) {
      return (e == null ? void 0 : e.doc) ? jw(this, e, n, r) : JSON.stringify(this);
    }
  }
  function Sf(t, e, n) {
    return (e.inFlow ?? t.flow ? Jw : Kw)(t, e, n);
  }
  function Kw({ comment: t, items: e }, n, { blockItemPrefix: r, flowChars: i, itemIndent: o, onChompKeep: c, onComment: u }) {
    const { indent: f, options: { commentString: h } } = n, v = Object.assign({}, n, {
      indent: o,
      type: null
    });
    let g = false;
    const m = [];
    for (let x = 0; x < e.length; ++x) {
      const b = e[x];
      let A = null;
      if (dn(b)) !g && b.spaceBefore && m.push(""), Fo(n, m, b.commentBefore, g), b.comment && (A = b.comment);
      else if (fn(b)) {
        const _ = dn(b.key) ? b.key : null;
        _ && (!g && _.spaceBefore && m.push(""), Fo(n, m, _.commentBefore, g));
      }
      g = false;
      let L = Ni(b, v, () => A = null, () => g = true);
      A && (L += ri(L, o, h(A))), g && A && (g = false), m.push(r + L);
    }
    let k;
    if (m.length === 0) k = i.start + i.end;
    else {
      k = m[0];
      for (let x = 1; x < m.length; ++x) {
        const b = m[x];
        k += b ? `
${f}${b}` : `
`;
      }
    }
    return t ? (k += `
` + kr(h(t), f), u && u()) : g && c && c(), k;
  }
  function Jw({ items: t }, e, { flowChars: n, itemIndent: r }) {
    const { indent: i, indentStep: o, flowCollectionPadding: c, options: { commentString: u } } = e;
    r += o;
    const f = Object.assign({}, e, {
      indent: r,
      inFlow: true,
      type: null
    });
    let h = false, v = 0;
    const g = [];
    for (let x = 0; x < t.length; ++x) {
      const b = t[x];
      let A = null;
      if (dn(b)) b.spaceBefore && g.push(""), Fo(e, g, b.commentBefore, false), b.comment && (A = b.comment);
      else if (fn(b)) {
        const _ = dn(b.key) ? b.key : null;
        _ && (_.spaceBefore && g.push(""), Fo(e, g, _.commentBefore, false), _.comment && (h = true));
        const N = dn(b.value) ? b.value : null;
        N ? (N.comment && (A = N.comment), N.commentBefore && (h = true)) : b.value == null && (_ == null ? void 0 : _.comment) && (A = _.comment);
      }
      A && (h = true);
      let L = Ni(b, f, () => A = null);
      h || (h = g.length > v || L.includes(`
`)), x < t.length - 1 ? L += "," : e.options.trailingComma && (e.options.lineWidth > 0 && (h || (h = g.reduce((_, N) => _ + N.length + 2, 2) + (L.length + 2) > e.options.lineWidth)), h && (L += ",")), A && (L += ri(L, r, u(A))), g.push(L), v = g.length;
    }
    const { start: m, end: k } = n;
    if (g.length === 0) return m + k;
    if (!h) {
      const x = g.reduce((b, A) => b + A.length + 2, 2);
      h = e.options.lineWidth > 0 && x > e.options.lineWidth;
    }
    if (h) {
      let x = m;
      for (const b of g) x += b ? `
${o}${i}${b}` : `
`;
      return `${x}
${i}${k}`;
    } else return `${m}${c}${g.join(" ")}${c}${k}`;
  }
  function Fo({ indent: t, options: { commentString: e } }, n, r, i) {
    if (r && i && (r = r.replace(/^\n+/, "")), r) {
      const o = kr(e(r), t);
      n.push(o.trimStart());
    }
  }
  function ii(t, e) {
    const n = Yt(e) ? e.value : e;
    for (const r of t) if (fn(r) && (r.key === e || r.key === n || Yt(r.key) && r.key.value === n)) return r;
  }
  class Kn extends mf {
    static get tagName() {
      return "tag:yaml.org,2002:map";
    }
    constructor(e) {
      super($r, e), this.items = [];
    }
    static from(e, n, r) {
      const { keepUndefined: i, replacer: o } = r, c = new this(e), u = (f, h) => {
        if (typeof o == "function") h = o.call(n, f, h);
        else if (Array.isArray(o) && !o.includes(f)) return;
        (h !== void 0 || i) && c.items.push(cc(f, h, r));
      };
      if (n instanceof Map) for (const [f, h] of n) u(f, h);
      else if (n && typeof n == "object") for (const f of Object.keys(n)) u(f, n[f]);
      return typeof e.sortMapEntries == "function" && c.items.sort(e.sortMapEntries), c;
    }
    add(e, n) {
      var _a2;
      let r;
      fn(e) ? r = e : !e || typeof e != "object" || !("key" in e) ? r = new Ln(e, e == null ? void 0 : e.value) : r = new Ln(e.key, e.value);
      const i = ii(this.items, r.key), o = (_a2 = this.schema) == null ? void 0 : _a2.sortMapEntries;
      if (i) {
        if (!n) throw new Error(`Key ${r.key} already set`);
        Yt(i.value) && pf(r.value) ? i.value.value = r.value : i.value = r.value;
      } else if (o) {
        const c = this.items.findIndex((u) => o(r, u) < 0);
        c === -1 ? this.items.push(r) : this.items.splice(c, 0, r);
      } else this.items.push(r);
    }
    delete(e) {
      const n = ii(this.items, e);
      return n ? this.items.splice(this.items.indexOf(n), 1).length > 0 : false;
    }
    get(e, n) {
      var _a2;
      const i = (_a2 = ii(this.items, e)) == null ? void 0 : _a2.value;
      return (!n && Yt(i) ? i.value : i) ?? void 0;
    }
    has(e) {
      return !!ii(this.items, e);
    }
    set(e, n) {
      this.add(new Ln(e, n), true);
    }
    toJSON(e, n, r) {
      const i = r ? new r() : (n == null ? void 0 : n.mapAsMap) ? /* @__PURE__ */ new Map() : {};
      (n == null ? void 0 : n.onCreate) && n.onCreate(i);
      for (const o of this.items) kf(n, i, o);
      return i;
    }
    toString(e, n, r) {
      if (!e) return JSON.stringify(this);
      for (const i of this.items) if (!fn(i)) throw new Error(`Map items must all be pairs; found ${JSON.stringify(i)} instead`);
      return !e.allNullValues && this.hasAllNullValues(false) && (e = Object.assign({}, e, {
        allNullValues: true
      })), Sf(this, e, {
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
  const qi = {
    collection: "map",
    default: true,
    nodeClass: Kn,
    tag: "tag:yaml.org,2002:map",
    resolve(t, e) {
      return Ms(t) || e("Expected a mapping for this tag"), t;
    },
    createNode: (t, e, n) => Kn.from(t, e, n)
  };
  class li extends mf {
    static get tagName() {
      return "tag:yaml.org,2002:seq";
    }
    constructor(e) {
      super(Wi, e), this.items = [];
    }
    add(e) {
      this.items.push(e);
    }
    delete(e) {
      const n = Js(e);
      return typeof n != "number" ? false : this.items.splice(n, 1).length > 0;
    }
    get(e, n) {
      const r = Js(e);
      if (typeof r != "number") return;
      const i = this.items[r];
      return !n && Yt(i) ? i.value : i;
    }
    has(e) {
      const n = Js(e);
      return typeof n == "number" && n < this.items.length;
    }
    set(e, n) {
      const r = Js(e);
      if (typeof r != "number") throw new Error(`Expected a valid index, not ${e}.`);
      const i = this.items[r];
      Yt(i) && pf(n) ? i.value = n : this.items[r] = n;
    }
    toJSON(e, n) {
      const r = [];
      (n == null ? void 0 : n.onCreate) && n.onCreate(r);
      let i = 0;
      for (const o of this.items) r.push(Jn(o, String(i++), n));
      return r;
    }
    toString(e, n, r) {
      return e ? Sf(this, e, {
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
      const { replacer: i } = r, o = new this(e);
      if (n && Symbol.iterator in Object(n)) {
        let c = 0;
        for (let u of n) {
          if (typeof i == "function") {
            const f = n instanceof Set ? u : String(c++);
            u = i.call(n, f, u);
          }
          o.items.push(ks(u, void 0, r));
        }
      }
      return o;
    }
  }
  function Js(t) {
    let e = Yt(t) ? t.value : t;
    return e && typeof e == "string" && (e = Number(e)), typeof e == "number" && Number.isInteger(e) && e >= 0 ? e : null;
  }
  const Vi = {
    collection: "seq",
    default: true,
    nodeClass: li,
    tag: "tag:yaml.org,2002:seq",
    resolve(t, e) {
      return Cs(t) || e("Expected a sequence for this tag"), t;
    },
    createNode: (t, e, n) => li.from(t, e, n)
  }, Yo = {
    identify: (t) => typeof t == "string",
    default: true,
    tag: "tag:yaml.org,2002:str",
    resolve: (t) => t,
    stringify(t, e, n, r) {
      return e = Object.assign({
        actualString: true
      }, e), lc(t, e, n, r);
    }
  }, jo = {
    identify: (t) => t == null,
    createNode: () => new nt(null),
    default: true,
    tag: "tag:yaml.org,2002:null",
    test: /^(?:~|[Nn]ull|NULL)?$/,
    resolve: () => new nt(null),
    stringify: ({ source: t }, e) => typeof t == "string" && jo.test.test(t) ? t : e.options.nullStr
  }, uc = {
    identify: (t) => typeof t == "boolean",
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,
    resolve: (t) => new nt(t[0] === "t" || t[0] === "T"),
    stringify({ source: t, value: e }, n) {
      if (t && uc.test.test(t)) {
        const r = t[0] === "t" || t[0] === "T";
        if (e === r) return t;
      }
      return e ? n.options.trueStr : n.options.falseStr;
    }
  };
  function ur({ format: t, minFractionDigits: e, tag: n, value: r }) {
    if (typeof r == "bigint") return String(r);
    const i = typeof r == "number" ? r : Number(r);
    if (!isFinite(i)) return isNaN(i) ? ".nan" : i < 0 ? "-.inf" : ".inf";
    let o = Object.is(r, -0) ? "-0" : JSON.stringify(r);
    if (!t && e && (!n || n === "tag:yaml.org,2002:float") && /^-?\d/.test(o) && !o.includes("e")) {
      let c = o.indexOf(".");
      c < 0 && (c = o.length, o += ".");
      let u = e - (o.length - c - 1);
      for (; u-- > 0; ) o += "0";
    }
    return o;
  }
  const _f = {
    identify: (t) => typeof t == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
    resolve: (t) => t.slice(-3).toLowerCase() === "nan" ? NaN : t[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
    stringify: ur
  }, xf = {
    identify: (t) => typeof t == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "EXP",
    test: /^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,
    resolve: (t) => parseFloat(t),
    stringify(t) {
      const e = Number(t.value);
      return isFinite(e) ? e.toExponential() : ur(t);
    }
  }, Tf = {
    identify: (t) => typeof t == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,
    resolve(t) {
      const e = new nt(parseFloat(t)), n = t.indexOf(".");
      return n !== -1 && t[t.length - 1] === "0" && (e.minFractionDigits = t.length - n - 1), e;
    },
    stringify: ur
  }, Go = (t) => typeof t == "bigint" || Number.isInteger(t), dc = (t, e, n, { intAsBigInt: r }) => r ? BigInt(t) : parseInt(t.substring(e), n);
  function Ef(t, e, n) {
    const { value: r } = t;
    return Go(r) && r >= 0 ? n + r.toString(e) : ur(t);
  }
  const Af = {
    identify: (t) => Go(t) && t >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^0o[0-7]+$/,
    resolve: (t, e, n) => dc(t, 2, 8, n),
    stringify: (t) => Ef(t, 8, "0o")
  }, Pf = {
    identify: Go,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9]+$/,
    resolve: (t, e, n) => dc(t, 0, 10, n),
    stringify: ur
  }, Mf = {
    identify: (t) => Go(t) && t >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^0x[0-9a-fA-F]+$/,
    resolve: (t, e, n) => dc(t, 2, 16, n),
    stringify: (t) => Ef(t, 16, "0x")
  }, Qw = [
    qi,
    Vi,
    Yo,
    jo,
    uc,
    Af,
    Pf,
    Mf,
    _f,
    xf,
    Tf
  ];
  function Cu(t) {
    return typeof t == "bigint" || Number.isInteger(t);
  }
  const Qs = ({ value: t }) => JSON.stringify(t), Zw = [
    {
      identify: (t) => typeof t == "string",
      default: true,
      tag: "tag:yaml.org,2002:str",
      resolve: (t) => t,
      stringify: Qs
    },
    {
      identify: (t) => t == null,
      createNode: () => new nt(null),
      default: true,
      tag: "tag:yaml.org,2002:null",
      test: /^null$/,
      resolve: () => null,
      stringify: Qs
    },
    {
      identify: (t) => typeof t == "boolean",
      default: true,
      tag: "tag:yaml.org,2002:bool",
      test: /^true$|^false$/,
      resolve: (t) => t === "true",
      stringify: Qs
    },
    {
      identify: Cu,
      default: true,
      tag: "tag:yaml.org,2002:int",
      test: /^-?(?:0|[1-9][0-9]*)$/,
      resolve: (t, e, { intAsBigInt: n }) => n ? BigInt(t) : parseInt(t, 10),
      stringify: ({ value: t }) => Cu(t) ? t.toString() : JSON.stringify(t)
    },
    {
      identify: (t) => typeof t == "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      test: /^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,
      resolve: (t) => parseFloat(t),
      stringify: Qs
    }
  ], e0 = {
    default: true,
    tag: "",
    test: /^/,
    resolve(t, e) {
      return e(`Unresolved plain scalar ${JSON.stringify(t)}`), t;
    }
  }, t0 = [
    qi,
    Vi
  ].concat(Zw, e0), fc = {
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
    stringify({ comment: t, type: e, value: n }, r, i, o) {
      if (!n) return "";
      const c = n;
      let u;
      if (typeof btoa == "function") {
        let f = "";
        for (let h = 0; h < c.length; ++h) f += String.fromCharCode(c[h]);
        u = btoa(f);
      } else throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");
      if (e ?? (e = nt.BLOCK_LITERAL), e !== nt.QUOTE_DOUBLE) {
        const f = Math.max(r.options.lineWidth - r.indent.length, r.options.minContentWidth), h = Math.ceil(u.length / f), v = new Array(h);
        for (let g = 0, m = 0; g < h; ++g, m += f) v[g] = u.substr(m, f);
        u = v.join(e === nt.BLOCK_LITERAL ? `
` : " ");
      }
      return lc({
        comment: t,
        type: e,
        value: u
      }, r, i, o);
    }
  };
  function Cf(t, e) {
    if (Cs(t)) for (let n = 0; n < t.items.length; ++n) {
      let r = t.items[n];
      if (!fn(r)) {
        if (Ms(r)) {
          r.items.length > 1 && e("Each pair must have its own sequence indicator");
          const i = r.items[0] || new Ln(new nt(null));
          if (r.commentBefore && (i.key.commentBefore = i.key.commentBefore ? `${r.commentBefore}
${i.key.commentBefore}` : r.commentBefore), r.comment) {
            const o = i.value ?? i.key;
            o.comment = o.comment ? `${r.comment}
${o.comment}` : r.comment;
          }
          r = i;
        }
        t.items[n] = fn(r) ? r : new Ln(r);
      }
    }
    else e("Expected a sequence for this tag");
    return t;
  }
  function Rf(t, e, n) {
    const { replacer: r } = n, i = new li(t);
    i.tag = "tag:yaml.org,2002:pairs";
    let o = 0;
    if (e && Symbol.iterator in Object(e)) for (let c of e) {
      typeof r == "function" && (c = r.call(e, String(o++), c));
      let u, f;
      if (Array.isArray(c)) if (c.length === 2) u = c[0], f = c[1];
      else throw new TypeError(`Expected [key, value] tuple: ${c}`);
      else if (c && c instanceof Object) {
        const h = Object.keys(c);
        if (h.length === 1) u = h[0], f = c[u];
        else throw new TypeError(`Expected tuple with one key, not ${h.length} keys`);
      } else u = c;
      i.items.push(cc(u, f, n));
    }
    return i;
  }
  const hc = {
    collection: "seq",
    default: false,
    tag: "tag:yaml.org,2002:pairs",
    resolve: Cf,
    createNode: Rf
  };
  class Ci extends li {
    constructor() {
      super(), this.add = Kn.prototype.add.bind(this), this.delete = Kn.prototype.delete.bind(this), this.get = Kn.prototype.get.bind(this), this.has = Kn.prototype.has.bind(this), this.set = Kn.prototype.set.bind(this), this.tag = Ci.tag;
    }
    toJSON(e, n) {
      if (!n) return super.toJSON(e);
      const r = /* @__PURE__ */ new Map();
      (n == null ? void 0 : n.onCreate) && n.onCreate(r);
      for (const i of this.items) {
        let o, c;
        if (fn(i) ? (o = Jn(i.key, "", n), c = Jn(i.value, o, n)) : o = Jn(i, "", n), r.has(o)) throw new Error("Ordered maps must not include duplicate keys");
        r.set(o, c);
      }
      return r;
    }
    static from(e, n, r) {
      const i = Rf(e, n, r), o = new this();
      return o.items = i.items, o;
    }
  }
  Ci.tag = "tag:yaml.org,2002:omap";
  const pc = {
    collection: "seq",
    identify: (t) => t instanceof Map,
    nodeClass: Ci,
    default: false,
    tag: "tag:yaml.org,2002:omap",
    resolve(t, e) {
      const n = Cf(t, e), r = [];
      for (const { key: i } of n.items) Yt(i) && (r.includes(i.value) ? e(`Ordered maps must not include duplicate keys: ${i.value}`) : r.push(i.value));
      return Object.assign(new Ci(), n);
    },
    createNode: (t, e, n) => Ci.from(t, e, n)
  };
  function If({ value: t, source: e }, n) {
    return e && (t ? Lf : Of).test.test(e) ? e : t ? n.options.trueStr : n.options.falseStr;
  }
  const Lf = {
    identify: (t) => t === true,
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,
    resolve: () => new nt(true),
    stringify: If
  }, Of = {
    identify: (t) => t === false,
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,
    resolve: () => new nt(false),
    stringify: If
  }, n0 = {
    identify: (t) => typeof t == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
    resolve: (t) => t.slice(-3).toLowerCase() === "nan" ? NaN : t[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
    stringify: ur
  }, r0 = {
    identify: (t) => typeof t == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "EXP",
    test: /^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,
    resolve: (t) => parseFloat(t.replace(/_/g, "")),
    stringify(t) {
      const e = Number(t.value);
      return isFinite(e) ? e.toExponential() : ur(t);
    }
  }, i0 = {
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
    stringify: ur
  }, Rs = (t) => typeof t == "bigint" || Number.isInteger(t);
  function Xo(t, e, n, { intAsBigInt: r }) {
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
    const o = parseInt(t, n);
    return i === "-" ? -1 * o : o;
  }
  function mc(t, e, n) {
    const { value: r } = t;
    if (Rs(r)) {
      const i = r.toString(e);
      return r < 0 ? "-" + n + i.substr(1) : n + i;
    }
    return ur(t);
  }
  const s0 = {
    identify: Rs,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "BIN",
    test: /^[-+]?0b[0-1_]+$/,
    resolve: (t, e, n) => Xo(t, 2, 2, n),
    stringify: (t) => mc(t, 2, "0b")
  }, o0 = {
    identify: Rs,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^[-+]?0[0-7_]+$/,
    resolve: (t, e, n) => Xo(t, 1, 8, n),
    stringify: (t) => mc(t, 8, "0")
  }, a0 = {
    identify: Rs,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9][0-9_]*$/,
    resolve: (t, e, n) => Xo(t, 0, 10, n),
    stringify: ur
  }, l0 = {
    identify: Rs,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^[-+]?0x[0-9a-fA-F_]+$/,
    resolve: (t, e, n) => Xo(t, 2, 16, n),
    stringify: (t) => mc(t, 16, "0x")
  };
  class Ri extends Kn {
    constructor(e) {
      super(e), this.tag = Ri.tag;
    }
    add(e) {
      let n;
      fn(e) ? n = e : e && typeof e == "object" && "key" in e && "value" in e && e.value === null ? n = new Ln(e.key, null) : n = new Ln(e, null), ii(this.items, n.key) || this.items.push(n);
    }
    get(e, n) {
      const r = ii(this.items, e);
      return !n && fn(r) ? Yt(r.key) ? r.key.value : r.key : r;
    }
    set(e, n) {
      if (typeof n != "boolean") throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof n}`);
      const r = ii(this.items, e);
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
      const { replacer: i } = r, o = new this(e);
      if (n && Symbol.iterator in Object(n)) for (let c of n) typeof i == "function" && (c = i.call(n, c, c)), o.items.push(cc(c, null, r));
      return o;
    }
  }
  Ri.tag = "tag:yaml.org,2002:set";
  const gc = {
    collection: "map",
    identify: (t) => t instanceof Set,
    nodeClass: Ri,
    default: false,
    tag: "tag:yaml.org,2002:set",
    createNode: (t, e, n) => Ri.from(t, e, n),
    resolve(t, e) {
      if (Ms(t)) {
        if (t.hasAllNullValues(true)) return Object.assign(new Ri(), t);
        e("Set items must all have null values");
      } else e("Expected a mapping for this tag");
      return t;
    }
  };
  function vc(t, e) {
    const n = t[0], r = n === "-" || n === "+" ? t.substring(1) : t, i = (c) => e ? BigInt(c) : Number(c), o = r.replace(/_/g, "").split(":").reduce((c, u) => c * i(60) + i(u), i(0));
    return n === "-" ? i(-1) * o : o;
  }
  function Ff(t) {
    let { value: e } = t, n = (c) => c;
    if (typeof e == "bigint") n = (c) => BigInt(c);
    else if (isNaN(e) || !isFinite(e)) return ur(t);
    let r = "";
    e < 0 && (r = "-", e *= n(-1));
    const i = n(60), o = [
      e % i
    ];
    return e < 60 ? o.unshift(0) : (e = (e - o[0]) / i, o.unshift(e % i), e >= 60 && (e = (e - o[0]) / i, o.unshift(e))), r + o.map((c) => String(c).padStart(2, "0")).join(":").replace(/000000\d*$/, "");
  }
  const Df = {
    identify: (t) => typeof t == "bigint" || Number.isInteger(t),
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "TIME",
    test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,
    resolve: (t, e, { intAsBigInt: n }) => vc(t, n),
    stringify: Ff
  }, Nf = {
    identify: (t) => typeof t == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "TIME",
    test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,
    resolve: (t) => vc(t, false),
    stringify: Ff
  }, Ko = {
    identify: (t) => t instanceof Date,
    default: true,
    tag: "tag:yaml.org,2002:timestamp",
    test: RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),
    resolve(t) {
      const e = t.match(Ko.test);
      if (!e) throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");
      const [, n, r, i, o, c, u] = e.map(Number), f = e[7] ? Number((e[7] + "00").substr(1, 3)) : 0;
      let h = Date.UTC(n, r - 1, i, o || 0, c || 0, u || 0, f);
      const v = e[8];
      if (v && v !== "Z") {
        let g = vc(v, false);
        Math.abs(g) < 30 && (g *= 60), h -= 6e4 * g;
      }
      return new Date(h);
    },
    stringify: ({ value: t }) => (t == null ? void 0 : t.toISOString().replace(/(T00:00:00)?\.000Z$/, "")) ?? ""
  }, Ru = [
    qi,
    Vi,
    Yo,
    jo,
    Lf,
    Of,
    s0,
    o0,
    a0,
    l0,
    n0,
    r0,
    i0,
    fc,
    Ar,
    pc,
    hc,
    gc,
    Df,
    Nf,
    Ko
  ], Iu = /* @__PURE__ */ new Map([
    [
      "core",
      Qw
    ],
    [
      "failsafe",
      [
        qi,
        Vi,
        Yo
      ]
    ],
    [
      "json",
      t0
    ],
    [
      "yaml11",
      Ru
    ],
    [
      "yaml-1.1",
      Ru
    ]
  ]), Lu = {
    binary: fc,
    bool: uc,
    float: Tf,
    floatExp: xf,
    floatNaN: _f,
    floatTime: Nf,
    int: Pf,
    intHex: Mf,
    intOct: Af,
    intTime: Df,
    map: qi,
    merge: Ar,
    null: jo,
    omap: pc,
    pairs: hc,
    seq: Vi,
    set: gc,
    timestamp: Ko
  }, c0 = {
    "tag:yaml.org,2002:binary": fc,
    "tag:yaml.org,2002:merge": Ar,
    "tag:yaml.org,2002:omap": pc,
    "tag:yaml.org,2002:pairs": hc,
    "tag:yaml.org,2002:set": gc,
    "tag:yaml.org,2002:timestamp": Ko
  };
  function Da(t, e, n) {
    const r = Iu.get(e);
    if (r && !t) return n && !r.includes(Ar) ? r.concat(Ar) : r.slice();
    let i = r;
    if (!i) if (Array.isArray(t)) i = [];
    else {
      const o = Array.from(Iu.keys()).filter((c) => c !== "yaml11").map((c) => JSON.stringify(c)).join(", ");
      throw new Error(`Unknown schema "${e}"; use one of ${o} or define customTags array`);
    }
    if (Array.isArray(t)) for (const o of t) i = i.concat(o);
    else typeof t == "function" && (i = t(i.slice()));
    return n && (i = i.concat(Ar)), i.reduce((o, c) => {
      const u = typeof c == "string" ? Lu[c] : c;
      if (!u) {
        const f = JSON.stringify(c), h = Object.keys(Lu).map((v) => JSON.stringify(v)).join(", ");
        throw new Error(`Unknown custom tag ${f}; use one of ${h}`);
      }
      return o.includes(u) || o.push(u), o;
    }, []);
  }
  const u0 = (t, e) => t.key < e.key ? -1 : t.key > e.key ? 1 : 0;
  class yc {
    constructor({ compat: e, customTags: n, merge: r, resolveKnownTags: i, schema: o, sortMapEntries: c, toStringDefaults: u }) {
      this.compat = Array.isArray(e) ? Da(e, "compat") : e ? Da(null, e) : null, this.name = typeof o == "string" && o || "core", this.knownTags = i ? c0 : {}, this.tags = Da(n, this.name, r), this.toStringOptions = u ?? null, Object.defineProperty(this, $r, {
        value: qi
      }), Object.defineProperty(this, vr, {
        value: Yo
      }), Object.defineProperty(this, Wi, {
        value: Vi
      }), this.sortMapEntries = typeof c == "function" ? c : c === true ? u0 : null;
    }
    clone() {
      const e = Object.create(yc.prototype, Object.getOwnPropertyDescriptors(this));
      return e.tags = this.tags.slice(), e;
    }
  }
  function d0(t, e) {
    var _a2;
    const n = [];
    let r = e.directives === true;
    if (e.directives !== false && t.directives) {
      const f = t.directives.toString(t);
      f ? (n.push(f), r = true) : t.directives.docStart && (r = true);
    }
    r && n.push("---");
    const i = vf(t, e), { commentString: o } = i.options;
    if (t.commentBefore) {
      n.length !== 1 && n.unshift("");
      const f = o(t.commentBefore);
      n.unshift(kr(f, ""));
    }
    let c = false, u = null;
    if (t.contents) {
      if (dn(t.contents)) {
        if (t.contents.spaceBefore && r && n.push(""), t.contents.commentBefore) {
          const v = o(t.contents.commentBefore);
          n.push(kr(v, ""));
        }
        i.forceBlockIndent = !!t.comment, u = t.contents.comment;
      }
      const f = u ? void 0 : () => c = true;
      let h = Ni(t.contents, i, () => u = null, f);
      u && (h += ri(h, "", o(u))), (h[0] === "|" || h[0] === ">") && n[n.length - 1] === "---" ? n[n.length - 1] = `--- ${h}` : n.push(h);
    } else n.push(Ni(t.contents, i));
    if ((_a2 = t.directives) == null ? void 0 : _a2.docEnd) if (t.comment) {
      const f = o(t.comment);
      f.includes(`
`) ? (n.push("..."), n.push(kr(f, ""))) : n.push(`... ${f}`);
    } else n.push("...");
    else {
      let f = t.comment;
      f && c && (f = f.replace(/^\n+/, "")), f && ((!c || u) && n[n.length - 1] !== "" && n.push(""), n.push(kr(o(f), "")));
    }
    return n.join(`
`) + `
`;
  }
  class Is {
    constructor(e, n, r) {
      this.commentBefore = null, this.comment = null, this.errors = [], this.warnings = [], Object.defineProperty(this, Qn, {
        value: Cl
      });
      let i = null;
      typeof n == "function" || Array.isArray(n) ? i = n : r === void 0 && n && (r = n, n = void 0);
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
      (r == null ? void 0 : r._directives) ? (this.directives = r._directives.atDocument(), this.directives.yaml.explicit && (c = this.directives.yaml.version)) : this.directives = new Rn({
        version: c
      }), this.setSchema(c, r), this.contents = e === void 0 ? null : this.createNode(e, i, r);
    }
    clone() {
      const e = Object.create(Is.prototype, {
        [Qn]: {
          value: Cl
        }
      });
      return e.commentBefore = this.commentBefore, e.comment = this.comment, e.errors = this.errors.slice(), e.warnings = this.warnings.slice(), e.options = Object.assign({}, this.options), this.directives && (e.directives = this.directives.clone()), e.schema = this.schema.clone(), e.contents = dn(this.contents) ? this.contents.clone(e.schema) : this.contents, this.range && (e.range = this.range.slice()), e;
    }
    add(e) {
      bi(this.contents) && this.contents.add(e);
    }
    addIn(e, n) {
      bi(this.contents) && this.contents.addIn(e, n);
    }
    createAlias(e, n) {
      if (!e.anchor) {
        const r = ff(this);
        e.anchor = !n || r.has(n) ? hf(n || "a", r) : n;
      }
      return new ac(e.anchor);
    }
    createNode(e, n, r) {
      let i;
      if (typeof n == "function") e = n.call({
        "": e
      }, "", e), i = n;
      else if (Array.isArray(n)) {
        const A = (_) => typeof _ == "number" || _ instanceof String || _ instanceof Number, L = n.filter(A).map(String);
        L.length > 0 && (n = n.concat(L)), i = n;
      } else r === void 0 && n && (r = n, n = void 0);
      const { aliasDuplicateObjects: o, anchorPrefix: c, flow: u, keepUndefined: f, onTagObj: h, tag: v } = r ?? {}, { onAnchor: g, setAnchors: m, sourceObjects: k } = Bw(this, c || "a"), x = {
        aliasDuplicateObjects: o ?? true,
        keepUndefined: f ?? false,
        onAnchor: g,
        onTagObj: h,
        replacer: i,
        schema: this.schema,
        sourceObjects: k
      }, b = ks(e, v, x);
      return u && cn(b) && (b.flow = true), m(), b;
    }
    createPair(e, n, r = {}) {
      const i = this.createNode(e, null, r), o = this.createNode(n, null, r);
      return new Ln(i, o);
    }
    delete(e) {
      return bi(this.contents) ? this.contents.delete(e) : false;
    }
    deleteIn(e) {
      return rs(e) ? this.contents == null ? false : (this.contents = null, true) : bi(this.contents) ? this.contents.deleteIn(e) : false;
    }
    get(e, n) {
      return cn(this.contents) ? this.contents.get(e, n) : void 0;
    }
    getIn(e, n) {
      return rs(e) ? !n && Yt(this.contents) ? this.contents.value : this.contents : cn(this.contents) ? this.contents.getIn(e, n) : void 0;
    }
    has(e) {
      return cn(this.contents) ? this.contents.has(e) : false;
    }
    hasIn(e) {
      return rs(e) ? this.contents !== void 0 : cn(this.contents) ? this.contents.hasIn(e) : false;
    }
    set(e, n) {
      this.contents == null ? this.contents = Oo(this.schema, [
        e
      ], n) : bi(this.contents) && this.contents.set(e, n);
    }
    setIn(e, n) {
      rs(e) ? this.contents = n : this.contents == null ? this.contents = Oo(this.schema, Array.from(e), n) : bi(this.contents) && this.contents.setIn(e, n);
    }
    setSchema(e, n = {}) {
      typeof e == "number" && (e = String(e));
      let r;
      switch (e) {
        case "1.1":
          this.directives ? this.directives.yaml.version = "1.1" : this.directives = new Rn({
            version: "1.1"
          }), r = {
            resolveKnownTags: false,
            schema: "yaml-1.1"
          };
          break;
        case "1.2":
        case "next":
          this.directives ? this.directives.yaml.version = e : this.directives = new Rn({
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
      else if (r) this.schema = new yc(Object.assign(r, n));
      else throw new Error("With a null YAML version, the { schema: Schema } option is required");
    }
    toJS({ json: e, jsonArg: n, mapAsMap: r, maxAliasCount: i, onAnchor: o, reviver: c } = {}) {
      const u = {
        anchors: /* @__PURE__ */ new Map(),
        doc: this,
        keep: !e,
        mapAsMap: r === true,
        mapKeyWarned: false,
        maxAliasCount: typeof i == "number" ? i : 100
      }, f = Jn(this.contents, n ?? "", u);
      if (typeof o == "function") for (const { count: h, res: v } of u.anchors.values()) o(v, h);
      return typeof c == "function" ? Ei(c, {
        "": f
      }, "", f) : f;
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
      return d0(this, e);
    }
  }
  function bi(t) {
    if (cn(t)) return true;
    throw new Error("Expected a YAML collection as document contents");
  }
  class Uf extends Error {
    constructor(e, n, r, i) {
      super(), this.name = e, this.code = r, this.message = i, this.pos = n;
    }
  }
  class is extends Uf {
    constructor(e, n, r) {
      super("YAMLParseError", e, n, r);
    }
  }
  class f0 extends Uf {
    constructor(e, n, r) {
      super("YAMLWarning", e, n, r);
    }
  }
  const Ou = (t, e) => (n) => {
    if (n.pos[0] === -1) return;
    n.linePos = n.pos.map((u) => e.linePos(u));
    const { line: r, col: i } = n.linePos[0];
    n.message += ` at line ${r}, column ${i}`;
    let o = i - 1, c = t.substring(e.lineStarts[r - 1], e.lineStarts[r]).replace(/[\n\r]+$/, "");
    if (o >= 60 && c.length > 80) {
      const u = Math.min(o - 39, c.length - 79);
      c = "\u2026" + c.substring(u), o -= u - 1;
    }
    if (c.length > 80 && (c = c.substring(0, 79) + "\u2026"), r > 1 && /^ *$/.test(c.substring(0, o))) {
      let u = t.substring(e.lineStarts[r - 2], e.lineStarts[r - 1]);
      u.length > 80 && (u = u.substring(0, 79) + `\u2026
`), c = u + c;
    }
    if (/[^ ]/.test(c)) {
      let u = 1;
      const f = n.linePos[1];
      (f == null ? void 0 : f.line) === r && f.col > i && (u = Math.max(1, Math.min(f.col - i, 80 - o)));
      const h = " ".repeat(o) + "^".repeat(u);
      n.message += `:

${c}
${h}
`;
    }
  };
  function Ui(t, { flow: e, indicator: n, next: r, offset: i, onError: o, parentIndent: c, startOnNewline: u }) {
    let f = false, h = u, v = u, g = "", m = "", k = false, x = false, b = null, A = null, L = null, _ = null, N = null, T = null, I = null;
    for (const z of t) switch (x && (z.type !== "space" && z.type !== "newline" && z.type !== "comma" && o(z.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), x = false), b && (h && z.type !== "comment" && z.type !== "newline" && o(b, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), b = null), z.type) {
      case "space":
        !e && (n !== "doc-start" || (r == null ? void 0 : r.type) !== "flow-collection") && z.source.includes("	") && (b = z), v = true;
        break;
      case "comment": {
        v || o(z, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
        const ce = z.source.substring(1) || " ";
        g ? g += m + ce : g = ce, m = "", h = false;
        break;
      }
      case "newline":
        h ? g ? g += z.source : (!T || n !== "seq-item-ind") && (f = true) : m += z.source, h = true, k = true, (A || L) && (_ = z), v = true;
        break;
      case "anchor":
        A && o(z, "MULTIPLE_ANCHORS", "A node can have at most one anchor"), z.source.endsWith(":") && o(z.offset + z.source.length - 1, "BAD_ALIAS", "Anchor ending in : is ambiguous", true), A = z, I ?? (I = z.offset), h = false, v = false, x = true;
        break;
      case "tag": {
        L && o(z, "MULTIPLE_TAGS", "A node can have at most one tag"), L = z, I ?? (I = z.offset), h = false, v = false, x = true;
        break;
      }
      case n:
        (A || L) && o(z, "BAD_PROP_ORDER", `Anchors and tags must be after the ${z.source} indicator`), T && o(z, "UNEXPECTED_TOKEN", `Unexpected ${z.source} in ${e ?? "collection"}`), T = z, h = n === "seq-item-ind" || n === "explicit-key-ind", v = false;
        break;
      case "comma":
        if (e) {
          N && o(z, "UNEXPECTED_TOKEN", `Unexpected , in ${e}`), N = z, h = false, v = false;
          break;
        }
      default:
        o(z, "UNEXPECTED_TOKEN", `Unexpected ${z.type} token`), h = false, v = false;
    }
    const O = t[t.length - 1], B = O ? O.offset + O.source.length : i;
    return x && r && r.type !== "space" && r.type !== "newline" && r.type !== "comma" && (r.type !== "scalar" || r.source !== "") && o(r.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), b && (h && b.indent <= c || (r == null ? void 0 : r.type) === "block-map" || (r == null ? void 0 : r.type) === "block-seq") && o(b, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), {
      comma: N,
      found: T,
      spaceBefore: f,
      comment: g,
      hasNewline: k,
      anchor: A,
      tag: L,
      newlineAfterProp: _,
      end: B,
      start: I ?? B
    };
  }
  function Ss(t) {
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
          if (Ss(e.key) || Ss(e.value)) return true;
        }
        return false;
      default:
        return true;
    }
  }
  function Ol(t, e, n) {
    if ((e == null ? void 0 : e.type) === "flow-collection") {
      const r = e.end[0];
      r.indent === t && (r.source === "]" || r.source === "}") && Ss(e) && n(r, "BAD_INDENT", "Flow end indicator should be more indented than parent", true);
    }
  }
  function Bf(t, e, n) {
    const { uniqueKeys: r } = t.options;
    if (r === false) return false;
    const i = typeof r == "function" ? r : (o, c) => o === c || Yt(o) && Yt(c) && o.value === c.value;
    return e.some((o) => i(o.key, n));
  }
  const Fu = "All mapping items must start at the same column";
  function h0({ composeNode: t, composeEmptyNode: e }, n, r, i, o) {
    var _a2;
    const c = (o == null ? void 0 : o.nodeClass) ?? Kn, u = new c(n.schema);
    n.atRoot && (n.atRoot = false);
    let f = r.offset, h = null;
    for (const v of r.items) {
      const { start: g, key: m, sep: k, value: x } = v, b = Ui(g, {
        indicator: "explicit-key-ind",
        next: m ?? (k == null ? void 0 : k[0]),
        offset: f,
        onError: i,
        parentIndent: r.indent,
        startOnNewline: true
      }), A = !b.found;
      if (A) {
        if (m && (m.type === "block-seq" ? i(f, "BLOCK_AS_IMPLICIT_KEY", "A block sequence may not be used as an implicit map key") : "indent" in m && m.indent !== r.indent && i(f, "BAD_INDENT", Fu)), !b.anchor && !b.tag && !k) {
          h = b.end, b.comment && (u.comment ? u.comment += `
` + b.comment : u.comment = b.comment);
          continue;
        }
        (b.newlineAfterProp || Ss(m)) && i(m ?? g[g.length - 1], "MULTILINE_IMPLICIT_KEY", "Implicit keys need to be on a single line");
      } else ((_a2 = b.found) == null ? void 0 : _a2.indent) !== r.indent && i(f, "BAD_INDENT", Fu);
      n.atKey = true;
      const L = b.end, _ = m ? t(n, m, b, i) : e(n, L, g, null, b, i);
      n.schema.compat && Ol(r.indent, m, i), n.atKey = false, Bf(n, u.items, _) && i(L, "DUPLICATE_KEY", "Map keys must be unique");
      const N = Ui(k ?? [], {
        indicator: "map-value-ind",
        next: x,
        offset: _.range[2],
        onError: i,
        parentIndent: r.indent,
        startOnNewline: !m || m.type === "block-scalar"
      });
      if (f = N.end, N.found) {
        A && ((x == null ? void 0 : x.type) === "block-map" && !N.hasNewline && i(f, "BLOCK_AS_IMPLICIT_KEY", "Nested mappings are not allowed in compact mappings"), n.options.strict && b.start < N.found.offset - 1024 && i(_.range, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));
        const T = x ? t(n, x, N, i) : e(n, f, k, null, N, i);
        n.schema.compat && Ol(r.indent, x, i), f = T.range[2];
        const I = new Ln(_, T);
        n.options.keepSourceTokens && (I.srcToken = v), u.items.push(I);
      } else {
        A && i(_.range, "MISSING_CHAR", "Implicit map keys need to be followed by map values"), N.comment && (_.comment ? _.comment += `
` + N.comment : _.comment = N.comment);
        const T = new Ln(_);
        n.options.keepSourceTokens && (T.srcToken = v), u.items.push(T);
      }
    }
    return h && h < f && i(h, "IMPOSSIBLE", "Map comment with trailing content"), u.range = [
      r.offset,
      f,
      h ?? f
    ], u;
  }
  function p0({ composeNode: t, composeEmptyNode: e }, n, r, i, o) {
    const c = (o == null ? void 0 : o.nodeClass) ?? li, u = new c(n.schema);
    n.atRoot && (n.atRoot = false), n.atKey && (n.atKey = false);
    let f = r.offset, h = null;
    for (const { start: v, value: g } of r.items) {
      const m = Ui(v, {
        indicator: "seq-item-ind",
        next: g,
        offset: f,
        onError: i,
        parentIndent: r.indent,
        startOnNewline: true
      });
      if (!m.found) if (m.anchor || m.tag || g) (g == null ? void 0 : g.type) === "block-seq" ? i(m.end, "BAD_INDENT", "All sequence items must start at the same column") : i(f, "MISSING_CHAR", "Sequence item without - indicator");
      else {
        h = m.end, m.comment && (u.comment = m.comment);
        continue;
      }
      const k = g ? t(n, g, m, i) : e(n, m.end, v, null, m, i);
      n.schema.compat && Ol(r.indent, g, i), f = k.range[2], u.items.push(k);
    }
    return u.range = [
      r.offset,
      f,
      h ?? f
    ], u;
  }
  function Ls(t, e, n, r) {
    let i = "";
    if (t) {
      let o = false, c = "";
      for (const u of t) {
        const { source: f, type: h } = u;
        switch (h) {
          case "space":
            o = true;
            break;
          case "comment": {
            n && !o && r(u, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
            const v = f.substring(1) || " ";
            i ? i += c + v : i = v, c = "";
            break;
          }
          case "newline":
            i && (c += f), o = true;
            break;
          default:
            r(u, "UNEXPECTED_TOKEN", `Unexpected ${h} at node end`);
        }
        e += f.length;
      }
    }
    return {
      comment: i,
      offset: e
    };
  }
  const Na = "Block collections are not allowed within flow collections", Ua = (t) => t && (t.type === "block-map" || t.type === "block-seq");
  function m0({ composeNode: t, composeEmptyNode: e }, n, r, i, o) {
    var _a2;
    const c = r.start.source === "{", u = c ? "flow map" : "flow sequence", f = (o == null ? void 0 : o.nodeClass) ?? (c ? Kn : li), h = new f(n.schema);
    h.flow = true;
    const v = n.atRoot;
    v && (n.atRoot = false), n.atKey && (n.atKey = false);
    let g = r.offset + r.start.source.length;
    for (let A = 0; A < r.items.length; ++A) {
      const L = r.items[A], { start: _, key: N, sep: T, value: I } = L, O = Ui(_, {
        flow: u,
        indicator: "explicit-key-ind",
        next: N ?? (T == null ? void 0 : T[0]),
        offset: g,
        onError: i,
        parentIndent: r.indent,
        startOnNewline: false
      });
      if (!O.found) {
        if (!O.anchor && !O.tag && !T && !I) {
          A === 0 && O.comma ? i(O.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${u}`) : A < r.items.length - 1 && i(O.start, "UNEXPECTED_TOKEN", `Unexpected empty item in ${u}`), O.comment && (h.comment ? h.comment += `
` + O.comment : h.comment = O.comment), g = O.end;
          continue;
        }
        !c && n.options.strict && Ss(N) && i(N, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
      }
      if (A === 0) O.comma && i(O.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${u}`);
      else if (O.comma || i(O.start, "MISSING_CHAR", `Missing , between ${u} items`), O.comment) {
        let B = "";
        e: for (const z of _) switch (z.type) {
          case "comma":
          case "space":
            break;
          case "comment":
            B = z.source.substring(1);
            break e;
          default:
            break e;
        }
        if (B) {
          let z = h.items[h.items.length - 1];
          fn(z) && (z = z.value ?? z.key), z.comment ? z.comment += `
` + B : z.comment = B, O.comment = O.comment.substring(B.length + 1);
        }
      }
      if (!c && !T && !O.found) {
        const B = I ? t(n, I, O, i) : e(n, O.end, T, null, O, i);
        h.items.push(B), g = B.range[2], Ua(I) && i(B.range, "BLOCK_IN_FLOW", Na);
      } else {
        n.atKey = true;
        const B = O.end, z = N ? t(n, N, O, i) : e(n, B, _, null, O, i);
        Ua(N) && i(z.range, "BLOCK_IN_FLOW", Na), n.atKey = false;
        const ce = Ui(T ?? [], {
          flow: u,
          indicator: "map-value-ind",
          next: I,
          offset: z.range[2],
          onError: i,
          parentIndent: r.indent,
          startOnNewline: false
        });
        if (ce.found) {
          if (!c && !O.found && n.options.strict) {
            if (T) for (const G of T) {
              if (G === ce.found) break;
              if (G.type === "newline") {
                i(G, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
                break;
              }
            }
            O.start < ce.found.offset - 1024 && i(ce.found, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit flow sequence key");
          }
        } else I && ("source" in I && ((_a2 = I.source) == null ? void 0 : _a2[0]) === ":" ? i(I, "MISSING_CHAR", `Missing space after : in ${u}`) : i(ce.start, "MISSING_CHAR", `Missing , or : between ${u} items`));
        const ae = I ? t(n, I, ce, i) : ce.found ? e(n, ce.end, T, null, ce, i) : null;
        ae ? Ua(I) && i(ae.range, "BLOCK_IN_FLOW", Na) : ce.comment && (z.comment ? z.comment += `
` + ce.comment : z.comment = ce.comment);
        const ye = new Ln(z, ae);
        if (n.options.keepSourceTokens && (ye.srcToken = L), c) {
          const G = h;
          Bf(n, G.items, z) && i(B, "DUPLICATE_KEY", "Map keys must be unique"), G.items.push(ye);
        } else {
          const G = new Kn(n.schema);
          G.flow = true, G.items.push(ye);
          const le = (ae ?? z).range;
          G.range = [
            z.range[0],
            le[1],
            le[2]
          ], h.items.push(G);
        }
        g = ae ? ae.range[2] : ce.end;
      }
    }
    const m = c ? "}" : "]", [k, ...x] = r.end;
    let b = g;
    if ((k == null ? void 0 : k.source) === m) b = k.offset + k.source.length;
    else {
      const A = u[0].toUpperCase() + u.substring(1), L = v ? `${A} must end with a ${m}` : `${A} in block collection must be sufficiently indented and end with a ${m}`;
      i(g, v ? "MISSING_CHAR" : "BAD_INDENT", L), k && k.source.length !== 1 && x.unshift(k);
    }
    if (x.length > 0) {
      const A = Ls(x, b, n.options.strict, i);
      A.comment && (h.comment ? h.comment += `
` + A.comment : h.comment = A.comment), h.range = [
        r.offset,
        b,
        A.offset
      ];
    } else h.range = [
      r.offset,
      b,
      b
    ];
    return h;
  }
  function Ba(t, e, n, r, i, o) {
    const c = n.type === "block-map" ? h0(t, e, n, r, o) : n.type === "block-seq" ? p0(t, e, n, r, o) : m0(t, e, n, r, o), u = c.constructor;
    return i === "!" || i === u.tagName ? (c.tag = u.tagName, c) : (i && (c.tag = i), c);
  }
  function g0(t, e, n, r, i) {
    var _a2;
    const o = r.tag, c = o ? e.directives.tagName(o.source, (m) => i(o, "TAG_RESOLVE_FAILED", m)) : null;
    if (n.type === "block-seq") {
      const { anchor: m, newlineAfterProp: k } = r, x = m && o ? m.offset > o.offset ? m : o : m ?? o;
      x && (!k || k.offset < x.offset) && i(x, "MISSING_CHAR", "Missing newline after block sequence props");
    }
    const u = n.type === "block-map" ? "map" : n.type === "block-seq" ? "seq" : n.start.source === "{" ? "map" : "seq";
    if (!o || !c || c === "!" || c === Kn.tagName && u === "map" || c === li.tagName && u === "seq") return Ba(t, e, n, i, c);
    let f = e.schema.tags.find((m) => m.tag === c && m.collection === u);
    if (!f) {
      const m = e.schema.knownTags[c];
      if ((m == null ? void 0 : m.collection) === u) e.schema.tags.push(Object.assign({}, m, {
        default: false
      })), f = m;
      else return m ? i(o, "BAD_COLLECTION_TYPE", `${m.tag} used for ${u} collection, but expects ${m.collection ?? "scalar"}`, true) : i(o, "TAG_RESOLVE_FAILED", `Unresolved tag: ${c}`, true), Ba(t, e, n, i, c);
    }
    const h = Ba(t, e, n, i, c, f), v = ((_a2 = f.resolve) == null ? void 0 : _a2.call(f, h, (m) => i(o, "TAG_RESOLVE_FAILED", m), e.options)) ?? h, g = dn(v) ? v : new nt(v);
    return g.range = h.range, g.tag = c, (f == null ? void 0 : f.format) && (g.format = f.format), g;
  }
  function v0(t, e, n) {
    const r = e.offset, i = y0(e, t.options.strict, n);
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
    const o = i.mode === ">" ? nt.BLOCK_FOLDED : nt.BLOCK_LITERAL, c = e.source ? b0(e.source) : [];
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
        type: o,
        comment: i.comment,
        range: [
          r,
          A,
          A
        ]
      };
    }
    let f = e.indent + i.indent, h = e.offset + i.length, v = 0;
    for (let b = 0; b < u; ++b) {
      const [A, L] = c[b];
      if (L === "" || L === "\r") i.indent === 0 && A.length > f && (f = A.length);
      else {
        A.length < f && n(h + A.length, "MISSING_CHAR", "Block scalars with more-indented leading empty lines must use an explicit indentation indicator"), i.indent === 0 && (f = A.length), v = b, f === 0 && !t.atRoot && n(h, "BAD_INDENT", "Block scalar values in collections must be indented");
        break;
      }
      h += A.length + L.length + 1;
    }
    for (let b = c.length - 1; b >= u; --b) c[b][0].length > f && (u = b + 1);
    let g = "", m = "", k = false;
    for (let b = 0; b < v; ++b) g += c[b][0].slice(f) + `
`;
    for (let b = v; b < u; ++b) {
      let [A, L] = c[b];
      h += A.length + L.length + 1;
      const _ = L[L.length - 1] === "\r";
      if (_ && (L = L.slice(0, -1)), L && A.length < f) {
        const T = `Block scalar lines must not be less indented than their ${i.indent ? "explicit indentation indicator" : "first line"}`;
        n(h - L.length - (_ ? 2 : 1), "BAD_INDENT", T), A = "";
      }
      o === nt.BLOCK_LITERAL ? (g += m + A.slice(f) + L, m = `
`) : A.length > f || L[0] === "	" ? (m === " " ? m = `
` : !k && m === `
` && (m = `

`), g += m + A.slice(f) + L, m = `
`, k = true) : L === "" ? m === `
` ? g += `
` : m = `
` : (g += m + L, m = " ", k = false);
    }
    switch (i.chomp) {
      case "-":
        break;
      case "+":
        for (let b = u; b < c.length; ++b) g += `
` + c[b][0].slice(f);
        g[g.length - 1] !== `
` && (g += `
`);
        break;
      default:
        g += `
`;
    }
    const x = r + i.length + e.source.length;
    return {
      value: g,
      type: o,
      comment: i.comment,
      range: [
        r,
        x,
        x
      ]
    };
  }
  function y0({ offset: t, props: e }, n, r) {
    if (e[0].type !== "block-scalar-header") return r(e[0], "IMPOSSIBLE", "Block scalar header not found"), null;
    const { source: i } = e[0], o = i[0];
    let c = 0, u = "", f = -1;
    for (let m = 1; m < i.length; ++m) {
      const k = i[m];
      if (!u && (k === "-" || k === "+")) u = k;
      else {
        const x = Number(k);
        !c && x ? c = x : f === -1 && (f = t + m);
      }
    }
    f !== -1 && r(f, "UNEXPECTED_TOKEN", `Block scalar header includes extra characters: ${i}`);
    let h = false, v = "", g = i.length;
    for (let m = 1; m < e.length; ++m) {
      const k = e[m];
      switch (k.type) {
        case "space":
          h = true;
        case "newline":
          g += k.source.length;
          break;
        case "comment":
          n && !h && r(k, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters"), g += k.source.length, v = k.source.substring(1);
          break;
        case "error":
          r(k, "UNEXPECTED_TOKEN", k.message), g += k.source.length;
          break;
        default: {
          const x = `Unexpected token in block scalar header: ${k.type}`;
          r(k, "UNEXPECTED_TOKEN", x);
          const b = k.source;
          b && typeof b == "string" && (g += b.length);
        }
      }
    }
    return {
      mode: o,
      indent: c,
      chomp: u,
      comment: v,
      length: g
    };
  }
  function b0(t) {
    const e = t.split(/\n( *)/), n = e[0], r = n.match(/^( *)/), o = [
      (r == null ? void 0 : r[1]) ? [
        r[1],
        n.slice(r[1].length)
      ] : [
        "",
        n
      ]
    ];
    for (let c = 1; c < e.length; c += 2) o.push([
      e[c],
      e[c + 1]
    ]);
    return o;
  }
  function w0(t, e, n) {
    const { offset: r, type: i, source: o, end: c } = t;
    let u, f;
    const h = (m, k, x) => n(r + m, k, x);
    switch (i) {
      case "scalar":
        u = nt.PLAIN, f = k0(o, h);
        break;
      case "single-quoted-scalar":
        u = nt.QUOTE_SINGLE, f = S0(o, h);
        break;
      case "double-quoted-scalar":
        u = nt.QUOTE_DOUBLE, f = _0(o, h);
        break;
      default:
        return n(t, "UNEXPECTED_TOKEN", `Expected a flow scalar value, but found: ${i}`), {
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
    const v = r + o.length, g = Ls(c, v, e, n);
    return {
      value: f,
      type: u,
      comment: g.comment,
      range: [
        r,
        v,
        g.offset
      ]
    };
  }
  function k0(t, e) {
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
    return n && e(0, "BAD_SCALAR_START", `Plain value cannot start with ${n}`), $f(t);
  }
  function S0(t, e) {
    return (t[t.length - 1] !== "'" || t.length === 1) && e(t.length, "MISSING_CHAR", "Missing closing 'quote"), $f(t.slice(1, -1)).replace(/''/g, "'");
  }
  function $f(t) {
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
    let i = r[1], o = " ", c = e.lastIndex;
    for (n.lastIndex = c; r = n.exec(t); ) r[1] === "" ? o === `
` ? i += o : o = `
` : (i += o + r[1], o = " "), c = n.lastIndex;
    const u = /[ \t]*(.*)/sy;
    return u.lastIndex = c, r = u.exec(t), i + o + ((r == null ? void 0 : r[1]) ?? "");
  }
  function _0(t, e) {
    let n = "";
    for (let r = 1; r < t.length - 1; ++r) {
      const i = t[r];
      if (!(i === "\r" && t[r + 1] === `
`)) if (i === `
`) {
        const { fold: o, offset: c } = x0(t, r);
        n += o, r = c;
      } else if (i === "\\") {
        let o = t[++r];
        const c = T0[o];
        if (c) n += c;
        else if (o === `
`) for (o = t[r + 1]; o === " " || o === "	"; ) o = t[++r + 1];
        else if (o === "\r" && t[r + 1] === `
`) for (o = t[++r + 1]; o === " " || o === "	"; ) o = t[++r + 1];
        else if (o === "x" || o === "u" || o === "U") {
          const u = o === "x" ? 2 : o === "u" ? 4 : 8;
          n += E0(t, r + 1, u, e), r += u;
        } else {
          const u = t.substr(r - 1, 2);
          e(r - 1, "BAD_DQ_ESCAPE", `Invalid escape sequence ${u}`), n += u;
        }
      } else if (i === " " || i === "	") {
        const o = r;
        let c = t[r + 1];
        for (; c === " " || c === "	"; ) c = t[++r + 1];
        c !== `
` && !(c === "\r" && t[r + 2] === `
`) && (n += r > o ? t.slice(o, r + 1) : i);
      } else n += i;
    }
    return (t[t.length - 1] !== '"' || t.length === 1) && e(t.length, "MISSING_CHAR", 'Missing closing "quote'), n;
  }
  function x0(t, e) {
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
  const T0 = {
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
  function E0(t, e, n, r) {
    const i = t.substr(e, n), c = i.length === n && /^[0-9a-fA-F]+$/.test(i) ? parseInt(i, 16) : NaN;
    try {
      return String.fromCodePoint(c);
    } catch {
      const u = t.substr(e - 2, n + 2);
      return r(e - 2, "BAD_DQ_ESCAPE", `Invalid escape sequence ${u}`), u;
    }
  }
  function Wf(t, e, n, r) {
    const { value: i, type: o, comment: c, range: u } = e.type === "block-scalar" ? v0(t, e, r) : w0(e, t.options.strict, r), f = n ? t.directives.tagName(n.source, (g) => r(n, "TAG_RESOLVE_FAILED", g)) : null;
    let h;
    t.options.stringKeys && t.atKey ? h = t.schema[vr] : f ? h = A0(t.schema, i, f, n, r) : e.type === "scalar" ? h = P0(t, i, e, r) : h = t.schema[vr];
    let v;
    try {
      const g = h.resolve(i, (m) => r(n ?? e, "TAG_RESOLVE_FAILED", m), t.options);
      v = Yt(g) ? g : new nt(g);
    } catch (g) {
      const m = g instanceof Error ? g.message : String(g);
      r(n ?? e, "TAG_RESOLVE_FAILED", m), v = new nt(i);
    }
    return v.range = u, v.source = i, o && (v.type = o), f && (v.tag = f), h.format && (v.format = h.format), c && (v.comment = c), v;
  }
  function A0(t, e, n, r, i) {
    var _a2;
    if (n === "!") return t[vr];
    const o = [];
    for (const u of t.tags) if (!u.collection && u.tag === n) if (u.default && u.test) o.push(u);
    else return u;
    for (const u of o) if ((_a2 = u.test) == null ? void 0 : _a2.test(e)) return u;
    const c = t.knownTags[n];
    return c && !c.collection ? (t.tags.push(Object.assign({}, c, {
      default: false,
      test: void 0
    })), c) : (i(r, "TAG_RESOLVE_FAILED", `Unresolved tag: ${n}`, n !== "tag:yaml.org,2002:str"), t[vr]);
  }
  function P0({ atKey: t, directives: e, schema: n }, r, i, o) {
    const c = n.tags.find((u) => {
      var _a2;
      return (u.default === true || t && u.default === "key") && ((_a2 = u.test) == null ? void 0 : _a2.test(r));
    }) || n[vr];
    if (n.compat) {
      const u = n.compat.find((f) => {
        var _a2;
        return f.default && ((_a2 = f.test) == null ? void 0 : _a2.test(r));
      }) ?? n[vr];
      if (c.tag !== u.tag) {
        const f = e.tagString(c.tag), h = e.tagString(u.tag), v = `Value may be parsed as either ${f} or ${h}`;
        o(i, "TAG_RESOLVE_FAILED", v, true);
      }
    }
    return c;
  }
  function M0(t, e, n) {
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
  const C0 = {
    composeNode: zf,
    composeEmptyNode: bc
  };
  function zf(t, e, n, r) {
    const i = t.atKey, { spaceBefore: o, comment: c, anchor: u, tag: f } = n;
    let h, v = true;
    switch (e.type) {
      case "alias":
        h = R0(t, e, r), (u || f) && r(e, "ALIAS_PROPS", "An alias node must not specify any properties");
        break;
      case "scalar":
      case "single-quoted-scalar":
      case "double-quoted-scalar":
      case "block-scalar":
        h = Wf(t, e, f, r), u && (h.anchor = u.source.substring(1));
        break;
      case "block-map":
      case "block-seq":
      case "flow-collection":
        try {
          h = g0(C0, t, e, n, r), u && (h.anchor = u.source.substring(1));
        } catch (g) {
          const m = g instanceof Error ? g.message : String(g);
          r(e, "RESOURCE_EXHAUSTION", m);
        }
        break;
      default: {
        const g = e.type === "error" ? e.message : `Unsupported token (type: ${e.type})`;
        r(e, "UNEXPECTED_TOKEN", g), v = false;
      }
    }
    return h ?? (h = bc(t, e.offset, void 0, null, n, r)), u && h.anchor === "" && r(u, "BAD_ALIAS", "Anchor cannot be an empty string"), i && t.options.stringKeys && (!Yt(h) || typeof h.value != "string" || h.tag && h.tag !== "tag:yaml.org,2002:str") && r(f ?? e, "NON_STRING_KEY", "With stringKeys, all keys must be strings"), o && (h.spaceBefore = true), c && (e.type === "scalar" && e.source === "" ? h.comment = c : h.commentBefore = c), t.options.keepSourceTokens && v && (h.srcToken = e), h;
  }
  function bc(t, e, n, r, { spaceBefore: i, comment: o, anchor: c, tag: u, end: f }, h) {
    const v = {
      type: "scalar",
      offset: M0(e, n, r),
      indent: -1,
      source: ""
    }, g = Wf(t, v, u, h);
    return c && (g.anchor = c.source.substring(1), g.anchor === "" && h(c, "BAD_ALIAS", "Anchor cannot be an empty string")), i && (g.spaceBefore = true), o && (g.comment = o, g.range[2] = f), g;
  }
  function R0({ options: t }, { offset: e, source: n, end: r }, i) {
    const o = new ac(n.substring(1));
    o.source === "" && i(e, "BAD_ALIAS", "Alias cannot be an empty string"), o.source.endsWith(":") && i(e + n.length - 1, "BAD_ALIAS", "Alias ending in : is ambiguous", true);
    const c = e + n.length, u = Ls(r, c, t.strict, i);
    return o.range = [
      e,
      c,
      u.offset
    ], u.comment && (o.comment = u.comment), o;
  }
  function I0(t, e, { offset: n, start: r, value: i, end: o }, c) {
    const u = Object.assign({
      _directives: e
    }, t), f = new Is(void 0, u), h = {
      atKey: false,
      atRoot: true,
      directives: f.directives,
      options: f.options,
      schema: f.schema
    }, v = Ui(r, {
      indicator: "doc-start",
      next: i ?? (o == null ? void 0 : o[0]),
      offset: n,
      onError: c,
      parentIndent: 0,
      startOnNewline: true
    });
    v.found && (f.directives.docStart = true, i && (i.type === "block-map" || i.type === "block-seq") && !v.hasNewline && c(v.end, "MISSING_CHAR", "Block collection cannot start on same line with directives-end marker")), f.contents = i ? zf(h, i, v, c) : bc(h, v.end, r, null, v, c);
    const g = f.contents.range[2], m = Ls(o, g, false, c);
    return m.comment && (f.comment = m.comment), f.range = [
      n,
      g,
      m.offset
    ], f;
  }
  function Qi(t) {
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
  function Du(t) {
    var _a2;
    let e = "", n = false, r = false;
    for (let i = 0; i < t.length; ++i) {
      const o = t[i];
      switch (o[0]) {
        case "#":
          e += (e === "" ? "" : r ? `

` : `
`) + (o.substring(1) || " "), n = true, r = false;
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
  class L0 {
    constructor(e = {}) {
      this.doc = null, this.atDirectives = false, this.prelude = [], this.errors = [], this.warnings = [], this.onError = (n, r, i, o) => {
        const c = Qi(n);
        o ? this.warnings.push(new f0(c, r, i)) : this.errors.push(new is(c, r, i));
      }, this.directives = new Rn({
        version: e.version || "1.2"
      }), this.options = e;
    }
    decorate(e, n) {
      const { comment: r, afterEmptyLine: i } = Du(this.prelude);
      if (r) {
        const o = e.contents;
        if (n) e.comment = e.comment ? `${e.comment}
${r}` : r;
        else if (i || e.directives.docStart || !o) e.commentBefore = r;
        else if (cn(o) && !o.flow && o.items.length > 0) {
          let c = o.items[0];
          fn(c) && (c = c.key);
          const u = c.commentBefore;
          c.commentBefore = u ? `${r}
${u}` : r;
        } else {
          const c = o.commentBefore;
          o.commentBefore = c ? `${r}
${c}` : r;
        }
      }
      n ? (Array.prototype.push.apply(e.errors, this.errors), Array.prototype.push.apply(e.warnings, this.warnings)) : (e.errors = this.errors, e.warnings = this.warnings), this.prelude = [], this.errors = [], this.warnings = [];
    }
    streamInfo() {
      return {
        comment: Du(this.prelude).comment,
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
            const o = Qi(e);
            o[0] += n, this.onError(o, "BAD_DIRECTIVE", r, i);
          }), this.prelude.push(e.source), this.atDirectives = true;
          break;
        case "document": {
          const n = I0(this.options, this.directives, e, this.onError);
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
          const n = e.source ? `${e.message}: ${JSON.stringify(e.source)}` : e.message, r = new is(Qi(e), "UNEXPECTED_TOKEN", n);
          this.atDirectives || !this.doc ? this.errors.push(r) : this.doc.errors.push(r);
          break;
        }
        case "doc-end": {
          if (!this.doc) {
            const r = "Unexpected doc-end without preceding document";
            this.errors.push(new is(Qi(e), "UNEXPECTED_TOKEN", r));
            break;
          }
          this.doc.directives.docEnd = true;
          const n = Ls(e.end, e.offset + e.source.length, this.doc.options.strict, this.onError);
          if (this.decorate(this.doc, true), n.comment) {
            const r = this.doc.comment;
            this.doc.comment = r ? `${r}
${n.comment}` : n.comment;
          }
          this.doc.range[2] = n.offset;
          break;
        }
        default:
          this.errors.push(new is(Qi(e), "UNEXPECTED_TOKEN", `Unsupported token ${e.type}`));
      }
    }
    *end(e = false, n = -1) {
      if (this.doc) this.decorate(this.doc, true), yield this.doc, this.doc = null;
      else if (e) {
        const r = Object.assign({
          _directives: this.directives
        }, this.options), i = new Is(void 0, r);
        this.atDirectives && this.onError(n, "MISSING_CHAR", "Missing directives-end indicator line"), i.range = [
          0,
          n,
          n
        ], this.decorate(i, false), yield i;
      }
    }
  }
  const Hf = "\uFEFF", qf = "", Vf = "", Fl = "";
  function O0(t) {
    switch (t) {
      case Hf:
        return "byte-order-mark";
      case qf:
        return "doc-mode";
      case Vf:
        return "flow-error-end";
      case Fl:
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
  function sr(t) {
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
  const Nu = new Set("0123456789ABCDEFabcdef"), F0 = new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"), Zs = new Set(",[]{}"), D0 = new Set(` ,[]{}
\r	`), $a = (t) => !t || D0.has(t);
  class N0 {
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
        if ((r === "---" || r === "...") && sr(this.buffer[e + 3])) return -1;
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
      if (e[0] === Hf && (yield* this.pushCount(1), e = e.substring(1)), e[0] === "%") {
        let n = e.length, r = e.indexOf("#");
        for (; r !== -1; ) {
          const o = e[r - 1];
          if (o === " " || o === "	") {
            n = r - 1;
            break;
          } else r = e.indexOf("#", r + 1);
        }
        for (; ; ) {
          const o = e[n - 1];
          if (o === " " || o === "	") n -= 1;
          else break;
        }
        const i = (yield* this.pushCount(n)) + (yield* this.pushSpaces(true));
        return yield* this.pushCount(e.length - i), this.pushNewline(), "stream";
      }
      if (this.atLineEnd()) {
        const n = yield* this.pushSpaces(true);
        return yield* this.pushCount(e.length - n), yield* this.pushNewline(), "stream";
      }
      return yield qf, yield* this.parseLineStart();
    }
    *parseLineStart() {
      const e = this.charAt(0);
      if (!e && !this.atEnd) return this.setNext("line-start");
      if (e === "-" || e === ".") {
        if (!this.atEnd && !this.hasChars(4)) return this.setNext("line-start");
        const n = this.peek(3);
        if ((n === "---" || n === "...") && sr(this.charAt(3))) return yield* this.pushCount(3), this.indentValue = 0, this.indentNext = 0, n === "---" ? "doc" : "stream";
      }
      return this.indentValue = yield* this.pushSpaces(false), this.indentNext > this.indentValue && !sr(this.charAt(1)) && (this.indentNext = this.indentValue), yield* this.parseBlockStart();
    }
    *parseBlockStart() {
      const [e, n] = this.peek(2);
      if (!n && !this.atEnd) return this.setNext("block-start");
      if ((e === "-" || e === "?" || e === ":") && sr(n)) {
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
          return yield* this.pushUntil($a), "doc";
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
      if ((r !== -1 && r < this.indentNext && i[0] !== "#" || r === 0 && (i.startsWith("---") || i.startsWith("...")) && sr(i[3])) && !(r === this.indentNext - 1 && this.flowLevel === 1 && (i[0] === "]" || i[0] === "}"))) return this.flowLevel = 0, yield Vf, yield* this.parseLineStart();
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
          return yield* this.pushUntil($a), "flow";
        case '"':
        case "'":
          return this.flowKey = true, yield* this.parseQuotedScalar();
        case ":": {
          const c = this.charAt(1);
          if (this.flowKey || sr(c) || c === ",") return this.flowKey = false, yield* this.pushCount(1), yield* this.pushSpaces(true), "flow";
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
        let o = 0;
        for (; this.buffer[n - 1 - o] === "\\"; ) o += 1;
        if (o % 2 === 0) break;
        n = this.buffer.indexOf('"', n + 1);
      }
      const r = this.buffer.substring(0, n);
      let i = r.indexOf(`
`, this.pos);
      if (i !== -1) {
        for (; i !== -1; ) {
          const o = this.continueScalar(i + 1);
          if (o === -1) break;
          i = r.indexOf(`
`, o);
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
      return yield* this.pushUntil((n) => sr(n) || n === "#");
    }
    *parseBlockScalar() {
      let e = this.pos - 1, n = 0, r;
      e: for (let o = this.pos; r = this.buffer[o]; ++o) switch (r) {
        case " ":
          n += 1;
          break;
        case `
`:
          e = o, n = 0;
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
      if (n >= this.indentNext) {
        this.blockScalarIndent === -1 ? this.indentNext = n : this.indentNext = this.blockScalarIndent + (this.indentNext === 0 ? 1 : this.indentNext);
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
        const u = o;
        for (; c === " "; ) c = this.buffer[--o];
        if (c === `
` && o >= this.pos && o + 1 + n > u) e = o;
        else break;
      } while (true);
      return yield Fl, yield* this.pushToIndex(e + 1, true), yield* this.parseLineStart();
    }
    *parsePlainScalar() {
      const e = this.flowLevel > 0;
      let n = this.pos - 1, r = this.pos - 1, i;
      for (; i = this.buffer[++r]; ) if (i === ":") {
        const o = this.buffer[r + 1];
        if (sr(o) || e && Zs.has(o)) break;
        n = r;
      } else if (sr(i)) {
        let o = this.buffer[r + 1];
        if (i === "\r" && (o === `
` ? (r += 1, i = `
`, o = this.buffer[r + 1]) : n = r), o === "#" || e && Zs.has(o)) break;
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
      return !i && !this.atEnd ? this.setNext("plain-scalar") : (yield Fl, yield* this.pushToIndex(n + 1, true), e ? "flow" : "doc");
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
          return (yield* this.pushUntil($a)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
        case "-":
        case "?":
        case ":": {
          const e = this.flowLevel > 0, n = this.charAt(1);
          if (sr(n) || e && Zs.has(n)) return e ? this.flowKey && (this.flowKey = false) : this.indentNext = this.indentValue + 1, (yield* this.pushCount(1)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
        }
      }
      return 0;
    }
    *pushTag() {
      if (this.charAt(1) === "<") {
        let e = this.pos + 2, n = this.buffer[e];
        for (; !sr(n) && n !== ">"; ) n = this.buffer[++e];
        return yield* this.pushToIndex(n === ">" ? e + 1 : e, false);
      } else {
        let e = this.pos + 1, n = this.buffer[e];
        for (; n; ) if (F0.has(n)) n = this.buffer[++e];
        else if (n === "%" && Nu.has(this.buffer[e + 1]) && Nu.has(this.buffer[e + 2])) n = this.buffer[e += 3];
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
  class U0 {
    constructor() {
      this.lineStarts = [], this.addNewLine = (e) => this.lineStarts.push(e), this.linePos = (e) => {
        let n = 0, r = this.lineStarts.length;
        for (; n < r; ) {
          const o = n + r >> 1;
          this.lineStarts[o] < e ? n = o + 1 : r = o;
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
  function Dr(t, e) {
    for (let n = 0; n < t.length; ++n) if (t[n].type === e) return true;
    return false;
  }
  function Uu(t) {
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
  function Yf(t) {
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
  function eo(t) {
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
  function wi(t) {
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
  function Bu(t) {
    if (t.start.type === "flow-seq-start") for (const e of t.items) e.sep && !e.value && !Dr(e.start, "explicit-key-ind") && !Dr(e.sep, "map-value-ind") && (e.key && (e.value = e.key), delete e.key, Yf(e.value) ? e.value.end ? Array.prototype.push.apply(e.value.end, e.sep) : e.value.end = e.sep : Array.prototype.push.apply(e.start, e.sep), delete e.sep);
  }
  class B0 {
    constructor(e) {
      this.atNewLine = true, this.atScalar = false, this.indent = 0, this.offset = 0, this.onKeyLine = false, this.stack = [], this.source = "", this.type = "", this.lexer = new N0(), this.onNewLine = e;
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
      const n = O0(e);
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
        switch (n.type === "block-scalar" ? n.indent = "indent" in r ? r.indent : 0 : n.type === "flow-collection" && r.type === "document" && (n.indent = 0), n.type === "flow-collection" && Bu(n), r.type) {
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
          i && !i.sep && !i.value && i.start.length > 0 && Uu(i.start) === -1 && (n.indent === 0 || i.start.every((o) => o.type !== "comment" || o.indent < n.indent)) && (r.type === "document" ? r.end = i.start : r.items.push({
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
          Uu(e.start) !== -1 ? (yield* this.pop(), yield* this.step()) : e.start.push(this.sourceToken);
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
        const n = eo(this.peek(2)), r = wi(n);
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
        let o = [];
        if (i && n.sep && !n.value) {
          const c = [];
          for (let u = 0; u < n.sep.length; ++u) {
            const f = n.sep[u];
            switch (f.type) {
              case "newline":
                c.push(u);
                break;
              case "space":
                break;
              case "comment":
                f.indent > e.indent && (c.length = 0);
                break;
              default:
                c.length = 0;
            }
          }
          c.length >= 2 && (o = n.sep.splice(c[1]));
        }
        switch (this.type) {
          case "anchor":
          case "tag":
            i || n.value ? (o.push(this.sourceToken), e.items.push({
              start: o
            }), this.onKeyLine = true) : n.sep ? n.sep.push(this.sourceToken) : n.start.push(this.sourceToken);
            return;
          case "explicit-key-ind":
            !n.sep && !n.explicitKey ? (n.start.push(this.sourceToken), n.explicitKey = true) : i || n.value ? (o.push(this.sourceToken), e.items.push({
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
            if (n.explicitKey) if (n.sep) if (n.value) e.items.push({
              start: [],
              key: null,
              sep: [
                this.sourceToken
              ]
            });
            else if (Dr(n.sep, "map-value-ind")) this.stack.push({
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
            else if (Yf(n.key) && !Dr(n.sep, "newline")) {
              const c = wi(n.start), u = n.key, f = n.sep;
              f.push(this.sourceToken), delete n.key, delete n.sep, this.stack.push({
                type: "block-map",
                offset: this.offset,
                indent: this.indent,
                items: [
                  {
                    start: c,
                    key: u,
                    sep: f
                  }
                ]
              });
            } else o.length > 0 ? n.sep = n.sep.concat(o, this.sourceToken) : n.sep.push(this.sourceToken);
            else if (Dr(n.start, "newline")) Object.assign(n, {
              key: null,
              sep: [
                this.sourceToken
              ]
            });
            else {
              const c = wi(n.start);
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
              start: o,
              key: null,
              sep: [
                this.sourceToken
              ]
            }) : Dr(n.sep, "map-value-ind") ? this.stack.push({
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
              start: o,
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
                if (!n.explicitKey && n.sep && !Dr(n.sep, "newline")) {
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
          n.value || Dr(n.start, "seq-item-ind") ? e.items.push({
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
          const i = eo(r), o = wi(i);
          Bu(e);
          const c = e.end.splice(1, e.end.length);
          c.push(this.sourceToken);
          const u = {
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
          const n = eo(e), r = wi(n);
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
          const n = eo(e), r = wi(n);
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
  function $0(t) {
    const e = t.prettyErrors !== false;
    return {
      lineCounter: t.lineCounter || e && new U0() || null,
      prettyErrors: e
    };
  }
  function W0(t, e = {}) {
    const { lineCounter: n, prettyErrors: r } = $0(e), i = new B0(n == null ? void 0 : n.addNewLine), o = new L0(e);
    let c = null;
    for (const u of o.compose(i.parse(t), true, t.length)) if (!c) c = u;
    else if (c.options.logLevel !== "silent") {
      c.errors.push(new is(u.range.slice(0, 2), "MULTIPLE_DOCS", "Source contains multiple documents; please use YAML.parseAllDocuments()"));
      break;
    }
    return r && n && (c.errors.forEach(Ou(t, n)), c.warnings.forEach(Ou(t, n))), c;
  }
  function Ii(t, e, n) {
    let r;
    const i = W0(t, n);
    if (!i) return null;
    if (i.warnings.forEach((o) => yf(i.options.logLevel, o)), i.errors.length > 0) {
      if (i.options.logLevel !== "silent") throw i.errors[0];
      i.errors = [];
    }
    return i.toJS(Object.assign({
      reviver: r
    }, n));
  }
  function Dl(t, e, n) {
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
    return Ps(t) && !r ? t.toString(n) : new Is(t, r, n).toString(n);
  }
  const z0 = (() => {
    const t = new Uint32Array(256);
    for (let e = 0; e < 256; e++) {
      let n = e;
      for (let r = 0; r < 8; r++) n = n & 1 ? 3988292384 ^ n >>> 1 : n >>> 1;
      t[e] = n >>> 0;
    }
    return t;
  })();
  function H0(t) {
    let e = 4294967295;
    for (let n = 0; n < t.length; n++) e = z0[(e ^ t[n]) & 255] ^ e >>> 8;
    return (e ^ 4294967295) >>> 0;
  }
  function q0(t) {
    const e = t.getHours() << 11 | t.getMinutes() << 5 | Math.floor(t.getSeconds() / 2), n = Math.max(1980, t.getFullYear()) - 1980 << 9 | t.getMonth() + 1 << 5 | t.getDate();
    return [
      e,
      n
    ];
  }
  function V0(t, e = /* @__PURE__ */ new Date()) {
    const n = new TextEncoder(), [r, i] = q0(e), o = [], c = [];
    let u = 0;
    for (const [k, x] of t) {
      const b = n.encode(k), A = H0(x), L = new Uint8Array(30 + b.length), _ = new DataView(L.buffer);
      _.setUint32(0, 67324752, true), _.setUint16(4, 20, true), _.setUint16(6, 2048, true), _.setUint16(8, 0, true), _.setUint16(10, r, true), _.setUint16(12, i, true), _.setUint32(14, A, true), _.setUint32(18, x.length, true), _.setUint32(22, x.length, true), _.setUint16(26, b.length, true), L.set(b, 30);
      const N = new Uint8Array(46 + b.length), T = new DataView(N.buffer);
      T.setUint32(0, 33639248, true), T.setUint16(4, 20, true), T.setUint16(6, 20, true), T.setUint16(8, 2048, true), T.setUint16(10, 0, true), T.setUint16(12, r, true), T.setUint16(14, i, true), T.setUint32(16, A, true), T.setUint32(20, x.length, true), T.setUint32(24, x.length, true), T.setUint16(28, b.length, true), T.setUint32(42, u, true), N.set(b, 46), o.push(L, x), c.push(N), u += L.length + x.length;
    }
    const f = c.reduce((k, x) => k + x.length, 0), h = new Uint8Array(22), v = new DataView(h.buffer);
    v.setUint32(0, 101010256, true), v.setUint16(8, t.length, true), v.setUint16(10, t.length, true), v.setUint32(12, f, true), v.setUint32(16, u, true);
    const g = new Uint8Array(u + f + h.length);
    let m = 0;
    for (const k of [
      ...o,
      ...c,
      h
    ]) g.set(k, m), m += k.length;
    return g;
  }
  const jf = (t) => t.length > 4 && t[0] === 80 && t[1] === 75 && t[2] === 3 && t[3] === 4;
  async function Y0(t) {
    const e = new Blob([
      t
    ]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
    return new Uint8Array(await new Response(e).arrayBuffer());
  }
  async function j0(t) {
    const e = new DataView(t.buffer, t.byteOffset, t.byteLength);
    let n = -1;
    for (let u = t.length - 22; u >= Math.max(0, t.length - 22 - 65535); u--) if (e.getUint32(u, true) === 101010256) {
      n = u;
      break;
    }
    if (n < 0) throw new Error("not a zip file");
    const r = e.getUint16(n + 10, true);
    let i = e.getUint32(n + 16, true);
    const o = new TextDecoder(), c = /* @__PURE__ */ new Map();
    for (let u = 0; u < r && e.getUint32(i, true) === 33639248; u++) {
      const f = e.getUint16(i + 10, true), h = e.getUint32(i + 20, true), v = e.getUint16(i + 28, true), g = e.getUint16(i + 30, true), m = e.getUint16(i + 32, true), k = e.getUint32(i + 42, true), x = o.decode(t.subarray(i + 46, i + 46 + v)), b = k + 30 + e.getUint16(k + 26, true) + e.getUint16(k + 28, true), A = t.subarray(b, b + h);
      x.endsWith("/") || (f === 0 ? c.set(x, A.slice()) : f === 8 && c.set(x, await Y0(A))), i += 46 + v + g + m;
    }
    return c;
  }
  const Gf = "MICROPOLIS-GAME.yml", Xf = "city.cty", Kf = "city.mop", Jf = 27120, G0 = `# MICROPOLIS-GAME.yml: a Micropolis game, saved with everything about how it was being played.
# It is an instance of the micropolis-game skill (skills/micropolis-game in MicropolisCore): the
# city is city.cty, the standard SimCity file any SimCity plays; city.mop adds each tile's tile
# set. Recorded play, snapshots and the journal go in the folders this file names.
`, X0 = (t) => G0 + Dl(t, {
    lineWidth: 100
  });
  function K0(t, e, n = []) {
    const r = new TextEncoder();
    return [
      [
        Gf,
        r.encode(X0(t))
      ],
      [
        Xf,
        e.slice(0, Jf)
      ],
      [
        Kf,
        e
      ],
      ...n
    ];
  }
  const Wa = (t, e, n = []) => V0(K0(t, e, n));
  async function za(t) {
    var _a2, _b2;
    if (!jf(t)) return {
      game: null,
      city: t,
      files: /* @__PURE__ */ new Map()
    };
    const e = await j0(t), n = e.get(Gf), r = n ? Ii(new TextDecoder().decode(n)) : null, i = e.get(((_a2 = r == null ? void 0 : r.city) == null ? void 0 : _a2.tiles) ?? Kf) ?? e.get(((_b2 = r == null ? void 0 : r.city) == null ? void 0 : _b2.file) ?? Xf) ?? null;
    return {
      game: r,
      city: i,
      files: e
    };
  }
  const Ha = (t) => `${t.trim().replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "city"}.micropolis.zip`, ho = [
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
  ], Jo = (t) => ho.find((e) => e.id === t) ?? null;
  function J0(t, e) {
    const n = e.width * e.height, r = new Float32Array(n);
    let i = typeof t.range == "number" ? t.range : 0;
    if (t.range === "max") {
      for (let o = 0; o < n; o++) i = Math.max(i, Math.abs(e.data[o]));
      i = Math.max(i, t.floor ?? 1);
    }
    for (let o = 0; o < n; o++) {
      const c = e.data[o] / i;
      r[o] = t.signed ? Math.max(-1, Math.min(1, c)) : Math.max(0, Math.min(1, c));
    }
    return r;
  }
  const Q0 = 0.5;
  function $u(t) {
    const e = parseInt(t.slice(1), 16), n = e >> 16 & 255, r = e >> 8 & 255, i = e & 255;
    return (255 << 24 | i << 16 | r << 8 | n) >>> 0;
  }
  const Nl = "micropolis-map-overlay";
  function Z0() {
    var _a2, _b2;
    try {
      return ((_b2 = Jo((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Nl))) == null ? void 0 : _b2.id) ?? "";
    } catch {
      return "";
    }
  }
  const or = Rt({
    id: Z0()
  });
  function ss(t) {
    var _a2;
    or.id = ((_a2 = Jo(t)) == null ? void 0 : _a2.id) ?? "";
    try {
      or.id ? localStorage.setItem(Nl, or.id) : localStorage.removeItem(Nl);
    } catch {
    }
  }
  const e1 = "Micropolis City - Don Hopkins' Web Edition";
  function Ul(t, e = crypto.randomUUID(), n) {
    var _a2;
    const r = K, i = (_a2 = r.simulator) == null ? void 0 : _a2.micropolis, o = r.mapCamera, c = {
      ...o ? {
        view: {
          panX: qa(o.panX),
          panY: qa(o.panY),
          zoom: qa(o.zoom, 4)
        }
      } : {},
      tool: Ct.activeToolId,
      speed: r.speedId,
      paused: r.simPaused,
      tile_set: r.tileSet,
      overlay: or.id || void 0,
      panels: JSON.parse(_b()),
      tool_palette: {
        shown: rn.shown,
        width: rn.width
      }
    }, u = r.messageLog.slice(-500).map((f) => ({
      year: f.year,
      month: f.month,
      index: f.index,
      text: Oi(f.index),
      ...f.x >= 0 && f.y >= 0 ? {
        x: f.x,
        y: f.y
      } : {},
      ...f.important ? {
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
      saved_by: e1,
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
  const qa = (t, e = 2) => Math.round(t * 10 ** e) / 10 ** e;
  function Qf(t) {
    const e = t.ui ?? {}, n = K.simulator;
    if (e.panels) try {
      xb(JSON.stringify(e.panels));
    } catch {
    }
    e.tool_palette && (e.tool_palette.shown !== rn.shown && oo(), Si(e.tool_palette.width ?? null)), typeof e.tile_set == "number" && n && (n.setTileSet(e.tile_set), ql(e.tile_set)), e.overlay !== void 0 && ss(e.overlay ?? ""), e.tool && Ct.setActiveTool(e.tool), e.speed && $i(e.speed).id === e.speed && Ht.dispatch(`sim.speed.${e.speed}`, {
      source: "panel"
    }), typeof e.paused == "boolean" && n && n.setPaused(e.paused), e.view && K.setMapCamera(e.view);
  }
  var t1 = ie('<li class="svelte-1m9rd6u"><button type="button" role="option" title="Click to see it; double-click to load it"><span class="city-name svelte-1m9rd6u"> </span> <span class="facts svelte-1m9rd6u"> </span></button></li>'), n1 = ie("<dt>Score</dt><dd> </dd>", 1), r1 = ie("<dt>Level</dt><dd> </dd>", 1), i1 = ie("<dt>Speed</dt><dd> </dd>", 1), s1 = ie("<dt>Tile set</dt><dd> </dd>", 1), o1 = ie("<dt>Overlay</dt><dd> </dd>", 1), a1 = ie("<dt>Messages</dt><dd> </dd>", 1), l1 = ie("<!> <!> <!> <!> <!> <!>", 1), c1 = ie('<div class="detail svelte-1m9rd6u"><dl class="rows"><dt>Saved</dt> <dd> </dd> <!></dl> <div class="buttons svelte-1m9rd6u"><button type="button" class="primary svelte-1m9rd6u">Load</button> <button type="button" class="svelte-1m9rd6u">Overwrite</button> <button type="button" class="svelte-1m9rd6u">Download</button> <button type="button" class="danger svelte-1m9rd6u">Delete</button></div></div>'), u1 = ie('<ul class="saved svelte-1m9rd6u" role="listbox" aria-label="Saved games"></ul> <!>', 1), d1 = ie('<p class="none">No games saved yet.</p>'), f1 = ie("<option> </option>"), h1 = ie("<option> </option>"), p1 = ie('<option>Load scenario or city\u2026</option><optgroup label="Scenarios"></optgroup><hr/><optgroup label="Cities"></optgroup>', 1), m1 = ie('<p class="note svelte-1m9rd6u" role="status"> </p>'), g1 = ie('<div data-panel-body="city"><section class="group"><h3 class="group-title">This city</h3> <div class="indent stack svelte-1m9rd6u"><label class="name-row svelte-1m9rd6u"><span>Name:</span> <input type="text" class="svelte-1m9rd6u"/></label> <div class="buttons svelte-1m9rd6u"><button type="button" class="primary svelte-1m9rd6u" title="Save the game in this browser, as a new saved game">Save in browser</button> <button type="button" title="The city as a standard .cty file, which any SimCity plays" class="svelte-1m9rd6u">Download City</button> <button type="button" title="The whole game as a zip: the city, the panels, the view and the rest, as you have it now" class="svelte-1m9rd6u">Download Game</button> <button type="button" class="svelte-1m9rd6u">Open file\u2026</button></div> <input type="file" accept=".cty,.mop,.zip,application/zip,application/octet-stream" hidden=""/></div></section> <section class="group"><h3 class="group-title">Saved in this browser</h3> <!></section> <section class="group"><h3 class="group-title">Start over</h3> <div class="indent stack svelte-1m9rd6u"><select aria-label="Load scenario or city" class="svelte-1m9rd6u"><!></select> <button type="button" class="svelte-1m9rd6u">New random city</button></div></section> <!></div>');
  function v1(t, e) {
    St(e, true);
    let n = X(Rt([])), r = X(""), i = X(null), o = X(null), c = X("");
    const u = () => K.attachedSimulator, f = he(() => {
      var _a2;
      return (((_a2 = u()) == null ? void 0 : _a2.cityFileNames) ?? []).map((Y) => {
        const ue = Y.split("/").pop().replace(/\.cty$/, ""), V = ue.startsWith("scenario_"), Ye = ue.replace(/^scenario_/, "").replace(/_/g, " ").replace(/\b\w/g, (Ne) => Ne.toUpperCase());
        return {
          path: Y,
          name: Ye,
          scenario: V
        };
      }).sort((Y, ue) => Number(ue.scenario) - Number(Y.scenario) || Y.name.localeCompare(ue.name));
    }), h = he(() => a(f).filter((Y) => Y.scenario)), v = he(() => a(f).filter((Y) => !Y.scenario));
    async function g() {
      try {
        R(n, await Mw(), true);
      } catch {
        R(i, "This browser will not keep cities.");
      }
    }
    zr(() => {
      g(), R(r, K.cityName || "", true);
    });
    function m(Y, ue) {
      const V = u();
      V && (ue && V.micropolis && V.micropolis.setCityName(ue), V.syncMapViews(), V.render(), K.syncFromEngine(), K.poke.bumpMap(), R(r, K.cityName || a(r), true), R(i, `Loaded ${Y}.`));
    }
    let k = null;
    const x = () => a(r).trim() || K.cityName || "My City";
    function b() {
      const Y = x(), ue = Ul(Y, k == null ? void 0 : k.id, k);
      return k = ue, ue;
    }
    function A(Y, ue) {
      const V = new Set(a(n).filter((Be) => Be.id !== ue).map((Be) => Be.name.toLowerCase()));
      if (!V.has(Y.toLowerCase())) return Y;
      const Ye = Y.replace(/\s+\d+$/, "");
      let Ne = 2;
      for (; V.has(`${Ye} ${Ne}`.toLowerCase()); ) Ne++;
      return `${Ye} ${Ne}`;
    }
    async function L(Y) {
      const ue = u();
      if (!(ue == null ? void 0 : ue.micropolis) || !ue.micropolisengine) return;
      const V = ue.micropolis, Ye = Y ? Y.name : A(x()), Ne = {
        ...b(),
        name: Ye
      }, Be = await Cw({
        ...Y ? {
          id: Y.id
        } : {},
        name: Ye,
        year: K.cityYear,
        month: K.cityMonth,
        population: Number(V.cityPop),
        funds: Number(V.totalFunds),
        bytes: Wa(Ne, lo(ue.micropolisengine, V))
      });
      R(i, Y ? `Saved over ${Ye}.` : `Saved ${Ye} in this browser.`, true), await g(), await O(Be.id);
    }
    const _ = () => L();
    let N = X(null), T = X(null);
    const I = he(() => a(n).find((Y) => Y.id === a(N)) ?? null);
    async function O(Y) {
      R(N, Y, true), R(T, null);
      const ue = await Oa(Y);
      !ue || a(N) !== Y || R(T, ue.game ? Ii(ue.game) : (await za(ue.bytes)).game, true);
    }
    async function B() {
      var _a2;
      if (!a(N)) return;
      const Y = (_a2 = a(I)) == null ? void 0 : _a2.name;
      await Rw(a(N)), R(N, null), R(T, null), await g(), R(i, `Deleted ${Y}.`);
    }
    async function z(Y) {
      const ue = u(), V = await Oa(Y);
      if (!(ue == null ? void 0 : ue.micropolis) || !ue.micropolisengine || !V) return;
      const Ye = await za(V.bytes), Ne = Ye.game ?? (V.game ? Ii(V.game) : null);
      if (!Ye.city || !Ml(ue.micropolisengine, ue.micropolis, Ye.city)) {
        R(i, `Could not load ${V.name}.`);
        return;
      }
      m(V.name, V.name), ce(Ne);
    }
    function ce(Y) {
      k = Y, Y && Qf(Y);
    }
    async function ae(Y) {
      const ue = await Oa(Y);
      ue && (jf(ue.bytes) ? Xs(ue.bytes, Ha(ue.name)) : Xs(Wa(ue.game ? Ii(ue.game) : Ul(ue.name), ue.bytes), Ha(ue.name)));
    }
    function ye() {
      const Y = u();
      !(Y == null ? void 0 : Y.micropolis) || !Y.micropolisengine || Xs(lo(Y.micropolisengine, Y.micropolis).slice(0, Jf), Iw(x()));
    }
    function G() {
      const Y = u();
      !(Y == null ? void 0 : Y.micropolis) || !Y.micropolisengine || Xs(Wa(b(), lo(Y.micropolisengine, Y.micropolis)), Ha(x()));
    }
    async function le(Y) {
      var _a2;
      const ue = u();
      if (!Y || !(ue == null ? void 0 : ue.micropolis) || !ue.micropolisengine) return;
      let V;
      try {
        V = await za(new Uint8Array(await Y.arrayBuffer()));
      } catch {
        R(i, `${Y.name} is not a city or a game.`);
        return;
      }
      const Ye = ((_a2 = V.game) == null ? void 0 : _a2.name) ?? Y.name.replace(/(\.micropolis)?\.(zip|cty|mop)$/i, "").replace(/[_-]+/g, " ");
      if (!V.city || !Ml(ue.micropolisengine, ue.micropolis, V.city)) {
        R(i, `${Y.name} is not a city or a game.`);
        return;
      }
      m(Y.name, Ye), ce(V.game);
    }
    function Te(Y) {
      const ue = u();
      if (!(ue == null ? void 0 : ue.micropolis) || !Y) return;
      const V = a(f).find((Ne) => Ne.path === Y), Ye = V ? V.scenario ? `the ${V.name} scenario` : V.name : Y;
      k = null, ue.micropolis.loadCity(Y) ? m(Ye, V == null ? void 0 : V.name) : R(i, `Could not load ${Y}.`), R(c, "");
    }
    async function pe() {
      k = null, await Ht.dispatch("city.generate-random", {
        source: "panel"
      }), m("a new random city");
    }
    var Ce = g1(), se = M(Ce), be = P(M(se), 2), Se = M(be), Me = P(M(Se), 2);
    qt(Me), S(Se);
    var ve = P(Se, 2), H = M(ve), Z = P(H, 2), we = P(Z, 2), _e = P(we, 2);
    S(ve);
    var Q = P(ve, 2);
    un(Q, (Y) => R(o, Y), () => a(o)), S(be), S(se);
    var ke = P(se, 2), Ve = P(M(ke), 2);
    {
      var Ke = (Y) => {
        var ue = u1(), V = vt(ue);
        ct(V, 21, () => a(n), (Be) => Be.id, (Be, rt) => {
          var Ze = t1(), j = M(Ze);
          let xe;
          var We = M(j), je = M(We, true);
          S(We);
          var ot = P(We, 2), bt = M(ot);
          S(ot), S(j), S(Ze), ge((Pe, $e, ze) => {
            xe = tt(j, 1, "open svelte-1m9rd6u", null, xe, {
              selected: a(N) === a(rt).id
            }), fe(j, "aria-selected", a(N) === a(rt).id), re(je, a(rt).name), re(bt, `${Pe ?? ""} \xB7 pop. ${$e ?? ""} \xB7 ${ze ?? ""}`);
          }, [
            () => ic(a(rt).month, a(rt).year),
            () => fs(a(rt).population),
            () => Fr(a(rt).funds)
          ]), ee("click", j, () => O(a(rt).id)), ee("dblclick", j, () => z(a(rt).id)), q(Be, Ze);
        }), S(V);
        var Ye = P(V, 2);
        {
          var Ne = (Be) => {
            var rt = c1(), Ze = M(rt), j = P(M(Ze), 2), xe = M(j, true);
            S(j);
            var We = P(j, 2);
            {
              var je = (It) => {
                const wt = he(() => a(T));
                var Jt = l1(), Lt = vt(Jt);
                {
                  var jt = (it) => {
                    var Oe = n1(), Gt = P(vt(Oe)), bn = M(Gt, true);
                    S(Gt), ge((ln) => re(bn, ln), [
                      () => fs(a(wt).city.score)
                    ]), q(it, Oe);
                  };
                  Ie(Lt, (it) => {
                    a(wt).city.score !== void 0 && it(jt);
                  });
                }
                var at = P(Lt, 2);
                {
                  var tn = (it) => {
                    var Oe = r1(), Gt = P(vt(Oe)), bn = M(Gt, true);
                    S(Gt), ge((ln) => re(bn, ln), [
                      () => {
                        var _a2;
                        return ((_a2 = Eo.find((ln) => ln.value === a(wt).city.level)) == null ? void 0 : _a2.label) ?? a(wt).city.level;
                      }
                    ]), q(it, Oe);
                  };
                  Ie(at, (it) => {
                    a(wt).city.level !== void 0 && it(tn);
                  });
                }
                var an = P(at, 2);
                {
                  var hn = (it) => {
                    var Oe = i1(), Gt = P(vt(Oe)), bn = M(Gt);
                    S(Gt), ge((ln) => re(bn, `${ln ?? ""}${a(wt).ui.paused ? ", paused" : ""}`), [
                      () => $i(a(wt).ui.speed).label
                    ]), q(it, Oe);
                  };
                  Ie(an, (it) => {
                    var _a2;
                    ((_a2 = a(wt).ui) == null ? void 0 : _a2.speed) && it(hn);
                  });
                }
                var gn = P(an, 2);
                {
                  var en = (it) => {
                    var Oe = s1(), Gt = P(vt(Oe)), bn = M(Gt, true);
                    S(Gt), ge(() => {
                      var _a2;
                      return re(bn, ((_a2 = ar[a(wt).ui.tile_set]) == null ? void 0 : _a2.label) ?? a(wt).ui.tile_set);
                    }), q(it, Oe);
                  };
                  Ie(gn, (it) => {
                    var _a2;
                    ((_a2 = a(wt).ui) == null ? void 0 : _a2.tile_set) !== void 0 && it(en);
                  });
                }
                var vn = P(gn, 2);
                {
                  var yn = (it) => {
                    var Oe = o1(), Gt = P(vt(Oe)), bn = M(Gt, true);
                    S(Gt), ge((ln) => re(bn, ln), [
                      () => {
                        var _a2;
                        return ((_a2 = Jo(a(wt).ui.overlay)) == null ? void 0 : _a2.label) ?? a(wt).ui.overlay;
                      }
                    ]), q(it, Oe);
                  };
                  Ie(vn, (it) => {
                    var _a2;
                    ((_a2 = a(wt).ui) == null ? void 0 : _a2.overlay) && it(yn);
                  });
                }
                var dr = P(vn, 2);
                {
                  var Sn = (it) => {
                    var Oe = a1(), Gt = P(vt(Oe)), bn = M(Gt, true);
                    S(Gt), ge((ln) => re(bn, ln), [
                      () => fs(a(wt).messages.length)
                    ]), q(it, Oe);
                  };
                  Ie(dr, (it) => {
                    var _a2;
                    ((_a2 = a(wt).messages) == null ? void 0 : _a2.length) && it(Sn);
                  });
                }
                q(It, Jt);
              };
              Ie(We, (It) => {
                a(T) && It(je);
              });
            }
            S(Ze);
            var ot = P(Ze, 2), bt = M(ot), Pe = P(bt, 2), $e = P(Pe, 2), ze = P($e, 2);
            S(ot), S(rt), ge((It) => {
              re(xe, It), fe(Pe, "title", `Save the game as it is now over ${a(I).name ?? ""}`);
            }, [
              () => new Date(a(I).savedAt).toLocaleString()
            ]), ee("click", bt, () => z(a(I).id)), ee("click", Pe, () => L(a(I))), ee("click", $e, () => ae(a(I).id)), ee("click", ze, B), q(Be, rt);
          };
          Ie(Ye, (Be) => {
            a(I) && Be(Ne);
          });
        }
        q(Y, ue);
      }, J = (Y) => {
        var ue = d1();
        q(Y, ue);
      };
      Ie(Ve, (Y) => {
        a(n).length ? Y(Ke) : Y(J, -1);
      });
    }
    S(ke);
    var U = P(ke, 2), te = P(M(U), 2), ne = M(te);
    tm(ne, () => {
      var Y = M(ne), ue = p1(), V = vt(ue);
      V.value = V.__value = "";
      var Ye = P(V);
      ct(Ye, 21, () => a(h), (Be) => Be.path, (Be, rt) => {
        var Ze = f1(), j = M(Ze, true);
        S(Ze);
        var xe = {};
        ge(() => {
          re(j, a(rt).name), xe !== (xe = a(rt).path) && (Ze.value = (Ze.__value = a(rt).path) ?? "");
        }), q(Be, Ze);
      }), S(Ye);
      var Ne = P(Ye, 2);
      ct(Ne, 21, () => a(v), (Be) => Be.path, (Be, rt) => {
        var Ze = h1(), j = M(Ze, true);
        S(Ze);
        var xe = {};
        ge(() => {
          re(j, a(rt).name), xe !== (xe = a(rt).path) && (Ze.value = (Ze.__value = a(rt).path) ?? "");
        }), q(Be, Ze);
      }), S(Ne), q(Y, ue);
    });
    var Le = P(ne, 2);
    S(te), S(U);
    var Re = P(U, 2);
    {
      var ut = (Y) => {
        var ue = m1(), V = M(ue, true);
        S(ue), ge(() => re(V, a(i))), q(Y, ue);
      };
      Ie(Re, (Y) => {
        a(i) && Y(ut);
      });
    }
    S(Ce), ge(() => fe(Me, "placeholder", K.cityName || "My City")), nm(Me, () => a(r), (Y) => R(r, Y)), ee("click", H, _), ee("click", Z, ye), ee("click", we, G), ee("click", _e, () => {
      var _a2;
      return (_a2 = a(o)) == null ? void 0 : _a2.click();
    }), ee("change", Q, (Y) => {
      var _a2;
      return le((_a2 = Y.currentTarget.files) == null ? void 0 : _a2[0]);
    }), ee("change", ne, () => Te(a(c))), Zp(ne, () => a(c), (Y) => R(c, Y)), ee("click", Le, pe), q(t, Ce), _t();
  }
  on([
    "click",
    "change",
    "dblclick"
  ]);
  const Li = {
    helicopter: 2,
    monster: 5,
    tornado: 6
  }, y1 = {
    21: Li.monster,
    22: Li.tornado,
    41: Li.helicopter
  }, b1 = (t) => y1[t.index] ?? null, Zf = (t) => t.important || um.has(t.index), w1 = (t) => id.has(t.index), Zi = () => K.messageLog.filter(Zf), Ir = Rt({
    at: null
  }), jn = {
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
  var k1 = ie('<button type="button" class="svelte-1dqtq2z"> </button>'), S1 = ie('<div data-panel-body="disasters"><section class="group"><h3 class="group-title">Do not click!</h3> <div class="indent buttons svelte-1dqtq2z"></div></section> <label class="check svelte-1dqtq2z"><input type="checkbox"/> Disasters also happen on their own</label></div>');
  function _1(t, e) {
    St(e, true);
    const n = he(() => {
      var _a2;
      K.optionsRevision;
      const g = (_a2 = K.attachedSimulator) == null ? void 0 : _a2.micropolis;
      return g ? Rd.disasters.get(g) : false;
    }), r = {
      monster: 21,
      tornado: 22
    };
    async function i(g) {
      var _a2;
      const m = await Ht.dispatch(`disaster.${g}`, {
        source: "panel"
      });
      if (m.handled !== false) {
        const k = K.messageX, x = K.messageY;
        k >= 0 && x >= 0 && K.panMapTo(k, x, true), Di("notice");
        return;
      }
      if ((_a2 = m.data) == null ? void 0 : _a2.busy) {
        Cg(), r[g] !== void 0 && jn.show(r[g]) && Di("notice"), Ct.setLastToolFeedback(m.message ?? null);
        return;
      }
      m.message && (Ed(), Ct.setLastToolFeedback(m.message));
    }
    async function o(g) {
      await Ht.dispatch("options.set", {
        source: "panel",
        args: {
          option: "disasters",
          on: g
        }
      }), K.bumpOptions();
    }
    var c = S1(), u = M(c), f = P(M(u), 2);
    ct(f, 21, () => vl, (g) => g.id, (g, m) => {
      var k = k1(), x = M(k, true);
      S(k), ge(() => re(x, a(m).label)), ee("click", k, () => i(a(m).id)), q(g, k);
    }), S(f), S(u);
    var h = P(u, 2), v = M(h);
    qt(v), sn(), S(h), S(c), ge(() => Un(v, a(n))), ee("change", v, (g) => o(g.currentTarget.checked)), q(t, c), _t();
  }
  on([
    "click",
    "change"
  ]);
  const x1 = [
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
  function T1() {
    try {
      for (const t of x1) localStorage.removeItem(t);
    } catch {
    }
    location.reload();
  }
  function E1(t) {
    for (const e of bs) e.set(t, e.normal);
  }
  var A1 = ie('<label class="check svelte-1kbrrw1"><input type="checkbox"/> <span> </span></label>'), P1 = ie("<option> </option>"), M1 = ie('<label class="check svelte-1kbrrw1"><input type="radio" name="game-level"/> </label>'), C1 = ie('<div data-panel-body="options"><section class="group"><h3 class="group-title">Options</h3> <div class="indent list svelte-1kbrrw1"></div></section> <section class="group"><h3 class="group-title">Tile set</h3> <div class="indent"><select aria-label="Tile set" class="svelte-1kbrrw1"></select></div></section> <section class="group"><h3 class="group-title">Game level</h3> <div class="indent levels svelte-1kbrrw1" role="radiogroup" aria-label="Game level"></div></section> <section class="group"><h3 class="group-title">Start fresh</h3> <div class="indent resets svelte-1kbrrw1"><button type="button" title="The options above to their starting values, and the tile set to Classic; the level stays">Reset Options</button> <button type="button" title="Panels, tool palette, overlay, sound and voice as a new player finds them; saved games are kept. Adding ?reset to the address does the same.">Reset Interface</button></div></section></div>');
  function R1(t, e) {
    St(e, true);
    function n() {
      const T = K.attachedSimulator;
      (T == null ? void 0 : T.micropolis) && (E1(T.micropolis), T.setTileSet(0), ql(0), K.bumpOptions());
    }
    function r() {
      confirm("Reset the interface? The panels, the tool palette, the overlay, sound and the voice go back to how a new player finds them. Your saved games are kept.") && T1();
    }
    const i = he(() => {
      var _a2;
      K.optionsRevision, K.gameLevel;
      const T = (_a2 = K.attachedSimulator) == null ? void 0 : _a2.micropolis;
      return {
        on: Object.fromEntries(bs.map((I) => [
          I.id,
          T ? I.get(T) : false
        ])),
        level: K.gameLevel
      };
    });
    async function o(T, I) {
      await Ht.dispatch("options.set", {
        source: "panel",
        args: {
          option: T,
          on: I
        }
      }), K.bumpOptions();
    }
    async function c(T) {
      await Ht.dispatch("options.level", {
        source: "panel",
        args: {
          level: T.toLowerCase()
        }
      }), K.syncFromEngine();
    }
    var u = C1(), f = M(u), h = P(M(f), 2);
    ct(h, 21, () => bs, (T) => T.id, (T, I) => {
      var O = A1(), B = M(O);
      qt(B);
      var z = P(B, 2), ce = M(z, true);
      S(z), S(O), ge(() => {
        fe(O, "title", a(I).about), Un(B, a(i).on[a(I).id]), re(ce, a(I).label);
      }), ee("change", B, (ae) => o(a(I).id, ae.currentTarget.checked)), q(T, O);
    }), S(h), S(f);
    var v = P(f, 2), g = P(M(v), 2), m = M(g);
    ct(m, 21, () => ar, (T) => T.id, (T, I) => {
      var O = P1(), B = M(O, true);
      S(O);
      var z = {};
      ge(() => {
        re(B, a(I).label), z !== (z = a(I).id) && (O.value = (O.__value = a(I).id) ?? "");
      }), q(T, O);
    }), S(m);
    var k;
    Do(m), S(g), S(v);
    var x = P(v, 2), b = P(M(x), 2);
    ct(b, 21, () => Eo, (T) => T.value, (T, I) => {
      var O = M1(), B = M(O);
      qt(B);
      var z = P(B);
      S(O), ge(() => {
        Un(B, a(i).level === a(I).value), re(z, ` ${a(I).label ?? ""}`);
      }), ee("change", B, () => c(a(I).label)), q(T, O);
    }), S(b), S(x);
    var A = P(x, 2), L = P(M(A), 2), _ = M(L), N = P(_, 2);
    S(L), S(A), S(u), ge(() => {
      var _a2, _b2, _c;
      k !== (k = (_a2 = ar[K.tileSet]) == null ? void 0 : _a2.id) && (m.value = (m.__value = (_b2 = ar[K.tileSet]) == null ? void 0 : _b2.id) ?? "", _s(m, (_c = ar[K.tileSet]) == null ? void 0 : _c.id));
    }), ee("change", m, (T) => void Ht.dispatch("tile-set.set", {
      source: "panel",
      args: {
        set: T.currentTarget.value
      }
    })), ee("click", _, n), ee("click", N, r), q(t, u), _t();
  }
  on([
    "change",
    "click"
  ]);
  var I1 = ie("<span> </span>"), L1 = ie('<div data-panel-body="speed"><section class="group"><h3 class="group-title">Speed</h3> <label class="indent speed svelte-pp38xc"><span class="name"> </span> <span class="rate svelte-pp38xc" title="Simulation steps a second"> </span> <kbd title="Its key" class="svelte-pp38xc"> </kbd> <input type="range" min="0" step="1" class="svelte-pp38xc"/> <span class="notches svelte-pp38xc" aria-hidden="true"></span></label></section> <label class="pause svelte-pp38xc"><input type="checkbox"/> Pause <kbd class="svelte-pp38xc">0</kbd></label></div>');
  function O1(t, e) {
    St(e, true);
    const n = he(() => $i(K.speedId)), r = he(() => lr.indexOf(a(n))), i = (N) => {
      const T = lr[N];
      T && T.id !== K.speedId && Ht.dispatch(`sim.speed.${T.id}`, {
        source: "panel"
      });
    }, o = () => void Ht.dispatch("sim.toggle-pause", {
      source: "panel"
    });
    var c = L1(), u = M(c), f = P(M(u), 2), h = M(f), v = M(h, true);
    S(h);
    var g = P(h, 2), m = M(g);
    S(g);
    var k = P(g, 2), x = M(k, true);
    S(k);
    var b = P(k, 2);
    qt(b);
    var A = P(b, 2);
    ct(A, 23, () => lr, (N) => N.id, (N, T, I) => {
      var O = I1();
      let B;
      var z = M(O, true);
      S(O), ge(() => {
        fe(O, "title", a(T).label), B = tt(O, 1, "svelte-pp38xc", null, B, {
          on: a(I) === a(r)
        }), re(z, a(T).key);
      }), q(N, O);
    }), S(A), S(f), S(u);
    var L = P(u, 2), _ = M(L);
    qt(_), sn(2), S(L), S(c), ge((N) => {
      re(v, a(n).label), re(m, `${N ?? ""} steps/s`), re(x, a(n).key), fe(b, "max", lr.length - 1), Hn(b, a(r)), fe(b, "aria-valuetext", a(n).label), Un(_, K.simPaused);
    }, [
      () => Math.round(nd(a(n)))
    ]), ee("input", b, (N) => i(Number(N.currentTarget.value))), ee("change", _, o), q(t, c), _t();
  }
  on([
    "input",
    "change"
  ]);
  const F1 = [
    "Crime",
    "Pollution",
    "Housing costs",
    "Taxes",
    "Traffic",
    "Unemployment",
    "Fires"
  ], D1 = [
    "Village",
    "Town",
    "City",
    "Capital",
    "Metropolis",
    "Megalopolis"
  ], N1 = [
    "Easy",
    "Medium",
    "Hard"
  ], Wu = (t) => (t == null ? void 0 : t.value) ?? Number(t);
  function U1() {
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
      const o = t.getProblemNumber(i);
      if (o < 0) break;
      e.push({
        name: F1[o] ?? `Problem ${o}`,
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
      cityClass: D1[Wu(t.cityClass)] ?? "",
      gameLevel: N1[Wu(t.gameLevel)] ?? "",
      score: t.cityScore,
      scoreChange: t.cityScoreDelta
    };
  }
  var B1 = ie("<dt> </dt> <dd> </dd>", 1), $1 = ie('<dl class="rows"></dl>'), W1 = ie('<p class="none">No complaints yet.</p>'), z1 = ie('<div data-panel-body="evaluation"><section class="group"><h3 class="group-title">Public opinion</h3> <p class="question indent">Is the mayor doing a good job?</p> <dl class="rows"><dt>Yes</dt> <dd> </dd> <dt>No</dt> <dd> </dd></dl></section> <section class="group"><h3 class="group-title">Worst problems</h3> <!></section> <section class="group"><h3 class="group-title">Statistics</h3> <dl class="rows"><dt>Population</dt> <dd> </dd> <dt>Net migration</dt> <dd> </dd> <dt>Assessed value</dt> <dd> </dd> <dt>Category</dt> <dd> </dd> <dt>Game level</dt> <dd> </dd></dl></section> <section class="group"><h3 class="group-title">Score</h3> <dl class="rows"><dt>Overall</dt> <dd> </dd> <dt>Annual change</dt> <dd> </dd></dl></section></div>');
  function H1(t, e) {
    St(e, true);
    const n = he(U1);
    var r = z1(), i = M(r), o = P(M(i), 4), c = P(M(o), 2), u = M(c);
    S(c);
    var f = P(c, 4), h = M(f);
    S(f), S(o), S(i);
    var v = P(i, 2), g = P(M(v), 2);
    {
      var m = (be) => {
        var Se = $1();
        ct(Se, 21, () => a(n).problems, (Me) => Me.name, (Me, ve) => {
          var H = B1(), Z = vt(H), we = M(Z, true);
          S(Z);
          var _e = P(Z, 2), Q = M(_e);
          S(_e), ge(() => {
            re(we, a(ve).name), re(Q, `${a(ve).percent ?? ""}%`);
          }), q(Me, H);
        }), S(Se), q(be, Se);
      }, k = (be) => {
        var Se = W1();
        q(be, Se);
      };
      Ie(g, (be) => {
        a(n).problems.length ? be(m) : be(k, -1);
      });
    }
    S(v);
    var x = P(v, 2), b = P(M(x), 2), A = P(M(b), 2), L = M(A, true);
    S(A);
    var _ = P(A, 4);
    let N;
    var T = M(_, true);
    S(_);
    var I = P(_, 4), O = M(I, true);
    S(I);
    var B = P(I, 4), z = M(B, true);
    S(B);
    var ce = P(B, 4), ae = M(ce, true);
    S(ce), S(b), S(x);
    var ye = P(x, 2), G = P(M(ye), 2), le = P(M(G), 2), Te = M(le, true);
    S(le);
    var pe = P(le, 4);
    let Ce;
    var se = M(pe, true);
    S(pe), S(G), S(ye), S(r), ge((be, Se, Me, ve, H) => {
      re(u, `${a(n).yes ?? ""}%`), re(h, `${a(n).no ?? ""}%`), re(L, be), N = tt(_, 1, "", null, N, {
        positive: a(n).migration > 0,
        negative: a(n).migration < 0
      }), re(T, Se), re(O, Me), re(z, a(n).cityClass), re(ae, a(n).gameLevel), re(Te, ve), Ce = tt(pe, 1, "", null, Ce, {
        positive: a(n).scoreChange > 0,
        negative: a(n).scoreChange < 0
      }), re(se, H);
    }, [
      () => fs(a(n).population),
      () => Pu(a(n).migration),
      () => Fr(a(n).assessedValue),
      () => fs(a(n).score),
      () => Pu(a(n).scoreChange)
    ]), q(t, r), _t();
  }
  const ms = [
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
  ], q1 = {
    ten: "10 years",
    "hundred-twenty": "120 years"
  }, V1 = {
    ten: 0,
    "hundred-twenty": 1
  }, zu = [
    "res",
    "com",
    "ind"
  ];
  function Y1(t) {
    var _a2;
    K.historyRevision, K.cityTime;
    const e = ((_a2 = K.attachedSimulator) == null ? void 0 : _a2.micropolis) ?? null;
    if (!e) return [];
    const n = /* @__PURE__ */ new Map();
    for (const o of ms) {
      const c = e.getHistorySeries(o.type, V1[t]);
      n.set(o.id, c.slice().reverse());
    }
    const r = Math.max(...zu.flatMap((o) => n.get(o))), i = r > 128 ? 128 / r : 1;
    return ms.map((o) => {
      const c = zu.includes(o.id) ? i : 1;
      return {
        info: o,
        values: n.get(o.id).map((u) => Math.max(0, Math.min(255, u * c)) / 256)
      };
    });
  }
  var j1 = cr('<line x1="0" stroke="#a0a0a0" stroke-width="0.5" vector-effect="non-scaling-stroke"></line>'), G1 = cr('<polyline fill="none" stroke-width="2" vector-effect="non-scaling-stroke"></polyline>'), X1 = ie('<label class="svelte-13wj123"><input type="radio" name="graph-scale"/> </label>'), K1 = ie('<span class="shown-count svelte-13wj123"> </span>'), J1 = ie('<label class="key svelte-13wj123"><input type="checkbox"/> <span class="swatch svelte-13wj123"></span> </label>'), Q1 = ie('<div class="legend svelte-13wj123"></div>'), Z1 = ie('<div class="graph svelte-13wj123" data-panel-body="graph"><svg preserveAspectRatio="none" role="img" aria-label="City history graph" class="svelte-13wj123"><rect fill="#bfbfbf"></rect><!><!></svg> <div role="separator" aria-orientation="horizontal" aria-label="Make the graph taller or shorter" title="Drag to make the graph taller or shorter; double-click for its own height"></div> <div class="scales svelte-13wj123" role="radiogroup" aria-label="Time span"></div> <button type="button" class="fold svelte-13wj123"><span aria-hidden="true">\u25B8</span> Histories <!></button> <!></div>');
  function ek(t, e) {
    var _a2;
    St(e, true);
    let n = X(false);
    const r = "micropolis-graph-histories-folded";
    let i = X(((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(r)) === "1");
    function o() {
      R(i, !a(i));
      try {
        a(i) ? localStorage.setItem(r, "1") : localStorage.removeItem(r);
      } catch {
      }
    }
    function c(G) {
      if (G.button !== 0) return;
      const le = G.currentTarget, Te = le.closest(".body");
      if (!Te) return;
      G.preventDefault(), le.setPointerCapture(G.pointerId), R(n, true);
      const pe = G.clientY, Ce = Te.getBoundingClientRect().height, se = (Se) => Zr("graph", Ce + (Se.clientY - pe)), be = () => {
        R(n, false), le.removeEventListener("pointermove", se), le.removeEventListener("pointerup", be), le.removeEventListener("pointercancel", be);
      };
      le.addEventListener("pointermove", se), le.addEventListener("pointerup", be), le.addEventListener("pointercancel", be);
    }
    let u = X("ten"), f = Rt({
      res: true,
      com: true,
      ind: true,
      money: true,
      crime: true,
      pollution: true
    });
    const h = he(() => Y1(a(u))), v = 240, g = 128;
    function m(G) {
      const le = G.length > 1 ? v / (G.length - 1) : v;
      return G.map((Te, pe) => `${(pe * le).toFixed(1)},${(g - Te * g).toFixed(1)}`).join(" ");
    }
    var k = Z1(), x = M(k);
    fe(x, "viewBox", "0 0 240 128");
    var b = M(x);
    fe(b, "width", v), fe(b, "height", g);
    var A = P(b);
    ct(A, 16, () => [
      0.25,
      0.5,
      0.75
    ], (G) => G, (G, le) => {
      var Te = j1();
      fe(Te, "x2", v), ge(() => {
        fe(Te, "y1", g * le), fe(Te, "y2", g * le);
      }), q(G, Te);
    });
    var L = P(A);
    ct(L, 17, () => a(h), (G) => G.info.id, (G, le) => {
      var Te = $n(), pe = vt(Te);
      {
        var Ce = (se) => {
          var be = G1();
          ge((Se) => {
            fe(be, "points", Se), fe(be, "stroke", a(le).info.colour);
          }, [
            () => m(a(le).values)
          ]), q(se, be);
        };
        Ie(pe, (se) => {
          f[a(le).info.id] && se(Ce);
        });
      }
      q(G, Te);
    }), S(x);
    var _ = P(x, 2);
    let N;
    var T = P(_, 2);
    ct(T, 21, () => Object.entries(q1), ([G, le]) => G, (G, le) => {
      var Te = he(() => Wp(a(le), 2));
      let pe = () => a(Te)[0], Ce = () => a(Te)[1];
      var se = X1(), be = M(se);
      qt(be);
      var Se = P(be);
      S(se), ge(() => {
        Hn(be, pe()), Un(be, a(u) === pe()), re(Se, ` ${Ce() ?? ""}`);
      }), ee("change", be, () => R(u, pe(), true)), q(G, se);
    }), S(T);
    var I = P(T, 2), O = M(I);
    let B;
    var z = P(O, 2);
    {
      var ce = (G) => {
        var le = K1(), Te = M(le);
        S(le), ge((pe) => re(Te, `${pe ?? ""} of ${ms.length ?? ""} shown`), [
          () => ms.filter((pe) => f[pe.id]).length
        ]), q(G, le);
      };
      Ie(z, (G) => {
        a(i) && G(ce);
      });
    }
    S(I);
    var ae = P(I, 2);
    {
      var ye = (G) => {
        var le = Q1();
        ct(le, 21, () => ms, (Te) => Te.id, (Te, pe) => {
          var Ce = J1(), se = M(Ce);
          qt(se);
          var be = P(se, 2);
          let Se;
          var Me = P(be);
          S(Ce), ge(() => {
            Un(se, f[a(pe).id]), Se = Et(be, "", Se, {
              background: a(pe).colour
            }), re(Me, ` ${a(pe).label ?? ""}`);
          }), ee("change", se, (ve) => f[a(pe).id] = ve.currentTarget.checked), q(Te, Ce);
        }), S(le), q(G, le);
      };
      Ie(ae, (G) => {
        a(i) || G(ye);
      });
    }
    S(k), ge(() => {
      N = tt(_, 1, "split svelte-13wj123", null, N, {
        active: a(n)
      }), fe(I, "aria-expanded", !a(i)), fe(I, "title", a(i) ? "Show the histories to choose from" : "Fold the histories away"), B = tt(O, 1, "chevron svelte-13wj123", null, B, {
        open: !a(i)
      });
    }), ee("pointerdown", _, c), ee("dblclick", _, () => Zr("graph", null)), ee("click", I, o), q(t, k), _t();
  }
  on([
    "pointerdown",
    "dblclick",
    "change",
    "click"
  ]);
  var tk = ie('<button type="button" class="text place svelte-61lacj" title="Go there"> </button>'), nk = ie('<span class="text svelte-61lacj"> </span>'), rk = ie('<li><span class="when svelte-61lacj"> </span> <!></li>'), ik = ie('<ol class="svelte-61lacj"></ol>'), sk = ie('<p class="none svelte-61lacj">No messages yet.</p>'), ok = ie('<div class="messages svelte-61lacj" data-panel-body="messages"><!></div>');
  function ak(t, e) {
    St(e, true);
    const n = he(() => [
      ...K.messageLog
    ].reverse());
    var r = ok(), i = M(r);
    {
      var o = (u) => {
        var f = ik();
        ct(f, 23, () => a(n), (h, v) => a(n).length - v, (h, v) => {
          var g = rk();
          let m;
          var k = M(g), x = M(k, true);
          S(k);
          var b = P(k, 2);
          {
            var A = (_) => {
              var N = tk(), T = M(N, true);
              S(N), ge((I) => re(T, I), [
                () => Oi(a(v).index)
              ]), ee("click", N, () => K.panMapTo(a(v).x, a(v).y, true)), q(_, N);
            }, L = (_) => {
              var N = nk(), T = M(N, true);
              S(N), ge((I) => re(T, I), [
                () => Oi(a(v).index)
              ]), q(_, N);
            };
            Ie(b, (_) => {
              a(v).x >= 0 && a(v).y >= 0 ? _(A) : _(L, -1);
            });
          }
          S(g), ge((_) => {
            m = tt(g, 1, "svelte-61lacj", null, m, {
              important: a(v).important
            }), re(x, _);
          }, [
            () => ic(a(v).month, a(v).year)
          ]), q(h, g);
        }), S(f), q(u, f);
      }, c = (u) => {
        var f = sk();
        q(u, f);
      };
      Ie(i, (u) => {
        a(n).length ? u(o) : u(c, -1);
      });
    }
    S(r), q(t, r), _t();
  }
  on([
    "click"
  ]);
  const lk = "" + new URL("../assets/tilessm.CqZprp4v.png", import.meta.url).href;
  var ck = ie("<option> </option>"), uk = ie('<span class="swatch svelte-6tafd5" title="Falling"></span>'), dk = ie('<span class="swatch svelte-6tafd5" title="More of it, more of these pixels"></span> <!>', 1), fk = ie('<div data-panel-body="map" class="map-panel svelte-6tafd5"><label class="choose svelte-6tafd5"><span>Overlay:</span> <button type="button" class="pie-button svelte-6tafd5" title="Choose an overlay from a pie menu" aria-label="Choose an overlay from a pie menu">\u{1F967}</button> <select class="svelte-6tafd5"><option>None</option><!></select> <!></label> <div class="map svelte-6tafd5" role="img" aria-label="The whole city; press or drag to move the map there"><canvas></canvas> <canvas class="over svelte-6tafd5"></canvas></div></div> <!>', 1);
  function hk(t, e) {
    St(e, true);
    const n = ai({
      count: 10,
      first: 0,
      clockwise: true,
      label: "Overlay",
      note: `Point to see one on the map,
let go to keep it`
    }, [
      ...ho.slice(0, 5).map((j) => ({
        label: j.label,
        about: j.about,
        action: `overlay:${j.id}`
      })),
      {
        label: "None",
        about: "Just the city",
        action: "overlay:"
      },
      ...ho.slice(5).map((j) => ({
        label: j.label,
        about: j.about,
        action: `overlay:${j.id}`
      }))
    ]);
    let r = X(null);
    ft(() => {
      if (a(r)) return Ro();
    });
    let i = X(true), o = "";
    function c(j) {
      _o(j), ss(typeof (j == null ? void 0 : j.action) == "string" ? j.action.replace(/^overlay:/, "") : o);
    }
    function u(j) {
      o = or.id, j.preventDefault(), j.currentTarget.setPointerCapture(j.pointerId), R(i, true), R(r, {
        x: j.clientX,
        y: j.clientY
      }, true);
    }
    function f(j) {
      if (j.key !== "Enter" && j.key !== " ") return;
      j.preventDefault();
      const xe = j.currentTarget.getBoundingClientRect();
      o = or.id, R(i, false), R(r, {
        x: xe.left + xe.width / 2,
        y: xe.top + xe.height / 2
      }, true);
    }
    function h(j, xe) {
      R(r, null), xo(), typeof (xe == null ? void 0 : xe.action) == "string" && ss(xe.action.replace(/^overlay:/, ""));
    }
    function v() {
      R(r, null), ss(o), To();
    }
    const g = 3, m = 1023, k = 250, x = 100;
    let b = X(null), A = X(null), L = X(null), _ = X(120), N = X(100), T = X(Rt({
      left: 0,
      top: 0,
      width: 0,
      height: 0
    }));
    const I = he(() => Jo(or.id));
    let O = null, B = 0, z = null;
    async function ce() {
      const j = new Image();
      j.crossOrigin = "anonymous", j.src = lk, await j.decode();
      const xe = document.createElement("canvas");
      xe.width = j.width, xe.height = j.height;
      const We = xe.getContext("2d");
      We.drawImage(j, 0, 0);
      const je = new Uint32Array(We.getImageData(0, 0, j.width, j.height).data.buffer);
      B = Math.floor(j.height / g), O = new Uint32Array(B * g * g);
      for (let ot = 0; ot < B; ot++) for (let bt = 0; bt < g; bt++) for (let Pe = 0; Pe < g; Pe++) O[ot * 9 + bt * g + Pe] = je[(ot * g + bt) * j.width + Pe];
    }
    function ae() {
      const j = K.memory.mapU16, xe = K.memory.bounds();
      if (!j || !xe || !O || !a(A)) return;
      (xe.w !== a(_) || xe.h !== a(N)) && (R(_, xe.w, true), R(N, xe.h, true));
      const We = a(_) * g, je = a(N) * g;
      (!z || z.width !== We || z.height !== je) && (z = new ImageData(We, je));
      const ot = new Uint32Array(z.data.buffer);
      for (let bt = 0; bt < a(_); bt++) for (let Pe = 0; Pe < a(N); Pe++) {
        let $e = j[bt * a(N) + Pe] & m;
        $e >= B && ($e = 0);
        const ze = $e * 9, It = Pe * g * We + bt * g;
        for (let wt = 0; wt < g; wt++) for (let Jt = 0; Jt < g; Jt++) ot[It + wt * We + Jt] = O[ze + wt * g + Jt];
      }
      (a(A).width !== We || a(A).height !== je) && (a(A).width = We, a(A).height = je, ye()), a(A).getContext("2d").putImageData(z, 0, 0);
    }
    function ye() {
      if (!a(b) || !a(A) || !a(L) || !a(A).width) return;
      const j = a(b).getBoundingClientRect(), xe = Math.min(j.width / a(A).width, j.height / a(A).height), We = a(A).width * xe, je = a(A).height * xe;
      R(T, {
        left: (j.width - We) / 2,
        top: (j.height - je) / 2,
        width: We,
        height: je
      }, true), R(Se, xe < 1);
      const ot = window.devicePixelRatio || 1, bt = Math.max(1, Math.round(We * ot)), Pe = Math.max(1, Math.round(je * ot));
      (a(L).width !== bt || a(L).height !== Pe) && (a(L).width = bt, a(L).height = Pe), be();
    }
    let G = null, le = null, Te = null, pe = 2654435769;
    function Ce() {
      return pe ^= pe << 13, pe ^= pe >>> 17, pe ^= pe << 5, (pe >>> 0) / 4294967296;
    }
    function se() {
      var _a2;
      const j = (_a2 = K.simulator) == null ? void 0 : _a2.micropolis;
      if (!a(I) || !(j == null ? void 0 : j.getDataMap)) {
        G = null;
        return;
      }
      const xe = j.getDataMap(a(I).which);
      (xe == null ? void 0 : xe.data) && (le = {
        data: [],
        blockSize: xe.blockSize,
        width: xe.width,
        height: xe.height
      }, G = J0(a(I), xe));
    }
    function be() {
      if (!a(L) || !a(L).width) return;
      const j = a(L).getContext("2d"), xe = a(L).width, We = a(L).height;
      if (j.clearRect(0, 0, xe, We), a(I) && G && le) {
        (!Te || Te.width !== xe || Te.height !== We) && (Te = new ImageData(xe, We));
        const It = new Uint32Array(Te.data.buffer);
        It.fill(0);
        const wt = $u(a(I).color), Jt = $u(a(I).negative ?? a(I).color), Lt = le.blockSize, jt = le.height, at = a(_) / xe, tn = a(N) / We;
        for (let an = 0; an < We; an++) {
          const hn = Math.floor((an + 0.5) * tn / Lt), gn = an * xe;
          for (let en = 0; en < xe; en++) {
            const vn = Math.floor((en + 0.5) * at / Lt), yn = G[vn * jt + hn];
            yn !== 0 && Ce() < Math.abs(yn) * Q0 && (It[gn + en] = yn > 0 ? wt : Jt);
          }
        }
        j.putImageData(Te, 0, 0);
      }
      const je = K.mapView;
      if (je.w <= 0) return;
      const ot = xe / a(_), bt = We / a(N), Pe = window.devicePixelRatio || 1, $e = (je.x - je.w / 2) * ot, ze = (je.y - je.h / 2) * bt;
      j.lineWidth = 2 * Pe, j.strokeStyle = "rgba(0, 0, 0, 0.7)", j.strokeRect($e + Pe, ze + Pe, je.w * ot, je.h * bt), j.lineWidth = 1.5 * Pe, j.strokeStyle = "#ffffff", j.strokeRect($e, ze, je.w * ot, je.h * bt);
    }
    ft(() => {
      K.mapView, be();
    }), ft(() => {
      K.mapRevision, ae(), se();
    }), ft(() => {
      or.id, se(), be();
    });
    let Se = X(false);
    ft(() => {
      const j = K.quake;
      if (!(!j.strength || !a(b))) return Zl(a(b), j.strength, j.at);
    }), zr(() => {
      const j = new ResizeObserver(ye);
      a(b) && j.observe(a(b));
      let xe = 0, We = 0;
      return ce().then(() => {
        ae(), se(), ye(), xe = window.setInterval(() => {
          ae(), se();
        }, k), We = window.setInterval(() => {
          a(I) && be();
        }, x);
      }), () => {
        clearInterval(xe), clearInterval(We), j.disconnect();
      };
    });
    function Me(j) {
      if (!a(b) || a(T).width <= 0) return null;
      const xe = a(b).getBoundingClientRect(), We = (j.clientX - xe.left - a(T).left) / a(T).width * a(_), je = (j.clientY - xe.top - a(T).top) / a(T).height * a(N);
      return [
        Math.max(0, Math.min(a(_), We)),
        Math.max(0, Math.min(a(N), je))
      ];
    }
    function ve(j) {
      j.preventDefault();
      const xe = Math.exp(-j.deltaY * (j.deltaMode === 1 ? 0.05 : 15e-4)), We = Math.max(0.8, Math.min(1.25, xe));
      Ht.dispatch(We > 1 ? "view.zoom-in" : "view.zoom-out", {
        source: "panel",
        args: {
          factor: We
        }
      });
    }
    let H = false;
    function Z(j) {
      const xe = Me(j);
      xe && K.panMapTo(xe[0], xe[1]);
    }
    function we(j) {
      var _a2;
      j.button === 0 && (H = true, (_a2 = a(b)) == null ? void 0 : _a2.setPointerCapture(j.pointerId), Z(j));
    }
    function _e(j) {
      H && Z(j);
    }
    function Q(j) {
      var _a2;
      H = false, (_a2 = a(b)) == null ? void 0 : _a2.releasePointerCapture(j.pointerId);
    }
    var ke = fk(), Ve = vt(ke), Ke = M(Ve), J = P(M(Ke), 2), U = P(J, 2), te = M(U);
    te.value = te.__value = "";
    var ne = P(te);
    ct(ne, 17, () => ho, (j) => j.id, (j, xe) => {
      var We = ck(), je = M(We, true);
      S(We);
      var ot = {};
      ge(() => {
        re(je, a(xe).label), ot !== (ot = a(xe).id) && (We.value = (We.__value = a(xe).id) ?? "");
      }), q(j, We);
    }), S(U);
    var Le;
    Do(U);
    var Re = P(U, 2);
    {
      var ut = (j) => {
        var xe = dk(), We = vt(xe);
        let je;
        var ot = P(We, 2);
        {
          var bt = (Pe) => {
            var $e = uk();
            let ze;
            ge(() => ze = Et($e, "", ze, {
              background: a(I).negative
            })), q(Pe, $e);
          };
          Ie(ot, (Pe) => {
            a(I).negative && Pe(bt);
          });
        }
        ge(() => je = Et(We, "", je, {
          background: a(I).color
        })), q(j, xe);
      };
      Ie(Re, (j) => {
        a(I) && j(ut);
      });
    }
    S(Ke);
    var Y = P(Ke, 2);
    let ue;
    var V = M(Y);
    let Ye;
    un(V, (j) => R(A, j), () => a(A));
    var Ne = P(V, 2);
    let Be;
    un(Ne, (j) => R(L, j), () => a(L)), S(Y), un(Y, (j) => R(b, j), () => a(b)), S(Ve);
    var rt = P(Ve, 2);
    {
      var Ze = (j) => {
        {
          let xe = he(() => Io && a(i));
          Co(j, {
            get pie() {
              return n;
            },
            get at() {
              return a(r);
            },
            get pressed() {
              return a(i);
            },
            get lock() {
              return a(xe);
            },
            onchoose: h,
            oncancel: v,
            onhighlight: (We, je) => c(je)
          });
        }
      };
      Ie(rt, (j) => {
        a(r) && j(Ze);
      });
    }
    ge(() => {
      Le !== (Le = or.id) && (U.value = (U.__value = or.id) ?? "", _s(U, or.id)), ue = Et(Y, "", ue, {
        "aspect-ratio": `${a(_) ?? ""} / ${a(N) ?? ""}`
      }), Ye = tt(V, 1, "city svelte-6tafd5", null, Ye, {
        shrunk: a(Se)
      }), Be = Et(Ne, "", Be, {
        left: `${a(T).left ?? ""}px`,
        top: `${a(T).top ?? ""}px`,
        width: `${a(T).width ?? ""}px`,
        height: `${a(T).height ?? ""}px`
      });
    }), ee("pointerdown", J, u), ee("contextmenu", J, (j) => j.preventDefault()), ee("keydown", J, f), ee("change", U, (j) => ss(j.currentTarget.value)), ee("pointerdown", Y, we), ee("pointermove", Y, _e), ee("pointerup", Y, Q), An("pointercancel", Y, Q), An("wheel", Y, ve), q(t, ke), _t();
  }
  on([
    "pointerdown",
    "contextmenu",
    "keydown",
    "change",
    "pointermove",
    "pointerup"
  ]);
  var pk = ie('<div class="sprite-smoke svelte-1mg280h"></div>'), mk = ie('<div class="sprite-sheet svelte-1mg280h"></div>');
  function eh(t, e) {
    St(e, true);
    const n = he(() => sy(e.viewport, e.instance)), r = he(() => Bo(e.instance.packId, e.instance.manifestId)), i = he(() => {
      var _a2, _b2;
      return ((_a2 = a(r)) == null ? void 0 : _a2.frames.find((h) => h.index === e.instance.frame)) ?? ((_b2 = a(r)) == null ? void 0 : _b2.frames[0]);
    }), o = he(() => e.instance.manifestId === Ql);
    var c = $n(), u = vt(c);
    {
      var f = (h) => {
        var v = $n(), g = vt(v);
        {
          var m = (x) => {
            var b = pk();
            let A;
            ge(() => A = Et(b, "", A, {
              left: `${a(n).bounds.x + a(n).bounds.w * 0.25}px`,
              top: `${a(n).bounds.y + a(n).bounds.h * 0.25}px`,
              width: `${a(n).bounds.w * 0.5}px`,
              height: `${a(n).bounds.h * 0.5}px`,
              "background-color": e.instance.tint ?? "#ffffff",
              opacity: e.instance.opacity ?? 0.7,
              "z-index": e.instance.zIndex ?? 50
            })), q(x, b);
          }, k = (x) => {
            var b = mk();
            let A;
            ge(() => {
              var _a2, _b2;
              return A = Et(b, "", A, {
                left: `${a(n).bounds.x ?? ""}px`,
                top: `${a(n).bounds.y ?? ""}px`,
                width: `${a(n).bounds.w ?? ""}px`,
                height: `${a(n).bounds.h ?? ""}px`,
                "background-image": `url(${a(r).sheetUrl ?? ""})`,
                "background-position": `-${(((_a2 = a(i)) == null ? void 0 : _a2.atlas.x) ?? 0) * (a(n).bounds.w / a(r).frameWidth)}px -${(((_b2 = a(i)) == null ? void 0 : _b2.atlas.y) ?? 0) * (a(n).bounds.h / a(r).frameHeight)}px`,
                "background-size": `${(a(r).frames.length > 0 ? (a(r).frames[a(r).frames.length - 1].atlas.x + a(r).frameWidth) * (a(n).bounds.w / a(r).frameWidth) : a(n).bounds.w) ?? ""}px ${a(n).bounds.h ?? ""}px`,
                opacity: e.instance.opacity ?? 1,
                "z-index": e.instance.zIndex ?? 10,
                transform: e.instance.heading != null ? `rotate(${e.instance.heading}rad)` : void 0,
                "transform-origin": "center center"
              });
            }), q(x, b);
          };
          Ie(g, (x) => {
            a(o) ? x(m) : x(k, -1);
          });
        }
        q(h, v);
      };
      Ie(u, (h) => {
        a(n) && a(r) && h(f);
      });
    }
    q(t, c), _t();
  }
  var gk = ie('<div class="head svelte-1qhr7s7"><button type="button" class="step svelte-1qhr7s7" title="Earlier notice">\u2039</button> <span class="count svelte-1qhr7s7"> </span> <button type="button" class="step svelte-1qhr7s7" title="Later notice">\u203A</button> <span class="when svelte-1qhr7s7"> </span></div> <p class="text svelte-1qhr7s7"> </p>', 1), vk = ie('<p class="none">No notices yet. Disasters and other news show here, with a view of the place.</p>'), yk = ie('<div class="sprites svelte-1qhr7s7" aria-hidden="true"></div>'), bk = ie('<span class="follow svelte-1qhr7s7"> </span>'), wk = ie('<div data-panel-body="notice" class="notice svelte-1qhr7s7"><!> <div><canvas aria-label="A live view of the place; press to take the map there" class="svelte-1qhr7s7"></canvas> <!> <!></div></div>');
  function kk(t, e) {
    St(e, true);
    const n = 16, r = 0, i = {
      23: r,
      42: 9,
      20: 18,
      21: 30,
      22: 30,
      41: 30
    }, o = 24, c = he(() => jn.current), u = he(() => jn.list.length), f = he(() => jn.index), h = he(() => a(c) !== null && a(c).x >= 0 && a(c).y >= 0), v = he(() => a(c) ? b1(a(c)) : null), g = he(() => a(v) === Li.monster ? "the monster" : a(v) === Li.tornado ? "the tornado" : a(v) === Li.helicopter ? "the helicopter" : null);
    let m = X(null), k = X(null), x = null, b = o, A = X(false);
    ft(() => {
      const H = a(c) ? i[a(c).index] ?? o : o;
      R(A, H === r), a(A) || (b = H), O(), B();
    });
    let L = {
      x: 0,
      y: 0
    }, _ = X(false), N = X(null);
    const T = he(() => a(N) ? vs() : []);
    function I() {
      if (a(v) === null) return null;
      const H = vs().find((Q) => Q.id.startsWith(`engine-${a(v)}-`));
      if (!H) return null;
      const Z = Bo(H.packId, H.manifestId), we = (Z == null ? void 0 : Z.frameWidth) ?? 0, _e = (Z == null ? void 0 : Z.frameHeight) ?? 0;
      return [
        (H.worldX - (H.xHot ?? 0) + we / 2) / n,
        (H.worldY - (H.yHot ?? 0) + _e / 2) / n
      ];
    }
    function O() {
      var _a2;
      if (!x || !a(k)) return;
      const H = a(k).getBoundingClientRect();
      if (H.width <= 0 || H.height <= 0) return;
      const Z = window.devicePixelRatio || 1;
      if (a(A)) {
        const Q = (_a2 = K.simulator) == null ? void 0 : _a2.micropolisengine, ke = (Q == null ? void 0 : Q.WORLD_W) ?? 120, Ve = (Q == null ? void 0 : Q.WORLD_H) ?? 100;
        b = Math.min(H.width / ke, H.height / Ve);
      }
      const we = Math.round(H.width * Z), _e = Math.round(H.height * Z);
      (a(k).width !== we || a(k).height !== _e) && (a(k).width = we, a(k).height = _e), x.setScreenSize(H.width, H.height, Z, false), x.zoomTo(b * Z / (x.atlasTileWidth * 4)), Lr(x, false);
    }
    function B() {
      const H = K.simulator;
      if (!x || !H || !a(h) || !a(c) || !H.syncMapViews()) return;
      x.mapData = H.mapData, x.mopData = H.mopData;
      const Z = I();
      R(_, Z !== null);
      const we = H.micropolisengine;
      L = Z ? {
        x: Z[0],
        y: Z[1]
      } : a(A) && we ? {
        x: we.WORLD_W / 2,
        y: we.WORLD_H / 2
      } : {
        x: a(c).x + 0.5,
        y: a(c).y + 0.5
      }, x.panTo(L.x, L.y), x.render();
      const _e = a(k).getBoundingClientRect(), Q = b / n, ke = L.x * n, Ve = L.y * n;
      R(N, {
        zoom: Q,
        tileWidth: 1,
        tileHeight: 1,
        worldPixelToScreen: ([Ke, J]) => [
          (Ke - ke) * Q + _e.width / 2,
          (J - Ve) * Q + _e.height / 2
        ]
      }, true);
    }
    let z = jn.list.length;
    ft(() => {
      const H = jn.list;
      H.length > z && H.slice(z).some(w1) ? jn.newest() : H.length > z && jn.following && jn.hold(z - 1), z = H.length;
    }), ft(() => {
      const H = K.quake;
      if (!(!H.strength || !a(m))) return Zl(a(m), H.strength, H.at);
    }), zr(() => {
      let H = 0, Z = 0, we = false;
      const _e = new ResizeObserver(() => {
        O(), B();
      });
      a(m) && _e.observe(a(m));
      let Q = false;
      async function ke() {
        const Ke = K.simulator, J = Ke == null ? void 0 : Ke.micropolisengine;
        if (!a(k) || !Ke || !J || !Ke.syncMapViews()) return;
        Q = true;
        const U = gd(a(k), {
          prefer: [
            "canvas"
          ]
        });
        U && (await U.renderer.initialize(a(k), U.context, Ke.mapData, Ke.mopData, J.WORLD_W, J.WORLD_H, n, n, [
          {
            url: Hd,
            tileCount: 960,
            tilesPerSet: 960,
            rowsPerSet: 32
          }
        ]), !we && (x = U.renderer, O()));
      }
      const Ve = (Ke) => {
        !x && !Q && ke(), x && Ke - Z > 50 && (Z = Ke, B()), H = requestAnimationFrame(Ve);
      };
      return H = requestAnimationFrame(Ve), () => {
        we = true, cancelAnimationFrame(H), _e.disconnect();
      };
    });
    function ce() {
      K.panMapTo(L.x, L.y, true);
    }
    function ae(H) {
      H.preventDefault(), R(A, false), b = Math.max(2, Math.min(64, b * (H.deltaY > 0 ? 0.9 : 1.1))), O(), B();
    }
    var ye = wk(), G = M(ye);
    {
      var le = (H) => {
        var Z = gk(), we = vt(Z), _e = M(we), Q = P(_e, 2), ke = M(Q);
        S(Q);
        var Ve = P(Q, 2), Ke = P(Ve, 2), J = M(Ke, true);
        S(Ke), S(we);
        var U = P(we, 2), te = M(U, true);
        S(U), ge((ne, Le) => {
          _e.disabled = a(f) <= 0, re(ke, `${a(f) + 1} of ${a(u) ?? ""}`), Ve.disabled = a(f) >= a(u) - 1, re(J, ne), re(te, Le);
        }, [
          () => ic(a(c).month, a(c).year),
          () => Oi(a(c).index)
        ]), ee("click", _e, () => jn.previous()), ee("click", Ve, () => jn.next()), q(H, Z);
      }, Te = (H) => {
        var Z = vk();
        q(H, Z);
      };
      Ie(G, (H) => {
        a(c) ? H(le) : H(Te, -1);
      });
    }
    var pe = P(G, 2);
    let Ce;
    var se = M(pe);
    un(se, (H) => R(k, H), () => a(k));
    var be = P(se, 2);
    {
      var Se = (H) => {
        var Z = yk();
        ct(Z, 21, () => a(T), (we) => we.id, (we, _e) => {
          eh(we, {
            get instance() {
              return a(_e);
            },
            get viewport() {
              return a(N);
            }
          });
        }), S(Z), q(H, Z);
      };
      Ie(be, (H) => {
        a(N) && H(Se);
      });
    }
    var Me = P(be, 2);
    {
      var ve = (H) => {
        var Z = bk(), we = M(Z, true);
        S(Z), ge((_e) => re(we, _e), [
          () => a(_) ? `Following ${a(g)}` : `${a(g)[0].toUpperCase()}${a(g).slice(1)} is gone`
        ]), q(H, Z);
      };
      Ie(Me, (H) => {
        a(g) && H(ve);
      });
    }
    S(pe), un(pe, (H) => R(m, H), () => a(m)), S(ye), ge(() => Ce = tt(pe, 1, "view svelte-1qhr7s7", null, Ce, {
      hidden: !a(h)
    })), ee("pointerdown", se, ce), An("wheel", se, ae), q(t, ye), _t();
  }
  on([
    "click",
    "pointerdown"
  ]);
  var Sk = ie("<option> </option>"), _k = ie('<select class="voice svelte-gb7ov"><option> </option><!></select>');
  function xk(t, e) {
    St(e, true);
    let n = Mt(e, "sample", 3, ""), r = Mt(e, "yours", 3, false);
    zr(Hr);
    function i(f) {
      r() ? lg(f) : sg(f), speechSynthesis.cancel();
      const h = n() || (r() ? "This is how you will sound." : "This is how the Machine Room will sound.");
      speechSynthesis.speak(r() ? ug(h) : ys(h));
    }
    var o = $n(), c = vt(o);
    {
      var u = (f) => {
        var h = _k(), v = M(h), g = M(v);
        S(v), v.value = v.__value = "";
        var m = P(v);
        ct(m, 17, () => At.voices, (x) => x.voiceURI, (x, b) => {
          var A = Sk(), L = M(A);
          S(A);
          var _ = {};
          ge(() => {
            re(L, `${a(b).name ?? ""}${a(b).localService ? "" : " (online)"}`), _ !== (_ = a(b).name) && (A.value = (A.__value = a(b).name) ?? "");
          }), q(x, A);
        }), S(h);
        var k;
        Do(h), ge((x) => {
          fe(h, "aria-label", r() ? "Your voice" : "Voice"), fe(h, "title", r() ? "The voice that says what you type, when the machine reads aloud" : "The voice the Machine Room speaks with, on every page"), re(g, `Default (${x ?? ""})`), k !== (k = r() ? At.you : At.name) && (h.value = (h.__value = r() ? At.you : At.name) ?? "", _s(h, r() ? At.you : At.name));
        }, [
          () => r() ? ag() : og()
        ]), ee("change", h, (x) => i(x.currentTarget.value)), q(f, h);
      };
      Ie(c, (f) => {
        At.voices.length && f(u);
      });
    }
    q(t, o), _t();
  }
  on([
    "change"
  ]);
  var Tk = ie('<label class="svelte-1vahjyp"> <input type="range" class="svelte-1vahjyp"/> <output class="svelte-1vahjyp"> </output></label>'), Ek = ie('<span class="tone svelte-1vahjyp" role="group" aria-label="Volume, speed and pitch"></span>');
  function Ak(t, e) {
    St(e, false), zr(Hr);
    const n = Object.keys(si);
    function r() {
      const o = speechSynthesis.speaking || speechSynthesis.pending;
      o && speechSynthesis.cancel();
      const c = () => speechSynthesis.speak(ys("This is how the Machine Room will sound."));
      o ? setTimeout(c, 30) : c();
    }
    zl();
    var i = Ek();
    ct(i, 5, () => n, (o) => o, (o, c) => {
      const u = zp(() => si[a(c)]);
      var f = Tk(), h = M(f), v = P(h);
      qt(v);
      var g = P(v, 2), m = M(g, true);
      S(g), S(f), ge((k) => {
        fe(f, "title", `${a(u).label ?? ""} of every voice, ${a(u).min ?? ""} to ${a(u).max ?? ""}; ${a(u).normal ?? ""} is normal. Double-click to set it back.`), re(h, `${a(u).label ?? ""} `), fe(v, "min", a(u).min), fe(v, "max", a(u).max), fe(v, "step", a(u).step), Hn(v, At[a(c)]), re(m, k);
      }, [
        () => At[a(c)].toFixed(2)
      ]), ee("input", v, (k) => tu(a(c), Number(k.currentTarget.value))), ee("change", v, r), ee("dblclick", v, () => {
        tu(a(c), a(u).normal), r();
      }), q(o, f);
    }), S(i), q(t, i), _t();
  }
  on([
    "input",
    "change",
    "dblclick"
  ]);
  var Pk = ie('<span class="status svelte-2nsgm5"> </span>'), Mk = ie(`<div class="sound-settings" data-part="sound-settings" data-panel-body="sound" role="group" aria-label="Sound and speech"><section class="group"><h3 class="group-title">Effects</h3> <div class="indent stack svelte-2nsgm5"><label class="check svelte-2nsgm5"><input type="checkbox"/> Play sound effects</label> <label title="Polite Canadian sorrow: off, a refusal is a quiet boop instead"><input type="checkbox"/> Say "Sorry" when a tool can't</label> <label><span>Volume:</span> <input type="range" min="0" max="1" step="0.05" class="svelte-2nsgm5"/></label></div></section> <section class="group"><h3 class="group-title">Speech</h3> <div class="indent stack svelte-2nsgm5"><label class="check svelte-2nsgm5"><input type="checkbox"/> Speak names of tools and pie items</label> <label><span>Disabled items:</span> <input type="range" min="0" max="1" step="0.05" title="How loud the names of items you cannot choose are" class="svelte-2nsgm5"/></label> <fieldset class="source svelte-2nsgm5"><legend class="svelte-2nsgm5">Spoken with:</legend> <label class="check indent svelte-2nsgm5"><input type="radio" name="speech-source" value="custom"/> Recordings, else the synthesizer</label> <label class="check indent svelte-2nsgm5"><input type="radio" name="speech-source" value="synth"/> The synthesizer only</label></fieldset> <div class="try indent svelte-2nsgm5"><button type="button">Try it</button> <!></div></div></section> <section class="group"><h3 class="group-title">Voice</h3> <div class="indent stack voice svelte-2nsgm5"><!> <!></div></section></div>`);
  function Ck(t, e) {
    St(e, false), zl();
    var n = Mk(), r = M(n), i = P(M(r), 2), o = M(i), c = M(o);
    qt(c), sn(), S(o);
    var u = P(o, 2);
    let f;
    var h = M(u);
    qt(h), sn(), S(u);
    var v = P(u, 2);
    let g;
    var m = P(M(v), 2);
    qt(m), S(v), S(i), S(r);
    var k = P(r, 2), x = P(M(k), 2), b = M(x), A = M(b);
    qt(A), sn(), S(b);
    var L = P(b, 2);
    let _;
    var N = P(M(L), 2);
    qt(N), S(L);
    var T = P(L, 2), I = P(M(T), 2), O = M(I);
    qt(O), sn(), S(I);
    var B = P(I, 2), z = M(B);
    qt(z), sn(), S(B), S(T);
    var ce = P(T, 2), ae = M(ce), ye = P(ae, 2);
    {
      var G = (se) => {
        var be = Pk(), Se = M(be, true);
        S(be), ge(() => re(Se, mr.last)), q(se, be);
      };
      Ie(ye, (se) => {
        mr.last && se(G);
      });
    }
    S(ce), S(x), S(k);
    var le = P(k, 2), Te = P(M(le), 2), pe = M(Te);
    xk(pe, {
      sample: "Residential"
    });
    var Ce = P(pe, 2);
    Ak(Ce, {}), S(Te), S(le), S(n), ge(() => {
      Un(c, zt.effects), f = tt(u, 1, "check svelte-2nsgm5", null, f, {
        off: !zt.effects
      }), Un(h, zt.sorry), h.disabled = !zt.effects, g = tt(v, 1, "slider svelte-2nsgm5", null, g, {
        off: !zt.effects
      }), Hn(m, zt.volume), m.disabled = !zt.effects, Un(A, zt.speech), _ = tt(L, 1, "slider svelte-2nsgm5", null, _, {
        off: !zt.speech
      }), Hn(N, zt.disabledVolume), N.disabled = !zt.speech, T.disabled = !zt.speech, Un(O, zt.speechSource === "custom"), Un(z, zt.speechSource === "synth"), ae.disabled = !zt.speech;
    }), ee("change", c, (se) => jr({
      effects: se.currentTarget.checked
    })), ee("change", h, (se) => jr({
      sorry: se.currentTarget.checked
    })), ee("input", m, (se) => jr({
      volume: Number(se.currentTarget.value)
    })), ee("change", A, (se) => jr({
      speech: se.currentTarget.checked
    })), ee("input", N, (se) => jr({
      disabledVolume: Number(se.currentTarget.value)
    })), ee("change", O, () => jr({
      speechSource: "custom"
    })), ee("change", z, () => jr({
      speechSource: "synth"
    })), ee("click", ae, function(...se) {
      _g == null ? void 0 : _g.apply(this, se);
    }), q(t, n), _t();
  }
  on([
    "change",
    "input",
    "click"
  ]);
  var Rk = ie('<li class="svelte-3b2j92"><a target="_blank" rel="noopener" class="svelte-3b2j92"> </a> <span class="svelte-3b2j92"> </span></li>'), Ik = ie('<section class="svelte-3b2j92"><h3 class="svelte-3b2j92"> </h3> <p class="for svelte-3b2j92"> </p> <ul class="svelte-3b2j92"></ul></section>'), Lk = ie(`<div class="about svelte-3b2j92"><p class="lead svelte-3b2j92">Micropolis is SimCity's own simulator. Will Wright designed SimCity at Maxis in 1989; Electronic Arts released its code under the GPL in 2008,
		as Micropolis, for the One Laptop per Child project. Don Hopkins made this web edition: the engine compiled to WebAssembly, with pie menus,
		panels and speech.</p> <p class="credits svelte-3b2j92"><b>Simulation:</b> Will Wright. <b>Unix version, interface, multi-player:</b> Don Hopkins. <b>Code cleanup and documentation:</b> Albert Hofkamp. <b>Graphic and multi-player game design:</b> Tom Tjon a Loi. <b>Motherboard tiles:</b> Corey Jackson. <a target="_blank" rel="noopener" class="svelte-3b2j92">Everyone else</a>.</p> <!> <p class="support svelte-3b2j92">Micropolis is free software. <a href="https://www.patreon.com/DonHopkins" target="_blank" rel="noopener noreferrer" class="svelte-3b2j92">Support its work on Patreon</a>.</p></div>`);
  function Ok(t, e) {
    St(e, false);
    const n = "https://github.com/SimHacker/MicropolisCore", r = [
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
            href: `${n}/blob/main/skills/pie-menu-design/PRINCIPLES.md`,
            label: "Why pie menus work",
            about: "Fitts' law, direct manipulation, an interface to agency"
          },
          {
            href: `${n}/blob/main/skills/pie-menu-design/EXAMPLES.md`,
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
            href: n,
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
    zl();
    var i = Lk(), o = P(M(i), 2), c = P(M(o), 10);
    sn(), S(o);
    var u = P(o, 2);
    ct(u, 1, () => r, (f) => f.title, (f, h) => {
      var v = Ik(), g = M(v), m = M(g, true);
      S(g);
      var k = P(g, 2), x = M(k, true);
      S(k);
      var b = P(k, 2);
      ct(b, 5, () => a(h).links, (A) => A.href, (A, L) => {
        var _ = Rk(), N = M(_), T = M(N, true);
        S(N);
        var I = P(N, 2), O = M(I, true);
        S(I), S(_), ge((B) => {
          fe(N, "href", B), re(T, a(L).label), re(O, a(L).about);
        }, [
          () => a(L).href.startsWith("/") ? zn(a(L).href) : a(L).href
        ]), q(A, _);
      }), S(b), S(v), ge(() => {
        re(m, a(h).title), re(x, a(h).for);
      }), q(f, v);
    }), sn(2), S(i), ge((f) => fe(c, "href", f), [
      () => zn("/manual/credits.html")
    ]), q(t, i), _t();
  }
  var Fk = ie('<label class="svelte-176qx86"><input type="radio" name="zap-edges"/> <span> <small class="svelte-176qx86"> </small></span></label>'), Dk = ie('<div class="controls svelte-176qx86"><label class="slider svelte-176qx86"><span class="name">Flow: added at every tile, every step</span> <output class="svelte-176qx86"> </output> <button type="button" class="dice svelte-176qx86" aria-label="A random flow">\u{1F3B2}</button> <input type="range" step="1" class="svelte-176qx86"/> <span class="ends svelte-176qx86" aria-hidden="true"><span> </span><button type="button" class="svelte-176qx86">0</button><span> </span></span></label> <label class="slider svelte-176qx86"><span class="name">Tile map offset: shifts every tile number</span> <output class="svelte-176qx86"> </output> <button type="button" class="dice svelte-176qx86" aria-label="A random offset">\u{1F3B2}</button> <input type="range" min="0" step="1" class="svelte-176qx86"/></label> <label class="slider svelte-176qx86"><span class="name">Speed: steps each tick</span> <output class="svelte-176qx86"> </output> <span></span> <input type="range" min="1" step="1" class="svelte-176qx86"/></label> <fieldset class="edges svelte-176qx86"><legend>Edges</legend> <!></fieldset></div>'), Nk = ie('<div><div class="head svelte-176qx86"><button type="button"> </button> <span class="about svelte-176qx86"> </span></div> <!></div>'), Uk = ie('<button type="button" class="svelte-176qx86"> </button>'), Bk = ie('<p class="said svelte-176qx86" role="status"> </p>'), $k = ie(`<div data-panel-body="egg"><p class="warn svelte-176qx86">Most of these change the city for good. Save it first in the City panel if you want it back.</p> <section class="group"><h3 class="group-title">Zap</h3> <!></section> <section class="group"><h3 class="group-title">Money</h3> <div class="row svelte-176qx86"><button type="button" class="fund svelte-176qx86">FUND</button> <span class="about svelte-176qx86">SimCity's own cheat, typed on its map: $10,000, and one time in four an earthquake to pay for it</span></div> <div class="gifts svelte-176qx86"></div></section> <section class="group"><h3 class="group-title">Mayhem</h3> <div class="row svelte-176qx86"><button type="button" class="svelte-176qx86">All Disasters</button> <span class="about svelte-176qx86">The monster, fire, flood, meltdown, tornado and earthquake, at once</span></div> <div class="row svelte-176qx86"><button type="button">Mega Earthquake</button> <span class="about svelte-176qx86">Rises, pounds and falls, scattering fires as it shakes; at full energy nothing solid is left. Press it again to stop it at once</span></div> <div class="quake svelte-176qx86"><label class="slider svelte-176qx86"><span class="name">Energy: how hard it shakes, and how much falls</span> <output class="svelte-176qx86"> </output> <span></span> <input type="range" min="1" max="10" step="1" class="svelte-176qx86"/></label> <label class="slider svelte-176qx86"><span class="name">Duration</span> <output class="svelte-176qx86"> </output> <span></span> <input type="range" min="3" max="30" step="1" class="svelte-176qx86"/></label></div></section> <!></div>`);
  function Wk(t, e) {
    St(e, true);
    const n = (se) => {
      var be = Dk(), Se = M(be), Me = P(M(Se), 2), ve = M(Me);
      S(Me);
      var H = P(Me, 2);
      Gn(H, (Ne, Be) => Xn == null ? void 0 : Xn(Ne, Be), () => "A random flow");
      var Z = P(H, 2);
      qt(Z);
      var we = P(Z, 2), _e = M(we), Q = M(_e);
      S(_e);
      var ke = P(_e), Ve = P(ke), Ke = M(Ve);
      S(Ve), S(we), S(Se);
      var J = P(Se, 2), U = P(M(J), 2), te = M(U, true);
      S(U);
      var ne = P(U, 2);
      Gn(ne, (Ne, Be) => Xn == null ? void 0 : Xn(Ne, Be), () => "A random offset");
      var Le = P(ne, 2);
      qt(Le), S(J);
      var Re = P(J, 2), ut = P(M(Re), 2), Y = M(ut, true);
      S(ut);
      var ue = P(ut, 4);
      qt(ue), S(Re);
      var V = P(Re, 2), Ye = P(M(V), 2);
      ct(Ye, 17, () => Ts, (Ne) => Ne.id, (Ne, Be) => {
        var rt = Fk(), Ze = M(rt);
        qt(Ze);
        var j = P(Ze, 2), xe = M(j, true), We = P(xe), je = M(We, true);
        S(We), S(j), S(rt), ge(() => {
          Un(Ze, a(r).edges === a(Be).id), re(xe, a(Be).label), re(je, a(Be).about);
        }), ee("change", Ze, () => c("egg.edges", {
          edges: a(Be).id
        })), q(Ne, rt);
      }), S(V), S(be), ge(() => {
        re(ve, `${a(r).flow > 0 ? "+" : ""}${a(r).flow ?? ""}`), fe(Z, "min", -xi), fe(Z, "max", xi), Hn(Z, a(r).flow), re(Q, `\u2212${xi}`), re(Ke, `+${xi}`), re(te, a(r).offset), fe(Le, "max", ls - 1), Hn(Le, a(r).offset), re(Y, a(r).steps), fe(ue, "max", $d), Hn(ue, a(r).steps);
      }), ee("click", H, f), ee("input", Z, (Ne) => c("egg.flow", {
        flow: Number(Ne.currentTarget.value)
      })), ee("click", ke, () => c("egg.flow", {
        flow: 0
      })), ee("click", ne, h), ee("input", Le, (Ne) => c("egg.offset", {
        offset: Number(Ne.currentTarget.value)
      })), ee("input", ue, (Ne) => c("egg.steps", {
        steps: Number(Ne.currentTarget.value)
      })), q(se, be);
    };
    let r = X(Rt({
      ...mt
    }));
    ft(() => Dy((se) => R(r, se, true))), ft(() => Ny(K.simulator));
    let i = X("");
    const o = [
      "An apology.",
      "Nothing in physics can stop an earthquake halfway, and we regret any impression to the contrary. Press this button again while it shakes and the earthquake stops at once, as if nothing had happened, except for everything it broke and set on fire.",
      'We make this concession to reality for the sake of usability and accessibility. As Will Wright said of SimCity, "I just kind of optimized for game play."',
      "Any suggestion that a ruler who promises total annihilation, starts it, calls it off halfway and declares a great victory has anything to do with President Trump's war in Iran is fake news. Totally false. Very unfair. Many people are saying so. Nobody has ever stopped an earthquake better."
    ].join(`

`), c = async (se, be = {}) => {
      const Se = await Ht.dispatch(se, {
        source: "panel",
        args: be
      });
      R(i, Se.message ?? "", true);
    }, u = (se) => c("egg.zap", {
      rule: se
    }), f = () => c("egg.flow", {
      flow: Math.round((Math.random() * 2 - 1) * (Math.random() < 0.75 ? 4 : 100))
    }), h = () => c("egg.offset", {
      offset: Math.floor(Math.random() * ls)
    });
    var v = $k(), g = P(M(v), 2), m = P(M(g), 2);
    ct(m, 17, () => Bd, (se) => se.id, (se, be) => {
      const Se = he(() => a(r).melting && a(r).rule === a(be).id);
      var Me = Nk(), ve = M(Me), H = M(ve), Z = M(H, true);
      S(H);
      var we = P(H, 2), _e = M(we, true);
      S(we), S(ve);
      var Q = P(ve, 2);
      {
        var ke = (Ve) => {
          n(Ve);
        };
        Ie(Q, (Ve) => {
          a(Se) && Ve(ke);
        });
      }
      S(Me), ge(() => {
        tt(Me, 1, pr([
          "rule",
          {
            on: a(Se)
          }
        ]), "svelte-176qx86"), tt(H, 1, pr([
          "go",
          {
            stop: a(Se)
          }
        ]), "svelte-176qx86"), fe(H, "aria-label", a(Se) ? "Stop the zap and go back to simulating the city" : a(be).label), re(Z, a(Se) ? "Stop" : a(be).label), re(_e, a(be).about);
      }), ee("click", H, () => a(Se) ? c("egg.stop") : u(a(be).id)), q(se, Me);
    }), S(g);
    var k = P(g, 2), x = P(M(k), 2), b = M(x);
    sn(2), S(x);
    var A = P(x, 2);
    ct(A, 20, () => Vy, (se) => se, (se, be) => {
      var Se = Uk(), Me = M(Se);
      S(Se), Gn(Se, (ve, H) => Xn == null ? void 0 : Xn(ve, H), () => "No strings attached"), ge((ve) => re(Me, `+$${ve ?? ""}`), [
        () => be.toLocaleString()
      ]), ee("click", Se, () => c("egg.money", {
        amount: be
      })), q(se, Se);
    }), S(A), S(k);
    var L = P(k, 2), _ = P(M(L), 2), N = M(_);
    sn(2), S(_);
    var T = P(_, 2), I = M(T);
    sn(2), S(T);
    var O = P(T, 2), B = M(O), z = P(M(B), 2), ce = M(z, true);
    S(z);
    var ae = P(z, 4);
    qt(ae), S(B);
    var ye = P(B, 2), G = P(M(ye), 2), le = M(G);
    S(G);
    var Te = P(G, 4);
    qt(Te), S(ye), S(O), S(L);
    var pe = P(L, 2);
    {
      var Ce = (se) => {
        var be = Bk(), Se = M(be, true);
        S(be), ge(() => re(Se, a(i))), q(se, be);
      };
      Ie(pe, (se) => {
        a(i) && se(Ce);
      });
    }
    S(v), ge(() => {
      tt(I, 1, pr([
        "mega",
        {
          quaking: a(r).quaking
        }
      ]), "svelte-176qx86"), fe(I, "title", o), re(ce, a(r).quakeEnergy), Hn(ae, a(r).quakeEnergy), re(le, `${a(r).quakeSeconds ?? ""} s`), Hn(Te, a(r).quakeSeconds);
    }), ee("click", b, () => c("egg.fund")), ee("click", N, () => c("egg.all-disasters")), ee("click", I, () => c(a(r).quaking ? "egg.stop-quake" : "egg.mega-quake")), ee("input", ae, (se) => c("egg.quake-energy", {
      energy: Number(se.currentTarget.value)
    })), ee("input", Te, (se) => c("egg.quake-duration", {
      seconds: Number(se.currentTarget.value)
    })), q(t, v), _t();
  }
  on([
    "click",
    "input",
    "change"
  ]);
  const Gr = {
    map: {
      id: "map",
      title: "Map",
      about: "The whole city small, with overlays",
      body: hk
    },
    city: {
      id: "city",
      title: "City",
      about: "Save, load, download and start cities",
      body: v1
    },
    speed: {
      id: "speed",
      title: "Speed",
      about: "How fast time goes, and pause",
      body: O1
    },
    demand: {
      id: "demand",
      title: "Demand",
      about: "What the city wants built next",
      body: Yd
    },
    budget: {
      id: "budget",
      title: "Budget",
      about: "Taxes and what the city spends",
      body: Ew
    },
    evaluation: {
      id: "evaluation",
      title: "Evaluation",
      about: `How the city is doing,
and what people think`,
      body: H1
    },
    graph: {
      id: "graph",
      title: "Graphs",
      about: "The city over ten or 120 years",
      body: ek
    },
    notice: {
      id: "notice",
      title: "Notice",
      about: "The latest news, with a live view of it",
      body: kk
    },
    messages: {
      id: "messages",
      title: "Messages",
      about: "Everything the city has said",
      body: ak
    },
    options: {
      id: "options",
      title: "Options",
      about: "The city options, tile set and level",
      body: R1
    },
    disasters: {
      id: "disasters",
      title: "Disasters",
      about: "Make one happen, if you dare",
      body: _1
    },
    sound: {
      id: "sound",
      title: "Sound",
      about: "Sounds, speech and the voice",
      body: Ck
    },
    egg: {
      id: "egg",
      title: "Eggs",
      about: "Hidden things: zaps, money cheats, mayhem",
      body: Wk
    },
    about: {
      id: "about",
      title: "About",
      about: "Who made Micropolis, and where to read more",
      body: Ok
    }
  };
  var zk = ie('<div class="release svelte-f6d2vr" role="status">Release<br/>to<br/> </div>'), Hk = ie('<button type="button" class="chip svelte-f6d2vr"> </button>'), qk = ie('<div role="status"> </div>'), Vk = ie(`<section><header role="button" tabindex="0" aria-haspopup="menu" title="Press for the panel's pie: up, down, top, bottom, fit, close" class="svelte-f6d2vr"><h2 class="svelte-f6d2vr"> </h2> <button type="button" class="close svelte-f6d2vr" title="Close">\xD7</button></header> <div><!></div> <div class="edge svelte-f6d2vr" role="separator" aria-orientation="horizontal" title="Drag to resize; double-click for its own height"></div></section>`), Yk = ie('<aside><!> <div role="separator" aria-orientation="vertical" aria-label="Resize panels"></div> <nav aria-label="Panels" data-shake=""><span class="corner svelte-f6d2vr" aria-hidden="true"></span> <button type="button" class="pie-button svelte-f6d2vr" aria-label="Open the panel pie">\u{1F967}</button> <!></nav> <!> <div role="separator" aria-orientation="horizontal" aria-label="Make the panel buttons shorter or taller" title="Click to hide the panel buttons or bring them back; drag to make them shorter or taller"></div> <div><!> <div class="panels-space svelte-f6d2vr" aria-hidden="true">Click here for the menu of panels</div></div></aside>'), jk = ie('<div role="separator" aria-orientation="vertical" aria-label="Pull out the panels" title="Pull out the panels"></div> <!> <button type="button" class="toggle svelte-f6d2vr" data-shake=""> </button> <!> <!>', 1);
  function Gk(t, e) {
    St(e, true);
    let n = X(null);
    ft(() => {
      Lb() && gr(() => Di("budget"));
    });
    let r = X(null);
    ft(() => {
      const U = Mo.panel;
      Mo.at, U && Va().then(() => {
        var _a2;
        const te = (_a2 = a(n)) == null ? void 0 : _a2.querySelector(`[data-stack-panel="${U}"]`);
        te == null ? void 0 : te.scrollIntoView({
          block: "nearest",
          behavior: "smooth"
        }), te == null ? void 0 : te.animate([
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
    function o() {
      try {
        const U = Number(localStorage.getItem(i));
        return localStorage.getItem(i) !== null && Number.isFinite(U) && U >= 0 ? U : null;
      } catch {
        return null;
      }
    }
    let c = X(Rt(o())), u = X(null), f = X(false);
    function h(U) {
      R(c, U === null ? null : Math.max(0, Math.round(U)), true);
      try {
        a(c) === null ? localStorage.removeItem(i) : localStorage.setItem(i, String(a(c)));
      } catch {
      }
    }
    let v = X(null);
    function g(U) {
      if (U.button !== 0 || !a(u)) return;
      U.preventDefault();
      const te = U.currentTarget;
      te.setPointerCapture(U.pointerId), R(f, true);
      const ne = U.clientY, Le = a(u).getBoundingClientRect().height, Re = a(u).scrollHeight;
      R(v, a(c) === 0 ? "open" : "close", true);
      let ut = false;
      const Y = (V) => {
        if (!ut && Math.abs(V.clientY - ne) < 4) return;
        ut = true, R(v, null);
        const Ye = Le + (V.clientY - ne);
        h(Ye >= Re ? null : Ye);
      }, ue = () => {
        a(v) === "close" ? h(0) : a(v) === "open" && h(null), R(v, null), R(f, false), te.removeEventListener("pointermove", Y), te.removeEventListener("pointerup", ue), te.removeEventListener("pointercancel", ue);
      };
      te.addEventListener("pointermove", Y), te.addEventListener("pointerup", ue), te.addEventListener("pointercancel", ue);
    }
    const m = he(() => a(c) !== null && a(c) < 30);
    let k = X(null);
    ft(() => (wu({
      get: () => {
        var _a2;
        return ((_a2 = a(k)) == null ? void 0 : _a2.scrollTop) ?? 0;
      },
      set: (U) => {
        var _a2;
        return (_a2 = a(k)) == null ? void 0 : _a2.scrollTo({
          top: U,
          behavior: "smooth"
        });
      }
    }), () => wu(null)));
    let x = X(null);
    function b(U) {
      var _a2;
      const te = Tl(U, -1) < 0, ne = Tl(U, 1) < 0, Le = dt.entries.findIndex((Be) => Be.panel === U), Re = (Be, rt, Ze, j) => ({
        label: Be,
        action: rt,
        about: Ze ? `${j}
${Ze}` : j,
        ...Ze ? {
          disabled: true
        } : {}
      }), ut = te && `Already at the top;
move a panel above it first`, Y = ne && `Already at the bottom;
move a panel below it first`, ue = _(U), V = (_a2 = dt.entries[Le]) == null ? void 0 : _a2.height, Ye = (Be) => V !== void 0 && Math.abs(V - Be) <= 2, Ne = ai({
        count: 4,
        first: 0,
        clockwise: true,
        label: "Size",
        note: "Make this panel bigger or smaller"
      }, [
        Re("Big", "big", Ye(ue.big) && `Already big;
Small or Own size makes it shorter`, "Taller, to see more of it"),
        Re("Own size", "fit", V === void 0 && `Already its own height;
Big or Small changes it`, "Back to its own height"),
        Re("Small", "small", Ye(ue.small) && `Already small;
Big or Own size makes it taller`, "Shorter, to make room for others"),
        void 0
      ]);
      return ai({
        count: 8,
        first: 0,
        clockwise: true,
        label: Gr[U].title,
        note: `${Gr[U].about}
Move it, size it, or close it`
      }, [
        Re("Up", "up", ut, "Up past the panel above"),
        Re("Close", "close", false, "Close this panel"),
        {
          label: "Size",
          about: "Big, small, or its own size",
          submenu: Ne
        },
        void 0,
        Re("Down", "down", Y, "Down past the panel below"),
        Re("Bottom", "bottom", Y, "To the bottom of the stack"),
        {
          label: "Panels",
          about: "Open or close any panel",
          submenu: a(Ce)
        },
        Re("Top", "top", ut, "To the top of the stack")
      ]);
    }
    const A = {};
    function L(U) {
      var _a2;
      return ((_a2 = a(n)) == null ? void 0 : _a2.querySelector(`[data-stack-panel="${U}"] .body`)) ?? null;
    }
    function _(U) {
      const te = L(U), ne = dt.entries.find((Re) => Re.panel === U);
      te && (ne == null ? void 0 : ne.height) === void 0 && (A[U] = te.getBoundingClientRect().height);
      const Le = A[U] ?? (ne == null ? void 0 : ne.height) ?? 200;
      return {
        own: Le,
        big: Math.round(Math.min(Qd, Le * 1.75)),
        small: Math.round(Math.max(Jd + 20, Le * 0.5))
      };
    }
    function N(U) {
      Va().then(() => {
        var _a2, _b2;
        return (_b2 = (_a2 = a(n)) == null ? void 0 : _a2.querySelector(`[data-stack-panel="${U}"]`)) == null ? void 0 : _b2.scrollIntoView({
          block: "nearest",
          behavior: "smooth"
        });
      });
    }
    ft(() => {
      if (a(x)) return Ro();
    });
    function T(U, te) {
      U.button !== 0 && U.button !== 2 || U.target.closest("button") || (U.preventDefault(), U.currentTarget.setPointerCapture(U.pointerId), R(x, {
        id: te,
        pie: b(te),
        at: {
          x: U.clientX,
          y: U.clientY
        },
        pressed: true
      }, true));
    }
    function I(U, te) {
      if (U.key !== "Enter" && U.key !== " " || U.target !== U.currentTarget) return;
      U.preventDefault();
      const ne = U.currentTarget.getBoundingClientRect();
      R(x, {
        id: te,
        pie: b(te),
        at: {
          x: ne.left + ne.width / 2,
          y: ne.top + ne.height / 2
        },
        pressed: false
      }, true);
    }
    function O(U, te) {
      var _a2;
      const ne = (_a2 = a(x)) == null ? void 0 : _a2.id;
      if (R(x, null), !(!ne || typeof (te == null ? void 0 : te.action) != "string")) switch (xo(), te.action) {
        case "up":
          yu(ne, -1);
          break;
        case "down":
          yu(ne, 1);
          break;
        case "top":
          bu(ne, "top");
          break;
        case "bottom":
          bu(ne, "bottom");
          break;
        case "fit":
          Zr(ne, null), N(ne);
          break;
        case "big":
          Zr(ne, _(ne).big), N(ne);
          break;
        case "small":
          Zr(ne, _(ne).small), N(ne);
          break;
        default:
          te.action.startsWith("toggle:") && Ra(te.action.slice(7));
        case "close":
          ws(ne, false);
          break;
      }
    }
    function B() {
      R(x, null), To();
    }
    function z(U, te) {
      var _a2;
      const ne = U.currentTarget, Le = (_a2 = ne.parentElement) == null ? void 0 : _a2.querySelector(".body");
      if (!Le) return;
      U.preventDefault(), ne.setPointerCapture(U.pointerId);
      const Re = U.clientY, ut = Le.getBoundingClientRect().height, Y = (V) => Zr(te, ut + (V.clientY - Re)), ue = () => {
        ne.removeEventListener("pointermove", Y), ne.removeEventListener("pointerup", ue);
      };
      ne.addEventListener("pointermove", Y), ne.addEventListener("pointerup", ue);
    }
    const ce = 60, ae = 6;
    let ye = X(null), G = X(false);
    function le(U, te = false) {
      R(G, true);
      const ne = U.currentTarget;
      ne.setPointerCapture(U.pointerId);
      const Le = U.clientX, Re = U.clientY, ut = dt.width, Y = ut <= _i && !te;
      R(ye, Y ? "close" : null, true);
      let ue = false;
      const V = (Ne) => {
        if (!ue && Math.abs(Ne.clientX - Le) < 4) return;
        ue = true;
        const Be = ut + (Le - Ne.clientX);
        R(ye, Y ? Be > _i + ae ? null : "close" : Be < _i - ce ? "close" : null, true), Gs(Be);
      }, Ye = () => {
        ne.removeEventListener("pointermove", V), ne.removeEventListener("pointerup", Ye), ne.removeEventListener("pointercancel", Ye), a(ye) === "close" && (Gs(ut), ao(false)), R(ye, null), R(G, false), te && !ue && R(pe, {
          at: {
            x: Le,
            y: Re
          },
          pressed: false
        }, true);
      };
      ne.addEventListener("pointermove", V), ne.addEventListener("pointerup", Ye), ne.addEventListener("pointercancel", Ye);
    }
    function Te(U) {
      const te = U.target;
      if (!(te !== U.currentTarget && !te.classList.contains("panels") && !te.closest(".panels-space"))) {
        if (U.preventDefault(), U.button === 2) {
          U.currentTarget.setPointerCapture(U.pointerId), R(pe, {
            at: {
              x: U.clientX,
              y: U.clientY
            },
            pressed: true
          }, true);
          return;
        }
        U.button === 0 && le(U, true);
      }
    }
    let pe = X(null);
    const Ce = he(() => ai({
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
      label: Gr[U.panel].title,
      action: `toggle:${U.panel}`,
      checked: U.open,
      about: `${U.open ? "Close" : "Open"} ${Gr[U.panel].title}
${Gr[U.panel].about}`
    }))));
    function se(U, te) {
      R(pe, null), xo();
      const ne = typeof (te == null ? void 0 : te.action) == "string" ? te.action.replace(/^toggle:/, "") : "";
      ne && Ra(ne);
    }
    function be() {
      R(pe, null), To();
    }
    ft(() => {
      if (a(pe)) return Ro();
    });
    function Se(U) {
      if (dt.shown) return;
      R(G, true);
      const te = U.currentTarget;
      te.setPointerCapture(U.pointerId);
      const ne = U.clientX;
      Gs(_i), ao(true), R(ye, "open");
      const Le = (ut) => {
        Gs(Math.max(_i, ne - ut.clientX));
      }, Re = () => {
        te.removeEventListener("pointermove", Le), te.removeEventListener("pointerup", Re), te.removeEventListener("pointercancel", Re), R(ye, null), R(G, false);
      };
      te.addEventListener("pointermove", Le), te.addEventListener("pointerup", Re), te.addEventListener("pointercancel", Re);
    }
    var Me = jk(), ve = vt(Me);
    let H;
    var Z = P(ve, 2);
    {
      var we = (U) => {
        var te = Yk();
        let ne, Le;
        var Re = M(te);
        {
          var ut = (Pe) => {
            var $e = zk(), ze = P(M($e), 4, true);
            S($e), ge(() => re(ze, a(ye) === "open" ? "Open" : "Close")), q(Pe, $e);
          };
          Ie(Re, (Pe) => {
            a(ye) && Pe(ut);
          });
        }
        var Y = P(Re, 2);
        let ue;
        var V = P(Y, 2);
        let Ye, Ne;
        var Be = P(M(V), 2);
        Gn(Be, (Pe, $e) => Xn == null ? void 0 : Xn(Pe, $e), () => `The panel pie: every panel around the pointer, checked when open. Flick toward one to open or close it.
\u2022 Click a panel's name here to open or close it.
\u2022 Press a panel's title bar for its own pie: move it, size it, close it.
\u2022 Drag this column's edge or empty background to make it wider; drag or click it closed for more map.
\u2022 Click the city's name, money, date or bars at the top to peek at a panel; click again to put it away.
\u2022 Right-click empty space here for this pie anywhere.`);
        var rt = P(Be, 2);
        ct(rt, 17, () => dt.entries, (Pe) => Pe.panel, (Pe, $e) => {
          var ze = Hk(), It = M(ze, true);
          S(ze), ge(() => {
            fe(ze, "aria-pressed", a($e).open), re(It, Gr[a($e).panel].title);
          }), ee("click", ze, () => Ra(a($e).panel)), q(Pe, ze);
        }), S(V), un(V, (Pe) => R(u, Pe), () => a(u));
        var Ze = P(V, 2);
        {
          var j = (Pe) => {
            var $e = qk();
            let ze;
            var It = M($e);
            S($e), ge(() => {
              ze = tt($e, 1, "strip-release svelte-f6d2vr", null, ze, {
                opening: a(v) === "open"
              }), re(It, `Release to ${a(v) === "open" ? "Open" : "Close"}`);
            }), q(Pe, $e);
          };
          Ie(Ze, (Pe) => {
            a(v) && Pe(j);
          });
        }
        var xe = P(Ze, 2);
        let We;
        var je = P(xe, 2);
        let ot;
        var bt = M(je);
        ct(bt, 19, () => dt.entries, (Pe) => Pe.panel, (Pe, $e) => {
          var ze = $n(), It = vt(ze);
          {
            var wt = (Jt) => {
              const Lt = he(() => Gr[a($e).panel]);
              var jt = Vk();
              let at;
              var tn = M(jt), an = M(tn), hn = M(an, true);
              S(an);
              var gn = P(an, 2);
              S(tn);
              var en = P(tn, 2);
              let vn, yn;
              var dr = M(en);
              qp(dr, () => a(Lt).body, (it, Oe) => {
                Oe(it, {});
              }), S(en);
              var Sn = P(en, 2);
              S(jt), ge(() => {
                at = tt(jt, 1, "panel svelte-f6d2vr", null, at, {
                  flash: a(r) === a($e).panel
                }), fe(jt, "data-shake", a($e).panel !== "egg" || void 0), fe(jt, "data-stack-panel", a($e).panel), fe(jt, "aria-label", a(Lt).title), fe(tn, "aria-label", `${a(Lt).title ?? ""}: panel menu`), re(hn, a(Lt).title), fe(gn, "aria-label", `Close ${a(Lt).title ?? ""}`), vn = tt(en, 1, "body svelte-f6d2vr", null, vn, {
                  sized: a($e).height !== void 0
                }), yn = Et(en, "", yn, {
                  height: a($e).height !== void 0 ? `${a($e).height}px` : null
                }), fe(Sn, "aria-label", `Resize ${a(Lt).title ?? ""}`);
              }), ee("pointerdown", tn, (it) => T(it, a($e).panel)), ee("keydown", tn, (it) => I(it, a($e).panel)), ee("contextmenu", tn, (it) => it.preventDefault()), ee("click", gn, () => ws(a($e).panel, false)), ee("pointerdown", Sn, (it) => z(it, a($e).panel)), ee("dblclick", Sn, () => Zr(a($e).panel, null)), q(Jt, jt);
            };
            Ie(It, (Jt) => {
              a($e).open && Jt(wt);
            });
          }
          q(Pe, ze);
        }), sn(2), S(je), un(je, (Pe) => R(k, Pe), () => a(k)), S(te), un(te, (Pe) => R(n, Pe), () => a(n)), ge(() => {
          ne = tt(te, 1, "stack svelte-f6d2vr", null, ne, {
            closing: a(ye) === "close",
            opening: a(ye) === "open"
          }), fe(te, "aria-label", `${dt.name ?? ""} panels`), Le = Et(te, "", Le, {
            width: `${dt.width ?? ""}px`
          }), ue = tt(Y, 1, "resize svelte-f6d2vr", null, ue, {
            active: a(G)
          }), Ye = tt(V, 1, "strip svelte-f6d2vr", null, Ye, {
            hidden: a(c) === 0,
            releasing: a(v) === "close"
          }), Ne = Et(V, "", Ne, {
            height: a(c) !== null ? `${a(c)}px` : null
          }), We = tt(xe, 1, "strip-edge svelte-f6d2vr", null, We, {
            active: a(f)
          }), ot = tt(je, 1, "panels svelte-f6d2vr", null, ot, {
            "strip-low": a(m)
          });
        }), ee("pointerdown", te, Te), ee("pointerdown", Y, le), ee("pointerdown", Be, (Pe) => {
          Pe.preventDefault(), Pe.currentTarget.setPointerCapture(Pe.pointerId), R(pe, {
            at: {
              x: Pe.clientX,
              y: Pe.clientY
            },
            pressed: true
          }, true);
        }), ee("contextmenu", Be, (Pe) => Pe.preventDefault()), ee("keydown", Be, (Pe) => {
          if (Pe.key !== "Enter" && Pe.key !== " ") return;
          Pe.preventDefault();
          const $e = Pe.currentTarget.getBoundingClientRect();
          R(pe, {
            at: {
              x: $e.left + $e.width / 2,
              y: $e.top + $e.height / 2
            },
            pressed: false
          }, true);
        }), ee("pointerdown", xe, g), An("wheel", je, function(...Pe) {
          Sb == null ? void 0 : Sb.apply(this, Pe);
        }), q(U, te);
      };
      Ie(Z, (U) => {
        dt.shown && U(we);
      });
    }
    var _e = P(Z, 2), Q = M(_e, true);
    S(_e);
    var ke = P(_e, 2);
    {
      var Ve = (U) => {
        {
          let te = he(() => Io && a(pe).pressed);
          Co(U, {
            get pie() {
              return a(Ce);
            },
            get at() {
              return a(pe).at;
            },
            get pressed() {
              return a(pe).pressed;
            },
            get lock() {
              return a(te);
            },
            onchoose: se,
            oncancel: be,
            onhighlight: (ne, Le) => _o(Le)
          });
        }
      };
      Ie(ke, (U) => {
        a(pe) && U(Ve);
      });
    }
    var Ke = P(ke, 2);
    {
      var J = (U) => {
        {
          let te = he(() => Io && a(x).pressed);
          Co(U, {
            get pie() {
              return a(x).pie;
            },
            get at() {
              return a(x).at;
            },
            get pressed() {
              return a(x).pressed;
            },
            get lock() {
              return a(te);
            },
            onchoose: O,
            oncancel: B,
            onhighlight: (ne, Le) => _o(Le)
          });
        }
      };
      Ie(Ke, (U) => {
        a(x) && U(J);
      });
    }
    ge(() => {
      H = tt(ve, 1, "grip svelte-f6d2vr", null, H, {
        active: a(G),
        open: dt.shown
      }), fe(_e, "aria-expanded", dt.shown), fe(_e, "title", dt.shown ? "Hide the panels" : "Show the panels"), fe(_e, "aria-label", dt.shown ? "Hide the panels" : "Show the panels"), re(Q, dt.shown ? "\xBB" : "\xAB");
    }), ee("pointerdown", ve, Se), ee("click", _e, () => ao(!dt.shown)), q(t, Me), _t();
  }
  on([
    "pointerdown",
    "contextmenu",
    "keydown",
    "click",
    "dblclick"
  ]);
  var Xk = ie('<div class="release svelte-1dqac8y" role="status">Release<br/>to<br/> </div>'), Kk = ie('<div class="tool-group-label svelte-1dqac8y"> </div>'), Jk = ie('<button type="button"><span class="tool-key svelte-1dqac8y"> </span> <span class="tool-name svelte-1dqac8y"> </span> <span class="tool-price svelte-1dqac8y"> </span></button>'), Qk = ie("<!> <!>", 1), Zk = ie('<nav aria-label="City tools" data-shake=""><!> <div role="separator" aria-orientation="vertical" aria-label="Resize the tools" title="Drag to resize; double-click for its own width"></div> <h2><button type="button" class="pie-button svelte-1dqac8y" aria-label="Open the tool pie">\u{1F967}</button> Tools</h2> <div></div> <a class="support svelte-1dqac8y" href="https://www.patreon.com/DonHopkins" target="_blank" rel="noopener noreferrer" title="Don Hopkins on Patreon: Micropolis is free software"><span aria-hidden="true">\u{1F64F}</span> Please Support<br/>Free Software <span class="heart svelte-1dqac8y" aria-hidden="true">\u2665</span></a> <div class="info svelte-1dqac8y"><a target="_blank" rel="noopener" class="svelte-1dqac8y">About</a> <a target="_blank" rel="noopener" class="svelte-1dqac8y">License</a></div></nav>'), eS = ie('<div role="separator" aria-orientation="vertical" aria-label="Pull out the tools" title="Pull out the tools"></div> <button type="button" class="toggle svelte-1dqac8y" data-shake=""> </button> <!>', 1);
  function tS(t, e) {
    St(e, true);
    function n(O) {
      Ct.setActiveTool(O);
    }
    const r = 4, i = 6;
    let o = X(null), c = X(false), u = X(null), f = X(null), h = X(null), v = X(false), g = X(false);
    ft(() => {
      const O = a(f);
      if (!O) return;
      const B = () => {
        const ce = O.offsetWidth - O.clientWidth;
        if (R(v, ce <= 0 && O.scrollHeight > O.clientHeight, true), ce <= 0) {
          R(h, null);
          return;
        }
        const ae = O.style.width;
        O.style.width = "max-content";
        const ye = O.getBoundingClientRect().width;
        O.style.width = ae, R(h, Math.ceil(ye + ce), true);
      }, z = new ResizeObserver(B);
      return z.observe(O), B(), () => z.disconnect();
    });
    function m(O) {
      var _a2;
      R(c, true);
      const B = O.currentTarget;
      B.setPointerCapture(O.pointerId);
      const z = O.clientX, ce = rn.width, ae = ((_a2 = a(u)) == null ? void 0 : _a2.getBoundingClientRect().width) ?? Or, ye = ae <= Or + 1;
      R(o, ye ? "close" : null, true);
      const G = (Te) => {
        const pe = ae + (Te.clientX - z);
        R(o, ye ? pe > Or + i ? null : "close" : pe < Or - r ? "close" : null, true), Si(pe);
      }, le = () => {
        B.removeEventListener("pointermove", G), B.removeEventListener("pointerup", le), B.removeEventListener("pointercancel", le), a(o) === "close" && (Si(ce), oo()), R(o, null), R(c, false);
      };
      B.addEventListener("pointermove", G), B.addEventListener("pointerup", le), B.addEventListener("pointercancel", le);
    }
    function k(O) {
      const B = O.target;
      O.button !== 0 || B !== O.currentTarget && !B.classList.contains("tools") || (O.preventDefault(), m(O));
    }
    function x(O) {
      if (rn.shown) return;
      R(c, true);
      const B = O.currentTarget;
      B.setPointerCapture(O.pointerId);
      const z = O.clientX;
      Si(Or), oo(), R(o, "open");
      const ce = (ye) => {
        Si(Math.max(Or, ye.clientX - z));
      }, ae = () => {
        B.removeEventListener("pointermove", ce), B.removeEventListener("pointerup", ae), B.removeEventListener("pointercancel", ae), R(o, null), R(c, false);
      };
      B.addEventListener("pointermove", ce), B.addEventListener("pointerup", ae), B.addEventListener("pointercancel", ae);
    }
    var b = eS(), A = vt(b);
    let L;
    var _ = P(A, 2), N = M(_, true);
    S(_);
    var T = P(_, 2);
    {
      var I = (O) => {
        var B = Zk();
        let z, ce;
        var ae = M(B);
        {
          var ye = (Z) => {
            var we = Xk(), _e = P(M(we), 4, true);
            S(we), ge(() => re(_e, a(o) === "open" ? "Open" : "Close")), q(Z, we);
          };
          Ie(ae, (Z) => {
            a(o) && Z(ye);
          });
        }
        var G = P(ae, 2);
        let le;
        var Te = P(G, 2);
        let pe;
        var Ce = M(Te);
        Gn(Ce, (Z, we) => Xn == null ? void 0 : Xn(Z, we), () => `The tool pie: every tool around the pointer. Press the right button anywhere on the map, flick toward a tool, let go.
\u2022 Shift-drag (or middle-drag) moves the map.
\u2022 Hold Ctrl to draw straight.
\u2022 Wheel zooms.
\u2022 Space pauses, 1 to 9 set the speed.
\u2022 Know the pie? Drag this palette's edge closed for more map. Press ? for every key.`), sn(), S(Te);
        var se = P(Te, 2);
        let be;
        ct(se, 21, () => jl, (Z) => Z.id, (Z, we) => {
          var _e = Qk(), Q = vt(_e);
          {
            var ke = (Ke) => {
              var J = Kk(), U = M(J, true);
              S(J), ge(() => re(U, a(we).label)), q(Ke, J);
            };
            Ie(Q, (Ke) => {
              a(we).label && Ke(ke);
            });
          }
          var Ve = P(Q, 2);
          ct(Ve, 17, () => a(we).tools, (Ke) => Ke.id, (Ke, J) => {
            var U = Jk();
            let te;
            var ne = M(U), Le = M(ne, true);
            S(ne);
            var Re = P(ne, 2), ut = M(Re, true);
            S(Re);
            var Y = P(Re, 2), ue = M(Y, true);
            S(Y), S(U), ge((V, Ye) => {
              te = tt(U, 1, "tool-item svelte-1dqac8y", null, te, {
                active: Ct.activeToolId === a(J).id
              }), U.disabled = a(J).disabled, fe(U, "title", V), re(Le, a(J).shortcut ? `${a(J).shortcut}:` : ""), re(ut, a(J).label), re(ue, Ye);
            }, [
              () => a(J).disabled ? `${a(J).label}: not yet` : `${a(J).shortcut}: ${kd(a(J))}`,
              () => Xl(a(J))
            ]), ee("click", U, () => n(a(J).id)), q(Ke, U);
          }), q(Z, _e);
        }), S(se), un(se, (Z) => R(f, Z), () => a(f));
        var Se = P(se, 2), Me = P(Se, 2), ve = M(Me), H = P(ve, 2);
        S(Me), S(B), un(B, (Z) => R(u, Z), () => a(u)), ge((Z, we) => {
          z = tt(B, 1, "toolbar svelte-1dqac8y", null, z, {
            closing: a(o) === "close",
            opening: a(o) === "open",
            sized: rn.width !== null
          }), ce = Et(B, "", ce, {
            width: rn.width !== null ? `${rn.width}px` : null,
            "min-width": rn.width === null && a(h) ? `${a(h)}px` : null
          }), le = tt(G, 1, "resize svelte-1dqac8y", null, le, {
            active: a(c)
          }), pe = tt(Te, 1, "title svelte-1dqac8y", null, pe, {
            under: a(g)
          }), be = tt(se, 1, "tools svelte-1dqac8y", null, be, {
            "overlay-bar": a(v)
          }), fe(ve, "href", Z), fe(H, "href", we);
        }, [
          () => zn("/about.html"),
          () => zn("/license.html")
        ]), ee("pointerdown", B, k), ee("pointerdown", G, m), ee("dblclick", G, () => Si(null)), ee("pointerdown", Ce, (Z) => {
          Z.preventDefault(), Z.currentTarget.setPointerCapture(Z.pointerId), vu(Z.clientX, Z.clientY);
        }), ee("contextmenu", Ce, (Z) => Z.preventDefault()), ee("keydown", Ce, (Z) => {
          if (Z.key !== "Enter" && Z.key !== " ") return;
          Z.preventDefault();
          const we = Z.currentTarget.getBoundingClientRect();
          vu(we.left + we.width / 2, we.top + we.height / 2);
        }), An("scroll", se, (Z) => R(g, Z.currentTarget.scrollTop > 0)), ee("click", Se, function(...Z) {
          Mg == null ? void 0 : Mg.apply(this, Z);
        }), q(O, B);
      };
      Ie(T, (O) => {
        rn.shown && O(I);
      });
    }
    ge(() => {
      L = tt(A, 1, "grip svelte-1dqac8y", null, L, {
        active: a(c),
        open: rn.shown
      }), fe(_, "aria-expanded", rn.shown), fe(_, "title", rn.shown ? "Hide the tools (the tool pie has them all)" : "Show the tools"), fe(_, "aria-label", rn.shown ? "Hide the tools" : "Show the tools"), re(N, rn.shown ? "\xAB" : "\xBB");
    }), ee("pointerdown", A, x), ee("click", _, function(...O) {
      oo == null ? void 0 : oo.apply(this, O);
    }), q(t, b), _t();
  }
  on([
    "pointerdown",
    "click",
    "dblclick",
    "contextmenu",
    "keydown"
  ]);
  var nS = ie('<span class="coords svelte-zc36ri"> </span>'), rS = ie('<div data-shake="" aria-live="polite" role="status"><button type="button" class="open svelte-zc36ri" title="Show in the side panel"><span class="message-text svelte-zc36ri"> </span> <!></button></div>');
  function iS(t, e) {
    St(e, true);
    function n() {
      const k = K.messageIndex;
      k < 0 || (Zf({
        index: k,
        important: K.messageImportant
      }) && jn.show(k) ? Di("notice") : Di("messages"));
    }
    const r = "Welcome to Micropolis.", i = he(() => K.messageIndex >= 0 ? Oi(K.messageIndex) : r), o = he(() => K.messageIndex >= 0 && K.messageX >= 0);
    var c = rS();
    let u;
    var f = M(c), h = M(f), v = M(h, true);
    S(h);
    var g = P(h, 2);
    {
      var m = (k) => {
        var x = nS(), b = M(x);
        S(x), ge(() => re(b, `(${K.messageX ?? ""}, ${K.messageY ?? ""})`)), q(k, x);
      };
      Ie(g, (k) => {
        a(o) && k(m);
      });
    }
    S(f), S(c), ge(() => {
      u = tt(c, 1, "message-bar svelte-zc36ri", null, u, {
        important: K.messageImportant
      }), f.disabled = K.messageIndex < 0, re(v, a(i));
    }), ee("click", f, n), q(t, c), _t();
  }
  on([
    "click"
  ]);
  const Hu = [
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
  ], sS = [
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
  ], qu = (t) => Hu[t - 1] ?? Hu[0], es = (t) => sS[t - 1] ?? String(t);
  var oS = ie('<div class="zone-panel svelte-149p5rt" data-shake="" role="dialog"><div class="zone-header svelte-149p5rt"><span class="zone-title svelte-149p5rt"> </span> <span class="zone-tile svelte-149p5rt"> </span> <button type="button" class="zone-close svelte-149p5rt">Close</button></div> <dl class="zone-stats svelte-149p5rt"><div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Density</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Land value</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Crime</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Pollution</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Growth</dt> <dd class="svelte-149p5rt"> </dd></div></dl></div>');
  function aS(t, e) {
    St(e, true);
    const n = he(() => K.zoneStatus);
    function r() {
      K.clearZoneStatus();
    }
    var i = $n(), o = vt(i);
    {
      var c = (u) => {
        var f = oS(), h = M(f), v = M(h), g = M(v, true);
        S(v);
        var m = P(v, 2), k = M(m);
        S(m);
        var x = P(m, 2);
        S(h);
        var b = P(h, 2), A = M(b), L = P(M(A), 2), _ = M(L, true);
        S(L), S(A);
        var N = P(A, 2), T = P(M(N), 2), I = M(T, true);
        S(T), S(N);
        var O = P(N, 2), B = P(M(O), 2), z = M(B, true);
        S(B), S(O);
        var ce = P(O, 2), ae = P(M(ce), 2), ye = M(ae, true);
        S(ae), S(ce);
        var G = P(ce, 2), le = P(M(G), 2), Te = M(le, true);
        S(le), S(G), S(b), S(f), ge((pe, Ce, se, be, Se, Me, ve) => {
          fe(f, "aria-label", `Zone query: ${pe ?? ""}`), re(g, Ce), re(k, `Tile ${a(n).x ?? ""}, ${a(n).y ?? ""}`), re(_, se), re(I, be), re(z, Se), re(ye, Me), re(Te, ve);
        }, [
          () => qu(a(n).tileCategory),
          () => qu(a(n).tileCategory),
          () => es(a(n).populationDensity),
          () => es(a(n).landValue),
          () => es(a(n).crimeRate),
          () => es(a(n).pollution),
          () => es(a(n).growthRate)
        ]), ee("click", x, r), q(u, f);
      };
      Ie(o, (u) => {
        a(n).visible && Ct.activeToolId === "query" && u(c);
      });
    }
    q(t, i), _t();
  }
  on([
    "click"
  ]);
  class lS {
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
    deposit(e, n, r, i, o, c, u = 6) {
      const [f, h] = this.worldToLayer(e, n), v = Math.max(1, u / this.scale), g = v * v, m = Math.max(0, Math.floor(f - v)), k = Math.min(this.width - 1, Math.ceil(f + v)), x = Math.max(0, Math.floor(h - v)), b = Math.min(this.height - 1, Math.ceil(h + v));
      for (let A = x; A <= b; A++) for (let L = m; L <= k; L++) {
        const _ = L - f, N = A - h;
        if (_ * _ + N * N > g) continue;
        const T = 1 - Math.sqrt(_ * _ + N * N) / v, I = (A * this.width + L) * 4, O = c * T;
        this.data[I] = Math.min(255, this.data[I] + r * O), this.data[I + 1] = Math.min(255, this.data[I + 1] + i * O), this.data[I + 2] = Math.min(255, this.data[I + 2] + o * O), this.data[I + 3] = Math.min(255, this.data[I + 3] + O * 255);
      }
    }
    depositHex(e, n, r, i, o) {
      const c = cS(r);
      this.deposit(e, n, c[0], c[1], c[2], i, o);
    }
    fillFromTileGrid(e, n, r, i, o = 16, c = 16) {
      const u = uS(e, n * r);
      for (let f = 0; f < this.height; f++) for (let h = 0; h < this.width; h++) {
        const v = (h + 0.5) * this.scale / o, g = (f + 0.5) * this.scale / c, m = Math.min(n - 1, Math.max(0, Math.floor(v))), k = Math.min(r - 1, Math.max(0, Math.floor(g))), x = e[k * n + m] ?? 0, b = u > 0 ? x / u : 0, [A, L, _, N] = i(b), T = (f * this.width + h) * 4;
        this.data[T] = A, this.data[T + 1] = L, this.data[T + 2] = _, this.data[T + 3] = N;
      }
    }
    smooth(e = 1) {
      for (let n = 0; n < e; n++) this.diffuse(1);
    }
    step() {
      this.diffuse(this.fade);
    }
    diffuse(e) {
      const { data: n, scratch: r, width: i, height: o, flow: c } = this;
      for (let u = 1; u < o - 1; u++) for (let f = 1; f < i - 1; f++) {
        const h = (u * i + f) * 4;
        for (let v = 0; v < 4; v++) {
          const g = h + v, m = (n[g - 4] + n[g + 4] + n[g - i * 4] + n[g + i * 4] + n[g]) / 5;
          r[g] = Math.min(255, m * c + n[g] * (1 - c) * e);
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
  function cS(t) {
    const e = t.replace("#", ""), n = parseInt(e.length === 3 ? e.split("").map((r) => r + r).join("") : e, 16);
    return [
      n >> 16 & 255,
      n >> 8 & 255,
      n & 255
    ];
  }
  function uS(t, e) {
    let n = 0;
    for (let r = 0; r < e; r++) {
      const i = t[r] ?? 0;
      i > n && (n = i);
    }
    return n;
  }
  const Bi = /* @__PURE__ */ new Map();
  function dS(t, e, n, r) {
    let i = Bi.get(t);
    return i || (i = {
      layer: new lS(t, {
        worldWidth: e,
        worldHeight: n,
        scale: 2,
        flow: (r == null ? void 0 : r.flow) ?? 0.4,
        fade: (r == null ? void 0 : r.fade) ?? 0.988
      }),
      blend: (r == null ? void 0 : r.blend) ?? "source-over",
      animate: r == null ? void 0 : r.animate
    }, Bi.set(t, i)), i.layer;
  }
  function fS(t) {
    var _a2;
    return (_a2 = Bi.get(t)) == null ? void 0 : _a2.layer;
  }
  function hS(t, e, n, r = "source-over") {
    const i = e.getCanvas(), o = n.screenToWorldPixel([
      0,
      0
    ]), c = n.screenToWorldPixel([
      n.screenWidth,
      n.screenHeight
    ]), u = Math.max(0, Math.min(o[0], c[0])), f = Math.max(0, Math.min(o[1], c[1])), h = Math.min(e.worldWidth, Math.max(o[0], c[0])), v = Math.min(e.worldHeight, Math.max(o[1], c[1])), g = Math.floor(u / e.scale), m = Math.floor(f / e.scale), k = Math.max(1, Math.ceil((h - u) / e.scale)), x = Math.max(1, Math.ceil((v - f) / e.scale)), [b, A] = n.worldPixelToScreen([
      u,
      f
    ]), [L, _] = n.worldPixelToScreen([
      h,
      v
    ]), N = L - b, T = _ - A;
    t.save(), t.globalCompositeOperation = r, t.drawImage(i, g, m, k, x, b, A, N, T), t.restore();
  }
  function pS() {
    for (const t of Bi.values()) t.animate && t.layer.step();
  }
  function mS() {
    return [
      ...Bi.keys()
    ];
  }
  function gS(t) {
    var _a2;
    return ((_a2 = Bi.get(t)) == null ? void 0 : _a2.blend) ?? "source-over";
  }
  var vS = ie('<canvas class="atmospheric-layer-canvas svelte-kh3ffg" aria-hidden="true"></canvas>');
  function yS(t, e) {
    St(e, true);
    let n = X(null);
    function r() {
      if (!a(n)) return;
      const c = a(n).getContext("2d");
      if (c) {
        c.clearRect(0, 0, a(n).width, a(n).height);
        for (const u of mS()) {
          const f = fS(u);
          f && hS(c, f, e.viewport, gS(u));
        }
      }
    }
    ft(() => {
      e.viewport.panX, e.viewport.panY, e.viewport.zoom, e.viewport.screenWidth, e.viewport.screenHeight, r();
    }), ft(() => {
      a(n) && (a(n).width = e.viewport.screenWidth, a(n).height = e.viewport.screenHeight, r());
    });
    var i = {
      refresh: r
    }, o = vS();
    return un(o, (c) => R(n, c), () => a(n)), q(t, o), _t(i);
  }
  function bS(t, e) {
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
    for (let o = 0; o < r.length; o++) {
      const c = r[o];
      if (!c || c.frame === 0) continue;
      const u = ey(e, c.type);
      u && i.push({
        id: `engine-${c.type}-${o}`,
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
  const Vu = {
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
  }, wS = 6, kS = 2;
  function th(t, e, n, r) {
    const i = [];
    let o = e;
    const c = t.toUpperCase();
    for (const u of c) {
      const f = Vu[u] ?? Vu[" "];
      for (const h of f) {
        for (const [v, g] of h) i.push({
          x: o + v * r,
          y: n + g * r
        });
        if (i.length > 0) {
          const v = i[i.length - 1];
          i.push({
            x: v.x,
            y: v.y
          });
        }
      }
      o += (wS + kS) * r;
    }
    return i;
  }
  function nh(t, e) {
    const n = [];
    for (let r = 0; r < t.length - 1; r++) {
      const i = t[r], o = t[r + 1], c = o.x - i.x, u = o.y - i.y, f = Math.hypot(c, u);
      if (f < 0.5) continue;
      const h = Math.atan2(u, c), v = Math.max(1, Math.ceil(f / e));
      for (let g = 0; g < v; g++) {
        const m = g / v;
        n.push({
          x: i.x + c * m,
          y: i.y + u * m,
          heading: h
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
  const SS = [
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
  ], _S = "skywriting-smoke", to = 14, xS = 0.55, TS = 8, ES = 2;
  let Sr = X(false), _r = X(960), xr = X(320), Pi = X(0), wc = X("#ff6688"), Ur = X(false), Nn = X(null);
  const Yu = /* @__PURE__ */ new Set();
  function rh() {
    const t = K.wasmModule, e = 16;
    return {
      w: ((t == null ? void 0 : t.WORLD_W) ?? 120) * e,
      h: ((t == null ? void 0 : t.WORLD_H) ?? 100) * e
    };
  }
  function AS() {
    const { w: t, h: e } = rh();
    return dS(_S, t, e, {
      animate: true
    });
  }
  function ju(t, e, n) {
    AS().depositHex(t, e, n, xS, TS);
  }
  function ih() {
    return R(Sr, !a(Sr)), a(Sr) && R(Nn, null), a(Sr);
  }
  function Gu() {
    return a(Sr);
  }
  function PS(t) {
    if (!a(Sr) || t.target instanceof HTMLInputElement || t.target instanceof HTMLTextAreaElement) return false;
    const e = t.key;
    return e === "ArrowLeft" ? (R(_r, a(_r) - to), R(Pi, Math.PI, true), R(Ur, true), t.preventDefault(), true) : e === "ArrowRight" ? (R(_r, a(_r) + to), R(Pi, 0), R(Ur, true), t.preventDefault(), true) : e === "ArrowUp" ? (R(xr, a(xr) - to), R(Pi, -Math.PI / 2), R(Ur, true), t.preventDefault(), true) : e === "ArrowDown" ? (R(xr, a(xr) + to), R(Pi, Math.PI / 2), R(Ur, true), t.preventDefault(), true) : e === " " ? (R(Ur, true), t.preventDefault(), true) : e.length === 1 && /[a-zA-Z0-9!?.\- ]/.test(e) ? (CS(e), t.preventDefault(), true) : false;
  }
  function MS(t) {
    return a(Sr) ? t.key === " " ? (R(Ur, false), true) : [
      "ArrowLeft",
      "ArrowRight",
      "ArrowUp",
      "ArrowDown"
    ].includes(t.key) ? (R(Ur, false), true) : false : false;
  }
  function CS(t) {
    const n = th(t, a(_r), a(xr), 12), r = nh(n, 4);
    r.length !== 0 && R(Nn, {
      text: t,
      color: a(wc),
      path: r,
      index: 0
    }, true);
  }
  function sh(t, e = {}) {
    const { w: n, h: r } = rh(), i = e.pixelScale ?? 12, o = th(t, e.centerWorldX ?? n * 0.15, e.centerWorldY ?? r * 0.2, i), c = nh(o, 4);
    c.length !== 0 && (R(_r, c[0].x, true), R(xr, c[0].y, true), R(Nn, {
      text: t,
      color: e.color ?? a(wc),
      path: c,
      index: 0
    }, true), oh());
  }
  function RS() {
    if (pS(), a(Sr) && a(Ur) && ju(a(_r), a(xr), a(wc)), a(Nn)) {
      for (let t = 0; t < ES && a(Nn).index < a(Nn).path.length; t++) {
        const e = a(Nn).path[a(Nn).index];
        a(Nn).index += 1, R(_r, e.x, true), R(xr, e.y, true), R(Pi, e.heading, true), ju(e.x, e.y, a(Nn).color);
      }
      a(Nn).index >= a(Nn).path.length && R(Nn, null);
    }
    oh();
  }
  function oh() {
    const t = [];
    (a(Sr) || a(Nn)) && t.push({
      id: "skywriting-airplane",
      source: "plugin",
      manifestId: "airplane",
      packId: "classic",
      frame: 2,
      worldX: a(_r),
      worldY: a(xr),
      heading: a(Pi),
      zIndex: 100
    }), Ym(t);
  }
  function IS() {
    const t = K.cityPop;
    for (const e of SS) t >= e.pop && !Yu.has(e.pop) && (Yu.add(e.pop), sh(e.message, {
      color: e.color
    }));
  }
  var LS = ie("<!> <!>", 1), OS = ie('<div class="software-sprite-layer svelte-ulsoaj" aria-hidden="true"><!></div>');
  function FS(t, e) {
    St(e, true);
    let n = Mt(e, "simulator", 3, null), r = Mt(e, "draw", 3, true), i = X(null);
    const o = he(vs), c = he(() => e.getViewport() ?? null);
    function u() {
      var _a2, _b2;
      const k = ((_a2 = n()) == null ? void 0 : _a2.micropolis) ?? null;
      k && Vm(bS(k, "classic")), IS(), RS(), (_b2 = a(i)) == null ? void 0 : _b2.refresh();
    }
    function f(k) {
      if (k.key === "`" || k.key === "F9") {
        const x = ih();
        console.info(`Skywriting pilot: ${x ? "ON" : "OFF"} (arrows + space = smoke, type letters to paint)`), k.preventDefault();
        return;
      }
      Gu() && PS(k);
    }
    function h(k) {
      Gu() && MS(k);
    }
    ft(() => {
      K.cityPop, K.mapRevision, u();
    }), ft(() => {
      if (typeof requestAnimationFrame > "u") return;
      let k = 0;
      const x = () => {
        u(), k = requestAnimationFrame(x);
      };
      return k = requestAnimationFrame(x), () => cancelAnimationFrame(k);
    });
    var v = OS();
    An("keydown", Wr, f), An("keyup", Wr, h);
    var g = M(v);
    {
      var m = (k) => {
        var x = LS(), b = vt(x);
        un(yS(b, {
          get viewport() {
            return a(c);
          }
        }), (_) => R(i, _, true), () => a(i));
        var A = P(b, 2);
        {
          var L = (_) => {
            var N = $n(), T = vt(N);
            ct(T, 17, () => a(o), (I) => I.id, (I, O) => {
              eh(I, {
                get instance() {
                  return a(O);
                },
                get viewport() {
                  return a(c);
                }
              });
            }), q(_, N);
          };
          Ie(A, (_) => {
            r() && _(L);
          });
        }
        q(k, x);
      };
      Ie(g, (k) => {
        a(c) && k(m);
      });
    }
    S(v), q(t, v), _t();
  }
  var DS = ie("<div></div>"), NS = ie('<div class="cursor-label svelte-fhhs4o"> </div>'), US = ie('<div class="cursor-avatar svelte-fhhs4o" aria-hidden="true"></div>'), BS = ie("<!> <!> <!>", 1), $S = ie('<div class="cursor-layer-root" aria-hidden="true"></div>'), WS = ie('<div class="cursor-layer-dev svelte-fhhs4o" aria-hidden="true"></div>'), zS = ie("<!> <!>", 1);
  function HS(t, e) {
    St(e, true);
    let n = Mt(e, "backend", 3, "dom"), r = Mt(e, "presences", 19, () => []), i = Mt(e, "dev", 3, false), o = Mt(e, "domFrameRects", 19, () => ({}));
    const c = he(() => n() === "webgpu" || n() === "both"), u = he(() => n() === "dom" || n() === "svg" || n() === "both");
    ft(() => {
      a(c) && e.sink && e.sink.setPresences(r());
    });
    const f = Rt(_m()), h = he(() => r().filter((I) => {
      var _a2;
      return I.visible ? (((_a2 = I.representations.dom) == null ? void 0 : _a2.length) ?? 0) > 0 ? true : a(u) && I.anchorSpace === "world-tile" : false;
    }));
    function v(I) {
      var _a2;
      const O = I.playerId, B = [];
      return I.anchorSpace === "world-tile" && B.push(`editing-tool-cursor/${O}/inner/bounds`, `editing-tool-cursor/${O}/outer/bounds`), (I.anchorSpace === "screen" || ((_a2 = I.avatar) == null ? void 0 : _a2.attachTo) === "pointer") && B.push(`pointer-cursors/${O}/hotspot/point`), I.avatar && B.push(`player-avatars/${O}/icon/bounds`), B;
    }
    function g() {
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
      if (!a(c) || !e.stage) return;
      const I = k();
      Object.keys(I).length > 0 && e.stage.measureWrite({
        op: "write",
        schema_version: 1,
        patches: I
      }), e.stage.render();
      const O = g();
      if (O.length > 0) {
        const B = e.stage.measurePatch(O, f.frame);
        Sm(f, B);
      }
    }
    function b(I) {
      return f.values[I];
    }
    ft(() => {
      r(), e.localPointer, x();
    });
    var A = zS(), L = vt(A);
    {
      var _ = (I) => {
        var O = $S();
        ct(O, 21, () => a(h), (B) => B.playerId, (B, z) => {
          var ce = BS(), ae = vt(ce);
          {
            var ye = (Se) => {
              const Me = he(() => o()[a(z).playerId]), ve = he(() => b(`editing-tool-cursor/${a(z).playerId}/outer/bounds`));
              var H = $n(), Z = vt(H);
              {
                var we = (_e) => {
                  const Q = he(() => a(Me) ?? a(ve).bounds);
                  var ke = DS();
                  let Ve;
                  ge(() => {
                    Ve = tt(ke, 1, "cursor-tool-frame svelte-fhhs4o", null, Ve, {
                      local: a(z).local
                    }), Et(ke, `left:${a(Q).x ?? ""}px; top:${a(Q).y ?? ""}px; width:${a(Q).w ?? ""}px; height:${a(Q).h ?? ""}px;`);
                  }), q(_e, ke);
                };
                Ie(Z, (_e) => {
                  var _a2;
                  (a(Me) || ((_a2 = a(ve)) == null ? void 0 : _a2.bounds)) && _e(we);
                });
              }
              q(Se, H);
            }, G = he(() => m(a(z)).includes("label") || m(a(z)).length === 0 && a(z).anchorSpace === "world-tile");
            Ie(ae, (Se) => {
              a(G) && Se(ye);
            });
          }
          var le = P(ae, 2);
          {
            var Te = (Se) => {
              const Me = he(() => b(`editing-tool-cursor/${a(z).playerId}/outer/bounds`));
              var ve = $n(), H = vt(ve);
              {
                var Z = (we) => {
                  var _e = NS(), Q = M(_e, true);
                  S(_e), ge(() => {
                    Et(_e, `left:${a(Me).bounds.x ?? ""}px; top:${a(Me).bounds.y + a(Me).bounds.h}px;`), re(Q, a(z).toolId);
                  }), q(we, _e);
                };
                Ie(H, (we) => {
                  var _a2;
                  ((_a2 = a(Me)) == null ? void 0 : _a2.bounds) && we(Z);
                });
              }
              q(Se, ve);
            }, pe = he(() => m(a(z)).includes("label"));
            Ie(le, (Se) => {
              a(pe) && Se(Te);
            });
          }
          var Ce = P(le, 2);
          {
            var se = (Se) => {
              const Me = he(() => b(`player-avatars/${a(z).playerId}/icon/bounds`));
              var ve = $n(), H = vt(ve);
              {
                var Z = (we) => {
                  var _e = US();
                  ge(() => Et(_e, `left:${a(Me).bounds.x ?? ""}px; top:${a(Me).bounds.y ?? ""}px; width:${a(Me).bounds.w ?? ""}px; height:${a(Me).bounds.h ?? ""}px;`)), q(we, _e);
                };
                Ie(H, (we) => {
                  var _a2;
                  ((_a2 = a(Me)) == null ? void 0 : _a2.bounds) && we(Z);
                });
              }
              q(Se, ve);
            }, be = he(() => m(a(z)).includes("avatar") && a(z).avatar);
            Ie(Ce, (Se) => {
              a(be) && Se(se);
            });
          }
          q(B, ce);
        }), S(O), q(I, O);
      };
      Ie(L, (I) => {
        a(u) && I(_);
      });
    }
    var N = P(L, 2);
    {
      var T = (I) => {
        var O = WS();
        ge(() => Et(O, `left:${e.localPointer.x ?? ""}px; top:${e.localPointer.y ?? ""}px;`)), q(I, O);
      };
      Ie(N, (I) => {
        i() && e.localPointer && !e.stage && I(T);
      });
    }
    q(t, A), _t();
  }
  const Bl = "SNAPSHOT.yml", $l = "programs/micropolis/city.mop", ah = "programs/micropolis/city.yml", Xu = new TextEncoder(), Ku = new TextDecoder();
  function qS(t, e, n, r = {}, i = "micropolis") {
    const o = {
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
          Bl,
          Xu.encode(Dl(o))
        ],
        [
          $l,
          lo(t, e)
        ],
        [
          ah,
          Xu.encode(Dl(c))
        ]
      ]
    };
  }
  function VS(t, e, n) {
    var _a2;
    const r = (h) => {
      var _a3;
      return (_a3 = n.find(([v]) => v === h)) == null ? void 0 : _a3[1];
    }, i = r(Bl);
    if (!i) throw new Error(`a snapshot has ${Bl}`);
    const o = Ii(Ku.decode(i));
    if ((o == null ? void 0 : o.format) !== "snapshot" || o.version !== 1 || ((_a2 = o.requires) == null ? void 0 : _a2.program) !== "micropolis") throw new Error("not a Micropolis snapshot");
    const c = r($l);
    if (!c) throw new Error(`the snapshot has no ${$l}`);
    if (!Ml(t, e, c)) throw new Error("the engine could not load the snapshot's city");
    const u = r(ah), f = u ? Ii(Ku.decode(u)) : {};
    return f.name && e.setCityName(f.name), {
      header: o,
      sidecar: f
    };
  }
  function YS(t, e, n, r) {
    const i = {
      take() {
        const o = r.get();
        return qS(t.micropolisengine, t.micropolis, t.ticks, {
          ...o ? {
            view: o
          } : {},
          tool: r.tool(),
          speed: t.speed.id,
          paused: t.paused,
          ...jS()
        });
      },
      put(o) {
        const c = o instanceof Map ? [
          ...o
        ] : o, { header: u, sidecar: f } = VS(t.micropolisengine, t.micropolis, c);
        return t.ticks = u.cycles, f.view && r.set(f.view), f.speed && t.setSpeed($i(f.speed)), f.ui && Qf({
          ui: f.ui
        }), t.syncMapViews(), t.render(), f;
      },
      commands: e,
      log: n,
      ticks: () => t.ticks,
      onMessage(o) {
        return K.onCityMessage((c) => o({
          ...c,
          month: c.month + 1,
          text: Oi(c.index)
        }));
      },
      stats() {
        const o = t.micropolis;
        return {
          name: String(o.cityName),
          ticks: t.ticks,
          year: Number(o.cityYear),
          month: Number(o.cityMonth) + 1,
          funds: Number(o.totalFunds),
          population: Number(o.cityPop),
          score: Number(o.cityScore),
          tax: Number(o.cityTax),
          paused: t.paused
        };
      },
      restart(o) {
        t.setPaused(true);
        const c = t.micropolis;
        c.seedRandom(o), c.loadCity(t.cityFileName), c.seedRandom(o), c.speedCycle = 0, c.simLoops = 0, t.ticks = 0, t.syncMapViews(), t.drawViews();
      },
      step(o) {
        var _a2;
        const c = t.micropolis, u = c.simPaused;
        c.simPaused = false, c.setSpeed(t.speed.engineSpeed), c.setPasses(t.speed.passes);
        for (let f = 0; f < o; f++) t.ticks % (((_a2 = t.speed) == null ? void 0 : _a2.every) ?? 1) === 0 && c.simTick(), t.ticks += 1, c.animateTiles();
        c.simPaused = u, t.syncMapViews(), t.drawViews();
      }
    };
    return globalThis.micropolisPort = i, XS(i), i;
  }
  function jS() {
    const { ui: t, messages: e } = Ul("", "snapshot");
    return {
      ui: t,
      messages: e
    };
  }
  function GS(t) {
    try {
      const { hostname: e, protocol: n } = new URL(t);
      return e === "localhost" || e === "127.0.0.1" ? true : n === "https:" && (e === "hyperties.org" || e.endsWith(".hyperties.org"));
    } catch {
      return false;
    }
  }
  let Ju = false, Qu = false;
  function XS(t) {
    typeof window > "u" || Ju || (Ju = true, window.addEventListener("message", async (e) => {
      const n = e.data;
      if (!n || n.micropolis !== "call" || !GS(e.origin) || !e.source) return;
      const r = (i) => e.source.postMessage({
        micropolis: "reply",
        id: n.id,
        ...i
      }, e.origin);
      !Qu && e.source === window.parent && (Qu = true, t.onMessage((i) => window.parent.postMessage({
        micropolis: "event",
        kind: "message",
        message: i
      }, e.origin)));
      try {
        const i = Array.isArray(n.args) ? n.args : [];
        let o;
        if (n.method === "take") o = t.take();
        else if (n.method === "put") o = t.put(i[0]);
        else if (n.method === "ticks") o = t.ticks();
        else if (n.method === "stats") o = t.stats();
        else if (n.method === "restart") o = t.restart(Number(i[0] ?? 1));
        else if (n.method === "step") o = t.step(Number(i[0] ?? 1));
        else if (n.method === "dispatch") o = await t.commands.dispatch(String(i[0]), {
          source: "panel",
          ...i[1] ?? {}
        });
        else throw new Error(`no such call: ${n.method}`);
        r({
          ok: true,
          result: structuredClone(o)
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
  var KS = ie('<div class="view-container svelte-1cyu9st" role="application" aria-label="Micropolis"><!> <div class="play-main svelte-1cyu9st"><div class="map-stack svelte-1cyu9st"><!> <!> <!> <!> <!> <!> <!></div> <!></div> <!> <!> <!></div>');
  d_ = function(t, e) {
    St(e, true);
    let n = null, r = X(null), i = null, o = X(false);
    const c = vw();
    let u = X(null), f = X(false);
    ft(() => {
      const Q = () => R(f, !!document.pointerLockElement);
      return document.addEventListener("pointerlockchange", Q), () => document.removeEventListener("pointerlockchange", Q);
    });
    const h = he(() => {
      var _a2;
      return Br.open > 0 && (((_a2 = a(r)) == null ? void 0 : _a2.drawsPointer()) ?? false);
    });
    ft(() => {
      if (a(u)) return Ro();
    }), ft(() => {
      var _a2;
      (_a2 = a(r)) == null ? void 0 : _a2.liftPointer(a(h)), document.body.classList.toggle("pointer-lifted", a(h));
    });
    function v(Q, ke) {
      R(u, {
        x: Q,
        y: ke
      }, true);
    }
    gu(v);
    function g(Q, ke) {
      xo(), typeof (ke == null ? void 0 : ke.action) == "string" && Ct.setActiveTool(ke.action), R(u, null);
    }
    function m() {
      To(), R(u, null);
    }
    function k(Q) {
      const ke = Q.target;
      if (!ke || ke.tagName === "CANVAS" || ke.isContentEditable || ke.tagName === "TEXTAREA" || ke.tagName === "SELECT") return true;
      if (ke.tagName === "INPUT") {
        const Ve = ke.type;
        if (![
          "range",
          "checkbox",
          "radio",
          "button",
          "submit",
          "reset"
        ].includes(Ve) || Ve === "range" && /^(Arrow|Page|Home|End)/.test(Q.key)) return true;
      }
      return !!((Q.key === " " || Q.key === "Enter") && ke.closest('input, button, [role="button"], a'));
    }
    function x(Q) {
      var _a2;
      Q.defaultPrevented || k(Q) || !Ya() || ((_a2 = a(r)) == null ? void 0 : _a2.onkeydown(Q));
    }
    function b(Q) {
      var _a2, _b2;
      ((_a2 = Q.target) == null ? void 0 : _a2.tagName) === "CANVAS" || !Ya() || ((_b2 = a(r)) == null ? void 0 : _b2.onkeyup(Q));
    }
    ft(() => Ky((Q) => {
      K.shakeFor(Q), Q <= 0 && Ig();
    })), ft(() => Xy(Rg)), ft(() => K.onCityReplaced(() => zy(K.simulator)));
    let A = X(null);
    ft(() => {
      const Q = K.quake;
      if (!(!Q.strength || !a(A))) return Fy(a(A), Q.strength, Q.at);
    });
    function L(Q) {
      var _a2;
      ((_a2 = Q.target) == null ? void 0 : _a2.closest('input:not([type=range]):not([type=checkbox]):not([type=radio]), textarea, [contenteditable="true"]')) || Q.preventDefault();
    }
    function _() {
      var _a2;
      return ((_a2 = a(r)) == null ? void 0 : _a2.getMapViewport()) ?? null;
    }
    const N = "local", T = he(() => {
      Ct.toolRevision, Ct.hoverRevision;
      const Q = Ct.hoverTile, ke = Ct.activeToolId;
      if (!Q) return [];
      const Ve = So(Q[0], Q[1], ke);
      return [
        {
          playerId: N,
          local: true,
          toolId: ke,
          anchorSpace: "world-tile",
          visible: true,
          tile: Ve,
          rimPolicy: "fat",
          representations: {
            dom: []
          }
        }
      ];
    }), I = he(() => {
      var _a2, _b2;
      K.mapCameraRevision, Ct.toolRevision, Ct.hoverRevision;
      const Q = Ct.hoverTile, ke = Ct.activeToolId, Ve = (_b2 = (_a2 = a(r)) == null ? void 0 : _a2.getMapViewport) == null ? void 0 : _b2.call(_a2);
      if (!Q || !Ve || Ve.screenWidth <= 0 || Ve.screenHeight <= 0) return {};
      const Ke = So(Q[0], Q[1], ke), J = eg(Ve, Ke.x, Ke.y, Ke.w, Ke.h);
      return J.w <= 0 || J.h <= 0 ? {} : {
        [N]: J
      };
    });
    let O = null, B = null;
    zr(async () => {
      var _a2;
      if (console.log("MicropolisView: onMount: initializing micropolisengine..."), O = Tg(), B = Ib(), i = () => {
        var _a3, _b2;
        (_b2 = (_a3 = a(r)) == null ? void 0 : _a3.render) == null ? void 0 : _b2.call(_a3);
      }, n = await am(K.engineCallback, i), K.attach(n), n.setPaused(true), n.syncMapViews(), await a(r).initialize(n), R(o, ((_a2 = a(r)) == null ? void 0 : _a2.drawsOverlays()) ?? false, true), YS(n, Ht, wy, {
        get: () => {
          var _a3;
          return ((_a3 = a(r)) == null ? void 0 : _a3.getView()) ?? null;
        },
        set: (Q) => {
          var _a3;
          return (_a3 = a(r)) == null ? void 0 : _a3.setView(Q);
        },
        tool: () => Ct.activeToolId
      }), n.setPaused(false), console.log("MicropolisView: onMount:", "micropolisSimulator:", n), typeof window < "u") {
        const Q = window;
        Q.micropolisSkywrite = sh, Q.micropolisSkyPilot = ih;
      }
    }), Wl(() => {
      console.log("MicropolisView: onDestroy"), O == null ? void 0 : O(), B == null ? void 0 : B(), K.registerMapPan(null), K.registerMapCamera(null), gu(null), K.registerEarthquake(null), K.detach(), lm(i || void 0);
    });
    var z = KS();
    An("keydown", Wr, x), An("keyup", Wr, b);
    var ce = M(z);
    tS(ce, {});
    var ae = P(ce, 2), ye = M(ae), G = M(ye);
    un(cb(G, {
      onpie: v
    }), (Q) => R(r, Q, true), () => a(r));
    var le = P(G, 2);
    {
      let Q = he(() => !a(o));
      FS(le, {
        getViewport: _,
        get simulator() {
          return n;
        },
        get draw() {
          return a(Q);
        }
      });
    }
    var Te = P(le, 2);
    {
      var pe = (Q) => {
        HS(Q, {
          backend: "dom",
          get presences() {
            return a(T);
          },
          get domFrameRects() {
            return a(I);
          }
        });
      };
      Ie(Te, (Q) => {
        a(o) || Q(pe);
      });
    }
    var Ce = P(Te, 2);
    Nb(Ce, {});
    var se = P(Ce, 2);
    aS(se, {});
    var be = P(se, 2);
    zb(be, {});
    var Se = P(be, 2);
    {
      var Me = (Q) => {
        Co(Q, {
          get pie() {
            return c;
          },
          get at() {
            return a(u);
          },
          pressed: true,
          get lock() {
            return Io;
          },
          onchoose: g,
          oncancel: m,
          onhighlight: (ke, Ve) => _o(Ve)
        });
      };
      Ie(Se, (Q) => {
        a(u) && Q(Me);
      });
    }
    S(ye);
    var ve = P(ye, 2);
    iS(ve, {}), S(ae);
    var H = P(ae, 2);
    Gk(H, {});
    var Z = P(H, 2);
    bw(Z, {});
    var we = P(Z, 2);
    {
      var _e = (Q) => {
        {
          let ke = he(() => ({
            x: Br.x,
            y: Br.y
          }));
          gw(Q, {
            get rows() {
              return da.rows;
            },
            get hotX() {
              return da.hotX;
            },
            get hotY() {
              return da.hotY;
            },
            get at() {
              return a(ke);
            }
          });
        }
      };
      Ie(we, (Q) => {
        a(h) && !a(f) && Q(_e);
      });
    }
    S(z), un(z, (Q) => R(A, Q), () => a(A)), An("dragstart", z, (Q) => Q.preventDefault()), ee("contextmenu", z, L), q(t, z), _t();
  };
  on([
    "contextmenu"
  ]);
})();
export {
  d_ as M,
  __tla
};
