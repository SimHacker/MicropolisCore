const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./CDYpnzuA.js","./CA9PJL_Y.js"])))=>i.map(i=>d[i]);
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { d as Wh, a as j, f as ee, c as Rn, e as er } from "./BAyo8LJ7.js";
import { o as Fr, a as ml } from "./Dc8Kb7To.js";
import { q as yu, v as sr, u as wu, G as zh, aX as Hh, h as rs, aP as Vh, aY as Yh, aZ as jh, a_ as qh, a$ as bu, Q as Mr, Y as fc, b0 as Xh, r as E, b as Gh, m as Kh, aw as _u, a8 as q, ae as Ct, w as a, a9 as M, b1 as Nt, p as Et, B as vt, t as fe, a as At, c as I, s as C, x as se, aL as Tn, b2 as Lr, f as mt, b3 as Zo, y as Jh, ak as Zh } from "./CA9PJL_Y.js";
import { d as nn, a as ie, e as wn, s as ae } from "./D2oPMndJ.js";
import { i as Me } from "./CXdrlzJn.js";
import { b as Qt } from "./Tlk7i9BK.js";
import { _ as Qh, p as Mt, c as ep } from "./BjLvNcFg.js";
import { t as tp, s as ot, c as $r } from "./DxIA99IJ.js";
import { d as np, r as rp, c as ip, C as hc, a as sp, t as Is, p as op, D as ap, b as lp, P as Qo } from "./D2cnA4pD.js";
import { s as me, r as Jt, a as Or, b as Nn } from "./C7jpQuc8.js";
import { e as gt, i as js } from "./CDYpnzuA.js";
import { i as Su } from "./BSApA5TW.js";
let R_;
let __tla = (async () => {
  function Sr(n, e, t) {
    yu(() => {
      var r = sr(() => e(n, t == null ? void 0 : t()) || {});
      if (t && (r == null ? void 0 : r.update)) {
        var i = false, o = {};
        wu(() => {
          var c = t();
          zh(c), i && Hh(o, c) && (o = c, r.update(c));
        }), i = true;
      }
      if (r == null ? void 0 : r.destroy) return () => r.destroy();
    });
  }
  function ea(n, e = {}, t, r) {
    for (var i in t) {
      var o = t[i];
      e[i] !== o && (t[i] == null ? n.style.removeProperty(i) : n.style.setProperty(i, o, r));
    }
  }
  function xt(n, e, t, r) {
    var i = n.__style;
    if (rs || i !== e) {
      var o = tp(e, r);
      (!rs || o !== n.getAttribute("style")) && (o == null ? n.removeAttribute("style") : n.style.cssText = o), n.__style = e;
    } else r && (Array.isArray(r) ? (ea(n, t == null ? void 0 : t[0], r[0]), ea(n, t == null ? void 0 : t[1], r[1], "important")) : ea(n, t, r));
    return r;
  }
  function ds(n, e, t = false) {
    if (n.multiple) {
      if (e == null) return;
      if (!Yh(e)) return jh();
      for (var r of n.options) r.selected = e.includes(Gi(r));
      return;
    }
    for (r of n.options) {
      var i = Gi(r);
      if (qh(i, e)) {
        r.selected = true;
        return;
      }
    }
    (!t || e !== void 0) && (n.selectedIndex = -1);
  }
  function To(n) {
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
    }), Vh(() => {
      e.disconnect();
    });
  }
  function cp(n, e, t = e) {
    var r = /* @__PURE__ */ new WeakSet(), i = true;
    bu(n, "change", (o) => {
      var c = o ? "[selected]" : ":checked", d;
      if (n.multiple) d = [].map.call(n.querySelectorAll(c), Gi);
      else {
        var h = n.querySelector(c) ?? n.querySelector("option:not([disabled])");
        d = h && Gi(h);
      }
      t(d), n.__value = d, Mr !== null && r.add(Mr);
    }), yu(() => {
      var o = e();
      if (n === document.activeElement) {
        var c = Mr;
        if (r.has(c)) return;
      }
      if (ds(n, o, i), i && o === void 0) {
        var d = n.querySelector(":checked");
        d !== null && (o = Gi(d), t(o));
      }
      n.__value = o, i = false;
    }), To(n);
  }
  function Gi(n) {
    return "__value" in n ? n.__value : n.value;
  }
  let ta = null;
  function up() {
    var _a2, _b2;
    if (ta === null) {
      var n = Kh("select");
      n.innerHTML = Wh("<option><span>t</span></option>"), ta = ((_b2 = (_a2 = n.firstChild) == null ? void 0 : _a2.firstChild) == null ? void 0 : _b2.nodeType) === 1;
    }
    return ta;
  }
  function dp(n, e) {
    var t = rs;
    up() || (fc(false), n.textContent = "", n.append(Xh("")));
    try {
      e();
    } finally {
      t && (rs ? E(n) : (fc(true), Gh(n)));
    }
  }
  function fp(n, e, t = e) {
    var r = /* @__PURE__ */ new WeakSet();
    bu(n, "input", async (i) => {
      var o = i ? n.defaultValue : n.value;
      if (o = na(n) ? ra(o) : o, t(o), Mr !== null && r.add(Mr), await _u(), o !== (o = e())) {
        var c = n.selectionStart, d = n.selectionEnd, h = n.value.length;
        if (n.value = o ?? "", d !== null) {
          var f = n.value.length;
          c === d && d === h && f > h ? (n.selectionStart = f, n.selectionEnd = f) : (n.selectionStart = c, n.selectionEnd = Math.min(d, f));
        }
      }
    }), (rs && n.defaultValue !== n.value || sr(e) == null && n.value) && (t(na(n) ? ra(n.value) : n.value), Mr !== null && r.add(Mr)), wu(() => {
      var i = e();
      if (n === document.activeElement) {
        var o = Mr;
        if (r.has(o)) return;
      }
      na(n) && i === ra(n.value) || n.type === "date" && !i && !n.value || i !== n.value && (n.value = i ?? "");
    });
  }
  function na(n) {
    var e = n.type;
    return e === "number" || e === "range";
  }
  function ra(n) {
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
  ], Eo = "normal";
  function Mi(n) {
    return Zn.find((e) => e.id === n) ?? Zn.find((e) => e.id === Eo);
  }
  function ku(n) {
    const e = n.engineSpeed === 3 ? 1 : n.engineSpeed === 2 ? 0.3333333333333333 : 0.2;
    return n.ticksPerSecond * n.passes * e / (n.every ?? 1);
  }
  async function hp(n = {}) {
    var _a2, _b2, _c2, _d2, _e, _f2;
    var e;
    (function() {
      var _a3;
      function s(D) {
        D = D.split("-")[0];
        for (var ne = D.split(".").slice(0, 3); ne.length < 3; ) ne.push("00");
        return ne = ne.map((be, Oe, Le) => be.padStart(2, "0")), ne.join("");
      }
      var l = (D) => [
        D / 1e4 | 0,
        (D / 100 | 0) % 100,
        D % 100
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
      const { createRequire: s } = await Qh(async () => {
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
        var _ = "build/micropolisengine.data", P = "micropolisengine.data", N = t.locateFile ? t.locateFile(P, "") : P, D = y.remote_package_size;
        async function ne(_e2, Xe) {
          if (u) {
            var ct = d("fs").readFileSync(_e2);
            return new Uint8Array(ct).buffer;
          }
          t.dataFileDownloads || (t.dataFileDownloads = {});
          try {
            var Pt = await fetch(_e2);
          } catch (qn) {
            throw new Error(`Network Error: ${_e2}`, {
              e: qn
            });
          }
          if (!Pt.ok) throw new Error(`${Pt.status}: ${Pt.url}`);
          const _t = [], Rt = Pt.headers, zt = Number(Rt.get("Content-Length") || Xe);
          let dn = 0;
          t.setStatus && t.setStatus("Downloading data...");
          const An = Pt.body.getReader();
          for (; ; ) {
            var { done: Yt, value: ii } = await An.read();
            if (Yt) break;
            _t.push(ii), dn += ii.length, t.dataFileDownloads[_e2] = {
              loaded: dn,
              total: zt
            };
            let qn = 0, Cs = 0;
            for (const dc of Object.values(t.dataFileDownloads)) qn += dc.loaded, Cs += dc.total;
            t.setStatus && t.setStatus(`Downloading data... (${qn}/${Cs})`);
          }
          const Ui = new Uint8Array(_t.map((qn) => qn.length).reduce((qn, Cs) => qn + Cs, 0));
          let uc = 0;
          for (const qn of _t) Ui.set(qn, uc), uc += qn.length;
          return Ui.buffer;
        }
        var be, Oe = t.getPreloadedPackage && t.getPreloadedPackage(N, D);
        Oe || (be = ne(N, D));
        async function Le(_e2) {
          function Xe(Rt, zt) {
            if (!Rt) throw new Error(zt);
          }
          _e2.FS_createPath("/", "cities", true, true);
          for (var ct of y.files) {
            var Pt = ct.filename;
            _e2.addRunDependency(`fp ${Pt}`);
          }
          async function _t(Rt) {
            Xe(Rt, "Loading data file failed."), Xe(Rt.constructor.name === ArrayBuffer.name, "bad input to processPackageData " + Rt.constructor.name);
            var zt = new Uint8Array(Rt);
            for (var dn of y.files) {
              var An = dn.filename, Yt = zt.subarray(dn.start, dn.end);
              _e2.FS_createDataFile(An, null, Yt, true, true, true), _e2.removeRunDependency(`fp ${An}`);
            }
            _e2.removeRunDependency("datafile_build/micropolisengine.data");
          }
          _e2.addRunDependency("datafile_build/micropolisengine.data"), _e2.preloadResults || (_e2.preloadResults = {}), _e2.preloadResults[_] = {
            fromCache: false
          }, Oe || (Oe = await be), _t(Oe);
        }
        t.calledRun ? Le(t) : (t.preRun || (t.preRun = []), t.preRun.push(Le));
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
      if (!(((_e = (_d2 = globalThis.process) == null ? void 0 : _d2.versions) == null ? void 0 : _e.node) && ((_f2 = globalThis.process) == null ? void 0 : _f2.type) != "renderer")) throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");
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
    var B = false;
    function x(s, l) {
      s || de("Assertion failed" + (l ? ": " + l : ""));
    }
    var R = (s) => s.startsWith("file://");
    function O() {
      var s = Go();
      x((s & 3) == 0), s == 0 && (s += 4), Z[s >> 2] = 34821223, Z[s + 4 >> 2] = 2310721022, Z[0] = 1668509029;
    }
    function W() {
      if (!B) {
        var s = Go();
        s == 0 && (s += 4);
        var l = Z[s >> 2], u = Z[s + 4 >> 2];
        (l != 34821223 || u != 2310721022) && de(`Stack overflow! Stack cookie has been overwritten at ${He(s)}, expected hex dwords 0x89BACDFE and 0x2135467, but received ${He(u)} ${He(l)}`), Z[0] != 1668509029 && de("Runtime error: The application has corrupted its heap memory area (address zero)!");
      }
    }
    (() => {
      var s = new Int16Array(1), l = new Int8Array(s.buffer);
      s[0] = 25459, (l[0] !== 115 || l[1] !== 99) && de("Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)");
    })();
    function $(s) {
      Object.getOwnPropertyDescriptor(t, s) || Object.defineProperty(t, s, {
        configurable: true,
        set() {
          de(`Attempt to set \`Module.${s}\` after it has already been processed.  This can happen, for example, when code is injected via '--post-js' rather than '--pre-js'`);
        }
      });
    }
    function le(s) {
      return () => x(false, `call to '${s}' via reference taken before Wasm module initialization`);
    }
    function he(s) {
      Object.getOwnPropertyDescriptor(t, s) && de(`\`Module.${s}\` was supplied but \`${s}\` not included in INCOMING_MODULE_JS_API`);
    }
    function Se(s) {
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
          Se(s) && (l += ". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"), de(l);
        }
      });
    }
    var Ee, ke, Ue = false;
    function we() {
      var s = Ms.buffer;
      Ne = new Int8Array(s), xe = new Int16Array(s), Ze = new Uint8Array(s), t.HEAPU16 = ve = new Uint16Array(s), Ae = new Int32Array(s), Z = new Uint32Array(s), ht = new Float32Array(s), K = new Float64Array(s), ze = new BigInt64Array(s), Ge = new BigUint64Array(s);
    }
    x(globalThis.Int32Array && globalThis.Float64Array && Int32Array.prototype.subarray && Int32Array.prototype.set, "JS engine does not provide full typed array support");
    function Te() {
      if (t.preRun) for (typeof t.preRun == "function" && (t.preRun = [
        t.preRun
      ]); t.preRun.length; ) oe(t.preRun.shift());
      $("preRun"), et(H);
    }
    function Ce() {
      x(!Ue), Ue = true, W(), !t.noFSInit && !m.initialized && m.init(), ri.__wasm_call_ctors(), m.ignorePermissions = false;
    }
    function ue() {
      if (W(), t.postRun) for (typeof t.postRun == "function" && (t.postRun = [
        t.postRun
      ]); t.postRun.length; ) yt(t.postRun.shift());
      $("postRun"), et(it);
    }
    function de(s) {
      var _a3;
      (_a3 = t.onAbort) == null ? void 0 : _a3.call(t, s), s = `Aborted(${s})`, L(s), B = true;
      var l = new WebAssembly.RuntimeError(s);
      throw ke == null ? void 0 : ke(l), l;
    }
    function Y(s, l) {
      return (...u) => {
        x(Ue, `native function \`${s}\` called before runtime initialization`);
        var p = ri[s];
        return x(p, `exported native function \`${s}\` not found`), x(u.length <= l, `native function \`${s}\` called with ${u.length} args but expects ${l}`), p(...u);
      };
    }
    var ye;
    function Fe() {
      return t.locateFile ? g("micropolisengine.wasm") : new URL("" + new URL("../assets/micropolisengine.B441rtZA.wasm", import.meta.url).href, import.meta.url).href;
    }
    function Ie(s) {
      if (s == ye && A) return new Uint8Array(A);
      if (k) return k(s);
      throw "both async and sync fetching of the wasm failed";
    }
    async function J(s) {
      if (!A) try {
        var l = await S(s);
        return new Uint8Array(l);
      } catch {
      }
      return Ie(s);
    }
    async function z(s, l) {
      try {
        var u = await J(s), p = await WebAssembly.instantiate(u, l);
        return p;
      } catch (y) {
        L(`failed to asynchronously prepare wasm: ${y}`), R(s) && L(`warning: Loading from a file URI (${s}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`), de(y);
      }
    }
    async function V(s, l, u) {
      if (!s && !o) try {
        var p = fetch(l, {
          credentials: "same-origin"
        }), y = await WebAssembly.instantiateStreaming(p, u);
        return y;
      } catch (_) {
        L(`wasm streaming compile failed: ${_}`), L("falling back to ArrayBuffer instantiation");
      }
      return z(l, u);
    }
    function ge() {
      var s = {
        env: lc,
        wasi_snapshot_preview1: lc
      };
      return s;
    }
    async function X() {
      function s(P, N) {
        return ri = P.exports, Uh(ri), we(), ri;
      }
      var l = t;
      function u(P) {
        return x(t === l, "the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?"), l = null, s(P.instance);
      }
      var p = ge();
      if (t.instantiateWasm) return new Promise((P, N) => {
        try {
          t.instantiateWasm(p, (D, ne) => {
            P(s(D, ne));
          });
        } catch (D) {
          L(`Module.instantiateWasm callback failed with error: ${D}`), N(D);
        }
      });
      ye ?? (ye = Fe());
      var y = await V(A, ye, p), _ = u(y);
      return _;
    }
    class re {
      constructor(l) {
        __publicField(this, "name", "ExitStatus");
        this.message = `Program terminated with exit(${l})`, this.status = l;
      }
    }
    var xe, Ae, ze, Ne, ht, K, ve, Z, Ge, Ze, et = (s) => {
      for (; s.length > 0; ) s.shift()(t);
    }, it = [], yt = (s) => it.push(s), H = [], oe = (s) => H.push(s), Pe = true;
    function He(s) {
      return x(typeof s == "number", `ptrToString expects a number, got ${typeof s}`), s >>>= 0, "0x" + s.toString(16).padStart(8, "0");
    }
    var tt = (s) => {
      tt.shown || (tt.shown = {}), tt.shown[s] || (tt.shown[s] = 1, o && (s = "warning: " + s), L(s));
    }, at = globalThis.TextDecoder && new TextDecoder(), Qe = (s, l, u, p) => {
      var y = l + u;
      if (p) return y;
      for (; s[l] && !(l >= y); ) ++l;
      return l;
    }, pt = (s, l = 0, u, p) => {
      var y = Qe(s, l, u, p);
      if (y - l > 16 && s.buffer && at) return at.decode(s.subarray(l, y));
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
        var D = s[l++] & 63;
        if ((P & 240) == 224 ? P = (P & 15) << 12 | N << 6 | D : ((P & 248) != 240 && tt(`Invalid UTF-8 leading byte ${He(P)} encountered when deserializing a UTF-8 string in wasm memory to a JS string!`), P = (P & 7) << 18 | N << 12 | D << 6 | s[l++] & 63), P < 65536) _ += String.fromCharCode(P);
        else {
          var ne = P - 65536;
          _ += String.fromCharCode(55296 | ne >> 10, 56320 | ne & 1023);
        }
      }
      return _;
    }, Dt = (s, l, u) => (x(typeof s == "number", `UTF8ToString expects a number (got ${typeof s})`), s ? pt(Ze, s, l, u) : ""), je = (s, l, u, p) => de(`Assertion failed: ${Dt(s)}, at: ` + [
      l ? Dt(l) : "unknown filename",
      u,
      p ? Dt(p) : "unknown function"
    ]);
    class nt {
      constructor(l) {
        this.excPtr = l, this.ptr = l - 24;
      }
      set_type(l) {
        Z[this.ptr + 4 >> 2] = l;
      }
      get_type() {
        return Z[this.ptr + 4 >> 2];
      }
      set_destructor(l) {
        Z[this.ptr + 8 >> 2] = l;
      }
      get_destructor() {
        return Z[this.ptr + 8 >> 2];
      }
      set_caught(l) {
        l = l ? 1 : 0, Ne[this.ptr + 12] = l;
      }
      get_caught() {
        return Ne[this.ptr + 12] != 0;
      }
      set_rethrown(l) {
        l = l ? 1 : 0, Ne[this.ptr + 13] = l;
      }
      get_rethrown() {
        return Ne[this.ptr + 13] != 0;
      }
      init(l, u) {
        this.set_adjusted_ptr(0), this.set_type(l), this.set_destructor(u);
      }
      set_adjusted_ptr(l) {
        Z[this.ptr + 16 >> 2] = l;
      }
      get_adjusted_ptr() {
        return Z[this.ptr + 16 >> 2];
      }
    }
    var rn = (s, l, u) => {
      var p = new nt(s);
      p.init(l, u), x(false, "Exception thrown, but exception catching is not enabled. Compile with -sNO_DISABLE_EXCEPTION_CATCHING or -sEXCEPTION_CATCHING_ALLOWED=[..] to catch.");
    }, sn = () => {
      x(dt.varargs != null);
      var s = Ae[+dt.varargs >> 2];
      return dt.varargs += 4, s;
    }, jt = sn, rt = {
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
        var l = rt.isAbs(s), u = s.slice(-1) === "/";
        return s = rt.normalizeArray(s.split("/").filter((p) => !!p), !l).join("/"), !s && !l && (s = "."), s && u && (s += "/"), (l ? "/" : "") + s;
      },
      dirname: (s) => {
        var l = rt.splitPath(s), u = l[0], p = l[1];
        return !u && !p ? "." : (p && (p = p.slice(0, -1)), u + p);
      },
      basename: (s) => s && s.match(/([^\/]+|\/)\/*$/)[1],
      join: (...s) => rt.normalize(s.join("/")),
      join2: (s, l) => rt.normalize(s + "/" + l)
    }, on = () => {
      if (o) {
        var s = d("node:crypto");
        return (l) => s.randomFillSync(l);
      }
      return (l) => (crypto.getRandomValues(l), 0);
    }, Xt = (s) => (Xt = on())(s), Gt = {
      resolve: (...s) => {
        for (var l = "", u = false, p = s.length - 1; p >= -1 && !u; p--) {
          var y = p >= 0 ? s[p] : m.cwd();
          if (typeof y != "string") throw new TypeError("Arguments to path.resolve must be strings");
          if (!y) return "";
          l = y + "/" + l, u = rt.isAbs(y);
        }
        return l = rt.normalizeArray(l.split("/").filter((_) => !!_), !u).join("/"), (u ? "/" : "") + l || ".";
      },
      relative: (s, l) => {
        s = Gt.resolve(s).slice(1), l = Gt.resolve(l).slice(1);
        function u(ne) {
          for (var be = 0; be < ne.length && ne[be] === ""; be++) ;
          for (var Oe = ne.length - 1; Oe >= 0 && ne[Oe] === ""; Oe--) ;
          return be > Oe ? [] : ne.slice(be, Oe - be + 1);
        }
        for (var p = u(s.split("/")), y = u(l.split("/")), _ = Math.min(p.length, y.length), P = _, N = 0; N < _; N++) if (p[N] !== y[N]) {
          P = N;
          break;
        }
        for (var D = [], N = P; N < p.length; N++) D.push("..");
        return D = D.concat(y.slice(P)), D.join("/");
      }
    }, Wt = [], un = (s) => {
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
          N > 1114111 && tt(`Invalid Unicode code point ${He(N)} encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF).`), l[u++] = 240 | N >> 18, l[u++] = 128 | N >> 12 & 63, l[u++] = 128 | N >> 6 & 63, l[u++] = 128 | N & 63, P++;
        }
      }
      return l[u] = 0, u - y;
    }, On = (s, l, u) => {
      var p = un(s) + 1, y = new Array(p), _ = Ln(s, y, 0, y.length);
      return y.length = _, y;
    }, yr = () => {
      var _a3;
      if (!Wt.length) {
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
        Wt = On(s);
      }
      return Wt.shift();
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
          l === null || l === 10 ? (T(pt(s.output)), s.output = []) : l != 0 && s.output.push(l);
        },
        fsync(s) {
          var _a3;
          ((_a3 = s.output) == null ? void 0 : _a3.length) > 0 && (T(pt(s.output)), s.output = []);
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
          l === null || l === 10 ? (L(pt(s.output)), s.output = []) : l != 0 && s.output.push(l);
        },
        fsync(s) {
          var _a3;
          ((_a3 = s.output) == null ? void 0 : _a3.length) > 0 && (L(pt(s.output)), s.output = []);
        }
      }
    }, bt = (s) => {
      de("internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported");
    }, Re = {
      ops_table: null,
      mount(s) {
        return Re.createNode(null, "/", 16895, 0);
      },
      createNode(s, l, u, p) {
        if (m.isBlkdev(u) || m.isFIFO(u)) throw new m.ErrnoError(63);
        Re.ops_table || (Re.ops_table = {
          dir: {
            node: {
              getattr: Re.node_ops.getattr,
              setattr: Re.node_ops.setattr,
              lookup: Re.node_ops.lookup,
              mknod: Re.node_ops.mknod,
              rename: Re.node_ops.rename,
              unlink: Re.node_ops.unlink,
              rmdir: Re.node_ops.rmdir,
              readdir: Re.node_ops.readdir,
              symlink: Re.node_ops.symlink
            },
            stream: {
              llseek: Re.stream_ops.llseek
            }
          },
          file: {
            node: {
              getattr: Re.node_ops.getattr,
              setattr: Re.node_ops.setattr
            },
            stream: {
              llseek: Re.stream_ops.llseek,
              read: Re.stream_ops.read,
              write: Re.stream_ops.write,
              mmap: Re.stream_ops.mmap,
              msync: Re.stream_ops.msync
            }
          },
          link: {
            node: {
              getattr: Re.node_ops.getattr,
              setattr: Re.node_ops.setattr,
              readlink: Re.node_ops.readlink
            },
            stream: {}
          },
          chrdev: {
            node: {
              getattr: Re.node_ops.getattr,
              setattr: Re.node_ops.setattr
            },
            stream: m.chrdev_stream_ops
          }
        });
        var y = m.createNode(s, l, u, p);
        return m.isDir(y.mode) ? (y.node_ops = Re.ops_table.dir.node, y.stream_ops = Re.ops_table.dir.stream, y.contents = {}) : m.isFile(y.mode) ? (y.node_ops = Re.ops_table.file.node, y.stream_ops = Re.ops_table.file.stream, y.usedBytes = 0, y.contents = Re.emptyFileContents ?? (Re.emptyFileContents = new Uint8Array(0))) : m.isLink(y.mode) ? (y.node_ops = Re.ops_table.link.node, y.stream_ops = Re.ops_table.link.stream) : m.isChrdev(y.mode) && (y.node_ops = Re.ops_table.chrdev.node, y.stream_ops = Re.ops_table.chrdev.stream), y.atime = y.mtime = y.ctime = Date.now(), s && (s.contents[l] = y, s.atime = s.mtime = s.ctime = y.atime), y;
      },
      getFileDataAsTypedArray(s) {
        return x(m.isFile(s.mode), "getFileDataAsTypedArray called on non-file"), s.contents.subarray(0, s.usedBytes);
      },
      expandFileStorage(s, l) {
        var u = s.contents.length;
        if (!(u >= l)) {
          var p = 1024 * 1024;
          l = Math.max(l, u * (u < p ? 2 : 1.125) >>> 0), u && (l = Math.max(l, 256));
          var y = Re.getFileDataAsTypedArray(s);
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
          l.size !== void 0 && Re.resizeFileStorage(s, l.size);
        },
        lookup(s, l) {
          throw new m.ErrnoError(44);
        },
        mknod(s, l, u, p) {
          return Re.createNode(s, l, u, p);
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
          var p = Re.createNode(s, l, 41471, 0);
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
          if (x(l.subarray, "FS.write expects a TypedArray"), l.buffer === Ne.buffer && (_ = false), !p) return 0;
          var P = s.node;
          return P.mtime = P.ctime = Date.now(), _ ? (x(y === 0, "canOwn must imply no weird position inside the file"), P.contents = l.subarray(u, u + p), P.usedBytes = p) : P.usedBytes === 0 && y === 0 ? (P.contents = l.slice(u, u + p), P.usedBytes = p) : (Re.expandFileStorage(P, y + p), P.contents.set(l.subarray(u, u + p), y), P.usedBytes = Math.max(P.usedBytes, y + p)), p;
        },
        llseek(s, l, u) {
          var p = l;
          if (u === 1 ? p += s.position : u === 2 && m.isFile(s.node.mode) && (p += s.node.usedBytes), p < 0) throw new m.ErrnoError(28);
          return p;
        },
        mmap(s, l, u, p, y) {
          if (!m.isFile(s.node.mode)) throw new m.ErrnoError(43);
          var _, P, N = s.node.contents;
          if (!(y & 2) && N.buffer === Ne.buffer) P = false, _ = N.byteOffset;
          else {
            if (P = true, _ = bt(), !_) throw new m.ErrnoError(48);
            N && ((u > 0 || u + l < N.length) && (N.subarray ? N = N.subarray(u, u + l) : N = Array.prototype.slice.call(N, u, u + l)), Ne.set(N, _));
          }
          return {
            ptr: _,
            allocated: P
          };
        },
        msync(s, l, u, p, y) {
          return Re.stream_ops.write(s, l, 0, p, u, false), 0;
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
    }, an = (s) => (typeof s == "string" && (s = On(s)), s.subarray || (s = new Uint8Array(s)), s), ln = (s, l) => {
      var u = 0;
      return s && (u |= 365), l && (u |= 146), u;
    }, Fi = (s) => Dt(oc(s)), Dn = {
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
    }, U = async (s) => {
      var l = await S(s);
      return x(l, `Loading data file "${s}" failed (no arrayBuffer).`), new Uint8Array(l);
    }, te = (...s) => m.createDataFile(...s), De = (s) => {
      for (var l = s; ; ) {
        if (!$e[s]) return s;
        s = l + Math.random();
      }
    }, qe = 0, Ke = null, $e = {}, wt = null, It = (s) => {
      var _a3;
      if (qe--, (_a3 = t.monitorRunDependencies) == null ? void 0 : _a3.call(t, qe), x(s, "removeRunDependency requires an ID"), x($e[s]), delete $e[s], qe == 0 && (wt !== null && (clearInterval(wt), wt = null), Ke)) {
        var l = Ke;
        Ke = null, l();
      }
    }, Kt = (s) => {
      var _a3, _b3;
      qe++, (_a3 = t.monitorRunDependencies) == null ? void 0 : _a3.call(t, qe), x(s, "addRunDependency requires an ID"), x(!$e[s]), $e[s] = 1, wt === null && globalThis.setInterval && (wt = setInterval(() => {
        if (B) {
          clearInterval(wt), wt = null;
          return;
        }
        var l = false;
        for (var u in $e) l || (l = true, L("still waiting on run dependencies:")), L(`dependency: ${u}`);
        l && L("(end of list)");
      }, 1e4), (_b3 = wt.unref) == null ? void 0 : _b3.call(wt));
    }, cn = [], Un = async (s, l) => {
      typeof Browser < "u" && Browser.init();
      for (var u of cn) if (u.canHandle(l)) return x(u.handle.constructor.name === "AsyncFunction", "Filesystem plugin handlers must be async functions (See #24914)"), u.handle(s, l);
      return s;
    }, Fn = async (s, l, u, p, y, _, P, N) => {
      var D = l ? Gt.resolve(rt.join2(s, l)) : s, ne = De(`cp ${D}`);
      Kt(ne);
      try {
        var be = u;
        typeof u == "string" && (be = await U(u)), be = await Un(be, D), N == null ? void 0 : N(), _ || te(s, l, be, p, y, P);
      } finally {
        It(ne);
      }
    }, fn = (s, l, u, p, y, _, P, N, D, ne) => {
      Fn(s, l, u, p, y, N, D, ne).then(_).catch(P);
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
          super(Ue ? Fi(s) : "");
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
        l.follow_mount ?? (l.follow_mount = true), rt.isAbs(s) || (s = m.cwd() + "/" + s);
        e: for (var u = 0; u < 40; u++) {
          for (var p = s.split("/").filter((ne) => !!ne), y = m.root, _ = "/", P = 0; P < p.length; P++) {
            var N = P === p.length - 1;
            if (N && l.parent) break;
            if (p[P] !== ".") {
              if (p[P] === "..") {
                if (_ = rt.dirname(_), m.isRoot(y)) {
                  s = _ + "/" + p.slice(P + 1).join("/"), u--;
                  continue e;
                } else y = y.parent;
                continue;
              }
              _ = rt.join2(_, p[P]);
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
                var D = y.node_ops.readlink(y);
                rt.isAbs(D) || (D = rt.dirname(_) + "/" + D), s = D + "/" + p.slice(P + 1).join("/");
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
        }, D = s.mount(N);
        return D.mount = N, N.root = D, p ? m.root = D : _ && (_.mounted = N, _.mount && _.mount.mounts.push(N)), D;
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
        var D = u.mount.mounts.indexOf(p);
        x(D !== -1), u.mount.mounts.splice(D, 1);
      },
      lookup(s, l) {
        return s.node_ops.lookup(s, l);
      },
      mknod(s, l, u) {
        var p = m.lookupPath(s, {
          parent: true
        }), y = p.node, _ = rt.basename(s);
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
          (p || rt.isAbs(s)) && (p += "/"), p += y;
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
        if (!Gt.resolve(s)) throw new m.ErrnoError(44);
        var u = m.lookupPath(l, {
          parent: true
        }), p = u.node;
        if (!p) throw new m.ErrnoError(44);
        var y = rt.basename(l), _ = m.mayCreate(p, y);
        if (_) throw new m.ErrnoError(_);
        if (!p.node_ops.symlink) throw new m.ErrnoError(63);
        return p.node_ops.symlink(p, y, s);
      },
      rename(s, l) {
        var u = rt.dirname(s), p = rt.dirname(l), y = rt.basename(s), _ = rt.basename(l), P, N, D;
        if (P = m.lookupPath(s, {
          parent: true
        }), N = P.node, P = m.lookupPath(l, {
          parent: true
        }), D = P.node, !N || !D) throw new m.ErrnoError(44);
        if (N.mount !== D.mount) throw new m.ErrnoError(75);
        var ne = m.lookupNode(N, y), be = Gt.relative(s, p);
        if (be.charAt(0) !== ".") throw new m.ErrnoError(28);
        if (be = Gt.relative(l, u), be.charAt(0) !== ".") throw new m.ErrnoError(55);
        var Oe;
        try {
          Oe = m.lookupNode(D, _);
        } catch {
        }
        if (ne !== Oe) {
          var Le = m.isDir(ne.mode), _e2 = m.mayDelete(N, y, Le);
          if (_e2) throw new m.ErrnoError(_e2);
          if (_e2 = Oe ? m.mayDelete(D, _, Le) : m.mayCreate(D, _), _e2) throw new m.ErrnoError(_e2);
          if (!N.node_ops.rename) throw new m.ErrnoError(63);
          if (m.isMountpoint(ne) || Oe && m.isMountpoint(Oe)) throw new m.ErrnoError(10);
          if (D !== N && (_e2 = m.nodePermissions(N, "w"), _e2)) throw new m.ErrnoError(_e2);
          m.hashRemoveNode(ne);
          try {
            N.node_ops.rename(ne, D, _), ne.parent = D;
          } catch (Xe) {
            throw Xe;
          } finally {
            m.hashAddNode(ne);
          }
        }
      },
      rmdir(s) {
        var l = m.lookupPath(s, {
          parent: true
        }), u = l.node, p = rt.basename(s), y = m.lookupNode(u, p), _ = m.mayDelete(u, p, true);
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
        var p = rt.basename(s), y = m.lookupNode(u, p), _ = m.mayDelete(u, p, false);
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
        var D = m.createStream({
          node: p,
          path: m.getPath(p),
          flags: l,
          seekable: true,
          position: 0,
          stream_ops: p.stream_ops,
          ungotten: [],
          error: false
        });
        return D.stream_ops.open && D.stream_ops.open(D), P && m.chmod(p, u & 511), D;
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
        l.flags = l.flags || 0, l.encoding = l.encoding || "binary", l.encoding !== "utf8" && l.encoding !== "binary" && de(`Invalid encoding type "${l.encoding}"`);
        var u = m.open(s, l.flags), p = m.stat(s), y = p.size, _ = new Uint8Array(y);
        return m.read(u, _, 0, y, 0), l.encoding === "utf8" && (_ = pt(_)), m.close(u), _;
      },
      writeFile(s, l, u = {}) {
        u.flags = u.flags || 577;
        var p = m.open(s, u.flags, u.mode);
        l = an(l), m.write(p, l, 0, l.byteLength, void 0, u.canOwn), m.close(p);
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
        var s = new Uint8Array(1024), l = 0, u = () => (l === 0 && (Xt(s), l = s.byteLength), s[--l]);
        m.createDevice("/dev", "random", u), m.createDevice("/dev", "urandom", u), m.mkdir("/dev/shm"), m.mkdir("/dev/shm/tmp");
      },
      createSpecialDirectories() {
        m.mkdir("/proc");
        var s = m.mkdir("/proc/self");
        m.mkdir("/proc/self/fd"), m.mount({
          mount() {
            var l = m.createNode(s, "fd", 16895, 73);
            return l.stream_ops = {
              llseek: Re.stream_ops.llseek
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
        m.nameTable = new Array(4096), m.mount(Re, {}, "/"), m.createDefaultDirectories(), m.createDefaultDevices(), m.createSpecialDirectories(), m.filesystems = {
          MEMFS: Re
        };
      },
      init(s, l, u) {
        x(!m.initialized, "FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)"), m.initialized = true, s ?? (s = t.stdin), l ?? (l = t.stdout), u ?? (u = t.stderr), m.createStandardStreams(s, l, u);
      },
      quit() {
        m.initialized = false, Xo(0);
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
          p.parentExists = true, p.parentPath = u.path, p.parentObject = u.node, p.name = rt.basename(s), u = m.lookupPath(s, {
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
            var P = rt.join2(s, _);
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
        var _ = rt.join2(typeof s == "string" ? s : m.getPath(s), l), P = ln(p, y);
        return m.create(_, P);
      },
      createDataFile(s, l, u, p, y, _) {
        var P = l;
        s && (s = typeof s == "string" ? s : m.getPath(s), P = l ? rt.join2(s, l) : s);
        var N = ln(p, y), D = m.create(P, N);
        if (u) {
          u = an(u), m.chmod(D, N | 146);
          var ne = m.open(D, 577);
          m.write(ne, u, 0, u.length, 0, _), m.close(ne), m.chmod(D, N);
        }
      },
      createDevice(s, l, u, p) {
        var _a3;
        var y = rt.join2(typeof s == "string" ? s : m.getPath(s), l), _ = ln(!!u, !!p);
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
          read(N, D, ne, be, Oe) {
            for (var Le = 0, _e2 = 0; _e2 < be; _e2++) {
              var Xe;
              try {
                Xe = u();
              } catch {
                throw new m.ErrnoError(29);
              }
              if (Xe === void 0 && Le === 0) throw new m.ErrnoError(6);
              if (Xe == null) break;
              Le++, D[ne + _e2] = Xe;
            }
            return Le && (N.node.atime = Date.now()), Le;
          },
          write(N, D, ne, be, Oe) {
            for (var Le = 0; Le < be; Le++) try {
              p(D[ne + Le]);
            } catch {
              throw new m.ErrnoError(29);
            }
            return be && (N.node.mtime = N.node.ctime = Date.now()), Le;
          }
        }), m.mkdev(y, _, P);
      },
      forceLoadFile(s) {
        if (s.isDevice || s.isFolder || s.link || s.contents) return true;
        if (globalThis.XMLHttpRequest) de("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");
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
          get(Le) {
            if (!(Le > this.length - 1 || Le < 0)) {
              var _e2 = Le % this.chunkSize, Xe = Le / this.chunkSize | 0;
              return this.getter(Xe)[_e2];
            }
          }
          setDataGetter(Le) {
            this.getter = Le;
          }
          cacheLength() {
            var Le = new XMLHttpRequest();
            Le.open("HEAD", u, false), Le.send(null), Le.status >= 200 && Le.status < 300 || Le.status === 304 || de("Couldn't load " + u + ". Status: " + Le.status);
            var _e2 = Number(Le.getResponseHeader("Content-length")), Xe, ct = (Xe = Le.getResponseHeader("Accept-Ranges")) && Xe === "bytes", Pt = (Xe = Le.getResponseHeader("Content-Encoding")) && Xe === "gzip", _t = 1024 * 1024;
            ct || (_t = _e2);
            var Rt = (dn, An) => {
              dn > An && de("invalid range (" + dn + ", " + An + ") or no bytes requested!"), An > _e2 - 1 && de("only " + _e2 + " bytes available! programmer error!");
              var Yt = new XMLHttpRequest();
              return Yt.open("GET", u, false), _e2 !== _t && Yt.setRequestHeader("Range", "bytes=" + dn + "-" + An), Yt.responseType = "arraybuffer", Yt.overrideMimeType && Yt.overrideMimeType("text/plain; charset=x-user-defined"), Yt.send(null), Yt.status >= 200 && Yt.status < 300 || Yt.status === 304 || de("Couldn't load " + u + ". Status: " + Yt.status), Yt.response !== void 0 ? new Uint8Array(Yt.response || []) : On(Yt.responseText || "");
            }, zt = this;
            zt.setDataGetter((dn) => {
              var An = dn * _t, Yt = (dn + 1) * _t - 1;
              return Yt = Math.min(Yt, _e2 - 1), typeof zt.chunks[dn] > "u" && (zt.chunks[dn] = Rt(An, Yt)), typeof zt.chunks[dn] > "u" && de("doXHR failed!"), zt.chunks[dn];
            }), (Pt || !_e2) && (_t = _e2 = 1, _e2 = this.getter(0).length, _t = _e2, T("LazyFiles on gzip forces download of the whole file when length is accessed")), this._length = _e2, this._chunkSize = _t, this.lengthKnown = true;
          }
          get length() {
            return this.lengthKnown || this.cacheLength(), this._length;
          }
          get chunkSize() {
            return this.lengthKnown || this.cacheLength(), this._chunkSize;
          }
        }
        if (globalThis.XMLHttpRequest) {
          i || de("Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc");
          var P = new _(), N = {
            isDevice: false,
            contents: P
          };
        } else var N = {
          isDevice: false,
          url: u
        };
        var D = m.createFile(s, l, N, p, y);
        N.contents ? D.contents = N.contents : N.url && (D.contents = null, D.url = N.url), Object.defineProperties(D, {
          usedBytes: {
            get: function() {
              return this.contents.length;
            }
          }
        });
        var ne = {};
        for (const [Oe, Le] of Object.entries(D.stream_ops)) ne[Oe] = (..._e2) => (m.forceLoadFile(D), Le(..._e2));
        function be(Oe, Le, _e2, Xe, ct) {
          var Pt = Oe.node.contents;
          if (ct >= Pt.length) return 0;
          var _t = Math.min(Pt.length - ct, Xe);
          if (x(_t >= 0), Pt.slice) for (var Rt = 0; Rt < _t; Rt++) Le[_e2 + Rt] = Pt[ct + Rt];
          else for (var Rt = 0; Rt < _t; Rt++) Le[_e2 + Rt] = Pt.get(ct + Rt);
          return _t;
        }
        return ne.read = (Oe, Le, _e2, Xe, ct) => (m.forceLoadFile(D), be(Oe, Le, _e2, Xe, ct)), ne.mmap = (Oe, Le, _e2, Xe, ct) => {
          m.forceLoadFile(D);
          var Pt = bt();
          if (!Pt) throw new m.ErrnoError(48);
          return be(Oe, Ne, Pt, Le, _e2), {
            ptr: Pt,
            allocated: true
          };
        }, D.stream_ops = ne, D;
      }
    }, dt = {
      calculateAt(s, l, u) {
        if (rt.isAbs(l)) return l;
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
        Z[s >> 2] = l.dev, Z[s + 4 >> 2] = l.mode, Z[s + 8 >> 2] = l.nlink, Z[s + 12 >> 2] = l.uid, Z[s + 16 >> 2] = l.gid, Z[s + 20 >> 2] = l.rdev, ze[s + 24 >> 3] = BigInt(l.size), Ae[s + 32 >> 2] = 4096, Ae[s + 36 >> 2] = l.blocks;
        var u = l.atime.getTime(), p = l.mtime.getTime(), y = l.ctime.getTime();
        return ze[s + 40 >> 3] = BigInt(Math.floor(u / 1e3)), Z[s + 48 >> 2] = u % 1e3 * 1e3 * 1e3, ze[s + 56 >> 3] = BigInt(Math.floor(p / 1e3)), Z[s + 64 >> 2] = p % 1e3 * 1e3 * 1e3, ze[s + 72 >> 3] = BigInt(Math.floor(y / 1e3)), Z[s + 80 >> 2] = y % 1e3 * 1e3 * 1e3, ze[s + 88 >> 3] = BigInt(l.ino), 0;
      },
      writeStatFs(s, l) {
        Z[s + 4 >> 2] = l.bsize, Z[s + 60 >> 2] = l.bsize, ze[s + 8 >> 3] = BigInt(l.blocks), ze[s + 16 >> 3] = BigInt(l.bfree), ze[s + 24 >> 3] = BigInt(l.bavail), ze[s + 32 >> 3] = BigInt(l.files), ze[s + 40 >> 3] = BigInt(l.ffree), Z[s + 48 >> 2] = l.fsid, Z[s + 64 >> 2] = l.flags, Z[s + 56 >> 2] = l.namelen;
      },
      doMsync(s, l, u, p, y) {
        if (!m.isFile(l.node.mode)) throw new m.ErrnoError(43);
        if (p & 2) return 0;
        var _ = Ze.slice(s, s + u);
        m.msync(l, _, y, u, p);
      },
      getStreamFromFD(s) {
        var l = m.getStreamChecked(s);
        return l;
      },
      varargs: void 0,
      getStr(s) {
        var l = Dt(s);
        return l;
      }
    };
    function ar(s, l, u) {
      dt.varargs = u;
      try {
        var p = dt.getStreamFromFD(s);
        switch (l) {
          case 0: {
            var y = sn();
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
            var y = sn();
            return p.flags |= y, 0;
          }
          case 12: {
            var y = jt(), P = 0;
            return xe[y + P >> 1] = 2, 0;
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
    function Ni(s, l, u) {
      dt.varargs = u;
      try {
        var p = dt.getStreamFromFD(s);
        switch (l) {
          case 21509:
            return p.tty ? 0 : -59;
          case 21505: {
            if (!p.tty) return -59;
            if (p.tty.ops.ioctl_tcgets) {
              var y = p.tty.ops.ioctl_tcgets(p), _ = jt();
              Ae[_ >> 2] = y.c_iflag || 0, Ae[_ + 4 >> 2] = y.c_oflag || 0, Ae[_ + 8 >> 2] = y.c_cflag || 0, Ae[_ + 12 >> 2] = y.c_lflag || 0;
              for (var P = 0; P < 32; P++) Ne[_ + P + 17] = y.c_cc[P] || 0;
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
              for (var _ = jt(), N = Ae[_ >> 2], D = Ae[_ + 4 >> 2], ne = Ae[_ + 8 >> 2], be = Ae[_ + 12 >> 2], Oe = [], P = 0; P < 32; P++) Oe.push(Ne[_ + P + 17]);
              return p.tty.ops.ioctl_tcsets(p.tty, l, {
                c_iflag: N,
                c_oflag: D,
                c_cflag: ne,
                c_lflag: be,
                c_cc: Oe
              });
            }
            return 0;
          }
          case 21519: {
            if (!p.tty) return -59;
            var _ = jt();
            return Ae[_ >> 2] = 0, 0;
          }
          case 21520:
            return p.tty ? -28 : -59;
          case 21537:
          case 21531: {
            var _ = jt();
            return m.ioctl(p, l, _);
          }
          case 21523: {
            if (!p.tty) return -59;
            if (p.tty.ops.ioctl_tiocgwinsz) {
              var Le = p.tty.ops.ioctl_tiocgwinsz(p.tty), _ = jt();
              xe[_ >> 1] = Le[0], xe[_ + 2 >> 1] = Le[1];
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
      } catch (_e2) {
        if (typeof m > "u" || _e2.name !== "ErrnoError") throw _e2;
        return -_e2.errno;
      }
    }
    function kn(s, l, u, p) {
      dt.varargs = p;
      try {
        l = dt.getStr(l), l = dt.calculateAt(s, l);
        var y = p ? sn() : 0;
        return m.open(l, u, y).fd;
      } catch (_) {
        if (typeof m > "u" || _.name !== "ErrnoError") throw _;
        return -_.errno;
      }
    }
    var Dr = () => de("native code called abort()"), F = (s) => {
      for (var l = ""; ; ) {
        var u = Ze[s++];
        if (!u) return l;
        l += String.fromCharCode(u);
      }
    }, pe = {}, Ve = {}, st = {}, St = class extends Error {
      constructor(l) {
        super(l), this.name = "BindingError";
      }
    }, Be = (s) => {
      throw new St(s);
    };
    function gn(s, l, u = {}) {
      var p = l.name;
      if (s || Be(`type "${p}" must have a positive integer typeid pointer`), Ve.hasOwnProperty(s)) {
        if (u.ignoreDuplicateRegistrations) return;
        Be(`Cannot register type '${p}' twice`);
      }
      if (Ve[s] = l, delete st[s], pe.hasOwnProperty(s)) {
        var y = pe[s];
        delete pe[s], y.forEach((_) => _());
      }
    }
    function lt(s, l, u = {}) {
      return gn(s, l, u);
    }
    var Vt = (s, l, u) => {
      switch (l) {
        case 1:
          return u ? (p) => Ne[p] : (p) => Ze[p];
        case 2:
          return u ? (p) => xe[p >> 1] : (p) => ve[p >> 1];
        case 4:
          return u ? (p) => Ae[p >> 2] : (p) => Z[p >> 2];
        case 8:
          return u ? (p) => ze[p >> 3] : (p) => Ge[p >> 3];
        default:
          throw new TypeError(`invalid integer width (${l}): ${s}`);
      }
    }, kt = (s) => {
      if (s === null) return "null";
      var l = typeof s;
      return l === "object" || l === "array" || l === "function" ? s.toString() : "" + s;
    }, hn = (s, l, u, p) => {
      if (l < u || l > p) throw new TypeError(`Passing a number "${kt(l)}" from JS side to C/C++ side to an argument of type "${s}", which is outside the valid range [${u}, ${p}]!`);
    }, nr = (s, l, u, p, y) => {
      l = F(l);
      const _ = p === 0n;
      let P = (N) => N;
      if (_) {
        const N = u * 8;
        P = (D) => BigInt.asUintN(N, D), y = P(y);
      }
      lt(s, {
        name: l,
        fromWireType: P,
        toWireType: (N, D) => {
          if (typeof D == "number") D = BigInt(D);
          else if (typeof D != "bigint") throw new TypeError(`Cannot convert "${kt(D)}" to ${l}`);
          return hn(l, D, p, y), D;
        },
        readValueFromPointer: Vt(l, u, !_),
        destructorFunction: null
      });
    }, Ye = (s, l, u, p) => {
      l = F(l), lt(s, {
        name: l,
        fromWireType: function(y) {
          return !!y;
        },
        toWireType: function(y, _) {
          return _ ? u : p;
        },
        readValueFromPointer: function(y) {
          return this.fromWireType(Ze[y]);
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
      Be(l(s) + " instance already deleted");
    }, vn = false, pn = (s) => {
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
      for (l === void 0 && Be("ptr should not be undefined"); s.baseClass; ) l = s.upcast(l), s = s.baseClass;
      return l;
    }, Ss = (s, l) => (l = _s(s, l), Ur[l]), $o = class extends Error {
      constructor(l) {
        super(l), this.name = "InternalError";
      }
    }, ti = (s) => {
      throw new $o(s);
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
      var D = Yn(l, this.registeredClass, N.registeredClass);
      return D === null ? y.call(this) : this.isSmartPointer ? rr(N.registeredClass.instancePrototype, {
        ptrType: N,
        ptr: D,
        smartPtrType: this,
        smartPtr: s
      }) : rr(N.registeredClass.instancePrototype, {
        ptrType: N,
        ptr: D
      });
    }
    var Br = (s) => globalThis.FinalizationRegistry ? (vn = new FinalizationRegistry((l) => {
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
        "captureStackTrace" in Error && Error.captureStackTrace(P, ks), y.leakWarning = P.stack.replace(/^Error: /, ""), vn.register(l, y, l);
      }
      return l;
    }, pn = (l) => vn.unregister(l), Br(s)) : (Br = (l) => l, s), vf = () => {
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
          this.$$.ptr || ft(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && Be("Object already scheduled for deletion"), pn(this), Bn(this.$$), this.$$.preservePointerOnDelete || (this.$$.smartPtr = void 0, this.$$.ptr = void 0);
        },
        isDeleted() {
          return !this.$$.ptr;
        },
        deleteLater() {
          return this.$$.ptr || ft(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && Be("Object already scheduled for deletion"), this.$$.deleteScheduled = true, this;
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
          return s[l].overloadTable.hasOwnProperty(y.length) || Be(`Function '${u}' called with an invalid number of arguments (${y.length}) - expects one of (${s[l].overloadTable})!`), s[l].overloadTable[y.length].apply(this, y);
        }, s[l].overloadTable = [], s[l].overloadTable[p.argCount] = p;
      }
    }, Di = (s, l, u) => {
      t.hasOwnProperty(s) ? ((u === void 0 || t[s].overloadTable !== void 0 && t[s].overloadTable[u] !== void 0) && Be(`Cannot register public name '${s}' twice`), jl(t, s, s), t[s].overloadTable.hasOwnProperty(u) && Be(`Cannot register multiple overloads of a function with the same number of arguments (${u})!`), t[s].overloadTable[u] = l) : (t[s] = l, t[s].argCount = u);
    }, yf = 48, wf = 57, bf = (s) => {
      x(typeof s == "string"), s = s.replace(/[^a-zA-Z0-9_]/g, "$");
      var l = s.charCodeAt(0);
      return l >= yf && l <= wf ? `_${s}` : s;
    };
    function _f(s, l, u, p, y, _, P, N) {
      this.name = s, this.constructor = l, this.instancePrototype = u, this.rawDestructor = p, this.baseClass = y, this.getActualType = _, this.upcast = P, this.downcast = N, this.pureVirtualFunctions = [];
    }
    var Es = (s, l, u) => {
      for (; l !== u; ) l.upcast || Be(`Expected null or instance of ${u.name}, got an instance of ${l.name}`), s = l.upcast(s), l = l.baseClass;
      return s;
    };
    function Sf(s, l) {
      if (l === null) return this.isReference && Be(`null is not a valid ${this.name}`), 0;
      l.$$ || Be(`Cannot pass "${kt(l)}" as a ${this.name}`), l.$$.ptr || Be(`Cannot pass deleted object as a pointer of type ${this.name}`);
      var u = l.$$.ptrType.registeredClass, p = Es(l.$$.ptr, u, this.registeredClass);
      return p;
    }
    function kf(s, l) {
      var u;
      if (l === null) return this.isReference && Be(`null is not a valid ${this.name}`), this.isSmartPointer ? (u = this.rawConstructor(), s !== null && s.push(this.rawDestructor, u), u) : 0;
      (!l || !l.$$) && Be(`Cannot pass "${kt(l)}" as a ${this.name}`), l.$$.ptr || Be(`Cannot pass deleted object as a pointer of type ${this.name}`), !this.isConst && l.$$.ptrType.isConst && Be(`Cannot convert argument of type ${l.$$.smartPtrType ? l.$$.smartPtrType.name : l.$$.ptrType.name} to parameter type ${this.name}`);
      var p = l.$$.ptrType.registeredClass;
      if (u = Es(l.$$.ptr, p, this.registeredClass), this.isSmartPointer) switch (l.$$.smartPtr === void 0 && Be("Passing raw pointer to smart pointer is illegal"), this.sharingPolicy) {
        case 0:
          l.$$.smartPtrType === this ? u = l.$$.smartPtr : Be(`Cannot convert argument of type ${l.$$.smartPtrType ? l.$$.smartPtrType.name : l.$$.ptrType.name} to parameter type ${this.name}`);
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
          Be("Unsupported sharing policy");
      }
      return u;
    }
    function xf(s, l) {
      if (l === null) return this.isReference && Be(`null is not a valid ${this.name}`), 0;
      l.$$ || Be(`Cannot pass "${kt(l)}" as a ${this.name}`), l.$$.ptr || Be(`Cannot pass deleted object as a pointer of type ${this.name}`), l.$$.ptrType.isConst && Be(`Cannot convert argument of type ${l.$$.ptrType.name} to parameter type ${this.name}`);
      var u = l.$$.ptrType.registeredClass, p = Es(l.$$.ptr, u, this.registeredClass);
      return p;
    }
    function As(s) {
      return this.fromWireType(Z[s >> 2]);
    }
    var Tf = () => {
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
    function Ps(s, l, u, p, y, _, P, N, D, ne, be) {
      this.name = s, this.registeredClass = l, this.isReference = u, this.isConst = p, this.isSmartPointer = y, this.pointeeType = _, this.sharingPolicy = P, this.rawGetPointee = N, this.rawConstructor = D, this.rawShare = ne, this.rawDestructor = be, !y && l.baseClass === void 0 ? p ? (this.toWireType = Sf, this.destructorFunction = null) : (this.toWireType = xf, this.destructorFunction = null) : this.toWireType = kf;
    }
    var ql = (s, l, u) => {
      t.hasOwnProperty(s) || ti("Replacing nonexistent public symbol"), t[s].overloadTable !== void 0 && u !== void 0 ? t[s].overloadTable[u] = l : (t[s] = l, t[s].argCount = u);
    }, Xl = [], Ef = (s) => {
      var l = Xl[s];
      return l || (Xl[s] = l = Ko.get(s)), x(Ko.get(s) == l, "JavaScript-side Wasm function table mirror is out of date!"), l;
    }, lr = (s, l, u = false) => {
      x(!u, "Async bindings are only supported with JSPI."), s = F(s);
      function p() {
        var _ = Ef(l);
        return _;
      }
      var y = p();
      return typeof y != "function" && Be(`unknown function pointer with signature ${s}: ${l}`), y;
    };
    class Af extends Error {
    }
    var Gl = (s) => {
      var l = sc(s), u = F(l);
      return wr(l), u;
    }, ni = (s, l) => {
      var u = [], p = {};
      function y(_) {
        if (!p[_] && !Ve[_]) {
          if (st[_]) {
            st[_].forEach(y);
            return;
          }
          u.push(_), p[_] = true;
        }
      }
      throw l.forEach(y), new Af(`${s}: ` + u.map(Gl).join([
        ", "
      ]));
    }, cr = (s, l, u) => {
      s.forEach((N) => st[N] = l);
      function p(N) {
        var D = u(N);
        D.length !== s.length && ti("Mismatched type converter count");
        for (var ne = 0; ne < s.length; ++ne) lt(s[ne], D[ne]);
      }
      var y = new Array(l.length), _ = [], P = 0;
      for (let [N, D] of l.entries()) Ve.hasOwnProperty(D) ? y[N] = Ve[D] : (_.push(D), pe.hasOwnProperty(D) || (pe[D] = []), pe[D].push(() => {
        y[N] = Ve[D], ++P, P === _.length && p(y);
      }));
      _.length === 0 && p(y);
    }, Pf = (s, l, u, p, y, _, P, N, D, ne, be, Oe, Le) => {
      be = F(be), _ = lr(y, _), N && (N = lr(P, N)), ne && (ne = lr(D, ne)), Le = lr(Oe, Le);
      var _e2 = bf(be);
      Di(_e2, function() {
        ni(`Cannot construct ${be} due to unbound types`, [
          p
        ]);
      }), cr([
        s,
        l,
        u
      ], p ? [
        p
      ] : [], (Xe) => {
        var _a3;
        Xe = Xe[0];
        var ct, Pt;
        p ? (ct = Xe.registeredClass, Pt = ct.instancePrototype) : Pt = xs.prototype;
        var _t = Ts(be, function(...ii) {
          if (Object.getPrototypeOf(this) !== Rt) throw new St(`Use 'new' to construct ${be}`);
          if (zt.constructor_body === void 0) throw new St(`${be} has no accessible constructor`);
          var Ui = zt.constructor_body[ii.length];
          if (Ui === void 0) throw new St(`Tried to invoke ctor of ${be} with invalid number of parameters (${ii.length}) - expected (${Object.keys(zt.constructor_body).toString()}) parameters instead!`);
          return Ui.apply(this, ii);
        }), Rt = Object.create(Pt, {
          constructor: {
            value: _t
          }
        });
        _t.prototype = Rt;
        var zt = new _f(be, _t, Rt, Le, ct, _, N, ne);
        zt.baseClass && ((_a3 = zt.baseClass).__derivedClasses ?? (_a3.__derivedClasses = []), zt.baseClass.__derivedClasses.push(zt));
        var dn = new Ps(be, zt, true, false, false), An = new Ps(be + "*", zt, false, false, false), Yt = new Ps(be + " const*", zt, false, true, false);
        return ei[s] = {
          pointerType: An,
          constPointerType: Yt
        }, ql(_e2, _t), [
          dn,
          An,
          Yt
        ];
      });
    }, Wo = (s, l) => {
      for (var u = [], p = 0; p < s; p++) u.push(Z[l + p * 4 >> 2]);
      return u;
    }, zo = (s) => {
      for (; s.length; ) {
        var l = s.pop(), u = s.pop();
        u(l);
      }
    };
    function Kl(s) {
      for (var l = 1; l < s.length; ++l) if (s[l] !== null && s[l].destructorFunction === void 0) return true;
      return false;
    }
    function Mf(s, l, u, p, y) {
      if (s < l || s > u) {
        var _ = l == u ? l : `${l} to ${u}`;
        y(`function ${p} called with ${s} arguments, expected ${_}`);
      }
    }
    function Cf(s, l, u, p) {
      var y = Kl(s), _ = s.length - 2, P = [], N = [
        "fn"
      ];
      l && N.push("thisWired");
      for (var D = 0; D < _; ++D) P.push(`arg${D}`), N.push(`arg${D}Wired`);
      P = P.join(","), N = N.join(",");
      var ne = `return function (${P}) {
`;
      ne += `checkArgCount(arguments.length, minArgs, maxArgs, humanName, throwBindingError);
`, y && (ne += `var destructors = [];
`);
      var be = y ? "destructors" : "null", Oe = [
        "humanName",
        "throwBindingError",
        "invoker",
        "fn",
        "runDestructors",
        "fromRetWire",
        "toClassParamWire"
      ];
      l && (ne += `var thisWired = toClassParamWire(${be}, this);
`);
      for (var D = 0; D < _; ++D) {
        var Le = `toArg${D}Wire`;
        ne += `var arg${D}Wired = ${Le}(${be}, arg${D});
`, Oe.push(Le);
      }
      if (ne += (u || p ? "var rv = " : "") + `invoker(${N});
`, y) ne += `runDestructors(destructors);
`;
      else for (var D = l ? 1 : 2; D < s.length; ++D) {
        var _e2 = D === 1 ? "thisWired" : "arg" + (D - 2) + "Wired";
        s[D].destructorFunction !== null && (ne += `${_e2}_dtor(${_e2});
`, Oe.push(`${_e2}_dtor`));
      }
      return u && (ne += `var ret = fromRetWire(rv);
return ret;
`), ne += `}
`, Oe.push("checkArgCount", "minArgs", "maxArgs"), ne = `if (arguments.length !== ${Oe.length}){ throw new Error(humanName + "Expected ${Oe.length} closure arguments " + arguments.length + " given."); }
${ne}`, new Function(Oe, ne);
    }
    function If(s) {
      for (var l = s.length - 2, u = s.length - 1; u >= 2 && s[u].optional; --u) l--;
      return l;
    }
    function Ho(s, l, u, p, y, _) {
      var P = l.length;
      P < 2 && Be("argTypes array size mismatch! Must at least get return value and 'this' types!"), x(!_, "Async bindings are only supported with JSPI.");
      for (var N = l[1] !== null && u !== null, D = Kl(l), ne = !l[0].isVoid, be = P - 2, Oe = If(l), Le = l[0], _e2 = l[1], Xe = [
        s,
        Be,
        p,
        y,
        zo,
        Le.fromWireType.bind(Le),
        _e2 == null ? void 0 : _e2.toWireType.bind(_e2)
      ], ct = 2; ct < P; ++ct) {
        var Pt = l[ct];
        Xe.push(Pt.toWireType.bind(Pt));
      }
      if (!D) for (var ct = N ? 1 : 2; ct < l.length; ++ct) l[ct].destructorFunction !== null && Xe.push(l[ct].destructorFunction);
      Xe.push(Mf, Oe, be);
      var Rt = Cf(l, N, ne, _)(...Xe);
      return Ts(s, Rt);
    }
    var Rf = (s, l, u, p, y, _) => {
      x(l > 0);
      var P = Wo(l, u);
      y = lr(p, y), cr([], [
        s
      ], (N) => {
        N = N[0];
        var D = `constructor ${N.name}`;
        if (N.registeredClass.constructor_body === void 0 && (N.registeredClass.constructor_body = []), N.registeredClass.constructor_body[l - 1] !== void 0) throw new St(`Cannot register multiple constructors with identical number of parameters (${l - 1}) for class '${N.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);
        return N.registeredClass.constructor_body[l - 1] = () => {
          ni(`Cannot construct ${N.name} due to unbound types`, P);
        }, cr([], P, (ne) => (ne.splice(1, 0, null), N.registeredClass.constructor_body[l - 1] = Ho(D, ne, null, y, _), [])), [];
      });
    }, Jl = (s) => {
      s = s.trim();
      const l = s.indexOf("(");
      return l === -1 ? s : (x(s.endsWith(")"), "Parentheses for argument names should match."), s.slice(0, l));
    }, Lf = (s, l, u, p, y, _, P, N, D, ne) => {
      var be = Wo(u, p);
      l = F(l), l = Jl(l), _ = lr(y, _, D), cr([], [
        s
      ], (Oe) => {
        Oe = Oe[0];
        var Le = `${Oe.name}.${l}`;
        l.startsWith("@@") && (l = Symbol[l.substring(2)]), N && Oe.registeredClass.pureVirtualFunctions.push(l);
        function _e2() {
          ni(`Cannot call ${Le} due to unbound types`, be);
        }
        var Xe = Oe.registeredClass.instancePrototype, ct = Xe[l];
        return ct === void 0 || ct.overloadTable === void 0 && ct.className !== Oe.name && ct.argCount === u - 2 ? (_e2.argCount = u - 2, _e2.className = Oe.name, Xe[l] = _e2) : (jl(Xe, l, Le), Xe[l].overloadTable[u - 2] = _e2), cr([], be, (Pt) => {
          var _t = Ho(Le, Pt, Oe, _, P, D);
          return Xe[l].overloadTable === void 0 ? (_t.argCount = u - 2, Xe[l] = _t) : Xe[l].overloadTable[u - 2] = _t, [];
        }), [];
      });
    }, Zl = (s, l, u) => (s instanceof Object || Be(`${u} with invalid "this": ${s}`), s instanceof l.registeredClass.constructor || Be(`${u} incompatible with "this" of type ${s.constructor.name}`), s.$$.ptr || Be(`cannot call emscripten binding method ${u} on deleted object`), Es(s.$$.ptr, s.$$.ptrType.registeredClass, l.registeredClass)), Of = (s, l, u, p, y, _, P, N, D, ne) => {
      l = F(l), y = lr(p, y), cr([], [
        s
      ], (be) => {
        be = be[0];
        var Oe = `${be.name}.${l}`, Le = {
          get() {
            ni(`Cannot access ${Oe} due to unbound types`, [
              u,
              P
            ]);
          },
          enumerable: true,
          configurable: true
        };
        return D ? Le.set = () => ni(`Cannot access ${Oe} due to unbound types`, [
          u,
          P
        ]) : Le.set = (_e2) => Be(Oe + " is a read-only property"), Object.defineProperty(be.registeredClass.instancePrototype, l, Le), cr([], D ? [
          u,
          P
        ] : [
          u
        ], (_e2) => {
          var Xe = _e2[0], ct = {
            get() {
              var _t = Zl(this, be, Oe + " getter");
              return Xe.fromWireType(y(_, _t));
            },
            enumerable: true
          };
          if (D) {
            D = lr(N, D);
            var Pt = _e2[1];
            ct.set = function(_t) {
              var Rt = Zl(this, be, Oe + " setter"), zt = [];
              D(ne, Rt, Pt.toWireType(zt, _t)), zo(zt);
            };
          }
          return Object.defineProperty(be.registeredClass.instancePrototype, l, ct), [];
        }), [];
      });
    }, Ff = (s, l, u) => {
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
    ], Vo = (s) => {
      s > 9 && --jn[s + 1] === 0 && (x(jn[s] !== void 0, "Decref for unallocated handle."), jn[s], jn[s] = void 0, Ql.push(s));
    }, $n = {
      toValue: (s) => (s || Be(`Cannot use deleted val. handle = ${s}`), x(s === 2 || jn[s] !== void 0 && s % 2 === 0, `invalid handle: ${s}`), jn[s]),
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
    }, Nf = {
      name: "emscripten::val",
      fromWireType: (s) => {
        var l = $n.toValue(s);
        return Vo(s), l;
      },
      toWireType: (s, l) => $n.toHandle(l),
      readValueFromPointer: As,
      destructorFunction: null
    }, Df = (s) => lt(s, Nf), Yo = (s, l, u) => {
      switch (l) {
        case 1:
          return u ? function(p) {
            return this.fromWireType(Ne[p]);
          } : function(p) {
            return this.fromWireType(Ze[p]);
          };
        case 2:
          return u ? function(p) {
            return this.fromWireType(xe[p >> 1]);
          } : function(p) {
            return this.fromWireType(ve[p >> 1]);
          };
        case 4:
          return u ? function(p) {
            return this.fromWireType(Ae[p >> 2]);
          } : function(p) {
            return this.fromWireType(Z[p >> 2]);
          };
        default:
          throw new TypeError(`invalid integer width (${l}): ${s}`);
      }
    };
    function Uf(s) {
      return s === 0 ? "object" : s === 1 ? "number" : "string";
    }
    var Bf = (s, l, u, p, y) => {
      l = F(l);
      const _ = Uf(y);
      switch (_) {
        case "object": {
          let ne = function() {
          };
          ne.values = {}, lt(s, {
            name: l,
            constructor: ne,
            valueType: _,
            fromWireType: function(be) {
              return this.constructor.values[be];
            },
            toWireType: (be, Oe) => Oe.value,
            readValueFromPointer: Yo(l, u, p),
            destructorFunction: null
          }), Di(l, ne);
          break;
        }
        case "number": {
          var P = {};
          lt(s, {
            name: l,
            keysMap: P,
            valueType: _,
            fromWireType: (ne) => ne,
            toWireType: (ne, be) => be,
            readValueFromPointer: Yo(l, u, p),
            destructorFunction: null
          }), Di(l, P), delete t[l].argCount;
          break;
        }
        case "string": {
          var N = {}, D = {}, P = {};
          lt(s, {
            name: l,
            valuesMap: N,
            reverseMap: D,
            keysMap: P,
            valueType: _,
            fromWireType: function(be) {
              return this.reverseMap[be];
            },
            toWireType: function(be, Oe) {
              return this.valuesMap[Oe];
            },
            readValueFromPointer: Yo(l, u, p),
            destructorFunction: null
          }), Di(l, P), delete t[l].argCount;
          break;
        }
      }
    }, ec = (s, l) => {
      var u = Ve[s];
      return u === void 0 && Be(`${l} has unknown type ${Gl(s)}`), u;
    }, $f = (s, l, u) => {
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
    }, Wf = (s, l) => {
      switch (l) {
        case 4:
          return function(u) {
            return this.fromWireType(ht[u >> 2]);
          };
        case 8:
          return function(u) {
            return this.fromWireType(K[u >> 3]);
          };
        default:
          throw new TypeError(`invalid float width (${l}): ${s}`);
      }
    }, zf = (s, l, u) => {
      l = F(l), lt(s, {
        name: l,
        fromWireType: (p) => p,
        toWireType: (p, y) => {
          if (typeof y != "number" && typeof y != "boolean") throw new TypeError(`Cannot convert ${kt(y)} to ${l}`);
          return y;
        },
        readValueFromPointer: Wf(l, u),
        destructorFunction: null
      });
    }, Hf = (s, l, u, p, y, _, P, N) => {
      var D = Wo(l, u);
      s = F(s), s = Jl(s), y = lr(p, y, P), Di(s, function() {
        ni(`Cannot call ${s} due to unbound types`, D);
      }, l - 1), cr([], D, (ne) => {
        var be = [
          ne[0],
          null
        ].concat(ne.slice(1));
        return ql(s, Ho(s, be, null, y, _, P), l - 1), [];
      });
    }, Vf = (s, l, u, p, y) => {
      l = F(l);
      const _ = p === 0;
      let P = (D) => D;
      if (_) {
        var N = 32 - 8 * u;
        P = (D) => D << N >>> N, y = P(y);
      }
      lt(s, {
        name: l,
        fromWireType: P,
        toWireType: (D, ne) => {
          if (typeof ne != "number" && typeof ne != "boolean") throw new TypeError(`Cannot convert "${kt(ne)}" to ${l}`);
          return hn(l, ne, p, y), ne;
        },
        readValueFromPointer: Vt(l, u, p !== 0),
        destructorFunction: null
      });
    }, Yf = (s, l, u) => {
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
        var N = Z[P >> 2], D = Z[P + 4 >> 2];
        return new y(Ne.buffer, D, N);
      }
      u = F(u), lt(s, {
        name: u,
        fromWireType: _,
        readValueFromPointer: _
      }, {
        ignoreDuplicateRegistrations: true
      });
    }, jf = (s, l, u) => (x(typeof u == "number", "stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), Ln(s, Ze, l, u)), qf = (s, l) => {
      l = F(l), lt(s, {
        name: l,
        fromWireType(u) {
          var p = Z[u >> 2], y = u + 4, _;
          return _ = Dt(y, p, true), wr(u), _;
        },
        toWireType(u, p) {
          p instanceof ArrayBuffer && (p = new Uint8Array(p));
          var y, _ = typeof p == "string";
          _ || ArrayBuffer.isView(p) && p.BYTES_PER_ELEMENT == 1 || Be("Cannot pass non-string to std::string"), _ ? y = un(p) : y = p.length;
          var P = qo(4 + y + 1), N = P + 4;
          return Z[P >> 2] = y, _ ? jf(p, N, y + 1) : Ze.set(p, N), u !== null && u.push(wr, P), P;
        },
        readValueFromPointer: As,
        destructorFunction(u) {
          wr(u);
        }
      });
    }, tc = globalThis.TextDecoder ? new TextDecoder("utf-16le") : void 0, Xf = (s, l, u) => {
      x(s % 2 == 0, "Pointer passed to UTF16ToString must be aligned to two bytes!");
      var p = s >> 1, y = Qe(ve, p, l / 2, u);
      if (y - p > 16 && tc) return tc.decode(ve.subarray(p, y));
      for (var _ = "", P = p; P < y; ++P) {
        var N = ve[P];
        _ += String.fromCharCode(N);
      }
      return _;
    }, Gf = (s, l, u) => {
      if (x(l % 2 == 0, "Pointer passed to stringToUTF16 must be aligned to two bytes!"), x(typeof u == "number", "stringToUTF16(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), u ?? (u = 2147483647), u < 2) return 0;
      u -= 2;
      for (var p = l, y = u < s.length * 2 ? u / 2 : s.length, _ = 0; _ < y; ++_) {
        var P = s.charCodeAt(_);
        xe[l >> 1] = P, l += 2;
      }
      return xe[l >> 1] = 0, l - p;
    }, Kf = (s) => s.length * 2, Jf = (s, l, u) => {
      x(s % 4 == 0, "Pointer passed to UTF32ToString must be aligned to four bytes!");
      for (var p = "", y = s >> 2, _ = 0; !(_ >= l / 4); _++) {
        var P = Z[y + _];
        if (!P && !u) break;
        p += String.fromCodePoint(P);
      }
      return p;
    }, Zf = (s, l, u) => {
      if (x(l % 4 == 0, "Pointer passed to stringToUTF32 must be aligned to four bytes!"), x(typeof u == "number", "stringToUTF32(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), u ?? (u = 2147483647), u < 4) return 0;
      for (var p = l, y = p + u - 4, _ = 0; _ < s.length; ++_) {
        var P = s.codePointAt(_);
        if (P > 65535 && _++, Ae[l >> 2] = P, l += 4, l + 4 > y) break;
      }
      return Ae[l >> 2] = 0, l - p;
    }, Qf = (s) => {
      for (var l = 0, u = 0; u < s.length; ++u) {
        var p = s.codePointAt(u);
        p > 65535 && u++, l += 4;
      }
      return l;
    }, eh = (s, l, u) => {
      u = F(u);
      var p, y, _;
      l === 2 ? (p = Xf, y = Gf, _ = Kf) : (x(l === 4, "only 2-byte and 4-byte strings are currently supported"), p = Jf, y = Zf, _ = Qf), lt(s, {
        name: u,
        fromWireType: (P) => {
          var N = Z[P >> 2], D = p(P + 4, N * l, true);
          return wr(P), D;
        },
        toWireType: (P, N) => {
          typeof N != "string" && Be(`Cannot pass non-string to C++ string type ${u}`);
          var D = _(N), ne = qo(4 + D + l);
          return Z[ne >> 2] = D / l, y(N, ne + 4, D + l), P !== null && P.push(wr, ne), ne;
        },
        readValueFromPointer: As,
        destructorFunction(P) {
          wr(P);
        }
      });
    }, th = (s, l) => {
      l = F(l), lt(s, {
        isVoid: true,
        name: l,
        fromWireType: () => {
        },
        toWireType: (u, p) => {
        }
      });
    }, jo = [], nh = (s) => {
      var l = jo.length;
      return jo.push(s), l;
    }, rh = (s, l) => {
      for (var u = new Array(s), p = 0; p < s; ++p) u[p] = ec(Z[l + p * 4 >> 2], `parameter ${p}`);
      return u;
    }, ih = (s, l, u) => {
      var p = [], y = s(p, u);
      return p.length && (Z[l >> 2] = $n.toHandle(p)), y;
    }, sh = {}, nc = (s) => {
      var l = sh[s];
      return l === void 0 ? F(s) : l;
    }, oh = (s, l, u) => {
      var p = 8, [y, ..._] = rh(s, l), P = y.toWireType.bind(y), N = _.map((_e2) => _e2.readValueFromPointer.bind(_e2));
      s--;
      var D = {
        toValue: $n.toValue
      }, ne = N.map((_e2, Xe) => {
        var ct = `argFromPtr${Xe}`;
        return D[ct] = _e2, `${ct}(args${Xe ? "+" + Xe * p : ""})`;
      }), be;
      switch (u) {
        case 0:
          be = "toValue(handle)";
          break;
        case 2:
          be = "new (toValue(handle))";
          break;
        case 3:
          be = "";
          break;
        case 1:
          D.getStringOrSymbol = nc, be = "toValue(handle)[getStringOrSymbol(methodName)]";
          break;
      }
      be += `(${ne})`, y.isVoid || (D.toReturnWire = P, D.emval_returnValue = ih, be = `return emval_returnValue(toReturnWire, destructorsRef, ${be})`), be = `return function (handle, methodName, destructorsRef, args) {
${be}
}`;
      var Oe = new Function(Object.keys(D), be)(...Object.values(D)), Le = `methodCaller<(${_.map((_e2) => _e2.name)}) => ${y.name}>`;
      return nh(Ts(Le, Oe));
    }, ah = (s) => {
      s > 9 && (jn[s + 1] += 1);
    }, lh = (s, l, u, p, y) => jo[s](l, u, p, y), ch = () => $n.toHandle([]), uh = (s) => $n.toHandle(nc(s)), dh = () => $n.toHandle({}), fh = (s) => {
      var l = $n.toValue(s);
      zo(l), Vo(s);
    }, hh = (s, l, u) => {
      s = $n.toValue(s), l = $n.toValue(l), u = $n.toValue(u), s[l] = u;
    }, ph = () => Date.now(), mh = () => 2147483648, gh = (s, l) => (x(l, "alignment argument is required"), Math.ceil(s / l) * l), vh = (s) => {
      var l = Ms.buffer.byteLength, u = (s - l + 65535) / 65536 | 0;
      try {
        return Ms.grow(u), we(), 1;
      } catch (p) {
        L(`growMemory: Attempted to grow heap from ${l} bytes to ${s} bytes, but got error: ${p}`);
      }
    }, yh = (s) => {
      var l = Ze.length;
      s >>>= 0, x(s > l);
      var u = mh();
      if (s > u) return L(`Cannot enlarge memory, requested ${s} bytes, but the limit is ${u} bytes!`), false;
      for (var p = 1; p <= 4; p *= 2) {
        var y = l * (1 + 0.2 / p);
        y = Math.min(y, s + 100663296);
        var _ = Math.min(u, gh(Math.max(s, y), 65536)), P = vh(_);
        if (P) return true;
      }
      return L(`Failed to grow the heap from ${l} bytes to ${_} bytes, not enough memory!`), false;
    }, rc = 0, ic = () => Pe || rc > 0, wh = (s) => {
      var _a3;
      ic() || ((_a3 = t.onExit) == null ? void 0 : _a3.call(t, s), B = true), f(s, new re(s));
    }, bh = (s, l) => {
      if ($h(), ic() && !l) {
        var u = `program exited (with status: ${s}), but keepRuntimeAlive() is set (counter=${rc}) due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)`;
        ke == null ? void 0 : ke(u), L(u);
      }
      wh(s);
    }, _h = bh;
    function Sh(s) {
      try {
        var l = dt.getStreamFromFD(s);
        return m.close(l), 0;
      } catch (u) {
        if (typeof m > "u" || u.name !== "ErrnoError") throw u;
        return u.errno;
      }
    }
    var kh = (s, l, u, p) => {
      for (var y = 0, _ = 0; _ < u; _++) {
        var P = Z[l >> 2], N = Z[l + 4 >> 2];
        l += 8;
        var D = m.read(s, Ne, P, N, p);
        if (D < 0) return -1;
        if (y += D, D < N) break;
      }
      return y;
    };
    function xh(s, l, u, p) {
      try {
        var y = dt.getStreamFromFD(s), _ = kh(y, l, u);
        return Z[p >> 2] = _, 0;
      } catch (P) {
        if (typeof m > "u" || P.name !== "ErrnoError") throw P;
        return P.errno;
      }
    }
    var Th = 9007199254740992, Eh = -9007199254740992, Ah = (s) => s < Eh || s > Th ? NaN : Number(s);
    function Ph(s, l, u, p) {
      l = Ah(l);
      try {
        if (isNaN(l)) return 61;
        var y = dt.getStreamFromFD(s);
        return m.llseek(y, l, u), ze[p >> 3] = BigInt(y.position), y.getdents && l === 0 && u === 0 && (y.getdents = null), 0;
      } catch (_) {
        if (typeof m > "u" || _.name !== "ErrnoError") throw _;
        return _.errno;
      }
    }
    var Mh = (s, l, u, p) => {
      for (var y = 0, _ = 0; _ < u; _++) {
        var P = Z[l >> 2], N = Z[l + 4 >> 2];
        l += 8;
        var D = m.write(s, Ne, P, N, p);
        if (D < 0) return -1;
        if (y += D, D < N) break;
      }
      return y;
    };
    function Ch(s, l, u, p) {
      try {
        var y = dt.getStreamFromFD(s), _ = Mh(y, l, u);
        return Z[p >> 2] = _, 0;
      } catch (P) {
        if (typeof m > "u" || P.name !== "ErrnoError") throw P;
        return P.errno;
      }
    }
    var Ih = (...s) => m.createPath(...s), Rh = (...s) => m.unlink(...s), Lh = (...s) => m.createLazyFile(...s), Oh = (...s) => m.createDevice(...s);
    m.createPreloadedFile = fn, m.preloadFile = Fn, m.staticInit(), vf(), Tf(), x(jn.length === 5 * 2);
    {
      if (t.noExitRuntime && (Pe = t.noExitRuntime), t.preloadPlugins && (cn = t.preloadPlugins), t.print && (T = t.print), t.printErr && (L = t.printErr), t.wasmBinary && (A = t.wasmBinary), Dh(), t.arguments && t.arguments, t.thisProgram && t.thisProgram, x(typeof t.memoryInitializerPrefixURL > "u", "Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead"), x(typeof t.pthreadMainPrefixURL > "u", "Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead"), x(typeof t.cdInitializerPrefixURL > "u", "Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead"), x(typeof t.filePackagePrefixURL > "u", "Module.filePackagePrefixURL option was removed, use Module.locateFile instead"), x(typeof t.read > "u", "Module.read option was removed"), x(typeof t.readAsync > "u", "Module.readAsync option was removed (modify readAsync in JS)"), x(typeof t.readBinary > "u", "Module.readBinary option was removed (modify readBinary in JS)"), x(typeof t.setWindowTitle > "u", "Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)"), x(typeof t.TOTAL_MEMORY > "u", "Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY"), x(typeof t.ENVIRONMENT > "u", "Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)"), x(typeof t.STACK_SIZE > "u", "STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time"), x(typeof t.wasmMemory > "u", "Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally"), x(typeof t.INITIAL_MEMORY > "u", "Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically"), t.preInit) for (typeof t.preInit == "function" && (t.preInit = [
        t.preInit
      ]); t.preInit.length > 0; ) t.preInit.shift()();
      $("preInit");
    }
    t.addRunDependency = Kt, t.removeRunDependency = It, t.FS_preloadFile = Fn, t.FS_unlink = Rh, t.FS_createPath = Ih, t.FS_createDevice = Oh, t.FS = m, t.FS_createDataFile = te, t.FS_createLazyFile = Lh;
    var Fh = [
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
    Fh.forEach(Q);
    var Nh = [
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
    Nh.forEach(ce);
    function Dh() {
      he("fetchSettings"), he("logReadFiles"), he("loadSplitModule"), he("onMalloc"), he("onRealloc"), he("onFree"), he("onSbrkGrow");
    }
    var sc = le("___getTypeName"), qo = le("_malloc"), wr = le("_free"), Xo = le("_fflush"), Go = le("_emscripten_stack_get_end"), oc = le("_strerror"), ac = le("_emscripten_stack_init"), Ms = le("wasmMemory"), Ko = le("wasmTable");
    function Uh(s) {
      x(typeof s.__getTypeName < "u", "missing Wasm export: __getTypeName"), x(typeof s.malloc < "u", "missing Wasm export: malloc"), x(typeof s.free < "u", "missing Wasm export: free"), x(typeof s.fflush < "u", "missing Wasm export: fflush"), x(typeof s.emscripten_stack_get_end < "u", "missing Wasm export: emscripten_stack_get_end"), x(typeof s.emscripten_stack_get_base < "u", "missing Wasm export: emscripten_stack_get_base"), x(typeof s.strerror < "u", "missing Wasm export: strerror"), x(typeof s.emscripten_stack_init < "u", "missing Wasm export: emscripten_stack_init"), x(typeof s.emscripten_stack_get_free < "u", "missing Wasm export: emscripten_stack_get_free"), x(typeof s._emscripten_stack_restore < "u", "missing Wasm export: _emscripten_stack_restore"), x(typeof s._emscripten_stack_alloc < "u", "missing Wasm export: _emscripten_stack_alloc"), x(typeof s.emscripten_stack_get_current < "u", "missing Wasm export: emscripten_stack_get_current"), x(typeof s.memory < "u", "missing Wasm export: memory"), x(typeof s.__indirect_function_table < "u", "missing Wasm export: __indirect_function_table"), sc = Y("__getTypeName", 1), qo = Y("malloc", 1), wr = Y("free", 1), Xo = Y("fflush", 1), Go = s.emscripten_stack_get_end, s.emscripten_stack_get_base, oc = Y("strerror", 1), ac = s.emscripten_stack_init, s.emscripten_stack_get_free, s._emscripten_stack_restore, s._emscripten_stack_alloc, s.emscripten_stack_get_current, Ms = t.wasmMemory = s.memory, Ko = s.__indirect_function_table;
    }
    var lc = {
      __assert_fail: je,
      __cxa_throw: rn,
      __syscall_fcntl64: ar,
      __syscall_ioctl: Ni,
      __syscall_openat: kn,
      _abort_js: Dr,
      _embind_register_bigint: nr,
      _embind_register_bool: Ye,
      _embind_register_class: Pf,
      _embind_register_class_constructor: Rf,
      _embind_register_class_function: Lf,
      _embind_register_class_property: Of,
      _embind_register_constant: Ff,
      _embind_register_emval: Df,
      _embind_register_enum: Bf,
      _embind_register_enum_value: $f,
      _embind_register_float: zf,
      _embind_register_function: Hf,
      _embind_register_integer: Vf,
      _embind_register_memory_view: Yf,
      _embind_register_std_string: qf,
      _embind_register_std_wstring: eh,
      _embind_register_void: th,
      _emval_create_invoker: oh,
      _emval_decref: Vo,
      _emval_incref: ah,
      _emval_invoke: lh,
      _emval_new_array: ch,
      _emval_new_cstring: uh,
      _emval_new_object: dh,
      _emval_run_destructors: fh,
      _emval_set_property: hh,
      emscripten_date_now: ph,
      emscripten_resize_heap: yh,
      exit: _h,
      fd_close: Sh,
      fd_read: xh,
      fd_seek: Ph,
      fd_write: Ch
    }, cc;
    function Bh() {
      ac(), O();
    }
    function Jo() {
      if (qe > 0) {
        Ke = Jo;
        return;
      }
      if (Bh(), Te(), qe > 0) {
        Ke = Jo;
        return;
      }
      function s() {
        var _a3;
        x(!cc), cc = true, t.calledRun = true, !B && (Ce(), Ee == null ? void 0 : Ee(t), (_a3 = t.onRuntimeInitialized) == null ? void 0 : _a3.call(t), $("onRuntimeInitialized"), x(!t._main, 'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]'), ue());
      }
      t.setStatus ? (t.setStatus("Running..."), setTimeout(() => {
        setTimeout(() => t.setStatus(""), 1), s();
      }, 1)) : s(), W();
    }
    function $h() {
      var _a3;
      var s = T, l = L, u = false;
      T = L = (D) => {
        u = true;
      };
      try {
        Xo(0);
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
      T = s, L = l, u && tt("stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.");
    }
    var ri;
    ri = await X(), Jo(), Ue ? e = t : e = new Promise((s, l) => {
      Ee = s, ke = l;
    });
    for (const s of Object.keys(t)) s in n || Object.defineProperty(n, s, {
      configurable: true,
      get() {
        de(`Access to module property ('${s}') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.`);
      }
    });
    return e;
  }
  let Rs = null;
  function pp() {
    return Rs || (Rs = hp({
      print: (n) => console.log("micropolisengine:", n),
      printErr: (n) => console.error("micropolisengine: ERROR:", n),
      setStatus: (n) => console.log("micropolisengine: status:", n),
      locateFile: (n) => n.startsWith("/") ? n : `/${n}`,
      onRuntimeInitialized: () => console.log("micropolisengine: runtime initialized")
    }), Rs);
  }
  function xu(n) {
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
    const t = xu(n);
    if (!t) return null;
    const r = e.getMapAddress() / 2, i = r + e.getMapSize() / 2, o = t.subarray(r, i), c = e.getMopAddress() / 2, d = c + e.getMopSize() / 2, h = t.subarray(c, d);
    return {
      mapData: o,
      mopData: h
    };
  }
  let ur = null, Pn = null;
  const ia = "__MICROPOLIS_SINGLETON__";
  function gl() {
    const n = globalThis;
    return n[ia] || (n[ia] = {
      simulator: null,
      engine: null,
      viewCount: 0
    }), n[ia];
  }
  async function mp() {
    const n = gl();
    return n.engine ? (ur = n.engine, ur) : ur ? (n.engine = ur, ur) : (ur = await pp(), n.engine = ur, ur);
  }
  class gp {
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
      __publicField(this, "speed", Mi(Eo));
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
      if (this.disposed = false, this.micropolisengine = await mp(), this.micropolisengine === null) {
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
  async function vp(n, e) {
    const t = gl();
    if (t.simulator && (Pn = t.simulator), Pn ? Pn.registerRenderCallback(e || (() => {
    })) : (Pn = new gp(), await Pn.initialize(n, e), Pn.registerRenderCallback(e || (() => {
    })), Pn.loadDefaultCityOnce(), Pn.micropolis.enableDisasters = true, Pn.setSpeed(Pn.speed), Pn.setPaused(false), t.simulator = Pn), t.viewCount = (t.viewCount || 0) + 1, t.viewCount === 1) try {
      Pn.setPaused(false);
    } catch {
    }
    return Pn;
  }
  function yp(n) {
    const e = gl();
    if (e.simulator && (n && e.simulator.unregisterRenderCallback(n), e.viewCount = Math.max(0, (e.viewCount || 0) - 1), e.viewCount, e.viewCount === 0)) try {
      e.simulator.setPaused(true);
    } catch {
    }
  }
  const wp = {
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
    return n < 0 ? "" : wp[n] ?? `City message #${n}`;
  }
  const Tu = /* @__PURE__ */ new Set([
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
  ]), bp = /* @__PURE__ */ new Set([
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
  ], Eu = "micropolis-tile-set";
  function _p() {
    var _a2;
    try {
      const n = Number((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Eu));
      return Number.isInteger(n) && n >= 0 && n < Jn.length ? n : 0;
    } catch {
      return 0;
    }
  }
  function vl(n) {
    var _a2;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem(Eu, String(n));
    } catch {
    }
  }
  let Ut = q(null);
  function mn() {
    var _a2;
    const n = (_a2 = a(Ut)) == null ? void 0 : _a2.micropolis;
    if (!n) throw new Error("micropolisReactive: attach MicropolisSimulator before engine access");
    return n;
  }
  let no = q(0), gi = q(0), vi = q(0), ro = q(""), Ia = q(""), Ra = q(0), La = q(0), Oa = q(0), io = q(0), so = q(0), oo = q(1), Ki = q(false), sa = q(Ct(Eo)), Fa = q(0), oa = q(0), ao = q(0), bn = q(0), mc = q(0), gc = q(Ct({
    x: 0,
    y: 0,
    w: 0,
    h: 0
  })), lo = q(0), qs = q(0), Na = q(0), Da = q(-1), Ua = q(0), Ba = q(0), $a = q(false), Wa = q(false), Yi = q(false), Xs = q(Ct({
    visible: false
  })), za = q(0), Ha = q(0), Va = q(0);
  function Ot() {
    var _a2, _b2;
    const n = (_a2 = a(Ut)) == null ? void 0 : _a2.micropolis;
    n && (M(no, n.totalFunds, true), M(gi, n.cityYear, true), M(vi, n.cityMonth, true), M(ro, n.cityName, true), M(Ia, n.cityFileName, true), M(io, ((_b2 = n.gameLevel) == null ? void 0 : _b2.value) ?? Number(n.gameLevel), true), M(so, n.simSpeed, true), M(oo, n.simPasses, true), M(Ki, n.simPaused, true), M(ao, n.cityTax, true), M(za, n.cityPop, true), M(Ha, n.cityScore, true), M(Va, n.cityTime, true));
  }
  let aa = null, co = q(null), Au = null, Pu = null, Mu = null, Cu = q(Ct({
    strength: 0,
    at: 0
  }));
  const vc = 2e3;
  let Hr = Ct([]);
  class Sp {
    autoGoto(e, t, r, i, o) {
      var _a2;
      (_a2 = a(co)) == null ? void 0 : _a2(r, i, true);
    }
    didGenerateMap(e, t, r) {
      Ot(), Nt(bn);
    }
    didLoadCity(e, t, r) {
      Ot(), Nt(bn);
    }
    didLoadScenario(e, t, r, i) {
      Ot();
    }
    didLoseGame(e, t) {
      Ot();
    }
    didSaveCity(e, t, r) {
      Ot();
    }
    didTool(e, t, r, i, o) {
      Nt(bn);
    }
    didWinGame(e, t) {
      Ot();
    }
    didntLoadCity(e, t, r) {
    }
    didntSaveCity(e, t, r) {
    }
    makeSound(e, t, r, i, o, c) {
      Au == null ? void 0 : Au(r, i, o, c);
    }
    newGame(e, t) {
      Ot(), Nt(bn);
    }
    saveCityAs(e, t, r) {
      Ot();
    }
    sendMessage(e, t, r, i, o, c, d) {
      var _a2, _b2, _c2;
      M(Da, r, true), M(Ua, i, true), M(Ba, o, true), M($a, c, true), M(Wa, d, true);
      const h = Hr[Hr.length - 1];
      r > 0 && !(h && h.index === r && h.year === a(gi) && h.month === a(vi)) && (Hr.push({
        index: r,
        x: i,
        y: o,
        picture: c,
        important: d,
        year: a(gi),
        month: a(vi)
      }), i >= 0 && o >= 0 && Tu.has(r) && ((_b2 = (_a2 = a(Ut)) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.autoGoto) && ((_c2 = a(co)) == null ? void 0 : _c2(i, o, true)), Hr.length > vc && Hr.splice(0, Hr.length - vc));
    }
    showBudgetAndWait(e, t) {
      M(Yi, true), Nt(lo), Pu == null ? void 0 : Pu();
    }
    showZoneStatus(e, t, r, i, o, c, d, h, f, b) {
      M(Xs, {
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
      Nt(bn), M(Cu, {
        strength: r,
        at: performance.now()
      }, true), Mu == null ? void 0 : Mu(r);
    }
    startGame(e, t) {
      Ot();
    }
    startScenario(e, t, r) {
      Ot();
    }
    updateBudget(e, t) {
      Nt(lo);
    }
    updateCityName(e, t, r) {
      M(ro, r, true);
    }
    updateDate(e, t, r, i) {
      M(gi, r, true), M(vi, i, true);
    }
    updateDemand(e, t, r, i, o) {
      M(Ra, r, true), M(La, i, true), M(Oa, o, true);
    }
    updateEvaluation(e, t) {
      Nt(qs);
    }
    updateFunds(e, t, r) {
      M(no, r, true);
    }
    updateGameLevel(e, t, r) {
      M(io, r, true);
    }
    updateHistory(e, t) {
      Nt(Na);
    }
    updateMap(e, t) {
      Nt(bn);
    }
    updateOptions(e, t) {
      Nt(Fa), Ot();
    }
    updatePasses(e, t, r) {
      M(oo, r, true);
    }
    updatePaused(e, t, r) {
      M(Ki, r, true);
    }
    updateSpeed(e, t, r) {
      M(so, r, true);
    }
    updateTaxRate(e, t, r) {
      M(ao, r, true);
    }
    delete() {
    }
  }
  const kp = new Sp();
  function xp() {
    var _a2, _b2, _c2;
    const n = (_a2 = a(Ut)) == null ? void 0 : _a2.micropolis;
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
  function Iu() {
    var _a2;
    const n = (_a2 = a(Ut)) == null ? void 0 : _a2.micropolisengine;
    return n ? {
      w: n.WORLD_W,
      h: n.WORLD_H
    } : null;
  }
  function la(n, e) {
    const t = Iu();
    return !t || n < 0 || e < 0 || n >= t.w || e >= t.h ? null : e * t.w + n;
  }
  const G = {
    get engineCallback() {
      return kp;
    },
    attach(n) {
      var _a2;
      M(Ut, n, true), n.onPausedChange = (e) => {
        M(Ki, e, true);
      }, n.onSpeedChange = (e) => {
        M(sa, e.id, true);
      }, n.onTileSetChange = (e) => {
        M(oa, e, true), vl(e);
      }, M(oa, n.tileSet ?? 0, true), M(sa, ((_a2 = n.speed) == null ? void 0 : _a2.id) ?? Eo, true), Ot();
    },
    detach() {
      a(Ut) && (a(Ut).onPausedChange = null, a(Ut).onSpeedChange = null, a(Ut).onTileSetChange = null), M(Ut, null);
    },
    syncFromEngine: Ot,
    get quake() {
      return a(Cu);
    },
    get simulator() {
      return a(Ut);
    },
    get wasmModule() {
      var _a2;
      return ((_a2 = a(Ut)) == null ? void 0 : _a2.micropolisengine) ?? null;
    },
    memory: {
      get mapU16() {
        var _a2;
        return ((_a2 = a(Ut)) == null ? void 0 : _a2.mapData) ?? null;
      },
      get mopU16() {
        var _a2;
        return ((_a2 = a(Ut)) == null ? void 0 : _a2.mopData) ?? null;
      },
      get heapU16() {
        var _a2;
        const n = (_a2 = a(Ut)) == null ? void 0 : _a2.micropolisengine;
        return n ? xu(n) : null;
      },
      get mapWordLength() {
        var _a2;
        const n = (_a2 = a(Ut)) == null ? void 0 : _a2.micropolis;
        return n ? n.getMapSize() / 2 : 0;
      },
      get mopWordLength() {
        var _a2;
        const n = (_a2 = a(Ut)) == null ? void 0 : _a2.micropolis;
        return n ? n.getMopSize() / 2 : 0;
      },
      bounds: Iu,
      tileLinearIndex: la,
      mapByteAddress() {
        var _a2, _b2;
        return ((_b2 = (_a2 = a(Ut)) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.getMapAddress()) ?? 0;
      },
      mopByteAddress() {
        var _a2, _b2;
        return ((_b2 = (_a2 = a(Ut)) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.getMopAddress()) ?? 0;
      }
    },
    peek: {
      scalars: xp,
      tile(n, e) {
        var _a2;
        const t = (_a2 = a(Ut)) == null ? void 0 : _a2.micropolis;
        return !t || la(n, e) === null ? null : t.getTile(n, e);
      }
    },
    poke: {
      setTile(n, e, t) {
        const r = mn();
        la(n, e) !== null && (r.setTile(n, e, t), Nt(bn));
      },
      setFunds(n) {
        mn().setFunds(n), Ot();
      },
      setCityTax(n) {
        mn().setCityTax(n), Ot();
      },
      setPasses(n) {
        mn().setPasses(n), Ot();
      },
      setSpeed(n) {
        mn().setSpeed(n), Ot();
      },
      setGameLevel(n) {
        mn().setGameLevel(n), Ot();
      },
      pause() {
        mn().pause(), Ot();
      },
      resume() {
        mn().resume(), Ot();
      },
      doTool(n, e, t) {
        const r = mn().doTool(n, e, t);
        return Nt(bn), r;
      },
      loadCity(n) {
        const e = mn().loadCity(n);
        return Ot(), Nt(bn), e;
      },
      generateSomeRandomCity() {
        mn().generateSomeRandomCity(), Ot(), Nt(bn);
      },
      clearMap() {
        mn().clearMap(), Ot(), Nt(bn);
      },
      generateMap(n) {
        mn().generateMap(n), Ot(), Nt(bn);
      },
      updateMaps() {
        mn().updateMaps(), Nt(bn);
      },
      updateEvaluation() {
        mn().updateEvaluation(), Nt(qs);
      },
      updateFundsFromEngine() {
        mn().updateFunds(), Ot();
      },
      doBudget() {
        mn().doBudget(), Ot(), M(Yi, false);
      },
      setAutoBudget(n) {
        mn().setAutoBudget(n), Ot();
      },
      bumpMap() {
        Nt(bn);
      }
    },
    registerMapPan(n) {
      M(co, n, true);
    },
    registerEarthquake(n) {
      Mu = n;
    },
    registerBudgetWait(n) {
      Pu = n;
    },
    get messageLog() {
      return Hr;
    },
    registerMapCamera(n) {
      aa = n;
    },
    get mapCamera() {
      return (aa == null ? void 0 : aa.get()) ?? null;
    },
    setMapCamera(n) {
      aa == null ? void 0 : aa.set(n);
    },
    panMapTo(n, e, t = false) {
      var _a2;
      (_a2 = a(co)) == null ? void 0 : _a2(n, e, t);
    },
    registerSound(n) {
      Au = n;
    },
    clearBudgetModalRequest() {
      M(Yi, false);
    },
    clearZoneStatus() {
      M(Xs, {
        visible: false
      }, true);
    },
    get attachedSimulator() {
      return a(Ut);
    },
    get totalFunds() {
      return a(no);
    },
    get cityYear() {
      return a(gi);
    },
    get cityMonth() {
      return a(vi);
    },
    get cityName() {
      return a(ro);
    },
    get cityFileName() {
      return a(Ia);
    },
    get demandR() {
      return a(Ra);
    },
    get demandC() {
      return a(La);
    },
    get demandI() {
      return a(Oa);
    },
    get gameLevel() {
      return a(io);
    },
    get simSpeed() {
      return a(so);
    },
    get simPasses() {
      return a(oo);
    },
    get simPaused() {
      return a(Ki);
    },
    get speedId() {
      return a(sa);
    },
    get tileSet() {
      return a(oa);
    },
    get optionsRevision() {
      return a(Fa);
    },
    bumpOptions() {
      Nt(Fa);
    },
    get cityTax() {
      return a(ao);
    },
    get mapRevision() {
      return a(bn);
    },
    get mapCameraRevision() {
      return a(mc);
    },
    bumpMapCameraRevision() {
      Nt(mc);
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
      return a(lo);
    },
    get evaluationRevision() {
      return a(qs);
    },
    get historyRevision() {
      return a(Na);
    },
    get messageIndex() {
      return a(Da);
    },
    get messageX() {
      return a(Ua);
    },
    get messageY() {
      return a(Ba);
    },
    get messagePicture() {
      return a($a);
    },
    get messageImportant() {
      return a(Wa);
    },
    get budgetModalRequested() {
      return a(Yi);
    },
    get zoneStatus() {
      return a(Xs);
    },
    get cityPop() {
      return a(za);
    },
    get cityScore() {
      return a(Ha);
    },
    get cityTime() {
      return a(Va);
    },
    get worldWidth() {
      var _a2, _b2;
      return ((_b2 = (_a2 = a(Ut)) == null ? void 0 : _a2.micropolisengine) == null ? void 0 : _b2.WORLD_W) ?? 0;
    },
    get worldHeight() {
      var _a2, _b2;
      return ((_b2 = (_a2 = a(Ut)) == null ? void 0 : _a2.micropolisengine) == null ? void 0 : _b2.WORLD_H) ?? 0;
    },
    getSnapshot() {
      var _a2, _b2, _c2, _d2;
      return {
        totalFunds: a(no),
        cityYear: a(gi),
        cityMonth: a(vi),
        cityName: a(ro),
        cityFileName: a(Ia),
        demandR: a(Ra),
        demandC: a(La),
        demandI: a(Oa),
        gameLevel: a(io),
        simSpeed: a(so),
        simPasses: a(oo),
        simPaused: a(Ki),
        cityTax: a(ao),
        mapRevision: a(bn),
        budgetRevision: a(lo),
        evaluationRevision: a(qs),
        historyRevision: a(Na),
        messageIndex: a(Da),
        messageX: a(Ua),
        messageY: a(Ba),
        messagePicture: a($a),
        messageImportant: a(Wa),
        budgetModalRequested: a(Yi),
        zoneStatus: a(Xs),
        cityPop: a(za),
        cityScore: a(Ha),
        cityTime: a(Va),
        worldWidth: ((_b2 = (_a2 = a(Ut)) == null ? void 0 : _a2.micropolisengine) == null ? void 0 : _b2.WORLD_W) ?? 0,
        worldHeight: ((_d2 = (_c2 = a(Ut)) == null ? void 0 : _c2.micropolisengine) == null ? void 0 : _d2.WORLD_H) ?? 0
      };
    }
  }, si = 1e-6;
  function ca(n, e, t) {
    return Math.max(e, Math.min(t, n));
  }
  class Tp {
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
      this.panX = ca(e, this.panXMin, this.panXMax), this.panY = ca(t, this.panYMin, this.panYMax);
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
      this.zoom = ca(e, this.zoomMin, this.zoomMax);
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
  const Ep = [
    "ok",
    "space",
    "bounds",
    "points",
    "_constraints",
    "_meta"
  ];
  function Ap(n) {
    return Ep.includes(n);
  }
  function Pp(n) {
    return n ? Object.keys(n).filter((e) => !Ap(e)) : [];
  }
  function Mp(n) {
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
  function Cp(n, e) {
    return Mp({
      ok: (n == null ? void 0 : n.ok) ?? true,
      space: (n == null ? void 0 : n.space) ?? "screen",
      bounds: n == null ? void 0 : n.bounds,
      points: n == null ? void 0 : n.points,
      _constraints: n == null ? void 0 : n._constraints,
      _meta: n == null ? void 0 : n._meta,
      ...Ip(n),
      ...e
    });
  }
  function Ip(n) {
    if (!n) return {};
    const e = {};
    for (const t of Pp(n)) e[t] = n[t];
    return e;
  }
  function Rp(n, e) {
    let t = false;
    e.frame > n.frame && (n.frame = e.frame);
    for (const r of e.removed ?? []) r in n.values && (delete n.values[r], t = true);
    for (const [r, i] of Object.entries(e.updates ?? {})) {
      const o = n.values[r];
      (!o || JSON.stringify(o) !== JSON.stringify(i)) && (n.values[r] = i, t = true);
    }
    for (const [r, i] of Object.entries(e.propUpdates ?? {})) {
      const o = Cp(n.values[r], i), c = n.values[r];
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
  function Lp(n) {
    return {
      frame: 0,
      values: {}
    };
  }
  function Op(n, e, t) {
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
  class yl {
    constructor() {
      __publicField(this, "canvas");
      __publicField(this, "context");
      __publicField(this, "mapData", new Uint16Array(1));
      __publicField(this, "mopData", new Uint16Array(1));
      __publicField(this, "mapWidth", 120);
      __publicField(this, "mapHeight", 100);
      __publicField(this, "viewport", new Tp());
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
      this.canvas = e, this.context = t, this.mapData = r, this.mopData = i, this.mapWidth = o, this.mapHeight = c, this.atlasTileWidth = d, this.atlasTileHeight = h, this.tileLayers = f.map((b) => Op(b, d, h)), this.tileTextureURLs = this.tileLayers.map((b) => b.url), this.panXMax = this.mapWidth, this.panYMax = this.mapHeight, this.syncViewportMapSize();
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
  class Fp extends yl {
    constructor() {
      super(...arguments);
      __publicField(this, "atlases", []);
    }
    async initialize(e, t, r, i, o, c, d, h, f) {
      await super.initialize(e, t, r, i, o, c, d, h, f), this.context = t, this.zoom = 1, this.atlases = await Promise.all(this.tileLayers.map((b) => b.url ? Np(b) : null));
    }
    render() {
      var _a2;
      if (!this.canvas || !this.context) throw new Error("CanvasTileRenderer requires an initialized canvas and 2D context.");
      const e = this.atlases[this.tileLayer] ?? this.atlases.find((o) => o !== null);
      if (!e) return;
      this.syncViewportScreenScale(false);
      const t = np({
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
      const r = rp(t, this.mapData, e, this.mopData), i = new Uint8ClampedArray(r.data);
      this.context.putImageData(new ImageData(i, r.width, r.height), 0, 0);
    }
  }
  async function Np(n) {
    const e = await Dp(n.url), t = document.createElement("canvas");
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
  function Dp(n) {
    return new Promise((e, t) => {
      const r = new Image();
      r.onload = () => e(r), r.onerror = () => t(new Error(`Failed to load tile atlas: ${n}`)), r.src = n;
    });
  }
  function Up(n, e, t) {
    const r = (n == null ? void 0 : n.strideX) ?? (n == null ? void 0 : n.tileWidth) ?? 16, i = (n == null ? void 0 : n.strideY) ?? (n == null ? void 0 : n.tileHeight) ?? 16, o = (n == null ? void 0 : n.atlasWidth) ?? e - ((n == null ? void 0 : n.atlasX) ?? 0), c = (n == null ? void 0 : n.atlasHeight) ?? t - ((n == null ? void 0 : n.atlasY) ?? 0), d = Math.max(1, Math.floor(o / r)), h = Math.max(1, Math.floor(c / i)), f = d * h, b = (n == null ? void 0 : n.tileCount) ?? f, v = (n == null ? void 0 : n.tilesPerSet) ?? b, g = Math.max(1, Math.ceil(v / d)), S = Math.max(1, Math.floor(c / (g * i)));
    return {
      tilesPerRow: d,
      tilesPerSet: v,
      rowsPerSet: g,
      setsPerTexture: S,
      tileCount: b
    };
  }
  function Bp(n) {
    return n.sampling === "pixel" || n.sampling === "nearest" ? 0 : 1;
  }
  class $p extends yl {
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
              this.tilesWidth = f.width, this.tilesHeight = f.height, this.tileSetInfos[r] = Up(this.tileLayers[r], f.width, f.height), this.context.bindTexture(this.context.TEXTURE_2D, i), this.context.texImage2D(this.context.TEXTURE_2D, 0, this.context.RGBA, this.context.RGBA, this.context.UNSIGNED_BYTE, f), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_WRAP_S, this.context.CLAMP_TO_EDGE), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_WRAP_T, this.context.CLAMP_TO_EDGE), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_MIN_FILTER, this.textureMinFilter(this.tileLayers[r])), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_MAG_FILTER, this.textureMagFilter(this.tileLayers[r])), ((_a3 = this.tileLayers[r]) == null ? void 0 : _a3.mipmaps) === "gpu" && this.context.generateMipmap(this.context.TEXTURE_2D), d();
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
      this.context.uniform4f(this.tileProgramInfo.uniformLocations.tileSourceStride, e.tileWidth, e.tileHeight, e.strideX, e.strideY), this.context.uniform4f(this.tileProgramInfo.uniformLocations.tileSetInfo, t.tilesPerRow, t.tilesPerSet, t.rowsPerSet, t.setsPerTexture), this.context.uniform4f(this.tileProgramInfo.uniformLocations.tileAtlasRect, e.atlasX, e.atlasY, e.atlasWidth ?? this.tilesWidth - e.atlasX, e.atlasHeight ?? this.tilesHeight - e.atlasY), this.context.uniform4f(this.tileProgramInfo.uniformLocations.tilePolicy, t.tileCount, e.wrap === "repeat" ? 1 : 0, Bp(e), 0), this.context.uniform2f(this.tileProgramInfo.uniformLocations.tileRotateLayer, this.tileRotate, this.tileLayer), this.context.activeTexture(this.context.TEXTURE0), this.context.bindTexture(this.context.TEXTURE_2D, this.mapTexture), this.context.texSubImage2D(this.context.TEXTURE_2D, 0, 0, 0, this.mapHeight, this.mapWidth, this.context.RED_INTEGER, this.context.UNSIGNED_SHORT, this.mapData), this.context.uniform1i(this.tileProgramInfo.uniformLocations.map, 0), this.context.activeTexture(this.context.TEXTURE1), this.context.bindTexture(this.context.TEXTURE_2D, this.mopTexture), this.context.texSubImage2D(this.context.TEXTURE_2D, 0, 0, 0, this.mapHeight, this.mapWidth, this.context.RED_INTEGER, this.context.UNSIGNED_SHORT, this.mopData), this.context.uniform1i(this.tileProgramInfo.uniformLocations.mop, 1);
      for (let r = 0; r < this.tileLayerCount; r++) {
        const i = this.tilesTextures[r], o = this.tileProgramInfo.uniformLocations.tiles[r], c = this.context.TEXTURE2 + r;
        this.context.activeTexture(c), this.context.bindTexture(this.context.TEXTURE_2D, i), this.context.uniform1i(o, 2 + r);
      }
      this.context.uniform2f(this.tileProgramInfo.uniformLocations.mapSize, this.mapHeight, this.mapWidth), this.context.bindBuffer(this.context.ARRAY_BUFFER, this.tileBufferInfo.position), this.context.vertexAttribPointer(this.tileProgramInfo.attributeLocations.position, 3, this.context.FLOAT, false, 0, 0), this.context.enableVertexAttribArray(this.tileProgramInfo.attributeLocations.position), this.updateScreenTileArray(), this.context.bindBuffer(this.context.ARRAY_BUFFER, this.tileBufferInfo.screenTile), this.context.vertexAttribPointer(this.tileProgramInfo.attributeLocations.screenTile, 2, this.context.FLOAT, false, 0, 0), this.context.enableVertexAttribArray(this.tileProgramInfo.attributeLocations.screenTile), this.context.bindBuffer(this.context.ELEMENT_ARRAY_BUFFER, this.tileBufferInfo.indices), this.context.drawElements(this.context.TRIANGLES, 6, this.context.UNSIGNED_SHORT, 0);
    }
  }
  const Bi = 24, Wp = [
    1,
    1,
    1,
    1
  ], ua = "", zp = `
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
  class Hp {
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
        code: zp
      });
      this.pipeline = e.createRenderPipeline({
        layout: "auto",
        vertex: {
          module: r,
          entryPoint: "vs",
          buffers: [
            {
              arrayStride: Bi * 4,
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
      }), this.upload(ua, 1, 1, new Uint8Array([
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
      const d = new Float32Array(c.length * Bi), h = [];
      let f = 0;
      for (const g of c) {
        const S = g.sheetUrl ?? ua, k = this.sheet(S);
        if (typeof k == "string") continue;
        const w = S !== ua;
        let T = w ? g.srcX ?? 0 : 0, L = w ? g.srcY ?? 0 : 0, A = w ? g.srcW ?? k.width : 1, B = w ? g.srcH ?? k.height : 1;
        g.flipX && ([T, A] = [
          T + A,
          -A
        ]), g.flipY && ([L, B] = [
          L + B,
          -B
        ]);
        const x = g.color ?? Wp, R = f * Bi;
        d.set([
          g.x,
          g.y,
          g.w,
          g.h,
          T,
          L,
          A,
          B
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
      const b = f * Bi * 4;
      let v = this.buffers[o] ?? null;
      (!v || v.size < b) && (v == null ? void 0 : v.destroy(), v = this.buffers[o] = this.device.createBuffer({
        size: Math.max(1024, 2 ** Math.ceil(Math.log2(b))),
        usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
      })), this.device.queue.writeBuffer(v, 0, d, 0, f * Bi), e.setPipeline(this.pipeline), e.setVertexBuffer(0, v);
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
      return t || (this.sheets.set(e, "loading"), Vp(e).then(({ width: r, height: i, data: o }) => {
        var _a2;
        this.upload(e, r, i, o), (_a2 = this.onSheetLoaded) == null ? void 0 : _a2.call(this);
      }).catch(() => this.sheets.set(e, "failed")), "loading");
    }
  }
  async function Vp(n) {
    const e = await fetch(n);
    if (!e.ok) throw new Error(`sprite sheet ${n}: ${e.status}`);
    const t = await createImageBitmap(await e.blob(), {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none"
    }), i = new OffscreenCanvas(t.width, t.height).getContext("2d");
    i.drawImage(t, 0, 0);
    const o = i.getImageData(0, 0, t.width, t.height);
    return Yp(o.data), {
      width: o.width,
      height: o.height,
      data: o.data
    };
  }
  function Yp(n) {
    for (let i = 3; i < n.length; i += 4) if (n[i] < 255) return;
    const [e, t, r] = [
      n[0],
      n[1],
      n[2]
    ];
    for (let i = 0; i < n.length; i += 4) n[i] === e && n[i + 1] === t && n[i + 2] === r && (n[i + 3] = 0);
  }
  const Ru = 9, da = Ru * 4, jp = `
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
  class qp {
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
        code: jp
      });
      this.pipeline = e.createRenderPipeline({
        layout: "auto",
        vertex: {
          module: r,
          entryPoint: "vs",
          buffers: [
            {
              arrayStride: da * 4,
              stepMode: "instance",
              attributes: Array.from({
                length: Ru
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
      const c = new Float32Array(o.length * da);
      o.forEach((h, f) => {
        const b = f * da;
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
  function Xp() {
    return {
      sprites: [],
      extra: [],
      tileCursors: [],
      pointers: [],
      cursorScale: "auto",
      cursorSteps: ap,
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
  function Gp(n, e, t) {
    const r = n.atlasWidth ?? e - n.atlasX, i = n.atlasHeight ?? t - n.atlasY, o = Math.max(1, Math.floor(r / n.strideX)), c = Math.max(1, Math.floor(i / n.strideY)), d = o * c, h = n.tileCount ?? d, f = n.tilesPerSet ?? h, b = Math.max(1, Math.ceil(f / o)), v = Math.max(1, Math.floor(i / (b * n.strideY)));
    return {
      tilesPerRow: o,
      tilesPerSet: f,
      rowsPerSet: b,
      setsPerTexture: v,
      tileCount: h
    };
  }
  class kr extends yl {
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
      __publicField(this, "overlays", Xp());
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
      }), this.mapTexture = this.createUint16Texture(this.mapHeight, this.mapWidth), this.mopTexture = this.createUint16Texture(this.mapHeight, this.mapWidth), this.pipeline = this.createPipeline(), this.overlayGpu = new Hp(this.device, this.presentationFormat), this.frameGpu = new qp(this.device, this.presentationFormat), this.overlayGpu.onSheetLoaded = () => {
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
      return e.cursorScale !== "auto" ? Math.max(1, Math.round(e.cursorScale)) : ip(this.devicePixelsPerTile(), e.cursorSteps);
    }
    animating() {
      return this.overlays.show.tileCursors && this.overlays.tileCursors.some((e) => !!e.march || !!e.throb);
    }
    tileCursorLayer(e) {
      const t = this.overlays, r = hc[t.palette] ?? hc.x11, i = this.cursorUnit(), o = t.cursorStyle, c = 0.5 - 0.5 * Math.cos(2 * Math.PI * e / this.throbPeriod);
      return t.tileCursors.map((d) => {
        const [h, f] = this.worldTileToDevice(d.tileX, d.tileY), [b, v] = this.worldTileToDevice(d.tileX + d.tilesW, d.tileY + d.tilesH), g = i + Math.round((d.throb ?? 0) * i * c), S = sp(d, r, o.look ?? "bevel");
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
      return e.pointers.flatMap((r) => op(r, t));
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
      const o = Kp(r * 2, 256), c = new Uint8Array(o * i), d = new Uint8Array(t.buffer, t.byteOffset, t.byteLength);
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
      const t = await Jp(e.url), r = this.device.createTexture({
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
        info: Gp(e, t.width, t.height)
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
  function Kp(n, e) {
    return Math.ceil(n / e) * e;
  }
  async function Jp(n) {
    const e = await new Promise((t, r) => {
      const i = new Image();
      i.onload = () => t(i), i.onerror = () => r(new Error(`Failed to load tile texture: ${n}`)), i.src = n;
    });
    return createImageBitmap(e);
  }
  const Zp = [
    "webgpu",
    "canvas"
  ];
  function Lu(n, e = {}) {
    const t = e.prefer ?? Zp;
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
          renderer: new $p(),
          context: i,
          webglContext: i
        };
      }
      if (r === "canvas") {
        const i = n.getContext("2d");
        if (i) return {
          backend: "canvas",
          renderer: new Fp(),
          context: i,
          webglContext: null
        };
      }
    }
    return null;
  }
  let Ou = q(Ct([])), Fu = q(Ct([]));
  function Qp(n) {
    M(Fu, n, true);
  }
  function em(n) {
    M(Ou, n, true);
  }
  function ss() {
    return [
      ...a(Fu),
      ...a(Ou)
    ].sort((n, e) => (n.zIndex ?? 0) - (e.zIndex ?? 0));
  }
  const tm = [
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
  function nm(n, e) {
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
  const Ao = {
    fullSpeedScreenPxPerSec: 2400,
    rampMs: 2e3,
    minFactor: 0.15,
    curve: "smoothstep"
  };
  function rm(n, e) {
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
  function im(n, e = Ao) {
    if (e.rampMs <= 0) return 1;
    const t = rm(n / e.rampMs, e.curve);
    return e.minFactor + (1 - e.minFactor) * t;
  }
  const sm = {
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
  function om(n, e, t, r = Ao) {
    const i = im(e, r), o = r.fullSpeedScreenPxPerSec * i, [c, d] = sm[n];
    return {
      screenDx: c * o * t,
      screenDy: d * o * t
    };
  }
  function am(n, e, t = Ao) {
    let r = 0, i = 0;
    for (const o of Object.keys(n)) {
      const c = n[o];
      if (c == null) continue;
      const d = om(o, c, e, t);
      r += d.screenDx, i += d.screenDy;
    }
    return {
      screenDx: r,
      screenDy: i
    };
  }
  function lm(n, e, t, r = 1, i = 1) {
    const o = n.worldTileToScreenRect(e, t, r, i);
    return {
      x: o.x,
      y: o.y,
      w: o.w,
      h: o.h
    };
  }
  const cm = {
    edgePx: 64,
    maxVelocityPxPerSec: 1200,
    ramp: (n) => n * n
  };
  function Ls(n, e) {
    return n >= e.edgePx ? 0 : e.ramp(Math.min(1, Math.max(0, (e.edgePx - n) / e.edgePx)));
  }
  function um(n, e, t, r, i = cm) {
    const o = (Ls(t - n, i) - Ls(n, i)) * i.maxVelocityPxPerSec, c = (Ls(r - e, i) - Ls(e, i)) * i.maxVelocityPxPerSec;
    return {
      vx: o,
      vy: c
    };
  }
  class Nu {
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
  const Ya = "cabinet-voice", yc = [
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
  ], dm = /^(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Deranged|Good News|Hysterical|Jester|Junior|Organ|Pipe Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Ralph|Fred|Grandma|Grandpa|Eddy|Flo|Reed|Rocko|Sandy|Shelley)\b/, bc = (n) => {
    const e = wc.findIndex((r) => r.test(n.name)), t = e < 0 ? wc.length + (dm.test(n.name) ? 1 : 0) : e;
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
  ], ja = "cabinet-voice-you", Gr = {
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
      Sc = true, Tt.name = localStorage.getItem(Ya) ?? "", Tt.you = localStorage.getItem(ja) ?? "";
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
  function fm() {
    return Nr(), {
      volume: Tt.volume,
      rate: Tt.rate,
      pitch: Tt.pitch
    };
  }
  function hm(n) {
    Tt.name = n, n ? localStorage.setItem(Ya, n) : localStorage.removeItem(Ya);
  }
  function qa() {
    return Nr(), Tt.voices.find((n) => n.name === Tt.name) ?? Tt.voices[0] ?? null;
  }
  function Tc() {
    return Nr(), Tt.voices.find((n) => n.localService !== false) ?? null;
  }
  const pm = () => {
    var _a2;
    return ((_a2 = Tt.voices[0]) == null ? void 0 : _a2.name) ?? "";
  }, mm = () => {
    var _a2;
    return ((_a2 = Du()) == null ? void 0 : _a2.name) ?? "";
  };
  function gm(n) {
    Tt.you = n, n ? localStorage.setItem(ja, n) : localStorage.removeItem(ja);
  }
  function Du() {
    var _a2;
    Nr();
    const n = (_a2 = qa()) == null ? void 0 : _a2.name, e = Tt.voices.filter((r) => r.name !== n), t = (r) => {
      const i = _c.findIndex((o) => o.test(r.name));
      return i < 0 ? _c.length : i;
    };
    return [
      ...e
    ].sort((r, i) => t(r) - t(i))[0] ?? qa();
  }
  function vm() {
    return Nr(), Tt.voices.find((n) => n.name === Tt.you) ?? Du();
  }
  function os(n, e = qa()) {
    const t = new SpeechSynthesisUtterance(n);
    return e && (t.voice = e, t.lang = e.lang), Object.assign(t, fm()), t;
  }
  const ym = (n) => os(n, vm()), wl = [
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
  ], bl = wl.flatMap((n) => n.tools), fs = Object.fromEntries(bl.map((n) => [
    n.id,
    n
  ])), wm = Object.fromEntries(bl.filter((n) => n.shortcut && !n.disabled).map((n) => [
    n.shortcut.toLowerCase(),
    n.id
  ]));
  function _l(n) {
    return "$" + n.cost.toLocaleString("en-US");
  }
  function Uu(n) {
    return `${n.label} ${_l(n)}`;
  }
  function bm(n, e) {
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
  const Bu = {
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
  }, _m = {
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
  function Sm(n, e, t, r) {
    const i = _m[n];
    if (!i) return false;
    const o = uo(e, t, n);
    for (let c = o.y; c < o.y + o.h; c++) for (let d = o.x; d < o.x + o.w; d++) {
      const h = r(d, c);
      if (h !== null && h >= i[0] && h <= i[1]) return true;
    }
    return false;
  }
  const km = (n) => Bu[n] ?? 1;
  function uo(n, e, t) {
    const r = Bu[t];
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
  function xm(n, e, t = false) {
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
  function Tm(n, e, t, r, i = false) {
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
  const $u = "micropolis-sound";
  function Em() {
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
      const e = JSON.parse(((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem($u)) ?? "{}");
      return typeof e.speakPies == "boolean" && e.speech === void 0 && (e.speech = e.speakPies), delete e.speakPies, {
        ...n,
        ...e
      };
    } catch {
      return n;
    }
  }
  const Ft = Ct(Em()), Qn = new Nu((n) => `/sounds/${n}.mp3`), xi = new Nu((n) => `/sounds/${n}.mp3`), Am = {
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
  }, Pm = {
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
  function Mm(n) {
    return Pm[n] ?? null;
  }
  const Sl = (n) => `tools.${n}.label`;
  function Cm(n) {
    return typeof n.action == "string" && n.action in fs ? Sl(n.action) : n.submenu && n.label ? `pies.${n.label.toLowerCase()}.label` : null;
  }
  const ir = Ct({
    last: ""
  });
  function Im() {
    if (!Ft.speech) {
      ir.last = "Speech is off";
      return;
    }
    if (Ft.speechSource === "synth" && !globalThis.speechSynthesis) {
      ir.last = "This browser has no speech synthesizer";
      return;
    }
    ir.last = "Trying\u2026", mr = {
      token: "",
      at: 0,
      heard: false
    }, kl(Sl("road"), "Road"), setTimeout(() => {
      ir.last === "Trying\u2026" && (ir.last = "Nothing started in two seconds: the synthesizer may be stuck. Reloading the page usually frees it.");
    }, 2e3);
  }
  let mr = {
    token: "",
    at: 0,
    heard: false
  };
  const Rm = 2e3;
  function kl(n, e, t = 1) {
    if (!Ft.speech || !e) return;
    xi.stopCut();
    const r = {
      token: n ?? e,
      at: performance.now(),
      heard: false
    };
    mr = r;
    const i = Ft.speechSource === "custom" && n ? Mm(n) : null;
    if (!i) return Xa(e, t, r);
    Wu(), xi.play(i, {
      cut: true,
      volume: Tt.volume * t
    }).then((o) => {
      mr === r && (o ? (r.heard = true, ir.last = `Recording said "${e}"`) : Xa(e, t, r));
    });
  }
  function Wu() {
    const n = globalThis.speechSynthesis;
    return !n || !(n.speaking || n.pending) ? false : (n.cancel(), true);
  }
  function Xa(n, e, t) {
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
    Wu() ? setTimeout(() => i(), 30) : i();
  }
  function zu() {
    var _a2;
    Qn.enabled = Ft.effects, Qn.volume = Ft.volume, xi.enabled = Ft.speech;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem($u, JSON.stringify(Ft));
    } catch {
    }
  }
  function Wr(n) {
    var _a2;
    Object.assign(Ft, n), zu(), (n.speech === false || n.speechSource) && ((_a2 = globalThis.speechSynthesis) == null ? void 0 : _a2.cancel(), xi.stopCut());
  }
  function Lm() {
    zu(), Nr();
    const n = () => {
      Qn.unlock(), xi.unlock();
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
  function Om(n) {
    const e = Am[n];
    e && Qn.play(e[0], {
      speed: e[1] / 100
    });
  }
  function Fm(n) {
    var _a2;
    const e = Sl(n);
    mr.token === e && mr.heard && performance.now() - mr.at < Rm || kl(e, ((_a2 = fs[n]) == null ? void 0 : _a2.label) ?? n);
  }
  const Ec = 0.6, Nm = 1.8;
  function Hu() {
    if (!Ft.sorry) {
      Qn.play("bop", {
        volume: 0.5,
        speed: 0.6
      });
      return;
    }
    const n = Ec * (Nm / Ec) ** Math.random();
    Qn.play("Sorry", {
      speed: n
    });
  }
  function fo(n) {
    if (!n) return;
    if (!Ft.speech) {
      Qn.play("woosh", {
        volume: 0.4
      });
      return;
    }
    const e = n.label ?? "";
    kl(Cm(n), n.submenu && e ? `${e}?` : e, n.disabled ? Ft.disabledVolume : 1);
  }
  function Dm() {
    const n = {
      token: "thanks",
      at: performance.now(),
      heard: false
    };
    mr = n, xi.stopCut(), Xa("Thank you!", 1, n);
  }
  function Um() {
    Qn.play("bop", {
      volume: 0.8,
      speed: 0.7
    });
  }
  function ho() {
    Qn.play("bop", {
      volume: 0.6
    });
  }
  function po() {
    Qn.play("oop", {
      volume: 0.8
    });
  }
  function Bm(n, e, t = 1) {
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
  const xl = "smoke-puff", $m = 1, Wm = "airplane", zm = 3, Hm = "x11-sprite-plane.png", Vm = 48, Ym = 48, jm = {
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
  }, qm = [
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
  ], Xm = {
    schema_version: $m,
    id: Wm,
    engineType: zm,
    sheet: Hm,
    frameWidth: Vm,
    frameHeight: Ym,
    defaultMeasurements: jm,
    frames: qm
  }, Gm = 1, Km = "helicopter", Jm = 2, Zm = "x11-sprite-chopper.png", Qm = 32, eg = 32, tg = {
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
  ], rg = {
    schema_version: Gm,
    id: Km,
    engineType: Jm,
    sheet: Zm,
    frameWidth: Qm,
    frameHeight: eg,
    defaultMeasurements: tg,
    frames: ng
  }, ig = 1, sg = "train", og = 1, ag = "x11-sprite-train.png", lg = 32, cg = 32, ug = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: -8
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
  ], fg = {
    schema_version: ig,
    id: sg,
    engineType: og,
    sheet: ag,
    frameWidth: lg,
    frameHeight: cg,
    defaultMeasurements: ug,
    frames: dg
  }, hg = 1, pg = "ship", mg = 4, gg = "x11-sprite-ship.png", vg = 48, yg = 48, wg = {
    hotspot: {
      kind: "attachment",
      x: 48,
      y: 0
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
  }, Sg = 1, kg = "monster", xg = 5, Tg = "x11-sprite-monster.png", Eg = 48, Ag = 48, Pg = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 16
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
  ], Cg = {
    schema_version: Sg,
    id: kg,
    engineType: xg,
    sheet: Tg,
    frameWidth: Eg,
    frameHeight: Ag,
    defaultMeasurements: Pg,
    frames: Mg
  }, Ig = 1, Rg = "tornado", Lg = 6, Og = "x11-sprite-tornado.png", Fg = 48, Ng = 48, Dg = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 36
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
    }
  ], Bg = {
    schema_version: Ig,
    id: Rg,
    engineType: Lg,
    sheet: Og,
    frameWidth: Fg,
    frameHeight: Ng,
    defaultMeasurements: Dg,
    frames: Ug
  }, $g = 1, Wg = "explosion", zg = 7, Hg = "x11-sprite-explode.png", Vg = 48, Yg = 48, jg = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 16
    }
  }, qg = [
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
  ], Xg = {
    schema_version: $g,
    id: Wg,
    engineType: zg,
    sheet: Hg,
    frameWidth: Vg,
    frameHeight: Yg,
    defaultMeasurements: jg,
    frames: qg
  }, Gg = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAhAAAAAwCAYAAABAM0OWAAAOXElEQVR42u1d7XXjKhAd3tkmsg2kDEtlpAGnDKQynAZchlAZbiApg/cjHi3GfAgJoUGee05Odp3EBsTM3LnAAMBgMBgMBoORCMFDwGDkwzAMuus6aJpmek0pBUqN0DSnp9e7roO2bdkOGQwGw8TpdNI8CoxXgvZASqmHYXh6fRgGthEGg1El/tuaPDCJYLwSlFLO103lgXH8xAm/eDQYjBWZGGdY7FBiONoccSkNtgIxDEPVtsF2Hbd3rbU+nU5aSsljxWCkOtBXD5xSygdHwgTCP1eOGJBchKF24nD0Z5aLQGittZFHMYlgMFIczD1Y6mEYXtJ4pJST80BHwgTC7WiPHIyQMKACcTRixHM6njwwiWAwFmYor0ggTPKAZIqdh588HJlAYD+P1D97iYZJhNsHoO0ziWAwEh3M+fz9kgTCRR5eVYV5dfIAAHA+fx+yj0wi5pMIe6yO6gseOgmgD9OfA/RlK2x2CuPr6+9LOoyu6wDg3278rutAKQV93/NZfwDQGrTvpMKRHKmLNB5pGcOGUgq0pulo9VNsK4O+74VSCq7X94fTOV3XQS4SQSnAoe9DQ68dU38084fiBOJ8/qbv6Cf724Y8oOMoSR4oZwG/Wap+cDRKqUMXUjoqkW7bVthBEUDTPLZtmPhDkCtEIt7eLtC2bTYSYSoaEyvX+0c5+6gyhTbl7A+rJqxAPE7uyf7WSeku8tC2Lby9XYorD1SzgNPppE1VprQj3ws1EOkcc86c/5RIhB3E9ggKfd8LKeUqJQL3UQ3DoH19qD1gk48XrJqUAfU9EDoAbO9cJ2jvecC+79VnVw0CCuTBN9ZHlPT1r/lqKaU290BIKQ+1nupa36e2J4JS5c+7T5i9JwKPfvuqmFLbV+Fr41Hmdy1trn3cscgM6U2UZuCPEQmfM3SRB7gHDkpGTM2p2DURco4XBcOx9kA8zKc9A1jOsTE3CPqIxN7kkGKbkFT6SEQKaaC2Cdk8fXcEAmHHiBo2Ch9i7Gs5hZFioDaZoKY8UMwC7LaYioNZrU9Kqa26GasNnooDshWIvTPxNW0w3wPH2rQJF5HYmzCZ7aASbENKRCyxoXyXiq/ttZ7QoajyzCX2VY99DQpEKonwGTkV5YFqFhCqvmiSCBzbpe19eo4ElgpcCsQujtDyhUuCjusZ+dQ5ChU3fctmVHxRSIlI8UUl7HQtgdhzOXdNn+z+GAUSmfSwAhGf+D5joKg81JoFuArtpBIAqmuvVBSItZkrEpCaJN2QTVNqo0+JmIOt7HBpwA0lY3vM/bVF3Hx32uzRj7lEqMZll+oJhM/JziEPVJSHWD9qUoFSlAifs6UUICgtYaTOCV9Qo7z5FR3uVnaQU2FZokRsMY9s37bGjqnsPcE+remPa0mudFBO6Yfd5hpUkyfjNe/BSD3VQDVr2VJ5yO2QfBknxWdgr1GnOMlQxkNlPlHbA7FkrFzkgfImrZAdr7WxnOvLVpXaWSRiq0CcgyBSOykSIEX/Nv7e/50yj0rHs1QCUXLc/+QkDk3TAH59fv4AwG36+b0io1ZKwTiOJAsH9X0vmqZ5Omdtn3MH+K3zIKWEpmlAKaXX9AmrVeIEWFNYyXdGHJ/LOI6kxhzH9j6OU/vv4619dTSklN7z8JQqXX59/YXLZf84a46tayxD42wX/rKeEbkExtXPUP/X2NpaezLbdL2+A8Dj+Nq+Z4eia3oYhn/tbVtQw+BsR2yMS9ul+XlN0zh9q7r3zRecXW1GXwozl1m7rlsV88w23PsA5jOZ016llPbZ65r2/cllsMagTo7z42NwDjxlItG2rTCLtbjIw/X6PpGHXI6oRMDIQXa2IG0AoLu+h0brWSQiVExnKyertdZIdOzPM0mQ/frPz2eQ+Pj+3vyZEELknte2A2ma5sm5esmDENBJSbI8u+2HctpYaN6tsXv8rtQF2raHYRjA5X+2HG878BgBF9YGXHOeQcLepvWBd5zGDhOU3M8wJU4u7Qu2Hcc2JPwtTaqGYdBLxvvPmgFxEQfEbwW+W9DIqRKJtm0Fyj4h5WGLzN7HlHOQEqoqRN/3AqTUnScLM0lEzAFsmeW4GLwvG8fXbQXCtpdQNp/b0YUyRHveucjD9foOTQNkyYNPfZg7P4Zh0Jhhm76gRFvnKBHbZuvjkxL4e7/JvurZ0sD2O6Yn6LrnMS6phLRtC6fTaRWJwOfRNM2kVqMKYRI8+/+u111/syYeJBOIueuePgXC838NAFkyrS0Chk95ML9vmdmbbD8kIc6RESmqEEgi+r4HKaW+Xj+dJCIWVE2WvjV842y/7itl7fr7LWR21/iESIRNnE3y8PZ2ASHKEIfT6aSXBs3QHLg7Yq8PUx5p2EVc1841nz/0KREQWNJbn7j8C7aWX9sriZsC79Lga5J1s4z++/sVvr7+TraJ1y6cz9/T6ymv+X7ncnmD0+k0EcA1CgQ+i3EcRdM0WkoJSimQUj7MR58yju1A0uAgGNsuYaRumAopELHP2JtI+O62cJGHHJliQD4UPgcX2lATM/pUKTGHnJhCJKQEJ4mIBZRN1SwhHurLh4KwTaRdeyBmy+wZTWEcR6GUimbpPvJQQnVA4uBa0tkDWmttElMzO1dqXPx45syfmBqXl0A0ziW49/frNI/NgLsmsPrew/xuBjycuxlIifjt60X/Bt4L+vv7b1wAX//n62/3RPhmJMQ3uN1O8PFh/+zxd5S6TX3ItQfiHh8fSIAZJ1wbJo0Yln3eRN9QA+glF3OYnTQlmBSHLWa0rwR5QAfqIg+m011q2FqD7jr5JB8mj9mGQPmsFJG4b+x7yMJiROK+PLNp21KJ9OfnD1wubw/Z/9xnugWRNi81c81hx02pIAstWeDOdhyncRyBwkGP0HgtmW9IkkLzwNj34LSBvu+F1lrnmiOuJau2bQXu/VlDiubYbizor+mTY1/UtDE0pOiGNmqX8oNmsjhnLPB3TeVly7bGFQjLgNOk21v097zvqXXW7CsWFIQQIqQ8zMkcli4N+OTDHDIpFTlxmRIhdWxn+lzVJZ8Q8TspU5byUk9hbK3AuezNRR5wya7UfodxHIVNIpCExTLWOVnt3O92xn27dQ+b8SzCujrbdz0fHHOfDaCCqAF07kTLDLh2thtZQo2qWyVPkYSWNM12+trkShi3Dsg5xsxu767L1XohwKoDkVoyutQZc1eVPV+dh63OObvOYGPdhvP5W5/P3xoAnv699vuc38Hz7mabSqpBc8/I71VjIXbxkV0HwlWYZq9z5ZEiUdoY/+KwL+qa82XO09AX9mvOl92mHHMu5EdcS5Nzik3lmMe+mglzS8TXcGPo2udUW1Xlrf1KfAlj4fG1z88f+Pi4PWSHexxfmyNH+45qutZ9tzhC6JMPzZ8vYZ85pcTS2QOOM2YRPz+f8PFx8y5nlFi+iDlg16kkIQTo+/FUcwkD/79HhmAuY/iUB3PJrvSzX9OvOftkfIrKnFMYZrBesmwZ8h+h95NS6pgNrPGXJmlY+qxNm3X59BrmUMwvl1Yf1rZ5b7+4uBNA/DKtNRUmc1e6i5WRfbgyOVA5Dd9rTqZWE/OPVeujVOnUViRcCsTe7cU2hpQH+5puyqWr59pmrB+YYYdU0LWVKNcorqGqrRSqglK7CyNXjKipD3Ypa6gRpuRGmUC4yEOqMedYeoldZGNLiKHPqF1GDJXiDkm5FLNhLOm+11JFyjibxNkmDzU5UN89GDmJ0Jr3WmOTUsrJ/lOeTanbUUO2W2scq+1iqurJAwUFYo7BeMlDwuVYuS5yymngsQttKBtBjPzElAiK/aFyF0aMPPiUB8q3WZZSCLfKaJe0x/ZbthIXyka37n9tNwGn+qPa2lw1gdhLgXAZjG00pnxrG1lqW6ldJV2rjJh6pXoNSgRFArFEeahNxdr6Ns7FBMLiEEuDublkYauXoWe4NXmi5gtzJaI19WOy78Q6P6xARCayy7gMmRmy7qre8eHVdhvnHOWhViUCM3sqBGKt8lCTLB0ipHu2a4t5in4s9PxK2L5P/ayZQFSfzbMCsdyofI4Pg2lOo8p5pCqHg6ola0wJWLiHAJ8bdSWCkgIRUh7MIJRy5JoyifDZP4W5sYWPMFWXvdbuXfOm9jjGBKKwYdjZobn7fG8nYi5bbGFUFCZaTeuQc3bM26QhpHZRCxRUFIiQ8hDKaOeQCcrLGUfa0JcawPGZl7T7oxEICoryaxGI3/qR2qVA7PUQkETEjkoe0YlQNuS5xCFV8aIU3CgoEDHlYY79zCES1G2htuOoeey+rM+15xpHRMZiBcImEPvufoaXyURqWofMmSFSVCL2ViBSlYejkNPQHHsVArGH4khlHxijHP7b6o3x9jUKEAIElUupSsGqhkiyEpkQQuB9J+KOpdXq7ndnwPX6/lD/vus62JNE+K7zLkEect9t0bYtPiYxGRbRufVKsKtb7lV9UJjY4SJExoEIxF6O04f7PeoPRnbkpYxaIO5+J8d79X0v3t4u0LYtGRKxB5H2lEbPeiV3LUHCnlsULqfbOnGornQxg+EgEEWqn6UiVvWxdvA6JJ09EXvsgVi75+GIiJWnPoICcfS9XYwXUyButw+SHR7HURw5C3m4TOhF1WVUIjAj2zP7vFzein6e2Ufse07loUaIJ3X9WGjbVtR4WRWDEWTFFDZQhtrHT+n4SoRxZLd4MS37s7dWAVBdA4CpsNArKw8MBmNzcr6N48Tsx876mCUzSpMIzMZRnSm1Rox2YKogW342kiO8dhgAXlp5YDAYlakOrkIz9nlszv4ZpYHFkUofbyu532avPjIYDEZ28uC6rOoVijkxGBzUGQzG0ZFtE6WvzsLRj00xGCHgkgUfrWMwGEfDn1xvhOuu9q53pUZoGvX0+sNpAQbjBUgEg8FgMBgMBoPBYLw0/gcTjWyen08+0AAAAABJRU5ErkJggg==", Kg = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAAgCAYAAAD9qabkAAAHjklEQVR42u1d7XXzKgwWPVkiXcb2GO8C6RiYMZIF7hg4y6Rj6P5IlCgEgzBg0zack1O3tUGgr0cSJgoWNARA398VgIJ3+7MNEVCptwz8TuYCIH1y7nm339u01m++/7C2kyq/xLvze6TP5BqlNxJ5t7/ojCU6WH2wms/+dSSC2D7t1lrUWiP9/Ak0/wYUnqsfvH2U8Pwha1RSCYke+oTGpc8aRoAveinjoxSonwSpjTFqHHWzhqo1/ubIfkznUmT/I0f5tdYYE9JSSrjUGNUyAlwQ+KK7DMgRFmOMatmrDsOg+r5vHqVM0/SSn4it6xr8bVb2JQ/drCoCAEo81dahRGkkssYz5LlC6zvnndb0UETnWsYqZb4UnlCoElvPNfnbrOzHHrgtIHZddzcCt+viE9lacbcyZK7QcuWSKvlahiAXYtfM/fA8hdTzt5LzWkP2P1LgBi0iwb7z+T8AuIiEYQkcKV1JyA0H1sqJ8DWcpgmstff6ujQPwuPBmt4JAbAfhqqJ19zcT9/3MAyD0loH9ym0lPNaS/Z3KZ1M0/T0e9f9g/P5HLxnDe8zDIO60vNAIefzWdUQwlKMCPU1DINyDam1FvthgJxYsAT9XIioP86DuXu2in+n23peNykZ1QJ/c5tPzl0eVIEdWmvsug6pWWuRx1hd12EsXi0Jf2gsRHwKR2IhyRIksnVshwBorUVE3AyixuLsliA1yaakjxb4K33elXOeg1uS29ilEnazOAgAMI4jPIcEZ9X3/SqJIK01TtMEpBBXJHIBgM9VEUho0Ql6lkIfFuA+Z6WUcukwxkRDgqXeKfbcOI5gjCk2pvQZ37x5qJrrkamKMNdia14X9TzknfQhJAeitYghAPK45HXJ60usUCkE4NKBiDQ+AlyKIgDJve5YsYRoSt/uPXfPdmuHwwUlxqgmApIgk9Jr7s73cLjck30+emLJw9I8roV8Hgjgcvf+HIVn66BE8a67vp5DAFqQ2gbApcE1RAwaifpGhPviudcSmrkBcg1SbJ/EUnhK684NgWT9ayjj4XC508GNUc64KeEfd0Bzyh/qMybvvo/r9EobgdhzZASIlq7rxHro9p0cAnRdhwT9XbgLlUtOBG84DRye8U0pPjjqhUUKFADd+4BPoccPhwsej/sXCOxAwyR4npqMpbnS9TRNMI4jGmNUqfEkUHS/PwLAdfzjsYfTqX6CjMsBrUPpDUm3MfjvXjkjRfv+/oLT6VPFkBIleXP576OF66FUDlQK46lDsrBECP0MDZrK+ND97vjuwhhjVCgrOte3r4TZDwNM1opoJiMwjiMMw+DGaC/xYmxN5v5/OFxwvz8+Md+97vs+GJ9K+CHdDcqV0M1NpPYZ+z/FuqG5f319e5XR17fvb8/Kf+WhtfaJv6FGcsf75rmEmFLGSvHXqgaizyDExnD7/kixPNSpj8kPz2mqvolHMNOdNDdGWutFJRHezzAMivrg1y00Em4f4+majGDNxKcPZpJg1niPwVqLxhjFDY7PEMQ8ce1GoYh77dK7pNF+hpAB5HoSaztotM3BxeNx7xX8aZrgfD5HYU/IutLizSk7/Z088NzzD/rmvX8u/OXQv+97cEMiX6WgJPwPJcFC/8sJA0j4aa25R3ZDgZwwiCHZOw9preeaD3UgwIsjkhjG2BoRfUoppbVGmj/Rd70+ini6W8qkr69vOB6vg35/f8Ejjl4GJXNiIanySwQsxQNzhrqwlMeMJVGRE2ah61GoHNd1XVUDTeVg3/g1y8G+3A7RQGOXyIHQOs+FemR8JEYWEZDelBxHAwAa6XrpCUpcDqZpQu4QaE2kebDF2UiqBNTIhPqedSsPa5TAErKyIg+YQoe0IsNLQVCoFJoyNmWiqcX4sbQk5yuB8bZkXKk81OJx7rNuKdTdpBfrc5cDRUpkkaXjIyLy+PxmB5PgXg0kwiApOl4JS20ECnkAbvmvFn/9zVDrt08AuIAxn0+b0ZZ4/piM8+Sdj8fSZFupEDiEBE6nT0VVGNKXe9Iwh55QTX4OAZR+k8ln0WpY1NpzSe1T+GYmOHsgggigBPqYq7/TnoS6COAxv5Sk45K9AFvLTJbc3pBAEVrm3vbiSln6jTDajJM7iZ98nkDq24MEx3N3QkpCAM/r4Cg9w2Dp2L75SRxDzphbO4xc2ecbx3Id6Yui13oNlASIE7z1QQ1bGJKtvFPoHuLHc0x+eTIAISFbUxlLzXlLfpWQfb5dmCP3jyXE8PeuJ2tB8m56quenOjYvvUiPYXKPcypF1xbnCdQ6VzFn3Ne8xid03T8AAHjN06SP3+Kc18h5SWhLORSUaEG8liN5xSY7N8XheS3P71qrLZBIDWv8m9AHzz2UgOIteOSWjgRLkXtJ2FZMX30QvVTMz8cIGYAt2xbHk2+RB5EagVrnQm6V+/mNx88XPbPR9dS1lLRF5d8SifwV9NGSR27hWPDSektt8VZgvqOpZmtpD34oPltzLOmRW3RfLn2t7AeJzbnkUWRb8bd2o6Pms7/D8f09cG2jj1Zq27W/k+H9fZR5bfdegp/dWkQftTzxb/TIDcjP8oTC+6ug3+jjraA/u/0P+rggDXgUNLkAAAAASUVORK5CYII=", Jg = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKAAAAAgCAYAAACVf3P1AAACr0lEQVR42u1bUXKEIAxNOnsv4GTRkwEnoz8bG6nbKqgLbN5Mp2tbnUieL3nBAigUCoVCoXgDsOZk732Sx8451CVV3ALvfUopJQBIAJCMMctnXR3FLeRjAubIlVGheIVH6YkhBCajKOgIkNJwD1v+s5ZbDY7XOVfdYjWdFP4yxgyrgHmb0fr9ycok4255jb9q1G+apqHbDGstWGvBGLNSeWsttEZCjhfwt+gRUbMkfNReYGQSokhm4tbi+Z1J2EI5Xsgn4usFX0q+PxP7S/UlWlDCFfk2ckNEY5oQeaNbybnSBJTiiFqFEMBaC0QE1loIIWze6zuVsHfyVZsQY8yVJmRzxFODow25MSZ57xMRLfeaN/rvMiav4uBYiWj5PGwJvqoMczKXJxgrxUWcfyQhMUacpglYZVgBt1TnznL8n/JJFY8x4rAEvJp88zyf01g/z1+52YMkZPJxCX5XT/gX+TgmbhlaJ1+zCggAP+Q7ETHG0vOaUMKRlK8bF4yIi/LwXK7kGCvLeIwRpRG5Wwn3Kh/H2oufaHYO6L0H5xwQ0SrhkmBHjrmfrHHs8zwjAKTcFV/tjvcqn4ixG2DpguSLnZeA0oXna18x2jmrNBFRyokuS/RZa7FH+eTveiNfcQmW5DhbAZ1zKBPGSZbJ/i+2rb8/sy+a5xll8l/2hPXbdpvbayMoX7UC3DAHbB5754RQ9kLA5hy0tzlfty64B+xxx1vlc0/Z5W1Aub49u917XDDix5JQki/GCIhY7bx5Fppfq6c53yUElE/188XHZ9H4zBehpRKGEFYvMcQYiwbg+TrLfd1RyFftglfkg9XuxUf+c5J0x7Vkyftoec2RDEcxAXlBeMditXX2oQRkY5KrY80IRhJwRKeLNU/7qxEFKBR3uWAln0KhUCgUCoVCoTiCb0mdhBMUJkvTAAAAAElFTkSuQmCC", Zg = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAYAAAAAwCAYAAAAYeq1+AAANKElEQVR42u1d25Xbug6FvPKbAq4bSAPzL00Bp4BpYBpIAbIKSAPTQAo4Bcj6nwbSgG8BKQDnw6YMQSBFUnx5TKzlNY7lyHxsABsgSAFUqVKlSpUqVapUqVKlSpUqVapUqVKlyrPKBesY1PGrsl/w9qpSpRo+q++UYjyrEa9jsdP4f/bv+Nm/P6sTcOh3CMNRpUqVSn7t5BC7823bzv+g759h4tu2xc/+HT77d7ADwbHZNvq671T29Tjt3duXlGNRCcdO8kv1v7ixjOYA8NbZX90P+Hn+A+r9E0QBs+G/9TeA8imj/+jKuKf91PGlGIe9vzG3F9evvU48Jgng/fb5rUfFqdTuMH0xO4J84/Ut1o0pavYbwtJBc2xUtEP7+vP8Z2ffufKZlPGC5UcHodqXop+7fwOV4nN5GT6QqcgXm6NHjVKldlPy5d8vZQsUHm4YuJlKft90uhwlAlDsX0r5fI000ColMzN+Fe1Qx0c/i9eWZ00NlRe9mPC/TwdqOibNfErX/PSLZT/mz+TUcHpdjuIAGmIAqfEjjBgfGzCLCULK8iTGP01T4hC9dEMRMgceq6/+qZBmI/K114EQ6ZhUqY+SMedq0MONs6T7FBdLJ6BLc16ipYyCOwBkwKadfexU0BoU4zjiOI5Gzx+e/dsY/EdIBYVaD4jVV7/7YlByk2oeTamPkG3N5SS22ha3XSZb8Ld7g3EcYRxHtMd4ONJ3yGsIHiWkVe28t7fvewQAOJ/P8Ld703p5xQAwGcBTsOPgSskXSquUrY+W81UKMdnSiTjtQhYFcAL8t3uD8/kMyo4om+I3P359+FaQEShEAUxs6PqXGv+u625/3+D7+ffif70MHzQtkIHN6RaXUi0yWf3OIoX28/wHpmlClk3xvXdWkYjBLAQbgcYxuj62bYvTNK0WtvWL2jnmRxqrFBHjWm46j8oW0HFTxl/ZDwCA0+kEAIDDMDR2RI/rsu69sY3hU0DNPUWi/d7r62tTrhLr26WM/+l0UhNGnEA3OwFq/DGpAyjVUIrtQKlKhhrPK05y9tFNqSj+27adMaLXgbLxDnddRgBYkRxGdjLotI7UlIF7igeAa85fMv4rfqB1AsGdVNiJ8FOA4tkcMiew+kLXdaAU5GXN7gqNdNwZQ0BjYzT+VEFSKUNohVfVPgobbkpejk70fY8SydE7gSom+6GIMWX+1E6ez2e+eNw46pb1d6JFAH3fwzAM0LatpwKkZj7awZtL+qZpAuwBmuHuBNTkqcnkq/5u7D+X0mf53dW+CV1oXAZW/BifhP9hGAokBjIGaF56ywmkdQCp05n+7UQ4ioOiw4ayMcrmhMGKPE6HsBMigpzmt1bvpf+bTuxyg2wiFv3jxp9GB1fjf/Fsj9OYbC3KbVyX1griCx9Tg/EHfdsfqzae6QXmNk4G/CNc89ELZqrmhq9vvDitaYRo83JdLqw++Nk8nU43AA0KGYRpmiScL/Qj3J4R2b41YSbkfnMTAxqGYWEg07I673THPJDKM9N+hWH+Vh4bpRBShYsKKOq9GvOt6xkjssVO2Q3jb8mG8q8FbOFfYHclslfkY071lkcCzPg7pLX2zZdUNUPxQvVStd90ves6eH19tbCRLu2+f5djg2OEpn6ordlvq/XtDRABaBdLxYnhXi4dk3OvBOj7fj7Mbsv4r5k/7Dy/536WDD1UjufNFWCmaZrfn7tp5Zh012lEdlvoQ0hYlvkyfMC/8L9FOZwuWthmQzFTAW740eHfnrXljWyo8Ue25KWMP2f+6GwrnEjY/GrbFtWiNM0mKAfL8W57XZErqmtt2xId8Nmpu8i3GyOBrutmjDfDfdz7vrcoEfXLLEStAtKlT1SnZMYZisWFYxfUM9szf5/fX7N+aaFUhd+qDRTYCjy0rVvXKbMDWFd63EozY2AGKU54OwAATjBwJpSZNZtzzxL+KU7CMrtoOrKKeqlDo07ab7HSLQqR1ol4O6iD5VhX65Gm6yb8E0fXhBhn20hAs0YQFC/fchjaK6iGyCzOK9RECigODBr+UuavwLVk/j798KvI6fteHE8a3pqu6xbplfH/1f0AuJ9rhKFSF7R4XAGet0kxIWU0EQBOfY/5KmiOzvNLjSTrT+YFf3nRlxIG7nyFCpXVXO6Fheuhijy6om3mxl+6Hl+W43yLBGYnoNrIsa8pHsCQDjdJCoiyO8aAEoW89safpnwocLquE5m/bPyTtNeYcuAMf+u6TiRFtH++gVl4SEzTVWqc27adjSb2iwF2WNROLybDwhl12nTo5qLp3EYaKVoYf4ecuF4HTYcquo61+nzrehqnq8c+tTM0HaRLXxF7uhsnh9Adk7yyZGTW+dxQSuuvPKZqHxpymnP+sRXYrAht284vPu6666a9GjpnEEps86LUIPGFPMhSTWOeY4obbmhkw5PyoT+Lti+ID2fL0gKlGfthyI0t1hR2OeE0jbl0PU0EsMq/Z6gOgtD5R7cqoO0qiGx1vZmqfcxtslkDCCVSDpSH32Q9IGgljkuFhMZpF4Ejmyq4wvYBIF/wlbDvz/yd52EzBZQS/0pi7nHIVx2UYSOYUA1RQriOapBtqn220z5Bjc9KIf52b1K52m5R5aUbi8COc2Y/FlJeVEpV5V8Y3i4DLRP/8nEcnPjwBV/K/OOkPPVkTLcIfDqdAh+zLuN/m/CE0YMt7EtOgJS25rChcgiMQslW3/d4q6qZ/4LTKYLxZBzHuX2k5Gtud9u2i8/VC9NtSkLTi47nnvcOr6hpONT8LscR9su5kMvk0qfi0LLdy/LCPO2lbaLjKenDNvbD9gMtsJgY+4HmR3+PLezT+VBz1Pc9ro+SzhlPahrPJ86+rjWqUswDSEEvGX/aB0yvuFjAKxrwTRii484VgRouN0zFI0Jb+Dc7gHRtpU7JxtjYG//0jiDmS9/fODpvg31u/Mn3nOWwD0j6QWA7fhfX7DbFKImWx0W1+4+uuvtV+8Ro44WXezWZrH4TJk1hf9yETYUEXxhmrDYhidiugpNy1aHTFy5t1TlKXc7fLuUZR3ebzNjXp7l8+rZtN12qg6jt8q3MO+wDvX4QTEael1jmkn/g//D9/HvlBOyrfWIYGf1uw+YGyJSv1IZTUgRqUKVdk1ROp5Ng4FKdcirjX9oHQBx7Ikd1vTc9znzL+NtjP/743jF5gcfFvt0eEpvqIJvTWS3HNXwIs38nZNwKjlt4u1pYpTtrpRxMk7zSJGUlS6rTFd3uv1UhoZPbuS5NuvOB9Ph32wkfV8ZxRF31jHu1Tyln8Jf/cKAQtpRjnxt/tXdimibrsdiZAtILPzxK6oQdOwzPiqZpWlUWqEhAMxEaBYgNumPg5zWYPjs2JfbJtlaaMtrlPB6zRDEU/9v7AGKvIc33R55GUONmx/y3TphMbYR10XLJj0W9WC8oc+xzgsOZ/6/uh3Nq8RBLiTmL9t94kQ5U38+/V+22r3WOm1LYf49jIY/sc1fUrbwoNWTsNNFEhuCCtviX9SCJ08XP/n2V7lTHmdvl/I/ZNzvajVueR0CGTAOZnMA0TbvSPgEcgJ9cz6SBRUool9Ct5oYQzDLnf2zSgVtSPpdFuJIYkb2i+uRFlwtjx2zrGcrQ0ocIJZ6XeUMhX/Nyz/lfEoxnDOJ08ajcK0NXTJFAZgfgPkCMAWXKF0IzTdPKCdB/bzP/nApgCr23WPUj5EplXJkiAd2iWKhzi1zbzJm++YFIUedltZtcl+5cM/9HxM+x2aczKfrqnqLiTkAisMvdytb3DYy2YM9E5QMWZTLQjfXTtuR6+HUVadekbhezUhaXhbGQ+M/9TOy2bVF3ro7aUauODNfj/ythb6sv5fdVtzgMHgU1wbf0+ylAzInI8eDz6hRi94srwTiOWuP/q/uR7Hm1tF3KKbljPyz7Nx2nTI/5iHy8wxfBYok659+mJqMCZEoBhWLzlZHnBjd3AtLBeXJ4HK+t9AHguvYkfHg6WoyJxvg/C75z9zNlRmH9Gwf3G9jL9/Nv7asM8Sl9zL0I9lgPQQ83R+u+87woNWg8Rxrq+Fz7tuafT95nOibV+LvM2SXi7vJQ5dd2D6jnnxziA/yrGbxctc4556Dcsdc5Ac1xwvgIfQrF/nUPVpGNf8rnEXwFJ1FqeambBC8DDZ9DjMWqSmXS1eDbj9H1r+QEXJ4oFRb/Fy3rtik9Di3cEeqZf8XZM0b0UfYB4Abgb59nrcvWPaUn/2RVRXQPmy9IDw0DuJaGckeQqm24jjxmYxwf+7K+vQwfi8VeuJ2rUzYZerbo4pL01F1LIHovUiCAvBDmtwiWMy9ZF3wfTTSlck3aJqzxn3ABmHIxgfFXqQLwzZ1tuTmXl+EDwVsRqeEN+cxg13tV4/9oktvQIQO5qRQz7jDk8X5VHoNkHuJ1ZoE7/spoeKsxr5LOAakUVK70T5VHkTx26aA34D75KF4ieSniMX0BnVmVKk5+gJ55lfv8qypVCjOe1bhWeQrJ8PjHKlWqVKlSpUoVjfwHayNAk4W2lYEAAAAASUVORK5CYII=", Qg = "" + new URL("../assets/x11-sprite-monster.CQ0rjkuc.png", import.meta.url).href, ev = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJAAAAAwCAYAAAD+WvNWAAAE20lEQVR42u1c7ZKrIAwNTt9LeDL1ydQn4/4xTjY3+NEaSHbLTGcr1e054eQDpAJ827dpt77v8zAMeRiGvHVl7Me/+JKuxfNbtHme7353pnwOOP24RtP273x2di49puN4F9+LGzulFKQTY4wwjiP0fZ9jjBBjzOM47p+v6xo2Q+a+73/0UxHhMen/0bb/81gr8MkAEAjfHTPyQBwoIo4LsW/9QUtA+L3DMORlWbhNRUHEGGGaph/n0GvWdQ10HD6xfSh57bIsME3T/vkwDDnGCMuyQIxxHxwEhX0AAEgUz6ef4/GZwTQi0TiOovE3g8MwDLAsC6zrCn3f/zcQxOgAAHyAdntKgrsbdej19HvGcQR0XG7zcRz3MaHnvSvajwREjylgBIpCQkFQYdGIRY+PxIOD9rSA0JjU+PSYi17iciZ6DSfA6Ij4ERPFjFyobT8UDtyNpl0hvENKKSBwFAASWJZlFxIVCBobX1IaRKCcpIZ45nn+LxJw3Gh0jvmKaDaDn/Z9knolwXDHpoJHQUl25320H3HfrYPCUfri3suB88h0pV2IRI+nMOTEIww1PMd0lHKPvPwp/LQepSkUswOPPKX3d6L/Ozw6SfkkUoQrnlBSOY8667rCNE37e8n478wEztJwSilIKZdHHu69JVFJTvX0jAzTF7UHFQ+3+VHUKYmHjEFAwWCB/VENhJGHe4DkhVIdwQfrJLyrzWBoHUELYCyWpRRAa42zwp/UbaqpuFTPHY3HEX4+DmwG+vksrLSGgCGUguTGx4E5CPEShqwppNIMR5osUFGd1UIFLirrQBQzFQsvpGndWgP72UW5VCfxviOwFyJRFfGU1oKucrHAA/GmlC5j18TdPRGhjmogPiU21MKdVWorPLCsuCMeTdzhU08orZuUZgSGItBtLi1SmHXM4UkiV0KoVHi2FpBXHhYwv7RJ8vUIjEhIZPubLYjoKgeh0MVBMcFDwivYvG0Ke6ewJjcDSySCpShknYMFvF3NAcIIhOsOfPUTGm77uDtZELD/SbyPCSilFPjWCX6/hd+ZtzYQpa0sZ8sUrSKoBbxqWyeuTjFrr07/Nuyt8Xa1PYOT7PvedDqQagqK3VIN1wJv15JsjLF4Y9V6XWEB99WFUE28oSbBs/029O6w1TUhi7hb4u1aejElZEU8vw23Nt5qAiqtT1hv3nDXxqsqIFpMH214slZEe8PdEm+zCFTIyeY92gvukohcFdFSkcc3OwlL7GZqCY+4b2D2UQMhoZIns7BqTjyecEuY6funxVNFQJifjzZ5W0wFXnFTzDXwvloS9DQb84ab71XXSrWvlgStbSr7ALvZwl8bq7qAeF4WPDd4EIx17K3s3Gwl+uli7ou9Ddauhld4bEfYrS18XsCqNg5VaiC6pcCL9/LfXVnG3xJrp+0VdBeip20bnvGznaDZpYCk2YDH2ZYn/C3wdjVIeRSPNDBeNtLXxKsiIJqP6eNdvDXEbp0D2rsF3k7bC7w26RcmViNQ6Rcx2jMwtVlYSimwp4q6TF/eZo8t8KqmMDJzcScebxzmecbHL1d9iohqET1Nk9vCmXFwlXJrYlZdSHzyR/wtBoSuBXngQZ8dtKWzrPW4vSoC+rb24gfy1H13KcxzI14M2l6sVb+5H4Avhy+Hv+0FXx6n7R/TxFVLNfJEQgAAAABJRU5ErkJggg==", tv = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAASAAAAAwCAYAAACxIqevAAAIBklEQVR42u1dWXbsKgzEd33Zx10GyTKyj7c/7kfifhhrBAnobukcn87goexGRUkInFJYWFhYWFhYWFhYWJiJlZRKSanEkwgLexKHFe+bUzm3+vfAPw9//dn+LLUjmn2Ye8NGGubx1df+Sk7lPPY8d/v76DVQx8w/56wxeD43y2uUlMox0ednPKOwlY5dUimlv9ccPV7TO156/VRtgl6zJoBLj8uEOL2K4oIv0dfT4P/OH1MUTo+SsTpf2BuSUC/xeJBPt7MLyaIlsBGiofBo9tHi5/4GkZ8H+fTgDwtDcwmi3qzY9o4m+IUkVPIvcTaKCFVahvg59SJx/IcyrBQRid8wiT1LfYV6evG8ySgJzVI9avwCEjr3o8jHijyp43ucGToGusa5X0tWns/f0tr7DAJ6M8IiHbjYhyweSojdJ+8VMtROZ600RsKxnZRSENGbhGJonqHsM9xLqjhEBZVC39/OivWmCgjls0vopMUfNqORTUzc1oli6TXPHEnbSFaQTzd+IBSzUG7aY0fwW4Zp4fRhtwY5m+TE+Z1TIZQqJyR03np/aOvFL8lPtaNZZvgzvPV0Mhr8EgLBckKP+y2pnEnq7/xRtKOF2/lPhGA2pOBJQK1SuVXLFpkjtQ5M1c7cHBdzsqIb5SE3IX5pY4bw30aWCl+xiw2H7xIacfkgMHR9R8d/NpaWOATmiNOGqvM9LMFwQ0TGqobB8Ex0nZqESl/tTPszVNSoLU1owyfu3rT1R+RzSfrRLquk9Cj+MEuFk2W9/40EZuaFIBIqBDml/z/b43vCk9GGitW3oESa4BqZ27mM7oEtQBSGWL25HFUie5Gy2ZqMsPzBDhW3ovAKIRcoBFt5bxwRPX5u8yAJDuUsGhVGFD2KU/sMrPBjUz56jC1cNCbLFcSwFRlx5PNMRIQpHOoep4+QIUnjG0kieSTvBkTN8r5gYJ7dlBCXmOOF4afajYWNVl6Lw6vy5OEV1JAwlbDN/CMBibSJTY6IZmLnlBCoioQVxFzuaTSHJcmhYfVAZJFiwkeu2NCQycO0BN5LkJb4tSHYSrXifm1WIeS9wrHbyBBDQFxINjUHlK6kghbtlXs4Rqo9QcJ6tNFxlcyaMI4kuQTnmTQq6Ny/ViJQoppSKuf/6s/e0bOVs9bb+3iavM+uOSGUSPKdVERqaeH8Ku75SsJiqv7H8juT1jFRf2dJtxphu5C143fUzt/qIo8CEN4k/M8dgj0hAXHhI7sBimJ1zgpqrC3mS16IqCmyTlBrcg8WyWCwhsrgfi7kIMQPqQdONZ2bNf5ZhhZZeuDXJGh3HBXrJqHiN5zNKoKC/50Lf6XFjEvwG4QZVslZiii0+FtVo/0/2F6T30JyI/gt8mGuCmiVYnBRc3mN8rn0KlzolZERs4zX2HgT/e2ZaxOqaSxP1XufKCEl//COUlkRhj0ZAVGJ2ZFtShI6X5PkoMzVhpNONUHUwutStSNdXsRL1VELx0uGysmixJJKN4mmOQvLafFr7bB0atEFjzkLeku+lOMrHSfu4/j5+fxUPcTjd0H03+Nd1c8ngwW4p8sOn81new+Di7pDjnEuhA7hh87fLjSPfXf1c7HCD91Djb9uv6dz/v3679A6NXVMfQ/g8/nFxy0w77UIPYd/qaLgRmG2UUBM4eFtS8xIkrMaassDWCVKfR/Zr6qby/tAy6pqVAwafjmrUO7c0tfraEMnMARLa3J3Zuf3wC8NvXZLQEsxk0PYE+aHUQR0wZIAAsowCVEVvqMNFzs3hl+LAyxUnISfIqfv/EF+948h+5TcVlH0yHN5YvUjorz3nDCyijvLcz4ezoydi8VHzAeDCMgVN5B4pvBrek2uhKCnV8aKEVlsBR89kswJkxCHp+NHjdFOpKko5JuFDXQ8hgRb5YPNx+J6dE3PKjmXFL8k3OTISRUiMktc3Gajj6otRiV5Lba/mrRiaQ+kd4OmZ1Bx/oovGs3rYAuMZfjeoHyQVz5Fi1+lgpT3JVFAOzjxqhKPFcrpz7sSEDaK0pKSVo6b48RGd+rRttz0Lp/N/5U90HGkw2o074b/83c7KkLJd/IEz5V+RqBuRJTgZ+NWxY0UA0Lzx3qfP7Qved40fzoQ10ZC7UgbUubXAN5hNrF0EmkbdpFLlU6siIaeqQh/ZvAn2eTWXgXErfQoydFA+7UTXaFjdkv6osWYQTavn6eCnBZyTIiAsIYyS+5TKzGy+DO91rMFAY3mMTTXl76kcFenluIPe5GkmKR+iiIbbkH2GQoIWrcZ3AfBT63DTFVMQ2s5e6kAyXeibYce+Gf6RhDTiygfqiGPvo7Zew4Y9yYMboIlN19MSkCjyq13lULJcSteMb0qjxT2RgQkfqle8ZldfXkVT9G/Dueh/hSz3C+jggPv0moX9Jc6OYSfIyYP/N3fWxBRmAUxaF8ouEL9iELP1B/CWKmHZ8QfqYywtyE7LnwZ6Y3FdUIOC9tLr00t1TGCf0V9UiiisCAggjyoXNFuzjeCfwfy8bY/4XZhXnL8LPY8P61kOrTEhGUIwBUaShQbRRwa/D3LaayaxhFzysKGYnSvBmShgERvXbVWcAmvMWrDL2iW+yj+Wepn5G0dEboFkbwkfpXjepYRpOb980n2eh/p8L12lcWwsLBO9TJKPtjL+zzxX4bUhTkZbOi+HV5f0aFo8Ie6CQuVJiAIa8eoc0AQaVgrq1mOPYM0gpjCwhY61G4OuDshxChYWJiheSwCHxYWFhbmYP8A30eM9u9EhssAAAAASUVORK5CYII=", nv = {
    "x11-sprite-plane.png": Gg,
    "x11-sprite-chopper.png": Kg,
    "x11-sprite-train.png": Jg,
    "x11-sprite-ship.png": Zg,
    "x11-sprite-monster.png": Qg,
    "x11-sprite-tornado.png": ev,
    "x11-sprite-explode.png": tv
  }, Vu = [
    Xm,
    rg,
    fg,
    _g,
    Cg,
    Bg,
    Xg
  ];
  function rv(n) {
    const e = n.sheet ? nv[n.sheet] ?? n.sheet : "";
    return {
      ...n,
      sheetUrl: e
    };
  }
  const iv = Vu.map(rv), sv = Object.fromEntries(Vu.filter((n) => n.engineType != null).map((n) => [
    n.engineType,
    n.id
  ]));
  function Yu(n, e) {
    return n !== "classic" ? null : iv.find((t) => t.id === e) ?? null;
  }
  function ov(n, e) {
    const t = sv[e];
    return t ? Yu(n, t) : null;
  }
  function av() {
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
  function lv(n) {
    return n.zoom * n.tileWidth;
  }
  function cv(n) {
    return n.zoom * n.tileHeight;
  }
  function uv(n, e) {
    return n.frames.find((t) => t.index === e) ?? n.frames[0];
  }
  function fa(n, e) {
    const t = uv(n, e);
    return {
      ...n.defaultMeasurements,
      ...t == null ? void 0 : t.measurements
    };
  }
  function Po(n, e) {
    return e === xl ? av() : Yu(n, e);
  }
  function dv(n, e) {
    var _a2, _b2;
    const t = Po(e.packId, e.manifestId);
    if (!t) return null;
    const r = lv(n), i = cv(n), o = e.xHot ?? ((_a2 = fa(t, e.frame).hotspot) == null ? void 0 : _a2.x) ?? 0, c = e.yHot ?? ((_b2 = fa(t, e.frame).hotspot) == null ? void 0 : _b2.y) ?? 0, d = e.scale ?? 1, h = t.frameWidth * r * d, f = t.frameHeight * i * d, [b, v] = n.worldPixelToScreen([
      e.worldX,
      e.worldY
    ]), g = {
      x: b - o * r * d,
      y: v - c * i * d,
      w: h,
      h: f
    }, S = fa(t, e.frame), k = Object.entries(S).map(([w, T]) => ({
      id: w,
      x: g.x + T.x * r * d,
      y: g.y + T.y * i * d
    }));
    return {
      bounds: g,
      attachments: k
    };
  }
  function fv(n, e) {
    const t = /^#([0-9a-f]{6})$/i.exec(n ?? "#ffffff"), r = t ? parseInt(t[1], 16) : 16777215;
    return [
      (r >> 16 & 255) / 255,
      (r >> 8 & 255) / 255,
      (r & 255) / 255,
      e
    ];
  }
  function hv(n, e) {
    var _a2, _b2;
    const t = e.devicePixelsPerTile() / e.tileWidth, r = [];
    for (const i of n) {
      const o = Po(i.packId, i.manifestId);
      if (!o) continue;
      const c = o.frames.find((L) => L.index === i.frame) ?? o.frames[0], d = {
        ...o.defaultMeasurements,
        ...c == null ? void 0 : c.measurements
      }, h = i.xHot ?? ((_a2 = d.hotspot) == null ? void 0 : _a2.x) ?? 0, f = i.yHot ?? ((_b2 = d.hotspot) == null ? void 0 : _b2.y) ?? 0, b = t * (i.scale ?? 1), [v, g] = e.worldPixelToDevice(i.worldX, i.worldY), S = v - h * b, k = g - f * b, w = o.frameWidth * b, T = o.frameHeight * b;
      if (i.manifestId === xl) {
        r.push({
          x: Math.round(S + w / 4),
          y: Math.round(k + T / 4),
          w: Math.round(w / 2),
          h: Math.round(T / 2),
          color: fv(i.tint, i.opacity ?? 0.7)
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
  const pv = (n) => n.flag === true || n.type === "boolean";
  function mv(n, e = []) {
    const t = (r) => {
      const i = r.oneOf ? r.oneOf.join("|") : r.name.toUpperCase(), o = pv(r) ? r.type === "boolean" ? `--${r.name}` : `--${r.name} ${i}` : i;
      return r.optional ? `[${o}]` : o;
    };
    return [
      n,
      ...e.map(t)
    ].join(" ");
  }
  function gv(n) {
    const e = n.startsWith("$") ? /^\$[0-9a-f]+$/i.test(n) ? parseInt(n.slice(1), 16) : NaN : n.trim() === "" ? NaN : Number(n);
    if (!Number.isFinite(e)) throw new Error(`${n} is not a number`);
    return e;
  }
  function vv(n, e, t = {}) {
    const r = {};
    for (const i of Object.keys(t)) if (!e.some((o) => o.name === i)) throw new Error(`${n} has no ${i}`);
    for (const i of e) {
      const o = t[i.name];
      if (o == null) {
        if (!i.optional) throw new Error(`${i.name} is missing: ${mv(n, e)}`);
        continue;
      }
      if (i.type === "boolean") {
        if (typeof o != "boolean") throw new Error(`${i.name} is true or false`);
        r[i.name] = o;
      } else if (i.type === "number" || i.type === "integer") {
        const c = typeof o == "number" ? o : gv(String(o));
        if (i.type === "integer" && !Number.isInteger(c)) throw new Error(`${i.name} is a whole number`);
        r[i.name] = c;
      } else r[i.name] = String(o);
      if (i.oneOf && !i.oneOf.includes(String(o))) throw new Error(`${i.name} is one of ${i.oneOf.join(", ")}`);
    }
    return r;
  }
  function ha(n, e) {
    return `commands.${n}.${e}`;
  }
  class yv {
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
      const t = wv(e);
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
        i = vv(e, r.args, t.args ?? {});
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
      const r = this.shortcuts.get(Ga(e));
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
        id: bv(e),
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
      for (const r of t) this.shortcuts.set(Ga(r), e.id);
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
  function Ga(n) {
    return n === " " ? "space" : n === "+" ? "plus" : n.split("+").map((e) => e.trim()).filter(Boolean).map((e) => {
      const t = e.toLowerCase();
      return t === "cmd" || t === "command" ? "meta" : t === "ctrl" ? "control" : t === "esc" ? "escape" : t === "space" ? "space" : t === "plus" ? "plus" : e.length === 1 ? e : t;
    }).sort((e, t) => Pc(e) - Pc(t) || e.localeCompare(t)).join("+");
  }
  function wv(n) {
    return {
      ...n,
      labelKey: n.labelKey ?? ha(n.id, "label"),
      descriptionKey: n.descriptionKey ?? (n.description ? ha(n.id, "description") : void 0),
      groupKey: n.groupKey ?? (n.group ? ha(n.id, "group") : void 0)
    };
  }
  function Ac(n) {
    const e = [];
    return n.altKey && e.push("alt"), n.ctrlKey && e.push("control"), n.metaKey && e.push("meta"), n.shiftKey && e.push("shift"), n.key === " " ? e.push("space") : n.key === "+" ? e.push("plus") : e.push(n.key.length === 1 ? n.key : n.key.toLowerCase()), Ga(e.join("+"));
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
  function bv(n) {
    const e = Math.random().toString(36).slice(2, 8);
    return `${n}:${Date.now().toString(36)}:${e}`;
  }
  function _v(n, e, t = {}) {
    return {
      stream: n,
      timebase: e,
      devices: t,
      events: []
    };
  }
  const Sv = /* @__PURE__ */ new Map();
  function Mo(n) {
    return Sv.set(n.name, n), n;
  }
  Mo({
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
  Mo({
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
  Mo({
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
  const ju = "command";
  Mo({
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
  function kv(n, e) {
    return n.subscribe(({ command: t, context: r, result: i }) => {
      r.source === "replay" || (i == null ? void 0 : i.handled) === false || e(ju, "do", t.id, JSON.stringify(r.args ?? {}), String(r.source ?? ""), String(r.actor ?? ""));
    });
  }
  class xv {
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
      return (_a2 = this.stop) == null ? void 0 : _a2.call(this), this.stop = kv(e, (t, r, ...i) => {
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
      const t = _v(e, this.timebase, {
        [ju]: {
          dialect: "command"
        }
      });
      return t.events = [
        ...this.events
      ], t;
    }
  }
  const Bt = new yv();
  let qu = () => 0;
  function Tv(n) {
    qu = n;
  }
  const Ev = new xv(() => qu(), 1).attach(Bt), as = [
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
  ], Xu = Object.fromEntries(as.map((n) => [
    n.id,
    n
  ])), Gu = 1023, Av = 816, Pv = 0, Mv = 2, Cv = 20, Iv = 48, Mc = 4096, Cc = 8192, Rv = 42;
  function Lv(n, e, t) {
    const r = Math.floor(e.length / t), i = (v) => v === Pv || (v & (Mc | Cc)) === (Mc | Cc), o = (v, g) => {
      if (v < 0 || g < 0 || v >= r || g >= t) return false;
      const S = e[v * t + g] & Gu;
      return S >= Mv && S <= Cv;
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
    return n.setTile(f, b, Iv), n.floodCount = 30, n.sendMessage(Rv, f, b, true, true), {
      ok: true
    };
  }
  const Ov = 5, Fv = 6, Ic = (n, e) => {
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
  }, Ku = [
    {
      id: "monster",
      label: "Monster",
      make: (n) => Ic(n, Ov) ? {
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
        return r.ok || !e ? r : Lv(n, e, t);
      }
    },
    {
      id: "meltdown",
      label: "Meltdown",
      make: (n, e) => e && !e.some((t) => (t & Gu) === Av) ? {
        ok: false,
        why: "There is no nuclear power plant to melt down"
      } : (n.makeMeltdown(), Os)
    },
    {
      id: "tornado",
      label: "Tornado",
      make: (n) => Ic(n, Fv) ? {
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
  ], mo = [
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
  function Nv(n, e, t) {
    if (typeof n.panToKeepWorldAtScreen == "function") {
      n.panToKeepWorldAtScreen(e, t);
      return;
    }
    n.viewport.panToKeepWorldAtScreen(e, t);
  }
  let pa = false;
  function Dv() {
    if (!pa) {
      if (Bt.get("sim.toggle-pause")) {
        pa = true;
        return;
      }
      Bt.registerAll(Uv()), pa = true;
    }
  }
  function Uv() {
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
            oneOf: bl.filter((n) => !n.disabled).map((n) => n.id)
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
          const e = n.simulator.micropolis, t = n.simulator.micropolisengine, r = n.args, i = e.getTile(r.x, r.y) & 1023, o = t.WORLD_W, c = t.WORLD_H, d = Sm(r.tool, r.x, r.y, (v, g) => v < 0 || g < 0 || v >= o || g >= c ? null : e.getTile(v, g) & 1023), h = e.doTool(bm(t, r.tool), r.x, r.y);
          n.simulator.render();
          const f = Tm(t, h, r.tool, i, d);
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
        enabled: ma,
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
        description: `Run the city at ${n.label}: about ${Math.round(ku(n))} steps a second`,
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
        enabled: ma,
        run: ({ simulator: e }) => {
          e && (e.setSpeed(n), e.setPaused(false));
        }
      })),
      ...Ku.map((n) => ({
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
          const e = (_a2 = n.simulator) == null ? void 0 : _a2.micropolis, t = n.args, r = Xu[t.option];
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
            oneOf: mo.map((n) => n.label.toLowerCase())
          }
        ],
        policy: {
          risk: "reversible",
          allowLLM: true
        },
        enabled: zr,
        run: (n) => {
          var _a2;
          const e = (_a2 = n.simulator) == null ? void 0 : _a2.micropolis, t = n.args, r = mo.find((i) => i.label.toLowerCase() === t.level);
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
        enabled: ma,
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
  function ma(n) {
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
  let Ns = q("road"), oi = q(null), ga = q(null), va = q(0), $i = q(0);
  const Lt = {
    get activeToolId() {
      return a(Ns);
    },
    get toolRevision() {
      return a(va);
    },
    setActiveTool(n) {
      var _a2;
      ((_a2 = fs[n]) == null ? void 0 : _a2.disabled) || a(Ns) !== n && (a(Ns) === "query" && G.clearZoneStatus(), M(Ns, n, true), M(ga, null), M(va, a(va) + 1), Fm(n));
    },
    get hoverTile() {
      return a(oi);
    },
    get hoverRevision() {
      return a($i);
    },
    setHoverTile(n) {
      var _a2, _b2;
      if (n === null) {
        a(oi) !== null && (M(oi, null), M($i, a($i) + 1));
        return;
      }
      const e = Math.floor(n[0]), t = Math.floor(n[1]);
      ((_a2 = a(oi)) == null ? void 0 : _a2[0]) === e && ((_b2 = a(oi)) == null ? void 0 : _b2[1]) === t || (M(oi, [
        e,
        t
      ], true), M($i, a($i) + 1));
    },
    get lastToolFeedback() {
      return a(ga);
    },
    setLastToolFeedback(n) {
      M(ga, n, true);
    }
  }, Ju = "" + new URL("../assets/all.BfktESpU.png", import.meta.url).href, go = 3, Bv = 9, Zu = (n) => Math.max(0.4, Math.min(1.5, n / 600));
  function Qu(n, e, t = 0) {
    if (n < 0 || n >= go) return null;
    const r = Bv * e * Math.sin(Math.PI * n / go), i = 1 + 0.25 * Math.sin(t * 2.399), o = t * 1.618, c = 0.6 * Math.sin(2 * Math.PI * 13 * i * n + o) + 0.4 * Math.sin(2 * Math.PI * 21 * n + 1.3 + 2 * o), d = 0.6 * Math.sin(2 * Math.PI * 11 * i * n + 0.7 + 3 * o) + 0.4 * Math.sin(2 * Math.PI * 17 * n + 2.1 + o);
    return [
      r * c,
      r * d
    ];
  }
  function Tl(n, e, t = performance.now(), r = 0) {
    const i = Zu(e);
    let o = 0;
    const c = () => {
      const d = Qu((performance.now() - t) / 1e3, i, r);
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
  function $v(n, e, t) {
    const r = [
      ...n.querySelectorAll("[data-shake]")
    ].map((i, o) => Tl(i, e, t, o + 1));
    return () => r.forEach((i) => i());
  }
  var Wv = ee('<canvas class="tileview-canvas svelte-1ogsnyu" tabindex="0"></canvas>');
  function zv(n, e) {
    Et(e, true);
    const t = {
      ...Ao
    }, r = [
      Ju
    ], i = 16, o = 16;
    let c = null, d = null, h = null, f = null, b = false, v = false, g = q(false), S = q(null), k = null, w = false, T = false, L = q(false), A = true, B = 0, x = null, R = false, O = null;
    function W(F, pe) {
      if (!R || !O) return [
        F,
        pe
      ];
      const Ve = F - O[0], st = pe - O[1];
      return Math.abs(Ve) >= Math.abs(st) ? [
        F,
        O[1]
      ] : [
        O[0],
        pe
      ];
    }
    function $(F) {
      if (!R || !Q) return F;
      const pe = F[0] - Q[0], Ve = F[1] - Q[1];
      return Math.abs(pe) >= Math.abs(Ve) ? [
        F[0],
        Q[1]
      ] : [
        Q[0],
        F[1]
      ];
    }
    let le = q(false), he = [
      0,
      0
    ], Se = [
      0,
      0
    ], Q = [
      0,
      0
    ], ce = false, Ee = false, ke = false, Ue = false, we = false, Te = false, Ce = 0.05, ue = null, de = 1e3 / 60, Y = [], ye = null, Fe = 0;
    const Ie = {};
    let J = 4, z = 100, V = null, ge = null, X = "";
    function re(F) {
      if (!c) return [
        0,
        0
      ];
      const pe = c.getBoundingClientRect();
      return [
        F.clientX - pe.left,
        F.clientY - pe.top
      ];
    }
    function xe(F) {
      !f || !a(g) || !k || (Tr(f, false), he = re(F), R = F.ctrlKey, F.shiftKey !== a(le) && M(le, F.shiftKey, true), Nv(f, k, $(he)), pt(), je(), ht());
    }
    let Ae = 0, ze = 0;
    function Ne() {
      if (!c) return {
        vx: 0,
        vy: 0
      };
      const F = c.getBoundingClientRect();
      return um(he[0], he[1], F.width, F.height);
    }
    function ht() {
      if (Ae || !(w || a(g)) || !f) return;
      const F = Ne();
      !F.vx && !F.vy || (ze = performance.now(), Ae = requestAnimationFrame(K));
    }
    function K(F) {
      if (Ae = 0, !(w || a(g)) || !f) return;
      const pe = Ne();
      if (R && a(g) && Q && (Math.abs(he[0] - Q[0]) >= Math.abs(he[1] - Q[1]) ? pe.vy = 0 : pe.vx = 0), !pe.vx && !pe.vy) return;
      const Ve = Math.min(0.05, Math.max(0, (F - ze) / 1e3));
      ze = F, Tr(f, false);
      const st = ci(f);
      if (st > 0) {
        const St = a(g) ? -1 : 1;
        f.panBy(St * pe.vx * Ve / st, St * pe.vy * Ve / st), a(g) ? k = f.viewport.screenToWorldTile(he) : (Se = f.viewport.screenToWorldTile(he), Lt.setHoverTile(Se), te(Se[0], Se[1])), pt(), je();
      }
      Ae = requestAnimationFrame(K);
    }
    function ve(F) {
      a(g) && (F && a(S) !== null && F.button !== a(S) || (M(g, false), M(S, null), k = null, window.removeEventListener("mousemove", xe), window.removeEventListener("mouseup", ve), je()));
    }
    function Z() {
      window.addEventListener("mousemove", xe), window.addEventListener("mouseup", ve);
    }
    function Ge() {
      return {
        source: "keyboard",
        simulator: V,
        tileRenderer: f,
        tileLayersLength: r.length,
        heatFlowRangeLow: J,
        heatFlowRangeHigh: z,
        args: {}
      };
    }
    function Ze() {
      return ce || Ee || ke || Ue;
    }
    function et(F) {
      const pe = {};
      return ce && Ie.left != null && (pe.left = F - Ie.left), Ee && Ie.right != null && (pe.right = F - Ie.right), ke && Ie.up != null && (pe.up = F - Ie.up), Ue && Ie.down != null && (pe.down = F - Ie.down), pe;
    }
    function it(F, pe = performance.now()) {
      if (!f || !V || F <= 0) return false;
      const Ve = et(pe);
      if (Object.keys(Ve).length === 0) return false;
      Tr(f, false);
      const st = ci(f);
      if (st <= 0) return false;
      const { screenDx: St, screenDy: Be } = am(Ve, F, t);
      return St === 0 && Be === 0 ? false : (f.panBy(St / st, Be / st), pt(), je(), true);
    }
    function yt(F) {
      if (!Ze() || !f || !V) {
        ye = null, Fe = 0;
        return;
      }
      ye = requestAnimationFrame(yt);
      const pe = Fe;
      Fe = F, !(pe <= 0) && it(Math.min((F - pe) / 1e3, 0.05), F);
    }
    function H() {
      typeof window > "u" || ye === null && (Fe = 0, ye = requestAnimationFrame(yt));
    }
    function oe() {
      ye !== null && typeof window < "u" && (cancelAnimationFrame(ye), ye = null), Fe = 0;
    }
    function Pe(F) {
      Xt();
      const pe = performance.now();
      Ie[F] = pe, it(1 / 60, pe), H();
    }
    function He(F) {
      delete Ie[F], Ze() || oe();
    }
    function tt(F) {
      Y.indexOf(F) < 0 && Y.push(F), ue === null && (ue = setInterval(Qe, de));
    }
    function at(F) {
      F === null ? Y = [] : Y.indexOf(F) >= 0 && Y.splice(Y.indexOf(F), 1), Y.length === 0 && ue !== null && (clearInterval(ue), ue = null);
    }
    function Qe() {
      if (!f || !V) return;
      const F = Ge();
      we && Bt.dispatch("view.zoom-in", F), Te && Bt.dispatch("view.zoom-out", F);
    }
    function pt() {
      const F = f == null ? void 0 : f.viewport;
      if (!F) return;
      const pe = `${F.panX},${F.panY},${F.zoom},${F.screenWidth},${F.screenHeight},${F.screenZoomFactor}`;
      if (pe === X) return;
      X = pe;
      const Ve = f ? ci(f) : 0;
      Ve > 0 && G.setMapView(F.panX, F.panY, F.screenWidth / Ve, F.screenHeight / Ve), G.bumpMapCameraRevision();
    }
    Dv(), vt(() => {
      G.mapRevision, v && f && je();
    });
    async function Dt(F) {
      console.log("TileView.svelte: initialize:", "micropolisSimulator:", F), V = F;
      const pe = F;
      if (Tv(() => pe.ticks), !V || !c) return;
      if (b && f) {
        console.log("TileView.svelte: initialize skipped (already initialized)"), Dn();
        return;
      }
      if (c == null) {
        console.log("TileView.svelte: initialize: canvasGL is null!");
        return;
      }
      const Ve = new URLSearchParams(location.search).get("renderer"), st = Ve ? [
        Ve,
        "canvas"
      ] : [
        "webgpu",
        "canvas"
      ], St = new URLSearchParams(location.search), Be = (Ye, We) => {
        if (!St.has(Ye)) return We;
        const ft = St.get(Ye);
        return ft !== "0" && ft !== "off" && ft !== "false";
      }, gn = Be("pointer", true), lt = Be("ghost", false);
      A = Be("ants", true);
      const Vt = Lu(c, {
        prefer: st
      });
      if (Vt == null) {
        console.log("TileView.svelte: initialize: no supported renderer backend!");
        return;
      }
      h = Vt.backend, d = Vt.webglContext, console.log(`TileView.svelte: using ${h} tile renderer`);
      const kt = V.micropolisengine;
      if (!kt) return;
      const hn = Vt.renderer;
      if (await hn.initialize(c, Vt.context, V.mapData, V.mopData, kt.WORLD_W, kt.WORLD_H, i, o, r), f = hn, hn.zoomMin = 1 / 64, M(L, gn && hn instanceof kr, true), Bt.setDefaultContext({
        simulator: V,
        tileRenderer: hn
      }), hn instanceof kr && (hn.onNeedsRender = () => je(), lt)) {
        const Ye = Math.floor(kt.WORLD_W / 2), We = Math.floor(kt.WORLD_H / 2);
        un = [
          {
            tileX: Ye + 3,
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
      if (v = true, f.panTo(kt.WORLD_W * 0.5, kt.WORLD_H * 0.5), f.zoomTo(1), f.tileLayer = 0, V.setTileSet(_p()), G.registerEarthquake((Ye) => jt(Ye)), G.registerMapCamera({
        get: an,
        set: ln
      }), G.registerMapPan((Ye, We, ft) => {
        ft ? Gt(Ye, We) : (Xt(), f == null ? void 0 : f.panTo(Ye, We), je());
      }), typeof window < "u" && c.addEventListener("wheel", Un, {
        passive: false
      }), b = true, Dn(), m(), typeof document < "u") {
        const Ye = () => {
          const We = document.hidden;
          V && V.setPaused(We), We || requestAnimationFrame(() => {
            Dn(), je();
          });
        };
        document.addEventListener("visibilitychange", Ye);
      }
      const nr = c == null ? void 0 : c.parentElement;
      nr && typeof ResizeObserver < "u" ? (ge = new ResizeObserver((Ye) => {
        requestAnimationFrame(Dn);
      }), ge.observe(nr), console.log("TileView.svelte: ResizeObserver attached to parent."), requestAnimationFrame(Dn)) : (console.warn("TileView.svelte: ResizeObserver not supported or parentElement not found. Falling back to window resize."), typeof window < "u" && window.addEventListener("resize", ar), requestAnimationFrame(Dn));
    }
    function je() {
      if (!(!v || !f || !V) && V.syncMapViews()) {
        f.mapData = V.mapData, f.mopData = V.mopData, f instanceof kr && Ht(f);
        try {
          const F = Wt();
          F && (f.panX += F[0], f.panY += F[1]), f.render(), F && (f.panX -= F[0], f.panY -= F[1]), pt(), f instanceof kr && f.animating() && !B && (B = requestAnimationFrame(() => {
            B = 0, je();
          }));
        } catch (F) {
          console.warn("TileView.svelte: render failed:", F);
        }
      }
    }
    let nt = 0, rn = 0, sn = 0;
    function jt(F = 600) {
      nt = performance.now(), rn = Zu(F), sn || (sn = requestAnimationFrame(rt));
    }
    function rt() {
      sn = 0, je(), performance.now() - nt < go * 1e3 && (sn = requestAnimationFrame(rt));
    }
    let on = 0;
    function Xt() {
      on && cancelAnimationFrame(on), on = 0;
    }
    function Gt(F, pe) {
      if (!f) return;
      Xt();
      const Ve = f.panX, st = f.panY, St = ci(f) || 1, Be = Math.hypot(F - Ve, pe - st) * St / Math.max(1, Math.min(f.viewport.screenWidth, f.viewport.screenHeight)), gn = Math.max(350, Math.min(1400, 350 + 450 * Math.sqrt(Be))), lt = performance.now(), Vt = () => {
        if (!f) return;
        const kt = Math.min(1, (performance.now() - lt) / gn), hn = kt < 0.5 ? 4 * kt * kt * kt : 1 - (-2 * kt + 2) ** 3 / 2;
        f.panTo(Ve + (F - Ve) * hn, st + (pe - st) * hn), je(), on = kt < 1 ? requestAnimationFrame(Vt) : 0;
      };
      on = requestAnimationFrame(Vt);
    }
    function Wt() {
      if (!nt || !f) return null;
      const F = (performance.now() - nt) / 1e3;
      if (F >= go) return nt = 0, null;
      const pe = ci(f), Ve = Qu(F, rn);
      return pe <= 0 || !Ve ? null : [
        Ve[0] / pe,
        Ve[1] / pe
      ];
    }
    let un = [], Ln = [];
    function On(F, pe = []) {
      un = F, Ln = pe, je();
    }
    function yr() {
      return a(L);
    }
    let Sn = false;
    function bt(F) {
      Sn = F, je();
    }
    function Re() {
      return f instanceof kr;
    }
    function Ht(F) {
      var _a2;
      const pe = F.overlays;
      pe.sprites = hv(ss(), {
        worldPixelToDevice: (lt, Vt) => F.worldPixelToDevice(lt, Vt),
        devicePixelsPerTile: () => F.devicePixelsPerTile(),
        tileWidth: i
      });
      const Ve = un.map((lt) => ({
        march: 8,
        ...lt
      })), st = Lt.hoverTile, St = Lt.activeToolId;
      if (st && !a(g) && !a(le)) {
        const lt = uo(st[0], st[1], St), kt = (((_a2 = fs[St]) == null ? void 0 : _a2.cost) ?? 0) > G.totalFunds ? lp : {};
        pe.tileCursors = [
          ...Ve,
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
      } else pe.tileCursors = Ve;
      const Be = F.backingStoreScale(), gn = Ln.map((lt) => ({
        ...lt,
        x: lt.x * Be,
        y: lt.y * Be
      }));
      pe.pointers = a(L) && st && !Sn ? [
        ...gn,
        {
          x: he[0] * Be,
          y: he[1] * Be,
          shape: a(g) ? "hand" : a(le) ? "open-hand" : "arrow"
        }
      ] : gn;
    }
    vt(() => {
      ss(), sr(() => {
        f instanceof kr && je();
      });
    });
    function an() {
      return f ? {
        panX: f.panX,
        panY: f.panY,
        zoom: f.zoom
      } : null;
    }
    function ln(F) {
      f && (f.zoomTo(F.zoom), f.panTo(F.panX, F.panY), je());
    }
    function Fi() {
      return f && Tr(f, false), (f == null ? void 0 : f.viewport) ?? null;
    }
    function Dn() {
      if (!c || !f) return;
      const F = c.getBoundingClientRect(), pe = F.width, Ve = F.height, st = window.devicePixelRatio || 1, St = Math.round(pe * st), Be = Math.round(Ve * st);
      if (c.width !== St || c.height !== Be || St < 100 || Be < 100) {
        const gn = Math.max(St, 100), lt = Math.max(Be, 100);
        if (c.width = gn, c.height = lt, console.log(`TileView.svelte: Resized canvas drawing buffer to ${c.width}x${c.height}`), d && d.viewport(0, 0, c.width, c.height), h === "canvas") {
          const kt = c.getContext("2d");
          kt && (f.context = kt);
        }
        const Vt = pe > 0 ? c.width / pe : st;
        f.setScreenSize(pe, Ve, Vt, true), je();
      } else {
        const gn = pe > 0 ? c.width / pe : st;
        f.setScreenSize(pe, Ve, gn, true), je();
      }
    }
    function U(F) {
      he = re(F), R = F.ctrlKey, F.shiftKey !== a(le) && M(le, F.shiftKey, true), f != null && (Tr(f, false), Se = f.viewport.screenToWorldTile(he), Lt.setHoverTile(Se));
    }
    function te(F, pe) {
      if (!(V == null ? void 0 : V.micropolis)) return;
      x || (O = [
        Math.floor(F),
        Math.floor(pe)
      ]);
      const [Ve, st] = W(Math.floor(F), Math.floor(pe));
      if ((x == null ? void 0 : x[0]) === Ve && x[1] === st) return;
      const St = Lt.activeToolId, Be = x ? Bm(x, [
        Ve,
        st
      ], km(St)) : [
        [
          Ve,
          st
        ]
      ];
      if (x = [
        Ve,
        st
      ], !Be.length) return;
      const gn = V;
      (async () => {
        let lt = false, Vt = null;
        for (const [kt, hn] of Be) {
          const nr = await Bt.dispatch("tool.apply", {
            source: "pointer",
            simulator: gn,
            tileRenderer: f,
            args: {
              tool: St,
              x: kt,
              y: hn
            }
          });
          nr.message ? Vt = nr.message : nr.handled !== false && (lt = true);
        }
        Lt.setLastToolFeedback(lt ? null : Vt), lt ? Om(St) : Vt && Hu(), G.poke.bumpMap();
      })();
    }
    function De(F) {
      return F === 1 || F === 2 && !e.onpie;
    }
    function qe(F) {
      return a(le) || De(F.button) || F.button === 0 && F.shiftKey;
    }
    function Ke(F) {
      if (f) {
        if (Xt(), U(F), F.button === 2 && e.onpie && !F.shiftKey) {
          F.preventDefault(), e.onpie(F.clientX, F.clientY);
          return;
        }
        if (qe(F)) {
          F.preventDefault(), Tr(f, false), M(g, true), M(S, F.button, true), Q = he, f.panX, f.panY, k = f.viewport.screenToWorldTile(he), Z();
          return;
        }
        F.button === 0 && (x = null, w = true, T = true, te(Se[0], Se[1]), je());
      }
    }
    function $e(F) {
      f && (U(F), !a(g) && (w && F.buttons & 1 && (te(Se[0], Se[1]), ht()), f instanceof kr && je()));
    }
    function wt(F) {
      a(g) && ve(F), F.button === 0 && (w = false, T = false, x = null, je());
    }
    function It(F) {
      if (!V || !V.micropolis || !f || !V) return;
      const pe = F.key;
      if (pe === "Shift" && (M(le, true), je()), pe === "Control" && (R = true), pe.length === 1 && !F.ctrlKey && !F.metaKey && !F.altKey) {
        const Ve = wm[pe.toLowerCase()];
        if (Ve) {
          Lt.setActiveTool(Ve);
          return;
        }
      }
      switch (pe) {
        case " ":
          F.preventDefault(), Bt.dispatchShortcut(Ac(F), Kt(F));
          break;
        case "ArrowLeft":
          ce || (ce = true, Pe("left"));
          break;
        case "ArrowRight":
          Ee || (Ee = true, Pe("right"));
          break;
        case "ArrowUp":
          ke || (ke = true, Pe("up"));
          break;
        case "ArrowDown":
          Ue || (Ue = true, Pe("down"));
          break;
        case ",":
          we || (we = true, Bt.dispatch("view.zoom-in", Ge()), tt(pe));
          break;
        case ".":
          Te || (Te = true, Bt.dispatch("view.zoom-out", Ge()), tt(pe));
          break;
        case "+":
          F.preventDefault(), Bt.dispatch("tile-layer.next", Kt(F));
          break;
        case "_":
          F.preventDefault(), Bt.dispatch("tile-layer.previous", Kt(F));
          break;
        default:
          Bt.dispatchShortcut(Ac(F), Kt(F));
          break;
      }
    }
    function Kt(F, pe = {}) {
      return {
        source: "keyboard",
        event: F,
        target: F.target,
        simulator: V,
        tileRenderer: f,
        tileLayersLength: r.length,
        heatFlowRangeLow: J,
        heatFlowRangeHigh: z,
        args: pe
      };
    }
    function cn(F) {
      const pe = F.key;
      switch (pe === "Shift" && (M(le, false), je()), pe === "Control" && (R = false), pe) {
        case "ArrowLeft":
          ce = false, He("left");
          break;
        case "ArrowRight":
          Ee = false, He("right");
          break;
        case "ArrowDown":
          Ue = false, He("down");
          break;
        case "ArrowUp":
          ke = false, He("up");
          break;
        case ",":
          we = false, at(pe);
          break;
        case ".":
          Te = false, at(pe);
          break;
      }
    }
    function Un(F) {
      if (!f || !V) return;
      F.preventDefault(), F.stopPropagation();
      const Ve = 1 + (F.deltaY > 0 ? -Ce : Ce);
      f.zoomBy(Ve), V.render();
    }
    function Fn(F) {
      V && V.setTileSet(F);
    }
    function fn(F) {
      !f || !V || (f.tileLayer = F, V.render());
    }
    function m() {
      c && document.activeElement !== c && c.focus();
    }
    function dt(F) {
      if (F.rotationRate) {
        const { alpha: pe, beta: Ve, gamma: st } = F.rotationRate;
        console.log(`TileView: handleDeviceMotion: event: ${F} alpha: ${pe} beta: ${Ve} gamma: ${st}`);
      }
    }
    Fr(() => {
      if (console.log("TileView.svelte: onMount"), typeof window < "u" && (window.addEventListener("devicemotion", dt, false), c)) {
        const F = c;
        F.addEventListener("mouseenter", () => {
          F.focus();
        });
      }
    }), ml(() => {
      if (console.log("TileView.svelte: onDestroy"), at(null), oe(), typeof window < "u") {
        if (window.removeEventListener("mousemove", xe), window.removeEventListener("mouseup", ve), window.removeEventListener("devicemotion", dt), c) {
          const F = c;
          F.removeEventListener("wheel", Un), F.removeEventListener("mouseenter", () => {
            F.focus();
          });
        }
        window.removeEventListener("resize", ar);
      }
      b = false, v = false, f = null, ge && (ge.disconnect(), console.log("TileView.svelte: ResizeObserver disconnected."));
    });
    function ar() {
      requestAnimationFrame(Dn);
    }
    var Ni = {
      initialize: Dt,
      render: je,
      shake: jt,
      setRemoteCursors: On,
      drawsPointer: yr,
      liftPointer: bt,
      drawsOverlays: Re,
      getView: an,
      setView: ln,
      getMapViewport: Fi,
      trackMouse: U,
      onmousedown: Ke,
      onmousemove: $e,
      onmouseup: wt,
      onkeydown: It,
      onkeyup: cn,
      onwheel: Un,
      setTileSet: Fn,
      setTileLayer: fn,
      refocusCanvas: m
    }, kn = Wv();
    let Dr;
    return Qt(kn, (F) => c = F, () => c), fe((F) => Dr = xt(kn, "", Dr, F), [
      () => ({
        cursor: a(L) ? "none" : xm(Lt.activeToolId, a(g), a(le))
      })
    ]), ie("mousedown", kn, Ke), ie("mousemove", kn, $e), ie("mouseup", kn, wt), ie("keydown", kn, It), ie("keyup", kn, cn), wn("mouseleave", kn, () => {
      a(g) || (w = false, T = false, x = null, Lt.setHoverTile(null), je());
    }), ie("contextmenu", kn, (F) => F.preventDefault()), j(n, kn), At(Ni);
  }
  nn([
    "mousedown",
    "mousemove",
    "mouseup",
    "keydown",
    "keyup",
    "contextmenu"
  ]);
  const Ka = "micropolis-tools-shown", Ja = "micropolis-tools-width", Er = 110, ed = 360;
  function Hv() {
    var _a2;
    try {
      return ((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Ka)) !== "0";
    } catch {
      return true;
    }
  }
  function Vv() {
    var _a2;
    try {
      const n = Number((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Ja));
      return Number.isFinite(n) && n > 0 ? Math.max(Er, Math.min(ed, n)) : null;
    } catch {
      return null;
    }
  }
  const qt = Ct({
    shown: Hv(),
    width: Vv()
  });
  function ui(n) {
    qt.width = n === null ? null : Math.round(Math.max(Er, Math.min(ed, n)));
    try {
      qt.width === null ? localStorage.removeItem(Ja) : localStorage.setItem(Ja, String(qt.width));
    } catch {
    }
  }
  function Gs() {
    qt.shown = !qt.shown;
    try {
      qt.shown ? localStorage.removeItem(Ka) : localStorage.setItem(Ka, "0");
    } catch {
    }
  }
  let td = null;
  function Nc(n) {
    td = n;
  }
  function Dc(n, e) {
    td == null ? void 0 : td(n, e);
  }
  var Yv = ee('<span class="ghost svelte-1r4g0cb" aria-hidden="true"> </span>'), jv = ee('<span class="afterimage svelte-1r4g0cb" data-part="afterimage"><!> <span class="now svelte-1r4g0cb"> </span></span>');
  function Za(n, e) {
    Et(e, true);
    let t = Mt(e, "ghosts", 19, () => []), r = Mt(e, "linger", 3, 240), i = q(Ct([])), o = q(0), c = null, d = 0;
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
    var f = jv(), b = I(f);
    gt(b, 17, () => a(i), (S) => S.id, (S, k) => {
      var w = Yv();
      let T;
      var L = I(w, true);
      E(w), fe((A) => {
        T = xt(w, "", T, A), ae(L, a(k).text);
      }, [
        () => ({
          "--fade": h(a(k))
        })
      ]), j(S, w);
    });
    var v = C(b, 2), g = I(v, true);
    E(v), E(f), fe(() => ae(g, e.value)), j(n, f), At();
  }
  var qv = ee('<span class="date svelte-12d2vi7" data-part="date"><!> <!></span>');
  function Xv(n, e) {
    Et(e, true);
    let t = Mt(e, "monthNames", 3, tm), r = Mt(e, "linger", 3, 240), i = null;
    const o = se(() => {
      const b = {
        month: e.month,
        year: e.year
      }, v = i ? nm(i, b) : {
        months: [],
        years: []
      };
      return i = b, v;
    }), c = (b) => t()[(b % 12 + 12) % 12] ?? "";
    var d = qv(), h = I(d);
    {
      let b = se(() => c(e.month)), v = se(() => a(o).months.map(c));
      Za(h, {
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
      let b = se(() => String(e.year)), v = se(() => a(o).years.map(String));
      Za(f, {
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
    E(d), j(n, d), At();
  }
  var Gv = ee('<div class="gauge svelte-14mg002" role="meter"><div class="track svelte-14mg002"><div class="bar svelte-14mg002"></div> <div class="zero svelte-14mg002"></div></div> <span class="key svelte-14mg002"> </span></div>'), Kv = ee('<div data-panel-body="demand"></div>');
  function nd(n, e) {
    Et(e, true);
    let t = Mt(e, "compact", 3, false);
    const r = se(() => {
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
    var i = Kv();
    let o;
    gt(i, 21, () => a(r), (c) => c.key, (c, d) => {
      var h = Gv();
      me(h, "aria-valuemin", -100), me(h, "aria-valuemax", 100);
      var f = I(h), b = I(f);
      let v;
      Tn(2), E(f);
      var g = C(f, 2), S = I(g, true);
      E(g), E(h), fe((k, w) => {
        me(h, "aria-label", `${a(d).name ?? ""} demand`), me(h, "aria-valuenow", k), v = xt(b, "", v, w), ae(S, a(d).key);
      }, [
        () => Math.round(a(d).value * 100),
        () => ({
          background: a(d).colour,
          height: `${Math.abs(a(d).value) * 50}%`,
          bottom: a(d).value >= 0 ? "50%" : `${50 - Math.abs(a(d).value) * 50}%`
        })
      ]), j(c, h);
    }), E(i), fe(() => o = ot(i, 1, "demand svelte-14mg002", null, o, {
      compact: t()
    })), j(n, i), At();
  }
  const vo = Ct({
    open: false
  });
  function rd() {
    vo.open = !vo.open;
  }
  const _n = Ct({
    text: "",
    x: 0,
    y: 0,
    below: 0
  });
  function Wi() {
    _n.text = "";
  }
  function xr(n, e) {
    let t = e;
    const r = () => {
      const i = n.getBoundingClientRect();
      _n.text = t, _n.x = i.left + i.width / 2, _n.y = i.bottom + 6, _n.below = i.top;
    };
    return n.addEventListener("pointerenter", r), n.addEventListener("pointerleave", Wi), n.addEventListener("pointerdown", Wi), {
      update(i) {
        t = i, _n.text && r();
      },
      destroy() {
        n.removeEventListener("pointerenter", r), n.removeEventListener("pointerleave", Wi), n.removeEventListener("pointerdown", Wi), Wi();
      }
    };
  }
  const id = [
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
  ], Jv = (n) => typeof n == "string" && id.includes(n), sd = "micropolis-stack", di = 220, Zv = 640;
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
        }
      ]
    };
  }
  function od(n) {
    const e = Qa();
    if (!n || typeof n != "object") return e;
    const t = n;
    if (t.format !== "micropolis-stack") return e;
    const r = /* @__PURE__ */ new Set(), i = [];
    for (const o of Array.isArray(t.entries) ? t.entries : []) {
      if (!o || !Jv(o.panel) || r.has(o.panel)) continue;
      r.add(o.panel);
      const c = typeof o.height == "number" ? ld(o.height) : void 0;
      i.push(c === void 0 ? {
        panel: o.panel,
        open: !!o.open
      } : {
        panel: o.panel,
        open: !!o.open,
        height: c
      });
    }
    for (const o of id) r.has(o) || i.push({
      panel: o,
      open: false
    });
    return {
      ...e,
      name: typeof t.name == "string" ? t.name : e.name,
      shown: typeof t.shown == "boolean" ? t.shown : e.shown,
      width: typeof t.width == "number" ? ad(t.width) : e.width,
      entries: i
    };
  }
  const ad = (n) => Math.round(Math.max(di, Math.min(Zv, n))), Qv = 40, ey = 2e3, ld = (n) => Math.round(Math.max(Qv, Math.min(ey, n)));
  function ty() {
    var _a2;
    try {
      const n = (_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(sd);
      return n ? od(JSON.parse(n)) : Qa();
    } catch {
      return Qa();
    }
  }
  const ut = Ct(ty()), yo = Ct({
    panel: null,
    at: 0
  });
  function Zr() {
    var _a2;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem(sd, JSON.stringify(ut));
    } catch {
    }
  }
  function El(n) {
    return ut.entries.find((e) => e.panel === n);
  }
  function ls(n, e) {
    const t = El(n);
    t && (t.open = e, Zr());
  }
  function Uc(n) {
    const e = El(n);
    e && ls(n, !e.open);
  }
  function el(n, e) {
    const t = ut.entries.findIndex((r) => r.panel === n);
    if (t < 0) return -1;
    for (let r = t + e; r >= 0 && r < ut.entries.length; r += e) if (ut.entries[r].open) return r;
    return -1;
  }
  function Bc(n, e) {
    const t = ut.entries.findIndex((o) => o.panel === n), r = el(n, e);
    if (t < 0 || r < 0) return;
    const [i] = ut.entries.splice(t, 1);
    ut.entries.splice(r, 0, i), Zr();
  }
  function Ji(n, e) {
    const t = El(n);
    t && (e === null ? delete t.height : t.height = ld(e), Zr());
  }
  function $c(n, e) {
    const t = ut.entries.findIndex((i) => i.panel === n);
    if (t < 0) return;
    const [r] = ut.entries.splice(t, 1);
    e === "top" ? ut.entries.unshift(r) : ut.entries.push(r), Zr();
  }
  function Ks(n) {
    ut.shown = n, Zr();
  }
  function Ds(n) {
    ut.width = ad(n), Zr();
  }
  function Ti(n) {
    ut.shown = true, ls(n, true), yo.panel = n, yo.at = Date.now();
  }
  let tl = null;
  function Wc(n) {
    tl = n;
  }
  let Vr = null;
  const zc = () => JSON.stringify({
    shown: ut.shown,
    entries: ut.entries
  });
  function ny(n, e) {
    if (Vr && Vr.key === n && Vr.after === zc()) {
      const o = Vr;
      if (Vr = null, !o.shown) Ks(false);
      else if (o.opened.length) for (const c of o.opened) ls(c, false);
      else tl == null ? void 0 : tl.set(o.scroll);
      return;
    }
    const t = ut.shown, r = (tl == null ? void 0 : tl.get()) ?? 0, i = e.filter((o) => {
      var _a2;
      return !((_a2 = ut.entries.find((c) => c.panel === o)) == null ? void 0 : _a2.open);
    });
    for (const o of e) Ti(o);
    Vr = {
      key: n,
      shown: t,
      opened: i,
      scroll: r,
      after: zc()
    };
  }
  function ry() {
    Vr = null;
  }
  const iy = () => JSON.stringify(ut, null, 2);
  function sy(n) {
    const e = od(JSON.parse(n));
    Object.assign(ut, e), Zr();
  }
  const cd = [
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
  let Kr = null, gr = q(false), hs = q(0);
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
  function Al(n) {
    ps() && (G.poke.setCityTax(Math.max(0, Math.min(20, Math.round(n)))), Nt(hs));
  }
  function ud(n, e) {
    const t = ps();
    t && (t.setFundingPercent(oy[n], Math.max(0, Math.min(1, e))), Nt(hs));
  }
  function cy(n) {
    ps() && (G.poke.setAutoBudget(n), Nt(hs));
  }
  function uy() {
    const n = G.attachedSimulator;
    n && Kr && !Kr.wasPaused && n.setPaused(false), G.syncFromEngine();
  }
  function dd() {
    a(gr) && (M(gr, false), G.clearBudgetModalRequest(), uy(), Kr = null, Nt(hs));
  }
  function dy() {
    if (!(!a(gr) || !Kr)) {
      Al(Kr.tax);
      for (const n of cd) ud(n, Kr.percents[n]);
      dd();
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
    }), Nt(hs));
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
    const t = se(() => G.totalFunds), r = se(() => `${G.cityMonth}/${G.cityYear} \xB7 ${G.cityName || "Micropolis"}`), i = se(() => G.simPaused ? "Paused" : Mi(G.speedId).label), o = se(() => `Tax: ${G.cityTax}%`);
    let c = q(null), d = q(null), h = q(false);
    const f = (X, re) => {
      const xe = re == null ? void 0 : re.getBoundingClientRect();
      return !!xe && X.clientX >= xe.left && X.clientX <= xe.right && X.clientY >= xe.top && X.clientY <= xe.bottom;
    };
    vt(() => {
      const X = (re) => {
        M(h, f(re, a(c)) || a(g) !== null, true);
      };
      return addEventListener("pointermove", X, {
        passive: true
      }), () => removeEventListener("pointermove", X);
    });
    const b = (...X) => ny(`hud-${X.join("+")}`, X), v = 240;
    let g = q(null);
    const S = (X) => X === "tax" ? {
      min: 0,
      max: 20
    } : {
      min: 0,
      max: Zn.length - 1
    }, k = (X) => X === "tax" ? G.cityTax : Math.max(0, Zn.findIndex((re) => re.id === G.speedId));
    function w(X, re) {
      if (X === "tax") re !== G.cityTax && Al(re);
      else {
        const xe = Zn[re];
        xe && xe.id !== G.speedId && Bt.dispatch(`sim.speed.${xe.id}`, {
          source: "panel"
        });
      }
    }
    const T = se(() => a(g) ? k(a(g).kind) : 0), L = se(() => {
      var _a2;
      return a(g) ? a(g).kind === "tax" ? `${a(T)}%` : ((_a2 = Zn[a(T)]) == null ? void 0 : _a2.label) ?? "" : "";
    });
    function A(X, re) {
      if (X.button !== 0) return;
      X.preventDefault();
      const xe = X.currentTarget;
      xe.setPointerCapture(X.pointerId);
      const { min: Ae, max: ze } = S(re), Ne = k(re), ht = xe.getBoundingClientRect(), K = Math.max(4, Math.min(innerWidth - v - 4, X.clientX - (Ne - Ae) / (ze - Ae) * v));
      M(g, {
        kind: re,
        left: K,
        top: ht.bottom + 6,
        startX: X.clientX,
        start: Ne,
        dragging: true,
        moved: false
      }, true);
    }
    function B(X) {
      var _a2;
      if (!((_a2 = a(g)) == null ? void 0 : _a2.dragging)) return;
      const { min: re, max: xe } = S(a(g).kind);
      Math.abs(X.clientX - a(g).startX) > 3 && (a(g).moved = true);
      const Ae = Math.max(re, Math.min(xe, Math.round(a(g).start + (X.clientX - a(g).startX) / v * (xe - re))));
      w(a(g).kind, Ae);
    }
    function x() {
      if (!a(g)) return;
      const { kind: X, moved: re } = a(g);
      M(g, null), re || b(X === "tax" ? "budget" : "speed");
    }
    function R(X) {
      var _a2;
      !a(g) || a(g).dragging || ((_a2 = X.target) == null ? void 0 : _a2.closest(".scrub, .hud-tax, .hud-speed")) || M(g, null);
    }
    function O(X) {
      if (!a(g)) return;
      if (X.key === "Escape") {
        M(g, null);
        return;
      }
      const re = X.key === "ArrowRight" || X.key === "ArrowUp" ? 1 : X.key === "ArrowLeft" || X.key === "ArrowDown" ? -1 : 0;
      if (!re) return;
      X.preventDefault(), X.stopPropagation();
      const { min: xe, max: Ae } = S(a(g).kind);
      w(a(g).kind, Math.max(xe, Math.min(Ae, k(a(g).kind) + re)));
    }
    var W = vy();
    wn("pointerdown", Lr, R), wn("keydown", Lr, O, true);
    let $;
    var le = I(W), he = I(le), Se = I(he);
    {
      let X = se(() => `$${a(t).toLocaleString()}`);
      Za(Se, {
        get value() {
          return a(X);
        }
      });
    }
    E(he), Sr(he, (X, re) => xr == null ? void 0 : xr(X, re), () => "Money: click to see the Budget; click again to put it away");
    var Q = C(he, 2), ce = I(Q), Ee = I(ce);
    Xv(Ee, {
      get month() {
        return G.cityMonth;
      },
      get year() {
        return G.cityYear;
      }
    }), E(ce), Sr(ce, (X, re) => xr == null ? void 0 : xr(X, re), () => "The date: click to see the Graphs; click again to put them away");
    var ke = C(ce, 2), Ue = I(ke, true);
    E(ke), Sr(ke, (X, re) => xr == null ? void 0 : xr(X, re), () => "The city: click to see how it is doing, its Evaluation; click again to put it away"), E(Q), E(le);
    var we = C(le, 2), Te = I(we), Ce = I(Te);
    nd(Ce, {
      compact: true
    }), E(Te), Sr(Te, (X, re) => xr == null ? void 0 : xr(X, re), () => "Demand for residential, commercial and industrial zones: click to see the Demand panel");
    var ue = C(Te, 2), de = I(ue, true);
    E(ue), Sr(ue, (X, re) => xr == null ? void 0 : xr(X, re), () => "Tax: press and drag right for higher, left for lower. Click to see the Budget; click again to put it away");
    var Y = C(ue, 2);
    let ye;
    var Fe = I(Y, true);
    E(Y), Sr(Y, (X, re) => xr == null ? void 0 : xr(X, re), () => "Speed: press and drag right for faster, left for slower. Click to see the Speed panel; click again to put it away");
    var Ie = C(Y, 2);
    Qt(Ie, (X) => M(d, X), () => a(d)), Sr(Ie, (X, re) => xr == null ? void 0 : xr(X, re), () => "Keys and help (or press ?)"), E(we);
    var J = C(we, 2);
    {
      var z = (X) => {
        const re = se(() => S(a(g).kind));
        var xe = my();
        let Ae;
        var ze = I(xe), Ne = I(ze), ht = I(Ne, true);
        E(Ne);
        var K = C(Ne), ve = I(K, true);
        E(K), E(ze);
        var Z = C(ze, 2);
        Jt(Z);
        var Ge = C(Z, 2), Ze = I(Ge), et = I(Ze, true);
        E(Ze);
        var it = C(Ze), yt = I(it, true);
        E(it), E(Ge), E(xe), fe(() => {
          me(xe, "aria-label", a(g).kind === "tax" ? "Tax rate" : "Speed"), Ae = xt(xe, "", Ae, {
            left: `${a(g).left ?? ""}px`,
            top: `${a(g).top ?? ""}px`,
            width: "240px"
          }), ae(ht, a(g).kind === "tax" ? "Tax" : "Speed"), ae(ve, a(L)), me(Z, "min", a(re).min), me(Z, "max", a(re).max), Or(Z, a(T)), me(Z, "aria-label", a(g).kind === "tax" ? "Tax rate" : "Speed"), ae(et, a(g).kind === "tax" ? "lower" : "slower"), ae(yt, a(g).kind === "tax" ? "higher" : "faster");
        }), ie("input", Z, (H) => a(g) && w(a(g).kind, Number(H.currentTarget.value))), j(X, xe);
      };
      Me(J, (X) => {
        a(g) && X(z);
      });
    }
    var V = C(J, 2);
    {
      var ge = (X) => {
        var re = gy(), xe = I(re, true);
        E(re), fe(() => ae(xe, Lt.lastToolFeedback)), j(X, re);
      };
      Me(V, (X) => {
        Lt.lastToolFeedback && X(ge);
      });
    }
    E(W), Qt(W, (X) => M(c, X), () => a(c)), fe(() => {
      $ = ot(W, 1, "game-hud svelte-15fxgtu", null, $, {
        "beside-toggle": !qt.shown,
        "see-through": a(h)
      }), me(Q, "title", a(r)), ae(Ue, G.cityName || "Micropolis"), ae(de, a(o)), ye = ot(Y, 1, "hot hud-speed svelte-15fxgtu", null, ye, {
        paused: G.simPaused
      }), ae(Fe, a(i));
    }), ie("click", he, () => b("budget")), ie("click", ce, () => b("graph")), ie("click", ke, () => b("evaluation")), ie("click", Te, () => b("demand")), ie("pointerdown", ue, (X) => A(X, "tax")), ie("pointermove", ue, B), ie("pointerup", ue, x), wn("pointercancel", ue, x), ie("pointerdown", Y, (X) => A(X, "speed")), ie("pointermove", Y, B), ie("pointerup", Y, x), wn("pointercancel", Y, x), ie("click", Ie, function(...X) {
      rd == null ? void 0 : rd.apply(this, X);
    }), j(n, W), At();
  }
  nn([
    "click",
    "pointerdown",
    "pointermove",
    "pointerup",
    "input"
  ]);
  const wy = [
    {
      title: "Tools",
      rows: wl.flatMap((n) => n.tools.filter((e) => e.shortcut).map((e) => ({
        keys: e.shortcut,
        action: Uu(e)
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
    const t = se(() => vo.open);
    function r() {
      vo.open = false;
    }
    const i = rd;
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
    var c = Rn(), d = mt(c);
    {
      var h = (f) => {
        var b = Sy(), v = mt(b), g = C(v, 2), S = I(g), k = C(I(S), 2);
        E(S);
        var w = C(S, 2);
        gt(w, 21, () => wy, (T) => T.title, (T, L) => {
          var A = _y(), B = I(A), x = I(B, true);
          E(B);
          var R = C(B, 2);
          gt(R, 21, () => a(L).rows, (O) => O.keys + O.action, (O, W) => {
            var $ = by(), le = I($), he = I(le), Se = I(he, true);
            E(he), E(le);
            var Q = C(le, 2), ce = I(Q, true);
            E(Q), E($), fe(() => {
              ae(Se, a(W).keys), ae(ce, a(W).action);
            }), j(O, $);
          }), E(R), E(A), fe(() => ae(x, a(L).title)), j(T, A);
        }), E(w), Tn(4), E(g), ie("click", v, r), ie("click", k, r), j(f, b);
      };
      Me(d, (f) => {
        a(t) && f(h);
      });
    }
    j(n, c), At();
  }
  nn([
    "click"
  ]);
  const yn = "center", In = (n) => (n % 360 + 360) % 360, Pl = (n, e) => In(Math.atan2(n, -e) * 180 / Math.PI), fd = (n) => {
    const e = n * Math.PI / 180;
    return {
      x: Math.sin(e),
      y: -Math.cos(e)
    };
  }, jr = (n, e) => {
    const t = Math.abs(In(n) - In(e));
    return t > 180 ? 360 - t : t;
  }, nl = 1e-9, hd = (n, e) => n.subtend >= 360 || jr(e, n.direction) <= n.subtend / 2 + nl, pd = (n, e) => e.inner ?? n.center.radius, xy = (n, e, t) => t >= pd(n, e) && (e.outer == null || t < e.outer);
  function Ty(n, e, t) {
    const r = Math.hypot(e, t);
    if (r < n.center.radius) return n.center.target ? yn : null;
    const i = Pl(e, t);
    let o = null;
    for (const c of n.slices) c.enabled === false || !xy(n, c, r) || !hd(c, i) || (!o || jr(i, c.direction) < jr(i, o.direction) - nl || Math.abs(jr(i, c.direction) - jr(i, o.direction)) <= nl && (c.ring ?? 0) < (o.ring ?? 0)) && (o = c);
    return (o == null ? void 0 : o.id) ?? null;
  }
  function Hc(n, e, t) {
    for (let r = n.length - 1; r >= 0; r--) {
      const i = n[r];
      if (e >= i.x && e < i.x + i.w && t >= i.y && t < i.y + i.h) return i.id;
    }
    return null;
  }
  function rl(n, e, t) {
    const r = n.slices.filter((c) => c.enabled !== false);
    if (!r.length) return null;
    const i = Math.min(...r.map((c) => c.ring ?? 0));
    let o = null;
    for (const c of r) (c.ring ?? 0) !== i || !hd(c, e) || (!o || jr(e, c.direction) < jr(e, o.direction)) && (o = c);
    return (o == null ? void 0 : o.id) ?? null;
  }
  function Vc(n, e, t) {
    const r = pd(n, e), i = e.outer ?? t, o = (v) => +v.toFixed(3);
    if (e.subtend >= 360) {
      const v = (g) => `M ${o(g)} 0 A ${o(g)} ${o(g)} 0 1 1 ${o(-g)} 0 A ${o(g)} ${o(g)} 0 1 1 ${o(g)} 0 Z`;
      return r > 0 ? `${v(i)} ${v(r)}` : v(i);
    }
    const c = e.direction - e.subtend / 2, d = e.direction + e.subtend / 2, h = (v, g) => {
      const S = fd(v);
      return `${o(S.x * g)} ${o(S.y * g)}`;
    }, f = e.subtend > 180 ? 1 : 0, b = r > 0 ? `L ${h(d, r)} A ${o(r)} ${o(r)} 0 ${f} 0 ${h(c, r)}` : "L 0 0";
    return `M ${h(c, i)} A ${o(i)} ${o(i)} 0 ${f} 1 ${h(d, i)} ${b} Z`;
  }
  function md(n) {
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
  const ya = 10;
  function Ay(n, e, t = false, r = {}) {
    const i = In(n), o = fd(i), c = i <= ya || i >= 360 - ya, d = Math.abs(i - 180) <= ya;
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
    if (!n.length) return md({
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
  function yi(n, e = []) {
    const t = n.count ?? e.length, r = n.evenify === false ? 0 : n.evenify === true || n.evenify === void 0 ? My : n.evenify, i = t % 2 === 1 && t + 1 <= r ? t + 1 : t, o = md({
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
  const Yc = (n) => !!n && n.kind !== "linear";
  function Mn(n, e) {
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
  const jc = {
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
  function qc(n) {
    return n ? Object.keys(jc).filter((e) => n[e]).map((e) => `${jc[e]}:${n[e]}`).join(";") : "";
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
      if (e === null || e === yn) return 0;
      const t = (_a2 = Mn(this.pie, e)) == null ? void 0 : _a2.pull;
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
      this.phase = "pressed", this.movedAt = e, this.visible = false, this.nudged = 0, this.x = this.y = this.sx = this.sy = this.furthest = this.restX = this.restY = 0, this.current = this.pie.shape.center.target && !this.pie.linear ? yn : null, this.pie.linear && (this.visible = true), this.clock(e);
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
      this.current = rl(this.pie.shape, e) ?? this.current, this.current !== r && (this.nudged = 0), this.visible = true, this.clock(t);
    }
    choices() {
      var _a2, _b2;
      const e = this.pie.shape.center.target ? [
        yn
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
      if (this.pie.linear) return Hc(this.targets, this.x, this.y);
      const e = this.pie.shape, t = () => Math.hypot(this.sx, this.sy) >= this.policy.minMotion ? rl(e, Pl(this.sx, this.sy)) : this.current;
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
      return Hc(this.targets, this.x, this.y) ?? Ty(this.pie.shape, this.x, this.y);
    }
    choosable(e) {
      if (e === null) return false;
      if (e === yn) return !!this.pie.shape.center.target;
      const t = Mn(this.pie, e);
      return t && t.list && !t.label ? false : t ? !t.disabled && (!(t.readout || t.info) || !!t.submenu) : this.policy.chooseEmpty;
    }
    release(e) {
      if (this.clock(e), this.phase === "closed") return null;
      if (this.phase === "pressed" && this.furthest <= this.policy.clickRadius && (this.current !== yn || !this.policy.clickChoosesCenter) && this.policy.stayOpenOnClick) return this.phase = "clicked", this.visible = true, null;
      const r = this.current;
      return this.readable(r) ? this.stayToRead(r) : (this.close(), this.choosable(r) ? {
        chosen: r
      } : {
        cancelled: true
      });
    }
    readable(e) {
      if (e === null || e === yn) return false;
      const t = Mn(this.pie, e);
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
  function wo(n, e) {
    Et(e, true);
    const t = (U, te = Zo, De = Zo, qe = Zo) => {
      const Ke = se(() => te().radio ? "menuitemradio" : te().checked !== void 0 ? "menuitemcheckbox" : "menuitem");
      var $e = Fy(), wt = I($e);
      {
        var It = (fn) => {
          var m = Ly(), dt = I(m, true);
          E(m), fe(() => ae(dt, te().radio ? te().checked ? "\u25C9" : "\u25CB" : te().checked ? "\u2611" : "\u2610")), j(fn, m);
        };
        Me(wt, (fn) => {
          a(Ke) !== "menuitem" && fn(It);
        });
      }
      var Kt = C(wt, 1, true), cn = C(Kt);
      {
        var Un = (fn) => {
          var m = Oy(), dt = I(m, true);
          E(m), fe((ar) => ae(dt, ar), [
            () => T(te())
          ]), j(fn, m);
        }, Fn = se(() => T(te()));
        Me(cn, (fn) => {
          a(Fn) && fn(Un);
        });
      }
      E($e), fe((fn, m) => {
        ot($e, 1, $r([
          "label",
          {
            entry: qe(),
            current: a(R) === De(),
            off: te().disabled,
            readout: te().readout,
            info: te().info || te().readout,
            wrap: te().wrap
          }
        ]), "svelte-aa7qmt"), me($e, "role", a(Ke)), me($e, "aria-checked", a(Ke) === "menuitem" ? void 0 : !!te().checked), xt($e, fn), me($e, "aria-disabled", te().disabled || void 0), me($e, "aria-haspopup", te().submenu ? "menu" : void 0), me($e, "aria-roledescription", te().info || te().readout ? "information" : void 0), me($e, "title", te().about), me($e, "data-target", De()), ae(Kt, m);
      }, [
        () => qc(te().colors),
        () => jt(te(), De())
      ]), ie("click", $e, () => Ln(De())), j(U, $e);
    }, r = {
      pie: "\u{1F967}",
      menu: "\u2630",
      command: ""
    };
    let i = Mt(e, "pressed", 3, true), o = Mt(e, "pinned", 3, false), c = Mt(e, "policy", 19, () => ({})), d = Mt(e, "shadow", 19, () => ({})), h = Mt(e, "lock", 3, false), f = Mt(e, "backSlice", 3, false), b = Mt(e, "title", 3, true), v = Mt(e, "describe", 3, true), g = Mt(e, "edgeSlide", 3, false), S = Mt(e, "marks", 3, r), k = Mt(e, "layout", 19, () => ({})), w = null;
    const T = (U) => {
      if (!S()) return "";
      const te = {
        ...r,
        ...S()
      };
      return U.submenu ? Yc(U.submenu) ? te.pie : te.menu : U.info || U.readout || U.disabled ? "" : te.command;
    };
    let L = q(Ct([]));
    const A = se(() => a(L).length ? a(L)[a(L).length - 1].pie : e.pie), B = se(() => a(L).length ? a(L)[a(L).length - 1].at : e.at);
    let x = {
      x: 0,
      y: 0
    }, R = q(null), O = q(false), W = q(0), $ = q(0), le = 0, he = q(void 0);
    const Se = se(() => {
      var _a2;
      return ((_a2 = a(A).labels) == null ? void 0 : _a2.radius) ?? 60;
    }), Q = se(() => e.radius ?? a(Se) + 44), ce = se(() => a(A).shape.center.radius), Ee = se(() => e.edge ?? a(ce) + Math.max(12, (a(Se) - a(ce)) * 0.55)), ke = se(() => d().radius ?? a(Se) + 64), Ue = se(() => a(ke) + 96), we = se(() => d().opacity ?? 0.72), Te = se(() => a(we) * 0.55), Ce = se(() => a(A).linear ? 4 : 10), ue = se(() => !!a(A).linear), de = 96;
    let Y = q(Ct({
      top: -(a(Se) + 24),
      bottom: a(Se) + 24
    }));
    const ye = (U, te) => {
      const De = U * Math.PI / 180;
      return {
        x: +(Math.sin(De) * te).toFixed(3),
        y: +(-Math.cos(De) * te).toFixed(3)
      };
    }, Fe = se(() => a(A).shape.slices.length < 2 ? [] : a(A).shape.slices.map((U) => U.direction - U.subtend / 2)), Ie = se(() => a(R) && a(R) !== yn ? a(A).shape.slices.find((U) => (U.id === a(R) || a(R).startsWith(`${U.id}.`)) && !!a(A).items[U.id]) : void 0), J = `pie-shadow-${Math.random().toString(36).slice(2, 9)}`, z = {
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
    let V = null;
    function ge(U, te) {
      V && V.item !== U && X(), !(!(U == null ? void 0 : U.preview) || U.disabled || (V == null ? void 0 : V.n) === te) && (V = {
        item: U,
        n: te
      }, U.preview(te));
    }
    function X() {
      var _a2, _b2;
      const U = V;
      V = null, (_b2 = U == null ? void 0 : (_a2 = U.item).preview) == null ? void 0 : _b2.call(_a2, null);
    }
    function re() {
      var _a2;
      if (w) {
        if (M(W, w.pulled, true), w.open) {
          const U = w.current && w.current !== yn ? Mn(a(A), w.current) : void 0;
          (U == null ? void 0 : U.pull) && M($, w.pullFrom(w.current), true), ge(U, a(W));
        }
        w.current !== a(R) && (M(R, w.current, true), (_a2 = e.onhighlight) == null ? void 0 : _a2.call(e, a(R), a(R) ? Mn(a(A), a(R)) : void 0)), M(O, o() || w.visible, true);
      }
    }
    function xe(U, te = false) {
      var _a2, _b2;
      if (re(), !!U) {
        if ("read" in U) {
          Re(U.read);
          return;
        }
        if ("cancelled" in U && !te && a(L).length && (U = {
          chosen: Zi
        }), "chosen" in U) {
          const De = U.chosen, qe = De === yn ? void 0 : Mn(a(A), De);
          if ((qe == null ? void 0 : qe.preview) && ((V == null ? void 0 : V.item) !== qe && ge(qe, 1), V = null), De === Zi && a(L).length) {
            M(L, a(L).slice(0, -1).map((Ke, $e, wt) => $e === wt.length - 1 ? {
              ...Ke,
              at: {
                ...x
              }
            } : Ke), true), a(L).length || M(Ae, {
              ...x
            }, true), je(false);
            return;
          }
          if (qe && Yc(qe.submenu)) {
            const Ke = a(A).shape.slices.find(($e) => $e.id === De.split(".")[0]);
            M(L, [
              ...a(L),
              {
                pie: f() ? Cy(qe.submenu, (Ke == null ? void 0 : Ke.direction) ?? 0) : qe.submenu,
                at: {
                  ...x
                }
              }
            ], true), je(false);
            return;
          }
          nt(), M(L, [], true), et(), (_a2 = e.onchoose) == null ? void 0 : _a2.call(e, De, qe);
          return;
        }
        nt(), M(L, [], true), et(), (_b2 = e.oncancel) == null ? void 0 : _b2.call(e);
      }
    }
    let Ae = q(null);
    const ze = se(() => a(Ae) ?? e.at);
    let Ne = q(Ct({
      x: 0,
      y: 0
    }));
    const ht = se(() => {
      const U = (a(L).length ? a(B) : a(ze)) ?? e.at;
      return U ? {
        x: U.x + a(Ne).x,
        y: U.y + a(Ne).y
      } : null;
    });
    let K = q(null), ve = false, Z = false;
    const Ge = () => typeof document < "u" && !!document.pointerLockElement;
    function Ze() {
      var _a2, _b2;
      if (Ge() || typeof document > "u") return;
      const U = document.documentElement;
      try {
        const te = (_a2 = U.requestPointerLock) == null ? void 0 : _a2.call(U);
        Z = true, (_b2 = te == null ? void 0 : te.catch) == null ? void 0 : _b2.call(te, () => Z = false);
      } catch {
        Z = false;
      }
    }
    function et() {
      Z && (Z = false, typeof document < "u" && document.pointerLockElement === document.documentElement && document.exitPointerLock());
    }
    function it() {
      const U = a(ht);
      w && U && Ge() && M(K, {
        x: U.x + w.x,
        y: U.y + w.y
      }, true);
    }
    vt(() => (a(ht), sr(it), document.addEventListener("pointerlockchange", it), () => document.removeEventListener("pointerlockchange", it)));
    function yt(U) {
      x = {
        x: U.clientX,
        y: U.clientY
      };
      const te = a(ht);
      if (U.clientX, U.clientY, !w || !te) return;
      const De = !!document.pointerLockElement;
      De ? w.motion(U.movementX, U.movementY, U.timeStamp) : w.pointer(U.clientX - te.x, U.clientY - te.y, U.timeStamp), M(K, De ? {
        x: te.x + w.x,
        y: te.y + w.y
      } : null, true), re();
    }
    function H(U) {
      !w || o() || (U.preventDefault(), U.stopPropagation());
    }
    function oe() {
      const U = (qe) => {
        qe.preventDefault(), qe.stopPropagation(), te();
      }, te = () => {
        window.removeEventListener("click", U, true), clearTimeout(De);
      };
      window.addEventListener("click", U, true);
      const De = setTimeout(te, 400);
    }
    function Pe(U) {
      !w || o() || (U.preventDefault(), U.stopPropagation(), w.press(U.timeStamp), re());
    }
    function He(U) {
      !w || o() || (U.preventDefault(), U.stopPropagation(), ve = false, Ge() || M(K, null), xe(w.release(U.timeStamp)), w || oe());
    }
    const tt = /* @__PURE__ */ new Set(), at = {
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
    function Qe(U) {
      tt.delete(U.key);
    }
    function pt(U) {
      var _a2, _b2;
      if (!w) return;
      if (U.key === "Escape") {
        U.preventDefault(), xe(w.cancel(), true);
        return;
      }
      if (at[U.key] && a(ue)) {
        U.preventDefault(), U.stopPropagation(), w.step(U.key === "ArrowDown" || U.key === "ArrowRight" ? 1 : -1, U.timeStamp), re();
        return;
      }
      if (at[U.key]) {
        U.preventDefault(), U.stopPropagation(), tt.add(U.key);
        let qe = 0, Ke = 0;
        for (const $e of tt) qe += at[$e][0], Ke += at[$e][1];
        (qe || Ke) && w.aim(Pl(qe, Ke), U.timeStamp), re();
        return;
      }
      if (U.key === "Tab") {
        U.preventDefault(), U.stopPropagation(), w.step(U.shiftKey ? -1 : 1, U.timeStamp), re();
        return;
      }
      if (U.key === "Enter" || U.key === " ") {
        U.preventDefault(), U.stopPropagation(), xe(w.choose(U.timeStamp), true);
        return;
      }
      if ((U.key === "+" || U.key === "=" || U.key === "-") && a(R) && ((_a2 = Mn(a(A), a(R))) == null ? void 0 : _a2.pull)) {
        U.preventDefault(), U.stopPropagation(), w.nudge(U.key === "-" ? -1 : 1), re();
        return;
      }
      const te = z[U.code];
      if (te === void 0) return;
      U.preventDefault();
      const De = te === "center" ? a(A).shape.center.target ? yn : null : rl(a(A).shape, te);
      De && (De === yn || a(A).items[De] && !((_b2 = a(A).items[De]) == null ? void 0 : _b2.disabled)) && xe({
        chosen: De
      });
    }
    function Dt() {
      w && (w.tick(performance.now()), re(), a(O) || (le = requestAnimationFrame(Dt)));
    }
    function je(U = i()) {
      if (nt(), !e.at) return;
      M(Ne, {
        x: 0,
        y: 0
      }, true), M(K, null), a(L).length || a(Ae) ? {
        ...x
      } : {
        ...e.at
      }, w = new Ry(a(A), c());
      const te = performance.now();
      ve = U && !o(), ve && !a(L).length && !a(Ae) && ({
        ...e.at
      }, h() && Ze()), U && !o() ? w.press(te) : w.openClicked(te), re(), it(), window.addEventListener("pointermove", yt, true), window.addEventListener("pointerdown", Pe, true), window.addEventListener("pointerup", He, true), window.addEventListener("keydown", pt, true), window.addEventListener("keyup", Qe, true);
      for (const De of [
        "mousedown",
        "mouseup",
        "click",
        "auxclick",
        "contextmenu"
      ]) window.addEventListener(De, H, true);
      a(O) || (le = requestAnimationFrame(Dt));
    }
    function nt() {
      if (X(), w = null, M(R, null), M(W, 0), M(O, false), !(typeof window > "u")) {
        cancelAnimationFrame(le), window.removeEventListener("pointermove", yt, true), window.removeEventListener("pointerdown", Pe, true), window.removeEventListener("pointerup", He, true), window.removeEventListener("keydown", pt, true), window.removeEventListener("keyup", Qe, true);
        for (const U of [
          "mousedown",
          "mouseup",
          "click",
          "auxclick",
          "contextmenu"
        ]) window.removeEventListener(U, H, true);
        tt.clear();
      }
    }
    vt(() => (e.at, e.pie, o(), sr(() => {
      M(L, [], true), M(Ae, null), je();
    }), () => sr(nt))), ml(() => {
      nt(), et();
    }), vt(() => {
      if (!a(O) || !a(he) || !e.at) return;
      const U = a(he), te = a(ht) ?? e.at, De = requestAnimationFrame(() => {
        var _a2;
        if (!w) return;
        const qe = [
          ...U.querySelectorAll(".group")
        ].map((Ke) => Ke.getBoundingClientRect());
        if (qe.length) {
          const Ke = a(ue) ? -1 / 0 : a(Ee), $e = Math.round(Math.min(-Ke, ...qe.map((It) => It.top - te.y))), wt = Math.round(Math.max(Ke, ...qe.map((It) => It.bottom - te.y)));
          ($e !== a(Y).top || wt !== a(Y).bottom) && M(Y, {
            top: $e,
            bottom: wt
          }, true);
        }
        if (qe.length && !a(Ne).x && !a(Ne).y && !rn && typeof innerWidth == "number") {
          const $e = (_a2 = U.querySelector(".title")) == null ? void 0 : _a2.getBoundingClientRect(), It = v() && (!!a(A).note || Object.values(a(A).items).some((dt) => dt == null ? void 0 : dt.about)) ? [
            ...qe,
            {
              left: te.x,
              right: te.x,
              top: te.y + a(Y).bottom + a(Ce),
              bottom: te.y + a(Y).bottom + a(Ce) + de
            }
          ] : [
            ...qe
          ];
          $e && It.push({
            left: te.x - $e.width / 2,
            right: te.x + $e.width / 2,
            top: te.y + a(Y).top - a(Ce) - $e.height,
            bottom: te.y + a(Y).top - a(Ce)
          });
          const Kt = Math.min(...It.map((dt) => dt.left)), cn = Math.max(...It.map((dt) => dt.right)), Un = Math.min(...It.map((dt) => dt.top)), Fn = Math.max(...It.map((dt) => dt.bottom)), fn = Kt < 4 ? 4 - Kt : cn > innerWidth - 4 ? innerWidth - 4 - cn : 0, m = Un < 4 ? 4 - Un : Fn > innerHeight - 4 ? innerHeight - 4 - Fn : 0;
          if (fn || m) {
            const dt = {
              x: Math.round(fn),
              y: Math.round(m)
            };
            g() ? sn(dt) : M(Ne, dt, true);
            return;
          }
        }
        w.targets = [
          ...U.querySelectorAll("[data-target]")
        ].map((Ke) => {
          const $e = Ke.getBoundingClientRect();
          return {
            id: Ke.dataset.target ?? "",
            x: $e.left - te.x,
            y: $e.top - te.y,
            w: $e.width,
            h: $e.height
          };
        });
      });
      return () => cancelAnimationFrame(De);
    });
    let rn = false;
    function sn(U) {
      rn = true;
      const te = performance.now(), De = 180, qe = (Ke) => {
        const $e = Math.min(1, (Ke - te) / De), wt = 1 - (1 - $e) ** 3;
        M(Ne, {
          x: Math.round(U.x * wt),
          y: Math.round(U.y * wt)
        }, true);
        const It = a(ht);
        w && It && Ge() && M(K, {
          x: It.x + w.x,
          y: It.y + w.y
        }, true), $e < 1 && w ? requestAnimationFrame(qe) : rn = false;
      };
      requestAnimationFrame(qe);
    }
    const jt = (U, te) => {
      var _a2;
      return ((_a2 = U == null ? void 0 : U.pull) == null ? void 0 : _a2.text) && a(R) === te && a(W) ? U.pull.text(a(W)) : U == null ? void 0 : U.label;
    }, rt = se(() => {
      const U = a(R) && a(R) !== yn ? Mn(a(A), a(R)) : void 0, te = (U == null ? void 0 : U.pull) && a(A).shape.slices.find((Ke) => {
        var _a2;
        return Ke.id === ((_a2 = a(R)) == null ? void 0 : _a2.split(".")[0]);
      });
      if (!(U == null ? void 0 : U.pull) || !te) return [];
      const { step: De, most: qe = 1 / 0 } = U.pull;
      return Array.from({
        length: Math.max(0, Math.min(qe, Math.floor(a(W)) + Math.ceil(120 / De), 400) - 1)
      }, (Ke, $e) => {
        const wt = ye(te.direction, a($) + ($e + 1) * De), [It, Kt] = [
          ye(te.direction + 90, 1).x,
          ye(te.direction + 90, 1).y
        ], cn = ($e + 2) % 10 && De < 10 ? 4 : 9;
        return {
          x1: wt.x - It * cn,
          y1: wt.y - Kt * cn,
          x2: wt.x + It * cn,
          y2: wt.y + Kt * cn,
          passed: $e + 2 <= a(W)
        };
      });
    }), on = se(() => {
      var _a2;
      const U = a(R) && a(R) !== yn ? Mn(a(A), a(R)) : void 0, te = ((_a2 = U == null ? void 0 : U.pull) == null ? void 0 : _a2.smooth) && a(A).shape.slices.find((De) => {
        var _a3;
        return De.id === ((_a3 = a(R)) == null ? void 0 : _a3.split(".")[0]);
      });
      return !(U == null ? void 0 : U.pull) || !te ? null : {
        a: ye(te.direction, a(ce)),
        b: ye(te.direction, a(W) <= 1 ? a(ce) + (a($) - a(ce)) * a(W) : a($) + (a(W) - 1) * U.pull.step)
      };
    });
    let Xt = q(null), Gt = q(0);
    vt(() => {
      a(un), a(ht), a(Ne);
      const U = a(Xt);
      if (!U || typeof innerWidth != "number") return;
      const te = requestAnimationFrame(() => {
        const De = U.getBoundingClientRect(), qe = 4, Ke = De.left - a(Gt), $e = De.right - a(Gt);
        M(Gt, Ke < qe ? qe - Ke : $e > innerWidth - qe ? innerWidth - qe - $e : 0, true);
      });
      return () => cancelAnimationFrame(te);
    });
    const Wt = se(() => {
      var _a2;
      return a(R) && a(R) !== yn ? ((_a2 = Mn(a(A), a(R))) == null ? void 0 : _a2.about) ?? "" : "";
    }), un = se(() => a(Wt) || (a(R) ? "" : a(A).note ?? ""));
    function Ln(U) {
      var _a2;
      const te = Mn(a(A), U);
      !o() || !te || te.disabled || ((te.info || te.readout) && !te.submenu ? Re(U) : (_a2 = e.onchoose) == null ? void 0 : _a2.call(e, U, te));
    }
    function On(U) {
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
      }[U.anchor], De = {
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
      }[U.justify], Ke = U.flow === "up" || U.flow === "down" ? {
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
        translate: `${te[0]} ${De[0]}`,
        origin: `${te[1]} ${De[1]}`,
        align: Ke
      };
    }
    const yr = (U) => (U ?? "").replace(/\s*\n\s*/g, " "), Sn = (U) => U ? U.submenu ? ", submenu" : U.info || U.readout ? ", information" : U.disabled ? ", unavailable" : U.radio || U.checked !== void 0 ? U.checked ? ", checked" : ", not checked" : "" : "";
    let bt = q("");
    function Re(U) {
      var _a2;
      const te = Mn(a(A), U), De = [
        yr(te == null ? void 0 : te.label),
        te == null ? void 0 : te.about
      ].filter(Boolean).join(". ");
      M(bt, a(bt) === De ? `${De} ` : De, true), (_a2 = e.onread) == null ? void 0 : _a2.call(e, U, te);
    }
    var Ht = qy(), an = mt(Ht);
    {
      var ln = (U) => {
        const te = se(() => a(ht) ?? e.at);
        var De = Yy();
        let qe;
        var Ke = I(De), $e = I(Ke), wt = I($e), It = I(wt);
        xt(It, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var Kt = C(It);
        xt(Kt, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var cn = C(Kt);
        xt(cn, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var Un = C(cn);
        xt(Un, "", {}, {
          "stop-color": "var(--pie-shadow)"
        }), E(wt), E($e);
        var Fn = C($e);
        {
          var fn = (Ye) => {
            var We = Ny();
            fe(() => {
              me(We, "r", a(Ue)), me(We, "fill", `url(#${J})`);
            }), j(Ye, We);
          };
          Me(Fn, (Ye) => {
            a(ue) || Ye(fn);
          });
        }
        var m = C(Fn);
        {
          var dt = (Ye) => {
            var We = Rn(), ft = mt(We);
            gt(ft, 17, () => a(A).shape.slices, (vn) => vn.id, (vn, pn) => {
              const Qr = se(() => a(A).items[a(pn).id]);
              var Bn = Dy();
              fe((Yn) => {
                var _a2;
                me(Bn, "d", Yn), me(Bn, "data-slot", a(pn).id), ot(Bn, 0, $r([
                  "hit",
                  {
                    off: !a(Qr) || a(pn).enabled === false || ((_a2 = a(Qr)) == null ? void 0 : _a2.disabled)
                  }
                ]), "svelte-aa7qmt");
              }, [
                () => Vc(a(A).shape, a(pn), a(Q))
              ]), ie("click", Bn, () => Ln(a(pn).id)), j(vn, Bn);
            }), j(Ye, We);
          };
          Me(m, (Ye) => {
            o() && !a(ue) && Ye(dt);
          });
        }
        var ar = C(m);
        {
          var Ni = (Ye) => {
            var We = Uy();
            fe((ft) => me(We, "d", ft), [
              () => Vc(a(A).shape, a(Ie), a(Ee))
            ]), j(Ye, We);
          };
          Me(ar, (Ye) => {
            a(Ie) && !a(ue) && Ye(Ni);
          });
        }
        var kn = C(ar);
        gt(kn, 17, () => a(ue) ? [] : a(Fe), js, (Ye, We) => {
          const ft = se(() => ye(a(We), a(ce))), vn = se(() => ye(a(We), a(Ee)));
          var pn = By();
          fe(() => {
            me(pn, "x1", a(ft).x), me(pn, "y1", a(ft).y), me(pn, "x2", a(vn).x), me(pn, "y2", a(vn).y);
          }), j(Ye, pn);
        });
        var Dr = C(kn);
        gt(Dr, 17, () => a(rt), js, (Ye, We) => {
          var ft = $y();
          fe(() => {
            me(ft, "x1", a(We).x1), me(ft, "y1", a(We).y1), me(ft, "x2", a(We).x2), me(ft, "y2", a(We).y2), ot(ft, 0, $r([
              "notch",
              {
                passed: a(We).passed
              }
            ]), "svelte-aa7qmt");
          }), j(Ye, ft);
        });
        var F = C(Dr);
        {
          var pe = (Ye) => {
            var We = Wy();
            fe(() => {
              me(We, "x1", a(on).a.x), me(We, "y1", a(on).a.y), me(We, "x2", a(on).b.x), me(We, "y2", a(on).b.y);
            }), j(Ye, We);
          };
          Me(F, (Ye) => {
            a(on) && Ye(pe);
          });
        }
        var Ve = C(F);
        E(Ke);
        var st = C(Ke, 2);
        gt(st, 17, () => a(A).shape.slices, (Ye) => Ye.id, (Ye, We) => {
          const ft = se(() => a(A).items[a(We).id]);
          var vn = Rn(), pn = mt(vn);
          {
            var Qr = (Bn) => {
              const Yn = se(() => {
                var _a2;
                return Ay(a(We).direction, a(Se), (_a2 = a(A).labels) == null ? void 0 : _a2.rotate, {
                  ...k(),
                  ...a(A).labels,
                  ...a(ft).layout
                });
              }), ei = se(() => On(a(Yn)));
              var Ur = zy();
              let _s;
              var Ss = I(Ur);
              {
                var $o = (rr) => {
                  t(rr, () => a(ft), () => a(We).id, () => false);
                };
                Me(Ss, (rr) => {
                  a(ft).label && rr($o);
                });
              }
              var ti = C(Ss, 2);
              gt(ti, 17, () => a(ft).list ?? [], js, (rr, ks, Br) => {
                t(rr, () => a(ks), () => `${a(We).id}.${Br}`, () => true);
              }), E(Ur), fe(() => {
                ot(Ur, 1, $r([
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
              }), j(Bn, Ur);
            };
            Me(pn, (Bn) => {
              var _a2;
              a(ft) && (a(ft).label || ((_a2 = a(ft).list) == null ? void 0 : _a2.length)) && Bn(Qr);
            });
          }
          j(Ye, vn);
        });
        var St = C(st, 2);
        {
          var Be = (Ye) => {
            var We = Hy();
            let ft;
            var vn = I(We, true);
            E(We), fe(() => {
              ft = xt(We, "", ft, {
                "--t": `${a(Y).top - a(Ce)}px`
              }), ae(vn, a(A).label);
            }), j(Ye, We);
          };
          Me(St, (Ye) => {
            b() && a(A).label && Ye(Be);
          });
        }
        var gn = C(St, 2);
        {
          var lt = (Ye) => {
            var We = Vy();
            let ft;
            var vn = I(We, true);
            E(We), Qt(We, (pn) => M(Xt, pn), () => a(Xt)), fe(() => {
              ot(We, 1, $r([
                "about",
                {
                  note: !a(Wt)
                }
              ]), "svelte-aa7qmt"), ft = xt(We, "", ft, {
                "--d": `${a(Y).bottom + a(Ce)}px`,
                "--dw": "416px",
                "--dh": "96px",
                "--ds": `${a(Gt) ?? ""}px`
              }), ae(vn, a(un));
            }), j(Ye, We);
          };
          Me(gn, (Ye) => {
            v() && a(un) && Ye(lt);
          });
        }
        var Vt = C(gn, 2), kt = I(Vt, true);
        E(Vt);
        var hn = C(Vt, 2), nr = I(hn, true);
        E(hn), E(De), Qt(De, (Ye) => M(he, Ye), () => a(he)), fe((Ye, We) => {
          ot(De, 1, $r([
            "pie",
            {
              pinned: o(),
              linear: a(ue)
            }
          ]), "svelte-aa7qmt"), qe = xt(De, Ye, qe, {
            left: `${a(te).x ?? ""}px`,
            top: `${a(te).y ?? ""}px`
          }), me(De, "aria-label", a(A).label ?? "Pie menu"), me(wt, "id", J), me(wt, "r", a(Ue)), me(It, "stop-opacity", a(Te)), me(Kt, "offset", 0.55 * a(Se) / a(Ue)), me(Kt, "stop-opacity", a(Te)), me(cn, "offset", a(ke) / a(Ue)), me(cn, "stop-opacity", a(we)), me(Ve, "r", a(ue) ? 0 : a(ce)), ot(Ve, 0, $r([
            "center",
            {
              current: a(R) === yn,
              target: a(A).shape.center.target
            }
          ]), "svelte-aa7qmt"), ae(kt, We), ae(nr, a(bt));
        }, [
          () => qc({
            ...e.colors,
            ...a(A).colors
          }),
          () => a(R) === yn ? "Centre" : a(R) ? `${yr(jt(Mn(a(A), a(R)), a(R)))}${Sn(Mn(a(A), a(R)))}${a(Wt) ? `. ${a(Wt)}` : ""}` : ""
        ]), j(U, De);
      };
      Me(an, (U) => {
        e.at && a(O) && U(ln);
      });
    }
    var Fi = C(an, 2);
    {
      var Dn = (U) => {
        var te = jy();
        let De;
        fe(() => De = xt(te, "", De, {
          left: `${a(K).x ?? ""}px`,
          top: `${a(K).y ?? ""}px`
        })), j(U, te);
      };
      Me(Fi, (U) => {
        a(K) && U(Dn);
      });
    }
    j(n, Ht), At();
  }
  nn([
    "click"
  ]);
  var Xy = er('<rect height="1"></rect>'), Gy = er('<svg class="svg-pointer svelte-psqoir" data-part="pointer" aria-hidden="true" shape-rendering="crispEdges"></svg>');
  function Ky(n, e) {
    Et(e, true);
    let t = Mt(e, "hotX", 3, 0), r = Mt(e, "hotY", 3, 0), i = Mt(e, "at", 19, () => ({
      x: 0,
      y: 0
    })), o = Mt(e, "scale", 3, 1), c = Mt(e, "dark", 3, "#000"), d = Mt(e, "light", 3, "#fff"), h = q(Ct(i().x)), f = q(Ct(i().y));
    const b = se(() => {
      const w = [];
      return e.rows.forEach((T, L) => {
        let A = 0;
        for (; A < T.length; ) {
          const B = T[A];
          if (B !== "X" && B !== ".") {
            A++;
            continue;
          }
          let x = A;
          for (; x < T.length && T[x] === B; ) x++;
          w.push({
            x: A,
            y: L,
            w: x - A,
            dark: B === "X"
          }), A = x;
        }
      }), w;
    }), v = se(() => Math.max(...e.rows.map((w) => w.length)));
    function g(w) {
      M(h, w.clientX, true), M(f, w.clientY, true);
    }
    var S = Gy();
    wn("pointermove", Lr, g), wn("pointerdown", Lr, g);
    let k;
    gt(S, 21, () => a(b), js, (w, T) => {
      var L = Xy();
      fe(() => {
        me(L, "x", a(T).x), me(L, "y", a(T).y), me(L, "width", a(T).w), me(L, "fill", a(T).dark ? c() : d());
      }), j(w, L);
    }), E(S), fe(() => {
      me(S, "width", a(v) * o()), me(S, "height", e.rows.length * o()), me(S, "viewBox", `0 0 ${a(v) ?? ""} ${e.rows.length ?? ""}`), k = xt(S, "", k, {
        left: `${a(h) - t() * o()}px`,
        top: `${a(f) - r() * o()}px`
      });
    }), j(n, S), At();
  }
  function br(n) {
    const e = fs[n];
    return {
      label: e.label,
      about: e.disabled ? `${e.label}: not yet` : `${e.label}, ${_l(e)}`,
      action: n,
      ...e.disabled ? {
        disabled: true
      } : {}
    };
  }
  const wa = (n) => ((90 - n) % 360 + 360) % 360;
  function Jy() {
    const n = yi({
      count: 6,
      first: wa(270),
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
    ].map(br)), e = yi({
      count: 6,
      first: wa(270),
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
    return yi({
      count: 8,
      first: wa(0),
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
    let t = q(null), r = q(0), i = q(0);
    vt(() => {
      if (_n.text, _n.x, _n.y, !a(t) || !_n.text) return;
      const h = a(t).getBoundingClientRect();
      M(r, Math.max(6, Math.min(innerWidth - h.width - 6, _n.x - h.width / 2)), true), M(i, _n.y + h.height > innerHeight - 6 ? Math.max(6, _n.below - h.height - 6) : _n.y, true);
    });
    var o = Rn(), c = mt(o);
    {
      var d = (h) => {
        var f = Zy();
        let b;
        var v = I(f, true);
        E(f), Qt(f, (g) => M(t, g), () => a(t)), fe(() => {
          b = xt(f, "", b, {
            left: `${a(r) ?? ""}px`,
            top: `${a(i) ?? ""}px`
          }), ae(v, _n.text);
        }), j(h, f);
      };
      Me(c, (h) => {
        _n.text && h(d);
      });
    }
    j(n, o), At();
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
  function bo() {
    return sr(() => Ir.open++), () => {
      sr(() => Ir.open = Math.max(0, Ir.open - 1));
    };
  }
  const _o = typeof location > "u" ? false : new URLSearchParams(location.search).get("lock") === "1", e0 = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  }), gd = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  }), Ar = (n) => (n < 0 ? "-$" : "$") + e0.format(Math.abs(n)), Qi = (n) => gd.format(n), Xc = (n) => (n > 0 ? "+" : "") + gd.format(n), t0 = [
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
    const t = se(ly), r = se(() => G.simPaused), i = () => void Bt.dispatch("sim.toggle-pause", {
      source: "panel"
    });
    function o() {
      a(t).waiting && dd(), G.simPaused && i();
    }
    var c = s0(), d = I(c);
    {
      var h = (de) => {
        var Y = n0();
        j(de, Y);
      };
      Me(d, (de) => {
        a(t).waiting && de(h);
      });
    }
    var f = C(d, 2), b = C(I(f), 2), v = C(I(b), 2);
    Jt(v);
    var g = C(v, 2), S = I(g);
    E(g), E(b), E(f);
    var k = C(f, 2), w = C(I(k), 2);
    gt(w, 16, () => cd, (de) => de, (de, Y) => {
      const ye = se(() => a(t)[Y]);
      var Fe = r0(), Ie = I(Fe), J = I(Ie), z = I(J);
      E(J);
      var V = C(J, 2);
      Jt(V);
      var ge = C(V, 2), X = I(ge);
      E(ge), E(Ie);
      var re = C(Ie, 2), xe = I(re);
      E(re), E(Fe), fe((Ae, ze, Ne, ht) => {
        ae(z, `${ay[Y] ?? ""}:`), Or(V, Ae), ae(X, `${ze ?? ""}%`), ae(xe, `${Ne ?? ""} of ${ht ?? ""} requested`);
      }, [
        () => Math.round(a(ye).percent * 100),
        () => Math.round(a(ye).percent * 100),
        () => Ar(a(ye).granted),
        () => Ar(a(ye).requested)
      ]), ie("input", V, (Ae) => ud(Y, Number(Ae.currentTarget.value) / 100)), j(de, Fe);
    }), E(k);
    var T = C(k, 2), L = C(I(T), 2), A = C(I(L), 2), B = I(A, true);
    E(A);
    var x = C(A, 4);
    let R;
    var O = I(x, true);
    E(x);
    var W = C(x, 4), $ = I(W, true);
    E(W);
    var le = C(W, 4), he = I(le, true);
    E(le), E(L), E(T);
    var Se = C(T, 2), Q = I(Se), ce = I(Q);
    Jt(ce), Tn(), E(Q);
    var Ee = C(Q, 2), ke = I(Ee);
    Jt(ke), Tn(), E(Ee), E(Se);
    var Ue = C(Se, 2), we = I(Ue);
    {
      var Te = (de) => {
        var Y = i0();
        ie("click", Y, function(...ye) {
          dy == null ? void 0 : dy.apply(this, ye);
        }), j(de, Y);
      };
      Me(we, (de) => {
        a(t).waiting && de(Te);
      });
    }
    var Ce = C(we, 2), ue = I(Ce, true);
    E(Ce), E(Ue), E(c), fe((de, Y, ye, Fe) => {
      Or(v, a(t).tax), ae(S, `${a(t).tax ?? ""}%`), ae(B, de), R = ot(x, 1, "", null, R, {
        negative: a(t).cashFlow < 0,
        positive: a(t).cashFlow > 0
      }), ae(O, Y), ae($, ye), ae(he, Fe), Nn(ce, a(t).auto), Nn(ke, a(r)), Ce.disabled = !a(r) && !a(t).waiting, ae(ue, a(t).waiting ? "Accept and continue" : "Continue");
    }, [
      () => Ar(a(t).collected),
      () => Ar(a(t).cashFlow),
      () => Ar(a(t).previous),
      () => Ar(a(t).current)
    ]), ie("input", v, (de) => Al(Number(de.currentTarget.value))), ie("change", ce, (de) => cy(de.currentTarget.checked)), ie("change", ke, i), ie("click", Ce, o), j(n, c), At();
  }
  nn([
    "input",
    "change",
    "click"
  ]);
  const wi = "/tmp/micropolis-scratch.cty";
  function vd(n) {
    const e = n.FS;
    if (!e) throw new Error("the engine was built without its file system exported (makefile EXPORTED_RUNTIME_METHODS)");
    try {
      e.mkdir("/tmp");
    } catch {
    }
    return e;
  }
  function Js(n, e) {
    const t = vd(n);
    if (!e.saveFile(wi)) throw new Error("the engine could not save the city");
    const r = t.readFile(wi).slice();
    return t.unlink(wi), r;
  }
  function il(n, e, t) {
    const r = vd(n);
    r.writeFile(wi, t);
    const i = e.loadCity(wi);
    return r.unlink(wi), i;
  }
  const a0 = "micropolis", So = "cities";
  function l0() {
    return new Promise((n, e) => {
      const t = indexedDB.open(a0, 1);
      t.onupgradeneeded = () => {
        t.result.objectStoreNames.contains(So) || t.result.createObjectStore(So, {
          keyPath: "id"
        });
      }, t.onsuccess = () => n(t.result), t.onerror = () => e(t.error);
    });
  }
  async function Co(n, e) {
    const t = await l0();
    try {
      return await new Promise((r, i) => {
        const o = e(t.transaction(So, n).objectStore(So));
        o.onsuccess = () => r(o.result), o.onerror = () => i(o.error);
      });
    } finally {
      t.close();
    }
  }
  async function c0() {
    return (await Co("readonly", (e) => e.getAll())).map(({ bytes: e, game: t, ...r }) => r).sort((e, t) => t.savedAt - e.savedAt);
  }
  async function u0(n) {
    const e = {
      ...n,
      id: n.id ?? crypto.randomUUID(),
      savedAt: Date.now()
    };
    await Co("readwrite", (o) => o.put(e));
    const { bytes: t, game: r, ...i } = e;
    return i;
  }
  async function ba(n) {
    return Co("readonly", (e) => e.get(n));
  }
  async function d0(n) {
    await Co("readwrite", (e) => e.delete(n));
  }
  function Us(n, e) {
    const t = URL.createObjectURL(new Blob([
      n
    ], {
      type: "application/octet-stream"
    })), r = document.createElement("a");
    r.href = t, r.download = e, r.click(), setTimeout(() => URL.revokeObjectURL(t), 1e3);
  }
  const f0 = (n) => `${n.trim().replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "city"}.cty`, Cl = Symbol.for("yaml.alias"), sl = Symbol.for("yaml.document"), Rr = Symbol.for("yaml.map"), yd = Symbol.for("yaml.pair"), or = Symbol.for("yaml.scalar"), Ci = Symbol.for("yaml.seq"), Vn = Symbol.for("yaml.node.type"), Ii = (n) => !!n && typeof n == "object" && n[Vn] === Cl, ms = (n) => !!n && typeof n == "object" && n[Vn] === sl, gs = (n) => !!n && typeof n == "object" && n[Vn] === Rr, tn = (n) => !!n && typeof n == "object" && n[Vn] === yd, $t = (n) => !!n && typeof n == "object" && n[Vn] === or, vs = (n) => !!n && typeof n == "object" && n[Vn] === Ci;
  function Zt(n) {
    if (n && typeof n == "object") switch (n[Vn]) {
      case Rr:
      case Ci:
        return true;
    }
    return false;
  }
  function en(n) {
    if (n && typeof n == "object") switch (n[Vn]) {
      case Cl:
      case Rr:
      case or:
      case Ci:
        return true;
    }
    return false;
  }
  const wd = (n) => ($t(n) || Zt(n)) && !!n.anchor, Yr = Symbol("break visit"), h0 = Symbol("skip children"), es = Symbol("remove node");
  function Ri(n, e) {
    const t = p0(e);
    ms(n) ? fi(null, n.contents, t, Object.freeze([
      n
    ])) === es && (n.contents = null) : fi(null, n, t, Object.freeze([]));
  }
  Ri.BREAK = Yr;
  Ri.SKIP = h0;
  Ri.REMOVE = es;
  function fi(n, e, t, r) {
    const i = m0(n, e, t, r);
    if (en(i) || tn(i)) return g0(n, r, i), fi(n, i, t, r);
    if (typeof i != "symbol") {
      if (Zt(e)) {
        r = Object.freeze(r.concat(e));
        for (let o = 0; o < e.items.length; ++o) {
          const c = fi(o, e.items[o], t, r);
          if (typeof c == "number") o = c - 1;
          else {
            if (c === Yr) return Yr;
            c === es && (e.items.splice(o, 1), o -= 1);
          }
        }
      } else if (tn(e)) {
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
    if (tn(e)) return (_c2 = t.Pair) == null ? void 0 : _c2.call(t, n, e, r);
    if ($t(e)) return (_d2 = t.Scalar) == null ? void 0 : _d2.call(t, n, e, r);
    if (Ii(e)) return (_e = t.Alias) == null ? void 0 : _e.call(t, n, e, r);
  }
  function g0(n, e, t) {
    const r = e[e.length - 1];
    if (Zt(r)) r.items[n] = t;
    else if (tn(r)) n === "key" ? r.key = t : r.value = t;
    else if (ms(r)) r.contents = t;
    else {
      const i = Ii(r) ? "alias" : "scalar";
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
      if (e && r.length > 0 && en(e.contents)) {
        const o = {};
        Ri(e.contents, (c, d) => {
          en(d) && d.tag && (o[d.tag] = true);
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
  function bd(n) {
    if (/[\x00-\x19\s,[\]{}]/.test(n)) {
      const t = `Anchor must not contain whitespace or control characters: ${JSON.stringify(n)}`;
      throw new Error(t);
    }
    return true;
  }
  function _d(n) {
    const e = /* @__PURE__ */ new Set();
    return Ri(n, {
      Value(t, r) {
        r.anchor && e.add(r.anchor);
      }
    }), e;
  }
  function Sd(n, e) {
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
        t.push(o), i ?? (i = _d(n));
        const c = Sd(e, i);
        return i.add(c), c;
      },
      setAnchors: () => {
        for (const o of t) {
          const c = r.get(o);
          if (typeof c == "object" && c.anchor && ($t(c.node) || Zt(c.node))) c.node.anchor = c.anchor;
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
      if (!t || !wd(n)) return n.toJSON(e, t);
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
      (t == null ? void 0 : t.aliasResolveCache) ? r = t.aliasResolveCache : (r = [], Ri(e, {
        Node: (o, c) => {
          (Ii(c) || wd(c)) && r.push(c);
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
      if (o >= 0 && (d.count += 1, d.aliasCount === 0 && (d.aliasCount = Zs(i, c, r)), d.count * d.aliasCount > o)) {
        const h = "Excessive alias count indicates a resource exhaustion attack";
        throw new ReferenceError(h);
      }
      return d.res;
    }
    toString(e, t, r) {
      const i = `*${this.source}`;
      if (e) {
        if (bd(this.source), e.options.verifyAliasOrder && !e.anchors.has(this.source)) {
          const o = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
          throw new Error(o);
        }
        if (e.implicitKey) return `${i} `;
      }
      return i;
    }
  }
  function Zs(n, e, t) {
    if (Ii(e)) {
      const r = e.resolve(n), i = t && r && t.get(r);
      return i ? i.count * i.aliasCount : 0;
    } else if (Zt(e)) {
      let r = 0;
      for (const i of e.items) {
        const o = Zs(n, i, t);
        o > r && (r = o);
      }
      return r;
    } else if (tn(e)) {
      const r = Zs(n, e.key, t), i = Zs(n, e.value, t);
      return Math.max(r, i);
    }
    return 1;
  }
  const kd = (n) => !n || typeof n != "function" && typeof n != "object";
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
    if (ms(n) && (n = n.contents), en(n)) return n;
    if (tn(n)) {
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
      f = n instanceof Map ? c[Rr] : Symbol.iterator in Object(n) ? c[Ci] : c[Rr];
    }
    o && (o(f), delete t.onTagObj);
    const b = (f == null ? void 0 : f.createNode) ? f.createNode(t.schema, n, t) : typeof ((_c2 = f == null ? void 0 : f.nodeClass) == null ? void 0 : _c2.from) == "function" ? f.nodeClass.from(t.schema, n, t) : new Je(n);
    return e ? b.tag = e : f.default || (b.tag = f.tag), h && (h.node = b), b;
  }
  function ko(n, e, t) {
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
  const ji = (n) => n == null || typeof n == "object" && !!n[Symbol.iterator]().next().done;
  class xd extends Il {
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
      return e && (t.schema = e), t.items = t.items.map((r) => en(r) || tn(r) ? r.clone(e) : r), this.range && (t.range = this.range.slice()), t;
    }
    addIn(e, t) {
      if (ji(e)) this.add(t);
      else {
        const [r, ...i] = e, o = this.get(r, true);
        if (Zt(o)) o.addIn(i, t);
        else if (o === void 0 && this.schema) this.set(r, ko(this.schema, i, t));
        else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${i}`);
      }
    }
    deleteIn(e) {
      const [t, ...r] = e;
      if (r.length === 0) return this.delete(t);
      const i = this.get(t, true);
      if (Zt(i)) return i.deleteIn(r);
      throw new Error(`Expected YAML collection at ${t}. Remaining path: ${r}`);
    }
    getIn(e, t) {
      const [r, ...i] = e, o = this.get(r, true);
      return i.length === 0 ? !t && $t(o) ? o.value : o : Zt(o) ? o.getIn(i, t) : void 0;
    }
    hasAllNullValues(e) {
      return this.items.every((t) => {
        if (!tn(t)) return false;
        const r = t.value;
        return r == null || e && $t(r) && r.value == null && !r.commentBefore && !r.comment && !r.tag;
      });
    }
    hasIn(e) {
      const [t, ...r] = e;
      if (r.length === 0) return this.has(t);
      const i = this.get(t, true);
      return Zt(i) ? i.hasIn(r) : false;
    }
    setIn(e, t) {
      const [r, ...i] = e;
      if (i.length === 0) this.set(r, t);
      else {
        const o = this.get(r, true);
        if (Zt(o)) o.setIn(i, t);
        else if (o === void 0 && this.schema) this.set(r, ko(this.schema, i, t));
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
` + dr(t, e) : (n.endsWith(" ") ? "" : " ") + t, Td = "flow", ol = "block", Qs = "quoted";
  function Io(n, e, t = "flow", { indentAtStart: r, lineWidth: i = 80, minContentWidth: o = 20, onFold: c, onOverflow: d } = {}) {
    if (!i || i < 0) return n;
    i < o && (o = 0);
    const h = Math.max(1 + o, 1 + i - e.length);
    if (n.length <= h) return n;
    const f = [], b = {};
    let v = i - e.length;
    typeof r == "number" && (r > i - Math.max(2, o) ? f.push(0) : v = i - r);
    let g, S, k = false, w = -1, T = -1, L = -1;
    t === ol && (w = Gc(n, w, e.length), w !== -1 && (v = w + h));
    for (let B; B = n[w += 1]; ) {
      if (t === Qs && B === "\\") {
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
      if (B === `
`) t === ol && (w = Gc(n, w, e.length)), v = w + e.length + h, g = void 0;
      else {
        if (B === " " && S && S !== " " && S !== `
` && S !== "	") {
          const x = n[w + 1];
          x && x !== " " && x !== `
` && x !== "	" && (g = w);
        }
        if (w >= v) if (g) f.push(g), v = g + h, g = void 0;
        else if (t === Qs) {
          for (; S === " " || S === "	"; ) S = B, B = n[w += 1], k = true;
          const x = w > L + 1 ? w - 2 : T - 1;
          if (b[x]) return n;
          f.push(x), b[x] = true, v = x + h, g = void 0;
        } else k = true;
      }
      S = B;
    }
    if (k && d && d(), f.length === 0) return n;
    c && c();
    let A = n.slice(0, f[0]);
    for (let B = 0; B < f.length; ++B) {
      const x = f[B], R = f[B + 1] || n.length;
      x === 0 ? A = `
${e}${n.slice(0, R)}` : (t === Qs && b[x] && (A += `${n[x]}\\`), A += `
${e}${n.slice(x + 1, R)}`);
    }
    return A;
  }
  function Gc(n, e, t) {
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
  const Ro = (n, e) => ({
    indentAtStart: e ? n.indent.length : n.indentAtStart,
    lineWidth: n.options.lineWidth,
    minContentWidth: n.options.minContentWidth
  }), Lo = (n) => /^(%|---|\.\.\.)/m.test(n);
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
    const { implicitKey: r } = e, i = e.options.doubleQuotedMinMultiLineLength, o = e.indent || (Lo(n) ? "  " : "");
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
    return c = d ? c + t.slice(d) : t, r ? c : Io(c, o, Qs, Ro(e, false));
  }
  function al(n, e) {
    if (e.options.singleQuote === false || e.implicitKey && n.includes(`
`) || /[ \t]\n|\n[ \t]/.test(n)) return ts(n, e);
    const t = e.indent || (Lo(n) ? "  " : ""), r = "'" + n.replace(/'/g, "''").replace(/\n+/g, `$&
${t}`) + "'";
    return e.implicitKey ? r : Io(r, t, Td, Ro(e, false));
  }
  function pi(n, e) {
    const { singleQuote: t } = e.options;
    let r;
    if (t === false) r = ts;
    else {
      const i = n.includes('"'), o = n.includes("'");
      i && !o ? r = al : o && !i ? r = ts : r = t ? al : ts;
    }
    return r(n, e);
  }
  let ll;
  try {
    ll = new RegExp(`(^|(?<!
))
+(?!
|$)`, "g");
  } catch {
    ll = /\n+(?!\n|$)/g;
  }
  function eo({ comment: n, type: e, value: t }, r, i, o) {
    const { blockQuote: c, commentString: d, lineWidth: h } = r.options;
    if (!c || /\n[\t ]+$/.test(t)) return pi(t, r);
    const f = r.indent || (r.forceBlockIndent || Lo(t) ? "  " : ""), b = c === "literal" ? true : c === "folded" || e === Je.BLOCK_FOLDED ? false : e === Je.BLOCK_LITERAL ? true : !k0(t, h, f.length);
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
` && (S = S.slice(0, -1)), S = S.replace(ll, `$&${f}`));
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
      const W = Ro(r, true);
      c !== "folded" && e !== Je.BLOCK_FOLDED && (W.onOverflow = () => {
        O = true;
      });
      const $ = Io(`${A}${R}${S}`, f, ol, W);
      if (!O) return `>${x}
${f}${$}`;
    }
    return t = t.replace(/\n+/g, `$&${f}`), `|${x}
${f}${A}${t}${S}`;
  }
  function x0(n, e, t, r) {
    const { type: i, value: o } = n, { actualString: c, implicitKey: d, indent: h, indentStep: f, inFlow: b } = e;
    if (d && o.includes(`
`) || b && /[[\]{},]/.test(o)) return pi(o, e);
    if (/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(o)) return d || b || !o.includes(`
`) ? pi(o, e) : eo(n, e, t, r);
    if (!d && !b && i !== Je.PLAIN && o.includes(`
`)) return eo(n, e, t, r);
    if (Lo(o)) {
      if (h === "") return e.forceBlockIndent = true, eo(n, e, t, r);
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
    return d ? v : Io(v, h, Td, Ro(e, false));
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
          return i || o ? pi(c.value, e) : eo(c, e, t, r);
        case Je.QUOTE_DOUBLE:
          return ts(c.value, e);
        case Je.QUOTE_SINGLE:
          return al(c.value, e);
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
  function Ed(n, e) {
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
    if ($t(e)) {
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
    const i = [], o = ($t(n) || Zt(n)) && n.anchor;
    o && bd(o) && (t.add(o), i.push(`&${o}`));
    const c = n.tag ?? (e.default ? null : e.tag);
    return c && i.push(r.directives.tagString(c)), i.join(" ");
  }
  function Ei(n, e, t, r) {
    var _a2;
    if (tn(n)) return n.toString(e, t, r);
    if (Ii(n)) {
      if (e.doc.directives) return n.toString(e);
      if ((_a2 = e.resolvedAliases) == null ? void 0 : _a2.has(n)) throw new TypeError("Cannot stringify circular structure without alias nodes");
      e.resolvedAliases ? e.resolvedAliases.add(n) : e.resolvedAliases = /* @__PURE__ */ new Set([
        n
      ]), n = n.resolve(e.doc);
    }
    let i;
    const o = en(n) ? n : e.doc.createNode(n, {
      onTagObj: (h) => i = h
    });
    i ?? (i = T0(e.doc.schema.tags, o));
    const c = E0(o, i, e);
    c.length > 0 && (e.indentAtStart = (e.indentAtStart ?? 0) + c.length + 1);
    const d = typeof i.stringify == "function" ? i.stringify(o, e, t, r) : $t(o) ? Ll(o, e, t, r) : o.toString(e, t, r);
    return c ? $t(o) || d[0] === "{" || d[0] === "[" ? `${c} ${d}` : `${c}
${e.indent}${d}` : d;
  }
  function A0({ key: n, value: e }, t, r, i) {
    const { allNullValues: o, doc: c, indent: d, indentStep: h, options: { commentString: f, indentSeq: b, simpleKeys: v } } = t;
    let g = en(n) && n.comment || null;
    if (v) {
      if (g) throw new Error("With simple keys, key nodes cannot have comments");
      if (Zt(n) || !en(n) && typeof n == "object") {
        const W = "With simple keys, collection cannot be used as a key value";
        throw new Error(W);
      }
    }
    let S = !v && (!n || g && e == null && !t.inFlow || Zt(n) || ($t(n) ? n.type === Je.BLOCK_FOLDED || n.type === Je.BLOCK_LITERAL : typeof n == "object"));
    t = Object.assign({}, t, {
      allNullValues: false,
      implicitKey: !S && (v || !o),
      indent: d + h
    });
    let k = false, w = false, T = Ei(n, t, () => k = true, () => w = true);
    if (!S && !t.inFlow && T.length > 1024) {
      if (v) throw new Error("With simple keys, single line scalar must not span more than 1024 characters");
      S = true;
    }
    if (t.inFlow) {
      if (o || e == null) return k && r && r(), T === "" ? "?" : S ? `? ${T}` : T;
    } else if (o && !v || e == null && S) return T = `? ${T}`, g && !k ? T += qr(T, t.indent, f(g)) : w && i && i(), T;
    k && (g = null), S ? (g && (T += qr(T, t.indent, f(g))), T = `? ${T}
${d}:`) : (T = `${T}:`, g && (T += qr(T, t.indent, f(g))));
    let L, A, B;
    en(e) ? (L = !!e.spaceBefore, A = e.commentBefore, B = e.comment) : (L = false, A = null, B = null, e && typeof e == "object" && (e = c.createNode(e))), t.implicitKey = false, !S && !g && $t(e) && (t.indentAtStart = T.length + 1), w = false, !b && h.length >= 2 && !t.inFlow && !S && vs(e) && !e.flow && !e.tag && !e.anchor && (t.indent = t.indent.substring(2));
    let x = false;
    const R = Ei(e, t, () => x = true, () => w = true);
    let O = " ";
    if (g || L || A) {
      if (O = L ? `
` : "", A) {
        const W = f(A);
        O += `
${dr(W, t.indent)}`;
      }
      R === "" && !t.inFlow ? O === `
` && B && (O = `

`) : O += `
${t.indent}`;
    } else if (!S && Zt(e)) {
      const W = R[0], $ = R.indexOf(`
`), le = $ !== -1, he = t.inFlow ?? e.flow ?? e.items.length === 0;
      if (le || !he) {
        let Se = false;
        if (le && (W === "&" || W === "!")) {
          let Q = R.indexOf(" ");
          W === "&" && Q !== -1 && Q < $ && R[Q + 1] === "!" && (Q = R.indexOf(" ", Q + 1)), (Q === -1 || $ < Q) && (Se = true);
        }
        Se || (O = `
${t.indent}`);
      }
    } else (R === "" || R[0] === `
`) && (O = "");
    return T += O + R, t.inFlow ? x && r && r() : B && !x ? T += qr(T, t.indent, f(B)) : w && i && i(), T;
  }
  function Ad(n, e) {
    (n === "debug" || n === "warn") && console.warn(e);
  }
  const Bs = "<<", vr = {
    identify: (n) => n === Bs || typeof n == "symbol" && n.description === Bs,
    default: "key",
    tag: "tag:yaml.org,2002:merge",
    test: /^<<$/,
    resolve: () => Object.assign(new Je(Symbol(Bs)), {
      addToJSMap: Pd
    }),
    stringify: () => Bs
  }, P0 = (n, e) => (vr.identify(e) || $t(e) && (!e.type || e.type === Je.PLAIN) && vr.identify(e.value)) && (n == null ? void 0 : n.doc.schema.tags.some((t) => t.tag === vr.tag && t.default));
  function Pd(n, e, t) {
    const r = Md(n, t);
    if (vs(r)) for (const i of r.items) _a(n, e, i);
    else if (Array.isArray(r)) for (const i of r) _a(n, e, i);
    else _a(n, e, r);
  }
  function _a(n, e, t) {
    const r = Md(n, t);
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
  function Md(n, e) {
    return n && Ii(e) ? e.resolve(n.doc, n) : e;
  }
  function Cd(n, e, { key: t, value: r }) {
    if (en(t) && t.addToJSMap) t.addToJSMap(n, e, r);
    else if (P0(n, t)) Pd(n, e, r);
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
    if (en(n) && (t == null ? void 0 : t.doc)) {
      const r = Ed(t.doc, {});
      r.anchors = /* @__PURE__ */ new Set();
      for (const o of t.anchors.keys()) r.anchors.add(o.anchor);
      r.inFlow = true, r.inStringifyKey = true;
      const i = n.toString(r);
      if (!t.mapKeyWarned) {
        let o = JSON.stringify(i);
        o.length > 40 && (o = o.substring(0, 36) + '..."'), Ad(t.doc.options.logLevel, `Keys with collection values will be stringified due to JS Object restrictions: ${o}. Set mapAsMap: true to use object keys.`), t.mapKeyWarned = true;
      }
      return i;
    }
    return JSON.stringify(e);
  }
  function Ol(n, e, t) {
    const r = cs(n, void 0, t), i = cs(e, void 0, t);
    return new En(r, i);
  }
  class En {
    constructor(e, t = null) {
      Object.defineProperty(this, Vn, {
        value: yd
      }), this.key = e, this.value = t;
    }
    clone(e) {
      let { key: t, value: r } = this;
      return en(t) && (t = t.clone(e)), en(r) && (r = r.clone(e)), new En(t, r);
    }
    toJSON(e, t) {
      const r = (t == null ? void 0 : t.mapAsMap) ? /* @__PURE__ */ new Map() : {};
      return Cd(t, r, this);
    }
    toString(e, t, r) {
      return (e == null ? void 0 : e.doc) ? A0(this, e, t, r) : JSON.stringify(this);
    }
  }
  function Id(n, e, t) {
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
      if (en(w)) !v && w.spaceBefore && g.push(""), xo(t, g, w.commentBefore, v), w.comment && (T = w.comment);
      else if (tn(w)) {
        const A = en(w.key) ? w.key : null;
        A && (!v && A.spaceBefore && g.push(""), xo(t, g, A.commentBefore, v));
      }
      v = false;
      let L = Ei(w, b, () => T = null, () => v = true);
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
      if (en(w)) w.spaceBefore && v.push(""), xo(e, v, w.commentBefore, false), w.comment && (T = w.comment);
      else if (tn(w)) {
        const A = en(w.key) ? w.key : null;
        A && (A.spaceBefore && v.push(""), xo(e, v, A.commentBefore, false), A.comment && (f = true));
        const B = en(w.value) ? w.value : null;
        B ? (B.comment && (T = B.comment), B.commentBefore && (f = true)) : w.value == null && (A == null ? void 0 : A.comment) && (T = A.comment);
      }
      T && (f = true);
      let L = Ei(w, h, () => T = null);
      f || (f = v.length > b || L.includes(`
`)), k < n.length - 1 ? L += "," : e.options.trailingComma && (e.options.lineWidth > 0 && (f || (f = v.reduce((A, B) => A + B.length + 2, 2) + (L.length + 2) > e.options.lineWidth)), f && (L += ",")), T && (L += qr(L, r, d(T))), v.push(L), b = v.length;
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
  function xo({ indent: n, options: { commentString: e } }, t, r, i) {
    if (r && i && (r = r.replace(/^\n+/, "")), r) {
      const o = dr(e(r), n);
      t.push(o.trimStart());
    }
  }
  function Xr(n, e) {
    const t = $t(e) ? e.value : e;
    for (const r of n) if (tn(r) && (r.key === e || r.key === t || $t(r.key) && r.key.value === t)) return r;
  }
  class zn extends xd {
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
      tn(e) ? r = e : !e || typeof e != "object" || !("key" in e) ? r = new En(e, e == null ? void 0 : e.value) : r = new En(e.key, e.value);
      const i = Xr(this.items, r.key), o = (_a2 = this.schema) == null ? void 0 : _a2.sortMapEntries;
      if (i) {
        if (!t) throw new Error(`Key ${r.key} already set`);
        $t(i.value) && kd(r.value) ? i.value.value = r.value : i.value = r.value;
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
      return (!t && $t(i) ? i.value : i) ?? void 0;
    }
    has(e) {
      return !!Xr(this.items, e);
    }
    set(e, t) {
      this.add(new En(e, t), true);
    }
    toJSON(e, t, r) {
      const i = r ? new r() : (t == null ? void 0 : t.mapAsMap) ? /* @__PURE__ */ new Map() : {};
      (t == null ? void 0 : t.onCreate) && t.onCreate(i);
      for (const o of this.items) Cd(t, i, o);
      return i;
    }
    toString(e, t, r) {
      if (!e) return JSON.stringify(this);
      for (const i of this.items) if (!tn(i)) throw new Error(`Map items must all be pairs; found ${JSON.stringify(i)} instead`);
      return !e.allNullValues && this.hasAllNullValues(false) && (e = Object.assign({}, e, {
        allNullValues: true
      })), Id(this, e, {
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
  const Li = {
    collection: "map",
    default: true,
    nodeClass: zn,
    tag: "tag:yaml.org,2002:map",
    resolve(n, e) {
      return gs(n) || e("Expected a mapping for this tag"), n;
    },
    createNode: (n, e, t) => zn.from(n, e, t)
  };
  class Jr extends xd {
    static get tagName() {
      return "tag:yaml.org,2002:seq";
    }
    constructor(e) {
      super(Ci, e), this.items = [];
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
      return !t && $t(i) ? i.value : i;
    }
    has(e) {
      const t = $s(e);
      return typeof t == "number" && t < this.items.length;
    }
    set(e, t) {
      const r = $s(e);
      if (typeof r != "number") throw new Error(`Expected a valid index, not ${e}.`);
      const i = this.items[r];
      $t(i) && kd(t) ? i.value = t : this.items[r] = t;
    }
    toJSON(e, t) {
      const r = [];
      (t == null ? void 0 : t.onCreate) && t.onCreate(r);
      let i = 0;
      for (const o of this.items) r.push(Hn(o, String(i++), t));
      return r;
    }
    toString(e, t, r) {
      return e ? Id(this, e, {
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
    let e = $t(n) ? n.value : n;
    return e && typeof e == "string" && (e = Number(e)), typeof e == "number" && Number.isInteger(e) && e >= 0 ? e : null;
  }
  const Oi = {
    collection: "seq",
    default: true,
    nodeClass: Jr,
    tag: "tag:yaml.org,2002:seq",
    resolve(n, e) {
      return vs(n) || e("Expected a sequence for this tag"), n;
    },
    createNode: (n, e, t) => Jr.from(n, e, t)
  }, Oo = {
    identify: (n) => typeof n == "string",
    default: true,
    tag: "tag:yaml.org,2002:str",
    resolve: (n) => n,
    stringify(n, e, t, r) {
      return e = Object.assign({
        actualString: true
      }, e), Ll(n, e, t, r);
    }
  }, Fo = {
    identify: (n) => n == null,
    createNode: () => new Je(null),
    default: true,
    tag: "tag:yaml.org,2002:null",
    test: /^(?:~|[Nn]ull|NULL)?$/,
    resolve: () => new Je(null),
    stringify: ({ source: n }, e) => typeof n == "string" && Fo.test.test(n) ? n : e.options.nullStr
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
  const Rd = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
    resolve: (n) => n.slice(-3).toLowerCase() === "nan" ? NaN : n[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
    stringify: tr
  }, Ld = {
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
  }, Od = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,
    resolve(n) {
      const e = new Je(parseFloat(n)), t = n.indexOf(".");
      return t !== -1 && n[n.length - 1] === "0" && (e.minFractionDigits = n.length - t - 1), e;
    },
    stringify: tr
  }, No = (n) => typeof n == "bigint" || Number.isInteger(n), Nl = (n, e, t, { intAsBigInt: r }) => r ? BigInt(n) : parseInt(n.substring(e), t);
  function Fd(n, e, t) {
    const { value: r } = n;
    return No(r) && r >= 0 ? t + r.toString(e) : tr(n);
  }
  const Nd = {
    identify: (n) => No(n) && n >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^0o[0-7]+$/,
    resolve: (n, e, t) => Nl(n, 2, 8, t),
    stringify: (n) => Fd(n, 8, "0o")
  }, Dd = {
    identify: No,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9]+$/,
    resolve: (n, e, t) => Nl(n, 0, 10, t),
    stringify: tr
  }, Ud = {
    identify: (n) => No(n) && n >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^0x[0-9a-fA-F]+$/,
    resolve: (n, e, t) => Nl(n, 2, 16, t),
    stringify: (n) => Fd(n, 16, "0x")
  }, R0 = [
    Li,
    Oi,
    Oo,
    Fo,
    Fl,
    Nd,
    Dd,
    Ud,
    Rd,
    Ld,
    Od
  ];
  function Kc(n) {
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
      identify: Kc,
      default: true,
      tag: "tag:yaml.org,2002:int",
      test: /^-?(?:0|[1-9][0-9]*)$/,
      resolve: (n, e, { intAsBigInt: t }) => t ? BigInt(n) : parseInt(n, 10),
      stringify: ({ value: n }) => Kc(n) ? n.toString() : JSON.stringify(n)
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
    Li,
    Oi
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
  function Bd(n, e) {
    if (vs(n)) for (let t = 0; t < n.items.length; ++t) {
      let r = n.items[t];
      if (!tn(r)) {
        if (gs(r)) {
          r.items.length > 1 && e("Each pair must have its own sequence indicator");
          const i = r.items[0] || new En(new Je(null));
          if (r.commentBefore && (i.key.commentBefore = i.key.commentBefore ? `${r.commentBefore}
${i.key.commentBefore}` : r.commentBefore), r.comment) {
            const o = i.value ?? i.key;
            o.comment = o.comment ? `${r.comment}
${o.comment}` : r.comment;
          }
          r = i;
        }
        n.items[t] = tn(r) ? r : new En(r);
      }
    }
    else e("Expected a sequence for this tag");
    return n;
  }
  function $d(n, e, t) {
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
    resolve: Bd,
    createNode: $d
  };
  class bi extends Jr {
    constructor() {
      super(), this.add = zn.prototype.add.bind(this), this.delete = zn.prototype.delete.bind(this), this.get = zn.prototype.get.bind(this), this.has = zn.prototype.has.bind(this), this.set = zn.prototype.set.bind(this), this.tag = bi.tag;
    }
    toJSON(e, t) {
      if (!t) return super.toJSON(e);
      const r = /* @__PURE__ */ new Map();
      (t == null ? void 0 : t.onCreate) && t.onCreate(r);
      for (const i of this.items) {
        let o, c;
        if (tn(i) ? (o = Hn(i.key, "", t), c = Hn(i.value, o, t)) : o = Hn(i, "", t), r.has(o)) throw new Error("Ordered maps must not include duplicate keys");
        r.set(o, c);
      }
      return r;
    }
    static from(e, t, r) {
      const i = $d(e, t, r), o = new this();
      return o.items = i.items, o;
    }
  }
  bi.tag = "tag:yaml.org,2002:omap";
  const Bl = {
    collection: "seq",
    identify: (n) => n instanceof Map,
    nodeClass: bi,
    default: false,
    tag: "tag:yaml.org,2002:omap",
    resolve(n, e) {
      const t = Bd(n, e), r = [];
      for (const { key: i } of t.items) $t(i) && (r.includes(i.value) ? e(`Ordered maps must not include duplicate keys: ${i.value}`) : r.push(i.value));
      return Object.assign(new bi(), t);
    },
    createNode: (n, e, t) => bi.from(n, e, t)
  };
  function Wd({ value: n, source: e }, t) {
    return e && (n ? zd : Hd).test.test(e) ? e : n ? t.options.trueStr : t.options.falseStr;
  }
  const zd = {
    identify: (n) => n === true,
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,
    resolve: () => new Je(true),
    stringify: Wd
  }, Hd = {
    identify: (n) => n === false,
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,
    resolve: () => new Je(false),
    stringify: Wd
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
  function Do(n, e, t, { intAsBigInt: r }) {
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
    resolve: (n, e, t) => Do(n, 2, 2, t),
    stringify: (n) => $l(n, 2, "0b")
  }, $0 = {
    identify: ys,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^[-+]?0[0-7_]+$/,
    resolve: (n, e, t) => Do(n, 1, 8, t),
    stringify: (n) => $l(n, 8, "0")
  }, W0 = {
    identify: ys,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9][0-9_]*$/,
    resolve: (n, e, t) => Do(n, 0, 10, t),
    stringify: tr
  }, z0 = {
    identify: ys,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^[-+]?0x[0-9a-fA-F_]+$/,
    resolve: (n, e, t) => Do(n, 2, 16, t),
    stringify: (n) => $l(n, 16, "0x")
  };
  class _i extends zn {
    constructor(e) {
      super(e), this.tag = _i.tag;
    }
    add(e) {
      let t;
      tn(e) ? t = e : e && typeof e == "object" && "key" in e && "value" in e && e.value === null ? t = new En(e.key, null) : t = new En(e, null), Xr(this.items, t.key) || this.items.push(t);
    }
    get(e, t) {
      const r = Xr(this.items, e);
      return !t && tn(r) ? $t(r.key) ? r.key.value : r.key : r;
    }
    set(e, t) {
      if (typeof t != "boolean") throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof t}`);
      const r = Xr(this.items, e);
      r && !t ? this.items.splice(this.items.indexOf(r), 1) : !r && t && this.items.push(new En(e));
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
  _i.tag = "tag:yaml.org,2002:set";
  const Wl = {
    collection: "map",
    identify: (n) => n instanceof Set,
    nodeClass: _i,
    default: false,
    tag: "tag:yaml.org,2002:set",
    createNode: (n, e, t) => _i.from(n, e, t),
    resolve(n, e) {
      if (gs(n)) {
        if (n.hasAllNullValues(true)) return Object.assign(new _i(), n);
        e("Set items must all have null values");
      } else e("Expected a mapping for this tag");
      return n;
    }
  };
  function zl(n, e) {
    const t = n[0], r = t === "-" || t === "+" ? n.substring(1) : n, i = (c) => e ? BigInt(c) : Number(c), o = r.replace(/_/g, "").split(":").reduce((c, d) => c * i(60) + i(d), i(0));
    return t === "-" ? i(-1) * o : o;
  }
  function Vd(n) {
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
  const Yd = {
    identify: (n) => typeof n == "bigint" || Number.isInteger(n),
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "TIME",
    test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,
    resolve: (n, e, { intAsBigInt: t }) => zl(n, t),
    stringify: Vd
  }, jd = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "TIME",
    test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,
    resolve: (n) => zl(n, false),
    stringify: Vd
  }, Uo = {
    identify: (n) => n instanceof Date,
    default: true,
    tag: "tag:yaml.org,2002:timestamp",
    test: RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),
    resolve(n) {
      const e = n.match(Uo.test);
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
  }, Jc = [
    Li,
    Oi,
    Oo,
    Fo,
    zd,
    Hd,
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
    Yd,
    jd,
    Uo
  ], Zc = /* @__PURE__ */ new Map([
    [
      "core",
      R0
    ],
    [
      "failsafe",
      [
        Li,
        Oi,
        Oo
      ]
    ],
    [
      "json",
      F0
    ],
    [
      "yaml11",
      Jc
    ],
    [
      "yaml-1.1",
      Jc
    ]
  ]), Qc = {
    binary: Dl,
    bool: Fl,
    float: Od,
    floatExp: Ld,
    floatNaN: Rd,
    floatTime: jd,
    int: Dd,
    intHex: Ud,
    intOct: Nd,
    intTime: Yd,
    map: Li,
    merge: vr,
    null: Fo,
    omap: Bl,
    pairs: Ul,
    seq: Oi,
    set: Wl,
    timestamp: Uo
  }, H0 = {
    "tag:yaml.org,2002:binary": Dl,
    "tag:yaml.org,2002:merge": vr,
    "tag:yaml.org,2002:omap": Bl,
    "tag:yaml.org,2002:pairs": Ul,
    "tag:yaml.org,2002:set": Wl,
    "tag:yaml.org,2002:timestamp": Uo
  };
  function Sa(n, e, t) {
    const r = Zc.get(e);
    if (r && !n) return t && !r.includes(vr) ? r.concat(vr) : r.slice();
    let i = r;
    if (!i) if (Array.isArray(n)) i = [];
    else {
      const o = Array.from(Zc.keys()).filter((c) => c !== "yaml11").map((c) => JSON.stringify(c)).join(", ");
      throw new Error(`Unknown schema "${e}"; use one of ${o} or define customTags array`);
    }
    if (Array.isArray(n)) for (const o of n) i = i.concat(o);
    else typeof n == "function" && (i = n(i.slice()));
    return t && (i = i.concat(vr)), i.reduce((o, c) => {
      const d = typeof c == "string" ? Qc[c] : c;
      if (!d) {
        const h = JSON.stringify(c), f = Object.keys(Qc).map((b) => JSON.stringify(b)).join(", ");
        throw new Error(`Unknown custom tag ${h}; use one of ${f}`);
      }
      return o.includes(d) || o.push(d), o;
    }, []);
  }
  const V0 = (n, e) => n.key < e.key ? -1 : n.key > e.key ? 1 : 0;
  class Hl {
    constructor({ compat: e, customTags: t, merge: r, resolveKnownTags: i, schema: o, sortMapEntries: c, toStringDefaults: d }) {
      this.compat = Array.isArray(e) ? Sa(e, "compat") : e ? Sa(null, e) : null, this.name = typeof o == "string" && o || "core", this.knownTags = i ? H0 : {}, this.tags = Sa(t, this.name, r), this.toStringOptions = d ?? null, Object.defineProperty(this, Rr, {
        value: Li
      }), Object.defineProperty(this, or, {
        value: Oo
      }), Object.defineProperty(this, Ci, {
        value: Oi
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
    const i = Ed(n, e), { commentString: o } = i.options;
    if (n.commentBefore) {
      t.length !== 1 && t.unshift("");
      const h = o(n.commentBefore);
      t.unshift(dr(h, ""));
    }
    let c = false, d = null;
    if (n.contents) {
      if (en(n.contents)) {
        if (n.contents.spaceBefore && r && t.push(""), n.contents.commentBefore) {
          const b = o(n.contents.commentBefore);
          t.push(dr(b, ""));
        }
        i.forceBlockIndent = !!n.comment, d = n.contents.comment;
      }
      const h = d ? void 0 : () => c = true;
      let f = Ei(n.contents, i, () => d = null, h);
      d && (f += qr(f, "", o(d))), (f[0] === "|" || f[0] === ">") && t[t.length - 1] === "---" ? t[t.length - 1] = `--- ${f}` : t.push(f);
    } else t.push(Ei(n.contents, i));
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
        value: sl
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
          value: sl
        }
      });
      return e.commentBefore = this.commentBefore, e.comment = this.comment, e.errors = this.errors.slice(), e.warnings = this.warnings.slice(), e.options = Object.assign({}, this.options), this.directives && (e.directives = this.directives.clone()), e.schema = this.schema.clone(), e.contents = en(this.contents) ? this.contents.clone(e.schema) : this.contents, this.range && (e.range = this.range.slice()), e;
    }
    add(e) {
      ai(this.contents) && this.contents.add(e);
    }
    addIn(e, t) {
      ai(this.contents) && this.contents.addIn(e, t);
    }
    createAlias(e, t) {
      if (!e.anchor) {
        const r = _d(this);
        e.anchor = !t || r.has(t) ? Sd(t || "a", r) : t;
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
      return d && Zt(w) && (w.flow = true), g(), w;
    }
    createPair(e, t, r = {}) {
      const i = this.createNode(e, null, r), o = this.createNode(t, null, r);
      return new En(i, o);
    }
    delete(e) {
      return ai(this.contents) ? this.contents.delete(e) : false;
    }
    deleteIn(e) {
      return ji(e) ? this.contents == null ? false : (this.contents = null, true) : ai(this.contents) ? this.contents.deleteIn(e) : false;
    }
    get(e, t) {
      return Zt(this.contents) ? this.contents.get(e, t) : void 0;
    }
    getIn(e, t) {
      return ji(e) ? !t && $t(this.contents) ? this.contents.value : this.contents : Zt(this.contents) ? this.contents.getIn(e, t) : void 0;
    }
    has(e) {
      return Zt(this.contents) ? this.contents.has(e) : false;
    }
    hasIn(e) {
      return ji(e) ? this.contents !== void 0 : Zt(this.contents) ? this.contents.hasIn(e) : false;
    }
    set(e, t) {
      this.contents == null ? this.contents = ko(this.schema, [
        e
      ], t) : ai(this.contents) && this.contents.set(e, t);
    }
    setIn(e, t) {
      ji(e) ? this.contents = t : this.contents == null ? this.contents = ko(this.schema, Array.from(e), t) : ai(this.contents) && this.contents.setIn(e, t);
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
    if (Zt(n)) return true;
    throw new Error("Expected a YAML collection as document contents");
  }
  class qd extends Error {
    constructor(e, t, r, i) {
      super(), this.name = e, this.code = r, this.message = i, this.pos = t;
    }
  }
  class qi extends qd {
    constructor(e, t, r) {
      super("YAMLParseError", e, t, r);
    }
  }
  class j0 extends qd {
    constructor(e, t, r) {
      super("YAMLWarning", e, t, r);
    }
  }
  const eu = (n, e) => (t) => {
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
  function Ai(n, { flow: e, indicator: t, next: r, offset: i, onError: o, parentIndent: c, startOnNewline: d }) {
    let h = false, f = d, b = d, v = "", g = "", S = false, k = false, w = null, T = null, L = null, A = null, B = null, x = null, R = null;
    for (const $ of n) switch (k && ($.type !== "space" && $.type !== "newline" && $.type !== "comma" && o($.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), k = false), w && (f && $.type !== "comment" && $.type !== "newline" && o(w, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), w = null), $.type) {
      case "space":
        !e && (t !== "doc-start" || (r == null ? void 0 : r.type) !== "flow-collection") && $.source.includes("	") && (w = $), b = true;
        break;
      case "comment": {
        b || o($, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
        const le = $.source.substring(1) || " ";
        v ? v += g + le : v = le, g = "", f = false;
        break;
      }
      case "newline":
        f ? v ? v += $.source : (!x || t !== "seq-item-ind") && (h = true) : g += $.source, f = true, S = true, (T || L) && (A = $), b = true;
        break;
      case "anchor":
        T && o($, "MULTIPLE_ANCHORS", "A node can have at most one anchor"), $.source.endsWith(":") && o($.offset + $.source.length - 1, "BAD_ALIAS", "Anchor ending in : is ambiguous", true), T = $, R ?? (R = $.offset), f = false, b = false, k = true;
        break;
      case "tag": {
        L && o($, "MULTIPLE_TAGS", "A node can have at most one tag"), L = $, R ?? (R = $.offset), f = false, b = false, k = true;
        break;
      }
      case t:
        (T || L) && o($, "BAD_PROP_ORDER", `Anchors and tags must be after the ${$.source} indicator`), x && o($, "UNEXPECTED_TOKEN", `Unexpected ${$.source} in ${e ?? "collection"}`), x = $, f = t === "seq-item-ind" || t === "explicit-key-ind", b = false;
        break;
      case "comma":
        if (e) {
          B && o($, "UNEXPECTED_TOKEN", `Unexpected , in ${e}`), B = $, f = false, b = false;
          break;
        }
      default:
        o($, "UNEXPECTED_TOKEN", `Unexpected ${$.type} token`), f = false, b = false;
    }
    const O = n[n.length - 1], W = O ? O.offset + O.source.length : i;
    return k && r && r.type !== "space" && r.type !== "newline" && r.type !== "comma" && (r.type !== "scalar" || r.source !== "") && o(r.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), w && (f && w.indent <= c || (r == null ? void 0 : r.type) === "block-map" || (r == null ? void 0 : r.type) === "block-seq") && o(w, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), {
      comma: B,
      found: x,
      spaceBefore: h,
      comment: v,
      hasNewline: S,
      anchor: T,
      tag: L,
      newlineAfterProp: A,
      end: W,
      start: R ?? W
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
  function cl(n, e, t) {
    if ((e == null ? void 0 : e.type) === "flow-collection") {
      const r = e.end[0];
      r.indent === n && (r.source === "]" || r.source === "}") && us(e) && t(r, "BAD_INDENT", "Flow end indicator should be more indented than parent", true);
    }
  }
  function Xd(n, e, t) {
    const { uniqueKeys: r } = n.options;
    if (r === false) return false;
    const i = typeof r == "function" ? r : (o, c) => o === c || $t(o) && $t(c) && o.value === c.value;
    return e.some((o) => i(o.key, t));
  }
  const tu = "All mapping items must start at the same column";
  function q0({ composeNode: n, composeEmptyNode: e }, t, r, i, o) {
    var _a2;
    const c = (o == null ? void 0 : o.nodeClass) ?? zn, d = new c(t.schema);
    t.atRoot && (t.atRoot = false);
    let h = r.offset, f = null;
    for (const b of r.items) {
      const { start: v, key: g, sep: S, value: k } = b, w = Ai(v, {
        indicator: "explicit-key-ind",
        next: g ?? (S == null ? void 0 : S[0]),
        offset: h,
        onError: i,
        parentIndent: r.indent,
        startOnNewline: true
      }), T = !w.found;
      if (T) {
        if (g && (g.type === "block-seq" ? i(h, "BLOCK_AS_IMPLICIT_KEY", "A block sequence may not be used as an implicit map key") : "indent" in g && g.indent !== r.indent && i(h, "BAD_INDENT", tu)), !w.anchor && !w.tag && !S) {
          f = w.end, w.comment && (d.comment ? d.comment += `
` + w.comment : d.comment = w.comment);
          continue;
        }
        (w.newlineAfterProp || us(g)) && i(g ?? v[v.length - 1], "MULTILINE_IMPLICIT_KEY", "Implicit keys need to be on a single line");
      } else ((_a2 = w.found) == null ? void 0 : _a2.indent) !== r.indent && i(h, "BAD_INDENT", tu);
      t.atKey = true;
      const L = w.end, A = g ? n(t, g, w, i) : e(t, L, v, null, w, i);
      t.schema.compat && cl(r.indent, g, i), t.atKey = false, Xd(t, d.items, A) && i(L, "DUPLICATE_KEY", "Map keys must be unique");
      const B = Ai(S ?? [], {
        indicator: "map-value-ind",
        next: k,
        offset: A.range[2],
        onError: i,
        parentIndent: r.indent,
        startOnNewline: !g || g.type === "block-scalar"
      });
      if (h = B.end, B.found) {
        T && ((k == null ? void 0 : k.type) === "block-map" && !B.hasNewline && i(h, "BLOCK_AS_IMPLICIT_KEY", "Nested mappings are not allowed in compact mappings"), t.options.strict && w.start < B.found.offset - 1024 && i(A.range, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));
        const x = k ? n(t, k, B, i) : e(t, h, S, null, B, i);
        t.schema.compat && cl(r.indent, k, i), h = x.range[2];
        const R = new En(A, x);
        t.options.keepSourceTokens && (R.srcToken = b), d.items.push(R);
      } else {
        T && i(A.range, "MISSING_CHAR", "Implicit map keys need to be followed by map values"), B.comment && (A.comment ? A.comment += `
` + B.comment : A.comment = B.comment);
        const x = new En(A);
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
      const g = Ai(b, {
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
      t.schema.compat && cl(r.indent, v, i), h = S.range[2], d.items.push(S);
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
  const ka = "Block collections are not allowed within flow collections", xa = (n) => n && (n.type === "block-map" || n.type === "block-seq");
  function G0({ composeNode: n, composeEmptyNode: e }, t, r, i, o) {
    var _a2;
    const c = r.start.source === "{", d = c ? "flow map" : "flow sequence", h = (o == null ? void 0 : o.nodeClass) ?? (c ? zn : Jr), f = new h(t.schema);
    f.flow = true;
    const b = t.atRoot;
    b && (t.atRoot = false), t.atKey && (t.atKey = false);
    let v = r.offset + r.start.source.length;
    for (let T = 0; T < r.items.length; ++T) {
      const L = r.items[T], { start: A, key: B, sep: x, value: R } = L, O = Ai(A, {
        flow: d,
        indicator: "explicit-key-ind",
        next: B ?? (x == null ? void 0 : x[0]),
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
        !c && t.options.strict && us(B) && i(B, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
      }
      if (T === 0) O.comma && i(O.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${d}`);
      else if (O.comma || i(O.start, "MISSING_CHAR", `Missing , between ${d} items`), O.comment) {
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
          tn($) && ($ = $.value ?? $.key), $.comment ? $.comment += `
` + W : $.comment = W, O.comment = O.comment.substring(W.length + 1);
        }
      }
      if (!c && !x && !O.found) {
        const W = R ? n(t, R, O, i) : e(t, O.end, x, null, O, i);
        f.items.push(W), v = W.range[2], xa(R) && i(W.range, "BLOCK_IN_FLOW", ka);
      } else {
        t.atKey = true;
        const W = O.end, $ = B ? n(t, B, O, i) : e(t, W, A, null, O, i);
        xa(B) && i($.range, "BLOCK_IN_FLOW", ka), t.atKey = false;
        const le = Ai(x ?? [], {
          flow: d,
          indicator: "map-value-ind",
          next: R,
          offset: $.range[2],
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
        const he = R ? n(t, R, le, i) : le.found ? e(t, le.end, x, null, le, i) : null;
        he ? xa(R) && i(he.range, "BLOCK_IN_FLOW", ka) : le.comment && ($.comment ? $.comment += `
` + le.comment : $.comment = le.comment);
        const Se = new En($, he);
        if (t.options.keepSourceTokens && (Se.srcToken = L), c) {
          const Q = f;
          Xd(t, Q.items, $) && i(W, "DUPLICATE_KEY", "Map keys must be unique"), Q.items.push(Se);
        } else {
          const Q = new zn(t.schema);
          Q.flow = true, Q.items.push(Se);
          const ce = (he ?? $).range;
          Q.range = [
            $.range[0],
            ce[1],
            ce[2]
          ], f.items.push(Q);
        }
        v = he ? he.range[2] : le.end;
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
  function Ta(n, e, t, r, i, o) {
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
    if (!o || !c || c === "!" || c === zn.tagName && d === "map" || c === Jr.tagName && d === "seq") return Ta(n, e, t, i, c);
    let h = e.schema.tags.find((g) => g.tag === c && g.collection === d);
    if (!h) {
      const g = e.schema.knownTags[c];
      if ((g == null ? void 0 : g.collection) === d) e.schema.tags.push(Object.assign({}, g, {
        default: false
      })), h = g;
      else return g ? i(o, "BAD_COLLECTION_TYPE", `${g.tag} used for ${d} collection, but expects ${g.collection ?? "scalar"}`, true) : i(o, "TAG_RESOLVE_FAILED", `Unresolved tag: ${c}`, true), Ta(n, e, t, i, c);
    }
    const f = Ta(n, e, t, i, c, h), b = ((_a2 = h.resolve) == null ? void 0 : _a2.call(h, f, (g) => i(o, "TAG_RESOLVE_FAILED", g), e.options)) ?? f, v = en(b) ? b : new Je(b);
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
    return t && e(0, "BAD_SCALAR_START", `Plain value cannot start with ${t}`), Gd(n);
  }
  function nw(n, e) {
    return (n[n.length - 1] !== "'" || n.length === 1) && e(n.length, "MISSING_CHAR", "Missing closing 'quote"), Gd(n.slice(1, -1)).replace(/''/g, "'");
  }
  function Gd(n) {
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
  function Kd(n, e, t, r) {
    const { value: i, type: o, comment: c, range: d } = e.type === "block-scalar" ? J0(n, e, r) : ew(e, n.options.strict, r), h = t ? n.directives.tagName(t.source, (v) => r(t, "TAG_RESOLVE_FAILED", v)) : null;
    let f;
    n.options.stringKeys && n.atKey ? f = n.schema[or] : h ? f = aw(n.schema, i, h, t, r) : e.type === "scalar" ? f = lw(n, i, e, r) : f = n.schema[or];
    let b;
    try {
      const v = f.resolve(i, (g) => r(t ?? e, "TAG_RESOLVE_FAILED", g), n.options);
      b = $t(v) ? v : new Je(v);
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
    composeNode: Jd,
    composeEmptyNode: Vl
  };
  function Jd(n, e, t, r) {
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
        f = Kd(n, e, h, r), d && (f.anchor = d.source.substring(1));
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
    return f ?? (f = Vl(n, e.offset, void 0, null, t, r)), d && f.anchor === "" && r(d, "BAD_ALIAS", "Anchor cannot be an empty string"), i && n.options.stringKeys && (!$t(f) || typeof f.value != "string" || f.tag && f.tag !== "tag:yaml.org,2002:str") && r(h ?? e, "NON_STRING_KEY", "With stringKeys, all keys must be strings"), o && (f.spaceBefore = true), c && (e.type === "scalar" && e.source === "" ? f.comment = c : f.commentBefore = c), n.options.keepSourceTokens && b && (f.srcToken = e), f;
  }
  function Vl(n, e, t, r, { spaceBefore: i, comment: o, anchor: c, tag: d, end: h }, f) {
    const b = {
      type: "scalar",
      offset: cw(e, t, r),
      indent: -1,
      source: ""
    }, v = Kd(n, b, d, f);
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
    }, b = Ai(r, {
      indicator: "doc-start",
      next: i ?? (o == null ? void 0 : o[0]),
      offset: t,
      onError: c,
      parentIndent: 0,
      startOnNewline: true
    });
    b.found && (h.directives.docStart = true, i && (i.type === "block-map" || i.type === "block-seq") && !b.hasNewline && c(b.end, "MISSING_CHAR", "Block collection cannot start on same line with directives-end marker")), h.contents = i ? Jd(f, i, b, c) : Vl(f, b.end, r, null, b, c);
    const v = h.contents.range[2], g = bs(o, v, false, c);
    return g.comment && (h.comment = g.comment), h.range = [
      t,
      v,
      g.offset
    ], h;
  }
  function zi(n) {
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
  function nu(n) {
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
        const c = zi(t);
        o ? this.warnings.push(new j0(c, r, i)) : this.errors.push(new qi(c, r, i));
      }, this.directives = new xn({
        version: e.version || "1.2"
      }), this.options = e;
    }
    decorate(e, t) {
      const { comment: r, afterEmptyLine: i } = nu(this.prelude);
      if (r) {
        const o = e.contents;
        if (t) e.comment = e.comment ? `${e.comment}
${r}` : r;
        else if (i || e.directives.docStart || !o) e.commentBefore = r;
        else if (Zt(o) && !o.flow && o.items.length > 0) {
          let c = o.items[0];
          tn(c) && (c = c.key);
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
        comment: nu(this.prelude).comment,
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
            const o = zi(e);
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
          const t = e.source ? `${e.message}: ${JSON.stringify(e.source)}` : e.message, r = new qi(zi(e), "UNEXPECTED_TOKEN", t);
          this.atDirectives || !this.doc ? this.errors.push(r) : this.doc.errors.push(r);
          break;
        }
        case "doc-end": {
          if (!this.doc) {
            const r = "Unexpected doc-end without preceding document";
            this.errors.push(new qi(zi(e), "UNEXPECTED_TOKEN", r));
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
          this.errors.push(new qi(zi(e), "UNEXPECTED_TOKEN", `Unsupported token ${e.type}`));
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
  const Zd = "\uFEFF", Qd = "", ef = "", ul = "";
  function pw(n) {
    switch (n) {
      case Zd:
        return "byte-order-mark";
      case Qd:
        return "doc-mode";
      case ef:
        return "flow-error-end";
      case ul:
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
  const ru = new Set("0123456789ABCDEFabcdef"), mw = new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"), zs = new Set(",[]{}"), gw = new Set(` ,[]{}
\r	`), Ea = (n) => !n || gw.has(n);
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
      if (e[0] === Zd && (yield* this.pushCount(1), e = e.substring(1)), e[0] === "%") {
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
      return yield Qd, yield* this.parseLineStart();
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
          return yield* this.pushUntil(Ea), "doc";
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
      if ((r !== -1 && r < this.indentNext && i[0] !== "#" || r === 0 && (i.startsWith("---") || i.startsWith("...")) && Gn(i[3])) && !(r === this.indentNext - 1 && this.flowLevel === 1 && (i[0] === "]" || i[0] === "}"))) return this.flowLevel = 0, yield ef, yield* this.parseLineStart();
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
          return yield* this.pushUntil(Ea), "flow";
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
      return yield ul, yield* this.pushToIndex(e + 1, true), yield* this.parseLineStart();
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
      return !i && !this.atEnd ? this.setNext("plain-scalar") : (yield ul, yield* this.pushToIndex(t + 1, true), e ? "flow" : "doc");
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
          return (yield* this.pushUntil(Ea)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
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
        else if (t === "%" && ru.has(this.buffer[e + 1]) && ru.has(this.buffer[e + 2])) t = this.buffer[e += 3];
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
  function iu(n) {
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
  function tf(n) {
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
  function su(n) {
    if (n.start.type === "flow-seq-start") for (const e of n.items) e.sep && !e.value && !Pr(e.start, "explicit-key-ind") && !Pr(e.sep, "map-value-ind") && (e.key && (e.value = e.key), delete e.key, tf(e.value) ? e.value.end ? Array.prototype.push.apply(e.value.end, e.sep) : e.value.end = e.sep : Array.prototype.push.apply(e.start, e.sep), delete e.sep);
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
        switch (t.type === "block-scalar" ? t.indent = "indent" in r ? r.indent : 0 : t.type === "flow-collection" && r.type === "document" && (t.indent = 0), t.type === "flow-collection" && su(t), r.type) {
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
          i && !i.sep && !i.value && i.start.length > 0 && iu(i.start) === -1 && (t.indent === 0 || i.start.every((o) => o.type !== "comment" || o.indent < t.indent)) && (r.type === "document" ? r.end = i.start : r.items.push({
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
          iu(e.start) !== -1 ? (yield* this.pop(), yield* this.step()) : e.start.push(this.sourceToken);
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
            else if (tf(t.key) && !Pr(t.sep, "newline")) {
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
          su(e);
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
      c.errors.push(new qi(d.range.slice(0, 2), "MULTIPLE_DOCS", "Source contains multiple documents; please use YAML.parseAllDocuments()"));
      break;
    }
    return r && t && (c.errors.forEach(eu(n, t)), c.warnings.forEach(eu(n, t))), c;
  }
  function Si(n, e, t) {
    let r;
    const i = _w(n, t);
    if (!i) return null;
    if (i.warnings.forEach((o) => Ad(i.options.logLevel, o)), i.errors.length > 0) {
      if (i.options.logLevel !== "silent") throw i.errors[0];
      i.errors = [];
    }
    return i.toJS(Object.assign({
      reviver: r
    }, t));
  }
  function dl(n, e, t) {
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
      const B = new Uint8Array(46 + w.length), x = new DataView(B.buffer);
      x.setUint32(0, 33639248, true), x.setUint16(4, 20, true), x.setUint16(6, 20, true), x.setUint16(8, 2048, true), x.setUint16(10, 0, true), x.setUint16(12, r, true), x.setUint16(14, i, true), x.setUint32(16, T, true), x.setUint32(20, k.length, true), x.setUint32(24, k.length, true), x.setUint16(28, w.length, true), x.setUint32(42, d, true), B.set(w, 46), o.push(L, k), c.push(B), d += L.length + k.length;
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
  const nf = (n) => n.length > 4 && n[0] === 80 && n[1] === 75 && n[2] === 3 && n[3] === 4;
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
  const rf = "MICROPOLIS-GAME.yml", sf = "city.cty", of = "city.mop", af = 27120, Pw = `# MICROPOLIS-GAME.yml: a Micropolis game, saved with everything about how it was being played.
# It is an instance of the micropolis-game skill (skills/micropolis-game in MicropolisCore): the
# city is city.cty, the standard SimCity file any SimCity plays; city.mop adds each tile's tile
# set. Recorded play, snapshots and the journal go in the folders this file names.
`, Mw = (n) => Pw + dl(n, {
    lineWidth: 100
  });
  function Cw(n, e, t = []) {
    const r = new TextEncoder();
    return [
      [
        rf,
        r.encode(Mw(n))
      ],
      [
        sf,
        e.slice(0, af)
      ],
      [
        of,
        e
      ],
      ...t
    ];
  }
  const Aa = (n, e, t = []) => Tw(Cw(n, e, t));
  async function Pa(n) {
    var _a2, _b2;
    if (!nf(n)) return {
      game: null,
      city: n,
      files: /* @__PURE__ */ new Map()
    };
    const e = await Aw(n), t = e.get(rf), r = t ? Si(new TextDecoder().decode(t)) : null, i = e.get(((_a2 = r == null ? void 0 : r.city) == null ? void 0 : _a2.tiles) ?? of) ?? e.get(((_b2 = r == null ? void 0 : r.city) == null ? void 0 : _b2.file) ?? sf) ?? null;
    return {
      game: r,
      city: i,
      files: e
    };
  }
  const Ma = (n) => `${n.trim().replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "city"}.micropolis.zip`, to = [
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
  ], Bo = (n) => to.find((e) => e.id === n) ?? null;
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
  function ou(n) {
    const e = parseInt(n.slice(1), 16), t = e >> 16 & 255, r = e >> 8 & 255, i = e & 255;
    return (255 << 24 | i << 16 | r << 8 | t) >>> 0;
  }
  const fl = "micropolis-map-overlay";
  function Lw() {
    var _a2, _b2;
    try {
      return ((_b2 = Bo((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(fl))) == null ? void 0 : _b2.id) ?? "";
    } catch {
      return "";
    }
  }
  const Kn = Ct({
    id: Lw()
  });
  function Xi(n) {
    var _a2;
    Kn.id = ((_a2 = Bo(n)) == null ? void 0 : _a2.id) ?? "";
    try {
      Kn.id ? localStorage.setItem(fl, Kn.id) : localStorage.removeItem(fl);
    } catch {
    }
  }
  const Ow = "Micropolis City - Don Hopkins' Web Edition";
  function au(n, e = crypto.randomUUID(), t) {
    var _a2;
    const r = G, i = (_a2 = r.simulator) == null ? void 0 : _a2.micropolis, o = r.mapCamera, c = {
      ...o ? {
        view: {
          panX: Ca(o.panX),
          panY: Ca(o.panY),
          zoom: Ca(o.zoom, 4)
        }
      } : {},
      tool: Lt.activeToolId,
      speed: r.speedId,
      paused: r.simPaused,
      tile_set: r.tileSet,
      overlay: Kn.id || void 0,
      panels: JSON.parse(iy()),
      tool_palette: {
        shown: qt.shown,
        width: qt.width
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
  const Ca = (n, e = 2) => Math.round(n * 10 ** e) / 10 ** e;
  function Fw(n) {
    const e = n.ui ?? {}, t = G.simulator;
    if (e.panels) try {
      sy(JSON.stringify(e.panels));
    } catch {
    }
    e.tool_palette && (e.tool_palette.shown !== qt.shown && Gs(), ui(e.tool_palette.width ?? null)), typeof e.tile_set == "number" && t && (t.setTileSet(e.tile_set), vl(e.tile_set)), e.overlay !== void 0 && Xi(e.overlay ?? ""), e.tool && Lt.setActiveTool(e.tool), e.speed && Mi(e.speed).id === e.speed && Bt.dispatch(`sim.speed.${e.speed}`, {
      source: "panel"
    }), typeof e.paused == "boolean" && t && t.setPaused(e.paused), e.view && G.setMapCamera(e.view);
  }
  var Nw = ee('<li class="svelte-1m9rd6u"><button type="button" role="option" title="Click to see it; double-click to load it"><span class="city-name svelte-1m9rd6u"> </span> <span class="facts svelte-1m9rd6u"> </span></button></li>'), Dw = ee("<dt>Score</dt><dd> </dd>", 1), Uw = ee("<dt>Level</dt><dd> </dd>", 1), Bw = ee("<dt>Speed</dt><dd> </dd>", 1), $w = ee("<dt>Tile set</dt><dd> </dd>", 1), Ww = ee("<dt>Overlay</dt><dd> </dd>", 1), zw = ee("<dt>Messages</dt><dd> </dd>", 1), Hw = ee("<!> <!> <!> <!> <!> <!>", 1), Vw = ee('<div class="detail svelte-1m9rd6u"><dl class="rows"><dt>Saved</dt> <dd> </dd> <!></dl> <div class="buttons svelte-1m9rd6u"><button type="button" class="primary svelte-1m9rd6u">Load</button> <button type="button" class="svelte-1m9rd6u">Overwrite</button> <button type="button" class="svelte-1m9rd6u">Download</button> <button type="button" class="danger svelte-1m9rd6u">Delete</button></div></div>'), Yw = ee('<ul class="saved svelte-1m9rd6u" role="listbox" aria-label="Saved games"></ul> <!>', 1), jw = ee('<p class="none">No games saved yet.</p>'), qw = ee("<option> </option>"), Xw = ee("<option> </option>"), Gw = ee('<option>Load scenario or city\u2026</option><optgroup label="Scenarios"></optgroup><hr/><optgroup label="Cities"></optgroup>', 1), Kw = ee('<p class="note svelte-1m9rd6u" role="status"> </p>'), Jw = ee('<div data-panel-body="city"><section class="group"><h3 class="group-title">This city</h3> <div class="indent stack svelte-1m9rd6u"><label class="name-row svelte-1m9rd6u"><span>Name:</span> <input type="text" class="svelte-1m9rd6u"/></label> <div class="buttons svelte-1m9rd6u"><button type="button" class="primary svelte-1m9rd6u" title="Save the game in this browser, as a new saved game">Save in browser</button> <button type="button" title="The city as a standard .cty file, which any SimCity plays" class="svelte-1m9rd6u">Download City</button> <button type="button" title="The whole game as a zip: the city, the panels, the view and the rest, as you have it now" class="svelte-1m9rd6u">Download Game</button> <button type="button" class="svelte-1m9rd6u">Open file\u2026</button></div> <input type="file" accept=".cty,.mop,.zip,application/zip,application/octet-stream" hidden=""/></div></section> <section class="group"><h3 class="group-title">Saved in this browser</h3> <!></section> <section class="group"><h3 class="group-title">Start over</h3> <div class="indent stack svelte-1m9rd6u"><select aria-label="Load scenario or city" class="svelte-1m9rd6u"><!></select> <button type="button" class="svelte-1m9rd6u">New random city</button></div></section> <!></div>');
  function Zw(n, e) {
    Et(e, true);
    let t = q(Ct([])), r = q(""), i = q(null), o = q(null), c = q("");
    const d = () => G.attachedSimulator, h = se(() => {
      var _a2;
      return (((_a2 = d()) == null ? void 0 : _a2.cityFileNames) ?? []).map((K) => {
        const ve = K.split("/").pop().replace(/\.cty$/, ""), Z = ve.startsWith("scenario_"), Ge = ve.replace(/^scenario_/, "").replace(/_/g, " ").replace(/\b\w/g, (Ze) => Ze.toUpperCase());
        return {
          path: K,
          name: Ge,
          scenario: Z
        };
      }).sort((K, ve) => Number(ve.scenario) - Number(K.scenario) || K.name.localeCompare(ve.name));
    }), f = se(() => a(h).filter((K) => K.scenario)), b = se(() => a(h).filter((K) => !K.scenario));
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
    function g(K, ve) {
      const Z = d();
      Z && (ve && Z.micropolis && Z.micropolis.setCityName(ve), Z.syncMapViews(), Z.render(), G.syncFromEngine(), G.poke.bumpMap(), M(r, G.cityName || a(r), true), M(i, `Loaded ${K}.`));
    }
    let S = null;
    const k = () => a(r).trim() || G.cityName || "My City";
    function w() {
      const K = k(), ve = au(K, S == null ? void 0 : S.id, S);
      return S = ve, ve;
    }
    function T(K, ve) {
      const Z = new Set(a(t).filter((et) => et.id !== ve).map((et) => et.name.toLowerCase()));
      if (!Z.has(K.toLowerCase())) return K;
      const Ge = K.replace(/\s+\d+$/, "");
      let Ze = 2;
      for (; Z.has(`${Ge} ${Ze}`.toLowerCase()); ) Ze++;
      return `${Ge} ${Ze}`;
    }
    async function L(K) {
      const ve = d();
      if (!(ve == null ? void 0 : ve.micropolis) || !ve.micropolisengine) return;
      const Z = ve.micropolis, Ge = K ? K.name : T(k()), Ze = {
        ...w(),
        name: Ge
      }, et = await u0({
        ...K ? {
          id: K.id
        } : {},
        name: Ge,
        year: G.cityYear,
        month: G.cityMonth,
        population: Number(Z.cityPop),
        funds: Number(Z.totalFunds),
        bytes: Aa(Ze, Js(ve.micropolisengine, Z))
      });
      M(i, K ? `Saved over ${Ge}.` : `Saved ${Ge} in this browser.`, true), await v(), await O(et.id);
    }
    const A = () => L();
    let B = q(null), x = q(null);
    const R = se(() => a(t).find((K) => K.id === a(B)) ?? null);
    async function O(K) {
      M(B, K, true), M(x, null);
      const ve = await ba(K);
      !ve || a(B) !== K || M(x, ve.game ? Si(ve.game) : (await Pa(ve.bytes)).game, true);
    }
    async function W() {
      var _a2;
      if (!a(B)) return;
      const K = (_a2 = a(R)) == null ? void 0 : _a2.name;
      await d0(a(B)), M(B, null), M(x, null), await v(), M(i, `Deleted ${K}.`);
    }
    async function $(K) {
      const ve = d(), Z = await ba(K);
      if (!(ve == null ? void 0 : ve.micropolis) || !ve.micropolisengine || !Z) return;
      const Ge = await Pa(Z.bytes), Ze = Ge.game ?? (Z.game ? Si(Z.game) : null);
      if (!Ge.city || !il(ve.micropolisengine, ve.micropolis, Ge.city)) {
        M(i, `Could not load ${Z.name}.`);
        return;
      }
      g(Z.name, Z.name), le(Ze);
    }
    function le(K) {
      S = K, K && Fw(K);
    }
    async function he(K) {
      const ve = await ba(K);
      ve && (nf(ve.bytes) ? Us(ve.bytes, Ma(ve.name)) : Us(Aa(ve.game ? Si(ve.game) : au(ve.name), ve.bytes), Ma(ve.name)));
    }
    function Se() {
      const K = d();
      !(K == null ? void 0 : K.micropolis) || !K.micropolisengine || Us(Js(K.micropolisengine, K.micropolis).slice(0, af), f0(k()));
    }
    function Q() {
      const K = d();
      !(K == null ? void 0 : K.micropolis) || !K.micropolisengine || Us(Aa(w(), Js(K.micropolisengine, K.micropolis)), Ma(k()));
    }
    async function ce(K) {
      var _a2;
      const ve = d();
      if (!K || !(ve == null ? void 0 : ve.micropolis) || !ve.micropolisengine) return;
      let Z;
      try {
        Z = await Pa(new Uint8Array(await K.arrayBuffer()));
      } catch {
        M(i, `${K.name} is not a city or a game.`);
        return;
      }
      const Ge = ((_a2 = Z.game) == null ? void 0 : _a2.name) ?? K.name.replace(/(\.micropolis)?\.(zip|cty|mop)$/i, "").replace(/[_-]+/g, " ");
      if (!Z.city || !il(ve.micropolisengine, ve.micropolis, Z.city)) {
        M(i, `${K.name} is not a city or a game.`);
        return;
      }
      g(K.name, Ge), le(Z.game);
    }
    function Ee(K) {
      const ve = d();
      if (!(ve == null ? void 0 : ve.micropolis) || !K) return;
      const Z = a(h).find((Ze) => Ze.path === K), Ge = Z ? Z.scenario ? `the ${Z.name} scenario` : Z.name : K;
      S = null, ve.micropolis.loadCity(K) ? g(Ge, Z == null ? void 0 : Z.name) : M(i, `Could not load ${K}.`), M(c, "");
    }
    async function ke() {
      S = null, await Bt.dispatch("city.generate-random", {
        source: "panel"
      }), g("a new random city");
    }
    var Ue = Jw(), we = I(Ue), Te = C(I(we), 2), Ce = I(Te), ue = C(I(Ce), 2);
    Jt(ue), E(Ce);
    var de = C(Ce, 2), Y = I(de), ye = C(Y, 2), Fe = C(ye, 2), Ie = C(Fe, 2);
    E(de);
    var J = C(de, 2);
    Qt(J, (K) => M(o, K), () => a(o)), E(Te), E(we);
    var z = C(we, 2), V = C(I(z), 2);
    {
      var ge = (K) => {
        var ve = Yw(), Z = mt(ve);
        gt(Z, 21, () => a(t), (et) => et.id, (et, it) => {
          var yt = Nw(), H = I(yt);
          let oe;
          var Pe = I(H), He = I(Pe, true);
          E(Pe);
          var tt = C(Pe, 2), at = I(tt);
          E(tt), E(H), E(yt), fe((Qe, pt, Dt) => {
            oe = ot(H, 1, "open svelte-1m9rd6u", null, oe, {
              selected: a(B) === a(it).id
            }), me(H, "aria-selected", a(B) === a(it).id), ae(He, a(it).name), ae(at, `${Qe ?? ""} \xB7 pop. ${pt ?? ""} \xB7 ${Dt ?? ""}`);
          }, [
            () => Ml(a(it).month, a(it).year),
            () => Qi(a(it).population),
            () => Ar(a(it).funds)
          ]), ie("click", H, () => O(a(it).id)), ie("dblclick", H, () => $(a(it).id)), j(et, yt);
        }), E(Z);
        var Ge = C(Z, 2);
        {
          var Ze = (et) => {
            var it = Vw(), yt = I(it), H = C(I(yt), 2), oe = I(H, true);
            E(H);
            var Pe = C(H, 2);
            {
              var He = (je) => {
                const nt = se(() => a(x));
                var rn = Hw(), sn = mt(rn);
                {
                  var jt = (bt) => {
                    var Re = Dw(), Ht = C(mt(Re)), an = I(Ht, true);
                    E(Ht), fe((ln) => ae(an, ln), [
                      () => Qi(a(nt).city.score)
                    ]), j(bt, Re);
                  };
                  Me(sn, (bt) => {
                    a(nt).city.score !== void 0 && bt(jt);
                  });
                }
                var rt = C(sn, 2);
                {
                  var on = (bt) => {
                    var Re = Uw(), Ht = C(mt(Re)), an = I(Ht, true);
                    E(Ht), fe((ln) => ae(an, ln), [
                      () => {
                        var _a2;
                        return ((_a2 = mo.find((ln) => ln.value === a(nt).city.level)) == null ? void 0 : _a2.label) ?? a(nt).city.level;
                      }
                    ]), j(bt, Re);
                  };
                  Me(rt, (bt) => {
                    a(nt).city.level !== void 0 && bt(on);
                  });
                }
                var Xt = C(rt, 2);
                {
                  var Gt = (bt) => {
                    var Re = Bw(), Ht = C(mt(Re)), an = I(Ht);
                    E(Ht), fe((ln) => ae(an, `${ln ?? ""}${a(nt).ui.paused ? ", paused" : ""}`), [
                      () => Mi(a(nt).ui.speed).label
                    ]), j(bt, Re);
                  };
                  Me(Xt, (bt) => {
                    var _a2;
                    ((_a2 = a(nt).ui) == null ? void 0 : _a2.speed) && bt(Gt);
                  });
                }
                var Wt = C(Xt, 2);
                {
                  var un = (bt) => {
                    var Re = $w(), Ht = C(mt(Re)), an = I(Ht, true);
                    E(Ht), fe(() => {
                      var _a2;
                      return ae(an, ((_a2 = Jn[a(nt).ui.tile_set]) == null ? void 0 : _a2.label) ?? a(nt).ui.tile_set);
                    }), j(bt, Re);
                  };
                  Me(Wt, (bt) => {
                    var _a2;
                    ((_a2 = a(nt).ui) == null ? void 0 : _a2.tile_set) !== void 0 && bt(un);
                  });
                }
                var Ln = C(Wt, 2);
                {
                  var On = (bt) => {
                    var Re = Ww(), Ht = C(mt(Re)), an = I(Ht, true);
                    E(Ht), fe((ln) => ae(an, ln), [
                      () => {
                        var _a2;
                        return ((_a2 = Bo(a(nt).ui.overlay)) == null ? void 0 : _a2.label) ?? a(nt).ui.overlay;
                      }
                    ]), j(bt, Re);
                  };
                  Me(Ln, (bt) => {
                    var _a2;
                    ((_a2 = a(nt).ui) == null ? void 0 : _a2.overlay) && bt(On);
                  });
                }
                var yr = C(Ln, 2);
                {
                  var Sn = (bt) => {
                    var Re = zw(), Ht = C(mt(Re)), an = I(Ht, true);
                    E(Ht), fe((ln) => ae(an, ln), [
                      () => Qi(a(nt).messages.length)
                    ]), j(bt, Re);
                  };
                  Me(yr, (bt) => {
                    var _a2;
                    ((_a2 = a(nt).messages) == null ? void 0 : _a2.length) && bt(Sn);
                  });
                }
                j(je, rn);
              };
              Me(Pe, (je) => {
                a(x) && je(He);
              });
            }
            E(yt);
            var tt = C(yt, 2), at = I(tt), Qe = C(at, 2), pt = C(Qe, 2), Dt = C(pt, 2);
            E(tt), E(it), fe((je) => {
              ae(oe, je), me(Qe, "title", `Save the game as it is now over ${a(R).name ?? ""}`);
            }, [
              () => new Date(a(R).savedAt).toLocaleString()
            ]), ie("click", at, () => $(a(R).id)), ie("click", Qe, () => L(a(R))), ie("click", pt, () => he(a(R).id)), ie("click", Dt, W), j(et, it);
          };
          Me(Ge, (et) => {
            a(R) && et(Ze);
          });
        }
        j(K, ve);
      }, X = (K) => {
        var ve = jw();
        j(K, ve);
      };
      Me(V, (K) => {
        a(t).length ? K(ge) : K(X, -1);
      });
    }
    E(z);
    var re = C(z, 2), xe = C(I(re), 2), Ae = I(xe);
    dp(Ae, () => {
      var K = I(Ae), ve = Gw(), Z = mt(ve);
      Z.value = Z.__value = "";
      var Ge = C(Z);
      gt(Ge, 21, () => a(f), (et) => et.path, (et, it) => {
        var yt = qw(), H = I(yt, true);
        E(yt);
        var oe = {};
        fe(() => {
          ae(H, a(it).name), oe !== (oe = a(it).path) && (yt.value = (yt.__value = a(it).path) ?? "");
        }), j(et, yt);
      }), E(Ge);
      var Ze = C(Ge, 2);
      gt(Ze, 21, () => a(b), (et) => et.path, (et, it) => {
        var yt = Xw(), H = I(yt, true);
        E(yt);
        var oe = {};
        fe(() => {
          ae(H, a(it).name), oe !== (oe = a(it).path) && (yt.value = (yt.__value = a(it).path) ?? "");
        }), j(et, yt);
      }), E(Ze), j(K, ve);
    });
    var ze = C(Ae, 2);
    E(xe), E(re);
    var Ne = C(re, 2);
    {
      var ht = (K) => {
        var ve = Kw(), Z = I(ve, true);
        E(ve), fe(() => ae(Z, a(i))), j(K, ve);
      };
      Me(Ne, (K) => {
        a(i) && K(ht);
      });
    }
    E(Ue), fe(() => me(ue, "placeholder", G.cityName || "My City")), fp(ue, () => a(r), (K) => M(r, K)), ie("click", Y, A), ie("click", ye, Se), ie("click", Fe, Q), ie("click", Ie, () => {
      var _a2;
      return (_a2 = a(o)) == null ? void 0 : _a2.click();
    }), ie("change", J, (K) => {
      var _a2;
      return ce((_a2 = K.currentTarget.files) == null ? void 0 : _a2[0]);
    }), ie("change", Ae, () => Ee(a(c))), cp(Ae, () => a(c), (K) => M(c, K)), ie("click", ze, ke), j(n, Ue), At();
  }
  nn([
    "click",
    "change",
    "dblclick"
  ]);
  const ki = {
    helicopter: 2,
    monster: 5,
    tornado: 6
  }, Qw = {
    21: ki.monster,
    22: ki.tornado,
    41: ki.helicopter
  }, eb = (n) => Qw[n.index] ?? null, lf = (n) => n.important || bp.has(n.index), tb = (n) => Tu.has(n.index), Hi = () => G.messageLog.filter(lf), _r = Ct({
    at: null
  }), Wn = {
    get list() {
      return Hi();
    },
    get index() {
      const n = Hi().length;
      return _r.at === null ? n - 1 : Math.min(_r.at, n - 1);
    },
    get current() {
      return Hi()[this.index] ?? null;
    },
    get following() {
      return _r.at === null;
    },
    previous() {
      const n = this.index;
      n > 0 && (_r.at = n - 1);
    },
    next() {
      const n = this.index, e = Hi().length;
      _r.at = n + 1 >= e - 1 ? null : n + 1;
    },
    newest() {
      _r.at = null;
    },
    hold(n) {
      n >= 0 && (_r.at = n);
    },
    show(n) {
      const e = Hi();
      for (let t = e.length - 1; t >= 0; t--) if (e[t].index === n) return _r.at = t === e.length - 1 ? null : t, true;
      return false;
    }
  };
  var nb = ee('<button type="button" class="svelte-1dqtq2z"> </button>'), rb = ee('<div data-panel-body="disasters"><section class="group"><h3 class="group-title">Do not click!</h3> <div class="indent buttons svelte-1dqtq2z"></div></section> <label class="check svelte-1dqtq2z"><input type="checkbox"/> Disasters also happen on their own</label></div>');
  function ib(n, e) {
    Et(e, true);
    const t = se(() => {
      var _a2;
      G.optionsRevision;
      const v = (_a2 = G.attachedSimulator) == null ? void 0 : _a2.micropolis;
      return v ? Xu.disasters.get(v) : false;
    }), r = {
      monster: 21,
      tornado: 22
    };
    async function i(v) {
      var _a2;
      const g = await Bt.dispatch(`disaster.${v}`, {
        source: "panel"
      });
      if (g.handled !== false) {
        const S = G.messageX, k = G.messageY;
        S >= 0 && k >= 0 && G.panMapTo(S, k, true), Ti("notice");
        return;
      }
      if ((_a2 = g.data) == null ? void 0 : _a2.busy) {
        Um(), r[v] !== void 0 && Wn.show(r[v]) && Ti("notice"), Lt.setLastToolFeedback(g.message ?? null);
        return;
      }
      g.message && (Hu(), Lt.setLastToolFeedback(g.message));
    }
    async function o(v) {
      await Bt.dispatch("options.set", {
        source: "panel",
        args: {
          option: "disasters",
          on: v
        }
      }), G.bumpOptions();
    }
    var c = rb(), d = I(c), h = C(I(d), 2);
    gt(h, 21, () => Ku, (v) => v.id, (v, g) => {
      var S = nb(), k = I(S, true);
      E(S), fe(() => ae(k, a(g).label)), ie("click", S, () => i(a(g).id)), j(v, S);
    }), E(h), E(d);
    var f = C(d, 2), b = I(f);
    Jt(b), Tn(), E(f), E(c), fe(() => Nn(b, a(t))), ie("change", b, (v) => o(v.currentTarget.checked)), j(n, c), At();
  }
  nn([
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
      (x == null ? void 0 : x.micropolis) && (ab(x.micropolis), x.setTileSet(0), vl(0), G.bumpOptions());
    }
    function r() {
      confirm("Reset the interface? The panels, the tool palette, the overlay, sound and the voice go back to how a new player finds them. Your saved games are kept.") && ob();
    }
    const i = se(() => {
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
      await Bt.dispatch("options.set", {
        source: "panel",
        args: {
          option: x,
          on: R
        }
      }), G.bumpOptions();
    }
    async function c(x) {
      await Bt.dispatch("options.level", {
        source: "panel",
        args: {
          level: x.toLowerCase()
        }
      }), G.syncFromEngine();
    }
    var d = db(), h = I(d), f = C(I(h), 2);
    gt(f, 21, () => as, (x) => x.id, (x, R) => {
      var O = lb(), W = I(O);
      Jt(W);
      var $ = C(W, 2), le = I($, true);
      E($), E(O), fe(() => {
        me(O, "title", a(R).about), Nn(W, a(i).on[a(R).id]), ae(le, a(R).label);
      }), ie("change", W, (he) => o(a(R).id, he.currentTarget.checked)), j(x, O);
    }), E(f), E(h);
    var b = C(h, 2), v = C(I(b), 2), g = I(v);
    gt(g, 21, () => Jn, (x) => x.id, (x, R) => {
      var O = cb(), W = I(O, true);
      E(O);
      var $ = {};
      fe(() => {
        ae(W, a(R).label), $ !== ($ = a(R).id) && (O.value = (O.__value = a(R).id) ?? "");
      }), j(x, O);
    }), E(g);
    var S;
    To(g), Tn(2), E(v), E(b);
    var k = C(b, 2), w = C(I(k), 2);
    gt(w, 21, () => mo, (x) => x.value, (x, R) => {
      var O = ub(), W = I(O);
      Jt(W);
      var $ = C(W);
      E(O), fe(() => {
        Nn(W, a(i).level === a(R).value), ae($, ` ${a(R).label ?? ""}`);
      }), ie("change", W, () => c(a(R).label)), j(x, O);
    }), E(w), E(k);
    var T = C(k, 2), L = C(I(T), 2), A = I(L), B = C(A, 2);
    E(L), E(T), E(d), fe(() => {
      var _a2, _b2, _c2;
      S !== (S = (_a2 = Jn[G.tileSet]) == null ? void 0 : _a2.id) && (g.value = (g.__value = (_b2 = Jn[G.tileSet]) == null ? void 0 : _b2.id) ?? "", ds(g, (_c2 = Jn[G.tileSet]) == null ? void 0 : _c2.id));
    }), ie("change", g, (x) => void Bt.dispatch("tile-set.set", {
      source: "panel",
      args: {
        set: x.currentTarget.value
      }
    })), ie("click", A, t), ie("click", B, r), j(n, d), At();
  }
  nn([
    "change",
    "click"
  ]);
  var hb = ee("<span> </span>"), pb = ee('<div data-panel-body="speed"><section class="group"><h3 class="group-title">Speed</h3> <label class="indent speed svelte-pp38xc"><span class="name"> </span> <span class="rate svelte-pp38xc" title="Simulation steps a second"> </span> <kbd title="Its key" class="svelte-pp38xc"> </kbd> <input type="range" min="0" step="1" class="svelte-pp38xc"/> <span class="notches svelte-pp38xc" aria-hidden="true"></span></label></section> <label class="pause svelte-pp38xc"><input type="checkbox"/> Pause <kbd class="svelte-pp38xc">0</kbd></label></div>');
  function mb(n, e) {
    Et(e, true);
    const t = se(() => Mi(G.speedId)), r = se(() => Zn.indexOf(a(t))), i = (B) => {
      const x = Zn[B];
      x && x.id !== G.speedId && Bt.dispatch(`sim.speed.${x.id}`, {
        source: "panel"
      });
    }, o = () => void Bt.dispatch("sim.toggle-pause", {
      source: "panel"
    });
    var c = pb(), d = I(c), h = C(I(d), 2), f = I(h), b = I(f, true);
    E(f);
    var v = C(f, 2), g = I(v);
    E(v);
    var S = C(v, 2), k = I(S, true);
    E(S);
    var w = C(S, 2);
    Jt(w);
    var T = C(w, 2);
    gt(T, 23, () => Zn, (B) => B.id, (B, x, R) => {
      var O = hb();
      let W;
      var $ = I(O, true);
      E(O), fe(() => {
        me(O, "title", a(x).label), W = ot(O, 1, "svelte-pp38xc", null, W, {
          on: a(R) === a(r)
        }), ae($, a(x).key);
      }), j(B, O);
    }), E(T), E(h), E(d);
    var L = C(d, 2), A = I(L);
    Jt(A), Tn(2), E(L), E(c), fe((B) => {
      ae(b, a(t).label), ae(g, `${B ?? ""} steps/s`), ae(k, a(t).key), me(w, "max", Zn.length - 1), Or(w, a(r)), me(w, "aria-valuetext", a(t).label), Nn(A, G.simPaused);
    }, [
      () => Math.round(ku(a(t)))
    ]), ie("input", w, (B) => i(Number(B.currentTarget.value))), ie("change", A, o), j(n, c), At();
  }
  nn([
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
  ], lu = (n) => (n == null ? void 0 : n.value) ?? Number(n);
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
      cityClass: vb[lu(n.cityClass)] ?? "",
      gameLevel: yb[lu(n.gameLevel)] ?? "",
      score: n.cityScore,
      scoreChange: n.cityScoreDelta
    };
  }
  var bb = ee("<dt> </dt> <dd> </dd>", 1), _b = ee('<dl class="rows"></dl>'), Sb = ee('<p class="none">No complaints yet.</p>'), kb = ee('<div data-panel-body="evaluation"><section class="group"><h3 class="group-title">Public opinion</h3> <p class="question indent">Is the mayor doing a good job?</p> <dl class="rows"><dt>Yes</dt> <dd> </dd> <dt>No</dt> <dd> </dd></dl></section> <section class="group"><h3 class="group-title">Worst problems</h3> <!></section> <section class="group"><h3 class="group-title">Statistics</h3> <dl class="rows"><dt>Population</dt> <dd> </dd> <dt>Net migration</dt> <dd> </dd> <dt>Assessed value</dt> <dd> </dd> <dt>Category</dt> <dd> </dd> <dt>Game level</dt> <dd> </dd></dl></section> <section class="group"><h3 class="group-title">Score</h3> <dl class="rows"><dt>Overall</dt> <dd> </dd> <dt>Annual change</dt> <dd> </dd></dl></section></div>');
  function xb(n, e) {
    Et(e, true);
    const t = se(wb);
    var r = kb(), i = I(r), o = C(I(i), 4), c = C(I(o), 2), d = I(c);
    E(c);
    var h = C(c, 4), f = I(h);
    E(h), E(o), E(i);
    var b = C(i, 2), v = C(I(b), 2);
    {
      var g = (Te) => {
        var Ce = _b();
        gt(Ce, 21, () => a(t).problems, (ue) => ue.name, (ue, de) => {
          var Y = bb(), ye = mt(Y), Fe = I(ye, true);
          E(ye);
          var Ie = C(ye, 2), J = I(Ie);
          E(Ie), fe(() => {
            ae(Fe, a(de).name), ae(J, `${a(de).percent ?? ""}%`);
          }), j(ue, Y);
        }), E(Ce), j(Te, Ce);
      }, S = (Te) => {
        var Ce = Sb();
        j(Te, Ce);
      };
      Me(v, (Te) => {
        a(t).problems.length ? Te(g) : Te(S, -1);
      });
    }
    E(b);
    var k = C(b, 2), w = C(I(k), 2), T = C(I(w), 2), L = I(T, true);
    E(T);
    var A = C(T, 4);
    let B;
    var x = I(A, true);
    E(A);
    var R = C(A, 4), O = I(R, true);
    E(R);
    var W = C(R, 4), $ = I(W, true);
    E(W);
    var le = C(W, 4), he = I(le, true);
    E(le), E(w), E(k);
    var Se = C(k, 2), Q = C(I(Se), 2), ce = C(I(Q), 2), Ee = I(ce, true);
    E(ce);
    var ke = C(ce, 4);
    let Ue;
    var we = I(ke, true);
    E(ke), E(Q), E(Se), E(r), fe((Te, Ce, ue, de, Y) => {
      ae(d, `${a(t).yes ?? ""}%`), ae(f, `${a(t).no ?? ""}%`), ae(L, Te), B = ot(A, 1, "", null, B, {
        positive: a(t).migration > 0,
        negative: a(t).migration < 0
      }), ae(x, Ce), ae(O, ue), ae($, a(t).cityClass), ae(he, a(t).gameLevel), ae(Ee, de), Ue = ot(ke, 1, "", null, Ue, {
        positive: a(t).scoreChange > 0,
        negative: a(t).scoreChange < 0
      }), ae(we, Y);
    }, [
      () => Qi(a(t).population),
      () => Xc(a(t).migration),
      () => Ar(a(t).assessedValue),
      () => Qi(a(t).score),
      () => Xc(a(t).scoreChange)
    ]), j(n, r), At();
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
  }, cu = [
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
    const r = Math.max(...cu.flatMap((o) => t.get(o))), i = r > 128 ? 128 / r : 1;
    return ns.map((o) => {
      const c = cu.includes(o.id) ? i : 1;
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
    let t = q(false);
    const r = "micropolis-graph-histories-folded";
    let i = q(((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(r)) === "1");
    function o() {
      M(i, !a(i));
      try {
        a(i) ? localStorage.setItem(r, "1") : localStorage.removeItem(r);
      } catch {
      }
    }
    function c(Q) {
      if (Q.button !== 0) return;
      const ce = Q.currentTarget, Ee = ce.closest(".body");
      if (!Ee) return;
      Q.preventDefault(), ce.setPointerCapture(Q.pointerId), M(t, true);
      const ke = Q.clientY, Ue = Ee.getBoundingClientRect().height, we = (Ce) => Ji("graph", Ue + (Ce.clientY - ke)), Te = () => {
        M(t, false), ce.removeEventListener("pointermove", we), ce.removeEventListener("pointerup", Te), ce.removeEventListener("pointercancel", Te);
      };
      ce.addEventListener("pointermove", we), ce.addEventListener("pointerup", Te), ce.addEventListener("pointercancel", Te);
    }
    let d = q("ten"), h = Ct({
      res: true,
      com: true,
      ind: true,
      money: true,
      crime: true,
      pollution: true
    });
    const f = se(() => Ab(a(d))), b = 240, v = 128;
    function g(Q) {
      const ce = Q.length > 1 ? b / (Q.length - 1) : b;
      return Q.map((Ee, ke) => `${(ke * ce).toFixed(1)},${(v - Ee * v).toFixed(1)}`).join(" ");
    }
    var S = Ob(), k = I(S);
    me(k, "viewBox", "0 0 240 128");
    var w = I(k);
    me(w, "width", b), me(w, "height", v);
    var T = C(w);
    gt(T, 16, () => [
      0.25,
      0.5,
      0.75
    ], (Q) => Q, (Q, ce) => {
      var Ee = Pb();
      me(Ee, "x2", b), fe(() => {
        me(Ee, "y1", v * ce), me(Ee, "y2", v * ce);
      }), j(Q, Ee);
    });
    var L = C(T);
    gt(L, 17, () => a(f), (Q) => Q.info.id, (Q, ce) => {
      var Ee = Rn(), ke = mt(Ee);
      {
        var Ue = (we) => {
          var Te = Mb();
          fe((Ce) => {
            me(Te, "points", Ce), me(Te, "stroke", a(ce).info.colour);
          }, [
            () => g(a(ce).values)
          ]), j(we, Te);
        };
        Me(ke, (we) => {
          h[a(ce).info.id] && we(Ue);
        });
      }
      j(Q, Ee);
    }), E(k);
    var A = C(k, 2);
    let B;
    var x = C(A, 2);
    gt(x, 21, () => Object.entries(Tb), ([Q, ce]) => Q, (Q, ce) => {
      var Ee = se(() => Jh(a(ce), 2));
      let ke = () => a(Ee)[0], Ue = () => a(Ee)[1];
      var we = Cb(), Te = I(we);
      Jt(Te);
      var Ce = C(Te);
      E(we), fe(() => {
        Or(Te, ke()), Nn(Te, a(d) === ke()), ae(Ce, ` ${Ue() ?? ""}`);
      }), ie("change", Te, () => M(d, ke(), true)), j(Q, we);
    }), E(x);
    var R = C(x, 2), O = I(R);
    let W;
    var $ = C(O, 2);
    {
      var le = (Q) => {
        var ce = Ib(), Ee = I(ce);
        E(ce), fe((ke) => ae(Ee, `${ke ?? ""} of ${ns.length ?? ""} shown`), [
          () => ns.filter((ke) => h[ke.id]).length
        ]), j(Q, ce);
      };
      Me($, (Q) => {
        a(i) && Q(le);
      });
    }
    E(R);
    var he = C(R, 2);
    {
      var Se = (Q) => {
        var ce = Lb();
        gt(ce, 21, () => ns, (Ee) => Ee.id, (Ee, ke) => {
          var Ue = Rb(), we = I(Ue);
          Jt(we);
          var Te = C(we, 2);
          let Ce;
          var ue = C(Te);
          E(Ue), fe(() => {
            Nn(we, h[a(ke).id]), Ce = xt(Te, "", Ce, {
              background: a(ke).colour
            }), ae(ue, ` ${a(ke).label ?? ""}`);
          }), ie("change", we, (de) => h[a(ke).id] = de.currentTarget.checked), j(Ee, Ue);
        }), E(ce), j(Q, ce);
      };
      Me(he, (Q) => {
        a(i) || Q(Se);
      });
    }
    E(S), fe(() => {
      B = ot(A, 1, "split svelte-13wj123", null, B, {
        active: a(t)
      }), me(R, "aria-expanded", !a(i)), me(R, "title", a(i) ? "Show the histories to choose from" : "Fold the histories away"), W = ot(O, 1, "chevron svelte-13wj123", null, W, {
        open: !a(i)
      });
    }), ie("pointerdown", A, c), ie("dblclick", A, () => Ji("graph", null)), ie("click", R, o), j(n, S), At();
  }
  nn([
    "pointerdown",
    "dblclick",
    "change",
    "click"
  ]);
  var Nb = ee('<button type="button" class="text place svelte-61lacj" title="Go there"> </button>'), Db = ee('<span class="text svelte-61lacj"> </span>'), Ub = ee('<li><span class="when svelte-61lacj"> </span> <!></li>'), Bb = ee('<ol class="svelte-61lacj"></ol>'), $b = ee('<p class="none svelte-61lacj">No messages yet.</p>'), Wb = ee('<div class="messages svelte-61lacj" data-panel-body="messages"><!></div>');
  function zb(n, e) {
    Et(e, true);
    const t = se(() => [
      ...G.messageLog
    ].reverse());
    var r = Wb(), i = I(r);
    {
      var o = (d) => {
        var h = Bb();
        gt(h, 23, () => a(t), (f, b) => a(t).length - b, (f, b) => {
          var v = Ub();
          let g;
          var S = I(v), k = I(S, true);
          E(S);
          var w = C(S, 2);
          {
            var T = (A) => {
              var B = Nb(), x = I(B, true);
              E(B), fe((R) => ae(x, R), [
                () => is(a(b).index)
              ]), ie("click", B, () => G.panMapTo(a(b).x, a(b).y, true)), j(A, B);
            }, L = (A) => {
              var B = Db(), x = I(B, true);
              E(B), fe((R) => ae(x, R), [
                () => is(a(b).index)
              ]), j(A, B);
            };
            Me(w, (A) => {
              a(b).x >= 0 && a(b).y >= 0 ? A(T) : A(L, -1);
            });
          }
          E(v), fe((A) => {
            g = ot(v, 1, "svelte-61lacj", null, g, {
              important: a(b).important
            }), ae(k, A);
          }, [
            () => Ml(a(b).month, a(b).year)
          ]), j(f, v);
        }), E(h), j(d, h);
      }, c = (d) => {
        var h = $b();
        j(d, h);
      };
      Me(i, (d) => {
        a(t).length ? d(o) : d(c, -1);
      });
    }
    E(r), j(n, r), At();
  }
  nn([
    "click"
  ]);
  const Hb = "" + new URL("../assets/tilessm.CqZprp4v.png", import.meta.url).href;
  var Vb = ee("<option> </option>"), Yb = ee('<span class="swatch svelte-6tafd5" title="Falling"></span>'), jb = ee('<span class="swatch svelte-6tafd5" title="More of it, more of these pixels"></span> <!>', 1), qb = ee('<div data-panel-body="map" class="map-panel svelte-6tafd5"><label class="choose svelte-6tafd5"><span>Overlay:</span> <button type="button" class="pie-button svelte-6tafd5" title="Choose an overlay from a pie menu" aria-label="Choose an overlay from a pie menu">\u{1F967}</button> <select class="svelte-6tafd5"><option>None</option><!></select> <!></label> <div class="map svelte-6tafd5" role="img" aria-label="The whole city; press or drag to move the map there"><canvas></canvas> <canvas class="over svelte-6tafd5"></canvas></div></div> <!>', 1);
  function Xb(n, e) {
    Et(e, true);
    const t = yi({
      count: 10,
      first: 0,
      clockwise: true,
      label: "Overlay"
    }, [
      ...to.slice(0, 5).map((H) => ({
        label: H.label,
        action: `overlay:${H.id}`
      })),
      {
        label: "None",
        action: "overlay:"
      },
      ...to.slice(5).map((H) => ({
        label: H.label,
        action: `overlay:${H.id}`
      }))
    ]);
    let r = q(null);
    vt(() => {
      if (a(r)) return bo();
    });
    let i = q(true), o = "";
    function c(H) {
      fo(H), Xi(typeof (H == null ? void 0 : H.action) == "string" ? H.action.replace(/^overlay:/, "") : o);
    }
    function d(H) {
      o = Kn.id, H.preventDefault(), H.currentTarget.setPointerCapture(H.pointerId), M(i, true), M(r, {
        x: H.clientX,
        y: H.clientY
      }, true);
    }
    function h(H) {
      if (H.key !== "Enter" && H.key !== " ") return;
      H.preventDefault();
      const oe = H.currentTarget.getBoundingClientRect();
      o = Kn.id, M(i, false), M(r, {
        x: oe.left + oe.width / 2,
        y: oe.top + oe.height / 2
      }, true);
    }
    function f(H, oe) {
      M(r, null), ho(), typeof (oe == null ? void 0 : oe.action) == "string" && Xi(oe.action.replace(/^overlay:/, ""));
    }
    function b() {
      M(r, null), Xi(o), po();
    }
    const v = 3, g = 1023, S = 250, k = 100;
    let w = q(null), T = q(null), L = q(null), A = q(120), B = q(100), x = q(Ct({
      left: 0,
      top: 0,
      width: 0,
      height: 0
    }));
    const R = se(() => Bo(Kn.id));
    let O = null, W = 0, $ = null;
    async function le() {
      const H = new Image();
      H.src = Hb, await H.decode();
      const oe = document.createElement("canvas");
      oe.width = H.width, oe.height = H.height;
      const Pe = oe.getContext("2d");
      Pe.drawImage(H, 0, 0);
      const He = new Uint32Array(Pe.getImageData(0, 0, H.width, H.height).data.buffer);
      W = Math.floor(H.height / v), O = new Uint32Array(W * v * v);
      for (let tt = 0; tt < W; tt++) for (let at = 0; at < v; at++) for (let Qe = 0; Qe < v; Qe++) O[tt * 9 + at * v + Qe] = He[(tt * v + at) * H.width + Qe];
    }
    function he() {
      const H = G.memory.mapU16, oe = G.memory.bounds();
      if (!H || !oe || !O || !a(T)) return;
      (oe.w !== a(A) || oe.h !== a(B)) && (M(A, oe.w, true), M(B, oe.h, true));
      const Pe = a(A) * v, He = a(B) * v;
      (!$ || $.width !== Pe || $.height !== He) && ($ = new ImageData(Pe, He));
      const tt = new Uint32Array($.data.buffer);
      for (let at = 0; at < a(A); at++) for (let Qe = 0; Qe < a(B); Qe++) {
        let pt = H[at * a(B) + Qe] & g;
        pt >= W && (pt = 0);
        const Dt = pt * 9, je = Qe * v * Pe + at * v;
        for (let nt = 0; nt < v; nt++) for (let rn = 0; rn < v; rn++) tt[je + nt * Pe + rn] = O[Dt + nt * v + rn];
      }
      (a(T).width !== Pe || a(T).height !== He) && (a(T).width = Pe, a(T).height = He, Se()), a(T).getContext("2d").putImageData($, 0, 0);
    }
    function Se() {
      if (!a(w) || !a(T) || !a(L) || !a(T).width) return;
      const H = a(w).getBoundingClientRect(), oe = Math.min(H.width / a(T).width, H.height / a(T).height), Pe = a(T).width * oe, He = a(T).height * oe;
      M(x, {
        left: (H.width - Pe) / 2,
        top: (H.height - He) / 2,
        width: Pe,
        height: He
      }, true), M(Ce, oe < 1);
      const tt = window.devicePixelRatio || 1, at = Math.max(1, Math.round(Pe * tt)), Qe = Math.max(1, Math.round(He * tt));
      (a(L).width !== at || a(L).height !== Qe) && (a(L).width = at, a(L).height = Qe), Te();
    }
    let Q = null, ce = null, Ee = null, ke = 2654435769;
    function Ue() {
      return ke ^= ke << 13, ke ^= ke >>> 17, ke ^= ke << 5, (ke >>> 0) / 4294967296;
    }
    function we() {
      var _a2;
      const H = (_a2 = G.simulator) == null ? void 0 : _a2.micropolis;
      if (!a(R) || !(H == null ? void 0 : H.getDataMap)) {
        Q = null;
        return;
      }
      const oe = H.getDataMap(a(R).which);
      (oe == null ? void 0 : oe.data) && (ce = {
        data: [],
        blockSize: oe.blockSize,
        width: oe.width,
        height: oe.height
      }, Q = Iw(a(R), oe));
    }
    function Te() {
      if (!a(L) || !a(L).width) return;
      const H = a(L).getContext("2d"), oe = a(L).width, Pe = a(L).height;
      if (H.clearRect(0, 0, oe, Pe), a(R) && Q && ce) {
        (!Ee || Ee.width !== oe || Ee.height !== Pe) && (Ee = new ImageData(oe, Pe));
        const je = new Uint32Array(Ee.data.buffer);
        je.fill(0);
        const nt = ou(a(R).color), rn = ou(a(R).negative ?? a(R).color), sn = ce.blockSize, jt = ce.height, rt = a(A) / oe, on = a(B) / Pe;
        for (let Xt = 0; Xt < Pe; Xt++) {
          const Gt = Math.floor((Xt + 0.5) * on / sn), Wt = Xt * oe;
          for (let un = 0; un < oe; un++) {
            const Ln = Math.floor((un + 0.5) * rt / sn), On = Q[Ln * jt + Gt];
            On !== 0 && Ue() < Math.abs(On) * Rw && (je[Wt + un] = On > 0 ? nt : rn);
          }
        }
        H.putImageData(Ee, 0, 0);
      }
      const He = G.mapView;
      if (He.w <= 0) return;
      const tt = oe / a(A), at = Pe / a(B), Qe = window.devicePixelRatio || 1, pt = (He.x - He.w / 2) * tt, Dt = (He.y - He.h / 2) * at;
      H.lineWidth = 2 * Qe, H.strokeStyle = "rgba(0, 0, 0, 0.7)", H.strokeRect(pt + Qe, Dt + Qe, He.w * tt, He.h * at), H.lineWidth = 1.5 * Qe, H.strokeStyle = "#ffffff", H.strokeRect(pt, Dt, He.w * tt, He.h * at);
    }
    vt(() => {
      G.mapView, Te();
    }), vt(() => {
      G.mapRevision, he(), we();
    }), vt(() => {
      Kn.id, we(), Te();
    });
    let Ce = q(false);
    vt(() => {
      const H = G.quake;
      if (!(!H.strength || !a(w))) return Tl(a(w), H.strength, H.at);
    }), Fr(() => {
      const H = new ResizeObserver(Se);
      a(w) && H.observe(a(w));
      let oe = 0, Pe = 0;
      return le().then(() => {
        he(), we(), Se(), oe = window.setInterval(() => {
          he(), we();
        }, S), Pe = window.setInterval(() => {
          a(R) && Te();
        }, k);
      }), () => {
        clearInterval(oe), clearInterval(Pe), H.disconnect();
      };
    });
    function ue(H) {
      if (!a(w) || a(x).width <= 0) return null;
      const oe = a(w).getBoundingClientRect(), Pe = (H.clientX - oe.left - a(x).left) / a(x).width * a(A), He = (H.clientY - oe.top - a(x).top) / a(x).height * a(B);
      return [
        Math.max(0, Math.min(a(A), Pe)),
        Math.max(0, Math.min(a(B), He))
      ];
    }
    function de(H) {
      H.preventDefault();
      const oe = Math.exp(-H.deltaY * (H.deltaMode === 1 ? 0.05 : 15e-4)), Pe = Math.max(0.8, Math.min(1.25, oe));
      Bt.dispatch(Pe > 1 ? "view.zoom-in" : "view.zoom-out", {
        source: "panel",
        args: {
          factor: Pe
        }
      });
    }
    let Y = false;
    function ye(H) {
      const oe = ue(H);
      oe && G.panMapTo(oe[0], oe[1]);
    }
    function Fe(H) {
      var _a2;
      H.button === 0 && (Y = true, (_a2 = a(w)) == null ? void 0 : _a2.setPointerCapture(H.pointerId), ye(H));
    }
    function Ie(H) {
      Y && ye(H);
    }
    function J(H) {
      var _a2;
      Y = false, (_a2 = a(w)) == null ? void 0 : _a2.releasePointerCapture(H.pointerId);
    }
    var z = qb(), V = mt(z), ge = I(V), X = C(I(ge), 2), re = C(X, 2), xe = I(re);
    xe.value = xe.__value = "";
    var Ae = C(xe);
    gt(Ae, 17, () => to, (H) => H.id, (H, oe) => {
      var Pe = Vb(), He = I(Pe, true);
      E(Pe);
      var tt = {};
      fe(() => {
        ae(He, a(oe).label), tt !== (tt = a(oe).id) && (Pe.value = (Pe.__value = a(oe).id) ?? "");
      }), j(H, Pe);
    }), E(re);
    var ze;
    To(re);
    var Ne = C(re, 2);
    {
      var ht = (H) => {
        var oe = jb(), Pe = mt(oe);
        let He;
        var tt = C(Pe, 2);
        {
          var at = (Qe) => {
            var pt = Yb();
            let Dt;
            fe(() => Dt = xt(pt, "", Dt, {
              background: a(R).negative
            })), j(Qe, pt);
          };
          Me(tt, (Qe) => {
            a(R).negative && Qe(at);
          });
        }
        fe(() => He = xt(Pe, "", He, {
          background: a(R).color
        })), j(H, oe);
      };
      Me(Ne, (H) => {
        a(R) && H(ht);
      });
    }
    E(ge);
    var K = C(ge, 2);
    let ve;
    var Z = I(K);
    let Ge;
    Qt(Z, (H) => M(T, H), () => a(T));
    var Ze = C(Z, 2);
    let et;
    Qt(Ze, (H) => M(L, H), () => a(L)), E(K), Qt(K, (H) => M(w, H), () => a(w)), E(V);
    var it = C(V, 2);
    {
      var yt = (H) => {
        {
          let oe = se(() => _o && a(i));
          wo(H, {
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
              return a(oe);
            },
            onchoose: f,
            oncancel: b,
            onhighlight: (Pe, He) => c(He)
          });
        }
      };
      Me(it, (H) => {
        a(r) && H(yt);
      });
    }
    fe(() => {
      ze !== (ze = Kn.id) && (re.value = (re.__value = Kn.id) ?? "", ds(re, Kn.id)), ve = xt(K, "", ve, {
        "aspect-ratio": `${a(A) ?? ""} / ${a(B) ?? ""}`
      }), Ge = ot(Z, 1, "city svelte-6tafd5", null, Ge, {
        shrunk: a(Ce)
      }), et = xt(Ze, "", et, {
        left: `${a(x).left ?? ""}px`,
        top: `${a(x).top ?? ""}px`,
        width: `${a(x).width ?? ""}px`,
        height: `${a(x).height ?? ""}px`
      });
    }), ie("pointerdown", X, d), ie("contextmenu", X, (H) => H.preventDefault()), ie("keydown", X, h), ie("change", re, (H) => Xi(H.currentTarget.value)), ie("pointerdown", K, Fe), ie("pointermove", K, Ie), ie("pointerup", K, J), wn("pointercancel", K, J), wn("wheel", K, de), j(n, z), At();
  }
  nn([
    "pointerdown",
    "contextmenu",
    "keydown",
    "change",
    "pointermove",
    "pointerup"
  ]);
  var Gb = ee('<div class="sprite-smoke svelte-1mg280h"></div>'), Kb = ee('<div class="sprite-sheet svelte-1mg280h"></div>');
  function cf(n, e) {
    Et(e, true);
    const t = se(() => dv(e.viewport, e.instance)), r = se(() => Po(e.instance.packId, e.instance.manifestId)), i = se(() => {
      var _a2, _b2;
      return ((_a2 = a(r)) == null ? void 0 : _a2.frames.find((f) => f.index === e.instance.frame)) ?? ((_b2 = a(r)) == null ? void 0 : _b2.frames[0]);
    }), o = se(() => e.instance.manifestId === xl);
    var c = Rn(), d = mt(c);
    {
      var h = (f) => {
        var b = Rn(), v = mt(b);
        {
          var g = (k) => {
            var w = Gb();
            let T;
            fe(() => T = xt(w, "", T, {
              left: `${a(t).bounds.x + a(t).bounds.w * 0.25}px`,
              top: `${a(t).bounds.y + a(t).bounds.h * 0.25}px`,
              width: `${a(t).bounds.w * 0.5}px`,
              height: `${a(t).bounds.h * 0.5}px`,
              "background-color": e.instance.tint ?? "#ffffff",
              opacity: e.instance.opacity ?? 0.7,
              "z-index": e.instance.zIndex ?? 50
            })), j(k, w);
          }, S = (k) => {
            var w = Kb();
            let T;
            fe(() => {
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
            }), j(k, w);
          };
          Me(v, (k) => {
            a(o) ? k(g) : k(S, -1);
          });
        }
        j(f, b);
      };
      Me(d, (f) => {
        a(t) && a(r) && f(h);
      });
    }
    j(n, c), At();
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
    }, o = 24, c = se(() => Wn.current), d = se(() => Wn.list.length), h = se(() => Wn.index), f = se(() => a(c) !== null && a(c).x >= 0 && a(c).y >= 0), b = se(() => a(c) ? eb(a(c)) : null), v = se(() => a(b) === ki.monster ? "the monster" : a(b) === ki.tornado ? "the tornado" : a(b) === ki.helicopter ? "the helicopter" : null);
    let g = q(null), S = q(null), k = null, w = o, T = q(false);
    vt(() => {
      const Y = a(c) ? i[a(c).index] ?? o : o;
      M(T, Y === r), a(T) || (w = Y), O(), W();
    });
    let L = {
      x: 0,
      y: 0
    }, A = q(false), B = q(null);
    const x = se(() => a(B) ? ss() : []);
    function R() {
      if (a(b) === null) return null;
      const Y = ss().find((J) => J.id.startsWith(`engine-${a(b)}-`));
      if (!Y) return null;
      const ye = Po(Y.packId, Y.manifestId), Fe = (ye == null ? void 0 : ye.frameWidth) ?? 0, Ie = (ye == null ? void 0 : ye.frameHeight) ?? 0;
      return [
        (Y.worldX - (Y.xHot ?? 0) + Fe / 2) / t,
        (Y.worldY - (Y.yHot ?? 0) + Ie / 2) / t
      ];
    }
    function O() {
      var _a2;
      if (!k || !a(S)) return;
      const Y = a(S).getBoundingClientRect();
      if (Y.width <= 0 || Y.height <= 0) return;
      const ye = window.devicePixelRatio || 1;
      if (a(T)) {
        const J = (_a2 = G.simulator) == null ? void 0 : _a2.micropolisengine, z = (J == null ? void 0 : J.WORLD_W) ?? 120, V = (J == null ? void 0 : J.WORLD_H) ?? 100;
        w = Math.min(Y.width / z, Y.height / V);
      }
      const Fe = Math.round(Y.width * ye), Ie = Math.round(Y.height * ye);
      (a(S).width !== Fe || a(S).height !== Ie) && (a(S).width = Fe, a(S).height = Ie), k.setScreenSize(Y.width, Y.height, ye, false), k.zoomTo(w * ye / (k.atlasTileWidth * 4)), Tr(k, false);
    }
    function W() {
      const Y = G.simulator;
      if (!k || !Y || !a(f) || !a(c) || !Y.syncMapViews()) return;
      k.mapData = Y.mapData, k.mopData = Y.mopData;
      const ye = R();
      M(A, ye !== null);
      const Fe = Y.micropolisengine;
      L = ye ? {
        x: ye[0],
        y: ye[1]
      } : a(T) && Fe ? {
        x: Fe.WORLD_W / 2,
        y: Fe.WORLD_H / 2
      } : {
        x: a(c).x + 0.5,
        y: a(c).y + 0.5
      }, k.panTo(L.x, L.y), k.render();
      const Ie = a(S).getBoundingClientRect(), J = w / t, z = L.x * t, V = L.y * t;
      M(B, {
        zoom: J,
        tileWidth: 1,
        tileHeight: 1,
        worldPixelToScreen: ([ge, X]) => [
          (ge - z) * J + Ie.width / 2,
          (X - V) * J + Ie.height / 2
        ]
      }, true);
    }
    let $ = Wn.list.length;
    vt(() => {
      const Y = Wn.list;
      Y.length > $ && Y.slice($).some(tb) ? Wn.newest() : Y.length > $ && Wn.following && Wn.hold($ - 1), $ = Y.length;
    }), vt(() => {
      const Y = G.quake;
      if (!(!Y.strength || !a(g))) return Tl(a(g), Y.strength, Y.at);
    }), Fr(() => {
      let Y = 0, ye = 0, Fe = false;
      const Ie = new ResizeObserver(() => {
        O(), W();
      });
      a(g) && Ie.observe(a(g));
      let J = false;
      async function z() {
        const ge = G.simulator, X = ge == null ? void 0 : ge.micropolisengine;
        if (!a(S) || !ge || !X || !ge.syncMapViews()) return;
        J = true;
        const re = Lu(a(S), {
          prefer: [
            "canvas"
          ]
        });
        re && (await re.renderer.initialize(a(S), re.context, ge.mapData, ge.mopData, X.WORLD_W, X.WORLD_H, t, t, [
          Ju
        ]), !Fe && (k = re.renderer, O()));
      }
      const V = (ge) => {
        !k && !J && z(), k && ge - ye > 50 && (ye = ge, W()), Y = requestAnimationFrame(V);
      };
      return Y = requestAnimationFrame(V), () => {
        Fe = true, cancelAnimationFrame(Y), Ie.disconnect();
      };
    });
    function le() {
      G.panMapTo(L.x, L.y, true);
    }
    function he(Y) {
      Y.preventDefault(), M(T, false), w = Math.max(2, Math.min(64, w * (Y.deltaY > 0 ? 0.9 : 1.1))), O(), W();
    }
    var Se = t1(), Q = I(Se);
    {
      var ce = (Y) => {
        var ye = Jb(), Fe = mt(ye), Ie = I(Fe), J = C(Ie, 2), z = I(J);
        E(J);
        var V = C(J, 2), ge = C(V, 2), X = I(ge, true);
        E(ge), E(Fe);
        var re = C(Fe, 2), xe = I(re, true);
        E(re), fe((Ae, ze) => {
          Ie.disabled = a(h) <= 0, ae(z, `${a(h) + 1} of ${a(d) ?? ""}`), V.disabled = a(h) >= a(d) - 1, ae(X, Ae), ae(xe, ze);
        }, [
          () => Ml(a(c).month, a(c).year),
          () => is(a(c).index)
        ]), ie("click", Ie, () => Wn.previous()), ie("click", V, () => Wn.next()), j(Y, ye);
      }, Ee = (Y) => {
        var ye = Zb();
        j(Y, ye);
      };
      Me(Q, (Y) => {
        a(c) ? Y(ce) : Y(Ee, -1);
      });
    }
    var ke = C(Q, 2);
    let Ue;
    var we = I(ke);
    Qt(we, (Y) => M(S, Y), () => a(S));
    var Te = C(we, 2);
    {
      var Ce = (Y) => {
        var ye = Qb();
        gt(ye, 21, () => a(x), (Fe) => Fe.id, (Fe, Ie) => {
          cf(Fe, {
            get instance() {
              return a(Ie);
            },
            get viewport() {
              return a(B);
            }
          });
        }), E(ye), j(Y, ye);
      };
      Me(Te, (Y) => {
        a(B) && Y(Ce);
      });
    }
    var ue = C(Te, 2);
    {
      var de = (Y) => {
        var ye = e1(), Fe = I(ye, true);
        E(ye), fe((Ie) => ae(Fe, Ie), [
          () => a(A) ? `Following ${a(v)}` : `${a(v)[0].toUpperCase()}${a(v).slice(1)} is gone`
        ]), j(Y, ye);
      };
      Me(ue, (Y) => {
        a(v) && Y(de);
      });
    }
    E(ke), Qt(ke, (Y) => M(g, Y), () => a(g)), E(Se), fe(() => Ue = ot(ke, 1, "view svelte-1qhr7s7", null, Ue, {
      hidden: !a(f)
    })), ie("pointerdown", we, le), wn("wheel", we, he), j(n, Se), At();
  }
  nn([
    "click",
    "pointerdown"
  ]);
  var r1 = ee("<option> </option>"), i1 = ee('<select class="voice svelte-gb7ov"><option> </option><!></select>');
  function s1(n, e) {
    Et(e, true);
    let t = Mt(e, "sample", 3, ""), r = Mt(e, "yours", 3, false);
    Fr(Nr);
    function i(h) {
      r() ? gm(h) : hm(h), speechSynthesis.cancel();
      const f = t() || (r() ? "This is how you will sound." : "This is how the Machine Room will sound.");
      speechSynthesis.speak(r() ? ym(f) : os(f));
    }
    var o = Rn(), c = mt(o);
    {
      var d = (h) => {
        var f = i1(), b = I(f), v = I(b);
        E(b), b.value = b.__value = "";
        var g = C(b);
        gt(g, 17, () => Tt.voices, (k) => k.voiceURI, (k, w) => {
          var T = r1(), L = I(T);
          E(T);
          var A = {};
          fe(() => {
            ae(L, `${a(w).name ?? ""}${a(w).localService ? "" : " (online)"}`), A !== (A = a(w).name) && (T.value = (T.__value = a(w).name) ?? "");
          }), j(k, T);
        }), E(f);
        var S;
        To(f), fe((k) => {
          me(f, "aria-label", r() ? "Your voice" : "Voice"), me(f, "title", r() ? "The voice that says what you type, when the machine reads aloud" : "The voice the Machine Room speaks with, on every page"), ae(v, `Default (${k ?? ""})`), S !== (S = r() ? Tt.you : Tt.name) && (f.value = (f.__value = r() ? Tt.you : Tt.name) ?? "", ds(f, r() ? Tt.you : Tt.name));
        }, [
          () => r() ? mm() : pm()
        ]), ie("change", f, (k) => i(k.currentTarget.value)), j(h, f);
      };
      Me(c, (h) => {
        Tt.voices.length && h(d);
      });
    }
    j(n, o), At();
  }
  nn([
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
    Su();
    var i = a1();
    gt(i, 5, () => t, (o) => o, (o, c) => {
      const d = Zh(() => Gr[a(c)]);
      var h = o1(), f = I(h), b = C(f);
      Jt(b);
      var v = C(b, 2), g = I(v, true);
      E(v), E(h), fe((S) => {
        me(h, "title", `${a(d).label ?? ""} of every voice, ${a(d).min ?? ""} to ${a(d).max ?? ""}; ${a(d).normal ?? ""} is normal. Double-click to set it back.`), ae(f, `${a(d).label ?? ""} `), me(b, "min", a(d).min), me(b, "max", a(d).max), me(b, "step", a(d).step), Or(b, Tt[a(c)]), ae(g, S);
      }, [
        () => Tt[a(c)].toFixed(2)
      ]), ie("input", b, (S) => xc(a(c), Number(S.currentTarget.value))), ie("change", b, r), ie("dblclick", b, () => {
        xc(a(c), a(d).normal), r();
      }), j(o, h);
    }), E(i), j(n, i), At();
  }
  nn([
    "input",
    "change",
    "dblclick"
  ]);
  var c1 = ee('<span class="status svelte-2nsgm5"> </span>'), u1 = ee(`<div class="sound-settings" data-part="sound-settings" data-panel-body="sound" role="group" aria-label="Sound and speech"><section class="group"><h3 class="group-title">Effects</h3> <div class="indent stack svelte-2nsgm5"><label class="check svelte-2nsgm5"><input type="checkbox"/> Play sound effects</label> <label title="Polite Canadian sorrow: off, a refusal is a quiet boop instead"><input type="checkbox"/> Say "Sorry" when a tool can't</label> <label><span>Volume:</span> <input type="range" min="0" max="1" step="0.05" class="svelte-2nsgm5"/></label></div></section> <section class="group"><h3 class="group-title">Speech</h3> <div class="indent stack svelte-2nsgm5"><label class="check svelte-2nsgm5"><input type="checkbox"/> Speak names of tools and pie items</label> <label><span>Disabled items:</span> <input type="range" min="0" max="1" step="0.05" title="How loud the names of items you cannot choose are" class="svelte-2nsgm5"/></label> <fieldset class="source svelte-2nsgm5"><legend class="svelte-2nsgm5">Spoken with:</legend> <label class="check indent svelte-2nsgm5"><input type="radio" name="speech-source" value="custom"/> Recordings, else the synthesizer</label> <label class="check indent svelte-2nsgm5"><input type="radio" name="speech-source" value="synth"/> The synthesizer only</label></fieldset> <div class="try indent svelte-2nsgm5"><button type="button">Try it</button> <!></div></div></section> <section class="group"><h3 class="group-title">Voice</h3> <div class="indent stack voice svelte-2nsgm5"><!> <!></div></section></div>`);
  function d1(n, e) {
    Et(e, false), Su();
    var t = u1(), r = I(t), i = C(I(r), 2), o = I(i), c = I(o);
    Jt(c), Tn(), E(o);
    var d = C(o, 2);
    let h;
    var f = I(d);
    Jt(f), Tn(), E(d);
    var b = C(d, 2);
    let v;
    var g = C(I(b), 2);
    Jt(g), E(b), E(i), E(r);
    var S = C(r, 2), k = C(I(S), 2), w = I(k), T = I(w);
    Jt(T), Tn(), E(w);
    var L = C(w, 2);
    let A;
    var B = C(I(L), 2);
    Jt(B), E(L);
    var x = C(L, 2), R = C(I(x), 2), O = I(R);
    Jt(O), Tn(), E(R);
    var W = C(R, 2), $ = I(W);
    Jt($), Tn(), E(W), E(x);
    var le = C(x, 2), he = I(le), Se = C(he, 2);
    {
      var Q = (we) => {
        var Te = c1(), Ce = I(Te, true);
        E(Te), fe(() => ae(Ce, ir.last)), j(we, Te);
      };
      Me(Se, (we) => {
        ir.last && we(Q);
      });
    }
    E(le), E(k), E(S);
    var ce = C(S, 2), Ee = C(I(ce), 2), ke = I(Ee);
    s1(ke, {
      sample: "Residential"
    });
    var Ue = C(ke, 2);
    l1(Ue, {}), E(Ee), E(ce), E(t), fe(() => {
      Nn(c, Ft.effects), h = ot(d, 1, "check svelte-2nsgm5", null, h, {
        off: !Ft.effects
      }), Nn(f, Ft.sorry), f.disabled = !Ft.effects, v = ot(b, 1, "slider svelte-2nsgm5", null, v, {
        off: !Ft.effects
      }), Or(g, Ft.volume), g.disabled = !Ft.effects, Nn(T, Ft.speech), A = ot(L, 1, "slider svelte-2nsgm5", null, A, {
        off: !Ft.speech
      }), Or(B, Ft.disabledVolume), B.disabled = !Ft.speech, x.disabled = !Ft.speech, Nn(O, Ft.speechSource === "custom"), Nn($, Ft.speechSource === "synth"), he.disabled = !Ft.speech;
    }), ie("change", c, (we) => Wr({
      effects: we.currentTarget.checked
    })), ie("change", f, (we) => Wr({
      sorry: we.currentTarget.checked
    })), ie("input", g, (we) => Wr({
      volume: Number(we.currentTarget.value)
    })), ie("change", T, (we) => Wr({
      speech: we.currentTarget.checked
    })), ie("input", B, (we) => Wr({
      disabledVolume: Number(we.currentTarget.value)
    })), ie("change", O, () => Wr({
      speechSource: "custom"
    })), ie("change", $, () => Wr({
      speechSource: "synth"
    })), ie("click", he, function(...we) {
      Im == null ? void 0 : Im.apply(this, we);
    }), j(n, t), At();
  }
  nn([
    "change",
    "input",
    "click"
  ]);
  const Vs = {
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
      body: nd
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
  var f1 = ee('<div class="release svelte-f6d2vr" role="status">Release<br/>to<br/> </div>'), h1 = ee('<button type="button" class="chip svelte-f6d2vr"> </button>'), p1 = ee('<div role="status"> </div>'), m1 = ee(`<section data-shake=""><header role="button" tabindex="0" aria-haspopup="menu" title="Press for the panel's pie: up, down, top, bottom, fit, close" class="svelte-f6d2vr"><h2 class="svelte-f6d2vr"> </h2> <button type="button" class="close svelte-f6d2vr" title="Close">\xD7</button></header> <div><!></div> <div class="edge svelte-f6d2vr" role="separator" aria-orientation="horizontal" title="Drag to resize; double-click for its own height"></div></section>`), g1 = ee('<aside><!> <div role="separator" aria-orientation="vertical" aria-label="Resize panels"></div> <nav aria-label="Panels" data-shake=""></nav> <!> <div role="separator" aria-orientation="horizontal" aria-label="Make the panel buttons shorter or taller" title="Click to hide the panel buttons or bring them back; drag to make them shorter or taller"></div> <div><!> <div class="panels-space svelte-f6d2vr" aria-hidden="true">Click here for the menu of panels</div></div></aside>'), v1 = ee('<div role="separator" aria-orientation="vertical" aria-label="Pull out the panels" title="Pull out the panels"></div> <!> <button type="button" class="toggle svelte-f6d2vr" data-shake=""> </button> <!> <!>', 1);
  function y1(n, e) {
    Et(e, true);
    let t = q(null);
    vt(() => {
      py() && sr(() => Ti("budget"));
    });
    let r = q(null);
    vt(() => {
      const z = yo.panel;
      yo.at, z && _u().then(() => {
        var _a2;
        const V = (_a2 = a(t)) == null ? void 0 : _a2.querySelector(`[data-stack-panel="${z}"]`);
        V == null ? void 0 : V.scrollIntoView({
          block: "nearest",
          behavior: "smooth"
        }), V == null ? void 0 : V.animate([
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
        }), M(r, z, true), setTimeout(() => M(r, null), 1200);
      });
    });
    const i = "micropolis-strip-height";
    function o() {
      try {
        const z = Number(localStorage.getItem(i));
        return localStorage.getItem(i) !== null && Number.isFinite(z) && z >= 0 ? z : null;
      } catch {
        return null;
      }
    }
    let c = q(Ct(o())), d = q(null), h = q(false);
    function f(z) {
      M(c, z === null ? null : Math.max(0, Math.round(z)), true);
      try {
        a(c) === null ? localStorage.removeItem(i) : localStorage.setItem(i, String(a(c)));
      } catch {
      }
    }
    let b = q(null);
    function v(z) {
      if (z.button !== 0 || !a(d)) return;
      z.preventDefault();
      const V = z.currentTarget;
      V.setPointerCapture(z.pointerId), M(h, true);
      const ge = z.clientY, X = a(d).getBoundingClientRect().height, re = a(d).scrollHeight;
      M(b, a(c) === 0 ? "open" : "close", true);
      let xe = false;
      const Ae = (Ne) => {
        if (!xe && Math.abs(Ne.clientY - ge) < 4) return;
        xe = true, M(b, null);
        const ht = X + (Ne.clientY - ge);
        f(ht >= re ? null : ht);
      }, ze = () => {
        a(b) === "close" ? f(0) : a(b) === "open" && f(null), M(b, null), M(h, false), V.removeEventListener("pointermove", Ae), V.removeEventListener("pointerup", ze), V.removeEventListener("pointercancel", ze);
      };
      V.addEventListener("pointermove", Ae), V.addEventListener("pointerup", ze), V.addEventListener("pointercancel", ze);
    }
    const g = se(() => a(c) !== null && a(c) < 30);
    let S = q(null);
    vt(() => (Wc({
      get: () => {
        var _a2;
        return ((_a2 = a(S)) == null ? void 0 : _a2.scrollTop) ?? 0;
      },
      set: (z) => {
        var _a2;
        return (_a2 = a(S)) == null ? void 0 : _a2.scrollTo({
          top: z,
          behavior: "smooth"
        });
      }
    }), () => Wc(null)));
    let k = q(null);
    function w(z) {
      var _a2;
      const V = el(z, -1) < 0, ge = el(z, 1) < 0, X = ut.entries.findIndex((xe) => xe.panel === z), re = (xe, Ae, ze = false, Ne) => ({
        label: xe,
        action: Ae,
        ...Ne ? {
          about: Ne
        } : {},
        ...ze ? {
          disabled: true
        } : {}
      });
      return yi({
        count: 6,
        first: 0,
        clockwise: true,
        label: Vs[z].title
      }, [
        re("Up", "up", V, "Up past the panel above"),
        re("Close", "close", false, "Close this panel"),
        re("Fit", "fit", ((_a2 = ut.entries[X]) == null ? void 0 : _a2.height) === void 0, "Back to its own height"),
        re("Down", "down", ge, "Down past the panel below"),
        re("Bottom", "bottom", ge, "To the bottom of the stack"),
        re("Top", "top", V, "To the top of the stack")
      ]);
    }
    vt(() => {
      if (a(k)) return bo();
    });
    function T(z, V) {
      z.button !== 0 && z.button !== 2 || z.target.closest("button") || (z.preventDefault(), z.currentTarget.setPointerCapture(z.pointerId), M(k, {
        id: V,
        pie: w(V),
        at: {
          x: z.clientX,
          y: z.clientY
        },
        pressed: true
      }, true));
    }
    function L(z, V) {
      if (z.key !== "Enter" && z.key !== " " || z.target !== z.currentTarget) return;
      z.preventDefault();
      const ge = z.currentTarget.getBoundingClientRect();
      M(k, {
        id: V,
        pie: w(V),
        at: {
          x: ge.left + ge.width / 2,
          y: ge.top + ge.height / 2
        },
        pressed: false
      }, true);
    }
    function A(z, V) {
      var _a2;
      const ge = (_a2 = a(k)) == null ? void 0 : _a2.id;
      if (M(k, null), !(!ge || typeof (V == null ? void 0 : V.action) != "string")) switch (ho(), V.action) {
        case "up":
          Bc(ge, -1);
          break;
        case "down":
          Bc(ge, 1);
          break;
        case "top":
          $c(ge, "top");
          break;
        case "bottom":
          $c(ge, "bottom");
          break;
        case "fit":
          Ji(ge, null);
          break;
        case "close":
          ls(ge, false);
          break;
      }
    }
    function B() {
      M(k, null), po();
    }
    function x(z, V) {
      var _a2;
      const ge = z.currentTarget, X = (_a2 = ge.parentElement) == null ? void 0 : _a2.querySelector(".body");
      if (!X) return;
      z.preventDefault(), ge.setPointerCapture(z.pointerId);
      const re = z.clientY, xe = X.getBoundingClientRect().height, Ae = (Ne) => Ji(V, xe + (Ne.clientY - re)), ze = () => {
        ge.removeEventListener("pointermove", Ae), ge.removeEventListener("pointerup", ze);
      };
      ge.addEventListener("pointermove", Ae), ge.addEventListener("pointerup", ze);
    }
    const R = 60, O = 6;
    let W = q(null), $ = q(false);
    function le(z, V = false) {
      M($, true);
      const ge = z.currentTarget;
      ge.setPointerCapture(z.pointerId);
      const X = z.clientX, re = z.clientY, xe = ut.width, Ae = xe <= di && !V;
      M(W, Ae ? "close" : null, true);
      let ze = false;
      const Ne = (K) => {
        if (!ze && Math.abs(K.clientX - X) < 4) return;
        ze = true;
        const ve = xe + (X - K.clientX);
        M(W, Ae ? ve > di + O ? null : "close" : ve < di - R ? "close" : null, true), Ds(ve);
      }, ht = () => {
        ge.removeEventListener("pointermove", Ne), ge.removeEventListener("pointerup", ht), ge.removeEventListener("pointercancel", ht), a(W) === "close" && (Ds(xe), Ks(false)), M(W, null), M($, false), V && !ze && M(Se, {
          at: {
            x: X,
            y: re
          },
          pressed: false
        }, true);
      };
      ge.addEventListener("pointermove", Ne), ge.addEventListener("pointerup", ht), ge.addEventListener("pointercancel", ht);
    }
    function he(z) {
      const V = z.target;
      if (!(V !== z.currentTarget && !V.classList.contains("panels") && !V.closest(".panels-space"))) {
        if (z.preventDefault(), z.button === 2) {
          z.currentTarget.setPointerCapture(z.pointerId), M(Se, {
            at: {
              x: z.clientX,
              y: z.clientY
            },
            pressed: true
          }, true);
          return;
        }
        z.button === 0 && le(z, true);
      }
    }
    let Se = q(null);
    const Q = se(() => yi({
      count: ut.entries.length,
      first: 0,
      clockwise: true,
      label: "Panels"
    }, ut.entries.map((z) => ({
      label: Vs[z.panel].title,
      action: `toggle:${z.panel}`,
      checked: z.open
    }))));
    function ce(z, V) {
      M(Se, null), ho();
      const ge = typeof (V == null ? void 0 : V.action) == "string" ? V.action.replace(/^toggle:/, "") : "";
      ge && Uc(ge);
    }
    function Ee() {
      M(Se, null), po();
    }
    vt(() => {
      if (a(Se)) return bo();
    });
    function ke(z) {
      if (ut.shown) return;
      M($, true);
      const V = z.currentTarget;
      V.setPointerCapture(z.pointerId);
      const ge = z.clientX;
      Ds(di), Ks(true), M(W, "open");
      const X = (xe) => {
        Ds(Math.max(di, ge - xe.clientX));
      }, re = () => {
        V.removeEventListener("pointermove", X), V.removeEventListener("pointerup", re), V.removeEventListener("pointercancel", re), M(W, null), M($, false);
      };
      V.addEventListener("pointermove", X), V.addEventListener("pointerup", re), V.addEventListener("pointercancel", re);
    }
    var Ue = v1(), we = mt(Ue);
    let Te;
    var Ce = C(we, 2);
    {
      var ue = (z) => {
        var V = g1();
        let ge, X;
        var re = I(V);
        {
          var xe = (H) => {
            var oe = f1(), Pe = C(I(oe), 4, true);
            E(oe), fe(() => ae(Pe, a(W) === "open" ? "Open" : "Close")), j(H, oe);
          };
          Me(re, (H) => {
            a(W) && H(xe);
          });
        }
        var Ae = C(re, 2);
        let ze;
        var Ne = C(Ae, 2);
        let ht, K;
        gt(Ne, 21, () => ut.entries, (H) => H.panel, (H, oe) => {
          var Pe = h1(), He = I(Pe, true);
          E(Pe), fe(() => {
            me(Pe, "aria-pressed", a(oe).open), ae(He, Vs[a(oe).panel].title);
          }), ie("click", Pe, () => Uc(a(oe).panel)), j(H, Pe);
        }), E(Ne), Qt(Ne, (H) => M(d, H), () => a(d));
        var ve = C(Ne, 2);
        {
          var Z = (H) => {
            var oe = p1();
            let Pe;
            var He = I(oe);
            E(oe), fe(() => {
              Pe = ot(oe, 1, "strip-release svelte-f6d2vr", null, Pe, {
                opening: a(b) === "open"
              }), ae(He, `Release to ${a(b) === "open" ? "Open" : "Close"}`);
            }), j(H, oe);
          };
          Me(ve, (H) => {
            a(b) && H(Z);
          });
        }
        var Ge = C(ve, 2);
        let Ze;
        var et = C(Ge, 2);
        let it;
        var yt = I(et);
        gt(yt, 19, () => ut.entries, (H) => H.panel, (H, oe) => {
          var Pe = Rn(), He = mt(Pe);
          {
            var tt = (at) => {
              const Qe = se(() => Vs[a(oe).panel]);
              var pt = m1();
              let Dt;
              var je = I(pt), nt = I(je), rn = I(nt, true);
              E(nt);
              var sn = C(nt, 2);
              E(je);
              var jt = C(je, 2);
              let rt, on;
              var Xt = I(jt);
              ep(Xt, () => a(Qe).body, (Wt, un) => {
                un(Wt, {});
              }), E(jt);
              var Gt = C(jt, 2);
              E(pt), fe(() => {
                Dt = ot(pt, 1, "panel svelte-f6d2vr", null, Dt, {
                  flash: a(r) === a(oe).panel
                }), me(pt, "data-stack-panel", a(oe).panel), me(pt, "aria-label", a(Qe).title), me(je, "aria-label", `${a(Qe).title ?? ""}: panel menu`), ae(rn, a(Qe).title), me(sn, "aria-label", `Close ${a(Qe).title ?? ""}`), rt = ot(jt, 1, "body svelte-f6d2vr", null, rt, {
                  sized: a(oe).height !== void 0
                }), on = xt(jt, "", on, {
                  height: a(oe).height !== void 0 ? `${a(oe).height}px` : null
                }), me(Gt, "aria-label", `Resize ${a(Qe).title ?? ""}`);
              }), ie("pointerdown", je, (Wt) => T(Wt, a(oe).panel)), ie("keydown", je, (Wt) => L(Wt, a(oe).panel)), ie("contextmenu", je, (Wt) => Wt.preventDefault()), ie("click", sn, () => ls(a(oe).panel, false)), ie("pointerdown", Gt, (Wt) => x(Wt, a(oe).panel)), ie("dblclick", Gt, () => Ji(a(oe).panel, null)), j(at, pt);
            };
            Me(He, (at) => {
              a(oe).open && at(tt);
            });
          }
          j(H, Pe);
        }), Tn(2), E(et), Qt(et, (H) => M(S, H), () => a(S)), E(V), Qt(V, (H) => M(t, H), () => a(t)), fe(() => {
          ge = ot(V, 1, "stack svelte-f6d2vr", null, ge, {
            closing: a(W) === "close",
            opening: a(W) === "open"
          }), me(V, "aria-label", `${ut.name ?? ""} panels`), X = xt(V, "", X, {
            width: `${ut.width ?? ""}px`
          }), ze = ot(Ae, 1, "resize svelte-f6d2vr", null, ze, {
            active: a($)
          }), ht = ot(Ne, 1, "strip svelte-f6d2vr", null, ht, {
            hidden: a(c) === 0,
            releasing: a(b) === "close"
          }), K = xt(Ne, "", K, {
            height: a(c) !== null ? `${a(c)}px` : null
          }), Ze = ot(Ge, 1, "strip-edge svelte-f6d2vr", null, Ze, {
            active: a(h)
          }), it = ot(et, 1, "panels svelte-f6d2vr", null, it, {
            "strip-low": a(g)
          });
        }), ie("pointerdown", V, he), ie("pointerdown", Ae, le), ie("pointerdown", Ge, v), wn("wheel", et, function(...H) {
          ry == null ? void 0 : ry.apply(this, H);
        }), j(z, V);
      };
      Me(Ce, (z) => {
        ut.shown && z(ue);
      });
    }
    var de = C(Ce, 2), Y = I(de, true);
    E(de);
    var ye = C(de, 2);
    {
      var Fe = (z) => {
        {
          let V = se(() => _o && a(Se).pressed);
          wo(z, {
            get pie() {
              return a(Q);
            },
            get at() {
              return a(Se).at;
            },
            get pressed() {
              return a(Se).pressed;
            },
            get lock() {
              return a(V);
            },
            onchoose: ce,
            oncancel: Ee,
            onhighlight: (ge, X) => fo(X)
          });
        }
      };
      Me(ye, (z) => {
        a(Se) && z(Fe);
      });
    }
    var Ie = C(ye, 2);
    {
      var J = (z) => {
        {
          let V = se(() => _o && a(k).pressed);
          wo(z, {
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
              return a(V);
            },
            onchoose: A,
            oncancel: B,
            onhighlight: (ge, X) => fo(X)
          });
        }
      };
      Me(Ie, (z) => {
        a(k) && z(J);
      });
    }
    fe(() => {
      Te = ot(we, 1, "grip svelte-f6d2vr", null, Te, {
        active: a($),
        open: ut.shown
      }), me(de, "aria-expanded", ut.shown), me(de, "title", ut.shown ? "Hide the panels" : "Show the panels"), me(de, "aria-label", ut.shown ? "Hide the panels" : "Show the panels"), ae(Y, ut.shown ? "\xBB" : "\xAB");
    }), ie("pointerdown", we, ke), ie("click", de, () => Ks(!ut.shown)), j(n, Ue), At();
  }
  nn([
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
      Lt.setActiveTool(O);
    }
    const r = 4, i = 6;
    let o = q(null), c = q(false), d = q(null), h = q(null), f = q(null), b = q(false), v = q(false);
    vt(() => {
      const O = a(h);
      if (!O) return;
      const W = () => {
        const le = O.offsetWidth - O.clientWidth;
        if (M(b, le <= 0 && O.scrollHeight > O.clientHeight, true), le <= 0) {
          M(f, null);
          return;
        }
        const he = O.style.width;
        O.style.width = "max-content";
        const Se = O.getBoundingClientRect().width;
        O.style.width = he, M(f, Math.ceil(Se + le), true);
      }, $ = new ResizeObserver(W);
      return $.observe(O), W(), () => $.disconnect();
    });
    function g(O) {
      var _a2;
      M(c, true);
      const W = O.currentTarget;
      W.setPointerCapture(O.pointerId);
      const $ = O.clientX, le = qt.width, he = ((_a2 = a(d)) == null ? void 0 : _a2.getBoundingClientRect().width) ?? Er, Se = he <= Er + 1;
      M(o, Se ? "close" : null, true);
      const Q = (Ee) => {
        const ke = he + (Ee.clientX - $);
        M(o, Se ? ke > Er + i ? null : "close" : ke < Er - r ? "close" : null, true), ui(ke);
      }, ce = () => {
        W.removeEventListener("pointermove", Q), W.removeEventListener("pointerup", ce), W.removeEventListener("pointercancel", ce), a(o) === "close" && (ui(le), Gs()), M(o, null), M(c, false);
      };
      W.addEventListener("pointermove", Q), W.addEventListener("pointerup", ce), W.addEventListener("pointercancel", ce);
    }
    function S(O) {
      const W = O.target;
      O.button !== 0 || W !== O.currentTarget && !W.classList.contains("tools") || (O.preventDefault(), g(O));
    }
    function k(O) {
      if (qt.shown) return;
      M(c, true);
      const W = O.currentTarget;
      W.setPointerCapture(O.pointerId);
      const $ = O.clientX;
      ui(Er), Gs(), M(o, "open");
      const le = (Se) => {
        ui(Math.max(Er, Se.clientX - $));
      }, he = () => {
        W.removeEventListener("pointermove", le), W.removeEventListener("pointerup", he), W.removeEventListener("pointercancel", he), M(o, null), M(c, false);
      };
      W.addEventListener("pointermove", le), W.addEventListener("pointerup", he), W.addEventListener("pointercancel", he);
    }
    var w = x1(), T = mt(w);
    let L;
    var A = C(T, 2), B = I(A, true);
    E(A);
    var x = C(A, 2);
    {
      var R = (O) => {
        var W = k1();
        let $, le;
        var he = I(W);
        {
          var Se = (ue) => {
            var de = w1(), Y = C(I(de), 4, true);
            E(de), fe(() => ae(Y, a(o) === "open" ? "Open" : "Close")), j(ue, de);
          };
          Me(he, (ue) => {
            a(o) && ue(Se);
          });
        }
        var Q = C(he, 2);
        let ce;
        var Ee = C(Q, 2);
        let ke;
        var Ue = I(Ee);
        Sr(Ue, (ue, de) => xr == null ? void 0 : xr(ue, de), () => `The tool pie: every tool around the pointer. Press the right button anywhere on the map, flick toward a tool, let go.
\u2022 Shift-drag (or middle-drag) moves the map.
\u2022 Hold Ctrl to draw straight.
\u2022 Wheel zooms.
\u2022 Space pauses, 1 to 9 set the speed.
\u2022 - and = change the tile set.
\u2022 Know the pie? Drag this palette's edge closed for more map. Press ? for every key.`), Tn(), E(Ee);
        var we = C(Ee, 2);
        let Te;
        gt(we, 21, () => wl, (ue) => ue.id, (ue, de) => {
          var Y = S1(), ye = mt(Y);
          {
            var Fe = (J) => {
              var z = b1(), V = I(z, true);
              E(z), fe(() => ae(V, a(de).label)), j(J, z);
            };
            Me(ye, (J) => {
              a(de).label && J(Fe);
            });
          }
          var Ie = C(ye, 2);
          gt(Ie, 17, () => a(de).tools, (J) => J.id, (J, z) => {
            var V = _1();
            let ge;
            var X = I(V), re = I(X, true);
            E(X);
            var xe = C(X, 2), Ae = I(xe, true);
            E(xe);
            var ze = C(xe, 2), Ne = I(ze, true);
            E(ze), E(V), fe((ht, K) => {
              ge = ot(V, 1, "tool-item svelte-1dqac8y", null, ge, {
                active: Lt.activeToolId === a(z).id
              }), V.disabled = a(z).disabled, me(V, "title", ht), ae(re, a(z).shortcut ? `${a(z).shortcut}:` : ""), ae(Ae, a(z).label), ae(Ne, K);
            }, [
              () => a(z).disabled ? `${a(z).label}: not yet` : `${a(z).shortcut}: ${Uu(a(z))}`,
              () => _l(a(z))
            ]), ie("click", V, () => t(a(z).id)), j(J, V);
          }), j(ue, Y);
        }), E(we), Qt(we, (ue) => M(h, ue), () => a(h));
        var Ce = C(we, 2);
        Tn(2), E(W), Qt(W, (ue) => M(d, ue), () => a(d)), fe(() => {
          $ = ot(W, 1, "toolbar svelte-1dqac8y", null, $, {
            closing: a(o) === "close",
            opening: a(o) === "open",
            sized: qt.width !== null
          }), le = xt(W, "", le, {
            width: qt.width !== null ? `${qt.width}px` : null,
            "min-width": qt.width === null && a(f) ? `${a(f)}px` : null
          }), ce = ot(Q, 1, "resize svelte-1dqac8y", null, ce, {
            active: a(c)
          }), ke = ot(Ee, 1, "title svelte-1dqac8y", null, ke, {
            under: a(v)
          }), Te = ot(we, 1, "tools svelte-1dqac8y", null, Te, {
            "overlay-bar": a(b)
          });
        }), ie("pointerdown", W, S), ie("pointerdown", Q, g), ie("dblclick", Q, () => ui(null)), ie("pointerdown", Ue, (ue) => {
          ue.preventDefault(), ue.currentTarget.setPointerCapture(ue.pointerId), Dc(ue.clientX, ue.clientY);
        }), ie("contextmenu", Ue, (ue) => ue.preventDefault()), ie("keydown", Ue, (ue) => {
          if (ue.key !== "Enter" && ue.key !== " ") return;
          ue.preventDefault();
          const de = ue.currentTarget.getBoundingClientRect();
          Dc(de.left + de.width / 2, de.top + de.height / 2);
        }), wn("scroll", we, (ue) => M(v, ue.currentTarget.scrollTop > 0)), ie("click", Ce, function(...ue) {
          Dm == null ? void 0 : Dm.apply(this, ue);
        }), j(O, W);
      };
      Me(x, (O) => {
        qt.shown && O(R);
      });
    }
    fe(() => {
      L = ot(T, 1, "grip svelte-1dqac8y", null, L, {
        active: a(c),
        open: qt.shown
      }), me(A, "aria-expanded", qt.shown), me(A, "title", qt.shown ? "Hide the tools (the tool pie has them all)" : "Show the tools"), me(A, "aria-label", qt.shown ? "Hide the tools" : "Show the tools"), ae(B, qt.shown ? "\xAB" : "\xBB");
    }), ie("pointerdown", T, k), ie("click", A, function(...O) {
      Gs == null ? void 0 : Gs.apply(this, O);
    }), j(n, w), At();
  }
  nn([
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
      S < 0 || (lf({
        index: S,
        important: G.messageImportant
      }) && Wn.show(S) ? Ti("notice") : Ti("messages"));
    }
    const r = "Welcome to Micropolis.", i = se(() => G.messageIndex >= 0 ? is(G.messageIndex) : r), o = se(() => G.messageIndex >= 0 && G.messageX >= 0);
    var c = A1();
    let d;
    var h = I(c), f = I(h), b = I(f, true);
    E(f);
    var v = C(f, 2);
    {
      var g = (S) => {
        var k = E1(), w = I(k);
        E(k), fe(() => ae(w, `(${G.messageX ?? ""}, ${G.messageY ?? ""})`)), j(S, k);
      };
      Me(v, (S) => {
        a(o) && S(g);
      });
    }
    E(h), E(c), fe(() => {
      d = ot(c, 1, "message-bar svelte-zc36ri", null, d, {
        important: G.messageImportant
      }), h.disabled = G.messageIndex < 0, ae(b, a(i));
    }), ie("click", h, t), j(n, c), At();
  }
  nn([
    "click"
  ]);
  const uu = [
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
  ], du = (n) => uu[n - 1] ?? uu[0], Vi = (n) => M1[n - 1] ?? String(n);
  var C1 = ee('<div class="zone-panel svelte-149p5rt" data-shake="" role="dialog"><div class="zone-header svelte-149p5rt"><span class="zone-title svelte-149p5rt"> </span> <span class="zone-tile svelte-149p5rt"> </span> <button type="button" class="zone-close svelte-149p5rt">Close</button></div> <dl class="zone-stats svelte-149p5rt"><div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Density</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Land value</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Crime</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Pollution</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Growth</dt> <dd class="svelte-149p5rt"> </dd></div></dl></div>');
  function I1(n, e) {
    Et(e, true);
    const t = se(() => G.zoneStatus);
    function r() {
      G.clearZoneStatus();
    }
    var i = Rn(), o = mt(i);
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
        var B = C(T, 2), x = C(I(B), 2), R = I(x, true);
        E(x), E(B);
        var O = C(B, 2), W = C(I(O), 2), $ = I(W, true);
        E(W), E(O);
        var le = C(O, 2), he = C(I(le), 2), Se = I(he, true);
        E(he), E(le);
        var Q = C(le, 2), ce = C(I(Q), 2), Ee = I(ce, true);
        E(ce), E(Q), E(w), E(h), fe((ke, Ue, we, Te, Ce, ue, de) => {
          me(h, "aria-label", `Zone query: ${ke ?? ""}`), ae(v, Ue), ae(S, `Tile ${a(t).x ?? ""}, ${a(t).y ?? ""}`), ae(A, we), ae(R, Te), ae($, Ce), ae(Se, ue), ae(Ee, de);
        }, [
          () => du(a(t).tileCategory),
          () => du(a(t).tileCategory),
          () => Vi(a(t).populationDensity),
          () => Vi(a(t).landValue),
          () => Vi(a(t).crimeRate),
          () => Vi(a(t).pollution),
          () => Vi(a(t).growthRate)
        ]), ie("click", k, r), j(d, h);
      };
      Me(o, (d) => {
        a(t).visible && Lt.activeToolId === "query" && d(c);
      });
    }
    j(n, i), At();
  }
  nn([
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
        const A = L - h, B = T - f;
        if (A * A + B * B > v) continue;
        const x = 1 - Math.sqrt(A * A + B * B) / b, R = (T * this.width + L) * 4, O = c * x;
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
        const b = (f + 0.5) * this.scale / o, v = (h + 0.5) * this.scale / c, g = Math.min(t - 1, Math.max(0, Math.floor(b))), S = Math.min(r - 1, Math.max(0, Math.floor(v))), k = e[S * t + g] ?? 0, w = d > 0 ? k / d : 0, [T, L, A, B] = i(w), x = (h * this.width + f) * 4;
        this.data[x] = T, this.data[x + 1] = L, this.data[x + 2] = A, this.data[x + 3] = B;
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
  const Pi = /* @__PURE__ */ new Map();
  function F1(n, e, t, r) {
    let i = Pi.get(n);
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
    }, Pi.set(n, i)), i.layer;
  }
  function N1(n) {
    var _a2;
    return (_a2 = Pi.get(n)) == null ? void 0 : _a2.layer;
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
    ]), B = L - w, x = A - T;
    n.save(), n.globalCompositeOperation = r, n.drawImage(i, v, g, S, k, w, T, B, x), n.restore();
  }
  function U1() {
    for (const n of Pi.values()) n.animate && n.layer.step();
  }
  function B1() {
    return [
      ...Pi.keys()
    ];
  }
  function $1(n) {
    var _a2;
    return ((_a2 = Pi.get(n)) == null ? void 0 : _a2.blend) ?? "source-over";
  }
  var W1 = ee('<canvas class="atmospheric-layer-canvas svelte-kh3ffg" aria-hidden="true"></canvas>');
  function z1(n, e) {
    Et(e, true);
    let t = q(null);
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
    return Qt(o, (c) => M(t, c), () => a(t)), j(n, o), At(i);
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
      const d = ov(e, c.type);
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
  const fu = {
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
  function uf(n, e, t, r) {
    const i = [];
    let o = e;
    const c = n.toUpperCase();
    for (const d of c) {
      const h = fu[d] ?? fu[" "];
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
  function df(n, e) {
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
  ], q1 = "skywriting-smoke", Ys = 14, X1 = 0.55, G1 = 8, K1 = 2;
  let fr = q(false), hr = q(960), pr = q(320), mi = q(0), Yl = q("#ff6688"), Cr = q(false), Cn = q(null);
  const hu = /* @__PURE__ */ new Set();
  function ff() {
    const n = G.wasmModule, e = 16;
    return {
      w: ((n == null ? void 0 : n.WORLD_W) ?? 120) * e,
      h: ((n == null ? void 0 : n.WORLD_H) ?? 100) * e
    };
  }
  function J1() {
    const { w: n, h: e } = ff();
    return F1(q1, n, e, {
      animate: true
    });
  }
  function pu(n, e, t) {
    J1().depositHex(n, e, t, X1, G1);
  }
  function hf() {
    return M(fr, !a(fr)), a(fr) && M(Cn, null), a(fr);
  }
  function mu() {
    return a(fr);
  }
  function Z1(n) {
    if (!a(fr) || n.target instanceof HTMLInputElement || n.target instanceof HTMLTextAreaElement) return false;
    const e = n.key;
    return e === "ArrowLeft" ? (M(hr, a(hr) - Ys), M(mi, Math.PI, true), M(Cr, true), n.preventDefault(), true) : e === "ArrowRight" ? (M(hr, a(hr) + Ys), M(mi, 0), M(Cr, true), n.preventDefault(), true) : e === "ArrowUp" ? (M(pr, a(pr) - Ys), M(mi, -Math.PI / 2), M(Cr, true), n.preventDefault(), true) : e === "ArrowDown" ? (M(pr, a(pr) + Ys), M(mi, Math.PI / 2), M(Cr, true), n.preventDefault(), true) : e === " " ? (M(Cr, true), n.preventDefault(), true) : e.length === 1 && /[a-zA-Z0-9!?.\- ]/.test(e) ? (e_(e), n.preventDefault(), true) : false;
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
    const t = uf(n, a(hr), a(pr), 12), r = df(t, 4);
    r.length !== 0 && M(Cn, {
      text: n,
      color: a(Yl),
      path: r,
      index: 0
    }, true);
  }
  function pf(n, e = {}) {
    const { w: t, h: r } = ff(), i = e.pixelScale ?? 12, o = uf(n, e.centerWorldX ?? t * 0.15, e.centerWorldY ?? r * 0.2, i), c = df(o, 4);
    c.length !== 0 && (M(hr, c[0].x, true), M(pr, c[0].y, true), M(Cn, {
      text: n,
      color: e.color ?? a(Yl),
      path: c,
      index: 0
    }, true), mf());
  }
  function t_() {
    if (U1(), a(fr) && a(Cr) && pu(a(hr), a(pr), a(Yl)), a(Cn)) {
      for (let n = 0; n < K1 && a(Cn).index < a(Cn).path.length; n++) {
        const e = a(Cn).path[a(Cn).index];
        a(Cn).index += 1, M(hr, e.x, true), M(pr, e.y, true), M(mi, e.heading, true), pu(e.x, e.y, a(Cn).color);
      }
      a(Cn).index >= a(Cn).path.length && M(Cn, null);
    }
    mf();
  }
  function mf() {
    const n = [];
    (a(fr) || a(Cn)) && n.push({
      id: "skywriting-airplane",
      source: "plugin",
      manifestId: "airplane",
      packId: "classic",
      frame: 2,
      worldX: a(hr),
      worldY: a(pr),
      heading: a(mi),
      zIndex: 100
    }), em(n);
  }
  function n_() {
    const n = G.cityPop;
    for (const e of j1) n >= e.pop && !hu.has(e.pop) && (hu.add(e.pop), pf(e.message, {
      color: e.color
    }));
  }
  var r_ = ee("<!> <!>", 1), i_ = ee('<div class="software-sprite-layer svelte-ulsoaj" aria-hidden="true"><!></div>');
  function s_(n, e) {
    Et(e, true);
    let t = Mt(e, "simulator", 3, null), r = Mt(e, "draw", 3, true), i = q(null);
    const o = se(ss), c = se(() => e.getViewport() ?? null);
    function d() {
      var _a2, _b2;
      const S = ((_a2 = t()) == null ? void 0 : _a2.micropolis) ?? null;
      S && Qp(H1(S, "classic")), n_(), t_(), (_b2 = a(i)) == null ? void 0 : _b2.refresh();
    }
    function h(S) {
      if (S.key === "`" || S.key === "F9") {
        const k = hf();
        console.info(`Skywriting pilot: ${k ? "ON" : "OFF"} (arrows + space = smoke, type letters to paint)`), S.preventDefault();
        return;
      }
      mu() && Z1(S);
    }
    function f(S) {
      mu() && Q1(S);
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
    wn("keydown", Lr, h), wn("keyup", Lr, f);
    var v = I(b);
    {
      var g = (S) => {
        var k = r_(), w = mt(k);
        Qt(z1(w, {
          get viewport() {
            return a(c);
          }
        }), (A) => M(i, A, true), () => a(i));
        var T = C(w, 2);
        {
          var L = (A) => {
            var B = Rn(), x = mt(B);
            gt(x, 17, () => a(o), (R) => R.id, (R, O) => {
              cf(R, {
                get instance() {
                  return a(O);
                },
                get viewport() {
                  return a(c);
                }
              });
            }), j(A, B);
          };
          Me(T, (A) => {
            r() && A(L);
          });
        }
        j(S, k);
      };
      Me(v, (S) => {
        a(c) && S(g);
      });
    }
    E(b), j(n, b), At();
  }
  var o_ = ee("<div></div>"), a_ = ee('<div class="cursor-label svelte-fhhs4o"> </div>'), l_ = ee('<div class="cursor-avatar svelte-fhhs4o" aria-hidden="true"></div>'), c_ = ee("<!> <!> <!>", 1), u_ = ee('<div class="cursor-layer-root" aria-hidden="true"></div>'), d_ = ee('<div class="cursor-layer-dev svelte-fhhs4o" aria-hidden="true"></div>'), f_ = ee("<!> <!>", 1);
  function h_(n, e) {
    Et(e, true);
    let t = Mt(e, "backend", 3, "dom"), r = Mt(e, "presences", 19, () => []), i = Mt(e, "dev", 3, false), o = Mt(e, "domFrameRects", 19, () => ({}));
    const c = se(() => t() === "webgpu" || t() === "both"), d = se(() => t() === "dom" || t() === "svg" || t() === "both");
    vt(() => {
      a(c) && e.sink && e.sink.setPresences(r());
    });
    const h = Ct(Lp()), f = se(() => r().filter((R) => {
      var _a2;
      return R.visible ? (((_a2 = R.representations.dom) == null ? void 0 : _a2.length) ?? 0) > 0 ? true : a(d) && R.anchorSpace === "world-tile" : false;
    }));
    function b(R) {
      var _a2;
      const O = R.playerId, W = [];
      return R.anchorSpace === "world-tile" && W.push(`editing-tool-cursor/${O}/inner/bounds`, `editing-tool-cursor/${O}/outer/bounds`), (R.anchorSpace === "screen" || ((_a2 = R.avatar) == null ? void 0 : _a2.attachTo) === "pointer") && W.push(`pointer-cursors/${O}/hotspot/point`), R.avatar && W.push(`player-avatars/${O}/icon/bounds`), W;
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
        const W = e.stage.measurePatch(O, h.frame);
        Rp(h, W);
      }
    }
    function w(R) {
      return h.values[R];
    }
    vt(() => {
      r(), e.localPointer, k();
    });
    var T = f_(), L = mt(T);
    {
      var A = (R) => {
        var O = u_();
        gt(O, 21, () => a(f), (W) => W.playerId, (W, $) => {
          var le = c_(), he = mt(le);
          {
            var Se = (Ce) => {
              const ue = se(() => o()[a($).playerId]), de = se(() => w(`editing-tool-cursor/${a($).playerId}/outer/bounds`));
              var Y = Rn(), ye = mt(Y);
              {
                var Fe = (Ie) => {
                  const J = se(() => a(ue) ?? a(de).bounds);
                  var z = o_();
                  let V;
                  fe(() => {
                    V = ot(z, 1, "cursor-tool-frame svelte-fhhs4o", null, V, {
                      local: a($).local
                    }), xt(z, `left:${a(J).x ?? ""}px; top:${a(J).y ?? ""}px; width:${a(J).w ?? ""}px; height:${a(J).h ?? ""}px;`);
                  }), j(Ie, z);
                };
                Me(ye, (Ie) => {
                  var _a2;
                  (a(ue) || ((_a2 = a(de)) == null ? void 0 : _a2.bounds)) && Ie(Fe);
                });
              }
              j(Ce, Y);
            }, Q = se(() => g(a($)).includes("label") || g(a($)).length === 0 && a($).anchorSpace === "world-tile");
            Me(he, (Ce) => {
              a(Q) && Ce(Se);
            });
          }
          var ce = C(he, 2);
          {
            var Ee = (Ce) => {
              const ue = se(() => w(`editing-tool-cursor/${a($).playerId}/outer/bounds`));
              var de = Rn(), Y = mt(de);
              {
                var ye = (Fe) => {
                  var Ie = a_(), J = I(Ie, true);
                  E(Ie), fe(() => {
                    xt(Ie, `left:${a(ue).bounds.x ?? ""}px; top:${a(ue).bounds.y + a(ue).bounds.h}px;`), ae(J, a($).toolId);
                  }), j(Fe, Ie);
                };
                Me(Y, (Fe) => {
                  var _a2;
                  ((_a2 = a(ue)) == null ? void 0 : _a2.bounds) && Fe(ye);
                });
              }
              j(Ce, de);
            }, ke = se(() => g(a($)).includes("label"));
            Me(ce, (Ce) => {
              a(ke) && Ce(Ee);
            });
          }
          var Ue = C(ce, 2);
          {
            var we = (Ce) => {
              const ue = se(() => w(`player-avatars/${a($).playerId}/icon/bounds`));
              var de = Rn(), Y = mt(de);
              {
                var ye = (Fe) => {
                  var Ie = l_();
                  fe(() => xt(Ie, `left:${a(ue).bounds.x ?? ""}px; top:${a(ue).bounds.y ?? ""}px; width:${a(ue).bounds.w ?? ""}px; height:${a(ue).bounds.h ?? ""}px;`)), j(Fe, Ie);
                };
                Me(Y, (Fe) => {
                  var _a2;
                  ((_a2 = a(ue)) == null ? void 0 : _a2.bounds) && Fe(ye);
                });
              }
              j(Ce, de);
            }, Te = se(() => g(a($)).includes("avatar") && a($).avatar);
            Me(Ue, (Ce) => {
              a(Te) && Ce(we);
            });
          }
          j(W, le);
        }), E(O), j(R, O);
      };
      Me(L, (R) => {
        a(d) && R(A);
      });
    }
    var B = C(L, 2);
    {
      var x = (R) => {
        var O = d_();
        fe(() => xt(O, `left:${e.localPointer.x ?? ""}px; top:${e.localPointer.y ?? ""}px;`)), j(R, O);
      };
      Me(B, (R) => {
        i() && e.localPointer && !e.stage && R(x);
      });
    }
    j(n, T), At();
  }
  const hl = "SNAPSHOT.yml", pl = "programs/micropolis/city.mop", gf = "programs/micropolis/city.yml", gu = new TextEncoder(), vu = new TextDecoder();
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
          hl,
          gu.encode(dl(o))
        ],
        [
          pl,
          Js(n, e)
        ],
        [
          gf,
          gu.encode(dl(c))
        ]
      ]
    };
  }
  function m_(n, e, t) {
    var _a2;
    const r = (f) => {
      var _a3;
      return (_a3 = t.find(([b]) => b === f)) == null ? void 0 : _a3[1];
    }, i = r(hl);
    if (!i) throw new Error(`a snapshot has ${hl}`);
    const o = Si(vu.decode(i));
    if ((o == null ? void 0 : o.format) !== "snapshot" || o.version !== 1 || ((_a2 = o.requires) == null ? void 0 : _a2.program) !== "micropolis") throw new Error("not a Micropolis snapshot");
    const c = r(pl);
    if (!c) throw new Error(`the snapshot has no ${pl}`);
    if (!il(n, e, c)) throw new Error("the engine could not load the snapshot's city");
    const d = r(gf), h = d ? Si(vu.decode(d)) : {};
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
        return n.ticks = c.cycles, d.view && r.set(d.view), d.speed && n.setSpeed(Mi(d.speed)), n.syncMapViews(), n.render(), d;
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
    let t = null, r = q(null), i = null, o = q(false);
    const c = Jy();
    let d = q(null), h = q(false);
    vt(() => {
      const J = () => M(h, !!document.pointerLockElement);
      return document.addEventListener("pointerlockchange", J), () => document.removeEventListener("pointerlockchange", J);
    });
    const f = se(() => {
      var _a2;
      return Ir.open > 0 && (((_a2 = a(r)) == null ? void 0 : _a2.drawsPointer()) ?? false);
    });
    vt(() => {
      if (a(d)) return bo();
    }), vt(() => {
      var _a2;
      (_a2 = a(r)) == null ? void 0 : _a2.liftPointer(a(f)), document.body.classList.toggle("pointer-lifted", a(f));
    });
    function b(J, z) {
      M(d, {
        x: J,
        y: z
      }, true);
    }
    Nc(b);
    function v(J, z) {
      ho(), typeof (z == null ? void 0 : z.action) == "string" && Lt.setActiveTool(z.action), M(d, null);
    }
    function g() {
      po(), M(d, null);
    }
    function S(J) {
      const z = J.target;
      if (!z || z.tagName === "CANVAS" || z.isContentEditable || z.tagName === "TEXTAREA" || z.tagName === "SELECT") return true;
      if (z.tagName === "INPUT") {
        const V = z.type;
        if (![
          "range",
          "checkbox",
          "radio",
          "button",
          "submit",
          "reset"
        ].includes(V) || V === "range" && /^(Arrow|Page|Home|End)/.test(J.key)) return true;
      }
      return !!((J.key === " " || J.key === "Enter") && z.closest('input, button, [role="button"], a'));
    }
    function k(J) {
      var _a2;
      J.defaultPrevented || S(J) || ((_a2 = a(r)) == null ? void 0 : _a2.onkeydown(J));
    }
    function w(J) {
      var _a2, _b2;
      ((_a2 = J.target) == null ? void 0 : _a2.tagName) !== "CANVAS" && ((_b2 = a(r)) == null ? void 0 : _b2.onkeyup(J));
    }
    let T = q(null);
    vt(() => {
      const J = G.quake;
      if (!(!J.strength || !a(T))) return $v(a(T), J.strength, J.at);
    });
    function L(J) {
      var _a2;
      ((_a2 = J.target) == null ? void 0 : _a2.closest('input:not([type=range]):not([type=checkbox]):not([type=radio]), textarea, [contenteditable="true"]')) || J.preventDefault();
    }
    function A() {
      var _a2;
      return ((_a2 = a(r)) == null ? void 0 : _a2.getMapViewport()) ?? null;
    }
    const B = "local", x = se(() => {
      Lt.toolRevision, Lt.hoverRevision;
      const J = Lt.hoverTile, z = Lt.activeToolId;
      if (!J) return [];
      const V = uo(J[0], J[1], z);
      return [
        {
          playerId: B,
          local: true,
          toolId: z,
          anchorSpace: "world-tile",
          visible: true,
          tile: V,
          rimPolicy: "fat",
          representations: {
            dom: []
          }
        }
      ];
    }), R = se(() => {
      var _a2, _b2;
      G.mapCameraRevision, Lt.toolRevision, Lt.hoverRevision;
      const J = Lt.hoverTile, z = Lt.activeToolId, V = (_b2 = (_a2 = a(r)) == null ? void 0 : _a2.getMapViewport) == null ? void 0 : _b2.call(_a2);
      if (!J || !V || V.screenWidth <= 0 || V.screenHeight <= 0) return {};
      const ge = uo(J[0], J[1], z), X = lm(V, ge.x, ge.y, ge.w, ge.h);
      return X.w <= 0 || X.h <= 0 ? {} : {
        [B]: X
      };
    });
    let O = null, W = null;
    Fr(async () => {
      var _a2;
      if (console.log("MicropolisView: onMount: initializing micropolisengine..."), O = Lm(), W = hy(), i = () => {
        var _a3, _b2;
        (_b2 = (_a3 = a(r)) == null ? void 0 : _a3.render) == null ? void 0 : _b2.call(_a3);
      }, t = await vp(G.engineCallback, i), G.attach(t), t.setPaused(true), t.syncMapViews(), await a(r).initialize(t), M(o, ((_a2 = a(r)) == null ? void 0 : _a2.drawsOverlays()) ?? false, true), g_(t, Bt, Ev, {
        get: () => {
          var _a3;
          return ((_a3 = a(r)) == null ? void 0 : _a3.getView()) ?? null;
        },
        set: (J) => {
          var _a3;
          return (_a3 = a(r)) == null ? void 0 : _a3.setView(J);
        },
        tool: () => Lt.activeToolId
      }), t.setPaused(false), console.log("MicropolisView: onMount:", "micropolisSimulator:", t), typeof window < "u") {
        const J = window;
        J.micropolisSkywrite = pf, J.micropolisSkyPilot = hf;
      }
    }), ml(() => {
      console.log("MicropolisView: onDestroy"), O == null ? void 0 : O(), W == null ? void 0 : W(), G.registerMapPan(null), G.registerMapCamera(null), Nc(null), G.registerEarthquake(null), G.detach(), yp(i || void 0);
    });
    var $ = v_();
    wn("keydown", Lr, k), wn("keyup", Lr, w);
    var le = I($);
    T1(le, {});
    var he = C(le, 2), Se = I(he), Q = I(Se);
    Qt(zv(Q, {
      onpie: b
    }), (J) => M(r, J, true), () => a(r));
    var ce = C(Q, 2);
    {
      let J = se(() => !a(o));
      s_(ce, {
        getViewport: A,
        get simulator() {
          return t;
        },
        get draw() {
          return a(J);
        }
      });
    }
    var Ee = C(ce, 2);
    {
      var ke = (J) => {
        h_(J, {
          backend: "dom",
          get presences() {
            return a(x);
          },
          get domFrameRects() {
            return a(R);
          }
        });
      };
      Me(Ee, (J) => {
        a(o) || J(ke);
      });
    }
    var Ue = C(Ee, 2);
    yy(Ue, {});
    var we = C(Ue, 2);
    I1(we, {});
    var Te = C(we, 2);
    ky(Te, {});
    var Ce = C(Te, 2);
    {
      var ue = (J) => {
        wo(J, {
          get pie() {
            return c;
          },
          get at() {
            return a(d);
          },
          pressed: true,
          get lock() {
            return _o;
          },
          onchoose: v,
          oncancel: g,
          onhighlight: (z, V) => fo(V)
        });
      };
      Me(Ce, (J) => {
        a(d) && J(ue);
      });
    }
    E(Se);
    var de = C(Se, 2);
    P1(de, {}), E(he);
    var Y = C(he, 2);
    y1(Y, {});
    var ye = C(Y, 2);
    Qy(ye, {});
    var Fe = C(ye, 2);
    {
      var Ie = (J) => {
        {
          let z = se(() => ({
            x: Ir.x,
            y: Ir.y
          }));
          Ky(J, {
            get rows() {
              return Qo.rows;
            },
            get hotX() {
              return Qo.hotX;
            },
            get hotY() {
              return Qo.hotY;
            },
            get at() {
              return a(z);
            }
          });
        }
      };
      Me(Fe, (J) => {
        a(f) && !a(h) && J(Ie);
      });
    }
    E($), Qt($, (J) => M(T, J), () => a(T)), wn("dragstart", $, (J) => J.preventDefault()), ie("contextmenu", $, L), j(n, $), At();
  };
  nn([
    "contextmenu"
  ]);
})();
export {
  R_ as M,
  __tla
};
