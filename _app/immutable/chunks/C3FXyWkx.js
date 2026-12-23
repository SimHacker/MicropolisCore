const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./CDYpnzuA.js","./CA9PJL_Y.js"])))=>i.map(i=>d[i]);
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { d as jh, a as V, f as Q, c as On, e as er } from "./BAyo8LJ7.js";
import { o as Fr, a as yl } from "./Dc8Kb7To.js";
import { q as Su, v as or, u as _u, G as qh, aX as Gh, h as is, aP as Xh, aY as Kh, aZ as Jh, a_ as Zh, a$ as ku, Q as Mr, Y as mc, b0 as Qh, r as E, b as ep, m as tp, aw as Ra, a8 as G, ae as It, w as a, a9 as C, b1 as Nt, p as At, B as wt, t as de, a as Pt, c as M, s as I, x as oe, aL as Tn, b2 as Lr, f as bt, b3 as Zo, y as np, ak as rp } from "./CA9PJL_Y.js";
import { d as sn, a as re, e as wn, s as se } from "./D2oPMndJ.js";
import { i as Ce } from "./CXdrlzJn.js";
import { b as tn } from "./Tlk7i9BK.js";
import { _ as ip, p as Ct, c as sp } from "./BjLvNcFg.js";
import { t as op, s as lt, c as $r } from "./DxIA99IJ.js";
import { d as ap, r as lp, c as cp, C as gc, a as up, t as Rs, p as dp, D as fp, b as hp, P as Qo } from "./D2cnA4pD.js";
import { s as me, r as Qt, a as Or, b as Dn } from "./C7jpQuc8.js";
import { e as yt, i as js } from "./CDYpnzuA.js";
import { i as xu } from "./BSApA5TW.js";
let WS;
let __tla = (async () => {
  function fr(n, e, t) {
    Su(() => {
      var r = or(() => e(n, t == null ? void 0 : t()) || {});
      if (t && (r == null ? void 0 : r.update)) {
        var i = false, o = {};
        _u(() => {
          var c = t();
          qh(c), i && Gh(o, c) && (o = c, r.update(c));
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
  function Tt(n, e, t, r) {
    var i = n.__style;
    if (is || i !== e) {
      var o = op(e, r);
      (!is || o !== n.getAttribute("style")) && (o == null ? n.removeAttribute("style") : n.style.cssText = o), n.__style = e;
    } else r && (Array.isArray(r) ? (ea(n, t == null ? void 0 : t[0], r[0]), ea(n, t == null ? void 0 : t[1], r[1], "important")) : ea(n, t, r));
    return r;
  }
  function fs(n, e, t = false) {
    if (n.multiple) {
      if (e == null) return;
      if (!Kh(e)) return Jh();
      for (var r of n.options) r.selected = e.includes(Ji(r));
      return;
    }
    for (r of n.options) {
      var i = Ji(r);
      if (Zh(i, e)) {
        r.selected = true;
        return;
      }
    }
    (!t || e !== void 0) && (n.selectedIndex = -1);
  }
  function To(n) {
    var e = new MutationObserver(() => {
      fs(n, n.__value);
    });
    e.observe(n, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: [
        "value"
      ]
    }), Xh(() => {
      e.disconnect();
    });
  }
  function pp(n, e, t = e) {
    var r = /* @__PURE__ */ new WeakSet(), i = true;
    ku(n, "change", (o) => {
      var c = o ? "[selected]" : ":checked", u;
      if (n.multiple) u = [].map.call(n.querySelectorAll(c), Ji);
      else {
        var h = n.querySelector(c) ?? n.querySelector("option:not([disabled])");
        u = h && Ji(h);
      }
      t(u), n.__value = u, Mr !== null && r.add(Mr);
    }), Su(() => {
      var o = e();
      if (n === document.activeElement) {
        var c = Mr;
        if (r.has(c)) return;
      }
      if (fs(n, o, i), i && o === void 0) {
        var u = n.querySelector(":checked");
        u !== null && (o = Ji(u), t(o));
      }
      n.__value = o, i = false;
    }), To(n);
  }
  function Ji(n) {
    return "__value" in n ? n.__value : n.value;
  }
  let ta = null;
  function mp() {
    var _a2, _b2;
    if (ta === null) {
      var n = tp("select");
      n.innerHTML = jh("<option><span>t</span></option>"), ta = ((_b2 = (_a2 = n.firstChild) == null ? void 0 : _a2.firstChild) == null ? void 0 : _b2.nodeType) === 1;
    }
    return ta;
  }
  function gp(n, e) {
    var t = is;
    mp() || (mc(false), n.textContent = "", n.append(Qh("")));
    try {
      e();
    } finally {
      t && (is ? E(n) : (mc(true), ep(n)));
    }
  }
  function vp(n, e, t = e) {
    var r = /* @__PURE__ */ new WeakSet();
    ku(n, "input", async (i) => {
      var o = i ? n.defaultValue : n.value;
      if (o = na(n) ? ra(o) : o, t(o), Mr !== null && r.add(Mr), await Ra(), o !== (o = e())) {
        var c = n.selectionStart, u = n.selectionEnd, h = n.value.length;
        if (n.value = o ?? "", u !== null) {
          var f = n.value.length;
          c === u && u === h && f > h ? (n.selectionStart = f, n.selectionEnd = f) : (n.selectionStart = c, n.selectionEnd = Math.min(u, f));
        }
      }
    }), (is && n.defaultValue !== n.value || or(e) == null && n.value) && (t(na(n) ? ra(n.value) : n.value), Mr !== null && r.add(Mr)), _u(() => {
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
  function Ii(n) {
    return Zn.find((e) => e.id === n) ?? Zn.find((e) => e.id === Eo);
  }
  function Tu(n) {
    const e = n.engineSpeed === 3 ? 1 : n.engineSpeed === 2 ? 0.3333333333333333 : 0.2;
    return n.ticksPerSecond * n.passes * e / (n.every ?? 1);
  }
  async function yp(n = {}) {
    var _a2, _b2, _c2, _d2, _e, _f2;
    var e;
    (function() {
      var _a3;
      function s(U) {
        U = U.split("-")[0];
        for (var ie = U.split(".").slice(0, 3); ie.length < 3; ) ie.push("00");
        return ie = ie.map((be, Oe, Le) => be.padStart(2, "0")), ie.join("");
      }
      var l = (U) => [
        U / 1e4 | 0,
        (U / 100 | 0) % 100,
        U % 100
      ].join("."), d = 2147483647, p = typeof process < "u" && ((_a3 = process.versions) == null ? void 0 : _a3.node) ? s(process.versions.node) : d;
      if (p < 180300) throw new Error(`This emscripten-generated code requires node v${l(180300)} (detected v${l(p)})`);
      var b = typeof navigator < "u" && navigator.userAgent;
      if (b) {
        var _ = b.includes("Safari/") && !b.includes("Chrome/") && b.match(/Version\/(\d+\.?\d*\.?\d*)/) ? s(b.match(/Version\/(\d+\.?\d*\.?\d*)/)[1]) : d;
        if (_ < 15e4) throw new Error(`This emscripten-generated code requires Safari v${l(15e4)} (detected v${_})`);
        var P = b.match(/Firefox\/(\d+(?:\.\d+)?)/) ? parseFloat(b.match(/Firefox\/(\d+(?:\.\d+)?)/)[1]) : d;
        if (P < 79) throw new Error(`This emscripten-generated code requires Firefox v79 (detected v${P})`);
        var D = b.match(/Chrome\/(\d+(?:\.\d+)?)/) ? parseFloat(b.match(/Chrome\/(\d+(?:\.\d+)?)/)[1]) : d;
        if (D < 85) throw new Error(`This emscripten-generated code requires Chrome v85 (detected v${D})`);
      }
    })();
    var t = n, r = !!globalThis.window, i = !!globalThis.WorkerGlobalScope, o = ((_b2 = (_a2 = globalThis.process) == null ? void 0 : _a2.versions) == null ? void 0 : _b2.node) && ((_c2 = globalThis.process) == null ? void 0 : _c2.type) != "renderer", c = !r && !o && !i;
    if (o) {
      const { createRequire: s } = await ip(async () => {
        const { createRequire: l } = await import("./CDYpnzuA.js").then((d) => d._);
        return {
          createRequire: l
        };
      }, __vite__mapDeps([0,1]), import.meta.url);
      var u = s(import.meta.url);
    }
    t.expectedDataFileDownloads || (t.expectedDataFileDownloads = 0), t.expectedDataFileDownloads++, (() => {
      var s = typeof ENVIRONMENT_IS_PTHREAD < "u" && ENVIRONMENT_IS_PTHREAD, l = typeof ENVIRONMENT_IS_WASM_WORKER < "u" && ENVIRONMENT_IS_WASM_WORKER;
      if (s || l) return;
      var d = globalThis.process && globalThis.process.versions && globalThis.process.versions.node && globalThis.process.type != "renderer";
      async function p(b) {
        typeof window == "object" ? window.encodeURIComponent(window.location.pathname.substring(0, window.location.pathname.lastIndexOf("/")) + "/") : typeof process > "u" && typeof location < "u" && encodeURIComponent(location.pathname.substring(0, location.pathname.lastIndexOf("/")) + "/");
        var _ = "build/micropolisengine.data", P = "micropolisengine.data", D = t.locateFile ? t.locateFile(P, "") : P, U = b.remote_package_size;
        async function ie(_e2, Ke) {
          if (d) {
            var ht = u("fs").readFileSync(_e2);
            return new Uint8Array(ht).buffer;
          }
          t.dataFileDownloads || (t.dataFileDownloads = {});
          try {
            var Mt = await fetch(_e2);
          } catch (qn) {
            throw new Error(`Network Error: ${_e2}`, {
              e: qn
            });
          }
          if (!Mt.ok) throw new Error(`${Mt.status}: ${Mt.url}`);
          const _t = [], Lt = Mt.headers, zt = Number(Lt.get("Content-Length") || Ke);
          let dn = 0;
          t.setStatus && t.setStatus("Downloading data...");
          const Mn = Mt.body.getReader();
          for (; ; ) {
            var { done: jt, value: ai } = await Mn.read();
            if (jt) break;
            _t.push(ai), dn += ai.length, t.dataFileDownloads[_e2] = {
              loaded: dn,
              total: zt
            };
            let qn = 0, Is = 0;
            for (const pc of Object.values(t.dataFileDownloads)) qn += pc.loaded, Is += pc.total;
            t.setStatus && t.setStatus(`Downloading data... (${qn}/${Is})`);
          }
          const $i = new Uint8Array(_t.map((qn) => qn.length).reduce((qn, Is) => qn + Is, 0));
          let hc = 0;
          for (const qn of _t) $i.set(qn, hc), hc += qn.length;
          return $i.buffer;
        }
        var be, Oe = t.getPreloadedPackage && t.getPreloadedPackage(D, U);
        Oe || (be = ie(D, U));
        async function Le(_e2) {
          function Ke(Lt, zt) {
            if (!Lt) throw new Error(zt);
          }
          _e2.FS_createPath("/", "cities", true, true);
          for (var ht of b.files) {
            var Mt = ht.filename;
            _e2.addRunDependency(`fp ${Mt}`);
          }
          async function _t(Lt) {
            Ke(Lt, "Loading data file failed."), Ke(Lt.constructor.name === ArrayBuffer.name, "bad input to processPackageData " + Lt.constructor.name);
            var zt = new Uint8Array(Lt);
            for (var dn of b.files) {
              var Mn = dn.filename, jt = zt.subarray(dn.start, dn.end);
              _e2.FS_createDataFile(Mn, null, jt, true, true, true), _e2.removeRunDependency(`fp ${Mn}`);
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
    }, w = import.meta.url, v = "";
    function g(s) {
      return t.locateFile ? t.locateFile(s, v) : v + s;
    }
    var S, k;
    if (o) {
      if (!(((_e = (_d2 = globalThis.process) == null ? void 0 : _d2.versions) == null ? void 0 : _e.node) && ((_f2 = globalThis.process) == null ? void 0 : _f2.type) != "renderer")) throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");
      var y = u("node:fs");
      w.startsWith("file:") && (v = u("node:path").dirname(u("node:url").fileURLToPath(w)) + "/"), k = (l) => {
        l = R(l) ? new URL(l) : l;
        var d = y.readFileSync(l);
        return x(Buffer.isBuffer(d)), d;
      }, S = async (l, d = true) => {
        l = R(l) ? new URL(l) : l;
        var p = y.readFileSync(l, d ? void 0 : "utf8");
        return x(d ? Buffer.isBuffer(p) : typeof p == "string"), p;
      }, process.argv.length > 1 && process.argv[1].replace(/\\/g, "/"), process.argv.slice(2), f = (l, d) => {
        throw process.exitCode = l, d;
      };
    } else if (!c) if (r || i) {
      try {
        v = new URL(".", w).href;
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
      s || fe("Assertion failed" + (l ? ": " + l : ""));
    }
    var R = (s) => s.startsWith("file://");
    function O() {
      var s = Xo();
      x((s & 3) == 0), s == 0 && (s += 4), j[s >> 2] = 34821223, j[s + 4 >> 2] = 2310721022, j[0] = 1668509029;
    }
    function z() {
      if (!$) {
        var s = Xo();
        s == 0 && (s += 4);
        var l = j[s >> 2], d = j[s + 4 >> 2];
        (l != 34821223 || d != 2310721022) && fe(`Stack overflow! Stack cookie has been overwritten at ${Ye(s)}, expected hex dwords 0x89BACDFE and 0x2135467, but received ${Ye(d)} ${Ye(l)}`), j[0] != 1668509029 && fe("Runtime error: The application has corrupted its heap memory area (address zero)!");
      }
    }
    (() => {
      var s = new Int16Array(1), l = new Int8Array(s.buffer);
      s[0] = 25459, (l[0] !== 115 || l[1] !== 99) && fe("Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)");
    })();
    function W(s) {
      Object.getOwnPropertyDescriptor(t, s) || Object.defineProperty(t, s, {
        configurable: true,
        set() {
          fe(`Attempt to set \`Module.${s}\` after it has already been processed.  This can happen, for example, when code is injected via '--post-js' rather than '--pre-js'`);
        }
      });
    }
    function le(s) {
      return () => x(false, `call to '${s}' via reference taken before Wasm module initialization`);
    }
    function pe(s) {
      Object.getOwnPropertyDescriptor(t, s) && fe(`\`Module.${s}\` was supplied but \`${s}\` not included in INCOMING_MODULE_JS_API`);
    }
    function Se(s) {
      return s === "FS_createPath" || s === "FS_createDataFile" || s === "FS_createPreloadedFile" || s === "FS_preloadFile" || s === "FS_unlink" || s === "addRunDependency" || s === "FS_createLazyFile" || s === "FS_createDevice" || s === "removeRunDependency";
    }
    function Z(s) {
      ce(s);
    }
    function ce(s) {
      Object.getOwnPropertyDescriptor(t, s) || Object.defineProperty(t, s, {
        configurable: true,
        get() {
          var l = `'${s}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)`;
          Se(s) && (l += ". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"), fe(l);
        }
      });
    }
    var Ee, ge, Be = false;
    function we() {
      var s = Cs.buffer;
      Me = new Int8Array(s), K = new Int16Array(s), Je = new Uint8Array(s), t.HEAPU16 = ae = new Uint16Array(s), te = new Int32Array(s), j = new Uint32Array(s), it = new Float32Array(s), Y = new Float64Array(s), De = new BigInt64Array(s), He = new BigUint64Array(s);
    }
    x(globalThis.Int32Array && globalThis.Float64Array && Int32Array.prototype.subarray && Int32Array.prototype.set, "JS engine does not provide full typed array support");
    function Ae() {
      if (t.preRun) for (typeof t.preRun == "function" && (t.preRun = [
        t.preRun
      ]); t.preRun.length; ) ke(t.preRun.shift());
      W("preRun"), qe(q);
    }
    function Re() {
      x(!Be), Be = true, z(), !t.noFSInit && !m.initialized && m.init(), oi.__wasm_call_ctors(), m.ignorePermissions = false;
    }
    function ue() {
      if (z(), t.postRun) for (typeof t.postRun == "function" && (t.postRun = [
        t.postRun
      ]); t.postRun.length; ) dt(t.postRun.shift());
      W("postRun"), qe(st);
    }
    function fe(s) {
      var _a3;
      (_a3 = t.onAbort) == null ? void 0 : _a3.call(t, s), s = `Aborted(${s})`, L(s), $ = true;
      var l = new WebAssembly.RuntimeError(s);
      throw ge == null ? void 0 : ge(l), l;
    }
    function H(s, l) {
      return (...d) => {
        x(Be, `native function \`${s}\` called before runtime initialization`);
        var p = oi[s];
        return x(p, `exported native function \`${s}\` not found`), x(d.length <= l, `native function \`${s}\` called with ${d.length} args but expects ${l}`), p(...d);
      };
    }
    var ye;
    function Fe() {
      return t.locateFile ? g("micropolisengine.wasm") : new URL("" + new URL("../assets/micropolisengine.B441rtZA.wasm", import.meta.url).href, import.meta.url).href;
    }
    function Te(s) {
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
      return Te(s);
    }
    async function Pe(s, l) {
      try {
        var d = await J(s), p = await WebAssembly.instantiate(d, l);
        return p;
      } catch (b) {
        L(`failed to asynchronously prepare wasm: ${b}`), R(s) && L(`warning: Loading from a file URI (${s}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`), fe(b);
      }
    }
    async function he(s, l, d) {
      if (!s && !o) try {
        var p = fetch(l, {
          credentials: "same-origin"
        }), b = await WebAssembly.instantiateStreaming(p, d);
        return b;
      } catch (_) {
        L(`wasm streaming compile failed: ${_}`), L("falling back to ArrayBuffer instantiation");
      }
      return Pe(l, d);
    }
    function Qe() {
      var s = {
        env: dc,
        wasi_snapshot_preview1: dc
      };
      return s;
    }
    async function ee() {
      function s(P, D) {
        return oi = P.exports, Hh(oi), we(), oi;
      }
      var l = t;
      function d(P) {
        return x(t === l, "the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?"), l = null, s(P.instance);
      }
      var p = Qe();
      if (t.instantiateWasm) return new Promise((P, D) => {
        try {
          t.instantiateWasm(p, (U, ie) => {
            P(s(U, ie));
          });
        } catch (U) {
          L(`Module.instantiateWasm callback failed with error: ${U}`), D(U);
        }
      });
      ye ?? (ye = Fe());
      var b = await he(A, ye, p), _ = d(b);
      return _;
    }
    class N {
      constructor(l) {
        __publicField(this, "name", "ExitStatus");
        this.message = `Program terminated with exit(${l})`, this.status = l;
      }
    }
    var K, te, De, Me, it, Y, ae, j, He, Je, qe = (s) => {
      for (; s.length > 0; ) s.shift()(t);
    }, st = [], dt = (s) => st.push(s), q = [], ke = (s) => q.push(s), $e = true;
    function Ye(s) {
      return x(typeof s == "number", `ptrToString expects a number, got ${typeof s}`), s >>>= 0, "0x" + s.toString(16).padStart(8, "0");
    }
    var nt = (s) => {
      nt.shown || (nt.shown = {}), nt.shown[s] || (nt.shown[s] = 1, o && (s = "warning: " + s), L(s));
    }, pt = globalThis.TextDecoder && new TextDecoder(), xe = (s, l, d, p) => {
      var b = l + d;
      if (p) return b;
      for (; s[l] && !(l >= b); ) ++l;
      return l;
    }, Ne = (s, l = 0, d, p) => {
      var b = xe(s, l, d, p);
      if (b - l > 16 && s.buffer && pt) return pt.decode(s.subarray(l, b));
      for (var _ = ""; l < b; ) {
        var P = s[l++];
        if (!(P & 128)) {
          _ += String.fromCharCode(P);
          continue;
        }
        var D = s[l++] & 63;
        if ((P & 224) == 192) {
          _ += String.fromCharCode((P & 31) << 6 | D);
          continue;
        }
        var U = s[l++] & 63;
        if ((P & 240) == 224 ? P = (P & 15) << 12 | D << 6 | U : ((P & 248) != 240 && nt(`Invalid UTF-8 leading byte ${Ye(P)} encountered when deserializing a UTF-8 string in wasm memory to a JS string!`), P = (P & 7) << 18 | D << 12 | U << 6 | s[l++] & 63), P < 65536) _ += String.fromCharCode(P);
        else {
          var ie = P - 65536;
          _ += String.fromCharCode(55296 | ie >> 10, 56320 | ie & 1023);
        }
      }
      return _;
    }, mt = (s, l, d) => (x(typeof s == "number", `UTF8ToString expects a number (got ${typeof s})`), s ? Ne(Je, s, l, d) : ""), Ze = (s, l, d, p) => fe(`Assertion failed: ${mt(s)}, at: ` + [
      l ? mt(l) : "unknown filename",
      d,
      p ? mt(p) : "unknown function"
    ]);
    class ct {
      constructor(l) {
        this.excPtr = l, this.ptr = l - 24;
      }
      set_type(l) {
        j[this.ptr + 4 >> 2] = l;
      }
      get_type() {
        return j[this.ptr + 4 >> 2];
      }
      set_destructor(l) {
        j[this.ptr + 8 >> 2] = l;
      }
      get_destructor() {
        return j[this.ptr + 8 >> 2];
      }
      set_caught(l) {
        l = l ? 1 : 0, Me[this.ptr + 12] = l;
      }
      get_caught() {
        return Me[this.ptr + 12] != 0;
      }
      set_rethrown(l) {
        l = l ? 1 : 0, Me[this.ptr + 13] = l;
      }
      get_rethrown() {
        return Me[this.ptr + 13] != 0;
      }
      init(l, d) {
        this.set_adjusted_ptr(0), this.set_type(l), this.set_destructor(d);
      }
      set_adjusted_ptr(l) {
        j[this.ptr + 16 >> 2] = l;
      }
      get_adjusted_ptr() {
        return j[this.ptr + 16 >> 2];
      }
    }
    var Kt = (s, l, d) => {
      var p = new ct(s);
      p.init(l, d), x(false, "Exception thrown, but exception catching is not enabled. Compile with -sNO_DISABLE_EXCEPTION_CATCHING or -sEXCEPTION_CATCHING_ALLOWED=[..] to catch.");
    }, Ht = () => {
      x(gt.varargs != null);
      var s = te[+gt.varargs >> 2];
      return gt.varargs += 4, s;
    }, qt = Ht, ot = {
      isAbs: (s) => s.charAt(0) === "/",
      splitPath: (s) => {
        var l = /^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;
        return l.exec(s).slice(1);
      },
      normalizeArray: (s, l) => {
        for (var d = 0, p = s.length - 1; p >= 0; p--) {
          var b = s[p];
          b === "." ? s.splice(p, 1) : b === ".." ? (s.splice(p, 1), d++) : d && (s.splice(p, 1), d--);
        }
        if (l) for (; d; d--) s.unshift("..");
        return s;
      },
      normalize: (s) => {
        var l = ot.isAbs(s), d = s.slice(-1) === "/";
        return s = ot.normalizeArray(s.split("/").filter((p) => !!p), !l).join("/"), !s && !l && (s = "."), s && d && (s += "/"), (l ? "/" : "") + s;
      },
      dirname: (s) => {
        var l = ot.splitPath(s), d = l[0], p = l[1];
        return !d && !p ? "." : (p && (p = p.slice(0, -1)), d + p);
      },
      basename: (s) => s && s.match(/([^\/]+|\/)\/*$/)[1],
      join: (...s) => ot.normalize(s.join("/")),
      join2: (s, l) => ot.normalize(s + "/" + l)
    }, Wt = () => {
      if (o) {
        var s = u("node:crypto");
        return (l) => s.randomFillSync(l);
      }
      return (l) => (crypto.getRandomValues(l), 0);
    }, Gt = (s) => (Gt = Wt())(s), cn = {
      resolve: (...s) => {
        for (var l = "", d = false, p = s.length - 1; p >= -1 && !d; p--) {
          var b = p >= 0 ? s[p] : m.cwd();
          if (typeof b != "string") throw new TypeError("Arguments to path.resolve must be strings");
          if (!b) return "";
          l = b + "/" + l, d = ot.isAbs(b);
        }
        return l = ot.normalizeArray(l.split("/").filter((_) => !!_), !d).join("/"), (d ? "/" : "") + l || ".";
      },
      relative: (s, l) => {
        s = cn.resolve(s).slice(1), l = cn.resolve(l).slice(1);
        function d(ie) {
          for (var be = 0; be < ie.length && ie[be] === ""; be++) ;
          for (var Oe = ie.length - 1; Oe >= 0 && ie[Oe] === ""; Oe--) ;
          return be > Oe ? [] : ie.slice(be, Oe - be + 1);
        }
        for (var p = d(s.split("/")), b = d(l.split("/")), _ = Math.min(p.length, b.length), P = _, D = 0; D < _; D++) if (p[D] !== b[D]) {
          P = D;
          break;
        }
        for (var U = [], D = P; D < p.length; D++) U.push("..");
        return U = U.concat(b.slice(P)), U.join("/");
      }
    }, fn = [], Xt = (s) => {
      for (var l = 0, d = 0; d < s.length; ++d) {
        var p = s.charCodeAt(d);
        p <= 127 ? l++ : p <= 2047 ? l += 2 : p >= 55296 && p <= 57343 ? (l += 4, ++d) : l += 3;
      }
      return l;
    }, Sn = (s, l, d, p) => {
      if (x(typeof s == "string", `stringToUTF8Array expects a string (got ${typeof s})`), !(p > 0)) return 0;
      for (var b = d, _ = d + p - 1, P = 0; P < s.length; ++P) {
        var D = s.codePointAt(P);
        if (D <= 127) {
          if (d >= _) break;
          l[d++] = D;
        } else if (D <= 2047) {
          if (d + 1 >= _) break;
          l[d++] = 192 | D >> 6, l[d++] = 128 | D & 63;
        } else if (D <= 65535) {
          if (d + 2 >= _) break;
          l[d++] = 224 | D >> 12, l[d++] = 128 | D >> 6 & 63, l[d++] = 128 | D & 63;
        } else {
          if (d + 3 >= _) break;
          D > 1114111 && nt(`Invalid Unicode code point ${Ye(D)} encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF).`), l[d++] = 240 | D >> 18, l[d++] = 128 | D >> 12 & 63, l[d++] = 128 | D >> 6 & 63, l[d++] = 128 | D & 63, P++;
        }
      }
      return l[d] = 0, d - b;
    }, _n = (s, l, d) => {
      var p = Xt(s) + 1, b = new Array(p), _ = Sn(s, b, 0, b.length);
      return b.length = _, b;
    }, nr = () => {
      var _a3;
      if (!fn.length) {
        var s = null;
        if (o) {
          var l = 256, d = Buffer.alloc(l), p = 0, b = process.stdin.fd;
          try {
            p = y.readSync(b, d, 0, l);
          } catch (_) {
            if (_.toString().includes("EOF")) p = 0;
            else throw _;
          }
          p > 0 && (s = d.slice(0, p).toString("utf-8"));
        } else ((_a3 = globalThis.window) == null ? void 0 : _a3.prompt) && (s = window.prompt("Input: "), s !== null && (s += `
`));
        if (!s) return null;
        fn = _n(s);
      }
      return fn.shift();
    }, un = {
      ttys: [],
      init() {
      },
      shutdown() {
      },
      register(s, l) {
        un.ttys[s] = {
          input: [],
          output: [],
          ops: l
        }, m.registerDevice(s, un.stream_ops);
      },
      stream_ops: {
        open(s) {
          var l = un.ttys[s.node.rdev];
          if (!l) throw new m.ErrnoError(43);
          s.tty = l, s.seekable = false;
        },
        close(s) {
          s.tty.ops.fsync(s.tty);
        },
        fsync(s) {
          s.tty.ops.fsync(s.tty);
        },
        read(s, l, d, p, b) {
          if (!s.tty || !s.tty.ops.get_char) throw new m.ErrnoError(60);
          for (var _ = 0, P = 0; P < p; P++) {
            var D;
            try {
              D = s.tty.ops.get_char(s.tty);
            } catch {
              throw new m.ErrnoError(29);
            }
            if (D === void 0 && _ === 0) throw new m.ErrnoError(6);
            if (D == null) break;
            _++, l[d + P] = D;
          }
          return _ && (s.node.atime = Date.now()), _;
        },
        write(s, l, d, p, b) {
          if (!s.tty || !s.tty.ops.put_char) throw new m.ErrnoError(60);
          try {
            for (var _ = 0; _ < p; _++) s.tty.ops.put_char(s.tty, l[d + _]);
          } catch {
            throw new m.ErrnoError(29);
          }
          return p && (s.node.mtime = s.node.ctime = Date.now()), _;
        }
      },
      default_tty_ops: {
        get_char(s) {
          return nr();
        },
        put_char(s, l) {
          l === null || l === 10 ? (T(Ne(s.output)), s.output = []) : l != 0 && s.output.push(l);
        },
        fsync(s) {
          var _a3;
          ((_a3 = s.output) == null ? void 0 : _a3.length) > 0 && (T(Ne(s.output)), s.output = []);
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
          l === null || l === 10 ? (L(Ne(s.output)), s.output = []) : l != 0 && s.output.push(l);
        },
        fsync(s) {
          var _a3;
          ((_a3 = s.output) == null ? void 0 : _a3.length) > 0 && (L(Ne(s.output)), s.output = []);
        }
      }
    }, rt = (s) => {
      fe("internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported");
    }, Ie = {
      ops_table: null,
      mount(s) {
        return Ie.createNode(null, "/", 16895, 0);
      },
      createNode(s, l, d, p) {
        if (m.isBlkdev(d) || m.isFIFO(d)) throw new m.ErrnoError(63);
        Ie.ops_table || (Ie.ops_table = {
          dir: {
            node: {
              getattr: Ie.node_ops.getattr,
              setattr: Ie.node_ops.setattr,
              lookup: Ie.node_ops.lookup,
              mknod: Ie.node_ops.mknod,
              rename: Ie.node_ops.rename,
              unlink: Ie.node_ops.unlink,
              rmdir: Ie.node_ops.rmdir,
              readdir: Ie.node_ops.readdir,
              symlink: Ie.node_ops.symlink
            },
            stream: {
              llseek: Ie.stream_ops.llseek
            }
          },
          file: {
            node: {
              getattr: Ie.node_ops.getattr,
              setattr: Ie.node_ops.setattr
            },
            stream: {
              llseek: Ie.stream_ops.llseek,
              read: Ie.stream_ops.read,
              write: Ie.stream_ops.write,
              mmap: Ie.stream_ops.mmap,
              msync: Ie.stream_ops.msync
            }
          },
          link: {
            node: {
              getattr: Ie.node_ops.getattr,
              setattr: Ie.node_ops.setattr,
              readlink: Ie.node_ops.readlink
            },
            stream: {}
          },
          chrdev: {
            node: {
              getattr: Ie.node_ops.getattr,
              setattr: Ie.node_ops.setattr
            },
            stream: m.chrdev_stream_ops
          }
        });
        var b = m.createNode(s, l, d, p);
        return m.isDir(b.mode) ? (b.node_ops = Ie.ops_table.dir.node, b.stream_ops = Ie.ops_table.dir.stream, b.contents = {}) : m.isFile(b.mode) ? (b.node_ops = Ie.ops_table.file.node, b.stream_ops = Ie.ops_table.file.stream, b.usedBytes = 0, b.contents = Ie.emptyFileContents ?? (Ie.emptyFileContents = new Uint8Array(0))) : m.isLink(b.mode) ? (b.node_ops = Ie.ops_table.link.node, b.stream_ops = Ie.ops_table.link.stream) : m.isChrdev(b.mode) && (b.node_ops = Ie.ops_table.chrdev.node, b.stream_ops = Ie.ops_table.chrdev.stream), b.atime = b.mtime = b.ctime = Date.now(), s && (s.contents[l] = b, s.atime = s.mtime = s.ctime = b.atime), b;
      },
      getFileDataAsTypedArray(s) {
        return x(m.isFile(s.mode), "getFileDataAsTypedArray called on non-file"), s.contents.subarray(0, s.usedBytes);
      },
      expandFileStorage(s, l) {
        var d = s.contents.length;
        if (!(d >= l)) {
          var p = 1024 * 1024;
          l = Math.max(l, d * (d < p ? 2 : 1.125) >>> 0), d && (l = Math.max(l, 256));
          var b = Ie.getFileDataAsTypedArray(s);
          s.contents = new Uint8Array(l), s.contents.set(b);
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
          return l.dev = m.isChrdev(s.mode) ? s.id : 1, l.ino = s.id, l.mode = s.mode, l.nlink = 1, l.uid = 0, l.gid = 0, l.rdev = s.rdev, m.isDir(s.mode) ? l.size = 4096 : m.isFile(s.mode) ? l.size = s.usedBytes : m.isLink(s.mode) ? l.size = s.link.length : l.size = 0, l.atime = new Date(s.atime), l.mtime = new Date(s.mtime), l.ctime = new Date(s.ctime), l.blksize = 4096, l.blocks = Math.ceil(l.size / l.blksize), l;
        },
        setattr(s, l) {
          for (const d of [
            "mode",
            "atime",
            "mtime",
            "ctime"
          ]) l[d] != null && (s[d] = l[d]);
          l.size !== void 0 && Ie.resizeFileStorage(s, l.size);
        },
        lookup(s, l) {
          throw new m.ErrnoError(44);
        },
        mknod(s, l, d, p) {
          return Ie.createNode(s, l, d, p);
        },
        rename(s, l, d) {
          var p;
          try {
            p = m.lookupNode(l, d);
          } catch {
          }
          if (p) {
            if (m.isDir(s.mode)) for (var b in p.contents) throw new m.ErrnoError(55);
            m.hashRemoveNode(p);
          }
          delete s.parent.contents[s.name], l.contents[d] = s, s.name = d, l.ctime = l.mtime = s.parent.ctime = s.parent.mtime = Date.now();
        },
        unlink(s, l) {
          delete s.contents[l], s.ctime = s.mtime = Date.now();
        },
        rmdir(s, l) {
          var d = m.lookupNode(s, l);
          for (var p in d.contents) throw new m.ErrnoError(55);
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
          var p = Ie.createNode(s, l, 41471, 0);
          return p.link = d, p;
        },
        readlink(s) {
          if (!m.isLink(s.mode)) throw new m.ErrnoError(28);
          return s.link;
        }
      },
      stream_ops: {
        read(s, l, d, p, b) {
          var _ = s.node.contents;
          if (b >= s.node.usedBytes) return 0;
          var P = Math.min(s.node.usedBytes - b, p);
          return x(P >= 0), l.set(_.subarray(b, b + P), d), P;
        },
        write(s, l, d, p, b, _) {
          if (x(l.subarray, "FS.write expects a TypedArray"), l.buffer === Me.buffer && (_ = false), !p) return 0;
          var P = s.node;
          return P.mtime = P.ctime = Date.now(), _ ? (x(b === 0, "canOwn must imply no weird position inside the file"), P.contents = l.subarray(d, d + p), P.usedBytes = p) : P.usedBytes === 0 && b === 0 ? (P.contents = l.slice(d, d + p), P.usedBytes = p) : (Ie.expandFileStorage(P, b + p), P.contents.set(l.subarray(d, d + p), b), P.usedBytes = Math.max(P.usedBytes, b + p)), p;
        },
        llseek(s, l, d) {
          var p = l;
          if (d === 1 ? p += s.position : d === 2 && m.isFile(s.node.mode) && (p += s.node.usedBytes), p < 0) throw new m.ErrnoError(28);
          return p;
        },
        mmap(s, l, d, p, b) {
          if (!m.isFile(s.node.mode)) throw new m.ErrnoError(43);
          var _, P, D = s.node.contents;
          if (!(b & 2) && D.buffer === Me.buffer) P = false, _ = D.byteOffset;
          else {
            if (P = true, _ = rt(), !_) throw new m.ErrnoError(48);
            D && ((d > 0 || d + l < D.length) && (D.subarray ? D = D.subarray(d, d + l) : D = Array.prototype.slice.call(D, d, d + l)), Me.set(D, _));
          }
          return {
            ptr: _,
            allocated: P
          };
        },
        msync(s, l, d, p, b) {
          return Ie.stream_ops.write(s, l, 0, p, d, false), 0;
        }
      }
    }, Vt = (s) => {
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
    }, on = (s) => (typeof s == "string" && (s = _n(s)), s.subarray || (s = new Uint8Array(s)), s), an = (s, l) => {
      var d = 0;
      return s && (d |= 365), l && (d |= 146), d;
    }, Ni = (s) => mt(cc(s)), Nn = {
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
    }, ne = (...s) => m.createDataFile(...s), Ue = (s) => {
      for (var l = s; ; ) {
        if (!ze[s]) return s;
        s = l + Math.random();
      }
    }, Xe = 0, et = null, ze = {}, St = null, Rt = (s) => {
      var _a3;
      if (Xe--, (_a3 = t.monitorRunDependencies) == null ? void 0 : _a3.call(t, Xe), x(s, "removeRunDependency requires an ID"), x(ze[s]), delete ze[s], Xe == 0 && (St !== null && (clearInterval(St), St = null), et)) {
        var l = et;
        et = null, l();
      }
    }, Zt = (s) => {
      var _a3, _b3;
      Xe++, (_a3 = t.monitorRunDependencies) == null ? void 0 : _a3.call(t, Xe), x(s, "addRunDependency requires an ID"), x(!ze[s]), ze[s] = 1, St === null && globalThis.setInterval && (St = setInterval(() => {
        if ($) {
          clearInterval(St), St = null;
          return;
        }
        var l = false;
        for (var d in ze) l || (l = true, L("still waiting on run dependencies:")), L(`dependency: ${d}`);
        l && L("(end of list)");
      }, 1e4), (_b3 = St.unref) == null ? void 0 : _b3.call(St));
    }, ln = [], Un = async (s, l) => {
      typeof Browser < "u" && Browser.init();
      for (var d of ln) if (d.canHandle(l)) return x(d.handle.constructor.name === "AsyncFunction", "Filesystem plugin handlers must be async functions (See #24914)"), d.handle(s, l);
      return s;
    }, Fn = async (s, l, d, p, b, _, P, D) => {
      var U = l ? cn.resolve(ot.join2(s, l)) : s, ie = Ue(`cp ${U}`);
      Zt(ie);
      try {
        var be = d;
        typeof d == "string" && (be = await B(d)), be = await Un(be, U), D == null ? void 0 : D(), _ || ne(s, l, be, p, b, P);
      } finally {
        Rt(ie);
      }
    }, hn = (s, l, d, p, b, _, P, D, U, ie) => {
      Fn(s, l, d, p, b, D, U, ie).then(_).catch(P);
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
          super(Be ? Ni(s) : "");
          __publicField(this, "name", "ErrnoError");
          this.errno = s;
          for (var l in Nn) if (Nn[l] === s) {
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
          s || (s = this), this.parent = s, this.mount = s.mount, this.id = m.nextInode++, this.name = l, this.mode = d, this.rdev = p, this.atime = this.mtime = this.ctime = Date.now();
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
        l.follow_mount ?? (l.follow_mount = true), ot.isAbs(s) || (s = m.cwd() + "/" + s);
        e: for (var d = 0; d < 40; d++) {
          for (var p = s.split("/").filter((ie) => !!ie), b = m.root, _ = "/", P = 0; P < p.length; P++) {
            var D = P === p.length - 1;
            if (D && l.parent) break;
            if (p[P] !== ".") {
              if (p[P] === "..") {
                if (_ = ot.dirname(_), m.isRoot(b)) {
                  s = _ + "/" + p.slice(P + 1).join("/"), d--;
                  continue e;
                } else b = b.parent;
                continue;
              }
              _ = ot.join2(_, p[P]);
              try {
                b = m.lookupNode(b, p[P]);
              } catch (ie) {
                if ((ie == null ? void 0 : ie.errno) === 44 && D && l.noent_okay) return {
                  path: _
                };
                throw ie;
              }
              if (m.isMountpoint(b) && (!D || l.follow_mount) && (b = b.mounted.root), m.isLink(b.mode) && (!D || l.follow)) {
                if (!b.node_ops.readlink) throw new m.ErrnoError(52);
                var U = b.node_ops.readlink(b);
                ot.isAbs(U) || (U = ot.dirname(_) + "/" + U), s = U + "/" + p.slice(P + 1).join("/");
                continue e;
              }
            }
          }
          return {
            path: _,
            node: b
          };
        }
        throw new m.ErrnoError(32);
      },
      getPath(s) {
        for (var l; ; ) {
          if (m.isRoot(s)) {
            var d = s.mount.mountpoint;
            return l ? d[d.length - 1] !== "/" ? `${d}/${l}` : d + l : d;
          }
          l = l ? `${s.name}/${l}` : s.name, s = s.parent;
        }
      },
      hashName(s, l) {
        for (var d = 0, p = 0; p < l.length; p++) d = (d << 5) - d + l.charCodeAt(p) | 0;
        return (s + d >>> 0) % m.nameTable.length;
      },
      hashAddNode(s) {
        var l = m.hashName(s.parent.id, s.name);
        s.name_next = m.nameTable[l], m.nameTable[l] = s;
      },
      hashRemoveNode(s) {
        var l = m.hashName(s.parent.id, s.name);
        if (m.nameTable[l] === s) m.nameTable[l] = s.name_next;
        else for (var d = m.nameTable[l]; d; ) {
          if (d.name_next === s) {
            d.name_next = s.name_next;
            break;
          }
          d = d.name_next;
        }
      },
      lookupNode(s, l) {
        var d = m.mayLookup(s);
        if (d) throw new m.ErrnoError(d);
        for (var p = m.hashName(s.id, l), b = m.nameTable[p]; b; b = b.name_next) {
          var _ = b.name;
          if (b.parent.id === s.id && _ === l) return b;
        }
        return m.lookup(s, l);
      },
      createNode(s, l, d, p) {
        x(typeof s == "object");
        var b = new m.FSNode(s, l, d, p);
        return m.hashAddNode(b), b;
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
          var d = m.lookupNode(s, l);
          return 20;
        } catch {
        }
        return m.nodePermissions(s, "wx");
      },
      mayDelete(s, l, d) {
        var p;
        try {
          p = m.lookupNode(s, l);
        } catch (_) {
          return _.errno;
        }
        var b = m.nodePermissions(s, "wx");
        if (b) return b;
        if (d) {
          if (!m.isDir(p.mode)) return 54;
          if (m.isRoot(p) || m.getPath(p) === m.cwd()) return 10;
        } else if (m.isDir(p.mode)) return 31;
        return 0;
      },
      mayOpen(s, l) {
        if (!s) return 44;
        if (m.isLink(s.mode)) return 32;
        var d = m.flagsToPermissionString(l);
        return m.isDir(s.mode) && (d !== "r" || l & 576) ? 31 : m.nodePermissions(s, d);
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
        var d = m.createStream(s, l);
        return (_b3 = (_a3 = d.stream_ops) == null ? void 0 : _a3.dup) == null ? void 0 : _b3.call(_a3, d), d;
      },
      doSetAttr(s, l, d) {
        var p = s == null ? void 0 : s.stream_ops.setattr, b = p ? s : l;
        p ?? (p = l.node_ops.setattr), m.checkOpExists(p, 63), p(b, d);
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
        for (var l = [], d = [
          s
        ]; d.length; ) {
          var p = d.pop();
          l.push(p), d.push(...p.mounts);
        }
        return l;
      },
      syncfs(s, l) {
        typeof s == "function" && (l = s, s = false), m.syncFSRequests++, m.syncFSRequests > 1 && L(`warning: ${m.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);
        var d = m.getMounts(m.root.mount), p = 0;
        function b(D) {
          return x(m.syncFSRequests > 0), m.syncFSRequests--, l(D);
        }
        function _(D) {
          if (D) return _.errored ? void 0 : (_.errored = true, b(D));
          ++p >= d.length && b(null);
        }
        for (var P of d) P.type.syncfs ? P.type.syncfs(P, s, _) : _(null);
      },
      mount(s, l, d) {
        if (typeof s == "string") throw s;
        var p = d === "/", b = !d, _;
        if (p && m.root) throw new m.ErrnoError(10);
        if (!p && !b) {
          var P = m.lookupPath(d, {
            follow_mount: false
          });
          if (d = P.path, _ = P.node, m.isMountpoint(_)) throw new m.ErrnoError(10);
          if (!m.isDir(_.mode)) throw new m.ErrnoError(54);
        }
        var D = {
          type: s,
          opts: l,
          mountpoint: d,
          mounts: []
        }, U = s.mount(D);
        return U.mount = D, D.root = U, p ? m.root = U : _ && (_.mounted = D, _.mount && _.mount.mounts.push(D)), U;
      },
      unmount(s) {
        var l = m.lookupPath(s, {
          follow_mount: false
        });
        if (!m.isMountpoint(l.node)) throw new m.ErrnoError(28);
        var d = l.node, p = d.mounted, b = m.getMounts(p);
        for (var [_, P] of Object.entries(m.nameTable)) for (; P; ) {
          var D = P.name_next;
          b.includes(P.mount) && m.destroyNode(P), P = D;
        }
        d.mounted = null;
        var U = d.mount.mounts.indexOf(p);
        x(U !== -1), d.mount.mounts.splice(U, 1);
      },
      lookup(s, l) {
        return s.node_ops.lookup(s, l);
      },
      mknod(s, l, d) {
        var p = m.lookupPath(s, {
          parent: true
        }), b = p.node, _ = ot.basename(s);
        if (!_) throw new m.ErrnoError(28);
        if (_ === "." || _ === "..") throw new m.ErrnoError(20);
        var P = m.mayCreate(b, _);
        if (P) throw new m.ErrnoError(P);
        if (!b.node_ops.mknod) throw new m.ErrnoError(63);
        return b.node_ops.mknod(b, _, l, d);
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
        var d = s.split("/"), p = "";
        for (var b of d) if (b) {
          (p || ot.isAbs(s)) && (p += "/"), p += b;
          try {
            m.mkdir(p, l);
          } catch (_) {
            if (_.errno != 20) throw _;
          }
        }
      },
      mkdev(s, l, d) {
        return typeof d > "u" && (d = l, l = 438), l |= 8192, m.mknod(s, l, d);
      },
      symlink(s, l) {
        if (!cn.resolve(s)) throw new m.ErrnoError(44);
        var d = m.lookupPath(l, {
          parent: true
        }), p = d.node;
        if (!p) throw new m.ErrnoError(44);
        var b = ot.basename(l), _ = m.mayCreate(p, b);
        if (_) throw new m.ErrnoError(_);
        if (!p.node_ops.symlink) throw new m.ErrnoError(63);
        return p.node_ops.symlink(p, b, s);
      },
      rename(s, l) {
        var d = ot.dirname(s), p = ot.dirname(l), b = ot.basename(s), _ = ot.basename(l), P, D, U;
        if (P = m.lookupPath(s, {
          parent: true
        }), D = P.node, P = m.lookupPath(l, {
          parent: true
        }), U = P.node, !D || !U) throw new m.ErrnoError(44);
        if (D.mount !== U.mount) throw new m.ErrnoError(75);
        var ie = m.lookupNode(D, b), be = cn.relative(s, p);
        if (be.charAt(0) !== ".") throw new m.ErrnoError(28);
        if (be = cn.relative(l, d), be.charAt(0) !== ".") throw new m.ErrnoError(55);
        var Oe;
        try {
          Oe = m.lookupNode(U, _);
        } catch {
        }
        if (ie !== Oe) {
          var Le = m.isDir(ie.mode), _e2 = m.mayDelete(D, b, Le);
          if (_e2) throw new m.ErrnoError(_e2);
          if (_e2 = Oe ? m.mayDelete(U, _, Le) : m.mayCreate(U, _), _e2) throw new m.ErrnoError(_e2);
          if (!D.node_ops.rename) throw new m.ErrnoError(63);
          if (m.isMountpoint(ie) || Oe && m.isMountpoint(Oe)) throw new m.ErrnoError(10);
          if (U !== D && (_e2 = m.nodePermissions(D, "w"), _e2)) throw new m.ErrnoError(_e2);
          m.hashRemoveNode(ie);
          try {
            D.node_ops.rename(ie, U, _), ie.parent = U;
          } catch (Ke) {
            throw Ke;
          } finally {
            m.hashAddNode(ie);
          }
        }
      },
      rmdir(s) {
        var l = m.lookupPath(s, {
          parent: true
        }), d = l.node, p = ot.basename(s), b = m.lookupNode(d, p), _ = m.mayDelete(d, p, true);
        if (_) throw new m.ErrnoError(_);
        if (!d.node_ops.rmdir) throw new m.ErrnoError(63);
        if (m.isMountpoint(b)) throw new m.ErrnoError(10);
        d.node_ops.rmdir(d, p), m.destroyNode(b);
      },
      readdir(s) {
        var l = m.lookupPath(s, {
          follow: true
        }), d = l.node, p = m.checkOpExists(d.node_ops.readdir, 54);
        return p(d);
      },
      unlink(s) {
        var l = m.lookupPath(s, {
          parent: true
        }), d = l.node;
        if (!d) throw new m.ErrnoError(44);
        var p = ot.basename(s), b = m.lookupNode(d, p), _ = m.mayDelete(d, p, false);
        if (_) throw new m.ErrnoError(_);
        if (!d.node_ops.unlink) throw new m.ErrnoError(63);
        if (m.isMountpoint(b)) throw new m.ErrnoError(10);
        d.node_ops.unlink(d, p), m.destroyNode(b);
      },
      readlink(s) {
        var l = m.lookupPath(s), d = l.node;
        if (!d) throw new m.ErrnoError(44);
        if (!d.node_ops.readlink) throw new m.ErrnoError(28);
        return d.node_ops.readlink(d);
      },
      stat(s, l) {
        var d = m.lookupPath(s, {
          follow: !l
        }), p = d.node, b = m.checkOpExists(p.node_ops.getattr, 63);
        return b(p);
      },
      fstat(s) {
        var l = m.getStreamChecked(s), d = l.node, p = l.stream_ops.getattr, b = p ? l : d;
        return p ?? (p = d.node_ops.getattr), m.checkOpExists(p, 63), p(b);
      },
      lstat(s) {
        return m.stat(s, true);
      },
      doChmod(s, l, d, p) {
        m.doSetAttr(s, l, {
          mode: d & 4095 | l.mode & -4096,
          ctime: Date.now(),
          dontFollow: p
        });
      },
      chmod(s, l, d) {
        var p;
        if (typeof s == "string") {
          var b = m.lookupPath(s, {
            follow: !d
          });
          p = b.node;
        } else p = s;
        m.doChmod(null, p, l, d);
      },
      lchmod(s, l) {
        m.chmod(s, l, true);
      },
      fchmod(s, l) {
        var d = m.getStreamChecked(s);
        m.doChmod(d, d.node, l, false);
      },
      doChown(s, l, d) {
        m.doSetAttr(s, l, {
          timestamp: Date.now(),
          dontFollow: d
        });
      },
      chown(s, l, d, p) {
        var b;
        if (typeof s == "string") {
          var _ = m.lookupPath(s, {
            follow: !p
          });
          b = _.node;
        } else b = s;
        m.doChown(null, b, p);
      },
      lchown(s, l, d) {
        m.chown(s, l, d, true);
      },
      fchown(s, l, d) {
        var p = m.getStreamChecked(s);
        m.doChown(p, p.node, false);
      },
      doTruncate(s, l, d) {
        if (m.isDir(l.mode)) throw new m.ErrnoError(31);
        if (!m.isFile(l.mode)) throw new m.ErrnoError(28);
        var p = m.nodePermissions(l, "w");
        if (p) throw new m.ErrnoError(p);
        m.doSetAttr(s, l, {
          size: d,
          timestamp: Date.now()
        });
      },
      truncate(s, l) {
        if (l < 0) throw new m.ErrnoError(28);
        var d;
        if (typeof s == "string") {
          var p = m.lookupPath(s, {
            follow: true
          });
          d = p.node;
        } else d = s;
        m.doTruncate(null, d, l);
      },
      ftruncate(s, l) {
        var d = m.getStreamChecked(s);
        if (l < 0 || !(d.flags & 2097155)) throw new m.ErrnoError(28);
        m.doTruncate(d, d.node, l);
      },
      utime(s, l, d) {
        var p = m.lookupPath(s, {
          follow: true
        }), b = p.node, _ = m.checkOpExists(b.node_ops.setattr, 63);
        _(b, {
          atime: l,
          mtime: d
        });
      },
      open(s, l, d = 438) {
        if (s === "") throw new m.ErrnoError(44);
        l = Vt(l), l & 64 ? d = d & 4095 | 32768 : d = 0;
        var p, b;
        if (typeof s == "object") p = s;
        else {
          b = s.endsWith("/");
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
          if (b) throw new m.ErrnoError(31);
          p = m.mknod(s, d | 511, 0), P = true;
        }
        if (!p) throw new m.ErrnoError(44);
        if (m.isChrdev(p.mode) && (l &= -513), l & 65536 && !m.isDir(p.mode)) throw new m.ErrnoError(54);
        if (!P) {
          var D = m.mayOpen(p, l);
          if (D) throw new m.ErrnoError(D);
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
        return U.stream_ops.open && U.stream_ops.open(U), P && m.chmod(p, d & 511), U;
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
      llseek(s, l, d) {
        if (m.isClosed(s)) throw new m.ErrnoError(8);
        if (!s.seekable || !s.stream_ops.llseek) throw new m.ErrnoError(70);
        if (d != 0 && d != 1 && d != 2) throw new m.ErrnoError(28);
        return s.position = s.stream_ops.llseek(s, l, d), s.ungotten = [], s.position;
      },
      read(s, l, d, p, b) {
        if (x(d >= 0), p < 0 || b < 0) throw new m.ErrnoError(28);
        if (m.isClosed(s)) throw new m.ErrnoError(8);
        if ((s.flags & 2097155) === 1) throw new m.ErrnoError(8);
        if (m.isDir(s.node.mode)) throw new m.ErrnoError(31);
        if (!s.stream_ops.read) throw new m.ErrnoError(28);
        var _ = typeof b < "u";
        if (!_) b = s.position;
        else if (!s.seekable) throw new m.ErrnoError(70);
        var P = s.stream_ops.read(s, l, d, p, b);
        return _ || (s.position += P), P;
      },
      write(s, l, d, p, b, _) {
        if (x(d >= 0), x(l.subarray, "FS.write expects a TypedArray"), p < 0 || b < 0) throw new m.ErrnoError(28);
        if (m.isClosed(s)) throw new m.ErrnoError(8);
        if (!(s.flags & 2097155)) throw new m.ErrnoError(8);
        if (m.isDir(s.node.mode)) throw new m.ErrnoError(31);
        if (!s.stream_ops.write) throw new m.ErrnoError(28);
        s.seekable && s.flags & 1024 && m.llseek(s, 0, 2);
        var P = typeof b < "u";
        if (!P) b = s.position;
        else if (!s.seekable) throw new m.ErrnoError(70);
        var D = s.stream_ops.write(s, l, d, p, b, _);
        return P || (s.position += D), D;
      },
      mmap(s, l, d, p, b) {
        if (p & 2 && !(b & 2) && (s.flags & 2097155) !== 2) throw new m.ErrnoError(2);
        if ((s.flags & 2097155) === 1) throw new m.ErrnoError(2);
        if (!s.stream_ops.mmap) throw new m.ErrnoError(43);
        if (!l) throw new m.ErrnoError(28);
        return s.stream_ops.mmap(s, l, d, p, b);
      },
      msync(s, l, d, p, b) {
        return x(d >= 0), s.stream_ops.msync ? s.stream_ops.msync(s, l, d, p, b) : 0;
      },
      ioctl(s, l, d) {
        if (!s.stream_ops.ioctl) throw new m.ErrnoError(59);
        return s.stream_ops.ioctl(s, l, d);
      },
      readFile(s, l = {}) {
        l.flags = l.flags || 0, l.encoding = l.encoding || "binary", l.encoding !== "utf8" && l.encoding !== "binary" && fe(`Invalid encoding type "${l.encoding}"`);
        var d = m.open(s, l.flags), p = m.stat(s), b = p.size, _ = new Uint8Array(b);
        return m.read(d, _, 0, b, 0), l.encoding === "utf8" && (_ = Ne(_)), m.close(d), _;
      },
      writeFile(s, l, d = {}) {
        d.flags = d.flags || 577;
        var p = m.open(s, d.flags, d.mode);
        l = on(l), m.write(p, l, 0, l.byteLength, void 0, d.canOwn), m.close(p);
      },
      cwd: () => m.currentPath,
      chdir(s) {
        var l = m.lookupPath(s, {
          follow: true
        });
        if (l.node === null) throw new m.ErrnoError(44);
        if (!m.isDir(l.node.mode)) throw new m.ErrnoError(54);
        var d = m.nodePermissions(l.node, "x");
        if (d) throw new m.ErrnoError(d);
        m.currentPath = l.path;
      },
      createDefaultDirectories() {
        m.mkdir("/tmp"), m.mkdir("/home"), m.mkdir("/home/web_user");
      },
      createDefaultDevices() {
        m.mkdir("/dev"), m.registerDevice(m.makedev(1, 3), {
          read: () => 0,
          write: (p, b, _, P, D) => P,
          llseek: () => 0
        }), m.mkdev("/dev/null", m.makedev(1, 3)), un.register(m.makedev(5, 0), un.default_tty_ops), un.register(m.makedev(6, 0), un.default_tty1_ops), m.mkdev("/dev/tty", m.makedev(5, 0)), m.mkdev("/dev/tty1", m.makedev(6, 0));
        var s = new Uint8Array(1024), l = 0, d = () => (l === 0 && (Gt(s), l = s.byteLength), s[--l]);
        m.createDevice("/dev", "random", d), m.createDevice("/dev", "urandom", d), m.mkdir("/dev/shm"), m.mkdir("/dev/shm/tmp");
      },
      createSpecialDirectories() {
        m.mkdir("/proc");
        var s = m.mkdir("/proc/self");
        m.mkdir("/proc/self/fd"), m.mount({
          mount() {
            var l = m.createNode(s, "fd", 16895, 73);
            return l.stream_ops = {
              llseek: Ie.stream_ops.llseek
            }, l.node_ops = {
              lookup(d, p) {
                var b = +p, _ = m.getStreamChecked(b), P = {
                  parent: null,
                  mount: {
                    mountpoint: "fake"
                  },
                  node_ops: {
                    readlink: () => _.path
                  },
                  id: b + 1
                };
                return P.parent = P, P;
              },
              readdir() {
                return Array.from(m.streams.entries()).filter(([d, p]) => p).map(([d, p]) => d.toString());
              }
            }, l;
          }
        }, {}, "/proc/self/fd");
      },
      createStandardStreams(s, l, d) {
        s ? m.createDevice("/dev", "stdin", s) : m.symlink("/dev/tty", "/dev/stdin"), l ? m.createDevice("/dev", "stdout", null, l) : m.symlink("/dev/tty", "/dev/stdout"), d ? m.createDevice("/dev", "stderr", null, d) : m.symlink("/dev/tty1", "/dev/stderr");
        var p = m.open("/dev/stdin", 0), b = m.open("/dev/stdout", 1), _ = m.open("/dev/stderr", 1);
        x(p.fd === 0, `invalid handle for stdin (${p.fd})`), x(b.fd === 1, `invalid handle for stdout (${b.fd})`), x(_.fd === 2, `invalid handle for stderr (${_.fd})`);
      },
      staticInit() {
        m.nameTable = new Array(4096), m.mount(Ie, {}, "/"), m.createDefaultDirectories(), m.createDefaultDevices(), m.createSpecialDirectories(), m.filesystems = {
          MEMFS: Ie
        };
      },
      init(s, l, d) {
        x(!m.initialized, "FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)"), m.initialized = true, s ?? (s = t.stdin), l ?? (l = t.stdout), d ?? (d = t.stderr), m.createStandardStreams(s, l, d);
      },
      quit() {
        m.initialized = false, Go(0);
        for (var s of m.streams) s && m.close(s);
      },
      findObject(s, l) {
        var d = m.analyzePath(s, l);
        return d.exists ? d.object : null;
      },
      analyzePath(s, l) {
        try {
          var d = m.lookupPath(s, {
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
          var d = m.lookupPath(s, {
            parent: true
          });
          p.parentExists = true, p.parentPath = d.path, p.parentObject = d.node, p.name = ot.basename(s), d = m.lookupPath(s, {
            follow: !l
          }), p.exists = true, p.path = d.path, p.object = d.node, p.name = d.node.name, p.isRoot = d.path === "/";
        } catch (b) {
          p.error = b.errno;
        }
        return p;
      },
      createPath(s, l, d, p) {
        s = typeof s == "string" ? s : m.getPath(s);
        for (var b = l.split("/").reverse(); b.length; ) {
          var _ = b.pop();
          if (_) {
            var P = ot.join2(s, _);
            try {
              m.mkdir(P);
            } catch (D) {
              if (D.errno != 20) throw D;
            }
            s = P;
          }
        }
        return P;
      },
      createFile(s, l, d, p, b) {
        var _ = ot.join2(typeof s == "string" ? s : m.getPath(s), l), P = an(p, b);
        return m.create(_, P);
      },
      createDataFile(s, l, d, p, b, _) {
        var P = l;
        s && (s = typeof s == "string" ? s : m.getPath(s), P = l ? ot.join2(s, l) : s);
        var D = an(p, b), U = m.create(P, D);
        if (d) {
          d = on(d), m.chmod(U, D | 146);
          var ie = m.open(U, 577);
          m.write(ie, d, 0, d.length, 0, _), m.close(ie), m.chmod(U, D);
        }
      },
      createDevice(s, l, d, p) {
        var _a3;
        var b = ot.join2(typeof s == "string" ? s : m.getPath(s), l), _ = an(!!d, !!p);
        (_a3 = m.createDevice).major ?? (_a3.major = 64);
        var P = m.makedev(m.createDevice.major++, 0);
        return m.registerDevice(P, {
          open(D) {
            D.seekable = false;
          },
          close(D) {
            var _a4;
            ((_a4 = p == null ? void 0 : p.buffer) == null ? void 0 : _a4.length) && p(10);
          },
          read(D, U, ie, be, Oe) {
            for (var Le = 0, _e2 = 0; _e2 < be; _e2++) {
              var Ke;
              try {
                Ke = d();
              } catch {
                throw new m.ErrnoError(29);
              }
              if (Ke === void 0 && Le === 0) throw new m.ErrnoError(6);
              if (Ke == null) break;
              Le++, U[ie + _e2] = Ke;
            }
            return Le && (D.node.atime = Date.now()), Le;
          },
          write(D, U, ie, be, Oe) {
            for (var Le = 0; Le < be; Le++) try {
              p(U[ie + Le]);
            } catch {
              throw new m.ErrnoError(29);
            }
            return be && (D.node.mtime = D.node.ctime = Date.now()), Le;
          }
        }), m.mkdev(b, _, P);
      },
      forceLoadFile(s) {
        if (s.isDevice || s.isFolder || s.link || s.contents) return true;
        if (globalThis.XMLHttpRequest) fe("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");
        else try {
          s.contents = k(s.url);
        } catch {
          throw new m.ErrnoError(29);
        }
      },
      createLazyFile(s, l, d, p, b) {
        class _ {
          constructor() {
            __publicField(this, "lengthKnown", false);
            __publicField(this, "chunks", []);
          }
          get(Le) {
            if (!(Le > this.length - 1 || Le < 0)) {
              var _e2 = Le % this.chunkSize, Ke = Le / this.chunkSize | 0;
              return this.getter(Ke)[_e2];
            }
          }
          setDataGetter(Le) {
            this.getter = Le;
          }
          cacheLength() {
            var Le = new XMLHttpRequest();
            Le.open("HEAD", d, false), Le.send(null), Le.status >= 200 && Le.status < 300 || Le.status === 304 || fe("Couldn't load " + d + ". Status: " + Le.status);
            var _e2 = Number(Le.getResponseHeader("Content-length")), Ke, ht = (Ke = Le.getResponseHeader("Accept-Ranges")) && Ke === "bytes", Mt = (Ke = Le.getResponseHeader("Content-Encoding")) && Ke === "gzip", _t = 1024 * 1024;
            ht || (_t = _e2);
            var Lt = (dn, Mn) => {
              dn > Mn && fe("invalid range (" + dn + ", " + Mn + ") or no bytes requested!"), Mn > _e2 - 1 && fe("only " + _e2 + " bytes available! programmer error!");
              var jt = new XMLHttpRequest();
              return jt.open("GET", d, false), _e2 !== _t && jt.setRequestHeader("Range", "bytes=" + dn + "-" + Mn), jt.responseType = "arraybuffer", jt.overrideMimeType && jt.overrideMimeType("text/plain; charset=x-user-defined"), jt.send(null), jt.status >= 200 && jt.status < 300 || jt.status === 304 || fe("Couldn't load " + d + ". Status: " + jt.status), jt.response !== void 0 ? new Uint8Array(jt.response || []) : _n(jt.responseText || "");
            }, zt = this;
            zt.setDataGetter((dn) => {
              var Mn = dn * _t, jt = (dn + 1) * _t - 1;
              return jt = Math.min(jt, _e2 - 1), typeof zt.chunks[dn] > "u" && (zt.chunks[dn] = Lt(Mn, jt)), typeof zt.chunks[dn] > "u" && fe("doXHR failed!"), zt.chunks[dn];
            }), (Mt || !_e2) && (_t = _e2 = 1, _e2 = this.getter(0).length, _t = _e2, T("LazyFiles on gzip forces download of the whole file when length is accessed")), this._length = _e2, this._chunkSize = _t, this.lengthKnown = true;
          }
          get length() {
            return this.lengthKnown || this.cacheLength(), this._length;
          }
          get chunkSize() {
            return this.lengthKnown || this.cacheLength(), this._chunkSize;
          }
        }
        if (globalThis.XMLHttpRequest) {
          i || fe("Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc");
          var P = new _(), D = {
            isDevice: false,
            contents: P
          };
        } else var D = {
          isDevice: false,
          url: d
        };
        var U = m.createFile(s, l, D, p, b);
        D.contents ? U.contents = D.contents : D.url && (U.contents = null, U.url = D.url), Object.defineProperties(U, {
          usedBytes: {
            get: function() {
              return this.contents.length;
            }
          }
        });
        var ie = {};
        for (const [Oe, Le] of Object.entries(U.stream_ops)) ie[Oe] = (..._e2) => (m.forceLoadFile(U), Le(..._e2));
        function be(Oe, Le, _e2, Ke, ht) {
          var Mt = Oe.node.contents;
          if (ht >= Mt.length) return 0;
          var _t = Math.min(Mt.length - ht, Ke);
          if (x(_t >= 0), Mt.slice) for (var Lt = 0; Lt < _t; Lt++) Le[_e2 + Lt] = Mt[ht + Lt];
          else for (var Lt = 0; Lt < _t; Lt++) Le[_e2 + Lt] = Mt.get(ht + Lt);
          return _t;
        }
        return ie.read = (Oe, Le, _e2, Ke, ht) => (m.forceLoadFile(U), be(Oe, Le, _e2, Ke, ht)), ie.mmap = (Oe, Le, _e2, Ke, ht) => {
          m.forceLoadFile(U);
          var Mt = rt();
          if (!Mt) throw new m.ErrnoError(48);
          return be(Oe, Me, Mt, Le, _e2), {
            ptr: Mt,
            allocated: true
          };
        }, U.stream_ops = ie, U;
      }
    }, gt = {
      calculateAt(s, l, d) {
        if (ot.isAbs(l)) return l;
        var p;
        if (s === -100) p = m.cwd();
        else {
          var b = gt.getStreamFromFD(s);
          p = b.path;
        }
        if (l.length == 0) {
          if (!d) throw new m.ErrnoError(44);
          return p;
        }
        return p + "/" + l;
      },
      writeStat(s, l) {
        j[s >> 2] = l.dev, j[s + 4 >> 2] = l.mode, j[s + 8 >> 2] = l.nlink, j[s + 12 >> 2] = l.uid, j[s + 16 >> 2] = l.gid, j[s + 20 >> 2] = l.rdev, De[s + 24 >> 3] = BigInt(l.size), te[s + 32 >> 2] = 4096, te[s + 36 >> 2] = l.blocks;
        var d = l.atime.getTime(), p = l.mtime.getTime(), b = l.ctime.getTime();
        return De[s + 40 >> 3] = BigInt(Math.floor(d / 1e3)), j[s + 48 >> 2] = d % 1e3 * 1e3 * 1e3, De[s + 56 >> 3] = BigInt(Math.floor(p / 1e3)), j[s + 64 >> 2] = p % 1e3 * 1e3 * 1e3, De[s + 72 >> 3] = BigInt(Math.floor(b / 1e3)), j[s + 80 >> 2] = b % 1e3 * 1e3 * 1e3, De[s + 88 >> 3] = BigInt(l.ino), 0;
      },
      writeStatFs(s, l) {
        j[s + 4 >> 2] = l.bsize, j[s + 60 >> 2] = l.bsize, De[s + 8 >> 3] = BigInt(l.blocks), De[s + 16 >> 3] = BigInt(l.bfree), De[s + 24 >> 3] = BigInt(l.bavail), De[s + 32 >> 3] = BigInt(l.files), De[s + 40 >> 3] = BigInt(l.ffree), j[s + 48 >> 2] = l.fsid, j[s + 64 >> 2] = l.flags, j[s + 56 >> 2] = l.namelen;
      },
      doMsync(s, l, d, p, b) {
        if (!m.isFile(l.node.mode)) throw new m.ErrnoError(43);
        if (p & 2) return 0;
        var _ = Je.slice(s, s + d);
        m.msync(l, _, b, d, p);
      },
      getStreamFromFD(s) {
        var l = m.getStreamChecked(s);
        return l;
      },
      varargs: void 0,
      getStr(s) {
        var l = mt(s);
        return l;
      }
    };
    function lr(s, l, d) {
      gt.varargs = d;
      try {
        var p = gt.getStreamFromFD(s);
        switch (l) {
          case 0: {
            var b = Ht();
            if (b < 0) return -28;
            for (; m.streams[b]; ) b++;
            var _;
            return _ = m.dupStream(p, b), _.fd;
          }
          case 1:
          case 2:
            return 0;
          case 3:
            return p.flags;
          case 4: {
            var b = Ht();
            return p.flags |= b, 0;
          }
          case 12: {
            var b = qt(), P = 0;
            return K[b + P >> 1] = 2, 0;
          }
          case 13:
          case 14:
            return 0;
        }
        return -28;
      } catch (D) {
        if (typeof m > "u" || D.name !== "ErrnoError") throw D;
        return -D.errno;
      }
    }
    function Ui(s, l, d) {
      gt.varargs = d;
      try {
        var p = gt.getStreamFromFD(s);
        switch (l) {
          case 21509:
            return p.tty ? 0 : -59;
          case 21505: {
            if (!p.tty) return -59;
            if (p.tty.ops.ioctl_tcgets) {
              var b = p.tty.ops.ioctl_tcgets(p), _ = qt();
              te[_ >> 2] = b.c_iflag || 0, te[_ + 4 >> 2] = b.c_oflag || 0, te[_ + 8 >> 2] = b.c_cflag || 0, te[_ + 12 >> 2] = b.c_lflag || 0;
              for (var P = 0; P < 32; P++) Me[_ + P + 17] = b.c_cc[P] || 0;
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
              for (var _ = qt(), D = te[_ >> 2], U = te[_ + 4 >> 2], ie = te[_ + 8 >> 2], be = te[_ + 12 >> 2], Oe = [], P = 0; P < 32; P++) Oe.push(Me[_ + P + 17]);
              return p.tty.ops.ioctl_tcsets(p.tty, l, {
                c_iflag: D,
                c_oflag: U,
                c_cflag: ie,
                c_lflag: be,
                c_cc: Oe
              });
            }
            return 0;
          }
          case 21519: {
            if (!p.tty) return -59;
            var _ = qt();
            return te[_ >> 2] = 0, 0;
          }
          case 21520:
            return p.tty ? -28 : -59;
          case 21537:
          case 21531: {
            var _ = qt();
            return m.ioctl(p, l, _);
          }
          case 21523: {
            if (!p.tty) return -59;
            if (p.tty.ops.ioctl_tiocgwinsz) {
              var Le = p.tty.ops.ioctl_tiocgwinsz(p.tty), _ = qt();
              K[_ >> 1] = Le[0], K[_ + 2 >> 1] = Le[1];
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
    function En(s, l, d, p) {
      gt.varargs = p;
      try {
        l = gt.getStr(l), l = gt.calculateAt(s, l);
        var b = p ? Ht() : 0;
        return m.open(l, d, b).fd;
      } catch (_) {
        if (typeof m > "u" || _.name !== "ErrnoError") throw _;
        return -_.errno;
      }
    }
    var Nr = () => fe("native code called abort()"), F = (s) => {
      for (var l = ""; ; ) {
        var d = Je[s++];
        if (!d) return l;
        l += String.fromCharCode(d);
      }
    }, ve = {}, je = {}, at = {}, kt = class extends Error {
      constructor(l) {
        super(l), this.name = "BindingError";
      }
    }, We = (s) => {
      throw new kt(s);
    };
    function vn(s, l, d = {}) {
      var p = l.name;
      if (s || We(`type "${p}" must have a positive integer typeid pointer`), je.hasOwnProperty(s)) {
        if (d.ignoreDuplicateRegistrations) return;
        We(`Cannot register type '${p}' twice`);
      }
      if (je[s] = l, delete at[s], ve.hasOwnProperty(s)) {
        var b = ve[s];
        delete ve[s], b.forEach((_) => _());
      }
    }
    function ft(s, l, d = {}) {
      return vn(s, l, d);
    }
    var Yt = (s, l, d) => {
      switch (l) {
        case 1:
          return d ? (p) => Me[p] : (p) => Je[p];
        case 2:
          return d ? (p) => K[p >> 1] : (p) => ae[p >> 1];
        case 4:
          return d ? (p) => te[p >> 2] : (p) => j[p >> 2];
        case 8:
          return d ? (p) => De[p >> 3] : (p) => He[p >> 3];
        default:
          throw new TypeError(`invalid integer width (${l}): ${s}`);
      }
    }, xt = (s) => {
      if (s === null) return "null";
      var l = typeof s;
      return l === "object" || l === "array" || l === "function" ? s.toString() : "" + s;
    }, pn = (s, l, d, p) => {
      if (l < d || l > p) throw new TypeError(`Passing a number "${xt(l)}" from JS side to C/C++ side to an argument of type "${s}", which is outside the valid range [${d}, ${p}]!`);
    }, rr = (s, l, d, p, b) => {
      l = F(l);
      const _ = p === 0n;
      let P = (D) => D;
      if (_) {
        const D = d * 8;
        P = (U) => BigInt.asUintN(D, U), b = P(b);
      }
      ft(s, {
        name: l,
        fromWireType: P,
        toWireType: (D, U) => {
          if (typeof U == "number") U = BigInt(U);
          else if (typeof U != "bigint") throw new TypeError(`Cannot convert "${xt(U)}" to ${l}`);
          return pn(l, U, p, b), U;
        },
        readValueFromPointer: Yt(l, d, !_),
        destructorFunction: null
      });
    }, Ge = (s, l, d, p) => {
      l = F(l), ft(s, {
        name: l,
        fromWireType: function(b) {
          return !!b;
        },
        toWireType: function(b, _) {
          return _ ? d : p;
        },
        readValueFromPointer: function(b) {
          return this.fromWireType(Je[b]);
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
    }), vt = (s) => {
      function l(d) {
        return d.$$.ptrType.registeredClass.name;
      }
      We(l(s) + " instance already deleted");
    }, yn = false, mn = (s) => {
    }, ni = (s) => {
      s.smartPtr ? s.smartPtrType.rawDestructor(s.smartPtr) : s.ptrType.registeredClass.rawDestructor(s.ptr);
    }, Bn = (s) => {
      s.count.value -= 1;
      var l = s.count.value === 0;
      l && ni(s);
    }, Yn = (s, l, d) => {
      if (l === d) return s;
      if (d.baseClass === void 0) return null;
      var p = Yn(s, l, d.baseClass);
      return p === null ? null : d.downcast(p);
    }, ri = {}, Ur = {}, _s = (s, l) => {
      for (l === void 0 && We("ptr should not be undefined"); s.baseClass; ) l = s.upcast(l), s = s.baseClass;
      return l;
    }, ks = (s, l) => (l = _s(s, l), Ur[l]), $o = class extends Error {
      constructor(l) {
        super(l), this.name = "InternalError";
      }
    }, ii = (s) => {
      throw new $o(s);
    }, ir = (s, l) => {
      (!l.ptrType || !l.ptr) && ii("makeClassHandle requires ptr and ptrType");
      var d = !!l.smartPtrType, p = !!l.smartPtr;
      return d !== p && ii("Both smartPtrType and smartPtr must be specified"), l.count = {
        value: 1
      }, Br(Object.create(s, {
        $$: {
          value: l,
          writable: true
        }
      }));
    };
    function xs(s) {
      var l = this.getPointee(s);
      if (!l) return this.destructor(s), null;
      var d = ks(this.registeredClass, l);
      if (d !== void 0) {
        if (d.$$.count.value === 0) return d.$$.ptr = l, d.$$.smartPtr = s, d.clone();
        var p = d.clone();
        return this.destructor(s), p;
      }
      function b() {
        return this.isSmartPointer ? ir(this.registeredClass.instancePrototype, {
          ptrType: this.pointeeType,
          ptr: l,
          smartPtrType: this,
          smartPtr: s
        }) : ir(this.registeredClass.instancePrototype, {
          ptrType: this,
          ptr: s
        });
      }
      var _ = this.registeredClass.getActualType(l), P = ri[_];
      if (!P) return b.call(this);
      var D;
      this.isConst ? D = P.constPointerType : D = P.pointerType;
      var U = Yn(l, this.registeredClass, D.registeredClass);
      return U === null ? b.call(this) : this.isSmartPointer ? ir(D.registeredClass.instancePrototype, {
        ptrType: D,
        ptr: U,
        smartPtrType: this,
        smartPtr: s
      }) : ir(D.registeredClass.instancePrototype, {
        ptrType: D,
        ptr: U
      });
    }
    var Br = (s) => globalThis.FinalizationRegistry ? (yn = new FinalizationRegistry((l) => {
      console.warn(l.leakWarning), Bn(l.$$);
    }), Br = (l) => {
      var d = l.$$, p = !!d.smartPtr;
      if (p) {
        var b = {
          $$: d
        }, _ = d.ptrType.registeredClass, P = new Error(`Embind found a leaked C++ instance ${_.name} <${Ye(d.ptr)}>.
We'll free it automatically in this case, but this functionality is not reliable across various environments.
Make sure to invoke .delete() manually once you're done with the instance instead.
Originally allocated`);
        "captureStackTrace" in Error && Error.captureStackTrace(P, xs), b.leakWarning = P.stack.replace(/^Error: /, ""), yn.register(l, b, l);
      }
      return l;
    }, mn = (l) => yn.unregister(l), Br(s)) : (Br = (l) => l, s), _f = () => {
      let s = Ts.prototype;
      Object.assign(s, {
        isAliasOf(d) {
          if (!(this instanceof Ts) || !(d instanceof Ts)) return false;
          var p = this.$$.ptrType.registeredClass, b = this.$$.ptr;
          d.$$ = d.$$;
          for (var _ = d.$$.ptrType.registeredClass, P = d.$$.ptr; p.baseClass; ) b = p.upcast(b), p = p.baseClass;
          for (; _.baseClass; ) P = _.upcast(P), _ = _.baseClass;
          return p === _ && b === P;
        },
        clone() {
          if (this.$$.ptr || vt(this), this.$$.preservePointerOnDelete) return this.$$.count.value += 1, this;
          var d = Br(Object.create(Object.getPrototypeOf(this), {
            $$: {
              value: Ve(this.$$)
            }
          }));
          return d.$$.count.value += 1, d.$$.deleteScheduled = false, d;
        },
        delete() {
          this.$$.ptr || vt(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && We("Object already scheduled for deletion"), mn(this), Bn(this.$$), this.$$.preservePointerOnDelete || (this.$$.smartPtr = void 0, this.$$.ptr = void 0);
        },
        isDeleted() {
          return !this.$$.ptr;
        },
        deleteLater() {
          return this.$$.ptr || vt(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && We("Object already scheduled for deletion"), this.$$.deleteScheduled = true, this;
        }
      });
      const l = Symbol.dispose;
      l && (s[l] = s.delete);
    };
    function Ts() {
    }
    var Es = (s, l) => Object.defineProperty(l, "name", {
      value: s
    }), Xl = (s, l, d) => {
      if (s[l].overloadTable === void 0) {
        var p = s[l];
        s[l] = function(...b) {
          return s[l].overloadTable.hasOwnProperty(b.length) || We(`Function '${d}' called with an invalid number of arguments (${b.length}) - expects one of (${s[l].overloadTable})!`), s[l].overloadTable[b.length].apply(this, b);
        }, s[l].overloadTable = [], s[l].overloadTable[p.argCount] = p;
      }
    }, Bi = (s, l, d) => {
      t.hasOwnProperty(s) ? ((d === void 0 || t[s].overloadTable !== void 0 && t[s].overloadTable[d] !== void 0) && We(`Cannot register public name '${s}' twice`), Xl(t, s, s), t[s].overloadTable.hasOwnProperty(d) && We(`Cannot register multiple overloads of a function with the same number of arguments (${d})!`), t[s].overloadTable[d] = l) : (t[s] = l, t[s].argCount = d);
    }, kf = 48, xf = 57, Tf = (s) => {
      x(typeof s == "string"), s = s.replace(/[^a-zA-Z0-9_]/g, "$");
      var l = s.charCodeAt(0);
      return l >= kf && l <= xf ? `_${s}` : s;
    };
    function Ef(s, l, d, p, b, _, P, D) {
      this.name = s, this.constructor = l, this.instancePrototype = d, this.rawDestructor = p, this.baseClass = b, this.getActualType = _, this.upcast = P, this.downcast = D, this.pureVirtualFunctions = [];
    }
    var As = (s, l, d) => {
      for (; l !== d; ) l.upcast || We(`Expected null or instance of ${d.name}, got an instance of ${l.name}`), s = l.upcast(s), l = l.baseClass;
      return s;
    };
    function Af(s, l) {
      if (l === null) return this.isReference && We(`null is not a valid ${this.name}`), 0;
      l.$$ || We(`Cannot pass "${xt(l)}" as a ${this.name}`), l.$$.ptr || We(`Cannot pass deleted object as a pointer of type ${this.name}`);
      var d = l.$$.ptrType.registeredClass, p = As(l.$$.ptr, d, this.registeredClass);
      return p;
    }
    function Pf(s, l) {
      var d;
      if (l === null) return this.isReference && We(`null is not a valid ${this.name}`), this.isSmartPointer ? (d = this.rawConstructor(), s !== null && s.push(this.rawDestructor, d), d) : 0;
      (!l || !l.$$) && We(`Cannot pass "${xt(l)}" as a ${this.name}`), l.$$.ptr || We(`Cannot pass deleted object as a pointer of type ${this.name}`), !this.isConst && l.$$.ptrType.isConst && We(`Cannot convert argument of type ${l.$$.smartPtrType ? l.$$.smartPtrType.name : l.$$.ptrType.name} to parameter type ${this.name}`);
      var p = l.$$.ptrType.registeredClass;
      if (d = As(l.$$.ptr, p, this.registeredClass), this.isSmartPointer) switch (l.$$.smartPtr === void 0 && We("Passing raw pointer to smart pointer is illegal"), this.sharingPolicy) {
        case 0:
          l.$$.smartPtrType === this ? d = l.$$.smartPtr : We(`Cannot convert argument of type ${l.$$.smartPtrType ? l.$$.smartPtrType.name : l.$$.ptrType.name} to parameter type ${this.name}`);
          break;
        case 1:
          d = l.$$.smartPtr;
          break;
        case 2:
          if (l.$$.smartPtrType === this) d = l.$$.smartPtr;
          else {
            var b = l.clone();
            d = this.rawShare(d, $n.toHandle(() => b.delete())), s !== null && s.push(this.rawDestructor, d);
          }
          break;
        default:
          We("Unsupported sharing policy");
      }
      return d;
    }
    function Mf(s, l) {
      if (l === null) return this.isReference && We(`null is not a valid ${this.name}`), 0;
      l.$$ || We(`Cannot pass "${xt(l)}" as a ${this.name}`), l.$$.ptr || We(`Cannot pass deleted object as a pointer of type ${this.name}`), l.$$.ptrType.isConst && We(`Cannot convert argument of type ${l.$$.ptrType.name} to parameter type ${this.name}`);
      var d = l.$$.ptrType.registeredClass, p = As(l.$$.ptr, d, this.registeredClass);
      return p;
    }
    function Ps(s) {
      return this.fromWireType(j[s >> 2]);
    }
    var Cf = () => {
      Object.assign(Ms.prototype, {
        getPointee(s) {
          return this.rawGetPointee && (s = this.rawGetPointee(s)), s;
        },
        destructor(s) {
          var _a3;
          (_a3 = this.rawDestructor) == null ? void 0 : _a3.call(this, s);
        },
        readValueFromPointer: Ps,
        fromWireType: xs
      });
    };
    function Ms(s, l, d, p, b, _, P, D, U, ie, be) {
      this.name = s, this.registeredClass = l, this.isReference = d, this.isConst = p, this.isSmartPointer = b, this.pointeeType = _, this.sharingPolicy = P, this.rawGetPointee = D, this.rawConstructor = U, this.rawShare = ie, this.rawDestructor = be, !b && l.baseClass === void 0 ? p ? (this.toWireType = Af, this.destructorFunction = null) : (this.toWireType = Mf, this.destructorFunction = null) : this.toWireType = Pf;
    }
    var Kl = (s, l, d) => {
      t.hasOwnProperty(s) || ii("Replacing nonexistent public symbol"), t[s].overloadTable !== void 0 && d !== void 0 ? t[s].overloadTable[d] = l : (t[s] = l, t[s].argCount = d);
    }, Jl = [], If = (s) => {
      var l = Jl[s];
      return l || (Jl[s] = l = Ko.get(s)), x(Ko.get(s) == l, "JavaScript-side Wasm function table mirror is out of date!"), l;
    }, cr = (s, l, d = false) => {
      x(!d, "Async bindings are only supported with JSPI."), s = F(s);
      function p() {
        var _ = If(l);
        return _;
      }
      var b = p();
      return typeof b != "function" && We(`unknown function pointer with signature ${s}: ${l}`), b;
    };
    class Rf extends Error {
    }
    var Zl = (s) => {
      var l = lc(s), d = F(l);
      return Sr(l), d;
    }, si = (s, l) => {
      var d = [], p = {};
      function b(_) {
        if (!p[_] && !je[_]) {
          if (at[_]) {
            at[_].forEach(b);
            return;
          }
          d.push(_), p[_] = true;
        }
      }
      throw l.forEach(b), new Rf(`${s}: ` + d.map(Zl).join([
        ", "
      ]));
    }, ur = (s, l, d) => {
      s.forEach((D) => at[D] = l);
      function p(D) {
        var U = d(D);
        U.length !== s.length && ii("Mismatched type converter count");
        for (var ie = 0; ie < s.length; ++ie) ft(s[ie], U[ie]);
      }
      var b = new Array(l.length), _ = [], P = 0;
      for (let [D, U] of l.entries()) je.hasOwnProperty(U) ? b[D] = je[U] : (_.push(U), ve.hasOwnProperty(U) || (ve[U] = []), ve[U].push(() => {
        b[D] = je[U], ++P, P === _.length && p(b);
      }));
      _.length === 0 && p(b);
    }, Lf = (s, l, d, p, b, _, P, D, U, ie, be, Oe, Le) => {
      be = F(be), _ = cr(b, _), D && (D = cr(P, D)), ie && (ie = cr(U, ie)), Le = cr(Oe, Le);
      var _e2 = Tf(be);
      Bi(_e2, function() {
        si(`Cannot construct ${be} due to unbound types`, [
          p
        ]);
      }), ur([
        s,
        l,
        d
      ], p ? [
        p
      ] : [], (Ke) => {
        var _a3;
        Ke = Ke[0];
        var ht, Mt;
        p ? (ht = Ke.registeredClass, Mt = ht.instancePrototype) : Mt = Ts.prototype;
        var _t = Es(be, function(...ai) {
          if (Object.getPrototypeOf(this) !== Lt) throw new kt(`Use 'new' to construct ${be}`);
          if (zt.constructor_body === void 0) throw new kt(`${be} has no accessible constructor`);
          var $i = zt.constructor_body[ai.length];
          if ($i === void 0) throw new kt(`Tried to invoke ctor of ${be} with invalid number of parameters (${ai.length}) - expected (${Object.keys(zt.constructor_body).toString()}) parameters instead!`);
          return $i.apply(this, ai);
        }), Lt = Object.create(Mt, {
          constructor: {
            value: _t
          }
        });
        _t.prototype = Lt;
        var zt = new Ef(be, _t, Lt, Le, ht, _, D, ie);
        zt.baseClass && ((_a3 = zt.baseClass).__derivedClasses ?? (_a3.__derivedClasses = []), zt.baseClass.__derivedClasses.push(zt));
        var dn = new Ms(be, zt, true, false, false), Mn = new Ms(be + "*", zt, false, false, false), jt = new Ms(be + " const*", zt, false, true, false);
        return ri[s] = {
          pointerType: Mn,
          constPointerType: jt
        }, Kl(_e2, _t), [
          dn,
          Mn,
          jt
        ];
      });
    }, Wo = (s, l) => {
      for (var d = [], p = 0; p < s; p++) d.push(j[l + p * 4 >> 2]);
      return d;
    }, zo = (s) => {
      for (; s.length; ) {
        var l = s.pop(), d = s.pop();
        d(l);
      }
    };
    function Ql(s) {
      for (var l = 1; l < s.length; ++l) if (s[l] !== null && s[l].destructorFunction === void 0) return true;
      return false;
    }
    function Of(s, l, d, p, b) {
      if (s < l || s > d) {
        var _ = l == d ? l : `${l} to ${d}`;
        b(`function ${p} called with ${s} arguments, expected ${_}`);
      }
    }
    function Ff(s, l, d, p) {
      var b = Ql(s), _ = s.length - 2, P = [], D = [
        "fn"
      ];
      l && D.push("thisWired");
      for (var U = 0; U < _; ++U) P.push(`arg${U}`), D.push(`arg${U}Wired`);
      P = P.join(","), D = D.join(",");
      var ie = `return function (${P}) {
`;
      ie += `checkArgCount(arguments.length, minArgs, maxArgs, humanName, throwBindingError);
`, b && (ie += `var destructors = [];
`);
      var be = b ? "destructors" : "null", Oe = [
        "humanName",
        "throwBindingError",
        "invoker",
        "fn",
        "runDestructors",
        "fromRetWire",
        "toClassParamWire"
      ];
      l && (ie += `var thisWired = toClassParamWire(${be}, this);
`);
      for (var U = 0; U < _; ++U) {
        var Le = `toArg${U}Wire`;
        ie += `var arg${U}Wired = ${Le}(${be}, arg${U});
`, Oe.push(Le);
      }
      if (ie += (d || p ? "var rv = " : "") + `invoker(${D});
`, b) ie += `runDestructors(destructors);
`;
      else for (var U = l ? 1 : 2; U < s.length; ++U) {
        var _e2 = U === 1 ? "thisWired" : "arg" + (U - 2) + "Wired";
        s[U].destructorFunction !== null && (ie += `${_e2}_dtor(${_e2});
`, Oe.push(`${_e2}_dtor`));
      }
      return d && (ie += `var ret = fromRetWire(rv);
return ret;
`), ie += `}
`, Oe.push("checkArgCount", "minArgs", "maxArgs"), ie = `if (arguments.length !== ${Oe.length}){ throw new Error(humanName + "Expected ${Oe.length} closure arguments " + arguments.length + " given."); }
${ie}`, new Function(Oe, ie);
    }
    function Df(s) {
      for (var l = s.length - 2, d = s.length - 1; d >= 2 && s[d].optional; --d) l--;
      return l;
    }
    function Ho(s, l, d, p, b, _) {
      var P = l.length;
      P < 2 && We("argTypes array size mismatch! Must at least get return value and 'this' types!"), x(!_, "Async bindings are only supported with JSPI.");
      for (var D = l[1] !== null && d !== null, U = Ql(l), ie = !l[0].isVoid, be = P - 2, Oe = Df(l), Le = l[0], _e2 = l[1], Ke = [
        s,
        We,
        p,
        b,
        zo,
        Le.fromWireType.bind(Le),
        _e2 == null ? void 0 : _e2.toWireType.bind(_e2)
      ], ht = 2; ht < P; ++ht) {
        var Mt = l[ht];
        Ke.push(Mt.toWireType.bind(Mt));
      }
      if (!U) for (var ht = D ? 1 : 2; ht < l.length; ++ht) l[ht].destructorFunction !== null && Ke.push(l[ht].destructorFunction);
      Ke.push(Of, Oe, be);
      var Lt = Ff(l, D, ie, _)(...Ke);
      return Es(s, Lt);
    }
    var Nf = (s, l, d, p, b, _) => {
      x(l > 0);
      var P = Wo(l, d);
      b = cr(p, b), ur([], [
        s
      ], (D) => {
        D = D[0];
        var U = `constructor ${D.name}`;
        if (D.registeredClass.constructor_body === void 0 && (D.registeredClass.constructor_body = []), D.registeredClass.constructor_body[l - 1] !== void 0) throw new kt(`Cannot register multiple constructors with identical number of parameters (${l - 1}) for class '${D.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);
        return D.registeredClass.constructor_body[l - 1] = () => {
          si(`Cannot construct ${D.name} due to unbound types`, P);
        }, ur([], P, (ie) => (ie.splice(1, 0, null), D.registeredClass.constructor_body[l - 1] = Ho(U, ie, null, b, _), [])), [];
      });
    }, ec = (s) => {
      s = s.trim();
      const l = s.indexOf("(");
      return l === -1 ? s : (x(s.endsWith(")"), "Parentheses for argument names should match."), s.slice(0, l));
    }, Uf = (s, l, d, p, b, _, P, D, U, ie) => {
      var be = Wo(d, p);
      l = F(l), l = ec(l), _ = cr(b, _, U), ur([], [
        s
      ], (Oe) => {
        Oe = Oe[0];
        var Le = `${Oe.name}.${l}`;
        l.startsWith("@@") && (l = Symbol[l.substring(2)]), D && Oe.registeredClass.pureVirtualFunctions.push(l);
        function _e2() {
          si(`Cannot call ${Le} due to unbound types`, be);
        }
        var Ke = Oe.registeredClass.instancePrototype, ht = Ke[l];
        return ht === void 0 || ht.overloadTable === void 0 && ht.className !== Oe.name && ht.argCount === d - 2 ? (_e2.argCount = d - 2, _e2.className = Oe.name, Ke[l] = _e2) : (Xl(Ke, l, Le), Ke[l].overloadTable[d - 2] = _e2), ur([], be, (Mt) => {
          var _t = Ho(Le, Mt, Oe, _, P, U);
          return Ke[l].overloadTable === void 0 ? (_t.argCount = d - 2, Ke[l] = _t) : Ke[l].overloadTable[d - 2] = _t, [];
        }), [];
      });
    }, tc = (s, l, d) => (s instanceof Object || We(`${d} with invalid "this": ${s}`), s instanceof l.registeredClass.constructor || We(`${d} incompatible with "this" of type ${s.constructor.name}`), s.$$.ptr || We(`cannot call emscripten binding method ${d} on deleted object`), As(s.$$.ptr, s.$$.ptrType.registeredClass, l.registeredClass)), Bf = (s, l, d, p, b, _, P, D, U, ie) => {
      l = F(l), b = cr(p, b), ur([], [
        s
      ], (be) => {
        be = be[0];
        var Oe = `${be.name}.${l}`, Le = {
          get() {
            si(`Cannot access ${Oe} due to unbound types`, [
              d,
              P
            ]);
          },
          enumerable: true,
          configurable: true
        };
        return U ? Le.set = () => si(`Cannot access ${Oe} due to unbound types`, [
          d,
          P
        ]) : Le.set = (_e2) => We(Oe + " is a read-only property"), Object.defineProperty(be.registeredClass.instancePrototype, l, Le), ur([], U ? [
          d,
          P
        ] : [
          d
        ], (_e2) => {
          var Ke = _e2[0], ht = {
            get() {
              var _t = tc(this, be, Oe + " getter");
              return Ke.fromWireType(b(_, _t));
            },
            enumerable: true
          };
          if (U) {
            U = cr(D, U);
            var Mt = _e2[1];
            ht.set = function(_t) {
              var Lt = tc(this, be, Oe + " setter"), zt = [];
              U(ie, Lt, Mt.toWireType(zt, _t)), zo(zt);
            };
          }
          return Object.defineProperty(be.registeredClass.instancePrototype, l, ht), [];
        }), [];
      });
    }, $f = (s, l, d) => {
      s = F(s), ur([], [
        l
      ], (p) => (p = p[0], t[s] = p.fromWireType(d), []));
    }, nc = [], jn = [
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
      s > 9 && --jn[s + 1] === 0 && (x(jn[s] !== void 0, "Decref for unallocated handle."), jn[s], jn[s] = void 0, nc.push(s));
    }, $n = {
      toValue: (s) => (s || We(`Cannot use deleted val. handle = ${s}`), x(s === 2 || jn[s] !== void 0 && s % 2 === 0, `invalid handle: ${s}`), jn[s]),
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
            const l = nc.pop() || jn.length;
            return jn[l] = s, jn[l + 1] = 1, l;
          }
        }
      }
    }, Wf = {
      name: "emscripten::val",
      fromWireType: (s) => {
        var l = $n.toValue(s);
        return Vo(s), l;
      },
      toWireType: (s, l) => $n.toHandle(l),
      readValueFromPointer: Ps,
      destructorFunction: null
    }, zf = (s) => ft(s, Wf), Yo = (s, l, d) => {
      switch (l) {
        case 1:
          return d ? function(p) {
            return this.fromWireType(Me[p]);
          } : function(p) {
            return this.fromWireType(Je[p]);
          };
        case 2:
          return d ? function(p) {
            return this.fromWireType(K[p >> 1]);
          } : function(p) {
            return this.fromWireType(ae[p >> 1]);
          };
        case 4:
          return d ? function(p) {
            return this.fromWireType(te[p >> 2]);
          } : function(p) {
            return this.fromWireType(j[p >> 2]);
          };
        default:
          throw new TypeError(`invalid integer width (${l}): ${s}`);
      }
    };
    function Hf(s) {
      return s === 0 ? "object" : s === 1 ? "number" : "string";
    }
    var Vf = (s, l, d, p, b) => {
      l = F(l);
      const _ = Hf(b);
      switch (_) {
        case "object": {
          let ie = function() {
          };
          ie.values = {}, ft(s, {
            name: l,
            constructor: ie,
            valueType: _,
            fromWireType: function(be) {
              return this.constructor.values[be];
            },
            toWireType: (be, Oe) => Oe.value,
            readValueFromPointer: Yo(l, d, p),
            destructorFunction: null
          }), Bi(l, ie);
          break;
        }
        case "number": {
          var P = {};
          ft(s, {
            name: l,
            keysMap: P,
            valueType: _,
            fromWireType: (ie) => ie,
            toWireType: (ie, be) => be,
            readValueFromPointer: Yo(l, d, p),
            destructorFunction: null
          }), Bi(l, P), delete t[l].argCount;
          break;
        }
        case "string": {
          var D = {}, U = {}, P = {};
          ft(s, {
            name: l,
            valuesMap: D,
            reverseMap: U,
            keysMap: P,
            valueType: _,
            fromWireType: function(be) {
              return this.reverseMap[be];
            },
            toWireType: function(be, Oe) {
              return this.valuesMap[Oe];
            },
            readValueFromPointer: Yo(l, d, p),
            destructorFunction: null
          }), Bi(l, P), delete t[l].argCount;
          break;
        }
      }
    }, rc = (s, l) => {
      var d = je[s];
      return d === void 0 && We(`${l} has unknown type ${Zl(s)}`), d;
    }, Yf = (s, l, d) => {
      var p = rc(s, "enum");
      switch (l = F(l), p.valueType) {
        case "object": {
          var b = p.constructor, _ = Object.create(p.constructor.prototype, {
            value: {
              value: d
            },
            constructor: {
              value: Es(`${p.name}_${l}`, function() {
              })
            }
          });
          b.values[d] = _, b[l] = _;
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
    }, jf = (s, l) => {
      switch (l) {
        case 4:
          return function(d) {
            return this.fromWireType(it[d >> 2]);
          };
        case 8:
          return function(d) {
            return this.fromWireType(Y[d >> 3]);
          };
        default:
          throw new TypeError(`invalid float width (${l}): ${s}`);
      }
    }, qf = (s, l, d) => {
      l = F(l), ft(s, {
        name: l,
        fromWireType: (p) => p,
        toWireType: (p, b) => {
          if (typeof b != "number" && typeof b != "boolean") throw new TypeError(`Cannot convert ${xt(b)} to ${l}`);
          return b;
        },
        readValueFromPointer: jf(l, d),
        destructorFunction: null
      });
    }, Gf = (s, l, d, p, b, _, P, D) => {
      var U = Wo(l, d);
      s = F(s), s = ec(s), b = cr(p, b, P), Bi(s, function() {
        si(`Cannot call ${s} due to unbound types`, U);
      }, l - 1), ur([], U, (ie) => {
        var be = [
          ie[0],
          null
        ].concat(ie.slice(1));
        return Kl(s, Ho(s, be, null, b, _, P), l - 1), [];
      });
    }, Xf = (s, l, d, p, b) => {
      l = F(l);
      const _ = p === 0;
      let P = (U) => U;
      if (_) {
        var D = 32 - 8 * d;
        P = (U) => U << D >>> D, b = P(b);
      }
      ft(s, {
        name: l,
        fromWireType: P,
        toWireType: (U, ie) => {
          if (typeof ie != "number" && typeof ie != "boolean") throw new TypeError(`Cannot convert "${xt(ie)}" to ${l}`);
          return pn(l, ie, p, b), ie;
        },
        readValueFromPointer: Yt(l, d, p !== 0),
        destructorFunction: null
      });
    }, Kf = (s, l, d) => {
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
      ], b = p[l];
      function _(P) {
        var D = j[P >> 2], U = j[P + 4 >> 2];
        return new b(Me.buffer, U, D);
      }
      d = F(d), ft(s, {
        name: d,
        fromWireType: _,
        readValueFromPointer: _
      }, {
        ignoreDuplicateRegistrations: true
      });
    }, Jf = (s, l, d) => (x(typeof d == "number", "stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), Sn(s, Je, l, d)), Zf = (s, l) => {
      l = F(l), ft(s, {
        name: l,
        fromWireType(d) {
          var p = j[d >> 2], b = d + 4, _;
          return _ = mt(b, p, true), Sr(d), _;
        },
        toWireType(d, p) {
          p instanceof ArrayBuffer && (p = new Uint8Array(p));
          var b, _ = typeof p == "string";
          _ || ArrayBuffer.isView(p) && p.BYTES_PER_ELEMENT == 1 || We("Cannot pass non-string to std::string"), _ ? b = Xt(p) : b = p.length;
          var P = qo(4 + b + 1), D = P + 4;
          return j[P >> 2] = b, _ ? Jf(p, D, b + 1) : Je.set(p, D), d !== null && d.push(Sr, P), P;
        },
        readValueFromPointer: Ps,
        destructorFunction(d) {
          Sr(d);
        }
      });
    }, ic = globalThis.TextDecoder ? new TextDecoder("utf-16le") : void 0, Qf = (s, l, d) => {
      x(s % 2 == 0, "Pointer passed to UTF16ToString must be aligned to two bytes!");
      var p = s >> 1, b = xe(ae, p, l / 2, d);
      if (b - p > 16 && ic) return ic.decode(ae.subarray(p, b));
      for (var _ = "", P = p; P < b; ++P) {
        var D = ae[P];
        _ += String.fromCharCode(D);
      }
      return _;
    }, eh = (s, l, d) => {
      if (x(l % 2 == 0, "Pointer passed to stringToUTF16 must be aligned to two bytes!"), x(typeof d == "number", "stringToUTF16(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), d ?? (d = 2147483647), d < 2) return 0;
      d -= 2;
      for (var p = l, b = d < s.length * 2 ? d / 2 : s.length, _ = 0; _ < b; ++_) {
        var P = s.charCodeAt(_);
        K[l >> 1] = P, l += 2;
      }
      return K[l >> 1] = 0, l - p;
    }, th = (s) => s.length * 2, nh = (s, l, d) => {
      x(s % 4 == 0, "Pointer passed to UTF32ToString must be aligned to four bytes!");
      for (var p = "", b = s >> 2, _ = 0; !(_ >= l / 4); _++) {
        var P = j[b + _];
        if (!P && !d) break;
        p += String.fromCodePoint(P);
      }
      return p;
    }, rh = (s, l, d) => {
      if (x(l % 4 == 0, "Pointer passed to stringToUTF32 must be aligned to four bytes!"), x(typeof d == "number", "stringToUTF32(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), d ?? (d = 2147483647), d < 4) return 0;
      for (var p = l, b = p + d - 4, _ = 0; _ < s.length; ++_) {
        var P = s.codePointAt(_);
        if (P > 65535 && _++, te[l >> 2] = P, l += 4, l + 4 > b) break;
      }
      return te[l >> 2] = 0, l - p;
    }, ih = (s) => {
      for (var l = 0, d = 0; d < s.length; ++d) {
        var p = s.codePointAt(d);
        p > 65535 && d++, l += 4;
      }
      return l;
    }, sh = (s, l, d) => {
      d = F(d);
      var p, b, _;
      l === 2 ? (p = Qf, b = eh, _ = th) : (x(l === 4, "only 2-byte and 4-byte strings are currently supported"), p = nh, b = rh, _ = ih), ft(s, {
        name: d,
        fromWireType: (P) => {
          var D = j[P >> 2], U = p(P + 4, D * l, true);
          return Sr(P), U;
        },
        toWireType: (P, D) => {
          typeof D != "string" && We(`Cannot pass non-string to C++ string type ${d}`);
          var U = _(D), ie = qo(4 + U + l);
          return j[ie >> 2] = U / l, b(D, ie + 4, U + l), P !== null && P.push(Sr, ie), ie;
        },
        readValueFromPointer: Ps,
        destructorFunction(P) {
          Sr(P);
        }
      });
    }, oh = (s, l) => {
      l = F(l), ft(s, {
        isVoid: true,
        name: l,
        fromWireType: () => {
        },
        toWireType: (d, p) => {
        }
      });
    }, jo = [], ah = (s) => {
      var l = jo.length;
      return jo.push(s), l;
    }, lh = (s, l) => {
      for (var d = new Array(s), p = 0; p < s; ++p) d[p] = rc(j[l + p * 4 >> 2], `parameter ${p}`);
      return d;
    }, ch = (s, l, d) => {
      var p = [], b = s(p, d);
      return p.length && (j[l >> 2] = $n.toHandle(p)), b;
    }, uh = {}, sc = (s) => {
      var l = uh[s];
      return l === void 0 ? F(s) : l;
    }, dh = (s, l, d) => {
      var p = 8, [b, ..._] = lh(s, l), P = b.toWireType.bind(b), D = _.map((_e2) => _e2.readValueFromPointer.bind(_e2));
      s--;
      var U = {
        toValue: $n.toValue
      }, ie = D.map((_e2, Ke) => {
        var ht = `argFromPtr${Ke}`;
        return U[ht] = _e2, `${ht}(args${Ke ? "+" + Ke * p : ""})`;
      }), be;
      switch (d) {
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
          U.getStringOrSymbol = sc, be = "toValue(handle)[getStringOrSymbol(methodName)]";
          break;
      }
      be += `(${ie})`, b.isVoid || (U.toReturnWire = P, U.emval_returnValue = ch, be = `return emval_returnValue(toReturnWire, destructorsRef, ${be})`), be = `return function (handle, methodName, destructorsRef, args) {
${be}
}`;
      var Oe = new Function(Object.keys(U), be)(...Object.values(U)), Le = `methodCaller<(${_.map((_e2) => _e2.name)}) => ${b.name}>`;
      return ah(Es(Le, Oe));
    }, fh = (s) => {
      s > 9 && (jn[s + 1] += 1);
    }, hh = (s, l, d, p, b) => jo[s](l, d, p, b), ph = () => $n.toHandle([]), mh = (s) => $n.toHandle(sc(s)), gh = () => $n.toHandle({}), vh = (s) => {
      var l = $n.toValue(s);
      zo(l), Vo(s);
    }, yh = (s, l, d) => {
      s = $n.toValue(s), l = $n.toValue(l), d = $n.toValue(d), s[l] = d;
    }, bh = () => Date.now(), wh = () => 2147483648, Sh = (s, l) => (x(l, "alignment argument is required"), Math.ceil(s / l) * l), _h = (s) => {
      var l = Cs.buffer.byteLength, d = (s - l + 65535) / 65536 | 0;
      try {
        return Cs.grow(d), we(), 1;
      } catch (p) {
        L(`growMemory: Attempted to grow heap from ${l} bytes to ${s} bytes, but got error: ${p}`);
      }
    }, kh = (s) => {
      var l = Je.length;
      s >>>= 0, x(s > l);
      var d = wh();
      if (s > d) return L(`Cannot enlarge memory, requested ${s} bytes, but the limit is ${d} bytes!`), false;
      for (var p = 1; p <= 4; p *= 2) {
        var b = l * (1 + 0.2 / p);
        b = Math.min(b, s + 100663296);
        var _ = Math.min(d, Sh(Math.max(s, b), 65536)), P = _h(_);
        if (P) return true;
      }
      return L(`Failed to grow the heap from ${l} bytes to ${_} bytes, not enough memory!`), false;
    }, oc = 0, ac = () => $e || oc > 0, xh = (s) => {
      var _a3;
      ac() || ((_a3 = t.onExit) == null ? void 0 : _a3.call(t, s), $ = true), f(s, new N(s));
    }, Th = (s, l) => {
      if (Yh(), ac() && !l) {
        var d = `program exited (with status: ${s}), but keepRuntimeAlive() is set (counter=${oc}) due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)`;
        ge == null ? void 0 : ge(d), L(d);
      }
      xh(s);
    }, Eh = Th;
    function Ah(s) {
      try {
        var l = gt.getStreamFromFD(s);
        return m.close(l), 0;
      } catch (d) {
        if (typeof m > "u" || d.name !== "ErrnoError") throw d;
        return d.errno;
      }
    }
    var Ph = (s, l, d, p) => {
      for (var b = 0, _ = 0; _ < d; _++) {
        var P = j[l >> 2], D = j[l + 4 >> 2];
        l += 8;
        var U = m.read(s, Me, P, D, p);
        if (U < 0) return -1;
        if (b += U, U < D) break;
      }
      return b;
    };
    function Mh(s, l, d, p) {
      try {
        var b = gt.getStreamFromFD(s), _ = Ph(b, l, d);
        return j[p >> 2] = _, 0;
      } catch (P) {
        if (typeof m > "u" || P.name !== "ErrnoError") throw P;
        return P.errno;
      }
    }
    var Ch = 9007199254740992, Ih = -9007199254740992, Rh = (s) => s < Ih || s > Ch ? NaN : Number(s);
    function Lh(s, l, d, p) {
      l = Rh(l);
      try {
        if (isNaN(l)) return 61;
        var b = gt.getStreamFromFD(s);
        return m.llseek(b, l, d), De[p >> 3] = BigInt(b.position), b.getdents && l === 0 && d === 0 && (b.getdents = null), 0;
      } catch (_) {
        if (typeof m > "u" || _.name !== "ErrnoError") throw _;
        return _.errno;
      }
    }
    var Oh = (s, l, d, p) => {
      for (var b = 0, _ = 0; _ < d; _++) {
        var P = j[l >> 2], D = j[l + 4 >> 2];
        l += 8;
        var U = m.write(s, Me, P, D, p);
        if (U < 0) return -1;
        if (b += U, U < D) break;
      }
      return b;
    };
    function Fh(s, l, d, p) {
      try {
        var b = gt.getStreamFromFD(s), _ = Oh(b, l, d);
        return j[p >> 2] = _, 0;
      } catch (P) {
        if (typeof m > "u" || P.name !== "ErrnoError") throw P;
        return P.errno;
      }
    }
    var Dh = (...s) => m.createPath(...s), Nh = (...s) => m.unlink(...s), Uh = (...s) => m.createLazyFile(...s), Bh = (...s) => m.createDevice(...s);
    m.createPreloadedFile = hn, m.preloadFile = Fn, m.staticInit(), _f(), Cf(), x(jn.length === 5 * 2);
    {
      if (t.noExitRuntime && ($e = t.noExitRuntime), t.preloadPlugins && (ln = t.preloadPlugins), t.print && (T = t.print), t.printErr && (L = t.printErr), t.wasmBinary && (A = t.wasmBinary), zh(), t.arguments && t.arguments, t.thisProgram && t.thisProgram, x(typeof t.memoryInitializerPrefixURL > "u", "Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead"), x(typeof t.pthreadMainPrefixURL > "u", "Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead"), x(typeof t.cdInitializerPrefixURL > "u", "Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead"), x(typeof t.filePackagePrefixURL > "u", "Module.filePackagePrefixURL option was removed, use Module.locateFile instead"), x(typeof t.read > "u", "Module.read option was removed"), x(typeof t.readAsync > "u", "Module.readAsync option was removed (modify readAsync in JS)"), x(typeof t.readBinary > "u", "Module.readBinary option was removed (modify readBinary in JS)"), x(typeof t.setWindowTitle > "u", "Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)"), x(typeof t.TOTAL_MEMORY > "u", "Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY"), x(typeof t.ENVIRONMENT > "u", "Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)"), x(typeof t.STACK_SIZE > "u", "STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time"), x(typeof t.wasmMemory > "u", "Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally"), x(typeof t.INITIAL_MEMORY > "u", "Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically"), t.preInit) for (typeof t.preInit == "function" && (t.preInit = [
        t.preInit
      ]); t.preInit.length > 0; ) t.preInit.shift()();
      W("preInit");
    }
    t.addRunDependency = Zt, t.removeRunDependency = Rt, t.FS_preloadFile = Fn, t.FS_unlink = Nh, t.FS_createPath = Dh, t.FS_createDevice = Bh, t.FS = m, t.FS_createDataFile = ne, t.FS_createLazyFile = Uh;
    var $h = [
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
    $h.forEach(Z);
    var Wh = [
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
    Wh.forEach(ce);
    function zh() {
      pe("fetchSettings"), pe("logReadFiles"), pe("loadSplitModule"), pe("onMalloc"), pe("onRealloc"), pe("onFree"), pe("onSbrkGrow");
    }
    var lc = le("___getTypeName"), qo = le("_malloc"), Sr = le("_free"), Go = le("_fflush"), Xo = le("_emscripten_stack_get_end"), cc = le("_strerror"), uc = le("_emscripten_stack_init"), Cs = le("wasmMemory"), Ko = le("wasmTable");
    function Hh(s) {
      x(typeof s.__getTypeName < "u", "missing Wasm export: __getTypeName"), x(typeof s.malloc < "u", "missing Wasm export: malloc"), x(typeof s.free < "u", "missing Wasm export: free"), x(typeof s.fflush < "u", "missing Wasm export: fflush"), x(typeof s.emscripten_stack_get_end < "u", "missing Wasm export: emscripten_stack_get_end"), x(typeof s.emscripten_stack_get_base < "u", "missing Wasm export: emscripten_stack_get_base"), x(typeof s.strerror < "u", "missing Wasm export: strerror"), x(typeof s.emscripten_stack_init < "u", "missing Wasm export: emscripten_stack_init"), x(typeof s.emscripten_stack_get_free < "u", "missing Wasm export: emscripten_stack_get_free"), x(typeof s._emscripten_stack_restore < "u", "missing Wasm export: _emscripten_stack_restore"), x(typeof s._emscripten_stack_alloc < "u", "missing Wasm export: _emscripten_stack_alloc"), x(typeof s.emscripten_stack_get_current < "u", "missing Wasm export: emscripten_stack_get_current"), x(typeof s.memory < "u", "missing Wasm export: memory"), x(typeof s.__indirect_function_table < "u", "missing Wasm export: __indirect_function_table"), lc = H("__getTypeName", 1), qo = H("malloc", 1), Sr = H("free", 1), Go = H("fflush", 1), Xo = s.emscripten_stack_get_end, s.emscripten_stack_get_base, cc = H("strerror", 1), uc = s.emscripten_stack_init, s.emscripten_stack_get_free, s._emscripten_stack_restore, s._emscripten_stack_alloc, s.emscripten_stack_get_current, Cs = t.wasmMemory = s.memory, Ko = s.__indirect_function_table;
    }
    var dc = {
      __assert_fail: Ze,
      __cxa_throw: Kt,
      __syscall_fcntl64: lr,
      __syscall_ioctl: Ui,
      __syscall_openat: En,
      _abort_js: Nr,
      _embind_register_bigint: rr,
      _embind_register_bool: Ge,
      _embind_register_class: Lf,
      _embind_register_class_constructor: Nf,
      _embind_register_class_function: Uf,
      _embind_register_class_property: Bf,
      _embind_register_constant: $f,
      _embind_register_emval: zf,
      _embind_register_enum: Vf,
      _embind_register_enum_value: Yf,
      _embind_register_float: qf,
      _embind_register_function: Gf,
      _embind_register_integer: Xf,
      _embind_register_memory_view: Kf,
      _embind_register_std_string: Zf,
      _embind_register_std_wstring: sh,
      _embind_register_void: oh,
      _emval_create_invoker: dh,
      _emval_decref: Vo,
      _emval_incref: fh,
      _emval_invoke: hh,
      _emval_new_array: ph,
      _emval_new_cstring: mh,
      _emval_new_object: gh,
      _emval_run_destructors: vh,
      _emval_set_property: yh,
      emscripten_date_now: bh,
      emscripten_resize_heap: kh,
      exit: Eh,
      fd_close: Ah,
      fd_read: Mh,
      fd_seek: Lh,
      fd_write: Fh
    }, fc;
    function Vh() {
      uc(), O();
    }
    function Jo() {
      if (Xe > 0) {
        et = Jo;
        return;
      }
      if (Vh(), Ae(), Xe > 0) {
        et = Jo;
        return;
      }
      function s() {
        var _a3;
        x(!fc), fc = true, t.calledRun = true, !$ && (Re(), Ee == null ? void 0 : Ee(t), (_a3 = t.onRuntimeInitialized) == null ? void 0 : _a3.call(t), W("onRuntimeInitialized"), x(!t._main, 'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]'), ue());
      }
      t.setStatus ? (t.setStatus("Running..."), setTimeout(() => {
        setTimeout(() => t.setStatus(""), 1), s();
      }, 1)) : s(), z();
    }
    function Yh() {
      var _a3;
      var s = T, l = L, d = false;
      T = L = (U) => {
        d = true;
      };
      try {
        Go(0);
        for (var p of [
          "stdout",
          "stderr"
        ]) {
          var b = m.analyzePath("/dev/" + p);
          if (!b) return;
          var _ = b.object, P = _.rdev, D = un.ttys[P];
          ((_a3 = D == null ? void 0 : D.output) == null ? void 0 : _a3.length) && (d = true);
        }
      } catch {
      }
      T = s, L = l, d && nt("stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.");
    }
    var oi;
    oi = await ee(), Jo(), Be ? e = t : e = new Promise((s, l) => {
      Ee = s, ge = l;
    });
    for (const s of Object.keys(t)) s in n || Object.defineProperty(n, s, {
      configurable: true,
      get() {
        fe(`Access to module property ('${s}') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.`);
      }
    });
    return e;
  }
  let Ls = null;
  function bp() {
    return Ls || (Ls = yp({
      print: (n) => console.log("micropolisengine:", n),
      printErr: (n) => console.error("micropolisengine: ERROR:", n),
      setStatus: (n) => console.log("micropolisengine: status:", n),
      locateFile: (n) => n.startsWith("/") ? n : `/${n}`,
      onRuntimeInitialized: () => console.log("micropolisengine: runtime initialized")
    }), Ls);
  }
  function Eu(n) {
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
  function vc(n, e) {
    const t = Eu(n);
    if (!t) return null;
    const r = e.getMapAddress() / 2, i = r + e.getMapSize() / 2, o = t.subarray(r, i), c = e.getMopAddress() / 2, u = c + e.getMopSize() / 2, h = t.subarray(c, u);
    return {
      mapData: o,
      mopData: h
    };
  }
  let dr = null, Cn = null;
  const ia = "__MICROPOLIS_SINGLETON__";
  function bl() {
    const n = globalThis;
    return n[ia] || (n[ia] = {
      simulator: null,
      engine: null,
      viewCount: 0
    }), n[ia];
  }
  async function wp() {
    const n = bl();
    return n.engine ? (dr = n.engine, dr) : dr ? (n.engine = dr, dr) : (dr = await bp(), n.engine = dr, dr);
  }
  class Sp {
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
      __publicField(this, "speed", Ii(Eo));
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
      if (this.disposed = false, this.micropolisengine = await wp(), this.micropolisengine === null) {
        console.warn("MicropolisSimulator: error loading engine module.");
        return;
      }
      if (this.micropolis = new dr.Micropolis(), this.micropolis === null) {
        console.warn("MicropolisSimulator: error creating Micropolis instance.");
        return;
      }
      e ? (this.callback = new this.micropolisengine.JSCallback(e), this.micropolis.setCallback(this.callback, this)) : this.callback = null, this.render = t || (() => {
      });
      const r = vc(this.micropolisengine, this.micropolis);
      r ? (this.mapData = r.mapData, this.mopData = r.mopData) : console.warn("MicropolisSimulator: HEAPU16 view unavailable; mapData/mopData left null"), this.micropolis.init(), this.isInitialized = true;
    }
    syncMapViews() {
      if (!this.micropolisengine || !this.micropolis) return false;
      const e = vc(this.micropolisengine, this.micropolis);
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
      this.disposed || (this.ticks % (((_a2 = this.speed) == null ? void 0 : _a2.every) ?? 1) === 0 && ((_b2 = this.micropolis) == null ? void 0 : _b2.simTick()), this.ticks += 1, (_c2 = this.micropolis) == null ? void 0 : _c2.animateTiles(), this.drawViews());
    }
    drawViews() {
      if (this.renderCallbacks.size > 0) for (const e of this.renderCallbacks) try {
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
  async function _p(n, e) {
    const t = bl();
    if (t.simulator && (Cn = t.simulator), Cn ? Cn.registerRenderCallback(e || (() => {
    })) : (Cn = new Sp(), await Cn.initialize(n, e), Cn.registerRenderCallback(e || (() => {
    })), Cn.loadDefaultCityOnce(), Cn.micropolis.enableDisasters = true, Cn.setSpeed(Cn.speed), Cn.setPaused(false), t.simulator = Cn), t.viewCount = (t.viewCount || 0) + 1, t.viewCount === 1) try {
      Cn.setPaused(false);
    } catch {
    }
    return Cn;
  }
  function kp(n) {
    const e = bl();
    if (e.simulator && (n && e.simulator.unregisterRenderCallback(n), e.viewCount = Math.max(0, (e.viewCount || 0) - 1), e.viewCount, e.viewCount === 0)) try {
      e.simulator.setPaused(true);
    } catch {
    }
  }
  const xp = {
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
  function ss(n) {
    return n < 0 ? "" : xp[n] ?? `City message #${n}`;
  }
  const Au = /* @__PURE__ */ new Set([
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
  ]), Tp = /* @__PURE__ */ new Set([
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
  ], Pu = "micropolis-tile-set";
  function Ep() {
    var _a2;
    try {
      const n = Number((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Pu));
      return Number.isInteger(n) && n >= 0 && n < Jn.length ? n : 0;
    } catch {
      return 0;
    }
  }
  function wl(n) {
    var _a2;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem(Pu, String(n));
    } catch {
    }
  }
  let Ut = G(null);
  function gn() {
    var _a2;
    const n = (_a2 = a(Ut)) == null ? void 0 : _a2.micropolis;
    if (!n) throw new Error("micropolisReactive: attach MicropolisSimulator before engine access");
    return n;
  }
  let no = G(0), bi = G(0), wi = G(0), ro = G(""), La = G(""), Oa = G(0), Fa = G(0), Da = G(0), io = G(0), so = G(0), oo = G(1), Zi = G(false), sa = G(It(Eo)), Na = G(0), oa = G(0), ao = G(0), kn = G(0), yc = G(0), bc = G(It({
    x: 0,
    y: 0,
    w: 0,
    h: 0
  })), lo = G(0), qs = G(0), Ua = G(0), Ba = G(-1), $a = G(0), Wa = G(0), za = G(false), Ha = G(false), qi = G(false), Gs = G(It({
    visible: false
  })), Va = G(0), Ya = G(0), ja = G(0);
  function Ft() {
    var _a2, _b2;
    const n = (_a2 = a(Ut)) == null ? void 0 : _a2.micropolis;
    n && (C(no, n.totalFunds, true), C(bi, n.cityYear, true), C(wi, n.cityMonth, true), C(ro, n.cityName, true), C(La, n.cityFileName, true), C(io, ((_b2 = n.gameLevel) == null ? void 0 : _b2.value) ?? Number(n.gameLevel), true), C(so, n.simSpeed, true), C(oo, n.simPasses, true), C(Zi, n.simPaused, true), C(ao, n.cityTax, true), C(Va, n.cityPop, true), C(Ya, n.cityScore, true), C(ja, n.cityTime, true));
  }
  let aa = null, co = G(null), Mu = null, Cu = null, Iu = null, Ru = G(It({
    strength: 0,
    at: 0
  }));
  const wc = 2e3;
  let Vr = It([]);
  class Ap {
    autoGoto(e, t, r, i, o) {
      var _a2;
      (_a2 = a(co)) == null ? void 0 : _a2(r, i, true);
    }
    didGenerateMap(e, t, r) {
      Ft(), Nt(kn);
    }
    didLoadCity(e, t, r) {
      Ft(), Nt(kn);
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
      Nt(kn);
    }
    didWinGame(e, t) {
      Ft();
    }
    didntLoadCity(e, t, r) {
    }
    didntSaveCity(e, t, r) {
    }
    makeSound(e, t, r, i, o, c) {
      Mu == null ? void 0 : Mu(r, i, o, c);
    }
    newGame(e, t) {
      Ft(), Nt(kn);
    }
    saveCityAs(e, t, r) {
      Ft();
    }
    sendMessage(e, t, r, i, o, c, u) {
      var _a2, _b2, _c2;
      C(Ba, r, true), C($a, i, true), C(Wa, o, true), C(za, c, true), C(Ha, u, true);
      const h = Vr[Vr.length - 1];
      r > 0 && !(h && h.index === r && h.year === a(bi) && h.month === a(wi)) && (Vr.push({
        index: r,
        x: i,
        y: o,
        picture: c,
        important: u,
        year: a(bi),
        month: a(wi)
      }), i >= 0 && o >= 0 && Au.has(r) && ((_b2 = (_a2 = a(Ut)) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.autoGoto) && ((_c2 = a(co)) == null ? void 0 : _c2(i, o, true)), Vr.length > wc && Vr.splice(0, Vr.length - wc));
    }
    showBudgetAndWait(e, t) {
      C(qi, true), Nt(lo), Cu == null ? void 0 : Cu();
    }
    showZoneStatus(e, t, r, i, o, c, u, h, f, w) {
      C(Gs, {
        visible: true,
        tileCategory: r,
        populationDensity: i,
        landValue: o,
        crimeRate: c,
        pollution: u,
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
      Nt(kn), C(Ru, {
        strength: r,
        at: performance.now()
      }, true), Iu == null ? void 0 : Iu(r);
    }
    startGame(e, t) {
      Ft();
    }
    startScenario(e, t, r) {
      Ft();
    }
    updateBudget(e, t) {
      Nt(lo);
    }
    updateCityName(e, t, r) {
      C(ro, r, true);
    }
    updateDate(e, t, r, i) {
      C(bi, r, true), C(wi, i, true);
    }
    updateDemand(e, t, r, i, o) {
      C(Oa, r, true), C(Fa, i, true), C(Da, o, true);
    }
    updateEvaluation(e, t) {
      Nt(qs);
    }
    updateFunds(e, t, r) {
      C(no, r, true);
    }
    updateGameLevel(e, t, r) {
      C(io, r, true);
    }
    updateHistory(e, t) {
      Nt(Ua);
    }
    updateMap(e, t) {
      Nt(kn);
    }
    updateOptions(e, t) {
      Nt(Na), Ft();
    }
    updatePasses(e, t, r) {
      C(oo, r, true);
    }
    updatePaused(e, t, r) {
      C(Zi, r, true);
    }
    updateSpeed(e, t, r) {
      C(so, r, true);
    }
    updateTaxRate(e, t, r) {
      C(ao, r, true);
    }
    delete() {
    }
  }
  const Pp = new Ap();
  function Mp() {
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
  function Lu() {
    var _a2;
    const n = (_a2 = a(Ut)) == null ? void 0 : _a2.micropolisengine;
    return n ? {
      w: n.WORLD_W,
      h: n.WORLD_H
    } : null;
  }
  function la(n, e) {
    const t = Lu();
    return !t || n < 0 || e < 0 || n >= t.w || e >= t.h ? null : e * t.w + n;
  }
  const X = {
    get engineCallback() {
      return Pp;
    },
    attach(n) {
      var _a2;
      C(Ut, n, true), n.onPausedChange = (e) => {
        C(Zi, e, true);
      }, n.onSpeedChange = (e) => {
        C(sa, e.id, true);
      }, n.onTileSetChange = (e) => {
        C(oa, e, true), wl(e);
      }, C(oa, n.tileSet ?? 0, true), C(sa, ((_a2 = n.speed) == null ? void 0 : _a2.id) ?? Eo, true), Ft();
    },
    detach() {
      a(Ut) && (a(Ut).onPausedChange = null, a(Ut).onSpeedChange = null, a(Ut).onTileSetChange = null), C(Ut, null);
    },
    syncFromEngine: Ft,
    get quake() {
      return a(Ru);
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
        return n ? Eu(n) : null;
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
      bounds: Lu,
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
      scalars: Mp,
      tile(n, e) {
        var _a2;
        const t = (_a2 = a(Ut)) == null ? void 0 : _a2.micropolis;
        return !t || la(n, e) === null ? null : t.getTile(n, e);
      }
    },
    poke: {
      setTile(n, e, t) {
        const r = gn();
        la(n, e) !== null && (r.setTile(n, e, t), Nt(kn));
      },
      setFunds(n) {
        gn().setFunds(n), Ft();
      },
      setCityTax(n) {
        gn().setCityTax(n), Ft();
      },
      setPasses(n) {
        gn().setPasses(n), Ft();
      },
      setSpeed(n) {
        gn().setSpeed(n), Ft();
      },
      setGameLevel(n) {
        gn().setGameLevel(n), Ft();
      },
      pause() {
        gn().pause(), Ft();
      },
      resume() {
        gn().resume(), Ft();
      },
      doTool(n, e, t) {
        const r = gn().doTool(n, e, t);
        return Nt(kn), r;
      },
      loadCity(n) {
        const e = gn().loadCity(n);
        return Ft(), Nt(kn), e;
      },
      generateSomeRandomCity() {
        gn().generateSomeRandomCity(), Ft(), Nt(kn);
      },
      clearMap() {
        gn().clearMap(), Ft(), Nt(kn);
      },
      generateMap(n) {
        gn().generateMap(n), Ft(), Nt(kn);
      },
      updateMaps() {
        gn().updateMaps(), Nt(kn);
      },
      updateEvaluation() {
        gn().updateEvaluation(), Nt(qs);
      },
      updateFundsFromEngine() {
        gn().updateFunds(), Ft();
      },
      doBudget() {
        gn().doBudget(), Ft(), C(qi, false);
      },
      setAutoBudget(n) {
        gn().setAutoBudget(n), Ft();
      },
      bumpMap() {
        Nt(kn);
      }
    },
    registerMapPan(n) {
      C(co, n, true);
    },
    registerEarthquake(n) {
      Iu = n;
    },
    registerBudgetWait(n) {
      Cu = n;
    },
    get messageLog() {
      return Vr;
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
      Mu = n;
    },
    clearBudgetModalRequest() {
      C(qi, false);
    },
    clearZoneStatus() {
      C(Gs, {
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
      return a(bi);
    },
    get cityMonth() {
      return a(wi);
    },
    get cityName() {
      return a(ro);
    },
    get cityFileName() {
      return a(La);
    },
    get demandR() {
      return a(Oa);
    },
    get demandC() {
      return a(Fa);
    },
    get demandI() {
      return a(Da);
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
      return a(Zi);
    },
    get speedId() {
      return a(sa);
    },
    get tileSet() {
      return a(oa);
    },
    get optionsRevision() {
      return a(Na);
    },
    bumpOptions() {
      Nt(Na);
    },
    get cityTax() {
      return a(ao);
    },
    get mapRevision() {
      return a(kn);
    },
    get mapCameraRevision() {
      return a(yc);
    },
    bumpMapCameraRevision() {
      Nt(yc);
    },
    get mapView() {
      return a(bc);
    },
    setMapView(n, e, t, r) {
      C(bc, {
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
      return a(Ua);
    },
    get messageIndex() {
      return a(Ba);
    },
    get messageX() {
      return a($a);
    },
    get messageY() {
      return a(Wa);
    },
    get messagePicture() {
      return a(za);
    },
    get messageImportant() {
      return a(Ha);
    },
    get budgetModalRequested() {
      return a(qi);
    },
    get zoneStatus() {
      return a(Gs);
    },
    get cityPop() {
      return a(Va);
    },
    get cityScore() {
      return a(Ya);
    },
    get cityTime() {
      return a(ja);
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
        cityYear: a(bi),
        cityMonth: a(wi),
        cityName: a(ro),
        cityFileName: a(La),
        demandR: a(Oa),
        demandC: a(Fa),
        demandI: a(Da),
        gameLevel: a(io),
        simSpeed: a(so),
        simPasses: a(oo),
        simPaused: a(Zi),
        cityTax: a(ao),
        mapRevision: a(kn),
        budgetRevision: a(lo),
        evaluationRevision: a(qs),
        historyRevision: a(Ua),
        messageIndex: a(Ba),
        messageX: a($a),
        messageY: a(Wa),
        messagePicture: a(za),
        messageImportant: a(Ha),
        budgetModalRequested: a(qi),
        zoneStatus: a(Gs),
        cityPop: a(Va),
        cityScore: a(Ya),
        cityTime: a(ja),
        worldWidth: ((_b2 = (_a2 = a(Ut)) == null ? void 0 : _a2.micropolisengine) == null ? void 0 : _b2.WORLD_W) ?? 0,
        worldHeight: ((_d2 = (_c2 = a(Ut)) == null ? void 0 : _c2.micropolisengine) == null ? void 0 : _d2.WORLD_H) ?? 0
      };
    }
  }, li = 1e-6;
  function ca(n, e, t) {
    return Math.max(e, Math.min(t, n));
  }
  class Cp {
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
      if (Math.abs(r) < li || Math.abs(this.tileWidth) < li || Math.abs(this.tileHeight) < li) return;
      const [i, o] = e, [c, u] = t, h = i - (c - this.screenWidth * this.screenAnchorX) / (r * this.tileWidth), f = o - (u - this.screenHeight * this.screenAnchorY) / (r * this.tileHeight);
      this.panTo(h, f);
    }
    zoomTo(e) {
      this.zoom = ca(e, this.zoomMin, this.zoomMax);
    }
    zoomBy(e) {
      this.zoomTo(this.zoom * e);
    }
    screenToWorldTile(e) {
      const [t, r] = e, i = t - this.screenWidth * this.screenAnchorX, o = r - this.screenHeight * this.screenAnchorY, c = i / this.effectiveZoom(), u = o / this.effectiveZoom(), h = c / this.tileWidth + this.panX, f = u / this.tileHeight + this.panY;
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
      const [t, r] = e, i = t - this.panX, o = r - this.panY, c = this.effectiveZoom(), u = i * c * this.tileWidth + this.screenWidth * this.screenAnchorX, h = o * c * this.tileHeight + this.screenHeight * this.screenAnchorY;
      return [
        u,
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
      if (Math.abs(r) < li || Math.abs(i) < li || Math.abs(o) < li) return t.fill(0), t[8] = 1, t;
      const c = 1 / (r * i), u = 1 / (r * o);
      return t[0] = c, t[1] = 0, t[2] = 0, t[3] = 0, t[4] = u, t[5] = 0, t[6] = this.panX - this.screenWidth * this.screenAnchorX * c, t[7] = this.panY - this.screenHeight * this.screenAnchorY * u, t[8] = 1, t;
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
      ]), [u, h] = this.worldTileToScreen([
        e + r,
        t + i
      ]), f = Math.min(o, u), w = Math.min(c, h);
      return {
        x: f,
        y: w,
        w: Math.abs(u - o),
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
        const [u, h] = this.screenToWorldTile(c);
        t = Math.min(t, u), r = Math.min(r, h), i = Math.max(i, u), o = Math.max(o, h);
      }
      return {
        minX: t,
        minY: r,
        maxX: i,
        maxY: o
      };
    }
  }
  const Ip = [
    "ok",
    "space",
    "bounds",
    "points",
    "_constraints",
    "_meta"
  ];
  function Rp(n) {
    return Ip.includes(n);
  }
  function Lp(n) {
    return n ? Object.keys(n).filter((e) => !Rp(e)) : [];
  }
  function Op(n) {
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
  function Fp(n, e) {
    return Op({
      ok: (n == null ? void 0 : n.ok) ?? true,
      space: (n == null ? void 0 : n.space) ?? "screen",
      bounds: n == null ? void 0 : n.bounds,
      points: n == null ? void 0 : n.points,
      _constraints: n == null ? void 0 : n._constraints,
      _meta: n == null ? void 0 : n._meta,
      ...Dp(n),
      ...e
    });
  }
  function Dp(n) {
    if (!n) return {};
    const e = {};
    for (const t of Lp(n)) e[t] = n[t];
    return e;
  }
  function Np(n, e) {
    let t = false;
    e.frame > n.frame && (n.frame = e.frame);
    for (const r of e.removed ?? []) r in n.values && (delete n.values[r], t = true);
    for (const [r, i] of Object.entries(e.updates ?? {})) {
      const o = n.values[r];
      (!o || JSON.stringify(o) !== JSON.stringify(i)) && (n.values[r] = i, t = true);
    }
    for (const [r, i] of Object.entries(e.propUpdates ?? {})) {
      const o = Fp(n.values[r], i), c = n.values[r];
      (!c || JSON.stringify(c) !== JSON.stringify(o)) && (n.values[r] = o, t = true);
    }
    for (const [r, i] of Object.entries(e.propRemoved ?? {})) {
      const o = n.values[r];
      if (!o) continue;
      let c = false;
      for (const u of i) u in o && (delete o[u], c = true);
      c && (t = true);
    }
    return t;
  }
  function Up(n) {
    return {
      frame: 0,
      values: {}
    };
  }
  function Bp(n, e, t) {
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
  class Sl {
    constructor() {
      __publicField(this, "canvas");
      __publicField(this, "context");
      __publicField(this, "mapData", new Uint16Array(1));
      __publicField(this, "mopData", new Uint16Array(1));
      __publicField(this, "mapWidth", 120);
      __publicField(this, "mapHeight", 100);
      __publicField(this, "viewport", new Cp());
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
    async initialize(e, t, r, i, o, c, u, h, f) {
      this.canvas = e, this.context = t, this.mapData = r, this.mopData = i, this.mapWidth = o, this.mapHeight = c, this.atlasTileWidth = u, this.atlasTileHeight = h, this.tileLayers = f.map((w) => Bp(w, u, h)), this.tileTextureURLs = this.tileLayers.map((w) => w.url), this.panXMax = this.mapWidth, this.panYMax = this.mapHeight, this.syncViewportMapSize();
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
  class $p extends Sl {
    constructor() {
      super(...arguments);
      __publicField(this, "atlases", []);
    }
    async initialize(e, t, r, i, o, c, u, h, f) {
      await super.initialize(e, t, r, i, o, c, u, h, f), this.context = t, this.zoom = 1, this.atlases = await Promise.all(this.tileLayers.map((w) => w.url ? Wp(w) : null));
    }
    render() {
      var _a2;
      if (!this.canvas || !this.context) throw new Error("CanvasTileRenderer requires an initialized canvas and 2D context.");
      const e = this.atlases[this.tileLayer] ?? this.atlases.find((o) => o !== null);
      if (!e) return;
      this.syncViewportScreenScale(false);
      const t = ap({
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
      const r = lp(t, this.mapData, e, this.mopData), i = new Uint8ClampedArray(r.data);
      this.context.putImageData(new ImageData(i, r.width, r.height), 0, 0);
    }
  }
  async function Wp(n) {
    const e = await zp(n.url), t = document.createElement("canvas");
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
  function zp(n) {
    return new Promise((e, t) => {
      const r = new Image();
      r.onload = () => e(r), r.onerror = () => t(new Error(`Failed to load tile atlas: ${n}`)), r.src = n;
    });
  }
  function Hp(n, e, t) {
    const r = (n == null ? void 0 : n.strideX) ?? (n == null ? void 0 : n.tileWidth) ?? 16, i = (n == null ? void 0 : n.strideY) ?? (n == null ? void 0 : n.tileHeight) ?? 16, o = (n == null ? void 0 : n.atlasWidth) ?? e - ((n == null ? void 0 : n.atlasX) ?? 0), c = (n == null ? void 0 : n.atlasHeight) ?? t - ((n == null ? void 0 : n.atlasY) ?? 0), u = Math.max(1, Math.floor(o / r)), h = Math.max(1, Math.floor(c / i)), f = u * h, w = (n == null ? void 0 : n.tileCount) ?? f, v = (n == null ? void 0 : n.tilesPerSet) ?? w, g = Math.max(1, Math.ceil(v / u)), S = Math.max(1, Math.floor(c / (g * i)));
    return {
      tilesPerRow: u,
      tilesPerSet: v,
      rowsPerSet: g,
      setsPerTexture: S,
      tileCount: w
    };
  }
  function Vp(n) {
    return n.sampling === "pixel" || n.sampling === "nearest" ? 0 : 1;
  }
  class Yp extends Sl {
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
    async initialize(e, t, r, i, o, c, u, h, f) {
      await super.initialize(e, t, r, i, o, c, u, h, f), this.context = t, this.zoom = 1, this.tileProgramInfo = this.createShaderProgram(), this.tileBufferInfo = this.createBuffers(), this.mapTexture = this.createMapTexture(r, o, c), this.mopTexture = this.createMapTexture(i, o, c), await this.loadTextures(f);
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
          const c = new Promise((u, h) => {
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
              this.tilesWidth = f.width, this.tilesHeight = f.height, this.tileSetInfos[r] = Hp(this.tileLayers[r], f.width, f.height), this.context.bindTexture(this.context.TEXTURE_2D, i), this.context.texImage2D(this.context.TEXTURE_2D, 0, this.context.RGBA, this.context.RGBA, this.context.UNSIGNED_BYTE, f), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_WRAP_S, this.context.CLAMP_TO_EDGE), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_WRAP_T, this.context.CLAMP_TO_EDGE), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_MIN_FILTER, this.textureMinFilter(this.tileLayers[r])), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_MAG_FILTER, this.textureMagFilter(this.tileLayers[r])), ((_a3 = this.tileLayers[r]) == null ? void 0 : _a3.mipmaps) === "gpu" && this.context.generateMipmap(this.context.TEXTURE_2D), u();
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
      for (const [c, u] of Object.entries(i)) if (u === -1) throw new Error(`Shader attribute location not found: ${c}`);
      for (const [c, u] of Object.entries(o)) {
        if (u === null) throw new Error(`Shader uniform location not found: ${c}`);
        if (c == "tiles") {
          if (u.length != this.tileLayerCount) throw new Error(`Shader uniform location not found: ${c}`);
          for (const [h, f] of Object.entries(u)) if (u === null) throw new Error(`Shader uniform location not found: ${c} ${h}`);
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
      var e = this.panX * this.tileWidth, t = this.panY * this.tileHeight, r = 4 * this.zoom, i = (e - this.screenWidth / r) / this.tileWidth, o = (e + this.screenWidth / r) / this.tileWidth, c = (t - this.screenHeight / r) / this.tileHeight, u = (t + this.screenHeight / r) / this.tileHeight;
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
      const e = this.tileLayers[this.tileLayer] ?? this.tileLayers.find((r) => r.url), t = this.tileSetInfos[this.tileLayer] ?? this.tileSetInfos.find(Boolean);
      if (!e || !t) throw new Error("The selected tile layer is not loaded.");
      this.context.uniform4f(this.tileProgramInfo.uniformLocations.tileSourceStride, e.tileWidth, e.tileHeight, e.strideX, e.strideY), this.context.uniform4f(this.tileProgramInfo.uniformLocations.tileSetInfo, t.tilesPerRow, t.tilesPerSet, t.rowsPerSet, t.setsPerTexture), this.context.uniform4f(this.tileProgramInfo.uniformLocations.tileAtlasRect, e.atlasX, e.atlasY, e.atlasWidth ?? this.tilesWidth - e.atlasX, e.atlasHeight ?? this.tilesHeight - e.atlasY), this.context.uniform4f(this.tileProgramInfo.uniformLocations.tilePolicy, t.tileCount, e.wrap === "repeat" ? 1 : 0, Vp(e), 0), this.context.uniform2f(this.tileProgramInfo.uniformLocations.tileRotateLayer, this.tileRotate, this.tileLayer), this.context.activeTexture(this.context.TEXTURE0), this.context.bindTexture(this.context.TEXTURE_2D, this.mapTexture), this.context.texSubImage2D(this.context.TEXTURE_2D, 0, 0, 0, this.mapHeight, this.mapWidth, this.context.RED_INTEGER, this.context.UNSIGNED_SHORT, this.mapData), this.context.uniform1i(this.tileProgramInfo.uniformLocations.map, 0), this.context.activeTexture(this.context.TEXTURE1), this.context.bindTexture(this.context.TEXTURE_2D, this.mopTexture), this.context.texSubImage2D(this.context.TEXTURE_2D, 0, 0, 0, this.mapHeight, this.mapWidth, this.context.RED_INTEGER, this.context.UNSIGNED_SHORT, this.mopData), this.context.uniform1i(this.tileProgramInfo.uniformLocations.mop, 1);
      for (let r = 0; r < this.tileLayerCount; r++) {
        const i = this.tilesTextures[r], o = this.tileProgramInfo.uniformLocations.tiles[r], c = this.context.TEXTURE2 + r;
        this.context.activeTexture(c), this.context.bindTexture(this.context.TEXTURE_2D, i), this.context.uniform1i(o, 2 + r);
      }
      this.context.uniform2f(this.tileProgramInfo.uniformLocations.mapSize, this.mapHeight, this.mapWidth), this.context.bindBuffer(this.context.ARRAY_BUFFER, this.tileBufferInfo.position), this.context.vertexAttribPointer(this.tileProgramInfo.attributeLocations.position, 3, this.context.FLOAT, false, 0, 0), this.context.enableVertexAttribArray(this.tileProgramInfo.attributeLocations.position), this.updateScreenTileArray(), this.context.bindBuffer(this.context.ARRAY_BUFFER, this.tileBufferInfo.screenTile), this.context.vertexAttribPointer(this.tileProgramInfo.attributeLocations.screenTile, 2, this.context.FLOAT, false, 0, 0), this.context.enableVertexAttribArray(this.tileProgramInfo.attributeLocations.screenTile), this.context.bindBuffer(this.context.ELEMENT_ARRAY_BUFFER, this.tileBufferInfo.indices), this.context.drawElements(this.context.TRIANGLES, 6, this.context.UNSIGNED_SHORT, 0);
    }
  }
  const Wi = 24, jp = [
    1,
    1,
    1,
    1
  ], ua = "", qp = `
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
  class Gp {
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
        code: qp
      });
      this.pipeline = e.createRenderPipeline({
        layout: "auto",
        vertex: {
          module: r,
          entryPoint: "vs",
          buffers: [
            {
              arrayStride: Wi * 4,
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
      const u = new Float32Array(c.length * Wi), h = [];
      let f = 0;
      for (const g of c) {
        const S = g.sheetUrl ?? ua, k = this.sheet(S);
        if (typeof k == "string") continue;
        const y = S !== ua;
        let T = y ? g.srcX ?? 0 : 0, L = y ? g.srcY ?? 0 : 0, A = y ? g.srcW ?? k.width : 1, $ = y ? g.srcH ?? k.height : 1;
        g.flipX && ([T, A] = [
          T + A,
          -A
        ]), g.flipY && ([L, $] = [
          L + $,
          -$
        ]);
        const x = g.color ?? jp, R = f * Wi;
        u.set([
          g.x,
          g.y,
          g.w,
          g.h,
          T,
          L,
          A,
          $
        ], R), u.set(x, R + 8), u.set(g.color2 ?? x, R + 12), u.set([
          g.dash ?? 0,
          g.axis === "y" ? 1 : 0,
          g.origin ?? 0,
          g.offset ?? 0
        ], R + 16), u.set([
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
      const w = f * Wi * 4;
      let v = this.buffers[o] ?? null;
      (!v || v.size < w) && (v == null ? void 0 : v.destroy(), v = this.buffers[o] = this.device.createBuffer({
        size: Math.max(1024, 2 ** Math.ceil(Math.log2(w))),
        usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
      })), this.device.queue.writeBuffer(v, 0, u, 0, f * Wi), e.setPipeline(this.pipeline), e.setVertexBuffer(0, v);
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
      return t || (this.sheets.set(e, "loading"), Xp(e).then(({ width: r, height: i, data: o }) => {
        var _a2;
        this.upload(e, r, i, o), (_a2 = this.onSheetLoaded) == null ? void 0 : _a2.call(this);
      }).catch(() => this.sheets.set(e, "failed")), "loading");
    }
  }
  async function Xp(n) {
    const e = await fetch(n);
    if (!e.ok) throw new Error(`sprite sheet ${n}: ${e.status}`);
    const t = await createImageBitmap(await e.blob(), {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none"
    }), i = new OffscreenCanvas(t.width, t.height).getContext("2d");
    i.drawImage(t, 0, 0);
    const o = i.getImageData(0, 0, t.width, t.height);
    return Kp(o.data), {
      width: o.width,
      height: o.height,
      data: o.data
    };
  }
  function Kp(n) {
    for (let i = 3; i < n.length; i += 4) if (n[i] < 255) return;
    const [e, t, r] = [
      n[0],
      n[1],
      n[2]
    ];
    for (let i = 0; i < n.length; i += 4) n[i] === e && n[i + 1] === t && n[i + 2] === r && (n[i + 3] = 0);
  }
  const Ou = 9, da = Ou * 4, Jp = `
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
  class Zp {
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
        code: Jp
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
                length: Ou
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
        const w = f * da;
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
      const u = c.byteLength;
      (!this.buffer || this.buffer.size < u) && ((_a2 = this.buffer) == null ? void 0 : _a2.destroy(), this.buffer = this.device.createBuffer({
        size: Math.max(1024, 2 ** Math.ceil(Math.log2(u))),
        usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
      })), this.device.queue.writeBuffer(this.buffer, 0, c), e.setPipeline(this.pipeline), e.setBindGroup(0, this.bindGroup), e.setVertexBuffer(0, this.buffer), e.draw(6, o.length);
    }
  }
  function Qp() {
    return {
      sprites: [],
      extra: [],
      tileCursors: [],
      pointers: [],
      cursorScale: "auto",
      cursorSteps: fp,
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
  function em(n, e, t) {
    const r = n.atlasWidth ?? e - n.atlasX, i = n.atlasHeight ?? t - n.atlasY, o = Math.max(1, Math.floor(r / n.strideX)), c = Math.max(1, Math.floor(i / n.strideY)), u = o * c, h = n.tileCount ?? u, f = n.tilesPerSet ?? h, w = Math.max(1, Math.ceil(f / o)), v = Math.max(1, Math.floor(i / (w * n.strideY)));
    return {
      tilesPerRow: o,
      tilesPerSet: f,
      rowsPerSet: w,
      setsPerTexture: v,
      tileCount: h
    };
  }
  class xr extends Sl {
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
      __publicField(this, "overlays", Qp());
      __publicField(this, "onNeedsRender", null);
      __publicField(this, "throbPeriod", 0.6);
    }
    async initialize(e, t, r, i, o, c, u, h, f) {
      await super.initialize(e, t, r, i, o, c, u, h, f), this.zoom = 1;
      const w = navigator.gpu;
      if (!w) throw new Error("WebGPU is not available in this browser.");
      const v = await w.requestAdapter();
      if (!v) throw new Error("WebGPU adapter unavailable.");
      this.device = await v.requestDevice(), this.presentationFormat = w.getPreferredCanvasFormat(), this.context = t, this.context.configure({
        device: this.device,
        format: this.presentationFormat,
        alphaMode: "opaque"
      }), this.uniformBuffer = this.device.createBuffer({
        size: 7 * 16,
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }), this.mapTexture = this.createUint16Texture(this.mapHeight, this.mapWidth), this.mopTexture = this.createUint16Texture(this.mapHeight, this.mapWidth), this.pipeline = this.createPipeline(), this.overlayGpu = new Gp(this.device, this.presentationFormat), this.frameGpu = new Zp(this.device, this.presentationFormat), this.overlayGpu.onSheetLoaded = () => {
        var _a2;
        return (_a2 = this.onNeedsRender) == null ? void 0 : _a2.call(this);
      }, this.tileLayersGpu = await Promise.all(this.tileLayers.map((g) => g.url ? this.loadTileLayer(g) : null));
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
      const c = this.overlays, u = this.canvas.width, h = this.canvas.height;
      (_a2 = this.overlayGpu) == null ? void 0 : _a2.encode(o, u, h, [
        {
          name: "sprites",
          quads: c.show.sprites ? c.sprites : []
        },
        ...c.extra
      ], 0);
      const f = performance.now() / 1e3;
      c.show.tileCursors && ((_b2 = this.frameGpu) == null ? void 0 : _b2.encode(o, u, h, f, this.tileCursorLayer(f))), (_c2 = this.overlayGpu) == null ? void 0 : _c2.encode(o, u, h, [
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
      return e.cursorScale !== "auto" ? Math.max(1, Math.round(e.cursorScale)) : cp(this.devicePixelsPerTile(), e.cursorSteps);
    }
    animating() {
      return this.overlays.show.tileCursors && this.overlays.tileCursors.some((e) => !!e.march || !!e.throb);
    }
    tileCursorLayer(e) {
      const t = this.overlays, r = gc[t.palette] ?? gc.x11, i = this.cursorUnit(), o = t.cursorStyle, c = 0.5 - 0.5 * Math.cos(2 * Math.PI * e / this.throbPeriod);
      return t.tileCursors.map((u) => {
        const [h, f] = this.worldTileToDevice(u.tileX, u.tileY), [w, v] = this.worldTileToDevice(u.tileX + u.tilesW, u.tileY + u.tilesH), g = i + Math.round((u.throb ?? 0) * i * c), S = up(u, r, o.look ?? "bevel");
        return {
          l: Rs(h),
          t: Rs(f),
          r: Rs(w),
          b: Rs(v),
          inner: (o.inner ?? 1) * g,
          code: (o.color ?? 1) * g,
          outer: (o.outer ?? 1) * g,
          dash: S.dashed ? (o.dash ?? 4) * i : 0,
          march: (u.march ?? 0) * i,
          ...S
        };
      });
    }
    pointerLayer() {
      const e = this.overlays, t = e.pointerScale === "auto" ? Math.max(1, Math.round(this.backingStoreScale())) : e.pointerScale;
      return e.pointers.flatMap((r) => dp(r, t));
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
      const o = tm(r * 2, 256), c = new Uint8Array(o * i), u = new Uint8Array(t.buffer, t.byteOffset, t.byteLength);
      for (let h = 0; h < i; h += 1) c.set(u.subarray(h * r * 2, (h + 1) * r * 2), h * o);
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
      const t = await nm(e.url), r = this.device.createTexture({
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
        info: em(e, t.width, t.height)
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
  function tm(n, e) {
    return Math.ceil(n / e) * e;
  }
  async function nm(n) {
    const e = await new Promise((t, r) => {
      const i = new Image();
      i.onload = () => t(i), i.onerror = () => r(new Error(`Failed to load tile texture: ${n}`)), i.src = n;
    });
    return createImageBitmap(e);
  }
  const rm = [
    "webgpu",
    "canvas"
  ];
  function Fu(n, e = {}) {
    const t = e.prefer ?? rm;
    for (const r of t) {
      if (r === "webgpu" && typeof navigator < "u" && navigator.gpu) {
        const i = n.getContext("webgpu");
        if (i) return {
          backend: "webgpu",
          renderer: new xr(),
          context: i,
          webglContext: null
        };
      }
      if (r === "webgl") {
        const i = n.getContext("webgl2");
        if (i) return {
          backend: "webgl",
          renderer: new Yp(),
          context: i,
          webglContext: i
        };
      }
      if (r === "canvas") {
        const i = n.getContext("2d");
        if (i) return {
          backend: "canvas",
          renderer: new $p(),
          context: i,
          webglContext: null
        };
      }
    }
    return null;
  }
  let Du = G(It([])), Nu = G(It([]));
  function im(n) {
    C(Nu, n, true);
  }
  function sm(n) {
    C(Du, n, true);
  }
  function os() {
    return [
      ...a(Nu),
      ...a(Du)
    ].sort((n, e) => (n.zIndex ?? 0) - (e.zIndex ?? 0));
  }
  const om = [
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
  function am(n, e) {
    let t = e.year - n.year;
    t < 0 && (t = 1), t > 9 && (t = 9);
    let r = e.month - n.month + 12 * t;
    r > 11 && (r = 11), (r === 1 || r < 0) && (r = 0);
    const i = [];
    for (let c = 0, u = n.month; c < r; c++, u = (u + 1) % 12) i.push(u);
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
  function lm(n, e) {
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
  function cm(n, e = Ao) {
    if (e.rampMs <= 0) return 1;
    const t = lm(n / e.rampMs, e.curve);
    return e.minFactor + (1 - e.minFactor) * t;
  }
  const um = {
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
  function dm(n, e, t, r = Ao) {
    const i = cm(e, r), o = r.fullSpeedScreenPxPerSec * i, [c, u] = um[n];
    return {
      screenDx: c * o * t,
      screenDy: u * o * t
    };
  }
  function fm(n, e, t = Ao) {
    let r = 0, i = 0;
    for (const o of Object.keys(n)) {
      const c = n[o];
      if (c == null) continue;
      const u = dm(o, c, e, t);
      r += u.screenDx, i += u.screenDy;
    }
    return {
      screenDx: r,
      screenDy: i
    };
  }
  function hm(n, e, t, r = 1, i = 1) {
    const o = n.worldTileToScreenRect(e, t, r, i);
    return {
      x: o.x,
      y: o.y,
      w: o.w,
      h: o.h
    };
  }
  const pm = {
    edgePx: 64,
    maxVelocityPxPerSec: 1200,
    ramp: (n) => n * n
  };
  function Os(n, e) {
    return n >= e.edgePx ? 0 : e.ramp(Math.min(1, Math.max(0, (e.edgePx - n) / e.edgePx)));
  }
  function mm(n, e, t, r, i = pm) {
    const o = (Os(t - n, i) - Os(n, i)) * i.maxVelocityPxPerSec, c = (Os(r - e, i) - Os(e, i)) * i.maxVelocityPxPerSec;
    return {
      vx: o,
      vy: c
    };
  }
  class Uu {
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
        const u = r.createGain();
        return u.gain.value = Math.max(0, Math.min(1, (t.volume ?? 1) * this.volume)), c.connect(u).connect(r.destination), c.start(), t.cut && (this.cutSource = c), true;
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
  const qa = "cabinet-voice", Sc = [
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
  ], _c = [
    ...Sc.map((n) => new RegExp(`^${n} \\((Premium|Enhanced)\\)`)),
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
    ...Sc.map((n) => new RegExp(`^${n}\\b`)),
    /^Microsoft (Zira|Hazel|Susan)\b/
  ], gm = /^(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Deranged|Good News|Hysterical|Jester|Junior|Organ|Pipe Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Ralph|Fred|Grandma|Grandpa|Eddy|Flo|Reed|Rocko|Sandy|Shelley)\b/, kc = (n) => {
    const e = _c.findIndex((r) => r.test(n.name)), t = e < 0 ? _c.length + (gm.test(n.name) ? 1 : 0) : e;
    return (n.localService === false ? 1e3 : 0) + t;
  }, xc = [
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
  ], Ga = "cabinet-voice-you", Jr = {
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
  }, Et = It({
    name: "",
    you: "",
    voices: [],
    volume: Jr.volume.normal,
    rate: Jr.rate.normal,
    pitch: Jr.pitch.normal
  });
  let Tc = false;
  function Ec() {
    var _a2;
    const n = ((_a2 = globalThis.speechSynthesis) == null ? void 0 : _a2.getVoices()) ?? [];
    Et.voices = n.filter((e) => /^en\b/i.test(e.lang)).sort((e, t) => kc(e) - kc(t) || e.name.localeCompare(t.name));
  }
  function Dr() {
    if (!(Tc || typeof window > "u" || !globalThis.speechSynthesis)) {
      Tc = true, Et.name = localStorage.getItem(qa) ?? "", Et.you = localStorage.getItem(Ga) ?? "";
      for (const [n, e] of Object.entries(Jr)) {
        const t = Number(localStorage.getItem(e.key) ?? NaN);
        Et[n] = Number.isFinite(t) ? Math.min(e.max, Math.max(e.min, t)) : e.normal;
      }
      Ec(), speechSynthesis.addEventListener("voiceschanged", Ec);
    }
  }
  function Ac(n, e) {
    const t = Jr[n];
    Et[n] = Math.min(t.max, Math.max(t.min, e)), Et[n] === t.normal ? localStorage.removeItem(t.key) : localStorage.setItem(t.key, String(Et[n]));
  }
  function vm() {
    return Dr(), {
      volume: Et.volume,
      rate: Et.rate,
      pitch: Et.pitch
    };
  }
  function ym(n) {
    Et.name = n, n ? localStorage.setItem(qa, n) : localStorage.removeItem(qa);
  }
  function Xa() {
    return Dr(), Et.voices.find((n) => n.name === Et.name) ?? Et.voices[0] ?? null;
  }
  function Pc() {
    return Dr(), Et.voices.find((n) => n.localService !== false) ?? null;
  }
  const bm = () => {
    var _a2;
    return ((_a2 = Et.voices[0]) == null ? void 0 : _a2.name) ?? "";
  }, wm = () => {
    var _a2;
    return ((_a2 = Bu()) == null ? void 0 : _a2.name) ?? "";
  };
  function Sm(n) {
    Et.you = n, n ? localStorage.setItem(Ga, n) : localStorage.removeItem(Ga);
  }
  function Bu() {
    var _a2;
    Dr();
    const n = (_a2 = Xa()) == null ? void 0 : _a2.name, e = Et.voices.filter((r) => r.name !== n), t = (r) => {
      const i = xc.findIndex((o) => o.test(r.name));
      return i < 0 ? xc.length : i;
    };
    return [
      ...e
    ].sort((r, i) => t(r) - t(i))[0] ?? Xa();
  }
  function _m() {
    return Dr(), Et.voices.find((n) => n.name === Et.you) ?? Bu();
  }
  function as(n, e = Xa()) {
    const t = new SpeechSynthesisUtterance(n);
    return e && (t.voice = e, t.lang = e.lang), Object.assign(t, vm()), t;
  }
  const km = (n) => as(n, _m()), _l = [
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
  ], kl = _l.flatMap((n) => n.tools), hs = Object.fromEntries(kl.map((n) => [
    n.id,
    n
  ])), xm = Object.fromEntries(kl.filter((n) => n.shortcut && !n.disabled).map((n) => [
    n.shortcut.toLowerCase(),
    n.id
  ]));
  function xl(n) {
    return "$" + n.cost.toLocaleString("en-US");
  }
  function $u(n) {
    return `${n.label} ${xl(n)}`;
  }
  function Tm(n, e) {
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
  const Wu = {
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
  }, Em = {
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
  function Am(n, e, t, r) {
    const i = Em[n];
    if (!i) return false;
    const o = uo(e, t, n);
    for (let c = o.y; c < o.y + o.h; c++) for (let u = o.x; u < o.x + o.w; u++) {
      const h = r(u, c);
      if (h !== null && h >= i[0] && h <= i[1]) return true;
    }
    return false;
  }
  const Pm = (n) => Wu[n] ?? 1;
  function uo(n, e, t) {
    const r = Wu[t];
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
  function Mm(n, e, t = false) {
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
  function Cm(n, e, t, r, i = false) {
    const o = typeof e == "number" ? e : e.value, c = n.ToolResult;
    if (i && o !== c.TOOLRESULT_NO_MONEY.value) return null;
    if (o === c.TOOLRESULT_NO_MONEY.value) return "Not enough money";
    if (o === c.TOOLRESULT_NEED_BULLDOZE.value) return "Bulldoze first";
    if (o !== c.TOOLRESULT_FAILED.value || t === "query") return null;
    if (t === "bulldoze") {
      const u = n.Tiles;
      return r === void 0 || r === u.DIRT.value ? null : r >= u.WATER_LOW.value && r <= u.WATER_HIGH.value ? "Can't bulldoze water" : null;
    }
    return "Can't build here";
  }
  const zu = "micropolis-sound";
  function Im() {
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
      const e = JSON.parse(((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(zu)) ?? "{}");
      return typeof e.speakPies == "boolean" && e.speech === void 0 && (e.speech = e.speakPies), delete e.speakPies, {
        ...n,
        ...e
      };
    } catch {
      return n;
    }
  }
  const Dt = It(Im()), Qn = new Uu((n) => `/sounds/${n}.mp3`), Ei = new Uu((n) => `/sounds/${n}.mp3`), Rm = {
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
  }, Lm = {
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
  function Om(n) {
    return Lm[n] ?? null;
  }
  const Tl = (n) => `tools.${n}.label`;
  function Fm(n) {
    return typeof n.action == "string" && n.action in hs ? Tl(n.action) : n.submenu && n.label ? `pies.${n.label.toLowerCase()}.label` : null;
  }
  const sr = It({
    last: ""
  });
  function Dm() {
    if (!Dt.speech) {
      sr.last = "Speech is off";
      return;
    }
    if (Dt.speechSource === "synth" && !globalThis.speechSynthesis) {
      sr.last = "This browser has no speech synthesizer";
      return;
    }
    sr.last = "Trying\u2026", yr = {
      token: "",
      at: 0,
      heard: false
    }, El(Tl("road"), "Road"), setTimeout(() => {
      sr.last === "Trying\u2026" && (sr.last = "Nothing started in two seconds: the synthesizer may be stuck. Reloading the page usually frees it.");
    }, 2e3);
  }
  let yr = {
    token: "",
    at: 0,
    heard: false
  };
  const Nm = 2e3;
  function El(n, e, t = 1) {
    if (!Dt.speech || !e) return;
    Ei.stopCut();
    const r = {
      token: n ?? e,
      at: performance.now(),
      heard: false
    };
    yr = r;
    const i = Dt.speechSource === "custom" && n ? Om(n) : null;
    if (!i) return Ka(e, t, r);
    Hu(), Ei.play(i, {
      cut: true,
      volume: Et.volume * t
    }).then((o) => {
      yr === r && (o ? (r.heard = true, sr.last = `Recording said "${e}"`) : Ka(e, t, r));
    });
  }
  function Hu() {
    const n = globalThis.speechSynthesis;
    return !n || !(n.speaking || n.pending) ? false : (n.cancel(), true);
  }
  function Ka(n, e, t) {
    const r = globalThis.speechSynthesis;
    if (!r) return;
    const i = (o = false) => {
      if (yr !== t) return;
      const c = o ? as(n, Pc() ?? void 0) : as(n);
      c.onend = () => {
      }, c.volume *= e, c.onstart = () => {
        t.heard = true, sr.last = `Synthesizer said "${n}"${c.voice ? ` (${c.voice.name})` : ""}`;
      }, c.onerror = (u) => {
        u.error !== "interrupted" && u.error !== "canceled" && (sr.last = `Synthesizer could not say "${n}": ${u.error}`);
      }, r.paused && r.resume(), r.speak(c), !o && c.voice && c.voice.localService === false && Pc() && setTimeout(() => {
        yr !== t || t.heard || (r.cancel(), setTimeout(() => i(true), 30));
      }, 1e3);
    };
    Hu() ? setTimeout(() => i(), 30) : i();
  }
  function Vu() {
    var _a2;
    Qn.enabled = Dt.effects, Qn.volume = Dt.volume, Ei.enabled = Dt.speech;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem(zu, JSON.stringify(Dt));
    } catch {
    }
  }
  function Wr(n) {
    var _a2;
    Object.assign(Dt, n), Vu(), (n.speech === false || n.speechSource) && ((_a2 = globalThis.speechSynthesis) == null ? void 0 : _a2.cancel(), Ei.stopCut());
  }
  function Um() {
    Vu(), Dr();
    const n = () => {
      Qn.unlock(), Ei.unlock();
    };
    return addEventListener("pointerdown", n, {
      capture: true
    }), addEventListener("keydown", n, {
      capture: true
    }), X.registerSound((e, t) => {
      Qn.play(t.replace("-", ""));
    }), () => {
      removeEventListener("pointerdown", n, {
        capture: true
      }), removeEventListener("keydown", n, {
        capture: true
      }), X.registerSound(null);
    };
  }
  function Bm(n) {
    const e = Rm[n];
    e && Qn.play(e[0], {
      speed: e[1] / 100
    });
  }
  function $m(n) {
    var _a2;
    const e = Tl(n);
    yr.token === e && yr.heard && performance.now() - yr.at < Nm || El(e, ((_a2 = hs[n]) == null ? void 0 : _a2.label) ?? n);
  }
  const Mc = 0.6, Wm = 1.8;
  function Yu() {
    if (!Dt.sorry) {
      Qn.play("bop", {
        volume: 0.5,
        speed: 0.6
      });
      return;
    }
    const n = Mc * (Wm / Mc) ** Math.random();
    Qn.play("Sorry", {
      speed: n
    });
  }
  function fo(n) {
    if (!n) return;
    if (!Dt.speech) {
      Qn.play("woosh", {
        volume: 0.4
      });
      return;
    }
    const e = n.label ?? "";
    El(Fm(n), n.submenu && e ? `${e}?` : e, n.disabled ? Dt.disabledVolume : 1);
  }
  function zm() {
    const n = {
      token: "thanks",
      at: performance.now(),
      heard: false
    };
    yr = n, Ei.stopCut(), Ka("Thank you!", 1, n);
  }
  function Hm() {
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
  function Vm(n, e, t = 1) {
    const [r, i] = n, [o, c] = e, u = o - r, h = c - i;
    if (u === 0 && h === 0) return [];
    const f = [];
    if (t <= 1) {
      let v = r, g = i;
      const S = Math.sign(u), k = Math.sign(h), y = Math.abs(u), T = Math.abs(h);
      let L = 0, A = 0;
      for (; L < y || A < T; ) A >= T || L < y && (L + 0.5) / y < (A + 0.5) / T ? (v += S, L++) : (g += k, A++), f.push([
        v,
        g
      ]);
      return f;
    }
    const w = Math.ceil(Math.max(Math.abs(u), Math.abs(h)) / t);
    for (let v = 1; v <= w; v++) {
      const g = v / w, S = [
        Math.round(r + u * g),
        Math.round(i + h * g)
      ], k = f[f.length - 1];
      (!k || k[0] !== S[0] || k[1] !== S[1]) && f.push(S);
    }
    return f;
  }
  const Al = "smoke-puff", Ym = 1, jm = "airplane", qm = 3, Gm = "x11-sprite-plane.png", Xm = 48, Km = 48, Jm = {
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
  ], Qm = {
    schema_version: Ym,
    id: jm,
    engineType: qm,
    sheet: Gm,
    frameWidth: Xm,
    frameHeight: Km,
    defaultMeasurements: Jm,
    frames: Zm
  }, eg = 1, tg = "helicopter", ng = 2, rg = "x11-sprite-chopper.png", ig = 32, sg = 32, og = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: -8
    }
  }, ag = [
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
  ], lg = {
    schema_version: eg,
    id: tg,
    engineType: ng,
    sheet: rg,
    frameWidth: ig,
    frameHeight: sg,
    defaultMeasurements: og,
    frames: ag
  }, cg = 1, ug = "train", dg = 1, fg = "x11-sprite-train.png", hg = 32, pg = 32, mg = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: -8
    }
  }, gg = [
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
  ], vg = {
    schema_version: cg,
    id: ug,
    engineType: dg,
    sheet: fg,
    frameWidth: hg,
    frameHeight: pg,
    defaultMeasurements: mg,
    frames: gg
  }, yg = 1, bg = "ship", wg = 4, Sg = "x11-sprite-ship.png", _g = 48, kg = 48, xg = {
    hotspot: {
      kind: "attachment",
      x: 48,
      y: 0
    }
  }, Tg = [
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
  ], Eg = {
    schema_version: yg,
    id: bg,
    engineType: wg,
    sheet: Sg,
    frameWidth: _g,
    frameHeight: kg,
    defaultMeasurements: xg,
    frames: Tg
  }, Ag = 1, Pg = "monster", Mg = 5, Cg = "x11-sprite-monster.png", Ig = 48, Rg = 48, Lg = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 16
    }
  }, Og = [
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
  ], Fg = {
    schema_version: Ag,
    id: Pg,
    engineType: Mg,
    sheet: Cg,
    frameWidth: Ig,
    frameHeight: Rg,
    defaultMeasurements: Lg,
    frames: Og
  }, Dg = 1, Ng = "tornado", Ug = 6, Bg = "x11-sprite-tornado.png", $g = 48, Wg = 48, zg = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 36
    }
  }, Hg = [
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
  ], Vg = {
    schema_version: Dg,
    id: Ng,
    engineType: Ug,
    sheet: Bg,
    frameWidth: $g,
    frameHeight: Wg,
    defaultMeasurements: zg,
    frames: Hg
  }, Yg = 1, jg = "explosion", qg = 7, Gg = "x11-sprite-explode.png", Xg = 48, Kg = 48, Jg = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 16
    }
  }, Zg = [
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
  ], Qg = {
    schema_version: Yg,
    id: jg,
    engineType: qg,
    sheet: Gg,
    frameWidth: Xg,
    frameHeight: Kg,
    defaultMeasurements: Jg,
    frames: Zg
  }, ev = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAhAAAAAwCAYAAABAM0OWAAAOXElEQVR42u1d7XXjKhAd3tkmsg2kDEtlpAGnDKQynAZchlAZbiApg/cjHi3GfAgJoUGee05Odp3EBsTM3LnAAMBgMBgMBoORCMFDwGDkwzAMuus6aJpmek0pBUqN0DSnp9e7roO2bdkOGQwGw8TpdNI8CoxXgvZASqmHYXh6fRgGthEGg1El/tuaPDCJYLwSlFLO103lgXH8xAm/eDQYjBWZGGdY7FBiONoccSkNtgIxDEPVtsF2Hbd3rbU+nU5aSsljxWCkOtBXD5xSygdHwgTCP1eOGJBchKF24nD0Z5aLQGittZFHMYlgMFIczD1Y6mEYXtJ4pJST80BHwgTC7WiPHIyQMKACcTRixHM6njwwiWAwFmYor0ggTPKAZIqdh588HJlAYD+P1D97iYZJhNsHoO0ziWAwEh3M+fz9kgTCRR5eVYV5dfIAAHA+fx+yj0wi5pMIe6yO6gseOgmgD9OfA/RlK2x2CuPr6+9LOoyu6wDg3278rutAKQV93/NZfwDQGrTvpMKRHKmLNB5pGcOGUgq0pulo9VNsK4O+74VSCq7X94fTOV3XQS4SQSnAoe9DQ68dU38084fiBOJ8/qbv6Cf724Y8oOMoSR4oZwG/Wap+cDRKqUMXUjoqkW7bVthBEUDTPLZtmPhDkCtEIt7eLtC2bTYSYSoaEyvX+0c5+6gyhTbl7A+rJqxAPE7uyf7WSeku8tC2Lby9XYorD1SzgNPppE1VprQj3ws1EOkcc86c/5RIhB3E9ggKfd8LKeUqJQL3UQ3DoH19qD1gk48XrJqUAfU9EDoAbO9cJ2jvecC+79VnVw0CCuTBN9ZHlPT1r/lqKaU290BIKQ+1nupa36e2J4JS5c+7T5i9JwKPfvuqmFLbV+Fr41Hmdy1trn3cscgM6U2UZuCPEQmfM3SRB7gHDkpGTM2p2DURco4XBcOx9kA8zKc9A1jOsTE3CPqIxN7kkGKbkFT6SEQKaaC2Cdk8fXcEAmHHiBo2Ch9i7Gs5hZFioDaZoKY8UMwC7LaYioNZrU9Kqa26GasNnooDshWIvTPxNW0w3wPH2rQJF5HYmzCZ7aASbENKRCyxoXyXiq/ttZ7QoajyzCX2VY99DQpEKonwGTkV5YFqFhCqvmiSCBzbpe19eo4ElgpcCsQujtDyhUuCjusZ+dQ5ChU3fctmVHxRSIlI8UUl7HQtgdhzOXdNn+z+GAUSmfSwAhGf+D5joKg81JoFuArtpBIAqmuvVBSItZkrEpCaJN2QTVNqo0+JmIOt7HBpwA0lY3vM/bVF3Hx32uzRj7lEqMZll+oJhM/JziEPVJSHWD9qUoFSlAifs6UUICgtYaTOCV9Qo7z5FR3uVnaQU2FZokRsMY9s37bGjqnsPcE+remPa0mudFBO6Yfd5hpUkyfjNe/BSD3VQDVr2VJ5yO2QfBknxWdgr1GnOMlQxkNlPlHbA7FkrFzkgfImrZAdr7WxnOvLVpXaWSRiq0CcgyBSOykSIEX/Nv7e/50yj0rHs1QCUXLc/+QkDk3TAH59fv4AwG36+b0io1ZKwTiOJAsH9X0vmqZ5Omdtn3MH+K3zIKWEpmlAKaXX9AmrVeIEWFNYyXdGHJ/LOI6kxhzH9j6OU/vv4619dTSklN7z8JQqXX59/YXLZf84a46tayxD42wX/rKeEbkExtXPUP/X2NpaezLbdL2+A8Dj+Nq+Z4eia3oYhn/tbVtQw+BsR2yMS9ul+XlN0zh9q7r3zRecXW1GXwozl1m7rlsV88w23PsA5jOZ016llPbZ65r2/cllsMagTo7z42NwDjxlItG2rTCLtbjIw/X6PpGHXI6oRMDIQXa2IG0AoLu+h0brWSQiVExnKyertdZIdOzPM0mQ/frPz2eQ+Pj+3vyZEELknte2A2ma5sm5esmDENBJSbI8u+2HctpYaN6tsXv8rtQF2raHYRjA5X+2HG878BgBF9YGXHOeQcLepvWBd5zGDhOU3M8wJU4u7Qu2Hcc2JPwtTaqGYdBLxvvPmgFxEQfEbwW+W9DIqRKJtm0Fyj4h5WGLzN7HlHOQEqoqRN/3AqTUnScLM0lEzAFsmeW4GLwvG8fXbQXCtpdQNp/b0YUyRHveucjD9foOTQNkyYNPfZg7P4Zh0Jhhm76gRFvnKBHbZuvjkxL4e7/JvurZ0sD2O6Yn6LrnMS6phLRtC6fTaRWJwOfRNM2kVqMKYRI8+/+u111/syYeJBOIueuePgXC838NAFkyrS0Chk95ML9vmdmbbD8kIc6RESmqEEgi+r4HKaW+Xj+dJCIWVE2WvjV842y/7itl7fr7LWR21/iESIRNnE3y8PZ2ASHKEIfT6aSXBs3QHLg7Yq8PUx5p2EVc1841nz/0KREQWNJbn7j8C7aWX9sriZsC79Lga5J1s4z++/sVvr7+TraJ1y6cz9/T6ymv+X7ncnmD0+k0EcA1CgQ+i3EcRdM0WkoJSimQUj7MR58yju1A0uAgGNsuYaRumAopELHP2JtI+O62cJGHHJliQD4UPgcX2lATM/pUKTGHnJhCJKQEJ4mIBZRN1SwhHurLh4KwTaRdeyBmy+wZTWEcR6GUimbpPvJQQnVA4uBa0tkDWmttElMzO1dqXPx45syfmBqXl0A0ziW49/frNI/NgLsmsPrew/xuBjycuxlIifjt60X/Bt4L+vv7b1wAX//n62/3RPhmJMQ3uN1O8PFh/+zxd5S6TX3ItQfiHh8fSIAZJ1wbJo0Yln3eRN9QA+glF3OYnTQlmBSHLWa0rwR5QAfqIg+m011q2FqD7jr5JB8mj9mGQPmsFJG4b+x7yMJiROK+PLNp21KJ9OfnD1wubw/Z/9xnugWRNi81c81hx02pIAstWeDOdhyncRyBwkGP0HgtmW9IkkLzwNj34LSBvu+F1lrnmiOuJau2bQXu/VlDiubYbizor+mTY1/UtDE0pOiGNmqX8oNmsjhnLPB3TeVly7bGFQjLgNOk21v097zvqXXW7CsWFIQQIqQ8zMkcli4N+OTDHDIpFTlxmRIhdWxn+lzVJZ8Q8TspU5byUk9hbK3AuezNRR5wya7UfodxHIVNIpCExTLWOVnt3O92xn27dQ+b8SzCujrbdz0fHHOfDaCCqAF07kTLDLh2thtZQo2qWyVPkYSWNM12+trkShi3Dsg5xsxu767L1XohwKoDkVoyutQZc1eVPV+dh63OObvOYGPdhvP5W5/P3xoAnv699vuc38Hz7mabSqpBc8/I71VjIXbxkV0HwlWYZq9z5ZEiUdoY/+KwL+qa82XO09AX9mvOl92mHHMu5EdcS5Nzik3lmMe+mglzS8TXcGPo2udUW1Xlrf1KfAlj4fG1z88f+Pi4PWSHexxfmyNH+45qutZ9tzhC6JMPzZ8vYZ85pcTS2QOOM2YRPz+f8PFx8y5nlFi+iDlg16kkIQTo+/FUcwkD/79HhmAuY/iUB3PJrvSzX9OvOftkfIrKnFMYZrBesmwZ8h+h95NS6pgNrPGXJmlY+qxNm3X59BrmUMwvl1Yf1rZ5b7+4uBNA/DKtNRUmc1e6i5WRfbgyOVA5Dd9rTqZWE/OPVeujVOnUViRcCsTe7cU2hpQH+5puyqWr59pmrB+YYYdU0LWVKNcorqGqrRSqglK7CyNXjKipD3Ypa6gRpuRGmUC4yEOqMedYeoldZGNLiKHPqF1GDJXiDkm5FLNhLOm+11JFyjibxNkmDzU5UN89GDmJ0Jr3WmOTUsrJ/lOeTanbUUO2W2scq+1iqurJAwUFYo7BeMlDwuVYuS5yymngsQttKBtBjPzElAiK/aFyF0aMPPiUB8q3WZZSCLfKaJe0x/ZbthIXyka37n9tNwGn+qPa2lw1gdhLgXAZjG00pnxrG1lqW6ldJV2rjJh6pXoNSgRFArFEeahNxdr6Ns7FBMLiEEuDublkYauXoWe4NXmi5gtzJaI19WOy78Q6P6xARCayy7gMmRmy7qre8eHVdhvnHOWhViUCM3sqBGKt8lCTLB0ipHu2a4t5in4s9PxK2L5P/ayZQFSfzbMCsdyofI4Pg2lOo8p5pCqHg6ola0wJWLiHAJ8bdSWCkgIRUh7MIJRy5JoyifDZP4W5sYWPMFWXvdbuXfOm9jjGBKKwYdjZobn7fG8nYi5bbGFUFCZaTeuQc3bM26QhpHZRCxRUFIiQ8hDKaOeQCcrLGUfa0JcawPGZl7T7oxEICoryaxGI3/qR2qVA7PUQkETEjkoe0YlQNuS5xCFV8aIU3CgoEDHlYY79zCES1G2htuOoeey+rM+15xpHRMZiBcImEPvufoaXyURqWofMmSFSVCL2ViBSlYejkNPQHHsVArGH4khlHxijHP7b6o3x9jUKEAIElUupSsGqhkiyEpkQQuB9J+KOpdXq7ndnwPX6/lD/vus62JNE+K7zLkEect9t0bYtPiYxGRbRufVKsKtb7lV9UJjY4SJExoEIxF6O04f7PeoPRnbkpYxaIO5+J8d79X0v3t4u0LYtGRKxB5H2lEbPeiV3LUHCnlsULqfbOnGornQxg+EgEEWqn6UiVvWxdvA6JJ09EXvsgVi75+GIiJWnPoICcfS9XYwXUyButw+SHR7HURw5C3m4TOhF1WVUIjAj2zP7vFzein6e2Ufse07loUaIJ3X9WGjbVtR4WRWDEWTFFDZQhtrHT+n4SoRxZLd4MS37s7dWAVBdA4CpsNArKw8MBmNzcr6N48Tsx876mCUzSpMIzMZRnSm1Rox2YKogW342kiO8dhgAXlp5YDAYlakOrkIz9nlszv4ZpYHFkUofbyu532avPjIYDEZ28uC6rOoVijkxGBzUGQzG0ZFtE6WvzsLRj00xGCHgkgUfrWMwGEfDn1xvhOuu9q53pUZoGvX0+sNpAQbjBUgEg8FgMBgMBoPBYLw0/gcTjWyen08+0AAAAABJRU5ErkJggg==", tv = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAAgCAYAAAD9qabkAAAHjklEQVR42u1d7XXzKgwWPVkiXcb2GO8C6RiYMZIF7hg4y6Rj6P5IlCgEgzBg0zack1O3tUGgr0cSJgoWNARA398VgIJ3+7MNEVCptwz8TuYCIH1y7nm339u01m++/7C2kyq/xLvze6TP5BqlNxJ5t7/ojCU6WH2wms/+dSSC2D7t1lrUWiP9/Ak0/wYUnqsfvH2U8Pwha1RSCYke+oTGpc8aRoAveinjoxSonwSpjTFqHHWzhqo1/ubIfkznUmT/I0f5tdYYE9JSSrjUGNUyAlwQ+KK7DMgRFmOMatmrDsOg+r5vHqVM0/SSn4it6xr8bVb2JQ/drCoCAEo81dahRGkkssYz5LlC6zvnndb0UETnWsYqZb4UnlCoElvPNfnbrOzHHrgtIHZddzcCt+viE9lacbcyZK7QcuWSKvlahiAXYtfM/fA8hdTzt5LzWkP2P1LgBi0iwb7z+T8AuIiEYQkcKV1JyA0H1sqJ8DWcpgmstff6ujQPwuPBmt4JAbAfhqqJ19zcT9/3MAyD0loH9ym0lPNaS/Z3KZ1M0/T0e9f9g/P5HLxnDe8zDIO60vNAIefzWdUQwlKMCPU1DINyDam1FvthgJxYsAT9XIioP86DuXu2in+n23peNykZ1QJ/c5tPzl0eVIEdWmvsug6pWWuRx1hd12EsXi0Jf2gsRHwKR2IhyRIksnVshwBorUVE3AyixuLsliA1yaakjxb4K33elXOeg1uS29ilEnazOAgAMI4jPIcEZ9X3/SqJIK01TtMEpBBXJHIBgM9VEUho0Ql6lkIfFuA+Z6WUcukwxkRDgqXeKfbcOI5gjCk2pvQZ37x5qJrrkamKMNdia14X9TzknfQhJAeitYghAPK45HXJ60usUCkE4NKBiDQ+AlyKIgDJve5YsYRoSt/uPXfPdmuHwwUlxqgmApIgk9Jr7s73cLjck30+emLJw9I8roV8Hgjgcvf+HIVn66BE8a67vp5DAFqQ2gbApcE1RAwaifpGhPviudcSmrkBcg1SbJ/EUnhK684NgWT9ayjj4XC508GNUc64KeEfd0Bzyh/qMybvvo/r9EobgdhzZASIlq7rxHro9p0cAnRdhwT9XbgLlUtOBG84DRye8U0pPjjqhUUKFADd+4BPoccPhwsej/sXCOxAwyR4npqMpbnS9TRNMI4jGmNUqfEkUHS/PwLAdfzjsYfTqX6CjMsBrUPpDUm3MfjvXjkjRfv+/oLT6VPFkBIleXP576OF66FUDlQK46lDsrBECP0MDZrK+ND97vjuwhhjVCgrOte3r4TZDwNM1opoJiMwjiMMw+DGaC/xYmxN5v5/OFxwvz8+Md+97vs+GJ9K+CHdDcqV0M1NpPYZ+z/FuqG5f319e5XR17fvb8/Kf+WhtfaJv6FGcsf75rmEmFLGSvHXqgaizyDExnD7/kixPNSpj8kPz2mqvolHMNOdNDdGWutFJRHezzAMivrg1y00Em4f4+majGDNxKcPZpJg1niPwVqLxhjFDY7PEMQ8ce1GoYh77dK7pNF+hpAB5HoSaztotM3BxeNx7xX8aZrgfD5HYU/IutLizSk7/Z088NzzD/rmvX8u/OXQv+97cEMiX6WgJPwPJcFC/8sJA0j4aa25R3ZDgZwwiCHZOw9preeaD3UgwIsjkhjG2BoRfUoppbVGmj/Rd70+ini6W8qkr69vOB6vg35/f8Ejjl4GJXNiIanySwQsxQNzhrqwlMeMJVGRE2ah61GoHNd1XVUDTeVg3/g1y8G+3A7RQGOXyIHQOs+FemR8JEYWEZDelBxHAwAa6XrpCUpcDqZpQu4QaE2kebDF2UiqBNTIhPqedSsPa5TAErKyIg+YQoe0IsNLQVCoFJoyNmWiqcX4sbQk5yuB8bZkXKk81OJx7rNuKdTdpBfrc5cDRUpkkaXjIyLy+PxmB5PgXg0kwiApOl4JS20ECnkAbvmvFn/9zVDrt08AuIAxn0+b0ZZ4/piM8+Sdj8fSZFupEDiEBE6nT0VVGNKXe9Iwh55QTX4OAZR+k8ln0WpY1NpzSe1T+GYmOHsgggigBPqYq7/TnoS6COAxv5Sk45K9AFvLTJbc3pBAEVrm3vbiSln6jTDajJM7iZ98nkDq24MEx3N3QkpCAM/r4Cg9w2Dp2L75SRxDzphbO4xc2ecbx3Id6Yui13oNlASIE7z1QQ1bGJKtvFPoHuLHc0x+eTIAISFbUxlLzXlLfpWQfb5dmCP3jyXE8PeuJ2tB8m56quenOjYvvUiPYXKPcypF1xbnCdQ6VzFn3Ne8xid03T8AAHjN06SP3+Kc18h5SWhLORSUaEG8liN5xSY7N8XheS3P71qrLZBIDWv8m9AHzz2UgOIteOSWjgRLkXtJ2FZMX30QvVTMz8cIGYAt2xbHk2+RB5EagVrnQm6V+/mNx88XPbPR9dS1lLRF5d8SifwV9NGSR27hWPDSektt8VZgvqOpZmtpD34oPltzLOmRW3RfLn2t7AeJzbnkUWRb8bd2o6Pms7/D8f09cG2jj1Zq27W/k+H9fZR5bfdegp/dWkQftTzxb/TIDcjP8oTC+6ug3+jjraA/u/0P+rggDXgUNLkAAAAASUVORK5CYII=", nv = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKAAAAAgCAYAAACVf3P1AAACr0lEQVR42u1bUXKEIAxNOnsv4GTRkwEnoz8bG6nbKqgLbN5Mp2tbnUieL3nBAigUCoVCoXgDsOZk732Sx8451CVV3ALvfUopJQBIAJCMMctnXR3FLeRjAubIlVGheIVH6YkhBCajKOgIkNJwD1v+s5ZbDY7XOVfdYjWdFP4yxgyrgHmb0fr9ycok4255jb9q1G+apqHbDGstWGvBGLNSeWsttEZCjhfwt+gRUbMkfNReYGQSokhm4tbi+Z1J2EI5Xsgn4usFX0q+PxP7S/UlWlDCFfk2ckNEY5oQeaNbybnSBJTiiFqFEMBaC0QE1loIIWze6zuVsHfyVZsQY8yVJmRzxFODow25MSZ57xMRLfeaN/rvMiav4uBYiWj5PGwJvqoMczKXJxgrxUWcfyQhMUacpglYZVgBt1TnznL8n/JJFY8x4rAEvJp88zyf01g/z1+52YMkZPJxCX5XT/gX+TgmbhlaJ1+zCggAP+Q7ETHG0vOaUMKRlK8bF4yIi/LwXK7kGCvLeIwRpRG5Wwn3Kh/H2oufaHYO6L0H5xwQ0SrhkmBHjrmfrHHs8zwjAKTcFV/tjvcqn4ixG2DpguSLnZeA0oXna18x2jmrNBFRyokuS/RZa7FH+eTveiNfcQmW5DhbAZ1zKBPGSZbJ/i+2rb8/sy+a5xll8l/2hPXbdpvbayMoX7UC3DAHbB5754RQ9kLA5hy0tzlfty64B+xxx1vlc0/Z5W1Aub49u917XDDix5JQki/GCIhY7bx5Fppfq6c53yUElE/188XHZ9H4zBehpRKGEFYvMcQYiwbg+TrLfd1RyFftglfkg9XuxUf+c5J0x7Vkyftoec2RDEcxAXlBeMditXX2oQRkY5KrY80IRhJwRKeLNU/7qxEFKBR3uWAln0KhUCgUCoVCoTiCb0mdhBMUJkvTAAAAAElFTkSuQmCC", rv = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAYAAAAAwCAYAAAAYeq1+AAANKElEQVR42u1d25Xbug6FvPKbAq4bSAPzL00Bp4BpYBpIAbIKSAPTQAo4Bcj6nwbSgG8BKQDnw6YMQSBFUnx5TKzlNY7lyHxsABsgSAFUqVKlSpUqVapUqVKlSpUqVapUqVKlyrPKBesY1PGrsl/w9qpSpRo+q++UYjyrEa9jsdP4f/bv+Nm/P6sTcOh3CMNRpUqVSn7t5BC7823bzv+g759h4tu2xc/+HT77d7ADwbHZNvq671T29Tjt3duXlGNRCcdO8kv1v7ixjOYA8NbZX90P+Hn+A+r9E0QBs+G/9TeA8imj/+jKuKf91PGlGIe9vzG3F9evvU48Jgng/fb5rUfFqdTuMH0xO4J84/Ut1o0pavYbwtJBc2xUtEP7+vP8Z2ffufKZlPGC5UcHodqXop+7fwOV4nN5GT6QqcgXm6NHjVKldlPy5d8vZQsUHm4YuJlKft90uhwlAlDsX0r5fI000ColMzN+Fe1Qx0c/i9eWZ00NlRe9mPC/TwdqOibNfErX/PSLZT/mz+TUcHpdjuIAGmIAqfEjjBgfGzCLCULK8iTGP01T4hC9dEMRMgceq6/+qZBmI/K114EQ6ZhUqY+SMedq0MONs6T7FBdLJ6BLc16ipYyCOwBkwKadfexU0BoU4zjiOI5Gzx+e/dsY/EdIBYVaD4jVV7/7YlByk2oeTamPkG3N5SS22ha3XSZb8Ld7g3EcYRxHtMd4ONJ3yGsIHiWkVe28t7fvewQAOJ/P8Ld703p5xQAwGcBTsOPgSskXSquUrY+W81UKMdnSiTjtQhYFcAL8t3uD8/kMyo4om+I3P359+FaQEShEAUxs6PqXGv+u625/3+D7+ffif70MHzQtkIHN6RaXUi0yWf3OIoX28/wHpmlClk3xvXdWkYjBLAQbgcYxuj62bYvTNK0WtvWL2jnmRxqrFBHjWm46j8oW0HFTxl/ZDwCA0+kEAIDDMDR2RI/rsu69sY3hU0DNPUWi/d7r62tTrhLr26WM/+l0UhNGnEA3OwFq/DGpAyjVUIrtQKlKhhrPK05y9tFNqSj+27adMaLXgbLxDnddRgBYkRxGdjLotI7UlIF7igeAa85fMv4rfqB1AsGdVNiJ8FOA4tkcMiew+kLXdaAU5GXN7gqNdNwZQ0BjYzT+VEFSKUNohVfVPgobbkpejk70fY8SydE7gSom+6GIMWX+1E6ez2e+eNw46pb1d6JFAH3fwzAM0LatpwKkZj7awZtL+qZpAuwBmuHuBNTkqcnkq/5u7D+X0mf53dW+CV1oXAZW/BifhP9hGAokBjIGaF56ywmkdQCp05n+7UQ4ioOiw4ayMcrmhMGKPE6HsBMigpzmt1bvpf+bTuxyg2wiFv3jxp9GB1fjf/Fsj9OYbC3KbVyX1griCx9Tg/EHfdsfqzae6QXmNk4G/CNc89ELZqrmhq9vvDitaYRo83JdLqw++Nk8nU43AA0KGYRpmiScL/Qj3J4R2b41YSbkfnMTAxqGYWEg07I673THPJDKM9N+hWH+Vh4bpRBShYsKKOq9GvOt6xkjssVO2Q3jb8mG8q8FbOFfYHclslfkY071lkcCzPg7pLX2zZdUNUPxQvVStd90ves6eH19tbCRLu2+f5djg2OEpn6ordlvq/XtDRABaBdLxYnhXi4dk3OvBOj7fj7Mbsv4r5k/7Dy/536WDD1UjufNFWCmaZrfn7tp5Zh012lEdlvoQ0hYlvkyfMC/8L9FOZwuWthmQzFTAW740eHfnrXljWyo8Ue25KWMP2f+6GwrnEjY/GrbFtWiNM0mKAfL8W57XZErqmtt2xId8Nmpu8i3GyOBrutmjDfDfdz7vrcoEfXLLEStAtKlT1SnZMYZisWFYxfUM9szf5/fX7N+aaFUhd+qDRTYCjy0rVvXKbMDWFd63EozY2AGKU54OwAATjBwJpSZNZtzzxL+KU7CMrtoOrKKeqlDo07ab7HSLQqR1ol4O6iD5VhX65Gm6yb8E0fXhBhn20hAs0YQFC/fchjaK6iGyCzOK9RECigODBr+UuavwLVk/j798KvI6fteHE8a3pqu6xbplfH/1f0AuJ9rhKFSF7R4XAGet0kxIWU0EQBOfY/5KmiOzvNLjSTrT+YFf3nRlxIG7nyFCpXVXO6Fheuhijy6om3mxl+6Hl+W43yLBGYnoNrIsa8pHsCQDjdJCoiyO8aAEoW89safpnwocLquE5m/bPyTtNeYcuAMf+u6TiRFtH++gVl4SEzTVWqc27adjSb2iwF2WNROLybDwhl12nTo5qLp3EYaKVoYf4ecuF4HTYcquo61+nzrehqnq8c+tTM0HaRLXxF7uhsnh9Adk7yyZGTW+dxQSuuvPKZqHxpymnP+sRXYrAht284vPu6666a9GjpnEEps86LUIPGFPMhSTWOeY4obbmhkw5PyoT+Lti+ID2fL0gKlGfthyI0t1hR2OeE0jbl0PU0EsMq/Z6gOgtD5R7cqoO0qiGx1vZmqfcxtslkDCCVSDpSH32Q9IGgljkuFhMZpF4Ejmyq4wvYBIF/wlbDvz/yd52EzBZQS/0pi7nHIVx2UYSOYUA1RQriOapBtqn220z5Bjc9KIf52b1K52m5R5aUbi8COc2Y/FlJeVEpV5V8Y3i4DLRP/8nEcnPjwBV/K/OOkPPVkTLcIfDqdAh+zLuN/m/CE0YMt7EtOgJS25rChcgiMQslW3/d4q6qZ/4LTKYLxZBzHuX2k5Gtud9u2i8/VC9NtSkLTi47nnvcOr6hpONT8LscR9su5kMvk0qfi0LLdy/LCPO2lbaLjKenDNvbD9gMtsJgY+4HmR3+PLezT+VBz1Pc9ro+SzhlPahrPJ86+rjWqUswDSEEvGX/aB0yvuFjAKxrwTRii484VgRouN0zFI0Jb+Dc7gHRtpU7JxtjYG//0jiDmS9/fODpvg31u/Mn3nOWwD0j6QWA7fhfX7DbFKImWx0W1+4+uuvtV+8Ro44WXezWZrH4TJk1hf9yETYUEXxhmrDYhidiugpNy1aHTFy5t1TlKXc7fLuUZR3ebzNjXp7l8+rZtN12qg6jt8q3MO+wDvX4QTEael1jmkn/g//D9/HvlBOyrfWIYGf1uw+YGyJSv1IZTUgRqUKVdk1ROp5Ng4FKdcirjX9oHQBx7Ikd1vTc9znzL+NtjP/743jF5gcfFvt0eEpvqIJvTWS3HNXwIs38nZNwKjlt4u1pYpTtrpRxMk7zSJGUlS6rTFd3uv1UhoZPbuS5NuvOB9Ph32wkfV8ZxRF31jHu1Tyln8Jf/cKAQtpRjnxt/tXdimibrsdiZAtILPzxK6oQdOwzPiqZpWlUWqEhAMxEaBYgNumPg5zWYPjs2JfbJtlaaMtrlPB6zRDEU/9v7AGKvIc33R55GUONmx/y3TphMbYR10XLJj0W9WC8oc+xzgsOZ/6/uh3Nq8RBLiTmL9t94kQ5U38+/V+22r3WOm1LYf49jIY/sc1fUrbwoNWTsNNFEhuCCtviX9SCJ08XP/n2V7lTHmdvl/I/ZNzvajVueR0CGTAOZnMA0TbvSPgEcgJ9cz6SBRUool9Ct5oYQzDLnf2zSgVtSPpdFuJIYkb2i+uRFlwtjx2zrGcrQ0ocIJZ6XeUMhX/Nyz/lfEoxnDOJ08ajcK0NXTJFAZgfgPkCMAWXKF0IzTdPKCdB/bzP/nApgCr23WPUj5EplXJkiAd2iWKhzi1zbzJm++YFIUedltZtcl+5cM/9HxM+x2aczKfrqnqLiTkAisMvdytb3DYy2YM9E5QMWZTLQjfXTtuR6+HUVadekbhezUhaXhbGQ+M/9TOy2bVF3ro7aUauODNfj/ythb6sv5fdVtzgMHgU1wbf0+ylAzInI8eDz6hRi94srwTiOWuP/q/uR7Hm1tF3KKbljPyz7Nx2nTI/5iHy8wxfBYok659+mJqMCZEoBhWLzlZHnBjd3AtLBeXJ4HK+t9AHguvYkfHg6WoyJxvg/C75z9zNlRmH9Gwf3G9jL9/Nv7asM8Sl9zL0I9lgPQQ83R+u+87woNWg8Rxrq+Fz7tuafT95nOibV+LvM2SXi7vJQ5dd2D6jnnxziA/yrGbxctc4556Dcsdc5Ac1xwvgIfQrF/nUPVpGNf8rnEXwFJ1FqeambBC8DDZ9DjMWqSmXS1eDbj9H1r+QEXJ4oFRb/Fy3rtik9Di3cEeqZf8XZM0b0UfYB4Abgb59nrcvWPaUn/2RVRXQPmy9IDw0DuJaGckeQqm24jjxmYxwf+7K+vQwfi8VeuJ2rUzYZerbo4pL01F1LIHovUiCAvBDmtwiWMy9ZF3wfTTSlck3aJqzxn3ABmHIxgfFXqQLwzZ1tuTmXl+EDwVsRqeEN+cxg13tV4/9oktvQIQO5qRQz7jDk8X5VHoNkHuJ1ZoE7/spoeKsxr5LOAakUVK70T5VHkTx26aA34D75KF4ieSniMX0BnVmVKk5+gJ55lfv8qypVCjOe1bhWeQrJ8PjHKlWqVKlSpUoVjfwHayNAk4W2lYEAAAAASUVORK5CYII=", iv = "" + new URL("../assets/x11-sprite-monster.CQ0rjkuc.png", import.meta.url).href, sv = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJAAAAAwCAYAAAD+WvNWAAAE20lEQVR42u1c7ZKrIAwNTt9LeDL1ydQn4/4xTjY3+NEaSHbLTGcr1e054eQDpAJ827dpt77v8zAMeRiGvHVl7Me/+JKuxfNbtHme7353pnwOOP24RtP273x2di49puN4F9+LGzulFKQTY4wwjiP0fZ9jjBBjzOM47p+v6xo2Q+a+73/0UxHhMen/0bb/81gr8MkAEAjfHTPyQBwoIo4LsW/9QUtA+L3DMORlWbhNRUHEGGGaph/n0GvWdQ10HD6xfSh57bIsME3T/vkwDDnGCMuyQIxxHxwEhX0AAEgUz6ef4/GZwTQi0TiOovE3g8MwDLAsC6zrCn3f/zcQxOgAAHyAdntKgrsbdej19HvGcQR0XG7zcRz3MaHnvSvajwREjylgBIpCQkFQYdGIRY+PxIOD9rSA0JjU+PSYi17iciZ6DSfA6Ij4ERPFjFyobT8UDtyNpl0hvENKKSBwFAASWJZlFxIVCBobX1IaRKCcpIZ45nn+LxJw3Gh0jvmKaDaDn/Z9knolwXDHpoJHQUl25320H3HfrYPCUfri3suB88h0pV2IRI+nMOTEIww1PMd0lHKPvPwp/LQepSkUswOPPKX3d6L/Ozw6SfkkUoQrnlBSOY8667rCNE37e8n478wEztJwSilIKZdHHu69JVFJTvX0jAzTF7UHFQ+3+VHUKYmHjEFAwWCB/VENhJGHe4DkhVIdwQfrJLyrzWBoHUELYCyWpRRAa42zwp/UbaqpuFTPHY3HEX4+DmwG+vksrLSGgCGUguTGx4E5CPEShqwppNIMR5osUFGd1UIFLirrQBQzFQsvpGndWgP72UW5VCfxviOwFyJRFfGU1oKucrHAA/GmlC5j18TdPRGhjmogPiU21MKdVWorPLCsuCMeTdzhU08orZuUZgSGItBtLi1SmHXM4UkiV0KoVHi2FpBXHhYwv7RJ8vUIjEhIZPubLYjoKgeh0MVBMcFDwivYvG0Ke6ewJjcDSySCpShknYMFvF3NAcIIhOsOfPUTGm77uDtZELD/SbyPCSilFPjWCX6/hd+ZtzYQpa0sZ8sUrSKoBbxqWyeuTjFrr07/Nuyt8Xa1PYOT7PvedDqQagqK3VIN1wJv15JsjLF4Y9V6XWEB99WFUE28oSbBs/029O6w1TUhi7hb4u1aejElZEU8vw23Nt5qAiqtT1hv3nDXxqsqIFpMH214slZEe8PdEm+zCFTIyeY92gvukohcFdFSkcc3OwlL7GZqCY+4b2D2UQMhoZIns7BqTjyecEuY6funxVNFQJifjzZ5W0wFXnFTzDXwvloS9DQb84ab71XXSrWvlgStbSr7ALvZwl8bq7qAeF4WPDd4EIx17K3s3Gwl+uli7ou9Ddauhld4bEfYrS18XsCqNg5VaiC6pcCL9/LfXVnG3xJrp+0VdBeip20bnvGznaDZpYCk2YDH2ZYn/C3wdjVIeRSPNDBeNtLXxKsiIJqP6eNdvDXEbp0D2rsF3k7bC7w26RcmViNQ6Rcx2jMwtVlYSimwp4q6TF/eZo8t8KqmMDJzcScebxzmecbHL1d9iohqET1Nk9vCmXFwlXJrYlZdSHzyR/wtBoSuBXngQZ8dtKWzrPW4vSoC+rb24gfy1H13KcxzI14M2l6sVb+5H4Avhy+Hv+0FXx6n7R/TxFVLNfJEQgAAAABJRU5ErkJggg==", ov = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAASAAAAAwCAYAAACxIqevAAAIBklEQVR42u1dWXbsKgzEd33Zx10GyTKyj7c/7kfifhhrBAnobukcn87goexGRUkInFJYWFhYWFhYWFhYWJiJlZRKSanEkwgLexKHFe+bUzm3+vfAPw9//dn+LLUjmn2Ye8NGGubx1df+Sk7lPPY8d/v76DVQx8w/56wxeD43y2uUlMox0ednPKOwlY5dUimlv9ccPV7TO156/VRtgl6zJoBLj8uEOL2K4oIv0dfT4P/OH1MUTo+SsTpf2BuSUC/xeJBPt7MLyaIlsBGiofBo9tHi5/4GkZ8H+fTgDwtDcwmi3qzY9o4m+IUkVPIvcTaKCFVahvg59SJx/IcyrBQRid8wiT1LfYV6evG8ySgJzVI9avwCEjr3o8jHijyp43ucGToGusa5X0tWns/f0tr7DAJ6M8IiHbjYhyweSojdJ+8VMtROZ600RsKxnZRSENGbhGJonqHsM9xLqjhEBZVC39/OivWmCgjls0vopMUfNqORTUzc1oli6TXPHEnbSFaQTzd+IBSzUG7aY0fwW4Zp4fRhtwY5m+TE+Z1TIZQqJyR03np/aOvFL8lPtaNZZvgzvPV0Mhr8EgLBckKP+y2pnEnq7/xRtKOF2/lPhGA2pOBJQK1SuVXLFpkjtQ5M1c7cHBdzsqIb5SE3IX5pY4bw30aWCl+xiw2H7xIacfkgMHR9R8d/NpaWOATmiNOGqvM9LMFwQ0TGqobB8Ex0nZqESl/tTPszVNSoLU1owyfu3rT1R+RzSfrRLquk9Cj+MEuFk2W9/40EZuaFIBIqBDml/z/b43vCk9GGitW3oESa4BqZ27mM7oEtQBSGWL25HFUie5Gy2ZqMsPzBDhW3ovAKIRcoBFt5bxwRPX5u8yAJDuUsGhVGFD2KU/sMrPBjUz56jC1cNCbLFcSwFRlx5PNMRIQpHOoep4+QIUnjG0kieSTvBkTN8r5gYJ7dlBCXmOOF4afajYWNVl6Lw6vy5OEV1JAwlbDN/CMBibSJTY6IZmLnlBCoioQVxFzuaTSHJcmhYfVAZJFiwkeu2NCQycO0BN5LkJb4tSHYSrXifm1WIeS9wrHbyBBDQFxINjUHlK6kghbtlXs4Rqo9QcJ6tNFxlcyaMI4kuQTnmTQq6Ny/ViJQoppSKuf/6s/e0bOVs9bb+3iavM+uOSGUSPKdVERqaeH8Ku75SsJiqv7H8juT1jFRf2dJtxphu5C143fUzt/qIo8CEN4k/M8dgj0hAXHhI7sBimJ1zgpqrC3mS16IqCmyTlBrcg8WyWCwhsrgfi7kIMQPqQdONZ2bNf5ZhhZZeuDXJGh3HBXrJqHiN5zNKoKC/50Lf6XFjEvwG4QZVslZiii0+FtVo/0/2F6T30JyI/gt8mGuCmiVYnBRc3mN8rn0KlzolZERs4zX2HgT/e2ZaxOqaSxP1XufKCEl//COUlkRhj0ZAVGJ2ZFtShI6X5PkoMzVhpNONUHUwutStSNdXsRL1VELx0uGysmixJJKN4mmOQvLafFr7bB0atEFjzkLeku+lOMrHSfu4/j5+fxUPcTjd0H03+Nd1c8ngwW4p8sOn81new+Di7pDjnEuhA7hh87fLjSPfXf1c7HCD91Djb9uv6dz/v3679A6NXVMfQ/g8/nFxy0w77UIPYd/qaLgRmG2UUBM4eFtS8xIkrMaassDWCVKfR/Zr6qby/tAy6pqVAwafjmrUO7c0tfraEMnMARLa3J3Zuf3wC8NvXZLQEsxk0PYE+aHUQR0wZIAAsowCVEVvqMNFzs3hl+LAyxUnISfIqfv/EF+948h+5TcVlH0yHN5YvUjorz3nDCyijvLcz4ezoydi8VHzAeDCMgVN5B4pvBrek2uhKCnV8aKEVlsBR89kswJkxCHp+NHjdFOpKko5JuFDXQ8hgRb5YPNx+J6dE3PKjmXFL8k3OTISRUiMktc3Gajj6otRiV5Lba/mrRiaQ+kd4OmZ1Bx/oovGs3rYAuMZfjeoHyQVz5Fi1+lgpT3JVFAOzjxqhKPFcrpz7sSEDaK0pKSVo6b48RGd+rRttz0Lp/N/5U90HGkw2o074b/83c7KkLJd/IEz5V+RqBuRJTgZ+NWxY0UA0Lzx3qfP7Qved40fzoQ10ZC7UgbUubXAN5hNrF0EmkbdpFLlU6siIaeqQh/ZvAn2eTWXgXErfQoydFA+7UTXaFjdkv6osWYQTavn6eCnBZyTIiAsIYyS+5TKzGy+DO91rMFAY3mMTTXl76kcFenluIPe5GkmKR+iiIbbkH2GQoIWrcZ3AfBT63DTFVMQ2s5e6kAyXeibYce+Gf6RhDTiygfqiGPvo7Zew4Y9yYMboIlN19MSkCjyq13lULJcSteMb0qjxT2RgQkfqle8ZldfXkVT9G/Dueh/hSz3C+jggPv0moX9Jc6OYSfIyYP/N3fWxBRmAUxaF8ouEL9iELP1B/CWKmHZ8QfqYywtyE7LnwZ6Y3FdUIOC9tLr00t1TGCf0V9UiiisCAggjyoXNFuzjeCfwfy8bY/4XZhXnL8LPY8P61kOrTEhGUIwBUaShQbRRwa/D3LaayaxhFzysKGYnSvBmShgERvXbVWcAmvMWrDL2iW+yj+Wepn5G0dEboFkbwkfpXjepYRpOb980n2eh/p8L12lcWwsLBO9TJKPtjL+zzxX4bUhTkZbOi+HV5f0aFo8Ie6CQuVJiAIa8eoc0AQaVgrq1mOPYM0gpjCwhY61G4OuDshxChYWJiheSwCHxYWFhbmYP8A30eM9u9EhssAAAAASUVORK5CYII=", av = {
    "x11-sprite-plane.png": ev,
    "x11-sprite-chopper.png": tv,
    "x11-sprite-train.png": nv,
    "x11-sprite-ship.png": rv,
    "x11-sprite-monster.png": iv,
    "x11-sprite-tornado.png": sv,
    "x11-sprite-explode.png": ov
  }, ju = [
    Qm,
    lg,
    vg,
    Eg,
    Fg,
    Vg,
    Qg
  ];
  function lv(n) {
    const e = n.sheet ? av[n.sheet] ?? n.sheet : "";
    return {
      ...n,
      sheetUrl: e
    };
  }
  const cv = ju.map(lv), uv = Object.fromEntries(ju.filter((n) => n.engineType != null).map((n) => [
    n.engineType,
    n.id
  ]));
  function qu(n, e) {
    return n !== "classic" ? null : cv.find((t) => t.id === e) ?? null;
  }
  function dv(n, e) {
    const t = uv[e];
    return t ? qu(n, t) : null;
  }
  function fv() {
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
  function hv(n) {
    return n.zoom * n.tileWidth;
  }
  function pv(n) {
    return n.zoom * n.tileHeight;
  }
  function mv(n, e) {
    return n.frames.find((t) => t.index === e) ?? n.frames[0];
  }
  function fa(n, e) {
    const t = mv(n, e);
    return {
      ...n.defaultMeasurements,
      ...t == null ? void 0 : t.measurements
    };
  }
  function Po(n, e) {
    return e === Al ? fv() : qu(n, e);
  }
  function gv(n, e) {
    var _a2, _b2;
    const t = Po(e.packId, e.manifestId);
    if (!t) return null;
    const r = hv(n), i = pv(n), o = e.xHot ?? ((_a2 = fa(t, e.frame).hotspot) == null ? void 0 : _a2.x) ?? 0, c = e.yHot ?? ((_b2 = fa(t, e.frame).hotspot) == null ? void 0 : _b2.y) ?? 0, u = e.scale ?? 1, h = t.frameWidth * r * u, f = t.frameHeight * i * u, [w, v] = n.worldPixelToScreen([
      e.worldX,
      e.worldY
    ]), g = {
      x: w - o * r * u,
      y: v - c * i * u,
      w: h,
      h: f
    }, S = fa(t, e.frame), k = Object.entries(S).map(([y, T]) => ({
      id: y,
      x: g.x + T.x * r * u,
      y: g.y + T.y * i * u
    }));
    return {
      bounds: g,
      attachments: k
    };
  }
  function vv(n, e) {
    const t = /^#([0-9a-f]{6})$/i.exec(n ?? "#ffffff"), r = t ? parseInt(t[1], 16) : 16777215;
    return [
      (r >> 16 & 255) / 255,
      (r >> 8 & 255) / 255,
      (r & 255) / 255,
      e
    ];
  }
  function yv(n, e) {
    var _a2, _b2;
    const t = e.devicePixelsPerTile() / e.tileWidth, r = [];
    for (const i of n) {
      const o = Po(i.packId, i.manifestId);
      if (!o) continue;
      const c = o.frames.find((L) => L.index === i.frame) ?? o.frames[0], u = {
        ...o.defaultMeasurements,
        ...c == null ? void 0 : c.measurements
      }, h = i.xHot ?? ((_a2 = u.hotspot) == null ? void 0 : _a2.x) ?? 0, f = i.yHot ?? ((_b2 = u.hotspot) == null ? void 0 : _b2.y) ?? 0, w = t * (i.scale ?? 1), [v, g] = e.worldPixelToDevice(i.worldX, i.worldY), S = v - h * w, k = g - f * w, y = o.frameWidth * w, T = o.frameHeight * w;
      if (i.manifestId === Al) {
        r.push({
          x: Math.round(S + y / 4),
          y: Math.round(k + T / 4),
          w: Math.round(y / 2),
          h: Math.round(T / 2),
          color: vv(i.tint, i.opacity ?? 0.7)
        });
        continue;
      }
      !o.sheetUrl || !c || r.push({
        sheetUrl: o.sheetUrl,
        x: Math.round(S),
        y: Math.round(k),
        w: Math.round(y),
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
  const bv = (n) => n.flag === true || n.type === "boolean";
  function wv(n, e = []) {
    const t = (r) => {
      const i = r.oneOf ? r.oneOf.join("|") : r.name.toUpperCase(), o = bv(r) ? r.type === "boolean" ? `--${r.name}` : `--${r.name} ${i}` : i;
      return r.optional ? `[${o}]` : o;
    };
    return [
      n,
      ...e.map(t)
    ].join(" ");
  }
  function Sv(n) {
    const e = n.startsWith("$") ? /^\$[0-9a-f]+$/i.test(n) ? parseInt(n.slice(1), 16) : NaN : n.trim() === "" ? NaN : Number(n);
    if (!Number.isFinite(e)) throw new Error(`${n} is not a number`);
    return e;
  }
  function _v(n, e, t = {}) {
    const r = {};
    for (const i of Object.keys(t)) if (!e.some((o) => o.name === i)) throw new Error(`${n} has no ${i}`);
    for (const i of e) {
      const o = t[i.name];
      if (o == null) {
        if (!i.optional) throw new Error(`${i.name} is missing: ${wv(n, e)}`);
        continue;
      }
      if (i.type === "boolean") {
        if (typeof o != "boolean") throw new Error(`${i.name} is true or false`);
        r[i.name] = o;
      } else if (i.type === "number" || i.type === "integer") {
        const c = typeof o == "number" ? o : Sv(String(o));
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
  class kv {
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
      const t = xv(e);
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
        i = _v(e, r.args, t.args ?? {});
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
      const c = await r.run(o), u = this.normalizeResult(c), h = u.undo ?? ((_a2 = r.undo) == null ? void 0 : _a2.call(r, o));
      h && this.undoStack.push(h);
      const f = {
        command: r,
        context: o,
        result: u
      };
      return this.emit(f), u;
    }
    async dispatchShortcut(e, t = {}) {
      const r = this.shortcuts.get(Ja(e));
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
        id: Tv(e),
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
      for (const r of t) this.shortcuts.set(Ja(r), e.id);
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
  function Ja(n) {
    return n === " " ? "space" : n === "+" ? "plus" : n.split("+").map((e) => e.trim()).filter(Boolean).map((e) => {
      const t = e.toLowerCase();
      return t === "cmd" || t === "command" ? "meta" : t === "ctrl" ? "control" : t === "esc" ? "escape" : t === "space" ? "space" : t === "plus" ? "plus" : e.length === 1 ? e : t;
    }).sort((e, t) => Ic(e) - Ic(t) || e.localeCompare(t)).join("+");
  }
  function xv(n) {
    return {
      ...n,
      labelKey: n.labelKey ?? ha(n.id, "label"),
      descriptionKey: n.descriptionKey ?? (n.description ? ha(n.id, "description") : void 0),
      groupKey: n.groupKey ?? (n.group ? ha(n.id, "group") : void 0)
    };
  }
  function Cc(n) {
    const e = [];
    return n.altKey && e.push("alt"), n.ctrlKey && e.push("control"), n.metaKey && e.push("meta"), n.shiftKey && e.push("shift"), n.key === " " ? e.push("space") : n.key === "+" ? e.push("plus") : e.push(n.key.length === 1 ? n.key : n.key.toLowerCase()), Ja(e.join("+"));
  }
  function Ic(n) {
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
  function Tv(n) {
    const e = Math.random().toString(36).slice(2, 8);
    return `${n}:${Date.now().toString(36)}:${e}`;
  }
  function Ev(n, e, t = {}) {
    return {
      stream: n,
      timebase: e,
      devices: t,
      events: []
    };
  }
  const Av = /* @__PURE__ */ new Map();
  function Mo(n) {
    return Av.set(n.name, n), n;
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
  const Gu = "command";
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
  function Pv(n, e) {
    return n.subscribe(({ command: t, context: r, result: i }) => {
      r.source === "replay" || (i == null ? void 0 : i.handled) === false || e(Gu, "do", t.id, JSON.stringify(r.args ?? {}), String(r.source ?? ""), String(r.actor ?? ""));
    });
  }
  class Mv {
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
      return (_a2 = this.stop) == null ? void 0 : _a2.call(this), this.stop = Pv(e, (t, r, ...i) => {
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
      const t = Ev(e, this.timebase, {
        [Gu]: {
          dialect: "command"
        }
      });
      return t.events = [
        ...this.events
      ], t;
    }
  }
  const Bt = new kv();
  let Xu = () => 0;
  function Cv(n) {
    Xu = n;
  }
  const Iv = new Mv(() => Xu(), 1).attach(Bt), ls = [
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
  ], Ku = Object.fromEntries(ls.map((n) => [
    n.id,
    n
  ])), Ju = 1023, Rv = 816, Lv = 0, Ov = 2, Fv = 20, Dv = 48, Rc = 4096, Lc = 8192, Nv = 42;
  function Uv(n, e, t) {
    const r = Math.floor(e.length / t), i = (v) => v === Lv || (v & (Rc | Lc)) === (Rc | Lc), o = (v, g) => {
      if (v < 0 || g < 0 || v >= r || g >= t) return false;
      const S = e[v * t + g] & Ju;
      return S >= Ov && S <= Fv;
    }, c = [], u = [];
    for (let v = 0; v < r; v++) for (let g = 0; g < t; g++) i(e[v * t + g]) && (u.push([
      v,
      g
    ]), (o(v - 1, g) || o(v + 1, g) || o(v, g - 1) || o(v, g + 1)) && c.push([
      v,
      g
    ]));
    const h = c.length ? c : u;
    if (!h.length) return {
      ok: false,
      why: "There is nowhere here that can flood"
    };
    const [f, w] = h[Math.floor(Math.random() * h.length)];
    return n.setTile(f, w, Dv), n.floodCount = 30, n.sendMessage(Nv, f, w, true, true), {
      ok: true
    };
  }
  const Bv = 5, $v = 6, Oc = (n, e) => {
    try {
      return (n.getActiveSprites() ?? []).some((t) => t.type === e && t.frame !== 0);
    } catch {
      return false;
    }
  }, Fc = (n) => {
    if (!n) return 0;
    let e = 0;
    for (let t = 0; t < n.length; t++) e = e * 31 + n[t] | 0;
    return e;
  };
  function Dc(n, e, t, r) {
    if (!n) return t(), {
      ok: true
    };
    const i = Fc(n);
    for (let o = 0; o < e; o++) if (t(), Fc(n) !== i) return {
      ok: true
    };
    return {
      ok: false,
      why: r
    };
  }
  const Fs = {
    ok: true
  }, Zu = [
    {
      id: "monster",
      label: "Monster",
      make: (n) => Oc(n, Bv) ? {
        ok: false,
        busy: true,
        why: "The monster is still about"
      } : (n.makeMonster(), Fs)
    },
    {
      id: "fire",
      label: "Fire",
      make: (n, e) => Dc(e, 40, () => n.makeFire(), "Nothing here will burn")
    },
    {
      id: "flood",
      label: "Flood",
      make: (n, e, t) => {
        const r = Dc(e, 20, () => n.makeFlood(), "");
        return r.ok || !e ? r : Uv(n, e, t);
      }
    },
    {
      id: "meltdown",
      label: "Meltdown",
      make: (n, e) => e && !e.some((t) => (t & Ju) === Rv) ? {
        ok: false,
        why: "There is no nuclear power plant to melt down"
      } : (n.makeMeltdown(), Fs)
    },
    {
      id: "tornado",
      label: "Tornado",
      make: (n) => Oc(n, $v) ? {
        ok: false,
        busy: true,
        why: "The tornado is still about"
      } : (n.makeTornado(), Fs)
    },
    {
      id: "earthquake",
      label: "Earthquake",
      make: (n) => (n.makeEarthquake(), Fs)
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
    const u = n.viewport.zoom;
    if (u <= 0 || c <= 0) return;
    const h = n.atlasTileWidth * 4 * n.zoom / c;
    n.viewport.setScreenSize(i, o), n.viewport.configure({
      tileWidth: 1,
      tileHeight: 1,
      screenZoomFactor: h / u
    });
  }
  function fi(n) {
    if (typeof n.cssPixelsPerTile == "function") return n.cssPixelsPerTile();
    const e = n.canvas;
    if (!e) return 0;
    const t = e.getBoundingClientRect(), r = t.width > 0 ? t.width : e.clientWidth;
    return r <= 0 ? 0 : n.atlasTileWidth * 4 * n.zoom / (e.width / r);
  }
  function Wv(n, e, t) {
    if (typeof n.panToKeepWorldAtScreen == "function") {
      n.panToKeepWorldAtScreen(e, t);
      return;
    }
    n.viewport.panToKeepWorldAtScreen(e, t);
  }
  let pa = false;
  function zv() {
    if (!pa) {
      if (Bt.get("sim.toggle-pause")) {
        pa = true;
        return;
      }
      Bt.registerAll(Hv()), pa = true;
    }
  }
  function Hv() {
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
            oneOf: kl.filter((n) => !n.disabled).map((n) => n.id)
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
          const e = n.simulator.micropolis, t = n.simulator.micropolisengine, r = n.args, i = e.getTile(r.x, r.y) & 1023, o = t.WORLD_W, c = t.WORLD_H, u = Am(r.tool, r.x, r.y, (v, g) => v < 0 || g < 0 || v >= o || g >= c ? null : e.getTile(v, g) & 1023), h = e.doTool(Tm(t, r.tool), r.x, r.y);
          n.simulator.render();
          const f = Cm(t, h, r.tool, i, u);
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
        description: `Run the city at ${n.label}: about ${Math.round(Tu(n))} steps a second`,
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
      ...Zu.map((n) => ({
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
            oneOf: ls.map((n) => n.id)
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
          const e = (_a2 = n.simulator) == null ? void 0 : _a2.micropolis, t = n.args, r = Ku[t.option];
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
        enabled: Gn,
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
        enabled: Gn,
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
        enabled: Gn,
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
        enabled: Gn,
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
        enabled: Gn,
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
        enabled: Gn,
        run: (n) => Ds(n, -1, 0)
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
        enabled: Gn,
        run: (n) => Ds(n, 1, 0)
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
        enabled: Gn,
        run: (n) => Ds(n, 0, -1)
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
        enabled: Gn,
        run: (n) => Ds(n, 0, 1)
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
        enabled: Gn,
        run: (n) => Uc(n, Nc(n, 1.025))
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
        enabled: Gn,
        run: (n) => Uc(n, Nc(n, 0.975))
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
  function Gn(n) {
    return !!n.simulator && !!n.tileRenderer;
  }
  function Ds(n, e, t) {
    var _a2;
    const { simulator: r, tileRenderer: i } = n;
    if (!r || !i) return;
    Tr(i, false);
    const o = fi(i);
    if (o <= 0) return;
    const c = 48 * Number(((_a2 = n.args) == null ? void 0 : _a2.scale) ?? 1);
    i.panBy(e * c / o, t * c / o), r.render();
  }
  function Nc(n, e) {
    var _a2;
    const t = Number((_a2 = n.args) == null ? void 0 : _a2.factor);
    return Number.isFinite(t) && t > 0.5 && t < 2 ? t : e;
  }
  function Uc(n, e) {
    const { simulator: t, tileRenderer: r } = n;
    !t || !r || (r.zoomBy(e), t.render());
  }
  let Ns = G("road"), ci = G(null), ga = G(null), va = G(0), zi = G(0);
  const Ot = {
    get activeToolId() {
      return a(Ns);
    },
    get toolRevision() {
      return a(va);
    },
    setActiveTool(n) {
      var _a2;
      ((_a2 = hs[n]) == null ? void 0 : _a2.disabled) || a(Ns) !== n && (a(Ns) === "query" && X.clearZoneStatus(), C(Ns, n, true), C(ga, null), C(va, a(va) + 1), $m(n));
    },
    get hoverTile() {
      return a(ci);
    },
    get hoverRevision() {
      return a(zi);
    },
    setHoverTile(n) {
      var _a2, _b2;
      if (n === null) {
        a(ci) !== null && (C(ci, null), C(zi, a(zi) + 1));
        return;
      }
      const e = Math.floor(n[0]), t = Math.floor(n[1]);
      ((_a2 = a(ci)) == null ? void 0 : _a2[0]) === e && ((_b2 = a(ci)) == null ? void 0 : _b2[1]) === t || (C(ci, [
        e,
        t
      ], true), C(zi, a(zi) + 1));
    },
    get lastToolFeedback() {
      return a(ga);
    },
    setLastToolFeedback(n) {
      C(ga, n, true);
    }
  }, Qu = "" + new URL("../assets/all.BfktESpU.png", import.meta.url).href, go = 3, Vv = 9, ed = (n) => Math.max(0.4, Math.min(1.5, n / 600));
  function td(n, e, t = 0) {
    if (n < 0 || n >= go) return null;
    const r = Vv * e * Math.sin(Math.PI * n / go), i = 1 + 0.25 * Math.sin(t * 2.399), o = t * 1.618, c = 0.6 * Math.sin(2 * Math.PI * 13 * i * n + o) + 0.4 * Math.sin(2 * Math.PI * 21 * n + 1.3 + 2 * o), u = 0.6 * Math.sin(2 * Math.PI * 11 * i * n + 0.7 + 3 * o) + 0.4 * Math.sin(2 * Math.PI * 17 * n + 2.1 + o);
    return [
      r * c,
      r * u
    ];
  }
  function Pl(n, e, t = performance.now(), r = 0) {
    const i = ed(e);
    let o = 0;
    const c = () => {
      const u = td((performance.now() - t) / 1e3, i, r);
      if (!u) {
        n.style.transform = "", o = 0;
        return;
      }
      n.style.transform = `translate(${u[0].toFixed(2)}px, ${u[1].toFixed(2)}px)`, o = requestAnimationFrame(c);
    };
    return o = requestAnimationFrame(c), () => {
      cancelAnimationFrame(o), n.style.transform = "";
    };
  }
  function Yv(n, e, t) {
    const r = [
      ...n.querySelectorAll("[data-shake]")
    ].map((i, o) => Pl(i, e, t, o + 1));
    return () => r.forEach((i) => i());
  }
  var jv = Q('<canvas class="tileview-canvas svelte-1ogsnyu" tabindex="0"></canvas>');
  function qv(n, e) {
    At(e, true);
    const t = {
      ...Ao
    }, r = [
      Qu
    ], i = 16, o = 16;
    let c = null, u = null, h = null, f = null, w = false, v = false, g = G(false), S = G(null), k = null, y = false, T = false, L = G(false), A = true, $ = 0, x = null, R = false, O = null;
    function z(F, ve) {
      if (!R || !O) return [
        F,
        ve
      ];
      const je = F - O[0], at = ve - O[1];
      return Math.abs(je) >= Math.abs(at) ? [
        F,
        O[1]
      ] : [
        O[0],
        ve
      ];
    }
    function W(F) {
      if (!R || !Z) return F;
      const ve = F[0] - Z[0], je = F[1] - Z[1];
      return Math.abs(ve) >= Math.abs(je) ? [
        F[0],
        Z[1]
      ] : [
        Z[0],
        F[1]
      ];
    }
    let le = G(false), pe = [
      0,
      0
    ], Se = [
      0,
      0
    ], Z = [
      0,
      0
    ], ce = false, Ee = false, ge = false, Be = false, we = false, Ae = false, Re = 0.05, ue = null, fe = 1e3 / 60, H = [], ye = null, Fe = 0;
    const Te = {};
    let J = 4, Pe = 100, he = null, Qe = null, ee = "";
    function N(F) {
      if (!c) return [
        0,
        0
      ];
      const ve = c.getBoundingClientRect();
      return [
        F.clientX - ve.left,
        F.clientY - ve.top
      ];
    }
    function K(F) {
      !f || !a(g) || !k || (Tr(f, false), pe = N(F), R = F.ctrlKey, F.shiftKey !== a(le) && C(le, F.shiftKey, true), Wv(f, k, W(pe)), Ne(), Ze(), it());
    }
    let te = 0, De = 0;
    function Me() {
      if (!c) return {
        vx: 0,
        vy: 0
      };
      const F = c.getBoundingClientRect();
      return mm(pe[0], pe[1], F.width, F.height);
    }
    function it() {
      if (te || !(y || a(g)) || !f) return;
      const F = Me();
      !F.vx && !F.vy || (De = performance.now(), te = requestAnimationFrame(Y));
    }
    function Y(F) {
      if (te = 0, !(y || a(g)) || !f) return;
      const ve = Me();
      if (R && a(g) && Z && (Math.abs(pe[0] - Z[0]) >= Math.abs(pe[1] - Z[1]) ? ve.vy = 0 : ve.vx = 0), !ve.vx && !ve.vy) return;
      const je = Math.min(0.05, Math.max(0, (F - De) / 1e3));
      De = F, Tr(f, false);
      const at = fi(f);
      if (at > 0) {
        const kt = a(g) ? -1 : 1;
        f.panBy(kt * ve.vx * je / at, kt * ve.vy * je / at), a(g) ? k = f.viewport.screenToWorldTile(pe) : (Se = f.viewport.screenToWorldTile(pe), Ot.setHoverTile(Se), ne(Se[0], Se[1])), Ne(), Ze();
      }
      te = requestAnimationFrame(Y);
    }
    function ae(F) {
      a(g) && (F && a(S) !== null && F.button !== a(S) || (C(g, false), C(S, null), k = null, window.removeEventListener("mousemove", K), window.removeEventListener("mouseup", ae), Ze()));
    }
    function j() {
      window.addEventListener("mousemove", K), window.addEventListener("mouseup", ae);
    }
    function He() {
      return {
        source: "keyboard",
        simulator: he,
        tileRenderer: f,
        tileLayersLength: r.length,
        heatFlowRangeLow: J,
        heatFlowRangeHigh: Pe,
        args: {}
      };
    }
    function Je() {
      return ce || Ee || ge || Be;
    }
    function qe(F) {
      const ve = {};
      return ce && Te.left != null && (ve.left = F - Te.left), Ee && Te.right != null && (ve.right = F - Te.right), ge && Te.up != null && (ve.up = F - Te.up), Be && Te.down != null && (ve.down = F - Te.down), ve;
    }
    function st(F, ve = performance.now()) {
      if (!f || !he || F <= 0) return false;
      const je = qe(ve);
      if (Object.keys(je).length === 0) return false;
      Tr(f, false);
      const at = fi(f);
      if (at <= 0) return false;
      const { screenDx: kt, screenDy: We } = fm(je, F, t);
      return kt === 0 && We === 0 ? false : (f.panBy(kt / at, We / at), Ne(), Ze(), true);
    }
    function dt(F) {
      if (!Je() || !f || !he) {
        ye = null, Fe = 0;
        return;
      }
      ye = requestAnimationFrame(dt);
      const ve = Fe;
      Fe = F, !(ve <= 0) && st(Math.min((F - ve) / 1e3, 0.05), F);
    }
    function q() {
      typeof window > "u" || ye === null && (Fe = 0, ye = requestAnimationFrame(dt));
    }
    function ke() {
      ye !== null && typeof window < "u" && (cancelAnimationFrame(ye), ye = null), Fe = 0;
    }
    function $e(F) {
      Gt();
      const ve = performance.now();
      Te[F] = ve, st(1 / 60, ve), q();
    }
    function Ye(F) {
      delete Te[F], Je() || ke();
    }
    function nt(F) {
      H.indexOf(F) < 0 && H.push(F), ue === null && (ue = setInterval(xe, fe));
    }
    function pt(F) {
      F === null ? H = [] : H.indexOf(F) >= 0 && H.splice(H.indexOf(F), 1), H.length === 0 && ue !== null && (clearInterval(ue), ue = null);
    }
    function xe() {
      if (!f || !he) return;
      const F = He();
      we && Bt.dispatch("view.zoom-in", F), Ae && Bt.dispatch("view.zoom-out", F);
    }
    function Ne() {
      const F = f == null ? void 0 : f.viewport;
      if (!F) return;
      const ve = `${F.panX},${F.panY},${F.zoom},${F.screenWidth},${F.screenHeight},${F.screenZoomFactor}`;
      if (ve === ee) return;
      ee = ve;
      const je = f ? fi(f) : 0;
      je > 0 && X.setMapView(F.panX, F.panY, F.screenWidth / je, F.screenHeight / je), X.bumpMapCameraRevision();
    }
    zv(), wt(() => {
      X.mapRevision, v && f && Ze();
    });
    async function mt(F) {
      console.log("TileView.svelte: initialize:", "micropolisSimulator:", F), he = F;
      const ve = F;
      if (Cv(() => ve.ticks), !he || !c) return;
      if (w && f) {
        console.log("TileView.svelte: initialize skipped (already initialized)"), Nn();
        return;
      }
      if (c == null) {
        console.log("TileView.svelte: initialize: canvasGL is null!");
        return;
      }
      const je = new URLSearchParams(location.search).get("renderer"), at = je ? [
        je,
        "canvas"
      ] : [
        "webgpu",
        "canvas"
      ], kt = new URLSearchParams(location.search), We = (Ge, Ve) => {
        if (!kt.has(Ge)) return Ve;
        const vt = kt.get(Ge);
        return vt !== "0" && vt !== "off" && vt !== "false";
      }, vn = We("pointer", true), ft = We("ghost", false);
      A = We("ants", true);
      const Yt = Fu(c, {
        prefer: at
      });
      if (Yt == null) {
        console.log("TileView.svelte: initialize: no supported renderer backend!");
        return;
      }
      h = Yt.backend, u = Yt.webglContext, console.log(`TileView.svelte: using ${h} tile renderer`);
      const xt = he.micropolisengine;
      if (!xt) return;
      const pn = Yt.renderer;
      if (await pn.initialize(c, Yt.context, he.mapData, he.mopData, xt.WORLD_W, xt.WORLD_H, i, o, r), f = pn, pn.zoomMin = 1 / 64, C(L, vn && pn instanceof xr, true), Bt.setDefaultContext({
        simulator: he,
        tileRenderer: pn
      }), pn instanceof xr && (pn.onNeedsRender = () => Ze(), ft)) {
        const Ge = Math.floor(xt.WORLD_W / 2), Ve = Math.floor(xt.WORLD_H / 2);
        Xt = [
          {
            tileX: Ge + 3,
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
      if (v = true, f.panTo(xt.WORLD_W * 0.5, xt.WORLD_H * 0.5), f.zoomTo(1), f.tileLayer = 0, he.setTileSet(Ep()), X.registerEarthquake((Ge) => qt(Ge)), X.registerMapCamera({
        get: on,
        set: an
      }), X.registerMapPan((Ge, Ve, vt) => {
        vt ? cn(Ge, Ve) : (Gt(), f == null ? void 0 : f.panTo(Ge, Ve), Ze());
      }), typeof window < "u" && c.addEventListener("wheel", Un, {
        passive: false
      }), w = true, Nn(), m(), typeof document < "u") {
        const Ge = () => {
          const Ve = document.hidden;
          he && he.setPaused(Ve), Ve || requestAnimationFrame(() => {
            Nn(), Ze();
          });
        };
        document.addEventListener("visibilitychange", Ge);
      }
      const rr = c == null ? void 0 : c.parentElement;
      rr && typeof ResizeObserver < "u" ? (Qe = new ResizeObserver((Ge) => {
        requestAnimationFrame(Nn);
      }), Qe.observe(rr), console.log("TileView.svelte: ResizeObserver attached to parent."), requestAnimationFrame(Nn)) : (console.warn("TileView.svelte: ResizeObserver not supported or parentElement not found. Falling back to window resize."), typeof window < "u" && window.addEventListener("resize", lr), requestAnimationFrame(Nn));
    }
    function Ze() {
      if (!(!v || !f || !he) && he.syncMapViews()) {
        f.mapData = he.mapData, f.mopData = he.mopData, f instanceof xr && Vt(f);
        try {
          const F = fn();
          F && (f.panX += F[0], f.panY += F[1]), f.render(), F && (f.panX -= F[0], f.panY -= F[1]), Ne(), f instanceof xr && f.animating() && !$ && ($ = requestAnimationFrame(() => {
            $ = 0, Ze();
          }));
        } catch (F) {
          console.warn("TileView.svelte: render failed:", F);
        }
      }
    }
    let ct = 0, Kt = 0, Ht = 0;
    function qt(F = 600) {
      ct = performance.now(), Kt = ed(F), Ht || (Ht = requestAnimationFrame(ot));
    }
    function ot() {
      Ht = 0, Ze(), performance.now() - ct < go * 1e3 && (Ht = requestAnimationFrame(ot));
    }
    let Wt = 0;
    function Gt() {
      Wt && cancelAnimationFrame(Wt), Wt = 0;
    }
    function cn(F, ve) {
      if (!f) return;
      Gt();
      const je = f.panX, at = f.panY, kt = fi(f) || 1, We = Math.hypot(F - je, ve - at) * kt / Math.max(1, Math.min(f.viewport.screenWidth, f.viewport.screenHeight)), vn = Math.max(350, Math.min(1400, 350 + 450 * Math.sqrt(We))), ft = performance.now(), Yt = () => {
        if (!f) return;
        const xt = Math.min(1, (performance.now() - ft) / vn), pn = xt < 0.5 ? 4 * xt * xt * xt : 1 - (-2 * xt + 2) ** 3 / 2;
        f.panTo(je + (F - je) * pn, at + (ve - at) * pn), Ze(), Wt = xt < 1 ? requestAnimationFrame(Yt) : 0;
      };
      Wt = requestAnimationFrame(Yt);
    }
    function fn() {
      if (!ct || !f) return null;
      const F = (performance.now() - ct) / 1e3;
      if (F >= go) return ct = 0, null;
      const ve = fi(f), je = td(F, Kt);
      return ve <= 0 || !je ? null : [
        je[0] / ve,
        je[1] / ve
      ];
    }
    let Xt = [], Sn = [];
    function _n(F, ve = []) {
      Xt = F, Sn = ve, Ze();
    }
    function nr() {
      return a(L);
    }
    let un = false;
    function rt(F) {
      un = F, Ze();
    }
    function Ie() {
      return f instanceof xr;
    }
    function Vt(F) {
      var _a2;
      const ve = F.overlays;
      ve.sprites = yv(os(), {
        worldPixelToDevice: (ft, Yt) => F.worldPixelToDevice(ft, Yt),
        devicePixelsPerTile: () => F.devicePixelsPerTile(),
        tileWidth: i
      });
      const je = Xt.map((ft) => ({
        march: 8,
        ...ft
      })), at = Ot.hoverTile, kt = Ot.activeToolId;
      if (at && !a(g) && !a(le)) {
        const ft = uo(at[0], at[1], kt), xt = (((_a2 = hs[kt]) == null ? void 0 : _a2.cost) ?? 0) > X.totalFunds ? hp : {};
        ve.tileCursors = [
          ...je,
          {
            tileX: ft.x,
            tileY: ft.y,
            tilesW: ft.w,
            tilesH: ft.h,
            tool: kt,
            pressed: T,
            ...T ? {
              throb: 1
            } : {},
            ...A ? {
              march: 8
            } : {},
            ...xt
          }
        ];
      } else ve.tileCursors = je;
      const We = F.backingStoreScale(), vn = Sn.map((ft) => ({
        ...ft,
        x: ft.x * We,
        y: ft.y * We
      }));
      ve.pointers = a(L) && at && !un ? [
        ...vn,
        {
          x: pe[0] * We,
          y: pe[1] * We,
          shape: a(g) ? "hand" : a(le) ? "open-hand" : "arrow"
        }
      ] : vn;
    }
    wt(() => {
      os(), or(() => {
        f instanceof xr && Ze();
      });
    });
    function on() {
      return f ? {
        panX: f.panX,
        panY: f.panY,
        zoom: f.zoom
      } : null;
    }
    function an(F) {
      f && (f.zoomTo(F.zoom), f.panTo(F.panX, F.panY), Ze());
    }
    function Ni() {
      return f && Tr(f, false), (f == null ? void 0 : f.viewport) ?? null;
    }
    function Nn() {
      if (!c || !f) return;
      const F = c.getBoundingClientRect(), ve = F.width, je = F.height, at = window.devicePixelRatio || 1, kt = Math.round(ve * at), We = Math.round(je * at);
      if (c.width !== kt || c.height !== We || kt < 100 || We < 100) {
        const vn = Math.max(kt, 100), ft = Math.max(We, 100);
        if (c.width = vn, c.height = ft, console.log(`TileView.svelte: Resized canvas drawing buffer to ${c.width}x${c.height}`), u && u.viewport(0, 0, c.width, c.height), h === "canvas") {
          const xt = c.getContext("2d");
          xt && (f.context = xt);
        }
        const Yt = ve > 0 ? c.width / ve : at;
        f.setScreenSize(ve, je, Yt, true), Ze();
      } else {
        const vn = ve > 0 ? c.width / ve : at;
        f.setScreenSize(ve, je, vn, true), Ze();
      }
    }
    function B(F) {
      pe = N(F), R = F.ctrlKey, F.shiftKey !== a(le) && C(le, F.shiftKey, true), f != null && (Tr(f, false), Se = f.viewport.screenToWorldTile(pe), Ot.setHoverTile(Se));
    }
    function ne(F, ve) {
      if (!(he == null ? void 0 : he.micropolis)) return;
      x || (O = [
        Math.floor(F),
        Math.floor(ve)
      ]);
      const [je, at] = z(Math.floor(F), Math.floor(ve));
      if ((x == null ? void 0 : x[0]) === je && x[1] === at) return;
      const kt = Ot.activeToolId, We = x ? Vm(x, [
        je,
        at
      ], Pm(kt)) : [
        [
          je,
          at
        ]
      ];
      if (x = [
        je,
        at
      ], !We.length) return;
      const vn = he;
      (async () => {
        let ft = false, Yt = null;
        for (const [xt, pn] of We) {
          const rr = await Bt.dispatch("tool.apply", {
            source: "pointer",
            simulator: vn,
            tileRenderer: f,
            args: {
              tool: kt,
              x: xt,
              y: pn
            }
          });
          rr.message ? Yt = rr.message : rr.handled !== false && (ft = true);
        }
        Ot.setLastToolFeedback(ft ? null : Yt), ft ? Bm(kt) : Yt && Yu(), X.poke.bumpMap();
      })();
    }
    function Ue(F) {
      return F === 1 || F === 2 && !e.onpie;
    }
    function Xe(F) {
      return a(le) || Ue(F.button) || F.button === 0 && F.shiftKey;
    }
    function et(F) {
      if (f) {
        if (Gt(), B(F), F.button === 2 && e.onpie && !F.shiftKey) {
          F.preventDefault(), e.onpie(F.clientX, F.clientY);
          return;
        }
        if (Xe(F)) {
          F.preventDefault(), Tr(f, false), C(g, true), C(S, F.button, true), Z = pe, f.panX, f.panY, k = f.viewport.screenToWorldTile(pe), j();
          return;
        }
        F.button === 0 && (x = null, y = true, T = true, ne(Se[0], Se[1]), Ze());
      }
    }
    function ze(F) {
      f && (B(F), !a(g) && (y && F.buttons & 1 && (ne(Se[0], Se[1]), it()), f instanceof xr && Ze()));
    }
    function St(F) {
      a(g) && ae(F), F.button === 0 && (y = false, T = false, x = null, Ze());
    }
    function Rt(F) {
      if (!he || !he.micropolis || !f || !he) return;
      const ve = F.key;
      if (ve === "Shift" && (C(le, true), Ze()), ve === "Control" && (R = true), ve.length === 1 && !F.ctrlKey && !F.metaKey && !F.altKey) {
        const je = xm[ve.toLowerCase()];
        if (je) {
          Ot.setActiveTool(je);
          return;
        }
      }
      switch (ve) {
        case " ":
          F.preventDefault(), Bt.dispatchShortcut(Cc(F), Zt(F));
          break;
        case "ArrowLeft":
          ce || (ce = true, $e("left"));
          break;
        case "ArrowRight":
          Ee || (Ee = true, $e("right"));
          break;
        case "ArrowUp":
          ge || (ge = true, $e("up"));
          break;
        case "ArrowDown":
          Be || (Be = true, $e("down"));
          break;
        case ",":
          we || (we = true, Bt.dispatch("view.zoom-in", He()), nt(ve));
          break;
        case ".":
          Ae || (Ae = true, Bt.dispatch("view.zoom-out", He()), nt(ve));
          break;
        case "+":
          F.preventDefault(), Bt.dispatch("tile-layer.next", Zt(F));
          break;
        case "_":
          F.preventDefault(), Bt.dispatch("tile-layer.previous", Zt(F));
          break;
        default:
          Bt.dispatchShortcut(Cc(F), Zt(F));
          break;
      }
    }
    function Zt(F, ve = {}) {
      return {
        source: "keyboard",
        event: F,
        target: F.target,
        simulator: he,
        tileRenderer: f,
        tileLayersLength: r.length,
        heatFlowRangeLow: J,
        heatFlowRangeHigh: Pe,
        args: ve
      };
    }
    function ln(F) {
      const ve = F.key;
      switch (ve === "Shift" && (C(le, false), Ze()), ve === "Control" && (R = false), ve) {
        case "ArrowLeft":
          ce = false, Ye("left");
          break;
        case "ArrowRight":
          Ee = false, Ye("right");
          break;
        case "ArrowDown":
          Be = false, Ye("down");
          break;
        case "ArrowUp":
          ge = false, Ye("up");
          break;
        case ",":
          we = false, pt(ve);
          break;
        case ".":
          Ae = false, pt(ve);
          break;
      }
    }
    function Un(F) {
      if (!f || !he) return;
      F.preventDefault(), F.stopPropagation();
      const je = 1 + (F.deltaY > 0 ? -Re : Re);
      f.zoomBy(je), he.render();
    }
    function Fn(F) {
      he && he.setTileSet(F);
    }
    function hn(F) {
      !f || !he || (f.tileLayer = F, he.render());
    }
    function m() {
      c && document.activeElement !== c && c.focus();
    }
    function gt(F) {
      if (F.rotationRate) {
        const { alpha: ve, beta: je, gamma: at } = F.rotationRate;
        console.log(`TileView: handleDeviceMotion: event: ${F} alpha: ${ve} beta: ${je} gamma: ${at}`);
      }
    }
    Fr(() => {
      if (console.log("TileView.svelte: onMount"), typeof window < "u" && (window.addEventListener("devicemotion", gt, false), c)) {
        const F = c;
        F.addEventListener("mouseenter", () => {
          F.focus();
        });
      }
    }), yl(() => {
      if (console.log("TileView.svelte: onDestroy"), pt(null), ke(), typeof window < "u") {
        if (window.removeEventListener("mousemove", K), window.removeEventListener("mouseup", ae), window.removeEventListener("devicemotion", gt), c) {
          const F = c;
          F.removeEventListener("wheel", Un), F.removeEventListener("mouseenter", () => {
            F.focus();
          });
        }
        window.removeEventListener("resize", lr);
      }
      w = false, v = false, f = null, Qe && (Qe.disconnect(), console.log("TileView.svelte: ResizeObserver disconnected."));
    });
    function lr() {
      requestAnimationFrame(Nn);
    }
    var Ui = {
      initialize: mt,
      render: Ze,
      shake: qt,
      setRemoteCursors: _n,
      drawsPointer: nr,
      liftPointer: rt,
      drawsOverlays: Ie,
      getView: on,
      setView: an,
      getMapViewport: Ni,
      trackMouse: B,
      onmousedown: et,
      onmousemove: ze,
      onmouseup: St,
      onkeydown: Rt,
      onkeyup: ln,
      onwheel: Un,
      setTileSet: Fn,
      setTileLayer: hn,
      refocusCanvas: m
    }, En = jv();
    let Nr;
    return tn(En, (F) => c = F, () => c), de((F) => Nr = Tt(En, "", Nr, F), [
      () => ({
        cursor: a(L) ? "none" : Mm(Ot.activeToolId, a(g), a(le))
      })
    ]), re("mousedown", En, et), re("mousemove", En, ze), re("mouseup", En, St), re("keydown", En, Rt), re("keyup", En, ln), wn("mouseleave", En, () => {
      a(g) || (y = false, T = false, x = null, Ot.setHoverTile(null), Ze());
    }), re("contextmenu", En, (F) => F.preventDefault()), V(n, En), Pt(Ui);
  }
  sn([
    "mousedown",
    "mousemove",
    "mouseup",
    "keydown",
    "keyup",
    "contextmenu"
  ]);
  const Za = "micropolis-tools-shown", Qa = "micropolis-tools-width", Er = 110, nd = 360;
  function Gv() {
    var _a2;
    try {
      return ((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Za)) !== "0";
    } catch {
      return true;
    }
  }
  function Xv() {
    var _a2;
    try {
      const n = Number((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Qa));
      return Number.isFinite(n) && n > 0 ? Math.max(Er, Math.min(nd, n)) : null;
    } catch {
      return null;
    }
  }
  const Jt = It({
    shown: Gv(),
    width: Xv()
  });
  function hi(n) {
    Jt.width = n === null ? null : Math.round(Math.max(Er, Math.min(nd, n)));
    try {
      Jt.width === null ? localStorage.removeItem(Qa) : localStorage.setItem(Qa, String(Jt.width));
    } catch {
    }
  }
  function Xs() {
    Jt.shown = !Jt.shown;
    try {
      Jt.shown ? localStorage.removeItem(Za) : localStorage.setItem(Za, "0");
    } catch {
    }
  }
  let rd = null;
  function Bc(n) {
    rd = n;
  }
  function $c(n, e) {
    rd == null ? void 0 : rd(n, e);
  }
  var Kv = Q('<span class="ghost svelte-1r4g0cb" aria-hidden="true"> </span>'), Jv = Q('<span class="afterimage svelte-1r4g0cb" data-part="afterimage"><!> <span class="now svelte-1r4g0cb"> </span></span>');
  function el(n, e) {
    At(e, true);
    let t = Ct(e, "ghosts", 19, () => []), r = Ct(e, "linger", 3, 240), i = G(It([])), o = G(0), c = null, u = 0;
    wt(() => {
      const S = e.value, k = t();
      if (c !== null && c !== S) {
        const y = performance.now(), T = [
          c,
          ...k
        ].filter((A) => A !== S), L = or(() => a(i).filter((A) => y - A.at < r()));
        C(i, [
          ...L,
          ...T.map((A) => ({
            text: A,
            at: y,
            id: u++
          }))
        ], true);
      }
      c = S;
    }), wt(() => {
      if (!a(i).length) return;
      let S = requestAnimationFrame(function k(y) {
        C(o, y, true), a(i).some((T) => y - T.at < r()) ? S = requestAnimationFrame(k) : C(i, [], true);
      });
      return () => cancelAnimationFrame(S);
    });
    const h = (S) => Math.max(0, 1 - (a(o) - S.at) / r());
    var f = Jv(), w = M(f);
    yt(w, 17, () => a(i), (S) => S.id, (S, k) => {
      var y = Kv();
      let T;
      var L = M(y, true);
      E(y), de((A) => {
        T = Tt(y, "", T, A), se(L, a(k).text);
      }, [
        () => ({
          "--fade": h(a(k))
        })
      ]), V(S, y);
    });
    var v = I(w, 2), g = M(v, true);
    E(v), E(f), de(() => se(g, e.value)), V(n, f), Pt();
  }
  var Zv = Q('<span class="date svelte-12d2vi7" data-part="date"><!> <!></span>');
  function Qv(n, e) {
    At(e, true);
    let t = Ct(e, "monthNames", 3, om), r = Ct(e, "linger", 3, 240), i = null;
    const o = oe(() => {
      const w = {
        month: e.month,
        year: e.year
      }, v = i ? am(i, w) : {
        months: [],
        years: []
      };
      return i = w, v;
    }), c = (w) => t()[(w % 12 + 12) % 12] ?? "";
    var u = Zv(), h = M(u);
    {
      let w = oe(() => c(e.month)), v = oe(() => a(o).months.map(c));
      el(h, {
        get value() {
          return a(w);
        },
        get ghosts() {
          return a(v);
        },
        get linger() {
          return r();
        }
      });
    }
    var f = I(h, 2);
    {
      let w = oe(() => String(e.year)), v = oe(() => a(o).years.map(String));
      el(f, {
        get value() {
          return a(w);
        },
        get ghosts() {
          return a(v);
        },
        get linger() {
          return r();
        }
      });
    }
    E(u), V(n, u), Pt();
  }
  var ey = Q('<div class="gauge svelte-14mg002" role="meter"><div class="track svelte-14mg002"><div class="bar svelte-14mg002"></div> <div class="zero svelte-14mg002"></div></div> <span class="key svelte-14mg002"> </span></div>'), ty = Q('<div data-panel-body="demand"></div>');
  function id(n, e) {
    At(e, true);
    let t = Ct(e, "compact", 3, false);
    const r = oe(() => {
      var _a2, _b2;
      X.demandR, X.demandC, X.demandI, X.cityTime;
      const u = ((_b2 = (_a2 = X.attachedSimulator) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.getDemands()) ?? {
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
    var i = ty();
    let o;
    yt(i, 21, () => a(r), (c) => c.key, (c, u) => {
      var h = ey();
      me(h, "aria-valuemin", -100), me(h, "aria-valuemax", 100);
      var f = M(h), w = M(f);
      let v;
      Tn(2), E(f);
      var g = I(f, 2), S = M(g, true);
      E(g), E(h), de((k, y) => {
        me(h, "aria-label", `${a(u).name ?? ""} demand`), me(h, "aria-valuenow", k), v = Tt(w, "", v, y), se(S, a(u).key);
      }, [
        () => Math.round(a(u).value * 100),
        () => ({
          background: a(u).colour,
          height: `${Math.abs(a(u).value) * 50}%`,
          bottom: a(u).value >= 0 ? "50%" : `${50 - Math.abs(a(u).value) * 50}%`
        })
      ]), V(c, h);
    }), E(i), de(() => o = lt(i, 1, "demand svelte-14mg002", null, o, {
      compact: t()
    })), V(n, i), Pt();
  }
  const vo = It({
    open: false
  });
  function sd() {
    vo.open = !vo.open;
  }
  const xn = It({
    text: "",
    x: 0,
    y: 0,
    below: 0
  });
  function Hi() {
    xn.text = "";
  }
  function hr(n, e) {
    let t = e;
    const r = () => {
      const i = n.getBoundingClientRect();
      xn.text = t, xn.x = i.left + i.width / 2, xn.y = i.bottom + 6, xn.below = i.top;
    };
    return n.addEventListener("pointerenter", r), n.addEventListener("pointerleave", Hi), n.addEventListener("pointerdown", Hi), {
      update(i) {
        t = i, xn.text && r();
      },
      destroy() {
        n.removeEventListener("pointerenter", r), n.removeEventListener("pointerleave", Hi), n.removeEventListener("pointerdown", Hi), Hi();
      }
    };
  }
  const od = [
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
    "about"
  ], ny = (n) => typeof n == "string" && od.includes(n), ad = "micropolis-stack", pi = 220, ry = 640;
  function tl() {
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
          panel: "about",
          open: false
        }
      ]
    };
  }
  function ld(n) {
    const e = tl();
    if (!n || typeof n != "object") return e;
    const t = n;
    if (t.format !== "micropolis-stack") return e;
    const r = /* @__PURE__ */ new Set(), i = [];
    for (const o of Array.isArray(t.entries) ? t.entries : []) {
      if (!o || !ny(o.panel) || r.has(o.panel)) continue;
      r.add(o.panel);
      const c = typeof o.height == "number" ? fd(o.height) : void 0;
      i.push(c === void 0 ? {
        panel: o.panel,
        open: !!o.open
      } : {
        panel: o.panel,
        open: !!o.open,
        height: c
      });
    }
    for (const o of od) r.has(o) || i.push({
      panel: o,
      open: false
    });
    return {
      ...e,
      name: typeof t.name == "string" ? t.name : e.name,
      shown: typeof t.shown == "boolean" ? t.shown : e.shown,
      width: typeof t.width == "number" ? cd(t.width) : e.width,
      entries: i
    };
  }
  const cd = (n) => Math.round(Math.max(pi, Math.min(ry, n))), ud = 40, dd = 2e3, fd = (n) => Math.round(Math.max(ud, Math.min(dd, n)));
  function iy() {
    var _a2;
    try {
      const n = (_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(ad);
      return n ? ld(JSON.parse(n)) : tl();
    } catch {
      return tl();
    }
  }
  const ut = It(iy()), yo = It({
    panel: null,
    at: 0
  });
  function ti() {
    var _a2;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem(ad, JSON.stringify(ut));
    } catch {
    }
  }
  function Ml(n) {
    return ut.entries.find((e) => e.panel === n);
  }
  function cs(n, e) {
    const t = Ml(n);
    t && (t.open = e, ti());
  }
  function ya(n) {
    const e = Ml(n);
    e && cs(n, !e.open);
  }
  function nl(n, e) {
    const t = ut.entries.findIndex((r) => r.panel === n);
    if (t < 0) return -1;
    for (let r = t + e; r >= 0 && r < ut.entries.length; r += e) if (ut.entries[r].open) return r;
    return -1;
  }
  function Wc(n, e) {
    const t = ut.entries.findIndex((o) => o.panel === n), r = nl(n, e);
    if (t < 0 || r < 0) return;
    const [i] = ut.entries.splice(t, 1);
    ut.entries.splice(r, 0, i), ti();
  }
  function qr(n, e) {
    const t = Ml(n);
    t && (e === null ? delete t.height : t.height = fd(e), ti());
  }
  function zc(n, e) {
    const t = ut.entries.findIndex((i) => i.panel === n);
    if (t < 0) return;
    const [r] = ut.entries.splice(t, 1);
    e === "top" ? ut.entries.unshift(r) : ut.entries.push(r), ti();
  }
  function Ks(n) {
    ut.shown = n, ti();
  }
  function Us(n) {
    ut.width = cd(n), ti();
  }
  function Ai(n) {
    ut.shown = true, cs(n, true), yo.panel = n, yo.at = Date.now();
  }
  let rl = null;
  function Hc(n) {
    rl = n;
  }
  let Yr = null;
  const Vc = () => JSON.stringify({
    shown: ut.shown,
    entries: ut.entries
  });
  function sy(n, e) {
    if (Yr && Yr.key === n && Yr.after === Vc()) {
      const o = Yr;
      if (Yr = null, !o.shown) Ks(false);
      else if (o.opened.length) for (const c of o.opened) cs(c, false);
      else rl == null ? void 0 : rl.set(o.scroll);
      return;
    }
    const t = ut.shown, r = (rl == null ? void 0 : rl.get()) ?? 0, i = e.filter((o) => {
      var _a2;
      return !((_a2 = ut.entries.find((c) => c.panel === o)) == null ? void 0 : _a2.open);
    });
    for (const o of e) Ai(o);
    Yr = {
      key: n,
      shown: t,
      opened: i,
      scroll: r,
      after: Vc()
    };
  }
  function oy() {
    Yr = null;
  }
  const ay = () => JSON.stringify(ut, null, 2);
  function ly(n) {
    const e = ld(JSON.parse(n));
    Object.assign(ut, e), ti();
  }
  const hd = [
    "road",
    "police",
    "fire"
  ], cy = {
    road: 0,
    police: 1,
    fire: 2
  }, uy = {
    road: "Transportation",
    police: "Police",
    fire: "Fire"
  };
  let Zr = null, br = G(false), ps = G(0);
  function ms() {
    var _a2;
    return ((_a2 = X.attachedSimulator) == null ? void 0 : _a2.micropolis) ?? null;
  }
  function dy() {
    X.budgetRevision, X.totalFunds, X.cityTax;
    const n = ms(), e = (h) => {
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
    }, t = e("road"), r = e("police"), i = e("fire"), o = n ? Number(n.taxFund) : 0, c = n ? Number(n.totalFunds) : 0, u = o - t.granted - r.granted - i.granted;
    return {
      tax: (n == null ? void 0 : n.cityTax) ?? 0,
      road: t,
      police: r,
      fire: i,
      collected: o,
      cashFlow: u,
      previous: c - (a(br) ? u : 0),
      current: c,
      auto: (n == null ? void 0 : n.autoBudget) ?? true,
      waiting: a(br)
    };
  }
  function Cl(n) {
    ms() && (X.poke.setCityTax(Math.max(0, Math.min(20, Math.round(n)))), Nt(ps));
  }
  function pd(n, e) {
    const t = ms();
    t && (t.setFundingPercent(cy[n], Math.max(0, Math.min(1, e))), Nt(ps));
  }
  function fy(n) {
    ms() && (X.poke.setAutoBudget(n), Nt(ps));
  }
  function hy() {
    const n = X.attachedSimulator;
    n && Zr && !Zr.wasPaused && n.setPaused(false), X.syncFromEngine();
  }
  function md() {
    a(br) && (C(br, false), X.clearBudgetModalRequest(), hy(), Zr = null, Nt(ps));
  }
  function py() {
    if (!(!a(br) || !Zr)) {
      Cl(Zr.tax);
      for (const n of hd) pd(n, Zr.percents[n]);
      md();
    }
  }
  function my() {
    const n = ms(), e = X.attachedSimulator;
    !n || !e || (a(br) || (Zr = {
      tax: n.cityTax,
      percents: {
        road: n.roadPercent,
        police: n.policePercent,
        fire: n.firePercent
      },
      wasPaused: e.paused
    }), C(br, true), queueMicrotask(() => {
      a(br) && (e.setPaused(true), X.syncFromEngine());
    }), Nt(ps));
  }
  function gy() {
    return X.registerBudgetWait(my), () => X.registerBudgetWait(null);
  }
  function vy() {
    return a(br);
  }
  var yy = Q('<div class="scrub svelte-15fxgtu" role="group"><div class="scrub-head svelte-15fxgtu"><span> </span><span class="scrub-value svelte-15fxgtu"> </span></div> <input type="range" step="1" class="svelte-15fxgtu"/> <div class="scrub-ends svelte-15fxgtu"><span> </span><span> </span></div></div>'), by = Q('<div class="hud-feedback svelte-15fxgtu"> </div>'), wy = Q('<div data-shake="" aria-live="polite"><div class="hud-row hud-row-primary svelte-15fxgtu"><button type="button" class="hot hud-funds svelte-15fxgtu"><!></button> <span class="hud-date svelte-15fxgtu"><button type="button" class="hot svelte-15fxgtu"><!></button> \xB7 <button type="button" class="hot svelte-15fxgtu"> </button></span></div> <div class="hud-row hud-meta svelte-15fxgtu"><button type="button" class="hot hud-rci svelte-15fxgtu"><!></button> <button type="button" class="hot hud-tax svelte-15fxgtu"> </button> <button type="button"> </button> <button type="button" class="hot hud-help svelte-15fxgtu" aria-label="Keys and help">?</button></div> <!> <!></div>');
  function Sy(n, e) {
    At(e, true);
    const t = oe(() => X.totalFunds), r = oe(() => `${X.cityMonth}/${X.cityYear} \xB7 ${X.cityName || "Micropolis"}`), i = oe(() => X.simPaused ? "Paused" : Ii(X.speedId).label), o = oe(() => `Tax: ${X.cityTax}%`);
    let c = G(null), u = G(null), h = G(false);
    const f = (ee, N) => {
      const K = N == null ? void 0 : N.getBoundingClientRect();
      return !!K && ee.clientX >= K.left && ee.clientX <= K.right && ee.clientY >= K.top && ee.clientY <= K.bottom;
    };
    wt(() => {
      const ee = (N) => {
        C(h, f(N, a(c)) || a(g) !== null, true);
      };
      return addEventListener("pointermove", ee, {
        passive: true
      }), () => removeEventListener("pointermove", ee);
    });
    const w = (...ee) => sy(`hud-${ee.join("+")}`, ee), v = 240;
    let g = G(null);
    const S = (ee) => ee === "tax" ? {
      min: 0,
      max: 20
    } : {
      min: 0,
      max: Zn.length - 1
    }, k = (ee) => ee === "tax" ? X.cityTax : Math.max(0, Zn.findIndex((N) => N.id === X.speedId));
    function y(ee, N) {
      if (ee === "tax") N !== X.cityTax && Cl(N);
      else {
        const K = Zn[N];
        K && K.id !== X.speedId && Bt.dispatch(`sim.speed.${K.id}`, {
          source: "panel"
        });
      }
    }
    const T = oe(() => a(g) ? k(a(g).kind) : 0), L = oe(() => {
      var _a2;
      return a(g) ? a(g).kind === "tax" ? `${a(T)}%` : ((_a2 = Zn[a(T)]) == null ? void 0 : _a2.label) ?? "" : "";
    });
    function A(ee, N) {
      if (ee.button !== 0) return;
      ee.preventDefault();
      const K = ee.currentTarget;
      K.setPointerCapture(ee.pointerId);
      const { min: te, max: De } = S(N), Me = k(N), it = K.getBoundingClientRect(), Y = Math.max(4, Math.min(innerWidth - v - 4, ee.clientX - (Me - te) / (De - te) * v));
      C(g, {
        kind: N,
        left: Y,
        top: it.bottom + 6,
        startX: ee.clientX,
        start: Me,
        dragging: true,
        moved: false
      }, true);
    }
    function $(ee) {
      var _a2;
      if (!((_a2 = a(g)) == null ? void 0 : _a2.dragging)) return;
      const { min: N, max: K } = S(a(g).kind);
      Math.abs(ee.clientX - a(g).startX) > 3 && (a(g).moved = true);
      const te = Math.max(N, Math.min(K, Math.round(a(g).start + (ee.clientX - a(g).startX) / v * (K - N))));
      y(a(g).kind, te);
    }
    function x() {
      if (!a(g)) return;
      const { kind: ee, moved: N } = a(g);
      C(g, null), N || w(ee === "tax" ? "budget" : "speed");
    }
    function R(ee) {
      var _a2;
      !a(g) || a(g).dragging || ((_a2 = ee.target) == null ? void 0 : _a2.closest(".scrub, .hud-tax, .hud-speed")) || C(g, null);
    }
    function O(ee) {
      if (!a(g)) return;
      if (ee.key === "Escape") {
        C(g, null);
        return;
      }
      const N = ee.key === "ArrowRight" || ee.key === "ArrowUp" ? 1 : ee.key === "ArrowLeft" || ee.key === "ArrowDown" ? -1 : 0;
      if (!N) return;
      ee.preventDefault(), ee.stopPropagation();
      const { min: K, max: te } = S(a(g).kind);
      y(a(g).kind, Math.max(K, Math.min(te, k(a(g).kind) + N)));
    }
    var z = wy();
    wn("pointerdown", Lr, R), wn("keydown", Lr, O, true);
    let W;
    var le = M(z), pe = M(le), Se = M(pe);
    {
      let ee = oe(() => `$${a(t).toLocaleString()}`);
      el(Se, {
        get value() {
          return a(ee);
        }
      });
    }
    E(pe), fr(pe, (ee, N) => hr == null ? void 0 : hr(ee, N), () => "Money: click to see the Budget; click again to put it away");
    var Z = I(pe, 2), ce = M(Z), Ee = M(ce);
    Qv(Ee, {
      get month() {
        return X.cityMonth;
      },
      get year() {
        return X.cityYear;
      }
    }), E(ce), fr(ce, (ee, N) => hr == null ? void 0 : hr(ee, N), () => "The date: click to see the Graphs; click again to put them away");
    var ge = I(ce, 2), Be = M(ge, true);
    E(ge), fr(ge, (ee, N) => hr == null ? void 0 : hr(ee, N), () => "The city: click to see how it is doing, its Evaluation; click again to put it away"), E(Z), E(le);
    var we = I(le, 2), Ae = M(we), Re = M(Ae);
    id(Re, {
      compact: true
    }), E(Ae), fr(Ae, (ee, N) => hr == null ? void 0 : hr(ee, N), () => "Demand for residential, commercial and industrial zones: click to see the Demand panel");
    var ue = I(Ae, 2), fe = M(ue, true);
    E(ue), fr(ue, (ee, N) => hr == null ? void 0 : hr(ee, N), () => "Tax: press and drag right for higher, left for lower. Click to see the Budget; click again to put it away");
    var H = I(ue, 2);
    let ye;
    var Fe = M(H, true);
    E(H), fr(H, (ee, N) => hr == null ? void 0 : hr(ee, N), () => "Speed: press and drag right for faster, left for slower. Click to see the Speed panel; click again to put it away");
    var Te = I(H, 2);
    tn(Te, (ee) => C(u, ee), () => a(u)), fr(Te, (ee, N) => hr == null ? void 0 : hr(ee, N), () => "Keys and help (or press ?)"), E(we);
    var J = I(we, 2);
    {
      var Pe = (ee) => {
        const N = oe(() => S(a(g).kind));
        var K = yy();
        let te;
        var De = M(K), Me = M(De), it = M(Me, true);
        E(Me);
        var Y = I(Me), ae = M(Y, true);
        E(Y), E(De);
        var j = I(De, 2);
        Qt(j);
        var He = I(j, 2), Je = M(He), qe = M(Je, true);
        E(Je);
        var st = I(Je), dt = M(st, true);
        E(st), E(He), E(K), de(() => {
          me(K, "aria-label", a(g).kind === "tax" ? "Tax rate" : "Speed"), te = Tt(K, "", te, {
            left: `${a(g).left ?? ""}px`,
            top: `${a(g).top ?? ""}px`,
            width: "240px"
          }), se(it, a(g).kind === "tax" ? "Tax" : "Speed"), se(ae, a(L)), me(j, "min", a(N).min), me(j, "max", a(N).max), Or(j, a(T)), me(j, "aria-label", a(g).kind === "tax" ? "Tax rate" : "Speed"), se(qe, a(g).kind === "tax" ? "lower" : "slower"), se(dt, a(g).kind === "tax" ? "higher" : "faster");
        }), re("input", j, (q) => a(g) && y(a(g).kind, Number(q.currentTarget.value))), V(ee, K);
      };
      Ce(J, (ee) => {
        a(g) && ee(Pe);
      });
    }
    var he = I(J, 2);
    {
      var Qe = (ee) => {
        var N = by(), K = M(N, true);
        E(N), de(() => se(K, Ot.lastToolFeedback)), V(ee, N);
      };
      Ce(he, (ee) => {
        Ot.lastToolFeedback && ee(Qe);
      });
    }
    E(z), tn(z, (ee) => C(c, ee), () => a(c)), de(() => {
      W = lt(z, 1, "game-hud svelte-15fxgtu", null, W, {
        "beside-toggle": !Jt.shown,
        "see-through": a(h)
      }), me(Z, "title", a(r)), se(Be, X.cityName || "Micropolis"), se(fe, a(o)), ye = lt(H, 1, "hot hud-speed svelte-15fxgtu", null, ye, {
        paused: X.simPaused
      }), se(Fe, a(i));
    }), re("click", pe, () => w("budget")), re("click", ce, () => w("graph")), re("click", ge, () => w("evaluation")), re("click", Ae, () => w("demand")), re("pointerdown", ue, (ee) => A(ee, "tax")), re("pointermove", ue, $), re("pointerup", ue, x), wn("pointercancel", ue, x), re("pointerdown", H, (ee) => A(ee, "speed")), re("pointermove", H, $), re("pointerup", H, x), wn("pointercancel", H, x), re("click", Te, function(...ee) {
      sd == null ? void 0 : sd.apply(this, ee);
    }), V(n, z), Pt();
  }
  sn([
    "click",
    "pointerdown",
    "pointermove",
    "pointerup",
    "input"
  ]);
  const _y = [
    {
      title: "Tools",
      rows: _l.flatMap((n) => n.tools.filter((e) => e.shortcut).map((e) => ({
        keys: e.shortcut,
        action: $u(e)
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
  var ky = Q('<div class="help-row svelte-11f9ikf"><dt class="svelte-11f9ikf"><kbd class="svelte-11f9ikf"> </kbd></dt> <dd class="svelte-11f9ikf"> </dd></div>'), xy = Q('<section class="help-section svelte-11f9ikf"><h3 class="svelte-11f9ikf"> </h3> <dl class="help-list svelte-11f9ikf"></dl></section>'), Ty = Q('<div class="help-backdrop svelte-11f9ikf" role="presentation"></div> <div class="help-modal svelte-11f9ikf" role="dialog" aria-labelledby="help-title" aria-modal="true"><header class="help-header svelte-11f9ikf"><h2 id="help-title" class="svelte-11f9ikf">Keyboard shortcuts</h2> <button type="button" class="help-close svelte-11f9ikf" aria-label="Close help">\xD7</button></header> <div class="help-body svelte-11f9ikf"></div> <section class="help-section help-more svelte-11f9ikf"><h3 class="svelte-11f9ikf">Read more</h3> <ul class="svelte-11f9ikf"><li><a href="/guide.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Playing Micropolis</a>: this screen, its panels and keys</li> <li><a href="/manual/tutorial.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Tutorial</a>: build a city step by step</li> <li><a href="/manual/reference.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Reference</a>: every tool, window and menu</li> <li><a href="/manual/inside.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Inside the simulator</a>: how the city works</li> <li><a href="/manual/index.html" target="_blank" rel="noopener" class="svelte-11f9ikf">The whole manual</a></li> <li><a href="/about.html" target="_blank" rel="noopener" class="svelte-11f9ikf">About Micropolis</a></li></ul></section> <p class="help-footer svelte-11f9ikf">Micropolis in WebAssembly \u2014 classic SimCity lineage, ported by Don Hopkins. <a href="https://github.com/SimHacker/MicropolisCore" target="_blank" rel="noopener noreferrer" class="svelte-11f9ikf">GitHub</a></p></div>', 1);
  function Ey(n, e) {
    At(e, true);
    const t = oe(() => vo.open);
    function r() {
      vo.open = false;
    }
    const i = sd;
    function o(f) {
      return f.key === "?" || f.key === "/" && f.shiftKey;
    }
    Fr(() => {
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
    var c = On(), u = bt(c);
    {
      var h = (f) => {
        var w = Ty(), v = bt(w), g = I(v, 2), S = M(g), k = I(M(S), 2);
        E(S);
        var y = I(S, 2);
        yt(y, 21, () => _y, (T) => T.title, (T, L) => {
          var A = xy(), $ = M(A), x = M($, true);
          E($);
          var R = I($, 2);
          yt(R, 21, () => a(L).rows, (O) => O.keys + O.action, (O, z) => {
            var W = ky(), le = M(W), pe = M(le), Se = M(pe, true);
            E(pe), E(le);
            var Z = I(le, 2), ce = M(Z, true);
            E(Z), E(W), de(() => {
              se(Se, a(z).keys), se(ce, a(z).action);
            }), V(O, W);
          }), E(R), E(A), de(() => se(x, a(L).title)), V(T, A);
        }), E(y), Tn(4), E(g), re("click", v, r), re("click", k, r), V(f, w);
      };
      Ce(u, (f) => {
        a(t) && f(h);
      });
    }
    V(n, c), Pt();
  }
  sn([
    "click"
  ]);
  const bn = "center", Ln = (n) => (n % 360 + 360) % 360, Il = (n, e) => Ln(Math.atan2(n, -e) * 180 / Math.PI), gd = (n) => {
    const e = n * Math.PI / 180;
    return {
      x: Math.sin(e),
      y: -Math.cos(e)
    };
  }, Gr = (n, e) => {
    const t = Math.abs(Ln(n) - Ln(e));
    return t > 180 ? 360 - t : t;
  }, il = 1e-9, vd = (n, e) => n.subtend >= 360 || Gr(e, n.direction) <= n.subtend / 2 + il, yd = (n, e) => e.inner ?? n.center.radius, Ay = (n, e, t) => t >= yd(n, e) && (e.outer == null || t < e.outer);
  function Py(n, e, t) {
    const r = Math.hypot(e, t);
    if (r < n.center.radius) return n.center.target ? bn : null;
    const i = Il(e, t);
    let o = null;
    for (const c of n.slices) c.enabled === false || !Ay(n, c, r) || !vd(c, i) || (!o || Gr(i, c.direction) < Gr(i, o.direction) - il || Math.abs(Gr(i, c.direction) - Gr(i, o.direction)) <= il && (c.ring ?? 0) < (o.ring ?? 0)) && (o = c);
    return (o == null ? void 0 : o.id) ?? null;
  }
  function Yc(n, e, t) {
    for (let r = n.length - 1; r >= 0; r--) {
      const i = n[r];
      if (e >= i.x && e < i.x + i.w && t >= i.y && t < i.y + i.h) return i.id;
    }
    return null;
  }
  function sl(n, e, t) {
    const r = n.slices.filter((c) => c.enabled !== false);
    if (!r.length) return null;
    const i = Math.min(...r.map((c) => c.ring ?? 0));
    let o = null;
    for (const c of r) (c.ring ?? 0) !== i || !vd(c, e) || (!o || Gr(e, c.direction) < Gr(e, o.direction)) && (o = c);
    return (o == null ? void 0 : o.id) ?? null;
  }
  function jc(n, e, t) {
    const r = yd(n, e), i = e.outer ?? t, o = (v) => +v.toFixed(3);
    if (e.subtend >= 360) {
      const v = (g) => `M ${o(g)} 0 A ${o(g)} ${o(g)} 0 1 1 ${o(-g)} 0 A ${o(g)} ${o(g)} 0 1 1 ${o(g)} 0 Z`;
      return r > 0 ? `${v(i)} ${v(r)}` : v(i);
    }
    const c = e.direction - e.subtend / 2, u = e.direction + e.subtend / 2, h = (v, g) => {
      const S = gd(v);
      return `${o(S.x * g)} ${o(S.y * g)}`;
    }, f = e.subtend > 180 ? 1 : 0, w = r > 0 ? `L ${h(u, r)} A ${o(r)} ${o(r)} 0 ${f} 0 ${h(c, r)}` : "L 0 0";
    return `M ${h(c, i)} A ${o(i)} ${o(i)} 0 ${f} 1 ${h(u, i)} ${w} Z`;
  }
  function bd(n) {
    const { count: e, first: t = 0, clockwise: r = true, gap: i = 0, inner: o, outer: c, ring: u } = n;
    if (!(e >= 1)) return [];
    const h = 360 / e, f = n.prefix ?? (u ? `r${u}s` : "s");
    return Array.from({
      length: e
    }, (w, v) => {
      var _a2;
      const g = {
        id: ((_a2 = n.ids) == null ? void 0 : _a2[v]) ?? `${f}${v}`,
        direction: Ln(t + (r ? 1 : -1) * v * h),
        subtend: Math.max(0, h - i)
      };
      return o !== void 0 && (g.inner = o), c !== void 0 && (g.outer = c), u !== void 0 && (g.ring = u), g;
    });
  }
  function My(n, e = {}) {
    const t = [
      ...n
    ].map((o) => ({
      ...o,
      direction: Ln(o.direction)
    })).sort((o, c) => o.direction - c.direction), r = t.length, i = e.gap ?? 0;
    return t.map((o, c) => {
      const u = t[(c + r - 1) % r].direction, h = t[(c + 1) % r].direction, f = r === 1 ? 180 : Ln(o.direction - u) / 2, w = r === 1 ? 180 : Ln(h - o.direction) / 2, v = {
        id: o.id,
        direction: Ln(o.direction + (w - f) / 2),
        subtend: Math.max(0, f + w - i)
      };
      return e.inner !== void 0 && (v.inner = e.inner), e.outer !== void 0 && (v.outer = e.outer), e.ring !== void 0 && (v.ring = e.ring), v;
    });
  }
  const ba = 10;
  function Cy(n, e, t = false, r = {}) {
    const i = Ln(n), o = gd(i), c = i <= ba || i >= 360 - ba, u = Math.abs(i - 180) <= ba;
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
    if (u) return {
      ...h,
      anchor: "middle",
      baseline: "hanging",
      justify: "top",
      flow: "down"
    };
    const f = i < 180, w = Math.abs(i - 90) <= 22.5 || Math.abs(i - 270) <= 22.5, v = i < 90 || i > 270, g = r.justify === "away" ? w ? "middle" : v ? "bottom" : "top" : "first", S = r.flow === "away" ? f ? "right" : "left" : g === "bottom" ? "up" : "down";
    return {
      ...h,
      anchor: f ? "start" : "end",
      baseline: "middle",
      justify: g,
      flow: S
    };
  }
  function Iy(n, e, t = {}) {
    if (!n.length) return bd({
      ...t,
      count: e.length,
      ids: e
    });
    const r = [
      ...n
    ].map((k) => ({
      ...k,
      direction: Ln(k.direction)
    })).sort((k, y) => k.direction - y.direction), i = r.map((k, y) => {
      const T = r[(y + 1) % r.length], L = r.length === 1 ? 360 : Ln(T.direction - k.direction) || 360;
      return {
        from: k.direction,
        size: L,
        count: 0,
        share: 0
      };
    }), o = i.reduce((k, y) => k + y.size, 0);
    for (const k of i) k.share = e.length * k.size / o, k.count = Math.floor(k.share);
    let c = e.length - i.reduce((k, y) => k + y.count, 0);
    for (const k of [
      ...i
    ].sort((y, T) => T.share - T.count - (y.share - y.count))) {
      if (c-- <= 0) break;
      k.count++;
    }
    const u = r.map((k) => ({
      ...k,
      pinned: true
    }));
    let h = 0;
    for (const k of i) for (let y = 1; y <= k.count; y++) u.push({
      id: e[h++],
      direction: Ln(k.from + k.size * y / (k.count + 1)),
      pinned: false
    });
    u.sort((k, y) => k.direction - y.direction);
    const f = u.length;
    if (f === 1) return My(u, t);
    const w = (k) => Ln(u[(k + 1) % f].direction - u[k].direction) || 360, v = u.map((k, y) => w(y) / 2), g = u.map((k, y) => w((y + f - 1) % f) / 2);
    u.forEach((k, y) => {
      if (!k.pinned) return;
      const T = Math.min(g[y], v[y]);
      g[y] = v[y] = T, v[(y + f - 1) % f] = w((y + f - 1) % f) - T, g[(y + 1) % f] = w(y) - T;
    });
    const S = t.gap ?? 0;
    return u.map((k, y) => {
      const T = k.direction - g[y], L = k.direction + v[y], A = {
        id: k.id,
        direction: Ln((T + L) / 2),
        subtend: Math.max(0, L - T - S)
      };
      return t.inner !== void 0 && (A.inner = t.inner), t.outer !== void 0 && (A.outer = t.outer), t.ring !== void 0 && (A.ring = t.ring), A;
    });
  }
  const Ry = 12;
  function Qr(n, e = []) {
    const t = n.count ?? e.length, r = n.evenify === false ? 0 : n.evenify === true || n.evenify === void 0 ? Ry : n.evenify, i = t % 2 === 1 && t + 1 <= r ? t + 1 : t, o = bd({
      ...n,
      count: i
    }), c = {};
    return o.forEach((u, h) => {
      const f = e[h];
      f && (c[u.id] = f);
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
  const qc = (n) => !!n && n.kind !== "linear";
  function In(n, e) {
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
  const Qi = "back";
  function Ly(n, e, t = "Back") {
    if (n.keepShape) return n;
    const r = n.shape.slices.map((u) => n.items[u.id]).filter((u) => !!u), i = r.map((u, h) => `i${h}`), o = Iy([
      {
        id: Qi,
        direction: e + 180
      }
    ], i), c = {
      [Qi]: {
        label: t,
        action: Qi
      }
    };
    return r.forEach((u, h) => c[i[h]] = u), {
      ...n,
      shape: {
        ...n.shape,
        slices: o
      },
      items: c
    };
  }
  const Gc = {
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
  function Xc(n) {
    return n ? Object.keys(Gc).filter((e) => n[e]).map((e) => `${Gc[e]}:${n[e]}`).join(";") : "";
  }
  const Oy = {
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
  class Fy {
    constructor(e, t = {}) {
      this.pie = e, this.phase = "closed", this.current = null, this.targets = [], this.x = 0, this.y = 0, this.movedAt = 0, this.furthest = 0, this.sx = 0, this.sy = 0, this.visible = false, this.restX = 0, this.restY = 0, this.nudged = 0, this.policy = {
        ...Oy,
        ...t
      };
    }
    get open() {
      return this.phase !== "closed";
    }
    get pulled() {
      var _a2, _b2;
      const e = this.current;
      if (e === null || e === bn) return 0;
      const t = (_a2 = In(this.pie, e)) == null ? void 0 : _a2.pull;
      if (!t) return 1;
      const i = (((_b2 = this.pie.shape.slices.find((w) => w.id === e.split(".")[0])) == null ? void 0 : _b2.direction) ?? 0) * Math.PI / 180, o = (w, v) => w * Math.sin(i) - v * Math.cos(i), c = t.most ?? 1 / 0, [u, h] = [
        this.pullFrom(e),
        this.pie.shape.center.radius
      ], f = this.visible && Math.hypot(this.x, this.y) >= h ? o(this.x, this.y) - u : 0;
      return t.smooth ? Math.min(c, Math.max(0, 1 + f / (f > 0 ? t.step : Math.max(1, u - h)) + this.nudged / 10)) : Math.min(c, Math.max(1, 1 + Math.max(0, Math.floor(f / t.step)) + this.nudged));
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
      this.phase = "pressed", this.movedAt = e, this.visible = false, this.nudged = 0, this.x = this.y = this.sx = this.sy = this.furthest = this.restX = this.restY = 0, this.current = this.pie.shape.center.target && !this.pie.linear ? bn : null, this.pie.linear && (this.visible = true), this.clock(e);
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
      this.current = sl(this.pie.shape, e) ?? this.current, this.current !== r && (this.nudged = 0), this.visible = true, this.clock(t);
    }
    choices() {
      var _a2, _b2;
      const e = this.pie.shape.center.target ? [
        bn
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
      if (this.pie.linear) return Yc(this.targets, this.x, this.y);
      const e = this.pie.shape, t = () => Math.hypot(this.sx, this.sy) >= this.policy.minMotion ? sl(e, Il(this.sx, this.sy)) : this.current;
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
      return Yc(this.targets, this.x, this.y) ?? Py(this.pie.shape, this.x, this.y);
    }
    choosable(e) {
      if (e === null) return false;
      if (e === bn) return !!this.pie.shape.center.target;
      const t = In(this.pie, e);
      return t && t.list && !t.label ? false : t ? !t.disabled && (!(t.readout || t.info) || !!t.submenu) : this.policy.chooseEmpty;
    }
    release(e) {
      if (this.clock(e), this.phase === "closed") return null;
      if (this.phase === "pressed" && this.furthest <= this.policy.clickRadius && (this.current !== bn || !this.policy.clickChoosesCenter) && this.policy.stayOpenOnClick) return this.phase = "clicked", this.visible = true, null;
      const r = this.current;
      return this.readable(r) ? this.stayToRead(r) : (this.close(), this.choosable(r) ? {
        chosen: r
      } : {
        cancelled: true
      });
    }
    readable(e) {
      if (e === null || e === bn) return false;
      const t = In(this.pie, e);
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
  var Dy = Q('<span class="state svelte-aa7qmt" aria-hidden="true"> </span>'), Ny = Q('<span class="mark svelte-aa7qmt" aria-hidden="true"> </span>'), Uy = Q('<span tabindex="-1"><!> <!></span>'), By = er('<circle class="shadow svelte-aa7qmt"></circle>'), $y = er("<path></path>"), Wy = er('<path class="lit svelte-aa7qmt"></path>'), zy = er('<line class="edge svelte-aa7qmt"></line>'), Hy = er("<line></line>"), Vy = er('<line class="notch passed svelte-aa7qmt"></line>'), Yy = Q("<div><!> <!></div>"), jy = Q('<span class="title svelte-aa7qmt"> </span>'), qy = Q("<span> </span>"), Gy = Q('<div role="menu"><svg width="2" height="2" viewBox="-1 -1 2 2" overflow="visible" aria-hidden="true" class="svelte-aa7qmt"><defs><radialGradient gradientUnits="userSpaceOnUse" cx="0" cy="0"><stop offset="0"></stop><stop></stop><stop></stop><stop offset="1" stop-opacity="0"></stop></radialGradient></defs><!><!><!><!><!><!><circle></circle></svg> <!> <!> <!> <span class="spoken svelte-aa7qmt" aria-live="assertive"> </span> <span class="spoken svelte-aa7qmt" aria-live="polite"> </span></div>'), Xy = er('<svg class="virtual-pointer svelte-aa7qmt" width="13" height="20" viewBox="0 0 13 20" aria-hidden="true"><path d="M1 1 L1 16 L5 12 L8 19 L10 18 L7 11 L12 11 Z" fill="#000" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"></path></svg>'), Ky = Q("<!>  <!>", 1);
  function bo(n, e) {
    At(e, true);
    const t = (B, ne = Zo, Ue = Zo, Xe = Zo) => {
      const et = oe(() => ne().radio ? "menuitemradio" : ne().checked !== void 0 ? "menuitemcheckbox" : "menuitem");
      var ze = Uy(), St = M(ze);
      {
        var Rt = (hn) => {
          var m = Dy(), gt = M(m, true);
          E(m), de(() => se(gt, ne().radio ? ne().checked ? "\u25C9" : "\u25CB" : ne().checked ? "\u2611" : "\u2610")), V(hn, m);
        };
        Ce(St, (hn) => {
          a(et) !== "menuitem" && hn(Rt);
        });
      }
      var Zt = I(St, 1, true), ln = I(Zt);
      {
        var Un = (hn) => {
          var m = Ny(), gt = M(m, true);
          E(m), de((lr) => se(gt, lr), [
            () => T(ne())
          ]), V(hn, m);
        }, Fn = oe(() => T(ne()));
        Ce(ln, (hn) => {
          a(Fn) && hn(Un);
        });
      }
      E(ze), de((hn, m) => {
        lt(ze, 1, $r([
          "label",
          {
            entry: Xe(),
            current: a(R) === Ue(),
            off: ne().disabled,
            readout: ne().readout,
            info: ne().info || ne().readout,
            wrap: ne().wrap
          }
        ]), "svelte-aa7qmt"), me(ze, "role", a(et)), me(ze, "aria-checked", a(et) === "menuitem" ? void 0 : !!ne().checked), Tt(ze, hn), me(ze, "aria-disabled", ne().disabled || void 0), me(ze, "aria-haspopup", ne().submenu ? "menu" : void 0), me(ze, "aria-roledescription", ne().info || ne().readout ? "information" : void 0), me(ze, "title", ne().about), me(ze, "data-target", Ue()), se(Zt, m);
      }, [
        () => Xc(ne().colors),
        () => qt(ne(), Ue())
      ]), re("click", ze, () => Sn(Ue())), V(B, ze);
    }, r = {
      pie: "\u{1F967}",
      menu: "\u2630",
      command: ""
    };
    let i = Ct(e, "pressed", 3, true), o = Ct(e, "pinned", 3, false), c = Ct(e, "policy", 19, () => ({})), u = Ct(e, "shadow", 19, () => ({})), h = Ct(e, "lock", 3, false), f = Ct(e, "backSlice", 3, false), w = Ct(e, "title", 3, true), v = Ct(e, "describe", 3, true), g = Ct(e, "edgeSlide", 3, false), S = Ct(e, "marks", 3, r), k = Ct(e, "layout", 19, () => ({})), y = null;
    const T = (B) => {
      if (!S()) return "";
      const ne = {
        ...r,
        ...S()
      };
      return B.submenu ? qc(B.submenu) ? ne.pie : ne.menu : B.info || B.readout || B.disabled ? "" : ne.command;
    };
    let L = G(It([]));
    const A = oe(() => a(L).length ? a(L)[a(L).length - 1].pie : e.pie), $ = oe(() => a(L).length ? a(L)[a(L).length - 1].at : e.at);
    let x = {
      x: 0,
      y: 0
    }, R = G(null), O = G(false), z = G(0), W = G(0), le = 0, pe = G(void 0);
    const Se = oe(() => {
      var _a2;
      return ((_a2 = a(A).labels) == null ? void 0 : _a2.radius) ?? 60;
    }), Z = oe(() => e.radius ?? a(Se) + 44), ce = oe(() => a(A).shape.center.radius), Ee = oe(() => e.edge ?? a(ce) + Math.max(12, (a(Se) - a(ce)) * 0.55)), ge = oe(() => u().radius ?? a(Se) + 64), Be = oe(() => a(ge) + 96), we = oe(() => u().opacity ?? 0.72), Ae = oe(() => a(we) * 0.55), Re = oe(() => a(A).linear ? 4 : 10), ue = oe(() => !!a(A).linear), fe = 96;
    let H = G(It({
      top: -(a(Se) + 24),
      bottom: a(Se) + 24
    }));
    const ye = (B, ne) => {
      const Ue = B * Math.PI / 180;
      return {
        x: +(Math.sin(Ue) * ne).toFixed(3),
        y: +(-Math.cos(Ue) * ne).toFixed(3)
      };
    }, Fe = oe(() => a(A).shape.slices.length < 2 ? [] : a(A).shape.slices.map((B) => B.direction - B.subtend / 2)), Te = oe(() => a(R) && a(R) !== bn ? a(A).shape.slices.find((B) => (B.id === a(R) || a(R).startsWith(`${B.id}.`)) && !!a(A).items[B.id]) : void 0), J = `pie-shadow-${Math.random().toString(36).slice(2, 9)}`, Pe = {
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
    let he = null;
    function Qe(B, ne) {
      he && he.item !== B && ee(), !(!(B == null ? void 0 : B.preview) || B.disabled || (he == null ? void 0 : he.n) === ne) && (he = {
        item: B,
        n: ne
      }, B.preview(ne));
    }
    function ee() {
      var _a2, _b2;
      const B = he;
      he = null, (_b2 = B == null ? void 0 : (_a2 = B.item).preview) == null ? void 0 : _b2.call(_a2, null);
    }
    function N() {
      var _a2;
      if (y) {
        if (C(z, y.pulled, true), y.open) {
          const B = y.current && y.current !== bn ? In(a(A), y.current) : void 0;
          (B == null ? void 0 : B.pull) && C(W, y.pullFrom(y.current), true), Qe(B, a(z));
        }
        y.current !== a(R) && (C(R, y.current, true), (_a2 = e.onhighlight) == null ? void 0 : _a2.call(e, a(R), a(R) ? In(a(A), a(R)) : void 0)), C(O, o() || y.visible, true);
      }
    }
    function K(B, ne = false) {
      var _a2, _b2;
      if (N(), !!B) {
        if ("read" in B) {
          Ie(B.read);
          return;
        }
        if ("cancelled" in B && !ne && a(L).length && (B = {
          chosen: Qi
        }), "chosen" in B) {
          const Ue = B.chosen, Xe = Ue === bn ? void 0 : In(a(A), Ue);
          if ((Xe == null ? void 0 : Xe.preview) && ((he == null ? void 0 : he.item) !== Xe && Qe(Xe, 1), he = null), Ue === Qi && a(L).length) {
            C(L, a(L).slice(0, -1).map((et, ze, St) => ze === St.length - 1 ? {
              ...et,
              at: {
                ...x
              }
            } : et), true), a(L).length || C(te, {
              ...x
            }, true), Ze(false);
            return;
          }
          if (Xe && qc(Xe.submenu)) {
            const et = a(A).shape.slices.find((ze) => ze.id === Ue.split(".")[0]);
            C(L, [
              ...a(L),
              {
                pie: f() ? Ly(Xe.submenu, (et == null ? void 0 : et.direction) ?? 0) : Xe.submenu,
                at: {
                  ...x
                }
              }
            ], true), Ze(false);
            return;
          }
          ct(), C(L, [], true), qe(), (_a2 = e.onchoose) == null ? void 0 : _a2.call(e, Ue, Xe);
          return;
        }
        ct(), C(L, [], true), qe(), (_b2 = e.oncancel) == null ? void 0 : _b2.call(e);
      }
    }
    let te = G(null);
    const De = oe(() => a(te) ?? e.at);
    let Me = G(It({
      x: 0,
      y: 0
    }));
    const it = oe(() => {
      const B = (a(L).length ? a($) : a(De)) ?? e.at;
      return B ? {
        x: B.x + a(Me).x,
        y: B.y + a(Me).y
      } : null;
    });
    let Y = G(null), ae = false, j = false;
    const He = () => typeof document < "u" && !!document.pointerLockElement;
    function Je() {
      var _a2, _b2;
      if (He() || typeof document > "u") return;
      const B = document.documentElement;
      try {
        const ne = (_a2 = B.requestPointerLock) == null ? void 0 : _a2.call(B);
        j = true, (_b2 = ne == null ? void 0 : ne.catch) == null ? void 0 : _b2.call(ne, () => j = false);
      } catch {
        j = false;
      }
    }
    function qe() {
      j && (j = false, typeof document < "u" && document.pointerLockElement === document.documentElement && document.exitPointerLock());
    }
    function st() {
      const B = a(it);
      y && B && He() && C(Y, {
        x: B.x + y.x,
        y: B.y + y.y
      }, true);
    }
    wt(() => (a(it), or(st), document.addEventListener("pointerlockchange", st), () => document.removeEventListener("pointerlockchange", st)));
    function dt(B) {
      x = {
        x: B.clientX,
        y: B.clientY
      };
      const ne = a(it);
      if (B.clientX, B.clientY, !y || !ne) return;
      const Ue = !!document.pointerLockElement;
      Ue ? y.motion(B.movementX, B.movementY, B.timeStamp) : y.pointer(B.clientX - ne.x, B.clientY - ne.y, B.timeStamp), C(Y, Ue ? {
        x: ne.x + y.x,
        y: ne.y + y.y
      } : null, true), N();
    }
    function q(B) {
      !y || o() || (B.preventDefault(), B.stopPropagation());
    }
    function ke() {
      const B = (Xe) => {
        Xe.preventDefault(), Xe.stopPropagation(), ne();
      }, ne = () => {
        window.removeEventListener("click", B, true), clearTimeout(Ue);
      };
      window.addEventListener("click", B, true);
      const Ue = setTimeout(ne, 400);
    }
    function $e(B) {
      !y || o() || (B.preventDefault(), B.stopPropagation(), y.press(B.timeStamp), N());
    }
    function Ye(B) {
      !y || o() || (B.preventDefault(), B.stopPropagation(), ae = false, He() || C(Y, null), K(y.release(B.timeStamp)), y || ke());
    }
    const nt = /* @__PURE__ */ new Set(), pt = {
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
    function xe(B) {
      nt.delete(B.key);
    }
    function Ne(B) {
      var _a2, _b2;
      if (!y) return;
      if (B.key === "Escape") {
        B.preventDefault(), K(y.cancel(), true);
        return;
      }
      if (pt[B.key] && a(ue)) {
        B.preventDefault(), B.stopPropagation(), y.step(B.key === "ArrowDown" || B.key === "ArrowRight" ? 1 : -1, B.timeStamp), N();
        return;
      }
      if (pt[B.key]) {
        B.preventDefault(), B.stopPropagation(), nt.add(B.key);
        let Xe = 0, et = 0;
        for (const ze of nt) Xe += pt[ze][0], et += pt[ze][1];
        (Xe || et) && y.aim(Il(Xe, et), B.timeStamp), N();
        return;
      }
      if (B.key === "Tab") {
        B.preventDefault(), B.stopPropagation(), y.step(B.shiftKey ? -1 : 1, B.timeStamp), N();
        return;
      }
      if (B.key === "Enter" || B.key === " ") {
        B.preventDefault(), B.stopPropagation(), K(y.choose(B.timeStamp), true);
        return;
      }
      if ((B.key === "+" || B.key === "=" || B.key === "-") && a(R) && ((_a2 = In(a(A), a(R))) == null ? void 0 : _a2.pull)) {
        B.preventDefault(), B.stopPropagation(), y.nudge(B.key === "-" ? -1 : 1), N();
        return;
      }
      const ne = Pe[B.code];
      if (ne === void 0) return;
      B.preventDefault();
      const Ue = ne === "center" ? a(A).shape.center.target ? bn : null : sl(a(A).shape, ne);
      Ue && (Ue === bn || a(A).items[Ue] && !((_b2 = a(A).items[Ue]) == null ? void 0 : _b2.disabled)) && K({
        chosen: Ue
      });
    }
    function mt() {
      y && (y.tick(performance.now()), N(), a(O) || (le = requestAnimationFrame(mt)));
    }
    function Ze(B = i()) {
      if (ct(), !e.at) return;
      C(Me, {
        x: 0,
        y: 0
      }, true), C(Y, null), a(L).length || a(te) ? {
        ...x
      } : {
        ...e.at
      }, y = new Fy(a(A), c());
      const ne = performance.now();
      ae = B && !o(), ae && !a(L).length && !a(te) && ({
        ...e.at
      }, h() && Je()), B && !o() ? y.press(ne) : y.openClicked(ne), N(), st(), window.addEventListener("pointermove", dt, true), window.addEventListener("pointerdown", $e, true), window.addEventListener("pointerup", Ye, true), window.addEventListener("keydown", Ne, true), window.addEventListener("keyup", xe, true);
      for (const Ue of [
        "mousedown",
        "mouseup",
        "click",
        "auxclick",
        "contextmenu"
      ]) window.addEventListener(Ue, q, true);
      a(O) || (le = requestAnimationFrame(mt));
    }
    function ct() {
      if (ee(), y = null, C(R, null), C(z, 0), C(O, false), !(typeof window > "u")) {
        cancelAnimationFrame(le), window.removeEventListener("pointermove", dt, true), window.removeEventListener("pointerdown", $e, true), window.removeEventListener("pointerup", Ye, true), window.removeEventListener("keydown", Ne, true), window.removeEventListener("keyup", xe, true);
        for (const B of [
          "mousedown",
          "mouseup",
          "click",
          "auxclick",
          "contextmenu"
        ]) window.removeEventListener(B, q, true);
        nt.clear();
      }
    }
    wt(() => (e.at, e.pie, o(), or(() => {
      C(L, [], true), C(te, null), Ze();
    }), () => or(ct))), yl(() => {
      ct(), qe();
    }), wt(() => {
      if (!a(O) || !a(pe) || !e.at) return;
      const B = a(pe), ne = a(it) ?? e.at, Ue = requestAnimationFrame(() => {
        var _a2;
        if (!y) return;
        const Xe = [
          ...B.querySelectorAll(".group")
        ].map((et) => et.getBoundingClientRect());
        if (Xe.length) {
          const et = a(ue) ? -1 / 0 : a(Ee), ze = Math.round(Math.min(-et, ...Xe.map((Rt) => Rt.top - ne.y))), St = Math.round(Math.max(et, ...Xe.map((Rt) => Rt.bottom - ne.y)));
          (ze !== a(H).top || St !== a(H).bottom) && C(H, {
            top: ze,
            bottom: St
          }, true);
        }
        if (Xe.length && !a(Me).x && !a(Me).y && !Kt && typeof innerWidth == "number") {
          const ze = (_a2 = B.querySelector(".title")) == null ? void 0 : _a2.getBoundingClientRect(), Rt = v() && (!!a(A).note || Object.values(a(A).items).some((gt) => gt == null ? void 0 : gt.about)) ? [
            ...Xe,
            {
              left: ne.x,
              right: ne.x,
              top: ne.y + a(H).bottom + a(Re),
              bottom: ne.y + a(H).bottom + a(Re) + fe
            }
          ] : [
            ...Xe
          ];
          ze && Rt.push({
            left: ne.x - ze.width / 2,
            right: ne.x + ze.width / 2,
            top: ne.y + a(H).top - a(Re) - ze.height,
            bottom: ne.y + a(H).top - a(Re)
          });
          const Zt = Math.min(...Rt.map((gt) => gt.left)), ln = Math.max(...Rt.map((gt) => gt.right)), Un = Math.min(...Rt.map((gt) => gt.top)), Fn = Math.max(...Rt.map((gt) => gt.bottom)), hn = Zt < 4 ? 4 - Zt : ln > innerWidth - 4 ? innerWidth - 4 - ln : 0, m = Un < 4 ? 4 - Un : Fn > innerHeight - 4 ? innerHeight - 4 - Fn : 0;
          if (hn || m) {
            const gt = {
              x: Math.round(hn),
              y: Math.round(m)
            };
            g() ? Ht(gt) : C(Me, gt, true);
            return;
          }
        }
        y.targets = [
          ...B.querySelectorAll("[data-target]")
        ].map((et) => {
          const ze = et.getBoundingClientRect();
          return {
            id: et.dataset.target ?? "",
            x: ze.left - ne.x,
            y: ze.top - ne.y,
            w: ze.width,
            h: ze.height
          };
        });
      });
      return () => cancelAnimationFrame(Ue);
    });
    let Kt = false;
    function Ht(B) {
      Kt = true;
      const ne = performance.now(), Ue = 180, Xe = (et) => {
        const ze = Math.min(1, (et - ne) / Ue), St = 1 - (1 - ze) ** 3;
        C(Me, {
          x: Math.round(B.x * St),
          y: Math.round(B.y * St)
        }, true);
        const Rt = a(it);
        y && Rt && He() && C(Y, {
          x: Rt.x + y.x,
          y: Rt.y + y.y
        }, true), ze < 1 && y ? requestAnimationFrame(Xe) : Kt = false;
      };
      requestAnimationFrame(Xe);
    }
    const qt = (B, ne) => {
      var _a2;
      return ((_a2 = B == null ? void 0 : B.pull) == null ? void 0 : _a2.text) && a(R) === ne && a(z) ? B.pull.text(a(z)) : B == null ? void 0 : B.label;
    }, ot = oe(() => {
      const B = a(R) && a(R) !== bn ? In(a(A), a(R)) : void 0, ne = (B == null ? void 0 : B.pull) && a(A).shape.slices.find((et) => {
        var _a2;
        return et.id === ((_a2 = a(R)) == null ? void 0 : _a2.split(".")[0]);
      });
      if (!(B == null ? void 0 : B.pull) || !ne) return [];
      const { step: Ue, most: Xe = 1 / 0 } = B.pull;
      return Array.from({
        length: Math.max(0, Math.min(Xe, Math.floor(a(z)) + Math.ceil(120 / Ue), 400) - 1)
      }, (et, ze) => {
        const St = ye(ne.direction, a(W) + (ze + 1) * Ue), [Rt, Zt] = [
          ye(ne.direction + 90, 1).x,
          ye(ne.direction + 90, 1).y
        ], ln = (ze + 2) % 10 && Ue < 10 ? 4 : 9;
        return {
          x1: St.x - Rt * ln,
          y1: St.y - Zt * ln,
          x2: St.x + Rt * ln,
          y2: St.y + Zt * ln,
          passed: ze + 2 <= a(z)
        };
      });
    }), Wt = oe(() => {
      var _a2;
      const B = a(R) && a(R) !== bn ? In(a(A), a(R)) : void 0, ne = ((_a2 = B == null ? void 0 : B.pull) == null ? void 0 : _a2.smooth) && a(A).shape.slices.find((Ue) => {
        var _a3;
        return Ue.id === ((_a3 = a(R)) == null ? void 0 : _a3.split(".")[0]);
      });
      return !(B == null ? void 0 : B.pull) || !ne ? null : {
        a: ye(ne.direction, a(ce)),
        b: ye(ne.direction, a(z) <= 1 ? a(ce) + (a(W) - a(ce)) * a(z) : a(W) + (a(z) - 1) * B.pull.step)
      };
    });
    let Gt = G(null), cn = G(0);
    wt(() => {
      a(Xt), a(it), a(Me);
      const B = a(Gt);
      if (!B || typeof innerWidth != "number") return;
      const ne = requestAnimationFrame(() => {
        const Ue = B.getBoundingClientRect(), Xe = 4, et = Ue.left - a(cn), ze = Ue.right - a(cn);
        C(cn, et < Xe ? Xe - et : ze > innerWidth - Xe ? innerWidth - Xe - ze : 0, true);
      });
      return () => cancelAnimationFrame(ne);
    });
    const fn = oe(() => {
      var _a2;
      return a(R) && a(R) !== bn ? ((_a2 = In(a(A), a(R))) == null ? void 0 : _a2.about) ?? "" : "";
    }), Xt = oe(() => a(fn) || (a(R) ? "" : a(A).note ?? ""));
    function Sn(B) {
      var _a2;
      const ne = In(a(A), B);
      !o() || !ne || ne.disabled || ((ne.info || ne.readout) && !ne.submenu ? Ie(B) : (_a2 = e.onchoose) == null ? void 0 : _a2.call(e, B, ne));
    }
    function _n(B) {
      const ne = {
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
      }[B.anchor], Ue = {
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
      }[B.justify], et = B.flow === "up" || B.flow === "down" ? {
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
        translate: `${ne[0]} ${Ue[0]}`,
        origin: `${ne[1]} ${Ue[1]}`,
        align: et
      };
    }
    const nr = (B) => (B ?? "").replace(/\s*\n\s*/g, " "), un = (B) => B ? B.submenu ? ", submenu" : B.info || B.readout ? ", information" : B.disabled ? ", unavailable" : B.radio || B.checked !== void 0 ? B.checked ? ", checked" : ", not checked" : "" : "";
    let rt = G("");
    function Ie(B) {
      var _a2;
      const ne = In(a(A), B), Ue = [
        nr(ne == null ? void 0 : ne.label),
        ne == null ? void 0 : ne.about
      ].filter(Boolean).join(". ");
      C(rt, a(rt) === Ue ? `${Ue} ` : Ue, true), (_a2 = e.onread) == null ? void 0 : _a2.call(e, B, ne);
    }
    var Vt = Ky(), on = bt(Vt);
    {
      var an = (B) => {
        const ne = oe(() => a(it) ?? e.at);
        var Ue = Gy();
        let Xe;
        var et = M(Ue), ze = M(et), St = M(ze), Rt = M(St);
        Tt(Rt, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var Zt = I(Rt);
        Tt(Zt, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var ln = I(Zt);
        Tt(ln, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var Un = I(ln);
        Tt(Un, "", {}, {
          "stop-color": "var(--pie-shadow)"
        }), E(St), E(ze);
        var Fn = I(ze);
        {
          var hn = (Ge) => {
            var Ve = By();
            de(() => {
              me(Ve, "r", a(Be)), me(Ve, "fill", `url(#${J})`);
            }), V(Ge, Ve);
          };
          Ce(Fn, (Ge) => {
            a(ue) || Ge(hn);
          });
        }
        var m = I(Fn);
        {
          var gt = (Ge) => {
            var Ve = On(), vt = bt(Ve);
            yt(vt, 17, () => a(A).shape.slices, (yn) => yn.id, (yn, mn) => {
              const ni = oe(() => a(A).items[a(mn).id]);
              var Bn = $y();
              de((Yn) => {
                var _a2;
                me(Bn, "d", Yn), me(Bn, "data-slot", a(mn).id), lt(Bn, 0, $r([
                  "hit",
                  {
                    off: !a(ni) || a(mn).enabled === false || ((_a2 = a(ni)) == null ? void 0 : _a2.disabled)
                  }
                ]), "svelte-aa7qmt");
              }, [
                () => jc(a(A).shape, a(mn), a(Z))
              ]), re("click", Bn, () => Sn(a(mn).id)), V(yn, Bn);
            }), V(Ge, Ve);
          };
          Ce(m, (Ge) => {
            o() && !a(ue) && Ge(gt);
          });
        }
        var lr = I(m);
        {
          var Ui = (Ge) => {
            var Ve = Wy();
            de((vt) => me(Ve, "d", vt), [
              () => jc(a(A).shape, a(Te), a(Ee))
            ]), V(Ge, Ve);
          };
          Ce(lr, (Ge) => {
            a(Te) && !a(ue) && Ge(Ui);
          });
        }
        var En = I(lr);
        yt(En, 17, () => a(ue) ? [] : a(Fe), js, (Ge, Ve) => {
          const vt = oe(() => ye(a(Ve), a(ce))), yn = oe(() => ye(a(Ve), a(Ee)));
          var mn = zy();
          de(() => {
            me(mn, "x1", a(vt).x), me(mn, "y1", a(vt).y), me(mn, "x2", a(yn).x), me(mn, "y2", a(yn).y);
          }), V(Ge, mn);
        });
        var Nr = I(En);
        yt(Nr, 17, () => a(ot), js, (Ge, Ve) => {
          var vt = Hy();
          de(() => {
            me(vt, "x1", a(Ve).x1), me(vt, "y1", a(Ve).y1), me(vt, "x2", a(Ve).x2), me(vt, "y2", a(Ve).y2), lt(vt, 0, $r([
              "notch",
              {
                passed: a(Ve).passed
              }
            ]), "svelte-aa7qmt");
          }), V(Ge, vt);
        });
        var F = I(Nr);
        {
          var ve = (Ge) => {
            var Ve = Vy();
            de(() => {
              me(Ve, "x1", a(Wt).a.x), me(Ve, "y1", a(Wt).a.y), me(Ve, "x2", a(Wt).b.x), me(Ve, "y2", a(Wt).b.y);
            }), V(Ge, Ve);
          };
          Ce(F, (Ge) => {
            a(Wt) && Ge(ve);
          });
        }
        var je = I(F);
        E(et);
        var at = I(et, 2);
        yt(at, 17, () => a(A).shape.slices, (Ge) => Ge.id, (Ge, Ve) => {
          const vt = oe(() => a(A).items[a(Ve).id]);
          var yn = On(), mn = bt(yn);
          {
            var ni = (Bn) => {
              const Yn = oe(() => {
                var _a2;
                return Cy(a(Ve).direction, a(Se), (_a2 = a(A).labels) == null ? void 0 : _a2.rotate, {
                  ...k(),
                  ...a(A).labels,
                  ...a(vt).layout
                });
              }), ri = oe(() => _n(a(Yn)));
              var Ur = Yy();
              let _s;
              var ks = M(Ur);
              {
                var $o = (ir) => {
                  t(ir, () => a(vt), () => a(Ve).id, () => false);
                };
                Ce(ks, (ir) => {
                  a(vt).label && ir($o);
                });
              }
              var ii = I(ks, 2);
              yt(ii, 17, () => a(vt).list ?? [], js, (ir, xs, Br) => {
                t(ir, () => a(xs), () => `${a(Ve).id}.${Br}`, () => true);
              }), E(Ur), de(() => {
                lt(Ur, 1, $r([
                  "group",
                  `flow-${a(Yn).flow}`
                ]), "svelte-aa7qmt"), _s = Tt(Ur, "", _s, {
                  left: `${a(Yn).x ?? ""}px`,
                  top: `${a(Yn).y ?? ""}px`,
                  translate: a(ri).translate,
                  "transform-origin": a(ri).origin,
                  "align-items": a(ue) ? "stretch" : a(ri).align,
                  transform: a(Yn).rotate ? `rotate(${a(Yn).rotate}deg)` : void 0
                });
              }), V(Bn, Ur);
            };
            Ce(mn, (Bn) => {
              var _a2;
              a(vt) && (a(vt).label || ((_a2 = a(vt).list) == null ? void 0 : _a2.length)) && Bn(ni);
            });
          }
          V(Ge, yn);
        });
        var kt = I(at, 2);
        {
          var We = (Ge) => {
            var Ve = jy();
            let vt;
            var yn = M(Ve, true);
            E(Ve), de(() => {
              vt = Tt(Ve, "", vt, {
                "--t": `${a(H).top - a(Re)}px`
              }), se(yn, a(A).label);
            }), V(Ge, Ve);
          };
          Ce(kt, (Ge) => {
            w() && a(A).label && Ge(We);
          });
        }
        var vn = I(kt, 2);
        {
          var ft = (Ge) => {
            var Ve = qy();
            let vt;
            var yn = M(Ve, true);
            E(Ve), tn(Ve, (mn) => C(Gt, mn), () => a(Gt)), de(() => {
              lt(Ve, 1, $r([
                "about",
                {
                  note: !a(fn)
                }
              ]), "svelte-aa7qmt"), vt = Tt(Ve, "", vt, {
                "--d": `${a(H).bottom + a(Re)}px`,
                "--dw": "416px",
                "--dh": "96px",
                "--ds": `${a(cn) ?? ""}px`
              }), se(yn, a(Xt));
            }), V(Ge, Ve);
          };
          Ce(vn, (Ge) => {
            v() && a(Xt) && Ge(ft);
          });
        }
        var Yt = I(vn, 2), xt = M(Yt, true);
        E(Yt);
        var pn = I(Yt, 2), rr = M(pn, true);
        E(pn), E(Ue), tn(Ue, (Ge) => C(pe, Ge), () => a(pe)), de((Ge, Ve) => {
          lt(Ue, 1, $r([
            "pie",
            {
              pinned: o(),
              linear: a(ue)
            }
          ]), "svelte-aa7qmt"), Xe = Tt(Ue, Ge, Xe, {
            left: `${a(ne).x ?? ""}px`,
            top: `${a(ne).y ?? ""}px`
          }), me(Ue, "aria-label", a(A).label ?? "Pie menu"), me(St, "id", J), me(St, "r", a(Be)), me(Rt, "stop-opacity", a(Ae)), me(Zt, "offset", 0.55 * a(Se) / a(Be)), me(Zt, "stop-opacity", a(Ae)), me(ln, "offset", a(ge) / a(Be)), me(ln, "stop-opacity", a(we)), me(je, "r", a(ue) ? 0 : a(ce)), lt(je, 0, $r([
            "center",
            {
              current: a(R) === bn,
              target: a(A).shape.center.target
            }
          ]), "svelte-aa7qmt"), se(xt, Ve), se(rr, a(rt));
        }, [
          () => Xc({
            ...e.colors,
            ...a(A).colors
          }),
          () => a(R) === bn ? "Centre" : a(R) ? `${nr(qt(In(a(A), a(R)), a(R)))}${un(In(a(A), a(R)))}${a(fn) ? `. ${a(fn)}` : ""}` : ""
        ]), V(B, Ue);
      };
      Ce(on, (B) => {
        e.at && a(O) && B(an);
      });
    }
    var Ni = I(on, 2);
    {
      var Nn = (B) => {
        var ne = Xy();
        let Ue;
        de(() => Ue = Tt(ne, "", Ue, {
          left: `${a(Y).x ?? ""}px`,
          top: `${a(Y).y ?? ""}px`
        })), V(B, ne);
      };
      Ce(Ni, (B) => {
        a(Y) && B(Nn);
      });
    }
    V(n, Vt), Pt();
  }
  sn([
    "click"
  ]);
  var Jy = er('<rect height="1"></rect>'), Zy = er('<svg class="svg-pointer svelte-psqoir" data-part="pointer" aria-hidden="true" shape-rendering="crispEdges"></svg>');
  function Qy(n, e) {
    At(e, true);
    let t = Ct(e, "hotX", 3, 0), r = Ct(e, "hotY", 3, 0), i = Ct(e, "at", 19, () => ({
      x: 0,
      y: 0
    })), o = Ct(e, "scale", 3, 1), c = Ct(e, "dark", 3, "#000"), u = Ct(e, "light", 3, "#fff"), h = G(It(i().x)), f = G(It(i().y));
    const w = oe(() => {
      const y = [];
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
          y.push({
            x: A,
            y: L,
            w: x - A,
            dark: $ === "X"
          }), A = x;
        }
      }), y;
    }), v = oe(() => Math.max(...e.rows.map((y) => y.length)));
    function g(y) {
      C(h, y.clientX, true), C(f, y.clientY, true);
    }
    var S = Zy();
    wn("pointermove", Lr, g), wn("pointerdown", Lr, g);
    let k;
    yt(S, 21, () => a(w), js, (y, T) => {
      var L = Jy();
      de(() => {
        me(L, "x", a(T).x), me(L, "y", a(T).y), me(L, "width", a(T).w), me(L, "fill", a(T).dark ? c() : u());
      }), V(y, L);
    }), E(S), de(() => {
      me(S, "width", a(v) * o()), me(S, "height", e.rows.length * o()), me(S, "viewBox", `0 0 ${a(v) ?? ""} ${e.rows.length ?? ""}`), k = Tt(S, "", k, {
        left: `${a(h) - t() * o()}px`,
        top: `${a(f) - r() * o()}px`
      });
    }), V(n, S), Pt();
  }
  const Kc = {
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
  function _r(n) {
    const e = hs[n];
    return {
      label: e.label,
      about: e.disabled ? [
        `${e.label}: not ready yet`,
        Kc[n]
      ].filter(Boolean).join(`
`) : [
        `${e.label}, ${xl(e)}`,
        Kc[n]
      ].filter(Boolean).join(`
`),
      action: n,
      ...e.disabled ? {
        disabled: true
      } : {}
    };
  }
  const wa = (n) => ((90 - n) % 360 + 360) % 360;
  function eb() {
    const n = Qr({
      count: 6,
      first: wa(270),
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
    ].map(_r)), e = Qr({
      count: 6,
      first: wa(270),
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
    ].map(_r));
    return Qr({
      count: 8,
      first: wa(0),
      clockwise: false,
      label: "Tools",
      note: `Every tool, around the pointer:
point at one and let go,
or flick without looking`
    }, [
      _r("road"),
      _r("bulldoze"),
      {
        label: "Zone",
        about: "Zones, police, fire, query",
        submenu: n
      },
      _r("wire"),
      _r("rail"),
      _r("chalk"),
      {
        label: "Build",
        about: "Power, ports, stadium, park",
        submenu: e
      },
      _r("eraser")
    ]);
  }
  var tb = Q('<div class="instant-tip svelte-g597px" role="tooltip"> </div>');
  function nb(n, e) {
    At(e, true);
    let t = G(null), r = G(0), i = G(0);
    wt(() => {
      if (xn.text, xn.x, xn.y, !a(t) || !xn.text) return;
      const h = a(t).getBoundingClientRect();
      C(r, Math.max(6, Math.min(innerWidth - h.width - 6, xn.x - h.width / 2)), true), C(i, xn.y + h.height > innerHeight - 6 ? Math.max(6, xn.below - h.height - 6) : xn.y, true);
    });
    var o = On(), c = bt(o);
    {
      var u = (h) => {
        var f = tb();
        let w;
        var v = M(f, true);
        E(f), tn(f, (g) => C(t, g), () => a(t)), de(() => {
          w = Tt(f, "", w, {
            left: `${a(r) ?? ""}px`,
            top: `${a(i) ?? ""}px`
          }), se(v, xn.text);
        }), V(h, f);
      };
      Ce(c, (h) => {
        xn.text && h(u);
      });
    }
    V(n, o), Pt();
  }
  const Ir = It({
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
  function wo() {
    return or(() => Ir.open++), () => {
      or(() => Ir.open = Math.max(0, Ir.open - 1));
    };
  }
  const So = typeof location > "u" ? false : new URLSearchParams(location.search).get("lock") === "1", rb = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  }), wd = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  }), Ar = (n) => (n < 0 ? "-$" : "$") + rb.format(Math.abs(n)), es = (n) => wd.format(n), Jc = (n) => (n > 0 ? "+" : "") + wd.format(n), ib = [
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
  ], Rl = (n, e) => `${ib[n] ?? ""} ${e}`;
  var sb = Q('<p class="waiting svelte-16u5g1o" role="status">The year is waiting for its budget.</p>'), ob = Q('<div class="service indent svelte-16u5g1o"><label class="slider svelte-16u5g1o"><span class="name svelte-16u5g1o"> </span> <input type="range" min="0" max="100" step="1" class="svelte-16u5g1o"/> <span class="num svelte-16u5g1o"> </span></label> <div class="detail svelte-16u5g1o"> </div></div>'), ab = Q('<button type="button" class="svelte-16u5g1o">Cancel</button>'), lb = Q('<div data-panel-body="budget"><!> <section class="group"><h3 class="group-title">Taxes</h3> <label class="slider indent svelte-16u5g1o"><span class="name svelte-16u5g1o">Tax rate:</span> <input type="range" min="0" max="20" step="1" class="svelte-16u5g1o"/> <span class="num svelte-16u5g1o"> </span></label></section> <section class="group"><h3 class="group-title">Funding</h3> <!></section> <section class="group"><h3 class="group-title">This year</h3> <dl class="rows"><dt>Taxes collected</dt> <dd> </dd> <dt>Cash flow</dt> <dd> </dd> <dt>Previous funds</dt> <dd> </dd> <dt>Current funds</dt> <dd> </dd></dl></section> <div class="controls svelte-16u5g1o"><label class="check svelte-16u5g1o"><input type="checkbox"/> Auto-budget</label> <label class="check svelte-16u5g1o"><input type="checkbox"/> Pause</label></div> <div class="actions svelte-16u5g1o"><!> <button type="button" class="continue svelte-16u5g1o"> </button></div></div>');
  function cb(n, e) {
    At(e, true);
    const t = oe(dy), r = oe(() => X.simPaused), i = () => void Bt.dispatch("sim.toggle-pause", {
      source: "panel"
    });
    function o() {
      a(t).waiting && md(), X.simPaused && i();
    }
    var c = lb(), u = M(c);
    {
      var h = (fe) => {
        var H = sb();
        V(fe, H);
      };
      Ce(u, (fe) => {
        a(t).waiting && fe(h);
      });
    }
    var f = I(u, 2), w = I(M(f), 2), v = I(M(w), 2);
    Qt(v);
    var g = I(v, 2), S = M(g);
    E(g), E(w), E(f);
    var k = I(f, 2), y = I(M(k), 2);
    yt(y, 16, () => hd, (fe) => fe, (fe, H) => {
      const ye = oe(() => a(t)[H]);
      var Fe = ob(), Te = M(Fe), J = M(Te), Pe = M(J);
      E(J);
      var he = I(J, 2);
      Qt(he);
      var Qe = I(he, 2), ee = M(Qe);
      E(Qe), E(Te);
      var N = I(Te, 2), K = M(N);
      E(N), E(Fe), de((te, De, Me, it) => {
        se(Pe, `${uy[H] ?? ""}:`), Or(he, te), se(ee, `${De ?? ""}%`), se(K, `${Me ?? ""} of ${it ?? ""} requested`);
      }, [
        () => Math.round(a(ye).percent * 100),
        () => Math.round(a(ye).percent * 100),
        () => Ar(a(ye).granted),
        () => Ar(a(ye).requested)
      ]), re("input", he, (te) => pd(H, Number(te.currentTarget.value) / 100)), V(fe, Fe);
    }), E(k);
    var T = I(k, 2), L = I(M(T), 2), A = I(M(L), 2), $ = M(A, true);
    E(A);
    var x = I(A, 4);
    let R;
    var O = M(x, true);
    E(x);
    var z = I(x, 4), W = M(z, true);
    E(z);
    var le = I(z, 4), pe = M(le, true);
    E(le), E(L), E(T);
    var Se = I(T, 2), Z = M(Se), ce = M(Z);
    Qt(ce), Tn(), E(Z);
    var Ee = I(Z, 2), ge = M(Ee);
    Qt(ge), Tn(), E(Ee), E(Se);
    var Be = I(Se, 2), we = M(Be);
    {
      var Ae = (fe) => {
        var H = ab();
        re("click", H, function(...ye) {
          py == null ? void 0 : py.apply(this, ye);
        }), V(fe, H);
      };
      Ce(we, (fe) => {
        a(t).waiting && fe(Ae);
      });
    }
    var Re = I(we, 2), ue = M(Re, true);
    E(Re), E(Be), E(c), de((fe, H, ye, Fe) => {
      Or(v, a(t).tax), se(S, `${a(t).tax ?? ""}%`), se($, fe), R = lt(x, 1, "", null, R, {
        negative: a(t).cashFlow < 0,
        positive: a(t).cashFlow > 0
      }), se(O, H), se(W, ye), se(pe, Fe), Dn(ce, a(t).auto), Dn(ge, a(r)), Re.disabled = !a(r) && !a(t).waiting, se(ue, a(t).waiting ? "Accept and continue" : "Continue");
    }, [
      () => Ar(a(t).collected),
      () => Ar(a(t).cashFlow),
      () => Ar(a(t).previous),
      () => Ar(a(t).current)
    ]), re("input", v, (fe) => Cl(Number(fe.currentTarget.value))), re("change", ce, (fe) => fy(fe.currentTarget.checked)), re("change", ge, i), re("click", Re, o), V(n, c), Pt();
  }
  sn([
    "input",
    "change",
    "click"
  ]);
  const Si = "/tmp/micropolis-scratch.cty";
  function Sd(n) {
    const e = n.FS;
    if (!e) throw new Error("the engine was built without its file system exported (makefile EXPORTED_RUNTIME_METHODS)");
    try {
      e.mkdir("/tmp");
    } catch {
    }
    return e;
  }
  function Js(n, e) {
    const t = Sd(n);
    if (!e.saveFile(Si)) throw new Error("the engine could not save the city");
    const r = t.readFile(Si).slice();
    return t.unlink(Si), r;
  }
  function ol(n, e, t) {
    const r = Sd(n);
    r.writeFile(Si, t);
    const i = e.loadCity(Si);
    return r.unlink(Si), i;
  }
  const ub = "micropolis", _o = "cities";
  function db() {
    return new Promise((n, e) => {
      const t = indexedDB.open(ub, 1);
      t.onupgradeneeded = () => {
        t.result.objectStoreNames.contains(_o) || t.result.createObjectStore(_o, {
          keyPath: "id"
        });
      }, t.onsuccess = () => n(t.result), t.onerror = () => e(t.error);
    });
  }
  async function Co(n, e) {
    const t = await db();
    try {
      return await new Promise((r, i) => {
        const o = e(t.transaction(_o, n).objectStore(_o));
        o.onsuccess = () => r(o.result), o.onerror = () => i(o.error);
      });
    } finally {
      t.close();
    }
  }
  async function fb() {
    return (await Co("readonly", (e) => e.getAll())).map(({ bytes: e, game: t, ...r }) => r).sort((e, t) => t.savedAt - e.savedAt);
  }
  async function hb(n) {
    const e = {
      ...n,
      id: n.id ?? crypto.randomUUID(),
      savedAt: Date.now()
    };
    await Co("readwrite", (o) => o.put(e));
    const { bytes: t, game: r, ...i } = e;
    return i;
  }
  async function Sa(n) {
    return Co("readonly", (e) => e.get(n));
  }
  async function pb(n) {
    await Co("readwrite", (e) => e.delete(n));
  }
  function Bs(n, e) {
    const t = URL.createObjectURL(new Blob([
      n
    ], {
      type: "application/octet-stream"
    })), r = document.createElement("a");
    r.href = t, r.download = e, r.click(), setTimeout(() => URL.revokeObjectURL(t), 1e3);
  }
  const mb = (n) => `${n.trim().replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "city"}.cty`, Ll = Symbol.for("yaml.alias"), al = Symbol.for("yaml.document"), Rr = Symbol.for("yaml.map"), _d = Symbol.for("yaml.pair"), ar = Symbol.for("yaml.scalar"), Ri = Symbol.for("yaml.seq"), Vn = Symbol.for("yaml.node.type"), Li = (n) => !!n && typeof n == "object" && n[Vn] === Ll, gs = (n) => !!n && typeof n == "object" && n[Vn] === al, vs = (n) => !!n && typeof n == "object" && n[Vn] === Rr, rn = (n) => !!n && typeof n == "object" && n[Vn] === _d, $t = (n) => !!n && typeof n == "object" && n[Vn] === ar, ys = (n) => !!n && typeof n == "object" && n[Vn] === Ri;
  function en(n) {
    if (n && typeof n == "object") switch (n[Vn]) {
      case Rr:
      case Ri:
        return true;
    }
    return false;
  }
  function nn(n) {
    if (n && typeof n == "object") switch (n[Vn]) {
      case Ll:
      case Rr:
      case ar:
      case Ri:
        return true;
    }
    return false;
  }
  const kd = (n) => ($t(n) || en(n)) && !!n.anchor, jr = Symbol("break visit"), gb = Symbol("skip children"), ts = Symbol("remove node");
  function Oi(n, e) {
    const t = vb(e);
    gs(n) ? mi(null, n.contents, t, Object.freeze([
      n
    ])) === ts && (n.contents = null) : mi(null, n, t, Object.freeze([]));
  }
  Oi.BREAK = jr;
  Oi.SKIP = gb;
  Oi.REMOVE = ts;
  function mi(n, e, t, r) {
    const i = yb(n, e, t, r);
    if (nn(i) || rn(i)) return bb(n, r, i), mi(n, i, t, r);
    if (typeof i != "symbol") {
      if (en(e)) {
        r = Object.freeze(r.concat(e));
        for (let o = 0; o < e.items.length; ++o) {
          const c = mi(o, e.items[o], t, r);
          if (typeof c == "number") o = c - 1;
          else {
            if (c === jr) return jr;
            c === ts && (e.items.splice(o, 1), o -= 1);
          }
        }
      } else if (rn(e)) {
        r = Object.freeze(r.concat(e));
        const o = mi("key", e.key, t, r);
        if (o === jr) return jr;
        o === ts && (e.key = null);
        const c = mi("value", e.value, t, r);
        if (c === jr) return jr;
        c === ts && (e.value = null);
      }
    }
    return i;
  }
  function vb(n) {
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
  function yb(n, e, t, r) {
    var _a2, _b2, _c2, _d2, _e;
    if (typeof t == "function") return t(n, e, r);
    if (vs(e)) return (_a2 = t.Map) == null ? void 0 : _a2.call(t, n, e, r);
    if (ys(e)) return (_b2 = t.Seq) == null ? void 0 : _b2.call(t, n, e, r);
    if (rn(e)) return (_c2 = t.Pair) == null ? void 0 : _c2.call(t, n, e, r);
    if ($t(e)) return (_d2 = t.Scalar) == null ? void 0 : _d2.call(t, n, e, r);
    if (Li(e)) return (_e = t.Alias) == null ? void 0 : _e.call(t, n, e, r);
  }
  function bb(n, e, t) {
    const r = e[e.length - 1];
    if (en(r)) r.items[n] = t;
    else if (rn(r)) n === "key" ? r.key = t : r.value = t;
    else if (gs(r)) r.contents = t;
    else {
      const i = Li(r) ? "alias" : "scalar";
      throw new Error(`Cannot replace node with ${i} parent`);
    }
  }
  const wb = {
    "!": "%21",
    ",": "%2C",
    "[": "%5B",
    "]": "%5D",
    "{": "%7B",
    "}": "%7D"
  }, Sb = (n) => n.replace(/[!,[\]{}]/g, (e) => wb[e]);
  class An {
    constructor(e, t) {
      this.docStart = null, this.docEnd = false, this.yaml = Object.assign({}, An.defaultYaml, e), this.tags = Object.assign({}, An.defaultTags, t);
    }
    clone() {
      const e = new An(this.yaml, this.tags);
      return e.docStart = this.docStart, e;
    }
    atDocument() {
      const e = new An(this.yaml, this.tags);
      switch (this.yaml.version) {
        case "1.1":
          this.atNextDocument = true;
          break;
        case "1.2":
          this.atNextDocument = false, this.yaml = {
            explicit: An.defaultYaml.explicit,
            version: "1.2"
          }, this.tags = Object.assign({}, An.defaultTags);
          break;
      }
      return e;
    }
    add(e, t) {
      this.atNextDocument && (this.yaml = {
        explicit: An.defaultYaml.explicit,
        version: "1.1"
      }, this.tags = Object.assign({}, An.defaultTags), this.atNextDocument = false);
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
      for (const [t, r] of Object.entries(this.tags)) if (e.startsWith(r)) return t + Sb(e.substring(r.length));
      return e[0] === "!" ? e : `!<${e}>`;
    }
    toString(e) {
      const t = this.yaml.explicit ? [
        `%YAML ${this.yaml.version || "1.2"}`
      ] : [], r = Object.entries(this.tags);
      let i;
      if (e && r.length > 0 && nn(e.contents)) {
        const o = {};
        Oi(e.contents, (c, u) => {
          nn(u) && u.tag && (o[u.tag] = true);
        }), i = Object.keys(o);
      } else i = [];
      for (const [o, c] of r) o === "!!" && c === "tag:yaml.org,2002:" || (!e || i.some((u) => u.startsWith(c))) && t.push(`%TAG ${o} ${c}`);
      return t.join(`
`);
    }
  }
  An.defaultYaml = {
    explicit: false,
    version: "1.2"
  };
  An.defaultTags = {
    "!!": "tag:yaml.org,2002:"
  };
  function xd(n) {
    if (/[\x00-\x19\s,[\]{}]/.test(n)) {
      const t = `Anchor must not contain whitespace or control characters: ${JSON.stringify(n)}`;
      throw new Error(t);
    }
    return true;
  }
  function Td(n) {
    const e = /* @__PURE__ */ new Set();
    return Oi(n, {
      Value(t, r) {
        r.anchor && e.add(r.anchor);
      }
    }), e;
  }
  function Ed(n, e) {
    for (let t = 1; ; ++t) {
      const r = `${n}${t}`;
      if (!e.has(r)) return r;
    }
  }
  function _b(n, e) {
    const t = [], r = /* @__PURE__ */ new Map();
    let i = null;
    return {
      onAnchor: (o) => {
        t.push(o), i ?? (i = Td(n));
        const c = Ed(e, i);
        return i.add(c), c;
      },
      setAnchors: () => {
        for (const o of t) {
          const c = r.get(o);
          if (typeof c == "object" && c.anchor && ($t(c.node) || en(c.node))) c.node.anchor = c.anchor;
          else {
            const u = new Error("Failed to resolve repeated object (this should not happen)");
            throw u.source = o, u;
          }
        }
      },
      sourceObjects: r
    };
  }
  function gi(n, e, t, r) {
    if (r && typeof r == "object") if (Array.isArray(r)) for (let i = 0, o = r.length; i < o; ++i) {
      const c = r[i], u = gi(n, r, String(i), c);
      u === void 0 ? delete r[i] : u !== c && (r[i] = u);
    }
    else if (r instanceof Map) for (const i of Array.from(r.keys())) {
      const o = r.get(i), c = gi(n, r, i, o);
      c === void 0 ? r.delete(i) : c !== o && r.set(i, c);
    }
    else if (r instanceof Set) for (const i of Array.from(r)) {
      const o = gi(n, r, i, i);
      o === void 0 ? r.delete(i) : o !== i && (r.delete(i), r.add(o));
    }
    else for (const [i, o] of Object.entries(r)) {
      const c = gi(n, r, i, o);
      c === void 0 ? delete r[i] : c !== o && (r[i] = c);
    }
    return n.call(e, t, r);
  }
  function Hn(n, e, t) {
    if (Array.isArray(n)) return n.map((r, i) => Hn(r, String(i), t));
    if (n && typeof n.toJSON == "function") {
      if (!t || !kd(n)) return n.toJSON(e, t);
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
  class Ol {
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
      if (!gs(e)) throw new TypeError("A document argument is required");
      const c = {
        anchors: /* @__PURE__ */ new Map(),
        doc: e,
        keep: true,
        mapAsMap: t === true,
        mapKeyWarned: false,
        maxAliasCount: typeof r == "number" ? r : 100
      }, u = Hn(this, "", c);
      if (typeof i == "function") for (const { count: h, res: f } of c.anchors.values()) i(f, h);
      return typeof o == "function" ? gi(o, {
        "": u
      }, "", u) : u;
    }
  }
  class Fl extends Ol {
    constructor(e) {
      super(Ll), this.source = e, Object.defineProperty(this, "tag", {
        set() {
          throw new Error("Alias nodes cannot have tags");
        }
      });
    }
    resolve(e, t) {
      if ((t == null ? void 0 : t.maxAliasCount) === 0) throw new ReferenceError("Alias resolution is disabled");
      let r;
      (t == null ? void 0 : t.aliasResolveCache) ? r = t.aliasResolveCache : (r = [], Oi(e, {
        Node: (o, c) => {
          (Li(c) || kd(c)) && r.push(c);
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
      let u = r.get(c);
      if (u || (Hn(c, null, t), u = r.get(c)), (u == null ? void 0 : u.res) === void 0) {
        const h = "This should not happen: Alias anchor was not resolved?";
        throw new ReferenceError(h);
      }
      if (o >= 0 && (u.count += 1, u.aliasCount === 0 && (u.aliasCount = Zs(i, c, r)), u.count * u.aliasCount > o)) {
        const h = "Excessive alias count indicates a resource exhaustion attack";
        throw new ReferenceError(h);
      }
      return u.res;
    }
    toString(e, t, r) {
      const i = `*${this.source}`;
      if (e) {
        if (xd(this.source), e.options.verifyAliasOrder && !e.anchors.has(this.source)) {
          const o = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
          throw new Error(o);
        }
        if (e.implicitKey) return `${i} `;
      }
      return i;
    }
  }
  function Zs(n, e, t) {
    if (Li(e)) {
      const r = e.resolve(n), i = t && r && t.get(r);
      return i ? i.count * i.aliasCount : 0;
    } else if (en(e)) {
      let r = 0;
      for (const i of e.items) {
        const o = Zs(n, i, t);
        o > r && (r = o);
      }
      return r;
    } else if (rn(e)) {
      const r = Zs(n, e.key, t), i = Zs(n, e.value, t);
      return Math.max(r, i);
    }
    return 1;
  }
  const Ad = (n) => !n || typeof n != "function" && typeof n != "object";
  class tt extends Ol {
    constructor(e) {
      super(ar), this.value = e;
    }
    toJSON(e, t) {
      return (t == null ? void 0 : t.keep) ? this.value : Hn(this.value, e, t);
    }
    toString() {
      return String(this.value);
    }
  }
  tt.BLOCK_FOLDED = "BLOCK_FOLDED";
  tt.BLOCK_LITERAL = "BLOCK_LITERAL";
  tt.PLAIN = "PLAIN";
  tt.QUOTE_DOUBLE = "QUOTE_DOUBLE";
  tt.QUOTE_SINGLE = "QUOTE_SINGLE";
  const kb = "tag:yaml.org,2002:";
  function xb(n, e, t) {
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
  function us(n, e, t) {
    var _a2, _b2, _c2;
    if (gs(n) && (n = n.contents), nn(n)) return n;
    if (rn(n)) {
      const v = (_b2 = (_a2 = t.schema[Rr]).createNode) == null ? void 0 : _b2.call(_a2, t.schema, null, t);
      return v.items.push(n), v;
    }
    (n instanceof String || n instanceof Number || n instanceof Boolean || typeof BigInt < "u" && n instanceof BigInt) && (n = n.valueOf());
    const { aliasDuplicateObjects: r, onAnchor: i, onTagObj: o, schema: c, sourceObjects: u } = t;
    let h;
    if (r && n && typeof n == "object") {
      if (h = u.get(n), h) return h.anchor ?? (h.anchor = i(n)), new Fl(h.anchor);
      h = {
        anchor: null,
        node: null
      }, u.set(n, h);
    }
    (e == null ? void 0 : e.startsWith("!!")) && (e = kb + e.slice(2));
    let f = xb(n, e, c.tags);
    if (!f) {
      if (n && typeof n.toJSON == "function" && (n = n.toJSON()), !n || typeof n != "object") {
        const v = new tt(n);
        return h && (h.node = v), v;
      }
      f = n instanceof Map ? c[Rr] : Symbol.iterator in Object(n) ? c[Ri] : c[Rr];
    }
    o && (o(f), delete t.onTagObj);
    const w = (f == null ? void 0 : f.createNode) ? f.createNode(t.schema, n, t) : typeof ((_c2 = f == null ? void 0 : f.nodeClass) == null ? void 0 : _c2.from) == "function" ? f.nodeClass.from(t.schema, n, t) : new tt(n);
    return e ? w.tag = e : f.default || (w.tag = f.tag), h && (h.node = w), w;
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
    return us(r, void 0, {
      aliasDuplicateObjects: false,
      keepUndefined: false,
      onAnchor: () => {
        throw new Error("This should not happen, please report a bug.");
      },
      schema: n,
      sourceObjects: /* @__PURE__ */ new Map()
    });
  }
  const Gi = (n) => n == null || typeof n == "object" && !!n[Symbol.iterator]().next().done;
  class Pd extends Ol {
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
      return e && (t.schema = e), t.items = t.items.map((r) => nn(r) || rn(r) ? r.clone(e) : r), this.range && (t.range = this.range.slice()), t;
    }
    addIn(e, t) {
      if (Gi(e)) this.add(t);
      else {
        const [r, ...i] = e, o = this.get(r, true);
        if (en(o)) o.addIn(i, t);
        else if (o === void 0 && this.schema) this.set(r, ko(this.schema, i, t));
        else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${i}`);
      }
    }
    deleteIn(e) {
      const [t, ...r] = e;
      if (r.length === 0) return this.delete(t);
      const i = this.get(t, true);
      if (en(i)) return i.deleteIn(r);
      throw new Error(`Expected YAML collection at ${t}. Remaining path: ${r}`);
    }
    getIn(e, t) {
      const [r, ...i] = e, o = this.get(r, true);
      return i.length === 0 ? !t && $t(o) ? o.value : o : en(o) ? o.getIn(i, t) : void 0;
    }
    hasAllNullValues(e) {
      return this.items.every((t) => {
        if (!rn(t)) return false;
        const r = t.value;
        return r == null || e && $t(r) && r.value == null && !r.commentBefore && !r.comment && !r.tag;
      });
    }
    hasIn(e) {
      const [t, ...r] = e;
      if (r.length === 0) return this.has(t);
      const i = this.get(t, true);
      return en(i) ? i.hasIn(r) : false;
    }
    setIn(e, t) {
      const [r, ...i] = e;
      if (i.length === 0) this.set(r, t);
      else {
        const o = this.get(r, true);
        if (en(o)) o.setIn(i, t);
        else if (o === void 0 && this.schema) this.set(r, ko(this.schema, i, t));
        else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${i}`);
      }
    }
  }
  const Tb = (n) => n.replace(/^(?!$)(?: $)?/gm, "#");
  function pr(n, e) {
    return /^\n+$/.test(n) ? n.substring(1) : e ? n.replace(/^(?! *$)/gm, e) : n;
  }
  const Xr = (n, e, t) => n.endsWith(`
`) ? pr(t, e) : t.includes(`
`) ? `
` + pr(t, e) : (n.endsWith(" ") ? "" : " ") + t, Md = "flow", ll = "block", Qs = "quoted";
  function Io(n, e, t = "flow", { indentAtStart: r, lineWidth: i = 80, minContentWidth: o = 20, onFold: c, onOverflow: u } = {}) {
    if (!i || i < 0) return n;
    i < o && (o = 0);
    const h = Math.max(1 + o, 1 + i - e.length);
    if (n.length <= h) return n;
    const f = [], w = {};
    let v = i - e.length;
    typeof r == "number" && (r > i - Math.max(2, o) ? f.push(0) : v = i - r);
    let g, S, k = false, y = -1, T = -1, L = -1;
    t === ll && (y = Zc(n, y, e.length), y !== -1 && (v = y + h));
    for (let $; $ = n[y += 1]; ) {
      if (t === Qs && $ === "\\") {
        switch (T = y, n[y + 1]) {
          case "x":
            y += 3;
            break;
          case "u":
            y += 5;
            break;
          case "U":
            y += 9;
            break;
          default:
            y += 1;
        }
        L = y;
      }
      if ($ === `
`) t === ll && (y = Zc(n, y, e.length)), v = y + e.length + h, g = void 0;
      else {
        if ($ === " " && S && S !== " " && S !== `
` && S !== "	") {
          const x = n[y + 1];
          x && x !== " " && x !== `
` && x !== "	" && (g = y);
        }
        if (y >= v) if (g) f.push(g), v = g + h, g = void 0;
        else if (t === Qs) {
          for (; S === " " || S === "	"; ) S = $, $ = n[y += 1], k = true;
          const x = y > L + 1 ? y - 2 : T - 1;
          if (w[x]) return n;
          f.push(x), w[x] = true, v = x + h, g = void 0;
        } else k = true;
      }
      S = $;
    }
    if (k && u && u(), f.length === 0) return n;
    c && c();
    let A = n.slice(0, f[0]);
    for (let $ = 0; $ < f.length; ++$) {
      const x = f[$], R = f[$ + 1] || n.length;
      x === 0 ? A = `
${e}${n.slice(0, R)}` : (t === Qs && w[x] && (A += `${n[x]}\\`), A += `
${e}${n.slice(x + 1, R)}`);
    }
    return A;
  }
  function Zc(n, e, t) {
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
  function Eb(n, e, t) {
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
  function ns(n, e) {
    const t = JSON.stringify(n);
    if (e.options.doubleQuotedAsJSON) return t;
    const { implicitKey: r } = e, i = e.options.doubleQuotedMinMultiLineLength, o = e.indent || (Lo(n) ? "  " : "");
    let c = "", u = 0;
    for (let h = 0, f = t[h]; f; f = t[++h]) if (f === " " && t[h + 1] === "\\" && t[h + 2] === "n" && (c += t.slice(u, h) + "\\ ", h += 1, u = h, f = "\\"), f === "\\") switch (t[h + 1]) {
      case "u":
        {
          c += t.slice(u, h);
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
          h += 5, u = h + 1;
        }
        break;
      case "n":
        if (r || t[h + 2] === '"' || t.length < i) h += 1;
        else {
          for (c += t.slice(u, h) + `

`; t[h + 2] === "\\" && t[h + 3] === "n" && t[h + 4] !== '"'; ) c += `
`, h += 2;
          c += o, t[h + 2] === " " && (c += "\\"), h += 1, u = h + 1;
        }
        break;
      default:
        h += 1;
    }
    return c = u ? c + t.slice(u) : t, r ? c : Io(c, o, Qs, Ro(e, false));
  }
  function cl(n, e) {
    if (e.options.singleQuote === false || e.implicitKey && n.includes(`
`) || /[ \t]\n|\n[ \t]/.test(n)) return ns(n, e);
    const t = e.indent || (Lo(n) ? "  " : ""), r = "'" + n.replace(/'/g, "''").replace(/\n+/g, `$&
${t}`) + "'";
    return e.implicitKey ? r : Io(r, t, Md, Ro(e, false));
  }
  function vi(n, e) {
    const { singleQuote: t } = e.options;
    let r;
    if (t === false) r = ns;
    else {
      const i = n.includes('"'), o = n.includes("'");
      i && !o ? r = cl : o && !i ? r = ns : r = t ? cl : ns;
    }
    return r(n, e);
  }
  let ul;
  try {
    ul = new RegExp(`(^|(?<!
))
+(?!
|$)`, "g");
  } catch {
    ul = /\n+(?!\n|$)/g;
  }
  function eo({ comment: n, type: e, value: t }, r, i, o) {
    const { blockQuote: c, commentString: u, lineWidth: h } = r.options;
    if (!c || /\n[\t ]+$/.test(t)) return vi(t, r);
    const f = r.indent || (r.forceBlockIndent || Lo(t) ? "  " : ""), w = c === "literal" ? true : c === "folded" || e === tt.BLOCK_FOLDED ? false : e === tt.BLOCK_LITERAL ? true : !Eb(t, h, f.length);
    if (!t) return w ? `|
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
` && (S = S.slice(0, -1)), S = S.replace(ul, `$&${f}`));
    let y = false, T, L = -1;
    for (T = 0; T < t.length; ++T) {
      const R = t[T];
      if (R === " ") y = true;
      else if (R === `
`) L = T;
      else break;
    }
    let A = t.substring(0, L < T ? L + 1 : T);
    A && (t = t.substring(A.length), A = A.replace(/\n+/g, `$&${f}`));
    let x = (y ? f ? "2" : "1" : "") + v;
    if (n && (x += " " + u(n.replace(/ ?[\r\n]+/g, " ")), i && i()), !w) {
      const R = t.replace(/\n+/g, `
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g, "$1$2").replace(/\n+/g, `$&${f}`);
      let O = false;
      const z = Ro(r, true);
      c !== "folded" && e !== tt.BLOCK_FOLDED && (z.onOverflow = () => {
        O = true;
      });
      const W = Io(`${A}${R}${S}`, f, ll, z);
      if (!O) return `>${x}
${f}${W}`;
    }
    return t = t.replace(/\n+/g, `$&${f}`), `|${x}
${f}${A}${t}${S}`;
  }
  function Ab(n, e, t, r) {
    const { type: i, value: o } = n, { actualString: c, implicitKey: u, indent: h, indentStep: f, inFlow: w } = e;
    if (u && o.includes(`
`) || w && /[[\]{},]/.test(o)) return vi(o, e);
    if (/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(o)) return u || w || !o.includes(`
`) ? vi(o, e) : eo(n, e, t, r);
    if (!u && !w && i !== tt.PLAIN && o.includes(`
`)) return eo(n, e, t, r);
    if (Lo(o)) {
      if (h === "") return e.forceBlockIndent = true, eo(n, e, t, r);
      if (u && h === f) return vi(o, e);
    }
    const v = o.replace(/\n+/g, `$&
${h}`);
    if (c) {
      const g = (y) => {
        var _a2;
        return y.default && y.tag !== "tag:yaml.org,2002:str" && ((_a2 = y.test) == null ? void 0 : _a2.test(v));
      }, { compat: S, tags: k } = e.doc.schema;
      if (k.some(g) || (S == null ? void 0 : S.some(g))) return vi(o, e);
    }
    return u ? v : Io(v, h, Md, Ro(e, false));
  }
  function Dl(n, e, t, r) {
    const { implicitKey: i, inFlow: o } = e, c = typeof n.value == "string" ? n : Object.assign({}, n, {
      value: String(n.value)
    });
    let { type: u } = n;
    u !== tt.QUOTE_DOUBLE && /[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(c.value) && (u = tt.QUOTE_DOUBLE);
    const h = (w) => {
      switch (w) {
        case tt.BLOCK_FOLDED:
        case tt.BLOCK_LITERAL:
          return i || o ? vi(c.value, e) : eo(c, e, t, r);
        case tt.QUOTE_DOUBLE:
          return ns(c.value, e);
        case tt.QUOTE_SINGLE:
          return cl(c.value, e);
        case tt.PLAIN:
          return Ab(c, e, t, r);
        default:
          return null;
      }
    };
    let f = h(u);
    if (f === null) {
      const { defaultKeyType: w, defaultStringType: v } = e.options, g = i && w || v;
      if (f = h(g), f === null) throw new Error(`Unsupported default string type ${g}`);
    }
    return f;
  }
  function Cd(n, e) {
    const t = Object.assign({
      blockQuote: true,
      commentString: Tb,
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
  function Pb(n, e) {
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
  function Mb(n, e, { anchors: t, doc: r }) {
    if (!r.directives) return "";
    const i = [], o = ($t(n) || en(n)) && n.anchor;
    o && xd(o) && (t.add(o), i.push(`&${o}`));
    const c = n.tag ?? (e.default ? null : e.tag);
    return c && i.push(r.directives.tagString(c)), i.join(" ");
  }
  function Pi(n, e, t, r) {
    var _a2;
    if (rn(n)) return n.toString(e, t, r);
    if (Li(n)) {
      if (e.doc.directives) return n.toString(e);
      if ((_a2 = e.resolvedAliases) == null ? void 0 : _a2.has(n)) throw new TypeError("Cannot stringify circular structure without alias nodes");
      e.resolvedAliases ? e.resolvedAliases.add(n) : e.resolvedAliases = /* @__PURE__ */ new Set([
        n
      ]), n = n.resolve(e.doc);
    }
    let i;
    const o = nn(n) ? n : e.doc.createNode(n, {
      onTagObj: (h) => i = h
    });
    i ?? (i = Pb(e.doc.schema.tags, o));
    const c = Mb(o, i, e);
    c.length > 0 && (e.indentAtStart = (e.indentAtStart ?? 0) + c.length + 1);
    const u = typeof i.stringify == "function" ? i.stringify(o, e, t, r) : $t(o) ? Dl(o, e, t, r) : o.toString(e, t, r);
    return c ? $t(o) || u[0] === "{" || u[0] === "[" ? `${c} ${u}` : `${c}
${e.indent}${u}` : u;
  }
  function Cb({ key: n, value: e }, t, r, i) {
    const { allNullValues: o, doc: c, indent: u, indentStep: h, options: { commentString: f, indentSeq: w, simpleKeys: v } } = t;
    let g = nn(n) && n.comment || null;
    if (v) {
      if (g) throw new Error("With simple keys, key nodes cannot have comments");
      if (en(n) || !nn(n) && typeof n == "object") {
        const z = "With simple keys, collection cannot be used as a key value";
        throw new Error(z);
      }
    }
    let S = !v && (!n || g && e == null && !t.inFlow || en(n) || ($t(n) ? n.type === tt.BLOCK_FOLDED || n.type === tt.BLOCK_LITERAL : typeof n == "object"));
    t = Object.assign({}, t, {
      allNullValues: false,
      implicitKey: !S && (v || !o),
      indent: u + h
    });
    let k = false, y = false, T = Pi(n, t, () => k = true, () => y = true);
    if (!S && !t.inFlow && T.length > 1024) {
      if (v) throw new Error("With simple keys, single line scalar must not span more than 1024 characters");
      S = true;
    }
    if (t.inFlow) {
      if (o || e == null) return k && r && r(), T === "" ? "?" : S ? `? ${T}` : T;
    } else if (o && !v || e == null && S) return T = `? ${T}`, g && !k ? T += Xr(T, t.indent, f(g)) : y && i && i(), T;
    k && (g = null), S ? (g && (T += Xr(T, t.indent, f(g))), T = `? ${T}
${u}:`) : (T = `${T}:`, g && (T += Xr(T, t.indent, f(g))));
    let L, A, $;
    nn(e) ? (L = !!e.spaceBefore, A = e.commentBefore, $ = e.comment) : (L = false, A = null, $ = null, e && typeof e == "object" && (e = c.createNode(e))), t.implicitKey = false, !S && !g && $t(e) && (t.indentAtStart = T.length + 1), y = false, !w && h.length >= 2 && !t.inFlow && !S && ys(e) && !e.flow && !e.tag && !e.anchor && (t.indent = t.indent.substring(2));
    let x = false;
    const R = Pi(e, t, () => x = true, () => y = true);
    let O = " ";
    if (g || L || A) {
      if (O = L ? `
` : "", A) {
        const z = f(A);
        O += `
${pr(z, t.indent)}`;
      }
      R === "" && !t.inFlow ? O === `
` && $ && (O = `

`) : O += `
${t.indent}`;
    } else if (!S && en(e)) {
      const z = R[0], W = R.indexOf(`
`), le = W !== -1, pe = t.inFlow ?? e.flow ?? e.items.length === 0;
      if (le || !pe) {
        let Se = false;
        if (le && (z === "&" || z === "!")) {
          let Z = R.indexOf(" ");
          z === "&" && Z !== -1 && Z < W && R[Z + 1] === "!" && (Z = R.indexOf(" ", Z + 1)), (Z === -1 || W < Z) && (Se = true);
        }
        Se || (O = `
${t.indent}`);
      }
    } else (R === "" || R[0] === `
`) && (O = "");
    return T += O + R, t.inFlow ? x && r && r() : $ && !x ? T += Xr(T, t.indent, f($)) : y && i && i(), T;
  }
  function Id(n, e) {
    (n === "debug" || n === "warn") && console.warn(e);
  }
  const $s = "<<", wr = {
    identify: (n) => n === $s || typeof n == "symbol" && n.description === $s,
    default: "key",
    tag: "tag:yaml.org,2002:merge",
    test: /^<<$/,
    resolve: () => Object.assign(new tt(Symbol($s)), {
      addToJSMap: Rd
    }),
    stringify: () => $s
  }, Ib = (n, e) => (wr.identify(e) || $t(e) && (!e.type || e.type === tt.PLAIN) && wr.identify(e.value)) && (n == null ? void 0 : n.doc.schema.tags.some((t) => t.tag === wr.tag && t.default));
  function Rd(n, e, t) {
    const r = Ld(n, t);
    if (ys(r)) for (const i of r.items) _a(n, e, i);
    else if (Array.isArray(r)) for (const i of r) _a(n, e, i);
    else _a(n, e, r);
  }
  function _a(n, e, t) {
    const r = Ld(n, t);
    if (!vs(r)) throw new Error("Merge sources must be maps or map aliases");
    const i = r.toJSON(null, n, Map);
    for (const [o, c] of i) e instanceof Map ? e.has(o) || e.set(o, c) : e instanceof Set ? e.add(o) : Object.prototype.hasOwnProperty.call(e, o) || Object.defineProperty(e, o, {
      value: c,
      writable: true,
      enumerable: true,
      configurable: true
    });
    return e;
  }
  function Ld(n, e) {
    return n && Li(e) ? e.resolve(n.doc, n) : e;
  }
  function Od(n, e, { key: t, value: r }) {
    if (nn(t) && t.addToJSMap) t.addToJSMap(n, e, r);
    else if (Ib(n, t)) Rd(n, e, r);
    else {
      const i = Hn(t, "", n);
      if (e instanceof Map) e.set(i, Hn(r, i, n));
      else if (e instanceof Set) e.add(i);
      else {
        const o = Rb(t, i, n), c = Hn(r, o, n);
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
  function Rb(n, e, t) {
    if (e === null) return "";
    if (typeof e != "object") return String(e);
    if (nn(n) && (t == null ? void 0 : t.doc)) {
      const r = Cd(t.doc, {});
      r.anchors = /* @__PURE__ */ new Set();
      for (const o of t.anchors.keys()) r.anchors.add(o.anchor);
      r.inFlow = true, r.inStringifyKey = true;
      const i = n.toString(r);
      if (!t.mapKeyWarned) {
        let o = JSON.stringify(i);
        o.length > 40 && (o = o.substring(0, 36) + '..."'), Id(t.doc.options.logLevel, `Keys with collection values will be stringified due to JS Object restrictions: ${o}. Set mapAsMap: true to use object keys.`), t.mapKeyWarned = true;
      }
      return i;
    }
    return JSON.stringify(e);
  }
  function Nl(n, e, t) {
    const r = us(n, void 0, t), i = us(e, void 0, t);
    return new Pn(r, i);
  }
  class Pn {
    constructor(e, t = null) {
      Object.defineProperty(this, Vn, {
        value: _d
      }), this.key = e, this.value = t;
    }
    clone(e) {
      let { key: t, value: r } = this;
      return nn(t) && (t = t.clone(e)), nn(r) && (r = r.clone(e)), new Pn(t, r);
    }
    toJSON(e, t) {
      const r = (t == null ? void 0 : t.mapAsMap) ? /* @__PURE__ */ new Map() : {};
      return Od(t, r, this);
    }
    toString(e, t, r) {
      return (e == null ? void 0 : e.doc) ? Cb(this, e, t, r) : JSON.stringify(this);
    }
  }
  function Fd(n, e, t) {
    return (e.inFlow ?? n.flow ? Ob : Lb)(n, e, t);
  }
  function Lb({ comment: n, items: e }, t, { blockItemPrefix: r, flowChars: i, itemIndent: o, onChompKeep: c, onComment: u }) {
    const { indent: h, options: { commentString: f } } = t, w = Object.assign({}, t, {
      indent: o,
      type: null
    });
    let v = false;
    const g = [];
    for (let k = 0; k < e.length; ++k) {
      const y = e[k];
      let T = null;
      if (nn(y)) !v && y.spaceBefore && g.push(""), xo(t, g, y.commentBefore, v), y.comment && (T = y.comment);
      else if (rn(y)) {
        const A = nn(y.key) ? y.key : null;
        A && (!v && A.spaceBefore && g.push(""), xo(t, g, A.commentBefore, v));
      }
      v = false;
      let L = Pi(y, w, () => T = null, () => v = true);
      T && (L += Xr(L, o, f(T))), v && T && (v = false), g.push(r + L);
    }
    let S;
    if (g.length === 0) S = i.start + i.end;
    else {
      S = g[0];
      for (let k = 1; k < g.length; ++k) {
        const y = g[k];
        S += y ? `
${h}${y}` : `
`;
      }
    }
    return n ? (S += `
` + pr(f(n), h), u && u()) : v && c && c(), S;
  }
  function Ob({ items: n }, e, { flowChars: t, itemIndent: r }) {
    const { indent: i, indentStep: o, flowCollectionPadding: c, options: { commentString: u } } = e;
    r += o;
    const h = Object.assign({}, e, {
      indent: r,
      inFlow: true,
      type: null
    });
    let f = false, w = 0;
    const v = [];
    for (let k = 0; k < n.length; ++k) {
      const y = n[k];
      let T = null;
      if (nn(y)) y.spaceBefore && v.push(""), xo(e, v, y.commentBefore, false), y.comment && (T = y.comment);
      else if (rn(y)) {
        const A = nn(y.key) ? y.key : null;
        A && (A.spaceBefore && v.push(""), xo(e, v, A.commentBefore, false), A.comment && (f = true));
        const $ = nn(y.value) ? y.value : null;
        $ ? ($.comment && (T = $.comment), $.commentBefore && (f = true)) : y.value == null && (A == null ? void 0 : A.comment) && (T = A.comment);
      }
      T && (f = true);
      let L = Pi(y, h, () => T = null);
      f || (f = v.length > w || L.includes(`
`)), k < n.length - 1 ? L += "," : e.options.trailingComma && (e.options.lineWidth > 0 && (f || (f = v.reduce((A, $) => A + $.length + 2, 2) + (L.length + 2) > e.options.lineWidth)), f && (L += ",")), T && (L += Xr(L, r, u(T))), v.push(L), w = v.length;
    }
    const { start: g, end: S } = t;
    if (v.length === 0) return g + S;
    if (!f) {
      const k = v.reduce((y, T) => y + T.length + 2, 2);
      f = e.options.lineWidth > 0 && k > e.options.lineWidth;
    }
    if (f) {
      let k = g;
      for (const y of v) k += y ? `
${o}${i}${y}` : `
`;
      return `${k}
${i}${S}`;
    } else return `${g}${c}${v.join(" ")}${c}${S}`;
  }
  function xo({ indent: n, options: { commentString: e } }, t, r, i) {
    if (r && i && (r = r.replace(/^\n+/, "")), r) {
      const o = pr(e(r), n);
      t.push(o.trimStart());
    }
  }
  function Kr(n, e) {
    const t = $t(e) ? e.value : e;
    for (const r of n) if (rn(r) && (r.key === e || r.key === t || $t(r.key) && r.key.value === t)) return r;
  }
  class zn extends Pd {
    static get tagName() {
      return "tag:yaml.org,2002:map";
    }
    constructor(e) {
      super(Rr, e), this.items = [];
    }
    static from(e, t, r) {
      const { keepUndefined: i, replacer: o } = r, c = new this(e), u = (h, f) => {
        if (typeof o == "function") f = o.call(t, h, f);
        else if (Array.isArray(o) && !o.includes(h)) return;
        (f !== void 0 || i) && c.items.push(Nl(h, f, r));
      };
      if (t instanceof Map) for (const [h, f] of t) u(h, f);
      else if (t && typeof t == "object") for (const h of Object.keys(t)) u(h, t[h]);
      return typeof e.sortMapEntries == "function" && c.items.sort(e.sortMapEntries), c;
    }
    add(e, t) {
      var _a2;
      let r;
      rn(e) ? r = e : !e || typeof e != "object" || !("key" in e) ? r = new Pn(e, e == null ? void 0 : e.value) : r = new Pn(e.key, e.value);
      const i = Kr(this.items, r.key), o = (_a2 = this.schema) == null ? void 0 : _a2.sortMapEntries;
      if (i) {
        if (!t) throw new Error(`Key ${r.key} already set`);
        $t(i.value) && Ad(r.value) ? i.value.value = r.value : i.value = r.value;
      } else if (o) {
        const c = this.items.findIndex((u) => o(r, u) < 0);
        c === -1 ? this.items.push(r) : this.items.splice(c, 0, r);
      } else this.items.push(r);
    }
    delete(e) {
      const t = Kr(this.items, e);
      return t ? this.items.splice(this.items.indexOf(t), 1).length > 0 : false;
    }
    get(e, t) {
      var _a2;
      const i = (_a2 = Kr(this.items, e)) == null ? void 0 : _a2.value;
      return (!t && $t(i) ? i.value : i) ?? void 0;
    }
    has(e) {
      return !!Kr(this.items, e);
    }
    set(e, t) {
      this.add(new Pn(e, t), true);
    }
    toJSON(e, t, r) {
      const i = r ? new r() : (t == null ? void 0 : t.mapAsMap) ? /* @__PURE__ */ new Map() : {};
      (t == null ? void 0 : t.onCreate) && t.onCreate(i);
      for (const o of this.items) Od(t, i, o);
      return i;
    }
    toString(e, t, r) {
      if (!e) return JSON.stringify(this);
      for (const i of this.items) if (!rn(i)) throw new Error(`Map items must all be pairs; found ${JSON.stringify(i)} instead`);
      return !e.allNullValues && this.hasAllNullValues(false) && (e = Object.assign({}, e, {
        allNullValues: true
      })), Fd(this, e, {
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
  const Fi = {
    collection: "map",
    default: true,
    nodeClass: zn,
    tag: "tag:yaml.org,2002:map",
    resolve(n, e) {
      return vs(n) || e("Expected a mapping for this tag"), n;
    },
    createNode: (n, e, t) => zn.from(n, e, t)
  };
  class ei extends Pd {
    static get tagName() {
      return "tag:yaml.org,2002:seq";
    }
    constructor(e) {
      super(Ri, e), this.items = [];
    }
    add(e) {
      this.items.push(e);
    }
    delete(e) {
      const t = Ws(e);
      return typeof t != "number" ? false : this.items.splice(t, 1).length > 0;
    }
    get(e, t) {
      const r = Ws(e);
      if (typeof r != "number") return;
      const i = this.items[r];
      return !t && $t(i) ? i.value : i;
    }
    has(e) {
      const t = Ws(e);
      return typeof t == "number" && t < this.items.length;
    }
    set(e, t) {
      const r = Ws(e);
      if (typeof r != "number") throw new Error(`Expected a valid index, not ${e}.`);
      const i = this.items[r];
      $t(i) && Ad(t) ? i.value = t : this.items[r] = t;
    }
    toJSON(e, t) {
      const r = [];
      (t == null ? void 0 : t.onCreate) && t.onCreate(r);
      let i = 0;
      for (const o of this.items) r.push(Hn(o, String(i++), t));
      return r;
    }
    toString(e, t, r) {
      return e ? Fd(this, e, {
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
        for (let u of t) {
          if (typeof i == "function") {
            const h = t instanceof Set ? u : String(c++);
            u = i.call(t, h, u);
          }
          o.items.push(us(u, void 0, r));
        }
      }
      return o;
    }
  }
  function Ws(n) {
    let e = $t(n) ? n.value : n;
    return e && typeof e == "string" && (e = Number(e)), typeof e == "number" && Number.isInteger(e) && e >= 0 ? e : null;
  }
  const Di = {
    collection: "seq",
    default: true,
    nodeClass: ei,
    tag: "tag:yaml.org,2002:seq",
    resolve(n, e) {
      return ys(n) || e("Expected a sequence for this tag"), n;
    },
    createNode: (n, e, t) => ei.from(n, e, t)
  }, Oo = {
    identify: (n) => typeof n == "string",
    default: true,
    tag: "tag:yaml.org,2002:str",
    resolve: (n) => n,
    stringify(n, e, t, r) {
      return e = Object.assign({
        actualString: true
      }, e), Dl(n, e, t, r);
    }
  }, Fo = {
    identify: (n) => n == null,
    createNode: () => new tt(null),
    default: true,
    tag: "tag:yaml.org,2002:null",
    test: /^(?:~|[Nn]ull|NULL)?$/,
    resolve: () => new tt(null),
    stringify: ({ source: n }, e) => typeof n == "string" && Fo.test.test(n) ? n : e.options.nullStr
  }, Ul = {
    identify: (n) => typeof n == "boolean",
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,
    resolve: (n) => new tt(n[0] === "t" || n[0] === "T"),
    stringify({ source: n, value: e }, t) {
      if (n && Ul.test.test(n)) {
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
      let u = e - (o.length - c - 1);
      for (; u-- > 0; ) o += "0";
    }
    return o;
  }
  const Dd = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
    resolve: (n) => n.slice(-3).toLowerCase() === "nan" ? NaN : n[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
    stringify: tr
  }, Nd = {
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
  }, Ud = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,
    resolve(n) {
      const e = new tt(parseFloat(n)), t = n.indexOf(".");
      return t !== -1 && n[n.length - 1] === "0" && (e.minFractionDigits = n.length - t - 1), e;
    },
    stringify: tr
  }, Do = (n) => typeof n == "bigint" || Number.isInteger(n), Bl = (n, e, t, { intAsBigInt: r }) => r ? BigInt(n) : parseInt(n.substring(e), t);
  function Bd(n, e, t) {
    const { value: r } = n;
    return Do(r) && r >= 0 ? t + r.toString(e) : tr(n);
  }
  const $d = {
    identify: (n) => Do(n) && n >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^0o[0-7]+$/,
    resolve: (n, e, t) => Bl(n, 2, 8, t),
    stringify: (n) => Bd(n, 8, "0o")
  }, Wd = {
    identify: Do,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9]+$/,
    resolve: (n, e, t) => Bl(n, 0, 10, t),
    stringify: tr
  }, zd = {
    identify: (n) => Do(n) && n >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^0x[0-9a-fA-F]+$/,
    resolve: (n, e, t) => Bl(n, 2, 16, t),
    stringify: (n) => Bd(n, 16, "0x")
  }, Fb = [
    Fi,
    Di,
    Oo,
    Fo,
    Ul,
    $d,
    Wd,
    zd,
    Dd,
    Nd,
    Ud
  ];
  function Qc(n) {
    return typeof n == "bigint" || Number.isInteger(n);
  }
  const zs = ({ value: n }) => JSON.stringify(n), Db = [
    {
      identify: (n) => typeof n == "string",
      default: true,
      tag: "tag:yaml.org,2002:str",
      resolve: (n) => n,
      stringify: zs
    },
    {
      identify: (n) => n == null,
      createNode: () => new tt(null),
      default: true,
      tag: "tag:yaml.org,2002:null",
      test: /^null$/,
      resolve: () => null,
      stringify: zs
    },
    {
      identify: (n) => typeof n == "boolean",
      default: true,
      tag: "tag:yaml.org,2002:bool",
      test: /^true$|^false$/,
      resolve: (n) => n === "true",
      stringify: zs
    },
    {
      identify: Qc,
      default: true,
      tag: "tag:yaml.org,2002:int",
      test: /^-?(?:0|[1-9][0-9]*)$/,
      resolve: (n, e, { intAsBigInt: t }) => t ? BigInt(n) : parseInt(n, 10),
      stringify: ({ value: n }) => Qc(n) ? n.toString() : JSON.stringify(n)
    },
    {
      identify: (n) => typeof n == "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      test: /^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,
      resolve: (n) => parseFloat(n),
      stringify: zs
    }
  ], Nb = {
    default: true,
    tag: "",
    test: /^/,
    resolve(n, e) {
      return e(`Unresolved plain scalar ${JSON.stringify(n)}`), n;
    }
  }, Ub = [
    Fi,
    Di
  ].concat(Db, Nb), $l = {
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
      let u;
      if (typeof btoa == "function") {
        let h = "";
        for (let f = 0; f < c.length; ++f) h += String.fromCharCode(c[f]);
        u = btoa(h);
      } else throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");
      if (e ?? (e = tt.BLOCK_LITERAL), e !== tt.QUOTE_DOUBLE) {
        const h = Math.max(r.options.lineWidth - r.indent.length, r.options.minContentWidth), f = Math.ceil(u.length / h), w = new Array(f);
        for (let v = 0, g = 0; v < f; ++v, g += h) w[v] = u.substr(g, h);
        u = w.join(e === tt.BLOCK_LITERAL ? `
` : " ");
      }
      return Dl({
        comment: n,
        type: e,
        value: u
      }, r, i, o);
    }
  };
  function Hd(n, e) {
    if (ys(n)) for (let t = 0; t < n.items.length; ++t) {
      let r = n.items[t];
      if (!rn(r)) {
        if (vs(r)) {
          r.items.length > 1 && e("Each pair must have its own sequence indicator");
          const i = r.items[0] || new Pn(new tt(null));
          if (r.commentBefore && (i.key.commentBefore = i.key.commentBefore ? `${r.commentBefore}
${i.key.commentBefore}` : r.commentBefore), r.comment) {
            const o = i.value ?? i.key;
            o.comment = o.comment ? `${r.comment}
${o.comment}` : r.comment;
          }
          r = i;
        }
        n.items[t] = rn(r) ? r : new Pn(r);
      }
    }
    else e("Expected a sequence for this tag");
    return n;
  }
  function Vd(n, e, t) {
    const { replacer: r } = t, i = new ei(n);
    i.tag = "tag:yaml.org,2002:pairs";
    let o = 0;
    if (e && Symbol.iterator in Object(e)) for (let c of e) {
      typeof r == "function" && (c = r.call(e, String(o++), c));
      let u, h;
      if (Array.isArray(c)) if (c.length === 2) u = c[0], h = c[1];
      else throw new TypeError(`Expected [key, value] tuple: ${c}`);
      else if (c && c instanceof Object) {
        const f = Object.keys(c);
        if (f.length === 1) u = f[0], h = c[u];
        else throw new TypeError(`Expected tuple with one key, not ${f.length} keys`);
      } else u = c;
      i.items.push(Nl(u, h, t));
    }
    return i;
  }
  const Wl = {
    collection: "seq",
    default: false,
    tag: "tag:yaml.org,2002:pairs",
    resolve: Hd,
    createNode: Vd
  };
  class _i extends ei {
    constructor() {
      super(), this.add = zn.prototype.add.bind(this), this.delete = zn.prototype.delete.bind(this), this.get = zn.prototype.get.bind(this), this.has = zn.prototype.has.bind(this), this.set = zn.prototype.set.bind(this), this.tag = _i.tag;
    }
    toJSON(e, t) {
      if (!t) return super.toJSON(e);
      const r = /* @__PURE__ */ new Map();
      (t == null ? void 0 : t.onCreate) && t.onCreate(r);
      for (const i of this.items) {
        let o, c;
        if (rn(i) ? (o = Hn(i.key, "", t), c = Hn(i.value, o, t)) : o = Hn(i, "", t), r.has(o)) throw new Error("Ordered maps must not include duplicate keys");
        r.set(o, c);
      }
      return r;
    }
    static from(e, t, r) {
      const i = Vd(e, t, r), o = new this();
      return o.items = i.items, o;
    }
  }
  _i.tag = "tag:yaml.org,2002:omap";
  const zl = {
    collection: "seq",
    identify: (n) => n instanceof Map,
    nodeClass: _i,
    default: false,
    tag: "tag:yaml.org,2002:omap",
    resolve(n, e) {
      const t = Hd(n, e), r = [];
      for (const { key: i } of t.items) $t(i) && (r.includes(i.value) ? e(`Ordered maps must not include duplicate keys: ${i.value}`) : r.push(i.value));
      return Object.assign(new _i(), t);
    },
    createNode: (n, e, t) => _i.from(n, e, t)
  };
  function Yd({ value: n, source: e }, t) {
    return e && (n ? jd : qd).test.test(e) ? e : n ? t.options.trueStr : t.options.falseStr;
  }
  const jd = {
    identify: (n) => n === true,
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,
    resolve: () => new tt(true),
    stringify: Yd
  }, qd = {
    identify: (n) => n === false,
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,
    resolve: () => new tt(false),
    stringify: Yd
  }, Bb = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
    resolve: (n) => n.slice(-3).toLowerCase() === "nan" ? NaN : n[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
    stringify: tr
  }, $b = {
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
  }, Wb = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,
    resolve(n) {
      const e = new tt(parseFloat(n.replace(/_/g, ""))), t = n.indexOf(".");
      if (t !== -1) {
        const r = n.substring(t + 1).replace(/_/g, "");
        r[r.length - 1] === "0" && (e.minFractionDigits = r.length);
      }
      return e;
    },
    stringify: tr
  }, bs = (n) => typeof n == "bigint" || Number.isInteger(n);
  function No(n, e, t, { intAsBigInt: r }) {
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
  function Hl(n, e, t) {
    const { value: r } = n;
    if (bs(r)) {
      const i = r.toString(e);
      return r < 0 ? "-" + t + i.substr(1) : t + i;
    }
    return tr(n);
  }
  const zb = {
    identify: bs,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "BIN",
    test: /^[-+]?0b[0-1_]+$/,
    resolve: (n, e, t) => No(n, 2, 2, t),
    stringify: (n) => Hl(n, 2, "0b")
  }, Hb = {
    identify: bs,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^[-+]?0[0-7_]+$/,
    resolve: (n, e, t) => No(n, 1, 8, t),
    stringify: (n) => Hl(n, 8, "0")
  }, Vb = {
    identify: bs,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9][0-9_]*$/,
    resolve: (n, e, t) => No(n, 0, 10, t),
    stringify: tr
  }, Yb = {
    identify: bs,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^[-+]?0x[0-9a-fA-F_]+$/,
    resolve: (n, e, t) => No(n, 2, 16, t),
    stringify: (n) => Hl(n, 16, "0x")
  };
  class ki extends zn {
    constructor(e) {
      super(e), this.tag = ki.tag;
    }
    add(e) {
      let t;
      rn(e) ? t = e : e && typeof e == "object" && "key" in e && "value" in e && e.value === null ? t = new Pn(e.key, null) : t = new Pn(e, null), Kr(this.items, t.key) || this.items.push(t);
    }
    get(e, t) {
      const r = Kr(this.items, e);
      return !t && rn(r) ? $t(r.key) ? r.key.value : r.key : r;
    }
    set(e, t) {
      if (typeof t != "boolean") throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof t}`);
      const r = Kr(this.items, e);
      r && !t ? this.items.splice(this.items.indexOf(r), 1) : !r && t && this.items.push(new Pn(e));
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
      if (t && Symbol.iterator in Object(t)) for (let c of t) typeof i == "function" && (c = i.call(t, c, c)), o.items.push(Nl(c, null, r));
      return o;
    }
  }
  ki.tag = "tag:yaml.org,2002:set";
  const Vl = {
    collection: "map",
    identify: (n) => n instanceof Set,
    nodeClass: ki,
    default: false,
    tag: "tag:yaml.org,2002:set",
    createNode: (n, e, t) => ki.from(n, e, t),
    resolve(n, e) {
      if (vs(n)) {
        if (n.hasAllNullValues(true)) return Object.assign(new ki(), n);
        e("Set items must all have null values");
      } else e("Expected a mapping for this tag");
      return n;
    }
  };
  function Yl(n, e) {
    const t = n[0], r = t === "-" || t === "+" ? n.substring(1) : n, i = (c) => e ? BigInt(c) : Number(c), o = r.replace(/_/g, "").split(":").reduce((c, u) => c * i(60) + i(u), i(0));
    return t === "-" ? i(-1) * o : o;
  }
  function Gd(n) {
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
  const Xd = {
    identify: (n) => typeof n == "bigint" || Number.isInteger(n),
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "TIME",
    test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,
    resolve: (n, e, { intAsBigInt: t }) => Yl(n, t),
    stringify: Gd
  }, Kd = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "TIME",
    test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,
    resolve: (n) => Yl(n, false),
    stringify: Gd
  }, Uo = {
    identify: (n) => n instanceof Date,
    default: true,
    tag: "tag:yaml.org,2002:timestamp",
    test: RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),
    resolve(n) {
      const e = n.match(Uo.test);
      if (!e) throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");
      const [, t, r, i, o, c, u] = e.map(Number), h = e[7] ? Number((e[7] + "00").substr(1, 3)) : 0;
      let f = Date.UTC(t, r - 1, i, o || 0, c || 0, u || 0, h);
      const w = e[8];
      if (w && w !== "Z") {
        let v = Yl(w, false);
        Math.abs(v) < 30 && (v *= 60), f -= 6e4 * v;
      }
      return new Date(f);
    },
    stringify: ({ value: n }) => (n == null ? void 0 : n.toISOString().replace(/(T00:00:00)?\.000Z$/, "")) ?? ""
  }, eu = [
    Fi,
    Di,
    Oo,
    Fo,
    jd,
    qd,
    zb,
    Hb,
    Vb,
    Yb,
    Bb,
    $b,
    Wb,
    $l,
    wr,
    zl,
    Wl,
    Vl,
    Xd,
    Kd,
    Uo
  ], tu = /* @__PURE__ */ new Map([
    [
      "core",
      Fb
    ],
    [
      "failsafe",
      [
        Fi,
        Di,
        Oo
      ]
    ],
    [
      "json",
      Ub
    ],
    [
      "yaml11",
      eu
    ],
    [
      "yaml-1.1",
      eu
    ]
  ]), nu = {
    binary: $l,
    bool: Ul,
    float: Ud,
    floatExp: Nd,
    floatNaN: Dd,
    floatTime: Kd,
    int: Wd,
    intHex: zd,
    intOct: $d,
    intTime: Xd,
    map: Fi,
    merge: wr,
    null: Fo,
    omap: zl,
    pairs: Wl,
    seq: Di,
    set: Vl,
    timestamp: Uo
  }, jb = {
    "tag:yaml.org,2002:binary": $l,
    "tag:yaml.org,2002:merge": wr,
    "tag:yaml.org,2002:omap": zl,
    "tag:yaml.org,2002:pairs": Wl,
    "tag:yaml.org,2002:set": Vl,
    "tag:yaml.org,2002:timestamp": Uo
  };
  function ka(n, e, t) {
    const r = tu.get(e);
    if (r && !n) return t && !r.includes(wr) ? r.concat(wr) : r.slice();
    let i = r;
    if (!i) if (Array.isArray(n)) i = [];
    else {
      const o = Array.from(tu.keys()).filter((c) => c !== "yaml11").map((c) => JSON.stringify(c)).join(", ");
      throw new Error(`Unknown schema "${e}"; use one of ${o} or define customTags array`);
    }
    if (Array.isArray(n)) for (const o of n) i = i.concat(o);
    else typeof n == "function" && (i = n(i.slice()));
    return t && (i = i.concat(wr)), i.reduce((o, c) => {
      const u = typeof c == "string" ? nu[c] : c;
      if (!u) {
        const h = JSON.stringify(c), f = Object.keys(nu).map((w) => JSON.stringify(w)).join(", ");
        throw new Error(`Unknown custom tag ${h}; use one of ${f}`);
      }
      return o.includes(u) || o.push(u), o;
    }, []);
  }
  const qb = (n, e) => n.key < e.key ? -1 : n.key > e.key ? 1 : 0;
  class jl {
    constructor({ compat: e, customTags: t, merge: r, resolveKnownTags: i, schema: o, sortMapEntries: c, toStringDefaults: u }) {
      this.compat = Array.isArray(e) ? ka(e, "compat") : e ? ka(null, e) : null, this.name = typeof o == "string" && o || "core", this.knownTags = i ? jb : {}, this.tags = ka(t, this.name, r), this.toStringOptions = u ?? null, Object.defineProperty(this, Rr, {
        value: Fi
      }), Object.defineProperty(this, ar, {
        value: Oo
      }), Object.defineProperty(this, Ri, {
        value: Di
      }), this.sortMapEntries = typeof c == "function" ? c : c === true ? qb : null;
    }
    clone() {
      const e = Object.create(jl.prototype, Object.getOwnPropertyDescriptors(this));
      return e.tags = this.tags.slice(), e;
    }
  }
  function Gb(n, e) {
    var _a2;
    const t = [];
    let r = e.directives === true;
    if (e.directives !== false && n.directives) {
      const h = n.directives.toString(n);
      h ? (t.push(h), r = true) : n.directives.docStart && (r = true);
    }
    r && t.push("---");
    const i = Cd(n, e), { commentString: o } = i.options;
    if (n.commentBefore) {
      t.length !== 1 && t.unshift("");
      const h = o(n.commentBefore);
      t.unshift(pr(h, ""));
    }
    let c = false, u = null;
    if (n.contents) {
      if (nn(n.contents)) {
        if (n.contents.spaceBefore && r && t.push(""), n.contents.commentBefore) {
          const w = o(n.contents.commentBefore);
          t.push(pr(w, ""));
        }
        i.forceBlockIndent = !!n.comment, u = n.contents.comment;
      }
      const h = u ? void 0 : () => c = true;
      let f = Pi(n.contents, i, () => u = null, h);
      u && (f += Xr(f, "", o(u))), (f[0] === "|" || f[0] === ">") && t[t.length - 1] === "---" ? t[t.length - 1] = `--- ${f}` : t.push(f);
    } else t.push(Pi(n.contents, i));
    if ((_a2 = n.directives) == null ? void 0 : _a2.docEnd) if (n.comment) {
      const h = o(n.comment);
      h.includes(`
`) ? (t.push("..."), t.push(pr(h, ""))) : t.push(`... ${h}`);
    } else t.push("...");
    else {
      let h = n.comment;
      h && c && (h = h.replace(/^\n+/, "")), h && ((!c || u) && t[t.length - 1] !== "" && t.push(""), t.push(pr(o(h), "")));
    }
    return t.join(`
`) + `
`;
  }
  class ws {
    constructor(e, t, r) {
      this.commentBefore = null, this.comment = null, this.errors = [], this.warnings = [], Object.defineProperty(this, Vn, {
        value: al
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
      (r == null ? void 0 : r._directives) ? (this.directives = r._directives.atDocument(), this.directives.yaml.explicit && (c = this.directives.yaml.version)) : this.directives = new An({
        version: c
      }), this.setSchema(c, r), this.contents = e === void 0 ? null : this.createNode(e, i, r);
    }
    clone() {
      const e = Object.create(ws.prototype, {
        [Vn]: {
          value: al
        }
      });
      return e.commentBefore = this.commentBefore, e.comment = this.comment, e.errors = this.errors.slice(), e.warnings = this.warnings.slice(), e.options = Object.assign({}, this.options), this.directives && (e.directives = this.directives.clone()), e.schema = this.schema.clone(), e.contents = nn(this.contents) ? this.contents.clone(e.schema) : this.contents, this.range && (e.range = this.range.slice()), e;
    }
    add(e) {
      ui(this.contents) && this.contents.add(e);
    }
    addIn(e, t) {
      ui(this.contents) && this.contents.addIn(e, t);
    }
    createAlias(e, t) {
      if (!e.anchor) {
        const r = Td(this);
        e.anchor = !t || r.has(t) ? Ed(t || "a", r) : t;
      }
      return new Fl(e.anchor);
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
      const { aliasDuplicateObjects: o, anchorPrefix: c, flow: u, keepUndefined: h, onTagObj: f, tag: w } = r ?? {}, { onAnchor: v, setAnchors: g, sourceObjects: S } = _b(this, c || "a"), k = {
        aliasDuplicateObjects: o ?? true,
        keepUndefined: h ?? false,
        onAnchor: v,
        onTagObj: f,
        replacer: i,
        schema: this.schema,
        sourceObjects: S
      }, y = us(e, w, k);
      return u && en(y) && (y.flow = true), g(), y;
    }
    createPair(e, t, r = {}) {
      const i = this.createNode(e, null, r), o = this.createNode(t, null, r);
      return new Pn(i, o);
    }
    delete(e) {
      return ui(this.contents) ? this.contents.delete(e) : false;
    }
    deleteIn(e) {
      return Gi(e) ? this.contents == null ? false : (this.contents = null, true) : ui(this.contents) ? this.contents.deleteIn(e) : false;
    }
    get(e, t) {
      return en(this.contents) ? this.contents.get(e, t) : void 0;
    }
    getIn(e, t) {
      return Gi(e) ? !t && $t(this.contents) ? this.contents.value : this.contents : en(this.contents) ? this.contents.getIn(e, t) : void 0;
    }
    has(e) {
      return en(this.contents) ? this.contents.has(e) : false;
    }
    hasIn(e) {
      return Gi(e) ? this.contents !== void 0 : en(this.contents) ? this.contents.hasIn(e) : false;
    }
    set(e, t) {
      this.contents == null ? this.contents = ko(this.schema, [
        e
      ], t) : ui(this.contents) && this.contents.set(e, t);
    }
    setIn(e, t) {
      Gi(e) ? this.contents = t : this.contents == null ? this.contents = ko(this.schema, Array.from(e), t) : ui(this.contents) && this.contents.setIn(e, t);
    }
    setSchema(e, t = {}) {
      typeof e == "number" && (e = String(e));
      let r;
      switch (e) {
        case "1.1":
          this.directives ? this.directives.yaml.version = "1.1" : this.directives = new An({
            version: "1.1"
          }), r = {
            resolveKnownTags: false,
            schema: "yaml-1.1"
          };
          break;
        case "1.2":
        case "next":
          this.directives ? this.directives.yaml.version = e : this.directives = new An({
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
      else if (r) this.schema = new jl(Object.assign(r, t));
      else throw new Error("With a null YAML version, the { schema: Schema } option is required");
    }
    toJS({ json: e, jsonArg: t, mapAsMap: r, maxAliasCount: i, onAnchor: o, reviver: c } = {}) {
      const u = {
        anchors: /* @__PURE__ */ new Map(),
        doc: this,
        keep: !e,
        mapAsMap: r === true,
        mapKeyWarned: false,
        maxAliasCount: typeof i == "number" ? i : 100
      }, h = Hn(this.contents, t ?? "", u);
      if (typeof o == "function") for (const { count: f, res: w } of u.anchors.values()) o(w, f);
      return typeof c == "function" ? gi(c, {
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
      return Gb(this, e);
    }
  }
  function ui(n) {
    if (en(n)) return true;
    throw new Error("Expected a YAML collection as document contents");
  }
  class Jd extends Error {
    constructor(e, t, r, i) {
      super(), this.name = e, this.code = r, this.message = i, this.pos = t;
    }
  }
  class Xi extends Jd {
    constructor(e, t, r) {
      super("YAMLParseError", e, t, r);
    }
  }
  class Xb extends Jd {
    constructor(e, t, r) {
      super("YAMLWarning", e, t, r);
    }
  }
  const ru = (n, e) => (t) => {
    if (t.pos[0] === -1) return;
    t.linePos = t.pos.map((u) => e.linePos(u));
    const { line: r, col: i } = t.linePos[0];
    t.message += ` at line ${r}, column ${i}`;
    let o = i - 1, c = n.substring(e.lineStarts[r - 1], e.lineStarts[r]).replace(/[\n\r]+$/, "");
    if (o >= 60 && c.length > 80) {
      const u = Math.min(o - 39, c.length - 79);
      c = "\u2026" + c.substring(u), o -= u - 1;
    }
    if (c.length > 80 && (c = c.substring(0, 79) + "\u2026"), r > 1 && /^ *$/.test(c.substring(0, o))) {
      let u = n.substring(e.lineStarts[r - 2], e.lineStarts[r - 1]);
      u.length > 80 && (u = u.substring(0, 79) + `\u2026
`), c = u + c;
    }
    if (/[^ ]/.test(c)) {
      let u = 1;
      const h = t.linePos[1];
      (h == null ? void 0 : h.line) === r && h.col > i && (u = Math.max(1, Math.min(h.col - i, 80 - o)));
      const f = " ".repeat(o) + "^".repeat(u);
      t.message += `:

${c}
${f}
`;
    }
  };
  function Mi(n, { flow: e, indicator: t, next: r, offset: i, onError: o, parentIndent: c, startOnNewline: u }) {
    let h = false, f = u, w = u, v = "", g = "", S = false, k = false, y = null, T = null, L = null, A = null, $ = null, x = null, R = null;
    for (const W of n) switch (k && (W.type !== "space" && W.type !== "newline" && W.type !== "comma" && o(W.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), k = false), y && (f && W.type !== "comment" && W.type !== "newline" && o(y, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), y = null), W.type) {
      case "space":
        !e && (t !== "doc-start" || (r == null ? void 0 : r.type) !== "flow-collection") && W.source.includes("	") && (y = W), w = true;
        break;
      case "comment": {
        w || o(W, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
        const le = W.source.substring(1) || " ";
        v ? v += g + le : v = le, g = "", f = false;
        break;
      }
      case "newline":
        f ? v ? v += W.source : (!x || t !== "seq-item-ind") && (h = true) : g += W.source, f = true, S = true, (T || L) && (A = W), w = true;
        break;
      case "anchor":
        T && o(W, "MULTIPLE_ANCHORS", "A node can have at most one anchor"), W.source.endsWith(":") && o(W.offset + W.source.length - 1, "BAD_ALIAS", "Anchor ending in : is ambiguous", true), T = W, R ?? (R = W.offset), f = false, w = false, k = true;
        break;
      case "tag": {
        L && o(W, "MULTIPLE_TAGS", "A node can have at most one tag"), L = W, R ?? (R = W.offset), f = false, w = false, k = true;
        break;
      }
      case t:
        (T || L) && o(W, "BAD_PROP_ORDER", `Anchors and tags must be after the ${W.source} indicator`), x && o(W, "UNEXPECTED_TOKEN", `Unexpected ${W.source} in ${e ?? "collection"}`), x = W, f = t === "seq-item-ind" || t === "explicit-key-ind", w = false;
        break;
      case "comma":
        if (e) {
          $ && o(W, "UNEXPECTED_TOKEN", `Unexpected , in ${e}`), $ = W, f = false, w = false;
          break;
        }
      default:
        o(W, "UNEXPECTED_TOKEN", `Unexpected ${W.type} token`), f = false, w = false;
    }
    const O = n[n.length - 1], z = O ? O.offset + O.source.length : i;
    return k && r && r.type !== "space" && r.type !== "newline" && r.type !== "comma" && (r.type !== "scalar" || r.source !== "") && o(r.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), y && (f && y.indent <= c || (r == null ? void 0 : r.type) === "block-map" || (r == null ? void 0 : r.type) === "block-seq") && o(y, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), {
      comma: $,
      found: x,
      spaceBefore: h,
      comment: v,
      hasNewline: S,
      anchor: T,
      tag: L,
      newlineAfterProp: A,
      end: z,
      start: R ?? z
    };
  }
  function ds(n) {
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
          if (ds(e.key) || ds(e.value)) return true;
        }
        return false;
      default:
        return true;
    }
  }
  function dl(n, e, t) {
    if ((e == null ? void 0 : e.type) === "flow-collection") {
      const r = e.end[0];
      r.indent === n && (r.source === "]" || r.source === "}") && ds(e) && t(r, "BAD_INDENT", "Flow end indicator should be more indented than parent", true);
    }
  }
  function Zd(n, e, t) {
    const { uniqueKeys: r } = n.options;
    if (r === false) return false;
    const i = typeof r == "function" ? r : (o, c) => o === c || $t(o) && $t(c) && o.value === c.value;
    return e.some((o) => i(o.key, t));
  }
  const iu = "All mapping items must start at the same column";
  function Kb({ composeNode: n, composeEmptyNode: e }, t, r, i, o) {
    var _a2;
    const c = (o == null ? void 0 : o.nodeClass) ?? zn, u = new c(t.schema);
    t.atRoot && (t.atRoot = false);
    let h = r.offset, f = null;
    for (const w of r.items) {
      const { start: v, key: g, sep: S, value: k } = w, y = Mi(v, {
        indicator: "explicit-key-ind",
        next: g ?? (S == null ? void 0 : S[0]),
        offset: h,
        onError: i,
        parentIndent: r.indent,
        startOnNewline: true
      }), T = !y.found;
      if (T) {
        if (g && (g.type === "block-seq" ? i(h, "BLOCK_AS_IMPLICIT_KEY", "A block sequence may not be used as an implicit map key") : "indent" in g && g.indent !== r.indent && i(h, "BAD_INDENT", iu)), !y.anchor && !y.tag && !S) {
          f = y.end, y.comment && (u.comment ? u.comment += `
` + y.comment : u.comment = y.comment);
          continue;
        }
        (y.newlineAfterProp || ds(g)) && i(g ?? v[v.length - 1], "MULTILINE_IMPLICIT_KEY", "Implicit keys need to be on a single line");
      } else ((_a2 = y.found) == null ? void 0 : _a2.indent) !== r.indent && i(h, "BAD_INDENT", iu);
      t.atKey = true;
      const L = y.end, A = g ? n(t, g, y, i) : e(t, L, v, null, y, i);
      t.schema.compat && dl(r.indent, g, i), t.atKey = false, Zd(t, u.items, A) && i(L, "DUPLICATE_KEY", "Map keys must be unique");
      const $ = Mi(S ?? [], {
        indicator: "map-value-ind",
        next: k,
        offset: A.range[2],
        onError: i,
        parentIndent: r.indent,
        startOnNewline: !g || g.type === "block-scalar"
      });
      if (h = $.end, $.found) {
        T && ((k == null ? void 0 : k.type) === "block-map" && !$.hasNewline && i(h, "BLOCK_AS_IMPLICIT_KEY", "Nested mappings are not allowed in compact mappings"), t.options.strict && y.start < $.found.offset - 1024 && i(A.range, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));
        const x = k ? n(t, k, $, i) : e(t, h, S, null, $, i);
        t.schema.compat && dl(r.indent, k, i), h = x.range[2];
        const R = new Pn(A, x);
        t.options.keepSourceTokens && (R.srcToken = w), u.items.push(R);
      } else {
        T && i(A.range, "MISSING_CHAR", "Implicit map keys need to be followed by map values"), $.comment && (A.comment ? A.comment += `
` + $.comment : A.comment = $.comment);
        const x = new Pn(A);
        t.options.keepSourceTokens && (x.srcToken = w), u.items.push(x);
      }
    }
    return f && f < h && i(f, "IMPOSSIBLE", "Map comment with trailing content"), u.range = [
      r.offset,
      h,
      f ?? h
    ], u;
  }
  function Jb({ composeNode: n, composeEmptyNode: e }, t, r, i, o) {
    const c = (o == null ? void 0 : o.nodeClass) ?? ei, u = new c(t.schema);
    t.atRoot && (t.atRoot = false), t.atKey && (t.atKey = false);
    let h = r.offset, f = null;
    for (const { start: w, value: v } of r.items) {
      const g = Mi(w, {
        indicator: "seq-item-ind",
        next: v,
        offset: h,
        onError: i,
        parentIndent: r.indent,
        startOnNewline: true
      });
      if (!g.found) if (g.anchor || g.tag || v) (v == null ? void 0 : v.type) === "block-seq" ? i(g.end, "BAD_INDENT", "All sequence items must start at the same column") : i(h, "MISSING_CHAR", "Sequence item without - indicator");
      else {
        f = g.end, g.comment && (u.comment = g.comment);
        continue;
      }
      const S = v ? n(t, v, g, i) : e(t, g.end, w, null, g, i);
      t.schema.compat && dl(r.indent, v, i), h = S.range[2], u.items.push(S);
    }
    return u.range = [
      r.offset,
      h,
      f ?? h
    ], u;
  }
  function Ss(n, e, t, r) {
    let i = "";
    if (n) {
      let o = false, c = "";
      for (const u of n) {
        const { source: h, type: f } = u;
        switch (f) {
          case "space":
            o = true;
            break;
          case "comment": {
            t && !o && r(u, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
            const w = h.substring(1) || " ";
            i ? i += c + w : i = w, c = "";
            break;
          }
          case "newline":
            i && (c += h), o = true;
            break;
          default:
            r(u, "UNEXPECTED_TOKEN", `Unexpected ${f} at node end`);
        }
        e += h.length;
      }
    }
    return {
      comment: i,
      offset: e
    };
  }
  const xa = "Block collections are not allowed within flow collections", Ta = (n) => n && (n.type === "block-map" || n.type === "block-seq");
  function Zb({ composeNode: n, composeEmptyNode: e }, t, r, i, o) {
    var _a2;
    const c = r.start.source === "{", u = c ? "flow map" : "flow sequence", h = (o == null ? void 0 : o.nodeClass) ?? (c ? zn : ei), f = new h(t.schema);
    f.flow = true;
    const w = t.atRoot;
    w && (t.atRoot = false), t.atKey && (t.atKey = false);
    let v = r.offset + r.start.source.length;
    for (let T = 0; T < r.items.length; ++T) {
      const L = r.items[T], { start: A, key: $, sep: x, value: R } = L, O = Mi(A, {
        flow: u,
        indicator: "explicit-key-ind",
        next: $ ?? (x == null ? void 0 : x[0]),
        offset: v,
        onError: i,
        parentIndent: r.indent,
        startOnNewline: false
      });
      if (!O.found) {
        if (!O.anchor && !O.tag && !x && !R) {
          T === 0 && O.comma ? i(O.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${u}`) : T < r.items.length - 1 && i(O.start, "UNEXPECTED_TOKEN", `Unexpected empty item in ${u}`), O.comment && (f.comment ? f.comment += `
` + O.comment : f.comment = O.comment), v = O.end;
          continue;
        }
        !c && t.options.strict && ds($) && i($, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
      }
      if (T === 0) O.comma && i(O.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${u}`);
      else if (O.comma || i(O.start, "MISSING_CHAR", `Missing , between ${u} items`), O.comment) {
        let z = "";
        e: for (const W of A) switch (W.type) {
          case "comma":
          case "space":
            break;
          case "comment":
            z = W.source.substring(1);
            break e;
          default:
            break e;
        }
        if (z) {
          let W = f.items[f.items.length - 1];
          rn(W) && (W = W.value ?? W.key), W.comment ? W.comment += `
` + z : W.comment = z, O.comment = O.comment.substring(z.length + 1);
        }
      }
      if (!c && !x && !O.found) {
        const z = R ? n(t, R, O, i) : e(t, O.end, x, null, O, i);
        f.items.push(z), v = z.range[2], Ta(R) && i(z.range, "BLOCK_IN_FLOW", xa);
      } else {
        t.atKey = true;
        const z = O.end, W = $ ? n(t, $, O, i) : e(t, z, A, null, O, i);
        Ta($) && i(W.range, "BLOCK_IN_FLOW", xa), t.atKey = false;
        const le = Mi(x ?? [], {
          flow: u,
          indicator: "map-value-ind",
          next: R,
          offset: W.range[2],
          onError: i,
          parentIndent: r.indent,
          startOnNewline: false
        });
        if (le.found) {
          if (!c && !O.found && t.options.strict) {
            if (x) for (const Z of x) {
              if (Z === le.found) break;
              if (Z.type === "newline") {
                i(Z, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
                break;
              }
            }
            O.start < le.found.offset - 1024 && i(le.found, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit flow sequence key");
          }
        } else R && ("source" in R && ((_a2 = R.source) == null ? void 0 : _a2[0]) === ":" ? i(R, "MISSING_CHAR", `Missing space after : in ${u}`) : i(le.start, "MISSING_CHAR", `Missing , or : between ${u} items`));
        const pe = R ? n(t, R, le, i) : le.found ? e(t, le.end, x, null, le, i) : null;
        pe ? Ta(R) && i(pe.range, "BLOCK_IN_FLOW", xa) : le.comment && (W.comment ? W.comment += `
` + le.comment : W.comment = le.comment);
        const Se = new Pn(W, pe);
        if (t.options.keepSourceTokens && (Se.srcToken = L), c) {
          const Z = f;
          Zd(t, Z.items, W) && i(z, "DUPLICATE_KEY", "Map keys must be unique"), Z.items.push(Se);
        } else {
          const Z = new zn(t.schema);
          Z.flow = true, Z.items.push(Se);
          const ce = (pe ?? W).range;
          Z.range = [
            W.range[0],
            ce[1],
            ce[2]
          ], f.items.push(Z);
        }
        v = pe ? pe.range[2] : le.end;
      }
    }
    const g = c ? "}" : "]", [S, ...k] = r.end;
    let y = v;
    if ((S == null ? void 0 : S.source) === g) y = S.offset + S.source.length;
    else {
      const T = u[0].toUpperCase() + u.substring(1), L = w ? `${T} must end with a ${g}` : `${T} in block collection must be sufficiently indented and end with a ${g}`;
      i(v, w ? "MISSING_CHAR" : "BAD_INDENT", L), S && S.source.length !== 1 && k.unshift(S);
    }
    if (k.length > 0) {
      const T = Ss(k, y, t.options.strict, i);
      T.comment && (f.comment ? f.comment += `
` + T.comment : f.comment = T.comment), f.range = [
        r.offset,
        y,
        T.offset
      ];
    } else f.range = [
      r.offset,
      y,
      y
    ];
    return f;
  }
  function Ea(n, e, t, r, i, o) {
    const c = t.type === "block-map" ? Kb(n, e, t, r, o) : t.type === "block-seq" ? Jb(n, e, t, r, o) : Zb(n, e, t, r, o), u = c.constructor;
    return i === "!" || i === u.tagName ? (c.tag = u.tagName, c) : (i && (c.tag = i), c);
  }
  function Qb(n, e, t, r, i) {
    var _a2;
    const o = r.tag, c = o ? e.directives.tagName(o.source, (g) => i(o, "TAG_RESOLVE_FAILED", g)) : null;
    if (t.type === "block-seq") {
      const { anchor: g, newlineAfterProp: S } = r, k = g && o ? g.offset > o.offset ? g : o : g ?? o;
      k && (!S || S.offset < k.offset) && i(k, "MISSING_CHAR", "Missing newline after block sequence props");
    }
    const u = t.type === "block-map" ? "map" : t.type === "block-seq" ? "seq" : t.start.source === "{" ? "map" : "seq";
    if (!o || !c || c === "!" || c === zn.tagName && u === "map" || c === ei.tagName && u === "seq") return Ea(n, e, t, i, c);
    let h = e.schema.tags.find((g) => g.tag === c && g.collection === u);
    if (!h) {
      const g = e.schema.knownTags[c];
      if ((g == null ? void 0 : g.collection) === u) e.schema.tags.push(Object.assign({}, g, {
        default: false
      })), h = g;
      else return g ? i(o, "BAD_COLLECTION_TYPE", `${g.tag} used for ${u} collection, but expects ${g.collection ?? "scalar"}`, true) : i(o, "TAG_RESOLVE_FAILED", `Unresolved tag: ${c}`, true), Ea(n, e, t, i, c);
    }
    const f = Ea(n, e, t, i, c, h), w = ((_a2 = h.resolve) == null ? void 0 : _a2.call(h, f, (g) => i(o, "TAG_RESOLVE_FAILED", g), e.options)) ?? f, v = nn(w) ? w : new tt(w);
    return v.range = f.range, v.tag = c, (h == null ? void 0 : h.format) && (v.format = h.format), v;
  }
  function ew(n, e, t) {
    const r = e.offset, i = tw(e, n.options.strict, t);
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
    const o = i.mode === ">" ? tt.BLOCK_FOLDED : tt.BLOCK_LITERAL, c = e.source ? nw(e.source) : [];
    let u = c.length;
    for (let y = c.length - 1; y >= 0; --y) {
      const T = c[y][1];
      if (T === "" || T === "\r") u = y;
      else break;
    }
    if (u === 0) {
      const y = i.chomp === "+" && c.length > 0 ? `
`.repeat(Math.max(1, c.length - 1)) : "";
      let T = r + i.length;
      return e.source && (T += e.source.length), {
        value: y,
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
    for (let y = 0; y < u; ++y) {
      const [T, L] = c[y];
      if (L === "" || L === "\r") i.indent === 0 && T.length > h && (h = T.length);
      else {
        T.length < h && t(f + T.length, "MISSING_CHAR", "Block scalars with more-indented leading empty lines must use an explicit indentation indicator"), i.indent === 0 && (h = T.length), w = y, h === 0 && !n.atRoot && t(f, "BAD_INDENT", "Block scalar values in collections must be indented");
        break;
      }
      f += T.length + L.length + 1;
    }
    for (let y = c.length - 1; y >= u; --y) c[y][0].length > h && (u = y + 1);
    let v = "", g = "", S = false;
    for (let y = 0; y < w; ++y) v += c[y][0].slice(h) + `
`;
    for (let y = w; y < u; ++y) {
      let [T, L] = c[y];
      f += T.length + L.length + 1;
      const A = L[L.length - 1] === "\r";
      if (A && (L = L.slice(0, -1)), L && T.length < h) {
        const x = `Block scalar lines must not be less indented than their ${i.indent ? "explicit indentation indicator" : "first line"}`;
        t(f - L.length - (A ? 2 : 1), "BAD_INDENT", x), T = "";
      }
      o === tt.BLOCK_LITERAL ? (v += g + T.slice(h) + L, g = `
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
        for (let y = u; y < c.length; ++y) v += `
` + c[y][0].slice(h);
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
  function tw({ offset: n, props: e }, t, r) {
    if (e[0].type !== "block-scalar-header") return r(e[0], "IMPOSSIBLE", "Block scalar header not found"), null;
    const { source: i } = e[0], o = i[0];
    let c = 0, u = "", h = -1;
    for (let g = 1; g < i.length; ++g) {
      const S = i[g];
      if (!u && (S === "-" || S === "+")) u = S;
      else {
        const k = Number(S);
        !c && k ? c = k : h === -1 && (h = n + g);
      }
    }
    h !== -1 && r(h, "UNEXPECTED_TOKEN", `Block scalar header includes extra characters: ${i}`);
    let f = false, w = "", v = i.length;
    for (let g = 1; g < e.length; ++g) {
      const S = e[g];
      switch (S.type) {
        case "space":
          f = true;
        case "newline":
          v += S.source.length;
          break;
        case "comment":
          t && !f && r(S, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters"), v += S.source.length, w = S.source.substring(1);
          break;
        case "error":
          r(S, "UNEXPECTED_TOKEN", S.message), v += S.source.length;
          break;
        default: {
          const k = `Unexpected token in block scalar header: ${S.type}`;
          r(S, "UNEXPECTED_TOKEN", k);
          const y = S.source;
          y && typeof y == "string" && (v += y.length);
        }
      }
    }
    return {
      mode: o,
      indent: c,
      chomp: u,
      comment: w,
      length: v
    };
  }
  function nw(n) {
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
  function rw(n, e, t) {
    const { offset: r, type: i, source: o, end: c } = n;
    let u, h;
    const f = (g, S, k) => t(r + g, S, k);
    switch (i) {
      case "scalar":
        u = tt.PLAIN, h = iw(o, f);
        break;
      case "single-quoted-scalar":
        u = tt.QUOTE_SINGLE, h = sw(o, f);
        break;
      case "double-quoted-scalar":
        u = tt.QUOTE_DOUBLE, h = ow(o, f);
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
    const w = r + o.length, v = Ss(c, w, e, t);
    return {
      value: h,
      type: u,
      comment: v.comment,
      range: [
        r,
        w,
        v.offset
      ]
    };
  }
  function iw(n, e) {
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
    return t && e(0, "BAD_SCALAR_START", `Plain value cannot start with ${t}`), Qd(n);
  }
  function sw(n, e) {
    return (n[n.length - 1] !== "'" || n.length === 1) && e(n.length, "MISSING_CHAR", "Missing closing 'quote"), Qd(n.slice(1, -1)).replace(/''/g, "'");
  }
  function Qd(n) {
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
    const u = /[ \t]*(.*)/sy;
    return u.lastIndex = c, r = u.exec(n), i + o + ((r == null ? void 0 : r[1]) ?? "");
  }
  function ow(n, e) {
    let t = "";
    for (let r = 1; r < n.length - 1; ++r) {
      const i = n[r];
      if (!(i === "\r" && n[r + 1] === `
`)) if (i === `
`) {
        const { fold: o, offset: c } = aw(n, r);
        t += o, r = c;
      } else if (i === "\\") {
        let o = n[++r];
        const c = lw[o];
        if (c) t += c;
        else if (o === `
`) for (o = n[r + 1]; o === " " || o === "	"; ) o = n[++r + 1];
        else if (o === "\r" && n[r + 1] === `
`) for (o = n[++r + 1]; o === " " || o === "	"; ) o = n[++r + 1];
        else if (o === "x" || o === "u" || o === "U") {
          const u = o === "x" ? 2 : o === "u" ? 4 : 8;
          t += cw(n, r + 1, u, e), r += u;
        } else {
          const u = n.substr(r - 1, 2);
          e(r - 1, "BAD_DQ_ESCAPE", `Invalid escape sequence ${u}`), t += u;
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
  function aw(n, e) {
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
  const lw = {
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
  function cw(n, e, t, r) {
    const i = n.substr(e, t), c = i.length === t && /^[0-9a-fA-F]+$/.test(i) ? parseInt(i, 16) : NaN;
    try {
      return String.fromCodePoint(c);
    } catch {
      const u = n.substr(e - 2, t + 2);
      return r(e - 2, "BAD_DQ_ESCAPE", `Invalid escape sequence ${u}`), u;
    }
  }
  function ef(n, e, t, r) {
    const { value: i, type: o, comment: c, range: u } = e.type === "block-scalar" ? ew(n, e, r) : rw(e, n.options.strict, r), h = t ? n.directives.tagName(t.source, (v) => r(t, "TAG_RESOLVE_FAILED", v)) : null;
    let f;
    n.options.stringKeys && n.atKey ? f = n.schema[ar] : h ? f = uw(n.schema, i, h, t, r) : e.type === "scalar" ? f = dw(n, i, e, r) : f = n.schema[ar];
    let w;
    try {
      const v = f.resolve(i, (g) => r(t ?? e, "TAG_RESOLVE_FAILED", g), n.options);
      w = $t(v) ? v : new tt(v);
    } catch (v) {
      const g = v instanceof Error ? v.message : String(v);
      r(t ?? e, "TAG_RESOLVE_FAILED", g), w = new tt(i);
    }
    return w.range = u, w.source = i, o && (w.type = o), h && (w.tag = h), f.format && (w.format = f.format), c && (w.comment = c), w;
  }
  function uw(n, e, t, r, i) {
    var _a2;
    if (t === "!") return n[ar];
    const o = [];
    for (const u of n.tags) if (!u.collection && u.tag === t) if (u.default && u.test) o.push(u);
    else return u;
    for (const u of o) if ((_a2 = u.test) == null ? void 0 : _a2.test(e)) return u;
    const c = n.knownTags[t];
    return c && !c.collection ? (n.tags.push(Object.assign({}, c, {
      default: false,
      test: void 0
    })), c) : (i(r, "TAG_RESOLVE_FAILED", `Unresolved tag: ${t}`, t !== "tag:yaml.org,2002:str"), n[ar]);
  }
  function dw({ atKey: n, directives: e, schema: t }, r, i, o) {
    const c = t.tags.find((u) => {
      var _a2;
      return (u.default === true || n && u.default === "key") && ((_a2 = u.test) == null ? void 0 : _a2.test(r));
    }) || t[ar];
    if (t.compat) {
      const u = t.compat.find((h) => {
        var _a2;
        return h.default && ((_a2 = h.test) == null ? void 0 : _a2.test(r));
      }) ?? t[ar];
      if (c.tag !== u.tag) {
        const h = e.tagString(c.tag), f = e.tagString(u.tag), w = `Value may be parsed as either ${h} or ${f}`;
        o(i, "TAG_RESOLVE_FAILED", w, true);
      }
    }
    return c;
  }
  function fw(n, e, t) {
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
  const hw = {
    composeNode: tf,
    composeEmptyNode: ql
  };
  function tf(n, e, t, r) {
    const i = n.atKey, { spaceBefore: o, comment: c, anchor: u, tag: h } = t;
    let f, w = true;
    switch (e.type) {
      case "alias":
        f = pw(n, e, r), (u || h) && r(e, "ALIAS_PROPS", "An alias node must not specify any properties");
        break;
      case "scalar":
      case "single-quoted-scalar":
      case "double-quoted-scalar":
      case "block-scalar":
        f = ef(n, e, h, r), u && (f.anchor = u.source.substring(1));
        break;
      case "block-map":
      case "block-seq":
      case "flow-collection":
        try {
          f = Qb(hw, n, e, t, r), u && (f.anchor = u.source.substring(1));
        } catch (v) {
          const g = v instanceof Error ? v.message : String(v);
          r(e, "RESOURCE_EXHAUSTION", g);
        }
        break;
      default: {
        const v = e.type === "error" ? e.message : `Unsupported token (type: ${e.type})`;
        r(e, "UNEXPECTED_TOKEN", v), w = false;
      }
    }
    return f ?? (f = ql(n, e.offset, void 0, null, t, r)), u && f.anchor === "" && r(u, "BAD_ALIAS", "Anchor cannot be an empty string"), i && n.options.stringKeys && (!$t(f) || typeof f.value != "string" || f.tag && f.tag !== "tag:yaml.org,2002:str") && r(h ?? e, "NON_STRING_KEY", "With stringKeys, all keys must be strings"), o && (f.spaceBefore = true), c && (e.type === "scalar" && e.source === "" ? f.comment = c : f.commentBefore = c), n.options.keepSourceTokens && w && (f.srcToken = e), f;
  }
  function ql(n, e, t, r, { spaceBefore: i, comment: o, anchor: c, tag: u, end: h }, f) {
    const w = {
      type: "scalar",
      offset: fw(e, t, r),
      indent: -1,
      source: ""
    }, v = ef(n, w, u, f);
    return c && (v.anchor = c.source.substring(1), v.anchor === "" && f(c, "BAD_ALIAS", "Anchor cannot be an empty string")), i && (v.spaceBefore = true), o && (v.comment = o, v.range[2] = h), v;
  }
  function pw({ options: n }, { offset: e, source: t, end: r }, i) {
    const o = new Fl(t.substring(1));
    o.source === "" && i(e, "BAD_ALIAS", "Alias cannot be an empty string"), o.source.endsWith(":") && i(e + t.length - 1, "BAD_ALIAS", "Alias ending in : is ambiguous", true);
    const c = e + t.length, u = Ss(r, c, n.strict, i);
    return o.range = [
      e,
      c,
      u.offset
    ], u.comment && (o.comment = u.comment), o;
  }
  function mw(n, e, { offset: t, start: r, value: i, end: o }, c) {
    const u = Object.assign({
      _directives: e
    }, n), h = new ws(void 0, u), f = {
      atKey: false,
      atRoot: true,
      directives: h.directives,
      options: h.options,
      schema: h.schema
    }, w = Mi(r, {
      indicator: "doc-start",
      next: i ?? (o == null ? void 0 : o[0]),
      offset: t,
      onError: c,
      parentIndent: 0,
      startOnNewline: true
    });
    w.found && (h.directives.docStart = true, i && (i.type === "block-map" || i.type === "block-seq") && !w.hasNewline && c(w.end, "MISSING_CHAR", "Block collection cannot start on same line with directives-end marker")), h.contents = i ? tf(f, i, w, c) : ql(f, w.end, r, null, w, c);
    const v = h.contents.range[2], g = Ss(o, v, false, c);
    return g.comment && (h.comment = g.comment), h.range = [
      t,
      v,
      g.offset
    ], h;
  }
  function Vi(n) {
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
  function su(n) {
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
  class gw {
    constructor(e = {}) {
      this.doc = null, this.atDirectives = false, this.prelude = [], this.errors = [], this.warnings = [], this.onError = (t, r, i, o) => {
        const c = Vi(t);
        o ? this.warnings.push(new Xb(c, r, i)) : this.errors.push(new Xi(c, r, i));
      }, this.directives = new An({
        version: e.version || "1.2"
      }), this.options = e;
    }
    decorate(e, t) {
      const { comment: r, afterEmptyLine: i } = su(this.prelude);
      if (r) {
        const o = e.contents;
        if (t) e.comment = e.comment ? `${e.comment}
${r}` : r;
        else if (i || e.directives.docStart || !o) e.commentBefore = r;
        else if (en(o) && !o.flow && o.items.length > 0) {
          let c = o.items[0];
          rn(c) && (c = c.key);
          const u = c.commentBefore;
          c.commentBefore = u ? `${r}
${u}` : r;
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
        comment: su(this.prelude).comment,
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
            const o = Vi(e);
            o[0] += t, this.onError(o, "BAD_DIRECTIVE", r, i);
          }), this.prelude.push(e.source), this.atDirectives = true;
          break;
        case "document": {
          const t = mw(this.options, this.directives, e, this.onError);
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
          const t = e.source ? `${e.message}: ${JSON.stringify(e.source)}` : e.message, r = new Xi(Vi(e), "UNEXPECTED_TOKEN", t);
          this.atDirectives || !this.doc ? this.errors.push(r) : this.doc.errors.push(r);
          break;
        }
        case "doc-end": {
          if (!this.doc) {
            const r = "Unexpected doc-end without preceding document";
            this.errors.push(new Xi(Vi(e), "UNEXPECTED_TOKEN", r));
            break;
          }
          this.doc.directives.docEnd = true;
          const t = Ss(e.end, e.offset + e.source.length, this.doc.options.strict, this.onError);
          if (this.decorate(this.doc, true), t.comment) {
            const r = this.doc.comment;
            this.doc.comment = r ? `${r}
${t.comment}` : t.comment;
          }
          this.doc.range[2] = t.offset;
          break;
        }
        default:
          this.errors.push(new Xi(Vi(e), "UNEXPECTED_TOKEN", `Unsupported token ${e.type}`));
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
  const nf = "\uFEFF", rf = "", sf = "", fl = "";
  function vw(n) {
    switch (n) {
      case nf:
        return "byte-order-mark";
      case rf:
        return "doc-mode";
      case sf:
        return "flow-error-end";
      case fl:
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
  function Xn(n) {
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
  const ou = new Set("0123456789ABCDEFabcdef"), yw = new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"), Hs = new Set(",[]{}"), bw = new Set(` ,[]{}
\r	`), Aa = (n) => !n || bw.has(n);
  class ww {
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
        if ((r === "---" || r === "...") && Xn(this.buffer[e + 3])) return -1;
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
      if (e[0] === nf && (yield* this.pushCount(1), e = e.substring(1)), e[0] === "%") {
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
      return yield rf, yield* this.parseLineStart();
    }
    *parseLineStart() {
      const e = this.charAt(0);
      if (!e && !this.atEnd) return this.setNext("line-start");
      if (e === "-" || e === ".") {
        if (!this.atEnd && !this.hasChars(4)) return this.setNext("line-start");
        const t = this.peek(3);
        if ((t === "---" || t === "...") && Xn(this.charAt(3))) return yield* this.pushCount(3), this.indentValue = 0, this.indentNext = 0, t === "---" ? "doc" : "stream";
      }
      return this.indentValue = yield* this.pushSpaces(false), this.indentNext > this.indentValue && !Xn(this.charAt(1)) && (this.indentNext = this.indentValue), yield* this.parseBlockStart();
    }
    *parseBlockStart() {
      const [e, t] = this.peek(2);
      if (!t && !this.atEnd) return this.setNext("block-start");
      if ((e === "-" || e === "?" || e === ":") && Xn(t)) {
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
          return yield* this.pushUntil(Aa), "doc";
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
      if ((r !== -1 && r < this.indentNext && i[0] !== "#" || r === 0 && (i.startsWith("---") || i.startsWith("...")) && Xn(i[3])) && !(r === this.indentNext - 1 && this.flowLevel === 1 && (i[0] === "]" || i[0] === "}"))) return this.flowLevel = 0, yield sf, yield* this.parseLineStart();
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
          return yield* this.pushUntil(Aa), "flow";
        case '"':
        case "'":
          return this.flowKey = true, yield* this.parseQuotedScalar();
        case ":": {
          const c = this.charAt(1);
          if (this.flowKey || Xn(c) || c === ",") return this.flowKey = false, yield* this.pushCount(1), yield* this.pushSpaces(true), "flow";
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
      return yield* this.pushUntil((t) => Xn(t) || t === "#");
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
        const u = o;
        for (; c === " "; ) c = this.buffer[--o];
        if (c === `
` && o >= this.pos && o + 1 + t > u) e = o;
        else break;
      } while (true);
      return yield fl, yield* this.pushToIndex(e + 1, true), yield* this.parseLineStart();
    }
    *parsePlainScalar() {
      const e = this.flowLevel > 0;
      let t = this.pos - 1, r = this.pos - 1, i;
      for (; i = this.buffer[++r]; ) if (i === ":") {
        const o = this.buffer[r + 1];
        if (Xn(o) || e && Hs.has(o)) break;
        t = r;
      } else if (Xn(i)) {
        let o = this.buffer[r + 1];
        if (i === "\r" && (o === `
` ? (r += 1, i = `
`, o = this.buffer[r + 1]) : t = r), o === "#" || e && Hs.has(o)) break;
        if (i === `
`) {
          const c = this.continueScalar(r + 1);
          if (c === -1) break;
          r = Math.max(r, c - 2);
        }
      } else {
        if (e && Hs.has(i)) break;
        t = r;
      }
      return !i && !this.atEnd ? this.setNext("plain-scalar") : (yield fl, yield* this.pushToIndex(t + 1, true), e ? "flow" : "doc");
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
          return (yield* this.pushUntil(Aa)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
        case "-":
        case "?":
        case ":": {
          const e = this.flowLevel > 0, t = this.charAt(1);
          if (Xn(t) || e && Hs.has(t)) return e ? this.flowKey && (this.flowKey = false) : this.indentNext = this.indentValue + 1, (yield* this.pushCount(1)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
        }
      }
      return 0;
    }
    *pushTag() {
      if (this.charAt(1) === "<") {
        let e = this.pos + 2, t = this.buffer[e];
        for (; !Xn(t) && t !== ">"; ) t = this.buffer[++e];
        return yield* this.pushToIndex(t === ">" ? e + 1 : e, false);
      } else {
        let e = this.pos + 1, t = this.buffer[e];
        for (; t; ) if (yw.has(t)) t = this.buffer[++e];
        else if (t === "%" && ou.has(this.buffer[e + 1]) && ou.has(this.buffer[e + 2])) t = this.buffer[e += 3];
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
  class Sw {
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
  function au(n) {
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
  function of(n) {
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
  function Vs(n) {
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
  function di(n) {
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
  function lu(n) {
    if (n.start.type === "flow-seq-start") for (const e of n.items) e.sep && !e.value && !Pr(e.start, "explicit-key-ind") && !Pr(e.sep, "map-value-ind") && (e.key && (e.value = e.key), delete e.key, of(e.value) ? e.value.end ? Array.prototype.push.apply(e.value.end, e.sep) : e.value.end = e.sep : Array.prototype.push.apply(e.start, e.sep), delete e.sep);
  }
  class _w {
    constructor(e) {
      this.atNewLine = true, this.atScalar = false, this.indent = 0, this.offset = 0, this.onKeyLine = false, this.stack = [], this.source = "", this.type = "", this.lexer = new ww(), this.onNewLine = e;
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
      const t = vw(e);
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
        switch (t.type === "block-scalar" ? t.indent = "indent" in r ? r.indent : 0 : t.type === "flow-collection" && r.type === "document" && (t.indent = 0), t.type === "flow-collection" && lu(t), r.type) {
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
          i && !i.sep && !i.value && i.start.length > 0 && au(i.start) === -1 && (t.indent === 0 || i.start.every((o) => o.type !== "comment" || o.indent < t.indent)) && (r.type === "document" ? r.end = i.start : r.items.push({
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
          au(e.start) !== -1 ? (yield* this.pop(), yield* this.step()) : e.start.push(this.sourceToken);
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
        const t = Vs(this.peek(2)), r = di(t);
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
          for (let u = 0; u < t.sep.length; ++u) {
            const h = t.sep[u];
            switch (h.type) {
              case "newline":
                c.push(u);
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
            else if (of(t.key) && !Pr(t.sep, "newline")) {
              const c = di(t.start), u = t.key, h = t.sep;
              h.push(this.sourceToken), delete t.key, delete t.sep, this.stack.push({
                type: "block-map",
                offset: this.offset,
                indent: this.indent,
                items: [
                  {
                    start: c,
                    key: u,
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
              const c = di(t.start);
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
          const i = Vs(r), o = di(i);
          lu(e);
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
          const t = Vs(e), r = di(t);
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
          const t = Vs(e), r = di(t);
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
  function kw(n) {
    const e = n.prettyErrors !== false;
    return {
      lineCounter: n.lineCounter || e && new Sw() || null,
      prettyErrors: e
    };
  }
  function xw(n, e = {}) {
    const { lineCounter: t, prettyErrors: r } = kw(e), i = new _w(t == null ? void 0 : t.addNewLine), o = new gw(e);
    let c = null;
    for (const u of o.compose(i.parse(n), true, n.length)) if (!c) c = u;
    else if (c.options.logLevel !== "silent") {
      c.errors.push(new Xi(u.range.slice(0, 2), "MULTIPLE_DOCS", "Source contains multiple documents; please use YAML.parseAllDocuments()"));
      break;
    }
    return r && t && (c.errors.forEach(ru(n, t)), c.warnings.forEach(ru(n, t))), c;
  }
  function xi(n, e, t) {
    let r;
    const i = xw(n, t);
    if (!i) return null;
    if (i.warnings.forEach((o) => Id(i.options.logLevel, o)), i.errors.length > 0) {
      if (i.options.logLevel !== "silent") throw i.errors[0];
      i.errors = [];
    }
    return i.toJS(Object.assign({
      reviver: r
    }, t));
  }
  function hl(n, e, t) {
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
    return gs(n) && !r ? n.toString(t) : new ws(n, r, t).toString(t);
  }
  const Tw = (() => {
    const n = new Uint32Array(256);
    for (let e = 0; e < 256; e++) {
      let t = e;
      for (let r = 0; r < 8; r++) t = t & 1 ? 3988292384 ^ t >>> 1 : t >>> 1;
      n[e] = t >>> 0;
    }
    return n;
  })();
  function Ew(n) {
    let e = 4294967295;
    for (let t = 0; t < n.length; t++) e = Tw[(e ^ n[t]) & 255] ^ e >>> 8;
    return (e ^ 4294967295) >>> 0;
  }
  function Aw(n) {
    const e = n.getHours() << 11 | n.getMinutes() << 5 | Math.floor(n.getSeconds() / 2), t = Math.max(1980, n.getFullYear()) - 1980 << 9 | n.getMonth() + 1 << 5 | n.getDate();
    return [
      e,
      t
    ];
  }
  function Pw(n, e = /* @__PURE__ */ new Date()) {
    const t = new TextEncoder(), [r, i] = Aw(e), o = [], c = [];
    let u = 0;
    for (const [S, k] of n) {
      const y = t.encode(S), T = Ew(k), L = new Uint8Array(30 + y.length), A = new DataView(L.buffer);
      A.setUint32(0, 67324752, true), A.setUint16(4, 20, true), A.setUint16(6, 2048, true), A.setUint16(8, 0, true), A.setUint16(10, r, true), A.setUint16(12, i, true), A.setUint32(14, T, true), A.setUint32(18, k.length, true), A.setUint32(22, k.length, true), A.setUint16(26, y.length, true), L.set(y, 30);
      const $ = new Uint8Array(46 + y.length), x = new DataView($.buffer);
      x.setUint32(0, 33639248, true), x.setUint16(4, 20, true), x.setUint16(6, 20, true), x.setUint16(8, 2048, true), x.setUint16(10, 0, true), x.setUint16(12, r, true), x.setUint16(14, i, true), x.setUint32(16, T, true), x.setUint32(20, k.length, true), x.setUint32(24, k.length, true), x.setUint16(28, y.length, true), x.setUint32(42, u, true), $.set(y, 46), o.push(L, k), c.push($), u += L.length + k.length;
    }
    const h = c.reduce((S, k) => S + k.length, 0), f = new Uint8Array(22), w = new DataView(f.buffer);
    w.setUint32(0, 101010256, true), w.setUint16(8, n.length, true), w.setUint16(10, n.length, true), w.setUint32(12, h, true), w.setUint32(16, u, true);
    const v = new Uint8Array(u + h + f.length);
    let g = 0;
    for (const S of [
      ...o,
      ...c,
      f
    ]) v.set(S, g), g += S.length;
    return v;
  }
  const af = (n) => n.length > 4 && n[0] === 80 && n[1] === 75 && n[2] === 3 && n[3] === 4;
  async function Mw(n) {
    const e = new Blob([
      n
    ]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
    return new Uint8Array(await new Response(e).arrayBuffer());
  }
  async function Cw(n) {
    const e = new DataView(n.buffer, n.byteOffset, n.byteLength);
    let t = -1;
    for (let u = n.length - 22; u >= Math.max(0, n.length - 22 - 65535); u--) if (e.getUint32(u, true) === 101010256) {
      t = u;
      break;
    }
    if (t < 0) throw new Error("not a zip file");
    const r = e.getUint16(t + 10, true);
    let i = e.getUint32(t + 16, true);
    const o = new TextDecoder(), c = /* @__PURE__ */ new Map();
    for (let u = 0; u < r && e.getUint32(i, true) === 33639248; u++) {
      const h = e.getUint16(i + 10, true), f = e.getUint32(i + 20, true), w = e.getUint16(i + 28, true), v = e.getUint16(i + 30, true), g = e.getUint16(i + 32, true), S = e.getUint32(i + 42, true), k = o.decode(n.subarray(i + 46, i + 46 + w)), y = S + 30 + e.getUint16(S + 26, true) + e.getUint16(S + 28, true), T = n.subarray(y, y + f);
      k.endsWith("/") || (h === 0 ? c.set(k, T.slice()) : h === 8 && c.set(k, await Mw(T))), i += 46 + w + v + g;
    }
    return c;
  }
  const lf = "MICROPOLIS-GAME.yml", cf = "city.cty", uf = "city.mop", df = 27120, Iw = `# MICROPOLIS-GAME.yml: a Micropolis game, saved with everything about how it was being played.
# It is an instance of the micropolis-game skill (skills/micropolis-game in MicropolisCore): the
# city is city.cty, the standard SimCity file any SimCity plays; city.mop adds each tile's tile
# set. Recorded play, snapshots and the journal go in the folders this file names.
`, Rw = (n) => Iw + hl(n, {
    lineWidth: 100
  });
  function Lw(n, e, t = []) {
    const r = new TextEncoder();
    return [
      [
        lf,
        r.encode(Rw(n))
      ],
      [
        cf,
        e.slice(0, df)
      ],
      [
        uf,
        e
      ],
      ...t
    ];
  }
  const Pa = (n, e, t = []) => Pw(Lw(n, e, t));
  async function Ma(n) {
    var _a2, _b2;
    if (!af(n)) return {
      game: null,
      city: n,
      files: /* @__PURE__ */ new Map()
    };
    const e = await Cw(n), t = e.get(lf), r = t ? xi(new TextDecoder().decode(t)) : null, i = e.get(((_a2 = r == null ? void 0 : r.city) == null ? void 0 : _a2.tiles) ?? uf) ?? e.get(((_b2 = r == null ? void 0 : r.city) == null ? void 0 : _b2.file) ?? cf) ?? null;
    return {
      game: r,
      city: i,
      files: e
    };
  }
  const Ca = (n) => `${n.trim().replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "city"}.micropolis.zip`, to = [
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
  ], Bo = (n) => to.find((e) => e.id === n) ?? null;
  function Ow(n, e) {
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
  const Fw = 0.5;
  function cu(n) {
    const e = parseInt(n.slice(1), 16), t = e >> 16 & 255, r = e >> 8 & 255, i = e & 255;
    return (255 << 24 | i << 16 | r << 8 | t) >>> 0;
  }
  const pl = "micropolis-map-overlay";
  function Dw() {
    var _a2, _b2;
    try {
      return ((_b2 = Bo((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(pl))) == null ? void 0 : _b2.id) ?? "";
    } catch {
      return "";
    }
  }
  const Kn = It({
    id: Dw()
  });
  function Ki(n) {
    var _a2;
    Kn.id = ((_a2 = Bo(n)) == null ? void 0 : _a2.id) ?? "";
    try {
      Kn.id ? localStorage.setItem(pl, Kn.id) : localStorage.removeItem(pl);
    } catch {
    }
  }
  const Nw = "Micropolis City - Don Hopkins' Web Edition";
  function ml(n, e = crypto.randomUUID(), t) {
    var _a2;
    const r = X, i = (_a2 = r.simulator) == null ? void 0 : _a2.micropolis, o = r.mapCamera, c = {
      ...o ? {
        view: {
          panX: Ia(o.panX),
          panY: Ia(o.panY),
          zoom: Ia(o.zoom, 4)
        }
      } : {},
      tool: Ot.activeToolId,
      speed: r.speedId,
      paused: r.simPaused,
      tile_set: r.tileSet,
      overlay: Kn.id || void 0,
      panels: JSON.parse(ay()),
      tool_palette: {
        shown: Jt.shown,
        width: Jt.width
      }
    }, u = r.messageLog.slice(-500).map((h) => ({
      year: h.year,
      month: h.month,
      index: h.index,
      text: ss(h.index),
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
      saved_by: Nw,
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
      messages: u,
      recordings: (t == null ? void 0 : t.recordings) ?? [],
      snapshots: (t == null ? void 0 : t.snapshots) ?? [],
      journal: (t == null ? void 0 : t.journal) ?? []
    };
  }
  const Ia = (n, e = 2) => Math.round(n * 10 ** e) / 10 ** e;
  function ff(n) {
    const e = n.ui ?? {}, t = X.simulator;
    if (e.panels) try {
      ly(JSON.stringify(e.panels));
    } catch {
    }
    e.tool_palette && (e.tool_palette.shown !== Jt.shown && Xs(), hi(e.tool_palette.width ?? null)), typeof e.tile_set == "number" && t && (t.setTileSet(e.tile_set), wl(e.tile_set)), e.overlay !== void 0 && Ki(e.overlay ?? ""), e.tool && Ot.setActiveTool(e.tool), e.speed && Ii(e.speed).id === e.speed && Bt.dispatch(`sim.speed.${e.speed}`, {
      source: "panel"
    }), typeof e.paused == "boolean" && t && t.setPaused(e.paused), e.view && X.setMapCamera(e.view);
  }
  var Uw = Q('<li class="svelte-1m9rd6u"><button type="button" role="option" title="Click to see it; double-click to load it"><span class="city-name svelte-1m9rd6u"> </span> <span class="facts svelte-1m9rd6u"> </span></button></li>'), Bw = Q("<dt>Score</dt><dd> </dd>", 1), $w = Q("<dt>Level</dt><dd> </dd>", 1), Ww = Q("<dt>Speed</dt><dd> </dd>", 1), zw = Q("<dt>Tile set</dt><dd> </dd>", 1), Hw = Q("<dt>Overlay</dt><dd> </dd>", 1), Vw = Q("<dt>Messages</dt><dd> </dd>", 1), Yw = Q("<!> <!> <!> <!> <!> <!>", 1), jw = Q('<div class="detail svelte-1m9rd6u"><dl class="rows"><dt>Saved</dt> <dd> </dd> <!></dl> <div class="buttons svelte-1m9rd6u"><button type="button" class="primary svelte-1m9rd6u">Load</button> <button type="button" class="svelte-1m9rd6u">Overwrite</button> <button type="button" class="svelte-1m9rd6u">Download</button> <button type="button" class="danger svelte-1m9rd6u">Delete</button></div></div>'), qw = Q('<ul class="saved svelte-1m9rd6u" role="listbox" aria-label="Saved games"></ul> <!>', 1), Gw = Q('<p class="none">No games saved yet.</p>'), Xw = Q("<option> </option>"), Kw = Q("<option> </option>"), Jw = Q('<option>Load scenario or city\u2026</option><optgroup label="Scenarios"></optgroup><hr/><optgroup label="Cities"></optgroup>', 1), Zw = Q('<p class="note svelte-1m9rd6u" role="status"> </p>'), Qw = Q('<div data-panel-body="city"><section class="group"><h3 class="group-title">This city</h3> <div class="indent stack svelte-1m9rd6u"><label class="name-row svelte-1m9rd6u"><span>Name:</span> <input type="text" class="svelte-1m9rd6u"/></label> <div class="buttons svelte-1m9rd6u"><button type="button" class="primary svelte-1m9rd6u" title="Save the game in this browser, as a new saved game">Save in browser</button> <button type="button" title="The city as a standard .cty file, which any SimCity plays" class="svelte-1m9rd6u">Download City</button> <button type="button" title="The whole game as a zip: the city, the panels, the view and the rest, as you have it now" class="svelte-1m9rd6u">Download Game</button> <button type="button" class="svelte-1m9rd6u">Open file\u2026</button></div> <input type="file" accept=".cty,.mop,.zip,application/zip,application/octet-stream" hidden=""/></div></section> <section class="group"><h3 class="group-title">Saved in this browser</h3> <!></section> <section class="group"><h3 class="group-title">Start over</h3> <div class="indent stack svelte-1m9rd6u"><select aria-label="Load scenario or city" class="svelte-1m9rd6u"><!></select> <button type="button" class="svelte-1m9rd6u">New random city</button></div></section> <!></div>');
  function e0(n, e) {
    At(e, true);
    let t = G(It([])), r = G(""), i = G(null), o = G(null), c = G("");
    const u = () => X.attachedSimulator, h = oe(() => {
      var _a2;
      return (((_a2 = u()) == null ? void 0 : _a2.cityFileNames) ?? []).map((Y) => {
        const ae = Y.split("/").pop().replace(/\.cty$/, ""), j = ae.startsWith("scenario_"), He = ae.replace(/^scenario_/, "").replace(/_/g, " ").replace(/\b\w/g, (Je) => Je.toUpperCase());
        return {
          path: Y,
          name: He,
          scenario: j
        };
      }).sort((Y, ae) => Number(ae.scenario) - Number(Y.scenario) || Y.name.localeCompare(ae.name));
    }), f = oe(() => a(h).filter((Y) => Y.scenario)), w = oe(() => a(h).filter((Y) => !Y.scenario));
    async function v() {
      try {
        C(t, await fb(), true);
      } catch {
        C(i, "This browser will not keep cities.");
      }
    }
    Fr(() => {
      v(), C(r, X.cityName || "", true);
    });
    function g(Y, ae) {
      const j = u();
      j && (ae && j.micropolis && j.micropolis.setCityName(ae), j.syncMapViews(), j.render(), X.syncFromEngine(), X.poke.bumpMap(), C(r, X.cityName || a(r), true), C(i, `Loaded ${Y}.`));
    }
    let S = null;
    const k = () => a(r).trim() || X.cityName || "My City";
    function y() {
      const Y = k(), ae = ml(Y, S == null ? void 0 : S.id, S);
      return S = ae, ae;
    }
    function T(Y, ae) {
      const j = new Set(a(t).filter((qe) => qe.id !== ae).map((qe) => qe.name.toLowerCase()));
      if (!j.has(Y.toLowerCase())) return Y;
      const He = Y.replace(/\s+\d+$/, "");
      let Je = 2;
      for (; j.has(`${He} ${Je}`.toLowerCase()); ) Je++;
      return `${He} ${Je}`;
    }
    async function L(Y) {
      const ae = u();
      if (!(ae == null ? void 0 : ae.micropolis) || !ae.micropolisengine) return;
      const j = ae.micropolis, He = Y ? Y.name : T(k()), Je = {
        ...y(),
        name: He
      }, qe = await hb({
        ...Y ? {
          id: Y.id
        } : {},
        name: He,
        year: X.cityYear,
        month: X.cityMonth,
        population: Number(j.cityPop),
        funds: Number(j.totalFunds),
        bytes: Pa(Je, Js(ae.micropolisengine, j))
      });
      C(i, Y ? `Saved over ${He}.` : `Saved ${He} in this browser.`, true), await v(), await O(qe.id);
    }
    const A = () => L();
    let $ = G(null), x = G(null);
    const R = oe(() => a(t).find((Y) => Y.id === a($)) ?? null);
    async function O(Y) {
      C($, Y, true), C(x, null);
      const ae = await Sa(Y);
      !ae || a($) !== Y || C(x, ae.game ? xi(ae.game) : (await Ma(ae.bytes)).game, true);
    }
    async function z() {
      var _a2;
      if (!a($)) return;
      const Y = (_a2 = a(R)) == null ? void 0 : _a2.name;
      await pb(a($)), C($, null), C(x, null), await v(), C(i, `Deleted ${Y}.`);
    }
    async function W(Y) {
      const ae = u(), j = await Sa(Y);
      if (!(ae == null ? void 0 : ae.micropolis) || !ae.micropolisengine || !j) return;
      const He = await Ma(j.bytes), Je = He.game ?? (j.game ? xi(j.game) : null);
      if (!He.city || !ol(ae.micropolisengine, ae.micropolis, He.city)) {
        C(i, `Could not load ${j.name}.`);
        return;
      }
      g(j.name, j.name), le(Je);
    }
    function le(Y) {
      S = Y, Y && ff(Y);
    }
    async function pe(Y) {
      const ae = await Sa(Y);
      ae && (af(ae.bytes) ? Bs(ae.bytes, Ca(ae.name)) : Bs(Pa(ae.game ? xi(ae.game) : ml(ae.name), ae.bytes), Ca(ae.name)));
    }
    function Se() {
      const Y = u();
      !(Y == null ? void 0 : Y.micropolis) || !Y.micropolisengine || Bs(Js(Y.micropolisengine, Y.micropolis).slice(0, df), mb(k()));
    }
    function Z() {
      const Y = u();
      !(Y == null ? void 0 : Y.micropolis) || !Y.micropolisengine || Bs(Pa(y(), Js(Y.micropolisengine, Y.micropolis)), Ca(k()));
    }
    async function ce(Y) {
      var _a2;
      const ae = u();
      if (!Y || !(ae == null ? void 0 : ae.micropolis) || !ae.micropolisengine) return;
      let j;
      try {
        j = await Ma(new Uint8Array(await Y.arrayBuffer()));
      } catch {
        C(i, `${Y.name} is not a city or a game.`);
        return;
      }
      const He = ((_a2 = j.game) == null ? void 0 : _a2.name) ?? Y.name.replace(/(\.micropolis)?\.(zip|cty|mop)$/i, "").replace(/[_-]+/g, " ");
      if (!j.city || !ol(ae.micropolisengine, ae.micropolis, j.city)) {
        C(i, `${Y.name} is not a city or a game.`);
        return;
      }
      g(Y.name, He), le(j.game);
    }
    function Ee(Y) {
      const ae = u();
      if (!(ae == null ? void 0 : ae.micropolis) || !Y) return;
      const j = a(h).find((Je) => Je.path === Y), He = j ? j.scenario ? `the ${j.name} scenario` : j.name : Y;
      S = null, ae.micropolis.loadCity(Y) ? g(He, j == null ? void 0 : j.name) : C(i, `Could not load ${Y}.`), C(c, "");
    }
    async function ge() {
      S = null, await Bt.dispatch("city.generate-random", {
        source: "panel"
      }), g("a new random city");
    }
    var Be = Qw(), we = M(Be), Ae = I(M(we), 2), Re = M(Ae), ue = I(M(Re), 2);
    Qt(ue), E(Re);
    var fe = I(Re, 2), H = M(fe), ye = I(H, 2), Fe = I(ye, 2), Te = I(Fe, 2);
    E(fe);
    var J = I(fe, 2);
    tn(J, (Y) => C(o, Y), () => a(o)), E(Ae), E(we);
    var Pe = I(we, 2), he = I(M(Pe), 2);
    {
      var Qe = (Y) => {
        var ae = qw(), j = bt(ae);
        yt(j, 21, () => a(t), (qe) => qe.id, (qe, st) => {
          var dt = Uw(), q = M(dt);
          let ke;
          var $e = M(q), Ye = M($e, true);
          E($e);
          var nt = I($e, 2), pt = M(nt);
          E(nt), E(q), E(dt), de((xe, Ne, mt) => {
            ke = lt(q, 1, "open svelte-1m9rd6u", null, ke, {
              selected: a($) === a(st).id
            }), me(q, "aria-selected", a($) === a(st).id), se(Ye, a(st).name), se(pt, `${xe ?? ""} \xB7 pop. ${Ne ?? ""} \xB7 ${mt ?? ""}`);
          }, [
            () => Rl(a(st).month, a(st).year),
            () => es(a(st).population),
            () => Ar(a(st).funds)
          ]), re("click", q, () => O(a(st).id)), re("dblclick", q, () => W(a(st).id)), V(qe, dt);
        }), E(j);
        var He = I(j, 2);
        {
          var Je = (qe) => {
            var st = jw(), dt = M(st), q = I(M(dt), 2), ke = M(q, true);
            E(q);
            var $e = I(q, 2);
            {
              var Ye = (Ze) => {
                const ct = oe(() => a(x));
                var Kt = Yw(), Ht = bt(Kt);
                {
                  var qt = (rt) => {
                    var Ie = Bw(), Vt = I(bt(Ie)), on = M(Vt, true);
                    E(Vt), de((an) => se(on, an), [
                      () => es(a(ct).city.score)
                    ]), V(rt, Ie);
                  };
                  Ce(Ht, (rt) => {
                    a(ct).city.score !== void 0 && rt(qt);
                  });
                }
                var ot = I(Ht, 2);
                {
                  var Wt = (rt) => {
                    var Ie = $w(), Vt = I(bt(Ie)), on = M(Vt, true);
                    E(Vt), de((an) => se(on, an), [
                      () => {
                        var _a2;
                        return ((_a2 = mo.find((an) => an.value === a(ct).city.level)) == null ? void 0 : _a2.label) ?? a(ct).city.level;
                      }
                    ]), V(rt, Ie);
                  };
                  Ce(ot, (rt) => {
                    a(ct).city.level !== void 0 && rt(Wt);
                  });
                }
                var Gt = I(ot, 2);
                {
                  var cn = (rt) => {
                    var Ie = Ww(), Vt = I(bt(Ie)), on = M(Vt);
                    E(Vt), de((an) => se(on, `${an ?? ""}${a(ct).ui.paused ? ", paused" : ""}`), [
                      () => Ii(a(ct).ui.speed).label
                    ]), V(rt, Ie);
                  };
                  Ce(Gt, (rt) => {
                    var _a2;
                    ((_a2 = a(ct).ui) == null ? void 0 : _a2.speed) && rt(cn);
                  });
                }
                var fn = I(Gt, 2);
                {
                  var Xt = (rt) => {
                    var Ie = zw(), Vt = I(bt(Ie)), on = M(Vt, true);
                    E(Vt), de(() => {
                      var _a2;
                      return se(on, ((_a2 = Jn[a(ct).ui.tile_set]) == null ? void 0 : _a2.label) ?? a(ct).ui.tile_set);
                    }), V(rt, Ie);
                  };
                  Ce(fn, (rt) => {
                    var _a2;
                    ((_a2 = a(ct).ui) == null ? void 0 : _a2.tile_set) !== void 0 && rt(Xt);
                  });
                }
                var Sn = I(fn, 2);
                {
                  var _n = (rt) => {
                    var Ie = Hw(), Vt = I(bt(Ie)), on = M(Vt, true);
                    E(Vt), de((an) => se(on, an), [
                      () => {
                        var _a2;
                        return ((_a2 = Bo(a(ct).ui.overlay)) == null ? void 0 : _a2.label) ?? a(ct).ui.overlay;
                      }
                    ]), V(rt, Ie);
                  };
                  Ce(Sn, (rt) => {
                    var _a2;
                    ((_a2 = a(ct).ui) == null ? void 0 : _a2.overlay) && rt(_n);
                  });
                }
                var nr = I(Sn, 2);
                {
                  var un = (rt) => {
                    var Ie = Vw(), Vt = I(bt(Ie)), on = M(Vt, true);
                    E(Vt), de((an) => se(on, an), [
                      () => es(a(ct).messages.length)
                    ]), V(rt, Ie);
                  };
                  Ce(nr, (rt) => {
                    var _a2;
                    ((_a2 = a(ct).messages) == null ? void 0 : _a2.length) && rt(un);
                  });
                }
                V(Ze, Kt);
              };
              Ce($e, (Ze) => {
                a(x) && Ze(Ye);
              });
            }
            E(dt);
            var nt = I(dt, 2), pt = M(nt), xe = I(pt, 2), Ne = I(xe, 2), mt = I(Ne, 2);
            E(nt), E(st), de((Ze) => {
              se(ke, Ze), me(xe, "title", `Save the game as it is now over ${a(R).name ?? ""}`);
            }, [
              () => new Date(a(R).savedAt).toLocaleString()
            ]), re("click", pt, () => W(a(R).id)), re("click", xe, () => L(a(R))), re("click", Ne, () => pe(a(R).id)), re("click", mt, z), V(qe, st);
          };
          Ce(He, (qe) => {
            a(R) && qe(Je);
          });
        }
        V(Y, ae);
      }, ee = (Y) => {
        var ae = Gw();
        V(Y, ae);
      };
      Ce(he, (Y) => {
        a(t).length ? Y(Qe) : Y(ee, -1);
      });
    }
    E(Pe);
    var N = I(Pe, 2), K = I(M(N), 2), te = M(K);
    gp(te, () => {
      var Y = M(te), ae = Jw(), j = bt(ae);
      j.value = j.__value = "";
      var He = I(j);
      yt(He, 21, () => a(f), (qe) => qe.path, (qe, st) => {
        var dt = Xw(), q = M(dt, true);
        E(dt);
        var ke = {};
        de(() => {
          se(q, a(st).name), ke !== (ke = a(st).path) && (dt.value = (dt.__value = a(st).path) ?? "");
        }), V(qe, dt);
      }), E(He);
      var Je = I(He, 2);
      yt(Je, 21, () => a(w), (qe) => qe.path, (qe, st) => {
        var dt = Kw(), q = M(dt, true);
        E(dt);
        var ke = {};
        de(() => {
          se(q, a(st).name), ke !== (ke = a(st).path) && (dt.value = (dt.__value = a(st).path) ?? "");
        }), V(qe, dt);
      }), E(Je), V(Y, ae);
    });
    var De = I(te, 2);
    E(K), E(N);
    var Me = I(N, 2);
    {
      var it = (Y) => {
        var ae = Zw(), j = M(ae, true);
        E(ae), de(() => se(j, a(i))), V(Y, ae);
      };
      Ce(Me, (Y) => {
        a(i) && Y(it);
      });
    }
    E(Be), de(() => me(ue, "placeholder", X.cityName || "My City")), vp(ue, () => a(r), (Y) => C(r, Y)), re("click", H, A), re("click", ye, Se), re("click", Fe, Z), re("click", Te, () => {
      var _a2;
      return (_a2 = a(o)) == null ? void 0 : _a2.click();
    }), re("change", J, (Y) => {
      var _a2;
      return ce((_a2 = Y.currentTarget.files) == null ? void 0 : _a2[0]);
    }), re("change", te, () => Ee(a(c))), pp(te, () => a(c), (Y) => C(c, Y)), re("click", De, ge), V(n, Be), Pt();
  }
  sn([
    "click",
    "change",
    "dblclick"
  ]);
  const Ti = {
    helicopter: 2,
    monster: 5,
    tornado: 6
  }, t0 = {
    21: Ti.monster,
    22: Ti.tornado,
    41: Ti.helicopter
  }, n0 = (n) => t0[n.index] ?? null, hf = (n) => n.important || Tp.has(n.index), r0 = (n) => Au.has(n.index), Yi = () => X.messageLog.filter(hf), kr = It({
    at: null
  }), Wn = {
    get list() {
      return Yi();
    },
    get index() {
      const n = Yi().length;
      return kr.at === null ? n - 1 : Math.min(kr.at, n - 1);
    },
    get current() {
      return Yi()[this.index] ?? null;
    },
    get following() {
      return kr.at === null;
    },
    previous() {
      const n = this.index;
      n > 0 && (kr.at = n - 1);
    },
    next() {
      const n = this.index, e = Yi().length;
      kr.at = n + 1 >= e - 1 ? null : n + 1;
    },
    newest() {
      kr.at = null;
    },
    hold(n) {
      n >= 0 && (kr.at = n);
    },
    show(n) {
      const e = Yi();
      for (let t = e.length - 1; t >= 0; t--) if (e[t].index === n) return kr.at = t === e.length - 1 ? null : t, true;
      return false;
    }
  };
  var i0 = Q('<button type="button" class="svelte-1dqtq2z"> </button>'), s0 = Q('<div data-panel-body="disasters"><section class="group"><h3 class="group-title">Do not click!</h3> <div class="indent buttons svelte-1dqtq2z"></div></section> <label class="check svelte-1dqtq2z"><input type="checkbox"/> Disasters also happen on their own</label></div>');
  function o0(n, e) {
    At(e, true);
    const t = oe(() => {
      var _a2;
      X.optionsRevision;
      const v = (_a2 = X.attachedSimulator) == null ? void 0 : _a2.micropolis;
      return v ? Ku.disasters.get(v) : false;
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
        const S = X.messageX, k = X.messageY;
        S >= 0 && k >= 0 && X.panMapTo(S, k, true), Ai("notice");
        return;
      }
      if ((_a2 = g.data) == null ? void 0 : _a2.busy) {
        Hm(), r[v] !== void 0 && Wn.show(r[v]) && Ai("notice"), Ot.setLastToolFeedback(g.message ?? null);
        return;
      }
      g.message && (Yu(), Ot.setLastToolFeedback(g.message));
    }
    async function o(v) {
      await Bt.dispatch("options.set", {
        source: "panel",
        args: {
          option: "disasters",
          on: v
        }
      }), X.bumpOptions();
    }
    var c = s0(), u = M(c), h = I(M(u), 2);
    yt(h, 21, () => Zu, (v) => v.id, (v, g) => {
      var S = i0(), k = M(S, true);
      E(S), de(() => se(k, a(g).label)), re("click", S, () => i(a(g).id)), V(v, S);
    }), E(h), E(u);
    var f = I(u, 2), w = M(f);
    Qt(w), Tn(), E(f), E(c), de(() => Dn(w, a(t))), re("change", w, (v) => o(v.currentTarget.checked)), V(n, c), Pt();
  }
  sn([
    "click",
    "change"
  ]);
  const a0 = [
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
  function l0() {
    try {
      for (const n of a0) localStorage.removeItem(n);
    } catch {
    }
    location.reload();
  }
  function c0(n) {
    for (const e of ls) e.set(n, e.normal);
  }
  var u0 = Q('<label class="check svelte-1kbrrw1"><input type="checkbox"/> <span> </span></label>'), d0 = Q("<option> </option>"), f0 = Q('<label class="check svelte-1kbrrw1"><input type="radio" name="game-level"/> </label>'), h0 = Q('<div data-panel-body="options"><section class="group"><h3 class="group-title">Options</h3> <div class="indent list svelte-1kbrrw1"></div></section> <section class="group"><h3 class="group-title">Tile set</h3> <div class="indent"><select aria-label="Tile set" class="svelte-1kbrrw1"></select> <span class="keys svelte-1kbrrw1"><kbd class="svelte-1kbrrw1">-</kbd> <kbd class="svelte-1kbrrw1">=</kbd></span></div></section> <section class="group"><h3 class="group-title">Game level</h3> <div class="indent levels svelte-1kbrrw1" role="radiogroup" aria-label="Game level"></div></section> <section class="group"><h3 class="group-title">Start fresh</h3> <div class="indent resets svelte-1kbrrw1"><button type="button" title="The options above to their starting values, and the tile set to Classic; the level stays">Reset Options</button> <button type="button" title="Panels, tool palette, overlay, sound and voice as a new player finds them; saved games are kept. Adding ?reset to the address does the same.">Reset Interface</button></div></section></div>');
  function p0(n, e) {
    At(e, true);
    function t() {
      const x = X.attachedSimulator;
      (x == null ? void 0 : x.micropolis) && (c0(x.micropolis), x.setTileSet(0), wl(0), X.bumpOptions());
    }
    function r() {
      confirm("Reset the interface? The panels, the tool palette, the overlay, sound and the voice go back to how a new player finds them. Your saved games are kept.") && l0();
    }
    const i = oe(() => {
      var _a2;
      X.optionsRevision, X.gameLevel;
      const x = (_a2 = X.attachedSimulator) == null ? void 0 : _a2.micropolis;
      return {
        on: Object.fromEntries(ls.map((R) => [
          R.id,
          x ? R.get(x) : false
        ])),
        level: X.gameLevel
      };
    });
    async function o(x, R) {
      await Bt.dispatch("options.set", {
        source: "panel",
        args: {
          option: x,
          on: R
        }
      }), X.bumpOptions();
    }
    async function c(x) {
      await Bt.dispatch("options.level", {
        source: "panel",
        args: {
          level: x.toLowerCase()
        }
      }), X.syncFromEngine();
    }
    var u = h0(), h = M(u), f = I(M(h), 2);
    yt(f, 21, () => ls, (x) => x.id, (x, R) => {
      var O = u0(), z = M(O);
      Qt(z);
      var W = I(z, 2), le = M(W, true);
      E(W), E(O), de(() => {
        me(O, "title", a(R).about), Dn(z, a(i).on[a(R).id]), se(le, a(R).label);
      }), re("change", z, (pe) => o(a(R).id, pe.currentTarget.checked)), V(x, O);
    }), E(f), E(h);
    var w = I(h, 2), v = I(M(w), 2), g = M(v);
    yt(g, 21, () => Jn, (x) => x.id, (x, R) => {
      var O = d0(), z = M(O, true);
      E(O);
      var W = {};
      de(() => {
        se(z, a(R).label), W !== (W = a(R).id) && (O.value = (O.__value = a(R).id) ?? "");
      }), V(x, O);
    }), E(g);
    var S;
    To(g), Tn(2), E(v), E(w);
    var k = I(w, 2), y = I(M(k), 2);
    yt(y, 21, () => mo, (x) => x.value, (x, R) => {
      var O = f0(), z = M(O);
      Qt(z);
      var W = I(z);
      E(O), de(() => {
        Dn(z, a(i).level === a(R).value), se(W, ` ${a(R).label ?? ""}`);
      }), re("change", z, () => c(a(R).label)), V(x, O);
    }), E(y), E(k);
    var T = I(k, 2), L = I(M(T), 2), A = M(L), $ = I(A, 2);
    E(L), E(T), E(u), de(() => {
      var _a2, _b2, _c2;
      S !== (S = (_a2 = Jn[X.tileSet]) == null ? void 0 : _a2.id) && (g.value = (g.__value = (_b2 = Jn[X.tileSet]) == null ? void 0 : _b2.id) ?? "", fs(g, (_c2 = Jn[X.tileSet]) == null ? void 0 : _c2.id));
    }), re("change", g, (x) => void Bt.dispatch("tile-set.set", {
      source: "panel",
      args: {
        set: x.currentTarget.value
      }
    })), re("click", A, t), re("click", $, r), V(n, u), Pt();
  }
  sn([
    "change",
    "click"
  ]);
  var m0 = Q("<span> </span>"), g0 = Q('<div data-panel-body="speed"><section class="group"><h3 class="group-title">Speed</h3> <label class="indent speed svelte-pp38xc"><span class="name"> </span> <span class="rate svelte-pp38xc" title="Simulation steps a second"> </span> <kbd title="Its key" class="svelte-pp38xc"> </kbd> <input type="range" min="0" step="1" class="svelte-pp38xc"/> <span class="notches svelte-pp38xc" aria-hidden="true"></span></label></section> <label class="pause svelte-pp38xc"><input type="checkbox"/> Pause <kbd class="svelte-pp38xc">0</kbd></label></div>');
  function v0(n, e) {
    At(e, true);
    const t = oe(() => Ii(X.speedId)), r = oe(() => Zn.indexOf(a(t))), i = ($) => {
      const x = Zn[$];
      x && x.id !== X.speedId && Bt.dispatch(`sim.speed.${x.id}`, {
        source: "panel"
      });
    }, o = () => void Bt.dispatch("sim.toggle-pause", {
      source: "panel"
    });
    var c = g0(), u = M(c), h = I(M(u), 2), f = M(h), w = M(f, true);
    E(f);
    var v = I(f, 2), g = M(v);
    E(v);
    var S = I(v, 2), k = M(S, true);
    E(S);
    var y = I(S, 2);
    Qt(y);
    var T = I(y, 2);
    yt(T, 23, () => Zn, ($) => $.id, ($, x, R) => {
      var O = m0();
      let z;
      var W = M(O, true);
      E(O), de(() => {
        me(O, "title", a(x).label), z = lt(O, 1, "svelte-pp38xc", null, z, {
          on: a(R) === a(r)
        }), se(W, a(x).key);
      }), V($, O);
    }), E(T), E(h), E(u);
    var L = I(u, 2), A = M(L);
    Qt(A), Tn(2), E(L), E(c), de(($) => {
      se(w, a(t).label), se(g, `${$ ?? ""} steps/s`), se(k, a(t).key), me(y, "max", Zn.length - 1), Or(y, a(r)), me(y, "aria-valuetext", a(t).label), Dn(A, X.simPaused);
    }, [
      () => Math.round(Tu(a(t)))
    ]), re("input", y, ($) => i(Number($.currentTarget.value))), re("change", A, o), V(n, c), Pt();
  }
  sn([
    "input",
    "change"
  ]);
  const y0 = [
    "Crime",
    "Pollution",
    "Housing costs",
    "Taxes",
    "Traffic",
    "Unemployment",
    "Fires"
  ], b0 = [
    "Village",
    "Town",
    "City",
    "Capital",
    "Metropolis",
    "Megalopolis"
  ], w0 = [
    "Easy",
    "Medium",
    "Hard"
  ], uu = (n) => (n == null ? void 0 : n.value) ?? Number(n);
  function S0() {
    var _a2;
    X.evaluationRevision, X.cityPop, X.cityScore;
    const n = ((_a2 = X.attachedSimulator) == null ? void 0 : _a2.micropolis) ?? null;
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
        name: y0[o] ?? `Problem ${o}`,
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
      cityClass: b0[uu(n.cityClass)] ?? "",
      gameLevel: w0[uu(n.gameLevel)] ?? "",
      score: n.cityScore,
      scoreChange: n.cityScoreDelta
    };
  }
  var _0 = Q("<dt> </dt> <dd> </dd>", 1), k0 = Q('<dl class="rows"></dl>'), x0 = Q('<p class="none">No complaints yet.</p>'), T0 = Q('<div data-panel-body="evaluation"><section class="group"><h3 class="group-title">Public opinion</h3> <p class="question indent">Is the mayor doing a good job?</p> <dl class="rows"><dt>Yes</dt> <dd> </dd> <dt>No</dt> <dd> </dd></dl></section> <section class="group"><h3 class="group-title">Worst problems</h3> <!></section> <section class="group"><h3 class="group-title">Statistics</h3> <dl class="rows"><dt>Population</dt> <dd> </dd> <dt>Net migration</dt> <dd> </dd> <dt>Assessed value</dt> <dd> </dd> <dt>Category</dt> <dd> </dd> <dt>Game level</dt> <dd> </dd></dl></section> <section class="group"><h3 class="group-title">Score</h3> <dl class="rows"><dt>Overall</dt> <dd> </dd> <dt>Annual change</dt> <dd> </dd></dl></section></div>');
  function E0(n, e) {
    At(e, true);
    const t = oe(S0);
    var r = T0(), i = M(r), o = I(M(i), 4), c = I(M(o), 2), u = M(c);
    E(c);
    var h = I(c, 4), f = M(h);
    E(h), E(o), E(i);
    var w = I(i, 2), v = I(M(w), 2);
    {
      var g = (Ae) => {
        var Re = k0();
        yt(Re, 21, () => a(t).problems, (ue) => ue.name, (ue, fe) => {
          var H = _0(), ye = bt(H), Fe = M(ye, true);
          E(ye);
          var Te = I(ye, 2), J = M(Te);
          E(Te), de(() => {
            se(Fe, a(fe).name), se(J, `${a(fe).percent ?? ""}%`);
          }), V(ue, H);
        }), E(Re), V(Ae, Re);
      }, S = (Ae) => {
        var Re = x0();
        V(Ae, Re);
      };
      Ce(v, (Ae) => {
        a(t).problems.length ? Ae(g) : Ae(S, -1);
      });
    }
    E(w);
    var k = I(w, 2), y = I(M(k), 2), T = I(M(y), 2), L = M(T, true);
    E(T);
    var A = I(T, 4);
    let $;
    var x = M(A, true);
    E(A);
    var R = I(A, 4), O = M(R, true);
    E(R);
    var z = I(R, 4), W = M(z, true);
    E(z);
    var le = I(z, 4), pe = M(le, true);
    E(le), E(y), E(k);
    var Se = I(k, 2), Z = I(M(Se), 2), ce = I(M(Z), 2), Ee = M(ce, true);
    E(ce);
    var ge = I(ce, 4);
    let Be;
    var we = M(ge, true);
    E(ge), E(Z), E(Se), E(r), de((Ae, Re, ue, fe, H) => {
      se(u, `${a(t).yes ?? ""}%`), se(f, `${a(t).no ?? ""}%`), se(L, Ae), $ = lt(A, 1, "", null, $, {
        positive: a(t).migration > 0,
        negative: a(t).migration < 0
      }), se(x, Re), se(O, ue), se(W, a(t).cityClass), se(pe, a(t).gameLevel), se(Ee, fe), Be = lt(ge, 1, "", null, Be, {
        positive: a(t).scoreChange > 0,
        negative: a(t).scoreChange < 0
      }), se(we, H);
    }, [
      () => es(a(t).population),
      () => Jc(a(t).migration),
      () => Ar(a(t).assessedValue),
      () => es(a(t).score),
      () => Jc(a(t).scoreChange)
    ]), V(n, r), Pt();
  }
  const rs = [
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
  ], A0 = {
    ten: "10 years",
    "hundred-twenty": "120 years"
  }, P0 = {
    ten: 0,
    "hundred-twenty": 1
  }, du = [
    "res",
    "com",
    "ind"
  ];
  function M0(n) {
    var _a2;
    X.historyRevision, X.cityTime;
    const e = ((_a2 = X.attachedSimulator) == null ? void 0 : _a2.micropolis) ?? null;
    if (!e) return [];
    const t = /* @__PURE__ */ new Map();
    for (const o of rs) {
      const c = e.getHistorySeries(o.type, P0[n]);
      t.set(o.id, c.slice().reverse());
    }
    const r = Math.max(...du.flatMap((o) => t.get(o))), i = r > 128 ? 128 / r : 1;
    return rs.map((o) => {
      const c = du.includes(o.id) ? i : 1;
      return {
        info: o,
        values: t.get(o.id).map((u) => Math.max(0, Math.min(255, u * c)) / 256)
      };
    });
  }
  var C0 = er('<line x1="0" stroke="#a0a0a0" stroke-width="0.5" vector-effect="non-scaling-stroke"></line>'), I0 = er('<polyline fill="none" stroke-width="2" vector-effect="non-scaling-stroke"></polyline>'), R0 = Q('<label class="svelte-13wj123"><input type="radio" name="graph-scale"/> </label>'), L0 = Q('<span class="shown-count svelte-13wj123"> </span>'), O0 = Q('<label class="key svelte-13wj123"><input type="checkbox"/> <span class="swatch svelte-13wj123"></span> </label>'), F0 = Q('<div class="legend svelte-13wj123"></div>'), D0 = Q('<div class="graph svelte-13wj123" data-panel-body="graph"><svg preserveAspectRatio="none" role="img" aria-label="City history graph" class="svelte-13wj123"><rect fill="#bfbfbf"></rect><!><!></svg> <div role="separator" aria-orientation="horizontal" aria-label="Make the graph taller or shorter" title="Drag to make the graph taller or shorter; double-click for its own height"></div> <div class="scales svelte-13wj123" role="radiogroup" aria-label="Time span"></div> <button type="button" class="fold svelte-13wj123"><span aria-hidden="true">\u25B8</span> Histories <!></button> <!></div>');
  function N0(n, e) {
    var _a2;
    At(e, true);
    let t = G(false);
    const r = "micropolis-graph-histories-folded";
    let i = G(((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(r)) === "1");
    function o() {
      C(i, !a(i));
      try {
        a(i) ? localStorage.setItem(r, "1") : localStorage.removeItem(r);
      } catch {
      }
    }
    function c(Z) {
      if (Z.button !== 0) return;
      const ce = Z.currentTarget, Ee = ce.closest(".body");
      if (!Ee) return;
      Z.preventDefault(), ce.setPointerCapture(Z.pointerId), C(t, true);
      const ge = Z.clientY, Be = Ee.getBoundingClientRect().height, we = (Re) => qr("graph", Be + (Re.clientY - ge)), Ae = () => {
        C(t, false), ce.removeEventListener("pointermove", we), ce.removeEventListener("pointerup", Ae), ce.removeEventListener("pointercancel", Ae);
      };
      ce.addEventListener("pointermove", we), ce.addEventListener("pointerup", Ae), ce.addEventListener("pointercancel", Ae);
    }
    let u = G("ten"), h = It({
      res: true,
      com: true,
      ind: true,
      money: true,
      crime: true,
      pollution: true
    });
    const f = oe(() => M0(a(u))), w = 240, v = 128;
    function g(Z) {
      const ce = Z.length > 1 ? w / (Z.length - 1) : w;
      return Z.map((Ee, ge) => `${(ge * ce).toFixed(1)},${(v - Ee * v).toFixed(1)}`).join(" ");
    }
    var S = D0(), k = M(S);
    me(k, "viewBox", "0 0 240 128");
    var y = M(k);
    me(y, "width", w), me(y, "height", v);
    var T = I(y);
    yt(T, 16, () => [
      0.25,
      0.5,
      0.75
    ], (Z) => Z, (Z, ce) => {
      var Ee = C0();
      me(Ee, "x2", w), de(() => {
        me(Ee, "y1", v * ce), me(Ee, "y2", v * ce);
      }), V(Z, Ee);
    });
    var L = I(T);
    yt(L, 17, () => a(f), (Z) => Z.info.id, (Z, ce) => {
      var Ee = On(), ge = bt(Ee);
      {
        var Be = (we) => {
          var Ae = I0();
          de((Re) => {
            me(Ae, "points", Re), me(Ae, "stroke", a(ce).info.colour);
          }, [
            () => g(a(ce).values)
          ]), V(we, Ae);
        };
        Ce(ge, (we) => {
          h[a(ce).info.id] && we(Be);
        });
      }
      V(Z, Ee);
    }), E(k);
    var A = I(k, 2);
    let $;
    var x = I(A, 2);
    yt(x, 21, () => Object.entries(A0), ([Z, ce]) => Z, (Z, ce) => {
      var Ee = oe(() => np(a(ce), 2));
      let ge = () => a(Ee)[0], Be = () => a(Ee)[1];
      var we = R0(), Ae = M(we);
      Qt(Ae);
      var Re = I(Ae);
      E(we), de(() => {
        Or(Ae, ge()), Dn(Ae, a(u) === ge()), se(Re, ` ${Be() ?? ""}`);
      }), re("change", Ae, () => C(u, ge(), true)), V(Z, we);
    }), E(x);
    var R = I(x, 2), O = M(R);
    let z;
    var W = I(O, 2);
    {
      var le = (Z) => {
        var ce = L0(), Ee = M(ce);
        E(ce), de((ge) => se(Ee, `${ge ?? ""} of ${rs.length ?? ""} shown`), [
          () => rs.filter((ge) => h[ge.id]).length
        ]), V(Z, ce);
      };
      Ce(W, (Z) => {
        a(i) && Z(le);
      });
    }
    E(R);
    var pe = I(R, 2);
    {
      var Se = (Z) => {
        var ce = F0();
        yt(ce, 21, () => rs, (Ee) => Ee.id, (Ee, ge) => {
          var Be = O0(), we = M(Be);
          Qt(we);
          var Ae = I(we, 2);
          let Re;
          var ue = I(Ae);
          E(Be), de(() => {
            Dn(we, h[a(ge).id]), Re = Tt(Ae, "", Re, {
              background: a(ge).colour
            }), se(ue, ` ${a(ge).label ?? ""}`);
          }), re("change", we, (fe) => h[a(ge).id] = fe.currentTarget.checked), V(Ee, Be);
        }), E(ce), V(Z, ce);
      };
      Ce(pe, (Z) => {
        a(i) || Z(Se);
      });
    }
    E(S), de(() => {
      $ = lt(A, 1, "split svelte-13wj123", null, $, {
        active: a(t)
      }), me(R, "aria-expanded", !a(i)), me(R, "title", a(i) ? "Show the histories to choose from" : "Fold the histories away"), z = lt(O, 1, "chevron svelte-13wj123", null, z, {
        open: !a(i)
      });
    }), re("pointerdown", A, c), re("dblclick", A, () => qr("graph", null)), re("click", R, o), V(n, S), Pt();
  }
  sn([
    "pointerdown",
    "dblclick",
    "change",
    "click"
  ]);
  var U0 = Q('<button type="button" class="text place svelte-61lacj" title="Go there"> </button>'), B0 = Q('<span class="text svelte-61lacj"> </span>'), $0 = Q('<li><span class="when svelte-61lacj"> </span> <!></li>'), W0 = Q('<ol class="svelte-61lacj"></ol>'), z0 = Q('<p class="none svelte-61lacj">No messages yet.</p>'), H0 = Q('<div class="messages svelte-61lacj" data-panel-body="messages"><!></div>');
  function V0(n, e) {
    At(e, true);
    const t = oe(() => [
      ...X.messageLog
    ].reverse());
    var r = H0(), i = M(r);
    {
      var o = (u) => {
        var h = W0();
        yt(h, 23, () => a(t), (f, w) => a(t).length - w, (f, w) => {
          var v = $0();
          let g;
          var S = M(v), k = M(S, true);
          E(S);
          var y = I(S, 2);
          {
            var T = (A) => {
              var $ = U0(), x = M($, true);
              E($), de((R) => se(x, R), [
                () => ss(a(w).index)
              ]), re("click", $, () => X.panMapTo(a(w).x, a(w).y, true)), V(A, $);
            }, L = (A) => {
              var $ = B0(), x = M($, true);
              E($), de((R) => se(x, R), [
                () => ss(a(w).index)
              ]), V(A, $);
            };
            Ce(y, (A) => {
              a(w).x >= 0 && a(w).y >= 0 ? A(T) : A(L, -1);
            });
          }
          E(v), de((A) => {
            g = lt(v, 1, "svelte-61lacj", null, g, {
              important: a(w).important
            }), se(k, A);
          }, [
            () => Rl(a(w).month, a(w).year)
          ]), V(f, v);
        }), E(h), V(u, h);
      }, c = (u) => {
        var h = z0();
        V(u, h);
      };
      Ce(i, (u) => {
        a(t).length ? u(o) : u(c, -1);
      });
    }
    E(r), V(n, r), Pt();
  }
  sn([
    "click"
  ]);
  const Y0 = "" + new URL("../assets/tilessm.CqZprp4v.png", import.meta.url).href;
  var j0 = Q("<option> </option>"), q0 = Q('<span class="swatch svelte-6tafd5" title="Falling"></span>'), G0 = Q('<span class="swatch svelte-6tafd5" title="More of it, more of these pixels"></span> <!>', 1), X0 = Q('<div data-panel-body="map" class="map-panel svelte-6tafd5"><label class="choose svelte-6tafd5"><span>Overlay:</span> <button type="button" class="pie-button svelte-6tafd5" title="Choose an overlay from a pie menu" aria-label="Choose an overlay from a pie menu">\u{1F967}</button> <select class="svelte-6tafd5"><option>None</option><!></select> <!></label> <div class="map svelte-6tafd5" role="img" aria-label="The whole city; press or drag to move the map there"><canvas></canvas> <canvas class="over svelte-6tafd5"></canvas></div></div> <!>', 1);
  function K0(n, e) {
    At(e, true);
    const t = Qr({
      count: 10,
      first: 0,
      clockwise: true,
      label: "Overlay",
      note: `Point to see one on the map,
let go to keep it`
    }, [
      ...to.slice(0, 5).map((q) => ({
        label: q.label,
        about: q.about,
        action: `overlay:${q.id}`
      })),
      {
        label: "None",
        about: "Just the city",
        action: "overlay:"
      },
      ...to.slice(5).map((q) => ({
        label: q.label,
        about: q.about,
        action: `overlay:${q.id}`
      }))
    ]);
    let r = G(null);
    wt(() => {
      if (a(r)) return wo();
    });
    let i = G(true), o = "";
    function c(q) {
      fo(q), Ki(typeof (q == null ? void 0 : q.action) == "string" ? q.action.replace(/^overlay:/, "") : o);
    }
    function u(q) {
      o = Kn.id, q.preventDefault(), q.currentTarget.setPointerCapture(q.pointerId), C(i, true), C(r, {
        x: q.clientX,
        y: q.clientY
      }, true);
    }
    function h(q) {
      if (q.key !== "Enter" && q.key !== " ") return;
      q.preventDefault();
      const ke = q.currentTarget.getBoundingClientRect();
      o = Kn.id, C(i, false), C(r, {
        x: ke.left + ke.width / 2,
        y: ke.top + ke.height / 2
      }, true);
    }
    function f(q, ke) {
      C(r, null), ho(), typeof (ke == null ? void 0 : ke.action) == "string" && Ki(ke.action.replace(/^overlay:/, ""));
    }
    function w() {
      C(r, null), Ki(o), po();
    }
    const v = 3, g = 1023, S = 250, k = 100;
    let y = G(null), T = G(null), L = G(null), A = G(120), $ = G(100), x = G(It({
      left: 0,
      top: 0,
      width: 0,
      height: 0
    }));
    const R = oe(() => Bo(Kn.id));
    let O = null, z = 0, W = null;
    async function le() {
      const q = new Image();
      q.src = Y0, await q.decode();
      const ke = document.createElement("canvas");
      ke.width = q.width, ke.height = q.height;
      const $e = ke.getContext("2d");
      $e.drawImage(q, 0, 0);
      const Ye = new Uint32Array($e.getImageData(0, 0, q.width, q.height).data.buffer);
      z = Math.floor(q.height / v), O = new Uint32Array(z * v * v);
      for (let nt = 0; nt < z; nt++) for (let pt = 0; pt < v; pt++) for (let xe = 0; xe < v; xe++) O[nt * 9 + pt * v + xe] = Ye[(nt * v + pt) * q.width + xe];
    }
    function pe() {
      const q = X.memory.mapU16, ke = X.memory.bounds();
      if (!q || !ke || !O || !a(T)) return;
      (ke.w !== a(A) || ke.h !== a($)) && (C(A, ke.w, true), C($, ke.h, true));
      const $e = a(A) * v, Ye = a($) * v;
      (!W || W.width !== $e || W.height !== Ye) && (W = new ImageData($e, Ye));
      const nt = new Uint32Array(W.data.buffer);
      for (let pt = 0; pt < a(A); pt++) for (let xe = 0; xe < a($); xe++) {
        let Ne = q[pt * a($) + xe] & g;
        Ne >= z && (Ne = 0);
        const mt = Ne * 9, Ze = xe * v * $e + pt * v;
        for (let ct = 0; ct < v; ct++) for (let Kt = 0; Kt < v; Kt++) nt[Ze + ct * $e + Kt] = O[mt + ct * v + Kt];
      }
      (a(T).width !== $e || a(T).height !== Ye) && (a(T).width = $e, a(T).height = Ye, Se()), a(T).getContext("2d").putImageData(W, 0, 0);
    }
    function Se() {
      if (!a(y) || !a(T) || !a(L) || !a(T).width) return;
      const q = a(y).getBoundingClientRect(), ke = Math.min(q.width / a(T).width, q.height / a(T).height), $e = a(T).width * ke, Ye = a(T).height * ke;
      C(x, {
        left: (q.width - $e) / 2,
        top: (q.height - Ye) / 2,
        width: $e,
        height: Ye
      }, true), C(Re, ke < 1);
      const nt = window.devicePixelRatio || 1, pt = Math.max(1, Math.round($e * nt)), xe = Math.max(1, Math.round(Ye * nt));
      (a(L).width !== pt || a(L).height !== xe) && (a(L).width = pt, a(L).height = xe), Ae();
    }
    let Z = null, ce = null, Ee = null, ge = 2654435769;
    function Be() {
      return ge ^= ge << 13, ge ^= ge >>> 17, ge ^= ge << 5, (ge >>> 0) / 4294967296;
    }
    function we() {
      var _a2;
      const q = (_a2 = X.simulator) == null ? void 0 : _a2.micropolis;
      if (!a(R) || !(q == null ? void 0 : q.getDataMap)) {
        Z = null;
        return;
      }
      const ke = q.getDataMap(a(R).which);
      (ke == null ? void 0 : ke.data) && (ce = {
        data: [],
        blockSize: ke.blockSize,
        width: ke.width,
        height: ke.height
      }, Z = Ow(a(R), ke));
    }
    function Ae() {
      if (!a(L) || !a(L).width) return;
      const q = a(L).getContext("2d"), ke = a(L).width, $e = a(L).height;
      if (q.clearRect(0, 0, ke, $e), a(R) && Z && ce) {
        (!Ee || Ee.width !== ke || Ee.height !== $e) && (Ee = new ImageData(ke, $e));
        const Ze = new Uint32Array(Ee.data.buffer);
        Ze.fill(0);
        const ct = cu(a(R).color), Kt = cu(a(R).negative ?? a(R).color), Ht = ce.blockSize, qt = ce.height, ot = a(A) / ke, Wt = a($) / $e;
        for (let Gt = 0; Gt < $e; Gt++) {
          const cn = Math.floor((Gt + 0.5) * Wt / Ht), fn = Gt * ke;
          for (let Xt = 0; Xt < ke; Xt++) {
            const Sn = Math.floor((Xt + 0.5) * ot / Ht), _n = Z[Sn * qt + cn];
            _n !== 0 && Be() < Math.abs(_n) * Fw && (Ze[fn + Xt] = _n > 0 ? ct : Kt);
          }
        }
        q.putImageData(Ee, 0, 0);
      }
      const Ye = X.mapView;
      if (Ye.w <= 0) return;
      const nt = ke / a(A), pt = $e / a($), xe = window.devicePixelRatio || 1, Ne = (Ye.x - Ye.w / 2) * nt, mt = (Ye.y - Ye.h / 2) * pt;
      q.lineWidth = 2 * xe, q.strokeStyle = "rgba(0, 0, 0, 0.7)", q.strokeRect(Ne + xe, mt + xe, Ye.w * nt, Ye.h * pt), q.lineWidth = 1.5 * xe, q.strokeStyle = "#ffffff", q.strokeRect(Ne, mt, Ye.w * nt, Ye.h * pt);
    }
    wt(() => {
      X.mapView, Ae();
    }), wt(() => {
      X.mapRevision, pe(), we();
    }), wt(() => {
      Kn.id, we(), Ae();
    });
    let Re = G(false);
    wt(() => {
      const q = X.quake;
      if (!(!q.strength || !a(y))) return Pl(a(y), q.strength, q.at);
    }), Fr(() => {
      const q = new ResizeObserver(Se);
      a(y) && q.observe(a(y));
      let ke = 0, $e = 0;
      return le().then(() => {
        pe(), we(), Se(), ke = window.setInterval(() => {
          pe(), we();
        }, S), $e = window.setInterval(() => {
          a(R) && Ae();
        }, k);
      }), () => {
        clearInterval(ke), clearInterval($e), q.disconnect();
      };
    });
    function ue(q) {
      if (!a(y) || a(x).width <= 0) return null;
      const ke = a(y).getBoundingClientRect(), $e = (q.clientX - ke.left - a(x).left) / a(x).width * a(A), Ye = (q.clientY - ke.top - a(x).top) / a(x).height * a($);
      return [
        Math.max(0, Math.min(a(A), $e)),
        Math.max(0, Math.min(a($), Ye))
      ];
    }
    function fe(q) {
      q.preventDefault();
      const ke = Math.exp(-q.deltaY * (q.deltaMode === 1 ? 0.05 : 15e-4)), $e = Math.max(0.8, Math.min(1.25, ke));
      Bt.dispatch($e > 1 ? "view.zoom-in" : "view.zoom-out", {
        source: "panel",
        args: {
          factor: $e
        }
      });
    }
    let H = false;
    function ye(q) {
      const ke = ue(q);
      ke && X.panMapTo(ke[0], ke[1]);
    }
    function Fe(q) {
      var _a2;
      q.button === 0 && (H = true, (_a2 = a(y)) == null ? void 0 : _a2.setPointerCapture(q.pointerId), ye(q));
    }
    function Te(q) {
      H && ye(q);
    }
    function J(q) {
      var _a2;
      H = false, (_a2 = a(y)) == null ? void 0 : _a2.releasePointerCapture(q.pointerId);
    }
    var Pe = X0(), he = bt(Pe), Qe = M(he), ee = I(M(Qe), 2), N = I(ee, 2), K = M(N);
    K.value = K.__value = "";
    var te = I(K);
    yt(te, 17, () => to, (q) => q.id, (q, ke) => {
      var $e = j0(), Ye = M($e, true);
      E($e);
      var nt = {};
      de(() => {
        se(Ye, a(ke).label), nt !== (nt = a(ke).id) && ($e.value = ($e.__value = a(ke).id) ?? "");
      }), V(q, $e);
    }), E(N);
    var De;
    To(N);
    var Me = I(N, 2);
    {
      var it = (q) => {
        var ke = G0(), $e = bt(ke);
        let Ye;
        var nt = I($e, 2);
        {
          var pt = (xe) => {
            var Ne = q0();
            let mt;
            de(() => mt = Tt(Ne, "", mt, {
              background: a(R).negative
            })), V(xe, Ne);
          };
          Ce(nt, (xe) => {
            a(R).negative && xe(pt);
          });
        }
        de(() => Ye = Tt($e, "", Ye, {
          background: a(R).color
        })), V(q, ke);
      };
      Ce(Me, (q) => {
        a(R) && q(it);
      });
    }
    E(Qe);
    var Y = I(Qe, 2);
    let ae;
    var j = M(Y);
    let He;
    tn(j, (q) => C(T, q), () => a(T));
    var Je = I(j, 2);
    let qe;
    tn(Je, (q) => C(L, q), () => a(L)), E(Y), tn(Y, (q) => C(y, q), () => a(y)), E(he);
    var st = I(he, 2);
    {
      var dt = (q) => {
        {
          let ke = oe(() => So && a(i));
          bo(q, {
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
            oncancel: w,
            onhighlight: ($e, Ye) => c(Ye)
          });
        }
      };
      Ce(st, (q) => {
        a(r) && q(dt);
      });
    }
    de(() => {
      De !== (De = Kn.id) && (N.value = (N.__value = Kn.id) ?? "", fs(N, Kn.id)), ae = Tt(Y, "", ae, {
        "aspect-ratio": `${a(A) ?? ""} / ${a($) ?? ""}`
      }), He = lt(j, 1, "city svelte-6tafd5", null, He, {
        shrunk: a(Re)
      }), qe = Tt(Je, "", qe, {
        left: `${a(x).left ?? ""}px`,
        top: `${a(x).top ?? ""}px`,
        width: `${a(x).width ?? ""}px`,
        height: `${a(x).height ?? ""}px`
      });
    }), re("pointerdown", ee, u), re("contextmenu", ee, (q) => q.preventDefault()), re("keydown", ee, h), re("change", N, (q) => Ki(q.currentTarget.value)), re("pointerdown", Y, Fe), re("pointermove", Y, Te), re("pointerup", Y, J), wn("pointercancel", Y, J), wn("wheel", Y, fe), V(n, Pe), Pt();
  }
  sn([
    "pointerdown",
    "contextmenu",
    "keydown",
    "change",
    "pointermove",
    "pointerup"
  ]);
  var J0 = Q('<div class="sprite-smoke svelte-1mg280h"></div>'), Z0 = Q('<div class="sprite-sheet svelte-1mg280h"></div>');
  function pf(n, e) {
    At(e, true);
    const t = oe(() => gv(e.viewport, e.instance)), r = oe(() => Po(e.instance.packId, e.instance.manifestId)), i = oe(() => {
      var _a2, _b2;
      return ((_a2 = a(r)) == null ? void 0 : _a2.frames.find((f) => f.index === e.instance.frame)) ?? ((_b2 = a(r)) == null ? void 0 : _b2.frames[0]);
    }), o = oe(() => e.instance.manifestId === Al);
    var c = On(), u = bt(c);
    {
      var h = (f) => {
        var w = On(), v = bt(w);
        {
          var g = (k) => {
            var y = J0();
            let T;
            de(() => T = Tt(y, "", T, {
              left: `${a(t).bounds.x + a(t).bounds.w * 0.25}px`,
              top: `${a(t).bounds.y + a(t).bounds.h * 0.25}px`,
              width: `${a(t).bounds.w * 0.5}px`,
              height: `${a(t).bounds.h * 0.5}px`,
              "background-color": e.instance.tint ?? "#ffffff",
              opacity: e.instance.opacity ?? 0.7,
              "z-index": e.instance.zIndex ?? 50
            })), V(k, y);
          }, S = (k) => {
            var y = Z0();
            let T;
            de(() => {
              var _a2, _b2;
              return T = Tt(y, "", T, {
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
            }), V(k, y);
          };
          Ce(v, (k) => {
            a(o) ? k(g) : k(S, -1);
          });
        }
        V(f, w);
      };
      Ce(u, (f) => {
        a(t) && a(r) && f(h);
      });
    }
    V(n, c), Pt();
  }
  var Q0 = Q('<div class="head svelte-1qhr7s7"><button type="button" class="step svelte-1qhr7s7" title="Earlier notice">\u2039</button> <span class="count svelte-1qhr7s7"> </span> <button type="button" class="step svelte-1qhr7s7" title="Later notice">\u203A</button> <span class="when svelte-1qhr7s7"> </span></div> <p class="text svelte-1qhr7s7"> </p>', 1), e1 = Q('<p class="none">No notices yet. Disasters and other news show here, with a view of the place.</p>'), t1 = Q('<div class="sprites svelte-1qhr7s7" aria-hidden="true"></div>'), n1 = Q('<span class="follow svelte-1qhr7s7"> </span>'), r1 = Q('<div data-panel-body="notice" class="notice svelte-1qhr7s7"><!> <div><canvas aria-label="A live view of the place; press to take the map there" class="svelte-1qhr7s7"></canvas> <!> <!></div></div>');
  function i1(n, e) {
    At(e, true);
    const t = 16, r = 0, i = {
      23: r,
      42: 9,
      20: 18,
      21: 30,
      22: 30,
      41: 30
    }, o = 24, c = oe(() => Wn.current), u = oe(() => Wn.list.length), h = oe(() => Wn.index), f = oe(() => a(c) !== null && a(c).x >= 0 && a(c).y >= 0), w = oe(() => a(c) ? n0(a(c)) : null), v = oe(() => a(w) === Ti.monster ? "the monster" : a(w) === Ti.tornado ? "the tornado" : a(w) === Ti.helicopter ? "the helicopter" : null);
    let g = G(null), S = G(null), k = null, y = o, T = G(false);
    wt(() => {
      const H = a(c) ? i[a(c).index] ?? o : o;
      C(T, H === r), a(T) || (y = H), O(), z();
    });
    let L = {
      x: 0,
      y: 0
    }, A = G(false), $ = G(null);
    const x = oe(() => a($) ? os() : []);
    function R() {
      if (a(w) === null) return null;
      const H = os().find((J) => J.id.startsWith(`engine-${a(w)}-`));
      if (!H) return null;
      const ye = Po(H.packId, H.manifestId), Fe = (ye == null ? void 0 : ye.frameWidth) ?? 0, Te = (ye == null ? void 0 : ye.frameHeight) ?? 0;
      return [
        (H.worldX - (H.xHot ?? 0) + Fe / 2) / t,
        (H.worldY - (H.yHot ?? 0) + Te / 2) / t
      ];
    }
    function O() {
      var _a2;
      if (!k || !a(S)) return;
      const H = a(S).getBoundingClientRect();
      if (H.width <= 0 || H.height <= 0) return;
      const ye = window.devicePixelRatio || 1;
      if (a(T)) {
        const J = (_a2 = X.simulator) == null ? void 0 : _a2.micropolisengine, Pe = (J == null ? void 0 : J.WORLD_W) ?? 120, he = (J == null ? void 0 : J.WORLD_H) ?? 100;
        y = Math.min(H.width / Pe, H.height / he);
      }
      const Fe = Math.round(H.width * ye), Te = Math.round(H.height * ye);
      (a(S).width !== Fe || a(S).height !== Te) && (a(S).width = Fe, a(S).height = Te), k.setScreenSize(H.width, H.height, ye, false), k.zoomTo(y * ye / (k.atlasTileWidth * 4)), Tr(k, false);
    }
    function z() {
      const H = X.simulator;
      if (!k || !H || !a(f) || !a(c) || !H.syncMapViews()) return;
      k.mapData = H.mapData, k.mopData = H.mopData;
      const ye = R();
      C(A, ye !== null);
      const Fe = H.micropolisengine;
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
      const Te = a(S).getBoundingClientRect(), J = y / t, Pe = L.x * t, he = L.y * t;
      C($, {
        zoom: J,
        tileWidth: 1,
        tileHeight: 1,
        worldPixelToScreen: ([Qe, ee]) => [
          (Qe - Pe) * J + Te.width / 2,
          (ee - he) * J + Te.height / 2
        ]
      }, true);
    }
    let W = Wn.list.length;
    wt(() => {
      const H = Wn.list;
      H.length > W && H.slice(W).some(r0) ? Wn.newest() : H.length > W && Wn.following && Wn.hold(W - 1), W = H.length;
    }), wt(() => {
      const H = X.quake;
      if (!(!H.strength || !a(g))) return Pl(a(g), H.strength, H.at);
    }), Fr(() => {
      let H = 0, ye = 0, Fe = false;
      const Te = new ResizeObserver(() => {
        O(), z();
      });
      a(g) && Te.observe(a(g));
      let J = false;
      async function Pe() {
        const Qe = X.simulator, ee = Qe == null ? void 0 : Qe.micropolisengine;
        if (!a(S) || !Qe || !ee || !Qe.syncMapViews()) return;
        J = true;
        const N = Fu(a(S), {
          prefer: [
            "canvas"
          ]
        });
        N && (await N.renderer.initialize(a(S), N.context, Qe.mapData, Qe.mopData, ee.WORLD_W, ee.WORLD_H, t, t, [
          Qu
        ]), !Fe && (k = N.renderer, O()));
      }
      const he = (Qe) => {
        !k && !J && Pe(), k && Qe - ye > 50 && (ye = Qe, z()), H = requestAnimationFrame(he);
      };
      return H = requestAnimationFrame(he), () => {
        Fe = true, cancelAnimationFrame(H), Te.disconnect();
      };
    });
    function le() {
      X.panMapTo(L.x, L.y, true);
    }
    function pe(H) {
      H.preventDefault(), C(T, false), y = Math.max(2, Math.min(64, y * (H.deltaY > 0 ? 0.9 : 1.1))), O(), z();
    }
    var Se = r1(), Z = M(Se);
    {
      var ce = (H) => {
        var ye = Q0(), Fe = bt(ye), Te = M(Fe), J = I(Te, 2), Pe = M(J);
        E(J);
        var he = I(J, 2), Qe = I(he, 2), ee = M(Qe, true);
        E(Qe), E(Fe);
        var N = I(Fe, 2), K = M(N, true);
        E(N), de((te, De) => {
          Te.disabled = a(h) <= 0, se(Pe, `${a(h) + 1} of ${a(u) ?? ""}`), he.disabled = a(h) >= a(u) - 1, se(ee, te), se(K, De);
        }, [
          () => Rl(a(c).month, a(c).year),
          () => ss(a(c).index)
        ]), re("click", Te, () => Wn.previous()), re("click", he, () => Wn.next()), V(H, ye);
      }, Ee = (H) => {
        var ye = e1();
        V(H, ye);
      };
      Ce(Z, (H) => {
        a(c) ? H(ce) : H(Ee, -1);
      });
    }
    var ge = I(Z, 2);
    let Be;
    var we = M(ge);
    tn(we, (H) => C(S, H), () => a(S));
    var Ae = I(we, 2);
    {
      var Re = (H) => {
        var ye = t1();
        yt(ye, 21, () => a(x), (Fe) => Fe.id, (Fe, Te) => {
          pf(Fe, {
            get instance() {
              return a(Te);
            },
            get viewport() {
              return a($);
            }
          });
        }), E(ye), V(H, ye);
      };
      Ce(Ae, (H) => {
        a($) && H(Re);
      });
    }
    var ue = I(Ae, 2);
    {
      var fe = (H) => {
        var ye = n1(), Fe = M(ye, true);
        E(ye), de((Te) => se(Fe, Te), [
          () => a(A) ? `Following ${a(v)}` : `${a(v)[0].toUpperCase()}${a(v).slice(1)} is gone`
        ]), V(H, ye);
      };
      Ce(ue, (H) => {
        a(v) && H(fe);
      });
    }
    E(ge), tn(ge, (H) => C(g, H), () => a(g)), E(Se), de(() => Be = lt(ge, 1, "view svelte-1qhr7s7", null, Be, {
      hidden: !a(f)
    })), re("pointerdown", we, le), wn("wheel", we, pe), V(n, Se), Pt();
  }
  sn([
    "click",
    "pointerdown"
  ]);
  var s1 = Q("<option> </option>"), o1 = Q('<select class="voice svelte-gb7ov"><option> </option><!></select>');
  function a1(n, e) {
    At(e, true);
    let t = Ct(e, "sample", 3, ""), r = Ct(e, "yours", 3, false);
    Fr(Dr);
    function i(h) {
      r() ? Sm(h) : ym(h), speechSynthesis.cancel();
      const f = t() || (r() ? "This is how you will sound." : "This is how the Machine Room will sound.");
      speechSynthesis.speak(r() ? km(f) : as(f));
    }
    var o = On(), c = bt(o);
    {
      var u = (h) => {
        var f = o1(), w = M(f), v = M(w);
        E(w), w.value = w.__value = "";
        var g = I(w);
        yt(g, 17, () => Et.voices, (k) => k.voiceURI, (k, y) => {
          var T = s1(), L = M(T);
          E(T);
          var A = {};
          de(() => {
            se(L, `${a(y).name ?? ""}${a(y).localService ? "" : " (online)"}`), A !== (A = a(y).name) && (T.value = (T.__value = a(y).name) ?? "");
          }), V(k, T);
        }), E(f);
        var S;
        To(f), de((k) => {
          me(f, "aria-label", r() ? "Your voice" : "Voice"), me(f, "title", r() ? "The voice that says what you type, when the machine reads aloud" : "The voice the Machine Room speaks with, on every page"), se(v, `Default (${k ?? ""})`), S !== (S = r() ? Et.you : Et.name) && (f.value = (f.__value = r() ? Et.you : Et.name) ?? "", fs(f, r() ? Et.you : Et.name));
        }, [
          () => r() ? wm() : bm()
        ]), re("change", f, (k) => i(k.currentTarget.value)), V(h, f);
      };
      Ce(c, (h) => {
        Et.voices.length && h(u);
      });
    }
    V(n, o), Pt();
  }
  sn([
    "change"
  ]);
  var l1 = Q('<label class="svelte-1vahjyp"> <input type="range" class="svelte-1vahjyp"/> <output class="svelte-1vahjyp"> </output></label>'), c1 = Q('<span class="tone svelte-1vahjyp" role="group" aria-label="Volume, speed and pitch"></span>');
  function u1(n, e) {
    At(e, false), Fr(Dr);
    const t = Object.keys(Jr);
    function r() {
      const o = speechSynthesis.speaking || speechSynthesis.pending;
      o && speechSynthesis.cancel();
      const c = () => speechSynthesis.speak(as("This is how the Machine Room will sound."));
      o ? setTimeout(c, 30) : c();
    }
    xu();
    var i = c1();
    yt(i, 5, () => t, (o) => o, (o, c) => {
      const u = rp(() => Jr[a(c)]);
      var h = l1(), f = M(h), w = I(f);
      Qt(w);
      var v = I(w, 2), g = M(v, true);
      E(v), E(h), de((S) => {
        me(h, "title", `${a(u).label ?? ""} of every voice, ${a(u).min ?? ""} to ${a(u).max ?? ""}; ${a(u).normal ?? ""} is normal. Double-click to set it back.`), se(f, `${a(u).label ?? ""} `), me(w, "min", a(u).min), me(w, "max", a(u).max), me(w, "step", a(u).step), Or(w, Et[a(c)]), se(g, S);
      }, [
        () => Et[a(c)].toFixed(2)
      ]), re("input", w, (S) => Ac(a(c), Number(S.currentTarget.value))), re("change", w, r), re("dblclick", w, () => {
        Ac(a(c), a(u).normal), r();
      }), V(o, h);
    }), E(i), V(n, i), Pt();
  }
  sn([
    "input",
    "change",
    "dblclick"
  ]);
  var d1 = Q('<span class="status svelte-2nsgm5"> </span>'), f1 = Q(`<div class="sound-settings" data-part="sound-settings" data-panel-body="sound" role="group" aria-label="Sound and speech"><section class="group"><h3 class="group-title">Effects</h3> <div class="indent stack svelte-2nsgm5"><label class="check svelte-2nsgm5"><input type="checkbox"/> Play sound effects</label> <label title="Polite Canadian sorrow: off, a refusal is a quiet boop instead"><input type="checkbox"/> Say "Sorry" when a tool can't</label> <label><span>Volume:</span> <input type="range" min="0" max="1" step="0.05" class="svelte-2nsgm5"/></label></div></section> <section class="group"><h3 class="group-title">Speech</h3> <div class="indent stack svelte-2nsgm5"><label class="check svelte-2nsgm5"><input type="checkbox"/> Speak names of tools and pie items</label> <label><span>Disabled items:</span> <input type="range" min="0" max="1" step="0.05" title="How loud the names of items you cannot choose are" class="svelte-2nsgm5"/></label> <fieldset class="source svelte-2nsgm5"><legend class="svelte-2nsgm5">Spoken with:</legend> <label class="check indent svelte-2nsgm5"><input type="radio" name="speech-source" value="custom"/> Recordings, else the synthesizer</label> <label class="check indent svelte-2nsgm5"><input type="radio" name="speech-source" value="synth"/> The synthesizer only</label></fieldset> <div class="try indent svelte-2nsgm5"><button type="button">Try it</button> <!></div></div></section> <section class="group"><h3 class="group-title">Voice</h3> <div class="indent stack voice svelte-2nsgm5"><!> <!></div></section></div>`);
  function h1(n, e) {
    At(e, false), xu();
    var t = f1(), r = M(t), i = I(M(r), 2), o = M(i), c = M(o);
    Qt(c), Tn(), E(o);
    var u = I(o, 2);
    let h;
    var f = M(u);
    Qt(f), Tn(), E(u);
    var w = I(u, 2);
    let v;
    var g = I(M(w), 2);
    Qt(g), E(w), E(i), E(r);
    var S = I(r, 2), k = I(M(S), 2), y = M(k), T = M(y);
    Qt(T), Tn(), E(y);
    var L = I(y, 2);
    let A;
    var $ = I(M(L), 2);
    Qt($), E(L);
    var x = I(L, 2), R = I(M(x), 2), O = M(R);
    Qt(O), Tn(), E(R);
    var z = I(R, 2), W = M(z);
    Qt(W), Tn(), E(z), E(x);
    var le = I(x, 2), pe = M(le), Se = I(pe, 2);
    {
      var Z = (we) => {
        var Ae = d1(), Re = M(Ae, true);
        E(Ae), de(() => se(Re, sr.last)), V(we, Ae);
      };
      Ce(Se, (we) => {
        sr.last && we(Z);
      });
    }
    E(le), E(k), E(S);
    var ce = I(S, 2), Ee = I(M(ce), 2), ge = M(Ee);
    a1(ge, {
      sample: "Residential"
    });
    var Be = I(ge, 2);
    u1(Be, {}), E(Ee), E(ce), E(t), de(() => {
      Dn(c, Dt.effects), h = lt(u, 1, "check svelte-2nsgm5", null, h, {
        off: !Dt.effects
      }), Dn(f, Dt.sorry), f.disabled = !Dt.effects, v = lt(w, 1, "slider svelte-2nsgm5", null, v, {
        off: !Dt.effects
      }), Or(g, Dt.volume), g.disabled = !Dt.effects, Dn(T, Dt.speech), A = lt(L, 1, "slider svelte-2nsgm5", null, A, {
        off: !Dt.speech
      }), Or($, Dt.disabledVolume), $.disabled = !Dt.speech, x.disabled = !Dt.speech, Dn(O, Dt.speechSource === "custom"), Dn(W, Dt.speechSource === "synth"), pe.disabled = !Dt.speech;
    }), re("change", c, (we) => Wr({
      effects: we.currentTarget.checked
    })), re("change", f, (we) => Wr({
      sorry: we.currentTarget.checked
    })), re("input", g, (we) => Wr({
      volume: Number(we.currentTarget.value)
    })), re("change", T, (we) => Wr({
      speech: we.currentTarget.checked
    })), re("input", $, (we) => Wr({
      disabledVolume: Number(we.currentTarget.value)
    })), re("change", O, () => Wr({
      speechSource: "custom"
    })), re("change", W, () => Wr({
      speechSource: "synth"
    })), re("click", pe, function(...we) {
      Dm == null ? void 0 : Dm.apply(this, we);
    }), V(n, t), Pt();
  }
  sn([
    "change",
    "input",
    "click"
  ]);
  var p1 = Q('<li class="svelte-3b2j92"><a target="_blank" rel="noopener" class="svelte-3b2j92"> </a> <span class="svelte-3b2j92"> </span></li>'), m1 = Q('<section class="svelte-3b2j92"><h3 class="svelte-3b2j92"> </h3> <p class="for svelte-3b2j92"> </p> <ul class="svelte-3b2j92"></ul></section>'), g1 = Q(`<div class="about svelte-3b2j92"><p class="lead svelte-3b2j92">Micropolis is SimCity's own simulator. Will Wright designed SimCity at Maxis in 1989; Electronic Arts released its code under the GPL in 2008,
		as Micropolis, for the One Laptop per Child project. Don Hopkins made this web edition: the engine compiled to WebAssembly, with pie menus,
		panels and speech.</p> <p class="credits svelte-3b2j92"><b>Simulation:</b> Will Wright. <b>Unix version, interface, multi-player:</b> Don Hopkins. <b>Code cleanup and documentation:</b> Albert Hofkamp. <b>Graphic and multi-player game design:</b> Tom Tjon a Loi. <b>Motherboard tiles:</b> Corey Jackson. <a href="/manual/credits.html" target="_blank" rel="noopener" class="svelte-3b2j92">Everyone else</a>.</p> <!> <p class="support svelte-3b2j92">Micropolis is free software. <a href="https://www.patreon.com/DonHopkins" target="_blank" rel="noopener noreferrer" class="svelte-3b2j92">Support its work on Patreon</a>.</p></div>`);
  function v1(n) {
    const e = "https://github.com/SimHacker/MicropolisCore", t = [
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
            href: `${e}/blob/main/skills/pie-menu-design/PRINCIPLES.md`,
            label: "Why pie menus work",
            about: "Fitts' law, direct manipulation, an interface to agency"
          },
          {
            href: `${e}/blob/main/skills/pie-menu-design/EXAMPLES.md`,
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
            href: e,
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
    var r = g1(), i = I(M(r), 4);
    yt(i, 1, () => t, (o) => o.title, (o, c) => {
      var u = m1(), h = M(u), f = M(h, true);
      E(h);
      var w = I(h, 2), v = M(w, true);
      E(w);
      var g = I(w, 2);
      yt(g, 5, () => a(c).links, (S) => S.href, (S, k) => {
        var y = p1(), T = M(y), L = M(T, true);
        E(T);
        var A = I(T, 2), $ = M(A, true);
        E(A), E(y), de(() => {
          me(T, "href", a(k).href), se(L, a(k).label), se($, a(k).about);
        }), V(S, y);
      }), E(g), E(u), de(() => {
        se(f, a(c).title), se(v, a(c).for);
      }), V(o, u);
    }), Tn(2), E(r), V(n, r);
  }
  const Hr = {
    map: {
      id: "map",
      title: "Map",
      about: "The whole city small, with overlays",
      body: K0
    },
    city: {
      id: "city",
      title: "City",
      about: "Save, load, download and start cities",
      body: e0
    },
    speed: {
      id: "speed",
      title: "Speed",
      about: "How fast time goes, and pause",
      body: v0
    },
    demand: {
      id: "demand",
      title: "Demand",
      about: "What the city wants built next",
      body: id
    },
    budget: {
      id: "budget",
      title: "Budget",
      about: "Taxes and what the city spends",
      body: cb
    },
    evaluation: {
      id: "evaluation",
      title: "Evaluation",
      about: `How the city is doing,
and what people think`,
      body: E0
    },
    graph: {
      id: "graph",
      title: "Graphs",
      about: "The city over ten or 120 years",
      body: N0
    },
    notice: {
      id: "notice",
      title: "Notice",
      about: "The latest news, with a live view of it",
      body: i1
    },
    messages: {
      id: "messages",
      title: "Messages",
      about: "Everything the city has said",
      body: V0
    },
    options: {
      id: "options",
      title: "Options",
      about: "The city options, tile set and level",
      body: p0
    },
    disasters: {
      id: "disasters",
      title: "Disasters",
      about: "Make one happen, if you dare",
      body: o0
    },
    sound: {
      id: "sound",
      title: "Sound",
      about: "Sounds, speech and the voice",
      body: h1
    },
    about: {
      id: "about",
      title: "About",
      about: "Who made Micropolis, and where to read more",
      body: v1
    }
  };
  var y1 = Q('<div class="release svelte-f6d2vr" role="status">Release<br/>to<br/> </div>'), b1 = Q('<button type="button" class="chip svelte-f6d2vr"> </button>'), w1 = Q('<div role="status"> </div>'), S1 = Q(`<section data-shake=""><header role="button" tabindex="0" aria-haspopup="menu" title="Press for the panel's pie: up, down, top, bottom, fit, close" class="svelte-f6d2vr"><h2 class="svelte-f6d2vr"> </h2> <button type="button" class="close svelte-f6d2vr" title="Close">\xD7</button></header> <div><!></div> <div class="edge svelte-f6d2vr" role="separator" aria-orientation="horizontal" title="Drag to resize; double-click for its own height"></div></section>`), _1 = Q('<aside><!> <div role="separator" aria-orientation="vertical" aria-label="Resize panels"></div> <nav aria-label="Panels" data-shake=""><span class="corner svelte-f6d2vr" aria-hidden="true"></span> <button type="button" class="pie-button svelte-f6d2vr" aria-label="Open the panel pie">\u{1F967}</button> <!></nav> <!> <div role="separator" aria-orientation="horizontal" aria-label="Make the panel buttons shorter or taller" title="Click to hide the panel buttons or bring them back; drag to make them shorter or taller"></div> <div><!> <div class="panels-space svelte-f6d2vr" aria-hidden="true">Click here for the menu of panels</div></div></aside>'), k1 = Q('<div role="separator" aria-orientation="vertical" aria-label="Pull out the panels" title="Pull out the panels"></div> <!> <button type="button" class="toggle svelte-f6d2vr" data-shake=""> </button> <!> <!>', 1);
  function x1(n, e) {
    At(e, true);
    let t = G(null);
    wt(() => {
      vy() && or(() => Ai("budget"));
    });
    let r = G(null);
    wt(() => {
      const N = yo.panel;
      yo.at, N && Ra().then(() => {
        var _a2;
        const K = (_a2 = a(t)) == null ? void 0 : _a2.querySelector(`[data-stack-panel="${N}"]`);
        K == null ? void 0 : K.scrollIntoView({
          block: "nearest",
          behavior: "smooth"
        }), K == null ? void 0 : K.animate([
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
        }), C(r, N, true), setTimeout(() => C(r, null), 1200);
      });
    });
    const i = "micropolis-strip-height";
    function o() {
      try {
        const N = Number(localStorage.getItem(i));
        return localStorage.getItem(i) !== null && Number.isFinite(N) && N >= 0 ? N : null;
      } catch {
        return null;
      }
    }
    let c = G(It(o())), u = G(null), h = G(false);
    function f(N) {
      C(c, N === null ? null : Math.max(0, Math.round(N)), true);
      try {
        a(c) === null ? localStorage.removeItem(i) : localStorage.setItem(i, String(a(c)));
      } catch {
      }
    }
    let w = G(null);
    function v(N) {
      if (N.button !== 0 || !a(u)) return;
      N.preventDefault();
      const K = N.currentTarget;
      K.setPointerCapture(N.pointerId), C(h, true);
      const te = N.clientY, De = a(u).getBoundingClientRect().height, Me = a(u).scrollHeight;
      C(w, a(c) === 0 ? "open" : "close", true);
      let it = false;
      const Y = (j) => {
        if (!it && Math.abs(j.clientY - te) < 4) return;
        it = true, C(w, null);
        const He = De + (j.clientY - te);
        f(He >= Me ? null : He);
      }, ae = () => {
        a(w) === "close" ? f(0) : a(w) === "open" && f(null), C(w, null), C(h, false), K.removeEventListener("pointermove", Y), K.removeEventListener("pointerup", ae), K.removeEventListener("pointercancel", ae);
      };
      K.addEventListener("pointermove", Y), K.addEventListener("pointerup", ae), K.addEventListener("pointercancel", ae);
    }
    const g = oe(() => a(c) !== null && a(c) < 30);
    let S = G(null);
    wt(() => (Hc({
      get: () => {
        var _a2;
        return ((_a2 = a(S)) == null ? void 0 : _a2.scrollTop) ?? 0;
      },
      set: (N) => {
        var _a2;
        return (_a2 = a(S)) == null ? void 0 : _a2.scrollTo({
          top: N,
          behavior: "smooth"
        });
      }
    }), () => Hc(null)));
    let k = G(null);
    function y(N) {
      var _a2;
      const K = nl(N, -1) < 0, te = nl(N, 1) < 0, De = ut.entries.findIndex((qe) => qe.panel === N), Me = (qe, st, dt, q) => ({
        label: qe,
        action: st,
        about: dt ? `${q}
${dt}` : q,
        ...dt ? {
          disabled: true
        } : {}
      }), it = K && `Already at the top;
move a panel above it first`, Y = te && `Already at the bottom;
move a panel below it first`, ae = A(N), j = (_a2 = ut.entries[De]) == null ? void 0 : _a2.height, He = (qe) => j !== void 0 && Math.abs(j - qe) <= 2, Je = Qr({
        count: 4,
        first: 0,
        clockwise: true,
        label: "Size",
        note: "Make this panel bigger or smaller"
      }, [
        Me("Big", "big", He(ae.big) && `Already big;
Small or Own size makes it shorter`, "Taller, to see more of it"),
        Me("Own size", "fit", j === void 0 && `Already its own height;
Big or Small changes it`, "Back to its own height"),
        Me("Small", "small", He(ae.small) && `Already small;
Big or Own size makes it taller`, "Shorter, to make room for others"),
        void 0
      ]);
      return Qr({
        count: 8,
        first: 0,
        clockwise: true,
        label: Hr[N].title,
        note: `${Hr[N].about}
Move it, size it, or close it`
      }, [
        Me("Up", "up", it, "Up past the panel above"),
        Me("Close", "close", false, "Close this panel"),
        {
          label: "Size",
          about: "Big, small, or its own size",
          submenu: Je
        },
        void 0,
        Me("Down", "down", Y, "Down past the panel below"),
        Me("Bottom", "bottom", Y, "To the bottom of the stack"),
        {
          label: "Panels",
          about: "Open or close any panel",
          submenu: a(Be)
        },
        Me("Top", "top", it, "To the top of the stack")
      ]);
    }
    const T = {};
    function L(N) {
      var _a2;
      return ((_a2 = a(t)) == null ? void 0 : _a2.querySelector(`[data-stack-panel="${N}"] .body`)) ?? null;
    }
    function A(N) {
      const K = L(N), te = ut.entries.find((Me) => Me.panel === N);
      K && (te == null ? void 0 : te.height) === void 0 && (T[N] = K.getBoundingClientRect().height);
      const De = T[N] ?? (te == null ? void 0 : te.height) ?? 200;
      return {
        own: De,
        big: Math.round(Math.min(dd, De * 1.75)),
        small: Math.round(Math.max(ud + 20, De * 0.5))
      };
    }
    function $(N) {
      Ra().then(() => {
        var _a2, _b2;
        return (_b2 = (_a2 = a(t)) == null ? void 0 : _a2.querySelector(`[data-stack-panel="${N}"]`)) == null ? void 0 : _b2.scrollIntoView({
          block: "nearest",
          behavior: "smooth"
        });
      });
    }
    wt(() => {
      if (a(k)) return wo();
    });
    function x(N, K) {
      N.button !== 0 && N.button !== 2 || N.target.closest("button") || (N.preventDefault(), N.currentTarget.setPointerCapture(N.pointerId), C(k, {
        id: K,
        pie: y(K),
        at: {
          x: N.clientX,
          y: N.clientY
        },
        pressed: true
      }, true));
    }
    function R(N, K) {
      if (N.key !== "Enter" && N.key !== " " || N.target !== N.currentTarget) return;
      N.preventDefault();
      const te = N.currentTarget.getBoundingClientRect();
      C(k, {
        id: K,
        pie: y(K),
        at: {
          x: te.left + te.width / 2,
          y: te.top + te.height / 2
        },
        pressed: false
      }, true);
    }
    function O(N, K) {
      var _a2;
      const te = (_a2 = a(k)) == null ? void 0 : _a2.id;
      if (C(k, null), !(!te || typeof (K == null ? void 0 : K.action) != "string")) switch (ho(), K.action) {
        case "up":
          Wc(te, -1);
          break;
        case "down":
          Wc(te, 1);
          break;
        case "top":
          zc(te, "top");
          break;
        case "bottom":
          zc(te, "bottom");
          break;
        case "fit":
          qr(te, null), $(te);
          break;
        case "big":
          qr(te, A(te).big), $(te);
          break;
        case "small":
          qr(te, A(te).small), $(te);
          break;
        default:
          K.action.startsWith("toggle:") && ya(K.action.slice(7));
        case "close":
          cs(te, false);
          break;
      }
    }
    function z() {
      C(k, null), po();
    }
    function W(N, K) {
      var _a2;
      const te = N.currentTarget, De = (_a2 = te.parentElement) == null ? void 0 : _a2.querySelector(".body");
      if (!De) return;
      N.preventDefault(), te.setPointerCapture(N.pointerId);
      const Me = N.clientY, it = De.getBoundingClientRect().height, Y = (j) => qr(K, it + (j.clientY - Me)), ae = () => {
        te.removeEventListener("pointermove", Y), te.removeEventListener("pointerup", ae);
      };
      te.addEventListener("pointermove", Y), te.addEventListener("pointerup", ae);
    }
    const le = 60, pe = 6;
    let Se = G(null), Z = G(false);
    function ce(N, K = false) {
      C(Z, true);
      const te = N.currentTarget;
      te.setPointerCapture(N.pointerId);
      const De = N.clientX, Me = N.clientY, it = ut.width, Y = it <= pi && !K;
      C(Se, Y ? "close" : null, true);
      let ae = false;
      const j = (Je) => {
        if (!ae && Math.abs(Je.clientX - De) < 4) return;
        ae = true;
        const qe = it + (De - Je.clientX);
        C(Se, Y ? qe > pi + pe ? null : "close" : qe < pi - le ? "close" : null, true), Us(qe);
      }, He = () => {
        te.removeEventListener("pointermove", j), te.removeEventListener("pointerup", He), te.removeEventListener("pointercancel", He), a(Se) === "close" && (Us(it), Ks(false)), C(Se, null), C(Z, false), K && !ae && C(ge, {
          at: {
            x: De,
            y: Me
          },
          pressed: false
        }, true);
      };
      te.addEventListener("pointermove", j), te.addEventListener("pointerup", He), te.addEventListener("pointercancel", He);
    }
    function Ee(N) {
      const K = N.target;
      if (!(K !== N.currentTarget && !K.classList.contains("panels") && !K.closest(".panels-space"))) {
        if (N.preventDefault(), N.button === 2) {
          N.currentTarget.setPointerCapture(N.pointerId), C(ge, {
            at: {
              x: N.clientX,
              y: N.clientY
            },
            pressed: true
          }, true);
          return;
        }
        N.button === 0 && ce(N, true);
      }
    }
    let ge = G(null);
    const Be = oe(() => Qr({
      count: ut.entries.length,
      first: 0,
      clockwise: true,
      label: "Panels",
      note: `Check a panel to open it,
uncheck to close it`
    }, ut.entries.map((N) => ({
      label: Hr[N.panel].title,
      action: `toggle:${N.panel}`,
      checked: N.open,
      about: `${N.open ? "Close" : "Open"} ${Hr[N.panel].title}
${Hr[N.panel].about}`
    }))));
    function we(N, K) {
      C(ge, null), ho();
      const te = typeof (K == null ? void 0 : K.action) == "string" ? K.action.replace(/^toggle:/, "") : "";
      te && ya(te);
    }
    function Ae() {
      C(ge, null), po();
    }
    wt(() => {
      if (a(ge)) return wo();
    });
    function Re(N) {
      if (ut.shown) return;
      C(Z, true);
      const K = N.currentTarget;
      K.setPointerCapture(N.pointerId);
      const te = N.clientX;
      Us(pi), Ks(true), C(Se, "open");
      const De = (it) => {
        Us(Math.max(pi, te - it.clientX));
      }, Me = () => {
        K.removeEventListener("pointermove", De), K.removeEventListener("pointerup", Me), K.removeEventListener("pointercancel", Me), C(Se, null), C(Z, false);
      };
      K.addEventListener("pointermove", De), K.addEventListener("pointerup", Me), K.addEventListener("pointercancel", Me);
    }
    var ue = k1(), fe = bt(ue);
    let H;
    var ye = I(fe, 2);
    {
      var Fe = (N) => {
        var K = _1();
        let te, De;
        var Me = M(K);
        {
          var it = (xe) => {
            var Ne = y1(), mt = I(M(Ne), 4, true);
            E(Ne), de(() => se(mt, a(Se) === "open" ? "Open" : "Close")), V(xe, Ne);
          };
          Ce(Me, (xe) => {
            a(Se) && xe(it);
          });
        }
        var Y = I(Me, 2);
        let ae;
        var j = I(Y, 2);
        let He, Je;
        var qe = I(M(j), 2);
        fr(qe, (xe, Ne) => hr == null ? void 0 : hr(xe, Ne), () => `The panel pie: every panel around the pointer, checked when open. Flick toward one to open or close it.
\u2022 Click a panel's name here to open or close it.
\u2022 Press a panel's title bar for its own pie: move it, size it, close it.
\u2022 Drag this column's edge or empty background to make it wider; drag or click it closed for more map.
\u2022 Click the city's name, money, date or bars at the top to peek at a panel; click again to put it away.
\u2022 Right-click empty space here for this pie anywhere.`);
        var st = I(qe, 2);
        yt(st, 17, () => ut.entries, (xe) => xe.panel, (xe, Ne) => {
          var mt = b1(), Ze = M(mt, true);
          E(mt), de(() => {
            me(mt, "aria-pressed", a(Ne).open), se(Ze, Hr[a(Ne).panel].title);
          }), re("click", mt, () => ya(a(Ne).panel)), V(xe, mt);
        }), E(j), tn(j, (xe) => C(u, xe), () => a(u));
        var dt = I(j, 2);
        {
          var q = (xe) => {
            var Ne = w1();
            let mt;
            var Ze = M(Ne);
            E(Ne), de(() => {
              mt = lt(Ne, 1, "strip-release svelte-f6d2vr", null, mt, {
                opening: a(w) === "open"
              }), se(Ze, `Release to ${a(w) === "open" ? "Open" : "Close"}`);
            }), V(xe, Ne);
          };
          Ce(dt, (xe) => {
            a(w) && xe(q);
          });
        }
        var ke = I(dt, 2);
        let $e;
        var Ye = I(ke, 2);
        let nt;
        var pt = M(Ye);
        yt(pt, 19, () => ut.entries, (xe) => xe.panel, (xe, Ne) => {
          var mt = On(), Ze = bt(mt);
          {
            var ct = (Kt) => {
              const Ht = oe(() => Hr[a(Ne).panel]);
              var qt = S1();
              let ot;
              var Wt = M(qt), Gt = M(Wt), cn = M(Gt, true);
              E(Gt);
              var fn = I(Gt, 2);
              E(Wt);
              var Xt = I(Wt, 2);
              let Sn, _n;
              var nr = M(Xt);
              sp(nr, () => a(Ht).body, (rt, Ie) => {
                Ie(rt, {});
              }), E(Xt);
              var un = I(Xt, 2);
              E(qt), de(() => {
                ot = lt(qt, 1, "panel svelte-f6d2vr", null, ot, {
                  flash: a(r) === a(Ne).panel
                }), me(qt, "data-stack-panel", a(Ne).panel), me(qt, "aria-label", a(Ht).title), me(Wt, "aria-label", `${a(Ht).title ?? ""}: panel menu`), se(cn, a(Ht).title), me(fn, "aria-label", `Close ${a(Ht).title ?? ""}`), Sn = lt(Xt, 1, "body svelte-f6d2vr", null, Sn, {
                  sized: a(Ne).height !== void 0
                }), _n = Tt(Xt, "", _n, {
                  height: a(Ne).height !== void 0 ? `${a(Ne).height}px` : null
                }), me(un, "aria-label", `Resize ${a(Ht).title ?? ""}`);
              }), re("pointerdown", Wt, (rt) => x(rt, a(Ne).panel)), re("keydown", Wt, (rt) => R(rt, a(Ne).panel)), re("contextmenu", Wt, (rt) => rt.preventDefault()), re("click", fn, () => cs(a(Ne).panel, false)), re("pointerdown", un, (rt) => W(rt, a(Ne).panel)), re("dblclick", un, () => qr(a(Ne).panel, null)), V(Kt, qt);
            };
            Ce(Ze, (Kt) => {
              a(Ne).open && Kt(ct);
            });
          }
          V(xe, mt);
        }), Tn(2), E(Ye), tn(Ye, (xe) => C(S, xe), () => a(S)), E(K), tn(K, (xe) => C(t, xe), () => a(t)), de(() => {
          te = lt(K, 1, "stack svelte-f6d2vr", null, te, {
            closing: a(Se) === "close",
            opening: a(Se) === "open"
          }), me(K, "aria-label", `${ut.name ?? ""} panels`), De = Tt(K, "", De, {
            width: `${ut.width ?? ""}px`
          }), ae = lt(Y, 1, "resize svelte-f6d2vr", null, ae, {
            active: a(Z)
          }), He = lt(j, 1, "strip svelte-f6d2vr", null, He, {
            hidden: a(c) === 0,
            releasing: a(w) === "close"
          }), Je = Tt(j, "", Je, {
            height: a(c) !== null ? `${a(c)}px` : null
          }), $e = lt(ke, 1, "strip-edge svelte-f6d2vr", null, $e, {
            active: a(h)
          }), nt = lt(Ye, 1, "panels svelte-f6d2vr", null, nt, {
            "strip-low": a(g)
          });
        }), re("pointerdown", K, Ee), re("pointerdown", Y, ce), re("pointerdown", qe, (xe) => {
          xe.preventDefault(), xe.currentTarget.setPointerCapture(xe.pointerId), C(ge, {
            at: {
              x: xe.clientX,
              y: xe.clientY
            },
            pressed: true
          }, true);
        }), re("contextmenu", qe, (xe) => xe.preventDefault()), re("keydown", qe, (xe) => {
          if (xe.key !== "Enter" && xe.key !== " ") return;
          xe.preventDefault();
          const Ne = xe.currentTarget.getBoundingClientRect();
          C(ge, {
            at: {
              x: Ne.left + Ne.width / 2,
              y: Ne.top + Ne.height / 2
            },
            pressed: false
          }, true);
        }), re("pointerdown", ke, v), wn("wheel", Ye, function(...xe) {
          oy == null ? void 0 : oy.apply(this, xe);
        }), V(N, K);
      };
      Ce(ye, (N) => {
        ut.shown && N(Fe);
      });
    }
    var Te = I(ye, 2), J = M(Te, true);
    E(Te);
    var Pe = I(Te, 2);
    {
      var he = (N) => {
        {
          let K = oe(() => So && a(ge).pressed);
          bo(N, {
            get pie() {
              return a(Be);
            },
            get at() {
              return a(ge).at;
            },
            get pressed() {
              return a(ge).pressed;
            },
            get lock() {
              return a(K);
            },
            onchoose: we,
            oncancel: Ae,
            onhighlight: (te, De) => fo(De)
          });
        }
      };
      Ce(Pe, (N) => {
        a(ge) && N(he);
      });
    }
    var Qe = I(Pe, 2);
    {
      var ee = (N) => {
        {
          let K = oe(() => So && a(k).pressed);
          bo(N, {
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
              return a(K);
            },
            onchoose: O,
            oncancel: z,
            onhighlight: (te, De) => fo(De)
          });
        }
      };
      Ce(Qe, (N) => {
        a(k) && N(ee);
      });
    }
    de(() => {
      H = lt(fe, 1, "grip svelte-f6d2vr", null, H, {
        active: a(Z),
        open: ut.shown
      }), me(Te, "aria-expanded", ut.shown), me(Te, "title", ut.shown ? "Hide the panels" : "Show the panels"), me(Te, "aria-label", ut.shown ? "Hide the panels" : "Show the panels"), se(J, ut.shown ? "\xBB" : "\xAB");
    }), re("pointerdown", fe, Re), re("click", Te, () => Ks(!ut.shown)), V(n, ue), Pt();
  }
  sn([
    "pointerdown",
    "contextmenu",
    "keydown",
    "click",
    "dblclick"
  ]);
  var T1 = Q('<div class="release svelte-1dqac8y" role="status">Release<br/>to<br/> </div>'), E1 = Q('<div class="tool-group-label svelte-1dqac8y"> </div>'), A1 = Q('<button type="button"><span class="tool-key svelte-1dqac8y"> </span> <span class="tool-name svelte-1dqac8y"> </span> <span class="tool-price svelte-1dqac8y"> </span></button>'), P1 = Q("<!> <!>", 1), M1 = Q('<nav aria-label="City tools" data-shake=""><!> <div role="separator" aria-orientation="vertical" aria-label="Resize the tools" title="Drag to resize; double-click for its own width"></div> <h2><button type="button" class="pie-button svelte-1dqac8y" aria-label="Open the tool pie">\u{1F967}</button> Tools</h2> <div></div> <a class="support svelte-1dqac8y" href="https://www.patreon.com/DonHopkins" target="_blank" rel="noopener noreferrer" title="Don Hopkins on Patreon: Micropolis is free software"><span aria-hidden="true">\u{1F64F}</span> Please Support<br/>Free Software <span class="heart svelte-1dqac8y" aria-hidden="true">\u2665</span></a> <div class="info svelte-1dqac8y"><a href="/about.html" target="_blank" rel="noopener" class="svelte-1dqac8y">About</a> <a href="/license.html" target="_blank" rel="noopener" class="svelte-1dqac8y">License</a></div></nav>'), C1 = Q('<div role="separator" aria-orientation="vertical" aria-label="Pull out the tools" title="Pull out the tools"></div> <button type="button" class="toggle svelte-1dqac8y" data-shake=""> </button> <!>', 1);
  function I1(n, e) {
    At(e, true);
    function t(O) {
      Ot.setActiveTool(O);
    }
    const r = 4, i = 6;
    let o = G(null), c = G(false), u = G(null), h = G(null), f = G(null), w = G(false), v = G(false);
    wt(() => {
      const O = a(h);
      if (!O) return;
      const z = () => {
        const le = O.offsetWidth - O.clientWidth;
        if (C(w, le <= 0 && O.scrollHeight > O.clientHeight, true), le <= 0) {
          C(f, null);
          return;
        }
        const pe = O.style.width;
        O.style.width = "max-content";
        const Se = O.getBoundingClientRect().width;
        O.style.width = pe, C(f, Math.ceil(Se + le), true);
      }, W = new ResizeObserver(z);
      return W.observe(O), z(), () => W.disconnect();
    });
    function g(O) {
      var _a2;
      C(c, true);
      const z = O.currentTarget;
      z.setPointerCapture(O.pointerId);
      const W = O.clientX, le = Jt.width, pe = ((_a2 = a(u)) == null ? void 0 : _a2.getBoundingClientRect().width) ?? Er, Se = pe <= Er + 1;
      C(o, Se ? "close" : null, true);
      const Z = (Ee) => {
        const ge = pe + (Ee.clientX - W);
        C(o, Se ? ge > Er + i ? null : "close" : ge < Er - r ? "close" : null, true), hi(ge);
      }, ce = () => {
        z.removeEventListener("pointermove", Z), z.removeEventListener("pointerup", ce), z.removeEventListener("pointercancel", ce), a(o) === "close" && (hi(le), Xs()), C(o, null), C(c, false);
      };
      z.addEventListener("pointermove", Z), z.addEventListener("pointerup", ce), z.addEventListener("pointercancel", ce);
    }
    function S(O) {
      const z = O.target;
      O.button !== 0 || z !== O.currentTarget && !z.classList.contains("tools") || (O.preventDefault(), g(O));
    }
    function k(O) {
      if (Jt.shown) return;
      C(c, true);
      const z = O.currentTarget;
      z.setPointerCapture(O.pointerId);
      const W = O.clientX;
      hi(Er), Xs(), C(o, "open");
      const le = (Se) => {
        hi(Math.max(Er, Se.clientX - W));
      }, pe = () => {
        z.removeEventListener("pointermove", le), z.removeEventListener("pointerup", pe), z.removeEventListener("pointercancel", pe), C(o, null), C(c, false);
      };
      z.addEventListener("pointermove", le), z.addEventListener("pointerup", pe), z.addEventListener("pointercancel", pe);
    }
    var y = C1(), T = bt(y);
    let L;
    var A = I(T, 2), $ = M(A, true);
    E(A);
    var x = I(A, 2);
    {
      var R = (O) => {
        var z = M1();
        let W, le;
        var pe = M(z);
        {
          var Se = (ue) => {
            var fe = T1(), H = I(M(fe), 4, true);
            E(fe), de(() => se(H, a(o) === "open" ? "Open" : "Close")), V(ue, fe);
          };
          Ce(pe, (ue) => {
            a(o) && ue(Se);
          });
        }
        var Z = I(pe, 2);
        let ce;
        var Ee = I(Z, 2);
        let ge;
        var Be = M(Ee);
        fr(Be, (ue, fe) => hr == null ? void 0 : hr(ue, fe), () => `The tool pie: every tool around the pointer. Press the right button anywhere on the map, flick toward a tool, let go.
\u2022 Shift-drag (or middle-drag) moves the map.
\u2022 Hold Ctrl to draw straight.
\u2022 Wheel zooms.
\u2022 Space pauses, 1 to 9 set the speed.
\u2022 - and = change the tile set.
\u2022 Know the pie? Drag this palette's edge closed for more map. Press ? for every key.`), Tn(), E(Ee);
        var we = I(Ee, 2);
        let Ae;
        yt(we, 21, () => _l, (ue) => ue.id, (ue, fe) => {
          var H = P1(), ye = bt(H);
          {
            var Fe = (J) => {
              var Pe = E1(), he = M(Pe, true);
              E(Pe), de(() => se(he, a(fe).label)), V(J, Pe);
            };
            Ce(ye, (J) => {
              a(fe).label && J(Fe);
            });
          }
          var Te = I(ye, 2);
          yt(Te, 17, () => a(fe).tools, (J) => J.id, (J, Pe) => {
            var he = A1();
            let Qe;
            var ee = M(he), N = M(ee, true);
            E(ee);
            var K = I(ee, 2), te = M(K, true);
            E(K);
            var De = I(K, 2), Me = M(De, true);
            E(De), E(he), de((it, Y) => {
              Qe = lt(he, 1, "tool-item svelte-1dqac8y", null, Qe, {
                active: Ot.activeToolId === a(Pe).id
              }), he.disabled = a(Pe).disabled, me(he, "title", it), se(N, a(Pe).shortcut ? `${a(Pe).shortcut}:` : ""), se(te, a(Pe).label), se(Me, Y);
            }, [
              () => a(Pe).disabled ? `${a(Pe).label}: not yet` : `${a(Pe).shortcut}: ${$u(a(Pe))}`,
              () => xl(a(Pe))
            ]), re("click", he, () => t(a(Pe).id)), V(J, he);
          }), V(ue, H);
        }), E(we), tn(we, (ue) => C(h, ue), () => a(h));
        var Re = I(we, 2);
        Tn(2), E(z), tn(z, (ue) => C(u, ue), () => a(u)), de(() => {
          W = lt(z, 1, "toolbar svelte-1dqac8y", null, W, {
            closing: a(o) === "close",
            opening: a(o) === "open",
            sized: Jt.width !== null
          }), le = Tt(z, "", le, {
            width: Jt.width !== null ? `${Jt.width}px` : null,
            "min-width": Jt.width === null && a(f) ? `${a(f)}px` : null
          }), ce = lt(Z, 1, "resize svelte-1dqac8y", null, ce, {
            active: a(c)
          }), ge = lt(Ee, 1, "title svelte-1dqac8y", null, ge, {
            under: a(v)
          }), Ae = lt(we, 1, "tools svelte-1dqac8y", null, Ae, {
            "overlay-bar": a(w)
          });
        }), re("pointerdown", z, S), re("pointerdown", Z, g), re("dblclick", Z, () => hi(null)), re("pointerdown", Be, (ue) => {
          ue.preventDefault(), ue.currentTarget.setPointerCapture(ue.pointerId), $c(ue.clientX, ue.clientY);
        }), re("contextmenu", Be, (ue) => ue.preventDefault()), re("keydown", Be, (ue) => {
          if (ue.key !== "Enter" && ue.key !== " ") return;
          ue.preventDefault();
          const fe = ue.currentTarget.getBoundingClientRect();
          $c(fe.left + fe.width / 2, fe.top + fe.height / 2);
        }), wn("scroll", we, (ue) => C(v, ue.currentTarget.scrollTop > 0)), re("click", Re, function(...ue) {
          zm == null ? void 0 : zm.apply(this, ue);
        }), V(O, z);
      };
      Ce(x, (O) => {
        Jt.shown && O(R);
      });
    }
    de(() => {
      L = lt(T, 1, "grip svelte-1dqac8y", null, L, {
        active: a(c),
        open: Jt.shown
      }), me(A, "aria-expanded", Jt.shown), me(A, "title", Jt.shown ? "Hide the tools (the tool pie has them all)" : "Show the tools"), me(A, "aria-label", Jt.shown ? "Hide the tools" : "Show the tools"), se($, Jt.shown ? "\xAB" : "\xBB");
    }), re("pointerdown", T, k), re("click", A, function(...O) {
      Xs == null ? void 0 : Xs.apply(this, O);
    }), V(n, y), Pt();
  }
  sn([
    "pointerdown",
    "click",
    "dblclick",
    "contextmenu",
    "keydown"
  ]);
  var R1 = Q('<span class="coords svelte-zc36ri"> </span>'), L1 = Q('<div data-shake="" aria-live="polite" role="status"><button type="button" class="open svelte-zc36ri" title="Show in the side panel"><span class="message-text svelte-zc36ri"> </span> <!></button></div>');
  function O1(n, e) {
    At(e, true);
    function t() {
      const S = X.messageIndex;
      S < 0 || (hf({
        index: S,
        important: X.messageImportant
      }) && Wn.show(S) ? Ai("notice") : Ai("messages"));
    }
    const r = "Welcome to Micropolis.", i = oe(() => X.messageIndex >= 0 ? ss(X.messageIndex) : r), o = oe(() => X.messageIndex >= 0 && X.messageX >= 0);
    var c = L1();
    let u;
    var h = M(c), f = M(h), w = M(f, true);
    E(f);
    var v = I(f, 2);
    {
      var g = (S) => {
        var k = R1(), y = M(k);
        E(k), de(() => se(y, `(${X.messageX ?? ""}, ${X.messageY ?? ""})`)), V(S, k);
      };
      Ce(v, (S) => {
        a(o) && S(g);
      });
    }
    E(h), E(c), de(() => {
      u = lt(c, 1, "message-bar svelte-zc36ri", null, u, {
        important: X.messageImportant
      }), h.disabled = X.messageIndex < 0, se(w, a(i));
    }), re("click", h, t), V(n, c), Pt();
  }
  sn([
    "click"
  ]);
  const fu = [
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
  ], F1 = [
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
  ], hu = (n) => fu[n - 1] ?? fu[0], ji = (n) => F1[n - 1] ?? String(n);
  var D1 = Q('<div class="zone-panel svelte-149p5rt" data-shake="" role="dialog"><div class="zone-header svelte-149p5rt"><span class="zone-title svelte-149p5rt"> </span> <span class="zone-tile svelte-149p5rt"> </span> <button type="button" class="zone-close svelte-149p5rt">Close</button></div> <dl class="zone-stats svelte-149p5rt"><div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Density</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Land value</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Crime</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Pollution</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Growth</dt> <dd class="svelte-149p5rt"> </dd></div></dl></div>');
  function N1(n, e) {
    At(e, true);
    const t = oe(() => X.zoneStatus);
    function r() {
      X.clearZoneStatus();
    }
    var i = On(), o = bt(i);
    {
      var c = (u) => {
        var h = D1(), f = M(h), w = M(f), v = M(w, true);
        E(w);
        var g = I(w, 2), S = M(g);
        E(g);
        var k = I(g, 2);
        E(f);
        var y = I(f, 2), T = M(y), L = I(M(T), 2), A = M(L, true);
        E(L), E(T);
        var $ = I(T, 2), x = I(M($), 2), R = M(x, true);
        E(x), E($);
        var O = I($, 2), z = I(M(O), 2), W = M(z, true);
        E(z), E(O);
        var le = I(O, 2), pe = I(M(le), 2), Se = M(pe, true);
        E(pe), E(le);
        var Z = I(le, 2), ce = I(M(Z), 2), Ee = M(ce, true);
        E(ce), E(Z), E(y), E(h), de((ge, Be, we, Ae, Re, ue, fe) => {
          me(h, "aria-label", `Zone query: ${ge ?? ""}`), se(v, Be), se(S, `Tile ${a(t).x ?? ""}, ${a(t).y ?? ""}`), se(A, we), se(R, Ae), se(W, Re), se(Se, ue), se(Ee, fe);
        }, [
          () => hu(a(t).tileCategory),
          () => hu(a(t).tileCategory),
          () => ji(a(t).populationDensity),
          () => ji(a(t).landValue),
          () => ji(a(t).crimeRate),
          () => ji(a(t).pollution),
          () => ji(a(t).growthRate)
        ]), re("click", k, r), V(u, h);
      };
      Ce(o, (u) => {
        a(t).visible && Ot.activeToolId === "query" && u(c);
      });
    }
    V(n, i), Pt();
  }
  sn([
    "click"
  ]);
  class U1 {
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
    deposit(e, t, r, i, o, c, u = 6) {
      const [h, f] = this.worldToLayer(e, t), w = Math.max(1, u / this.scale), v = w * w, g = Math.max(0, Math.floor(h - w)), S = Math.min(this.width - 1, Math.ceil(h + w)), k = Math.max(0, Math.floor(f - w)), y = Math.min(this.height - 1, Math.ceil(f + w));
      for (let T = k; T <= y; T++) for (let L = g; L <= S; L++) {
        const A = L - h, $ = T - f;
        if (A * A + $ * $ > v) continue;
        const x = 1 - Math.sqrt(A * A + $ * $) / w, R = (T * this.width + L) * 4, O = c * x;
        this.data[R] = Math.min(255, this.data[R] + r * O), this.data[R + 1] = Math.min(255, this.data[R + 1] + i * O), this.data[R + 2] = Math.min(255, this.data[R + 2] + o * O), this.data[R + 3] = Math.min(255, this.data[R + 3] + O * 255);
      }
    }
    depositHex(e, t, r, i, o) {
      const c = B1(r);
      this.deposit(e, t, c[0], c[1], c[2], i, o);
    }
    fillFromTileGrid(e, t, r, i, o = 16, c = 16) {
      const u = $1(e, t * r);
      for (let h = 0; h < this.height; h++) for (let f = 0; f < this.width; f++) {
        const w = (f + 0.5) * this.scale / o, v = (h + 0.5) * this.scale / c, g = Math.min(t - 1, Math.max(0, Math.floor(w))), S = Math.min(r - 1, Math.max(0, Math.floor(v))), k = e[S * t + g] ?? 0, y = u > 0 ? k / u : 0, [T, L, A, $] = i(y), x = (h * this.width + f) * 4;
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
      for (let u = 1; u < o - 1; u++) for (let h = 1; h < i - 1; h++) {
        const f = (u * i + h) * 4;
        for (let w = 0; w < 4; w++) {
          const v = f + w, g = (t[v - 4] + t[v + 4] + t[v - i * 4] + t[v + i * 4] + t[v]) / 5;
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
  function B1(n) {
    const e = n.replace("#", ""), t = parseInt(e.length === 3 ? e.split("").map((r) => r + r).join("") : e, 16);
    return [
      t >> 16 & 255,
      t >> 8 & 255,
      t & 255
    ];
  }
  function $1(n, e) {
    let t = 0;
    for (let r = 0; r < e; r++) {
      const i = n[r] ?? 0;
      i > t && (t = i);
    }
    return t;
  }
  const Ci = /* @__PURE__ */ new Map();
  function W1(n, e, t, r) {
    let i = Ci.get(n);
    return i || (i = {
      layer: new U1(n, {
        worldWidth: e,
        worldHeight: t,
        scale: 2,
        flow: (r == null ? void 0 : r.flow) ?? 0.4,
        fade: (r == null ? void 0 : r.fade) ?? 0.988
      }),
      blend: (r == null ? void 0 : r.blend) ?? "source-over",
      animate: r == null ? void 0 : r.animate
    }, Ci.set(n, i)), i.layer;
  }
  function z1(n) {
    var _a2;
    return (_a2 = Ci.get(n)) == null ? void 0 : _a2.layer;
  }
  function H1(n, e, t, r = "source-over") {
    const i = e.getCanvas(), o = t.screenToWorldPixel([
      0,
      0
    ]), c = t.screenToWorldPixel([
      t.screenWidth,
      t.screenHeight
    ]), u = Math.max(0, Math.min(o[0], c[0])), h = Math.max(0, Math.min(o[1], c[1])), f = Math.min(e.worldWidth, Math.max(o[0], c[0])), w = Math.min(e.worldHeight, Math.max(o[1], c[1])), v = Math.floor(u / e.scale), g = Math.floor(h / e.scale), S = Math.max(1, Math.ceil((f - u) / e.scale)), k = Math.max(1, Math.ceil((w - h) / e.scale)), [y, T] = t.worldPixelToScreen([
      u,
      h
    ]), [L, A] = t.worldPixelToScreen([
      f,
      w
    ]), $ = L - y, x = A - T;
    n.save(), n.globalCompositeOperation = r, n.drawImage(i, v, g, S, k, y, T, $, x), n.restore();
  }
  function V1() {
    for (const n of Ci.values()) n.animate && n.layer.step();
  }
  function Y1() {
    return [
      ...Ci.keys()
    ];
  }
  function j1(n) {
    var _a2;
    return ((_a2 = Ci.get(n)) == null ? void 0 : _a2.blend) ?? "source-over";
  }
  var q1 = Q('<canvas class="atmospheric-layer-canvas svelte-kh3ffg" aria-hidden="true"></canvas>');
  function G1(n, e) {
    At(e, true);
    let t = G(null);
    function r() {
      if (!a(t)) return;
      const c = a(t).getContext("2d");
      if (c) {
        c.clearRect(0, 0, a(t).width, a(t).height);
        for (const u of Y1()) {
          const h = z1(u);
          h && H1(c, h, e.viewport, j1(u));
        }
      }
    }
    wt(() => {
      e.viewport.panX, e.viewport.panY, e.viewport.zoom, e.viewport.screenWidth, e.viewport.screenHeight, r();
    }), wt(() => {
      a(t) && (a(t).width = e.viewport.screenWidth, a(t).height = e.viewport.screenHeight, r());
    });
    var i = {
      refresh: r
    }, o = q1();
    return tn(o, (c) => C(t, c), () => a(t)), V(n, o), Pt(i);
  }
  function X1(n, e) {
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
      const u = dv(e, c.type);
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
  const pu = {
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
  }, K1 = 6, J1 = 2;
  function mf(n, e, t, r) {
    const i = [];
    let o = e;
    const c = n.toUpperCase();
    for (const u of c) {
      const h = pu[u] ?? pu[" "];
      for (const f of h) {
        for (const [w, v] of f) i.push({
          x: o + w * r,
          y: t + v * r
        });
        if (i.length > 0) {
          const w = i[i.length - 1];
          i.push({
            x: w.x,
            y: w.y
          });
        }
      }
      o += (K1 + J1) * r;
    }
    return i;
  }
  function gf(n, e) {
    const t = [];
    for (let r = 0; r < n.length - 1; r++) {
      const i = n[r], o = n[r + 1], c = o.x - i.x, u = o.y - i.y, h = Math.hypot(c, u);
      if (h < 0.5) continue;
      const f = Math.atan2(u, c), w = Math.max(1, Math.ceil(h / e));
      for (let v = 0; v < w; v++) {
        const g = v / w;
        t.push({
          x: i.x + c * g,
          y: i.y + u * g,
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
  const Z1 = [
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
  ], Q1 = "skywriting-smoke", Ys = 14, eS = 0.55, tS = 8, nS = 2;
  let mr = G(false), gr = G(960), vr = G(320), yi = G(0), Gl = G("#ff6688"), Cr = G(false), Rn = G(null);
  const mu = /* @__PURE__ */ new Set();
  function vf() {
    const n = X.wasmModule, e = 16;
    return {
      w: ((n == null ? void 0 : n.WORLD_W) ?? 120) * e,
      h: ((n == null ? void 0 : n.WORLD_H) ?? 100) * e
    };
  }
  function rS() {
    const { w: n, h: e } = vf();
    return W1(Q1, n, e, {
      animate: true
    });
  }
  function gu(n, e, t) {
    rS().depositHex(n, e, t, eS, tS);
  }
  function yf() {
    return C(mr, !a(mr)), a(mr) && C(Rn, null), a(mr);
  }
  function vu() {
    return a(mr);
  }
  function iS(n) {
    if (!a(mr) || n.target instanceof HTMLInputElement || n.target instanceof HTMLTextAreaElement) return false;
    const e = n.key;
    return e === "ArrowLeft" ? (C(gr, a(gr) - Ys), C(yi, Math.PI, true), C(Cr, true), n.preventDefault(), true) : e === "ArrowRight" ? (C(gr, a(gr) + Ys), C(yi, 0), C(Cr, true), n.preventDefault(), true) : e === "ArrowUp" ? (C(vr, a(vr) - Ys), C(yi, -Math.PI / 2), C(Cr, true), n.preventDefault(), true) : e === "ArrowDown" ? (C(vr, a(vr) + Ys), C(yi, Math.PI / 2), C(Cr, true), n.preventDefault(), true) : e === " " ? (C(Cr, true), n.preventDefault(), true) : e.length === 1 && /[a-zA-Z0-9!?.\- ]/.test(e) ? (oS(e), n.preventDefault(), true) : false;
  }
  function sS(n) {
    return a(mr) ? n.key === " " ? (C(Cr, false), true) : [
      "ArrowLeft",
      "ArrowRight",
      "ArrowUp",
      "ArrowDown"
    ].includes(n.key) ? (C(Cr, false), true) : false : false;
  }
  function oS(n) {
    const t = mf(n, a(gr), a(vr), 12), r = gf(t, 4);
    r.length !== 0 && C(Rn, {
      text: n,
      color: a(Gl),
      path: r,
      index: 0
    }, true);
  }
  function bf(n, e = {}) {
    const { w: t, h: r } = vf(), i = e.pixelScale ?? 12, o = mf(n, e.centerWorldX ?? t * 0.15, e.centerWorldY ?? r * 0.2, i), c = gf(o, 4);
    c.length !== 0 && (C(gr, c[0].x, true), C(vr, c[0].y, true), C(Rn, {
      text: n,
      color: e.color ?? a(Gl),
      path: c,
      index: 0
    }, true), wf());
  }
  function aS() {
    if (V1(), a(mr) && a(Cr) && gu(a(gr), a(vr), a(Gl)), a(Rn)) {
      for (let n = 0; n < nS && a(Rn).index < a(Rn).path.length; n++) {
        const e = a(Rn).path[a(Rn).index];
        a(Rn).index += 1, C(gr, e.x, true), C(vr, e.y, true), C(yi, e.heading, true), gu(e.x, e.y, a(Rn).color);
      }
      a(Rn).index >= a(Rn).path.length && C(Rn, null);
    }
    wf();
  }
  function wf() {
    const n = [];
    (a(mr) || a(Rn)) && n.push({
      id: "skywriting-airplane",
      source: "plugin",
      manifestId: "airplane",
      packId: "classic",
      frame: 2,
      worldX: a(gr),
      worldY: a(vr),
      heading: a(yi),
      zIndex: 100
    }), sm(n);
  }
  function lS() {
    const n = X.cityPop;
    for (const e of Z1) n >= e.pop && !mu.has(e.pop) && (mu.add(e.pop), bf(e.message, {
      color: e.color
    }));
  }
  var cS = Q("<!> <!>", 1), uS = Q('<div class="software-sprite-layer svelte-ulsoaj" aria-hidden="true"><!></div>');
  function dS(n, e) {
    At(e, true);
    let t = Ct(e, "simulator", 3, null), r = Ct(e, "draw", 3, true), i = G(null);
    const o = oe(os), c = oe(() => e.getViewport() ?? null);
    function u() {
      var _a2, _b2;
      const S = ((_a2 = t()) == null ? void 0 : _a2.micropolis) ?? null;
      S && im(X1(S, "classic")), lS(), aS(), (_b2 = a(i)) == null ? void 0 : _b2.refresh();
    }
    function h(S) {
      if (S.key === "`" || S.key === "F9") {
        const k = yf();
        console.info(`Skywriting pilot: ${k ? "ON" : "OFF"} (arrows + space = smoke, type letters to paint)`), S.preventDefault();
        return;
      }
      vu() && iS(S);
    }
    function f(S) {
      vu() && sS(S);
    }
    wt(() => {
      X.cityPop, X.mapRevision, u();
    }), wt(() => {
      if (typeof requestAnimationFrame > "u") return;
      let S = 0;
      const k = () => {
        u(), S = requestAnimationFrame(k);
      };
      return S = requestAnimationFrame(k), () => cancelAnimationFrame(S);
    });
    var w = uS();
    wn("keydown", Lr, h), wn("keyup", Lr, f);
    var v = M(w);
    {
      var g = (S) => {
        var k = cS(), y = bt(k);
        tn(G1(y, {
          get viewport() {
            return a(c);
          }
        }), (A) => C(i, A, true), () => a(i));
        var T = I(y, 2);
        {
          var L = (A) => {
            var $ = On(), x = bt($);
            yt(x, 17, () => a(o), (R) => R.id, (R, O) => {
              pf(R, {
                get instance() {
                  return a(O);
                },
                get viewport() {
                  return a(c);
                }
              });
            }), V(A, $);
          };
          Ce(T, (A) => {
            r() && A(L);
          });
        }
        V(S, k);
      };
      Ce(v, (S) => {
        a(c) && S(g);
      });
    }
    E(w), V(n, w), Pt();
  }
  var fS = Q("<div></div>"), hS = Q('<div class="cursor-label svelte-fhhs4o"> </div>'), pS = Q('<div class="cursor-avatar svelte-fhhs4o" aria-hidden="true"></div>'), mS = Q("<!> <!> <!>", 1), gS = Q('<div class="cursor-layer-root" aria-hidden="true"></div>'), vS = Q('<div class="cursor-layer-dev svelte-fhhs4o" aria-hidden="true"></div>'), yS = Q("<!> <!>", 1);
  function bS(n, e) {
    At(e, true);
    let t = Ct(e, "backend", 3, "dom"), r = Ct(e, "presences", 19, () => []), i = Ct(e, "dev", 3, false), o = Ct(e, "domFrameRects", 19, () => ({}));
    const c = oe(() => t() === "webgpu" || t() === "both"), u = oe(() => t() === "dom" || t() === "svg" || t() === "both");
    wt(() => {
      a(c) && e.sink && e.sink.setPresences(r());
    });
    const h = It(Up()), f = oe(() => r().filter((R) => {
      var _a2;
      return R.visible ? (((_a2 = R.representations.dom) == null ? void 0 : _a2.length) ?? 0) > 0 ? true : a(u) && R.anchorSpace === "world-tile" : false;
    }));
    function w(R) {
      var _a2;
      const O = R.playerId, z = [];
      return R.anchorSpace === "world-tile" && z.push(`editing-tool-cursor/${O}/inner/bounds`, `editing-tool-cursor/${O}/outer/bounds`), (R.anchorSpace === "screen" || ((_a2 = R.avatar) == null ? void 0 : _a2.attachTo) === "pointer") && z.push(`pointer-cursors/${O}/hotspot/point`), R.avatar && z.push(`player-avatars/${O}/icon/bounds`), z;
    }
    function v() {
      return [
        ...new Set(r().flatMap((R) => w(R)))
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
        const z = e.stage.measurePatch(O, h.frame);
        Np(h, z);
      }
    }
    function y(R) {
      return h.values[R];
    }
    wt(() => {
      r(), e.localPointer, k();
    });
    var T = yS(), L = bt(T);
    {
      var A = (R) => {
        var O = gS();
        yt(O, 21, () => a(f), (z) => z.playerId, (z, W) => {
          var le = mS(), pe = bt(le);
          {
            var Se = (Re) => {
              const ue = oe(() => o()[a(W).playerId]), fe = oe(() => y(`editing-tool-cursor/${a(W).playerId}/outer/bounds`));
              var H = On(), ye = bt(H);
              {
                var Fe = (Te) => {
                  const J = oe(() => a(ue) ?? a(fe).bounds);
                  var Pe = fS();
                  let he;
                  de(() => {
                    he = lt(Pe, 1, "cursor-tool-frame svelte-fhhs4o", null, he, {
                      local: a(W).local
                    }), Tt(Pe, `left:${a(J).x ?? ""}px; top:${a(J).y ?? ""}px; width:${a(J).w ?? ""}px; height:${a(J).h ?? ""}px;`);
                  }), V(Te, Pe);
                };
                Ce(ye, (Te) => {
                  var _a2;
                  (a(ue) || ((_a2 = a(fe)) == null ? void 0 : _a2.bounds)) && Te(Fe);
                });
              }
              V(Re, H);
            }, Z = oe(() => g(a(W)).includes("label") || g(a(W)).length === 0 && a(W).anchorSpace === "world-tile");
            Ce(pe, (Re) => {
              a(Z) && Re(Se);
            });
          }
          var ce = I(pe, 2);
          {
            var Ee = (Re) => {
              const ue = oe(() => y(`editing-tool-cursor/${a(W).playerId}/outer/bounds`));
              var fe = On(), H = bt(fe);
              {
                var ye = (Fe) => {
                  var Te = hS(), J = M(Te, true);
                  E(Te), de(() => {
                    Tt(Te, `left:${a(ue).bounds.x ?? ""}px; top:${a(ue).bounds.y + a(ue).bounds.h}px;`), se(J, a(W).toolId);
                  }), V(Fe, Te);
                };
                Ce(H, (Fe) => {
                  var _a2;
                  ((_a2 = a(ue)) == null ? void 0 : _a2.bounds) && Fe(ye);
                });
              }
              V(Re, fe);
            }, ge = oe(() => g(a(W)).includes("label"));
            Ce(ce, (Re) => {
              a(ge) && Re(Ee);
            });
          }
          var Be = I(ce, 2);
          {
            var we = (Re) => {
              const ue = oe(() => y(`player-avatars/${a(W).playerId}/icon/bounds`));
              var fe = On(), H = bt(fe);
              {
                var ye = (Fe) => {
                  var Te = pS();
                  de(() => Tt(Te, `left:${a(ue).bounds.x ?? ""}px; top:${a(ue).bounds.y ?? ""}px; width:${a(ue).bounds.w ?? ""}px; height:${a(ue).bounds.h ?? ""}px;`)), V(Fe, Te);
                };
                Ce(H, (Fe) => {
                  var _a2;
                  ((_a2 = a(ue)) == null ? void 0 : _a2.bounds) && Fe(ye);
                });
              }
              V(Re, fe);
            }, Ae = oe(() => g(a(W)).includes("avatar") && a(W).avatar);
            Ce(Be, (Re) => {
              a(Ae) && Re(we);
            });
          }
          V(z, le);
        }), E(O), V(R, O);
      };
      Ce(L, (R) => {
        a(u) && R(A);
      });
    }
    var $ = I(L, 2);
    {
      var x = (R) => {
        var O = vS();
        de(() => Tt(O, `left:${e.localPointer.x ?? ""}px; top:${e.localPointer.y ?? ""}px;`)), V(R, O);
      };
      Ce($, (R) => {
        i() && e.localPointer && !e.stage && R(x);
      });
    }
    V(n, T), Pt();
  }
  const gl = "SNAPSHOT.yml", vl = "programs/micropolis/city.mop", Sf = "programs/micropolis/city.yml", yu = new TextEncoder(), bu = new TextDecoder();
  function wS(n, e, t, r = {}, i = "micropolis") {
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
          gl,
          yu.encode(hl(o))
        ],
        [
          vl,
          Js(n, e)
        ],
        [
          Sf,
          yu.encode(hl(c))
        ]
      ]
    };
  }
  function SS(n, e, t) {
    var _a2;
    const r = (f) => {
      var _a3;
      return (_a3 = t.find(([w]) => w === f)) == null ? void 0 : _a3[1];
    }, i = r(gl);
    if (!i) throw new Error(`a snapshot has ${gl}`);
    const o = xi(bu.decode(i));
    if ((o == null ? void 0 : o.format) !== "snapshot" || o.version !== 1 || ((_a2 = o.requires) == null ? void 0 : _a2.program) !== "micropolis") throw new Error("not a Micropolis snapshot");
    const c = r(vl);
    if (!c) throw new Error(`the snapshot has no ${vl}`);
    if (!ol(n, e, c)) throw new Error("the engine could not load the snapshot's city");
    const u = r(Sf), h = u ? xi(bu.decode(u)) : {};
    return h.name && e.setCityName(h.name), {
      header: o,
      sidecar: h
    };
  }
  function _S(n, e, t, r) {
    const i = {
      take() {
        const o = r.get();
        return wS(n.micropolisengine, n.micropolis, n.ticks, {
          ...o ? {
            view: o
          } : {},
          tool: r.tool(),
          speed: n.speed.id,
          paused: n.paused,
          ...kS()
        });
      },
      put(o) {
        const { header: c, sidecar: u } = SS(n.micropolisengine, n.micropolis, o);
        return n.ticks = c.cycles, u.view && r.set(u.view), u.speed && n.setSpeed(Ii(u.speed)), u.ui && ff({
          ui: u.ui
        }), n.syncMapViews(), n.render(), u;
      },
      commands: e,
      log: t,
      ticks: () => n.ticks,
      restart(o) {
        n.setPaused(true);
        const c = n.micropolis;
        c.seedRandom(o), c.loadCity(n.cityFileName), c.seedRandom(o), c.speedCycle = 0, c.simLoops = 0, n.ticks = 0, n.syncMapViews(), n.drawViews();
      },
      step(o) {
        var _a2;
        const c = n.micropolis, u = c.simPaused;
        c.simPaused = false, c.setSpeed(n.speed.engineSpeed), c.setPasses(n.speed.passes);
        for (let h = 0; h < o; h++) n.ticks % (((_a2 = n.speed) == null ? void 0 : _a2.every) ?? 1) === 0 && c.simTick(), n.ticks += 1, c.animateTiles();
        c.simPaused = u, n.syncMapViews(), n.drawViews();
      }
    };
    return globalThis.micropolisPort = i, TS(i), i;
  }
  function kS() {
    const { ui: n, messages: e } = ml("", "snapshot");
    return {
      ui: n,
      messages: e
    };
  }
  function xS(n) {
    try {
      const { hostname: e, protocol: t } = new URL(n);
      return e === "localhost" || e === "127.0.0.1" ? true : t === "https:" && (e === "hyperties.org" || e.endsWith(".hyperties.org"));
    } catch {
      return false;
    }
  }
  let wu = false;
  function TS(n) {
    typeof window > "u" || wu || (wu = true, window.addEventListener("message", async (e) => {
      const t = e.data;
      if (!t || t.micropolis !== "call" || !xS(e.origin) || !e.source) return;
      const r = (i) => e.source.postMessage({
        micropolis: "reply",
        id: t.id,
        ...i
      }, e.origin);
      try {
        const i = Array.isArray(t.args) ? t.args : [];
        let o;
        if (t.method === "take") o = n.take();
        else if (t.method === "put") o = n.put(i[0]);
        else if (t.method === "ticks") o = n.ticks();
        else if (t.method === "restart") o = n.restart(Number(i[0] ?? 1));
        else if (t.method === "step") o = n.step(Number(i[0] ?? 1));
        else if (t.method === "dispatch") o = await n.commands.dispatch(String(i[0]), {
          source: "panel",
          ...i[1] ?? {}
        });
        else throw new Error(`no such call: ${t.method}`);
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
  var ES = Q('<div class="view-container svelte-1cyu9st" role="application" aria-label="Micropolis"><!> <div class="play-main svelte-1cyu9st"><div class="map-stack svelte-1cyu9st"><!> <!> <!> <!> <!> <!> <!></div> <!></div> <!> <!> <!></div>');
  WS = function(n, e) {
    At(e, true);
    let t = null, r = G(null), i = null, o = G(false);
    const c = eb();
    let u = G(null), h = G(false);
    wt(() => {
      const J = () => C(h, !!document.pointerLockElement);
      return document.addEventListener("pointerlockchange", J), () => document.removeEventListener("pointerlockchange", J);
    });
    const f = oe(() => {
      var _a2;
      return Ir.open > 0 && (((_a2 = a(r)) == null ? void 0 : _a2.drawsPointer()) ?? false);
    });
    wt(() => {
      if (a(u)) return wo();
    }), wt(() => {
      var _a2;
      (_a2 = a(r)) == null ? void 0 : _a2.liftPointer(a(f)), document.body.classList.toggle("pointer-lifted", a(f));
    });
    function w(J, Pe) {
      C(u, {
        x: J,
        y: Pe
      }, true);
    }
    Bc(w);
    function v(J, Pe) {
      ho(), typeof (Pe == null ? void 0 : Pe.action) == "string" && Ot.setActiveTool(Pe.action), C(u, null);
    }
    function g() {
      po(), C(u, null);
    }
    function S(J) {
      const Pe = J.target;
      if (!Pe || Pe.tagName === "CANVAS" || Pe.isContentEditable || Pe.tagName === "TEXTAREA" || Pe.tagName === "SELECT") return true;
      if (Pe.tagName === "INPUT") {
        const he = Pe.type;
        if (![
          "range",
          "checkbox",
          "radio",
          "button",
          "submit",
          "reset"
        ].includes(he) || he === "range" && /^(Arrow|Page|Home|End)/.test(J.key)) return true;
      }
      return !!((J.key === " " || J.key === "Enter") && Pe.closest('input, button, [role="button"], a'));
    }
    function k(J) {
      var _a2;
      J.defaultPrevented || S(J) || ((_a2 = a(r)) == null ? void 0 : _a2.onkeydown(J));
    }
    function y(J) {
      var _a2, _b2;
      ((_a2 = J.target) == null ? void 0 : _a2.tagName) !== "CANVAS" && ((_b2 = a(r)) == null ? void 0 : _b2.onkeyup(J));
    }
    let T = G(null);
    wt(() => {
      const J = X.quake;
      if (!(!J.strength || !a(T))) return Yv(a(T), J.strength, J.at);
    });
    function L(J) {
      var _a2;
      ((_a2 = J.target) == null ? void 0 : _a2.closest('input:not([type=range]):not([type=checkbox]):not([type=radio]), textarea, [contenteditable="true"]')) || J.preventDefault();
    }
    function A() {
      var _a2;
      return ((_a2 = a(r)) == null ? void 0 : _a2.getMapViewport()) ?? null;
    }
    const $ = "local", x = oe(() => {
      Ot.toolRevision, Ot.hoverRevision;
      const J = Ot.hoverTile, Pe = Ot.activeToolId;
      if (!J) return [];
      const he = uo(J[0], J[1], Pe);
      return [
        {
          playerId: $,
          local: true,
          toolId: Pe,
          anchorSpace: "world-tile",
          visible: true,
          tile: he,
          rimPolicy: "fat",
          representations: {
            dom: []
          }
        }
      ];
    }), R = oe(() => {
      var _a2, _b2;
      X.mapCameraRevision, Ot.toolRevision, Ot.hoverRevision;
      const J = Ot.hoverTile, Pe = Ot.activeToolId, he = (_b2 = (_a2 = a(r)) == null ? void 0 : _a2.getMapViewport) == null ? void 0 : _b2.call(_a2);
      if (!J || !he || he.screenWidth <= 0 || he.screenHeight <= 0) return {};
      const Qe = uo(J[0], J[1], Pe), ee = hm(he, Qe.x, Qe.y, Qe.w, Qe.h);
      return ee.w <= 0 || ee.h <= 0 ? {} : {
        [$]: ee
      };
    });
    let O = null, z = null;
    Fr(async () => {
      var _a2;
      if (console.log("MicropolisView: onMount: initializing micropolisengine..."), O = Um(), z = gy(), i = () => {
        var _a3, _b2;
        (_b2 = (_a3 = a(r)) == null ? void 0 : _a3.render) == null ? void 0 : _b2.call(_a3);
      }, t = await _p(X.engineCallback, i), X.attach(t), t.setPaused(true), t.syncMapViews(), await a(r).initialize(t), C(o, ((_a2 = a(r)) == null ? void 0 : _a2.drawsOverlays()) ?? false, true), _S(t, Bt, Iv, {
        get: () => {
          var _a3;
          return ((_a3 = a(r)) == null ? void 0 : _a3.getView()) ?? null;
        },
        set: (J) => {
          var _a3;
          return (_a3 = a(r)) == null ? void 0 : _a3.setView(J);
        },
        tool: () => Ot.activeToolId
      }), t.setPaused(false), console.log("MicropolisView: onMount:", "micropolisSimulator:", t), typeof window < "u") {
        const J = window;
        J.micropolisSkywrite = bf, J.micropolisSkyPilot = yf;
      }
    }), yl(() => {
      console.log("MicropolisView: onDestroy"), O == null ? void 0 : O(), z == null ? void 0 : z(), X.registerMapPan(null), X.registerMapCamera(null), Bc(null), X.registerEarthquake(null), X.detach(), kp(i || void 0);
    });
    var W = ES();
    wn("keydown", Lr, k), wn("keyup", Lr, y);
    var le = M(W);
    I1(le, {});
    var pe = I(le, 2), Se = M(pe), Z = M(Se);
    tn(qv(Z, {
      onpie: w
    }), (J) => C(r, J, true), () => a(r));
    var ce = I(Z, 2);
    {
      let J = oe(() => !a(o));
      dS(ce, {
        getViewport: A,
        get simulator() {
          return t;
        },
        get draw() {
          return a(J);
        }
      });
    }
    var Ee = I(ce, 2);
    {
      var ge = (J) => {
        bS(J, {
          backend: "dom",
          get presences() {
            return a(x);
          },
          get domFrameRects() {
            return a(R);
          }
        });
      };
      Ce(Ee, (J) => {
        a(o) || J(ge);
      });
    }
    var Be = I(Ee, 2);
    Sy(Be, {});
    var we = I(Be, 2);
    N1(we, {});
    var Ae = I(we, 2);
    Ey(Ae, {});
    var Re = I(Ae, 2);
    {
      var ue = (J) => {
        bo(J, {
          get pie() {
            return c;
          },
          get at() {
            return a(u);
          },
          pressed: true,
          get lock() {
            return So;
          },
          onchoose: v,
          oncancel: g,
          onhighlight: (Pe, he) => fo(he)
        });
      };
      Ce(Re, (J) => {
        a(u) && J(ue);
      });
    }
    E(Se);
    var fe = I(Se, 2);
    O1(fe, {}), E(pe);
    var H = I(pe, 2);
    x1(H, {});
    var ye = I(H, 2);
    nb(ye, {});
    var Fe = I(ye, 2);
    {
      var Te = (J) => {
        {
          let Pe = oe(() => ({
            x: Ir.x,
            y: Ir.y
          }));
          Qy(J, {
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
              return a(Pe);
            }
          });
        }
      };
      Ce(Fe, (J) => {
        a(f) && !a(h) && J(Te);
      });
    }
    E(W), tn(W, (J) => C(T, J), () => a(T)), wn("dragstart", W, (J) => J.preventDefault()), re("contextmenu", W, L), V(n, W), Pt();
  };
  sn([
    "contextmenu"
  ]);
})();
export {
  WS as M,
  __tla
};
