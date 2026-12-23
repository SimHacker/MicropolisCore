const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./CDYpnzuA.js","./CA9PJL_Y.js"])))=>i.map(i=>d[i]);
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { d as hp, a as V, f as te, c as Wn, e as cr } from "./BAyo8LJ7.js";
import { o as Hr, a as Ll } from "./Dc8Kb7To.js";
import { q as $u, v as mr, u as Wu, G as pp, aX as mp, h as hs, aP as gp, aY as vp, aZ as yp, a_ as bp, a$ as zu, Q as Ur, Y as Rc, b0 as wp, r as S, b as kp, m as _p, aw as za, a8 as X, ae as Rt, w as o, a9 as I, b1 as Ft, p as St, B as ht, t as he, a as xt, c as M, s as P, x as le, aL as vn, b2 as zr, f as gt, b3 as la, y as Sp, ak as xp } from "./CA9PJL_Y.js";
import { d as tn, a as Z, e as En, s as ee } from "./D2oPMndJ.js";
import { i as Ie } from "./CXdrlzJn.js";
import { b as an } from "./Tlk7i9BK.js";
import { _ as Tp, p as Ct, c as Ep } from "./BjLvNcFg.js";
import { t as Ap, s as et, c as hr } from "./DxIA99IJ.js";
import { d as Pp, r as Mp, c as Cp, C as Ic, a as Rp, t as $s, p as Ip, D as Lp, b as Op, P as ca } from "./D2cnA4pD.js";
import { s as me, r as zt, a as Hn, b as Un } from "./C7jpQuc8.js";
import { e as at, i as eo } from "./CDYpnzuA.js";
import { i as Hu } from "./BSApA5TW.js";
let $_;
let __tla = (async () => {
  function Xn(t, e, n) {
    $u(() => {
      var r = mr(() => e(t, n == null ? void 0 : n()) || {});
      if (n && (r == null ? void 0 : r.update)) {
        var i = false, a = {};
        Wu(() => {
          var c = n();
          pp(c), i && mp(a, c) && (a = c, r.update(c));
        }), i = true;
      }
      if (r == null ? void 0 : r.destroy) return () => r.destroy();
    });
  }
  function ua(t, e = {}, n, r) {
    for (var i in n) {
      var a = n[i];
      e[i] !== a && (n[i] == null ? t.style.removeProperty(i) : t.style.setProperty(i, a, r));
    }
  }
  function Tt(t, e, n, r) {
    var i = t.__style;
    if (hs || i !== e) {
      var a = Ap(e, r);
      (!hs || a !== t.getAttribute("style")) && (a == null ? t.removeAttribute("style") : t.style.cssText = a), t.__style = e;
    } else r && (Array.isArray(r) ? (ua(t, n == null ? void 0 : n[0], r[0]), ua(t, n == null ? void 0 : n[1], r[1], "important")) : ua(t, n, r));
    return r;
  }
  function ks(t, e, n = false) {
    if (t.multiple) {
      if (e == null) return;
      if (!vp(e)) return yp();
      for (var r of t.options) r.selected = e.includes(is(r));
      return;
    }
    for (r of t.options) {
      var i = is(r);
      if (bp(i, e)) {
        r.selected = true;
        return;
      }
    }
    (!n || e !== void 0) && (t.selectedIndex = -1);
  }
  function Oo(t) {
    var e = new MutationObserver(() => {
      ks(t, t.__value);
    });
    e.observe(t, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: [
        "value"
      ]
    }), gp(() => {
      e.disconnect();
    });
  }
  function Fp(t, e, n = e) {
    var r = /* @__PURE__ */ new WeakSet(), i = true;
    zu(t, "change", (a) => {
      var c = a ? "[selected]" : ":checked", u;
      if (t.multiple) u = [].map.call(t.querySelectorAll(c), is);
      else {
        var h = t.querySelector(c) ?? t.querySelector("option:not([disabled])");
        u = h && is(h);
      }
      n(u), t.__value = u, Ur !== null && r.add(Ur);
    }), $u(() => {
      var a = e();
      if (t === document.activeElement) {
        var c = Ur;
        if (r.has(c)) return;
      }
      if (ks(t, a, i), i && a === void 0) {
        var u = t.querySelector(":checked");
        u !== null && (a = is(u), n(a));
      }
      t.__value = a, i = false;
    }), Oo(t);
  }
  function is(t) {
    return "__value" in t ? t.__value : t.value;
  }
  let da = null;
  function Dp() {
    var _a2, _b2;
    if (da === null) {
      var t = _p("select");
      t.innerHTML = hp("<option><span>t</span></option>"), da = ((_b2 = (_a2 = t.firstChild) == null ? void 0 : _a2.firstChild) == null ? void 0 : _b2.nodeType) === 1;
    }
    return da;
  }
  function Np(t, e) {
    var n = hs;
    Dp() || (Rc(false), t.textContent = "", t.append(wp("")));
    try {
      e();
    } finally {
      n && (hs ? S(t) : (Rc(true), kp(t)));
    }
  }
  function Up(t, e, n = e) {
    var r = /* @__PURE__ */ new WeakSet();
    zu(t, "input", async (i) => {
      var a = i ? t.defaultValue : t.value;
      if (a = fa(t) ? ha(a) : a, n(a), Ur !== null && r.add(Ur), await za(), a !== (a = e())) {
        var c = t.selectionStart, u = t.selectionEnd, h = t.value.length;
        if (t.value = a ?? "", u !== null) {
          var f = t.value.length;
          c === u && u === h && f > h ? (t.selectionStart = f, t.selectionEnd = f) : (t.selectionStart = c, t.selectionEnd = Math.min(u, f));
        }
      }
    }), (hs && t.defaultValue !== t.value || mr(e) == null && t.value) && (n(fa(t) ? ha(t.value) : t.value), Ur !== null && r.add(Ur)), Wu(() => {
      var i = e();
      if (t === document.activeElement) {
        var a = Ur;
        if (r.has(a)) return;
      }
      fa(t) && i === ha(t.value) || t.type === "date" && !i && !t.value || i !== t.value && (t.value = i ?? "");
    });
  }
  function fa(t) {
    var e = t.type;
    return e === "number" || e === "range";
  }
  function ha(t) {
    return t === "" ? null : +t;
  }
  const ar = [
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
  ], Fo = "normal";
  function Bi(t) {
    return ar.find((e) => e.id === t) ?? ar.find((e) => e.id === Fo);
  }
  function qu(t) {
    const e = t.engineSpeed === 3 ? 1 : t.engineSpeed === 2 ? 0.3333333333333333 : 0.2;
    return t.ticksPerSecond * t.passes * e / (t.every ?? 1);
  }
  async function Bp(t = {}) {
    var _a2, _b2, _c2, _d2, _e2, _f2;
    var e;
    (function() {
      var _a3;
      function s(B) {
        B = B.split("-")[0];
        for (var oe = B.split(".").slice(0, 3); oe.length < 3; ) oe.push("00");
        return oe = oe.map((xe, Be, Ue) => xe.padStart(2, "0")), oe.join("");
      }
      var l = (B) => [
        B / 1e4 | 0,
        (B / 100 | 0) % 100,
        B % 100
      ].join("."), d = 2147483647, p = typeof process < "u" && ((_a3 = process.versions) == null ? void 0 : _a3.node) ? s(process.versions.node) : d;
      if (p < 180300) throw new Error(`This emscripten-generated code requires node v${l(180300)} (detected v${l(p)})`);
      var w = typeof navigator < "u" && navigator.userAgent;
      if (w) {
        var _ = w.includes("Safari/") && !w.includes("Chrome/") && w.match(/Version\/(\d+\.?\d*\.?\d*)/) ? s(w.match(/Version\/(\d+\.?\d*\.?\d*)/)[1]) : d;
        if (_ < 15e4) throw new Error(`This emscripten-generated code requires Safari v${l(15e4)} (detected v${_})`);
        var R = w.match(/Firefox\/(\d+(?:\.\d+)?)/) ? parseFloat(w.match(/Firefox\/(\d+(?:\.\d+)?)/)[1]) : d;
        if (R < 79) throw new Error(`This emscripten-generated code requires Firefox v79 (detected v${R})`);
        var F = w.match(/Chrome\/(\d+(?:\.\d+)?)/) ? parseFloat(w.match(/Chrome\/(\d+(?:\.\d+)?)/)[1]) : d;
        if (F < 85) throw new Error(`This emscripten-generated code requires Chrome v85 (detected v${F})`);
      }
    })();
    var n = t, r = !!globalThis.window, i = !!globalThis.WorkerGlobalScope, a = ((_b2 = (_a2 = globalThis.process) == null ? void 0 : _a2.versions) == null ? void 0 : _b2.node) && ((_c2 = globalThis.process) == null ? void 0 : _c2.type) != "renderer", c = !r && !a && !i;
    if (a) {
      const { createRequire: s } = await Tp(async () => {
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
        var _ = "build/micropolisengine.data", R = "micropolisengine.data", F = n.locateFile ? n.locateFile(R, "") : R, B = w.remote_package_size;
        async function oe(Ae, Xe) {
          if (d) {
            var ft = u("fs").readFileSync(Ae);
            return new Uint8Array(ft).buffer;
          }
          n.dataFileDownloads || (n.dataFileDownloads = {});
          try {
            var Mt = await fetch(Ae);
          } catch (rr) {
            throw new Error(`Network Error: ${Ae}`, {
              e: rr
            });
          }
          if (!Mt.ok) throw new Error(`${Mt.status}: ${Mt.url}`);
          const _t = [], Ot = Mt.headers, Gt = Number(Ot.get("Content-Length") || Xe);
          let gn = 0;
          n.setStatus && n.setStatus("Downloading data...");
          const On = Mt.body.getReader();
          for (; ; ) {
            var { done: Jt, value: pi } = await On.read();
            if (Jt) break;
            _t.push(pi), gn += pi.length, n.dataFileDownloads[Ae] = {
              loaded: gn,
              total: Gt
            };
            let rr = 0, Bs = 0;
            for (const Cc of Object.values(n.dataFileDownloads)) rr += Cc.loaded, Bs += Cc.total;
            n.setStatus && n.setStatus(`Downloading data... (${rr}/${Bs})`);
          }
          const ji = new Uint8Array(_t.map((rr) => rr.length).reduce((rr, Bs) => rr + Bs, 0));
          let Mc = 0;
          for (const rr of _t) ji.set(rr, Mc), Mc += rr.length;
          return ji.buffer;
        }
        var xe, Be = n.getPreloadedPackage && n.getPreloadedPackage(F, B);
        Be || (xe = oe(F, B));
        async function Ue(Ae) {
          function Xe(Ot, Gt) {
            if (!Ot) throw new Error(Gt);
          }
          Ae.FS_createPath("/", "cities", true, true);
          for (var ft of w.files) {
            var Mt = ft.filename;
            Ae.addRunDependency(`fp ${Mt}`);
          }
          async function _t(Ot) {
            Xe(Ot, "Loading data file failed."), Xe(Ot.constructor.name === ArrayBuffer.name, "bad input to processPackageData " + Ot.constructor.name);
            var Gt = new Uint8Array(Ot);
            for (var gn of w.files) {
              var On = gn.filename, Jt = Gt.subarray(gn.start, gn.end);
              Ae.FS_createDataFile(On, null, Jt, true, true, true), Ae.removeRunDependency(`fp ${On}`);
            }
            Ae.removeRunDependency("datafile_build/micropolisengine.data");
          }
          Ae.addRunDependency("datafile_build/micropolisengine.data"), Ae.preloadResults || (Ae.preloadResults = {}), Ae.preloadResults[_] = {
            fromCache: false
          }, Be || (Be = await xe), _t(Be);
        }
        n.calledRun ? Ue(n) : (n.preRun || (n.preRun = []), n.preRun.push(Ue));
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
    var h = n.preRun.slice();
    if (!n.preRun) throw "Module.preRun should exist because file support used it; did a pre-js delete it?";
    h.forEach((s) => {
      if (n.preRun.indexOf(s) < 0) throw "All preRun tasks that exist before user pre-js code should remain after; did you replace Module or modify Module.preRun?";
    });
    var f = (s, l) => {
      throw l;
    }, v = import.meta.url, y = "";
    function m(s) {
      return n.locateFile ? n.locateFile(s, y) : y + s;
    }
    var k, x;
    if (a) {
      if (!(((_e2 = (_d2 = globalThis.process) == null ? void 0 : _d2.versions) == null ? void 0 : _e2.node) && ((_f2 = globalThis.process) == null ? void 0 : _f2.type) != "renderer")) throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");
      var b = u("node:fs");
      v.startsWith("file:") && (y = u("node:path").dirname(u("node:url").fileURLToPath(v)) + "/"), x = (l) => {
        l = L(l) ? new URL(l) : l;
        var d = b.readFileSync(l);
        return T(Buffer.isBuffer(d)), d;
      }, k = async (l, d = true) => {
        l = L(l) ? new URL(l) : l;
        var p = b.readFileSync(l, d ? void 0 : "utf8");
        return T(d ? Buffer.isBuffer(p) : typeof p == "string"), p;
      }, process.argv.length > 1 && process.argv[1].replace(/\\/g, "/"), process.argv.slice(2), f = (l, d) => {
        throw process.exitCode = l, d;
      };
    } else if (!c) if (r || i) {
      try {
        y = new URL(".", v).href;
      } catch {
      }
      if (!(globalThis.window || globalThis.WorkerGlobalScope)) throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");
      i && (x = (s) => {
        var l = new XMLHttpRequest();
        return l.open("GET", s, false), l.responseType = "arraybuffer", l.send(null), new Uint8Array(l.response);
      }), k = async (s) => {
        T(!L(s), "readAsync does not work with file:// URLs");
        var l = await fetch(s, {
          credentials: "same-origin"
        });
        if (l.ok) return l.arrayBuffer();
        throw new Error(l.status + " : " + l.url);
      };
    } else throw new Error("environment detection error");
    var E = console.log.bind(console), C = console.error.bind(console);
    T(!c, "shell environment detected but not enabled at build time.  Add `shell` to `-sENVIRONMENT` to enable.");
    var A;
    globalThis.WebAssembly || C("no native wasm support detected");
    var N = false;
    function T(s, l) {
      s || se("Assertion failed" + (l ? ": " + l : ""));
    }
    var L = (s) => s.startsWith("file://");
    function O() {
      var s = sa();
      T((s & 3) == 0), s == 0 && (s += 4), j[s >> 2] = 34821223, j[s + 4 >> 2] = 2310721022, j[0] = 1668509029;
    }
    function z() {
      if (!N) {
        var s = sa();
        s == 0 && (s += 4);
        var l = j[s >> 2], d = j[s + 4 >> 2];
        (l != 34821223 || d != 2310721022) && se(`Stack overflow! Stack cookie has been overwritten at ${Ve(s)}, expected hex dwords 0x89BACDFE and 0x2135467, but received ${Ve(d)} ${Ve(l)}`), j[0] != 1668509029 && se("Runtime error: The application has corrupted its heap memory area (address zero)!");
      }
    }
    (() => {
      var s = new Int16Array(1), l = new Int8Array(s.buffer);
      s[0] = 25459, (l[0] !== 115 || l[1] !== 99) && se("Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)");
    })();
    function W(s) {
      Object.getOwnPropertyDescriptor(n, s) || Object.defineProperty(n, s, {
        configurable: true,
        set() {
          se(`Attempt to set \`Module.${s}\` after it has already been processed.  This can happen, for example, when code is injected via '--post-js' rather than '--pre-js'`);
        }
      });
    }
    function ue(s) {
      return () => T(false, `call to '${s}' via reference taken before Wasm module initialization`);
    }
    function ye(s) {
      Object.getOwnPropertyDescriptor(n, s) && se(`\`Module.${s}\` was supplied but \`${s}\` not included in INCOMING_MODULE_JS_API`);
    }
    function Te(s) {
      return s === "FS_createPath" || s === "FS_createDataFile" || s === "FS_createPreloadedFile" || s === "FS_preloadFile" || s === "FS_unlink" || s === "addRunDependency" || s === "FS_createLazyFile" || s === "FS_createDevice" || s === "removeRunDependency";
    }
    function ne(s) {
      ce(s);
    }
    function ce(s) {
      Object.getOwnPropertyDescriptor(n, s) || Object.defineProperty(n, s, {
        configurable: true,
        get() {
          var l = `'${s}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)`;
          Te(s) && (l += ". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"), se(l);
        }
      });
    }
    var Re, ge, _e = false;
    function de() {
      var s = Us.buffer;
      Le = new Int8Array(s), J = new Int16Array(s), We = new Uint8Array(s), n.HEAPU16 = ae = new Uint16Array(s), re = new Int32Array(s), j = new Uint32Array(s), lt = new Float32Array(s), G = new Float64Array(s), Oe = new BigInt64Array(s), De = new BigUint64Array(s);
    }
    T(globalThis.Int32Array && globalThis.Float64Array && Int32Array.prototype.subarray && Int32Array.prototype.set, "JS engine does not provide full typed array support");
    function ve() {
      if (n.preRun) for (typeof n.preRun == "function" && (n.preRun = [
        n.preRun
      ]); n.preRun.length; ) ke(n.preRun.shift());
      W("preRun"), He(Y);
    }
    function Ce() {
      T(!_e), _e = true, z(), !n.noFSInit && !g.initialized && g.init(), hi.__wasm_call_ctors(), g.ignorePermissions = false;
    }
    function pe() {
      if (z(), n.postRun) for (typeof n.postRun == "function" && (n.postRun = [
        n.postRun
      ]); n.postRun.length; ) rt(n.postRun.shift());
      W("postRun"), He(nt);
    }
    function se(s) {
      var _a3;
      (_a3 = n.onAbort) == null ? void 0 : _a3.call(n, s), s = `Aborted(${s})`, C(s), N = true;
      var l = new WebAssembly.RuntimeError(s);
      throw ge == null ? void 0 : ge(l), l;
    }
    function q(s, l) {
      return (...d) => {
        T(_e, `native function \`${s}\` called before runtime initialization`);
        var p = hi[s];
        return T(p, `exported native function \`${s}\` not found`), T(d.length <= l, `native function \`${s}\` called with ${d.length} args but expects ${l}`), p(...d);
      };
    }
    var be;
    function Pe() {
      return n.locateFile ? m("micropolisengine.wasm") : new URL("" + new URL("../assets/micropolisengine.B441rtZA.wasm", import.meta.url).href, import.meta.url).href;
    }
    function Se(s) {
      if (s == be && A) return new Uint8Array(A);
      if (x) return x(s);
      throw "both async and sync fetching of the wasm failed";
    }
    async function H(s) {
      if (!A) try {
        var l = await k(s);
        return new Uint8Array(l);
      } catch {
      }
      return Se(s);
    }
    async function Ee(s, l) {
      try {
        var d = await H(s), p = await WebAssembly.instantiate(d, l);
        return p;
      } catch (w) {
        C(`failed to asynchronously prepare wasm: ${w}`), L(s) && C(`warning: Loading from a file URI (${s}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`), se(w);
      }
    }
    async function $e(s, l, d) {
      if (!s && !a) try {
        var p = fetch(l, {
          credentials: "same-origin"
        }), w = await WebAssembly.instantiateStreaming(p, d);
        return w;
      } catch (_) {
        C(`wasm streaming compile failed: ${_}`), C("falling back to ArrayBuffer instantiation");
      }
      return Ee(l, d);
    }
    function Ke() {
      var s = {
        env: Ac,
        wasi_snapshot_preview1: Ac
      };
      return s;
    }
    async function Q() {
      function s(R, F) {
        return hi = R.exports, up(hi), de(), hi;
      }
      var l = n;
      function d(R) {
        return T(n === l, "the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?"), l = null, s(R.instance);
      }
      var p = Ke();
      if (n.instantiateWasm) return new Promise((R, F) => {
        try {
          n.instantiateWasm(p, (B, oe) => {
            R(s(B, oe));
          });
        } catch (B) {
          C(`Module.instantiateWasm callback failed with error: ${B}`), F(B);
        }
      });
      be ?? (be = Pe());
      var w = await $e(A, be, p), _ = d(w);
      return _;
    }
    class U {
      constructor(l) {
        __publicField(this, "name", "ExitStatus");
        this.message = `Program terminated with exit(${l})`, this.status = l;
      }
    }
    var J, re, Oe, Le, lt, G, ae, j, De, We, He = (s) => {
      for (; s.length > 0; ) s.shift()(n);
    }, nt = [], rt = (s) => nt.push(s), Y = [], ke = (s) => Y.push(s), ze = true;
    function Ve(s) {
      return T(typeof s == "number", `ptrToString expects a number, got ${typeof s}`), s >>>= 0, "0x" + s.toString(16).padStart(8, "0");
    }
    var ct = (s) => {
      ct.shown || (ct.shown = {}), ct.shown[s] || (ct.shown[s] = 1, a && (s = "warning: " + s), C(s));
    }, pt = globalThis.TextDecoder && new TextDecoder(), Me = (s, l, d, p) => {
      var w = l + d;
      if (p) return w;
      for (; s[l] && !(l >= w); ) ++l;
      return l;
    }, we = (s, l = 0, d, p) => {
      var w = Me(s, l, d, p);
      if (w - l > 16 && s.buffer && pt) return pt.decode(s.subarray(l, w));
      for (var _ = ""; l < w; ) {
        var R = s[l++];
        if (!(R & 128)) {
          _ += String.fromCharCode(R);
          continue;
        }
        var F = s[l++] & 63;
        if ((R & 224) == 192) {
          _ += String.fromCharCode((R & 31) << 6 | F);
          continue;
        }
        var B = s[l++] & 63;
        if ((R & 240) == 224 ? R = (R & 15) << 12 | F << 6 | B : ((R & 248) != 240 && ct(`Invalid UTF-8 leading byte ${Ve(R)} encountered when deserializing a UTF-8 string in wasm memory to a JS string!`), R = (R & 7) << 18 | F << 12 | B << 6 | s[l++] & 63), R < 65536) _ += String.fromCharCode(R);
        else {
          var oe = R - 65536;
          _ += String.fromCharCode(55296 | oe >> 10, 56320 | oe & 1023);
        }
      }
      return _;
    }, it = (s, l, d) => (T(typeof s == "number", `UTF8ToString expects a number (got ${typeof s})`), s ? we(We, s, l, d) : ""), Xt = (s, l, d, p) => se(`Assertion failed: ${it(s)}, at: ` + [
      l ? it(l) : "unknown filename",
      d,
      p ? it(p) : "unknown function"
    ]);
    class mt {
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
        l = l ? 1 : 0, Le[this.ptr + 12] = l;
      }
      get_caught() {
        return Le[this.ptr + 12] != 0;
      }
      set_rethrown(l) {
        l = l ? 1 : 0, Le[this.ptr + 13] = l;
      }
      get_rethrown() {
        return Le[this.ptr + 13] != 0;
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
      var p = new mt(s);
      p.init(l, d), T(false, "Exception thrown, but exception catching is not enabled. Compile with -sNO_DISABLE_EXCEPTION_CATCHING or -sEXCEPTION_CATCHING_ALLOWED=[..] to catch.");
    }, Ht = () => {
      T(wt.varargs != null);
      var s = re[+wt.varargs >> 2];
      return wt.varargs += 4, s;
    }, jt = Ht, Je = {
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
        var l = Je.isAbs(s), d = s.slice(-1) === "/";
        return s = Je.normalizeArray(s.split("/").filter((p) => !!p), !l).join("/"), !s && !l && (s = "."), s && d && (s += "/"), (l ? "/" : "") + s;
      },
      dirname: (s) => {
        var l = Je.splitPath(s), d = l[0], p = l[1];
        return !d && !p ? "." : (p && (p = p.slice(0, -1)), d + p);
      },
      basename: (s) => s && s.match(/([^\/]+|\/)\/*$/)[1],
      join: (...s) => Je.normalize(s.join("/")),
      join2: (s, l) => Je.normalize(s + "/" + l)
    }, nn = () => {
      if (a) {
        var s = u("node:crypto");
        return (l) => s.randomFillSync(l);
      }
      return (l) => (crypto.getRandomValues(l), 0);
    }, yn = (s) => (yn = nn())(s), un = {
      resolve: (...s) => {
        for (var l = "", d = false, p = s.length - 1; p >= -1 && !d; p--) {
          var w = p >= 0 ? s[p] : g.cwd();
          if (typeof w != "string") throw new TypeError("Arguments to path.resolve must be strings");
          if (!w) return "";
          l = w + "/" + l, d = Je.isAbs(w);
        }
        return l = Je.normalizeArray(l.split("/").filter((_) => !!_), !d).join("/"), (d ? "/" : "") + l || ".";
      },
      relative: (s, l) => {
        s = un.resolve(s).slice(1), l = un.resolve(l).slice(1);
        function d(oe) {
          for (var xe = 0; xe < oe.length && oe[xe] === ""; xe++) ;
          for (var Be = oe.length - 1; Be >= 0 && oe[Be] === ""; Be--) ;
          return xe > Be ? [] : oe.slice(xe, Be - xe + 1);
        }
        for (var p = d(s.split("/")), w = d(l.split("/")), _ = Math.min(p.length, w.length), R = _, F = 0; F < _; F++) if (p[F] !== w[F]) {
          R = F;
          break;
        }
        for (var B = [], F = R; F < p.length; F++) B.push("..");
        return B = B.concat(w.slice(R)), B.join("/");
      }
    }, pn = [], Zt = (s) => {
      for (var l = 0, d = 0; d < s.length; ++d) {
        var p = s.charCodeAt(d);
        p <= 127 ? l++ : p <= 2047 ? l += 2 : p >= 55296 && p <= 57343 ? (l += 4, ++d) : l += 3;
      }
      return l;
    }, Sn = (s, l, d, p) => {
      if (T(typeof s == "string", `stringToUTF8Array expects a string (got ${typeof s})`), !(p > 0)) return 0;
      for (var w = d, _ = d + p - 1, R = 0; R < s.length; ++R) {
        var F = s.codePointAt(R);
        if (F <= 127) {
          if (d >= _) break;
          l[d++] = F;
        } else if (F <= 2047) {
          if (d + 1 >= _) break;
          l[d++] = 192 | F >> 6, l[d++] = 128 | F & 63;
        } else if (F <= 65535) {
          if (d + 2 >= _) break;
          l[d++] = 224 | F >> 12, l[d++] = 128 | F >> 6 & 63, l[d++] = 128 | F & 63;
        } else {
          if (d + 3 >= _) break;
          F > 1114111 && ct(`Invalid Unicode code point ${Ve(F)} encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF).`), l[d++] = 240 | F >> 18, l[d++] = 128 | F >> 12 & 63, l[d++] = 128 | F >> 6 & 63, l[d++] = 128 | F & 63, R++;
        }
      }
      return l[d] = 0, d - w;
    }, bn = (s, l, d) => {
      var p = Zt(s) + 1, w = new Array(p), _ = Sn(s, w, 0, w.length);
      return w.length = _, w;
    }, er = () => {
      var _a3;
      if (!pn.length) {
        var s = null;
        if (a) {
          var l = 256, d = Buffer.alloc(l), p = 0, w = process.stdin.fd;
          try {
            p = b.readSync(w, d, 0, l);
          } catch (_) {
            if (_.toString().includes("EOF")) p = 0;
            else throw _;
          }
          p > 0 && (s = d.slice(0, p).toString("utf-8"));
        } else ((_a3 = globalThis.window) == null ? void 0 : _a3.prompt) && (s = window.prompt("Input: "), s !== null && (s += `
`));
        if (!s) return null;
        pn = bn(s);
      }
      return pn.shift();
    }, wn = {
      ttys: [],
      init() {
      },
      shutdown() {
      },
      register(s, l) {
        wn.ttys[s] = {
          input: [],
          output: [],
          ops: l
        }, g.registerDevice(s, wn.stream_ops);
      },
      stream_ops: {
        open(s) {
          var l = wn.ttys[s.node.rdev];
          if (!l) throw new g.ErrnoError(43);
          s.tty = l, s.seekable = false;
        },
        close(s) {
          s.tty.ops.fsync(s.tty);
        },
        fsync(s) {
          s.tty.ops.fsync(s.tty);
        },
        read(s, l, d, p, w) {
          if (!s.tty || !s.tty.ops.get_char) throw new g.ErrnoError(60);
          for (var _ = 0, R = 0; R < p; R++) {
            var F;
            try {
              F = s.tty.ops.get_char(s.tty);
            } catch {
              throw new g.ErrnoError(29);
            }
            if (F === void 0 && _ === 0) throw new g.ErrnoError(6);
            if (F == null) break;
            _++, l[d + R] = F;
          }
          return _ && (s.node.atime = Date.now()), _;
        },
        write(s, l, d, p, w) {
          if (!s.tty || !s.tty.ops.put_char) throw new g.ErrnoError(60);
          try {
            for (var _ = 0; _ < p; _++) s.tty.ops.put_char(s.tty, l[d + _]);
          } catch {
            throw new g.ErrnoError(29);
          }
          return p && (s.node.mtime = s.node.ctime = Date.now()), _;
        }
      },
      default_tty_ops: {
        get_char(s) {
          return er();
        },
        put_char(s, l) {
          l === null || l === 10 ? (E(we(s.output)), s.output = []) : l != 0 && s.output.push(l);
        },
        fsync(s) {
          var _a3;
          ((_a3 = s.output) == null ? void 0 : _a3.length) > 0 && (E(we(s.output)), s.output = []);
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
          l === null || l === 10 ? (C(we(s.output)), s.output = []) : l != 0 && s.output.push(l);
        },
        fsync(s) {
          var _a3;
          ((_a3 = s.output) == null ? void 0 : _a3.length) > 0 && (C(we(s.output)), s.output = []);
        }
      }
    }, ot = (s) => {
      se("internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported");
    }, Ne = {
      ops_table: null,
      mount(s) {
        return Ne.createNode(null, "/", 16895, 0);
      },
      createNode(s, l, d, p) {
        if (g.isBlkdev(d) || g.isFIFO(d)) throw new g.ErrnoError(63);
        Ne.ops_table || (Ne.ops_table = {
          dir: {
            node: {
              getattr: Ne.node_ops.getattr,
              setattr: Ne.node_ops.setattr,
              lookup: Ne.node_ops.lookup,
              mknod: Ne.node_ops.mknod,
              rename: Ne.node_ops.rename,
              unlink: Ne.node_ops.unlink,
              rmdir: Ne.node_ops.rmdir,
              readdir: Ne.node_ops.readdir,
              symlink: Ne.node_ops.symlink
            },
            stream: {
              llseek: Ne.stream_ops.llseek
            }
          },
          file: {
            node: {
              getattr: Ne.node_ops.getattr,
              setattr: Ne.node_ops.setattr
            },
            stream: {
              llseek: Ne.stream_ops.llseek,
              read: Ne.stream_ops.read,
              write: Ne.stream_ops.write,
              mmap: Ne.stream_ops.mmap,
              msync: Ne.stream_ops.msync
            }
          },
          link: {
            node: {
              getattr: Ne.node_ops.getattr,
              setattr: Ne.node_ops.setattr,
              readlink: Ne.node_ops.readlink
            },
            stream: {}
          },
          chrdev: {
            node: {
              getattr: Ne.node_ops.getattr,
              setattr: Ne.node_ops.setattr
            },
            stream: g.chrdev_stream_ops
          }
        });
        var w = g.createNode(s, l, d, p);
        return g.isDir(w.mode) ? (w.node_ops = Ne.ops_table.dir.node, w.stream_ops = Ne.ops_table.dir.stream, w.contents = {}) : g.isFile(w.mode) ? (w.node_ops = Ne.ops_table.file.node, w.stream_ops = Ne.ops_table.file.stream, w.usedBytes = 0, w.contents = Ne.emptyFileContents ?? (Ne.emptyFileContents = new Uint8Array(0))) : g.isLink(w.mode) ? (w.node_ops = Ne.ops_table.link.node, w.stream_ops = Ne.ops_table.link.stream) : g.isChrdev(w.mode) && (w.node_ops = Ne.ops_table.chrdev.node, w.stream_ops = Ne.ops_table.chrdev.stream), w.atime = w.mtime = w.ctime = Date.now(), s && (s.contents[l] = w, s.atime = s.mtime = s.ctime = w.atime), w;
      },
      getFileDataAsTypedArray(s) {
        return T(g.isFile(s.mode), "getFileDataAsTypedArray called on non-file"), s.contents.subarray(0, s.usedBytes);
      },
      expandFileStorage(s, l) {
        var d = s.contents.length;
        if (!(d >= l)) {
          var p = 1024 * 1024;
          l = Math.max(l, d * (d < p ? 2 : 1.125) >>> 0), d && (l = Math.max(l, 256));
          var w = Ne.getFileDataAsTypedArray(s);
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
          return l.dev = g.isChrdev(s.mode) ? s.id : 1, l.ino = s.id, l.mode = s.mode, l.nlink = 1, l.uid = 0, l.gid = 0, l.rdev = s.rdev, g.isDir(s.mode) ? l.size = 4096 : g.isFile(s.mode) ? l.size = s.usedBytes : g.isLink(s.mode) ? l.size = s.link.length : l.size = 0, l.atime = new Date(s.atime), l.mtime = new Date(s.mtime), l.ctime = new Date(s.ctime), l.blksize = 4096, l.blocks = Math.ceil(l.size / l.blksize), l;
        },
        setattr(s, l) {
          for (const d of [
            "mode",
            "atime",
            "mtime",
            "ctime"
          ]) l[d] != null && (s[d] = l[d]);
          l.size !== void 0 && Ne.resizeFileStorage(s, l.size);
        },
        lookup(s, l) {
          throw new g.ErrnoError(44);
        },
        mknod(s, l, d, p) {
          return Ne.createNode(s, l, d, p);
        },
        rename(s, l, d) {
          var p;
          try {
            p = g.lookupNode(l, d);
          } catch {
          }
          if (p) {
            if (g.isDir(s.mode)) for (var w in p.contents) throw new g.ErrnoError(55);
            g.hashRemoveNode(p);
          }
          delete s.parent.contents[s.name], l.contents[d] = s, s.name = d, l.ctime = l.mtime = s.parent.ctime = s.parent.mtime = Date.now();
        },
        unlink(s, l) {
          delete s.contents[l], s.ctime = s.mtime = Date.now();
        },
        rmdir(s, l) {
          var d = g.lookupNode(s, l);
          for (var p in d.contents) throw new g.ErrnoError(55);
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
          var p = Ne.createNode(s, l, 41471, 0);
          return p.link = d, p;
        },
        readlink(s) {
          if (!g.isLink(s.mode)) throw new g.ErrnoError(28);
          return s.link;
        }
      },
      stream_ops: {
        read(s, l, d, p, w) {
          var _ = s.node.contents;
          if (w >= s.node.usedBytes) return 0;
          var R = Math.min(s.node.usedBytes - w, p);
          return T(R >= 0), l.set(_.subarray(w, w + R), d), R;
        },
        write(s, l, d, p, w, _) {
          if (T(l.subarray, "FS.write expects a TypedArray"), l.buffer === Le.buffer && (_ = false), !p) return 0;
          var R = s.node;
          return R.mtime = R.ctime = Date.now(), _ ? (T(w === 0, "canOwn must imply no weird position inside the file"), R.contents = l.subarray(d, d + p), R.usedBytes = p) : R.usedBytes === 0 && w === 0 ? (R.contents = l.slice(d, d + p), R.usedBytes = p) : (Ne.expandFileStorage(R, w + p), R.contents.set(l.subarray(d, d + p), w), R.usedBytes = Math.max(R.usedBytes, w + p)), p;
        },
        llseek(s, l, d) {
          var p = l;
          if (d === 1 ? p += s.position : d === 2 && g.isFile(s.node.mode) && (p += s.node.usedBytes), p < 0) throw new g.ErrnoError(28);
          return p;
        },
        mmap(s, l, d, p, w) {
          if (!g.isFile(s.node.mode)) throw new g.ErrnoError(43);
          var _, R, F = s.node.contents;
          if (!(w & 2) && F.buffer === Le.buffer) R = false, _ = F.byteOffset;
          else {
            if (R = true, _ = ot(), !_) throw new g.ErrnoError(48);
            F && ((d > 0 || d + l < F.length) && (F.subarray ? F = F.subarray(d, d + l) : F = Array.prototype.slice.call(F, d, d + l)), Le.set(F, _));
          }
          return {
            ptr: _,
            allocated: R
          };
        },
        msync(s, l, d, p, w) {
          return Ne.stream_ops.write(s, l, 0, p, d, false), 0;
        }
      }
    }, qt = (s) => {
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
    }, dn = (s) => (typeof s == "string" && (s = bn(s)), s.subarray || (s = new Uint8Array(s)), s), fn = (s, l) => {
      var d = 0;
      return s && (d |= 365), l && (d |= 146), d;
    }, qn = (s) => it(Tc(s)), Pr = {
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
    }, Vr = async (s) => {
      var l = await k(s);
      return T(l, `Loading data file "${s}" failed (no arrayBuffer).`), new Uint8Array(l);
    }, ci = (...s) => g.createDataFile(...s), $ = (s) => {
      for (var l = s; ; ) {
        if (!Ze[s]) return s;
        s = l + Math.random();
      }
    }, ie = 0, Fe = null, Ze = {}, st = null, je = (s) => {
      var _a3;
      if (ie--, (_a3 = n.monitorRunDependencies) == null ? void 0 : _a3.call(n, ie), T(s, "removeRunDependency requires an ID"), T(Ze[s]), delete Ze[s], ie == 0 && (st !== null && (clearInterval(st), st = null), Fe)) {
        var l = Fe;
        Fe = null, l();
      }
    }, yt = (s) => {
      var _a3, _b3;
      ie++, (_a3 = n.monitorRunDependencies) == null ? void 0 : _a3.call(n, ie), T(s, "addRunDependency requires an ID"), T(!Ze[s]), Ze[s] = 1, st === null && globalThis.setInterval && (st = setInterval(() => {
        if (N) {
          clearInterval(st), st = null;
          return;
        }
        var l = false;
        for (var d in Ze) l || (l = true, C("still waiting on run dependencies:")), C(`dependency: ${d}`);
        l && C("(end of list)");
      }, 1e4), (_b3 = st.unref) == null ? void 0 : _b3.call(st));
    }, bt = [], rn = async (s, l) => {
      typeof Browser < "u" && Browser.init();
      for (var d of bt) if (d.canHandle(l)) return T(d.handle.constructor.name === "AsyncFunction", "Filesystem plugin handlers must be async functions (See #24914)"), d.handle(s, l);
      return s;
    }, At = async (s, l, d, p, w, _, R, F) => {
      var B = l ? un.resolve(Je.join2(s, l)) : s, oe = $(`cp ${B}`);
      yt(oe);
      try {
        var xe = d;
        typeof d == "string" && (xe = await Vr(d)), xe = await rn(xe, B), F == null ? void 0 : F(), _ || ci(s, l, xe, p, w, R);
      } finally {
        je(oe);
      }
    }, An = (s, l, d, p, w, _, R, F, B, oe) => {
      At(s, l, d, p, w, F, B, oe).then(_).catch(R);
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
          super(_e ? qn(s) : "");
          __publicField(this, "name", "ErrnoError");
          this.errno = s;
          for (var l in Pr) if (Pr[l] === s) {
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
          s || (s = this), this.parent = s, this.mount = s.mount, this.id = g.nextInode++, this.name = l, this.mode = d, this.rdev = p, this.atime = this.mtime = this.ctime = Date.now();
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
      lookupPath(s, l = {}) {
        if (!s) throw new g.ErrnoError(44);
        l.follow_mount ?? (l.follow_mount = true), Je.isAbs(s) || (s = g.cwd() + "/" + s);
        e: for (var d = 0; d < 40; d++) {
          for (var p = s.split("/").filter((oe) => !!oe), w = g.root, _ = "/", R = 0; R < p.length; R++) {
            var F = R === p.length - 1;
            if (F && l.parent) break;
            if (p[R] !== ".") {
              if (p[R] === "..") {
                if (_ = Je.dirname(_), g.isRoot(w)) {
                  s = _ + "/" + p.slice(R + 1).join("/"), d--;
                  continue e;
                } else w = w.parent;
                continue;
              }
              _ = Je.join2(_, p[R]);
              try {
                w = g.lookupNode(w, p[R]);
              } catch (oe) {
                if ((oe == null ? void 0 : oe.errno) === 44 && F && l.noent_okay) return {
                  path: _
                };
                throw oe;
              }
              if (g.isMountpoint(w) && (!F || l.follow_mount) && (w = w.mounted.root), g.isLink(w.mode) && (!F || l.follow)) {
                if (!w.node_ops.readlink) throw new g.ErrnoError(52);
                var B = w.node_ops.readlink(w);
                Je.isAbs(B) || (B = Je.dirname(_) + "/" + B), s = B + "/" + p.slice(R + 1).join("/");
                continue e;
              }
            }
          }
          return {
            path: _,
            node: w
          };
        }
        throw new g.ErrnoError(32);
      },
      getPath(s) {
        for (var l; ; ) {
          if (g.isRoot(s)) {
            var d = s.mount.mountpoint;
            return l ? d[d.length - 1] !== "/" ? `${d}/${l}` : d + l : d;
          }
          l = l ? `${s.name}/${l}` : s.name, s = s.parent;
        }
      },
      hashName(s, l) {
        for (var d = 0, p = 0; p < l.length; p++) d = (d << 5) - d + l.charCodeAt(p) | 0;
        return (s + d >>> 0) % g.nameTable.length;
      },
      hashAddNode(s) {
        var l = g.hashName(s.parent.id, s.name);
        s.name_next = g.nameTable[l], g.nameTable[l] = s;
      },
      hashRemoveNode(s) {
        var l = g.hashName(s.parent.id, s.name);
        if (g.nameTable[l] === s) g.nameTable[l] = s.name_next;
        else for (var d = g.nameTable[l]; d; ) {
          if (d.name_next === s) {
            d.name_next = s.name_next;
            break;
          }
          d = d.name_next;
        }
      },
      lookupNode(s, l) {
        var d = g.mayLookup(s);
        if (d) throw new g.ErrnoError(d);
        for (var p = g.hashName(s.id, l), w = g.nameTable[p]; w; w = w.name_next) {
          var _ = w.name;
          if (w.parent.id === s.id && _ === l) return w;
        }
        return g.lookup(s, l);
      },
      createNode(s, l, d, p) {
        T(typeof s == "object");
        var w = new g.FSNode(s, l, d, p);
        return g.hashAddNode(w), w;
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
        var l = [
          "r",
          "w",
          "rw"
        ][s & 3];
        return s & 512 && (l += "w"), l;
      },
      nodePermissions(s, l) {
        return g.ignorePermissions ? 0 : l.includes("r") && !(s.mode & 292) || l.includes("w") && !(s.mode & 146) || l.includes("x") && !(s.mode & 73) ? 2 : 0;
      },
      mayLookup(s) {
        if (!g.isDir(s.mode)) return 54;
        var l = g.nodePermissions(s, "x");
        return l || (s.node_ops.lookup ? 0 : 2);
      },
      mayCreate(s, l) {
        if (!g.isDir(s.mode)) return 54;
        try {
          var d = g.lookupNode(s, l);
          return 20;
        } catch {
        }
        return g.nodePermissions(s, "wx");
      },
      mayDelete(s, l, d) {
        var p;
        try {
          p = g.lookupNode(s, l);
        } catch (_) {
          return _.errno;
        }
        var w = g.nodePermissions(s, "wx");
        if (w) return w;
        if (d) {
          if (!g.isDir(p.mode)) return 54;
          if (g.isRoot(p) || g.getPath(p) === g.cwd()) return 10;
        } else if (g.isDir(p.mode)) return 31;
        return 0;
      },
      mayOpen(s, l) {
        if (!s) return 44;
        if (g.isLink(s.mode)) return 32;
        var d = g.flagsToPermissionString(l);
        return g.isDir(s.mode) && (d !== "r" || l & 576) ? 31 : g.nodePermissions(s, d);
      },
      checkOpExists(s, l) {
        if (!s) throw new g.ErrnoError(l);
        return s;
      },
      MAX_OPEN_FDS: 4096,
      nextfd() {
        for (var s = 0; s <= g.MAX_OPEN_FDS; s++) if (!g.streams[s]) return s;
        throw new g.ErrnoError(33);
      },
      getStreamChecked(s) {
        var l = g.getStream(s);
        if (!l) throw new g.ErrnoError(8);
        return l;
      },
      getStream: (s) => g.streams[s],
      createStream(s, l = -1) {
        return T(l >= -1), s = Object.assign(new g.FSStream(), s), l == -1 && (l = g.nextfd()), s.fd = l, g.streams[l] = s, s;
      },
      closeStream(s) {
        g.streams[s] = null;
      },
      dupStream(s, l = -1) {
        var _a3, _b3;
        var d = g.createStream(s, l);
        return (_b3 = (_a3 = d.stream_ops) == null ? void 0 : _a3.dup) == null ? void 0 : _b3.call(_a3, d), d;
      },
      doSetAttr(s, l, d) {
        var p = s == null ? void 0 : s.stream_ops.setattr, w = p ? s : l;
        p ?? (p = l.node_ops.setattr), g.checkOpExists(p, 63), p(w, d);
      },
      chrdev_stream_ops: {
        open(s) {
          var _a3, _b3;
          var l = g.getDevice(s.node.rdev);
          s.stream_ops = l.stream_ops, (_b3 = (_a3 = s.stream_ops).open) == null ? void 0 : _b3.call(_a3, s);
        },
        llseek() {
          throw new g.ErrnoError(70);
        }
      },
      major: (s) => s >> 8,
      minor: (s) => s & 255,
      makedev: (s, l) => s << 8 | l,
      registerDevice(s, l) {
        g.devices[s] = {
          stream_ops: l
        };
      },
      getDevice: (s) => g.devices[s],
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
        typeof s == "function" && (l = s, s = false), g.syncFSRequests++, g.syncFSRequests > 1 && C(`warning: ${g.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);
        var d = g.getMounts(g.root.mount), p = 0;
        function w(F) {
          return T(g.syncFSRequests > 0), g.syncFSRequests--, l(F);
        }
        function _(F) {
          if (F) return _.errored ? void 0 : (_.errored = true, w(F));
          ++p >= d.length && w(null);
        }
        for (var R of d) R.type.syncfs ? R.type.syncfs(R, s, _) : _(null);
      },
      mount(s, l, d) {
        if (typeof s == "string") throw s;
        var p = d === "/", w = !d, _;
        if (p && g.root) throw new g.ErrnoError(10);
        if (!p && !w) {
          var R = g.lookupPath(d, {
            follow_mount: false
          });
          if (d = R.path, _ = R.node, g.isMountpoint(_)) throw new g.ErrnoError(10);
          if (!g.isDir(_.mode)) throw new g.ErrnoError(54);
        }
        var F = {
          type: s,
          opts: l,
          mountpoint: d,
          mounts: []
        }, B = s.mount(F);
        return B.mount = F, F.root = B, p ? g.root = B : _ && (_.mounted = F, _.mount && _.mount.mounts.push(F)), B;
      },
      unmount(s) {
        var l = g.lookupPath(s, {
          follow_mount: false
        });
        if (!g.isMountpoint(l.node)) throw new g.ErrnoError(28);
        var d = l.node, p = d.mounted, w = g.getMounts(p);
        for (var [_, R] of Object.entries(g.nameTable)) for (; R; ) {
          var F = R.name_next;
          w.includes(R.mount) && g.destroyNode(R), R = F;
        }
        d.mounted = null;
        var B = d.mount.mounts.indexOf(p);
        T(B !== -1), d.mount.mounts.splice(B, 1);
      },
      lookup(s, l) {
        return s.node_ops.lookup(s, l);
      },
      mknod(s, l, d) {
        var p = g.lookupPath(s, {
          parent: true
        }), w = p.node, _ = Je.basename(s);
        if (!_) throw new g.ErrnoError(28);
        if (_ === "." || _ === "..") throw new g.ErrnoError(20);
        var R = g.mayCreate(w, _);
        if (R) throw new g.ErrnoError(R);
        if (!w.node_ops.mknod) throw new g.ErrnoError(63);
        return w.node_ops.mknod(w, _, l, d);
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
        var l = {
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
        return s.node_ops.statfs && Object.assign(l, s.node_ops.statfs(s.mount.opts.root)), l;
      },
      create(s, l = 438) {
        return l &= 4095, l |= 32768, g.mknod(s, l, 0);
      },
      mkdir(s, l = 511) {
        return l &= 1023, l |= 16384, g.mknod(s, l, 0);
      },
      mkdirTree(s, l) {
        var d = s.split("/"), p = "";
        for (var w of d) if (w) {
          (p || Je.isAbs(s)) && (p += "/"), p += w;
          try {
            g.mkdir(p, l);
          } catch (_) {
            if (_.errno != 20) throw _;
          }
        }
      },
      mkdev(s, l, d) {
        return typeof d > "u" && (d = l, l = 438), l |= 8192, g.mknod(s, l, d);
      },
      symlink(s, l) {
        if (!un.resolve(s)) throw new g.ErrnoError(44);
        var d = g.lookupPath(l, {
          parent: true
        }), p = d.node;
        if (!p) throw new g.ErrnoError(44);
        var w = Je.basename(l), _ = g.mayCreate(p, w);
        if (_) throw new g.ErrnoError(_);
        if (!p.node_ops.symlink) throw new g.ErrnoError(63);
        return p.node_ops.symlink(p, w, s);
      },
      rename(s, l) {
        var d = Je.dirname(s), p = Je.dirname(l), w = Je.basename(s), _ = Je.basename(l), R, F, B;
        if (R = g.lookupPath(s, {
          parent: true
        }), F = R.node, R = g.lookupPath(l, {
          parent: true
        }), B = R.node, !F || !B) throw new g.ErrnoError(44);
        if (F.mount !== B.mount) throw new g.ErrnoError(75);
        var oe = g.lookupNode(F, w), xe = un.relative(s, p);
        if (xe.charAt(0) !== ".") throw new g.ErrnoError(28);
        if (xe = un.relative(l, d), xe.charAt(0) !== ".") throw new g.ErrnoError(55);
        var Be;
        try {
          Be = g.lookupNode(B, _);
        } catch {
        }
        if (oe !== Be) {
          var Ue = g.isDir(oe.mode), Ae = g.mayDelete(F, w, Ue);
          if (Ae) throw new g.ErrnoError(Ae);
          if (Ae = Be ? g.mayDelete(B, _, Ue) : g.mayCreate(B, _), Ae) throw new g.ErrnoError(Ae);
          if (!F.node_ops.rename) throw new g.ErrnoError(63);
          if (g.isMountpoint(oe) || Be && g.isMountpoint(Be)) throw new g.ErrnoError(10);
          if (B !== F && (Ae = g.nodePermissions(F, "w"), Ae)) throw new g.ErrnoError(Ae);
          g.hashRemoveNode(oe);
          try {
            F.node_ops.rename(oe, B, _), oe.parent = B;
          } catch (Xe) {
            throw Xe;
          } finally {
            g.hashAddNode(oe);
          }
        }
      },
      rmdir(s) {
        var l = g.lookupPath(s, {
          parent: true
        }), d = l.node, p = Je.basename(s), w = g.lookupNode(d, p), _ = g.mayDelete(d, p, true);
        if (_) throw new g.ErrnoError(_);
        if (!d.node_ops.rmdir) throw new g.ErrnoError(63);
        if (g.isMountpoint(w)) throw new g.ErrnoError(10);
        d.node_ops.rmdir(d, p), g.destroyNode(w);
      },
      readdir(s) {
        var l = g.lookupPath(s, {
          follow: true
        }), d = l.node, p = g.checkOpExists(d.node_ops.readdir, 54);
        return p(d);
      },
      unlink(s) {
        var l = g.lookupPath(s, {
          parent: true
        }), d = l.node;
        if (!d) throw new g.ErrnoError(44);
        var p = Je.basename(s), w = g.lookupNode(d, p), _ = g.mayDelete(d, p, false);
        if (_) throw new g.ErrnoError(_);
        if (!d.node_ops.unlink) throw new g.ErrnoError(63);
        if (g.isMountpoint(w)) throw new g.ErrnoError(10);
        d.node_ops.unlink(d, p), g.destroyNode(w);
      },
      readlink(s) {
        var l = g.lookupPath(s), d = l.node;
        if (!d) throw new g.ErrnoError(44);
        if (!d.node_ops.readlink) throw new g.ErrnoError(28);
        return d.node_ops.readlink(d);
      },
      stat(s, l) {
        var d = g.lookupPath(s, {
          follow: !l
        }), p = d.node, w = g.checkOpExists(p.node_ops.getattr, 63);
        return w(p);
      },
      fstat(s) {
        var l = g.getStreamChecked(s), d = l.node, p = l.stream_ops.getattr, w = p ? l : d;
        return p ?? (p = d.node_ops.getattr), g.checkOpExists(p, 63), p(w);
      },
      lstat(s) {
        return g.stat(s, true);
      },
      doChmod(s, l, d, p) {
        g.doSetAttr(s, l, {
          mode: d & 4095 | l.mode & -4096,
          ctime: Date.now(),
          dontFollow: p
        });
      },
      chmod(s, l, d) {
        var p;
        if (typeof s == "string") {
          var w = g.lookupPath(s, {
            follow: !d
          });
          p = w.node;
        } else p = s;
        g.doChmod(null, p, l, d);
      },
      lchmod(s, l) {
        g.chmod(s, l, true);
      },
      fchmod(s, l) {
        var d = g.getStreamChecked(s);
        g.doChmod(d, d.node, l, false);
      },
      doChown(s, l, d) {
        g.doSetAttr(s, l, {
          timestamp: Date.now(),
          dontFollow: d
        });
      },
      chown(s, l, d, p) {
        var w;
        if (typeof s == "string") {
          var _ = g.lookupPath(s, {
            follow: !p
          });
          w = _.node;
        } else w = s;
        g.doChown(null, w, p);
      },
      lchown(s, l, d) {
        g.chown(s, l, d, true);
      },
      fchown(s, l, d) {
        var p = g.getStreamChecked(s);
        g.doChown(p, p.node, false);
      },
      doTruncate(s, l, d) {
        if (g.isDir(l.mode)) throw new g.ErrnoError(31);
        if (!g.isFile(l.mode)) throw new g.ErrnoError(28);
        var p = g.nodePermissions(l, "w");
        if (p) throw new g.ErrnoError(p);
        g.doSetAttr(s, l, {
          size: d,
          timestamp: Date.now()
        });
      },
      truncate(s, l) {
        if (l < 0) throw new g.ErrnoError(28);
        var d;
        if (typeof s == "string") {
          var p = g.lookupPath(s, {
            follow: true
          });
          d = p.node;
        } else d = s;
        g.doTruncate(null, d, l);
      },
      ftruncate(s, l) {
        var d = g.getStreamChecked(s);
        if (l < 0 || !(d.flags & 2097155)) throw new g.ErrnoError(28);
        g.doTruncate(d, d.node, l);
      },
      utime(s, l, d) {
        var p = g.lookupPath(s, {
          follow: true
        }), w = p.node, _ = g.checkOpExists(w.node_ops.setattr, 63);
        _(w, {
          atime: l,
          mtime: d
        });
      },
      open(s, l, d = 438) {
        if (s === "") throw new g.ErrnoError(44);
        l = qt(l), l & 64 ? d = d & 4095 | 32768 : d = 0;
        var p, w;
        if (typeof s == "object") p = s;
        else {
          w = s.endsWith("/");
          var _ = g.lookupPath(s, {
            follow: !(l & 131072),
            noent_okay: true
          });
          p = _.node, s = _.path;
        }
        var R = false;
        if (l & 64) if (p) {
          if (l & 128) throw new g.ErrnoError(20);
        } else {
          if (w) throw new g.ErrnoError(31);
          p = g.mknod(s, d | 511, 0), R = true;
        }
        if (!p) throw new g.ErrnoError(44);
        if (g.isChrdev(p.mode) && (l &= -513), l & 65536 && !g.isDir(p.mode)) throw new g.ErrnoError(54);
        if (!R) {
          var F = g.mayOpen(p, l);
          if (F) throw new g.ErrnoError(F);
        }
        l & 512 && !R && g.truncate(p, 0), l &= -131713;
        var B = g.createStream({
          node: p,
          path: g.getPath(p),
          flags: l,
          seekable: true,
          position: 0,
          stream_ops: p.stream_ops,
          ungotten: [],
          error: false
        });
        return B.stream_ops.open && B.stream_ops.open(B), R && g.chmod(p, d & 511), B;
      },
      close(s) {
        if (g.isClosed(s)) throw new g.ErrnoError(8);
        s.getdents && (s.getdents = null);
        try {
          s.stream_ops.close && s.stream_ops.close(s);
        } catch (l) {
          throw l;
        } finally {
          g.closeStream(s.fd);
        }
        s.fd = null;
      },
      isClosed(s) {
        return s.fd === null;
      },
      llseek(s, l, d) {
        if (g.isClosed(s)) throw new g.ErrnoError(8);
        if (!s.seekable || !s.stream_ops.llseek) throw new g.ErrnoError(70);
        if (d != 0 && d != 1 && d != 2) throw new g.ErrnoError(28);
        return s.position = s.stream_ops.llseek(s, l, d), s.ungotten = [], s.position;
      },
      read(s, l, d, p, w) {
        if (T(d >= 0), p < 0 || w < 0) throw new g.ErrnoError(28);
        if (g.isClosed(s)) throw new g.ErrnoError(8);
        if ((s.flags & 2097155) === 1) throw new g.ErrnoError(8);
        if (g.isDir(s.node.mode)) throw new g.ErrnoError(31);
        if (!s.stream_ops.read) throw new g.ErrnoError(28);
        var _ = typeof w < "u";
        if (!_) w = s.position;
        else if (!s.seekable) throw new g.ErrnoError(70);
        var R = s.stream_ops.read(s, l, d, p, w);
        return _ || (s.position += R), R;
      },
      write(s, l, d, p, w, _) {
        if (T(d >= 0), T(l.subarray, "FS.write expects a TypedArray"), p < 0 || w < 0) throw new g.ErrnoError(28);
        if (g.isClosed(s)) throw new g.ErrnoError(8);
        if (!(s.flags & 2097155)) throw new g.ErrnoError(8);
        if (g.isDir(s.node.mode)) throw new g.ErrnoError(31);
        if (!s.stream_ops.write) throw new g.ErrnoError(28);
        s.seekable && s.flags & 1024 && g.llseek(s, 0, 2);
        var R = typeof w < "u";
        if (!R) w = s.position;
        else if (!s.seekable) throw new g.ErrnoError(70);
        var F = s.stream_ops.write(s, l, d, p, w, _);
        return R || (s.position += F), F;
      },
      mmap(s, l, d, p, w) {
        if (p & 2 && !(w & 2) && (s.flags & 2097155) !== 2) throw new g.ErrnoError(2);
        if ((s.flags & 2097155) === 1) throw new g.ErrnoError(2);
        if (!s.stream_ops.mmap) throw new g.ErrnoError(43);
        if (!l) throw new g.ErrnoError(28);
        return s.stream_ops.mmap(s, l, d, p, w);
      },
      msync(s, l, d, p, w) {
        return T(d >= 0), s.stream_ops.msync ? s.stream_ops.msync(s, l, d, p, w) : 0;
      },
      ioctl(s, l, d) {
        if (!s.stream_ops.ioctl) throw new g.ErrnoError(59);
        return s.stream_ops.ioctl(s, l, d);
      },
      readFile(s, l = {}) {
        l.flags = l.flags || 0, l.encoding = l.encoding || "binary", l.encoding !== "utf8" && l.encoding !== "binary" && se(`Invalid encoding type "${l.encoding}"`);
        var d = g.open(s, l.flags), p = g.stat(s), w = p.size, _ = new Uint8Array(w);
        return g.read(d, _, 0, w, 0), l.encoding === "utf8" && (_ = we(_)), g.close(d), _;
      },
      writeFile(s, l, d = {}) {
        d.flags = d.flags || 577;
        var p = g.open(s, d.flags, d.mode);
        l = dn(l), g.write(p, l, 0, l.byteLength, void 0, d.canOwn), g.close(p);
      },
      cwd: () => g.currentPath,
      chdir(s) {
        var l = g.lookupPath(s, {
          follow: true
        });
        if (l.node === null) throw new g.ErrnoError(44);
        if (!g.isDir(l.node.mode)) throw new g.ErrnoError(54);
        var d = g.nodePermissions(l.node, "x");
        if (d) throw new g.ErrnoError(d);
        g.currentPath = l.path;
      },
      createDefaultDirectories() {
        g.mkdir("/tmp"), g.mkdir("/home"), g.mkdir("/home/web_user");
      },
      createDefaultDevices() {
        g.mkdir("/dev"), g.registerDevice(g.makedev(1, 3), {
          read: () => 0,
          write: (p, w, _, R, F) => R,
          llseek: () => 0
        }), g.mkdev("/dev/null", g.makedev(1, 3)), wn.register(g.makedev(5, 0), wn.default_tty_ops), wn.register(g.makedev(6, 0), wn.default_tty1_ops), g.mkdev("/dev/tty", g.makedev(5, 0)), g.mkdev("/dev/tty1", g.makedev(6, 0));
        var s = new Uint8Array(1024), l = 0, d = () => (l === 0 && (yn(s), l = s.byteLength), s[--l]);
        g.createDevice("/dev", "random", d), g.createDevice("/dev", "urandom", d), g.mkdir("/dev/shm"), g.mkdir("/dev/shm/tmp");
      },
      createSpecialDirectories() {
        g.mkdir("/proc");
        var s = g.mkdir("/proc/self");
        g.mkdir("/proc/self/fd"), g.mount({
          mount() {
            var l = g.createNode(s, "fd", 16895, 73);
            return l.stream_ops = {
              llseek: Ne.stream_ops.llseek
            }, l.node_ops = {
              lookup(d, p) {
                var w = +p, _ = g.getStreamChecked(w), R = {
                  parent: null,
                  mount: {
                    mountpoint: "fake"
                  },
                  node_ops: {
                    readlink: () => _.path
                  },
                  id: w + 1
                };
                return R.parent = R, R;
              },
              readdir() {
                return Array.from(g.streams.entries()).filter(([d, p]) => p).map(([d, p]) => d.toString());
              }
            }, l;
          }
        }, {}, "/proc/self/fd");
      },
      createStandardStreams(s, l, d) {
        s ? g.createDevice("/dev", "stdin", s) : g.symlink("/dev/tty", "/dev/stdin"), l ? g.createDevice("/dev", "stdout", null, l) : g.symlink("/dev/tty", "/dev/stdout"), d ? g.createDevice("/dev", "stderr", null, d) : g.symlink("/dev/tty1", "/dev/stderr");
        var p = g.open("/dev/stdin", 0), w = g.open("/dev/stdout", 1), _ = g.open("/dev/stderr", 1);
        T(p.fd === 0, `invalid handle for stdin (${p.fd})`), T(w.fd === 1, `invalid handle for stdout (${w.fd})`), T(_.fd === 2, `invalid handle for stderr (${_.fd})`);
      },
      staticInit() {
        g.nameTable = new Array(4096), g.mount(Ne, {}, "/"), g.createDefaultDirectories(), g.createDefaultDevices(), g.createSpecialDirectories(), g.filesystems = {
          MEMFS: Ne
        };
      },
      init(s, l, d) {
        T(!g.initialized, "FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)"), g.initialized = true, s ?? (s = n.stdin), l ?? (l = n.stdout), d ?? (d = n.stderr), g.createStandardStreams(s, l, d);
      },
      quit() {
        g.initialized = false, ia(0);
        for (var s of g.streams) s && g.close(s);
      },
      findObject(s, l) {
        var d = g.analyzePath(s, l);
        return d.exists ? d.object : null;
      },
      analyzePath(s, l) {
        try {
          var d = g.lookupPath(s, {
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
          var d = g.lookupPath(s, {
            parent: true
          });
          p.parentExists = true, p.parentPath = d.path, p.parentObject = d.node, p.name = Je.basename(s), d = g.lookupPath(s, {
            follow: !l
          }), p.exists = true, p.path = d.path, p.object = d.node, p.name = d.node.name, p.isRoot = d.path === "/";
        } catch (w) {
          p.error = w.errno;
        }
        return p;
      },
      createPath(s, l, d, p) {
        s = typeof s == "string" ? s : g.getPath(s);
        for (var w = l.split("/").reverse(); w.length; ) {
          var _ = w.pop();
          if (_) {
            var R = Je.join2(s, _);
            try {
              g.mkdir(R);
            } catch (F) {
              if (F.errno != 20) throw F;
            }
            s = R;
          }
        }
        return R;
      },
      createFile(s, l, d, p, w) {
        var _ = Je.join2(typeof s == "string" ? s : g.getPath(s), l), R = fn(p, w);
        return g.create(_, R);
      },
      createDataFile(s, l, d, p, w, _) {
        var R = l;
        s && (s = typeof s == "string" ? s : g.getPath(s), R = l ? Je.join2(s, l) : s);
        var F = fn(p, w), B = g.create(R, F);
        if (d) {
          d = dn(d), g.chmod(B, F | 146);
          var oe = g.open(B, 577);
          g.write(oe, d, 0, d.length, 0, _), g.close(oe), g.chmod(B, F);
        }
      },
      createDevice(s, l, d, p) {
        var _a3;
        var w = Je.join2(typeof s == "string" ? s : g.getPath(s), l), _ = fn(!!d, !!p);
        (_a3 = g.createDevice).major ?? (_a3.major = 64);
        var R = g.makedev(g.createDevice.major++, 0);
        return g.registerDevice(R, {
          open(F) {
            F.seekable = false;
          },
          close(F) {
            var _a4;
            ((_a4 = p == null ? void 0 : p.buffer) == null ? void 0 : _a4.length) && p(10);
          },
          read(F, B, oe, xe, Be) {
            for (var Ue = 0, Ae = 0; Ae < xe; Ae++) {
              var Xe;
              try {
                Xe = d();
              } catch {
                throw new g.ErrnoError(29);
              }
              if (Xe === void 0 && Ue === 0) throw new g.ErrnoError(6);
              if (Xe == null) break;
              Ue++, B[oe + Ae] = Xe;
            }
            return Ue && (F.node.atime = Date.now()), Ue;
          },
          write(F, B, oe, xe, Be) {
            for (var Ue = 0; Ue < xe; Ue++) try {
              p(B[oe + Ue]);
            } catch {
              throw new g.ErrnoError(29);
            }
            return xe && (F.node.mtime = F.node.ctime = Date.now()), Ue;
          }
        }), g.mkdev(w, _, R);
      },
      forceLoadFile(s) {
        if (s.isDevice || s.isFolder || s.link || s.contents) return true;
        if (globalThis.XMLHttpRequest) se("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");
        else try {
          s.contents = x(s.url);
        } catch {
          throw new g.ErrnoError(29);
        }
      },
      createLazyFile(s, l, d, p, w) {
        class _ {
          constructor() {
            __publicField(this, "lengthKnown", false);
            __publicField(this, "chunks", []);
          }
          get(Ue) {
            if (!(Ue > this.length - 1 || Ue < 0)) {
              var Ae = Ue % this.chunkSize, Xe = Ue / this.chunkSize | 0;
              return this.getter(Xe)[Ae];
            }
          }
          setDataGetter(Ue) {
            this.getter = Ue;
          }
          cacheLength() {
            var Ue = new XMLHttpRequest();
            Ue.open("HEAD", d, false), Ue.send(null), Ue.status >= 200 && Ue.status < 300 || Ue.status === 304 || se("Couldn't load " + d + ". Status: " + Ue.status);
            var Ae = Number(Ue.getResponseHeader("Content-length")), Xe, ft = (Xe = Ue.getResponseHeader("Accept-Ranges")) && Xe === "bytes", Mt = (Xe = Ue.getResponseHeader("Content-Encoding")) && Xe === "gzip", _t = 1024 * 1024;
            ft || (_t = Ae);
            var Ot = (gn, On) => {
              gn > On && se("invalid range (" + gn + ", " + On + ") or no bytes requested!"), On > Ae - 1 && se("only " + Ae + " bytes available! programmer error!");
              var Jt = new XMLHttpRequest();
              return Jt.open("GET", d, false), Ae !== _t && Jt.setRequestHeader("Range", "bytes=" + gn + "-" + On), Jt.responseType = "arraybuffer", Jt.overrideMimeType && Jt.overrideMimeType("text/plain; charset=x-user-defined"), Jt.send(null), Jt.status >= 200 && Jt.status < 300 || Jt.status === 304 || se("Couldn't load " + d + ". Status: " + Jt.status), Jt.response !== void 0 ? new Uint8Array(Jt.response || []) : bn(Jt.responseText || "");
            }, Gt = this;
            Gt.setDataGetter((gn) => {
              var On = gn * _t, Jt = (gn + 1) * _t - 1;
              return Jt = Math.min(Jt, Ae - 1), typeof Gt.chunks[gn] > "u" && (Gt.chunks[gn] = Ot(On, Jt)), typeof Gt.chunks[gn] > "u" && se("doXHR failed!"), Gt.chunks[gn];
            }), (Mt || !Ae) && (_t = Ae = 1, Ae = this.getter(0).length, _t = Ae, E("LazyFiles on gzip forces download of the whole file when length is accessed")), this._length = Ae, this._chunkSize = _t, this.lengthKnown = true;
          }
          get length() {
            return this.lengthKnown || this.cacheLength(), this._length;
          }
          get chunkSize() {
            return this.lengthKnown || this.cacheLength(), this._chunkSize;
          }
        }
        if (globalThis.XMLHttpRequest) {
          i || se("Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc");
          var R = new _(), F = {
            isDevice: false,
            contents: R
          };
        } else var F = {
          isDevice: false,
          url: d
        };
        var B = g.createFile(s, l, F, p, w);
        F.contents ? B.contents = F.contents : F.url && (B.contents = null, B.url = F.url), Object.defineProperties(B, {
          usedBytes: {
            get: function() {
              return this.contents.length;
            }
          }
        });
        var oe = {};
        for (const [Be, Ue] of Object.entries(B.stream_ops)) oe[Be] = (...Ae) => (g.forceLoadFile(B), Ue(...Ae));
        function xe(Be, Ue, Ae, Xe, ft) {
          var Mt = Be.node.contents;
          if (ft >= Mt.length) return 0;
          var _t = Math.min(Mt.length - ft, Xe);
          if (T(_t >= 0), Mt.slice) for (var Ot = 0; Ot < _t; Ot++) Ue[Ae + Ot] = Mt[ft + Ot];
          else for (var Ot = 0; Ot < _t; Ot++) Ue[Ae + Ot] = Mt.get(ft + Ot);
          return _t;
        }
        return oe.read = (Be, Ue, Ae, Xe, ft) => (g.forceLoadFile(B), xe(Be, Ue, Ae, Xe, ft)), oe.mmap = (Be, Ue, Ae, Xe, ft) => {
          g.forceLoadFile(B);
          var Mt = ot();
          if (!Mt) throw new g.ErrnoError(48);
          return xe(Be, Le, Mt, Ue, Ae), {
            ptr: Mt,
            allocated: true
          };
        }, B.stream_ops = oe, B;
      }
    }, wt = {
      calculateAt(s, l, d) {
        if (Je.isAbs(l)) return l;
        var p;
        if (s === -100) p = g.cwd();
        else {
          var w = wt.getStreamFromFD(s);
          p = w.path;
        }
        if (l.length == 0) {
          if (!d) throw new g.ErrnoError(44);
          return p;
        }
        return p + "/" + l;
      },
      writeStat(s, l) {
        j[s >> 2] = l.dev, j[s + 4 >> 2] = l.mode, j[s + 8 >> 2] = l.nlink, j[s + 12 >> 2] = l.uid, j[s + 16 >> 2] = l.gid, j[s + 20 >> 2] = l.rdev, Oe[s + 24 >> 3] = BigInt(l.size), re[s + 32 >> 2] = 4096, re[s + 36 >> 2] = l.blocks;
        var d = l.atime.getTime(), p = l.mtime.getTime(), w = l.ctime.getTime();
        return Oe[s + 40 >> 3] = BigInt(Math.floor(d / 1e3)), j[s + 48 >> 2] = d % 1e3 * 1e3 * 1e3, Oe[s + 56 >> 3] = BigInt(Math.floor(p / 1e3)), j[s + 64 >> 2] = p % 1e3 * 1e3 * 1e3, Oe[s + 72 >> 3] = BigInt(Math.floor(w / 1e3)), j[s + 80 >> 2] = w % 1e3 * 1e3 * 1e3, Oe[s + 88 >> 3] = BigInt(l.ino), 0;
      },
      writeStatFs(s, l) {
        j[s + 4 >> 2] = l.bsize, j[s + 60 >> 2] = l.bsize, Oe[s + 8 >> 3] = BigInt(l.blocks), Oe[s + 16 >> 3] = BigInt(l.bfree), Oe[s + 24 >> 3] = BigInt(l.bavail), Oe[s + 32 >> 3] = BigInt(l.files), Oe[s + 40 >> 3] = BigInt(l.ffree), j[s + 48 >> 2] = l.fsid, j[s + 64 >> 2] = l.flags, j[s + 56 >> 2] = l.namelen;
      },
      doMsync(s, l, d, p, w) {
        if (!g.isFile(l.node.mode)) throw new g.ErrnoError(43);
        if (p & 2) return 0;
        var _ = We.slice(s, s + d);
        g.msync(l, _, w, d, p);
      },
      getStreamFromFD(s) {
        var l = g.getStreamChecked(s);
        return l;
      },
      varargs: void 0,
      getStr(s) {
        var l = it(s);
        return l;
      }
    };
    function mn(s, l, d) {
      wt.varargs = d;
      try {
        var p = wt.getStreamFromFD(s);
        switch (l) {
          case 0: {
            var w = Ht();
            if (w < 0) return -28;
            for (; g.streams[w]; ) w++;
            var _;
            return _ = g.dupStream(p, w), _.fd;
          }
          case 1:
          case 2:
            return 0;
          case 3:
            return p.flags;
          case 4: {
            var w = Ht();
            return p.flags |= w, 0;
          }
          case 12: {
            var w = jt(), R = 0;
            return J[w + R >> 1] = 2, 0;
          }
          case 13:
          case 14:
            return 0;
        }
        return -28;
      } catch (F) {
        if (typeof g > "u" || F.name !== "ErrnoError") throw F;
        return -F.errno;
      }
    }
    function sn(s, l, d) {
      wt.varargs = d;
      try {
        var p = wt.getStreamFromFD(s);
        switch (l) {
          case 21509:
            return p.tty ? 0 : -59;
          case 21505: {
            if (!p.tty) return -59;
            if (p.tty.ops.ioctl_tcgets) {
              var w = p.tty.ops.ioctl_tcgets(p), _ = jt();
              re[_ >> 2] = w.c_iflag || 0, re[_ + 4 >> 2] = w.c_oflag || 0, re[_ + 8 >> 2] = w.c_cflag || 0, re[_ + 12 >> 2] = w.c_lflag || 0;
              for (var R = 0; R < 32; R++) Le[_ + R + 17] = w.c_cc[R] || 0;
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
              for (var _ = jt(), F = re[_ >> 2], B = re[_ + 4 >> 2], oe = re[_ + 8 >> 2], xe = re[_ + 12 >> 2], Be = [], R = 0; R < 32; R++) Be.push(Le[_ + R + 17]);
              return p.tty.ops.ioctl_tcsets(p.tty, l, {
                c_iflag: F,
                c_oflag: B,
                c_cflag: oe,
                c_lflag: xe,
                c_cc: Be
              });
            }
            return 0;
          }
          case 21519: {
            if (!p.tty) return -59;
            var _ = jt();
            return re[_ >> 2] = 0, 0;
          }
          case 21520:
            return p.tty ? -28 : -59;
          case 21537:
          case 21531: {
            var _ = jt();
            return g.ioctl(p, l, _);
          }
          case 21523: {
            if (!p.tty) return -59;
            if (p.tty.ops.ioctl_tiocgwinsz) {
              var Ue = p.tty.ops.ioctl_tiocgwinsz(p.tty), _ = jt();
              J[_ >> 1] = Ue[0], J[_ + 2 >> 1] = Ue[1];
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
        if (typeof g > "u" || Ae.name !== "ErrnoError") throw Ae;
        return -Ae.errno;
      }
    }
    function Vn(s, l, d, p) {
      wt.varargs = p;
      try {
        l = wt.getStr(l), l = wt.calculateAt(s, l);
        var w = p ? Ht() : 0;
        return g.open(l, d, w).fd;
      } catch (_) {
        if (typeof g > "u" || _.name !== "ErrnoError") throw _;
        return -_.errno;
      }
    }
    var D = () => se("native code called abort()"), fe = (s) => {
      for (var l = ""; ; ) {
        var d = We[s++];
        if (!d) return l;
        l += String.fromCharCode(d);
      }
    }, qe = {}, Qe = {}, It = {}, Lt = class extends Error {
      constructor(l) {
        super(l), this.name = "BindingError";
      }
    }, Ye = (s) => {
      throw new Lt(s);
    };
    function Nt(s, l, d = {}) {
      var p = l.name;
      if (s || Ye(`type "${p}" must have a positive integer typeid pointer`), Qe.hasOwnProperty(s)) {
        if (d.ignoreDuplicateRegistrations) return;
        Ye(`Cannot register type '${p}' twice`);
      }
      if (Qe[s] = l, delete It[s], qe.hasOwnProperty(s)) {
        var w = qe[s];
        delete qe[s], w.forEach((_) => _());
      }
    }
    function kt(s, l, d = {}) {
      return Nt(s, l, d);
    }
    var Ut = (s, l, d) => {
      switch (l) {
        case 1:
          return d ? (p) => Le[p] : (p) => We[p];
        case 2:
          return d ? (p) => J[p >> 1] : (p) => ae[p >> 1];
        case 4:
          return d ? (p) => re[p >> 2] : (p) => j[p >> 2];
        case 8:
          return d ? (p) => Oe[p >> 3] : (p) => De[p >> 3];
        default:
          throw new TypeError(`invalid integer width (${l}): ${s}`);
      }
    }, Qt = (s) => {
      if (s === null) return "null";
      var l = typeof s;
      return l === "object" || l === "array" || l === "function" ? s.toString() : "" + s;
    }, zn = (s, l, d, p) => {
      if (l < d || l > p) throw new TypeError(`Passing a number "${Qt(l)}" from JS side to C/C++ side to an argument of type "${s}", which is outside the valid range [${d}, ${p}]!`);
    }, Pn = (s, l, d, p, w) => {
      l = fe(l);
      const _ = p === 0n;
      let R = (F) => F;
      if (_) {
        const F = d * 8;
        R = (B) => BigInt.asUintN(F, B), w = R(w);
      }
      kt(s, {
        name: l,
        fromWireType: R,
        toWireType: (F, B) => {
          if (typeof B == "number") B = BigInt(B);
          else if (typeof B != "bigint") throw new TypeError(`Cannot convert "${Qt(B)}" to ${l}`);
          return zn(l, B, p, w), B;
        },
        readValueFromPointer: Ut(l, d, !_),
        destructorFunction: null
      });
    }, Ln = (s, l, d, p) => {
      l = fe(l), kt(s, {
        name: l,
        fromWireType: function(w) {
          return !!w;
        },
        toWireType: function(w, _) {
          return _ ? d : p;
        },
        readValueFromPointer: function(w) {
          return this.fromWireType(We[w]);
        },
        destructorFunction: null
      });
    }, vr = (s) => ({
      count: s.count,
      deleteScheduled: s.deleteScheduled,
      preservePointerOnDelete: s.preservePointerOnDelete,
      ptr: s.ptr,
      ptrType: s.ptrType,
      smartPtr: s.smartPtr,
      smartPtrType: s.smartPtrType
    }), ut = (s) => {
      function l(d) {
        return d.$$.ptrType.registeredClass.name;
      }
      Ye(l(s) + " instance already deleted");
    }, Ge = false, Pt = (s) => {
    }, Cn = (s) => {
      s.smartPtr ? s.smartPtrType.rawDestructor(s.smartPtr) : s.ptrType.registeredClass.rawDestructor(s.ptr);
    }, kn = (s) => {
      s.count.value -= 1;
      var l = s.count.value === 0;
      l && Cn(s);
    }, Yr = (s, l, d) => {
      if (l === d) return s;
      if (d.baseClass === void 0) return null;
      var p = Yr(s, l, d.baseClass);
      return p === null ? null : d.downcast(p);
    }, Yn = {}, dr = {}, Vi = (s, l) => {
      for (l === void 0 && Ye("ptr should not be undefined"); s.baseClass; ) l = s.upcast(l), s = s.baseClass;
      return l;
    }, Mr = (s, l) => (l = Vi(s, l), dr[l]), Is = class extends Error {
      constructor(l) {
        super(l), this.name = "InternalError";
      }
    }, jr = (s) => {
      throw new Is(s);
    }, ui = (s, l) => {
      (!l.ptrType || !l.ptr) && jr("makeClassHandle requires ptr and ptrType");
      var d = !!l.smartPtrType, p = !!l.smartPtr;
      return d !== p && jr("Both smartPtrType and smartPtr must be specified"), l.count = {
        value: 1
      }, tr(Object.create(s, {
        $$: {
          value: l,
          writable: true
        }
      }));
    };
    function Ls(s) {
      var l = this.getPointee(s);
      if (!l) return this.destructor(s), null;
      var d = Mr(this.registeredClass, l);
      if (d !== void 0) {
        if (d.$$.count.value === 0) return d.$$.ptr = l, d.$$.smartPtr = s, d.clone();
        var p = d.clone();
        return this.destructor(s), p;
      }
      function w() {
        return this.isSmartPointer ? ui(this.registeredClass.instancePrototype, {
          ptrType: this.pointeeType,
          ptr: l,
          smartPtrType: this,
          smartPtr: s
        }) : ui(this.registeredClass.instancePrototype, {
          ptrType: this,
          ptr: s
        });
      }
      var _ = this.registeredClass.getActualType(l), R = Yn[_];
      if (!R) return w.call(this);
      var F;
      this.isConst ? F = R.constPointerType : F = R.pointerType;
      var B = Yr(l, this.registeredClass, F.registeredClass);
      return B === null ? w.call(this) : this.isSmartPointer ? ui(F.registeredClass.instancePrototype, {
        ptrType: F,
        ptr: B,
        smartPtrType: this,
        smartPtr: s
      }) : ui(F.registeredClass.instancePrototype, {
        ptrType: F,
        ptr: B
      });
    }
    var tr = (s) => globalThis.FinalizationRegistry ? (Ge = new FinalizationRegistry((l) => {
      console.warn(l.leakWarning), kn(l.$$);
    }), tr = (l) => {
      var d = l.$$, p = !!d.smartPtr;
      if (p) {
        var w = {
          $$: d
        }, _ = d.ptrType.registeredClass, R = new Error(`Embind found a leaked C++ instance ${_.name} <${Ve(d.ptr)}>.
We'll free it automatically in this case, but this functionality is not reliable across various environments.
Make sure to invoke .delete() manually once you're done with the instance instead.
Originally allocated`);
        "captureStackTrace" in Error && Error.captureStackTrace(R, Ls), w.leakWarning = R.stack.replace(/^Error: /, ""), Ge.register(l, w, l);
      }
      return l;
    }, Pt = (l) => Ge.unregister(l), tr(s)) : (tr = (l) => l, s), Ko = () => {
      let s = di.prototype;
      Object.assign(s, {
        isAliasOf(d) {
          if (!(this instanceof di) || !(d instanceof di)) return false;
          var p = this.$$.ptrType.registeredClass, w = this.$$.ptr;
          d.$$ = d.$$;
          for (var _ = d.$$.ptrType.registeredClass, R = d.$$.ptr; p.baseClass; ) w = p.upcast(w), p = p.baseClass;
          for (; _.baseClass; ) R = _.upcast(R), _ = _.baseClass;
          return p === _ && w === R;
        },
        clone() {
          if (this.$$.ptr || ut(this), this.$$.preservePointerOnDelete) return this.$$.count.value += 1, this;
          var d = tr(Object.create(Object.getPrototypeOf(this), {
            $$: {
              value: vr(this.$$)
            }
          }));
          return d.$$.count.value += 1, d.$$.deleteScheduled = false, d;
        },
        delete() {
          this.$$.ptr || ut(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && Ye("Object already scheduled for deletion"), Pt(this), kn(this.$$), this.$$.preservePointerOnDelete || (this.$$.smartPtr = void 0, this.$$.ptr = void 0);
        },
        isDeleted() {
          return !this.$$.ptr;
        },
        deleteLater() {
          return this.$$.ptr || ut(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && Ye("Object already scheduled for deletion"), this.$$.deleteScheduled = true, this;
        }
      });
      const l = Symbol.dispose;
      l && (s[l] = s.delete);
    };
    function di() {
    }
    var Os = (s, l) => Object.defineProperty(l, "name", {
      value: s
    }), dc = (s, l, d) => {
      if (s[l].overloadTable === void 0) {
        var p = s[l];
        s[l] = function(...w) {
          return s[l].overloadTable.hasOwnProperty(w.length) || Ye(`Function '${d}' called with an invalid number of arguments (${w.length}) - expects one of (${s[l].overloadTable})!`), s[l].overloadTable[w.length].apply(this, w);
        }, s[l].overloadTable = [], s[l].overloadTable[p.argCount] = p;
      }
    }, Yi = (s, l, d) => {
      n.hasOwnProperty(s) ? ((d === void 0 || n[s].overloadTable !== void 0 && n[s].overloadTable[d] !== void 0) && Ye(`Cannot register public name '${s}' twice`), dc(n, s, s), n[s].overloadTable.hasOwnProperty(d) && Ye(`Cannot register multiple overloads of a function with the same number of arguments (${d})!`), n[s].overloadTable[d] = l) : (n[s] = l, n[s].argCount = d);
    }, qf = 48, Vf = 57, Yf = (s) => {
      T(typeof s == "string"), s = s.replace(/[^a-zA-Z0-9_]/g, "$");
      var l = s.charCodeAt(0);
      return l >= qf && l <= Vf ? `_${s}` : s;
    };
    function jf(s, l, d, p, w, _, R, F) {
      this.name = s, this.constructor = l, this.instancePrototype = d, this.rawDestructor = p, this.baseClass = w, this.getActualType = _, this.upcast = R, this.downcast = F, this.pureVirtualFunctions = [];
    }
    var Fs = (s, l, d) => {
      for (; l !== d; ) l.upcast || Ye(`Expected null or instance of ${d.name}, got an instance of ${l.name}`), s = l.upcast(s), l = l.baseClass;
      return s;
    };
    function Gf(s, l) {
      if (l === null) return this.isReference && Ye(`null is not a valid ${this.name}`), 0;
      l.$$ || Ye(`Cannot pass "${Qt(l)}" as a ${this.name}`), l.$$.ptr || Ye(`Cannot pass deleted object as a pointer of type ${this.name}`);
      var d = l.$$.ptrType.registeredClass, p = Fs(l.$$.ptr, d, this.registeredClass);
      return p;
    }
    function Xf(s, l) {
      var d;
      if (l === null) return this.isReference && Ye(`null is not a valid ${this.name}`), this.isSmartPointer ? (d = this.rawConstructor(), s !== null && s.push(this.rawDestructor, d), d) : 0;
      (!l || !l.$$) && Ye(`Cannot pass "${Qt(l)}" as a ${this.name}`), l.$$.ptr || Ye(`Cannot pass deleted object as a pointer of type ${this.name}`), !this.isConst && l.$$.ptrType.isConst && Ye(`Cannot convert argument of type ${l.$$.smartPtrType ? l.$$.smartPtrType.name : l.$$.ptrType.name} to parameter type ${this.name}`);
      var p = l.$$.ptrType.registeredClass;
      if (d = Fs(l.$$.ptr, p, this.registeredClass), this.isSmartPointer) switch (l.$$.smartPtr === void 0 && Ye("Passing raw pointer to smart pointer is illegal"), this.sharingPolicy) {
        case 0:
          l.$$.smartPtrType === this ? d = l.$$.smartPtr : Ye(`Cannot convert argument of type ${l.$$.smartPtrType ? l.$$.smartPtrType.name : l.$$.ptrType.name} to parameter type ${this.name}`);
          break;
        case 1:
          d = l.$$.smartPtr;
          break;
        case 2:
          if (l.$$.smartPtrType === this) d = l.$$.smartPtr;
          else {
            var w = l.clone();
            d = this.rawShare(d, jn.toHandle(() => w.delete())), s !== null && s.push(this.rawDestructor, d);
          }
          break;
        default:
          Ye("Unsupported sharing policy");
      }
      return d;
    }
    function Kf(s, l) {
      if (l === null) return this.isReference && Ye(`null is not a valid ${this.name}`), 0;
      l.$$ || Ye(`Cannot pass "${Qt(l)}" as a ${this.name}`), l.$$.ptr || Ye(`Cannot pass deleted object as a pointer of type ${this.name}`), l.$$.ptrType.isConst && Ye(`Cannot convert argument of type ${l.$$.ptrType.name} to parameter type ${this.name}`);
      var d = l.$$.ptrType.registeredClass, p = Fs(l.$$.ptr, d, this.registeredClass);
      return p;
    }
    function Ds(s) {
      return this.fromWireType(j[s >> 2]);
    }
    var Jf = () => {
      Object.assign(Ns.prototype, {
        getPointee(s) {
          return this.rawGetPointee && (s = this.rawGetPointee(s)), s;
        },
        destructor(s) {
          var _a3;
          (_a3 = this.rawDestructor) == null ? void 0 : _a3.call(this, s);
        },
        readValueFromPointer: Ds,
        fromWireType: Ls
      });
    };
    function Ns(s, l, d, p, w, _, R, F, B, oe, xe) {
      this.name = s, this.registeredClass = l, this.isReference = d, this.isConst = p, this.isSmartPointer = w, this.pointeeType = _, this.sharingPolicy = R, this.rawGetPointee = F, this.rawConstructor = B, this.rawShare = oe, this.rawDestructor = xe, !w && l.baseClass === void 0 ? p ? (this.toWireType = Gf, this.destructorFunction = null) : (this.toWireType = Kf, this.destructorFunction = null) : this.toWireType = Xf;
    }
    var fc = (s, l, d) => {
      n.hasOwnProperty(s) || jr("Replacing nonexistent public symbol"), n[s].overloadTable !== void 0 && d !== void 0 ? n[s].overloadTable[d] = l : (n[s] = l, n[s].argCount = d);
    }, hc = [], Zf = (s) => {
      var l = hc[s];
      return l || (hc[s] = l = oa.get(s)), T(oa.get(s) == l, "JavaScript-side Wasm function table mirror is out of date!"), l;
    }, yr = (s, l, d = false) => {
      T(!d, "Async bindings are only supported with JSPI."), s = fe(s);
      function p() {
        var _ = Zf(l);
        return _;
      }
      var w = p();
      return typeof w != "function" && Ye(`unknown function pointer with signature ${s}: ${l}`), w;
    };
    class Qf extends Error {
    }
    var pc = (s) => {
      var l = xc(s), d = fe(l);
      return Cr(l), d;
    }, fi = (s, l) => {
      var d = [], p = {};
      function w(_) {
        if (!p[_] && !Qe[_]) {
          if (It[_]) {
            It[_].forEach(w);
            return;
          }
          d.push(_), p[_] = true;
        }
      }
      throw l.forEach(w), new Qf(`${s}: ` + d.map(pc).join([
        ", "
      ]));
    }, br = (s, l, d) => {
      s.forEach((F) => It[F] = l);
      function p(F) {
        var B = d(F);
        B.length !== s.length && jr("Mismatched type converter count");
        for (var oe = 0; oe < s.length; ++oe) kt(s[oe], B[oe]);
      }
      var w = new Array(l.length), _ = [], R = 0;
      for (let [F, B] of l.entries()) Qe.hasOwnProperty(B) ? w[F] = Qe[B] : (_.push(B), qe.hasOwnProperty(B) || (qe[B] = []), qe[B].push(() => {
        w[F] = Qe[B], ++R, R === _.length && p(w);
      }));
      _.length === 0 && p(w);
    }, eh = (s, l, d, p, w, _, R, F, B, oe, xe, Be, Ue) => {
      xe = fe(xe), _ = yr(w, _), F && (F = yr(R, F)), oe && (oe = yr(B, oe)), Ue = yr(Be, Ue);
      var Ae = Yf(xe);
      Yi(Ae, function() {
        fi(`Cannot construct ${xe} due to unbound types`, [
          p
        ]);
      }), br([
        s,
        l,
        d
      ], p ? [
        p
      ] : [], (Xe) => {
        var _a3;
        Xe = Xe[0];
        var ft, Mt;
        p ? (ft = Xe.registeredClass, Mt = ft.instancePrototype) : Mt = di.prototype;
        var _t = Os(xe, function(...pi) {
          if (Object.getPrototypeOf(this) !== Ot) throw new Lt(`Use 'new' to construct ${xe}`);
          if (Gt.constructor_body === void 0) throw new Lt(`${xe} has no accessible constructor`);
          var ji = Gt.constructor_body[pi.length];
          if (ji === void 0) throw new Lt(`Tried to invoke ctor of ${xe} with invalid number of parameters (${pi.length}) - expected (${Object.keys(Gt.constructor_body).toString()}) parameters instead!`);
          return ji.apply(this, pi);
        }), Ot = Object.create(Mt, {
          constructor: {
            value: _t
          }
        });
        _t.prototype = Ot;
        var Gt = new jf(xe, _t, Ot, Ue, ft, _, F, oe);
        Gt.baseClass && ((_a3 = Gt.baseClass).__derivedClasses ?? (_a3.__derivedClasses = []), Gt.baseClass.__derivedClasses.push(Gt));
        var gn = new Ns(xe, Gt, true, false, false), On = new Ns(xe + "*", Gt, false, false, false), Jt = new Ns(xe + " const*", Gt, false, true, false);
        return Yn[s] = {
          pointerType: On,
          constPointerType: Jt
        }, fc(Ae, _t), [
          gn,
          On,
          Jt
        ];
      });
    }, Jo = (s, l) => {
      for (var d = [], p = 0; p < s; p++) d.push(j[l + p * 4 >> 2]);
      return d;
    }, Zo = (s) => {
      for (; s.length; ) {
        var l = s.pop(), d = s.pop();
        d(l);
      }
    };
    function mc(s) {
      for (var l = 1; l < s.length; ++l) if (s[l] !== null && s[l].destructorFunction === void 0) return true;
      return false;
    }
    function th(s, l, d, p, w) {
      if (s < l || s > d) {
        var _ = l == d ? l : `${l} to ${d}`;
        w(`function ${p} called with ${s} arguments, expected ${_}`);
      }
    }
    function nh(s, l, d, p) {
      var w = mc(s), _ = s.length - 2, R = [], F = [
        "fn"
      ];
      l && F.push("thisWired");
      for (var B = 0; B < _; ++B) R.push(`arg${B}`), F.push(`arg${B}Wired`);
      R = R.join(","), F = F.join(",");
      var oe = `return function (${R}) {
`;
      oe += `checkArgCount(arguments.length, minArgs, maxArgs, humanName, throwBindingError);
`, w && (oe += `var destructors = [];
`);
      var xe = w ? "destructors" : "null", Be = [
        "humanName",
        "throwBindingError",
        "invoker",
        "fn",
        "runDestructors",
        "fromRetWire",
        "toClassParamWire"
      ];
      l && (oe += `var thisWired = toClassParamWire(${xe}, this);
`);
      for (var B = 0; B < _; ++B) {
        var Ue = `toArg${B}Wire`;
        oe += `var arg${B}Wired = ${Ue}(${xe}, arg${B});
`, Be.push(Ue);
      }
      if (oe += (d || p ? "var rv = " : "") + `invoker(${F});
`, w) oe += `runDestructors(destructors);
`;
      else for (var B = l ? 1 : 2; B < s.length; ++B) {
        var Ae = B === 1 ? "thisWired" : "arg" + (B - 2) + "Wired";
        s[B].destructorFunction !== null && (oe += `${Ae}_dtor(${Ae});
`, Be.push(`${Ae}_dtor`));
      }
      return d && (oe += `var ret = fromRetWire(rv);
return ret;
`), oe += `}
`, Be.push("checkArgCount", "minArgs", "maxArgs"), oe = `if (arguments.length !== ${Be.length}){ throw new Error(humanName + "Expected ${Be.length} closure arguments " + arguments.length + " given."); }
${oe}`, new Function(Be, oe);
    }
    function rh(s) {
      for (var l = s.length - 2, d = s.length - 1; d >= 2 && s[d].optional; --d) l--;
      return l;
    }
    function Qo(s, l, d, p, w, _) {
      var R = l.length;
      R < 2 && Ye("argTypes array size mismatch! Must at least get return value and 'this' types!"), T(!_, "Async bindings are only supported with JSPI.");
      for (var F = l[1] !== null && d !== null, B = mc(l), oe = !l[0].isVoid, xe = R - 2, Be = rh(l), Ue = l[0], Ae = l[1], Xe = [
        s,
        Ye,
        p,
        w,
        Zo,
        Ue.fromWireType.bind(Ue),
        Ae == null ? void 0 : Ae.toWireType.bind(Ae)
      ], ft = 2; ft < R; ++ft) {
        var Mt = l[ft];
        Xe.push(Mt.toWireType.bind(Mt));
      }
      if (!B) for (var ft = F ? 1 : 2; ft < l.length; ++ft) l[ft].destructorFunction !== null && Xe.push(l[ft].destructorFunction);
      Xe.push(th, Be, xe);
      var Ot = nh(l, F, oe, _)(...Xe);
      return Os(s, Ot);
    }
    var ih = (s, l, d, p, w, _) => {
      T(l > 0);
      var R = Jo(l, d);
      w = yr(p, w), br([], [
        s
      ], (F) => {
        F = F[0];
        var B = `constructor ${F.name}`;
        if (F.registeredClass.constructor_body === void 0 && (F.registeredClass.constructor_body = []), F.registeredClass.constructor_body[l - 1] !== void 0) throw new Lt(`Cannot register multiple constructors with identical number of parameters (${l - 1}) for class '${F.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);
        return F.registeredClass.constructor_body[l - 1] = () => {
          fi(`Cannot construct ${F.name} due to unbound types`, R);
        }, br([], R, (oe) => (oe.splice(1, 0, null), F.registeredClass.constructor_body[l - 1] = Qo(B, oe, null, w, _), [])), [];
      });
    }, gc = (s) => {
      s = s.trim();
      const l = s.indexOf("(");
      return l === -1 ? s : (T(s.endsWith(")"), "Parentheses for argument names should match."), s.slice(0, l));
    }, sh = (s, l, d, p, w, _, R, F, B, oe) => {
      var xe = Jo(d, p);
      l = fe(l), l = gc(l), _ = yr(w, _, B), br([], [
        s
      ], (Be) => {
        Be = Be[0];
        var Ue = `${Be.name}.${l}`;
        l.startsWith("@@") && (l = Symbol[l.substring(2)]), F && Be.registeredClass.pureVirtualFunctions.push(l);
        function Ae() {
          fi(`Cannot call ${Ue} due to unbound types`, xe);
        }
        var Xe = Be.registeredClass.instancePrototype, ft = Xe[l];
        return ft === void 0 || ft.overloadTable === void 0 && ft.className !== Be.name && ft.argCount === d - 2 ? (Ae.argCount = d - 2, Ae.className = Be.name, Xe[l] = Ae) : (dc(Xe, l, Ue), Xe[l].overloadTable[d - 2] = Ae), br([], xe, (Mt) => {
          var _t = Qo(Ue, Mt, Be, _, R, B);
          return Xe[l].overloadTable === void 0 ? (_t.argCount = d - 2, Xe[l] = _t) : Xe[l].overloadTable[d - 2] = _t, [];
        }), [];
      });
    }, vc = (s, l, d) => (s instanceof Object || Ye(`${d} with invalid "this": ${s}`), s instanceof l.registeredClass.constructor || Ye(`${d} incompatible with "this" of type ${s.constructor.name}`), s.$$.ptr || Ye(`cannot call emscripten binding method ${d} on deleted object`), Fs(s.$$.ptr, s.$$.ptrType.registeredClass, l.registeredClass)), oh = (s, l, d, p, w, _, R, F, B, oe) => {
      l = fe(l), w = yr(p, w), br([], [
        s
      ], (xe) => {
        xe = xe[0];
        var Be = `${xe.name}.${l}`, Ue = {
          get() {
            fi(`Cannot access ${Be} due to unbound types`, [
              d,
              R
            ]);
          },
          enumerable: true,
          configurable: true
        };
        return B ? Ue.set = () => fi(`Cannot access ${Be} due to unbound types`, [
          d,
          R
        ]) : Ue.set = (Ae) => Ye(Be + " is a read-only property"), Object.defineProperty(xe.registeredClass.instancePrototype, l, Ue), br([], B ? [
          d,
          R
        ] : [
          d
        ], (Ae) => {
          var Xe = Ae[0], ft = {
            get() {
              var _t = vc(this, xe, Be + " getter");
              return Xe.fromWireType(w(_, _t));
            },
            enumerable: true
          };
          if (B) {
            B = yr(F, B);
            var Mt = Ae[1];
            ft.set = function(_t) {
              var Ot = vc(this, xe, Be + " setter"), Gt = [];
              B(oe, Ot, Mt.toWireType(Gt, _t)), Zo(Gt);
            };
          }
          return Object.defineProperty(xe.registeredClass.instancePrototype, l, ft), [];
        }), [];
      });
    }, ah = (s, l, d) => {
      s = fe(s), br([], [
        l
      ], (p) => (p = p[0], n[s] = p.fromWireType(d), []));
    }, yc = [], nr = [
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
    ], ea = (s) => {
      s > 9 && --nr[s + 1] === 0 && (T(nr[s] !== void 0, "Decref for unallocated handle."), nr[s], nr[s] = void 0, yc.push(s));
    }, jn = {
      toValue: (s) => (s || Ye(`Cannot use deleted val. handle = ${s}`), T(s === 2 || nr[s] !== void 0 && s % 2 === 0, `invalid handle: ${s}`), nr[s]),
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
            const l = yc.pop() || nr.length;
            return nr[l] = s, nr[l + 1] = 1, l;
          }
        }
      }
    }, lh = {
      name: "emscripten::val",
      fromWireType: (s) => {
        var l = jn.toValue(s);
        return ea(s), l;
      },
      toWireType: (s, l) => jn.toHandle(l),
      readValueFromPointer: Ds,
      destructorFunction: null
    }, ch = (s) => kt(s, lh), ta = (s, l, d) => {
      switch (l) {
        case 1:
          return d ? function(p) {
            return this.fromWireType(Le[p]);
          } : function(p) {
            return this.fromWireType(We[p]);
          };
        case 2:
          return d ? function(p) {
            return this.fromWireType(J[p >> 1]);
          } : function(p) {
            return this.fromWireType(ae[p >> 1]);
          };
        case 4:
          return d ? function(p) {
            return this.fromWireType(re[p >> 2]);
          } : function(p) {
            return this.fromWireType(j[p >> 2]);
          };
        default:
          throw new TypeError(`invalid integer width (${l}): ${s}`);
      }
    };
    function uh(s) {
      return s === 0 ? "object" : s === 1 ? "number" : "string";
    }
    var dh = (s, l, d, p, w) => {
      l = fe(l);
      const _ = uh(w);
      switch (_) {
        case "object": {
          let oe = function() {
          };
          oe.values = {}, kt(s, {
            name: l,
            constructor: oe,
            valueType: _,
            fromWireType: function(xe) {
              return this.constructor.values[xe];
            },
            toWireType: (xe, Be) => Be.value,
            readValueFromPointer: ta(l, d, p),
            destructorFunction: null
          }), Yi(l, oe);
          break;
        }
        case "number": {
          var R = {};
          kt(s, {
            name: l,
            keysMap: R,
            valueType: _,
            fromWireType: (oe) => oe,
            toWireType: (oe, xe) => xe,
            readValueFromPointer: ta(l, d, p),
            destructorFunction: null
          }), Yi(l, R), delete n[l].argCount;
          break;
        }
        case "string": {
          var F = {}, B = {}, R = {};
          kt(s, {
            name: l,
            valuesMap: F,
            reverseMap: B,
            keysMap: R,
            valueType: _,
            fromWireType: function(xe) {
              return this.reverseMap[xe];
            },
            toWireType: function(xe, Be) {
              return this.valuesMap[Be];
            },
            readValueFromPointer: ta(l, d, p),
            destructorFunction: null
          }), Yi(l, R), delete n[l].argCount;
          break;
        }
      }
    }, bc = (s, l) => {
      var d = Qe[s];
      return d === void 0 && Ye(`${l} has unknown type ${pc(s)}`), d;
    }, fh = (s, l, d) => {
      var p = bc(s, "enum");
      switch (l = fe(l), p.valueType) {
        case "object": {
          var w = p.constructor, _ = Object.create(p.constructor.prototype, {
            value: {
              value: d
            },
            constructor: {
              value: Os(`${p.name}_${l}`, function() {
              })
            }
          });
          w.values[d] = _, w[l] = _;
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
    }, hh = (s, l) => {
      switch (l) {
        case 4:
          return function(d) {
            return this.fromWireType(lt[d >> 2]);
          };
        case 8:
          return function(d) {
            return this.fromWireType(G[d >> 3]);
          };
        default:
          throw new TypeError(`invalid float width (${l}): ${s}`);
      }
    }, ph = (s, l, d) => {
      l = fe(l), kt(s, {
        name: l,
        fromWireType: (p) => p,
        toWireType: (p, w) => {
          if (typeof w != "number" && typeof w != "boolean") throw new TypeError(`Cannot convert ${Qt(w)} to ${l}`);
          return w;
        },
        readValueFromPointer: hh(l, d),
        destructorFunction: null
      });
    }, mh = (s, l, d, p, w, _, R, F) => {
      var B = Jo(l, d);
      s = fe(s), s = gc(s), w = yr(p, w, R), Yi(s, function() {
        fi(`Cannot call ${s} due to unbound types`, B);
      }, l - 1), br([], B, (oe) => {
        var xe = [
          oe[0],
          null
        ].concat(oe.slice(1));
        return fc(s, Qo(s, xe, null, w, _, R), l - 1), [];
      });
    }, gh = (s, l, d, p, w) => {
      l = fe(l);
      const _ = p === 0;
      let R = (B) => B;
      if (_) {
        var F = 32 - 8 * d;
        R = (B) => B << F >>> F, w = R(w);
      }
      kt(s, {
        name: l,
        fromWireType: R,
        toWireType: (B, oe) => {
          if (typeof oe != "number" && typeof oe != "boolean") throw new TypeError(`Cannot convert "${Qt(oe)}" to ${l}`);
          return zn(l, oe, p, w), oe;
        },
        readValueFromPointer: Ut(l, d, p !== 0),
        destructorFunction: null
      });
    }, vh = (s, l, d) => {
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
      function _(R) {
        var F = j[R >> 2], B = j[R + 4 >> 2];
        return new w(Le.buffer, B, F);
      }
      d = fe(d), kt(s, {
        name: d,
        fromWireType: _,
        readValueFromPointer: _
      }, {
        ignoreDuplicateRegistrations: true
      });
    }, yh = (s, l, d) => (T(typeof d == "number", "stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), Sn(s, We, l, d)), bh = (s, l) => {
      l = fe(l), kt(s, {
        name: l,
        fromWireType(d) {
          var p = j[d >> 2], w = d + 4, _;
          return _ = it(w, p, true), Cr(d), _;
        },
        toWireType(d, p) {
          p instanceof ArrayBuffer && (p = new Uint8Array(p));
          var w, _ = typeof p == "string";
          _ || ArrayBuffer.isView(p) && p.BYTES_PER_ELEMENT == 1 || Ye("Cannot pass non-string to std::string"), _ ? w = Zt(p) : w = p.length;
          var R = ra(4 + w + 1), F = R + 4;
          return j[R >> 2] = w, _ ? yh(p, F, w + 1) : We.set(p, F), d !== null && d.push(Cr, R), R;
        },
        readValueFromPointer: Ds,
        destructorFunction(d) {
          Cr(d);
        }
      });
    }, wc = globalThis.TextDecoder ? new TextDecoder("utf-16le") : void 0, wh = (s, l, d) => {
      T(s % 2 == 0, "Pointer passed to UTF16ToString must be aligned to two bytes!");
      var p = s >> 1, w = Me(ae, p, l / 2, d);
      if (w - p > 16 && wc) return wc.decode(ae.subarray(p, w));
      for (var _ = "", R = p; R < w; ++R) {
        var F = ae[R];
        _ += String.fromCharCode(F);
      }
      return _;
    }, kh = (s, l, d) => {
      if (T(l % 2 == 0, "Pointer passed to stringToUTF16 must be aligned to two bytes!"), T(typeof d == "number", "stringToUTF16(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), d ?? (d = 2147483647), d < 2) return 0;
      d -= 2;
      for (var p = l, w = d < s.length * 2 ? d / 2 : s.length, _ = 0; _ < w; ++_) {
        var R = s.charCodeAt(_);
        J[l >> 1] = R, l += 2;
      }
      return J[l >> 1] = 0, l - p;
    }, _h = (s) => s.length * 2, Sh = (s, l, d) => {
      T(s % 4 == 0, "Pointer passed to UTF32ToString must be aligned to four bytes!");
      for (var p = "", w = s >> 2, _ = 0; !(_ >= l / 4); _++) {
        var R = j[w + _];
        if (!R && !d) break;
        p += String.fromCodePoint(R);
      }
      return p;
    }, xh = (s, l, d) => {
      if (T(l % 4 == 0, "Pointer passed to stringToUTF32 must be aligned to four bytes!"), T(typeof d == "number", "stringToUTF32(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), d ?? (d = 2147483647), d < 4) return 0;
      for (var p = l, w = p + d - 4, _ = 0; _ < s.length; ++_) {
        var R = s.codePointAt(_);
        if (R > 65535 && _++, re[l >> 2] = R, l += 4, l + 4 > w) break;
      }
      return re[l >> 2] = 0, l - p;
    }, Th = (s) => {
      for (var l = 0, d = 0; d < s.length; ++d) {
        var p = s.codePointAt(d);
        p > 65535 && d++, l += 4;
      }
      return l;
    }, Eh = (s, l, d) => {
      d = fe(d);
      var p, w, _;
      l === 2 ? (p = wh, w = kh, _ = _h) : (T(l === 4, "only 2-byte and 4-byte strings are currently supported"), p = Sh, w = xh, _ = Th), kt(s, {
        name: d,
        fromWireType: (R) => {
          var F = j[R >> 2], B = p(R + 4, F * l, true);
          return Cr(R), B;
        },
        toWireType: (R, F) => {
          typeof F != "string" && Ye(`Cannot pass non-string to C++ string type ${d}`);
          var B = _(F), oe = ra(4 + B + l);
          return j[oe >> 2] = B / l, w(F, oe + 4, B + l), R !== null && R.push(Cr, oe), oe;
        },
        readValueFromPointer: Ds,
        destructorFunction(R) {
          Cr(R);
        }
      });
    }, Ah = (s, l) => {
      l = fe(l), kt(s, {
        isVoid: true,
        name: l,
        fromWireType: () => {
        },
        toWireType: (d, p) => {
        }
      });
    }, na = [], Ph = (s) => {
      var l = na.length;
      return na.push(s), l;
    }, Mh = (s, l) => {
      for (var d = new Array(s), p = 0; p < s; ++p) d[p] = bc(j[l + p * 4 >> 2], `parameter ${p}`);
      return d;
    }, Ch = (s, l, d) => {
      var p = [], w = s(p, d);
      return p.length && (j[l >> 2] = jn.toHandle(p)), w;
    }, Rh = {}, kc = (s) => {
      var l = Rh[s];
      return l === void 0 ? fe(s) : l;
    }, Ih = (s, l, d) => {
      var p = 8, [w, ..._] = Mh(s, l), R = w.toWireType.bind(w), F = _.map((Ae) => Ae.readValueFromPointer.bind(Ae));
      s--;
      var B = {
        toValue: jn.toValue
      }, oe = F.map((Ae, Xe) => {
        var ft = `argFromPtr${Xe}`;
        return B[ft] = Ae, `${ft}(args${Xe ? "+" + Xe * p : ""})`;
      }), xe;
      switch (d) {
        case 0:
          xe = "toValue(handle)";
          break;
        case 2:
          xe = "new (toValue(handle))";
          break;
        case 3:
          xe = "";
          break;
        case 1:
          B.getStringOrSymbol = kc, xe = "toValue(handle)[getStringOrSymbol(methodName)]";
          break;
      }
      xe += `(${oe})`, w.isVoid || (B.toReturnWire = R, B.emval_returnValue = Ch, xe = `return emval_returnValue(toReturnWire, destructorsRef, ${xe})`), xe = `return function (handle, methodName, destructorsRef, args) {
${xe}
}`;
      var Be = new Function(Object.keys(B), xe)(...Object.values(B)), Ue = `methodCaller<(${_.map((Ae) => Ae.name)}) => ${w.name}>`;
      return Ph(Os(Ue, Be));
    }, Lh = (s) => {
      s > 9 && (nr[s + 1] += 1);
    }, Oh = (s, l, d, p, w) => na[s](l, d, p, w), Fh = () => jn.toHandle([]), Dh = (s) => jn.toHandle(kc(s)), Nh = () => jn.toHandle({}), Uh = (s) => {
      var l = jn.toValue(s);
      Zo(l), ea(s);
    }, Bh = (s, l, d) => {
      s = jn.toValue(s), l = jn.toValue(l), d = jn.toValue(d), s[l] = d;
    }, $h = () => Date.now(), Wh = () => 2147483648, zh = (s, l) => (T(l, "alignment argument is required"), Math.ceil(s / l) * l), Hh = (s) => {
      var l = Us.buffer.byteLength, d = (s - l + 65535) / 65536 | 0;
      try {
        return Us.grow(d), de(), 1;
      } catch (p) {
        C(`growMemory: Attempted to grow heap from ${l} bytes to ${s} bytes, but got error: ${p}`);
      }
    }, qh = (s) => {
      var l = We.length;
      s >>>= 0, T(s > l);
      var d = Wh();
      if (s > d) return C(`Cannot enlarge memory, requested ${s} bytes, but the limit is ${d} bytes!`), false;
      for (var p = 1; p <= 4; p *= 2) {
        var w = l * (1 + 0.2 / p);
        w = Math.min(w, s + 100663296);
        var _ = Math.min(d, zh(Math.max(s, w), 65536)), R = Hh(_);
        if (R) return true;
      }
      return C(`Failed to grow the heap from ${l} bytes to ${_} bytes, not enough memory!`), false;
    }, _c = 0, Sc = () => ze || _c > 0, Vh = (s) => {
      var _a3;
      Sc() || ((_a3 = n.onExit) == null ? void 0 : _a3.call(n, s), N = true), f(s, new U(s));
    }, Yh = (s, l) => {
      if (fp(), Sc() && !l) {
        var d = `program exited (with status: ${s}), but keepRuntimeAlive() is set (counter=${_c}) due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)`;
        ge == null ? void 0 : ge(d), C(d);
      }
      Vh(s);
    }, jh = Yh;
    function Gh(s) {
      try {
        var l = wt.getStreamFromFD(s);
        return g.close(l), 0;
      } catch (d) {
        if (typeof g > "u" || d.name !== "ErrnoError") throw d;
        return d.errno;
      }
    }
    var Xh = (s, l, d, p) => {
      for (var w = 0, _ = 0; _ < d; _++) {
        var R = j[l >> 2], F = j[l + 4 >> 2];
        l += 8;
        var B = g.read(s, Le, R, F, p);
        if (B < 0) return -1;
        if (w += B, B < F) break;
      }
      return w;
    };
    function Kh(s, l, d, p) {
      try {
        var w = wt.getStreamFromFD(s), _ = Xh(w, l, d);
        return j[p >> 2] = _, 0;
      } catch (R) {
        if (typeof g > "u" || R.name !== "ErrnoError") throw R;
        return R.errno;
      }
    }
    var Jh = 9007199254740992, Zh = -9007199254740992, Qh = (s) => s < Zh || s > Jh ? NaN : Number(s);
    function ep(s, l, d, p) {
      l = Qh(l);
      try {
        if (isNaN(l)) return 61;
        var w = wt.getStreamFromFD(s);
        return g.llseek(w, l, d), Oe[p >> 3] = BigInt(w.position), w.getdents && l === 0 && d === 0 && (w.getdents = null), 0;
      } catch (_) {
        if (typeof g > "u" || _.name !== "ErrnoError") throw _;
        return _.errno;
      }
    }
    var tp = (s, l, d, p) => {
      for (var w = 0, _ = 0; _ < d; _++) {
        var R = j[l >> 2], F = j[l + 4 >> 2];
        l += 8;
        var B = g.write(s, Le, R, F, p);
        if (B < 0) return -1;
        if (w += B, B < F) break;
      }
      return w;
    };
    function np(s, l, d, p) {
      try {
        var w = wt.getStreamFromFD(s), _ = tp(w, l, d);
        return j[p >> 2] = _, 0;
      } catch (R) {
        if (typeof g > "u" || R.name !== "ErrnoError") throw R;
        return R.errno;
      }
    }
    var rp = (...s) => g.createPath(...s), ip = (...s) => g.unlink(...s), sp = (...s) => g.createLazyFile(...s), op = (...s) => g.createDevice(...s);
    g.createPreloadedFile = An, g.preloadFile = At, g.staticInit(), Ko(), Jf(), T(nr.length === 5 * 2);
    {
      if (n.noExitRuntime && (ze = n.noExitRuntime), n.preloadPlugins && (bt = n.preloadPlugins), n.print && (E = n.print), n.printErr && (C = n.printErr), n.wasmBinary && (A = n.wasmBinary), cp(), n.arguments && n.arguments, n.thisProgram && n.thisProgram, T(typeof n.memoryInitializerPrefixURL > "u", "Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead"), T(typeof n.pthreadMainPrefixURL > "u", "Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead"), T(typeof n.cdInitializerPrefixURL > "u", "Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead"), T(typeof n.filePackagePrefixURL > "u", "Module.filePackagePrefixURL option was removed, use Module.locateFile instead"), T(typeof n.read > "u", "Module.read option was removed"), T(typeof n.readAsync > "u", "Module.readAsync option was removed (modify readAsync in JS)"), T(typeof n.readBinary > "u", "Module.readBinary option was removed (modify readBinary in JS)"), T(typeof n.setWindowTitle > "u", "Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)"), T(typeof n.TOTAL_MEMORY > "u", "Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY"), T(typeof n.ENVIRONMENT > "u", "Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)"), T(typeof n.STACK_SIZE > "u", "STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time"), T(typeof n.wasmMemory > "u", "Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally"), T(typeof n.INITIAL_MEMORY > "u", "Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically"), n.preInit) for (typeof n.preInit == "function" && (n.preInit = [
        n.preInit
      ]); n.preInit.length > 0; ) n.preInit.shift()();
      W("preInit");
    }
    n.addRunDependency = yt, n.removeRunDependency = je, n.FS_preloadFile = At, n.FS_unlink = ip, n.FS_createPath = rp, n.FS_createDevice = op, n.FS = g, n.FS_createDataFile = ci, n.FS_createLazyFile = sp;
    var ap = [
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
    ap.forEach(ne);
    var lp = [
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
    lp.forEach(ce);
    function cp() {
      ye("fetchSettings"), ye("logReadFiles"), ye("loadSplitModule"), ye("onMalloc"), ye("onRealloc"), ye("onFree"), ye("onSbrkGrow");
    }
    var xc = ue("___getTypeName"), ra = ue("_malloc"), Cr = ue("_free"), ia = ue("_fflush"), sa = ue("_emscripten_stack_get_end"), Tc = ue("_strerror"), Ec = ue("_emscripten_stack_init"), Us = ue("wasmMemory"), oa = ue("wasmTable");
    function up(s) {
      T(typeof s.__getTypeName < "u", "missing Wasm export: __getTypeName"), T(typeof s.malloc < "u", "missing Wasm export: malloc"), T(typeof s.free < "u", "missing Wasm export: free"), T(typeof s.fflush < "u", "missing Wasm export: fflush"), T(typeof s.emscripten_stack_get_end < "u", "missing Wasm export: emscripten_stack_get_end"), T(typeof s.emscripten_stack_get_base < "u", "missing Wasm export: emscripten_stack_get_base"), T(typeof s.strerror < "u", "missing Wasm export: strerror"), T(typeof s.emscripten_stack_init < "u", "missing Wasm export: emscripten_stack_init"), T(typeof s.emscripten_stack_get_free < "u", "missing Wasm export: emscripten_stack_get_free"), T(typeof s._emscripten_stack_restore < "u", "missing Wasm export: _emscripten_stack_restore"), T(typeof s._emscripten_stack_alloc < "u", "missing Wasm export: _emscripten_stack_alloc"), T(typeof s.emscripten_stack_get_current < "u", "missing Wasm export: emscripten_stack_get_current"), T(typeof s.memory < "u", "missing Wasm export: memory"), T(typeof s.__indirect_function_table < "u", "missing Wasm export: __indirect_function_table"), xc = q("__getTypeName", 1), ra = q("malloc", 1), Cr = q("free", 1), ia = q("fflush", 1), sa = s.emscripten_stack_get_end, s.emscripten_stack_get_base, Tc = q("strerror", 1), Ec = s.emscripten_stack_init, s.emscripten_stack_get_free, s._emscripten_stack_restore, s._emscripten_stack_alloc, s.emscripten_stack_get_current, Us = n.wasmMemory = s.memory, oa = s.__indirect_function_table;
    }
    var Ac = {
      __assert_fail: Xt,
      __cxa_throw: Kt,
      __syscall_fcntl64: mn,
      __syscall_ioctl: sn,
      __syscall_openat: Vn,
      _abort_js: D,
      _embind_register_bigint: Pn,
      _embind_register_bool: Ln,
      _embind_register_class: eh,
      _embind_register_class_constructor: ih,
      _embind_register_class_function: sh,
      _embind_register_class_property: oh,
      _embind_register_constant: ah,
      _embind_register_emval: ch,
      _embind_register_enum: dh,
      _embind_register_enum_value: fh,
      _embind_register_float: ph,
      _embind_register_function: mh,
      _embind_register_integer: gh,
      _embind_register_memory_view: vh,
      _embind_register_std_string: bh,
      _embind_register_std_wstring: Eh,
      _embind_register_void: Ah,
      _emval_create_invoker: Ih,
      _emval_decref: ea,
      _emval_incref: Lh,
      _emval_invoke: Oh,
      _emval_new_array: Fh,
      _emval_new_cstring: Dh,
      _emval_new_object: Nh,
      _emval_run_destructors: Uh,
      _emval_set_property: Bh,
      emscripten_date_now: $h,
      emscripten_resize_heap: qh,
      exit: jh,
      fd_close: Gh,
      fd_read: Kh,
      fd_seek: ep,
      fd_write: np
    }, Pc;
    function dp() {
      Ec(), O();
    }
    function aa() {
      if (ie > 0) {
        Fe = aa;
        return;
      }
      if (dp(), ve(), ie > 0) {
        Fe = aa;
        return;
      }
      function s() {
        var _a3;
        T(!Pc), Pc = true, n.calledRun = true, !N && (Ce(), Re == null ? void 0 : Re(n), (_a3 = n.onRuntimeInitialized) == null ? void 0 : _a3.call(n), W("onRuntimeInitialized"), T(!n._main, 'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]'), pe());
      }
      n.setStatus ? (n.setStatus("Running..."), setTimeout(() => {
        setTimeout(() => n.setStatus(""), 1), s();
      }, 1)) : s(), z();
    }
    function fp() {
      var _a3;
      var s = E, l = C, d = false;
      E = C = (B) => {
        d = true;
      };
      try {
        ia(0);
        for (var p of [
          "stdout",
          "stderr"
        ]) {
          var w = g.analyzePath("/dev/" + p);
          if (!w) return;
          var _ = w.object, R = _.rdev, F = wn.ttys[R];
          ((_a3 = F == null ? void 0 : F.output) == null ? void 0 : _a3.length) && (d = true);
        }
      } catch {
      }
      E = s, C = l, d && ct("stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.");
    }
    var hi;
    hi = await Q(), aa(), _e ? e = n : e = new Promise((s, l) => {
      Re = s, ge = l;
    });
    for (const s of Object.keys(n)) s in t || Object.defineProperty(t, s, {
      configurable: true,
      get() {
        se(`Access to module property ('${s}') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.`);
      }
    });
    return e;
  }
  let Ws = null;
  function $p() {
    return Ws || (Ws = Bp({
      print: (t) => console.log("micropolisengine:", t),
      printErr: (t) => console.error("micropolisengine: ERROR:", t),
      setStatus: (t) => console.log("micropolisengine: status:", t),
      locateFile: (t) => t.startsWith("/") ? t : `/${t}`,
      onRuntimeInitialized: () => console.log("micropolisengine: runtime initialized")
    }), Ws);
  }
  function Vu(t) {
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
  function Lc(t, e) {
    const n = Vu(t);
    if (!n) return null;
    const r = e.getMapAddress() / 2, i = r + e.getMapSize() / 2, a = n.subarray(r, i), c = e.getMopAddress() / 2, u = c + e.getMopSize() / 2, h = n.subarray(c, u);
    return {
      mapData: a,
      mopData: h
    };
  }
  let wr = null, Fn = null;
  const pa = "__MICROPOLIS_SINGLETON__";
  function Ol() {
    const t = globalThis;
    return t[pa] || (t[pa] = {
      simulator: null,
      engine: null,
      viewCount: 0
    }), t[pa];
  }
  async function Wp() {
    const t = Ol();
    return t.engine ? (wr = t.engine, wr) : wr ? (t.engine = wr, wr) : (wr = await $p(), t.engine = wr, wr);
  }
  class zp {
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
      __publicField(this, "speed", Bi(Fo));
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
      if (this.disposed = false, this.micropolisengine = await Wp(), this.micropolisengine === null) {
        console.warn("MicropolisSimulator: error loading engine module.");
        return;
      }
      if (this.micropolis = new wr.Micropolis(), this.micropolis === null) {
        console.warn("MicropolisSimulator: error creating Micropolis instance.");
        return;
      }
      e ? (this.callback = new this.micropolisengine.JSCallback(e), this.micropolis.setCallback(this.callback, this)) : this.callback = null, this.render = n || (() => {
      });
      const r = Lc(this.micropolisengine, this.micropolis);
      r ? (this.mapData = r.mapData, this.mopData = r.mopData) : console.warn("MicropolisSimulator: HEAPU16 view unavailable; mapData/mopData left null"), this.micropolis.init(), this.isInitialized = true;
    }
    syncMapViews() {
      if (!this.micropolisengine || !this.micropolis) return false;
      const e = Lc(this.micropolisengine, this.micropolis);
      return e ? (this.mapData = e.mapData, this.mopData = e.mopData, true) : false;
    }
    fillMopTiles(e) {
      if (this.mopData) for (let n = 0; n < this.mopData.length; n++) this.mopData[n] = e;
    }
    rotateMapTiles(e) {
      if (!this.mapData || !this.micropolisengine) return;
      const n = 1023, r = this.micropolisengine.WORLD_W * this.micropolisengine.WORLD_H;
      for (let i = 0; i < this.mapData.length; i++) {
        let a = this.mapData[i], c = a & n;
        c += e + 10 * r, c %= r, a = a & ~n | c & n, this.mapData[i] = a;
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
  async function Hp(t, e) {
    const n = Ol();
    if (n.simulator && (Fn = n.simulator), Fn ? Fn.registerRenderCallback(e || (() => {
    })) : (Fn = new zp(), await Fn.initialize(t, e), Fn.registerRenderCallback(e || (() => {
    })), Fn.loadDefaultCityOnce(), Fn.micropolis.enableDisasters = true, Fn.setSpeed(Fn.speed), Fn.setPaused(false), n.simulator = Fn), n.viewCount = (n.viewCount || 0) + 1, n.viewCount === 1) try {
      Fn.setPaused(false);
    } catch {
    }
    return Fn;
  }
  function qp(t) {
    const e = Ol();
    if (e.simulator && (t && e.simulator.unregisterRenderCallback(t), e.viewCount = Math.max(0, (e.viewCount || 0) - 1), e.viewCount, e.viewCount === 0)) try {
      e.simulator.setPaused(true);
    } catch {
    }
  }
  const Vp = {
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
  function ps(t) {
    return t < 0 ? "" : Vp[t] ?? `City message #${t}`;
  }
  const Yu = /* @__PURE__ */ new Set([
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
  ]), Yp = /* @__PURE__ */ new Set([
    20,
    23,
    41,
    42
  ]), or = [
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
  ], ju = "micropolis-tile-set";
  function jp() {
    var _a2;
    try {
      const t = Number((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(ju));
      return Number.isInteger(t) && t >= 0 && t < or.length ? t : 0;
    } catch {
      return 0;
    }
  }
  function Fl(t) {
    var _a2;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem(ju, String(t));
    } catch {
    }
  }
  let Vt = X(null);
  function _n() {
    var _a2;
    const t = (_a2 = o(Vt)) == null ? void 0 : _a2.micropolis;
    if (!t) throw new Error("micropolisReactive: attach MicropolisSimulator before engine access");
    return t;
  }
  let fo = X(0), Ai = X(0), Pi = X(0), ho = X(""), Ha = X(""), qa = X(0), Va = X(0), Ya = X(0), po = X(0), mo = X(0), go = X(1), ss = X(false), ma = X(Rt(Fo)), ja = X(0), ga = X(0), vo = X(0), xn = X(0), Oc = X(0), Fc = X(Rt({
    x: 0,
    y: 0,
    w: 0,
    h: 0
  })), yo = X(0), to = X(0), Ga = X(0), Xa = X(-1), Ka = X(0), Ja = X(0), Za = X(false), Qa = X(false), es = X(false), no = X(Rt({
    visible: false
  })), el = X(0), tl = X(0), nl = X(0);
  function Bt() {
    var _a2, _b2;
    const t = (_a2 = o(Vt)) == null ? void 0 : _a2.micropolis;
    t && (I(fo, t.totalFunds, true), I(Ai, t.cityYear, true), I(Pi, t.cityMonth, true), I(ho, t.cityName, true), I(Ha, t.cityFileName, true), I(po, ((_b2 = t.gameLevel) == null ? void 0 : _b2.value) ?? Number(t.gameLevel), true), I(mo, t.simSpeed, true), I(go, t.simPasses, true), I(ss, t.simPaused, true), I(vo, t.cityTax, true), I(el, t.cityPop, true), I(tl, t.cityScore, true), I(nl, t.cityTime, true));
  }
  let va = null, bo = X(null), Gu = null, Xu = null, rl = null, il = X(Rt({
    strength: 0,
    at: 0
  }));
  const Dc = 2e3;
  let Kr = Rt([]);
  class Gp {
    autoGoto(e, n, r, i, a) {
      var _a2;
      (_a2 = o(bo)) == null ? void 0 : _a2(r, i, true);
    }
    didGenerateMap(e, n, r) {
      Bt(), Ft(xn);
    }
    didLoadCity(e, n, r) {
      Bt(), Ft(xn);
    }
    didLoadScenario(e, n, r, i) {
      Bt();
    }
    didLoseGame(e, n) {
      Bt();
    }
    didSaveCity(e, n, r) {
      Bt();
    }
    didTool(e, n, r, i, a) {
      Ft(xn);
    }
    didWinGame(e, n) {
      Bt();
    }
    didntLoadCity(e, n, r) {
    }
    didntSaveCity(e, n, r) {
    }
    makeSound(e, n, r, i, a, c) {
      Gu == null ? void 0 : Gu(r, i, a, c);
    }
    newGame(e, n) {
      Bt(), Ft(xn);
    }
    saveCityAs(e, n, r) {
      Bt();
    }
    sendMessage(e, n, r, i, a, c, u) {
      var _a2, _b2, _c;
      I(Xa, r, true), I(Ka, i, true), I(Ja, a, true), I(Za, c, true), I(Qa, u, true);
      const h = Kr[Kr.length - 1];
      r > 0 && !(h && h.index === r && h.year === o(Ai) && h.month === o(Pi)) && (Kr.push({
        index: r,
        x: i,
        y: a,
        picture: c,
        important: u,
        year: o(Ai),
        month: o(Pi)
      }), i >= 0 && a >= 0 && Yu.has(r) && ((_b2 = (_a2 = o(Vt)) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.autoGoto) && ((_c = o(bo)) == null ? void 0 : _c(i, a, true)), Kr.length > Dc && Kr.splice(0, Kr.length - Dc));
    }
    showBudgetAndWait(e, n) {
      I(es, true), Ft(yo), Xu == null ? void 0 : Xu();
    }
    showZoneStatus(e, n, r, i, a, c, u, h, f, v) {
      I(no, {
        visible: true,
        tileCategory: r,
        populationDensity: i,
        landValue: a,
        crimeRate: c,
        pollution: u,
        growthRate: h,
        x: f,
        y: v
      }, true);
    }
    simulateRobots(e, n) {
    }
    simulateChurch(e, n, r, i, a) {
    }
    startEarthquake(e, n, r) {
      Ft(xn), I(il, {
        strength: r,
        at: performance.now()
      }, true), rl == null ? void 0 : rl(r);
    }
    startGame(e, n) {
      Bt();
    }
    startScenario(e, n, r) {
      Bt();
    }
    updateBudget(e, n) {
      Ft(yo);
    }
    updateCityName(e, n, r) {
      I(ho, r, true);
    }
    updateDate(e, n, r, i) {
      I(Ai, r, true), I(Pi, i, true);
    }
    updateDemand(e, n, r, i, a) {
      I(qa, r, true), I(Va, i, true), I(Ya, a, true);
    }
    updateEvaluation(e, n) {
      Ft(to);
    }
    updateFunds(e, n, r) {
      I(fo, r, true);
    }
    updateGameLevel(e, n, r) {
      I(po, r, true);
    }
    updateHistory(e, n) {
      Ft(Ga);
    }
    updateMap(e, n) {
      Ft(xn);
    }
    updateOptions(e, n) {
      Ft(ja), Bt();
    }
    updatePasses(e, n, r) {
      I(go, r, true);
    }
    updatePaused(e, n, r) {
      I(ss, r, true);
    }
    updateSpeed(e, n, r) {
      I(mo, r, true);
    }
    updateTaxRate(e, n, r) {
      I(vo, r, true);
    }
    delete() {
    }
  }
  const Xp = new Gp();
  function Kp() {
    var _a2, _b2, _c;
    const t = (_a2 = o(Vt)) == null ? void 0 : _a2.micropolis;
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
  function Ku() {
    var _a2;
    const t = (_a2 = o(Vt)) == null ? void 0 : _a2.micropolisengine;
    return t ? {
      w: t.WORLD_W,
      h: t.WORLD_H
    } : null;
  }
  function ya(t, e) {
    const n = Ku();
    return !n || t < 0 || e < 0 || t >= n.w || e >= n.h ? null : e * n.w + t;
  }
  const K = {
    get engineCallback() {
      return Xp;
    },
    attach(t) {
      var _a2;
      I(Vt, t, true), t.onPausedChange = (e) => {
        I(ss, e, true);
      }, t.onSpeedChange = (e) => {
        I(ma, e.id, true);
      }, t.onTileSetChange = (e) => {
        I(ga, e, true), Fl(e);
      }, I(ga, t.tileSet ?? 0, true), I(ma, ((_a2 = t.speed) == null ? void 0 : _a2.id) ?? Fo, true), Bt();
    },
    detach() {
      o(Vt) && (o(Vt).onPausedChange = null, o(Vt).onSpeedChange = null, o(Vt).onTileSetChange = null), I(Vt, null);
    },
    syncFromEngine: Bt,
    get quake() {
      return o(il);
    },
    get simulator() {
      return o(Vt);
    },
    get wasmModule() {
      var _a2;
      return ((_a2 = o(Vt)) == null ? void 0 : _a2.micropolisengine) ?? null;
    },
    memory: {
      get mapU16() {
        var _a2;
        return ((_a2 = o(Vt)) == null ? void 0 : _a2.mapData) ?? null;
      },
      get mopU16() {
        var _a2;
        return ((_a2 = o(Vt)) == null ? void 0 : _a2.mopData) ?? null;
      },
      get heapU16() {
        var _a2;
        const t = (_a2 = o(Vt)) == null ? void 0 : _a2.micropolisengine;
        return t ? Vu(t) : null;
      },
      get mapWordLength() {
        var _a2;
        const t = (_a2 = o(Vt)) == null ? void 0 : _a2.micropolis;
        return t ? t.getMapSize() / 2 : 0;
      },
      get mopWordLength() {
        var _a2;
        const t = (_a2 = o(Vt)) == null ? void 0 : _a2.micropolis;
        return t ? t.getMopSize() / 2 : 0;
      },
      bounds: Ku,
      tileLinearIndex: ya,
      mapByteAddress() {
        var _a2, _b2;
        return ((_b2 = (_a2 = o(Vt)) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.getMapAddress()) ?? 0;
      },
      mopByteAddress() {
        var _a2, _b2;
        return ((_b2 = (_a2 = o(Vt)) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.getMopAddress()) ?? 0;
      }
    },
    peek: {
      scalars: Kp,
      tile(t, e) {
        var _a2;
        const n = (_a2 = o(Vt)) == null ? void 0 : _a2.micropolis;
        return !n || ya(t, e) === null ? null : n.getTile(t, e);
      }
    },
    poke: {
      setTile(t, e, n) {
        const r = _n();
        ya(t, e) !== null && (r.setTile(t, e, n), Ft(xn));
      },
      setFunds(t) {
        _n().setFunds(t), Bt();
      },
      setCityTax(t) {
        _n().setCityTax(t), Bt();
      },
      setPasses(t) {
        _n().setPasses(t), Bt();
      },
      setSpeed(t) {
        _n().setSpeed(t), Bt();
      },
      setGameLevel(t) {
        _n().setGameLevel(t), Bt();
      },
      pause() {
        _n().pause(), Bt();
      },
      resume() {
        _n().resume(), Bt();
      },
      doTool(t, e, n) {
        const r = _n().doTool(t, e, n);
        return Ft(xn), r;
      },
      loadCity(t) {
        const e = _n().loadCity(t);
        return Bt(), Ft(xn), e;
      },
      generateSomeRandomCity() {
        _n().generateSomeRandomCity(), Bt(), Ft(xn);
      },
      clearMap() {
        _n().clearMap(), Bt(), Ft(xn);
      },
      generateMap(t) {
        _n().generateMap(t), Bt(), Ft(xn);
      },
      updateMaps() {
        _n().updateMaps(), Ft(xn);
      },
      updateEvaluation() {
        _n().updateEvaluation(), Ft(to);
      },
      updateFundsFromEngine() {
        _n().updateFunds(), Bt();
      },
      doBudget() {
        _n().doBudget(), Bt(), I(es, false);
      },
      setAutoBudget(t) {
        _n().setAutoBudget(t), Bt();
      },
      bumpMap() {
        Ft(xn);
      }
    },
    registerMapPan(t) {
      I(bo, t, true);
    },
    registerEarthquake(t) {
      rl = t;
    },
    shakeFor(t) {
      Ft(xn), I(il, {
        strength: t,
        at: performance.now()
      }, true), rl == null ? void 0 : rl(t);
    },
    registerBudgetWait(t) {
      Xu = t;
    },
    get messageLog() {
      return Kr;
    },
    registerMapCamera(t) {
      va = t;
    },
    get mapCamera() {
      return (va == null ? void 0 : va.get()) ?? null;
    },
    setMapCamera(t) {
      va == null ? void 0 : va.set(t);
    },
    panMapTo(t, e, n = false) {
      var _a2;
      (_a2 = o(bo)) == null ? void 0 : _a2(t, e, n);
    },
    registerSound(t) {
      Gu = t;
    },
    clearBudgetModalRequest() {
      I(es, false);
    },
    clearZoneStatus() {
      I(no, {
        visible: false
      }, true);
    },
    get attachedSimulator() {
      return o(Vt);
    },
    get totalFunds() {
      return o(fo);
    },
    get cityYear() {
      return o(Ai);
    },
    get cityMonth() {
      return o(Pi);
    },
    get cityName() {
      return o(ho);
    },
    get cityFileName() {
      return o(Ha);
    },
    get demandR() {
      return o(qa);
    },
    get demandC() {
      return o(Va);
    },
    get demandI() {
      return o(Ya);
    },
    get gameLevel() {
      return o(po);
    },
    get simSpeed() {
      return o(mo);
    },
    get simPasses() {
      return o(go);
    },
    get simPaused() {
      return o(ss);
    },
    get speedId() {
      return o(ma);
    },
    get tileSet() {
      return o(ga);
    },
    get optionsRevision() {
      return o(ja);
    },
    bumpOptions() {
      Ft(ja);
    },
    get cityTax() {
      return o(vo);
    },
    get mapRevision() {
      return o(xn);
    },
    get mapCameraRevision() {
      return o(Oc);
    },
    bumpMapCameraRevision() {
      Ft(Oc);
    },
    get mapView() {
      return o(Fc);
    },
    setMapView(t, e, n, r) {
      I(Fc, {
        x: t,
        y: e,
        w: n,
        h: r
      }, true);
    },
    get budgetRevision() {
      return o(yo);
    },
    get evaluationRevision() {
      return o(to);
    },
    get historyRevision() {
      return o(Ga);
    },
    get messageIndex() {
      return o(Xa);
    },
    get messageX() {
      return o(Ka);
    },
    get messageY() {
      return o(Ja);
    },
    get messagePicture() {
      return o(Za);
    },
    get messageImportant() {
      return o(Qa);
    },
    get budgetModalRequested() {
      return o(es);
    },
    get zoneStatus() {
      return o(no);
    },
    get cityPop() {
      return o(el);
    },
    get cityScore() {
      return o(tl);
    },
    get cityTime() {
      return o(nl);
    },
    get worldWidth() {
      var _a2, _b2;
      return ((_b2 = (_a2 = o(Vt)) == null ? void 0 : _a2.micropolisengine) == null ? void 0 : _b2.WORLD_W) ?? 0;
    },
    get worldHeight() {
      var _a2, _b2;
      return ((_b2 = (_a2 = o(Vt)) == null ? void 0 : _a2.micropolisengine) == null ? void 0 : _b2.WORLD_H) ?? 0;
    },
    getSnapshot() {
      var _a2, _b2, _c, _d2;
      return {
        totalFunds: o(fo),
        cityYear: o(Ai),
        cityMonth: o(Pi),
        cityName: o(ho),
        cityFileName: o(Ha),
        demandR: o(qa),
        demandC: o(Va),
        demandI: o(Ya),
        gameLevel: o(po),
        simSpeed: o(mo),
        simPasses: o(go),
        simPaused: o(ss),
        cityTax: o(vo),
        mapRevision: o(xn),
        budgetRevision: o(yo),
        evaluationRevision: o(to),
        historyRevision: o(Ga),
        messageIndex: o(Xa),
        messageX: o(Ka),
        messageY: o(Ja),
        messagePicture: o(Za),
        messageImportant: o(Qa),
        budgetModalRequested: o(es),
        zoneStatus: o(no),
        cityPop: o(el),
        cityScore: o(tl),
        cityTime: o(nl),
        worldWidth: ((_b2 = (_a2 = o(Vt)) == null ? void 0 : _a2.micropolisengine) == null ? void 0 : _b2.WORLD_W) ?? 0,
        worldHeight: ((_d2 = (_c = o(Vt)) == null ? void 0 : _c.micropolisengine) == null ? void 0 : _d2.WORLD_H) ?? 0
      };
    }
  }, mi = 1e-6;
  function ba(t, e, n) {
    return Math.max(e, Math.min(n, t));
  }
  class Jp {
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
      this.panX = ba(e, this.panXMin, this.panXMax), this.panY = ba(n, this.panYMin, this.panYMax);
    }
    panBy(e, n) {
      this.panTo(this.panX + e, this.panY + n);
    }
    panToKeepWorldAtScreen(e, n) {
      const r = this.effectiveZoom();
      if (Math.abs(r) < mi || Math.abs(this.tileWidth) < mi || Math.abs(this.tileHeight) < mi) return;
      const [i, a] = e, [c, u] = n, h = i - (c - this.screenWidth * this.screenAnchorX) / (r * this.tileWidth), f = a - (u - this.screenHeight * this.screenAnchorY) / (r * this.tileHeight);
      this.panTo(h, f);
    }
    zoomTo(e) {
      this.zoom = ba(e, this.zoomMin, this.zoomMax);
    }
    zoomBy(e) {
      this.zoomTo(this.zoom * e);
    }
    screenToWorldTile(e) {
      const [n, r] = e, i = n - this.screenWidth * this.screenAnchorX, a = r - this.screenHeight * this.screenAnchorY, c = i / this.effectiveZoom(), u = a / this.effectiveZoom(), h = c / this.tileWidth + this.panX, f = u / this.tileHeight + this.panY;
      return [
        h,
        f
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
      const [n, r] = e, i = n - this.panX, a = r - this.panY, c = this.effectiveZoom(), u = i * c * this.tileWidth + this.screenWidth * this.screenAnchorX, h = a * c * this.tileHeight + this.screenHeight * this.screenAnchorY;
      return [
        u,
        h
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
      const n = e ?? new Float32Array(9), r = this.effectiveZoom(), i = this.tileWidth, a = this.tileHeight;
      return n[0] = r * i, n[1] = 0, n[2] = 0, n[3] = 0, n[4] = r * a, n[5] = 0, n[6] = this.screenWidth * this.screenAnchorX - this.panX * r * i, n[7] = this.screenHeight * this.screenAnchorY - this.panY * r * a, n[8] = 1, n;
    }
    screenToWorldTileMatrix(e) {
      const n = e ?? new Float32Array(9), r = this.effectiveZoom(), i = this.tileWidth, a = this.tileHeight;
      if (Math.abs(r) < mi || Math.abs(i) < mi || Math.abs(a) < mi) return n.fill(0), n[8] = 1, n;
      const c = 1 / (r * i), u = 1 / (r * a);
      return n[0] = c, n[1] = 0, n[2] = 0, n[3] = 0, n[4] = u, n[5] = 0, n[6] = this.panX - this.screenWidth * this.screenAnchorX * c, n[7] = this.panY - this.screenHeight * this.screenAnchorY * u, n[8] = 1, n;
    }
    transformWorldTileToScreen(e, n) {
      const [r, i] = e, a = this.worldTileToScreenMatrix(), c = n ?? [
        0,
        0
      ];
      return c[0] = a[0] * r + a[3] * i + a[6], c[1] = a[1] * r + a[4] * i + a[7], c;
    }
    worldTileToScreenRect(e, n, r, i) {
      const [a, c] = this.worldTileToScreen([
        e,
        n
      ]), [u, h] = this.worldTileToScreen([
        e + r,
        n + i
      ]), f = Math.min(a, u), v = Math.min(c, h);
      return {
        x: f,
        y: v,
        w: Math.abs(u - a),
        h: Math.abs(h - c)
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
      let n = 1 / 0, r = 1 / 0, i = -1 / 0, a = -1 / 0;
      for (const c of e) {
        const [u, h] = this.screenToWorldTile(c);
        n = Math.min(n, u), r = Math.min(r, h), i = Math.max(i, u), a = Math.max(a, h);
      }
      return {
        minX: n,
        minY: r,
        maxX: i,
        maxY: a
      };
    }
  }
  const Zp = [
    "ok",
    "space",
    "bounds",
    "points",
    "_constraints",
    "_meta"
  ];
  function Qp(t) {
    return Zp.includes(t);
  }
  function em(t) {
    return t ? Object.keys(t).filter((e) => !Qp(e)) : [];
  }
  function tm(t) {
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
  function nm(t, e) {
    return tm({
      ok: (t == null ? void 0 : t.ok) ?? true,
      space: (t == null ? void 0 : t.space) ?? "screen",
      bounds: t == null ? void 0 : t.bounds,
      points: t == null ? void 0 : t.points,
      _constraints: t == null ? void 0 : t._constraints,
      _meta: t == null ? void 0 : t._meta,
      ...rm(t),
      ...e
    });
  }
  function rm(t) {
    if (!t) return {};
    const e = {};
    for (const n of em(t)) e[n] = t[n];
    return e;
  }
  function im(t, e) {
    let n = false;
    e.frame > t.frame && (t.frame = e.frame);
    for (const r of e.removed ?? []) r in t.values && (delete t.values[r], n = true);
    for (const [r, i] of Object.entries(e.updates ?? {})) {
      const a = t.values[r];
      (!a || JSON.stringify(a) !== JSON.stringify(i)) && (t.values[r] = i, n = true);
    }
    for (const [r, i] of Object.entries(e.propUpdates ?? {})) {
      const a = nm(t.values[r], i), c = t.values[r];
      (!c || JSON.stringify(c) !== JSON.stringify(a)) && (t.values[r] = a, n = true);
    }
    for (const [r, i] of Object.entries(e.propRemoved ?? {})) {
      const a = t.values[r];
      if (!a) continue;
      let c = false;
      for (const u of i) u in a && (delete a[u], c = true);
      c && (n = true);
    }
    return n;
  }
  function sm(t) {
    return {
      frame: 0,
      values: {}
    };
  }
  function om(t, e, n) {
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
  class Dl {
    constructor() {
      __publicField(this, "canvas");
      __publicField(this, "context");
      __publicField(this, "mapData", new Uint16Array(1));
      __publicField(this, "mopData", new Uint16Array(1));
      __publicField(this, "mapWidth", 120);
      __publicField(this, "mapHeight", 100);
      __publicField(this, "viewport", new Jp());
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
    async initialize(e, n, r, i, a, c, u, h, f) {
      this.canvas = e, this.context = n, this.mapData = r, this.mopData = i, this.mapWidth = a, this.mapHeight = c, this.atlasTileWidth = u, this.atlasTileHeight = h, this.tileLayers = f.map((v) => om(v, u, h)), this.tileTextureURLs = this.tileLayers.map((v) => v.url), this.panXMax = this.mapWidth, this.panYMax = this.mapHeight, this.syncViewportMapSize();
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
      const a = this.atlasTileWidth * 4 * this.zoom / r;
      this.viewport.configure({
        tileWidth: 1,
        tileHeight: 1,
        screenZoomFactor: a / i
      }), n && this.updatePanBounds();
    }
    devicePixelsPerTile() {
      return this.atlasTileWidth * 4 * this.zoom;
    }
    worldTileToDevice(e, n) {
      var _a2, _b2;
      const r = ((_a2 = this.canvas) == null ? void 0 : _a2.width) ?? 0, i = ((_b2 = this.canvas) == null ? void 0 : _b2.height) ?? 0, a = this.atlasTileWidth * 4 * this.zoom, c = this.atlasTileHeight * 4 * this.zoom;
      return [
        r / 2 + (e - this.panX) * a,
        i / 2 + (n - this.panY) * c
      ];
    }
    worldPixelToDevice(e, n) {
      return this.worldTileToDevice(e / this.atlasTileWidth, n / this.atlasTileHeight);
    }
    updatePanBounds() {
      if (this.cssPixelsPerTile() <= 0 || this.viewport.screenWidth <= 0 || this.viewport.screenHeight <= 0) return;
      const n = 0, r = this.mapWidth, i = 0, a = this.mapHeight;
      this.viewport.configure({
        panXMin: n,
        panXMax: r,
        panYMin: i,
        panYMax: a
      }), (this.viewport.panX < n || this.viewport.panX > r || this.viewport.panY < i || this.viewport.panY > a) && this.viewport.panTo(this.viewport.panX, this.viewport.panY);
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
  class am extends Dl {
    constructor() {
      super(...arguments);
      __publicField(this, "atlases", []);
    }
    async initialize(e, n, r, i, a, c, u, h, f) {
      await super.initialize(e, n, r, i, a, c, u, h, f), this.context = n, this.zoom = 1, this.atlases = await Promise.all(this.tileLayers.map((v) => v.url ? lm(v) : null));
    }
    render() {
      var _a2;
      if (!this.canvas || !this.context) throw new Error("CanvasTileRenderer requires an initialized canvas and 2D context.");
      const e = this.atlases[this.tileLayer] ?? this.atlases.find((a) => a !== null);
      if (!e) return;
      this.syncViewportScreenScale(false);
      const n = Pp({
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
      const r = Mp(n, this.mapData, e, this.mopData), i = new Uint8ClampedArray(r.data);
      this.context.putImageData(new ImageData(i, r.width, r.height), 0, 0);
    }
  }
  async function lm(t) {
    const e = await cm(t.url), n = document.createElement("canvas");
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
  function cm(t) {
    return new Promise((e, n) => {
      const r = new Image();
      r.onload = () => e(r), r.onerror = () => n(new Error(`Failed to load tile atlas: ${t}`)), r.src = t;
    });
  }
  function um(t, e, n) {
    const r = (t == null ? void 0 : t.strideX) ?? (t == null ? void 0 : t.tileWidth) ?? 16, i = (t == null ? void 0 : t.strideY) ?? (t == null ? void 0 : t.tileHeight) ?? 16, a = (t == null ? void 0 : t.atlasWidth) ?? e - ((t == null ? void 0 : t.atlasX) ?? 0), c = (t == null ? void 0 : t.atlasHeight) ?? n - ((t == null ? void 0 : t.atlasY) ?? 0), u = Math.max(1, Math.floor(a / r)), h = Math.max(1, Math.floor(c / i)), f = u * h, v = (t == null ? void 0 : t.tileCount) ?? f, y = (t == null ? void 0 : t.tilesPerSet) ?? v, m = Math.max(1, Math.ceil(y / u)), k = Math.max(1, Math.floor(c / (m * i)));
    return {
      tilesPerRow: u,
      tilesPerSet: y,
      rowsPerSet: m,
      setsPerTexture: k,
      tileCount: v
    };
  }
  function dm(t) {
    return t.sampling === "pixel" || t.sampling === "nearest" ? 0 : 1;
  }
  class fm extends Dl {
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
    async initialize(e, n, r, i, a, c, u, h, f) {
      await super.initialize(e, n, r, i, a, c, u, h, f), this.context = n, this.zoom = 1, this.tileProgramInfo = this.createShaderProgram(), this.tileBufferInfo = this.createBuffers(), this.mapTexture = this.createMapTexture(r, a, c), this.mopTexture = this.createMapTexture(i, a, c), await this.loadTextures(f);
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
        const i = this.tilesTextures[r] = this.context.createTexture(), a = ((_a2 = this.tileLayers[r]) == null ? void 0 : _a2.url) || null;
        if (a) {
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
              this.tilesWidth = f.width, this.tilesHeight = f.height, this.tileSetInfos[r] = um(this.tileLayers[r], f.width, f.height), this.context.bindTexture(this.context.TEXTURE_2D, i), this.context.texImage2D(this.context.TEXTURE_2D, 0, this.context.RGBA, this.context.RGBA, this.context.UNSIGNED_BYTE, f), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_WRAP_S, this.context.CLAMP_TO_EDGE), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_WRAP_T, this.context.CLAMP_TO_EDGE), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_MIN_FILTER, this.textureMinFilter(this.tileLayers[r])), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_MAG_FILTER, this.textureMagFilter(this.tileLayers[r])), ((_a3 = this.tileLayers[r]) == null ? void 0 : _a3.mipmaps) === "gpu" && this.context.generateMipmap(this.context.TEXTURE_2D), u();
            }, f.onerror = () => {
              h(new Error(`Failed to load texture ${r} at ${a}`));
            }, f.src = a;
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
      }, a = {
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
      for (let c = 0; c < this.tileLayerCount; c++) a.tiles[c] = this.context.getUniformLocation(r, `u_tiles[${c}]`);
      for (const [c, u] of Object.entries(i)) if (u === -1) throw new Error(`Shader attribute location not found: ${c}`);
      for (const [c, u] of Object.entries(a)) {
        if (u === null) throw new Error(`Shader uniform location not found: ${c}`);
        if (c == "tiles") {
          if (u.length != this.tileLayerCount) throw new Error(`Shader uniform location not found: ${c}`);
          for (const [h, f] of Object.entries(u)) if (u === null) throw new Error(`Shader uniform location not found: ${c} ${h}`);
        }
      }
      return {
        program: r,
        attributeLocations: i,
        uniformLocations: a
      };
    }
    compileShaders(e, n) {
      if (!this.context) throw new Error("The WebGL context is not initialized.");
      const r = this.loadShader(this.context.VERTEX_SHADER, e), i = this.loadShader(this.context.FRAGMENT_SHADER, n), a = this.context.createProgram();
      if (!a) throw new Error("Unable to create shader program");
      if (this.context.attachShader(a, r), this.context.attachShader(a, i), this.context.linkProgram(a), !this.context.getProgramParameter(a, this.context.LINK_STATUS)) {
        const c = this.context.getProgramInfoLog(a);
        throw this.context.deleteProgram(a), new Error("Failed to link shader program: " + c);
      }
      return a;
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
      const a = [
        0,
        1,
        2,
        3,
        4,
        5
      ];
      return this.context.bufferData(this.context.ELEMENT_ARRAY_BUFFER, new Uint16Array(a), this.context.STATIC_DRAW), {
        position: e,
        screenTile: r,
        indices: i
      };
    }
    updateScreenTileArray() {
      if (!this.context || !this.tileBufferInfo) throw new Error("The WebGL context is not initialized.");
      var e = this.panX * this.tileWidth, n = this.panY * this.tileHeight, r = 4 * this.zoom, i = (e - this.screenWidth / r) / this.tileWidth, a = (e + this.screenWidth / r) / this.tileWidth, c = (n - this.screenHeight / r) / this.tileHeight, u = (n + this.screenHeight / r) / this.tileHeight;
      this.screenTileArray.set([
        i,
        c,
        a,
        c,
        i,
        u,
        a,
        c,
        i,
        u,
        a,
        u
      ]), this.context.bindBuffer(this.context.ARRAY_BUFFER, this.tileBufferInfo.screenTile), this.context.bufferSubData(this.context.ARRAY_BUFFER, 0, this.screenTileArray);
    }
    render() {
      if (!this.canvas || !this.context || !this.tileProgramInfo || !this.tileBufferInfo || !this.tilesTextures || !this.mapTexture || !this.mopTexture) throw new Error("The canvas, WebGL context, shaders, or textures are not properly initialized.");
      this.syncViewportScreenScale(false), this.context.viewport(0, 0, this.context.drawingBufferWidth, this.context.drawingBufferHeight), this.context.useProgram(this.tileProgramInfo.program);
      const e = this.tileLayers[this.tileLayer] ?? this.tileLayers.find((r) => r.url), n = this.tileSetInfos[this.tileLayer] ?? this.tileSetInfos.find(Boolean);
      if (!e || !n) throw new Error("The selected tile layer is not loaded.");
      this.context.uniform4f(this.tileProgramInfo.uniformLocations.tileSourceStride, e.tileWidth, e.tileHeight, e.strideX, e.strideY), this.context.uniform4f(this.tileProgramInfo.uniformLocations.tileSetInfo, n.tilesPerRow, n.tilesPerSet, n.rowsPerSet, n.setsPerTexture), this.context.uniform4f(this.tileProgramInfo.uniformLocations.tileAtlasRect, e.atlasX, e.atlasY, e.atlasWidth ?? this.tilesWidth - e.atlasX, e.atlasHeight ?? this.tilesHeight - e.atlasY), this.context.uniform4f(this.tileProgramInfo.uniformLocations.tilePolicy, n.tileCount, e.wrap === "repeat" ? 1 : 0, dm(e), 0), this.context.uniform2f(this.tileProgramInfo.uniformLocations.tileRotateLayer, this.tileRotate, this.tileLayer), this.context.activeTexture(this.context.TEXTURE0), this.context.bindTexture(this.context.TEXTURE_2D, this.mapTexture), this.context.texSubImage2D(this.context.TEXTURE_2D, 0, 0, 0, this.mapHeight, this.mapWidth, this.context.RED_INTEGER, this.context.UNSIGNED_SHORT, this.mapData), this.context.uniform1i(this.tileProgramInfo.uniformLocations.map, 0), this.context.activeTexture(this.context.TEXTURE1), this.context.bindTexture(this.context.TEXTURE_2D, this.mopTexture), this.context.texSubImage2D(this.context.TEXTURE_2D, 0, 0, 0, this.mapHeight, this.mapWidth, this.context.RED_INTEGER, this.context.UNSIGNED_SHORT, this.mopData), this.context.uniform1i(this.tileProgramInfo.uniformLocations.mop, 1);
      for (let r = 0; r < this.tileLayerCount; r++) {
        const i = this.tilesTextures[r], a = this.tileProgramInfo.uniformLocations.tiles[r], c = this.context.TEXTURE2 + r;
        this.context.activeTexture(c), this.context.bindTexture(this.context.TEXTURE_2D, i), this.context.uniform1i(a, 2 + r);
      }
      this.context.uniform2f(this.tileProgramInfo.uniformLocations.mapSize, this.mapHeight, this.mapWidth), this.context.bindBuffer(this.context.ARRAY_BUFFER, this.tileBufferInfo.position), this.context.vertexAttribPointer(this.tileProgramInfo.attributeLocations.position, 3, this.context.FLOAT, false, 0, 0), this.context.enableVertexAttribArray(this.tileProgramInfo.attributeLocations.position), this.updateScreenTileArray(), this.context.bindBuffer(this.context.ARRAY_BUFFER, this.tileBufferInfo.screenTile), this.context.vertexAttribPointer(this.tileProgramInfo.attributeLocations.screenTile, 2, this.context.FLOAT, false, 0, 0), this.context.enableVertexAttribArray(this.tileProgramInfo.attributeLocations.screenTile), this.context.bindBuffer(this.context.ELEMENT_ARRAY_BUFFER, this.tileBufferInfo.indices), this.context.drawElements(this.context.TRIANGLES, 6, this.context.UNSIGNED_SHORT, 0);
    }
  }
  const Gi = 24, hm = [
    1,
    1,
    1,
    1
  ], wa = "", pm = `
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
  class mm {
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
        code: pm
      });
      this.pipeline = e.createRenderPipeline({
        layout: "auto",
        vertex: {
          module: r,
          entryPoint: "vs",
          buffers: [
            {
              arrayStride: Gi * 4,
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
      }), this.upload(wa, 1, 1, new Uint8Array([
        255,
        255,
        255,
        255
      ]));
    }
    encode(e, n, r, i, a = 0) {
      const c = i.flatMap((m) => m.quads);
      if (!c.length) return;
      this.device.queue.writeBuffer(this.screenBuffer, 0, new Float32Array([
        n,
        r,
        0,
        0
      ]));
      const u = new Float32Array(c.length * Gi), h = [];
      let f = 0;
      for (const m of c) {
        const k = m.sheetUrl ?? wa, x = this.sheet(k);
        if (typeof x == "string") continue;
        const b = k !== wa;
        let E = b ? m.srcX ?? 0 : 0, C = b ? m.srcY ?? 0 : 0, A = b ? m.srcW ?? x.width : 1, N = b ? m.srcH ?? x.height : 1;
        m.flipX && ([E, A] = [
          E + A,
          -A
        ]), m.flipY && ([C, N] = [
          C + N,
          -N
        ]);
        const T = m.color ?? hm, L = f * Gi;
        u.set([
          m.x,
          m.y,
          m.w,
          m.h,
          E,
          C,
          A,
          N
        ], L), u.set(T, L + 8), u.set(m.color2 ?? T, L + 12), u.set([
          m.dash ?? 0,
          m.axis === "y" ? 1 : 0,
          m.origin ?? 0,
          m.offset ?? 0
        ], L + 16), u.set([
          m.opacity ?? 1,
          m.rotation ?? 0,
          m.pivotX ?? m.x + m.w / 2,
          m.pivotY ?? m.y + m.h / 2
        ], L + 20);
        const O = h[h.length - 1];
        O && O.bindGroup === x.bindGroup ? O.count++ : h.push({
          bindGroup: x.bindGroup,
          first: f,
          count: 1
        }), f++;
      }
      if (!f) return;
      const v = f * Gi * 4;
      let y = this.buffers[a] ?? null;
      (!y || y.size < v) && (y == null ? void 0 : y.destroy(), y = this.buffers[a] = this.device.createBuffer({
        size: Math.max(1024, 2 ** Math.ceil(Math.log2(v))),
        usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
      })), this.device.queue.writeBuffer(y, 0, u, 0, f * Gi), e.setPipeline(this.pipeline), e.setVertexBuffer(0, y);
      for (const m of h) e.setBindGroup(0, m.bindGroup), e.draw(6, m.count, 0, m.first);
    }
    upload(e, n, r, i) {
      const a = this.device.createTexture({
        size: [
          n,
          r,
          1
        ],
        format: "rgba8unorm",
        usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
      });
      this.device.queue.writeTexture({
        texture: a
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
            resource: a.createView()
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
      return n || (this.sheets.set(e, "loading"), gm(e).then(({ width: r, height: i, data: a }) => {
        var _a2;
        this.upload(e, r, i, a), (_a2 = this.onSheetLoaded) == null ? void 0 : _a2.call(this);
      }).catch(() => this.sheets.set(e, "failed")), "loading");
    }
  }
  async function gm(t) {
    const e = await fetch(t);
    if (!e.ok) throw new Error(`sprite sheet ${t}: ${e.status}`);
    const n = await createImageBitmap(await e.blob(), {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none"
    }), i = new OffscreenCanvas(n.width, n.height).getContext("2d");
    i.drawImage(n, 0, 0);
    const a = i.getImageData(0, 0, n.width, n.height);
    return vm(a.data), {
      width: a.width,
      height: a.height,
      data: a.data
    };
  }
  function vm(t) {
    for (let i = 3; i < t.length; i += 4) if (t[i] < 255) return;
    const [e, n, r] = [
      t[0],
      t[1],
      t[2]
    ];
    for (let i = 0; i < t.length; i += 4) t[i] === e && t[i + 1] === n && t[i + 2] === r && (t[i + 3] = 0);
  }
  const Ju = 9, ka = Ju * 4, ym = `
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
  class bm {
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
        code: ym
      });
      this.pipeline = e.createRenderPipeline({
        layout: "auto",
        vertex: {
          module: r,
          entryPoint: "vs",
          buffers: [
            {
              arrayStride: ka * 4,
              stepMode: "instance",
              attributes: Array.from({
                length: Ju
              }, (i, a) => ({
                shaderLocation: a,
                offset: a * 16,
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
    encode(e, n, r, i, a) {
      var _a2;
      if (!a.length) return;
      this.device.queue.writeBuffer(this.frameBuffer, 0, new Float32Array([
        n,
        r,
        i,
        0
      ]));
      const c = new Float32Array(a.length * ka);
      a.forEach((h, f) => {
        const v = f * ka;
        c.set([
          h.l,
          h.t,
          h.r,
          h.b,
          h.inner,
          h.code,
          h.outer,
          h.dash
        ], v), c.set(h.innerTL, v + 8), c.set(h.innerBR, v + 12), c.set(h.code1, v + 16), c.set(h.code2, v + 20), c.set(h.outerTL, v + 24), c.set(h.outerBR, v + 28), c.set([
          h.march ?? 0,
          0,
          0,
          0
        ], v + 32);
      });
      const u = c.byteLength;
      (!this.buffer || this.buffer.size < u) && ((_a2 = this.buffer) == null ? void 0 : _a2.destroy(), this.buffer = this.device.createBuffer({
        size: Math.max(1024, 2 ** Math.ceil(Math.log2(u))),
        usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
      })), this.device.queue.writeBuffer(this.buffer, 0, c), e.setPipeline(this.pipeline), e.setBindGroup(0, this.bindGroup), e.setVertexBuffer(0, this.buffer), e.draw(6, a.length);
    }
  }
  function wm() {
    return {
      sprites: [],
      extra: [],
      tileCursors: [],
      pointers: [],
      cursorScale: "auto",
      cursorSteps: Lp,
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
  function km(t, e, n) {
    const r = t.atlasWidth ?? e - t.atlasX, i = t.atlasHeight ?? n - t.atlasY, a = Math.max(1, Math.floor(r / t.strideX)), c = Math.max(1, Math.floor(i / t.strideY)), u = a * c, h = t.tileCount ?? u, f = t.tilesPerSet ?? h, v = Math.max(1, Math.ceil(f / a)), y = Math.max(1, Math.floor(i / (v * t.strideY)));
    return {
      tilesPerRow: a,
      tilesPerSet: f,
      rowsPerSet: v,
      setsPerTexture: y,
      tileCount: h
    };
  }
  class Lr extends Dl {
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
      __publicField(this, "overlays", wm());
      __publicField(this, "onNeedsRender", null);
      __publicField(this, "throbPeriod", 0.6);
    }
    async initialize(e, n, r, i, a, c, u, h, f) {
      await super.initialize(e, n, r, i, a, c, u, h, f), this.zoom = 1;
      const v = navigator.gpu;
      if (!v) throw new Error("WebGPU is not available in this browser.");
      const y = await v.requestAdapter();
      if (!y) throw new Error("WebGPU adapter unavailable.");
      this.device = await y.requestDevice(), this.presentationFormat = v.getPreferredCanvasFormat(), this.context = n, this.context.configure({
        device: this.device,
        format: this.presentationFormat,
        alphaMode: "opaque"
      }), this.uniformBuffer = this.device.createBuffer({
        size: 7 * 16,
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }), this.mapTexture = this.createUint16Texture(this.mapHeight, this.mapWidth), this.mopTexture = this.createUint16Texture(this.mapHeight, this.mapWidth), this.pipeline = this.createPipeline(), this.overlayGpu = new mm(this.device, this.presentationFormat), this.frameGpu = new bm(this.device, this.presentationFormat), this.overlayGpu.onSheetLoaded = () => {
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
      }), i = this.device.createCommandEncoder(), a = i.beginRenderPass({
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
      a.setPipeline(this.pipeline), a.setBindGroup(0, r), a.draw(6);
      const c = this.overlays, u = this.canvas.width, h = this.canvas.height;
      (_a2 = this.overlayGpu) == null ? void 0 : _a2.encode(a, u, h, [
        {
          name: "sprites",
          quads: c.show.sprites ? c.sprites : []
        },
        ...c.extra
      ], 0);
      const f = performance.now() / 1e3;
      c.show.tileCursors && ((_b2 = this.frameGpu) == null ? void 0 : _b2.encode(a, u, h, f, this.tileCursorLayer(f))), (_c = this.overlayGpu) == null ? void 0 : _c.encode(a, u, h, [
        {
          name: "pointers",
          quads: c.show.pointers ? this.pointerLayer() : []
        }
      ], 1), a.end(), this.device.queue.submit([
        i.finish()
      ]);
    }
    cursorUnit() {
      const e = this.overlays;
      return e.cursorScale !== "auto" ? Math.max(1, Math.round(e.cursorScale)) : Cp(this.devicePixelsPerTile(), e.cursorSteps);
    }
    animating() {
      return this.overlays.show.tileCursors && this.overlays.tileCursors.some((e) => !!e.march || !!e.throb);
    }
    tileCursorLayer(e) {
      const n = this.overlays, r = Ic[n.palette] ?? Ic.x11, i = this.cursorUnit(), a = n.cursorStyle, c = 0.5 - 0.5 * Math.cos(2 * Math.PI * e / this.throbPeriod);
      return n.tileCursors.map((u) => {
        const [h, f] = this.worldTileToDevice(u.tileX, u.tileY), [v, y] = this.worldTileToDevice(u.tileX + u.tilesW, u.tileY + u.tilesH), m = i + Math.round((u.throb ?? 0) * i * c), k = Rp(u, r, a.look ?? "bevel");
        return {
          l: $s(h),
          t: $s(f),
          r: $s(v),
          b: $s(y),
          inner: (a.inner ?? 1) * m,
          code: (a.color ?? 1) * m,
          outer: (a.outer ?? 1) * m,
          dash: k.dashed ? (a.dash ?? 4) * i : 0,
          march: (u.march ?? 0) * i,
          ...k
        };
      });
    }
    pointerLayer() {
      const e = this.overlays, n = e.pointerScale === "auto" ? Math.max(1, Math.round(this.backingStoreScale())) : e.pointerScale;
      return e.pointers.flatMap((r) => Ip(r, n));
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
      const a = _m(r * 2, 256), c = new Uint8Array(a * i), u = new Uint8Array(n.buffer, n.byteOffset, n.byteLength);
      for (let h = 0; h < i; h += 1) c.set(u.subarray(h * r * 2, (h + 1) * r * 2), h * a);
      this.device.queue.writeTexture({
        texture: e
      }, c, {
        bytesPerRow: a,
        rowsPerImage: i
      }, [
        r,
        i,
        1
      ]);
    }
    async loadTileLayer(e) {
      const n = await Sm(e.url), r = this.device.createTexture({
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
        info: km(e, n.width, n.height)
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
  function _m(t, e) {
    return Math.ceil(t / e) * e;
  }
  async function Sm(t) {
    const e = await new Promise((n, r) => {
      const i = new Image();
      i.onload = () => n(i), i.onerror = () => r(new Error(`Failed to load tile texture: ${t}`)), i.src = t;
    });
    return createImageBitmap(e);
  }
  const xm = [
    "webgpu",
    "canvas"
  ];
  function Zu(t, e = {}) {
    const n = e.prefer ?? xm;
    for (const r of n) {
      if (r === "webgpu" && typeof navigator < "u" && navigator.gpu) {
        const i = t.getContext("webgpu");
        if (i) return {
          backend: "webgpu",
          renderer: new Lr(),
          context: i,
          webglContext: null
        };
      }
      if (r === "webgl") {
        const i = t.getContext("webgl2");
        if (i) return {
          backend: "webgl",
          renderer: new fm(),
          context: i,
          webglContext: i
        };
      }
      if (r === "canvas") {
        const i = t.getContext("2d");
        if (i) return {
          backend: "canvas",
          renderer: new am(),
          context: i,
          webglContext: null
        };
      }
    }
    return null;
  }
  let Qu = X(Rt([])), ed = X(Rt([]));
  function Tm(t) {
    I(ed, t, true);
  }
  function Em(t) {
    I(Qu, t, true);
  }
  function ms() {
    return [
      ...o(ed),
      ...o(Qu)
    ].sort((t, e) => (t.zIndex ?? 0) - (e.zIndex ?? 0));
  }
  const Am = [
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
  function Pm(t, e) {
    let n = e.year - t.year;
    n < 0 && (n = 1), n > 9 && (n = 9);
    let r = e.month - t.month + 12 * n;
    r > 11 && (r = 11), (r === 1 || r < 0) && (r = 0);
    const i = [];
    for (let c = 0, u = t.month; c < r; c++, u = (u + 1) % 12) i.push(u);
    const a = [];
    if (r && e.year !== t.year) for (let c = Math.max(t.year, e.year - 10); c < e.year; c++) a.push(c);
    return {
      months: i,
      years: a
    };
  }
  const Do = {
    fullSpeedScreenPxPerSec: 2400,
    rampMs: 2e3,
    minFactor: 0.15,
    curve: "smoothstep"
  };
  function Mm(t, e) {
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
  function Cm(t, e = Do) {
    if (e.rampMs <= 0) return 1;
    const n = Mm(t / e.rampMs, e.curve);
    return e.minFactor + (1 - e.minFactor) * n;
  }
  const Rm = {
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
  function Im(t, e, n, r = Do) {
    const i = Cm(e, r), a = r.fullSpeedScreenPxPerSec * i, [c, u] = Rm[t];
    return {
      screenDx: c * a * n,
      screenDy: u * a * n
    };
  }
  function Lm(t, e, n = Do) {
    let r = 0, i = 0;
    for (const a of Object.keys(t)) {
      const c = t[a];
      if (c == null) continue;
      const u = Im(a, c, e, n);
      r += u.screenDx, i += u.screenDy;
    }
    return {
      screenDx: r,
      screenDy: i
    };
  }
  function Om(t, e, n, r = 1, i = 1) {
    const a = t.worldTileToScreenRect(e, n, r, i);
    return {
      x: a.x,
      y: a.y,
      w: a.w,
      h: a.h
    };
  }
  const Fm = {
    edgePx: 64,
    maxVelocityPxPerSec: 1200,
    ramp: (t) => t * t
  };
  function zs(t, e) {
    return t >= e.edgePx ? 0 : e.ramp(Math.min(1, Math.max(0, (e.edgePx - t) / e.edgePx)));
  }
  function Dm(t, e, n, r, i = Fm) {
    const a = (zs(n - t, i) - zs(t, i)) * i.maxVelocityPxPerSec, c = (zs(r - e, i) - zs(e, i)) * i.maxVelocityPxPerSec;
    return {
      vx: a,
      vy: c
    };
  }
  class td {
    constructor(e) {
      this.urlOf = e, this.context = null, this.buffers = /* @__PURE__ */ new Map(), this.volume = 1, this.enabled = true, this.cutSource = null, this.cutAsked = 0;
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
      const r = this.context, i = n.cut ? ++this.cutAsked : 0;
      return n.cut && this.stopCut(), this.buffer(e).then((a) => {
        if (!a || n.cut && i !== this.cutAsked) return false;
        const c = r.createBufferSource();
        c.buffer = a, c.playbackRate.value = n.speed ?? 1;
        const u = r.createGain();
        return u.gain.value = Math.max(0, Math.min(1, (n.volume ?? 1) * this.volume)), c.connect(u).connect(r.destination), c.start(), n.cut && (this.cutSource = c), true;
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
  const sl = "cabinet-voice", Nc = [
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
  ], Uc = [
    ...Nc.map((t) => new RegExp(`^${t} \\((Premium|Enhanced)\\)`)),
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
    ...Nc.map((t) => new RegExp(`^${t}\\b`)),
    /^Microsoft (Zira|Hazel|Susan)\b/
  ], Nm = /^(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Deranged|Good News|Hysterical|Jester|Junior|Organ|Pipe Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Ralph|Fred|Grandma|Grandpa|Eddy|Flo|Reed|Rocko|Sandy|Shelley)\b/, Bc = (t) => {
    const e = Uc.findIndex((r) => r.test(t.name)), n = e < 0 ? Uc.length + (Nm.test(t.name) ? 1 : 0) : e;
    return (t.localService === false ? 1e3 : 0) + n;
  }, $c = [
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
  ], ol = "cabinet-voice-you", ii = {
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
  }, Et = Rt({
    name: "",
    you: "",
    voices: [],
    volume: ii.volume.normal,
    rate: ii.rate.normal,
    pitch: ii.pitch.normal
  });
  let Wc = false;
  function zc() {
    var _a2;
    const t = ((_a2 = globalThis.speechSynthesis) == null ? void 0 : _a2.getVoices()) ?? [];
    Et.voices = t.filter((e) => /^en\b/i.test(e.lang)).sort((e, n) => Bc(e) - Bc(n) || e.name.localeCompare(n.name));
  }
  function qr() {
    if (!(Wc || typeof window > "u" || !globalThis.speechSynthesis)) {
      Wc = true, Et.name = localStorage.getItem(sl) ?? "", Et.you = localStorage.getItem(ol) ?? "";
      for (const [t, e] of Object.entries(ii)) {
        const n = Number(localStorage.getItem(e.key) ?? NaN);
        Et[t] = Number.isFinite(n) ? Math.min(e.max, Math.max(e.min, n)) : e.normal;
      }
      zc(), speechSynthesis.addEventListener("voiceschanged", zc);
    }
  }
  function Hc(t, e) {
    const n = ii[t];
    Et[t] = Math.min(n.max, Math.max(n.min, e)), Et[t] === n.normal ? localStorage.removeItem(n.key) : localStorage.setItem(n.key, String(Et[t]));
  }
  function Um() {
    return qr(), {
      volume: Et.volume,
      rate: Et.rate,
      pitch: Et.pitch
    };
  }
  function Bm(t) {
    Et.name = t, t ? localStorage.setItem(sl, t) : localStorage.removeItem(sl);
  }
  function al() {
    return qr(), Et.voices.find((t) => t.name === Et.name) ?? Et.voices[0] ?? null;
  }
  function qc() {
    return qr(), Et.voices.find((t) => t.localService !== false) ?? null;
  }
  const $m = () => {
    var _a2;
    return ((_a2 = Et.voices[0]) == null ? void 0 : _a2.name) ?? "";
  }, Wm = () => {
    var _a2;
    return ((_a2 = nd()) == null ? void 0 : _a2.name) ?? "";
  };
  function zm(t) {
    Et.you = t, t ? localStorage.setItem(ol, t) : localStorage.removeItem(ol);
  }
  function nd() {
    var _a2;
    qr();
    const t = (_a2 = al()) == null ? void 0 : _a2.name, e = Et.voices.filter((r) => r.name !== t), n = (r) => {
      const i = $c.findIndex((a) => a.test(r.name));
      return i < 0 ? $c.length : i;
    };
    return [
      ...e
    ].sort((r, i) => n(r) - n(i))[0] ?? al();
  }
  function Hm() {
    return qr(), Et.voices.find((t) => t.name === Et.you) ?? nd();
  }
  function gs(t, e = al()) {
    const n = new SpeechSynthesisUtterance(t);
    return e && (n.voice = e, n.lang = e.lang), Object.assign(n, Um()), n;
  }
  const qm = (t) => gs(t, Hm()), Nl = [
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
  ], Ul = Nl.flatMap((t) => t.tools), _s = Object.fromEntries(Ul.map((t) => [
    t.id,
    t
  ])), Vm = Object.fromEntries(Ul.filter((t) => t.shortcut && !t.disabled).map((t) => [
    t.shortcut.toLowerCase(),
    t.id
  ]));
  function Bl(t) {
    return "$" + t.cost.toLocaleString("en-US");
  }
  function rd(t) {
    return `${t.label} ${Bl(t)}`;
  }
  function Ym(t, e) {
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
  const id = {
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
  }, jm = {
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
  function Gm(t, e, n, r) {
    const i = jm[t];
    if (!i) return false;
    const a = wo(e, n, t);
    for (let c = a.y; c < a.y + a.h; c++) for (let u = a.x; u < a.x + a.w; u++) {
      const h = r(u, c);
      if (h !== null && h >= i[0] && h <= i[1]) return true;
    }
    return false;
  }
  const Xm = (t) => id[t] ?? 1;
  function wo(t, e, n) {
    const r = id[n];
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
  function Km(t, e, n = false) {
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
  function Jm(t, e, n, r, i = false) {
    const a = typeof e == "number" ? e : e.value, c = t.ToolResult;
    if (i && a !== c.TOOLRESULT_NO_MONEY.value) return null;
    if (a === c.TOOLRESULT_NO_MONEY.value) return "Not enough money";
    if (a === c.TOOLRESULT_NEED_BULLDOZE.value) return "Bulldoze first";
    if (a !== c.TOOLRESULT_FAILED.value || n === "query") return null;
    if (n === "bulldoze") {
      const u = t.Tiles;
      return r === void 0 || r === u.DIRT.value ? null : r >= u.WATER_LOW.value && r <= u.WATER_HIGH.value ? "Can't bulldoze water" : null;
    }
    return "Can't build here";
  }
  const sd = "micropolis-sound";
  function Zm() {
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
      const e = JSON.parse(((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(sd)) ?? "{}");
      return typeof e.speakPies == "boolean" && e.speech === void 0 && (e.speech = e.speakPies), delete e.speakPies, {
        ...t,
        ...e
      };
    } catch {
      return t;
    }
  }
  const $t = Rt(Zm()), lr = new td((t) => `/sounds/${t}.mp3`), Oi = new td((t) => `/sounds/${t}.mp3`), Qm = {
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
  }, eg = {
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
  function tg(t) {
    return eg[t] ?? null;
  }
  const $l = (t) => `tools.${t}.label`;
  function ng(t) {
    return typeof t.action == "string" && t.action in _s ? $l(t.action) : t.submenu && t.label ? `pies.${t.label.toLowerCase()}.label` : null;
  }
  const pr = Rt({
    last: ""
  });
  function rg() {
    if (!$t.speech) {
      pr.last = "Speech is off";
      return;
    }
    if ($t.speechSource === "synth" && !globalThis.speechSynthesis) {
      pr.last = "This browser has no speech synthesizer";
      return;
    }
    pr.last = "Trying\u2026", Tr = {
      token: "",
      at: 0,
      heard: false
    }, Wl($l("road"), "Road"), setTimeout(() => {
      pr.last === "Trying\u2026" && (pr.last = "Nothing started in two seconds: the synthesizer may be stuck. Reloading the page usually frees it.");
    }, 2e3);
  }
  let Tr = {
    token: "",
    at: 0,
    heard: false
  };
  const ig = 2e3;
  function Wl(t, e, n = 1) {
    if (!$t.speech || !e) return;
    Oi.stopCut();
    const r = {
      token: t ?? e,
      at: performance.now(),
      heard: false
    };
    Tr = r;
    const i = $t.speechSource === "custom" && t ? tg(t) : null;
    if (!i) return ll(e, n, r);
    od(), Oi.play(i, {
      cut: true,
      volume: Et.volume * n
    }).then((a) => {
      Tr === r && (a ? (r.heard = true, pr.last = `Recording said "${e}"`) : ll(e, n, r));
    });
  }
  function od() {
    const t = globalThis.speechSynthesis;
    return !t || !(t.speaking || t.pending) ? false : (t.cancel(), true);
  }
  function ll(t, e, n) {
    const r = globalThis.speechSynthesis;
    if (!r) return;
    const i = (a = false) => {
      if (Tr !== n) return;
      const c = a ? gs(t, qc() ?? void 0) : gs(t);
      c.onend = () => {
      }, c.volume *= e, c.onstart = () => {
        n.heard = true, pr.last = `Synthesizer said "${t}"${c.voice ? ` (${c.voice.name})` : ""}`;
      }, c.onerror = (u) => {
        u.error !== "interrupted" && u.error !== "canceled" && (pr.last = `Synthesizer could not say "${t}": ${u.error}`);
      }, r.paused && r.resume(), r.speak(c), !a && c.voice && c.voice.localService === false && qc() && setTimeout(() => {
        Tr !== n || n.heard || (r.cancel(), setTimeout(() => i(true), 30));
      }, 1e3);
    };
    od() ? setTimeout(() => i(), 30) : i();
  }
  function ad() {
    var _a2;
    lr.enabled = $t.effects, lr.volume = $t.volume, Oi.enabled = $t.speech;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem(sd, JSON.stringify($t));
    } catch {
    }
  }
  function Gr(t) {
    var _a2;
    Object.assign($t, t), ad(), (t.speech === false || t.speechSource) && ((_a2 = globalThis.speechSynthesis) == null ? void 0 : _a2.cancel(), Oi.stopCut());
  }
  function sg() {
    ad(), qr();
    const t = () => {
      lr.unlock(), Oi.unlock();
    };
    return addEventListener("pointerdown", t, {
      capture: true
    }), addEventListener("keydown", t, {
      capture: true
    }), K.registerSound((e, n) => {
      lr.play(n.replace("-", ""));
    }), () => {
      removeEventListener("pointerdown", t, {
        capture: true
      }), removeEventListener("keydown", t, {
        capture: true
      }), K.registerSound(null);
    };
  }
  function og(t) {
    const e = Qm[t];
    e && lr.play(e[0], {
      speed: e[1] / 100
    });
  }
  function ag(t) {
    var _a2;
    const e = $l(t);
    Tr.token === e && Tr.heard && performance.now() - Tr.at < ig || Wl(e, ((_a2 = _s[t]) == null ? void 0 : _a2.label) ?? t);
  }
  const Vc = 0.6, lg = 1.8;
  function ld() {
    if (!$t.sorry) {
      lr.play("bop", {
        volume: 0.5,
        speed: 0.6
      });
      return;
    }
    const t = Vc * (lg / Vc) ** Math.random();
    lr.play("Sorry", {
      speed: t
    });
  }
  function ko(t) {
    if (!t) return;
    if (!$t.speech) {
      lr.play("woosh", {
        volume: 0.4
      });
      return;
    }
    const e = t.label ?? "";
    Wl(ng(t), t.submenu && e ? `${e}?` : e, t.disabled ? $t.disabledVolume : 1);
  }
  function cg() {
    const t = {
      token: "thanks",
      at: performance.now(),
      heard: false
    };
    Tr = t, Oi.stopCut(), ll("Thank you!", 1, t);
  }
  function ug() {
    lr.play("bop", {
      volume: 0.8,
      speed: 0.7
    });
  }
  function _o() {
    lr.play("bop", {
      volume: 0.6
    });
  }
  function So() {
    lr.play("oop", {
      volume: 0.8
    });
  }
  function dg(t, e, n = 1) {
    const [r, i] = t, [a, c] = e, u = a - r, h = c - i;
    if (u === 0 && h === 0) return [];
    const f = [];
    if (n <= 1) {
      let y = r, m = i;
      const k = Math.sign(u), x = Math.sign(h), b = Math.abs(u), E = Math.abs(h);
      let C = 0, A = 0;
      for (; C < b || A < E; ) A >= E || C < b && (C + 0.5) / b < (A + 0.5) / E ? (y += k, C++) : (m += x, A++), f.push([
        y,
        m
      ]);
      return f;
    }
    const v = Math.ceil(Math.max(Math.abs(u), Math.abs(h)) / n);
    for (let y = 1; y <= v; y++) {
      const m = y / v, k = [
        Math.round(r + u * m),
        Math.round(i + h * m)
      ], x = f[f.length - 1];
      (!x || x[0] !== k[0] || x[1] !== k[1]) && f.push(k);
    }
    return f;
  }
  const zl = "smoke-puff", fg = 1, hg = "airplane", pg = 3, mg = "x11-sprite-plane.png", gg = 48, vg = 48, yg = {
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
    }
  ], wg = {
    schema_version: fg,
    id: hg,
    engineType: pg,
    sheet: mg,
    frameWidth: gg,
    frameHeight: vg,
    defaultMeasurements: yg,
    frames: bg
  }, kg = 1, _g = "helicopter", Sg = 2, xg = "x11-sprite-chopper.png", Tg = 32, Eg = 32, Ag = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: -8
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
  ], Mg = {
    schema_version: kg,
    id: _g,
    engineType: Sg,
    sheet: xg,
    frameWidth: Tg,
    frameHeight: Eg,
    defaultMeasurements: Ag,
    frames: Pg
  }, Cg = 1, Rg = "train", Ig = 1, Lg = "x11-sprite-train.png", Og = 32, Fg = 32, Dg = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: -8
    }
  }, Ng = [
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
  ], Ug = {
    schema_version: Cg,
    id: Rg,
    engineType: Ig,
    sheet: Lg,
    frameWidth: Og,
    frameHeight: Fg,
    defaultMeasurements: Dg,
    frames: Ng
  }, Bg = 1, $g = "ship", Wg = 4, zg = "x11-sprite-ship.png", Hg = 48, qg = 48, Vg = {
    hotspot: {
      kind: "attachment",
      x: 48,
      y: 0
    }
  }, Yg = [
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
  ], jg = {
    schema_version: Bg,
    id: $g,
    engineType: Wg,
    sheet: zg,
    frameWidth: Hg,
    frameHeight: qg,
    defaultMeasurements: Vg,
    frames: Yg
  }, Gg = 1, Xg = "monster", Kg = 5, Jg = "x11-sprite-monster.png", Zg = 48, Qg = 48, ev = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 16
    }
  }, tv = [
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
  ], nv = {
    schema_version: Gg,
    id: Xg,
    engineType: Kg,
    sheet: Jg,
    frameWidth: Zg,
    frameHeight: Qg,
    defaultMeasurements: ev,
    frames: tv
  }, rv = 1, iv = "tornado", sv = 6, ov = "x11-sprite-tornado.png", av = 48, lv = 48, cv = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 36
    }
  }, uv = [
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
  ], dv = {
    schema_version: rv,
    id: iv,
    engineType: sv,
    sheet: ov,
    frameWidth: av,
    frameHeight: lv,
    defaultMeasurements: cv,
    frames: uv
  }, fv = 1, hv = "explosion", pv = 7, mv = "x11-sprite-explode.png", gv = 48, vv = 48, yv = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 16
    }
  }, bv = [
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
  ], wv = {
    schema_version: fv,
    id: hv,
    engineType: pv,
    sheet: mv,
    frameWidth: gv,
    frameHeight: vv,
    defaultMeasurements: yv,
    frames: bv
  }, kv = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAhAAAAAwCAYAAABAM0OWAAAOXElEQVR42u1d7XXjKhAd3tkmsg2kDEtlpAGnDKQynAZchlAZbiApg/cjHi3GfAgJoUGee05Odp3EBsTM3LnAAMBgMBgMBoORCMFDwGDkwzAMuus6aJpmek0pBUqN0DSnp9e7roO2bdkOGQwGw8TpdNI8CoxXgvZASqmHYXh6fRgGthEGg1El/tuaPDCJYLwSlFLO103lgXH8xAm/eDQYjBWZGGdY7FBiONoccSkNtgIxDEPVtsF2Hbd3rbU+nU5aSsljxWCkOtBXD5xSygdHwgTCP1eOGJBchKF24nD0Z5aLQGittZFHMYlgMFIczD1Y6mEYXtJ4pJST80BHwgTC7WiPHIyQMKACcTRixHM6njwwiWAwFmYor0ggTPKAZIqdh588HJlAYD+P1D97iYZJhNsHoO0ziWAwEh3M+fz9kgTCRR5eVYV5dfIAAHA+fx+yj0wi5pMIe6yO6gseOgmgD9OfA/RlK2x2CuPr6+9LOoyu6wDg3278rutAKQV93/NZfwDQGrTvpMKRHKmLNB5pGcOGUgq0pulo9VNsK4O+74VSCq7X94fTOV3XQS4SQSnAoe9DQ68dU38084fiBOJ8/qbv6Cf724Y8oOMoSR4oZwG/Wap+cDRKqUMXUjoqkW7bVthBEUDTPLZtmPhDkCtEIt7eLtC2bTYSYSoaEyvX+0c5+6gyhTbl7A+rJqxAPE7uyf7WSeku8tC2Lby9XYorD1SzgNPppE1VprQj3ws1EOkcc86c/5RIhB3E9ggKfd8LKeUqJQL3UQ3DoH19qD1gk48XrJqUAfU9EDoAbO9cJ2jvecC+79VnVw0CCuTBN9ZHlPT1r/lqKaU290BIKQ+1nupa36e2J4JS5c+7T5i9JwKPfvuqmFLbV+Fr41Hmdy1trn3cscgM6U2UZuCPEQmfM3SRB7gHDkpGTM2p2DURco4XBcOx9kA8zKc9A1jOsTE3CPqIxN7kkGKbkFT6SEQKaaC2Cdk8fXcEAmHHiBo2Ch9i7Gs5hZFioDaZoKY8UMwC7LaYioNZrU9Kqa26GasNnooDshWIvTPxNW0w3wPH2rQJF5HYmzCZ7aASbENKRCyxoXyXiq/ttZ7QoajyzCX2VY99DQpEKonwGTkV5YFqFhCqvmiSCBzbpe19eo4ElgpcCsQujtDyhUuCjusZ+dQ5ChU3fctmVHxRSIlI8UUl7HQtgdhzOXdNn+z+GAUSmfSwAhGf+D5joKg81JoFuArtpBIAqmuvVBSItZkrEpCaJN2QTVNqo0+JmIOt7HBpwA0lY3vM/bVF3Hx32uzRj7lEqMZll+oJhM/JziEPVJSHWD9qUoFSlAifs6UUICgtYaTOCV9Qo7z5FR3uVnaQU2FZokRsMY9s37bGjqnsPcE+remPa0mudFBO6Yfd5hpUkyfjNe/BSD3VQDVr2VJ5yO2QfBknxWdgr1GnOMlQxkNlPlHbA7FkrFzkgfImrZAdr7WxnOvLVpXaWSRiq0CcgyBSOykSIEX/Nv7e/50yj0rHs1QCUXLc/+QkDk3TAH59fv4AwG36+b0io1ZKwTiOJAsH9X0vmqZ5Omdtn3MH+K3zIKWEpmlAKaXX9AmrVeIEWFNYyXdGHJ/LOI6kxhzH9j6OU/vv4619dTSklN7z8JQqXX59/YXLZf84a46tayxD42wX/rKeEbkExtXPUP/X2NpaezLbdL2+A8Dj+Nq+Z4eia3oYhn/tbVtQw+BsR2yMS9ul+XlN0zh9q7r3zRecXW1GXwozl1m7rlsV88w23PsA5jOZ016llPbZ65r2/cllsMagTo7z42NwDjxlItG2rTCLtbjIw/X6PpGHXI6oRMDIQXa2IG0AoLu+h0brWSQiVExnKyertdZIdOzPM0mQ/frPz2eQ+Pj+3vyZEELknte2A2ma5sm5esmDENBJSbI8u+2HctpYaN6tsXv8rtQF2raHYRjA5X+2HG878BgBF9YGXHOeQcLepvWBd5zGDhOU3M8wJU4u7Qu2Hcc2JPwtTaqGYdBLxvvPmgFxEQfEbwW+W9DIqRKJtm0Fyj4h5WGLzN7HlHOQEqoqRN/3AqTUnScLM0lEzAFsmeW4GLwvG8fXbQXCtpdQNp/b0YUyRHveucjD9foOTQNkyYNPfZg7P4Zh0Jhhm76gRFvnKBHbZuvjkxL4e7/JvurZ0sD2O6Yn6LrnMS6phLRtC6fTaRWJwOfRNM2kVqMKYRI8+/+u111/syYeJBOIueuePgXC838NAFkyrS0Chk95ML9vmdmbbD8kIc6RESmqEEgi+r4HKaW+Xj+dJCIWVE2WvjV842y/7itl7fr7LWR21/iESIRNnE3y8PZ2ASHKEIfT6aSXBs3QHLg7Yq8PUx5p2EVc1841nz/0KREQWNJbn7j8C7aWX9sriZsC79Lga5J1s4z++/sVvr7+TraJ1y6cz9/T6ymv+X7ncnmD0+k0EcA1CgQ+i3EcRdM0WkoJSimQUj7MR58yju1A0uAgGNsuYaRumAopELHP2JtI+O62cJGHHJliQD4UPgcX2lATM/pUKTGHnJhCJKQEJ4mIBZRN1SwhHurLh4KwTaRdeyBmy+wZTWEcR6GUimbpPvJQQnVA4uBa0tkDWmttElMzO1dqXPx45syfmBqXl0A0ziW49/frNI/NgLsmsPrew/xuBjycuxlIifjt60X/Bt4L+vv7b1wAX//n62/3RPhmJMQ3uN1O8PFh/+zxd5S6TX3ItQfiHh8fSIAZJ1wbJo0Yln3eRN9QA+glF3OYnTQlmBSHLWa0rwR5QAfqIg+m011q2FqD7jr5JB8mj9mGQPmsFJG4b+x7yMJiROK+PLNp21KJ9OfnD1wubw/Z/9xnugWRNi81c81hx02pIAstWeDOdhyncRyBwkGP0HgtmW9IkkLzwNj34LSBvu+F1lrnmiOuJau2bQXu/VlDiubYbizor+mTY1/UtDE0pOiGNmqX8oNmsjhnLPB3TeVly7bGFQjLgNOk21v097zvqXXW7CsWFIQQIqQ8zMkcli4N+OTDHDIpFTlxmRIhdWxn+lzVJZ8Q8TspU5byUk9hbK3AuezNRR5wya7UfodxHIVNIpCExTLWOVnt3O92xn27dQ+b8SzCujrbdz0fHHOfDaCCqAF07kTLDLh2thtZQo2qWyVPkYSWNM12+trkShi3Dsg5xsxu767L1XohwKoDkVoyutQZc1eVPV+dh63OObvOYGPdhvP5W5/P3xoAnv699vuc38Hz7mabSqpBc8/I71VjIXbxkV0HwlWYZq9z5ZEiUdoY/+KwL+qa82XO09AX9mvOl92mHHMu5EdcS5Nzik3lmMe+mglzS8TXcGPo2udUW1Xlrf1KfAlj4fG1z88f+Pi4PWSHexxfmyNH+45qutZ9tzhC6JMPzZ8vYZ85pcTS2QOOM2YRPz+f8PFx8y5nlFi+iDlg16kkIQTo+/FUcwkD/79HhmAuY/iUB3PJrvSzX9OvOftkfIrKnFMYZrBesmwZ8h+h95NS6pgNrPGXJmlY+qxNm3X59BrmUMwvl1Yf1rZ5b7+4uBNA/DKtNRUmc1e6i5WRfbgyOVA5Dd9rTqZWE/OPVeujVOnUViRcCsTe7cU2hpQH+5puyqWr59pmrB+YYYdU0LWVKNcorqGqrRSqglK7CyNXjKipD3Ypa6gRpuRGmUC4yEOqMedYeoldZGNLiKHPqF1GDJXiDkm5FLNhLOm+11JFyjibxNkmDzU5UN89GDmJ0Jr3WmOTUsrJ/lOeTanbUUO2W2scq+1iqurJAwUFYo7BeMlDwuVYuS5yymngsQttKBtBjPzElAiK/aFyF0aMPPiUB8q3WZZSCLfKaJe0x/ZbthIXyka37n9tNwGn+qPa2lw1gdhLgXAZjG00pnxrG1lqW6ldJV2rjJh6pXoNSgRFArFEeahNxdr6Ns7FBMLiEEuDublkYauXoWe4NXmi5gtzJaI19WOy78Q6P6xARCayy7gMmRmy7qre8eHVdhvnHOWhViUCM3sqBGKt8lCTLB0ipHu2a4t5in4s9PxK2L5P/ayZQFSfzbMCsdyofI4Pg2lOo8p5pCqHg6ola0wJWLiHAJ8bdSWCkgIRUh7MIJRy5JoyifDZP4W5sYWPMFWXvdbuXfOm9jjGBKKwYdjZobn7fG8nYi5bbGFUFCZaTeuQc3bM26QhpHZRCxRUFIiQ8hDKaOeQCcrLGUfa0JcawPGZl7T7oxEICoryaxGI3/qR2qVA7PUQkETEjkoe0YlQNuS5xCFV8aIU3CgoEDHlYY79zCES1G2htuOoeey+rM+15xpHRMZiBcImEPvufoaXyURqWofMmSFSVCL2ViBSlYejkNPQHHsVArGH4khlHxijHP7b6o3x9jUKEAIElUupSsGqhkiyEpkQQuB9J+KOpdXq7ndnwPX6/lD/vus62JNE+K7zLkEect9t0bYtPiYxGRbRufVKsKtb7lV9UJjY4SJExoEIxF6O04f7PeoPRnbkpYxaIO5+J8d79X0v3t4u0LYtGRKxB5H2lEbPeiV3LUHCnlsULqfbOnGornQxg+EgEEWqn6UiVvWxdvA6JJ09EXvsgVi75+GIiJWnPoICcfS9XYwXUyButw+SHR7HURw5C3m4TOhF1WVUIjAj2zP7vFzein6e2Ufse07loUaIJ3X9WGjbVtR4WRWDEWTFFDZQhtrHT+n4SoRxZLd4MS37s7dWAVBdA4CpsNArKw8MBmNzcr6N48Tsx876mCUzSpMIzMZRnSm1Rox2YKogW342kiO8dhgAXlp5YDAYlakOrkIz9nlszv4ZpYHFkUofbyu532avPjIYDEZ28uC6rOoVijkxGBzUGQzG0ZFtE6WvzsLRj00xGCHgkgUfrWMwGEfDn1xvhOuu9q53pUZoGvX0+sNpAQbjBUgEg8FgMBgMBoPBYLw0/gcTjWyen08+0AAAAABJRU5ErkJggg==", _v = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAAgCAYAAAD9qabkAAAHjklEQVR42u1d7XXzKgwWPVkiXcb2GO8C6RiYMZIF7hg4y6Rj6P5IlCgEgzBg0zack1O3tUGgr0cSJgoWNARA398VgIJ3+7MNEVCptwz8TuYCIH1y7nm339u01m++/7C2kyq/xLvze6TP5BqlNxJ5t7/ojCU6WH2wms/+dSSC2D7t1lrUWiP9/Ak0/wYUnqsfvH2U8Pwha1RSCYke+oTGpc8aRoAveinjoxSonwSpjTFqHHWzhqo1/ubIfkznUmT/I0f5tdYYE9JSSrjUGNUyAlwQ+KK7DMgRFmOMatmrDsOg+r5vHqVM0/SSn4it6xr8bVb2JQ/drCoCAEo81dahRGkkssYz5LlC6zvnndb0UETnWsYqZb4UnlCoElvPNfnbrOzHHrgtIHZddzcCt+viE9lacbcyZK7QcuWSKvlahiAXYtfM/fA8hdTzt5LzWkP2P1LgBi0iwb7z+T8AuIiEYQkcKV1JyA0H1sqJ8DWcpgmstff6ujQPwuPBmt4JAbAfhqqJ19zcT9/3MAyD0loH9ym0lPNaS/Z3KZ1M0/T0e9f9g/P5HLxnDe8zDIO60vNAIefzWdUQwlKMCPU1DINyDam1FvthgJxYsAT9XIioP86DuXu2in+n23peNykZ1QJ/c5tPzl0eVIEdWmvsug6pWWuRx1hd12EsXi0Jf2gsRHwKR2IhyRIksnVshwBorUVE3AyixuLsliA1yaakjxb4K33elXOeg1uS29ilEnazOAgAMI4jPIcEZ9X3/SqJIK01TtMEpBBXJHIBgM9VEUho0Ql6lkIfFuA+Z6WUcukwxkRDgqXeKfbcOI5gjCk2pvQZ37x5qJrrkamKMNdia14X9TzknfQhJAeitYghAPK45HXJ60usUCkE4NKBiDQ+AlyKIgDJve5YsYRoSt/uPXfPdmuHwwUlxqgmApIgk9Jr7s73cLjck30+emLJw9I8roV8Hgjgcvf+HIVn66BE8a67vp5DAFqQ2gbApcE1RAwaifpGhPviudcSmrkBcg1SbJ/EUnhK684NgWT9ayjj4XC508GNUc64KeEfd0Bzyh/qMybvvo/r9EobgdhzZASIlq7rxHro9p0cAnRdhwT9XbgLlUtOBG84DRye8U0pPjjqhUUKFADd+4BPoccPhwsej/sXCOxAwyR4npqMpbnS9TRNMI4jGmNUqfEkUHS/PwLAdfzjsYfTqX6CjMsBrUPpDUm3MfjvXjkjRfv+/oLT6VPFkBIleXP576OF66FUDlQK46lDsrBECP0MDZrK+ND97vjuwhhjVCgrOte3r4TZDwNM1opoJiMwjiMMw+DGaC/xYmxN5v5/OFxwvz8+Md+97vs+GJ9K+CHdDcqV0M1NpPYZ+z/FuqG5f319e5XR17fvb8/Kf+WhtfaJv6FGcsf75rmEmFLGSvHXqgaizyDExnD7/kixPNSpj8kPz2mqvolHMNOdNDdGWutFJRHezzAMivrg1y00Em4f4+majGDNxKcPZpJg1niPwVqLxhjFDY7PEMQ8ce1GoYh77dK7pNF+hpAB5HoSaztotM3BxeNx7xX8aZrgfD5HYU/IutLizSk7/Z088NzzD/rmvX8u/OXQv+97cEMiX6WgJPwPJcFC/8sJA0j4aa25R3ZDgZwwiCHZOw9preeaD3UgwIsjkhjG2BoRfUoppbVGmj/Rd70+ini6W8qkr69vOB6vg35/f8Ejjl4GJXNiIanySwQsxQNzhrqwlMeMJVGRE2ah61GoHNd1XVUDTeVg3/g1y8G+3A7RQGOXyIHQOs+FemR8JEYWEZDelBxHAwAa6XrpCUpcDqZpQu4QaE2kebDF2UiqBNTIhPqedSsPa5TAErKyIg+YQoe0IsNLQVCoFJoyNmWiqcX4sbQk5yuB8bZkXKk81OJx7rNuKdTdpBfrc5cDRUpkkaXjIyLy+PxmB5PgXg0kwiApOl4JS20ECnkAbvmvFn/9zVDrt08AuIAxn0+b0ZZ4/piM8+Sdj8fSZFupEDiEBE6nT0VVGNKXe9Iwh55QTX4OAZR+k8ln0WpY1NpzSe1T+GYmOHsgggigBPqYq7/TnoS6COAxv5Sk45K9AFvLTJbc3pBAEVrm3vbiSln6jTDajJM7iZ98nkDq24MEx3N3QkpCAM/r4Cg9w2Dp2L75SRxDzphbO4xc2ecbx3Id6Yui13oNlASIE7z1QQ1bGJKtvFPoHuLHc0x+eTIAISFbUxlLzXlLfpWQfb5dmCP3jyXE8PeuJ2tB8m56quenOjYvvUiPYXKPcypF1xbnCdQ6VzFn3Ne8xid03T8AAHjN06SP3+Kc18h5SWhLORSUaEG8liN5xSY7N8XheS3P71qrLZBIDWv8m9AHzz2UgOIteOSWjgRLkXtJ2FZMX30QvVTMz8cIGYAt2xbHk2+RB5EagVrnQm6V+/mNx88XPbPR9dS1lLRF5d8SifwV9NGSR27hWPDSektt8VZgvqOpZmtpD34oPltzLOmRW3RfLn2t7AeJzbnkUWRb8bd2o6Pms7/D8f09cG2jj1Zq27W/k+H9fZR5bfdegp/dWkQftTzxb/TIDcjP8oTC+6ug3+jjraA/u/0P+rggDXgUNLkAAAAASUVORK5CYII=", Sv = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKAAAAAgCAYAAACVf3P1AAACr0lEQVR42u1bUXKEIAxNOnsv4GTRkwEnoz8bG6nbKqgLbN5Mp2tbnUieL3nBAigUCoVCoXgDsOZk732Sx8451CVV3ALvfUopJQBIAJCMMctnXR3FLeRjAubIlVGheIVH6YkhBCajKOgIkNJwD1v+s5ZbDY7XOVfdYjWdFP4yxgyrgHmb0fr9ycok4255jb9q1G+apqHbDGstWGvBGLNSeWsttEZCjhfwt+gRUbMkfNReYGQSokhm4tbi+Z1J2EI5Xsgn4usFX0q+PxP7S/UlWlDCFfk2ckNEY5oQeaNbybnSBJTiiFqFEMBaC0QE1loIIWze6zuVsHfyVZsQY8yVJmRzxFODow25MSZ57xMRLfeaN/rvMiav4uBYiWj5PGwJvqoMczKXJxgrxUWcfyQhMUacpglYZVgBt1TnznL8n/JJFY8x4rAEvJp88zyf01g/z1+52YMkZPJxCX5XT/gX+TgmbhlaJ1+zCggAP+Q7ETHG0vOaUMKRlK8bF4yIi/LwXK7kGCvLeIwRpRG5Wwn3Kh/H2oufaHYO6L0H5xwQ0SrhkmBHjrmfrHHs8zwjAKTcFV/tjvcqn4ixG2DpguSLnZeA0oXna18x2jmrNBFRyokuS/RZa7FH+eTveiNfcQmW5DhbAZ1zKBPGSZbJ/i+2rb8/sy+a5xll8l/2hPXbdpvbayMoX7UC3DAHbB5754RQ9kLA5hy0tzlfty64B+xxx1vlc0/Z5W1Aub49u917XDDix5JQki/GCIhY7bx5Fppfq6c53yUElE/188XHZ9H4zBehpRKGEFYvMcQYiwbg+TrLfd1RyFftglfkg9XuxUf+c5J0x7Vkyftoec2RDEcxAXlBeMditXX2oQRkY5KrY80IRhJwRKeLNU/7qxEFKBR3uWAln0KhUCgUCoVCoTiCb0mdhBMUJkvTAAAAAElFTkSuQmCC", xv = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAYAAAAAwCAYAAAAYeq1+AAANKElEQVR42u1d25Xbug6FvPKbAq4bSAPzL00Bp4BpYBpIAbIKSAPTQAo4Bcj6nwbSgG8BKQDnw6YMQSBFUnx5TKzlNY7lyHxsABsgSAFUqVKlSpUqVapUqVKlSpUqVapUqVKlyrPKBesY1PGrsl/w9qpSpRo+q++UYjyrEa9jsdP4f/bv+Nm/P6sTcOh3CMNRpUqVSn7t5BC7823bzv+g759h4tu2xc/+HT77d7ADwbHZNvq671T29Tjt3duXlGNRCcdO8kv1v7ixjOYA8NbZX90P+Hn+A+r9E0QBs+G/9TeA8imj/+jKuKf91PGlGIe9vzG3F9evvU48Jgng/fb5rUfFqdTuMH0xO4J84/Ut1o0pavYbwtJBc2xUtEP7+vP8Z2ffufKZlPGC5UcHodqXop+7fwOV4nN5GT6QqcgXm6NHjVKldlPy5d8vZQsUHm4YuJlKft90uhwlAlDsX0r5fI000ColMzN+Fe1Qx0c/i9eWZ00NlRe9mPC/TwdqOibNfErX/PSLZT/mz+TUcHpdjuIAGmIAqfEjjBgfGzCLCULK8iTGP01T4hC9dEMRMgceq6/+qZBmI/K114EQ6ZhUqY+SMedq0MONs6T7FBdLJ6BLc16ipYyCOwBkwKadfexU0BoU4zjiOI5Gzx+e/dsY/EdIBYVaD4jVV7/7YlByk2oeTamPkG3N5SS22ha3XSZb8Ld7g3EcYRxHtMd4ONJ3yGsIHiWkVe28t7fvewQAOJ/P8Ld703p5xQAwGcBTsOPgSskXSquUrY+W81UKMdnSiTjtQhYFcAL8t3uD8/kMyo4om+I3P359+FaQEShEAUxs6PqXGv+u625/3+D7+ffif70MHzQtkIHN6RaXUi0yWf3OIoX28/wHpmlClk3xvXdWkYjBLAQbgcYxuj62bYvTNK0WtvWL2jnmRxqrFBHjWm46j8oW0HFTxl/ZDwCA0+kEAIDDMDR2RI/rsu69sY3hU0DNPUWi/d7r62tTrhLr26WM/+l0UhNGnEA3OwFq/DGpAyjVUIrtQKlKhhrPK05y9tFNqSj+27adMaLXgbLxDnddRgBYkRxGdjLotI7UlIF7igeAa85fMv4rfqB1AsGdVNiJ8FOA4tkcMiew+kLXdaAU5GXN7gqNdNwZQ0BjYzT+VEFSKUNohVfVPgobbkpejk70fY8SydE7gSom+6GIMWX+1E6ez2e+eNw46pb1d6JFAH3fwzAM0LatpwKkZj7awZtL+qZpAuwBmuHuBNTkqcnkq/5u7D+X0mf53dW+CV1oXAZW/BifhP9hGAokBjIGaF56ywmkdQCp05n+7UQ4ioOiw4ayMcrmhMGKPE6HsBMigpzmt1bvpf+bTuxyg2wiFv3jxp9GB1fjf/Fsj9OYbC3KbVyX1griCx9Tg/EHfdsfqzae6QXmNk4G/CNc89ELZqrmhq9vvDitaYRo83JdLqw++Nk8nU43AA0KGYRpmiScL/Qj3J4R2b41YSbkfnMTAxqGYWEg07I673THPJDKM9N+hWH+Vh4bpRBShYsKKOq9GvOt6xkjssVO2Q3jb8mG8q8FbOFfYHclslfkY071lkcCzPg7pLX2zZdUNUPxQvVStd90ves6eH19tbCRLu2+f5djg2OEpn6ordlvq/XtDRABaBdLxYnhXi4dk3OvBOj7fj7Mbsv4r5k/7Dy/536WDD1UjufNFWCmaZrfn7tp5Zh012lEdlvoQ0hYlvkyfMC/8L9FOZwuWthmQzFTAW740eHfnrXljWyo8Ue25KWMP2f+6GwrnEjY/GrbFtWiNM0mKAfL8W57XZErqmtt2xId8Nmpu8i3GyOBrutmjDfDfdz7vrcoEfXLLEStAtKlT1SnZMYZisWFYxfUM9szf5/fX7N+aaFUhd+qDRTYCjy0rVvXKbMDWFd63EozY2AGKU54OwAATjBwJpSZNZtzzxL+KU7CMrtoOrKKeqlDo07ab7HSLQqR1ol4O6iD5VhX65Gm6yb8E0fXhBhn20hAs0YQFC/fchjaK6iGyCzOK9RECigODBr+UuavwLVk/j798KvI6fteHE8a3pqu6xbplfH/1f0AuJ9rhKFSF7R4XAGet0kxIWU0EQBOfY/5KmiOzvNLjSTrT+YFf3nRlxIG7nyFCpXVXO6Fheuhijy6om3mxl+6Hl+W43yLBGYnoNrIsa8pHsCQDjdJCoiyO8aAEoW89safpnwocLquE5m/bPyTtNeYcuAMf+u6TiRFtH++gVl4SEzTVWqc27adjSb2iwF2WNROLybDwhl12nTo5qLp3EYaKVoYf4ecuF4HTYcquo61+nzrehqnq8c+tTM0HaRLXxF7uhsnh9Adk7yyZGTW+dxQSuuvPKZqHxpymnP+sRXYrAht284vPu6666a9GjpnEEps86LUIPGFPMhSTWOeY4obbmhkw5PyoT+Lti+ID2fL0gKlGfthyI0t1hR2OeE0jbl0PU0EsMq/Z6gOgtD5R7cqoO0qiGx1vZmqfcxtslkDCCVSDpSH32Q9IGgljkuFhMZpF4Ejmyq4wvYBIF/wlbDvz/yd52EzBZQS/0pi7nHIVx2UYSOYUA1RQriOapBtqn220z5Bjc9KIf52b1K52m5R5aUbi8COc2Y/FlJeVEpV5V8Y3i4DLRP/8nEcnPjwBV/K/OOkPPVkTLcIfDqdAh+zLuN/m/CE0YMt7EtOgJS25rChcgiMQslW3/d4q6qZ/4LTKYLxZBzHuX2k5Gtud9u2i8/VC9NtSkLTi47nnvcOr6hpONT8LscR9su5kMvk0qfi0LLdy/LCPO2lbaLjKenDNvbD9gMtsJgY+4HmR3+PLezT+VBz1Pc9ro+SzhlPahrPJ86+rjWqUswDSEEvGX/aB0yvuFjAKxrwTRii484VgRouN0zFI0Jb+Dc7gHRtpU7JxtjYG//0jiDmS9/fODpvg31u/Mn3nOWwD0j6QWA7fhfX7DbFKImWx0W1+4+uuvtV+8Ro44WXezWZrH4TJk1hf9yETYUEXxhmrDYhidiugpNy1aHTFy5t1TlKXc7fLuUZR3ebzNjXp7l8+rZtN12qg6jt8q3MO+wDvX4QTEael1jmkn/g//D9/HvlBOyrfWIYGf1uw+YGyJSv1IZTUgRqUKVdk1ROp5Ng4FKdcirjX9oHQBx7Ikd1vTc9znzL+NtjP/743jF5gcfFvt0eEpvqIJvTWS3HNXwIs38nZNwKjlt4u1pYpTtrpRxMk7zSJGUlS6rTFd3uv1UhoZPbuS5NuvOB9Ph32wkfV8ZxRF31jHu1Tyln8Jf/cKAQtpRjnxt/tXdimibrsdiZAtILPzxK6oQdOwzPiqZpWlUWqEhAMxEaBYgNumPg5zWYPjs2JfbJtlaaMtrlPB6zRDEU/9v7AGKvIc33R55GUONmx/y3TphMbYR10XLJj0W9WC8oc+xzgsOZ/6/uh3Nq8RBLiTmL9t94kQ5U38+/V+22r3WOm1LYf49jIY/sc1fUrbwoNWTsNNFEhuCCtviX9SCJ08XP/n2V7lTHmdvl/I/ZNzvajVueR0CGTAOZnMA0TbvSPgEcgJ9cz6SBRUool9Ct5oYQzDLnf2zSgVtSPpdFuJIYkb2i+uRFlwtjx2zrGcrQ0ocIJZ6XeUMhX/Nyz/lfEoxnDOJ08ajcK0NXTJFAZgfgPkCMAWXKF0IzTdPKCdB/bzP/nApgCr23WPUj5EplXJkiAd2iWKhzi1zbzJm++YFIUedltZtcl+5cM/9HxM+x2aczKfrqnqLiTkAisMvdytb3DYy2YM9E5QMWZTLQjfXTtuR6+HUVadekbhezUhaXhbGQ+M/9TOy2bVF3ro7aUauODNfj/ythb6sv5fdVtzgMHgU1wbf0+ylAzInI8eDz6hRi94srwTiOWuP/q/uR7Hm1tF3KKbljPyz7Nx2nTI/5iHy8wxfBYok659+mJqMCZEoBhWLzlZHnBjd3AtLBeXJ4HK+t9AHguvYkfHg6WoyJxvg/C75z9zNlRmH9Gwf3G9jL9/Nv7asM8Sl9zL0I9lgPQQ83R+u+87woNWg8Rxrq+Fz7tuafT95nOibV+LvM2SXi7vJQ5dd2D6jnnxziA/yrGbxctc4556Dcsdc5Ac1xwvgIfQrF/nUPVpGNf8rnEXwFJ1FqeambBC8DDZ9DjMWqSmXS1eDbj9H1r+QEXJ4oFRb/Fy3rtik9Di3cEeqZf8XZM0b0UfYB4Abgb59nrcvWPaUn/2RVRXQPmy9IDw0DuJaGckeQqm24jjxmYxwf+7K+vQwfi8VeuJ2rUzYZerbo4pL01F1LIHovUiCAvBDmtwiWMy9ZF3wfTTSlck3aJqzxn3ABmHIxgfFXqQLwzZ1tuTmXl+EDwVsRqeEN+cxg13tV4/9oktvQIQO5qRQz7jDk8X5VHoNkHuJ1ZoE7/spoeKsxr5LOAakUVK70T5VHkTx26aA34D75KF4ieSniMX0BnVmVKk5+gJ55lfv8qypVCjOe1bhWeQrJ8PjHKlWqVKlSpUoVjfwHayNAk4W2lYEAAAAASUVORK5CYII=", Tv = "" + new URL("../assets/x11-sprite-monster.CQ0rjkuc.png", import.meta.url).href, Ev = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJAAAAAwCAYAAAD+WvNWAAAE20lEQVR42u1c7ZKrIAwNTt9LeDL1ydQn4/4xTjY3+NEaSHbLTGcr1e054eQDpAJ827dpt77v8zAMeRiGvHVl7Me/+JKuxfNbtHme7353pnwOOP24RtP273x2di49puN4F9+LGzulFKQTY4wwjiP0fZ9jjBBjzOM47p+v6xo2Q+a+73/0UxHhMen/0bb/81gr8MkAEAjfHTPyQBwoIo4LsW/9QUtA+L3DMORlWbhNRUHEGGGaph/n0GvWdQ10HD6xfSh57bIsME3T/vkwDDnGCMuyQIxxHxwEhX0AAEgUz6ef4/GZwTQi0TiOovE3g8MwDLAsC6zrCn3f/zcQxOgAAHyAdntKgrsbdej19HvGcQR0XG7zcRz3MaHnvSvajwREjylgBIpCQkFQYdGIRY+PxIOD9rSA0JjU+PSYi17iciZ6DSfA6Ij4ERPFjFyobT8UDtyNpl0hvENKKSBwFAASWJZlFxIVCBobX1IaRKCcpIZ45nn+LxJw3Gh0jvmKaDaDn/Z9knolwXDHpoJHQUl25320H3HfrYPCUfri3suB88h0pV2IRI+nMOTEIww1PMd0lHKPvPwp/LQepSkUswOPPKX3d6L/Ozw6SfkkUoQrnlBSOY8667rCNE37e8n478wEztJwSilIKZdHHu69JVFJTvX0jAzTF7UHFQ+3+VHUKYmHjEFAwWCB/VENhJGHe4DkhVIdwQfrJLyrzWBoHUELYCyWpRRAa42zwp/UbaqpuFTPHY3HEX4+DmwG+vksrLSGgCGUguTGx4E5CPEShqwppNIMR5osUFGd1UIFLirrQBQzFQsvpGndWgP72UW5VCfxviOwFyJRFfGU1oKucrHAA/GmlC5j18TdPRGhjmogPiU21MKdVWorPLCsuCMeTdzhU08orZuUZgSGItBtLi1SmHXM4UkiV0KoVHi2FpBXHhYwv7RJ8vUIjEhIZPubLYjoKgeh0MVBMcFDwivYvG0Ke6ewJjcDSySCpShknYMFvF3NAcIIhOsOfPUTGm77uDtZELD/SbyPCSilFPjWCX6/hd+ZtzYQpa0sZ8sUrSKoBbxqWyeuTjFrr07/Nuyt8Xa1PYOT7PvedDqQagqK3VIN1wJv15JsjLF4Y9V6XWEB99WFUE28oSbBs/029O6w1TUhi7hb4u1aejElZEU8vw23Nt5qAiqtT1hv3nDXxqsqIFpMH214slZEe8PdEm+zCFTIyeY92gvukohcFdFSkcc3OwlL7GZqCY+4b2D2UQMhoZIns7BqTjyecEuY6funxVNFQJifjzZ5W0wFXnFTzDXwvloS9DQb84ab71XXSrWvlgStbSr7ALvZwl8bq7qAeF4WPDd4EIx17K3s3Gwl+uli7ou9Ddauhld4bEfYrS18XsCqNg5VaiC6pcCL9/LfXVnG3xJrp+0VdBeip20bnvGznaDZpYCk2YDH2ZYn/C3wdjVIeRSPNDBeNtLXxKsiIJqP6eNdvDXEbp0D2rsF3k7bC7w26RcmViNQ6Rcx2jMwtVlYSimwp4q6TF/eZo8t8KqmMDJzcScebxzmecbHL1d9iohqET1Nk9vCmXFwlXJrYlZdSHzyR/wtBoSuBXngQZ8dtKWzrPW4vSoC+rb24gfy1H13KcxzI14M2l6sVb+5H4Avhy+Hv+0FXx6n7R/TxFVLNfJEQgAAAABJRU5ErkJggg==", Av = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAASAAAAAwCAYAAACxIqevAAAIBklEQVR42u1dWXbsKgzEd33Zx10GyTKyj7c/7kfifhhrBAnobukcn87goexGRUkInFJYWFhYWFhYWFhYWJiJlZRKSanEkwgLexKHFe+bUzm3+vfAPw9//dn+LLUjmn2Ye8NGGubx1df+Sk7lPPY8d/v76DVQx8w/56wxeD43y2uUlMox0ednPKOwlY5dUimlv9ccPV7TO156/VRtgl6zJoBLj8uEOL2K4oIv0dfT4P/OH1MUTo+SsTpf2BuSUC/xeJBPt7MLyaIlsBGiofBo9tHi5/4GkZ8H+fTgDwtDcwmi3qzY9o4m+IUkVPIvcTaKCFVahvg59SJx/IcyrBQRid8wiT1LfYV6evG8ySgJzVI9avwCEjr3o8jHijyp43ucGToGusa5X0tWns/f0tr7DAJ6M8IiHbjYhyweSojdJ+8VMtROZ600RsKxnZRSENGbhGJonqHsM9xLqjhEBZVC39/OivWmCgjls0vopMUfNqORTUzc1oli6TXPHEnbSFaQTzd+IBSzUG7aY0fwW4Zp4fRhtwY5m+TE+Z1TIZQqJyR03np/aOvFL8lPtaNZZvgzvPV0Mhr8EgLBckKP+y2pnEnq7/xRtKOF2/lPhGA2pOBJQK1SuVXLFpkjtQ5M1c7cHBdzsqIb5SE3IX5pY4bw30aWCl+xiw2H7xIacfkgMHR9R8d/NpaWOATmiNOGqvM9LMFwQ0TGqobB8Ex0nZqESl/tTPszVNSoLU1owyfu3rT1R+RzSfrRLquk9Cj+MEuFk2W9/40EZuaFIBIqBDml/z/b43vCk9GGitW3oESa4BqZ27mM7oEtQBSGWL25HFUie5Gy2ZqMsPzBDhW3ovAKIRcoBFt5bxwRPX5u8yAJDuUsGhVGFD2KU/sMrPBjUz56jC1cNCbLFcSwFRlx5PNMRIQpHOoep4+QIUnjG0kieSTvBkTN8r5gYJ7dlBCXmOOF4afajYWNVl6Lw6vy5OEV1JAwlbDN/CMBibSJTY6IZmLnlBCoioQVxFzuaTSHJcmhYfVAZJFiwkeu2NCQycO0BN5LkJb4tSHYSrXifm1WIeS9wrHbyBBDQFxINjUHlK6kghbtlXs4Rqo9QcJ6tNFxlcyaMI4kuQTnmTQq6Ny/ViJQoppSKuf/6s/e0bOVs9bb+3iavM+uOSGUSPKdVERqaeH8Ku75SsJiqv7H8juT1jFRf2dJtxphu5C143fUzt/qIo8CEN4k/M8dgj0hAXHhI7sBimJ1zgpqrC3mS16IqCmyTlBrcg8WyWCwhsrgfi7kIMQPqQdONZ2bNf5ZhhZZeuDXJGh3HBXrJqHiN5zNKoKC/50Lf6XFjEvwG4QZVslZiii0+FtVo/0/2F6T30JyI/gt8mGuCmiVYnBRc3mN8rn0KlzolZERs4zX2HgT/e2ZaxOqaSxP1XufKCEl//COUlkRhj0ZAVGJ2ZFtShI6X5PkoMzVhpNONUHUwutStSNdXsRL1VELx0uGysmixJJKN4mmOQvLafFr7bB0atEFjzkLeku+lOMrHSfu4/j5+fxUPcTjd0H03+Nd1c8ngwW4p8sOn81new+Di7pDjnEuhA7hh87fLjSPfXf1c7HCD91Djb9uv6dz/v3679A6NXVMfQ/g8/nFxy0w77UIPYd/qaLgRmG2UUBM4eFtS8xIkrMaassDWCVKfR/Zr6qby/tAy6pqVAwafjmrUO7c0tfraEMnMARLa3J3Zuf3wC8NvXZLQEsxk0PYE+aHUQR0wZIAAsowCVEVvqMNFzs3hl+LAyxUnISfIqfv/EF+948h+5TcVlH0yHN5YvUjorz3nDCyijvLcz4ezoydi8VHzAeDCMgVN5B4pvBrek2uhKCnV8aKEVlsBR89kswJkxCHp+NHjdFOpKko5JuFDXQ8hgRb5YPNx+J6dE3PKjmXFL8k3OTISRUiMktc3Gajj6otRiV5Lba/mrRiaQ+kd4OmZ1Bx/oovGs3rYAuMZfjeoHyQVz5Fi1+lgpT3JVFAOzjxqhKPFcrpz7sSEDaK0pKSVo6b48RGd+rRttz0Lp/N/5U90HGkw2o074b/83c7KkLJd/IEz5V+RqBuRJTgZ+NWxY0UA0Lzx3qfP7Qved40fzoQ10ZC7UgbUubXAN5hNrF0EmkbdpFLlU6siIaeqQh/ZvAn2eTWXgXErfQoydFA+7UTXaFjdkv6osWYQTavn6eCnBZyTIiAsIYyS+5TKzGy+DO91rMFAY3mMTTXl76kcFenluIPe5GkmKR+iiIbbkH2GQoIWrcZ3AfBT63DTFVMQ2s5e6kAyXeibYce+Gf6RhDTiygfqiGPvo7Zew4Y9yYMboIlN19MSkCjyq13lULJcSteMb0qjxT2RgQkfqle8ZldfXkVT9G/Dueh/hSz3C+jggPv0moX9Jc6OYSfIyYP/N3fWxBRmAUxaF8ouEL9iELP1B/CWKmHZ8QfqYywtyE7LnwZ6Y3FdUIOC9tLr00t1TGCf0V9UiiisCAggjyoXNFuzjeCfwfy8bY/4XZhXnL8LPY8P61kOrTEhGUIwBUaShQbRRwa/D3LaayaxhFzysKGYnSvBmShgERvXbVWcAmvMWrDL2iW+yj+Wepn5G0dEboFkbwkfpXjepYRpOb980n2eh/p8L12lcWwsLBO9TJKPtjL+zzxX4bUhTkZbOi+HV5f0aFo8Ie6CQuVJiAIa8eoc0AQaVgrq1mOPYM0gpjCwhY61G4OuDshxChYWJiheSwCHxYWFhbmYP8A30eM9u9EhssAAAAASUVORK5CYII=", Pv = {
    "x11-sprite-plane.png": kv,
    "x11-sprite-chopper.png": _v,
    "x11-sprite-train.png": Sv,
    "x11-sprite-ship.png": xv,
    "x11-sprite-monster.png": Tv,
    "x11-sprite-tornado.png": Ev,
    "x11-sprite-explode.png": Av
  }, cd = [
    wg,
    Mg,
    Ug,
    jg,
    nv,
    dv,
    wv
  ];
  function Mv(t) {
    const e = t.sheet ? Pv[t.sheet] ?? t.sheet : "";
    return {
      ...t,
      sheetUrl: e
    };
  }
  const Cv = cd.map(Mv), Rv = Object.fromEntries(cd.filter((t) => t.engineType != null).map((t) => [
    t.engineType,
    t.id
  ]));
  function ud(t, e) {
    return t !== "classic" ? null : Cv.find((n) => n.id === e) ?? null;
  }
  function Iv(t, e) {
    const n = Rv[e];
    return n ? ud(t, n) : null;
  }
  function Lv() {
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
  function Ov(t) {
    return t.zoom * t.tileWidth;
  }
  function Fv(t) {
    return t.zoom * t.tileHeight;
  }
  function Dv(t, e) {
    return t.frames.find((n) => n.index === e) ?? t.frames[0];
  }
  function _a(t, e) {
    const n = Dv(t, e);
    return {
      ...t.defaultMeasurements,
      ...n == null ? void 0 : n.measurements
    };
  }
  function No(t, e) {
    return e === zl ? Lv() : ud(t, e);
  }
  function Nv(t, e) {
    var _a2, _b2;
    const n = No(e.packId, e.manifestId);
    if (!n) return null;
    const r = Ov(t), i = Fv(t), a = e.xHot ?? ((_a2 = _a(n, e.frame).hotspot) == null ? void 0 : _a2.x) ?? 0, c = e.yHot ?? ((_b2 = _a(n, e.frame).hotspot) == null ? void 0 : _b2.y) ?? 0, u = e.scale ?? 1, h = n.frameWidth * r * u, f = n.frameHeight * i * u, [v, y] = t.worldPixelToScreen([
      e.worldX,
      e.worldY
    ]), m = {
      x: v - a * r * u,
      y: y - c * i * u,
      w: h,
      h: f
    }, k = _a(n, e.frame), x = Object.entries(k).map(([b, E]) => ({
      id: b,
      x: m.x + E.x * r * u,
      y: m.y + E.y * i * u
    }));
    return {
      bounds: m,
      attachments: x
    };
  }
  function Uv(t, e) {
    const n = /^#([0-9a-f]{6})$/i.exec(t ?? "#ffffff"), r = n ? parseInt(n[1], 16) : 16777215;
    return [
      (r >> 16 & 255) / 255,
      (r >> 8 & 255) / 255,
      (r & 255) / 255,
      e
    ];
  }
  function Bv(t, e) {
    var _a2, _b2;
    const n = e.devicePixelsPerTile() / e.tileWidth, r = [];
    for (const i of t) {
      const a = No(i.packId, i.manifestId);
      if (!a) continue;
      const c = a.frames.find((C) => C.index === i.frame) ?? a.frames[0], u = {
        ...a.defaultMeasurements,
        ...c == null ? void 0 : c.measurements
      }, h = i.xHot ?? ((_a2 = u.hotspot) == null ? void 0 : _a2.x) ?? 0, f = i.yHot ?? ((_b2 = u.hotspot) == null ? void 0 : _b2.y) ?? 0, v = n * (i.scale ?? 1), [y, m] = e.worldPixelToDevice(i.worldX, i.worldY), k = y - h * v, x = m - f * v, b = a.frameWidth * v, E = a.frameHeight * v;
      if (i.manifestId === zl) {
        r.push({
          x: Math.round(k + b / 4),
          y: Math.round(x + E / 4),
          w: Math.round(b / 2),
          h: Math.round(E / 2),
          color: Uv(i.tint, i.opacity ?? 0.7)
        });
        continue;
      }
      !a.sheetUrl || !c || r.push({
        sheetUrl: a.sheetUrl,
        x: Math.round(k),
        y: Math.round(x),
        w: Math.round(b),
        h: Math.round(E),
        srcX: c.atlas.x,
        srcY: c.atlas.y,
        srcW: a.frameWidth,
        srcH: a.frameHeight,
        opacity: i.opacity,
        rotation: i.heading
      });
    }
    return r;
  }
  const $v = (t) => t.flag === true || t.type === "boolean";
  function Wv(t, e = []) {
    const n = (r) => {
      const i = r.oneOf ? r.oneOf.join("|") : r.name.toUpperCase(), a = $v(r) ? r.type === "boolean" ? `--${r.name}` : `--${r.name} ${i}` : i;
      return r.optional ? `[${a}]` : a;
    };
    return [
      t,
      ...e.map(n)
    ].join(" ");
  }
  function zv(t) {
    const e = t.startsWith("$") ? /^\$[0-9a-f]+$/i.test(t) ? parseInt(t.slice(1), 16) : NaN : t.trim() === "" ? NaN : Number(t);
    if (!Number.isFinite(e)) throw new Error(`${t} is not a number`);
    return e;
  }
  function Hv(t, e, n = {}) {
    const r = {};
    for (const i of Object.keys(n)) if (!e.some((a) => a.name === i)) throw new Error(`${t} has no ${i}`);
    for (const i of e) {
      const a = n[i.name];
      if (a == null) {
        if (!i.optional) throw new Error(`${i.name} is missing: ${Wv(t, e)}`);
        continue;
      }
      if (i.type === "boolean") {
        if (typeof a != "boolean") throw new Error(`${i.name} is true or false`);
        r[i.name] = a;
      } else if (i.type === "number" || i.type === "integer") {
        const c = typeof a == "number" ? a : zv(String(a));
        if (i.type === "integer" && !Number.isInteger(c)) throw new Error(`${i.name} is a whole number`);
        r[i.name] = c;
      } else r[i.name] = String(a);
      if (i.oneOf && !i.oneOf.includes(String(a))) throw new Error(`${i.name} is one of ${i.oneOf.join(", ")}`);
    }
    return r;
  }
  function Sa(t, e) {
    return `commands.${t}.${e}`;
  }
  class qv {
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
      const n = Vv(e);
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
        i = Hv(e, r.args, n.args ?? {});
      } catch (v) {
        return {
          handled: false,
          message: v.message
        };
      }
      const a = {
        ...n,
        ...i ? {
          args: i
        } : {},
        commandId: e,
        now: n.now ?? Date.now()
      };
      if (!this.isEnabled(e, a)) return {
        handled: false,
        message: `Command disabled: ${e}`
      };
      if (n.source === "llm" && this.requiresApproval(r, a)) {
        const v = await this.propose(e, a);
        return {
          handled: true,
          message: `Command proposal queued for approval: ${v.id}`,
          data: v
        };
      }
      const c = await r.run(a), u = this.normalizeResult(c), h = u.undo ?? ((_a2 = r.undo) == null ? void 0 : _a2.call(r, a));
      h && this.undoStack.push(h);
      const f = {
        command: r,
        context: a,
        result: u
      };
      return this.emit(f), u;
    }
    async dispatchShortcut(e, n = {}) {
      const r = this.shortcuts.get(cl(e));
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
      const a = await this.preview(e, i), c = {
        id: Yv(e),
        commandId: e,
        label: r.label,
        labelKey: r.labelKey,
        icon: r.icon,
        actor: i.actor,
        reason: i.reason,
        context: i,
        preview: a,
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
      for (const r of n) this.shortcuts.set(cl(r), e.id);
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
  function cl(t) {
    return t === " " ? "space" : t === "+" ? "plus" : t.split("+").map((e) => e.trim()).filter(Boolean).map((e) => {
      const n = e.toLowerCase();
      return n === "cmd" || n === "command" ? "meta" : n === "ctrl" ? "control" : n === "esc" ? "escape" : n === "space" ? "space" : n === "plus" ? "plus" : e.length === 1 ? e : n;
    }).sort((e, n) => jc(e) - jc(n) || e.localeCompare(n)).join("+");
  }
  function Vv(t) {
    return {
      ...t,
      labelKey: t.labelKey ?? Sa(t.id, "label"),
      descriptionKey: t.descriptionKey ?? (t.description ? Sa(t.id, "description") : void 0),
      groupKey: t.groupKey ?? (t.group ? Sa(t.id, "group") : void 0)
    };
  }
  function Yc(t) {
    const e = [];
    return t.altKey && e.push("alt"), t.ctrlKey && e.push("control"), t.metaKey && e.push("meta"), t.shiftKey && e.push("shift"), t.key === " " ? e.push("space") : t.key === "+" ? e.push("plus") : e.push(t.key.length === 1 ? t.key : t.key.toLowerCase()), cl(e.join("+"));
  }
  function jc(t) {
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
  function Yv(t) {
    const e = Math.random().toString(36).slice(2, 8);
    return `${t}:${Date.now().toString(36)}:${e}`;
  }
  function jv(t, e, n = {}) {
    return {
      stream: t,
      timebase: e,
      devices: n,
      events: []
    };
  }
  const Gv = /* @__PURE__ */ new Map();
  function Uo(t) {
    return Gv.set(t.name, t), t;
  }
  Uo({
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
  Uo({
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
  Uo({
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
  const dd = "command";
  Uo({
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
  function Xv(t, e) {
    return t.subscribe(({ command: n, context: r, result: i }) => {
      r.source === "replay" || (i == null ? void 0 : i.handled) === false || e(dd, "do", n.id, JSON.stringify(r.args ?? {}), String(r.source ?? ""), String(r.actor ?? ""));
    });
  }
  class Kv {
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
      return (_a2 = this.stop) == null ? void 0 : _a2.call(this), this.stop = Xv(e, (n, r, ...i) => {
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
      const n = jv(e, this.timebase, {
        [dd]: {
          dialect: "command"
        }
      });
      return n.events = [
        ...this.events
      ], n;
    }
  }
  const Wt = new qv();
  let fd = () => 0;
  function Jv(t) {
    fd = t;
  }
  const Zv = new Kv(() => fd(), 1).attach(Wt), vs = [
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
  ], hd = Object.fromEntries(vs.map((t) => [
    t.id,
    t
  ])), pd = 1023, Qv = 816, ey = 0, ty = 2, ny = 20, ry = 48, Gc = 4096, Xc = 8192, iy = 42;
  function sy(t, e, n) {
    const r = Math.floor(e.length / n), i = (y) => y === ey || (y & (Gc | Xc)) === (Gc | Xc), a = (y, m) => {
      if (y < 0 || m < 0 || y >= r || m >= n) return false;
      const k = e[y * n + m] & pd;
      return k >= ty && k <= ny;
    }, c = [], u = [];
    for (let y = 0; y < r; y++) for (let m = 0; m < n; m++) i(e[y * n + m]) && (u.push([
      y,
      m
    ]), (a(y - 1, m) || a(y + 1, m) || a(y, m - 1) || a(y, m + 1)) && c.push([
      y,
      m
    ]));
    const h = c.length ? c : u;
    if (!h.length) return {
      ok: false,
      why: "There is nowhere here that can flood"
    };
    const [f, v] = h[Math.floor(Math.random() * h.length)];
    return t.setTile(f, v, ry), t.floodCount = 30, t.sendMessage(iy, f, v, true, true), {
      ok: true
    };
  }
  const oy = 5, ay = 6, Kc = (t, e) => {
    try {
      return (t.getActiveSprites() ?? []).some((n) => n.type === e && n.frame !== 0);
    } catch {
      return false;
    }
  }, Jc = (t) => {
    if (!t) return 0;
    let e = 0;
    for (let n = 0; n < t.length; n++) e = e * 31 + t[n] | 0;
    return e;
  };
  function Zc(t, e, n, r) {
    if (!t) return n(), {
      ok: true
    };
    const i = Jc(t);
    for (let a = 0; a < e; a++) if (n(), Jc(t) !== i) return {
      ok: true
    };
    return {
      ok: false,
      why: r
    };
  }
  const Hs = {
    ok: true
  }, ul = [
    {
      id: "monster",
      label: "Monster",
      make: (t) => Kc(t, oy) ? {
        ok: false,
        busy: true,
        why: "The monster is still about"
      } : (t.makeMonster(), Hs)
    },
    {
      id: "fire",
      label: "Fire",
      make: (t, e) => Zc(e, 40, () => t.makeFire(), "Nothing here will burn")
    },
    {
      id: "flood",
      label: "Flood",
      make: (t, e, n) => {
        const r = Zc(e, 20, () => t.makeFlood(), "");
        return r.ok || !e ? r : sy(t, e, n);
      }
    },
    {
      id: "meltdown",
      label: "Meltdown",
      make: (t, e) => e && !e.some((n) => (n & pd) === Qv) ? {
        ok: false,
        why: "There is no nuclear power plant to melt down"
      } : (t.makeMeltdown(), Hs)
    },
    {
      id: "tornado",
      label: "Tornado",
      make: (t) => Kc(t, ay) ? {
        ok: false,
        busy: true,
        why: "The tornado is still about"
      } : (t.makeTornado(), Hs)
    },
    {
      id: "earthquake",
      label: "Earthquake",
      make: (t) => (t.makeEarthquake(), Hs)
    }
  ], xo = [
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
  function Or(t, e = false) {
    if (typeof t.syncViewportScreenScale == "function") {
      t.syncViewportScreenScale(e);
      return;
    }
    const n = t.canvas;
    if (!n) return;
    const r = n.getBoundingClientRect(), i = r.width > 0 ? r.width : n.clientWidth, a = r.height > 0 ? r.height : n.clientHeight;
    if (i <= 0 || a <= 0) return;
    const c = n.width / i;
    if (typeof t.setScreenSize == "function" && t.setScreenSize.length >= 3) {
      t.setScreenSize(i, a, c, e);
      return;
    }
    const u = t.viewport.zoom;
    if (u <= 0 || c <= 0) return;
    const h = t.atlasTileWidth * 4 * t.zoom / c;
    t.viewport.setScreenSize(i, a), t.viewport.configure({
      tileWidth: 1,
      tileHeight: 1,
      screenZoomFactor: h / u
    });
  }
  function bi(t) {
    if (typeof t.cssPixelsPerTile == "function") return t.cssPixelsPerTile();
    const e = t.canvas;
    if (!e) return 0;
    const n = e.getBoundingClientRect(), r = n.width > 0 ? n.width : e.clientWidth;
    return r <= 0 ? 0 : t.atlasTileWidth * 4 * t.zoom / (e.width / r);
  }
  function ly(t, e, n) {
    if (typeof t.panToKeepWorldAtScreen == "function") {
      t.panToKeepWorldAtScreen(e, n);
      return;
    }
    t.viewport.panToKeepWorldAtScreen(e, n);
  }
  const To = 3, cy = 9, md = 2e3, gd = (t) => t >= md ? Math.min(10, t / 600) : Math.max(0.4, Math.min(1.5, t / 600)), vd = 8, uy = 2;
  let yd = vd;
  function dy(t) {
    yd = Math.max(3, Math.min(30, t));
  }
  const bd = (t) => t >= md ? yd : To, Qc = (t) => {
    const e = Math.max(0, Math.min(1, t));
    return e * e * e * (e * (e * 6 - 15) + 10);
  };
  function ro(t, e = To) {
    if (t < 0 || t >= e) return 0;
    if (e <= To) return Math.sin(Math.PI * t / e);
    const n = Math.min(uy, e / 4);
    return Math.min(Qc(t / n), Qc((e - t) / n));
  }
  function wd(t, e, n = 0, r = To) {
    if (t < 0 || t >= r) return null;
    const i = cy * e * ro(t, r), a = 1 + 0.25 * Math.sin(n * 2.399), c = n * 1.618, u = 0.6 * Math.sin(2 * Math.PI * 13 * a * t + c) + 0.4 * Math.sin(2 * Math.PI * 21 * t + 1.3 + 2 * c), h = 0.6 * Math.sin(2 * Math.PI * 11 * a * t + 0.7 + 3 * c) + 0.4 * Math.sin(2 * Math.PI * 17 * t + 2.1 + c);
    return [
      i * u,
      i * h
    ];
  }
  function Hl(t, e, n = performance.now(), r = 0) {
    const i = gd(e), a = bd(e);
    let c = 0;
    const u = () => {
      const h = wd((performance.now() - n) / 1e3, i, r, a);
      if (!h) {
        t.style.transform = "", c = 0;
        return;
      }
      t.style.transform = `translate(${h[0].toFixed(2)}px, ${h[1].toFixed(2)}px)`, c = requestAnimationFrame(u);
    };
    return c = requestAnimationFrame(u), () => {
      cancelAnimationFrame(c), t.style.transform = "";
    };
  }
  function fy(t, e, n) {
    const r = [
      ...t.querySelectorAll("[data-shake]")
    ].map((i, a) => Hl(i, e, n, a + 1));
    return () => r.forEach((i) => i());
  }
  const kd = [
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
  ], Ss = [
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
  ], _i = 128, os = 960, _d = 10, vt = {
    melting: false,
    rule: "melt",
    flow: -7,
    edges: "wrap",
    steps: 1,
    offset: 0,
    quakeEnergy: 10,
    quakeSeconds: vd,
    quaking: false
  }, dl = /* @__PURE__ */ new Set();
  function hy(t) {
    return dl.add(t), t({
      ...vt
    }), () => void dl.delete(t);
  }
  const Bn = () => dl.forEach((t) => t({
    ...vt
  }));
  function py(t, e) {
    var _a2;
    const n = t == null ? void 0 : t.micropolis;
    n && (vt.melting = n.heatSteps > 0, vt.rule = n.heatRule === 1 ? "eco" : "melt", vt.flow = n.heatFlow, vt.edges = ((_a2 = Ss.find((r) => r.wrap === n.heatWrap)) == null ? void 0 : _a2.id) ?? "wrap", n.heatSteps > 0 && (vt.steps = n.heatSteps), Bn());
  }
  const Bo = (t, e, n) => Math.max(e, Math.min(n, Math.round(t)));
  function my(t, e) {
    vt.flow = Bo(e, -_i, _i), t.micropolis.heatFlow = vt.flow, Bn();
  }
  function gy(t, e) {
    vt.edges = e, t.micropolis.heatWrap = Ss.find((n) => n.id === e).wrap, Bn();
  }
  function vy(t, e) {
    vt.steps = Bo(e, 1, _d), vt.melting && (t.micropolis.heatSteps = vt.steps), Bn();
  }
  function yy(t, e, n) {
    vt.offset = (Math.round(n) % os + os) % os, vt.melting && e && Sd(t, e, vt.offset), Bn();
  }
  function Sd(t, e, n) {
    e.tileRotate && t.rotateMapTiles(e.tileRotate), e.tileRotate = n, n && t.rotateMapTiles(-n), t.render();
  }
  function by(t, e, n) {
    const r = t.micropolis;
    vt.rule = e, !vt.melting && n && Sd(t, n, vt.offset), r.heatRule = e === "eco" ? 1 : 0, r.heatFlow = vt.flow, r.heatWrap = Ss.find((i) => i.id === vt.edges).wrap, r.heatSteps = vt.steps, vt.melting = true, t.render(), Bn();
  }
  function wy(t, e) {
    const n = t.micropolis;
    (e == null ? void 0 : e.tileRotate) && (t.rotateMapTiles(e.tileRotate), e.tileRotate = 0), n.heatSteps = 0, vt.melting = false, t.render(), Bn();
  }
  const ky = [
    1e4,
    1e5,
    1e6
  ], _y = 2e9;
  function xd(t, e) {
    const n = t.micropolis, r = Math.max(0, Math.min(_y, Number(n.totalFunds) + Math.round(e)));
    return n.setFunds(r), t.render(), r;
  }
  const Sy = 1e4;
  function xy(t, e = Math.random) {
    const n = xd(t, Sy), r = e() < 0.25;
    return r && t.micropolis.makeEarthquake(), {
      funds: n,
      quake: r
    };
  }
  const as = /* @__PURE__ */ new Set();
  function Ty(t) {
    return as.add(t), () => void as.delete(t);
  }
  function Ey(t) {
    vt.quakeEnergy = Bo(t, 1, 10), Bn();
  }
  function Ay(t) {
    vt.quakeSeconds = Bo(t, 3, 30), Bn();
  }
  let Jr = null;
  function Py() {
    Jr == null ? void 0 : Jr();
  }
  const My = (t) => 2e3 + 400 * t, eu = 1023, tu = 20, Cy = 44, Ry = 56, Iy = 2048, Ly = 4096;
  function Oy(t, e = Math.random, n = setInterval, r = clearInterval, i = () => Date.now()) {
    const a = t.micropolis, c = t.mapData, u = vt.quakeSeconds, h = 0.3 + 0.7 * (vt.quakeEnergy - 1) / 9;
    if (dy(u), vt.quaking = true, Bn(), a.makeEarthquake(), as.forEach((C) => C(My(vt.quakeEnergy))), !c) {
      const C = setTimeout(() => {
        Jr = null, vt.quaking = false, Bn();
      }, u * 1e3);
      return Jr = () => {
        clearTimeout(C), Jr = null, vt.quaking = false, as.forEach((A) => A(0)), Bn();
      }, 0;
    }
    const f = [];
    for (let C = 0; C < c.length; C++) (c[C] & eu) > tu && f.push(C);
    for (let C = f.length - 1; C > 0; C--) {
      const A = Math.floor(e() * (C + 1));
      [f[C], f[A]] = [
        f[A],
        f[C]
      ];
    }
    const v = 0.05, y = Array.from({
      length: Math.ceil(u / v)
    }, (C, A) => ro(A * v, u)).reduce((C, A) => C + A, 0), m = (C) => {
      let A = 0;
      for (let N = 0; N * v < Math.min(C, u); N++) A += ro(N * v, u);
      return h * (C >= u ? 1 : A / y);
    }, k = i();
    let x = 0, b;
    return Jr = () => {
      r(b), Jr = null, vt.quaking = false, as.forEach((C) => C(0)), Bn();
    }, b = n(() => {
      const C = (i() - k) / 1e3, A = Math.floor(f.length * m(C));
      for (; x < A; x++) {
        const N = f[x];
        if ((c[N] & eu) <= tu) continue;
        const T = e() < 0.15 + 0.3 * ro(C, u);
        c[N] = T ? Ry + Math.floor(e() * 8) | Iy : Cy + Math.floor(e() * 4) | Ly;
      }
      t.syncMapViews(), t.render(), C >= u && (r(b), Jr = null, vt.quaking = false, Bn());
    }, 100), Math.floor(f.length * h);
  }
  let xa = false;
  function Fy() {
    if (!xa) {
      if (Wt.get("sim.toggle-pause")) {
        xa = true;
        return;
      }
      Wt.registerAll(Dy()), xa = true;
    }
  }
  function Dy() {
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
            oneOf: Ul.filter((t) => !t.disabled).map((t) => t.id)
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
        enabled: hn,
        run: (t) => {
          const e = t.simulator.micropolis, n = t.simulator.micropolisengine, r = t.args, i = e.getTile(r.x, r.y) & 1023, a = n.WORLD_W, c = n.WORLD_H, u = Gm(r.tool, r.x, r.y, (y, m) => y < 0 || m < 0 || y >= a || m >= c ? null : e.getTile(y, m) & 1023), h = e.doTool(Ym(n, r.tool), r.x, r.y);
          t.simulator.render();
          const f = Jm(n, h, r.tool, i, u);
          return {
            handled: h.value === n.ToolResult.TOOLRESULT_OK.value,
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
        enabled: Ta,
        preview: ({ simulator: t }) => ({
          label: (t == null ? void 0 : t.paused) ? "Resume simulation" : "Pause simulation"
        }),
        run: ({ simulator: t }) => {
          t && t.setPaused(!t.paused);
        }
      },
      ...ar.map((t) => ({
        id: `sim.speed.${t.id}`,
        label: t.label,
        description: `Run the city at ${t.label}: about ${Math.round(qu(t))} steps a second`,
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
        enabled: Ta,
        run: ({ simulator: e }) => {
          e && (e.setSpeed(t), e.setPaused(false));
        }
      })),
      ...ul.map((t) => ({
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
        enabled: hn,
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
            oneOf: vs.map((t) => t.id)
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
        enabled: hn,
        run: (t) => {
          var _a2;
          const e = (_a2 = t.simulator) == null ? void 0 : _a2.micropolis, n = t.args, r = hd[n.option];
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
            oneOf: xo.map((t) => t.label.toLowerCase())
          }
        ],
        policy: {
          risk: "reversible",
          allowLLM: true
        },
        enabled: hn,
        run: (t) => {
          var _a2;
          const e = (_a2 = t.simulator) == null ? void 0 : _a2.micropolis, n = t.args, r = xo.find((i) => i.label.toLowerCase() === n.level);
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
        enabled: hn,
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
          "keyboard",
          "pie-menu"
        ],
        shortcut: "=",
        policy: {
          risk: "safe",
          allowLLM: true
        },
        enabled: fr,
        run: ({ simulator: t }) => {
          t && t.setTileSet((t.tileSet + 1) % or.length);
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
        enabled: fr,
        run: ({ simulator: t }) => {
          t && t.setTileSet((t.tileSet + or.length - 1) % or.length);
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
            oneOf: or.map((t) => t.id)
          }
        ],
        policy: {
          risk: "safe",
          allowLLM: true
        },
        enabled: Ta,
        run: (t) => {
          const e = or.findIndex((n) => n.id === t.args.set);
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
          "keyboard",
          "pie-menu"
        ],
        shortcut: "plus",
        policy: {
          risk: "safe",
          allowLLM: true
        },
        enabled: fr,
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
          "keyboard",
          "pie-menu"
        ],
        shortcut: "_",
        policy: {
          risk: "safe",
          allowLLM: true
        },
        enabled: fr,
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
            oneOf: kd.map((t) => t.id)
          }
        ],
        policy: {
          risk: "destructive",
          allowLLM: true,
          requiresApproval: true
        },
        enabled: hn,
        run: (t) => by(t.simulator, t.args.rule, t.tileRenderer)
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
        enabled: hn,
        run: (t) => wy(t.simulator, t.tileRenderer)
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
        enabled: hn,
        run: (t) => yy(t.simulator, t.tileRenderer, t.args.offset)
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
        enabled: hn,
        run: (t) => ({
          handled: true,
          message: `Funds: $${xd(t.simulator, t.args.amount).toLocaleString()}`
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
        enabled: hn,
        run: (t) => {
          const e = xy(t.simulator);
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
        enabled: hn,
        run: ({ simulator: t }) => {
          var _a2;
          const e = t.micropolis, n = ((_a2 = t.micropolisengine) == null ? void 0 : _a2.WORLD_H) ?? 100, r = ul.map((i) => [
            i.label,
            i.make(e, t.mapData, n)
          ]).filter(([, i]) => !i.ok).map(([i, a]) => `${i}: ${a.why || "not now"}`);
          return t.render(), {
            handled: true,
            message: r.length ? `All but: ${r.join("; ")}` : "All of them"
          };
        }
      },
      {
        id: "egg.mega-quake",
        label: "Mega Earthquake",
        description: "Rises, pounds and falls for eight seconds, scattering fires as it shakes, and leaves nothing solid: rubble and embers",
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
        enabled: hn,
        run: (t) => ({
          handled: true,
          message: `${Oy(t.simulator).toLocaleString()} tiles going`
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
        enabled: hn,
        run: () => (Py(), {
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
        enabled: hn,
        run: (t) => Ey(t.args.energy)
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
        enabled: hn,
        run: (t) => Ay(t.args.seconds)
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
        enabled: hn,
        run: (t) => my(t.simulator, t.args.flow)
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
            oneOf: Ss.map((t) => t.id)
          }
        ],
        policy: {
          risk: "reversible",
          allowLLM: true
        },
        enabled: hn,
        run: (t) => gy(t.simulator, t.args.edges)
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
        enabled: hn,
        run: (t) => vy(t.simulator, t.args.steps)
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
        enabled: fr,
        run: (t) => qs(t, -1, 0)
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
        enabled: fr,
        run: (t) => qs(t, 1, 0)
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
        enabled: fr,
        run: (t) => qs(t, 0, -1)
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
        enabled: fr,
        run: (t) => qs(t, 0, 1)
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
        enabled: fr,
        run: (t) => ru(t, nu(t, 1.025))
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
        enabled: fr,
        run: (t) => ru(t, nu(t, 0.975))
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
        enabled: hn,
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
        enabled: hn,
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
  function Ta(t) {
    return !!t.simulator;
  }
  function hn(t) {
    var _a2;
    return !!((_a2 = t.simulator) == null ? void 0 : _a2.micropolis);
  }
  function fr(t) {
    return !!t.simulator && !!t.tileRenderer;
  }
  function qs(t, e, n) {
    var _a2;
    const { simulator: r, tileRenderer: i } = t;
    if (!r || !i) return;
    Or(i, false);
    const a = bi(i);
    if (a <= 0) return;
    const c = 48 * Number(((_a2 = t.args) == null ? void 0 : _a2.scale) ?? 1);
    i.panBy(e * c / a, n * c / a), r.render();
  }
  function nu(t, e) {
    var _a2;
    const n = Number((_a2 = t.args) == null ? void 0 : _a2.factor);
    return Number.isFinite(n) && n > 0.5 && n < 2 ? n : e;
  }
  function ru(t, e) {
    const { simulator: n, tileRenderer: r } = t;
    !n || !r || (r.zoomBy(e), n.render());
  }
  let Vs = X("road"), gi = X(null), Ea = X(null), Aa = X(0), Xi = X(0);
  const Dt = {
    get activeToolId() {
      return o(Vs);
    },
    get toolRevision() {
      return o(Aa);
    },
    setActiveTool(t) {
      var _a2;
      ((_a2 = _s[t]) == null ? void 0 : _a2.disabled) || o(Vs) !== t && (o(Vs) === "query" && K.clearZoneStatus(), I(Vs, t, true), I(Ea, null), I(Aa, o(Aa) + 1), ag(t));
    },
    get hoverTile() {
      return o(gi);
    },
    get hoverRevision() {
      return o(Xi);
    },
    setHoverTile(t) {
      var _a2, _b2;
      if (t === null) {
        o(gi) !== null && (I(gi, null), I(Xi, o(Xi) + 1));
        return;
      }
      const e = Math.floor(t[0]), n = Math.floor(t[1]);
      ((_a2 = o(gi)) == null ? void 0 : _a2[0]) === e && ((_b2 = o(gi)) == null ? void 0 : _b2[1]) === n || (I(gi, [
        e,
        n
      ], true), I(Xi, o(Xi) + 1));
    },
    get lastToolFeedback() {
      return o(Ea);
    },
    setLastToolFeedback(t) {
      I(Ea, t, true);
    }
  }, Td = "" + new URL("../assets/all.BfktESpU.png", import.meta.url).href;
  var Ny = te('<canvas class="tileview-canvas svelte-1ogsnyu" tabindex="0"></canvas>');
  function Uy(t, e) {
    St(e, true);
    const n = {
      ...Do
    }, r = [
      Td
    ], i = 16, a = 16;
    let c = null, u = null, h = null, f = null, v = false, y = false, m = X(false), k = X(null), x = null, b = false, E = false, C = X(false), A = true, N = 0, T = null, L = false, O = null;
    function z(D, fe) {
      if (!L || !O) return [
        D,
        fe
      ];
      const qe = D - O[0], Qe = fe - O[1];
      return Math.abs(qe) >= Math.abs(Qe) ? [
        D,
        O[1]
      ] : [
        O[0],
        fe
      ];
    }
    function W(D) {
      if (!L || !ne) return D;
      const fe = D[0] - ne[0], qe = D[1] - ne[1];
      return Math.abs(fe) >= Math.abs(qe) ? [
        D[0],
        ne[1]
      ] : [
        ne[0],
        D[1]
      ];
    }
    let ue = X(false), ye = [
      0,
      0
    ], Te = [
      0,
      0
    ], ne = [
      0,
      0
    ], ce = false, Re = false, ge = false, _e = false, de = false, ve = false, Ce = 0.05, pe = null, se = 1e3 / 60, q = [], be = null, Pe = 0;
    const Se = {};
    let H = null, Ee = null, $e = "";
    function Ke(D) {
      if (!c) return [
        0,
        0
      ];
      const fe = c.getBoundingClientRect();
      return [
        D.clientX - fe.left,
        D.clientY - fe.top
      ];
    }
    function Q(D) {
      !f || !o(m) || !x || (Or(f, false), ye = Ke(D), L = D.ctrlKey, D.shiftKey !== o(ue) && I(ue, D.shiftKey, true), ly(f, x, W(ye)), pt(), we(), Oe());
    }
    let U = 0, J = 0;
    function re() {
      if (!c) return {
        vx: 0,
        vy: 0
      };
      const D = c.getBoundingClientRect();
      return Dm(ye[0], ye[1], D.width, D.height);
    }
    function Oe() {
      if (U || !(b || o(m)) || !f) return;
      const D = re();
      !D.vx && !D.vy || (J = performance.now(), U = requestAnimationFrame(Le));
    }
    function Le(D) {
      if (U = 0, !(b || o(m)) || !f) return;
      const fe = re();
      if (L && o(m) && ne && (Math.abs(ye[0] - ne[0]) >= Math.abs(ye[1] - ne[1]) ? fe.vy = 0 : fe.vx = 0), !fe.vx && !fe.vy) return;
      const qe = Math.min(0.05, Math.max(0, (D - J) / 1e3));
      J = D, Or(f, false);
      const Qe = bi(f);
      if (Qe > 0) {
        const It = o(m) ? -1 : 1;
        f.panBy(It * fe.vx * qe / Qe, It * fe.vy * qe / Qe), o(m) ? x = f.viewport.screenToWorldTile(ye) : (Te = f.viewport.screenToWorldTile(ye), Dt.setHoverTile(Te), Vr(Te[0], Te[1])), pt(), we();
      }
      U = requestAnimationFrame(Le);
    }
    function lt(D) {
      o(m) && (D && o(k) !== null && D.button !== o(k) || (I(m, false), I(k, null), x = null, window.removeEventListener("mousemove", Q), window.removeEventListener("mouseup", lt), we()));
    }
    function G() {
      window.addEventListener("mousemove", Q), window.addEventListener("mouseup", lt);
    }
    function ae() {
      return {
        source: "keyboard",
        simulator: H,
        tileRenderer: f,
        tileLayersLength: r.length,
        args: {}
      };
    }
    function j() {
      return ce || Re || ge || _e;
    }
    function De(D) {
      const fe = {};
      return ce && Se.left != null && (fe.left = D - Se.left), Re && Se.right != null && (fe.right = D - Se.right), ge && Se.up != null && (fe.up = D - Se.up), _e && Se.down != null && (fe.down = D - Se.down), fe;
    }
    function We(D, fe = performance.now()) {
      if (!f || !H || D <= 0) return false;
      const qe = De(fe);
      if (Object.keys(qe).length === 0) return false;
      Or(f, false);
      const Qe = bi(f);
      if (Qe <= 0) return false;
      const { screenDx: It, screenDy: Lt } = Lm(qe, D, n);
      return It === 0 && Lt === 0 ? false : (f.panBy(It / Qe, Lt / Qe), pt(), we(), true);
    }
    function He(D) {
      if (!j() || !f || !H) {
        be = null, Pe = 0;
        return;
      }
      be = requestAnimationFrame(He);
      const fe = Pe;
      Pe = D, !(fe <= 0) && We(Math.min((D - fe) / 1e3, 0.05), D);
    }
    function nt() {
      typeof window > "u" || be === null && (Pe = 0, be = requestAnimationFrame(He));
    }
    function rt() {
      be !== null && typeof window < "u" && (cancelAnimationFrame(be), be = null), Pe = 0;
    }
    function Y(D) {
      nn();
      const fe = performance.now();
      Se[D] = fe, We(1 / 60, fe), nt();
    }
    function ke(D) {
      delete Se[D], j() || rt();
    }
    function ze(D) {
      q.indexOf(D) < 0 && q.push(D), pe === null && (pe = setInterval(ct, se));
    }
    function Ve(D) {
      D === null ? q = [] : q.indexOf(D) >= 0 && q.splice(q.indexOf(D), 1), q.length === 0 && pe !== null && (clearInterval(pe), pe = null);
    }
    function ct() {
      if (!f || !H) return;
      const D = ae();
      de && Wt.dispatch("view.zoom-in", D), ve && Wt.dispatch("view.zoom-out", D);
    }
    function pt() {
      const D = f == null ? void 0 : f.viewport;
      if (!D) return;
      const fe = `${D.panX},${D.panY},${D.zoom},${D.screenWidth},${D.screenHeight},${D.screenZoomFactor}`;
      if (fe === $e) return;
      $e = fe;
      const qe = f ? bi(f) : 0;
      qe > 0 && K.setMapView(D.panX, D.panY, D.screenWidth / qe, D.screenHeight / qe), K.bumpMapCameraRevision();
    }
    Fy(), ht(() => {
      K.mapRevision, y && f && we();
    });
    async function Me(D) {
      console.log("TileView.svelte: initialize:", "micropolisSimulator:", D), H = D;
      const fe = D;
      if (Jv(() => fe.ticks), !H || !c) return;
      if (v && f) {
        console.log("TileView.svelte: initialize skipped (already initialized)"), qn();
        return;
      }
      if (c == null) {
        console.log("TileView.svelte: initialize: canvasGL is null!");
        return;
      }
      const qe = new URLSearchParams(location.search).get("renderer"), Qe = qe ? [
        qe,
        "canvas"
      ] : [
        "webgpu",
        "canvas"
      ], It = new URLSearchParams(location.search), Lt = (Pn, Ln) => {
        if (!It.has(Pn)) return Ln;
        const vr = It.get(Pn);
        return vr !== "0" && vr !== "off" && vr !== "false";
      }, Ye = Lt("pointer", true), Nt = Lt("ghost", false);
      A = Lt("ants", true);
      const kt = Zu(c, {
        prefer: Qe
      });
      if (kt == null) {
        console.log("TileView.svelte: initialize: no supported renderer backend!");
        return;
      }
      h = kt.backend, u = kt.webglContext, console.log(`TileView.svelte: using ${h} tile renderer`);
      const Ut = H.micropolisengine;
      if (!Ut) return;
      const Qt = kt.renderer;
      if (await Qt.initialize(c, kt.context, H.mapData, H.mopData, Ut.WORLD_W, Ut.WORLD_H, i, a, r), f = Qt, Qt.zoomMin = 1 / 64, I(C, Ye && Qt instanceof Lr, true), Wt.setDefaultContext({
        simulator: H,
        tileRenderer: Qt
      }), Qt instanceof Lr && (Qt.onNeedsRender = () => we(), Nt)) {
        const Pn = Math.floor(Ut.WORLD_W / 2), Ln = Math.floor(Ut.WORLD_H / 2);
        pn = [
          {
            tileX: Pn + 3,
            tileY: Ln - 1,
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
      if (y = true, f.panTo(Ut.WORLD_W * 0.5, Ut.WORLD_H * 0.5), f.zoomTo(1), f.tileLayer = 0, H.setTileSet(jp()), K.registerEarthquake((Pn) => Ht(Pn)), K.registerMapCamera({
        get: qt,
        set: dn
      }), K.registerMapPan((Pn, Ln, vr) => {
        vr ? yn(Pn, Ln) : (nn(), f == null ? void 0 : f.panTo(Pn, Ln), we());
      }), typeof window < "u" && c.addEventListener("wheel", bt, {
        passive: false
      }), v = true, qn(), An(), typeof document < "u") {
        const Pn = () => {
          const Ln = document.hidden;
          H && H.setPaused(Ln), Ln || requestAnimationFrame(() => {
            qn(), we();
          });
        };
        document.addEventListener("visibilitychange", Pn);
      }
      const zn = c == null ? void 0 : c.parentElement;
      zn && typeof ResizeObserver < "u" ? (Ee = new ResizeObserver((Pn) => {
        requestAnimationFrame(qn);
      }), Ee.observe(zn), console.log("TileView.svelte: ResizeObserver attached to parent."), requestAnimationFrame(qn)) : (console.warn("TileView.svelte: ResizeObserver not supported or parentElement not found. Falling back to window resize."), typeof window < "u" && window.addEventListener("resize", wt), requestAnimationFrame(qn));
    }
    function we() {
      if (!(!y || !f || !H) && H.syncMapViews()) {
        f.mapData = H.mapData, f.mopData = H.mopData, f instanceof Lr && Ne(f);
        try {
          const D = un();
          D && (f.panX += D[0], f.panY += D[1]), f.render(), D && (f.panX -= D[0], f.panY -= D[1]), pt(), f instanceof Lr && f.animating() && !N && (N = requestAnimationFrame(() => {
            N = 0, we();
          }));
        } catch (D) {
          console.warn("TileView.svelte: render failed:", D);
        }
      }
    }
    let it = 0, Xt = 0, mt = 0, Kt = 0;
    function Ht(D = 600) {
      if (D <= 0) {
        it = 0;
        return;
      }
      it = performance.now(), Xt = gd(D), mt = bd(D), Kt || (Kt = requestAnimationFrame(jt));
    }
    function jt() {
      Kt = 0, we(), performance.now() - it < mt * 1e3 && (Kt = requestAnimationFrame(jt));
    }
    let Je = 0;
    function nn() {
      Je && cancelAnimationFrame(Je), Je = 0;
    }
    function yn(D, fe) {
      if (!f) return;
      nn();
      const qe = f.panX, Qe = f.panY, It = bi(f) || 1, Lt = Math.hypot(D - qe, fe - Qe) * It / Math.max(1, Math.min(f.viewport.screenWidth, f.viewport.screenHeight)), Ye = Math.max(350, Math.min(1400, 350 + 450 * Math.sqrt(Lt))), Nt = performance.now(), kt = () => {
        if (!f) return;
        const Ut = Math.min(1, (performance.now() - Nt) / Ye), Qt = Ut < 0.5 ? 4 * Ut * Ut * Ut : 1 - (-2 * Ut + 2) ** 3 / 2;
        f.panTo(qe + (D - qe) * Qt, Qe + (fe - Qe) * Qt), we(), Je = Ut < 1 ? requestAnimationFrame(kt) : 0;
      };
      Je = requestAnimationFrame(kt);
    }
    function un() {
      if (!it || !f) return null;
      const D = (performance.now() - it) / 1e3;
      if (D >= mt) return it = 0, null;
      const fe = bi(f), qe = wd(D, Xt, 0, mt);
      return fe <= 0 || !qe ? null : [
        qe[0] / fe,
        qe[1] / fe
      ];
    }
    let pn = [], Zt = [];
    function Sn(D, fe = []) {
      pn = D, Zt = fe, we();
    }
    function bn() {
      return o(C);
    }
    let er = false;
    function wn(D) {
      er = D, we();
    }
    function ot() {
      return f instanceof Lr;
    }
    function Ne(D) {
      var _a2;
      const fe = D.overlays;
      fe.sprites = Bv(ms(), {
        worldPixelToDevice: (Nt, kt) => D.worldPixelToDevice(Nt, kt),
        devicePixelsPerTile: () => D.devicePixelsPerTile(),
        tileWidth: i
      });
      const qe = pn.map((Nt) => ({
        march: 8,
        ...Nt
      })), Qe = Dt.hoverTile, It = Dt.activeToolId;
      if (Qe && !o(m) && !o(ue)) {
        const Nt = wo(Qe[0], Qe[1], It), Ut = (((_a2 = _s[It]) == null ? void 0 : _a2.cost) ?? 0) > K.totalFunds ? Op : {};
        fe.tileCursors = [
          ...qe,
          {
            tileX: Nt.x,
            tileY: Nt.y,
            tilesW: Nt.w,
            tilesH: Nt.h,
            tool: It,
            pressed: E,
            ...E ? {
              throb: 1
            } : {},
            ...A ? {
              march: 8
            } : {},
            ...Ut
          }
        ];
      } else fe.tileCursors = qe;
      const Lt = D.backingStoreScale(), Ye = Zt.map((Nt) => ({
        ...Nt,
        x: Nt.x * Lt,
        y: Nt.y * Lt
      }));
      fe.pointers = o(C) && Qe && !er ? [
        ...Ye,
        {
          x: ye[0] * Lt,
          y: ye[1] * Lt,
          shape: o(m) ? "hand" : o(ue) ? "open-hand" : "arrow"
        }
      ] : Ye;
    }
    ht(() => {
      ms(), mr(() => {
        f instanceof Lr && we();
      });
    });
    function qt() {
      return f ? {
        panX: f.panX,
        panY: f.panY,
        zoom: f.zoom
      } : null;
    }
    function dn(D) {
      f && (f.zoomTo(D.zoom), f.panTo(D.panX, D.panY), we());
    }
    function fn() {
      return f && Or(f, false), (f == null ? void 0 : f.viewport) ?? null;
    }
    function qn() {
      if (!c || !f) return;
      const D = c.getBoundingClientRect(), fe = D.width, qe = D.height, Qe = window.devicePixelRatio || 1, It = Math.round(fe * Qe), Lt = Math.round(qe * Qe);
      if (c.width !== It || c.height !== Lt || It < 100 || Lt < 100) {
        const Ye = Math.max(It, 100), Nt = Math.max(Lt, 100);
        if (c.width = Ye, c.height = Nt, console.log(`TileView.svelte: Resized canvas drawing buffer to ${c.width}x${c.height}`), u && u.viewport(0, 0, c.width, c.height), h === "canvas") {
          const Ut = c.getContext("2d");
          Ut && (f.context = Ut);
        }
        const kt = fe > 0 ? c.width / fe : Qe;
        f.setScreenSize(fe, qe, kt, true), we();
      } else {
        const Ye = fe > 0 ? c.width / fe : Qe;
        f.setScreenSize(fe, qe, Ye, true), we();
      }
    }
    function Pr(D) {
      ye = Ke(D), L = D.ctrlKey, D.shiftKey !== o(ue) && I(ue, D.shiftKey, true), f != null && (Or(f, false), Te = f.viewport.screenToWorldTile(ye), Dt.setHoverTile(Te));
    }
    function Vr(D, fe) {
      if (!(H == null ? void 0 : H.micropolis)) return;
      T || (O = [
        Math.floor(D),
        Math.floor(fe)
      ]);
      const [qe, Qe] = z(Math.floor(D), Math.floor(fe));
      if ((T == null ? void 0 : T[0]) === qe && T[1] === Qe) return;
      const It = Dt.activeToolId, Lt = T ? dg(T, [
        qe,
        Qe
      ], Xm(It)) : [
        [
          qe,
          Qe
        ]
      ];
      if (T = [
        qe,
        Qe
      ], !Lt.length) return;
      const Ye = H;
      (async () => {
        let Nt = false, kt = null;
        for (const [Ut, Qt] of Lt) {
          const zn = await Wt.dispatch("tool.apply", {
            source: "pointer",
            simulator: Ye,
            tileRenderer: f,
            args: {
              tool: It,
              x: Ut,
              y: Qt
            }
          });
          zn.message ? kt = zn.message : zn.handled !== false && (Nt = true);
        }
        Dt.setLastToolFeedback(Nt ? null : kt), Nt ? og(It) : kt && ld(), K.poke.bumpMap();
      })();
    }
    function ci(D) {
      return D === 1 || D === 2 && !e.onpie;
    }
    function $(D) {
      return o(ue) || ci(D.button) || D.button === 0 && D.shiftKey;
    }
    function ie(D) {
      if (f) {
        if (nn(), Pr(D), D.button === 2 && e.onpie && !D.shiftKey) {
          D.preventDefault(), e.onpie(D.clientX, D.clientY);
          return;
        }
        if ($(D)) {
          D.preventDefault(), Or(f, false), I(m, true), I(k, D.button, true), ne = ye, f.panX, f.panY, x = f.viewport.screenToWorldTile(ye), G();
          return;
        }
        D.button === 0 && (T = null, b = true, E = true, Vr(Te[0], Te[1]), we());
      }
    }
    function Fe(D) {
      f && (Pr(D), !o(m) && (b && D.buttons & 1 && (Vr(Te[0], Te[1]), Oe()), f instanceof Lr && we()));
    }
    function Ze(D) {
      o(m) && lt(D), D.button === 0 && (b = false, E = false, T = null, we());
    }
    function st(D) {
      if (!H || !H.micropolis || !f || !H) return;
      const fe = D.key;
      if (fe === "Shift" && (I(ue, true), we()), fe === "Control" && (L = true), fe.length === 1 && !D.ctrlKey && !D.metaKey && !D.altKey) {
        const qe = Vm[fe.toLowerCase()];
        if (qe) {
          Dt.setActiveTool(qe);
          return;
        }
      }
      switch (fe) {
        case " ":
          D.preventDefault(), Wt.dispatchShortcut(Yc(D), je(D));
          break;
        case "ArrowLeft":
          ce || (ce = true, Y("left"));
          break;
        case "ArrowRight":
          Re || (Re = true, Y("right"));
          break;
        case "ArrowUp":
          ge || (ge = true, Y("up"));
          break;
        case "ArrowDown":
          _e || (_e = true, Y("down"));
          break;
        case ",":
          de || (de = true, Wt.dispatch("view.zoom-in", ae()), ze(fe));
          break;
        case ".":
          ve || (ve = true, Wt.dispatch("view.zoom-out", ae()), ze(fe));
          break;
        case "+":
          D.preventDefault(), Wt.dispatch("tile-layer.next", je(D));
          break;
        case "_":
          D.preventDefault(), Wt.dispatch("tile-layer.previous", je(D));
          break;
        default:
          Wt.dispatchShortcut(Yc(D), je(D));
          break;
      }
    }
    function je(D, fe = {}) {
      return {
        source: "keyboard",
        event: D,
        target: D.target,
        simulator: H,
        tileRenderer: f,
        tileLayersLength: r.length,
        args: fe
      };
    }
    function yt(D) {
      const fe = D.key;
      switch (fe === "Shift" && (I(ue, false), we()), fe === "Control" && (L = false), fe) {
        case "ArrowLeft":
          ce = false, ke("left");
          break;
        case "ArrowRight":
          Re = false, ke("right");
          break;
        case "ArrowDown":
          _e = false, ke("down");
          break;
        case "ArrowUp":
          ge = false, ke("up");
          break;
        case ",":
          de = false, Ve(fe);
          break;
        case ".":
          ve = false, Ve(fe);
          break;
      }
    }
    function bt(D) {
      if (!f || !H) return;
      D.preventDefault(), D.stopPropagation();
      const qe = 1 + (D.deltaY > 0 ? -Ce : Ce);
      f.zoomBy(qe), H.render();
    }
    function rn(D) {
      H && H.setTileSet(D);
    }
    function At(D) {
      !f || !H || (f.tileLayer = D, H.render());
    }
    function An() {
      c && document.activeElement !== c && c.focus();
    }
    function g(D) {
      if (D.rotationRate) {
        const { alpha: fe, beta: qe, gamma: Qe } = D.rotationRate;
        console.log(`TileView: handleDeviceMotion: event: ${D} alpha: ${fe} beta: ${qe} gamma: ${Qe}`);
      }
    }
    Hr(() => {
      if (console.log("TileView.svelte: onMount"), typeof window < "u" && (window.addEventListener("devicemotion", g, false), c)) {
        const D = c;
        D.addEventListener("mouseenter", () => {
          D.focus();
        });
      }
    }), Ll(() => {
      if (console.log("TileView.svelte: onDestroy"), Ve(null), rt(), typeof window < "u") {
        if (window.removeEventListener("mousemove", Q), window.removeEventListener("mouseup", lt), window.removeEventListener("devicemotion", g), c) {
          const D = c;
          D.removeEventListener("wheel", bt), D.removeEventListener("mouseenter", () => {
            D.focus();
          });
        }
        window.removeEventListener("resize", wt);
      }
      v = false, y = false, f = null, Ee && (Ee.disconnect(), console.log("TileView.svelte: ResizeObserver disconnected."));
    });
    function wt() {
      requestAnimationFrame(qn);
    }
    var mn = {
      initialize: Me,
      render: we,
      shake: Ht,
      setRemoteCursors: Sn,
      drawsPointer: bn,
      liftPointer: wn,
      drawsOverlays: ot,
      getView: qt,
      setView: dn,
      getMapViewport: fn,
      trackMouse: Pr,
      onmousedown: ie,
      onmousemove: Fe,
      onmouseup: Ze,
      onkeydown: st,
      onkeyup: yt,
      onwheel: bt,
      setTileSet: rn,
      setTileLayer: At,
      refocusCanvas: An
    }, sn = Ny();
    let Vn;
    return an(sn, (D) => c = D, () => c), he((D) => Vn = Tt(sn, "", Vn, D), [
      () => ({
        cursor: o(C) ? "none" : Km(Dt.activeToolId, o(m), o(ue))
      })
    ]), Z("mousedown", sn, ie), Z("mousemove", sn, Fe), Z("mouseup", sn, Ze), Z("keydown", sn, st), Z("keyup", sn, yt), En("mouseleave", sn, () => {
      o(m) || (b = false, E = false, T = null, Dt.setHoverTile(null), we());
    }), Z("contextmenu", sn, (D) => D.preventDefault()), V(t, sn), xt(mn);
  }
  tn([
    "mousedown",
    "mousemove",
    "mouseup",
    "keydown",
    "keyup",
    "contextmenu"
  ]);
  const fl = "micropolis-tools-shown", hl = "micropolis-tools-width", Fr = 110, Ed = 360;
  function By() {
    var _a2;
    try {
      return ((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(fl)) !== "0";
    } catch {
      return true;
    }
  }
  function $y() {
    var _a2;
    try {
      const t = Number((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(hl));
      return Number.isFinite(t) && t > 0 ? Math.max(Fr, Math.min(Ed, t)) : null;
    } catch {
      return null;
    }
  }
  const en = Rt({
    shown: By(),
    width: $y()
  });
  function wi(t) {
    en.width = t === null ? null : Math.round(Math.max(Fr, Math.min(Ed, t)));
    try {
      en.width === null ? localStorage.removeItem(hl) : localStorage.setItem(hl, String(en.width));
    } catch {
    }
  }
  function io() {
    en.shown = !en.shown;
    try {
      en.shown ? localStorage.removeItem(fl) : localStorage.setItem(fl, "0");
    } catch {
    }
  }
  let Ad = null;
  function iu(t) {
    Ad = t;
  }
  function su(t, e) {
    Ad == null ? void 0 : Ad(t, e);
  }
  var Wy = te('<span class="ghost svelte-1r4g0cb" aria-hidden="true"> </span>'), zy = te('<span class="afterimage svelte-1r4g0cb" data-part="afterimage"><!> <span class="now svelte-1r4g0cb"> </span></span>');
  function pl(t, e) {
    St(e, true);
    let n = Ct(e, "ghosts", 19, () => []), r = Ct(e, "linger", 3, 240), i = X(Rt([])), a = X(0), c = null, u = 0;
    ht(() => {
      const k = e.value, x = n();
      if (c !== null && c !== k) {
        const b = performance.now(), E = [
          c,
          ...x
        ].filter((A) => A !== k), C = mr(() => o(i).filter((A) => b - A.at < r()));
        I(i, [
          ...C,
          ...E.map((A) => ({
            text: A,
            at: b,
            id: u++
          }))
        ], true);
      }
      c = k;
    }), ht(() => {
      if (!o(i).length) return;
      let k = requestAnimationFrame(function x(b) {
        I(a, b, true), o(i).some((E) => b - E.at < r()) ? k = requestAnimationFrame(x) : I(i, [], true);
      });
      return () => cancelAnimationFrame(k);
    });
    const h = (k) => Math.max(0, 1 - (o(a) - k.at) / r());
    var f = zy(), v = M(f);
    at(v, 17, () => o(i), (k) => k.id, (k, x) => {
      var b = Wy();
      let E;
      var C = M(b, true);
      S(b), he((A) => {
        E = Tt(b, "", E, A), ee(C, o(x).text);
      }, [
        () => ({
          "--fade": h(o(x))
        })
      ]), V(k, b);
    });
    var y = P(v, 2), m = M(y, true);
    S(y), S(f), he(() => ee(m, e.value)), V(t, f), xt();
  }
  var Hy = te('<span class="date svelte-12d2vi7" data-part="date"><!> <!></span>');
  function qy(t, e) {
    St(e, true);
    let n = Ct(e, "monthNames", 3, Am), r = Ct(e, "linger", 3, 240), i = null;
    const a = le(() => {
      const v = {
        month: e.month,
        year: e.year
      }, y = i ? Pm(i, v) : {
        months: [],
        years: []
      };
      return i = v, y;
    }), c = (v) => n()[(v % 12 + 12) % 12] ?? "";
    var u = Hy(), h = M(u);
    {
      let v = le(() => c(e.month)), y = le(() => o(a).months.map(c));
      pl(h, {
        get value() {
          return o(v);
        },
        get ghosts() {
          return o(y);
        },
        get linger() {
          return r();
        }
      });
    }
    var f = P(h, 2);
    {
      let v = le(() => String(e.year)), y = le(() => o(a).years.map(String));
      pl(f, {
        get value() {
          return o(v);
        },
        get ghosts() {
          return o(y);
        },
        get linger() {
          return r();
        }
      });
    }
    S(u), V(t, u), xt();
  }
  var Vy = te('<div class="gauge svelte-14mg002" role="meter"><div class="track svelte-14mg002"><div class="bar svelte-14mg002"></div> <div class="zero svelte-14mg002"></div></div> <span class="key svelte-14mg002"> </span></div>'), Yy = te('<div data-panel-body="demand"></div>');
  function Pd(t, e) {
    St(e, true);
    let n = Ct(e, "compact", 3, false);
    const r = le(() => {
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
    var i = Yy();
    let a;
    at(i, 21, () => o(r), (c) => c.key, (c, u) => {
      var h = Vy();
      me(h, "aria-valuemin", -100), me(h, "aria-valuemax", 100);
      var f = M(h), v = M(f);
      let y;
      vn(2), S(f);
      var m = P(f, 2), k = M(m, true);
      S(m), S(h), he((x, b) => {
        me(h, "aria-label", `${o(u).name ?? ""} demand`), me(h, "aria-valuenow", x), y = Tt(v, "", y, b), ee(k, o(u).key);
      }, [
        () => Math.round(o(u).value * 100),
        () => ({
          background: o(u).colour,
          height: `${Math.abs(o(u).value) * 50}%`,
          bottom: o(u).value >= 0 ? "50%" : `${50 - Math.abs(o(u).value) * 50}%`
        })
      ]), V(c, h);
    }), S(i), he(() => a = et(i, 1, "demand svelte-14mg002", null, a, {
      compact: n()
    })), V(t, i), xt();
  }
  const Eo = Rt({
    open: false
  });
  function Md() {
    Eo.open = !Eo.open;
  }
  const Mn = Rt({
    text: "",
    x: 0,
    y: 0,
    below: 0
  });
  function Ki() {
    Mn.text = "";
  }
  function Kn(t, e) {
    let n = e;
    const r = () => {
      const i = t.getBoundingClientRect();
      Mn.text = n, Mn.x = i.left + i.width / 2, Mn.y = i.bottom + 6, Mn.below = i.top;
    };
    return t.addEventListener("pointerenter", r), t.addEventListener("pointerleave", Ki), t.addEventListener("pointerdown", Ki), {
      update(i) {
        n = i, Mn.text && r();
      },
      destroy() {
        t.removeEventListener("pointerenter", r), t.removeEventListener("pointerleave", Ki), t.removeEventListener("pointerdown", Ki), Ki();
      }
    };
  }
  const ml = [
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
  ], jy = (t) => typeof t == "string" && ml.includes(t), Cd = "micropolis-stack", ki = 220, Gy = 640;
  function gl() {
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
  function Rd(t) {
    const e = gl();
    if (!t || typeof t != "object") return e;
    const n = t;
    if (n.format !== "micropolis-stack") return e;
    const r = /* @__PURE__ */ new Set(), i = [];
    for (const a of Array.isArray(n.entries) ? n.entries : []) {
      if (!a || !jy(a.panel) || r.has(a.panel)) continue;
      r.add(a.panel);
      const c = typeof a.height == "number" ? Fd(a.height) : void 0;
      i.push(c === void 0 ? {
        panel: a.panel,
        open: !!a.open
      } : {
        panel: a.panel,
        open: !!a.open,
        height: c
      });
    }
    return ml.forEach((a, c) => {
      if (r.has(a)) return;
      const u = ml.slice(0, c).reverse().find((f) => r.has(f)), h = u ? i.findIndex((f) => f.panel === u) + 1 : i.length;
      i.splice(h, 0, {
        panel: a,
        open: false
      }), r.add(a);
    }), {
      ...e,
      name: typeof n.name == "string" ? n.name : e.name,
      shown: typeof n.shown == "boolean" ? n.shown : e.shown,
      width: typeof n.width == "number" ? Id(n.width) : e.width,
      entries: i
    };
  }
  const Id = (t) => Math.round(Math.max(ki, Math.min(Gy, t))), Ld = 40, Od = 2e3, Fd = (t) => Math.round(Math.max(Ld, Math.min(Od, t)));
  function Xy() {
    var _a2;
    try {
      const t = (_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Cd);
      return t ? Rd(JSON.parse(t)) : gl();
    } catch {
      return gl();
    }
  }
  const dt = Rt(Xy()), Ao = Rt({
    panel: null,
    at: 0
  });
  function li() {
    var _a2;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem(Cd, JSON.stringify(dt));
    } catch {
    }
  }
  function ql(t) {
    return dt.entries.find((e) => e.panel === t);
  }
  function ys(t, e) {
    const n = ql(t);
    n && (n.open = e, li());
  }
  function Pa(t) {
    const e = ql(t);
    e && ys(t, !e.open);
  }
  function vl(t, e) {
    const n = dt.entries.findIndex((r) => r.panel === t);
    if (n < 0) return -1;
    for (let r = n + e; r >= 0 && r < dt.entries.length; r += e) if (dt.entries[r].open) return r;
    return -1;
  }
  function ou(t, e) {
    const n = dt.entries.findIndex((a) => a.panel === t), r = vl(t, e);
    if (n < 0 || r < 0) return;
    const [i] = dt.entries.splice(n, 1);
    dt.entries.splice(r, 0, i), li();
  }
  function ei(t, e) {
    const n = ql(t);
    n && (e === null ? delete n.height : n.height = Fd(e), li());
  }
  function au(t, e) {
    const n = dt.entries.findIndex((i) => i.panel === t);
    if (n < 0) return;
    const [r] = dt.entries.splice(n, 1);
    e === "top" ? dt.entries.unshift(r) : dt.entries.push(r), li();
  }
  function so(t) {
    dt.shown = t, li();
  }
  function Ys(t) {
    dt.width = Id(t), li();
  }
  function Fi(t) {
    dt.shown = true, ys(t, true), Ao.panel = t, Ao.at = Date.now();
  }
  let yl = null;
  function lu(t) {
    yl = t;
  }
  let Zr = null;
  const cu = () => JSON.stringify({
    shown: dt.shown,
    entries: dt.entries
  });
  function Ky(t, e) {
    if (Zr && Zr.key === t && Zr.after === cu()) {
      const a = Zr;
      if (Zr = null, !a.shown) so(false);
      else if (a.opened.length) for (const c of a.opened) ys(c, false);
      else yl == null ? void 0 : yl.set(a.scroll);
      return;
    }
    const n = dt.shown, r = (yl == null ? void 0 : yl.get()) ?? 0, i = e.filter((a) => {
      var _a2;
      return !((_a2 = dt.entries.find((c) => c.panel === a)) == null ? void 0 : _a2.open);
    });
    for (const a of e) Fi(a);
    Zr = {
      key: t,
      shown: n,
      opened: i,
      scroll: r,
      after: cu()
    };
  }
  function Jy() {
    Zr = null;
  }
  const Zy = () => JSON.stringify(dt, null, 2);
  function Qy(t) {
    const e = Rd(JSON.parse(t));
    Object.assign(dt, e), li();
  }
  const Dd = [
    "road",
    "police",
    "fire"
  ], eb = {
    road: 0,
    police: 1,
    fire: 2
  }, tb = {
    road: "Transportation",
    police: "Police",
    fire: "Fire"
  };
  let si = null, Er = X(false), xs = X(0);
  function Ts() {
    var _a2;
    return ((_a2 = K.attachedSimulator) == null ? void 0 : _a2.micropolis) ?? null;
  }
  function nb() {
    K.budgetRevision, K.totalFunds, K.cityTax;
    const t = Ts(), e = (h) => {
      if (!t) return {
        percent: 1,
        requested: 0,
        granted: 0
      };
      const f = t[`${h}Percent`], v = Number(t[`${h}Fund`]);
      return {
        percent: f,
        requested: v,
        granted: Math.floor(v * f)
      };
    }, n = e("road"), r = e("police"), i = e("fire"), a = t ? Number(t.taxFund) : 0, c = t ? Number(t.totalFunds) : 0, u = a - n.granted - r.granted - i.granted;
    return {
      tax: (t == null ? void 0 : t.cityTax) ?? 0,
      road: n,
      police: r,
      fire: i,
      collected: a,
      cashFlow: u,
      previous: c - (o(Er) ? u : 0),
      current: c,
      auto: (t == null ? void 0 : t.autoBudget) ?? true,
      waiting: o(Er)
    };
  }
  function Vl(t) {
    Ts() && (K.poke.setCityTax(Math.max(0, Math.min(20, Math.round(t)))), Ft(xs));
  }
  function Nd(t, e) {
    const n = Ts();
    n && (n.setFundingPercent(eb[t], Math.max(0, Math.min(1, e))), Ft(xs));
  }
  function rb(t) {
    Ts() && (K.poke.setAutoBudget(t), Ft(xs));
  }
  function ib() {
    const t = K.attachedSimulator;
    t && si && !si.wasPaused && t.setPaused(false), K.syncFromEngine();
  }
  function Ud() {
    o(Er) && (I(Er, false), K.clearBudgetModalRequest(), ib(), si = null, Ft(xs));
  }
  function sb() {
    if (!(!o(Er) || !si)) {
      Vl(si.tax);
      for (const t of Dd) Nd(t, si.percents[t]);
      Ud();
    }
  }
  function ob() {
    const t = Ts(), e = K.attachedSimulator;
    !t || !e || (o(Er) || (si = {
      tax: t.cityTax,
      percents: {
        road: t.roadPercent,
        police: t.policePercent,
        fire: t.firePercent
      },
      wasPaused: e.paused
    }), I(Er, true), queueMicrotask(() => {
      o(Er) && (e.setPaused(true), K.syncFromEngine());
    }), Ft(xs));
  }
  function ab() {
    return K.registerBudgetWait(ob), () => K.registerBudgetWait(null);
  }
  function lb() {
    return o(Er);
  }
  var cb = te('<div class="scrub svelte-15fxgtu" role="group"><div class="scrub-head svelte-15fxgtu"><span> </span><span class="scrub-value svelte-15fxgtu"> </span></div> <input type="range" step="1" class="svelte-15fxgtu"/> <div class="scrub-ends svelte-15fxgtu"><span> </span><span> </span></div></div>'), ub = te('<div class="hud-feedback svelte-15fxgtu"> </div>'), db = te('<div data-shake="" aria-live="polite"><div class="hud-row hud-row-primary svelte-15fxgtu"><button type="button" class="hot hud-funds svelte-15fxgtu"><!></button> <span class="hud-date svelte-15fxgtu"><button type="button" class="hot svelte-15fxgtu"><!></button> \xB7 <button type="button" class="hot svelte-15fxgtu"> </button></span></div> <div class="hud-row hud-meta svelte-15fxgtu"><button type="button" class="hot hud-rci svelte-15fxgtu"><!></button> <button type="button" class="hot hud-tax svelte-15fxgtu"> </button> <button type="button"> </button> <button type="button" class="hot hud-help svelte-15fxgtu" aria-label="Keys and help">?</button></div> <!> <!></div>');
  function fb(t, e) {
    St(e, true);
    const n = le(() => K.totalFunds), r = le(() => `${K.cityMonth}/${K.cityYear} \xB7 ${K.cityName || "Micropolis"}`), i = le(() => K.simPaused ? "Paused" : Bi(K.speedId).label), a = le(() => `Tax: ${K.cityTax}%`);
    let c = X(null), u = X(null), h = X(false);
    const f = (Q, U) => {
      const J = U == null ? void 0 : U.getBoundingClientRect();
      return !!J && Q.clientX >= J.left && Q.clientX <= J.right && Q.clientY >= J.top && Q.clientY <= J.bottom;
    };
    ht(() => {
      const Q = (U) => {
        I(h, f(U, o(c)) || o(m) !== null, true);
      };
      return addEventListener("pointermove", Q, {
        passive: true
      }), () => removeEventListener("pointermove", Q);
    });
    const v = (...Q) => Ky(`hud-${Q.join("+")}`, Q), y = 240;
    let m = X(null);
    const k = (Q) => Q === "tax" ? {
      min: 0,
      max: 20
    } : {
      min: 0,
      max: ar.length - 1
    }, x = (Q) => Q === "tax" ? K.cityTax : Math.max(0, ar.findIndex((U) => U.id === K.speedId));
    function b(Q, U) {
      if (Q === "tax") U !== K.cityTax && Vl(U);
      else {
        const J = ar[U];
        J && J.id !== K.speedId && Wt.dispatch(`sim.speed.${J.id}`, {
          source: "panel"
        });
      }
    }
    const E = le(() => o(m) ? x(o(m).kind) : 0), C = le(() => {
      var _a2;
      return o(m) ? o(m).kind === "tax" ? `${o(E)}%` : ((_a2 = ar[o(E)]) == null ? void 0 : _a2.label) ?? "" : "";
    });
    function A(Q, U) {
      if (Q.button !== 0) return;
      Q.preventDefault();
      const J = Q.currentTarget;
      J.setPointerCapture(Q.pointerId);
      const { min: re, max: Oe } = k(U), Le = x(U), lt = J.getBoundingClientRect(), G = Math.max(4, Math.min(innerWidth - y - 4, Q.clientX - (Le - re) / (Oe - re) * y));
      I(m, {
        kind: U,
        left: G,
        top: lt.bottom + 6,
        startX: Q.clientX,
        start: Le,
        dragging: true,
        moved: false
      }, true);
    }
    function N(Q) {
      var _a2;
      if (!((_a2 = o(m)) == null ? void 0 : _a2.dragging)) return;
      const { min: U, max: J } = k(o(m).kind);
      Math.abs(Q.clientX - o(m).startX) > 3 && (o(m).moved = true);
      const re = Math.max(U, Math.min(J, Math.round(o(m).start + (Q.clientX - o(m).startX) / y * (J - U))));
      b(o(m).kind, re);
    }
    function T() {
      if (!o(m)) return;
      const { kind: Q, moved: U } = o(m);
      I(m, null), U || v(Q === "tax" ? "budget" : "speed");
    }
    function L(Q) {
      var _a2;
      !o(m) || o(m).dragging || ((_a2 = Q.target) == null ? void 0 : _a2.closest(".scrub, .hud-tax, .hud-speed")) || I(m, null);
    }
    function O(Q) {
      if (!o(m)) return;
      if (Q.key === "Escape") {
        I(m, null);
        return;
      }
      const U = Q.key === "ArrowRight" || Q.key === "ArrowUp" ? 1 : Q.key === "ArrowLeft" || Q.key === "ArrowDown" ? -1 : 0;
      if (!U) return;
      Q.preventDefault(), Q.stopPropagation();
      const { min: J, max: re } = k(o(m).kind);
      b(o(m).kind, Math.max(J, Math.min(re, x(o(m).kind) + U)));
    }
    var z = db();
    En("pointerdown", zr, L), En("keydown", zr, O, true);
    let W;
    var ue = M(z), ye = M(ue), Te = M(ye);
    {
      let Q = le(() => `$${o(n).toLocaleString()}`);
      pl(Te, {
        get value() {
          return o(Q);
        }
      });
    }
    S(ye), Xn(ye, (Q, U) => Kn == null ? void 0 : Kn(Q, U), () => "Money: click to see the Budget; click again to put it away");
    var ne = P(ye, 2), ce = M(ne), Re = M(ce);
    qy(Re, {
      get month() {
        return K.cityMonth;
      },
      get year() {
        return K.cityYear;
      }
    }), S(ce), Xn(ce, (Q, U) => Kn == null ? void 0 : Kn(Q, U), () => "The date: click to see the Graphs; click again to put them away");
    var ge = P(ce, 2), _e = M(ge, true);
    S(ge), Xn(ge, (Q, U) => Kn == null ? void 0 : Kn(Q, U), () => "The city: click to see how it is doing, its Evaluation; click again to put it away"), S(ne), S(ue);
    var de = P(ue, 2), ve = M(de), Ce = M(ve);
    Pd(Ce, {
      compact: true
    }), S(ve), Xn(ve, (Q, U) => Kn == null ? void 0 : Kn(Q, U), () => "Demand for residential, commercial and industrial zones: click to see the Demand panel");
    var pe = P(ve, 2), se = M(pe, true);
    S(pe), Xn(pe, (Q, U) => Kn == null ? void 0 : Kn(Q, U), () => "Tax: press and drag right for higher, left for lower. Click to see the Budget; click again to put it away");
    var q = P(pe, 2);
    let be;
    var Pe = M(q, true);
    S(q), Xn(q, (Q, U) => Kn == null ? void 0 : Kn(Q, U), () => "Speed: press and drag right for faster, left for slower. Click to see the Speed panel; click again to put it away");
    var Se = P(q, 2);
    an(Se, (Q) => I(u, Q), () => o(u)), Xn(Se, (Q, U) => Kn == null ? void 0 : Kn(Q, U), () => "Keys and help (or press ?)"), S(de);
    var H = P(de, 2);
    {
      var Ee = (Q) => {
        const U = le(() => k(o(m).kind));
        var J = cb();
        let re;
        var Oe = M(J), Le = M(Oe), lt = M(Le, true);
        S(Le);
        var G = P(Le), ae = M(G, true);
        S(G), S(Oe);
        var j = P(Oe, 2);
        zt(j);
        var De = P(j, 2), We = M(De), He = M(We, true);
        S(We);
        var nt = P(We), rt = M(nt, true);
        S(nt), S(De), S(J), he(() => {
          me(J, "aria-label", o(m).kind === "tax" ? "Tax rate" : "Speed"), re = Tt(J, "", re, {
            left: `${o(m).left ?? ""}px`,
            top: `${o(m).top ?? ""}px`,
            width: "240px"
          }), ee(lt, o(m).kind === "tax" ? "Tax" : "Speed"), ee(ae, o(C)), me(j, "min", o(U).min), me(j, "max", o(U).max), Hn(j, o(E)), me(j, "aria-label", o(m).kind === "tax" ? "Tax rate" : "Speed"), ee(He, o(m).kind === "tax" ? "lower" : "slower"), ee(rt, o(m).kind === "tax" ? "higher" : "faster");
        }), Z("input", j, (Y) => o(m) && b(o(m).kind, Number(Y.currentTarget.value))), V(Q, J);
      };
      Ie(H, (Q) => {
        o(m) && Q(Ee);
      });
    }
    var $e = P(H, 2);
    {
      var Ke = (Q) => {
        var U = ub(), J = M(U, true);
        S(U), he(() => ee(J, Dt.lastToolFeedback)), V(Q, U);
      };
      Ie($e, (Q) => {
        Dt.lastToolFeedback && Q(Ke);
      });
    }
    S(z), an(z, (Q) => I(c, Q), () => o(c)), he(() => {
      W = et(z, 1, "game-hud svelte-15fxgtu", null, W, {
        "beside-toggle": !en.shown,
        "see-through": o(h)
      }), me(ne, "title", o(r)), ee(_e, K.cityName || "Micropolis"), ee(se, o(a)), be = et(q, 1, "hot hud-speed svelte-15fxgtu", null, be, {
        paused: K.simPaused
      }), ee(Pe, o(i));
    }), Z("click", ye, () => v("budget")), Z("click", ce, () => v("graph")), Z("click", ge, () => v("evaluation")), Z("click", ve, () => v("demand")), Z("pointerdown", pe, (Q) => A(Q, "tax")), Z("pointermove", pe, N), Z("pointerup", pe, T), En("pointercancel", pe, T), Z("pointerdown", q, (Q) => A(Q, "speed")), Z("pointermove", q, N), Z("pointerup", q, T), En("pointercancel", q, T), Z("click", Se, function(...Q) {
      Md == null ? void 0 : Md.apply(this, Q);
    }), V(t, z), xt();
  }
  tn([
    "click",
    "pointerdown",
    "pointermove",
    "pointerup",
    "input"
  ]);
  const hb = [
    {
      title: "Tools",
      rows: Nl.flatMap((t) => t.tools.filter((e) => e.shortcut).map((e) => ({
        keys: e.shortcut,
        action: rd(e)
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
  var pb = te('<div class="help-row svelte-11f9ikf"><dt class="svelte-11f9ikf"><kbd class="svelte-11f9ikf"> </kbd></dt> <dd class="svelte-11f9ikf"> </dd></div>'), mb = te('<section class="help-section svelte-11f9ikf"><h3 class="svelte-11f9ikf"> </h3> <dl class="help-list svelte-11f9ikf"></dl></section>'), gb = te('<div class="help-backdrop svelte-11f9ikf" role="presentation"></div> <div class="help-modal svelte-11f9ikf" role="dialog" aria-labelledby="help-title" aria-modal="true"><header class="help-header svelte-11f9ikf"><h2 id="help-title" class="svelte-11f9ikf">Keyboard shortcuts</h2> <button type="button" class="help-close svelte-11f9ikf" aria-label="Close help">\xD7</button></header> <div class="help-body svelte-11f9ikf"></div> <section class="help-section help-more svelte-11f9ikf"><h3 class="svelte-11f9ikf">Read more</h3> <ul class="svelte-11f9ikf"><li><a href="/guide.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Playing Micropolis</a>: this screen, its panels and keys</li> <li><a href="/manual/tutorial.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Tutorial</a>: build a city step by step</li> <li><a href="/manual/reference.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Reference</a>: every tool, window and menu</li> <li><a href="/manual/inside.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Inside the simulator</a>: how the city works</li> <li><a href="/manual/index.html" target="_blank" rel="noopener" class="svelte-11f9ikf">The whole manual</a></li> <li><a href="/about.html" target="_blank" rel="noopener" class="svelte-11f9ikf">About Micropolis</a></li></ul></section> <p class="help-footer svelte-11f9ikf">Micropolis in WebAssembly \u2014 classic SimCity lineage, ported by Don Hopkins. <a href="https://github.com/SimHacker/MicropolisCore" target="_blank" rel="noopener noreferrer" class="svelte-11f9ikf">GitHub</a></p></div>', 1);
  function vb(t, e) {
    St(e, true);
    const n = le(() => Eo.open);
    function r() {
      Eo.open = false;
    }
    const i = Md;
    function a(f) {
      return f.key === "?" || f.key === "/" && f.shiftKey;
    }
    Hr(() => {
      const f = (v) => {
        if (a(v)) {
          v.preventDefault(), v.stopImmediatePropagation(), i();
          return;
        }
        if (o(n)) {
          if (v.key === "Escape") {
            v.preventDefault(), v.stopImmediatePropagation(), r();
            return;
          }
          v.stopImmediatePropagation();
        }
      };
      return window.addEventListener("keydown", f, true), () => window.removeEventListener("keydown", f, true);
    });
    var c = Wn(), u = gt(c);
    {
      var h = (f) => {
        var v = gb(), y = gt(v), m = P(y, 2), k = M(m), x = P(M(k), 2);
        S(k);
        var b = P(k, 2);
        at(b, 21, () => hb, (E) => E.title, (E, C) => {
          var A = mb(), N = M(A), T = M(N, true);
          S(N);
          var L = P(N, 2);
          at(L, 21, () => o(C).rows, (O) => O.keys + O.action, (O, z) => {
            var W = pb(), ue = M(W), ye = M(ue), Te = M(ye, true);
            S(ye), S(ue);
            var ne = P(ue, 2), ce = M(ne, true);
            S(ne), S(W), he(() => {
              ee(Te, o(z).keys), ee(ce, o(z).action);
            }), V(O, W);
          }), S(L), S(A), he(() => ee(T, o(C).title)), V(E, A);
        }), S(b), vn(4), S(m), Z("click", y, r), Z("click", x, r), V(f, v);
      };
      Ie(u, (f) => {
        o(n) && f(h);
      });
    }
    V(t, c), xt();
  }
  tn([
    "click"
  ]);
  const Tn = "center", $n = (t) => (t % 360 + 360) % 360, Yl = (t, e) => $n(Math.atan2(t, -e) * 180 / Math.PI), jl = (t) => {
    const e = t * Math.PI / 180;
    return {
      x: Math.sin(e),
      y: -Math.cos(e)
    };
  }, ti = (t, e) => {
    const n = Math.abs($n(t) - $n(e));
    return n > 180 ? 360 - n : n;
  }, bl = 1e-9, Bd = (t, e) => t.subtend >= 360 || ti(e, t.direction) <= t.subtend / 2 + bl, $d = (t, e) => e.inner ?? t.center.radius, yb = (t, e, n) => n >= $d(t, e) && (e.outer == null || n < e.outer);
  function bb(t, e, n) {
    const r = Math.hypot(e, n);
    if (r < t.center.radius) return t.center.target ? Tn : null;
    const i = Yl(e, n);
    let a = null;
    for (const c of t.slices) c.enabled === false || !yb(t, c, r) || !Bd(c, i) || (!a || ti(i, c.direction) < ti(i, a.direction) - bl || Math.abs(ti(i, c.direction) - ti(i, a.direction)) <= bl && (c.ring ?? 0) < (a.ring ?? 0)) && (a = c);
    return (a == null ? void 0 : a.id) ?? null;
  }
  function uu(t, e, n) {
    for (let r = t.length - 1; r >= 0; r--) {
      const i = t[r];
      if (e >= i.x && e < i.x + i.w && n >= i.y && n < i.y + i.h) return i.id;
    }
    return null;
  }
  function wl(t, e, n) {
    const r = t.slices.filter((c) => c.enabled !== false);
    if (!r.length) return null;
    const i = Math.min(...r.map((c) => c.ring ?? 0));
    let a = null;
    for (const c of r) (c.ring ?? 0) !== i || !Bd(c, e) || (!a || ti(e, c.direction) < ti(e, a.direction)) && (a = c);
    return (a == null ? void 0 : a.id) ?? null;
  }
  function du(t, e, n) {
    const r = $d(t, e), i = e.outer ?? n, a = (y) => +y.toFixed(3);
    if (e.subtend >= 360) {
      const y = (m) => `M ${a(m)} 0 A ${a(m)} ${a(m)} 0 1 1 ${a(-m)} 0 A ${a(m)} ${a(m)} 0 1 1 ${a(m)} 0 Z`;
      return r > 0 ? `${y(i)} ${y(r)}` : y(i);
    }
    const c = e.direction - e.subtend / 2, u = e.direction + e.subtend / 2, h = (y, m) => {
      const k = jl(y);
      return `${a(k.x * m)} ${a(k.y * m)}`;
    }, f = e.subtend > 180 ? 1 : 0, v = r > 0 ? `L ${h(u, r)} A ${a(r)} ${a(r)} 0 ${f} 0 ${h(c, r)}` : "L 0 0";
    return `M ${h(c, i)} A ${a(i)} ${a(i)} 0 ${f} 1 ${h(u, i)} ${v} Z`;
  }
  function Wd(t) {
    const { count: e, first: n = 0, clockwise: r = true, gap: i = 0, inner: a, outer: c, ring: u } = t;
    if (!(e >= 1)) return [];
    const h = 360 / e, f = t.prefix ?? (u ? `r${u}s` : "s");
    return Array.from({
      length: e
    }, (v, y) => {
      var _a2;
      const m = {
        id: ((_a2 = t.ids) == null ? void 0 : _a2[y]) ?? `${f}${y}`,
        direction: $n(n + (r ? 1 : -1) * y * h),
        subtend: Math.max(0, h - i)
      };
      return a !== void 0 && (m.inner = a), c !== void 0 && (m.outer = c), u !== void 0 && (m.ring = u), m;
    });
  }
  function wb(t, e = {}) {
    const n = [
      ...t
    ].map((a) => ({
      ...a,
      direction: $n(a.direction)
    })).sort((a, c) => a.direction - c.direction), r = n.length, i = e.gap ?? 0;
    return n.map((a, c) => {
      const u = n[(c + r - 1) % r].direction, h = n[(c + 1) % r].direction, f = r === 1 ? 180 : $n(a.direction - u) / 2, v = r === 1 ? 180 : $n(h - a.direction) / 2, y = {
        id: a.id,
        direction: $n(a.direction + (v - f) / 2),
        subtend: Math.max(0, f + v - i)
      };
      return e.inner !== void 0 && (y.inner = e.inner), e.outer !== void 0 && (y.outer = e.outer), e.ring !== void 0 && (y.ring = e.ring), y;
    });
  }
  const Ma = 10;
  function kb(t, e, n = false, r = {}) {
    const i = $n(t), a = jl(i), c = i <= Ma || i >= 360 - Ma, u = Math.abs(i - 180) <= Ma;
    if (n) {
      const x = i < 180;
      return {
        x: a.x * e,
        y: a.y * e,
        anchor: x ? "start" : "end",
        baseline: "middle",
        rotate: x ? i - 90 : i + 90,
        justify: "first",
        flow: "down"
      };
    }
    const h = {
      x: a.x * e,
      y: a.y * e,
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
    const f = i < 180, v = Math.abs(i - 90) <= 22.5 || Math.abs(i - 270) <= 22.5, y = i < 90 || i > 270, m = r.justify === "away" ? v ? "middle" : y ? "bottom" : "top" : "first", k = r.flow === "away" ? f ? "right" : "left" : m === "bottom" ? "up" : "down";
    return {
      ...h,
      anchor: f ? "start" : "end",
      baseline: "middle",
      justify: m,
      flow: k
    };
  }
  function _b(t, e, n = {}) {
    if (!t.length) return Wd({
      ...n,
      count: e.length,
      ids: e
    });
    const r = [
      ...t
    ].map((x) => ({
      ...x,
      direction: $n(x.direction)
    })).sort((x, b) => x.direction - b.direction), i = r.map((x, b) => {
      const E = r[(b + 1) % r.length], C = r.length === 1 ? 360 : $n(E.direction - x.direction) || 360;
      return {
        from: x.direction,
        size: C,
        count: 0,
        share: 0
      };
    }), a = i.reduce((x, b) => x + b.size, 0);
    for (const x of i) x.share = e.length * x.size / a, x.count = Math.floor(x.share);
    let c = e.length - i.reduce((x, b) => x + b.count, 0);
    for (const x of [
      ...i
    ].sort((b, E) => E.share - E.count - (b.share - b.count))) {
      if (c-- <= 0) break;
      x.count++;
    }
    const u = r.map((x) => ({
      ...x,
      pinned: true
    }));
    let h = 0;
    for (const x of i) for (let b = 1; b <= x.count; b++) u.push({
      id: e[h++],
      direction: $n(x.from + x.size * b / (x.count + 1)),
      pinned: false
    });
    u.sort((x, b) => x.direction - b.direction);
    const f = u.length;
    if (f === 1) return wb(u, n);
    const v = (x) => $n(u[(x + 1) % f].direction - u[x].direction) || 360, y = u.map((x, b) => v(b) / 2), m = u.map((x, b) => v((b + f - 1) % f) / 2);
    u.forEach((x, b) => {
      if (!x.pinned) return;
      const E = Math.min(m[b], y[b]);
      m[b] = y[b] = E, y[(b + f - 1) % f] = v((b + f - 1) % f) - E, m[(b + 1) % f] = v(b) - E;
    });
    const k = n.gap ?? 0;
    return u.map((x, b) => {
      const E = x.direction - m[b], C = x.direction + y[b], A = {
        id: x.id,
        direction: $n((E + C) / 2),
        subtend: Math.max(0, C - E - k)
      };
      return n.inner !== void 0 && (A.inner = n.inner), n.outer !== void 0 && (A.outer = n.outer), n.ring !== void 0 && (A.ring = n.ring), A;
    });
  }
  function Sb(t, e, n, r = {}) {
    const i = r.gap ?? 4, a = r.step ?? 2, c = r.max ?? n + 240, u = (h) => {
      const f = t.map((v) => {
        const y = h - e;
        return {
          left: v.left + v.dx * y,
          right: v.right + v.dx * y,
          top: v.top + v.dy * y,
          bottom: v.bottom + v.dy * y
        };
      });
      for (let v = 0; v < f.length; v++) for (let y = v + 1; y < f.length; y++) {
        const m = f[v], k = f[y];
        if (m.left < k.right + i && k.left < m.right + i && m.top < k.bottom + i && k.top < m.bottom + i) return true;
      }
      return false;
    };
    for (let h = n; h < c; h += a) if (!u(h)) return h;
    return c;
  }
  const xb = 12;
  function oi(t, e = []) {
    const n = t.count ?? e.length, r = t.evenify === false ? 0 : t.evenify === "always" ? 1 / 0 : t.evenify === true || t.evenify === void 0 ? xb : t.evenify, i = n % 2 === 1 && n + 1 <= r ? n + 1 : n, a = Wd({
      ...t,
      count: i
    }), c = {};
    return a.forEach((u, h) => {
      const f = e[h];
      f && (c[u.id] = f);
    }), {
      kind: "pie",
      label: t.label,
      shape: {
        center: t.center ?? {
          radius: 12
        },
        slices: a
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
  const fu = (t) => !!t && t.kind !== "linear";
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
  const ls = "back";
  function Tb(t, e, n = "Back") {
    if (t.keepShape) return t;
    const r = t.shape.slices.map((u) => t.items[u.id]).filter((u) => !!u), i = r.map((u, h) => `i${h}`), a = _b([
      {
        id: ls,
        direction: e + 180
      }
    ], i), c = {
      [ls]: {
        label: n,
        action: ls
      }
    };
    return r.forEach((u, h) => c[i[h]] = u), {
      ...t,
      shape: {
        ...t.shape,
        slices: a
      },
      items: c
    };
  }
  const hu = {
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
  function pu(t) {
    return t ? Object.keys(hu).filter((e) => t[e]).map((e) => `${hu[e]}:${t[e]}`).join(";") : "";
  }
  const Eb = {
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
  class Ab {
    constructor(e, n = {}) {
      this.pie = e, this.phase = "closed", this.current = null, this.targets = [], this.x = 0, this.y = 0, this.movedAt = 0, this.furthest = 0, this.sx = 0, this.sy = 0, this.visible = false, this.restX = 0, this.restY = 0, this.nudged = 0, this.policy = {
        ...Eb,
        ...n
      };
    }
    get open() {
      return this.phase !== "closed";
    }
    get pulled() {
      var _a2, _b2;
      const e = this.current;
      if (e === null || e === Tn) return 0;
      const n = (_a2 = Dn(this.pie, e)) == null ? void 0 : _a2.pull;
      if (!n) return 1;
      const i = (((_b2 = this.pie.shape.slices.find((v) => v.id === e.split(".")[0])) == null ? void 0 : _b2.direction) ?? 0) * Math.PI / 180, a = (v, y) => v * Math.sin(i) - y * Math.cos(i), c = n.most ?? 1 / 0, [u, h] = [
        this.pullFrom(e),
        this.pie.shape.center.radius
      ], f = this.visible && Math.hypot(this.x, this.y) >= h ? a(this.x, this.y) - u : 0;
      return n.smooth ? Math.min(c, Math.max(0, 1 + f / (f > 0 ? n.step : Math.max(1, u - h)) + this.nudged / 10)) : Math.min(c, Math.max(1, 1 + Math.max(0, Math.floor(f / n.step)) + this.nudged));
    }
    pullFrom(e) {
      var _a2, _b2;
      const r = (((_a2 = this.pie.shape.slices.find((a) => a.id === e.split(".")[0])) == null ? void 0 : _a2.direction) ?? 0) * Math.PI / 180, i = this.targets.find((a) => a.id === e);
      return i ? Math.max(...[
        i.x,
        i.x + i.w
      ].flatMap((a) => [
        i.y,
        i.y + i.h
      ].map((c) => a * Math.sin(r) - c * Math.cos(r)))) : (((_b2 = this.pie.labels) == null ? void 0 : _b2.radius) ?? 60) + 40;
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
      this.phase = "pressed", this.movedAt = e, this.visible = false, this.nudged = 0, this.x = this.y = this.sx = this.sy = this.furthest = this.restX = this.restY = 0, this.current = this.pie.shape.center.target && !this.pie.linear ? Tn : null, this.pie.linear && (this.visible = true), this.clock(e);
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
      const a = this.current;
      this.current = this.pick(), this.current !== a && (this.nudged = 0);
    }
    aim(e, n) {
      if (this.phase === "closed") return;
      const r = this.current;
      this.current = wl(this.pie.shape, e) ?? this.current, this.current !== r && (this.nudged = 0), this.visible = true, this.clock(n);
    }
    choices() {
      var _a2, _b2;
      const e = this.pie.shape.center.target ? [
        Tn
      ] : [];
      for (const n of this.pie.shape.slices) {
        const r = this.pie.items[n.id];
        n.enabled === false || !r || ((r.label || !((_a2 = r.list) == null ? void 0 : _a2.length)) && e.push(n.id), (_b2 = r.list) == null ? void 0 : _b2.forEach((i, a) => e.push(`${n.id}.${a}`)));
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
      if (this.pie.linear) return uu(this.targets, this.x, this.y);
      const e = this.pie.shape, n = () => Math.hypot(this.sx, this.sy) >= this.policy.minMotion ? wl(e, Yl(this.sx, this.sy)) : this.current;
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
      return uu(this.targets, this.x, this.y) ?? bb(this.pie.shape, this.x, this.y);
    }
    choosable(e) {
      if (e === null) return false;
      if (e === Tn) return !!this.pie.shape.center.target;
      const n = Dn(this.pie, e);
      return n && n.list && !n.label ? false : n ? !n.disabled && (!(n.readout || n.info) || !!n.submenu) : this.policy.chooseEmpty;
    }
    release(e) {
      if (this.clock(e), this.phase === "closed") return null;
      if (this.phase === "pressed" && this.furthest <= this.policy.clickRadius && (this.current !== Tn || !this.policy.clickChoosesCenter) && this.policy.stayOpenOnClick) return this.phase = "clicked", this.visible = true, null;
      const r = this.current;
      return this.readable(r) ? this.stayToRead(r) : (this.close(), this.choosable(r) ? {
        chosen: r
      } : {
        cancelled: true
      });
    }
    readable(e) {
      if (e === null || e === Tn) return false;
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
  var Pb = te('<span class="state svelte-aa7qmt" aria-hidden="true"> </span>'), Mb = te('<span class="mark svelte-aa7qmt" aria-hidden="true"> </span>'), Cb = te('<span tabindex="-1"><!> <!></span>'), Rb = cr('<circle class="shadow svelte-aa7qmt"></circle>'), Ib = cr("<path></path>"), Lb = cr('<path class="lit svelte-aa7qmt"></path>'), Ob = cr('<line class="edge svelte-aa7qmt"></line>'), Fb = cr("<line></line>"), Db = cr('<line class="notch passed svelte-aa7qmt"></line>'), Nb = te("<div><!> <!></div>"), Ub = te('<span class="title svelte-aa7qmt"> </span>'), Bb = te("<span> </span>"), $b = te('<div role="menu"><svg width="2" height="2" viewBox="-1 -1 2 2" overflow="visible" aria-hidden="true" class="svelte-aa7qmt"><defs><radialGradient gradientUnits="userSpaceOnUse" cx="0" cy="0"><stop offset="0"></stop><stop></stop><stop></stop><stop offset="1" stop-opacity="0"></stop></radialGradient></defs><!><!><!><!><!><!><circle></circle></svg> <!> <!> <!> <span class="spoken svelte-aa7qmt" aria-live="assertive"> </span> <span class="spoken svelte-aa7qmt" aria-live="polite"> </span></div>'), Wb = cr('<svg class="virtual-pointer svelte-aa7qmt" width="13" height="20" viewBox="0 0 13 20" aria-hidden="true"><path d="M1 1 L1 16 L5 12 L8 19 L10 18 L7 11 L12 11 Z" fill="#000" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"></path></svg>'), zb = te("<!>  <!>", 1);
  function Po(t, e) {
    St(e, true);
    const n = ($, ie = la, Fe = la, Ze = la) => {
      const st = le(() => ie().radio ? "menuitemradio" : ie().checked !== void 0 ? "menuitemcheckbox" : "menuitem");
      var je = Cb(), yt = M(je);
      {
        var bt = (wt) => {
          var mn = Pb(), sn = M(mn, true);
          S(mn), he(() => ee(sn, ie().radio ? ie().checked ? "\u25C9" : "\u25CB" : ie().checked ? "\u2611" : "\u2610")), V(wt, mn);
        };
        Ie(yt, (wt) => {
          o(st) !== "menuitem" && wt(bt);
        });
      }
      var rn = P(yt, 1, true), At = P(rn);
      {
        var An = (wt) => {
          var mn = Mb(), sn = M(mn, true);
          S(mn), he((Vn) => ee(sn, Vn), [
            () => E(ie())
          ]), V(wt, mn);
        }, g = le(() => E(ie()));
        Ie(At, (wt) => {
          o(g) && wt(An);
        });
      }
      S(je), he((wt, mn) => {
        et(je, 1, hr([
          "label",
          {
            entry: Ze(),
            current: o(L) === Fe(),
            off: ie().disabled,
            readout: ie().readout,
            info: ie().info || ie().readout,
            wrap: ie().wrap
          }
        ]), "svelte-aa7qmt"), me(je, "role", o(st)), me(je, "aria-checked", o(st) === "menuitem" ? void 0 : !!ie().checked), Tt(je, wt), me(je, "aria-disabled", ie().disabled || void 0), me(je, "aria-haspopup", ie().submenu ? "menu" : void 0), me(je, "aria-roledescription", ie().info || ie().readout ? "information" : void 0), me(je, "title", ie().about), me(je, "data-target", Fe()), ee(rn, mn);
      }, [
        () => pu(ie().colors),
        () => nn(ie(), Fe())
      ]), Z("click", je, () => er(Fe())), V($, je);
    }, r = {
      pie: "\u{1F967}",
      menu: "\u2630",
      command: ""
    };
    let i = Ct(e, "pressed", 3, true), a = Ct(e, "pinned", 3, false), c = Ct(e, "policy", 19, () => ({})), u = Ct(e, "shadow", 19, () => ({})), h = Ct(e, "lock", 3, false), f = Ct(e, "backSlice", 3, false), v = Ct(e, "title", 3, true), y = Ct(e, "describe", 3, true), m = Ct(e, "edgeSlide", 3, false), k = Ct(e, "marks", 3, r), x = Ct(e, "layout", 19, () => ({})), b = null;
    const E = ($) => {
      if (!k()) return "";
      const ie = {
        ...r,
        ...k()
      };
      return $.submenu ? fu($.submenu) ? ie.pie : ie.menu : $.info || $.readout || $.disabled ? "" : ie.command;
    };
    let C = X(Rt([]));
    const A = le(() => o(C).length ? o(C)[o(C).length - 1].pie : e.pie), N = le(() => o(C).length ? o(C)[o(C).length - 1].at : e.at);
    let T = {
      x: 0,
      y: 0
    }, L = X(null), O = X(false), z = X(0), W = X(0), ue = 0, ye = X(void 0), Te = X(null);
    const ne = le(() => {
      var _a2;
      return ((_a2 = o(A).labels) == null ? void 0 : _a2.radius) ?? 60;
    }), ce = le(() => o(Te) && o(Te).pie === o(A) ? o(Te).radius : o(ne)), Re = le(() => e.radius ?? o(ce) + 44), ge = le(() => o(A).shape.center.radius), _e = le(() => e.edge ?? o(ge) + Math.max(12, (o(ce) - o(ge)) * 0.55)), de = le(() => u().radius ?? o(ce) + 64), ve = le(() => o(de) + 96), Ce = le(() => u().opacity ?? 0.72), pe = le(() => o(Ce) * 0.55), se = le(() => o(A).linear ? 4 : 10), q = le(() => !!o(A).linear), be = 96;
    let Pe = X(Rt({
      top: -(o(ce) + 24),
      bottom: o(ce) + 24
    }));
    const Se = ($, ie) => {
      const Fe = $ * Math.PI / 180;
      return {
        x: +(Math.sin(Fe) * ie).toFixed(3),
        y: +(-Math.cos(Fe) * ie).toFixed(3)
      };
    }, H = le(() => o(A).shape.slices.length < 2 ? [] : o(A).shape.slices.map(($) => $.direction - $.subtend / 2)), Ee = le(() => o(L) && o(L) !== Tn ? o(A).shape.slices.find(($) => ($.id === o(L) || o(L).startsWith(`${$.id}.`)) && !!o(A).items[$.id]) : void 0), $e = `pie-shadow-${Math.random().toString(36).slice(2, 9)}`, Ke = {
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
    let Q = null;
    function U($, ie) {
      Q && Q.item !== $ && J(), !(!($ == null ? void 0 : $.preview) || $.disabled || (Q == null ? void 0 : Q.n) === ie) && (Q = {
        item: $,
        n: ie
      }, $.preview(ie));
    }
    function J() {
      var _a2, _b2;
      const $ = Q;
      Q = null, (_b2 = $ == null ? void 0 : (_a2 = $.item).preview) == null ? void 0 : _b2.call(_a2, null);
    }
    function re() {
      var _a2;
      if (b) {
        if (I(z, b.pulled, true), b.open) {
          const $ = b.current && b.current !== Tn ? Dn(o(A), b.current) : void 0;
          ($ == null ? void 0 : $.pull) && I(W, b.pullFrom(b.current), true), U($, o(z));
        }
        b.current !== o(L) && (I(L, b.current, true), (_a2 = e.onhighlight) == null ? void 0 : _a2.call(e, o(L), o(L) ? Dn(o(A), o(L)) : void 0)), I(O, a() || b.visible, true);
      }
    }
    function Oe($, ie = false) {
      var _a2, _b2;
      if (re(), !!$) {
        if ("read" in $) {
          dn($.read);
          return;
        }
        if ("cancelled" in $ && !ie && o(C).length && ($ = {
          chosen: ls
        }), "chosen" in $) {
          const Fe = $.chosen, Ze = Fe === Tn ? void 0 : Dn(o(A), Fe);
          if ((Ze == null ? void 0 : Ze.preview) && ((Q == null ? void 0 : Q.item) !== Ze && U(Ze, 1), Q = null), Fe === ls && o(C).length) {
            I(C, o(C).slice(0, -1).map((st, je, yt) => je === yt.length - 1 ? {
              ...st,
              at: {
                ...T
              }
            } : st), true), o(C).length || I(Le, {
              ...T
            }, true), Kt(false);
            return;
          }
          if (Ze && fu(Ze.submenu)) {
            const st = o(A).shape.slices.find((je) => je.id === Fe.split(".")[0]);
            I(C, [
              ...o(C),
              {
                pie: f() ? Tb(Ze.submenu, (st == null ? void 0 : st.direction) ?? 0) : Ze.submenu,
                at: {
                  ...T
                }
              }
            ], true), Kt(false);
            return;
          }
          Ht(), I(C, [], true), rt(), (_a2 = e.onchoose) == null ? void 0 : _a2.call(e, Fe, Ze);
          return;
        }
        Ht(), I(C, [], true), rt(), (_b2 = e.oncancel) == null ? void 0 : _b2.call(e);
      }
    }
    let Le = X(null);
    const lt = le(() => o(Le) ?? e.at);
    let G = X(Rt({
      x: 0,
      y: 0
    }));
    const ae = le(() => {
      const $ = (o(C).length ? o(N) : o(lt)) ?? e.at;
      return $ ? {
        x: $.x + o(G).x,
        y: $.y + o(G).y
      } : null;
    });
    let j = X(null), De = false, We = false;
    const He = () => typeof document < "u" && !!document.pointerLockElement;
    function nt() {
      var _a2, _b2;
      if (He() || typeof document > "u") return;
      const $ = document.documentElement;
      try {
        const ie = (_a2 = $.requestPointerLock) == null ? void 0 : _a2.call($);
        We = true, (_b2 = ie == null ? void 0 : ie.catch) == null ? void 0 : _b2.call(ie, () => We = false);
      } catch {
        We = false;
      }
    }
    function rt() {
      We && (We = false, typeof document < "u" && document.pointerLockElement === document.documentElement && document.exitPointerLock());
    }
    function Y() {
      const $ = o(ae);
      b && $ && He() && I(j, {
        x: $.x + b.x,
        y: $.y + b.y
      }, true);
    }
    ht(() => (o(ae), mr(Y), document.addEventListener("pointerlockchange", Y), () => document.removeEventListener("pointerlockchange", Y)));
    function ke($) {
      T = {
        x: $.clientX,
        y: $.clientY
      };
      const ie = o(ae);
      if ($.clientX, $.clientY, !b || !ie) return;
      const Fe = !!document.pointerLockElement;
      Fe ? b.motion($.movementX, $.movementY, $.timeStamp) : b.pointer($.clientX - ie.x, $.clientY - ie.y, $.timeStamp), I(j, Fe ? {
        x: ie.x + b.x,
        y: ie.y + b.y
      } : null, true), re();
    }
    function ze($) {
      !b || a() || ($.preventDefault(), $.stopPropagation());
    }
    function Ve() {
      const $ = (Ze) => {
        Ze.preventDefault(), Ze.stopPropagation(), ie();
      }, ie = () => {
        window.removeEventListener("click", $, true), clearTimeout(Fe);
      };
      window.addEventListener("click", $, true);
      const Fe = setTimeout(ie, 400);
    }
    function ct($) {
      !b || a() || ($.preventDefault(), $.stopPropagation(), b.press($.timeStamp), re());
    }
    function pt($) {
      !b || a() || ($.preventDefault(), $.stopPropagation(), De = false, He() || I(j, null), Oe(b.release($.timeStamp)), b || Ve());
    }
    const Me = /* @__PURE__ */ new Set(), we = {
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
    function it($) {
      Me.delete($.key);
    }
    function Xt($) {
      var _a2, _b2;
      if (!b) return;
      if ($.key === "Escape") {
        $.preventDefault(), Oe(b.cancel(), true);
        return;
      }
      if (we[$.key] && o(q)) {
        $.preventDefault(), $.stopPropagation(), b.step($.key === "ArrowDown" || $.key === "ArrowRight" ? 1 : -1, $.timeStamp), re();
        return;
      }
      if (we[$.key]) {
        $.preventDefault(), $.stopPropagation(), Me.add($.key);
        let Ze = 0, st = 0;
        for (const je of Me) Ze += we[je][0], st += we[je][1];
        (Ze || st) && b.aim(Yl(Ze, st), $.timeStamp), re();
        return;
      }
      if ($.key === "Tab") {
        $.preventDefault(), $.stopPropagation(), b.step($.shiftKey ? -1 : 1, $.timeStamp), re();
        return;
      }
      if ($.key === "Enter" || $.key === " ") {
        $.preventDefault(), $.stopPropagation(), Oe(b.choose($.timeStamp), true);
        return;
      }
      if (($.key === "+" || $.key === "=" || $.key === "-") && o(L) && ((_a2 = Dn(o(A), o(L))) == null ? void 0 : _a2.pull)) {
        $.preventDefault(), $.stopPropagation(), b.nudge($.key === "-" ? -1 : 1), re();
        return;
      }
      const ie = Ke[$.code];
      if (ie === void 0) return;
      $.preventDefault();
      const Fe = ie === "center" ? o(A).shape.center.target ? Tn : null : wl(o(A).shape, ie);
      Fe && (Fe === Tn || o(A).items[Fe] && !((_b2 = o(A).items[Fe]) == null ? void 0 : _b2.disabled)) && Oe({
        chosen: Fe
      });
    }
    function mt() {
      b && (b.tick(performance.now()), re(), o(O) || (ue = requestAnimationFrame(mt)));
    }
    function Kt($ = i()) {
      if (Ht(), !e.at) return;
      I(G, {
        x: 0,
        y: 0
      }, true), I(j, null), o(C).length || o(Le) ? {
        ...T
      } : {
        ...e.at
      }, b = new Ab(o(A), c());
      const ie = performance.now();
      De = $ && !a(), De && !o(C).length && !o(Le) && ({
        ...e.at
      }, h() && nt()), $ && !a() ? b.press(ie) : b.openClicked(ie), re(), Y(), window.addEventListener("pointermove", ke, true), window.addEventListener("pointerdown", ct, true), window.addEventListener("pointerup", pt, true), window.addEventListener("keydown", Xt, true), window.addEventListener("keyup", it, true);
      for (const Fe of [
        "mousedown",
        "mouseup",
        "click",
        "auxclick",
        "contextmenu"
      ]) window.addEventListener(Fe, ze, true);
      o(O) || (ue = requestAnimationFrame(mt));
    }
    function Ht() {
      if (J(), b = null, I(L, null), I(z, 0), I(O, false), !(typeof window > "u")) {
        cancelAnimationFrame(ue), window.removeEventListener("pointermove", ke, true), window.removeEventListener("pointerdown", ct, true), window.removeEventListener("pointerup", pt, true), window.removeEventListener("keydown", Xt, true), window.removeEventListener("keyup", it, true);
        for (const $ of [
          "mousedown",
          "mouseup",
          "click",
          "auxclick",
          "contextmenu"
        ]) window.removeEventListener($, ze, true);
        Me.clear();
      }
    }
    ht(() => (e.at, e.pie, a(), mr(() => {
      I(C, [], true), I(Le, null), Kt();
    }), () => mr(Ht))), Ll(() => {
      Ht(), rt();
    }), ht(() => {
      if (!o(O) || !o(ye) || !e.at) return;
      const $ = o(ye), ie = o(ae) ?? e.at, Fe = o(ce), Ze = requestAnimationFrame(() => {
        var _a2, _b2;
        if (!b) return;
        const st = (_a2 = o(A).labels) == null ? void 0 : _a2.fit;
        if (st && !o(q)) {
          const yt = [
            ...$.querySelectorAll(".group[data-dir]")
          ].map((At) => {
            const An = At.getBoundingClientRect(), g = jl(Number(At.dataset.dir));
            return {
              left: An.left - ie.x,
              right: An.right - ie.x,
              top: An.top - ie.y,
              bottom: An.bottom - ie.y,
              dx: g.x,
              dy: g.y
            };
          }), bt = typeof st == "object" ? st : {}, rn = Sb(yt, Fe, o(ne), bt);
          if (rn !== Fe) {
            I(Te, {
              pie: o(A),
              radius: rn
            });
            return;
          }
        }
        const je = [
          ...$.querySelectorAll(".group")
        ].map((yt) => yt.getBoundingClientRect());
        if (je.length) {
          const yt = o(q) ? -1 / 0 : o(_e), bt = Math.round(Math.min(-yt, ...je.map((At) => At.top - ie.y))), rn = Math.round(Math.max(yt, ...je.map((At) => At.bottom - ie.y)));
          (bt !== o(Pe).top || rn !== o(Pe).bottom) && I(Pe, {
            top: bt,
            bottom: rn
          }, true);
        }
        if (je.length && !o(G).x && !o(G).y && !jt && typeof innerWidth == "number") {
          const bt = (_b2 = $.querySelector(".title")) == null ? void 0 : _b2.getBoundingClientRect(), At = y() && (!!o(A).note || Object.values(o(A).items).some((D) => D == null ? void 0 : D.about)) ? [
            ...je,
            {
              left: ie.x,
              right: ie.x,
              top: ie.y + o(Pe).bottom + o(se),
              bottom: ie.y + o(Pe).bottom + o(se) + be
            }
          ] : [
            ...je
          ];
          bt && At.push({
            left: ie.x - bt.width / 2,
            right: ie.x + bt.width / 2,
            top: ie.y + o(Pe).top - o(se) - bt.height,
            bottom: ie.y + o(Pe).top - o(se)
          });
          const An = Math.min(...At.map((D) => D.left)), g = Math.max(...At.map((D) => D.right)), wt = Math.min(...At.map((D) => D.top)), mn = Math.max(...At.map((D) => D.bottom)), sn = An < 4 ? 4 - An : g > innerWidth - 4 ? innerWidth - 4 - g : 0, Vn = wt < 4 ? 4 - wt : mn > innerHeight - 4 ? innerHeight - 4 - mn : 0;
          if (sn || Vn) {
            const D = {
              x: Math.round(sn),
              y: Math.round(Vn)
            };
            m() ? Je(D) : I(G, D, true);
            return;
          }
        }
        b.targets = [
          ...$.querySelectorAll("[data-target]")
        ].map((yt) => {
          const bt = yt.getBoundingClientRect();
          return {
            id: yt.dataset.target ?? "",
            x: bt.left - ie.x,
            y: bt.top - ie.y,
            w: bt.width,
            h: bt.height
          };
        });
      });
      return () => cancelAnimationFrame(Ze);
    });
    let jt = false;
    function Je($) {
      jt = true;
      const ie = performance.now(), Fe = 180, Ze = (st) => {
        const je = Math.min(1, (st - ie) / Fe), yt = 1 - (1 - je) ** 3;
        I(G, {
          x: Math.round($.x * yt),
          y: Math.round($.y * yt)
        }, true);
        const bt = o(ae);
        b && bt && He() && I(j, {
          x: bt.x + b.x,
          y: bt.y + b.y
        }, true), je < 1 && b ? requestAnimationFrame(Ze) : jt = false;
      };
      requestAnimationFrame(Ze);
    }
    const nn = ($, ie) => {
      var _a2;
      return ((_a2 = $ == null ? void 0 : $.pull) == null ? void 0 : _a2.text) && o(L) === ie && o(z) ? $.pull.text(o(z)) : $ == null ? void 0 : $.label;
    }, yn = le(() => {
      const $ = o(L) && o(L) !== Tn ? Dn(o(A), o(L)) : void 0, ie = ($ == null ? void 0 : $.pull) && o(A).shape.slices.find((st) => {
        var _a2;
        return st.id === ((_a2 = o(L)) == null ? void 0 : _a2.split(".")[0]);
      });
      if (!($ == null ? void 0 : $.pull) || !ie) return [];
      const { step: Fe, most: Ze = 1 / 0 } = $.pull;
      return Array.from({
        length: Math.max(0, Math.min(Ze, Math.floor(o(z)) + Math.ceil(120 / Fe), 400) - 1)
      }, (st, je) => {
        const yt = Se(ie.direction, o(W) + (je + 1) * Fe), [bt, rn] = [
          Se(ie.direction + 90, 1).x,
          Se(ie.direction + 90, 1).y
        ], At = (je + 2) % 10 && Fe < 10 ? 4 : 9;
        return {
          x1: yt.x - bt * At,
          y1: yt.y - rn * At,
          x2: yt.x + bt * At,
          y2: yt.y + rn * At,
          passed: je + 2 <= o(z)
        };
      });
    }), un = le(() => {
      var _a2;
      const $ = o(L) && o(L) !== Tn ? Dn(o(A), o(L)) : void 0, ie = ((_a2 = $ == null ? void 0 : $.pull) == null ? void 0 : _a2.smooth) && o(A).shape.slices.find((Fe) => {
        var _a3;
        return Fe.id === ((_a3 = o(L)) == null ? void 0 : _a3.split(".")[0]);
      });
      return !($ == null ? void 0 : $.pull) || !ie ? null : {
        a: Se(ie.direction, o(ge)),
        b: Se(ie.direction, o(z) <= 1 ? o(ge) + (o(W) - o(ge)) * o(z) : o(W) + (o(z) - 1) * $.pull.step)
      };
    });
    let pn = X(null), Zt = X(0);
    ht(() => {
      o(bn), o(ae), o(G);
      const $ = o(pn);
      if (!$ || typeof innerWidth != "number") return;
      const ie = requestAnimationFrame(() => {
        const Fe = $.getBoundingClientRect(), Ze = 4, st = Fe.left - o(Zt), je = Fe.right - o(Zt);
        I(Zt, st < Ze ? Ze - st : je > innerWidth - Ze ? innerWidth - Ze - je : 0, true);
      });
      return () => cancelAnimationFrame(ie);
    });
    const Sn = le(() => {
      var _a2;
      return o(L) && o(L) !== Tn ? ((_a2 = Dn(o(A), o(L))) == null ? void 0 : _a2.about) ?? "" : "";
    }), bn = le(() => o(Sn) || (o(L) ? "" : o(A).note ?? ""));
    function er($) {
      var _a2;
      const ie = Dn(o(A), $);
      !a() || !ie || ie.disabled || ((ie.info || ie.readout) && !ie.submenu ? dn($) : (_a2 = e.onchoose) == null ? void 0 : _a2.call(e, $, ie));
    }
    function wn($) {
      const ie = {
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
        translate: `${ie[0]} ${Fe[0]}`,
        origin: `${ie[1]} ${Fe[1]}`,
        align: st
      };
    }
    const ot = ($) => ($ ?? "").replace(/\s*\n\s*/g, " "), Ne = ($) => $ ? $.submenu ? ", submenu" : $.info || $.readout ? ", information" : $.disabled ? ", unavailable" : $.radio || $.checked !== void 0 ? $.checked ? ", checked" : ", not checked" : "" : "";
    let qt = X("");
    function dn($) {
      var _a2;
      const ie = Dn(o(A), $), Fe = [
        ot(ie == null ? void 0 : ie.label),
        ie == null ? void 0 : ie.about
      ].filter(Boolean).join(". ");
      I(qt, o(qt) === Fe ? `${Fe} ` : Fe, true), (_a2 = e.onread) == null ? void 0 : _a2.call(e, $, ie);
    }
    var fn = zb(), qn = gt(fn);
    {
      var Pr = ($) => {
        const ie = le(() => o(ae) ?? e.at);
        var Fe = $b();
        let Ze;
        var st = M(Fe), je = M(st), yt = M(je), bt = M(yt);
        Tt(bt, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var rn = P(bt);
        Tt(rn, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var At = P(rn);
        Tt(At, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var An = P(At);
        Tt(An, "", {}, {
          "stop-color": "var(--pie-shadow)"
        }), S(yt), S(je);
        var g = P(je);
        {
          var wt = (ut) => {
            var Ge = Rb();
            he(() => {
              me(Ge, "r", o(ve)), me(Ge, "fill", `url(#${$e})`);
            }), V(ut, Ge);
          };
          Ie(g, (ut) => {
            o(q) || ut(wt);
          });
        }
        var mn = P(g);
        {
          var sn = (ut) => {
            var Ge = Wn(), Pt = gt(Ge);
            at(Pt, 17, () => o(A).shape.slices, (Cn) => Cn.id, (Cn, kn) => {
              const Yr = le(() => o(A).items[o(kn).id]);
              var Yn = Ib();
              he((dr) => {
                var _a2;
                me(Yn, "d", dr), me(Yn, "data-slot", o(kn).id), et(Yn, 0, hr([
                  "hit",
                  {
                    off: !o(Yr) || o(kn).enabled === false || ((_a2 = o(Yr)) == null ? void 0 : _a2.disabled)
                  }
                ]), "svelte-aa7qmt");
              }, [
                () => du(o(A).shape, o(kn), o(Re))
              ]), Z("click", Yn, () => er(o(kn).id)), V(Cn, Yn);
            }), V(ut, Ge);
          };
          Ie(mn, (ut) => {
            a() && !o(q) && ut(sn);
          });
        }
        var Vn = P(mn);
        {
          var D = (ut) => {
            var Ge = Lb();
            he((Pt) => me(Ge, "d", Pt), [
              () => du(o(A).shape, o(Ee), o(_e))
            ]), V(ut, Ge);
          };
          Ie(Vn, (ut) => {
            o(Ee) && !o(q) && ut(D);
          });
        }
        var fe = P(Vn);
        at(fe, 17, () => o(q) ? [] : o(H), eo, (ut, Ge) => {
          const Pt = le(() => Se(o(Ge), o(ge))), Cn = le(() => Se(o(Ge), o(_e)));
          var kn = Ob();
          he(() => {
            me(kn, "x1", o(Pt).x), me(kn, "y1", o(Pt).y), me(kn, "x2", o(Cn).x), me(kn, "y2", o(Cn).y);
          }), V(ut, kn);
        });
        var qe = P(fe);
        at(qe, 17, () => o(yn), eo, (ut, Ge) => {
          var Pt = Fb();
          he(() => {
            me(Pt, "x1", o(Ge).x1), me(Pt, "y1", o(Ge).y1), me(Pt, "x2", o(Ge).x2), me(Pt, "y2", o(Ge).y2), et(Pt, 0, hr([
              "notch",
              {
                passed: o(Ge).passed
              }
            ]), "svelte-aa7qmt");
          }), V(ut, Pt);
        });
        var Qe = P(qe);
        {
          var It = (ut) => {
            var Ge = Db();
            he(() => {
              me(Ge, "x1", o(un).a.x), me(Ge, "y1", o(un).a.y), me(Ge, "x2", o(un).b.x), me(Ge, "y2", o(un).b.y);
            }), V(ut, Ge);
          };
          Ie(Qe, (ut) => {
            o(un) && ut(It);
          });
        }
        var Lt = P(Qe);
        S(st);
        var Ye = P(st, 2);
        at(Ye, 17, () => o(A).shape.slices, (ut) => ut.id, (ut, Ge) => {
          const Pt = le(() => o(A).items[o(Ge).id]);
          var Cn = Wn(), kn = gt(Cn);
          {
            var Yr = (Yn) => {
              const dr = le(() => {
                var _a2;
                return kb(o(Ge).direction, o(ce), (_a2 = o(A).labels) == null ? void 0 : _a2.rotate, {
                  ...x(),
                  ...o(A).labels,
                  ...o(Pt).layout
                });
              }), Vi = le(() => wn(o(dr)));
              var Mr = Nb();
              let Is;
              var jr = M(Mr);
              {
                var ui = (tr) => {
                  n(tr, () => o(Pt), () => o(Ge).id, () => false);
                };
                Ie(jr, (tr) => {
                  o(Pt).label && tr(ui);
                });
              }
              var Ls = P(jr, 2);
              at(Ls, 17, () => o(Pt).list ?? [], eo, (tr, Ko, di) => {
                n(tr, () => o(Ko), () => `${o(Ge).id}.${di}`, () => true);
              }), S(Mr), he(() => {
                et(Mr, 1, hr([
                  "group",
                  `flow-${o(dr).flow}`
                ]), "svelte-aa7qmt"), me(Mr, "data-dir", o(Ge).direction), Is = Tt(Mr, "", Is, {
                  left: `${o(dr).x ?? ""}px`,
                  top: `${o(dr).y ?? ""}px`,
                  translate: o(Vi).translate,
                  "transform-origin": o(Vi).origin,
                  "align-items": o(q) ? "stretch" : o(Vi).align,
                  transform: o(dr).rotate ? `rotate(${o(dr).rotate}deg)` : void 0
                });
              }), V(Yn, Mr);
            };
            Ie(kn, (Yn) => {
              var _a2;
              o(Pt) && (o(Pt).label || ((_a2 = o(Pt).list) == null ? void 0 : _a2.length)) && Yn(Yr);
            });
          }
          V(ut, Cn);
        });
        var Nt = P(Ye, 2);
        {
          var kt = (ut) => {
            var Ge = Ub();
            let Pt;
            var Cn = M(Ge, true);
            S(Ge), he(() => {
              Pt = Tt(Ge, "", Pt, {
                "--t": `${o(Pe).top - o(se)}px`
              }), ee(Cn, o(A).label);
            }), V(ut, Ge);
          };
          Ie(Nt, (ut) => {
            v() && o(A).label && ut(kt);
          });
        }
        var Ut = P(Nt, 2);
        {
          var Qt = (ut) => {
            var Ge = Bb();
            let Pt;
            var Cn = M(Ge, true);
            S(Ge), an(Ge, (kn) => I(pn, kn), () => o(pn)), he(() => {
              et(Ge, 1, hr([
                "about",
                {
                  note: !o(Sn)
                }
              ]), "svelte-aa7qmt"), Pt = Tt(Ge, "", Pt, {
                "--d": `${o(Pe).bottom + o(se)}px`,
                "--dw": "416px",
                "--dh": "96px",
                "--ds": `${o(Zt) ?? ""}px`
              }), ee(Cn, o(bn));
            }), V(ut, Ge);
          };
          Ie(Ut, (ut) => {
            y() && o(bn) && ut(Qt);
          });
        }
        var zn = P(Ut, 2), Pn = M(zn, true);
        S(zn);
        var Ln = P(zn, 2), vr = M(Ln, true);
        S(Ln), S(Fe), an(Fe, (ut) => I(ye, ut), () => o(ye)), he((ut, Ge) => {
          et(Fe, 1, hr([
            "pie",
            {
              pinned: a(),
              linear: o(q)
            }
          ]), "svelte-aa7qmt"), Ze = Tt(Fe, ut, Ze, {
            left: `${o(ie).x ?? ""}px`,
            top: `${o(ie).y ?? ""}px`
          }), me(Fe, "aria-label", o(A).label ?? "Pie menu"), me(yt, "id", $e), me(yt, "r", o(ve)), me(bt, "stop-opacity", o(pe)), me(rn, "offset", 0.55 * o(ce) / o(ve)), me(rn, "stop-opacity", o(pe)), me(At, "offset", o(de) / o(ve)), me(At, "stop-opacity", o(Ce)), me(Lt, "r", o(q) ? 0 : o(ge)), et(Lt, 0, hr([
            "center",
            {
              current: o(L) === Tn,
              target: o(A).shape.center.target
            }
          ]), "svelte-aa7qmt"), ee(Pn, Ge), ee(vr, o(qt));
        }, [
          () => pu({
            ...e.colors,
            ...o(A).colors
          }),
          () => o(L) === Tn ? "Centre" : o(L) ? `${ot(nn(Dn(o(A), o(L)), o(L)))}${Ne(Dn(o(A), o(L)))}${o(Sn) ? `. ${o(Sn)}` : ""}` : ""
        ]), V($, Fe);
      };
      Ie(qn, ($) => {
        e.at && o(O) && $(Pr);
      });
    }
    var Vr = P(qn, 2);
    {
      var ci = ($) => {
        var ie = Wb();
        let Fe;
        he(() => Fe = Tt(ie, "", Fe, {
          left: `${o(j).x ?? ""}px`,
          top: `${o(j).y ?? ""}px`
        })), V($, ie);
      };
      Ie(Vr, ($) => {
        o(j) && $(ci);
      });
    }
    V(t, fn), xt();
  }
  tn([
    "click"
  ]);
  var Hb = cr('<rect height="1"></rect>'), qb = cr('<svg class="svg-pointer svelte-psqoir" data-part="pointer" aria-hidden="true" shape-rendering="crispEdges"></svg>');
  function Vb(t, e) {
    St(e, true);
    let n = Ct(e, "hotX", 3, 0), r = Ct(e, "hotY", 3, 0), i = Ct(e, "at", 19, () => ({
      x: 0,
      y: 0
    })), a = Ct(e, "scale", 3, 1), c = Ct(e, "dark", 3, "#000"), u = Ct(e, "light", 3, "#fff"), h = X(Rt(i().x)), f = X(Rt(i().y));
    const v = le(() => {
      const b = [];
      return e.rows.forEach((E, C) => {
        let A = 0;
        for (; A < E.length; ) {
          const N = E[A];
          if (N !== "X" && N !== ".") {
            A++;
            continue;
          }
          let T = A;
          for (; T < E.length && E[T] === N; ) T++;
          b.push({
            x: A,
            y: C,
            w: T - A,
            dark: N === "X"
          }), A = T;
        }
      }), b;
    }), y = le(() => Math.max(...e.rows.map((b) => b.length)));
    function m(b) {
      I(h, b.clientX, true), I(f, b.clientY, true);
    }
    var k = qb();
    En("pointermove", zr, m), En("pointerdown", zr, m);
    let x;
    at(k, 21, () => o(v), eo, (b, E) => {
      var C = Hb();
      he(() => {
        me(C, "x", o(E).x), me(C, "y", o(E).y), me(C, "width", o(E).w), me(C, "fill", o(E).dark ? c() : u());
      }), V(b, C);
    }), S(k), he(() => {
      me(k, "width", o(y) * a()), me(k, "height", e.rows.length * a()), me(k, "viewBox", `0 0 ${o(y) ?? ""} ${e.rows.length ?? ""}`), x = Tt(k, "", x, {
        left: `${o(h) - n() * a()}px`,
        top: `${o(f) - r() * a()}px`
      });
    }), V(t, k), xt();
  }
  const mu = {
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
    const e = _s[t];
    return {
      label: e.label,
      about: e.disabled ? [
        `${e.label}: not ready yet`,
        mu[t]
      ].filter(Boolean).join(`
`) : [
        `${e.label}, ${Bl(e)}`,
        mu[t]
      ].filter(Boolean).join(`
`),
      action: t,
      ...e.disabled ? {
        disabled: true
      } : {}
    };
  }
  const Ca = (t) => ((90 - t) % 360 + 360) % 360;
  function Yb() {
    const t = oi({
      count: 6,
      first: Ca(270),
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
    ].map(Rr)), e = oi({
      count: 6,
      first: Ca(270),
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
    return oi({
      count: 8,
      first: Ca(0),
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
  var jb = te('<div class="instant-tip svelte-g597px" role="tooltip"> </div>');
  function Gb(t, e) {
    St(e, true);
    let n = X(null), r = X(0), i = X(0);
    ht(() => {
      if (Mn.text, Mn.x, Mn.y, !o(n) || !Mn.text) return;
      const h = o(n).getBoundingClientRect();
      I(r, Math.max(6, Math.min(innerWidth - h.width - 6, Mn.x - h.width / 2)), true), I(i, Mn.y + h.height > innerHeight - 6 ? Math.max(6, Mn.below - h.height - 6) : Mn.y, true);
    });
    var a = Wn(), c = gt(a);
    {
      var u = (h) => {
        var f = jb();
        let v;
        var y = M(f, true);
        S(f), an(f, (m) => I(n, m), () => o(n)), he(() => {
          v = Tt(f, "", v, {
            left: `${o(r) ?? ""}px`,
            top: `${o(i) ?? ""}px`
          }), ee(y, Mn.text);
        }), V(h, f);
      };
      Ie(c, (h) => {
        Mn.text && h(u);
      });
    }
    V(t, a), xt();
  }
  const $r = Rt({
    open: 0,
    x: 0,
    y: 0
  });
  if (typeof window < "u") {
    const t = (e) => {
      $r.x = e.clientX, $r.y = e.clientY;
    };
    addEventListener("pointermove", t, {
      capture: true,
      passive: true
    }), addEventListener("pointerdown", t, {
      capture: true,
      passive: true
    });
  }
  function Mo() {
    return mr(() => $r.open++), () => {
      mr(() => $r.open = Math.max(0, $r.open - 1));
    };
  }
  const Co = typeof location > "u" ? false : new URLSearchParams(location.search).get("lock") === "1", Xb = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  }), zd = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  }), Dr = (t) => (t < 0 ? "-$" : "$") + Xb.format(Math.abs(t)), cs = (t) => zd.format(t), gu = (t) => (t > 0 ? "+" : "") + zd.format(t), Kb = [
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
  ], Gl = (t, e) => `${Kb[t] ?? ""} ${e}`;
  var Jb = te('<p class="waiting svelte-16u5g1o" role="status">The year is waiting for its budget.</p>'), Zb = te('<div class="service indent svelte-16u5g1o"><label class="slider svelte-16u5g1o"><span class="name svelte-16u5g1o"> </span> <input type="range" min="0" max="100" step="1" class="svelte-16u5g1o"/> <span class="num svelte-16u5g1o"> </span></label> <div class="detail svelte-16u5g1o"> </div></div>'), Qb = te('<button type="button" class="svelte-16u5g1o">Cancel</button>'), ew = te('<div data-panel-body="budget"><!> <section class="group"><h3 class="group-title">Taxes</h3> <label class="slider indent svelte-16u5g1o"><span class="name svelte-16u5g1o">Tax rate:</span> <input type="range" min="0" max="20" step="1" class="svelte-16u5g1o"/> <span class="num svelte-16u5g1o"> </span></label></section> <section class="group"><h3 class="group-title">Funding</h3> <!></section> <section class="group"><h3 class="group-title">This year</h3> <dl class="rows"><dt>Taxes collected</dt> <dd> </dd> <dt>Cash flow</dt> <dd> </dd> <dt>Previous funds</dt> <dd> </dd> <dt>Current funds</dt> <dd> </dd></dl></section> <div class="controls svelte-16u5g1o"><label class="check svelte-16u5g1o"><input type="checkbox"/> Auto-budget</label> <label class="check svelte-16u5g1o"><input type="checkbox"/> Pause</label></div> <div class="actions svelte-16u5g1o"><!> <button type="button" class="continue svelte-16u5g1o"> </button></div></div>');
  function tw(t, e) {
    St(e, true);
    const n = le(nb), r = le(() => K.simPaused), i = () => void Wt.dispatch("sim.toggle-pause", {
      source: "panel"
    });
    function a() {
      o(n).waiting && Ud(), K.simPaused && i();
    }
    var c = ew(), u = M(c);
    {
      var h = (se) => {
        var q = Jb();
        V(se, q);
      };
      Ie(u, (se) => {
        o(n).waiting && se(h);
      });
    }
    var f = P(u, 2), v = P(M(f), 2), y = P(M(v), 2);
    zt(y);
    var m = P(y, 2), k = M(m);
    S(m), S(v), S(f);
    var x = P(f, 2), b = P(M(x), 2);
    at(b, 16, () => Dd, (se) => se, (se, q) => {
      const be = le(() => o(n)[q]);
      var Pe = Zb(), Se = M(Pe), H = M(Se), Ee = M(H);
      S(H);
      var $e = P(H, 2);
      zt($e);
      var Ke = P($e, 2), Q = M(Ke);
      S(Ke), S(Se);
      var U = P(Se, 2), J = M(U);
      S(U), S(Pe), he((re, Oe, Le, lt) => {
        ee(Ee, `${tb[q] ?? ""}:`), Hn($e, re), ee(Q, `${Oe ?? ""}%`), ee(J, `${Le ?? ""} of ${lt ?? ""} requested`);
      }, [
        () => Math.round(o(be).percent * 100),
        () => Math.round(o(be).percent * 100),
        () => Dr(o(be).granted),
        () => Dr(o(be).requested)
      ]), Z("input", $e, (re) => Nd(q, Number(re.currentTarget.value) / 100)), V(se, Pe);
    }), S(x);
    var E = P(x, 2), C = P(M(E), 2), A = P(M(C), 2), N = M(A, true);
    S(A);
    var T = P(A, 4);
    let L;
    var O = M(T, true);
    S(T);
    var z = P(T, 4), W = M(z, true);
    S(z);
    var ue = P(z, 4), ye = M(ue, true);
    S(ue), S(C), S(E);
    var Te = P(E, 2), ne = M(Te), ce = M(ne);
    zt(ce), vn(), S(ne);
    var Re = P(ne, 2), ge = M(Re);
    zt(ge), vn(), S(Re), S(Te);
    var _e = P(Te, 2), de = M(_e);
    {
      var ve = (se) => {
        var q = Qb();
        Z("click", q, function(...be) {
          sb == null ? void 0 : sb.apply(this, be);
        }), V(se, q);
      };
      Ie(de, (se) => {
        o(n).waiting && se(ve);
      });
    }
    var Ce = P(de, 2), pe = M(Ce, true);
    S(Ce), S(_e), S(c), he((se, q, be, Pe) => {
      Hn(y, o(n).tax), ee(k, `${o(n).tax ?? ""}%`), ee(N, se), L = et(T, 1, "", null, L, {
        negative: o(n).cashFlow < 0,
        positive: o(n).cashFlow > 0
      }), ee(O, q), ee(W, be), ee(ye, Pe), Un(ce, o(n).auto), Un(ge, o(r)), Ce.disabled = !o(r) && !o(n).waiting, ee(pe, o(n).waiting ? "Accept and continue" : "Continue");
    }, [
      () => Dr(o(n).collected),
      () => Dr(o(n).cashFlow),
      () => Dr(o(n).previous),
      () => Dr(o(n).current)
    ]), Z("input", y, (se) => Vl(Number(se.currentTarget.value))), Z("change", ce, (se) => rb(se.currentTarget.checked)), Z("change", ge, i), Z("click", Ce, a), V(t, c), xt();
  }
  tn([
    "input",
    "change",
    "click"
  ]);
  const Mi = "/tmp/micropolis-scratch.cty";
  function Hd(t) {
    const e = t.FS;
    if (!e) throw new Error("the engine was built without its file system exported (makefile EXPORTED_RUNTIME_METHODS)");
    try {
      e.mkdir("/tmp");
    } catch {
    }
    return e;
  }
  function oo(t, e) {
    const n = Hd(t);
    if (!e.saveFile(Mi)) throw new Error("the engine could not save the city");
    const r = n.readFile(Mi).slice();
    return n.unlink(Mi), r;
  }
  function kl(t, e, n) {
    const r = Hd(t);
    r.writeFile(Mi, n);
    const i = e.loadCity(Mi);
    return r.unlink(Mi), i;
  }
  const nw = "micropolis", Ro = "cities";
  function rw() {
    return new Promise((t, e) => {
      const n = indexedDB.open(nw, 1);
      n.onupgradeneeded = () => {
        n.result.objectStoreNames.contains(Ro) || n.result.createObjectStore(Ro, {
          keyPath: "id"
        });
      }, n.onsuccess = () => t(n.result), n.onerror = () => e(n.error);
    });
  }
  async function $o(t, e) {
    const n = await rw();
    try {
      return await new Promise((r, i) => {
        const a = e(n.transaction(Ro, t).objectStore(Ro));
        a.onsuccess = () => r(a.result), a.onerror = () => i(a.error);
      });
    } finally {
      n.close();
    }
  }
  async function iw() {
    return (await $o("readonly", (e) => e.getAll())).map(({ bytes: e, game: n, ...r }) => r).sort((e, n) => n.savedAt - e.savedAt);
  }
  async function sw(t) {
    const e = {
      ...t,
      id: t.id ?? crypto.randomUUID(),
      savedAt: Date.now()
    };
    await $o("readwrite", (a) => a.put(e));
    const { bytes: n, game: r, ...i } = e;
    return i;
  }
  async function Ra(t) {
    return $o("readonly", (e) => e.get(t));
  }
  async function ow(t) {
    await $o("readwrite", (e) => e.delete(t));
  }
  function js(t, e) {
    const n = URL.createObjectURL(new Blob([
      t
    ], {
      type: "application/octet-stream"
    })), r = document.createElement("a");
    r.href = n, r.download = e, r.click(), setTimeout(() => URL.revokeObjectURL(n), 1e3);
  }
  const aw = (t) => `${t.trim().replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "city"}.cty`, Xl = Symbol.for("yaml.alias"), _l = Symbol.for("yaml.document"), Wr = Symbol.for("yaml.map"), qd = Symbol.for("yaml.pair"), gr = Symbol.for("yaml.scalar"), $i = Symbol.for("yaml.seq"), Qn = Symbol.for("yaml.node.type"), Wi = (t) => !!t && typeof t == "object" && t[Qn] === Xl, Es = (t) => !!t && typeof t == "object" && t[Qn] === _l, As = (t) => !!t && typeof t == "object" && t[Qn] === Wr, cn = (t) => !!t && typeof t == "object" && t[Qn] === qd, Yt = (t) => !!t && typeof t == "object" && t[Qn] === gr, Ps = (t) => !!t && typeof t == "object" && t[Qn] === $i;
  function on(t) {
    if (t && typeof t == "object") switch (t[Qn]) {
      case Wr:
      case $i:
        return true;
    }
    return false;
  }
  function ln(t) {
    if (t && typeof t == "object") switch (t[Qn]) {
      case Xl:
      case Wr:
      case gr:
      case $i:
        return true;
    }
    return false;
  }
  const Vd = (t) => (Yt(t) || on(t)) && !!t.anchor, Qr = Symbol("break visit"), lw = Symbol("skip children"), us = Symbol("remove node");
  function zi(t, e) {
    const n = cw(e);
    Es(t) ? Si(null, t.contents, n, Object.freeze([
      t
    ])) === us && (t.contents = null) : Si(null, t, n, Object.freeze([]));
  }
  zi.BREAK = Qr;
  zi.SKIP = lw;
  zi.REMOVE = us;
  function Si(t, e, n, r) {
    const i = uw(t, e, n, r);
    if (ln(i) || cn(i)) return dw(t, r, i), Si(t, i, n, r);
    if (typeof i != "symbol") {
      if (on(e)) {
        r = Object.freeze(r.concat(e));
        for (let a = 0; a < e.items.length; ++a) {
          const c = Si(a, e.items[a], n, r);
          if (typeof c == "number") a = c - 1;
          else {
            if (c === Qr) return Qr;
            c === us && (e.items.splice(a, 1), a -= 1);
          }
        }
      } else if (cn(e)) {
        r = Object.freeze(r.concat(e));
        const a = Si("key", e.key, n, r);
        if (a === Qr) return Qr;
        a === us && (e.key = null);
        const c = Si("value", e.value, n, r);
        if (c === Qr) return Qr;
        c === us && (e.value = null);
      }
    }
    return i;
  }
  function cw(t) {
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
  function uw(t, e, n, r) {
    var _a2, _b2, _c, _d2, _e;
    if (typeof n == "function") return n(t, e, r);
    if (As(e)) return (_a2 = n.Map) == null ? void 0 : _a2.call(n, t, e, r);
    if (Ps(e)) return (_b2 = n.Seq) == null ? void 0 : _b2.call(n, t, e, r);
    if (cn(e)) return (_c = n.Pair) == null ? void 0 : _c.call(n, t, e, r);
    if (Yt(e)) return (_d2 = n.Scalar) == null ? void 0 : _d2.call(n, t, e, r);
    if (Wi(e)) return (_e = n.Alias) == null ? void 0 : _e.call(n, t, e, r);
  }
  function dw(t, e, n) {
    const r = e[e.length - 1];
    if (on(r)) r.items[t] = n;
    else if (cn(r)) t === "key" ? r.key = n : r.value = n;
    else if (Es(r)) r.contents = n;
    else {
      const i = Wi(r) ? "alias" : "scalar";
      throw new Error(`Cannot replace node with ${i} parent`);
    }
  }
  const fw = {
    "!": "%21",
    ",": "%2C",
    "[": "%5B",
    "]": "%5D",
    "{": "%7B",
    "}": "%7D"
  }, hw = (t) => t.replace(/[!,[\]{}]/g, (e) => fw[e]);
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
          const [a, c] = r;
          return this.tags[a] = c, true;
        }
        case "%YAML": {
          if (this.yaml.explicit = true, r.length !== 1) return n(0, "%YAML directive should contain exactly one part"), false;
          const [a] = r;
          if (a === "1.1" || a === "1.2") return this.yaml.version = a, true;
          {
            const c = /^\d+\.\d+$/.test(a);
            return n(6, `Unsupported YAML version ${a}`, c), false;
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
      const a = this.tags[r];
      if (a) try {
        return a + decodeURIComponent(i);
      } catch (c) {
        return n(String(c)), null;
      }
      return r === "!" ? e : (n(`Could not resolve tag: ${e}`), null);
    }
    tagString(e) {
      for (const [n, r] of Object.entries(this.tags)) if (e.startsWith(r)) return n + hw(e.substring(r.length));
      return e[0] === "!" ? e : `!<${e}>`;
    }
    toString(e) {
      const n = this.yaml.explicit ? [
        `%YAML ${this.yaml.version || "1.2"}`
      ] : [], r = Object.entries(this.tags);
      let i;
      if (e && r.length > 0 && ln(e.contents)) {
        const a = {};
        zi(e.contents, (c, u) => {
          ln(u) && u.tag && (a[u.tag] = true);
        }), i = Object.keys(a);
      } else i = [];
      for (const [a, c] of r) a === "!!" && c === "tag:yaml.org,2002:" || (!e || i.some((u) => u.startsWith(c))) && n.push(`%TAG ${a} ${c}`);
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
  function Yd(t) {
    if (/[\x00-\x19\s,[\]{}]/.test(t)) {
      const n = `Anchor must not contain whitespace or control characters: ${JSON.stringify(t)}`;
      throw new Error(n);
    }
    return true;
  }
  function jd(t) {
    const e = /* @__PURE__ */ new Set();
    return zi(t, {
      Value(n, r) {
        r.anchor && e.add(r.anchor);
      }
    }), e;
  }
  function Gd(t, e) {
    for (let n = 1; ; ++n) {
      const r = `${t}${n}`;
      if (!e.has(r)) return r;
    }
  }
  function pw(t, e) {
    const n = [], r = /* @__PURE__ */ new Map();
    let i = null;
    return {
      onAnchor: (a) => {
        n.push(a), i ?? (i = jd(t));
        const c = Gd(e, i);
        return i.add(c), c;
      },
      setAnchors: () => {
        for (const a of n) {
          const c = r.get(a);
          if (typeof c == "object" && c.anchor && (Yt(c.node) || on(c.node))) c.node.anchor = c.anchor;
          else {
            const u = new Error("Failed to resolve repeated object (this should not happen)");
            throw u.source = a, u;
          }
        }
      },
      sourceObjects: r
    };
  }
  function xi(t, e, n, r) {
    if (r && typeof r == "object") if (Array.isArray(r)) for (let i = 0, a = r.length; i < a; ++i) {
      const c = r[i], u = xi(t, r, String(i), c);
      u === void 0 ? delete r[i] : u !== c && (r[i] = u);
    }
    else if (r instanceof Map) for (const i of Array.from(r.keys())) {
      const a = r.get(i), c = xi(t, r, i, a);
      c === void 0 ? r.delete(i) : c !== a && r.set(i, c);
    }
    else if (r instanceof Set) for (const i of Array.from(r)) {
      const a = xi(t, r, i, i);
      a === void 0 ? r.delete(i) : a !== i && (r.delete(i), r.add(a));
    }
    else for (const [i, a] of Object.entries(r)) {
      const c = xi(t, r, i, a);
      c === void 0 ? delete r[i] : c !== a && (r[i] = c);
    }
    return t.call(e, n, r);
  }
  function Zn(t, e, n) {
    if (Array.isArray(t)) return t.map((r, i) => Zn(r, String(i), n));
    if (t && typeof t.toJSON == "function") {
      if (!n || !Vd(t)) return t.toJSON(e, n);
      const r = {
        aliasCount: 0,
        count: 1,
        res: void 0
      };
      n.anchors.set(t, r), n.onCreate = (a) => {
        r.res = a, delete n.onCreate;
      };
      const i = t.toJSON(e, n);
      return n.onCreate && n.onCreate(i), i;
    }
    return typeof t == "bigint" && !(n == null ? void 0 : n.keep) ? Number(t) : t;
  }
  class Kl {
    constructor(e) {
      Object.defineProperty(this, Qn, {
        value: e
      });
    }
    clone() {
      const e = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
      return this.range && (e.range = this.range.slice()), e;
    }
    toJS(e, { mapAsMap: n, maxAliasCount: r, onAnchor: i, reviver: a } = {}) {
      if (!Es(e)) throw new TypeError("A document argument is required");
      const c = {
        anchors: /* @__PURE__ */ new Map(),
        doc: e,
        keep: true,
        mapAsMap: n === true,
        mapKeyWarned: false,
        maxAliasCount: typeof r == "number" ? r : 100
      }, u = Zn(this, "", c);
      if (typeof i == "function") for (const { count: h, res: f } of c.anchors.values()) i(f, h);
      return typeof a == "function" ? xi(a, {
        "": u
      }, "", u) : u;
    }
  }
  class Jl extends Kl {
    constructor(e) {
      super(Xl), this.source = e, Object.defineProperty(this, "tag", {
        set() {
          throw new Error("Alias nodes cannot have tags");
        }
      });
    }
    resolve(e, n) {
      if ((n == null ? void 0 : n.maxAliasCount) === 0) throw new ReferenceError("Alias resolution is disabled");
      let r;
      (n == null ? void 0 : n.aliasResolveCache) ? r = n.aliasResolveCache : (r = [], zi(e, {
        Node: (a, c) => {
          (Wi(c) || Vd(c)) && r.push(c);
        }
      }), n && (n.aliasResolveCache = r));
      let i;
      for (const a of r) {
        if (a === this) break;
        a.anchor === this.source && (i = a);
      }
      return i;
    }
    toJSON(e, n) {
      if (!n) return {
        source: this.source
      };
      const { anchors: r, doc: i, maxAliasCount: a } = n, c = this.resolve(i, n);
      if (!c) {
        const h = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
        throw new ReferenceError(h);
      }
      let u = r.get(c);
      if (u || (Zn(c, null, n), u = r.get(c)), (u == null ? void 0 : u.res) === void 0) {
        const h = "This should not happen: Alias anchor was not resolved?";
        throw new ReferenceError(h);
      }
      if (a >= 0 && (u.count += 1, u.aliasCount === 0 && (u.aliasCount = ao(i, c, r)), u.count * u.aliasCount > a)) {
        const h = "Excessive alias count indicates a resource exhaustion attack";
        throw new ReferenceError(h);
      }
      return u.res;
    }
    toString(e, n, r) {
      const i = `*${this.source}`;
      if (e) {
        if (Yd(this.source), e.options.verifyAliasOrder && !e.anchors.has(this.source)) {
          const a = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
          throw new Error(a);
        }
        if (e.implicitKey) return `${i} `;
      }
      return i;
    }
  }
  function ao(t, e, n) {
    if (Wi(e)) {
      const r = e.resolve(t), i = n && r && n.get(r);
      return i ? i.count * i.aliasCount : 0;
    } else if (on(e)) {
      let r = 0;
      for (const i of e.items) {
        const a = ao(t, i, n);
        a > r && (r = a);
      }
      return r;
    } else if (cn(e)) {
      const r = ao(t, e.key, n), i = ao(t, e.value, n);
      return Math.max(r, i);
    }
    return 1;
  }
  const Xd = (t) => !t || typeof t != "function" && typeof t != "object";
  class tt extends Kl {
    constructor(e) {
      super(gr), this.value = e;
    }
    toJSON(e, n) {
      return (n == null ? void 0 : n.keep) ? this.value : Zn(this.value, e, n);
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
  const mw = "tag:yaml.org,2002:";
  function gw(t, e, n) {
    if (e) {
      const r = n.filter((a) => a.tag === e), i = r.find((a) => !a.format) ?? r[0];
      if (!i) throw new Error(`Tag ${e} not found`);
      return i;
    }
    return n.find((r) => {
      var _a2;
      return ((_a2 = r.identify) == null ? void 0 : _a2.call(r, t)) && !r.format;
    });
  }
  function bs(t, e, n) {
    var _a2, _b2, _c;
    if (Es(t) && (t = t.contents), ln(t)) return t;
    if (cn(t)) {
      const y = (_b2 = (_a2 = n.schema[Wr]).createNode) == null ? void 0 : _b2.call(_a2, n.schema, null, n);
      return y.items.push(t), y;
    }
    (t instanceof String || t instanceof Number || t instanceof Boolean || typeof BigInt < "u" && t instanceof BigInt) && (t = t.valueOf());
    const { aliasDuplicateObjects: r, onAnchor: i, onTagObj: a, schema: c, sourceObjects: u } = n;
    let h;
    if (r && t && typeof t == "object") {
      if (h = u.get(t), h) return h.anchor ?? (h.anchor = i(t)), new Jl(h.anchor);
      h = {
        anchor: null,
        node: null
      }, u.set(t, h);
    }
    (e == null ? void 0 : e.startsWith("!!")) && (e = mw + e.slice(2));
    let f = gw(t, e, c.tags);
    if (!f) {
      if (t && typeof t.toJSON == "function" && (t = t.toJSON()), !t || typeof t != "object") {
        const y = new tt(t);
        return h && (h.node = y), y;
      }
      f = t instanceof Map ? c[Wr] : Symbol.iterator in Object(t) ? c[$i] : c[Wr];
    }
    a && (a(f), delete n.onTagObj);
    const v = (f == null ? void 0 : f.createNode) ? f.createNode(n.schema, t, n) : typeof ((_c = f == null ? void 0 : f.nodeClass) == null ? void 0 : _c.from) == "function" ? f.nodeClass.from(n.schema, t, n) : new tt(t);
    return e ? v.tag = e : f.default || (v.tag = f.tag), h && (h.node = v), v;
  }
  function Io(t, e, n) {
    let r = n;
    for (let i = e.length - 1; i >= 0; --i) {
      const a = e[i];
      if (typeof a == "number" && Number.isInteger(a) && a >= 0) {
        const c = [];
        c[a] = r, r = c;
      } else r = /* @__PURE__ */ new Map([
        [
          a,
          r
        ]
      ]);
    }
    return bs(r, void 0, {
      aliasDuplicateObjects: false,
      keepUndefined: false,
      onAnchor: () => {
        throw new Error("This should not happen, please report a bug.");
      },
      schema: t,
      sourceObjects: /* @__PURE__ */ new Map()
    });
  }
  const ts = (t) => t == null || typeof t == "object" && !!t[Symbol.iterator]().next().done;
  class Kd extends Kl {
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
      return e && (n.schema = e), n.items = n.items.map((r) => ln(r) || cn(r) ? r.clone(e) : r), this.range && (n.range = this.range.slice()), n;
    }
    addIn(e, n) {
      if (ts(e)) this.add(n);
      else {
        const [r, ...i] = e, a = this.get(r, true);
        if (on(a)) a.addIn(i, n);
        else if (a === void 0 && this.schema) this.set(r, Io(this.schema, i, n));
        else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${i}`);
      }
    }
    deleteIn(e) {
      const [n, ...r] = e;
      if (r.length === 0) return this.delete(n);
      const i = this.get(n, true);
      if (on(i)) return i.deleteIn(r);
      throw new Error(`Expected YAML collection at ${n}. Remaining path: ${r}`);
    }
    getIn(e, n) {
      const [r, ...i] = e, a = this.get(r, true);
      return i.length === 0 ? !n && Yt(a) ? a.value : a : on(a) ? a.getIn(i, n) : void 0;
    }
    hasAllNullValues(e) {
      return this.items.every((n) => {
        if (!cn(n)) return false;
        const r = n.value;
        return r == null || e && Yt(r) && r.value == null && !r.commentBefore && !r.comment && !r.tag;
      });
    }
    hasIn(e) {
      const [n, ...r] = e;
      if (r.length === 0) return this.has(n);
      const i = this.get(n, true);
      return on(i) ? i.hasIn(r) : false;
    }
    setIn(e, n) {
      const [r, ...i] = e;
      if (i.length === 0) this.set(r, n);
      else {
        const a = this.get(r, true);
        if (on(a)) a.setIn(i, n);
        else if (a === void 0 && this.schema) this.set(r, Io(this.schema, i, n));
        else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${i}`);
      }
    }
  }
  const vw = (t) => t.replace(/^(?!$)(?: $)?/gm, "#");
  function kr(t, e) {
    return /^\n+$/.test(t) ? t.substring(1) : e ? t.replace(/^(?! *$)/gm, e) : t;
  }
  const ni = (t, e, n) => t.endsWith(`
`) ? kr(n, e) : n.includes(`
`) ? `
` + kr(n, e) : (t.endsWith(" ") ? "" : " ") + n, Jd = "flow", Sl = "block", lo = "quoted";
  function Wo(t, e, n = "flow", { indentAtStart: r, lineWidth: i = 80, minContentWidth: a = 20, onFold: c, onOverflow: u } = {}) {
    if (!i || i < 0) return t;
    i < a && (a = 0);
    const h = Math.max(1 + a, 1 + i - e.length);
    if (t.length <= h) return t;
    const f = [], v = {};
    let y = i - e.length;
    typeof r == "number" && (r > i - Math.max(2, a) ? f.push(0) : y = i - r);
    let m, k, x = false, b = -1, E = -1, C = -1;
    n === Sl && (b = vu(t, b, e.length), b !== -1 && (y = b + h));
    for (let N; N = t[b += 1]; ) {
      if (n === lo && N === "\\") {
        switch (E = b, t[b + 1]) {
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
        C = b;
      }
      if (N === `
`) n === Sl && (b = vu(t, b, e.length)), y = b + e.length + h, m = void 0;
      else {
        if (N === " " && k && k !== " " && k !== `
` && k !== "	") {
          const T = t[b + 1];
          T && T !== " " && T !== `
` && T !== "	" && (m = b);
        }
        if (b >= y) if (m) f.push(m), y = m + h, m = void 0;
        else if (n === lo) {
          for (; k === " " || k === "	"; ) k = N, N = t[b += 1], x = true;
          const T = b > C + 1 ? b - 2 : E - 1;
          if (v[T]) return t;
          f.push(T), v[T] = true, y = T + h, m = void 0;
        } else x = true;
      }
      k = N;
    }
    if (x && u && u(), f.length === 0) return t;
    c && c();
    let A = t.slice(0, f[0]);
    for (let N = 0; N < f.length; ++N) {
      const T = f[N], L = f[N + 1] || t.length;
      T === 0 ? A = `
${e}${t.slice(0, L)}` : (n === lo && v[T] && (A += `${t[T]}\\`), A += `
${e}${t.slice(T + 1, L)}`);
    }
    return A;
  }
  function vu(t, e, n) {
    let r = e, i = e + 1, a = t[i];
    for (; a === " " || a === "	"; ) if (e < i + n) a = t[++e];
    else {
      do
        a = t[++e];
      while (a && a !== `
`);
      r = e, i = e + 1, a = t[i];
    }
    return r;
  }
  const zo = (t, e) => ({
    indentAtStart: e ? t.indent.length : t.indentAtStart,
    lineWidth: t.options.lineWidth,
    minContentWidth: t.options.minContentWidth
  }), Ho = (t) => /^(%|---|\.\.\.)/m.test(t);
  function yw(t, e, n) {
    if (!e || e < 0) return false;
    const r = e - n, i = t.length;
    if (i <= r) return false;
    for (let a = 0, c = 0; a < i; ++a) if (t[a] === `
`) {
      if (a - c > r) return true;
      if (c = a + 1, i - c <= r) return false;
    }
    return true;
  }
  function ds(t, e) {
    const n = JSON.stringify(t);
    if (e.options.doubleQuotedAsJSON) return n;
    const { implicitKey: r } = e, i = e.options.doubleQuotedMinMultiLineLength, a = e.indent || (Ho(t) ? "  " : "");
    let c = "", u = 0;
    for (let h = 0, f = n[h]; f; f = n[++h]) if (f === " " && n[h + 1] === "\\" && n[h + 2] === "n" && (c += n.slice(u, h) + "\\ ", h += 1, u = h, f = "\\"), f === "\\") switch (n[h + 1]) {
      case "u":
        {
          c += n.slice(u, h);
          const v = n.substr(h + 2, 4);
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
              v.substr(0, 2) === "00" ? c += "\\x" + v.substr(2) : c += n.substr(h, 6);
          }
          h += 5, u = h + 1;
        }
        break;
      case "n":
        if (r || n[h + 2] === '"' || n.length < i) h += 1;
        else {
          for (c += n.slice(u, h) + `

`; n[h + 2] === "\\" && n[h + 3] === "n" && n[h + 4] !== '"'; ) c += `
`, h += 2;
          c += a, n[h + 2] === " " && (c += "\\"), h += 1, u = h + 1;
        }
        break;
      default:
        h += 1;
    }
    return c = u ? c + n.slice(u) : n, r ? c : Wo(c, a, lo, zo(e, false));
  }
  function xl(t, e) {
    if (e.options.singleQuote === false || e.implicitKey && t.includes(`
`) || /[ \t]\n|\n[ \t]/.test(t)) return ds(t, e);
    const n = e.indent || (Ho(t) ? "  " : ""), r = "'" + t.replace(/'/g, "''").replace(/\n+/g, `$&
${n}`) + "'";
    return e.implicitKey ? r : Wo(r, n, Jd, zo(e, false));
  }
  function Ti(t, e) {
    const { singleQuote: n } = e.options;
    let r;
    if (n === false) r = ds;
    else {
      const i = t.includes('"'), a = t.includes("'");
      i && !a ? r = xl : a && !i ? r = ds : r = n ? xl : ds;
    }
    return r(t, e);
  }
  let Tl;
  try {
    Tl = new RegExp(`(^|(?<!
))
+(?!
|$)`, "g");
  } catch {
    Tl = /\n+(?!\n|$)/g;
  }
  function co({ comment: t, type: e, value: n }, r, i, a) {
    const { blockQuote: c, commentString: u, lineWidth: h } = r.options;
    if (!c || /\n[\t ]+$/.test(n)) return Ti(n, r);
    const f = r.indent || (r.forceBlockIndent || Ho(n) ? "  " : ""), v = c === "literal" ? true : c === "folded" || e === tt.BLOCK_FOLDED ? false : e === tt.BLOCK_LITERAL ? true : !yw(n, h, f.length);
    if (!n) return v ? `|
` : `>
`;
    let y, m;
    for (m = n.length; m > 0; --m) {
      const L = n[m - 1];
      if (L !== `
` && L !== "	" && L !== " ") break;
    }
    let k = n.substring(m);
    const x = k.indexOf(`
`);
    x === -1 ? y = "-" : n === k || x !== k.length - 1 ? (y = "+", a && a()) : y = "", k && (n = n.slice(0, -k.length), k[k.length - 1] === `
` && (k = k.slice(0, -1)), k = k.replace(Tl, `$&${f}`));
    let b = false, E, C = -1;
    for (E = 0; E < n.length; ++E) {
      const L = n[E];
      if (L === " ") b = true;
      else if (L === `
`) C = E;
      else break;
    }
    let A = n.substring(0, C < E ? C + 1 : E);
    A && (n = n.substring(A.length), A = A.replace(/\n+/g, `$&${f}`));
    let T = (b ? f ? "2" : "1" : "") + y;
    if (t && (T += " " + u(t.replace(/ ?[\r\n]+/g, " ")), i && i()), !v) {
      const L = n.replace(/\n+/g, `
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g, "$1$2").replace(/\n+/g, `$&${f}`);
      let O = false;
      const z = zo(r, true);
      c !== "folded" && e !== tt.BLOCK_FOLDED && (z.onOverflow = () => {
        O = true;
      });
      const W = Wo(`${A}${L}${k}`, f, Sl, z);
      if (!O) return `>${T}
${f}${W}`;
    }
    return n = n.replace(/\n+/g, `$&${f}`), `|${T}
${f}${A}${n}${k}`;
  }
  function bw(t, e, n, r) {
    const { type: i, value: a } = t, { actualString: c, implicitKey: u, indent: h, indentStep: f, inFlow: v } = e;
    if (u && a.includes(`
`) || v && /[[\]{},]/.test(a)) return Ti(a, e);
    if (/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(a)) return u || v || !a.includes(`
`) ? Ti(a, e) : co(t, e, n, r);
    if (!u && !v && i !== tt.PLAIN && a.includes(`
`)) return co(t, e, n, r);
    if (Ho(a)) {
      if (h === "") return e.forceBlockIndent = true, co(t, e, n, r);
      if (u && h === f) return Ti(a, e);
    }
    const y = a.replace(/\n+/g, `$&
${h}`);
    if (c) {
      const m = (b) => {
        var _a2;
        return b.default && b.tag !== "tag:yaml.org,2002:str" && ((_a2 = b.test) == null ? void 0 : _a2.test(y));
      }, { compat: k, tags: x } = e.doc.schema;
      if (x.some(m) || (k == null ? void 0 : k.some(m))) return Ti(a, e);
    }
    return u ? y : Wo(y, h, Jd, zo(e, false));
  }
  function Zl(t, e, n, r) {
    const { implicitKey: i, inFlow: a } = e, c = typeof t.value == "string" ? t : Object.assign({}, t, {
      value: String(t.value)
    });
    let { type: u } = t;
    u !== tt.QUOTE_DOUBLE && /[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(c.value) && (u = tt.QUOTE_DOUBLE);
    const h = (v) => {
      switch (v) {
        case tt.BLOCK_FOLDED:
        case tt.BLOCK_LITERAL:
          return i || a ? Ti(c.value, e) : co(c, e, n, r);
        case tt.QUOTE_DOUBLE:
          return ds(c.value, e);
        case tt.QUOTE_SINGLE:
          return xl(c.value, e);
        case tt.PLAIN:
          return bw(c, e, n, r);
        default:
          return null;
      }
    };
    let f = h(u);
    if (f === null) {
      const { defaultKeyType: v, defaultStringType: y } = e.options, m = i && v || y;
      if (f = h(m), f === null) throw new Error(`Unsupported default string type ${m}`);
    }
    return f;
  }
  function Zd(t, e) {
    const n = Object.assign({
      blockQuote: true,
      commentString: vw,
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
  function ww(t, e) {
    var _a2;
    if (e.tag) {
      const i = t.filter((a) => a.tag === e.tag);
      if (i.length > 0) return i.find((a) => a.format === e.format) ?? i[0];
    }
    let n, r;
    if (Yt(e)) {
      r = e.value;
      let i = t.filter((a) => {
        var _a3;
        return (_a3 = a.identify) == null ? void 0 : _a3.call(a, r);
      });
      if (i.length > 1) {
        const a = i.filter((c) => c.test);
        a.length > 0 && (i = a);
      }
      n = i.find((a) => a.format === e.format) ?? i.find((a) => !a.format);
    } else r = e, n = t.find((i) => i.nodeClass && r instanceof i.nodeClass);
    if (!n) {
      const i = ((_a2 = r == null ? void 0 : r.constructor) == null ? void 0 : _a2.name) ?? (r === null ? "null" : typeof r);
      throw new Error(`Tag not resolved for ${i} value`);
    }
    return n;
  }
  function kw(t, e, { anchors: n, doc: r }) {
    if (!r.directives) return "";
    const i = [], a = (Yt(t) || on(t)) && t.anchor;
    a && Yd(a) && (n.add(a), i.push(`&${a}`));
    const c = t.tag ?? (e.default ? null : e.tag);
    return c && i.push(r.directives.tagString(c)), i.join(" ");
  }
  function Di(t, e, n, r) {
    var _a2;
    if (cn(t)) return t.toString(e, n, r);
    if (Wi(t)) {
      if (e.doc.directives) return t.toString(e);
      if ((_a2 = e.resolvedAliases) == null ? void 0 : _a2.has(t)) throw new TypeError("Cannot stringify circular structure without alias nodes");
      e.resolvedAliases ? e.resolvedAliases.add(t) : e.resolvedAliases = /* @__PURE__ */ new Set([
        t
      ]), t = t.resolve(e.doc);
    }
    let i;
    const a = ln(t) ? t : e.doc.createNode(t, {
      onTagObj: (h) => i = h
    });
    i ?? (i = ww(e.doc.schema.tags, a));
    const c = kw(a, i, e);
    c.length > 0 && (e.indentAtStart = (e.indentAtStart ?? 0) + c.length + 1);
    const u = typeof i.stringify == "function" ? i.stringify(a, e, n, r) : Yt(a) ? Zl(a, e, n, r) : a.toString(e, n, r);
    return c ? Yt(a) || u[0] === "{" || u[0] === "[" ? `${c} ${u}` : `${c}
${e.indent}${u}` : u;
  }
  function _w({ key: t, value: e }, n, r, i) {
    const { allNullValues: a, doc: c, indent: u, indentStep: h, options: { commentString: f, indentSeq: v, simpleKeys: y } } = n;
    let m = ln(t) && t.comment || null;
    if (y) {
      if (m) throw new Error("With simple keys, key nodes cannot have comments");
      if (on(t) || !ln(t) && typeof t == "object") {
        const z = "With simple keys, collection cannot be used as a key value";
        throw new Error(z);
      }
    }
    let k = !y && (!t || m && e == null && !n.inFlow || on(t) || (Yt(t) ? t.type === tt.BLOCK_FOLDED || t.type === tt.BLOCK_LITERAL : typeof t == "object"));
    n = Object.assign({}, n, {
      allNullValues: false,
      implicitKey: !k && (y || !a),
      indent: u + h
    });
    let x = false, b = false, E = Di(t, n, () => x = true, () => b = true);
    if (!k && !n.inFlow && E.length > 1024) {
      if (y) throw new Error("With simple keys, single line scalar must not span more than 1024 characters");
      k = true;
    }
    if (n.inFlow) {
      if (a || e == null) return x && r && r(), E === "" ? "?" : k ? `? ${E}` : E;
    } else if (a && !y || e == null && k) return E = `? ${E}`, m && !x ? E += ni(E, n.indent, f(m)) : b && i && i(), E;
    x && (m = null), k ? (m && (E += ni(E, n.indent, f(m))), E = `? ${E}
${u}:`) : (E = `${E}:`, m && (E += ni(E, n.indent, f(m))));
    let C, A, N;
    ln(e) ? (C = !!e.spaceBefore, A = e.commentBefore, N = e.comment) : (C = false, A = null, N = null, e && typeof e == "object" && (e = c.createNode(e))), n.implicitKey = false, !k && !m && Yt(e) && (n.indentAtStart = E.length + 1), b = false, !v && h.length >= 2 && !n.inFlow && !k && Ps(e) && !e.flow && !e.tag && !e.anchor && (n.indent = n.indent.substring(2));
    let T = false;
    const L = Di(e, n, () => T = true, () => b = true);
    let O = " ";
    if (m || C || A) {
      if (O = C ? `
` : "", A) {
        const z = f(A);
        O += `
${kr(z, n.indent)}`;
      }
      L === "" && !n.inFlow ? O === `
` && N && (O = `

`) : O += `
${n.indent}`;
    } else if (!k && on(e)) {
      const z = L[0], W = L.indexOf(`
`), ue = W !== -1, ye = n.inFlow ?? e.flow ?? e.items.length === 0;
      if (ue || !ye) {
        let Te = false;
        if (ue && (z === "&" || z === "!")) {
          let ne = L.indexOf(" ");
          z === "&" && ne !== -1 && ne < W && L[ne + 1] === "!" && (ne = L.indexOf(" ", ne + 1)), (ne === -1 || W < ne) && (Te = true);
        }
        Te || (O = `
${n.indent}`);
      }
    } else (L === "" || L[0] === `
`) && (O = "");
    return E += O + L, n.inFlow ? T && r && r() : N && !T ? E += ni(E, n.indent, f(N)) : b && i && i(), E;
  }
  function Qd(t, e) {
    (t === "debug" || t === "warn") && console.warn(e);
  }
  const Gs = "<<", Ar = {
    identify: (t) => t === Gs || typeof t == "symbol" && t.description === Gs,
    default: "key",
    tag: "tag:yaml.org,2002:merge",
    test: /^<<$/,
    resolve: () => Object.assign(new tt(Symbol(Gs)), {
      addToJSMap: ef
    }),
    stringify: () => Gs
  }, Sw = (t, e) => (Ar.identify(e) || Yt(e) && (!e.type || e.type === tt.PLAIN) && Ar.identify(e.value)) && (t == null ? void 0 : t.doc.schema.tags.some((n) => n.tag === Ar.tag && n.default));
  function ef(t, e, n) {
    const r = tf(t, n);
    if (Ps(r)) for (const i of r.items) Ia(t, e, i);
    else if (Array.isArray(r)) for (const i of r) Ia(t, e, i);
    else Ia(t, e, r);
  }
  function Ia(t, e, n) {
    const r = tf(t, n);
    if (!As(r)) throw new Error("Merge sources must be maps or map aliases");
    const i = r.toJSON(null, t, Map);
    for (const [a, c] of i) e instanceof Map ? e.has(a) || e.set(a, c) : e instanceof Set ? e.add(a) : Object.prototype.hasOwnProperty.call(e, a) || Object.defineProperty(e, a, {
      value: c,
      writable: true,
      enumerable: true,
      configurable: true
    });
    return e;
  }
  function tf(t, e) {
    return t && Wi(e) ? e.resolve(t.doc, t) : e;
  }
  function nf(t, e, { key: n, value: r }) {
    if (ln(n) && n.addToJSMap) n.addToJSMap(t, e, r);
    else if (Sw(t, n)) ef(t, e, r);
    else {
      const i = Zn(n, "", t);
      if (e instanceof Map) e.set(i, Zn(r, i, t));
      else if (e instanceof Set) e.add(i);
      else {
        const a = xw(n, i, t), c = Zn(r, a, t);
        a in e ? Object.defineProperty(e, a, {
          value: c,
          writable: true,
          enumerable: true,
          configurable: true
        }) : e[a] = c;
      }
    }
    return e;
  }
  function xw(t, e, n) {
    if (e === null) return "";
    if (typeof e != "object") return String(e);
    if (ln(t) && (n == null ? void 0 : n.doc)) {
      const r = Zd(n.doc, {});
      r.anchors = /* @__PURE__ */ new Set();
      for (const a of n.anchors.keys()) r.anchors.add(a.anchor);
      r.inFlow = true, r.inStringifyKey = true;
      const i = t.toString(r);
      if (!n.mapKeyWarned) {
        let a = JSON.stringify(i);
        a.length > 40 && (a = a.substring(0, 36) + '..."'), Qd(n.doc.options.logLevel, `Keys with collection values will be stringified due to JS Object restrictions: ${a}. Set mapAsMap: true to use object keys.`), n.mapKeyWarned = true;
      }
      return i;
    }
    return JSON.stringify(e);
  }
  function Ql(t, e, n) {
    const r = bs(t, void 0, n), i = bs(e, void 0, n);
    return new In(r, i);
  }
  class In {
    constructor(e, n = null) {
      Object.defineProperty(this, Qn, {
        value: qd
      }), this.key = e, this.value = n;
    }
    clone(e) {
      let { key: n, value: r } = this;
      return ln(n) && (n = n.clone(e)), ln(r) && (r = r.clone(e)), new In(n, r);
    }
    toJSON(e, n) {
      const r = (n == null ? void 0 : n.mapAsMap) ? /* @__PURE__ */ new Map() : {};
      return nf(n, r, this);
    }
    toString(e, n, r) {
      return (e == null ? void 0 : e.doc) ? _w(this, e, n, r) : JSON.stringify(this);
    }
  }
  function rf(t, e, n) {
    return (e.inFlow ?? t.flow ? Ew : Tw)(t, e, n);
  }
  function Tw({ comment: t, items: e }, n, { blockItemPrefix: r, flowChars: i, itemIndent: a, onChompKeep: c, onComment: u }) {
    const { indent: h, options: { commentString: f } } = n, v = Object.assign({}, n, {
      indent: a,
      type: null
    });
    let y = false;
    const m = [];
    for (let x = 0; x < e.length; ++x) {
      const b = e[x];
      let E = null;
      if (ln(b)) !y && b.spaceBefore && m.push(""), Lo(n, m, b.commentBefore, y), b.comment && (E = b.comment);
      else if (cn(b)) {
        const A = ln(b.key) ? b.key : null;
        A && (!y && A.spaceBefore && m.push(""), Lo(n, m, A.commentBefore, y));
      }
      y = false;
      let C = Di(b, v, () => E = null, () => y = true);
      E && (C += ni(C, a, f(E))), y && E && (y = false), m.push(r + C);
    }
    let k;
    if (m.length === 0) k = i.start + i.end;
    else {
      k = m[0];
      for (let x = 1; x < m.length; ++x) {
        const b = m[x];
        k += b ? `
${h}${b}` : `
`;
      }
    }
    return t ? (k += `
` + kr(f(t), h), u && u()) : y && c && c(), k;
  }
  function Ew({ items: t }, e, { flowChars: n, itemIndent: r }) {
    const { indent: i, indentStep: a, flowCollectionPadding: c, options: { commentString: u } } = e;
    r += a;
    const h = Object.assign({}, e, {
      indent: r,
      inFlow: true,
      type: null
    });
    let f = false, v = 0;
    const y = [];
    for (let x = 0; x < t.length; ++x) {
      const b = t[x];
      let E = null;
      if (ln(b)) b.spaceBefore && y.push(""), Lo(e, y, b.commentBefore, false), b.comment && (E = b.comment);
      else if (cn(b)) {
        const A = ln(b.key) ? b.key : null;
        A && (A.spaceBefore && y.push(""), Lo(e, y, A.commentBefore, false), A.comment && (f = true));
        const N = ln(b.value) ? b.value : null;
        N ? (N.comment && (E = N.comment), N.commentBefore && (f = true)) : b.value == null && (A == null ? void 0 : A.comment) && (E = A.comment);
      }
      E && (f = true);
      let C = Di(b, h, () => E = null);
      f || (f = y.length > v || C.includes(`
`)), x < t.length - 1 ? C += "," : e.options.trailingComma && (e.options.lineWidth > 0 && (f || (f = y.reduce((A, N) => A + N.length + 2, 2) + (C.length + 2) > e.options.lineWidth)), f && (C += ",")), E && (C += ni(C, r, u(E))), y.push(C), v = y.length;
    }
    const { start: m, end: k } = n;
    if (y.length === 0) return m + k;
    if (!f) {
      const x = y.reduce((b, E) => b + E.length + 2, 2);
      f = e.options.lineWidth > 0 && x > e.options.lineWidth;
    }
    if (f) {
      let x = m;
      for (const b of y) x += b ? `
${a}${i}${b}` : `
`;
      return `${x}
${i}${k}`;
    } else return `${m}${c}${y.join(" ")}${c}${k}`;
  }
  function Lo({ indent: t, options: { commentString: e } }, n, r, i) {
    if (r && i && (r = r.replace(/^\n+/, "")), r) {
      const a = kr(e(r), t);
      n.push(a.trimStart());
    }
  }
  function ri(t, e) {
    const n = Yt(e) ? e.value : e;
    for (const r of t) if (cn(r) && (r.key === e || r.key === n || Yt(r.key) && r.key.value === n)) return r;
  }
  class Jn extends Kd {
    static get tagName() {
      return "tag:yaml.org,2002:map";
    }
    constructor(e) {
      super(Wr, e), this.items = [];
    }
    static from(e, n, r) {
      const { keepUndefined: i, replacer: a } = r, c = new this(e), u = (h, f) => {
        if (typeof a == "function") f = a.call(n, h, f);
        else if (Array.isArray(a) && !a.includes(h)) return;
        (f !== void 0 || i) && c.items.push(Ql(h, f, r));
      };
      if (n instanceof Map) for (const [h, f] of n) u(h, f);
      else if (n && typeof n == "object") for (const h of Object.keys(n)) u(h, n[h]);
      return typeof e.sortMapEntries == "function" && c.items.sort(e.sortMapEntries), c;
    }
    add(e, n) {
      var _a2;
      let r;
      cn(e) ? r = e : !e || typeof e != "object" || !("key" in e) ? r = new In(e, e == null ? void 0 : e.value) : r = new In(e.key, e.value);
      const i = ri(this.items, r.key), a = (_a2 = this.schema) == null ? void 0 : _a2.sortMapEntries;
      if (i) {
        if (!n) throw new Error(`Key ${r.key} already set`);
        Yt(i.value) && Xd(r.value) ? i.value.value = r.value : i.value = r.value;
      } else if (a) {
        const c = this.items.findIndex((u) => a(r, u) < 0);
        c === -1 ? this.items.push(r) : this.items.splice(c, 0, r);
      } else this.items.push(r);
    }
    delete(e) {
      const n = ri(this.items, e);
      return n ? this.items.splice(this.items.indexOf(n), 1).length > 0 : false;
    }
    get(e, n) {
      var _a2;
      const i = (_a2 = ri(this.items, e)) == null ? void 0 : _a2.value;
      return (!n && Yt(i) ? i.value : i) ?? void 0;
    }
    has(e) {
      return !!ri(this.items, e);
    }
    set(e, n) {
      this.add(new In(e, n), true);
    }
    toJSON(e, n, r) {
      const i = r ? new r() : (n == null ? void 0 : n.mapAsMap) ? /* @__PURE__ */ new Map() : {};
      (n == null ? void 0 : n.onCreate) && n.onCreate(i);
      for (const a of this.items) nf(n, i, a);
      return i;
    }
    toString(e, n, r) {
      if (!e) return JSON.stringify(this);
      for (const i of this.items) if (!cn(i)) throw new Error(`Map items must all be pairs; found ${JSON.stringify(i)} instead`);
      return !e.allNullValues && this.hasAllNullValues(false) && (e = Object.assign({}, e, {
        allNullValues: true
      })), rf(this, e, {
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
  const Hi = {
    collection: "map",
    default: true,
    nodeClass: Jn,
    tag: "tag:yaml.org,2002:map",
    resolve(t, e) {
      return As(t) || e("Expected a mapping for this tag"), t;
    },
    createNode: (t, e, n) => Jn.from(t, e, n)
  };
  class ai extends Kd {
    static get tagName() {
      return "tag:yaml.org,2002:seq";
    }
    constructor(e) {
      super($i, e), this.items = [];
    }
    add(e) {
      this.items.push(e);
    }
    delete(e) {
      const n = Xs(e);
      return typeof n != "number" ? false : this.items.splice(n, 1).length > 0;
    }
    get(e, n) {
      const r = Xs(e);
      if (typeof r != "number") return;
      const i = this.items[r];
      return !n && Yt(i) ? i.value : i;
    }
    has(e) {
      const n = Xs(e);
      return typeof n == "number" && n < this.items.length;
    }
    set(e, n) {
      const r = Xs(e);
      if (typeof r != "number") throw new Error(`Expected a valid index, not ${e}.`);
      const i = this.items[r];
      Yt(i) && Xd(n) ? i.value = n : this.items[r] = n;
    }
    toJSON(e, n) {
      const r = [];
      (n == null ? void 0 : n.onCreate) && n.onCreate(r);
      let i = 0;
      for (const a of this.items) r.push(Zn(a, String(i++), n));
      return r;
    }
    toString(e, n, r) {
      return e ? rf(this, e, {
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
      const { replacer: i } = r, a = new this(e);
      if (n && Symbol.iterator in Object(n)) {
        let c = 0;
        for (let u of n) {
          if (typeof i == "function") {
            const h = n instanceof Set ? u : String(c++);
            u = i.call(n, h, u);
          }
          a.items.push(bs(u, void 0, r));
        }
      }
      return a;
    }
  }
  function Xs(t) {
    let e = Yt(t) ? t.value : t;
    return e && typeof e == "string" && (e = Number(e)), typeof e == "number" && Number.isInteger(e) && e >= 0 ? e : null;
  }
  const qi = {
    collection: "seq",
    default: true,
    nodeClass: ai,
    tag: "tag:yaml.org,2002:seq",
    resolve(t, e) {
      return Ps(t) || e("Expected a sequence for this tag"), t;
    },
    createNode: (t, e, n) => ai.from(t, e, n)
  }, qo = {
    identify: (t) => typeof t == "string",
    default: true,
    tag: "tag:yaml.org,2002:str",
    resolve: (t) => t,
    stringify(t, e, n, r) {
      return e = Object.assign({
        actualString: true
      }, e), Zl(t, e, n, r);
    }
  }, Vo = {
    identify: (t) => t == null,
    createNode: () => new tt(null),
    default: true,
    tag: "tag:yaml.org,2002:null",
    test: /^(?:~|[Nn]ull|NULL)?$/,
    resolve: () => new tt(null),
    stringify: ({ source: t }, e) => typeof t == "string" && Vo.test.test(t) ? t : e.options.nullStr
  }, ec = {
    identify: (t) => typeof t == "boolean",
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,
    resolve: (t) => new tt(t[0] === "t" || t[0] === "T"),
    stringify({ source: t, value: e }, n) {
      if (t && ec.test.test(t)) {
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
    let a = Object.is(r, -0) ? "-0" : JSON.stringify(r);
    if (!t && e && (!n || n === "tag:yaml.org,2002:float") && /^-?\d/.test(a) && !a.includes("e")) {
      let c = a.indexOf(".");
      c < 0 && (c = a.length, a += ".");
      let u = e - (a.length - c - 1);
      for (; u-- > 0; ) a += "0";
    }
    return a;
  }
  const sf = {
    identify: (t) => typeof t == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
    resolve: (t) => t.slice(-3).toLowerCase() === "nan" ? NaN : t[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
    stringify: ur
  }, of = {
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
  }, af = {
    identify: (t) => typeof t == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,
    resolve(t) {
      const e = new tt(parseFloat(t)), n = t.indexOf(".");
      return n !== -1 && t[t.length - 1] === "0" && (e.minFractionDigits = t.length - n - 1), e;
    },
    stringify: ur
  }, Yo = (t) => typeof t == "bigint" || Number.isInteger(t), tc = (t, e, n, { intAsBigInt: r }) => r ? BigInt(t) : parseInt(t.substring(e), n);
  function lf(t, e, n) {
    const { value: r } = t;
    return Yo(r) && r >= 0 ? n + r.toString(e) : ur(t);
  }
  const cf = {
    identify: (t) => Yo(t) && t >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^0o[0-7]+$/,
    resolve: (t, e, n) => tc(t, 2, 8, n),
    stringify: (t) => lf(t, 8, "0o")
  }, uf = {
    identify: Yo,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9]+$/,
    resolve: (t, e, n) => tc(t, 0, 10, n),
    stringify: ur
  }, df = {
    identify: (t) => Yo(t) && t >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^0x[0-9a-fA-F]+$/,
    resolve: (t, e, n) => tc(t, 2, 16, n),
    stringify: (t) => lf(t, 16, "0x")
  }, Aw = [
    Hi,
    qi,
    qo,
    Vo,
    ec,
    cf,
    uf,
    df,
    sf,
    of,
    af
  ];
  function yu(t) {
    return typeof t == "bigint" || Number.isInteger(t);
  }
  const Ks = ({ value: t }) => JSON.stringify(t), Pw = [
    {
      identify: (t) => typeof t == "string",
      default: true,
      tag: "tag:yaml.org,2002:str",
      resolve: (t) => t,
      stringify: Ks
    },
    {
      identify: (t) => t == null,
      createNode: () => new tt(null),
      default: true,
      tag: "tag:yaml.org,2002:null",
      test: /^null$/,
      resolve: () => null,
      stringify: Ks
    },
    {
      identify: (t) => typeof t == "boolean",
      default: true,
      tag: "tag:yaml.org,2002:bool",
      test: /^true$|^false$/,
      resolve: (t) => t === "true",
      stringify: Ks
    },
    {
      identify: yu,
      default: true,
      tag: "tag:yaml.org,2002:int",
      test: /^-?(?:0|[1-9][0-9]*)$/,
      resolve: (t, e, { intAsBigInt: n }) => n ? BigInt(t) : parseInt(t, 10),
      stringify: ({ value: t }) => yu(t) ? t.toString() : JSON.stringify(t)
    },
    {
      identify: (t) => typeof t == "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      test: /^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,
      resolve: (t) => parseFloat(t),
      stringify: Ks
    }
  ], Mw = {
    default: true,
    tag: "",
    test: /^/,
    resolve(t, e) {
      return e(`Unresolved plain scalar ${JSON.stringify(t)}`), t;
    }
  }, Cw = [
    Hi,
    qi
  ].concat(Pw, Mw), nc = {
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
    stringify({ comment: t, type: e, value: n }, r, i, a) {
      if (!n) return "";
      const c = n;
      let u;
      if (typeof btoa == "function") {
        let h = "";
        for (let f = 0; f < c.length; ++f) h += String.fromCharCode(c[f]);
        u = btoa(h);
      } else throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");
      if (e ?? (e = tt.BLOCK_LITERAL), e !== tt.QUOTE_DOUBLE) {
        const h = Math.max(r.options.lineWidth - r.indent.length, r.options.minContentWidth), f = Math.ceil(u.length / h), v = new Array(f);
        for (let y = 0, m = 0; y < f; ++y, m += h) v[y] = u.substr(m, h);
        u = v.join(e === tt.BLOCK_LITERAL ? `
` : " ");
      }
      return Zl({
        comment: t,
        type: e,
        value: u
      }, r, i, a);
    }
  };
  function ff(t, e) {
    if (Ps(t)) for (let n = 0; n < t.items.length; ++n) {
      let r = t.items[n];
      if (!cn(r)) {
        if (As(r)) {
          r.items.length > 1 && e("Each pair must have its own sequence indicator");
          const i = r.items[0] || new In(new tt(null));
          if (r.commentBefore && (i.key.commentBefore = i.key.commentBefore ? `${r.commentBefore}
${i.key.commentBefore}` : r.commentBefore), r.comment) {
            const a = i.value ?? i.key;
            a.comment = a.comment ? `${r.comment}
${a.comment}` : r.comment;
          }
          r = i;
        }
        t.items[n] = cn(r) ? r : new In(r);
      }
    }
    else e("Expected a sequence for this tag");
    return t;
  }
  function hf(t, e, n) {
    const { replacer: r } = n, i = new ai(t);
    i.tag = "tag:yaml.org,2002:pairs";
    let a = 0;
    if (e && Symbol.iterator in Object(e)) for (let c of e) {
      typeof r == "function" && (c = r.call(e, String(a++), c));
      let u, h;
      if (Array.isArray(c)) if (c.length === 2) u = c[0], h = c[1];
      else throw new TypeError(`Expected [key, value] tuple: ${c}`);
      else if (c && c instanceof Object) {
        const f = Object.keys(c);
        if (f.length === 1) u = f[0], h = c[u];
        else throw new TypeError(`Expected tuple with one key, not ${f.length} keys`);
      } else u = c;
      i.items.push(Ql(u, h, n));
    }
    return i;
  }
  const rc = {
    collection: "seq",
    default: false,
    tag: "tag:yaml.org,2002:pairs",
    resolve: ff,
    createNode: hf
  };
  class Ci extends ai {
    constructor() {
      super(), this.add = Jn.prototype.add.bind(this), this.delete = Jn.prototype.delete.bind(this), this.get = Jn.prototype.get.bind(this), this.has = Jn.prototype.has.bind(this), this.set = Jn.prototype.set.bind(this), this.tag = Ci.tag;
    }
    toJSON(e, n) {
      if (!n) return super.toJSON(e);
      const r = /* @__PURE__ */ new Map();
      (n == null ? void 0 : n.onCreate) && n.onCreate(r);
      for (const i of this.items) {
        let a, c;
        if (cn(i) ? (a = Zn(i.key, "", n), c = Zn(i.value, a, n)) : a = Zn(i, "", n), r.has(a)) throw new Error("Ordered maps must not include duplicate keys");
        r.set(a, c);
      }
      return r;
    }
    static from(e, n, r) {
      const i = hf(e, n, r), a = new this();
      return a.items = i.items, a;
    }
  }
  Ci.tag = "tag:yaml.org,2002:omap";
  const ic = {
    collection: "seq",
    identify: (t) => t instanceof Map,
    nodeClass: Ci,
    default: false,
    tag: "tag:yaml.org,2002:omap",
    resolve(t, e) {
      const n = ff(t, e), r = [];
      for (const { key: i } of n.items) Yt(i) && (r.includes(i.value) ? e(`Ordered maps must not include duplicate keys: ${i.value}`) : r.push(i.value));
      return Object.assign(new Ci(), n);
    },
    createNode: (t, e, n) => Ci.from(t, e, n)
  };
  function pf({ value: t, source: e }, n) {
    return e && (t ? mf : gf).test.test(e) ? e : t ? n.options.trueStr : n.options.falseStr;
  }
  const mf = {
    identify: (t) => t === true,
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,
    resolve: () => new tt(true),
    stringify: pf
  }, gf = {
    identify: (t) => t === false,
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,
    resolve: () => new tt(false),
    stringify: pf
  }, Rw = {
    identify: (t) => typeof t == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
    resolve: (t) => t.slice(-3).toLowerCase() === "nan" ? NaN : t[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
    stringify: ur
  }, Iw = {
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
  }, Lw = {
    identify: (t) => typeof t == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,
    resolve(t) {
      const e = new tt(parseFloat(t.replace(/_/g, ""))), n = t.indexOf(".");
      if (n !== -1) {
        const r = t.substring(n + 1).replace(/_/g, "");
        r[r.length - 1] === "0" && (e.minFractionDigits = r.length);
      }
      return e;
    },
    stringify: ur
  }, Ms = (t) => typeof t == "bigint" || Number.isInteger(t);
  function jo(t, e, n, { intAsBigInt: r }) {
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
    const a = parseInt(t, n);
    return i === "-" ? -1 * a : a;
  }
  function sc(t, e, n) {
    const { value: r } = t;
    if (Ms(r)) {
      const i = r.toString(e);
      return r < 0 ? "-" + n + i.substr(1) : n + i;
    }
    return ur(t);
  }
  const Ow = {
    identify: Ms,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "BIN",
    test: /^[-+]?0b[0-1_]+$/,
    resolve: (t, e, n) => jo(t, 2, 2, n),
    stringify: (t) => sc(t, 2, "0b")
  }, Fw = {
    identify: Ms,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^[-+]?0[0-7_]+$/,
    resolve: (t, e, n) => jo(t, 1, 8, n),
    stringify: (t) => sc(t, 8, "0")
  }, Dw = {
    identify: Ms,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9][0-9_]*$/,
    resolve: (t, e, n) => jo(t, 0, 10, n),
    stringify: ur
  }, Nw = {
    identify: Ms,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^[-+]?0x[0-9a-fA-F_]+$/,
    resolve: (t, e, n) => jo(t, 2, 16, n),
    stringify: (t) => sc(t, 16, "0x")
  };
  class Ri extends Jn {
    constructor(e) {
      super(e), this.tag = Ri.tag;
    }
    add(e) {
      let n;
      cn(e) ? n = e : e && typeof e == "object" && "key" in e && "value" in e && e.value === null ? n = new In(e.key, null) : n = new In(e, null), ri(this.items, n.key) || this.items.push(n);
    }
    get(e, n) {
      const r = ri(this.items, e);
      return !n && cn(r) ? Yt(r.key) ? r.key.value : r.key : r;
    }
    set(e, n) {
      if (typeof n != "boolean") throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof n}`);
      const r = ri(this.items, e);
      r && !n ? this.items.splice(this.items.indexOf(r), 1) : !r && n && this.items.push(new In(e));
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
      const { replacer: i } = r, a = new this(e);
      if (n && Symbol.iterator in Object(n)) for (let c of n) typeof i == "function" && (c = i.call(n, c, c)), a.items.push(Ql(c, null, r));
      return a;
    }
  }
  Ri.tag = "tag:yaml.org,2002:set";
  const oc = {
    collection: "map",
    identify: (t) => t instanceof Set,
    nodeClass: Ri,
    default: false,
    tag: "tag:yaml.org,2002:set",
    createNode: (t, e, n) => Ri.from(t, e, n),
    resolve(t, e) {
      if (As(t)) {
        if (t.hasAllNullValues(true)) return Object.assign(new Ri(), t);
        e("Set items must all have null values");
      } else e("Expected a mapping for this tag");
      return t;
    }
  };
  function ac(t, e) {
    const n = t[0], r = n === "-" || n === "+" ? t.substring(1) : t, i = (c) => e ? BigInt(c) : Number(c), a = r.replace(/_/g, "").split(":").reduce((c, u) => c * i(60) + i(u), i(0));
    return n === "-" ? i(-1) * a : a;
  }
  function vf(t) {
    let { value: e } = t, n = (c) => c;
    if (typeof e == "bigint") n = (c) => BigInt(c);
    else if (isNaN(e) || !isFinite(e)) return ur(t);
    let r = "";
    e < 0 && (r = "-", e *= n(-1));
    const i = n(60), a = [
      e % i
    ];
    return e < 60 ? a.unshift(0) : (e = (e - a[0]) / i, a.unshift(e % i), e >= 60 && (e = (e - a[0]) / i, a.unshift(e))), r + a.map((c) => String(c).padStart(2, "0")).join(":").replace(/000000\d*$/, "");
  }
  const yf = {
    identify: (t) => typeof t == "bigint" || Number.isInteger(t),
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "TIME",
    test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,
    resolve: (t, e, { intAsBigInt: n }) => ac(t, n),
    stringify: vf
  }, bf = {
    identify: (t) => typeof t == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "TIME",
    test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,
    resolve: (t) => ac(t, false),
    stringify: vf
  }, Go = {
    identify: (t) => t instanceof Date,
    default: true,
    tag: "tag:yaml.org,2002:timestamp",
    test: RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),
    resolve(t) {
      const e = t.match(Go.test);
      if (!e) throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");
      const [, n, r, i, a, c, u] = e.map(Number), h = e[7] ? Number((e[7] + "00").substr(1, 3)) : 0;
      let f = Date.UTC(n, r - 1, i, a || 0, c || 0, u || 0, h);
      const v = e[8];
      if (v && v !== "Z") {
        let y = ac(v, false);
        Math.abs(y) < 30 && (y *= 60), f -= 6e4 * y;
      }
      return new Date(f);
    },
    stringify: ({ value: t }) => (t == null ? void 0 : t.toISOString().replace(/(T00:00:00)?\.000Z$/, "")) ?? ""
  }, bu = [
    Hi,
    qi,
    qo,
    Vo,
    mf,
    gf,
    Ow,
    Fw,
    Dw,
    Nw,
    Rw,
    Iw,
    Lw,
    nc,
    Ar,
    ic,
    rc,
    oc,
    yf,
    bf,
    Go
  ], wu = /* @__PURE__ */ new Map([
    [
      "core",
      Aw
    ],
    [
      "failsafe",
      [
        Hi,
        qi,
        qo
      ]
    ],
    [
      "json",
      Cw
    ],
    [
      "yaml11",
      bu
    ],
    [
      "yaml-1.1",
      bu
    ]
  ]), ku = {
    binary: nc,
    bool: ec,
    float: af,
    floatExp: of,
    floatNaN: sf,
    floatTime: bf,
    int: uf,
    intHex: df,
    intOct: cf,
    intTime: yf,
    map: Hi,
    merge: Ar,
    null: Vo,
    omap: ic,
    pairs: rc,
    seq: qi,
    set: oc,
    timestamp: Go
  }, Uw = {
    "tag:yaml.org,2002:binary": nc,
    "tag:yaml.org,2002:merge": Ar,
    "tag:yaml.org,2002:omap": ic,
    "tag:yaml.org,2002:pairs": rc,
    "tag:yaml.org,2002:set": oc,
    "tag:yaml.org,2002:timestamp": Go
  };
  function La(t, e, n) {
    const r = wu.get(e);
    if (r && !t) return n && !r.includes(Ar) ? r.concat(Ar) : r.slice();
    let i = r;
    if (!i) if (Array.isArray(t)) i = [];
    else {
      const a = Array.from(wu.keys()).filter((c) => c !== "yaml11").map((c) => JSON.stringify(c)).join(", ");
      throw new Error(`Unknown schema "${e}"; use one of ${a} or define customTags array`);
    }
    if (Array.isArray(t)) for (const a of t) i = i.concat(a);
    else typeof t == "function" && (i = t(i.slice()));
    return n && (i = i.concat(Ar)), i.reduce((a, c) => {
      const u = typeof c == "string" ? ku[c] : c;
      if (!u) {
        const h = JSON.stringify(c), f = Object.keys(ku).map((v) => JSON.stringify(v)).join(", ");
        throw new Error(`Unknown custom tag ${h}; use one of ${f}`);
      }
      return a.includes(u) || a.push(u), a;
    }, []);
  }
  const Bw = (t, e) => t.key < e.key ? -1 : t.key > e.key ? 1 : 0;
  class lc {
    constructor({ compat: e, customTags: n, merge: r, resolveKnownTags: i, schema: a, sortMapEntries: c, toStringDefaults: u }) {
      this.compat = Array.isArray(e) ? La(e, "compat") : e ? La(null, e) : null, this.name = typeof a == "string" && a || "core", this.knownTags = i ? Uw : {}, this.tags = La(n, this.name, r), this.toStringOptions = u ?? null, Object.defineProperty(this, Wr, {
        value: Hi
      }), Object.defineProperty(this, gr, {
        value: qo
      }), Object.defineProperty(this, $i, {
        value: qi
      }), this.sortMapEntries = typeof c == "function" ? c : c === true ? Bw : null;
    }
    clone() {
      const e = Object.create(lc.prototype, Object.getOwnPropertyDescriptors(this));
      return e.tags = this.tags.slice(), e;
    }
  }
  function $w(t, e) {
    var _a2;
    const n = [];
    let r = e.directives === true;
    if (e.directives !== false && t.directives) {
      const h = t.directives.toString(t);
      h ? (n.push(h), r = true) : t.directives.docStart && (r = true);
    }
    r && n.push("---");
    const i = Zd(t, e), { commentString: a } = i.options;
    if (t.commentBefore) {
      n.length !== 1 && n.unshift("");
      const h = a(t.commentBefore);
      n.unshift(kr(h, ""));
    }
    let c = false, u = null;
    if (t.contents) {
      if (ln(t.contents)) {
        if (t.contents.spaceBefore && r && n.push(""), t.contents.commentBefore) {
          const v = a(t.contents.commentBefore);
          n.push(kr(v, ""));
        }
        i.forceBlockIndent = !!t.comment, u = t.contents.comment;
      }
      const h = u ? void 0 : () => c = true;
      let f = Di(t.contents, i, () => u = null, h);
      u && (f += ni(f, "", a(u))), (f[0] === "|" || f[0] === ">") && n[n.length - 1] === "---" ? n[n.length - 1] = `--- ${f}` : n.push(f);
    } else n.push(Di(t.contents, i));
    if ((_a2 = t.directives) == null ? void 0 : _a2.docEnd) if (t.comment) {
      const h = a(t.comment);
      h.includes(`
`) ? (n.push("..."), n.push(kr(h, ""))) : n.push(`... ${h}`);
    } else n.push("...");
    else {
      let h = t.comment;
      h && c && (h = h.replace(/^\n+/, "")), h && ((!c || u) && n[n.length - 1] !== "" && n.push(""), n.push(kr(a(h), "")));
    }
    return n.join(`
`) + `
`;
  }
  class Cs {
    constructor(e, n, r) {
      this.commentBefore = null, this.comment = null, this.errors = [], this.warnings = [], Object.defineProperty(this, Qn, {
        value: _l
      });
      let i = null;
      typeof n == "function" || Array.isArray(n) ? i = n : r === void 0 && n && (r = n, n = void 0);
      const a = Object.assign({
        intAsBigInt: false,
        keepSourceTokens: false,
        logLevel: "warn",
        prettyErrors: true,
        strict: true,
        stringKeys: false,
        uniqueKeys: true,
        version: "1.2"
      }, r);
      this.options = a;
      let { version: c } = a;
      (r == null ? void 0 : r._directives) ? (this.directives = r._directives.atDocument(), this.directives.yaml.explicit && (c = this.directives.yaml.version)) : this.directives = new Rn({
        version: c
      }), this.setSchema(c, r), this.contents = e === void 0 ? null : this.createNode(e, i, r);
    }
    clone() {
      const e = Object.create(Cs.prototype, {
        [Qn]: {
          value: _l
        }
      });
      return e.commentBefore = this.commentBefore, e.comment = this.comment, e.errors = this.errors.slice(), e.warnings = this.warnings.slice(), e.options = Object.assign({}, this.options), this.directives && (e.directives = this.directives.clone()), e.schema = this.schema.clone(), e.contents = ln(this.contents) ? this.contents.clone(e.schema) : this.contents, this.range && (e.range = this.range.slice()), e;
    }
    add(e) {
      vi(this.contents) && this.contents.add(e);
    }
    addIn(e, n) {
      vi(this.contents) && this.contents.addIn(e, n);
    }
    createAlias(e, n) {
      if (!e.anchor) {
        const r = jd(this);
        e.anchor = !n || r.has(n) ? Gd(n || "a", r) : n;
      }
      return new Jl(e.anchor);
    }
    createNode(e, n, r) {
      let i;
      if (typeof n == "function") e = n.call({
        "": e
      }, "", e), i = n;
      else if (Array.isArray(n)) {
        const E = (A) => typeof A == "number" || A instanceof String || A instanceof Number, C = n.filter(E).map(String);
        C.length > 0 && (n = n.concat(C)), i = n;
      } else r === void 0 && n && (r = n, n = void 0);
      const { aliasDuplicateObjects: a, anchorPrefix: c, flow: u, keepUndefined: h, onTagObj: f, tag: v } = r ?? {}, { onAnchor: y, setAnchors: m, sourceObjects: k } = pw(this, c || "a"), x = {
        aliasDuplicateObjects: a ?? true,
        keepUndefined: h ?? false,
        onAnchor: y,
        onTagObj: f,
        replacer: i,
        schema: this.schema,
        sourceObjects: k
      }, b = bs(e, v, x);
      return u && on(b) && (b.flow = true), m(), b;
    }
    createPair(e, n, r = {}) {
      const i = this.createNode(e, null, r), a = this.createNode(n, null, r);
      return new In(i, a);
    }
    delete(e) {
      return vi(this.contents) ? this.contents.delete(e) : false;
    }
    deleteIn(e) {
      return ts(e) ? this.contents == null ? false : (this.contents = null, true) : vi(this.contents) ? this.contents.deleteIn(e) : false;
    }
    get(e, n) {
      return on(this.contents) ? this.contents.get(e, n) : void 0;
    }
    getIn(e, n) {
      return ts(e) ? !n && Yt(this.contents) ? this.contents.value : this.contents : on(this.contents) ? this.contents.getIn(e, n) : void 0;
    }
    has(e) {
      return on(this.contents) ? this.contents.has(e) : false;
    }
    hasIn(e) {
      return ts(e) ? this.contents !== void 0 : on(this.contents) ? this.contents.hasIn(e) : false;
    }
    set(e, n) {
      this.contents == null ? this.contents = Io(this.schema, [
        e
      ], n) : vi(this.contents) && this.contents.set(e, n);
    }
    setIn(e, n) {
      ts(e) ? this.contents = n : this.contents == null ? this.contents = Io(this.schema, Array.from(e), n) : vi(this.contents) && this.contents.setIn(e, n);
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
      else if (r) this.schema = new lc(Object.assign(r, n));
      else throw new Error("With a null YAML version, the { schema: Schema } option is required");
    }
    toJS({ json: e, jsonArg: n, mapAsMap: r, maxAliasCount: i, onAnchor: a, reviver: c } = {}) {
      const u = {
        anchors: /* @__PURE__ */ new Map(),
        doc: this,
        keep: !e,
        mapAsMap: r === true,
        mapKeyWarned: false,
        maxAliasCount: typeof i == "number" ? i : 100
      }, h = Zn(this.contents, n ?? "", u);
      if (typeof a == "function") for (const { count: f, res: v } of u.anchors.values()) a(v, f);
      return typeof c == "function" ? xi(c, {
        "": h
      }, "", h) : h;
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
      return $w(this, e);
    }
  }
  function vi(t) {
    if (on(t)) return true;
    throw new Error("Expected a YAML collection as document contents");
  }
  class wf extends Error {
    constructor(e, n, r, i) {
      super(), this.name = e, this.code = r, this.message = i, this.pos = n;
    }
  }
  class ns extends wf {
    constructor(e, n, r) {
      super("YAMLParseError", e, n, r);
    }
  }
  class Ww extends wf {
    constructor(e, n, r) {
      super("YAMLWarning", e, n, r);
    }
  }
  const _u = (t, e) => (n) => {
    if (n.pos[0] === -1) return;
    n.linePos = n.pos.map((u) => e.linePos(u));
    const { line: r, col: i } = n.linePos[0];
    n.message += ` at line ${r}, column ${i}`;
    let a = i - 1, c = t.substring(e.lineStarts[r - 1], e.lineStarts[r]).replace(/[\n\r]+$/, "");
    if (a >= 60 && c.length > 80) {
      const u = Math.min(a - 39, c.length - 79);
      c = "\u2026" + c.substring(u), a -= u - 1;
    }
    if (c.length > 80 && (c = c.substring(0, 79) + "\u2026"), r > 1 && /^ *$/.test(c.substring(0, a))) {
      let u = t.substring(e.lineStarts[r - 2], e.lineStarts[r - 1]);
      u.length > 80 && (u = u.substring(0, 79) + `\u2026
`), c = u + c;
    }
    if (/[^ ]/.test(c)) {
      let u = 1;
      const h = n.linePos[1];
      (h == null ? void 0 : h.line) === r && h.col > i && (u = Math.max(1, Math.min(h.col - i, 80 - a)));
      const f = " ".repeat(a) + "^".repeat(u);
      n.message += `:

${c}
${f}
`;
    }
  };
  function Ni(t, { flow: e, indicator: n, next: r, offset: i, onError: a, parentIndent: c, startOnNewline: u }) {
    let h = false, f = u, v = u, y = "", m = "", k = false, x = false, b = null, E = null, C = null, A = null, N = null, T = null, L = null;
    for (const W of t) switch (x && (W.type !== "space" && W.type !== "newline" && W.type !== "comma" && a(W.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), x = false), b && (f && W.type !== "comment" && W.type !== "newline" && a(b, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), b = null), W.type) {
      case "space":
        !e && (n !== "doc-start" || (r == null ? void 0 : r.type) !== "flow-collection") && W.source.includes("	") && (b = W), v = true;
        break;
      case "comment": {
        v || a(W, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
        const ue = W.source.substring(1) || " ";
        y ? y += m + ue : y = ue, m = "", f = false;
        break;
      }
      case "newline":
        f ? y ? y += W.source : (!T || n !== "seq-item-ind") && (h = true) : m += W.source, f = true, k = true, (E || C) && (A = W), v = true;
        break;
      case "anchor":
        E && a(W, "MULTIPLE_ANCHORS", "A node can have at most one anchor"), W.source.endsWith(":") && a(W.offset + W.source.length - 1, "BAD_ALIAS", "Anchor ending in : is ambiguous", true), E = W, L ?? (L = W.offset), f = false, v = false, x = true;
        break;
      case "tag": {
        C && a(W, "MULTIPLE_TAGS", "A node can have at most one tag"), C = W, L ?? (L = W.offset), f = false, v = false, x = true;
        break;
      }
      case n:
        (E || C) && a(W, "BAD_PROP_ORDER", `Anchors and tags must be after the ${W.source} indicator`), T && a(W, "UNEXPECTED_TOKEN", `Unexpected ${W.source} in ${e ?? "collection"}`), T = W, f = n === "seq-item-ind" || n === "explicit-key-ind", v = false;
        break;
      case "comma":
        if (e) {
          N && a(W, "UNEXPECTED_TOKEN", `Unexpected , in ${e}`), N = W, f = false, v = false;
          break;
        }
      default:
        a(W, "UNEXPECTED_TOKEN", `Unexpected ${W.type} token`), f = false, v = false;
    }
    const O = t[t.length - 1], z = O ? O.offset + O.source.length : i;
    return x && r && r.type !== "space" && r.type !== "newline" && r.type !== "comma" && (r.type !== "scalar" || r.source !== "") && a(r.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), b && (f && b.indent <= c || (r == null ? void 0 : r.type) === "block-map" || (r == null ? void 0 : r.type) === "block-seq") && a(b, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), {
      comma: N,
      found: T,
      spaceBefore: h,
      comment: y,
      hasNewline: k,
      anchor: E,
      tag: C,
      newlineAfterProp: A,
      end: z,
      start: L ?? z
    };
  }
  function ws(t) {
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
          if (ws(e.key) || ws(e.value)) return true;
        }
        return false;
      default:
        return true;
    }
  }
  function El(t, e, n) {
    if ((e == null ? void 0 : e.type) === "flow-collection") {
      const r = e.end[0];
      r.indent === t && (r.source === "]" || r.source === "}") && ws(e) && n(r, "BAD_INDENT", "Flow end indicator should be more indented than parent", true);
    }
  }
  function kf(t, e, n) {
    const { uniqueKeys: r } = t.options;
    if (r === false) return false;
    const i = typeof r == "function" ? r : (a, c) => a === c || Yt(a) && Yt(c) && a.value === c.value;
    return e.some((a) => i(a.key, n));
  }
  const Su = "All mapping items must start at the same column";
  function zw({ composeNode: t, composeEmptyNode: e }, n, r, i, a) {
    var _a2;
    const c = (a == null ? void 0 : a.nodeClass) ?? Jn, u = new c(n.schema);
    n.atRoot && (n.atRoot = false);
    let h = r.offset, f = null;
    for (const v of r.items) {
      const { start: y, key: m, sep: k, value: x } = v, b = Ni(y, {
        indicator: "explicit-key-ind",
        next: m ?? (k == null ? void 0 : k[0]),
        offset: h,
        onError: i,
        parentIndent: r.indent,
        startOnNewline: true
      }), E = !b.found;
      if (E) {
        if (m && (m.type === "block-seq" ? i(h, "BLOCK_AS_IMPLICIT_KEY", "A block sequence may not be used as an implicit map key") : "indent" in m && m.indent !== r.indent && i(h, "BAD_INDENT", Su)), !b.anchor && !b.tag && !k) {
          f = b.end, b.comment && (u.comment ? u.comment += `
` + b.comment : u.comment = b.comment);
          continue;
        }
        (b.newlineAfterProp || ws(m)) && i(m ?? y[y.length - 1], "MULTILINE_IMPLICIT_KEY", "Implicit keys need to be on a single line");
      } else ((_a2 = b.found) == null ? void 0 : _a2.indent) !== r.indent && i(h, "BAD_INDENT", Su);
      n.atKey = true;
      const C = b.end, A = m ? t(n, m, b, i) : e(n, C, y, null, b, i);
      n.schema.compat && El(r.indent, m, i), n.atKey = false, kf(n, u.items, A) && i(C, "DUPLICATE_KEY", "Map keys must be unique");
      const N = Ni(k ?? [], {
        indicator: "map-value-ind",
        next: x,
        offset: A.range[2],
        onError: i,
        parentIndent: r.indent,
        startOnNewline: !m || m.type === "block-scalar"
      });
      if (h = N.end, N.found) {
        E && ((x == null ? void 0 : x.type) === "block-map" && !N.hasNewline && i(h, "BLOCK_AS_IMPLICIT_KEY", "Nested mappings are not allowed in compact mappings"), n.options.strict && b.start < N.found.offset - 1024 && i(A.range, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));
        const T = x ? t(n, x, N, i) : e(n, h, k, null, N, i);
        n.schema.compat && El(r.indent, x, i), h = T.range[2];
        const L = new In(A, T);
        n.options.keepSourceTokens && (L.srcToken = v), u.items.push(L);
      } else {
        E && i(A.range, "MISSING_CHAR", "Implicit map keys need to be followed by map values"), N.comment && (A.comment ? A.comment += `
` + N.comment : A.comment = N.comment);
        const T = new In(A);
        n.options.keepSourceTokens && (T.srcToken = v), u.items.push(T);
      }
    }
    return f && f < h && i(f, "IMPOSSIBLE", "Map comment with trailing content"), u.range = [
      r.offset,
      h,
      f ?? h
    ], u;
  }
  function Hw({ composeNode: t, composeEmptyNode: e }, n, r, i, a) {
    const c = (a == null ? void 0 : a.nodeClass) ?? ai, u = new c(n.schema);
    n.atRoot && (n.atRoot = false), n.atKey && (n.atKey = false);
    let h = r.offset, f = null;
    for (const { start: v, value: y } of r.items) {
      const m = Ni(v, {
        indicator: "seq-item-ind",
        next: y,
        offset: h,
        onError: i,
        parentIndent: r.indent,
        startOnNewline: true
      });
      if (!m.found) if (m.anchor || m.tag || y) (y == null ? void 0 : y.type) === "block-seq" ? i(m.end, "BAD_INDENT", "All sequence items must start at the same column") : i(h, "MISSING_CHAR", "Sequence item without - indicator");
      else {
        f = m.end, m.comment && (u.comment = m.comment);
        continue;
      }
      const k = y ? t(n, y, m, i) : e(n, m.end, v, null, m, i);
      n.schema.compat && El(r.indent, y, i), h = k.range[2], u.items.push(k);
    }
    return u.range = [
      r.offset,
      h,
      f ?? h
    ], u;
  }
  function Rs(t, e, n, r) {
    let i = "";
    if (t) {
      let a = false, c = "";
      for (const u of t) {
        const { source: h, type: f } = u;
        switch (f) {
          case "space":
            a = true;
            break;
          case "comment": {
            n && !a && r(u, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
            const v = h.substring(1) || " ";
            i ? i += c + v : i = v, c = "";
            break;
          }
          case "newline":
            i && (c += h), a = true;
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
  const Oa = "Block collections are not allowed within flow collections", Fa = (t) => t && (t.type === "block-map" || t.type === "block-seq");
  function qw({ composeNode: t, composeEmptyNode: e }, n, r, i, a) {
    var _a2;
    const c = r.start.source === "{", u = c ? "flow map" : "flow sequence", h = (a == null ? void 0 : a.nodeClass) ?? (c ? Jn : ai), f = new h(n.schema);
    f.flow = true;
    const v = n.atRoot;
    v && (n.atRoot = false), n.atKey && (n.atKey = false);
    let y = r.offset + r.start.source.length;
    for (let E = 0; E < r.items.length; ++E) {
      const C = r.items[E], { start: A, key: N, sep: T, value: L } = C, O = Ni(A, {
        flow: u,
        indicator: "explicit-key-ind",
        next: N ?? (T == null ? void 0 : T[0]),
        offset: y,
        onError: i,
        parentIndent: r.indent,
        startOnNewline: false
      });
      if (!O.found) {
        if (!O.anchor && !O.tag && !T && !L) {
          E === 0 && O.comma ? i(O.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${u}`) : E < r.items.length - 1 && i(O.start, "UNEXPECTED_TOKEN", `Unexpected empty item in ${u}`), O.comment && (f.comment ? f.comment += `
` + O.comment : f.comment = O.comment), y = O.end;
          continue;
        }
        !c && n.options.strict && ws(N) && i(N, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
      }
      if (E === 0) O.comma && i(O.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${u}`);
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
          cn(W) && (W = W.value ?? W.key), W.comment ? W.comment += `
` + z : W.comment = z, O.comment = O.comment.substring(z.length + 1);
        }
      }
      if (!c && !T && !O.found) {
        const z = L ? t(n, L, O, i) : e(n, O.end, T, null, O, i);
        f.items.push(z), y = z.range[2], Fa(L) && i(z.range, "BLOCK_IN_FLOW", Oa);
      } else {
        n.atKey = true;
        const z = O.end, W = N ? t(n, N, O, i) : e(n, z, A, null, O, i);
        Fa(N) && i(W.range, "BLOCK_IN_FLOW", Oa), n.atKey = false;
        const ue = Ni(T ?? [], {
          flow: u,
          indicator: "map-value-ind",
          next: L,
          offset: W.range[2],
          onError: i,
          parentIndent: r.indent,
          startOnNewline: false
        });
        if (ue.found) {
          if (!c && !O.found && n.options.strict) {
            if (T) for (const ne of T) {
              if (ne === ue.found) break;
              if (ne.type === "newline") {
                i(ne, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
                break;
              }
            }
            O.start < ue.found.offset - 1024 && i(ue.found, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit flow sequence key");
          }
        } else L && ("source" in L && ((_a2 = L.source) == null ? void 0 : _a2[0]) === ":" ? i(L, "MISSING_CHAR", `Missing space after : in ${u}`) : i(ue.start, "MISSING_CHAR", `Missing , or : between ${u} items`));
        const ye = L ? t(n, L, ue, i) : ue.found ? e(n, ue.end, T, null, ue, i) : null;
        ye ? Fa(L) && i(ye.range, "BLOCK_IN_FLOW", Oa) : ue.comment && (W.comment ? W.comment += `
` + ue.comment : W.comment = ue.comment);
        const Te = new In(W, ye);
        if (n.options.keepSourceTokens && (Te.srcToken = C), c) {
          const ne = f;
          kf(n, ne.items, W) && i(z, "DUPLICATE_KEY", "Map keys must be unique"), ne.items.push(Te);
        } else {
          const ne = new Jn(n.schema);
          ne.flow = true, ne.items.push(Te);
          const ce = (ye ?? W).range;
          ne.range = [
            W.range[0],
            ce[1],
            ce[2]
          ], f.items.push(ne);
        }
        y = ye ? ye.range[2] : ue.end;
      }
    }
    const m = c ? "}" : "]", [k, ...x] = r.end;
    let b = y;
    if ((k == null ? void 0 : k.source) === m) b = k.offset + k.source.length;
    else {
      const E = u[0].toUpperCase() + u.substring(1), C = v ? `${E} must end with a ${m}` : `${E} in block collection must be sufficiently indented and end with a ${m}`;
      i(y, v ? "MISSING_CHAR" : "BAD_INDENT", C), k && k.source.length !== 1 && x.unshift(k);
    }
    if (x.length > 0) {
      const E = Rs(x, b, n.options.strict, i);
      E.comment && (f.comment ? f.comment += `
` + E.comment : f.comment = E.comment), f.range = [
        r.offset,
        b,
        E.offset
      ];
    } else f.range = [
      r.offset,
      b,
      b
    ];
    return f;
  }
  function Da(t, e, n, r, i, a) {
    const c = n.type === "block-map" ? zw(t, e, n, r, a) : n.type === "block-seq" ? Hw(t, e, n, r, a) : qw(t, e, n, r, a), u = c.constructor;
    return i === "!" || i === u.tagName ? (c.tag = u.tagName, c) : (i && (c.tag = i), c);
  }
  function Vw(t, e, n, r, i) {
    var _a2;
    const a = r.tag, c = a ? e.directives.tagName(a.source, (m) => i(a, "TAG_RESOLVE_FAILED", m)) : null;
    if (n.type === "block-seq") {
      const { anchor: m, newlineAfterProp: k } = r, x = m && a ? m.offset > a.offset ? m : a : m ?? a;
      x && (!k || k.offset < x.offset) && i(x, "MISSING_CHAR", "Missing newline after block sequence props");
    }
    const u = n.type === "block-map" ? "map" : n.type === "block-seq" ? "seq" : n.start.source === "{" ? "map" : "seq";
    if (!a || !c || c === "!" || c === Jn.tagName && u === "map" || c === ai.tagName && u === "seq") return Da(t, e, n, i, c);
    let h = e.schema.tags.find((m) => m.tag === c && m.collection === u);
    if (!h) {
      const m = e.schema.knownTags[c];
      if ((m == null ? void 0 : m.collection) === u) e.schema.tags.push(Object.assign({}, m, {
        default: false
      })), h = m;
      else return m ? i(a, "BAD_COLLECTION_TYPE", `${m.tag} used for ${u} collection, but expects ${m.collection ?? "scalar"}`, true) : i(a, "TAG_RESOLVE_FAILED", `Unresolved tag: ${c}`, true), Da(t, e, n, i, c);
    }
    const f = Da(t, e, n, i, c, h), v = ((_a2 = h.resolve) == null ? void 0 : _a2.call(h, f, (m) => i(a, "TAG_RESOLVE_FAILED", m), e.options)) ?? f, y = ln(v) ? v : new tt(v);
    return y.range = f.range, y.tag = c, (h == null ? void 0 : h.format) && (y.format = h.format), y;
  }
  function Yw(t, e, n) {
    const r = e.offset, i = jw(e, t.options.strict, n);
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
    const a = i.mode === ">" ? tt.BLOCK_FOLDED : tt.BLOCK_LITERAL, c = e.source ? Gw(e.source) : [];
    let u = c.length;
    for (let b = c.length - 1; b >= 0; --b) {
      const E = c[b][1];
      if (E === "" || E === "\r") u = b;
      else break;
    }
    if (u === 0) {
      const b = i.chomp === "+" && c.length > 0 ? `
`.repeat(Math.max(1, c.length - 1)) : "";
      let E = r + i.length;
      return e.source && (E += e.source.length), {
        value: b,
        type: a,
        comment: i.comment,
        range: [
          r,
          E,
          E
        ]
      };
    }
    let h = e.indent + i.indent, f = e.offset + i.length, v = 0;
    for (let b = 0; b < u; ++b) {
      const [E, C] = c[b];
      if (C === "" || C === "\r") i.indent === 0 && E.length > h && (h = E.length);
      else {
        E.length < h && n(f + E.length, "MISSING_CHAR", "Block scalars with more-indented leading empty lines must use an explicit indentation indicator"), i.indent === 0 && (h = E.length), v = b, h === 0 && !t.atRoot && n(f, "BAD_INDENT", "Block scalar values in collections must be indented");
        break;
      }
      f += E.length + C.length + 1;
    }
    for (let b = c.length - 1; b >= u; --b) c[b][0].length > h && (u = b + 1);
    let y = "", m = "", k = false;
    for (let b = 0; b < v; ++b) y += c[b][0].slice(h) + `
`;
    for (let b = v; b < u; ++b) {
      let [E, C] = c[b];
      f += E.length + C.length + 1;
      const A = C[C.length - 1] === "\r";
      if (A && (C = C.slice(0, -1)), C && E.length < h) {
        const T = `Block scalar lines must not be less indented than their ${i.indent ? "explicit indentation indicator" : "first line"}`;
        n(f - C.length - (A ? 2 : 1), "BAD_INDENT", T), E = "";
      }
      a === tt.BLOCK_LITERAL ? (y += m + E.slice(h) + C, m = `
`) : E.length > h || C[0] === "	" ? (m === " " ? m = `
` : !k && m === `
` && (m = `

`), y += m + E.slice(h) + C, m = `
`, k = true) : C === "" ? m === `
` ? y += `
` : m = `
` : (y += m + C, m = " ", k = false);
    }
    switch (i.chomp) {
      case "-":
        break;
      case "+":
        for (let b = u; b < c.length; ++b) y += `
` + c[b][0].slice(h);
        y[y.length - 1] !== `
` && (y += `
`);
        break;
      default:
        y += `
`;
    }
    const x = r + i.length + e.source.length;
    return {
      value: y,
      type: a,
      comment: i.comment,
      range: [
        r,
        x,
        x
      ]
    };
  }
  function jw({ offset: t, props: e }, n, r) {
    if (e[0].type !== "block-scalar-header") return r(e[0], "IMPOSSIBLE", "Block scalar header not found"), null;
    const { source: i } = e[0], a = i[0];
    let c = 0, u = "", h = -1;
    for (let m = 1; m < i.length; ++m) {
      const k = i[m];
      if (!u && (k === "-" || k === "+")) u = k;
      else {
        const x = Number(k);
        !c && x ? c = x : h === -1 && (h = t + m);
      }
    }
    h !== -1 && r(h, "UNEXPECTED_TOKEN", `Block scalar header includes extra characters: ${i}`);
    let f = false, v = "", y = i.length;
    for (let m = 1; m < e.length; ++m) {
      const k = e[m];
      switch (k.type) {
        case "space":
          f = true;
        case "newline":
          y += k.source.length;
          break;
        case "comment":
          n && !f && r(k, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters"), y += k.source.length, v = k.source.substring(1);
          break;
        case "error":
          r(k, "UNEXPECTED_TOKEN", k.message), y += k.source.length;
          break;
        default: {
          const x = `Unexpected token in block scalar header: ${k.type}`;
          r(k, "UNEXPECTED_TOKEN", x);
          const b = k.source;
          b && typeof b == "string" && (y += b.length);
        }
      }
    }
    return {
      mode: a,
      indent: c,
      chomp: u,
      comment: v,
      length: y
    };
  }
  function Gw(t) {
    const e = t.split(/\n( *)/), n = e[0], r = n.match(/^( *)/), a = [
      (r == null ? void 0 : r[1]) ? [
        r[1],
        n.slice(r[1].length)
      ] : [
        "",
        n
      ]
    ];
    for (let c = 1; c < e.length; c += 2) a.push([
      e[c],
      e[c + 1]
    ]);
    return a;
  }
  function Xw(t, e, n) {
    const { offset: r, type: i, source: a, end: c } = t;
    let u, h;
    const f = (m, k, x) => n(r + m, k, x);
    switch (i) {
      case "scalar":
        u = tt.PLAIN, h = Kw(a, f);
        break;
      case "single-quoted-scalar":
        u = tt.QUOTE_SINGLE, h = Jw(a, f);
        break;
      case "double-quoted-scalar":
        u = tt.QUOTE_DOUBLE, h = Zw(a, f);
        break;
      default:
        return n(t, "UNEXPECTED_TOKEN", `Expected a flow scalar value, but found: ${i}`), {
          value: "",
          type: null,
          comment: "",
          range: [
            r,
            r + a.length,
            r + a.length
          ]
        };
    }
    const v = r + a.length, y = Rs(c, v, e, n);
    return {
      value: h,
      type: u,
      comment: y.comment,
      range: [
        r,
        v,
        y.offset
      ]
    };
  }
  function Kw(t, e) {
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
    return n && e(0, "BAD_SCALAR_START", `Plain value cannot start with ${n}`), _f(t);
  }
  function Jw(t, e) {
    return (t[t.length - 1] !== "'" || t.length === 1) && e(t.length, "MISSING_CHAR", "Missing closing 'quote"), _f(t.slice(1, -1)).replace(/''/g, "'");
  }
  function _f(t) {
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
    let i = r[1], a = " ", c = e.lastIndex;
    for (n.lastIndex = c; r = n.exec(t); ) r[1] === "" ? a === `
` ? i += a : a = `
` : (i += a + r[1], a = " "), c = n.lastIndex;
    const u = /[ \t]*(.*)/sy;
    return u.lastIndex = c, r = u.exec(t), i + a + ((r == null ? void 0 : r[1]) ?? "");
  }
  function Zw(t, e) {
    let n = "";
    for (let r = 1; r < t.length - 1; ++r) {
      const i = t[r];
      if (!(i === "\r" && t[r + 1] === `
`)) if (i === `
`) {
        const { fold: a, offset: c } = Qw(t, r);
        n += a, r = c;
      } else if (i === "\\") {
        let a = t[++r];
        const c = e0[a];
        if (c) n += c;
        else if (a === `
`) for (a = t[r + 1]; a === " " || a === "	"; ) a = t[++r + 1];
        else if (a === "\r" && t[r + 1] === `
`) for (a = t[++r + 1]; a === " " || a === "	"; ) a = t[++r + 1];
        else if (a === "x" || a === "u" || a === "U") {
          const u = a === "x" ? 2 : a === "u" ? 4 : 8;
          n += t0(t, r + 1, u, e), r += u;
        } else {
          const u = t.substr(r - 1, 2);
          e(r - 1, "BAD_DQ_ESCAPE", `Invalid escape sequence ${u}`), n += u;
        }
      } else if (i === " " || i === "	") {
        const a = r;
        let c = t[r + 1];
        for (; c === " " || c === "	"; ) c = t[++r + 1];
        c !== `
` && !(c === "\r" && t[r + 2] === `
`) && (n += r > a ? t.slice(a, r + 1) : i);
      } else n += i;
    }
    return (t[t.length - 1] !== '"' || t.length === 1) && e(t.length, "MISSING_CHAR", 'Missing closing "quote'), n;
  }
  function Qw(t, e) {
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
  const e0 = {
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
  function t0(t, e, n, r) {
    const i = t.substr(e, n), c = i.length === n && /^[0-9a-fA-F]+$/.test(i) ? parseInt(i, 16) : NaN;
    try {
      return String.fromCodePoint(c);
    } catch {
      const u = t.substr(e - 2, n + 2);
      return r(e - 2, "BAD_DQ_ESCAPE", `Invalid escape sequence ${u}`), u;
    }
  }
  function Sf(t, e, n, r) {
    const { value: i, type: a, comment: c, range: u } = e.type === "block-scalar" ? Yw(t, e, r) : Xw(e, t.options.strict, r), h = n ? t.directives.tagName(n.source, (y) => r(n, "TAG_RESOLVE_FAILED", y)) : null;
    let f;
    t.options.stringKeys && t.atKey ? f = t.schema[gr] : h ? f = n0(t.schema, i, h, n, r) : e.type === "scalar" ? f = r0(t, i, e, r) : f = t.schema[gr];
    let v;
    try {
      const y = f.resolve(i, (m) => r(n ?? e, "TAG_RESOLVE_FAILED", m), t.options);
      v = Yt(y) ? y : new tt(y);
    } catch (y) {
      const m = y instanceof Error ? y.message : String(y);
      r(n ?? e, "TAG_RESOLVE_FAILED", m), v = new tt(i);
    }
    return v.range = u, v.source = i, a && (v.type = a), h && (v.tag = h), f.format && (v.format = f.format), c && (v.comment = c), v;
  }
  function n0(t, e, n, r, i) {
    var _a2;
    if (n === "!") return t[gr];
    const a = [];
    for (const u of t.tags) if (!u.collection && u.tag === n) if (u.default && u.test) a.push(u);
    else return u;
    for (const u of a) if ((_a2 = u.test) == null ? void 0 : _a2.test(e)) return u;
    const c = t.knownTags[n];
    return c && !c.collection ? (t.tags.push(Object.assign({}, c, {
      default: false,
      test: void 0
    })), c) : (i(r, "TAG_RESOLVE_FAILED", `Unresolved tag: ${n}`, n !== "tag:yaml.org,2002:str"), t[gr]);
  }
  function r0({ atKey: t, directives: e, schema: n }, r, i, a) {
    const c = n.tags.find((u) => {
      var _a2;
      return (u.default === true || t && u.default === "key") && ((_a2 = u.test) == null ? void 0 : _a2.test(r));
    }) || n[gr];
    if (n.compat) {
      const u = n.compat.find((h) => {
        var _a2;
        return h.default && ((_a2 = h.test) == null ? void 0 : _a2.test(r));
      }) ?? n[gr];
      if (c.tag !== u.tag) {
        const h = e.tagString(c.tag), f = e.tagString(u.tag), v = `Value may be parsed as either ${h} or ${f}`;
        a(i, "TAG_RESOLVE_FAILED", v, true);
      }
    }
    return c;
  }
  function i0(t, e, n) {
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
  const s0 = {
    composeNode: xf,
    composeEmptyNode: cc
  };
  function xf(t, e, n, r) {
    const i = t.atKey, { spaceBefore: a, comment: c, anchor: u, tag: h } = n;
    let f, v = true;
    switch (e.type) {
      case "alias":
        f = o0(t, e, r), (u || h) && r(e, "ALIAS_PROPS", "An alias node must not specify any properties");
        break;
      case "scalar":
      case "single-quoted-scalar":
      case "double-quoted-scalar":
      case "block-scalar":
        f = Sf(t, e, h, r), u && (f.anchor = u.source.substring(1));
        break;
      case "block-map":
      case "block-seq":
      case "flow-collection":
        try {
          f = Vw(s0, t, e, n, r), u && (f.anchor = u.source.substring(1));
        } catch (y) {
          const m = y instanceof Error ? y.message : String(y);
          r(e, "RESOURCE_EXHAUSTION", m);
        }
        break;
      default: {
        const y = e.type === "error" ? e.message : `Unsupported token (type: ${e.type})`;
        r(e, "UNEXPECTED_TOKEN", y), v = false;
      }
    }
    return f ?? (f = cc(t, e.offset, void 0, null, n, r)), u && f.anchor === "" && r(u, "BAD_ALIAS", "Anchor cannot be an empty string"), i && t.options.stringKeys && (!Yt(f) || typeof f.value != "string" || f.tag && f.tag !== "tag:yaml.org,2002:str") && r(h ?? e, "NON_STRING_KEY", "With stringKeys, all keys must be strings"), a && (f.spaceBefore = true), c && (e.type === "scalar" && e.source === "" ? f.comment = c : f.commentBefore = c), t.options.keepSourceTokens && v && (f.srcToken = e), f;
  }
  function cc(t, e, n, r, { spaceBefore: i, comment: a, anchor: c, tag: u, end: h }, f) {
    const v = {
      type: "scalar",
      offset: i0(e, n, r),
      indent: -1,
      source: ""
    }, y = Sf(t, v, u, f);
    return c && (y.anchor = c.source.substring(1), y.anchor === "" && f(c, "BAD_ALIAS", "Anchor cannot be an empty string")), i && (y.spaceBefore = true), a && (y.comment = a, y.range[2] = h), y;
  }
  function o0({ options: t }, { offset: e, source: n, end: r }, i) {
    const a = new Jl(n.substring(1));
    a.source === "" && i(e, "BAD_ALIAS", "Alias cannot be an empty string"), a.source.endsWith(":") && i(e + n.length - 1, "BAD_ALIAS", "Alias ending in : is ambiguous", true);
    const c = e + n.length, u = Rs(r, c, t.strict, i);
    return a.range = [
      e,
      c,
      u.offset
    ], u.comment && (a.comment = u.comment), a;
  }
  function a0(t, e, { offset: n, start: r, value: i, end: a }, c) {
    const u = Object.assign({
      _directives: e
    }, t), h = new Cs(void 0, u), f = {
      atKey: false,
      atRoot: true,
      directives: h.directives,
      options: h.options,
      schema: h.schema
    }, v = Ni(r, {
      indicator: "doc-start",
      next: i ?? (a == null ? void 0 : a[0]),
      offset: n,
      onError: c,
      parentIndent: 0,
      startOnNewline: true
    });
    v.found && (h.directives.docStart = true, i && (i.type === "block-map" || i.type === "block-seq") && !v.hasNewline && c(v.end, "MISSING_CHAR", "Block collection cannot start on same line with directives-end marker")), h.contents = i ? xf(f, i, v, c) : cc(f, v.end, r, null, v, c);
    const y = h.contents.range[2], m = Rs(a, y, false, c);
    return m.comment && (h.comment = m.comment), h.range = [
      n,
      y,
      m.offset
    ], h;
  }
  function Ji(t) {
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
  function xu(t) {
    var _a2;
    let e = "", n = false, r = false;
    for (let i = 0; i < t.length; ++i) {
      const a = t[i];
      switch (a[0]) {
        case "#":
          e += (e === "" ? "" : r ? `

` : `
`) + (a.substring(1) || " "), n = true, r = false;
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
  class l0 {
    constructor(e = {}) {
      this.doc = null, this.atDirectives = false, this.prelude = [], this.errors = [], this.warnings = [], this.onError = (n, r, i, a) => {
        const c = Ji(n);
        a ? this.warnings.push(new Ww(c, r, i)) : this.errors.push(new ns(c, r, i));
      }, this.directives = new Rn({
        version: e.version || "1.2"
      }), this.options = e;
    }
    decorate(e, n) {
      const { comment: r, afterEmptyLine: i } = xu(this.prelude);
      if (r) {
        const a = e.contents;
        if (n) e.comment = e.comment ? `${e.comment}
${r}` : r;
        else if (i || e.directives.docStart || !a) e.commentBefore = r;
        else if (on(a) && !a.flow && a.items.length > 0) {
          let c = a.items[0];
          cn(c) && (c = c.key);
          const u = c.commentBefore;
          c.commentBefore = u ? `${r}
${u}` : r;
        } else {
          const c = a.commentBefore;
          a.commentBefore = c ? `${r}
${c}` : r;
        }
      }
      n ? (Array.prototype.push.apply(e.errors, this.errors), Array.prototype.push.apply(e.warnings, this.warnings)) : (e.errors = this.errors, e.warnings = this.warnings), this.prelude = [], this.errors = [], this.warnings = [];
    }
    streamInfo() {
      return {
        comment: xu(this.prelude).comment,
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
            const a = Ji(e);
            a[0] += n, this.onError(a, "BAD_DIRECTIVE", r, i);
          }), this.prelude.push(e.source), this.atDirectives = true;
          break;
        case "document": {
          const n = a0(this.options, this.directives, e, this.onError);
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
          const n = e.source ? `${e.message}: ${JSON.stringify(e.source)}` : e.message, r = new ns(Ji(e), "UNEXPECTED_TOKEN", n);
          this.atDirectives || !this.doc ? this.errors.push(r) : this.doc.errors.push(r);
          break;
        }
        case "doc-end": {
          if (!this.doc) {
            const r = "Unexpected doc-end without preceding document";
            this.errors.push(new ns(Ji(e), "UNEXPECTED_TOKEN", r));
            break;
          }
          this.doc.directives.docEnd = true;
          const n = Rs(e.end, e.offset + e.source.length, this.doc.options.strict, this.onError);
          if (this.decorate(this.doc, true), n.comment) {
            const r = this.doc.comment;
            this.doc.comment = r ? `${r}
${n.comment}` : n.comment;
          }
          this.doc.range[2] = n.offset;
          break;
        }
        default:
          this.errors.push(new ns(Ji(e), "UNEXPECTED_TOKEN", `Unsupported token ${e.type}`));
      }
    }
    *end(e = false, n = -1) {
      if (this.doc) this.decorate(this.doc, true), yield this.doc, this.doc = null;
      else if (e) {
        const r = Object.assign({
          _directives: this.directives
        }, this.options), i = new Cs(void 0, r);
        this.atDirectives && this.onError(n, "MISSING_CHAR", "Missing directives-end indicator line"), i.range = [
          0,
          n,
          n
        ], this.decorate(i, false), yield i;
      }
    }
  }
  const Tf = "\uFEFF", Ef = "", Af = "", Al = "";
  function c0(t) {
    switch (t) {
      case Tf:
        return "byte-order-mark";
      case Ef:
        return "doc-mode";
      case Af:
        return "flow-error-end";
      case Al:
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
  function ir(t) {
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
  const Tu = new Set("0123456789ABCDEFabcdef"), u0 = new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"), Js = new Set(",[]{}"), d0 = new Set(` ,[]{}
\r	`), Na = (t) => !t || d0.has(t);
  class f0 {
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
        if ((r === "---" || r === "...") && ir(this.buffer[e + 3])) return -1;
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
      if (e[0] === Tf && (yield* this.pushCount(1), e = e.substring(1)), e[0] === "%") {
        let n = e.length, r = e.indexOf("#");
        for (; r !== -1; ) {
          const a = e[r - 1];
          if (a === " " || a === "	") {
            n = r - 1;
            break;
          } else r = e.indexOf("#", r + 1);
        }
        for (; ; ) {
          const a = e[n - 1];
          if (a === " " || a === "	") n -= 1;
          else break;
        }
        const i = (yield* this.pushCount(n)) + (yield* this.pushSpaces(true));
        return yield* this.pushCount(e.length - i), this.pushNewline(), "stream";
      }
      if (this.atLineEnd()) {
        const n = yield* this.pushSpaces(true);
        return yield* this.pushCount(e.length - n), yield* this.pushNewline(), "stream";
      }
      return yield Ef, yield* this.parseLineStart();
    }
    *parseLineStart() {
      const e = this.charAt(0);
      if (!e && !this.atEnd) return this.setNext("line-start");
      if (e === "-" || e === ".") {
        if (!this.atEnd && !this.hasChars(4)) return this.setNext("line-start");
        const n = this.peek(3);
        if ((n === "---" || n === "...") && ir(this.charAt(3))) return yield* this.pushCount(3), this.indentValue = 0, this.indentNext = 0, n === "---" ? "doc" : "stream";
      }
      return this.indentValue = yield* this.pushSpaces(false), this.indentNext > this.indentValue && !ir(this.charAt(1)) && (this.indentNext = this.indentValue), yield* this.parseBlockStart();
    }
    *parseBlockStart() {
      const [e, n] = this.peek(2);
      if (!n && !this.atEnd) return this.setNext("block-start");
      if ((e === "-" || e === "?" || e === ":") && ir(n)) {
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
          return yield* this.pushUntil(Na), "doc";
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
      if ((r !== -1 && r < this.indentNext && i[0] !== "#" || r === 0 && (i.startsWith("---") || i.startsWith("...")) && ir(i[3])) && !(r === this.indentNext - 1 && this.flowLevel === 1 && (i[0] === "]" || i[0] === "}"))) return this.flowLevel = 0, yield Af, yield* this.parseLineStart();
      let a = 0;
      for (; i[a] === ","; ) a += yield* this.pushCount(1), a += yield* this.pushSpaces(true), this.flowKey = false;
      switch (a += yield* this.pushIndicators(), i[a]) {
        case void 0:
          return "flow";
        case "#":
          return yield* this.pushCount(i.length - a), "flow";
        case "{":
        case "[":
          return yield* this.pushCount(1), this.flowKey = false, this.flowLevel += 1, "flow";
        case "}":
        case "]":
          return yield* this.pushCount(1), this.flowKey = true, this.flowLevel -= 1, this.flowLevel ? "flow" : "doc";
        case "*":
          return yield* this.pushUntil(Na), "flow";
        case '"':
        case "'":
          return this.flowKey = true, yield* this.parseQuotedScalar();
        case ":": {
          const c = this.charAt(1);
          if (this.flowKey || ir(c) || c === ",") return this.flowKey = false, yield* this.pushCount(1), yield* this.pushSpaces(true), "flow";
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
        let a = 0;
        for (; this.buffer[n - 1 - a] === "\\"; ) a += 1;
        if (a % 2 === 0) break;
        n = this.buffer.indexOf('"', n + 1);
      }
      const r = this.buffer.substring(0, n);
      let i = r.indexOf(`
`, this.pos);
      if (i !== -1) {
        for (; i !== -1; ) {
          const a = this.continueScalar(i + 1);
          if (a === -1) break;
          i = r.indexOf(`
`, a);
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
      return yield* this.pushUntil((n) => ir(n) || n === "#");
    }
    *parseBlockScalar() {
      let e = this.pos - 1, n = 0, r;
      e: for (let a = this.pos; r = this.buffer[a]; ++a) switch (r) {
        case " ":
          n += 1;
          break;
        case `
`:
          e = a, n = 0;
          break;
        case "\r": {
          const c = this.buffer[a + 1];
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
          const a = this.continueScalar(e + 1);
          if (a === -1) break;
          e = this.buffer.indexOf(`
`, a);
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
        let a = e - 1, c = this.buffer[a];
        c === "\r" && (c = this.buffer[--a]);
        const u = a;
        for (; c === " "; ) c = this.buffer[--a];
        if (c === `
` && a >= this.pos && a + 1 + n > u) e = a;
        else break;
      } while (true);
      return yield Al, yield* this.pushToIndex(e + 1, true), yield* this.parseLineStart();
    }
    *parsePlainScalar() {
      const e = this.flowLevel > 0;
      let n = this.pos - 1, r = this.pos - 1, i;
      for (; i = this.buffer[++r]; ) if (i === ":") {
        const a = this.buffer[r + 1];
        if (ir(a) || e && Js.has(a)) break;
        n = r;
      } else if (ir(i)) {
        let a = this.buffer[r + 1];
        if (i === "\r" && (a === `
` ? (r += 1, i = `
`, a = this.buffer[r + 1]) : n = r), a === "#" || e && Js.has(a)) break;
        if (i === `
`) {
          const c = this.continueScalar(r + 1);
          if (c === -1) break;
          r = Math.max(r, c - 2);
        }
      } else {
        if (e && Js.has(i)) break;
        n = r;
      }
      return !i && !this.atEnd ? this.setNext("plain-scalar") : (yield Al, yield* this.pushToIndex(n + 1, true), e ? "flow" : "doc");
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
          return (yield* this.pushUntil(Na)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
        case "-":
        case "?":
        case ":": {
          const e = this.flowLevel > 0, n = this.charAt(1);
          if (ir(n) || e && Js.has(n)) return e ? this.flowKey && (this.flowKey = false) : this.indentNext = this.indentValue + 1, (yield* this.pushCount(1)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
        }
      }
      return 0;
    }
    *pushTag() {
      if (this.charAt(1) === "<") {
        let e = this.pos + 2, n = this.buffer[e];
        for (; !ir(n) && n !== ">"; ) n = this.buffer[++e];
        return yield* this.pushToIndex(n === ">" ? e + 1 : e, false);
      } else {
        let e = this.pos + 1, n = this.buffer[e];
        for (; n; ) if (u0.has(n)) n = this.buffer[++e];
        else if (n === "%" && Tu.has(this.buffer[e + 1]) && Tu.has(this.buffer[e + 2])) n = this.buffer[e += 3];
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
  class h0 {
    constructor() {
      this.lineStarts = [], this.addNewLine = (e) => this.lineStarts.push(e), this.linePos = (e) => {
        let n = 0, r = this.lineStarts.length;
        for (; n < r; ) {
          const a = n + r >> 1;
          this.lineStarts[a] < e ? n = a + 1 : r = a;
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
  function Nr(t, e) {
    for (let n = 0; n < t.length; ++n) if (t[n].type === e) return true;
    return false;
  }
  function Eu(t) {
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
  function Pf(t) {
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
  function Zs(t) {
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
  function yi(t) {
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
  function Au(t) {
    if (t.start.type === "flow-seq-start") for (const e of t.items) e.sep && !e.value && !Nr(e.start, "explicit-key-ind") && !Nr(e.sep, "map-value-ind") && (e.key && (e.value = e.key), delete e.key, Pf(e.value) ? e.value.end ? Array.prototype.push.apply(e.value.end, e.sep) : e.value.end = e.sep : Array.prototype.push.apply(e.start, e.sep), delete e.sep);
  }
  class p0 {
    constructor(e) {
      this.atNewLine = true, this.atScalar = false, this.indent = 0, this.offset = 0, this.onKeyLine = false, this.stack = [], this.source = "", this.type = "", this.lexer = new f0(), this.onNewLine = e;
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
      const n = c0(e);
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
        switch (n.type === "block-scalar" ? n.indent = "indent" in r ? r.indent : 0 : n.type === "flow-collection" && r.type === "document" && (n.indent = 0), n.type === "flow-collection" && Au(n), r.type) {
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
          i && !i.sep && !i.value && i.start.length > 0 && Eu(i.start) === -1 && (n.indent === 0 || i.start.every((a) => a.type !== "comment" || a.indent < n.indent)) && (r.type === "document" ? r.end = i.start : r.items.push({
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
          Eu(e.start) !== -1 ? (yield* this.pop(), yield* this.step()) : e.start.push(this.sourceToken);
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
        const n = Zs(this.peek(2)), r = yi(n);
        let i;
        e.end ? (i = e.end, i.push(this.sourceToken), delete e.end) : i = [
          this.sourceToken
        ];
        const a = {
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
        this.onKeyLine = true, this.stack[this.stack.length - 1] = a;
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
        let a = [];
        if (i && n.sep && !n.value) {
          const c = [];
          for (let u = 0; u < n.sep.length; ++u) {
            const h = n.sep[u];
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
          c.length >= 2 && (a = n.sep.splice(c[1]));
        }
        switch (this.type) {
          case "anchor":
          case "tag":
            i || n.value ? (a.push(this.sourceToken), e.items.push({
              start: a
            }), this.onKeyLine = true) : n.sep ? n.sep.push(this.sourceToken) : n.start.push(this.sourceToken);
            return;
          case "explicit-key-ind":
            !n.sep && !n.explicitKey ? (n.start.push(this.sourceToken), n.explicitKey = true) : i || n.value ? (a.push(this.sourceToken), e.items.push({
              start: a,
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
            else if (Nr(n.sep, "map-value-ind")) this.stack.push({
              type: "block-map",
              offset: this.offset,
              indent: this.indent,
              items: [
                {
                  start: a,
                  key: null,
                  sep: [
                    this.sourceToken
                  ]
                }
              ]
            });
            else if (Pf(n.key) && !Nr(n.sep, "newline")) {
              const c = yi(n.start), u = n.key, h = n.sep;
              h.push(this.sourceToken), delete n.key, delete n.sep, this.stack.push({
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
            } else a.length > 0 ? n.sep = n.sep.concat(a, this.sourceToken) : n.sep.push(this.sourceToken);
            else if (Nr(n.start, "newline")) Object.assign(n, {
              key: null,
              sep: [
                this.sourceToken
              ]
            });
            else {
              const c = yi(n.start);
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
              start: a,
              key: null,
              sep: [
                this.sourceToken
              ]
            }) : Nr(n.sep, "map-value-ind") ? this.stack.push({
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
              start: a,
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
                if (!n.explicitKey && n.sep && !Nr(n.sep, "newline")) {
                  yield* this.pop({
                    type: "error",
                    offset: this.offset,
                    message: "Unexpected block-seq-ind on same line with key",
                    source: this.source
                  });
                  return;
                }
              } else r && e.items.push({
                start: a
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
          n.value || Nr(n.start, "seq-item-ind") ? e.items.push({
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
          const i = Zs(r), a = yi(i);
          Au(e);
          const c = e.end.splice(1, e.end.length);
          c.push(this.sourceToken);
          const u = {
            type: "block-map",
            offset: e.offset,
            indent: e.indent,
            items: [
              {
                start: a,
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
          const n = Zs(e), r = yi(n);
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
          const n = Zs(e), r = yi(n);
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
  function m0(t) {
    const e = t.prettyErrors !== false;
    return {
      lineCounter: t.lineCounter || e && new h0() || null,
      prettyErrors: e
    };
  }
  function g0(t, e = {}) {
    const { lineCounter: n, prettyErrors: r } = m0(e), i = new p0(n == null ? void 0 : n.addNewLine), a = new l0(e);
    let c = null;
    for (const u of a.compose(i.parse(t), true, t.length)) if (!c) c = u;
    else if (c.options.logLevel !== "silent") {
      c.errors.push(new ns(u.range.slice(0, 2), "MULTIPLE_DOCS", "Source contains multiple documents; please use YAML.parseAllDocuments()"));
      break;
    }
    return r && n && (c.errors.forEach(_u(t, n)), c.warnings.forEach(_u(t, n))), c;
  }
  function Ii(t, e, n) {
    let r;
    const i = g0(t, n);
    if (!i) return null;
    if (i.warnings.forEach((a) => Qd(i.options.logLevel, a)), i.errors.length > 0) {
      if (i.options.logLevel !== "silent") throw i.errors[0];
      i.errors = [];
    }
    return i.toJS(Object.assign({
      reviver: r
    }, n));
  }
  function Pl(t, e, n) {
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
    return Es(t) && !r ? t.toString(n) : new Cs(t, r, n).toString(n);
  }
  const v0 = (() => {
    const t = new Uint32Array(256);
    for (let e = 0; e < 256; e++) {
      let n = e;
      for (let r = 0; r < 8; r++) n = n & 1 ? 3988292384 ^ n >>> 1 : n >>> 1;
      t[e] = n >>> 0;
    }
    return t;
  })();
  function y0(t) {
    let e = 4294967295;
    for (let n = 0; n < t.length; n++) e = v0[(e ^ t[n]) & 255] ^ e >>> 8;
    return (e ^ 4294967295) >>> 0;
  }
  function b0(t) {
    const e = t.getHours() << 11 | t.getMinutes() << 5 | Math.floor(t.getSeconds() / 2), n = Math.max(1980, t.getFullYear()) - 1980 << 9 | t.getMonth() + 1 << 5 | t.getDate();
    return [
      e,
      n
    ];
  }
  function w0(t, e = /* @__PURE__ */ new Date()) {
    const n = new TextEncoder(), [r, i] = b0(e), a = [], c = [];
    let u = 0;
    for (const [k, x] of t) {
      const b = n.encode(k), E = y0(x), C = new Uint8Array(30 + b.length), A = new DataView(C.buffer);
      A.setUint32(0, 67324752, true), A.setUint16(4, 20, true), A.setUint16(6, 2048, true), A.setUint16(8, 0, true), A.setUint16(10, r, true), A.setUint16(12, i, true), A.setUint32(14, E, true), A.setUint32(18, x.length, true), A.setUint32(22, x.length, true), A.setUint16(26, b.length, true), C.set(b, 30);
      const N = new Uint8Array(46 + b.length), T = new DataView(N.buffer);
      T.setUint32(0, 33639248, true), T.setUint16(4, 20, true), T.setUint16(6, 20, true), T.setUint16(8, 2048, true), T.setUint16(10, 0, true), T.setUint16(12, r, true), T.setUint16(14, i, true), T.setUint32(16, E, true), T.setUint32(20, x.length, true), T.setUint32(24, x.length, true), T.setUint16(28, b.length, true), T.setUint32(42, u, true), N.set(b, 46), a.push(C, x), c.push(N), u += C.length + x.length;
    }
    const h = c.reduce((k, x) => k + x.length, 0), f = new Uint8Array(22), v = new DataView(f.buffer);
    v.setUint32(0, 101010256, true), v.setUint16(8, t.length, true), v.setUint16(10, t.length, true), v.setUint32(12, h, true), v.setUint32(16, u, true);
    const y = new Uint8Array(u + h + f.length);
    let m = 0;
    for (const k of [
      ...a,
      ...c,
      f
    ]) y.set(k, m), m += k.length;
    return y;
  }
  const Mf = (t) => t.length > 4 && t[0] === 80 && t[1] === 75 && t[2] === 3 && t[3] === 4;
  async function k0(t) {
    const e = new Blob([
      t
    ]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
    return new Uint8Array(await new Response(e).arrayBuffer());
  }
  async function _0(t) {
    const e = new DataView(t.buffer, t.byteOffset, t.byteLength);
    let n = -1;
    for (let u = t.length - 22; u >= Math.max(0, t.length - 22 - 65535); u--) if (e.getUint32(u, true) === 101010256) {
      n = u;
      break;
    }
    if (n < 0) throw new Error("not a zip file");
    const r = e.getUint16(n + 10, true);
    let i = e.getUint32(n + 16, true);
    const a = new TextDecoder(), c = /* @__PURE__ */ new Map();
    for (let u = 0; u < r && e.getUint32(i, true) === 33639248; u++) {
      const h = e.getUint16(i + 10, true), f = e.getUint32(i + 20, true), v = e.getUint16(i + 28, true), y = e.getUint16(i + 30, true), m = e.getUint16(i + 32, true), k = e.getUint32(i + 42, true), x = a.decode(t.subarray(i + 46, i + 46 + v)), b = k + 30 + e.getUint16(k + 26, true) + e.getUint16(k + 28, true), E = t.subarray(b, b + f);
      x.endsWith("/") || (h === 0 ? c.set(x, E.slice()) : h === 8 && c.set(x, await k0(E))), i += 46 + v + y + m;
    }
    return c;
  }
  const Cf = "MICROPOLIS-GAME.yml", Rf = "city.cty", If = "city.mop", Lf = 27120, S0 = `# MICROPOLIS-GAME.yml: a Micropolis game, saved with everything about how it was being played.
# It is an instance of the micropolis-game skill (skills/micropolis-game in MicropolisCore): the
# city is city.cty, the standard SimCity file any SimCity plays; city.mop adds each tile's tile
# set. Recorded play, snapshots and the journal go in the folders this file names.
`, x0 = (t) => S0 + Pl(t, {
    lineWidth: 100
  });
  function T0(t, e, n = []) {
    const r = new TextEncoder();
    return [
      [
        Cf,
        r.encode(x0(t))
      ],
      [
        Rf,
        e.slice(0, Lf)
      ],
      [
        If,
        e
      ],
      ...n
    ];
  }
  const Ua = (t, e, n = []) => w0(T0(t, e, n));
  async function Ba(t) {
    var _a2, _b2;
    if (!Mf(t)) return {
      game: null,
      city: t,
      files: /* @__PURE__ */ new Map()
    };
    const e = await _0(t), n = e.get(Cf), r = n ? Ii(new TextDecoder().decode(n)) : null, i = e.get(((_a2 = r == null ? void 0 : r.city) == null ? void 0 : _a2.tiles) ?? If) ?? e.get(((_b2 = r == null ? void 0 : r.city) == null ? void 0 : _b2.file) ?? Rf) ?? null;
    return {
      game: r,
      city: i,
      files: e
    };
  }
  const $a = (t) => `${t.trim().replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "city"}.micropolis.zip`, uo = [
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
  ], Xo = (t) => uo.find((e) => e.id === t) ?? null;
  function E0(t, e) {
    const n = e.width * e.height, r = new Float32Array(n);
    let i = typeof t.range == "number" ? t.range : 0;
    if (t.range === "max") {
      for (let a = 0; a < n; a++) i = Math.max(i, Math.abs(e.data[a]));
      i = Math.max(i, t.floor ?? 1);
    }
    for (let a = 0; a < n; a++) {
      const c = e.data[a] / i;
      r[a] = t.signed ? Math.max(-1, Math.min(1, c)) : Math.max(0, Math.min(1, c));
    }
    return r;
  }
  const A0 = 0.5;
  function Pu(t) {
    const e = parseInt(t.slice(1), 16), n = e >> 16 & 255, r = e >> 8 & 255, i = e & 255;
    return (255 << 24 | i << 16 | r << 8 | n) >>> 0;
  }
  const Ml = "micropolis-map-overlay";
  function P0() {
    var _a2, _b2;
    try {
      return ((_b2 = Xo((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Ml))) == null ? void 0 : _b2.id) ?? "";
    } catch {
      return "";
    }
  }
  const sr = Rt({
    id: P0()
  });
  function rs(t) {
    var _a2;
    sr.id = ((_a2 = Xo(t)) == null ? void 0 : _a2.id) ?? "";
    try {
      sr.id ? localStorage.setItem(Ml, sr.id) : localStorage.removeItem(Ml);
    } catch {
    }
  }
  const M0 = "Micropolis City - Don Hopkins' Web Edition";
  function Cl(t, e = crypto.randomUUID(), n) {
    var _a2;
    const r = K, i = (_a2 = r.simulator) == null ? void 0 : _a2.micropolis, a = r.mapCamera, c = {
      ...a ? {
        view: {
          panX: Wa(a.panX),
          panY: Wa(a.panY),
          zoom: Wa(a.zoom, 4)
        }
      } : {},
      tool: Dt.activeToolId,
      speed: r.speedId,
      paused: r.simPaused,
      tile_set: r.tileSet,
      overlay: sr.id || void 0,
      panels: JSON.parse(Zy()),
      tool_palette: {
        shown: en.shown,
        width: en.width
      }
    }, u = r.messageLog.slice(-500).map((h) => ({
      year: h.year,
      month: h.month,
      index: h.index,
      text: ps(h.index),
      ...h.x >= 0 && h.y >= 0 ? {
        x: h.x,
        y: h.y
      } : {},
      ...h.important ? {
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
      saved_by: M0,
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
  const Wa = (t, e = 2) => Math.round(t * 10 ** e) / 10 ** e;
  function Of(t) {
    const e = t.ui ?? {}, n = K.simulator;
    if (e.panels) try {
      Qy(JSON.stringify(e.panels));
    } catch {
    }
    e.tool_palette && (e.tool_palette.shown !== en.shown && io(), wi(e.tool_palette.width ?? null)), typeof e.tile_set == "number" && n && (n.setTileSet(e.tile_set), Fl(e.tile_set)), e.overlay !== void 0 && rs(e.overlay ?? ""), e.tool && Dt.setActiveTool(e.tool), e.speed && Bi(e.speed).id === e.speed && Wt.dispatch(`sim.speed.${e.speed}`, {
      source: "panel"
    }), typeof e.paused == "boolean" && n && n.setPaused(e.paused), e.view && K.setMapCamera(e.view);
  }
  var C0 = te('<li class="svelte-1m9rd6u"><button type="button" role="option" title="Click to see it; double-click to load it"><span class="city-name svelte-1m9rd6u"> </span> <span class="facts svelte-1m9rd6u"> </span></button></li>'), R0 = te("<dt>Score</dt><dd> </dd>", 1), I0 = te("<dt>Level</dt><dd> </dd>", 1), L0 = te("<dt>Speed</dt><dd> </dd>", 1), O0 = te("<dt>Tile set</dt><dd> </dd>", 1), F0 = te("<dt>Overlay</dt><dd> </dd>", 1), D0 = te("<dt>Messages</dt><dd> </dd>", 1), N0 = te("<!> <!> <!> <!> <!> <!>", 1), U0 = te('<div class="detail svelte-1m9rd6u"><dl class="rows"><dt>Saved</dt> <dd> </dd> <!></dl> <div class="buttons svelte-1m9rd6u"><button type="button" class="primary svelte-1m9rd6u">Load</button> <button type="button" class="svelte-1m9rd6u">Overwrite</button> <button type="button" class="svelte-1m9rd6u">Download</button> <button type="button" class="danger svelte-1m9rd6u">Delete</button></div></div>'), B0 = te('<ul class="saved svelte-1m9rd6u" role="listbox" aria-label="Saved games"></ul> <!>', 1), $0 = te('<p class="none">No games saved yet.</p>'), W0 = te("<option> </option>"), z0 = te("<option> </option>"), H0 = te('<option>Load scenario or city\u2026</option><optgroup label="Scenarios"></optgroup><hr/><optgroup label="Cities"></optgroup>', 1), q0 = te('<p class="note svelte-1m9rd6u" role="status"> </p>'), V0 = te('<div data-panel-body="city"><section class="group"><h3 class="group-title">This city</h3> <div class="indent stack svelte-1m9rd6u"><label class="name-row svelte-1m9rd6u"><span>Name:</span> <input type="text" class="svelte-1m9rd6u"/></label> <div class="buttons svelte-1m9rd6u"><button type="button" class="primary svelte-1m9rd6u" title="Save the game in this browser, as a new saved game">Save in browser</button> <button type="button" title="The city as a standard .cty file, which any SimCity plays" class="svelte-1m9rd6u">Download City</button> <button type="button" title="The whole game as a zip: the city, the panels, the view and the rest, as you have it now" class="svelte-1m9rd6u">Download Game</button> <button type="button" class="svelte-1m9rd6u">Open file\u2026</button></div> <input type="file" accept=".cty,.mop,.zip,application/zip,application/octet-stream" hidden=""/></div></section> <section class="group"><h3 class="group-title">Saved in this browser</h3> <!></section> <section class="group"><h3 class="group-title">Start over</h3> <div class="indent stack svelte-1m9rd6u"><select aria-label="Load scenario or city" class="svelte-1m9rd6u"><!></select> <button type="button" class="svelte-1m9rd6u">New random city</button></div></section> <!></div>');
  function Y0(t, e) {
    St(e, true);
    let n = X(Rt([])), r = X(""), i = X(null), a = X(null), c = X("");
    const u = () => K.attachedSimulator, h = le(() => {
      var _a2;
      return (((_a2 = u()) == null ? void 0 : _a2.cityFileNames) ?? []).map((G) => {
        const ae = G.split("/").pop().replace(/\.cty$/, ""), j = ae.startsWith("scenario_"), De = ae.replace(/^scenario_/, "").replace(/_/g, " ").replace(/\b\w/g, (We) => We.toUpperCase());
        return {
          path: G,
          name: De,
          scenario: j
        };
      }).sort((G, ae) => Number(ae.scenario) - Number(G.scenario) || G.name.localeCompare(ae.name));
    }), f = le(() => o(h).filter((G) => G.scenario)), v = le(() => o(h).filter((G) => !G.scenario));
    async function y() {
      try {
        I(n, await iw(), true);
      } catch {
        I(i, "This browser will not keep cities.");
      }
    }
    Hr(() => {
      y(), I(r, K.cityName || "", true);
    });
    function m(G, ae) {
      const j = u();
      j && (ae && j.micropolis && j.micropolis.setCityName(ae), j.syncMapViews(), j.render(), K.syncFromEngine(), K.poke.bumpMap(), I(r, K.cityName || o(r), true), I(i, `Loaded ${G}.`));
    }
    let k = null;
    const x = () => o(r).trim() || K.cityName || "My City";
    function b() {
      const G = x(), ae = Cl(G, k == null ? void 0 : k.id, k);
      return k = ae, ae;
    }
    function E(G, ae) {
      const j = new Set(o(n).filter((He) => He.id !== ae).map((He) => He.name.toLowerCase()));
      if (!j.has(G.toLowerCase())) return G;
      const De = G.replace(/\s+\d+$/, "");
      let We = 2;
      for (; j.has(`${De} ${We}`.toLowerCase()); ) We++;
      return `${De} ${We}`;
    }
    async function C(G) {
      const ae = u();
      if (!(ae == null ? void 0 : ae.micropolis) || !ae.micropolisengine) return;
      const j = ae.micropolis, De = G ? G.name : E(x()), We = {
        ...b(),
        name: De
      }, He = await sw({
        ...G ? {
          id: G.id
        } : {},
        name: De,
        year: K.cityYear,
        month: K.cityMonth,
        population: Number(j.cityPop),
        funds: Number(j.totalFunds),
        bytes: Ua(We, oo(ae.micropolisengine, j))
      });
      I(i, G ? `Saved over ${De}.` : `Saved ${De} in this browser.`, true), await y(), await O(He.id);
    }
    const A = () => C();
    let N = X(null), T = X(null);
    const L = le(() => o(n).find((G) => G.id === o(N)) ?? null);
    async function O(G) {
      I(N, G, true), I(T, null);
      const ae = await Ra(G);
      !ae || o(N) !== G || I(T, ae.game ? Ii(ae.game) : (await Ba(ae.bytes)).game, true);
    }
    async function z() {
      var _a2;
      if (!o(N)) return;
      const G = (_a2 = o(L)) == null ? void 0 : _a2.name;
      await ow(o(N)), I(N, null), I(T, null), await y(), I(i, `Deleted ${G}.`);
    }
    async function W(G) {
      const ae = u(), j = await Ra(G);
      if (!(ae == null ? void 0 : ae.micropolis) || !ae.micropolisengine || !j) return;
      const De = await Ba(j.bytes), We = De.game ?? (j.game ? Ii(j.game) : null);
      if (!De.city || !kl(ae.micropolisengine, ae.micropolis, De.city)) {
        I(i, `Could not load ${j.name}.`);
        return;
      }
      m(j.name, j.name), ue(We);
    }
    function ue(G) {
      k = G, G && Of(G);
    }
    async function ye(G) {
      const ae = await Ra(G);
      ae && (Mf(ae.bytes) ? js(ae.bytes, $a(ae.name)) : js(Ua(ae.game ? Ii(ae.game) : Cl(ae.name), ae.bytes), $a(ae.name)));
    }
    function Te() {
      const G = u();
      !(G == null ? void 0 : G.micropolis) || !G.micropolisengine || js(oo(G.micropolisengine, G.micropolis).slice(0, Lf), aw(x()));
    }
    function ne() {
      const G = u();
      !(G == null ? void 0 : G.micropolis) || !G.micropolisengine || js(Ua(b(), oo(G.micropolisengine, G.micropolis)), $a(x()));
    }
    async function ce(G) {
      var _a2;
      const ae = u();
      if (!G || !(ae == null ? void 0 : ae.micropolis) || !ae.micropolisengine) return;
      let j;
      try {
        j = await Ba(new Uint8Array(await G.arrayBuffer()));
      } catch {
        I(i, `${G.name} is not a city or a game.`);
        return;
      }
      const De = ((_a2 = j.game) == null ? void 0 : _a2.name) ?? G.name.replace(/(\.micropolis)?\.(zip|cty|mop)$/i, "").replace(/[_-]+/g, " ");
      if (!j.city || !kl(ae.micropolisengine, ae.micropolis, j.city)) {
        I(i, `${G.name} is not a city or a game.`);
        return;
      }
      m(G.name, De), ue(j.game);
    }
    function Re(G) {
      const ae = u();
      if (!(ae == null ? void 0 : ae.micropolis) || !G) return;
      const j = o(h).find((We) => We.path === G), De = j ? j.scenario ? `the ${j.name} scenario` : j.name : G;
      k = null, ae.micropolis.loadCity(G) ? m(De, j == null ? void 0 : j.name) : I(i, `Could not load ${G}.`), I(c, "");
    }
    async function ge() {
      k = null, await Wt.dispatch("city.generate-random", {
        source: "panel"
      }), m("a new random city");
    }
    var _e = V0(), de = M(_e), ve = P(M(de), 2), Ce = M(ve), pe = P(M(Ce), 2);
    zt(pe), S(Ce);
    var se = P(Ce, 2), q = M(se), be = P(q, 2), Pe = P(be, 2), Se = P(Pe, 2);
    S(se);
    var H = P(se, 2);
    an(H, (G) => I(a, G), () => o(a)), S(ve), S(de);
    var Ee = P(de, 2), $e = P(M(Ee), 2);
    {
      var Ke = (G) => {
        var ae = B0(), j = gt(ae);
        at(j, 21, () => o(n), (He) => He.id, (He, nt) => {
          var rt = C0(), Y = M(rt);
          let ke;
          var ze = M(Y), Ve = M(ze, true);
          S(ze);
          var ct = P(ze, 2), pt = M(ct);
          S(ct), S(Y), S(rt), he((Me, we, it) => {
            ke = et(Y, 1, "open svelte-1m9rd6u", null, ke, {
              selected: o(N) === o(nt).id
            }), me(Y, "aria-selected", o(N) === o(nt).id), ee(Ve, o(nt).name), ee(pt, `${Me ?? ""} \xB7 pop. ${we ?? ""} \xB7 ${it ?? ""}`);
          }, [
            () => Gl(o(nt).month, o(nt).year),
            () => cs(o(nt).population),
            () => Dr(o(nt).funds)
          ]), Z("click", Y, () => O(o(nt).id)), Z("dblclick", Y, () => W(o(nt).id)), V(He, rt);
        }), S(j);
        var De = P(j, 2);
        {
          var We = (He) => {
            var nt = U0(), rt = M(nt), Y = P(M(rt), 2), ke = M(Y, true);
            S(Y);
            var ze = P(Y, 2);
            {
              var Ve = (Xt) => {
                const mt = le(() => o(T));
                var Kt = N0(), Ht = gt(Kt);
                {
                  var jt = (ot) => {
                    var Ne = R0(), qt = P(gt(Ne)), dn = M(qt, true);
                    S(qt), he((fn) => ee(dn, fn), [
                      () => cs(o(mt).city.score)
                    ]), V(ot, Ne);
                  };
                  Ie(Ht, (ot) => {
                    o(mt).city.score !== void 0 && ot(jt);
                  });
                }
                var Je = P(Ht, 2);
                {
                  var nn = (ot) => {
                    var Ne = I0(), qt = P(gt(Ne)), dn = M(qt, true);
                    S(qt), he((fn) => ee(dn, fn), [
                      () => {
                        var _a2;
                        return ((_a2 = xo.find((fn) => fn.value === o(mt).city.level)) == null ? void 0 : _a2.label) ?? o(mt).city.level;
                      }
                    ]), V(ot, Ne);
                  };
                  Ie(Je, (ot) => {
                    o(mt).city.level !== void 0 && ot(nn);
                  });
                }
                var yn = P(Je, 2);
                {
                  var un = (ot) => {
                    var Ne = L0(), qt = P(gt(Ne)), dn = M(qt);
                    S(qt), he((fn) => ee(dn, `${fn ?? ""}${o(mt).ui.paused ? ", paused" : ""}`), [
                      () => Bi(o(mt).ui.speed).label
                    ]), V(ot, Ne);
                  };
                  Ie(yn, (ot) => {
                    var _a2;
                    ((_a2 = o(mt).ui) == null ? void 0 : _a2.speed) && ot(un);
                  });
                }
                var pn = P(yn, 2);
                {
                  var Zt = (ot) => {
                    var Ne = O0(), qt = P(gt(Ne)), dn = M(qt, true);
                    S(qt), he(() => {
                      var _a2;
                      return ee(dn, ((_a2 = or[o(mt).ui.tile_set]) == null ? void 0 : _a2.label) ?? o(mt).ui.tile_set);
                    }), V(ot, Ne);
                  };
                  Ie(pn, (ot) => {
                    var _a2;
                    ((_a2 = o(mt).ui) == null ? void 0 : _a2.tile_set) !== void 0 && ot(Zt);
                  });
                }
                var Sn = P(pn, 2);
                {
                  var bn = (ot) => {
                    var Ne = F0(), qt = P(gt(Ne)), dn = M(qt, true);
                    S(qt), he((fn) => ee(dn, fn), [
                      () => {
                        var _a2;
                        return ((_a2 = Xo(o(mt).ui.overlay)) == null ? void 0 : _a2.label) ?? o(mt).ui.overlay;
                      }
                    ]), V(ot, Ne);
                  };
                  Ie(Sn, (ot) => {
                    var _a2;
                    ((_a2 = o(mt).ui) == null ? void 0 : _a2.overlay) && ot(bn);
                  });
                }
                var er = P(Sn, 2);
                {
                  var wn = (ot) => {
                    var Ne = D0(), qt = P(gt(Ne)), dn = M(qt, true);
                    S(qt), he((fn) => ee(dn, fn), [
                      () => cs(o(mt).messages.length)
                    ]), V(ot, Ne);
                  };
                  Ie(er, (ot) => {
                    var _a2;
                    ((_a2 = o(mt).messages) == null ? void 0 : _a2.length) && ot(wn);
                  });
                }
                V(Xt, Kt);
              };
              Ie(ze, (Xt) => {
                o(T) && Xt(Ve);
              });
            }
            S(rt);
            var ct = P(rt, 2), pt = M(ct), Me = P(pt, 2), we = P(Me, 2), it = P(we, 2);
            S(ct), S(nt), he((Xt) => {
              ee(ke, Xt), me(Me, "title", `Save the game as it is now over ${o(L).name ?? ""}`);
            }, [
              () => new Date(o(L).savedAt).toLocaleString()
            ]), Z("click", pt, () => W(o(L).id)), Z("click", Me, () => C(o(L))), Z("click", we, () => ye(o(L).id)), Z("click", it, z), V(He, nt);
          };
          Ie(De, (He) => {
            o(L) && He(We);
          });
        }
        V(G, ae);
      }, Q = (G) => {
        var ae = $0();
        V(G, ae);
      };
      Ie($e, (G) => {
        o(n).length ? G(Ke) : G(Q, -1);
      });
    }
    S(Ee);
    var U = P(Ee, 2), J = P(M(U), 2), re = M(J);
    Np(re, () => {
      var G = M(re), ae = H0(), j = gt(ae);
      j.value = j.__value = "";
      var De = P(j);
      at(De, 21, () => o(f), (He) => He.path, (He, nt) => {
        var rt = W0(), Y = M(rt, true);
        S(rt);
        var ke = {};
        he(() => {
          ee(Y, o(nt).name), ke !== (ke = o(nt).path) && (rt.value = (rt.__value = o(nt).path) ?? "");
        }), V(He, rt);
      }), S(De);
      var We = P(De, 2);
      at(We, 21, () => o(v), (He) => He.path, (He, nt) => {
        var rt = z0(), Y = M(rt, true);
        S(rt);
        var ke = {};
        he(() => {
          ee(Y, o(nt).name), ke !== (ke = o(nt).path) && (rt.value = (rt.__value = o(nt).path) ?? "");
        }), V(He, rt);
      }), S(We), V(G, ae);
    });
    var Oe = P(re, 2);
    S(J), S(U);
    var Le = P(U, 2);
    {
      var lt = (G) => {
        var ae = q0(), j = M(ae, true);
        S(ae), he(() => ee(j, o(i))), V(G, ae);
      };
      Ie(Le, (G) => {
        o(i) && G(lt);
      });
    }
    S(_e), he(() => me(pe, "placeholder", K.cityName || "My City")), Up(pe, () => o(r), (G) => I(r, G)), Z("click", q, A), Z("click", be, Te), Z("click", Pe, ne), Z("click", Se, () => {
      var _a2;
      return (_a2 = o(a)) == null ? void 0 : _a2.click();
    }), Z("change", H, (G) => {
      var _a2;
      return ce((_a2 = G.currentTarget.files) == null ? void 0 : _a2[0]);
    }), Z("change", re, () => Re(o(c))), Fp(re, () => o(c), (G) => I(c, G)), Z("click", Oe, ge), V(t, _e), xt();
  }
  tn([
    "click",
    "change",
    "dblclick"
  ]);
  const Li = {
    helicopter: 2,
    monster: 5,
    tornado: 6
  }, j0 = {
    21: Li.monster,
    22: Li.tornado,
    41: Li.helicopter
  }, G0 = (t) => j0[t.index] ?? null, Ff = (t) => t.important || Yp.has(t.index), X0 = (t) => Yu.has(t.index), Zi = () => K.messageLog.filter(Ff), Ir = Rt({
    at: null
  }), Gn = {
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
  var K0 = te('<button type="button" class="svelte-1dqtq2z"> </button>'), J0 = te('<div data-panel-body="disasters"><section class="group"><h3 class="group-title">Do not click!</h3> <div class="indent buttons svelte-1dqtq2z"></div></section> <label class="check svelte-1dqtq2z"><input type="checkbox"/> Disasters also happen on their own</label></div>');
  function Z0(t, e) {
    St(e, true);
    const n = le(() => {
      var _a2;
      K.optionsRevision;
      const y = (_a2 = K.attachedSimulator) == null ? void 0 : _a2.micropolis;
      return y ? hd.disasters.get(y) : false;
    }), r = {
      monster: 21,
      tornado: 22
    };
    async function i(y) {
      var _a2;
      const m = await Wt.dispatch(`disaster.${y}`, {
        source: "panel"
      });
      if (m.handled !== false) {
        const k = K.messageX, x = K.messageY;
        k >= 0 && x >= 0 && K.panMapTo(k, x, true), Fi("notice");
        return;
      }
      if ((_a2 = m.data) == null ? void 0 : _a2.busy) {
        ug(), r[y] !== void 0 && Gn.show(r[y]) && Fi("notice"), Dt.setLastToolFeedback(m.message ?? null);
        return;
      }
      m.message && (ld(), Dt.setLastToolFeedback(m.message));
    }
    async function a(y) {
      await Wt.dispatch("options.set", {
        source: "panel",
        args: {
          option: "disasters",
          on: y
        }
      }), K.bumpOptions();
    }
    var c = J0(), u = M(c), h = P(M(u), 2);
    at(h, 21, () => ul, (y) => y.id, (y, m) => {
      var k = K0(), x = M(k, true);
      S(k), he(() => ee(x, o(m).label)), Z("click", k, () => i(o(m).id)), V(y, k);
    }), S(h), S(u);
    var f = P(u, 2), v = M(f);
    zt(v), vn(), S(f), S(c), he(() => Un(v, o(n))), Z("change", v, (y) => a(y.currentTarget.checked)), V(t, c), xt();
  }
  tn([
    "click",
    "change"
  ]);
  const Q0 = [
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
  function e1() {
    try {
      for (const t of Q0) localStorage.removeItem(t);
    } catch {
    }
    location.reload();
  }
  function t1(t) {
    for (const e of vs) e.set(t, e.normal);
  }
  var n1 = te('<label class="check svelte-1kbrrw1"><input type="checkbox"/> <span> </span></label>'), r1 = te("<option> </option>"), i1 = te('<label class="check svelte-1kbrrw1"><input type="radio" name="game-level"/> </label>'), s1 = te('<div data-panel-body="options"><section class="group"><h3 class="group-title">Options</h3> <div class="indent list svelte-1kbrrw1"></div></section> <section class="group"><h3 class="group-title">Tile set</h3> <div class="indent"><select aria-label="Tile set" class="svelte-1kbrrw1"></select> <span class="keys svelte-1kbrrw1"><kbd class="svelte-1kbrrw1">-</kbd> <kbd class="svelte-1kbrrw1">=</kbd></span></div></section> <section class="group"><h3 class="group-title">Game level</h3> <div class="indent levels svelte-1kbrrw1" role="radiogroup" aria-label="Game level"></div></section> <section class="group"><h3 class="group-title">Start fresh</h3> <div class="indent resets svelte-1kbrrw1"><button type="button" title="The options above to their starting values, and the tile set to Classic; the level stays">Reset Options</button> <button type="button" title="Panels, tool palette, overlay, sound and voice as a new player finds them; saved games are kept. Adding ?reset to the address does the same.">Reset Interface</button></div></section></div>');
  function o1(t, e) {
    St(e, true);
    function n() {
      const T = K.attachedSimulator;
      (T == null ? void 0 : T.micropolis) && (t1(T.micropolis), T.setTileSet(0), Fl(0), K.bumpOptions());
    }
    function r() {
      confirm("Reset the interface? The panels, the tool palette, the overlay, sound and the voice go back to how a new player finds them. Your saved games are kept.") && e1();
    }
    const i = le(() => {
      var _a2;
      K.optionsRevision, K.gameLevel;
      const T = (_a2 = K.attachedSimulator) == null ? void 0 : _a2.micropolis;
      return {
        on: Object.fromEntries(vs.map((L) => [
          L.id,
          T ? L.get(T) : false
        ])),
        level: K.gameLevel
      };
    });
    async function a(T, L) {
      await Wt.dispatch("options.set", {
        source: "panel",
        args: {
          option: T,
          on: L
        }
      }), K.bumpOptions();
    }
    async function c(T) {
      await Wt.dispatch("options.level", {
        source: "panel",
        args: {
          level: T.toLowerCase()
        }
      }), K.syncFromEngine();
    }
    var u = s1(), h = M(u), f = P(M(h), 2);
    at(f, 21, () => vs, (T) => T.id, (T, L) => {
      var O = n1(), z = M(O);
      zt(z);
      var W = P(z, 2), ue = M(W, true);
      S(W), S(O), he(() => {
        me(O, "title", o(L).about), Un(z, o(i).on[o(L).id]), ee(ue, o(L).label);
      }), Z("change", z, (ye) => a(o(L).id, ye.currentTarget.checked)), V(T, O);
    }), S(f), S(h);
    var v = P(h, 2), y = P(M(v), 2), m = M(y);
    at(m, 21, () => or, (T) => T.id, (T, L) => {
      var O = r1(), z = M(O, true);
      S(O);
      var W = {};
      he(() => {
        ee(z, o(L).label), W !== (W = o(L).id) && (O.value = (O.__value = o(L).id) ?? "");
      }), V(T, O);
    }), S(m);
    var k;
    Oo(m), vn(2), S(y), S(v);
    var x = P(v, 2), b = P(M(x), 2);
    at(b, 21, () => xo, (T) => T.value, (T, L) => {
      var O = i1(), z = M(O);
      zt(z);
      var W = P(z);
      S(O), he(() => {
        Un(z, o(i).level === o(L).value), ee(W, ` ${o(L).label ?? ""}`);
      }), Z("change", z, () => c(o(L).label)), V(T, O);
    }), S(b), S(x);
    var E = P(x, 2), C = P(M(E), 2), A = M(C), N = P(A, 2);
    S(C), S(E), S(u), he(() => {
      var _a2, _b2, _c;
      k !== (k = (_a2 = or[K.tileSet]) == null ? void 0 : _a2.id) && (m.value = (m.__value = (_b2 = or[K.tileSet]) == null ? void 0 : _b2.id) ?? "", ks(m, (_c = or[K.tileSet]) == null ? void 0 : _c.id));
    }), Z("change", m, (T) => void Wt.dispatch("tile-set.set", {
      source: "panel",
      args: {
        set: T.currentTarget.value
      }
    })), Z("click", A, n), Z("click", N, r), V(t, u), xt();
  }
  tn([
    "change",
    "click"
  ]);
  var a1 = te("<span> </span>"), l1 = te('<div data-panel-body="speed"><section class="group"><h3 class="group-title">Speed</h3> <label class="indent speed svelte-pp38xc"><span class="name"> </span> <span class="rate svelte-pp38xc" title="Simulation steps a second"> </span> <kbd title="Its key" class="svelte-pp38xc"> </kbd> <input type="range" min="0" step="1" class="svelte-pp38xc"/> <span class="notches svelte-pp38xc" aria-hidden="true"></span></label></section> <label class="pause svelte-pp38xc"><input type="checkbox"/> Pause <kbd class="svelte-pp38xc">0</kbd></label></div>');
  function c1(t, e) {
    St(e, true);
    const n = le(() => Bi(K.speedId)), r = le(() => ar.indexOf(o(n))), i = (N) => {
      const T = ar[N];
      T && T.id !== K.speedId && Wt.dispatch(`sim.speed.${T.id}`, {
        source: "panel"
      });
    }, a = () => void Wt.dispatch("sim.toggle-pause", {
      source: "panel"
    });
    var c = l1(), u = M(c), h = P(M(u), 2), f = M(h), v = M(f, true);
    S(f);
    var y = P(f, 2), m = M(y);
    S(y);
    var k = P(y, 2), x = M(k, true);
    S(k);
    var b = P(k, 2);
    zt(b);
    var E = P(b, 2);
    at(E, 23, () => ar, (N) => N.id, (N, T, L) => {
      var O = a1();
      let z;
      var W = M(O, true);
      S(O), he(() => {
        me(O, "title", o(T).label), z = et(O, 1, "svelte-pp38xc", null, z, {
          on: o(L) === o(r)
        }), ee(W, o(T).key);
      }), V(N, O);
    }), S(E), S(h), S(u);
    var C = P(u, 2), A = M(C);
    zt(A), vn(2), S(C), S(c), he((N) => {
      ee(v, o(n).label), ee(m, `${N ?? ""} steps/s`), ee(x, o(n).key), me(b, "max", ar.length - 1), Hn(b, o(r)), me(b, "aria-valuetext", o(n).label), Un(A, K.simPaused);
    }, [
      () => Math.round(qu(o(n)))
    ]), Z("input", b, (N) => i(Number(N.currentTarget.value))), Z("change", A, a), V(t, c), xt();
  }
  tn([
    "input",
    "change"
  ]);
  const u1 = [
    "Crime",
    "Pollution",
    "Housing costs",
    "Taxes",
    "Traffic",
    "Unemployment",
    "Fires"
  ], d1 = [
    "Village",
    "Town",
    "City",
    "Capital",
    "Metropolis",
    "Megalopolis"
  ], f1 = [
    "Easy",
    "Medium",
    "Hard"
  ], Mu = (t) => (t == null ? void 0 : t.value) ?? Number(t);
  function h1() {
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
      const a = t.getProblemNumber(i);
      if (a < 0) break;
      e.push({
        name: u1[a] ?? `Problem ${a}`,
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
      cityClass: d1[Mu(t.cityClass)] ?? "",
      gameLevel: f1[Mu(t.gameLevel)] ?? "",
      score: t.cityScore,
      scoreChange: t.cityScoreDelta
    };
  }
  var p1 = te("<dt> </dt> <dd> </dd>", 1), m1 = te('<dl class="rows"></dl>'), g1 = te('<p class="none">No complaints yet.</p>'), v1 = te('<div data-panel-body="evaluation"><section class="group"><h3 class="group-title">Public opinion</h3> <p class="question indent">Is the mayor doing a good job?</p> <dl class="rows"><dt>Yes</dt> <dd> </dd> <dt>No</dt> <dd> </dd></dl></section> <section class="group"><h3 class="group-title">Worst problems</h3> <!></section> <section class="group"><h3 class="group-title">Statistics</h3> <dl class="rows"><dt>Population</dt> <dd> </dd> <dt>Net migration</dt> <dd> </dd> <dt>Assessed value</dt> <dd> </dd> <dt>Category</dt> <dd> </dd> <dt>Game level</dt> <dd> </dd></dl></section> <section class="group"><h3 class="group-title">Score</h3> <dl class="rows"><dt>Overall</dt> <dd> </dd> <dt>Annual change</dt> <dd> </dd></dl></section></div>');
  function y1(t, e) {
    St(e, true);
    const n = le(h1);
    var r = v1(), i = M(r), a = P(M(i), 4), c = P(M(a), 2), u = M(c);
    S(c);
    var h = P(c, 4), f = M(h);
    S(h), S(a), S(i);
    var v = P(i, 2), y = P(M(v), 2);
    {
      var m = (ve) => {
        var Ce = m1();
        at(Ce, 21, () => o(n).problems, (pe) => pe.name, (pe, se) => {
          var q = p1(), be = gt(q), Pe = M(be, true);
          S(be);
          var Se = P(be, 2), H = M(Se);
          S(Se), he(() => {
            ee(Pe, o(se).name), ee(H, `${o(se).percent ?? ""}%`);
          }), V(pe, q);
        }), S(Ce), V(ve, Ce);
      }, k = (ve) => {
        var Ce = g1();
        V(ve, Ce);
      };
      Ie(y, (ve) => {
        o(n).problems.length ? ve(m) : ve(k, -1);
      });
    }
    S(v);
    var x = P(v, 2), b = P(M(x), 2), E = P(M(b), 2), C = M(E, true);
    S(E);
    var A = P(E, 4);
    let N;
    var T = M(A, true);
    S(A);
    var L = P(A, 4), O = M(L, true);
    S(L);
    var z = P(L, 4), W = M(z, true);
    S(z);
    var ue = P(z, 4), ye = M(ue, true);
    S(ue), S(b), S(x);
    var Te = P(x, 2), ne = P(M(Te), 2), ce = P(M(ne), 2), Re = M(ce, true);
    S(ce);
    var ge = P(ce, 4);
    let _e;
    var de = M(ge, true);
    S(ge), S(ne), S(Te), S(r), he((ve, Ce, pe, se, q) => {
      ee(u, `${o(n).yes ?? ""}%`), ee(f, `${o(n).no ?? ""}%`), ee(C, ve), N = et(A, 1, "", null, N, {
        positive: o(n).migration > 0,
        negative: o(n).migration < 0
      }), ee(T, Ce), ee(O, pe), ee(W, o(n).cityClass), ee(ye, o(n).gameLevel), ee(Re, se), _e = et(ge, 1, "", null, _e, {
        positive: o(n).scoreChange > 0,
        negative: o(n).scoreChange < 0
      }), ee(de, q);
    }, [
      () => cs(o(n).population),
      () => gu(o(n).migration),
      () => Dr(o(n).assessedValue),
      () => cs(o(n).score),
      () => gu(o(n).scoreChange)
    ]), V(t, r), xt();
  }
  const fs = [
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
  ], b1 = {
    ten: "10 years",
    "hundred-twenty": "120 years"
  }, w1 = {
    ten: 0,
    "hundred-twenty": 1
  }, Cu = [
    "res",
    "com",
    "ind"
  ];
  function k1(t) {
    var _a2;
    K.historyRevision, K.cityTime;
    const e = ((_a2 = K.attachedSimulator) == null ? void 0 : _a2.micropolis) ?? null;
    if (!e) return [];
    const n = /* @__PURE__ */ new Map();
    for (const a of fs) {
      const c = e.getHistorySeries(a.type, w1[t]);
      n.set(a.id, c.slice().reverse());
    }
    const r = Math.max(...Cu.flatMap((a) => n.get(a))), i = r > 128 ? 128 / r : 1;
    return fs.map((a) => {
      const c = Cu.includes(a.id) ? i : 1;
      return {
        info: a,
        values: n.get(a.id).map((u) => Math.max(0, Math.min(255, u * c)) / 256)
      };
    });
  }
  var _1 = cr('<line x1="0" stroke="#a0a0a0" stroke-width="0.5" vector-effect="non-scaling-stroke"></line>'), S1 = cr('<polyline fill="none" stroke-width="2" vector-effect="non-scaling-stroke"></polyline>'), x1 = te('<label class="svelte-13wj123"><input type="radio" name="graph-scale"/> </label>'), T1 = te('<span class="shown-count svelte-13wj123"> </span>'), E1 = te('<label class="key svelte-13wj123"><input type="checkbox"/> <span class="swatch svelte-13wj123"></span> </label>'), A1 = te('<div class="legend svelte-13wj123"></div>'), P1 = te('<div class="graph svelte-13wj123" data-panel-body="graph"><svg preserveAspectRatio="none" role="img" aria-label="City history graph" class="svelte-13wj123"><rect fill="#bfbfbf"></rect><!><!></svg> <div role="separator" aria-orientation="horizontal" aria-label="Make the graph taller or shorter" title="Drag to make the graph taller or shorter; double-click for its own height"></div> <div class="scales svelte-13wj123" role="radiogroup" aria-label="Time span"></div> <button type="button" class="fold svelte-13wj123"><span aria-hidden="true">\u25B8</span> Histories <!></button> <!></div>');
  function M1(t, e) {
    var _a2;
    St(e, true);
    let n = X(false);
    const r = "micropolis-graph-histories-folded";
    let i = X(((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(r)) === "1");
    function a() {
      I(i, !o(i));
      try {
        o(i) ? localStorage.setItem(r, "1") : localStorage.removeItem(r);
      } catch {
      }
    }
    function c(ne) {
      if (ne.button !== 0) return;
      const ce = ne.currentTarget, Re = ce.closest(".body");
      if (!Re) return;
      ne.preventDefault(), ce.setPointerCapture(ne.pointerId), I(n, true);
      const ge = ne.clientY, _e = Re.getBoundingClientRect().height, de = (Ce) => ei("graph", _e + (Ce.clientY - ge)), ve = () => {
        I(n, false), ce.removeEventListener("pointermove", de), ce.removeEventListener("pointerup", ve), ce.removeEventListener("pointercancel", ve);
      };
      ce.addEventListener("pointermove", de), ce.addEventListener("pointerup", ve), ce.addEventListener("pointercancel", ve);
    }
    let u = X("ten"), h = Rt({
      res: true,
      com: true,
      ind: true,
      money: true,
      crime: true,
      pollution: true
    });
    const f = le(() => k1(o(u))), v = 240, y = 128;
    function m(ne) {
      const ce = ne.length > 1 ? v / (ne.length - 1) : v;
      return ne.map((Re, ge) => `${(ge * ce).toFixed(1)},${(y - Re * y).toFixed(1)}`).join(" ");
    }
    var k = P1(), x = M(k);
    me(x, "viewBox", "0 0 240 128");
    var b = M(x);
    me(b, "width", v), me(b, "height", y);
    var E = P(b);
    at(E, 16, () => [
      0.25,
      0.5,
      0.75
    ], (ne) => ne, (ne, ce) => {
      var Re = _1();
      me(Re, "x2", v), he(() => {
        me(Re, "y1", y * ce), me(Re, "y2", y * ce);
      }), V(ne, Re);
    });
    var C = P(E);
    at(C, 17, () => o(f), (ne) => ne.info.id, (ne, ce) => {
      var Re = Wn(), ge = gt(Re);
      {
        var _e = (de) => {
          var ve = S1();
          he((Ce) => {
            me(ve, "points", Ce), me(ve, "stroke", o(ce).info.colour);
          }, [
            () => m(o(ce).values)
          ]), V(de, ve);
        };
        Ie(ge, (de) => {
          h[o(ce).info.id] && de(_e);
        });
      }
      V(ne, Re);
    }), S(x);
    var A = P(x, 2);
    let N;
    var T = P(A, 2);
    at(T, 21, () => Object.entries(b1), ([ne, ce]) => ne, (ne, ce) => {
      var Re = le(() => Sp(o(ce), 2));
      let ge = () => o(Re)[0], _e = () => o(Re)[1];
      var de = x1(), ve = M(de);
      zt(ve);
      var Ce = P(ve);
      S(de), he(() => {
        Hn(ve, ge()), Un(ve, o(u) === ge()), ee(Ce, ` ${_e() ?? ""}`);
      }), Z("change", ve, () => I(u, ge(), true)), V(ne, de);
    }), S(T);
    var L = P(T, 2), O = M(L);
    let z;
    var W = P(O, 2);
    {
      var ue = (ne) => {
        var ce = T1(), Re = M(ce);
        S(ce), he((ge) => ee(Re, `${ge ?? ""} of ${fs.length ?? ""} shown`), [
          () => fs.filter((ge) => h[ge.id]).length
        ]), V(ne, ce);
      };
      Ie(W, (ne) => {
        o(i) && ne(ue);
      });
    }
    S(L);
    var ye = P(L, 2);
    {
      var Te = (ne) => {
        var ce = A1();
        at(ce, 21, () => fs, (Re) => Re.id, (Re, ge) => {
          var _e = E1(), de = M(_e);
          zt(de);
          var ve = P(de, 2);
          let Ce;
          var pe = P(ve);
          S(_e), he(() => {
            Un(de, h[o(ge).id]), Ce = Tt(ve, "", Ce, {
              background: o(ge).colour
            }), ee(pe, ` ${o(ge).label ?? ""}`);
          }), Z("change", de, (se) => h[o(ge).id] = se.currentTarget.checked), V(Re, _e);
        }), S(ce), V(ne, ce);
      };
      Ie(ye, (ne) => {
        o(i) || ne(Te);
      });
    }
    S(k), he(() => {
      N = et(A, 1, "split svelte-13wj123", null, N, {
        active: o(n)
      }), me(L, "aria-expanded", !o(i)), me(L, "title", o(i) ? "Show the histories to choose from" : "Fold the histories away"), z = et(O, 1, "chevron svelte-13wj123", null, z, {
        open: !o(i)
      });
    }), Z("pointerdown", A, c), Z("dblclick", A, () => ei("graph", null)), Z("click", L, a), V(t, k), xt();
  }
  tn([
    "pointerdown",
    "dblclick",
    "change",
    "click"
  ]);
  var C1 = te('<button type="button" class="text place svelte-61lacj" title="Go there"> </button>'), R1 = te('<span class="text svelte-61lacj"> </span>'), I1 = te('<li><span class="when svelte-61lacj"> </span> <!></li>'), L1 = te('<ol class="svelte-61lacj"></ol>'), O1 = te('<p class="none svelte-61lacj">No messages yet.</p>'), F1 = te('<div class="messages svelte-61lacj" data-panel-body="messages"><!></div>');
  function D1(t, e) {
    St(e, true);
    const n = le(() => [
      ...K.messageLog
    ].reverse());
    var r = F1(), i = M(r);
    {
      var a = (u) => {
        var h = L1();
        at(h, 23, () => o(n), (f, v) => o(n).length - v, (f, v) => {
          var y = I1();
          let m;
          var k = M(y), x = M(k, true);
          S(k);
          var b = P(k, 2);
          {
            var E = (A) => {
              var N = C1(), T = M(N, true);
              S(N), he((L) => ee(T, L), [
                () => ps(o(v).index)
              ]), Z("click", N, () => K.panMapTo(o(v).x, o(v).y, true)), V(A, N);
            }, C = (A) => {
              var N = R1(), T = M(N, true);
              S(N), he((L) => ee(T, L), [
                () => ps(o(v).index)
              ]), V(A, N);
            };
            Ie(b, (A) => {
              o(v).x >= 0 && o(v).y >= 0 ? A(E) : A(C, -1);
            });
          }
          S(y), he((A) => {
            m = et(y, 1, "svelte-61lacj", null, m, {
              important: o(v).important
            }), ee(x, A);
          }, [
            () => Gl(o(v).month, o(v).year)
          ]), V(f, y);
        }), S(h), V(u, h);
      }, c = (u) => {
        var h = O1();
        V(u, h);
      };
      Ie(i, (u) => {
        o(n).length ? u(a) : u(c, -1);
      });
    }
    S(r), V(t, r), xt();
  }
  tn([
    "click"
  ]);
  const N1 = "" + new URL("../assets/tilessm.CqZprp4v.png", import.meta.url).href;
  var U1 = te("<option> </option>"), B1 = te('<span class="swatch svelte-6tafd5" title="Falling"></span>'), $1 = te('<span class="swatch svelte-6tafd5" title="More of it, more of these pixels"></span> <!>', 1), W1 = te('<div data-panel-body="map" class="map-panel svelte-6tafd5"><label class="choose svelte-6tafd5"><span>Overlay:</span> <button type="button" class="pie-button svelte-6tafd5" title="Choose an overlay from a pie menu" aria-label="Choose an overlay from a pie menu">\u{1F967}</button> <select class="svelte-6tafd5"><option>None</option><!></select> <!></label> <div class="map svelte-6tafd5" role="img" aria-label="The whole city; press or drag to move the map there"><canvas></canvas> <canvas class="over svelte-6tafd5"></canvas></div></div> <!>', 1);
  function z1(t, e) {
    St(e, true);
    const n = oi({
      count: 10,
      first: 0,
      clockwise: true,
      label: "Overlay",
      note: `Point to see one on the map,
let go to keep it`
    }, [
      ...uo.slice(0, 5).map((Y) => ({
        label: Y.label,
        about: Y.about,
        action: `overlay:${Y.id}`
      })),
      {
        label: "None",
        about: "Just the city",
        action: "overlay:"
      },
      ...uo.slice(5).map((Y) => ({
        label: Y.label,
        about: Y.about,
        action: `overlay:${Y.id}`
      }))
    ]);
    let r = X(null);
    ht(() => {
      if (o(r)) return Mo();
    });
    let i = X(true), a = "";
    function c(Y) {
      ko(Y), rs(typeof (Y == null ? void 0 : Y.action) == "string" ? Y.action.replace(/^overlay:/, "") : a);
    }
    function u(Y) {
      a = sr.id, Y.preventDefault(), Y.currentTarget.setPointerCapture(Y.pointerId), I(i, true), I(r, {
        x: Y.clientX,
        y: Y.clientY
      }, true);
    }
    function h(Y) {
      if (Y.key !== "Enter" && Y.key !== " ") return;
      Y.preventDefault();
      const ke = Y.currentTarget.getBoundingClientRect();
      a = sr.id, I(i, false), I(r, {
        x: ke.left + ke.width / 2,
        y: ke.top + ke.height / 2
      }, true);
    }
    function f(Y, ke) {
      I(r, null), _o(), typeof (ke == null ? void 0 : ke.action) == "string" && rs(ke.action.replace(/^overlay:/, ""));
    }
    function v() {
      I(r, null), rs(a), So();
    }
    const y = 3, m = 1023, k = 250, x = 100;
    let b = X(null), E = X(null), C = X(null), A = X(120), N = X(100), T = X(Rt({
      left: 0,
      top: 0,
      width: 0,
      height: 0
    }));
    const L = le(() => Xo(sr.id));
    let O = null, z = 0, W = null;
    async function ue() {
      const Y = new Image();
      Y.src = N1, await Y.decode();
      const ke = document.createElement("canvas");
      ke.width = Y.width, ke.height = Y.height;
      const ze = ke.getContext("2d");
      ze.drawImage(Y, 0, 0);
      const Ve = new Uint32Array(ze.getImageData(0, 0, Y.width, Y.height).data.buffer);
      z = Math.floor(Y.height / y), O = new Uint32Array(z * y * y);
      for (let ct = 0; ct < z; ct++) for (let pt = 0; pt < y; pt++) for (let Me = 0; Me < y; Me++) O[ct * 9 + pt * y + Me] = Ve[(ct * y + pt) * Y.width + Me];
    }
    function ye() {
      const Y = K.memory.mapU16, ke = K.memory.bounds();
      if (!Y || !ke || !O || !o(E)) return;
      (ke.w !== o(A) || ke.h !== o(N)) && (I(A, ke.w, true), I(N, ke.h, true));
      const ze = o(A) * y, Ve = o(N) * y;
      (!W || W.width !== ze || W.height !== Ve) && (W = new ImageData(ze, Ve));
      const ct = new Uint32Array(W.data.buffer);
      for (let pt = 0; pt < o(A); pt++) for (let Me = 0; Me < o(N); Me++) {
        let we = Y[pt * o(N) + Me] & m;
        we >= z && (we = 0);
        const it = we * 9, Xt = Me * y * ze + pt * y;
        for (let mt = 0; mt < y; mt++) for (let Kt = 0; Kt < y; Kt++) ct[Xt + mt * ze + Kt] = O[it + mt * y + Kt];
      }
      (o(E).width !== ze || o(E).height !== Ve) && (o(E).width = ze, o(E).height = Ve, Te()), o(E).getContext("2d").putImageData(W, 0, 0);
    }
    function Te() {
      if (!o(b) || !o(E) || !o(C) || !o(E).width) return;
      const Y = o(b).getBoundingClientRect(), ke = Math.min(Y.width / o(E).width, Y.height / o(E).height), ze = o(E).width * ke, Ve = o(E).height * ke;
      I(T, {
        left: (Y.width - ze) / 2,
        top: (Y.height - Ve) / 2,
        width: ze,
        height: Ve
      }, true), I(Ce, ke < 1);
      const ct = window.devicePixelRatio || 1, pt = Math.max(1, Math.round(ze * ct)), Me = Math.max(1, Math.round(Ve * ct));
      (o(C).width !== pt || o(C).height !== Me) && (o(C).width = pt, o(C).height = Me), ve();
    }
    let ne = null, ce = null, Re = null, ge = 2654435769;
    function _e() {
      return ge ^= ge << 13, ge ^= ge >>> 17, ge ^= ge << 5, (ge >>> 0) / 4294967296;
    }
    function de() {
      var _a2;
      const Y = (_a2 = K.simulator) == null ? void 0 : _a2.micropolis;
      if (!o(L) || !(Y == null ? void 0 : Y.getDataMap)) {
        ne = null;
        return;
      }
      const ke = Y.getDataMap(o(L).which);
      (ke == null ? void 0 : ke.data) && (ce = {
        data: [],
        blockSize: ke.blockSize,
        width: ke.width,
        height: ke.height
      }, ne = E0(o(L), ke));
    }
    function ve() {
      if (!o(C) || !o(C).width) return;
      const Y = o(C).getContext("2d"), ke = o(C).width, ze = o(C).height;
      if (Y.clearRect(0, 0, ke, ze), o(L) && ne && ce) {
        (!Re || Re.width !== ke || Re.height !== ze) && (Re = new ImageData(ke, ze));
        const Xt = new Uint32Array(Re.data.buffer);
        Xt.fill(0);
        const mt = Pu(o(L).color), Kt = Pu(o(L).negative ?? o(L).color), Ht = ce.blockSize, jt = ce.height, Je = o(A) / ke, nn = o(N) / ze;
        for (let yn = 0; yn < ze; yn++) {
          const un = Math.floor((yn + 0.5) * nn / Ht), pn = yn * ke;
          for (let Zt = 0; Zt < ke; Zt++) {
            const Sn = Math.floor((Zt + 0.5) * Je / Ht), bn = ne[Sn * jt + un];
            bn !== 0 && _e() < Math.abs(bn) * A0 && (Xt[pn + Zt] = bn > 0 ? mt : Kt);
          }
        }
        Y.putImageData(Re, 0, 0);
      }
      const Ve = K.mapView;
      if (Ve.w <= 0) return;
      const ct = ke / o(A), pt = ze / o(N), Me = window.devicePixelRatio || 1, we = (Ve.x - Ve.w / 2) * ct, it = (Ve.y - Ve.h / 2) * pt;
      Y.lineWidth = 2 * Me, Y.strokeStyle = "rgba(0, 0, 0, 0.7)", Y.strokeRect(we + Me, it + Me, Ve.w * ct, Ve.h * pt), Y.lineWidth = 1.5 * Me, Y.strokeStyle = "#ffffff", Y.strokeRect(we, it, Ve.w * ct, Ve.h * pt);
    }
    ht(() => {
      K.mapView, ve();
    }), ht(() => {
      K.mapRevision, ye(), de();
    }), ht(() => {
      sr.id, de(), ve();
    });
    let Ce = X(false);
    ht(() => {
      const Y = K.quake;
      if (!(!Y.strength || !o(b))) return Hl(o(b), Y.strength, Y.at);
    }), Hr(() => {
      const Y = new ResizeObserver(Te);
      o(b) && Y.observe(o(b));
      let ke = 0, ze = 0;
      return ue().then(() => {
        ye(), de(), Te(), ke = window.setInterval(() => {
          ye(), de();
        }, k), ze = window.setInterval(() => {
          o(L) && ve();
        }, x);
      }), () => {
        clearInterval(ke), clearInterval(ze), Y.disconnect();
      };
    });
    function pe(Y) {
      if (!o(b) || o(T).width <= 0) return null;
      const ke = o(b).getBoundingClientRect(), ze = (Y.clientX - ke.left - o(T).left) / o(T).width * o(A), Ve = (Y.clientY - ke.top - o(T).top) / o(T).height * o(N);
      return [
        Math.max(0, Math.min(o(A), ze)),
        Math.max(0, Math.min(o(N), Ve))
      ];
    }
    function se(Y) {
      Y.preventDefault();
      const ke = Math.exp(-Y.deltaY * (Y.deltaMode === 1 ? 0.05 : 15e-4)), ze = Math.max(0.8, Math.min(1.25, ke));
      Wt.dispatch(ze > 1 ? "view.zoom-in" : "view.zoom-out", {
        source: "panel",
        args: {
          factor: ze
        }
      });
    }
    let q = false;
    function be(Y) {
      const ke = pe(Y);
      ke && K.panMapTo(ke[0], ke[1]);
    }
    function Pe(Y) {
      var _a2;
      Y.button === 0 && (q = true, (_a2 = o(b)) == null ? void 0 : _a2.setPointerCapture(Y.pointerId), be(Y));
    }
    function Se(Y) {
      q && be(Y);
    }
    function H(Y) {
      var _a2;
      q = false, (_a2 = o(b)) == null ? void 0 : _a2.releasePointerCapture(Y.pointerId);
    }
    var Ee = W1(), $e = gt(Ee), Ke = M($e), Q = P(M(Ke), 2), U = P(Q, 2), J = M(U);
    J.value = J.__value = "";
    var re = P(J);
    at(re, 17, () => uo, (Y) => Y.id, (Y, ke) => {
      var ze = U1(), Ve = M(ze, true);
      S(ze);
      var ct = {};
      he(() => {
        ee(Ve, o(ke).label), ct !== (ct = o(ke).id) && (ze.value = (ze.__value = o(ke).id) ?? "");
      }), V(Y, ze);
    }), S(U);
    var Oe;
    Oo(U);
    var Le = P(U, 2);
    {
      var lt = (Y) => {
        var ke = $1(), ze = gt(ke);
        let Ve;
        var ct = P(ze, 2);
        {
          var pt = (Me) => {
            var we = B1();
            let it;
            he(() => it = Tt(we, "", it, {
              background: o(L).negative
            })), V(Me, we);
          };
          Ie(ct, (Me) => {
            o(L).negative && Me(pt);
          });
        }
        he(() => Ve = Tt(ze, "", Ve, {
          background: o(L).color
        })), V(Y, ke);
      };
      Ie(Le, (Y) => {
        o(L) && Y(lt);
      });
    }
    S(Ke);
    var G = P(Ke, 2);
    let ae;
    var j = M(G);
    let De;
    an(j, (Y) => I(E, Y), () => o(E));
    var We = P(j, 2);
    let He;
    an(We, (Y) => I(C, Y), () => o(C)), S(G), an(G, (Y) => I(b, Y), () => o(b)), S($e);
    var nt = P($e, 2);
    {
      var rt = (Y) => {
        {
          let ke = le(() => Co && o(i));
          Po(Y, {
            get pie() {
              return n;
            },
            get at() {
              return o(r);
            },
            get pressed() {
              return o(i);
            },
            get lock() {
              return o(ke);
            },
            onchoose: f,
            oncancel: v,
            onhighlight: (ze, Ve) => c(Ve)
          });
        }
      };
      Ie(nt, (Y) => {
        o(r) && Y(rt);
      });
    }
    he(() => {
      Oe !== (Oe = sr.id) && (U.value = (U.__value = sr.id) ?? "", ks(U, sr.id)), ae = Tt(G, "", ae, {
        "aspect-ratio": `${o(A) ?? ""} / ${o(N) ?? ""}`
      }), De = et(j, 1, "city svelte-6tafd5", null, De, {
        shrunk: o(Ce)
      }), He = Tt(We, "", He, {
        left: `${o(T).left ?? ""}px`,
        top: `${o(T).top ?? ""}px`,
        width: `${o(T).width ?? ""}px`,
        height: `${o(T).height ?? ""}px`
      });
    }), Z("pointerdown", Q, u), Z("contextmenu", Q, (Y) => Y.preventDefault()), Z("keydown", Q, h), Z("change", U, (Y) => rs(Y.currentTarget.value)), Z("pointerdown", G, Pe), Z("pointermove", G, Se), Z("pointerup", G, H), En("pointercancel", G, H), En("wheel", G, se), V(t, Ee), xt();
  }
  tn([
    "pointerdown",
    "contextmenu",
    "keydown",
    "change",
    "pointermove",
    "pointerup"
  ]);
  var H1 = te('<div class="sprite-smoke svelte-1mg280h"></div>'), q1 = te('<div class="sprite-sheet svelte-1mg280h"></div>');
  function Df(t, e) {
    St(e, true);
    const n = le(() => Nv(e.viewport, e.instance)), r = le(() => No(e.instance.packId, e.instance.manifestId)), i = le(() => {
      var _a2, _b2;
      return ((_a2 = o(r)) == null ? void 0 : _a2.frames.find((f) => f.index === e.instance.frame)) ?? ((_b2 = o(r)) == null ? void 0 : _b2.frames[0]);
    }), a = le(() => e.instance.manifestId === zl);
    var c = Wn(), u = gt(c);
    {
      var h = (f) => {
        var v = Wn(), y = gt(v);
        {
          var m = (x) => {
            var b = H1();
            let E;
            he(() => E = Tt(b, "", E, {
              left: `${o(n).bounds.x + o(n).bounds.w * 0.25}px`,
              top: `${o(n).bounds.y + o(n).bounds.h * 0.25}px`,
              width: `${o(n).bounds.w * 0.5}px`,
              height: `${o(n).bounds.h * 0.5}px`,
              "background-color": e.instance.tint ?? "#ffffff",
              opacity: e.instance.opacity ?? 0.7,
              "z-index": e.instance.zIndex ?? 50
            })), V(x, b);
          }, k = (x) => {
            var b = q1();
            let E;
            he(() => {
              var _a2, _b2;
              return E = Tt(b, "", E, {
                left: `${o(n).bounds.x ?? ""}px`,
                top: `${o(n).bounds.y ?? ""}px`,
                width: `${o(n).bounds.w ?? ""}px`,
                height: `${o(n).bounds.h ?? ""}px`,
                "background-image": `url(${o(r).sheetUrl ?? ""})`,
                "background-position": `-${(((_a2 = o(i)) == null ? void 0 : _a2.atlas.x) ?? 0) * (o(n).bounds.w / o(r).frameWidth)}px -${(((_b2 = o(i)) == null ? void 0 : _b2.atlas.y) ?? 0) * (o(n).bounds.h / o(r).frameHeight)}px`,
                "background-size": `${(o(r).frames.length > 0 ? (o(r).frames[o(r).frames.length - 1].atlas.x + o(r).frameWidth) * (o(n).bounds.w / o(r).frameWidth) : o(n).bounds.w) ?? ""}px ${o(n).bounds.h ?? ""}px`,
                opacity: e.instance.opacity ?? 1,
                "z-index": e.instance.zIndex ?? 10,
                transform: e.instance.heading != null ? `rotate(${e.instance.heading}rad)` : void 0,
                "transform-origin": "center center"
              });
            }), V(x, b);
          };
          Ie(y, (x) => {
            o(a) ? x(m) : x(k, -1);
          });
        }
        V(f, v);
      };
      Ie(u, (f) => {
        o(n) && o(r) && f(h);
      });
    }
    V(t, c), xt();
  }
  var V1 = te('<div class="head svelte-1qhr7s7"><button type="button" class="step svelte-1qhr7s7" title="Earlier notice">\u2039</button> <span class="count svelte-1qhr7s7"> </span> <button type="button" class="step svelte-1qhr7s7" title="Later notice">\u203A</button> <span class="when svelte-1qhr7s7"> </span></div> <p class="text svelte-1qhr7s7"> </p>', 1), Y1 = te('<p class="none">No notices yet. Disasters and other news show here, with a view of the place.</p>'), j1 = te('<div class="sprites svelte-1qhr7s7" aria-hidden="true"></div>'), G1 = te('<span class="follow svelte-1qhr7s7"> </span>'), X1 = te('<div data-panel-body="notice" class="notice svelte-1qhr7s7"><!> <div><canvas aria-label="A live view of the place; press to take the map there" class="svelte-1qhr7s7"></canvas> <!> <!></div></div>');
  function K1(t, e) {
    St(e, true);
    const n = 16, r = 0, i = {
      23: r,
      42: 9,
      20: 18,
      21: 30,
      22: 30,
      41: 30
    }, a = 24, c = le(() => Gn.current), u = le(() => Gn.list.length), h = le(() => Gn.index), f = le(() => o(c) !== null && o(c).x >= 0 && o(c).y >= 0), v = le(() => o(c) ? G0(o(c)) : null), y = le(() => o(v) === Li.monster ? "the monster" : o(v) === Li.tornado ? "the tornado" : o(v) === Li.helicopter ? "the helicopter" : null);
    let m = X(null), k = X(null), x = null, b = a, E = X(false);
    ht(() => {
      const q = o(c) ? i[o(c).index] ?? a : a;
      I(E, q === r), o(E) || (b = q), O(), z();
    });
    let C = {
      x: 0,
      y: 0
    }, A = X(false), N = X(null);
    const T = le(() => o(N) ? ms() : []);
    function L() {
      if (o(v) === null) return null;
      const q = ms().find((H) => H.id.startsWith(`engine-${o(v)}-`));
      if (!q) return null;
      const be = No(q.packId, q.manifestId), Pe = (be == null ? void 0 : be.frameWidth) ?? 0, Se = (be == null ? void 0 : be.frameHeight) ?? 0;
      return [
        (q.worldX - (q.xHot ?? 0) + Pe / 2) / n,
        (q.worldY - (q.yHot ?? 0) + Se / 2) / n
      ];
    }
    function O() {
      var _a2;
      if (!x || !o(k)) return;
      const q = o(k).getBoundingClientRect();
      if (q.width <= 0 || q.height <= 0) return;
      const be = window.devicePixelRatio || 1;
      if (o(E)) {
        const H = (_a2 = K.simulator) == null ? void 0 : _a2.micropolisengine, Ee = (H == null ? void 0 : H.WORLD_W) ?? 120, $e = (H == null ? void 0 : H.WORLD_H) ?? 100;
        b = Math.min(q.width / Ee, q.height / $e);
      }
      const Pe = Math.round(q.width * be), Se = Math.round(q.height * be);
      (o(k).width !== Pe || o(k).height !== Se) && (o(k).width = Pe, o(k).height = Se), x.setScreenSize(q.width, q.height, be, false), x.zoomTo(b * be / (x.atlasTileWidth * 4)), Or(x, false);
    }
    function z() {
      const q = K.simulator;
      if (!x || !q || !o(f) || !o(c) || !q.syncMapViews()) return;
      x.mapData = q.mapData, x.mopData = q.mopData;
      const be = L();
      I(A, be !== null);
      const Pe = q.micropolisengine;
      C = be ? {
        x: be[0],
        y: be[1]
      } : o(E) && Pe ? {
        x: Pe.WORLD_W / 2,
        y: Pe.WORLD_H / 2
      } : {
        x: o(c).x + 0.5,
        y: o(c).y + 0.5
      }, x.panTo(C.x, C.y), x.render();
      const Se = o(k).getBoundingClientRect(), H = b / n, Ee = C.x * n, $e = C.y * n;
      I(N, {
        zoom: H,
        tileWidth: 1,
        tileHeight: 1,
        worldPixelToScreen: ([Ke, Q]) => [
          (Ke - Ee) * H + Se.width / 2,
          (Q - $e) * H + Se.height / 2
        ]
      }, true);
    }
    let W = Gn.list.length;
    ht(() => {
      const q = Gn.list;
      q.length > W && q.slice(W).some(X0) ? Gn.newest() : q.length > W && Gn.following && Gn.hold(W - 1), W = q.length;
    }), ht(() => {
      const q = K.quake;
      if (!(!q.strength || !o(m))) return Hl(o(m), q.strength, q.at);
    }), Hr(() => {
      let q = 0, be = 0, Pe = false;
      const Se = new ResizeObserver(() => {
        O(), z();
      });
      o(m) && Se.observe(o(m));
      let H = false;
      async function Ee() {
        const Ke = K.simulator, Q = Ke == null ? void 0 : Ke.micropolisengine;
        if (!o(k) || !Ke || !Q || !Ke.syncMapViews()) return;
        H = true;
        const U = Zu(o(k), {
          prefer: [
            "canvas"
          ]
        });
        U && (await U.renderer.initialize(o(k), U.context, Ke.mapData, Ke.mopData, Q.WORLD_W, Q.WORLD_H, n, n, [
          Td
        ]), !Pe && (x = U.renderer, O()));
      }
      const $e = (Ke) => {
        !x && !H && Ee(), x && Ke - be > 50 && (be = Ke, z()), q = requestAnimationFrame($e);
      };
      return q = requestAnimationFrame($e), () => {
        Pe = true, cancelAnimationFrame(q), Se.disconnect();
      };
    });
    function ue() {
      K.panMapTo(C.x, C.y, true);
    }
    function ye(q) {
      q.preventDefault(), I(E, false), b = Math.max(2, Math.min(64, b * (q.deltaY > 0 ? 0.9 : 1.1))), O(), z();
    }
    var Te = X1(), ne = M(Te);
    {
      var ce = (q) => {
        var be = V1(), Pe = gt(be), Se = M(Pe), H = P(Se, 2), Ee = M(H);
        S(H);
        var $e = P(H, 2), Ke = P($e, 2), Q = M(Ke, true);
        S(Ke), S(Pe);
        var U = P(Pe, 2), J = M(U, true);
        S(U), he((re, Oe) => {
          Se.disabled = o(h) <= 0, ee(Ee, `${o(h) + 1} of ${o(u) ?? ""}`), $e.disabled = o(h) >= o(u) - 1, ee(Q, re), ee(J, Oe);
        }, [
          () => Gl(o(c).month, o(c).year),
          () => ps(o(c).index)
        ]), Z("click", Se, () => Gn.previous()), Z("click", $e, () => Gn.next()), V(q, be);
      }, Re = (q) => {
        var be = Y1();
        V(q, be);
      };
      Ie(ne, (q) => {
        o(c) ? q(ce) : q(Re, -1);
      });
    }
    var ge = P(ne, 2);
    let _e;
    var de = M(ge);
    an(de, (q) => I(k, q), () => o(k));
    var ve = P(de, 2);
    {
      var Ce = (q) => {
        var be = j1();
        at(be, 21, () => o(T), (Pe) => Pe.id, (Pe, Se) => {
          Df(Pe, {
            get instance() {
              return o(Se);
            },
            get viewport() {
              return o(N);
            }
          });
        }), S(be), V(q, be);
      };
      Ie(ve, (q) => {
        o(N) && q(Ce);
      });
    }
    var pe = P(ve, 2);
    {
      var se = (q) => {
        var be = G1(), Pe = M(be, true);
        S(be), he((Se) => ee(Pe, Se), [
          () => o(A) ? `Following ${o(y)}` : `${o(y)[0].toUpperCase()}${o(y).slice(1)} is gone`
        ]), V(q, be);
      };
      Ie(pe, (q) => {
        o(y) && q(se);
      });
    }
    S(ge), an(ge, (q) => I(m, q), () => o(m)), S(Te), he(() => _e = et(ge, 1, "view svelte-1qhr7s7", null, _e, {
      hidden: !o(f)
    })), Z("pointerdown", de, ue), En("wheel", de, ye), V(t, Te), xt();
  }
  tn([
    "click",
    "pointerdown"
  ]);
  var J1 = te("<option> </option>"), Z1 = te('<select class="voice svelte-gb7ov"><option> </option><!></select>');
  function Q1(t, e) {
    St(e, true);
    let n = Ct(e, "sample", 3, ""), r = Ct(e, "yours", 3, false);
    Hr(qr);
    function i(h) {
      r() ? zm(h) : Bm(h), speechSynthesis.cancel();
      const f = n() || (r() ? "This is how you will sound." : "This is how the Machine Room will sound.");
      speechSynthesis.speak(r() ? qm(f) : gs(f));
    }
    var a = Wn(), c = gt(a);
    {
      var u = (h) => {
        var f = Z1(), v = M(f), y = M(v);
        S(v), v.value = v.__value = "";
        var m = P(v);
        at(m, 17, () => Et.voices, (x) => x.voiceURI, (x, b) => {
          var E = J1(), C = M(E);
          S(E);
          var A = {};
          he(() => {
            ee(C, `${o(b).name ?? ""}${o(b).localService ? "" : " (online)"}`), A !== (A = o(b).name) && (E.value = (E.__value = o(b).name) ?? "");
          }), V(x, E);
        }), S(f);
        var k;
        Oo(f), he((x) => {
          me(f, "aria-label", r() ? "Your voice" : "Voice"), me(f, "title", r() ? "The voice that says what you type, when the machine reads aloud" : "The voice the Machine Room speaks with, on every page"), ee(y, `Default (${x ?? ""})`), k !== (k = r() ? Et.you : Et.name) && (f.value = (f.__value = r() ? Et.you : Et.name) ?? "", ks(f, r() ? Et.you : Et.name));
        }, [
          () => r() ? Wm() : $m()
        ]), Z("change", f, (x) => i(x.currentTarget.value)), V(h, f);
      };
      Ie(c, (h) => {
        Et.voices.length && h(u);
      });
    }
    V(t, a), xt();
  }
  tn([
    "change"
  ]);
  var ek = te('<label class="svelte-1vahjyp"> <input type="range" class="svelte-1vahjyp"/> <output class="svelte-1vahjyp"> </output></label>'), tk = te('<span class="tone svelte-1vahjyp" role="group" aria-label="Volume, speed and pitch"></span>');
  function nk(t, e) {
    St(e, false), Hr(qr);
    const n = Object.keys(ii);
    function r() {
      const a = speechSynthesis.speaking || speechSynthesis.pending;
      a && speechSynthesis.cancel();
      const c = () => speechSynthesis.speak(gs("This is how the Machine Room will sound."));
      a ? setTimeout(c, 30) : c();
    }
    Hu();
    var i = tk();
    at(i, 5, () => n, (a) => a, (a, c) => {
      const u = xp(() => ii[o(c)]);
      var h = ek(), f = M(h), v = P(f);
      zt(v);
      var y = P(v, 2), m = M(y, true);
      S(y), S(h), he((k) => {
        me(h, "title", `${o(u).label ?? ""} of every voice, ${o(u).min ?? ""} to ${o(u).max ?? ""}; ${o(u).normal ?? ""} is normal. Double-click to set it back.`), ee(f, `${o(u).label ?? ""} `), me(v, "min", o(u).min), me(v, "max", o(u).max), me(v, "step", o(u).step), Hn(v, Et[o(c)]), ee(m, k);
      }, [
        () => Et[o(c)].toFixed(2)
      ]), Z("input", v, (k) => Hc(o(c), Number(k.currentTarget.value))), Z("change", v, r), Z("dblclick", v, () => {
        Hc(o(c), o(u).normal), r();
      }), V(a, h);
    }), S(i), V(t, i), xt();
  }
  tn([
    "input",
    "change",
    "dblclick"
  ]);
  var rk = te('<span class="status svelte-2nsgm5"> </span>'), ik = te(`<div class="sound-settings" data-part="sound-settings" data-panel-body="sound" role="group" aria-label="Sound and speech"><section class="group"><h3 class="group-title">Effects</h3> <div class="indent stack svelte-2nsgm5"><label class="check svelte-2nsgm5"><input type="checkbox"/> Play sound effects</label> <label title="Polite Canadian sorrow: off, a refusal is a quiet boop instead"><input type="checkbox"/> Say "Sorry" when a tool can't</label> <label><span>Volume:</span> <input type="range" min="0" max="1" step="0.05" class="svelte-2nsgm5"/></label></div></section> <section class="group"><h3 class="group-title">Speech</h3> <div class="indent stack svelte-2nsgm5"><label class="check svelte-2nsgm5"><input type="checkbox"/> Speak names of tools and pie items</label> <label><span>Disabled items:</span> <input type="range" min="0" max="1" step="0.05" title="How loud the names of items you cannot choose are" class="svelte-2nsgm5"/></label> <fieldset class="source svelte-2nsgm5"><legend class="svelte-2nsgm5">Spoken with:</legend> <label class="check indent svelte-2nsgm5"><input type="radio" name="speech-source" value="custom"/> Recordings, else the synthesizer</label> <label class="check indent svelte-2nsgm5"><input type="radio" name="speech-source" value="synth"/> The synthesizer only</label></fieldset> <div class="try indent svelte-2nsgm5"><button type="button">Try it</button> <!></div></div></section> <section class="group"><h3 class="group-title">Voice</h3> <div class="indent stack voice svelte-2nsgm5"><!> <!></div></section></div>`);
  function sk(t, e) {
    St(e, false), Hu();
    var n = ik(), r = M(n), i = P(M(r), 2), a = M(i), c = M(a);
    zt(c), vn(), S(a);
    var u = P(a, 2);
    let h;
    var f = M(u);
    zt(f), vn(), S(u);
    var v = P(u, 2);
    let y;
    var m = P(M(v), 2);
    zt(m), S(v), S(i), S(r);
    var k = P(r, 2), x = P(M(k), 2), b = M(x), E = M(b);
    zt(E), vn(), S(b);
    var C = P(b, 2);
    let A;
    var N = P(M(C), 2);
    zt(N), S(C);
    var T = P(C, 2), L = P(M(T), 2), O = M(L);
    zt(O), vn(), S(L);
    var z = P(L, 2), W = M(z);
    zt(W), vn(), S(z), S(T);
    var ue = P(T, 2), ye = M(ue), Te = P(ye, 2);
    {
      var ne = (de) => {
        var ve = rk(), Ce = M(ve, true);
        S(ve), he(() => ee(Ce, pr.last)), V(de, ve);
      };
      Ie(Te, (de) => {
        pr.last && de(ne);
      });
    }
    S(ue), S(x), S(k);
    var ce = P(k, 2), Re = P(M(ce), 2), ge = M(Re);
    Q1(ge, {
      sample: "Residential"
    });
    var _e = P(ge, 2);
    nk(_e, {}), S(Re), S(ce), S(n), he(() => {
      Un(c, $t.effects), h = et(u, 1, "check svelte-2nsgm5", null, h, {
        off: !$t.effects
      }), Un(f, $t.sorry), f.disabled = !$t.effects, y = et(v, 1, "slider svelte-2nsgm5", null, y, {
        off: !$t.effects
      }), Hn(m, $t.volume), m.disabled = !$t.effects, Un(E, $t.speech), A = et(C, 1, "slider svelte-2nsgm5", null, A, {
        off: !$t.speech
      }), Hn(N, $t.disabledVolume), N.disabled = !$t.speech, T.disabled = !$t.speech, Un(O, $t.speechSource === "custom"), Un(W, $t.speechSource === "synth"), ye.disabled = !$t.speech;
    }), Z("change", c, (de) => Gr({
      effects: de.currentTarget.checked
    })), Z("change", f, (de) => Gr({
      sorry: de.currentTarget.checked
    })), Z("input", m, (de) => Gr({
      volume: Number(de.currentTarget.value)
    })), Z("change", E, (de) => Gr({
      speech: de.currentTarget.checked
    })), Z("input", N, (de) => Gr({
      disabledVolume: Number(de.currentTarget.value)
    })), Z("change", O, () => Gr({
      speechSource: "custom"
    })), Z("change", W, () => Gr({
      speechSource: "synth"
    })), Z("click", ye, function(...de) {
      rg == null ? void 0 : rg.apply(this, de);
    }), V(t, n), xt();
  }
  tn([
    "change",
    "input",
    "click"
  ]);
  var ok = te('<li class="svelte-3b2j92"><a target="_blank" rel="noopener" class="svelte-3b2j92"> </a> <span class="svelte-3b2j92"> </span></li>'), ak = te('<section class="svelte-3b2j92"><h3 class="svelte-3b2j92"> </h3> <p class="for svelte-3b2j92"> </p> <ul class="svelte-3b2j92"></ul></section>'), lk = te(`<div class="about svelte-3b2j92"><p class="lead svelte-3b2j92">Micropolis is SimCity's own simulator. Will Wright designed SimCity at Maxis in 1989; Electronic Arts released its code under the GPL in 2008,
		as Micropolis, for the One Laptop per Child project. Don Hopkins made this web edition: the engine compiled to WebAssembly, with pie menus,
		panels and speech.</p> <p class="credits svelte-3b2j92"><b>Simulation:</b> Will Wright. <b>Unix version, interface, multi-player:</b> Don Hopkins. <b>Code cleanup and documentation:</b> Albert Hofkamp. <b>Graphic and multi-player game design:</b> Tom Tjon a Loi. <b>Motherboard tiles:</b> Corey Jackson. <a href="/manual/credits.html" target="_blank" rel="noopener" class="svelte-3b2j92">Everyone else</a>.</p> <!> <p class="support svelte-3b2j92">Micropolis is free software. <a href="https://www.patreon.com/DonHopkins" target="_blank" rel="noopener noreferrer" class="svelte-3b2j92">Support its work on Patreon</a>.</p></div>`);
  function ck(t) {
    const e = "https://github.com/SimHacker/MicropolisCore", n = [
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
    var r = lk(), i = P(M(r), 4);
    at(i, 1, () => n, (a) => a.title, (a, c) => {
      var u = ak(), h = M(u), f = M(h, true);
      S(h);
      var v = P(h, 2), y = M(v, true);
      S(v);
      var m = P(v, 2);
      at(m, 5, () => o(c).links, (k) => k.href, (k, x) => {
        var b = ok(), E = M(b), C = M(E, true);
        S(E);
        var A = P(E, 2), N = M(A, true);
        S(A), S(b), he(() => {
          me(E, "href", o(x).href), ee(C, o(x).label), ee(N, o(x).about);
        }), V(k, b);
      }), S(m), S(u), he(() => {
        ee(f, o(c).title), ee(y, o(c).for);
      }), V(a, u);
    }), vn(2), S(r), V(t, r);
  }
  var uk = te('<label class="svelte-176qx86"><input type="radio" name="zap-edges"/> <span> <small class="svelte-176qx86"> </small></span></label>'), dk = te('<div class="controls svelte-176qx86"><label class="slider svelte-176qx86"><span class="name">Flow: added at every tile, every step</span> <output class="svelte-176qx86"> </output> <button type="button" class="dice svelte-176qx86" aria-label="A random flow">\u{1F3B2}</button> <input type="range" step="1" class="svelte-176qx86"/> <span class="ends svelte-176qx86" aria-hidden="true"><span> </span><button type="button" class="svelte-176qx86">0</button><span> </span></span></label> <label class="slider svelte-176qx86"><span class="name">Tile map offset: shifts every tile number</span> <output class="svelte-176qx86"> </output> <button type="button" class="dice svelte-176qx86" aria-label="A random offset">\u{1F3B2}</button> <input type="range" min="0" step="1" class="svelte-176qx86"/></label> <label class="slider svelte-176qx86"><span class="name">Speed: steps each tick</span> <output class="svelte-176qx86"> </output> <span></span> <input type="range" min="1" step="1" class="svelte-176qx86"/></label> <fieldset class="edges svelte-176qx86"><legend>Edges</legend> <!></fieldset></div>'), fk = te('<div><div class="head svelte-176qx86"><button type="button"> </button> <span class="about svelte-176qx86"> </span></div> <!></div>'), hk = te('<button type="button" class="svelte-176qx86"> </button>'), pk = te('<p class="said svelte-176qx86" role="status"> </p>'), mk = te(`<div data-panel-body="egg"><p class="warn svelte-176qx86">Most of these change the city for good. Save it first in the City panel if you want it back.</p> <section class="group"><h3 class="group-title">Zap</h3> <!></section> <section class="group"><h3 class="group-title">Money</h3> <div class="row svelte-176qx86"><button type="button" class="fund svelte-176qx86">FUND</button> <span class="about svelte-176qx86">SimCity's own cheat, typed on its map: $10,000, and one time in four an earthquake to pay for it</span></div> <div class="gifts svelte-176qx86"></div></section> <section class="group"><h3 class="group-title">Mayhem</h3> <div class="row svelte-176qx86"><button type="button" class="svelte-176qx86">All Disasters</button> <span class="about svelte-176qx86">The monster, fire, flood, meltdown, tornado and earthquake, at once</span></div> <div class="row svelte-176qx86"><button type="button">Mega Earthquake</button> <span class="about svelte-176qx86">Rises, pounds and falls, scattering fires as it shakes; at full energy nothing solid is left. Press it again to stop it at once</span></div> <div class="quake svelte-176qx86"><label class="slider svelte-176qx86"><span class="name">Energy: how hard it shakes, and how much falls</span> <output class="svelte-176qx86"> </output> <span></span> <input type="range" min="1" max="10" step="1" class="svelte-176qx86"/></label> <label class="slider svelte-176qx86"><span class="name">Duration</span> <output class="svelte-176qx86"> </output> <span></span> <input type="range" min="3" max="30" step="1" class="svelte-176qx86"/></label></div></section> <!></div>`);
  function gk(t, e) {
    St(e, true);
    const n = (_e) => {
      var de = dk(), ve = M(de), Ce = P(M(ve), 2), pe = M(Ce);
      S(Ce);
      var se = P(Ce, 2);
      Xn(se, (De, We) => Kn == null ? void 0 : Kn(De, We), () => "A random flow");
      var q = P(se, 2);
      zt(q);
      var be = P(q, 2), Pe = M(be), Se = M(Pe);
      S(Pe);
      var H = P(Pe), Ee = P(H), $e = M(Ee);
      S(Ee), S(be), S(ve);
      var Ke = P(ve, 2), Q = P(M(Ke), 2), U = M(Q, true);
      S(Q);
      var J = P(Q, 2);
      Xn(J, (De, We) => Kn == null ? void 0 : Kn(De, We), () => "A random offset");
      var re = P(J, 2);
      zt(re), S(Ke);
      var Oe = P(Ke, 2), Le = P(M(Oe), 2), lt = M(Le, true);
      S(Le);
      var G = P(Le, 4);
      zt(G), S(Oe);
      var ae = P(Oe, 2), j = P(M(ae), 2);
      at(j, 17, () => Ss, (De) => De.id, (De, We) => {
        var He = uk(), nt = M(He);
        zt(nt);
        var rt = P(nt, 2), Y = M(rt, true), ke = P(Y), ze = M(ke, true);
        S(ke), S(rt), S(He), he(() => {
          Un(nt, o(r).edges === o(We).id), ee(Y, o(We).label), ee(ze, o(We).about);
        }), Z("change", nt, () => a("egg.edges", {
          edges: o(We).id
        })), V(De, He);
      }), S(ae), S(de), he(() => {
        ee(pe, `${o(r).flow > 0 ? "+" : ""}${o(r).flow ?? ""}`), me(q, "min", -_i), me(q, "max", _i), Hn(q, o(r).flow), ee(Se, `\u2212${_i}`), ee($e, `+${_i}`), ee(U, o(r).offset), me(re, "max", os - 1), Hn(re, o(r).offset), ee(lt, o(r).steps), me(G, "max", _d), Hn(G, o(r).steps);
      }), Z("click", se, u), Z("input", q, (De) => a("egg.flow", {
        flow: Number(De.currentTarget.value)
      })), Z("click", H, () => a("egg.flow", {
        flow: 0
      })), Z("click", J, h), Z("input", re, (De) => a("egg.offset", {
        offset: Number(De.currentTarget.value)
      })), Z("input", G, (De) => a("egg.steps", {
        steps: Number(De.currentTarget.value)
      })), V(_e, de);
    };
    let r = X(Rt({
      ...vt
    }));
    ht(() => hy((_e) => I(r, _e, true))), ht(() => py(K.simulator));
    let i = X("");
    const a = async (_e, de = {}) => {
      const ve = await Wt.dispatch(_e, {
        source: "panel",
        args: de
      });
      I(i, ve.message ?? "", true);
    }, c = (_e) => a("egg.zap", {
      rule: _e
    }), u = () => a("egg.flow", {
      flow: Math.round((Math.random() * 2 - 1) * (Math.random() < 0.75 ? 4 : 100))
    }), h = () => a("egg.offset", {
      offset: Math.floor(Math.random() * os)
    });
    var f = mk(), v = P(M(f), 2), y = P(M(v), 2);
    at(y, 17, () => kd, (_e) => _e.id, (_e, de) => {
      const ve = le(() => o(r).melting && o(r).rule === o(de).id);
      var Ce = fk(), pe = M(Ce), se = M(pe), q = M(se, true);
      S(se);
      var be = P(se, 2), Pe = M(be, true);
      S(be), S(pe);
      var Se = P(pe, 2);
      {
        var H = (Ee) => {
          n(Ee);
        };
        Ie(Se, (Ee) => {
          o(ve) && Ee(H);
        });
      }
      S(Ce), he(() => {
        et(Ce, 1, hr([
          "rule",
          {
            on: o(ve)
          }
        ]), "svelte-176qx86"), et(se, 1, hr([
          "go",
          {
            stop: o(ve)
          }
        ]), "svelte-176qx86"), me(se, "aria-label", o(ve) ? "Stop the zap and go back to simulating the city" : o(de).label), ee(q, o(ve) ? "Stop" : o(de).label), ee(Pe, o(de).about);
      }), Z("click", se, () => o(ve) ? a("egg.stop") : c(o(de).id)), V(_e, Ce);
    }), S(v);
    var m = P(v, 2), k = P(M(m), 2), x = M(k);
    vn(2), S(k);
    var b = P(k, 2);
    at(b, 20, () => ky, (_e) => _e, (_e, de) => {
      var ve = hk(), Ce = M(ve);
      S(ve), Xn(ve, (pe, se) => Kn == null ? void 0 : Kn(pe, se), () => "No strings attached"), he((pe) => ee(Ce, `+$${pe ?? ""}`), [
        () => de.toLocaleString()
      ]), Z("click", ve, () => a("egg.money", {
        amount: de
      })), V(_e, ve);
    }), S(b), S(m);
    var E = P(m, 2), C = P(M(E), 2), A = M(C);
    vn(2), S(C);
    var N = P(C, 2), T = M(N);
    me(T, "title", "Stopping an earthquake halfway is physically impossible, and that is the joke. Ming the Merciless promises total annihilation, starts it, and calls it off in the middle; a president declares a war won the moment he stops it. Press it again while it shakes and it stops at once, as if nothing had happened, except for everything it broke and set on fire."), vn(2), S(N);
    var L = P(N, 2), O = M(L), z = P(M(O), 2), W = M(z, true);
    S(z);
    var ue = P(z, 4);
    zt(ue), S(O);
    var ye = P(O, 2), Te = P(M(ye), 2), ne = M(Te);
    S(Te);
    var ce = P(Te, 4);
    zt(ce), S(ye), S(L), S(E);
    var Re = P(E, 2);
    {
      var ge = (_e) => {
        var de = pk(), ve = M(de, true);
        S(de), he(() => ee(ve, o(i))), V(_e, de);
      };
      Ie(Re, (_e) => {
        o(i) && _e(ge);
      });
    }
    S(f), he(() => {
      et(T, 1, hr([
        "mega",
        {
          quaking: o(r).quaking
        }
      ]), "svelte-176qx86"), ee(W, o(r).quakeEnergy), Hn(ue, o(r).quakeEnergy), ee(ne, `${o(r).quakeSeconds ?? ""} s`), Hn(ce, o(r).quakeSeconds);
    }), Z("click", x, () => a("egg.fund")), Z("click", A, () => a("egg.all-disasters")), Z("click", T, () => a(o(r).quaking ? "egg.stop-quake" : "egg.mega-quake")), Z("input", ue, (_e) => a("egg.quake-energy", {
      energy: Number(_e.currentTarget.value)
    })), Z("input", ce, (_e) => a("egg.quake-duration", {
      seconds: Number(_e.currentTarget.value)
    })), V(t, f), xt();
  }
  tn([
    "click",
    "input",
    "change"
  ]);
  const Xr = {
    map: {
      id: "map",
      title: "Map",
      about: "The whole city small, with overlays",
      body: z1
    },
    city: {
      id: "city",
      title: "City",
      about: "Save, load, download and start cities",
      body: Y0
    },
    speed: {
      id: "speed",
      title: "Speed",
      about: "How fast time goes, and pause",
      body: c1
    },
    demand: {
      id: "demand",
      title: "Demand",
      about: "What the city wants built next",
      body: Pd
    },
    budget: {
      id: "budget",
      title: "Budget",
      about: "Taxes and what the city spends",
      body: tw
    },
    evaluation: {
      id: "evaluation",
      title: "Evaluation",
      about: `How the city is doing,
and what people think`,
      body: y1
    },
    graph: {
      id: "graph",
      title: "Graphs",
      about: "The city over ten or 120 years",
      body: M1
    },
    notice: {
      id: "notice",
      title: "Notice",
      about: "The latest news, with a live view of it",
      body: K1
    },
    messages: {
      id: "messages",
      title: "Messages",
      about: "Everything the city has said",
      body: D1
    },
    options: {
      id: "options",
      title: "Options",
      about: "The city options, tile set and level",
      body: o1
    },
    disasters: {
      id: "disasters",
      title: "Disasters",
      about: "Make one happen, if you dare",
      body: Z0
    },
    sound: {
      id: "sound",
      title: "Sound",
      about: "Sounds, speech and the voice",
      body: sk
    },
    egg: {
      id: "egg",
      title: "Eggs",
      about: "Hidden things: zaps, money cheats, mayhem",
      body: gk
    },
    about: {
      id: "about",
      title: "About",
      about: "Who made Micropolis, and where to read more",
      body: ck
    }
  };
  var vk = te('<div class="release svelte-f6d2vr" role="status">Release<br/>to<br/> </div>'), yk = te('<button type="button" class="chip svelte-f6d2vr"> </button>'), bk = te('<div role="status"> </div>'), wk = te(`<section><header role="button" tabindex="0" aria-haspopup="menu" title="Press for the panel's pie: up, down, top, bottom, fit, close" class="svelte-f6d2vr"><h2 class="svelte-f6d2vr"> </h2> <button type="button" class="close svelte-f6d2vr" title="Close">\xD7</button></header> <div><!></div> <div class="edge svelte-f6d2vr" role="separator" aria-orientation="horizontal" title="Drag to resize; double-click for its own height"></div></section>`), kk = te('<aside><!> <div role="separator" aria-orientation="vertical" aria-label="Resize panels"></div> <nav aria-label="Panels" data-shake=""><span class="corner svelte-f6d2vr" aria-hidden="true"></span> <button type="button" class="pie-button svelte-f6d2vr" aria-label="Open the panel pie">\u{1F967}</button> <!></nav> <!> <div role="separator" aria-orientation="horizontal" aria-label="Make the panel buttons shorter or taller" title="Click to hide the panel buttons or bring them back; drag to make them shorter or taller"></div> <div><!> <div class="panels-space svelte-f6d2vr" aria-hidden="true">Click here for the menu of panels</div></div></aside>'), _k = te('<div role="separator" aria-orientation="vertical" aria-label="Pull out the panels" title="Pull out the panels"></div> <!> <button type="button" class="toggle svelte-f6d2vr" data-shake=""> </button> <!> <!>', 1);
  function Sk(t, e) {
    St(e, true);
    let n = X(null);
    ht(() => {
      lb() && mr(() => Fi("budget"));
    });
    let r = X(null);
    ht(() => {
      const U = Ao.panel;
      Ao.at, U && za().then(() => {
        var _a2;
        const J = (_a2 = o(n)) == null ? void 0 : _a2.querySelector(`[data-stack-panel="${U}"]`);
        J == null ? void 0 : J.scrollIntoView({
          block: "nearest",
          behavior: "smooth"
        }), J == null ? void 0 : J.animate([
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
        }), I(r, U, true), setTimeout(() => I(r, null), 1200);
      });
    });
    const i = "micropolis-strip-height";
    function a() {
      try {
        const U = Number(localStorage.getItem(i));
        return localStorage.getItem(i) !== null && Number.isFinite(U) && U >= 0 ? U : null;
      } catch {
        return null;
      }
    }
    let c = X(Rt(a())), u = X(null), h = X(false);
    function f(U) {
      I(c, U === null ? null : Math.max(0, Math.round(U)), true);
      try {
        o(c) === null ? localStorage.removeItem(i) : localStorage.setItem(i, String(o(c)));
      } catch {
      }
    }
    let v = X(null);
    function y(U) {
      if (U.button !== 0 || !o(u)) return;
      U.preventDefault();
      const J = U.currentTarget;
      J.setPointerCapture(U.pointerId), I(h, true);
      const re = U.clientY, Oe = o(u).getBoundingClientRect().height, Le = o(u).scrollHeight;
      I(v, o(c) === 0 ? "open" : "close", true);
      let lt = false;
      const G = (j) => {
        if (!lt && Math.abs(j.clientY - re) < 4) return;
        lt = true, I(v, null);
        const De = Oe + (j.clientY - re);
        f(De >= Le ? null : De);
      }, ae = () => {
        o(v) === "close" ? f(0) : o(v) === "open" && f(null), I(v, null), I(h, false), J.removeEventListener("pointermove", G), J.removeEventListener("pointerup", ae), J.removeEventListener("pointercancel", ae);
      };
      J.addEventListener("pointermove", G), J.addEventListener("pointerup", ae), J.addEventListener("pointercancel", ae);
    }
    const m = le(() => o(c) !== null && o(c) < 30);
    let k = X(null);
    ht(() => (lu({
      get: () => {
        var _a2;
        return ((_a2 = o(k)) == null ? void 0 : _a2.scrollTop) ?? 0;
      },
      set: (U) => {
        var _a2;
        return (_a2 = o(k)) == null ? void 0 : _a2.scrollTo({
          top: U,
          behavior: "smooth"
        });
      }
    }), () => lu(null)));
    let x = X(null);
    function b(U) {
      var _a2;
      const J = vl(U, -1) < 0, re = vl(U, 1) < 0, Oe = dt.entries.findIndex((He) => He.panel === U), Le = (He, nt, rt, Y) => ({
        label: He,
        action: nt,
        about: rt ? `${Y}
${rt}` : Y,
        ...rt ? {
          disabled: true
        } : {}
      }), lt = J && `Already at the top;
move a panel above it first`, G = re && `Already at the bottom;
move a panel below it first`, ae = A(U), j = (_a2 = dt.entries[Oe]) == null ? void 0 : _a2.height, De = (He) => j !== void 0 && Math.abs(j - He) <= 2, We = oi({
        count: 4,
        first: 0,
        clockwise: true,
        label: "Size",
        note: "Make this panel bigger or smaller"
      }, [
        Le("Big", "big", De(ae.big) && `Already big;
Small or Own size makes it shorter`, "Taller, to see more of it"),
        Le("Own size", "fit", j === void 0 && `Already its own height;
Big or Small changes it`, "Back to its own height"),
        Le("Small", "small", De(ae.small) && `Already small;
Big or Own size makes it taller`, "Shorter, to make room for others"),
        void 0
      ]);
      return oi({
        count: 8,
        first: 0,
        clockwise: true,
        label: Xr[U].title,
        note: `${Xr[U].about}
Move it, size it, or close it`
      }, [
        Le("Up", "up", lt, "Up past the panel above"),
        Le("Close", "close", false, "Close this panel"),
        {
          label: "Size",
          about: "Big, small, or its own size",
          submenu: We
        },
        void 0,
        Le("Down", "down", G, "Down past the panel below"),
        Le("Bottom", "bottom", G, "To the bottom of the stack"),
        {
          label: "Panels",
          about: "Open or close any panel",
          submenu: o(_e)
        },
        Le("Top", "top", lt, "To the top of the stack")
      ]);
    }
    const E = {};
    function C(U) {
      var _a2;
      return ((_a2 = o(n)) == null ? void 0 : _a2.querySelector(`[data-stack-panel="${U}"] .body`)) ?? null;
    }
    function A(U) {
      const J = C(U), re = dt.entries.find((Le) => Le.panel === U);
      J && (re == null ? void 0 : re.height) === void 0 && (E[U] = J.getBoundingClientRect().height);
      const Oe = E[U] ?? (re == null ? void 0 : re.height) ?? 200;
      return {
        own: Oe,
        big: Math.round(Math.min(Od, Oe * 1.75)),
        small: Math.round(Math.max(Ld + 20, Oe * 0.5))
      };
    }
    function N(U) {
      za().then(() => {
        var _a2, _b2;
        return (_b2 = (_a2 = o(n)) == null ? void 0 : _a2.querySelector(`[data-stack-panel="${U}"]`)) == null ? void 0 : _b2.scrollIntoView({
          block: "nearest",
          behavior: "smooth"
        });
      });
    }
    ht(() => {
      if (o(x)) return Mo();
    });
    function T(U, J) {
      U.button !== 0 && U.button !== 2 || U.target.closest("button") || (U.preventDefault(), U.currentTarget.setPointerCapture(U.pointerId), I(x, {
        id: J,
        pie: b(J),
        at: {
          x: U.clientX,
          y: U.clientY
        },
        pressed: true
      }, true));
    }
    function L(U, J) {
      if (U.key !== "Enter" && U.key !== " " || U.target !== U.currentTarget) return;
      U.preventDefault();
      const re = U.currentTarget.getBoundingClientRect();
      I(x, {
        id: J,
        pie: b(J),
        at: {
          x: re.left + re.width / 2,
          y: re.top + re.height / 2
        },
        pressed: false
      }, true);
    }
    function O(U, J) {
      var _a2;
      const re = (_a2 = o(x)) == null ? void 0 : _a2.id;
      if (I(x, null), !(!re || typeof (J == null ? void 0 : J.action) != "string")) switch (_o(), J.action) {
        case "up":
          ou(re, -1);
          break;
        case "down":
          ou(re, 1);
          break;
        case "top":
          au(re, "top");
          break;
        case "bottom":
          au(re, "bottom");
          break;
        case "fit":
          ei(re, null), N(re);
          break;
        case "big":
          ei(re, A(re).big), N(re);
          break;
        case "small":
          ei(re, A(re).small), N(re);
          break;
        default:
          J.action.startsWith("toggle:") && Pa(J.action.slice(7));
        case "close":
          ys(re, false);
          break;
      }
    }
    function z() {
      I(x, null), So();
    }
    function W(U, J) {
      var _a2;
      const re = U.currentTarget, Oe = (_a2 = re.parentElement) == null ? void 0 : _a2.querySelector(".body");
      if (!Oe) return;
      U.preventDefault(), re.setPointerCapture(U.pointerId);
      const Le = U.clientY, lt = Oe.getBoundingClientRect().height, G = (j) => ei(J, lt + (j.clientY - Le)), ae = () => {
        re.removeEventListener("pointermove", G), re.removeEventListener("pointerup", ae);
      };
      re.addEventListener("pointermove", G), re.addEventListener("pointerup", ae);
    }
    const ue = 60, ye = 6;
    let Te = X(null), ne = X(false);
    function ce(U, J = false) {
      I(ne, true);
      const re = U.currentTarget;
      re.setPointerCapture(U.pointerId);
      const Oe = U.clientX, Le = U.clientY, lt = dt.width, G = lt <= ki && !J;
      I(Te, G ? "close" : null, true);
      let ae = false;
      const j = (We) => {
        if (!ae && Math.abs(We.clientX - Oe) < 4) return;
        ae = true;
        const He = lt + (Oe - We.clientX);
        I(Te, G ? He > ki + ye ? null : "close" : He < ki - ue ? "close" : null, true), Ys(He);
      }, De = () => {
        re.removeEventListener("pointermove", j), re.removeEventListener("pointerup", De), re.removeEventListener("pointercancel", De), o(Te) === "close" && (Ys(lt), so(false)), I(Te, null), I(ne, false), J && !ae && I(ge, {
          at: {
            x: Oe,
            y: Le
          },
          pressed: false
        }, true);
      };
      re.addEventListener("pointermove", j), re.addEventListener("pointerup", De), re.addEventListener("pointercancel", De);
    }
    function Re(U) {
      const J = U.target;
      if (!(J !== U.currentTarget && !J.classList.contains("panels") && !J.closest(".panels-space"))) {
        if (U.preventDefault(), U.button === 2) {
          U.currentTarget.setPointerCapture(U.pointerId), I(ge, {
            at: {
              x: U.clientX,
              y: U.clientY
            },
            pressed: true
          }, true);
          return;
        }
        U.button === 0 && ce(U, true);
      }
    }
    let ge = X(null);
    const _e = le(() => oi({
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
      label: Xr[U.panel].title,
      action: `toggle:${U.panel}`,
      checked: U.open,
      about: `${U.open ? "Close" : "Open"} ${Xr[U.panel].title}
${Xr[U.panel].about}`
    }))));
    function de(U, J) {
      I(ge, null), _o();
      const re = typeof (J == null ? void 0 : J.action) == "string" ? J.action.replace(/^toggle:/, "") : "";
      re && Pa(re);
    }
    function ve() {
      I(ge, null), So();
    }
    ht(() => {
      if (o(ge)) return Mo();
    });
    function Ce(U) {
      if (dt.shown) return;
      I(ne, true);
      const J = U.currentTarget;
      J.setPointerCapture(U.pointerId);
      const re = U.clientX;
      Ys(ki), so(true), I(Te, "open");
      const Oe = (lt) => {
        Ys(Math.max(ki, re - lt.clientX));
      }, Le = () => {
        J.removeEventListener("pointermove", Oe), J.removeEventListener("pointerup", Le), J.removeEventListener("pointercancel", Le), I(Te, null), I(ne, false);
      };
      J.addEventListener("pointermove", Oe), J.addEventListener("pointerup", Le), J.addEventListener("pointercancel", Le);
    }
    var pe = _k(), se = gt(pe);
    let q;
    var be = P(se, 2);
    {
      var Pe = (U) => {
        var J = kk();
        let re, Oe;
        var Le = M(J);
        {
          var lt = (Me) => {
            var we = vk(), it = P(M(we), 4, true);
            S(we), he(() => ee(it, o(Te) === "open" ? "Open" : "Close")), V(Me, we);
          };
          Ie(Le, (Me) => {
            o(Te) && Me(lt);
          });
        }
        var G = P(Le, 2);
        let ae;
        var j = P(G, 2);
        let De, We;
        var He = P(M(j), 2);
        Xn(He, (Me, we) => Kn == null ? void 0 : Kn(Me, we), () => `The panel pie: every panel around the pointer, checked when open. Flick toward one to open or close it.
\u2022 Click a panel's name here to open or close it.
\u2022 Press a panel's title bar for its own pie: move it, size it, close it.
\u2022 Drag this column's edge or empty background to make it wider; drag or click it closed for more map.
\u2022 Click the city's name, money, date or bars at the top to peek at a panel; click again to put it away.
\u2022 Right-click empty space here for this pie anywhere.`);
        var nt = P(He, 2);
        at(nt, 17, () => dt.entries, (Me) => Me.panel, (Me, we) => {
          var it = yk(), Xt = M(it, true);
          S(it), he(() => {
            me(it, "aria-pressed", o(we).open), ee(Xt, Xr[o(we).panel].title);
          }), Z("click", it, () => Pa(o(we).panel)), V(Me, it);
        }), S(j), an(j, (Me) => I(u, Me), () => o(u));
        var rt = P(j, 2);
        {
          var Y = (Me) => {
            var we = bk();
            let it;
            var Xt = M(we);
            S(we), he(() => {
              it = et(we, 1, "strip-release svelte-f6d2vr", null, it, {
                opening: o(v) === "open"
              }), ee(Xt, `Release to ${o(v) === "open" ? "Open" : "Close"}`);
            }), V(Me, we);
          };
          Ie(rt, (Me) => {
            o(v) && Me(Y);
          });
        }
        var ke = P(rt, 2);
        let ze;
        var Ve = P(ke, 2);
        let ct;
        var pt = M(Ve);
        at(pt, 19, () => dt.entries, (Me) => Me.panel, (Me, we) => {
          var it = Wn(), Xt = gt(it);
          {
            var mt = (Kt) => {
              const Ht = le(() => Xr[o(we).panel]);
              var jt = wk();
              let Je;
              var nn = M(jt), yn = M(nn), un = M(yn, true);
              S(yn);
              var pn = P(yn, 2);
              S(nn);
              var Zt = P(nn, 2);
              let Sn, bn;
              var er = M(Zt);
              Ep(er, () => o(Ht).body, (ot, Ne) => {
                Ne(ot, {});
              }), S(Zt);
              var wn = P(Zt, 2);
              S(jt), he(() => {
                Je = et(jt, 1, "panel svelte-f6d2vr", null, Je, {
                  flash: o(r) === o(we).panel
                }), me(jt, "data-shake", o(we).panel !== "egg" || void 0), me(jt, "data-stack-panel", o(we).panel), me(jt, "aria-label", o(Ht).title), me(nn, "aria-label", `${o(Ht).title ?? ""}: panel menu`), ee(un, o(Ht).title), me(pn, "aria-label", `Close ${o(Ht).title ?? ""}`), Sn = et(Zt, 1, "body svelte-f6d2vr", null, Sn, {
                  sized: o(we).height !== void 0
                }), bn = Tt(Zt, "", bn, {
                  height: o(we).height !== void 0 ? `${o(we).height}px` : null
                }), me(wn, "aria-label", `Resize ${o(Ht).title ?? ""}`);
              }), Z("pointerdown", nn, (ot) => T(ot, o(we).panel)), Z("keydown", nn, (ot) => L(ot, o(we).panel)), Z("contextmenu", nn, (ot) => ot.preventDefault()), Z("click", pn, () => ys(o(we).panel, false)), Z("pointerdown", wn, (ot) => W(ot, o(we).panel)), Z("dblclick", wn, () => ei(o(we).panel, null)), V(Kt, jt);
            };
            Ie(Xt, (Kt) => {
              o(we).open && Kt(mt);
            });
          }
          V(Me, it);
        }), vn(2), S(Ve), an(Ve, (Me) => I(k, Me), () => o(k)), S(J), an(J, (Me) => I(n, Me), () => o(n)), he(() => {
          re = et(J, 1, "stack svelte-f6d2vr", null, re, {
            closing: o(Te) === "close",
            opening: o(Te) === "open"
          }), me(J, "aria-label", `${dt.name ?? ""} panels`), Oe = Tt(J, "", Oe, {
            width: `${dt.width ?? ""}px`
          }), ae = et(G, 1, "resize svelte-f6d2vr", null, ae, {
            active: o(ne)
          }), De = et(j, 1, "strip svelte-f6d2vr", null, De, {
            hidden: o(c) === 0,
            releasing: o(v) === "close"
          }), We = Tt(j, "", We, {
            height: o(c) !== null ? `${o(c)}px` : null
          }), ze = et(ke, 1, "strip-edge svelte-f6d2vr", null, ze, {
            active: o(h)
          }), ct = et(Ve, 1, "panels svelte-f6d2vr", null, ct, {
            "strip-low": o(m)
          });
        }), Z("pointerdown", J, Re), Z("pointerdown", G, ce), Z("pointerdown", He, (Me) => {
          Me.preventDefault(), Me.currentTarget.setPointerCapture(Me.pointerId), I(ge, {
            at: {
              x: Me.clientX,
              y: Me.clientY
            },
            pressed: true
          }, true);
        }), Z("contextmenu", He, (Me) => Me.preventDefault()), Z("keydown", He, (Me) => {
          if (Me.key !== "Enter" && Me.key !== " ") return;
          Me.preventDefault();
          const we = Me.currentTarget.getBoundingClientRect();
          I(ge, {
            at: {
              x: we.left + we.width / 2,
              y: we.top + we.height / 2
            },
            pressed: false
          }, true);
        }), Z("pointerdown", ke, y), En("wheel", Ve, function(...Me) {
          Jy == null ? void 0 : Jy.apply(this, Me);
        }), V(U, J);
      };
      Ie(be, (U) => {
        dt.shown && U(Pe);
      });
    }
    var Se = P(be, 2), H = M(Se, true);
    S(Se);
    var Ee = P(Se, 2);
    {
      var $e = (U) => {
        {
          let J = le(() => Co && o(ge).pressed);
          Po(U, {
            get pie() {
              return o(_e);
            },
            get at() {
              return o(ge).at;
            },
            get pressed() {
              return o(ge).pressed;
            },
            get lock() {
              return o(J);
            },
            onchoose: de,
            oncancel: ve,
            onhighlight: (re, Oe) => ko(Oe)
          });
        }
      };
      Ie(Ee, (U) => {
        o(ge) && U($e);
      });
    }
    var Ke = P(Ee, 2);
    {
      var Q = (U) => {
        {
          let J = le(() => Co && o(x).pressed);
          Po(U, {
            get pie() {
              return o(x).pie;
            },
            get at() {
              return o(x).at;
            },
            get pressed() {
              return o(x).pressed;
            },
            get lock() {
              return o(J);
            },
            onchoose: O,
            oncancel: z,
            onhighlight: (re, Oe) => ko(Oe)
          });
        }
      };
      Ie(Ke, (U) => {
        o(x) && U(Q);
      });
    }
    he(() => {
      q = et(se, 1, "grip svelte-f6d2vr", null, q, {
        active: o(ne),
        open: dt.shown
      }), me(Se, "aria-expanded", dt.shown), me(Se, "title", dt.shown ? "Hide the panels" : "Show the panels"), me(Se, "aria-label", dt.shown ? "Hide the panels" : "Show the panels"), ee(H, dt.shown ? "\xBB" : "\xAB");
    }), Z("pointerdown", se, Ce), Z("click", Se, () => so(!dt.shown)), V(t, pe), xt();
  }
  tn([
    "pointerdown",
    "contextmenu",
    "keydown",
    "click",
    "dblclick"
  ]);
  var xk = te('<div class="release svelte-1dqac8y" role="status">Release<br/>to<br/> </div>'), Tk = te('<div class="tool-group-label svelte-1dqac8y"> </div>'), Ek = te('<button type="button"><span class="tool-key svelte-1dqac8y"> </span> <span class="tool-name svelte-1dqac8y"> </span> <span class="tool-price svelte-1dqac8y"> </span></button>'), Ak = te("<!> <!>", 1), Pk = te('<nav aria-label="City tools" data-shake=""><!> <div role="separator" aria-orientation="vertical" aria-label="Resize the tools" title="Drag to resize; double-click for its own width"></div> <h2><button type="button" class="pie-button svelte-1dqac8y" aria-label="Open the tool pie">\u{1F967}</button> Tools</h2> <div></div> <a class="support svelte-1dqac8y" href="https://www.patreon.com/DonHopkins" target="_blank" rel="noopener noreferrer" title="Don Hopkins on Patreon: Micropolis is free software"><span aria-hidden="true">\u{1F64F}</span> Please Support<br/>Free Software <span class="heart svelte-1dqac8y" aria-hidden="true">\u2665</span></a> <div class="info svelte-1dqac8y"><a href="/about.html" target="_blank" rel="noopener" class="svelte-1dqac8y">About</a> <a href="/license.html" target="_blank" rel="noopener" class="svelte-1dqac8y">License</a></div></nav>'), Mk = te('<div role="separator" aria-orientation="vertical" aria-label="Pull out the tools" title="Pull out the tools"></div> <button type="button" class="toggle svelte-1dqac8y" data-shake=""> </button> <!>', 1);
  function Ck(t, e) {
    St(e, true);
    function n(O) {
      Dt.setActiveTool(O);
    }
    const r = 4, i = 6;
    let a = X(null), c = X(false), u = X(null), h = X(null), f = X(null), v = X(false), y = X(false);
    ht(() => {
      const O = o(h);
      if (!O) return;
      const z = () => {
        const ue = O.offsetWidth - O.clientWidth;
        if (I(v, ue <= 0 && O.scrollHeight > O.clientHeight, true), ue <= 0) {
          I(f, null);
          return;
        }
        const ye = O.style.width;
        O.style.width = "max-content";
        const Te = O.getBoundingClientRect().width;
        O.style.width = ye, I(f, Math.ceil(Te + ue), true);
      }, W = new ResizeObserver(z);
      return W.observe(O), z(), () => W.disconnect();
    });
    function m(O) {
      var _a2;
      I(c, true);
      const z = O.currentTarget;
      z.setPointerCapture(O.pointerId);
      const W = O.clientX, ue = en.width, ye = ((_a2 = o(u)) == null ? void 0 : _a2.getBoundingClientRect().width) ?? Fr, Te = ye <= Fr + 1;
      I(a, Te ? "close" : null, true);
      const ne = (Re) => {
        const ge = ye + (Re.clientX - W);
        I(a, Te ? ge > Fr + i ? null : "close" : ge < Fr - r ? "close" : null, true), wi(ge);
      }, ce = () => {
        z.removeEventListener("pointermove", ne), z.removeEventListener("pointerup", ce), z.removeEventListener("pointercancel", ce), o(a) === "close" && (wi(ue), io()), I(a, null), I(c, false);
      };
      z.addEventListener("pointermove", ne), z.addEventListener("pointerup", ce), z.addEventListener("pointercancel", ce);
    }
    function k(O) {
      const z = O.target;
      O.button !== 0 || z !== O.currentTarget && !z.classList.contains("tools") || (O.preventDefault(), m(O));
    }
    function x(O) {
      if (en.shown) return;
      I(c, true);
      const z = O.currentTarget;
      z.setPointerCapture(O.pointerId);
      const W = O.clientX;
      wi(Fr), io(), I(a, "open");
      const ue = (Te) => {
        wi(Math.max(Fr, Te.clientX - W));
      }, ye = () => {
        z.removeEventListener("pointermove", ue), z.removeEventListener("pointerup", ye), z.removeEventListener("pointercancel", ye), I(a, null), I(c, false);
      };
      z.addEventListener("pointermove", ue), z.addEventListener("pointerup", ye), z.addEventListener("pointercancel", ye);
    }
    var b = Mk(), E = gt(b);
    let C;
    var A = P(E, 2), N = M(A, true);
    S(A);
    var T = P(A, 2);
    {
      var L = (O) => {
        var z = Pk();
        let W, ue;
        var ye = M(z);
        {
          var Te = (pe) => {
            var se = xk(), q = P(M(se), 4, true);
            S(se), he(() => ee(q, o(a) === "open" ? "Open" : "Close")), V(pe, se);
          };
          Ie(ye, (pe) => {
            o(a) && pe(Te);
          });
        }
        var ne = P(ye, 2);
        let ce;
        var Re = P(ne, 2);
        let ge;
        var _e = M(Re);
        Xn(_e, (pe, se) => Kn == null ? void 0 : Kn(pe, se), () => `The tool pie: every tool around the pointer. Press the right button anywhere on the map, flick toward a tool, let go.
\u2022 Shift-drag (or middle-drag) moves the map.
\u2022 Hold Ctrl to draw straight.
\u2022 Wheel zooms.
\u2022 Space pauses, 1 to 9 set the speed.
\u2022 - and = change the tile set.
\u2022 Know the pie? Drag this palette's edge closed for more map. Press ? for every key.`), vn(), S(Re);
        var de = P(Re, 2);
        let ve;
        at(de, 21, () => Nl, (pe) => pe.id, (pe, se) => {
          var q = Ak(), be = gt(q);
          {
            var Pe = (H) => {
              var Ee = Tk(), $e = M(Ee, true);
              S(Ee), he(() => ee($e, o(se).label)), V(H, Ee);
            };
            Ie(be, (H) => {
              o(se).label && H(Pe);
            });
          }
          var Se = P(be, 2);
          at(Se, 17, () => o(se).tools, (H) => H.id, (H, Ee) => {
            var $e = Ek();
            let Ke;
            var Q = M($e), U = M(Q, true);
            S(Q);
            var J = P(Q, 2), re = M(J, true);
            S(J);
            var Oe = P(J, 2), Le = M(Oe, true);
            S(Oe), S($e), he((lt, G) => {
              Ke = et($e, 1, "tool-item svelte-1dqac8y", null, Ke, {
                active: Dt.activeToolId === o(Ee).id
              }), $e.disabled = o(Ee).disabled, me($e, "title", lt), ee(U, o(Ee).shortcut ? `${o(Ee).shortcut}:` : ""), ee(re, o(Ee).label), ee(Le, G);
            }, [
              () => o(Ee).disabled ? `${o(Ee).label}: not yet` : `${o(Ee).shortcut}: ${rd(o(Ee))}`,
              () => Bl(o(Ee))
            ]), Z("click", $e, () => n(o(Ee).id)), V(H, $e);
          }), V(pe, q);
        }), S(de), an(de, (pe) => I(h, pe), () => o(h));
        var Ce = P(de, 2);
        vn(2), S(z), an(z, (pe) => I(u, pe), () => o(u)), he(() => {
          W = et(z, 1, "toolbar svelte-1dqac8y", null, W, {
            closing: o(a) === "close",
            opening: o(a) === "open",
            sized: en.width !== null
          }), ue = Tt(z, "", ue, {
            width: en.width !== null ? `${en.width}px` : null,
            "min-width": en.width === null && o(f) ? `${o(f)}px` : null
          }), ce = et(ne, 1, "resize svelte-1dqac8y", null, ce, {
            active: o(c)
          }), ge = et(Re, 1, "title svelte-1dqac8y", null, ge, {
            under: o(y)
          }), ve = et(de, 1, "tools svelte-1dqac8y", null, ve, {
            "overlay-bar": o(v)
          });
        }), Z("pointerdown", z, k), Z("pointerdown", ne, m), Z("dblclick", ne, () => wi(null)), Z("pointerdown", _e, (pe) => {
          pe.preventDefault(), pe.currentTarget.setPointerCapture(pe.pointerId), su(pe.clientX, pe.clientY);
        }), Z("contextmenu", _e, (pe) => pe.preventDefault()), Z("keydown", _e, (pe) => {
          if (pe.key !== "Enter" && pe.key !== " ") return;
          pe.preventDefault();
          const se = pe.currentTarget.getBoundingClientRect();
          su(se.left + se.width / 2, se.top + se.height / 2);
        }), En("scroll", de, (pe) => I(y, pe.currentTarget.scrollTop > 0)), Z("click", Ce, function(...pe) {
          cg == null ? void 0 : cg.apply(this, pe);
        }), V(O, z);
      };
      Ie(T, (O) => {
        en.shown && O(L);
      });
    }
    he(() => {
      C = et(E, 1, "grip svelte-1dqac8y", null, C, {
        active: o(c),
        open: en.shown
      }), me(A, "aria-expanded", en.shown), me(A, "title", en.shown ? "Hide the tools (the tool pie has them all)" : "Show the tools"), me(A, "aria-label", en.shown ? "Hide the tools" : "Show the tools"), ee(N, en.shown ? "\xAB" : "\xBB");
    }), Z("pointerdown", E, x), Z("click", A, function(...O) {
      io == null ? void 0 : io.apply(this, O);
    }), V(t, b), xt();
  }
  tn([
    "pointerdown",
    "click",
    "dblclick",
    "contextmenu",
    "keydown"
  ]);
  var Rk = te('<span class="coords svelte-zc36ri"> </span>'), Ik = te('<div data-shake="" aria-live="polite" role="status"><button type="button" class="open svelte-zc36ri" title="Show in the side panel"><span class="message-text svelte-zc36ri"> </span> <!></button></div>');
  function Lk(t, e) {
    St(e, true);
    function n() {
      const k = K.messageIndex;
      k < 0 || (Ff({
        index: k,
        important: K.messageImportant
      }) && Gn.show(k) ? Fi("notice") : Fi("messages"));
    }
    const r = "Welcome to Micropolis.", i = le(() => K.messageIndex >= 0 ? ps(K.messageIndex) : r), a = le(() => K.messageIndex >= 0 && K.messageX >= 0);
    var c = Ik();
    let u;
    var h = M(c), f = M(h), v = M(f, true);
    S(f);
    var y = P(f, 2);
    {
      var m = (k) => {
        var x = Rk(), b = M(x);
        S(x), he(() => ee(b, `(${K.messageX ?? ""}, ${K.messageY ?? ""})`)), V(k, x);
      };
      Ie(y, (k) => {
        o(a) && k(m);
      });
    }
    S(h), S(c), he(() => {
      u = et(c, 1, "message-bar svelte-zc36ri", null, u, {
        important: K.messageImportant
      }), h.disabled = K.messageIndex < 0, ee(v, o(i));
    }), Z("click", h, n), V(t, c), xt();
  }
  tn([
    "click"
  ]);
  const Ru = [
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
  ], Ok = [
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
  ], Iu = (t) => Ru[t - 1] ?? Ru[0], Qi = (t) => Ok[t - 1] ?? String(t);
  var Fk = te('<div class="zone-panel svelte-149p5rt" data-shake="" role="dialog"><div class="zone-header svelte-149p5rt"><span class="zone-title svelte-149p5rt"> </span> <span class="zone-tile svelte-149p5rt"> </span> <button type="button" class="zone-close svelte-149p5rt">Close</button></div> <dl class="zone-stats svelte-149p5rt"><div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Density</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Land value</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Crime</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Pollution</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Growth</dt> <dd class="svelte-149p5rt"> </dd></div></dl></div>');
  function Dk(t, e) {
    St(e, true);
    const n = le(() => K.zoneStatus);
    function r() {
      K.clearZoneStatus();
    }
    var i = Wn(), a = gt(i);
    {
      var c = (u) => {
        var h = Fk(), f = M(h), v = M(f), y = M(v, true);
        S(v);
        var m = P(v, 2), k = M(m);
        S(m);
        var x = P(m, 2);
        S(f);
        var b = P(f, 2), E = M(b), C = P(M(E), 2), A = M(C, true);
        S(C), S(E);
        var N = P(E, 2), T = P(M(N), 2), L = M(T, true);
        S(T), S(N);
        var O = P(N, 2), z = P(M(O), 2), W = M(z, true);
        S(z), S(O);
        var ue = P(O, 2), ye = P(M(ue), 2), Te = M(ye, true);
        S(ye), S(ue);
        var ne = P(ue, 2), ce = P(M(ne), 2), Re = M(ce, true);
        S(ce), S(ne), S(b), S(h), he((ge, _e, de, ve, Ce, pe, se) => {
          me(h, "aria-label", `Zone query: ${ge ?? ""}`), ee(y, _e), ee(k, `Tile ${o(n).x ?? ""}, ${o(n).y ?? ""}`), ee(A, de), ee(L, ve), ee(W, Ce), ee(Te, pe), ee(Re, se);
        }, [
          () => Iu(o(n).tileCategory),
          () => Iu(o(n).tileCategory),
          () => Qi(o(n).populationDensity),
          () => Qi(o(n).landValue),
          () => Qi(o(n).crimeRate),
          () => Qi(o(n).pollution),
          () => Qi(o(n).growthRate)
        ]), Z("click", x, r), V(u, h);
      };
      Ie(a, (u) => {
        o(n).visible && Dt.activeToolId === "query" && u(c);
      });
    }
    V(t, i), xt();
  }
  tn([
    "click"
  ]);
  class Nk {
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
    deposit(e, n, r, i, a, c, u = 6) {
      const [h, f] = this.worldToLayer(e, n), v = Math.max(1, u / this.scale), y = v * v, m = Math.max(0, Math.floor(h - v)), k = Math.min(this.width - 1, Math.ceil(h + v)), x = Math.max(0, Math.floor(f - v)), b = Math.min(this.height - 1, Math.ceil(f + v));
      for (let E = x; E <= b; E++) for (let C = m; C <= k; C++) {
        const A = C - h, N = E - f;
        if (A * A + N * N > y) continue;
        const T = 1 - Math.sqrt(A * A + N * N) / v, L = (E * this.width + C) * 4, O = c * T;
        this.data[L] = Math.min(255, this.data[L] + r * O), this.data[L + 1] = Math.min(255, this.data[L + 1] + i * O), this.data[L + 2] = Math.min(255, this.data[L + 2] + a * O), this.data[L + 3] = Math.min(255, this.data[L + 3] + O * 255);
      }
    }
    depositHex(e, n, r, i, a) {
      const c = Uk(r);
      this.deposit(e, n, c[0], c[1], c[2], i, a);
    }
    fillFromTileGrid(e, n, r, i, a = 16, c = 16) {
      const u = Bk(e, n * r);
      for (let h = 0; h < this.height; h++) for (let f = 0; f < this.width; f++) {
        const v = (f + 0.5) * this.scale / a, y = (h + 0.5) * this.scale / c, m = Math.min(n - 1, Math.max(0, Math.floor(v))), k = Math.min(r - 1, Math.max(0, Math.floor(y))), x = e[k * n + m] ?? 0, b = u > 0 ? x / u : 0, [E, C, A, N] = i(b), T = (h * this.width + f) * 4;
        this.data[T] = E, this.data[T + 1] = C, this.data[T + 2] = A, this.data[T + 3] = N;
      }
    }
    smooth(e = 1) {
      for (let n = 0; n < e; n++) this.diffuse(1);
    }
    step() {
      this.diffuse(this.fade);
    }
    diffuse(e) {
      const { data: n, scratch: r, width: i, height: a, flow: c } = this;
      for (let u = 1; u < a - 1; u++) for (let h = 1; h < i - 1; h++) {
        const f = (u * i + h) * 4;
        for (let v = 0; v < 4; v++) {
          const y = f + v, m = (n[y - 4] + n[y + 4] + n[y - i * 4] + n[y + i * 4] + n[y]) / 5;
          r[y] = Math.min(255, m * c + n[y] * (1 - c) * e);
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
  function Uk(t) {
    const e = t.replace("#", ""), n = parseInt(e.length === 3 ? e.split("").map((r) => r + r).join("") : e, 16);
    return [
      n >> 16 & 255,
      n >> 8 & 255,
      n & 255
    ];
  }
  function Bk(t, e) {
    let n = 0;
    for (let r = 0; r < e; r++) {
      const i = t[r] ?? 0;
      i > n && (n = i);
    }
    return n;
  }
  const Ui = /* @__PURE__ */ new Map();
  function $k(t, e, n, r) {
    let i = Ui.get(t);
    return i || (i = {
      layer: new Nk(t, {
        worldWidth: e,
        worldHeight: n,
        scale: 2,
        flow: (r == null ? void 0 : r.flow) ?? 0.4,
        fade: (r == null ? void 0 : r.fade) ?? 0.988
      }),
      blend: (r == null ? void 0 : r.blend) ?? "source-over",
      animate: r == null ? void 0 : r.animate
    }, Ui.set(t, i)), i.layer;
  }
  function Wk(t) {
    var _a2;
    return (_a2 = Ui.get(t)) == null ? void 0 : _a2.layer;
  }
  function zk(t, e, n, r = "source-over") {
    const i = e.getCanvas(), a = n.screenToWorldPixel([
      0,
      0
    ]), c = n.screenToWorldPixel([
      n.screenWidth,
      n.screenHeight
    ]), u = Math.max(0, Math.min(a[0], c[0])), h = Math.max(0, Math.min(a[1], c[1])), f = Math.min(e.worldWidth, Math.max(a[0], c[0])), v = Math.min(e.worldHeight, Math.max(a[1], c[1])), y = Math.floor(u / e.scale), m = Math.floor(h / e.scale), k = Math.max(1, Math.ceil((f - u) / e.scale)), x = Math.max(1, Math.ceil((v - h) / e.scale)), [b, E] = n.worldPixelToScreen([
      u,
      h
    ]), [C, A] = n.worldPixelToScreen([
      f,
      v
    ]), N = C - b, T = A - E;
    t.save(), t.globalCompositeOperation = r, t.drawImage(i, y, m, k, x, b, E, N, T), t.restore();
  }
  function Hk() {
    for (const t of Ui.values()) t.animate && t.layer.step();
  }
  function qk() {
    return [
      ...Ui.keys()
    ];
  }
  function Vk(t) {
    var _a2;
    return ((_a2 = Ui.get(t)) == null ? void 0 : _a2.blend) ?? "source-over";
  }
  var Yk = te('<canvas class="atmospheric-layer-canvas svelte-kh3ffg" aria-hidden="true"></canvas>');
  function jk(t, e) {
    St(e, true);
    let n = X(null);
    function r() {
      if (!o(n)) return;
      const c = o(n).getContext("2d");
      if (c) {
        c.clearRect(0, 0, o(n).width, o(n).height);
        for (const u of qk()) {
          const h = Wk(u);
          h && zk(c, h, e.viewport, Vk(u));
        }
      }
    }
    ht(() => {
      e.viewport.panX, e.viewport.panY, e.viewport.zoom, e.viewport.screenWidth, e.viewport.screenHeight, r();
    }), ht(() => {
      o(n) && (o(n).width = e.viewport.screenWidth, o(n).height = e.viewport.screenHeight, r());
    });
    var i = {
      refresh: r
    }, a = Yk();
    return an(a, (c) => I(n, c), () => o(n)), V(t, a), xt(i);
  }
  function Gk(t, e) {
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
    for (let a = 0; a < r.length; a++) {
      const c = r[a];
      if (!c || c.frame === 0) continue;
      const u = Iv(e, c.type);
      u && i.push({
        id: `engine-${c.type}-${a}`,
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
  const Lu = {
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
  }, Xk = 6, Kk = 2;
  function Nf(t, e, n, r) {
    const i = [];
    let a = e;
    const c = t.toUpperCase();
    for (const u of c) {
      const h = Lu[u] ?? Lu[" "];
      for (const f of h) {
        for (const [v, y] of f) i.push({
          x: a + v * r,
          y: n + y * r
        });
        if (i.length > 0) {
          const v = i[i.length - 1];
          i.push({
            x: v.x,
            y: v.y
          });
        }
      }
      a += (Xk + Kk) * r;
    }
    return i;
  }
  function Uf(t, e) {
    const n = [];
    for (let r = 0; r < t.length - 1; r++) {
      const i = t[r], a = t[r + 1], c = a.x - i.x, u = a.y - i.y, h = Math.hypot(c, u);
      if (h < 0.5) continue;
      const f = Math.atan2(u, c), v = Math.max(1, Math.ceil(h / e));
      for (let y = 0; y < v; y++) {
        const m = y / v;
        n.push({
          x: i.x + c * m,
          y: i.y + u * m,
          heading: f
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
  const Jk = [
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
  ], Zk = "skywriting-smoke", Qs = 14, Qk = 0.55, e_ = 8, t_ = 2;
  let _r = X(false), Sr = X(960), xr = X(320), Ei = X(0), uc = X("#ff6688"), Br = X(false), Nn = X(null);
  const Ou = /* @__PURE__ */ new Set();
  function Bf() {
    const t = K.wasmModule, e = 16;
    return {
      w: ((t == null ? void 0 : t.WORLD_W) ?? 120) * e,
      h: ((t == null ? void 0 : t.WORLD_H) ?? 100) * e
    };
  }
  function n_() {
    const { w: t, h: e } = Bf();
    return $k(Zk, t, e, {
      animate: true
    });
  }
  function Fu(t, e, n) {
    n_().depositHex(t, e, n, Qk, e_);
  }
  function $f() {
    return I(_r, !o(_r)), o(_r) && I(Nn, null), o(_r);
  }
  function Du() {
    return o(_r);
  }
  function r_(t) {
    if (!o(_r) || t.target instanceof HTMLInputElement || t.target instanceof HTMLTextAreaElement) return false;
    const e = t.key;
    return e === "ArrowLeft" ? (I(Sr, o(Sr) - Qs), I(Ei, Math.PI, true), I(Br, true), t.preventDefault(), true) : e === "ArrowRight" ? (I(Sr, o(Sr) + Qs), I(Ei, 0), I(Br, true), t.preventDefault(), true) : e === "ArrowUp" ? (I(xr, o(xr) - Qs), I(Ei, -Math.PI / 2), I(Br, true), t.preventDefault(), true) : e === "ArrowDown" ? (I(xr, o(xr) + Qs), I(Ei, Math.PI / 2), I(Br, true), t.preventDefault(), true) : e === " " ? (I(Br, true), t.preventDefault(), true) : e.length === 1 && /[a-zA-Z0-9!?.\- ]/.test(e) ? (s_(e), t.preventDefault(), true) : false;
  }
  function i_(t) {
    return o(_r) ? t.key === " " ? (I(Br, false), true) : [
      "ArrowLeft",
      "ArrowRight",
      "ArrowUp",
      "ArrowDown"
    ].includes(t.key) ? (I(Br, false), true) : false : false;
  }
  function s_(t) {
    const n = Nf(t, o(Sr), o(xr), 12), r = Uf(n, 4);
    r.length !== 0 && I(Nn, {
      text: t,
      color: o(uc),
      path: r,
      index: 0
    }, true);
  }
  function Wf(t, e = {}) {
    const { w: n, h: r } = Bf(), i = e.pixelScale ?? 12, a = Nf(t, e.centerWorldX ?? n * 0.15, e.centerWorldY ?? r * 0.2, i), c = Uf(a, 4);
    c.length !== 0 && (I(Sr, c[0].x, true), I(xr, c[0].y, true), I(Nn, {
      text: t,
      color: e.color ?? o(uc),
      path: c,
      index: 0
    }, true), zf());
  }
  function o_() {
    if (Hk(), o(_r) && o(Br) && Fu(o(Sr), o(xr), o(uc)), o(Nn)) {
      for (let t = 0; t < t_ && o(Nn).index < o(Nn).path.length; t++) {
        const e = o(Nn).path[o(Nn).index];
        o(Nn).index += 1, I(Sr, e.x, true), I(xr, e.y, true), I(Ei, e.heading, true), Fu(e.x, e.y, o(Nn).color);
      }
      o(Nn).index >= o(Nn).path.length && I(Nn, null);
    }
    zf();
  }
  function zf() {
    const t = [];
    (o(_r) || o(Nn)) && t.push({
      id: "skywriting-airplane",
      source: "plugin",
      manifestId: "airplane",
      packId: "classic",
      frame: 2,
      worldX: o(Sr),
      worldY: o(xr),
      heading: o(Ei),
      zIndex: 100
    }), Em(t);
  }
  function a_() {
    const t = K.cityPop;
    for (const e of Jk) t >= e.pop && !Ou.has(e.pop) && (Ou.add(e.pop), Wf(e.message, {
      color: e.color
    }));
  }
  var l_ = te("<!> <!>", 1), c_ = te('<div class="software-sprite-layer svelte-ulsoaj" aria-hidden="true"><!></div>');
  function u_(t, e) {
    St(e, true);
    let n = Ct(e, "simulator", 3, null), r = Ct(e, "draw", 3, true), i = X(null);
    const a = le(ms), c = le(() => e.getViewport() ?? null);
    function u() {
      var _a2, _b2;
      const k = ((_a2 = n()) == null ? void 0 : _a2.micropolis) ?? null;
      k && Tm(Gk(k, "classic")), a_(), o_(), (_b2 = o(i)) == null ? void 0 : _b2.refresh();
    }
    function h(k) {
      if (k.key === "`" || k.key === "F9") {
        const x = $f();
        console.info(`Skywriting pilot: ${x ? "ON" : "OFF"} (arrows + space = smoke, type letters to paint)`), k.preventDefault();
        return;
      }
      Du() && r_(k);
    }
    function f(k) {
      Du() && i_(k);
    }
    ht(() => {
      K.cityPop, K.mapRevision, u();
    }), ht(() => {
      if (typeof requestAnimationFrame > "u") return;
      let k = 0;
      const x = () => {
        u(), k = requestAnimationFrame(x);
      };
      return k = requestAnimationFrame(x), () => cancelAnimationFrame(k);
    });
    var v = c_();
    En("keydown", zr, h), En("keyup", zr, f);
    var y = M(v);
    {
      var m = (k) => {
        var x = l_(), b = gt(x);
        an(jk(b, {
          get viewport() {
            return o(c);
          }
        }), (A) => I(i, A, true), () => o(i));
        var E = P(b, 2);
        {
          var C = (A) => {
            var N = Wn(), T = gt(N);
            at(T, 17, () => o(a), (L) => L.id, (L, O) => {
              Df(L, {
                get instance() {
                  return o(O);
                },
                get viewport() {
                  return o(c);
                }
              });
            }), V(A, N);
          };
          Ie(E, (A) => {
            r() && A(C);
          });
        }
        V(k, x);
      };
      Ie(y, (k) => {
        o(c) && k(m);
      });
    }
    S(v), V(t, v), xt();
  }
  var d_ = te("<div></div>"), f_ = te('<div class="cursor-label svelte-fhhs4o"> </div>'), h_ = te('<div class="cursor-avatar svelte-fhhs4o" aria-hidden="true"></div>'), p_ = te("<!> <!> <!>", 1), m_ = te('<div class="cursor-layer-root" aria-hidden="true"></div>'), g_ = te('<div class="cursor-layer-dev svelte-fhhs4o" aria-hidden="true"></div>'), v_ = te("<!> <!>", 1);
  function y_(t, e) {
    St(e, true);
    let n = Ct(e, "backend", 3, "dom"), r = Ct(e, "presences", 19, () => []), i = Ct(e, "dev", 3, false), a = Ct(e, "domFrameRects", 19, () => ({}));
    const c = le(() => n() === "webgpu" || n() === "both"), u = le(() => n() === "dom" || n() === "svg" || n() === "both");
    ht(() => {
      o(c) && e.sink && e.sink.setPresences(r());
    });
    const h = Rt(sm()), f = le(() => r().filter((L) => {
      var _a2;
      return L.visible ? (((_a2 = L.representations.dom) == null ? void 0 : _a2.length) ?? 0) > 0 ? true : o(u) && L.anchorSpace === "world-tile" : false;
    }));
    function v(L) {
      var _a2;
      const O = L.playerId, z = [];
      return L.anchorSpace === "world-tile" && z.push(`editing-tool-cursor/${O}/inner/bounds`, `editing-tool-cursor/${O}/outer/bounds`), (L.anchorSpace === "screen" || ((_a2 = L.avatar) == null ? void 0 : _a2.attachTo) === "pointer") && z.push(`pointer-cursors/${O}/hotspot/point`), L.avatar && z.push(`player-avatars/${O}/icon/bounds`), z;
    }
    function y() {
      return [
        ...new Set(r().flatMap((L) => v(L)))
      ];
    }
    function m(L) {
      return L.representations.dom ?? [];
    }
    function k() {
      const L = {};
      for (const O of r()) O.visible && (O.anchorSpace === "world-tile" && O.tile && (L[`editing-tool-cursor/${O.playerId}`] = {
        toolId: O.toolId,
        tileX: O.tile.x,
        tileY: O.tile.y,
        tw: O.tile.w ?? 1,
        th: O.tile.h ?? 1,
        styleId: O.styleId,
        rimPolicy: O.rimPolicy ?? (O.local ? "fat" : "thin")
      }), O.anchorSpace === "world-pixel" && O.worldPx && (L[`world-strokes/${O.playerId}`] = {
        toolId: O.toolId,
        x: O.worldPx.x,
        y: O.worldPx.y,
        stroke: O.stroke
      }), O.screen && (L[`pointer-cursors/${O.playerId}`] = {
        x: O.screen.x,
        y: O.screen.y,
        visible: O.visible
      }), O.avatar && (L[`player-avatars/${O.playerId}`] = {
        spriteId: O.avatar.spriteId,
        attachTo: O.avatar.attachTo
      }));
      return L;
    }
    function x() {
      if (!o(c) || !e.stage) return;
      const L = k();
      Object.keys(L).length > 0 && e.stage.measureWrite({
        op: "write",
        schema_version: 1,
        patches: L
      }), e.stage.render();
      const O = y();
      if (O.length > 0) {
        const z = e.stage.measurePatch(O, h.frame);
        im(h, z);
      }
    }
    function b(L) {
      return h.values[L];
    }
    ht(() => {
      r(), e.localPointer, x();
    });
    var E = v_(), C = gt(E);
    {
      var A = (L) => {
        var O = m_();
        at(O, 21, () => o(f), (z) => z.playerId, (z, W) => {
          var ue = p_(), ye = gt(ue);
          {
            var Te = (Ce) => {
              const pe = le(() => a()[o(W).playerId]), se = le(() => b(`editing-tool-cursor/${o(W).playerId}/outer/bounds`));
              var q = Wn(), be = gt(q);
              {
                var Pe = (Se) => {
                  const H = le(() => o(pe) ?? o(se).bounds);
                  var Ee = d_();
                  let $e;
                  he(() => {
                    $e = et(Ee, 1, "cursor-tool-frame svelte-fhhs4o", null, $e, {
                      local: o(W).local
                    }), Tt(Ee, `left:${o(H).x ?? ""}px; top:${o(H).y ?? ""}px; width:${o(H).w ?? ""}px; height:${o(H).h ?? ""}px;`);
                  }), V(Se, Ee);
                };
                Ie(be, (Se) => {
                  var _a2;
                  (o(pe) || ((_a2 = o(se)) == null ? void 0 : _a2.bounds)) && Se(Pe);
                });
              }
              V(Ce, q);
            }, ne = le(() => m(o(W)).includes("label") || m(o(W)).length === 0 && o(W).anchorSpace === "world-tile");
            Ie(ye, (Ce) => {
              o(ne) && Ce(Te);
            });
          }
          var ce = P(ye, 2);
          {
            var Re = (Ce) => {
              const pe = le(() => b(`editing-tool-cursor/${o(W).playerId}/outer/bounds`));
              var se = Wn(), q = gt(se);
              {
                var be = (Pe) => {
                  var Se = f_(), H = M(Se, true);
                  S(Se), he(() => {
                    Tt(Se, `left:${o(pe).bounds.x ?? ""}px; top:${o(pe).bounds.y + o(pe).bounds.h}px;`), ee(H, o(W).toolId);
                  }), V(Pe, Se);
                };
                Ie(q, (Pe) => {
                  var _a2;
                  ((_a2 = o(pe)) == null ? void 0 : _a2.bounds) && Pe(be);
                });
              }
              V(Ce, se);
            }, ge = le(() => m(o(W)).includes("label"));
            Ie(ce, (Ce) => {
              o(ge) && Ce(Re);
            });
          }
          var _e = P(ce, 2);
          {
            var de = (Ce) => {
              const pe = le(() => b(`player-avatars/${o(W).playerId}/icon/bounds`));
              var se = Wn(), q = gt(se);
              {
                var be = (Pe) => {
                  var Se = h_();
                  he(() => Tt(Se, `left:${o(pe).bounds.x ?? ""}px; top:${o(pe).bounds.y ?? ""}px; width:${o(pe).bounds.w ?? ""}px; height:${o(pe).bounds.h ?? ""}px;`)), V(Pe, Se);
                };
                Ie(q, (Pe) => {
                  var _a2;
                  ((_a2 = o(pe)) == null ? void 0 : _a2.bounds) && Pe(be);
                });
              }
              V(Ce, se);
            }, ve = le(() => m(o(W)).includes("avatar") && o(W).avatar);
            Ie(_e, (Ce) => {
              o(ve) && Ce(de);
            });
          }
          V(z, ue);
        }), S(O), V(L, O);
      };
      Ie(C, (L) => {
        o(u) && L(A);
      });
    }
    var N = P(C, 2);
    {
      var T = (L) => {
        var O = g_();
        he(() => Tt(O, `left:${e.localPointer.x ?? ""}px; top:${e.localPointer.y ?? ""}px;`)), V(L, O);
      };
      Ie(N, (L) => {
        i() && e.localPointer && !e.stage && L(T);
      });
    }
    V(t, E), xt();
  }
  const Rl = "SNAPSHOT.yml", Il = "programs/micropolis/city.mop", Hf = "programs/micropolis/city.yml", Nu = new TextEncoder(), Uu = new TextDecoder();
  function b_(t, e, n, r = {}, i = "micropolis") {
    const a = {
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
          Rl,
          Nu.encode(Pl(a))
        ],
        [
          Il,
          oo(t, e)
        ],
        [
          Hf,
          Nu.encode(Pl(c))
        ]
      ]
    };
  }
  function w_(t, e, n) {
    var _a2;
    const r = (f) => {
      var _a3;
      return (_a3 = n.find(([v]) => v === f)) == null ? void 0 : _a3[1];
    }, i = r(Rl);
    if (!i) throw new Error(`a snapshot has ${Rl}`);
    const a = Ii(Uu.decode(i));
    if ((a == null ? void 0 : a.format) !== "snapshot" || a.version !== 1 || ((_a2 = a.requires) == null ? void 0 : _a2.program) !== "micropolis") throw new Error("not a Micropolis snapshot");
    const c = r(Il);
    if (!c) throw new Error(`the snapshot has no ${Il}`);
    if (!kl(t, e, c)) throw new Error("the engine could not load the snapshot's city");
    const u = r(Hf), h = u ? Ii(Uu.decode(u)) : {};
    return h.name && e.setCityName(h.name), {
      header: a,
      sidecar: h
    };
  }
  function k_(t, e, n, r) {
    const i = {
      take() {
        const a = r.get();
        return b_(t.micropolisengine, t.micropolis, t.ticks, {
          ...a ? {
            view: a
          } : {},
          tool: r.tool(),
          speed: t.speed.id,
          paused: t.paused,
          ...__()
        });
      },
      put(a) {
        const { header: c, sidecar: u } = w_(t.micropolisengine, t.micropolis, a);
        return t.ticks = c.cycles, u.view && r.set(u.view), u.speed && t.setSpeed(Bi(u.speed)), u.ui && Of({
          ui: u.ui
        }), t.syncMapViews(), t.render(), u;
      },
      commands: e,
      log: n,
      ticks: () => t.ticks,
      restart(a) {
        t.setPaused(true);
        const c = t.micropolis;
        c.seedRandom(a), c.loadCity(t.cityFileName), c.seedRandom(a), c.speedCycle = 0, c.simLoops = 0, t.ticks = 0, t.syncMapViews(), t.drawViews();
      },
      step(a) {
        var _a2;
        const c = t.micropolis, u = c.simPaused;
        c.simPaused = false, c.setSpeed(t.speed.engineSpeed), c.setPasses(t.speed.passes);
        for (let h = 0; h < a; h++) t.ticks % (((_a2 = t.speed) == null ? void 0 : _a2.every) ?? 1) === 0 && c.simTick(), t.ticks += 1, c.animateTiles();
        c.simPaused = u, t.syncMapViews(), t.drawViews();
      }
    };
    return globalThis.micropolisPort = i, x_(i), i;
  }
  function __() {
    const { ui: t, messages: e } = Cl("", "snapshot");
    return {
      ui: t,
      messages: e
    };
  }
  function S_(t) {
    try {
      const { hostname: e, protocol: n } = new URL(t);
      return e === "localhost" || e === "127.0.0.1" ? true : n === "https:" && (e === "hyperties.org" || e.endsWith(".hyperties.org"));
    } catch {
      return false;
    }
  }
  let Bu = false;
  function x_(t) {
    typeof window > "u" || Bu || (Bu = true, window.addEventListener("message", async (e) => {
      const n = e.data;
      if (!n || n.micropolis !== "call" || !S_(e.origin) || !e.source) return;
      const r = (i) => e.source.postMessage({
        micropolis: "reply",
        id: n.id,
        ...i
      }, e.origin);
      try {
        const i = Array.isArray(n.args) ? n.args : [];
        let a;
        if (n.method === "take") a = t.take();
        else if (n.method === "put") a = t.put(i[0]);
        else if (n.method === "ticks") a = t.ticks();
        else if (n.method === "restart") a = t.restart(Number(i[0] ?? 1));
        else if (n.method === "step") a = t.step(Number(i[0] ?? 1));
        else if (n.method === "dispatch") a = await t.commands.dispatch(String(i[0]), {
          source: "panel",
          ...i[1] ?? {}
        });
        else throw new Error(`no such call: ${n.method}`);
        r({
          ok: true,
          result: structuredClone(a)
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
  var T_ = te('<div class="view-container svelte-1cyu9st" role="application" aria-label="Micropolis"><!> <div class="play-main svelte-1cyu9st"><div class="map-stack svelte-1cyu9st"><!> <!> <!> <!> <!> <!> <!></div> <!></div> <!> <!> <!></div>');
  $_ = function(t, e) {
    St(e, true);
    let n = null, r = X(null), i = null, a = X(false);
    const c = Yb();
    let u = X(null), h = X(false);
    ht(() => {
      const H = () => I(h, !!document.pointerLockElement);
      return document.addEventListener("pointerlockchange", H), () => document.removeEventListener("pointerlockchange", H);
    });
    const f = le(() => {
      var _a2;
      return $r.open > 0 && (((_a2 = o(r)) == null ? void 0 : _a2.drawsPointer()) ?? false);
    });
    ht(() => {
      if (o(u)) return Mo();
    }), ht(() => {
      var _a2;
      (_a2 = o(r)) == null ? void 0 : _a2.liftPointer(o(f)), document.body.classList.toggle("pointer-lifted", o(f));
    });
    function v(H, Ee) {
      I(u, {
        x: H,
        y: Ee
      }, true);
    }
    iu(v);
    function y(H, Ee) {
      _o(), typeof (Ee == null ? void 0 : Ee.action) == "string" && Dt.setActiveTool(Ee.action), I(u, null);
    }
    function m() {
      So(), I(u, null);
    }
    function k(H) {
      const Ee = H.target;
      if (!Ee || Ee.tagName === "CANVAS" || Ee.isContentEditable || Ee.tagName === "TEXTAREA" || Ee.tagName === "SELECT") return true;
      if (Ee.tagName === "INPUT") {
        const $e = Ee.type;
        if (![
          "range",
          "checkbox",
          "radio",
          "button",
          "submit",
          "reset"
        ].includes($e) || $e === "range" && /^(Arrow|Page|Home|End)/.test(H.key)) return true;
      }
      return !!((H.key === " " || H.key === "Enter") && Ee.closest('input, button, [role="button"], a'));
    }
    function x(H) {
      var _a2;
      H.defaultPrevented || k(H) || ((_a2 = o(r)) == null ? void 0 : _a2.onkeydown(H));
    }
    function b(H) {
      var _a2, _b2;
      ((_a2 = H.target) == null ? void 0 : _a2.tagName) !== "CANVAS" && ((_b2 = o(r)) == null ? void 0 : _b2.onkeyup(H));
    }
    ht(() => Ty((H) => K.shakeFor(H)));
    let E = X(null);
    ht(() => {
      const H = K.quake;
      if (!(!H.strength || !o(E))) return fy(o(E), H.strength, H.at);
    });
    function C(H) {
      var _a2;
      ((_a2 = H.target) == null ? void 0 : _a2.closest('input:not([type=range]):not([type=checkbox]):not([type=radio]), textarea, [contenteditable="true"]')) || H.preventDefault();
    }
    function A() {
      var _a2;
      return ((_a2 = o(r)) == null ? void 0 : _a2.getMapViewport()) ?? null;
    }
    const N = "local", T = le(() => {
      Dt.toolRevision, Dt.hoverRevision;
      const H = Dt.hoverTile, Ee = Dt.activeToolId;
      if (!H) return [];
      const $e = wo(H[0], H[1], Ee);
      return [
        {
          playerId: N,
          local: true,
          toolId: Ee,
          anchorSpace: "world-tile",
          visible: true,
          tile: $e,
          rimPolicy: "fat",
          representations: {
            dom: []
          }
        }
      ];
    }), L = le(() => {
      var _a2, _b2;
      K.mapCameraRevision, Dt.toolRevision, Dt.hoverRevision;
      const H = Dt.hoverTile, Ee = Dt.activeToolId, $e = (_b2 = (_a2 = o(r)) == null ? void 0 : _a2.getMapViewport) == null ? void 0 : _b2.call(_a2);
      if (!H || !$e || $e.screenWidth <= 0 || $e.screenHeight <= 0) return {};
      const Ke = wo(H[0], H[1], Ee), Q = Om($e, Ke.x, Ke.y, Ke.w, Ke.h);
      return Q.w <= 0 || Q.h <= 0 ? {} : {
        [N]: Q
      };
    });
    let O = null, z = null;
    Hr(async () => {
      var _a2;
      if (console.log("MicropolisView: onMount: initializing micropolisengine..."), O = sg(), z = ab(), i = () => {
        var _a3, _b2;
        (_b2 = (_a3 = o(r)) == null ? void 0 : _a3.render) == null ? void 0 : _b2.call(_a3);
      }, n = await Hp(K.engineCallback, i), K.attach(n), n.setPaused(true), n.syncMapViews(), await o(r).initialize(n), I(a, ((_a2 = o(r)) == null ? void 0 : _a2.drawsOverlays()) ?? false, true), k_(n, Wt, Zv, {
        get: () => {
          var _a3;
          return ((_a3 = o(r)) == null ? void 0 : _a3.getView()) ?? null;
        },
        set: (H) => {
          var _a3;
          return (_a3 = o(r)) == null ? void 0 : _a3.setView(H);
        },
        tool: () => Dt.activeToolId
      }), n.setPaused(false), console.log("MicropolisView: onMount:", "micropolisSimulator:", n), typeof window < "u") {
        const H = window;
        H.micropolisSkywrite = Wf, H.micropolisSkyPilot = $f;
      }
    }), Ll(() => {
      console.log("MicropolisView: onDestroy"), O == null ? void 0 : O(), z == null ? void 0 : z(), K.registerMapPan(null), K.registerMapCamera(null), iu(null), K.registerEarthquake(null), K.detach(), qp(i || void 0);
    });
    var W = T_();
    En("keydown", zr, x), En("keyup", zr, b);
    var ue = M(W);
    Ck(ue, {});
    var ye = P(ue, 2), Te = M(ye), ne = M(Te);
    an(Uy(ne, {
      onpie: v
    }), (H) => I(r, H, true), () => o(r));
    var ce = P(ne, 2);
    {
      let H = le(() => !o(a));
      u_(ce, {
        getViewport: A,
        get simulator() {
          return n;
        },
        get draw() {
          return o(H);
        }
      });
    }
    var Re = P(ce, 2);
    {
      var ge = (H) => {
        y_(H, {
          backend: "dom",
          get presences() {
            return o(T);
          },
          get domFrameRects() {
            return o(L);
          }
        });
      };
      Ie(Re, (H) => {
        o(a) || H(ge);
      });
    }
    var _e = P(Re, 2);
    fb(_e, {});
    var de = P(_e, 2);
    Dk(de, {});
    var ve = P(de, 2);
    vb(ve, {});
    var Ce = P(ve, 2);
    {
      var pe = (H) => {
        Po(H, {
          get pie() {
            return c;
          },
          get at() {
            return o(u);
          },
          pressed: true,
          get lock() {
            return Co;
          },
          onchoose: y,
          oncancel: m,
          onhighlight: (Ee, $e) => ko($e)
        });
      };
      Ie(Ce, (H) => {
        o(u) && H(pe);
      });
    }
    S(Te);
    var se = P(Te, 2);
    Lk(se, {}), S(ye);
    var q = P(ye, 2);
    Sk(q, {});
    var be = P(q, 2);
    Gb(be, {});
    var Pe = P(be, 2);
    {
      var Se = (H) => {
        {
          let Ee = le(() => ({
            x: $r.x,
            y: $r.y
          }));
          Vb(H, {
            get rows() {
              return ca.rows;
            },
            get hotX() {
              return ca.hotX;
            },
            get hotY() {
              return ca.hotY;
            },
            get at() {
              return o(Ee);
            }
          });
        }
      };
      Ie(Pe, (H) => {
        o(f) && !o(h) && H(Se);
      });
    }
    S(W), an(W, (H) => I(E, H), () => o(E)), En("dragstart", W, (H) => H.preventDefault()), Z("contextmenu", W, C), V(t, W), xt();
  };
  tn([
    "contextmenu"
  ]);
})();
export {
  $_ as M,
  __tla
};
