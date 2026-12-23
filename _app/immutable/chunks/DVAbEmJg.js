const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./CDYpnzuA.js","./CA9PJL_Y.js"])))=>i.map(i=>d[i]);
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { d as fp, a as V, f as te, c as Un, e as ir } from "./BAyo8LJ7.js";
import { o as Wr, a as Rl } from "./Dc8Kb7To.js";
import { q as Nu, v as ur, u as Uu, G as hp, aX as pp, h as ls, aP as mp, aY as gp, aZ as vp, a_ as yp, a$ as Bu, Q as Dr, Y as Pc, b0 as bp, r as S, b as wp, m as kp, aw as Ba, a8 as X, ae as Rt, w as a, a9 as I, b1 as Ft, p as kt, B as gt, t as de, a as _t, c as P, s as A, x as le, aL as vn, b2 as $r, f as vt, b3 as sa, y as _p, ak as Sp } from "./CA9PJL_Y.js";
import { d as tn, a as J, e as xn, s as ee } from "./D2oPMndJ.js";
import { i as Ie } from "./CXdrlzJn.js";
import { b as sn } from "./Tlk7i9BK.js";
import { _ as xp, p as Mt, c as Tp } from "./BjLvNcFg.js";
import { t as Ep, s as ct, c as Cr } from "./DxIA99IJ.js";
import { d as Ap, r as Pp, c as Mp, C as Mc, a as Cp, t as Ns, p as Rp, D as Ip, b as Lp, P as oa } from "./D2cnA4pD.js";
import { s as ve, r as Wt, a as $n, b as Dn } from "./C7jpQuc8.js";
import { e as ut, i as Js } from "./CDYpnzuA.js";
import { i as $u } from "./BSApA5TW.js";
let N_;
let __tla = (async () => {
  function mr(t, e, n) {
    Nu(() => {
      var r = ur(() => e(t, n == null ? void 0 : n()) || {});
      if (n && (r == null ? void 0 : r.update)) {
        var i = false, o = {};
        Uu(() => {
          var c = n();
          hp(c), i && pp(o, c) && (o = c, r.update(c));
        }), i = true;
      }
      if (r == null ? void 0 : r.destroy) return () => r.destroy();
    });
  }
  function aa(t, e = {}, n, r) {
    for (var i in n) {
      var o = n[i];
      e[i] !== o && (n[i] == null ? t.style.removeProperty(i) : t.style.setProperty(i, o, r));
    }
  }
  function xt(t, e, n, r) {
    var i = t.__style;
    if (ls || i !== e) {
      var o = Ep(e, r);
      (!ls || o !== t.getAttribute("style")) && (o == null ? t.removeAttribute("style") : t.style.cssText = o), t.__style = e;
    } else r && (Array.isArray(r) ? (aa(t, n == null ? void 0 : n[0], r[0]), aa(t, n == null ? void 0 : n[1], r[1], "important")) : aa(t, n, r));
    return r;
  }
  function gs(t, e, n = false) {
    if (t.multiple) {
      if (e == null) return;
      if (!gp(e)) return vp();
      for (var r of t.options) r.selected = e.includes(es(r));
      return;
    }
    for (r of t.options) {
      var i = es(r);
      if (yp(i, e)) {
        r.selected = true;
        return;
      }
    }
    (!n || e !== void 0) && (t.selectedIndex = -1);
  }
  function Ro(t) {
    var e = new MutationObserver(() => {
      gs(t, t.__value);
    });
    e.observe(t, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: [
        "value"
      ]
    }), mp(() => {
      e.disconnect();
    });
  }
  function Op(t, e, n = e) {
    var r = /* @__PURE__ */ new WeakSet(), i = true;
    Bu(t, "change", (o) => {
      var c = o ? "[selected]" : ":checked", u;
      if (t.multiple) u = [].map.call(t.querySelectorAll(c), es);
      else {
        var h = t.querySelector(c) ?? t.querySelector("option:not([disabled])");
        u = h && es(h);
      }
      n(u), t.__value = u, Dr !== null && r.add(Dr);
    }), Nu(() => {
      var o = e();
      if (t === document.activeElement) {
        var c = Dr;
        if (r.has(c)) return;
      }
      if (gs(t, o, i), i && o === void 0) {
        var u = t.querySelector(":checked");
        u !== null && (o = es(u), n(o));
      }
      t.__value = o, i = false;
    }), Ro(t);
  }
  function es(t) {
    return "__value" in t ? t.__value : t.value;
  }
  let la = null;
  function Fp() {
    var _a2, _b2;
    if (la === null) {
      var t = kp("select");
      t.innerHTML = fp("<option><span>t</span></option>"), la = ((_b2 = (_a2 = t.firstChild) == null ? void 0 : _a2.firstChild) == null ? void 0 : _b2.nodeType) === 1;
    }
    return la;
  }
  function Dp(t, e) {
    var n = ls;
    Fp() || (Pc(false), t.textContent = "", t.append(bp("")));
    try {
      e();
    } finally {
      n && (ls ? S(t) : (Pc(true), wp(t)));
    }
  }
  function Np(t, e, n = e) {
    var r = /* @__PURE__ */ new WeakSet();
    Bu(t, "input", async (i) => {
      var o = i ? t.defaultValue : t.value;
      if (o = ca(t) ? ua(o) : o, n(o), Dr !== null && r.add(Dr), await Ba(), o !== (o = e())) {
        var c = t.selectionStart, u = t.selectionEnd, h = t.value.length;
        if (t.value = o ?? "", u !== null) {
          var f = t.value.length;
          c === u && u === h && f > h ? (t.selectionStart = f, t.selectionEnd = f) : (t.selectionStart = c, t.selectionEnd = Math.min(u, f));
        }
      }
    }), (ls && t.defaultValue !== t.value || ur(e) == null && t.value) && (n(ca(t) ? ua(t.value) : t.value), Dr !== null && r.add(Dr)), Uu(() => {
      var i = e();
      if (t === document.activeElement) {
        var o = Dr;
        if (r.has(o)) return;
      }
      ca(t) && i === ua(t.value) || t.type === "date" && !i && !t.value || i !== t.value && (t.value = i ?? "");
    });
  }
  function ca(t) {
    var e = t.type;
    return e === "number" || e === "range";
  }
  function ua(t) {
    return t === "" ? null : +t;
  }
  const nr = [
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
  ], Io = "normal";
  function Di(t) {
    return nr.find((e) => e.id === t) ?? nr.find((e) => e.id === Io);
  }
  function Wu(t) {
    const e = t.engineSpeed === 3 ? 1 : t.engineSpeed === 2 ? 0.3333333333333333 : 0.2;
    return t.ticksPerSecond * t.passes * e / (t.every ?? 1);
  }
  async function Up(t = {}) {
    var _a2, _b2, _c2, _d2, _e2, _f2;
    var e;
    (function() {
      var _a3;
      function s(B) {
        B = B.split("-")[0];
        for (var oe = B.split(".").slice(0, 3); oe.length < 3; ) oe.push("00");
        return oe = oe.map((xe, Ne, De) => xe.padStart(2, "0")), oe.join("");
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
    var n = t, r = !!globalThis.window, i = !!globalThis.WorkerGlobalScope, o = ((_b2 = (_a2 = globalThis.process) == null ? void 0 : _a2.versions) == null ? void 0 : _b2.node) && ((_c2 = globalThis.process) == null ? void 0 : _c2.type) != "renderer", c = !r && !o && !i;
    if (o) {
      const { createRequire: s } = await xp(async () => {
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
        async function oe(Te, Ke) {
          if (d) {
            var pt = u("fs").readFileSync(Te);
            return new Uint8Array(pt).buffer;
          }
          n.dataFileDownloads || (n.dataFileDownloads = {});
          try {
            var Pt = await fetch(Te);
          } catch (Zn) {
            throw new Error(`Network Error: ${Te}`, {
              e: Zn
            });
          }
          if (!Pt.ok) throw new Error(`${Pt.status}: ${Pt.url}`);
          const wt = [], Ot = Pt.headers, Yt = Number(Ot.get("Content-Length") || Ke);
          let mn = 0;
          n.setStatus && n.setStatus("Downloading data...");
          const In = Pt.body.getReader();
          for (; ; ) {
            var { done: Xt, value: di } = await In.read();
            if (Xt) break;
            wt.push(di), mn += di.length, n.dataFileDownloads[Te] = {
              loaded: mn,
              total: Yt
            };
            let Zn = 0, Ds = 0;
            for (const Ac of Object.values(n.dataFileDownloads)) Zn += Ac.loaded, Ds += Ac.total;
            n.setStatus && n.setStatus(`Downloading data... (${Zn}/${Ds})`);
          }
          const Hi = new Uint8Array(wt.map((Zn) => Zn.length).reduce((Zn, Ds) => Zn + Ds, 0));
          let Ec = 0;
          for (const Zn of wt) Hi.set(Zn, Ec), Ec += Zn.length;
          return Hi.buffer;
        }
        var xe, Ne = n.getPreloadedPackage && n.getPreloadedPackage(F, B);
        Ne || (xe = oe(F, B));
        async function De(Te) {
          function Ke(Ot, Yt) {
            if (!Ot) throw new Error(Yt);
          }
          Te.FS_createPath("/", "cities", true, true);
          for (var pt of w.files) {
            var Pt = pt.filename;
            Te.addRunDependency(`fp ${Pt}`);
          }
          async function wt(Ot) {
            Ke(Ot, "Loading data file failed."), Ke(Ot.constructor.name === ArrayBuffer.name, "bad input to processPackageData " + Ot.constructor.name);
            var Yt = new Uint8Array(Ot);
            for (var mn of w.files) {
              var In = mn.filename, Xt = Yt.subarray(mn.start, mn.end);
              Te.FS_createDataFile(In, null, Xt, true, true, true), Te.removeRunDependency(`fp ${In}`);
            }
            Te.removeRunDependency("datafile_build/micropolisengine.data");
          }
          Te.addRunDependency("datafile_build/micropolisengine.data"), Te.preloadResults || (Te.preloadResults = {}), Te.preloadResults[_] = {
            fromCache: false
          }, Ne || (Ne = await xe), wt(Ne);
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
    var h = n.preRun.slice();
    if (!n.preRun) throw "Module.preRun should exist because file support used it; did a pre-js delete it?";
    h.forEach((s) => {
      if (n.preRun.indexOf(s) < 0) throw "All preRun tasks that exist before user pre-js code should remain after; did you replace Module or modify Module.preRun?";
    });
    var f = (s, l) => {
      throw l;
    }, y = import.meta.url, v = "";
    function g(s) {
      return n.locateFile ? n.locateFile(s, v) : v + s;
    }
    var k, x;
    if (o) {
      if (!(((_e2 = (_d2 = globalThis.process) == null ? void 0 : _d2.versions) == null ? void 0 : _e2.node) && ((_f2 = globalThis.process) == null ? void 0 : _f2.type) != "renderer")) throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");
      var b = u("node:fs");
      y.startsWith("file:") && (v = u("node:path").dirname(u("node:url").fileURLToPath(y)) + "/"), x = (l) => {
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
        v = new URL(".", y).href;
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
    var M;
    globalThis.WebAssembly || C("no native wasm support detected");
    var U = false;
    function T(s, l) {
      s || fe("Assertion failed" + (l ? ": " + l : ""));
    }
    var L = (s) => s.startsWith("file://");
    function O() {
      var s = na();
      T((s & 3) == 0), s == 0 && (s += 4), j[s >> 2] = 34821223, j[s + 4 >> 2] = 2310721022, j[0] = 1668509029;
    }
    function z() {
      if (!U) {
        var s = na();
        s == 0 && (s += 4);
        var l = j[s >> 2], d = j[s + 4 >> 2];
        (l != 34821223 || d != 2310721022) && fe(`Stack overflow! Stack cookie has been overwritten at ${Ve(s)}, expected hex dwords 0x89BACDFE and 0x2135467, but received ${Ve(d)} ${Ve(l)}`), j[0] != 1668509029 && fe("Runtime error: The application has corrupted its heap memory area (address zero)!");
      }
    }
    (() => {
      var s = new Int16Array(1), l = new Int8Array(s.buffer);
      s[0] = 25459, (l[0] !== 115 || l[1] !== 99) && fe("Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)");
    })();
    function W(s) {
      Object.getOwnPropertyDescriptor(n, s) || Object.defineProperty(n, s, {
        configurable: true,
        set() {
          fe(`Attempt to set \`Module.${s}\` after it has already been processed.  This can happen, for example, when code is injected via '--post-js' rather than '--pre-js'`);
        }
      });
    }
    function he(s) {
      return () => T(false, `call to '${s}' via reference taken before Wasm module initialization`);
    }
    function me(s) {
      Object.getOwnPropertyDescriptor(n, s) && fe(`\`Module.${s}\` was supplied but \`${s}\` not included in INCOMING_MODULE_JS_API`);
    }
    function we(s) {
      return s === "FS_createPath" || s === "FS_createDataFile" || s === "FS_createPreloadedFile" || s === "FS_preloadFile" || s === "FS_unlink" || s === "addRunDependency" || s === "FS_createLazyFile" || s === "FS_createDevice" || s === "removeRunDependency";
    }
    function Q(s) {
      pe(s);
    }
    function pe(s) {
      Object.getOwnPropertyDescriptor(n, s) || Object.defineProperty(n, s, {
        configurable: true,
        get() {
          var l = `'${s}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)`;
          we(s) && (l += ". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"), fe(l);
        }
      });
    }
    var Pe, ye, Ue = false;
    function se() {
      var s = Fs.buffer;
      Ce = new Int8Array(s), Z = new Int16Array(s), We = new Uint8Array(s), n.HEAPU16 = ce = new Uint16Array(s), re = new Int32Array(s), j = new Uint32Array(s), Je = new Float32Array(s), G = new Float64Array(s), Fe = new BigInt64Array(s), qe = new BigUint64Array(s);
    }
    T(globalThis.Int32Array && globalThis.Float64Array && Int32Array.prototype.subarray && Int32Array.prototype.set, "JS engine does not provide full typed array support");
    function be() {
      if (n.preRun) for (typeof n.preRun == "function" && (n.preRun = [
        n.preRun
      ]); n.preRun.length; ) _e(n.preRun.shift());
      W("preRun"), ze(Y);
    }
    function ke() {
      T(!Ue), Ue = true, z(), !n.noFSInit && !m.initialized && m.init(), ui.__wasm_call_ctors(), m.ignorePermissions = false;
    }
    function ie() {
      if (z(), n.postRun) for (typeof n.postRun == "function" && (n.postRun = [
        n.postRun
      ]); n.postRun.length; ) rt(n.postRun.shift());
      W("postRun"), ze(et);
    }
    function fe(s) {
      var _a3;
      (_a3 = n.onAbort) == null ? void 0 : _a3.call(n, s), s = `Aborted(${s})`, C(s), U = true;
      var l = new WebAssembly.RuntimeError(s);
      throw ye == null ? void 0 : ye(l), l;
    }
    function q(s, l) {
      return (...d) => {
        T(Ue, `native function \`${s}\` called before runtime initialization`);
        var p = ui[s];
        return T(p, `exported native function \`${s}\` not found`), T(d.length <= l, `native function \`${s}\` called with ${d.length} args but expects ${l}`), p(...d);
      };
    }
    var ge;
    function Le() {
      return n.locateFile ? g("micropolisengine.wasm") : new URL("" + new URL("../assets/micropolisengine.B441rtZA.wasm", import.meta.url).href, import.meta.url).href;
    }
    function Ee(s) {
      if (s == ge && M) return new Uint8Array(M);
      if (x) return x(s);
      throw "both async and sync fetching of the wasm failed";
    }
    async function H(s) {
      if (!M) try {
        var l = await k(s);
        return new Uint8Array(l);
      } catch {
      }
      return Ee(s);
    }
    async function Ae(s, l) {
      try {
        var d = await H(s), p = await WebAssembly.instantiate(d, l);
        return p;
      } catch (w) {
        C(`failed to asynchronously prepare wasm: ${w}`), L(s) && C(`warning: Loading from a file URI (${s}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`), fe(w);
      }
    }
    async function Re(s, l, d) {
      if (!s && !o) try {
        var p = fetch(l, {
          credentials: "same-origin"
        }), w = await WebAssembly.instantiateStreaming(p, d);
        return w;
      } catch (_) {
        C(`wasm streaming compile failed: ${_}`), C("falling back to ArrayBuffer instantiation");
      }
      return Ae(l, d);
    }
    function Qe() {
      var s = {
        env: xc,
        wasi_snapshot_preview1: xc
      };
      return s;
    }
    async function ne() {
      function s(R, F) {
        return ui = R.exports, cp(ui), se(), ui;
      }
      var l = n;
      function d(R) {
        return T(n === l, "the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?"), l = null, s(R.instance);
      }
      var p = Qe();
      if (n.instantiateWasm) return new Promise((R, F) => {
        try {
          n.instantiateWasm(p, (B, oe) => {
            R(s(B, oe));
          });
        } catch (B) {
          C(`Module.instantiateWasm callback failed with error: ${B}`), F(B);
        }
      });
      ge ?? (ge = Le());
      var w = await Re(M, ge, p), _ = d(w);
      return _;
    }
    class D {
      constructor(l) {
        __publicField(this, "name", "ExitStatus");
        this.message = `Program terminated with exit(${l})`, this.status = l;
      }
    }
    var Z, re, Fe, Ce, Je, G, ce, j, qe, We, ze = (s) => {
      for (; s.length > 0; ) s.shift()(n);
    }, et = [], rt = (s) => et.push(s), Y = [], _e = (s) => Y.push(s), $e = true;
    function Ve(s) {
      return T(typeof s == "number", `ptrToString expects a number, got ${typeof s}`), s >>>= 0, "0x" + s.toString(16).padStart(8, "0");
    }
    var at = (s) => {
      at.shown || (at.shown = {}), at.shown[s] || (at.shown[s] = 1, o && (s = "warning: " + s), C(s));
    }, ft = globalThis.TextDecoder && new TextDecoder(), Me = (s, l, d, p) => {
      var w = l + d;
      if (p) return w;
      for (; s[l] && !(l >= w); ) ++l;
      return l;
    }, Se = (s, l = 0, d, p) => {
      var w = Me(s, l, d, p);
      if (w - l > 16 && s.buffer && ft) return ft.decode(s.subarray(l, w));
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
        if ((R & 240) == 224 ? R = (R & 15) << 12 | F << 6 | B : ((R & 248) != 240 && at(`Invalid UTF-8 leading byte ${Ve(R)} encountered when deserializing a UTF-8 string in wasm memory to a JS string!`), R = (R & 7) << 18 | F << 12 | B << 6 | s[l++] & 63), R < 65536) _ += String.fromCharCode(R);
        else {
          var oe = R - 65536;
          _ += String.fromCharCode(55296 | oe >> 10, 56320 | oe & 1023);
        }
      }
      return _;
    }, lt = (s, l, d) => (T(typeof s == "number", `UTF8ToString expects a number (got ${typeof s})`), s ? Se(We, s, l, d) : ""), qt = (s, l, d, p) => fe(`Assertion failed: ${lt(s)}, at: ` + [
      l ? lt(l) : "unknown filename",
      d,
      p ? lt(p) : "unknown function"
    ]);
    class ht {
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
        l = l ? 1 : 0, Ce[this.ptr + 12] = l;
      }
      get_caught() {
        return Ce[this.ptr + 12] != 0;
      }
      set_rethrown(l) {
        l = l ? 1 : 0, Ce[this.ptr + 13] = l;
      }
      get_rethrown() {
        return Ce[this.ptr + 13] != 0;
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
    var jt = (s, l, d) => {
      var p = new ht(s);
      p.init(l, d), T(false, "Exception thrown, but exception catching is not enabled. Compile with -sNO_DISABLE_EXCEPTION_CATCHING or -sEXCEPTION_CATCHING_ALLOWED=[..] to catch.");
    }, Jt = () => {
      T(mt.varargs != null);
      var s = re[+mt.varargs >> 2];
      return mt.varargs += 4, s;
    }, Kt = Jt, tt = {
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
        var l = tt.isAbs(s), d = s.slice(-1) === "/";
        return s = tt.normalizeArray(s.split("/").filter((p) => !!p), !l).join("/"), !s && !l && (s = "."), s && d && (s += "/"), (l ? "/" : "") + s;
      },
      dirname: (s) => {
        var l = tt.splitPath(s), d = l[0], p = l[1];
        return !d && !p ? "." : (p && (p = p.slice(0, -1)), d + p);
      },
      basename: (s) => s && s.match(/([^\/]+|\/)\/*$/)[1],
      join: (...s) => tt.normalize(s.join("/")),
      join2: (s, l) => tt.normalize(s + "/" + l)
    }, Gt = () => {
      if (o) {
        var s = u("node:crypto");
        return (l) => s.randomFillSync(l);
      }
      return (l) => (crypto.getRandomValues(l), 0);
    }, ln = (s) => (ln = Gt())(s), dn = {
      resolve: (...s) => {
        for (var l = "", d = false, p = s.length - 1; p >= -1 && !d; p--) {
          var w = p >= 0 ? s[p] : m.cwd();
          if (typeof w != "string") throw new TypeError("Arguments to path.resolve must be strings");
          if (!w) return "";
          l = w + "/" + l, d = tt.isAbs(w);
        }
        return l = tt.normalizeArray(l.split("/").filter((_) => !!_), !d).join("/"), (d ? "/" : "") + l || ".";
      },
      relative: (s, l) => {
        s = dn.resolve(s).slice(1), l = dn.resolve(l).slice(1);
        function d(oe) {
          for (var xe = 0; xe < oe.length && oe[xe] === ""; xe++) ;
          for (var Ne = oe.length - 1; Ne >= 0 && oe[Ne] === ""; Ne--) ;
          return xe > Ne ? [] : oe.slice(xe, Ne - xe + 1);
        }
        for (var p = d(s.split("/")), w = d(l.split("/")), _ = Math.min(p.length, w.length), R = _, F = 0; F < _; F++) if (p[F] !== w[F]) {
          R = F;
          break;
        }
        for (var B = [], F = R; F < p.length; F++) B.push("..");
        return B = B.concat(w.slice(R)), B.join("/");
      }
    }, cn = [], Zt = (s) => {
      for (var l = 0, d = 0; d < s.length; ++d) {
        var p = s.charCodeAt(d);
        p <= 127 ? l++ : p <= 2047 ? l += 2 : p >= 55296 && p <= 57343 ? (l += 4, ++d) : l += 3;
      }
      return l;
    }, Pn = (s, l, d, p) => {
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
          F > 1114111 && at(`Invalid Unicode code point ${Ve(F)} encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF).`), l[d++] = 240 | F >> 18, l[d++] = 128 | F >> 12 & 63, l[d++] = 128 | F >> 6 & 63, l[d++] = 128 | F & 63, R++;
        }
      }
      return l[d] = 0, d - w;
    }, Tn = (s, l, d) => {
      var p = Zt(s) + 1, w = new Array(p), _ = Pn(s, w, 0, w.length);
      return w.length = _, w;
    }, Gn = () => {
      var _a3;
      if (!cn.length) {
        var s = null;
        if (o) {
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
        cn = Tn(s);
      }
      return cn.shift();
    }, yn = {
      ttys: [],
      init() {
      },
      shutdown() {
      },
      register(s, l) {
        yn.ttys[s] = {
          input: [],
          output: [],
          ops: l
        }, m.registerDevice(s, yn.stream_ops);
      },
      stream_ops: {
        open(s) {
          var l = yn.ttys[s.node.rdev];
          if (!l) throw new m.ErrnoError(43);
          s.tty = l, s.seekable = false;
        },
        close(s) {
          s.tty.ops.fsync(s.tty);
        },
        fsync(s) {
          s.tty.ops.fsync(s.tty);
        },
        read(s, l, d, p, w) {
          if (!s.tty || !s.tty.ops.get_char) throw new m.ErrnoError(60);
          for (var _ = 0, R = 0; R < p; R++) {
            var F;
            try {
              F = s.tty.ops.get_char(s.tty);
            } catch {
              throw new m.ErrnoError(29);
            }
            if (F === void 0 && _ === 0) throw new m.ErrnoError(6);
            if (F == null) break;
            _++, l[d + R] = F;
          }
          return _ && (s.node.atime = Date.now()), _;
        },
        write(s, l, d, p, w) {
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
          return Gn();
        },
        put_char(s, l) {
          l === null || l === 10 ? (E(Se(s.output)), s.output = []) : l != 0 && s.output.push(l);
        },
        fsync(s) {
          var _a3;
          ((_a3 = s.output) == null ? void 0 : _a3.length) > 0 && (E(Se(s.output)), s.output = []);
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
          l === null || l === 10 ? (C(Se(s.output)), s.output = []) : l != 0 && s.output.push(l);
        },
        fsync(s) {
          var _a3;
          ((_a3 = s.output) == null ? void 0 : _a3.length) > 0 && (C(Se(s.output)), s.output = []);
        }
      }
    }, ot = (s) => {
      fe("internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported");
    }, Oe = {
      ops_table: null,
      mount(s) {
        return Oe.createNode(null, "/", 16895, 0);
      },
      createNode(s, l, d, p) {
        if (m.isBlkdev(d) || m.isFIFO(d)) throw new m.ErrnoError(63);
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
            stream: m.chrdev_stream_ops
          }
        });
        var w = m.createNode(s, l, d, p);
        return m.isDir(w.mode) ? (w.node_ops = Oe.ops_table.dir.node, w.stream_ops = Oe.ops_table.dir.stream, w.contents = {}) : m.isFile(w.mode) ? (w.node_ops = Oe.ops_table.file.node, w.stream_ops = Oe.ops_table.file.stream, w.usedBytes = 0, w.contents = Oe.emptyFileContents ?? (Oe.emptyFileContents = new Uint8Array(0))) : m.isLink(w.mode) ? (w.node_ops = Oe.ops_table.link.node, w.stream_ops = Oe.ops_table.link.stream) : m.isChrdev(w.mode) && (w.node_ops = Oe.ops_table.chrdev.node, w.stream_ops = Oe.ops_table.chrdev.stream), w.atime = w.mtime = w.ctime = Date.now(), s && (s.contents[l] = w, s.atime = s.mtime = s.ctime = w.atime), w;
      },
      getFileDataAsTypedArray(s) {
        return T(m.isFile(s.mode), "getFileDataAsTypedArray called on non-file"), s.contents.subarray(0, s.usedBytes);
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
          return l.dev = m.isChrdev(s.mode) ? s.id : 1, l.ino = s.id, l.mode = s.mode, l.nlink = 1, l.uid = 0, l.gid = 0, l.rdev = s.rdev, m.isDir(s.mode) ? l.size = 4096 : m.isFile(s.mode) ? l.size = s.usedBytes : m.isLink(s.mode) ? l.size = s.link.length : l.size = 0, l.atime = new Date(s.atime), l.mtime = new Date(s.mtime), l.ctime = new Date(s.ctime), l.blksize = 4096, l.blocks = Math.ceil(l.size / l.blksize), l;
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
          throw new m.ErrnoError(44);
        },
        mknod(s, l, d, p) {
          return Oe.createNode(s, l, d, p);
        },
        rename(s, l, d) {
          var p;
          try {
            p = m.lookupNode(l, d);
          } catch {
          }
          if (p) {
            if (m.isDir(s.mode)) for (var w in p.contents) throw new m.ErrnoError(55);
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
          var p = Oe.createNode(s, l, 41471, 0);
          return p.link = d, p;
        },
        readlink(s) {
          if (!m.isLink(s.mode)) throw new m.ErrnoError(28);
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
          if (T(l.subarray, "FS.write expects a TypedArray"), l.buffer === Ce.buffer && (_ = false), !p) return 0;
          var R = s.node;
          return R.mtime = R.ctime = Date.now(), _ ? (T(w === 0, "canOwn must imply no weird position inside the file"), R.contents = l.subarray(d, d + p), R.usedBytes = p) : R.usedBytes === 0 && w === 0 ? (R.contents = l.slice(d, d + p), R.usedBytes = p) : (Oe.expandFileStorage(R, w + p), R.contents.set(l.subarray(d, d + p), w), R.usedBytes = Math.max(R.usedBytes, w + p)), p;
        },
        llseek(s, l, d) {
          var p = l;
          if (d === 1 ? p += s.position : d === 2 && m.isFile(s.node.mode) && (p += s.node.usedBytes), p < 0) throw new m.ErrnoError(28);
          return p;
        },
        mmap(s, l, d, p, w) {
          if (!m.isFile(s.node.mode)) throw new m.ErrnoError(43);
          var _, R, F = s.node.contents;
          if (!(w & 2) && F.buffer === Ce.buffer) R = false, _ = F.byteOffset;
          else {
            if (R = true, _ = ot(), !_) throw new m.ErrnoError(48);
            F && ((d > 0 || d + l < F.length) && (F.subarray ? F = F.subarray(d, d + l) : F = Array.prototype.slice.call(F, d, d + l)), Ce.set(F, _));
          }
          return {
            ptr: _,
            allocated: R
          };
        },
        msync(s, l, d, p, w) {
          return Oe.stream_ops.write(s, l, 0, p, d, false), 0;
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
    }, un = (s) => (typeof s == "string" && (s = Tn(s)), s.subarray || (s = new Uint8Array(s)), s), fn = (s, l) => {
      var d = 0;
      return s && (d |= 365), l && (d |= 146), d;
    }, Xn = (s) => lt(_c(s)), Tr = {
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
    }, $ = async (s) => {
      var l = await k(s);
      return T(l, `Loading data file "${s}" failed (no arrayBuffer).`), new Uint8Array(l);
    }, ae = (...s) => m.createDataFile(...s), Be = (s) => {
      for (var l = s; ; ) {
        if (!He[s]) return s;
        s = l + Math.random();
      }
    }, Xe = 0, nt = null, He = {}, yt = null, Et = (s) => {
      var _a3;
      if (Xe--, (_a3 = n.monitorRunDependencies) == null ? void 0 : _a3.call(n, Xe), T(s, "removeRunDependency requires an ID"), T(He[s]), delete He[s], Xe == 0 && (yt !== null && (clearInterval(yt), yt = null), nt)) {
        var l = nt;
        nt = null, l();
      }
    }, hn = (s) => {
      var _a3, _b3;
      Xe++, (_a3 = n.monitorRunDependencies) == null ? void 0 : _a3.call(n, Xe), T(s, "addRunDependency requires an ID"), T(!He[s]), He[s] = 1, yt === null && globalThis.setInterval && (yt = setInterval(() => {
        if (U) {
          clearInterval(yt), yt = null;
          return;
        }
        var l = false;
        for (var d in He) l || (l = true, C("still waiting on run dependencies:")), C(`dependency: ${d}`);
        l && C("(end of list)");
      }, 1e4), (_b3 = yt.unref) == null ? void 0 : _b3.call(yt));
    }, nn = [], or = async (s, l) => {
      typeof Browser < "u" && Browser.init();
      for (var d of nn) if (d.canHandle(l)) return T(d.handle.constructor.name === "AsyncFunction", "Filesystem plugin handlers must be async functions (See #24914)"), d.handle(s, l);
      return s;
    }, Bn = async (s, l, d, p, w, _, R, F) => {
      var B = l ? dn.resolve(tt.join2(s, l)) : s, oe = Be(`cp ${B}`);
      hn(oe);
      try {
        var xe = d;
        typeof d == "string" && (xe = await $(d)), xe = await or(xe, B), F == null ? void 0 : F(), _ || ae(s, l, xe, p, w, R);
      } finally {
        Et(oe);
      }
    }, pn = (s, l, d, p, w, _, R, F, B, oe) => {
      Bn(s, l, d, p, w, F, B, oe).then(_).catch(R);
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
          super(Ue ? Xn(s) : "");
          __publicField(this, "name", "ErrnoError");
          this.errno = s;
          for (var l in Tr) if (Tr[l] === s) {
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
        l.follow_mount ?? (l.follow_mount = true), tt.isAbs(s) || (s = m.cwd() + "/" + s);
        e: for (var d = 0; d < 40; d++) {
          for (var p = s.split("/").filter((oe) => !!oe), w = m.root, _ = "/", R = 0; R < p.length; R++) {
            var F = R === p.length - 1;
            if (F && l.parent) break;
            if (p[R] !== ".") {
              if (p[R] === "..") {
                if (_ = tt.dirname(_), m.isRoot(w)) {
                  s = _ + "/" + p.slice(R + 1).join("/"), d--;
                  continue e;
                } else w = w.parent;
                continue;
              }
              _ = tt.join2(_, p[R]);
              try {
                w = m.lookupNode(w, p[R]);
              } catch (oe) {
                if ((oe == null ? void 0 : oe.errno) === 44 && F && l.noent_okay) return {
                  path: _
                };
                throw oe;
              }
              if (m.isMountpoint(w) && (!F || l.follow_mount) && (w = w.mounted.root), m.isLink(w.mode) && (!F || l.follow)) {
                if (!w.node_ops.readlink) throw new m.ErrnoError(52);
                var B = w.node_ops.readlink(w);
                tt.isAbs(B) || (B = tt.dirname(_) + "/" + B), s = B + "/" + p.slice(R + 1).join("/");
                continue e;
              }
            }
          }
          return {
            path: _,
            node: w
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
        for (var p = m.hashName(s.id, l), w = m.nameTable[p]; w; w = w.name_next) {
          var _ = w.name;
          if (w.parent.id === s.id && _ === l) return w;
        }
        return m.lookup(s, l);
      },
      createNode(s, l, d, p) {
        T(typeof s == "object");
        var w = new m.FSNode(s, l, d, p);
        return m.hashAddNode(w), w;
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
        var w = m.nodePermissions(s, "wx");
        if (w) return w;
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
        return T(l >= -1), s = Object.assign(new m.FSStream(), s), l == -1 && (l = m.nextfd()), s.fd = l, m.streams[l] = s, s;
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
        var p = s == null ? void 0 : s.stream_ops.setattr, w = p ? s : l;
        p ?? (p = l.node_ops.setattr), m.checkOpExists(p, 63), p(w, d);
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
        typeof s == "function" && (l = s, s = false), m.syncFSRequests++, m.syncFSRequests > 1 && C(`warning: ${m.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);
        var d = m.getMounts(m.root.mount), p = 0;
        function w(F) {
          return T(m.syncFSRequests > 0), m.syncFSRequests--, l(F);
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
        if (p && m.root) throw new m.ErrnoError(10);
        if (!p && !w) {
          var R = m.lookupPath(d, {
            follow_mount: false
          });
          if (d = R.path, _ = R.node, m.isMountpoint(_)) throw new m.ErrnoError(10);
          if (!m.isDir(_.mode)) throw new m.ErrnoError(54);
        }
        var F = {
          type: s,
          opts: l,
          mountpoint: d,
          mounts: []
        }, B = s.mount(F);
        return B.mount = F, F.root = B, p ? m.root = B : _ && (_.mounted = F, _.mount && _.mount.mounts.push(F)), B;
      },
      unmount(s) {
        var l = m.lookupPath(s, {
          follow_mount: false
        });
        if (!m.isMountpoint(l.node)) throw new m.ErrnoError(28);
        var d = l.node, p = d.mounted, w = m.getMounts(p);
        for (var [_, R] of Object.entries(m.nameTable)) for (; R; ) {
          var F = R.name_next;
          w.includes(R.mount) && m.destroyNode(R), R = F;
        }
        d.mounted = null;
        var B = d.mount.mounts.indexOf(p);
        T(B !== -1), d.mount.mounts.splice(B, 1);
      },
      lookup(s, l) {
        return s.node_ops.lookup(s, l);
      },
      mknod(s, l, d) {
        var p = m.lookupPath(s, {
          parent: true
        }), w = p.node, _ = tt.basename(s);
        if (!_) throw new m.ErrnoError(28);
        if (_ === "." || _ === "..") throw new m.ErrnoError(20);
        var R = m.mayCreate(w, _);
        if (R) throw new m.ErrnoError(R);
        if (!w.node_ops.mknod) throw new m.ErrnoError(63);
        return w.node_ops.mknod(w, _, l, d);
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
        for (var w of d) if (w) {
          (p || tt.isAbs(s)) && (p += "/"), p += w;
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
        if (!dn.resolve(s)) throw new m.ErrnoError(44);
        var d = m.lookupPath(l, {
          parent: true
        }), p = d.node;
        if (!p) throw new m.ErrnoError(44);
        var w = tt.basename(l), _ = m.mayCreate(p, w);
        if (_) throw new m.ErrnoError(_);
        if (!p.node_ops.symlink) throw new m.ErrnoError(63);
        return p.node_ops.symlink(p, w, s);
      },
      rename(s, l) {
        var d = tt.dirname(s), p = tt.dirname(l), w = tt.basename(s), _ = tt.basename(l), R, F, B;
        if (R = m.lookupPath(s, {
          parent: true
        }), F = R.node, R = m.lookupPath(l, {
          parent: true
        }), B = R.node, !F || !B) throw new m.ErrnoError(44);
        if (F.mount !== B.mount) throw new m.ErrnoError(75);
        var oe = m.lookupNode(F, w), xe = dn.relative(s, p);
        if (xe.charAt(0) !== ".") throw new m.ErrnoError(28);
        if (xe = dn.relative(l, d), xe.charAt(0) !== ".") throw new m.ErrnoError(55);
        var Ne;
        try {
          Ne = m.lookupNode(B, _);
        } catch {
        }
        if (oe !== Ne) {
          var De = m.isDir(oe.mode), Te = m.mayDelete(F, w, De);
          if (Te) throw new m.ErrnoError(Te);
          if (Te = Ne ? m.mayDelete(B, _, De) : m.mayCreate(B, _), Te) throw new m.ErrnoError(Te);
          if (!F.node_ops.rename) throw new m.ErrnoError(63);
          if (m.isMountpoint(oe) || Ne && m.isMountpoint(Ne)) throw new m.ErrnoError(10);
          if (B !== F && (Te = m.nodePermissions(F, "w"), Te)) throw new m.ErrnoError(Te);
          m.hashRemoveNode(oe);
          try {
            F.node_ops.rename(oe, B, _), oe.parent = B;
          } catch (Ke) {
            throw Ke;
          } finally {
            m.hashAddNode(oe);
          }
        }
      },
      rmdir(s) {
        var l = m.lookupPath(s, {
          parent: true
        }), d = l.node, p = tt.basename(s), w = m.lookupNode(d, p), _ = m.mayDelete(d, p, true);
        if (_) throw new m.ErrnoError(_);
        if (!d.node_ops.rmdir) throw new m.ErrnoError(63);
        if (m.isMountpoint(w)) throw new m.ErrnoError(10);
        d.node_ops.rmdir(d, p), m.destroyNode(w);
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
        var p = tt.basename(s), w = m.lookupNode(d, p), _ = m.mayDelete(d, p, false);
        if (_) throw new m.ErrnoError(_);
        if (!d.node_ops.unlink) throw new m.ErrnoError(63);
        if (m.isMountpoint(w)) throw new m.ErrnoError(10);
        d.node_ops.unlink(d, p), m.destroyNode(w);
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
        }), p = d.node, w = m.checkOpExists(p.node_ops.getattr, 63);
        return w(p);
      },
      fstat(s) {
        var l = m.getStreamChecked(s), d = l.node, p = l.stream_ops.getattr, w = p ? l : d;
        return p ?? (p = d.node_ops.getattr), m.checkOpExists(p, 63), p(w);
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
          var w = m.lookupPath(s, {
            follow: !d
          });
          p = w.node;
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
        var w;
        if (typeof s == "string") {
          var _ = m.lookupPath(s, {
            follow: !p
          });
          w = _.node;
        } else w = s;
        m.doChown(null, w, p);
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
        }), w = p.node, _ = m.checkOpExists(w.node_ops.setattr, 63);
        _(w, {
          atime: l,
          mtime: d
        });
      },
      open(s, l, d = 438) {
        if (s === "") throw new m.ErrnoError(44);
        l = Vt(l), l & 64 ? d = d & 4095 | 32768 : d = 0;
        var p, w;
        if (typeof s == "object") p = s;
        else {
          w = s.endsWith("/");
          var _ = m.lookupPath(s, {
            follow: !(l & 131072),
            noent_okay: true
          });
          p = _.node, s = _.path;
        }
        var R = false;
        if (l & 64) if (p) {
          if (l & 128) throw new m.ErrnoError(20);
        } else {
          if (w) throw new m.ErrnoError(31);
          p = m.mknod(s, d | 511, 0), R = true;
        }
        if (!p) throw new m.ErrnoError(44);
        if (m.isChrdev(p.mode) && (l &= -513), l & 65536 && !m.isDir(p.mode)) throw new m.ErrnoError(54);
        if (!R) {
          var F = m.mayOpen(p, l);
          if (F) throw new m.ErrnoError(F);
        }
        l & 512 && !R && m.truncate(p, 0), l &= -131713;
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
        return B.stream_ops.open && B.stream_ops.open(B), R && m.chmod(p, d & 511), B;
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
      read(s, l, d, p, w) {
        if (T(d >= 0), p < 0 || w < 0) throw new m.ErrnoError(28);
        if (m.isClosed(s)) throw new m.ErrnoError(8);
        if ((s.flags & 2097155) === 1) throw new m.ErrnoError(8);
        if (m.isDir(s.node.mode)) throw new m.ErrnoError(31);
        if (!s.stream_ops.read) throw new m.ErrnoError(28);
        var _ = typeof w < "u";
        if (!_) w = s.position;
        else if (!s.seekable) throw new m.ErrnoError(70);
        var R = s.stream_ops.read(s, l, d, p, w);
        return _ || (s.position += R), R;
      },
      write(s, l, d, p, w, _) {
        if (T(d >= 0), T(l.subarray, "FS.write expects a TypedArray"), p < 0 || w < 0) throw new m.ErrnoError(28);
        if (m.isClosed(s)) throw new m.ErrnoError(8);
        if (!(s.flags & 2097155)) throw new m.ErrnoError(8);
        if (m.isDir(s.node.mode)) throw new m.ErrnoError(31);
        if (!s.stream_ops.write) throw new m.ErrnoError(28);
        s.seekable && s.flags & 1024 && m.llseek(s, 0, 2);
        var R = typeof w < "u";
        if (!R) w = s.position;
        else if (!s.seekable) throw new m.ErrnoError(70);
        var F = s.stream_ops.write(s, l, d, p, w, _);
        return R || (s.position += F), F;
      },
      mmap(s, l, d, p, w) {
        if (p & 2 && !(w & 2) && (s.flags & 2097155) !== 2) throw new m.ErrnoError(2);
        if ((s.flags & 2097155) === 1) throw new m.ErrnoError(2);
        if (!s.stream_ops.mmap) throw new m.ErrnoError(43);
        if (!l) throw new m.ErrnoError(28);
        return s.stream_ops.mmap(s, l, d, p, w);
      },
      msync(s, l, d, p, w) {
        return T(d >= 0), s.stream_ops.msync ? s.stream_ops.msync(s, l, d, p, w) : 0;
      },
      ioctl(s, l, d) {
        if (!s.stream_ops.ioctl) throw new m.ErrnoError(59);
        return s.stream_ops.ioctl(s, l, d);
      },
      readFile(s, l = {}) {
        l.flags = l.flags || 0, l.encoding = l.encoding || "binary", l.encoding !== "utf8" && l.encoding !== "binary" && fe(`Invalid encoding type "${l.encoding}"`);
        var d = m.open(s, l.flags), p = m.stat(s), w = p.size, _ = new Uint8Array(w);
        return m.read(d, _, 0, w, 0), l.encoding === "utf8" && (_ = Se(_)), m.close(d), _;
      },
      writeFile(s, l, d = {}) {
        d.flags = d.flags || 577;
        var p = m.open(s, d.flags, d.mode);
        l = un(l), m.write(p, l, 0, l.byteLength, void 0, d.canOwn), m.close(p);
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
          write: (p, w, _, R, F) => R,
          llseek: () => 0
        }), m.mkdev("/dev/null", m.makedev(1, 3)), yn.register(m.makedev(5, 0), yn.default_tty_ops), yn.register(m.makedev(6, 0), yn.default_tty1_ops), m.mkdev("/dev/tty", m.makedev(5, 0)), m.mkdev("/dev/tty1", m.makedev(6, 0));
        var s = new Uint8Array(1024), l = 0, d = () => (l === 0 && (ln(s), l = s.byteLength), s[--l]);
        m.createDevice("/dev", "random", d), m.createDevice("/dev", "urandom", d), m.mkdir("/dev/shm"), m.mkdir("/dev/shm/tmp");
      },
      createSpecialDirectories() {
        m.mkdir("/proc");
        var s = m.mkdir("/proc/self");
        m.mkdir("/proc/self/fd"), m.mount({
          mount() {
            var l = m.createNode(s, "fd", 16895, 73);
            return l.stream_ops = {
              llseek: Oe.stream_ops.llseek
            }, l.node_ops = {
              lookup(d, p) {
                var w = +p, _ = m.getStreamChecked(w), R = {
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
                return Array.from(m.streams.entries()).filter(([d, p]) => p).map(([d, p]) => d.toString());
              }
            }, l;
          }
        }, {}, "/proc/self/fd");
      },
      createStandardStreams(s, l, d) {
        s ? m.createDevice("/dev", "stdin", s) : m.symlink("/dev/tty", "/dev/stdin"), l ? m.createDevice("/dev", "stdout", null, l) : m.symlink("/dev/tty", "/dev/stdout"), d ? m.createDevice("/dev", "stderr", null, d) : m.symlink("/dev/tty1", "/dev/stderr");
        var p = m.open("/dev/stdin", 0), w = m.open("/dev/stdout", 1), _ = m.open("/dev/stderr", 1);
        T(p.fd === 0, `invalid handle for stdin (${p.fd})`), T(w.fd === 1, `invalid handle for stdout (${w.fd})`), T(_.fd === 2, `invalid handle for stderr (${_.fd})`);
      },
      staticInit() {
        m.nameTable = new Array(4096), m.mount(Oe, {}, "/"), m.createDefaultDirectories(), m.createDefaultDevices(), m.createSpecialDirectories(), m.filesystems = {
          MEMFS: Oe
        };
      },
      init(s, l, d) {
        T(!m.initialized, "FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)"), m.initialized = true, s ?? (s = n.stdin), l ?? (l = n.stdout), d ?? (d = n.stderr), m.createStandardStreams(s, l, d);
      },
      quit() {
        m.initialized = false, ta(0);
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
          p.parentExists = true, p.parentPath = d.path, p.parentObject = d.node, p.name = tt.basename(s), d = m.lookupPath(s, {
            follow: !l
          }), p.exists = true, p.path = d.path, p.object = d.node, p.name = d.node.name, p.isRoot = d.path === "/";
        } catch (w) {
          p.error = w.errno;
        }
        return p;
      },
      createPath(s, l, d, p) {
        s = typeof s == "string" ? s : m.getPath(s);
        for (var w = l.split("/").reverse(); w.length; ) {
          var _ = w.pop();
          if (_) {
            var R = tt.join2(s, _);
            try {
              m.mkdir(R);
            } catch (F) {
              if (F.errno != 20) throw F;
            }
            s = R;
          }
        }
        return R;
      },
      createFile(s, l, d, p, w) {
        var _ = tt.join2(typeof s == "string" ? s : m.getPath(s), l), R = fn(p, w);
        return m.create(_, R);
      },
      createDataFile(s, l, d, p, w, _) {
        var R = l;
        s && (s = typeof s == "string" ? s : m.getPath(s), R = l ? tt.join2(s, l) : s);
        var F = fn(p, w), B = m.create(R, F);
        if (d) {
          d = un(d), m.chmod(B, F | 146);
          var oe = m.open(B, 577);
          m.write(oe, d, 0, d.length, 0, _), m.close(oe), m.chmod(B, F);
        }
      },
      createDevice(s, l, d, p) {
        var _a3;
        var w = tt.join2(typeof s == "string" ? s : m.getPath(s), l), _ = fn(!!d, !!p);
        (_a3 = m.createDevice).major ?? (_a3.major = 64);
        var R = m.makedev(m.createDevice.major++, 0);
        return m.registerDevice(R, {
          open(F) {
            F.seekable = false;
          },
          close(F) {
            var _a4;
            ((_a4 = p == null ? void 0 : p.buffer) == null ? void 0 : _a4.length) && p(10);
          },
          read(F, B, oe, xe, Ne) {
            for (var De = 0, Te = 0; Te < xe; Te++) {
              var Ke;
              try {
                Ke = d();
              } catch {
                throw new m.ErrnoError(29);
              }
              if (Ke === void 0 && De === 0) throw new m.ErrnoError(6);
              if (Ke == null) break;
              De++, B[oe + Te] = Ke;
            }
            return De && (F.node.atime = Date.now()), De;
          },
          write(F, B, oe, xe, Ne) {
            for (var De = 0; De < xe; De++) try {
              p(B[oe + De]);
            } catch {
              throw new m.ErrnoError(29);
            }
            return xe && (F.node.mtime = F.node.ctime = Date.now()), De;
          }
        }), m.mkdev(w, _, R);
      },
      forceLoadFile(s) {
        if (s.isDevice || s.isFolder || s.link || s.contents) return true;
        if (globalThis.XMLHttpRequest) fe("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");
        else try {
          s.contents = x(s.url);
        } catch {
          throw new m.ErrnoError(29);
        }
      },
      createLazyFile(s, l, d, p, w) {
        class _ {
          constructor() {
            __publicField(this, "lengthKnown", false);
            __publicField(this, "chunks", []);
          }
          get(De) {
            if (!(De > this.length - 1 || De < 0)) {
              var Te = De % this.chunkSize, Ke = De / this.chunkSize | 0;
              return this.getter(Ke)[Te];
            }
          }
          setDataGetter(De) {
            this.getter = De;
          }
          cacheLength() {
            var De = new XMLHttpRequest();
            De.open("HEAD", d, false), De.send(null), De.status >= 200 && De.status < 300 || De.status === 304 || fe("Couldn't load " + d + ". Status: " + De.status);
            var Te = Number(De.getResponseHeader("Content-length")), Ke, pt = (Ke = De.getResponseHeader("Accept-Ranges")) && Ke === "bytes", Pt = (Ke = De.getResponseHeader("Content-Encoding")) && Ke === "gzip", wt = 1024 * 1024;
            pt || (wt = Te);
            var Ot = (mn, In) => {
              mn > In && fe("invalid range (" + mn + ", " + In + ") or no bytes requested!"), In > Te - 1 && fe("only " + Te + " bytes available! programmer error!");
              var Xt = new XMLHttpRequest();
              return Xt.open("GET", d, false), Te !== wt && Xt.setRequestHeader("Range", "bytes=" + mn + "-" + In), Xt.responseType = "arraybuffer", Xt.overrideMimeType && Xt.overrideMimeType("text/plain; charset=x-user-defined"), Xt.send(null), Xt.status >= 200 && Xt.status < 300 || Xt.status === 304 || fe("Couldn't load " + d + ". Status: " + Xt.status), Xt.response !== void 0 ? new Uint8Array(Xt.response || []) : Tn(Xt.responseText || "");
            }, Yt = this;
            Yt.setDataGetter((mn) => {
              var In = mn * wt, Xt = (mn + 1) * wt - 1;
              return Xt = Math.min(Xt, Te - 1), typeof Yt.chunks[mn] > "u" && (Yt.chunks[mn] = Ot(In, Xt)), typeof Yt.chunks[mn] > "u" && fe("doXHR failed!"), Yt.chunks[mn];
            }), (Pt || !Te) && (wt = Te = 1, Te = this.getter(0).length, wt = Te, E("LazyFiles on gzip forces download of the whole file when length is accessed")), this._length = Te, this._chunkSize = wt, this.lengthKnown = true;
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
          var R = new _(), F = {
            isDevice: false,
            contents: R
          };
        } else var F = {
          isDevice: false,
          url: d
        };
        var B = m.createFile(s, l, F, p, w);
        F.contents ? B.contents = F.contents : F.url && (B.contents = null, B.url = F.url), Object.defineProperties(B, {
          usedBytes: {
            get: function() {
              return this.contents.length;
            }
          }
        });
        var oe = {};
        for (const [Ne, De] of Object.entries(B.stream_ops)) oe[Ne] = (...Te) => (m.forceLoadFile(B), De(...Te));
        function xe(Ne, De, Te, Ke, pt) {
          var Pt = Ne.node.contents;
          if (pt >= Pt.length) return 0;
          var wt = Math.min(Pt.length - pt, Ke);
          if (T(wt >= 0), Pt.slice) for (var Ot = 0; Ot < wt; Ot++) De[Te + Ot] = Pt[pt + Ot];
          else for (var Ot = 0; Ot < wt; Ot++) De[Te + Ot] = Pt.get(pt + Ot);
          return wt;
        }
        return oe.read = (Ne, De, Te, Ke, pt) => (m.forceLoadFile(B), xe(Ne, De, Te, Ke, pt)), oe.mmap = (Ne, De, Te, Ke, pt) => {
          m.forceLoadFile(B);
          var Pt = ot();
          if (!Pt) throw new m.ErrnoError(48);
          return xe(Ne, Ce, Pt, De, Te), {
            ptr: Pt,
            allocated: true
          };
        }, B.stream_ops = oe, B;
      }
    }, mt = {
      calculateAt(s, l, d) {
        if (tt.isAbs(l)) return l;
        var p;
        if (s === -100) p = m.cwd();
        else {
          var w = mt.getStreamFromFD(s);
          p = w.path;
        }
        if (l.length == 0) {
          if (!d) throw new m.ErrnoError(44);
          return p;
        }
        return p + "/" + l;
      },
      writeStat(s, l) {
        j[s >> 2] = l.dev, j[s + 4 >> 2] = l.mode, j[s + 8 >> 2] = l.nlink, j[s + 12 >> 2] = l.uid, j[s + 16 >> 2] = l.gid, j[s + 20 >> 2] = l.rdev, Fe[s + 24 >> 3] = BigInt(l.size), re[s + 32 >> 2] = 4096, re[s + 36 >> 2] = l.blocks;
        var d = l.atime.getTime(), p = l.mtime.getTime(), w = l.ctime.getTime();
        return Fe[s + 40 >> 3] = BigInt(Math.floor(d / 1e3)), j[s + 48 >> 2] = d % 1e3 * 1e3 * 1e3, Fe[s + 56 >> 3] = BigInt(Math.floor(p / 1e3)), j[s + 64 >> 2] = p % 1e3 * 1e3 * 1e3, Fe[s + 72 >> 3] = BigInt(Math.floor(w / 1e3)), j[s + 80 >> 2] = w % 1e3 * 1e3 * 1e3, Fe[s + 88 >> 3] = BigInt(l.ino), 0;
      },
      writeStatFs(s, l) {
        j[s + 4 >> 2] = l.bsize, j[s + 60 >> 2] = l.bsize, Fe[s + 8 >> 3] = BigInt(l.blocks), Fe[s + 16 >> 3] = BigInt(l.bfree), Fe[s + 24 >> 3] = BigInt(l.bavail), Fe[s + 32 >> 3] = BigInt(l.files), Fe[s + 40 >> 3] = BigInt(l.ffree), j[s + 48 >> 2] = l.fsid, j[s + 64 >> 2] = l.flags, j[s + 56 >> 2] = l.namelen;
      },
      doMsync(s, l, d, p, w) {
        if (!m.isFile(l.node.mode)) throw new m.ErrnoError(43);
        if (p & 2) return 0;
        var _ = We.slice(s, s + d);
        m.msync(l, _, w, d, p);
      },
      getStreamFromFD(s) {
        var l = m.getStreamChecked(s);
        return l;
      },
      varargs: void 0,
      getStr(s) {
        var l = lt(s);
        return l;
      }
    };
    function Er(s, l, d) {
      mt.varargs = d;
      try {
        var p = mt.getStreamFromFD(s);
        switch (l) {
          case 0: {
            var w = Jt();
            if (w < 0) return -28;
            for (; m.streams[w]; ) w++;
            var _;
            return _ = m.dupStream(p, w), _.fd;
          }
          case 1:
          case 2:
            return 0;
          case 3:
            return p.flags;
          case 4: {
            var w = Jt();
            return p.flags |= w, 0;
          }
          case 12: {
            var w = Kt(), R = 0;
            return Z[w + R >> 1] = 2, 0;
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
    function Rn(s, l, d) {
      mt.varargs = d;
      try {
        var p = mt.getStreamFromFD(s);
        switch (l) {
          case 21509:
            return p.tty ? 0 : -59;
          case 21505: {
            if (!p.tty) return -59;
            if (p.tty.ops.ioctl_tcgets) {
              var w = p.tty.ops.ioctl_tcgets(p), _ = Kt();
              re[_ >> 2] = w.c_iflag || 0, re[_ + 4 >> 2] = w.c_oflag || 0, re[_ + 8 >> 2] = w.c_cflag || 0, re[_ + 12 >> 2] = w.c_lflag || 0;
              for (var R = 0; R < 32; R++) Ce[_ + R + 17] = w.c_cc[R] || 0;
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
              for (var _ = Kt(), F = re[_ >> 2], B = re[_ + 4 >> 2], oe = re[_ + 8 >> 2], xe = re[_ + 12 >> 2], Ne = [], R = 0; R < 32; R++) Ne.push(Ce[_ + R + 17]);
              return p.tty.ops.ioctl_tcsets(p.tty, l, {
                c_iflag: F,
                c_oflag: B,
                c_cflag: oe,
                c_lflag: xe,
                c_cc: Ne
              });
            }
            return 0;
          }
          case 21519: {
            if (!p.tty) return -59;
            var _ = Kt();
            return re[_ >> 2] = 0, 0;
          }
          case 21520:
            return p.tty ? -28 : -59;
          case 21537:
          case 21531: {
            var _ = Kt();
            return m.ioctl(p, l, _);
          }
          case 21523: {
            if (!p.tty) return -59;
            if (p.tty.ops.ioctl_tiocgwinsz) {
              var De = p.tty.ops.ioctl_tiocgwinsz(p.tty), _ = Kt();
              Z[_ >> 1] = De[0], Z[_ + 2 >> 1] = De[1];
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
      } catch (Te) {
        if (typeof m > "u" || Te.name !== "ErrnoError") throw Te;
        return -Te.errno;
      }
    }
    function Hr(s, l, d, p) {
      mt.varargs = p;
      try {
        l = mt.getStr(l), l = mt.calculateAt(s, l);
        var w = p ? Jt() : 0;
        return m.open(l, d, w).fd;
      } catch (_) {
        if (typeof m > "u" || _.name !== "ErrnoError") throw _;
        return -_.errno;
      }
    }
    var N = () => fe("native code called abort()"), ue = (s) => {
      for (var l = ""; ; ) {
        var d = We[s++];
        if (!d) return l;
        l += String.fromCharCode(d);
      }
    }, Ye = {}, it = {}, At = {}, It = class extends Error {
      constructor(l) {
        super(l), this.name = "BindingError";
      }
    }, Ge = (s) => {
      throw new It(s);
    };
    function Nt(s, l, d = {}) {
      var p = l.name;
      if (s || Ge(`type "${p}" must have a positive integer typeid pointer`), it.hasOwnProperty(s)) {
        if (d.ignoreDuplicateRegistrations) return;
        Ge(`Cannot register type '${p}' twice`);
      }
      if (it[s] = l, delete At[s], Ye.hasOwnProperty(s)) {
        var w = Ye[s];
        delete Ye[s], w.forEach((_) => _());
      }
    }
    function bt(s, l, d = {}) {
      return Nt(s, l, d);
    }
    var Lt = (s, l, d) => {
      switch (l) {
        case 1:
          return d ? (p) => Ce[p] : (p) => We[p];
        case 2:
          return d ? (p) => Z[p >> 1] : (p) => ce[p >> 1];
        case 4:
          return d ? (p) => re[p >> 2] : (p) => j[p >> 2];
        case 8:
          return d ? (p) => Fe[p >> 3] : (p) => qe[p >> 3];
        default:
          throw new TypeError(`invalid integer width (${l}): ${s}`);
      }
    }, Qt = (s) => {
      if (s === null) return "null";
      var l = typeof s;
      return l === "object" || l === "array" || l === "function" ? s.toString() : "" + s;
    }, Wn = (s, l, d, p) => {
      if (l < d || l > p) throw new TypeError(`Passing a number "${Qt(l)}" from JS side to C/C++ side to an argument of type "${s}", which is outside the valid range [${d}, ${p}]!`);
    }, En = (s, l, d, p, w) => {
      l = ue(l);
      const _ = p === 0n;
      let R = (F) => F;
      if (_) {
        const F = d * 8;
        R = (B) => BigInt.asUintN(F, B), w = R(w);
      }
      bt(s, {
        name: l,
        fromWireType: R,
        toWireType: (F, B) => {
          if (typeof B == "number") B = BigInt(B);
          else if (typeof B != "bigint") throw new TypeError(`Cannot convert "${Qt(B)}" to ${l}`);
          return Wn(l, B, p, w), B;
        },
        readValueFromPointer: Lt(l, d, !_),
        destructorFunction: null
      });
    }, Ze = (s, l, d, p) => {
      l = ue(l), bt(s, {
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
    }, je = (s) => ({
      count: s.count,
      deleteScheduled: s.deleteScheduled,
      preservePointerOnDelete: s.preservePointerOnDelete,
      ptr: s.ptr,
      ptrType: s.ptrType,
      smartPtr: s.smartPtr,
      smartPtrType: s.smartPtrType
    }), St = (s) => {
      function l(d) {
        return d.$$.ptrType.registeredClass.name;
      }
      Ge(l(s) + " instance already deleted");
    }, kn = false, bn = (s) => {
    }, oi = (s) => {
      s.smartPtr ? s.smartPtrType.rawDestructor(s.smartPtr) : s.ptrType.registeredClass.rawDestructor(s.ptr);
    }, zn = (s) => {
      s.count.value -= 1;
      var l = s.count.value === 0;
      l && oi(s);
    }, Kn = (s, l, d) => {
      if (l === d) return s;
      if (d.baseClass === void 0) return null;
      var p = Kn(s, l, d.baseClass);
      return p === null ? null : d.downcast(p);
    }, ai = {}, qr = {}, As = (s, l) => {
      for (l === void 0 && Ge("ptr should not be undefined"); s.baseClass; ) l = s.upcast(l), s = s.baseClass;
      return l;
    }, Ps = (s, l) => (l = As(s, l), qr[l]), jo = class extends Error {
      constructor(l) {
        super(l), this.name = "InternalError";
      }
    }, li = (s) => {
      throw new jo(s);
    }, ar = (s, l) => {
      (!l.ptrType || !l.ptr) && li("makeClassHandle requires ptr and ptrType");
      var d = !!l.smartPtrType, p = !!l.smartPtr;
      return d !== p && li("Both smartPtrType and smartPtr must be specified"), l.count = {
        value: 1
      }, Vr(Object.create(s, {
        $$: {
          value: l,
          writable: true
        }
      }));
    };
    function Ms(s) {
      var l = this.getPointee(s);
      if (!l) return this.destructor(s), null;
      var d = Ps(this.registeredClass, l);
      if (d !== void 0) {
        if (d.$$.count.value === 0) return d.$$.ptr = l, d.$$.smartPtr = s, d.clone();
        var p = d.clone();
        return this.destructor(s), p;
      }
      function w() {
        return this.isSmartPointer ? ar(this.registeredClass.instancePrototype, {
          ptrType: this.pointeeType,
          ptr: l,
          smartPtrType: this,
          smartPtr: s
        }) : ar(this.registeredClass.instancePrototype, {
          ptrType: this,
          ptr: s
        });
      }
      var _ = this.registeredClass.getActualType(l), R = ai[_];
      if (!R) return w.call(this);
      var F;
      this.isConst ? F = R.constPointerType : F = R.pointerType;
      var B = Kn(l, this.registeredClass, F.registeredClass);
      return B === null ? w.call(this) : this.isSmartPointer ? ar(F.registeredClass.instancePrototype, {
        ptrType: F,
        ptr: B,
        smartPtrType: this,
        smartPtr: s
      }) : ar(F.registeredClass.instancePrototype, {
        ptrType: F,
        ptr: B
      });
    }
    var Vr = (s) => globalThis.FinalizationRegistry ? (kn = new FinalizationRegistry((l) => {
      console.warn(l.leakWarning), zn(l.$$);
    }), Vr = (l) => {
      var d = l.$$, p = !!d.smartPtr;
      if (p) {
        var w = {
          $$: d
        }, _ = d.ptrType.registeredClass, R = new Error(`Embind found a leaked C++ instance ${_.name} <${Ve(d.ptr)}>.
We'll free it automatically in this case, but this functionality is not reliable across various environments.
Make sure to invoke .delete() manually once you're done with the instance instead.
Originally allocated`);
        "captureStackTrace" in Error && Error.captureStackTrace(R, Ms), w.leakWarning = R.stack.replace(/^Error: /, ""), kn.register(l, w, l);
      }
      return l;
    }, bn = (l) => kn.unregister(l), Vr(s)) : (Vr = (l) => l, s), zf = () => {
      let s = Cs.prototype;
      Object.assign(s, {
        isAliasOf(d) {
          if (!(this instanceof Cs) || !(d instanceof Cs)) return false;
          var p = this.$$.ptrType.registeredClass, w = this.$$.ptr;
          d.$$ = d.$$;
          for (var _ = d.$$.ptrType.registeredClass, R = d.$$.ptr; p.baseClass; ) w = p.upcast(w), p = p.baseClass;
          for (; _.baseClass; ) R = _.upcast(R), _ = _.baseClass;
          return p === _ && w === R;
        },
        clone() {
          if (this.$$.ptr || St(this), this.$$.preservePointerOnDelete) return this.$$.count.value += 1, this;
          var d = Vr(Object.create(Object.getPrototypeOf(this), {
            $$: {
              value: je(this.$$)
            }
          }));
          return d.$$.count.value += 1, d.$$.deleteScheduled = false, d;
        },
        delete() {
          this.$$.ptr || St(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && Ge("Object already scheduled for deletion"), bn(this), zn(this.$$), this.$$.preservePointerOnDelete || (this.$$.smartPtr = void 0, this.$$.ptr = void 0);
        },
        isDeleted() {
          return !this.$$.ptr;
        },
        deleteLater() {
          return this.$$.ptr || St(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && Ge("Object already scheduled for deletion"), this.$$.deleteScheduled = true, this;
        }
      });
      const l = Symbol.dispose;
      l && (s[l] = s.delete);
    };
    function Cs() {
    }
    var Rs = (s, l) => Object.defineProperty(l, "name", {
      value: s
    }), lc = (s, l, d) => {
      if (s[l].overloadTable === void 0) {
        var p = s[l];
        s[l] = function(...w) {
          return s[l].overloadTable.hasOwnProperty(w.length) || Ge(`Function '${d}' called with an invalid number of arguments (${w.length}) - expects one of (${s[l].overloadTable})!`), s[l].overloadTable[w.length].apply(this, w);
        }, s[l].overloadTable = [], s[l].overloadTable[p.argCount] = p;
      }
    }, zi = (s, l, d) => {
      n.hasOwnProperty(s) ? ((d === void 0 || n[s].overloadTable !== void 0 && n[s].overloadTable[d] !== void 0) && Ge(`Cannot register public name '${s}' twice`), lc(n, s, s), n[s].overloadTable.hasOwnProperty(d) && Ge(`Cannot register multiple overloads of a function with the same number of arguments (${d})!`), n[s].overloadTable[d] = l) : (n[s] = l, n[s].argCount = d);
    }, Hf = 48, qf = 57, Vf = (s) => {
      T(typeof s == "string"), s = s.replace(/[^a-zA-Z0-9_]/g, "$");
      var l = s.charCodeAt(0);
      return l >= Hf && l <= qf ? `_${s}` : s;
    };
    function Yf(s, l, d, p, w, _, R, F) {
      this.name = s, this.constructor = l, this.instancePrototype = d, this.rawDestructor = p, this.baseClass = w, this.getActualType = _, this.upcast = R, this.downcast = F, this.pureVirtualFunctions = [];
    }
    var Is = (s, l, d) => {
      for (; l !== d; ) l.upcast || Ge(`Expected null or instance of ${d.name}, got an instance of ${l.name}`), s = l.upcast(s), l = l.baseClass;
      return s;
    };
    function jf(s, l) {
      if (l === null) return this.isReference && Ge(`null is not a valid ${this.name}`), 0;
      l.$$ || Ge(`Cannot pass "${Qt(l)}" as a ${this.name}`), l.$$.ptr || Ge(`Cannot pass deleted object as a pointer of type ${this.name}`);
      var d = l.$$.ptrType.registeredClass, p = Is(l.$$.ptr, d, this.registeredClass);
      return p;
    }
    function Gf(s, l) {
      var d;
      if (l === null) return this.isReference && Ge(`null is not a valid ${this.name}`), this.isSmartPointer ? (d = this.rawConstructor(), s !== null && s.push(this.rawDestructor, d), d) : 0;
      (!l || !l.$$) && Ge(`Cannot pass "${Qt(l)}" as a ${this.name}`), l.$$.ptr || Ge(`Cannot pass deleted object as a pointer of type ${this.name}`), !this.isConst && l.$$.ptrType.isConst && Ge(`Cannot convert argument of type ${l.$$.smartPtrType ? l.$$.smartPtrType.name : l.$$.ptrType.name} to parameter type ${this.name}`);
      var p = l.$$.ptrType.registeredClass;
      if (d = Is(l.$$.ptr, p, this.registeredClass), this.isSmartPointer) switch (l.$$.smartPtr === void 0 && Ge("Passing raw pointer to smart pointer is illegal"), this.sharingPolicy) {
        case 0:
          l.$$.smartPtrType === this ? d = l.$$.smartPtr : Ge(`Cannot convert argument of type ${l.$$.smartPtrType ? l.$$.smartPtrType.name : l.$$.ptrType.name} to parameter type ${this.name}`);
          break;
        case 1:
          d = l.$$.smartPtr;
          break;
        case 2:
          if (l.$$.smartPtrType === this) d = l.$$.smartPtr;
          else {
            var w = l.clone();
            d = this.rawShare(d, Hn.toHandle(() => w.delete())), s !== null && s.push(this.rawDestructor, d);
          }
          break;
        default:
          Ge("Unsupported sharing policy");
      }
      return d;
    }
    function Xf(s, l) {
      if (l === null) return this.isReference && Ge(`null is not a valid ${this.name}`), 0;
      l.$$ || Ge(`Cannot pass "${Qt(l)}" as a ${this.name}`), l.$$.ptr || Ge(`Cannot pass deleted object as a pointer of type ${this.name}`), l.$$.ptrType.isConst && Ge(`Cannot convert argument of type ${l.$$.ptrType.name} to parameter type ${this.name}`);
      var d = l.$$.ptrType.registeredClass, p = Is(l.$$.ptr, d, this.registeredClass);
      return p;
    }
    function Ls(s) {
      return this.fromWireType(j[s >> 2]);
    }
    var Kf = () => {
      Object.assign(Os.prototype, {
        getPointee(s) {
          return this.rawGetPointee && (s = this.rawGetPointee(s)), s;
        },
        destructor(s) {
          var _a3;
          (_a3 = this.rawDestructor) == null ? void 0 : _a3.call(this, s);
        },
        readValueFromPointer: Ls,
        fromWireType: Ms
      });
    };
    function Os(s, l, d, p, w, _, R, F, B, oe, xe) {
      this.name = s, this.registeredClass = l, this.isReference = d, this.isConst = p, this.isSmartPointer = w, this.pointeeType = _, this.sharingPolicy = R, this.rawGetPointee = F, this.rawConstructor = B, this.rawShare = oe, this.rawDestructor = xe, !w && l.baseClass === void 0 ? p ? (this.toWireType = jf, this.destructorFunction = null) : (this.toWireType = Xf, this.destructorFunction = null) : this.toWireType = Gf;
    }
    var cc = (s, l, d) => {
      n.hasOwnProperty(s) || li("Replacing nonexistent public symbol"), n[s].overloadTable !== void 0 && d !== void 0 ? n[s].overloadTable[d] = l : (n[s] = l, n[s].argCount = d);
    }, uc = [], Jf = (s) => {
      var l = uc[s];
      return l || (uc[s] = l = ra.get(s)), T(ra.get(s) == l, "JavaScript-side Wasm function table mirror is out of date!"), l;
    }, fr = (s, l, d = false) => {
      T(!d, "Async bindings are only supported with JSPI."), s = ue(s);
      function p() {
        var _ = Jf(l);
        return _;
      }
      var w = p();
      return typeof w != "function" && Ge(`unknown function pointer with signature ${s}: ${l}`), w;
    };
    class Zf extends Error {
    }
    var dc = (s) => {
      var l = kc(s), d = ue(l);
      return Ar(l), d;
    }, ci = (s, l) => {
      var d = [], p = {};
      function w(_) {
        if (!p[_] && !it[_]) {
          if (At[_]) {
            At[_].forEach(w);
            return;
          }
          d.push(_), p[_] = true;
        }
      }
      throw l.forEach(w), new Zf(`${s}: ` + d.map(dc).join([
        ", "
      ]));
    }, hr = (s, l, d) => {
      s.forEach((F) => At[F] = l);
      function p(F) {
        var B = d(F);
        B.length !== s.length && li("Mismatched type converter count");
        for (var oe = 0; oe < s.length; ++oe) bt(s[oe], B[oe]);
      }
      var w = new Array(l.length), _ = [], R = 0;
      for (let [F, B] of l.entries()) it.hasOwnProperty(B) ? w[F] = it[B] : (_.push(B), Ye.hasOwnProperty(B) || (Ye[B] = []), Ye[B].push(() => {
        w[F] = it[B], ++R, R === _.length && p(w);
      }));
      _.length === 0 && p(w);
    }, Qf = (s, l, d, p, w, _, R, F, B, oe, xe, Ne, De) => {
      xe = ue(xe), _ = fr(w, _), F && (F = fr(R, F)), oe && (oe = fr(B, oe)), De = fr(Ne, De);
      var Te = Vf(xe);
      zi(Te, function() {
        ci(`Cannot construct ${xe} due to unbound types`, [
          p
        ]);
      }), hr([
        s,
        l,
        d
      ], p ? [
        p
      ] : [], (Ke) => {
        var _a3;
        Ke = Ke[0];
        var pt, Pt;
        p ? (pt = Ke.registeredClass, Pt = pt.instancePrototype) : Pt = Cs.prototype;
        var wt = Rs(xe, function(...di) {
          if (Object.getPrototypeOf(this) !== Ot) throw new It(`Use 'new' to construct ${xe}`);
          if (Yt.constructor_body === void 0) throw new It(`${xe} has no accessible constructor`);
          var Hi = Yt.constructor_body[di.length];
          if (Hi === void 0) throw new It(`Tried to invoke ctor of ${xe} with invalid number of parameters (${di.length}) - expected (${Object.keys(Yt.constructor_body).toString()}) parameters instead!`);
          return Hi.apply(this, di);
        }), Ot = Object.create(Pt, {
          constructor: {
            value: wt
          }
        });
        wt.prototype = Ot;
        var Yt = new Yf(xe, wt, Ot, De, pt, _, F, oe);
        Yt.baseClass && ((_a3 = Yt.baseClass).__derivedClasses ?? (_a3.__derivedClasses = []), Yt.baseClass.__derivedClasses.push(Yt));
        var mn = new Os(xe, Yt, true, false, false), In = new Os(xe + "*", Yt, false, false, false), Xt = new Os(xe + " const*", Yt, false, true, false);
        return ai[s] = {
          pointerType: In,
          constPointerType: Xt
        }, cc(Te, wt), [
          mn,
          In,
          Xt
        ];
      });
    }, Go = (s, l) => {
      for (var d = [], p = 0; p < s; p++) d.push(j[l + p * 4 >> 2]);
      return d;
    }, Xo = (s) => {
      for (; s.length; ) {
        var l = s.pop(), d = s.pop();
        d(l);
      }
    };
    function fc(s) {
      for (var l = 1; l < s.length; ++l) if (s[l] !== null && s[l].destructorFunction === void 0) return true;
      return false;
    }
    function eh(s, l, d, p, w) {
      if (s < l || s > d) {
        var _ = l == d ? l : `${l} to ${d}`;
        w(`function ${p} called with ${s} arguments, expected ${_}`);
      }
    }
    function th(s, l, d, p) {
      var w = fc(s), _ = s.length - 2, R = [], F = [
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
      var xe = w ? "destructors" : "null", Ne = [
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
        var De = `toArg${B}Wire`;
        oe += `var arg${B}Wired = ${De}(${xe}, arg${B});
`, Ne.push(De);
      }
      if (oe += (d || p ? "var rv = " : "") + `invoker(${F});
`, w) oe += `runDestructors(destructors);
`;
      else for (var B = l ? 1 : 2; B < s.length; ++B) {
        var Te = B === 1 ? "thisWired" : "arg" + (B - 2) + "Wired";
        s[B].destructorFunction !== null && (oe += `${Te}_dtor(${Te});
`, Ne.push(`${Te}_dtor`));
      }
      return d && (oe += `var ret = fromRetWire(rv);
return ret;
`), oe += `}
`, Ne.push("checkArgCount", "minArgs", "maxArgs"), oe = `if (arguments.length !== ${Ne.length}){ throw new Error(humanName + "Expected ${Ne.length} closure arguments " + arguments.length + " given."); }
${oe}`, new Function(Ne, oe);
    }
    function nh(s) {
      for (var l = s.length - 2, d = s.length - 1; d >= 2 && s[d].optional; --d) l--;
      return l;
    }
    function Ko(s, l, d, p, w, _) {
      var R = l.length;
      R < 2 && Ge("argTypes array size mismatch! Must at least get return value and 'this' types!"), T(!_, "Async bindings are only supported with JSPI.");
      for (var F = l[1] !== null && d !== null, B = fc(l), oe = !l[0].isVoid, xe = R - 2, Ne = nh(l), De = l[0], Te = l[1], Ke = [
        s,
        Ge,
        p,
        w,
        Xo,
        De.fromWireType.bind(De),
        Te == null ? void 0 : Te.toWireType.bind(Te)
      ], pt = 2; pt < R; ++pt) {
        var Pt = l[pt];
        Ke.push(Pt.toWireType.bind(Pt));
      }
      if (!B) for (var pt = F ? 1 : 2; pt < l.length; ++pt) l[pt].destructorFunction !== null && Ke.push(l[pt].destructorFunction);
      Ke.push(eh, Ne, xe);
      var Ot = th(l, F, oe, _)(...Ke);
      return Rs(s, Ot);
    }
    var rh = (s, l, d, p, w, _) => {
      T(l > 0);
      var R = Go(l, d);
      w = fr(p, w), hr([], [
        s
      ], (F) => {
        F = F[0];
        var B = `constructor ${F.name}`;
        if (F.registeredClass.constructor_body === void 0 && (F.registeredClass.constructor_body = []), F.registeredClass.constructor_body[l - 1] !== void 0) throw new It(`Cannot register multiple constructors with identical number of parameters (${l - 1}) for class '${F.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);
        return F.registeredClass.constructor_body[l - 1] = () => {
          ci(`Cannot construct ${F.name} due to unbound types`, R);
        }, hr([], R, (oe) => (oe.splice(1, 0, null), F.registeredClass.constructor_body[l - 1] = Ko(B, oe, null, w, _), [])), [];
      });
    }, hc = (s) => {
      s = s.trim();
      const l = s.indexOf("(");
      return l === -1 ? s : (T(s.endsWith(")"), "Parentheses for argument names should match."), s.slice(0, l));
    }, ih = (s, l, d, p, w, _, R, F, B, oe) => {
      var xe = Go(d, p);
      l = ue(l), l = hc(l), _ = fr(w, _, B), hr([], [
        s
      ], (Ne) => {
        Ne = Ne[0];
        var De = `${Ne.name}.${l}`;
        l.startsWith("@@") && (l = Symbol[l.substring(2)]), F && Ne.registeredClass.pureVirtualFunctions.push(l);
        function Te() {
          ci(`Cannot call ${De} due to unbound types`, xe);
        }
        var Ke = Ne.registeredClass.instancePrototype, pt = Ke[l];
        return pt === void 0 || pt.overloadTable === void 0 && pt.className !== Ne.name && pt.argCount === d - 2 ? (Te.argCount = d - 2, Te.className = Ne.name, Ke[l] = Te) : (lc(Ke, l, De), Ke[l].overloadTable[d - 2] = Te), hr([], xe, (Pt) => {
          var wt = Ko(De, Pt, Ne, _, R, B);
          return Ke[l].overloadTable === void 0 ? (wt.argCount = d - 2, Ke[l] = wt) : Ke[l].overloadTable[d - 2] = wt, [];
        }), [];
      });
    }, pc = (s, l, d) => (s instanceof Object || Ge(`${d} with invalid "this": ${s}`), s instanceof l.registeredClass.constructor || Ge(`${d} incompatible with "this" of type ${s.constructor.name}`), s.$$.ptr || Ge(`cannot call emscripten binding method ${d} on deleted object`), Is(s.$$.ptr, s.$$.ptrType.registeredClass, l.registeredClass)), sh = (s, l, d, p, w, _, R, F, B, oe) => {
      l = ue(l), w = fr(p, w), hr([], [
        s
      ], (xe) => {
        xe = xe[0];
        var Ne = `${xe.name}.${l}`, De = {
          get() {
            ci(`Cannot access ${Ne} due to unbound types`, [
              d,
              R
            ]);
          },
          enumerable: true,
          configurable: true
        };
        return B ? De.set = () => ci(`Cannot access ${Ne} due to unbound types`, [
          d,
          R
        ]) : De.set = (Te) => Ge(Ne + " is a read-only property"), Object.defineProperty(xe.registeredClass.instancePrototype, l, De), hr([], B ? [
          d,
          R
        ] : [
          d
        ], (Te) => {
          var Ke = Te[0], pt = {
            get() {
              var wt = pc(this, xe, Ne + " getter");
              return Ke.fromWireType(w(_, wt));
            },
            enumerable: true
          };
          if (B) {
            B = fr(F, B);
            var Pt = Te[1];
            pt.set = function(wt) {
              var Ot = pc(this, xe, Ne + " setter"), Yt = [];
              B(oe, Ot, Pt.toWireType(Yt, wt)), Xo(Yt);
            };
          }
          return Object.defineProperty(xe.registeredClass.instancePrototype, l, pt), [];
        }), [];
      });
    }, oh = (s, l, d) => {
      s = ue(s), hr([], [
        l
      ], (p) => (p = p[0], n[s] = p.fromWireType(d), []));
    }, mc = [], Jn = [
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
    ], Jo = (s) => {
      s > 9 && --Jn[s + 1] === 0 && (T(Jn[s] !== void 0, "Decref for unallocated handle."), Jn[s], Jn[s] = void 0, mc.push(s));
    }, Hn = {
      toValue: (s) => (s || Ge(`Cannot use deleted val. handle = ${s}`), T(s === 2 || Jn[s] !== void 0 && s % 2 === 0, `invalid handle: ${s}`), Jn[s]),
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
            const l = mc.pop() || Jn.length;
            return Jn[l] = s, Jn[l + 1] = 1, l;
          }
        }
      }
    }, ah = {
      name: "emscripten::val",
      fromWireType: (s) => {
        var l = Hn.toValue(s);
        return Jo(s), l;
      },
      toWireType: (s, l) => Hn.toHandle(l),
      readValueFromPointer: Ls,
      destructorFunction: null
    }, lh = (s) => bt(s, ah), Zo = (s, l, d) => {
      switch (l) {
        case 1:
          return d ? function(p) {
            return this.fromWireType(Ce[p]);
          } : function(p) {
            return this.fromWireType(We[p]);
          };
        case 2:
          return d ? function(p) {
            return this.fromWireType(Z[p >> 1]);
          } : function(p) {
            return this.fromWireType(ce[p >> 1]);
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
    function ch(s) {
      return s === 0 ? "object" : s === 1 ? "number" : "string";
    }
    var uh = (s, l, d, p, w) => {
      l = ue(l);
      const _ = ch(w);
      switch (_) {
        case "object": {
          let oe = function() {
          };
          oe.values = {}, bt(s, {
            name: l,
            constructor: oe,
            valueType: _,
            fromWireType: function(xe) {
              return this.constructor.values[xe];
            },
            toWireType: (xe, Ne) => Ne.value,
            readValueFromPointer: Zo(l, d, p),
            destructorFunction: null
          }), zi(l, oe);
          break;
        }
        case "number": {
          var R = {};
          bt(s, {
            name: l,
            keysMap: R,
            valueType: _,
            fromWireType: (oe) => oe,
            toWireType: (oe, xe) => xe,
            readValueFromPointer: Zo(l, d, p),
            destructorFunction: null
          }), zi(l, R), delete n[l].argCount;
          break;
        }
        case "string": {
          var F = {}, B = {}, R = {};
          bt(s, {
            name: l,
            valuesMap: F,
            reverseMap: B,
            keysMap: R,
            valueType: _,
            fromWireType: function(xe) {
              return this.reverseMap[xe];
            },
            toWireType: function(xe, Ne) {
              return this.valuesMap[Ne];
            },
            readValueFromPointer: Zo(l, d, p),
            destructorFunction: null
          }), zi(l, R), delete n[l].argCount;
          break;
        }
      }
    }, gc = (s, l) => {
      var d = it[s];
      return d === void 0 && Ge(`${l} has unknown type ${dc(s)}`), d;
    }, dh = (s, l, d) => {
      var p = gc(s, "enum");
      switch (l = ue(l), p.valueType) {
        case "object": {
          var w = p.constructor, _ = Object.create(p.constructor.prototype, {
            value: {
              value: d
            },
            constructor: {
              value: Rs(`${p.name}_${l}`, function() {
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
    }, fh = (s, l) => {
      switch (l) {
        case 4:
          return function(d) {
            return this.fromWireType(Je[d >> 2]);
          };
        case 8:
          return function(d) {
            return this.fromWireType(G[d >> 3]);
          };
        default:
          throw new TypeError(`invalid float width (${l}): ${s}`);
      }
    }, hh = (s, l, d) => {
      l = ue(l), bt(s, {
        name: l,
        fromWireType: (p) => p,
        toWireType: (p, w) => {
          if (typeof w != "number" && typeof w != "boolean") throw new TypeError(`Cannot convert ${Qt(w)} to ${l}`);
          return w;
        },
        readValueFromPointer: fh(l, d),
        destructorFunction: null
      });
    }, ph = (s, l, d, p, w, _, R, F) => {
      var B = Go(l, d);
      s = ue(s), s = hc(s), w = fr(p, w, R), zi(s, function() {
        ci(`Cannot call ${s} due to unbound types`, B);
      }, l - 1), hr([], B, (oe) => {
        var xe = [
          oe[0],
          null
        ].concat(oe.slice(1));
        return cc(s, Ko(s, xe, null, w, _, R), l - 1), [];
      });
    }, mh = (s, l, d, p, w) => {
      l = ue(l);
      const _ = p === 0;
      let R = (B) => B;
      if (_) {
        var F = 32 - 8 * d;
        R = (B) => B << F >>> F, w = R(w);
      }
      bt(s, {
        name: l,
        fromWireType: R,
        toWireType: (B, oe) => {
          if (typeof oe != "number" && typeof oe != "boolean") throw new TypeError(`Cannot convert "${Qt(oe)}" to ${l}`);
          return Wn(l, oe, p, w), oe;
        },
        readValueFromPointer: Lt(l, d, p !== 0),
        destructorFunction: null
      });
    }, gh = (s, l, d) => {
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
        return new w(Ce.buffer, B, F);
      }
      d = ue(d), bt(s, {
        name: d,
        fromWireType: _,
        readValueFromPointer: _
      }, {
        ignoreDuplicateRegistrations: true
      });
    }, vh = (s, l, d) => (T(typeof d == "number", "stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), Pn(s, We, l, d)), yh = (s, l) => {
      l = ue(l), bt(s, {
        name: l,
        fromWireType(d) {
          var p = j[d >> 2], w = d + 4, _;
          return _ = lt(w, p, true), Ar(d), _;
        },
        toWireType(d, p) {
          p instanceof ArrayBuffer && (p = new Uint8Array(p));
          var w, _ = typeof p == "string";
          _ || ArrayBuffer.isView(p) && p.BYTES_PER_ELEMENT == 1 || Ge("Cannot pass non-string to std::string"), _ ? w = Zt(p) : w = p.length;
          var R = ea(4 + w + 1), F = R + 4;
          return j[R >> 2] = w, _ ? vh(p, F, w + 1) : We.set(p, F), d !== null && d.push(Ar, R), R;
        },
        readValueFromPointer: Ls,
        destructorFunction(d) {
          Ar(d);
        }
      });
    }, vc = globalThis.TextDecoder ? new TextDecoder("utf-16le") : void 0, bh = (s, l, d) => {
      T(s % 2 == 0, "Pointer passed to UTF16ToString must be aligned to two bytes!");
      var p = s >> 1, w = Me(ce, p, l / 2, d);
      if (w - p > 16 && vc) return vc.decode(ce.subarray(p, w));
      for (var _ = "", R = p; R < w; ++R) {
        var F = ce[R];
        _ += String.fromCharCode(F);
      }
      return _;
    }, wh = (s, l, d) => {
      if (T(l % 2 == 0, "Pointer passed to stringToUTF16 must be aligned to two bytes!"), T(typeof d == "number", "stringToUTF16(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), d ?? (d = 2147483647), d < 2) return 0;
      d -= 2;
      for (var p = l, w = d < s.length * 2 ? d / 2 : s.length, _ = 0; _ < w; ++_) {
        var R = s.charCodeAt(_);
        Z[l >> 1] = R, l += 2;
      }
      return Z[l >> 1] = 0, l - p;
    }, kh = (s) => s.length * 2, _h = (s, l, d) => {
      T(s % 4 == 0, "Pointer passed to UTF32ToString must be aligned to four bytes!");
      for (var p = "", w = s >> 2, _ = 0; !(_ >= l / 4); _++) {
        var R = j[w + _];
        if (!R && !d) break;
        p += String.fromCodePoint(R);
      }
      return p;
    }, Sh = (s, l, d) => {
      if (T(l % 4 == 0, "Pointer passed to stringToUTF32 must be aligned to four bytes!"), T(typeof d == "number", "stringToUTF32(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), d ?? (d = 2147483647), d < 4) return 0;
      for (var p = l, w = p + d - 4, _ = 0; _ < s.length; ++_) {
        var R = s.codePointAt(_);
        if (R > 65535 && _++, re[l >> 2] = R, l += 4, l + 4 > w) break;
      }
      return re[l >> 2] = 0, l - p;
    }, xh = (s) => {
      for (var l = 0, d = 0; d < s.length; ++d) {
        var p = s.codePointAt(d);
        p > 65535 && d++, l += 4;
      }
      return l;
    }, Th = (s, l, d) => {
      d = ue(d);
      var p, w, _;
      l === 2 ? (p = bh, w = wh, _ = kh) : (T(l === 4, "only 2-byte and 4-byte strings are currently supported"), p = _h, w = Sh, _ = xh), bt(s, {
        name: d,
        fromWireType: (R) => {
          var F = j[R >> 2], B = p(R + 4, F * l, true);
          return Ar(R), B;
        },
        toWireType: (R, F) => {
          typeof F != "string" && Ge(`Cannot pass non-string to C++ string type ${d}`);
          var B = _(F), oe = ea(4 + B + l);
          return j[oe >> 2] = B / l, w(F, oe + 4, B + l), R !== null && R.push(Ar, oe), oe;
        },
        readValueFromPointer: Ls,
        destructorFunction(R) {
          Ar(R);
        }
      });
    }, Eh = (s, l) => {
      l = ue(l), bt(s, {
        isVoid: true,
        name: l,
        fromWireType: () => {
        },
        toWireType: (d, p) => {
        }
      });
    }, Qo = [], Ah = (s) => {
      var l = Qo.length;
      return Qo.push(s), l;
    }, Ph = (s, l) => {
      for (var d = new Array(s), p = 0; p < s; ++p) d[p] = gc(j[l + p * 4 >> 2], `parameter ${p}`);
      return d;
    }, Mh = (s, l, d) => {
      var p = [], w = s(p, d);
      return p.length && (j[l >> 2] = Hn.toHandle(p)), w;
    }, Ch = {}, yc = (s) => {
      var l = Ch[s];
      return l === void 0 ? ue(s) : l;
    }, Rh = (s, l, d) => {
      var p = 8, [w, ..._] = Ph(s, l), R = w.toWireType.bind(w), F = _.map((Te) => Te.readValueFromPointer.bind(Te));
      s--;
      var B = {
        toValue: Hn.toValue
      }, oe = F.map((Te, Ke) => {
        var pt = `argFromPtr${Ke}`;
        return B[pt] = Te, `${pt}(args${Ke ? "+" + Ke * p : ""})`;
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
          B.getStringOrSymbol = yc, xe = "toValue(handle)[getStringOrSymbol(methodName)]";
          break;
      }
      xe += `(${oe})`, w.isVoid || (B.toReturnWire = R, B.emval_returnValue = Mh, xe = `return emval_returnValue(toReturnWire, destructorsRef, ${xe})`), xe = `return function (handle, methodName, destructorsRef, args) {
${xe}
}`;
      var Ne = new Function(Object.keys(B), xe)(...Object.values(B)), De = `methodCaller<(${_.map((Te) => Te.name)}) => ${w.name}>`;
      return Ah(Rs(De, Ne));
    }, Ih = (s) => {
      s > 9 && (Jn[s + 1] += 1);
    }, Lh = (s, l, d, p, w) => Qo[s](l, d, p, w), Oh = () => Hn.toHandle([]), Fh = (s) => Hn.toHandle(yc(s)), Dh = () => Hn.toHandle({}), Nh = (s) => {
      var l = Hn.toValue(s);
      Xo(l), Jo(s);
    }, Uh = (s, l, d) => {
      s = Hn.toValue(s), l = Hn.toValue(l), d = Hn.toValue(d), s[l] = d;
    }, Bh = () => Date.now(), $h = () => 2147483648, Wh = (s, l) => (T(l, "alignment argument is required"), Math.ceil(s / l) * l), zh = (s) => {
      var l = Fs.buffer.byteLength, d = (s - l + 65535) / 65536 | 0;
      try {
        return Fs.grow(d), se(), 1;
      } catch (p) {
        C(`growMemory: Attempted to grow heap from ${l} bytes to ${s} bytes, but got error: ${p}`);
      }
    }, Hh = (s) => {
      var l = We.length;
      s >>>= 0, T(s > l);
      var d = $h();
      if (s > d) return C(`Cannot enlarge memory, requested ${s} bytes, but the limit is ${d} bytes!`), false;
      for (var p = 1; p <= 4; p *= 2) {
        var w = l * (1 + 0.2 / p);
        w = Math.min(w, s + 100663296);
        var _ = Math.min(d, Wh(Math.max(s, w), 65536)), R = zh(_);
        if (R) return true;
      }
      return C(`Failed to grow the heap from ${l} bytes to ${_} bytes, not enough memory!`), false;
    }, bc = 0, wc = () => $e || bc > 0, qh = (s) => {
      var _a3;
      wc() || ((_a3 = n.onExit) == null ? void 0 : _a3.call(n, s), U = true), f(s, new D(s));
    }, Vh = (s, l) => {
      if (dp(), wc() && !l) {
        var d = `program exited (with status: ${s}), but keepRuntimeAlive() is set (counter=${bc}) due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)`;
        ye == null ? void 0 : ye(d), C(d);
      }
      qh(s);
    }, Yh = Vh;
    function jh(s) {
      try {
        var l = mt.getStreamFromFD(s);
        return m.close(l), 0;
      } catch (d) {
        if (typeof m > "u" || d.name !== "ErrnoError") throw d;
        return d.errno;
      }
    }
    var Gh = (s, l, d, p) => {
      for (var w = 0, _ = 0; _ < d; _++) {
        var R = j[l >> 2], F = j[l + 4 >> 2];
        l += 8;
        var B = m.read(s, Ce, R, F, p);
        if (B < 0) return -1;
        if (w += B, B < F) break;
      }
      return w;
    };
    function Xh(s, l, d, p) {
      try {
        var w = mt.getStreamFromFD(s), _ = Gh(w, l, d);
        return j[p >> 2] = _, 0;
      } catch (R) {
        if (typeof m > "u" || R.name !== "ErrnoError") throw R;
        return R.errno;
      }
    }
    var Kh = 9007199254740992, Jh = -9007199254740992, Zh = (s) => s < Jh || s > Kh ? NaN : Number(s);
    function Qh(s, l, d, p) {
      l = Zh(l);
      try {
        if (isNaN(l)) return 61;
        var w = mt.getStreamFromFD(s);
        return m.llseek(w, l, d), Fe[p >> 3] = BigInt(w.position), w.getdents && l === 0 && d === 0 && (w.getdents = null), 0;
      } catch (_) {
        if (typeof m > "u" || _.name !== "ErrnoError") throw _;
        return _.errno;
      }
    }
    var ep = (s, l, d, p) => {
      for (var w = 0, _ = 0; _ < d; _++) {
        var R = j[l >> 2], F = j[l + 4 >> 2];
        l += 8;
        var B = m.write(s, Ce, R, F, p);
        if (B < 0) return -1;
        if (w += B, B < F) break;
      }
      return w;
    };
    function tp(s, l, d, p) {
      try {
        var w = mt.getStreamFromFD(s), _ = ep(w, l, d);
        return j[p >> 2] = _, 0;
      } catch (R) {
        if (typeof m > "u" || R.name !== "ErrnoError") throw R;
        return R.errno;
      }
    }
    var np = (...s) => m.createPath(...s), rp = (...s) => m.unlink(...s), ip = (...s) => m.createLazyFile(...s), sp = (...s) => m.createDevice(...s);
    m.createPreloadedFile = pn, m.preloadFile = Bn, m.staticInit(), zf(), Kf(), T(Jn.length === 5 * 2);
    {
      if (n.noExitRuntime && ($e = n.noExitRuntime), n.preloadPlugins && (nn = n.preloadPlugins), n.print && (E = n.print), n.printErr && (C = n.printErr), n.wasmBinary && (M = n.wasmBinary), lp(), n.arguments && n.arguments, n.thisProgram && n.thisProgram, T(typeof n.memoryInitializerPrefixURL > "u", "Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead"), T(typeof n.pthreadMainPrefixURL > "u", "Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead"), T(typeof n.cdInitializerPrefixURL > "u", "Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead"), T(typeof n.filePackagePrefixURL > "u", "Module.filePackagePrefixURL option was removed, use Module.locateFile instead"), T(typeof n.read > "u", "Module.read option was removed"), T(typeof n.readAsync > "u", "Module.readAsync option was removed (modify readAsync in JS)"), T(typeof n.readBinary > "u", "Module.readBinary option was removed (modify readBinary in JS)"), T(typeof n.setWindowTitle > "u", "Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)"), T(typeof n.TOTAL_MEMORY > "u", "Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY"), T(typeof n.ENVIRONMENT > "u", "Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)"), T(typeof n.STACK_SIZE > "u", "STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time"), T(typeof n.wasmMemory > "u", "Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally"), T(typeof n.INITIAL_MEMORY > "u", "Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically"), n.preInit) for (typeof n.preInit == "function" && (n.preInit = [
        n.preInit
      ]); n.preInit.length > 0; ) n.preInit.shift()();
      W("preInit");
    }
    n.addRunDependency = hn, n.removeRunDependency = Et, n.FS_preloadFile = Bn, n.FS_unlink = rp, n.FS_createPath = np, n.FS_createDevice = sp, n.FS = m, n.FS_createDataFile = ae, n.FS_createLazyFile = ip;
    var op = [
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
    op.forEach(Q);
    var ap = [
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
    ap.forEach(pe);
    function lp() {
      me("fetchSettings"), me("logReadFiles"), me("loadSplitModule"), me("onMalloc"), me("onRealloc"), me("onFree"), me("onSbrkGrow");
    }
    var kc = he("___getTypeName"), ea = he("_malloc"), Ar = he("_free"), ta = he("_fflush"), na = he("_emscripten_stack_get_end"), _c = he("_strerror"), Sc = he("_emscripten_stack_init"), Fs = he("wasmMemory"), ra = he("wasmTable");
    function cp(s) {
      T(typeof s.__getTypeName < "u", "missing Wasm export: __getTypeName"), T(typeof s.malloc < "u", "missing Wasm export: malloc"), T(typeof s.free < "u", "missing Wasm export: free"), T(typeof s.fflush < "u", "missing Wasm export: fflush"), T(typeof s.emscripten_stack_get_end < "u", "missing Wasm export: emscripten_stack_get_end"), T(typeof s.emscripten_stack_get_base < "u", "missing Wasm export: emscripten_stack_get_base"), T(typeof s.strerror < "u", "missing Wasm export: strerror"), T(typeof s.emscripten_stack_init < "u", "missing Wasm export: emscripten_stack_init"), T(typeof s.emscripten_stack_get_free < "u", "missing Wasm export: emscripten_stack_get_free"), T(typeof s._emscripten_stack_restore < "u", "missing Wasm export: _emscripten_stack_restore"), T(typeof s._emscripten_stack_alloc < "u", "missing Wasm export: _emscripten_stack_alloc"), T(typeof s.emscripten_stack_get_current < "u", "missing Wasm export: emscripten_stack_get_current"), T(typeof s.memory < "u", "missing Wasm export: memory"), T(typeof s.__indirect_function_table < "u", "missing Wasm export: __indirect_function_table"), kc = q("__getTypeName", 1), ea = q("malloc", 1), Ar = q("free", 1), ta = q("fflush", 1), na = s.emscripten_stack_get_end, s.emscripten_stack_get_base, _c = q("strerror", 1), Sc = s.emscripten_stack_init, s.emscripten_stack_get_free, s._emscripten_stack_restore, s._emscripten_stack_alloc, s.emscripten_stack_get_current, Fs = n.wasmMemory = s.memory, ra = s.__indirect_function_table;
    }
    var xc = {
      __assert_fail: qt,
      __cxa_throw: jt,
      __syscall_fcntl64: Er,
      __syscall_ioctl: Rn,
      __syscall_openat: Hr,
      _abort_js: N,
      _embind_register_bigint: En,
      _embind_register_bool: Ze,
      _embind_register_class: Qf,
      _embind_register_class_constructor: rh,
      _embind_register_class_function: ih,
      _embind_register_class_property: sh,
      _embind_register_constant: oh,
      _embind_register_emval: lh,
      _embind_register_enum: uh,
      _embind_register_enum_value: dh,
      _embind_register_float: hh,
      _embind_register_function: ph,
      _embind_register_integer: mh,
      _embind_register_memory_view: gh,
      _embind_register_std_string: yh,
      _embind_register_std_wstring: Th,
      _embind_register_void: Eh,
      _emval_create_invoker: Rh,
      _emval_decref: Jo,
      _emval_incref: Ih,
      _emval_invoke: Lh,
      _emval_new_array: Oh,
      _emval_new_cstring: Fh,
      _emval_new_object: Dh,
      _emval_run_destructors: Nh,
      _emval_set_property: Uh,
      emscripten_date_now: Bh,
      emscripten_resize_heap: Hh,
      exit: Yh,
      fd_close: jh,
      fd_read: Xh,
      fd_seek: Qh,
      fd_write: tp
    }, Tc;
    function up() {
      Sc(), O();
    }
    function ia() {
      if (Xe > 0) {
        nt = ia;
        return;
      }
      if (up(), be(), Xe > 0) {
        nt = ia;
        return;
      }
      function s() {
        var _a3;
        T(!Tc), Tc = true, n.calledRun = true, !U && (ke(), Pe == null ? void 0 : Pe(n), (_a3 = n.onRuntimeInitialized) == null ? void 0 : _a3.call(n), W("onRuntimeInitialized"), T(!n._main, 'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]'), ie());
      }
      n.setStatus ? (n.setStatus("Running..."), setTimeout(() => {
        setTimeout(() => n.setStatus(""), 1), s();
      }, 1)) : s(), z();
    }
    function dp() {
      var _a3;
      var s = E, l = C, d = false;
      E = C = (B) => {
        d = true;
      };
      try {
        ta(0);
        for (var p of [
          "stdout",
          "stderr"
        ]) {
          var w = m.analyzePath("/dev/" + p);
          if (!w) return;
          var _ = w.object, R = _.rdev, F = yn.ttys[R];
          ((_a3 = F == null ? void 0 : F.output) == null ? void 0 : _a3.length) && (d = true);
        }
      } catch {
      }
      E = s, C = l, d && at("stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.");
    }
    var ui;
    ui = await ne(), ia(), Ue ? e = n : e = new Promise((s, l) => {
      Pe = s, ye = l;
    });
    for (const s of Object.keys(n)) s in t || Object.defineProperty(t, s, {
      configurable: true,
      get() {
        fe(`Access to module property ('${s}') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.`);
      }
    });
    return e;
  }
  let Us = null;
  function Bp() {
    return Us || (Us = Up({
      print: (t) => console.log("micropolisengine:", t),
      printErr: (t) => console.error("micropolisengine: ERROR:", t),
      setStatus: (t) => console.log("micropolisengine: status:", t),
      locateFile: (t) => t.startsWith("/") ? t : `/${t}`,
      onRuntimeInitialized: () => console.log("micropolisengine: runtime initialized")
    }), Us);
  }
  function zu(t) {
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
  function Cc(t, e) {
    const n = zu(t);
    if (!n) return null;
    const r = e.getMapAddress() / 2, i = r + e.getMapSize() / 2, o = n.subarray(r, i), c = e.getMopAddress() / 2, u = c + e.getMopSize() / 2, h = n.subarray(c, u);
    return {
      mapData: o,
      mopData: h
    };
  }
  let pr = null, Ln = null;
  const da = "__MICROPOLIS_SINGLETON__";
  function Il() {
    const t = globalThis;
    return t[da] || (t[da] = {
      simulator: null,
      engine: null,
      viewCount: 0
    }), t[da];
  }
  async function $p() {
    const t = Il();
    return t.engine ? (pr = t.engine, pr) : pr ? (t.engine = pr, pr) : (pr = await Bp(), t.engine = pr, pr);
  }
  class Wp {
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
      __publicField(this, "speed", Di(Io));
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
      if (this.disposed = false, this.micropolisengine = await $p(), this.micropolisengine === null) {
        console.warn("MicropolisSimulator: error loading engine module.");
        return;
      }
      if (this.micropolis = new pr.Micropolis(), this.micropolis === null) {
        console.warn("MicropolisSimulator: error creating Micropolis instance.");
        return;
      }
      e ? (this.callback = new this.micropolisengine.JSCallback(e), this.micropolis.setCallback(this.callback, this)) : this.callback = null, this.render = n || (() => {
      });
      const r = Cc(this.micropolisengine, this.micropolis);
      r ? (this.mapData = r.mapData, this.mopData = r.mopData) : console.warn("MicropolisSimulator: HEAPU16 view unavailable; mapData/mopData left null"), this.micropolis.init(), this.isInitialized = true;
    }
    syncMapViews() {
      if (!this.micropolisengine || !this.micropolis) return false;
      const e = Cc(this.micropolisengine, this.micropolis);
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
  async function zp(t, e) {
    const n = Il();
    if (n.simulator && (Ln = n.simulator), Ln ? Ln.registerRenderCallback(e || (() => {
    })) : (Ln = new Wp(), await Ln.initialize(t, e), Ln.registerRenderCallback(e || (() => {
    })), Ln.loadDefaultCityOnce(), Ln.micropolis.enableDisasters = true, Ln.setSpeed(Ln.speed), Ln.setPaused(false), n.simulator = Ln), n.viewCount = (n.viewCount || 0) + 1, n.viewCount === 1) try {
      Ln.setPaused(false);
    } catch {
    }
    return Ln;
  }
  function Hp(t) {
    const e = Il();
    if (e.simulator && (t && e.simulator.unregisterRenderCallback(t), e.viewCount = Math.max(0, (e.viewCount || 0) - 1), e.viewCount, e.viewCount === 0)) try {
      e.simulator.setPaused(true);
    } catch {
    }
  }
  const qp = {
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
  function cs(t) {
    return t < 0 ? "" : qp[t] ?? `City message #${t}`;
  }
  const Hu = /* @__PURE__ */ new Set([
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
  ]), Vp = /* @__PURE__ */ new Set([
    20,
    23,
    41,
    42
  ]), tr = [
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
  ], qu = "micropolis-tile-set";
  function Yp() {
    var _a2;
    try {
      const t = Number((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(qu));
      return Number.isInteger(t) && t >= 0 && t < tr.length ? t : 0;
    } catch {
      return 0;
    }
  }
  function Ll(t) {
    var _a2;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem(qu, String(t));
    } catch {
    }
  }
  let zt = X(null);
  function wn() {
    var _a2;
    const t = (_a2 = a(zt)) == null ? void 0 : _a2.micropolis;
    if (!t) throw new Error("micropolisReactive: attach MicropolisSimulator before engine access");
    return t;
  }
  let lo = X(0), xi = X(0), Ti = X(0), co = X(""), $a = X(""), Wa = X(0), za = X(0), Ha = X(0), uo = X(0), fo = X(0), ho = X(1), ts = X(false), fa = X(Rt(Io)), qa = X(0), ha = X(0), po = X(0), _n = X(0), Rc = X(0), Ic = X(Rt({
    x: 0,
    y: 0,
    w: 0,
    h: 0
  })), mo = X(0), Zs = X(0), Va = X(0), Ya = X(-1), ja = X(0), Ga = X(0), Xa = X(false), Ka = X(false), Ki = X(false), Qs = X(Rt({
    visible: false
  })), Ja = X(0), Za = X(0), Qa = X(0);
  function Ut() {
    var _a2, _b2;
    const t = (_a2 = a(zt)) == null ? void 0 : _a2.micropolis;
    t && (I(lo, t.totalFunds, true), I(xi, t.cityYear, true), I(Ti, t.cityMonth, true), I(co, t.cityName, true), I($a, t.cityFileName, true), I(uo, ((_b2 = t.gameLevel) == null ? void 0 : _b2.value) ?? Number(t.gameLevel), true), I(fo, t.simSpeed, true), I(ho, t.simPasses, true), I(ts, t.simPaused, true), I(po, t.cityTax, true), I(Ja, t.cityPop, true), I(Za, t.cityScore, true), I(Qa, t.cityTime, true));
  }
  let pa = null, go = X(null), Vu = null, Yu = null, el = null, tl = X(Rt({
    strength: 0,
    at: 0
  }));
  const Lc = 2e3;
  let Gr = Rt([]);
  class jp {
    autoGoto(e, n, r, i, o) {
      var _a2;
      (_a2 = a(go)) == null ? void 0 : _a2(r, i, true);
    }
    didGenerateMap(e, n, r) {
      Ut(), Ft(_n);
    }
    didLoadCity(e, n, r) {
      Ut(), Ft(_n);
    }
    didLoadScenario(e, n, r, i) {
      Ut();
    }
    didLoseGame(e, n) {
      Ut();
    }
    didSaveCity(e, n, r) {
      Ut();
    }
    didTool(e, n, r, i, o) {
      Ft(_n);
    }
    didWinGame(e, n) {
      Ut();
    }
    didntLoadCity(e, n, r) {
    }
    didntSaveCity(e, n, r) {
    }
    makeSound(e, n, r, i, o, c) {
      Vu == null ? void 0 : Vu(r, i, o, c);
    }
    newGame(e, n) {
      Ut(), Ft(_n);
    }
    saveCityAs(e, n, r) {
      Ut();
    }
    sendMessage(e, n, r, i, o, c, u) {
      var _a2, _b2, _c;
      I(Ya, r, true), I(ja, i, true), I(Ga, o, true), I(Xa, c, true), I(Ka, u, true);
      const h = Gr[Gr.length - 1];
      r > 0 && !(h && h.index === r && h.year === a(xi) && h.month === a(Ti)) && (Gr.push({
        index: r,
        x: i,
        y: o,
        picture: c,
        important: u,
        year: a(xi),
        month: a(Ti)
      }), i >= 0 && o >= 0 && Hu.has(r) && ((_b2 = (_a2 = a(zt)) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.autoGoto) && ((_c = a(go)) == null ? void 0 : _c(i, o, true)), Gr.length > Lc && Gr.splice(0, Gr.length - Lc));
    }
    showBudgetAndWait(e, n) {
      I(Ki, true), Ft(mo), Yu == null ? void 0 : Yu();
    }
    showZoneStatus(e, n, r, i, o, c, u, h, f, y) {
      I(Qs, {
        visible: true,
        tileCategory: r,
        populationDensity: i,
        landValue: o,
        crimeRate: c,
        pollution: u,
        growthRate: h,
        x: f,
        y
      }, true);
    }
    simulateRobots(e, n) {
    }
    simulateChurch(e, n, r, i, o) {
    }
    startEarthquake(e, n, r) {
      Ft(_n), I(tl, {
        strength: r,
        at: performance.now()
      }, true), el == null ? void 0 : el(r);
    }
    startGame(e, n) {
      Ut();
    }
    startScenario(e, n, r) {
      Ut();
    }
    updateBudget(e, n) {
      Ft(mo);
    }
    updateCityName(e, n, r) {
      I(co, r, true);
    }
    updateDate(e, n, r, i) {
      I(xi, r, true), I(Ti, i, true);
    }
    updateDemand(e, n, r, i, o) {
      I(Wa, r, true), I(za, i, true), I(Ha, o, true);
    }
    updateEvaluation(e, n) {
      Ft(Zs);
    }
    updateFunds(e, n, r) {
      I(lo, r, true);
    }
    updateGameLevel(e, n, r) {
      I(uo, r, true);
    }
    updateHistory(e, n) {
      Ft(Va);
    }
    updateMap(e, n) {
      Ft(_n);
    }
    updateOptions(e, n) {
      Ft(qa), Ut();
    }
    updatePasses(e, n, r) {
      I(ho, r, true);
    }
    updatePaused(e, n, r) {
      I(ts, r, true);
    }
    updateSpeed(e, n, r) {
      I(fo, r, true);
    }
    updateTaxRate(e, n, r) {
      I(po, r, true);
    }
    delete() {
    }
  }
  const Gp = new jp();
  function Xp() {
    var _a2, _b2, _c;
    const t = (_a2 = a(zt)) == null ? void 0 : _a2.micropolis;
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
  function ju() {
    var _a2;
    const t = (_a2 = a(zt)) == null ? void 0 : _a2.micropolisengine;
    return t ? {
      w: t.WORLD_W,
      h: t.WORLD_H
    } : null;
  }
  function ma(t, e) {
    const n = ju();
    return !n || t < 0 || e < 0 || t >= n.w || e >= n.h ? null : e * n.w + t;
  }
  const K = {
    get engineCallback() {
      return Gp;
    },
    attach(t) {
      var _a2;
      I(zt, t, true), t.onPausedChange = (e) => {
        I(ts, e, true);
      }, t.onSpeedChange = (e) => {
        I(fa, e.id, true);
      }, t.onTileSetChange = (e) => {
        I(ha, e, true), Ll(e);
      }, I(ha, t.tileSet ?? 0, true), I(fa, ((_a2 = t.speed) == null ? void 0 : _a2.id) ?? Io, true), Ut();
    },
    detach() {
      a(zt) && (a(zt).onPausedChange = null, a(zt).onSpeedChange = null, a(zt).onTileSetChange = null), I(zt, null);
    },
    syncFromEngine: Ut,
    get quake() {
      return a(tl);
    },
    get simulator() {
      return a(zt);
    },
    get wasmModule() {
      var _a2;
      return ((_a2 = a(zt)) == null ? void 0 : _a2.micropolisengine) ?? null;
    },
    memory: {
      get mapU16() {
        var _a2;
        return ((_a2 = a(zt)) == null ? void 0 : _a2.mapData) ?? null;
      },
      get mopU16() {
        var _a2;
        return ((_a2 = a(zt)) == null ? void 0 : _a2.mopData) ?? null;
      },
      get heapU16() {
        var _a2;
        const t = (_a2 = a(zt)) == null ? void 0 : _a2.micropolisengine;
        return t ? zu(t) : null;
      },
      get mapWordLength() {
        var _a2;
        const t = (_a2 = a(zt)) == null ? void 0 : _a2.micropolis;
        return t ? t.getMapSize() / 2 : 0;
      },
      get mopWordLength() {
        var _a2;
        const t = (_a2 = a(zt)) == null ? void 0 : _a2.micropolis;
        return t ? t.getMopSize() / 2 : 0;
      },
      bounds: ju,
      tileLinearIndex: ma,
      mapByteAddress() {
        var _a2, _b2;
        return ((_b2 = (_a2 = a(zt)) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.getMapAddress()) ?? 0;
      },
      mopByteAddress() {
        var _a2, _b2;
        return ((_b2 = (_a2 = a(zt)) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.getMopAddress()) ?? 0;
      }
    },
    peek: {
      scalars: Xp,
      tile(t, e) {
        var _a2;
        const n = (_a2 = a(zt)) == null ? void 0 : _a2.micropolis;
        return !n || ma(t, e) === null ? null : n.getTile(t, e);
      }
    },
    poke: {
      setTile(t, e, n) {
        const r = wn();
        ma(t, e) !== null && (r.setTile(t, e, n), Ft(_n));
      },
      setFunds(t) {
        wn().setFunds(t), Ut();
      },
      setCityTax(t) {
        wn().setCityTax(t), Ut();
      },
      setPasses(t) {
        wn().setPasses(t), Ut();
      },
      setSpeed(t) {
        wn().setSpeed(t), Ut();
      },
      setGameLevel(t) {
        wn().setGameLevel(t), Ut();
      },
      pause() {
        wn().pause(), Ut();
      },
      resume() {
        wn().resume(), Ut();
      },
      doTool(t, e, n) {
        const r = wn().doTool(t, e, n);
        return Ft(_n), r;
      },
      loadCity(t) {
        const e = wn().loadCity(t);
        return Ut(), Ft(_n), e;
      },
      generateSomeRandomCity() {
        wn().generateSomeRandomCity(), Ut(), Ft(_n);
      },
      clearMap() {
        wn().clearMap(), Ut(), Ft(_n);
      },
      generateMap(t) {
        wn().generateMap(t), Ut(), Ft(_n);
      },
      updateMaps() {
        wn().updateMaps(), Ft(_n);
      },
      updateEvaluation() {
        wn().updateEvaluation(), Ft(Zs);
      },
      updateFundsFromEngine() {
        wn().updateFunds(), Ut();
      },
      doBudget() {
        wn().doBudget(), Ut(), I(Ki, false);
      },
      setAutoBudget(t) {
        wn().setAutoBudget(t), Ut();
      },
      bumpMap() {
        Ft(_n);
      }
    },
    registerMapPan(t) {
      I(go, t, true);
    },
    registerEarthquake(t) {
      el = t;
    },
    shakeFor(t) {
      Ft(_n), I(tl, {
        strength: t,
        at: performance.now()
      }, true), el == null ? void 0 : el(t);
    },
    registerBudgetWait(t) {
      Yu = t;
    },
    get messageLog() {
      return Gr;
    },
    registerMapCamera(t) {
      pa = t;
    },
    get mapCamera() {
      return (pa == null ? void 0 : pa.get()) ?? null;
    },
    setMapCamera(t) {
      pa == null ? void 0 : pa.set(t);
    },
    panMapTo(t, e, n = false) {
      var _a2;
      (_a2 = a(go)) == null ? void 0 : _a2(t, e, n);
    },
    registerSound(t) {
      Vu = t;
    },
    clearBudgetModalRequest() {
      I(Ki, false);
    },
    clearZoneStatus() {
      I(Qs, {
        visible: false
      }, true);
    },
    get attachedSimulator() {
      return a(zt);
    },
    get totalFunds() {
      return a(lo);
    },
    get cityYear() {
      return a(xi);
    },
    get cityMonth() {
      return a(Ti);
    },
    get cityName() {
      return a(co);
    },
    get cityFileName() {
      return a($a);
    },
    get demandR() {
      return a(Wa);
    },
    get demandC() {
      return a(za);
    },
    get demandI() {
      return a(Ha);
    },
    get gameLevel() {
      return a(uo);
    },
    get simSpeed() {
      return a(fo);
    },
    get simPasses() {
      return a(ho);
    },
    get simPaused() {
      return a(ts);
    },
    get speedId() {
      return a(fa);
    },
    get tileSet() {
      return a(ha);
    },
    get optionsRevision() {
      return a(qa);
    },
    bumpOptions() {
      Ft(qa);
    },
    get cityTax() {
      return a(po);
    },
    get mapRevision() {
      return a(_n);
    },
    get mapCameraRevision() {
      return a(Rc);
    },
    bumpMapCameraRevision() {
      Ft(Rc);
    },
    get mapView() {
      return a(Ic);
    },
    setMapView(t, e, n, r) {
      I(Ic, {
        x: t,
        y: e,
        w: n,
        h: r
      }, true);
    },
    get budgetRevision() {
      return a(mo);
    },
    get evaluationRevision() {
      return a(Zs);
    },
    get historyRevision() {
      return a(Va);
    },
    get messageIndex() {
      return a(Ya);
    },
    get messageX() {
      return a(ja);
    },
    get messageY() {
      return a(Ga);
    },
    get messagePicture() {
      return a(Xa);
    },
    get messageImportant() {
      return a(Ka);
    },
    get budgetModalRequested() {
      return a(Ki);
    },
    get zoneStatus() {
      return a(Qs);
    },
    get cityPop() {
      return a(Ja);
    },
    get cityScore() {
      return a(Za);
    },
    get cityTime() {
      return a(Qa);
    },
    get worldWidth() {
      var _a2, _b2;
      return ((_b2 = (_a2 = a(zt)) == null ? void 0 : _a2.micropolisengine) == null ? void 0 : _b2.WORLD_W) ?? 0;
    },
    get worldHeight() {
      var _a2, _b2;
      return ((_b2 = (_a2 = a(zt)) == null ? void 0 : _a2.micropolisengine) == null ? void 0 : _b2.WORLD_H) ?? 0;
    },
    getSnapshot() {
      var _a2, _b2, _c, _d2;
      return {
        totalFunds: a(lo),
        cityYear: a(xi),
        cityMonth: a(Ti),
        cityName: a(co),
        cityFileName: a($a),
        demandR: a(Wa),
        demandC: a(za),
        demandI: a(Ha),
        gameLevel: a(uo),
        simSpeed: a(fo),
        simPasses: a(ho),
        simPaused: a(ts),
        cityTax: a(po),
        mapRevision: a(_n),
        budgetRevision: a(mo),
        evaluationRevision: a(Zs),
        historyRevision: a(Va),
        messageIndex: a(Ya),
        messageX: a(ja),
        messageY: a(Ga),
        messagePicture: a(Xa),
        messageImportant: a(Ka),
        budgetModalRequested: a(Ki),
        zoneStatus: a(Qs),
        cityPop: a(Ja),
        cityScore: a(Za),
        cityTime: a(Qa),
        worldWidth: ((_b2 = (_a2 = a(zt)) == null ? void 0 : _a2.micropolisengine) == null ? void 0 : _b2.WORLD_W) ?? 0,
        worldHeight: ((_d2 = (_c = a(zt)) == null ? void 0 : _c.micropolisengine) == null ? void 0 : _d2.WORLD_H) ?? 0
      };
    }
  }, fi = 1e-6;
  function ga(t, e, n) {
    return Math.max(e, Math.min(n, t));
  }
  class Kp {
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
      this.panX = ga(e, this.panXMin, this.panXMax), this.panY = ga(n, this.panYMin, this.panYMax);
    }
    panBy(e, n) {
      this.panTo(this.panX + e, this.panY + n);
    }
    panToKeepWorldAtScreen(e, n) {
      const r = this.effectiveZoom();
      if (Math.abs(r) < fi || Math.abs(this.tileWidth) < fi || Math.abs(this.tileHeight) < fi) return;
      const [i, o] = e, [c, u] = n, h = i - (c - this.screenWidth * this.screenAnchorX) / (r * this.tileWidth), f = o - (u - this.screenHeight * this.screenAnchorY) / (r * this.tileHeight);
      this.panTo(h, f);
    }
    zoomTo(e) {
      this.zoom = ga(e, this.zoomMin, this.zoomMax);
    }
    zoomBy(e) {
      this.zoomTo(this.zoom * e);
    }
    screenToWorldTile(e) {
      const [n, r] = e, i = n - this.screenWidth * this.screenAnchorX, o = r - this.screenHeight * this.screenAnchorY, c = i / this.effectiveZoom(), u = o / this.effectiveZoom(), h = c / this.tileWidth + this.panX, f = u / this.tileHeight + this.panY;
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
      const [n, r] = e, i = n - this.panX, o = r - this.panY, c = this.effectiveZoom(), u = i * c * this.tileWidth + this.screenWidth * this.screenAnchorX, h = o * c * this.tileHeight + this.screenHeight * this.screenAnchorY;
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
      const n = e ?? new Float32Array(9), r = this.effectiveZoom(), i = this.tileWidth, o = this.tileHeight;
      return n[0] = r * i, n[1] = 0, n[2] = 0, n[3] = 0, n[4] = r * o, n[5] = 0, n[6] = this.screenWidth * this.screenAnchorX - this.panX * r * i, n[7] = this.screenHeight * this.screenAnchorY - this.panY * r * o, n[8] = 1, n;
    }
    screenToWorldTileMatrix(e) {
      const n = e ?? new Float32Array(9), r = this.effectiveZoom(), i = this.tileWidth, o = this.tileHeight;
      if (Math.abs(r) < fi || Math.abs(i) < fi || Math.abs(o) < fi) return n.fill(0), n[8] = 1, n;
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
      ]), [u, h] = this.worldTileToScreen([
        e + r,
        n + i
      ]), f = Math.min(o, u), y = Math.min(c, h);
      return {
        x: f,
        y,
        w: Math.abs(u - o),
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
      let n = 1 / 0, r = 1 / 0, i = -1 / 0, o = -1 / 0;
      for (const c of e) {
        const [u, h] = this.screenToWorldTile(c);
        n = Math.min(n, u), r = Math.min(r, h), i = Math.max(i, u), o = Math.max(o, h);
      }
      return {
        minX: n,
        minY: r,
        maxX: i,
        maxY: o
      };
    }
  }
  const Jp = [
    "ok",
    "space",
    "bounds",
    "points",
    "_constraints",
    "_meta"
  ];
  function Zp(t) {
    return Jp.includes(t);
  }
  function Qp(t) {
    return t ? Object.keys(t).filter((e) => !Zp(e)) : [];
  }
  function em(t) {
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
  function tm(t, e) {
    return em({
      ok: (t == null ? void 0 : t.ok) ?? true,
      space: (t == null ? void 0 : t.space) ?? "screen",
      bounds: t == null ? void 0 : t.bounds,
      points: t == null ? void 0 : t.points,
      _constraints: t == null ? void 0 : t._constraints,
      _meta: t == null ? void 0 : t._meta,
      ...nm(t),
      ...e
    });
  }
  function nm(t) {
    if (!t) return {};
    const e = {};
    for (const n of Qp(t)) e[n] = t[n];
    return e;
  }
  function rm(t, e) {
    let n = false;
    e.frame > t.frame && (t.frame = e.frame);
    for (const r of e.removed ?? []) r in t.values && (delete t.values[r], n = true);
    for (const [r, i] of Object.entries(e.updates ?? {})) {
      const o = t.values[r];
      (!o || JSON.stringify(o) !== JSON.stringify(i)) && (t.values[r] = i, n = true);
    }
    for (const [r, i] of Object.entries(e.propUpdates ?? {})) {
      const o = tm(t.values[r], i), c = t.values[r];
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
  function im(t) {
    return {
      frame: 0,
      values: {}
    };
  }
  function sm(t, e, n) {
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
  class Ol {
    constructor() {
      __publicField(this, "canvas");
      __publicField(this, "context");
      __publicField(this, "mapData", new Uint16Array(1));
      __publicField(this, "mopData", new Uint16Array(1));
      __publicField(this, "mapWidth", 120);
      __publicField(this, "mapHeight", 100);
      __publicField(this, "viewport", new Kp());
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
    async initialize(e, n, r, i, o, c, u, h, f) {
      this.canvas = e, this.context = n, this.mapData = r, this.mopData = i, this.mapWidth = o, this.mapHeight = c, this.atlasTileWidth = u, this.atlasTileHeight = h, this.tileLayers = f.map((y) => sm(y, u, h)), this.tileTextureURLs = this.tileLayers.map((y) => y.url), this.panXMax = this.mapWidth, this.panYMax = this.mapHeight, this.syncViewportMapSize();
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
  class om extends Ol {
    constructor() {
      super(...arguments);
      __publicField(this, "atlases", []);
    }
    async initialize(e, n, r, i, o, c, u, h, f) {
      await super.initialize(e, n, r, i, o, c, u, h, f), this.context = n, this.zoom = 1, this.atlases = await Promise.all(this.tileLayers.map((y) => y.url ? am(y) : null));
    }
    render() {
      var _a2;
      if (!this.canvas || !this.context) throw new Error("CanvasTileRenderer requires an initialized canvas and 2D context.");
      const e = this.atlases[this.tileLayer] ?? this.atlases.find((o) => o !== null);
      if (!e) return;
      this.syncViewportScreenScale(false);
      const n = Ap({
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
      const r = Pp(n, this.mapData, e, this.mopData), i = new Uint8ClampedArray(r.data);
      this.context.putImageData(new ImageData(i, r.width, r.height), 0, 0);
    }
  }
  async function am(t) {
    const e = await lm(t.url), n = document.createElement("canvas");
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
  function lm(t) {
    return new Promise((e, n) => {
      const r = new Image();
      r.onload = () => e(r), r.onerror = () => n(new Error(`Failed to load tile atlas: ${t}`)), r.src = t;
    });
  }
  function cm(t, e, n) {
    const r = (t == null ? void 0 : t.strideX) ?? (t == null ? void 0 : t.tileWidth) ?? 16, i = (t == null ? void 0 : t.strideY) ?? (t == null ? void 0 : t.tileHeight) ?? 16, o = (t == null ? void 0 : t.atlasWidth) ?? e - ((t == null ? void 0 : t.atlasX) ?? 0), c = (t == null ? void 0 : t.atlasHeight) ?? n - ((t == null ? void 0 : t.atlasY) ?? 0), u = Math.max(1, Math.floor(o / r)), h = Math.max(1, Math.floor(c / i)), f = u * h, y = (t == null ? void 0 : t.tileCount) ?? f, v = (t == null ? void 0 : t.tilesPerSet) ?? y, g = Math.max(1, Math.ceil(v / u)), k = Math.max(1, Math.floor(c / (g * i)));
    return {
      tilesPerRow: u,
      tilesPerSet: v,
      rowsPerSet: g,
      setsPerTexture: k,
      tileCount: y
    };
  }
  function um(t) {
    return t.sampling === "pixel" || t.sampling === "nearest" ? 0 : 1;
  }
  class dm extends Ol {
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
    async initialize(e, n, r, i, o, c, u, h, f) {
      await super.initialize(e, n, r, i, o, c, u, h, f), this.context = n, this.zoom = 1, this.tileProgramInfo = this.createShaderProgram(), this.tileBufferInfo = this.createBuffers(), this.mapTexture = this.createMapTexture(r, o, c), this.mopTexture = this.createMapTexture(i, o, c), await this.loadTextures(f);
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
              this.tilesWidth = f.width, this.tilesHeight = f.height, this.tileSetInfos[r] = cm(this.tileLayers[r], f.width, f.height), this.context.bindTexture(this.context.TEXTURE_2D, i), this.context.texImage2D(this.context.TEXTURE_2D, 0, this.context.RGBA, this.context.RGBA, this.context.UNSIGNED_BYTE, f), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_WRAP_S, this.context.CLAMP_TO_EDGE), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_WRAP_T, this.context.CLAMP_TO_EDGE), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_MIN_FILTER, this.textureMinFilter(this.tileLayers[r])), this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_MAG_FILTER, this.textureMagFilter(this.tileLayers[r])), ((_a3 = this.tileLayers[r]) == null ? void 0 : _a3.mipmaps) === "gpu" && this.context.generateMipmap(this.context.TEXTURE_2D), u();
            }, f.onerror = () => {
              h(new Error(`Failed to load texture ${r} at ${o}`));
            }, f.src = o;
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
          for (const [h, f] of Object.entries(u)) if (u === null) throw new Error(`Shader uniform location not found: ${c} ${h}`);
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
      this.context.uniform4f(this.tileProgramInfo.uniformLocations.tileSourceStride, e.tileWidth, e.tileHeight, e.strideX, e.strideY), this.context.uniform4f(this.tileProgramInfo.uniformLocations.tileSetInfo, n.tilesPerRow, n.tilesPerSet, n.rowsPerSet, n.setsPerTexture), this.context.uniform4f(this.tileProgramInfo.uniformLocations.tileAtlasRect, e.atlasX, e.atlasY, e.atlasWidth ?? this.tilesWidth - e.atlasX, e.atlasHeight ?? this.tilesHeight - e.atlasY), this.context.uniform4f(this.tileProgramInfo.uniformLocations.tilePolicy, n.tileCount, e.wrap === "repeat" ? 1 : 0, um(e), 0), this.context.uniform2f(this.tileProgramInfo.uniformLocations.tileRotateLayer, this.tileRotate, this.tileLayer), this.context.activeTexture(this.context.TEXTURE0), this.context.bindTexture(this.context.TEXTURE_2D, this.mapTexture), this.context.texSubImage2D(this.context.TEXTURE_2D, 0, 0, 0, this.mapHeight, this.mapWidth, this.context.RED_INTEGER, this.context.UNSIGNED_SHORT, this.mapData), this.context.uniform1i(this.tileProgramInfo.uniformLocations.map, 0), this.context.activeTexture(this.context.TEXTURE1), this.context.bindTexture(this.context.TEXTURE_2D, this.mopTexture), this.context.texSubImage2D(this.context.TEXTURE_2D, 0, 0, 0, this.mapHeight, this.mapWidth, this.context.RED_INTEGER, this.context.UNSIGNED_SHORT, this.mopData), this.context.uniform1i(this.tileProgramInfo.uniformLocations.mop, 1);
      for (let r = 0; r < this.tileLayerCount; r++) {
        const i = this.tilesTextures[r], o = this.tileProgramInfo.uniformLocations.tiles[r], c = this.context.TEXTURE2 + r;
        this.context.activeTexture(c), this.context.bindTexture(this.context.TEXTURE_2D, i), this.context.uniform1i(o, 2 + r);
      }
      this.context.uniform2f(this.tileProgramInfo.uniformLocations.mapSize, this.mapHeight, this.mapWidth), this.context.bindBuffer(this.context.ARRAY_BUFFER, this.tileBufferInfo.position), this.context.vertexAttribPointer(this.tileProgramInfo.attributeLocations.position, 3, this.context.FLOAT, false, 0, 0), this.context.enableVertexAttribArray(this.tileProgramInfo.attributeLocations.position), this.updateScreenTileArray(), this.context.bindBuffer(this.context.ARRAY_BUFFER, this.tileBufferInfo.screenTile), this.context.vertexAttribPointer(this.tileProgramInfo.attributeLocations.screenTile, 2, this.context.FLOAT, false, 0, 0), this.context.enableVertexAttribArray(this.tileProgramInfo.attributeLocations.screenTile), this.context.bindBuffer(this.context.ELEMENT_ARRAY_BUFFER, this.tileBufferInfo.indices), this.context.drawElements(this.context.TRIANGLES, 6, this.context.UNSIGNED_SHORT, 0);
    }
  }
  const qi = 24, fm = [
    1,
    1,
    1,
    1
  ], va = "", hm = `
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
  class pm {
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
        code: hm
      });
      this.pipeline = e.createRenderPipeline({
        layout: "auto",
        vertex: {
          module: r,
          entryPoint: "vs",
          buffers: [
            {
              arrayStride: qi * 4,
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
      }), this.upload(va, 1, 1, new Uint8Array([
        255,
        255,
        255,
        255
      ]));
    }
    encode(e, n, r, i, o = 0) {
      const c = i.flatMap((g) => g.quads);
      if (!c.length) return;
      this.device.queue.writeBuffer(this.screenBuffer, 0, new Float32Array([
        n,
        r,
        0,
        0
      ]));
      const u = new Float32Array(c.length * qi), h = [];
      let f = 0;
      for (const g of c) {
        const k = g.sheetUrl ?? va, x = this.sheet(k);
        if (typeof x == "string") continue;
        const b = k !== va;
        let E = b ? g.srcX ?? 0 : 0, C = b ? g.srcY ?? 0 : 0, M = b ? g.srcW ?? x.width : 1, U = b ? g.srcH ?? x.height : 1;
        g.flipX && ([E, M] = [
          E + M,
          -M
        ]), g.flipY && ([C, U] = [
          C + U,
          -U
        ]);
        const T = g.color ?? fm, L = f * qi;
        u.set([
          g.x,
          g.y,
          g.w,
          g.h,
          E,
          C,
          M,
          U
        ], L), u.set(T, L + 8), u.set(g.color2 ?? T, L + 12), u.set([
          g.dash ?? 0,
          g.axis === "y" ? 1 : 0,
          g.origin ?? 0,
          g.offset ?? 0
        ], L + 16), u.set([
          g.opacity ?? 1,
          g.rotation ?? 0,
          g.pivotX ?? g.x + g.w / 2,
          g.pivotY ?? g.y + g.h / 2
        ], L + 20);
        const O = h[h.length - 1];
        O && O.bindGroup === x.bindGroup ? O.count++ : h.push({
          bindGroup: x.bindGroup,
          first: f,
          count: 1
        }), f++;
      }
      if (!f) return;
      const y = f * qi * 4;
      let v = this.buffers[o] ?? null;
      (!v || v.size < y) && (v == null ? void 0 : v.destroy(), v = this.buffers[o] = this.device.createBuffer({
        size: Math.max(1024, 2 ** Math.ceil(Math.log2(y))),
        usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
      })), this.device.queue.writeBuffer(v, 0, u, 0, f * qi), e.setPipeline(this.pipeline), e.setVertexBuffer(0, v);
      for (const g of h) e.setBindGroup(0, g.bindGroup), e.draw(6, g.count, 0, g.first);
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
      return n || (this.sheets.set(e, "loading"), mm(e).then(({ width: r, height: i, data: o }) => {
        var _a2;
        this.upload(e, r, i, o), (_a2 = this.onSheetLoaded) == null ? void 0 : _a2.call(this);
      }).catch(() => this.sheets.set(e, "failed")), "loading");
    }
  }
  async function mm(t) {
    const e = await fetch(t);
    if (!e.ok) throw new Error(`sprite sheet ${t}: ${e.status}`);
    const n = await createImageBitmap(await e.blob(), {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none"
    }), i = new OffscreenCanvas(n.width, n.height).getContext("2d");
    i.drawImage(n, 0, 0);
    const o = i.getImageData(0, 0, n.width, n.height);
    return gm(o.data), {
      width: o.width,
      height: o.height,
      data: o.data
    };
  }
  function gm(t) {
    for (let i = 3; i < t.length; i += 4) if (t[i] < 255) return;
    const [e, n, r] = [
      t[0],
      t[1],
      t[2]
    ];
    for (let i = 0; i < t.length; i += 4) t[i] === e && t[i + 1] === n && t[i + 2] === r && (t[i + 3] = 0);
  }
  const Gu = 9, ya = Gu * 4, vm = `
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
  class ym {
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
        code: vm
      });
      this.pipeline = e.createRenderPipeline({
        layout: "auto",
        vertex: {
          module: r,
          entryPoint: "vs",
          buffers: [
            {
              arrayStride: ya * 4,
              stepMode: "instance",
              attributes: Array.from({
                length: Gu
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
      const c = new Float32Array(o.length * ya);
      o.forEach((h, f) => {
        const y = f * ya;
        c.set([
          h.l,
          h.t,
          h.r,
          h.b,
          h.inner,
          h.code,
          h.outer,
          h.dash
        ], y), c.set(h.innerTL, y + 8), c.set(h.innerBR, y + 12), c.set(h.code1, y + 16), c.set(h.code2, y + 20), c.set(h.outerTL, y + 24), c.set(h.outerBR, y + 28), c.set([
          h.march ?? 0,
          0,
          0,
          0
        ], y + 32);
      });
      const u = c.byteLength;
      (!this.buffer || this.buffer.size < u) && ((_a2 = this.buffer) == null ? void 0 : _a2.destroy(), this.buffer = this.device.createBuffer({
        size: Math.max(1024, 2 ** Math.ceil(Math.log2(u))),
        usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
      })), this.device.queue.writeBuffer(this.buffer, 0, c), e.setPipeline(this.pipeline), e.setBindGroup(0, this.bindGroup), e.setVertexBuffer(0, this.buffer), e.draw(6, o.length);
    }
  }
  function bm() {
    return {
      sprites: [],
      extra: [],
      tileCursors: [],
      pointers: [],
      cursorScale: "auto",
      cursorSteps: Ip,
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
  function wm(t, e, n) {
    const r = t.atlasWidth ?? e - t.atlasX, i = t.atlasHeight ?? n - t.atlasY, o = Math.max(1, Math.floor(r / t.strideX)), c = Math.max(1, Math.floor(i / t.strideY)), u = o * c, h = t.tileCount ?? u, f = t.tilesPerSet ?? h, y = Math.max(1, Math.ceil(f / o)), v = Math.max(1, Math.floor(i / (y * t.strideY)));
    return {
      tilesPerRow: o,
      tilesPerSet: f,
      rowsPerSet: y,
      setsPerTexture: v,
      tileCount: h
    };
  }
  class Rr extends Ol {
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
      __publicField(this, "overlays", bm());
      __publicField(this, "onNeedsRender", null);
      __publicField(this, "throbPeriod", 0.6);
    }
    async initialize(e, n, r, i, o, c, u, h, f) {
      await super.initialize(e, n, r, i, o, c, u, h, f), this.zoom = 1;
      const y = navigator.gpu;
      if (!y) throw new Error("WebGPU is not available in this browser.");
      const v = await y.requestAdapter();
      if (!v) throw new Error("WebGPU adapter unavailable.");
      this.device = await v.requestDevice(), this.presentationFormat = y.getPreferredCanvasFormat(), this.context = n, this.context.configure({
        device: this.device,
        format: this.presentationFormat,
        alphaMode: "opaque"
      }), this.uniformBuffer = this.device.createBuffer({
        size: 7 * 16,
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }), this.mapTexture = this.createUint16Texture(this.mapHeight, this.mapWidth), this.mopTexture = this.createUint16Texture(this.mapHeight, this.mapWidth), this.pipeline = this.createPipeline(), this.overlayGpu = new pm(this.device, this.presentationFormat), this.frameGpu = new ym(this.device, this.presentationFormat), this.overlayGpu.onSheetLoaded = () => {
        var _a2;
        return (_a2 = this.onNeedsRender) == null ? void 0 : _a2.call(this);
      }, this.tileLayersGpu = await Promise.all(this.tileLayers.map((g) => g.url ? this.loadTileLayer(g) : null));
    }
    render() {
      var _a2, _b2, _c;
      if (!this.canvas || !this.context || !this.device || !this.pipeline || !this.uniformBuffer || !this.mapTexture || !this.mopTexture) throw new Error("WebGPUTileRenderer is not initialized.");
      const e = this.tileLayersGpu[this.tileLayer] ?? this.tileLayersGpu.find((y) => y !== null);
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
      const c = this.overlays, u = this.canvas.width, h = this.canvas.height;
      (_a2 = this.overlayGpu) == null ? void 0 : _a2.encode(o, u, h, [
        {
          name: "sprites",
          quads: c.show.sprites ? c.sprites : []
        },
        ...c.extra
      ], 0);
      const f = performance.now() / 1e3;
      c.show.tileCursors && ((_b2 = this.frameGpu) == null ? void 0 : _b2.encode(o, u, h, f, this.tileCursorLayer(f))), (_c = this.overlayGpu) == null ? void 0 : _c.encode(o, u, h, [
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
      return e.cursorScale !== "auto" ? Math.max(1, Math.round(e.cursorScale)) : Mp(this.devicePixelsPerTile(), e.cursorSteps);
    }
    animating() {
      return this.overlays.show.tileCursors && this.overlays.tileCursors.some((e) => !!e.march || !!e.throb);
    }
    tileCursorLayer(e) {
      const n = this.overlays, r = Mc[n.palette] ?? Mc.x11, i = this.cursorUnit(), o = n.cursorStyle, c = 0.5 - 0.5 * Math.cos(2 * Math.PI * e / this.throbPeriod);
      return n.tileCursors.map((u) => {
        const [h, f] = this.worldTileToDevice(u.tileX, u.tileY), [y, v] = this.worldTileToDevice(u.tileX + u.tilesW, u.tileY + u.tilesH), g = i + Math.round((u.throb ?? 0) * i * c), k = Cp(u, r, o.look ?? "bevel");
        return {
          l: Ns(h),
          t: Ns(f),
          r: Ns(y),
          b: Ns(v),
          inner: (o.inner ?? 1) * g,
          code: (o.color ?? 1) * g,
          outer: (o.outer ?? 1) * g,
          dash: k.dashed ? (o.dash ?? 4) * i : 0,
          march: (u.march ?? 0) * i,
          ...k
        };
      });
    }
    pointerLayer() {
      const e = this.overlays, n = e.pointerScale === "auto" ? Math.max(1, Math.round(this.backingStoreScale())) : e.pointerScale;
      return e.pointers.flatMap((r) => Rp(r, n));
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
      const o = km(r * 2, 256), c = new Uint8Array(o * i), u = new Uint8Array(n.buffer, n.byteOffset, n.byteLength);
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
      const n = await _m(e.url), r = this.device.createTexture({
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
        info: wm(e, n.width, n.height)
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
  function km(t, e) {
    return Math.ceil(t / e) * e;
  }
  async function _m(t) {
    const e = await new Promise((n, r) => {
      const i = new Image();
      i.onload = () => n(i), i.onerror = () => r(new Error(`Failed to load tile texture: ${t}`)), i.src = t;
    });
    return createImageBitmap(e);
  }
  const Sm = [
    "webgpu",
    "canvas"
  ];
  function Xu(t, e = {}) {
    const n = e.prefer ?? Sm;
    for (const r of n) {
      if (r === "webgpu" && typeof navigator < "u" && navigator.gpu) {
        const i = t.getContext("webgpu");
        if (i) return {
          backend: "webgpu",
          renderer: new Rr(),
          context: i,
          webglContext: null
        };
      }
      if (r === "webgl") {
        const i = t.getContext("webgl2");
        if (i) return {
          backend: "webgl",
          renderer: new dm(),
          context: i,
          webglContext: i
        };
      }
      if (r === "canvas") {
        const i = t.getContext("2d");
        if (i) return {
          backend: "canvas",
          renderer: new om(),
          context: i,
          webglContext: null
        };
      }
    }
    return null;
  }
  let Ku = X(Rt([])), Ju = X(Rt([]));
  function xm(t) {
    I(Ju, t, true);
  }
  function Tm(t) {
    I(Ku, t, true);
  }
  function us() {
    return [
      ...a(Ju),
      ...a(Ku)
    ].sort((t, e) => (t.zIndex ?? 0) - (e.zIndex ?? 0));
  }
  const Em = [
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
  function Am(t, e) {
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
  const Lo = {
    fullSpeedScreenPxPerSec: 2400,
    rampMs: 2e3,
    minFactor: 0.15,
    curve: "smoothstep"
  };
  function Pm(t, e) {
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
  function Mm(t, e = Lo) {
    if (e.rampMs <= 0) return 1;
    const n = Pm(t / e.rampMs, e.curve);
    return e.minFactor + (1 - e.minFactor) * n;
  }
  const Cm = {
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
  function Rm(t, e, n, r = Lo) {
    const i = Mm(e, r), o = r.fullSpeedScreenPxPerSec * i, [c, u] = Cm[t];
    return {
      screenDx: c * o * n,
      screenDy: u * o * n
    };
  }
  function Im(t, e, n = Lo) {
    let r = 0, i = 0;
    for (const o of Object.keys(t)) {
      const c = t[o];
      if (c == null) continue;
      const u = Rm(o, c, e, n);
      r += u.screenDx, i += u.screenDy;
    }
    return {
      screenDx: r,
      screenDy: i
    };
  }
  function Lm(t, e, n, r = 1, i = 1) {
    const o = t.worldTileToScreenRect(e, n, r, i);
    return {
      x: o.x,
      y: o.y,
      w: o.w,
      h: o.h
    };
  }
  const Om = {
    edgePx: 64,
    maxVelocityPxPerSec: 1200,
    ramp: (t) => t * t
  };
  function Bs(t, e) {
    return t >= e.edgePx ? 0 : e.ramp(Math.min(1, Math.max(0, (e.edgePx - t) / e.edgePx)));
  }
  function Fm(t, e, n, r, i = Om) {
    const o = (Bs(n - t, i) - Bs(t, i)) * i.maxVelocityPxPerSec, c = (Bs(r - e, i) - Bs(e, i)) * i.maxVelocityPxPerSec;
    return {
      vx: o,
      vy: c
    };
  }
  class Zu {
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
      return n.cut && this.stopCut(), this.buffer(e).then((o) => {
        if (!o || n.cut && i !== this.cutAsked) return false;
        const c = r.createBufferSource();
        c.buffer = o, c.playbackRate.value = n.speed ?? 1;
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
  const nl = "cabinet-voice", Oc = [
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
  ], Fc = [
    ...Oc.map((t) => new RegExp(`^${t} \\((Premium|Enhanced)\\)`)),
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
    ...Oc.map((t) => new RegExp(`^${t}\\b`)),
    /^Microsoft (Zira|Hazel|Susan)\b/
  ], Dm = /^(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Deranged|Good News|Hysterical|Jester|Junior|Organ|Pipe Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Ralph|Fred|Grandma|Grandpa|Eddy|Flo|Reed|Rocko|Sandy|Shelley)\b/, Dc = (t) => {
    const e = Fc.findIndex((r) => r.test(t.name)), n = e < 0 ? Fc.length + (Dm.test(t.name) ? 1 : 0) : e;
    return (t.localService === false ? 1e3 : 0) + n;
  }, Nc = [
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
  ], rl = "cabinet-voice-you", ti = {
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
  }, Tt = Rt({
    name: "",
    you: "",
    voices: [],
    volume: ti.volume.normal,
    rate: ti.rate.normal,
    pitch: ti.pitch.normal
  });
  let Uc = false;
  function Bc() {
    var _a2;
    const t = ((_a2 = globalThis.speechSynthesis) == null ? void 0 : _a2.getVoices()) ?? [];
    Tt.voices = t.filter((e) => /^en\b/i.test(e.lang)).sort((e, n) => Dc(e) - Dc(n) || e.name.localeCompare(n.name));
  }
  function zr() {
    if (!(Uc || typeof window > "u" || !globalThis.speechSynthesis)) {
      Uc = true, Tt.name = localStorage.getItem(nl) ?? "", Tt.you = localStorage.getItem(rl) ?? "";
      for (const [t, e] of Object.entries(ti)) {
        const n = Number(localStorage.getItem(e.key) ?? NaN);
        Tt[t] = Number.isFinite(n) ? Math.min(e.max, Math.max(e.min, n)) : e.normal;
      }
      Bc(), speechSynthesis.addEventListener("voiceschanged", Bc);
    }
  }
  function $c(t, e) {
    const n = ti[t];
    Tt[t] = Math.min(n.max, Math.max(n.min, e)), Tt[t] === n.normal ? localStorage.removeItem(n.key) : localStorage.setItem(n.key, String(Tt[t]));
  }
  function Nm() {
    return zr(), {
      volume: Tt.volume,
      rate: Tt.rate,
      pitch: Tt.pitch
    };
  }
  function Um(t) {
    Tt.name = t, t ? localStorage.setItem(nl, t) : localStorage.removeItem(nl);
  }
  function il() {
    return zr(), Tt.voices.find((t) => t.name === Tt.name) ?? Tt.voices[0] ?? null;
  }
  function Wc() {
    return zr(), Tt.voices.find((t) => t.localService !== false) ?? null;
  }
  const Bm = () => {
    var _a2;
    return ((_a2 = Tt.voices[0]) == null ? void 0 : _a2.name) ?? "";
  }, $m = () => {
    var _a2;
    return ((_a2 = Qu()) == null ? void 0 : _a2.name) ?? "";
  };
  function Wm(t) {
    Tt.you = t, t ? localStorage.setItem(rl, t) : localStorage.removeItem(rl);
  }
  function Qu() {
    var _a2;
    zr();
    const t = (_a2 = il()) == null ? void 0 : _a2.name, e = Tt.voices.filter((r) => r.name !== t), n = (r) => {
      const i = Nc.findIndex((o) => o.test(r.name));
      return i < 0 ? Nc.length : i;
    };
    return [
      ...e
    ].sort((r, i) => n(r) - n(i))[0] ?? il();
  }
  function zm() {
    return zr(), Tt.voices.find((t) => t.name === Tt.you) ?? Qu();
  }
  function ds(t, e = il()) {
    const n = new SpeechSynthesisUtterance(t);
    return e && (n.voice = e, n.lang = e.lang), Object.assign(n, Nm()), n;
  }
  const Hm = (t) => ds(t, zm()), Fl = [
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
  ], Dl = Fl.flatMap((t) => t.tools), vs = Object.fromEntries(Dl.map((t) => [
    t.id,
    t
  ])), qm = Object.fromEntries(Dl.filter((t) => t.shortcut && !t.disabled).map((t) => [
    t.shortcut.toLowerCase(),
    t.id
  ]));
  function Nl(t) {
    return "$" + t.cost.toLocaleString("en-US");
  }
  function ed(t) {
    return `${t.label} ${Nl(t)}`;
  }
  function Vm(t, e) {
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
  const td = {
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
  }, Ym = {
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
  function jm(t, e, n, r) {
    const i = Ym[t];
    if (!i) return false;
    const o = vo(e, n, t);
    for (let c = o.y; c < o.y + o.h; c++) for (let u = o.x; u < o.x + o.w; u++) {
      const h = r(u, c);
      if (h !== null && h >= i[0] && h <= i[1]) return true;
    }
    return false;
  }
  const Gm = (t) => td[t] ?? 1;
  function vo(t, e, n) {
    const r = td[n];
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
  function Xm(t, e, n = false) {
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
  function Km(t, e, n, r, i = false) {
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
  const nd = "micropolis-sound";
  function Jm() {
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
      const e = JSON.parse(((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(nd)) ?? "{}");
      return typeof e.speakPies == "boolean" && e.speech === void 0 && (e.speech = e.speakPies), delete e.speakPies, {
        ...t,
        ...e
      };
    } catch {
      return t;
    }
  }
  const Bt = Rt(Jm()), rr = new Zu((t) => `/sounds/${t}.mp3`), Ri = new Zu((t) => `/sounds/${t}.mp3`), Zm = {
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
  }, Qm = {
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
  function eg(t) {
    return Qm[t] ?? null;
  }
  const Ul = (t) => `tools.${t}.label`;
  function tg(t) {
    return typeof t.action == "string" && t.action in vs ? Ul(t.action) : t.submenu && t.label ? `pies.${t.label.toLowerCase()}.label` : null;
  }
  const cr = Rt({
    last: ""
  });
  function ng() {
    if (!Bt.speech) {
      cr.last = "Speech is off";
      return;
    }
    if (Bt.speechSource === "synth" && !globalThis.speechSynthesis) {
      cr.last = "This browser has no speech synthesizer";
      return;
    }
    cr.last = "Trying\u2026", kr = {
      token: "",
      at: 0,
      heard: false
    }, Bl(Ul("road"), "Road"), setTimeout(() => {
      cr.last === "Trying\u2026" && (cr.last = "Nothing started in two seconds: the synthesizer may be stuck. Reloading the page usually frees it.");
    }, 2e3);
  }
  let kr = {
    token: "",
    at: 0,
    heard: false
  };
  const rg = 2e3;
  function Bl(t, e, n = 1) {
    if (!Bt.speech || !e) return;
    Ri.stopCut();
    const r = {
      token: t ?? e,
      at: performance.now(),
      heard: false
    };
    kr = r;
    const i = Bt.speechSource === "custom" && t ? eg(t) : null;
    if (!i) return sl(e, n, r);
    rd(), Ri.play(i, {
      cut: true,
      volume: Tt.volume * n
    }).then((o) => {
      kr === r && (o ? (r.heard = true, cr.last = `Recording said "${e}"`) : sl(e, n, r));
    });
  }
  function rd() {
    const t = globalThis.speechSynthesis;
    return !t || !(t.speaking || t.pending) ? false : (t.cancel(), true);
  }
  function sl(t, e, n) {
    const r = globalThis.speechSynthesis;
    if (!r) return;
    const i = (o = false) => {
      if (kr !== n) return;
      const c = o ? ds(t, Wc() ?? void 0) : ds(t);
      c.onend = () => {
      }, c.volume *= e, c.onstart = () => {
        n.heard = true, cr.last = `Synthesizer said "${t}"${c.voice ? ` (${c.voice.name})` : ""}`;
      }, c.onerror = (u) => {
        u.error !== "interrupted" && u.error !== "canceled" && (cr.last = `Synthesizer could not say "${t}": ${u.error}`);
      }, r.paused && r.resume(), r.speak(c), !o && c.voice && c.voice.localService === false && Wc() && setTimeout(() => {
        kr !== n || n.heard || (r.cancel(), setTimeout(() => i(true), 30));
      }, 1e3);
    };
    rd() ? setTimeout(() => i(), 30) : i();
  }
  function id() {
    var _a2;
    rr.enabled = Bt.effects, rr.volume = Bt.volume, Ri.enabled = Bt.speech;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem(nd, JSON.stringify(Bt));
    } catch {
    }
  }
  function Yr(t) {
    var _a2;
    Object.assign(Bt, t), id(), (t.speech === false || t.speechSource) && ((_a2 = globalThis.speechSynthesis) == null ? void 0 : _a2.cancel(), Ri.stopCut());
  }
  function ig() {
    id(), zr();
    const t = () => {
      rr.unlock(), Ri.unlock();
    };
    return addEventListener("pointerdown", t, {
      capture: true
    }), addEventListener("keydown", t, {
      capture: true
    }), K.registerSound((e, n) => {
      rr.play(n.replace("-", ""));
    }), () => {
      removeEventListener("pointerdown", t, {
        capture: true
      }), removeEventListener("keydown", t, {
        capture: true
      }), K.registerSound(null);
    };
  }
  function sg(t) {
    const e = Zm[t];
    e && rr.play(e[0], {
      speed: e[1] / 100
    });
  }
  function og(t) {
    var _a2;
    const e = Ul(t);
    kr.token === e && kr.heard && performance.now() - kr.at < rg || Bl(e, ((_a2 = vs[t]) == null ? void 0 : _a2.label) ?? t);
  }
  const zc = 0.6, ag = 1.8;
  function sd() {
    if (!Bt.sorry) {
      rr.play("bop", {
        volume: 0.5,
        speed: 0.6
      });
      return;
    }
    const t = zc * (ag / zc) ** Math.random();
    rr.play("Sorry", {
      speed: t
    });
  }
  function yo(t) {
    if (!t) return;
    if (!Bt.speech) {
      rr.play("woosh", {
        volume: 0.4
      });
      return;
    }
    const e = t.label ?? "";
    Bl(tg(t), t.submenu && e ? `${e}?` : e, t.disabled ? Bt.disabledVolume : 1);
  }
  function lg() {
    const t = {
      token: "thanks",
      at: performance.now(),
      heard: false
    };
    kr = t, Ri.stopCut(), sl("Thank you!", 1, t);
  }
  function cg() {
    rr.play("bop", {
      volume: 0.8,
      speed: 0.7
    });
  }
  function bo() {
    rr.play("bop", {
      volume: 0.6
    });
  }
  function wo() {
    rr.play("oop", {
      volume: 0.8
    });
  }
  function ug(t, e, n = 1) {
    const [r, i] = t, [o, c] = e, u = o - r, h = c - i;
    if (u === 0 && h === 0) return [];
    const f = [];
    if (n <= 1) {
      let v = r, g = i;
      const k = Math.sign(u), x = Math.sign(h), b = Math.abs(u), E = Math.abs(h);
      let C = 0, M = 0;
      for (; C < b || M < E; ) M >= E || C < b && (C + 0.5) / b < (M + 0.5) / E ? (v += k, C++) : (g += x, M++), f.push([
        v,
        g
      ]);
      return f;
    }
    const y = Math.ceil(Math.max(Math.abs(u), Math.abs(h)) / n);
    for (let v = 1; v <= y; v++) {
      const g = v / y, k = [
        Math.round(r + u * g),
        Math.round(i + h * g)
      ], x = f[f.length - 1];
      (!x || x[0] !== k[0] || x[1] !== k[1]) && f.push(k);
    }
    return f;
  }
  const $l = "smoke-puff", dg = 1, fg = "airplane", hg = 3, pg = "x11-sprite-plane.png", mg = 48, gg = 48, vg = {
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
  }, yg = [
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
  ], bg = {
    schema_version: dg,
    id: fg,
    engineType: hg,
    sheet: pg,
    frameWidth: mg,
    frameHeight: gg,
    defaultMeasurements: vg,
    frames: yg
  }, wg = 1, kg = "helicopter", _g = 2, Sg = "x11-sprite-chopper.png", xg = 32, Tg = 32, Eg = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: -8
    }
  }, Ag = [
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
  ], Pg = {
    schema_version: wg,
    id: kg,
    engineType: _g,
    sheet: Sg,
    frameWidth: xg,
    frameHeight: Tg,
    defaultMeasurements: Eg,
    frames: Ag
  }, Mg = 1, Cg = "train", Rg = 1, Ig = "x11-sprite-train.png", Lg = 32, Og = 32, Fg = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: -8
    }
  }, Dg = [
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
  ], Ng = {
    schema_version: Mg,
    id: Cg,
    engineType: Rg,
    sheet: Ig,
    frameWidth: Lg,
    frameHeight: Og,
    defaultMeasurements: Fg,
    frames: Dg
  }, Ug = 1, Bg = "ship", $g = 4, Wg = "x11-sprite-ship.png", zg = 48, Hg = 48, qg = {
    hotspot: {
      kind: "attachment",
      x: 48,
      y: 0
    }
  }, Vg = [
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
  ], Yg = {
    schema_version: Ug,
    id: Bg,
    engineType: $g,
    sheet: Wg,
    frameWidth: zg,
    frameHeight: Hg,
    defaultMeasurements: qg,
    frames: Vg
  }, jg = 1, Gg = "monster", Xg = 5, Kg = "x11-sprite-monster.png", Jg = 48, Zg = 48, Qg = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 16
    }
  }, ev = [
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
  ], tv = {
    schema_version: jg,
    id: Gg,
    engineType: Xg,
    sheet: Kg,
    frameWidth: Jg,
    frameHeight: Zg,
    defaultMeasurements: Qg,
    frames: ev
  }, nv = 1, rv = "tornado", iv = 6, sv = "x11-sprite-tornado.png", ov = 48, av = 48, lv = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 36
    }
  }, cv = [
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
  ], uv = {
    schema_version: nv,
    id: rv,
    engineType: iv,
    sheet: sv,
    frameWidth: ov,
    frameHeight: av,
    defaultMeasurements: lv,
    frames: cv
  }, dv = 1, fv = "explosion", hv = 7, pv = "x11-sprite-explode.png", mv = 48, gv = 48, vv = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 16
    }
  }, yv = [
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
  ], bv = {
    schema_version: dv,
    id: fv,
    engineType: hv,
    sheet: pv,
    frameWidth: mv,
    frameHeight: gv,
    defaultMeasurements: vv,
    frames: yv
  }, wv = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAhAAAAAwCAYAAABAM0OWAAAOXElEQVR42u1d7XXjKhAd3tkmsg2kDEtlpAGnDKQynAZchlAZbiApg/cjHi3GfAgJoUGee05Odp3EBsTM3LnAAMBgMBgMBoORCMFDwGDkwzAMuus6aJpmek0pBUqN0DSnp9e7roO2bdkOGQwGw8TpdNI8CoxXgvZASqmHYXh6fRgGthEGg1El/tuaPDCJYLwSlFLO103lgXH8xAm/eDQYjBWZGGdY7FBiONoccSkNtgIxDEPVtsF2Hbd3rbU+nU5aSsljxWCkOtBXD5xSygdHwgTCP1eOGJBchKF24nD0Z5aLQGittZFHMYlgMFIczD1Y6mEYXtJ4pJST80BHwgTC7WiPHIyQMKACcTRixHM6njwwiWAwFmYor0ggTPKAZIqdh588HJlAYD+P1D97iYZJhNsHoO0ziWAwEh3M+fz9kgTCRR5eVYV5dfIAAHA+fx+yj0wi5pMIe6yO6gseOgmgD9OfA/RlK2x2CuPr6+9LOoyu6wDg3278rutAKQV93/NZfwDQGrTvpMKRHKmLNB5pGcOGUgq0pulo9VNsK4O+74VSCq7X94fTOV3XQS4SQSnAoe9DQ68dU38084fiBOJ8/qbv6Cf724Y8oOMoSR4oZwG/Wap+cDRKqUMXUjoqkW7bVthBEUDTPLZtmPhDkCtEIt7eLtC2bTYSYSoaEyvX+0c5+6gyhTbl7A+rJqxAPE7uyf7WSeku8tC2Lby9XYorD1SzgNPppE1VprQj3ws1EOkcc86c/5RIhB3E9ggKfd8LKeUqJQL3UQ3DoH19qD1gk48XrJqUAfU9EDoAbO9cJ2jvecC+79VnVw0CCuTBN9ZHlPT1r/lqKaU290BIKQ+1nupa36e2J4JS5c+7T5i9JwKPfvuqmFLbV+Fr41Hmdy1trn3cscgM6U2UZuCPEQmfM3SRB7gHDkpGTM2p2DURco4XBcOx9kA8zKc9A1jOsTE3CPqIxN7kkGKbkFT6SEQKaaC2Cdk8fXcEAmHHiBo2Ch9i7Gs5hZFioDaZoKY8UMwC7LaYioNZrU9Kqa26GasNnooDshWIvTPxNW0w3wPH2rQJF5HYmzCZ7aASbENKRCyxoXyXiq/ttZ7QoajyzCX2VY99DQpEKonwGTkV5YFqFhCqvmiSCBzbpe19eo4ElgpcCsQujtDyhUuCjusZ+dQ5ChU3fctmVHxRSIlI8UUl7HQtgdhzOXdNn+z+GAUSmfSwAhGf+D5joKg81JoFuArtpBIAqmuvVBSItZkrEpCaJN2QTVNqo0+JmIOt7HBpwA0lY3vM/bVF3Hx32uzRj7lEqMZll+oJhM/JziEPVJSHWD9qUoFSlAifs6UUICgtYaTOCV9Qo7z5FR3uVnaQU2FZokRsMY9s37bGjqnsPcE+remPa0mudFBO6Yfd5hpUkyfjNe/BSD3VQDVr2VJ5yO2QfBknxWdgr1GnOMlQxkNlPlHbA7FkrFzkgfImrZAdr7WxnOvLVpXaWSRiq0CcgyBSOykSIEX/Nv7e/50yj0rHs1QCUXLc/+QkDk3TAH59fv4AwG36+b0io1ZKwTiOJAsH9X0vmqZ5Omdtn3MH+K3zIKWEpmlAKaXX9AmrVeIEWFNYyXdGHJ/LOI6kxhzH9j6OU/vv4619dTSklN7z8JQqXX59/YXLZf84a46tayxD42wX/rKeEbkExtXPUP/X2NpaezLbdL2+A8Dj+Nq+Z4eia3oYhn/tbVtQw+BsR2yMS9ul+XlN0zh9q7r3zRecXW1GXwozl1m7rlsV88w23PsA5jOZ016llPbZ65r2/cllsMagTo7z42NwDjxlItG2rTCLtbjIw/X6PpGHXI6oRMDIQXa2IG0AoLu+h0brWSQiVExnKyertdZIdOzPM0mQ/frPz2eQ+Pj+3vyZEELknte2A2ma5sm5esmDENBJSbI8u+2HctpYaN6tsXv8rtQF2raHYRjA5X+2HG878BgBF9YGXHOeQcLepvWBd5zGDhOU3M8wJU4u7Qu2Hcc2JPwtTaqGYdBLxvvPmgFxEQfEbwW+W9DIqRKJtm0Fyj4h5WGLzN7HlHOQEqoqRN/3AqTUnScLM0lEzAFsmeW4GLwvG8fXbQXCtpdQNp/b0YUyRHveucjD9foOTQNkyYNPfZg7P4Zh0Jhhm76gRFvnKBHbZuvjkxL4e7/JvurZ0sD2O6Yn6LrnMS6phLRtC6fTaRWJwOfRNM2kVqMKYRI8+/+u111/syYeJBOIueuePgXC838NAFkyrS0Chk95ML9vmdmbbD8kIc6RESmqEEgi+r4HKaW+Xj+dJCIWVE2WvjV842y/7itl7fr7LWR21/iESIRNnE3y8PZ2ASHKEIfT6aSXBs3QHLg7Yq8PUx5p2EVc1841nz/0KREQWNJbn7j8C7aWX9sriZsC79Lga5J1s4z++/sVvr7+TraJ1y6cz9/T6ymv+X7ncnmD0+k0EcA1CgQ+i3EcRdM0WkoJSimQUj7MR58yju1A0uAgGNsuYaRumAopELHP2JtI+O62cJGHHJliQD4UPgcX2lATM/pUKTGHnJhCJKQEJ4mIBZRN1SwhHurLh4KwTaRdeyBmy+wZTWEcR6GUimbpPvJQQnVA4uBa0tkDWmttElMzO1dqXPx45syfmBqXl0A0ziW49/frNI/NgLsmsPrew/xuBjycuxlIifjt60X/Bt4L+vv7b1wAX//n62/3RPhmJMQ3uN1O8PFh/+zxd5S6TX3ItQfiHh8fSIAZJ1wbJo0Yln3eRN9QA+glF3OYnTQlmBSHLWa0rwR5QAfqIg+m011q2FqD7jr5JB8mj9mGQPmsFJG4b+x7yMJiROK+PLNp21KJ9OfnD1wubw/Z/9xnugWRNi81c81hx02pIAstWeDOdhyncRyBwkGP0HgtmW9IkkLzwNj34LSBvu+F1lrnmiOuJau2bQXu/VlDiubYbizor+mTY1/UtDE0pOiGNmqX8oNmsjhnLPB3TeVly7bGFQjLgNOk21v097zvqXXW7CsWFIQQIqQ8zMkcli4N+OTDHDIpFTlxmRIhdWxn+lzVJZ8Q8TspU5byUk9hbK3AuezNRR5wya7UfodxHIVNIpCExTLWOVnt3O92xn27dQ+b8SzCujrbdz0fHHOfDaCCqAF07kTLDLh2thtZQo2qWyVPkYSWNM12+trkShi3Dsg5xsxu767L1XohwKoDkVoyutQZc1eVPV+dh63OObvOYGPdhvP5W5/P3xoAnv699vuc38Hz7mabSqpBc8/I71VjIXbxkV0HwlWYZq9z5ZEiUdoY/+KwL+qa82XO09AX9mvOl92mHHMu5EdcS5Nzik3lmMe+mglzS8TXcGPo2udUW1Xlrf1KfAlj4fG1z88f+Pi4PWSHexxfmyNH+45qutZ9tzhC6JMPzZ8vYZ85pcTS2QOOM2YRPz+f8PFx8y5nlFi+iDlg16kkIQTo+/FUcwkD/79HhmAuY/iUB3PJrvSzX9OvOftkfIrKnFMYZrBesmwZ8h+h95NS6pgNrPGXJmlY+qxNm3X59BrmUMwvl1Yf1rZ5b7+4uBNA/DKtNRUmc1e6i5WRfbgyOVA5Dd9rTqZWE/OPVeujVOnUViRcCsTe7cU2hpQH+5puyqWr59pmrB+YYYdU0LWVKNcorqGqrRSqglK7CyNXjKipD3Ypa6gRpuRGmUC4yEOqMedYeoldZGNLiKHPqF1GDJXiDkm5FLNhLOm+11JFyjibxNkmDzU5UN89GDmJ0Jr3WmOTUsrJ/lOeTanbUUO2W2scq+1iqurJAwUFYo7BeMlDwuVYuS5yymngsQttKBtBjPzElAiK/aFyF0aMPPiUB8q3WZZSCLfKaJe0x/ZbthIXyka37n9tNwGn+qPa2lw1gdhLgXAZjG00pnxrG1lqW6ldJV2rjJh6pXoNSgRFArFEeahNxdr6Ns7FBMLiEEuDublkYauXoWe4NXmi5gtzJaI19WOy78Q6P6xARCayy7gMmRmy7qre8eHVdhvnHOWhViUCM3sqBGKt8lCTLB0ipHu2a4t5in4s9PxK2L5P/ayZQFSfzbMCsdyofI4Pg2lOo8p5pCqHg6ola0wJWLiHAJ8bdSWCkgIRUh7MIJRy5JoyifDZP4W5sYWPMFWXvdbuXfOm9jjGBKKwYdjZobn7fG8nYi5bbGFUFCZaTeuQc3bM26QhpHZRCxRUFIiQ8hDKaOeQCcrLGUfa0JcawPGZl7T7oxEICoryaxGI3/qR2qVA7PUQkETEjkoe0YlQNuS5xCFV8aIU3CgoEDHlYY79zCES1G2htuOoeey+rM+15xpHRMZiBcImEPvufoaXyURqWofMmSFSVCL2ViBSlYejkNPQHHsVArGH4khlHxijHP7b6o3x9jUKEAIElUupSsGqhkiyEpkQQuB9J+KOpdXq7ndnwPX6/lD/vus62JNE+K7zLkEect9t0bYtPiYxGRbRufVKsKtb7lV9UJjY4SJExoEIxF6O04f7PeoPRnbkpYxaIO5+J8d79X0v3t4u0LYtGRKxB5H2lEbPeiV3LUHCnlsULqfbOnGornQxg+EgEEWqn6UiVvWxdvA6JJ09EXvsgVi75+GIiJWnPoICcfS9XYwXUyButw+SHR7HURw5C3m4TOhF1WVUIjAj2zP7vFzein6e2Ufse07loUaIJ3X9WGjbVtR4WRWDEWTFFDZQhtrHT+n4SoRxZLd4MS37s7dWAVBdA4CpsNArKw8MBmNzcr6N48Tsx876mCUzSpMIzMZRnSm1Rox2YKogW342kiO8dhgAXlp5YDAYlakOrkIz9nlszv4ZpYHFkUofbyu532avPjIYDEZ28uC6rOoVijkxGBzUGQzG0ZFtE6WvzsLRj00xGCHgkgUfrWMwGEfDn1xvhOuu9q53pUZoGvX0+sNpAQbjBUgEg8FgMBgMBoPBYLw0/gcTjWyen08+0AAAAABJRU5ErkJggg==", kv = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAAgCAYAAAD9qabkAAAHjklEQVR42u1d7XXzKgwWPVkiXcb2GO8C6RiYMZIF7hg4y6Rj6P5IlCgEgzBg0zack1O3tUGgr0cSJgoWNARA398VgIJ3+7MNEVCptwz8TuYCIH1y7nm339u01m++/7C2kyq/xLvze6TP5BqlNxJ5t7/ojCU6WH2wms/+dSSC2D7t1lrUWiP9/Ak0/wYUnqsfvH2U8Pwha1RSCYke+oTGpc8aRoAveinjoxSonwSpjTFqHHWzhqo1/ubIfkznUmT/I0f5tdYYE9JSSrjUGNUyAlwQ+KK7DMgRFmOMatmrDsOg+r5vHqVM0/SSn4it6xr8bVb2JQ/drCoCAEo81dahRGkkssYz5LlC6zvnndb0UETnWsYqZb4UnlCoElvPNfnbrOzHHrgtIHZddzcCt+viE9lacbcyZK7QcuWSKvlahiAXYtfM/fA8hdTzt5LzWkP2P1LgBi0iwb7z+T8AuIiEYQkcKV1JyA0H1sqJ8DWcpgmstff6ujQPwuPBmt4JAbAfhqqJ19zcT9/3MAyD0loH9ym0lPNaS/Z3KZ1M0/T0e9f9g/P5HLxnDe8zDIO60vNAIefzWdUQwlKMCPU1DINyDam1FvthgJxYsAT9XIioP86DuXu2in+n23peNykZ1QJ/c5tPzl0eVIEdWmvsug6pWWuRx1hd12EsXi0Jf2gsRHwKR2IhyRIksnVshwBorUVE3AyixuLsliA1yaakjxb4K33elXOeg1uS29ilEnazOAgAMI4jPIcEZ9X3/SqJIK01TtMEpBBXJHIBgM9VEUho0Ql6lkIfFuA+Z6WUcukwxkRDgqXeKfbcOI5gjCk2pvQZ37x5qJrrkamKMNdia14X9TzknfQhJAeitYghAPK45HXJ60usUCkE4NKBiDQ+AlyKIgDJve5YsYRoSt/uPXfPdmuHwwUlxqgmApIgk9Jr7s73cLjck30+emLJw9I8roV8Hgjgcvf+HIVn66BE8a67vp5DAFqQ2gbApcE1RAwaifpGhPviudcSmrkBcg1SbJ/EUnhK684NgWT9ayjj4XC508GNUc64KeEfd0Bzyh/qMybvvo/r9EobgdhzZASIlq7rxHro9p0cAnRdhwT9XbgLlUtOBG84DRye8U0pPjjqhUUKFADd+4BPoccPhwsej/sXCOxAwyR4npqMpbnS9TRNMI4jGmNUqfEkUHS/PwLAdfzjsYfTqX6CjMsBrUPpDUm3MfjvXjkjRfv+/oLT6VPFkBIleXP576OF66FUDlQK46lDsrBECP0MDZrK+ND97vjuwhhjVCgrOte3r4TZDwNM1opoJiMwjiMMw+DGaC/xYmxN5v5/OFxwvz8+Md+97vs+GJ9K+CHdDcqV0M1NpPYZ+z/FuqG5f319e5XR17fvb8/Kf+WhtfaJv6FGcsf75rmEmFLGSvHXqgaizyDExnD7/kixPNSpj8kPz2mqvolHMNOdNDdGWutFJRHezzAMivrg1y00Em4f4+majGDNxKcPZpJg1niPwVqLxhjFDY7PEMQ8ce1GoYh77dK7pNF+hpAB5HoSaztotM3BxeNx7xX8aZrgfD5HYU/IutLizSk7/Z088NzzD/rmvX8u/OXQv+97cEMiX6WgJPwPJcFC/8sJA0j4aa25R3ZDgZwwiCHZOw9preeaD3UgwIsjkhjG2BoRfUoppbVGmj/Rd70+ini6W8qkr69vOB6vg35/f8Ejjl4GJXNiIanySwQsxQNzhrqwlMeMJVGRE2ah61GoHNd1XVUDTeVg3/g1y8G+3A7RQGOXyIHQOs+FemR8JEYWEZDelBxHAwAa6XrpCUpcDqZpQu4QaE2kebDF2UiqBNTIhPqedSsPa5TAErKyIg+YQoe0IsNLQVCoFJoyNmWiqcX4sbQk5yuB8bZkXKk81OJx7rNuKdTdpBfrc5cDRUpkkaXjIyLy+PxmB5PgXg0kwiApOl4JS20ECnkAbvmvFn/9zVDrt08AuIAxn0+b0ZZ4/piM8+Sdj8fSZFupEDiEBE6nT0VVGNKXe9Iwh55QTX4OAZR+k8ln0WpY1NpzSe1T+GYmOHsgggigBPqYq7/TnoS6COAxv5Sk45K9AFvLTJbc3pBAEVrm3vbiSln6jTDajJM7iZ98nkDq24MEx3N3QkpCAM/r4Cg9w2Dp2L75SRxDzphbO4xc2ecbx3Id6Yui13oNlASIE7z1QQ1bGJKtvFPoHuLHc0x+eTIAISFbUxlLzXlLfpWQfb5dmCP3jyXE8PeuJ2tB8m56quenOjYvvUiPYXKPcypF1xbnCdQ6VzFn3Ne8xid03T8AAHjN06SP3+Kc18h5SWhLORSUaEG8liN5xSY7N8XheS3P71qrLZBIDWv8m9AHzz2UgOIteOSWjgRLkXtJ2FZMX30QvVTMz8cIGYAt2xbHk2+RB5EagVrnQm6V+/mNx88XPbPR9dS1lLRF5d8SifwV9NGSR27hWPDSektt8VZgvqOpZmtpD34oPltzLOmRW3RfLn2t7AeJzbnkUWRb8bd2o6Pms7/D8f09cG2jj1Zq27W/k+H9fZR5bfdegp/dWkQftTzxb/TIDcjP8oTC+6ug3+jjraA/u/0P+rggDXgUNLkAAAAASUVORK5CYII=", _v = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKAAAAAgCAYAAACVf3P1AAACr0lEQVR42u1bUXKEIAxNOnsv4GTRkwEnoz8bG6nbKqgLbN5Mp2tbnUieL3nBAigUCoVCoXgDsOZk732Sx8451CVV3ALvfUopJQBIAJCMMctnXR3FLeRjAubIlVGheIVH6YkhBCajKOgIkNJwD1v+s5ZbDY7XOVfdYjWdFP4yxgyrgHmb0fr9ycok4255jb9q1G+apqHbDGstWGvBGLNSeWsttEZCjhfwt+gRUbMkfNReYGQSokhm4tbi+Z1J2EI5Xsgn4usFX0q+PxP7S/UlWlDCFfk2ckNEY5oQeaNbybnSBJTiiFqFEMBaC0QE1loIIWze6zuVsHfyVZsQY8yVJmRzxFODow25MSZ57xMRLfeaN/rvMiav4uBYiWj5PGwJvqoMczKXJxgrxUWcfyQhMUacpglYZVgBt1TnznL8n/JJFY8x4rAEvJp88zyf01g/z1+52YMkZPJxCX5XT/gX+TgmbhlaJ1+zCggAP+Q7ETHG0vOaUMKRlK8bF4yIi/LwXK7kGCvLeIwRpRG5Wwn3Kh/H2oufaHYO6L0H5xwQ0SrhkmBHjrmfrHHs8zwjAKTcFV/tjvcqn4ixG2DpguSLnZeA0oXna18x2jmrNBFRyokuS/RZa7FH+eTveiNfcQmW5DhbAZ1zKBPGSZbJ/i+2rb8/sy+a5xll8l/2hPXbdpvbayMoX7UC3DAHbB5754RQ9kLA5hy0tzlfty64B+xxx1vlc0/Z5W1Aub49u917XDDix5JQki/GCIhY7bx5Fppfq6c53yUElE/188XHZ9H4zBehpRKGEFYvMcQYiwbg+TrLfd1RyFftglfkg9XuxUf+c5J0x7Vkyftoec2RDEcxAXlBeMditXX2oQRkY5KrY80IRhJwRKeLNU/7qxEFKBR3uWAln0KhUCgUCoVCoTiCb0mdhBMUJkvTAAAAAElFTkSuQmCC", Sv = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAYAAAAAwCAYAAAAYeq1+AAANKElEQVR42u1d25Xbug6FvPKbAq4bSAPzL00Bp4BpYBpIAbIKSAPTQAo4Bcj6nwbSgG8BKQDnw6YMQSBFUnx5TKzlNY7lyHxsABsgSAFUqVKlSpUqVapUqVKlSpUqVapUqVKlyrPKBesY1PGrsl/w9qpSpRo+q++UYjyrEa9jsdP4f/bv+Nm/P6sTcOh3CMNRpUqVSn7t5BC7823bzv+g759h4tu2xc/+HT77d7ADwbHZNvq671T29Tjt3duXlGNRCcdO8kv1v7ixjOYA8NbZX90P+Hn+A+r9E0QBs+G/9TeA8imj/+jKuKf91PGlGIe9vzG3F9evvU48Jgng/fb5rUfFqdTuMH0xO4J84/Ut1o0pavYbwtJBc2xUtEP7+vP8Z2ffufKZlPGC5UcHodqXop+7fwOV4nN5GT6QqcgXm6NHjVKldlPy5d8vZQsUHm4YuJlKft90uhwlAlDsX0r5fI000ColMzN+Fe1Qx0c/i9eWZ00NlRe9mPC/TwdqOibNfErX/PSLZT/mz+TUcHpdjuIAGmIAqfEjjBgfGzCLCULK8iTGP01T4hC9dEMRMgceq6/+qZBmI/K114EQ6ZhUqY+SMedq0MONs6T7FBdLJ6BLc16ipYyCOwBkwKadfexU0BoU4zjiOI5Gzx+e/dsY/EdIBYVaD4jVV7/7YlByk2oeTamPkG3N5SS22ha3XSZb8Ld7g3EcYRxHtMd4ONJ3yGsIHiWkVe28t7fvewQAOJ/P8Ld703p5xQAwGcBTsOPgSskXSquUrY+W81UKMdnSiTjtQhYFcAL8t3uD8/kMyo4om+I3P359+FaQEShEAUxs6PqXGv+u625/3+D7+ffif70MHzQtkIHN6RaXUi0yWf3OIoX28/wHpmlClk3xvXdWkYjBLAQbgcYxuj62bYvTNK0WtvWL2jnmRxqrFBHjWm46j8oW0HFTxl/ZDwCA0+kEAIDDMDR2RI/rsu69sY3hU0DNPUWi/d7r62tTrhLr26WM/+l0UhNGnEA3OwFq/DGpAyjVUIrtQKlKhhrPK05y9tFNqSj+27adMaLXgbLxDnddRgBYkRxGdjLotI7UlIF7igeAa85fMv4rfqB1AsGdVNiJ8FOA4tkcMiew+kLXdaAU5GXN7gqNdNwZQ0BjYzT+VEFSKUNohVfVPgobbkpejk70fY8SydE7gSom+6GIMWX+1E6ez2e+eNw46pb1d6JFAH3fwzAM0LatpwKkZj7awZtL+qZpAuwBmuHuBNTkqcnkq/5u7D+X0mf53dW+CV1oXAZW/BifhP9hGAokBjIGaF56ywmkdQCp05n+7UQ4ioOiw4ayMcrmhMGKPE6HsBMigpzmt1bvpf+bTuxyg2wiFv3jxp9GB1fjf/Fsj9OYbC3KbVyX1griCx9Tg/EHfdsfqzae6QXmNk4G/CNc89ELZqrmhq9vvDitaYRo83JdLqw++Nk8nU43AA0KGYRpmiScL/Qj3J4R2b41YSbkfnMTAxqGYWEg07I673THPJDKM9N+hWH+Vh4bpRBShYsKKOq9GvOt6xkjssVO2Q3jb8mG8q8FbOFfYHclslfkY071lkcCzPg7pLX2zZdUNUPxQvVStd90ves6eH19tbCRLu2+f5djg2OEpn6ordlvq/XtDRABaBdLxYnhXi4dk3OvBOj7fj7Mbsv4r5k/7Dy/536WDD1UjufNFWCmaZrfn7tp5Zh012lEdlvoQ0hYlvkyfMC/8L9FOZwuWthmQzFTAW740eHfnrXljWyo8Ue25KWMP2f+6GwrnEjY/GrbFtWiNM0mKAfL8W57XZErqmtt2xId8Nmpu8i3GyOBrutmjDfDfdz7vrcoEfXLLEStAtKlT1SnZMYZisWFYxfUM9szf5/fX7N+aaFUhd+qDRTYCjy0rVvXKbMDWFd63EozY2AGKU54OwAATjBwJpSZNZtzzxL+KU7CMrtoOrKKeqlDo07ab7HSLQqR1ol4O6iD5VhX65Gm6yb8E0fXhBhn20hAs0YQFC/fchjaK6iGyCzOK9RECigODBr+UuavwLVk/j798KvI6fteHE8a3pqu6xbplfH/1f0AuJ9rhKFSF7R4XAGet0kxIWU0EQBOfY/5KmiOzvNLjSTrT+YFf3nRlxIG7nyFCpXVXO6Fheuhijy6om3mxl+6Hl+W43yLBGYnoNrIsa8pHsCQDjdJCoiyO8aAEoW89safpnwocLquE5m/bPyTtNeYcuAMf+u6TiRFtH++gVl4SEzTVWqc27adjSb2iwF2WNROLybDwhl12nTo5qLp3EYaKVoYf4ecuF4HTYcquo61+nzrehqnq8c+tTM0HaRLXxF7uhsnh9Adk7yyZGTW+dxQSuuvPKZqHxpymnP+sRXYrAht284vPu6666a9GjpnEEps86LUIPGFPMhSTWOeY4obbmhkw5PyoT+Lti+ID2fL0gKlGfthyI0t1hR2OeE0jbl0PU0EsMq/Z6gOgtD5R7cqoO0qiGx1vZmqfcxtslkDCCVSDpSH32Q9IGgljkuFhMZpF4Ejmyq4wvYBIF/wlbDvz/yd52EzBZQS/0pi7nHIVx2UYSOYUA1RQriOapBtqn220z5Bjc9KIf52b1K52m5R5aUbi8COc2Y/FlJeVEpV5V8Y3i4DLRP/8nEcnPjwBV/K/OOkPPVkTLcIfDqdAh+zLuN/m/CE0YMt7EtOgJS25rChcgiMQslW3/d4q6qZ/4LTKYLxZBzHuX2k5Gtud9u2i8/VC9NtSkLTi47nnvcOr6hpONT8LscR9su5kMvk0qfi0LLdy/LCPO2lbaLjKenDNvbD9gMtsJgY+4HmR3+PLezT+VBz1Pc9ro+SzhlPahrPJ86+rjWqUswDSEEvGX/aB0yvuFjAKxrwTRii484VgRouN0zFI0Jb+Dc7gHRtpU7JxtjYG//0jiDmS9/fODpvg31u/Mn3nOWwD0j6QWA7fhfX7DbFKImWx0W1+4+uuvtV+8Ro44WXezWZrH4TJk1hf9yETYUEXxhmrDYhidiugpNy1aHTFy5t1TlKXc7fLuUZR3ebzNjXp7l8+rZtN12qg6jt8q3MO+wDvX4QTEael1jmkn/g//D9/HvlBOyrfWIYGf1uw+YGyJSv1IZTUgRqUKVdk1ROp5Ng4FKdcirjX9oHQBx7Ikd1vTc9znzL+NtjP/743jF5gcfFvt0eEpvqIJvTWS3HNXwIs38nZNwKjlt4u1pYpTtrpRxMk7zSJGUlS6rTFd3uv1UhoZPbuS5NuvOB9Ph32wkfV8ZxRF31jHu1Tyln8Jf/cKAQtpRjnxt/tXdimibrsdiZAtILPzxK6oQdOwzPiqZpWlUWqEhAMxEaBYgNumPg5zWYPjs2JfbJtlaaMtrlPB6zRDEU/9v7AGKvIc33R55GUONmx/y3TphMbYR10XLJj0W9WC8oc+xzgsOZ/6/uh3Nq8RBLiTmL9t94kQ5U38+/V+22r3WOm1LYf49jIY/sc1fUrbwoNWTsNNFEhuCCtviX9SCJ08XP/n2V7lTHmdvl/I/ZNzvajVueR0CGTAOZnMA0TbvSPgEcgJ9cz6SBRUool9Ct5oYQzDLnf2zSgVtSPpdFuJIYkb2i+uRFlwtjx2zrGcrQ0ocIJZ6XeUMhX/Nyz/lfEoxnDOJ08ajcK0NXTJFAZgfgPkCMAWXKF0IzTdPKCdB/bzP/nApgCr23WPUj5EplXJkiAd2iWKhzi1zbzJm++YFIUedltZtcl+5cM/9HxM+x2aczKfrqnqLiTkAisMvdytb3DYy2YM9E5QMWZTLQjfXTtuR6+HUVadekbhezUhaXhbGQ+M/9TOy2bVF3ro7aUauODNfj/ythb6sv5fdVtzgMHgU1wbf0+ylAzInI8eDz6hRi94srwTiOWuP/q/uR7Hm1tF3KKbljPyz7Nx2nTI/5iHy8wxfBYok659+mJqMCZEoBhWLzlZHnBjd3AtLBeXJ4HK+t9AHguvYkfHg6WoyJxvg/C75z9zNlRmH9Gwf3G9jL9/Nv7asM8Sl9zL0I9lgPQQ83R+u+87woNWg8Rxrq+Fz7tuafT95nOibV+LvM2SXi7vJQ5dd2D6jnnxziA/yrGbxctc4556Dcsdc5Ac1xwvgIfQrF/nUPVpGNf8rnEXwFJ1FqeambBC8DDZ9DjMWqSmXS1eDbj9H1r+QEXJ4oFRb/Fy3rtik9Di3cEeqZf8XZM0b0UfYB4Abgb59nrcvWPaUn/2RVRXQPmy9IDw0DuJaGckeQqm24jjxmYxwf+7K+vQwfi8VeuJ2rUzYZerbo4pL01F1LIHovUiCAvBDmtwiWMy9ZF3wfTTSlck3aJqzxn3ABmHIxgfFXqQLwzZ1tuTmXl+EDwVsRqeEN+cxg13tV4/9oktvQIQO5qRQz7jDk8X5VHoNkHuJ1ZoE7/spoeKsxr5LOAakUVK70T5VHkTx26aA34D75KF4ieSniMX0BnVmVKk5+gJ55lfv8qypVCjOe1bhWeQrJ8PjHKlWqVKlSpUoVjfwHayNAk4W2lYEAAAAASUVORK5CYII=", xv = "" + new URL("../assets/x11-sprite-monster.CQ0rjkuc.png", import.meta.url).href, Tv = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJAAAAAwCAYAAAD+WvNWAAAE20lEQVR42u1c7ZKrIAwNTt9LeDL1ydQn4/4xTjY3+NEaSHbLTGcr1e054eQDpAJ827dpt77v8zAMeRiGvHVl7Me/+JKuxfNbtHme7353pnwOOP24RtP273x2di49puN4F9+LGzulFKQTY4wwjiP0fZ9jjBBjzOM47p+v6xo2Q+a+73/0UxHhMen/0bb/81gr8MkAEAjfHTPyQBwoIo4LsW/9QUtA+L3DMORlWbhNRUHEGGGaph/n0GvWdQ10HD6xfSh57bIsME3T/vkwDDnGCMuyQIxxHxwEhX0AAEgUz6ef4/GZwTQi0TiOovE3g8MwDLAsC6zrCn3f/zcQxOgAAHyAdntKgrsbdej19HvGcQR0XG7zcRz3MaHnvSvajwREjylgBIpCQkFQYdGIRY+PxIOD9rSA0JjU+PSYi17iciZ6DSfA6Ij4ERPFjFyobT8UDtyNpl0hvENKKSBwFAASWJZlFxIVCBobX1IaRKCcpIZ45nn+LxJw3Gh0jvmKaDaDn/Z9knolwXDHpoJHQUl25320H3HfrYPCUfri3suB88h0pV2IRI+nMOTEIww1PMd0lHKPvPwp/LQepSkUswOPPKX3d6L/Ozw6SfkkUoQrnlBSOY8667rCNE37e8n478wEztJwSilIKZdHHu69JVFJTvX0jAzTF7UHFQ+3+VHUKYmHjEFAwWCB/VENhJGHe4DkhVIdwQfrJLyrzWBoHUELYCyWpRRAa42zwp/UbaqpuFTPHY3HEX4+DmwG+vksrLSGgCGUguTGx4E5CPEShqwppNIMR5osUFGd1UIFLirrQBQzFQsvpGndWgP72UW5VCfxviOwFyJRFfGU1oKucrHAA/GmlC5j18TdPRGhjmogPiU21MKdVWorPLCsuCMeTdzhU08orZuUZgSGItBtLi1SmHXM4UkiV0KoVHi2FpBXHhYwv7RJ8vUIjEhIZPubLYjoKgeh0MVBMcFDwivYvG0Ke6ewJjcDSySCpShknYMFvF3NAcIIhOsOfPUTGm77uDtZELD/SbyPCSilFPjWCX6/hd+ZtzYQpa0sZ8sUrSKoBbxqWyeuTjFrr07/Nuyt8Xa1PYOT7PvedDqQagqK3VIN1wJv15JsjLF4Y9V6XWEB99WFUE28oSbBs/029O6w1TUhi7hb4u1aejElZEU8vw23Nt5qAiqtT1hv3nDXxqsqIFpMH214slZEe8PdEm+zCFTIyeY92gvukohcFdFSkcc3OwlL7GZqCY+4b2D2UQMhoZIns7BqTjyecEuY6funxVNFQJifjzZ5W0wFXnFTzDXwvloS9DQb84ab71XXSrWvlgStbSr7ALvZwl8bq7qAeF4WPDd4EIx17K3s3Gwl+uli7ou9Ddauhld4bEfYrS18XsCqNg5VaiC6pcCL9/LfXVnG3xJrp+0VdBeip20bnvGznaDZpYCk2YDH2ZYn/C3wdjVIeRSPNDBeNtLXxKsiIJqP6eNdvDXEbp0D2rsF3k7bC7w26RcmViNQ6Rcx2jMwtVlYSimwp4q6TF/eZo8t8KqmMDJzcScebxzmecbHL1d9iohqET1Nk9vCmXFwlXJrYlZdSHzyR/wtBoSuBXngQZ8dtKWzrPW4vSoC+rb24gfy1H13KcxzI14M2l6sVb+5H4Avhy+Hv+0FXx6n7R/TxFVLNfJEQgAAAABJRU5ErkJggg==", Ev = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAASAAAAAwCAYAAACxIqevAAAIBklEQVR42u1dWXbsKgzEd33Zx10GyTKyj7c/7kfifhhrBAnobukcn87goexGRUkInFJYWFhYWFhYWFhYWJiJlZRKSanEkwgLexKHFe+bUzm3+vfAPw9//dn+LLUjmn2Ye8NGGubx1df+Sk7lPPY8d/v76DVQx8w/56wxeD43y2uUlMox0ednPKOwlY5dUimlv9ccPV7TO156/VRtgl6zJoBLj8uEOL2K4oIv0dfT4P/OH1MUTo+SsTpf2BuSUC/xeJBPt7MLyaIlsBGiofBo9tHi5/4GkZ8H+fTgDwtDcwmi3qzY9o4m+IUkVPIvcTaKCFVahvg59SJx/IcyrBQRid8wiT1LfYV6evG8ySgJzVI9avwCEjr3o8jHijyp43ucGToGusa5X0tWns/f0tr7DAJ6M8IiHbjYhyweSojdJ+8VMtROZ600RsKxnZRSENGbhGJonqHsM9xLqjhEBZVC39/OivWmCgjls0vopMUfNqORTUzc1oli6TXPHEnbSFaQTzd+IBSzUG7aY0fwW4Zp4fRhtwY5m+TE+Z1TIZQqJyR03np/aOvFL8lPtaNZZvgzvPV0Mhr8EgLBckKP+y2pnEnq7/xRtKOF2/lPhGA2pOBJQK1SuVXLFpkjtQ5M1c7cHBdzsqIb5SE3IX5pY4bw30aWCl+xiw2H7xIacfkgMHR9R8d/NpaWOATmiNOGqvM9LMFwQ0TGqobB8Ex0nZqESl/tTPszVNSoLU1owyfu3rT1R+RzSfrRLquk9Cj+MEuFk2W9/40EZuaFIBIqBDml/z/b43vCk9GGitW3oESa4BqZ27mM7oEtQBSGWL25HFUie5Gy2ZqMsPzBDhW3ovAKIRcoBFt5bxwRPX5u8yAJDuUsGhVGFD2KU/sMrPBjUz56jC1cNCbLFcSwFRlx5PNMRIQpHOoep4+QIUnjG0kieSTvBkTN8r5gYJ7dlBCXmOOF4afajYWNVl6Lw6vy5OEV1JAwlbDN/CMBibSJTY6IZmLnlBCoioQVxFzuaTSHJcmhYfVAZJFiwkeu2NCQycO0BN5LkJb4tSHYSrXifm1WIeS9wrHbyBBDQFxINjUHlK6kghbtlXs4Rqo9QcJ6tNFxlcyaMI4kuQTnmTQq6Ny/ViJQoppSKuf/6s/e0bOVs9bb+3iavM+uOSGUSPKdVERqaeH8Ku75SsJiqv7H8juT1jFRf2dJtxphu5C143fUzt/qIo8CEN4k/M8dgj0hAXHhI7sBimJ1zgpqrC3mS16IqCmyTlBrcg8WyWCwhsrgfi7kIMQPqQdONZ2bNf5ZhhZZeuDXJGh3HBXrJqHiN5zNKoKC/50Lf6XFjEvwG4QZVslZiii0+FtVo/0/2F6T30JyI/gt8mGuCmiVYnBRc3mN8rn0KlzolZERs4zX2HgT/e2ZaxOqaSxP1XufKCEl//COUlkRhj0ZAVGJ2ZFtShI6X5PkoMzVhpNONUHUwutStSNdXsRL1VELx0uGysmixJJKN4mmOQvLafFr7bB0atEFjzkLeku+lOMrHSfu4/j5+fxUPcTjd0H03+Nd1c8ngwW4p8sOn81new+Di7pDjnEuhA7hh87fLjSPfXf1c7HCD91Djb9uv6dz/v3679A6NXVMfQ/g8/nFxy0w77UIPYd/qaLgRmG2UUBM4eFtS8xIkrMaassDWCVKfR/Zr6qby/tAy6pqVAwafjmrUO7c0tfraEMnMARLa3J3Zuf3wC8NvXZLQEsxk0PYE+aHUQR0wZIAAsowCVEVvqMNFzs3hl+LAyxUnISfIqfv/EF+948h+5TcVlH0yHN5YvUjorz3nDCyijvLcz4ezoydi8VHzAeDCMgVN5B4pvBrek2uhKCnV8aKEVlsBR89kswJkxCHp+NHjdFOpKko5JuFDXQ8hgRb5YPNx+J6dE3PKjmXFL8k3OTISRUiMktc3Gajj6otRiV5Lba/mrRiaQ+kd4OmZ1Bx/oovGs3rYAuMZfjeoHyQVz5Fi1+lgpT3JVFAOzjxqhKPFcrpz7sSEDaK0pKSVo6b48RGd+rRttz0Lp/N/5U90HGkw2o074b/83c7KkLJd/IEz5V+RqBuRJTgZ+NWxY0UA0Lzx3qfP7Qved40fzoQ10ZC7UgbUubXAN5hNrF0EmkbdpFLlU6siIaeqQh/ZvAn2eTWXgXErfQoydFA+7UTXaFjdkv6osWYQTavn6eCnBZyTIiAsIYyS+5TKzGy+DO91rMFAY3mMTTXl76kcFenluIPe5GkmKR+iiIbbkH2GQoIWrcZ3AfBT63DTFVMQ2s5e6kAyXeibYce+Gf6RhDTiygfqiGPvo7Zew4Y9yYMboIlN19MSkCjyq13lULJcSteMb0qjxT2RgQkfqle8ZldfXkVT9G/Dueh/hSz3C+jggPv0moX9Jc6OYSfIyYP/N3fWxBRmAUxaF8ouEL9iELP1B/CWKmHZ8QfqYywtyE7LnwZ6Y3FdUIOC9tLr00t1TGCf0V9UiiisCAggjyoXNFuzjeCfwfy8bY/4XZhXnL8LPY8P61kOrTEhGUIwBUaShQbRRwa/D3LaayaxhFzysKGYnSvBmShgERvXbVWcAmvMWrDL2iW+yj+Wepn5G0dEboFkbwkfpXjepYRpOb980n2eh/p8L12lcWwsLBO9TJKPtjL+zzxX4bUhTkZbOi+HV5f0aFo8Ie6CQuVJiAIa8eoc0AQaVgrq1mOPYM0gpjCwhY61G4OuDshxChYWJiheSwCHxYWFhbmYP8A30eM9u9EhssAAAAASUVORK5CYII=", Av = {
    "x11-sprite-plane.png": wv,
    "x11-sprite-chopper.png": kv,
    "x11-sprite-train.png": _v,
    "x11-sprite-ship.png": Sv,
    "x11-sprite-monster.png": xv,
    "x11-sprite-tornado.png": Tv,
    "x11-sprite-explode.png": Ev
  }, od = [
    bg,
    Pg,
    Ng,
    Yg,
    tv,
    uv,
    bv
  ];
  function Pv(t) {
    const e = t.sheet ? Av[t.sheet] ?? t.sheet : "";
    return {
      ...t,
      sheetUrl: e
    };
  }
  const Mv = od.map(Pv), Cv = Object.fromEntries(od.filter((t) => t.engineType != null).map((t) => [
    t.engineType,
    t.id
  ]));
  function ad(t, e) {
    return t !== "classic" ? null : Mv.find((n) => n.id === e) ?? null;
  }
  function Rv(t, e) {
    const n = Cv[e];
    return n ? ad(t, n) : null;
  }
  function Iv() {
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
  function Lv(t) {
    return t.zoom * t.tileWidth;
  }
  function Ov(t) {
    return t.zoom * t.tileHeight;
  }
  function Fv(t, e) {
    return t.frames.find((n) => n.index === e) ?? t.frames[0];
  }
  function ba(t, e) {
    const n = Fv(t, e);
    return {
      ...t.defaultMeasurements,
      ...n == null ? void 0 : n.measurements
    };
  }
  function Oo(t, e) {
    return e === $l ? Iv() : ad(t, e);
  }
  function Dv(t, e) {
    var _a2, _b2;
    const n = Oo(e.packId, e.manifestId);
    if (!n) return null;
    const r = Lv(t), i = Ov(t), o = e.xHot ?? ((_a2 = ba(n, e.frame).hotspot) == null ? void 0 : _a2.x) ?? 0, c = e.yHot ?? ((_b2 = ba(n, e.frame).hotspot) == null ? void 0 : _b2.y) ?? 0, u = e.scale ?? 1, h = n.frameWidth * r * u, f = n.frameHeight * i * u, [y, v] = t.worldPixelToScreen([
      e.worldX,
      e.worldY
    ]), g = {
      x: y - o * r * u,
      y: v - c * i * u,
      w: h,
      h: f
    }, k = ba(n, e.frame), x = Object.entries(k).map(([b, E]) => ({
      id: b,
      x: g.x + E.x * r * u,
      y: g.y + E.y * i * u
    }));
    return {
      bounds: g,
      attachments: x
    };
  }
  function Nv(t, e) {
    const n = /^#([0-9a-f]{6})$/i.exec(t ?? "#ffffff"), r = n ? parseInt(n[1], 16) : 16777215;
    return [
      (r >> 16 & 255) / 255,
      (r >> 8 & 255) / 255,
      (r & 255) / 255,
      e
    ];
  }
  function Uv(t, e) {
    var _a2, _b2;
    const n = e.devicePixelsPerTile() / e.tileWidth, r = [];
    for (const i of t) {
      const o = Oo(i.packId, i.manifestId);
      if (!o) continue;
      const c = o.frames.find((C) => C.index === i.frame) ?? o.frames[0], u = {
        ...o.defaultMeasurements,
        ...c == null ? void 0 : c.measurements
      }, h = i.xHot ?? ((_a2 = u.hotspot) == null ? void 0 : _a2.x) ?? 0, f = i.yHot ?? ((_b2 = u.hotspot) == null ? void 0 : _b2.y) ?? 0, y = n * (i.scale ?? 1), [v, g] = e.worldPixelToDevice(i.worldX, i.worldY), k = v - h * y, x = g - f * y, b = o.frameWidth * y, E = o.frameHeight * y;
      if (i.manifestId === $l) {
        r.push({
          x: Math.round(k + b / 4),
          y: Math.round(x + E / 4),
          w: Math.round(b / 2),
          h: Math.round(E / 2),
          color: Nv(i.tint, i.opacity ?? 0.7)
        });
        continue;
      }
      !o.sheetUrl || !c || r.push({
        sheetUrl: o.sheetUrl,
        x: Math.round(k),
        y: Math.round(x),
        w: Math.round(b),
        h: Math.round(E),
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
  const Bv = (t) => t.flag === true || t.type === "boolean";
  function $v(t, e = []) {
    const n = (r) => {
      const i = r.oneOf ? r.oneOf.join("|") : r.name.toUpperCase(), o = Bv(r) ? r.type === "boolean" ? `--${r.name}` : `--${r.name} ${i}` : i;
      return r.optional ? `[${o}]` : o;
    };
    return [
      t,
      ...e.map(n)
    ].join(" ");
  }
  function Wv(t) {
    const e = t.startsWith("$") ? /^\$[0-9a-f]+$/i.test(t) ? parseInt(t.slice(1), 16) : NaN : t.trim() === "" ? NaN : Number(t);
    if (!Number.isFinite(e)) throw new Error(`${t} is not a number`);
    return e;
  }
  function zv(t, e, n = {}) {
    const r = {};
    for (const i of Object.keys(n)) if (!e.some((o) => o.name === i)) throw new Error(`${t} has no ${i}`);
    for (const i of e) {
      const o = n[i.name];
      if (o == null) {
        if (!i.optional) throw new Error(`${i.name} is missing: ${$v(t, e)}`);
        continue;
      }
      if (i.type === "boolean") {
        if (typeof o != "boolean") throw new Error(`${i.name} is true or false`);
        r[i.name] = o;
      } else if (i.type === "number" || i.type === "integer") {
        const c = typeof o == "number" ? o : Wv(String(o));
        if (i.type === "integer" && !Number.isInteger(c)) throw new Error(`${i.name} is a whole number`);
        r[i.name] = c;
      } else r[i.name] = String(o);
      if (i.oneOf && !i.oneOf.includes(String(o))) throw new Error(`${i.name} is one of ${i.oneOf.join(", ")}`);
    }
    return r;
  }
  function wa(t, e) {
    return `commands.${t}.${e}`;
  }
  class Hv {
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
      const n = qv(e);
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
        i = zv(e, r.args, n.args ?? {});
      } catch (y) {
        return {
          handled: false,
          message: y.message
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
        const y = await this.propose(e, o);
        return {
          handled: true,
          message: `Command proposal queued for approval: ${y.id}`,
          data: y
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
    async dispatchShortcut(e, n = {}) {
      const r = this.shortcuts.get(ol(e));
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
        id: Vv(e),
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
      for (const r of n) this.shortcuts.set(ol(r), e.id);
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
  function ol(t) {
    return t === " " ? "space" : t === "+" ? "plus" : t.split("+").map((e) => e.trim()).filter(Boolean).map((e) => {
      const n = e.toLowerCase();
      return n === "cmd" || n === "command" ? "meta" : n === "ctrl" ? "control" : n === "esc" ? "escape" : n === "space" ? "space" : n === "plus" ? "plus" : e.length === 1 ? e : n;
    }).sort((e, n) => qc(e) - qc(n) || e.localeCompare(n)).join("+");
  }
  function qv(t) {
    return {
      ...t,
      labelKey: t.labelKey ?? wa(t.id, "label"),
      descriptionKey: t.descriptionKey ?? (t.description ? wa(t.id, "description") : void 0),
      groupKey: t.groupKey ?? (t.group ? wa(t.id, "group") : void 0)
    };
  }
  function Hc(t) {
    const e = [];
    return t.altKey && e.push("alt"), t.ctrlKey && e.push("control"), t.metaKey && e.push("meta"), t.shiftKey && e.push("shift"), t.key === " " ? e.push("space") : t.key === "+" ? e.push("plus") : e.push(t.key.length === 1 ? t.key : t.key.toLowerCase()), ol(e.join("+"));
  }
  function qc(t) {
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
  function Vv(t) {
    const e = Math.random().toString(36).slice(2, 8);
    return `${t}:${Date.now().toString(36)}:${e}`;
  }
  function Yv(t, e, n = {}) {
    return {
      stream: t,
      timebase: e,
      devices: n,
      events: []
    };
  }
  const jv = /* @__PURE__ */ new Map();
  function Fo(t) {
    return jv.set(t.name, t), t;
  }
  Fo({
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
  Fo({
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
  Fo({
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
  const ld = "command";
  Fo({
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
  function Gv(t, e) {
    return t.subscribe(({ command: n, context: r, result: i }) => {
      r.source === "replay" || (i == null ? void 0 : i.handled) === false || e(ld, "do", n.id, JSON.stringify(r.args ?? {}), String(r.source ?? ""), String(r.actor ?? ""));
    });
  }
  class Xv {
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
      return (_a2 = this.stop) == null ? void 0 : _a2.call(this), this.stop = Gv(e, (n, r, ...i) => {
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
      const n = Yv(e, this.timebase, {
        [ld]: {
          dialect: "command"
        }
      });
      return n.events = [
        ...this.events
      ], n;
    }
  }
  const $t = new Hv();
  let cd = () => 0;
  function Kv(t) {
    cd = t;
  }
  const Jv = new Xv(() => cd(), 1).attach($t), fs = [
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
  ], ud = Object.fromEntries(fs.map((t) => [
    t.id,
    t
  ])), dd = 1023, Zv = 816, Qv = 0, ey = 2, ty = 20, ny = 48, Vc = 4096, Yc = 8192, ry = 42;
  function iy(t, e, n) {
    const r = Math.floor(e.length / n), i = (v) => v === Qv || (v & (Vc | Yc)) === (Vc | Yc), o = (v, g) => {
      if (v < 0 || g < 0 || v >= r || g >= n) return false;
      const k = e[v * n + g] & dd;
      return k >= ey && k <= ty;
    }, c = [], u = [];
    for (let v = 0; v < r; v++) for (let g = 0; g < n; g++) i(e[v * n + g]) && (u.push([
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
    const [f, y] = h[Math.floor(Math.random() * h.length)];
    return t.setTile(f, y, ny), t.floodCount = 30, t.sendMessage(ry, f, y, true, true), {
      ok: true
    };
  }
  const sy = 5, oy = 6, jc = (t, e) => {
    try {
      return (t.getActiveSprites() ?? []).some((n) => n.type === e && n.frame !== 0);
    } catch {
      return false;
    }
  }, Gc = (t) => {
    if (!t) return 0;
    let e = 0;
    for (let n = 0; n < t.length; n++) e = e * 31 + t[n] | 0;
    return e;
  };
  function Xc(t, e, n, r) {
    if (!t) return n(), {
      ok: true
    };
    const i = Gc(t);
    for (let o = 0; o < e; o++) if (n(), Gc(t) !== i) return {
      ok: true
    };
    return {
      ok: false,
      why: r
    };
  }
  const $s = {
    ok: true
  }, al = [
    {
      id: "monster",
      label: "Monster",
      make: (t) => jc(t, sy) ? {
        ok: false,
        busy: true,
        why: "The monster is still about"
      } : (t.makeMonster(), $s)
    },
    {
      id: "fire",
      label: "Fire",
      make: (t, e) => Xc(e, 40, () => t.makeFire(), "Nothing here will burn")
    },
    {
      id: "flood",
      label: "Flood",
      make: (t, e, n) => {
        const r = Xc(e, 20, () => t.makeFlood(), "");
        return r.ok || !e ? r : iy(t, e, n);
      }
    },
    {
      id: "meltdown",
      label: "Meltdown",
      make: (t, e) => e && !e.some((n) => (n & dd) === Zv) ? {
        ok: false,
        why: "There is no nuclear power plant to melt down"
      } : (t.makeMeltdown(), $s)
    },
    {
      id: "tornado",
      label: "Tornado",
      make: (t) => jc(t, oy) ? {
        ok: false,
        busy: true,
        why: "The tornado is still about"
      } : (t.makeTornado(), $s)
    },
    {
      id: "earthquake",
      label: "Earthquake",
      make: (t) => (t.makeEarthquake(), $s)
    }
  ], ko = [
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
  function Ir(t, e = false) {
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
    const h = t.atlasTileWidth * 4 * t.zoom / c;
    t.viewport.setScreenSize(i, o), t.viewport.configure({
      tileWidth: 1,
      tileHeight: 1,
      screenZoomFactor: h / u
    });
  }
  function gi(t) {
    if (typeof t.cssPixelsPerTile == "function") return t.cssPixelsPerTile();
    const e = t.canvas;
    if (!e) return 0;
    const n = e.getBoundingClientRect(), r = n.width > 0 ? n.width : e.clientWidth;
    return r <= 0 ? 0 : t.atlasTileWidth * 4 * t.zoom / (e.width / r);
  }
  function ay(t, e, n) {
    if (typeof t.panToKeepWorldAtScreen == "function") {
      t.panToKeepWorldAtScreen(e, n);
      return;
    }
    t.viewport.panToKeepWorldAtScreen(e, n);
  }
  const _o = 3, ly = 9, fd = 2e3, hd = (t) => t >= fd ? Math.min(10, t / 600) : Math.max(0.4, Math.min(1.5, t / 600)), pd = 8, cy = 2;
  let md = pd;
  function uy(t) {
    md = Math.max(3, Math.min(30, t));
  }
  const gd = (t) => t >= fd ? md : _o, Kc = (t) => {
    const e = Math.max(0, Math.min(1, t));
    return e * e * e * (e * (e * 6 - 15) + 10);
  };
  function eo(t, e = _o) {
    if (t < 0 || t >= e) return 0;
    if (e <= _o) return Math.sin(Math.PI * t / e);
    const n = Math.min(cy, e / 4);
    return Math.min(Kc(t / n), Kc((e - t) / n));
  }
  function vd(t, e, n = 0, r = _o) {
    if (t < 0 || t >= r) return null;
    const i = ly * e * eo(t, r), o = 1 + 0.25 * Math.sin(n * 2.399), c = n * 1.618, u = 0.6 * Math.sin(2 * Math.PI * 13 * o * t + c) + 0.4 * Math.sin(2 * Math.PI * 21 * t + 1.3 + 2 * c), h = 0.6 * Math.sin(2 * Math.PI * 11 * o * t + 0.7 + 3 * c) + 0.4 * Math.sin(2 * Math.PI * 17 * t + 2.1 + c);
    return [
      i * u,
      i * h
    ];
  }
  function Wl(t, e, n = performance.now(), r = 0) {
    const i = hd(e), o = gd(e);
    let c = 0;
    const u = () => {
      const h = vd((performance.now() - n) / 1e3, i, r, o);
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
  function dy(t, e, n) {
    const r = [
      ...t.querySelectorAll("[data-shake]")
    ].map((i, o) => Wl(i, e, n, o + 1));
    return () => r.forEach((i) => i());
  }
  const yd = [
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
  ], ys = [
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
  ], bi = 128, ns = 960, bd = 10, Ct = {
    melting: false,
    rule: "melt",
    flow: -7,
    edges: "wrap",
    steps: 1,
    offset: 0,
    quakeEnergy: 10,
    quakeSeconds: pd
  }, ll = /* @__PURE__ */ new Set();
  function fy(t) {
    return ll.add(t), t({
      ...Ct
    }), () => void ll.delete(t);
  }
  const xr = () => ll.forEach((t) => t({
    ...Ct
  }));
  function hy(t, e) {
    var _a2;
    const n = t == null ? void 0 : t.micropolis;
    n && (Ct.melting = n.heatSteps > 0, Ct.rule = n.heatRule === 1 ? "eco" : "melt", Ct.flow = n.heatFlow, Ct.edges = ((_a2 = ys.find((r) => r.wrap === n.heatWrap)) == null ? void 0 : _a2.id) ?? "wrap", n.heatSteps > 0 && (Ct.steps = n.heatSteps), xr());
  }
  const Do = (t, e, n) => Math.max(e, Math.min(n, Math.round(t)));
  function py(t, e) {
    Ct.flow = Do(e, -bi, bi), t.micropolis.heatFlow = Ct.flow, xr();
  }
  function my(t, e) {
    Ct.edges = e, t.micropolis.heatWrap = ys.find((n) => n.id === e).wrap, xr();
  }
  function gy(t, e) {
    Ct.steps = Do(e, 1, bd), Ct.melting && (t.micropolis.heatSteps = Ct.steps), xr();
  }
  function vy(t, e, n) {
    Ct.offset = (Math.round(n) % ns + ns) % ns, Ct.melting && e && wd(t, e, Ct.offset), xr();
  }
  function wd(t, e, n) {
    e.tileRotate && t.rotateMapTiles(e.tileRotate), e.tileRotate = n, n && t.rotateMapTiles(-n), t.render();
  }
  function yy(t, e, n) {
    const r = t.micropolis;
    Ct.rule = e, !Ct.melting && n && wd(t, n, Ct.offset), r.heatRule = e === "eco" ? 1 : 0, r.heatFlow = Ct.flow, r.heatWrap = ys.find((i) => i.id === Ct.edges).wrap, r.heatSteps = Ct.steps, Ct.melting = true, t.render(), xr();
  }
  function by(t, e) {
    const n = t.micropolis;
    (e == null ? void 0 : e.tileRotate) && (t.rotateMapTiles(e.tileRotate), e.tileRotate = 0), n.heatSteps = 0, Ct.melting = false, t.render(), xr();
  }
  const wy = [
    1e4,
    1e5,
    1e6
  ], ky = 2e9;
  function kd(t, e) {
    const n = t.micropolis, r = Math.max(0, Math.min(ky, Number(n.totalFunds) + Math.round(e)));
    return n.setFunds(r), t.render(), r;
  }
  const _y = 1e4;
  function Sy(t, e = Math.random) {
    const n = kd(t, _y), r = e() < 0.25;
    return r && t.micropolis.makeEarthquake(), {
      funds: n,
      quake: r
    };
  }
  const cl = /* @__PURE__ */ new Set();
  function xy(t) {
    return cl.add(t), () => void cl.delete(t);
  }
  function Ty(t) {
    Ct.quakeEnergy = Do(t, 1, 10), xr();
  }
  function Ey(t) {
    Ct.quakeSeconds = Do(t, 3, 30), xr();
  }
  const Ay = (t) => 2e3 + 400 * t, Jc = 1023, Zc = 20, Py = 44, My = 56, Cy = 2048, Ry = 4096;
  function Iy(t, e = Math.random, n = setInterval, r = clearInterval, i = () => Date.now()) {
    const o = t.micropolis, c = t.mapData, u = Ct.quakeSeconds, h = 0.3 + 0.7 * (Ct.quakeEnergy - 1) / 9;
    if (uy(u), o.makeEarthquake(), cl.forEach((C) => C(Ay(Ct.quakeEnergy))), !c) return 0;
    const f = [];
    for (let C = 0; C < c.length; C++) (c[C] & Jc) > Zc && f.push(C);
    for (let C = f.length - 1; C > 0; C--) {
      const M = Math.floor(e() * (C + 1));
      [f[C], f[M]] = [
        f[M],
        f[C]
      ];
    }
    const y = 0.05, v = Array.from({
      length: Math.ceil(u / y)
    }, (C, M) => eo(M * y, u)).reduce((C, M) => C + M, 0), g = (C) => {
      let M = 0;
      for (let U = 0; U * y < Math.min(C, u); U++) M += eo(U * y, u);
      return h * (C >= u ? 1 : M / v);
    }, k = i();
    let x = 0;
    const E = n(() => {
      const C = (i() - k) / 1e3, M = Math.floor(f.length * g(C));
      for (; x < M; x++) {
        const U = f[x];
        if ((c[U] & Jc) <= Zc) continue;
        const T = e() < 0.15 + 0.3 * eo(C, u);
        c[U] = T ? My + Math.floor(e() * 8) | Cy : Py + Math.floor(e() * 4) | Ry;
      }
      t.syncMapViews(), t.render(), C >= u && r(E);
    }, 100);
    return Math.floor(f.length * h);
  }
  let ka = false;
  function Ly() {
    if (!ka) {
      if ($t.get("sim.toggle-pause")) {
        ka = true;
        return;
      }
      $t.registerAll(Oy()), ka = true;
    }
  }
  function Oy() {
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
            oneOf: Dl.filter((t) => !t.disabled).map((t) => t.id)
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
        enabled: gn,
        run: (t) => {
          const e = t.simulator.micropolis, n = t.simulator.micropolisengine, r = t.args, i = e.getTile(r.x, r.y) & 1023, o = n.WORLD_W, c = n.WORLD_H, u = jm(r.tool, r.x, r.y, (v, g) => v < 0 || g < 0 || v >= o || g >= c ? null : e.getTile(v, g) & 1023), h = e.doTool(Vm(n, r.tool), r.x, r.y);
          t.simulator.render();
          const f = Km(n, h, r.tool, i, u);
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
        enabled: _a,
        preview: ({ simulator: t }) => ({
          label: (t == null ? void 0 : t.paused) ? "Resume simulation" : "Pause simulation"
        }),
        run: ({ simulator: t }) => {
          t && t.setPaused(!t.paused);
        }
      },
      ...nr.map((t) => ({
        id: `sim.speed.${t.id}`,
        label: t.label,
        description: `Run the city at ${t.label}: about ${Math.round(Wu(t))} steps a second`,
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
        enabled: _a,
        run: ({ simulator: e }) => {
          e && (e.setSpeed(t), e.setPaused(false));
        }
      })),
      ...al.map((t) => ({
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
        enabled: gn,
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
            oneOf: fs.map((t) => t.id)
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
        enabled: gn,
        run: (t) => {
          var _a2;
          const e = (_a2 = t.simulator) == null ? void 0 : _a2.micropolis, n = t.args, r = ud[n.option];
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
            oneOf: ko.map((t) => t.label.toLowerCase())
          }
        ],
        policy: {
          risk: "reversible",
          allowLLM: true
        },
        enabled: gn,
        run: (t) => {
          var _a2;
          const e = (_a2 = t.simulator) == null ? void 0 : _a2.micropolis, n = t.args, r = ko.find((i) => i.label.toLowerCase() === n.level);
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
        enabled: gn,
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
        enabled: lr,
        run: ({ simulator: t }) => {
          t && t.setTileSet((t.tileSet + 1) % tr.length);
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
        enabled: lr,
        run: ({ simulator: t }) => {
          t && t.setTileSet((t.tileSet + tr.length - 1) % tr.length);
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
            oneOf: tr.map((t) => t.id)
          }
        ],
        policy: {
          risk: "safe",
          allowLLM: true
        },
        enabled: _a,
        run: (t) => {
          const e = tr.findIndex((n) => n.id === t.args.set);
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
        enabled: lr,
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
        enabled: lr,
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
            oneOf: yd.map((t) => t.id)
          }
        ],
        policy: {
          risk: "destructive",
          allowLLM: true,
          requiresApproval: true
        },
        enabled: gn,
        run: (t) => yy(t.simulator, t.args.rule, t.tileRenderer)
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
        enabled: gn,
        run: (t) => by(t.simulator, t.tileRenderer)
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
        enabled: gn,
        run: (t) => vy(t.simulator, t.tileRenderer, t.args.offset)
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
        enabled: gn,
        run: (t) => ({
          handled: true,
          message: `Funds: $${kd(t.simulator, t.args.amount).toLocaleString()}`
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
        enabled: gn,
        run: (t) => {
          const e = Sy(t.simulator);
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
        enabled: gn,
        run: ({ simulator: t }) => {
          var _a2;
          const e = t.micropolis, n = ((_a2 = t.micropolisengine) == null ? void 0 : _a2.WORLD_H) ?? 100, r = al.map((i) => [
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
        enabled: gn,
        run: (t) => ({
          handled: true,
          message: `${Iy(t.simulator).toLocaleString()} tiles going`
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
        enabled: gn,
        run: (t) => Ty(t.args.energy)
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
        enabled: gn,
        run: (t) => Ey(t.args.seconds)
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
        enabled: gn,
        run: (t) => py(t.simulator, t.args.flow)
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
            oneOf: ys.map((t) => t.id)
          }
        ],
        policy: {
          risk: "reversible",
          allowLLM: true
        },
        enabled: gn,
        run: (t) => my(t.simulator, t.args.edges)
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
        enabled: gn,
        run: (t) => gy(t.simulator, t.args.steps)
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
        enabled: lr,
        run: (t) => Ws(t, -1, 0)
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
        enabled: lr,
        run: (t) => Ws(t, 1, 0)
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
        enabled: lr,
        run: (t) => Ws(t, 0, -1)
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
        enabled: lr,
        run: (t) => Ws(t, 0, 1)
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
        enabled: lr,
        run: (t) => eu(t, Qc(t, 1.025))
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
        enabled: lr,
        run: (t) => eu(t, Qc(t, 0.975))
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
        enabled: gn,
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
        enabled: gn,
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
  function _a(t) {
    return !!t.simulator;
  }
  function gn(t) {
    var _a2;
    return !!((_a2 = t.simulator) == null ? void 0 : _a2.micropolis);
  }
  function lr(t) {
    return !!t.simulator && !!t.tileRenderer;
  }
  function Ws(t, e, n) {
    var _a2;
    const { simulator: r, tileRenderer: i } = t;
    if (!r || !i) return;
    Ir(i, false);
    const o = gi(i);
    if (o <= 0) return;
    const c = 48 * Number(((_a2 = t.args) == null ? void 0 : _a2.scale) ?? 1);
    i.panBy(e * c / o, n * c / o), r.render();
  }
  function Qc(t, e) {
    var _a2;
    const n = Number((_a2 = t.args) == null ? void 0 : _a2.factor);
    return Number.isFinite(n) && n > 0.5 && n < 2 ? n : e;
  }
  function eu(t, e) {
    const { simulator: n, tileRenderer: r } = t;
    !n || !r || (r.zoomBy(e), n.render());
  }
  let zs = X("road"), hi = X(null), Sa = X(null), xa = X(0), Vi = X(0);
  const Dt = {
    get activeToolId() {
      return a(zs);
    },
    get toolRevision() {
      return a(xa);
    },
    setActiveTool(t) {
      var _a2;
      ((_a2 = vs[t]) == null ? void 0 : _a2.disabled) || a(zs) !== t && (a(zs) === "query" && K.clearZoneStatus(), I(zs, t, true), I(Sa, null), I(xa, a(xa) + 1), og(t));
    },
    get hoverTile() {
      return a(hi);
    },
    get hoverRevision() {
      return a(Vi);
    },
    setHoverTile(t) {
      var _a2, _b2;
      if (t === null) {
        a(hi) !== null && (I(hi, null), I(Vi, a(Vi) + 1));
        return;
      }
      const e = Math.floor(t[0]), n = Math.floor(t[1]);
      ((_a2 = a(hi)) == null ? void 0 : _a2[0]) === e && ((_b2 = a(hi)) == null ? void 0 : _b2[1]) === n || (I(hi, [
        e,
        n
      ], true), I(Vi, a(Vi) + 1));
    },
    get lastToolFeedback() {
      return a(Sa);
    },
    setLastToolFeedback(t) {
      I(Sa, t, true);
    }
  }, _d = "" + new URL("../assets/all.BfktESpU.png", import.meta.url).href;
  var Fy = te('<canvas class="tileview-canvas svelte-1ogsnyu" tabindex="0"></canvas>');
  function Dy(t, e) {
    kt(e, true);
    const n = {
      ...Lo
    }, r = [
      _d
    ], i = 16, o = 16;
    let c = null, u = null, h = null, f = null, y = false, v = false, g = X(false), k = X(null), x = null, b = false, E = false, C = X(false), M = true, U = 0, T = null, L = false, O = null;
    function z(N, ue) {
      if (!L || !O) return [
        N,
        ue
      ];
      const Ye = N - O[0], it = ue - O[1];
      return Math.abs(Ye) >= Math.abs(it) ? [
        N,
        O[1]
      ] : [
        O[0],
        ue
      ];
    }
    function W(N) {
      if (!L || !Q) return N;
      const ue = N[0] - Q[0], Ye = N[1] - Q[1];
      return Math.abs(ue) >= Math.abs(Ye) ? [
        N[0],
        Q[1]
      ] : [
        Q[0],
        N[1]
      ];
    }
    let he = X(false), me = [
      0,
      0
    ], we = [
      0,
      0
    ], Q = [
      0,
      0
    ], pe = false, Pe = false, ye = false, Ue = false, se = false, be = false, ke = 0.05, ie = null, fe = 1e3 / 60, q = [], ge = null, Le = 0;
    const Ee = {};
    let H = null, Ae = null, Re = "";
    function Qe(N) {
      if (!c) return [
        0,
        0
      ];
      const ue = c.getBoundingClientRect();
      return [
        N.clientX - ue.left,
        N.clientY - ue.top
      ];
    }
    function ne(N) {
      !f || !a(g) || !x || (Ir(f, false), me = Qe(N), L = N.ctrlKey, N.shiftKey !== a(he) && I(he, N.shiftKey, true), ay(f, x, W(me)), ft(), Se(), Fe());
    }
    let D = 0, Z = 0;
    function re() {
      if (!c) return {
        vx: 0,
        vy: 0
      };
      const N = c.getBoundingClientRect();
      return Fm(me[0], me[1], N.width, N.height);
    }
    function Fe() {
      if (D || !(b || a(g)) || !f) return;
      const N = re();
      !N.vx && !N.vy || (Z = performance.now(), D = requestAnimationFrame(Ce));
    }
    function Ce(N) {
      if (D = 0, !(b || a(g)) || !f) return;
      const ue = re();
      if (L && a(g) && Q && (Math.abs(me[0] - Q[0]) >= Math.abs(me[1] - Q[1]) ? ue.vy = 0 : ue.vx = 0), !ue.vx && !ue.vy) return;
      const Ye = Math.min(0.05, Math.max(0, (N - Z) / 1e3));
      Z = N, Ir(f, false);
      const it = gi(f);
      if (it > 0) {
        const At = a(g) ? -1 : 1;
        f.panBy(At * ue.vx * Ye / it, At * ue.vy * Ye / it), a(g) ? x = f.viewport.screenToWorldTile(me) : (we = f.viewport.screenToWorldTile(me), Dt.setHoverTile(we), $(we[0], we[1])), ft(), Se();
      }
      D = requestAnimationFrame(Ce);
    }
    function Je(N) {
      a(g) && (N && a(k) !== null && N.button !== a(k) || (I(g, false), I(k, null), x = null, window.removeEventListener("mousemove", ne), window.removeEventListener("mouseup", Je), Se()));
    }
    function G() {
      window.addEventListener("mousemove", ne), window.addEventListener("mouseup", Je);
    }
    function ce() {
      return {
        source: "keyboard",
        simulator: H,
        tileRenderer: f,
        tileLayersLength: r.length,
        args: {}
      };
    }
    function j() {
      return pe || Pe || ye || Ue;
    }
    function qe(N) {
      const ue = {};
      return pe && Ee.left != null && (ue.left = N - Ee.left), Pe && Ee.right != null && (ue.right = N - Ee.right), ye && Ee.up != null && (ue.up = N - Ee.up), Ue && Ee.down != null && (ue.down = N - Ee.down), ue;
    }
    function We(N, ue = performance.now()) {
      if (!f || !H || N <= 0) return false;
      const Ye = qe(ue);
      if (Object.keys(Ye).length === 0) return false;
      Ir(f, false);
      const it = gi(f);
      if (it <= 0) return false;
      const { screenDx: At, screenDy: It } = Im(Ye, N, n);
      return At === 0 && It === 0 ? false : (f.panBy(At / it, It / it), ft(), Se(), true);
    }
    function ze(N) {
      if (!j() || !f || !H) {
        ge = null, Le = 0;
        return;
      }
      ge = requestAnimationFrame(ze);
      const ue = Le;
      Le = N, !(ue <= 0) && We(Math.min((N - ue) / 1e3, 0.05), N);
    }
    function et() {
      typeof window > "u" || ge === null && (Le = 0, ge = requestAnimationFrame(ze));
    }
    function rt() {
      ge !== null && typeof window < "u" && (cancelAnimationFrame(ge), ge = null), Le = 0;
    }
    function Y(N) {
      Gt();
      const ue = performance.now();
      Ee[N] = ue, We(1 / 60, ue), et();
    }
    function _e(N) {
      delete Ee[N], j() || rt();
    }
    function $e(N) {
      q.indexOf(N) < 0 && q.push(N), ie === null && (ie = setInterval(at, fe));
    }
    function Ve(N) {
      N === null ? q = [] : q.indexOf(N) >= 0 && q.splice(q.indexOf(N), 1), q.length === 0 && ie !== null && (clearInterval(ie), ie = null);
    }
    function at() {
      if (!f || !H) return;
      const N = ce();
      se && $t.dispatch("view.zoom-in", N), be && $t.dispatch("view.zoom-out", N);
    }
    function ft() {
      const N = f == null ? void 0 : f.viewport;
      if (!N) return;
      const ue = `${N.panX},${N.panY},${N.zoom},${N.screenWidth},${N.screenHeight},${N.screenZoomFactor}`;
      if (ue === Re) return;
      Re = ue;
      const Ye = f ? gi(f) : 0;
      Ye > 0 && K.setMapView(N.panX, N.panY, N.screenWidth / Ye, N.screenHeight / Ye), K.bumpMapCameraRevision();
    }
    Ly(), gt(() => {
      K.mapRevision, v && f && Se();
    });
    async function Me(N) {
      console.log("TileView.svelte: initialize:", "micropolisSimulator:", N), H = N;
      const ue = N;
      if (Kv(() => ue.ticks), !H || !c) return;
      if (y && f) {
        console.log("TileView.svelte: initialize skipped (already initialized)"), Xn();
        return;
      }
      if (c == null) {
        console.log("TileView.svelte: initialize: canvasGL is null!");
        return;
      }
      const Ye = new URLSearchParams(location.search).get("renderer"), it = Ye ? [
        Ye,
        "canvas"
      ] : [
        "webgpu",
        "canvas"
      ], At = new URLSearchParams(location.search), It = (En, Ze) => {
        if (!At.has(En)) return Ze;
        const je = At.get(En);
        return je !== "0" && je !== "off" && je !== "false";
      }, Ge = It("pointer", true), Nt = It("ghost", false);
      M = It("ants", true);
      const bt = Xu(c, {
        prefer: it
      });
      if (bt == null) {
        console.log("TileView.svelte: initialize: no supported renderer backend!");
        return;
      }
      h = bt.backend, u = bt.webglContext, console.log(`TileView.svelte: using ${h} tile renderer`);
      const Lt = H.micropolisengine;
      if (!Lt) return;
      const Qt = bt.renderer;
      if (await Qt.initialize(c, bt.context, H.mapData, H.mopData, Lt.WORLD_W, Lt.WORLD_H, i, o, r), f = Qt, Qt.zoomMin = 1 / 64, I(C, Ge && Qt instanceof Rr, true), $t.setDefaultContext({
        simulator: H,
        tileRenderer: Qt
      }), Qt instanceof Rr && (Qt.onNeedsRender = () => Se(), Nt)) {
        const En = Math.floor(Lt.WORLD_W / 2), Ze = Math.floor(Lt.WORLD_H / 2);
        cn = [
          {
            tileX: En + 3,
            tileY: Ze - 1,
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
      if (v = true, f.panTo(Lt.WORLD_W * 0.5, Lt.WORLD_H * 0.5), f.zoomTo(1), f.tileLayer = 0, H.setTileSet(Yp()), K.registerEarthquake((En) => Jt(En)), K.registerMapCamera({
        get: Vt,
        set: un
      }), K.registerMapPan((En, Ze, je) => {
        je ? ln(En, Ze) : (Gt(), f == null ? void 0 : f.panTo(En, Ze), Se());
      }), typeof window < "u" && c.addEventListener("wheel", nn, {
        passive: false
      }), y = true, Xn(), pn(), typeof document < "u") {
        const En = () => {
          const Ze = document.hidden;
          H && H.setPaused(Ze), Ze || requestAnimationFrame(() => {
            Xn(), Se();
          });
        };
        document.addEventListener("visibilitychange", En);
      }
      const Wn = c == null ? void 0 : c.parentElement;
      Wn && typeof ResizeObserver < "u" ? (Ae = new ResizeObserver((En) => {
        requestAnimationFrame(Xn);
      }), Ae.observe(Wn), console.log("TileView.svelte: ResizeObserver attached to parent."), requestAnimationFrame(Xn)) : (console.warn("TileView.svelte: ResizeObserver not supported or parentElement not found. Falling back to window resize."), typeof window < "u" && window.addEventListener("resize", mt), requestAnimationFrame(Xn));
    }
    function Se() {
      if (!(!v || !f || !H) && H.syncMapViews()) {
        f.mapData = H.mapData, f.mopData = H.mopData, f instanceof Rr && Oe(f);
        try {
          const N = dn();
          N && (f.panX += N[0], f.panY += N[1]), f.render(), N && (f.panX -= N[0], f.panY -= N[1]), ft(), f instanceof Rr && f.animating() && !U && (U = requestAnimationFrame(() => {
            U = 0, Se();
          }));
        } catch (N) {
          console.warn("TileView.svelte: render failed:", N);
        }
      }
    }
    let lt = 0, qt = 0, ht = 0, jt = 0;
    function Jt(N = 600) {
      lt = performance.now(), qt = hd(N), ht = gd(N), jt || (jt = requestAnimationFrame(Kt));
    }
    function Kt() {
      jt = 0, Se(), performance.now() - lt < ht * 1e3 && (jt = requestAnimationFrame(Kt));
    }
    let tt = 0;
    function Gt() {
      tt && cancelAnimationFrame(tt), tt = 0;
    }
    function ln(N, ue) {
      if (!f) return;
      Gt();
      const Ye = f.panX, it = f.panY, At = gi(f) || 1, It = Math.hypot(N - Ye, ue - it) * At / Math.max(1, Math.min(f.viewport.screenWidth, f.viewport.screenHeight)), Ge = Math.max(350, Math.min(1400, 350 + 450 * Math.sqrt(It))), Nt = performance.now(), bt = () => {
        if (!f) return;
        const Lt = Math.min(1, (performance.now() - Nt) / Ge), Qt = Lt < 0.5 ? 4 * Lt * Lt * Lt : 1 - (-2 * Lt + 2) ** 3 / 2;
        f.panTo(Ye + (N - Ye) * Qt, it + (ue - it) * Qt), Se(), tt = Lt < 1 ? requestAnimationFrame(bt) : 0;
      };
      tt = requestAnimationFrame(bt);
    }
    function dn() {
      if (!lt || !f) return null;
      const N = (performance.now() - lt) / 1e3;
      if (N >= ht) return lt = 0, null;
      const ue = gi(f), Ye = vd(N, qt, 0, ht);
      return ue <= 0 || !Ye ? null : [
        Ye[0] / ue,
        Ye[1] / ue
      ];
    }
    let cn = [], Zt = [];
    function Pn(N, ue = []) {
      cn = N, Zt = ue, Se();
    }
    function Tn() {
      return a(C);
    }
    let Gn = false;
    function yn(N) {
      Gn = N, Se();
    }
    function ot() {
      return f instanceof Rr;
    }
    function Oe(N) {
      var _a2;
      const ue = N.overlays;
      ue.sprites = Uv(us(), {
        worldPixelToDevice: (Nt, bt) => N.worldPixelToDevice(Nt, bt),
        devicePixelsPerTile: () => N.devicePixelsPerTile(),
        tileWidth: i
      });
      const Ye = cn.map((Nt) => ({
        march: 8,
        ...Nt
      })), it = Dt.hoverTile, At = Dt.activeToolId;
      if (it && !a(g) && !a(he)) {
        const Nt = vo(it[0], it[1], At), Lt = (((_a2 = vs[At]) == null ? void 0 : _a2.cost) ?? 0) > K.totalFunds ? Lp : {};
        ue.tileCursors = [
          ...Ye,
          {
            tileX: Nt.x,
            tileY: Nt.y,
            tilesW: Nt.w,
            tilesH: Nt.h,
            tool: At,
            pressed: E,
            ...E ? {
              throb: 1
            } : {},
            ...M ? {
              march: 8
            } : {},
            ...Lt
          }
        ];
      } else ue.tileCursors = Ye;
      const It = N.backingStoreScale(), Ge = Zt.map((Nt) => ({
        ...Nt,
        x: Nt.x * It,
        y: Nt.y * It
      }));
      ue.pointers = a(C) && it && !Gn ? [
        ...Ge,
        {
          x: me[0] * It,
          y: me[1] * It,
          shape: a(g) ? "hand" : a(he) ? "open-hand" : "arrow"
        }
      ] : Ge;
    }
    gt(() => {
      us(), ur(() => {
        f instanceof Rr && Se();
      });
    });
    function Vt() {
      return f ? {
        panX: f.panX,
        panY: f.panY,
        zoom: f.zoom
      } : null;
    }
    function un(N) {
      f && (f.zoomTo(N.zoom), f.panTo(N.panX, N.panY), Se());
    }
    function fn() {
      return f && Ir(f, false), (f == null ? void 0 : f.viewport) ?? null;
    }
    function Xn() {
      if (!c || !f) return;
      const N = c.getBoundingClientRect(), ue = N.width, Ye = N.height, it = window.devicePixelRatio || 1, At = Math.round(ue * it), It = Math.round(Ye * it);
      if (c.width !== At || c.height !== It || At < 100 || It < 100) {
        const Ge = Math.max(At, 100), Nt = Math.max(It, 100);
        if (c.width = Ge, c.height = Nt, console.log(`TileView.svelte: Resized canvas drawing buffer to ${c.width}x${c.height}`), u && u.viewport(0, 0, c.width, c.height), h === "canvas") {
          const Lt = c.getContext("2d");
          Lt && (f.context = Lt);
        }
        const bt = ue > 0 ? c.width / ue : it;
        f.setScreenSize(ue, Ye, bt, true), Se();
      } else {
        const Ge = ue > 0 ? c.width / ue : it;
        f.setScreenSize(ue, Ye, Ge, true), Se();
      }
    }
    function Tr(N) {
      me = Qe(N), L = N.ctrlKey, N.shiftKey !== a(he) && I(he, N.shiftKey, true), f != null && (Ir(f, false), we = f.viewport.screenToWorldTile(me), Dt.setHoverTile(we));
    }
    function $(N, ue) {
      if (!(H == null ? void 0 : H.micropolis)) return;
      T || (O = [
        Math.floor(N),
        Math.floor(ue)
      ]);
      const [Ye, it] = z(Math.floor(N), Math.floor(ue));
      if ((T == null ? void 0 : T[0]) === Ye && T[1] === it) return;
      const At = Dt.activeToolId, It = T ? ug(T, [
        Ye,
        it
      ], Gm(At)) : [
        [
          Ye,
          it
        ]
      ];
      if (T = [
        Ye,
        it
      ], !It.length) return;
      const Ge = H;
      (async () => {
        let Nt = false, bt = null;
        for (const [Lt, Qt] of It) {
          const Wn = await $t.dispatch("tool.apply", {
            source: "pointer",
            simulator: Ge,
            tileRenderer: f,
            args: {
              tool: At,
              x: Lt,
              y: Qt
            }
          });
          Wn.message ? bt = Wn.message : Wn.handled !== false && (Nt = true);
        }
        Dt.setLastToolFeedback(Nt ? null : bt), Nt ? sg(At) : bt && sd(), K.poke.bumpMap();
      })();
    }
    function ae(N) {
      return N === 1 || N === 2 && !e.onpie;
    }
    function Be(N) {
      return a(he) || ae(N.button) || N.button === 0 && N.shiftKey;
    }
    function Xe(N) {
      if (f) {
        if (Gt(), Tr(N), N.button === 2 && e.onpie && !N.shiftKey) {
          N.preventDefault(), e.onpie(N.clientX, N.clientY);
          return;
        }
        if (Be(N)) {
          N.preventDefault(), Ir(f, false), I(g, true), I(k, N.button, true), Q = me, f.panX, f.panY, x = f.viewport.screenToWorldTile(me), G();
          return;
        }
        N.button === 0 && (T = null, b = true, E = true, $(we[0], we[1]), Se());
      }
    }
    function nt(N) {
      f && (Tr(N), !a(g) && (b && N.buttons & 1 && ($(we[0], we[1]), Fe()), f instanceof Rr && Se()));
    }
    function He(N) {
      a(g) && Je(N), N.button === 0 && (b = false, E = false, T = null, Se());
    }
    function yt(N) {
      if (!H || !H.micropolis || !f || !H) return;
      const ue = N.key;
      if (ue === "Shift" && (I(he, true), Se()), ue === "Control" && (L = true), ue.length === 1 && !N.ctrlKey && !N.metaKey && !N.altKey) {
        const Ye = qm[ue.toLowerCase()];
        if (Ye) {
          Dt.setActiveTool(Ye);
          return;
        }
      }
      switch (ue) {
        case " ":
          N.preventDefault(), $t.dispatchShortcut(Hc(N), Et(N));
          break;
        case "ArrowLeft":
          pe || (pe = true, Y("left"));
          break;
        case "ArrowRight":
          Pe || (Pe = true, Y("right"));
          break;
        case "ArrowUp":
          ye || (ye = true, Y("up"));
          break;
        case "ArrowDown":
          Ue || (Ue = true, Y("down"));
          break;
        case ",":
          se || (se = true, $t.dispatch("view.zoom-in", ce()), $e(ue));
          break;
        case ".":
          be || (be = true, $t.dispatch("view.zoom-out", ce()), $e(ue));
          break;
        case "+":
          N.preventDefault(), $t.dispatch("tile-layer.next", Et(N));
          break;
        case "_":
          N.preventDefault(), $t.dispatch("tile-layer.previous", Et(N));
          break;
        default:
          $t.dispatchShortcut(Hc(N), Et(N));
          break;
      }
    }
    function Et(N, ue = {}) {
      return {
        source: "keyboard",
        event: N,
        target: N.target,
        simulator: H,
        tileRenderer: f,
        tileLayersLength: r.length,
        args: ue
      };
    }
    function hn(N) {
      const ue = N.key;
      switch (ue === "Shift" && (I(he, false), Se()), ue === "Control" && (L = false), ue) {
        case "ArrowLeft":
          pe = false, _e("left");
          break;
        case "ArrowRight":
          Pe = false, _e("right");
          break;
        case "ArrowDown":
          Ue = false, _e("down");
          break;
        case "ArrowUp":
          ye = false, _e("up");
          break;
        case ",":
          se = false, Ve(ue);
          break;
        case ".":
          be = false, Ve(ue);
          break;
      }
    }
    function nn(N) {
      if (!f || !H) return;
      N.preventDefault(), N.stopPropagation();
      const Ye = 1 + (N.deltaY > 0 ? -ke : ke);
      f.zoomBy(Ye), H.render();
    }
    function or(N) {
      H && H.setTileSet(N);
    }
    function Bn(N) {
      !f || !H || (f.tileLayer = N, H.render());
    }
    function pn() {
      c && document.activeElement !== c && c.focus();
    }
    function m(N) {
      if (N.rotationRate) {
        const { alpha: ue, beta: Ye, gamma: it } = N.rotationRate;
        console.log(`TileView: handleDeviceMotion: event: ${N} alpha: ${ue} beta: ${Ye} gamma: ${it}`);
      }
    }
    Wr(() => {
      if (console.log("TileView.svelte: onMount"), typeof window < "u" && (window.addEventListener("devicemotion", m, false), c)) {
        const N = c;
        N.addEventListener("mouseenter", () => {
          N.focus();
        });
      }
    }), Rl(() => {
      if (console.log("TileView.svelte: onDestroy"), Ve(null), rt(), typeof window < "u") {
        if (window.removeEventListener("mousemove", ne), window.removeEventListener("mouseup", Je), window.removeEventListener("devicemotion", m), c) {
          const N = c;
          N.removeEventListener("wheel", nn), N.removeEventListener("mouseenter", () => {
            N.focus();
          });
        }
        window.removeEventListener("resize", mt);
      }
      y = false, v = false, f = null, Ae && (Ae.disconnect(), console.log("TileView.svelte: ResizeObserver disconnected."));
    });
    function mt() {
      requestAnimationFrame(Xn);
    }
    var Er = {
      initialize: Me,
      render: Se,
      shake: Jt,
      setRemoteCursors: Pn,
      drawsPointer: Tn,
      liftPointer: yn,
      drawsOverlays: ot,
      getView: Vt,
      setView: un,
      getMapViewport: fn,
      trackMouse: Tr,
      onmousedown: Xe,
      onmousemove: nt,
      onmouseup: He,
      onkeydown: yt,
      onkeyup: hn,
      onwheel: nn,
      setTileSet: or,
      setTileLayer: Bn,
      refocusCanvas: pn
    }, Rn = Fy();
    let Hr;
    return sn(Rn, (N) => c = N, () => c), de((N) => Hr = xt(Rn, "", Hr, N), [
      () => ({
        cursor: a(C) ? "none" : Xm(Dt.activeToolId, a(g), a(he))
      })
    ]), J("mousedown", Rn, Xe), J("mousemove", Rn, nt), J("mouseup", Rn, He), J("keydown", Rn, yt), J("keyup", Rn, hn), xn("mouseleave", Rn, () => {
      a(g) || (b = false, E = false, T = null, Dt.setHoverTile(null), Se());
    }), J("contextmenu", Rn, (N) => N.preventDefault()), V(t, Rn), _t(Er);
  }
  tn([
    "mousedown",
    "mousemove",
    "mouseup",
    "keydown",
    "keyup",
    "contextmenu"
  ]);
  const ul = "micropolis-tools-shown", dl = "micropolis-tools-width", Lr = 110, Sd = 360;
  function Ny() {
    var _a2;
    try {
      return ((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(ul)) !== "0";
    } catch {
      return true;
    }
  }
  function Uy() {
    var _a2;
    try {
      const t = Number((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(dl));
      return Number.isFinite(t) && t > 0 ? Math.max(Lr, Math.min(Sd, t)) : null;
    } catch {
      return null;
    }
  }
  const en = Rt({
    shown: Ny(),
    width: Uy()
  });
  function vi(t) {
    en.width = t === null ? null : Math.round(Math.max(Lr, Math.min(Sd, t)));
    try {
      en.width === null ? localStorage.removeItem(dl) : localStorage.setItem(dl, String(en.width));
    } catch {
    }
  }
  function to() {
    en.shown = !en.shown;
    try {
      en.shown ? localStorage.removeItem(ul) : localStorage.setItem(ul, "0");
    } catch {
    }
  }
  let xd = null;
  function tu(t) {
    xd = t;
  }
  function nu(t, e) {
    xd == null ? void 0 : xd(t, e);
  }
  var By = te('<span class="ghost svelte-1r4g0cb" aria-hidden="true"> </span>'), $y = te('<span class="afterimage svelte-1r4g0cb" data-part="afterimage"><!> <span class="now svelte-1r4g0cb"> </span></span>');
  function fl(t, e) {
    kt(e, true);
    let n = Mt(e, "ghosts", 19, () => []), r = Mt(e, "linger", 3, 240), i = X(Rt([])), o = X(0), c = null, u = 0;
    gt(() => {
      const k = e.value, x = n();
      if (c !== null && c !== k) {
        const b = performance.now(), E = [
          c,
          ...x
        ].filter((M) => M !== k), C = ur(() => a(i).filter((M) => b - M.at < r()));
        I(i, [
          ...C,
          ...E.map((M) => ({
            text: M,
            at: b,
            id: u++
          }))
        ], true);
      }
      c = k;
    }), gt(() => {
      if (!a(i).length) return;
      let k = requestAnimationFrame(function x(b) {
        I(o, b, true), a(i).some((E) => b - E.at < r()) ? k = requestAnimationFrame(x) : I(i, [], true);
      });
      return () => cancelAnimationFrame(k);
    });
    const h = (k) => Math.max(0, 1 - (a(o) - k.at) / r());
    var f = $y(), y = P(f);
    ut(y, 17, () => a(i), (k) => k.id, (k, x) => {
      var b = By();
      let E;
      var C = P(b, true);
      S(b), de((M) => {
        E = xt(b, "", E, M), ee(C, a(x).text);
      }, [
        () => ({
          "--fade": h(a(x))
        })
      ]), V(k, b);
    });
    var v = A(y, 2), g = P(v, true);
    S(v), S(f), de(() => ee(g, e.value)), V(t, f), _t();
  }
  var Wy = te('<span class="date svelte-12d2vi7" data-part="date"><!> <!></span>');
  function zy(t, e) {
    kt(e, true);
    let n = Mt(e, "monthNames", 3, Em), r = Mt(e, "linger", 3, 240), i = null;
    const o = le(() => {
      const y = {
        month: e.month,
        year: e.year
      }, v = i ? Am(i, y) : {
        months: [],
        years: []
      };
      return i = y, v;
    }), c = (y) => n()[(y % 12 + 12) % 12] ?? "";
    var u = Wy(), h = P(u);
    {
      let y = le(() => c(e.month)), v = le(() => a(o).months.map(c));
      fl(h, {
        get value() {
          return a(y);
        },
        get ghosts() {
          return a(v);
        },
        get linger() {
          return r();
        }
      });
    }
    var f = A(h, 2);
    {
      let y = le(() => String(e.year)), v = le(() => a(o).years.map(String));
      fl(f, {
        get value() {
          return a(y);
        },
        get ghosts() {
          return a(v);
        },
        get linger() {
          return r();
        }
      });
    }
    S(u), V(t, u), _t();
  }
  var Hy = te('<div class="gauge svelte-14mg002" role="meter"><div class="track svelte-14mg002"><div class="bar svelte-14mg002"></div> <div class="zero svelte-14mg002"></div></div> <span class="key svelte-14mg002"> </span></div>'), qy = te('<div data-panel-body="demand"></div>');
  function Td(t, e) {
    kt(e, true);
    let n = Mt(e, "compact", 3, false);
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
    var i = qy();
    let o;
    ut(i, 21, () => a(r), (c) => c.key, (c, u) => {
      var h = Hy();
      ve(h, "aria-valuemin", -100), ve(h, "aria-valuemax", 100);
      var f = P(h), y = P(f);
      let v;
      vn(2), S(f);
      var g = A(f, 2), k = P(g, true);
      S(g), S(h), de((x, b) => {
        ve(h, "aria-label", `${a(u).name ?? ""} demand`), ve(h, "aria-valuenow", x), v = xt(y, "", v, b), ee(k, a(u).key);
      }, [
        () => Math.round(a(u).value * 100),
        () => ({
          background: a(u).colour,
          height: `${Math.abs(a(u).value) * 50}%`,
          bottom: a(u).value >= 0 ? "50%" : `${50 - Math.abs(a(u).value) * 50}%`
        })
      ]), V(c, h);
    }), S(i), de(() => o = ct(i, 1, "demand svelte-14mg002", null, o, {
      compact: n()
    })), V(t, i), _t();
  }
  const So = Rt({
    open: false
  });
  function Ed() {
    So.open = !So.open;
  }
  const An = Rt({
    text: "",
    x: 0,
    y: 0,
    below: 0
  });
  function Yi() {
    An.text = "";
  }
  function gr(t, e) {
    let n = e;
    const r = () => {
      const i = t.getBoundingClientRect();
      An.text = n, An.x = i.left + i.width / 2, An.y = i.bottom + 6, An.below = i.top;
    };
    return t.addEventListener("pointerenter", r), t.addEventListener("pointerleave", Yi), t.addEventListener("pointerdown", Yi), {
      update(i) {
        n = i, An.text && r();
      },
      destroy() {
        t.removeEventListener("pointerenter", r), t.removeEventListener("pointerleave", Yi), t.removeEventListener("pointerdown", Yi), Yi();
      }
    };
  }
  const hl = [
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
  ], Vy = (t) => typeof t == "string" && hl.includes(t), Ad = "micropolis-stack", yi = 220, Yy = 640;
  function pl() {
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
  function Pd(t) {
    const e = pl();
    if (!t || typeof t != "object") return e;
    const n = t;
    if (n.format !== "micropolis-stack") return e;
    const r = /* @__PURE__ */ new Set(), i = [];
    for (const o of Array.isArray(n.entries) ? n.entries : []) {
      if (!o || !Vy(o.panel) || r.has(o.panel)) continue;
      r.add(o.panel);
      const c = typeof o.height == "number" ? Id(o.height) : void 0;
      i.push(c === void 0 ? {
        panel: o.panel,
        open: !!o.open
      } : {
        panel: o.panel,
        open: !!o.open,
        height: c
      });
    }
    return hl.forEach((o, c) => {
      if (r.has(o)) return;
      const u = hl.slice(0, c).reverse().find((f) => r.has(f)), h = u ? i.findIndex((f) => f.panel === u) + 1 : i.length;
      i.splice(h, 0, {
        panel: o,
        open: false
      }), r.add(o);
    }), {
      ...e,
      name: typeof n.name == "string" ? n.name : e.name,
      shown: typeof n.shown == "boolean" ? n.shown : e.shown,
      width: typeof n.width == "number" ? Md(n.width) : e.width,
      entries: i
    };
  }
  const Md = (t) => Math.round(Math.max(yi, Math.min(Yy, t))), Cd = 40, Rd = 2e3, Id = (t) => Math.round(Math.max(Cd, Math.min(Rd, t)));
  function jy() {
    var _a2;
    try {
      const t = (_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Ad);
      return t ? Pd(JSON.parse(t)) : pl();
    } catch {
      return pl();
    }
  }
  const dt = Rt(jy()), xo = Rt({
    panel: null,
    at: 0
  });
  function si() {
    var _a2;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem(Ad, JSON.stringify(dt));
    } catch {
    }
  }
  function zl(t) {
    return dt.entries.find((e) => e.panel === t);
  }
  function hs(t, e) {
    const n = zl(t);
    n && (n.open = e, si());
  }
  function Ta(t) {
    const e = zl(t);
    e && hs(t, !e.open);
  }
  function ml(t, e) {
    const n = dt.entries.findIndex((r) => r.panel === t);
    if (n < 0) return -1;
    for (let r = n + e; r >= 0 && r < dt.entries.length; r += e) if (dt.entries[r].open) return r;
    return -1;
  }
  function ru(t, e) {
    const n = dt.entries.findIndex((o) => o.panel === t), r = ml(t, e);
    if (n < 0 || r < 0) return;
    const [i] = dt.entries.splice(n, 1);
    dt.entries.splice(r, 0, i), si();
  }
  function Jr(t, e) {
    const n = zl(t);
    n && (e === null ? delete n.height : n.height = Id(e), si());
  }
  function iu(t, e) {
    const n = dt.entries.findIndex((i) => i.panel === t);
    if (n < 0) return;
    const [r] = dt.entries.splice(n, 1);
    e === "top" ? dt.entries.unshift(r) : dt.entries.push(r), si();
  }
  function no(t) {
    dt.shown = t, si();
  }
  function Hs(t) {
    dt.width = Md(t), si();
  }
  function Ii(t) {
    dt.shown = true, hs(t, true), xo.panel = t, xo.at = Date.now();
  }
  let gl = null;
  function su(t) {
    gl = t;
  }
  let Xr = null;
  const ou = () => JSON.stringify({
    shown: dt.shown,
    entries: dt.entries
  });
  function Gy(t, e) {
    if (Xr && Xr.key === t && Xr.after === ou()) {
      const o = Xr;
      if (Xr = null, !o.shown) no(false);
      else if (o.opened.length) for (const c of o.opened) hs(c, false);
      else gl == null ? void 0 : gl.set(o.scroll);
      return;
    }
    const n = dt.shown, r = (gl == null ? void 0 : gl.get()) ?? 0, i = e.filter((o) => {
      var _a2;
      return !((_a2 = dt.entries.find((c) => c.panel === o)) == null ? void 0 : _a2.open);
    });
    for (const o of e) Ii(o);
    Xr = {
      key: t,
      shown: n,
      opened: i,
      scroll: r,
      after: ou()
    };
  }
  function Xy() {
    Xr = null;
  }
  const Ky = () => JSON.stringify(dt, null, 2);
  function Jy(t) {
    const e = Pd(JSON.parse(t));
    Object.assign(dt, e), si();
  }
  const Ld = [
    "road",
    "police",
    "fire"
  ], Zy = {
    road: 0,
    police: 1,
    fire: 2
  }, Qy = {
    road: "Transportation",
    police: "Police",
    fire: "Fire"
  };
  let ni = null, _r = X(false), bs = X(0);
  function ws() {
    var _a2;
    return ((_a2 = K.attachedSimulator) == null ? void 0 : _a2.micropolis) ?? null;
  }
  function eb() {
    K.budgetRevision, K.totalFunds, K.cityTax;
    const t = ws(), e = (h) => {
      if (!t) return {
        percent: 1,
        requested: 0,
        granted: 0
      };
      const f = t[`${h}Percent`], y = Number(t[`${h}Fund`]);
      return {
        percent: f,
        requested: y,
        granted: Math.floor(y * f)
      };
    }, n = e("road"), r = e("police"), i = e("fire"), o = t ? Number(t.taxFund) : 0, c = t ? Number(t.totalFunds) : 0, u = o - n.granted - r.granted - i.granted;
    return {
      tax: (t == null ? void 0 : t.cityTax) ?? 0,
      road: n,
      police: r,
      fire: i,
      collected: o,
      cashFlow: u,
      previous: c - (a(_r) ? u : 0),
      current: c,
      auto: (t == null ? void 0 : t.autoBudget) ?? true,
      waiting: a(_r)
    };
  }
  function Hl(t) {
    ws() && (K.poke.setCityTax(Math.max(0, Math.min(20, Math.round(t)))), Ft(bs));
  }
  function Od(t, e) {
    const n = ws();
    n && (n.setFundingPercent(Zy[t], Math.max(0, Math.min(1, e))), Ft(bs));
  }
  function tb(t) {
    ws() && (K.poke.setAutoBudget(t), Ft(bs));
  }
  function nb() {
    const t = K.attachedSimulator;
    t && ni && !ni.wasPaused && t.setPaused(false), K.syncFromEngine();
  }
  function Fd() {
    a(_r) && (I(_r, false), K.clearBudgetModalRequest(), nb(), ni = null, Ft(bs));
  }
  function rb() {
    if (!(!a(_r) || !ni)) {
      Hl(ni.tax);
      for (const t of Ld) Od(t, ni.percents[t]);
      Fd();
    }
  }
  function ib() {
    const t = ws(), e = K.attachedSimulator;
    !t || !e || (a(_r) || (ni = {
      tax: t.cityTax,
      percents: {
        road: t.roadPercent,
        police: t.policePercent,
        fire: t.firePercent
      },
      wasPaused: e.paused
    }), I(_r, true), queueMicrotask(() => {
      a(_r) && (e.setPaused(true), K.syncFromEngine());
    }), Ft(bs));
  }
  function sb() {
    return K.registerBudgetWait(ib), () => K.registerBudgetWait(null);
  }
  function ob() {
    return a(_r);
  }
  var ab = te('<div class="scrub svelte-15fxgtu" role="group"><div class="scrub-head svelte-15fxgtu"><span> </span><span class="scrub-value svelte-15fxgtu"> </span></div> <input type="range" step="1" class="svelte-15fxgtu"/> <div class="scrub-ends svelte-15fxgtu"><span> </span><span> </span></div></div>'), lb = te('<div class="hud-feedback svelte-15fxgtu"> </div>'), cb = te('<div data-shake="" aria-live="polite"><div class="hud-row hud-row-primary svelte-15fxgtu"><button type="button" class="hot hud-funds svelte-15fxgtu"><!></button> <span class="hud-date svelte-15fxgtu"><button type="button" class="hot svelte-15fxgtu"><!></button> \xB7 <button type="button" class="hot svelte-15fxgtu"> </button></span></div> <div class="hud-row hud-meta svelte-15fxgtu"><button type="button" class="hot hud-rci svelte-15fxgtu"><!></button> <button type="button" class="hot hud-tax svelte-15fxgtu"> </button> <button type="button"> </button> <button type="button" class="hot hud-help svelte-15fxgtu" aria-label="Keys and help">?</button></div> <!> <!></div>');
  function ub(t, e) {
    kt(e, true);
    const n = le(() => K.totalFunds), r = le(() => `${K.cityMonth}/${K.cityYear} \xB7 ${K.cityName || "Micropolis"}`), i = le(() => K.simPaused ? "Paused" : Di(K.speedId).label), o = le(() => `Tax: ${K.cityTax}%`);
    let c = X(null), u = X(null), h = X(false);
    const f = (ne, D) => {
      const Z = D == null ? void 0 : D.getBoundingClientRect();
      return !!Z && ne.clientX >= Z.left && ne.clientX <= Z.right && ne.clientY >= Z.top && ne.clientY <= Z.bottom;
    };
    gt(() => {
      const ne = (D) => {
        I(h, f(D, a(c)) || a(g) !== null, true);
      };
      return addEventListener("pointermove", ne, {
        passive: true
      }), () => removeEventListener("pointermove", ne);
    });
    const y = (...ne) => Gy(`hud-${ne.join("+")}`, ne), v = 240;
    let g = X(null);
    const k = (ne) => ne === "tax" ? {
      min: 0,
      max: 20
    } : {
      min: 0,
      max: nr.length - 1
    }, x = (ne) => ne === "tax" ? K.cityTax : Math.max(0, nr.findIndex((D) => D.id === K.speedId));
    function b(ne, D) {
      if (ne === "tax") D !== K.cityTax && Hl(D);
      else {
        const Z = nr[D];
        Z && Z.id !== K.speedId && $t.dispatch(`sim.speed.${Z.id}`, {
          source: "panel"
        });
      }
    }
    const E = le(() => a(g) ? x(a(g).kind) : 0), C = le(() => {
      var _a2;
      return a(g) ? a(g).kind === "tax" ? `${a(E)}%` : ((_a2 = nr[a(E)]) == null ? void 0 : _a2.label) ?? "" : "";
    });
    function M(ne, D) {
      if (ne.button !== 0) return;
      ne.preventDefault();
      const Z = ne.currentTarget;
      Z.setPointerCapture(ne.pointerId);
      const { min: re, max: Fe } = k(D), Ce = x(D), Je = Z.getBoundingClientRect(), G = Math.max(4, Math.min(innerWidth - v - 4, ne.clientX - (Ce - re) / (Fe - re) * v));
      I(g, {
        kind: D,
        left: G,
        top: Je.bottom + 6,
        startX: ne.clientX,
        start: Ce,
        dragging: true,
        moved: false
      }, true);
    }
    function U(ne) {
      var _a2;
      if (!((_a2 = a(g)) == null ? void 0 : _a2.dragging)) return;
      const { min: D, max: Z } = k(a(g).kind);
      Math.abs(ne.clientX - a(g).startX) > 3 && (a(g).moved = true);
      const re = Math.max(D, Math.min(Z, Math.round(a(g).start + (ne.clientX - a(g).startX) / v * (Z - D))));
      b(a(g).kind, re);
    }
    function T() {
      if (!a(g)) return;
      const { kind: ne, moved: D } = a(g);
      I(g, null), D || y(ne === "tax" ? "budget" : "speed");
    }
    function L(ne) {
      var _a2;
      !a(g) || a(g).dragging || ((_a2 = ne.target) == null ? void 0 : _a2.closest(".scrub, .hud-tax, .hud-speed")) || I(g, null);
    }
    function O(ne) {
      if (!a(g)) return;
      if (ne.key === "Escape") {
        I(g, null);
        return;
      }
      const D = ne.key === "ArrowRight" || ne.key === "ArrowUp" ? 1 : ne.key === "ArrowLeft" || ne.key === "ArrowDown" ? -1 : 0;
      if (!D) return;
      ne.preventDefault(), ne.stopPropagation();
      const { min: Z, max: re } = k(a(g).kind);
      b(a(g).kind, Math.max(Z, Math.min(re, x(a(g).kind) + D)));
    }
    var z = cb();
    xn("pointerdown", $r, L), xn("keydown", $r, O, true);
    let W;
    var he = P(z), me = P(he), we = P(me);
    {
      let ne = le(() => `$${a(n).toLocaleString()}`);
      fl(we, {
        get value() {
          return a(ne);
        }
      });
    }
    S(me), mr(me, (ne, D) => gr == null ? void 0 : gr(ne, D), () => "Money: click to see the Budget; click again to put it away");
    var Q = A(me, 2), pe = P(Q), Pe = P(pe);
    zy(Pe, {
      get month() {
        return K.cityMonth;
      },
      get year() {
        return K.cityYear;
      }
    }), S(pe), mr(pe, (ne, D) => gr == null ? void 0 : gr(ne, D), () => "The date: click to see the Graphs; click again to put them away");
    var ye = A(pe, 2), Ue = P(ye, true);
    S(ye), mr(ye, (ne, D) => gr == null ? void 0 : gr(ne, D), () => "The city: click to see how it is doing, its Evaluation; click again to put it away"), S(Q), S(he);
    var se = A(he, 2), be = P(se), ke = P(be);
    Td(ke, {
      compact: true
    }), S(be), mr(be, (ne, D) => gr == null ? void 0 : gr(ne, D), () => "Demand for residential, commercial and industrial zones: click to see the Demand panel");
    var ie = A(be, 2), fe = P(ie, true);
    S(ie), mr(ie, (ne, D) => gr == null ? void 0 : gr(ne, D), () => "Tax: press and drag right for higher, left for lower. Click to see the Budget; click again to put it away");
    var q = A(ie, 2);
    let ge;
    var Le = P(q, true);
    S(q), mr(q, (ne, D) => gr == null ? void 0 : gr(ne, D), () => "Speed: press and drag right for faster, left for slower. Click to see the Speed panel; click again to put it away");
    var Ee = A(q, 2);
    sn(Ee, (ne) => I(u, ne), () => a(u)), mr(Ee, (ne, D) => gr == null ? void 0 : gr(ne, D), () => "Keys and help (or press ?)"), S(se);
    var H = A(se, 2);
    {
      var Ae = (ne) => {
        const D = le(() => k(a(g).kind));
        var Z = ab();
        let re;
        var Fe = P(Z), Ce = P(Fe), Je = P(Ce, true);
        S(Ce);
        var G = A(Ce), ce = P(G, true);
        S(G), S(Fe);
        var j = A(Fe, 2);
        Wt(j);
        var qe = A(j, 2), We = P(qe), ze = P(We, true);
        S(We);
        var et = A(We), rt = P(et, true);
        S(et), S(qe), S(Z), de(() => {
          ve(Z, "aria-label", a(g).kind === "tax" ? "Tax rate" : "Speed"), re = xt(Z, "", re, {
            left: `${a(g).left ?? ""}px`,
            top: `${a(g).top ?? ""}px`,
            width: "240px"
          }), ee(Je, a(g).kind === "tax" ? "Tax" : "Speed"), ee(ce, a(C)), ve(j, "min", a(D).min), ve(j, "max", a(D).max), $n(j, a(E)), ve(j, "aria-label", a(g).kind === "tax" ? "Tax rate" : "Speed"), ee(ze, a(g).kind === "tax" ? "lower" : "slower"), ee(rt, a(g).kind === "tax" ? "higher" : "faster");
        }), J("input", j, (Y) => a(g) && b(a(g).kind, Number(Y.currentTarget.value))), V(ne, Z);
      };
      Ie(H, (ne) => {
        a(g) && ne(Ae);
      });
    }
    var Re = A(H, 2);
    {
      var Qe = (ne) => {
        var D = lb(), Z = P(D, true);
        S(D), de(() => ee(Z, Dt.lastToolFeedback)), V(ne, D);
      };
      Ie(Re, (ne) => {
        Dt.lastToolFeedback && ne(Qe);
      });
    }
    S(z), sn(z, (ne) => I(c, ne), () => a(c)), de(() => {
      W = ct(z, 1, "game-hud svelte-15fxgtu", null, W, {
        "beside-toggle": !en.shown,
        "see-through": a(h)
      }), ve(Q, "title", a(r)), ee(Ue, K.cityName || "Micropolis"), ee(fe, a(o)), ge = ct(q, 1, "hot hud-speed svelte-15fxgtu", null, ge, {
        paused: K.simPaused
      }), ee(Le, a(i));
    }), J("click", me, () => y("budget")), J("click", pe, () => y("graph")), J("click", ye, () => y("evaluation")), J("click", be, () => y("demand")), J("pointerdown", ie, (ne) => M(ne, "tax")), J("pointermove", ie, U), J("pointerup", ie, T), xn("pointercancel", ie, T), J("pointerdown", q, (ne) => M(ne, "speed")), J("pointermove", q, U), J("pointerup", q, T), xn("pointercancel", q, T), J("click", Ee, function(...ne) {
      Ed == null ? void 0 : Ed.apply(this, ne);
    }), V(t, z), _t();
  }
  tn([
    "click",
    "pointerdown",
    "pointermove",
    "pointerup",
    "input"
  ]);
  const db = [
    {
      title: "Tools",
      rows: Fl.flatMap((t) => t.tools.filter((e) => e.shortcut).map((e) => ({
        keys: e.shortcut,
        action: ed(e)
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
  var fb = te('<div class="help-row svelte-11f9ikf"><dt class="svelte-11f9ikf"><kbd class="svelte-11f9ikf"> </kbd></dt> <dd class="svelte-11f9ikf"> </dd></div>'), hb = te('<section class="help-section svelte-11f9ikf"><h3 class="svelte-11f9ikf"> </h3> <dl class="help-list svelte-11f9ikf"></dl></section>'), pb = te('<div class="help-backdrop svelte-11f9ikf" role="presentation"></div> <div class="help-modal svelte-11f9ikf" role="dialog" aria-labelledby="help-title" aria-modal="true"><header class="help-header svelte-11f9ikf"><h2 id="help-title" class="svelte-11f9ikf">Keyboard shortcuts</h2> <button type="button" class="help-close svelte-11f9ikf" aria-label="Close help">\xD7</button></header> <div class="help-body svelte-11f9ikf"></div> <section class="help-section help-more svelte-11f9ikf"><h3 class="svelte-11f9ikf">Read more</h3> <ul class="svelte-11f9ikf"><li><a href="/guide.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Playing Micropolis</a>: this screen, its panels and keys</li> <li><a href="/manual/tutorial.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Tutorial</a>: build a city step by step</li> <li><a href="/manual/reference.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Reference</a>: every tool, window and menu</li> <li><a href="/manual/inside.html" target="_blank" rel="noopener" class="svelte-11f9ikf">Inside the simulator</a>: how the city works</li> <li><a href="/manual/index.html" target="_blank" rel="noopener" class="svelte-11f9ikf">The whole manual</a></li> <li><a href="/about.html" target="_blank" rel="noopener" class="svelte-11f9ikf">About Micropolis</a></li></ul></section> <p class="help-footer svelte-11f9ikf">Micropolis in WebAssembly \u2014 classic SimCity lineage, ported by Don Hopkins. <a href="https://github.com/SimHacker/MicropolisCore" target="_blank" rel="noopener noreferrer" class="svelte-11f9ikf">GitHub</a></p></div>', 1);
  function mb(t, e) {
    kt(e, true);
    const n = le(() => So.open);
    function r() {
      So.open = false;
    }
    const i = Ed;
    function o(f) {
      return f.key === "?" || f.key === "/" && f.shiftKey;
    }
    Wr(() => {
      const f = (y) => {
        if (o(y)) {
          y.preventDefault(), y.stopImmediatePropagation(), i();
          return;
        }
        if (a(n)) {
          if (y.key === "Escape") {
            y.preventDefault(), y.stopImmediatePropagation(), r();
            return;
          }
          y.stopImmediatePropagation();
        }
      };
      return window.addEventListener("keydown", f, true), () => window.removeEventListener("keydown", f, true);
    });
    var c = Un(), u = vt(c);
    {
      var h = (f) => {
        var y = pb(), v = vt(y), g = A(v, 2), k = P(g), x = A(P(k), 2);
        S(k);
        var b = A(k, 2);
        ut(b, 21, () => db, (E) => E.title, (E, C) => {
          var M = hb(), U = P(M), T = P(U, true);
          S(U);
          var L = A(U, 2);
          ut(L, 21, () => a(C).rows, (O) => O.keys + O.action, (O, z) => {
            var W = fb(), he = P(W), me = P(he), we = P(me, true);
            S(me), S(he);
            var Q = A(he, 2), pe = P(Q, true);
            S(Q), S(W), de(() => {
              ee(we, a(z).keys), ee(pe, a(z).action);
            }), V(O, W);
          }), S(L), S(M), de(() => ee(T, a(C).title)), V(E, M);
        }), S(b), vn(4), S(g), J("click", v, r), J("click", x, r), V(f, y);
      };
      Ie(u, (f) => {
        a(n) && f(h);
      });
    }
    V(t, c), _t();
  }
  tn([
    "click"
  ]);
  const Sn = "center", Nn = (t) => (t % 360 + 360) % 360, ql = (t, e) => Nn(Math.atan2(t, -e) * 180 / Math.PI), Dd = (t) => {
    const e = t * Math.PI / 180;
    return {
      x: Math.sin(e),
      y: -Math.cos(e)
    };
  }, Zr = (t, e) => {
    const n = Math.abs(Nn(t) - Nn(e));
    return n > 180 ? 360 - n : n;
  }, vl = 1e-9, Nd = (t, e) => t.subtend >= 360 || Zr(e, t.direction) <= t.subtend / 2 + vl, Ud = (t, e) => e.inner ?? t.center.radius, gb = (t, e, n) => n >= Ud(t, e) && (e.outer == null || n < e.outer);
  function vb(t, e, n) {
    const r = Math.hypot(e, n);
    if (r < t.center.radius) return t.center.target ? Sn : null;
    const i = ql(e, n);
    let o = null;
    for (const c of t.slices) c.enabled === false || !gb(t, c, r) || !Nd(c, i) || (!o || Zr(i, c.direction) < Zr(i, o.direction) - vl || Math.abs(Zr(i, c.direction) - Zr(i, o.direction)) <= vl && (c.ring ?? 0) < (o.ring ?? 0)) && (o = c);
    return (o == null ? void 0 : o.id) ?? null;
  }
  function au(t, e, n) {
    for (let r = t.length - 1; r >= 0; r--) {
      const i = t[r];
      if (e >= i.x && e < i.x + i.w && n >= i.y && n < i.y + i.h) return i.id;
    }
    return null;
  }
  function yl(t, e, n) {
    const r = t.slices.filter((c) => c.enabled !== false);
    if (!r.length) return null;
    const i = Math.min(...r.map((c) => c.ring ?? 0));
    let o = null;
    for (const c of r) (c.ring ?? 0) !== i || !Nd(c, e) || (!o || Zr(e, c.direction) < Zr(e, o.direction)) && (o = c);
    return (o == null ? void 0 : o.id) ?? null;
  }
  function lu(t, e, n) {
    const r = Ud(t, e), i = e.outer ?? n, o = (v) => +v.toFixed(3);
    if (e.subtend >= 360) {
      const v = (g) => `M ${o(g)} 0 A ${o(g)} ${o(g)} 0 1 1 ${o(-g)} 0 A ${o(g)} ${o(g)} 0 1 1 ${o(g)} 0 Z`;
      return r > 0 ? `${v(i)} ${v(r)}` : v(i);
    }
    const c = e.direction - e.subtend / 2, u = e.direction + e.subtend / 2, h = (v, g) => {
      const k = Dd(v);
      return `${o(k.x * g)} ${o(k.y * g)}`;
    }, f = e.subtend > 180 ? 1 : 0, y = r > 0 ? `L ${h(u, r)} A ${o(r)} ${o(r)} 0 ${f} 0 ${h(c, r)}` : "L 0 0";
    return `M ${h(c, i)} A ${o(i)} ${o(i)} 0 ${f} 1 ${h(u, i)} ${y} Z`;
  }
  function Bd(t) {
    const { count: e, first: n = 0, clockwise: r = true, gap: i = 0, inner: o, outer: c, ring: u } = t;
    if (!(e >= 1)) return [];
    const h = 360 / e, f = t.prefix ?? (u ? `r${u}s` : "s");
    return Array.from({
      length: e
    }, (y, v) => {
      var _a2;
      const g = {
        id: ((_a2 = t.ids) == null ? void 0 : _a2[v]) ?? `${f}${v}`,
        direction: Nn(n + (r ? 1 : -1) * v * h),
        subtend: Math.max(0, h - i)
      };
      return o !== void 0 && (g.inner = o), c !== void 0 && (g.outer = c), u !== void 0 && (g.ring = u), g;
    });
  }
  function yb(t, e = {}) {
    const n = [
      ...t
    ].map((o) => ({
      ...o,
      direction: Nn(o.direction)
    })).sort((o, c) => o.direction - c.direction), r = n.length, i = e.gap ?? 0;
    return n.map((o, c) => {
      const u = n[(c + r - 1) % r].direction, h = n[(c + 1) % r].direction, f = r === 1 ? 180 : Nn(o.direction - u) / 2, y = r === 1 ? 180 : Nn(h - o.direction) / 2, v = {
        id: o.id,
        direction: Nn(o.direction + (y - f) / 2),
        subtend: Math.max(0, f + y - i)
      };
      return e.inner !== void 0 && (v.inner = e.inner), e.outer !== void 0 && (v.outer = e.outer), e.ring !== void 0 && (v.ring = e.ring), v;
    });
  }
  const Ea = 10;
  function bb(t, e, n = false, r = {}) {
    const i = Nn(t), o = Dd(i), c = i <= Ea || i >= 360 - Ea, u = Math.abs(i - 180) <= Ea;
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
    const f = i < 180, y = Math.abs(i - 90) <= 22.5 || Math.abs(i - 270) <= 22.5, v = i < 90 || i > 270, g = r.justify === "away" ? y ? "middle" : v ? "bottom" : "top" : "first", k = r.flow === "away" ? f ? "right" : "left" : g === "bottom" ? "up" : "down";
    return {
      ...h,
      anchor: f ? "start" : "end",
      baseline: "middle",
      justify: g,
      flow: k
    };
  }
  function wb(t, e, n = {}) {
    if (!t.length) return Bd({
      ...n,
      count: e.length,
      ids: e
    });
    const r = [
      ...t
    ].map((x) => ({
      ...x,
      direction: Nn(x.direction)
    })).sort((x, b) => x.direction - b.direction), i = r.map((x, b) => {
      const E = r[(b + 1) % r.length], C = r.length === 1 ? 360 : Nn(E.direction - x.direction) || 360;
      return {
        from: x.direction,
        size: C,
        count: 0,
        share: 0
      };
    }), o = i.reduce((x, b) => x + b.size, 0);
    for (const x of i) x.share = e.length * x.size / o, x.count = Math.floor(x.share);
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
      direction: Nn(x.from + x.size * b / (x.count + 1)),
      pinned: false
    });
    u.sort((x, b) => x.direction - b.direction);
    const f = u.length;
    if (f === 1) return yb(u, n);
    const y = (x) => Nn(u[(x + 1) % f].direction - u[x].direction) || 360, v = u.map((x, b) => y(b) / 2), g = u.map((x, b) => y((b + f - 1) % f) / 2);
    u.forEach((x, b) => {
      if (!x.pinned) return;
      const E = Math.min(g[b], v[b]);
      g[b] = v[b] = E, v[(b + f - 1) % f] = y((b + f - 1) % f) - E, g[(b + 1) % f] = y(b) - E;
    });
    const k = n.gap ?? 0;
    return u.map((x, b) => {
      const E = x.direction - g[b], C = x.direction + v[b], M = {
        id: x.id,
        direction: Nn((E + C) / 2),
        subtend: Math.max(0, C - E - k)
      };
      return n.inner !== void 0 && (M.inner = n.inner), n.outer !== void 0 && (M.outer = n.outer), n.ring !== void 0 && (M.ring = n.ring), M;
    });
  }
  const kb = 12;
  function ri(t, e = []) {
    const n = t.count ?? e.length, r = t.evenify === false ? 0 : t.evenify === true || t.evenify === void 0 ? kb : t.evenify, i = n % 2 === 1 && n + 1 <= r ? n + 1 : n, o = Bd({
      ...t,
      count: i
    }), c = {};
    return o.forEach((u, h) => {
      const f = e[h];
      f && (c[u.id] = f);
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
  const cu = (t) => !!t && t.kind !== "linear";
  function On(t, e) {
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
  const rs = "back";
  function _b(t, e, n = "Back") {
    if (t.keepShape) return t;
    const r = t.shape.slices.map((u) => t.items[u.id]).filter((u) => !!u), i = r.map((u, h) => `i${h}`), o = wb([
      {
        id: rs,
        direction: e + 180
      }
    ], i), c = {
      [rs]: {
        label: n,
        action: rs
      }
    };
    return r.forEach((u, h) => c[i[h]] = u), {
      ...t,
      shape: {
        ...t.shape,
        slices: o
      },
      items: c
    };
  }
  const uu = {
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
  function du(t) {
    return t ? Object.keys(uu).filter((e) => t[e]).map((e) => `${uu[e]}:${t[e]}`).join(";") : "";
  }
  const Sb = {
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
  class xb {
    constructor(e, n = {}) {
      this.pie = e, this.phase = "closed", this.current = null, this.targets = [], this.x = 0, this.y = 0, this.movedAt = 0, this.furthest = 0, this.sx = 0, this.sy = 0, this.visible = false, this.restX = 0, this.restY = 0, this.nudged = 0, this.policy = {
        ...Sb,
        ...n
      };
    }
    get open() {
      return this.phase !== "closed";
    }
    get pulled() {
      var _a2, _b2;
      const e = this.current;
      if (e === null || e === Sn) return 0;
      const n = (_a2 = On(this.pie, e)) == null ? void 0 : _a2.pull;
      if (!n) return 1;
      const i = (((_b2 = this.pie.shape.slices.find((y) => y.id === e.split(".")[0])) == null ? void 0 : _b2.direction) ?? 0) * Math.PI / 180, o = (y, v) => y * Math.sin(i) - v * Math.cos(i), c = n.most ?? 1 / 0, [u, h] = [
        this.pullFrom(e),
        this.pie.shape.center.radius
      ], f = this.visible && Math.hypot(this.x, this.y) >= h ? o(this.x, this.y) - u : 0;
      return n.smooth ? Math.min(c, Math.max(0, 1 + f / (f > 0 ? n.step : Math.max(1, u - h)) + this.nudged / 10)) : Math.min(c, Math.max(1, 1 + Math.max(0, Math.floor(f / n.step)) + this.nudged));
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
      this.phase = "pressed", this.movedAt = e, this.visible = false, this.nudged = 0, this.x = this.y = this.sx = this.sy = this.furthest = this.restX = this.restY = 0, this.current = this.pie.shape.center.target && !this.pie.linear ? Sn : null, this.pie.linear && (this.visible = true), this.clock(e);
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
      this.current = yl(this.pie.shape, e) ?? this.current, this.current !== r && (this.nudged = 0), this.visible = true, this.clock(n);
    }
    choices() {
      var _a2, _b2;
      const e = this.pie.shape.center.target ? [
        Sn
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
      if (this.pie.linear) return au(this.targets, this.x, this.y);
      const e = this.pie.shape, n = () => Math.hypot(this.sx, this.sy) >= this.policy.minMotion ? yl(e, ql(this.sx, this.sy)) : this.current;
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
      return au(this.targets, this.x, this.y) ?? vb(this.pie.shape, this.x, this.y);
    }
    choosable(e) {
      if (e === null) return false;
      if (e === Sn) return !!this.pie.shape.center.target;
      const n = On(this.pie, e);
      return n && n.list && !n.label ? false : n ? !n.disabled && (!(n.readout || n.info) || !!n.submenu) : this.policy.chooseEmpty;
    }
    release(e) {
      if (this.clock(e), this.phase === "closed") return null;
      if (this.phase === "pressed" && this.furthest <= this.policy.clickRadius && (this.current !== Sn || !this.policy.clickChoosesCenter) && this.policy.stayOpenOnClick) return this.phase = "clicked", this.visible = true, null;
      const r = this.current;
      return this.readable(r) ? this.stayToRead(r) : (this.close(), this.choosable(r) ? {
        chosen: r
      } : {
        cancelled: true
      });
    }
    readable(e) {
      if (e === null || e === Sn) return false;
      const n = On(this.pie, e);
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
  var Tb = te('<span class="state svelte-aa7qmt" aria-hidden="true"> </span>'), Eb = te('<span class="mark svelte-aa7qmt" aria-hidden="true"> </span>'), Ab = te('<span tabindex="-1"><!> <!></span>'), Pb = ir('<circle class="shadow svelte-aa7qmt"></circle>'), Mb = ir("<path></path>"), Cb = ir('<path class="lit svelte-aa7qmt"></path>'), Rb = ir('<line class="edge svelte-aa7qmt"></line>'), Ib = ir("<line></line>"), Lb = ir('<line class="notch passed svelte-aa7qmt"></line>'), Ob = te("<div><!> <!></div>"), Fb = te('<span class="title svelte-aa7qmt"> </span>'), Db = te("<span> </span>"), Nb = te('<div role="menu"><svg width="2" height="2" viewBox="-1 -1 2 2" overflow="visible" aria-hidden="true" class="svelte-aa7qmt"><defs><radialGradient gradientUnits="userSpaceOnUse" cx="0" cy="0"><stop offset="0"></stop><stop></stop><stop></stop><stop offset="1" stop-opacity="0"></stop></radialGradient></defs><!><!><!><!><!><!><circle></circle></svg> <!> <!> <!> <span class="spoken svelte-aa7qmt" aria-live="assertive"> </span> <span class="spoken svelte-aa7qmt" aria-live="polite"> </span></div>'), Ub = ir('<svg class="virtual-pointer svelte-aa7qmt" width="13" height="20" viewBox="0 0 13 20" aria-hidden="true"><path d="M1 1 L1 16 L5 12 L8 19 L10 18 L7 11 L12 11 Z" fill="#000" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"></path></svg>'), Bb = te("<!>  <!>", 1);
  function To(t, e) {
    kt(e, true);
    const n = ($, ae = sa, Be = sa, Xe = sa) => {
      const nt = le(() => ae().radio ? "menuitemradio" : ae().checked !== void 0 ? "menuitemcheckbox" : "menuitem");
      var He = Ab(), yt = P(He);
      {
        var Et = (pn) => {
          var m = Tb(), mt = P(m, true);
          S(m), de(() => ee(mt, ae().radio ? ae().checked ? "\u25C9" : "\u25CB" : ae().checked ? "\u2611" : "\u2610")), V(pn, m);
        };
        Ie(yt, (pn) => {
          a(nt) !== "menuitem" && pn(Et);
        });
      }
      var hn = A(yt, 1, true), nn = A(hn);
      {
        var or = (pn) => {
          var m = Eb(), mt = P(m, true);
          S(m), de((Er) => ee(mt, Er), [
            () => E(ae())
          ]), V(pn, m);
        }, Bn = le(() => E(ae()));
        Ie(nn, (pn) => {
          a(Bn) && pn(or);
        });
      }
      S(He), de((pn, m) => {
        ct(He, 1, Cr([
          "label",
          {
            entry: Xe(),
            current: a(L) === Be(),
            off: ae().disabled,
            readout: ae().readout,
            info: ae().info || ae().readout,
            wrap: ae().wrap
          }
        ]), "svelte-aa7qmt"), ve(He, "role", a(nt)), ve(He, "aria-checked", a(nt) === "menuitem" ? void 0 : !!ae().checked), xt(He, pn), ve(He, "aria-disabled", ae().disabled || void 0), ve(He, "aria-haspopup", ae().submenu ? "menu" : void 0), ve(He, "aria-roledescription", ae().info || ae().readout ? "information" : void 0), ve(He, "title", ae().about), ve(He, "data-target", Be()), ee(hn, m);
      }, [
        () => du(ae().colors),
        () => Kt(ae(), Be())
      ]), J("click", He, () => Pn(Be())), V($, He);
    }, r = {
      pie: "\u{1F967}",
      menu: "\u2630",
      command: ""
    };
    let i = Mt(e, "pressed", 3, true), o = Mt(e, "pinned", 3, false), c = Mt(e, "policy", 19, () => ({})), u = Mt(e, "shadow", 19, () => ({})), h = Mt(e, "lock", 3, false), f = Mt(e, "backSlice", 3, false), y = Mt(e, "title", 3, true), v = Mt(e, "describe", 3, true), g = Mt(e, "edgeSlide", 3, false), k = Mt(e, "marks", 3, r), x = Mt(e, "layout", 19, () => ({})), b = null;
    const E = ($) => {
      if (!k()) return "";
      const ae = {
        ...r,
        ...k()
      };
      return $.submenu ? cu($.submenu) ? ae.pie : ae.menu : $.info || $.readout || $.disabled ? "" : ae.command;
    };
    let C = X(Rt([]));
    const M = le(() => a(C).length ? a(C)[a(C).length - 1].pie : e.pie), U = le(() => a(C).length ? a(C)[a(C).length - 1].at : e.at);
    let T = {
      x: 0,
      y: 0
    }, L = X(null), O = X(false), z = X(0), W = X(0), he = 0, me = X(void 0);
    const we = le(() => {
      var _a2;
      return ((_a2 = a(M).labels) == null ? void 0 : _a2.radius) ?? 60;
    }), Q = le(() => e.radius ?? a(we) + 44), pe = le(() => a(M).shape.center.radius), Pe = le(() => e.edge ?? a(pe) + Math.max(12, (a(we) - a(pe)) * 0.55)), ye = le(() => u().radius ?? a(we) + 64), Ue = le(() => a(ye) + 96), se = le(() => u().opacity ?? 0.72), be = le(() => a(se) * 0.55), ke = le(() => a(M).linear ? 4 : 10), ie = le(() => !!a(M).linear), fe = 96;
    let q = X(Rt({
      top: -(a(we) + 24),
      bottom: a(we) + 24
    }));
    const ge = ($, ae) => {
      const Be = $ * Math.PI / 180;
      return {
        x: +(Math.sin(Be) * ae).toFixed(3),
        y: +(-Math.cos(Be) * ae).toFixed(3)
      };
    }, Le = le(() => a(M).shape.slices.length < 2 ? [] : a(M).shape.slices.map(($) => $.direction - $.subtend / 2)), Ee = le(() => a(L) && a(L) !== Sn ? a(M).shape.slices.find(($) => ($.id === a(L) || a(L).startsWith(`${$.id}.`)) && !!a(M).items[$.id]) : void 0), H = `pie-shadow-${Math.random().toString(36).slice(2, 9)}`, Ae = {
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
    let Re = null;
    function Qe($, ae) {
      Re && Re.item !== $ && ne(), !(!($ == null ? void 0 : $.preview) || $.disabled || (Re == null ? void 0 : Re.n) === ae) && (Re = {
        item: $,
        n: ae
      }, $.preview(ae));
    }
    function ne() {
      var _a2, _b2;
      const $ = Re;
      Re = null, (_b2 = $ == null ? void 0 : (_a2 = $.item).preview) == null ? void 0 : _b2.call(_a2, null);
    }
    function D() {
      var _a2;
      if (b) {
        if (I(z, b.pulled, true), b.open) {
          const $ = b.current && b.current !== Sn ? On(a(M), b.current) : void 0;
          ($ == null ? void 0 : $.pull) && I(W, b.pullFrom(b.current), true), Qe($, a(z));
        }
        b.current !== a(L) && (I(L, b.current, true), (_a2 = e.onhighlight) == null ? void 0 : _a2.call(e, a(L), a(L) ? On(a(M), a(L)) : void 0)), I(O, o() || b.visible, true);
      }
    }
    function Z($, ae = false) {
      var _a2, _b2;
      if (D(), !!$) {
        if ("read" in $) {
          Oe($.read);
          return;
        }
        if ("cancelled" in $ && !ae && a(C).length && ($ = {
          chosen: rs
        }), "chosen" in $) {
          const Be = $.chosen, Xe = Be === Sn ? void 0 : On(a(M), Be);
          if ((Xe == null ? void 0 : Xe.preview) && ((Re == null ? void 0 : Re.item) !== Xe && Qe(Xe, 1), Re = null), Be === rs && a(C).length) {
            I(C, a(C).slice(0, -1).map((nt, He, yt) => He === yt.length - 1 ? {
              ...nt,
              at: {
                ...T
              }
            } : nt), true), a(C).length || I(re, {
              ...T
            }, true), qt(false);
            return;
          }
          if (Xe && cu(Xe.submenu)) {
            const nt = a(M).shape.slices.find((He) => He.id === Be.split(".")[0]);
            I(C, [
              ...a(C),
              {
                pie: f() ? _b(Xe.submenu, (nt == null ? void 0 : nt.direction) ?? 0) : Xe.submenu,
                at: {
                  ...T
                }
              }
            ], true), qt(false);
            return;
          }
          ht(), I(C, [], true), ze(), (_a2 = e.onchoose) == null ? void 0 : _a2.call(e, Be, Xe);
          return;
        }
        ht(), I(C, [], true), ze(), (_b2 = e.oncancel) == null ? void 0 : _b2.call(e);
      }
    }
    let re = X(null);
    const Fe = le(() => a(re) ?? e.at);
    let Ce = X(Rt({
      x: 0,
      y: 0
    }));
    const Je = le(() => {
      const $ = (a(C).length ? a(U) : a(Fe)) ?? e.at;
      return $ ? {
        x: $.x + a(Ce).x,
        y: $.y + a(Ce).y
      } : null;
    });
    let G = X(null), ce = false, j = false;
    const qe = () => typeof document < "u" && !!document.pointerLockElement;
    function We() {
      var _a2, _b2;
      if (qe() || typeof document > "u") return;
      const $ = document.documentElement;
      try {
        const ae = (_a2 = $.requestPointerLock) == null ? void 0 : _a2.call($);
        j = true, (_b2 = ae == null ? void 0 : ae.catch) == null ? void 0 : _b2.call(ae, () => j = false);
      } catch {
        j = false;
      }
    }
    function ze() {
      j && (j = false, typeof document < "u" && document.pointerLockElement === document.documentElement && document.exitPointerLock());
    }
    function et() {
      const $ = a(Je);
      b && $ && qe() && I(G, {
        x: $.x + b.x,
        y: $.y + b.y
      }, true);
    }
    gt(() => (a(Je), ur(et), document.addEventListener("pointerlockchange", et), () => document.removeEventListener("pointerlockchange", et)));
    function rt($) {
      T = {
        x: $.clientX,
        y: $.clientY
      };
      const ae = a(Je);
      if ($.clientX, $.clientY, !b || !ae) return;
      const Be = !!document.pointerLockElement;
      Be ? b.motion($.movementX, $.movementY, $.timeStamp) : b.pointer($.clientX - ae.x, $.clientY - ae.y, $.timeStamp), I(G, Be ? {
        x: ae.x + b.x,
        y: ae.y + b.y
      } : null, true), D();
    }
    function Y($) {
      !b || o() || ($.preventDefault(), $.stopPropagation());
    }
    function _e() {
      const $ = (Xe) => {
        Xe.preventDefault(), Xe.stopPropagation(), ae();
      }, ae = () => {
        window.removeEventListener("click", $, true), clearTimeout(Be);
      };
      window.addEventListener("click", $, true);
      const Be = setTimeout(ae, 400);
    }
    function $e($) {
      !b || o() || ($.preventDefault(), $.stopPropagation(), b.press($.timeStamp), D());
    }
    function Ve($) {
      !b || o() || ($.preventDefault(), $.stopPropagation(), ce = false, qe() || I(G, null), Z(b.release($.timeStamp)), b || _e());
    }
    const at = /* @__PURE__ */ new Set(), ft = {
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
    function Me($) {
      at.delete($.key);
    }
    function Se($) {
      var _a2, _b2;
      if (!b) return;
      if ($.key === "Escape") {
        $.preventDefault(), Z(b.cancel(), true);
        return;
      }
      if (ft[$.key] && a(ie)) {
        $.preventDefault(), $.stopPropagation(), b.step($.key === "ArrowDown" || $.key === "ArrowRight" ? 1 : -1, $.timeStamp), D();
        return;
      }
      if (ft[$.key]) {
        $.preventDefault(), $.stopPropagation(), at.add($.key);
        let Xe = 0, nt = 0;
        for (const He of at) Xe += ft[He][0], nt += ft[He][1];
        (Xe || nt) && b.aim(ql(Xe, nt), $.timeStamp), D();
        return;
      }
      if ($.key === "Tab") {
        $.preventDefault(), $.stopPropagation(), b.step($.shiftKey ? -1 : 1, $.timeStamp), D();
        return;
      }
      if ($.key === "Enter" || $.key === " ") {
        $.preventDefault(), $.stopPropagation(), Z(b.choose($.timeStamp), true);
        return;
      }
      if (($.key === "+" || $.key === "=" || $.key === "-") && a(L) && ((_a2 = On(a(M), a(L))) == null ? void 0 : _a2.pull)) {
        $.preventDefault(), $.stopPropagation(), b.nudge($.key === "-" ? -1 : 1), D();
        return;
      }
      const ae = Ae[$.code];
      if (ae === void 0) return;
      $.preventDefault();
      const Be = ae === "center" ? a(M).shape.center.target ? Sn : null : yl(a(M).shape, ae);
      Be && (Be === Sn || a(M).items[Be] && !((_b2 = a(M).items[Be]) == null ? void 0 : _b2.disabled)) && Z({
        chosen: Be
      });
    }
    function lt() {
      b && (b.tick(performance.now()), D(), a(O) || (he = requestAnimationFrame(lt)));
    }
    function qt($ = i()) {
      if (ht(), !e.at) return;
      I(Ce, {
        x: 0,
        y: 0
      }, true), I(G, null), a(C).length || a(re) ? {
        ...T
      } : {
        ...e.at
      }, b = new xb(a(M), c());
      const ae = performance.now();
      ce = $ && !o(), ce && !a(C).length && !a(re) && ({
        ...e.at
      }, h() && We()), $ && !o() ? b.press(ae) : b.openClicked(ae), D(), et(), window.addEventListener("pointermove", rt, true), window.addEventListener("pointerdown", $e, true), window.addEventListener("pointerup", Ve, true), window.addEventListener("keydown", Se, true), window.addEventListener("keyup", Me, true);
      for (const Be of [
        "mousedown",
        "mouseup",
        "click",
        "auxclick",
        "contextmenu"
      ]) window.addEventListener(Be, Y, true);
      a(O) || (he = requestAnimationFrame(lt));
    }
    function ht() {
      if (ne(), b = null, I(L, null), I(z, 0), I(O, false), !(typeof window > "u")) {
        cancelAnimationFrame(he), window.removeEventListener("pointermove", rt, true), window.removeEventListener("pointerdown", $e, true), window.removeEventListener("pointerup", Ve, true), window.removeEventListener("keydown", Se, true), window.removeEventListener("keyup", Me, true);
        for (const $ of [
          "mousedown",
          "mouseup",
          "click",
          "auxclick",
          "contextmenu"
        ]) window.removeEventListener($, Y, true);
        at.clear();
      }
    }
    gt(() => (e.at, e.pie, o(), ur(() => {
      I(C, [], true), I(re, null), qt();
    }), () => ur(ht))), Rl(() => {
      ht(), ze();
    }), gt(() => {
      if (!a(O) || !a(me) || !e.at) return;
      const $ = a(me), ae = a(Je) ?? e.at, Be = requestAnimationFrame(() => {
        var _a2;
        if (!b) return;
        const Xe = [
          ...$.querySelectorAll(".group")
        ].map((nt) => nt.getBoundingClientRect());
        if (Xe.length) {
          const nt = a(ie) ? -1 / 0 : a(Pe), He = Math.round(Math.min(-nt, ...Xe.map((Et) => Et.top - ae.y))), yt = Math.round(Math.max(nt, ...Xe.map((Et) => Et.bottom - ae.y)));
          (He !== a(q).top || yt !== a(q).bottom) && I(q, {
            top: He,
            bottom: yt
          }, true);
        }
        if (Xe.length && !a(Ce).x && !a(Ce).y && !jt && typeof innerWidth == "number") {
          const He = (_a2 = $.querySelector(".title")) == null ? void 0 : _a2.getBoundingClientRect(), Et = v() && (!!a(M).note || Object.values(a(M).items).some((mt) => mt == null ? void 0 : mt.about)) ? [
            ...Xe,
            {
              left: ae.x,
              right: ae.x,
              top: ae.y + a(q).bottom + a(ke),
              bottom: ae.y + a(q).bottom + a(ke) + fe
            }
          ] : [
            ...Xe
          ];
          He && Et.push({
            left: ae.x - He.width / 2,
            right: ae.x + He.width / 2,
            top: ae.y + a(q).top - a(ke) - He.height,
            bottom: ae.y + a(q).top - a(ke)
          });
          const hn = Math.min(...Et.map((mt) => mt.left)), nn = Math.max(...Et.map((mt) => mt.right)), or = Math.min(...Et.map((mt) => mt.top)), Bn = Math.max(...Et.map((mt) => mt.bottom)), pn = hn < 4 ? 4 - hn : nn > innerWidth - 4 ? innerWidth - 4 - nn : 0, m = or < 4 ? 4 - or : Bn > innerHeight - 4 ? innerHeight - 4 - Bn : 0;
          if (pn || m) {
            const mt = {
              x: Math.round(pn),
              y: Math.round(m)
            };
            g() ? Jt(mt) : I(Ce, mt, true);
            return;
          }
        }
        b.targets = [
          ...$.querySelectorAll("[data-target]")
        ].map((nt) => {
          const He = nt.getBoundingClientRect();
          return {
            id: nt.dataset.target ?? "",
            x: He.left - ae.x,
            y: He.top - ae.y,
            w: He.width,
            h: He.height
          };
        });
      });
      return () => cancelAnimationFrame(Be);
    });
    let jt = false;
    function Jt($) {
      jt = true;
      const ae = performance.now(), Be = 180, Xe = (nt) => {
        const He = Math.min(1, (nt - ae) / Be), yt = 1 - (1 - He) ** 3;
        I(Ce, {
          x: Math.round($.x * yt),
          y: Math.round($.y * yt)
        }, true);
        const Et = a(Je);
        b && Et && qe() && I(G, {
          x: Et.x + b.x,
          y: Et.y + b.y
        }, true), He < 1 && b ? requestAnimationFrame(Xe) : jt = false;
      };
      requestAnimationFrame(Xe);
    }
    const Kt = ($, ae) => {
      var _a2;
      return ((_a2 = $ == null ? void 0 : $.pull) == null ? void 0 : _a2.text) && a(L) === ae && a(z) ? $.pull.text(a(z)) : $ == null ? void 0 : $.label;
    }, tt = le(() => {
      const $ = a(L) && a(L) !== Sn ? On(a(M), a(L)) : void 0, ae = ($ == null ? void 0 : $.pull) && a(M).shape.slices.find((nt) => {
        var _a2;
        return nt.id === ((_a2 = a(L)) == null ? void 0 : _a2.split(".")[0]);
      });
      if (!($ == null ? void 0 : $.pull) || !ae) return [];
      const { step: Be, most: Xe = 1 / 0 } = $.pull;
      return Array.from({
        length: Math.max(0, Math.min(Xe, Math.floor(a(z)) + Math.ceil(120 / Be), 400) - 1)
      }, (nt, He) => {
        const yt = ge(ae.direction, a(W) + (He + 1) * Be), [Et, hn] = [
          ge(ae.direction + 90, 1).x,
          ge(ae.direction + 90, 1).y
        ], nn = (He + 2) % 10 && Be < 10 ? 4 : 9;
        return {
          x1: yt.x - Et * nn,
          y1: yt.y - hn * nn,
          x2: yt.x + Et * nn,
          y2: yt.y + hn * nn,
          passed: He + 2 <= a(z)
        };
      });
    }), Gt = le(() => {
      var _a2;
      const $ = a(L) && a(L) !== Sn ? On(a(M), a(L)) : void 0, ae = ((_a2 = $ == null ? void 0 : $.pull) == null ? void 0 : _a2.smooth) && a(M).shape.slices.find((Be) => {
        var _a3;
        return Be.id === ((_a3 = a(L)) == null ? void 0 : _a3.split(".")[0]);
      });
      return !($ == null ? void 0 : $.pull) || !ae ? null : {
        a: ge(ae.direction, a(pe)),
        b: ge(ae.direction, a(z) <= 1 ? a(pe) + (a(W) - a(pe)) * a(z) : a(W) + (a(z) - 1) * $.pull.step)
      };
    });
    let ln = X(null), dn = X(0);
    gt(() => {
      a(Zt), a(Je), a(Ce);
      const $ = a(ln);
      if (!$ || typeof innerWidth != "number") return;
      const ae = requestAnimationFrame(() => {
        const Be = $.getBoundingClientRect(), Xe = 4, nt = Be.left - a(dn), He = Be.right - a(dn);
        I(dn, nt < Xe ? Xe - nt : He > innerWidth - Xe ? innerWidth - Xe - He : 0, true);
      });
      return () => cancelAnimationFrame(ae);
    });
    const cn = le(() => {
      var _a2;
      return a(L) && a(L) !== Sn ? ((_a2 = On(a(M), a(L))) == null ? void 0 : _a2.about) ?? "" : "";
    }), Zt = le(() => a(cn) || (a(L) ? "" : a(M).note ?? ""));
    function Pn($) {
      var _a2;
      const ae = On(a(M), $);
      !o() || !ae || ae.disabled || ((ae.info || ae.readout) && !ae.submenu ? Oe($) : (_a2 = e.onchoose) == null ? void 0 : _a2.call(e, $, ae));
    }
    function Tn($) {
      const ae = {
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
      }[$.anchor], Be = {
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
      }[$.justify], nt = $.flow === "up" || $.flow === "down" ? {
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
        translate: `${ae[0]} ${Be[0]}`,
        origin: `${ae[1]} ${Be[1]}`,
        align: nt
      };
    }
    const Gn = ($) => ($ ?? "").replace(/\s*\n\s*/g, " "), yn = ($) => $ ? $.submenu ? ", submenu" : $.info || $.readout ? ", information" : $.disabled ? ", unavailable" : $.radio || $.checked !== void 0 ? $.checked ? ", checked" : ", not checked" : "" : "";
    let ot = X("");
    function Oe($) {
      var _a2;
      const ae = On(a(M), $), Be = [
        Gn(ae == null ? void 0 : ae.label),
        ae == null ? void 0 : ae.about
      ].filter(Boolean).join(". ");
      I(ot, a(ot) === Be ? `${Be} ` : Be, true), (_a2 = e.onread) == null ? void 0 : _a2.call(e, $, ae);
    }
    var Vt = Bb(), un = vt(Vt);
    {
      var fn = ($) => {
        const ae = le(() => a(Je) ?? e.at);
        var Be = Nb();
        let Xe;
        var nt = P(Be), He = P(nt), yt = P(He), Et = P(yt);
        xt(Et, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var hn = A(Et);
        xt(hn, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var nn = A(hn);
        xt(nn, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var or = A(nn);
        xt(or, "", {}, {
          "stop-color": "var(--pie-shadow)"
        }), S(yt), S(He);
        var Bn = A(He);
        {
          var pn = (Ze) => {
            var je = Pb();
            de(() => {
              ve(je, "r", a(Ue)), ve(je, "fill", `url(#${H})`);
            }), V(Ze, je);
          };
          Ie(Bn, (Ze) => {
            a(ie) || Ze(pn);
          });
        }
        var m = A(Bn);
        {
          var mt = (Ze) => {
            var je = Un(), St = vt(je);
            ut(St, 17, () => a(M).shape.slices, (kn) => kn.id, (kn, bn) => {
              const oi = le(() => a(M).items[a(bn).id]);
              var zn = Mb();
              de((Kn) => {
                var _a2;
                ve(zn, "d", Kn), ve(zn, "data-slot", a(bn).id), ct(zn, 0, Cr([
                  "hit",
                  {
                    off: !a(oi) || a(bn).enabled === false || ((_a2 = a(oi)) == null ? void 0 : _a2.disabled)
                  }
                ]), "svelte-aa7qmt");
              }, [
                () => lu(a(M).shape, a(bn), a(Q))
              ]), J("click", zn, () => Pn(a(bn).id)), V(kn, zn);
            }), V(Ze, je);
          };
          Ie(m, (Ze) => {
            o() && !a(ie) && Ze(mt);
          });
        }
        var Er = A(m);
        {
          var Rn = (Ze) => {
            var je = Cb();
            de((St) => ve(je, "d", St), [
              () => lu(a(M).shape, a(Ee), a(Pe))
            ]), V(Ze, je);
          };
          Ie(Er, (Ze) => {
            a(Ee) && !a(ie) && Ze(Rn);
          });
        }
        var Hr = A(Er);
        ut(Hr, 17, () => a(ie) ? [] : a(Le), Js, (Ze, je) => {
          const St = le(() => ge(a(je), a(pe))), kn = le(() => ge(a(je), a(Pe)));
          var bn = Rb();
          de(() => {
            ve(bn, "x1", a(St).x), ve(bn, "y1", a(St).y), ve(bn, "x2", a(kn).x), ve(bn, "y2", a(kn).y);
          }), V(Ze, bn);
        });
        var N = A(Hr);
        ut(N, 17, () => a(tt), Js, (Ze, je) => {
          var St = Ib();
          de(() => {
            ve(St, "x1", a(je).x1), ve(St, "y1", a(je).y1), ve(St, "x2", a(je).x2), ve(St, "y2", a(je).y2), ct(St, 0, Cr([
              "notch",
              {
                passed: a(je).passed
              }
            ]), "svelte-aa7qmt");
          }), V(Ze, St);
        });
        var ue = A(N);
        {
          var Ye = (Ze) => {
            var je = Lb();
            de(() => {
              ve(je, "x1", a(Gt).a.x), ve(je, "y1", a(Gt).a.y), ve(je, "x2", a(Gt).b.x), ve(je, "y2", a(Gt).b.y);
            }), V(Ze, je);
          };
          Ie(ue, (Ze) => {
            a(Gt) && Ze(Ye);
          });
        }
        var it = A(ue);
        S(nt);
        var At = A(nt, 2);
        ut(At, 17, () => a(M).shape.slices, (Ze) => Ze.id, (Ze, je) => {
          const St = le(() => a(M).items[a(je).id]);
          var kn = Un(), bn = vt(kn);
          {
            var oi = (zn) => {
              const Kn = le(() => {
                var _a2;
                return bb(a(je).direction, a(we), (_a2 = a(M).labels) == null ? void 0 : _a2.rotate, {
                  ...x(),
                  ...a(M).labels,
                  ...a(St).layout
                });
              }), ai = le(() => Tn(a(Kn)));
              var qr = Ob();
              let As;
              var Ps = P(qr);
              {
                var jo = (ar) => {
                  n(ar, () => a(St), () => a(je).id, () => false);
                };
                Ie(Ps, (ar) => {
                  a(St).label && ar(jo);
                });
              }
              var li = A(Ps, 2);
              ut(li, 17, () => a(St).list ?? [], Js, (ar, Ms, Vr) => {
                n(ar, () => a(Ms), () => `${a(je).id}.${Vr}`, () => true);
              }), S(qr), de(() => {
                ct(qr, 1, Cr([
                  "group",
                  `flow-${a(Kn).flow}`
                ]), "svelte-aa7qmt"), As = xt(qr, "", As, {
                  left: `${a(Kn).x ?? ""}px`,
                  top: `${a(Kn).y ?? ""}px`,
                  translate: a(ai).translate,
                  "transform-origin": a(ai).origin,
                  "align-items": a(ie) ? "stretch" : a(ai).align,
                  transform: a(Kn).rotate ? `rotate(${a(Kn).rotate}deg)` : void 0
                });
              }), V(zn, qr);
            };
            Ie(bn, (zn) => {
              var _a2;
              a(St) && (a(St).label || ((_a2 = a(St).list) == null ? void 0 : _a2.length)) && zn(oi);
            });
          }
          V(Ze, kn);
        });
        var It = A(At, 2);
        {
          var Ge = (Ze) => {
            var je = Fb();
            let St;
            var kn = P(je, true);
            S(je), de(() => {
              St = xt(je, "", St, {
                "--t": `${a(q).top - a(ke)}px`
              }), ee(kn, a(M).label);
            }), V(Ze, je);
          };
          Ie(It, (Ze) => {
            y() && a(M).label && Ze(Ge);
          });
        }
        var Nt = A(It, 2);
        {
          var bt = (Ze) => {
            var je = Db();
            let St;
            var kn = P(je, true);
            S(je), sn(je, (bn) => I(ln, bn), () => a(ln)), de(() => {
              ct(je, 1, Cr([
                "about",
                {
                  note: !a(cn)
                }
              ]), "svelte-aa7qmt"), St = xt(je, "", St, {
                "--d": `${a(q).bottom + a(ke)}px`,
                "--dw": "416px",
                "--dh": "96px",
                "--ds": `${a(dn) ?? ""}px`
              }), ee(kn, a(Zt));
            }), V(Ze, je);
          };
          Ie(Nt, (Ze) => {
            v() && a(Zt) && Ze(bt);
          });
        }
        var Lt = A(Nt, 2), Qt = P(Lt, true);
        S(Lt);
        var Wn = A(Lt, 2), En = P(Wn, true);
        S(Wn), S(Be), sn(Be, (Ze) => I(me, Ze), () => a(me)), de((Ze, je) => {
          ct(Be, 1, Cr([
            "pie",
            {
              pinned: o(),
              linear: a(ie)
            }
          ]), "svelte-aa7qmt"), Xe = xt(Be, Ze, Xe, {
            left: `${a(ae).x ?? ""}px`,
            top: `${a(ae).y ?? ""}px`
          }), ve(Be, "aria-label", a(M).label ?? "Pie menu"), ve(yt, "id", H), ve(yt, "r", a(Ue)), ve(Et, "stop-opacity", a(be)), ve(hn, "offset", 0.55 * a(we) / a(Ue)), ve(hn, "stop-opacity", a(be)), ve(nn, "offset", a(ye) / a(Ue)), ve(nn, "stop-opacity", a(se)), ve(it, "r", a(ie) ? 0 : a(pe)), ct(it, 0, Cr([
            "center",
            {
              current: a(L) === Sn,
              target: a(M).shape.center.target
            }
          ]), "svelte-aa7qmt"), ee(Qt, je), ee(En, a(ot));
        }, [
          () => du({
            ...e.colors,
            ...a(M).colors
          }),
          () => a(L) === Sn ? "Centre" : a(L) ? `${Gn(Kt(On(a(M), a(L)), a(L)))}${yn(On(a(M), a(L)))}${a(cn) ? `. ${a(cn)}` : ""}` : ""
        ]), V($, Be);
      };
      Ie(un, ($) => {
        e.at && a(O) && $(fn);
      });
    }
    var Xn = A(un, 2);
    {
      var Tr = ($) => {
        var ae = Ub();
        let Be;
        de(() => Be = xt(ae, "", Be, {
          left: `${a(G).x ?? ""}px`,
          top: `${a(G).y ?? ""}px`
        })), V($, ae);
      };
      Ie(Xn, ($) => {
        a(G) && $(Tr);
      });
    }
    V(t, Vt), _t();
  }
  tn([
    "click"
  ]);
  var $b = ir('<rect height="1"></rect>'), Wb = ir('<svg class="svg-pointer svelte-psqoir" data-part="pointer" aria-hidden="true" shape-rendering="crispEdges"></svg>');
  function zb(t, e) {
    kt(e, true);
    let n = Mt(e, "hotX", 3, 0), r = Mt(e, "hotY", 3, 0), i = Mt(e, "at", 19, () => ({
      x: 0,
      y: 0
    })), o = Mt(e, "scale", 3, 1), c = Mt(e, "dark", 3, "#000"), u = Mt(e, "light", 3, "#fff"), h = X(Rt(i().x)), f = X(Rt(i().y));
    const y = le(() => {
      const b = [];
      return e.rows.forEach((E, C) => {
        let M = 0;
        for (; M < E.length; ) {
          const U = E[M];
          if (U !== "X" && U !== ".") {
            M++;
            continue;
          }
          let T = M;
          for (; T < E.length && E[T] === U; ) T++;
          b.push({
            x: M,
            y: C,
            w: T - M,
            dark: U === "X"
          }), M = T;
        }
      }), b;
    }), v = le(() => Math.max(...e.rows.map((b) => b.length)));
    function g(b) {
      I(h, b.clientX, true), I(f, b.clientY, true);
    }
    var k = Wb();
    xn("pointermove", $r, g), xn("pointerdown", $r, g);
    let x;
    ut(k, 21, () => a(y), Js, (b, E) => {
      var C = $b();
      de(() => {
        ve(C, "x", a(E).x), ve(C, "y", a(E).y), ve(C, "width", a(E).w), ve(C, "fill", a(E).dark ? c() : u());
      }), V(b, C);
    }), S(k), de(() => {
      ve(k, "width", a(v) * o()), ve(k, "height", e.rows.length * o()), ve(k, "viewBox", `0 0 ${a(v) ?? ""} ${e.rows.length ?? ""}`), x = xt(k, "", x, {
        left: `${a(h) - n() * o()}px`,
        top: `${a(f) - r() * o()}px`
      });
    }), V(t, k), _t();
  }
  const fu = {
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
  function Pr(t) {
    const e = vs[t];
    return {
      label: e.label,
      about: e.disabled ? [
        `${e.label}: not ready yet`,
        fu[t]
      ].filter(Boolean).join(`
`) : [
        `${e.label}, ${Nl(e)}`,
        fu[t]
      ].filter(Boolean).join(`
`),
      action: t,
      ...e.disabled ? {
        disabled: true
      } : {}
    };
  }
  const Aa = (t) => ((90 - t) % 360 + 360) % 360;
  function Hb() {
    const t = ri({
      count: 6,
      first: Aa(270),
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
    ].map(Pr)), e = ri({
      count: 6,
      first: Aa(270),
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
    ].map(Pr));
    return ri({
      count: 8,
      first: Aa(0),
      clockwise: false,
      label: "Tools",
      note: `Every tool, around the pointer:
point at one and let go,
or flick without looking`
    }, [
      Pr("road"),
      Pr("bulldoze"),
      {
        label: "Zone",
        about: "Zones, police, fire, query",
        submenu: t
      },
      Pr("wire"),
      Pr("rail"),
      Pr("chalk"),
      {
        label: "Build",
        about: "Power, ports, stadium, park",
        submenu: e
      },
      Pr("eraser")
    ]);
  }
  var qb = te('<div class="instant-tip svelte-g597px" role="tooltip"> </div>');
  function Vb(t, e) {
    kt(e, true);
    let n = X(null), r = X(0), i = X(0);
    gt(() => {
      if (An.text, An.x, An.y, !a(n) || !An.text) return;
      const h = a(n).getBoundingClientRect();
      I(r, Math.max(6, Math.min(innerWidth - h.width - 6, An.x - h.width / 2)), true), I(i, An.y + h.height > innerHeight - 6 ? Math.max(6, An.below - h.height - 6) : An.y, true);
    });
    var o = Un(), c = vt(o);
    {
      var u = (h) => {
        var f = qb();
        let y;
        var v = P(f, true);
        S(f), sn(f, (g) => I(n, g), () => a(n)), de(() => {
          y = xt(f, "", y, {
            left: `${a(r) ?? ""}px`,
            top: `${a(i) ?? ""}px`
          }), ee(v, An.text);
        }), V(h, f);
      };
      Ie(c, (h) => {
        An.text && h(u);
      });
    }
    V(t, o), _t();
  }
  const Ur = Rt({
    open: 0,
    x: 0,
    y: 0
  });
  if (typeof window < "u") {
    const t = (e) => {
      Ur.x = e.clientX, Ur.y = e.clientY;
    };
    addEventListener("pointermove", t, {
      capture: true,
      passive: true
    }), addEventListener("pointerdown", t, {
      capture: true,
      passive: true
    });
  }
  function Eo() {
    return ur(() => Ur.open++), () => {
      ur(() => Ur.open = Math.max(0, Ur.open - 1));
    };
  }
  const Ao = typeof location > "u" ? false : new URLSearchParams(location.search).get("lock") === "1", Yb = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  }), $d = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  }), Or = (t) => (t < 0 ? "-$" : "$") + Yb.format(Math.abs(t)), is = (t) => $d.format(t), hu = (t) => (t > 0 ? "+" : "") + $d.format(t), jb = [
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
  ], Vl = (t, e) => `${jb[t] ?? ""} ${e}`;
  var Gb = te('<p class="waiting svelte-16u5g1o" role="status">The year is waiting for its budget.</p>'), Xb = te('<div class="service indent svelte-16u5g1o"><label class="slider svelte-16u5g1o"><span class="name svelte-16u5g1o"> </span> <input type="range" min="0" max="100" step="1" class="svelte-16u5g1o"/> <span class="num svelte-16u5g1o"> </span></label> <div class="detail svelte-16u5g1o"> </div></div>'), Kb = te('<button type="button" class="svelte-16u5g1o">Cancel</button>'), Jb = te('<div data-panel-body="budget"><!> <section class="group"><h3 class="group-title">Taxes</h3> <label class="slider indent svelte-16u5g1o"><span class="name svelte-16u5g1o">Tax rate:</span> <input type="range" min="0" max="20" step="1" class="svelte-16u5g1o"/> <span class="num svelte-16u5g1o"> </span></label></section> <section class="group"><h3 class="group-title">Funding</h3> <!></section> <section class="group"><h3 class="group-title">This year</h3> <dl class="rows"><dt>Taxes collected</dt> <dd> </dd> <dt>Cash flow</dt> <dd> </dd> <dt>Previous funds</dt> <dd> </dd> <dt>Current funds</dt> <dd> </dd></dl></section> <div class="controls svelte-16u5g1o"><label class="check svelte-16u5g1o"><input type="checkbox"/> Auto-budget</label> <label class="check svelte-16u5g1o"><input type="checkbox"/> Pause</label></div> <div class="actions svelte-16u5g1o"><!> <button type="button" class="continue svelte-16u5g1o"> </button></div></div>');
  function Zb(t, e) {
    kt(e, true);
    const n = le(eb), r = le(() => K.simPaused), i = () => void $t.dispatch("sim.toggle-pause", {
      source: "panel"
    });
    function o() {
      a(n).waiting && Fd(), K.simPaused && i();
    }
    var c = Jb(), u = P(c);
    {
      var h = (fe) => {
        var q = Gb();
        V(fe, q);
      };
      Ie(u, (fe) => {
        a(n).waiting && fe(h);
      });
    }
    var f = A(u, 2), y = A(P(f), 2), v = A(P(y), 2);
    Wt(v);
    var g = A(v, 2), k = P(g);
    S(g), S(y), S(f);
    var x = A(f, 2), b = A(P(x), 2);
    ut(b, 16, () => Ld, (fe) => fe, (fe, q) => {
      const ge = le(() => a(n)[q]);
      var Le = Xb(), Ee = P(Le), H = P(Ee), Ae = P(H);
      S(H);
      var Re = A(H, 2);
      Wt(Re);
      var Qe = A(Re, 2), ne = P(Qe);
      S(Qe), S(Ee);
      var D = A(Ee, 2), Z = P(D);
      S(D), S(Le), de((re, Fe, Ce, Je) => {
        ee(Ae, `${Qy[q] ?? ""}:`), $n(Re, re), ee(ne, `${Fe ?? ""}%`), ee(Z, `${Ce ?? ""} of ${Je ?? ""} requested`);
      }, [
        () => Math.round(a(ge).percent * 100),
        () => Math.round(a(ge).percent * 100),
        () => Or(a(ge).granted),
        () => Or(a(ge).requested)
      ]), J("input", Re, (re) => Od(q, Number(re.currentTarget.value) / 100)), V(fe, Le);
    }), S(x);
    var E = A(x, 2), C = A(P(E), 2), M = A(P(C), 2), U = P(M, true);
    S(M);
    var T = A(M, 4);
    let L;
    var O = P(T, true);
    S(T);
    var z = A(T, 4), W = P(z, true);
    S(z);
    var he = A(z, 4), me = P(he, true);
    S(he), S(C), S(E);
    var we = A(E, 2), Q = P(we), pe = P(Q);
    Wt(pe), vn(), S(Q);
    var Pe = A(Q, 2), ye = P(Pe);
    Wt(ye), vn(), S(Pe), S(we);
    var Ue = A(we, 2), se = P(Ue);
    {
      var be = (fe) => {
        var q = Kb();
        J("click", q, function(...ge) {
          rb == null ? void 0 : rb.apply(this, ge);
        }), V(fe, q);
      };
      Ie(se, (fe) => {
        a(n).waiting && fe(be);
      });
    }
    var ke = A(se, 2), ie = P(ke, true);
    S(ke), S(Ue), S(c), de((fe, q, ge, Le) => {
      $n(v, a(n).tax), ee(k, `${a(n).tax ?? ""}%`), ee(U, fe), L = ct(T, 1, "", null, L, {
        negative: a(n).cashFlow < 0,
        positive: a(n).cashFlow > 0
      }), ee(O, q), ee(W, ge), ee(me, Le), Dn(pe, a(n).auto), Dn(ye, a(r)), ke.disabled = !a(r) && !a(n).waiting, ee(ie, a(n).waiting ? "Accept and continue" : "Continue");
    }, [
      () => Or(a(n).collected),
      () => Or(a(n).cashFlow),
      () => Or(a(n).previous),
      () => Or(a(n).current)
    ]), J("input", v, (fe) => Hl(Number(fe.currentTarget.value))), J("change", pe, (fe) => tb(fe.currentTarget.checked)), J("change", ye, i), J("click", ke, o), V(t, c), _t();
  }
  tn([
    "input",
    "change",
    "click"
  ]);
  const Ei = "/tmp/micropolis-scratch.cty";
  function Wd(t) {
    const e = t.FS;
    if (!e) throw new Error("the engine was built without its file system exported (makefile EXPORTED_RUNTIME_METHODS)");
    try {
      e.mkdir("/tmp");
    } catch {
    }
    return e;
  }
  function ro(t, e) {
    const n = Wd(t);
    if (!e.saveFile(Ei)) throw new Error("the engine could not save the city");
    const r = n.readFile(Ei).slice();
    return n.unlink(Ei), r;
  }
  function bl(t, e, n) {
    const r = Wd(t);
    r.writeFile(Ei, n);
    const i = e.loadCity(Ei);
    return r.unlink(Ei), i;
  }
  const Qb = "micropolis", Po = "cities";
  function ew() {
    return new Promise((t, e) => {
      const n = indexedDB.open(Qb, 1);
      n.onupgradeneeded = () => {
        n.result.objectStoreNames.contains(Po) || n.result.createObjectStore(Po, {
          keyPath: "id"
        });
      }, n.onsuccess = () => t(n.result), n.onerror = () => e(n.error);
    });
  }
  async function No(t, e) {
    const n = await ew();
    try {
      return await new Promise((r, i) => {
        const o = e(n.transaction(Po, t).objectStore(Po));
        o.onsuccess = () => r(o.result), o.onerror = () => i(o.error);
      });
    } finally {
      n.close();
    }
  }
  async function tw() {
    return (await No("readonly", (e) => e.getAll())).map(({ bytes: e, game: n, ...r }) => r).sort((e, n) => n.savedAt - e.savedAt);
  }
  async function nw(t) {
    const e = {
      ...t,
      id: t.id ?? crypto.randomUUID(),
      savedAt: Date.now()
    };
    await No("readwrite", (o) => o.put(e));
    const { bytes: n, game: r, ...i } = e;
    return i;
  }
  async function Pa(t) {
    return No("readonly", (e) => e.get(t));
  }
  async function rw(t) {
    await No("readwrite", (e) => e.delete(t));
  }
  function qs(t, e) {
    const n = URL.createObjectURL(new Blob([
      t
    ], {
      type: "application/octet-stream"
    })), r = document.createElement("a");
    r.href = n, r.download = e, r.click(), setTimeout(() => URL.revokeObjectURL(n), 1e3);
  }
  const iw = (t) => `${t.trim().replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "city"}.cty`, Yl = Symbol.for("yaml.alias"), wl = Symbol.for("yaml.document"), Br = Symbol.for("yaml.map"), zd = Symbol.for("yaml.pair"), dr = Symbol.for("yaml.scalar"), Ni = Symbol.for("yaml.seq"), jn = Symbol.for("yaml.node.type"), Ui = (t) => !!t && typeof t == "object" && t[jn] === Yl, ks = (t) => !!t && typeof t == "object" && t[jn] === wl, _s = (t) => !!t && typeof t == "object" && t[jn] === Br, an = (t) => !!t && typeof t == "object" && t[jn] === zd, Ht = (t) => !!t && typeof t == "object" && t[jn] === dr, Ss = (t) => !!t && typeof t == "object" && t[jn] === Ni;
  function rn(t) {
    if (t && typeof t == "object") switch (t[jn]) {
      case Br:
      case Ni:
        return true;
    }
    return false;
  }
  function on(t) {
    if (t && typeof t == "object") switch (t[jn]) {
      case Yl:
      case Br:
      case dr:
      case Ni:
        return true;
    }
    return false;
  }
  const Hd = (t) => (Ht(t) || rn(t)) && !!t.anchor, Kr = Symbol("break visit"), sw = Symbol("skip children"), ss = Symbol("remove node");
  function Bi(t, e) {
    const n = ow(e);
    ks(t) ? wi(null, t.contents, n, Object.freeze([
      t
    ])) === ss && (t.contents = null) : wi(null, t, n, Object.freeze([]));
  }
  Bi.BREAK = Kr;
  Bi.SKIP = sw;
  Bi.REMOVE = ss;
  function wi(t, e, n, r) {
    const i = aw(t, e, n, r);
    if (on(i) || an(i)) return lw(t, r, i), wi(t, i, n, r);
    if (typeof i != "symbol") {
      if (rn(e)) {
        r = Object.freeze(r.concat(e));
        for (let o = 0; o < e.items.length; ++o) {
          const c = wi(o, e.items[o], n, r);
          if (typeof c == "number") o = c - 1;
          else {
            if (c === Kr) return Kr;
            c === ss && (e.items.splice(o, 1), o -= 1);
          }
        }
      } else if (an(e)) {
        r = Object.freeze(r.concat(e));
        const o = wi("key", e.key, n, r);
        if (o === Kr) return Kr;
        o === ss && (e.key = null);
        const c = wi("value", e.value, n, r);
        if (c === Kr) return Kr;
        c === ss && (e.value = null);
      }
    }
    return i;
  }
  function ow(t) {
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
  function aw(t, e, n, r) {
    var _a2, _b2, _c, _d2, _e;
    if (typeof n == "function") return n(t, e, r);
    if (_s(e)) return (_a2 = n.Map) == null ? void 0 : _a2.call(n, t, e, r);
    if (Ss(e)) return (_b2 = n.Seq) == null ? void 0 : _b2.call(n, t, e, r);
    if (an(e)) return (_c = n.Pair) == null ? void 0 : _c.call(n, t, e, r);
    if (Ht(e)) return (_d2 = n.Scalar) == null ? void 0 : _d2.call(n, t, e, r);
    if (Ui(e)) return (_e = n.Alias) == null ? void 0 : _e.call(n, t, e, r);
  }
  function lw(t, e, n) {
    const r = e[e.length - 1];
    if (rn(r)) r.items[t] = n;
    else if (an(r)) t === "key" ? r.key = n : r.value = n;
    else if (ks(r)) r.contents = n;
    else {
      const i = Ui(r) ? "alias" : "scalar";
      throw new Error(`Cannot replace node with ${i} parent`);
    }
  }
  const cw = {
    "!": "%21",
    ",": "%2C",
    "[": "%5B",
    "]": "%5D",
    "{": "%7B",
    "}": "%7D"
  }, uw = (t) => t.replace(/[!,[\]{}]/g, (e) => cw[e]);
  class Mn {
    constructor(e, n) {
      this.docStart = null, this.docEnd = false, this.yaml = Object.assign({}, Mn.defaultYaml, e), this.tags = Object.assign({}, Mn.defaultTags, n);
    }
    clone() {
      const e = new Mn(this.yaml, this.tags);
      return e.docStart = this.docStart, e;
    }
    atDocument() {
      const e = new Mn(this.yaml, this.tags);
      switch (this.yaml.version) {
        case "1.1":
          this.atNextDocument = true;
          break;
        case "1.2":
          this.atNextDocument = false, this.yaml = {
            explicit: Mn.defaultYaml.explicit,
            version: "1.2"
          }, this.tags = Object.assign({}, Mn.defaultTags);
          break;
      }
      return e;
    }
    add(e, n) {
      this.atNextDocument && (this.yaml = {
        explicit: Mn.defaultYaml.explicit,
        version: "1.1"
      }, this.tags = Object.assign({}, Mn.defaultTags), this.atNextDocument = false);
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
      for (const [n, r] of Object.entries(this.tags)) if (e.startsWith(r)) return n + uw(e.substring(r.length));
      return e[0] === "!" ? e : `!<${e}>`;
    }
    toString(e) {
      const n = this.yaml.explicit ? [
        `%YAML ${this.yaml.version || "1.2"}`
      ] : [], r = Object.entries(this.tags);
      let i;
      if (e && r.length > 0 && on(e.contents)) {
        const o = {};
        Bi(e.contents, (c, u) => {
          on(u) && u.tag && (o[u.tag] = true);
        }), i = Object.keys(o);
      } else i = [];
      for (const [o, c] of r) o === "!!" && c === "tag:yaml.org,2002:" || (!e || i.some((u) => u.startsWith(c))) && n.push(`%TAG ${o} ${c}`);
      return n.join(`
`);
    }
  }
  Mn.defaultYaml = {
    explicit: false,
    version: "1.2"
  };
  Mn.defaultTags = {
    "!!": "tag:yaml.org,2002:"
  };
  function qd(t) {
    if (/[\x00-\x19\s,[\]{}]/.test(t)) {
      const n = `Anchor must not contain whitespace or control characters: ${JSON.stringify(t)}`;
      throw new Error(n);
    }
    return true;
  }
  function Vd(t) {
    const e = /* @__PURE__ */ new Set();
    return Bi(t, {
      Value(n, r) {
        r.anchor && e.add(r.anchor);
      }
    }), e;
  }
  function Yd(t, e) {
    for (let n = 1; ; ++n) {
      const r = `${t}${n}`;
      if (!e.has(r)) return r;
    }
  }
  function dw(t, e) {
    const n = [], r = /* @__PURE__ */ new Map();
    let i = null;
    return {
      onAnchor: (o) => {
        n.push(o), i ?? (i = Vd(t));
        const c = Yd(e, i);
        return i.add(c), c;
      },
      setAnchors: () => {
        for (const o of n) {
          const c = r.get(o);
          if (typeof c == "object" && c.anchor && (Ht(c.node) || rn(c.node))) c.node.anchor = c.anchor;
          else {
            const u = new Error("Failed to resolve repeated object (this should not happen)");
            throw u.source = o, u;
          }
        }
      },
      sourceObjects: r
    };
  }
  function ki(t, e, n, r) {
    if (r && typeof r == "object") if (Array.isArray(r)) for (let i = 0, o = r.length; i < o; ++i) {
      const c = r[i], u = ki(t, r, String(i), c);
      u === void 0 ? delete r[i] : u !== c && (r[i] = u);
    }
    else if (r instanceof Map) for (const i of Array.from(r.keys())) {
      const o = r.get(i), c = ki(t, r, i, o);
      c === void 0 ? r.delete(i) : c !== o && r.set(i, c);
    }
    else if (r instanceof Set) for (const i of Array.from(r)) {
      const o = ki(t, r, i, i);
      o === void 0 ? r.delete(i) : o !== i && (r.delete(i), r.add(o));
    }
    else for (const [i, o] of Object.entries(r)) {
      const c = ki(t, r, i, o);
      c === void 0 ? delete r[i] : c !== o && (r[i] = c);
    }
    return t.call(e, n, r);
  }
  function Yn(t, e, n) {
    if (Array.isArray(t)) return t.map((r, i) => Yn(r, String(i), n));
    if (t && typeof t.toJSON == "function") {
      if (!n || !Hd(t)) return t.toJSON(e, n);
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
  class jl {
    constructor(e) {
      Object.defineProperty(this, jn, {
        value: e
      });
    }
    clone() {
      const e = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
      return this.range && (e.range = this.range.slice()), e;
    }
    toJS(e, { mapAsMap: n, maxAliasCount: r, onAnchor: i, reviver: o } = {}) {
      if (!ks(e)) throw new TypeError("A document argument is required");
      const c = {
        anchors: /* @__PURE__ */ new Map(),
        doc: e,
        keep: true,
        mapAsMap: n === true,
        mapKeyWarned: false,
        maxAliasCount: typeof r == "number" ? r : 100
      }, u = Yn(this, "", c);
      if (typeof i == "function") for (const { count: h, res: f } of c.anchors.values()) i(f, h);
      return typeof o == "function" ? ki(o, {
        "": u
      }, "", u) : u;
    }
  }
  class Gl extends jl {
    constructor(e) {
      super(Yl), this.source = e, Object.defineProperty(this, "tag", {
        set() {
          throw new Error("Alias nodes cannot have tags");
        }
      });
    }
    resolve(e, n) {
      if ((n == null ? void 0 : n.maxAliasCount) === 0) throw new ReferenceError("Alias resolution is disabled");
      let r;
      (n == null ? void 0 : n.aliasResolveCache) ? r = n.aliasResolveCache : (r = [], Bi(e, {
        Node: (o, c) => {
          (Ui(c) || Hd(c)) && r.push(c);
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
        const h = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
        throw new ReferenceError(h);
      }
      let u = r.get(c);
      if (u || (Yn(c, null, n), u = r.get(c)), (u == null ? void 0 : u.res) === void 0) {
        const h = "This should not happen: Alias anchor was not resolved?";
        throw new ReferenceError(h);
      }
      if (o >= 0 && (u.count += 1, u.aliasCount === 0 && (u.aliasCount = io(i, c, r)), u.count * u.aliasCount > o)) {
        const h = "Excessive alias count indicates a resource exhaustion attack";
        throw new ReferenceError(h);
      }
      return u.res;
    }
    toString(e, n, r) {
      const i = `*${this.source}`;
      if (e) {
        if (qd(this.source), e.options.verifyAliasOrder && !e.anchors.has(this.source)) {
          const o = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
          throw new Error(o);
        }
        if (e.implicitKey) return `${i} `;
      }
      return i;
    }
  }
  function io(t, e, n) {
    if (Ui(e)) {
      const r = e.resolve(t), i = n && r && n.get(r);
      return i ? i.count * i.aliasCount : 0;
    } else if (rn(e)) {
      let r = 0;
      for (const i of e.items) {
        const o = io(t, i, n);
        o > r && (r = o);
      }
      return r;
    } else if (an(e)) {
      const r = io(t, e.key, n), i = io(t, e.value, n);
      return Math.max(r, i);
    }
    return 1;
  }
  const jd = (t) => !t || typeof t != "function" && typeof t != "object";
  class st extends jl {
    constructor(e) {
      super(dr), this.value = e;
    }
    toJSON(e, n) {
      return (n == null ? void 0 : n.keep) ? this.value : Yn(this.value, e, n);
    }
    toString() {
      return String(this.value);
    }
  }
  st.BLOCK_FOLDED = "BLOCK_FOLDED";
  st.BLOCK_LITERAL = "BLOCK_LITERAL";
  st.PLAIN = "PLAIN";
  st.QUOTE_DOUBLE = "QUOTE_DOUBLE";
  st.QUOTE_SINGLE = "QUOTE_SINGLE";
  const fw = "tag:yaml.org,2002:";
  function hw(t, e, n) {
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
  function ps(t, e, n) {
    var _a2, _b2, _c;
    if (ks(t) && (t = t.contents), on(t)) return t;
    if (an(t)) {
      const v = (_b2 = (_a2 = n.schema[Br]).createNode) == null ? void 0 : _b2.call(_a2, n.schema, null, n);
      return v.items.push(t), v;
    }
    (t instanceof String || t instanceof Number || t instanceof Boolean || typeof BigInt < "u" && t instanceof BigInt) && (t = t.valueOf());
    const { aliasDuplicateObjects: r, onAnchor: i, onTagObj: o, schema: c, sourceObjects: u } = n;
    let h;
    if (r && t && typeof t == "object") {
      if (h = u.get(t), h) return h.anchor ?? (h.anchor = i(t)), new Gl(h.anchor);
      h = {
        anchor: null,
        node: null
      }, u.set(t, h);
    }
    (e == null ? void 0 : e.startsWith("!!")) && (e = fw + e.slice(2));
    let f = hw(t, e, c.tags);
    if (!f) {
      if (t && typeof t.toJSON == "function" && (t = t.toJSON()), !t || typeof t != "object") {
        const v = new st(t);
        return h && (h.node = v), v;
      }
      f = t instanceof Map ? c[Br] : Symbol.iterator in Object(t) ? c[Ni] : c[Br];
    }
    o && (o(f), delete n.onTagObj);
    const y = (f == null ? void 0 : f.createNode) ? f.createNode(n.schema, t, n) : typeof ((_c = f == null ? void 0 : f.nodeClass) == null ? void 0 : _c.from) == "function" ? f.nodeClass.from(n.schema, t, n) : new st(t);
    return e ? y.tag = e : f.default || (y.tag = f.tag), h && (h.node = y), y;
  }
  function Mo(t, e, n) {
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
    return ps(r, void 0, {
      aliasDuplicateObjects: false,
      keepUndefined: false,
      onAnchor: () => {
        throw new Error("This should not happen, please report a bug.");
      },
      schema: t,
      sourceObjects: /* @__PURE__ */ new Map()
    });
  }
  const Ji = (t) => t == null || typeof t == "object" && !!t[Symbol.iterator]().next().done;
  class Gd extends jl {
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
      return e && (n.schema = e), n.items = n.items.map((r) => on(r) || an(r) ? r.clone(e) : r), this.range && (n.range = this.range.slice()), n;
    }
    addIn(e, n) {
      if (Ji(e)) this.add(n);
      else {
        const [r, ...i] = e, o = this.get(r, true);
        if (rn(o)) o.addIn(i, n);
        else if (o === void 0 && this.schema) this.set(r, Mo(this.schema, i, n));
        else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${i}`);
      }
    }
    deleteIn(e) {
      const [n, ...r] = e;
      if (r.length === 0) return this.delete(n);
      const i = this.get(n, true);
      if (rn(i)) return i.deleteIn(r);
      throw new Error(`Expected YAML collection at ${n}. Remaining path: ${r}`);
    }
    getIn(e, n) {
      const [r, ...i] = e, o = this.get(r, true);
      return i.length === 0 ? !n && Ht(o) ? o.value : o : rn(o) ? o.getIn(i, n) : void 0;
    }
    hasAllNullValues(e) {
      return this.items.every((n) => {
        if (!an(n)) return false;
        const r = n.value;
        return r == null || e && Ht(r) && r.value == null && !r.commentBefore && !r.comment && !r.tag;
      });
    }
    hasIn(e) {
      const [n, ...r] = e;
      if (r.length === 0) return this.has(n);
      const i = this.get(n, true);
      return rn(i) ? i.hasIn(r) : false;
    }
    setIn(e, n) {
      const [r, ...i] = e;
      if (i.length === 0) this.set(r, n);
      else {
        const o = this.get(r, true);
        if (rn(o)) o.setIn(i, n);
        else if (o === void 0 && this.schema) this.set(r, Mo(this.schema, i, n));
        else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${i}`);
      }
    }
  }
  const pw = (t) => t.replace(/^(?!$)(?: $)?/gm, "#");
  function vr(t, e) {
    return /^\n+$/.test(t) ? t.substring(1) : e ? t.replace(/^(?! *$)/gm, e) : t;
  }
  const Qr = (t, e, n) => t.endsWith(`
`) ? vr(n, e) : n.includes(`
`) ? `
` + vr(n, e) : (t.endsWith(" ") ? "" : " ") + n, Xd = "flow", kl = "block", so = "quoted";
  function Uo(t, e, n = "flow", { indentAtStart: r, lineWidth: i = 80, minContentWidth: o = 20, onFold: c, onOverflow: u } = {}) {
    if (!i || i < 0) return t;
    i < o && (o = 0);
    const h = Math.max(1 + o, 1 + i - e.length);
    if (t.length <= h) return t;
    const f = [], y = {};
    let v = i - e.length;
    typeof r == "number" && (r > i - Math.max(2, o) ? f.push(0) : v = i - r);
    let g, k, x = false, b = -1, E = -1, C = -1;
    n === kl && (b = pu(t, b, e.length), b !== -1 && (v = b + h));
    for (let U; U = t[b += 1]; ) {
      if (n === so && U === "\\") {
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
      if (U === `
`) n === kl && (b = pu(t, b, e.length)), v = b + e.length + h, g = void 0;
      else {
        if (U === " " && k && k !== " " && k !== `
` && k !== "	") {
          const T = t[b + 1];
          T && T !== " " && T !== `
` && T !== "	" && (g = b);
        }
        if (b >= v) if (g) f.push(g), v = g + h, g = void 0;
        else if (n === so) {
          for (; k === " " || k === "	"; ) k = U, U = t[b += 1], x = true;
          const T = b > C + 1 ? b - 2 : E - 1;
          if (y[T]) return t;
          f.push(T), y[T] = true, v = T + h, g = void 0;
        } else x = true;
      }
      k = U;
    }
    if (x && u && u(), f.length === 0) return t;
    c && c();
    let M = t.slice(0, f[0]);
    for (let U = 0; U < f.length; ++U) {
      const T = f[U], L = f[U + 1] || t.length;
      T === 0 ? M = `
${e}${t.slice(0, L)}` : (n === so && y[T] && (M += `${t[T]}\\`), M += `
${e}${t.slice(T + 1, L)}`);
    }
    return M;
  }
  function pu(t, e, n) {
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
  const Bo = (t, e) => ({
    indentAtStart: e ? t.indent.length : t.indentAtStart,
    lineWidth: t.options.lineWidth,
    minContentWidth: t.options.minContentWidth
  }), $o = (t) => /^(%|---|\.\.\.)/m.test(t);
  function mw(t, e, n) {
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
  function os(t, e) {
    const n = JSON.stringify(t);
    if (e.options.doubleQuotedAsJSON) return n;
    const { implicitKey: r } = e, i = e.options.doubleQuotedMinMultiLineLength, o = e.indent || ($o(t) ? "  " : "");
    let c = "", u = 0;
    for (let h = 0, f = n[h]; f; f = n[++h]) if (f === " " && n[h + 1] === "\\" && n[h + 2] === "n" && (c += n.slice(u, h) + "\\ ", h += 1, u = h, f = "\\"), f === "\\") switch (n[h + 1]) {
      case "u":
        {
          c += n.slice(u, h);
          const y = n.substr(h + 2, 4);
          switch (y) {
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
              y.substr(0, 2) === "00" ? c += "\\x" + y.substr(2) : c += n.substr(h, 6);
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
          c += o, n[h + 2] === " " && (c += "\\"), h += 1, u = h + 1;
        }
        break;
      default:
        h += 1;
    }
    return c = u ? c + n.slice(u) : n, r ? c : Uo(c, o, so, Bo(e, false));
  }
  function _l(t, e) {
    if (e.options.singleQuote === false || e.implicitKey && t.includes(`
`) || /[ \t]\n|\n[ \t]/.test(t)) return os(t, e);
    const n = e.indent || ($o(t) ? "  " : ""), r = "'" + t.replace(/'/g, "''").replace(/\n+/g, `$&
${n}`) + "'";
    return e.implicitKey ? r : Uo(r, n, Xd, Bo(e, false));
  }
  function _i(t, e) {
    const { singleQuote: n } = e.options;
    let r;
    if (n === false) r = os;
    else {
      const i = t.includes('"'), o = t.includes("'");
      i && !o ? r = _l : o && !i ? r = os : r = n ? _l : os;
    }
    return r(t, e);
  }
  let Sl;
  try {
    Sl = new RegExp(`(^|(?<!
))
+(?!
|$)`, "g");
  } catch {
    Sl = /\n+(?!\n|$)/g;
  }
  function oo({ comment: t, type: e, value: n }, r, i, o) {
    const { blockQuote: c, commentString: u, lineWidth: h } = r.options;
    if (!c || /\n[\t ]+$/.test(n)) return _i(n, r);
    const f = r.indent || (r.forceBlockIndent || $o(n) ? "  " : ""), y = c === "literal" ? true : c === "folded" || e === st.BLOCK_FOLDED ? false : e === st.BLOCK_LITERAL ? true : !mw(n, h, f.length);
    if (!n) return y ? `|
` : `>
`;
    let v, g;
    for (g = n.length; g > 0; --g) {
      const L = n[g - 1];
      if (L !== `
` && L !== "	" && L !== " ") break;
    }
    let k = n.substring(g);
    const x = k.indexOf(`
`);
    x === -1 ? v = "-" : n === k || x !== k.length - 1 ? (v = "+", o && o()) : v = "", k && (n = n.slice(0, -k.length), k[k.length - 1] === `
` && (k = k.slice(0, -1)), k = k.replace(Sl, `$&${f}`));
    let b = false, E, C = -1;
    for (E = 0; E < n.length; ++E) {
      const L = n[E];
      if (L === " ") b = true;
      else if (L === `
`) C = E;
      else break;
    }
    let M = n.substring(0, C < E ? C + 1 : E);
    M && (n = n.substring(M.length), M = M.replace(/\n+/g, `$&${f}`));
    let T = (b ? f ? "2" : "1" : "") + v;
    if (t && (T += " " + u(t.replace(/ ?[\r\n]+/g, " ")), i && i()), !y) {
      const L = n.replace(/\n+/g, `
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g, "$1$2").replace(/\n+/g, `$&${f}`);
      let O = false;
      const z = Bo(r, true);
      c !== "folded" && e !== st.BLOCK_FOLDED && (z.onOverflow = () => {
        O = true;
      });
      const W = Uo(`${M}${L}${k}`, f, kl, z);
      if (!O) return `>${T}
${f}${W}`;
    }
    return n = n.replace(/\n+/g, `$&${f}`), `|${T}
${f}${M}${n}${k}`;
  }
  function gw(t, e, n, r) {
    const { type: i, value: o } = t, { actualString: c, implicitKey: u, indent: h, indentStep: f, inFlow: y } = e;
    if (u && o.includes(`
`) || y && /[[\]{},]/.test(o)) return _i(o, e);
    if (/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(o)) return u || y || !o.includes(`
`) ? _i(o, e) : oo(t, e, n, r);
    if (!u && !y && i !== st.PLAIN && o.includes(`
`)) return oo(t, e, n, r);
    if ($o(o)) {
      if (h === "") return e.forceBlockIndent = true, oo(t, e, n, r);
      if (u && h === f) return _i(o, e);
    }
    const v = o.replace(/\n+/g, `$&
${h}`);
    if (c) {
      const g = (b) => {
        var _a2;
        return b.default && b.tag !== "tag:yaml.org,2002:str" && ((_a2 = b.test) == null ? void 0 : _a2.test(v));
      }, { compat: k, tags: x } = e.doc.schema;
      if (x.some(g) || (k == null ? void 0 : k.some(g))) return _i(o, e);
    }
    return u ? v : Uo(v, h, Xd, Bo(e, false));
  }
  function Xl(t, e, n, r) {
    const { implicitKey: i, inFlow: o } = e, c = typeof t.value == "string" ? t : Object.assign({}, t, {
      value: String(t.value)
    });
    let { type: u } = t;
    u !== st.QUOTE_DOUBLE && /[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(c.value) && (u = st.QUOTE_DOUBLE);
    const h = (y) => {
      switch (y) {
        case st.BLOCK_FOLDED:
        case st.BLOCK_LITERAL:
          return i || o ? _i(c.value, e) : oo(c, e, n, r);
        case st.QUOTE_DOUBLE:
          return os(c.value, e);
        case st.QUOTE_SINGLE:
          return _l(c.value, e);
        case st.PLAIN:
          return gw(c, e, n, r);
        default:
          return null;
      }
    };
    let f = h(u);
    if (f === null) {
      const { defaultKeyType: y, defaultStringType: v } = e.options, g = i && y || v;
      if (f = h(g), f === null) throw new Error(`Unsupported default string type ${g}`);
    }
    return f;
  }
  function Kd(t, e) {
    const n = Object.assign({
      blockQuote: true,
      commentString: pw,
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
  function vw(t, e) {
    var _a2;
    if (e.tag) {
      const i = t.filter((o) => o.tag === e.tag);
      if (i.length > 0) return i.find((o) => o.format === e.format) ?? i[0];
    }
    let n, r;
    if (Ht(e)) {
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
  function yw(t, e, { anchors: n, doc: r }) {
    if (!r.directives) return "";
    const i = [], o = (Ht(t) || rn(t)) && t.anchor;
    o && qd(o) && (n.add(o), i.push(`&${o}`));
    const c = t.tag ?? (e.default ? null : e.tag);
    return c && i.push(r.directives.tagString(c)), i.join(" ");
  }
  function Li(t, e, n, r) {
    var _a2;
    if (an(t)) return t.toString(e, n, r);
    if (Ui(t)) {
      if (e.doc.directives) return t.toString(e);
      if ((_a2 = e.resolvedAliases) == null ? void 0 : _a2.has(t)) throw new TypeError("Cannot stringify circular structure without alias nodes");
      e.resolvedAliases ? e.resolvedAliases.add(t) : e.resolvedAliases = /* @__PURE__ */ new Set([
        t
      ]), t = t.resolve(e.doc);
    }
    let i;
    const o = on(t) ? t : e.doc.createNode(t, {
      onTagObj: (h) => i = h
    });
    i ?? (i = vw(e.doc.schema.tags, o));
    const c = yw(o, i, e);
    c.length > 0 && (e.indentAtStart = (e.indentAtStart ?? 0) + c.length + 1);
    const u = typeof i.stringify == "function" ? i.stringify(o, e, n, r) : Ht(o) ? Xl(o, e, n, r) : o.toString(e, n, r);
    return c ? Ht(o) || u[0] === "{" || u[0] === "[" ? `${c} ${u}` : `${c}
${e.indent}${u}` : u;
  }
  function bw({ key: t, value: e }, n, r, i) {
    const { allNullValues: o, doc: c, indent: u, indentStep: h, options: { commentString: f, indentSeq: y, simpleKeys: v } } = n;
    let g = on(t) && t.comment || null;
    if (v) {
      if (g) throw new Error("With simple keys, key nodes cannot have comments");
      if (rn(t) || !on(t) && typeof t == "object") {
        const z = "With simple keys, collection cannot be used as a key value";
        throw new Error(z);
      }
    }
    let k = !v && (!t || g && e == null && !n.inFlow || rn(t) || (Ht(t) ? t.type === st.BLOCK_FOLDED || t.type === st.BLOCK_LITERAL : typeof t == "object"));
    n = Object.assign({}, n, {
      allNullValues: false,
      implicitKey: !k && (v || !o),
      indent: u + h
    });
    let x = false, b = false, E = Li(t, n, () => x = true, () => b = true);
    if (!k && !n.inFlow && E.length > 1024) {
      if (v) throw new Error("With simple keys, single line scalar must not span more than 1024 characters");
      k = true;
    }
    if (n.inFlow) {
      if (o || e == null) return x && r && r(), E === "" ? "?" : k ? `? ${E}` : E;
    } else if (o && !v || e == null && k) return E = `? ${E}`, g && !x ? E += Qr(E, n.indent, f(g)) : b && i && i(), E;
    x && (g = null), k ? (g && (E += Qr(E, n.indent, f(g))), E = `? ${E}
${u}:`) : (E = `${E}:`, g && (E += Qr(E, n.indent, f(g))));
    let C, M, U;
    on(e) ? (C = !!e.spaceBefore, M = e.commentBefore, U = e.comment) : (C = false, M = null, U = null, e && typeof e == "object" && (e = c.createNode(e))), n.implicitKey = false, !k && !g && Ht(e) && (n.indentAtStart = E.length + 1), b = false, !y && h.length >= 2 && !n.inFlow && !k && Ss(e) && !e.flow && !e.tag && !e.anchor && (n.indent = n.indent.substring(2));
    let T = false;
    const L = Li(e, n, () => T = true, () => b = true);
    let O = " ";
    if (g || C || M) {
      if (O = C ? `
` : "", M) {
        const z = f(M);
        O += `
${vr(z, n.indent)}`;
      }
      L === "" && !n.inFlow ? O === `
` && U && (O = `

`) : O += `
${n.indent}`;
    } else if (!k && rn(e)) {
      const z = L[0], W = L.indexOf(`
`), he = W !== -1, me = n.inFlow ?? e.flow ?? e.items.length === 0;
      if (he || !me) {
        let we = false;
        if (he && (z === "&" || z === "!")) {
          let Q = L.indexOf(" ");
          z === "&" && Q !== -1 && Q < W && L[Q + 1] === "!" && (Q = L.indexOf(" ", Q + 1)), (Q === -1 || W < Q) && (we = true);
        }
        we || (O = `
${n.indent}`);
      }
    } else (L === "" || L[0] === `
`) && (O = "");
    return E += O + L, n.inFlow ? T && r && r() : U && !T ? E += Qr(E, n.indent, f(U)) : b && i && i(), E;
  }
  function Jd(t, e) {
    (t === "debug" || t === "warn") && console.warn(e);
  }
  const Vs = "<<", Sr = {
    identify: (t) => t === Vs || typeof t == "symbol" && t.description === Vs,
    default: "key",
    tag: "tag:yaml.org,2002:merge",
    test: /^<<$/,
    resolve: () => Object.assign(new st(Symbol(Vs)), {
      addToJSMap: Zd
    }),
    stringify: () => Vs
  }, ww = (t, e) => (Sr.identify(e) || Ht(e) && (!e.type || e.type === st.PLAIN) && Sr.identify(e.value)) && (t == null ? void 0 : t.doc.schema.tags.some((n) => n.tag === Sr.tag && n.default));
  function Zd(t, e, n) {
    const r = Qd(t, n);
    if (Ss(r)) for (const i of r.items) Ma(t, e, i);
    else if (Array.isArray(r)) for (const i of r) Ma(t, e, i);
    else Ma(t, e, r);
  }
  function Ma(t, e, n) {
    const r = Qd(t, n);
    if (!_s(r)) throw new Error("Merge sources must be maps or map aliases");
    const i = r.toJSON(null, t, Map);
    for (const [o, c] of i) e instanceof Map ? e.has(o) || e.set(o, c) : e instanceof Set ? e.add(o) : Object.prototype.hasOwnProperty.call(e, o) || Object.defineProperty(e, o, {
      value: c,
      writable: true,
      enumerable: true,
      configurable: true
    });
    return e;
  }
  function Qd(t, e) {
    return t && Ui(e) ? e.resolve(t.doc, t) : e;
  }
  function ef(t, e, { key: n, value: r }) {
    if (on(n) && n.addToJSMap) n.addToJSMap(t, e, r);
    else if (ww(t, n)) Zd(t, e, r);
    else {
      const i = Yn(n, "", t);
      if (e instanceof Map) e.set(i, Yn(r, i, t));
      else if (e instanceof Set) e.add(i);
      else {
        const o = kw(n, i, t), c = Yn(r, o, t);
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
  function kw(t, e, n) {
    if (e === null) return "";
    if (typeof e != "object") return String(e);
    if (on(t) && (n == null ? void 0 : n.doc)) {
      const r = Kd(n.doc, {});
      r.anchors = /* @__PURE__ */ new Set();
      for (const o of n.anchors.keys()) r.anchors.add(o.anchor);
      r.inFlow = true, r.inStringifyKey = true;
      const i = t.toString(r);
      if (!n.mapKeyWarned) {
        let o = JSON.stringify(i);
        o.length > 40 && (o = o.substring(0, 36) + '..."'), Jd(n.doc.options.logLevel, `Keys with collection values will be stringified due to JS Object restrictions: ${o}. Set mapAsMap: true to use object keys.`), n.mapKeyWarned = true;
      }
      return i;
    }
    return JSON.stringify(e);
  }
  function Kl(t, e, n) {
    const r = ps(t, void 0, n), i = ps(e, void 0, n);
    return new Cn(r, i);
  }
  class Cn {
    constructor(e, n = null) {
      Object.defineProperty(this, jn, {
        value: zd
      }), this.key = e, this.value = n;
    }
    clone(e) {
      let { key: n, value: r } = this;
      return on(n) && (n = n.clone(e)), on(r) && (r = r.clone(e)), new Cn(n, r);
    }
    toJSON(e, n) {
      const r = (n == null ? void 0 : n.mapAsMap) ? /* @__PURE__ */ new Map() : {};
      return ef(n, r, this);
    }
    toString(e, n, r) {
      return (e == null ? void 0 : e.doc) ? bw(this, e, n, r) : JSON.stringify(this);
    }
  }
  function tf(t, e, n) {
    return (e.inFlow ?? t.flow ? Sw : _w)(t, e, n);
  }
  function _w({ comment: t, items: e }, n, { blockItemPrefix: r, flowChars: i, itemIndent: o, onChompKeep: c, onComment: u }) {
    const { indent: h, options: { commentString: f } } = n, y = Object.assign({}, n, {
      indent: o,
      type: null
    });
    let v = false;
    const g = [];
    for (let x = 0; x < e.length; ++x) {
      const b = e[x];
      let E = null;
      if (on(b)) !v && b.spaceBefore && g.push(""), Co(n, g, b.commentBefore, v), b.comment && (E = b.comment);
      else if (an(b)) {
        const M = on(b.key) ? b.key : null;
        M && (!v && M.spaceBefore && g.push(""), Co(n, g, M.commentBefore, v));
      }
      v = false;
      let C = Li(b, y, () => E = null, () => v = true);
      E && (C += Qr(C, o, f(E))), v && E && (v = false), g.push(r + C);
    }
    let k;
    if (g.length === 0) k = i.start + i.end;
    else {
      k = g[0];
      for (let x = 1; x < g.length; ++x) {
        const b = g[x];
        k += b ? `
${h}${b}` : `
`;
      }
    }
    return t ? (k += `
` + vr(f(t), h), u && u()) : v && c && c(), k;
  }
  function Sw({ items: t }, e, { flowChars: n, itemIndent: r }) {
    const { indent: i, indentStep: o, flowCollectionPadding: c, options: { commentString: u } } = e;
    r += o;
    const h = Object.assign({}, e, {
      indent: r,
      inFlow: true,
      type: null
    });
    let f = false, y = 0;
    const v = [];
    for (let x = 0; x < t.length; ++x) {
      const b = t[x];
      let E = null;
      if (on(b)) b.spaceBefore && v.push(""), Co(e, v, b.commentBefore, false), b.comment && (E = b.comment);
      else if (an(b)) {
        const M = on(b.key) ? b.key : null;
        M && (M.spaceBefore && v.push(""), Co(e, v, M.commentBefore, false), M.comment && (f = true));
        const U = on(b.value) ? b.value : null;
        U ? (U.comment && (E = U.comment), U.commentBefore && (f = true)) : b.value == null && (M == null ? void 0 : M.comment) && (E = M.comment);
      }
      E && (f = true);
      let C = Li(b, h, () => E = null);
      f || (f = v.length > y || C.includes(`
`)), x < t.length - 1 ? C += "," : e.options.trailingComma && (e.options.lineWidth > 0 && (f || (f = v.reduce((M, U) => M + U.length + 2, 2) + (C.length + 2) > e.options.lineWidth)), f && (C += ",")), E && (C += Qr(C, r, u(E))), v.push(C), y = v.length;
    }
    const { start: g, end: k } = n;
    if (v.length === 0) return g + k;
    if (!f) {
      const x = v.reduce((b, E) => b + E.length + 2, 2);
      f = e.options.lineWidth > 0 && x > e.options.lineWidth;
    }
    if (f) {
      let x = g;
      for (const b of v) x += b ? `
${o}${i}${b}` : `
`;
      return `${x}
${i}${k}`;
    } else return `${g}${c}${v.join(" ")}${c}${k}`;
  }
  function Co({ indent: t, options: { commentString: e } }, n, r, i) {
    if (r && i && (r = r.replace(/^\n+/, "")), r) {
      const o = vr(e(r), t);
      n.push(o.trimStart());
    }
  }
  function ei(t, e) {
    const n = Ht(e) ? e.value : e;
    for (const r of t) if (an(r) && (r.key === e || r.key === n || Ht(r.key) && r.key.value === n)) return r;
  }
  class Vn extends Gd {
    static get tagName() {
      return "tag:yaml.org,2002:map";
    }
    constructor(e) {
      super(Br, e), this.items = [];
    }
    static from(e, n, r) {
      const { keepUndefined: i, replacer: o } = r, c = new this(e), u = (h, f) => {
        if (typeof o == "function") f = o.call(n, h, f);
        else if (Array.isArray(o) && !o.includes(h)) return;
        (f !== void 0 || i) && c.items.push(Kl(h, f, r));
      };
      if (n instanceof Map) for (const [h, f] of n) u(h, f);
      else if (n && typeof n == "object") for (const h of Object.keys(n)) u(h, n[h]);
      return typeof e.sortMapEntries == "function" && c.items.sort(e.sortMapEntries), c;
    }
    add(e, n) {
      var _a2;
      let r;
      an(e) ? r = e : !e || typeof e != "object" || !("key" in e) ? r = new Cn(e, e == null ? void 0 : e.value) : r = new Cn(e.key, e.value);
      const i = ei(this.items, r.key), o = (_a2 = this.schema) == null ? void 0 : _a2.sortMapEntries;
      if (i) {
        if (!n) throw new Error(`Key ${r.key} already set`);
        Ht(i.value) && jd(r.value) ? i.value.value = r.value : i.value = r.value;
      } else if (o) {
        const c = this.items.findIndex((u) => o(r, u) < 0);
        c === -1 ? this.items.push(r) : this.items.splice(c, 0, r);
      } else this.items.push(r);
    }
    delete(e) {
      const n = ei(this.items, e);
      return n ? this.items.splice(this.items.indexOf(n), 1).length > 0 : false;
    }
    get(e, n) {
      var _a2;
      const i = (_a2 = ei(this.items, e)) == null ? void 0 : _a2.value;
      return (!n && Ht(i) ? i.value : i) ?? void 0;
    }
    has(e) {
      return !!ei(this.items, e);
    }
    set(e, n) {
      this.add(new Cn(e, n), true);
    }
    toJSON(e, n, r) {
      const i = r ? new r() : (n == null ? void 0 : n.mapAsMap) ? /* @__PURE__ */ new Map() : {};
      (n == null ? void 0 : n.onCreate) && n.onCreate(i);
      for (const o of this.items) ef(n, i, o);
      return i;
    }
    toString(e, n, r) {
      if (!e) return JSON.stringify(this);
      for (const i of this.items) if (!an(i)) throw new Error(`Map items must all be pairs; found ${JSON.stringify(i)} instead`);
      return !e.allNullValues && this.hasAllNullValues(false) && (e = Object.assign({}, e, {
        allNullValues: true
      })), tf(this, e, {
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
  const $i = {
    collection: "map",
    default: true,
    nodeClass: Vn,
    tag: "tag:yaml.org,2002:map",
    resolve(t, e) {
      return _s(t) || e("Expected a mapping for this tag"), t;
    },
    createNode: (t, e, n) => Vn.from(t, e, n)
  };
  class ii extends Gd {
    static get tagName() {
      return "tag:yaml.org,2002:seq";
    }
    constructor(e) {
      super(Ni, e), this.items = [];
    }
    add(e) {
      this.items.push(e);
    }
    delete(e) {
      const n = Ys(e);
      return typeof n != "number" ? false : this.items.splice(n, 1).length > 0;
    }
    get(e, n) {
      const r = Ys(e);
      if (typeof r != "number") return;
      const i = this.items[r];
      return !n && Ht(i) ? i.value : i;
    }
    has(e) {
      const n = Ys(e);
      return typeof n == "number" && n < this.items.length;
    }
    set(e, n) {
      const r = Ys(e);
      if (typeof r != "number") throw new Error(`Expected a valid index, not ${e}.`);
      const i = this.items[r];
      Ht(i) && jd(n) ? i.value = n : this.items[r] = n;
    }
    toJSON(e, n) {
      const r = [];
      (n == null ? void 0 : n.onCreate) && n.onCreate(r);
      let i = 0;
      for (const o of this.items) r.push(Yn(o, String(i++), n));
      return r;
    }
    toString(e, n, r) {
      return e ? tf(this, e, {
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
            const h = n instanceof Set ? u : String(c++);
            u = i.call(n, h, u);
          }
          o.items.push(ps(u, void 0, r));
        }
      }
      return o;
    }
  }
  function Ys(t) {
    let e = Ht(t) ? t.value : t;
    return e && typeof e == "string" && (e = Number(e)), typeof e == "number" && Number.isInteger(e) && e >= 0 ? e : null;
  }
  const Wi = {
    collection: "seq",
    default: true,
    nodeClass: ii,
    tag: "tag:yaml.org,2002:seq",
    resolve(t, e) {
      return Ss(t) || e("Expected a sequence for this tag"), t;
    },
    createNode: (t, e, n) => ii.from(t, e, n)
  }, Wo = {
    identify: (t) => typeof t == "string",
    default: true,
    tag: "tag:yaml.org,2002:str",
    resolve: (t) => t,
    stringify(t, e, n, r) {
      return e = Object.assign({
        actualString: true
      }, e), Xl(t, e, n, r);
    }
  }, zo = {
    identify: (t) => t == null,
    createNode: () => new st(null),
    default: true,
    tag: "tag:yaml.org,2002:null",
    test: /^(?:~|[Nn]ull|NULL)?$/,
    resolve: () => new st(null),
    stringify: ({ source: t }, e) => typeof t == "string" && zo.test.test(t) ? t : e.options.nullStr
  }, Jl = {
    identify: (t) => typeof t == "boolean",
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,
    resolve: (t) => new st(t[0] === "t" || t[0] === "T"),
    stringify({ source: t, value: e }, n) {
      if (t && Jl.test.test(t)) {
        const r = t[0] === "t" || t[0] === "T";
        if (e === r) return t;
      }
      return e ? n.options.trueStr : n.options.falseStr;
    }
  };
  function sr({ format: t, minFractionDigits: e, tag: n, value: r }) {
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
  const nf = {
    identify: (t) => typeof t == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
    resolve: (t) => t.slice(-3).toLowerCase() === "nan" ? NaN : t[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
    stringify: sr
  }, rf = {
    identify: (t) => typeof t == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "EXP",
    test: /^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,
    resolve: (t) => parseFloat(t),
    stringify(t) {
      const e = Number(t.value);
      return isFinite(e) ? e.toExponential() : sr(t);
    }
  }, sf = {
    identify: (t) => typeof t == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,
    resolve(t) {
      const e = new st(parseFloat(t)), n = t.indexOf(".");
      return n !== -1 && t[t.length - 1] === "0" && (e.minFractionDigits = t.length - n - 1), e;
    },
    stringify: sr
  }, Ho = (t) => typeof t == "bigint" || Number.isInteger(t), Zl = (t, e, n, { intAsBigInt: r }) => r ? BigInt(t) : parseInt(t.substring(e), n);
  function of(t, e, n) {
    const { value: r } = t;
    return Ho(r) && r >= 0 ? n + r.toString(e) : sr(t);
  }
  const af = {
    identify: (t) => Ho(t) && t >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^0o[0-7]+$/,
    resolve: (t, e, n) => Zl(t, 2, 8, n),
    stringify: (t) => of(t, 8, "0o")
  }, lf = {
    identify: Ho,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9]+$/,
    resolve: (t, e, n) => Zl(t, 0, 10, n),
    stringify: sr
  }, cf = {
    identify: (t) => Ho(t) && t >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^0x[0-9a-fA-F]+$/,
    resolve: (t, e, n) => Zl(t, 2, 16, n),
    stringify: (t) => of(t, 16, "0x")
  }, xw = [
    $i,
    Wi,
    Wo,
    zo,
    Jl,
    af,
    lf,
    cf,
    nf,
    rf,
    sf
  ];
  function mu(t) {
    return typeof t == "bigint" || Number.isInteger(t);
  }
  const js = ({ value: t }) => JSON.stringify(t), Tw = [
    {
      identify: (t) => typeof t == "string",
      default: true,
      tag: "tag:yaml.org,2002:str",
      resolve: (t) => t,
      stringify: js
    },
    {
      identify: (t) => t == null,
      createNode: () => new st(null),
      default: true,
      tag: "tag:yaml.org,2002:null",
      test: /^null$/,
      resolve: () => null,
      stringify: js
    },
    {
      identify: (t) => typeof t == "boolean",
      default: true,
      tag: "tag:yaml.org,2002:bool",
      test: /^true$|^false$/,
      resolve: (t) => t === "true",
      stringify: js
    },
    {
      identify: mu,
      default: true,
      tag: "tag:yaml.org,2002:int",
      test: /^-?(?:0|[1-9][0-9]*)$/,
      resolve: (t, e, { intAsBigInt: n }) => n ? BigInt(t) : parseInt(t, 10),
      stringify: ({ value: t }) => mu(t) ? t.toString() : JSON.stringify(t)
    },
    {
      identify: (t) => typeof t == "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      test: /^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,
      resolve: (t) => parseFloat(t),
      stringify: js
    }
  ], Ew = {
    default: true,
    tag: "",
    test: /^/,
    resolve(t, e) {
      return e(`Unresolved plain scalar ${JSON.stringify(t)}`), t;
    }
  }, Aw = [
    $i,
    Wi
  ].concat(Tw, Ew), Ql = {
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
        let h = "";
        for (let f = 0; f < c.length; ++f) h += String.fromCharCode(c[f]);
        u = btoa(h);
      } else throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");
      if (e ?? (e = st.BLOCK_LITERAL), e !== st.QUOTE_DOUBLE) {
        const h = Math.max(r.options.lineWidth - r.indent.length, r.options.minContentWidth), f = Math.ceil(u.length / h), y = new Array(f);
        for (let v = 0, g = 0; v < f; ++v, g += h) y[v] = u.substr(g, h);
        u = y.join(e === st.BLOCK_LITERAL ? `
` : " ");
      }
      return Xl({
        comment: t,
        type: e,
        value: u
      }, r, i, o);
    }
  };
  function uf(t, e) {
    if (Ss(t)) for (let n = 0; n < t.items.length; ++n) {
      let r = t.items[n];
      if (!an(r)) {
        if (_s(r)) {
          r.items.length > 1 && e("Each pair must have its own sequence indicator");
          const i = r.items[0] || new Cn(new st(null));
          if (r.commentBefore && (i.key.commentBefore = i.key.commentBefore ? `${r.commentBefore}
${i.key.commentBefore}` : r.commentBefore), r.comment) {
            const o = i.value ?? i.key;
            o.comment = o.comment ? `${r.comment}
${o.comment}` : r.comment;
          }
          r = i;
        }
        t.items[n] = an(r) ? r : new Cn(r);
      }
    }
    else e("Expected a sequence for this tag");
    return t;
  }
  function df(t, e, n) {
    const { replacer: r } = n, i = new ii(t);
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
      i.items.push(Kl(u, h, n));
    }
    return i;
  }
  const ec = {
    collection: "seq",
    default: false,
    tag: "tag:yaml.org,2002:pairs",
    resolve: uf,
    createNode: df
  };
  class Ai extends ii {
    constructor() {
      super(), this.add = Vn.prototype.add.bind(this), this.delete = Vn.prototype.delete.bind(this), this.get = Vn.prototype.get.bind(this), this.has = Vn.prototype.has.bind(this), this.set = Vn.prototype.set.bind(this), this.tag = Ai.tag;
    }
    toJSON(e, n) {
      if (!n) return super.toJSON(e);
      const r = /* @__PURE__ */ new Map();
      (n == null ? void 0 : n.onCreate) && n.onCreate(r);
      for (const i of this.items) {
        let o, c;
        if (an(i) ? (o = Yn(i.key, "", n), c = Yn(i.value, o, n)) : o = Yn(i, "", n), r.has(o)) throw new Error("Ordered maps must not include duplicate keys");
        r.set(o, c);
      }
      return r;
    }
    static from(e, n, r) {
      const i = df(e, n, r), o = new this();
      return o.items = i.items, o;
    }
  }
  Ai.tag = "tag:yaml.org,2002:omap";
  const tc = {
    collection: "seq",
    identify: (t) => t instanceof Map,
    nodeClass: Ai,
    default: false,
    tag: "tag:yaml.org,2002:omap",
    resolve(t, e) {
      const n = uf(t, e), r = [];
      for (const { key: i } of n.items) Ht(i) && (r.includes(i.value) ? e(`Ordered maps must not include duplicate keys: ${i.value}`) : r.push(i.value));
      return Object.assign(new Ai(), n);
    },
    createNode: (t, e, n) => Ai.from(t, e, n)
  };
  function ff({ value: t, source: e }, n) {
    return e && (t ? hf : pf).test.test(e) ? e : t ? n.options.trueStr : n.options.falseStr;
  }
  const hf = {
    identify: (t) => t === true,
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,
    resolve: () => new st(true),
    stringify: ff
  }, pf = {
    identify: (t) => t === false,
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,
    resolve: () => new st(false),
    stringify: ff
  }, Pw = {
    identify: (t) => typeof t == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
    resolve: (t) => t.slice(-3).toLowerCase() === "nan" ? NaN : t[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
    stringify: sr
  }, Mw = {
    identify: (t) => typeof t == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "EXP",
    test: /^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,
    resolve: (t) => parseFloat(t.replace(/_/g, "")),
    stringify(t) {
      const e = Number(t.value);
      return isFinite(e) ? e.toExponential() : sr(t);
    }
  }, Cw = {
    identify: (t) => typeof t == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,
    resolve(t) {
      const e = new st(parseFloat(t.replace(/_/g, ""))), n = t.indexOf(".");
      if (n !== -1) {
        const r = t.substring(n + 1).replace(/_/g, "");
        r[r.length - 1] === "0" && (e.minFractionDigits = r.length);
      }
      return e;
    },
    stringify: sr
  }, xs = (t) => typeof t == "bigint" || Number.isInteger(t);
  function qo(t, e, n, { intAsBigInt: r }) {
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
  function nc(t, e, n) {
    const { value: r } = t;
    if (xs(r)) {
      const i = r.toString(e);
      return r < 0 ? "-" + n + i.substr(1) : n + i;
    }
    return sr(t);
  }
  const Rw = {
    identify: xs,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "BIN",
    test: /^[-+]?0b[0-1_]+$/,
    resolve: (t, e, n) => qo(t, 2, 2, n),
    stringify: (t) => nc(t, 2, "0b")
  }, Iw = {
    identify: xs,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^[-+]?0[0-7_]+$/,
    resolve: (t, e, n) => qo(t, 1, 8, n),
    stringify: (t) => nc(t, 8, "0")
  }, Lw = {
    identify: xs,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9][0-9_]*$/,
    resolve: (t, e, n) => qo(t, 0, 10, n),
    stringify: sr
  }, Ow = {
    identify: xs,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^[-+]?0x[0-9a-fA-F_]+$/,
    resolve: (t, e, n) => qo(t, 2, 16, n),
    stringify: (t) => nc(t, 16, "0x")
  };
  class Pi extends Vn {
    constructor(e) {
      super(e), this.tag = Pi.tag;
    }
    add(e) {
      let n;
      an(e) ? n = e : e && typeof e == "object" && "key" in e && "value" in e && e.value === null ? n = new Cn(e.key, null) : n = new Cn(e, null), ei(this.items, n.key) || this.items.push(n);
    }
    get(e, n) {
      const r = ei(this.items, e);
      return !n && an(r) ? Ht(r.key) ? r.key.value : r.key : r;
    }
    set(e, n) {
      if (typeof n != "boolean") throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof n}`);
      const r = ei(this.items, e);
      r && !n ? this.items.splice(this.items.indexOf(r), 1) : !r && n && this.items.push(new Cn(e));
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
      if (n && Symbol.iterator in Object(n)) for (let c of n) typeof i == "function" && (c = i.call(n, c, c)), o.items.push(Kl(c, null, r));
      return o;
    }
  }
  Pi.tag = "tag:yaml.org,2002:set";
  const rc = {
    collection: "map",
    identify: (t) => t instanceof Set,
    nodeClass: Pi,
    default: false,
    tag: "tag:yaml.org,2002:set",
    createNode: (t, e, n) => Pi.from(t, e, n),
    resolve(t, e) {
      if (_s(t)) {
        if (t.hasAllNullValues(true)) return Object.assign(new Pi(), t);
        e("Set items must all have null values");
      } else e("Expected a mapping for this tag");
      return t;
    }
  };
  function ic(t, e) {
    const n = t[0], r = n === "-" || n === "+" ? t.substring(1) : t, i = (c) => e ? BigInt(c) : Number(c), o = r.replace(/_/g, "").split(":").reduce((c, u) => c * i(60) + i(u), i(0));
    return n === "-" ? i(-1) * o : o;
  }
  function mf(t) {
    let { value: e } = t, n = (c) => c;
    if (typeof e == "bigint") n = (c) => BigInt(c);
    else if (isNaN(e) || !isFinite(e)) return sr(t);
    let r = "";
    e < 0 && (r = "-", e *= n(-1));
    const i = n(60), o = [
      e % i
    ];
    return e < 60 ? o.unshift(0) : (e = (e - o[0]) / i, o.unshift(e % i), e >= 60 && (e = (e - o[0]) / i, o.unshift(e))), r + o.map((c) => String(c).padStart(2, "0")).join(":").replace(/000000\d*$/, "");
  }
  const gf = {
    identify: (t) => typeof t == "bigint" || Number.isInteger(t),
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "TIME",
    test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,
    resolve: (t, e, { intAsBigInt: n }) => ic(t, n),
    stringify: mf
  }, vf = {
    identify: (t) => typeof t == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "TIME",
    test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,
    resolve: (t) => ic(t, false),
    stringify: mf
  }, Vo = {
    identify: (t) => t instanceof Date,
    default: true,
    tag: "tag:yaml.org,2002:timestamp",
    test: RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),
    resolve(t) {
      const e = t.match(Vo.test);
      if (!e) throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");
      const [, n, r, i, o, c, u] = e.map(Number), h = e[7] ? Number((e[7] + "00").substr(1, 3)) : 0;
      let f = Date.UTC(n, r - 1, i, o || 0, c || 0, u || 0, h);
      const y = e[8];
      if (y && y !== "Z") {
        let v = ic(y, false);
        Math.abs(v) < 30 && (v *= 60), f -= 6e4 * v;
      }
      return new Date(f);
    },
    stringify: ({ value: t }) => (t == null ? void 0 : t.toISOString().replace(/(T00:00:00)?\.000Z$/, "")) ?? ""
  }, gu = [
    $i,
    Wi,
    Wo,
    zo,
    hf,
    pf,
    Rw,
    Iw,
    Lw,
    Ow,
    Pw,
    Mw,
    Cw,
    Ql,
    Sr,
    tc,
    ec,
    rc,
    gf,
    vf,
    Vo
  ], vu = /* @__PURE__ */ new Map([
    [
      "core",
      xw
    ],
    [
      "failsafe",
      [
        $i,
        Wi,
        Wo
      ]
    ],
    [
      "json",
      Aw
    ],
    [
      "yaml11",
      gu
    ],
    [
      "yaml-1.1",
      gu
    ]
  ]), yu = {
    binary: Ql,
    bool: Jl,
    float: sf,
    floatExp: rf,
    floatNaN: nf,
    floatTime: vf,
    int: lf,
    intHex: cf,
    intOct: af,
    intTime: gf,
    map: $i,
    merge: Sr,
    null: zo,
    omap: tc,
    pairs: ec,
    seq: Wi,
    set: rc,
    timestamp: Vo
  }, Fw = {
    "tag:yaml.org,2002:binary": Ql,
    "tag:yaml.org,2002:merge": Sr,
    "tag:yaml.org,2002:omap": tc,
    "tag:yaml.org,2002:pairs": ec,
    "tag:yaml.org,2002:set": rc,
    "tag:yaml.org,2002:timestamp": Vo
  };
  function Ca(t, e, n) {
    const r = vu.get(e);
    if (r && !t) return n && !r.includes(Sr) ? r.concat(Sr) : r.slice();
    let i = r;
    if (!i) if (Array.isArray(t)) i = [];
    else {
      const o = Array.from(vu.keys()).filter((c) => c !== "yaml11").map((c) => JSON.stringify(c)).join(", ");
      throw new Error(`Unknown schema "${e}"; use one of ${o} or define customTags array`);
    }
    if (Array.isArray(t)) for (const o of t) i = i.concat(o);
    else typeof t == "function" && (i = t(i.slice()));
    return n && (i = i.concat(Sr)), i.reduce((o, c) => {
      const u = typeof c == "string" ? yu[c] : c;
      if (!u) {
        const h = JSON.stringify(c), f = Object.keys(yu).map((y) => JSON.stringify(y)).join(", ");
        throw new Error(`Unknown custom tag ${h}; use one of ${f}`);
      }
      return o.includes(u) || o.push(u), o;
    }, []);
  }
  const Dw = (t, e) => t.key < e.key ? -1 : t.key > e.key ? 1 : 0;
  class sc {
    constructor({ compat: e, customTags: n, merge: r, resolveKnownTags: i, schema: o, sortMapEntries: c, toStringDefaults: u }) {
      this.compat = Array.isArray(e) ? Ca(e, "compat") : e ? Ca(null, e) : null, this.name = typeof o == "string" && o || "core", this.knownTags = i ? Fw : {}, this.tags = Ca(n, this.name, r), this.toStringOptions = u ?? null, Object.defineProperty(this, Br, {
        value: $i
      }), Object.defineProperty(this, dr, {
        value: Wo
      }), Object.defineProperty(this, Ni, {
        value: Wi
      }), this.sortMapEntries = typeof c == "function" ? c : c === true ? Dw : null;
    }
    clone() {
      const e = Object.create(sc.prototype, Object.getOwnPropertyDescriptors(this));
      return e.tags = this.tags.slice(), e;
    }
  }
  function Nw(t, e) {
    var _a2;
    const n = [];
    let r = e.directives === true;
    if (e.directives !== false && t.directives) {
      const h = t.directives.toString(t);
      h ? (n.push(h), r = true) : t.directives.docStart && (r = true);
    }
    r && n.push("---");
    const i = Kd(t, e), { commentString: o } = i.options;
    if (t.commentBefore) {
      n.length !== 1 && n.unshift("");
      const h = o(t.commentBefore);
      n.unshift(vr(h, ""));
    }
    let c = false, u = null;
    if (t.contents) {
      if (on(t.contents)) {
        if (t.contents.spaceBefore && r && n.push(""), t.contents.commentBefore) {
          const y = o(t.contents.commentBefore);
          n.push(vr(y, ""));
        }
        i.forceBlockIndent = !!t.comment, u = t.contents.comment;
      }
      const h = u ? void 0 : () => c = true;
      let f = Li(t.contents, i, () => u = null, h);
      u && (f += Qr(f, "", o(u))), (f[0] === "|" || f[0] === ">") && n[n.length - 1] === "---" ? n[n.length - 1] = `--- ${f}` : n.push(f);
    } else n.push(Li(t.contents, i));
    if ((_a2 = t.directives) == null ? void 0 : _a2.docEnd) if (t.comment) {
      const h = o(t.comment);
      h.includes(`
`) ? (n.push("..."), n.push(vr(h, ""))) : n.push(`... ${h}`);
    } else n.push("...");
    else {
      let h = t.comment;
      h && c && (h = h.replace(/^\n+/, "")), h && ((!c || u) && n[n.length - 1] !== "" && n.push(""), n.push(vr(o(h), "")));
    }
    return n.join(`
`) + `
`;
  }
  class Ts {
    constructor(e, n, r) {
      this.commentBefore = null, this.comment = null, this.errors = [], this.warnings = [], Object.defineProperty(this, jn, {
        value: wl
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
      (r == null ? void 0 : r._directives) ? (this.directives = r._directives.atDocument(), this.directives.yaml.explicit && (c = this.directives.yaml.version)) : this.directives = new Mn({
        version: c
      }), this.setSchema(c, r), this.contents = e === void 0 ? null : this.createNode(e, i, r);
    }
    clone() {
      const e = Object.create(Ts.prototype, {
        [jn]: {
          value: wl
        }
      });
      return e.commentBefore = this.commentBefore, e.comment = this.comment, e.errors = this.errors.slice(), e.warnings = this.warnings.slice(), e.options = Object.assign({}, this.options), this.directives && (e.directives = this.directives.clone()), e.schema = this.schema.clone(), e.contents = on(this.contents) ? this.contents.clone(e.schema) : this.contents, this.range && (e.range = this.range.slice()), e;
    }
    add(e) {
      pi(this.contents) && this.contents.add(e);
    }
    addIn(e, n) {
      pi(this.contents) && this.contents.addIn(e, n);
    }
    createAlias(e, n) {
      if (!e.anchor) {
        const r = Vd(this);
        e.anchor = !n || r.has(n) ? Yd(n || "a", r) : n;
      }
      return new Gl(e.anchor);
    }
    createNode(e, n, r) {
      let i;
      if (typeof n == "function") e = n.call({
        "": e
      }, "", e), i = n;
      else if (Array.isArray(n)) {
        const E = (M) => typeof M == "number" || M instanceof String || M instanceof Number, C = n.filter(E).map(String);
        C.length > 0 && (n = n.concat(C)), i = n;
      } else r === void 0 && n && (r = n, n = void 0);
      const { aliasDuplicateObjects: o, anchorPrefix: c, flow: u, keepUndefined: h, onTagObj: f, tag: y } = r ?? {}, { onAnchor: v, setAnchors: g, sourceObjects: k } = dw(this, c || "a"), x = {
        aliasDuplicateObjects: o ?? true,
        keepUndefined: h ?? false,
        onAnchor: v,
        onTagObj: f,
        replacer: i,
        schema: this.schema,
        sourceObjects: k
      }, b = ps(e, y, x);
      return u && rn(b) && (b.flow = true), g(), b;
    }
    createPair(e, n, r = {}) {
      const i = this.createNode(e, null, r), o = this.createNode(n, null, r);
      return new Cn(i, o);
    }
    delete(e) {
      return pi(this.contents) ? this.contents.delete(e) : false;
    }
    deleteIn(e) {
      return Ji(e) ? this.contents == null ? false : (this.contents = null, true) : pi(this.contents) ? this.contents.deleteIn(e) : false;
    }
    get(e, n) {
      return rn(this.contents) ? this.contents.get(e, n) : void 0;
    }
    getIn(e, n) {
      return Ji(e) ? !n && Ht(this.contents) ? this.contents.value : this.contents : rn(this.contents) ? this.contents.getIn(e, n) : void 0;
    }
    has(e) {
      return rn(this.contents) ? this.contents.has(e) : false;
    }
    hasIn(e) {
      return Ji(e) ? this.contents !== void 0 : rn(this.contents) ? this.contents.hasIn(e) : false;
    }
    set(e, n) {
      this.contents == null ? this.contents = Mo(this.schema, [
        e
      ], n) : pi(this.contents) && this.contents.set(e, n);
    }
    setIn(e, n) {
      Ji(e) ? this.contents = n : this.contents == null ? this.contents = Mo(this.schema, Array.from(e), n) : pi(this.contents) && this.contents.setIn(e, n);
    }
    setSchema(e, n = {}) {
      typeof e == "number" && (e = String(e));
      let r;
      switch (e) {
        case "1.1":
          this.directives ? this.directives.yaml.version = "1.1" : this.directives = new Mn({
            version: "1.1"
          }), r = {
            resolveKnownTags: false,
            schema: "yaml-1.1"
          };
          break;
        case "1.2":
        case "next":
          this.directives ? this.directives.yaml.version = e : this.directives = new Mn({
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
      else if (r) this.schema = new sc(Object.assign(r, n));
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
      }, h = Yn(this.contents, n ?? "", u);
      if (typeof o == "function") for (const { count: f, res: y } of u.anchors.values()) o(y, f);
      return typeof c == "function" ? ki(c, {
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
      return Nw(this, e);
    }
  }
  function pi(t) {
    if (rn(t)) return true;
    throw new Error("Expected a YAML collection as document contents");
  }
  class yf extends Error {
    constructor(e, n, r, i) {
      super(), this.name = e, this.code = r, this.message = i, this.pos = n;
    }
  }
  class Zi extends yf {
    constructor(e, n, r) {
      super("YAMLParseError", e, n, r);
    }
  }
  class Uw extends yf {
    constructor(e, n, r) {
      super("YAMLWarning", e, n, r);
    }
  }
  const bu = (t, e) => (n) => {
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
      const h = n.linePos[1];
      (h == null ? void 0 : h.line) === r && h.col > i && (u = Math.max(1, Math.min(h.col - i, 80 - o)));
      const f = " ".repeat(o) + "^".repeat(u);
      n.message += `:

${c}
${f}
`;
    }
  };
  function Oi(t, { flow: e, indicator: n, next: r, offset: i, onError: o, parentIndent: c, startOnNewline: u }) {
    let h = false, f = u, y = u, v = "", g = "", k = false, x = false, b = null, E = null, C = null, M = null, U = null, T = null, L = null;
    for (const W of t) switch (x && (W.type !== "space" && W.type !== "newline" && W.type !== "comma" && o(W.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), x = false), b && (f && W.type !== "comment" && W.type !== "newline" && o(b, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), b = null), W.type) {
      case "space":
        !e && (n !== "doc-start" || (r == null ? void 0 : r.type) !== "flow-collection") && W.source.includes("	") && (b = W), y = true;
        break;
      case "comment": {
        y || o(W, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
        const he = W.source.substring(1) || " ";
        v ? v += g + he : v = he, g = "", f = false;
        break;
      }
      case "newline":
        f ? v ? v += W.source : (!T || n !== "seq-item-ind") && (h = true) : g += W.source, f = true, k = true, (E || C) && (M = W), y = true;
        break;
      case "anchor":
        E && o(W, "MULTIPLE_ANCHORS", "A node can have at most one anchor"), W.source.endsWith(":") && o(W.offset + W.source.length - 1, "BAD_ALIAS", "Anchor ending in : is ambiguous", true), E = W, L ?? (L = W.offset), f = false, y = false, x = true;
        break;
      case "tag": {
        C && o(W, "MULTIPLE_TAGS", "A node can have at most one tag"), C = W, L ?? (L = W.offset), f = false, y = false, x = true;
        break;
      }
      case n:
        (E || C) && o(W, "BAD_PROP_ORDER", `Anchors and tags must be after the ${W.source} indicator`), T && o(W, "UNEXPECTED_TOKEN", `Unexpected ${W.source} in ${e ?? "collection"}`), T = W, f = n === "seq-item-ind" || n === "explicit-key-ind", y = false;
        break;
      case "comma":
        if (e) {
          U && o(W, "UNEXPECTED_TOKEN", `Unexpected , in ${e}`), U = W, f = false, y = false;
          break;
        }
      default:
        o(W, "UNEXPECTED_TOKEN", `Unexpected ${W.type} token`), f = false, y = false;
    }
    const O = t[t.length - 1], z = O ? O.offset + O.source.length : i;
    return x && r && r.type !== "space" && r.type !== "newline" && r.type !== "comma" && (r.type !== "scalar" || r.source !== "") && o(r.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), b && (f && b.indent <= c || (r == null ? void 0 : r.type) === "block-map" || (r == null ? void 0 : r.type) === "block-seq") && o(b, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), {
      comma: U,
      found: T,
      spaceBefore: h,
      comment: v,
      hasNewline: k,
      anchor: E,
      tag: C,
      newlineAfterProp: M,
      end: z,
      start: L ?? z
    };
  }
  function ms(t) {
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
          if (ms(e.key) || ms(e.value)) return true;
        }
        return false;
      default:
        return true;
    }
  }
  function xl(t, e, n) {
    if ((e == null ? void 0 : e.type) === "flow-collection") {
      const r = e.end[0];
      r.indent === t && (r.source === "]" || r.source === "}") && ms(e) && n(r, "BAD_INDENT", "Flow end indicator should be more indented than parent", true);
    }
  }
  function bf(t, e, n) {
    const { uniqueKeys: r } = t.options;
    if (r === false) return false;
    const i = typeof r == "function" ? r : (o, c) => o === c || Ht(o) && Ht(c) && o.value === c.value;
    return e.some((o) => i(o.key, n));
  }
  const wu = "All mapping items must start at the same column";
  function Bw({ composeNode: t, composeEmptyNode: e }, n, r, i, o) {
    var _a2;
    const c = (o == null ? void 0 : o.nodeClass) ?? Vn, u = new c(n.schema);
    n.atRoot && (n.atRoot = false);
    let h = r.offset, f = null;
    for (const y of r.items) {
      const { start: v, key: g, sep: k, value: x } = y, b = Oi(v, {
        indicator: "explicit-key-ind",
        next: g ?? (k == null ? void 0 : k[0]),
        offset: h,
        onError: i,
        parentIndent: r.indent,
        startOnNewline: true
      }), E = !b.found;
      if (E) {
        if (g && (g.type === "block-seq" ? i(h, "BLOCK_AS_IMPLICIT_KEY", "A block sequence may not be used as an implicit map key") : "indent" in g && g.indent !== r.indent && i(h, "BAD_INDENT", wu)), !b.anchor && !b.tag && !k) {
          f = b.end, b.comment && (u.comment ? u.comment += `
` + b.comment : u.comment = b.comment);
          continue;
        }
        (b.newlineAfterProp || ms(g)) && i(g ?? v[v.length - 1], "MULTILINE_IMPLICIT_KEY", "Implicit keys need to be on a single line");
      } else ((_a2 = b.found) == null ? void 0 : _a2.indent) !== r.indent && i(h, "BAD_INDENT", wu);
      n.atKey = true;
      const C = b.end, M = g ? t(n, g, b, i) : e(n, C, v, null, b, i);
      n.schema.compat && xl(r.indent, g, i), n.atKey = false, bf(n, u.items, M) && i(C, "DUPLICATE_KEY", "Map keys must be unique");
      const U = Oi(k ?? [], {
        indicator: "map-value-ind",
        next: x,
        offset: M.range[2],
        onError: i,
        parentIndent: r.indent,
        startOnNewline: !g || g.type === "block-scalar"
      });
      if (h = U.end, U.found) {
        E && ((x == null ? void 0 : x.type) === "block-map" && !U.hasNewline && i(h, "BLOCK_AS_IMPLICIT_KEY", "Nested mappings are not allowed in compact mappings"), n.options.strict && b.start < U.found.offset - 1024 && i(M.range, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));
        const T = x ? t(n, x, U, i) : e(n, h, k, null, U, i);
        n.schema.compat && xl(r.indent, x, i), h = T.range[2];
        const L = new Cn(M, T);
        n.options.keepSourceTokens && (L.srcToken = y), u.items.push(L);
      } else {
        E && i(M.range, "MISSING_CHAR", "Implicit map keys need to be followed by map values"), U.comment && (M.comment ? M.comment += `
` + U.comment : M.comment = U.comment);
        const T = new Cn(M);
        n.options.keepSourceTokens && (T.srcToken = y), u.items.push(T);
      }
    }
    return f && f < h && i(f, "IMPOSSIBLE", "Map comment with trailing content"), u.range = [
      r.offset,
      h,
      f ?? h
    ], u;
  }
  function $w({ composeNode: t, composeEmptyNode: e }, n, r, i, o) {
    const c = (o == null ? void 0 : o.nodeClass) ?? ii, u = new c(n.schema);
    n.atRoot && (n.atRoot = false), n.atKey && (n.atKey = false);
    let h = r.offset, f = null;
    for (const { start: y, value: v } of r.items) {
      const g = Oi(y, {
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
      const k = v ? t(n, v, g, i) : e(n, g.end, y, null, g, i);
      n.schema.compat && xl(r.indent, v, i), h = k.range[2], u.items.push(k);
    }
    return u.range = [
      r.offset,
      h,
      f ?? h
    ], u;
  }
  function Es(t, e, n, r) {
    let i = "";
    if (t) {
      let o = false, c = "";
      for (const u of t) {
        const { source: h, type: f } = u;
        switch (f) {
          case "space":
            o = true;
            break;
          case "comment": {
            n && !o && r(u, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
            const y = h.substring(1) || " ";
            i ? i += c + y : i = y, c = "";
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
  const Ra = "Block collections are not allowed within flow collections", Ia = (t) => t && (t.type === "block-map" || t.type === "block-seq");
  function Ww({ composeNode: t, composeEmptyNode: e }, n, r, i, o) {
    var _a2;
    const c = r.start.source === "{", u = c ? "flow map" : "flow sequence", h = (o == null ? void 0 : o.nodeClass) ?? (c ? Vn : ii), f = new h(n.schema);
    f.flow = true;
    const y = n.atRoot;
    y && (n.atRoot = false), n.atKey && (n.atKey = false);
    let v = r.offset + r.start.source.length;
    for (let E = 0; E < r.items.length; ++E) {
      const C = r.items[E], { start: M, key: U, sep: T, value: L } = C, O = Oi(M, {
        flow: u,
        indicator: "explicit-key-ind",
        next: U ?? (T == null ? void 0 : T[0]),
        offset: v,
        onError: i,
        parentIndent: r.indent,
        startOnNewline: false
      });
      if (!O.found) {
        if (!O.anchor && !O.tag && !T && !L) {
          E === 0 && O.comma ? i(O.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${u}`) : E < r.items.length - 1 && i(O.start, "UNEXPECTED_TOKEN", `Unexpected empty item in ${u}`), O.comment && (f.comment ? f.comment += `
` + O.comment : f.comment = O.comment), v = O.end;
          continue;
        }
        !c && n.options.strict && ms(U) && i(U, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
      }
      if (E === 0) O.comma && i(O.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${u}`);
      else if (O.comma || i(O.start, "MISSING_CHAR", `Missing , between ${u} items`), O.comment) {
        let z = "";
        e: for (const W of M) switch (W.type) {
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
          an(W) && (W = W.value ?? W.key), W.comment ? W.comment += `
` + z : W.comment = z, O.comment = O.comment.substring(z.length + 1);
        }
      }
      if (!c && !T && !O.found) {
        const z = L ? t(n, L, O, i) : e(n, O.end, T, null, O, i);
        f.items.push(z), v = z.range[2], Ia(L) && i(z.range, "BLOCK_IN_FLOW", Ra);
      } else {
        n.atKey = true;
        const z = O.end, W = U ? t(n, U, O, i) : e(n, z, M, null, O, i);
        Ia(U) && i(W.range, "BLOCK_IN_FLOW", Ra), n.atKey = false;
        const he = Oi(T ?? [], {
          flow: u,
          indicator: "map-value-ind",
          next: L,
          offset: W.range[2],
          onError: i,
          parentIndent: r.indent,
          startOnNewline: false
        });
        if (he.found) {
          if (!c && !O.found && n.options.strict) {
            if (T) for (const Q of T) {
              if (Q === he.found) break;
              if (Q.type === "newline") {
                i(Q, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
                break;
              }
            }
            O.start < he.found.offset - 1024 && i(he.found, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit flow sequence key");
          }
        } else L && ("source" in L && ((_a2 = L.source) == null ? void 0 : _a2[0]) === ":" ? i(L, "MISSING_CHAR", `Missing space after : in ${u}`) : i(he.start, "MISSING_CHAR", `Missing , or : between ${u} items`));
        const me = L ? t(n, L, he, i) : he.found ? e(n, he.end, T, null, he, i) : null;
        me ? Ia(L) && i(me.range, "BLOCK_IN_FLOW", Ra) : he.comment && (W.comment ? W.comment += `
` + he.comment : W.comment = he.comment);
        const we = new Cn(W, me);
        if (n.options.keepSourceTokens && (we.srcToken = C), c) {
          const Q = f;
          bf(n, Q.items, W) && i(z, "DUPLICATE_KEY", "Map keys must be unique"), Q.items.push(we);
        } else {
          const Q = new Vn(n.schema);
          Q.flow = true, Q.items.push(we);
          const pe = (me ?? W).range;
          Q.range = [
            W.range[0],
            pe[1],
            pe[2]
          ], f.items.push(Q);
        }
        v = me ? me.range[2] : he.end;
      }
    }
    const g = c ? "}" : "]", [k, ...x] = r.end;
    let b = v;
    if ((k == null ? void 0 : k.source) === g) b = k.offset + k.source.length;
    else {
      const E = u[0].toUpperCase() + u.substring(1), C = y ? `${E} must end with a ${g}` : `${E} in block collection must be sufficiently indented and end with a ${g}`;
      i(v, y ? "MISSING_CHAR" : "BAD_INDENT", C), k && k.source.length !== 1 && x.unshift(k);
    }
    if (x.length > 0) {
      const E = Es(x, b, n.options.strict, i);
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
  function La(t, e, n, r, i, o) {
    const c = n.type === "block-map" ? Bw(t, e, n, r, o) : n.type === "block-seq" ? $w(t, e, n, r, o) : Ww(t, e, n, r, o), u = c.constructor;
    return i === "!" || i === u.tagName ? (c.tag = u.tagName, c) : (i && (c.tag = i), c);
  }
  function zw(t, e, n, r, i) {
    var _a2;
    const o = r.tag, c = o ? e.directives.tagName(o.source, (g) => i(o, "TAG_RESOLVE_FAILED", g)) : null;
    if (n.type === "block-seq") {
      const { anchor: g, newlineAfterProp: k } = r, x = g && o ? g.offset > o.offset ? g : o : g ?? o;
      x && (!k || k.offset < x.offset) && i(x, "MISSING_CHAR", "Missing newline after block sequence props");
    }
    const u = n.type === "block-map" ? "map" : n.type === "block-seq" ? "seq" : n.start.source === "{" ? "map" : "seq";
    if (!o || !c || c === "!" || c === Vn.tagName && u === "map" || c === ii.tagName && u === "seq") return La(t, e, n, i, c);
    let h = e.schema.tags.find((g) => g.tag === c && g.collection === u);
    if (!h) {
      const g = e.schema.knownTags[c];
      if ((g == null ? void 0 : g.collection) === u) e.schema.tags.push(Object.assign({}, g, {
        default: false
      })), h = g;
      else return g ? i(o, "BAD_COLLECTION_TYPE", `${g.tag} used for ${u} collection, but expects ${g.collection ?? "scalar"}`, true) : i(o, "TAG_RESOLVE_FAILED", `Unresolved tag: ${c}`, true), La(t, e, n, i, c);
    }
    const f = La(t, e, n, i, c, h), y = ((_a2 = h.resolve) == null ? void 0 : _a2.call(h, f, (g) => i(o, "TAG_RESOLVE_FAILED", g), e.options)) ?? f, v = on(y) ? y : new st(y);
    return v.range = f.range, v.tag = c, (h == null ? void 0 : h.format) && (v.format = h.format), v;
  }
  function Hw(t, e, n) {
    const r = e.offset, i = qw(e, t.options.strict, n);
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
    const o = i.mode === ">" ? st.BLOCK_FOLDED : st.BLOCK_LITERAL, c = e.source ? Vw(e.source) : [];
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
        type: o,
        comment: i.comment,
        range: [
          r,
          E,
          E
        ]
      };
    }
    let h = e.indent + i.indent, f = e.offset + i.length, y = 0;
    for (let b = 0; b < u; ++b) {
      const [E, C] = c[b];
      if (C === "" || C === "\r") i.indent === 0 && E.length > h && (h = E.length);
      else {
        E.length < h && n(f + E.length, "MISSING_CHAR", "Block scalars with more-indented leading empty lines must use an explicit indentation indicator"), i.indent === 0 && (h = E.length), y = b, h === 0 && !t.atRoot && n(f, "BAD_INDENT", "Block scalar values in collections must be indented");
        break;
      }
      f += E.length + C.length + 1;
    }
    for (let b = c.length - 1; b >= u; --b) c[b][0].length > h && (u = b + 1);
    let v = "", g = "", k = false;
    for (let b = 0; b < y; ++b) v += c[b][0].slice(h) + `
`;
    for (let b = y; b < u; ++b) {
      let [E, C] = c[b];
      f += E.length + C.length + 1;
      const M = C[C.length - 1] === "\r";
      if (M && (C = C.slice(0, -1)), C && E.length < h) {
        const T = `Block scalar lines must not be less indented than their ${i.indent ? "explicit indentation indicator" : "first line"}`;
        n(f - C.length - (M ? 2 : 1), "BAD_INDENT", T), E = "";
      }
      o === st.BLOCK_LITERAL ? (v += g + E.slice(h) + C, g = `
`) : E.length > h || C[0] === "	" ? (g === " " ? g = `
` : !k && g === `
` && (g = `

`), v += g + E.slice(h) + C, g = `
`, k = true) : C === "" ? g === `
` ? v += `
` : g = `
` : (v += g + C, g = " ", k = false);
    }
    switch (i.chomp) {
      case "-":
        break;
      case "+":
        for (let b = u; b < c.length; ++b) v += `
` + c[b][0].slice(h);
        v[v.length - 1] !== `
` && (v += `
`);
        break;
      default:
        v += `
`;
    }
    const x = r + i.length + e.source.length;
    return {
      value: v,
      type: o,
      comment: i.comment,
      range: [
        r,
        x,
        x
      ]
    };
  }
  function qw({ offset: t, props: e }, n, r) {
    if (e[0].type !== "block-scalar-header") return r(e[0], "IMPOSSIBLE", "Block scalar header not found"), null;
    const { source: i } = e[0], o = i[0];
    let c = 0, u = "", h = -1;
    for (let g = 1; g < i.length; ++g) {
      const k = i[g];
      if (!u && (k === "-" || k === "+")) u = k;
      else {
        const x = Number(k);
        !c && x ? c = x : h === -1 && (h = t + g);
      }
    }
    h !== -1 && r(h, "UNEXPECTED_TOKEN", `Block scalar header includes extra characters: ${i}`);
    let f = false, y = "", v = i.length;
    for (let g = 1; g < e.length; ++g) {
      const k = e[g];
      switch (k.type) {
        case "space":
          f = true;
        case "newline":
          v += k.source.length;
          break;
        case "comment":
          n && !f && r(k, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters"), v += k.source.length, y = k.source.substring(1);
          break;
        case "error":
          r(k, "UNEXPECTED_TOKEN", k.message), v += k.source.length;
          break;
        default: {
          const x = `Unexpected token in block scalar header: ${k.type}`;
          r(k, "UNEXPECTED_TOKEN", x);
          const b = k.source;
          b && typeof b == "string" && (v += b.length);
        }
      }
    }
    return {
      mode: o,
      indent: c,
      chomp: u,
      comment: y,
      length: v
    };
  }
  function Vw(t) {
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
  function Yw(t, e, n) {
    const { offset: r, type: i, source: o, end: c } = t;
    let u, h;
    const f = (g, k, x) => n(r + g, k, x);
    switch (i) {
      case "scalar":
        u = st.PLAIN, h = jw(o, f);
        break;
      case "single-quoted-scalar":
        u = st.QUOTE_SINGLE, h = Gw(o, f);
        break;
      case "double-quoted-scalar":
        u = st.QUOTE_DOUBLE, h = Xw(o, f);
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
    const y = r + o.length, v = Es(c, y, e, n);
    return {
      value: h,
      type: u,
      comment: v.comment,
      range: [
        r,
        y,
        v.offset
      ]
    };
  }
  function jw(t, e) {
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
    return n && e(0, "BAD_SCALAR_START", `Plain value cannot start with ${n}`), wf(t);
  }
  function Gw(t, e) {
    return (t[t.length - 1] !== "'" || t.length === 1) && e(t.length, "MISSING_CHAR", "Missing closing 'quote"), wf(t.slice(1, -1)).replace(/''/g, "'");
  }
  function wf(t) {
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
  function Xw(t, e) {
    let n = "";
    for (let r = 1; r < t.length - 1; ++r) {
      const i = t[r];
      if (!(i === "\r" && t[r + 1] === `
`)) if (i === `
`) {
        const { fold: o, offset: c } = Kw(t, r);
        n += o, r = c;
      } else if (i === "\\") {
        let o = t[++r];
        const c = Jw[o];
        if (c) n += c;
        else if (o === `
`) for (o = t[r + 1]; o === " " || o === "	"; ) o = t[++r + 1];
        else if (o === "\r" && t[r + 1] === `
`) for (o = t[++r + 1]; o === " " || o === "	"; ) o = t[++r + 1];
        else if (o === "x" || o === "u" || o === "U") {
          const u = o === "x" ? 2 : o === "u" ? 4 : 8;
          n += Zw(t, r + 1, u, e), r += u;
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
  function Kw(t, e) {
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
  const Jw = {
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
  function Zw(t, e, n, r) {
    const i = t.substr(e, n), c = i.length === n && /^[0-9a-fA-F]+$/.test(i) ? parseInt(i, 16) : NaN;
    try {
      return String.fromCodePoint(c);
    } catch {
      const u = t.substr(e - 2, n + 2);
      return r(e - 2, "BAD_DQ_ESCAPE", `Invalid escape sequence ${u}`), u;
    }
  }
  function kf(t, e, n, r) {
    const { value: i, type: o, comment: c, range: u } = e.type === "block-scalar" ? Hw(t, e, r) : Yw(e, t.options.strict, r), h = n ? t.directives.tagName(n.source, (v) => r(n, "TAG_RESOLVE_FAILED", v)) : null;
    let f;
    t.options.stringKeys && t.atKey ? f = t.schema[dr] : h ? f = Qw(t.schema, i, h, n, r) : e.type === "scalar" ? f = e0(t, i, e, r) : f = t.schema[dr];
    let y;
    try {
      const v = f.resolve(i, (g) => r(n ?? e, "TAG_RESOLVE_FAILED", g), t.options);
      y = Ht(v) ? v : new st(v);
    } catch (v) {
      const g = v instanceof Error ? v.message : String(v);
      r(n ?? e, "TAG_RESOLVE_FAILED", g), y = new st(i);
    }
    return y.range = u, y.source = i, o && (y.type = o), h && (y.tag = h), f.format && (y.format = f.format), c && (y.comment = c), y;
  }
  function Qw(t, e, n, r, i) {
    var _a2;
    if (n === "!") return t[dr];
    const o = [];
    for (const u of t.tags) if (!u.collection && u.tag === n) if (u.default && u.test) o.push(u);
    else return u;
    for (const u of o) if ((_a2 = u.test) == null ? void 0 : _a2.test(e)) return u;
    const c = t.knownTags[n];
    return c && !c.collection ? (t.tags.push(Object.assign({}, c, {
      default: false,
      test: void 0
    })), c) : (i(r, "TAG_RESOLVE_FAILED", `Unresolved tag: ${n}`, n !== "tag:yaml.org,2002:str"), t[dr]);
  }
  function e0({ atKey: t, directives: e, schema: n }, r, i, o) {
    const c = n.tags.find((u) => {
      var _a2;
      return (u.default === true || t && u.default === "key") && ((_a2 = u.test) == null ? void 0 : _a2.test(r));
    }) || n[dr];
    if (n.compat) {
      const u = n.compat.find((h) => {
        var _a2;
        return h.default && ((_a2 = h.test) == null ? void 0 : _a2.test(r));
      }) ?? n[dr];
      if (c.tag !== u.tag) {
        const h = e.tagString(c.tag), f = e.tagString(u.tag), y = `Value may be parsed as either ${h} or ${f}`;
        o(i, "TAG_RESOLVE_FAILED", y, true);
      }
    }
    return c;
  }
  function t0(t, e, n) {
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
  const n0 = {
    composeNode: _f,
    composeEmptyNode: oc
  };
  function _f(t, e, n, r) {
    const i = t.atKey, { spaceBefore: o, comment: c, anchor: u, tag: h } = n;
    let f, y = true;
    switch (e.type) {
      case "alias":
        f = r0(t, e, r), (u || h) && r(e, "ALIAS_PROPS", "An alias node must not specify any properties");
        break;
      case "scalar":
      case "single-quoted-scalar":
      case "double-quoted-scalar":
      case "block-scalar":
        f = kf(t, e, h, r), u && (f.anchor = u.source.substring(1));
        break;
      case "block-map":
      case "block-seq":
      case "flow-collection":
        try {
          f = zw(n0, t, e, n, r), u && (f.anchor = u.source.substring(1));
        } catch (v) {
          const g = v instanceof Error ? v.message : String(v);
          r(e, "RESOURCE_EXHAUSTION", g);
        }
        break;
      default: {
        const v = e.type === "error" ? e.message : `Unsupported token (type: ${e.type})`;
        r(e, "UNEXPECTED_TOKEN", v), y = false;
      }
    }
    return f ?? (f = oc(t, e.offset, void 0, null, n, r)), u && f.anchor === "" && r(u, "BAD_ALIAS", "Anchor cannot be an empty string"), i && t.options.stringKeys && (!Ht(f) || typeof f.value != "string" || f.tag && f.tag !== "tag:yaml.org,2002:str") && r(h ?? e, "NON_STRING_KEY", "With stringKeys, all keys must be strings"), o && (f.spaceBefore = true), c && (e.type === "scalar" && e.source === "" ? f.comment = c : f.commentBefore = c), t.options.keepSourceTokens && y && (f.srcToken = e), f;
  }
  function oc(t, e, n, r, { spaceBefore: i, comment: o, anchor: c, tag: u, end: h }, f) {
    const y = {
      type: "scalar",
      offset: t0(e, n, r),
      indent: -1,
      source: ""
    }, v = kf(t, y, u, f);
    return c && (v.anchor = c.source.substring(1), v.anchor === "" && f(c, "BAD_ALIAS", "Anchor cannot be an empty string")), i && (v.spaceBefore = true), o && (v.comment = o, v.range[2] = h), v;
  }
  function r0({ options: t }, { offset: e, source: n, end: r }, i) {
    const o = new Gl(n.substring(1));
    o.source === "" && i(e, "BAD_ALIAS", "Alias cannot be an empty string"), o.source.endsWith(":") && i(e + n.length - 1, "BAD_ALIAS", "Alias ending in : is ambiguous", true);
    const c = e + n.length, u = Es(r, c, t.strict, i);
    return o.range = [
      e,
      c,
      u.offset
    ], u.comment && (o.comment = u.comment), o;
  }
  function i0(t, e, { offset: n, start: r, value: i, end: o }, c) {
    const u = Object.assign({
      _directives: e
    }, t), h = new Ts(void 0, u), f = {
      atKey: false,
      atRoot: true,
      directives: h.directives,
      options: h.options,
      schema: h.schema
    }, y = Oi(r, {
      indicator: "doc-start",
      next: i ?? (o == null ? void 0 : o[0]),
      offset: n,
      onError: c,
      parentIndent: 0,
      startOnNewline: true
    });
    y.found && (h.directives.docStart = true, i && (i.type === "block-map" || i.type === "block-seq") && !y.hasNewline && c(y.end, "MISSING_CHAR", "Block collection cannot start on same line with directives-end marker")), h.contents = i ? _f(f, i, y, c) : oc(f, y.end, r, null, y, c);
    const v = h.contents.range[2], g = Es(o, v, false, c);
    return g.comment && (h.comment = g.comment), h.range = [
      n,
      v,
      g.offset
    ], h;
  }
  function ji(t) {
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
  function ku(t) {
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
  class s0 {
    constructor(e = {}) {
      this.doc = null, this.atDirectives = false, this.prelude = [], this.errors = [], this.warnings = [], this.onError = (n, r, i, o) => {
        const c = ji(n);
        o ? this.warnings.push(new Uw(c, r, i)) : this.errors.push(new Zi(c, r, i));
      }, this.directives = new Mn({
        version: e.version || "1.2"
      }), this.options = e;
    }
    decorate(e, n) {
      const { comment: r, afterEmptyLine: i } = ku(this.prelude);
      if (r) {
        const o = e.contents;
        if (n) e.comment = e.comment ? `${e.comment}
${r}` : r;
        else if (i || e.directives.docStart || !o) e.commentBefore = r;
        else if (rn(o) && !o.flow && o.items.length > 0) {
          let c = o.items[0];
          an(c) && (c = c.key);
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
        comment: ku(this.prelude).comment,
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
            const o = ji(e);
            o[0] += n, this.onError(o, "BAD_DIRECTIVE", r, i);
          }), this.prelude.push(e.source), this.atDirectives = true;
          break;
        case "document": {
          const n = i0(this.options, this.directives, e, this.onError);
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
          const n = e.source ? `${e.message}: ${JSON.stringify(e.source)}` : e.message, r = new Zi(ji(e), "UNEXPECTED_TOKEN", n);
          this.atDirectives || !this.doc ? this.errors.push(r) : this.doc.errors.push(r);
          break;
        }
        case "doc-end": {
          if (!this.doc) {
            const r = "Unexpected doc-end without preceding document";
            this.errors.push(new Zi(ji(e), "UNEXPECTED_TOKEN", r));
            break;
          }
          this.doc.directives.docEnd = true;
          const n = Es(e.end, e.offset + e.source.length, this.doc.options.strict, this.onError);
          if (this.decorate(this.doc, true), n.comment) {
            const r = this.doc.comment;
            this.doc.comment = r ? `${r}
${n.comment}` : n.comment;
          }
          this.doc.range[2] = n.offset;
          break;
        }
        default:
          this.errors.push(new Zi(ji(e), "UNEXPECTED_TOKEN", `Unsupported token ${e.type}`));
      }
    }
    *end(e = false, n = -1) {
      if (this.doc) this.decorate(this.doc, true), yield this.doc, this.doc = null;
      else if (e) {
        const r = Object.assign({
          _directives: this.directives
        }, this.options), i = new Ts(void 0, r);
        this.atDirectives && this.onError(n, "MISSING_CHAR", "Missing directives-end indicator line"), i.range = [
          0,
          n,
          n
        ], this.decorate(i, false), yield i;
      }
    }
  }
  const Sf = "\uFEFF", xf = "", Tf = "", Tl = "";
  function o0(t) {
    switch (t) {
      case Sf:
        return "byte-order-mark";
      case xf:
        return "doc-mode";
      case Tf:
        return "flow-error-end";
      case Tl:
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
  function Qn(t) {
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
  const _u = new Set("0123456789ABCDEFabcdef"), a0 = new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"), Gs = new Set(",[]{}"), l0 = new Set(` ,[]{}
\r	`), Oa = (t) => !t || l0.has(t);
  class c0 {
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
        if ((r === "---" || r === "...") && Qn(this.buffer[e + 3])) return -1;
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
      if (e[0] === Sf && (yield* this.pushCount(1), e = e.substring(1)), e[0] === "%") {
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
      return yield xf, yield* this.parseLineStart();
    }
    *parseLineStart() {
      const e = this.charAt(0);
      if (!e && !this.atEnd) return this.setNext("line-start");
      if (e === "-" || e === ".") {
        if (!this.atEnd && !this.hasChars(4)) return this.setNext("line-start");
        const n = this.peek(3);
        if ((n === "---" || n === "...") && Qn(this.charAt(3))) return yield* this.pushCount(3), this.indentValue = 0, this.indentNext = 0, n === "---" ? "doc" : "stream";
      }
      return this.indentValue = yield* this.pushSpaces(false), this.indentNext > this.indentValue && !Qn(this.charAt(1)) && (this.indentNext = this.indentValue), yield* this.parseBlockStart();
    }
    *parseBlockStart() {
      const [e, n] = this.peek(2);
      if (!n && !this.atEnd) return this.setNext("block-start");
      if ((e === "-" || e === "?" || e === ":") && Qn(n)) {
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
          return yield* this.pushUntil(Oa), "doc";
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
      if ((r !== -1 && r < this.indentNext && i[0] !== "#" || r === 0 && (i.startsWith("---") || i.startsWith("...")) && Qn(i[3])) && !(r === this.indentNext - 1 && this.flowLevel === 1 && (i[0] === "]" || i[0] === "}"))) return this.flowLevel = 0, yield Tf, yield* this.parseLineStart();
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
          return yield* this.pushUntil(Oa), "flow";
        case '"':
        case "'":
          return this.flowKey = true, yield* this.parseQuotedScalar();
        case ":": {
          const c = this.charAt(1);
          if (this.flowKey || Qn(c) || c === ",") return this.flowKey = false, yield* this.pushCount(1), yield* this.pushSpaces(true), "flow";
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
      return yield* this.pushUntil((n) => Qn(n) || n === "#");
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
      return yield Tl, yield* this.pushToIndex(e + 1, true), yield* this.parseLineStart();
    }
    *parsePlainScalar() {
      const e = this.flowLevel > 0;
      let n = this.pos - 1, r = this.pos - 1, i;
      for (; i = this.buffer[++r]; ) if (i === ":") {
        const o = this.buffer[r + 1];
        if (Qn(o) || e && Gs.has(o)) break;
        n = r;
      } else if (Qn(i)) {
        let o = this.buffer[r + 1];
        if (i === "\r" && (o === `
` ? (r += 1, i = `
`, o = this.buffer[r + 1]) : n = r), o === "#" || e && Gs.has(o)) break;
        if (i === `
`) {
          const c = this.continueScalar(r + 1);
          if (c === -1) break;
          r = Math.max(r, c - 2);
        }
      } else {
        if (e && Gs.has(i)) break;
        n = r;
      }
      return !i && !this.atEnd ? this.setNext("plain-scalar") : (yield Tl, yield* this.pushToIndex(n + 1, true), e ? "flow" : "doc");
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
          return (yield* this.pushUntil(Oa)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
        case "-":
        case "?":
        case ":": {
          const e = this.flowLevel > 0, n = this.charAt(1);
          if (Qn(n) || e && Gs.has(n)) return e ? this.flowKey && (this.flowKey = false) : this.indentNext = this.indentValue + 1, (yield* this.pushCount(1)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
        }
      }
      return 0;
    }
    *pushTag() {
      if (this.charAt(1) === "<") {
        let e = this.pos + 2, n = this.buffer[e];
        for (; !Qn(n) && n !== ">"; ) n = this.buffer[++e];
        return yield* this.pushToIndex(n === ">" ? e + 1 : e, false);
      } else {
        let e = this.pos + 1, n = this.buffer[e];
        for (; n; ) if (a0.has(n)) n = this.buffer[++e];
        else if (n === "%" && _u.has(this.buffer[e + 1]) && _u.has(this.buffer[e + 2])) n = this.buffer[e += 3];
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
  class u0 {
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
  function Fr(t, e) {
    for (let n = 0; n < t.length; ++n) if (t[n].type === e) return true;
    return false;
  }
  function Su(t) {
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
  function Ef(t) {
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
  function Xs(t) {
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
  function mi(t) {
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
  function xu(t) {
    if (t.start.type === "flow-seq-start") for (const e of t.items) e.sep && !e.value && !Fr(e.start, "explicit-key-ind") && !Fr(e.sep, "map-value-ind") && (e.key && (e.value = e.key), delete e.key, Ef(e.value) ? e.value.end ? Array.prototype.push.apply(e.value.end, e.sep) : e.value.end = e.sep : Array.prototype.push.apply(e.start, e.sep), delete e.sep);
  }
  class d0 {
    constructor(e) {
      this.atNewLine = true, this.atScalar = false, this.indent = 0, this.offset = 0, this.onKeyLine = false, this.stack = [], this.source = "", this.type = "", this.lexer = new c0(), this.onNewLine = e;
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
      const n = o0(e);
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
        switch (n.type === "block-scalar" ? n.indent = "indent" in r ? r.indent : 0 : n.type === "flow-collection" && r.type === "document" && (n.indent = 0), n.type === "flow-collection" && xu(n), r.type) {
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
          i && !i.sep && !i.value && i.start.length > 0 && Su(i.start) === -1 && (n.indent === 0 || i.start.every((o) => o.type !== "comment" || o.indent < n.indent)) && (r.type === "document" ? r.end = i.start : r.items.push({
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
          Su(e.start) !== -1 ? (yield* this.pop(), yield* this.step()) : e.start.push(this.sourceToken);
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
        const n = Xs(this.peek(2)), r = mi(n);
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
            else if (Fr(n.sep, "map-value-ind")) this.stack.push({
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
            else if (Ef(n.key) && !Fr(n.sep, "newline")) {
              const c = mi(n.start), u = n.key, h = n.sep;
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
            } else o.length > 0 ? n.sep = n.sep.concat(o, this.sourceToken) : n.sep.push(this.sourceToken);
            else if (Fr(n.start, "newline")) Object.assign(n, {
              key: null,
              sep: [
                this.sourceToken
              ]
            });
            else {
              const c = mi(n.start);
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
            }) : Fr(n.sep, "map-value-ind") ? this.stack.push({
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
                if (!n.explicitKey && n.sep && !Fr(n.sep, "newline")) {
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
          n.value || Fr(n.start, "seq-item-ind") ? e.items.push({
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
          const i = Xs(r), o = mi(i);
          xu(e);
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
          const n = Xs(e), r = mi(n);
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
          const n = Xs(e), r = mi(n);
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
  function f0(t) {
    const e = t.prettyErrors !== false;
    return {
      lineCounter: t.lineCounter || e && new u0() || null,
      prettyErrors: e
    };
  }
  function h0(t, e = {}) {
    const { lineCounter: n, prettyErrors: r } = f0(e), i = new d0(n == null ? void 0 : n.addNewLine), o = new s0(e);
    let c = null;
    for (const u of o.compose(i.parse(t), true, t.length)) if (!c) c = u;
    else if (c.options.logLevel !== "silent") {
      c.errors.push(new Zi(u.range.slice(0, 2), "MULTIPLE_DOCS", "Source contains multiple documents; please use YAML.parseAllDocuments()"));
      break;
    }
    return r && n && (c.errors.forEach(bu(t, n)), c.warnings.forEach(bu(t, n))), c;
  }
  function Mi(t, e, n) {
    let r;
    const i = h0(t, n);
    if (!i) return null;
    if (i.warnings.forEach((o) => Jd(i.options.logLevel, o)), i.errors.length > 0) {
      if (i.options.logLevel !== "silent") throw i.errors[0];
      i.errors = [];
    }
    return i.toJS(Object.assign({
      reviver: r
    }, n));
  }
  function El(t, e, n) {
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
    return ks(t) && !r ? t.toString(n) : new Ts(t, r, n).toString(n);
  }
  const p0 = (() => {
    const t = new Uint32Array(256);
    for (let e = 0; e < 256; e++) {
      let n = e;
      for (let r = 0; r < 8; r++) n = n & 1 ? 3988292384 ^ n >>> 1 : n >>> 1;
      t[e] = n >>> 0;
    }
    return t;
  })();
  function m0(t) {
    let e = 4294967295;
    for (let n = 0; n < t.length; n++) e = p0[(e ^ t[n]) & 255] ^ e >>> 8;
    return (e ^ 4294967295) >>> 0;
  }
  function g0(t) {
    const e = t.getHours() << 11 | t.getMinutes() << 5 | Math.floor(t.getSeconds() / 2), n = Math.max(1980, t.getFullYear()) - 1980 << 9 | t.getMonth() + 1 << 5 | t.getDate();
    return [
      e,
      n
    ];
  }
  function v0(t, e = /* @__PURE__ */ new Date()) {
    const n = new TextEncoder(), [r, i] = g0(e), o = [], c = [];
    let u = 0;
    for (const [k, x] of t) {
      const b = n.encode(k), E = m0(x), C = new Uint8Array(30 + b.length), M = new DataView(C.buffer);
      M.setUint32(0, 67324752, true), M.setUint16(4, 20, true), M.setUint16(6, 2048, true), M.setUint16(8, 0, true), M.setUint16(10, r, true), M.setUint16(12, i, true), M.setUint32(14, E, true), M.setUint32(18, x.length, true), M.setUint32(22, x.length, true), M.setUint16(26, b.length, true), C.set(b, 30);
      const U = new Uint8Array(46 + b.length), T = new DataView(U.buffer);
      T.setUint32(0, 33639248, true), T.setUint16(4, 20, true), T.setUint16(6, 20, true), T.setUint16(8, 2048, true), T.setUint16(10, 0, true), T.setUint16(12, r, true), T.setUint16(14, i, true), T.setUint32(16, E, true), T.setUint32(20, x.length, true), T.setUint32(24, x.length, true), T.setUint16(28, b.length, true), T.setUint32(42, u, true), U.set(b, 46), o.push(C, x), c.push(U), u += C.length + x.length;
    }
    const h = c.reduce((k, x) => k + x.length, 0), f = new Uint8Array(22), y = new DataView(f.buffer);
    y.setUint32(0, 101010256, true), y.setUint16(8, t.length, true), y.setUint16(10, t.length, true), y.setUint32(12, h, true), y.setUint32(16, u, true);
    const v = new Uint8Array(u + h + f.length);
    let g = 0;
    for (const k of [
      ...o,
      ...c,
      f
    ]) v.set(k, g), g += k.length;
    return v;
  }
  const Af = (t) => t.length > 4 && t[0] === 80 && t[1] === 75 && t[2] === 3 && t[3] === 4;
  async function y0(t) {
    const e = new Blob([
      t
    ]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
    return new Uint8Array(await new Response(e).arrayBuffer());
  }
  async function b0(t) {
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
      const h = e.getUint16(i + 10, true), f = e.getUint32(i + 20, true), y = e.getUint16(i + 28, true), v = e.getUint16(i + 30, true), g = e.getUint16(i + 32, true), k = e.getUint32(i + 42, true), x = o.decode(t.subarray(i + 46, i + 46 + y)), b = k + 30 + e.getUint16(k + 26, true) + e.getUint16(k + 28, true), E = t.subarray(b, b + f);
      x.endsWith("/") || (h === 0 ? c.set(x, E.slice()) : h === 8 && c.set(x, await y0(E))), i += 46 + y + v + g;
    }
    return c;
  }
  const Pf = "MICROPOLIS-GAME.yml", Mf = "city.cty", Cf = "city.mop", Rf = 27120, w0 = `# MICROPOLIS-GAME.yml: a Micropolis game, saved with everything about how it was being played.
# It is an instance of the micropolis-game skill (skills/micropolis-game in MicropolisCore): the
# city is city.cty, the standard SimCity file any SimCity plays; city.mop adds each tile's tile
# set. Recorded play, snapshots and the journal go in the folders this file names.
`, k0 = (t) => w0 + El(t, {
    lineWidth: 100
  });
  function _0(t, e, n = []) {
    const r = new TextEncoder();
    return [
      [
        Pf,
        r.encode(k0(t))
      ],
      [
        Mf,
        e.slice(0, Rf)
      ],
      [
        Cf,
        e
      ],
      ...n
    ];
  }
  const Fa = (t, e, n = []) => v0(_0(t, e, n));
  async function Da(t) {
    var _a2, _b2;
    if (!Af(t)) return {
      game: null,
      city: t,
      files: /* @__PURE__ */ new Map()
    };
    const e = await b0(t), n = e.get(Pf), r = n ? Mi(new TextDecoder().decode(n)) : null, i = e.get(((_a2 = r == null ? void 0 : r.city) == null ? void 0 : _a2.tiles) ?? Cf) ?? e.get(((_b2 = r == null ? void 0 : r.city) == null ? void 0 : _b2.file) ?? Mf) ?? null;
    return {
      game: r,
      city: i,
      files: e
    };
  }
  const Na = (t) => `${t.trim().replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "city"}.micropolis.zip`, ao = [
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
  ], Yo = (t) => ao.find((e) => e.id === t) ?? null;
  function S0(t, e) {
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
  const x0 = 0.5;
  function Tu(t) {
    const e = parseInt(t.slice(1), 16), n = e >> 16 & 255, r = e >> 8 & 255, i = e & 255;
    return (255 << 24 | i << 16 | r << 8 | n) >>> 0;
  }
  const Al = "micropolis-map-overlay";
  function T0() {
    var _a2, _b2;
    try {
      return ((_b2 = Yo((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Al))) == null ? void 0 : _b2.id) ?? "";
    } catch {
      return "";
    }
  }
  const er = Rt({
    id: T0()
  });
  function Qi(t) {
    var _a2;
    er.id = ((_a2 = Yo(t)) == null ? void 0 : _a2.id) ?? "";
    try {
      er.id ? localStorage.setItem(Al, er.id) : localStorage.removeItem(Al);
    } catch {
    }
  }
  const E0 = "Micropolis City - Don Hopkins' Web Edition";
  function Pl(t, e = crypto.randomUUID(), n) {
    var _a2;
    const r = K, i = (_a2 = r.simulator) == null ? void 0 : _a2.micropolis, o = r.mapCamera, c = {
      ...o ? {
        view: {
          panX: Ua(o.panX),
          panY: Ua(o.panY),
          zoom: Ua(o.zoom, 4)
        }
      } : {},
      tool: Dt.activeToolId,
      speed: r.speedId,
      paused: r.simPaused,
      tile_set: r.tileSet,
      overlay: er.id || void 0,
      panels: JSON.parse(Ky()),
      tool_palette: {
        shown: en.shown,
        width: en.width
      }
    }, u = r.messageLog.slice(-500).map((h) => ({
      year: h.year,
      month: h.month,
      index: h.index,
      text: cs(h.index),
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
      saved_by: E0,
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
  const Ua = (t, e = 2) => Math.round(t * 10 ** e) / 10 ** e;
  function If(t) {
    const e = t.ui ?? {}, n = K.simulator;
    if (e.panels) try {
      Jy(JSON.stringify(e.panels));
    } catch {
    }
    e.tool_palette && (e.tool_palette.shown !== en.shown && to(), vi(e.tool_palette.width ?? null)), typeof e.tile_set == "number" && n && (n.setTileSet(e.tile_set), Ll(e.tile_set)), e.overlay !== void 0 && Qi(e.overlay ?? ""), e.tool && Dt.setActiveTool(e.tool), e.speed && Di(e.speed).id === e.speed && $t.dispatch(`sim.speed.${e.speed}`, {
      source: "panel"
    }), typeof e.paused == "boolean" && n && n.setPaused(e.paused), e.view && K.setMapCamera(e.view);
  }
  var A0 = te('<li class="svelte-1m9rd6u"><button type="button" role="option" title="Click to see it; double-click to load it"><span class="city-name svelte-1m9rd6u"> </span> <span class="facts svelte-1m9rd6u"> </span></button></li>'), P0 = te("<dt>Score</dt><dd> </dd>", 1), M0 = te("<dt>Level</dt><dd> </dd>", 1), C0 = te("<dt>Speed</dt><dd> </dd>", 1), R0 = te("<dt>Tile set</dt><dd> </dd>", 1), I0 = te("<dt>Overlay</dt><dd> </dd>", 1), L0 = te("<dt>Messages</dt><dd> </dd>", 1), O0 = te("<!> <!> <!> <!> <!> <!>", 1), F0 = te('<div class="detail svelte-1m9rd6u"><dl class="rows"><dt>Saved</dt> <dd> </dd> <!></dl> <div class="buttons svelte-1m9rd6u"><button type="button" class="primary svelte-1m9rd6u">Load</button> <button type="button" class="svelte-1m9rd6u">Overwrite</button> <button type="button" class="svelte-1m9rd6u">Download</button> <button type="button" class="danger svelte-1m9rd6u">Delete</button></div></div>'), D0 = te('<ul class="saved svelte-1m9rd6u" role="listbox" aria-label="Saved games"></ul> <!>', 1), N0 = te('<p class="none">No games saved yet.</p>'), U0 = te("<option> </option>"), B0 = te("<option> </option>"), $0 = te('<option>Load scenario or city\u2026</option><optgroup label="Scenarios"></optgroup><hr/><optgroup label="Cities"></optgroup>', 1), W0 = te('<p class="note svelte-1m9rd6u" role="status"> </p>'), z0 = te('<div data-panel-body="city"><section class="group"><h3 class="group-title">This city</h3> <div class="indent stack svelte-1m9rd6u"><label class="name-row svelte-1m9rd6u"><span>Name:</span> <input type="text" class="svelte-1m9rd6u"/></label> <div class="buttons svelte-1m9rd6u"><button type="button" class="primary svelte-1m9rd6u" title="Save the game in this browser, as a new saved game">Save in browser</button> <button type="button" title="The city as a standard .cty file, which any SimCity plays" class="svelte-1m9rd6u">Download City</button> <button type="button" title="The whole game as a zip: the city, the panels, the view and the rest, as you have it now" class="svelte-1m9rd6u">Download Game</button> <button type="button" class="svelte-1m9rd6u">Open file\u2026</button></div> <input type="file" accept=".cty,.mop,.zip,application/zip,application/octet-stream" hidden=""/></div></section> <section class="group"><h3 class="group-title">Saved in this browser</h3> <!></section> <section class="group"><h3 class="group-title">Start over</h3> <div class="indent stack svelte-1m9rd6u"><select aria-label="Load scenario or city" class="svelte-1m9rd6u"><!></select> <button type="button" class="svelte-1m9rd6u">New random city</button></div></section> <!></div>');
  function H0(t, e) {
    kt(e, true);
    let n = X(Rt([])), r = X(""), i = X(null), o = X(null), c = X("");
    const u = () => K.attachedSimulator, h = le(() => {
      var _a2;
      return (((_a2 = u()) == null ? void 0 : _a2.cityFileNames) ?? []).map((G) => {
        const ce = G.split("/").pop().replace(/\.cty$/, ""), j = ce.startsWith("scenario_"), qe = ce.replace(/^scenario_/, "").replace(/_/g, " ").replace(/\b\w/g, (We) => We.toUpperCase());
        return {
          path: G,
          name: qe,
          scenario: j
        };
      }).sort((G, ce) => Number(ce.scenario) - Number(G.scenario) || G.name.localeCompare(ce.name));
    }), f = le(() => a(h).filter((G) => G.scenario)), y = le(() => a(h).filter((G) => !G.scenario));
    async function v() {
      try {
        I(n, await tw(), true);
      } catch {
        I(i, "This browser will not keep cities.");
      }
    }
    Wr(() => {
      v(), I(r, K.cityName || "", true);
    });
    function g(G, ce) {
      const j = u();
      j && (ce && j.micropolis && j.micropolis.setCityName(ce), j.syncMapViews(), j.render(), K.syncFromEngine(), K.poke.bumpMap(), I(r, K.cityName || a(r), true), I(i, `Loaded ${G}.`));
    }
    let k = null;
    const x = () => a(r).trim() || K.cityName || "My City";
    function b() {
      const G = x(), ce = Pl(G, k == null ? void 0 : k.id, k);
      return k = ce, ce;
    }
    function E(G, ce) {
      const j = new Set(a(n).filter((ze) => ze.id !== ce).map((ze) => ze.name.toLowerCase()));
      if (!j.has(G.toLowerCase())) return G;
      const qe = G.replace(/\s+\d+$/, "");
      let We = 2;
      for (; j.has(`${qe} ${We}`.toLowerCase()); ) We++;
      return `${qe} ${We}`;
    }
    async function C(G) {
      const ce = u();
      if (!(ce == null ? void 0 : ce.micropolis) || !ce.micropolisengine) return;
      const j = ce.micropolis, qe = G ? G.name : E(x()), We = {
        ...b(),
        name: qe
      }, ze = await nw({
        ...G ? {
          id: G.id
        } : {},
        name: qe,
        year: K.cityYear,
        month: K.cityMonth,
        population: Number(j.cityPop),
        funds: Number(j.totalFunds),
        bytes: Fa(We, ro(ce.micropolisengine, j))
      });
      I(i, G ? `Saved over ${qe}.` : `Saved ${qe} in this browser.`, true), await v(), await O(ze.id);
    }
    const M = () => C();
    let U = X(null), T = X(null);
    const L = le(() => a(n).find((G) => G.id === a(U)) ?? null);
    async function O(G) {
      I(U, G, true), I(T, null);
      const ce = await Pa(G);
      !ce || a(U) !== G || I(T, ce.game ? Mi(ce.game) : (await Da(ce.bytes)).game, true);
    }
    async function z() {
      var _a2;
      if (!a(U)) return;
      const G = (_a2 = a(L)) == null ? void 0 : _a2.name;
      await rw(a(U)), I(U, null), I(T, null), await v(), I(i, `Deleted ${G}.`);
    }
    async function W(G) {
      const ce = u(), j = await Pa(G);
      if (!(ce == null ? void 0 : ce.micropolis) || !ce.micropolisengine || !j) return;
      const qe = await Da(j.bytes), We = qe.game ?? (j.game ? Mi(j.game) : null);
      if (!qe.city || !bl(ce.micropolisengine, ce.micropolis, qe.city)) {
        I(i, `Could not load ${j.name}.`);
        return;
      }
      g(j.name, j.name), he(We);
    }
    function he(G) {
      k = G, G && If(G);
    }
    async function me(G) {
      const ce = await Pa(G);
      ce && (Af(ce.bytes) ? qs(ce.bytes, Na(ce.name)) : qs(Fa(ce.game ? Mi(ce.game) : Pl(ce.name), ce.bytes), Na(ce.name)));
    }
    function we() {
      const G = u();
      !(G == null ? void 0 : G.micropolis) || !G.micropolisengine || qs(ro(G.micropolisengine, G.micropolis).slice(0, Rf), iw(x()));
    }
    function Q() {
      const G = u();
      !(G == null ? void 0 : G.micropolis) || !G.micropolisengine || qs(Fa(b(), ro(G.micropolisengine, G.micropolis)), Na(x()));
    }
    async function pe(G) {
      var _a2;
      const ce = u();
      if (!G || !(ce == null ? void 0 : ce.micropolis) || !ce.micropolisengine) return;
      let j;
      try {
        j = await Da(new Uint8Array(await G.arrayBuffer()));
      } catch {
        I(i, `${G.name} is not a city or a game.`);
        return;
      }
      const qe = ((_a2 = j.game) == null ? void 0 : _a2.name) ?? G.name.replace(/(\.micropolis)?\.(zip|cty|mop)$/i, "").replace(/[_-]+/g, " ");
      if (!j.city || !bl(ce.micropolisengine, ce.micropolis, j.city)) {
        I(i, `${G.name} is not a city or a game.`);
        return;
      }
      g(G.name, qe), he(j.game);
    }
    function Pe(G) {
      const ce = u();
      if (!(ce == null ? void 0 : ce.micropolis) || !G) return;
      const j = a(h).find((We) => We.path === G), qe = j ? j.scenario ? `the ${j.name} scenario` : j.name : G;
      k = null, ce.micropolis.loadCity(G) ? g(qe, j == null ? void 0 : j.name) : I(i, `Could not load ${G}.`), I(c, "");
    }
    async function ye() {
      k = null, await $t.dispatch("city.generate-random", {
        source: "panel"
      }), g("a new random city");
    }
    var Ue = z0(), se = P(Ue), be = A(P(se), 2), ke = P(be), ie = A(P(ke), 2);
    Wt(ie), S(ke);
    var fe = A(ke, 2), q = P(fe), ge = A(q, 2), Le = A(ge, 2), Ee = A(Le, 2);
    S(fe);
    var H = A(fe, 2);
    sn(H, (G) => I(o, G), () => a(o)), S(be), S(se);
    var Ae = A(se, 2), Re = A(P(Ae), 2);
    {
      var Qe = (G) => {
        var ce = D0(), j = vt(ce);
        ut(j, 21, () => a(n), (ze) => ze.id, (ze, et) => {
          var rt = A0(), Y = P(rt);
          let _e;
          var $e = P(Y), Ve = P($e, true);
          S($e);
          var at = A($e, 2), ft = P(at);
          S(at), S(Y), S(rt), de((Me, Se, lt) => {
            _e = ct(Y, 1, "open svelte-1m9rd6u", null, _e, {
              selected: a(U) === a(et).id
            }), ve(Y, "aria-selected", a(U) === a(et).id), ee(Ve, a(et).name), ee(ft, `${Me ?? ""} \xB7 pop. ${Se ?? ""} \xB7 ${lt ?? ""}`);
          }, [
            () => Vl(a(et).month, a(et).year),
            () => is(a(et).population),
            () => Or(a(et).funds)
          ]), J("click", Y, () => O(a(et).id)), J("dblclick", Y, () => W(a(et).id)), V(ze, rt);
        }), S(j);
        var qe = A(j, 2);
        {
          var We = (ze) => {
            var et = F0(), rt = P(et), Y = A(P(rt), 2), _e = P(Y, true);
            S(Y);
            var $e = A(Y, 2);
            {
              var Ve = (qt) => {
                const ht = le(() => a(T));
                var jt = O0(), Jt = vt(jt);
                {
                  var Kt = (ot) => {
                    var Oe = P0(), Vt = A(vt(Oe)), un = P(Vt, true);
                    S(Vt), de((fn) => ee(un, fn), [
                      () => is(a(ht).city.score)
                    ]), V(ot, Oe);
                  };
                  Ie(Jt, (ot) => {
                    a(ht).city.score !== void 0 && ot(Kt);
                  });
                }
                var tt = A(Jt, 2);
                {
                  var Gt = (ot) => {
                    var Oe = M0(), Vt = A(vt(Oe)), un = P(Vt, true);
                    S(Vt), de((fn) => ee(un, fn), [
                      () => {
                        var _a2;
                        return ((_a2 = ko.find((fn) => fn.value === a(ht).city.level)) == null ? void 0 : _a2.label) ?? a(ht).city.level;
                      }
                    ]), V(ot, Oe);
                  };
                  Ie(tt, (ot) => {
                    a(ht).city.level !== void 0 && ot(Gt);
                  });
                }
                var ln = A(tt, 2);
                {
                  var dn = (ot) => {
                    var Oe = C0(), Vt = A(vt(Oe)), un = P(Vt);
                    S(Vt), de((fn) => ee(un, `${fn ?? ""}${a(ht).ui.paused ? ", paused" : ""}`), [
                      () => Di(a(ht).ui.speed).label
                    ]), V(ot, Oe);
                  };
                  Ie(ln, (ot) => {
                    var _a2;
                    ((_a2 = a(ht).ui) == null ? void 0 : _a2.speed) && ot(dn);
                  });
                }
                var cn = A(ln, 2);
                {
                  var Zt = (ot) => {
                    var Oe = R0(), Vt = A(vt(Oe)), un = P(Vt, true);
                    S(Vt), de(() => {
                      var _a2;
                      return ee(un, ((_a2 = tr[a(ht).ui.tile_set]) == null ? void 0 : _a2.label) ?? a(ht).ui.tile_set);
                    }), V(ot, Oe);
                  };
                  Ie(cn, (ot) => {
                    var _a2;
                    ((_a2 = a(ht).ui) == null ? void 0 : _a2.tile_set) !== void 0 && ot(Zt);
                  });
                }
                var Pn = A(cn, 2);
                {
                  var Tn = (ot) => {
                    var Oe = I0(), Vt = A(vt(Oe)), un = P(Vt, true);
                    S(Vt), de((fn) => ee(un, fn), [
                      () => {
                        var _a2;
                        return ((_a2 = Yo(a(ht).ui.overlay)) == null ? void 0 : _a2.label) ?? a(ht).ui.overlay;
                      }
                    ]), V(ot, Oe);
                  };
                  Ie(Pn, (ot) => {
                    var _a2;
                    ((_a2 = a(ht).ui) == null ? void 0 : _a2.overlay) && ot(Tn);
                  });
                }
                var Gn = A(Pn, 2);
                {
                  var yn = (ot) => {
                    var Oe = L0(), Vt = A(vt(Oe)), un = P(Vt, true);
                    S(Vt), de((fn) => ee(un, fn), [
                      () => is(a(ht).messages.length)
                    ]), V(ot, Oe);
                  };
                  Ie(Gn, (ot) => {
                    var _a2;
                    ((_a2 = a(ht).messages) == null ? void 0 : _a2.length) && ot(yn);
                  });
                }
                V(qt, jt);
              };
              Ie($e, (qt) => {
                a(T) && qt(Ve);
              });
            }
            S(rt);
            var at = A(rt, 2), ft = P(at), Me = A(ft, 2), Se = A(Me, 2), lt = A(Se, 2);
            S(at), S(et), de((qt) => {
              ee(_e, qt), ve(Me, "title", `Save the game as it is now over ${a(L).name ?? ""}`);
            }, [
              () => new Date(a(L).savedAt).toLocaleString()
            ]), J("click", ft, () => W(a(L).id)), J("click", Me, () => C(a(L))), J("click", Se, () => me(a(L).id)), J("click", lt, z), V(ze, et);
          };
          Ie(qe, (ze) => {
            a(L) && ze(We);
          });
        }
        V(G, ce);
      }, ne = (G) => {
        var ce = N0();
        V(G, ce);
      };
      Ie(Re, (G) => {
        a(n).length ? G(Qe) : G(ne, -1);
      });
    }
    S(Ae);
    var D = A(Ae, 2), Z = A(P(D), 2), re = P(Z);
    Dp(re, () => {
      var G = P(re), ce = $0(), j = vt(ce);
      j.value = j.__value = "";
      var qe = A(j);
      ut(qe, 21, () => a(f), (ze) => ze.path, (ze, et) => {
        var rt = U0(), Y = P(rt, true);
        S(rt);
        var _e = {};
        de(() => {
          ee(Y, a(et).name), _e !== (_e = a(et).path) && (rt.value = (rt.__value = a(et).path) ?? "");
        }), V(ze, rt);
      }), S(qe);
      var We = A(qe, 2);
      ut(We, 21, () => a(y), (ze) => ze.path, (ze, et) => {
        var rt = B0(), Y = P(rt, true);
        S(rt);
        var _e = {};
        de(() => {
          ee(Y, a(et).name), _e !== (_e = a(et).path) && (rt.value = (rt.__value = a(et).path) ?? "");
        }), V(ze, rt);
      }), S(We), V(G, ce);
    });
    var Fe = A(re, 2);
    S(Z), S(D);
    var Ce = A(D, 2);
    {
      var Je = (G) => {
        var ce = W0(), j = P(ce, true);
        S(ce), de(() => ee(j, a(i))), V(G, ce);
      };
      Ie(Ce, (G) => {
        a(i) && G(Je);
      });
    }
    S(Ue), de(() => ve(ie, "placeholder", K.cityName || "My City")), Np(ie, () => a(r), (G) => I(r, G)), J("click", q, M), J("click", ge, we), J("click", Le, Q), J("click", Ee, () => {
      var _a2;
      return (_a2 = a(o)) == null ? void 0 : _a2.click();
    }), J("change", H, (G) => {
      var _a2;
      return pe((_a2 = G.currentTarget.files) == null ? void 0 : _a2[0]);
    }), J("change", re, () => Pe(a(c))), Op(re, () => a(c), (G) => I(c, G)), J("click", Fe, ye), V(t, Ue), _t();
  }
  tn([
    "click",
    "change",
    "dblclick"
  ]);
  const Ci = {
    helicopter: 2,
    monster: 5,
    tornado: 6
  }, q0 = {
    21: Ci.monster,
    22: Ci.tornado,
    41: Ci.helicopter
  }, V0 = (t) => q0[t.index] ?? null, Lf = (t) => t.important || Vp.has(t.index), Y0 = (t) => Hu.has(t.index), Gi = () => K.messageLog.filter(Lf), Mr = Rt({
    at: null
  }), qn = {
    get list() {
      return Gi();
    },
    get index() {
      const t = Gi().length;
      return Mr.at === null ? t - 1 : Math.min(Mr.at, t - 1);
    },
    get current() {
      return Gi()[this.index] ?? null;
    },
    get following() {
      return Mr.at === null;
    },
    previous() {
      const t = this.index;
      t > 0 && (Mr.at = t - 1);
    },
    next() {
      const t = this.index, e = Gi().length;
      Mr.at = t + 1 >= e - 1 ? null : t + 1;
    },
    newest() {
      Mr.at = null;
    },
    hold(t) {
      t >= 0 && (Mr.at = t);
    },
    show(t) {
      const e = Gi();
      for (let n = e.length - 1; n >= 0; n--) if (e[n].index === t) return Mr.at = n === e.length - 1 ? null : n, true;
      return false;
    }
  };
  var j0 = te('<button type="button" class="svelte-1dqtq2z"> </button>'), G0 = te('<div data-panel-body="disasters"><section class="group"><h3 class="group-title">Do not click!</h3> <div class="indent buttons svelte-1dqtq2z"></div></section> <label class="check svelte-1dqtq2z"><input type="checkbox"/> Disasters also happen on their own</label></div>');
  function X0(t, e) {
    kt(e, true);
    const n = le(() => {
      var _a2;
      K.optionsRevision;
      const v = (_a2 = K.attachedSimulator) == null ? void 0 : _a2.micropolis;
      return v ? ud.disasters.get(v) : false;
    }), r = {
      monster: 21,
      tornado: 22
    };
    async function i(v) {
      var _a2;
      const g = await $t.dispatch(`disaster.${v}`, {
        source: "panel"
      });
      if (g.handled !== false) {
        const k = K.messageX, x = K.messageY;
        k >= 0 && x >= 0 && K.panMapTo(k, x, true), Ii("notice");
        return;
      }
      if ((_a2 = g.data) == null ? void 0 : _a2.busy) {
        cg(), r[v] !== void 0 && qn.show(r[v]) && Ii("notice"), Dt.setLastToolFeedback(g.message ?? null);
        return;
      }
      g.message && (sd(), Dt.setLastToolFeedback(g.message));
    }
    async function o(v) {
      await $t.dispatch("options.set", {
        source: "panel",
        args: {
          option: "disasters",
          on: v
        }
      }), K.bumpOptions();
    }
    var c = G0(), u = P(c), h = A(P(u), 2);
    ut(h, 21, () => al, (v) => v.id, (v, g) => {
      var k = j0(), x = P(k, true);
      S(k), de(() => ee(x, a(g).label)), J("click", k, () => i(a(g).id)), V(v, k);
    }), S(h), S(u);
    var f = A(u, 2), y = P(f);
    Wt(y), vn(), S(f), S(c), de(() => Dn(y, a(n))), J("change", y, (v) => o(v.currentTarget.checked)), V(t, c), _t();
  }
  tn([
    "click",
    "change"
  ]);
  const K0 = [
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
  function J0() {
    try {
      for (const t of K0) localStorage.removeItem(t);
    } catch {
    }
    location.reload();
  }
  function Z0(t) {
    for (const e of fs) e.set(t, e.normal);
  }
  var Q0 = te('<label class="check svelte-1kbrrw1"><input type="checkbox"/> <span> </span></label>'), e1 = te("<option> </option>"), t1 = te('<label class="check svelte-1kbrrw1"><input type="radio" name="game-level"/> </label>'), n1 = te('<div data-panel-body="options"><section class="group"><h3 class="group-title">Options</h3> <div class="indent list svelte-1kbrrw1"></div></section> <section class="group"><h3 class="group-title">Tile set</h3> <div class="indent"><select aria-label="Tile set" class="svelte-1kbrrw1"></select> <span class="keys svelte-1kbrrw1"><kbd class="svelte-1kbrrw1">-</kbd> <kbd class="svelte-1kbrrw1">=</kbd></span></div></section> <section class="group"><h3 class="group-title">Game level</h3> <div class="indent levels svelte-1kbrrw1" role="radiogroup" aria-label="Game level"></div></section> <section class="group"><h3 class="group-title">Start fresh</h3> <div class="indent resets svelte-1kbrrw1"><button type="button" title="The options above to their starting values, and the tile set to Classic; the level stays">Reset Options</button> <button type="button" title="Panels, tool palette, overlay, sound and voice as a new player finds them; saved games are kept. Adding ?reset to the address does the same.">Reset Interface</button></div></section></div>');
  function r1(t, e) {
    kt(e, true);
    function n() {
      const T = K.attachedSimulator;
      (T == null ? void 0 : T.micropolis) && (Z0(T.micropolis), T.setTileSet(0), Ll(0), K.bumpOptions());
    }
    function r() {
      confirm("Reset the interface? The panels, the tool palette, the overlay, sound and the voice go back to how a new player finds them. Your saved games are kept.") && J0();
    }
    const i = le(() => {
      var _a2;
      K.optionsRevision, K.gameLevel;
      const T = (_a2 = K.attachedSimulator) == null ? void 0 : _a2.micropolis;
      return {
        on: Object.fromEntries(fs.map((L) => [
          L.id,
          T ? L.get(T) : false
        ])),
        level: K.gameLevel
      };
    });
    async function o(T, L) {
      await $t.dispatch("options.set", {
        source: "panel",
        args: {
          option: T,
          on: L
        }
      }), K.bumpOptions();
    }
    async function c(T) {
      await $t.dispatch("options.level", {
        source: "panel",
        args: {
          level: T.toLowerCase()
        }
      }), K.syncFromEngine();
    }
    var u = n1(), h = P(u), f = A(P(h), 2);
    ut(f, 21, () => fs, (T) => T.id, (T, L) => {
      var O = Q0(), z = P(O);
      Wt(z);
      var W = A(z, 2), he = P(W, true);
      S(W), S(O), de(() => {
        ve(O, "title", a(L).about), Dn(z, a(i).on[a(L).id]), ee(he, a(L).label);
      }), J("change", z, (me) => o(a(L).id, me.currentTarget.checked)), V(T, O);
    }), S(f), S(h);
    var y = A(h, 2), v = A(P(y), 2), g = P(v);
    ut(g, 21, () => tr, (T) => T.id, (T, L) => {
      var O = e1(), z = P(O, true);
      S(O);
      var W = {};
      de(() => {
        ee(z, a(L).label), W !== (W = a(L).id) && (O.value = (O.__value = a(L).id) ?? "");
      }), V(T, O);
    }), S(g);
    var k;
    Ro(g), vn(2), S(v), S(y);
    var x = A(y, 2), b = A(P(x), 2);
    ut(b, 21, () => ko, (T) => T.value, (T, L) => {
      var O = t1(), z = P(O);
      Wt(z);
      var W = A(z);
      S(O), de(() => {
        Dn(z, a(i).level === a(L).value), ee(W, ` ${a(L).label ?? ""}`);
      }), J("change", z, () => c(a(L).label)), V(T, O);
    }), S(b), S(x);
    var E = A(x, 2), C = A(P(E), 2), M = P(C), U = A(M, 2);
    S(C), S(E), S(u), de(() => {
      var _a2, _b2, _c;
      k !== (k = (_a2 = tr[K.tileSet]) == null ? void 0 : _a2.id) && (g.value = (g.__value = (_b2 = tr[K.tileSet]) == null ? void 0 : _b2.id) ?? "", gs(g, (_c = tr[K.tileSet]) == null ? void 0 : _c.id));
    }), J("change", g, (T) => void $t.dispatch("tile-set.set", {
      source: "panel",
      args: {
        set: T.currentTarget.value
      }
    })), J("click", M, n), J("click", U, r), V(t, u), _t();
  }
  tn([
    "change",
    "click"
  ]);
  var i1 = te("<span> </span>"), s1 = te('<div data-panel-body="speed"><section class="group"><h3 class="group-title">Speed</h3> <label class="indent speed svelte-pp38xc"><span class="name"> </span> <span class="rate svelte-pp38xc" title="Simulation steps a second"> </span> <kbd title="Its key" class="svelte-pp38xc"> </kbd> <input type="range" min="0" step="1" class="svelte-pp38xc"/> <span class="notches svelte-pp38xc" aria-hidden="true"></span></label></section> <label class="pause svelte-pp38xc"><input type="checkbox"/> Pause <kbd class="svelte-pp38xc">0</kbd></label></div>');
  function o1(t, e) {
    kt(e, true);
    const n = le(() => Di(K.speedId)), r = le(() => nr.indexOf(a(n))), i = (U) => {
      const T = nr[U];
      T && T.id !== K.speedId && $t.dispatch(`sim.speed.${T.id}`, {
        source: "panel"
      });
    }, o = () => void $t.dispatch("sim.toggle-pause", {
      source: "panel"
    });
    var c = s1(), u = P(c), h = A(P(u), 2), f = P(h), y = P(f, true);
    S(f);
    var v = A(f, 2), g = P(v);
    S(v);
    var k = A(v, 2), x = P(k, true);
    S(k);
    var b = A(k, 2);
    Wt(b);
    var E = A(b, 2);
    ut(E, 23, () => nr, (U) => U.id, (U, T, L) => {
      var O = i1();
      let z;
      var W = P(O, true);
      S(O), de(() => {
        ve(O, "title", a(T).label), z = ct(O, 1, "svelte-pp38xc", null, z, {
          on: a(L) === a(r)
        }), ee(W, a(T).key);
      }), V(U, O);
    }), S(E), S(h), S(u);
    var C = A(u, 2), M = P(C);
    Wt(M), vn(2), S(C), S(c), de((U) => {
      ee(y, a(n).label), ee(g, `${U ?? ""} steps/s`), ee(x, a(n).key), ve(b, "max", nr.length - 1), $n(b, a(r)), ve(b, "aria-valuetext", a(n).label), Dn(M, K.simPaused);
    }, [
      () => Math.round(Wu(a(n)))
    ]), J("input", b, (U) => i(Number(U.currentTarget.value))), J("change", M, o), V(t, c), _t();
  }
  tn([
    "input",
    "change"
  ]);
  const a1 = [
    "Crime",
    "Pollution",
    "Housing costs",
    "Taxes",
    "Traffic",
    "Unemployment",
    "Fires"
  ], l1 = [
    "Village",
    "Town",
    "City",
    "Capital",
    "Metropolis",
    "Megalopolis"
  ], c1 = [
    "Easy",
    "Medium",
    "Hard"
  ], Eu = (t) => (t == null ? void 0 : t.value) ?? Number(t);
  function u1() {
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
        name: a1[o] ?? `Problem ${o}`,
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
      cityClass: l1[Eu(t.cityClass)] ?? "",
      gameLevel: c1[Eu(t.gameLevel)] ?? "",
      score: t.cityScore,
      scoreChange: t.cityScoreDelta
    };
  }
  var d1 = te("<dt> </dt> <dd> </dd>", 1), f1 = te('<dl class="rows"></dl>'), h1 = te('<p class="none">No complaints yet.</p>'), p1 = te('<div data-panel-body="evaluation"><section class="group"><h3 class="group-title">Public opinion</h3> <p class="question indent">Is the mayor doing a good job?</p> <dl class="rows"><dt>Yes</dt> <dd> </dd> <dt>No</dt> <dd> </dd></dl></section> <section class="group"><h3 class="group-title">Worst problems</h3> <!></section> <section class="group"><h3 class="group-title">Statistics</h3> <dl class="rows"><dt>Population</dt> <dd> </dd> <dt>Net migration</dt> <dd> </dd> <dt>Assessed value</dt> <dd> </dd> <dt>Category</dt> <dd> </dd> <dt>Game level</dt> <dd> </dd></dl></section> <section class="group"><h3 class="group-title">Score</h3> <dl class="rows"><dt>Overall</dt> <dd> </dd> <dt>Annual change</dt> <dd> </dd></dl></section></div>');
  function m1(t, e) {
    kt(e, true);
    const n = le(u1);
    var r = p1(), i = P(r), o = A(P(i), 4), c = A(P(o), 2), u = P(c);
    S(c);
    var h = A(c, 4), f = P(h);
    S(h), S(o), S(i);
    var y = A(i, 2), v = A(P(y), 2);
    {
      var g = (be) => {
        var ke = f1();
        ut(ke, 21, () => a(n).problems, (ie) => ie.name, (ie, fe) => {
          var q = d1(), ge = vt(q), Le = P(ge, true);
          S(ge);
          var Ee = A(ge, 2), H = P(Ee);
          S(Ee), de(() => {
            ee(Le, a(fe).name), ee(H, `${a(fe).percent ?? ""}%`);
          }), V(ie, q);
        }), S(ke), V(be, ke);
      }, k = (be) => {
        var ke = h1();
        V(be, ke);
      };
      Ie(v, (be) => {
        a(n).problems.length ? be(g) : be(k, -1);
      });
    }
    S(y);
    var x = A(y, 2), b = A(P(x), 2), E = A(P(b), 2), C = P(E, true);
    S(E);
    var M = A(E, 4);
    let U;
    var T = P(M, true);
    S(M);
    var L = A(M, 4), O = P(L, true);
    S(L);
    var z = A(L, 4), W = P(z, true);
    S(z);
    var he = A(z, 4), me = P(he, true);
    S(he), S(b), S(x);
    var we = A(x, 2), Q = A(P(we), 2), pe = A(P(Q), 2), Pe = P(pe, true);
    S(pe);
    var ye = A(pe, 4);
    let Ue;
    var se = P(ye, true);
    S(ye), S(Q), S(we), S(r), de((be, ke, ie, fe, q) => {
      ee(u, `${a(n).yes ?? ""}%`), ee(f, `${a(n).no ?? ""}%`), ee(C, be), U = ct(M, 1, "", null, U, {
        positive: a(n).migration > 0,
        negative: a(n).migration < 0
      }), ee(T, ke), ee(O, ie), ee(W, a(n).cityClass), ee(me, a(n).gameLevel), ee(Pe, fe), Ue = ct(ye, 1, "", null, Ue, {
        positive: a(n).scoreChange > 0,
        negative: a(n).scoreChange < 0
      }), ee(se, q);
    }, [
      () => is(a(n).population),
      () => hu(a(n).migration),
      () => Or(a(n).assessedValue),
      () => is(a(n).score),
      () => hu(a(n).scoreChange)
    ]), V(t, r), _t();
  }
  const as = [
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
  ], g1 = {
    ten: "10 years",
    "hundred-twenty": "120 years"
  }, v1 = {
    ten: 0,
    "hundred-twenty": 1
  }, Au = [
    "res",
    "com",
    "ind"
  ];
  function y1(t) {
    var _a2;
    K.historyRevision, K.cityTime;
    const e = ((_a2 = K.attachedSimulator) == null ? void 0 : _a2.micropolis) ?? null;
    if (!e) return [];
    const n = /* @__PURE__ */ new Map();
    for (const o of as) {
      const c = e.getHistorySeries(o.type, v1[t]);
      n.set(o.id, c.slice().reverse());
    }
    const r = Math.max(...Au.flatMap((o) => n.get(o))), i = r > 128 ? 128 / r : 1;
    return as.map((o) => {
      const c = Au.includes(o.id) ? i : 1;
      return {
        info: o,
        values: n.get(o.id).map((u) => Math.max(0, Math.min(255, u * c)) / 256)
      };
    });
  }
  var b1 = ir('<line x1="0" stroke="#a0a0a0" stroke-width="0.5" vector-effect="non-scaling-stroke"></line>'), w1 = ir('<polyline fill="none" stroke-width="2" vector-effect="non-scaling-stroke"></polyline>'), k1 = te('<label class="svelte-13wj123"><input type="radio" name="graph-scale"/> </label>'), _1 = te('<span class="shown-count svelte-13wj123"> </span>'), S1 = te('<label class="key svelte-13wj123"><input type="checkbox"/> <span class="swatch svelte-13wj123"></span> </label>'), x1 = te('<div class="legend svelte-13wj123"></div>'), T1 = te('<div class="graph svelte-13wj123" data-panel-body="graph"><svg preserveAspectRatio="none" role="img" aria-label="City history graph" class="svelte-13wj123"><rect fill="#bfbfbf"></rect><!><!></svg> <div role="separator" aria-orientation="horizontal" aria-label="Make the graph taller or shorter" title="Drag to make the graph taller or shorter; double-click for its own height"></div> <div class="scales svelte-13wj123" role="radiogroup" aria-label="Time span"></div> <button type="button" class="fold svelte-13wj123"><span aria-hidden="true">\u25B8</span> Histories <!></button> <!></div>');
  function E1(t, e) {
    var _a2;
    kt(e, true);
    let n = X(false);
    const r = "micropolis-graph-histories-folded";
    let i = X(((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(r)) === "1");
    function o() {
      I(i, !a(i));
      try {
        a(i) ? localStorage.setItem(r, "1") : localStorage.removeItem(r);
      } catch {
      }
    }
    function c(Q) {
      if (Q.button !== 0) return;
      const pe = Q.currentTarget, Pe = pe.closest(".body");
      if (!Pe) return;
      Q.preventDefault(), pe.setPointerCapture(Q.pointerId), I(n, true);
      const ye = Q.clientY, Ue = Pe.getBoundingClientRect().height, se = (ke) => Jr("graph", Ue + (ke.clientY - ye)), be = () => {
        I(n, false), pe.removeEventListener("pointermove", se), pe.removeEventListener("pointerup", be), pe.removeEventListener("pointercancel", be);
      };
      pe.addEventListener("pointermove", se), pe.addEventListener("pointerup", be), pe.addEventListener("pointercancel", be);
    }
    let u = X("ten"), h = Rt({
      res: true,
      com: true,
      ind: true,
      money: true,
      crime: true,
      pollution: true
    });
    const f = le(() => y1(a(u))), y = 240, v = 128;
    function g(Q) {
      const pe = Q.length > 1 ? y / (Q.length - 1) : y;
      return Q.map((Pe, ye) => `${(ye * pe).toFixed(1)},${(v - Pe * v).toFixed(1)}`).join(" ");
    }
    var k = T1(), x = P(k);
    ve(x, "viewBox", "0 0 240 128");
    var b = P(x);
    ve(b, "width", y), ve(b, "height", v);
    var E = A(b);
    ut(E, 16, () => [
      0.25,
      0.5,
      0.75
    ], (Q) => Q, (Q, pe) => {
      var Pe = b1();
      ve(Pe, "x2", y), de(() => {
        ve(Pe, "y1", v * pe), ve(Pe, "y2", v * pe);
      }), V(Q, Pe);
    });
    var C = A(E);
    ut(C, 17, () => a(f), (Q) => Q.info.id, (Q, pe) => {
      var Pe = Un(), ye = vt(Pe);
      {
        var Ue = (se) => {
          var be = w1();
          de((ke) => {
            ve(be, "points", ke), ve(be, "stroke", a(pe).info.colour);
          }, [
            () => g(a(pe).values)
          ]), V(se, be);
        };
        Ie(ye, (se) => {
          h[a(pe).info.id] && se(Ue);
        });
      }
      V(Q, Pe);
    }), S(x);
    var M = A(x, 2);
    let U;
    var T = A(M, 2);
    ut(T, 21, () => Object.entries(g1), ([Q, pe]) => Q, (Q, pe) => {
      var Pe = le(() => _p(a(pe), 2));
      let ye = () => a(Pe)[0], Ue = () => a(Pe)[1];
      var se = k1(), be = P(se);
      Wt(be);
      var ke = A(be);
      S(se), de(() => {
        $n(be, ye()), Dn(be, a(u) === ye()), ee(ke, ` ${Ue() ?? ""}`);
      }), J("change", be, () => I(u, ye(), true)), V(Q, se);
    }), S(T);
    var L = A(T, 2), O = P(L);
    let z;
    var W = A(O, 2);
    {
      var he = (Q) => {
        var pe = _1(), Pe = P(pe);
        S(pe), de((ye) => ee(Pe, `${ye ?? ""} of ${as.length ?? ""} shown`), [
          () => as.filter((ye) => h[ye.id]).length
        ]), V(Q, pe);
      };
      Ie(W, (Q) => {
        a(i) && Q(he);
      });
    }
    S(L);
    var me = A(L, 2);
    {
      var we = (Q) => {
        var pe = x1();
        ut(pe, 21, () => as, (Pe) => Pe.id, (Pe, ye) => {
          var Ue = S1(), se = P(Ue);
          Wt(se);
          var be = A(se, 2);
          let ke;
          var ie = A(be);
          S(Ue), de(() => {
            Dn(se, h[a(ye).id]), ke = xt(be, "", ke, {
              background: a(ye).colour
            }), ee(ie, ` ${a(ye).label ?? ""}`);
          }), J("change", se, (fe) => h[a(ye).id] = fe.currentTarget.checked), V(Pe, Ue);
        }), S(pe), V(Q, pe);
      };
      Ie(me, (Q) => {
        a(i) || Q(we);
      });
    }
    S(k), de(() => {
      U = ct(M, 1, "split svelte-13wj123", null, U, {
        active: a(n)
      }), ve(L, "aria-expanded", !a(i)), ve(L, "title", a(i) ? "Show the histories to choose from" : "Fold the histories away"), z = ct(O, 1, "chevron svelte-13wj123", null, z, {
        open: !a(i)
      });
    }), J("pointerdown", M, c), J("dblclick", M, () => Jr("graph", null)), J("click", L, o), V(t, k), _t();
  }
  tn([
    "pointerdown",
    "dblclick",
    "change",
    "click"
  ]);
  var A1 = te('<button type="button" class="text place svelte-61lacj" title="Go there"> </button>'), P1 = te('<span class="text svelte-61lacj"> </span>'), M1 = te('<li><span class="when svelte-61lacj"> </span> <!></li>'), C1 = te('<ol class="svelte-61lacj"></ol>'), R1 = te('<p class="none svelte-61lacj">No messages yet.</p>'), I1 = te('<div class="messages svelte-61lacj" data-panel-body="messages"><!></div>');
  function L1(t, e) {
    kt(e, true);
    const n = le(() => [
      ...K.messageLog
    ].reverse());
    var r = I1(), i = P(r);
    {
      var o = (u) => {
        var h = C1();
        ut(h, 23, () => a(n), (f, y) => a(n).length - y, (f, y) => {
          var v = M1();
          let g;
          var k = P(v), x = P(k, true);
          S(k);
          var b = A(k, 2);
          {
            var E = (M) => {
              var U = A1(), T = P(U, true);
              S(U), de((L) => ee(T, L), [
                () => cs(a(y).index)
              ]), J("click", U, () => K.panMapTo(a(y).x, a(y).y, true)), V(M, U);
            }, C = (M) => {
              var U = P1(), T = P(U, true);
              S(U), de((L) => ee(T, L), [
                () => cs(a(y).index)
              ]), V(M, U);
            };
            Ie(b, (M) => {
              a(y).x >= 0 && a(y).y >= 0 ? M(E) : M(C, -1);
            });
          }
          S(v), de((M) => {
            g = ct(v, 1, "svelte-61lacj", null, g, {
              important: a(y).important
            }), ee(x, M);
          }, [
            () => Vl(a(y).month, a(y).year)
          ]), V(f, v);
        }), S(h), V(u, h);
      }, c = (u) => {
        var h = R1();
        V(u, h);
      };
      Ie(i, (u) => {
        a(n).length ? u(o) : u(c, -1);
      });
    }
    S(r), V(t, r), _t();
  }
  tn([
    "click"
  ]);
  const O1 = "" + new URL("../assets/tilessm.CqZprp4v.png", import.meta.url).href;
  var F1 = te("<option> </option>"), D1 = te('<span class="swatch svelte-6tafd5" title="Falling"></span>'), N1 = te('<span class="swatch svelte-6tafd5" title="More of it, more of these pixels"></span> <!>', 1), U1 = te('<div data-panel-body="map" class="map-panel svelte-6tafd5"><label class="choose svelte-6tafd5"><span>Overlay:</span> <button type="button" class="pie-button svelte-6tafd5" title="Choose an overlay from a pie menu" aria-label="Choose an overlay from a pie menu">\u{1F967}</button> <select class="svelte-6tafd5"><option>None</option><!></select> <!></label> <div class="map svelte-6tafd5" role="img" aria-label="The whole city; press or drag to move the map there"><canvas></canvas> <canvas class="over svelte-6tafd5"></canvas></div></div> <!>', 1);
  function B1(t, e) {
    kt(e, true);
    const n = ri({
      count: 10,
      first: 0,
      clockwise: true,
      label: "Overlay",
      note: `Point to see one on the map,
let go to keep it`
    }, [
      ...ao.slice(0, 5).map((Y) => ({
        label: Y.label,
        about: Y.about,
        action: `overlay:${Y.id}`
      })),
      {
        label: "None",
        about: "Just the city",
        action: "overlay:"
      },
      ...ao.slice(5).map((Y) => ({
        label: Y.label,
        about: Y.about,
        action: `overlay:${Y.id}`
      }))
    ]);
    let r = X(null);
    gt(() => {
      if (a(r)) return Eo();
    });
    let i = X(true), o = "";
    function c(Y) {
      yo(Y), Qi(typeof (Y == null ? void 0 : Y.action) == "string" ? Y.action.replace(/^overlay:/, "") : o);
    }
    function u(Y) {
      o = er.id, Y.preventDefault(), Y.currentTarget.setPointerCapture(Y.pointerId), I(i, true), I(r, {
        x: Y.clientX,
        y: Y.clientY
      }, true);
    }
    function h(Y) {
      if (Y.key !== "Enter" && Y.key !== " ") return;
      Y.preventDefault();
      const _e = Y.currentTarget.getBoundingClientRect();
      o = er.id, I(i, false), I(r, {
        x: _e.left + _e.width / 2,
        y: _e.top + _e.height / 2
      }, true);
    }
    function f(Y, _e) {
      I(r, null), bo(), typeof (_e == null ? void 0 : _e.action) == "string" && Qi(_e.action.replace(/^overlay:/, ""));
    }
    function y() {
      I(r, null), Qi(o), wo();
    }
    const v = 3, g = 1023, k = 250, x = 100;
    let b = X(null), E = X(null), C = X(null), M = X(120), U = X(100), T = X(Rt({
      left: 0,
      top: 0,
      width: 0,
      height: 0
    }));
    const L = le(() => Yo(er.id));
    let O = null, z = 0, W = null;
    async function he() {
      const Y = new Image();
      Y.src = O1, await Y.decode();
      const _e = document.createElement("canvas");
      _e.width = Y.width, _e.height = Y.height;
      const $e = _e.getContext("2d");
      $e.drawImage(Y, 0, 0);
      const Ve = new Uint32Array($e.getImageData(0, 0, Y.width, Y.height).data.buffer);
      z = Math.floor(Y.height / v), O = new Uint32Array(z * v * v);
      for (let at = 0; at < z; at++) for (let ft = 0; ft < v; ft++) for (let Me = 0; Me < v; Me++) O[at * 9 + ft * v + Me] = Ve[(at * v + ft) * Y.width + Me];
    }
    function me() {
      const Y = K.memory.mapU16, _e = K.memory.bounds();
      if (!Y || !_e || !O || !a(E)) return;
      (_e.w !== a(M) || _e.h !== a(U)) && (I(M, _e.w, true), I(U, _e.h, true));
      const $e = a(M) * v, Ve = a(U) * v;
      (!W || W.width !== $e || W.height !== Ve) && (W = new ImageData($e, Ve));
      const at = new Uint32Array(W.data.buffer);
      for (let ft = 0; ft < a(M); ft++) for (let Me = 0; Me < a(U); Me++) {
        let Se = Y[ft * a(U) + Me] & g;
        Se >= z && (Se = 0);
        const lt = Se * 9, qt = Me * v * $e + ft * v;
        for (let ht = 0; ht < v; ht++) for (let jt = 0; jt < v; jt++) at[qt + ht * $e + jt] = O[lt + ht * v + jt];
      }
      (a(E).width !== $e || a(E).height !== Ve) && (a(E).width = $e, a(E).height = Ve, we()), a(E).getContext("2d").putImageData(W, 0, 0);
    }
    function we() {
      if (!a(b) || !a(E) || !a(C) || !a(E).width) return;
      const Y = a(b).getBoundingClientRect(), _e = Math.min(Y.width / a(E).width, Y.height / a(E).height), $e = a(E).width * _e, Ve = a(E).height * _e;
      I(T, {
        left: (Y.width - $e) / 2,
        top: (Y.height - Ve) / 2,
        width: $e,
        height: Ve
      }, true), I(ke, _e < 1);
      const at = window.devicePixelRatio || 1, ft = Math.max(1, Math.round($e * at)), Me = Math.max(1, Math.round(Ve * at));
      (a(C).width !== ft || a(C).height !== Me) && (a(C).width = ft, a(C).height = Me), be();
    }
    let Q = null, pe = null, Pe = null, ye = 2654435769;
    function Ue() {
      return ye ^= ye << 13, ye ^= ye >>> 17, ye ^= ye << 5, (ye >>> 0) / 4294967296;
    }
    function se() {
      var _a2;
      const Y = (_a2 = K.simulator) == null ? void 0 : _a2.micropolis;
      if (!a(L) || !(Y == null ? void 0 : Y.getDataMap)) {
        Q = null;
        return;
      }
      const _e = Y.getDataMap(a(L).which);
      (_e == null ? void 0 : _e.data) && (pe = {
        data: [],
        blockSize: _e.blockSize,
        width: _e.width,
        height: _e.height
      }, Q = S0(a(L), _e));
    }
    function be() {
      if (!a(C) || !a(C).width) return;
      const Y = a(C).getContext("2d"), _e = a(C).width, $e = a(C).height;
      if (Y.clearRect(0, 0, _e, $e), a(L) && Q && pe) {
        (!Pe || Pe.width !== _e || Pe.height !== $e) && (Pe = new ImageData(_e, $e));
        const qt = new Uint32Array(Pe.data.buffer);
        qt.fill(0);
        const ht = Tu(a(L).color), jt = Tu(a(L).negative ?? a(L).color), Jt = pe.blockSize, Kt = pe.height, tt = a(M) / _e, Gt = a(U) / $e;
        for (let ln = 0; ln < $e; ln++) {
          const dn = Math.floor((ln + 0.5) * Gt / Jt), cn = ln * _e;
          for (let Zt = 0; Zt < _e; Zt++) {
            const Pn = Math.floor((Zt + 0.5) * tt / Jt), Tn = Q[Pn * Kt + dn];
            Tn !== 0 && Ue() < Math.abs(Tn) * x0 && (qt[cn + Zt] = Tn > 0 ? ht : jt);
          }
        }
        Y.putImageData(Pe, 0, 0);
      }
      const Ve = K.mapView;
      if (Ve.w <= 0) return;
      const at = _e / a(M), ft = $e / a(U), Me = window.devicePixelRatio || 1, Se = (Ve.x - Ve.w / 2) * at, lt = (Ve.y - Ve.h / 2) * ft;
      Y.lineWidth = 2 * Me, Y.strokeStyle = "rgba(0, 0, 0, 0.7)", Y.strokeRect(Se + Me, lt + Me, Ve.w * at, Ve.h * ft), Y.lineWidth = 1.5 * Me, Y.strokeStyle = "#ffffff", Y.strokeRect(Se, lt, Ve.w * at, Ve.h * ft);
    }
    gt(() => {
      K.mapView, be();
    }), gt(() => {
      K.mapRevision, me(), se();
    }), gt(() => {
      er.id, se(), be();
    });
    let ke = X(false);
    gt(() => {
      const Y = K.quake;
      if (!(!Y.strength || !a(b))) return Wl(a(b), Y.strength, Y.at);
    }), Wr(() => {
      const Y = new ResizeObserver(we);
      a(b) && Y.observe(a(b));
      let _e = 0, $e = 0;
      return he().then(() => {
        me(), se(), we(), _e = window.setInterval(() => {
          me(), se();
        }, k), $e = window.setInterval(() => {
          a(L) && be();
        }, x);
      }), () => {
        clearInterval(_e), clearInterval($e), Y.disconnect();
      };
    });
    function ie(Y) {
      if (!a(b) || a(T).width <= 0) return null;
      const _e = a(b).getBoundingClientRect(), $e = (Y.clientX - _e.left - a(T).left) / a(T).width * a(M), Ve = (Y.clientY - _e.top - a(T).top) / a(T).height * a(U);
      return [
        Math.max(0, Math.min(a(M), $e)),
        Math.max(0, Math.min(a(U), Ve))
      ];
    }
    function fe(Y) {
      Y.preventDefault();
      const _e = Math.exp(-Y.deltaY * (Y.deltaMode === 1 ? 0.05 : 15e-4)), $e = Math.max(0.8, Math.min(1.25, _e));
      $t.dispatch($e > 1 ? "view.zoom-in" : "view.zoom-out", {
        source: "panel",
        args: {
          factor: $e
        }
      });
    }
    let q = false;
    function ge(Y) {
      const _e = ie(Y);
      _e && K.panMapTo(_e[0], _e[1]);
    }
    function Le(Y) {
      var _a2;
      Y.button === 0 && (q = true, (_a2 = a(b)) == null ? void 0 : _a2.setPointerCapture(Y.pointerId), ge(Y));
    }
    function Ee(Y) {
      q && ge(Y);
    }
    function H(Y) {
      var _a2;
      q = false, (_a2 = a(b)) == null ? void 0 : _a2.releasePointerCapture(Y.pointerId);
    }
    var Ae = U1(), Re = vt(Ae), Qe = P(Re), ne = A(P(Qe), 2), D = A(ne, 2), Z = P(D);
    Z.value = Z.__value = "";
    var re = A(Z);
    ut(re, 17, () => ao, (Y) => Y.id, (Y, _e) => {
      var $e = F1(), Ve = P($e, true);
      S($e);
      var at = {};
      de(() => {
        ee(Ve, a(_e).label), at !== (at = a(_e).id) && ($e.value = ($e.__value = a(_e).id) ?? "");
      }), V(Y, $e);
    }), S(D);
    var Fe;
    Ro(D);
    var Ce = A(D, 2);
    {
      var Je = (Y) => {
        var _e = N1(), $e = vt(_e);
        let Ve;
        var at = A($e, 2);
        {
          var ft = (Me) => {
            var Se = D1();
            let lt;
            de(() => lt = xt(Se, "", lt, {
              background: a(L).negative
            })), V(Me, Se);
          };
          Ie(at, (Me) => {
            a(L).negative && Me(ft);
          });
        }
        de(() => Ve = xt($e, "", Ve, {
          background: a(L).color
        })), V(Y, _e);
      };
      Ie(Ce, (Y) => {
        a(L) && Y(Je);
      });
    }
    S(Qe);
    var G = A(Qe, 2);
    let ce;
    var j = P(G);
    let qe;
    sn(j, (Y) => I(E, Y), () => a(E));
    var We = A(j, 2);
    let ze;
    sn(We, (Y) => I(C, Y), () => a(C)), S(G), sn(G, (Y) => I(b, Y), () => a(b)), S(Re);
    var et = A(Re, 2);
    {
      var rt = (Y) => {
        {
          let _e = le(() => Ao && a(i));
          To(Y, {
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
              return a(_e);
            },
            onchoose: f,
            oncancel: y,
            onhighlight: ($e, Ve) => c(Ve)
          });
        }
      };
      Ie(et, (Y) => {
        a(r) && Y(rt);
      });
    }
    de(() => {
      Fe !== (Fe = er.id) && (D.value = (D.__value = er.id) ?? "", gs(D, er.id)), ce = xt(G, "", ce, {
        "aspect-ratio": `${a(M) ?? ""} / ${a(U) ?? ""}`
      }), qe = ct(j, 1, "city svelte-6tafd5", null, qe, {
        shrunk: a(ke)
      }), ze = xt(We, "", ze, {
        left: `${a(T).left ?? ""}px`,
        top: `${a(T).top ?? ""}px`,
        width: `${a(T).width ?? ""}px`,
        height: `${a(T).height ?? ""}px`
      });
    }), J("pointerdown", ne, u), J("contextmenu", ne, (Y) => Y.preventDefault()), J("keydown", ne, h), J("change", D, (Y) => Qi(Y.currentTarget.value)), J("pointerdown", G, Le), J("pointermove", G, Ee), J("pointerup", G, H), xn("pointercancel", G, H), xn("wheel", G, fe), V(t, Ae), _t();
  }
  tn([
    "pointerdown",
    "contextmenu",
    "keydown",
    "change",
    "pointermove",
    "pointerup"
  ]);
  var $1 = te('<div class="sprite-smoke svelte-1mg280h"></div>'), W1 = te('<div class="sprite-sheet svelte-1mg280h"></div>');
  function Of(t, e) {
    kt(e, true);
    const n = le(() => Dv(e.viewport, e.instance)), r = le(() => Oo(e.instance.packId, e.instance.manifestId)), i = le(() => {
      var _a2, _b2;
      return ((_a2 = a(r)) == null ? void 0 : _a2.frames.find((f) => f.index === e.instance.frame)) ?? ((_b2 = a(r)) == null ? void 0 : _b2.frames[0]);
    }), o = le(() => e.instance.manifestId === $l);
    var c = Un(), u = vt(c);
    {
      var h = (f) => {
        var y = Un(), v = vt(y);
        {
          var g = (x) => {
            var b = $1();
            let E;
            de(() => E = xt(b, "", E, {
              left: `${a(n).bounds.x + a(n).bounds.w * 0.25}px`,
              top: `${a(n).bounds.y + a(n).bounds.h * 0.25}px`,
              width: `${a(n).bounds.w * 0.5}px`,
              height: `${a(n).bounds.h * 0.5}px`,
              "background-color": e.instance.tint ?? "#ffffff",
              opacity: e.instance.opacity ?? 0.7,
              "z-index": e.instance.zIndex ?? 50
            })), V(x, b);
          }, k = (x) => {
            var b = W1();
            let E;
            de(() => {
              var _a2, _b2;
              return E = xt(b, "", E, {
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
            }), V(x, b);
          };
          Ie(v, (x) => {
            a(o) ? x(g) : x(k, -1);
          });
        }
        V(f, y);
      };
      Ie(u, (f) => {
        a(n) && a(r) && f(h);
      });
    }
    V(t, c), _t();
  }
  var z1 = te('<div class="head svelte-1qhr7s7"><button type="button" class="step svelte-1qhr7s7" title="Earlier notice">\u2039</button> <span class="count svelte-1qhr7s7"> </span> <button type="button" class="step svelte-1qhr7s7" title="Later notice">\u203A</button> <span class="when svelte-1qhr7s7"> </span></div> <p class="text svelte-1qhr7s7"> </p>', 1), H1 = te('<p class="none">No notices yet. Disasters and other news show here, with a view of the place.</p>'), q1 = te('<div class="sprites svelte-1qhr7s7" aria-hidden="true"></div>'), V1 = te('<span class="follow svelte-1qhr7s7"> </span>'), Y1 = te('<div data-panel-body="notice" class="notice svelte-1qhr7s7"><!> <div><canvas aria-label="A live view of the place; press to take the map there" class="svelte-1qhr7s7"></canvas> <!> <!></div></div>');
  function j1(t, e) {
    kt(e, true);
    const n = 16, r = 0, i = {
      23: r,
      42: 9,
      20: 18,
      21: 30,
      22: 30,
      41: 30
    }, o = 24, c = le(() => qn.current), u = le(() => qn.list.length), h = le(() => qn.index), f = le(() => a(c) !== null && a(c).x >= 0 && a(c).y >= 0), y = le(() => a(c) ? V0(a(c)) : null), v = le(() => a(y) === Ci.monster ? "the monster" : a(y) === Ci.tornado ? "the tornado" : a(y) === Ci.helicopter ? "the helicopter" : null);
    let g = X(null), k = X(null), x = null, b = o, E = X(false);
    gt(() => {
      const q = a(c) ? i[a(c).index] ?? o : o;
      I(E, q === r), a(E) || (b = q), O(), z();
    });
    let C = {
      x: 0,
      y: 0
    }, M = X(false), U = X(null);
    const T = le(() => a(U) ? us() : []);
    function L() {
      if (a(y) === null) return null;
      const q = us().find((H) => H.id.startsWith(`engine-${a(y)}-`));
      if (!q) return null;
      const ge = Oo(q.packId, q.manifestId), Le = (ge == null ? void 0 : ge.frameWidth) ?? 0, Ee = (ge == null ? void 0 : ge.frameHeight) ?? 0;
      return [
        (q.worldX - (q.xHot ?? 0) + Le / 2) / n,
        (q.worldY - (q.yHot ?? 0) + Ee / 2) / n
      ];
    }
    function O() {
      var _a2;
      if (!x || !a(k)) return;
      const q = a(k).getBoundingClientRect();
      if (q.width <= 0 || q.height <= 0) return;
      const ge = window.devicePixelRatio || 1;
      if (a(E)) {
        const H = (_a2 = K.simulator) == null ? void 0 : _a2.micropolisengine, Ae = (H == null ? void 0 : H.WORLD_W) ?? 120, Re = (H == null ? void 0 : H.WORLD_H) ?? 100;
        b = Math.min(q.width / Ae, q.height / Re);
      }
      const Le = Math.round(q.width * ge), Ee = Math.round(q.height * ge);
      (a(k).width !== Le || a(k).height !== Ee) && (a(k).width = Le, a(k).height = Ee), x.setScreenSize(q.width, q.height, ge, false), x.zoomTo(b * ge / (x.atlasTileWidth * 4)), Ir(x, false);
    }
    function z() {
      const q = K.simulator;
      if (!x || !q || !a(f) || !a(c) || !q.syncMapViews()) return;
      x.mapData = q.mapData, x.mopData = q.mopData;
      const ge = L();
      I(M, ge !== null);
      const Le = q.micropolisengine;
      C = ge ? {
        x: ge[0],
        y: ge[1]
      } : a(E) && Le ? {
        x: Le.WORLD_W / 2,
        y: Le.WORLD_H / 2
      } : {
        x: a(c).x + 0.5,
        y: a(c).y + 0.5
      }, x.panTo(C.x, C.y), x.render();
      const Ee = a(k).getBoundingClientRect(), H = b / n, Ae = C.x * n, Re = C.y * n;
      I(U, {
        zoom: H,
        tileWidth: 1,
        tileHeight: 1,
        worldPixelToScreen: ([Qe, ne]) => [
          (Qe - Ae) * H + Ee.width / 2,
          (ne - Re) * H + Ee.height / 2
        ]
      }, true);
    }
    let W = qn.list.length;
    gt(() => {
      const q = qn.list;
      q.length > W && q.slice(W).some(Y0) ? qn.newest() : q.length > W && qn.following && qn.hold(W - 1), W = q.length;
    }), gt(() => {
      const q = K.quake;
      if (!(!q.strength || !a(g))) return Wl(a(g), q.strength, q.at);
    }), Wr(() => {
      let q = 0, ge = 0, Le = false;
      const Ee = new ResizeObserver(() => {
        O(), z();
      });
      a(g) && Ee.observe(a(g));
      let H = false;
      async function Ae() {
        const Qe = K.simulator, ne = Qe == null ? void 0 : Qe.micropolisengine;
        if (!a(k) || !Qe || !ne || !Qe.syncMapViews()) return;
        H = true;
        const D = Xu(a(k), {
          prefer: [
            "canvas"
          ]
        });
        D && (await D.renderer.initialize(a(k), D.context, Qe.mapData, Qe.mopData, ne.WORLD_W, ne.WORLD_H, n, n, [
          _d
        ]), !Le && (x = D.renderer, O()));
      }
      const Re = (Qe) => {
        !x && !H && Ae(), x && Qe - ge > 50 && (ge = Qe, z()), q = requestAnimationFrame(Re);
      };
      return q = requestAnimationFrame(Re), () => {
        Le = true, cancelAnimationFrame(q), Ee.disconnect();
      };
    });
    function he() {
      K.panMapTo(C.x, C.y, true);
    }
    function me(q) {
      q.preventDefault(), I(E, false), b = Math.max(2, Math.min(64, b * (q.deltaY > 0 ? 0.9 : 1.1))), O(), z();
    }
    var we = Y1(), Q = P(we);
    {
      var pe = (q) => {
        var ge = z1(), Le = vt(ge), Ee = P(Le), H = A(Ee, 2), Ae = P(H);
        S(H);
        var Re = A(H, 2), Qe = A(Re, 2), ne = P(Qe, true);
        S(Qe), S(Le);
        var D = A(Le, 2), Z = P(D, true);
        S(D), de((re, Fe) => {
          Ee.disabled = a(h) <= 0, ee(Ae, `${a(h) + 1} of ${a(u) ?? ""}`), Re.disabled = a(h) >= a(u) - 1, ee(ne, re), ee(Z, Fe);
        }, [
          () => Vl(a(c).month, a(c).year),
          () => cs(a(c).index)
        ]), J("click", Ee, () => qn.previous()), J("click", Re, () => qn.next()), V(q, ge);
      }, Pe = (q) => {
        var ge = H1();
        V(q, ge);
      };
      Ie(Q, (q) => {
        a(c) ? q(pe) : q(Pe, -1);
      });
    }
    var ye = A(Q, 2);
    let Ue;
    var se = P(ye);
    sn(se, (q) => I(k, q), () => a(k));
    var be = A(se, 2);
    {
      var ke = (q) => {
        var ge = q1();
        ut(ge, 21, () => a(T), (Le) => Le.id, (Le, Ee) => {
          Of(Le, {
            get instance() {
              return a(Ee);
            },
            get viewport() {
              return a(U);
            }
          });
        }), S(ge), V(q, ge);
      };
      Ie(be, (q) => {
        a(U) && q(ke);
      });
    }
    var ie = A(be, 2);
    {
      var fe = (q) => {
        var ge = V1(), Le = P(ge, true);
        S(ge), de((Ee) => ee(Le, Ee), [
          () => a(M) ? `Following ${a(v)}` : `${a(v)[0].toUpperCase()}${a(v).slice(1)} is gone`
        ]), V(q, ge);
      };
      Ie(ie, (q) => {
        a(v) && q(fe);
      });
    }
    S(ye), sn(ye, (q) => I(g, q), () => a(g)), S(we), de(() => Ue = ct(ye, 1, "view svelte-1qhr7s7", null, Ue, {
      hidden: !a(f)
    })), J("pointerdown", se, he), xn("wheel", se, me), V(t, we), _t();
  }
  tn([
    "click",
    "pointerdown"
  ]);
  var G1 = te("<option> </option>"), X1 = te('<select class="voice svelte-gb7ov"><option> </option><!></select>');
  function K1(t, e) {
    kt(e, true);
    let n = Mt(e, "sample", 3, ""), r = Mt(e, "yours", 3, false);
    Wr(zr);
    function i(h) {
      r() ? Wm(h) : Um(h), speechSynthesis.cancel();
      const f = n() || (r() ? "This is how you will sound." : "This is how the Machine Room will sound.");
      speechSynthesis.speak(r() ? Hm(f) : ds(f));
    }
    var o = Un(), c = vt(o);
    {
      var u = (h) => {
        var f = X1(), y = P(f), v = P(y);
        S(y), y.value = y.__value = "";
        var g = A(y);
        ut(g, 17, () => Tt.voices, (x) => x.voiceURI, (x, b) => {
          var E = G1(), C = P(E);
          S(E);
          var M = {};
          de(() => {
            ee(C, `${a(b).name ?? ""}${a(b).localService ? "" : " (online)"}`), M !== (M = a(b).name) && (E.value = (E.__value = a(b).name) ?? "");
          }), V(x, E);
        }), S(f);
        var k;
        Ro(f), de((x) => {
          ve(f, "aria-label", r() ? "Your voice" : "Voice"), ve(f, "title", r() ? "The voice that says what you type, when the machine reads aloud" : "The voice the Machine Room speaks with, on every page"), ee(v, `Default (${x ?? ""})`), k !== (k = r() ? Tt.you : Tt.name) && (f.value = (f.__value = r() ? Tt.you : Tt.name) ?? "", gs(f, r() ? Tt.you : Tt.name));
        }, [
          () => r() ? $m() : Bm()
        ]), J("change", f, (x) => i(x.currentTarget.value)), V(h, f);
      };
      Ie(c, (h) => {
        Tt.voices.length && h(u);
      });
    }
    V(t, o), _t();
  }
  tn([
    "change"
  ]);
  var J1 = te('<label class="svelte-1vahjyp"> <input type="range" class="svelte-1vahjyp"/> <output class="svelte-1vahjyp"> </output></label>'), Z1 = te('<span class="tone svelte-1vahjyp" role="group" aria-label="Volume, speed and pitch"></span>');
  function Q1(t, e) {
    kt(e, false), Wr(zr);
    const n = Object.keys(ti);
    function r() {
      const o = speechSynthesis.speaking || speechSynthesis.pending;
      o && speechSynthesis.cancel();
      const c = () => speechSynthesis.speak(ds("This is how the Machine Room will sound."));
      o ? setTimeout(c, 30) : c();
    }
    $u();
    var i = Z1();
    ut(i, 5, () => n, (o) => o, (o, c) => {
      const u = Sp(() => ti[a(c)]);
      var h = J1(), f = P(h), y = A(f);
      Wt(y);
      var v = A(y, 2), g = P(v, true);
      S(v), S(h), de((k) => {
        ve(h, "title", `${a(u).label ?? ""} of every voice, ${a(u).min ?? ""} to ${a(u).max ?? ""}; ${a(u).normal ?? ""} is normal. Double-click to set it back.`), ee(f, `${a(u).label ?? ""} `), ve(y, "min", a(u).min), ve(y, "max", a(u).max), ve(y, "step", a(u).step), $n(y, Tt[a(c)]), ee(g, k);
      }, [
        () => Tt[a(c)].toFixed(2)
      ]), J("input", y, (k) => $c(a(c), Number(k.currentTarget.value))), J("change", y, r), J("dblclick", y, () => {
        $c(a(c), a(u).normal), r();
      }), V(o, h);
    }), S(i), V(t, i), _t();
  }
  tn([
    "input",
    "change",
    "dblclick"
  ]);
  var ek = te('<span class="status svelte-2nsgm5"> </span>'), tk = te(`<div class="sound-settings" data-part="sound-settings" data-panel-body="sound" role="group" aria-label="Sound and speech"><section class="group"><h3 class="group-title">Effects</h3> <div class="indent stack svelte-2nsgm5"><label class="check svelte-2nsgm5"><input type="checkbox"/> Play sound effects</label> <label title="Polite Canadian sorrow: off, a refusal is a quiet boop instead"><input type="checkbox"/> Say "Sorry" when a tool can't</label> <label><span>Volume:</span> <input type="range" min="0" max="1" step="0.05" class="svelte-2nsgm5"/></label></div></section> <section class="group"><h3 class="group-title">Speech</h3> <div class="indent stack svelte-2nsgm5"><label class="check svelte-2nsgm5"><input type="checkbox"/> Speak names of tools and pie items</label> <label><span>Disabled items:</span> <input type="range" min="0" max="1" step="0.05" title="How loud the names of items you cannot choose are" class="svelte-2nsgm5"/></label> <fieldset class="source svelte-2nsgm5"><legend class="svelte-2nsgm5">Spoken with:</legend> <label class="check indent svelte-2nsgm5"><input type="radio" name="speech-source" value="custom"/> Recordings, else the synthesizer</label> <label class="check indent svelte-2nsgm5"><input type="radio" name="speech-source" value="synth"/> The synthesizer only</label></fieldset> <div class="try indent svelte-2nsgm5"><button type="button">Try it</button> <!></div></div></section> <section class="group"><h3 class="group-title">Voice</h3> <div class="indent stack voice svelte-2nsgm5"><!> <!></div></section></div>`);
  function nk(t, e) {
    kt(e, false), $u();
    var n = tk(), r = P(n), i = A(P(r), 2), o = P(i), c = P(o);
    Wt(c), vn(), S(o);
    var u = A(o, 2);
    let h;
    var f = P(u);
    Wt(f), vn(), S(u);
    var y = A(u, 2);
    let v;
    var g = A(P(y), 2);
    Wt(g), S(y), S(i), S(r);
    var k = A(r, 2), x = A(P(k), 2), b = P(x), E = P(b);
    Wt(E), vn(), S(b);
    var C = A(b, 2);
    let M;
    var U = A(P(C), 2);
    Wt(U), S(C);
    var T = A(C, 2), L = A(P(T), 2), O = P(L);
    Wt(O), vn(), S(L);
    var z = A(L, 2), W = P(z);
    Wt(W), vn(), S(z), S(T);
    var he = A(T, 2), me = P(he), we = A(me, 2);
    {
      var Q = (se) => {
        var be = ek(), ke = P(be, true);
        S(be), de(() => ee(ke, cr.last)), V(se, be);
      };
      Ie(we, (se) => {
        cr.last && se(Q);
      });
    }
    S(he), S(x), S(k);
    var pe = A(k, 2), Pe = A(P(pe), 2), ye = P(Pe);
    K1(ye, {
      sample: "Residential"
    });
    var Ue = A(ye, 2);
    Q1(Ue, {}), S(Pe), S(pe), S(n), de(() => {
      Dn(c, Bt.effects), h = ct(u, 1, "check svelte-2nsgm5", null, h, {
        off: !Bt.effects
      }), Dn(f, Bt.sorry), f.disabled = !Bt.effects, v = ct(y, 1, "slider svelte-2nsgm5", null, v, {
        off: !Bt.effects
      }), $n(g, Bt.volume), g.disabled = !Bt.effects, Dn(E, Bt.speech), M = ct(C, 1, "slider svelte-2nsgm5", null, M, {
        off: !Bt.speech
      }), $n(U, Bt.disabledVolume), U.disabled = !Bt.speech, T.disabled = !Bt.speech, Dn(O, Bt.speechSource === "custom"), Dn(W, Bt.speechSource === "synth"), me.disabled = !Bt.speech;
    }), J("change", c, (se) => Yr({
      effects: se.currentTarget.checked
    })), J("change", f, (se) => Yr({
      sorry: se.currentTarget.checked
    })), J("input", g, (se) => Yr({
      volume: Number(se.currentTarget.value)
    })), J("change", E, (se) => Yr({
      speech: se.currentTarget.checked
    })), J("input", U, (se) => Yr({
      disabledVolume: Number(se.currentTarget.value)
    })), J("change", O, () => Yr({
      speechSource: "custom"
    })), J("change", W, () => Yr({
      speechSource: "synth"
    })), J("click", me, function(...se) {
      ng == null ? void 0 : ng.apply(this, se);
    }), V(t, n), _t();
  }
  tn([
    "change",
    "input",
    "click"
  ]);
  var rk = te('<li class="svelte-3b2j92"><a target="_blank" rel="noopener" class="svelte-3b2j92"> </a> <span class="svelte-3b2j92"> </span></li>'), ik = te('<section class="svelte-3b2j92"><h3 class="svelte-3b2j92"> </h3> <p class="for svelte-3b2j92"> </p> <ul class="svelte-3b2j92"></ul></section>'), sk = te(`<div class="about svelte-3b2j92"><p class="lead svelte-3b2j92">Micropolis is SimCity's own simulator. Will Wright designed SimCity at Maxis in 1989; Electronic Arts released its code under the GPL in 2008,
		as Micropolis, for the One Laptop per Child project. Don Hopkins made this web edition: the engine compiled to WebAssembly, with pie menus,
		panels and speech.</p> <p class="credits svelte-3b2j92"><b>Simulation:</b> Will Wright. <b>Unix version, interface, multi-player:</b> Don Hopkins. <b>Code cleanup and documentation:</b> Albert Hofkamp. <b>Graphic and multi-player game design:</b> Tom Tjon a Loi. <b>Motherboard tiles:</b> Corey Jackson. <a href="/manual/credits.html" target="_blank" rel="noopener" class="svelte-3b2j92">Everyone else</a>.</p> <!> <p class="support svelte-3b2j92">Micropolis is free software. <a href="https://www.patreon.com/DonHopkins" target="_blank" rel="noopener noreferrer" class="svelte-3b2j92">Support its work on Patreon</a>.</p></div>`);
  function ok(t) {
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
    var r = sk(), i = A(P(r), 4);
    ut(i, 1, () => n, (o) => o.title, (o, c) => {
      var u = ik(), h = P(u), f = P(h, true);
      S(h);
      var y = A(h, 2), v = P(y, true);
      S(y);
      var g = A(y, 2);
      ut(g, 5, () => a(c).links, (k) => k.href, (k, x) => {
        var b = rk(), E = P(b), C = P(E, true);
        S(E);
        var M = A(E, 2), U = P(M, true);
        S(M), S(b), de(() => {
          ve(E, "href", a(x).href), ee(C, a(x).label), ee(U, a(x).about);
        }), V(k, b);
      }), S(g), S(u), de(() => {
        ee(f, a(c).title), ee(v, a(c).for);
      }), V(o, u);
    }), vn(2), S(r), V(t, r);
  }
  var ak = te('<label class="svelte-176qx86"><input type="radio" name="zap-edges"/> <span> <small class="svelte-176qx86"> </small></span></label>'), lk = te('<div class="controls svelte-176qx86"><label class="slider svelte-176qx86"><span class="name">Flow: added at every tile, every step</span> <output class="svelte-176qx86"> </output> <button type="button" class="dice svelte-176qx86" title="A random flow" aria-label="A random flow">\u{1F3B2}</button> <input type="range" step="1" class="svelte-176qx86"/> <span class="ends svelte-176qx86" aria-hidden="true"><span> </span><button type="button" class="svelte-176qx86">0</button><span> </span></span></label> <label class="slider svelte-176qx86"><span class="name">Tile map offset: shifts every tile number</span> <output class="svelte-176qx86"> </output> <button type="button" class="dice svelte-176qx86" title="A random offset" aria-label="A random offset">\u{1F3B2}</button> <input type="range" min="0" step="1" class="svelte-176qx86"/></label> <label class="slider svelte-176qx86"><span class="name">Speed: steps each tick</span> <output class="svelte-176qx86"> </output> <span></span> <input type="range" min="1" step="1" class="svelte-176qx86"/></label> <fieldset class="edges svelte-176qx86"><legend>Edges</legend> <!></fieldset></div>'), ck = te('<div><div class="head svelte-176qx86"><button type="button" class="svelte-176qx86"> </button> <span class="about svelte-176qx86"> </span></div> <!></div>'), uk = te('<button type="button" title="No strings attached" class="svelte-176qx86"> </button>'), dk = te('<p class="said svelte-176qx86" role="status"> </p>'), fk = te(`<div data-panel-body="egg"><p class="warn svelte-176qx86">Most of these change the city for good. Save it first in the City panel if you want it back.</p> <section class="group"><h3 class="group-title">Zap</h3> <!> <button type="button" class="stop svelte-176qx86" title="Stop the zap and go back to simulating the city">Stop</button></section> <section class="group"><h3 class="group-title">Money</h3> <div class="row svelte-176qx86"><button type="button" class="fund svelte-176qx86">FUND</button> <span class="about svelte-176qx86">SimCity's own cheat, typed on its map: $10,000, and one time in four an earthquake to pay for it</span></div> <div class="gifts svelte-176qx86"></div></section> <section class="group"><h3 class="group-title">Mayhem</h3> <div class="row svelte-176qx86"><button type="button" class="svelte-176qx86">All Disasters</button> <span class="about svelte-176qx86">The monster, fire, flood, meltdown, tornado and earthquake, at once</span></div> <div class="row svelte-176qx86"><button type="button" class="mega svelte-176qx86">Mega Earthquake</button> <span class="about svelte-176qx86">Rises, pounds and falls, scattering fires as it shakes; at full energy nothing solid is left</span></div> <div class="quake svelte-176qx86"><label class="slider svelte-176qx86"><span class="name">Energy: how hard it shakes, and how much falls</span> <output class="svelte-176qx86"> </output> <span></span> <input type="range" min="1" max="10" step="1" class="svelte-176qx86"/></label> <label class="slider svelte-176qx86"><span class="name">Duration</span> <output class="svelte-176qx86"> </output> <span></span> <input type="range" min="3" max="30" step="1" class="svelte-176qx86"/></label></div></section> <!></div>`);
  function hk(t, e) {
    kt(e, true);
    const n = (se) => {
      var be = lk(), ke = P(be), ie = A(P(ke), 2), fe = P(ie);
      S(ie);
      var q = A(ie, 2), ge = A(q, 2);
      Wt(ge);
      var Le = A(ge, 2), Ee = P(Le), H = P(Ee);
      S(Ee);
      var Ae = A(Ee), Re = A(Ae), Qe = P(Re);
      S(Re), S(Le), S(ke);
      var ne = A(ke, 2), D = A(P(ne), 2), Z = P(D, true);
      S(D);
      var re = A(D, 2), Fe = A(re, 2);
      Wt(Fe), S(ne);
      var Ce = A(ne, 2), Je = A(P(Ce), 2), G = P(Je, true);
      S(Je);
      var ce = A(Je, 4);
      Wt(ce), S(Ce);
      var j = A(Ce, 2), qe = A(P(j), 2);
      ut(qe, 17, () => ys, (We) => We.id, (We, ze) => {
        var et = ak(), rt = P(et);
        Wt(rt);
        var Y = A(rt, 2), _e = P(Y, true), $e = A(_e), Ve = P($e, true);
        S($e), S(Y), S(et), de(() => {
          Dn(rt, a(r).edges === a(ze).id), ee(_e, a(ze).label), ee(Ve, a(ze).about);
        }), J("change", rt, () => o("egg.edges", {
          edges: a(ze).id
        })), V(We, et);
      }), S(j), S(be), de(() => {
        ee(fe, `${a(r).flow > 0 ? "+" : ""}${a(r).flow ?? ""}`), ve(ge, "min", -bi), ve(ge, "max", bi), $n(ge, a(r).flow), ee(H, `\u2212${bi}`), ee(Qe, `+${bi}`), ee(Z, a(r).offset), ve(Fe, "max", ns - 1), $n(Fe, a(r).offset), ee(G, a(r).steps), ve(ce, "max", bd), $n(ce, a(r).steps);
      }), J("click", q, u), J("input", ge, (We) => o("egg.flow", {
        flow: Number(We.currentTarget.value)
      })), J("click", Ae, () => o("egg.flow", {
        flow: 0
      })), J("click", re, h), J("input", Fe, (We) => o("egg.offset", {
        offset: Number(We.currentTarget.value)
      })), J("input", ce, (We) => o("egg.steps", {
        steps: Number(We.currentTarget.value)
      })), V(se, be);
    };
    let r = X(Rt({
      ...Ct
    }));
    gt(() => fy((se) => I(r, se, true))), gt(() => hy(K.simulator));
    let i = X("");
    const o = async (se, be = {}) => {
      const ke = await $t.dispatch(se, {
        source: "panel",
        args: be
      });
      I(i, ke.message ?? "", true);
    }, c = (se) => o("egg.zap", {
      rule: se
    }), u = () => o("egg.flow", {
      flow: Math.round((Math.random() * 2 - 1) * (Math.random() < 0.75 ? 4 : 100))
    }), h = () => o("egg.offset", {
      offset: Math.floor(Math.random() * ns)
    });
    var f = fk(), y = A(P(f), 2), v = A(P(y), 2);
    ut(v, 17, () => yd, (se) => se.id, (se, be) => {
      const ke = le(() => a(r).melting && a(r).rule === a(be).id);
      var ie = ck(), fe = P(ie), q = P(fe), ge = P(q, true);
      S(q);
      var Le = A(q, 2), Ee = P(Le, true);
      S(Le), S(fe);
      var H = A(fe, 2);
      {
        var Ae = (Re) => {
          n(Re);
        };
        Ie(H, (Re) => {
          a(ke) && Re(Ae);
        });
      }
      S(ie), de(() => {
        ct(ie, 1, Cr([
          "rule",
          {
            on: a(ke)
          }
        ]), "svelte-176qx86"), ve(q, "aria-pressed", a(ke)), ee(ge, a(be).label), ee(Ee, a(be).about);
      }), J("click", q, () => c(a(be).id)), V(se, ie);
    });
    var g = A(v, 2);
    S(y);
    var k = A(y, 2), x = A(P(k), 2), b = P(x);
    vn(2), S(x);
    var E = A(x, 2);
    ut(E, 20, () => wy, (se) => se, (se, be) => {
      var ke = uk(), ie = P(ke);
      S(ke), de((fe) => ee(ie, `+$${fe ?? ""}`), [
        () => be.toLocaleString()
      ]), J("click", ke, () => o("egg.money", {
        amount: be
      })), V(se, ke);
    }), S(E), S(k);
    var C = A(k, 2), M = A(P(C), 2), U = P(M);
    vn(2), S(M);
    var T = A(M, 2), L = P(T);
    vn(2), S(T);
    var O = A(T, 2), z = P(O), W = A(P(z), 2), he = P(W, true);
    S(W);
    var me = A(W, 4);
    Wt(me), S(z);
    var we = A(z, 2), Q = A(P(we), 2), pe = P(Q);
    S(Q);
    var Pe = A(Q, 4);
    Wt(Pe), S(we), S(O), S(C);
    var ye = A(C, 2);
    {
      var Ue = (se) => {
        var be = dk(), ke = P(be, true);
        S(be), de(() => ee(ke, a(i))), V(se, be);
      };
      Ie(ye, (se) => {
        a(i) && se(Ue);
      });
    }
    S(f), de(() => {
      g.disabled = !a(r).melting, ee(he, a(r).quakeEnergy), $n(me, a(r).quakeEnergy), ee(pe, `${a(r).quakeSeconds ?? ""} s`), $n(Pe, a(r).quakeSeconds);
    }), J("click", g, () => o("egg.stop")), J("click", b, () => o("egg.fund")), J("click", U, () => o("egg.all-disasters")), J("click", L, () => o("egg.mega-quake")), J("input", me, (se) => o("egg.quake-energy", {
      energy: Number(se.currentTarget.value)
    })), J("input", Pe, (se) => o("egg.quake-duration", {
      seconds: Number(se.currentTarget.value)
    })), V(t, f), _t();
  }
  tn([
    "click",
    "input",
    "change"
  ]);
  const jr = {
    map: {
      id: "map",
      title: "Map",
      about: "The whole city small, with overlays",
      body: B1
    },
    city: {
      id: "city",
      title: "City",
      about: "Save, load, download and start cities",
      body: H0
    },
    speed: {
      id: "speed",
      title: "Speed",
      about: "How fast time goes, and pause",
      body: o1
    },
    demand: {
      id: "demand",
      title: "Demand",
      about: "What the city wants built next",
      body: Td
    },
    budget: {
      id: "budget",
      title: "Budget",
      about: "Taxes and what the city spends",
      body: Zb
    },
    evaluation: {
      id: "evaluation",
      title: "Evaluation",
      about: `How the city is doing,
and what people think`,
      body: m1
    },
    graph: {
      id: "graph",
      title: "Graphs",
      about: "The city over ten or 120 years",
      body: E1
    },
    notice: {
      id: "notice",
      title: "Notice",
      about: "The latest news, with a live view of it",
      body: j1
    },
    messages: {
      id: "messages",
      title: "Messages",
      about: "Everything the city has said",
      body: L1
    },
    options: {
      id: "options",
      title: "Options",
      about: "The city options, tile set and level",
      body: r1
    },
    disasters: {
      id: "disasters",
      title: "Disasters",
      about: "Make one happen, if you dare",
      body: X0
    },
    sound: {
      id: "sound",
      title: "Sound",
      about: "Sounds, speech and the voice",
      body: nk
    },
    egg: {
      id: "egg",
      title: "Eggs",
      about: "Hidden things: zaps, money cheats, mayhem",
      body: hk
    },
    about: {
      id: "about",
      title: "About",
      about: "Who made Micropolis, and where to read more",
      body: ok
    }
  };
  var pk = te('<div class="release svelte-f6d2vr" role="status">Release<br/>to<br/> </div>'), mk = te('<button type="button" class="chip svelte-f6d2vr"> </button>'), gk = te('<div role="status"> </div>'), vk = te(`<section data-shake=""><header role="button" tabindex="0" aria-haspopup="menu" title="Press for the panel's pie: up, down, top, bottom, fit, close" class="svelte-f6d2vr"><h2 class="svelte-f6d2vr"> </h2> <button type="button" class="close svelte-f6d2vr" title="Close">\xD7</button></header> <div><!></div> <div class="edge svelte-f6d2vr" role="separator" aria-orientation="horizontal" title="Drag to resize; double-click for its own height"></div></section>`), yk = te('<aside><!> <div role="separator" aria-orientation="vertical" aria-label="Resize panels"></div> <nav aria-label="Panels" data-shake=""><span class="corner svelte-f6d2vr" aria-hidden="true"></span> <button type="button" class="pie-button svelte-f6d2vr" aria-label="Open the panel pie">\u{1F967}</button> <!></nav> <!> <div role="separator" aria-orientation="horizontal" aria-label="Make the panel buttons shorter or taller" title="Click to hide the panel buttons or bring them back; drag to make them shorter or taller"></div> <div><!> <div class="panels-space svelte-f6d2vr" aria-hidden="true">Click here for the menu of panels</div></div></aside>'), bk = te('<div role="separator" aria-orientation="vertical" aria-label="Pull out the panels" title="Pull out the panels"></div> <!> <button type="button" class="toggle svelte-f6d2vr" data-shake=""> </button> <!> <!>', 1);
  function wk(t, e) {
    kt(e, true);
    let n = X(null);
    gt(() => {
      ob() && ur(() => Ii("budget"));
    });
    let r = X(null);
    gt(() => {
      const D = xo.panel;
      xo.at, D && Ba().then(() => {
        var _a2;
        const Z = (_a2 = a(n)) == null ? void 0 : _a2.querySelector(`[data-stack-panel="${D}"]`);
        Z == null ? void 0 : Z.scrollIntoView({
          block: "nearest",
          behavior: "smooth"
        }), Z == null ? void 0 : Z.animate([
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
        }), I(r, D, true), setTimeout(() => I(r, null), 1200);
      });
    });
    const i = "micropolis-strip-height";
    function o() {
      try {
        const D = Number(localStorage.getItem(i));
        return localStorage.getItem(i) !== null && Number.isFinite(D) && D >= 0 ? D : null;
      } catch {
        return null;
      }
    }
    let c = X(Rt(o())), u = X(null), h = X(false);
    function f(D) {
      I(c, D === null ? null : Math.max(0, Math.round(D)), true);
      try {
        a(c) === null ? localStorage.removeItem(i) : localStorage.setItem(i, String(a(c)));
      } catch {
      }
    }
    let y = X(null);
    function v(D) {
      if (D.button !== 0 || !a(u)) return;
      D.preventDefault();
      const Z = D.currentTarget;
      Z.setPointerCapture(D.pointerId), I(h, true);
      const re = D.clientY, Fe = a(u).getBoundingClientRect().height, Ce = a(u).scrollHeight;
      I(y, a(c) === 0 ? "open" : "close", true);
      let Je = false;
      const G = (j) => {
        if (!Je && Math.abs(j.clientY - re) < 4) return;
        Je = true, I(y, null);
        const qe = Fe + (j.clientY - re);
        f(qe >= Ce ? null : qe);
      }, ce = () => {
        a(y) === "close" ? f(0) : a(y) === "open" && f(null), I(y, null), I(h, false), Z.removeEventListener("pointermove", G), Z.removeEventListener("pointerup", ce), Z.removeEventListener("pointercancel", ce);
      };
      Z.addEventListener("pointermove", G), Z.addEventListener("pointerup", ce), Z.addEventListener("pointercancel", ce);
    }
    const g = le(() => a(c) !== null && a(c) < 30);
    let k = X(null);
    gt(() => (su({
      get: () => {
        var _a2;
        return ((_a2 = a(k)) == null ? void 0 : _a2.scrollTop) ?? 0;
      },
      set: (D) => {
        var _a2;
        return (_a2 = a(k)) == null ? void 0 : _a2.scrollTo({
          top: D,
          behavior: "smooth"
        });
      }
    }), () => su(null)));
    let x = X(null);
    function b(D) {
      var _a2;
      const Z = ml(D, -1) < 0, re = ml(D, 1) < 0, Fe = dt.entries.findIndex((ze) => ze.panel === D), Ce = (ze, et, rt, Y) => ({
        label: ze,
        action: et,
        about: rt ? `${Y}
${rt}` : Y,
        ...rt ? {
          disabled: true
        } : {}
      }), Je = Z && `Already at the top;
move a panel above it first`, G = re && `Already at the bottom;
move a panel below it first`, ce = M(D), j = (_a2 = dt.entries[Fe]) == null ? void 0 : _a2.height, qe = (ze) => j !== void 0 && Math.abs(j - ze) <= 2, We = ri({
        count: 4,
        first: 0,
        clockwise: true,
        label: "Size",
        note: "Make this panel bigger or smaller"
      }, [
        Ce("Big", "big", qe(ce.big) && `Already big;
Small or Own size makes it shorter`, "Taller, to see more of it"),
        Ce("Own size", "fit", j === void 0 && `Already its own height;
Big or Small changes it`, "Back to its own height"),
        Ce("Small", "small", qe(ce.small) && `Already small;
Big or Own size makes it taller`, "Shorter, to make room for others"),
        void 0
      ]);
      return ri({
        count: 8,
        first: 0,
        clockwise: true,
        label: jr[D].title,
        note: `${jr[D].about}
Move it, size it, or close it`
      }, [
        Ce("Up", "up", Je, "Up past the panel above"),
        Ce("Close", "close", false, "Close this panel"),
        {
          label: "Size",
          about: "Big, small, or its own size",
          submenu: We
        },
        void 0,
        Ce("Down", "down", G, "Down past the panel below"),
        Ce("Bottom", "bottom", G, "To the bottom of the stack"),
        {
          label: "Panels",
          about: "Open or close any panel",
          submenu: a(Ue)
        },
        Ce("Top", "top", Je, "To the top of the stack")
      ]);
    }
    const E = {};
    function C(D) {
      var _a2;
      return ((_a2 = a(n)) == null ? void 0 : _a2.querySelector(`[data-stack-panel="${D}"] .body`)) ?? null;
    }
    function M(D) {
      const Z = C(D), re = dt.entries.find((Ce) => Ce.panel === D);
      Z && (re == null ? void 0 : re.height) === void 0 && (E[D] = Z.getBoundingClientRect().height);
      const Fe = E[D] ?? (re == null ? void 0 : re.height) ?? 200;
      return {
        own: Fe,
        big: Math.round(Math.min(Rd, Fe * 1.75)),
        small: Math.round(Math.max(Cd + 20, Fe * 0.5))
      };
    }
    function U(D) {
      Ba().then(() => {
        var _a2, _b2;
        return (_b2 = (_a2 = a(n)) == null ? void 0 : _a2.querySelector(`[data-stack-panel="${D}"]`)) == null ? void 0 : _b2.scrollIntoView({
          block: "nearest",
          behavior: "smooth"
        });
      });
    }
    gt(() => {
      if (a(x)) return Eo();
    });
    function T(D, Z) {
      D.button !== 0 && D.button !== 2 || D.target.closest("button") || (D.preventDefault(), D.currentTarget.setPointerCapture(D.pointerId), I(x, {
        id: Z,
        pie: b(Z),
        at: {
          x: D.clientX,
          y: D.clientY
        },
        pressed: true
      }, true));
    }
    function L(D, Z) {
      if (D.key !== "Enter" && D.key !== " " || D.target !== D.currentTarget) return;
      D.preventDefault();
      const re = D.currentTarget.getBoundingClientRect();
      I(x, {
        id: Z,
        pie: b(Z),
        at: {
          x: re.left + re.width / 2,
          y: re.top + re.height / 2
        },
        pressed: false
      }, true);
    }
    function O(D, Z) {
      var _a2;
      const re = (_a2 = a(x)) == null ? void 0 : _a2.id;
      if (I(x, null), !(!re || typeof (Z == null ? void 0 : Z.action) != "string")) switch (bo(), Z.action) {
        case "up":
          ru(re, -1);
          break;
        case "down":
          ru(re, 1);
          break;
        case "top":
          iu(re, "top");
          break;
        case "bottom":
          iu(re, "bottom");
          break;
        case "fit":
          Jr(re, null), U(re);
          break;
        case "big":
          Jr(re, M(re).big), U(re);
          break;
        case "small":
          Jr(re, M(re).small), U(re);
          break;
        default:
          Z.action.startsWith("toggle:") && Ta(Z.action.slice(7));
        case "close":
          hs(re, false);
          break;
      }
    }
    function z() {
      I(x, null), wo();
    }
    function W(D, Z) {
      var _a2;
      const re = D.currentTarget, Fe = (_a2 = re.parentElement) == null ? void 0 : _a2.querySelector(".body");
      if (!Fe) return;
      D.preventDefault(), re.setPointerCapture(D.pointerId);
      const Ce = D.clientY, Je = Fe.getBoundingClientRect().height, G = (j) => Jr(Z, Je + (j.clientY - Ce)), ce = () => {
        re.removeEventListener("pointermove", G), re.removeEventListener("pointerup", ce);
      };
      re.addEventListener("pointermove", G), re.addEventListener("pointerup", ce);
    }
    const he = 60, me = 6;
    let we = X(null), Q = X(false);
    function pe(D, Z = false) {
      I(Q, true);
      const re = D.currentTarget;
      re.setPointerCapture(D.pointerId);
      const Fe = D.clientX, Ce = D.clientY, Je = dt.width, G = Je <= yi && !Z;
      I(we, G ? "close" : null, true);
      let ce = false;
      const j = (We) => {
        if (!ce && Math.abs(We.clientX - Fe) < 4) return;
        ce = true;
        const ze = Je + (Fe - We.clientX);
        I(we, G ? ze > yi + me ? null : "close" : ze < yi - he ? "close" : null, true), Hs(ze);
      }, qe = () => {
        re.removeEventListener("pointermove", j), re.removeEventListener("pointerup", qe), re.removeEventListener("pointercancel", qe), a(we) === "close" && (Hs(Je), no(false)), I(we, null), I(Q, false), Z && !ce && I(ye, {
          at: {
            x: Fe,
            y: Ce
          },
          pressed: false
        }, true);
      };
      re.addEventListener("pointermove", j), re.addEventListener("pointerup", qe), re.addEventListener("pointercancel", qe);
    }
    function Pe(D) {
      const Z = D.target;
      if (!(Z !== D.currentTarget && !Z.classList.contains("panels") && !Z.closest(".panels-space"))) {
        if (D.preventDefault(), D.button === 2) {
          D.currentTarget.setPointerCapture(D.pointerId), I(ye, {
            at: {
              x: D.clientX,
              y: D.clientY
            },
            pressed: true
          }, true);
          return;
        }
        D.button === 0 && pe(D, true);
      }
    }
    let ye = X(null);
    const Ue = le(() => ri({
      count: dt.entries.length,
      first: 0,
      clockwise: true,
      label: "Panels",
      note: `Check a panel to open it,
uncheck to close it`
    }, dt.entries.map((D) => ({
      label: jr[D.panel].title,
      action: `toggle:${D.panel}`,
      checked: D.open,
      about: `${D.open ? "Close" : "Open"} ${jr[D.panel].title}
${jr[D.panel].about}`
    }))));
    function se(D, Z) {
      I(ye, null), bo();
      const re = typeof (Z == null ? void 0 : Z.action) == "string" ? Z.action.replace(/^toggle:/, "") : "";
      re && Ta(re);
    }
    function be() {
      I(ye, null), wo();
    }
    gt(() => {
      if (a(ye)) return Eo();
    });
    function ke(D) {
      if (dt.shown) return;
      I(Q, true);
      const Z = D.currentTarget;
      Z.setPointerCapture(D.pointerId);
      const re = D.clientX;
      Hs(yi), no(true), I(we, "open");
      const Fe = (Je) => {
        Hs(Math.max(yi, re - Je.clientX));
      }, Ce = () => {
        Z.removeEventListener("pointermove", Fe), Z.removeEventListener("pointerup", Ce), Z.removeEventListener("pointercancel", Ce), I(we, null), I(Q, false);
      };
      Z.addEventListener("pointermove", Fe), Z.addEventListener("pointerup", Ce), Z.addEventListener("pointercancel", Ce);
    }
    var ie = bk(), fe = vt(ie);
    let q;
    var ge = A(fe, 2);
    {
      var Le = (D) => {
        var Z = yk();
        let re, Fe;
        var Ce = P(Z);
        {
          var Je = (Me) => {
            var Se = pk(), lt = A(P(Se), 4, true);
            S(Se), de(() => ee(lt, a(we) === "open" ? "Open" : "Close")), V(Me, Se);
          };
          Ie(Ce, (Me) => {
            a(we) && Me(Je);
          });
        }
        var G = A(Ce, 2);
        let ce;
        var j = A(G, 2);
        let qe, We;
        var ze = A(P(j), 2);
        mr(ze, (Me, Se) => gr == null ? void 0 : gr(Me, Se), () => `The panel pie: every panel around the pointer, checked when open. Flick toward one to open or close it.
\u2022 Click a panel's name here to open or close it.
\u2022 Press a panel's title bar for its own pie: move it, size it, close it.
\u2022 Drag this column's edge or empty background to make it wider; drag or click it closed for more map.
\u2022 Click the city's name, money, date or bars at the top to peek at a panel; click again to put it away.
\u2022 Right-click empty space here for this pie anywhere.`);
        var et = A(ze, 2);
        ut(et, 17, () => dt.entries, (Me) => Me.panel, (Me, Se) => {
          var lt = mk(), qt = P(lt, true);
          S(lt), de(() => {
            ve(lt, "aria-pressed", a(Se).open), ee(qt, jr[a(Se).panel].title);
          }), J("click", lt, () => Ta(a(Se).panel)), V(Me, lt);
        }), S(j), sn(j, (Me) => I(u, Me), () => a(u));
        var rt = A(j, 2);
        {
          var Y = (Me) => {
            var Se = gk();
            let lt;
            var qt = P(Se);
            S(Se), de(() => {
              lt = ct(Se, 1, "strip-release svelte-f6d2vr", null, lt, {
                opening: a(y) === "open"
              }), ee(qt, `Release to ${a(y) === "open" ? "Open" : "Close"}`);
            }), V(Me, Se);
          };
          Ie(rt, (Me) => {
            a(y) && Me(Y);
          });
        }
        var _e = A(rt, 2);
        let $e;
        var Ve = A(_e, 2);
        let at;
        var ft = P(Ve);
        ut(ft, 19, () => dt.entries, (Me) => Me.panel, (Me, Se) => {
          var lt = Un(), qt = vt(lt);
          {
            var ht = (jt) => {
              const Jt = le(() => jr[a(Se).panel]);
              var Kt = vk();
              let tt;
              var Gt = P(Kt), ln = P(Gt), dn = P(ln, true);
              S(ln);
              var cn = A(ln, 2);
              S(Gt);
              var Zt = A(Gt, 2);
              let Pn, Tn;
              var Gn = P(Zt);
              Tp(Gn, () => a(Jt).body, (ot, Oe) => {
                Oe(ot, {});
              }), S(Zt);
              var yn = A(Zt, 2);
              S(Kt), de(() => {
                tt = ct(Kt, 1, "panel svelte-f6d2vr", null, tt, {
                  flash: a(r) === a(Se).panel
                }), ve(Kt, "data-stack-panel", a(Se).panel), ve(Kt, "aria-label", a(Jt).title), ve(Gt, "aria-label", `${a(Jt).title ?? ""}: panel menu`), ee(dn, a(Jt).title), ve(cn, "aria-label", `Close ${a(Jt).title ?? ""}`), Pn = ct(Zt, 1, "body svelte-f6d2vr", null, Pn, {
                  sized: a(Se).height !== void 0
                }), Tn = xt(Zt, "", Tn, {
                  height: a(Se).height !== void 0 ? `${a(Se).height}px` : null
                }), ve(yn, "aria-label", `Resize ${a(Jt).title ?? ""}`);
              }), J("pointerdown", Gt, (ot) => T(ot, a(Se).panel)), J("keydown", Gt, (ot) => L(ot, a(Se).panel)), J("contextmenu", Gt, (ot) => ot.preventDefault()), J("click", cn, () => hs(a(Se).panel, false)), J("pointerdown", yn, (ot) => W(ot, a(Se).panel)), J("dblclick", yn, () => Jr(a(Se).panel, null)), V(jt, Kt);
            };
            Ie(qt, (jt) => {
              a(Se).open && jt(ht);
            });
          }
          V(Me, lt);
        }), vn(2), S(Ve), sn(Ve, (Me) => I(k, Me), () => a(k)), S(Z), sn(Z, (Me) => I(n, Me), () => a(n)), de(() => {
          re = ct(Z, 1, "stack svelte-f6d2vr", null, re, {
            closing: a(we) === "close",
            opening: a(we) === "open"
          }), ve(Z, "aria-label", `${dt.name ?? ""} panels`), Fe = xt(Z, "", Fe, {
            width: `${dt.width ?? ""}px`
          }), ce = ct(G, 1, "resize svelte-f6d2vr", null, ce, {
            active: a(Q)
          }), qe = ct(j, 1, "strip svelte-f6d2vr", null, qe, {
            hidden: a(c) === 0,
            releasing: a(y) === "close"
          }), We = xt(j, "", We, {
            height: a(c) !== null ? `${a(c)}px` : null
          }), $e = ct(_e, 1, "strip-edge svelte-f6d2vr", null, $e, {
            active: a(h)
          }), at = ct(Ve, 1, "panels svelte-f6d2vr", null, at, {
            "strip-low": a(g)
          });
        }), J("pointerdown", Z, Pe), J("pointerdown", G, pe), J("pointerdown", ze, (Me) => {
          Me.preventDefault(), Me.currentTarget.setPointerCapture(Me.pointerId), I(ye, {
            at: {
              x: Me.clientX,
              y: Me.clientY
            },
            pressed: true
          }, true);
        }), J("contextmenu", ze, (Me) => Me.preventDefault()), J("keydown", ze, (Me) => {
          if (Me.key !== "Enter" && Me.key !== " ") return;
          Me.preventDefault();
          const Se = Me.currentTarget.getBoundingClientRect();
          I(ye, {
            at: {
              x: Se.left + Se.width / 2,
              y: Se.top + Se.height / 2
            },
            pressed: false
          }, true);
        }), J("pointerdown", _e, v), xn("wheel", Ve, function(...Me) {
          Xy == null ? void 0 : Xy.apply(this, Me);
        }), V(D, Z);
      };
      Ie(ge, (D) => {
        dt.shown && D(Le);
      });
    }
    var Ee = A(ge, 2), H = P(Ee, true);
    S(Ee);
    var Ae = A(Ee, 2);
    {
      var Re = (D) => {
        {
          let Z = le(() => Ao && a(ye).pressed);
          To(D, {
            get pie() {
              return a(Ue);
            },
            get at() {
              return a(ye).at;
            },
            get pressed() {
              return a(ye).pressed;
            },
            get lock() {
              return a(Z);
            },
            onchoose: se,
            oncancel: be,
            onhighlight: (re, Fe) => yo(Fe)
          });
        }
      };
      Ie(Ae, (D) => {
        a(ye) && D(Re);
      });
    }
    var Qe = A(Ae, 2);
    {
      var ne = (D) => {
        {
          let Z = le(() => Ao && a(x).pressed);
          To(D, {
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
              return a(Z);
            },
            onchoose: O,
            oncancel: z,
            onhighlight: (re, Fe) => yo(Fe)
          });
        }
      };
      Ie(Qe, (D) => {
        a(x) && D(ne);
      });
    }
    de(() => {
      q = ct(fe, 1, "grip svelte-f6d2vr", null, q, {
        active: a(Q),
        open: dt.shown
      }), ve(Ee, "aria-expanded", dt.shown), ve(Ee, "title", dt.shown ? "Hide the panels" : "Show the panels"), ve(Ee, "aria-label", dt.shown ? "Hide the panels" : "Show the panels"), ee(H, dt.shown ? "\xBB" : "\xAB");
    }), J("pointerdown", fe, ke), J("click", Ee, () => no(!dt.shown)), V(t, ie), _t();
  }
  tn([
    "pointerdown",
    "contextmenu",
    "keydown",
    "click",
    "dblclick"
  ]);
  var kk = te('<div class="release svelte-1dqac8y" role="status">Release<br/>to<br/> </div>'), _k = te('<div class="tool-group-label svelte-1dqac8y"> </div>'), Sk = te('<button type="button"><span class="tool-key svelte-1dqac8y"> </span> <span class="tool-name svelte-1dqac8y"> </span> <span class="tool-price svelte-1dqac8y"> </span></button>'), xk = te("<!> <!>", 1), Tk = te('<nav aria-label="City tools" data-shake=""><!> <div role="separator" aria-orientation="vertical" aria-label="Resize the tools" title="Drag to resize; double-click for its own width"></div> <h2><button type="button" class="pie-button svelte-1dqac8y" aria-label="Open the tool pie">\u{1F967}</button> Tools</h2> <div></div> <a class="support svelte-1dqac8y" href="https://www.patreon.com/DonHopkins" target="_blank" rel="noopener noreferrer" title="Don Hopkins on Patreon: Micropolis is free software"><span aria-hidden="true">\u{1F64F}</span> Please Support<br/>Free Software <span class="heart svelte-1dqac8y" aria-hidden="true">\u2665</span></a> <div class="info svelte-1dqac8y"><a href="/about.html" target="_blank" rel="noopener" class="svelte-1dqac8y">About</a> <a href="/license.html" target="_blank" rel="noopener" class="svelte-1dqac8y">License</a></div></nav>'), Ek = te('<div role="separator" aria-orientation="vertical" aria-label="Pull out the tools" title="Pull out the tools"></div> <button type="button" class="toggle svelte-1dqac8y" data-shake=""> </button> <!>', 1);
  function Ak(t, e) {
    kt(e, true);
    function n(O) {
      Dt.setActiveTool(O);
    }
    const r = 4, i = 6;
    let o = X(null), c = X(false), u = X(null), h = X(null), f = X(null), y = X(false), v = X(false);
    gt(() => {
      const O = a(h);
      if (!O) return;
      const z = () => {
        const he = O.offsetWidth - O.clientWidth;
        if (I(y, he <= 0 && O.scrollHeight > O.clientHeight, true), he <= 0) {
          I(f, null);
          return;
        }
        const me = O.style.width;
        O.style.width = "max-content";
        const we = O.getBoundingClientRect().width;
        O.style.width = me, I(f, Math.ceil(we + he), true);
      }, W = new ResizeObserver(z);
      return W.observe(O), z(), () => W.disconnect();
    });
    function g(O) {
      var _a2;
      I(c, true);
      const z = O.currentTarget;
      z.setPointerCapture(O.pointerId);
      const W = O.clientX, he = en.width, me = ((_a2 = a(u)) == null ? void 0 : _a2.getBoundingClientRect().width) ?? Lr, we = me <= Lr + 1;
      I(o, we ? "close" : null, true);
      const Q = (Pe) => {
        const ye = me + (Pe.clientX - W);
        I(o, we ? ye > Lr + i ? null : "close" : ye < Lr - r ? "close" : null, true), vi(ye);
      }, pe = () => {
        z.removeEventListener("pointermove", Q), z.removeEventListener("pointerup", pe), z.removeEventListener("pointercancel", pe), a(o) === "close" && (vi(he), to()), I(o, null), I(c, false);
      };
      z.addEventListener("pointermove", Q), z.addEventListener("pointerup", pe), z.addEventListener("pointercancel", pe);
    }
    function k(O) {
      const z = O.target;
      O.button !== 0 || z !== O.currentTarget && !z.classList.contains("tools") || (O.preventDefault(), g(O));
    }
    function x(O) {
      if (en.shown) return;
      I(c, true);
      const z = O.currentTarget;
      z.setPointerCapture(O.pointerId);
      const W = O.clientX;
      vi(Lr), to(), I(o, "open");
      const he = (we) => {
        vi(Math.max(Lr, we.clientX - W));
      }, me = () => {
        z.removeEventListener("pointermove", he), z.removeEventListener("pointerup", me), z.removeEventListener("pointercancel", me), I(o, null), I(c, false);
      };
      z.addEventListener("pointermove", he), z.addEventListener("pointerup", me), z.addEventListener("pointercancel", me);
    }
    var b = Ek(), E = vt(b);
    let C;
    var M = A(E, 2), U = P(M, true);
    S(M);
    var T = A(M, 2);
    {
      var L = (O) => {
        var z = Tk();
        let W, he;
        var me = P(z);
        {
          var we = (ie) => {
            var fe = kk(), q = A(P(fe), 4, true);
            S(fe), de(() => ee(q, a(o) === "open" ? "Open" : "Close")), V(ie, fe);
          };
          Ie(me, (ie) => {
            a(o) && ie(we);
          });
        }
        var Q = A(me, 2);
        let pe;
        var Pe = A(Q, 2);
        let ye;
        var Ue = P(Pe);
        mr(Ue, (ie, fe) => gr == null ? void 0 : gr(ie, fe), () => `The tool pie: every tool around the pointer. Press the right button anywhere on the map, flick toward a tool, let go.
\u2022 Shift-drag (or middle-drag) moves the map.
\u2022 Hold Ctrl to draw straight.
\u2022 Wheel zooms.
\u2022 Space pauses, 1 to 9 set the speed.
\u2022 - and = change the tile set.
\u2022 Know the pie? Drag this palette's edge closed for more map. Press ? for every key.`), vn(), S(Pe);
        var se = A(Pe, 2);
        let be;
        ut(se, 21, () => Fl, (ie) => ie.id, (ie, fe) => {
          var q = xk(), ge = vt(q);
          {
            var Le = (H) => {
              var Ae = _k(), Re = P(Ae, true);
              S(Ae), de(() => ee(Re, a(fe).label)), V(H, Ae);
            };
            Ie(ge, (H) => {
              a(fe).label && H(Le);
            });
          }
          var Ee = A(ge, 2);
          ut(Ee, 17, () => a(fe).tools, (H) => H.id, (H, Ae) => {
            var Re = Sk();
            let Qe;
            var ne = P(Re), D = P(ne, true);
            S(ne);
            var Z = A(ne, 2), re = P(Z, true);
            S(Z);
            var Fe = A(Z, 2), Ce = P(Fe, true);
            S(Fe), S(Re), de((Je, G) => {
              Qe = ct(Re, 1, "tool-item svelte-1dqac8y", null, Qe, {
                active: Dt.activeToolId === a(Ae).id
              }), Re.disabled = a(Ae).disabled, ve(Re, "title", Je), ee(D, a(Ae).shortcut ? `${a(Ae).shortcut}:` : ""), ee(re, a(Ae).label), ee(Ce, G);
            }, [
              () => a(Ae).disabled ? `${a(Ae).label}: not yet` : `${a(Ae).shortcut}: ${ed(a(Ae))}`,
              () => Nl(a(Ae))
            ]), J("click", Re, () => n(a(Ae).id)), V(H, Re);
          }), V(ie, q);
        }), S(se), sn(se, (ie) => I(h, ie), () => a(h));
        var ke = A(se, 2);
        vn(2), S(z), sn(z, (ie) => I(u, ie), () => a(u)), de(() => {
          W = ct(z, 1, "toolbar svelte-1dqac8y", null, W, {
            closing: a(o) === "close",
            opening: a(o) === "open",
            sized: en.width !== null
          }), he = xt(z, "", he, {
            width: en.width !== null ? `${en.width}px` : null,
            "min-width": en.width === null && a(f) ? `${a(f)}px` : null
          }), pe = ct(Q, 1, "resize svelte-1dqac8y", null, pe, {
            active: a(c)
          }), ye = ct(Pe, 1, "title svelte-1dqac8y", null, ye, {
            under: a(v)
          }), be = ct(se, 1, "tools svelte-1dqac8y", null, be, {
            "overlay-bar": a(y)
          });
        }), J("pointerdown", z, k), J("pointerdown", Q, g), J("dblclick", Q, () => vi(null)), J("pointerdown", Ue, (ie) => {
          ie.preventDefault(), ie.currentTarget.setPointerCapture(ie.pointerId), nu(ie.clientX, ie.clientY);
        }), J("contextmenu", Ue, (ie) => ie.preventDefault()), J("keydown", Ue, (ie) => {
          if (ie.key !== "Enter" && ie.key !== " ") return;
          ie.preventDefault();
          const fe = ie.currentTarget.getBoundingClientRect();
          nu(fe.left + fe.width / 2, fe.top + fe.height / 2);
        }), xn("scroll", se, (ie) => I(v, ie.currentTarget.scrollTop > 0)), J("click", ke, function(...ie) {
          lg == null ? void 0 : lg.apply(this, ie);
        }), V(O, z);
      };
      Ie(T, (O) => {
        en.shown && O(L);
      });
    }
    de(() => {
      C = ct(E, 1, "grip svelte-1dqac8y", null, C, {
        active: a(c),
        open: en.shown
      }), ve(M, "aria-expanded", en.shown), ve(M, "title", en.shown ? "Hide the tools (the tool pie has them all)" : "Show the tools"), ve(M, "aria-label", en.shown ? "Hide the tools" : "Show the tools"), ee(U, en.shown ? "\xAB" : "\xBB");
    }), J("pointerdown", E, x), J("click", M, function(...O) {
      to == null ? void 0 : to.apply(this, O);
    }), V(t, b), _t();
  }
  tn([
    "pointerdown",
    "click",
    "dblclick",
    "contextmenu",
    "keydown"
  ]);
  var Pk = te('<span class="coords svelte-zc36ri"> </span>'), Mk = te('<div data-shake="" aria-live="polite" role="status"><button type="button" class="open svelte-zc36ri" title="Show in the side panel"><span class="message-text svelte-zc36ri"> </span> <!></button></div>');
  function Ck(t, e) {
    kt(e, true);
    function n() {
      const k = K.messageIndex;
      k < 0 || (Lf({
        index: k,
        important: K.messageImportant
      }) && qn.show(k) ? Ii("notice") : Ii("messages"));
    }
    const r = "Welcome to Micropolis.", i = le(() => K.messageIndex >= 0 ? cs(K.messageIndex) : r), o = le(() => K.messageIndex >= 0 && K.messageX >= 0);
    var c = Mk();
    let u;
    var h = P(c), f = P(h), y = P(f, true);
    S(f);
    var v = A(f, 2);
    {
      var g = (k) => {
        var x = Pk(), b = P(x);
        S(x), de(() => ee(b, `(${K.messageX ?? ""}, ${K.messageY ?? ""})`)), V(k, x);
      };
      Ie(v, (k) => {
        a(o) && k(g);
      });
    }
    S(h), S(c), de(() => {
      u = ct(c, 1, "message-bar svelte-zc36ri", null, u, {
        important: K.messageImportant
      }), h.disabled = K.messageIndex < 0, ee(y, a(i));
    }), J("click", h, n), V(t, c), _t();
  }
  tn([
    "click"
  ]);
  const Pu = [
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
  ], Rk = [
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
  ], Mu = (t) => Pu[t - 1] ?? Pu[0], Xi = (t) => Rk[t - 1] ?? String(t);
  var Ik = te('<div class="zone-panel svelte-149p5rt" data-shake="" role="dialog"><div class="zone-header svelte-149p5rt"><span class="zone-title svelte-149p5rt"> </span> <span class="zone-tile svelte-149p5rt"> </span> <button type="button" class="zone-close svelte-149p5rt">Close</button></div> <dl class="zone-stats svelte-149p5rt"><div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Density</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Land value</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Crime</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Pollution</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Growth</dt> <dd class="svelte-149p5rt"> </dd></div></dl></div>');
  function Lk(t, e) {
    kt(e, true);
    const n = le(() => K.zoneStatus);
    function r() {
      K.clearZoneStatus();
    }
    var i = Un(), o = vt(i);
    {
      var c = (u) => {
        var h = Ik(), f = P(h), y = P(f), v = P(y, true);
        S(y);
        var g = A(y, 2), k = P(g);
        S(g);
        var x = A(g, 2);
        S(f);
        var b = A(f, 2), E = P(b), C = A(P(E), 2), M = P(C, true);
        S(C), S(E);
        var U = A(E, 2), T = A(P(U), 2), L = P(T, true);
        S(T), S(U);
        var O = A(U, 2), z = A(P(O), 2), W = P(z, true);
        S(z), S(O);
        var he = A(O, 2), me = A(P(he), 2), we = P(me, true);
        S(me), S(he);
        var Q = A(he, 2), pe = A(P(Q), 2), Pe = P(pe, true);
        S(pe), S(Q), S(b), S(h), de((ye, Ue, se, be, ke, ie, fe) => {
          ve(h, "aria-label", `Zone query: ${ye ?? ""}`), ee(v, Ue), ee(k, `Tile ${a(n).x ?? ""}, ${a(n).y ?? ""}`), ee(M, se), ee(L, be), ee(W, ke), ee(we, ie), ee(Pe, fe);
        }, [
          () => Mu(a(n).tileCategory),
          () => Mu(a(n).tileCategory),
          () => Xi(a(n).populationDensity),
          () => Xi(a(n).landValue),
          () => Xi(a(n).crimeRate),
          () => Xi(a(n).pollution),
          () => Xi(a(n).growthRate)
        ]), J("click", x, r), V(u, h);
      };
      Ie(o, (u) => {
        a(n).visible && Dt.activeToolId === "query" && u(c);
      });
    }
    V(t, i), _t();
  }
  tn([
    "click"
  ]);
  class Ok {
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
      const [h, f] = this.worldToLayer(e, n), y = Math.max(1, u / this.scale), v = y * y, g = Math.max(0, Math.floor(h - y)), k = Math.min(this.width - 1, Math.ceil(h + y)), x = Math.max(0, Math.floor(f - y)), b = Math.min(this.height - 1, Math.ceil(f + y));
      for (let E = x; E <= b; E++) for (let C = g; C <= k; C++) {
        const M = C - h, U = E - f;
        if (M * M + U * U > v) continue;
        const T = 1 - Math.sqrt(M * M + U * U) / y, L = (E * this.width + C) * 4, O = c * T;
        this.data[L] = Math.min(255, this.data[L] + r * O), this.data[L + 1] = Math.min(255, this.data[L + 1] + i * O), this.data[L + 2] = Math.min(255, this.data[L + 2] + o * O), this.data[L + 3] = Math.min(255, this.data[L + 3] + O * 255);
      }
    }
    depositHex(e, n, r, i, o) {
      const c = Fk(r);
      this.deposit(e, n, c[0], c[1], c[2], i, o);
    }
    fillFromTileGrid(e, n, r, i, o = 16, c = 16) {
      const u = Dk(e, n * r);
      for (let h = 0; h < this.height; h++) for (let f = 0; f < this.width; f++) {
        const y = (f + 0.5) * this.scale / o, v = (h + 0.5) * this.scale / c, g = Math.min(n - 1, Math.max(0, Math.floor(y))), k = Math.min(r - 1, Math.max(0, Math.floor(v))), x = e[k * n + g] ?? 0, b = u > 0 ? x / u : 0, [E, C, M, U] = i(b), T = (h * this.width + f) * 4;
        this.data[T] = E, this.data[T + 1] = C, this.data[T + 2] = M, this.data[T + 3] = U;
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
      for (let u = 1; u < o - 1; u++) for (let h = 1; h < i - 1; h++) {
        const f = (u * i + h) * 4;
        for (let y = 0; y < 4; y++) {
          const v = f + y, g = (n[v - 4] + n[v + 4] + n[v - i * 4] + n[v + i * 4] + n[v]) / 5;
          r[v] = Math.min(255, g * c + n[v] * (1 - c) * e);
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
  function Fk(t) {
    const e = t.replace("#", ""), n = parseInt(e.length === 3 ? e.split("").map((r) => r + r).join("") : e, 16);
    return [
      n >> 16 & 255,
      n >> 8 & 255,
      n & 255
    ];
  }
  function Dk(t, e) {
    let n = 0;
    for (let r = 0; r < e; r++) {
      const i = t[r] ?? 0;
      i > n && (n = i);
    }
    return n;
  }
  const Fi = /* @__PURE__ */ new Map();
  function Nk(t, e, n, r) {
    let i = Fi.get(t);
    return i || (i = {
      layer: new Ok(t, {
        worldWidth: e,
        worldHeight: n,
        scale: 2,
        flow: (r == null ? void 0 : r.flow) ?? 0.4,
        fade: (r == null ? void 0 : r.fade) ?? 0.988
      }),
      blend: (r == null ? void 0 : r.blend) ?? "source-over",
      animate: r == null ? void 0 : r.animate
    }, Fi.set(t, i)), i.layer;
  }
  function Uk(t) {
    var _a2;
    return (_a2 = Fi.get(t)) == null ? void 0 : _a2.layer;
  }
  function Bk(t, e, n, r = "source-over") {
    const i = e.getCanvas(), o = n.screenToWorldPixel([
      0,
      0
    ]), c = n.screenToWorldPixel([
      n.screenWidth,
      n.screenHeight
    ]), u = Math.max(0, Math.min(o[0], c[0])), h = Math.max(0, Math.min(o[1], c[1])), f = Math.min(e.worldWidth, Math.max(o[0], c[0])), y = Math.min(e.worldHeight, Math.max(o[1], c[1])), v = Math.floor(u / e.scale), g = Math.floor(h / e.scale), k = Math.max(1, Math.ceil((f - u) / e.scale)), x = Math.max(1, Math.ceil((y - h) / e.scale)), [b, E] = n.worldPixelToScreen([
      u,
      h
    ]), [C, M] = n.worldPixelToScreen([
      f,
      y
    ]), U = C - b, T = M - E;
    t.save(), t.globalCompositeOperation = r, t.drawImage(i, v, g, k, x, b, E, U, T), t.restore();
  }
  function $k() {
    for (const t of Fi.values()) t.animate && t.layer.step();
  }
  function Wk() {
    return [
      ...Fi.keys()
    ];
  }
  function zk(t) {
    var _a2;
    return ((_a2 = Fi.get(t)) == null ? void 0 : _a2.blend) ?? "source-over";
  }
  var Hk = te('<canvas class="atmospheric-layer-canvas svelte-kh3ffg" aria-hidden="true"></canvas>');
  function qk(t, e) {
    kt(e, true);
    let n = X(null);
    function r() {
      if (!a(n)) return;
      const c = a(n).getContext("2d");
      if (c) {
        c.clearRect(0, 0, a(n).width, a(n).height);
        for (const u of Wk()) {
          const h = Uk(u);
          h && Bk(c, h, e.viewport, zk(u));
        }
      }
    }
    gt(() => {
      e.viewport.panX, e.viewport.panY, e.viewport.zoom, e.viewport.screenWidth, e.viewport.screenHeight, r();
    }), gt(() => {
      a(n) && (a(n).width = e.viewport.screenWidth, a(n).height = e.viewport.screenHeight, r());
    });
    var i = {
      refresh: r
    }, o = Hk();
    return sn(o, (c) => I(n, c), () => a(n)), V(t, o), _t(i);
  }
  function Vk(t, e) {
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
      const u = Rv(e, c.type);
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
  const Cu = {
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
  }, Yk = 6, jk = 2;
  function Ff(t, e, n, r) {
    const i = [];
    let o = e;
    const c = t.toUpperCase();
    for (const u of c) {
      const h = Cu[u] ?? Cu[" "];
      for (const f of h) {
        for (const [y, v] of f) i.push({
          x: o + y * r,
          y: n + v * r
        });
        if (i.length > 0) {
          const y = i[i.length - 1];
          i.push({
            x: y.x,
            y: y.y
          });
        }
      }
      o += (Yk + jk) * r;
    }
    return i;
  }
  function Df(t, e) {
    const n = [];
    for (let r = 0; r < t.length - 1; r++) {
      const i = t[r], o = t[r + 1], c = o.x - i.x, u = o.y - i.y, h = Math.hypot(c, u);
      if (h < 0.5) continue;
      const f = Math.atan2(u, c), y = Math.max(1, Math.ceil(h / e));
      for (let v = 0; v < y; v++) {
        const g = v / y;
        n.push({
          x: i.x + c * g,
          y: i.y + u * g,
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
  const Gk = [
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
  ], Xk = "skywriting-smoke", Ks = 14, Kk = 0.55, Jk = 8, Zk = 2;
  let yr = X(false), br = X(960), wr = X(320), Si = X(0), ac = X("#ff6688"), Nr = X(false), Fn = X(null);
  const Ru = /* @__PURE__ */ new Set();
  function Nf() {
    const t = K.wasmModule, e = 16;
    return {
      w: ((t == null ? void 0 : t.WORLD_W) ?? 120) * e,
      h: ((t == null ? void 0 : t.WORLD_H) ?? 100) * e
    };
  }
  function Qk() {
    const { w: t, h: e } = Nf();
    return Nk(Xk, t, e, {
      animate: true
    });
  }
  function Iu(t, e, n) {
    Qk().depositHex(t, e, n, Kk, Jk);
  }
  function Uf() {
    return I(yr, !a(yr)), a(yr) && I(Fn, null), a(yr);
  }
  function Lu() {
    return a(yr);
  }
  function e_(t) {
    if (!a(yr) || t.target instanceof HTMLInputElement || t.target instanceof HTMLTextAreaElement) return false;
    const e = t.key;
    return e === "ArrowLeft" ? (I(br, a(br) - Ks), I(Si, Math.PI, true), I(Nr, true), t.preventDefault(), true) : e === "ArrowRight" ? (I(br, a(br) + Ks), I(Si, 0), I(Nr, true), t.preventDefault(), true) : e === "ArrowUp" ? (I(wr, a(wr) - Ks), I(Si, -Math.PI / 2), I(Nr, true), t.preventDefault(), true) : e === "ArrowDown" ? (I(wr, a(wr) + Ks), I(Si, Math.PI / 2), I(Nr, true), t.preventDefault(), true) : e === " " ? (I(Nr, true), t.preventDefault(), true) : e.length === 1 && /[a-zA-Z0-9!?.\- ]/.test(e) ? (n_(e), t.preventDefault(), true) : false;
  }
  function t_(t) {
    return a(yr) ? t.key === " " ? (I(Nr, false), true) : [
      "ArrowLeft",
      "ArrowRight",
      "ArrowUp",
      "ArrowDown"
    ].includes(t.key) ? (I(Nr, false), true) : false : false;
  }
  function n_(t) {
    const n = Ff(t, a(br), a(wr), 12), r = Df(n, 4);
    r.length !== 0 && I(Fn, {
      text: t,
      color: a(ac),
      path: r,
      index: 0
    }, true);
  }
  function Bf(t, e = {}) {
    const { w: n, h: r } = Nf(), i = e.pixelScale ?? 12, o = Ff(t, e.centerWorldX ?? n * 0.15, e.centerWorldY ?? r * 0.2, i), c = Df(o, 4);
    c.length !== 0 && (I(br, c[0].x, true), I(wr, c[0].y, true), I(Fn, {
      text: t,
      color: e.color ?? a(ac),
      path: c,
      index: 0
    }, true), $f());
  }
  function r_() {
    if ($k(), a(yr) && a(Nr) && Iu(a(br), a(wr), a(ac)), a(Fn)) {
      for (let t = 0; t < Zk && a(Fn).index < a(Fn).path.length; t++) {
        const e = a(Fn).path[a(Fn).index];
        a(Fn).index += 1, I(br, e.x, true), I(wr, e.y, true), I(Si, e.heading, true), Iu(e.x, e.y, a(Fn).color);
      }
      a(Fn).index >= a(Fn).path.length && I(Fn, null);
    }
    $f();
  }
  function $f() {
    const t = [];
    (a(yr) || a(Fn)) && t.push({
      id: "skywriting-airplane",
      source: "plugin",
      manifestId: "airplane",
      packId: "classic",
      frame: 2,
      worldX: a(br),
      worldY: a(wr),
      heading: a(Si),
      zIndex: 100
    }), Tm(t);
  }
  function i_() {
    const t = K.cityPop;
    for (const e of Gk) t >= e.pop && !Ru.has(e.pop) && (Ru.add(e.pop), Bf(e.message, {
      color: e.color
    }));
  }
  var s_ = te("<!> <!>", 1), o_ = te('<div class="software-sprite-layer svelte-ulsoaj" aria-hidden="true"><!></div>');
  function a_(t, e) {
    kt(e, true);
    let n = Mt(e, "simulator", 3, null), r = Mt(e, "draw", 3, true), i = X(null);
    const o = le(us), c = le(() => e.getViewport() ?? null);
    function u() {
      var _a2, _b2;
      const k = ((_a2 = n()) == null ? void 0 : _a2.micropolis) ?? null;
      k && xm(Vk(k, "classic")), i_(), r_(), (_b2 = a(i)) == null ? void 0 : _b2.refresh();
    }
    function h(k) {
      if (k.key === "`" || k.key === "F9") {
        const x = Uf();
        console.info(`Skywriting pilot: ${x ? "ON" : "OFF"} (arrows + space = smoke, type letters to paint)`), k.preventDefault();
        return;
      }
      Lu() && e_(k);
    }
    function f(k) {
      Lu() && t_(k);
    }
    gt(() => {
      K.cityPop, K.mapRevision, u();
    }), gt(() => {
      if (typeof requestAnimationFrame > "u") return;
      let k = 0;
      const x = () => {
        u(), k = requestAnimationFrame(x);
      };
      return k = requestAnimationFrame(x), () => cancelAnimationFrame(k);
    });
    var y = o_();
    xn("keydown", $r, h), xn("keyup", $r, f);
    var v = P(y);
    {
      var g = (k) => {
        var x = s_(), b = vt(x);
        sn(qk(b, {
          get viewport() {
            return a(c);
          }
        }), (M) => I(i, M, true), () => a(i));
        var E = A(b, 2);
        {
          var C = (M) => {
            var U = Un(), T = vt(U);
            ut(T, 17, () => a(o), (L) => L.id, (L, O) => {
              Of(L, {
                get instance() {
                  return a(O);
                },
                get viewport() {
                  return a(c);
                }
              });
            }), V(M, U);
          };
          Ie(E, (M) => {
            r() && M(C);
          });
        }
        V(k, x);
      };
      Ie(v, (k) => {
        a(c) && k(g);
      });
    }
    S(y), V(t, y), _t();
  }
  var l_ = te("<div></div>"), c_ = te('<div class="cursor-label svelte-fhhs4o"> </div>'), u_ = te('<div class="cursor-avatar svelte-fhhs4o" aria-hidden="true"></div>'), d_ = te("<!> <!> <!>", 1), f_ = te('<div class="cursor-layer-root" aria-hidden="true"></div>'), h_ = te('<div class="cursor-layer-dev svelte-fhhs4o" aria-hidden="true"></div>'), p_ = te("<!> <!>", 1);
  function m_(t, e) {
    kt(e, true);
    let n = Mt(e, "backend", 3, "dom"), r = Mt(e, "presences", 19, () => []), i = Mt(e, "dev", 3, false), o = Mt(e, "domFrameRects", 19, () => ({}));
    const c = le(() => n() === "webgpu" || n() === "both"), u = le(() => n() === "dom" || n() === "svg" || n() === "both");
    gt(() => {
      a(c) && e.sink && e.sink.setPresences(r());
    });
    const h = Rt(im()), f = le(() => r().filter((L) => {
      var _a2;
      return L.visible ? (((_a2 = L.representations.dom) == null ? void 0 : _a2.length) ?? 0) > 0 ? true : a(u) && L.anchorSpace === "world-tile" : false;
    }));
    function y(L) {
      var _a2;
      const O = L.playerId, z = [];
      return L.anchorSpace === "world-tile" && z.push(`editing-tool-cursor/${O}/inner/bounds`, `editing-tool-cursor/${O}/outer/bounds`), (L.anchorSpace === "screen" || ((_a2 = L.avatar) == null ? void 0 : _a2.attachTo) === "pointer") && z.push(`pointer-cursors/${O}/hotspot/point`), L.avatar && z.push(`player-avatars/${O}/icon/bounds`), z;
    }
    function v() {
      return [
        ...new Set(r().flatMap((L) => y(L)))
      ];
    }
    function g(L) {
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
      if (!a(c) || !e.stage) return;
      const L = k();
      Object.keys(L).length > 0 && e.stage.measureWrite({
        op: "write",
        schema_version: 1,
        patches: L
      }), e.stage.render();
      const O = v();
      if (O.length > 0) {
        const z = e.stage.measurePatch(O, h.frame);
        rm(h, z);
      }
    }
    function b(L) {
      return h.values[L];
    }
    gt(() => {
      r(), e.localPointer, x();
    });
    var E = p_(), C = vt(E);
    {
      var M = (L) => {
        var O = f_();
        ut(O, 21, () => a(f), (z) => z.playerId, (z, W) => {
          var he = d_(), me = vt(he);
          {
            var we = (ke) => {
              const ie = le(() => o()[a(W).playerId]), fe = le(() => b(`editing-tool-cursor/${a(W).playerId}/outer/bounds`));
              var q = Un(), ge = vt(q);
              {
                var Le = (Ee) => {
                  const H = le(() => a(ie) ?? a(fe).bounds);
                  var Ae = l_();
                  let Re;
                  de(() => {
                    Re = ct(Ae, 1, "cursor-tool-frame svelte-fhhs4o", null, Re, {
                      local: a(W).local
                    }), xt(Ae, `left:${a(H).x ?? ""}px; top:${a(H).y ?? ""}px; width:${a(H).w ?? ""}px; height:${a(H).h ?? ""}px;`);
                  }), V(Ee, Ae);
                };
                Ie(ge, (Ee) => {
                  var _a2;
                  (a(ie) || ((_a2 = a(fe)) == null ? void 0 : _a2.bounds)) && Ee(Le);
                });
              }
              V(ke, q);
            }, Q = le(() => g(a(W)).includes("label") || g(a(W)).length === 0 && a(W).anchorSpace === "world-tile");
            Ie(me, (ke) => {
              a(Q) && ke(we);
            });
          }
          var pe = A(me, 2);
          {
            var Pe = (ke) => {
              const ie = le(() => b(`editing-tool-cursor/${a(W).playerId}/outer/bounds`));
              var fe = Un(), q = vt(fe);
              {
                var ge = (Le) => {
                  var Ee = c_(), H = P(Ee, true);
                  S(Ee), de(() => {
                    xt(Ee, `left:${a(ie).bounds.x ?? ""}px; top:${a(ie).bounds.y + a(ie).bounds.h}px;`), ee(H, a(W).toolId);
                  }), V(Le, Ee);
                };
                Ie(q, (Le) => {
                  var _a2;
                  ((_a2 = a(ie)) == null ? void 0 : _a2.bounds) && Le(ge);
                });
              }
              V(ke, fe);
            }, ye = le(() => g(a(W)).includes("label"));
            Ie(pe, (ke) => {
              a(ye) && ke(Pe);
            });
          }
          var Ue = A(pe, 2);
          {
            var se = (ke) => {
              const ie = le(() => b(`player-avatars/${a(W).playerId}/icon/bounds`));
              var fe = Un(), q = vt(fe);
              {
                var ge = (Le) => {
                  var Ee = u_();
                  de(() => xt(Ee, `left:${a(ie).bounds.x ?? ""}px; top:${a(ie).bounds.y ?? ""}px; width:${a(ie).bounds.w ?? ""}px; height:${a(ie).bounds.h ?? ""}px;`)), V(Le, Ee);
                };
                Ie(q, (Le) => {
                  var _a2;
                  ((_a2 = a(ie)) == null ? void 0 : _a2.bounds) && Le(ge);
                });
              }
              V(ke, fe);
            }, be = le(() => g(a(W)).includes("avatar") && a(W).avatar);
            Ie(Ue, (ke) => {
              a(be) && ke(se);
            });
          }
          V(z, he);
        }), S(O), V(L, O);
      };
      Ie(C, (L) => {
        a(u) && L(M);
      });
    }
    var U = A(C, 2);
    {
      var T = (L) => {
        var O = h_();
        de(() => xt(O, `left:${e.localPointer.x ?? ""}px; top:${e.localPointer.y ?? ""}px;`)), V(L, O);
      };
      Ie(U, (L) => {
        i() && e.localPointer && !e.stage && L(T);
      });
    }
    V(t, E), _t();
  }
  const Ml = "SNAPSHOT.yml", Cl = "programs/micropolis/city.mop", Wf = "programs/micropolis/city.yml", Ou = new TextEncoder(), Fu = new TextDecoder();
  function g_(t, e, n, r = {}, i = "micropolis") {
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
          Ml,
          Ou.encode(El(o))
        ],
        [
          Cl,
          ro(t, e)
        ],
        [
          Wf,
          Ou.encode(El(c))
        ]
      ]
    };
  }
  function v_(t, e, n) {
    var _a2;
    const r = (f) => {
      var _a3;
      return (_a3 = n.find(([y]) => y === f)) == null ? void 0 : _a3[1];
    }, i = r(Ml);
    if (!i) throw new Error(`a snapshot has ${Ml}`);
    const o = Mi(Fu.decode(i));
    if ((o == null ? void 0 : o.format) !== "snapshot" || o.version !== 1 || ((_a2 = o.requires) == null ? void 0 : _a2.program) !== "micropolis") throw new Error("not a Micropolis snapshot");
    const c = r(Cl);
    if (!c) throw new Error(`the snapshot has no ${Cl}`);
    if (!bl(t, e, c)) throw new Error("the engine could not load the snapshot's city");
    const u = r(Wf), h = u ? Mi(Fu.decode(u)) : {};
    return h.name && e.setCityName(h.name), {
      header: o,
      sidecar: h
    };
  }
  function y_(t, e, n, r) {
    const i = {
      take() {
        const o = r.get();
        return g_(t.micropolisengine, t.micropolis, t.ticks, {
          ...o ? {
            view: o
          } : {},
          tool: r.tool(),
          speed: t.speed.id,
          paused: t.paused,
          ...b_()
        });
      },
      put(o) {
        const { header: c, sidecar: u } = v_(t.micropolisengine, t.micropolis, o);
        return t.ticks = c.cycles, u.view && r.set(u.view), u.speed && t.setSpeed(Di(u.speed)), u.ui && If({
          ui: u.ui
        }), t.syncMapViews(), t.render(), u;
      },
      commands: e,
      log: n,
      ticks: () => t.ticks,
      restart(o) {
        t.setPaused(true);
        const c = t.micropolis;
        c.seedRandom(o), c.loadCity(t.cityFileName), c.seedRandom(o), c.speedCycle = 0, c.simLoops = 0, t.ticks = 0, t.syncMapViews(), t.drawViews();
      },
      step(o) {
        var _a2;
        const c = t.micropolis, u = c.simPaused;
        c.simPaused = false, c.setSpeed(t.speed.engineSpeed), c.setPasses(t.speed.passes);
        for (let h = 0; h < o; h++) t.ticks % (((_a2 = t.speed) == null ? void 0 : _a2.every) ?? 1) === 0 && c.simTick(), t.ticks += 1, c.animateTiles();
        c.simPaused = u, t.syncMapViews(), t.drawViews();
      }
    };
    return globalThis.micropolisPort = i, k_(i), i;
  }
  function b_() {
    const { ui: t, messages: e } = Pl("", "snapshot");
    return {
      ui: t,
      messages: e
    };
  }
  function w_(t) {
    try {
      const { hostname: e, protocol: n } = new URL(t);
      return e === "localhost" || e === "127.0.0.1" ? true : n === "https:" && (e === "hyperties.org" || e.endsWith(".hyperties.org"));
    } catch {
      return false;
    }
  }
  let Du = false;
  function k_(t) {
    typeof window > "u" || Du || (Du = true, window.addEventListener("message", async (e) => {
      const n = e.data;
      if (!n || n.micropolis !== "call" || !w_(e.origin) || !e.source) return;
      const r = (i) => e.source.postMessage({
        micropolis: "reply",
        id: n.id,
        ...i
      }, e.origin);
      try {
        const i = Array.isArray(n.args) ? n.args : [];
        let o;
        if (n.method === "take") o = t.take();
        else if (n.method === "put") o = t.put(i[0]);
        else if (n.method === "ticks") o = t.ticks();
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
  var __ = te('<div class="view-container svelte-1cyu9st" role="application" aria-label="Micropolis"><!> <div class="play-main svelte-1cyu9st"><div class="map-stack svelte-1cyu9st"><!> <!> <!> <!> <!> <!> <!></div> <!></div> <!> <!> <!></div>');
  N_ = function(t, e) {
    kt(e, true);
    let n = null, r = X(null), i = null, o = X(false);
    const c = Hb();
    let u = X(null), h = X(false);
    gt(() => {
      const H = () => I(h, !!document.pointerLockElement);
      return document.addEventListener("pointerlockchange", H), () => document.removeEventListener("pointerlockchange", H);
    });
    const f = le(() => {
      var _a2;
      return Ur.open > 0 && (((_a2 = a(r)) == null ? void 0 : _a2.drawsPointer()) ?? false);
    });
    gt(() => {
      if (a(u)) return Eo();
    }), gt(() => {
      var _a2;
      (_a2 = a(r)) == null ? void 0 : _a2.liftPointer(a(f)), document.body.classList.toggle("pointer-lifted", a(f));
    });
    function y(H, Ae) {
      I(u, {
        x: H,
        y: Ae
      }, true);
    }
    tu(y);
    function v(H, Ae) {
      bo(), typeof (Ae == null ? void 0 : Ae.action) == "string" && Dt.setActiveTool(Ae.action), I(u, null);
    }
    function g() {
      wo(), I(u, null);
    }
    function k(H) {
      const Ae = H.target;
      if (!Ae || Ae.tagName === "CANVAS" || Ae.isContentEditable || Ae.tagName === "TEXTAREA" || Ae.tagName === "SELECT") return true;
      if (Ae.tagName === "INPUT") {
        const Re = Ae.type;
        if (![
          "range",
          "checkbox",
          "radio",
          "button",
          "submit",
          "reset"
        ].includes(Re) || Re === "range" && /^(Arrow|Page|Home|End)/.test(H.key)) return true;
      }
      return !!((H.key === " " || H.key === "Enter") && Ae.closest('input, button, [role="button"], a'));
    }
    function x(H) {
      var _a2;
      H.defaultPrevented || k(H) || ((_a2 = a(r)) == null ? void 0 : _a2.onkeydown(H));
    }
    function b(H) {
      var _a2, _b2;
      ((_a2 = H.target) == null ? void 0 : _a2.tagName) !== "CANVAS" && ((_b2 = a(r)) == null ? void 0 : _b2.onkeyup(H));
    }
    gt(() => xy((H) => K.shakeFor(H)));
    let E = X(null);
    gt(() => {
      const H = K.quake;
      if (!(!H.strength || !a(E))) return dy(a(E), H.strength, H.at);
    });
    function C(H) {
      var _a2;
      ((_a2 = H.target) == null ? void 0 : _a2.closest('input:not([type=range]):not([type=checkbox]):not([type=radio]), textarea, [contenteditable="true"]')) || H.preventDefault();
    }
    function M() {
      var _a2;
      return ((_a2 = a(r)) == null ? void 0 : _a2.getMapViewport()) ?? null;
    }
    const U = "local", T = le(() => {
      Dt.toolRevision, Dt.hoverRevision;
      const H = Dt.hoverTile, Ae = Dt.activeToolId;
      if (!H) return [];
      const Re = vo(H[0], H[1], Ae);
      return [
        {
          playerId: U,
          local: true,
          toolId: Ae,
          anchorSpace: "world-tile",
          visible: true,
          tile: Re,
          rimPolicy: "fat",
          representations: {
            dom: []
          }
        }
      ];
    }), L = le(() => {
      var _a2, _b2;
      K.mapCameraRevision, Dt.toolRevision, Dt.hoverRevision;
      const H = Dt.hoverTile, Ae = Dt.activeToolId, Re = (_b2 = (_a2 = a(r)) == null ? void 0 : _a2.getMapViewport) == null ? void 0 : _b2.call(_a2);
      if (!H || !Re || Re.screenWidth <= 0 || Re.screenHeight <= 0) return {};
      const Qe = vo(H[0], H[1], Ae), ne = Lm(Re, Qe.x, Qe.y, Qe.w, Qe.h);
      return ne.w <= 0 || ne.h <= 0 ? {} : {
        [U]: ne
      };
    });
    let O = null, z = null;
    Wr(async () => {
      var _a2;
      if (console.log("MicropolisView: onMount: initializing micropolisengine..."), O = ig(), z = sb(), i = () => {
        var _a3, _b2;
        (_b2 = (_a3 = a(r)) == null ? void 0 : _a3.render) == null ? void 0 : _b2.call(_a3);
      }, n = await zp(K.engineCallback, i), K.attach(n), n.setPaused(true), n.syncMapViews(), await a(r).initialize(n), I(o, ((_a2 = a(r)) == null ? void 0 : _a2.drawsOverlays()) ?? false, true), y_(n, $t, Jv, {
        get: () => {
          var _a3;
          return ((_a3 = a(r)) == null ? void 0 : _a3.getView()) ?? null;
        },
        set: (H) => {
          var _a3;
          return (_a3 = a(r)) == null ? void 0 : _a3.setView(H);
        },
        tool: () => Dt.activeToolId
      }), n.setPaused(false), console.log("MicropolisView: onMount:", "micropolisSimulator:", n), typeof window < "u") {
        const H = window;
        H.micropolisSkywrite = Bf, H.micropolisSkyPilot = Uf;
      }
    }), Rl(() => {
      console.log("MicropolisView: onDestroy"), O == null ? void 0 : O(), z == null ? void 0 : z(), K.registerMapPan(null), K.registerMapCamera(null), tu(null), K.registerEarthquake(null), K.detach(), Hp(i || void 0);
    });
    var W = __();
    xn("keydown", $r, x), xn("keyup", $r, b);
    var he = P(W);
    Ak(he, {});
    var me = A(he, 2), we = P(me), Q = P(we);
    sn(Dy(Q, {
      onpie: y
    }), (H) => I(r, H, true), () => a(r));
    var pe = A(Q, 2);
    {
      let H = le(() => !a(o));
      a_(pe, {
        getViewport: M,
        get simulator() {
          return n;
        },
        get draw() {
          return a(H);
        }
      });
    }
    var Pe = A(pe, 2);
    {
      var ye = (H) => {
        m_(H, {
          backend: "dom",
          get presences() {
            return a(T);
          },
          get domFrameRects() {
            return a(L);
          }
        });
      };
      Ie(Pe, (H) => {
        a(o) || H(ye);
      });
    }
    var Ue = A(Pe, 2);
    ub(Ue, {});
    var se = A(Ue, 2);
    Lk(se, {});
    var be = A(se, 2);
    mb(be, {});
    var ke = A(be, 2);
    {
      var ie = (H) => {
        To(H, {
          get pie() {
            return c;
          },
          get at() {
            return a(u);
          },
          pressed: true,
          get lock() {
            return Ao;
          },
          onchoose: v,
          oncancel: g,
          onhighlight: (Ae, Re) => yo(Re)
        });
      };
      Ie(ke, (H) => {
        a(u) && H(ie);
      });
    }
    S(we);
    var fe = A(we, 2);
    Ck(fe, {}), S(me);
    var q = A(me, 2);
    wk(q, {});
    var ge = A(q, 2);
    Vb(ge, {});
    var Le = A(ge, 2);
    {
      var Ee = (H) => {
        {
          let Ae = le(() => ({
            x: Ur.x,
            y: Ur.y
          }));
          zb(H, {
            get rows() {
              return oa.rows;
            },
            get hotX() {
              return oa.hotX;
            },
            get hotY() {
              return oa.hotY;
            },
            get at() {
              return a(Ae);
            }
          });
        }
      };
      Ie(Le, (H) => {
        a(f) && !a(h) && H(Ee);
      });
    }
    S(W), sn(W, (H) => I(E, H), () => a(E)), xn("dragstart", W, (H) => H.preventDefault()), J("contextmenu", W, C), V(t, W), _t();
  };
  tn([
    "contextmenu"
  ]);
})();
export {
  N_ as M,
  __tla
};
