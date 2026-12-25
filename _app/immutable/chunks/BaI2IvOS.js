const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./98dOq9ol.js","./CA2ViqGK.js"])))=>i.map(i=>d[i]);
var __defProp = Object.defineProperty;
var __typeError = (msg) => {
  throw TypeError(msg);
};
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
import { d as Jp, a as V, f as ae, c as Bn, e as ur, t as su } from "./B2n41Y6H.js";
import { o as Hr, a as Ql } from "./BDiDAp2H.js";
import { aX as Qp, U as Zp, h as Fs, d as em, q as Sd, v as gr, u as Td, G as tm, aY as nm, aP as rm, aZ as sm, a_ as im, a$ as om, b0 as xd, Q as Ur, Y as iu, b1 as am, r as S, b as lm, m as cm, aw as bi, a8 as K, ae as Lt, w as o, a9 as C, b2 as Bt, p as _t, B as ht, f as gt, a as kt, t as ve, s as A, c as P, x as ye, aL as nn, b3 as zr, b4 as ya, y as um, ak as dm } from "./CA2ViqGK.js";
import { d as rn, a as se, e as An, s as oe } from "./nlfkhrBh.js";
import { B as fm, i as Le } from "./qttXzvwW.js";
import { b as ln } from "./CWS0aOqh.js";
import { _ as hm, p as Ct, c as pm } from "./wQEP9J7G.js";
import { t as mm, s as et, c as pr } from "./B0Vp23SB.js";
import { D as gm, C as ou, c as vm, t as Vi, p as ym, a as bm, d as wm, r as _m, b as km, P as ba } from "./BtSAfBMJ.js";
import { s as he, r as Vt, a as Vn, b as Un } from "./D-ZxpiCb.js";
import { e as lt, i as ao } from "./98dOq9ol.js";
import { i as Zl } from "./PcqeKypV.js";
let KS;
let __tla = (async () => {
  var _e, _t2;
  const Sm = Symbol("NaN");
  function Tm(t, e, n) {
    Fs && em();
    var r = new fm(t), s = !Qp();
    Zp(() => {
      var a = e();
      a !== a && (a = Sm), s && a !== null && typeof a == "object" && (a = {}), r.ensure(a, n);
    });
  }
  function Hn(t, e, n) {
    Sd(() => {
      var r = gr(() => e(t, n == null ? void 0 : n()) || {});
      if (n && (r == null ? void 0 : r.update)) {
        var s = false, a = {};
        Td(() => {
          var c = n();
          tm(c), s && nm(a, c) && (a = c, r.update(c));
        }), s = true;
      }
      if (r == null ? void 0 : r.destroy) return () => r.destroy();
    });
  }
  function wa(t, e = {}, n, r) {
    for (var s in n) {
      var a = n[s];
      e[s] !== a && (n[s] == null ? t.style.removeProperty(s) : t.style.setProperty(s, a, r));
    }
  }
  function At(t, e, n, r) {
    var s = t.__style;
    if (Fs || s !== e) {
      var a = mm(e, r);
      (!Fs || a !== t.getAttribute("style")) && (a == null ? t.removeAttribute("style") : t.style.cssText = a), t.__style = e;
    } else r && (Array.isArray(r) ? (wa(t, n == null ? void 0 : n[0], r[0]), wa(t, n == null ? void 0 : n[1], r[1], "important")) : wa(t, n, r));
    return r;
  }
  function Ai(t, e, n = false) {
    if (t.multiple) {
      if (e == null) return;
      if (!sm(e)) return im();
      for (var r of t.options) r.selected = e.includes(li(r));
      return;
    }
    for (r of t.options) {
      var s = li(r);
      if (om(s, e)) {
        r.selected = true;
        return;
      }
    }
    (!n || e !== void 0) && (t.selectedIndex = -1);
  }
  function Ho(t) {
    var e = new MutationObserver(() => {
      Ai(t, t.__value);
    });
    e.observe(t, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: [
        "value"
      ]
    }), rm(() => {
      e.disconnect();
    });
  }
  function xm(t, e, n = e) {
    var r = /* @__PURE__ */ new WeakSet(), s = true;
    xd(t, "change", (a) => {
      var c = a ? "[selected]" : ":checked", u;
      if (t.multiple) u = [].map.call(t.querySelectorAll(c), li);
      else {
        var f = t.querySelector(c) ?? t.querySelector("option:not([disabled])");
        u = f && li(f);
      }
      n(u), t.__value = u, Ur !== null && r.add(Ur);
    }), Sd(() => {
      var a = e();
      if (t === document.activeElement) {
        var c = Ur;
        if (r.has(c)) return;
      }
      if (Ai(t, a, s), s && a === void 0) {
        var u = t.querySelector(":checked");
        u !== null && (a = li(u), n(a));
      }
      t.__value = a, s = false;
    }), Ho(t);
  }
  function li(t) {
    return "__value" in t ? t.__value : t.value;
  }
  let _a = null;
  function Em() {
    var _a2, _b2;
    if (_a === null) {
      var t = cm("select");
      t.innerHTML = Jp("<option><span>t</span></option>"), _a = ((_b2 = (_a2 = t.firstChild) == null ? void 0 : _a2.firstChild) == null ? void 0 : _b2.nodeType) === 1;
    }
    return _a;
  }
  function Am(t, e) {
    var n = Fs;
    Em() || (iu(false), t.textContent = "", t.append(am("")));
    try {
      e();
    } finally {
      n && (Fs ? S(t) : (iu(true), lm(t)));
    }
  }
  function Pm(t, e, n = e) {
    var r = /* @__PURE__ */ new WeakSet();
    xd(t, "input", async (s) => {
      var a = s ? t.defaultValue : t.value;
      if (a = ka(t) ? Sa(a) : a, n(a), Ur !== null && r.add(Ur), await bi(), a !== (a = e())) {
        var c = t.selectionStart, u = t.selectionEnd, f = t.value.length;
        if (t.value = a ?? "", u !== null) {
          var h = t.value.length;
          c === u && u === f && h > f ? (t.selectionStart = h, t.selectionEnd = h) : (t.selectionStart = c, t.selectionEnd = Math.min(u, h));
        }
      }
    }), (Fs && t.defaultValue !== t.value || gr(e) == null && t.value) && (n(ka(t) ? Sa(t.value) : t.value), Ur !== null && r.add(Ur)), Td(() => {
      var s = e();
      if (t === document.activeElement) {
        var a = Ur;
        if (r.has(a)) return;
      }
      ka(t) && s === Sa(t.value) || t.type === "date" && !s && !t.value || s !== t.value && (t.value = s ?? "");
    });
  }
  function ka(t) {
    var e = t.type;
    return e === "number" || e === "range";
  }
  function Sa(t) {
    return t === "" ? null : +t;
  }
  const cr = [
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
  ], qo = "normal";
  function Ws(t) {
    return cr.find((e) => e.id === t) ?? cr.find((e) => e.id === qo);
  }
  function Ed(t) {
    const e = t.engineSpeed === 3 ? 1 : t.engineSpeed === 2 ? 0.3333333333333333 : 0.2;
    return t.ticksPerSecond * t.passes * e / (t.every ?? 1);
  }
  async function Mm(t = {}) {
    var _a2, _b2, _c2, _d2, _e3, _f2;
    var e;
    (function() {
      var _a3;
      function i($) {
        $ = $.split("-")[0];
        for (var ge = $.split(".").slice(0, 3); ge.length < 3; ) ge.push("00");
        return ge = ge.map((Pe, We, Be) => Pe.padStart(2, "0")), ge.join("");
      }
      var l = ($) => [
        $ / 1e4 | 0,
        ($ / 100 | 0) % 100,
        $ % 100
      ].join("."), d = 2147483647, p = typeof process < "u" && ((_a3 = process.versions) == null ? void 0 : _a3.node) ? i(process.versions.node) : d;
      if (p < 180300) throw new Error(`This emscripten-generated code requires node v${l(180300)} (detected v${l(p)})`);
      var w = typeof navigator < "u" && navigator.userAgent;
      if (w) {
        var E = w.includes("Safari/") && !w.includes("Chrome/") && w.match(/Version\/(\d+\.?\d*\.?\d*)/) ? i(w.match(/Version\/(\d+\.?\d*\.?\d*)/)[1]) : d;
        if (E < 15e4) throw new Error(`This emscripten-generated code requires Safari v${l(15e4)} (detected v${E})`);
        var R = w.match(/Firefox\/(\d+(?:\.\d+)?)/) ? parseFloat(w.match(/Firefox\/(\d+(?:\.\d+)?)/)[1]) : d;
        if (R < 79) throw new Error(`This emscripten-generated code requires Firefox v79 (detected v${R})`);
        var F = w.match(/Chrome\/(\d+(?:\.\d+)?)/) ? parseFloat(w.match(/Chrome\/(\d+(?:\.\d+)?)/)[1]) : d;
        if (F < 85) throw new Error(`This emscripten-generated code requires Chrome v85 (detected v${F})`);
      }
    })();
    var n = t, r = !!globalThis.window, s = !!globalThis.WorkerGlobalScope, a = ((_b2 = (_a2 = globalThis.process) == null ? void 0 : _a2.versions) == null ? void 0 : _b2.node) && ((_c2 = globalThis.process) == null ? void 0 : _c2.type) != "renderer", c = !r && !a && !s;
    if (a) {
      const { createRequire: i } = await hm(async () => {
        const { createRequire: l } = await import("./98dOq9ol.js").then((d) => d._);
        return {
          createRequire: l
        };
      }, __vite__mapDeps([0,1]), import.meta.url);
      var u = i(import.meta.url);
    }
    n.expectedDataFileDownloads || (n.expectedDataFileDownloads = 0), n.expectedDataFileDownloads++, (() => {
      var i = typeof ENVIRONMENT_IS_PTHREAD < "u" && ENVIRONMENT_IS_PTHREAD, l = typeof ENVIRONMENT_IS_WASM_WORKER < "u" && ENVIRONMENT_IS_WASM_WORKER;
      if (i || l) return;
      var d = globalThis.process && globalThis.process.versions && globalThis.process.versions.node && globalThis.process.type != "renderer";
      async function p(w) {
        typeof window == "object" ? window.encodeURIComponent(window.location.pathname.substring(0, window.location.pathname.lastIndexOf("/")) + "/") : typeof process > "u" && typeof location < "u" && encodeURIComponent(location.pathname.substring(0, location.pathname.lastIndexOf("/")) + "/");
        var E = "build/micropolisengine.data", R = "micropolisengine.data", F = n.locateFile ? n.locateFile(R, "") : R, $ = w.remote_package_size;
        async function ge(Me, Ke) {
          if (d) {
            var pt = u("fs").readFileSync(Me);
            return new Uint8Array(pt).buffer;
          }
          n.dataFileDownloads || (n.dataFileDownloads = {});
          try {
            var Mt = await fetch(Me);
          } catch (ir) {
            throw new Error(`Network Error: ${Me}`, {
              e: ir
            });
          }
          if (!Mt.ok) throw new Error(`${Mt.status}: ${Mt.url}`);
          const Et = [], $t = Mt.headers, Kt = Number($t.get("Content-Length") || Ke);
          let bn = 0;
          n.setStatus && n.setStatus("Downloading data...");
          const On = Mt.body.getReader();
          for (; ; ) {
            var { done: Zt, value: vs } = await On.read();
            if (Zt) break;
            Et.push(vs), bn += vs.length, n.dataFileDownloads[Me] = {
              loaded: bn,
              total: Kt
            };
            let ir = 0, qi = 0;
            for (const ru of Object.values(n.dataFileDownloads)) ir += ru.loaded, qi += ru.total;
            n.setStatus && n.setStatus(`Downloading data... (${ir}/${qi})`);
          }
          const Xs = new Uint8Array(Et.map((ir) => ir.length).reduce((ir, qi) => ir + qi, 0));
          let nu = 0;
          for (const ir of Et) Xs.set(ir, nu), nu += ir.length;
          return Xs.buffer;
        }
        var Pe, We = n.getPreloadedPackage && n.getPreloadedPackage(F, $);
        We || (Pe = ge(F, $));
        async function Be(Me) {
          function Ke($t, Kt) {
            if (!$t) throw new Error(Kt);
          }
          Me.FS_createPath("/", "cities", true, true);
          for (var pt of w.files) {
            var Mt = pt.filename;
            Me.addRunDependency(`fp ${Mt}`);
          }
          async function Et($t) {
            Ke($t, "Loading data file failed."), Ke($t.constructor.name === ArrayBuffer.name, "bad input to processPackageData " + $t.constructor.name);
            var Kt = new Uint8Array($t);
            for (var bn of w.files) {
              var On = bn.filename, Zt = Kt.subarray(bn.start, bn.end);
              Me.FS_createDataFile(On, null, Zt, true, true, true), Me.removeRunDependency(`fp ${On}`);
            }
            Me.removeRunDependency("datafile_build/micropolisengine.data");
          }
          Me.addRunDependency("datafile_build/micropolisengine.data"), Me.preloadResults || (Me.preloadResults = {}), Me.preloadResults[E] = {
            fromCache: false
          }, We || (We = await Pe), Et(We);
        }
        n.calledRun ? Be(n) : (n.preRun || (n.preRun = []), n.preRun.push(Be));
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
    f.forEach((i) => {
      if (n.preRun.indexOf(i) < 0) throw "All preRun tasks that exist before user pre-js code should remain after; did you replace Module or modify Module.preRun?";
    });
    var h = (i, l) => {
      throw l;
    }, g = import.meta.url, v = "";
    function y(i) {
      return n.locateFile ? n.locateFile(i, v) : v + i;
    }
    var _, x;
    if (a) {
      if (!(((_e3 = (_d2 = globalThis.process) == null ? void 0 : _d2.versions) == null ? void 0 : _e3.node) && ((_f2 = globalThis.process) == null ? void 0 : _f2.type) != "renderer")) throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");
      var m = u("node:fs");
      g.startsWith("file:") && (v = u("node:path").dirname(u("node:url").fileURLToPath(g)) + "/"), x = (l) => {
        l = I(l) ? new URL(l) : l;
        var d = m.readFileSync(l);
        return M(Buffer.isBuffer(d)), d;
      }, _ = async (l, d = true) => {
        l = I(l) ? new URL(l) : l;
        var p = m.readFileSync(l, d ? void 0 : "utf8");
        return M(d ? Buffer.isBuffer(p) : typeof p == "string"), p;
      }, process.argv.length > 1 && process.argv[1].replace(/\\/g, "/"), process.argv.slice(2), h = (l, d) => {
        throw process.exitCode = l, d;
      };
    } else if (!c) if (r || s) {
      try {
        v = new URL(".", g).href;
      } catch {
      }
      if (!(globalThis.window || globalThis.WorkerGlobalScope)) throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");
      s && (x = (i) => {
        var l = new XMLHttpRequest();
        return l.open("GET", i, false), l.responseType = "arraybuffer", l.send(null), new Uint8Array(l.response);
      }), _ = async (i) => {
        M(!I(i), "readAsync does not work with file:// URLs");
        var l = await fetch(i, {
          credentials: "same-origin"
        });
        if (l.ok) return l.arrayBuffer();
        throw new Error(l.status + " : " + l.url);
      };
    } else throw new Error("environment detection error");
    var T = console.log.bind(console), L = console.error.bind(console);
    M(!c, "shell environment detected but not enabled at build time.  Add `shell` to `-sENVIRONMENT` to enable.");
    var k;
    globalThis.WebAssembly || L("no native wasm support detected");
    var D = false;
    function M(i, l) {
      i || we("Assertion failed" + (l ? ": " + l : ""));
    }
    var I = (i) => i.startsWith("file://");
    function N() {
      var i = ma();
      M((i & 3) == 0), i == 0 && (i += 4), j[i >> 2] = 34821223, j[i + 4 >> 2] = 2310721022, j[0] = 1668509029;
    }
    function B() {
      if (!D) {
        var i = ma();
        i == 0 && (i += 4);
        var l = j[i >> 2], d = j[i + 4 >> 2];
        (l != 34821223 || d != 2310721022) && we(`Stack overflow! Stack cookie has been overwritten at ${je(i)}, expected hex dwords 0x89BACDFE and 0x2135467, but received ${je(d)} ${je(l)}`), j[0] != 1668509029 && we("Runtime error: The application has corrupted its heap memory area (address zero)!");
      }
    }
    (() => {
      var i = new Int16Array(1), l = new Int8Array(i.buffer);
      i[0] = 25459, (l[0] !== 115 || l[1] !== 99) && we("Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)");
    })();
    function z(i) {
      Object.getOwnPropertyDescriptor(n, i) || Object.defineProperty(n, i, {
        configurable: true,
        set() {
          we(`Attempt to set \`Module.${i}\` after it has already been processed.  This can happen, for example, when code is injected via '--post-js' rather than '--pre-js'`);
        }
      });
    }
    function pe(i) {
      return () => M(false, `call to '${i}' via reference taken before Wasm module initialization`);
    }
    function be(i) {
      Object.getOwnPropertyDescriptor(n, i) && we(`\`Module.${i}\` was supplied but \`${i}\` not included in INCOMING_MODULE_JS_API`);
    }
    function ke(i) {
      return i === "FS_createPath" || i === "FS_createDataFile" || i === "FS_createPreloadedFile" || i === "FS_preloadFile" || i === "FS_unlink" || i === "addRunDependency" || i === "FS_createLazyFile" || i === "FS_createDevice" || i === "removeRunDependency";
    }
    function te(i) {
      me(i);
    }
    function me(i) {
      Object.getOwnPropertyDescriptor(n, i) || Object.defineProperty(n, i, {
        configurable: true,
        get() {
          var l = `'${i}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)`;
          ke(i) && (l += ". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"), we(l);
        }
      });
    }
    var ie, Z, _e2 = false;
    function G() {
      var i = Hi.buffer;
      Ie = new Int8Array(i), ne = new Int16Array(i), Ue = new Uint8Array(i), n.HEAPU16 = fe = new Uint16Array(i), Y = new Int32Array(i), j = new Uint32Array(i), dt = new Float32Array(i), J = new Float64Array(i), Oe = new BigInt64Array(i), qe = new BigUint64Array(i);
    }
    M(globalThis.Int32Array && globalThis.Float64Array && Int32Array.prototype.subarray && Int32Array.prototype.set, "JS engine does not provide full typed array support");
    function ce() {
      if (n.preRun) for (typeof n.preRun == "function" && (n.preRun = [
        n.preRun
      ]); n.preRun.length; ) Ae(n.preRun.shift());
      z("preRun"), ze(X);
    }
    function Se() {
      M(!_e2), _e2 = true, B(), !n.noFSInit && !b.initialized && b.init(), gs.__wasm_call_ctors(), b.ignorePermissions = false;
    }
    function Ce() {
      if (B(), n.postRun) for (typeof n.postRun == "function" && (n.postRun = [
        n.postRun
      ]); n.postRun.length; ) Ze(n.postRun.shift());
      z("postRun"), ze(Je);
    }
    function we(i) {
      var _a3;
      (_a3 = n.onAbort) == null ? void 0 : _a3.call(n, i), i = `Aborted(${i})`, L(i), D = true;
      var l = new WebAssembly.RuntimeError(i);
      throw Z == null ? void 0 : Z(l), l;
    }
    function q(i, l) {
      return (...d) => {
        M(_e2, `native function \`${i}\` called before runtime initialization`);
        var p = gs[i];
        return M(p, `exported native function \`${i}\` not found`), M(d.length <= l, `native function \`${i}\` called with ${d.length} args but expects ${l}`), p(...d);
      };
    }
    var re;
    function Te() {
      return n.locateFile ? y("micropolisengine.wasm") : new URL("" + new URL("../assets/micropolisengine.B441rtZA.wasm", import.meta.url).href, import.meta.url).href;
    }
    function Ee(i) {
      if (i == re && k) return new Uint8Array(k);
      if (x) return x(i);
      throw "both async and sync fetching of the wasm failed";
    }
    async function le(i) {
      if (!k) try {
        var l = await _(i);
        return new Uint8Array(l);
      } catch {
      }
      return Ee(i);
    }
    async function Ne(i, l) {
      try {
        var d = await le(i), p = await WebAssembly.instantiate(d, l);
        return p;
      } catch (w) {
        L(`failed to asynchronously prepare wasm: ${w}`), I(i) && L(`warning: Loading from a file URI (${i}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`), we(w);
      }
    }
    async function Ve(i, l, d) {
      if (!i && !a) try {
        var p = fetch(l, {
          credentials: "same-origin"
        }), w = await WebAssembly.instantiateStreaming(p, d);
        return w;
      } catch (E) {
        L(`wasm streaming compile failed: ${E}`), L("falling back to ArrayBuffer instantiation");
      }
      return Ne(l, d);
    }
    function Ye() {
      var i = {
        env: eu,
        wasi_snapshot_preview1: eu
      };
      return i;
    }
    async function Q() {
      function i(R, F) {
        return gs = R.exports, Gp(gs), G(), gs;
      }
      var l = n;
      function d(R) {
        return M(n === l, "the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?"), l = null, i(R.instance);
      }
      var p = Ye();
      if (n.instantiateWasm) return new Promise((R, F) => {
        try {
          n.instantiateWasm(p, ($, ge) => {
            R(i($, ge));
          });
        } catch ($) {
          L(`Module.instantiateWasm callback failed with error: ${$}`), F($);
        }
      });
      re ?? (re = Te());
      var w = await Ve(k, re, p), E = d(w);
      return E;
    }
    class U {
      constructor(l) {
        __publicField(this, "name", "ExitStatus");
        this.message = `Program terminated with exit(${l})`, this.status = l;
      }
    }
    var ne, Y, Oe, Ie, dt, J, fe, j, qe, Ue, ze = (i) => {
      for (; i.length > 0; ) i.shift()(n);
    }, Je = [], Ze = (i) => Je.push(i), X = [], Ae = (i) => X.push(i), He = true;
    function je(i) {
      return M(typeof i == "number", `ptrToString expects a number, got ${typeof i}`), i >>>= 0, "0x" + i.toString(16).padStart(8, "0");
    }
    var ct = (i) => {
      ct.shown || (ct.shown = {}), ct.shown[i] || (ct.shown[i] = 1, a && (i = "warning: " + i), L(i));
    }, wt = globalThis.TextDecoder && new TextDecoder(), Re = (i, l, d, p) => {
      var w = l + d;
      if (p) return w;
      for (; i[l] && !(l >= w); ) ++l;
      return l;
    }, $e = (i, l = 0, d, p) => {
      var w = Re(i, l, d, p);
      if (w - l > 16 && i.buffer && wt) return wt.decode(i.subarray(l, w));
      for (var E = ""; l < w; ) {
        var R = i[l++];
        if (!(R & 128)) {
          E += String.fromCharCode(R);
          continue;
        }
        var F = i[l++] & 63;
        if ((R & 224) == 192) {
          E += String.fromCharCode((R & 31) << 6 | F);
          continue;
        }
        var $ = i[l++] & 63;
        if ((R & 240) == 224 ? R = (R & 15) << 12 | F << 6 | $ : ((R & 248) != 240 && ct(`Invalid UTF-8 leading byte ${je(R)} encountered when deserializing a UTF-8 string in wasm memory to a JS string!`), R = (R & 7) << 18 | F << 12 | $ << 6 | i[l++] & 63), R < 65536) E += String.fromCharCode(R);
        else {
          var ge = R - 65536;
          E += String.fromCharCode(55296 | ge >> 10, 56320 | ge & 1023);
        }
      }
      return E;
    }, ut = (i, l, d) => (M(typeof i == "number", `UTF8ToString expects a number (got ${typeof i})`), i ? $e(Ue, i, l, d) : ""), Jt = (i, l, d, p) => we(`Assertion failed: ${ut(i)}, at: ` + [
      l ? ut(l) : "unknown filename",
      d,
      p ? ut(p) : "unknown function"
    ]);
    class yt {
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
        l = l ? 1 : 0, Ie[this.ptr + 12] = l;
      }
      get_caught() {
        return Ie[this.ptr + 12] != 0;
      }
      set_rethrown(l) {
        l = l ? 1 : 0, Ie[this.ptr + 13] = l;
      }
      get_rethrown() {
        return Ie[this.ptr + 13] != 0;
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
    var sn = (i, l, d) => {
      var p = new yt(i);
      p.init(l, d), M(false, "Exception thrown, but exception catching is not enabled. Compile with -sNO_DISABLE_EXCEPTION_CATCHING or -sEXCEPTION_CATCHING_ALLOWED=[..] to catch.");
    }, It = () => {
      M(xt.varargs != null);
      var i = Y[+xt.varargs >> 2];
      return xt.varargs += 4, i;
    }, Xt = It, it = {
      isAbs: (i) => i.charAt(0) === "/",
      splitPath: (i) => {
        var l = /^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;
        return l.exec(i).slice(1);
      },
      normalizeArray: (i, l) => {
        for (var d = 0, p = i.length - 1; p >= 0; p--) {
          var w = i[p];
          w === "." ? i.splice(p, 1) : w === ".." ? (i.splice(p, 1), d++) : d && (i.splice(p, 1), d--);
        }
        if (l) for (; d; d--) i.unshift("..");
        return i;
      },
      normalize: (i) => {
        var l = it.isAbs(i), d = i.slice(-1) === "/";
        return i = it.normalizeArray(i.split("/").filter((p) => !!p), !l).join("/"), !i && !l && (i = "."), i && d && (i += "/"), (l ? "/" : "") + i;
      },
      dirname: (i) => {
        var l = it.splitPath(i), d = l[0], p = l[1];
        return !d && !p ? "." : (p && (p = p.slice(0, -1)), d + p);
      },
      basename: (i) => i && i.match(/([^\/]+|\/)\/*$/)[1],
      join: (...i) => it.normalize(i.join("/")),
      join2: (i, l) => it.normalize(i + "/" + l)
    }, dn = () => {
      if (a) {
        var i = u("node:crypto");
        return (l) => i.randomFillSync(l);
      }
      return (l) => (crypto.getRandomValues(l), 0);
    }, mn = (i) => (mn = dn())(i), fn = {
      resolve: (...i) => {
        for (var l = "", d = false, p = i.length - 1; p >= -1 && !d; p--) {
          var w = p >= 0 ? i[p] : b.cwd();
          if (typeof w != "string") throw new TypeError("Arguments to path.resolve must be strings");
          if (!w) return "";
          l = w + "/" + l, d = it.isAbs(w);
        }
        return l = it.normalizeArray(l.split("/").filter((E) => !!E), !d).join("/"), (d ? "/" : "") + l || ".";
      },
      relative: (i, l) => {
        i = fn.resolve(i).slice(1), l = fn.resolve(l).slice(1);
        function d(ge) {
          for (var Pe = 0; Pe < ge.length && ge[Pe] === ""; Pe++) ;
          for (var We = ge.length - 1; We >= 0 && ge[We] === ""; We--) ;
          return Pe > We ? [] : ge.slice(Pe, We - Pe + 1);
        }
        for (var p = d(i.split("/")), w = d(l.split("/")), E = Math.min(p.length, w.length), R = E, F = 0; F < E; F++) if (p[F] !== w[F]) {
          R = F;
          break;
        }
        for (var $ = [], F = R; F < p.length; F++) $.push("..");
        return $ = $.concat(w.slice(R)), $.join("/");
      }
    }, ot = [], Wt = (i) => {
      for (var l = 0, d = 0; d < i.length; ++d) {
        var p = i.charCodeAt(d);
        p <= 127 ? l++ : p <= 2047 ? l += 2 : p >= 55296 && p <= 57343 ? (l += 4, ++d) : l += 3;
      }
      return l;
    }, wn = (i, l, d, p) => {
      if (M(typeof i == "string", `stringToUTF8Array expects a string (got ${typeof i})`), !(p > 0)) return 0;
      for (var w = d, E = d + p - 1, R = 0; R < i.length; ++R) {
        var F = i.codePointAt(R);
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
          F > 1114111 && ct(`Invalid Unicode code point ${je(F)} encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF).`), l[d++] = 240 | F >> 18, l[d++] = 128 | F >> 12 & 63, l[d++] = 128 | F >> 6 & 63, l[d++] = 128 | F & 63, R++;
        }
      }
      return l[d] = 0, d - w;
    }, on = (i, l, d) => {
      var p = Wt(i) + 1, w = new Array(p), E = wn(i, w, 0, w.length);
      return w.length = E, w;
    }, Wn = () => {
      var _a3;
      if (!ot.length) {
        var i = null;
        if (a) {
          var l = 256, d = Buffer.alloc(l), p = 0, w = process.stdin.fd;
          try {
            p = m.readSync(w, d, 0, l);
          } catch (E) {
            if (E.toString().includes("EOF")) p = 0;
            else throw E;
          }
          p > 0 && (i = d.slice(0, p).toString("utf-8"));
        } else ((_a3 = globalThis.window) == null ? void 0 : _a3.prompt) && (i = window.prompt("Input: "), i !== null && (i += `
`));
        if (!i) return null;
        ot = on(i);
      }
      return ot.shift();
    }, gn = {
      ttys: [],
      init() {
      },
      shutdown() {
      },
      register(i, l) {
        gn.ttys[i] = {
          input: [],
          output: [],
          ops: l
        }, b.registerDevice(i, gn.stream_ops);
      },
      stream_ops: {
        open(i) {
          var l = gn.ttys[i.node.rdev];
          if (!l) throw new b.ErrnoError(43);
          i.tty = l, i.seekable = false;
        },
        close(i) {
          i.tty.ops.fsync(i.tty);
        },
        fsync(i) {
          i.tty.ops.fsync(i.tty);
        },
        read(i, l, d, p, w) {
          if (!i.tty || !i.tty.ops.get_char) throw new b.ErrnoError(60);
          for (var E = 0, R = 0; R < p; R++) {
            var F;
            try {
              F = i.tty.ops.get_char(i.tty);
            } catch {
              throw new b.ErrnoError(29);
            }
            if (F === void 0 && E === 0) throw new b.ErrnoError(6);
            if (F == null) break;
            E++, l[d + R] = F;
          }
          return E && (i.node.atime = Date.now()), E;
        },
        write(i, l, d, p, w) {
          if (!i.tty || !i.tty.ops.put_char) throw new b.ErrnoError(60);
          try {
            for (var E = 0; E < p; E++) i.tty.ops.put_char(i.tty, l[d + E]);
          } catch {
            throw new b.ErrnoError(29);
          }
          return p && (i.node.mtime = i.node.ctime = Date.now()), E;
        }
      },
      default_tty_ops: {
        get_char(i) {
          return Wn();
        },
        put_char(i, l) {
          l === null || l === 10 ? (T($e(i.output)), i.output = []) : l != 0 && i.output.push(l);
        },
        fsync(i) {
          var _a3;
          ((_a3 = i.output) == null ? void 0 : _a3.length) > 0 && (T($e(i.output)), i.output = []);
        },
        ioctl_tcgets(i) {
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
        ioctl_tcsets(i, l, d) {
          return 0;
        },
        ioctl_tiocgwinsz(i) {
          return [
            24,
            80
          ];
        }
      },
      default_tty1_ops: {
        put_char(i, l) {
          l === null || l === 10 ? (L($e(i.output)), i.output = []) : l != 0 && i.output.push(l);
        },
        fsync(i) {
          var _a3;
          ((_a3 = i.output) == null ? void 0 : _a3.length) > 0 && (L($e(i.output)), i.output = []);
        }
      }
    }, nt = (i) => {
      we("internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported");
    }, Fe = {
      ops_table: null,
      mount(i) {
        return Fe.createNode(null, "/", 16895, 0);
      },
      createNode(i, l, d, p) {
        if (b.isBlkdev(d) || b.isFIFO(d)) throw new b.ErrnoError(63);
        Fe.ops_table || (Fe.ops_table = {
          dir: {
            node: {
              getattr: Fe.node_ops.getattr,
              setattr: Fe.node_ops.setattr,
              lookup: Fe.node_ops.lookup,
              mknod: Fe.node_ops.mknod,
              rename: Fe.node_ops.rename,
              unlink: Fe.node_ops.unlink,
              rmdir: Fe.node_ops.rmdir,
              readdir: Fe.node_ops.readdir,
              symlink: Fe.node_ops.symlink
            },
            stream: {
              llseek: Fe.stream_ops.llseek
            }
          },
          file: {
            node: {
              getattr: Fe.node_ops.getattr,
              setattr: Fe.node_ops.setattr
            },
            stream: {
              llseek: Fe.stream_ops.llseek,
              read: Fe.stream_ops.read,
              write: Fe.stream_ops.write,
              mmap: Fe.stream_ops.mmap,
              msync: Fe.stream_ops.msync
            }
          },
          link: {
            node: {
              getattr: Fe.node_ops.getattr,
              setattr: Fe.node_ops.setattr,
              readlink: Fe.node_ops.readlink
            },
            stream: {}
          },
          chrdev: {
            node: {
              getattr: Fe.node_ops.getattr,
              setattr: Fe.node_ops.setattr
            },
            stream: b.chrdev_stream_ops
          }
        });
        var w = b.createNode(i, l, d, p);
        return b.isDir(w.mode) ? (w.node_ops = Fe.ops_table.dir.node, w.stream_ops = Fe.ops_table.dir.stream, w.contents = {}) : b.isFile(w.mode) ? (w.node_ops = Fe.ops_table.file.node, w.stream_ops = Fe.ops_table.file.stream, w.usedBytes = 0, w.contents = Fe.emptyFileContents ?? (Fe.emptyFileContents = new Uint8Array(0))) : b.isLink(w.mode) ? (w.node_ops = Fe.ops_table.link.node, w.stream_ops = Fe.ops_table.link.stream) : b.isChrdev(w.mode) && (w.node_ops = Fe.ops_table.chrdev.node, w.stream_ops = Fe.ops_table.chrdev.stream), w.atime = w.mtime = w.ctime = Date.now(), i && (i.contents[l] = w, i.atime = i.mtime = i.ctime = w.atime), w;
      },
      getFileDataAsTypedArray(i) {
        return M(b.isFile(i.mode), "getFileDataAsTypedArray called on non-file"), i.contents.subarray(0, i.usedBytes);
      },
      expandFileStorage(i, l) {
        var d = i.contents.length;
        if (!(d >= l)) {
          var p = 1024 * 1024;
          l = Math.max(l, d * (d < p ? 2 : 1.125) >>> 0), d && (l = Math.max(l, 256));
          var w = Fe.getFileDataAsTypedArray(i);
          i.contents = new Uint8Array(l), i.contents.set(w);
        }
      },
      resizeFileStorage(i, l) {
        if (i.usedBytes != l) {
          var d = i.contents;
          i.contents = new Uint8Array(l), i.contents.set(d.subarray(0, Math.min(l, i.usedBytes))), i.usedBytes = l;
        }
      },
      node_ops: {
        getattr(i) {
          var l = {};
          return l.dev = b.isChrdev(i.mode) ? i.id : 1, l.ino = i.id, l.mode = i.mode, l.nlink = 1, l.uid = 0, l.gid = 0, l.rdev = i.rdev, b.isDir(i.mode) ? l.size = 4096 : b.isFile(i.mode) ? l.size = i.usedBytes : b.isLink(i.mode) ? l.size = i.link.length : l.size = 0, l.atime = new Date(i.atime), l.mtime = new Date(i.mtime), l.ctime = new Date(i.ctime), l.blksize = 4096, l.blocks = Math.ceil(l.size / l.blksize), l;
        },
        setattr(i, l) {
          for (const d of [
            "mode",
            "atime",
            "mtime",
            "ctime"
          ]) l[d] != null && (i[d] = l[d]);
          l.size !== void 0 && Fe.resizeFileStorage(i, l.size);
        },
        lookup(i, l) {
          throw new b.ErrnoError(44);
        },
        mknod(i, l, d, p) {
          return Fe.createNode(i, l, d, p);
        },
        rename(i, l, d) {
          var p;
          try {
            p = b.lookupNode(l, d);
          } catch {
          }
          if (p) {
            if (b.isDir(i.mode)) for (var w in p.contents) throw new b.ErrnoError(55);
            b.hashRemoveNode(p);
          }
          delete i.parent.contents[i.name], l.contents[d] = i, i.name = d, l.ctime = l.mtime = i.parent.ctime = i.parent.mtime = Date.now();
        },
        unlink(i, l) {
          delete i.contents[l], i.ctime = i.mtime = Date.now();
        },
        rmdir(i, l) {
          var d = b.lookupNode(i, l);
          for (var p in d.contents) throw new b.ErrnoError(55);
          delete i.contents[l], i.ctime = i.mtime = Date.now();
        },
        readdir(i) {
          return [
            ".",
            "..",
            ...Object.keys(i.contents)
          ];
        },
        symlink(i, l, d) {
          var p = Fe.createNode(i, l, 41471, 0);
          return p.link = d, p;
        },
        readlink(i) {
          if (!b.isLink(i.mode)) throw new b.ErrnoError(28);
          return i.link;
        }
      },
      stream_ops: {
        read(i, l, d, p, w) {
          var E = i.node.contents;
          if (w >= i.node.usedBytes) return 0;
          var R = Math.min(i.node.usedBytes - w, p);
          return M(R >= 0), l.set(E.subarray(w, w + R), d), R;
        },
        write(i, l, d, p, w, E) {
          if (M(l.subarray, "FS.write expects a TypedArray"), l.buffer === Ie.buffer && (E = false), !p) return 0;
          var R = i.node;
          return R.mtime = R.ctime = Date.now(), E ? (M(w === 0, "canOwn must imply no weird position inside the file"), R.contents = l.subarray(d, d + p), R.usedBytes = p) : R.usedBytes === 0 && w === 0 ? (R.contents = l.slice(d, d + p), R.usedBytes = p) : (Fe.expandFileStorage(R, w + p), R.contents.set(l.subarray(d, d + p), w), R.usedBytes = Math.max(R.usedBytes, w + p)), p;
        },
        llseek(i, l, d) {
          var p = l;
          if (d === 1 ? p += i.position : d === 2 && b.isFile(i.node.mode) && (p += i.node.usedBytes), p < 0) throw new b.ErrnoError(28);
          return p;
        },
        mmap(i, l, d, p, w) {
          if (!b.isFile(i.node.mode)) throw new b.ErrnoError(43);
          var E, R, F = i.node.contents;
          if (!(w & 2) && F.buffer === Ie.buffer) R = false, E = F.byteOffset;
          else {
            if (R = true, E = nt(), !E) throw new b.ErrnoError(48);
            F && ((d > 0 || d + l < F.length) && (F.subarray ? F = F.subarray(d, d + l) : F = Array.prototype.slice.call(F, d, d + l)), Ie.set(F, E));
          }
          return {
            ptr: E,
            allocated: R
          };
        },
        msync(i, l, d, p, w) {
          return Fe.stream_ops.write(i, l, 0, p, d, false), 0;
        }
      }
    }, Ot = (i) => {
      if (typeof i != "string") return i;
      var l = {
        r: 0,
        "r+": 2,
        w: 577,
        "w+": 578,
        a: 1089,
        "a+": 1090
      }, d = l[i];
      if (typeof d > "u") throw new Error(`Unknown file open mode: ${i}`);
      return d;
    }, vn = (i) => (typeof i == "string" && (i = on(i)), i.subarray || (i = new Uint8Array(i)), i), en = (i, l) => {
      var d = 0;
      return i && (d |= 365), l && (d |= 146), d;
    }, Vr = (i) => ut(Qc(i)), Mr = {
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
    }, ds = async (i) => {
      var l = await _(i);
      return M(l, `Loading data file "${i}" failed (no arrayBuffer).`), new Uint8Array(l);
    }, fs = (...i) => b.createDataFile(...i), W = (i) => {
      for (var l = i; ; ) {
        if (!rt[i]) return i;
        i = l + Math.random();
      }
    }, ue = 0, De = null, rt = {}, at = null, Ge = (i) => {
      var _a3;
      if (ue--, (_a3 = n.monitorRunDependencies) == null ? void 0 : _a3.call(n, ue), M(i, "removeRunDependency requires an ID"), M(rt[i]), delete rt[i], ue == 0 && (at !== null && (clearInterval(at), at = null), De)) {
        var l = De;
        De = null, l();
      }
    }, bt = (i) => {
      var _a3, _b3;
      ue++, (_a3 = n.monitorRunDependencies) == null ? void 0 : _a3.call(n, ue), M(i, "addRunDependency requires an ID"), M(!rt[i]), rt[i] = 1, at === null && globalThis.setInterval && (at = setInterval(() => {
        if (D) {
          clearInterval(at), at = null;
          return;
        }
        var l = false;
        for (var d in rt) l || (l = true, L("still waiting on run dependencies:")), L(`dependency: ${d}`);
        l && L("(end of list)");
      }, 1e4), (_b3 = at.unref) == null ? void 0 : _b3.call(at));
    }, St = [], Ft = async (i, l) => {
      typeof Browser < "u" && Browser.init();
      for (var d of St) if (d.canHandle(l)) return M(d.handle.constructor.name === "AsyncFunction", "Filesystem plugin handlers must be async functions (See #24914)"), d.handle(i, l);
      return i;
    }, Tt = async (i, l, d, p, w, E, R, F) => {
      var $ = l ? fn.resolve(it.join2(i, l)) : i, ge = W(`cp ${$}`);
      bt(ge);
      try {
        var Pe = d;
        typeof d == "string" && (Pe = await ds(d)), Pe = await Ft(Pe, $), F == null ? void 0 : F(), E || fs(i, l, Pe, p, w, R);
      } finally {
        Ge(ge);
      }
    }, _n = (i, l, d, p, w, E, R, F, $, ge) => {
      Tt(i, l, d, p, w, F, $, ge).then(E).catch(R);
    }, b = {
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
        constructor(i) {
          super(_e2 ? Vr(i) : "");
          __publicField(this, "name", "ErrnoError");
          this.errno = i;
          for (var l in Mr) if (Mr[l] === i) {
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
        set object(i) {
          this.node = i;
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
        set flags(i) {
          this.shared.flags = i;
        }
        get position() {
          return this.shared.position;
        }
        set position(i) {
          this.shared.position = i;
        }
      },
      FSNode: class {
        constructor(i, l, d, p) {
          __publicField(this, "node_ops", {});
          __publicField(this, "stream_ops", {});
          __publicField(this, "readMode", 365);
          __publicField(this, "writeMode", 146);
          __publicField(this, "mounted", null);
          i || (i = this), this.parent = i, this.mount = i.mount, this.id = b.nextInode++, this.name = l, this.mode = d, this.rdev = p, this.atime = this.mtime = this.ctime = Date.now();
        }
        get read() {
          return (this.mode & this.readMode) === this.readMode;
        }
        set read(i) {
          i ? this.mode |= this.readMode : this.mode &= ~this.readMode;
        }
        get write() {
          return (this.mode & this.writeMode) === this.writeMode;
        }
        set write(i) {
          i ? this.mode |= this.writeMode : this.mode &= ~this.writeMode;
        }
        get isFolder() {
          return b.isDir(this.mode);
        }
        get isDevice() {
          return b.isChrdev(this.mode);
        }
      },
      lookupPath(i, l = {}) {
        if (!i) throw new b.ErrnoError(44);
        l.follow_mount ?? (l.follow_mount = true), it.isAbs(i) || (i = b.cwd() + "/" + i);
        e: for (var d = 0; d < 40; d++) {
          for (var p = i.split("/").filter((ge) => !!ge), w = b.root, E = "/", R = 0; R < p.length; R++) {
            var F = R === p.length - 1;
            if (F && l.parent) break;
            if (p[R] !== ".") {
              if (p[R] === "..") {
                if (E = it.dirname(E), b.isRoot(w)) {
                  i = E + "/" + p.slice(R + 1).join("/"), d--;
                  continue e;
                } else w = w.parent;
                continue;
              }
              E = it.join2(E, p[R]);
              try {
                w = b.lookupNode(w, p[R]);
              } catch (ge) {
                if ((ge == null ? void 0 : ge.errno) === 44 && F && l.noent_okay) return {
                  path: E
                };
                throw ge;
              }
              if (b.isMountpoint(w) && (!F || l.follow_mount) && (w = w.mounted.root), b.isLink(w.mode) && (!F || l.follow)) {
                if (!w.node_ops.readlink) throw new b.ErrnoError(52);
                var $ = w.node_ops.readlink(w);
                it.isAbs($) || ($ = it.dirname(E) + "/" + $), i = $ + "/" + p.slice(R + 1).join("/");
                continue e;
              }
            }
          }
          return {
            path: E,
            node: w
          };
        }
        throw new b.ErrnoError(32);
      },
      getPath(i) {
        for (var l; ; ) {
          if (b.isRoot(i)) {
            var d = i.mount.mountpoint;
            return l ? d[d.length - 1] !== "/" ? `${d}/${l}` : d + l : d;
          }
          l = l ? `${i.name}/${l}` : i.name, i = i.parent;
        }
      },
      hashName(i, l) {
        for (var d = 0, p = 0; p < l.length; p++) d = (d << 5) - d + l.charCodeAt(p) | 0;
        return (i + d >>> 0) % b.nameTable.length;
      },
      hashAddNode(i) {
        var l = b.hashName(i.parent.id, i.name);
        i.name_next = b.nameTable[l], b.nameTable[l] = i;
      },
      hashRemoveNode(i) {
        var l = b.hashName(i.parent.id, i.name);
        if (b.nameTable[l] === i) b.nameTable[l] = i.name_next;
        else for (var d = b.nameTable[l]; d; ) {
          if (d.name_next === i) {
            d.name_next = i.name_next;
            break;
          }
          d = d.name_next;
        }
      },
      lookupNode(i, l) {
        var d = b.mayLookup(i);
        if (d) throw new b.ErrnoError(d);
        for (var p = b.hashName(i.id, l), w = b.nameTable[p]; w; w = w.name_next) {
          var E = w.name;
          if (w.parent.id === i.id && E === l) return w;
        }
        return b.lookup(i, l);
      },
      createNode(i, l, d, p) {
        M(typeof i == "object");
        var w = new b.FSNode(i, l, d, p);
        return b.hashAddNode(w), w;
      },
      destroyNode(i) {
        b.hashRemoveNode(i);
      },
      isRoot(i) {
        return i === i.parent;
      },
      isMountpoint(i) {
        return !!i.mounted;
      },
      isFile(i) {
        return (i & 61440) === 32768;
      },
      isDir(i) {
        return (i & 61440) === 16384;
      },
      isLink(i) {
        return (i & 61440) === 40960;
      },
      isChrdev(i) {
        return (i & 61440) === 8192;
      },
      isBlkdev(i) {
        return (i & 61440) === 24576;
      },
      isFIFO(i) {
        return (i & 61440) === 4096;
      },
      isSocket(i) {
        return (i & 49152) === 49152;
      },
      flagsToPermissionString(i) {
        var l = [
          "r",
          "w",
          "rw"
        ][i & 3];
        return i & 512 && (l += "w"), l;
      },
      nodePermissions(i, l) {
        return b.ignorePermissions ? 0 : l.includes("r") && !(i.mode & 292) || l.includes("w") && !(i.mode & 146) || l.includes("x") && !(i.mode & 73) ? 2 : 0;
      },
      mayLookup(i) {
        if (!b.isDir(i.mode)) return 54;
        var l = b.nodePermissions(i, "x");
        return l || (i.node_ops.lookup ? 0 : 2);
      },
      mayCreate(i, l) {
        if (!b.isDir(i.mode)) return 54;
        try {
          var d = b.lookupNode(i, l);
          return 20;
        } catch {
        }
        return b.nodePermissions(i, "wx");
      },
      mayDelete(i, l, d) {
        var p;
        try {
          p = b.lookupNode(i, l);
        } catch (E) {
          return E.errno;
        }
        var w = b.nodePermissions(i, "wx");
        if (w) return w;
        if (d) {
          if (!b.isDir(p.mode)) return 54;
          if (b.isRoot(p) || b.getPath(p) === b.cwd()) return 10;
        } else if (b.isDir(p.mode)) return 31;
        return 0;
      },
      mayOpen(i, l) {
        if (!i) return 44;
        if (b.isLink(i.mode)) return 32;
        var d = b.flagsToPermissionString(l);
        return b.isDir(i.mode) && (d !== "r" || l & 576) ? 31 : b.nodePermissions(i, d);
      },
      checkOpExists(i, l) {
        if (!i) throw new b.ErrnoError(l);
        return i;
      },
      MAX_OPEN_FDS: 4096,
      nextfd() {
        for (var i = 0; i <= b.MAX_OPEN_FDS; i++) if (!b.streams[i]) return i;
        throw new b.ErrnoError(33);
      },
      getStreamChecked(i) {
        var l = b.getStream(i);
        if (!l) throw new b.ErrnoError(8);
        return l;
      },
      getStream: (i) => b.streams[i],
      createStream(i, l = -1) {
        return M(l >= -1), i = Object.assign(new b.FSStream(), i), l == -1 && (l = b.nextfd()), i.fd = l, b.streams[l] = i, i;
      },
      closeStream(i) {
        b.streams[i] = null;
      },
      dupStream(i, l = -1) {
        var _a3, _b3;
        var d = b.createStream(i, l);
        return (_b3 = (_a3 = d.stream_ops) == null ? void 0 : _a3.dup) == null ? void 0 : _b3.call(_a3, d), d;
      },
      doSetAttr(i, l, d) {
        var p = i == null ? void 0 : i.stream_ops.setattr, w = p ? i : l;
        p ?? (p = l.node_ops.setattr), b.checkOpExists(p, 63), p(w, d);
      },
      chrdev_stream_ops: {
        open(i) {
          var _a3, _b3;
          var l = b.getDevice(i.node.rdev);
          i.stream_ops = l.stream_ops, (_b3 = (_a3 = i.stream_ops).open) == null ? void 0 : _b3.call(_a3, i);
        },
        llseek() {
          throw new b.ErrnoError(70);
        }
      },
      major: (i) => i >> 8,
      minor: (i) => i & 255,
      makedev: (i, l) => i << 8 | l,
      registerDevice(i, l) {
        b.devices[i] = {
          stream_ops: l
        };
      },
      getDevice: (i) => b.devices[i],
      getMounts(i) {
        for (var l = [], d = [
          i
        ]; d.length; ) {
          var p = d.pop();
          l.push(p), d.push(...p.mounts);
        }
        return l;
      },
      syncfs(i, l) {
        typeof i == "function" && (l = i, i = false), b.syncFSRequests++, b.syncFSRequests > 1 && L(`warning: ${b.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);
        var d = b.getMounts(b.root.mount), p = 0;
        function w(F) {
          return M(b.syncFSRequests > 0), b.syncFSRequests--, l(F);
        }
        function E(F) {
          if (F) return E.errored ? void 0 : (E.errored = true, w(F));
          ++p >= d.length && w(null);
        }
        for (var R of d) R.type.syncfs ? R.type.syncfs(R, i, E) : E(null);
      },
      mount(i, l, d) {
        if (typeof i == "string") throw i;
        var p = d === "/", w = !d, E;
        if (p && b.root) throw new b.ErrnoError(10);
        if (!p && !w) {
          var R = b.lookupPath(d, {
            follow_mount: false
          });
          if (d = R.path, E = R.node, b.isMountpoint(E)) throw new b.ErrnoError(10);
          if (!b.isDir(E.mode)) throw new b.ErrnoError(54);
        }
        var F = {
          type: i,
          opts: l,
          mountpoint: d,
          mounts: []
        }, $ = i.mount(F);
        return $.mount = F, F.root = $, p ? b.root = $ : E && (E.mounted = F, E.mount && E.mount.mounts.push(F)), $;
      },
      unmount(i) {
        var l = b.lookupPath(i, {
          follow_mount: false
        });
        if (!b.isMountpoint(l.node)) throw new b.ErrnoError(28);
        var d = l.node, p = d.mounted, w = b.getMounts(p);
        for (var [E, R] of Object.entries(b.nameTable)) for (; R; ) {
          var F = R.name_next;
          w.includes(R.mount) && b.destroyNode(R), R = F;
        }
        d.mounted = null;
        var $ = d.mount.mounts.indexOf(p);
        M($ !== -1), d.mount.mounts.splice($, 1);
      },
      lookup(i, l) {
        return i.node_ops.lookup(i, l);
      },
      mknod(i, l, d) {
        var p = b.lookupPath(i, {
          parent: true
        }), w = p.node, E = it.basename(i);
        if (!E) throw new b.ErrnoError(28);
        if (E === "." || E === "..") throw new b.ErrnoError(20);
        var R = b.mayCreate(w, E);
        if (R) throw new b.ErrnoError(R);
        if (!w.node_ops.mknod) throw new b.ErrnoError(63);
        return w.node_ops.mknod(w, E, l, d);
      },
      statfs(i) {
        return b.statfsNode(b.lookupPath(i, {
          follow: true
        }).node);
      },
      statfsStream(i) {
        return b.statfsNode(i.node);
      },
      statfsNode(i) {
        var l = {
          bsize: 4096,
          frsize: 4096,
          blocks: 1e6,
          bfree: 5e5,
          bavail: 5e5,
          files: b.nextInode,
          ffree: b.nextInode - 1,
          fsid: 42,
          flags: 2,
          namelen: 255
        };
        return i.node_ops.statfs && Object.assign(l, i.node_ops.statfs(i.mount.opts.root)), l;
      },
      create(i, l = 438) {
        return l &= 4095, l |= 32768, b.mknod(i, l, 0);
      },
      mkdir(i, l = 511) {
        return l &= 1023, l |= 16384, b.mknod(i, l, 0);
      },
      mkdirTree(i, l) {
        var d = i.split("/"), p = "";
        for (var w of d) if (w) {
          (p || it.isAbs(i)) && (p += "/"), p += w;
          try {
            b.mkdir(p, l);
          } catch (E) {
            if (E.errno != 20) throw E;
          }
        }
      },
      mkdev(i, l, d) {
        return typeof d > "u" && (d = l, l = 438), l |= 8192, b.mknod(i, l, d);
      },
      symlink(i, l) {
        if (!fn.resolve(i)) throw new b.ErrnoError(44);
        var d = b.lookupPath(l, {
          parent: true
        }), p = d.node;
        if (!p) throw new b.ErrnoError(44);
        var w = it.basename(l), E = b.mayCreate(p, w);
        if (E) throw new b.ErrnoError(E);
        if (!p.node_ops.symlink) throw new b.ErrnoError(63);
        return p.node_ops.symlink(p, w, i);
      },
      rename(i, l) {
        var d = it.dirname(i), p = it.dirname(l), w = it.basename(i), E = it.basename(l), R, F, $;
        if (R = b.lookupPath(i, {
          parent: true
        }), F = R.node, R = b.lookupPath(l, {
          parent: true
        }), $ = R.node, !F || !$) throw new b.ErrnoError(44);
        if (F.mount !== $.mount) throw new b.ErrnoError(75);
        var ge = b.lookupNode(F, w), Pe = fn.relative(i, p);
        if (Pe.charAt(0) !== ".") throw new b.ErrnoError(28);
        if (Pe = fn.relative(l, d), Pe.charAt(0) !== ".") throw new b.ErrnoError(55);
        var We;
        try {
          We = b.lookupNode($, E);
        } catch {
        }
        if (ge !== We) {
          var Be = b.isDir(ge.mode), Me = b.mayDelete(F, w, Be);
          if (Me) throw new b.ErrnoError(Me);
          if (Me = We ? b.mayDelete($, E, Be) : b.mayCreate($, E), Me) throw new b.ErrnoError(Me);
          if (!F.node_ops.rename) throw new b.ErrnoError(63);
          if (b.isMountpoint(ge) || We && b.isMountpoint(We)) throw new b.ErrnoError(10);
          if ($ !== F && (Me = b.nodePermissions(F, "w"), Me)) throw new b.ErrnoError(Me);
          b.hashRemoveNode(ge);
          try {
            F.node_ops.rename(ge, $, E), ge.parent = $;
          } catch (Ke) {
            throw Ke;
          } finally {
            b.hashAddNode(ge);
          }
        }
      },
      rmdir(i) {
        var l = b.lookupPath(i, {
          parent: true
        }), d = l.node, p = it.basename(i), w = b.lookupNode(d, p), E = b.mayDelete(d, p, true);
        if (E) throw new b.ErrnoError(E);
        if (!d.node_ops.rmdir) throw new b.ErrnoError(63);
        if (b.isMountpoint(w)) throw new b.ErrnoError(10);
        d.node_ops.rmdir(d, p), b.destroyNode(w);
      },
      readdir(i) {
        var l = b.lookupPath(i, {
          follow: true
        }), d = l.node, p = b.checkOpExists(d.node_ops.readdir, 54);
        return p(d);
      },
      unlink(i) {
        var l = b.lookupPath(i, {
          parent: true
        }), d = l.node;
        if (!d) throw new b.ErrnoError(44);
        var p = it.basename(i), w = b.lookupNode(d, p), E = b.mayDelete(d, p, false);
        if (E) throw new b.ErrnoError(E);
        if (!d.node_ops.unlink) throw new b.ErrnoError(63);
        if (b.isMountpoint(w)) throw new b.ErrnoError(10);
        d.node_ops.unlink(d, p), b.destroyNode(w);
      },
      readlink(i) {
        var l = b.lookupPath(i), d = l.node;
        if (!d) throw new b.ErrnoError(44);
        if (!d.node_ops.readlink) throw new b.ErrnoError(28);
        return d.node_ops.readlink(d);
      },
      stat(i, l) {
        var d = b.lookupPath(i, {
          follow: !l
        }), p = d.node, w = b.checkOpExists(p.node_ops.getattr, 63);
        return w(p);
      },
      fstat(i) {
        var l = b.getStreamChecked(i), d = l.node, p = l.stream_ops.getattr, w = p ? l : d;
        return p ?? (p = d.node_ops.getattr), b.checkOpExists(p, 63), p(w);
      },
      lstat(i) {
        return b.stat(i, true);
      },
      doChmod(i, l, d, p) {
        b.doSetAttr(i, l, {
          mode: d & 4095 | l.mode & -4096,
          ctime: Date.now(),
          dontFollow: p
        });
      },
      chmod(i, l, d) {
        var p;
        if (typeof i == "string") {
          var w = b.lookupPath(i, {
            follow: !d
          });
          p = w.node;
        } else p = i;
        b.doChmod(null, p, l, d);
      },
      lchmod(i, l) {
        b.chmod(i, l, true);
      },
      fchmod(i, l) {
        var d = b.getStreamChecked(i);
        b.doChmod(d, d.node, l, false);
      },
      doChown(i, l, d) {
        b.doSetAttr(i, l, {
          timestamp: Date.now(),
          dontFollow: d
        });
      },
      chown(i, l, d, p) {
        var w;
        if (typeof i == "string") {
          var E = b.lookupPath(i, {
            follow: !p
          });
          w = E.node;
        } else w = i;
        b.doChown(null, w, p);
      },
      lchown(i, l, d) {
        b.chown(i, l, d, true);
      },
      fchown(i, l, d) {
        var p = b.getStreamChecked(i);
        b.doChown(p, p.node, false);
      },
      doTruncate(i, l, d) {
        if (b.isDir(l.mode)) throw new b.ErrnoError(31);
        if (!b.isFile(l.mode)) throw new b.ErrnoError(28);
        var p = b.nodePermissions(l, "w");
        if (p) throw new b.ErrnoError(p);
        b.doSetAttr(i, l, {
          size: d,
          timestamp: Date.now()
        });
      },
      truncate(i, l) {
        if (l < 0) throw new b.ErrnoError(28);
        var d;
        if (typeof i == "string") {
          var p = b.lookupPath(i, {
            follow: true
          });
          d = p.node;
        } else d = i;
        b.doTruncate(null, d, l);
      },
      ftruncate(i, l) {
        var d = b.getStreamChecked(i);
        if (l < 0 || !(d.flags & 2097155)) throw new b.ErrnoError(28);
        b.doTruncate(d, d.node, l);
      },
      utime(i, l, d) {
        var p = b.lookupPath(i, {
          follow: true
        }), w = p.node, E = b.checkOpExists(w.node_ops.setattr, 63);
        E(w, {
          atime: l,
          mtime: d
        });
      },
      open(i, l, d = 438) {
        if (i === "") throw new b.ErrnoError(44);
        l = Ot(l), l & 64 ? d = d & 4095 | 32768 : d = 0;
        var p, w;
        if (typeof i == "object") p = i;
        else {
          w = i.endsWith("/");
          var E = b.lookupPath(i, {
            follow: !(l & 131072),
            noent_okay: true
          });
          p = E.node, i = E.path;
        }
        var R = false;
        if (l & 64) if (p) {
          if (l & 128) throw new b.ErrnoError(20);
        } else {
          if (w) throw new b.ErrnoError(31);
          p = b.mknod(i, d | 511, 0), R = true;
        }
        if (!p) throw new b.ErrnoError(44);
        if (b.isChrdev(p.mode) && (l &= -513), l & 65536 && !b.isDir(p.mode)) throw new b.ErrnoError(54);
        if (!R) {
          var F = b.mayOpen(p, l);
          if (F) throw new b.ErrnoError(F);
        }
        l & 512 && !R && b.truncate(p, 0), l &= -131713;
        var $ = b.createStream({
          node: p,
          path: b.getPath(p),
          flags: l,
          seekable: true,
          position: 0,
          stream_ops: p.stream_ops,
          ungotten: [],
          error: false
        });
        return $.stream_ops.open && $.stream_ops.open($), R && b.chmod(p, d & 511), $;
      },
      close(i) {
        if (b.isClosed(i)) throw new b.ErrnoError(8);
        i.getdents && (i.getdents = null);
        try {
          i.stream_ops.close && i.stream_ops.close(i);
        } catch (l) {
          throw l;
        } finally {
          b.closeStream(i.fd);
        }
        i.fd = null;
      },
      isClosed(i) {
        return i.fd === null;
      },
      llseek(i, l, d) {
        if (b.isClosed(i)) throw new b.ErrnoError(8);
        if (!i.seekable || !i.stream_ops.llseek) throw new b.ErrnoError(70);
        if (d != 0 && d != 1 && d != 2) throw new b.ErrnoError(28);
        return i.position = i.stream_ops.llseek(i, l, d), i.ungotten = [], i.position;
      },
      read(i, l, d, p, w) {
        if (M(d >= 0), p < 0 || w < 0) throw new b.ErrnoError(28);
        if (b.isClosed(i)) throw new b.ErrnoError(8);
        if ((i.flags & 2097155) === 1) throw new b.ErrnoError(8);
        if (b.isDir(i.node.mode)) throw new b.ErrnoError(31);
        if (!i.stream_ops.read) throw new b.ErrnoError(28);
        var E = typeof w < "u";
        if (!E) w = i.position;
        else if (!i.seekable) throw new b.ErrnoError(70);
        var R = i.stream_ops.read(i, l, d, p, w);
        return E || (i.position += R), R;
      },
      write(i, l, d, p, w, E) {
        if (M(d >= 0), M(l.subarray, "FS.write expects a TypedArray"), p < 0 || w < 0) throw new b.ErrnoError(28);
        if (b.isClosed(i)) throw new b.ErrnoError(8);
        if (!(i.flags & 2097155)) throw new b.ErrnoError(8);
        if (b.isDir(i.node.mode)) throw new b.ErrnoError(31);
        if (!i.stream_ops.write) throw new b.ErrnoError(28);
        i.seekable && i.flags & 1024 && b.llseek(i, 0, 2);
        var R = typeof w < "u";
        if (!R) w = i.position;
        else if (!i.seekable) throw new b.ErrnoError(70);
        var F = i.stream_ops.write(i, l, d, p, w, E);
        return R || (i.position += F), F;
      },
      mmap(i, l, d, p, w) {
        if (p & 2 && !(w & 2) && (i.flags & 2097155) !== 2) throw new b.ErrnoError(2);
        if ((i.flags & 2097155) === 1) throw new b.ErrnoError(2);
        if (!i.stream_ops.mmap) throw new b.ErrnoError(43);
        if (!l) throw new b.ErrnoError(28);
        return i.stream_ops.mmap(i, l, d, p, w);
      },
      msync(i, l, d, p, w) {
        return M(d >= 0), i.stream_ops.msync ? i.stream_ops.msync(i, l, d, p, w) : 0;
      },
      ioctl(i, l, d) {
        if (!i.stream_ops.ioctl) throw new b.ErrnoError(59);
        return i.stream_ops.ioctl(i, l, d);
      },
      readFile(i, l = {}) {
        l.flags = l.flags || 0, l.encoding = l.encoding || "binary", l.encoding !== "utf8" && l.encoding !== "binary" && we(`Invalid encoding type "${l.encoding}"`);
        var d = b.open(i, l.flags), p = b.stat(i), w = p.size, E = new Uint8Array(w);
        return b.read(d, E, 0, w, 0), l.encoding === "utf8" && (E = $e(E)), b.close(d), E;
      },
      writeFile(i, l, d = {}) {
        d.flags = d.flags || 577;
        var p = b.open(i, d.flags, d.mode);
        l = vn(l), b.write(p, l, 0, l.byteLength, void 0, d.canOwn), b.close(p);
      },
      cwd: () => b.currentPath,
      chdir(i) {
        var l = b.lookupPath(i, {
          follow: true
        });
        if (l.node === null) throw new b.ErrnoError(44);
        if (!b.isDir(l.node.mode)) throw new b.ErrnoError(54);
        var d = b.nodePermissions(l.node, "x");
        if (d) throw new b.ErrnoError(d);
        b.currentPath = l.path;
      },
      createDefaultDirectories() {
        b.mkdir("/tmp"), b.mkdir("/home"), b.mkdir("/home/web_user");
      },
      createDefaultDevices() {
        b.mkdir("/dev"), b.registerDevice(b.makedev(1, 3), {
          read: () => 0,
          write: (p, w, E, R, F) => R,
          llseek: () => 0
        }), b.mkdev("/dev/null", b.makedev(1, 3)), gn.register(b.makedev(5, 0), gn.default_tty_ops), gn.register(b.makedev(6, 0), gn.default_tty1_ops), b.mkdev("/dev/tty", b.makedev(5, 0)), b.mkdev("/dev/tty1", b.makedev(6, 0));
        var i = new Uint8Array(1024), l = 0, d = () => (l === 0 && (mn(i), l = i.byteLength), i[--l]);
        b.createDevice("/dev", "random", d), b.createDevice("/dev", "urandom", d), b.mkdir("/dev/shm"), b.mkdir("/dev/shm/tmp");
      },
      createSpecialDirectories() {
        b.mkdir("/proc");
        var i = b.mkdir("/proc/self");
        b.mkdir("/proc/self/fd"), b.mount({
          mount() {
            var l = b.createNode(i, "fd", 16895, 73);
            return l.stream_ops = {
              llseek: Fe.stream_ops.llseek
            }, l.node_ops = {
              lookup(d, p) {
                var w = +p, E = b.getStreamChecked(w), R = {
                  parent: null,
                  mount: {
                    mountpoint: "fake"
                  },
                  node_ops: {
                    readlink: () => E.path
                  },
                  id: w + 1
                };
                return R.parent = R, R;
              },
              readdir() {
                return Array.from(b.streams.entries()).filter(([d, p]) => p).map(([d, p]) => d.toString());
              }
            }, l;
          }
        }, {}, "/proc/self/fd");
      },
      createStandardStreams(i, l, d) {
        i ? b.createDevice("/dev", "stdin", i) : b.symlink("/dev/tty", "/dev/stdin"), l ? b.createDevice("/dev", "stdout", null, l) : b.symlink("/dev/tty", "/dev/stdout"), d ? b.createDevice("/dev", "stderr", null, d) : b.symlink("/dev/tty1", "/dev/stderr");
        var p = b.open("/dev/stdin", 0), w = b.open("/dev/stdout", 1), E = b.open("/dev/stderr", 1);
        M(p.fd === 0, `invalid handle for stdin (${p.fd})`), M(w.fd === 1, `invalid handle for stdout (${w.fd})`), M(E.fd === 2, `invalid handle for stderr (${E.fd})`);
      },
      staticInit() {
        b.nameTable = new Array(4096), b.mount(Fe, {}, "/"), b.createDefaultDirectories(), b.createDefaultDevices(), b.createSpecialDirectories(), b.filesystems = {
          MEMFS: Fe
        };
      },
      init(i, l, d) {
        M(!b.initialized, "FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)"), b.initialized = true, i ?? (i = n.stdin), l ?? (l = n.stdout), d ?? (d = n.stderr), b.createStandardStreams(i, l, d);
      },
      quit() {
        b.initialized = false, pa(0);
        for (var i of b.streams) i && b.close(i);
      },
      findObject(i, l) {
        var d = b.analyzePath(i, l);
        return d.exists ? d.object : null;
      },
      analyzePath(i, l) {
        try {
          var d = b.lookupPath(i, {
            follow: !l
          });
          i = d.path;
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
          var d = b.lookupPath(i, {
            parent: true
          });
          p.parentExists = true, p.parentPath = d.path, p.parentObject = d.node, p.name = it.basename(i), d = b.lookupPath(i, {
            follow: !l
          }), p.exists = true, p.path = d.path, p.object = d.node, p.name = d.node.name, p.isRoot = d.path === "/";
        } catch (w) {
          p.error = w.errno;
        }
        return p;
      },
      createPath(i, l, d, p) {
        i = typeof i == "string" ? i : b.getPath(i);
        for (var w = l.split("/").reverse(); w.length; ) {
          var E = w.pop();
          if (E) {
            var R = it.join2(i, E);
            try {
              b.mkdir(R);
            } catch (F) {
              if (F.errno != 20) throw F;
            }
            i = R;
          }
        }
        return R;
      },
      createFile(i, l, d, p, w) {
        var E = it.join2(typeof i == "string" ? i : b.getPath(i), l), R = en(p, w);
        return b.create(E, R);
      },
      createDataFile(i, l, d, p, w, E) {
        var R = l;
        i && (i = typeof i == "string" ? i : b.getPath(i), R = l ? it.join2(i, l) : i);
        var F = en(p, w), $ = b.create(R, F);
        if (d) {
          d = vn(d), b.chmod($, F | 146);
          var ge = b.open($, 577);
          b.write(ge, d, 0, d.length, 0, E), b.close(ge), b.chmod($, F);
        }
      },
      createDevice(i, l, d, p) {
        var _a3;
        var w = it.join2(typeof i == "string" ? i : b.getPath(i), l), E = en(!!d, !!p);
        (_a3 = b.createDevice).major ?? (_a3.major = 64);
        var R = b.makedev(b.createDevice.major++, 0);
        return b.registerDevice(R, {
          open(F) {
            F.seekable = false;
          },
          close(F) {
            var _a4;
            ((_a4 = p == null ? void 0 : p.buffer) == null ? void 0 : _a4.length) && p(10);
          },
          read(F, $, ge, Pe, We) {
            for (var Be = 0, Me = 0; Me < Pe; Me++) {
              var Ke;
              try {
                Ke = d();
              } catch {
                throw new b.ErrnoError(29);
              }
              if (Ke === void 0 && Be === 0) throw new b.ErrnoError(6);
              if (Ke == null) break;
              Be++, $[ge + Me] = Ke;
            }
            return Be && (F.node.atime = Date.now()), Be;
          },
          write(F, $, ge, Pe, We) {
            for (var Be = 0; Be < Pe; Be++) try {
              p($[ge + Be]);
            } catch {
              throw new b.ErrnoError(29);
            }
            return Pe && (F.node.mtime = F.node.ctime = Date.now()), Be;
          }
        }), b.mkdev(w, E, R);
      },
      forceLoadFile(i) {
        if (i.isDevice || i.isFolder || i.link || i.contents) return true;
        if (globalThis.XMLHttpRequest) we("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");
        else try {
          i.contents = x(i.url);
        } catch {
          throw new b.ErrnoError(29);
        }
      },
      createLazyFile(i, l, d, p, w) {
        class E {
          constructor() {
            __publicField(this, "lengthKnown", false);
            __publicField(this, "chunks", []);
          }
          get(Be) {
            if (!(Be > this.length - 1 || Be < 0)) {
              var Me = Be % this.chunkSize, Ke = Be / this.chunkSize | 0;
              return this.getter(Ke)[Me];
            }
          }
          setDataGetter(Be) {
            this.getter = Be;
          }
          cacheLength() {
            var Be = new XMLHttpRequest();
            Be.open("HEAD", d, false), Be.send(null), Be.status >= 200 && Be.status < 300 || Be.status === 304 || we("Couldn't load " + d + ". Status: " + Be.status);
            var Me = Number(Be.getResponseHeader("Content-length")), Ke, pt = (Ke = Be.getResponseHeader("Accept-Ranges")) && Ke === "bytes", Mt = (Ke = Be.getResponseHeader("Content-Encoding")) && Ke === "gzip", Et = 1024 * 1024;
            pt || (Et = Me);
            var $t = (bn, On) => {
              bn > On && we("invalid range (" + bn + ", " + On + ") or no bytes requested!"), On > Me - 1 && we("only " + Me + " bytes available! programmer error!");
              var Zt = new XMLHttpRequest();
              return Zt.open("GET", d, false), Me !== Et && Zt.setRequestHeader("Range", "bytes=" + bn + "-" + On), Zt.responseType = "arraybuffer", Zt.overrideMimeType && Zt.overrideMimeType("text/plain; charset=x-user-defined"), Zt.send(null), Zt.status >= 200 && Zt.status < 300 || Zt.status === 304 || we("Couldn't load " + d + ". Status: " + Zt.status), Zt.response !== void 0 ? new Uint8Array(Zt.response || []) : on(Zt.responseText || "");
            }, Kt = this;
            Kt.setDataGetter((bn) => {
              var On = bn * Et, Zt = (bn + 1) * Et - 1;
              return Zt = Math.min(Zt, Me - 1), typeof Kt.chunks[bn] > "u" && (Kt.chunks[bn] = $t(On, Zt)), typeof Kt.chunks[bn] > "u" && we("doXHR failed!"), Kt.chunks[bn];
            }), (Mt || !Me) && (Et = Me = 1, Me = this.getter(0).length, Et = Me, T("LazyFiles on gzip forces download of the whole file when length is accessed")), this._length = Me, this._chunkSize = Et, this.lengthKnown = true;
          }
          get length() {
            return this.lengthKnown || this.cacheLength(), this._length;
          }
          get chunkSize() {
            return this.lengthKnown || this.cacheLength(), this._chunkSize;
          }
        }
        if (globalThis.XMLHttpRequest) {
          s || we("Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc");
          var R = new E(), F = {
            isDevice: false,
            contents: R
          };
        } else var F = {
          isDevice: false,
          url: d
        };
        var $ = b.createFile(i, l, F, p, w);
        F.contents ? $.contents = F.contents : F.url && ($.contents = null, $.url = F.url), Object.defineProperties($, {
          usedBytes: {
            get: function() {
              return this.contents.length;
            }
          }
        });
        var ge = {};
        for (const [We, Be] of Object.entries($.stream_ops)) ge[We] = (...Me) => (b.forceLoadFile($), Be(...Me));
        function Pe(We, Be, Me, Ke, pt) {
          var Mt = We.node.contents;
          if (pt >= Mt.length) return 0;
          var Et = Math.min(Mt.length - pt, Ke);
          if (M(Et >= 0), Mt.slice) for (var $t = 0; $t < Et; $t++) Be[Me + $t] = Mt[pt + $t];
          else for (var $t = 0; $t < Et; $t++) Be[Me + $t] = Mt.get(pt + $t);
          return Et;
        }
        return ge.read = (We, Be, Me, Ke, pt) => (b.forceLoadFile($), Pe(We, Be, Me, Ke, pt)), ge.mmap = (We, Be, Me, Ke, pt) => {
          b.forceLoadFile($);
          var Mt = nt();
          if (!Mt) throw new b.ErrnoError(48);
          return Pe(We, Ie, Mt, Be, Me), {
            ptr: Mt,
            allocated: true
          };
        }, $.stream_ops = ge, $;
      }
    }, xt = {
      calculateAt(i, l, d) {
        if (it.isAbs(l)) return l;
        var p;
        if (i === -100) p = b.cwd();
        else {
          var w = xt.getStreamFromFD(i);
          p = w.path;
        }
        if (l.length == 0) {
          if (!d) throw new b.ErrnoError(44);
          return p;
        }
        return p + "/" + l;
      },
      writeStat(i, l) {
        j[i >> 2] = l.dev, j[i + 4 >> 2] = l.mode, j[i + 8 >> 2] = l.nlink, j[i + 12 >> 2] = l.uid, j[i + 16 >> 2] = l.gid, j[i + 20 >> 2] = l.rdev, Oe[i + 24 >> 3] = BigInt(l.size), Y[i + 32 >> 2] = 4096, Y[i + 36 >> 2] = l.blocks;
        var d = l.atime.getTime(), p = l.mtime.getTime(), w = l.ctime.getTime();
        return Oe[i + 40 >> 3] = BigInt(Math.floor(d / 1e3)), j[i + 48 >> 2] = d % 1e3 * 1e3 * 1e3, Oe[i + 56 >> 3] = BigInt(Math.floor(p / 1e3)), j[i + 64 >> 2] = p % 1e3 * 1e3 * 1e3, Oe[i + 72 >> 3] = BigInt(Math.floor(w / 1e3)), j[i + 80 >> 2] = w % 1e3 * 1e3 * 1e3, Oe[i + 88 >> 3] = BigInt(l.ino), 0;
      },
      writeStatFs(i, l) {
        j[i + 4 >> 2] = l.bsize, j[i + 60 >> 2] = l.bsize, Oe[i + 8 >> 3] = BigInt(l.blocks), Oe[i + 16 >> 3] = BigInt(l.bfree), Oe[i + 24 >> 3] = BigInt(l.bavail), Oe[i + 32 >> 3] = BigInt(l.files), Oe[i + 40 >> 3] = BigInt(l.ffree), j[i + 48 >> 2] = l.fsid, j[i + 64 >> 2] = l.flags, j[i + 56 >> 2] = l.namelen;
      },
      doMsync(i, l, d, p, w) {
        if (!b.isFile(l.node.mode)) throw new b.ErrnoError(43);
        if (p & 2) return 0;
        var E = Ue.slice(i, i + d);
        b.msync(l, E, w, d, p);
      },
      getStreamFromFD(i) {
        var l = b.getStreamChecked(i);
        return l;
      },
      varargs: void 0,
      getStr(i) {
        var l = ut(i);
        return l;
      }
    };
    function hn(i, l, d) {
      xt.varargs = d;
      try {
        var p = xt.getStreamFromFD(i);
        switch (l) {
          case 0: {
            var w = It();
            if (w < 0) return -28;
            for (; b.streams[w]; ) w++;
            var E;
            return E = b.dupStream(p, w), E.fd;
          }
          case 1:
          case 2:
            return 0;
          case 3:
            return p.flags;
          case 4: {
            var w = It();
            return p.flags |= w, 0;
          }
          case 12: {
            var w = Xt(), R = 0;
            return ne[w + R >> 1] = 2, 0;
          }
          case 13:
          case 14:
            return 0;
        }
        return -28;
      } catch (F) {
        if (typeof b > "u" || F.name !== "ErrnoError") throw F;
        return -F.errno;
      }
    }
    function zn(i, l, d) {
      xt.varargs = d;
      try {
        var p = xt.getStreamFromFD(i);
        switch (l) {
          case 21509:
            return p.tty ? 0 : -59;
          case 21505: {
            if (!p.tty) return -59;
            if (p.tty.ops.ioctl_tcgets) {
              var w = p.tty.ops.ioctl_tcgets(p), E = Xt();
              Y[E >> 2] = w.c_iflag || 0, Y[E + 4 >> 2] = w.c_oflag || 0, Y[E + 8 >> 2] = w.c_cflag || 0, Y[E + 12 >> 2] = w.c_lflag || 0;
              for (var R = 0; R < 32; R++) Ie[E + R + 17] = w.c_cc[R] || 0;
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
              for (var E = Xt(), F = Y[E >> 2], $ = Y[E + 4 >> 2], ge = Y[E + 8 >> 2], Pe = Y[E + 12 >> 2], We = [], R = 0; R < 32; R++) We.push(Ie[E + R + 17]);
              return p.tty.ops.ioctl_tcsets(p.tty, l, {
                c_iflag: F,
                c_oflag: $,
                c_cflag: ge,
                c_lflag: Pe,
                c_cc: We
              });
            }
            return 0;
          }
          case 21519: {
            if (!p.tty) return -59;
            var E = Xt();
            return Y[E >> 2] = 0, 0;
          }
          case 21520:
            return p.tty ? -28 : -59;
          case 21537:
          case 21531: {
            var E = Xt();
            return b.ioctl(p, l, E);
          }
          case 21523: {
            if (!p.tty) return -59;
            if (p.tty.ops.ioctl_tiocgwinsz) {
              var Be = p.tty.ops.ioctl_tiocgwinsz(p.tty), E = Xt();
              ne[E >> 1] = Be[0], ne[E + 2 >> 1] = Be[1];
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
      } catch (Me) {
        if (typeof b > "u" || Me.name !== "ErrnoError") throw Me;
        return -Me.errno;
      }
    }
    function Yn(i, l, d, p) {
      xt.varargs = p;
      try {
        l = xt.getStr(l), l = xt.calculateAt(i, l);
        var w = p ? It() : 0;
        return b.open(l, d, w).fd;
      } catch (E) {
        if (typeof b > "u" || E.name !== "ErrnoError") throw E;
        return -E.errno;
      }
    }
    var yn = () => we("native code called abort()"), Yt = (i) => {
      for (var l = ""; ; ) {
        var d = Ue[i++];
        if (!d) return l;
        l += String.fromCharCode(d);
      }
    }, jn = {}, Cn = {}, Cr = {}, fr = class extends Error {
      constructor(l) {
        super(l), this.name = "BindingError";
      }
    }, st = (i) => {
      throw new fr(i);
    };
    function Yr(i, l, d = {}) {
      var p = l.name;
      if (i || st(`type "${p}" must have a positive integer typeid pointer`), Cn.hasOwnProperty(i)) {
        if (d.ignoreDuplicateRegistrations) return;
        st(`Cannot register type '${p}' twice`);
      }
      if (Cn[i] = l, delete Cr[i], jn.hasOwnProperty(i)) {
        var w = jn[i];
        delete jn[i], w.forEach((E) => E());
      }
    }
    function kn(i, l, d = {}) {
      return Yr(i, l, d);
    }
    var jr = (i, l, d) => {
      switch (l) {
        case 1:
          return d ? (p) => Ie[p] : (p) => Ue[p];
        case 2:
          return d ? (p) => ne[p >> 1] : (p) => fe[p >> 1];
        case 4:
          return d ? (p) => Y[p >> 2] : (p) => j[p >> 2];
        case 8:
          return d ? (p) => Oe[p >> 3] : (p) => qe[p >> 3];
        default:
          throw new TypeError(`invalid integer width (${l}): ${i}`);
      }
    }, Gn = (i) => {
      if (i === null) return "null";
      var l = typeof i;
      return l === "object" || l === "array" || l === "function" ? i.toString() : "" + i;
    }, yr = (i, l, d, p) => {
      if (l < d || l > p) throw new TypeError(`Passing a number "${Gn(l)}" from JS side to C/C++ side to an argument of type "${i}", which is outside the valid range [${d}, ${p}]!`);
    }, js = (i, l, d, p, w) => {
      l = Yt(l);
      const E = p === 0n;
      let R = (F) => F;
      if (E) {
        const F = d * 8;
        R = ($) => BigInt.asUintN(F, $), w = R(w);
      }
      kn(i, {
        name: l,
        fromWireType: R,
        toWireType: (F, $) => {
          if (typeof $ == "number") $ = BigInt($);
          else if (typeof $ != "bigint") throw new TypeError(`Cannot convert "${Gn($)}" to ${l}`);
          return yr(l, $, p, w), $;
        },
        readValueFromPointer: jr(l, d, !E),
        destructorFunction: null
      });
    }, hs = (i, l, d, p) => {
      l = Yt(l), kn(i, {
        name: l,
        fromWireType: function(w) {
          return !!w;
        },
        toWireType: function(w, E) {
          return E ? d : p;
        },
        readValueFromPointer: function(w) {
          return this.fromWireType(Ue[w]);
        },
        destructorFunction: null
      });
    }, O = (i) => ({
      count: i.count,
      deleteScheduled: i.deleteScheduled,
      preservePointerOnDelete: i.preservePointerOnDelete,
      ptr: i.ptr,
      ptrType: i.ptrType,
      smartPtr: i.smartPtr,
      smartPtrType: i.smartPtrType
    }), H = (i) => {
      function l(d) {
        return d.$$.ptrType.registeredClass.name;
      }
      st(l(i) + " instance already deleted");
    }, de = false, xe = (i) => {
    }, Qe = (i) => {
      i.smartPtr ? i.smartPtrType.rawDestructor(i.smartPtr) : i.ptrType.registeredClass.rawDestructor(i.ptr);
    }, Xe = (i) => {
      i.count.value -= 1;
      var l = i.count.value === 0;
      l && Qe(i);
    }, Nt = (i, l, d) => {
      if (l === d) return i;
      if (d.baseClass === void 0) return null;
      var p = Nt(i, l, d.baseClass);
      return p === null ? null : d.downcast(p);
    }, vt = {}, Dt = {}, Ut = (i, l) => {
      for (l === void 0 && st("ptr should not be undefined"); i.baseClass; ) l = i.upcast(l), i = i.baseClass;
      return l;
    }, Pn = (i, l) => (l = Ut(i, l), Dt[l]), Qt = class extends Error {
      constructor(l) {
        super(l), this.name = "InternalError";
      }
    }, Tn = (i) => {
      throw new Qt(i);
    }, Xn = (i, l) => {
      (!l.ptrType || !l.ptr) && Tn("makeClassHandle requires ptr and ptrType");
      var d = !!l.smartPtrType, p = !!l.smartPtr;
      return d !== p && Tn("Both smartPtrType and smartPtr must be specified"), l.count = {
        value: 1
      }, rr(Object.create(i, {
        $$: {
          value: l,
          writable: true
        }
      }));
    };
    function Ui(i) {
      var l = this.getPointee(i);
      if (!l) return this.destructor(i), null;
      var d = Pn(this.registeredClass, l);
      if (d !== void 0) {
        if (d.$$.count.value === 0) return d.$$.ptr = l, d.$$.smartPtr = i, d.clone();
        var p = d.clone();
        return this.destructor(i), p;
      }
      function w() {
        return this.isSmartPointer ? Xn(this.registeredClass.instancePrototype, {
          ptrType: this.pointeeType,
          ptr: l,
          smartPtrType: this,
          smartPtr: i
        }) : Xn(this.registeredClass.instancePrototype, {
          ptrType: this,
          ptr: i
        });
      }
      var E = this.registeredClass.getActualType(l), R = vt[E];
      if (!R) return w.call(this);
      var F;
      this.isConst ? F = R.constPointerType : F = R.pointerType;
      var $ = Nt(l, this.registeredClass, F.registeredClass);
      return $ === null ? w.call(this) : this.isSmartPointer ? Xn(F.registeredClass.instancePrototype, {
        ptrType: F,
        ptr: $,
        smartPtrType: this,
        smartPtr: i
      }) : Xn(F.registeredClass.instancePrototype, {
        ptrType: F,
        ptr: $
      });
    }
    var rr = (i) => globalThis.FinalizationRegistry ? (de = new FinalizationRegistry((l) => {
      console.warn(l.leakWarning), Xe(l.$$);
    }), rr = (l) => {
      var d = l.$$, p = !!d.smartPtr;
      if (p) {
        var w = {
          $$: d
        }, E = d.ptrType.registeredClass, R = new Error(`Embind found a leaked C++ instance ${E.name} <${je(d.ptr)}>.
We'll free it automatically in this case, but this functionality is not reliable across various environments.
Make sure to invoke .delete() manually once you're done with the instance instead.
Originally allocated`);
        "captureStackTrace" in Error && Error.captureStackTrace(R, Ui), w.leakWarning = R.stack.replace(/^Error: /, ""), de.register(l, w, l);
      }
      return l;
    }, xe = (l) => de.unregister(l), rr(i)) : (rr = (l) => l, i), oa = () => {
      let i = ps.prototype;
      Object.assign(i, {
        isAliasOf(d) {
          if (!(this instanceof ps) || !(d instanceof ps)) return false;
          var p = this.$$.ptrType.registeredClass, w = this.$$.ptr;
          d.$$ = d.$$;
          for (var E = d.$$.ptrType.registeredClass, R = d.$$.ptr; p.baseClass; ) w = p.upcast(w), p = p.baseClass;
          for (; E.baseClass; ) R = E.upcast(R), E = E.baseClass;
          return p === E && w === R;
        },
        clone() {
          if (this.$$.ptr || H(this), this.$$.preservePointerOnDelete) return this.$$.count.value += 1, this;
          var d = rr(Object.create(Object.getPrototypeOf(this), {
            $$: {
              value: O(this.$$)
            }
          }));
          return d.$$.count.value += 1, d.$$.deleteScheduled = false, d;
        },
        delete() {
          this.$$.ptr || H(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && st("Object already scheduled for deletion"), xe(this), Xe(this.$$), this.$$.preservePointerOnDelete || (this.$$.smartPtr = void 0, this.$$.ptr = void 0);
        },
        isDeleted() {
          return !this.$$.ptr;
        },
        deleteLater() {
          return this.$$.ptr || H(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && st("Object already scheduled for deletion"), this.$$.deleteScheduled = true, this;
        }
      });
      const l = Symbol.dispose;
      l && (i[l] = i.delete);
    };
    function ps() {
    }
    var $i = (i, l) => Object.defineProperty(l, "name", {
      value: i
    }), Uc = (i, l, d) => {
      if (i[l].overloadTable === void 0) {
        var p = i[l];
        i[l] = function(...w) {
          return i[l].overloadTable.hasOwnProperty(w.length) || st(`Function '${d}' called with an invalid number of arguments (${w.length}) - expects one of (${i[l].overloadTable})!`), i[l].overloadTable[w.length].apply(this, w);
        }, i[l].overloadTable = [], i[l].overloadTable[p.argCount] = p;
      }
    }, Gs = (i, l, d) => {
      n.hasOwnProperty(i) ? ((d === void 0 || n[i].overloadTable !== void 0 && n[i].overloadTable[d] !== void 0) && st(`Cannot register public name '${i}' twice`), Uc(n, i, i), n[i].overloadTable.hasOwnProperty(d) && st(`Cannot register multiple overloads of a function with the same number of arguments (${d})!`), n[i].overloadTable[d] = l) : (n[i] = l, n[i].argCount = d);
    }, Ph = 48, Mh = 57, Ch = (i) => {
      M(typeof i == "string"), i = i.replace(/[^a-zA-Z0-9_]/g, "$");
      var l = i.charCodeAt(0);
      return l >= Ph && l <= Mh ? `_${i}` : i;
    };
    function Rh(i, l, d, p, w, E, R, F) {
      this.name = i, this.constructor = l, this.instancePrototype = d, this.rawDestructor = p, this.baseClass = w, this.getActualType = E, this.upcast = R, this.downcast = F, this.pureVirtualFunctions = [];
    }
    var Bi = (i, l, d) => {
      for (; l !== d; ) l.upcast || st(`Expected null or instance of ${d.name}, got an instance of ${l.name}`), i = l.upcast(i), l = l.baseClass;
      return i;
    };
    function Lh(i, l) {
      if (l === null) return this.isReference && st(`null is not a valid ${this.name}`), 0;
      l.$$ || st(`Cannot pass "${Gn(l)}" as a ${this.name}`), l.$$.ptr || st(`Cannot pass deleted object as a pointer of type ${this.name}`);
      var d = l.$$.ptrType.registeredClass, p = Bi(l.$$.ptr, d, this.registeredClass);
      return p;
    }
    function Ih(i, l) {
      var d;
      if (l === null) return this.isReference && st(`null is not a valid ${this.name}`), this.isSmartPointer ? (d = this.rawConstructor(), i !== null && i.push(this.rawDestructor, d), d) : 0;
      (!l || !l.$$) && st(`Cannot pass "${Gn(l)}" as a ${this.name}`), l.$$.ptr || st(`Cannot pass deleted object as a pointer of type ${this.name}`), !this.isConst && l.$$.ptrType.isConst && st(`Cannot convert argument of type ${l.$$.smartPtrType ? l.$$.smartPtrType.name : l.$$.ptrType.name} to parameter type ${this.name}`);
      var p = l.$$.ptrType.registeredClass;
      if (d = Bi(l.$$.ptr, p, this.registeredClass), this.isSmartPointer) switch (l.$$.smartPtr === void 0 && st("Passing raw pointer to smart pointer is illegal"), this.sharingPolicy) {
        case 0:
          l.$$.smartPtrType === this ? d = l.$$.smartPtr : st(`Cannot convert argument of type ${l.$$.smartPtrType ? l.$$.smartPtrType.name : l.$$.ptrType.name} to parameter type ${this.name}`);
          break;
        case 1:
          d = l.$$.smartPtr;
          break;
        case 2:
          if (l.$$.smartPtrType === this) d = l.$$.smartPtr;
          else {
            var w = l.clone();
            d = this.rawShare(d, Kn.toHandle(() => w.delete())), i !== null && i.push(this.rawDestructor, d);
          }
          break;
        default:
          st("Unsupported sharing policy");
      }
      return d;
    }
    function Oh(i, l) {
      if (l === null) return this.isReference && st(`null is not a valid ${this.name}`), 0;
      l.$$ || st(`Cannot pass "${Gn(l)}" as a ${this.name}`), l.$$.ptr || st(`Cannot pass deleted object as a pointer of type ${this.name}`), l.$$.ptrType.isConst && st(`Cannot convert argument of type ${l.$$.ptrType.name} to parameter type ${this.name}`);
      var d = l.$$.ptrType.registeredClass, p = Bi(l.$$.ptr, d, this.registeredClass);
      return p;
    }
    function Wi(i) {
      return this.fromWireType(j[i >> 2]);
    }
    var Fh = () => {
      Object.assign(zi.prototype, {
        getPointee(i) {
          return this.rawGetPointee && (i = this.rawGetPointee(i)), i;
        },
        destructor(i) {
          var _a3;
          (_a3 = this.rawDestructor) == null ? void 0 : _a3.call(this, i);
        },
        readValueFromPointer: Wi,
        fromWireType: Ui
      });
    };
    function zi(i, l, d, p, w, E, R, F, $, ge, Pe) {
      this.name = i, this.registeredClass = l, this.isReference = d, this.isConst = p, this.isSmartPointer = w, this.pointeeType = E, this.sharingPolicy = R, this.rawGetPointee = F, this.rawConstructor = $, this.rawShare = ge, this.rawDestructor = Pe, !w && l.baseClass === void 0 ? p ? (this.toWireType = Lh, this.destructorFunction = null) : (this.toWireType = Oh, this.destructorFunction = null) : this.toWireType = Ih;
    }
    var $c = (i, l, d) => {
      n.hasOwnProperty(i) || Tn("Replacing nonexistent public symbol"), n[i].overloadTable !== void 0 && d !== void 0 ? n[i].overloadTable[d] = l : (n[i] = l, n[i].argCount = d);
    }, Bc = [], Nh = (i) => {
      var l = Bc[i];
      return l || (Bc[i] = l = ga.get(i)), M(ga.get(i) == l, "JavaScript-side Wasm function table mirror is out of date!"), l;
    }, br = (i, l, d = false) => {
      M(!d, "Async bindings are only supported with JSPI."), i = Yt(i);
      function p() {
        var E = Nh(l);
        return E;
      }
      var w = p();
      return typeof w != "function" && st(`unknown function pointer with signature ${i}: ${l}`), w;
    };
    class Dh extends Error {
    }
    var Wc = (i) => {
      var l = Jc(i), d = Yt(l);
      return Rr(l), d;
    }, ms = (i, l) => {
      var d = [], p = {};
      function w(E) {
        if (!p[E] && !Cn[E]) {
          if (Cr[E]) {
            Cr[E].forEach(w);
            return;
          }
          d.push(E), p[E] = true;
        }
      }
      throw l.forEach(w), new Dh(`${i}: ` + d.map(Wc).join([
        ", "
      ]));
    }, wr = (i, l, d) => {
      i.forEach((F) => Cr[F] = l);
      function p(F) {
        var $ = d(F);
        $.length !== i.length && Tn("Mismatched type converter count");
        for (var ge = 0; ge < i.length; ++ge) kn(i[ge], $[ge]);
      }
      var w = new Array(l.length), E = [], R = 0;
      for (let [F, $] of l.entries()) Cn.hasOwnProperty($) ? w[F] = Cn[$] : (E.push($), jn.hasOwnProperty($) || (jn[$] = []), jn[$].push(() => {
        w[F] = Cn[$], ++R, R === E.length && p(w);
      }));
      E.length === 0 && p(w);
    }, Uh = (i, l, d, p, w, E, R, F, $, ge, Pe, We, Be) => {
      Pe = Yt(Pe), E = br(w, E), F && (F = br(R, F)), ge && (ge = br($, ge)), Be = br(We, Be);
      var Me = Ch(Pe);
      Gs(Me, function() {
        ms(`Cannot construct ${Pe} due to unbound types`, [
          p
        ]);
      }), wr([
        i,
        l,
        d
      ], p ? [
        p
      ] : [], (Ke) => {
        var _a3;
        Ke = Ke[0];
        var pt, Mt;
        p ? (pt = Ke.registeredClass, Mt = pt.instancePrototype) : Mt = ps.prototype;
        var Et = $i(Pe, function(...vs) {
          if (Object.getPrototypeOf(this) !== $t) throw new fr(`Use 'new' to construct ${Pe}`);
          if (Kt.constructor_body === void 0) throw new fr(`${Pe} has no accessible constructor`);
          var Xs = Kt.constructor_body[vs.length];
          if (Xs === void 0) throw new fr(`Tried to invoke ctor of ${Pe} with invalid number of parameters (${vs.length}) - expected (${Object.keys(Kt.constructor_body).toString()}) parameters instead!`);
          return Xs.apply(this, vs);
        }), $t = Object.create(Mt, {
          constructor: {
            value: Et
          }
        });
        Et.prototype = $t;
        var Kt = new Rh(Pe, Et, $t, Be, pt, E, F, ge);
        Kt.baseClass && ((_a3 = Kt.baseClass).__derivedClasses ?? (_a3.__derivedClasses = []), Kt.baseClass.__derivedClasses.push(Kt));
        var bn = new zi(Pe, Kt, true, false, false), On = new zi(Pe + "*", Kt, false, false, false), Zt = new zi(Pe + " const*", Kt, false, true, false);
        return vt[i] = {
          pointerType: On,
          constPointerType: Zt
        }, $c(Me, Et), [
          bn,
          On,
          Zt
        ];
      });
    }, aa = (i, l) => {
      for (var d = [], p = 0; p < i; p++) d.push(j[l + p * 4 >> 2]);
      return d;
    }, la = (i) => {
      for (; i.length; ) {
        var l = i.pop(), d = i.pop();
        d(l);
      }
    };
    function zc(i) {
      for (var l = 1; l < i.length; ++l) if (i[l] !== null && i[l].destructorFunction === void 0) return true;
      return false;
    }
    function $h(i, l, d, p, w) {
      if (i < l || i > d) {
        var E = l == d ? l : `${l} to ${d}`;
        w(`function ${p} called with ${i} arguments, expected ${E}`);
      }
    }
    function Bh(i, l, d, p) {
      var w = zc(i), E = i.length - 2, R = [], F = [
        "fn"
      ];
      l && F.push("thisWired");
      for (var $ = 0; $ < E; ++$) R.push(`arg${$}`), F.push(`arg${$}Wired`);
      R = R.join(","), F = F.join(",");
      var ge = `return function (${R}) {
`;
      ge += `checkArgCount(arguments.length, minArgs, maxArgs, humanName, throwBindingError);
`, w && (ge += `var destructors = [];
`);
      var Pe = w ? "destructors" : "null", We = [
        "humanName",
        "throwBindingError",
        "invoker",
        "fn",
        "runDestructors",
        "fromRetWire",
        "toClassParamWire"
      ];
      l && (ge += `var thisWired = toClassParamWire(${Pe}, this);
`);
      for (var $ = 0; $ < E; ++$) {
        var Be = `toArg${$}Wire`;
        ge += `var arg${$}Wired = ${Be}(${Pe}, arg${$});
`, We.push(Be);
      }
      if (ge += (d || p ? "var rv = " : "") + `invoker(${F});
`, w) ge += `runDestructors(destructors);
`;
      else for (var $ = l ? 1 : 2; $ < i.length; ++$) {
        var Me = $ === 1 ? "thisWired" : "arg" + ($ - 2) + "Wired";
        i[$].destructorFunction !== null && (ge += `${Me}_dtor(${Me});
`, We.push(`${Me}_dtor`));
      }
      return d && (ge += `var ret = fromRetWire(rv);
return ret;
`), ge += `}
`, We.push("checkArgCount", "minArgs", "maxArgs"), ge = `if (arguments.length !== ${We.length}){ throw new Error(humanName + "Expected ${We.length} closure arguments " + arguments.length + " given."); }
${ge}`, new Function(We, ge);
    }
    function Wh(i) {
      for (var l = i.length - 2, d = i.length - 1; d >= 2 && i[d].optional; --d) l--;
      return l;
    }
    function ca(i, l, d, p, w, E) {
      var R = l.length;
      R < 2 && st("argTypes array size mismatch! Must at least get return value and 'this' types!"), M(!E, "Async bindings are only supported with JSPI.");
      for (var F = l[1] !== null && d !== null, $ = zc(l), ge = !l[0].isVoid, Pe = R - 2, We = Wh(l), Be = l[0], Me = l[1], Ke = [
        i,
        st,
        p,
        w,
        la,
        Be.fromWireType.bind(Be),
        Me == null ? void 0 : Me.toWireType.bind(Me)
      ], pt = 2; pt < R; ++pt) {
        var Mt = l[pt];
        Ke.push(Mt.toWireType.bind(Mt));
      }
      if (!$) for (var pt = F ? 1 : 2; pt < l.length; ++pt) l[pt].destructorFunction !== null && Ke.push(l[pt].destructorFunction);
      Ke.push($h, We, Pe);
      var $t = Bh(l, F, ge, E)(...Ke);
      return $i(i, $t);
    }
    var zh = (i, l, d, p, w, E) => {
      M(l > 0);
      var R = aa(l, d);
      w = br(p, w), wr([], [
        i
      ], (F) => {
        F = F[0];
        var $ = `constructor ${F.name}`;
        if (F.registeredClass.constructor_body === void 0 && (F.registeredClass.constructor_body = []), F.registeredClass.constructor_body[l - 1] !== void 0) throw new fr(`Cannot register multiple constructors with identical number of parameters (${l - 1}) for class '${F.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);
        return F.registeredClass.constructor_body[l - 1] = () => {
          ms(`Cannot construct ${F.name} due to unbound types`, R);
        }, wr([], R, (ge) => (ge.splice(1, 0, null), F.registeredClass.constructor_body[l - 1] = ca($, ge, null, w, E), [])), [];
      });
    }, Hc = (i) => {
      i = i.trim();
      const l = i.indexOf("(");
      return l === -1 ? i : (M(i.endsWith(")"), "Parentheses for argument names should match."), i.slice(0, l));
    }, Hh = (i, l, d, p, w, E, R, F, $, ge) => {
      var Pe = aa(d, p);
      l = Yt(l), l = Hc(l), E = br(w, E, $), wr([], [
        i
      ], (We) => {
        We = We[0];
        var Be = `${We.name}.${l}`;
        l.startsWith("@@") && (l = Symbol[l.substring(2)]), F && We.registeredClass.pureVirtualFunctions.push(l);
        function Me() {
          ms(`Cannot call ${Be} due to unbound types`, Pe);
        }
        var Ke = We.registeredClass.instancePrototype, pt = Ke[l];
        return pt === void 0 || pt.overloadTable === void 0 && pt.className !== We.name && pt.argCount === d - 2 ? (Me.argCount = d - 2, Me.className = We.name, Ke[l] = Me) : (Uc(Ke, l, Be), Ke[l].overloadTable[d - 2] = Me), wr([], Pe, (Mt) => {
          var Et = ca(Be, Mt, We, E, R, $);
          return Ke[l].overloadTable === void 0 ? (Et.argCount = d - 2, Ke[l] = Et) : Ke[l].overloadTable[d - 2] = Et, [];
        }), [];
      });
    }, qc = (i, l, d) => (i instanceof Object || st(`${d} with invalid "this": ${i}`), i instanceof l.registeredClass.constructor || st(`${d} incompatible with "this" of type ${i.constructor.name}`), i.$$.ptr || st(`cannot call emscripten binding method ${d} on deleted object`), Bi(i.$$.ptr, i.$$.ptrType.registeredClass, l.registeredClass)), qh = (i, l, d, p, w, E, R, F, $, ge) => {
      l = Yt(l), w = br(p, w), wr([], [
        i
      ], (Pe) => {
        Pe = Pe[0];
        var We = `${Pe.name}.${l}`, Be = {
          get() {
            ms(`Cannot access ${We} due to unbound types`, [
              d,
              R
            ]);
          },
          enumerable: true,
          configurable: true
        };
        return $ ? Be.set = () => ms(`Cannot access ${We} due to unbound types`, [
          d,
          R
        ]) : Be.set = (Me) => st(We + " is a read-only property"), Object.defineProperty(Pe.registeredClass.instancePrototype, l, Be), wr([], $ ? [
          d,
          R
        ] : [
          d
        ], (Me) => {
          var Ke = Me[0], pt = {
            get() {
              var Et = qc(this, Pe, We + " getter");
              return Ke.fromWireType(w(E, Et));
            },
            enumerable: true
          };
          if ($) {
            $ = br(F, $);
            var Mt = Me[1];
            pt.set = function(Et) {
              var $t = qc(this, Pe, We + " setter"), Kt = [];
              $(ge, $t, Mt.toWireType(Kt, Et)), la(Kt);
            };
          }
          return Object.defineProperty(Pe.registeredClass.instancePrototype, l, pt), [];
        }), [];
      });
    }, Vh = (i, l, d) => {
      i = Yt(i), wr([], [
        l
      ], (p) => (p = p[0], n[i] = p.fromWireType(d), []));
    }, Vc = [], sr = [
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
    ], ua = (i) => {
      i > 9 && --sr[i + 1] === 0 && (M(sr[i] !== void 0, "Decref for unallocated handle."), sr[i], sr[i] = void 0, Vc.push(i));
    }, Kn = {
      toValue: (i) => (i || st(`Cannot use deleted val. handle = ${i}`), M(i === 2 || sr[i] !== void 0 && i % 2 === 0, `invalid handle: ${i}`), sr[i]),
      toHandle: (i) => {
        switch (i) {
          case void 0:
            return 2;
          case null:
            return 4;
          case true:
            return 6;
          case false:
            return 8;
          default: {
            const l = Vc.pop() || sr.length;
            return sr[l] = i, sr[l + 1] = 1, l;
          }
        }
      }
    }, Yh = {
      name: "emscripten::val",
      fromWireType: (i) => {
        var l = Kn.toValue(i);
        return ua(i), l;
      },
      toWireType: (i, l) => Kn.toHandle(l),
      readValueFromPointer: Wi,
      destructorFunction: null
    }, jh = (i) => kn(i, Yh), da = (i, l, d) => {
      switch (l) {
        case 1:
          return d ? function(p) {
            return this.fromWireType(Ie[p]);
          } : function(p) {
            return this.fromWireType(Ue[p]);
          };
        case 2:
          return d ? function(p) {
            return this.fromWireType(ne[p >> 1]);
          } : function(p) {
            return this.fromWireType(fe[p >> 1]);
          };
        case 4:
          return d ? function(p) {
            return this.fromWireType(Y[p >> 2]);
          } : function(p) {
            return this.fromWireType(j[p >> 2]);
          };
        default:
          throw new TypeError(`invalid integer width (${l}): ${i}`);
      }
    };
    function Gh(i) {
      return i === 0 ? "object" : i === 1 ? "number" : "string";
    }
    var Xh = (i, l, d, p, w) => {
      l = Yt(l);
      const E = Gh(w);
      switch (E) {
        case "object": {
          let ge = function() {
          };
          ge.values = {}, kn(i, {
            name: l,
            constructor: ge,
            valueType: E,
            fromWireType: function(Pe) {
              return this.constructor.values[Pe];
            },
            toWireType: (Pe, We) => We.value,
            readValueFromPointer: da(l, d, p),
            destructorFunction: null
          }), Gs(l, ge);
          break;
        }
        case "number": {
          var R = {};
          kn(i, {
            name: l,
            keysMap: R,
            valueType: E,
            fromWireType: (ge) => ge,
            toWireType: (ge, Pe) => Pe,
            readValueFromPointer: da(l, d, p),
            destructorFunction: null
          }), Gs(l, R), delete n[l].argCount;
          break;
        }
        case "string": {
          var F = {}, $ = {}, R = {};
          kn(i, {
            name: l,
            valuesMap: F,
            reverseMap: $,
            keysMap: R,
            valueType: E,
            fromWireType: function(Pe) {
              return this.reverseMap[Pe];
            },
            toWireType: function(Pe, We) {
              return this.valuesMap[We];
            },
            readValueFromPointer: da(l, d, p),
            destructorFunction: null
          }), Gs(l, R), delete n[l].argCount;
          break;
        }
      }
    }, Yc = (i, l) => {
      var d = Cn[i];
      return d === void 0 && st(`${l} has unknown type ${Wc(i)}`), d;
    }, Kh = (i, l, d) => {
      var p = Yc(i, "enum");
      switch (l = Yt(l), p.valueType) {
        case "object": {
          var w = p.constructor, E = Object.create(p.constructor.prototype, {
            value: {
              value: d
            },
            constructor: {
              value: $i(`${p.name}_${l}`, function() {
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
    }, Jh = (i, l) => {
      switch (l) {
        case 4:
          return function(d) {
            return this.fromWireType(dt[d >> 2]);
          };
        case 8:
          return function(d) {
            return this.fromWireType(J[d >> 3]);
          };
        default:
          throw new TypeError(`invalid float width (${l}): ${i}`);
      }
    }, Qh = (i, l, d) => {
      l = Yt(l), kn(i, {
        name: l,
        fromWireType: (p) => p,
        toWireType: (p, w) => {
          if (typeof w != "number" && typeof w != "boolean") throw new TypeError(`Cannot convert ${Gn(w)} to ${l}`);
          return w;
        },
        readValueFromPointer: Jh(l, d),
        destructorFunction: null
      });
    }, Zh = (i, l, d, p, w, E, R, F) => {
      var $ = aa(l, d);
      i = Yt(i), i = Hc(i), w = br(p, w, R), Gs(i, function() {
        ms(`Cannot call ${i} due to unbound types`, $);
      }, l - 1), wr([], $, (ge) => {
        var Pe = [
          ge[0],
          null
        ].concat(ge.slice(1));
        return $c(i, ca(i, Pe, null, w, E, R), l - 1), [];
      });
    }, ep = (i, l, d, p, w) => {
      l = Yt(l);
      const E = p === 0;
      let R = ($) => $;
      if (E) {
        var F = 32 - 8 * d;
        R = ($) => $ << F >>> F, w = R(w);
      }
      kn(i, {
        name: l,
        fromWireType: R,
        toWireType: ($, ge) => {
          if (typeof ge != "number" && typeof ge != "boolean") throw new TypeError(`Cannot convert "${Gn(ge)}" to ${l}`);
          return yr(l, ge, p, w), ge;
        },
        readValueFromPointer: jr(l, d, p !== 0),
        destructorFunction: null
      });
    }, tp = (i, l, d) => {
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
      function E(R) {
        var F = j[R >> 2], $ = j[R + 4 >> 2];
        return new w(Ie.buffer, $, F);
      }
      d = Yt(d), kn(i, {
        name: d,
        fromWireType: E,
        readValueFromPointer: E
      }, {
        ignoreDuplicateRegistrations: true
      });
    }, np = (i, l, d) => (M(typeof d == "number", "stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), wn(i, Ue, l, d)), rp = (i, l) => {
      l = Yt(l), kn(i, {
        name: l,
        fromWireType(d) {
          var p = j[d >> 2], w = d + 4, E;
          return E = ut(w, p, true), Rr(d), E;
        },
        toWireType(d, p) {
          p instanceof ArrayBuffer && (p = new Uint8Array(p));
          var w, E = typeof p == "string";
          E || ArrayBuffer.isView(p) && p.BYTES_PER_ELEMENT == 1 || st("Cannot pass non-string to std::string"), E ? w = Wt(p) : w = p.length;
          var R = ha(4 + w + 1), F = R + 4;
          return j[R >> 2] = w, E ? np(p, F, w + 1) : Ue.set(p, F), d !== null && d.push(Rr, R), R;
        },
        readValueFromPointer: Wi,
        destructorFunction(d) {
          Rr(d);
        }
      });
    }, jc = globalThis.TextDecoder ? new TextDecoder("utf-16le") : void 0, sp = (i, l, d) => {
      M(i % 2 == 0, "Pointer passed to UTF16ToString must be aligned to two bytes!");
      var p = i >> 1, w = Re(fe, p, l / 2, d);
      if (w - p > 16 && jc) return jc.decode(fe.subarray(p, w));
      for (var E = "", R = p; R < w; ++R) {
        var F = fe[R];
        E += String.fromCharCode(F);
      }
      return E;
    }, ip = (i, l, d) => {
      if (M(l % 2 == 0, "Pointer passed to stringToUTF16 must be aligned to two bytes!"), M(typeof d == "number", "stringToUTF16(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), d ?? (d = 2147483647), d < 2) return 0;
      d -= 2;
      for (var p = l, w = d < i.length * 2 ? d / 2 : i.length, E = 0; E < w; ++E) {
        var R = i.charCodeAt(E);
        ne[l >> 1] = R, l += 2;
      }
      return ne[l >> 1] = 0, l - p;
    }, op = (i) => i.length * 2, ap = (i, l, d) => {
      M(i % 4 == 0, "Pointer passed to UTF32ToString must be aligned to four bytes!");
      for (var p = "", w = i >> 2, E = 0; !(E >= l / 4); E++) {
        var R = j[w + E];
        if (!R && !d) break;
        p += String.fromCodePoint(R);
      }
      return p;
    }, lp = (i, l, d) => {
      if (M(l % 4 == 0, "Pointer passed to stringToUTF32 must be aligned to four bytes!"), M(typeof d == "number", "stringToUTF32(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), d ?? (d = 2147483647), d < 4) return 0;
      for (var p = l, w = p + d - 4, E = 0; E < i.length; ++E) {
        var R = i.codePointAt(E);
        if (R > 65535 && E++, Y[l >> 2] = R, l += 4, l + 4 > w) break;
      }
      return Y[l >> 2] = 0, l - p;
    }, cp = (i) => {
      for (var l = 0, d = 0; d < i.length; ++d) {
        var p = i.codePointAt(d);
        p > 65535 && d++, l += 4;
      }
      return l;
    }, up = (i, l, d) => {
      d = Yt(d);
      var p, w, E;
      l === 2 ? (p = sp, w = ip, E = op) : (M(l === 4, "only 2-byte and 4-byte strings are currently supported"), p = ap, w = lp, E = cp), kn(i, {
        name: d,
        fromWireType: (R) => {
          var F = j[R >> 2], $ = p(R + 4, F * l, true);
          return Rr(R), $;
        },
        toWireType: (R, F) => {
          typeof F != "string" && st(`Cannot pass non-string to C++ string type ${d}`);
          var $ = E(F), ge = ha(4 + $ + l);
          return j[ge >> 2] = $ / l, w(F, ge + 4, $ + l), R !== null && R.push(Rr, ge), ge;
        },
        readValueFromPointer: Wi,
        destructorFunction(R) {
          Rr(R);
        }
      });
    }, dp = (i, l) => {
      l = Yt(l), kn(i, {
        isVoid: true,
        name: l,
        fromWireType: () => {
        },
        toWireType: (d, p) => {
        }
      });
    }, fa = [], fp = (i) => {
      var l = fa.length;
      return fa.push(i), l;
    }, hp = (i, l) => {
      for (var d = new Array(i), p = 0; p < i; ++p) d[p] = Yc(j[l + p * 4 >> 2], `parameter ${p}`);
      return d;
    }, pp = (i, l, d) => {
      var p = [], w = i(p, d);
      return p.length && (j[l >> 2] = Kn.toHandle(p)), w;
    }, mp = {}, Gc = (i) => {
      var l = mp[i];
      return l === void 0 ? Yt(i) : l;
    }, gp = (i, l, d) => {
      var p = 8, [w, ...E] = hp(i, l), R = w.toWireType.bind(w), F = E.map((Me) => Me.readValueFromPointer.bind(Me));
      i--;
      var $ = {
        toValue: Kn.toValue
      }, ge = F.map((Me, Ke) => {
        var pt = `argFromPtr${Ke}`;
        return $[pt] = Me, `${pt}(args${Ke ? "+" + Ke * p : ""})`;
      }), Pe;
      switch (d) {
        case 0:
          Pe = "toValue(handle)";
          break;
        case 2:
          Pe = "new (toValue(handle))";
          break;
        case 3:
          Pe = "";
          break;
        case 1:
          $.getStringOrSymbol = Gc, Pe = "toValue(handle)[getStringOrSymbol(methodName)]";
          break;
      }
      Pe += `(${ge})`, w.isVoid || ($.toReturnWire = R, $.emval_returnValue = pp, Pe = `return emval_returnValue(toReturnWire, destructorsRef, ${Pe})`), Pe = `return function (handle, methodName, destructorsRef, args) {
${Pe}
}`;
      var We = new Function(Object.keys($), Pe)(...Object.values($)), Be = `methodCaller<(${E.map((Me) => Me.name)}) => ${w.name}>`;
      return fp($i(Be, We));
    }, vp = (i) => {
      i > 9 && (sr[i + 1] += 1);
    }, yp = (i, l, d, p, w) => fa[i](l, d, p, w), bp = () => Kn.toHandle([]), wp = (i) => Kn.toHandle(Gc(i)), _p = () => Kn.toHandle({}), kp = (i) => {
      var l = Kn.toValue(i);
      la(l), ua(i);
    }, Sp = (i, l, d) => {
      i = Kn.toValue(i), l = Kn.toValue(l), d = Kn.toValue(d), i[l] = d;
    }, Tp = () => Date.now(), xp = () => 2147483648, Ep = (i, l) => (M(l, "alignment argument is required"), Math.ceil(i / l) * l), Ap = (i) => {
      var l = Hi.buffer.byteLength, d = (i - l + 65535) / 65536 | 0;
      try {
        return Hi.grow(d), G(), 1;
      } catch (p) {
        L(`growMemory: Attempted to grow heap from ${l} bytes to ${i} bytes, but got error: ${p}`);
      }
    }, Pp = (i) => {
      var l = Ue.length;
      i >>>= 0, M(i > l);
      var d = xp();
      if (i > d) return L(`Cannot enlarge memory, requested ${i} bytes, but the limit is ${d} bytes!`), false;
      for (var p = 1; p <= 4; p *= 2) {
        var w = l * (1 + 0.2 / p);
        w = Math.min(w, i + 100663296);
        var E = Math.min(d, Ep(Math.max(i, w), 65536)), R = Ap(E);
        if (R) return true;
      }
      return L(`Failed to grow the heap from ${l} bytes to ${E} bytes, not enough memory!`), false;
    }, Xc = 0, Kc = () => He || Xc > 0, Mp = (i) => {
      var _a3;
      Kc() || ((_a3 = n.onExit) == null ? void 0 : _a3.call(n, i), D = true), h(i, new U(i));
    }, Cp = (i, l) => {
      if (Kp(), Kc() && !l) {
        var d = `program exited (with status: ${i}), but keepRuntimeAlive() is set (counter=${Xc}) due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)`;
        Z == null ? void 0 : Z(d), L(d);
      }
      Mp(i);
    }, Rp = Cp;
    function Lp(i) {
      try {
        var l = xt.getStreamFromFD(i);
        return b.close(l), 0;
      } catch (d) {
        if (typeof b > "u" || d.name !== "ErrnoError") throw d;
        return d.errno;
      }
    }
    var Ip = (i, l, d, p) => {
      for (var w = 0, E = 0; E < d; E++) {
        var R = j[l >> 2], F = j[l + 4 >> 2];
        l += 8;
        var $ = b.read(i, Ie, R, F, p);
        if ($ < 0) return -1;
        if (w += $, $ < F) break;
      }
      return w;
    };
    function Op(i, l, d, p) {
      try {
        var w = xt.getStreamFromFD(i), E = Ip(w, l, d);
        return j[p >> 2] = E, 0;
      } catch (R) {
        if (typeof b > "u" || R.name !== "ErrnoError") throw R;
        return R.errno;
      }
    }
    var Fp = 9007199254740992, Np = -9007199254740992, Dp = (i) => i < Np || i > Fp ? NaN : Number(i);
    function Up(i, l, d, p) {
      l = Dp(l);
      try {
        if (isNaN(l)) return 61;
        var w = xt.getStreamFromFD(i);
        return b.llseek(w, l, d), Oe[p >> 3] = BigInt(w.position), w.getdents && l === 0 && d === 0 && (w.getdents = null), 0;
      } catch (E) {
        if (typeof b > "u" || E.name !== "ErrnoError") throw E;
        return E.errno;
      }
    }
    var $p = (i, l, d, p) => {
      for (var w = 0, E = 0; E < d; E++) {
        var R = j[l >> 2], F = j[l + 4 >> 2];
        l += 8;
        var $ = b.write(i, Ie, R, F, p);
        if ($ < 0) return -1;
        if (w += $, $ < F) break;
      }
      return w;
    };
    function Bp(i, l, d, p) {
      try {
        var w = xt.getStreamFromFD(i), E = $p(w, l, d);
        return j[p >> 2] = E, 0;
      } catch (R) {
        if (typeof b > "u" || R.name !== "ErrnoError") throw R;
        return R.errno;
      }
    }
    var Wp = (...i) => b.createPath(...i), zp = (...i) => b.unlink(...i), Hp = (...i) => b.createLazyFile(...i), qp = (...i) => b.createDevice(...i);
    b.createPreloadedFile = _n, b.preloadFile = Tt, b.staticInit(), oa(), Fh(), M(sr.length === 5 * 2);
    {
      if (n.noExitRuntime && (He = n.noExitRuntime), n.preloadPlugins && (St = n.preloadPlugins), n.print && (T = n.print), n.printErr && (L = n.printErr), n.wasmBinary && (k = n.wasmBinary), jp(), n.arguments && n.arguments, n.thisProgram && n.thisProgram, M(typeof n.memoryInitializerPrefixURL > "u", "Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead"), M(typeof n.pthreadMainPrefixURL > "u", "Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead"), M(typeof n.cdInitializerPrefixURL > "u", "Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead"), M(typeof n.filePackagePrefixURL > "u", "Module.filePackagePrefixURL option was removed, use Module.locateFile instead"), M(typeof n.read > "u", "Module.read option was removed"), M(typeof n.readAsync > "u", "Module.readAsync option was removed (modify readAsync in JS)"), M(typeof n.readBinary > "u", "Module.readBinary option was removed (modify readBinary in JS)"), M(typeof n.setWindowTitle > "u", "Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)"), M(typeof n.TOTAL_MEMORY > "u", "Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY"), M(typeof n.ENVIRONMENT > "u", "Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)"), M(typeof n.STACK_SIZE > "u", "STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time"), M(typeof n.wasmMemory > "u", "Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally"), M(typeof n.INITIAL_MEMORY > "u", "Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically"), n.preInit) for (typeof n.preInit == "function" && (n.preInit = [
        n.preInit
      ]); n.preInit.length > 0; ) n.preInit.shift()();
      z("preInit");
    }
    n.addRunDependency = bt, n.removeRunDependency = Ge, n.FS_preloadFile = Tt, n.FS_unlink = zp, n.FS_createPath = Wp, n.FS_createDevice = qp, n.FS = b, n.FS_createDataFile = fs, n.FS_createLazyFile = Hp;
    var Vp = [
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
    Vp.forEach(te);
    var Yp = [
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
    Yp.forEach(me);
    function jp() {
      be("fetchSettings"), be("logReadFiles"), be("loadSplitModule"), be("onMalloc"), be("onRealloc"), be("onFree"), be("onSbrkGrow");
    }
    var Jc = pe("___getTypeName"), ha = pe("_malloc"), Rr = pe("_free"), pa = pe("_fflush"), ma = pe("_emscripten_stack_get_end"), Qc = pe("_strerror"), Zc = pe("_emscripten_stack_init"), Hi = pe("wasmMemory"), ga = pe("wasmTable");
    function Gp(i) {
      M(typeof i.__getTypeName < "u", "missing Wasm export: __getTypeName"), M(typeof i.malloc < "u", "missing Wasm export: malloc"), M(typeof i.free < "u", "missing Wasm export: free"), M(typeof i.fflush < "u", "missing Wasm export: fflush"), M(typeof i.emscripten_stack_get_end < "u", "missing Wasm export: emscripten_stack_get_end"), M(typeof i.emscripten_stack_get_base < "u", "missing Wasm export: emscripten_stack_get_base"), M(typeof i.strerror < "u", "missing Wasm export: strerror"), M(typeof i.emscripten_stack_init < "u", "missing Wasm export: emscripten_stack_init"), M(typeof i.emscripten_stack_get_free < "u", "missing Wasm export: emscripten_stack_get_free"), M(typeof i._emscripten_stack_restore < "u", "missing Wasm export: _emscripten_stack_restore"), M(typeof i._emscripten_stack_alloc < "u", "missing Wasm export: _emscripten_stack_alloc"), M(typeof i.emscripten_stack_get_current < "u", "missing Wasm export: emscripten_stack_get_current"), M(typeof i.memory < "u", "missing Wasm export: memory"), M(typeof i.__indirect_function_table < "u", "missing Wasm export: __indirect_function_table"), Jc = q("__getTypeName", 1), ha = q("malloc", 1), Rr = q("free", 1), pa = q("fflush", 1), ma = i.emscripten_stack_get_end, i.emscripten_stack_get_base, Qc = q("strerror", 1), Zc = i.emscripten_stack_init, i.emscripten_stack_get_free, i._emscripten_stack_restore, i._emscripten_stack_alloc, i.emscripten_stack_get_current, Hi = n.wasmMemory = i.memory, ga = i.__indirect_function_table;
    }
    var eu = {
      __assert_fail: Jt,
      __cxa_throw: sn,
      __syscall_fcntl64: hn,
      __syscall_ioctl: zn,
      __syscall_openat: Yn,
      _abort_js: yn,
      _embind_register_bigint: js,
      _embind_register_bool: hs,
      _embind_register_class: Uh,
      _embind_register_class_constructor: zh,
      _embind_register_class_function: Hh,
      _embind_register_class_property: qh,
      _embind_register_constant: Vh,
      _embind_register_emval: jh,
      _embind_register_enum: Xh,
      _embind_register_enum_value: Kh,
      _embind_register_float: Qh,
      _embind_register_function: Zh,
      _embind_register_integer: ep,
      _embind_register_memory_view: tp,
      _embind_register_std_string: rp,
      _embind_register_std_wstring: up,
      _embind_register_void: dp,
      _emval_create_invoker: gp,
      _emval_decref: ua,
      _emval_incref: vp,
      _emval_invoke: yp,
      _emval_new_array: bp,
      _emval_new_cstring: wp,
      _emval_new_object: _p,
      _emval_run_destructors: kp,
      _emval_set_property: Sp,
      emscripten_date_now: Tp,
      emscripten_resize_heap: Pp,
      exit: Rp,
      fd_close: Lp,
      fd_read: Op,
      fd_seek: Up,
      fd_write: Bp
    }, tu;
    function Xp() {
      Zc(), N();
    }
    function va() {
      if (ue > 0) {
        De = va;
        return;
      }
      if (Xp(), ce(), ue > 0) {
        De = va;
        return;
      }
      function i() {
        var _a3;
        M(!tu), tu = true, n.calledRun = true, !D && (Se(), ie == null ? void 0 : ie(n), (_a3 = n.onRuntimeInitialized) == null ? void 0 : _a3.call(n), z("onRuntimeInitialized"), M(!n._main, 'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]'), Ce());
      }
      n.setStatus ? (n.setStatus("Running..."), setTimeout(() => {
        setTimeout(() => n.setStatus(""), 1), i();
      }, 1)) : i(), B();
    }
    function Kp() {
      var _a3;
      var i = T, l = L, d = false;
      T = L = ($) => {
        d = true;
      };
      try {
        pa(0);
        for (var p of [
          "stdout",
          "stderr"
        ]) {
          var w = b.analyzePath("/dev/" + p);
          if (!w) return;
          var E = w.object, R = E.rdev, F = gn.ttys[R];
          ((_a3 = F == null ? void 0 : F.output) == null ? void 0 : _a3.length) && (d = true);
        }
      } catch {
      }
      T = i, L = l, d && ct("stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.");
    }
    var gs;
    gs = await Q(), va(), _e2 ? e = n : e = new Promise((i, l) => {
      ie = i, Z = l;
    });
    for (const i of Object.keys(n)) i in t || Object.defineProperty(t, i, {
      configurable: true,
      get() {
        we(`Access to module property ('${i}') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.`);
      }
    });
    return e;
  }
  const qn = (t) => t;
  function nl(t) {
    return true;
  }
  let Yi = null;
  function Cm() {
    return Yi || (Yi = Mm({
      print: (t) => console.log("micropolisengine:", t),
      printErr: (t) => console.error("micropolisengine: ERROR:", t),
      setStatus: (t) => console.log("micropolisengine: status:", t),
      locateFile: (t) => qn(t.startsWith("/") ? t : `/${t}`),
      onRuntimeInitialized: () => console.log("micropolisengine: runtime initialized")
    }), Yi);
  }
  function Ad(t) {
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
  function au(t, e) {
    const n = Ad(t);
    if (!n) return null;
    const r = e.getMapAddress() / 2, s = r + e.getMapSize() / 2, a = n.subarray(r, s), c = e.getMopAddress() / 2, u = c + e.getMopSize() / 2, f = n.subarray(c, u);
    return {
      mapData: a,
      mopData: f
    };
  }
  let _r = null, Fn = null;
  const Ta = "__MICROPOLIS_SINGLETON__";
  function ec() {
    const t = globalThis;
    return t[Ta] || (t[Ta] = {
      simulator: null,
      engine: null,
      viewCount: 0
    }), t[Ta];
  }
  async function Rm() {
    const t = ec();
    return t.engine ? (_r = t.engine, _r) : _r ? (t.engine = _r, _r) : (_r = await Cm(), t.engine = _r, _r);
  }
  class Lm {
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
      __publicField(this, "speed", Ws(qo));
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
      if (this.disposed = false, this.micropolisengine = await Rm(), this.micropolisengine === null) {
        console.warn("MicropolisSimulator: error loading engine module.");
        return;
      }
      if (this.micropolis = new _r.Micropolis(), this.micropolis === null) {
        console.warn("MicropolisSimulator: error creating Micropolis instance.");
        return;
      }
      e ? (this.callback = new this.micropolisengine.JSCallback(e), this.micropolis.setCallback(this.callback, this)) : this.callback = null, this.render = n || (() => {
      });
      const r = au(this.micropolisengine, this.micropolis);
      r ? (this.mapData = r.mapData, this.mopData = r.mopData) : console.warn("MicropolisSimulator: HEAPU16 view unavailable; mapData/mopData left null"), this.micropolis.init(), this.isInitialized = true;
    }
    syncMapViews() {
      if (!this.micropolisengine || !this.micropolis) return false;
      const e = au(this.micropolisengine, this.micropolis);
      return e ? (this.mapData = e.mapData, this.mopData = e.mopData, true) : false;
    }
    fillMopTiles(e) {
      if (this.mopData) for (let n = 0; n < this.mopData.length; n++) this.mopData[n] = e;
    }
    rotateMapTiles(e) {
      if (!this.mapData || !this.micropolisengine) return;
      const n = 1023, r = this.micropolisengine.WORLD_W * this.micropolisengine.WORLD_H;
      for (let s = 0; s < this.mapData.length; s++) {
        let a = this.mapData[s], c = a & n;
        c += e + 10 * r, c %= r, a = a & ~n | c & n, this.mapData[s] = a;
      }
    }
    tick() {
      var _a2, _b2, _c2;
      this.disposed || (this.ticks % (((_a2 = this.speed) == null ? void 0 : _a2.every) ?? 1) === 0 && ((_b2 = this.micropolis) == null ? void 0 : _b2.simTick()), this.ticks += 1, (_c2 = this.micropolis) == null ? void 0 : _c2.animateTiles(), this.drawViews());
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
  async function Im(t, e) {
    const n = ec();
    if (n.simulator && (Fn = n.simulator), Fn ? Fn.registerRenderCallback(e || (() => {
    })) : (Fn = new Lm(), await Fn.initialize(t, e), Fn.registerRenderCallback(e || (() => {
    })), Fn.loadDefaultCityOnce(), Fn.micropolis.enableDisasters = true, Fn.setSpeed(Fn.speed), Fn.setPaused(false), n.simulator = Fn), n.viewCount = (n.viewCount || 0) + 1, n.viewCount === 1) try {
      Fn.setPaused(false);
    } catch {
    }
    return Fn;
  }
  function Om(t) {
    const e = ec();
    if (e.simulator && (t && e.simulator.unregisterRenderCallback(t), e.viewCount = Math.max(0, (e.viewCount || 0) - 1), e.viewCount, e.viewCount === 0)) try {
      e.simulator.setPaused(true);
    } catch {
    }
  }
  const Fm = {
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
  function Ns(t) {
    return t < 0 ? "" : Fm[t] ?? `City message #${t}`;
  }
  const Pd = /* @__PURE__ */ new Set([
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
  ]), Nm = /* @__PURE__ */ new Set([
    20,
    23,
    41,
    42
  ]), lr = [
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
  ], Md = "micropolis-tile-set";
  function Dm() {
    var _a2;
    try {
      const t = Number((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Md));
      return Number.isInteger(t) && t >= 0 && t < lr.length ? t : 0;
    } catch {
      return 0;
    }
  }
  function tc(t) {
    var _a2;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem(Md, String(t));
    } catch {
    }
  }
  let jt = K(null);
  function Sn() {
    var _a2;
    const t = (_a2 = o(jt)) == null ? void 0 : _a2.micropolis;
    if (!t) throw new Error("micropolisReactive: attach MicropolisSimulator before engine access");
    return t;
  }
  let wo = K(0), ts = K(0), ns = K(0), _o = K(""), rl = K(""), sl = K(0), il = K(0), ol = K(0), ko = K(0), So = K(0), To = K(1), ci = K(false), xa = K(Lt(qo)), al = K(0), Ea = K(0), xo = K(0), xn = K(0), lu = K(0), cu = K(Lt({
    x: 0,
    y: 0,
    w: 0,
    h: 0
  })), Eo = K(0), lo = K(0), ll = K(0), cl = K(-1), ul = K(0), dl = K(0), fl = K(false), hl = K(false), ri = K(false), co = K(Lt({
    visible: false
  })), pl = K(0), ml = K(0), gl = K(0);
  function zt() {
    var _a2, _b2;
    const t = (_a2 = o(jt)) == null ? void 0 : _a2.micropolis;
    t && (C(wo, t.totalFunds, true), C(ts, t.cityYear, true), C(ns, t.cityMonth, true), C(_o, t.cityName, true), C(rl, t.cityFileName, true), C(ko, ((_b2 = t.gameLevel) == null ? void 0 : _b2.value) ?? Number(t.gameLevel), true), C(So, t.simSpeed, true), C(To, t.simPasses, true), C(ci, t.simPaused, true), C(xo, t.cityTax, true), C(pl, t.cityPop, true), C(ml, t.cityScore, true), C(gl, t.cityTime, true));
  }
  let Aa = null, Ao = K(null), Cd = null, Rd = null, vl = null;
  const yl = /* @__PURE__ */ new Set();
  function Pa() {
    for (const t of yl) try {
      t();
    } catch (e) {
      console.warn("a city-replaced listener failed:", e);
    }
  }
  const bl = /* @__PURE__ */ new Set();
  let wl = K(Lt({
    strength: 0,
    at: 0
  }));
  const uu = 2e3;
  let Kr = Lt([]);
  class Um {
    autoGoto(e, n, r, s, a) {
      var _a2;
      (_a2 = o(Ao)) == null ? void 0 : _a2(r, s, true);
    }
    didGenerateMap(e, n, r) {
      zt(), Bt(xn), Pa();
    }
    didLoadCity(e, n, r) {
      zt(), Bt(xn), Pa();
    }
    didLoadScenario(e, n, r, s) {
      zt(), Pa();
    }
    didLoseGame(e, n) {
      zt();
    }
    didSaveCity(e, n, r) {
      zt();
    }
    didTool(e, n, r, s, a) {
      Bt(xn);
    }
    didWinGame(e, n) {
      zt();
    }
    didntLoadCity(e, n, r) {
    }
    didntSaveCity(e, n, r) {
    }
    makeSound(e, n, r, s, a, c) {
      Cd == null ? void 0 : Cd(r, s, a, c);
    }
    newGame(e, n) {
      zt(), Bt(xn);
    }
    saveCityAs(e, n, r) {
      zt();
    }
    sendMessage(e, n, r, s, a, c, u) {
      var _a2, _b2, _c2;
      C(cl, r, true), C(ul, s, true), C(dl, a, true), C(fl, c, true), C(hl, u, true);
      const f = Kr[Kr.length - 1];
      if (r > 0 && !(f && f.index === r && f.year === o(ts) && f.month === o(ns))) {
        Kr.push({
          index: r,
          x: s,
          y: a,
          picture: c,
          important: u,
          year: o(ts),
          month: o(ns)
        });
        for (const h of bl) try {
          h({
            index: r,
            x: s,
            y: a,
            important: u,
            year: o(ts),
            month: o(ns)
          });
        } catch (g) {
          console.warn("a city message listener failed:", g);
        }
        s >= 0 && a >= 0 && Pd.has(r) && ((_b2 = (_a2 = o(jt)) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.autoGoto) && ((_c2 = o(Ao)) == null ? void 0 : _c2(s, a, true)), Kr.length > uu && Kr.splice(0, Kr.length - uu);
      }
    }
    showBudgetAndWait(e, n) {
      C(ri, true), Bt(Eo), Rd == null ? void 0 : Rd();
    }
    showZoneStatus(e, n, r, s, a, c, u, f, h, g) {
      C(co, {
        visible: true,
        tileCategory: r,
        populationDensity: s,
        landValue: a,
        crimeRate: c,
        pollution: u,
        growthRate: f,
        x: h,
        y: g
      }, true);
    }
    simulateRobots(e, n) {
    }
    simulateChurch(e, n, r, s, a) {
    }
    startEarthquake(e, n, r) {
      Bt(xn), C(wl, {
        strength: r,
        at: performance.now()
      }, true), vl == null ? void 0 : vl(r);
    }
    startGame(e, n) {
      zt();
    }
    startScenario(e, n, r) {
      zt();
    }
    updateBudget(e, n) {
      Bt(Eo);
    }
    updateCityName(e, n, r) {
      C(_o, r, true);
    }
    updateDate(e, n, r, s) {
      C(ts, r, true), C(ns, s, true);
    }
    updateDemand(e, n, r, s, a) {
      C(sl, r, true), C(il, s, true), C(ol, a, true);
    }
    updateEvaluation(e, n) {
      Bt(lo);
    }
    updateFunds(e, n, r) {
      C(wo, r, true);
    }
    updateGameLevel(e, n, r) {
      C(ko, r, true);
    }
    updateHistory(e, n) {
      Bt(ll);
    }
    updateMap(e, n) {
      Bt(xn);
    }
    updateOptions(e, n) {
      Bt(al), zt();
    }
    updatePasses(e, n, r) {
      C(To, r, true);
    }
    updatePaused(e, n, r) {
      C(ci, r, true);
    }
    updateSpeed(e, n, r) {
      C(So, r, true);
    }
    updateTaxRate(e, n, r) {
      C(xo, r, true);
    }
    delete() {
    }
  }
  const $m = new Um();
  function Bm() {
    var _a2, _b2, _c2;
    const t = (_a2 = o(jt)) == null ? void 0 : _a2.micropolis;
    return t ? {
      totalFunds: t.totalFunds,
      cityYear: t.cityYear,
      cityMonth: t.cityMonth,
      cityTime: t.cityTime,
      cityPop: t.cityPop,
      cityScore: t.cityScore,
      cityYes: t.cityYes,
      cityClass: ((_b2 = t.cityClass) == null ? void 0 : _b2.value) ?? Number(t.cityClass),
      gameLevel: ((_c2 = t.gameLevel) == null ? void 0 : _c2.value) ?? Number(t.gameLevel),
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
  function Ld() {
    var _a2;
    const t = (_a2 = o(jt)) == null ? void 0 : _a2.micropolisengine;
    return t ? {
      w: t.WORLD_W,
      h: t.WORLD_H
    } : null;
  }
  function Ma(t, e) {
    const n = Ld();
    return !n || t < 0 || e < 0 || t >= n.w || e >= n.h ? null : e * n.w + t;
  }
  const ee = {
    get engineCallback() {
      return $m;
    },
    attach(t) {
      var _a2;
      C(jt, t, true), t.onPausedChange = (e) => {
        C(ci, e, true);
      }, t.onSpeedChange = (e) => {
        C(xa, e.id, true);
      }, t.onTileSetChange = (e) => {
        C(Ea, e, true), tc(e);
      }, C(Ea, t.tileSet ?? 0, true), C(xa, ((_a2 = t.speed) == null ? void 0 : _a2.id) ?? qo, true), zt();
    },
    detach() {
      o(jt) && (o(jt).onPausedChange = null, o(jt).onSpeedChange = null, o(jt).onTileSetChange = null), C(jt, null);
    },
    syncFromEngine: zt,
    get quake() {
      return o(wl);
    },
    get simulator() {
      return o(jt);
    },
    get wasmModule() {
      var _a2;
      return ((_a2 = o(jt)) == null ? void 0 : _a2.micropolisengine) ?? null;
    },
    memory: {
      get mapU16() {
        var _a2;
        return ((_a2 = o(jt)) == null ? void 0 : _a2.mapData) ?? null;
      },
      get mopU16() {
        var _a2;
        return ((_a2 = o(jt)) == null ? void 0 : _a2.mopData) ?? null;
      },
      get heapU16() {
        var _a2;
        const t = (_a2 = o(jt)) == null ? void 0 : _a2.micropolisengine;
        return t ? Ad(t) : null;
      },
      get mapWordLength() {
        var _a2;
        const t = (_a2 = o(jt)) == null ? void 0 : _a2.micropolis;
        return t ? t.getMapSize() / 2 : 0;
      },
      get mopWordLength() {
        var _a2;
        const t = (_a2 = o(jt)) == null ? void 0 : _a2.micropolis;
        return t ? t.getMopSize() / 2 : 0;
      },
      bounds: Ld,
      tileLinearIndex: Ma,
      mapByteAddress() {
        var _a2, _b2;
        return ((_b2 = (_a2 = o(jt)) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.getMapAddress()) ?? 0;
      },
      mopByteAddress() {
        var _a2, _b2;
        return ((_b2 = (_a2 = o(jt)) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.getMopAddress()) ?? 0;
      }
    },
    peek: {
      scalars: Bm,
      tile(t, e) {
        var _a2;
        const n = (_a2 = o(jt)) == null ? void 0 : _a2.micropolis;
        return !n || Ma(t, e) === null ? null : n.getTile(t, e);
      }
    },
    poke: {
      setTile(t, e, n) {
        const r = Sn();
        Ma(t, e) !== null && (r.setTile(t, e, n), Bt(xn));
      },
      setFunds(t) {
        Sn().setFunds(t), zt();
      },
      setCityTax(t) {
        Sn().setCityTax(t), zt();
      },
      setPasses(t) {
        Sn().setPasses(t), zt();
      },
      setSpeed(t) {
        Sn().setSpeed(t), zt();
      },
      setGameLevel(t) {
        Sn().setGameLevel(t), zt();
      },
      pause() {
        Sn().pause(), zt();
      },
      resume() {
        Sn().resume(), zt();
      },
      doTool(t, e, n) {
        const r = Sn().doTool(t, e, n);
        return Bt(xn), r;
      },
      loadCity(t) {
        const e = Sn().loadCity(t);
        return zt(), Bt(xn), e;
      },
      generateSomeRandomCity() {
        Sn().generateSomeRandomCity(), zt(), Bt(xn);
      },
      clearMap() {
        Sn().clearMap(), zt(), Bt(xn);
      },
      generateMap(t) {
        Sn().generateMap(t), zt(), Bt(xn);
      },
      updateMaps() {
        Sn().updateMaps(), Bt(xn);
      },
      updateEvaluation() {
        Sn().updateEvaluation(), Bt(lo);
      },
      updateFundsFromEngine() {
        Sn().updateFunds(), zt();
      },
      doBudget() {
        Sn().doBudget(), zt(), C(ri, false);
      },
      setAutoBudget(t) {
        Sn().setAutoBudget(t), zt();
      },
      bumpMap() {
        Bt(xn);
      }
    },
    registerMapPan(t) {
      C(Ao, t, true);
    },
    registerEarthquake(t) {
      vl = t;
    },
    onCityReplaced(t) {
      return yl.add(t), () => void yl.delete(t);
    },
    onCityMessage(t) {
      return bl.add(t), () => void bl.delete(t);
    },
    shakeFor(t) {
      Bt(xn), C(wl, {
        strength: t,
        at: performance.now()
      }, true), vl == null ? void 0 : vl(t);
    },
    registerBudgetWait(t) {
      Rd = t;
    },
    get messageLog() {
      return Kr;
    },
    registerMapCamera(t) {
      Aa = t;
    },
    get mapCamera() {
      return (Aa == null ? void 0 : Aa.get()) ?? null;
    },
    setMapCamera(t) {
      Aa == null ? void 0 : Aa.set(t);
    },
    panMapTo(t, e, n = false) {
      var _a2;
      (_a2 = o(Ao)) == null ? void 0 : _a2(t, e, n);
    },
    registerSound(t) {
      Cd = t;
    },
    clearBudgetModalRequest() {
      C(ri, false);
    },
    clearZoneStatus() {
      C(co, {
        visible: false
      }, true);
    },
    get attachedSimulator() {
      return o(jt);
    },
    get totalFunds() {
      return o(wo);
    },
    get cityYear() {
      return o(ts);
    },
    get cityMonth() {
      return o(ns);
    },
    get cityName() {
      return o(_o);
    },
    get cityFileName() {
      return o(rl);
    },
    get demandR() {
      return o(sl);
    },
    get demandC() {
      return o(il);
    },
    get demandI() {
      return o(ol);
    },
    get gameLevel() {
      return o(ko);
    },
    get simSpeed() {
      return o(So);
    },
    get simPasses() {
      return o(To);
    },
    get simPaused() {
      return o(ci);
    },
    get speedId() {
      return o(xa);
    },
    get tileSet() {
      return o(Ea);
    },
    get optionsRevision() {
      return o(al);
    },
    bumpOptions() {
      Bt(al);
    },
    get cityTax() {
      return o(xo);
    },
    get mapRevision() {
      return o(xn);
    },
    get mapCameraRevision() {
      return o(lu);
    },
    bumpMapCameraRevision() {
      Bt(lu);
    },
    get mapView() {
      return o(cu);
    },
    setMapView(t, e, n, r) {
      C(cu, {
        x: t,
        y: e,
        w: n,
        h: r
      }, true);
    },
    get budgetRevision() {
      return o(Eo);
    },
    get evaluationRevision() {
      return o(lo);
    },
    get historyRevision() {
      return o(ll);
    },
    get messageIndex() {
      return o(cl);
    },
    get messageX() {
      return o(ul);
    },
    get messageY() {
      return o(dl);
    },
    get messagePicture() {
      return o(fl);
    },
    get messageImportant() {
      return o(hl);
    },
    get budgetModalRequested() {
      return o(ri);
    },
    get zoneStatus() {
      return o(co);
    },
    get cityPop() {
      return o(pl);
    },
    get cityScore() {
      return o(ml);
    },
    get cityTime() {
      return o(gl);
    },
    get worldWidth() {
      var _a2, _b2;
      return ((_b2 = (_a2 = o(jt)) == null ? void 0 : _a2.micropolisengine) == null ? void 0 : _b2.WORLD_W) ?? 0;
    },
    get worldHeight() {
      var _a2, _b2;
      return ((_b2 = (_a2 = o(jt)) == null ? void 0 : _a2.micropolisengine) == null ? void 0 : _b2.WORLD_H) ?? 0;
    },
    getSnapshot() {
      var _a2, _b2, _c2, _d2;
      return {
        totalFunds: o(wo),
        cityYear: o(ts),
        cityMonth: o(ns),
        cityName: o(_o),
        cityFileName: o(rl),
        demandR: o(sl),
        demandC: o(il),
        demandI: o(ol),
        gameLevel: o(ko),
        simSpeed: o(So),
        simPasses: o(To),
        simPaused: o(ci),
        cityTax: o(xo),
        mapRevision: o(xn),
        budgetRevision: o(Eo),
        evaluationRevision: o(lo),
        historyRevision: o(ll),
        messageIndex: o(cl),
        messageX: o(ul),
        messageY: o(dl),
        messagePicture: o(fl),
        messageImportant: o(hl),
        budgetModalRequested: o(ri),
        zoneStatus: o(co),
        cityPop: o(pl),
        cityScore: o(ml),
        cityTime: o(gl),
        worldWidth: ((_b2 = (_a2 = o(jt)) == null ? void 0 : _a2.micropolisengine) == null ? void 0 : _b2.WORLD_W) ?? 0,
        worldHeight: ((_d2 = (_c2 = o(jt)) == null ? void 0 : _c2.micropolisengine) == null ? void 0 : _d2.WORLD_H) ?? 0
      };
    }
  }, ys = 1e-6;
  function Ca(t, e, n) {
    return Math.max(e, Math.min(n, t));
  }
  class Wm {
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
      this.panX = Ca(e, this.panXMin, this.panXMax), this.panY = Ca(n, this.panYMin, this.panYMax);
    }
    panBy(e, n) {
      this.panTo(this.panX + e, this.panY + n);
    }
    panToKeepWorldAtScreen(e, n) {
      const r = this.effectiveZoom();
      if (Math.abs(r) < ys || Math.abs(this.tileWidth) < ys || Math.abs(this.tileHeight) < ys) return;
      const [s, a] = e, [c, u] = n, f = s - (c - this.screenWidth * this.screenAnchorX) / (r * this.tileWidth), h = a - (u - this.screenHeight * this.screenAnchorY) / (r * this.tileHeight);
      this.panTo(f, h);
    }
    zoomTo(e) {
      this.zoom = Ca(e, this.zoomMin, this.zoomMax);
    }
    zoomBy(e) {
      this.zoomTo(this.zoom * e);
    }
    screenToWorldTile(e) {
      const [n, r] = e, s = n - this.screenWidth * this.screenAnchorX, a = r - this.screenHeight * this.screenAnchorY, c = s / this.effectiveZoom(), u = a / this.effectiveZoom(), f = c / this.tileWidth + this.panX, h = u / this.tileHeight + this.panY;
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
      const [n, r] = e, s = n - this.panX, a = r - this.panY, c = this.effectiveZoom(), u = s * c * this.tileWidth + this.screenWidth * this.screenAnchorX, f = a * c * this.tileHeight + this.screenHeight * this.screenAnchorY;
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
      const n = e ?? new Float32Array(9), r = this.effectiveZoom(), s = this.tileWidth, a = this.tileHeight;
      return n[0] = r * s, n[1] = 0, n[2] = 0, n[3] = 0, n[4] = r * a, n[5] = 0, n[6] = this.screenWidth * this.screenAnchorX - this.panX * r * s, n[7] = this.screenHeight * this.screenAnchorY - this.panY * r * a, n[8] = 1, n;
    }
    screenToWorldTileMatrix(e) {
      const n = e ?? new Float32Array(9), r = this.effectiveZoom(), s = this.tileWidth, a = this.tileHeight;
      if (Math.abs(r) < ys || Math.abs(s) < ys || Math.abs(a) < ys) return n.fill(0), n[8] = 1, n;
      const c = 1 / (r * s), u = 1 / (r * a);
      return n[0] = c, n[1] = 0, n[2] = 0, n[3] = 0, n[4] = u, n[5] = 0, n[6] = this.panX - this.screenWidth * this.screenAnchorX * c, n[7] = this.panY - this.screenHeight * this.screenAnchorY * u, n[8] = 1, n;
    }
    transformWorldTileToScreen(e, n) {
      const [r, s] = e, a = this.worldTileToScreenMatrix(), c = n ?? [
        0,
        0
      ];
      return c[0] = a[0] * r + a[3] * s + a[6], c[1] = a[1] * r + a[4] * s + a[7], c;
    }
    worldTileToScreenRect(e, n, r, s) {
      const [a, c] = this.worldTileToScreen([
        e,
        n
      ]), [u, f] = this.worldTileToScreen([
        e + r,
        n + s
      ]), h = Math.min(a, u), g = Math.min(c, f);
      return {
        x: h,
        y: g,
        w: Math.abs(u - a),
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
      let n = 1 / 0, r = 1 / 0, s = -1 / 0, a = -1 / 0;
      for (const c of e) {
        const [u, f] = this.screenToWorldTile(c);
        n = Math.min(n, u), r = Math.min(r, f), s = Math.max(s, u), a = Math.max(a, f);
      }
      return {
        minX: n,
        minY: r,
        maxX: s,
        maxY: a
      };
    }
  }
  const zm = [
    "ok",
    "space",
    "bounds",
    "points",
    "_constraints",
    "_meta"
  ];
  function Hm(t) {
    return zm.includes(t);
  }
  function qm(t) {
    return t ? Object.keys(t).filter((e) => !Hm(e)) : [];
  }
  function Vm(t) {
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
  function Ym(t, e) {
    return Vm({
      ok: (t == null ? void 0 : t.ok) ?? true,
      space: (t == null ? void 0 : t.space) ?? "screen",
      bounds: t == null ? void 0 : t.bounds,
      points: t == null ? void 0 : t.points,
      _constraints: t == null ? void 0 : t._constraints,
      _meta: t == null ? void 0 : t._meta,
      ...jm(t),
      ...e
    });
  }
  function jm(t) {
    if (!t) return {};
    const e = {};
    for (const n of qm(t)) e[n] = t[n];
    return e;
  }
  function Gm(t, e) {
    let n = false;
    e.frame > t.frame && (t.frame = e.frame);
    for (const r of e.removed ?? []) r in t.values && (delete t.values[r], n = true);
    for (const [r, s] of Object.entries(e.updates ?? {})) {
      const a = t.values[r];
      (!a || JSON.stringify(a) !== JSON.stringify(s)) && (t.values[r] = s, n = true);
    }
    for (const [r, s] of Object.entries(e.propUpdates ?? {})) {
      const a = Ym(t.values[r], s), c = t.values[r];
      (!c || JSON.stringify(c) !== JSON.stringify(a)) && (t.values[r] = a, n = true);
    }
    for (const [r, s] of Object.entries(e.propRemoved ?? {})) {
      const a = t.values[r];
      if (!a) continue;
      let c = false;
      for (const u of s) u in a && (delete a[u], c = true);
      c && (n = true);
    }
    return n;
  }
  function Xm(t) {
    return {
      frame: 0,
      values: {}
    };
  }
  function Km(t, e, n) {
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
    const r = t.tileWidth ?? e, s = t.tileHeight ?? n;
    return {
      id: t.id,
      url: t.url,
      atlasX: t.atlasX ?? 0,
      atlasY: t.atlasY ?? 0,
      atlasWidth: t.atlasWidth,
      atlasHeight: t.atlasHeight,
      tileWidth: r,
      tileHeight: s,
      strideX: t.strideX ?? r,
      strideY: t.strideY ?? s,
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
  class nc {
    constructor() {
      __publicField(this, "canvas");
      __publicField(this, "context");
      __publicField(this, "mapData", new Uint16Array(1));
      __publicField(this, "mopData", new Uint16Array(1));
      __publicField(this, "mapWidth", 120);
      __publicField(this, "mapHeight", 100);
      __publicField(this, "viewport", new Wm());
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
    async initialize(e, n, r, s, a, c, u, f, h) {
      this.canvas = e, this.context = n, this.mapData = r, this.mopData = s, this.mapWidth = a, this.mapHeight = c, this.atlasTileWidth = u, this.atlasTileHeight = f, this.tileLayers = h.map((g) => Km(g, u, f)), this.tileTextureURLs = this.tileLayers.map((g) => g.url), this.panXMax = this.mapWidth, this.panYMax = this.mapHeight, this.syncViewportMapSize();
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
    setScreenSize(e, n, r, s = false) {
      this.viewport.setScreenSize(e, n), this.applyViewportScreenScale(r, s);
    }
    syncViewportScreenScale(e = false) {
      const { width: n, height: r, backingStoreScale: s } = this.cssLayoutSize();
      n <= 0 || r <= 0 || this.setScreenSize(n, r, s, e);
    }
    applyViewportScreenScale(e, n = false) {
      const r = e && e > 0 ? e : this.backingStoreScale(), s = this.viewport.zoom;
      if (s <= 0 || r <= 0) return;
      const a = this.atlasTileWidth * 4 * this.zoom / r;
      this.viewport.configure({
        tileWidth: 1,
        tileHeight: 1,
        screenZoomFactor: a / s
      }), n && this.updatePanBounds();
    }
    devicePixelsPerTile() {
      return this.atlasTileWidth * 4 * this.zoom;
    }
    worldTileToDevice(e, n) {
      var _a2, _b2;
      const r = ((_a2 = this.canvas) == null ? void 0 : _a2.width) ?? 0, s = ((_b2 = this.canvas) == null ? void 0 : _b2.height) ?? 0, a = this.atlasTileWidth * 4 * this.zoom, c = this.atlasTileHeight * 4 * this.zoom;
      return [
        r / 2 + (e - this.panX) * a,
        s / 2 + (n - this.panY) * c
      ];
    }
    worldPixelToDevice(e, n) {
      return this.worldTileToDevice(e / this.atlasTileWidth, n / this.atlasTileHeight);
    }
    updatePanBounds() {
      if (this.cssPixelsPerTile() <= 0 || this.viewport.screenWidth <= 0 || this.viewport.screenHeight <= 0) return;
      const n = 0, r = this.mapWidth, s = 0, a = this.mapHeight;
      this.viewport.configure({
        panXMin: n,
        panXMax: r,
        panYMin: s,
        panYMax: a
      }), (this.viewport.panX < n || this.viewport.panX > r || this.viewport.panY < s || this.viewport.panY > a) && this.viewport.panTo(this.viewport.panX, this.viewport.panY);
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
  class rc {
    constructor(e) {
      __publicField(this, "counts", /* @__PURE__ */ new Map());
      this.prefix = e;
    }
    report(e, n = "error") {
      const r = (this.counts.get(e) ?? 0) + 1;
      if (this.counts.set(e, r), r === 1 || Math.log10(r) % 1 === 0) {
        const s = `${this.prefix} ${e}${r > 1 ? ` (seen ${r} times)` : ""}`;
        n === "error" ? console.error(s) : console.warn(s);
      }
      return r;
    }
  }
  function sc(t, e, n) {
    console.warn(`[${t}] sprite sheet ${e} did not load; its sprites will be missing:`, n);
  }
  const Ks = 24, Jm = [
    1,
    1,
    1,
    1
  ], Ra = "", Qm = `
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
  class Zm {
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
        code: Qm
      }), s = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT, a = e.createBindGroupLayout({
        entries: [
          {
            binding: 0,
            visibility: s,
            buffer: {
              type: "uniform"
            }
          },
          {
            binding: 1,
            visibility: s,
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
            a
          ]
        }),
        vertex: {
          module: r,
          entryPoint: "vs",
          buffers: [
            {
              arrayStride: Ks * 4,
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
      }), this.upload(Ra, 1, 1, new Uint8Array([
        255,
        255,
        255,
        255
      ]));
    }
    encode(e, n, r, s, a = 0) {
      const c = s.flatMap((y) => y.quads);
      if (!c.length) return;
      this.device.queue.writeBuffer(this.screenBuffer, 0, new Float32Array([
        n,
        r,
        0,
        0
      ]));
      const u = new Float32Array(c.length * Ks), f = [];
      let h = 0;
      for (const y of c) {
        const _ = y.sheetUrl ?? Ra, x = this.sheet(_);
        if (typeof x == "string") continue;
        const m = _ !== Ra;
        let T = m ? y.srcX ?? 0 : 0, L = m ? y.srcY ?? 0 : 0, k = m ? y.srcW ?? x.width : 1, D = m ? y.srcH ?? x.height : 1;
        y.flipX && ([T, k] = [
          T + k,
          -k
        ]), y.flipY && ([L, D] = [
          L + D,
          -D
        ]);
        const M = y.color ?? Jm, I = h * Ks;
        u.set([
          y.x,
          y.y,
          y.w,
          y.h,
          T,
          L,
          k,
          D
        ], I), u.set(M, I + 8), u.set(y.color2 ?? M, I + 12), u.set([
          y.dash ?? 0,
          y.axis === "y" ? 1 : 0,
          y.origin ?? 0,
          y.offset ?? 0
        ], I + 16), u.set([
          y.opacity ?? 1,
          y.rotation ?? 0,
          y.pivotX ?? y.x + y.w / 2,
          y.pivotY ?? y.y + y.h / 2
        ], I + 20);
        const N = f[f.length - 1];
        N && N.bindGroup === x.bindGroup ? N.count++ : f.push({
          bindGroup: x.bindGroup,
          first: h,
          count: 1
        }), h++;
      }
      if (!h) return;
      const g = h * Ks * 4;
      let v = this.buffers[a] ?? null;
      (!v || v.size < g) && (v == null ? void 0 : v.destroy(), v = this.buffers[a] = this.device.createBuffer({
        size: Math.max(1024, 2 ** Math.ceil(Math.log2(g))),
        usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
      })), this.device.queue.writeBuffer(v, 0, u, 0, h * Ks), e.setPipeline(this.pipeline), e.setVertexBuffer(0, v);
      for (const y of f) e.setBindGroup(0, y.bindGroup), e.draw(6, y.count, 0, y.first);
    }
    upload(e, n, r, s) {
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
      }, s, {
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
      return n || (this.sheets.set(e, "loading"), ic(e).then(({ width: r, height: s, data: a }) => {
        var _a2;
        this.upload(e, r, s, a), (_a2 = this.onSheetLoaded) == null ? void 0 : _a2.call(this);
      }).catch((r) => {
        sc("WebGPUTileRenderer", e, r), this.sheets.set(e, "failed");
      }), "loading");
    }
  }
  async function ic(t) {
    const e = await fetch(t);
    if (!e.ok) throw new Error(`sprite sheet ${t}: ${e.status}`);
    const n = await createImageBitmap(await e.blob(), {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none"
    }), s = new OffscreenCanvas(n.width, n.height).getContext("2d");
    s.drawImage(n, 0, 0);
    const a = s.getImageData(0, 0, n.width, n.height);
    return eg(a.data), {
      width: a.width,
      height: a.height,
      data: a.data
    };
  }
  function eg(t) {
    for (let s = 3; s < t.length; s += 4) if (t[s] < 255) return;
    const [e, n, r] = [
      t[0],
      t[1],
      t[2]
    ];
    for (let s = 0; s < t.length; s += 4) t[s] === e && t[s + 1] === n && t[s + 2] === r && (t[s + 3] = 0);
  }
  function uo(t) {
    return `rgba(${Math.round(t[0] * 255)},${Math.round(t[1] * 255)},${Math.round(t[2] * 255)},${t[3]})`;
  }
  function tg(t) {
    return !t || t[0] >= 1 && t[1] >= 1 && t[2] >= 1;
  }
  class ng {
    constructor() {
      __publicField(this, "sheets", /* @__PURE__ */ new Map());
      __publicField(this, "scratch", null);
      __publicField(this, "onSheetLoaded", null);
    }
    drawQuads(e, n) {
      for (const r of n) {
        const s = r.opacity ?? 1;
        if (s <= 0) continue;
        e.save();
        const a = r.rotation ?? 0;
        if (a) {
          const c = r.pivotX ?? r.x + r.w / 2, u = r.pivotY ?? r.y + r.h / 2;
          e.translate(c, u), e.rotate(a), e.translate(-c, -u);
        }
        e.globalAlpha = s, r.sheetUrl ? this.drawSheetQuad(e, r) : r.dash && r.color2 ? this.drawDashedQuad(e, r) : (e.fillStyle = uo(r.color ?? [
          1,
          1,
          1,
          1
        ]), e.fillRect(r.x, r.y, r.w, r.h)), e.restore();
      }
    }
    drawFrames(e, n, r) {
      for (const s of n) sg(e, s, r);
    }
    drawSheetQuad(e, n) {
      const r = this.sheet(n.sheetUrl);
      if (typeof r == "string") return;
      const s = n.srcX ?? 0, a = n.srcY ?? 0, c = n.srcW ?? r.width, u = n.srcH ?? r.height;
      let f = r, h = s, g = a;
      const v = n.color;
      if (!tg(v)) {
        const y = this.scratch ?? (this.scratch = document.createElement("canvas"));
        (y.width < c || y.height < u) && (y.width = Math.max(y.width, c), y.height = Math.max(y.height, u));
        const _ = y.getContext("2d");
        _.globalCompositeOperation = "copy", _.drawImage(r, s, a, c, u, 0, 0, c, u), _.globalCompositeOperation = "multiply", _.fillStyle = uo([
          v[0],
          v[1],
          v[2],
          1
        ]), _.fillRect(0, 0, c, u), _.globalCompositeOperation = "destination-in", _.drawImage(r, s, a, c, u, 0, 0, c, u), _.globalCompositeOperation = "source-over", f = y, h = 0, g = 0;
      }
      v && v[3] < 1 && (e.globalAlpha *= v[3]), e.imageSmoothingEnabled = false, e.translate(n.x + (n.flipX ? n.w : 0), n.y + (n.flipY ? n.h : 0)), e.scale(n.flipX ? -1 : 1, n.flipY ? -1 : 1), e.drawImage(f, h, g, c, u, 0, 0, n.w, n.h);
    }
    drawDashedQuad(e, n) {
      const r = n.axis === "y", s = r ? n.y : n.x, a = r ? n.h : n.w, c = n.dash, u = n.origin ?? 0, f = n.offset ?? 0, h = (g) => {
        const v = Math.floor((s + g + 0.5 - u + f) / c);
        return v - 2 * Math.floor(v / 2) > 0.5 ? n.color2 : n.color ?? [
          1,
          1,
          1,
          1
        ];
      };
      rg(Math.ceil(a), h, (g, v, y) => {
        e.fillStyle = uo(y), r ? e.fillRect(n.x, n.y + g, n.w, v) : e.fillRect(n.x + g, n.y, v, n.h);
      });
    }
    sheet(e) {
      const n = this.sheets.get(e);
      return n || (this.sheets.set(e, "loading"), ic(e).then(({ width: r, height: s, data: a }) => {
        var _a2;
        const c = document.createElement("canvas");
        c.width = r, c.height = s, c.getContext("2d").putImageData(new ImageData(a, r, s), 0, 0), this.sheets.set(e, c), (_a2 = this.onSheetLoaded) == null ? void 0 : _a2.call(this);
      }).catch((r) => {
        sc("CanvasTileRenderer", e, r), this.sheets.set(e, "failed");
      }), "loading");
    }
  }
  function rg(t, e, n) {
    let r = 0;
    for (; r < t; ) {
      const s = e(r);
      let a = r + 1;
      for (; a < t && e(a) === s; ) a++;
      n(r, a - r, s), r = a;
    }
  }
  function sg(t, e, n) {
    const { l: r, t: s, r: a, b: c } = e, u = e.inner, f = e.code, h = e.outer, g = u + f + h;
    if (g <= 0) return;
    const v = u + f, y = r - v, _ = s - v, x = a + v, m = c + v, T = x - y, L = m - _, k = (e.march ?? 0) * n, D = (B, z) => {
      const pe = B + 0.5, be = z + 0.5, ke = Math.floor(Math.max(r - pe, pe - a, s - be, be - c));
      if (ke < 0 || ke >= g) return null;
      const te = be < s, me = be > c, ie = !te && !me && pe < r, Z = te || ie;
      if (ke < u) return Z ? e.innerTL : e.innerBR;
      if (ke < v) {
        if (e.dash <= 0) return e.code1;
        let _e2;
        te ? _e2 = pe - y : !ie && !me ? _e2 = T + (be - _) : me ? _e2 = T + L + (x - pe) : _e2 = 2 * T + L + (m - be);
        const G = Math.floor((_e2 - k) / e.dash);
        return G - 2 * Math.floor(G / 2) > 0.5 ? e.code2 : e.code1;
      }
      return Z ? e.outerTL : e.outerBR;
    }, M = (B, z, pe, be, ke) => {
      !be || be[3] <= 0 || (t.fillStyle = uo(be), ke ? t.fillRect(B, z, 1, pe) : t.fillRect(B, z, pe, 1));
    }, I = (B) => {
      const z = r - g;
      let pe = 0;
      const be = a - r + 2 * g;
      for (; pe < be; ) {
        const ke = D(z + pe, B);
        let te = pe + 1;
        for (; te < be && D(z + te, B) === ke; ) te++;
        M(z + pe, B, te - pe, ke, false), pe = te;
      }
    };
    for (let B = s - g; B < s; B++) I(B);
    for (let B = c; B < c + g; B++) I(B);
    const N = (B) => {
      let z = 0;
      const pe = c - s;
      for (; z < pe; ) {
        const be = D(B, s + z);
        let ke = z + 1;
        for (; ke < pe && D(B, s + ke) === be; ) ke++;
        M(B, s + z, ke - z, be, true), z = ke;
      }
    };
    for (let B = r - g; B < r; B++) N(B);
    for (let B = a; B < a + g; B++) N(B);
  }
  function oc() {
    return {
      sprites: [],
      extra: [],
      tileCursors: [],
      pointers: [],
      cursorScale: "auto",
      cursorSteps: gm,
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
  const ig = 0.6;
  function Vo(t, e) {
    return t.cursorScale !== "auto" ? Math.max(1, Math.round(t.cursorScale)) : bm(e.devicePixelsPerTile(), t.cursorSteps);
  }
  function ac(t) {
    return t.show.tileCursors && t.tileCursors.some((e) => !!e.march || !!e.throb);
  }
  function lc(t, e, n) {
    if (!t.show.tileCursors) return [];
    const r = ou[t.palette] ?? ou.x11, s = Vo(t, e), a = t.cursorStyle, c = 0.5 - 0.5 * Math.cos(2 * Math.PI * n / ig);
    return t.tileCursors.map((u) => {
      const [f, h] = e.worldTileToDevice(u.tileX, u.tileY), [g, v] = e.worldTileToDevice(u.tileX + u.tilesW, u.tileY + u.tilesH), y = s + Math.round((u.throb ?? 0) * s * c), _ = vm(u, r, a.look ?? "bevel");
      return {
        l: Vi(f),
        t: Vi(h),
        r: Vi(g),
        b: Vi(v),
        inner: (a.inner ?? 1) * y,
        code: (a.color ?? 1) * y,
        outer: (a.outer ?? 1) * y,
        dash: _.dashed ? (a.dash ?? 4) * s : 0,
        march: (u.march ?? 0) * s,
        ..._
      };
    });
  }
  function cc(t, e) {
    if (!t.show.pointers) return [];
    const n = t.pointerScale === "auto" ? Math.max(1, Math.round(e.backingStoreScale())) : t.pointerScale;
    return t.pointers.flatMap((r) => ym(r, n));
  }
  class Id extends nc {
    constructor() {
      super();
      __publicField(this, "atlases", []);
      __publicField(this, "overlayCanvas", new ng());
      __publicField(this, "drawnTiles", null);
      __publicField(this, "drawnKey", "");
      __publicField(this, "drawnAtlas", null);
      __publicField(this, "drawnMap", null);
      __publicField(this, "drawnMop", null);
      __publicField(this, "overlays", oc());
      __publicField(this, "onNeedsRender", null);
      this.overlayCanvas.onSheetLoaded = () => {
        var _a2;
        return (_a2 = this.onNeedsRender) == null ? void 0 : _a2.call(this);
      };
    }
    cursorUnit() {
      return Vo(this.overlays, this);
    }
    animating() {
      return ac(this.overlays);
    }
    async initialize(e, n, r, s, a, c, u, f, h) {
      await super.initialize(e, n, r, s, a, c, u, f, h), this.context = n, this.zoom = 1, this.atlases = await Promise.all(this.tileLayers.map((g) => g.url ? og(g) : null));
    }
    render() {
      var _a2;
      if (!this.canvas || !this.context) throw new Error("CanvasTileRenderer requires an initialized canvas and 2D context.");
      const e = this.atlases[this.tileLayer] ?? this.atlases.find((s) => s !== null);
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
      ].join(","), r = !du(this.drawnMap, this.mapData) || !du(this.drawnMop, this.mopData);
      if (!this.drawnTiles || n !== this.drawnKey || e !== this.drawnAtlas || r) {
        const s = wm({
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
        const a = _m(s, this.mapData, e, this.mopData), c = new Uint8ClampedArray(a.data), u = this.drawnTiles ?? (this.drawnTiles = document.createElement("canvas"));
        u.width = a.width, u.height = a.height, u.getContext("2d").putImageData(new ImageData(c, a.width, a.height), 0, 0), this.drawnKey = n, this.drawnAtlas = e, this.drawnMap = fu(this.drawnMap, this.mapData), this.drawnMop = fu(this.drawnMop, this.mopData);
      }
      this.context.save(), this.context.globalCompositeOperation = "copy", this.context.imageSmoothingEnabled = false, this.context.drawImage(this.drawnTiles, 0, 0), this.context.restore(), this.drawOverlays(this.context);
    }
    drawOverlays(e) {
      const n = this.overlays;
      e.save(), e.imageSmoothingEnabled = false, e.globalCompositeOperation = "source-over", this.overlayCanvas.drawQuads(e, [
        ...n.show.sprites ? n.sprites : [],
        ...n.extra.flatMap((s) => s.quads)
      ]);
      const r = performance.now() / 1e3;
      this.overlayCanvas.drawFrames(e, lc(n, this, r), r), this.overlayCanvas.drawQuads(e, cc(n, this)), e.restore();
    }
  }
  function du(t, e) {
    if (!t || !e || t.length !== e.length) return false;
    for (let n = 0; n < t.length; n++) if (t[n] !== e[n]) return false;
    return true;
  }
  function fu(t, e) {
    return e ? ((!t || t.length !== e.length) && (t = new Uint16Array(e.length)), t.set(e), t) : null;
  }
  async function og(t) {
    const e = await ag(t.url), n = document.createElement("canvas");
    n.width = e.width, n.height = e.height;
    const r = n.getContext("2d");
    if (!r) throw new Error("Could not create temporary 2D context for tile atlas.");
    r.drawImage(e, 0, 0);
    const s = r.getImageData(0, 0, e.width, e.height);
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
      data: s.data
    };
  }
  function ag(t) {
    return new Promise((e, n) => {
      const r = new Image();
      r.crossOrigin = "anonymous", r.onload = () => e(r), r.onerror = () => n(new Error(`Failed to load tile atlas: ${t}`)), r.src = t;
    });
  }
  const lg = `
vec2 hash2(uvec3 seed) {
	uvec3 v = seed * 1664525u + 1013904223u;
	v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
	v ^= v >> uvec3(16u);
	v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
	return vec2(v.xy) / 4294967296.0;
}`, cg = `#version 300 es
precision highp float;
uniform vec4 u_screen;
uniform vec4 u_map;
uniform vec4 u_params;
out vec2 v_screenTile;
void main() {
	vec2 positions[6] = vec2[6](
		vec2(-1.0,  1.0), vec2( 1.0,  1.0), vec2(-1.0, -1.0),
		vec2( 1.0,  1.0), vec2(-1.0, -1.0), vec2( 1.0, -1.0));
	vec2 position = positions[gl_VertexID];
	float px = u_screen.z * u_map.z;
	float py = u_screen.w * u_map.w;
	float z = u_params.x;
	float worldX = (px + (position.x * u_screen.x * 0.5 / z)) / u_map.z;
	float worldY = (py - (position.y * u_screen.y * 0.5 / z)) / u_map.w;
	gl_Position = vec4(position, 0.0, 1.0);
	v_screenTile = vec2(worldX, worldY);
}`, ug = `#version 300 es
precision highp float;
precision highp int;
precision highp usampler2D;
uniform vec4 u_screen;
uniform vec4 u_map;
uniform vec4 u_atlas;
uniform vec4 u_sets;
uniform vec4 u_atlasRect;
uniform vec4 u_policy;
uniform vec4 u_params;
uniform usampler2D u_mapTexture;
uniform usampler2D u_mopTexture;
uniform sampler2D u_tiles;
in vec2 v_screenTile;
out vec4 outColor;
${lg}
void main() {
	// As the WebGPU renderer's shader: see its comments.
	float footprint = 1.0 / (u_params.x * u_map.z);
	float texelsPerPixel = footprint * u_atlas.x;
	float ditherAmount = u_params.z * footprint * smoothstep(0.75, 1.5, texelsPerPixel);
	vec2 pixel = vec2(gl_FragCoord.x, u_screen.y - gl_FragCoord.y);
	uvec3 seed = uvec3(uvec2(pixel), uint(u_params.w));
	vec2 screenTile = v_screenTile + (hash2(seed) - vec2(0.5)) * ditherAmount;
	vec2 tileCoord = floor(screenTile);
	bool outside = tileCoord.x < 0.0 || tileCoord.y < 0.0 || tileCoord.x >= u_map.x || tileCoord.y >= u_map.y;
	ivec2 mapCoord = ivec2(clamp(int(tileCoord.y), 0, int(u_map.y) - 1), clamp(int(tileCoord.x), 0, int(u_map.x) - 1));
	int cellValue = outside ? 0 : int(texelFetch(u_mapTexture, mapCoord, 0).x);
	int mopValue = outside ? 0 : int(texelFetch(u_mopTexture, mapCoord, 0).x);
	int tileSet = mopValue & 0xff;
	int tilesPerRow = int(u_sets.x);
	int tilesPerSet = int(u_sets.y);
	int rowsPerSet = int(u_sets.z);
	int setsPerTexture = int(u_sets.w);
	int tileCount = int(u_policy.x);
	bool wrapTiles = u_policy.y > 0.5;
	int rawTileValue = ((cellValue & 0x03ff) + int(u_params.y) + (10 * tilesPerSet)) % tilesPerSet;
	int mapTileValue = wrapTiles ? rawTileValue % tileCount : clamp(rawTileValue, 0, tileCount - 1);
	int tileValue = outside ? 0 : mapTileValue;
	int tileCol = tileValue % tilesPerRow;
	int tileRow = (tileValue / tilesPerRow) + ((tileSet % setsPerTexture) * rowsPerSet);
	vec2 positionInTile = outside ? vec2(0.5) : fract(screenTile);
	vec2 tilePixel = u_atlasRect.xy + vec2(float(tileCol), float(tileRow)) * u_atlas.zw + positionInTile * u_atlas.xy;
	vec2 tileUv = tilePixel / vec2(textureSize(u_tiles, 0));
	outColor = textureLod(u_tiles, tileUv, 0.0);
}`, dg = `#version 300 es
precision highp float;
uniform vec4 u_size;
uniform sampler2D u_sheet;
layout(location = 0) in vec4 a_dest;
layout(location = 1) in vec4 a_src;
layout(location = 2) in vec4 a_color;
layout(location = 3) in vec4 a_color2;
layout(location = 4) in vec4 a_dash;
layout(location = 5) in vec4 a_xform;
out vec2 v_uv;
out vec2 v_local;
out vec4 v_color;
out vec4 v_color2;
out vec4 v_dash;
out float v_opacity;
void main() {
	vec2 corners[6] = vec2[6](
		vec2(0.0, 0.0), vec2(1.0, 0.0), vec2(0.0, 1.0),
		vec2(1.0, 0.0), vec2(1.0, 1.0), vec2(0.0, 1.0));
	vec2 c = corners[gl_VertexID];
	vec2 local = a_dest.xy + c * a_dest.zw;
	vec2 d = local - a_xform.zw;
	float cs = cos(a_xform.y);
	float sn = sin(a_xform.y);
	vec2 p = a_xform.zw + vec2(d.x * cs - d.y * sn, d.x * sn + d.y * cs);
	gl_Position = vec4(p.x / u_size.x * 2.0 - 1.0, 1.0 - p.y / u_size.y * 2.0, 0.0, 1.0);
	v_uv = (a_src.xy + c * a_src.zw) / vec2(textureSize(u_sheet, 0));
	v_local = local;
	v_color = a_color;
	v_color2 = a_color2;
	v_dash = a_dash;
	v_opacity = a_xform.x;
}`, fg = `#version 300 es
precision highp float;
uniform sampler2D u_sheet;
in vec2 v_uv;
in vec2 v_local;
in vec4 v_color;
in vec4 v_color2;
in vec4 v_dash;
in float v_opacity;
out vec4 outColor;
void main() {
	vec4 c = v_color;
	if (v_dash.x > 0.0) {
		float along = v_dash.y > 0.5 ? v_local.y : v_local.x;
		float k = floor((along - v_dash.z + v_dash.w) / v_dash.x);
		if (k - 2.0 * floor(k / 2.0) > 0.5) { c = v_color2; }
	}
	vec4 t = textureLod(u_sheet, v_uv, 0.0) * c;
	float a = t.a * v_opacity;
	outColor = vec4(t.rgb * a, a);
}`, hg = `#version 300 es
precision highp float;
uniform vec4 u_size;
layout(location = 0) in vec4 a_box;
layout(location = 1) in vec4 a_widths;
layout(location = 2) in vec4 a_innerTL;
layout(location = 3) in vec4 a_innerBR;
layout(location = 4) in vec4 a_code1;
layout(location = 5) in vec4 a_code2;
layout(location = 6) in vec4 a_outerTL;
layout(location = 7) in vec4 a_outerBR;
layout(location = 8) in vec4 a_params;
flat out vec4 v_box;
flat out vec4 v_widths;
flat out vec4 v_innerTL;
flat out vec4 v_innerBR;
flat out vec4 v_code1;
flat out vec4 v_code2;
flat out vec4 v_outerTL;
flat out vec4 v_outerBR;
flat out vec4 v_params;
void main() {
	vec2 corners[6] = vec2[6](
		vec2(0.0, 0.0), vec2(1.0, 0.0), vec2(0.0, 1.0),
		vec2(1.0, 0.0), vec2(1.0, 1.0), vec2(0.0, 1.0));
	float w = a_widths.x + a_widths.y + a_widths.z;
	vec2 p = mix(a_box.xy - vec2(w), a_box.zw + vec2(w), corners[gl_VertexID]);
	gl_Position = vec4(p.x / u_size.x * 2.0 - 1.0, 1.0 - p.y / u_size.y * 2.0, 0.0, 1.0);
	v_box = a_box; v_widths = a_widths;
	v_innerTL = a_innerTL; v_innerBR = a_innerBR;
	v_code1 = a_code1; v_code2 = a_code2;
	v_outerTL = a_outerTL; v_outerBR = a_outerBR;
	v_params = a_params;
}`, pg = `#version 300 es
precision highp float;
uniform vec4 u_size;
flat in vec4 v_box;
flat in vec4 v_widths;
flat in vec4 v_innerTL;
flat in vec4 v_innerBR;
flat in vec4 v_code1;
flat in vec4 v_code2;
flat in vec4 v_outerTL;
flat in vec4 v_outerBR;
flat in vec4 v_params;
out vec4 outColor;
void main() {
	// As frameGpu.ts's shader: pixel centres from the top left.
	vec2 p = vec2(gl_FragCoord.x, u_size.y - gl_FragCoord.y);
	float l = v_box.x; float t = v_box.y; float r = v_box.z; float b = v_box.w;
	float d = floor(max(max(l - p.x, p.x - r), max(t - p.y, p.y - b)));
	float wi = v_widths.x; float wc = v_widths.y; float wo = v_widths.z;
	if (d < 0.0 || d >= wi + wc + wo) { discard; }
	bool top = p.y < t;
	bool bottom = p.y > b;
	bool left = !top && !bottom && p.x < l;
	bool topLeft = top || left;
	vec4 c;
	if (d < wi) {
		c = topLeft ? v_innerTL : v_innerBR;
	} else if (d < wi + wc) {
		c = v_code1;
		float dash = v_widths.w;
		if (dash > 0.0) {
			float o = wi + wc;
			float L = l - o; float T = t - o; float R = r + o; float B = b + o;
			float W = R - L; float H = B - T;
			float s;
			if (top) { s = p.x - L; }
			else if (!left && !bottom) { s = W + (p.y - T); }
			else if (bottom) { s = W + H + (R - p.x); }
			else { s = 2.0 * W + H + (B - p.y); }
			float k = floor((s - v_params.x * u_size.z) / dash);
			if (k - 2.0 * floor(k / 2.0) > 0.5) { c = v_code2; }
		}
	} else {
		c = topLeft ? v_outerTL : v_outerBR;
	}
	outColor = vec4(c.rgb * c.a, c.a);
}`, Js = 24, ji = 36, mg = [
    1,
    1,
    1,
    1
  ], La = "";
  function gg(t, e, n) {
    const r = t.atlasWidth ?? e - t.atlasX, s = t.atlasHeight ?? n - t.atlasY, a = Math.max(1, Math.floor(r / t.strideX)), c = Math.max(1, Math.floor(s / t.strideY)), u = a * c, f = t.tileCount ?? u, h = t.tilesPerSet ?? f, g = t.rowsPerSet ?? Math.max(1, Math.ceil(h / a)), v = Math.max(1, Math.floor(s / (g * t.strideY)));
    return {
      tilesPerRow: a,
      tilesPerSet: h,
      rowsPerSet: g,
      setsPerTexture: v,
      tileCount: f
    };
  }
  const vg = {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    premultipliedAlpha: true,
    preserveDrawingBuffer: false,
    powerPreference: "high-performance"
  };
  class _l extends nc {
    constructor() {
      super(...arguments);
      __publicField(this, "dither", true);
      __publicField(this, "ditherFrame", 0);
      __publicField(this, "overlays", oc());
      __publicField(this, "onNeedsRender", null);
      __publicField(this, "gl", null);
      __publicField(this, "tileProgram", null);
      __publicField(this, "quadProgram", null);
      __publicField(this, "frameProgram", null);
      __publicField(this, "vao", null);
      __publicField(this, "quadVao", null);
      __publicField(this, "frameVao", null);
      __publicField(this, "quadBuffer", null);
      __publicField(this, "frameBuffer", null);
      __publicField(this, "mapTexture", null);
      __publicField(this, "mopTexture", null);
      __publicField(this, "tileLayersGl", []);
      __publicField(this, "sheets", /* @__PURE__ */ new Map());
      __publicField(this, "tileImages", []);
      __publicField(this, "lost", false);
      __publicField(this, "failure", null);
      __publicField(this, "onFailure", null);
      __publicField(this, "errors", new rc("[WebGLTileRenderer]"));
      __publicField(this, "destroyed", false);
      __publicField(this, "framesSinceErrorCheck", 0);
      __publicField(this, "lostTimer", null);
    }
    fail(e) {
      var _a2;
      this.failure !== null || this.destroyed || (this.failure = e, console.error(`[WebGLTileRenderer] giving up: ${e}`), (_a2 = this.onFailure) == null ? void 0 : _a2.call(this, e));
    }
    destroy() {
      var _a2, _b2;
      this.destroyed = true, this.lostTimer && clearTimeout(this.lostTimer), (_b2 = (_a2 = this.gl) == null ? void 0 : _a2.getExtension("WEBGL_lose_context")) == null ? void 0 : _b2.loseContext();
    }
    async initialize(e, n, r, s, a, c, u, f, h) {
      await super.initialize(e, n, r, s, a, c, u, f, h), this.context = n, this.gl = n, this.zoom = 1, this.tileImages = await Promise.all(this.tileLayers.map((g) => g.url ? yg(g.url) : null)), this.createResources(), e.addEventListener("webglcontextlost", (g) => {
        g.preventDefault(), this.lost = true, !this.destroyed && (console.warn("[WebGLTileRenderer] WebGL context lost; waiting for the browser to give it back"), this.lostTimer = setTimeout(() => this.fail("WebGL context lost and not restored within 5 seconds"), 5e3));
      }), e.addEventListener("webglcontextrestored", () => {
        var _a2;
        if (this.lostTimer && clearTimeout(this.lostTimer), this.lostTimer = null, !this.destroyed) {
          console.warn("[WebGLTileRenderer] WebGL context restored; making its textures and shaders again");
          try {
            this.lost = false, this.sheets = /* @__PURE__ */ new Map(), this.createResources(), (_a2 = this.onNeedsRender) == null ? void 0 : _a2.call(this);
          } catch (g) {
            this.fail(`could not start again after the context came back: ${g instanceof Error ? g.message : String(g)}`);
          }
        }
      });
    }
    cursorUnit() {
      return Vo(this.overlays, this);
    }
    animating() {
      return ac(this.overlays);
    }
    render() {
      const e = this.gl;
      if (!e || !this.canvas || !this.tileProgram || !this.mapTexture || !this.mopTexture) throw new Error("WebGLTileRenderer is not initialized.");
      if (this.lost || this.destroyed || this.failure !== null || e.isContextLost()) return;
      const n = this.tileLayersGl[this.tileLayer] ?? this.tileLayersGl.find((v) => v !== null);
      if (!n) throw new Error("WebGLTileRenderer requires at least one tile texture.");
      this.syncViewportScreenScale(false);
      const r = this.canvas.width, s = this.canvas.height;
      e.viewport(0, 0, r, s), e.disable(e.BLEND), e.clearColor(0, 0, 0, 1), e.clear(e.COLOR_BUFFER_BIT), this.uploadMap(this.mapTexture, this.mapData), this.uploadMap(this.mopTexture, this.mopData);
      const a = this.tileProgram;
      e.useProgram(a.program);
      const c = n.layer.sampling === "linear";
      e.activeTexture(e.TEXTURE0), e.bindTexture(e.TEXTURE_2D, this.mapTexture), e.activeTexture(e.TEXTURE1), e.bindTexture(e.TEXTURE_2D, this.mopTexture), e.activeTexture(e.TEXTURE2), e.bindTexture(e.TEXTURE_2D, n.texture), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, c ? e.LINEAR : e.NEAREST), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MAG_FILTER, c ? e.LINEAR : e.NEAREST), e.uniform1i(a.uniforms.u_mapTexture, 0), e.uniform1i(a.uniforms.u_mopTexture, 1), e.uniform1i(a.uniforms.u_tiles, 2);
      const u = n.layer, f = n.info;
      e.uniform4f(a.uniforms.u_screen, r, s, this.panX, this.panY), e.uniform4f(a.uniforms.u_map, this.mapWidth, this.mapHeight, this.tileWidth, this.tileHeight), e.uniform4f(a.uniforms.u_atlas, u.tileWidth, u.tileHeight, u.strideX, u.strideY), e.uniform4f(a.uniforms.u_sets, f.tilesPerRow, f.tilesPerSet, f.rowsPerSet, f.setsPerTexture), e.uniform4f(a.uniforms.u_atlasRect, u.atlasX, u.atlasY, u.atlasWidth ?? n.width - u.atlasX, u.atlasHeight ?? n.height - u.atlasY), e.uniform4f(a.uniforms.u_policy, f.tileCount, u.wrap === "repeat" ? 1 : 0, u.opacity, 0), this.ditherFrame = (this.ditherFrame + 1) % 65536, e.uniform4f(a.uniforms.u_params, 4 * this.zoom, this.tileRotate, this.dither ? 1 : 0, this.ditherFrame), e.bindVertexArray(this.vao), e.drawArrays(e.TRIANGLES, 0, 6), e.enable(e.BLEND), e.blendFunc(e.ONE, e.ONE_MINUS_SRC_ALPHA);
      const h = this.overlays;
      this.drawQuads([
        ...h.show.sprites ? h.sprites : [],
        ...h.extra.flatMap((v) => v.quads)
      ], r, s);
      const g = performance.now() / 1e3;
      if (this.drawFrames(lc(h, this, g), r, s, g), this.drawQuads(cc(h, this), r, s), e.bindVertexArray(null), ++this.framesSinceErrorCheck >= 120) {
        this.framesSinceErrorCheck = 0;
        for (let v = e.getError(), y = 0; v !== e.NO_ERROR && y < 8 && v !== e.CONTEXT_LOST_WEBGL; v = e.getError(), y++) this.errors.report(`WebGL error 0x${v.toString(16)} while drawing`);
      }
    }
    createResources() {
      const e = this.gl;
      e.pixelStorei(e.UNPACK_ALIGNMENT, 1), e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false), e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL, false), e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL, e.NONE), this.tileProgram = Ia(e, cg, ug), this.quadProgram = Ia(e, dg, fg), this.frameProgram = Ia(e, hg, pg), this.vao = e.createVertexArray(), [this.quadVao, this.quadBuffer] = pu(e, Js / 4), [this.frameVao, this.frameBuffer] = pu(e, ji / 4), this.mapTexture = this.createMapTexture(), this.mopTexture = this.createMapTexture(), this.tileLayersGl = this.tileLayers.map((n, r) => {
        const s = this.tileImages[r];
        return s ? {
          layer: n,
          texture: Oa(e, s),
          width: s.width,
          height: s.height,
          info: gg(n, s.width, s.height)
        } : null;
      }), this.sheets.set(La, {
        texture: Oa(e, new Uint8Array([
          255,
          255,
          255,
          255
        ]), 1, 1),
        width: 1,
        height: 1
      });
    }
    createMapTexture() {
      const e = this.gl, n = e.createTexture();
      return e.bindTexture(e.TEXTURE_2D, n), e.texStorage2D(e.TEXTURE_2D, 1, e.R16UI, this.mapHeight, this.mapWidth), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, e.NEAREST), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MAG_FILTER, e.NEAREST), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE), n;
    }
    uploadMap(e, n) {
      const r = this.gl;
      r.bindTexture(r.TEXTURE_2D, e), r.texSubImage2D(r.TEXTURE_2D, 0, 0, 0, this.mapHeight, this.mapWidth, r.RED_INTEGER, r.UNSIGNED_SHORT, n);
    }
    drawQuads(e, n, r) {
      if (!e.length) return;
      const s = this.gl, a = this.quadProgram, c = new Float32Array(e.length * Js), u = [];
      let f = 0;
      for (const h of e) {
        const g = h.sheetUrl ?? La, v = this.sheet(g);
        if (typeof v == "string") continue;
        const y = g !== La;
        let _ = y ? h.srcX ?? 0 : 0, x = y ? h.srcY ?? 0 : 0, m = y ? h.srcW ?? v.width : 1, T = y ? h.srcH ?? v.height : 1;
        h.flipX && ([_, m] = [
          _ + m,
          -m
        ]), h.flipY && ([x, T] = [
          x + T,
          -T
        ]);
        const L = h.color ?? mg, k = f * Js;
        c.set([
          h.x,
          h.y,
          h.w,
          h.h,
          _,
          x,
          m,
          T
        ], k), c.set(L, k + 8), c.set(h.color2 ?? L, k + 12), c.set([
          h.dash ?? 0,
          h.axis === "y" ? 1 : 0,
          h.origin ?? 0,
          h.offset ?? 0
        ], k + 16), c.set([
          h.opacity ?? 1,
          h.rotation ?? 0,
          h.pivotX ?? h.x + h.w / 2,
          h.pivotY ?? h.y + h.h / 2
        ], k + 20);
        const D = u[u.length - 1];
        D && D.texture === v.texture ? D.count++ : u.push({
          texture: v.texture,
          first: f,
          count: 1
        }), f++;
      }
      if (f) {
        s.useProgram(a.program), s.uniform4f(a.uniforms.u_size, n, r, 0, 0), s.uniform1i(a.uniforms.u_sheet, 0), s.bindVertexArray(this.quadVao), s.bindBuffer(s.ARRAY_BUFFER, this.quadBuffer), s.bufferData(s.ARRAY_BUFFER, c.subarray(0, f * Js), s.STREAM_DRAW), s.activeTexture(s.TEXTURE0);
        for (const h of u) s.bindTexture(s.TEXTURE_2D, h.texture), mu(s, Js / 4, h.first), s.drawArraysInstanced(s.TRIANGLES, 0, 6, h.count);
      }
    }
    drawFrames(e, n, r, s) {
      if (!e.length) return;
      const a = this.gl, c = this.frameProgram, u = new Float32Array(e.length * ji);
      e.forEach((f, h) => {
        const g = h * ji;
        u.set([
          f.l,
          f.t,
          f.r,
          f.b,
          f.inner,
          f.code,
          f.outer,
          f.dash
        ], g), u.set(f.innerTL, g + 8), u.set(f.innerBR, g + 12), u.set(f.code1, g + 16), u.set(f.code2, g + 20), u.set(f.outerTL, g + 24), u.set(f.outerBR, g + 28), u.set([
          f.march ?? 0,
          0,
          0,
          0
        ], g + 32);
      }), a.useProgram(c.program), a.uniform4f(c.uniforms.u_size, n, r, s, 0), a.bindVertexArray(this.frameVao), a.bindBuffer(a.ARRAY_BUFFER, this.frameBuffer), a.bufferData(a.ARRAY_BUFFER, u, a.STREAM_DRAW), mu(a, ji / 4, 0), a.drawArraysInstanced(a.TRIANGLES, 0, 6, e.length);
    }
    sheet(e) {
      const n = this.sheets.get(e);
      return n || (this.sheets.set(e, "loading"), ic(e).then(({ width: r, height: s, data: a }) => {
        var _a2;
        !this.gl || this.gl.isContextLost() || (this.sheets.set(e, {
          texture: Oa(this.gl, new Uint8Array(a.buffer, a.byteOffset, a.byteLength), r, s),
          width: r,
          height: s
        }), (_a2 = this.onNeedsRender) == null ? void 0 : _a2.call(this));
      }).catch((r) => {
        sc("WebGLTileRenderer", e, r), this.sheets.set(e, "failed");
      }), "loading");
    }
  }
  function hu(t, e, n) {
    const r = t.createShader(e);
    if (t.shaderSource(r, n), t.compileShader(r), !t.getShaderParameter(r, t.COMPILE_STATUS) && !t.isContextLost()) throw new Error(`WebGLTileRenderer: shader: ${t.getShaderInfoLog(r)}`);
    return r;
  }
  function Ia(t, e, n) {
    const r = t.createProgram();
    if (t.attachShader(r, hu(t, t.VERTEX_SHADER, e)), t.attachShader(r, hu(t, t.FRAGMENT_SHADER, n)), t.linkProgram(r), !t.getProgramParameter(r, t.LINK_STATUS) && !t.isContextLost()) throw new Error(`WebGLTileRenderer: program: ${t.getProgramInfoLog(r)}`);
    const s = {}, a = t.getProgramParameter(r, t.ACTIVE_UNIFORMS);
    for (let c = 0; c < a; c++) {
      const u = t.getActiveUniform(r, c).name;
      s[u] = t.getUniformLocation(r, u);
    }
    return {
      program: r,
      uniforms: s
    };
  }
  function pu(t, e) {
    const n = t.createVertexArray(), r = t.createBuffer();
    t.bindVertexArray(n), t.bindBuffer(t.ARRAY_BUFFER, r);
    for (let s = 0; s < e; s++) t.enableVertexAttribArray(s), t.vertexAttribPointer(s, 4, t.FLOAT, false, e * 16, s * 16), t.vertexAttribDivisor(s, 1);
    return t.bindVertexArray(null), [
      n,
      r
    ];
  }
  function mu(t, e, n) {
    const r = e * 16;
    for (let s = 0; s < e; s++) t.vertexAttribPointer(s, 4, t.FLOAT, false, r, n * r + s * 16);
  }
  function Oa(t, e, n, r) {
    const s = t.createTexture();
    return t.bindTexture(t.TEXTURE_2D, s), e instanceof Uint8Array ? t.texImage2D(t.TEXTURE_2D, 0, t.RGBA8, n, r, 0, t.RGBA, t.UNSIGNED_BYTE, e) : t.texImage2D(t.TEXTURE_2D, 0, t.RGBA8, t.RGBA, t.UNSIGNED_BYTE, e), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MIN_FILTER, t.NEAREST), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MAG_FILTER, t.NEAREST), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_S, t.CLAMP_TO_EDGE), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_T, t.CLAMP_TO_EDGE), s;
  }
  async function yg(t) {
    const e = await new Promise((n, r) => {
      const s = new Image();
      s.crossOrigin = "anonymous", s.onload = () => n(s), s.onerror = () => r(new Error(`Failed to load tile texture: ${t}`)), s.src = t;
    });
    return createImageBitmap(e, {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none"
    });
  }
  const Od = 9, Fa = Od * 4, bg = `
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
  class wg {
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
        code: bg
      });
      this.pipeline = e.createRenderPipeline({
        layout: "auto",
        vertex: {
          module: r,
          entryPoint: "vs",
          buffers: [
            {
              arrayStride: Fa * 4,
              stepMode: "instance",
              attributes: Array.from({
                length: Od
              }, (s, a) => ({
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
    encode(e, n, r, s, a) {
      var _a2;
      if (!a.length) return;
      this.device.queue.writeBuffer(this.frameBuffer, 0, new Float32Array([
        n,
        r,
        s,
        0
      ]));
      const c = new Float32Array(a.length * Fa);
      a.forEach((f, h) => {
        const g = h * Fa;
        c.set([
          f.l,
          f.t,
          f.r,
          f.b,
          f.inner,
          f.code,
          f.outer,
          f.dash
        ], g), c.set(f.innerTL, g + 8), c.set(f.innerBR, g + 12), c.set(f.code1, g + 16), c.set(f.code2, g + 20), c.set(f.outerTL, g + 24), c.set(f.outerBR, g + 28), c.set([
          f.march ?? 0,
          0,
          0,
          0
        ], g + 32);
      });
      const u = c.byteLength;
      (!this.buffer || this.buffer.size < u) && ((_a2 = this.buffer) == null ? void 0 : _a2.destroy(), this.buffer = this.device.createBuffer({
        size: Math.max(1024, 2 ** Math.ceil(Math.log2(u))),
        usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
      })), this.device.queue.writeBuffer(this.buffer, 0, c), e.setPipeline(this.pipeline), e.setBindGroup(0, this.bindGroup), e.setVertexBuffer(0, this.buffer), e.draw(6, a.length);
    }
  }
  function _g(t, e, n) {
    const r = t.atlasWidth ?? e - t.atlasX, s = t.atlasHeight ?? n - t.atlasY, a = Math.max(1, Math.floor(r / t.strideX)), c = Math.max(1, Math.floor(s / t.strideY)), u = a * c, f = t.tileCount ?? u, h = t.tilesPerSet ?? f, g = t.rowsPerSet ?? Math.max(1, Math.ceil(h / a)), v = Math.max(1, Math.floor(s / (g * t.strideY)));
    return {
      tilesPerRow: a,
      tilesPerSet: h,
      rowsPerSet: g,
      setsPerTexture: v,
      tileCount: f
    };
  }
  class kl extends nc {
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
      __publicField(this, "overlays", oc());
      __publicField(this, "onNeedsRender", null);
      __publicField(this, "failure", null);
      __publicField(this, "onFailure", null);
      __publicField(this, "errors", new rc("[WebGPUTileRenderer]"));
      __publicField(this, "destroyed", false);
    }
    fail(e) {
      var _a2;
      this.failure !== null || this.destroyed || (this.failure = e, console.error(`[WebGPUTileRenderer] giving up: ${e}`), (_a2 = this.onFailure) == null ? void 0 : _a2.call(this, e));
    }
    destroy() {
      var _a2;
      this.destroyed = true, (_a2 = this.device) == null ? void 0 : _a2.destroy();
    }
    async initialize(e, n, r, s, a, c, u, f, h) {
      await super.initialize(e, n, r, s, a, c, u, f, h), this.zoom = 1;
      const g = navigator.gpu;
      if (!g) throw new Error("WebGPU is not available in this browser.");
      const v = await g.requestAdapter();
      if (!v) throw new Error("WebGPU adapter unavailable.");
      this.device = await v.requestDevice();
      const y = this.device;
      y.addEventListener("uncapturederror", (T) => {
        var _a2;
        const L = T.error, k = `${((_a2 = L.constructor) == null ? void 0 : _a2.name) ?? "GPUError"}: ${L.message || "(no message)"}`;
        this.errors.report(k), this.fail(k);
      }), y.lost.then((T) => {
        this.destroyed || (console.error(`[WebGPUTileRenderer] device lost (${T.reason}): ${T.message}`), this.fail(`device lost (${T.reason}): ${T.message}`));
      }), y.pushErrorScope("out-of-memory"), y.pushErrorScope("validation"), this.presentationFormat = g.getPreferredCanvasFormat(), this.context = n, this.context.configure({
        device: this.device,
        format: this.presentationFormat,
        alphaMode: "opaque"
      }), this.uniformBuffer = this.device.createBuffer({
        size: 7 * 16,
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }), this.mapTexture = this.createUint16Texture(this.mapHeight, this.mapWidth), this.mopTexture = this.createUint16Texture(this.mapHeight, this.mapWidth), this.pipeline = this.createPipeline(), this.overlayGpu = new Zm(this.device, this.presentationFormat), this.frameGpu = new wg(this.device, this.presentationFormat), this.overlayGpu.onSheetLoaded = () => {
        var _a2;
        return (_a2 = this.onNeedsRender) == null ? void 0 : _a2.call(this);
      }, this.tileLayersGpu = await Promise.all(this.tileLayers.map((T) => T.url ? this.loadTileLayer(T) : null));
      const _ = await y.popErrorScope(), x = await y.popErrorScope(), m = _ ?? x;
      if (m) throw this.destroy(), new Error(`WebGPU refused the renderer while starting: ${m.message}`);
    }
    render() {
      var _a2, _b2, _c2;
      if (!this.canvas || !this.context || !this.device || !this.pipeline || !this.uniformBuffer || !this.mapTexture || !this.mopTexture) throw new Error("WebGPUTileRenderer is not initialized.");
      if (this.failure !== null || this.destroyed) return;
      const e = this.tileLayersGpu[this.tileLayer] ?? this.tileLayersGpu.find((g) => g !== null);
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
      }), s = this.device.createCommandEncoder(), a = s.beginRenderPass({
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
      const c = this.overlays, u = this.canvas.width, f = this.canvas.height;
      (_a2 = this.overlayGpu) == null ? void 0 : _a2.encode(a, u, f, [
        {
          name: "sprites",
          quads: c.show.sprites ? c.sprites : []
        },
        ...c.extra
      ], 0);
      const h = performance.now() / 1e3;
      (_b2 = this.frameGpu) == null ? void 0 : _b2.encode(a, u, f, h, lc(c, this, h)), (_c2 = this.overlayGpu) == null ? void 0 : _c2.encode(a, u, f, [
        {
          name: "pointers",
          quads: cc(c, this)
        }
      ], 1), a.end(), this.device.queue.submit([
        s.finish()
      ]);
    }
    cursorUnit() {
      return Vo(this.overlays, this);
    }
    animating() {
      return ac(this.overlays);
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
    uploadUint16Texture(e, n, r, s) {
      const a = kg(r * 2, 256), c = new Uint8Array(a * s), u = new Uint8Array(n.buffer, n.byteOffset, n.byteLength);
      for (let f = 0; f < s; f += 1) c.set(u.subarray(f * r * 2, (f + 1) * r * 2), f * a);
      this.device.queue.writeTexture({
        texture: e
      }, c, {
        bytesPerRow: a,
        rowsPerImage: s
      }, [
        r,
        s,
        1
      ]);
    }
    async loadTileLayer(e) {
      const n = await Sg(e.url), r = this.device.createTexture({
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
        info: _g(e, n.width, n.height)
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
  function kg(t, e) {
    return Math.ceil(t / e) * e;
  }
  async function Sg(t) {
    const e = await new Promise((n, r) => {
      const s = new Image();
      s.crossOrigin = "anonymous", s.onload = () => n(s), s.onerror = () => r(new Error(`Failed to load tile texture: ${t}`)), s.src = t;
    });
    return createImageBitmap(e);
  }
  const fo = [
    "webgpu",
    "webgl",
    "canvas"
  ];
  function Fd(t, e = {}) {
    const n = e.prefer ?? fo;
    for (const r of n) {
      if (r === "webgpu" && typeof navigator < "u" && navigator.gpu) {
        const s = t.getContext("webgpu");
        if (s) return {
          backend: "webgpu",
          renderer: new kl(),
          context: s,
          webglContext: null
        };
      }
      if (r === "webgl") {
        const s = t.getContext("webgl2", vg);
        if (s) return {
          backend: "webgl",
          renderer: new _l(),
          context: s,
          webglContext: s
        };
      }
      if (r === "canvas") {
        const s = t.getContext("2d");
        if (s) return {
          backend: "canvas",
          renderer: new Id(),
          context: s,
          webglContext: null
        };
      }
    }
    return null;
  }
  let Nd = K(Lt([])), Dd = K(Lt([]));
  function Tg(t) {
    C(Dd, t, true);
  }
  function xg(t) {
    C(Nd, t, true);
  }
  function wi() {
    return [
      ...o(Dd),
      ...o(Nd)
    ].sort((t, e) => (t.zIndex ?? 0) - (e.zIndex ?? 0));
  }
  const Eg = [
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
  function Ag(t, e) {
    let n = e.year - t.year;
    n < 0 && (n = 1), n > 9 && (n = 9);
    let r = e.month - t.month + 12 * n;
    r > 11 && (r = 11), (r === 1 || r < 0) && (r = 0);
    const s = [];
    for (let c = 0, u = t.month; c < r; c++, u = (u + 1) % 12) s.push(u);
    const a = [];
    if (r && e.year !== t.year) for (let c = Math.max(t.year, e.year - 10); c < e.year; c++) a.push(c);
    return {
      months: s,
      years: a
    };
  }
  const Yo = {
    fullSpeedScreenPxPerSec: 2400,
    rampMs: 2e3,
    minFactor: 0.15,
    curve: "smoothstep"
  };
  function Pg(t, e) {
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
  function Mg(t, e = Yo) {
    if (e.rampMs <= 0) return 1;
    const n = Pg(t / e.rampMs, e.curve);
    return e.minFactor + (1 - e.minFactor) * n;
  }
  const Cg = {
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
  function Rg(t, e, n, r = Yo) {
    const s = Mg(e, r), a = r.fullSpeedScreenPxPerSec * s, [c, u] = Cg[t];
    return {
      screenDx: c * a * n,
      screenDy: u * a * n
    };
  }
  function Lg(t, e, n = Yo) {
    let r = 0, s = 0;
    for (const a of Object.keys(t)) {
      const c = t[a];
      if (c == null) continue;
      const u = Rg(a, c, e, n);
      r += u.screenDx, s += u.screenDy;
    }
    return {
      screenDx: r,
      screenDy: s
    };
  }
  function Ig(t, e, n, r = 1, s = 1) {
    const a = t.worldTileToScreenRect(e, n, r, s);
    return {
      x: a.x,
      y: a.y,
      w: a.w,
      h: a.h
    };
  }
  const Og = {
    edgePx: 64,
    maxVelocityPxPerSec: 1200,
    ramp: (t) => t * t
  };
  function Gi(t, e) {
    return t >= e.edgePx ? 0 : e.ramp(Math.min(1, Math.max(0, (e.edgePx - t) / e.edgePx)));
  }
  function Fg(t, e, n, r, s = Og) {
    const a = (Gi(n - t, s) - Gi(t, s)) * s.maxVelocityPxPerSec, c = (Gi(r - e, s) - Gi(e, s)) * s.maxVelocityPxPerSec;
    return {
      vx: a,
      vy: c
    };
  }
  let Po = null, gu = false;
  function Ng() {
    const t = globalThis;
    return t.AudioContext ?? t.webkitAudioContext;
  }
  function Ud() {
    const t = Ng();
    if (!t) return null;
    try {
      Po ?? (Po = new t());
    } catch (r) {
      return console.warn("[SamplePlayer] could not make an AudioContext:", r), null;
    }
    const e = Po, n = e.state;
    if ((n === "suspended" || n === "interrupted") && e.resume().catch((r) => console.warn(`[SamplePlayer] could not resume audio (${n}):`, r)), !gu) try {
      const r = e.createBufferSource();
      r.buffer = e.createBuffer(1, 1, 22050), r.connect(e.destination), r.start(0), gu = true;
    } catch (r) {
      console.warn("[SamplePlayer] could not start the silent unlocking sound:", r);
    }
    return e;
  }
  const vu = [
    "pointerdown",
    "pointerup",
    "mousedown",
    "mouseup",
    "click",
    "touchend",
    "keydown"
  ];
  function Dg(t = globalThis) {
    const e = () => {
      (Po == null ? void 0 : Po.state) !== "running" && Ud();
    };
    for (const n of vu) t.addEventListener(n, e, {
      capture: true
    });
    return () => {
      for (const n of vu) t.removeEventListener(n, e, {
        capture: true
      });
    };
  }
  class $d {
    constructor(e) {
      this.urlOf = e, this.buffers = /* @__PURE__ */ new Map(), this.volume = 1, this.enabled = true, this.cutSource = null, this.cutAsked = 0, this.sounding = /* @__PURE__ */ new Set(), this.hushes = 0;
    }
    get context() {
      return Po;
    }
    unlock() {
      Ud();
    }
    buffer(e) {
      let n = this.buffers.get(e);
      if (!n) {
        const r = this.context, s = this.urlOf(e);
        n = fetch(s).then((a) => a.ok ? a.arrayBuffer() : Promise.reject(new Error(`HTTP ${a.status}`))).then((a) => new Promise((c, u) => {
          const f = r.decodeAudioData(a, c, u);
          f && typeof f.then == "function" && f.then(c, u);
        })).catch((a) => (console.warn(`[SamplePlayer] sample "${e}" (${s}) did not load or decode; it will be silent:`, a), null)), this.buffers.set(e, n);
      }
      return n;
    }
    play(e, n = {}) {
      if (!this.enabled || !this.context) return Promise.resolve(false);
      const r = this.context, s = r.state;
      if (s === "closed") return Promise.resolve(false);
      if (s !== "running") return r.resume().then(() => r.state === "running" ? this.play(e, n) : false, () => false);
      const a = n.cut ? ++this.cutAsked : 0, c = this.hushes;
      return n.cut && this.stopCut(), this.buffer(e).then((u) => {
        if (!u || n.cut && a !== this.cutAsked || c !== this.hushes) return false;
        const f = r.createBufferSource();
        f.buffer = u, f.playbackRate.value = n.speed ?? 1;
        const h = r.createGain();
        return h.gain.value = Math.max(0, Math.min(1, (n.volume ?? 1) * this.volume)), f.connect(h).connect(r.destination), f.start(), this.sounding.add(f), f.onended = () => this.sounding.delete(f), n.cut && (this.cutSource = f), true;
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
  const Sl = "cabinet-voice", yu = [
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
  ], bu = [
    ...yu.map((t) => new RegExp(`^${t} \\((Premium|Enhanced)\\)`)),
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
    ...yu.map((t) => new RegExp(`^${t}\\b`)),
    /^Microsoft (Zira|Hazel|Susan)\b/
  ], Ug = /^(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Deranged|Good News|Hysterical|Jester|Junior|Organ|Pipe Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Ralph|Fred|Grandma|Grandpa|Eddy|Flo|Reed|Rocko|Sandy|Shelley)\b/, wu = (t) => {
    const e = bu.findIndex((r) => r.test(t.name)), n = e < 0 ? bu.length + (Ug.test(t.name) ? 1 : 0) : e;
    return (t.localService === false ? 1e3 : 0) + n;
  }, _u = [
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
  ], Tl = "cabinet-voice-you", os = {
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
  }, Pt = Lt({
    name: "",
    you: "",
    voices: [],
    volume: os.volume.normal,
    rate: os.rate.normal,
    pitch: os.pitch.normal
  });
  let ku = false;
  function Su() {
    var _a2;
    const t = ((_a2 = globalThis.speechSynthesis) == null ? void 0 : _a2.getVoices()) ?? [];
    Pt.voices = t.filter((e) => /^en\b/i.test(e.lang)).sort((e, n) => wu(e) - wu(n) || e.name.localeCompare(n.name));
  }
  function qr() {
    if (!(ku || typeof window > "u" || !globalThis.speechSynthesis)) {
      ku = true, Pt.name = localStorage.getItem(Sl) ?? "", Pt.you = localStorage.getItem(Tl) ?? "";
      for (const [t, e] of Object.entries(os)) {
        const n = Number(localStorage.getItem(e.key) ?? NaN);
        Pt[t] = Number.isFinite(n) ? Math.min(e.max, Math.max(e.min, n)) : e.normal;
      }
      Su(), speechSynthesis.addEventListener("voiceschanged", Su);
    }
  }
  function Tu(t, e) {
    const n = os[t];
    Pt[t] = Math.min(n.max, Math.max(n.min, e)), Pt[t] === n.normal ? localStorage.removeItem(n.key) : localStorage.setItem(n.key, String(Pt[t]));
  }
  function $g() {
    return qr(), {
      volume: Pt.volume,
      rate: Pt.rate,
      pitch: Pt.pitch
    };
  }
  function Bg(t) {
    Pt.name = t, t ? localStorage.setItem(Sl, t) : localStorage.removeItem(Sl);
  }
  function xl() {
    return qr(), Pt.voices.find((t) => t.name === Pt.name) ?? Pt.voices[0] ?? null;
  }
  function xu() {
    return qr(), Pt.voices.find((t) => t.localService !== false) ?? null;
  }
  const Wg = () => {
    var _a2;
    return ((_a2 = Pt.voices[0]) == null ? void 0 : _a2.name) ?? "";
  }, zg = () => {
    var _a2;
    return ((_a2 = Bd()) == null ? void 0 : _a2.name) ?? "";
  };
  function Hg(t) {
    Pt.you = t, t ? localStorage.setItem(Tl, t) : localStorage.removeItem(Tl);
  }
  function Bd() {
    var _a2;
    qr();
    const t = (_a2 = xl()) == null ? void 0 : _a2.name, e = Pt.voices.filter((r) => r.name !== t), n = (r) => {
      const s = _u.findIndex((a) => a.test(r.name));
      return s < 0 ? _u.length : s;
    };
    return [
      ...e
    ].sort((r, s) => n(r) - n(s))[0] ?? xl();
  }
  function qg() {
    return qr(), Pt.voices.find((t) => t.name === Pt.you) ?? Bd();
  }
  function _i(t, e = xl()) {
    const n = new SpeechSynthesisUtterance(t);
    return e && (n.voice = e, n.lang = e.lang), Object.assign(n, $g()), n;
  }
  const Vg = (t) => _i(t, qg()), uc = [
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
  ], dc = uc.flatMap((t) => t.tools), Pi = Object.fromEntries(dc.map((t) => [
    t.id,
    t
  ])), Yg = Object.fromEntries(dc.filter((t) => t.shortcut && !t.disabled).map((t) => [
    t.shortcut.toLowerCase(),
    t.id
  ]));
  function fc(t) {
    return "$" + t.cost.toLocaleString("en-US");
  }
  function Wd(t) {
    return `${t.label} ${fc(t)}`;
  }
  function jg(t, e) {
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
  const zd = {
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
  }, Gg = {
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
  function Xg(t, e, n, r) {
    const s = Gg[t];
    if (!s) return false;
    const a = Mo(e, n, t);
    for (let c = a.y; c < a.y + a.h; c++) for (let u = a.x; u < a.x + a.w; u++) {
      const f = r(u, c);
      if (f !== null && f >= s[0] && f <= s[1]) return true;
    }
    return false;
  }
  const Kg = (t) => zd[t] ?? 1;
  function Mo(t, e, n) {
    const r = zd[n];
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
  function Jg(t, e, n = false) {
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
  function Qg(t, e, n, r, s = false) {
    const a = typeof e == "number" ? e : e.value, c = t.ToolResult;
    if (s && a !== c.TOOLRESULT_NO_MONEY.value) return null;
    if (a === c.TOOLRESULT_NO_MONEY.value) return "Not enough money";
    if (a === c.TOOLRESULT_NEED_BULLDOZE.value) return "Bulldoze first";
    if (a !== c.TOOLRESULT_FAILED.value || n === "query") return null;
    if (n === "bulldoze") {
      const u = t.Tiles;
      return r === void 0 || r === u.DIRT.value ? null : r >= u.WATER_LOW.value && r <= u.WATER_HIGH.value ? "Can't bulldoze water" : null;
    }
    return "Can't build here";
  }
  const Hd = "micropolis-sound";
  function Zg() {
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
      const e = JSON.parse(((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Hd)) ?? "{}");
      return typeof e.speakPies == "boolean" && e.speech === void 0 && (e.speech = e.speakPies), delete e.speakPies, {
        ...t,
        ...e
      };
    } catch {
      return t;
    }
  }
  const Ht = Lt(Zg()), tr = new $d((t) => qn(`/sounds/${t}.mp3`)), ki = new $d((t) => qn(`/sounds/${t}.mp3`)), ev = {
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
  }, tv = {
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
  function nv(t) {
    return tv[t] ?? null;
  }
  const hc = (t) => `tools.${t}.label`;
  function rv(t) {
    return typeof t.action == "string" && t.action in Pi ? hc(t.action) : t.submenu && t.label ? `pies.${t.label.toLowerCase()}.label` : null;
  }
  const mr = Lt({
    last: ""
  });
  function sv() {
    if (!Ht.speech) {
      mr.last = "Speech is off";
      return;
    }
    if (Ht.speechSource === "synth" && !globalThis.speechSynthesis) {
      mr.last = "This browser has no speech synthesizer";
      return;
    }
    mr.last = "Trying\u2026", Er = {
      token: "",
      at: 0,
      heard: false
    }, pc(hc("road"), "Road"), setTimeout(() => {
      mr.last === "Trying\u2026" && (mr.last = "Nothing started in two seconds: the synthesizer may be stuck. Reloading the page usually frees it.");
    }, 2e3);
  }
  let Er = {
    token: "",
    at: 0,
    heard: false
  };
  const iv = 2e3;
  function pc(t, e, n = 1) {
    if (!Ht.speech || !e) return;
    ki.stopCut();
    const r = {
      token: t ?? e,
      at: performance.now(),
      heard: false
    };
    Er = r;
    const s = Ht.speechSource === "custom" && t ? nv(t) : null;
    if (!s) return El(e, n, r);
    qd(), ki.play(s, {
      cut: true,
      volume: Pt.volume * n
    }).then((a) => {
      Er === r && (a ? (r.heard = true, mr.last = `Recording said "${e}"`) : El(e, n, r));
    });
  }
  function qd() {
    const t = globalThis.speechSynthesis;
    return !t || !(t.speaking || t.pending) ? false : (t.cancel(), true);
  }
  function El(t, e, n) {
    const r = globalThis.speechSynthesis;
    if (!r) return;
    const s = (a = false) => {
      if (Er !== n) return;
      const c = a ? _i(t, xu() ?? void 0) : _i(t);
      c.onend = () => {
      }, c.volume *= e, c.onstart = () => {
        n.heard = true, mr.last = `Synthesizer said "${t}"${c.voice ? ` (${c.voice.name})` : ""}`;
      }, c.onerror = (u) => {
        u.error !== "interrupted" && u.error !== "canceled" && (mr.last = `Synthesizer could not say "${t}": ${u.error}`);
      }, r.paused && r.resume(), r.speak(c), !a && c.voice && c.voice.localService === false && xu() && setTimeout(() => {
        Er !== n || n.heard || (r.cancel(), setTimeout(() => s(true), 30));
      }, 1e3);
    };
    qd() ? setTimeout(() => s(), 30) : s();
  }
  function Vd() {
    var _a2;
    tr.enabled = Ht.effects, tr.volume = Ht.volume, ki.enabled = Ht.speech;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem(Hd, JSON.stringify(Ht));
    } catch {
    }
  }
  function Gr(t) {
    var _a2;
    Object.assign(Ht, t), Vd(), (t.speech === false || t.speechSource) && ((_a2 = globalThis.speechSynthesis) == null ? void 0 : _a2.cancel(), ki.stopCut());
  }
  function ov() {
    Vd(), qr();
    const t = Dg();
    return ee.registerSound((e, n) => {
      tr.play(n.replace("-", ""));
    }), () => {
      t(), ee.registerSound(null);
    };
  }
  function av(t) {
    const e = ev[t];
    e && tr.play(e[0], {
      speed: e[1] / 100
    });
  }
  function lv(t) {
    var _a2;
    const e = hc(t);
    Er.token === e && Er.heard && performance.now() - Er.at < iv || pc(e, ((_a2 = Pi[t]) == null ? void 0 : _a2.label) ?? t);
  }
  const Eu = 0.6, cv = 1.8;
  function Yd() {
    if (!Ht.sorry) {
      tr.play("bop", {
        volume: 0.5,
        speed: 0.6
      });
      return;
    }
    const t = Eu * (cv / Eu) ** Math.random();
    tr.play("Sorry", {
      speed: t
    });
  }
  function Co(t) {
    if (!t) return;
    if (!Ht.speech) {
      tr.play("woosh", {
        volume: 0.4
      });
      return;
    }
    const e = t.label ?? "";
    pc(rv(t), t.submenu && e ? `${e}?` : e, t.disabled ? Ht.disabledVolume : 1);
  }
  function uv() {
    const t = {
      token: "thanks",
      at: performance.now(),
      heard: false
    };
    Er = t, ki.stopCut(), El("Thank you!", 1, t);
  }
  function dv() {
    tr.play("bop", {
      volume: 0.8,
      speed: 0.7
    });
  }
  function Ro() {
    tr.play("bop", {
      volume: 0.6
    });
  }
  function Lo() {
    tr.play("oop", {
      volume: 0.8
    });
  }
  function fv(t) {
    t <= 0.02 || tr.play("ExplosionLow", {
      volume: Math.min(1, t),
      speed: 0.55 + 0.25 * t
    });
  }
  function hv() {
    tr.stopAll();
  }
  function pv(t, e, n = 1) {
    const [r, s] = t, [a, c] = e, u = a - r, f = c - s;
    if (u === 0 && f === 0) return [];
    const h = [];
    if (n <= 1) {
      let v = r, y = s;
      const _ = Math.sign(u), x = Math.sign(f), m = Math.abs(u), T = Math.abs(f);
      let L = 0, k = 0;
      for (; L < m || k < T; ) k >= T || L < m && (L + 0.5) / m < (k + 0.5) / T ? (v += _, L++) : (y += x, k++), h.push([
        v,
        y
      ]);
      return h;
    }
    const g = Math.ceil(Math.max(Math.abs(u), Math.abs(f)) / n);
    for (let v = 1; v <= g; v++) {
      const y = v / g, _ = [
        Math.round(r + u * y),
        Math.round(s + f * y)
      ], x = h[h.length - 1];
      (!x || x[0] !== _[0] || x[1] !== _[1]) && h.push(_);
    }
    return h;
  }
  const Xi = {
    webgpu: "WebGPU",
    webgl: "WebGL 2",
    canvas: "Canvas 2D"
  }, Au = {
    webgpu: "webgpu",
    webgl: "webgl",
    canvas: "canvas2d"
  };
  class mv {
    constructor() {
      __privateAdd(this, _e, K(null));
      __privateAdd(this, _t2, K(false));
    }
    get backend() {
      return o(__privateGet(this, _e));
    }
    set backend(e) {
      C(__privateGet(this, _e), e, true);
    }
    get forced() {
      return o(__privateGet(this, _t2));
    }
    set forced(e) {
      C(__privateGet(this, _t2), e, true);
    }
  }
  _e = new WeakMap();
  _t2 = new WeakMap();
  const ui = new mv(), mc = "smoke-puff", gv = 1, vv = "airplane", yv = 3, bv = "x11-sprite-plane.png", wv = 48, _v = 48, kv = {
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
  }, Sv = [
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
  ], Tv = {
    schema_version: gv,
    id: vv,
    engineType: yv,
    sheet: bv,
    frameWidth: wv,
    frameHeight: _v,
    defaultMeasurements: kv,
    frames: Sv
  }, xv = 1, Ev = "helicopter", Av = 2, Pv = "x11-sprite-chopper.png", Mv = 32, Cv = 32, Rv = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: -8
    }
  }, Lv = [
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
  ], Iv = {
    schema_version: xv,
    id: Ev,
    engineType: Av,
    sheet: Pv,
    frameWidth: Mv,
    frameHeight: Cv,
    defaultMeasurements: Rv,
    frames: Lv
  }, Ov = 1, Fv = "train", Nv = 1, Dv = "x11-sprite-train.png", Uv = 32, $v = 32, Bv = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: -8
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
  ], zv = {
    schema_version: Ov,
    id: Fv,
    engineType: Nv,
    sheet: Dv,
    frameWidth: Uv,
    frameHeight: $v,
    defaultMeasurements: Bv,
    frames: Wv
  }, Hv = 1, qv = "ship", Vv = 4, Yv = "x11-sprite-ship.png", jv = 48, Gv = 48, Xv = {
    hotspot: {
      kind: "attachment",
      x: 48,
      y: 0
    }
  }, Kv = [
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
  ], Jv = {
    schema_version: Hv,
    id: qv,
    engineType: Vv,
    sheet: Yv,
    frameWidth: jv,
    frameHeight: Gv,
    defaultMeasurements: Xv,
    frames: Kv
  }, Qv = 1, Zv = "monster", ey = 5, ty = "x11-sprite-monster.png", ny = 48, ry = 48, sy = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 16
    }
  }, iy = [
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
  ], oy = {
    schema_version: Qv,
    id: Zv,
    engineType: ey,
    sheet: ty,
    frameWidth: ny,
    frameHeight: ry,
    defaultMeasurements: sy,
    frames: iy
  }, ay = 1, ly = "tornado", cy = 6, uy = "x11-sprite-tornado.png", dy = 48, fy = 48, hy = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 36
    }
  }, py = [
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
  ], my = {
    schema_version: ay,
    id: ly,
    engineType: cy,
    sheet: uy,
    frameWidth: dy,
    frameHeight: fy,
    defaultMeasurements: hy,
    frames: py
  }, gy = 1, vy = "explosion", yy = 7, by = "x11-sprite-explode.png", wy = 48, _y = 48, ky = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 16
    }
  }, Sy = [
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
  ], Ty = {
    schema_version: gy,
    id: vy,
    engineType: yy,
    sheet: by,
    frameWidth: wy,
    frameHeight: _y,
    defaultMeasurements: ky,
    frames: Sy
  }, xy = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAhAAAAAwCAYAAABAM0OWAAAOXElEQVR42u1d7XXjKhAd3tkmsg2kDEtlpAGnDKQynAZchlAZbiApg/cjHi3GfAgJoUGee05Odp3EBsTM3LnAAMBgMBgMBoORCMFDwGDkwzAMuus6aJpmek0pBUqN0DSnp9e7roO2bdkOGQwGw8TpdNI8CoxXgvZASqmHYXh6fRgGthEGg1El/tuaPDCJYLwSlFLO103lgXH8xAm/eDQYjBWZGGdY7FBiONoccSkNtgIxDEPVtsF2Hbd3rbU+nU5aSsljxWCkOtBXD5xSygdHwgTCP1eOGJBchKF24nD0Z5aLQGittZFHMYlgMFIczD1Y6mEYXtJ4pJST80BHwgTC7WiPHIyQMKACcTRixHM6njwwiWAwFmYor0ggTPKAZIqdh588HJlAYD+P1D97iYZJhNsHoO0ziWAwEh3M+fz9kgTCRR5eVYV5dfIAAHA+fx+yj0wi5pMIe6yO6gseOgmgD9OfA/RlK2x2CuPr6+9LOoyu6wDg3278rutAKQV93/NZfwDQGrTvpMKRHKmLNB5pGcOGUgq0pulo9VNsK4O+74VSCq7X94fTOV3XQS4SQSnAoe9DQ68dU38084fiBOJ8/qbv6Cf724Y8oOMoSR4oZwG/Wap+cDRKqUMXUjoqkW7bVthBEUDTPLZtmPhDkCtEIt7eLtC2bTYSYSoaEyvX+0c5+6gyhTbl7A+rJqxAPE7uyf7WSeku8tC2Lby9XYorD1SzgNPppE1VprQj3ws1EOkcc86c/5RIhB3E9ggKfd8LKeUqJQL3UQ3DoH19qD1gk48XrJqUAfU9EDoAbO9cJ2jvecC+79VnVw0CCuTBN9ZHlPT1r/lqKaU290BIKQ+1nupa36e2J4JS5c+7T5i9JwKPfvuqmFLbV+Fr41Hmdy1trn3cscgM6U2UZuCPEQmfM3SRB7gHDkpGTM2p2DURco4XBcOx9kA8zKc9A1jOsTE3CPqIxN7kkGKbkFT6SEQKaaC2Cdk8fXcEAmHHiBo2Ch9i7Gs5hZFioDaZoKY8UMwC7LaYioNZrU9Kqa26GasNnooDshWIvTPxNW0w3wPH2rQJF5HYmzCZ7aASbENKRCyxoXyXiq/ttZ7QoajyzCX2VY99DQpEKonwGTkV5YFqFhCqvmiSCBzbpe19eo4ElgpcCsQujtDyhUuCjusZ+dQ5ChU3fctmVHxRSIlI8UUl7HQtgdhzOXdNn+z+GAUSmfSwAhGf+D5joKg81JoFuArtpBIAqmuvVBSItZkrEpCaJN2QTVNqo0+JmIOt7HBpwA0lY3vM/bVF3Hx32uzRj7lEqMZll+oJhM/JziEPVJSHWD9qUoFSlAifs6UUICgtYaTOCV9Qo7z5FR3uVnaQU2FZokRsMY9s37bGjqnsPcE+remPa0mudFBO6Yfd5hpUkyfjNe/BSD3VQDVr2VJ5yO2QfBknxWdgr1GnOMlQxkNlPlHbA7FkrFzkgfImrZAdr7WxnOvLVpXaWSRiq0CcgyBSOykSIEX/Nv7e/50yj0rHs1QCUXLc/+QkDk3TAH59fv4AwG36+b0io1ZKwTiOJAsH9X0vmqZ5Omdtn3MH+K3zIKWEpmlAKaXX9AmrVeIEWFNYyXdGHJ/LOI6kxhzH9j6OU/vv4619dTSklN7z8JQqXX59/YXLZf84a46tayxD42wX/rKeEbkExtXPUP/X2NpaezLbdL2+A8Dj+Nq+Z4eia3oYhn/tbVtQw+BsR2yMS9ul+XlN0zh9q7r3zRecXW1GXwozl1m7rlsV88w23PsA5jOZ016llPbZ65r2/cllsMagTo7z42NwDjxlItG2rTCLtbjIw/X6PpGHXI6oRMDIQXa2IG0AoLu+h0brWSQiVExnKyertdZIdOzPM0mQ/frPz2eQ+Pj+3vyZEELknte2A2ma5sm5esmDENBJSbI8u+2HctpYaN6tsXv8rtQF2raHYRjA5X+2HG878BgBF9YGXHOeQcLepvWBd5zGDhOU3M8wJU4u7Qu2Hcc2JPwtTaqGYdBLxvvPmgFxEQfEbwW+W9DIqRKJtm0Fyj4h5WGLzN7HlHOQEqoqRN/3AqTUnScLM0lEzAFsmeW4GLwvG8fXbQXCtpdQNp/b0YUyRHveucjD9foOTQNkyYNPfZg7P4Zh0Jhhm76gRFvnKBHbZuvjkxL4e7/JvurZ0sD2O6Yn6LrnMS6phLRtC6fTaRWJwOfRNM2kVqMKYRI8+/+u111/syYeJBOIueuePgXC838NAFkyrS0Chk95ML9vmdmbbD8kIc6RESmqEEgi+r4HKaW+Xj+dJCIWVE2WvjV842y/7itl7fr7LWR21/iESIRNnE3y8PZ2ASHKEIfT6aSXBs3QHLg7Yq8PUx5p2EVc1841nz/0KREQWNJbn7j8C7aWX9sriZsC79Lga5J1s4z++/sVvr7+TraJ1y6cz9/T6ymv+X7ncnmD0+k0EcA1CgQ+i3EcRdM0WkoJSimQUj7MR58yju1A0uAgGNsuYaRumAopELHP2JtI+O62cJGHHJliQD4UPgcX2lATM/pUKTGHnJhCJKQEJ4mIBZRN1SwhHurLh4KwTaRdeyBmy+wZTWEcR6GUimbpPvJQQnVA4uBa0tkDWmttElMzO1dqXPx45syfmBqXl0A0ziW49/frNI/NgLsmsPrew/xuBjycuxlIifjt60X/Bt4L+vv7b1wAX//n62/3RPhmJMQ3uN1O8PFh/+zxd5S6TX3ItQfiHh8fSIAZJ1wbJo0Yln3eRN9QA+glF3OYnTQlmBSHLWa0rwR5QAfqIg+m011q2FqD7jr5JB8mj9mGQPmsFJG4b+x7yMJiROK+PLNp21KJ9OfnD1wubw/Z/9xnugWRNi81c81hx02pIAstWeDOdhyncRyBwkGP0HgtmW9IkkLzwNj34LSBvu+F1lrnmiOuJau2bQXu/VlDiubYbizor+mTY1/UtDE0pOiGNmqX8oNmsjhnLPB3TeVly7bGFQjLgNOk21v097zvqXXW7CsWFIQQIqQ8zMkcli4N+OTDHDIpFTlxmRIhdWxn+lzVJZ8Q8TspU5byUk9hbK3AuezNRR5wya7UfodxHIVNIpCExTLWOVnt3O92xn27dQ+b8SzCujrbdz0fHHOfDaCCqAF07kTLDLh2thtZQo2qWyVPkYSWNM12+trkShi3Dsg5xsxu767L1XohwKoDkVoyutQZc1eVPV+dh63OObvOYGPdhvP5W5/P3xoAnv699vuc38Hz7mabSqpBc8/I71VjIXbxkV0HwlWYZq9z5ZEiUdoY/+KwL+qa82XO09AX9mvOl92mHHMu5EdcS5Nzik3lmMe+mglzS8TXcGPo2udUW1Xlrf1KfAlj4fG1z88f+Pi4PWSHexxfmyNH+45qutZ9tzhC6JMPzZ8vYZ85pcTS2QOOM2YRPz+f8PFx8y5nlFi+iDlg16kkIQTo+/FUcwkD/79HhmAuY/iUB3PJrvSzX9OvOftkfIrKnFMYZrBesmwZ8h+h95NS6pgNrPGXJmlY+qxNm3X59BrmUMwvl1Yf1rZ5b7+4uBNA/DKtNRUmc1e6i5WRfbgyOVA5Dd9rTqZWE/OPVeujVOnUViRcCsTe7cU2hpQH+5puyqWr59pmrB+YYYdU0LWVKNcorqGqrRSqglK7CyNXjKipD3Ypa6gRpuRGmUC4yEOqMedYeoldZGNLiKHPqF1GDJXiDkm5FLNhLOm+11JFyjibxNkmDzU5UN89GDmJ0Jr3WmOTUsrJ/lOeTanbUUO2W2scq+1iqurJAwUFYo7BeMlDwuVYuS5yymngsQttKBtBjPzElAiK/aFyF0aMPPiUB8q3WZZSCLfKaJe0x/ZbthIXyka37n9tNwGn+qPa2lw1gdhLgXAZjG00pnxrG1lqW6ldJV2rjJh6pXoNSgRFArFEeahNxdr6Ns7FBMLiEEuDublkYauXoWe4NXmi5gtzJaI19WOy78Q6P6xARCayy7gMmRmy7qre8eHVdhvnHOWhViUCM3sqBGKt8lCTLB0ipHu2a4t5in4s9PxK2L5P/ayZQFSfzbMCsdyofI4Pg2lOo8p5pCqHg6ola0wJWLiHAJ8bdSWCkgIRUh7MIJRy5JoyifDZP4W5sYWPMFWXvdbuXfOm9jjGBKKwYdjZobn7fG8nYi5bbGFUFCZaTeuQc3bM26QhpHZRCxRUFIiQ8hDKaOeQCcrLGUfa0JcawPGZl7T7oxEICoryaxGI3/qR2qVA7PUQkETEjkoe0YlQNuS5xCFV8aIU3CgoEDHlYY79zCES1G2htuOoeey+rM+15xpHRMZiBcImEPvufoaXyURqWofMmSFSVCL2ViBSlYejkNPQHHsVArGH4khlHxijHP7b6o3x9jUKEAIElUupSsGqhkiyEpkQQuB9J+KOpdXq7ndnwPX6/lD/vus62JNE+K7zLkEect9t0bYtPiYxGRbRufVKsKtb7lV9UJjY4SJExoEIxF6O04f7PeoPRnbkpYxaIO5+J8d79X0v3t4u0LYtGRKxB5H2lEbPeiV3LUHCnlsULqfbOnGornQxg+EgEEWqn6UiVvWxdvA6JJ09EXvsgVi75+GIiJWnPoICcfS9XYwXUyButw+SHR7HURw5C3m4TOhF1WVUIjAj2zP7vFzein6e2Ufse07loUaIJ3X9WGjbVtR4WRWDEWTFFDZQhtrHT+n4SoRxZLd4MS37s7dWAVBdA4CpsNArKw8MBmNzcr6N48Tsx876mCUzSpMIzMZRnSm1Rox2YKogW342kiO8dhgAXlp5YDAYlakOrkIz9nlszv4ZpYHFkUofbyu532avPjIYDEZ28uC6rOoVijkxGBzUGQzG0ZFtE6WvzsLRj00xGCHgkgUfrWMwGEfDn1xvhOuu9q53pUZoGvX0+sNpAQbjBUgEg8FgMBgMBoPBYLw0/gcTjWyen08+0AAAAABJRU5ErkJggg==", Ey = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAAgCAYAAAD9qabkAAAHjklEQVR42u1d7XXzKgwWPVkiXcb2GO8C6RiYMZIF7hg4y6Rj6P5IlCgEgzBg0zack1O3tUGgr0cSJgoWNARA398VgIJ3+7MNEVCptwz8TuYCIH1y7nm339u01m++/7C2kyq/xLvze6TP5BqlNxJ5t7/ojCU6WH2wms/+dSSC2D7t1lrUWiP9/Ak0/wYUnqsfvH2U8Pwha1RSCYke+oTGpc8aRoAveinjoxSonwSpjTFqHHWzhqo1/ubIfkznUmT/I0f5tdYYE9JSSrjUGNUyAlwQ+KK7DMgRFmOMatmrDsOg+r5vHqVM0/SSn4it6xr8bVb2JQ/drCoCAEo81dahRGkkssYz5LlC6zvnndb0UETnWsYqZb4UnlCoElvPNfnbrOzHHrgtIHZddzcCt+viE9lacbcyZK7QcuWSKvlahiAXYtfM/fA8hdTzt5LzWkP2P1LgBi0iwb7z+T8AuIiEYQkcKV1JyA0H1sqJ8DWcpgmstff6ujQPwuPBmt4JAbAfhqqJ19zcT9/3MAyD0loH9ym0lPNaS/Z3KZ1M0/T0e9f9g/P5HLxnDe8zDIO60vNAIefzWdUQwlKMCPU1DINyDam1FvthgJxYsAT9XIioP86DuXu2in+n23peNykZ1QJ/c5tPzl0eVIEdWmvsug6pWWuRx1hd12EsXi0Jf2gsRHwKR2IhyRIksnVshwBorUVE3AyixuLsliA1yaakjxb4K33elXOeg1uS29ilEnazOAgAMI4jPIcEZ9X3/SqJIK01TtMEpBBXJHIBgM9VEUho0Ql6lkIfFuA+Z6WUcukwxkRDgqXeKfbcOI5gjCk2pvQZ37x5qJrrkamKMNdia14X9TzknfQhJAeitYghAPK45HXJ60usUCkE4NKBiDQ+AlyKIgDJve5YsYRoSt/uPXfPdmuHwwUlxqgmApIgk9Jr7s73cLjck30+emLJw9I8roV8Hgjgcvf+HIVn66BE8a67vp5DAFqQ2gbApcE1RAwaifpGhPviudcSmrkBcg1SbJ/EUnhK684NgWT9ayjj4XC508GNUc64KeEfd0Bzyh/qMybvvo/r9EobgdhzZASIlq7rxHro9p0cAnRdhwT9XbgLlUtOBG84DRye8U0pPjjqhUUKFADd+4BPoccPhwsej/sXCOxAwyR4npqMpbnS9TRNMI4jGmNUqfEkUHS/PwLAdfzjsYfTqX6CjMsBrUPpDUm3MfjvXjkjRfv+/oLT6VPFkBIleXP576OF66FUDlQK46lDsrBECP0MDZrK+ND97vjuwhhjVCgrOte3r4TZDwNM1opoJiMwjiMMw+DGaC/xYmxN5v5/OFxwvz8+Md+97vs+GJ9K+CHdDcqV0M1NpPYZ+z/FuqG5f319e5XR17fvb8/Kf+WhtfaJv6FGcsf75rmEmFLGSvHXqgaizyDExnD7/kixPNSpj8kPz2mqvolHMNOdNDdGWutFJRHezzAMivrg1y00Em4f4+majGDNxKcPZpJg1niPwVqLxhjFDY7PEMQ8ce1GoYh77dK7pNF+hpAB5HoSaztotM3BxeNx7xX8aZrgfD5HYU/IutLizSk7/Z088NzzD/rmvX8u/OXQv+97cEMiX6WgJPwPJcFC/8sJA0j4aa25R3ZDgZwwiCHZOw9preeaD3UgwIsjkhjG2BoRfUoppbVGmj/Rd70+ini6W8qkr69vOB6vg35/f8Ejjl4GJXNiIanySwQsxQNzhrqwlMeMJVGRE2ah61GoHNd1XVUDTeVg3/g1y8G+3A7RQGOXyIHQOs+FemR8JEYWEZDelBxHAwAa6XrpCUpcDqZpQu4QaE2kebDF2UiqBNTIhPqedSsPa5TAErKyIg+YQoe0IsNLQVCoFJoyNmWiqcX4sbQk5yuB8bZkXKk81OJx7rNuKdTdpBfrc5cDRUpkkaXjIyLy+PxmB5PgXg0kwiApOl4JS20ECnkAbvmvFn/9zVDrt08AuIAxn0+b0ZZ4/piM8+Sdj8fSZFupEDiEBE6nT0VVGNKXe9Iwh55QTX4OAZR+k8ln0WpY1NpzSe1T+GYmOHsgggigBPqYq7/TnoS6COAxv5Sk45K9AFvLTJbc3pBAEVrm3vbiSln6jTDajJM7iZ98nkDq24MEx3N3QkpCAM/r4Cg9w2Dp2L75SRxDzphbO4xc2ecbx3Id6Yui13oNlASIE7z1QQ1bGJKtvFPoHuLHc0x+eTIAISFbUxlLzXlLfpWQfb5dmCP3jyXE8PeuJ2tB8m56quenOjYvvUiPYXKPcypF1xbnCdQ6VzFn3Ne8xid03T8AAHjN06SP3+Kc18h5SWhLORSUaEG8liN5xSY7N8XheS3P71qrLZBIDWv8m9AHzz2UgOIteOSWjgRLkXtJ2FZMX30QvVTMz8cIGYAt2xbHk2+RB5EagVrnQm6V+/mNx88XPbPR9dS1lLRF5d8SifwV9NGSR27hWPDSektt8VZgvqOpZmtpD34oPltzLOmRW3RfLn2t7AeJzbnkUWRb8bd2o6Pms7/D8f09cG2jj1Zq27W/k+H9fZR5bfdegp/dWkQftTzxb/TIDcjP8oTC+6ug3+jjraA/u/0P+rggDXgUNLkAAAAASUVORK5CYII=", Ay = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKAAAAAgCAYAAACVf3P1AAACr0lEQVR42u1bUXKEIAxNOnsv4GTRkwEnoz8bG6nbKqgLbN5Mp2tbnUieL3nBAigUCoVCoXgDsOZk732Sx8451CVV3ALvfUopJQBIAJCMMctnXR3FLeRjAubIlVGheIVH6YkhBCajKOgIkNJwD1v+s5ZbDY7XOVfdYjWdFP4yxgyrgHmb0fr9ycok4255jb9q1G+apqHbDGstWGvBGLNSeWsttEZCjhfwt+gRUbMkfNReYGQSokhm4tbi+Z1J2EI5Xsgn4usFX0q+PxP7S/UlWlDCFfk2ckNEY5oQeaNbybnSBJTiiFqFEMBaC0QE1loIIWze6zuVsHfyVZsQY8yVJmRzxFODow25MSZ57xMRLfeaN/rvMiav4uBYiWj5PGwJvqoMczKXJxgrxUWcfyQhMUacpglYZVgBt1TnznL8n/JJFY8x4rAEvJp88zyf01g/z1+52YMkZPJxCX5XT/gX+TgmbhlaJ1+zCggAP+Q7ETHG0vOaUMKRlK8bF4yIi/LwXK7kGCvLeIwRpRG5Wwn3Kh/H2oufaHYO6L0H5xwQ0SrhkmBHjrmfrHHs8zwjAKTcFV/tjvcqn4ixG2DpguSLnZeA0oXna18x2jmrNBFRyokuS/RZa7FH+eTveiNfcQmW5DhbAZ1zKBPGSZbJ/i+2rb8/sy+a5xll8l/2hPXbdpvbayMoX7UC3DAHbB5754RQ9kLA5hy0tzlfty64B+xxx1vlc0/Z5W1Aub49u917XDDix5JQki/GCIhY7bx5Fppfq6c53yUElE/188XHZ9H4zBehpRKGEFYvMcQYiwbg+TrLfd1RyFftglfkg9XuxUf+c5J0x7Vkyftoec2RDEcxAXlBeMditXX2oQRkY5KrY80IRhJwRKeLNU/7qxEFKBR3uWAln0KhUCgUCoVCoTiCb0mdhBMUJkvTAAAAAElFTkSuQmCC", Py = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAYAAAAAwCAYAAAAYeq1+AAANKElEQVR42u1d25Xbug6FvPKbAq4bSAPzL00Bp4BpYBpIAbIKSAPTQAo4Bcj6nwbSgG8BKQDnw6YMQSBFUnx5TKzlNY7lyHxsABsgSAFUqVKlSpUqVapUqVKlSpUqVapUqVKlyrPKBesY1PGrsl/w9qpSpRo+q++UYjyrEa9jsdP4f/bv+Nm/P6sTcOh3CMNRpUqVSn7t5BC7823bzv+g759h4tu2xc/+HT77d7ADwbHZNvq671T29Tjt3duXlGNRCcdO8kv1v7ixjOYA8NbZX90P+Hn+A+r9E0QBs+G/9TeA8imj/+jKuKf91PGlGIe9vzG3F9evvU48Jgng/fb5rUfFqdTuMH0xO4J84/Ut1o0pavYbwtJBc2xUtEP7+vP8Z2ffufKZlPGC5UcHodqXop+7fwOV4nN5GT6QqcgXm6NHjVKldlPy5d8vZQsUHm4YuJlKft90uhwlAlDsX0r5fI000ColMzN+Fe1Qx0c/i9eWZ00NlRe9mPC/TwdqOibNfErX/PSLZT/mz+TUcHpdjuIAGmIAqfEjjBgfGzCLCULK8iTGP01T4hC9dEMRMgceq6/+qZBmI/K114EQ6ZhUqY+SMedq0MONs6T7FBdLJ6BLc16ipYyCOwBkwKadfexU0BoU4zjiOI5Gzx+e/dsY/EdIBYVaD4jVV7/7YlByk2oeTamPkG3N5SS22ha3XSZb8Ld7g3EcYRxHtMd4ONJ3yGsIHiWkVe28t7fvewQAOJ/P8Ld703p5xQAwGcBTsOPgSskXSquUrY+W81UKMdnSiTjtQhYFcAL8t3uD8/kMyo4om+I3P359+FaQEShEAUxs6PqXGv+u625/3+D7+ffif70MHzQtkIHN6RaXUi0yWf3OIoX28/wHpmlClk3xvXdWkYjBLAQbgcYxuj62bYvTNK0WtvWL2jnmRxqrFBHjWm46j8oW0HFTxl/ZDwCA0+kEAIDDMDR2RI/rsu69sY3hU0DNPUWi/d7r62tTrhLr26WM/+l0UhNGnEA3OwFq/DGpAyjVUIrtQKlKhhrPK05y9tFNqSj+27adMaLXgbLxDnddRgBYkRxGdjLotI7UlIF7igeAa85fMv4rfqB1AsGdVNiJ8FOA4tkcMiew+kLXdaAU5GXN7gqNdNwZQ0BjYzT+VEFSKUNohVfVPgobbkpejk70fY8SydE7gSom+6GIMWX+1E6ez2e+eNw46pb1d6JFAH3fwzAM0LatpwKkZj7awZtL+qZpAuwBmuHuBNTkqcnkq/5u7D+X0mf53dW+CV1oXAZW/BifhP9hGAokBjIGaF56ywmkdQCp05n+7UQ4ioOiw4ayMcrmhMGKPE6HsBMigpzmt1bvpf+bTuxyg2wiFv3jxp9GB1fjf/Fsj9OYbC3KbVyX1griCx9Tg/EHfdsfqzae6QXmNk4G/CNc89ELZqrmhq9vvDitaYRo83JdLqw++Nk8nU43AA0KGYRpmiScL/Qj3J4R2b41YSbkfnMTAxqGYWEg07I673THPJDKM9N+hWH+Vh4bpRBShYsKKOq9GvOt6xkjssVO2Q3jb8mG8q8FbOFfYHclslfkY071lkcCzPg7pLX2zZdUNUPxQvVStd90ves6eH19tbCRLu2+f5djg2OEpn6ordlvq/XtDRABaBdLxYnhXi4dk3OvBOj7fj7Mbsv4r5k/7Dy/536WDD1UjufNFWCmaZrfn7tp5Zh012lEdlvoQ0hYlvkyfMC/8L9FOZwuWthmQzFTAW740eHfnrXljWyo8Ue25KWMP2f+6GwrnEjY/GrbFtWiNM0mKAfL8W57XZErqmtt2xId8Nmpu8i3GyOBrutmjDfDfdz7vrcoEfXLLEStAtKlT1SnZMYZisWFYxfUM9szf5/fX7N+aaFUhd+qDRTYCjy0rVvXKbMDWFd63EozY2AGKU54OwAATjBwJpSZNZtzzxL+KU7CMrtoOrKKeqlDo07ab7HSLQqR1ol4O6iD5VhX65Gm6yb8E0fXhBhn20hAs0YQFC/fchjaK6iGyCzOK9RECigODBr+UuavwLVk/j798KvI6fteHE8a3pqu6xbplfH/1f0AuJ9rhKFSF7R4XAGet0kxIWU0EQBOfY/5KmiOzvNLjSTrT+YFf3nRlxIG7nyFCpXVXO6Fheuhijy6om3mxl+6Hl+W43yLBGYnoNrIsa8pHsCQDjdJCoiyO8aAEoW89safpnwocLquE5m/bPyTtNeYcuAMf+u6TiRFtH++gVl4SEzTVWqc27adjSb2iwF2WNROLybDwhl12nTo5qLp3EYaKVoYf4ecuF4HTYcquo61+nzrehqnq8c+tTM0HaRLXxF7uhsnh9Adk7yyZGTW+dxQSuuvPKZqHxpymnP+sRXYrAht284vPu6666a9GjpnEEps86LUIPGFPMhSTWOeY4obbmhkw5PyoT+Lti+ID2fL0gKlGfthyI0t1hR2OeE0jbl0PU0EsMq/Z6gOgtD5R7cqoO0qiGx1vZmqfcxtslkDCCVSDpSH32Q9IGgljkuFhMZpF4Ejmyq4wvYBIF/wlbDvz/yd52EzBZQS/0pi7nHIVx2UYSOYUA1RQriOapBtqn220z5Bjc9KIf52b1K52m5R5aUbi8COc2Y/FlJeVEpV5V8Y3i4DLRP/8nEcnPjwBV/K/OOkPPVkTLcIfDqdAh+zLuN/m/CE0YMt7EtOgJS25rChcgiMQslW3/d4q6qZ/4LTKYLxZBzHuX2k5Gtud9u2i8/VC9NtSkLTi47nnvcOr6hpONT8LscR9su5kMvk0qfi0LLdy/LCPO2lbaLjKenDNvbD9gMtsJgY+4HmR3+PLezT+VBz1Pc9ro+SzhlPahrPJ86+rjWqUswDSEEvGX/aB0yvuFjAKxrwTRii484VgRouN0zFI0Jb+Dc7gHRtpU7JxtjYG//0jiDmS9/fODpvg31u/Mn3nOWwD0j6QWA7fhfX7DbFKImWx0W1+4+uuvtV+8Ro44WXezWZrH4TJk1hf9yETYUEXxhmrDYhidiugpNy1aHTFy5t1TlKXc7fLuUZR3ebzNjXp7l8+rZtN12qg6jt8q3MO+wDvX4QTEael1jmkn/g//D9/HvlBOyrfWIYGf1uw+YGyJSv1IZTUgRqUKVdk1ROp5Ng4FKdcirjX9oHQBx7Ikd1vTc9znzL+NtjP/743jF5gcfFvt0eEpvqIJvTWS3HNXwIs38nZNwKjlt4u1pYpTtrpRxMk7zSJGUlS6rTFd3uv1UhoZPbuS5NuvOB9Ph32wkfV8ZxRF31jHu1Tyln8Jf/cKAQtpRjnxt/tXdimibrsdiZAtILPzxK6oQdOwzPiqZpWlUWqEhAMxEaBYgNumPg5zWYPjs2JfbJtlaaMtrlPB6zRDEU/9v7AGKvIc33R55GUONmx/y3TphMbYR10XLJj0W9WC8oc+xzgsOZ/6/uh3Nq8RBLiTmL9t94kQ5U38+/V+22r3WOm1LYf49jIY/sc1fUrbwoNWTsNNFEhuCCtviX9SCJ08XP/n2V7lTHmdvl/I/ZNzvajVueR0CGTAOZnMA0TbvSPgEcgJ9cz6SBRUool9Ct5oYQzDLnf2zSgVtSPpdFuJIYkb2i+uRFlwtjx2zrGcrQ0ocIJZ6XeUMhX/Nyz/lfEoxnDOJ08ajcK0NXTJFAZgfgPkCMAWXKF0IzTdPKCdB/bzP/nApgCr23WPUj5EplXJkiAd2iWKhzi1zbzJm++YFIUedltZtcl+5cM/9HxM+x2aczKfrqnqLiTkAisMvdytb3DYy2YM9E5QMWZTLQjfXTtuR6+HUVadekbhezUhaXhbGQ+M/9TOy2bVF3ro7aUauODNfj/ythb6sv5fdVtzgMHgU1wbf0+ylAzInI8eDz6hRi94srwTiOWuP/q/uR7Hm1tF3KKbljPyz7Nx2nTI/5iHy8wxfBYok659+mJqMCZEoBhWLzlZHnBjd3AtLBeXJ4HK+t9AHguvYkfHg6WoyJxvg/C75z9zNlRmH9Gwf3G9jL9/Nv7asM8Sl9zL0I9lgPQQ83R+u+87woNWg8Rxrq+Fz7tuafT95nOibV+LvM2SXi7vJQ5dd2D6jnnxziA/yrGbxctc4556Dcsdc5Ac1xwvgIfQrF/nUPVpGNf8rnEXwFJ1FqeambBC8DDZ9DjMWqSmXS1eDbj9H1r+QEXJ4oFRb/Fy3rtik9Di3cEeqZf8XZM0b0UfYB4Abgb59nrcvWPaUn/2RVRXQPmy9IDw0DuJaGckeQqm24jjxmYxwf+7K+vQwfi8VeuJ2rUzYZerbo4pL01F1LIHovUiCAvBDmtwiWMy9ZF3wfTTSlck3aJqzxn3ABmHIxgfFXqQLwzZ1tuTmXl+EDwVsRqeEN+cxg13tV4/9oktvQIQO5qRQz7jDk8X5VHoNkHuJ1ZoE7/spoeKsxr5LOAakUVK70T5VHkTx26aA34D75KF4ieSniMX0BnVmVKk5+gJ55lfv8qypVCjOe1bhWeQrJ8PjHKlWqVKlSpUoVjfwHayNAk4W2lYEAAAAASUVORK5CYII=", My = "" + new URL("../assets/x11-sprite-monster.CQ0rjkuc.png", import.meta.url).href, Cy = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJAAAAAwCAYAAAD+WvNWAAAE20lEQVR42u1c7ZKrIAwNTt9LeDL1ydQn4/4xTjY3+NEaSHbLTGcr1e054eQDpAJ827dpt77v8zAMeRiGvHVl7Me/+JKuxfNbtHme7353pnwOOP24RtP273x2di49puN4F9+LGzulFKQTY4wwjiP0fZ9jjBBjzOM47p+v6xo2Q+a+73/0UxHhMen/0bb/81gr8MkAEAjfHTPyQBwoIo4LsW/9QUtA+L3DMORlWbhNRUHEGGGaph/n0GvWdQ10HD6xfSh57bIsME3T/vkwDDnGCMuyQIxxHxwEhX0AAEgUz6ef4/GZwTQi0TiOovE3g8MwDLAsC6zrCn3f/zcQxOgAAHyAdntKgrsbdej19HvGcQR0XG7zcRz3MaHnvSvajwREjylgBIpCQkFQYdGIRY+PxIOD9rSA0JjU+PSYi17iciZ6DSfA6Ij4ERPFjFyobT8UDtyNpl0hvENKKSBwFAASWJZlFxIVCBobX1IaRKCcpIZ45nn+LxJw3Gh0jvmKaDaDn/Z9knolwXDHpoJHQUl25320H3HfrYPCUfri3suB88h0pV2IRI+nMOTEIww1PMd0lHKPvPwp/LQepSkUswOPPKX3d6L/Ozw6SfkkUoQrnlBSOY8667rCNE37e8n478wEztJwSilIKZdHHu69JVFJTvX0jAzTF7UHFQ+3+VHUKYmHjEFAwWCB/VENhJGHe4DkhVIdwQfrJLyrzWBoHUELYCyWpRRAa42zwp/UbaqpuFTPHY3HEX4+DmwG+vksrLSGgCGUguTGx4E5CPEShqwppNIMR5osUFGd1UIFLirrQBQzFQsvpGndWgP72UW5VCfxviOwFyJRFfGU1oKucrHAA/GmlC5j18TdPRGhjmogPiU21MKdVWorPLCsuCMeTdzhU08orZuUZgSGItBtLi1SmHXM4UkiV0KoVHi2FpBXHhYwv7RJ8vUIjEhIZPubLYjoKgeh0MVBMcFDwivYvG0Ke6ewJjcDSySCpShknYMFvF3NAcIIhOsOfPUTGm77uDtZELD/SbyPCSilFPjWCX6/hd+ZtzYQpa0sZ8sUrSKoBbxqWyeuTjFrr07/Nuyt8Xa1PYOT7PvedDqQagqK3VIN1wJv15JsjLF4Y9V6XWEB99WFUE28oSbBs/029O6w1TUhi7hb4u1aejElZEU8vw23Nt5qAiqtT1hv3nDXxqsqIFpMH214slZEe8PdEm+zCFTIyeY92gvukohcFdFSkcc3OwlL7GZqCY+4b2D2UQMhoZIns7BqTjyecEuY6funxVNFQJifjzZ5W0wFXnFTzDXwvloS9DQb84ab71XXSrWvlgStbSr7ALvZwl8bq7qAeF4WPDd4EIx17K3s3Gwl+uli7ou9Ddauhld4bEfYrS18XsCqNg5VaiC6pcCL9/LfXVnG3xJrp+0VdBeip20bnvGznaDZpYCk2YDH2ZYn/C3wdjVIeRSPNDBeNtLXxKsiIJqP6eNdvDXEbp0D2rsF3k7bC7w26RcmViNQ6Rcx2jMwtVlYSimwp4q6TF/eZo8t8KqmMDJzcScebxzmecbHL1d9iohqET1Nk9vCmXFwlXJrYlZdSHzyR/wtBoSuBXngQZ8dtKWzrPW4vSoC+rb24gfy1H13KcxzI14M2l6sVb+5H4Avhy+Hv+0FXx6n7R/TxFVLNfJEQgAAAABJRU5ErkJggg==", Ry = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAASAAAAAwCAYAAACxIqevAAAIBklEQVR42u1dWXbsKgzEd33Zx10GyTKyj7c/7kfifhhrBAnobukcn87goexGRUkInFJYWFhYWFhYWFhYWJiJlZRKSanEkwgLexKHFe+bUzm3+vfAPw9//dn+LLUjmn2Ye8NGGubx1df+Sk7lPPY8d/v76DVQx8w/56wxeD43y2uUlMox0ednPKOwlY5dUimlv9ccPV7TO156/VRtgl6zJoBLj8uEOL2K4oIv0dfT4P/OH1MUTo+SsTpf2BuSUC/xeJBPt7MLyaIlsBGiofBo9tHi5/4GkZ8H+fTgDwtDcwmi3qzY9o4m+IUkVPIvcTaKCFVahvg59SJx/IcyrBQRid8wiT1LfYV6evG8ySgJzVI9avwCEjr3o8jHijyp43ucGToGusa5X0tWns/f0tr7DAJ6M8IiHbjYhyweSojdJ+8VMtROZ600RsKxnZRSENGbhGJonqHsM9xLqjhEBZVC39/OivWmCgjls0vopMUfNqORTUzc1oli6TXPHEnbSFaQTzd+IBSzUG7aY0fwW4Zp4fRhtwY5m+TE+Z1TIZQqJyR03np/aOvFL8lPtaNZZvgzvPV0Mhr8EgLBckKP+y2pnEnq7/xRtKOF2/lPhGA2pOBJQK1SuVXLFpkjtQ5M1c7cHBdzsqIb5SE3IX5pY4bw30aWCl+xiw2H7xIacfkgMHR9R8d/NpaWOATmiNOGqvM9LMFwQ0TGqobB8Ex0nZqESl/tTPszVNSoLU1owyfu3rT1R+RzSfrRLquk9Cj+MEuFk2W9/40EZuaFIBIqBDml/z/b43vCk9GGitW3oESa4BqZ27mM7oEtQBSGWL25HFUie5Gy2ZqMsPzBDhW3ovAKIRcoBFt5bxwRPX5u8yAJDuUsGhVGFD2KU/sMrPBjUz56jC1cNCbLFcSwFRlx5PNMRIQpHOoep4+QIUnjG0kieSTvBkTN8r5gYJ7dlBCXmOOF4afajYWNVl6Lw6vy5OEV1JAwlbDN/CMBibSJTY6IZmLnlBCoioQVxFzuaTSHJcmhYfVAZJFiwkeu2NCQycO0BN5LkJb4tSHYSrXifm1WIeS9wrHbyBBDQFxINjUHlK6kghbtlXs4Rqo9QcJ6tNFxlcyaMI4kuQTnmTQq6Ny/ViJQoppSKuf/6s/e0bOVs9bb+3iavM+uOSGUSPKdVERqaeH8Ku75SsJiqv7H8juT1jFRf2dJtxphu5C143fUzt/qIo8CEN4k/M8dgj0hAXHhI7sBimJ1zgpqrC3mS16IqCmyTlBrcg8WyWCwhsrgfi7kIMQPqQdONZ2bNf5ZhhZZeuDXJGh3HBXrJqHiN5zNKoKC/50Lf6XFjEvwG4QZVslZiii0+FtVo/0/2F6T30JyI/gt8mGuCmiVYnBRc3mN8rn0KlzolZERs4zX2HgT/e2ZaxOqaSxP1XufKCEl//COUlkRhj0ZAVGJ2ZFtShI6X5PkoMzVhpNONUHUwutStSNdXsRL1VELx0uGysmixJJKN4mmOQvLafFr7bB0atEFjzkLeku+lOMrHSfu4/j5+fxUPcTjd0H03+Nd1c8ngwW4p8sOn81new+Di7pDjnEuhA7hh87fLjSPfXf1c7HCD91Djb9uv6dz/v3679A6NXVMfQ/g8/nFxy0w77UIPYd/qaLgRmG2UUBM4eFtS8xIkrMaassDWCVKfR/Zr6qby/tAy6pqVAwafjmrUO7c0tfraEMnMARLa3J3Zuf3wC8NvXZLQEsxk0PYE+aHUQR0wZIAAsowCVEVvqMNFzs3hl+LAyxUnISfIqfv/EF+948h+5TcVlH0yHN5YvUjorz3nDCyijvLcz4ezoydi8VHzAeDCMgVN5B4pvBrek2uhKCnV8aKEVlsBR89kswJkxCHp+NHjdFOpKko5JuFDXQ8hgRb5YPNx+J6dE3PKjmXFL8k3OTISRUiMktc3Gajj6otRiV5Lba/mrRiaQ+kd4OmZ1Bx/oovGs3rYAuMZfjeoHyQVz5Fi1+lgpT3JVFAOzjxqhKPFcrpz7sSEDaK0pKSVo6b48RGd+rRttz0Lp/N/5U90HGkw2o074b/83c7KkLJd/IEz5V+RqBuRJTgZ+NWxY0UA0Lzx3qfP7Qved40fzoQ10ZC7UgbUubXAN5hNrF0EmkbdpFLlU6siIaeqQh/ZvAn2eTWXgXErfQoydFA+7UTXaFjdkv6osWYQTavn6eCnBZyTIiAsIYyS+5TKzGy+DO91rMFAY3mMTTXl76kcFenluIPe5GkmKR+iiIbbkH2GQoIWrcZ3AfBT63DTFVMQ2s5e6kAyXeibYce+Gf6RhDTiygfqiGPvo7Zew4Y9yYMboIlN19MSkCjyq13lULJcSteMb0qjxT2RgQkfqle8ZldfXkVT9G/Dueh/hSz3C+jggPv0moX9Jc6OYSfIyYP/N3fWxBRmAUxaF8ouEL9iELP1B/CWKmHZ8QfqYywtyE7LnwZ6Y3FdUIOC9tLr00t1TGCf0V9UiiisCAggjyoXNFuzjeCfwfy8bY/4XZhXnL8LPY8P61kOrTEhGUIwBUaShQbRRwa/D3LaayaxhFzysKGYnSvBmShgERvXbVWcAmvMWrDL2iW+yj+Wepn5G0dEboFkbwkfpXjepYRpOb980n2eh/p8L12lcWwsLBO9TJKPtjL+zzxX4bUhTkZbOi+HV5f0aFo8Ie6CQuVJiAIa8eoc0AQaVgrq1mOPYM0gpjCwhY61G4OuDshxChYWJiheSwCHxYWFhbmYP8A30eM9u9EhssAAAAASUVORK5CYII=", Ly = {
    "x11-sprite-plane.png": xy,
    "x11-sprite-chopper.png": Ey,
    "x11-sprite-train.png": Ay,
    "x11-sprite-ship.png": Py,
    "x11-sprite-monster.png": My,
    "x11-sprite-tornado.png": Cy,
    "x11-sprite-explode.png": Ry
  }, jd = [
    Tv,
    Iv,
    zv,
    Jv,
    oy,
    my,
    Ty
  ];
  function Iy(t) {
    const e = t.sheet ? Ly[t.sheet] ?? t.sheet : "";
    return {
      ...t,
      sheetUrl: e
    };
  }
  const Oy = jd.map(Iy), Fy = Object.fromEntries(jd.filter((t) => t.engineType != null).map((t) => [
    t.engineType,
    t.id
  ]));
  function Gd(t, e) {
    return t !== "classic" ? null : Oy.find((n) => n.id === e) ?? null;
  }
  function Ny(t, e) {
    const n = Fy[e];
    return n ? Gd(t, n) : null;
  }
  function Dy() {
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
  function Uy(t) {
    return t.zoom * t.tileWidth;
  }
  function $y(t) {
    return t.zoom * t.tileHeight;
  }
  function By(t, e) {
    return t.frames.find((n) => n.index === e) ?? t.frames[0];
  }
  function Na(t, e) {
    const n = By(t, e);
    return {
      ...t.defaultMeasurements,
      ...n == null ? void 0 : n.measurements
    };
  }
  function jo(t, e) {
    return e === mc ? Dy() : Gd(t, e);
  }
  function Wy(t, e) {
    var _a2, _b2;
    const n = jo(e.packId, e.manifestId);
    if (!n) return null;
    const r = Uy(t), s = $y(t), a = e.xHot ?? ((_a2 = Na(n, e.frame).hotspot) == null ? void 0 : _a2.x) ?? 0, c = e.yHot ?? ((_b2 = Na(n, e.frame).hotspot) == null ? void 0 : _b2.y) ?? 0, u = e.scale ?? 1, f = n.frameWidth * r * u, h = n.frameHeight * s * u, [g, v] = t.worldPixelToScreen([
      e.worldX,
      e.worldY
    ]), y = {
      x: g - a * r * u,
      y: v - c * s * u,
      w: f,
      h
    }, _ = Na(n, e.frame), x = Object.entries(_).map(([m, T]) => ({
      id: m,
      x: y.x + T.x * r * u,
      y: y.y + T.y * s * u
    }));
    return {
      bounds: y,
      attachments: x
    };
  }
  function zy(t, e) {
    const n = /^#([0-9a-f]{6})$/i.exec(t ?? "#ffffff"), r = n ? parseInt(n[1], 16) : 16777215;
    return [
      (r >> 16 & 255) / 255,
      (r >> 8 & 255) / 255,
      (r & 255) / 255,
      e
    ];
  }
  function Hy(t, e) {
    var _a2, _b2;
    const n = e.devicePixelsPerTile() / e.tileWidth, r = [];
    for (const s of t) {
      const a = jo(s.packId, s.manifestId);
      if (!a) continue;
      const c = a.frames.find((L) => L.index === s.frame) ?? a.frames[0], u = {
        ...a.defaultMeasurements,
        ...c == null ? void 0 : c.measurements
      }, f = s.xHot ?? ((_a2 = u.hotspot) == null ? void 0 : _a2.x) ?? 0, h = s.yHot ?? ((_b2 = u.hotspot) == null ? void 0 : _b2.y) ?? 0, g = n * (s.scale ?? 1), [v, y] = e.worldPixelToDevice(s.worldX, s.worldY), _ = v - f * g, x = y - h * g, m = a.frameWidth * g, T = a.frameHeight * g;
      if (s.manifestId === mc) {
        r.push({
          x: Math.round(_ + m / 4),
          y: Math.round(x + T / 4),
          w: Math.round(m / 2),
          h: Math.round(T / 2),
          color: zy(s.tint, s.opacity ?? 0.7)
        });
        continue;
      }
      !a.sheetUrl || !c || r.push({
        sheetUrl: a.sheetUrl,
        x: Math.round(_),
        y: Math.round(x),
        w: Math.round(m),
        h: Math.round(T),
        srcX: c.atlas.x,
        srcY: c.atlas.y,
        srcW: a.frameWidth,
        srcH: a.frameHeight,
        opacity: s.opacity,
        rotation: s.heading
      });
    }
    return r;
  }
  const qy = (t) => t.flag === true || t.type === "boolean";
  function Vy(t, e = []) {
    const n = (r) => {
      const s = r.oneOf ? r.oneOf.join("|") : r.name.toUpperCase(), a = qy(r) ? r.type === "boolean" ? `--${r.name}` : `--${r.name} ${s}` : s;
      return r.optional ? `[${a}]` : a;
    };
    return [
      t,
      ...e.map(n)
    ].join(" ");
  }
  function Yy(t) {
    const e = t.startsWith("$") ? /^\$[0-9a-f]+$/i.test(t) ? parseInt(t.slice(1), 16) : NaN : t.trim() === "" ? NaN : Number(t);
    if (!Number.isFinite(e)) throw new Error(`${t} is not a number`);
    return e;
  }
  function jy(t, e, n = {}) {
    const r = {};
    for (const s of Object.keys(n)) if (!e.some((a) => a.name === s)) throw new Error(`${t} has no ${s}`);
    for (const s of e) {
      const a = n[s.name];
      if (a == null) {
        if (!s.optional) throw new Error(`${s.name} is missing: ${Vy(t, e)}`);
        continue;
      }
      if (s.type === "boolean") {
        if (typeof a != "boolean") throw new Error(`${s.name} is true or false`);
        r[s.name] = a;
      } else if (s.type === "number" || s.type === "integer") {
        const c = typeof a == "number" ? a : Yy(String(a));
        if (s.type === "integer" && !Number.isInteger(c)) throw new Error(`${s.name} is a whole number`);
        r[s.name] = c;
      } else r[s.name] = String(a);
      if (s.oneOf && !s.oneOf.includes(String(a))) throw new Error(`${s.name} is one of ${s.oneOf.join(", ")}`);
    }
    return r;
  }
  function Da(t, e) {
    return `commands.${t}.${e}`;
  }
  class Gy {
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
      const n = Xy(e);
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
        for (const [r, s] of this.aliases) s === e && this.aliases.delete(r);
        for (const [r, s] of this.shortcuts) s === e && this.shortcuts.delete(r);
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
      let s = n.args;
      if (r.args) try {
        s = jy(e, r.args, n.args ?? {});
      } catch (g) {
        return {
          handled: false,
          message: g.message
        };
      }
      const a = {
        ...n,
        ...s ? {
          args: s
        } : {},
        commandId: e,
        now: n.now ?? Date.now()
      };
      if (!this.isEnabled(e, a)) return {
        handled: false,
        message: `Command disabled: ${e}`
      };
      if (n.source === "llm" && this.requiresApproval(r, a)) {
        const g = await this.propose(e, a);
        return {
          handled: true,
          message: `Command proposal queued for approval: ${g.id}`,
          data: g
        };
      }
      const c = await r.run(a), u = this.normalizeResult(c), f = u.undo ?? ((_a2 = r.undo) == null ? void 0 : _a2.call(r, a));
      f && this.undoStack.push(f);
      const h = {
        command: r,
        context: a,
        result: u
      };
      return this.emit(h), u;
    }
    async dispatchShortcut(e, n = {}) {
      const r = this.shortcuts.get(Al(e));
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
      const s = {
        ...n,
        commandId: e,
        source: n.source ?? "llm",
        now: n.now ?? Date.now()
      };
      if (s.source === "llm" && ((_a2 = r.policy) == null ? void 0 : _a2.allowLLM) === false) throw new Error(`Command does not allow LLM proposals: ${e}`);
      const a = await this.preview(e, s), c = {
        id: Ky(e),
        commandId: e,
        label: r.label,
        labelKey: r.labelKey,
        icon: r.icon,
        actor: s.actor,
        reason: s.reason,
        context: s,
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
      const s = await this.dispatch(r.commandId, {
        ...r.context,
        ...n,
        source: n.source ?? "button",
        approvedProposalId: r.id
      });
      return r.status = s.handled === false ? "approved" : "executed", r.result = s, s;
    }
    subscribe(e) {
      return this.listeners.add(e), () => this.listeners.delete(e);
    }
    registerShortcuts(e) {
      const n = Array.isArray(e.shortcut) ? e.shortcut : e.shortcut ? [
        e.shortcut
      ] : [];
      for (const r of n) this.shortcuts.set(Al(r), e.id);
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
  function Al(t) {
    return t === " " ? "space" : t === "+" ? "plus" : t.split("+").map((e) => e.trim()).filter(Boolean).map((e) => {
      const n = e.toLowerCase();
      return n === "cmd" || n === "command" ? "meta" : n === "ctrl" ? "control" : n === "esc" ? "escape" : n === "space" ? "space" : n === "plus" ? "plus" : e.length === 1 ? e : n;
    }).sort((e, n) => Mu(e) - Mu(n) || e.localeCompare(n)).join("+");
  }
  function Xy(t) {
    return {
      ...t,
      labelKey: t.labelKey ?? Da(t.id, "label"),
      descriptionKey: t.descriptionKey ?? (t.description ? Da(t.id, "description") : void 0),
      groupKey: t.groupKey ?? (t.group ? Da(t.id, "group") : void 0)
    };
  }
  function Pu(t) {
    const e = [];
    return t.altKey && e.push("alt"), t.ctrlKey && e.push("control"), t.metaKey && e.push("meta"), t.shiftKey && e.push("shift"), t.key === " " ? e.push("space") : t.key === "+" ? e.push("plus") : e.push(t.key.length === 1 ? t.key : t.key.toLowerCase()), Al(e.join("+"));
  }
  function Mu(t) {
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
  function Ky(t) {
    const e = Math.random().toString(36).slice(2, 8);
    return `${t}:${Date.now().toString(36)}:${e}`;
  }
  function Jy(t, e, n = {}) {
    return {
      stream: t,
      timebase: e,
      devices: n,
      events: []
    };
  }
  const Qy = /* @__PURE__ */ new Map();
  function Go(t) {
    return Qy.set(t.name, t), t;
  }
  Go({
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
  Go({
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
  Go({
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
  const Xd = "command";
  Go({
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
  function Zy(t, e) {
    return t.subscribe(({ command: n, context: r, result: s }) => {
      r.source === "replay" || (s == null ? void 0 : s.handled) === false || e(Xd, "do", n.id, JSON.stringify(r.args ?? {}), String(r.source ?? ""), String(r.actor ?? ""));
    });
  }
  class eb {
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
      return (_a2 = this.stop) == null ? void 0 : _a2.call(this), this.stop = Zy(e, (n, r, ...s) => {
        this.events.push([
          this.now(),
          n,
          r,
          ...s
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
      const n = Jy(e, this.timebase, {
        [Xd]: {
          dialect: "command"
        }
      });
      return n.events = [
        ...this.events
      ], n;
    }
  }
  const qt = new Gy();
  let Kd = () => 0;
  function tb(t) {
    Kd = t;
  }
  const nb = new eb(() => Kd(), 1).attach(qt), Si = [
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
  ], Jd = Object.fromEntries(Si.map((t) => [
    t.id,
    t
  ])), Qd = 1023, rb = 816, sb = 0, ib = 2, ob = 20, ab = 48, Cu = 4096, Ru = 8192, lb = 42;
  function cb(t, e, n) {
    const r = Math.floor(e.length / n), s = (v) => v === sb || (v & (Cu | Ru)) === (Cu | Ru), a = (v, y) => {
      if (v < 0 || y < 0 || v >= r || y >= n) return false;
      const _ = e[v * n + y] & Qd;
      return _ >= ib && _ <= ob;
    }, c = [], u = [];
    for (let v = 0; v < r; v++) for (let y = 0; y < n; y++) s(e[v * n + y]) && (u.push([
      v,
      y
    ]), (a(v - 1, y) || a(v + 1, y) || a(v, y - 1) || a(v, y + 1)) && c.push([
      v,
      y
    ]));
    const f = c.length ? c : u;
    if (!f.length) return {
      ok: false,
      why: "There is nowhere here that can flood"
    };
    const [h, g] = f[Math.floor(Math.random() * f.length)];
    return t.setTile(h, g, ab), t.floodCount = 30, t.sendMessage(lb, h, g, true, true), {
      ok: true
    };
  }
  const ub = 5, db = 6, Lu = (t, e) => {
    try {
      return (t.getActiveSprites() ?? []).some((n) => n.type === e && n.frame !== 0);
    } catch {
      return false;
    }
  }, Iu = (t) => {
    if (!t) return 0;
    let e = 0;
    for (let n = 0; n < t.length; n++) e = e * 31 + t[n] | 0;
    return e;
  };
  function Ou(t, e, n, r) {
    if (!t) return n(), {
      ok: true
    };
    const s = Iu(t);
    for (let a = 0; a < e; a++) if (n(), Iu(t) !== s) return {
      ok: true
    };
    return {
      ok: false,
      why: r
    };
  }
  const Ki = {
    ok: true
  }, Pl = [
    {
      id: "monster",
      label: "Monster",
      make: (t) => Lu(t, ub) ? {
        ok: false,
        busy: true,
        why: "The monster is still about"
      } : (t.makeMonster(), Ki)
    },
    {
      id: "fire",
      label: "Fire",
      make: (t, e) => Ou(e, 40, () => t.makeFire(), "Nothing here will burn")
    },
    {
      id: "flood",
      label: "Flood",
      make: (t, e, n) => {
        const r = Ou(e, 20, () => t.makeFlood(), "");
        return r.ok || !e ? r : cb(t, e, n);
      }
    },
    {
      id: "meltdown",
      label: "Meltdown",
      make: (t, e) => e && !e.some((n) => (n & Qd) === rb) ? {
        ok: false,
        why: "There is no nuclear power plant to melt down"
      } : (t.makeMeltdown(), Ki)
    },
    {
      id: "tornado",
      label: "Tornado",
      make: (t) => Lu(t, db) ? {
        ok: false,
        busy: true,
        why: "The tornado is still about"
      } : (t.makeTornado(), Ki)
    },
    {
      id: "earthquake",
      label: "Earthquake",
      make: (t) => (t.makeEarthquake(), Ki)
    }
  ], Io = [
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
    const r = n.getBoundingClientRect(), s = r.width > 0 ? r.width : n.clientWidth, a = r.height > 0 ? r.height : n.clientHeight;
    if (s <= 0 || a <= 0) return;
    const c = n.width / s;
    if (typeof t.setScreenSize == "function" && t.setScreenSize.length >= 3) {
      t.setScreenSize(s, a, c, e);
      return;
    }
    const u = t.viewport.zoom;
    if (u <= 0 || c <= 0) return;
    const f = t.atlasTileWidth * 4 * t.zoom / c;
    t.viewport.setScreenSize(s, a), t.viewport.configure({
      tileWidth: 1,
      tileHeight: 1,
      screenZoomFactor: f / u
    });
  }
  function ks(t) {
    if (typeof t.cssPixelsPerTile == "function") return t.cssPixelsPerTile();
    const e = t.canvas;
    if (!e) return 0;
    const n = e.getBoundingClientRect(), r = n.width > 0 ? n.width : e.clientWidth;
    return r <= 0 ? 0 : t.atlasTileWidth * 4 * t.zoom / (e.width / r);
  }
  function fb(t, e, n) {
    if (typeof t.panToKeepWorldAtScreen == "function") {
      t.panToKeepWorldAtScreen(e, n);
      return;
    }
    t.viewport.panToKeepWorldAtScreen(e, n);
  }
  const Oo = 3, hb = 9, Zd = 2e3, ef = (t) => t >= Zd ? Math.min(10, t / 600) : Math.max(0.4, Math.min(1.5, t / 600)), tf = 10, pb = 4, mb = 2;
  let nf = tf;
  function gb(t) {
    nf = Math.max(3, Math.min(30, t));
  }
  const rf = (t) => t >= Zd ? nf : Oo, Fu = (t) => {
    const e = Math.max(0, Math.min(1, t));
    return e * e * e * (e * (e * 6 - 15) + 10);
  };
  function si(t, e = Oo) {
    if (t < 0 || t >= e) return 0;
    if (e <= Oo) return Math.sin(Math.PI * t / e);
    const n = Math.min(pb, e * 0.4), r = Math.min(mb, e * 0.25);
    return Math.min(Fu(t / n) ** 2, Fu((e - t) / r));
  }
  function sf(t, e, n = 0, r = Oo) {
    if (t < 0 || t >= r) return null;
    const s = hb * e * si(t, r), a = 1 + 0.25 * Math.sin(n * 2.399), c = n * 1.618, u = 0.6 * Math.sin(2 * Math.PI * 13 * a * t + c) + 0.4 * Math.sin(2 * Math.PI * 21 * t + 1.3 + 2 * c), f = 0.6 * Math.sin(2 * Math.PI * 11 * a * t + 0.7 + 3 * c) + 0.4 * Math.sin(2 * Math.PI * 17 * t + 2.1 + c);
    return [
      s * u,
      s * f
    ];
  }
  function gc(t, e, n = performance.now(), r = 0) {
    const s = ef(e), a = rf(e);
    let c = 0;
    const u = () => {
      const f = sf((performance.now() - n) / 1e3, s, r, a);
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
  function vb(t, e, n) {
    const r = [
      ...t.querySelectorAll("[data-shake]")
    ].map((s, a) => gc(s, e, n, a + 1));
    return () => r.forEach((s) => s());
  }
  const of = [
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
  ], Mi = [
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
  ], xs = 128, di = 960, af = 10, mt = {
    melting: false,
    rule: "melt",
    flow: -7,
    edges: "wrap",
    steps: 1,
    offset: 0,
    quakeEnergy: 10,
    quakeSeconds: tf,
    quaking: false
  }, Ml = /* @__PURE__ */ new Set();
  function yb(t) {
    return Ml.add(t), t({
      ...mt
    }), () => void Ml.delete(t);
  }
  const Ln = () => Ml.forEach((t) => t({
    ...mt
  }));
  function bb(t, e) {
    var _a2;
    const n = t == null ? void 0 : t.micropolis;
    n && (mt.melting = n.heatSteps > 0, mt.rule = n.heatRule === 1 ? "eco" : "melt", mt.flow = n.heatFlow, mt.edges = ((_a2 = Mi.find((r) => r.wrap === n.heatWrap)) == null ? void 0 : _a2.id) ?? "wrap", n.heatSteps > 0 && (mt.steps = n.heatSteps), Ln());
  }
  const Xo = (t, e, n) => Math.max(e, Math.min(n, Math.round(t)));
  function wb(t, e) {
    mt.flow = Xo(e, -xs, xs), t.micropolis.heatFlow = mt.flow, Ln();
  }
  function _b(t, e) {
    mt.edges = e, t.micropolis.heatWrap = Mi.find((n) => n.id === e).wrap, Ln();
  }
  function kb(t, e) {
    mt.steps = Xo(e, 1, af), mt.melting && (t.micropolis.heatSteps = mt.steps), Ln();
  }
  function Sb(t, e, n) {
    mt.offset = (Math.round(n) % di + di) % di, mt.melting && e && lf(t, e, mt.offset), Ln();
  }
  function lf(t, e, n) {
    e.tileRotate && t.rotateMapTiles(e.tileRotate), e.tileRotate = n, fi = n ? e : null, n && t.rotateMapTiles(-n), t.render();
  }
  let fi = null;
  function Tb(t) {
    fi && (fi.tileRotate = 0), fi = null;
    const e = t == null ? void 0 : t.micropolis;
    e && (e.heatSteps = 0), mt.melting && (mt.melting = false, Ln());
  }
  function xb(t, e, n) {
    const r = t.micropolis;
    mt.rule = e, !mt.melting && n && lf(t, n, mt.offset), r.heatRule = e === "eco" ? 1 : 0, r.heatFlow = mt.flow, r.heatWrap = Mi.find((s) => s.id === mt.edges).wrap, r.heatSteps = mt.steps, mt.melting = true, t.render(), Ln();
  }
  function Eb(t, e) {
    const n = t.micropolis;
    (e == null ? void 0 : e.tileRotate) && (t.rotateMapTiles(e.tileRotate), e.tileRotate = 0), fi = null, n.heatSteps = 0, mt.melting = false, t.render(), Ln();
  }
  const Ab = [
    1e4,
    1e5,
    1e6
  ], Pb = 2e9;
  function cf(t, e) {
    const n = t.micropolis, r = Math.max(0, Math.min(Pb, Number(n.totalFunds) + Math.round(e)));
    return n.setFunds(r), t.render(), r;
  }
  const Mb = 1e4;
  function Cb(t, e = Math.random) {
    const n = cf(t, Mb), r = e() < 0.25;
    return r && t.micropolis.makeEarthquake(), {
      funds: n,
      quake: r
    };
  }
  const hi = /* @__PURE__ */ new Set(), Cl = /* @__PURE__ */ new Set();
  function Rb(t) {
    return Cl.add(t), () => void Cl.delete(t);
  }
  function Lb(t) {
    return hi.add(t), () => void hi.delete(t);
  }
  function Ib(t) {
    mt.quakeEnergy = Xo(t, 1, 10), Ln();
  }
  function Ob(t) {
    mt.quakeSeconds = Xo(t, 3, 30), Ln();
  }
  let Jr = null;
  function Fb() {
    Jr == null ? void 0 : Jr();
  }
  const Nb = (t) => 2e3 + 400 * t, Nu = 1023, Du = 20, Db = 44, Ub = 56, $b = 2048, Bb = 4096;
  function Wb(t, e = Math.random, n = setInterval, r = clearInterval, s = () => Date.now()) {
    const a = t.micropolis, c = t.mapData, u = mt.quakeSeconds, f = 0.3 + 0.7 * (mt.quakeEnergy - 1) / 9;
    if (gb(u), mt.quaking = true, Ln(), a.makeEarthquake(), hi.forEach((k) => k(Nb(mt.quakeEnergy))), !c) {
      const k = setTimeout(() => {
        Jr = null, mt.quaking = false, Ln();
      }, u * 1e3);
      return Jr = () => {
        clearTimeout(k), Jr = null, mt.quaking = false, hi.forEach((D) => D(0)), Ln();
      }, 0;
    }
    const h = [];
    for (let k = 0; k < c.length; k++) (c[k] & Nu) > Du && h.push(k);
    for (let k = h.length - 1; k > 0; k--) {
      const D = Math.floor(e() * (k + 1));
      [h[k], h[D]] = [
        h[D],
        h[k]
      ];
    }
    const g = 0.05, v = Array.from({
      length: Math.ceil(u / g)
    }, (k, D) => si(D * g, u)).reduce((k, D) => k + D, 0), y = (k) => {
      let D = 0;
      for (let M = 0; M * g < Math.min(k, u); M++) D += si(M * g, u);
      return f * (k >= u ? 1 : D / v);
    }, _ = s();
    let x = 0, m = -1, T;
    return Jr = () => {
      r(T), Jr = null, mt.quaking = false, hi.forEach((k) => k(0)), Ln();
    }, T = n(() => {
      const k = (s() - _) / 1e3;
      if (k - m >= 0.8 && k < u) {
        m = k;
        const M = si(k, u);
        Cl.forEach((I) => I(M));
      }
      const D = Math.floor(h.length * y(k));
      for (; x < D; x++) {
        const M = h[x];
        if ((c[M] & Nu) <= Du) continue;
        const I = e() < 0.15 + 0.3 * si(k, u);
        c[M] = I ? Ub + Math.floor(e() * 8) | $b : Db + Math.floor(e() * 4) | Bb;
      }
      t.syncMapViews(), t.render(), k >= u && (r(T), Jr = null, mt.quaking = false, Ln());
    }, 100), Math.floor(h.length * f);
  }
  let Ua = false;
  function zb() {
    if (!Ua) {
      if (qt.get("sim.toggle-pause")) {
        Ua = true;
        return;
      }
      qt.registerAll(Hb()), Ua = true;
    }
  }
  function Hb() {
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
            oneOf: dc.filter((t) => !t.disabled).map((t) => t.id)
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
        enabled: pn,
        run: (t) => {
          const e = t.simulator.micropolis, n = t.simulator.micropolisengine, r = t.args, s = e.getTile(r.x, r.y) & 1023, a = n.WORLD_W, c = n.WORLD_H, u = Xg(r.tool, r.x, r.y, (v, y) => v < 0 || y < 0 || v >= a || y >= c ? null : e.getTile(v, y) & 1023), f = e.doTool(jg(n, r.tool), r.x, r.y);
          t.simulator.render();
          const h = Qg(n, f, r.tool, s, u);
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
        enabled: $a,
        preview: ({ simulator: t }) => ({
          label: (t == null ? void 0 : t.paused) ? "Resume simulation" : "Pause simulation"
        }),
        run: ({ simulator: t }) => {
          t && t.setPaused(!t.paused);
        }
      },
      ...cr.map((t) => ({
        id: `sim.speed.${t.id}`,
        label: t.label,
        description: `Run the city at ${t.label}: about ${Math.round(Ed(t))} steps a second`,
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
        enabled: $a,
        run: ({ simulator: e }) => {
          e && (e.setSpeed(t), e.setPaused(false));
        }
      })),
      ...Pl.map((t) => ({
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
        enabled: pn,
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
            oneOf: Si.map((t) => t.id)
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
        enabled: pn,
        run: (t) => {
          var _a2;
          const e = (_a2 = t.simulator) == null ? void 0 : _a2.micropolis, n = t.args, r = Jd[n.option];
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
            oneOf: Io.map((t) => t.label.toLowerCase())
          }
        ],
        policy: {
          risk: "reversible",
          allowLLM: true
        },
        enabled: pn,
        run: (t) => {
          var _a2;
          const e = (_a2 = t.simulator) == null ? void 0 : _a2.micropolis, n = t.args, r = Io.find((s) => s.label.toLowerCase() === n.level);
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
        enabled: pn,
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
          t && t.setTileSet((t.tileSet + 1) % lr.length);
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
          t && t.setTileSet((t.tileSet + lr.length - 1) % lr.length);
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
            oneOf: lr.map((t) => t.id)
          }
        ],
        policy: {
          risk: "safe",
          allowLLM: true
        },
        enabled: $a,
        run: (t) => {
          const e = lr.findIndex((n) => n.id === t.args.set);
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
            oneOf: of.map((t) => t.id)
          }
        ],
        policy: {
          risk: "destructive",
          allowLLM: true,
          requiresApproval: true
        },
        enabled: pn,
        run: (t) => xb(t.simulator, t.args.rule, t.tileRenderer)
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
        enabled: pn,
        run: (t) => Eb(t.simulator, t.tileRenderer)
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
        enabled: pn,
        run: (t) => Sb(t.simulator, t.tileRenderer, t.args.offset)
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
        enabled: pn,
        run: (t) => ({
          handled: true,
          message: `Funds: $${cf(t.simulator, t.args.amount).toLocaleString()}`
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
        enabled: pn,
        run: (t) => {
          const e = Cb(t.simulator);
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
        enabled: pn,
        run: ({ simulator: t }) => {
          var _a2;
          const e = t.micropolis, n = ((_a2 = t.micropolisengine) == null ? void 0 : _a2.WORLD_H) ?? 100, r = Pl.map((s) => [
            s.label,
            s.make(e, t.mapData, n)
          ]).filter(([, s]) => !s.ok).map(([s, a]) => `${s}: ${a.why || "not now"}`);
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
        enabled: pn,
        run: (t) => ({
          handled: true,
          message: `${Wb(t.simulator).toLocaleString()} tiles going`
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
        enabled: pn,
        run: () => (Fb(), {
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
        enabled: pn,
        run: (t) => Ib(t.args.energy)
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
        enabled: pn,
        run: (t) => Ob(t.args.seconds)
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
        enabled: pn,
        run: (t) => wb(t.simulator, t.args.flow)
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
            oneOf: Mi.map((t) => t.id)
          }
        ],
        policy: {
          risk: "reversible",
          allowLLM: true
        },
        enabled: pn,
        run: (t) => _b(t.simulator, t.args.edges)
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
        enabled: pn,
        run: (t) => kb(t.simulator, t.args.steps)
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
        run: (t) => Ji(t, -1, 0)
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
        run: (t) => Ji(t, 1, 0)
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
        run: (t) => Ji(t, 0, -1)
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
        run: (t) => Ji(t, 0, 1)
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
        run: (t) => $u(t, Uu(t, 1.025))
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
        run: (t) => $u(t, Uu(t, 0.975))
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
        enabled: pn,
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
        enabled: pn,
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
  function $a(t) {
    return !!t.simulator;
  }
  function pn(t) {
    var _a2;
    return !!((_a2 = t.simulator) == null ? void 0 : _a2.micropolis);
  }
  function hr(t) {
    return !!t.simulator && !!t.tileRenderer;
  }
  function Ji(t, e, n) {
    var _a2;
    const { simulator: r, tileRenderer: s } = t;
    if (!r || !s) return;
    Or(s, false);
    const a = ks(s);
    if (a <= 0) return;
    const c = 48 * Number(((_a2 = t.args) == null ? void 0 : _a2.scale) ?? 1);
    s.panBy(e * c / a, n * c / a), r.render();
  }
  function Uu(t, e) {
    var _a2;
    const n = Number((_a2 = t.args) == null ? void 0 : _a2.factor);
    return Number.isFinite(n) && n > 0.5 && n < 2 ? n : e;
  }
  function $u(t, e) {
    const { simulator: n, tileRenderer: r } = t;
    !n || !r || (r.zoomBy(e), n.render());
  }
  let Qi = K("road"), bs = K(null), Ba = K(null), Wa = K(0), Qs = K(0);
  const Rt = {
    get activeToolId() {
      return o(Qi);
    },
    get toolRevision() {
      return o(Wa);
    },
    setActiveTool(t) {
      var _a2;
      ((_a2 = Pi[t]) == null ? void 0 : _a2.disabled) || o(Qi) !== t && (o(Qi) === "query" && ee.clearZoneStatus(), C(Qi, t, true), C(Ba, null), C(Wa, o(Wa) + 1), lv(t));
    },
    get hoverTile() {
      return o(bs);
    },
    get hoverRevision() {
      return o(Qs);
    },
    setHoverTile(t) {
      var _a2, _b2;
      if (t === null) {
        o(bs) !== null && (C(bs, null), C(Qs, o(Qs) + 1));
        return;
      }
      const e = Math.floor(t[0]), n = Math.floor(t[1]);
      ((_a2 = o(bs)) == null ? void 0 : _a2[0]) === e && ((_b2 = o(bs)) == null ? void 0 : _b2[1]) === n || (C(bs, [
        e,
        n
      ], true), C(Qs, o(Qs) + 1));
    },
    get lastToolFeedback() {
      return o(Ba);
    },
    setLastToolFeedback(t) {
      C(Ba, t, true);
    }
  }, uf = "" + new URL("../assets/all.BfktESpU.png", import.meta.url).href;
  var qb = ae('<canvas class="tileview-canvas svelte-1ogsnyu" tabindex="0"></canvas>'), Vb = ae('<div class="renderer-problem svelte-1ogsnyu" role="alert"> </div>'), Yb = ae("<!> <!>", 1);
  function jb(t, e) {
    _t(e, true);
    const n = {
      ...Yo
    }, r = [
      {
        url: uf,
        tileCount: 960,
        tilesPerSet: 960,
        rowsPerSet: 32
      }
    ], s = 16, a = 16;
    let c = K(null);
    const u = new rc("TileView.svelte:");
    let f = null, h = K(null);
    function g(O) {
      switch ((O ?? "").toLowerCase()) {
        case "webgpu":
        case "gpu":
          return "webgpu";
        case "webgl":
        case "webgl2":
        case "gl":
          return "webgl";
        case "canvas2d":
        case "canvas":
        case "2d":
          return "canvas";
        default:
          return null;
      }
    }
    function v(O) {
      return O.addEventListener("wheel", Cn, {
        passive: false
      }), {
        destroy: () => O.removeEventListener("wheel", Cn)
      };
    }
    let y = K(0), _ = null, x = null, m = null, T = false, L = false, k = K(false), D = K(null), M = null, I = false, N = false, B = K(false);
    function z(O) {
      return O instanceof kl || O instanceof _l || O instanceof Id ? O : null;
    }
    let pe = true, be = 0, ke = null, te = false, me = null;
    function ie(O, H) {
      if (!te || !me) return [
        O,
        H
      ];
      const de = O - me[0], xe = H - me[1];
      return Math.abs(de) >= Math.abs(xe) ? [
        O,
        me[1]
      ] : [
        me[0],
        H
      ];
    }
    function Z(O) {
      if (!te || !Se) return O;
      const H = O[0] - Se[0], de = O[1] - Se[1];
      return Math.abs(H) >= Math.abs(de) ? [
        O[0],
        Se[1]
      ] : [
        Se[0],
        O[1]
      ];
    }
    let _e2 = K(false), G = [
      0,
      0
    ], ce = [
      0,
      0
    ], Se = [
      0,
      0
    ], Ce = false, we = false, q = false, re = false, Te = false, Ee = false, le = 0.05, Ne = null, Ve = 1e3 / 60, Ye = [], Q = null, U = 0;
    const ne = {};
    let Y = null, Oe = null, Ie = "";
    function dt(O) {
      if (!o(c)) return [
        0,
        0
      ];
      const H = o(c).getBoundingClientRect();
      return [
        O.clientX - H.left,
        O.clientY - H.top
      ];
    }
    function J(O) {
      !m || !o(k) || !M || (Or(m, false), G = dt(O), te = O.ctrlKey, O.shiftKey !== o(_e2) && C(_e2, O.shiftKey, true), fb(m, M, Z(G)), It(), ot(), Ue());
    }
    let fe = 0, j = 0;
    function qe() {
      if (!o(c)) return {
        vx: 0,
        vy: 0
      };
      const O = o(c).getBoundingClientRect();
      return Fg(G[0], G[1], O.width, O.height);
    }
    function Ue() {
      if (fe || !(I || o(k)) || !m) return;
      const O = qe();
      !O.vx && !O.vy || (j = performance.now(), fe = requestAnimationFrame(ze));
    }
    function ze(O) {
      if (fe = 0, !(I || o(k)) || !m) return;
      const H = qe();
      if (te && o(k) && Se && (Math.abs(G[0] - Se[0]) >= Math.abs(G[1] - Se[1]) ? H.vy = 0 : H.vx = 0), !H.vx && !H.vy) return;
      const de = Math.min(0.05, Math.max(0, (O - j) / 1e3));
      j = O, Or(m, false);
      const xe = ks(m);
      if (xe > 0) {
        const Qe = o(k) ? -1 : 1;
        m.panBy(Qe * H.vx * de / xe, Qe * H.vy * de / xe), o(k) ? M = m.viewport.screenToWorldTile(G) : (ce = en(), Rt.setHoverTile(ce), _n(ce[0], ce[1])), It(), ot();
      }
      fe = requestAnimationFrame(ze);
    }
    function Je(O) {
      o(k) && (O && o(D) !== null && O.button !== o(D) || (C(k, false), C(D, null), M = null, window.removeEventListener("mousemove", J), window.removeEventListener("mouseup", Je), ot()));
    }
    function Ze() {
      window.addEventListener("mousemove", J), window.addEventListener("mouseup", Je);
    }
    function X() {
      return {
        source: "keyboard",
        simulator: Y,
        tileRenderer: m,
        tileLayersLength: r.length,
        args: {}
      };
    }
    function Ae() {
      return Ce || we || q || re;
    }
    function He(O) {
      const H = {};
      return Ce && ne.left != null && (H.left = O - ne.left), we && ne.right != null && (H.right = O - ne.right), q && ne.up != null && (H.up = O - ne.up), re && ne.down != null && (H.down = O - ne.down), H;
    }
    function je(O, H = performance.now()) {
      if (!m || !Y || O <= 0) return false;
      const de = He(H);
      if (Object.keys(de).length === 0) return false;
      Or(m, false);
      const xe = ks(m);
      if (xe <= 0) return false;
      const { screenDx: Qe, screenDy: Xe } = Lg(de, O, n);
      return Qe === 0 && Xe === 0 ? false : (m.panBy(Qe / xe, Xe / xe), It(), ot(), true);
    }
    function ct(O) {
      if (!Ae() || !m || !Y) {
        Q = null, U = 0;
        return;
      }
      Q = requestAnimationFrame(ct);
      const H = U;
      U = O, !(H <= 0) && je(Math.min((O - H) / 1e3, 0.05), O);
    }
    function wt() {
      typeof window > "u" || Q === null && (U = 0, Q = requestAnimationFrame(ct));
    }
    function Re() {
      Q !== null && typeof window < "u" && (cancelAnimationFrame(Q), Q = null), U = 0;
    }
    function $e(O) {
      Ot();
      const H = performance.now();
      ne[O] = H, je(1 / 60, H), wt();
    }
    function ut(O) {
      delete ne[O], Ae() || Re();
    }
    function Jt(O) {
      Ye.indexOf(O) < 0 && Ye.push(O), Ne === null && (Ne = setInterval(sn, Ve));
    }
    function yt(O) {
      O === null ? Ye = [] : Ye.indexOf(O) >= 0 && Ye.splice(Ye.indexOf(O), 1), Ye.length === 0 && Ne !== null && (clearInterval(Ne), Ne = null);
    }
    function sn() {
      if (!m || !Y) return;
      const O = X();
      Te && qt.dispatch("view.zoom-in", O), Ee && qt.dispatch("view.zoom-out", O);
    }
    function It() {
      const O = m == null ? void 0 : m.viewport;
      if (!O) return;
      const H = `${O.panX},${O.panY},${O.zoom},${O.screenWidth},${O.screenHeight},${O.screenZoomFactor}`;
      if (H === Ie) return;
      Ie = H;
      const de = m ? ks(m) : 0;
      de > 0 && ee.setMapView(O.panX, O.panY, O.screenWidth / de, O.screenHeight / de), ee.bumpMapCameraRevision();
    }
    zb(), ht(() => {
      ee.mapRevision, L && m && ot();
    });
    async function Xt(O) {
      var _a2, _b2;
      const H = Y == null ? void 0 : Y.micropolisengine;
      if (!H || !Y) return null;
      let de = [
        ...O
      ];
      for (; de.length && o(c); ) {
        const xe = Fd(o(c), {
          prefer: de
        });
        if (xe == null) {
          console.warn(`TileView.svelte: this browser offers none of ${de.join(", ")}`);
          break;
        }
        try {
          return await xe.renderer.initialize(o(c), xe.context, Y.mapData, Y.mopData, H.WORLD_W, H.WORLD_H, s, a, r), {
            renderer: xe.renderer,
            backend: xe.backend,
            webglContext: xe.webglContext
          };
        } catch (Qe) {
          const Xe = de.slice(de.indexOf(xe.backend) + 1);
          console.warn(`TileView.svelte: the ${xe.backend} renderer did not start${Xe.length ? `, trying ${Xe[0]}` : ""}:`, Qe), (_b2 = (_a2 = xe.renderer).destroy) == null ? void 0 : _b2.call(_a2), de = Xe, C(y, o(y) + 1), await bi();
        }
      }
      return null;
    }
    function it(O, H, de) {
      m = O, x = H, _ = de, console.log(`TileView.svelte: using ${H} tile renderer`), ui.backend = H, ui.forced = f !== null, O.zoomMin = 1 / 64;
      const xe = z(O);
      xe && (xe.onNeedsRender = () => ot()), (O instanceof kl || O instanceof _l) && (O.onFailure = (Qe) => void mn(O, H, Qe), O.failure !== null && mn(O, H, O.failure)), Y && qt.setDefaultContext({
        simulator: Y,
        tileRenderer: O
      });
    }
    let dn = false;
    async function mn(O, H, de) {
      var _a2;
      if (!(dn || O !== m)) {
        dn = true;
        try {
          const xe = Ge(), Qe = O.tileLayer;
          L = false, m = null, (_a2 = O.destroy) == null ? void 0 : _a2.call(O);
          const Xe = f ? [] : fo.slice(fo.indexOf(H) + 1);
          if (console.warn(`TileView.svelte: the ${H} renderer failed (${de})${Xe.length ? `; moving to ${Xe[0]}` : ""}`), !Xe.length) {
            C(h, `The ${H} renderer stopped working: ${de}`);
            return;
          }
          C(y, o(y) + 1), await bi();
          const Nt = await Xt(Xe);
          if (!Nt) {
            C(h, `The ${H} renderer stopped working, and no other would start. (${de})`), console.error(`TileView.svelte: no renderer would start after ${H} failed`);
            return;
          }
          it(Nt.renderer, Nt.backend, Nt.webglContext), Nt.renderer.tileLayer = Qe, xe && (Nt.renderer.zoomTo(xe.zoom), Nt.renderer.panTo(xe.panX, xe.panY)), L = true, Ft(), ot(), st();
        } finally {
          dn = false;
        }
      }
    }
    async function fn(O) {
      var _a2;
      console.log("TileView.svelte: initialize:", "micropolisSimulator:", O), Y = O;
      const H = O;
      if (tb(() => H.ticks), !Y || !o(c)) return;
      if (T && m) {
        console.log("TileView.svelte: initialize skipped (already initialized)"), Ft();
        return;
      }
      if (o(c) == null) {
        console.log("TileView.svelte: initialize: canvasGL is null!");
        return;
      }
      const de = g(new URLSearchParams(location.search).get("renderer"));
      f = de;
      const xe = de ? [
        de
      ] : fo, Qe = new URLSearchParams(location.search), Xe = (Qt, Tn) => {
        if (!Qe.has(Qt)) return Tn;
        const Xn = Qe.get(Qt);
        return Xn !== "0" && Xn !== "off" && Xn !== "false";
      }, Nt = Xe("pointer", true), vt = Xe("ghost", false);
      pe = Xe("ants", true);
      const Dt = Y.micropolisengine;
      if (!Dt) return;
      const Ut = await Xt(xe);
      if (!Ut || !o(c)) {
        const Qt = de ? `?renderer=${de} was asked for, and this browser can't run it.` : "This browser offers none of WebGPU, WebGL 2 or a 2D canvas.";
        console.error(`TileView.svelte: no map renderer: ${Qt}`), C(h, Qt, true);
        return;
      }
      if (it(Ut.renderer, Ut.backend, Ut.webglContext), C(B, Nt && z(Ut.renderer) !== null, true), vt) {
        const Qt = Math.floor(Dt.WORLD_W / 2), Tn = Math.floor(Dt.WORLD_H / 2);
        Mr = [
          {
            tileX: Qt + 3,
            tileY: Tn - 1,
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
      if (L = true, Ut.renderer.panTo(Dt.WORLD_W * 0.5, Dt.WORLD_H * 0.5), Ut.renderer.zoomTo(1), Ut.renderer.tileLayer = 0, Y.setTileSet(Dm()), ee.registerEarthquake((Qt) => gn(Qt)), ee.registerMapCamera({
        get: Ge,
        set: bt
      }), ee.registerMapPan((Qt, Tn, Xn) => {
        Xn ? vn(Qt, Tn) : (Ot(), m == null ? void 0 : m.panTo(Qt, Tn), ot());
      }), T = true, Ft(), st(), typeof document < "u") {
        const Qt = () => {
          const Tn = document.hidden;
          Y && Y.setPaused(Tn), Tn || requestAnimationFrame(() => {
            Ft(), ot();
          });
        };
        document.addEventListener("visibilitychange", Qt);
      }
      const Pn = (_a2 = o(c)) == null ? void 0 : _a2.parentElement;
      Pn && typeof ResizeObserver < "u" ? (Oe = new ResizeObserver((Qt) => {
        requestAnimationFrame(Ft);
      }), Oe.observe(Pn), console.log("TileView.svelte: ResizeObserver attached to parent."), requestAnimationFrame(Ft)) : (console.warn("TileView.svelte: ResizeObserver not supported or parentElement not found. Falling back to window resize."), typeof window < "u" && window.addEventListener("resize", kn), requestAnimationFrame(Ft));
    }
    function ot() {
      if (!L || !m || !Y || !Y.syncMapViews()) return;
      m.mapData = Y.mapData, m.mopData = Y.mopData;
      const O = z(m);
      O && at(O);
      try {
        const H = Vr();
        H && (m.panX += H[0], m.panY += H[1]), m.render(), H && (m.panX -= H[0], m.panY -= H[1]), It(), O && O.animating() && !be && (be = requestAnimationFrame(() => {
          be = 0, ot();
        }));
      } catch (H) {
        u.report(`render failed: ${H instanceof Error ? H.message : String(H)}`);
      }
    }
    let Wt = 0, wn = 0, on = 0, Wn = 0;
    function gn(O = 600) {
      if (O <= 0) {
        Wt = 0;
        return;
      }
      Wt = performance.now(), wn = ef(O), on = rf(O), Wn || (Wn = requestAnimationFrame(nt));
    }
    function nt() {
      Wn = 0, m && Rt.hoverTile !== null && !o(k) && (ce = en(), Rt.setHoverTile(ce), I && _n(ce[0], ce[1])), ot(), performance.now() - Wt < on * 1e3 && (Wn = requestAnimationFrame(nt));
    }
    let Fe = 0;
    function Ot() {
      Fe && cancelAnimationFrame(Fe), Fe = 0;
    }
    function vn(O, H) {
      if (!m) return;
      Ot();
      const de = m.panX, xe = m.panY, Qe = ks(m) || 1, Xe = Math.hypot(O - de, H - xe) * Qe / Math.max(1, Math.min(m.viewport.screenWidth, m.viewport.screenHeight)), Nt = Math.max(350, Math.min(1400, 350 + 450 * Math.sqrt(Xe))), vt = performance.now(), Dt = () => {
        if (!m) return;
        const Ut = Math.min(1, (performance.now() - vt) / Nt), Pn = Ut < 0.5 ? 4 * Ut * Ut * Ut : 1 - (-2 * Ut + 2) ** 3 / 2;
        m.panTo(de + (O - de) * Pn, xe + (H - xe) * Pn), ot(), Fe = Ut < 1 ? requestAnimationFrame(Dt) : 0;
      };
      Fe = requestAnimationFrame(Dt);
    }
    function en() {
      const O = m.viewport.screenToWorldTile(G), H = Vr();
      return H ? [
        O[0] + H[0],
        O[1] + H[1]
      ] : O;
    }
    function Vr() {
      if (!Wt || !m) return null;
      const O = (performance.now() - Wt) / 1e3;
      if (O >= on) return Wt = 0, null;
      const H = ks(m), de = sf(O, wn, 0, on);
      return H <= 0 || !de ? null : [
        de[0] / H,
        de[1] / H
      ];
    }
    let Mr = [], ds = [];
    function fs(O, H = []) {
      Mr = O, ds = H, ot();
    }
    function W() {
      return o(B);
    }
    let ue = false;
    function De(O) {
      ue = O, ot();
    }
    function rt() {
      return z(m) !== null;
    }
    function at(O) {
      var _a2;
      const H = O.overlays;
      H.sprites = Hy(wi(), {
        worldPixelToDevice: (vt, Dt) => O.worldPixelToDevice(vt, Dt),
        devicePixelsPerTile: () => O.devicePixelsPerTile(),
        tileWidth: s
      });
      const de = Mr.map((vt) => ({
        march: 8,
        ...vt
      })), xe = Rt.hoverTile, Qe = Rt.activeToolId;
      if (xe && !o(k) && !o(_e2)) {
        const vt = Mo(xe[0], xe[1], Qe), Ut = (((_a2 = Pi[Qe]) == null ? void 0 : _a2.cost) ?? 0) > ee.totalFunds ? km : {};
        H.tileCursors = [
          ...de,
          {
            tileX: vt.x,
            tileY: vt.y,
            tilesW: vt.w,
            tilesH: vt.h,
            tool: Qe,
            pressed: N,
            ...N ? {
              throb: 1
            } : {},
            ...pe ? {
              march: 8
            } : {},
            ...Ut
          }
        ];
      } else H.tileCursors = de;
      const Xe = O.backingStoreScale(), Nt = ds.map((vt) => ({
        ...vt,
        x: vt.x * Xe,
        y: vt.y * Xe
      }));
      H.pointers = o(B) && xe && !ue ? [
        ...Nt,
        {
          x: G[0] * Xe,
          y: G[1] * Xe,
          shape: o(k) ? "hand" : o(_e2) ? "open-hand" : "arrow"
        }
      ] : Nt;
    }
    ht(() => {
      wi(), gr(() => {
        z(m) && ot();
      });
    });
    function Ge() {
      return m ? {
        panX: m.panX,
        panY: m.panY,
        zoom: m.zoom
      } : null;
    }
    function bt(O) {
      m && (m.zoomTo(O.zoom), m.panTo(O.panX, O.panY), ot());
    }
    function St() {
      return m && Or(m, false), (m == null ? void 0 : m.viewport) ?? null;
    }
    function Ft() {
      if (!o(c) || !m) return;
      const O = o(c).getBoundingClientRect(), H = O.width, de = O.height, xe = window.devicePixelRatio || 1, Qe = Math.round(H * xe), Xe = Math.round(de * xe);
      if (o(c).width !== Qe || o(c).height !== Xe || Qe < 100 || Xe < 100) {
        const Nt = Math.max(Qe, 100), vt = Math.max(Xe, 100);
        if (o(c).width = Nt, o(c).height = vt, console.log(`TileView.svelte: Resized canvas drawing buffer to ${o(c).width}x${o(c).height}`), _ && _.viewport(0, 0, o(c).width, o(c).height), x === "canvas") {
          const Ut = o(c).getContext("2d");
          Ut && (m.context = Ut);
        }
        const Dt = H > 0 ? o(c).width / H : xe;
        m.setScreenSize(H, de, Dt, true), ot();
      } else {
        const Nt = H > 0 ? o(c).width / H : xe;
        m.setScreenSize(H, de, Nt, true), ot();
      }
    }
    function Tt(O) {
      G = dt(O), te = O.ctrlKey, O.shiftKey !== o(_e2) && C(_e2, O.shiftKey, true), m != null && (Or(m, false), ce = en(), Rt.setHoverTile(ce));
    }
    function _n(O, H) {
      if (!(Y == null ? void 0 : Y.micropolis)) return;
      ke || (me = [
        Math.floor(O),
        Math.floor(H)
      ]);
      const [de, xe] = ie(Math.floor(O), Math.floor(H));
      if ((ke == null ? void 0 : ke[0]) === de && ke[1] === xe) return;
      const Qe = Rt.activeToolId, Xe = ke ? pv(ke, [
        de,
        xe
      ], Kg(Qe)) : [
        [
          de,
          xe
        ]
      ];
      if (ke = [
        de,
        xe
      ], !Xe.length) return;
      const Nt = Y;
      (async () => {
        let vt = false, Dt = null;
        for (const [Ut, Pn] of Xe) {
          const Qt = await qt.dispatch("tool.apply", {
            source: "pointer",
            simulator: Nt,
            tileRenderer: m,
            args: {
              tool: Qe,
              x: Ut,
              y: Pn
            }
          });
          Qt.message ? Dt = Qt.message : Qt.handled !== false && (vt = true);
        }
        Rt.setLastToolFeedback(vt ? null : Dt), vt ? av(Qe) : Dt && Yd(), ee.poke.bumpMap();
      })();
    }
    function b(O) {
      return O === 1 || O === 2 && !e.onpie;
    }
    function xt(O) {
      return o(_e2) || b(O.button) || O.button === 0 && O.shiftKey;
    }
    function hn(O) {
      if (m) {
        if (Ot(), Tt(O), O.button === 2 && e.onpie && !O.shiftKey) {
          O.preventDefault(), e.onpie(O.clientX, O.clientY);
          return;
        }
        if (xt(O)) {
          O.preventDefault(), Or(m, false), C(k, true), C(D, O.button, true), Se = G, m.panX, m.panY, M = m.viewport.screenToWorldTile(G), Ze();
          return;
        }
        O.button === 0 && (ke = null, I = true, N = true, _n(ce[0], ce[1]), ot());
      }
    }
    function zn(O) {
      m && (Tt(O), !o(k) && (I && O.buttons & 1 && (_n(ce[0], ce[1]), Ue()), z(m) && ot()));
    }
    function Yn(O) {
      o(k) && Je(O), O.button === 0 && (I = false, N = false, ke = null, ot());
    }
    function yn(O) {
      if (!Y || !Y.micropolis || !m || !Y) return;
      const H = O.key;
      if (H === "Shift" && (C(_e2, true), ot()), H === "Control" && (te = true), H.length === 1 && !O.ctrlKey && !O.metaKey && !O.altKey) {
        const de = Yg[H.toLowerCase()];
        if (de) {
          Rt.setActiveTool(de);
          return;
        }
      }
      switch (H) {
        case " ":
          O.preventDefault(), qt.dispatchShortcut(Pu(O), Yt(O));
          break;
        case "ArrowLeft":
          Ce || (Ce = true, $e("left"));
          break;
        case "ArrowRight":
          we || (we = true, $e("right"));
          break;
        case "ArrowUp":
          q || (q = true, $e("up"));
          break;
        case "ArrowDown":
          re || (re = true, $e("down"));
          break;
        case ",":
          Te || (Te = true, qt.dispatch("view.zoom-in", X()), Jt(H));
          break;
        case ".":
          Ee || (Ee = true, qt.dispatch("view.zoom-out", X()), Jt(H));
          break;
        case "+":
          O.preventDefault(), qt.dispatch("tile-layer.next", Yt(O));
          break;
        case "_":
          O.preventDefault(), qt.dispatch("tile-layer.previous", Yt(O));
          break;
        default:
          qt.dispatchShortcut(Pu(O), Yt(O));
          break;
      }
    }
    function Yt(O, H = {}) {
      return {
        source: "keyboard",
        event: O,
        target: O.target,
        simulator: Y,
        tileRenderer: m,
        tileLayersLength: r.length,
        args: H
      };
    }
    function jn(O) {
      const H = O.key;
      switch (H === "Shift" && (C(_e2, false), ot()), H === "Control" && (te = false), H) {
        case "ArrowLeft":
          Ce = false, ut("left");
          break;
        case "ArrowRight":
          we = false, ut("right");
          break;
        case "ArrowDown":
          re = false, ut("down");
          break;
        case "ArrowUp":
          q = false, ut("up");
          break;
        case ",":
          Te = false, yt(H);
          break;
        case ".":
          Ee = false, yt(H);
          break;
      }
    }
    function Cn(O) {
      if (!m || !Y) return;
      O.preventDefault(), O.stopPropagation();
      const de = 1 + (O.deltaY > 0 ? -le : le);
      m.zoomBy(de), Y.render();
    }
    function Cr(O) {
      Y && Y.setTileSet(O);
    }
    function fr(O) {
      !m || !Y || (m.tileLayer = O, Y.render());
    }
    function st() {
      o(c) && document.activeElement !== o(c) && o(c).focus();
    }
    function Yr(O) {
      if (O.rotationRate) {
        const { alpha: H, beta: de, gamma: xe } = O.rotationRate;
        console.log(`TileView: handleDeviceMotion: event: ${O} alpha: ${H} beta: ${de} gamma: ${xe}`);
      }
    }
    Hr(() => {
      if (console.log("TileView.svelte: onMount"), typeof window < "u" && (window.addEventListener("devicemotion", Yr, false), o(c))) {
        const O = o(c);
        O.addEventListener("mouseenter", () => {
          O.focus();
        });
      }
    }), Ql(() => {
      if (console.log("TileView.svelte: onDestroy"), yt(null), Re(), typeof window < "u") {
        if (window.removeEventListener("mousemove", J), window.removeEventListener("mouseup", Je), window.removeEventListener("devicemotion", Yr), o(c)) {
          const O = o(c);
          O.removeEventListener("wheel", Cn), O.removeEventListener("mouseenter", () => {
            O.focus();
          });
        }
        window.removeEventListener("resize", kn);
      }
      T = false, L = false, m = null, Oe && (Oe.disconnect(), console.log("TileView.svelte: ResizeObserver disconnected."));
    });
    function kn() {
      requestAnimationFrame(Ft);
    }
    var jr = {
      initialize: fn,
      render: ot,
      shake: gn,
      setRemoteCursors: fs,
      drawsPointer: W,
      liftPointer: De,
      drawsOverlays: rt,
      getView: Ge,
      setView: bt,
      getMapViewport: St,
      trackMouse: Tt,
      onmousedown: hn,
      onmousemove: zn,
      onmouseup: Yn,
      onkeydown: yn,
      onkeyup: jn,
      onwheel: Cn,
      setTileSet: Cr,
      setTileLayer: fr,
      refocusCanvas: st
    }, Gn = Yb(), yr = gt(Gn);
    Tm(yr, () => o(y), (O) => {
      var H = qb();
      let de;
      Hn(H, (xe) => v == null ? void 0 : v(xe)), ln(H, (xe) => C(c, xe), () => o(c)), ve((xe) => de = At(H, "", de, xe), [
        () => ({
          cursor: o(B) ? "none" : Jg(Rt.activeToolId, o(k), o(_e2))
        })
      ]), se("mousedown", H, hn), se("mousemove", H, zn), se("mouseup", H, Yn), se("keydown", H, yn), se("keyup", H, jn), An("mouseleave", H, () => {
        o(k) || (I = false, N = false, ke = null, Rt.setHoverTile(null), ot());
      }), se("contextmenu", H, (xe) => xe.preventDefault()), V(O, H);
    });
    var js = A(yr, 2);
    {
      var hs = (O) => {
        var H = Vb(), de = P(H, true);
        S(H), ve(() => oe(de, o(h))), V(O, H);
      };
      Le(js, (O) => {
        o(h) && O(hs);
      });
    }
    return V(t, Gn), kt(jr);
  }
  rn([
    "mousedown",
    "mousemove",
    "mouseup",
    "keydown",
    "keyup",
    "contextmenu"
  ]);
  const Rl = "micropolis-tools-shown", Ll = "micropolis-tools-width", Fr = 110, df = 360;
  function Gb() {
    var _a2;
    try {
      return ((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Rl)) !== "0";
    } catch {
      return true;
    }
  }
  function Xb() {
    var _a2;
    try {
      const t = Number((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Ll));
      return Number.isFinite(t) && t > 0 ? Math.max(Fr, Math.min(df, t)) : null;
    } catch {
      return null;
    }
  }
  const tn = Lt({
    shown: Gb(),
    width: Xb()
  });
  function Ss(t) {
    tn.width = t === null ? null : Math.round(Math.max(Fr, Math.min(df, t)));
    try {
      tn.width === null ? localStorage.removeItem(Ll) : localStorage.setItem(Ll, String(tn.width));
    } catch {
    }
  }
  function ho() {
    tn.shown = !tn.shown;
    try {
      tn.shown ? localStorage.removeItem(Rl) : localStorage.setItem(Rl, "0");
    } catch {
    }
  }
  let ff = null;
  function Bu(t) {
    ff = t;
  }
  function Wu(t, e) {
    ff == null ? void 0 : ff(t, e);
  }
  var Kb = ae('<span class="ghost svelte-1r4g0cb" aria-hidden="true"> </span>'), Jb = ae('<span class="afterimage svelte-1r4g0cb" data-part="afterimage"><!> <span class="now svelte-1r4g0cb"> </span></span>');
  function Il(t, e) {
    _t(e, true);
    let n = Ct(e, "ghosts", 19, () => []), r = Ct(e, "linger", 3, 240), s = K(Lt([])), a = K(0), c = null, u = 0;
    ht(() => {
      const _ = e.value, x = n();
      if (c !== null && c !== _) {
        const m = performance.now(), T = [
          c,
          ...x
        ].filter((k) => k !== _), L = gr(() => o(s).filter((k) => m - k.at < r()));
        C(s, [
          ...L,
          ...T.map((k) => ({
            text: k,
            at: m,
            id: u++
          }))
        ], true);
      }
      c = _;
    }), ht(() => {
      if (!o(s).length) return;
      let _ = requestAnimationFrame(function x(m) {
        C(a, m, true), o(s).some((T) => m - T.at < r()) ? _ = requestAnimationFrame(x) : C(s, [], true);
      });
      return () => cancelAnimationFrame(_);
    });
    const f = (_) => Math.max(0, 1 - (o(a) - _.at) / r());
    var h = Jb(), g = P(h);
    lt(g, 17, () => o(s), (_) => _.id, (_, x) => {
      var m = Kb();
      let T;
      var L = P(m, true);
      S(m), ve((k) => {
        T = At(m, "", T, k), oe(L, o(x).text);
      }, [
        () => ({
          "--fade": f(o(x))
        })
      ]), V(_, m);
    });
    var v = A(g, 2), y = P(v, true);
    S(v), S(h), ve(() => oe(y, e.value)), V(t, h), kt();
  }
  var Qb = ae('<span class="date svelte-12d2vi7" data-part="date"><!> <!></span>');
  function Zb(t, e) {
    _t(e, true);
    let n = Ct(e, "monthNames", 3, Eg), r = Ct(e, "linger", 3, 240), s = null;
    const a = ye(() => {
      const g = {
        month: e.month,
        year: e.year
      }, v = s ? Ag(s, g) : {
        months: [],
        years: []
      };
      return s = g, v;
    }), c = (g) => n()[(g % 12 + 12) % 12] ?? "";
    var u = Qb(), f = P(u);
    {
      let g = ye(() => c(e.month)), v = ye(() => o(a).months.map(c));
      Il(f, {
        get value() {
          return o(g);
        },
        get ghosts() {
          return o(v);
        },
        get linger() {
          return r();
        }
      });
    }
    var h = A(f, 2);
    {
      let g = ye(() => String(e.year)), v = ye(() => o(a).years.map(String));
      Il(h, {
        get value() {
          return o(g);
        },
        get ghosts() {
          return o(v);
        },
        get linger() {
          return r();
        }
      });
    }
    S(u), V(t, u), kt();
  }
  var ew = ae('<div class="gauge svelte-14mg002" role="meter"><div class="track svelte-14mg002"><div class="bar svelte-14mg002"></div> <div class="zero svelte-14mg002"></div></div> <span class="key svelte-14mg002"> </span></div>'), tw = ae('<div data-panel-body="demand"></div>');
  function hf(t, e) {
    _t(e, true);
    let n = Ct(e, "compact", 3, false);
    const r = ye(() => {
      var _a2, _b2;
      ee.demandR, ee.demandC, ee.demandI, ee.cityTime;
      const u = ((_b2 = (_a2 = ee.attachedSimulator) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.getDemands()) ?? {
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
    var s = tw();
    let a;
    lt(s, 21, () => o(r), (c) => c.key, (c, u) => {
      var f = ew();
      he(f, "aria-valuemin", -100), he(f, "aria-valuemax", 100);
      var h = P(f), g = P(h);
      let v;
      nn(2), S(h);
      var y = A(h, 2), _ = P(y, true);
      S(y), S(f), ve((x, m) => {
        he(f, "aria-label", `${o(u).name ?? ""} demand`), he(f, "aria-valuenow", x), v = At(g, "", v, m), oe(_, o(u).key);
      }, [
        () => Math.round(o(u).value * 100),
        () => ({
          background: o(u).colour,
          height: `${Math.abs(o(u).value) * 50}%`,
          bottom: o(u).value >= 0 ? "50%" : `${50 - Math.abs(o(u).value) * 50}%`
        })
      ]), V(c, f);
    }), S(s), ve(() => a = et(s, 1, "demand svelte-14mg002", null, a, {
      compact: n()
    })), V(t, s), kt();
  }
  const Fo = Lt({
    open: false
  });
  function pf() {
    Fo.open = !Fo.open;
  }
  const Mn = Lt({
    text: "",
    x: 0,
    y: 0,
    below: 0
  });
  function Zs() {
    Mn.text = "";
  }
  function Qn(t, e) {
    let n = e;
    const r = () => {
      const s = t.getBoundingClientRect();
      Mn.text = n, Mn.x = s.left + s.width / 2, Mn.y = s.bottom + 6, Mn.below = s.top;
    };
    return t.addEventListener("pointerenter", r), t.addEventListener("pointerleave", Zs), t.addEventListener("pointerdown", Zs), {
      update(s) {
        n = s, Mn.text && r();
      },
      destroy() {
        t.removeEventListener("pointerenter", r), t.removeEventListener("pointerleave", Zs), t.removeEventListener("pointerdown", Zs), Zs();
      }
    };
  }
  const Ol = [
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
  ], nw = (t) => typeof t == "string" && Ol.includes(t), mf = "micropolis-stack", Ts = 220, rw = 640;
  function Fl() {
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
          open: false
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
  function gf(t) {
    const e = Fl();
    if (!t || typeof t != "object") return e;
    const n = t;
    if (n.format !== "micropolis-stack") return e;
    const r = /* @__PURE__ */ new Set(), s = [];
    for (const a of Array.isArray(n.entries) ? n.entries : []) {
      if (!a || !nw(a.panel) || r.has(a.panel)) continue;
      r.add(a.panel);
      const c = typeof a.height == "number" ? wf(a.height) : void 0;
      s.push(c === void 0 ? {
        panel: a.panel,
        open: !!a.open
      } : {
        panel: a.panel,
        open: !!a.open,
        height: c
      });
    }
    return Ol.forEach((a, c) => {
      if (r.has(a)) return;
      const u = Ol.slice(0, c).reverse().find((h) => r.has(h)), f = u ? s.findIndex((h) => h.panel === u) + 1 : s.length;
      s.splice(f, 0, {
        panel: a,
        open: false
      }), r.add(a);
    }), {
      ...e,
      name: typeof n.name == "string" ? n.name : e.name,
      shown: typeof n.shown == "boolean" ? n.shown : e.shown,
      width: typeof n.width == "number" ? vf(n.width) : e.width,
      entries: s
    };
  }
  const vf = (t) => Math.round(Math.max(Ts, Math.min(rw, t))), yf = 40, bf = 2e3, wf = (t) => Math.round(Math.max(yf, Math.min(bf, t)));
  function sw() {
    var _a2;
    try {
      const t = (_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(mf);
      return t ? gf(JSON.parse(t)) : Fl();
    } catch {
      return Fl();
    }
  }
  const ft = Lt(sw()), No = Lt({
    panel: null,
    at: 0
  });
  function us() {
    var _a2;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem(mf, JSON.stringify(ft));
    } catch {
    }
  }
  function vc(t) {
    return ft.entries.find((e) => e.panel === t);
  }
  function Ti(t, e) {
    const n = vc(t);
    n && (n.open = e, us());
  }
  function za(t) {
    const e = vc(t);
    e && Ti(t, !e.open);
  }
  function Nl(t, e) {
    const n = ft.entries.findIndex((r) => r.panel === t);
    if (n < 0) return -1;
    for (let r = n + e; r >= 0 && r < ft.entries.length; r += e) if (ft.entries[r].open) return r;
    return -1;
  }
  function zu(t, e) {
    const n = ft.entries.findIndex((a) => a.panel === t), r = Nl(t, e);
    if (n < 0 || r < 0) return;
    const [s] = ft.entries.splice(n, 1);
    ft.entries.splice(r, 0, s), us();
  }
  function es(t, e) {
    const n = vc(t);
    n && (e === null ? delete n.height : n.height = wf(e), us());
  }
  function Hu(t, e) {
    const n = ft.entries.findIndex((s) => s.panel === t);
    if (n < 0) return;
    const [r] = ft.entries.splice(n, 1);
    e === "top" ? ft.entries.unshift(r) : ft.entries.push(r), us();
  }
  function po(t) {
    ft.shown = t, us();
  }
  function Zi(t) {
    ft.width = vf(t), us();
  }
  function Ds(t) {
    ft.shown = true, Ti(t, true), No.panel = t, No.at = Date.now();
  }
  let Dl = null;
  function qu(t) {
    Dl = t;
  }
  let Qr = null;
  const Vu = () => JSON.stringify({
    shown: ft.shown,
    entries: ft.entries
  });
  function iw(t, e) {
    if (Qr && Qr.key === t && Qr.after === Vu()) {
      const a = Qr;
      if (Qr = null, !a.shown) po(false);
      else if (a.opened.length) for (const c of a.opened) Ti(c, false);
      else Dl == null ? void 0 : Dl.set(a.scroll);
      return;
    }
    const n = ft.shown, r = (Dl == null ? void 0 : Dl.get()) ?? 0, s = e.filter((a) => {
      var _a2;
      return !((_a2 = ft.entries.find((c) => c.panel === a)) == null ? void 0 : _a2.open);
    });
    for (const a of e) Ds(a);
    Qr = {
      key: t,
      shown: n,
      opened: s,
      scroll: r,
      after: Vu()
    };
  }
  function ow() {
    Qr = null;
  }
  const aw = () => JSON.stringify(ft, null, 2);
  function lw(t) {
    const e = gf(JSON.parse(t));
    Object.assign(ft, e), us();
  }
  const _f = [
    "road",
    "police",
    "fire"
  ], cw = {
    road: 0,
    police: 1,
    fire: 2
  }, uw = {
    road: "Transportation",
    police: "Police",
    fire: "Fire"
  };
  let as = null, Ar = K(false), Ci = K(0);
  function Ri() {
    var _a2;
    return ((_a2 = ee.attachedSimulator) == null ? void 0 : _a2.micropolis) ?? null;
  }
  function dw() {
    ee.budgetRevision, ee.totalFunds, ee.cityTax;
    const t = Ri(), e = (f) => {
      if (!t) return {
        percent: 1,
        requested: 0,
        granted: 0
      };
      const h = t[`${f}Percent`], g = Number(t[`${f}Fund`]);
      return {
        percent: h,
        requested: g,
        granted: Math.floor(g * h)
      };
    }, n = e("road"), r = e("police"), s = e("fire"), a = t ? Number(t.taxFund) : 0, c = t ? Number(t.totalFunds) : 0, u = a - n.granted - r.granted - s.granted;
    return {
      tax: (t == null ? void 0 : t.cityTax) ?? 0,
      road: n,
      police: r,
      fire: s,
      collected: a,
      cashFlow: u,
      previous: c - (o(Ar) ? u : 0),
      current: c,
      auto: (t == null ? void 0 : t.autoBudget) ?? true,
      waiting: o(Ar)
    };
  }
  function yc(t) {
    Ri() && (ee.poke.setCityTax(Math.max(0, Math.min(20, Math.round(t)))), Bt(Ci));
  }
  function kf(t, e) {
    const n = Ri();
    n && (n.setFundingPercent(cw[t], Math.max(0, Math.min(1, e))), Bt(Ci));
  }
  function fw(t) {
    Ri() && (ee.poke.setAutoBudget(t), Bt(Ci));
  }
  function hw() {
    const t = ee.attachedSimulator;
    t && as && !as.wasPaused && t.setPaused(false), ee.syncFromEngine();
  }
  function Sf() {
    o(Ar) && (C(Ar, false), ee.clearBudgetModalRequest(), hw(), as = null, Bt(Ci));
  }
  function pw() {
    if (!(!o(Ar) || !as)) {
      yc(as.tax);
      for (const t of _f) kf(t, as.percents[t]);
      Sf();
    }
  }
  function mw() {
    const t = Ri(), e = ee.attachedSimulator;
    !t || !e || (o(Ar) || (as = {
      tax: t.cityTax,
      percents: {
        road: t.roadPercent,
        police: t.policePercent,
        fire: t.firePercent
      },
      wasPaused: e.paused
    }), C(Ar, true), queueMicrotask(() => {
      o(Ar) && (e.setPaused(true), ee.syncFromEngine());
    }), Bt(Ci));
  }
  function gw() {
    return ee.registerBudgetWait(mw), () => ee.registerBudgetWait(null);
  }
  function vw() {
    return o(Ar);
  }
  var yw = ae('<div class="scrub svelte-15fxgtu" role="group"><div class="scrub-head svelte-15fxgtu"><span> </span><span class="scrub-value svelte-15fxgtu"> </span></div> <input type="range" step="1" class="svelte-15fxgtu"/> <div class="scrub-ends svelte-15fxgtu"><span> </span><span> </span></div></div>'), bw = ae('<div class="hud-feedback svelte-15fxgtu"> </div>'), ww = ae('<div data-shake="" aria-live="polite"><div class="hud-row hud-row-primary svelte-15fxgtu"><button type="button" class="hot hud-funds svelte-15fxgtu"><!></button> <span class="hud-date svelte-15fxgtu"><button type="button" class="hot svelte-15fxgtu"><!></button> \xB7 <button type="button" class="hot svelte-15fxgtu"> </button></span></div> <div class="hud-row hud-meta svelte-15fxgtu"><button type="button" class="hot hud-rci svelte-15fxgtu"><!></button> <button type="button" class="hot hud-tax svelte-15fxgtu"> </button> <button type="button"> </button> <button type="button" class="hot hud-help svelte-15fxgtu" aria-label="Keys and help">?</button></div> <!> <!></div>');
  function _w(t, e) {
    _t(e, true);
    const n = ye(() => ee.totalFunds), r = ye(() => `${ee.cityMonth}/${ee.cityYear} \xB7 ${ee.cityName || "Micropolis"}`), s = ye(() => ee.simPaused ? "Paused" : Ws(ee.speedId).label), a = ye(() => `Tax: ${ee.cityTax}%`);
    let c = K(null), u = K(null), f = K(false);
    const h = (Q, U) => {
      const ne = U == null ? void 0 : U.getBoundingClientRect();
      return !!ne && Q.clientX >= ne.left && Q.clientX <= ne.right && Q.clientY >= ne.top && Q.clientY <= ne.bottom;
    };
    ht(() => {
      const Q = (U) => {
        C(f, h(U, o(c)) || o(y) !== null, true);
      };
      return addEventListener("pointermove", Q, {
        passive: true
      }), () => removeEventListener("pointermove", Q);
    });
    const g = (...Q) => iw(`hud-${Q.join("+")}`, Q), v = 240;
    let y = K(null);
    const _ = (Q) => Q === "tax" ? {
      min: 0,
      max: 20
    } : {
      min: 0,
      max: cr.length - 1
    }, x = (Q) => Q === "tax" ? ee.cityTax : Math.max(0, cr.findIndex((U) => U.id === ee.speedId));
    function m(Q, U) {
      if (Q === "tax") U !== ee.cityTax && yc(U);
      else {
        const ne = cr[U];
        ne && ne.id !== ee.speedId && qt.dispatch(`sim.speed.${ne.id}`, {
          source: "panel"
        });
      }
    }
    const T = ye(() => o(y) ? x(o(y).kind) : 0), L = ye(() => {
      var _a2;
      return o(y) ? o(y).kind === "tax" ? `${o(T)}%` : ((_a2 = cr[o(T)]) == null ? void 0 : _a2.label) ?? "" : "";
    });
    function k(Q, U) {
      if (Q.button !== 0) return;
      Q.preventDefault();
      const ne = Q.currentTarget;
      ne.setPointerCapture(Q.pointerId);
      const { min: Y, max: Oe } = _(U), Ie = x(U), dt = ne.getBoundingClientRect(), J = Math.max(4, Math.min(innerWidth - v - 4, Q.clientX - (Ie - Y) / (Oe - Y) * v));
      C(y, {
        kind: U,
        left: J,
        top: dt.bottom + 6,
        startX: Q.clientX,
        start: Ie,
        dragging: true,
        moved: false
      }, true);
    }
    function D(Q) {
      var _a2;
      if (!((_a2 = o(y)) == null ? void 0 : _a2.dragging)) return;
      const { min: U, max: ne } = _(o(y).kind);
      Math.abs(Q.clientX - o(y).startX) > 3 && (o(y).moved = true);
      const Y = Math.max(U, Math.min(ne, Math.round(o(y).start + (Q.clientX - o(y).startX) / v * (ne - U))));
      m(o(y).kind, Y);
    }
    function M() {
      if (!o(y)) return;
      const { kind: Q, moved: U } = o(y);
      C(y, null), U || g(Q === "tax" ? "budget" : "speed");
    }
    function I(Q) {
      var _a2;
      !o(y) || o(y).dragging || ((_a2 = Q.target) == null ? void 0 : _a2.closest(".scrub, .hud-tax, .hud-speed")) || C(y, null);
    }
    function N(Q) {
      if (!o(y)) return;
      if (Q.key === "Escape") {
        C(y, null);
        return;
      }
      const U = Q.key === "ArrowRight" || Q.key === "ArrowUp" ? 1 : Q.key === "ArrowLeft" || Q.key === "ArrowDown" ? -1 : 0;
      if (!U) return;
      Q.preventDefault(), Q.stopPropagation();
      const { min: ne, max: Y } = _(o(y).kind);
      m(o(y).kind, Math.max(ne, Math.min(Y, x(o(y).kind) + U)));
    }
    var B = ww();
    An("pointerdown", zr, I), An("keydown", zr, N, true);
    let z;
    var pe = P(B), be = P(pe), ke = P(be);
    {
      let Q = ye(() => `$${o(n).toLocaleString()}`);
      Il(ke, {
        get value() {
          return o(Q);
        }
      });
    }
    S(be), Hn(be, (Q, U) => Qn == null ? void 0 : Qn(Q, U), () => "Money: click to see the Budget; click again to put it away");
    var te = A(be, 2), me = P(te), ie = P(me);
    Zb(ie, {
      get month() {
        return ee.cityMonth;
      },
      get year() {
        return ee.cityYear;
      }
    }), S(me), Hn(me, (Q, U) => Qn == null ? void 0 : Qn(Q, U), () => "The date: click to see the Graphs; click again to put them away");
    var Z = A(me, 2), _e2 = P(Z, true);
    S(Z), Hn(Z, (Q, U) => Qn == null ? void 0 : Qn(Q, U), () => "The city: click to see how it is doing, its Evaluation; click again to put it away"), S(te), S(pe);
    var G = A(pe, 2), ce = P(G), Se = P(ce);
    hf(Se, {
      compact: true
    }), S(ce), Hn(ce, (Q, U) => Qn == null ? void 0 : Qn(Q, U), () => "Demand for residential, commercial and industrial zones: click to see the Demand panel");
    var Ce = A(ce, 2), we = P(Ce, true);
    S(Ce), Hn(Ce, (Q, U) => Qn == null ? void 0 : Qn(Q, U), () => "Tax: press and drag right for higher, left for lower. Click to see the Budget; click again to put it away");
    var q = A(Ce, 2);
    let re;
    var Te = P(q, true);
    S(q), Hn(q, (Q, U) => Qn == null ? void 0 : Qn(Q, U), () => "Speed: press and drag right for faster, left for slower. Click to see the Speed panel; click again to put it away");
    var Ee = A(q, 2);
    ln(Ee, (Q) => C(u, Q), () => o(u)), Hn(Ee, (Q, U) => Qn == null ? void 0 : Qn(Q, U), () => "Keys and help (or press ?)"), S(G);
    var le = A(G, 2);
    {
      var Ne = (Q) => {
        const U = ye(() => _(o(y).kind));
        var ne = yw();
        let Y;
        var Oe = P(ne), Ie = P(Oe), dt = P(Ie, true);
        S(Ie);
        var J = A(Ie), fe = P(J, true);
        S(J), S(Oe);
        var j = A(Oe, 2);
        Vt(j);
        var qe = A(j, 2), Ue = P(qe), ze = P(Ue, true);
        S(Ue);
        var Je = A(Ue), Ze = P(Je, true);
        S(Je), S(qe), S(ne), ve(() => {
          he(ne, "aria-label", o(y).kind === "tax" ? "Tax rate" : "Speed"), Y = At(ne, "", Y, {
            left: `${o(y).left ?? ""}px`,
            top: `${o(y).top ?? ""}px`,
            width: "240px"
          }), oe(dt, o(y).kind === "tax" ? "Tax" : "Speed"), oe(fe, o(L)), he(j, "min", o(U).min), he(j, "max", o(U).max), Vn(j, o(T)), he(j, "aria-label", o(y).kind === "tax" ? "Tax rate" : "Speed"), oe(ze, o(y).kind === "tax" ? "lower" : "slower"), oe(Ze, o(y).kind === "tax" ? "higher" : "faster");
        }), se("input", j, (X) => o(y) && m(o(y).kind, Number(X.currentTarget.value))), V(Q, ne);
      };
      Le(le, (Q) => {
        o(y) && Q(Ne);
      });
    }
    var Ve = A(le, 2);
    {
      var Ye = (Q) => {
        var U = bw(), ne = P(U, true);
        S(U), ve(() => oe(ne, Rt.lastToolFeedback)), V(Q, U);
      };
      Le(Ve, (Q) => {
        Rt.lastToolFeedback && Q(Ye);
      });
    }
    S(B), ln(B, (Q) => C(c, Q), () => o(c)), ve(() => {
      z = et(B, 1, "game-hud svelte-15fxgtu", null, z, {
        "beside-toggle": !tn.shown,
        "see-through": o(f)
      }), he(te, "title", o(r)), oe(_e2, ee.cityName || "Micropolis"), oe(we, o(a)), re = et(q, 1, "hot hud-speed svelte-15fxgtu", null, re, {
        paused: ee.simPaused
      }), oe(Te, o(s));
    }), se("click", be, () => g("budget")), se("click", me, () => g("graph")), se("click", Z, () => g("evaluation")), se("click", ce, () => g("demand")), se("pointerdown", Ce, (Q) => k(Q, "tax")), se("pointermove", Ce, D), se("pointerup", Ce, M), An("pointercancel", Ce, M), se("pointerdown", q, (Q) => k(Q, "speed")), se("pointermove", q, D), se("pointerup", q, M), An("pointercancel", q, M), se("click", Ee, function(...Q) {
      pf == null ? void 0 : pf.apply(this, Q);
    }), V(t, B), kt();
  }
  rn([
    "click",
    "pointerdown",
    "pointermove",
    "pointerup",
    "input"
  ]);
  const kw = [
    {
      title: "Tools",
      rows: uc.flatMap((t) => t.tools.filter((e) => e.shortcut).map((e) => ({
        keys: e.shortcut,
        action: Wd(e)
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
  var Sw = ae('<div class="help-row svelte-11f9ikf"><dt class="svelte-11f9ikf"><kbd class="svelte-11f9ikf"> </kbd></dt> <dd class="svelte-11f9ikf"> </dd></div>'), Tw = ae('<section class="help-section svelte-11f9ikf"><h3 class="svelte-11f9ikf"> </h3> <dl class="help-list svelte-11f9ikf"></dl></section>'), xw = ae('<div class="help-backdrop svelte-11f9ikf" role="presentation"></div> <div class="help-modal svelte-11f9ikf" role="dialog" aria-labelledby="help-title" aria-modal="true"><header class="help-header svelte-11f9ikf"><h2 id="help-title" class="svelte-11f9ikf">Keyboard shortcuts</h2> <button type="button" class="help-close svelte-11f9ikf" aria-label="Close help">\xD7</button></header> <div class="help-body svelte-11f9ikf"></div> <section class="help-section help-more svelte-11f9ikf"><h3 class="svelte-11f9ikf">Read more</h3> <ul class="svelte-11f9ikf"><li><a target="_blank" rel="noopener" class="svelte-11f9ikf">Playing Micropolis</a>: this screen, its panels and keys</li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">Tutorial</a>: build a city step by step</li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">Reference</a>: every tool, window and menu</li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">Inside the simulator</a>: how the city works</li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">The whole manual</a></li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">About Micropolis</a></li></ul></section> <p class="help-footer svelte-11f9ikf">Micropolis in WebAssembly \u2014 classic SimCity lineage, ported by Don Hopkins. <a href="https://github.com/SimHacker/MicropolisCore" target="_blank" rel="noopener noreferrer" class="svelte-11f9ikf">GitHub</a></p></div>', 1);
  function Ew(t, e) {
    _t(e, true);
    const n = ye(() => Fo.open);
    function r() {
      Fo.open = false;
    }
    const s = pf;
    function a(h) {
      return h.key === "?" || h.key === "/" && h.shiftKey;
    }
    Hr(() => {
      const h = (g) => {
        if (!(!o(n) && !nl())) {
          if (a(g)) {
            g.preventDefault(), g.stopImmediatePropagation(), s();
            return;
          }
          if (o(n)) {
            if (g.key === "Escape") {
              g.preventDefault(), g.stopImmediatePropagation(), r();
              return;
            }
            g.stopImmediatePropagation();
          }
        }
      };
      return window.addEventListener("keydown", h, true), () => window.removeEventListener("keydown", h, true);
    });
    var c = Bn(), u = gt(c);
    {
      var f = (h) => {
        var g = xw(), v = gt(g), y = A(v, 2), _ = P(y), x = A(P(_), 2);
        S(_);
        var m = A(_, 2);
        lt(m, 21, () => kw, (ie) => ie.title, (ie, Z) => {
          var _e2 = Tw(), G = P(_e2), ce = P(G, true);
          S(G);
          var Se = A(G, 2);
          lt(Se, 21, () => o(Z).rows, (Ce) => Ce.keys + Ce.action, (Ce, we) => {
            var q = Sw(), re = P(q), Te = P(re), Ee = P(Te, true);
            S(Te), S(re);
            var le = A(re, 2), Ne = P(le, true);
            S(le), S(q), ve(() => {
              oe(Ee, o(we).keys), oe(Ne, o(we).action);
            }), V(Ce, q);
          }), S(Se), S(_e2), ve(() => oe(ce, o(Z).title)), V(ie, _e2);
        }), S(m);
        var T = A(m, 2), L = A(P(T), 2), k = P(L), D = P(k);
        nn(), S(k);
        var M = A(k, 2), I = P(M);
        nn(), S(M);
        var N = A(M, 2), B = P(N);
        nn(), S(N);
        var z = A(N, 2), pe = P(z);
        nn(), S(z);
        var be = A(z, 2), ke = P(be);
        S(be);
        var te = A(be, 2), me = P(te);
        S(te), S(L), S(T), nn(2), S(y), ve((ie, Z, _e2, G, ce, Se) => {
          he(D, "href", ie), he(I, "href", Z), he(B, "href", _e2), he(pe, "href", G), he(ke, "href", ce), he(me, "href", Se);
        }, [
          () => qn("/guide.html"),
          () => qn("/manual/tutorial.html"),
          () => qn("/manual/reference.html"),
          () => qn("/manual/inside.html"),
          () => qn("/manual/index.html"),
          () => qn("/about.html")
        ]), se("click", v, r), se("click", x, r), V(h, g);
      };
      Le(u, (h) => {
        o(n) && h(f);
      });
    }
    V(t, c), kt();
  }
  rn([
    "click"
  ]);
  const En = "center", $n = (t) => (t % 360 + 360) % 360, bc = (t, e) => $n(Math.atan2(t, -e) * 180 / Math.PI), wc = (t) => {
    const e = t * Math.PI / 180;
    return {
      x: Math.sin(e),
      y: -Math.cos(e)
    };
  }, rs = (t, e) => {
    const n = Math.abs($n(t) - $n(e));
    return n > 180 ? 360 - n : n;
  }, Ul = 1e-9, Tf = (t, e) => t.subtend >= 360 || rs(e, t.direction) <= t.subtend / 2 + Ul, xf = (t, e) => e.inner ?? t.center.radius, Aw = (t, e, n) => n >= xf(t, e) && (e.outer == null || n < e.outer);
  function Pw(t, e, n) {
    const r = Math.hypot(e, n);
    if (r < t.center.radius) return t.center.target ? En : null;
    const s = bc(e, n);
    let a = null;
    for (const c of t.slices) c.enabled === false || !Aw(t, c, r) || !Tf(c, s) || (!a || rs(s, c.direction) < rs(s, a.direction) - Ul || Math.abs(rs(s, c.direction) - rs(s, a.direction)) <= Ul && (c.ring ?? 0) < (a.ring ?? 0)) && (a = c);
    return (a == null ? void 0 : a.id) ?? null;
  }
  function Yu(t, e, n) {
    for (let r = t.length - 1; r >= 0; r--) {
      const s = t[r];
      if (e >= s.x && e < s.x + s.w && n >= s.y && n < s.y + s.h) return s.id;
    }
    return null;
  }
  function $l(t, e, n) {
    const r = t.slices.filter((c) => c.enabled !== false);
    if (!r.length) return null;
    const s = Math.min(...r.map((c) => c.ring ?? 0));
    let a = null;
    for (const c of r) (c.ring ?? 0) !== s || !Tf(c, e) || (!a || rs(e, c.direction) < rs(e, a.direction)) && (a = c);
    return (a == null ? void 0 : a.id) ?? null;
  }
  function ju(t, e, n) {
    const r = xf(t, e), s = e.outer ?? n, a = (v) => +v.toFixed(3);
    if (e.subtend >= 360) {
      const v = (y) => `M ${a(y)} 0 A ${a(y)} ${a(y)} 0 1 1 ${a(-y)} 0 A ${a(y)} ${a(y)} 0 1 1 ${a(y)} 0 Z`;
      return r > 0 ? `${v(s)} ${v(r)}` : v(s);
    }
    const c = e.direction - e.subtend / 2, u = e.direction + e.subtend / 2, f = (v, y) => {
      const _ = wc(v);
      return `${a(_.x * y)} ${a(_.y * y)}`;
    }, h = e.subtend > 180 ? 1 : 0, g = r > 0 ? `L ${f(u, r)} A ${a(r)} ${a(r)} 0 ${h} 0 ${f(c, r)}` : "L 0 0";
    return `M ${f(c, s)} A ${a(s)} ${a(s)} 0 ${h} 1 ${f(u, s)} ${g} Z`;
  }
  function Ef(t) {
    const { count: e, first: n = 0, clockwise: r = true, gap: s = 0, inner: a, outer: c, ring: u } = t;
    if (!(e >= 1)) return [];
    const f = 360 / e, h = t.prefix ?? (u ? `r${u}s` : "s");
    return Array.from({
      length: e
    }, (g, v) => {
      var _a2;
      const y = {
        id: ((_a2 = t.ids) == null ? void 0 : _a2[v]) ?? `${h}${v}`,
        direction: $n(n + (r ? 1 : -1) * v * f),
        subtend: Math.max(0, f - s)
      };
      return a !== void 0 && (y.inner = a), c !== void 0 && (y.outer = c), u !== void 0 && (y.ring = u), y;
    });
  }
  function Mw(t, e = {}) {
    const n = [
      ...t
    ].map((a) => ({
      ...a,
      direction: $n(a.direction)
    })).sort((a, c) => a.direction - c.direction), r = n.length, s = e.gap ?? 0;
    return n.map((a, c) => {
      const u = n[(c + r - 1) % r].direction, f = n[(c + 1) % r].direction, h = r === 1 ? 180 : $n(a.direction - u) / 2, g = r === 1 ? 180 : $n(f - a.direction) / 2, v = {
        id: a.id,
        direction: $n(a.direction + (g - h) / 2),
        subtend: Math.max(0, h + g - s)
      };
      return e.inner !== void 0 && (v.inner = e.inner), e.outer !== void 0 && (v.outer = e.outer), e.ring !== void 0 && (v.ring = e.ring), v;
    });
  }
  const Ha = 10;
  function Cw(t, e, n = false, r = {}) {
    const s = $n(t), a = wc(s), c = s <= Ha || s >= 360 - Ha, u = Math.abs(s - 180) <= Ha;
    if (n) {
      const x = s < 180;
      return {
        x: a.x * e,
        y: a.y * e,
        anchor: x ? "start" : "end",
        baseline: "middle",
        rotate: x ? s - 90 : s + 90,
        justify: "first",
        flow: "down"
      };
    }
    const f = {
      x: a.x * e,
      y: a.y * e,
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
    const h = s < 180, g = Math.abs(s - 90) <= 22.5 || Math.abs(s - 270) <= 22.5, v = s < 90 || s > 270, y = r.justify === "away" ? g ? "middle" : v ? "bottom" : "top" : "first", _ = r.flow === "away" ? h ? "right" : "left" : y === "bottom" ? "up" : "down";
    return {
      ...f,
      anchor: h ? "start" : "end",
      baseline: "middle",
      justify: y,
      flow: _
    };
  }
  function Rw(t, e, n = {}) {
    if (!t.length) return Ef({
      ...n,
      count: e.length,
      ids: e
    });
    const r = [
      ...t
    ].map((x) => ({
      ...x,
      direction: $n(x.direction)
    })).sort((x, m) => x.direction - m.direction), s = r.map((x, m) => {
      const T = r[(m + 1) % r.length], L = r.length === 1 ? 360 : $n(T.direction - x.direction) || 360;
      return {
        from: x.direction,
        size: L,
        count: 0,
        share: 0
      };
    }), a = s.reduce((x, m) => x + m.size, 0);
    for (const x of s) x.share = e.length * x.size / a, x.count = Math.floor(x.share);
    let c = e.length - s.reduce((x, m) => x + m.count, 0);
    for (const x of [
      ...s
    ].sort((m, T) => T.share - T.count - (m.share - m.count))) {
      if (c-- <= 0) break;
      x.count++;
    }
    const u = r.map((x) => ({
      ...x,
      pinned: true
    }));
    let f = 0;
    for (const x of s) for (let m = 1; m <= x.count; m++) u.push({
      id: e[f++],
      direction: $n(x.from + x.size * m / (x.count + 1)),
      pinned: false
    });
    u.sort((x, m) => x.direction - m.direction);
    const h = u.length;
    if (h === 1) return Mw(u, n);
    const g = (x) => $n(u[(x + 1) % h].direction - u[x].direction) || 360, v = u.map((x, m) => g(m) / 2), y = u.map((x, m) => g((m + h - 1) % h) / 2);
    u.forEach((x, m) => {
      if (!x.pinned) return;
      const T = Math.min(y[m], v[m]);
      y[m] = v[m] = T, v[(m + h - 1) % h] = g((m + h - 1) % h) - T, y[(m + 1) % h] = g(m) - T;
    });
    const _ = n.gap ?? 0;
    return u.map((x, m) => {
      const T = x.direction - y[m], L = x.direction + v[m], k = {
        id: x.id,
        direction: $n((T + L) / 2),
        subtend: Math.max(0, L - T - _)
      };
      return n.inner !== void 0 && (k.inner = n.inner), n.outer !== void 0 && (k.outer = n.outer), n.ring !== void 0 && (k.ring = n.ring), k;
    });
  }
  function Lw(t, e, n, r = {}) {
    const s = r.gap ?? 4, a = r.step ?? 2, c = r.max ?? n + 240, u = (f) => {
      const h = t.map((g) => {
        const v = f - e;
        return {
          left: g.left + g.dx * v,
          right: g.right + g.dx * v,
          top: g.top + g.dy * v,
          bottom: g.bottom + g.dy * v
        };
      });
      for (let g = 0; g < h.length; g++) for (let v = g + 1; v < h.length; v++) {
        const y = h[g], _ = h[v];
        if (y.left < _.right + s && _.left < y.right + s && y.top < _.bottom + s && _.top < y.bottom + s) return true;
      }
      return false;
    };
    for (let f = n; f < c; f += a) if (!u(f)) return f;
    return c;
  }
  const Iw = 12;
  function ls(t, e = []) {
    const n = t.count ?? e.length, r = t.evenify === false ? 0 : t.evenify === "always" ? 1 / 0 : t.evenify === true || t.evenify === void 0 ? Iw : t.evenify, s = n % 2 === 1 && n + 1 <= r ? n + 1 : n, a = Ef({
      ...t,
      count: s
    }), c = {};
    return a.forEach((u, f) => {
      const h = e[f];
      h && (c[u.id] = h);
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
  const Gu = (t) => !!t && t.kind !== "linear";
  function Nn(t, e) {
    var _a2;
    const n = e.lastIndexOf(".");
    if (n < 0 || t.items[e]) return t.items[e];
    const r = t.items[e.slice(0, n)], s = Number(e.slice(n + 1));
    return Number.isInteger(s) ? (_a2 = r == null ? void 0 : r.list) == null ? void 0 : _a2[s] : void 0;
  }
  Object.fromEntries(Array.from({
    length: 12
  }, (t, e) => [
    String(e === 0 ? 12 : e),
    e * 30
  ]));
  const pi = "back";
  function Ow(t, e, n = "Back") {
    if (t.keepShape) return t;
    const r = t.shape.slices.map((u) => t.items[u.id]).filter((u) => !!u), s = r.map((u, f) => `i${f}`), a = Rw([
      {
        id: pi,
        direction: e + 180
      }
    ], s), c = {
      [pi]: {
        label: n,
        action: pi
      }
    };
    return r.forEach((u, f) => c[s[f]] = u), {
      ...t,
      shape: {
        ...t.shape,
        slices: a
      },
      items: c
    };
  }
  const Xu = {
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
  function Ku(t) {
    return t ? Object.keys(Xu).filter((e) => t[e]).map((e) => `${Xu[e]}:${t[e]}`).join(";") : "";
  }
  const Fw = {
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
  class Nw {
    constructor(e, n = {}) {
      this.pie = e, this.phase = "closed", this.current = null, this.targets = [], this.x = 0, this.y = 0, this.movedAt = 0, this.furthest = 0, this.sx = 0, this.sy = 0, this.visible = false, this.restX = 0, this.restY = 0, this.nudged = 0, this.policy = {
        ...Fw,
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
      const n = (_a2 = Nn(this.pie, e)) == null ? void 0 : _a2.pull;
      if (!n) return 1;
      const s = (((_b2 = this.pie.shape.slices.find((g) => g.id === e.split(".")[0])) == null ? void 0 : _b2.direction) ?? 0) * Math.PI / 180, a = (g, v) => g * Math.sin(s) - v * Math.cos(s), c = n.most ?? 1 / 0, [u, f] = [
        this.pullFrom(e),
        this.pie.shape.center.radius
      ], h = this.visible && Math.hypot(this.x, this.y) >= f ? a(this.x, this.y) - u : 0;
      return n.smooth ? Math.min(c, Math.max(0, 1 + h / (h > 0 ? n.step : Math.max(1, u - f)) + this.nudged / 10)) : Math.min(c, Math.max(1, 1 + Math.max(0, Math.floor(h / n.step)) + this.nudged));
    }
    pullFrom(e) {
      var _a2, _b2;
      const r = (((_a2 = this.pie.shape.slices.find((a) => a.id === e.split(".")[0])) == null ? void 0 : _a2.direction) ?? 0) * Math.PI / 180, s = this.targets.find((a) => a.id === e);
      return s ? Math.max(...[
        s.x,
        s.x + s.w
      ].flatMap((a) => [
        s.y,
        s.y + s.h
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
      const s = this.policy.smoothing;
      this.sx = this.sx * s + e * (1 - s), this.sy = this.sy * s + n * (1 - s);
      const a = this.current;
      this.current = this.pick(), this.current !== a && (this.nudged = 0);
    }
    aim(e, n) {
      if (this.phase === "closed") return;
      const r = this.current;
      this.current = $l(this.pie.shape, e) ?? this.current, this.current !== r && (this.nudged = 0), this.visible = true, this.clock(n);
    }
    choices() {
      var _a2, _b2;
      const e = this.pie.shape.center.target ? [
        En
      ] : [];
      for (const n of this.pie.shape.slices) {
        const r = this.pie.items[n.id];
        n.enabled === false || !r || ((r.label || !((_a2 = r.list) == null ? void 0 : _a2.length)) && e.push(n.id), (_b2 = r.list) == null ? void 0 : _b2.forEach((s, a) => e.push(`${n.id}.${a}`)));
      }
      return e.filter((n) => this.choosable(n));
    }
    step(e, n) {
      if (this.phase === "closed") return;
      const r = this.choices();
      if (!r.length) return;
      const s = this.current === null ? -1 : r.indexOf(this.current);
      this.current = r[(s + e + r.length) % r.length] ?? this.current, this.nudged = 0, this.visible = true, this.clock(n);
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
      if (this.pie.linear) return Yu(this.targets, this.x, this.y);
      const e = this.pie.shape, n = () => Math.hypot(this.sx, this.sy) >= this.policy.minMotion ? $l(e, bc(this.sx, this.sy)) : this.current;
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
      return Yu(this.targets, this.x, this.y) ?? Pw(this.pie.shape, this.x, this.y);
    }
    choosable(e) {
      if (e === null) return false;
      if (e === En) return !!this.pie.shape.center.target;
      const n = Nn(this.pie, e);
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
      const n = Nn(this.pie, e);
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
  var Dw = ae('<span class="state svelte-aa7qmt" aria-hidden="true"> </span>'), Uw = ae('<span class="mark svelte-aa7qmt" aria-hidden="true"> </span>'), $w = ae('<span tabindex="-1"><!> <!></span>'), Bw = ur('<circle class="shadow svelte-aa7qmt"></circle>'), Ww = ur("<path></path>"), zw = ur('<path class="lit svelte-aa7qmt"></path>'), Hw = ur('<line class="edge svelte-aa7qmt"></line>'), qw = ur("<line></line>"), Vw = ur('<line class="notch passed svelte-aa7qmt"></line>'), Yw = ae("<div><!> <!></div>"), jw = ae('<span class="title svelte-aa7qmt"> </span>'), Gw = ae("<span> </span>"), Xw = ae('<div role="menu"><svg width="2" height="2" viewBox="-1 -1 2 2" overflow="visible" aria-hidden="true" class="svelte-aa7qmt"><defs><radialGradient gradientUnits="userSpaceOnUse" cx="0" cy="0"><stop offset="0"></stop><stop></stop><stop></stop><stop offset="1" stop-opacity="0"></stop></radialGradient></defs><!><!><!><!><!><!><circle></circle></svg> <!> <!> <!> <span class="spoken svelte-aa7qmt" aria-live="assertive"> </span> <span class="spoken svelte-aa7qmt" aria-live="polite"> </span></div>'), Kw = ur('<svg class="virtual-pointer svelte-aa7qmt" width="13" height="20" viewBox="0 0 13 20" aria-hidden="true"><path d="M1 1 L1 16 L5 12 L8 19 L10 18 L7 11 L12 11 Z" fill="#000" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"></path></svg>'), Jw = ae("<!>  <!>", 1);
  function Do(t, e) {
    _t(e, true);
    const n = (W, ue = ya, De = ya, rt = ya) => {
      const at = ye(() => ue().radio ? "menuitemradio" : ue().checked !== void 0 ? "menuitemcheckbox" : "menuitem");
      var Ge = $w(), bt = P(Ge);
      {
        var St = (xt) => {
          var hn = Dw(), zn = P(hn, true);
          S(hn), ve(() => oe(zn, ue().radio ? ue().checked ? "\u25C9" : "\u25CB" : ue().checked ? "\u2611" : "\u2610")), V(xt, hn);
        };
        Le(bt, (xt) => {
          o(at) !== "menuitem" && xt(St);
        });
      }
      var Ft = A(bt, 1, true), Tt = A(Ft);
      {
        var _n = (xt) => {
          var hn = Uw(), zn = P(hn, true);
          S(hn), ve((Yn) => oe(zn, Yn), [
            () => T(ue())
          ]), V(xt, hn);
        }, b = ye(() => T(ue()));
        Le(Tt, (xt) => {
          o(b) && xt(_n);
        });
      }
      S(Ge), ve((xt, hn) => {
        et(Ge, 1, pr([
          "label",
          {
            entry: rt(),
            current: o(I) === De(),
            off: ue().disabled,
            readout: ue().readout,
            info: ue().info || ue().readout,
            wrap: ue().wrap
          }
        ]), "svelte-aa7qmt"), he(Ge, "role", o(at)), he(Ge, "aria-checked", o(at) === "menuitem" ? void 0 : !!ue().checked), At(Ge, xt), he(Ge, "aria-disabled", ue().disabled || void 0), he(Ge, "aria-haspopup", ue().submenu ? "menu" : void 0), he(Ge, "aria-roledescription", ue().info || ue().readout ? "information" : void 0), he(Ge, "title", ue().about), he(Ge, "data-target", De()), oe(Ft, hn);
      }, [
        () => Ku(ue().colors),
        () => dn(ue(), De())
      ]), se("click", Ge, () => Wn(De())), V(W, Ge);
    }, r = {
      pie: "\u{1F967}",
      menu: "\u2630",
      command: ""
    };
    let s = Ct(e, "pressed", 3, true), a = Ct(e, "pinned", 3, false), c = Ct(e, "policy", 19, () => ({})), u = Ct(e, "shadow", 19, () => ({})), f = Ct(e, "lock", 3, false), h = Ct(e, "backSlice", 3, false), g = Ct(e, "title", 3, true), v = Ct(e, "describe", 3, true), y = Ct(e, "edgeSlide", 3, false), _ = Ct(e, "marks", 3, r), x = Ct(e, "layout", 19, () => ({})), m = null;
    const T = (W) => {
      if (!_()) return "";
      const ue = {
        ...r,
        ..._()
      };
      return W.submenu ? Gu(W.submenu) ? ue.pie : ue.menu : W.info || W.readout || W.disabled ? "" : ue.command;
    };
    let L = K(Lt([]));
    const k = ye(() => o(L).length ? o(L)[o(L).length - 1].pie : e.pie), D = ye(() => o(L).length ? o(L)[o(L).length - 1].at : e.at);
    let M = {
      x: 0,
      y: 0
    }, I = K(null), N = K(false), B = K(0), z = K(0), pe = 0, be = K(void 0), ke = K(null);
    const te = ye(() => {
      var _a2;
      return ((_a2 = o(k).labels) == null ? void 0 : _a2.radius) ?? 60;
    }), me = ye(() => o(ke) && o(ke).pie === o(k) ? o(ke).radius : o(te)), ie = ye(() => e.radius ?? o(me) + 44), Z = ye(() => o(k).shape.center.radius), _e2 = ye(() => e.edge ?? o(Z) + Math.max(12, (o(me) - o(Z)) * 0.55)), G = ye(() => u().radius ?? o(me) + 64), ce = ye(() => o(G) + 96), Se = ye(() => u().opacity ?? 0.72), Ce = ye(() => o(Se) * 0.55), we = ye(() => o(k).linear ? 4 : 10), q = ye(() => !!o(k).linear), re = 96;
    let Te = K(Lt({
      top: -(o(me) + 24),
      bottom: o(me) + 24
    }));
    const Ee = (W, ue) => {
      const De = W * Math.PI / 180;
      return {
        x: +(Math.sin(De) * ue).toFixed(3),
        y: +(-Math.cos(De) * ue).toFixed(3)
      };
    }, le = ye(() => o(k).shape.slices.length < 2 ? [] : o(k).shape.slices.map((W) => W.direction - W.subtend / 2)), Ne = ye(() => o(I) && o(I) !== En ? o(k).shape.slices.find((W) => (W.id === o(I) || o(I).startsWith(`${W.id}.`)) && !!o(k).items[W.id]) : void 0), Ve = `pie-shadow-${Math.random().toString(36).slice(2, 9)}`, Ye = {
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
    function U(W, ue) {
      Q && Q.item !== W && ne(), !(!(W == null ? void 0 : W.preview) || W.disabled || (Q == null ? void 0 : Q.n) === ue) && (Q = {
        item: W,
        n: ue
      }, W.preview(ue));
    }
    function ne() {
      var _a2, _b2;
      const W = Q;
      Q = null, (_b2 = W == null ? void 0 : (_a2 = W.item).preview) == null ? void 0 : _b2.call(_a2, null);
    }
    function Y() {
      var _a2;
      if (m) {
        if (C(B, m.pulled, true), m.open) {
          const W = m.current && m.current !== En ? Nn(o(k), m.current) : void 0;
          (W == null ? void 0 : W.pull) && C(z, m.pullFrom(m.current), true), U(W, o(B));
        }
        m.current !== o(I) && (C(I, m.current, true), (_a2 = e.onhighlight) == null ? void 0 : _a2.call(e, o(I), o(I) ? Nn(o(k), o(I)) : void 0)), C(N, a() || m.visible, true);
      }
    }
    function Oe(W, ue = false) {
      var _a2, _b2;
      if (Y(), !!W) {
        if ("read" in W) {
          vn(W.read);
          return;
        }
        if ("cancelled" in W && !ue && o(L).length && (W = {
          chosen: pi
        }), "chosen" in W) {
          const De = W.chosen, rt = De === En ? void 0 : Nn(o(k), De);
          if ((rt == null ? void 0 : rt.preview) && ((Q == null ? void 0 : Q.item) !== rt && U(rt, 1), Q = null), De === pi && o(L).length) {
            C(L, o(L).slice(0, -1).map((at, Ge, bt) => Ge === bt.length - 1 ? {
              ...at,
              at: {
                ...M
              }
            } : at), true), o(L).length || C(Ie, {
              ...M
            }, true), sn(false);
            return;
          }
          if (rt && Gu(rt.submenu)) {
            const at = o(k).shape.slices.find((Ge) => Ge.id === De.split(".")[0]);
            C(L, [
              ...o(L),
              {
                pie: h() ? Ow(rt.submenu, (at == null ? void 0 : at.direction) ?? 0) : rt.submenu,
                at: {
                  ...M
                }
              }
            ], true), sn(false);
            return;
          }
          It(), C(L, [], true), Ze(), (_a2 = e.onchoose) == null ? void 0 : _a2.call(e, De, rt);
          return;
        }
        It(), C(L, [], true), Ze(), (_b2 = e.oncancel) == null ? void 0 : _b2.call(e);
      }
    }
    let Ie = K(null);
    const dt = ye(() => o(Ie) ?? e.at);
    let J = K(Lt({
      x: 0,
      y: 0
    }));
    const fe = ye(() => {
      const W = (o(L).length ? o(D) : o(dt)) ?? e.at;
      return W ? {
        x: W.x + o(J).x,
        y: W.y + o(J).y
      } : null;
    });
    let j = K(null), qe = false, Ue = false;
    const ze = () => typeof document < "u" && !!document.pointerLockElement;
    function Je() {
      var _a2, _b2;
      if (ze() || typeof document > "u") return;
      const W = document.documentElement;
      try {
        const ue = (_a2 = W.requestPointerLock) == null ? void 0 : _a2.call(W);
        Ue = true, (_b2 = ue == null ? void 0 : ue.catch) == null ? void 0 : _b2.call(ue, () => Ue = false);
      } catch {
        Ue = false;
      }
    }
    function Ze() {
      Ue && (Ue = false, typeof document < "u" && document.pointerLockElement === document.documentElement && document.exitPointerLock());
    }
    function X() {
      const W = o(fe);
      m && W && ze() && C(j, {
        x: W.x + m.x,
        y: W.y + m.y
      }, true);
    }
    ht(() => (o(fe), gr(X), document.addEventListener("pointerlockchange", X), () => document.removeEventListener("pointerlockchange", X)));
    function Ae(W) {
      M = {
        x: W.clientX,
        y: W.clientY
      };
      const ue = o(fe);
      if (W.clientX, W.clientY, !m || !ue) return;
      const De = !!document.pointerLockElement;
      De ? m.motion(W.movementX, W.movementY, W.timeStamp) : m.pointer(W.clientX - ue.x, W.clientY - ue.y, W.timeStamp), C(j, De ? {
        x: ue.x + m.x,
        y: ue.y + m.y
      } : null, true), Y();
    }
    function He(W) {
      !m || a() || (W.preventDefault(), W.stopPropagation());
    }
    function je() {
      const W = (rt) => {
        rt.preventDefault(), rt.stopPropagation(), ue();
      }, ue = () => {
        window.removeEventListener("click", W, true), clearTimeout(De);
      };
      window.addEventListener("click", W, true);
      const De = setTimeout(ue, 400);
    }
    function ct(W) {
      !m || a() || (W.preventDefault(), W.stopPropagation(), m.press(W.timeStamp), Y());
    }
    function wt(W) {
      !m || a() || (W.preventDefault(), W.stopPropagation(), qe = false, ze() || C(j, null), Oe(m.release(W.timeStamp)), m || je());
    }
    const Re = /* @__PURE__ */ new Set(), $e = {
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
    function ut(W) {
      Re.delete(W.key);
    }
    function Jt(W) {
      var _a2, _b2;
      if (!m) return;
      if (W.key === "Escape") {
        W.preventDefault(), Oe(m.cancel(), true);
        return;
      }
      if ($e[W.key] && o(q)) {
        W.preventDefault(), W.stopPropagation(), m.step(W.key === "ArrowDown" || W.key === "ArrowRight" ? 1 : -1, W.timeStamp), Y();
        return;
      }
      if ($e[W.key]) {
        W.preventDefault(), W.stopPropagation(), Re.add(W.key);
        let rt = 0, at = 0;
        for (const Ge of Re) rt += $e[Ge][0], at += $e[Ge][1];
        (rt || at) && m.aim(bc(rt, at), W.timeStamp), Y();
        return;
      }
      if (W.key === "Tab") {
        W.preventDefault(), W.stopPropagation(), m.step(W.shiftKey ? -1 : 1, W.timeStamp), Y();
        return;
      }
      if (W.key === "Enter" || W.key === " ") {
        W.preventDefault(), W.stopPropagation(), Oe(m.choose(W.timeStamp), true);
        return;
      }
      if ((W.key === "+" || W.key === "=" || W.key === "-") && o(I) && ((_a2 = Nn(o(k), o(I))) == null ? void 0 : _a2.pull)) {
        W.preventDefault(), W.stopPropagation(), m.nudge(W.key === "-" ? -1 : 1), Y();
        return;
      }
      const ue = Ye[W.code];
      if (ue === void 0) return;
      W.preventDefault();
      const De = ue === "center" ? o(k).shape.center.target ? En : null : $l(o(k).shape, ue);
      De && (De === En || o(k).items[De] && !((_b2 = o(k).items[De]) == null ? void 0 : _b2.disabled)) && Oe({
        chosen: De
      });
    }
    function yt() {
      m && (m.tick(performance.now()), Y(), o(N) || (pe = requestAnimationFrame(yt)));
    }
    function sn(W = s()) {
      if (It(), !e.at) return;
      C(J, {
        x: 0,
        y: 0
      }, true), C(j, null), o(L).length || o(Ie) ? {
        ...M
      } : {
        ...e.at
      }, m = new Nw(o(k), c());
      const ue = performance.now();
      qe = W && !a(), qe && !o(L).length && !o(Ie) && ({
        ...e.at
      }, f() && Je()), W && !a() ? m.press(ue) : m.openClicked(ue), Y(), X(), window.addEventListener("pointermove", Ae, true), window.addEventListener("pointerdown", ct, true), window.addEventListener("pointerup", wt, true), window.addEventListener("keydown", Jt, true), window.addEventListener("keyup", ut, true);
      for (const De of [
        "mousedown",
        "mouseup",
        "click",
        "auxclick",
        "contextmenu"
      ]) window.addEventListener(De, He, true);
      o(N) || (pe = requestAnimationFrame(yt));
    }
    function It() {
      if (ne(), m = null, C(I, null), C(B, 0), C(N, false), !(typeof window > "u")) {
        cancelAnimationFrame(pe), window.removeEventListener("pointermove", Ae, true), window.removeEventListener("pointerdown", ct, true), window.removeEventListener("pointerup", wt, true), window.removeEventListener("keydown", Jt, true), window.removeEventListener("keyup", ut, true);
        for (const W of [
          "mousedown",
          "mouseup",
          "click",
          "auxclick",
          "contextmenu"
        ]) window.removeEventListener(W, He, true);
        Re.clear();
      }
    }
    ht(() => (e.at, e.pie, a(), gr(() => {
      C(L, [], true), C(Ie, null), sn();
    }), () => gr(It))), Ql(() => {
      It(), Ze();
    }), ht(() => {
      if (!o(N) || !o(be) || !e.at) return;
      const W = o(be), ue = o(fe) ?? e.at, De = o(me), rt = requestAnimationFrame(() => {
        var _a2, _b2;
        if (!m) return;
        const at = (_a2 = o(k).labels) == null ? void 0 : _a2.fit;
        if (at && !o(q)) {
          const bt = [
            ...W.querySelectorAll(".group[data-dir]")
          ].map((Tt) => {
            const _n = Tt.getBoundingClientRect(), b = wc(Number(Tt.dataset.dir));
            return {
              left: _n.left - ue.x,
              right: _n.right - ue.x,
              top: _n.top - ue.y,
              bottom: _n.bottom - ue.y,
              dx: b.x,
              dy: b.y
            };
          }), St = typeof at == "object" ? at : {}, Ft = Lw(bt, De, o(te), St);
          if (Ft !== De) {
            C(ke, {
              pie: o(k),
              radius: Ft
            });
            return;
          }
        }
        const Ge = [
          ...W.querySelectorAll(".group")
        ].map((bt) => bt.getBoundingClientRect());
        if (Ge.length) {
          const bt = o(q) ? -1 / 0 : o(_e2), St = Math.round(Math.min(-bt, ...Ge.map((Tt) => Tt.top - ue.y))), Ft = Math.round(Math.max(bt, ...Ge.map((Tt) => Tt.bottom - ue.y)));
          (St !== o(Te).top || Ft !== o(Te).bottom) && C(Te, {
            top: St,
            bottom: Ft
          }, true);
        }
        if (Ge.length && !o(J).x && !o(J).y && !Xt && typeof innerWidth == "number") {
          const St = (_b2 = W.querySelector(".title")) == null ? void 0 : _b2.getBoundingClientRect(), Tt = v() && (!!o(k).note || Object.values(o(k).items).some((yn) => yn == null ? void 0 : yn.about)) ? [
            ...Ge,
            {
              left: ue.x,
              right: ue.x,
              top: ue.y + o(Te).bottom + o(we),
              bottom: ue.y + o(Te).bottom + o(we) + re
            }
          ] : [
            ...Ge
          ];
          St && Tt.push({
            left: ue.x - St.width / 2,
            right: ue.x + St.width / 2,
            top: ue.y + o(Te).top - o(we) - St.height,
            bottom: ue.y + o(Te).top - o(we)
          });
          const _n = Math.min(...Tt.map((yn) => yn.left)), b = Math.max(...Tt.map((yn) => yn.right)), xt = Math.min(...Tt.map((yn) => yn.top)), hn = Math.max(...Tt.map((yn) => yn.bottom)), zn = _n < 4 ? 4 - _n : b > innerWidth - 4 ? innerWidth - 4 - b : 0, Yn = xt < 4 ? 4 - xt : hn > innerHeight - 4 ? innerHeight - 4 - hn : 0;
          if (zn || Yn) {
            const yn = {
              x: Math.round(zn),
              y: Math.round(Yn)
            };
            y() ? it(yn) : C(J, yn, true);
            return;
          }
        }
        m.targets = [
          ...W.querySelectorAll("[data-target]")
        ].map((bt) => {
          const St = bt.getBoundingClientRect();
          return {
            id: bt.dataset.target ?? "",
            x: St.left - ue.x,
            y: St.top - ue.y,
            w: St.width,
            h: St.height
          };
        });
      });
      return () => cancelAnimationFrame(rt);
    });
    let Xt = false;
    function it(W) {
      Xt = true;
      const ue = performance.now(), De = 180, rt = (at) => {
        const Ge = Math.min(1, (at - ue) / De), bt = 1 - (1 - Ge) ** 3;
        C(J, {
          x: Math.round(W.x * bt),
          y: Math.round(W.y * bt)
        }, true);
        const St = o(fe);
        m && St && ze() && C(j, {
          x: St.x + m.x,
          y: St.y + m.y
        }, true), Ge < 1 && m ? requestAnimationFrame(rt) : Xt = false;
      };
      requestAnimationFrame(rt);
    }
    const dn = (W, ue) => {
      var _a2;
      return ((_a2 = W == null ? void 0 : W.pull) == null ? void 0 : _a2.text) && o(I) === ue && o(B) ? W.pull.text(o(B)) : W == null ? void 0 : W.label;
    }, mn = ye(() => {
      const W = o(I) && o(I) !== En ? Nn(o(k), o(I)) : void 0, ue = (W == null ? void 0 : W.pull) && o(k).shape.slices.find((at) => {
        var _a2;
        return at.id === ((_a2 = o(I)) == null ? void 0 : _a2.split(".")[0]);
      });
      if (!(W == null ? void 0 : W.pull) || !ue) return [];
      const { step: De, most: rt = 1 / 0 } = W.pull;
      return Array.from({
        length: Math.max(0, Math.min(rt, Math.floor(o(B)) + Math.ceil(120 / De), 400) - 1)
      }, (at, Ge) => {
        const bt = Ee(ue.direction, o(z) + (Ge + 1) * De), [St, Ft] = [
          Ee(ue.direction + 90, 1).x,
          Ee(ue.direction + 90, 1).y
        ], Tt = (Ge + 2) % 10 && De < 10 ? 4 : 9;
        return {
          x1: bt.x - St * Tt,
          y1: bt.y - Ft * Tt,
          x2: bt.x + St * Tt,
          y2: bt.y + Ft * Tt,
          passed: Ge + 2 <= o(B)
        };
      });
    }), fn = ye(() => {
      var _a2;
      const W = o(I) && o(I) !== En ? Nn(o(k), o(I)) : void 0, ue = ((_a2 = W == null ? void 0 : W.pull) == null ? void 0 : _a2.smooth) && o(k).shape.slices.find((De) => {
        var _a3;
        return De.id === ((_a3 = o(I)) == null ? void 0 : _a3.split(".")[0]);
      });
      return !(W == null ? void 0 : W.pull) || !ue ? null : {
        a: Ee(ue.direction, o(Z)),
        b: Ee(ue.direction, o(B) <= 1 ? o(Z) + (o(z) - o(Z)) * o(B) : o(z) + (o(B) - 1) * W.pull.step)
      };
    });
    let ot = K(null), Wt = K(0);
    ht(() => {
      o(on), o(fe), o(J);
      const W = o(ot);
      if (!W || typeof innerWidth != "number") return;
      const ue = requestAnimationFrame(() => {
        const De = W.getBoundingClientRect(), rt = 4, at = De.left - o(Wt), Ge = De.right - o(Wt);
        C(Wt, at < rt ? rt - at : Ge > innerWidth - rt ? innerWidth - rt - Ge : 0, true);
      });
      return () => cancelAnimationFrame(ue);
    });
    const wn = ye(() => {
      var _a2;
      return o(I) && o(I) !== En ? ((_a2 = Nn(o(k), o(I))) == null ? void 0 : _a2.about) ?? "" : "";
    }), on = ye(() => o(wn) || (o(I) ? "" : o(k).note ?? ""));
    function Wn(W) {
      var _a2;
      const ue = Nn(o(k), W);
      !a() || !ue || ue.disabled || ((ue.info || ue.readout) && !ue.submenu ? vn(W) : (_a2 = e.onchoose) == null ? void 0 : _a2.call(e, W, ue));
    }
    function gn(W) {
      const ue = {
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
      }[W.anchor], De = {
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
      }[W.justify], at = W.flow === "up" || W.flow === "down" ? {
        start: "flex-start",
        middle: "center",
        end: "flex-end"
      }[W.anchor] : {
        first: "flex-start",
        top: "flex-start",
        middle: "center",
        bottom: "flex-end"
      }[W.justify];
      return {
        translate: `${ue[0]} ${De[0]}`,
        origin: `${ue[1]} ${De[1]}`,
        align: at
      };
    }
    const nt = (W) => (W ?? "").replace(/\s*\n\s*/g, " "), Fe = (W) => W ? W.submenu ? ", submenu" : W.info || W.readout ? ", information" : W.disabled ? ", unavailable" : W.radio || W.checked !== void 0 ? W.checked ? ", checked" : ", not checked" : "" : "";
    let Ot = K("");
    function vn(W) {
      var _a2;
      const ue = Nn(o(k), W), De = [
        nt(ue == null ? void 0 : ue.label),
        ue == null ? void 0 : ue.about
      ].filter(Boolean).join(". ");
      C(Ot, o(Ot) === De ? `${De} ` : De, true), (_a2 = e.onread) == null ? void 0 : _a2.call(e, W, ue);
    }
    var en = Jw(), Vr = gt(en);
    {
      var Mr = (W) => {
        const ue = ye(() => o(fe) ?? e.at);
        var De = Xw();
        let rt;
        var at = P(De), Ge = P(at), bt = P(Ge), St = P(bt);
        At(St, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var Ft = A(St);
        At(Ft, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var Tt = A(Ft);
        At(Tt, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var _n = A(Tt);
        At(_n, "", {}, {
          "stop-color": "var(--pie-shadow)"
        }), S(bt), S(Ge);
        var b = A(Ge);
        {
          var xt = (H) => {
            var de = Bw();
            ve(() => {
              he(de, "r", o(ce)), he(de, "fill", `url(#${Ve})`);
            }), V(H, de);
          };
          Le(b, (H) => {
            o(q) || H(xt);
          });
        }
        var hn = A(b);
        {
          var zn = (H) => {
            var de = Bn(), xe = gt(de);
            lt(xe, 17, () => o(k).shape.slices, (Qe) => Qe.id, (Qe, Xe) => {
              const Nt = ye(() => o(k).items[o(Xe).id]);
              var vt = Ww();
              ve((Dt) => {
                var _a2;
                he(vt, "d", Dt), he(vt, "data-slot", o(Xe).id), et(vt, 0, pr([
                  "hit",
                  {
                    off: !o(Nt) || o(Xe).enabled === false || ((_a2 = o(Nt)) == null ? void 0 : _a2.disabled)
                  }
                ]), "svelte-aa7qmt");
              }, [
                () => ju(o(k).shape, o(Xe), o(ie))
              ]), se("click", vt, () => Wn(o(Xe).id)), V(Qe, vt);
            }), V(H, de);
          };
          Le(hn, (H) => {
            a() && !o(q) && H(zn);
          });
        }
        var Yn = A(hn);
        {
          var yn = (H) => {
            var de = zw();
            ve((xe) => he(de, "d", xe), [
              () => ju(o(k).shape, o(Ne), o(_e2))
            ]), V(H, de);
          };
          Le(Yn, (H) => {
            o(Ne) && !o(q) && H(yn);
          });
        }
        var Yt = A(Yn);
        lt(Yt, 17, () => o(q) ? [] : o(le), ao, (H, de) => {
          const xe = ye(() => Ee(o(de), o(Z))), Qe = ye(() => Ee(o(de), o(_e2)));
          var Xe = Hw();
          ve(() => {
            he(Xe, "x1", o(xe).x), he(Xe, "y1", o(xe).y), he(Xe, "x2", o(Qe).x), he(Xe, "y2", o(Qe).y);
          }), V(H, Xe);
        });
        var jn = A(Yt);
        lt(jn, 17, () => o(mn), ao, (H, de) => {
          var xe = qw();
          ve(() => {
            he(xe, "x1", o(de).x1), he(xe, "y1", o(de).y1), he(xe, "x2", o(de).x2), he(xe, "y2", o(de).y2), et(xe, 0, pr([
              "notch",
              {
                passed: o(de).passed
              }
            ]), "svelte-aa7qmt");
          }), V(H, xe);
        });
        var Cn = A(jn);
        {
          var Cr = (H) => {
            var de = Vw();
            ve(() => {
              he(de, "x1", o(fn).a.x), he(de, "y1", o(fn).a.y), he(de, "x2", o(fn).b.x), he(de, "y2", o(fn).b.y);
            }), V(H, de);
          };
          Le(Cn, (H) => {
            o(fn) && H(Cr);
          });
        }
        var fr = A(Cn);
        S(at);
        var st = A(at, 2);
        lt(st, 17, () => o(k).shape.slices, (H) => H.id, (H, de) => {
          const xe = ye(() => o(k).items[o(de).id]);
          var Qe = Bn(), Xe = gt(Qe);
          {
            var Nt = (vt) => {
              const Dt = ye(() => {
                var _a2;
                return Cw(o(de).direction, o(me), (_a2 = o(k).labels) == null ? void 0 : _a2.rotate, {
                  ...x(),
                  ...o(k).labels,
                  ...o(xe).layout
                });
              }), Ut = ye(() => gn(o(Dt)));
              var Pn = Yw();
              let Qt;
              var Tn = P(Pn);
              {
                var Xn = (rr) => {
                  n(rr, () => o(xe), () => o(de).id, () => false);
                };
                Le(Tn, (rr) => {
                  o(xe).label && rr(Xn);
                });
              }
              var Ui = A(Tn, 2);
              lt(Ui, 17, () => o(xe).list ?? [], ao, (rr, oa, ps) => {
                n(rr, () => o(oa), () => `${o(de).id}.${ps}`, () => true);
              }), S(Pn), ve(() => {
                et(Pn, 1, pr([
                  "group",
                  `flow-${o(Dt).flow}`
                ]), "svelte-aa7qmt"), he(Pn, "data-dir", o(de).direction), Qt = At(Pn, "", Qt, {
                  left: `${o(Dt).x ?? ""}px`,
                  top: `${o(Dt).y ?? ""}px`,
                  translate: o(Ut).translate,
                  "transform-origin": o(Ut).origin,
                  "align-items": o(q) ? "stretch" : o(Ut).align,
                  transform: o(Dt).rotate ? `rotate(${o(Dt).rotate}deg)` : void 0
                });
              }), V(vt, Pn);
            };
            Le(Xe, (vt) => {
              var _a2;
              o(xe) && (o(xe).label || ((_a2 = o(xe).list) == null ? void 0 : _a2.length)) && vt(Nt);
            });
          }
          V(H, Qe);
        });
        var Yr = A(st, 2);
        {
          var kn = (H) => {
            var de = jw();
            let xe;
            var Qe = P(de, true);
            S(de), ve(() => {
              xe = At(de, "", xe, {
                "--t": `${o(Te).top - o(we)}px`
              }), oe(Qe, o(k).label);
            }), V(H, de);
          };
          Le(Yr, (H) => {
            g() && o(k).label && H(kn);
          });
        }
        var jr = A(Yr, 2);
        {
          var Gn = (H) => {
            var de = Gw();
            let xe;
            var Qe = P(de, true);
            S(de), ln(de, (Xe) => C(ot, Xe), () => o(ot)), ve(() => {
              et(de, 1, pr([
                "about",
                {
                  note: !o(wn)
                }
              ]), "svelte-aa7qmt"), xe = At(de, "", xe, {
                "--d": `${o(Te).bottom + o(we)}px`,
                "--dw": "416px",
                "--dh": "96px",
                "--ds": `${o(Wt) ?? ""}px`
              }), oe(Qe, o(on));
            }), V(H, de);
          };
          Le(jr, (H) => {
            v() && o(on) && H(Gn);
          });
        }
        var yr = A(jr, 2), js = P(yr, true);
        S(yr);
        var hs = A(yr, 2), O = P(hs, true);
        S(hs), S(De), ln(De, (H) => C(be, H), () => o(be)), ve((H, de) => {
          et(De, 1, pr([
            "pie",
            {
              pinned: a(),
              linear: o(q)
            }
          ]), "svelte-aa7qmt"), rt = At(De, H, rt, {
            left: `${o(ue).x ?? ""}px`,
            top: `${o(ue).y ?? ""}px`
          }), he(De, "aria-label", o(k).label ?? "Pie menu"), he(bt, "id", Ve), he(bt, "r", o(ce)), he(St, "stop-opacity", o(Ce)), he(Ft, "offset", 0.55 * o(me) / o(ce)), he(Ft, "stop-opacity", o(Ce)), he(Tt, "offset", o(G) / o(ce)), he(Tt, "stop-opacity", o(Se)), he(fr, "r", o(q) ? 0 : o(Z)), et(fr, 0, pr([
            "center",
            {
              current: o(I) === En,
              target: o(k).shape.center.target
            }
          ]), "svelte-aa7qmt"), oe(js, de), oe(O, o(Ot));
        }, [
          () => Ku({
            ...e.colors,
            ...o(k).colors
          }),
          () => o(I) === En ? "Centre" : o(I) ? `${nt(dn(Nn(o(k), o(I)), o(I)))}${Fe(Nn(o(k), o(I)))}${o(wn) ? `. ${o(wn)}` : ""}` : ""
        ]), V(W, De);
      };
      Le(Vr, (W) => {
        e.at && o(N) && W(Mr);
      });
    }
    var ds = A(Vr, 2);
    {
      var fs = (W) => {
        var ue = Kw();
        let De;
        ve(() => De = At(ue, "", De, {
          left: `${o(j).x ?? ""}px`,
          top: `${o(j).y ?? ""}px`
        })), V(W, ue);
      };
      Le(ds, (W) => {
        o(j) && W(fs);
      });
    }
    V(t, en), kt();
  }
  rn([
    "click"
  ]);
  var Qw = ur('<rect height="1"></rect>'), Zw = ur('<svg class="svg-pointer svelte-psqoir" data-part="pointer" aria-hidden="true" shape-rendering="crispEdges"></svg>');
  function e0(t, e) {
    _t(e, true);
    let n = Ct(e, "hotX", 3, 0), r = Ct(e, "hotY", 3, 0), s = Ct(e, "at", 19, () => ({
      x: 0,
      y: 0
    })), a = Ct(e, "scale", 3, 1), c = Ct(e, "dark", 3, "#000"), u = Ct(e, "light", 3, "#fff"), f = K(Lt(s().x)), h = K(Lt(s().y));
    const g = ye(() => {
      const m = [];
      return e.rows.forEach((T, L) => {
        let k = 0;
        for (; k < T.length; ) {
          const D = T[k];
          if (D !== "X" && D !== ".") {
            k++;
            continue;
          }
          let M = k;
          for (; M < T.length && T[M] === D; ) M++;
          m.push({
            x: k,
            y: L,
            w: M - k,
            dark: D === "X"
          }), k = M;
        }
      }), m;
    }), v = ye(() => Math.max(...e.rows.map((m) => m.length)));
    function y(m) {
      C(f, m.clientX, true), C(h, m.clientY, true);
    }
    var _ = Zw();
    An("pointermove", zr, y), An("pointerdown", zr, y);
    let x;
    lt(_, 21, () => o(g), ao, (m, T) => {
      var L = Qw();
      ve(() => {
        he(L, "x", o(T).x), he(L, "y", o(T).y), he(L, "width", o(T).w), he(L, "fill", o(T).dark ? c() : u());
      }), V(m, L);
    }), S(_), ve(() => {
      he(_, "width", o(v) * a()), he(_, "height", e.rows.length * a()), he(_, "viewBox", `0 0 ${o(v) ?? ""} ${e.rows.length ?? ""}`), x = At(_, "", x, {
        left: `${o(f) - n() * a()}px`,
        top: `${o(h) - r() * a()}px`
      });
    }), V(t, _), kt();
  }
  const Ju = {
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
  function Lr(t) {
    const e = Pi[t];
    return {
      label: e.label,
      about: e.disabled ? [
        `${e.label}: not ready yet`,
        Ju[t]
      ].filter(Boolean).join(`
`) : [
        `${e.label}, ${fc(e)}`,
        Ju[t]
      ].filter(Boolean).join(`
`),
      action: t,
      ...e.disabled ? {
        disabled: true
      } : {}
    };
  }
  const qa = (t) => ((90 - t) % 360 + 360) % 360;
  function t0() {
    const t = ls({
      count: 6,
      first: qa(270),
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
    ].map(Lr)), e = ls({
      count: 6,
      first: qa(270),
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
    ].map(Lr));
    return ls({
      count: 8,
      first: qa(0),
      clockwise: false,
      label: "Tools",
      note: `Every tool, around the pointer:
point at one and let go,
or flick without looking`
    }, [
      Lr("road"),
      Lr("bulldoze"),
      {
        label: "Zone",
        about: "Zones, police, fire, query",
        submenu: t
      },
      Lr("wire"),
      Lr("rail"),
      Lr("chalk"),
      {
        label: "Build",
        about: "Power, ports, stadium, park",
        submenu: e
      },
      Lr("eraser")
    ]);
  }
  var n0 = ae('<div class="instant-tip svelte-g597px" role="tooltip"> </div>');
  function r0(t, e) {
    _t(e, true);
    let n = K(null), r = K(0), s = K(0);
    ht(() => {
      if (Mn.text, Mn.x, Mn.y, !o(n) || !Mn.text) return;
      const f = o(n).getBoundingClientRect();
      C(r, Math.max(6, Math.min(innerWidth - f.width - 6, Mn.x - f.width / 2)), true), C(s, Mn.y + f.height > innerHeight - 6 ? Math.max(6, Mn.below - f.height - 6) : Mn.y, true);
    });
    var a = Bn(), c = gt(a);
    {
      var u = (f) => {
        var h = n0();
        let g;
        var v = P(h, true);
        S(h), ln(h, (y) => C(n, y), () => o(n)), ve(() => {
          g = At(h, "", g, {
            left: `${o(r) ?? ""}px`,
            top: `${o(s) ?? ""}px`
          }), oe(v, Mn.text);
        }), V(f, h);
      };
      Le(c, (f) => {
        Mn.text && f(u);
      });
    }
    V(t, a), kt();
  }
  const Br = Lt({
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
  function Uo() {
    return gr(() => Br.open++), () => {
      gr(() => Br.open = Math.max(0, Br.open - 1));
    };
  }
  const $o = typeof location > "u" ? false : new URLSearchParams(location.search).get("lock") === "1", s0 = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  }), Af = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  }), Nr = (t) => (t < 0 ? "-$" : "$") + s0.format(Math.abs(t)), mi = (t) => Af.format(t), Qu = (t) => (t > 0 ? "+" : "") + Af.format(t), i0 = [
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
  ], _c = (t, e) => `${i0[t] ?? ""} ${e}`;
  var o0 = ae('<p class="waiting svelte-16u5g1o" role="status">The year is waiting for its budget.</p>'), a0 = ae('<div class="service indent svelte-16u5g1o"><label class="slider svelte-16u5g1o"><span class="name svelte-16u5g1o"> </span> <input type="range" min="0" max="100" step="1" class="svelte-16u5g1o"/> <span class="num svelte-16u5g1o"> </span></label> <div class="detail svelte-16u5g1o"> </div></div>'), l0 = ae('<button type="button" class="svelte-16u5g1o">Cancel</button>'), c0 = ae('<div data-panel-body="budget"><!> <section class="group"><h3 class="group-title">Taxes</h3> <label class="slider indent svelte-16u5g1o"><span class="name svelte-16u5g1o">Tax rate:</span> <input type="range" min="0" max="20" step="1" class="svelte-16u5g1o"/> <span class="num svelte-16u5g1o"> </span></label></section> <section class="group"><h3 class="group-title">Funding</h3> <!></section> <section class="group"><h3 class="group-title">This year</h3> <dl class="rows"><dt>Taxes collected</dt> <dd> </dd> <dt>Cash flow</dt> <dd> </dd> <dt>Previous funds</dt> <dd> </dd> <dt>Current funds</dt> <dd> </dd></dl></section> <div class="controls svelte-16u5g1o"><label class="check svelte-16u5g1o"><input type="checkbox"/> Auto-budget</label> <label class="check svelte-16u5g1o"><input type="checkbox"/> Pause</label></div> <div class="actions svelte-16u5g1o"><!> <button type="button" class="continue svelte-16u5g1o"> </button></div></div>');
  function u0(t, e) {
    _t(e, true);
    const n = ye(dw), r = ye(() => ee.simPaused), s = () => void qt.dispatch("sim.toggle-pause", {
      source: "panel"
    });
    function a() {
      o(n).waiting && Sf(), ee.simPaused && s();
    }
    var c = c0(), u = P(c);
    {
      var f = (we) => {
        var q = o0();
        V(we, q);
      };
      Le(u, (we) => {
        o(n).waiting && we(f);
      });
    }
    var h = A(u, 2), g = A(P(h), 2), v = A(P(g), 2);
    Vt(v);
    var y = A(v, 2), _ = P(y);
    S(y), S(g), S(h);
    var x = A(h, 2), m = A(P(x), 2);
    lt(m, 16, () => _f, (we) => we, (we, q) => {
      const re = ye(() => o(n)[q]);
      var Te = a0(), Ee = P(Te), le = P(Ee), Ne = P(le);
      S(le);
      var Ve = A(le, 2);
      Vt(Ve);
      var Ye = A(Ve, 2), Q = P(Ye);
      S(Ye), S(Ee);
      var U = A(Ee, 2), ne = P(U);
      S(U), S(Te), ve((Y, Oe, Ie, dt) => {
        oe(Ne, `${uw[q] ?? ""}:`), Vn(Ve, Y), oe(Q, `${Oe ?? ""}%`), oe(ne, `${Ie ?? ""} of ${dt ?? ""} requested`);
      }, [
        () => Math.round(o(re).percent * 100),
        () => Math.round(o(re).percent * 100),
        () => Nr(o(re).granted),
        () => Nr(o(re).requested)
      ]), se("input", Ve, (Y) => kf(q, Number(Y.currentTarget.value) / 100)), V(we, Te);
    }), S(x);
    var T = A(x, 2), L = A(P(T), 2), k = A(P(L), 2), D = P(k, true);
    S(k);
    var M = A(k, 4);
    let I;
    var N = P(M, true);
    S(M);
    var B = A(M, 4), z = P(B, true);
    S(B);
    var pe = A(B, 4), be = P(pe, true);
    S(pe), S(L), S(T);
    var ke = A(T, 2), te = P(ke), me = P(te);
    Vt(me), nn(), S(te);
    var ie = A(te, 2), Z = P(ie);
    Vt(Z), nn(), S(ie), S(ke);
    var _e2 = A(ke, 2), G = P(_e2);
    {
      var ce = (we) => {
        var q = l0();
        se("click", q, function(...re) {
          pw == null ? void 0 : pw.apply(this, re);
        }), V(we, q);
      };
      Le(G, (we) => {
        o(n).waiting && we(ce);
      });
    }
    var Se = A(G, 2), Ce = P(Se, true);
    S(Se), S(_e2), S(c), ve((we, q, re, Te) => {
      Vn(v, o(n).tax), oe(_, `${o(n).tax ?? ""}%`), oe(D, we), I = et(M, 1, "", null, I, {
        negative: o(n).cashFlow < 0,
        positive: o(n).cashFlow > 0
      }), oe(N, q), oe(z, re), oe(be, Te), Un(me, o(n).auto), Un(Z, o(r)), Se.disabled = !o(r) && !o(n).waiting, oe(Ce, o(n).waiting ? "Accept and continue" : "Continue");
    }, [
      () => Nr(o(n).collected),
      () => Nr(o(n).cashFlow),
      () => Nr(o(n).previous),
      () => Nr(o(n).current)
    ]), se("input", v, (we) => yc(Number(we.currentTarget.value))), se("change", me, (we) => fw(we.currentTarget.checked)), se("change", Z, s), se("click", Se, a), V(t, c), kt();
  }
  rn([
    "input",
    "change",
    "click"
  ]);
  const Cs = "/tmp/micropolis-scratch.cty";
  function Pf(t) {
    const e = t.FS;
    if (!e) throw new Error("the engine was built without its file system exported (makefile EXPORTED_RUNTIME_METHODS)");
    try {
      e.mkdir("/tmp");
    } catch {
    }
    return e;
  }
  function mo(t, e) {
    const n = Pf(t);
    if (!e.saveFile(Cs)) throw new Error("the engine could not save the city");
    const r = n.readFile(Cs).slice();
    return n.unlink(Cs), r;
  }
  function Bl(t, e, n) {
    const r = Pf(t);
    r.writeFile(Cs, n);
    const s = e.loadCity(Cs);
    return r.unlink(Cs), s;
  }
  const d0 = "micropolis", Bo = "cities";
  function f0() {
    return new Promise((t, e) => {
      const n = indexedDB.open(d0, 1);
      n.onupgradeneeded = () => {
        n.result.objectStoreNames.contains(Bo) || n.result.createObjectStore(Bo, {
          keyPath: "id"
        });
      }, n.onsuccess = () => t(n.result), n.onerror = () => e(n.error);
    });
  }
  async function Ko(t, e) {
    const n = await f0();
    try {
      return await new Promise((r, s) => {
        const a = e(n.transaction(Bo, t).objectStore(Bo));
        a.onsuccess = () => r(a.result), a.onerror = () => s(a.error);
      });
    } finally {
      n.close();
    }
  }
  async function h0() {
    return (await Ko("readonly", (e) => e.getAll())).map(({ bytes: e, game: n, ...r }) => r).sort((e, n) => n.savedAt - e.savedAt);
  }
  async function p0(t) {
    const e = {
      ...t,
      id: t.id ?? crypto.randomUUID(),
      savedAt: Date.now()
    };
    await Ko("readwrite", (a) => a.put(e));
    const { bytes: n, game: r, ...s } = e;
    return s;
  }
  async function Va(t) {
    return Ko("readonly", (e) => e.get(t));
  }
  async function m0(t) {
    await Ko("readwrite", (e) => e.delete(t));
  }
  function eo(t, e) {
    const n = URL.createObjectURL(new Blob([
      t
    ], {
      type: "application/octet-stream"
    })), r = document.createElement("a");
    r.href = n, r.download = e, r.click(), setTimeout(() => URL.revokeObjectURL(n), 1e3);
  }
  const g0 = (t) => `${t.trim().replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "city"}.cty`, kc = Symbol.for("yaml.alias"), Wl = Symbol.for("yaml.document"), Wr = Symbol.for("yaml.map"), Mf = Symbol.for("yaml.pair"), vr = Symbol.for("yaml.scalar"), zs = Symbol.for("yaml.seq"), nr = Symbol.for("yaml.node.type"), Hs = (t) => !!t && typeof t == "object" && t[nr] === kc, Li = (t) => !!t && typeof t == "object" && t[nr] === Wl, Ii = (t) => !!t && typeof t == "object" && t[nr] === Wr, un = (t) => !!t && typeof t == "object" && t[nr] === Mf, Gt = (t) => !!t && typeof t == "object" && t[nr] === vr, Oi = (t) => !!t && typeof t == "object" && t[nr] === zs;
  function an(t) {
    if (t && typeof t == "object") switch (t[nr]) {
      case Wr:
      case zs:
        return true;
    }
    return false;
  }
  function cn(t) {
    if (t && typeof t == "object") switch (t[nr]) {
      case kc:
      case Wr:
      case vr:
      case zs:
        return true;
    }
    return false;
  }
  const Cf = (t) => (Gt(t) || an(t)) && !!t.anchor, Zr = Symbol("break visit"), v0 = Symbol("skip children"), gi = Symbol("remove node");
  function qs(t, e) {
    const n = y0(e);
    Li(t) ? Es(null, t.contents, n, Object.freeze([
      t
    ])) === gi && (t.contents = null) : Es(null, t, n, Object.freeze([]));
  }
  qs.BREAK = Zr;
  qs.SKIP = v0;
  qs.REMOVE = gi;
  function Es(t, e, n, r) {
    const s = b0(t, e, n, r);
    if (cn(s) || un(s)) return w0(t, r, s), Es(t, s, n, r);
    if (typeof s != "symbol") {
      if (an(e)) {
        r = Object.freeze(r.concat(e));
        for (let a = 0; a < e.items.length; ++a) {
          const c = Es(a, e.items[a], n, r);
          if (typeof c == "number") a = c - 1;
          else {
            if (c === Zr) return Zr;
            c === gi && (e.items.splice(a, 1), a -= 1);
          }
        }
      } else if (un(e)) {
        r = Object.freeze(r.concat(e));
        const a = Es("key", e.key, n, r);
        if (a === Zr) return Zr;
        a === gi && (e.key = null);
        const c = Es("value", e.value, n, r);
        if (c === Zr) return Zr;
        c === gi && (e.value = null);
      }
    }
    return s;
  }
  function y0(t) {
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
  function b0(t, e, n, r) {
    var _a2, _b2, _c2, _d2, _e2;
    if (typeof n == "function") return n(t, e, r);
    if (Ii(e)) return (_a2 = n.Map) == null ? void 0 : _a2.call(n, t, e, r);
    if (Oi(e)) return (_b2 = n.Seq) == null ? void 0 : _b2.call(n, t, e, r);
    if (un(e)) return (_c2 = n.Pair) == null ? void 0 : _c2.call(n, t, e, r);
    if (Gt(e)) return (_d2 = n.Scalar) == null ? void 0 : _d2.call(n, t, e, r);
    if (Hs(e)) return (_e2 = n.Alias) == null ? void 0 : _e2.call(n, t, e, r);
  }
  function w0(t, e, n) {
    const r = e[e.length - 1];
    if (an(r)) r.items[t] = n;
    else if (un(r)) t === "key" ? r.key = n : r.value = n;
    else if (Li(r)) r.contents = n;
    else {
      const s = Hs(r) ? "alias" : "scalar";
      throw new Error(`Cannot replace node with ${s} parent`);
    }
  }
  const _0 = {
    "!": "%21",
    ",": "%2C",
    "[": "%5B",
    "]": "%5D",
    "{": "%7B",
    "}": "%7D"
  }, k0 = (t) => t.replace(/[!,[\]{}]/g, (e) => _0[e]);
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
      const r = e.trim().split(/[ \t]+/), s = r.shift();
      switch (s) {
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
          return n(0, `Unknown directive ${s}`, true), false;
      }
    }
    tagName(e, n) {
      if (e === "!") return "!";
      if (e[0] !== "!") return n(`Not a valid tag: ${e}`), null;
      if (e[1] === "<") {
        const c = e.slice(2, -1);
        return c === "!" || c === "!!" ? (n(`Verbatim tags aren't resolved, so ${e} is invalid.`), null) : (e[e.length - 1] !== ">" && n("Verbatim tags must end with a >"), c);
      }
      const [, r, s] = e.match(/^(.*!)([^!]*)$/s);
      s || n(`The ${e} tag has no suffix`);
      const a = this.tags[r];
      if (a) try {
        return a + decodeURIComponent(s);
      } catch (c) {
        return n(String(c)), null;
      }
      return r === "!" ? e : (n(`Could not resolve tag: ${e}`), null);
    }
    tagString(e) {
      for (const [n, r] of Object.entries(this.tags)) if (e.startsWith(r)) return n + k0(e.substring(r.length));
      return e[0] === "!" ? e : `!<${e}>`;
    }
    toString(e) {
      const n = this.yaml.explicit ? [
        `%YAML ${this.yaml.version || "1.2"}`
      ] : [], r = Object.entries(this.tags);
      let s;
      if (e && r.length > 0 && cn(e.contents)) {
        const a = {};
        qs(e.contents, (c, u) => {
          cn(u) && u.tag && (a[u.tag] = true);
        }), s = Object.keys(a);
      } else s = [];
      for (const [a, c] of r) a === "!!" && c === "tag:yaml.org,2002:" || (!e || s.some((u) => u.startsWith(c))) && n.push(`%TAG ${a} ${c}`);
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
  function Rf(t) {
    if (/[\x00-\x19\s,[\]{}]/.test(t)) {
      const n = `Anchor must not contain whitespace or control characters: ${JSON.stringify(t)}`;
      throw new Error(n);
    }
    return true;
  }
  function Lf(t) {
    const e = /* @__PURE__ */ new Set();
    return qs(t, {
      Value(n, r) {
        r.anchor && e.add(r.anchor);
      }
    }), e;
  }
  function If(t, e) {
    for (let n = 1; ; ++n) {
      const r = `${t}${n}`;
      if (!e.has(r)) return r;
    }
  }
  function S0(t, e) {
    const n = [], r = /* @__PURE__ */ new Map();
    let s = null;
    return {
      onAnchor: (a) => {
        n.push(a), s ?? (s = Lf(t));
        const c = If(e, s);
        return s.add(c), c;
      },
      setAnchors: () => {
        for (const a of n) {
          const c = r.get(a);
          if (typeof c == "object" && c.anchor && (Gt(c.node) || an(c.node))) c.node.anchor = c.anchor;
          else {
            const u = new Error("Failed to resolve repeated object (this should not happen)");
            throw u.source = a, u;
          }
        }
      },
      sourceObjects: r
    };
  }
  function As(t, e, n, r) {
    if (r && typeof r == "object") if (Array.isArray(r)) for (let s = 0, a = r.length; s < a; ++s) {
      const c = r[s], u = As(t, r, String(s), c);
      u === void 0 ? delete r[s] : u !== c && (r[s] = u);
    }
    else if (r instanceof Map) for (const s of Array.from(r.keys())) {
      const a = r.get(s), c = As(t, r, s, a);
      c === void 0 ? r.delete(s) : c !== a && r.set(s, c);
    }
    else if (r instanceof Set) for (const s of Array.from(r)) {
      const a = As(t, r, s, s);
      a === void 0 ? r.delete(s) : a !== s && (r.delete(s), r.add(a));
    }
    else for (const [s, a] of Object.entries(r)) {
      const c = As(t, r, s, a);
      c === void 0 ? delete r[s] : c !== a && (r[s] = c);
    }
    return t.call(e, n, r);
  }
  function er(t, e, n) {
    if (Array.isArray(t)) return t.map((r, s) => er(r, String(s), n));
    if (t && typeof t.toJSON == "function") {
      if (!n || !Cf(t)) return t.toJSON(e, n);
      const r = {
        aliasCount: 0,
        count: 1,
        res: void 0
      };
      n.anchors.set(t, r), n.onCreate = (a) => {
        r.res = a, delete n.onCreate;
      };
      const s = t.toJSON(e, n);
      return n.onCreate && n.onCreate(s), s;
    }
    return typeof t == "bigint" && !(n == null ? void 0 : n.keep) ? Number(t) : t;
  }
  class Sc {
    constructor(e) {
      Object.defineProperty(this, nr, {
        value: e
      });
    }
    clone() {
      const e = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
      return this.range && (e.range = this.range.slice()), e;
    }
    toJS(e, { mapAsMap: n, maxAliasCount: r, onAnchor: s, reviver: a } = {}) {
      if (!Li(e)) throw new TypeError("A document argument is required");
      const c = {
        anchors: /* @__PURE__ */ new Map(),
        doc: e,
        keep: true,
        mapAsMap: n === true,
        mapKeyWarned: false,
        maxAliasCount: typeof r == "number" ? r : 100
      }, u = er(this, "", c);
      if (typeof s == "function") for (const { count: f, res: h } of c.anchors.values()) s(h, f);
      return typeof a == "function" ? As(a, {
        "": u
      }, "", u) : u;
    }
  }
  class Tc extends Sc {
    constructor(e) {
      super(kc), this.source = e, Object.defineProperty(this, "tag", {
        set() {
          throw new Error("Alias nodes cannot have tags");
        }
      });
    }
    resolve(e, n) {
      if ((n == null ? void 0 : n.maxAliasCount) === 0) throw new ReferenceError("Alias resolution is disabled");
      let r;
      (n == null ? void 0 : n.aliasResolveCache) ? r = n.aliasResolveCache : (r = [], qs(e, {
        Node: (a, c) => {
          (Hs(c) || Cf(c)) && r.push(c);
        }
      }), n && (n.aliasResolveCache = r));
      let s;
      for (const a of r) {
        if (a === this) break;
        a.anchor === this.source && (s = a);
      }
      return s;
    }
    toJSON(e, n) {
      if (!n) return {
        source: this.source
      };
      const { anchors: r, doc: s, maxAliasCount: a } = n, c = this.resolve(s, n);
      if (!c) {
        const f = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
        throw new ReferenceError(f);
      }
      let u = r.get(c);
      if (u || (er(c, null, n), u = r.get(c)), (u == null ? void 0 : u.res) === void 0) {
        const f = "This should not happen: Alias anchor was not resolved?";
        throw new ReferenceError(f);
      }
      if (a >= 0 && (u.count += 1, u.aliasCount === 0 && (u.aliasCount = go(s, c, r)), u.count * u.aliasCount > a)) {
        const f = "Excessive alias count indicates a resource exhaustion attack";
        throw new ReferenceError(f);
      }
      return u.res;
    }
    toString(e, n, r) {
      const s = `*${this.source}`;
      if (e) {
        if (Rf(this.source), e.options.verifyAliasOrder && !e.anchors.has(this.source)) {
          const a = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
          throw new Error(a);
        }
        if (e.implicitKey) return `${s} `;
      }
      return s;
    }
  }
  function go(t, e, n) {
    if (Hs(e)) {
      const r = e.resolve(t), s = n && r && n.get(r);
      return s ? s.count * s.aliasCount : 0;
    } else if (an(e)) {
      let r = 0;
      for (const s of e.items) {
        const a = go(t, s, n);
        a > r && (r = a);
      }
      return r;
    } else if (un(e)) {
      const r = go(t, e.key, n), s = go(t, e.value, n);
      return Math.max(r, s);
    }
    return 1;
  }
  const Of = (t) => !t || typeof t != "function" && typeof t != "object";
  class tt extends Sc {
    constructor(e) {
      super(vr), this.value = e;
    }
    toJSON(e, n) {
      return (n == null ? void 0 : n.keep) ? this.value : er(this.value, e, n);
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
  const T0 = "tag:yaml.org,2002:";
  function x0(t, e, n) {
    if (e) {
      const r = n.filter((a) => a.tag === e), s = r.find((a) => !a.format) ?? r[0];
      if (!s) throw new Error(`Tag ${e} not found`);
      return s;
    }
    return n.find((r) => {
      var _a2;
      return ((_a2 = r.identify) == null ? void 0 : _a2.call(r, t)) && !r.format;
    });
  }
  function xi(t, e, n) {
    var _a2, _b2, _c2;
    if (Li(t) && (t = t.contents), cn(t)) return t;
    if (un(t)) {
      const v = (_b2 = (_a2 = n.schema[Wr]).createNode) == null ? void 0 : _b2.call(_a2, n.schema, null, n);
      return v.items.push(t), v;
    }
    (t instanceof String || t instanceof Number || t instanceof Boolean || typeof BigInt < "u" && t instanceof BigInt) && (t = t.valueOf());
    const { aliasDuplicateObjects: r, onAnchor: s, onTagObj: a, schema: c, sourceObjects: u } = n;
    let f;
    if (r && t && typeof t == "object") {
      if (f = u.get(t), f) return f.anchor ?? (f.anchor = s(t)), new Tc(f.anchor);
      f = {
        anchor: null,
        node: null
      }, u.set(t, f);
    }
    (e == null ? void 0 : e.startsWith("!!")) && (e = T0 + e.slice(2));
    let h = x0(t, e, c.tags);
    if (!h) {
      if (t && typeof t.toJSON == "function" && (t = t.toJSON()), !t || typeof t != "object") {
        const v = new tt(t);
        return f && (f.node = v), v;
      }
      h = t instanceof Map ? c[Wr] : Symbol.iterator in Object(t) ? c[zs] : c[Wr];
    }
    a && (a(h), delete n.onTagObj);
    const g = (h == null ? void 0 : h.createNode) ? h.createNode(n.schema, t, n) : typeof ((_c2 = h == null ? void 0 : h.nodeClass) == null ? void 0 : _c2.from) == "function" ? h.nodeClass.from(n.schema, t, n) : new tt(t);
    return e ? g.tag = e : h.default || (g.tag = h.tag), f && (f.node = g), g;
  }
  function Wo(t, e, n) {
    let r = n;
    for (let s = e.length - 1; s >= 0; --s) {
      const a = e[s];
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
    return xi(r, void 0, {
      aliasDuplicateObjects: false,
      keepUndefined: false,
      onAnchor: () => {
        throw new Error("This should not happen, please report a bug.");
      },
      schema: t,
      sourceObjects: /* @__PURE__ */ new Map()
    });
  }
  const ii = (t) => t == null || typeof t == "object" && !!t[Symbol.iterator]().next().done;
  class Ff extends Sc {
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
      return e && (n.schema = e), n.items = n.items.map((r) => cn(r) || un(r) ? r.clone(e) : r), this.range && (n.range = this.range.slice()), n;
    }
    addIn(e, n) {
      if (ii(e)) this.add(n);
      else {
        const [r, ...s] = e, a = this.get(r, true);
        if (an(a)) a.addIn(s, n);
        else if (a === void 0 && this.schema) this.set(r, Wo(this.schema, s, n));
        else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${s}`);
      }
    }
    deleteIn(e) {
      const [n, ...r] = e;
      if (r.length === 0) return this.delete(n);
      const s = this.get(n, true);
      if (an(s)) return s.deleteIn(r);
      throw new Error(`Expected YAML collection at ${n}. Remaining path: ${r}`);
    }
    getIn(e, n) {
      const [r, ...s] = e, a = this.get(r, true);
      return s.length === 0 ? !n && Gt(a) ? a.value : a : an(a) ? a.getIn(s, n) : void 0;
    }
    hasAllNullValues(e) {
      return this.items.every((n) => {
        if (!un(n)) return false;
        const r = n.value;
        return r == null || e && Gt(r) && r.value == null && !r.commentBefore && !r.comment && !r.tag;
      });
    }
    hasIn(e) {
      const [n, ...r] = e;
      if (r.length === 0) return this.has(n);
      const s = this.get(n, true);
      return an(s) ? s.hasIn(r) : false;
    }
    setIn(e, n) {
      const [r, ...s] = e;
      if (s.length === 0) this.set(r, n);
      else {
        const a = this.get(r, true);
        if (an(a)) a.setIn(s, n);
        else if (a === void 0 && this.schema) this.set(r, Wo(this.schema, s, n));
        else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${s}`);
      }
    }
  }
  const E0 = (t) => t.replace(/^(?!$)(?: $)?/gm, "#");
  function kr(t, e) {
    return /^\n+$/.test(t) ? t.substring(1) : e ? t.replace(/^(?! *$)/gm, e) : t;
  }
  const ss = (t, e, n) => t.endsWith(`
`) ? kr(n, e) : n.includes(`
`) ? `
` + kr(n, e) : (t.endsWith(" ") ? "" : " ") + n, Nf = "flow", zl = "block", vo = "quoted";
  function Jo(t, e, n = "flow", { indentAtStart: r, lineWidth: s = 80, minContentWidth: a = 20, onFold: c, onOverflow: u } = {}) {
    if (!s || s < 0) return t;
    s < a && (a = 0);
    const f = Math.max(1 + a, 1 + s - e.length);
    if (t.length <= f) return t;
    const h = [], g = {};
    let v = s - e.length;
    typeof r == "number" && (r > s - Math.max(2, a) ? h.push(0) : v = s - r);
    let y, _, x = false, m = -1, T = -1, L = -1;
    n === zl && (m = Zu(t, m, e.length), m !== -1 && (v = m + f));
    for (let D; D = t[m += 1]; ) {
      if (n === vo && D === "\\") {
        switch (T = m, t[m + 1]) {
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
        L = m;
      }
      if (D === `
`) n === zl && (m = Zu(t, m, e.length)), v = m + e.length + f, y = void 0;
      else {
        if (D === " " && _ && _ !== " " && _ !== `
` && _ !== "	") {
          const M = t[m + 1];
          M && M !== " " && M !== `
` && M !== "	" && (y = m);
        }
        if (m >= v) if (y) h.push(y), v = y + f, y = void 0;
        else if (n === vo) {
          for (; _ === " " || _ === "	"; ) _ = D, D = t[m += 1], x = true;
          const M = m > L + 1 ? m - 2 : T - 1;
          if (g[M]) return t;
          h.push(M), g[M] = true, v = M + f, y = void 0;
        } else x = true;
      }
      _ = D;
    }
    if (x && u && u(), h.length === 0) return t;
    c && c();
    let k = t.slice(0, h[0]);
    for (let D = 0; D < h.length; ++D) {
      const M = h[D], I = h[D + 1] || t.length;
      M === 0 ? k = `
${e}${t.slice(0, I)}` : (n === vo && g[M] && (k += `${t[M]}\\`), k += `
${e}${t.slice(M + 1, I)}`);
    }
    return k;
  }
  function Zu(t, e, n) {
    let r = e, s = e + 1, a = t[s];
    for (; a === " " || a === "	"; ) if (e < s + n) a = t[++e];
    else {
      do
        a = t[++e];
      while (a && a !== `
`);
      r = e, s = e + 1, a = t[s];
    }
    return r;
  }
  const Qo = (t, e) => ({
    indentAtStart: e ? t.indent.length : t.indentAtStart,
    lineWidth: t.options.lineWidth,
    minContentWidth: t.options.minContentWidth
  }), Zo = (t) => /^(%|---|\.\.\.)/m.test(t);
  function A0(t, e, n) {
    if (!e || e < 0) return false;
    const r = e - n, s = t.length;
    if (s <= r) return false;
    for (let a = 0, c = 0; a < s; ++a) if (t[a] === `
`) {
      if (a - c > r) return true;
      if (c = a + 1, s - c <= r) return false;
    }
    return true;
  }
  function vi(t, e) {
    const n = JSON.stringify(t);
    if (e.options.doubleQuotedAsJSON) return n;
    const { implicitKey: r } = e, s = e.options.doubleQuotedMinMultiLineLength, a = e.indent || (Zo(t) ? "  " : "");
    let c = "", u = 0;
    for (let f = 0, h = n[f]; h; h = n[++f]) if (h === " " && n[f + 1] === "\\" && n[f + 2] === "n" && (c += n.slice(u, f) + "\\ ", f += 1, u = f, h = "\\"), h === "\\") switch (n[f + 1]) {
      case "u":
        {
          c += n.slice(u, f);
          const g = n.substr(f + 2, 4);
          switch (g) {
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
              g.substr(0, 2) === "00" ? c += "\\x" + g.substr(2) : c += n.substr(f, 6);
          }
          f += 5, u = f + 1;
        }
        break;
      case "n":
        if (r || n[f + 2] === '"' || n.length < s) f += 1;
        else {
          for (c += n.slice(u, f) + `

`; n[f + 2] === "\\" && n[f + 3] === "n" && n[f + 4] !== '"'; ) c += `
`, f += 2;
          c += a, n[f + 2] === " " && (c += "\\"), f += 1, u = f + 1;
        }
        break;
      default:
        f += 1;
    }
    return c = u ? c + n.slice(u) : n, r ? c : Jo(c, a, vo, Qo(e, false));
  }
  function Hl(t, e) {
    if (e.options.singleQuote === false || e.implicitKey && t.includes(`
`) || /[ \t]\n|\n[ \t]/.test(t)) return vi(t, e);
    const n = e.indent || (Zo(t) ? "  " : ""), r = "'" + t.replace(/'/g, "''").replace(/\n+/g, `$&
${n}`) + "'";
    return e.implicitKey ? r : Jo(r, n, Nf, Qo(e, false));
  }
  function Ps(t, e) {
    const { singleQuote: n } = e.options;
    let r;
    if (n === false) r = vi;
    else {
      const s = t.includes('"'), a = t.includes("'");
      s && !a ? r = Hl : a && !s ? r = vi : r = n ? Hl : vi;
    }
    return r(t, e);
  }
  let ql;
  try {
    ql = new RegExp(`(^|(?<!
))
+(?!
|$)`, "g");
  } catch {
    ql = /\n+(?!\n|$)/g;
  }
  function yo({ comment: t, type: e, value: n }, r, s, a) {
    const { blockQuote: c, commentString: u, lineWidth: f } = r.options;
    if (!c || /\n[\t ]+$/.test(n)) return Ps(n, r);
    const h = r.indent || (r.forceBlockIndent || Zo(n) ? "  " : ""), g = c === "literal" ? true : c === "folded" || e === tt.BLOCK_FOLDED ? false : e === tt.BLOCK_LITERAL ? true : !A0(n, f, h.length);
    if (!n) return g ? `|
` : `>
`;
    let v, y;
    for (y = n.length; y > 0; --y) {
      const I = n[y - 1];
      if (I !== `
` && I !== "	" && I !== " ") break;
    }
    let _ = n.substring(y);
    const x = _.indexOf(`
`);
    x === -1 ? v = "-" : n === _ || x !== _.length - 1 ? (v = "+", a && a()) : v = "", _ && (n = n.slice(0, -_.length), _[_.length - 1] === `
` && (_ = _.slice(0, -1)), _ = _.replace(ql, `$&${h}`));
    let m = false, T, L = -1;
    for (T = 0; T < n.length; ++T) {
      const I = n[T];
      if (I === " ") m = true;
      else if (I === `
`) L = T;
      else break;
    }
    let k = n.substring(0, L < T ? L + 1 : T);
    k && (n = n.substring(k.length), k = k.replace(/\n+/g, `$&${h}`));
    let M = (m ? h ? "2" : "1" : "") + v;
    if (t && (M += " " + u(t.replace(/ ?[\r\n]+/g, " ")), s && s()), !g) {
      const I = n.replace(/\n+/g, `
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g, "$1$2").replace(/\n+/g, `$&${h}`);
      let N = false;
      const B = Qo(r, true);
      c !== "folded" && e !== tt.BLOCK_FOLDED && (B.onOverflow = () => {
        N = true;
      });
      const z = Jo(`${k}${I}${_}`, h, zl, B);
      if (!N) return `>${M}
${h}${z}`;
    }
    return n = n.replace(/\n+/g, `$&${h}`), `|${M}
${h}${k}${n}${_}`;
  }
  function P0(t, e, n, r) {
    const { type: s, value: a } = t, { actualString: c, implicitKey: u, indent: f, indentStep: h, inFlow: g } = e;
    if (u && a.includes(`
`) || g && /[[\]{},]/.test(a)) return Ps(a, e);
    if (/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(a)) return u || g || !a.includes(`
`) ? Ps(a, e) : yo(t, e, n, r);
    if (!u && !g && s !== tt.PLAIN && a.includes(`
`)) return yo(t, e, n, r);
    if (Zo(a)) {
      if (f === "") return e.forceBlockIndent = true, yo(t, e, n, r);
      if (u && f === h) return Ps(a, e);
    }
    const v = a.replace(/\n+/g, `$&
${f}`);
    if (c) {
      const y = (m) => {
        var _a2;
        return m.default && m.tag !== "tag:yaml.org,2002:str" && ((_a2 = m.test) == null ? void 0 : _a2.test(v));
      }, { compat: _, tags: x } = e.doc.schema;
      if (x.some(y) || (_ == null ? void 0 : _.some(y))) return Ps(a, e);
    }
    return u ? v : Jo(v, f, Nf, Qo(e, false));
  }
  function xc(t, e, n, r) {
    const { implicitKey: s, inFlow: a } = e, c = typeof t.value == "string" ? t : Object.assign({}, t, {
      value: String(t.value)
    });
    let { type: u } = t;
    u !== tt.QUOTE_DOUBLE && /[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(c.value) && (u = tt.QUOTE_DOUBLE);
    const f = (g) => {
      switch (g) {
        case tt.BLOCK_FOLDED:
        case tt.BLOCK_LITERAL:
          return s || a ? Ps(c.value, e) : yo(c, e, n, r);
        case tt.QUOTE_DOUBLE:
          return vi(c.value, e);
        case tt.QUOTE_SINGLE:
          return Hl(c.value, e);
        case tt.PLAIN:
          return P0(c, e, n, r);
        default:
          return null;
      }
    };
    let h = f(u);
    if (h === null) {
      const { defaultKeyType: g, defaultStringType: v } = e.options, y = s && g || v;
      if (h = f(y), h === null) throw new Error(`Unsupported default string type ${y}`);
    }
    return h;
  }
  function Df(t, e) {
    const n = Object.assign({
      blockQuote: true,
      commentString: E0,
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
  function M0(t, e) {
    var _a2;
    if (e.tag) {
      const s = t.filter((a) => a.tag === e.tag);
      if (s.length > 0) return s.find((a) => a.format === e.format) ?? s[0];
    }
    let n, r;
    if (Gt(e)) {
      r = e.value;
      let s = t.filter((a) => {
        var _a3;
        return (_a3 = a.identify) == null ? void 0 : _a3.call(a, r);
      });
      if (s.length > 1) {
        const a = s.filter((c) => c.test);
        a.length > 0 && (s = a);
      }
      n = s.find((a) => a.format === e.format) ?? s.find((a) => !a.format);
    } else r = e, n = t.find((s) => s.nodeClass && r instanceof s.nodeClass);
    if (!n) {
      const s = ((_a2 = r == null ? void 0 : r.constructor) == null ? void 0 : _a2.name) ?? (r === null ? "null" : typeof r);
      throw new Error(`Tag not resolved for ${s} value`);
    }
    return n;
  }
  function C0(t, e, { anchors: n, doc: r }) {
    if (!r.directives) return "";
    const s = [], a = (Gt(t) || an(t)) && t.anchor;
    a && Rf(a) && (n.add(a), s.push(`&${a}`));
    const c = t.tag ?? (e.default ? null : e.tag);
    return c && s.push(r.directives.tagString(c)), s.join(" ");
  }
  function Us(t, e, n, r) {
    var _a2;
    if (un(t)) return t.toString(e, n, r);
    if (Hs(t)) {
      if (e.doc.directives) return t.toString(e);
      if ((_a2 = e.resolvedAliases) == null ? void 0 : _a2.has(t)) throw new TypeError("Cannot stringify circular structure without alias nodes");
      e.resolvedAliases ? e.resolvedAliases.add(t) : e.resolvedAliases = /* @__PURE__ */ new Set([
        t
      ]), t = t.resolve(e.doc);
    }
    let s;
    const a = cn(t) ? t : e.doc.createNode(t, {
      onTagObj: (f) => s = f
    });
    s ?? (s = M0(e.doc.schema.tags, a));
    const c = C0(a, s, e);
    c.length > 0 && (e.indentAtStart = (e.indentAtStart ?? 0) + c.length + 1);
    const u = typeof s.stringify == "function" ? s.stringify(a, e, n, r) : Gt(a) ? xc(a, e, n, r) : a.toString(e, n, r);
    return c ? Gt(a) || u[0] === "{" || u[0] === "[" ? `${c} ${u}` : `${c}
${e.indent}${u}` : u;
  }
  function R0({ key: t, value: e }, n, r, s) {
    const { allNullValues: a, doc: c, indent: u, indentStep: f, options: { commentString: h, indentSeq: g, simpleKeys: v } } = n;
    let y = cn(t) && t.comment || null;
    if (v) {
      if (y) throw new Error("With simple keys, key nodes cannot have comments");
      if (an(t) || !cn(t) && typeof t == "object") {
        const B = "With simple keys, collection cannot be used as a key value";
        throw new Error(B);
      }
    }
    let _ = !v && (!t || y && e == null && !n.inFlow || an(t) || (Gt(t) ? t.type === tt.BLOCK_FOLDED || t.type === tt.BLOCK_LITERAL : typeof t == "object"));
    n = Object.assign({}, n, {
      allNullValues: false,
      implicitKey: !_ && (v || !a),
      indent: u + f
    });
    let x = false, m = false, T = Us(t, n, () => x = true, () => m = true);
    if (!_ && !n.inFlow && T.length > 1024) {
      if (v) throw new Error("With simple keys, single line scalar must not span more than 1024 characters");
      _ = true;
    }
    if (n.inFlow) {
      if (a || e == null) return x && r && r(), T === "" ? "?" : _ ? `? ${T}` : T;
    } else if (a && !v || e == null && _) return T = `? ${T}`, y && !x ? T += ss(T, n.indent, h(y)) : m && s && s(), T;
    x && (y = null), _ ? (y && (T += ss(T, n.indent, h(y))), T = `? ${T}
${u}:`) : (T = `${T}:`, y && (T += ss(T, n.indent, h(y))));
    let L, k, D;
    cn(e) ? (L = !!e.spaceBefore, k = e.commentBefore, D = e.comment) : (L = false, k = null, D = null, e && typeof e == "object" && (e = c.createNode(e))), n.implicitKey = false, !_ && !y && Gt(e) && (n.indentAtStart = T.length + 1), m = false, !g && f.length >= 2 && !n.inFlow && !_ && Oi(e) && !e.flow && !e.tag && !e.anchor && (n.indent = n.indent.substring(2));
    let M = false;
    const I = Us(e, n, () => M = true, () => m = true);
    let N = " ";
    if (y || L || k) {
      if (N = L ? `
` : "", k) {
        const B = h(k);
        N += `
${kr(B, n.indent)}`;
      }
      I === "" && !n.inFlow ? N === `
` && D && (N = `

`) : N += `
${n.indent}`;
    } else if (!_ && an(e)) {
      const B = I[0], z = I.indexOf(`
`), pe = z !== -1, be = n.inFlow ?? e.flow ?? e.items.length === 0;
      if (pe || !be) {
        let ke = false;
        if (pe && (B === "&" || B === "!")) {
          let te = I.indexOf(" ");
          B === "&" && te !== -1 && te < z && I[te + 1] === "!" && (te = I.indexOf(" ", te + 1)), (te === -1 || z < te) && (ke = true);
        }
        ke || (N = `
${n.indent}`);
      }
    } else (I === "" || I[0] === `
`) && (N = "");
    return T += N + I, n.inFlow ? M && r && r() : D && !M ? T += ss(T, n.indent, h(D)) : m && s && s(), T;
  }
  function Uf(t, e) {
    (t === "debug" || t === "warn") && console.warn(e);
  }
  const to = "<<", Pr = {
    identify: (t) => t === to || typeof t == "symbol" && t.description === to,
    default: "key",
    tag: "tag:yaml.org,2002:merge",
    test: /^<<$/,
    resolve: () => Object.assign(new tt(Symbol(to)), {
      addToJSMap: $f
    }),
    stringify: () => to
  }, L0 = (t, e) => (Pr.identify(e) || Gt(e) && (!e.type || e.type === tt.PLAIN) && Pr.identify(e.value)) && (t == null ? void 0 : t.doc.schema.tags.some((n) => n.tag === Pr.tag && n.default));
  function $f(t, e, n) {
    const r = Bf(t, n);
    if (Oi(r)) for (const s of r.items) Ya(t, e, s);
    else if (Array.isArray(r)) for (const s of r) Ya(t, e, s);
    else Ya(t, e, r);
  }
  function Ya(t, e, n) {
    const r = Bf(t, n);
    if (!Ii(r)) throw new Error("Merge sources must be maps or map aliases");
    const s = r.toJSON(null, t, Map);
    for (const [a, c] of s) e instanceof Map ? e.has(a) || e.set(a, c) : e instanceof Set ? e.add(a) : Object.prototype.hasOwnProperty.call(e, a) || Object.defineProperty(e, a, {
      value: c,
      writable: true,
      enumerable: true,
      configurable: true
    });
    return e;
  }
  function Bf(t, e) {
    return t && Hs(e) ? e.resolve(t.doc, t) : e;
  }
  function Wf(t, e, { key: n, value: r }) {
    if (cn(n) && n.addToJSMap) n.addToJSMap(t, e, r);
    else if (L0(t, n)) $f(t, e, r);
    else {
      const s = er(n, "", t);
      if (e instanceof Map) e.set(s, er(r, s, t));
      else if (e instanceof Set) e.add(s);
      else {
        const a = I0(n, s, t), c = er(r, a, t);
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
  function I0(t, e, n) {
    if (e === null) return "";
    if (typeof e != "object") return String(e);
    if (cn(t) && (n == null ? void 0 : n.doc)) {
      const r = Df(n.doc, {});
      r.anchors = /* @__PURE__ */ new Set();
      for (const a of n.anchors.keys()) r.anchors.add(a.anchor);
      r.inFlow = true, r.inStringifyKey = true;
      const s = t.toString(r);
      if (!n.mapKeyWarned) {
        let a = JSON.stringify(s);
        a.length > 40 && (a = a.substring(0, 36) + '..."'), Uf(n.doc.options.logLevel, `Keys with collection values will be stringified due to JS Object restrictions: ${a}. Set mapAsMap: true to use object keys.`), n.mapKeyWarned = true;
      }
      return s;
    }
    return JSON.stringify(e);
  }
  function Ec(t, e, n) {
    const r = xi(t, void 0, n), s = xi(e, void 0, n);
    return new In(r, s);
  }
  class In {
    constructor(e, n = null) {
      Object.defineProperty(this, nr, {
        value: Mf
      }), this.key = e, this.value = n;
    }
    clone(e) {
      let { key: n, value: r } = this;
      return cn(n) && (n = n.clone(e)), cn(r) && (r = r.clone(e)), new In(n, r);
    }
    toJSON(e, n) {
      const r = (n == null ? void 0 : n.mapAsMap) ? /* @__PURE__ */ new Map() : {};
      return Wf(n, r, this);
    }
    toString(e, n, r) {
      return (e == null ? void 0 : e.doc) ? R0(this, e, n, r) : JSON.stringify(this);
    }
  }
  function zf(t, e, n) {
    return (e.inFlow ?? t.flow ? F0 : O0)(t, e, n);
  }
  function O0({ comment: t, items: e }, n, { blockItemPrefix: r, flowChars: s, itemIndent: a, onChompKeep: c, onComment: u }) {
    const { indent: f, options: { commentString: h } } = n, g = Object.assign({}, n, {
      indent: a,
      type: null
    });
    let v = false;
    const y = [];
    for (let x = 0; x < e.length; ++x) {
      const m = e[x];
      let T = null;
      if (cn(m)) !v && m.spaceBefore && y.push(""), zo(n, y, m.commentBefore, v), m.comment && (T = m.comment);
      else if (un(m)) {
        const k = cn(m.key) ? m.key : null;
        k && (!v && k.spaceBefore && y.push(""), zo(n, y, k.commentBefore, v));
      }
      v = false;
      let L = Us(m, g, () => T = null, () => v = true);
      T && (L += ss(L, a, h(T))), v && T && (v = false), y.push(r + L);
    }
    let _;
    if (y.length === 0) _ = s.start + s.end;
    else {
      _ = y[0];
      for (let x = 1; x < y.length; ++x) {
        const m = y[x];
        _ += m ? `
${f}${m}` : `
`;
      }
    }
    return t ? (_ += `
` + kr(h(t), f), u && u()) : v && c && c(), _;
  }
  function F0({ items: t }, e, { flowChars: n, itemIndent: r }) {
    const { indent: s, indentStep: a, flowCollectionPadding: c, options: { commentString: u } } = e;
    r += a;
    const f = Object.assign({}, e, {
      indent: r,
      inFlow: true,
      type: null
    });
    let h = false, g = 0;
    const v = [];
    for (let x = 0; x < t.length; ++x) {
      const m = t[x];
      let T = null;
      if (cn(m)) m.spaceBefore && v.push(""), zo(e, v, m.commentBefore, false), m.comment && (T = m.comment);
      else if (un(m)) {
        const k = cn(m.key) ? m.key : null;
        k && (k.spaceBefore && v.push(""), zo(e, v, k.commentBefore, false), k.comment && (h = true));
        const D = cn(m.value) ? m.value : null;
        D ? (D.comment && (T = D.comment), D.commentBefore && (h = true)) : m.value == null && (k == null ? void 0 : k.comment) && (T = k.comment);
      }
      T && (h = true);
      let L = Us(m, f, () => T = null);
      h || (h = v.length > g || L.includes(`
`)), x < t.length - 1 ? L += "," : e.options.trailingComma && (e.options.lineWidth > 0 && (h || (h = v.reduce((k, D) => k + D.length + 2, 2) + (L.length + 2) > e.options.lineWidth)), h && (L += ",")), T && (L += ss(L, r, u(T))), v.push(L), g = v.length;
    }
    const { start: y, end: _ } = n;
    if (v.length === 0) return y + _;
    if (!h) {
      const x = v.reduce((m, T) => m + T.length + 2, 2);
      h = e.options.lineWidth > 0 && x > e.options.lineWidth;
    }
    if (h) {
      let x = y;
      for (const m of v) x += m ? `
${a}${s}${m}` : `
`;
      return `${x}
${s}${_}`;
    } else return `${y}${c}${v.join(" ")}${c}${_}`;
  }
  function zo({ indent: t, options: { commentString: e } }, n, r, s) {
    if (r && s && (r = r.replace(/^\n+/, "")), r) {
      const a = kr(e(r), t);
      n.push(a.trimStart());
    }
  }
  function is(t, e) {
    const n = Gt(e) ? e.value : e;
    for (const r of t) if (un(r) && (r.key === e || r.key === n || Gt(r.key) && r.key.value === n)) return r;
  }
  class Zn extends Ff {
    static get tagName() {
      return "tag:yaml.org,2002:map";
    }
    constructor(e) {
      super(Wr, e), this.items = [];
    }
    static from(e, n, r) {
      const { keepUndefined: s, replacer: a } = r, c = new this(e), u = (f, h) => {
        if (typeof a == "function") h = a.call(n, f, h);
        else if (Array.isArray(a) && !a.includes(f)) return;
        (h !== void 0 || s) && c.items.push(Ec(f, h, r));
      };
      if (n instanceof Map) for (const [f, h] of n) u(f, h);
      else if (n && typeof n == "object") for (const f of Object.keys(n)) u(f, n[f]);
      return typeof e.sortMapEntries == "function" && c.items.sort(e.sortMapEntries), c;
    }
    add(e, n) {
      var _a2;
      let r;
      un(e) ? r = e : !e || typeof e != "object" || !("key" in e) ? r = new In(e, e == null ? void 0 : e.value) : r = new In(e.key, e.value);
      const s = is(this.items, r.key), a = (_a2 = this.schema) == null ? void 0 : _a2.sortMapEntries;
      if (s) {
        if (!n) throw new Error(`Key ${r.key} already set`);
        Gt(s.value) && Of(r.value) ? s.value.value = r.value : s.value = r.value;
      } else if (a) {
        const c = this.items.findIndex((u) => a(r, u) < 0);
        c === -1 ? this.items.push(r) : this.items.splice(c, 0, r);
      } else this.items.push(r);
    }
    delete(e) {
      const n = is(this.items, e);
      return n ? this.items.splice(this.items.indexOf(n), 1).length > 0 : false;
    }
    get(e, n) {
      var _a2;
      const s = (_a2 = is(this.items, e)) == null ? void 0 : _a2.value;
      return (!n && Gt(s) ? s.value : s) ?? void 0;
    }
    has(e) {
      return !!is(this.items, e);
    }
    set(e, n) {
      this.add(new In(e, n), true);
    }
    toJSON(e, n, r) {
      const s = r ? new r() : (n == null ? void 0 : n.mapAsMap) ? /* @__PURE__ */ new Map() : {};
      (n == null ? void 0 : n.onCreate) && n.onCreate(s);
      for (const a of this.items) Wf(n, s, a);
      return s;
    }
    toString(e, n, r) {
      if (!e) return JSON.stringify(this);
      for (const s of this.items) if (!un(s)) throw new Error(`Map items must all be pairs; found ${JSON.stringify(s)} instead`);
      return !e.allNullValues && this.hasAllNullValues(false) && (e = Object.assign({}, e, {
        allNullValues: true
      })), zf(this, e, {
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
  const Vs = {
    collection: "map",
    default: true,
    nodeClass: Zn,
    tag: "tag:yaml.org,2002:map",
    resolve(t, e) {
      return Ii(t) || e("Expected a mapping for this tag"), t;
    },
    createNode: (t, e, n) => Zn.from(t, e, n)
  };
  class cs extends Ff {
    static get tagName() {
      return "tag:yaml.org,2002:seq";
    }
    constructor(e) {
      super(zs, e), this.items = [];
    }
    add(e) {
      this.items.push(e);
    }
    delete(e) {
      const n = no(e);
      return typeof n != "number" ? false : this.items.splice(n, 1).length > 0;
    }
    get(e, n) {
      const r = no(e);
      if (typeof r != "number") return;
      const s = this.items[r];
      return !n && Gt(s) ? s.value : s;
    }
    has(e) {
      const n = no(e);
      return typeof n == "number" && n < this.items.length;
    }
    set(e, n) {
      const r = no(e);
      if (typeof r != "number") throw new Error(`Expected a valid index, not ${e}.`);
      const s = this.items[r];
      Gt(s) && Of(n) ? s.value = n : this.items[r] = n;
    }
    toJSON(e, n) {
      const r = [];
      (n == null ? void 0 : n.onCreate) && n.onCreate(r);
      let s = 0;
      for (const a of this.items) r.push(er(a, String(s++), n));
      return r;
    }
    toString(e, n, r) {
      return e ? zf(this, e, {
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
      const { replacer: s } = r, a = new this(e);
      if (n && Symbol.iterator in Object(n)) {
        let c = 0;
        for (let u of n) {
          if (typeof s == "function") {
            const f = n instanceof Set ? u : String(c++);
            u = s.call(n, f, u);
          }
          a.items.push(xi(u, void 0, r));
        }
      }
      return a;
    }
  }
  function no(t) {
    let e = Gt(t) ? t.value : t;
    return e && typeof e == "string" && (e = Number(e)), typeof e == "number" && Number.isInteger(e) && e >= 0 ? e : null;
  }
  const Ys = {
    collection: "seq",
    default: true,
    nodeClass: cs,
    tag: "tag:yaml.org,2002:seq",
    resolve(t, e) {
      return Oi(t) || e("Expected a sequence for this tag"), t;
    },
    createNode: (t, e, n) => cs.from(t, e, n)
  }, ea = {
    identify: (t) => typeof t == "string",
    default: true,
    tag: "tag:yaml.org,2002:str",
    resolve: (t) => t,
    stringify(t, e, n, r) {
      return e = Object.assign({
        actualString: true
      }, e), xc(t, e, n, r);
    }
  }, ta = {
    identify: (t) => t == null,
    createNode: () => new tt(null),
    default: true,
    tag: "tag:yaml.org,2002:null",
    test: /^(?:~|[Nn]ull|NULL)?$/,
    resolve: () => new tt(null),
    stringify: ({ source: t }, e) => typeof t == "string" && ta.test.test(t) ? t : e.options.nullStr
  }, Ac = {
    identify: (t) => typeof t == "boolean",
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,
    resolve: (t) => new tt(t[0] === "t" || t[0] === "T"),
    stringify({ source: t, value: e }, n) {
      if (t && Ac.test.test(t)) {
        const r = t[0] === "t" || t[0] === "T";
        if (e === r) return t;
      }
      return e ? n.options.trueStr : n.options.falseStr;
    }
  };
  function dr({ format: t, minFractionDigits: e, tag: n, value: r }) {
    if (typeof r == "bigint") return String(r);
    const s = typeof r == "number" ? r : Number(r);
    if (!isFinite(s)) return isNaN(s) ? ".nan" : s < 0 ? "-.inf" : ".inf";
    let a = Object.is(r, -0) ? "-0" : JSON.stringify(r);
    if (!t && e && (!n || n === "tag:yaml.org,2002:float") && /^-?\d/.test(a) && !a.includes("e")) {
      let c = a.indexOf(".");
      c < 0 && (c = a.length, a += ".");
      let u = e - (a.length - c - 1);
      for (; u-- > 0; ) a += "0";
    }
    return a;
  }
  const Hf = {
    identify: (t) => typeof t == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
    resolve: (t) => t.slice(-3).toLowerCase() === "nan" ? NaN : t[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
    stringify: dr
  }, qf = {
    identify: (t) => typeof t == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "EXP",
    test: /^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,
    resolve: (t) => parseFloat(t),
    stringify(t) {
      const e = Number(t.value);
      return isFinite(e) ? e.toExponential() : dr(t);
    }
  }, Vf = {
    identify: (t) => typeof t == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,
    resolve(t) {
      const e = new tt(parseFloat(t)), n = t.indexOf(".");
      return n !== -1 && t[t.length - 1] === "0" && (e.minFractionDigits = t.length - n - 1), e;
    },
    stringify: dr
  }, na = (t) => typeof t == "bigint" || Number.isInteger(t), Pc = (t, e, n, { intAsBigInt: r }) => r ? BigInt(t) : parseInt(t.substring(e), n);
  function Yf(t, e, n) {
    const { value: r } = t;
    return na(r) && r >= 0 ? n + r.toString(e) : dr(t);
  }
  const jf = {
    identify: (t) => na(t) && t >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^0o[0-7]+$/,
    resolve: (t, e, n) => Pc(t, 2, 8, n),
    stringify: (t) => Yf(t, 8, "0o")
  }, Gf = {
    identify: na,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9]+$/,
    resolve: (t, e, n) => Pc(t, 0, 10, n),
    stringify: dr
  }, Xf = {
    identify: (t) => na(t) && t >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^0x[0-9a-fA-F]+$/,
    resolve: (t, e, n) => Pc(t, 2, 16, n),
    stringify: (t) => Yf(t, 16, "0x")
  }, N0 = [
    Vs,
    Ys,
    ea,
    ta,
    Ac,
    jf,
    Gf,
    Xf,
    Hf,
    qf,
    Vf
  ];
  function ed(t) {
    return typeof t == "bigint" || Number.isInteger(t);
  }
  const ro = ({ value: t }) => JSON.stringify(t), D0 = [
    {
      identify: (t) => typeof t == "string",
      default: true,
      tag: "tag:yaml.org,2002:str",
      resolve: (t) => t,
      stringify: ro
    },
    {
      identify: (t) => t == null,
      createNode: () => new tt(null),
      default: true,
      tag: "tag:yaml.org,2002:null",
      test: /^null$/,
      resolve: () => null,
      stringify: ro
    },
    {
      identify: (t) => typeof t == "boolean",
      default: true,
      tag: "tag:yaml.org,2002:bool",
      test: /^true$|^false$/,
      resolve: (t) => t === "true",
      stringify: ro
    },
    {
      identify: ed,
      default: true,
      tag: "tag:yaml.org,2002:int",
      test: /^-?(?:0|[1-9][0-9]*)$/,
      resolve: (t, e, { intAsBigInt: n }) => n ? BigInt(t) : parseInt(t, 10),
      stringify: ({ value: t }) => ed(t) ? t.toString() : JSON.stringify(t)
    },
    {
      identify: (t) => typeof t == "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      test: /^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,
      resolve: (t) => parseFloat(t),
      stringify: ro
    }
  ], U0 = {
    default: true,
    tag: "",
    test: /^/,
    resolve(t, e) {
      return e(`Unresolved plain scalar ${JSON.stringify(t)}`), t;
    }
  }, $0 = [
    Vs,
    Ys
  ].concat(D0, U0), Mc = {
    identify: (t) => t instanceof Uint8Array,
    default: false,
    tag: "tag:yaml.org,2002:binary",
    resolve(t, e) {
      if (typeof atob == "function") {
        const n = atob(t.replace(/[\n\r]/g, "")), r = new Uint8Array(n.length);
        for (let s = 0; s < n.length; ++s) r[s] = n.charCodeAt(s);
        return r;
      } else return e("This environment does not support reading binary tags; either Buffer or atob is required"), t;
    },
    stringify({ comment: t, type: e, value: n }, r, s, a) {
      if (!n) return "";
      const c = n;
      let u;
      if (typeof btoa == "function") {
        let f = "";
        for (let h = 0; h < c.length; ++h) f += String.fromCharCode(c[h]);
        u = btoa(f);
      } else throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");
      if (e ?? (e = tt.BLOCK_LITERAL), e !== tt.QUOTE_DOUBLE) {
        const f = Math.max(r.options.lineWidth - r.indent.length, r.options.minContentWidth), h = Math.ceil(u.length / f), g = new Array(h);
        for (let v = 0, y = 0; v < h; ++v, y += f) g[v] = u.substr(y, f);
        u = g.join(e === tt.BLOCK_LITERAL ? `
` : " ");
      }
      return xc({
        comment: t,
        type: e,
        value: u
      }, r, s, a);
    }
  };
  function Kf(t, e) {
    if (Oi(t)) for (let n = 0; n < t.items.length; ++n) {
      let r = t.items[n];
      if (!un(r)) {
        if (Ii(r)) {
          r.items.length > 1 && e("Each pair must have its own sequence indicator");
          const s = r.items[0] || new In(new tt(null));
          if (r.commentBefore && (s.key.commentBefore = s.key.commentBefore ? `${r.commentBefore}
${s.key.commentBefore}` : r.commentBefore), r.comment) {
            const a = s.value ?? s.key;
            a.comment = a.comment ? `${r.comment}
${a.comment}` : r.comment;
          }
          r = s;
        }
        t.items[n] = un(r) ? r : new In(r);
      }
    }
    else e("Expected a sequence for this tag");
    return t;
  }
  function Jf(t, e, n) {
    const { replacer: r } = n, s = new cs(t);
    s.tag = "tag:yaml.org,2002:pairs";
    let a = 0;
    if (e && Symbol.iterator in Object(e)) for (let c of e) {
      typeof r == "function" && (c = r.call(e, String(a++), c));
      let u, f;
      if (Array.isArray(c)) if (c.length === 2) u = c[0], f = c[1];
      else throw new TypeError(`Expected [key, value] tuple: ${c}`);
      else if (c && c instanceof Object) {
        const h = Object.keys(c);
        if (h.length === 1) u = h[0], f = c[u];
        else throw new TypeError(`Expected tuple with one key, not ${h.length} keys`);
      } else u = c;
      s.items.push(Ec(u, f, n));
    }
    return s;
  }
  const Cc = {
    collection: "seq",
    default: false,
    tag: "tag:yaml.org,2002:pairs",
    resolve: Kf,
    createNode: Jf
  };
  class Rs extends cs {
    constructor() {
      super(), this.add = Zn.prototype.add.bind(this), this.delete = Zn.prototype.delete.bind(this), this.get = Zn.prototype.get.bind(this), this.has = Zn.prototype.has.bind(this), this.set = Zn.prototype.set.bind(this), this.tag = Rs.tag;
    }
    toJSON(e, n) {
      if (!n) return super.toJSON(e);
      const r = /* @__PURE__ */ new Map();
      (n == null ? void 0 : n.onCreate) && n.onCreate(r);
      for (const s of this.items) {
        let a, c;
        if (un(s) ? (a = er(s.key, "", n), c = er(s.value, a, n)) : a = er(s, "", n), r.has(a)) throw new Error("Ordered maps must not include duplicate keys");
        r.set(a, c);
      }
      return r;
    }
    static from(e, n, r) {
      const s = Jf(e, n, r), a = new this();
      return a.items = s.items, a;
    }
  }
  Rs.tag = "tag:yaml.org,2002:omap";
  const Rc = {
    collection: "seq",
    identify: (t) => t instanceof Map,
    nodeClass: Rs,
    default: false,
    tag: "tag:yaml.org,2002:omap",
    resolve(t, e) {
      const n = Kf(t, e), r = [];
      for (const { key: s } of n.items) Gt(s) && (r.includes(s.value) ? e(`Ordered maps must not include duplicate keys: ${s.value}`) : r.push(s.value));
      return Object.assign(new Rs(), n);
    },
    createNode: (t, e, n) => Rs.from(t, e, n)
  };
  function Qf({ value: t, source: e }, n) {
    return e && (t ? Zf : eh).test.test(e) ? e : t ? n.options.trueStr : n.options.falseStr;
  }
  const Zf = {
    identify: (t) => t === true,
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,
    resolve: () => new tt(true),
    stringify: Qf
  }, eh = {
    identify: (t) => t === false,
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,
    resolve: () => new tt(false),
    stringify: Qf
  }, B0 = {
    identify: (t) => typeof t == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
    resolve: (t) => t.slice(-3).toLowerCase() === "nan" ? NaN : t[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
    stringify: dr
  }, W0 = {
    identify: (t) => typeof t == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "EXP",
    test: /^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,
    resolve: (t) => parseFloat(t.replace(/_/g, "")),
    stringify(t) {
      const e = Number(t.value);
      return isFinite(e) ? e.toExponential() : dr(t);
    }
  }, z0 = {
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
    stringify: dr
  }, Fi = (t) => typeof t == "bigint" || Number.isInteger(t);
  function ra(t, e, n, { intAsBigInt: r }) {
    const s = t[0];
    if ((s === "-" || s === "+") && (e += 1), t = t.substring(e).replace(/_/g, ""), r) {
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
      return s === "-" ? BigInt(-1) * c : c;
    }
    const a = parseInt(t, n);
    return s === "-" ? -1 * a : a;
  }
  function Lc(t, e, n) {
    const { value: r } = t;
    if (Fi(r)) {
      const s = r.toString(e);
      return r < 0 ? "-" + n + s.substr(1) : n + s;
    }
    return dr(t);
  }
  const H0 = {
    identify: Fi,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "BIN",
    test: /^[-+]?0b[0-1_]+$/,
    resolve: (t, e, n) => ra(t, 2, 2, n),
    stringify: (t) => Lc(t, 2, "0b")
  }, q0 = {
    identify: Fi,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^[-+]?0[0-7_]+$/,
    resolve: (t, e, n) => ra(t, 1, 8, n),
    stringify: (t) => Lc(t, 8, "0")
  }, V0 = {
    identify: Fi,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9][0-9_]*$/,
    resolve: (t, e, n) => ra(t, 0, 10, n),
    stringify: dr
  }, Y0 = {
    identify: Fi,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^[-+]?0x[0-9a-fA-F_]+$/,
    resolve: (t, e, n) => ra(t, 2, 16, n),
    stringify: (t) => Lc(t, 16, "0x")
  };
  class Ls extends Zn {
    constructor(e) {
      super(e), this.tag = Ls.tag;
    }
    add(e) {
      let n;
      un(e) ? n = e : e && typeof e == "object" && "key" in e && "value" in e && e.value === null ? n = new In(e.key, null) : n = new In(e, null), is(this.items, n.key) || this.items.push(n);
    }
    get(e, n) {
      const r = is(this.items, e);
      return !n && un(r) ? Gt(r.key) ? r.key.value : r.key : r;
    }
    set(e, n) {
      if (typeof n != "boolean") throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof n}`);
      const r = is(this.items, e);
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
      const { replacer: s } = r, a = new this(e);
      if (n && Symbol.iterator in Object(n)) for (let c of n) typeof s == "function" && (c = s.call(n, c, c)), a.items.push(Ec(c, null, r));
      return a;
    }
  }
  Ls.tag = "tag:yaml.org,2002:set";
  const Ic = {
    collection: "map",
    identify: (t) => t instanceof Set,
    nodeClass: Ls,
    default: false,
    tag: "tag:yaml.org,2002:set",
    createNode: (t, e, n) => Ls.from(t, e, n),
    resolve(t, e) {
      if (Ii(t)) {
        if (t.hasAllNullValues(true)) return Object.assign(new Ls(), t);
        e("Set items must all have null values");
      } else e("Expected a mapping for this tag");
      return t;
    }
  };
  function Oc(t, e) {
    const n = t[0], r = n === "-" || n === "+" ? t.substring(1) : t, s = (c) => e ? BigInt(c) : Number(c), a = r.replace(/_/g, "").split(":").reduce((c, u) => c * s(60) + s(u), s(0));
    return n === "-" ? s(-1) * a : a;
  }
  function th(t) {
    let { value: e } = t, n = (c) => c;
    if (typeof e == "bigint") n = (c) => BigInt(c);
    else if (isNaN(e) || !isFinite(e)) return dr(t);
    let r = "";
    e < 0 && (r = "-", e *= n(-1));
    const s = n(60), a = [
      e % s
    ];
    return e < 60 ? a.unshift(0) : (e = (e - a[0]) / s, a.unshift(e % s), e >= 60 && (e = (e - a[0]) / s, a.unshift(e))), r + a.map((c) => String(c).padStart(2, "0")).join(":").replace(/000000\d*$/, "");
  }
  const nh = {
    identify: (t) => typeof t == "bigint" || Number.isInteger(t),
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "TIME",
    test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,
    resolve: (t, e, { intAsBigInt: n }) => Oc(t, n),
    stringify: th
  }, rh = {
    identify: (t) => typeof t == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "TIME",
    test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,
    resolve: (t) => Oc(t, false),
    stringify: th
  }, sa = {
    identify: (t) => t instanceof Date,
    default: true,
    tag: "tag:yaml.org,2002:timestamp",
    test: RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),
    resolve(t) {
      const e = t.match(sa.test);
      if (!e) throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");
      const [, n, r, s, a, c, u] = e.map(Number), f = e[7] ? Number((e[7] + "00").substr(1, 3)) : 0;
      let h = Date.UTC(n, r - 1, s, a || 0, c || 0, u || 0, f);
      const g = e[8];
      if (g && g !== "Z") {
        let v = Oc(g, false);
        Math.abs(v) < 30 && (v *= 60), h -= 6e4 * v;
      }
      return new Date(h);
    },
    stringify: ({ value: t }) => (t == null ? void 0 : t.toISOString().replace(/(T00:00:00)?\.000Z$/, "")) ?? ""
  }, td = [
    Vs,
    Ys,
    ea,
    ta,
    Zf,
    eh,
    H0,
    q0,
    V0,
    Y0,
    B0,
    W0,
    z0,
    Mc,
    Pr,
    Rc,
    Cc,
    Ic,
    nh,
    rh,
    sa
  ], nd = /* @__PURE__ */ new Map([
    [
      "core",
      N0
    ],
    [
      "failsafe",
      [
        Vs,
        Ys,
        ea
      ]
    ],
    [
      "json",
      $0
    ],
    [
      "yaml11",
      td
    ],
    [
      "yaml-1.1",
      td
    ]
  ]), rd = {
    binary: Mc,
    bool: Ac,
    float: Vf,
    floatExp: qf,
    floatNaN: Hf,
    floatTime: rh,
    int: Gf,
    intHex: Xf,
    intOct: jf,
    intTime: nh,
    map: Vs,
    merge: Pr,
    null: ta,
    omap: Rc,
    pairs: Cc,
    seq: Ys,
    set: Ic,
    timestamp: sa
  }, j0 = {
    "tag:yaml.org,2002:binary": Mc,
    "tag:yaml.org,2002:merge": Pr,
    "tag:yaml.org,2002:omap": Rc,
    "tag:yaml.org,2002:pairs": Cc,
    "tag:yaml.org,2002:set": Ic,
    "tag:yaml.org,2002:timestamp": sa
  };
  function ja(t, e, n) {
    const r = nd.get(e);
    if (r && !t) return n && !r.includes(Pr) ? r.concat(Pr) : r.slice();
    let s = r;
    if (!s) if (Array.isArray(t)) s = [];
    else {
      const a = Array.from(nd.keys()).filter((c) => c !== "yaml11").map((c) => JSON.stringify(c)).join(", ");
      throw new Error(`Unknown schema "${e}"; use one of ${a} or define customTags array`);
    }
    if (Array.isArray(t)) for (const a of t) s = s.concat(a);
    else typeof t == "function" && (s = t(s.slice()));
    return n && (s = s.concat(Pr)), s.reduce((a, c) => {
      const u = typeof c == "string" ? rd[c] : c;
      if (!u) {
        const f = JSON.stringify(c), h = Object.keys(rd).map((g) => JSON.stringify(g)).join(", ");
        throw new Error(`Unknown custom tag ${f}; use one of ${h}`);
      }
      return a.includes(u) || a.push(u), a;
    }, []);
  }
  const G0 = (t, e) => t.key < e.key ? -1 : t.key > e.key ? 1 : 0;
  class Fc {
    constructor({ compat: e, customTags: n, merge: r, resolveKnownTags: s, schema: a, sortMapEntries: c, toStringDefaults: u }) {
      this.compat = Array.isArray(e) ? ja(e, "compat") : e ? ja(null, e) : null, this.name = typeof a == "string" && a || "core", this.knownTags = s ? j0 : {}, this.tags = ja(n, this.name, r), this.toStringOptions = u ?? null, Object.defineProperty(this, Wr, {
        value: Vs
      }), Object.defineProperty(this, vr, {
        value: ea
      }), Object.defineProperty(this, zs, {
        value: Ys
      }), this.sortMapEntries = typeof c == "function" ? c : c === true ? G0 : null;
    }
    clone() {
      const e = Object.create(Fc.prototype, Object.getOwnPropertyDescriptors(this));
      return e.tags = this.tags.slice(), e;
    }
  }
  function X0(t, e) {
    var _a2;
    const n = [];
    let r = e.directives === true;
    if (e.directives !== false && t.directives) {
      const f = t.directives.toString(t);
      f ? (n.push(f), r = true) : t.directives.docStart && (r = true);
    }
    r && n.push("---");
    const s = Df(t, e), { commentString: a } = s.options;
    if (t.commentBefore) {
      n.length !== 1 && n.unshift("");
      const f = a(t.commentBefore);
      n.unshift(kr(f, ""));
    }
    let c = false, u = null;
    if (t.contents) {
      if (cn(t.contents)) {
        if (t.contents.spaceBefore && r && n.push(""), t.contents.commentBefore) {
          const g = a(t.contents.commentBefore);
          n.push(kr(g, ""));
        }
        s.forceBlockIndent = !!t.comment, u = t.contents.comment;
      }
      const f = u ? void 0 : () => c = true;
      let h = Us(t.contents, s, () => u = null, f);
      u && (h += ss(h, "", a(u))), (h[0] === "|" || h[0] === ">") && n[n.length - 1] === "---" ? n[n.length - 1] = `--- ${h}` : n.push(h);
    } else n.push(Us(t.contents, s));
    if ((_a2 = t.directives) == null ? void 0 : _a2.docEnd) if (t.comment) {
      const f = a(t.comment);
      f.includes(`
`) ? (n.push("..."), n.push(kr(f, ""))) : n.push(`... ${f}`);
    } else n.push("...");
    else {
      let f = t.comment;
      f && c && (f = f.replace(/^\n+/, "")), f && ((!c || u) && n[n.length - 1] !== "" && n.push(""), n.push(kr(a(f), "")));
    }
    return n.join(`
`) + `
`;
  }
  class Ni {
    constructor(e, n, r) {
      this.commentBefore = null, this.comment = null, this.errors = [], this.warnings = [], Object.defineProperty(this, nr, {
        value: Wl
      });
      let s = null;
      typeof n == "function" || Array.isArray(n) ? s = n : r === void 0 && n && (r = n, n = void 0);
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
      }), this.setSchema(c, r), this.contents = e === void 0 ? null : this.createNode(e, s, r);
    }
    clone() {
      const e = Object.create(Ni.prototype, {
        [nr]: {
          value: Wl
        }
      });
      return e.commentBefore = this.commentBefore, e.comment = this.comment, e.errors = this.errors.slice(), e.warnings = this.warnings.slice(), e.options = Object.assign({}, this.options), this.directives && (e.directives = this.directives.clone()), e.schema = this.schema.clone(), e.contents = cn(this.contents) ? this.contents.clone(e.schema) : this.contents, this.range && (e.range = this.range.slice()), e;
    }
    add(e) {
      ws(this.contents) && this.contents.add(e);
    }
    addIn(e, n) {
      ws(this.contents) && this.contents.addIn(e, n);
    }
    createAlias(e, n) {
      if (!e.anchor) {
        const r = Lf(this);
        e.anchor = !n || r.has(n) ? If(n || "a", r) : n;
      }
      return new Tc(e.anchor);
    }
    createNode(e, n, r) {
      let s;
      if (typeof n == "function") e = n.call({
        "": e
      }, "", e), s = n;
      else if (Array.isArray(n)) {
        const T = (k) => typeof k == "number" || k instanceof String || k instanceof Number, L = n.filter(T).map(String);
        L.length > 0 && (n = n.concat(L)), s = n;
      } else r === void 0 && n && (r = n, n = void 0);
      const { aliasDuplicateObjects: a, anchorPrefix: c, flow: u, keepUndefined: f, onTagObj: h, tag: g } = r ?? {}, { onAnchor: v, setAnchors: y, sourceObjects: _ } = S0(this, c || "a"), x = {
        aliasDuplicateObjects: a ?? true,
        keepUndefined: f ?? false,
        onAnchor: v,
        onTagObj: h,
        replacer: s,
        schema: this.schema,
        sourceObjects: _
      }, m = xi(e, g, x);
      return u && an(m) && (m.flow = true), y(), m;
    }
    createPair(e, n, r = {}) {
      const s = this.createNode(e, null, r), a = this.createNode(n, null, r);
      return new In(s, a);
    }
    delete(e) {
      return ws(this.contents) ? this.contents.delete(e) : false;
    }
    deleteIn(e) {
      return ii(e) ? this.contents == null ? false : (this.contents = null, true) : ws(this.contents) ? this.contents.deleteIn(e) : false;
    }
    get(e, n) {
      return an(this.contents) ? this.contents.get(e, n) : void 0;
    }
    getIn(e, n) {
      return ii(e) ? !n && Gt(this.contents) ? this.contents.value : this.contents : an(this.contents) ? this.contents.getIn(e, n) : void 0;
    }
    has(e) {
      return an(this.contents) ? this.contents.has(e) : false;
    }
    hasIn(e) {
      return ii(e) ? this.contents !== void 0 : an(this.contents) ? this.contents.hasIn(e) : false;
    }
    set(e, n) {
      this.contents == null ? this.contents = Wo(this.schema, [
        e
      ], n) : ws(this.contents) && this.contents.set(e, n);
    }
    setIn(e, n) {
      ii(e) ? this.contents = n : this.contents == null ? this.contents = Wo(this.schema, Array.from(e), n) : ws(this.contents) && this.contents.setIn(e, n);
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
          const s = JSON.stringify(e);
          throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${s}`);
        }
      }
      if (n.schema instanceof Object) this.schema = n.schema;
      else if (r) this.schema = new Fc(Object.assign(r, n));
      else throw new Error("With a null YAML version, the { schema: Schema } option is required");
    }
    toJS({ json: e, jsonArg: n, mapAsMap: r, maxAliasCount: s, onAnchor: a, reviver: c } = {}) {
      const u = {
        anchors: /* @__PURE__ */ new Map(),
        doc: this,
        keep: !e,
        mapAsMap: r === true,
        mapKeyWarned: false,
        maxAliasCount: typeof s == "number" ? s : 100
      }, f = er(this.contents, n ?? "", u);
      if (typeof a == "function") for (const { count: h, res: g } of u.anchors.values()) a(g, h);
      return typeof c == "function" ? As(c, {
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
      return X0(this, e);
    }
  }
  function ws(t) {
    if (an(t)) return true;
    throw new Error("Expected a YAML collection as document contents");
  }
  class sh extends Error {
    constructor(e, n, r, s) {
      super(), this.name = e, this.code = r, this.message = s, this.pos = n;
    }
  }
  class oi extends sh {
    constructor(e, n, r) {
      super("YAMLParseError", e, n, r);
    }
  }
  class K0 extends sh {
    constructor(e, n, r) {
      super("YAMLWarning", e, n, r);
    }
  }
  const sd = (t, e) => (n) => {
    if (n.pos[0] === -1) return;
    n.linePos = n.pos.map((u) => e.linePos(u));
    const { line: r, col: s } = n.linePos[0];
    n.message += ` at line ${r}, column ${s}`;
    let a = s - 1, c = t.substring(e.lineStarts[r - 1], e.lineStarts[r]).replace(/[\n\r]+$/, "");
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
      const f = n.linePos[1];
      (f == null ? void 0 : f.line) === r && f.col > s && (u = Math.max(1, Math.min(f.col - s, 80 - a)));
      const h = " ".repeat(a) + "^".repeat(u);
      n.message += `:

${c}
${h}
`;
    }
  };
  function $s(t, { flow: e, indicator: n, next: r, offset: s, onError: a, parentIndent: c, startOnNewline: u }) {
    let f = false, h = u, g = u, v = "", y = "", _ = false, x = false, m = null, T = null, L = null, k = null, D = null, M = null, I = null;
    for (const z of t) switch (x && (z.type !== "space" && z.type !== "newline" && z.type !== "comma" && a(z.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), x = false), m && (h && z.type !== "comment" && z.type !== "newline" && a(m, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), m = null), z.type) {
      case "space":
        !e && (n !== "doc-start" || (r == null ? void 0 : r.type) !== "flow-collection") && z.source.includes("	") && (m = z), g = true;
        break;
      case "comment": {
        g || a(z, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
        const pe = z.source.substring(1) || " ";
        v ? v += y + pe : v = pe, y = "", h = false;
        break;
      }
      case "newline":
        h ? v ? v += z.source : (!M || n !== "seq-item-ind") && (f = true) : y += z.source, h = true, _ = true, (T || L) && (k = z), g = true;
        break;
      case "anchor":
        T && a(z, "MULTIPLE_ANCHORS", "A node can have at most one anchor"), z.source.endsWith(":") && a(z.offset + z.source.length - 1, "BAD_ALIAS", "Anchor ending in : is ambiguous", true), T = z, I ?? (I = z.offset), h = false, g = false, x = true;
        break;
      case "tag": {
        L && a(z, "MULTIPLE_TAGS", "A node can have at most one tag"), L = z, I ?? (I = z.offset), h = false, g = false, x = true;
        break;
      }
      case n:
        (T || L) && a(z, "BAD_PROP_ORDER", `Anchors and tags must be after the ${z.source} indicator`), M && a(z, "UNEXPECTED_TOKEN", `Unexpected ${z.source} in ${e ?? "collection"}`), M = z, h = n === "seq-item-ind" || n === "explicit-key-ind", g = false;
        break;
      case "comma":
        if (e) {
          D && a(z, "UNEXPECTED_TOKEN", `Unexpected , in ${e}`), D = z, h = false, g = false;
          break;
        }
      default:
        a(z, "UNEXPECTED_TOKEN", `Unexpected ${z.type} token`), h = false, g = false;
    }
    const N = t[t.length - 1], B = N ? N.offset + N.source.length : s;
    return x && r && r.type !== "space" && r.type !== "newline" && r.type !== "comma" && (r.type !== "scalar" || r.source !== "") && a(r.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), m && (h && m.indent <= c || (r == null ? void 0 : r.type) === "block-map" || (r == null ? void 0 : r.type) === "block-seq") && a(m, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), {
      comma: D,
      found: M,
      spaceBefore: f,
      comment: v,
      hasNewline: _,
      anchor: T,
      tag: L,
      newlineAfterProp: k,
      end: B,
      start: I ?? B
    };
  }
  function Ei(t) {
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
          if (Ei(e.key) || Ei(e.value)) return true;
        }
        return false;
      default:
        return true;
    }
  }
  function Vl(t, e, n) {
    if ((e == null ? void 0 : e.type) === "flow-collection") {
      const r = e.end[0];
      r.indent === t && (r.source === "]" || r.source === "}") && Ei(e) && n(r, "BAD_INDENT", "Flow end indicator should be more indented than parent", true);
    }
  }
  function ih(t, e, n) {
    const { uniqueKeys: r } = t.options;
    if (r === false) return false;
    const s = typeof r == "function" ? r : (a, c) => a === c || Gt(a) && Gt(c) && a.value === c.value;
    return e.some((a) => s(a.key, n));
  }
  const id = "All mapping items must start at the same column";
  function J0({ composeNode: t, composeEmptyNode: e }, n, r, s, a) {
    var _a2;
    const c = (a == null ? void 0 : a.nodeClass) ?? Zn, u = new c(n.schema);
    n.atRoot && (n.atRoot = false);
    let f = r.offset, h = null;
    for (const g of r.items) {
      const { start: v, key: y, sep: _, value: x } = g, m = $s(v, {
        indicator: "explicit-key-ind",
        next: y ?? (_ == null ? void 0 : _[0]),
        offset: f,
        onError: s,
        parentIndent: r.indent,
        startOnNewline: true
      }), T = !m.found;
      if (T) {
        if (y && (y.type === "block-seq" ? s(f, "BLOCK_AS_IMPLICIT_KEY", "A block sequence may not be used as an implicit map key") : "indent" in y && y.indent !== r.indent && s(f, "BAD_INDENT", id)), !m.anchor && !m.tag && !_) {
          h = m.end, m.comment && (u.comment ? u.comment += `
` + m.comment : u.comment = m.comment);
          continue;
        }
        (m.newlineAfterProp || Ei(y)) && s(y ?? v[v.length - 1], "MULTILINE_IMPLICIT_KEY", "Implicit keys need to be on a single line");
      } else ((_a2 = m.found) == null ? void 0 : _a2.indent) !== r.indent && s(f, "BAD_INDENT", id);
      n.atKey = true;
      const L = m.end, k = y ? t(n, y, m, s) : e(n, L, v, null, m, s);
      n.schema.compat && Vl(r.indent, y, s), n.atKey = false, ih(n, u.items, k) && s(L, "DUPLICATE_KEY", "Map keys must be unique");
      const D = $s(_ ?? [], {
        indicator: "map-value-ind",
        next: x,
        offset: k.range[2],
        onError: s,
        parentIndent: r.indent,
        startOnNewline: !y || y.type === "block-scalar"
      });
      if (f = D.end, D.found) {
        T && ((x == null ? void 0 : x.type) === "block-map" && !D.hasNewline && s(f, "BLOCK_AS_IMPLICIT_KEY", "Nested mappings are not allowed in compact mappings"), n.options.strict && m.start < D.found.offset - 1024 && s(k.range, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));
        const M = x ? t(n, x, D, s) : e(n, f, _, null, D, s);
        n.schema.compat && Vl(r.indent, x, s), f = M.range[2];
        const I = new In(k, M);
        n.options.keepSourceTokens && (I.srcToken = g), u.items.push(I);
      } else {
        T && s(k.range, "MISSING_CHAR", "Implicit map keys need to be followed by map values"), D.comment && (k.comment ? k.comment += `
` + D.comment : k.comment = D.comment);
        const M = new In(k);
        n.options.keepSourceTokens && (M.srcToken = g), u.items.push(M);
      }
    }
    return h && h < f && s(h, "IMPOSSIBLE", "Map comment with trailing content"), u.range = [
      r.offset,
      f,
      h ?? f
    ], u;
  }
  function Q0({ composeNode: t, composeEmptyNode: e }, n, r, s, a) {
    const c = (a == null ? void 0 : a.nodeClass) ?? cs, u = new c(n.schema);
    n.atRoot && (n.atRoot = false), n.atKey && (n.atKey = false);
    let f = r.offset, h = null;
    for (const { start: g, value: v } of r.items) {
      const y = $s(g, {
        indicator: "seq-item-ind",
        next: v,
        offset: f,
        onError: s,
        parentIndent: r.indent,
        startOnNewline: true
      });
      if (!y.found) if (y.anchor || y.tag || v) (v == null ? void 0 : v.type) === "block-seq" ? s(y.end, "BAD_INDENT", "All sequence items must start at the same column") : s(f, "MISSING_CHAR", "Sequence item without - indicator");
      else {
        h = y.end, y.comment && (u.comment = y.comment);
        continue;
      }
      const _ = v ? t(n, v, y, s) : e(n, y.end, g, null, y, s);
      n.schema.compat && Vl(r.indent, v, s), f = _.range[2], u.items.push(_);
    }
    return u.range = [
      r.offset,
      f,
      h ?? f
    ], u;
  }
  function Di(t, e, n, r) {
    let s = "";
    if (t) {
      let a = false, c = "";
      for (const u of t) {
        const { source: f, type: h } = u;
        switch (h) {
          case "space":
            a = true;
            break;
          case "comment": {
            n && !a && r(u, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
            const g = f.substring(1) || " ";
            s ? s += c + g : s = g, c = "";
            break;
          }
          case "newline":
            s && (c += f), a = true;
            break;
          default:
            r(u, "UNEXPECTED_TOKEN", `Unexpected ${h} at node end`);
        }
        e += f.length;
      }
    }
    return {
      comment: s,
      offset: e
    };
  }
  const Ga = "Block collections are not allowed within flow collections", Xa = (t) => t && (t.type === "block-map" || t.type === "block-seq");
  function Z0({ composeNode: t, composeEmptyNode: e }, n, r, s, a) {
    var _a2;
    const c = r.start.source === "{", u = c ? "flow map" : "flow sequence", f = (a == null ? void 0 : a.nodeClass) ?? (c ? Zn : cs), h = new f(n.schema);
    h.flow = true;
    const g = n.atRoot;
    g && (n.atRoot = false), n.atKey && (n.atKey = false);
    let v = r.offset + r.start.source.length;
    for (let T = 0; T < r.items.length; ++T) {
      const L = r.items[T], { start: k, key: D, sep: M, value: I } = L, N = $s(k, {
        flow: u,
        indicator: "explicit-key-ind",
        next: D ?? (M == null ? void 0 : M[0]),
        offset: v,
        onError: s,
        parentIndent: r.indent,
        startOnNewline: false
      });
      if (!N.found) {
        if (!N.anchor && !N.tag && !M && !I) {
          T === 0 && N.comma ? s(N.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${u}`) : T < r.items.length - 1 && s(N.start, "UNEXPECTED_TOKEN", `Unexpected empty item in ${u}`), N.comment && (h.comment ? h.comment += `
` + N.comment : h.comment = N.comment), v = N.end;
          continue;
        }
        !c && n.options.strict && Ei(D) && s(D, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
      }
      if (T === 0) N.comma && s(N.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${u}`);
      else if (N.comma || s(N.start, "MISSING_CHAR", `Missing , between ${u} items`), N.comment) {
        let B = "";
        e: for (const z of k) switch (z.type) {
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
          un(z) && (z = z.value ?? z.key), z.comment ? z.comment += `
` + B : z.comment = B, N.comment = N.comment.substring(B.length + 1);
        }
      }
      if (!c && !M && !N.found) {
        const B = I ? t(n, I, N, s) : e(n, N.end, M, null, N, s);
        h.items.push(B), v = B.range[2], Xa(I) && s(B.range, "BLOCK_IN_FLOW", Ga);
      } else {
        n.atKey = true;
        const B = N.end, z = D ? t(n, D, N, s) : e(n, B, k, null, N, s);
        Xa(D) && s(z.range, "BLOCK_IN_FLOW", Ga), n.atKey = false;
        const pe = $s(M ?? [], {
          flow: u,
          indicator: "map-value-ind",
          next: I,
          offset: z.range[2],
          onError: s,
          parentIndent: r.indent,
          startOnNewline: false
        });
        if (pe.found) {
          if (!c && !N.found && n.options.strict) {
            if (M) for (const te of M) {
              if (te === pe.found) break;
              if (te.type === "newline") {
                s(te, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
                break;
              }
            }
            N.start < pe.found.offset - 1024 && s(pe.found, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit flow sequence key");
          }
        } else I && ("source" in I && ((_a2 = I.source) == null ? void 0 : _a2[0]) === ":" ? s(I, "MISSING_CHAR", `Missing space after : in ${u}`) : s(pe.start, "MISSING_CHAR", `Missing , or : between ${u} items`));
        const be = I ? t(n, I, pe, s) : pe.found ? e(n, pe.end, M, null, pe, s) : null;
        be ? Xa(I) && s(be.range, "BLOCK_IN_FLOW", Ga) : pe.comment && (z.comment ? z.comment += `
` + pe.comment : z.comment = pe.comment);
        const ke = new In(z, be);
        if (n.options.keepSourceTokens && (ke.srcToken = L), c) {
          const te = h;
          ih(n, te.items, z) && s(B, "DUPLICATE_KEY", "Map keys must be unique"), te.items.push(ke);
        } else {
          const te = new Zn(n.schema);
          te.flow = true, te.items.push(ke);
          const me = (be ?? z).range;
          te.range = [
            z.range[0],
            me[1],
            me[2]
          ], h.items.push(te);
        }
        v = be ? be.range[2] : pe.end;
      }
    }
    const y = c ? "}" : "]", [_, ...x] = r.end;
    let m = v;
    if ((_ == null ? void 0 : _.source) === y) m = _.offset + _.source.length;
    else {
      const T = u[0].toUpperCase() + u.substring(1), L = g ? `${T} must end with a ${y}` : `${T} in block collection must be sufficiently indented and end with a ${y}`;
      s(v, g ? "MISSING_CHAR" : "BAD_INDENT", L), _ && _.source.length !== 1 && x.unshift(_);
    }
    if (x.length > 0) {
      const T = Di(x, m, n.options.strict, s);
      T.comment && (h.comment ? h.comment += `
` + T.comment : h.comment = T.comment), h.range = [
        r.offset,
        m,
        T.offset
      ];
    } else h.range = [
      r.offset,
      m,
      m
    ];
    return h;
  }
  function Ka(t, e, n, r, s, a) {
    const c = n.type === "block-map" ? J0(t, e, n, r, a) : n.type === "block-seq" ? Q0(t, e, n, r, a) : Z0(t, e, n, r, a), u = c.constructor;
    return s === "!" || s === u.tagName ? (c.tag = u.tagName, c) : (s && (c.tag = s), c);
  }
  function e1(t, e, n, r, s) {
    var _a2;
    const a = r.tag, c = a ? e.directives.tagName(a.source, (y) => s(a, "TAG_RESOLVE_FAILED", y)) : null;
    if (n.type === "block-seq") {
      const { anchor: y, newlineAfterProp: _ } = r, x = y && a ? y.offset > a.offset ? y : a : y ?? a;
      x && (!_ || _.offset < x.offset) && s(x, "MISSING_CHAR", "Missing newline after block sequence props");
    }
    const u = n.type === "block-map" ? "map" : n.type === "block-seq" ? "seq" : n.start.source === "{" ? "map" : "seq";
    if (!a || !c || c === "!" || c === Zn.tagName && u === "map" || c === cs.tagName && u === "seq") return Ka(t, e, n, s, c);
    let f = e.schema.tags.find((y) => y.tag === c && y.collection === u);
    if (!f) {
      const y = e.schema.knownTags[c];
      if ((y == null ? void 0 : y.collection) === u) e.schema.tags.push(Object.assign({}, y, {
        default: false
      })), f = y;
      else return y ? s(a, "BAD_COLLECTION_TYPE", `${y.tag} used for ${u} collection, but expects ${y.collection ?? "scalar"}`, true) : s(a, "TAG_RESOLVE_FAILED", `Unresolved tag: ${c}`, true), Ka(t, e, n, s, c);
    }
    const h = Ka(t, e, n, s, c, f), g = ((_a2 = f.resolve) == null ? void 0 : _a2.call(f, h, (y) => s(a, "TAG_RESOLVE_FAILED", y), e.options)) ?? h, v = cn(g) ? g : new tt(g);
    return v.range = h.range, v.tag = c, (f == null ? void 0 : f.format) && (v.format = f.format), v;
  }
  function t1(t, e, n) {
    const r = e.offset, s = n1(e, t.options.strict, n);
    if (!s) return {
      value: "",
      type: null,
      comment: "",
      range: [
        r,
        r,
        r
      ]
    };
    const a = s.mode === ">" ? tt.BLOCK_FOLDED : tt.BLOCK_LITERAL, c = e.source ? r1(e.source) : [];
    let u = c.length;
    for (let m = c.length - 1; m >= 0; --m) {
      const T = c[m][1];
      if (T === "" || T === "\r") u = m;
      else break;
    }
    if (u === 0) {
      const m = s.chomp === "+" && c.length > 0 ? `
`.repeat(Math.max(1, c.length - 1)) : "";
      let T = r + s.length;
      return e.source && (T += e.source.length), {
        value: m,
        type: a,
        comment: s.comment,
        range: [
          r,
          T,
          T
        ]
      };
    }
    let f = e.indent + s.indent, h = e.offset + s.length, g = 0;
    for (let m = 0; m < u; ++m) {
      const [T, L] = c[m];
      if (L === "" || L === "\r") s.indent === 0 && T.length > f && (f = T.length);
      else {
        T.length < f && n(h + T.length, "MISSING_CHAR", "Block scalars with more-indented leading empty lines must use an explicit indentation indicator"), s.indent === 0 && (f = T.length), g = m, f === 0 && !t.atRoot && n(h, "BAD_INDENT", "Block scalar values in collections must be indented");
        break;
      }
      h += T.length + L.length + 1;
    }
    for (let m = c.length - 1; m >= u; --m) c[m][0].length > f && (u = m + 1);
    let v = "", y = "", _ = false;
    for (let m = 0; m < g; ++m) v += c[m][0].slice(f) + `
`;
    for (let m = g; m < u; ++m) {
      let [T, L] = c[m];
      h += T.length + L.length + 1;
      const k = L[L.length - 1] === "\r";
      if (k && (L = L.slice(0, -1)), L && T.length < f) {
        const M = `Block scalar lines must not be less indented than their ${s.indent ? "explicit indentation indicator" : "first line"}`;
        n(h - L.length - (k ? 2 : 1), "BAD_INDENT", M), T = "";
      }
      a === tt.BLOCK_LITERAL ? (v += y + T.slice(f) + L, y = `
`) : T.length > f || L[0] === "	" ? (y === " " ? y = `
` : !_ && y === `
` && (y = `

`), v += y + T.slice(f) + L, y = `
`, _ = true) : L === "" ? y === `
` ? v += `
` : y = `
` : (v += y + L, y = " ", _ = false);
    }
    switch (s.chomp) {
      case "-":
        break;
      case "+":
        for (let m = u; m < c.length; ++m) v += `
` + c[m][0].slice(f);
        v[v.length - 1] !== `
` && (v += `
`);
        break;
      default:
        v += `
`;
    }
    const x = r + s.length + e.source.length;
    return {
      value: v,
      type: a,
      comment: s.comment,
      range: [
        r,
        x,
        x
      ]
    };
  }
  function n1({ offset: t, props: e }, n, r) {
    if (e[0].type !== "block-scalar-header") return r(e[0], "IMPOSSIBLE", "Block scalar header not found"), null;
    const { source: s } = e[0], a = s[0];
    let c = 0, u = "", f = -1;
    for (let y = 1; y < s.length; ++y) {
      const _ = s[y];
      if (!u && (_ === "-" || _ === "+")) u = _;
      else {
        const x = Number(_);
        !c && x ? c = x : f === -1 && (f = t + y);
      }
    }
    f !== -1 && r(f, "UNEXPECTED_TOKEN", `Block scalar header includes extra characters: ${s}`);
    let h = false, g = "", v = s.length;
    for (let y = 1; y < e.length; ++y) {
      const _ = e[y];
      switch (_.type) {
        case "space":
          h = true;
        case "newline":
          v += _.source.length;
          break;
        case "comment":
          n && !h && r(_, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters"), v += _.source.length, g = _.source.substring(1);
          break;
        case "error":
          r(_, "UNEXPECTED_TOKEN", _.message), v += _.source.length;
          break;
        default: {
          const x = `Unexpected token in block scalar header: ${_.type}`;
          r(_, "UNEXPECTED_TOKEN", x);
          const m = _.source;
          m && typeof m == "string" && (v += m.length);
        }
      }
    }
    return {
      mode: a,
      indent: c,
      chomp: u,
      comment: g,
      length: v
    };
  }
  function r1(t) {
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
  function s1(t, e, n) {
    const { offset: r, type: s, source: a, end: c } = t;
    let u, f;
    const h = (y, _, x) => n(r + y, _, x);
    switch (s) {
      case "scalar":
        u = tt.PLAIN, f = i1(a, h);
        break;
      case "single-quoted-scalar":
        u = tt.QUOTE_SINGLE, f = o1(a, h);
        break;
      case "double-quoted-scalar":
        u = tt.QUOTE_DOUBLE, f = a1(a, h);
        break;
      default:
        return n(t, "UNEXPECTED_TOKEN", `Expected a flow scalar value, but found: ${s}`), {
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
    const g = r + a.length, v = Di(c, g, e, n);
    return {
      value: f,
      type: u,
      comment: v.comment,
      range: [
        r,
        g,
        v.offset
      ]
    };
  }
  function i1(t, e) {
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
    return n && e(0, "BAD_SCALAR_START", `Plain value cannot start with ${n}`), oh(t);
  }
  function o1(t, e) {
    return (t[t.length - 1] !== "'" || t.length === 1) && e(t.length, "MISSING_CHAR", "Missing closing 'quote"), oh(t.slice(1, -1)).replace(/''/g, "'");
  }
  function oh(t) {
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
    let s = r[1], a = " ", c = e.lastIndex;
    for (n.lastIndex = c; r = n.exec(t); ) r[1] === "" ? a === `
` ? s += a : a = `
` : (s += a + r[1], a = " "), c = n.lastIndex;
    const u = /[ \t]*(.*)/sy;
    return u.lastIndex = c, r = u.exec(t), s + a + ((r == null ? void 0 : r[1]) ?? "");
  }
  function a1(t, e) {
    let n = "";
    for (let r = 1; r < t.length - 1; ++r) {
      const s = t[r];
      if (!(s === "\r" && t[r + 1] === `
`)) if (s === `
`) {
        const { fold: a, offset: c } = l1(t, r);
        n += a, r = c;
      } else if (s === "\\") {
        let a = t[++r];
        const c = c1[a];
        if (c) n += c;
        else if (a === `
`) for (a = t[r + 1]; a === " " || a === "	"; ) a = t[++r + 1];
        else if (a === "\r" && t[r + 1] === `
`) for (a = t[++r + 1]; a === " " || a === "	"; ) a = t[++r + 1];
        else if (a === "x" || a === "u" || a === "U") {
          const u = a === "x" ? 2 : a === "u" ? 4 : 8;
          n += u1(t, r + 1, u, e), r += u;
        } else {
          const u = t.substr(r - 1, 2);
          e(r - 1, "BAD_DQ_ESCAPE", `Invalid escape sequence ${u}`), n += u;
        }
      } else if (s === " " || s === "	") {
        const a = r;
        let c = t[r + 1];
        for (; c === " " || c === "	"; ) c = t[++r + 1];
        c !== `
` && !(c === "\r" && t[r + 2] === `
`) && (n += r > a ? t.slice(a, r + 1) : s);
      } else n += s;
    }
    return (t[t.length - 1] !== '"' || t.length === 1) && e(t.length, "MISSING_CHAR", 'Missing closing "quote'), n;
  }
  function l1(t, e) {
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
  const c1 = {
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
  function u1(t, e, n, r) {
    const s = t.substr(e, n), c = s.length === n && /^[0-9a-fA-F]+$/.test(s) ? parseInt(s, 16) : NaN;
    try {
      return String.fromCodePoint(c);
    } catch {
      const u = t.substr(e - 2, n + 2);
      return r(e - 2, "BAD_DQ_ESCAPE", `Invalid escape sequence ${u}`), u;
    }
  }
  function ah(t, e, n, r) {
    const { value: s, type: a, comment: c, range: u } = e.type === "block-scalar" ? t1(t, e, r) : s1(e, t.options.strict, r), f = n ? t.directives.tagName(n.source, (v) => r(n, "TAG_RESOLVE_FAILED", v)) : null;
    let h;
    t.options.stringKeys && t.atKey ? h = t.schema[vr] : f ? h = d1(t.schema, s, f, n, r) : e.type === "scalar" ? h = f1(t, s, e, r) : h = t.schema[vr];
    let g;
    try {
      const v = h.resolve(s, (y) => r(n ?? e, "TAG_RESOLVE_FAILED", y), t.options);
      g = Gt(v) ? v : new tt(v);
    } catch (v) {
      const y = v instanceof Error ? v.message : String(v);
      r(n ?? e, "TAG_RESOLVE_FAILED", y), g = new tt(s);
    }
    return g.range = u, g.source = s, a && (g.type = a), f && (g.tag = f), h.format && (g.format = h.format), c && (g.comment = c), g;
  }
  function d1(t, e, n, r, s) {
    var _a2;
    if (n === "!") return t[vr];
    const a = [];
    for (const u of t.tags) if (!u.collection && u.tag === n) if (u.default && u.test) a.push(u);
    else return u;
    for (const u of a) if ((_a2 = u.test) == null ? void 0 : _a2.test(e)) return u;
    const c = t.knownTags[n];
    return c && !c.collection ? (t.tags.push(Object.assign({}, c, {
      default: false,
      test: void 0
    })), c) : (s(r, "TAG_RESOLVE_FAILED", `Unresolved tag: ${n}`, n !== "tag:yaml.org,2002:str"), t[vr]);
  }
  function f1({ atKey: t, directives: e, schema: n }, r, s, a) {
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
        const f = e.tagString(c.tag), h = e.tagString(u.tag), g = `Value may be parsed as either ${f} or ${h}`;
        a(s, "TAG_RESOLVE_FAILED", g, true);
      }
    }
    return c;
  }
  function h1(t, e, n) {
    if (e) {
      n ?? (n = e.length);
      for (let r = n - 1; r >= 0; --r) {
        let s = e[r];
        switch (s.type) {
          case "space":
          case "comment":
          case "newline":
            t -= s.source.length;
            continue;
        }
        for (s = e[++r]; (s == null ? void 0 : s.type) === "space"; ) t += s.source.length, s = e[++r];
        break;
      }
    }
    return t;
  }
  const p1 = {
    composeNode: lh,
    composeEmptyNode: Nc
  };
  function lh(t, e, n, r) {
    const s = t.atKey, { spaceBefore: a, comment: c, anchor: u, tag: f } = n;
    let h, g = true;
    switch (e.type) {
      case "alias":
        h = m1(t, e, r), (u || f) && r(e, "ALIAS_PROPS", "An alias node must not specify any properties");
        break;
      case "scalar":
      case "single-quoted-scalar":
      case "double-quoted-scalar":
      case "block-scalar":
        h = ah(t, e, f, r), u && (h.anchor = u.source.substring(1));
        break;
      case "block-map":
      case "block-seq":
      case "flow-collection":
        try {
          h = e1(p1, t, e, n, r), u && (h.anchor = u.source.substring(1));
        } catch (v) {
          const y = v instanceof Error ? v.message : String(v);
          r(e, "RESOURCE_EXHAUSTION", y);
        }
        break;
      default: {
        const v = e.type === "error" ? e.message : `Unsupported token (type: ${e.type})`;
        r(e, "UNEXPECTED_TOKEN", v), g = false;
      }
    }
    return h ?? (h = Nc(t, e.offset, void 0, null, n, r)), u && h.anchor === "" && r(u, "BAD_ALIAS", "Anchor cannot be an empty string"), s && t.options.stringKeys && (!Gt(h) || typeof h.value != "string" || h.tag && h.tag !== "tag:yaml.org,2002:str") && r(f ?? e, "NON_STRING_KEY", "With stringKeys, all keys must be strings"), a && (h.spaceBefore = true), c && (e.type === "scalar" && e.source === "" ? h.comment = c : h.commentBefore = c), t.options.keepSourceTokens && g && (h.srcToken = e), h;
  }
  function Nc(t, e, n, r, { spaceBefore: s, comment: a, anchor: c, tag: u, end: f }, h) {
    const g = {
      type: "scalar",
      offset: h1(e, n, r),
      indent: -1,
      source: ""
    }, v = ah(t, g, u, h);
    return c && (v.anchor = c.source.substring(1), v.anchor === "" && h(c, "BAD_ALIAS", "Anchor cannot be an empty string")), s && (v.spaceBefore = true), a && (v.comment = a, v.range[2] = f), v;
  }
  function m1({ options: t }, { offset: e, source: n, end: r }, s) {
    const a = new Tc(n.substring(1));
    a.source === "" && s(e, "BAD_ALIAS", "Alias cannot be an empty string"), a.source.endsWith(":") && s(e + n.length - 1, "BAD_ALIAS", "Alias ending in : is ambiguous", true);
    const c = e + n.length, u = Di(r, c, t.strict, s);
    return a.range = [
      e,
      c,
      u.offset
    ], u.comment && (a.comment = u.comment), a;
  }
  function g1(t, e, { offset: n, start: r, value: s, end: a }, c) {
    const u = Object.assign({
      _directives: e
    }, t), f = new Ni(void 0, u), h = {
      atKey: false,
      atRoot: true,
      directives: f.directives,
      options: f.options,
      schema: f.schema
    }, g = $s(r, {
      indicator: "doc-start",
      next: s ?? (a == null ? void 0 : a[0]),
      offset: n,
      onError: c,
      parentIndent: 0,
      startOnNewline: true
    });
    g.found && (f.directives.docStart = true, s && (s.type === "block-map" || s.type === "block-seq") && !g.hasNewline && c(g.end, "MISSING_CHAR", "Block collection cannot start on same line with directives-end marker")), f.contents = s ? lh(h, s, g, c) : Nc(h, g.end, r, null, g, c);
    const v = f.contents.range[2], y = Di(a, v, false, c);
    return y.comment && (f.comment = y.comment), f.range = [
      n,
      v,
      y.offset
    ], f;
  }
  function ei(t) {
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
  function od(t) {
    var _a2;
    let e = "", n = false, r = false;
    for (let s = 0; s < t.length; ++s) {
      const a = t[s];
      switch (a[0]) {
        case "#":
          e += (e === "" ? "" : r ? `

` : `
`) + (a.substring(1) || " "), n = true, r = false;
          break;
        case "%":
          ((_a2 = t[s + 1]) == null ? void 0 : _a2[0]) !== "#" && (s += 1), n = false;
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
  class v1 {
    constructor(e = {}) {
      this.doc = null, this.atDirectives = false, this.prelude = [], this.errors = [], this.warnings = [], this.onError = (n, r, s, a) => {
        const c = ei(n);
        a ? this.warnings.push(new K0(c, r, s)) : this.errors.push(new oi(c, r, s));
      }, this.directives = new Rn({
        version: e.version || "1.2"
      }), this.options = e;
    }
    decorate(e, n) {
      const { comment: r, afterEmptyLine: s } = od(this.prelude);
      if (r) {
        const a = e.contents;
        if (n) e.comment = e.comment ? `${e.comment}
${r}` : r;
        else if (s || e.directives.docStart || !a) e.commentBefore = r;
        else if (an(a) && !a.flow && a.items.length > 0) {
          let c = a.items[0];
          un(c) && (c = c.key);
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
        comment: od(this.prelude).comment,
        directives: this.directives,
        errors: this.errors,
        warnings: this.warnings
      };
    }
    *compose(e, n = false, r = -1) {
      for (const s of e) yield* this.next(s);
      yield* this.end(n, r);
    }
    *next(e) {
      switch (e.type) {
        case "directive":
          this.directives.add(e.source, (n, r, s) => {
            const a = ei(e);
            a[0] += n, this.onError(a, "BAD_DIRECTIVE", r, s);
          }), this.prelude.push(e.source), this.atDirectives = true;
          break;
        case "document": {
          const n = g1(this.options, this.directives, e, this.onError);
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
          const n = e.source ? `${e.message}: ${JSON.stringify(e.source)}` : e.message, r = new oi(ei(e), "UNEXPECTED_TOKEN", n);
          this.atDirectives || !this.doc ? this.errors.push(r) : this.doc.errors.push(r);
          break;
        }
        case "doc-end": {
          if (!this.doc) {
            const r = "Unexpected doc-end without preceding document";
            this.errors.push(new oi(ei(e), "UNEXPECTED_TOKEN", r));
            break;
          }
          this.doc.directives.docEnd = true;
          const n = Di(e.end, e.offset + e.source.length, this.doc.options.strict, this.onError);
          if (this.decorate(this.doc, true), n.comment) {
            const r = this.doc.comment;
            this.doc.comment = r ? `${r}
${n.comment}` : n.comment;
          }
          this.doc.range[2] = n.offset;
          break;
        }
        default:
          this.errors.push(new oi(ei(e), "UNEXPECTED_TOKEN", `Unsupported token ${e.type}`));
      }
    }
    *end(e = false, n = -1) {
      if (this.doc) this.decorate(this.doc, true), yield this.doc, this.doc = null;
      else if (e) {
        const r = Object.assign({
          _directives: this.directives
        }, this.options), s = new Ni(void 0, r);
        this.atDirectives && this.onError(n, "MISSING_CHAR", "Missing directives-end indicator line"), s.range = [
          0,
          n,
          n
        ], this.decorate(s, false), yield s;
      }
    }
  }
  const ch = "\uFEFF", uh = "", dh = "", Yl = "";
  function y1(t) {
    switch (t) {
      case ch:
        return "byte-order-mark";
      case uh:
        return "doc-mode";
      case dh:
        return "flow-error-end";
      case Yl:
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
  function or(t) {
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
  const ad = new Set("0123456789ABCDEFabcdef"), b1 = new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"), so = new Set(",[]{}"), w1 = new Set(` ,[]{}
\r	`), Ja = (t) => !t || w1.has(t);
  class _1 {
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
          const s = this.buffer[r + e + 1];
          if (s === `
` || !s && !this.atEnd) return e + r + 1;
        }
        return n === `
` || r >= this.indentNext || !n && !this.atEnd ? e + r : -1;
      }
      if (n === "-" || n === ".") {
        const r = this.buffer.substr(e, 3);
        if ((r === "---" || r === "...") && or(this.buffer[e + 3])) return -1;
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
      if (e[0] === ch && (yield* this.pushCount(1), e = e.substring(1)), e[0] === "%") {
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
        const s = (yield* this.pushCount(n)) + (yield* this.pushSpaces(true));
        return yield* this.pushCount(e.length - s), this.pushNewline(), "stream";
      }
      if (this.atLineEnd()) {
        const n = yield* this.pushSpaces(true);
        return yield* this.pushCount(e.length - n), yield* this.pushNewline(), "stream";
      }
      return yield uh, yield* this.parseLineStart();
    }
    *parseLineStart() {
      const e = this.charAt(0);
      if (!e && !this.atEnd) return this.setNext("line-start");
      if (e === "-" || e === ".") {
        if (!this.atEnd && !this.hasChars(4)) return this.setNext("line-start");
        const n = this.peek(3);
        if ((n === "---" || n === "...") && or(this.charAt(3))) return yield* this.pushCount(3), this.indentValue = 0, this.indentNext = 0, n === "---" ? "doc" : "stream";
      }
      return this.indentValue = yield* this.pushSpaces(false), this.indentNext > this.indentValue && !or(this.charAt(1)) && (this.indentNext = this.indentValue), yield* this.parseBlockStart();
    }
    *parseBlockStart() {
      const [e, n] = this.peek(2);
      if (!n && !this.atEnd) return this.setNext("block-start");
      if ((e === "-" || e === "?" || e === ":") && or(n)) {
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
          return yield* this.pushUntil(Ja), "doc";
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
      const s = this.getLine();
      if (s === null) return this.setNext("flow");
      if ((r !== -1 && r < this.indentNext && s[0] !== "#" || r === 0 && (s.startsWith("---") || s.startsWith("...")) && or(s[3])) && !(r === this.indentNext - 1 && this.flowLevel === 1 && (s[0] === "]" || s[0] === "}"))) return this.flowLevel = 0, yield dh, yield* this.parseLineStart();
      let a = 0;
      for (; s[a] === ","; ) a += yield* this.pushCount(1), a += yield* this.pushSpaces(true), this.flowKey = false;
      switch (a += yield* this.pushIndicators(), s[a]) {
        case void 0:
          return "flow";
        case "#":
          return yield* this.pushCount(s.length - a), "flow";
        case "{":
        case "[":
          return yield* this.pushCount(1), this.flowKey = false, this.flowLevel += 1, "flow";
        case "}":
        case "]":
          return yield* this.pushCount(1), this.flowKey = true, this.flowLevel -= 1, this.flowLevel ? "flow" : "doc";
        case "*":
          return yield* this.pushUntil(Ja), "flow";
        case '"':
        case "'":
          return this.flowKey = true, yield* this.parseQuotedScalar();
        case ":": {
          const c = this.charAt(1);
          if (this.flowKey || or(c) || c === ",") return this.flowKey = false, yield* this.pushCount(1), yield* this.pushSpaces(true), "flow";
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
      let s = r.indexOf(`
`, this.pos);
      if (s !== -1) {
        for (; s !== -1; ) {
          const a = this.continueScalar(s + 1);
          if (a === -1) break;
          s = r.indexOf(`
`, a);
        }
        s !== -1 && (n = s - (r[s - 1] === "\r" ? 2 : 1));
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
      return yield* this.pushUntil((n) => or(n) || n === "#");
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
      let s = e + 1;
      for (r = this.buffer[s]; r === " "; ) r = this.buffer[++s];
      if (r === "	") {
        for (; r === "	" || r === " " || r === "\r" || r === `
`; ) r = this.buffer[++s];
        e = s - 1;
      } else if (!this.blockScalarKeep) do {
        let a = e - 1, c = this.buffer[a];
        c === "\r" && (c = this.buffer[--a]);
        const u = a;
        for (; c === " "; ) c = this.buffer[--a];
        if (c === `
` && a >= this.pos && a + 1 + n > u) e = a;
        else break;
      } while (true);
      return yield Yl, yield* this.pushToIndex(e + 1, true), yield* this.parseLineStart();
    }
    *parsePlainScalar() {
      const e = this.flowLevel > 0;
      let n = this.pos - 1, r = this.pos - 1, s;
      for (; s = this.buffer[++r]; ) if (s === ":") {
        const a = this.buffer[r + 1];
        if (or(a) || e && so.has(a)) break;
        n = r;
      } else if (or(s)) {
        let a = this.buffer[r + 1];
        if (s === "\r" && (a === `
` ? (r += 1, s = `
`, a = this.buffer[r + 1]) : n = r), a === "#" || e && so.has(a)) break;
        if (s === `
`) {
          const c = this.continueScalar(r + 1);
          if (c === -1) break;
          r = Math.max(r, c - 2);
        }
      } else {
        if (e && so.has(s)) break;
        n = r;
      }
      return !s && !this.atEnd ? this.setNext("plain-scalar") : (yield Yl, yield* this.pushToIndex(n + 1, true), e ? "flow" : "doc");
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
          return (yield* this.pushUntil(Ja)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
        case "-":
        case "?":
        case ":": {
          const e = this.flowLevel > 0, n = this.charAt(1);
          if (or(n) || e && so.has(n)) return e ? this.flowKey && (this.flowKey = false) : this.indentNext = this.indentValue + 1, (yield* this.pushCount(1)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
        }
      }
      return 0;
    }
    *pushTag() {
      if (this.charAt(1) === "<") {
        let e = this.pos + 2, n = this.buffer[e];
        for (; !or(n) && n !== ">"; ) n = this.buffer[++e];
        return yield* this.pushToIndex(n === ">" ? e + 1 : e, false);
      } else {
        let e = this.pos + 1, n = this.buffer[e];
        for (; n; ) if (b1.has(n)) n = this.buffer[++e];
        else if (n === "%" && ad.has(this.buffer[e + 1]) && ad.has(this.buffer[e + 2])) n = this.buffer[e += 3];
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
      const s = n - this.pos;
      return s > 0 && (yield this.buffer.substr(this.pos, s), this.pos = n), s;
    }
    *pushUntil(e) {
      let n = this.pos, r = this.buffer[n];
      for (; !e(r); ) r = this.buffer[++n];
      return yield* this.pushToIndex(n, false);
    }
  }
  class k1 {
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
        const s = this.lineStarts[n - 1];
        return {
          line: n,
          col: e - s + 1
        };
      };
    }
  }
  function Dr(t, e) {
    for (let n = 0; n < t.length; ++n) if (t[n].type === e) return true;
    return false;
  }
  function ld(t) {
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
  function fh(t) {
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
  function io(t) {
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
  function _s(t) {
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
  function cd(t) {
    if (t.start.type === "flow-seq-start") for (const e of t.items) e.sep && !e.value && !Dr(e.start, "explicit-key-ind") && !Dr(e.sep, "map-value-ind") && (e.key && (e.value = e.key), delete e.key, fh(e.value) ? e.value.end ? Array.prototype.push.apply(e.value.end, e.sep) : e.value.end = e.sep : Array.prototype.push.apply(e.start, e.sep), delete e.sep);
  }
  class S1 {
    constructor(e) {
      this.atNewLine = true, this.atScalar = false, this.indent = 0, this.offset = 0, this.onKeyLine = false, this.stack = [], this.source = "", this.type = "", this.lexer = new _1(), this.onNewLine = e;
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
      const n = y1(e);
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
        switch (n.type === "block-scalar" ? n.indent = "indent" in r ? r.indent : 0 : n.type === "flow-collection" && r.type === "document" && (n.indent = 0), n.type === "flow-collection" && cd(n), r.type) {
          case "document":
            r.value = n;
            break;
          case "block-scalar":
            r.props.push(n);
            break;
          case "block-map": {
            const s = r.items[r.items.length - 1];
            if (s.value) {
              r.items.push({
                start: [],
                key: n,
                sep: []
              }), this.onKeyLine = true;
              return;
            } else if (s.sep) s.value = n;
            else {
              Object.assign(s, {
                key: n,
                sep: []
              }), this.onKeyLine = !s.explicitKey;
              return;
            }
            break;
          }
          case "block-seq": {
            const s = r.items[r.items.length - 1];
            s.value ? r.items.push({
              start: [],
              value: n
            }) : s.value = n;
            break;
          }
          case "flow-collection": {
            const s = r.items[r.items.length - 1];
            !s || s.value ? r.items.push({
              start: [],
              key: n,
              sep: []
            }) : s.sep ? s.value = n : Object.assign(s, {
              key: n,
              sep: []
            });
            return;
          }
          default:
            yield* this.pop(), yield* this.pop(n);
        }
        if ((r.type === "document" || r.type === "block-map" || r.type === "block-seq") && (n.type === "block-map" || n.type === "block-seq")) {
          const s = n.items[n.items.length - 1];
          s && !s.sep && !s.value && s.start.length > 0 && ld(s.start) === -1 && (n.indent === 0 || s.start.every((a) => a.type !== "comment" || a.indent < n.indent)) && (r.type === "document" ? r.end = s.start : r.items.push({
            start: s.start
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
          ld(e.start) !== -1 ? (yield* this.pop(), yield* this.step()) : e.start.push(this.sourceToken);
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
        const n = io(this.peek(2)), r = _s(n);
        let s;
        e.end ? (s = e.end, s.push(this.sourceToken), delete e.end) : s = [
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
              sep: s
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
      var _a2, _b2, _c2;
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
              const s = (_c2 = (_b2 = e.items[e.items.length - 2]) == null ? void 0 : _b2.value) == null ? void 0 : _c2.end;
              if (Array.isArray(s)) {
                Array.prototype.push.apply(s, n.start), s.push(this.sourceToken), e.items.pop();
                return;
              }
            }
            n.start.push(this.sourceToken);
          }
          return;
      }
      if (this.indent >= e.indent) {
        const r = !this.onKeyLine && this.indent === e.indent, s = r && (n.sep || n.explicitKey) && this.type !== "seq-item-ind";
        let a = [];
        if (s && n.sep && !n.value) {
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
          c.length >= 2 && (a = n.sep.splice(c[1]));
        }
        switch (this.type) {
          case "anchor":
          case "tag":
            s || n.value ? (a.push(this.sourceToken), e.items.push({
              start: a
            }), this.onKeyLine = true) : n.sep ? n.sep.push(this.sourceToken) : n.start.push(this.sourceToken);
            return;
          case "explicit-key-ind":
            !n.sep && !n.explicitKey ? (n.start.push(this.sourceToken), n.explicitKey = true) : s || n.value ? (a.push(this.sourceToken), e.items.push({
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
            else if (Dr(n.sep, "map-value-ind")) this.stack.push({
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
            else if (fh(n.key) && !Dr(n.sep, "newline")) {
              const c = _s(n.start), u = n.key, f = n.sep;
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
            } else a.length > 0 ? n.sep = n.sep.concat(a, this.sourceToken) : n.sep.push(this.sourceToken);
            else if (Dr(n.start, "newline")) Object.assign(n, {
              key: null,
              sep: [
                this.sourceToken
              ]
            });
            else {
              const c = _s(n.start);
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
            else n.sep ? n.value || s ? e.items.push({
              start: a,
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
            s || n.value ? (e.items.push({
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
      var _a2, _b2, _c2;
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
              const s = (_c2 = (_b2 = e.items[e.items.length - 2]) == null ? void 0 : _b2.value) == null ? void 0 : _c2.end;
              if (Array.isArray(s)) {
                Array.prototype.push.apply(s, n.start), s.push(this.sourceToken), e.items.pop();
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
            const s = this.flowScalar(this.type);
            !n || n.value ? e.items.push({
              start: [],
              key: s,
              sep: []
            }) : n.sep ? this.stack.push(s) : Object.assign(n, {
              key: s,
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
          const s = io(r), a = _s(s);
          cd(e);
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
          const n = io(e), r = _s(n);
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
          const n = io(e), r = _s(n);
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
  function T1(t) {
    const e = t.prettyErrors !== false;
    return {
      lineCounter: t.lineCounter || e && new k1() || null,
      prettyErrors: e
    };
  }
  function x1(t, e = {}) {
    const { lineCounter: n, prettyErrors: r } = T1(e), s = new S1(n == null ? void 0 : n.addNewLine), a = new v1(e);
    let c = null;
    for (const u of a.compose(s.parse(t), true, t.length)) if (!c) c = u;
    else if (c.options.logLevel !== "silent") {
      c.errors.push(new oi(u.range.slice(0, 2), "MULTIPLE_DOCS", "Source contains multiple documents; please use YAML.parseAllDocuments()"));
      break;
    }
    return r && n && (c.errors.forEach(sd(t, n)), c.warnings.forEach(sd(t, n))), c;
  }
  function Is(t, e, n) {
    let r;
    const s = x1(t, n);
    if (!s) return null;
    if (s.warnings.forEach((a) => Uf(s.options.logLevel, a)), s.errors.length > 0) {
      if (s.options.logLevel !== "silent") throw s.errors[0];
      s.errors = [];
    }
    return s.toJS(Object.assign({
      reviver: r
    }, n));
  }
  function jl(t, e, n) {
    let r = null;
    if (typeof e == "function" || Array.isArray(e) ? r = e : n === void 0 && e && (n = e), typeof n == "string" && (n = n.length), typeof n == "number") {
      const s = Math.round(n);
      n = s < 1 ? void 0 : s > 8 ? {
        indent: 8
      } : {
        indent: s
      };
    }
    if (t === void 0) {
      const { keepUndefined: s } = n ?? e ?? {};
      if (!s) return;
    }
    return Li(t) && !r ? t.toString(n) : new Ni(t, r, n).toString(n);
  }
  const E1 = (() => {
    const t = new Uint32Array(256);
    for (let e = 0; e < 256; e++) {
      let n = e;
      for (let r = 0; r < 8; r++) n = n & 1 ? 3988292384 ^ n >>> 1 : n >>> 1;
      t[e] = n >>> 0;
    }
    return t;
  })();
  function A1(t) {
    let e = 4294967295;
    for (let n = 0; n < t.length; n++) e = E1[(e ^ t[n]) & 255] ^ e >>> 8;
    return (e ^ 4294967295) >>> 0;
  }
  function P1(t) {
    const e = t.getHours() << 11 | t.getMinutes() << 5 | Math.floor(t.getSeconds() / 2), n = Math.max(1980, t.getFullYear()) - 1980 << 9 | t.getMonth() + 1 << 5 | t.getDate();
    return [
      e,
      n
    ];
  }
  function M1(t, e = /* @__PURE__ */ new Date()) {
    const n = new TextEncoder(), [r, s] = P1(e), a = [], c = [];
    let u = 0;
    for (const [_, x] of t) {
      const m = n.encode(_), T = A1(x), L = new Uint8Array(30 + m.length), k = new DataView(L.buffer);
      k.setUint32(0, 67324752, true), k.setUint16(4, 20, true), k.setUint16(6, 2048, true), k.setUint16(8, 0, true), k.setUint16(10, r, true), k.setUint16(12, s, true), k.setUint32(14, T, true), k.setUint32(18, x.length, true), k.setUint32(22, x.length, true), k.setUint16(26, m.length, true), L.set(m, 30);
      const D = new Uint8Array(46 + m.length), M = new DataView(D.buffer);
      M.setUint32(0, 33639248, true), M.setUint16(4, 20, true), M.setUint16(6, 20, true), M.setUint16(8, 2048, true), M.setUint16(10, 0, true), M.setUint16(12, r, true), M.setUint16(14, s, true), M.setUint32(16, T, true), M.setUint32(20, x.length, true), M.setUint32(24, x.length, true), M.setUint16(28, m.length, true), M.setUint32(42, u, true), D.set(m, 46), a.push(L, x), c.push(D), u += L.length + x.length;
    }
    const f = c.reduce((_, x) => _ + x.length, 0), h = new Uint8Array(22), g = new DataView(h.buffer);
    g.setUint32(0, 101010256, true), g.setUint16(8, t.length, true), g.setUint16(10, t.length, true), g.setUint32(12, f, true), g.setUint32(16, u, true);
    const v = new Uint8Array(u + f + h.length);
    let y = 0;
    for (const _ of [
      ...a,
      ...c,
      h
    ]) v.set(_, y), y += _.length;
    return v;
  }
  const hh = (t) => t.length > 4 && t[0] === 80 && t[1] === 75 && t[2] === 3 && t[3] === 4;
  async function C1(t) {
    const e = new Blob([
      t
    ]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
    return new Uint8Array(await new Response(e).arrayBuffer());
  }
  async function R1(t) {
    const e = new DataView(t.buffer, t.byteOffset, t.byteLength);
    let n = -1;
    for (let u = t.length - 22; u >= Math.max(0, t.length - 22 - 65535); u--) if (e.getUint32(u, true) === 101010256) {
      n = u;
      break;
    }
    if (n < 0) throw new Error("not a zip file");
    const r = e.getUint16(n + 10, true);
    let s = e.getUint32(n + 16, true);
    const a = new TextDecoder(), c = /* @__PURE__ */ new Map();
    for (let u = 0; u < r && e.getUint32(s, true) === 33639248; u++) {
      const f = e.getUint16(s + 10, true), h = e.getUint32(s + 20, true), g = e.getUint16(s + 28, true), v = e.getUint16(s + 30, true), y = e.getUint16(s + 32, true), _ = e.getUint32(s + 42, true), x = a.decode(t.subarray(s + 46, s + 46 + g)), m = _ + 30 + e.getUint16(_ + 26, true) + e.getUint16(_ + 28, true), T = t.subarray(m, m + h);
      x.endsWith("/") || (f === 0 ? c.set(x, T.slice()) : f === 8 && c.set(x, await C1(T))), s += 46 + g + v + y;
    }
    return c;
  }
  const ph = "MICROPOLIS-GAME.yml", mh = "city.cty", gh = "city.mop", vh = 27120, L1 = `# MICROPOLIS-GAME.yml: a Micropolis game, saved with everything about how it was being played.
# It is an instance of the micropolis-game skill (skills/micropolis-game in MicropolisCore): the
# city is city.cty, the standard SimCity file any SimCity plays; city.mop adds each tile's tile
# set. Recorded play, snapshots and the journal go in the folders this file names.
`, I1 = (t) => L1 + jl(t, {
    lineWidth: 100
  });
  function O1(t, e, n = []) {
    const r = new TextEncoder();
    return [
      [
        ph,
        r.encode(I1(t))
      ],
      [
        mh,
        e.slice(0, vh)
      ],
      [
        gh,
        e
      ],
      ...n
    ];
  }
  const Qa = (t, e, n = []) => M1(O1(t, e, n));
  async function Za(t) {
    var _a2, _b2;
    if (!hh(t)) return {
      game: null,
      city: t,
      files: /* @__PURE__ */ new Map()
    };
    const e = await R1(t), n = e.get(ph), r = n ? Is(new TextDecoder().decode(n)) : null, s = e.get(((_a2 = r == null ? void 0 : r.city) == null ? void 0 : _a2.tiles) ?? gh) ?? e.get(((_b2 = r == null ? void 0 : r.city) == null ? void 0 : _b2.file) ?? mh) ?? null;
    return {
      game: r,
      city: s,
      files: e
    };
  }
  const el = (t) => `${t.trim().replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "city"}.micropolis.zip`, bo = [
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
  ], ia = (t) => bo.find((e) => e.id === t) ?? null;
  function F1(t, e) {
    const n = e.width * e.height, r = new Float32Array(n);
    let s = typeof t.range == "number" ? t.range : 0;
    if (t.range === "max") {
      for (let a = 0; a < n; a++) s = Math.max(s, Math.abs(e.data[a]));
      s = Math.max(s, t.floor ?? 1);
    }
    for (let a = 0; a < n; a++) {
      const c = e.data[a] / s;
      r[a] = t.signed ? Math.max(-1, Math.min(1, c)) : Math.max(0, Math.min(1, c));
    }
    return r;
  }
  const N1 = 0.5;
  function ud(t) {
    const e = parseInt(t.slice(1), 16), n = e >> 16 & 255, r = e >> 8 & 255, s = e & 255;
    return (255 << 24 | s << 16 | r << 8 | n) >>> 0;
  }
  const Gl = "micropolis-map-overlay";
  function D1() {
    var _a2, _b2;
    try {
      return ((_b2 = ia((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Gl))) == null ? void 0 : _b2.id) ?? "";
    } catch {
      return "";
    }
  }
  const ar = Lt({
    id: D1()
  });
  function ai(t) {
    var _a2;
    ar.id = ((_a2 = ia(t)) == null ? void 0 : _a2.id) ?? "";
    try {
      ar.id ? localStorage.setItem(Gl, ar.id) : localStorage.removeItem(Gl);
    } catch {
    }
  }
  const U1 = "Micropolis City - Don Hopkins' Web Edition";
  function Xl(t, e = crypto.randomUUID(), n) {
    var _a2;
    const r = ee, s = (_a2 = r.simulator) == null ? void 0 : _a2.micropolis, a = r.mapCamera, c = {
      ...a ? {
        view: {
          panX: tl(a.panX),
          panY: tl(a.panY),
          zoom: tl(a.zoom, 4)
        }
      } : {},
      tool: Rt.activeToolId,
      speed: r.speedId,
      paused: r.simPaused,
      tile_set: r.tileSet,
      overlay: ar.id || void 0,
      panels: JSON.parse(aw()),
      tool_palette: {
        shown: tn.shown,
        width: tn.width
      }
    }, u = r.messageLog.slice(-500).map((f) => ({
      year: f.year,
      month: f.month,
      index: f.index,
      text: Ns(f.index),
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
      saved_by: U1,
      city: {
        file: "city.cty",
        tiles: "city.mop",
        year: r.cityYear,
        month: r.cityMonth,
        population: Number((s == null ? void 0 : s.cityPop) ?? r.cityPop),
        funds: Number((s == null ? void 0 : s.totalFunds) ?? r.totalFunds),
        score: Number((s == null ? void 0 : s.cityScore) ?? r.cityScore),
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
  const tl = (t, e = 2) => Math.round(t * 10 ** e) / 10 ** e;
  function yh(t) {
    const e = t.ui ?? {}, n = ee.simulator;
    if (e.panels) try {
      lw(JSON.stringify(e.panels));
    } catch {
    }
    e.tool_palette && (e.tool_palette.shown !== tn.shown && ho(), Ss(e.tool_palette.width ?? null)), typeof e.tile_set == "number" && n && (n.setTileSet(e.tile_set), tc(e.tile_set)), e.overlay !== void 0 && ai(e.overlay ?? ""), e.tool && Rt.setActiveTool(e.tool), e.speed && Ws(e.speed).id === e.speed && qt.dispatch(`sim.speed.${e.speed}`, {
      source: "panel"
    }), typeof e.paused == "boolean" && n && n.setPaused(e.paused), e.view && ee.setMapCamera(e.view);
  }
  var $1 = ae('<li class="svelte-1m9rd6u"><button type="button" role="option" title="Click to see it; double-click to load it"><span class="city-name svelte-1m9rd6u"> </span> <span class="facts svelte-1m9rd6u"> </span></button></li>'), B1 = ae("<dt>Score</dt><dd> </dd>", 1), W1 = ae("<dt>Level</dt><dd> </dd>", 1), z1 = ae("<dt>Speed</dt><dd> </dd>", 1), H1 = ae("<dt>Tile set</dt><dd> </dd>", 1), q1 = ae("<dt>Overlay</dt><dd> </dd>", 1), V1 = ae("<dt>Messages</dt><dd> </dd>", 1), Y1 = ae("<!> <!> <!> <!> <!> <!>", 1), j1 = ae('<div class="detail svelte-1m9rd6u"><dl class="rows"><dt>Saved</dt> <dd> </dd> <!></dl> <div class="buttons svelte-1m9rd6u"><button type="button" class="primary svelte-1m9rd6u">Load</button> <button type="button" class="svelte-1m9rd6u">Overwrite</button> <button type="button" class="svelte-1m9rd6u">Download</button> <button type="button" class="danger svelte-1m9rd6u">Delete</button></div></div>'), G1 = ae('<ul class="saved svelte-1m9rd6u" role="listbox" aria-label="Saved games"></ul> <!>', 1), X1 = ae('<p class="none">No games saved yet.</p>'), K1 = ae("<option> </option>"), J1 = ae("<option> </option>"), Q1 = ae('<option>Load scenario or city\u2026</option><optgroup label="Scenarios"></optgroup><hr/><optgroup label="Cities"></optgroup>', 1), Z1 = ae('<p class="note svelte-1m9rd6u" role="status"> </p>'), e_ = ae('<div data-panel-body="city"><section class="group"><h3 class="group-title">This city</h3> <div class="indent stack svelte-1m9rd6u"><label class="name-row svelte-1m9rd6u"><span>Name:</span> <input type="text" class="svelte-1m9rd6u"/></label> <div class="buttons svelte-1m9rd6u"><button type="button" class="primary svelte-1m9rd6u" title="Save the game in this browser, as a new saved game">Save in browser</button> <button type="button" title="The city as a standard .cty file, which any SimCity plays" class="svelte-1m9rd6u">Download City</button> <button type="button" title="The whole game as a zip: the city, the panels, the view and the rest, as you have it now" class="svelte-1m9rd6u">Download Game</button> <button type="button" class="svelte-1m9rd6u">Open file\u2026</button></div> <input type="file" accept=".cty,.mop,.zip,application/zip,application/octet-stream" hidden=""/></div></section> <section class="group"><h3 class="group-title">Saved in this browser</h3> <!></section> <section class="group"><h3 class="group-title">Start over</h3> <div class="indent stack svelte-1m9rd6u"><select aria-label="Load scenario or city" class="svelte-1m9rd6u"><!></select> <button type="button" class="svelte-1m9rd6u">New random city</button></div></section> <!></div>');
  function t_(t, e) {
    _t(e, true);
    let n = K(Lt([])), r = K(""), s = K(null), a = K(null), c = K("");
    const u = () => ee.attachedSimulator, f = ye(() => {
      var _a2;
      return (((_a2 = u()) == null ? void 0 : _a2.cityFileNames) ?? []).map((J) => {
        const fe = J.split("/").pop().replace(/\.cty$/, ""), j = fe.startsWith("scenario_"), qe = fe.replace(/^scenario_/, "").replace(/_/g, " ").replace(/\b\w/g, (Ue) => Ue.toUpperCase());
        return {
          path: J,
          name: qe,
          scenario: j
        };
      }).sort((J, fe) => Number(fe.scenario) - Number(J.scenario) || J.name.localeCompare(fe.name));
    }), h = ye(() => o(f).filter((J) => J.scenario)), g = ye(() => o(f).filter((J) => !J.scenario));
    async function v() {
      try {
        C(n, await h0(), true);
      } catch {
        C(s, "This browser will not keep cities.");
      }
    }
    Hr(() => {
      v(), C(r, ee.cityName || "", true);
    });
    function y(J, fe) {
      const j = u();
      j && (fe && j.micropolis && j.micropolis.setCityName(fe), j.syncMapViews(), j.render(), ee.syncFromEngine(), ee.poke.bumpMap(), C(r, ee.cityName || o(r), true), C(s, `Loaded ${J}.`));
    }
    let _ = null;
    const x = () => o(r).trim() || ee.cityName || "My City";
    function m() {
      const J = x(), fe = Xl(J, _ == null ? void 0 : _.id, _);
      return _ = fe, fe;
    }
    function T(J, fe) {
      const j = new Set(o(n).filter((ze) => ze.id !== fe).map((ze) => ze.name.toLowerCase()));
      if (!j.has(J.toLowerCase())) return J;
      const qe = J.replace(/\s+\d+$/, "");
      let Ue = 2;
      for (; j.has(`${qe} ${Ue}`.toLowerCase()); ) Ue++;
      return `${qe} ${Ue}`;
    }
    async function L(J) {
      const fe = u();
      if (!(fe == null ? void 0 : fe.micropolis) || !fe.micropolisengine) return;
      const j = fe.micropolis, qe = J ? J.name : T(x()), Ue = {
        ...m(),
        name: qe
      }, ze = await p0({
        ...J ? {
          id: J.id
        } : {},
        name: qe,
        year: ee.cityYear,
        month: ee.cityMonth,
        population: Number(j.cityPop),
        funds: Number(j.totalFunds),
        bytes: Qa(Ue, mo(fe.micropolisengine, j))
      });
      C(s, J ? `Saved over ${qe}.` : `Saved ${qe} in this browser.`, true), await v(), await N(ze.id);
    }
    const k = () => L();
    let D = K(null), M = K(null);
    const I = ye(() => o(n).find((J) => J.id === o(D)) ?? null);
    async function N(J) {
      C(D, J, true), C(M, null);
      const fe = await Va(J);
      !fe || o(D) !== J || C(M, fe.game ? Is(fe.game) : (await Za(fe.bytes)).game, true);
    }
    async function B() {
      var _a2;
      if (!o(D)) return;
      const J = (_a2 = o(I)) == null ? void 0 : _a2.name;
      await m0(o(D)), C(D, null), C(M, null), await v(), C(s, `Deleted ${J}.`);
    }
    async function z(J) {
      const fe = u(), j = await Va(J);
      if (!(fe == null ? void 0 : fe.micropolis) || !fe.micropolisengine || !j) return;
      const qe = await Za(j.bytes), Ue = qe.game ?? (j.game ? Is(j.game) : null);
      if (!qe.city || !Bl(fe.micropolisengine, fe.micropolis, qe.city)) {
        C(s, `Could not load ${j.name}.`);
        return;
      }
      y(j.name, j.name), pe(Ue);
    }
    function pe(J) {
      _ = J, J && yh(J);
    }
    async function be(J) {
      const fe = await Va(J);
      fe && (hh(fe.bytes) ? eo(fe.bytes, el(fe.name)) : eo(Qa(fe.game ? Is(fe.game) : Xl(fe.name), fe.bytes), el(fe.name)));
    }
    function ke() {
      const J = u();
      !(J == null ? void 0 : J.micropolis) || !J.micropolisengine || eo(mo(J.micropolisengine, J.micropolis).slice(0, vh), g0(x()));
    }
    function te() {
      const J = u();
      !(J == null ? void 0 : J.micropolis) || !J.micropolisengine || eo(Qa(m(), mo(J.micropolisengine, J.micropolis)), el(x()));
    }
    async function me(J) {
      var _a2;
      const fe = u();
      if (!J || !(fe == null ? void 0 : fe.micropolis) || !fe.micropolisengine) return;
      let j;
      try {
        j = await Za(new Uint8Array(await J.arrayBuffer()));
      } catch {
        C(s, `${J.name} is not a city or a game.`);
        return;
      }
      const qe = ((_a2 = j.game) == null ? void 0 : _a2.name) ?? J.name.replace(/(\.micropolis)?\.(zip|cty|mop)$/i, "").replace(/[_-]+/g, " ");
      if (!j.city || !Bl(fe.micropolisengine, fe.micropolis, j.city)) {
        C(s, `${J.name} is not a city or a game.`);
        return;
      }
      y(J.name, qe), pe(j.game);
    }
    function ie(J) {
      const fe = u();
      if (!(fe == null ? void 0 : fe.micropolis) || !J) return;
      const j = o(f).find((Ue) => Ue.path === J), qe = j ? j.scenario ? `the ${j.name} scenario` : j.name : J;
      _ = null, fe.micropolis.loadCity(J) ? y(qe, j == null ? void 0 : j.name) : C(s, `Could not load ${J}.`), C(c, "");
    }
    async function Z() {
      _ = null, await qt.dispatch("city.generate-random", {
        source: "panel"
      }), y("a new random city");
    }
    var _e2 = e_(), G = P(_e2), ce = A(P(G), 2), Se = P(ce), Ce = A(P(Se), 2);
    Vt(Ce), S(Se);
    var we = A(Se, 2), q = P(we), re = A(q, 2), Te = A(re, 2), Ee = A(Te, 2);
    S(we);
    var le = A(we, 2);
    ln(le, (J) => C(a, J), () => o(a)), S(ce), S(G);
    var Ne = A(G, 2), Ve = A(P(Ne), 2);
    {
      var Ye = (J) => {
        var fe = G1(), j = gt(fe);
        lt(j, 21, () => o(n), (ze) => ze.id, (ze, Je) => {
          var Ze = $1(), X = P(Ze);
          let Ae;
          var He = P(X), je = P(He, true);
          S(He);
          var ct = A(He, 2), wt = P(ct);
          S(ct), S(X), S(Ze), ve((Re, $e, ut) => {
            Ae = et(X, 1, "open svelte-1m9rd6u", null, Ae, {
              selected: o(D) === o(Je).id
            }), he(X, "aria-selected", o(D) === o(Je).id), oe(je, o(Je).name), oe(wt, `${Re ?? ""} \xB7 pop. ${$e ?? ""} \xB7 ${ut ?? ""}`);
          }, [
            () => _c(o(Je).month, o(Je).year),
            () => mi(o(Je).population),
            () => Nr(o(Je).funds)
          ]), se("click", X, () => N(o(Je).id)), se("dblclick", X, () => z(o(Je).id)), V(ze, Ze);
        }), S(j);
        var qe = A(j, 2);
        {
          var Ue = (ze) => {
            var Je = j1(), Ze = P(Je), X = A(P(Ze), 2), Ae = P(X, true);
            S(X);
            var He = A(X, 2);
            {
              var je = (Jt) => {
                const yt = ye(() => o(M));
                var sn = Y1(), It = gt(sn);
                {
                  var Xt = (nt) => {
                    var Fe = B1(), Ot = A(gt(Fe)), vn = P(Ot, true);
                    S(Ot), ve((en) => oe(vn, en), [
                      () => mi(o(yt).city.score)
                    ]), V(nt, Fe);
                  };
                  Le(It, (nt) => {
                    o(yt).city.score !== void 0 && nt(Xt);
                  });
                }
                var it = A(It, 2);
                {
                  var dn = (nt) => {
                    var Fe = W1(), Ot = A(gt(Fe)), vn = P(Ot, true);
                    S(Ot), ve((en) => oe(vn, en), [
                      () => {
                        var _a2;
                        return ((_a2 = Io.find((en) => en.value === o(yt).city.level)) == null ? void 0 : _a2.label) ?? o(yt).city.level;
                      }
                    ]), V(nt, Fe);
                  };
                  Le(it, (nt) => {
                    o(yt).city.level !== void 0 && nt(dn);
                  });
                }
                var mn = A(it, 2);
                {
                  var fn = (nt) => {
                    var Fe = z1(), Ot = A(gt(Fe)), vn = P(Ot);
                    S(Ot), ve((en) => oe(vn, `${en ?? ""}${o(yt).ui.paused ? ", paused" : ""}`), [
                      () => Ws(o(yt).ui.speed).label
                    ]), V(nt, Fe);
                  };
                  Le(mn, (nt) => {
                    var _a2;
                    ((_a2 = o(yt).ui) == null ? void 0 : _a2.speed) && nt(fn);
                  });
                }
                var ot = A(mn, 2);
                {
                  var Wt = (nt) => {
                    var Fe = H1(), Ot = A(gt(Fe)), vn = P(Ot, true);
                    S(Ot), ve(() => {
                      var _a2;
                      return oe(vn, ((_a2 = lr[o(yt).ui.tile_set]) == null ? void 0 : _a2.label) ?? o(yt).ui.tile_set);
                    }), V(nt, Fe);
                  };
                  Le(ot, (nt) => {
                    var _a2;
                    ((_a2 = o(yt).ui) == null ? void 0 : _a2.tile_set) !== void 0 && nt(Wt);
                  });
                }
                var wn = A(ot, 2);
                {
                  var on = (nt) => {
                    var Fe = q1(), Ot = A(gt(Fe)), vn = P(Ot, true);
                    S(Ot), ve((en) => oe(vn, en), [
                      () => {
                        var _a2;
                        return ((_a2 = ia(o(yt).ui.overlay)) == null ? void 0 : _a2.label) ?? o(yt).ui.overlay;
                      }
                    ]), V(nt, Fe);
                  };
                  Le(wn, (nt) => {
                    var _a2;
                    ((_a2 = o(yt).ui) == null ? void 0 : _a2.overlay) && nt(on);
                  });
                }
                var Wn = A(wn, 2);
                {
                  var gn = (nt) => {
                    var Fe = V1(), Ot = A(gt(Fe)), vn = P(Ot, true);
                    S(Ot), ve((en) => oe(vn, en), [
                      () => mi(o(yt).messages.length)
                    ]), V(nt, Fe);
                  };
                  Le(Wn, (nt) => {
                    var _a2;
                    ((_a2 = o(yt).messages) == null ? void 0 : _a2.length) && nt(gn);
                  });
                }
                V(Jt, sn);
              };
              Le(He, (Jt) => {
                o(M) && Jt(je);
              });
            }
            S(Ze);
            var ct = A(Ze, 2), wt = P(ct), Re = A(wt, 2), $e = A(Re, 2), ut = A($e, 2);
            S(ct), S(Je), ve((Jt) => {
              oe(Ae, Jt), he(Re, "title", `Save the game as it is now over ${o(I).name ?? ""}`);
            }, [
              () => new Date(o(I).savedAt).toLocaleString()
            ]), se("click", wt, () => z(o(I).id)), se("click", Re, () => L(o(I))), se("click", $e, () => be(o(I).id)), se("click", ut, B), V(ze, Je);
          };
          Le(qe, (ze) => {
            o(I) && ze(Ue);
          });
        }
        V(J, fe);
      }, Q = (J) => {
        var fe = X1();
        V(J, fe);
      };
      Le(Ve, (J) => {
        o(n).length ? J(Ye) : J(Q, -1);
      });
    }
    S(Ne);
    var U = A(Ne, 2), ne = A(P(U), 2), Y = P(ne);
    Am(Y, () => {
      var J = P(Y), fe = Q1(), j = gt(fe);
      j.value = j.__value = "";
      var qe = A(j);
      lt(qe, 21, () => o(h), (ze) => ze.path, (ze, Je) => {
        var Ze = K1(), X = P(Ze, true);
        S(Ze);
        var Ae = {};
        ve(() => {
          oe(X, o(Je).name), Ae !== (Ae = o(Je).path) && (Ze.value = (Ze.__value = o(Je).path) ?? "");
        }), V(ze, Ze);
      }), S(qe);
      var Ue = A(qe, 2);
      lt(Ue, 21, () => o(g), (ze) => ze.path, (ze, Je) => {
        var Ze = J1(), X = P(Ze, true);
        S(Ze);
        var Ae = {};
        ve(() => {
          oe(X, o(Je).name), Ae !== (Ae = o(Je).path) && (Ze.value = (Ze.__value = o(Je).path) ?? "");
        }), V(ze, Ze);
      }), S(Ue), V(J, fe);
    });
    var Oe = A(Y, 2);
    S(ne), S(U);
    var Ie = A(U, 2);
    {
      var dt = (J) => {
        var fe = Z1(), j = P(fe, true);
        S(fe), ve(() => oe(j, o(s))), V(J, fe);
      };
      Le(Ie, (J) => {
        o(s) && J(dt);
      });
    }
    S(_e2), ve(() => he(Ce, "placeholder", ee.cityName || "My City")), Pm(Ce, () => o(r), (J) => C(r, J)), se("click", q, k), se("click", re, ke), se("click", Te, te), se("click", Ee, () => {
      var _a2;
      return (_a2 = o(a)) == null ? void 0 : _a2.click();
    }), se("change", le, (J) => {
      var _a2;
      return me((_a2 = J.currentTarget.files) == null ? void 0 : _a2[0]);
    }), se("change", Y, () => ie(o(c))), xm(Y, () => o(c), (J) => C(c, J)), se("click", Oe, Z), V(t, _e2), kt();
  }
  rn([
    "click",
    "change",
    "dblclick"
  ]);
  const Os = {
    helicopter: 2,
    monster: 5,
    tornado: 6
  }, n_ = {
    21: Os.monster,
    22: Os.tornado,
    41: Os.helicopter
  }, r_ = (t) => n_[t.index] ?? null, bh = (t) => t.important || Nm.has(t.index), s_ = (t) => Pd.has(t.index), ti = () => ee.messageLog.filter(bh), Ir = Lt({
    at: null
  }), Jn = {
    get list() {
      return ti();
    },
    get index() {
      const t = ti().length;
      return Ir.at === null ? t - 1 : Math.min(Ir.at, t - 1);
    },
    get current() {
      return ti()[this.index] ?? null;
    },
    get following() {
      return Ir.at === null;
    },
    previous() {
      const t = this.index;
      t > 0 && (Ir.at = t - 1);
    },
    next() {
      const t = this.index, e = ti().length;
      Ir.at = t + 1 >= e - 1 ? null : t + 1;
    },
    newest() {
      Ir.at = null;
    },
    hold(t) {
      t >= 0 && (Ir.at = t);
    },
    show(t) {
      const e = ti();
      for (let n = e.length - 1; n >= 0; n--) if (e[n].index === t) return Ir.at = n === e.length - 1 ? null : n, true;
      return false;
    }
  };
  var i_ = ae('<button type="button" class="svelte-1dqtq2z"> </button>'), o_ = ae('<div data-panel-body="disasters"><section class="group"><h3 class="group-title">Do not click!</h3> <div class="indent buttons svelte-1dqtq2z"></div></section> <label class="check svelte-1dqtq2z"><input type="checkbox"/> Disasters also happen on their own</label></div>');
  function a_(t, e) {
    _t(e, true);
    const n = ye(() => {
      var _a2;
      ee.optionsRevision;
      const v = (_a2 = ee.attachedSimulator) == null ? void 0 : _a2.micropolis;
      return v ? Jd.disasters.get(v) : false;
    }), r = {
      monster: 21,
      tornado: 22
    };
    async function s(v) {
      var _a2;
      const y = await qt.dispatch(`disaster.${v}`, {
        source: "panel"
      });
      if (y.handled !== false) {
        const _ = ee.messageX, x = ee.messageY;
        _ >= 0 && x >= 0 && ee.panMapTo(_, x, true), Ds("notice");
        return;
      }
      if ((_a2 = y.data) == null ? void 0 : _a2.busy) {
        dv(), r[v] !== void 0 && Jn.show(r[v]) && Ds("notice"), Rt.setLastToolFeedback(y.message ?? null);
        return;
      }
      y.message && (Yd(), Rt.setLastToolFeedback(y.message));
    }
    async function a(v) {
      await qt.dispatch("options.set", {
        source: "panel",
        args: {
          option: "disasters",
          on: v
        }
      }), ee.bumpOptions();
    }
    var c = o_(), u = P(c), f = A(P(u), 2);
    lt(f, 21, () => Pl, (v) => v.id, (v, y) => {
      var _ = i_(), x = P(_, true);
      S(_), ve(() => oe(x, o(y).label)), se("click", _, () => s(o(y).id)), V(v, _);
    }), S(f), S(u);
    var h = A(u, 2), g = P(h);
    Vt(g), nn(), S(h), S(c), ve(() => Un(g, o(n))), se("change", g, (v) => a(v.currentTarget.checked)), V(t, c), kt();
  }
  rn([
    "click",
    "change"
  ]);
  const l_ = [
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
  function c_() {
    try {
      for (const t of l_) localStorage.removeItem(t);
    } catch {
    }
    location.reload();
  }
  function u_(t) {
    for (const e of Si) e.set(t, e.normal);
  }
  var d_ = ae('<label class="check svelte-1kbrrw1"><input type="checkbox"/> <span> </span></label>'), f_ = ae("<option> </option>"), h_ = ae('<label class="check svelte-1kbrrw1"><input type="radio" name="game-level"/> </label>'), p_ = ae('<a target="_blank" rel="noopener" class="svelte-1kbrrw1"> </a>'), m_ = ae('<div data-panel-body="options"><section class="group"><h3 class="group-title">Options</h3> <div class="indent list svelte-1kbrrw1"></div></section> <section class="group"><h3 class="group-title">Tile set</h3> <div class="indent"><select aria-label="Tile set" class="svelte-1kbrrw1"></select></div></section> <section class="group"><h3 class="group-title">Game level</h3> <div class="indent levels svelte-1kbrrw1" role="radiogroup" aria-label="Game level"></div></section> <section class="group"><h3 class="group-title">Map drawing</h3> <div class="indent"><p class="renderer-now svelte-1kbrrw1"><!></p> <p class="renderer-try svelte-1kbrrw1">Try another in a new tab; this city stays here.</p> <div class="renderer-links svelte-1kbrrw1"><a target="_blank" rel="noopener" title="WebGPU, else WebGL 2, else Canvas 2D" class="svelte-1kbrrw1">Best</a> <!></div></div></section> <section class="group"><h3 class="group-title">Start fresh</h3> <div class="indent resets svelte-1kbrrw1"><button type="button" title="The options above to their starting values, and the tile set to Classic; the level stays">Reset Options</button> <button type="button" title="Panels, tool palette, overlay, sound and voice as a new player finds them; saved games are kept. Adding ?reset to the address does the same.">Reset Interface</button></div></section></div>');
  function g_(t, e) {
    _t(e, true);
    function n(ie) {
      const Z = new URL(location.href);
      return ie ? Z.searchParams.set("renderer", Au[ie]) : Z.searchParams.delete("renderer"), Z.toString();
    }
    function r() {
      const ie = ee.attachedSimulator;
      (ie == null ? void 0 : ie.micropolis) && (u_(ie.micropolis), ie.setTileSet(0), tc(0), ee.bumpOptions());
    }
    function s() {
      confirm("Reset the interface? The panels, the tool palette, the overlay, sound and the voice go back to how a new player finds them. Your saved games are kept.") && c_();
    }
    const a = ye(() => {
      var _a2;
      ee.optionsRevision, ee.gameLevel;
      const ie = (_a2 = ee.attachedSimulator) == null ? void 0 : _a2.micropolis;
      return {
        on: Object.fromEntries(Si.map((Z) => [
          Z.id,
          ie ? Z.get(ie) : false
        ])),
        level: ee.gameLevel
      };
    });
    async function c(ie, Z) {
      await qt.dispatch("options.set", {
        source: "panel",
        args: {
          option: ie,
          on: Z
        }
      }), ee.bumpOptions();
    }
    async function u(ie) {
      await qt.dispatch("options.level", {
        source: "panel",
        args: {
          level: ie.toLowerCase()
        }
      }), ee.syncFromEngine();
    }
    var f = m_(), h = P(f), g = A(P(h), 2);
    lt(g, 21, () => Si, (ie) => ie.id, (ie, Z) => {
      var _e2 = d_(), G = P(_e2);
      Vt(G);
      var ce = A(G, 2), Se = P(ce, true);
      S(ce), S(_e2), ve(() => {
        he(_e2, "title", o(Z).about), Un(G, o(a).on[o(Z).id]), oe(Se, o(Z).label);
      }), se("change", G, (Ce) => c(o(Z).id, Ce.currentTarget.checked)), V(ie, _e2);
    }), S(g), S(h);
    var v = A(h, 2), y = A(P(v), 2), _ = P(y);
    lt(_, 21, () => lr, (ie) => ie.id, (ie, Z) => {
      var _e2 = f_(), G = P(_e2, true);
      S(_e2);
      var ce = {};
      ve(() => {
        oe(G, o(Z).label), ce !== (ce = o(Z).id) && (_e2.value = (_e2.__value = o(Z).id) ?? "");
      }), V(ie, _e2);
    }), S(_);
    var x;
    Ho(_), S(y), S(v);
    var m = A(v, 2), T = A(P(m), 2);
    lt(T, 21, () => Io, (ie) => ie.value, (ie, Z) => {
      var _e2 = h_(), G = P(_e2);
      Vt(G);
      var ce = A(G);
      S(_e2), ve(() => {
        Un(G, o(a).level === o(Z).value), oe(ce, ` ${o(Z).label ?? ""}`);
      }), se("change", G, () => u(o(Z).label)), V(ie, _e2);
    }), S(T), S(m);
    var L = A(m, 2), k = A(P(L), 2), D = P(k), M = P(D);
    {
      var I = (ie) => {
        var Z = su();
        ve(() => oe(Z, `Drawn with ${Xi[ui.backend] ?? ""}${ui.forced ? ", as the address asks" : ", the best this browser offers"}.`)), V(ie, Z);
      }, N = (ie) => {
        var Z = su("Not drawn yet.");
        V(ie, Z);
      };
      Le(M, (ie) => {
        ui.backend ? ie(I) : ie(N, -1);
      });
    }
    S(D);
    var B = A(D, 4), z = P(B), pe = A(z, 2);
    lt(pe, 16, () => Object.keys(Xi), (ie) => ie, (ie, Z) => {
      var _e2 = p_(), G = P(_e2, true);
      S(_e2), ve((ce) => {
        he(_e2, "href", ce), he(_e2, "title", `?renderer=${Au[Z]}: ${Xi[Z]} only, no fallback`), oe(G, Xi[Z]);
      }, [
        () => n(Z)
      ]), V(ie, _e2);
    }), S(B), S(k), S(L);
    var be = A(L, 2), ke = A(P(be), 2), te = P(ke), me = A(te, 2);
    S(ke), S(be), S(f), ve((ie) => {
      var _a2, _b2, _c2;
      x !== (x = (_a2 = lr[ee.tileSet]) == null ? void 0 : _a2.id) && (_.value = (_.__value = (_b2 = lr[ee.tileSet]) == null ? void 0 : _b2.id) ?? "", Ai(_, (_c2 = lr[ee.tileSet]) == null ? void 0 : _c2.id)), he(z, "href", ie);
    }, [
      () => n(null)
    ]), se("change", _, (ie) => void qt.dispatch("tile-set.set", {
      source: "panel",
      args: {
        set: ie.currentTarget.value
      }
    })), se("click", te, r), se("click", me, s), V(t, f), kt();
  }
  rn([
    "change",
    "click"
  ]);
  var v_ = ae("<span> </span>"), y_ = ae('<div data-panel-body="speed"><section class="group"><h3 class="group-title">Speed</h3> <label class="indent speed svelte-pp38xc"><span class="name"> </span> <span class="rate svelte-pp38xc" title="Simulation steps a second"> </span> <kbd title="Its key" class="svelte-pp38xc"> </kbd> <input type="range" min="0" step="1" class="svelte-pp38xc"/> <span class="notches svelte-pp38xc" aria-hidden="true"></span></label></section> <label class="pause svelte-pp38xc"><input type="checkbox"/> Pause <kbd class="svelte-pp38xc">0</kbd></label></div>');
  function b_(t, e) {
    _t(e, true);
    const n = ye(() => Ws(ee.speedId)), r = ye(() => cr.indexOf(o(n))), s = (D) => {
      const M = cr[D];
      M && M.id !== ee.speedId && qt.dispatch(`sim.speed.${M.id}`, {
        source: "panel"
      });
    }, a = () => void qt.dispatch("sim.toggle-pause", {
      source: "panel"
    });
    var c = y_(), u = P(c), f = A(P(u), 2), h = P(f), g = P(h, true);
    S(h);
    var v = A(h, 2), y = P(v);
    S(v);
    var _ = A(v, 2), x = P(_, true);
    S(_);
    var m = A(_, 2);
    Vt(m);
    var T = A(m, 2);
    lt(T, 23, () => cr, (D) => D.id, (D, M, I) => {
      var N = v_();
      let B;
      var z = P(N, true);
      S(N), ve(() => {
        he(N, "title", o(M).label), B = et(N, 1, "svelte-pp38xc", null, B, {
          on: o(I) === o(r)
        }), oe(z, o(M).key);
      }), V(D, N);
    }), S(T), S(f), S(u);
    var L = A(u, 2), k = P(L);
    Vt(k), nn(2), S(L), S(c), ve((D) => {
      oe(g, o(n).label), oe(y, `${D ?? ""} steps/s`), oe(x, o(n).key), he(m, "max", cr.length - 1), Vn(m, o(r)), he(m, "aria-valuetext", o(n).label), Un(k, ee.simPaused);
    }, [
      () => Math.round(Ed(o(n)))
    ]), se("input", m, (D) => s(Number(D.currentTarget.value))), se("change", k, a), V(t, c), kt();
  }
  rn([
    "input",
    "change"
  ]);
  const w_ = [
    "Crime",
    "Pollution",
    "Housing costs",
    "Taxes",
    "Traffic",
    "Unemployment",
    "Fires"
  ], __ = [
    "Village",
    "Town",
    "City",
    "Capital",
    "Metropolis",
    "Megalopolis"
  ], k_ = [
    "Easy",
    "Medium",
    "Hard"
  ], dd = (t) => (t == null ? void 0 : t.value) ?? Number(t);
  function S_() {
    var _a2;
    ee.evaluationRevision, ee.cityPop, ee.cityScore;
    const t = ((_a2 = ee.attachedSimulator) == null ? void 0 : _a2.micropolis) ?? null;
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
    for (let s = 0; s < n; s++) {
      const a = t.getProblemNumber(s);
      if (a < 0) break;
      e.push({
        name: w_[a] ?? `Problem ${a}`,
        percent: t.getProblemVotes(s)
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
      cityClass: __[dd(t.cityClass)] ?? "",
      gameLevel: k_[dd(t.gameLevel)] ?? "",
      score: t.cityScore,
      scoreChange: t.cityScoreDelta
    };
  }
  var T_ = ae("<dt> </dt> <dd> </dd>", 1), x_ = ae('<dl class="rows"></dl>'), E_ = ae('<p class="none">No complaints yet.</p>'), A_ = ae('<div data-panel-body="evaluation"><section class="group"><h3 class="group-title">Public opinion</h3> <p class="question indent">Is the mayor doing a good job?</p> <dl class="rows"><dt>Yes</dt> <dd> </dd> <dt>No</dt> <dd> </dd></dl></section> <section class="group"><h3 class="group-title">Worst problems</h3> <!></section> <section class="group"><h3 class="group-title">Statistics</h3> <dl class="rows"><dt>Population</dt> <dd> </dd> <dt>Net migration</dt> <dd> </dd> <dt>Assessed value</dt> <dd> </dd> <dt>Category</dt> <dd> </dd> <dt>Game level</dt> <dd> </dd></dl></section> <section class="group"><h3 class="group-title">Score</h3> <dl class="rows"><dt>Overall</dt> <dd> </dd> <dt>Annual change</dt> <dd> </dd></dl></section></div>');
  function P_(t, e) {
    _t(e, true);
    const n = ye(S_);
    var r = A_(), s = P(r), a = A(P(s), 4), c = A(P(a), 2), u = P(c);
    S(c);
    var f = A(c, 4), h = P(f);
    S(f), S(a), S(s);
    var g = A(s, 2), v = A(P(g), 2);
    {
      var y = (ce) => {
        var Se = x_();
        lt(Se, 21, () => o(n).problems, (Ce) => Ce.name, (Ce, we) => {
          var q = T_(), re = gt(q), Te = P(re, true);
          S(re);
          var Ee = A(re, 2), le = P(Ee);
          S(Ee), ve(() => {
            oe(Te, o(we).name), oe(le, `${o(we).percent ?? ""}%`);
          }), V(Ce, q);
        }), S(Se), V(ce, Se);
      }, _ = (ce) => {
        var Se = E_();
        V(ce, Se);
      };
      Le(v, (ce) => {
        o(n).problems.length ? ce(y) : ce(_, -1);
      });
    }
    S(g);
    var x = A(g, 2), m = A(P(x), 2), T = A(P(m), 2), L = P(T, true);
    S(T);
    var k = A(T, 4);
    let D;
    var M = P(k, true);
    S(k);
    var I = A(k, 4), N = P(I, true);
    S(I);
    var B = A(I, 4), z = P(B, true);
    S(B);
    var pe = A(B, 4), be = P(pe, true);
    S(pe), S(m), S(x);
    var ke = A(x, 2), te = A(P(ke), 2), me = A(P(te), 2), ie = P(me, true);
    S(me);
    var Z = A(me, 4);
    let _e2;
    var G = P(Z, true);
    S(Z), S(te), S(ke), S(r), ve((ce, Se, Ce, we, q) => {
      oe(u, `${o(n).yes ?? ""}%`), oe(h, `${o(n).no ?? ""}%`), oe(L, ce), D = et(k, 1, "", null, D, {
        positive: o(n).migration > 0,
        negative: o(n).migration < 0
      }), oe(M, Se), oe(N, Ce), oe(z, o(n).cityClass), oe(be, o(n).gameLevel), oe(ie, we), _e2 = et(Z, 1, "", null, _e2, {
        positive: o(n).scoreChange > 0,
        negative: o(n).scoreChange < 0
      }), oe(G, q);
    }, [
      () => mi(o(n).population),
      () => Qu(o(n).migration),
      () => Nr(o(n).assessedValue),
      () => mi(o(n).score),
      () => Qu(o(n).scoreChange)
    ]), V(t, r), kt();
  }
  const yi = [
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
  ], M_ = {
    ten: "10 years",
    "hundred-twenty": "120 years"
  }, C_ = {
    ten: 0,
    "hundred-twenty": 1
  }, fd = [
    "res",
    "com",
    "ind"
  ];
  function R_(t) {
    var _a2;
    ee.historyRevision, ee.cityTime;
    const e = ((_a2 = ee.attachedSimulator) == null ? void 0 : _a2.micropolis) ?? null;
    if (!e) return [];
    const n = /* @__PURE__ */ new Map();
    for (const a of yi) {
      const c = e.getHistorySeries(a.type, C_[t]);
      n.set(a.id, c.slice().reverse());
    }
    const r = Math.max(...fd.flatMap((a) => n.get(a))), s = r > 128 ? 128 / r : 1;
    return yi.map((a) => {
      const c = fd.includes(a.id) ? s : 1;
      return {
        info: a,
        values: n.get(a.id).map((u) => Math.max(0, Math.min(255, u * c)) / 256)
      };
    });
  }
  var L_ = ur('<line x1="0" stroke="#a0a0a0" stroke-width="0.5" vector-effect="non-scaling-stroke"></line>'), I_ = ur('<polyline fill="none" stroke-width="2" vector-effect="non-scaling-stroke"></polyline>'), O_ = ae('<label class="svelte-13wj123"><input type="radio" name="graph-scale"/> </label>'), F_ = ae('<span class="shown-count svelte-13wj123"> </span>'), N_ = ae('<label class="key svelte-13wj123"><input type="checkbox"/> <span class="swatch svelte-13wj123"></span> </label>'), D_ = ae('<div class="legend svelte-13wj123"></div>'), U_ = ae('<div class="graph svelte-13wj123" data-panel-body="graph"><svg preserveAspectRatio="none" role="img" aria-label="City history graph" class="svelte-13wj123"><rect fill="#bfbfbf"></rect><!><!></svg> <div role="separator" aria-orientation="horizontal" aria-label="Make the graph taller or shorter" title="Drag to make the graph taller or shorter; double-click for its own height"></div> <div class="scales svelte-13wj123" role="radiogroup" aria-label="Time span"></div> <button type="button" class="fold svelte-13wj123"><span aria-hidden="true">\u25B8</span> Histories <!></button> <!></div>');
  function $_(t, e) {
    var _a2;
    _t(e, true);
    let n = K(false);
    const r = "micropolis-graph-histories-folded";
    let s = K(((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(r)) === "1");
    function a() {
      C(s, !o(s));
      try {
        o(s) ? localStorage.setItem(r, "1") : localStorage.removeItem(r);
      } catch {
      }
    }
    function c(te) {
      if (te.button !== 0) return;
      const me = te.currentTarget, ie = me.closest(".body");
      if (!ie) return;
      te.preventDefault(), me.setPointerCapture(te.pointerId), C(n, true);
      const Z = te.clientY, _e2 = ie.getBoundingClientRect().height, G = (Se) => es("graph", _e2 + (Se.clientY - Z)), ce = () => {
        C(n, false), me.removeEventListener("pointermove", G), me.removeEventListener("pointerup", ce), me.removeEventListener("pointercancel", ce);
      };
      me.addEventListener("pointermove", G), me.addEventListener("pointerup", ce), me.addEventListener("pointercancel", ce);
    }
    let u = K("ten"), f = Lt({
      res: true,
      com: true,
      ind: true,
      money: true,
      crime: true,
      pollution: true
    });
    const h = ye(() => R_(o(u))), g = 240, v = 128;
    function y(te) {
      const me = te.length > 1 ? g / (te.length - 1) : g;
      return te.map((ie, Z) => `${(Z * me).toFixed(1)},${(v - ie * v).toFixed(1)}`).join(" ");
    }
    var _ = U_(), x = P(_);
    he(x, "viewBox", "0 0 240 128");
    var m = P(x);
    he(m, "width", g), he(m, "height", v);
    var T = A(m);
    lt(T, 16, () => [
      0.25,
      0.5,
      0.75
    ], (te) => te, (te, me) => {
      var ie = L_();
      he(ie, "x2", g), ve(() => {
        he(ie, "y1", v * me), he(ie, "y2", v * me);
      }), V(te, ie);
    });
    var L = A(T);
    lt(L, 17, () => o(h), (te) => te.info.id, (te, me) => {
      var ie = Bn(), Z = gt(ie);
      {
        var _e2 = (G) => {
          var ce = I_();
          ve((Se) => {
            he(ce, "points", Se), he(ce, "stroke", o(me).info.colour);
          }, [
            () => y(o(me).values)
          ]), V(G, ce);
        };
        Le(Z, (G) => {
          f[o(me).info.id] && G(_e2);
        });
      }
      V(te, ie);
    }), S(x);
    var k = A(x, 2);
    let D;
    var M = A(k, 2);
    lt(M, 21, () => Object.entries(M_), ([te, me]) => te, (te, me) => {
      var ie = ye(() => um(o(me), 2));
      let Z = () => o(ie)[0], _e2 = () => o(ie)[1];
      var G = O_(), ce = P(G);
      Vt(ce);
      var Se = A(ce);
      S(G), ve(() => {
        Vn(ce, Z()), Un(ce, o(u) === Z()), oe(Se, ` ${_e2() ?? ""}`);
      }), se("change", ce, () => C(u, Z(), true)), V(te, G);
    }), S(M);
    var I = A(M, 2), N = P(I);
    let B;
    var z = A(N, 2);
    {
      var pe = (te) => {
        var me = F_(), ie = P(me);
        S(me), ve((Z) => oe(ie, `${Z ?? ""} of ${yi.length ?? ""} shown`), [
          () => yi.filter((Z) => f[Z.id]).length
        ]), V(te, me);
      };
      Le(z, (te) => {
        o(s) && te(pe);
      });
    }
    S(I);
    var be = A(I, 2);
    {
      var ke = (te) => {
        var me = D_();
        lt(me, 21, () => yi, (ie) => ie.id, (ie, Z) => {
          var _e2 = N_(), G = P(_e2);
          Vt(G);
          var ce = A(G, 2);
          let Se;
          var Ce = A(ce);
          S(_e2), ve(() => {
            Un(G, f[o(Z).id]), Se = At(ce, "", Se, {
              background: o(Z).colour
            }), oe(Ce, ` ${o(Z).label ?? ""}`);
          }), se("change", G, (we) => f[o(Z).id] = we.currentTarget.checked), V(ie, _e2);
        }), S(me), V(te, me);
      };
      Le(be, (te) => {
        o(s) || te(ke);
      });
    }
    S(_), ve(() => {
      D = et(k, 1, "split svelte-13wj123", null, D, {
        active: o(n)
      }), he(I, "aria-expanded", !o(s)), he(I, "title", o(s) ? "Show the histories to choose from" : "Fold the histories away"), B = et(N, 1, "chevron svelte-13wj123", null, B, {
        open: !o(s)
      });
    }), se("pointerdown", k, c), se("dblclick", k, () => es("graph", null)), se("click", I, a), V(t, _), kt();
  }
  rn([
    "pointerdown",
    "dblclick",
    "change",
    "click"
  ]);
  var B_ = ae('<button type="button" class="text place svelte-61lacj" title="Go there"> </button>'), W_ = ae('<span class="text svelte-61lacj"> </span>'), z_ = ae('<li><span class="when svelte-61lacj"> </span> <!></li>'), H_ = ae('<ol class="svelte-61lacj"></ol>'), q_ = ae('<p class="none svelte-61lacj">No messages yet.</p>'), V_ = ae('<div class="messages svelte-61lacj" data-panel-body="messages"><!></div>');
  function Y_(t, e) {
    _t(e, true);
    const n = ye(() => [
      ...ee.messageLog
    ].reverse());
    var r = V_(), s = P(r);
    {
      var a = (u) => {
        var f = H_();
        lt(f, 23, () => o(n), (h, g) => o(n).length - g, (h, g) => {
          var v = z_();
          let y;
          var _ = P(v), x = P(_, true);
          S(_);
          var m = A(_, 2);
          {
            var T = (k) => {
              var D = B_(), M = P(D, true);
              S(D), ve((I) => oe(M, I), [
                () => Ns(o(g).index)
              ]), se("click", D, () => ee.panMapTo(o(g).x, o(g).y, true)), V(k, D);
            }, L = (k) => {
              var D = W_(), M = P(D, true);
              S(D), ve((I) => oe(M, I), [
                () => Ns(o(g).index)
              ]), V(k, D);
            };
            Le(m, (k) => {
              o(g).x >= 0 && o(g).y >= 0 ? k(T) : k(L, -1);
            });
          }
          S(v), ve((k) => {
            y = et(v, 1, "svelte-61lacj", null, y, {
              important: o(g).important
            }), oe(x, k);
          }, [
            () => _c(o(g).month, o(g).year)
          ]), V(h, v);
        }), S(f), V(u, f);
      }, c = (u) => {
        var f = q_();
        V(u, f);
      };
      Le(s, (u) => {
        o(n).length ? u(a) : u(c, -1);
      });
    }
    S(r), V(t, r), kt();
  }
  rn([
    "click"
  ]);
  const j_ = "" + new URL("../assets/tilessm.CqZprp4v.png", import.meta.url).href;
  var G_ = ae("<option> </option>"), X_ = ae('<span class="swatch svelte-6tafd5" title="Falling"></span>'), K_ = ae('<span class="swatch svelte-6tafd5" title="More of it, more of these pixels"></span> <!>', 1), J_ = ae('<div data-panel-body="map" class="map-panel svelte-6tafd5"><label class="choose svelte-6tafd5"><span>Overlay:</span> <button type="button" class="pie-button svelte-6tafd5" title="Choose an overlay from a pie menu" aria-label="Choose an overlay from a pie menu">\u{1F967}</button> <select class="svelte-6tafd5"><option>None</option><!></select> <!></label> <div class="map svelte-6tafd5" role="img" aria-label="The whole city; press or drag to move the map there"><canvas></canvas> <canvas class="over svelte-6tafd5"></canvas></div></div> <!>', 1);
  function Q_(t, e) {
    _t(e, true);
    const n = ls({
      count: 10,
      first: 0,
      clockwise: true,
      label: "Overlay",
      note: `Point to see one on the map,
let go to keep it`
    }, [
      ...bo.slice(0, 5).map((X) => ({
        label: X.label,
        about: X.about,
        action: `overlay:${X.id}`
      })),
      {
        label: "None",
        about: "Just the city",
        action: "overlay:"
      },
      ...bo.slice(5).map((X) => ({
        label: X.label,
        about: X.about,
        action: `overlay:${X.id}`
      }))
    ]);
    let r = K(null);
    ht(() => {
      if (o(r)) return Uo();
    });
    let s = K(true), a = "";
    function c(X) {
      Co(X), ai(typeof (X == null ? void 0 : X.action) == "string" ? X.action.replace(/^overlay:/, "") : a);
    }
    function u(X) {
      a = ar.id, X.preventDefault(), X.currentTarget.setPointerCapture(X.pointerId), C(s, true), C(r, {
        x: X.clientX,
        y: X.clientY
      }, true);
    }
    function f(X) {
      if (X.key !== "Enter" && X.key !== " ") return;
      X.preventDefault();
      const Ae = X.currentTarget.getBoundingClientRect();
      a = ar.id, C(s, false), C(r, {
        x: Ae.left + Ae.width / 2,
        y: Ae.top + Ae.height / 2
      }, true);
    }
    function h(X, Ae) {
      C(r, null), Ro(), typeof (Ae == null ? void 0 : Ae.action) == "string" && ai(Ae.action.replace(/^overlay:/, ""));
    }
    function g() {
      C(r, null), ai(a), Lo();
    }
    const v = 3, y = 1023, _ = 250, x = 100;
    let m = K(null), T = K(null), L = K(null), k = K(120), D = K(100), M = K(Lt({
      left: 0,
      top: 0,
      width: 0,
      height: 0
    }));
    const I = ye(() => ia(ar.id));
    let N = null, B = 0, z = null;
    async function pe() {
      const X = new Image();
      X.crossOrigin = "anonymous", X.src = j_, await X.decode();
      const Ae = document.createElement("canvas");
      Ae.width = X.width, Ae.height = X.height;
      const He = Ae.getContext("2d");
      He.drawImage(X, 0, 0);
      const je = new Uint32Array(He.getImageData(0, 0, X.width, X.height).data.buffer);
      B = Math.floor(X.height / v), N = new Uint32Array(B * v * v);
      for (let ct = 0; ct < B; ct++) for (let wt = 0; wt < v; wt++) for (let Re = 0; Re < v; Re++) N[ct * 9 + wt * v + Re] = je[(ct * v + wt) * X.width + Re];
    }
    function be() {
      const X = ee.memory.mapU16, Ae = ee.memory.bounds();
      if (!X || !Ae || !N || !o(T)) return;
      (Ae.w !== o(k) || Ae.h !== o(D)) && (C(k, Ae.w, true), C(D, Ae.h, true));
      const He = o(k) * v, je = o(D) * v;
      (!z || z.width !== He || z.height !== je) && (z = new ImageData(He, je));
      const ct = new Uint32Array(z.data.buffer);
      for (let wt = 0; wt < o(k); wt++) for (let Re = 0; Re < o(D); Re++) {
        let $e = X[wt * o(D) + Re] & y;
        $e >= B && ($e = 0);
        const ut = $e * 9, Jt = Re * v * He + wt * v;
        for (let yt = 0; yt < v; yt++) for (let sn = 0; sn < v; sn++) ct[Jt + yt * He + sn] = N[ut + yt * v + sn];
      }
      (o(T).width !== He || o(T).height !== je) && (o(T).width = He, o(T).height = je, ke()), o(T).getContext("2d").putImageData(z, 0, 0);
    }
    function ke() {
      if (!o(m) || !o(T) || !o(L) || !o(T).width) return;
      const X = o(m).getBoundingClientRect(), Ae = Math.min(X.width / o(T).width, X.height / o(T).height), He = o(T).width * Ae, je = o(T).height * Ae;
      C(M, {
        left: (X.width - He) / 2,
        top: (X.height - je) / 2,
        width: He,
        height: je
      }, true), C(Se, Ae < 1);
      const ct = window.devicePixelRatio || 1, wt = Math.max(1, Math.round(He * ct)), Re = Math.max(1, Math.round(je * ct));
      (o(L).width !== wt || o(L).height !== Re) && (o(L).width = wt, o(L).height = Re), ce();
    }
    let te = null, me = null, ie = null, Z = 2654435769;
    function _e2() {
      return Z ^= Z << 13, Z ^= Z >>> 17, Z ^= Z << 5, (Z >>> 0) / 4294967296;
    }
    function G() {
      var _a2;
      const X = (_a2 = ee.simulator) == null ? void 0 : _a2.micropolis;
      if (!o(I) || !(X == null ? void 0 : X.getDataMap)) {
        te = null;
        return;
      }
      const Ae = X.getDataMap(o(I).which);
      (Ae == null ? void 0 : Ae.data) && (me = {
        data: [],
        blockSize: Ae.blockSize,
        width: Ae.width,
        height: Ae.height
      }, te = F1(o(I), Ae));
    }
    function ce() {
      if (!o(L) || !o(L).width) return;
      const X = o(L).getContext("2d"), Ae = o(L).width, He = o(L).height;
      if (X.clearRect(0, 0, Ae, He), o(I) && te && me) {
        (!ie || ie.width !== Ae || ie.height !== He) && (ie = new ImageData(Ae, He));
        const Jt = new Uint32Array(ie.data.buffer);
        Jt.fill(0);
        const yt = ud(o(I).color), sn = ud(o(I).negative ?? o(I).color), It = me.blockSize, Xt = me.height, it = o(k) / Ae, dn = o(D) / He;
        for (let mn = 0; mn < He; mn++) {
          const fn = Math.floor((mn + 0.5) * dn / It), ot = mn * Ae;
          for (let Wt = 0; Wt < Ae; Wt++) {
            const wn = Math.floor((Wt + 0.5) * it / It), on = te[wn * Xt + fn];
            on !== 0 && _e2() < Math.abs(on) * N1 && (Jt[ot + Wt] = on > 0 ? yt : sn);
          }
        }
        X.putImageData(ie, 0, 0);
      }
      const je = ee.mapView;
      if (je.w <= 0) return;
      const ct = Ae / o(k), wt = He / o(D), Re = window.devicePixelRatio || 1, $e = (je.x - je.w / 2) * ct, ut = (je.y - je.h / 2) * wt;
      X.lineWidth = 2 * Re, X.strokeStyle = "rgba(0, 0, 0, 0.7)", X.strokeRect($e + Re, ut + Re, je.w * ct, je.h * wt), X.lineWidth = 1.5 * Re, X.strokeStyle = "#ffffff", X.strokeRect($e, ut, je.w * ct, je.h * wt);
    }
    ht(() => {
      ee.mapView, ce();
    }), ht(() => {
      ee.mapRevision, be(), G();
    }), ht(() => {
      ar.id, G(), ce();
    });
    let Se = K(false);
    ht(() => {
      const X = ee.quake;
      if (!(!X.strength || !o(m))) return gc(o(m), X.strength, X.at);
    }), Hr(() => {
      const X = new ResizeObserver(ke);
      o(m) && X.observe(o(m));
      let Ae = 0, He = 0;
      return pe().then(() => {
        be(), G(), ke(), Ae = window.setInterval(() => {
          be(), G();
        }, _), He = window.setInterval(() => {
          o(I) && ce();
        }, x);
      }), () => {
        clearInterval(Ae), clearInterval(He), X.disconnect();
      };
    });
    function Ce(X) {
      if (!o(m) || o(M).width <= 0) return null;
      const Ae = o(m).getBoundingClientRect(), He = (X.clientX - Ae.left - o(M).left) / o(M).width * o(k), je = (X.clientY - Ae.top - o(M).top) / o(M).height * o(D);
      return [
        Math.max(0, Math.min(o(k), He)),
        Math.max(0, Math.min(o(D), je))
      ];
    }
    function we(X) {
      X.preventDefault();
      const Ae = Math.exp(-X.deltaY * (X.deltaMode === 1 ? 0.05 : 15e-4)), He = Math.max(0.8, Math.min(1.25, Ae));
      qt.dispatch(He > 1 ? "view.zoom-in" : "view.zoom-out", {
        source: "panel",
        args: {
          factor: He
        }
      });
    }
    let q = false;
    function re(X) {
      const Ae = Ce(X);
      Ae && ee.panMapTo(Ae[0], Ae[1]);
    }
    function Te(X) {
      var _a2;
      X.button === 0 && (q = true, (_a2 = o(m)) == null ? void 0 : _a2.setPointerCapture(X.pointerId), re(X));
    }
    function Ee(X) {
      q && re(X);
    }
    function le(X) {
      var _a2;
      q = false, (_a2 = o(m)) == null ? void 0 : _a2.releasePointerCapture(X.pointerId);
    }
    var Ne = J_(), Ve = gt(Ne), Ye = P(Ve), Q = A(P(Ye), 2), U = A(Q, 2), ne = P(U);
    ne.value = ne.__value = "";
    var Y = A(ne);
    lt(Y, 17, () => bo, (X) => X.id, (X, Ae) => {
      var He = G_(), je = P(He, true);
      S(He);
      var ct = {};
      ve(() => {
        oe(je, o(Ae).label), ct !== (ct = o(Ae).id) && (He.value = (He.__value = o(Ae).id) ?? "");
      }), V(X, He);
    }), S(U);
    var Oe;
    Ho(U);
    var Ie = A(U, 2);
    {
      var dt = (X) => {
        var Ae = K_(), He = gt(Ae);
        let je;
        var ct = A(He, 2);
        {
          var wt = (Re) => {
            var $e = X_();
            let ut;
            ve(() => ut = At($e, "", ut, {
              background: o(I).negative
            })), V(Re, $e);
          };
          Le(ct, (Re) => {
            o(I).negative && Re(wt);
          });
        }
        ve(() => je = At(He, "", je, {
          background: o(I).color
        })), V(X, Ae);
      };
      Le(Ie, (X) => {
        o(I) && X(dt);
      });
    }
    S(Ye);
    var J = A(Ye, 2);
    let fe;
    var j = P(J);
    let qe;
    ln(j, (X) => C(T, X), () => o(T));
    var Ue = A(j, 2);
    let ze;
    ln(Ue, (X) => C(L, X), () => o(L)), S(J), ln(J, (X) => C(m, X), () => o(m)), S(Ve);
    var Je = A(Ve, 2);
    {
      var Ze = (X) => {
        {
          let Ae = ye(() => $o && o(s));
          Do(X, {
            get pie() {
              return n;
            },
            get at() {
              return o(r);
            },
            get pressed() {
              return o(s);
            },
            get lock() {
              return o(Ae);
            },
            onchoose: h,
            oncancel: g,
            onhighlight: (He, je) => c(je)
          });
        }
      };
      Le(Je, (X) => {
        o(r) && X(Ze);
      });
    }
    ve(() => {
      Oe !== (Oe = ar.id) && (U.value = (U.__value = ar.id) ?? "", Ai(U, ar.id)), fe = At(J, "", fe, {
        "aspect-ratio": `${o(k) ?? ""} / ${o(D) ?? ""}`
      }), qe = et(j, 1, "city svelte-6tafd5", null, qe, {
        shrunk: o(Se)
      }), ze = At(Ue, "", ze, {
        left: `${o(M).left ?? ""}px`,
        top: `${o(M).top ?? ""}px`,
        width: `${o(M).width ?? ""}px`,
        height: `${o(M).height ?? ""}px`
      });
    }), se("pointerdown", Q, u), se("contextmenu", Q, (X) => X.preventDefault()), se("keydown", Q, f), se("change", U, (X) => ai(X.currentTarget.value)), se("pointerdown", J, Te), se("pointermove", J, Ee), se("pointerup", J, le), An("pointercancel", J, le), An("wheel", J, we), V(t, Ne), kt();
  }
  rn([
    "pointerdown",
    "contextmenu",
    "keydown",
    "change",
    "pointermove",
    "pointerup"
  ]);
  var Z_ = ae('<div class="sprite-smoke svelte-1mg280h"></div>'), ek = ae('<div class="sprite-sheet svelte-1mg280h"></div>');
  function wh(t, e) {
    _t(e, true);
    const n = ye(() => Wy(e.viewport, e.instance)), r = ye(() => jo(e.instance.packId, e.instance.manifestId)), s = ye(() => {
      var _a2, _b2;
      return ((_a2 = o(r)) == null ? void 0 : _a2.frames.find((h) => h.index === e.instance.frame)) ?? ((_b2 = o(r)) == null ? void 0 : _b2.frames[0]);
    }), a = ye(() => e.instance.manifestId === mc);
    var c = Bn(), u = gt(c);
    {
      var f = (h) => {
        var g = Bn(), v = gt(g);
        {
          var y = (x) => {
            var m = Z_();
            let T;
            ve(() => T = At(m, "", T, {
              left: `${o(n).bounds.x + o(n).bounds.w * 0.25}px`,
              top: `${o(n).bounds.y + o(n).bounds.h * 0.25}px`,
              width: `${o(n).bounds.w * 0.5}px`,
              height: `${o(n).bounds.h * 0.5}px`,
              "background-color": e.instance.tint ?? "#ffffff",
              opacity: e.instance.opacity ?? 0.7,
              "z-index": e.instance.zIndex ?? 50
            })), V(x, m);
          }, _ = (x) => {
            var m = ek();
            let T;
            ve(() => {
              var _a2, _b2;
              return T = At(m, "", T, {
                left: `${o(n).bounds.x ?? ""}px`,
                top: `${o(n).bounds.y ?? ""}px`,
                width: `${o(n).bounds.w ?? ""}px`,
                height: `${o(n).bounds.h ?? ""}px`,
                "background-image": `url(${o(r).sheetUrl ?? ""})`,
                "background-position": `-${(((_a2 = o(s)) == null ? void 0 : _a2.atlas.x) ?? 0) * (o(n).bounds.w / o(r).frameWidth)}px -${(((_b2 = o(s)) == null ? void 0 : _b2.atlas.y) ?? 0) * (o(n).bounds.h / o(r).frameHeight)}px`,
                "background-size": `${(o(r).frames.length > 0 ? (o(r).frames[o(r).frames.length - 1].atlas.x + o(r).frameWidth) * (o(n).bounds.w / o(r).frameWidth) : o(n).bounds.w) ?? ""}px ${o(n).bounds.h ?? ""}px`,
                opacity: e.instance.opacity ?? 1,
                "z-index": e.instance.zIndex ?? 10,
                transform: e.instance.heading != null ? `rotate(${e.instance.heading}rad)` : void 0,
                "transform-origin": "center center"
              });
            }), V(x, m);
          };
          Le(v, (x) => {
            o(a) ? x(y) : x(_, -1);
          });
        }
        V(h, g);
      };
      Le(u, (h) => {
        o(n) && o(r) && h(f);
      });
    }
    V(t, c), kt();
  }
  var tk = ae('<div class="head svelte-1qhr7s7"><button type="button" class="step svelte-1qhr7s7" title="Earlier notice">\u2039</button> <span class="count svelte-1qhr7s7"> </span> <button type="button" class="step svelte-1qhr7s7" title="Later notice">\u203A</button> <span class="when svelte-1qhr7s7"> </span></div> <p class="text svelte-1qhr7s7"> </p>', 1), nk = ae('<p class="none">No notices yet. Disasters and other news show here, with a view of the place.</p>'), rk = ae('<div class="sprites svelte-1qhr7s7" aria-hidden="true"></div>'), sk = ae('<span class="follow svelte-1qhr7s7"> </span>'), ik = ae('<div data-panel-body="notice" class="notice svelte-1qhr7s7"><!> <div><canvas aria-label="A live view of the place; press to take the map there" class="svelte-1qhr7s7"></canvas> <!> <!></div></div>');
  function ok(t, e) {
    _t(e, true);
    const n = 16, r = 0, s = {
      23: r,
      42: 9,
      20: 18,
      21: 30,
      22: 30,
      41: 30
    }, a = 24, c = ye(() => Jn.current), u = ye(() => Jn.list.length), f = ye(() => Jn.index), h = ye(() => o(c) !== null && o(c).x >= 0 && o(c).y >= 0), g = ye(() => o(c) ? r_(o(c)) : null), v = ye(() => o(g) === Os.monster ? "the monster" : o(g) === Os.tornado ? "the tornado" : o(g) === Os.helicopter ? "the helicopter" : null);
    let y = K(null), _ = K(null), x = null, m = a, T = K(false);
    ht(() => {
      const q = o(c) ? s[o(c).index] ?? a : a;
      C(T, q === r), o(T) || (m = q), N(), B();
    });
    let L = {
      x: 0,
      y: 0
    }, k = K(false), D = K(null);
    const M = ye(() => o(D) ? wi() : []);
    function I() {
      if (o(g) === null) return null;
      const q = wi().find((le) => le.id.startsWith(`engine-${o(g)}-`));
      if (!q) return null;
      const re = jo(q.packId, q.manifestId), Te = (re == null ? void 0 : re.frameWidth) ?? 0, Ee = (re == null ? void 0 : re.frameHeight) ?? 0;
      return [
        (q.worldX - (q.xHot ?? 0) + Te / 2) / n,
        (q.worldY - (q.yHot ?? 0) + Ee / 2) / n
      ];
    }
    function N() {
      var _a2;
      if (!x || !o(_)) return;
      const q = o(_).getBoundingClientRect();
      if (q.width <= 0 || q.height <= 0) return;
      const re = window.devicePixelRatio || 1;
      if (o(T)) {
        const le = (_a2 = ee.simulator) == null ? void 0 : _a2.micropolisengine, Ne = (le == null ? void 0 : le.WORLD_W) ?? 120, Ve = (le == null ? void 0 : le.WORLD_H) ?? 100;
        m = Math.min(q.width / Ne, q.height / Ve);
      }
      const Te = Math.round(q.width * re), Ee = Math.round(q.height * re);
      (o(_).width !== Te || o(_).height !== Ee) && (o(_).width = Te, o(_).height = Ee), x.setScreenSize(q.width, q.height, re, false), x.zoomTo(m * re / (x.atlasTileWidth * 4)), Or(x, false);
    }
    function B() {
      const q = ee.simulator;
      if (!x || !q || !o(h) || !o(c) || !q.syncMapViews()) return;
      x.mapData = q.mapData, x.mopData = q.mopData;
      const re = I();
      C(k, re !== null);
      const Te = q.micropolisengine;
      L = re ? {
        x: re[0],
        y: re[1]
      } : o(T) && Te ? {
        x: Te.WORLD_W / 2,
        y: Te.WORLD_H / 2
      } : {
        x: o(c).x + 0.5,
        y: o(c).y + 0.5
      }, x.panTo(L.x, L.y), x.render();
      const Ee = o(_).getBoundingClientRect(), le = m / n, Ne = L.x * n, Ve = L.y * n;
      C(D, {
        zoom: le,
        tileWidth: 1,
        tileHeight: 1,
        worldPixelToScreen: ([Ye, Q]) => [
          (Ye - Ne) * le + Ee.width / 2,
          (Q - Ve) * le + Ee.height / 2
        ]
      }, true);
    }
    let z = Jn.list.length;
    ht(() => {
      const q = Jn.list;
      q.length > z && q.slice(z).some(s_) ? Jn.newest() : q.length > z && Jn.following && Jn.hold(z - 1), z = q.length;
    }), ht(() => {
      const q = ee.quake;
      if (!(!q.strength || !o(y))) return gc(o(y), q.strength, q.at);
    }), Hr(() => {
      let q = 0, re = 0, Te = false;
      const Ee = new ResizeObserver(() => {
        N(), B();
      });
      o(y) && Ee.observe(o(y));
      let le = false;
      async function Ne() {
        const Ye = ee.simulator, Q = Ye == null ? void 0 : Ye.micropolisengine;
        if (!o(_) || !Ye || !Q || !Ye.syncMapViews()) return;
        le = true;
        const U = Fd(o(_), {
          prefer: [
            "canvas"
          ]
        });
        U && (await U.renderer.initialize(o(_), U.context, Ye.mapData, Ye.mopData, Q.WORLD_W, Q.WORLD_H, n, n, [
          {
            url: uf,
            tileCount: 960,
            tilesPerSet: 960,
            rowsPerSet: 32
          }
        ]), !Te && (x = U.renderer, N()));
      }
      const Ve = (Ye) => {
        !x && !le && Ne(), x && Ye - re > 50 && (re = Ye, B()), q = requestAnimationFrame(Ve);
      };
      return q = requestAnimationFrame(Ve), () => {
        Te = true, cancelAnimationFrame(q), Ee.disconnect();
      };
    });
    function pe() {
      ee.panMapTo(L.x, L.y, true);
    }
    function be(q) {
      q.preventDefault(), C(T, false), m = Math.max(2, Math.min(64, m * (q.deltaY > 0 ? 0.9 : 1.1))), N(), B();
    }
    var ke = ik(), te = P(ke);
    {
      var me = (q) => {
        var re = tk(), Te = gt(re), Ee = P(Te), le = A(Ee, 2), Ne = P(le);
        S(le);
        var Ve = A(le, 2), Ye = A(Ve, 2), Q = P(Ye, true);
        S(Ye), S(Te);
        var U = A(Te, 2), ne = P(U, true);
        S(U), ve((Y, Oe) => {
          Ee.disabled = o(f) <= 0, oe(Ne, `${o(f) + 1} of ${o(u) ?? ""}`), Ve.disabled = o(f) >= o(u) - 1, oe(Q, Y), oe(ne, Oe);
        }, [
          () => _c(o(c).month, o(c).year),
          () => Ns(o(c).index)
        ]), se("click", Ee, () => Jn.previous()), se("click", Ve, () => Jn.next()), V(q, re);
      }, ie = (q) => {
        var re = nk();
        V(q, re);
      };
      Le(te, (q) => {
        o(c) ? q(me) : q(ie, -1);
      });
    }
    var Z = A(te, 2);
    let _e2;
    var G = P(Z);
    ln(G, (q) => C(_, q), () => o(_));
    var ce = A(G, 2);
    {
      var Se = (q) => {
        var re = rk();
        lt(re, 21, () => o(M), (Te) => Te.id, (Te, Ee) => {
          wh(Te, {
            get instance() {
              return o(Ee);
            },
            get viewport() {
              return o(D);
            }
          });
        }), S(re), V(q, re);
      };
      Le(ce, (q) => {
        o(D) && q(Se);
      });
    }
    var Ce = A(ce, 2);
    {
      var we = (q) => {
        var re = sk(), Te = P(re, true);
        S(re), ve((Ee) => oe(Te, Ee), [
          () => o(k) ? `Following ${o(v)}` : `${o(v)[0].toUpperCase()}${o(v).slice(1)} is gone`
        ]), V(q, re);
      };
      Le(Ce, (q) => {
        o(v) && q(we);
      });
    }
    S(Z), ln(Z, (q) => C(y, q), () => o(y)), S(ke), ve(() => _e2 = et(Z, 1, "view svelte-1qhr7s7", null, _e2, {
      hidden: !o(h)
    })), se("pointerdown", G, pe), An("wheel", G, be), V(t, ke), kt();
  }
  rn([
    "click",
    "pointerdown"
  ]);
  var ak = ae("<option> </option>"), lk = ae('<select class="voice svelte-gb7ov"><option> </option><!></select>');
  function ck(t, e) {
    _t(e, true);
    let n = Ct(e, "sample", 3, ""), r = Ct(e, "yours", 3, false);
    Hr(qr);
    function s(f) {
      r() ? Hg(f) : Bg(f), speechSynthesis.cancel();
      const h = n() || (r() ? "This is how you will sound." : "This is how the Machine Room will sound.");
      speechSynthesis.speak(r() ? Vg(h) : _i(h));
    }
    var a = Bn(), c = gt(a);
    {
      var u = (f) => {
        var h = lk(), g = P(h), v = P(g);
        S(g), g.value = g.__value = "";
        var y = A(g);
        lt(y, 17, () => Pt.voices, (x) => x.voiceURI, (x, m) => {
          var T = ak(), L = P(T);
          S(T);
          var k = {};
          ve(() => {
            oe(L, `${o(m).name ?? ""}${o(m).localService ? "" : " (online)"}`), k !== (k = o(m).name) && (T.value = (T.__value = o(m).name) ?? "");
          }), V(x, T);
        }), S(h);
        var _;
        Ho(h), ve((x) => {
          he(h, "aria-label", r() ? "Your voice" : "Voice"), he(h, "title", r() ? "The voice that says what you type, when the machine reads aloud" : "The voice the Machine Room speaks with, on every page"), oe(v, `Default (${x ?? ""})`), _ !== (_ = r() ? Pt.you : Pt.name) && (h.value = (h.__value = r() ? Pt.you : Pt.name) ?? "", Ai(h, r() ? Pt.you : Pt.name));
        }, [
          () => r() ? zg() : Wg()
        ]), se("change", h, (x) => s(x.currentTarget.value)), V(f, h);
      };
      Le(c, (f) => {
        Pt.voices.length && f(u);
      });
    }
    V(t, a), kt();
  }
  rn([
    "change"
  ]);
  var uk = ae('<label class="svelte-1vahjyp"> <input type="range" class="svelte-1vahjyp"/> <output class="svelte-1vahjyp"> </output></label>'), dk = ae('<span class="tone svelte-1vahjyp" role="group" aria-label="Volume, speed and pitch"></span>');
  function fk(t, e) {
    _t(e, false), Hr(qr);
    const n = Object.keys(os);
    function r() {
      const a = speechSynthesis.speaking || speechSynthesis.pending;
      a && speechSynthesis.cancel();
      const c = () => speechSynthesis.speak(_i("This is how the Machine Room will sound."));
      a ? setTimeout(c, 30) : c();
    }
    Zl();
    var s = dk();
    lt(s, 5, () => n, (a) => a, (a, c) => {
      const u = dm(() => os[o(c)]);
      var f = uk(), h = P(f), g = A(h);
      Vt(g);
      var v = A(g, 2), y = P(v, true);
      S(v), S(f), ve((_) => {
        he(f, "title", `${o(u).label ?? ""} of every voice, ${o(u).min ?? ""} to ${o(u).max ?? ""}; ${o(u).normal ?? ""} is normal. Double-click to set it back.`), oe(h, `${o(u).label ?? ""} `), he(g, "min", o(u).min), he(g, "max", o(u).max), he(g, "step", o(u).step), Vn(g, Pt[o(c)]), oe(y, _);
      }, [
        () => Pt[o(c)].toFixed(2)
      ]), se("input", g, (_) => Tu(o(c), Number(_.currentTarget.value))), se("change", g, r), se("dblclick", g, () => {
        Tu(o(c), o(u).normal), r();
      }), V(a, f);
    }), S(s), V(t, s), kt();
  }
  rn([
    "input",
    "change",
    "dblclick"
  ]);
  var hk = ae('<span class="status svelte-2nsgm5"> </span>'), pk = ae(`<div class="sound-settings" data-part="sound-settings" data-panel-body="sound" role="group" aria-label="Sound and speech"><section class="group"><h3 class="group-title">Effects</h3> <div class="indent stack svelte-2nsgm5"><label class="check svelte-2nsgm5"><input type="checkbox"/> Play sound effects</label> <label title="Polite Canadian sorrow: off, a refusal is a quiet boop instead"><input type="checkbox"/> Say "Sorry" when a tool can't</label> <label><span>Volume:</span> <input type="range" min="0" max="1" step="0.05" class="svelte-2nsgm5"/></label></div></section> <section class="group"><h3 class="group-title">Speech</h3> <div class="indent stack svelte-2nsgm5"><label class="check svelte-2nsgm5"><input type="checkbox"/> Speak names of tools and pie items</label> <label><span>Disabled items:</span> <input type="range" min="0" max="1" step="0.05" title="How loud the names of items you cannot choose are" class="svelte-2nsgm5"/></label> <fieldset class="source svelte-2nsgm5"><legend class="svelte-2nsgm5">Spoken with:</legend> <label class="check indent svelte-2nsgm5"><input type="radio" name="speech-source" value="custom"/> Recordings, else the synthesizer</label> <label class="check indent svelte-2nsgm5"><input type="radio" name="speech-source" value="synth"/> The synthesizer only</label></fieldset> <div class="try indent svelte-2nsgm5"><button type="button">Try it</button> <!></div></div></section> <section class="group"><h3 class="group-title">Voice</h3> <div class="indent stack voice svelte-2nsgm5"><!> <!></div></section></div>`);
  function mk(t, e) {
    _t(e, false), Zl();
    var n = pk(), r = P(n), s = A(P(r), 2), a = P(s), c = P(a);
    Vt(c), nn(), S(a);
    var u = A(a, 2);
    let f;
    var h = P(u);
    Vt(h), nn(), S(u);
    var g = A(u, 2);
    let v;
    var y = A(P(g), 2);
    Vt(y), S(g), S(s), S(r);
    var _ = A(r, 2), x = A(P(_), 2), m = P(x), T = P(m);
    Vt(T), nn(), S(m);
    var L = A(m, 2);
    let k;
    var D = A(P(L), 2);
    Vt(D), S(L);
    var M = A(L, 2), I = A(P(M), 2), N = P(I);
    Vt(N), nn(), S(I);
    var B = A(I, 2), z = P(B);
    Vt(z), nn(), S(B), S(M);
    var pe = A(M, 2), be = P(pe), ke = A(be, 2);
    {
      var te = (G) => {
        var ce = hk(), Se = P(ce, true);
        S(ce), ve(() => oe(Se, mr.last)), V(G, ce);
      };
      Le(ke, (G) => {
        mr.last && G(te);
      });
    }
    S(pe), S(x), S(_);
    var me = A(_, 2), ie = A(P(me), 2), Z = P(ie);
    ck(Z, {
      sample: "Residential"
    });
    var _e2 = A(Z, 2);
    fk(_e2, {}), S(ie), S(me), S(n), ve(() => {
      Un(c, Ht.effects), f = et(u, 1, "check svelte-2nsgm5", null, f, {
        off: !Ht.effects
      }), Un(h, Ht.sorry), h.disabled = !Ht.effects, v = et(g, 1, "slider svelte-2nsgm5", null, v, {
        off: !Ht.effects
      }), Vn(y, Ht.volume), y.disabled = !Ht.effects, Un(T, Ht.speech), k = et(L, 1, "slider svelte-2nsgm5", null, k, {
        off: !Ht.speech
      }), Vn(D, Ht.disabledVolume), D.disabled = !Ht.speech, M.disabled = !Ht.speech, Un(N, Ht.speechSource === "custom"), Un(z, Ht.speechSource === "synth"), be.disabled = !Ht.speech;
    }), se("change", c, (G) => Gr({
      effects: G.currentTarget.checked
    })), se("change", h, (G) => Gr({
      sorry: G.currentTarget.checked
    })), se("input", y, (G) => Gr({
      volume: Number(G.currentTarget.value)
    })), se("change", T, (G) => Gr({
      speech: G.currentTarget.checked
    })), se("input", D, (G) => Gr({
      disabledVolume: Number(G.currentTarget.value)
    })), se("change", N, () => Gr({
      speechSource: "custom"
    })), se("change", z, () => Gr({
      speechSource: "synth"
    })), se("click", be, function(...G) {
      sv == null ? void 0 : sv.apply(this, G);
    }), V(t, n), kt();
  }
  rn([
    "change",
    "input",
    "click"
  ]);
  var gk = ae('<li class="svelte-3b2j92"><a target="_blank" rel="noopener" class="svelte-3b2j92"> </a> <span class="svelte-3b2j92"> </span></li>'), vk = ae('<section class="svelte-3b2j92"><h3 class="svelte-3b2j92"> </h3> <p class="for svelte-3b2j92"> </p> <ul class="svelte-3b2j92"></ul></section>'), yk = ae(`<div class="about svelte-3b2j92"><p class="lead svelte-3b2j92">Micropolis is SimCity's own simulator. Will Wright designed SimCity at Maxis in 1989; Electronic Arts released its code under the GPL in 2008,
		as Micropolis, for the One Laptop per Child project. Don Hopkins made this web edition: the engine compiled to WebAssembly, with pie menus,
		panels and speech.</p> <p class="credits svelte-3b2j92"><b>Simulation:</b> Will Wright. <b>Unix version, interface, multi-player:</b> Don Hopkins. <b>Code cleanup and documentation:</b> Albert Hofkamp. <b>Graphic and multi-player game design:</b> Tom Tjon a Loi. <b>Motherboard tiles:</b> Corey Jackson. <a target="_blank" rel="noopener" class="svelte-3b2j92">Everyone else</a>.</p> <!> <p class="support svelte-3b2j92">Micropolis is free software. <a href="https://www.patreon.com/DonHopkins" target="_blank" rel="noopener noreferrer" class="svelte-3b2j92">Support its work on Patreon</a>.</p></div>`);
  function bk(t, e) {
    _t(e, false);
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
    Zl();
    var s = yk(), a = A(P(s), 2), c = A(P(a), 10);
    nn(), S(a);
    var u = A(a, 2);
    lt(u, 1, () => r, (f) => f.title, (f, h) => {
      var g = vk(), v = P(g), y = P(v, true);
      S(v);
      var _ = A(v, 2), x = P(_, true);
      S(_);
      var m = A(_, 2);
      lt(m, 5, () => o(h).links, (T) => T.href, (T, L) => {
        var k = gk(), D = P(k), M = P(D, true);
        S(D);
        var I = A(D, 2), N = P(I, true);
        S(I), S(k), ve((B) => {
          he(D, "href", B), oe(M, o(L).label), oe(N, o(L).about);
        }, [
          () => o(L).href.startsWith("/") ? qn(o(L).href) : o(L).href
        ]), V(T, k);
      }), S(m), S(g), ve(() => {
        oe(y, o(h).title), oe(x, o(h).for);
      }), V(f, g);
    }), nn(2), S(s), ve((f) => he(c, "href", f), [
      () => qn("/manual/credits.html")
    ]), V(t, s), kt();
  }
  var wk = ae('<label class="svelte-176qx86"><input type="radio" name="zap-edges"/> <span> <small class="svelte-176qx86"> </small></span></label>'), _k = ae('<div class="controls svelte-176qx86"><label class="slider svelte-176qx86"><span class="name">Flow: added at every tile, every step</span> <output class="svelte-176qx86"> </output> <button type="button" class="dice svelte-176qx86" aria-label="A random flow">\u{1F3B2}</button> <input type="range" step="1" class="svelte-176qx86"/> <span class="ends svelte-176qx86" aria-hidden="true"><span> </span><button type="button" class="svelte-176qx86">0</button><span> </span></span></label> <label class="slider svelte-176qx86"><span class="name">Tile map offset: shifts every tile number</span> <output class="svelte-176qx86"> </output> <button type="button" class="dice svelte-176qx86" aria-label="A random offset">\u{1F3B2}</button> <input type="range" min="0" step="1" class="svelte-176qx86"/></label> <label class="slider svelte-176qx86"><span class="name">Speed: steps each tick</span> <output class="svelte-176qx86"> </output> <span></span> <input type="range" min="1" step="1" class="svelte-176qx86"/></label> <fieldset class="edges svelte-176qx86"><legend>Edges</legend> <!></fieldset></div>'), kk = ae('<div><div class="head svelte-176qx86"><button type="button"> </button> <span class="about svelte-176qx86"> </span></div> <!></div>'), Sk = ae('<button type="button" class="svelte-176qx86"> </button>'), Tk = ae('<p class="said svelte-176qx86" role="status"> </p>'), xk = ae(`<div data-panel-body="egg"><p class="warn svelte-176qx86">Most of these change the city for good. Save it first in the City panel if you want it back.</p> <section class="group"><h3 class="group-title">Zap</h3> <!></section> <section class="group"><h3 class="group-title">Money</h3> <div class="row svelte-176qx86"><button type="button" class="fund svelte-176qx86">FUND</button> <span class="about svelte-176qx86">SimCity's own cheat, typed on its map: $10,000, and one time in four an earthquake to pay for it</span></div> <div class="gifts svelte-176qx86"></div></section> <section class="group"><h3 class="group-title">Mayhem</h3> <div class="row svelte-176qx86"><button type="button" class="svelte-176qx86">All Disasters</button> <span class="about svelte-176qx86">The monster, fire, flood, meltdown, tornado and earthquake, at once</span></div> <div class="row svelte-176qx86"><button type="button">Mega Earthquake</button> <span class="about svelte-176qx86">Rises, pounds and falls, scattering fires as it shakes; at full energy nothing solid is left. Press it again to stop it at once</span></div> <div class="quake svelte-176qx86"><label class="slider svelte-176qx86"><span class="name">Energy: how hard it shakes, and how much falls</span> <output class="svelte-176qx86"> </output> <span></span> <input type="range" min="1" max="10" step="1" class="svelte-176qx86"/></label> <label class="slider svelte-176qx86"><span class="name">Duration</span> <output class="svelte-176qx86"> </output> <span></span> <input type="range" min="3" max="30" step="1" class="svelte-176qx86"/></label></div></section> <!></div>`);
  function Ek(t, e) {
    _t(e, true);
    const n = (G) => {
      var ce = _k(), Se = P(ce), Ce = A(P(Se), 2), we = P(Ce);
      S(Ce);
      var q = A(Ce, 2);
      Hn(q, (Ue, ze) => Qn == null ? void 0 : Qn(Ue, ze), () => "A random flow");
      var re = A(q, 2);
      Vt(re);
      var Te = A(re, 2), Ee = P(Te), le = P(Ee);
      S(Ee);
      var Ne = A(Ee), Ve = A(Ne), Ye = P(Ve);
      S(Ve), S(Te), S(Se);
      var Q = A(Se, 2), U = A(P(Q), 2), ne = P(U, true);
      S(U);
      var Y = A(U, 2);
      Hn(Y, (Ue, ze) => Qn == null ? void 0 : Qn(Ue, ze), () => "A random offset");
      var Oe = A(Y, 2);
      Vt(Oe), S(Q);
      var Ie = A(Q, 2), dt = A(P(Ie), 2), J = P(dt, true);
      S(dt);
      var fe = A(dt, 4);
      Vt(fe), S(Ie);
      var j = A(Ie, 2), qe = A(P(j), 2);
      lt(qe, 17, () => Mi, (Ue) => Ue.id, (Ue, ze) => {
        var Je = wk(), Ze = P(Je);
        Vt(Ze);
        var X = A(Ze, 2), Ae = P(X, true), He = A(Ae), je = P(He, true);
        S(He), S(X), S(Je), ve(() => {
          Un(Ze, o(r).edges === o(ze).id), oe(Ae, o(ze).label), oe(je, o(ze).about);
        }), se("change", Ze, () => c("egg.edges", {
          edges: o(ze).id
        })), V(Ue, Je);
      }), S(j), S(ce), ve(() => {
        oe(we, `${o(r).flow > 0 ? "+" : ""}${o(r).flow ?? ""}`), he(re, "min", -xs), he(re, "max", xs), Vn(re, o(r).flow), oe(le, `\u2212${xs}`), oe(Ye, `+${xs}`), oe(ne, o(r).offset), he(Oe, "max", di - 1), Vn(Oe, o(r).offset), oe(J, o(r).steps), he(fe, "max", af), Vn(fe, o(r).steps);
      }), se("click", q, f), se("input", re, (Ue) => c("egg.flow", {
        flow: Number(Ue.currentTarget.value)
      })), se("click", Ne, () => c("egg.flow", {
        flow: 0
      })), se("click", Y, h), se("input", Oe, (Ue) => c("egg.offset", {
        offset: Number(Ue.currentTarget.value)
      })), se("input", fe, (Ue) => c("egg.steps", {
        steps: Number(Ue.currentTarget.value)
      })), V(G, ce);
    };
    let r = K(Lt({
      ...mt
    }));
    ht(() => yb((G) => C(r, G, true))), ht(() => bb(ee.simulator));
    let s = K("");
    const a = [
      "An apology.",
      "Nothing in physics can stop an earthquake halfway, and we regret any impression to the contrary. Press this button again while it shakes and the earthquake stops at once, as if nothing had happened, except for everything it broke and set on fire.",
      'We make this concession to reality for the sake of usability and accessibility. As Will Wright said of SimCity, "I just kind of optimized for game play."',
      "Any suggestion that a ruler who promises total annihilation, starts it, calls it off halfway and declares a great victory has anything to do with President Trump's war in Iran is fake news. Totally false. Very unfair. Many people are saying so. Nobody has ever stopped an earthquake better."
    ].join(`

`), c = async (G, ce = {}) => {
      const Se = await qt.dispatch(G, {
        source: "panel",
        args: ce
      });
      C(s, Se.message ?? "", true);
    }, u = (G) => c("egg.zap", {
      rule: G
    }), f = () => c("egg.flow", {
      flow: Math.round((Math.random() * 2 - 1) * (Math.random() < 0.75 ? 4 : 100))
    }), h = () => c("egg.offset", {
      offset: Math.floor(Math.random() * di)
    });
    var g = xk(), v = A(P(g), 2), y = A(P(v), 2);
    lt(y, 17, () => of, (G) => G.id, (G, ce) => {
      const Se = ye(() => o(r).melting && o(r).rule === o(ce).id);
      var Ce = kk(), we = P(Ce), q = P(we), re = P(q, true);
      S(q);
      var Te = A(q, 2), Ee = P(Te, true);
      S(Te), S(we);
      var le = A(we, 2);
      {
        var Ne = (Ve) => {
          n(Ve);
        };
        Le(le, (Ve) => {
          o(Se) && Ve(Ne);
        });
      }
      S(Ce), ve(() => {
        et(Ce, 1, pr([
          "rule",
          {
            on: o(Se)
          }
        ]), "svelte-176qx86"), et(q, 1, pr([
          "go",
          {
            stop: o(Se)
          }
        ]), "svelte-176qx86"), he(q, "aria-label", o(Se) ? "Stop the zap and go back to simulating the city" : o(ce).label), oe(re, o(Se) ? "Stop" : o(ce).label), oe(Ee, o(ce).about);
      }), se("click", q, () => o(Se) ? c("egg.stop") : u(o(ce).id)), V(G, Ce);
    }), S(v);
    var _ = A(v, 2), x = A(P(_), 2), m = P(x);
    nn(2), S(x);
    var T = A(x, 2);
    lt(T, 20, () => Ab, (G) => G, (G, ce) => {
      var Se = Sk(), Ce = P(Se);
      S(Se), Hn(Se, (we, q) => Qn == null ? void 0 : Qn(we, q), () => "No strings attached"), ve((we) => oe(Ce, `+$${we ?? ""}`), [
        () => ce.toLocaleString()
      ]), se("click", Se, () => c("egg.money", {
        amount: ce
      })), V(G, Se);
    }), S(T), S(_);
    var L = A(_, 2), k = A(P(L), 2), D = P(k);
    nn(2), S(k);
    var M = A(k, 2), I = P(M);
    nn(2), S(M);
    var N = A(M, 2), B = P(N), z = A(P(B), 2), pe = P(z, true);
    S(z);
    var be = A(z, 4);
    Vt(be), S(B);
    var ke = A(B, 2), te = A(P(ke), 2), me = P(te);
    S(te);
    var ie = A(te, 4);
    Vt(ie), S(ke), S(N), S(L);
    var Z = A(L, 2);
    {
      var _e2 = (G) => {
        var ce = Tk(), Se = P(ce, true);
        S(ce), ve(() => oe(Se, o(s))), V(G, ce);
      };
      Le(Z, (G) => {
        o(s) && G(_e2);
      });
    }
    S(g), ve(() => {
      et(I, 1, pr([
        "mega",
        {
          quaking: o(r).quaking
        }
      ]), "svelte-176qx86"), he(I, "title", a), oe(pe, o(r).quakeEnergy), Vn(be, o(r).quakeEnergy), oe(me, `${o(r).quakeSeconds ?? ""} s`), Vn(ie, o(r).quakeSeconds);
    }), se("click", m, () => c("egg.fund")), se("click", D, () => c("egg.all-disasters")), se("click", I, () => c(o(r).quaking ? "egg.stop-quake" : "egg.mega-quake")), se("input", be, (G) => c("egg.quake-energy", {
      energy: Number(G.currentTarget.value)
    })), se("input", ie, (G) => c("egg.quake-duration", {
      seconds: Number(G.currentTarget.value)
    })), V(t, g), kt();
  }
  rn([
    "click",
    "input",
    "change"
  ]);
  const Xr = {
    map: {
      id: "map",
      title: "Map",
      about: "The whole city small, with overlays",
      body: Q_
    },
    city: {
      id: "city",
      title: "City",
      about: "Save, load, download and start cities",
      body: t_
    },
    speed: {
      id: "speed",
      title: "Speed",
      about: "How fast time goes, and pause",
      body: b_
    },
    demand: {
      id: "demand",
      title: "Demand",
      about: "What the city wants built next",
      body: hf
    },
    budget: {
      id: "budget",
      title: "Budget",
      about: "Taxes and what the city spends",
      body: u0
    },
    evaluation: {
      id: "evaluation",
      title: "Evaluation",
      about: `How the city is doing,
and what people think`,
      body: P_
    },
    graph: {
      id: "graph",
      title: "Graphs",
      about: "The city over ten or 120 years",
      body: $_
    },
    notice: {
      id: "notice",
      title: "Notice",
      about: "The latest news, with a live view of it",
      body: ok
    },
    messages: {
      id: "messages",
      title: "Messages",
      about: "Everything the city has said",
      body: Y_
    },
    options: {
      id: "options",
      title: "Options",
      about: "The city options, tile set and level",
      body: g_
    },
    disasters: {
      id: "disasters",
      title: "Disasters",
      about: "Make one happen, if you dare",
      body: a_
    },
    sound: {
      id: "sound",
      title: "Sound",
      about: "Sounds, speech and the voice",
      body: mk
    },
    egg: {
      id: "egg",
      title: "Eggs",
      about: "Hidden things: zaps, money cheats, mayhem",
      body: Ek
    },
    about: {
      id: "about",
      title: "About",
      about: "Who made Micropolis, and where to read more",
      body: bk
    }
  };
  var Ak = ae('<div class="release svelte-f6d2vr" role="status">Release<br/>to<br/> </div>'), Pk = ae('<button type="button" class="chip svelte-f6d2vr"> </button>'), Mk = ae('<div role="status"> </div>'), Ck = ae(`<section><header role="button" tabindex="0" aria-haspopup="menu" title="Press for the panel's pie: up, down, top, bottom, fit, close" class="svelte-f6d2vr"><h2 class="svelte-f6d2vr"> </h2> <button type="button" class="close svelte-f6d2vr" title="Close">\xD7</button></header> <div><!></div> <div class="edge svelte-f6d2vr" role="separator" aria-orientation="horizontal" title="Drag to resize; double-click for its own height"></div></section>`), Rk = ae('<aside><!> <div role="separator" aria-orientation="vertical" aria-label="Resize panels"></div> <nav aria-label="Panels" data-shake=""><span class="corner svelte-f6d2vr" aria-hidden="true"></span> <button type="button" class="pie-button svelte-f6d2vr" aria-label="Open the panel pie">\u{1F967}</button> <!></nav> <!> <div role="separator" aria-orientation="horizontal" aria-label="Make the panel buttons shorter or taller" title="Click to hide the panel buttons or bring them back; drag to make them shorter or taller"></div> <div><!> <div class="panels-space svelte-f6d2vr" aria-hidden="true">Click here for the menu of panels</div></div></aside>'), Lk = ae('<div role="separator" aria-orientation="vertical" aria-label="Pull out the panels" title="Pull out the panels"></div> <!> <button type="button" class="toggle svelte-f6d2vr" data-shake=""> </button> <!> <!>', 1);
  function Ik(t, e) {
    _t(e, true);
    let n = K(null);
    ht(() => {
      vw() && gr(() => Ds("budget"));
    });
    let r = K(null);
    ht(() => {
      const U = No.panel;
      No.at, U && bi().then(() => {
        var _a2;
        const ne = (_a2 = o(n)) == null ? void 0 : _a2.querySelector(`[data-stack-panel="${U}"]`);
        ne == null ? void 0 : ne.scrollIntoView({
          block: "nearest",
          behavior: "smooth"
        }), ne == null ? void 0 : ne.animate([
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
        }), C(r, U, true), setTimeout(() => C(r, null), 1200);
      });
    });
    const s = "micropolis-strip-height";
    function a() {
      try {
        const U = Number(localStorage.getItem(s));
        return localStorage.getItem(s) !== null && Number.isFinite(U) && U >= 0 ? U : null;
      } catch {
        return null;
      }
    }
    let c = K(Lt(a())), u = K(null), f = K(false);
    function h(U) {
      C(c, U === null ? null : Math.max(0, Math.round(U)), true);
      try {
        o(c) === null ? localStorage.removeItem(s) : localStorage.setItem(s, String(o(c)));
      } catch {
      }
    }
    let g = K(null);
    function v(U) {
      if (U.button !== 0 || !o(u)) return;
      U.preventDefault();
      const ne = U.currentTarget;
      ne.setPointerCapture(U.pointerId), C(f, true);
      const Y = U.clientY, Oe = o(u).getBoundingClientRect().height, Ie = o(u).scrollHeight;
      C(g, o(c) === 0 ? "open" : "close", true);
      let dt = false;
      const J = (j) => {
        if (!dt && Math.abs(j.clientY - Y) < 4) return;
        dt = true, C(g, null);
        const qe = Oe + (j.clientY - Y);
        h(qe >= Ie ? null : qe);
      }, fe = () => {
        o(g) === "close" ? h(0) : o(g) === "open" && h(null), C(g, null), C(f, false), ne.removeEventListener("pointermove", J), ne.removeEventListener("pointerup", fe), ne.removeEventListener("pointercancel", fe);
      };
      ne.addEventListener("pointermove", J), ne.addEventListener("pointerup", fe), ne.addEventListener("pointercancel", fe);
    }
    const y = ye(() => o(c) !== null && o(c) < 30);
    let _ = K(null);
    ht(() => (qu({
      get: () => {
        var _a2;
        return ((_a2 = o(_)) == null ? void 0 : _a2.scrollTop) ?? 0;
      },
      set: (U) => {
        var _a2;
        return (_a2 = o(_)) == null ? void 0 : _a2.scrollTo({
          top: U,
          behavior: "smooth"
        });
      }
    }), () => qu(null)));
    let x = K(null);
    function m(U) {
      var _a2;
      const ne = Nl(U, -1) < 0, Y = Nl(U, 1) < 0, Oe = ft.entries.findIndex((ze) => ze.panel === U), Ie = (ze, Je, Ze, X) => ({
        label: ze,
        action: Je,
        about: Ze ? `${X}
${Ze}` : X,
        ...Ze ? {
          disabled: true
        } : {}
      }), dt = ne && `Already at the top;
move a panel above it first`, J = Y && `Already at the bottom;
move a panel below it first`, fe = k(U), j = (_a2 = ft.entries[Oe]) == null ? void 0 : _a2.height, qe = (ze) => j !== void 0 && Math.abs(j - ze) <= 2, Ue = ls({
        count: 4,
        first: 0,
        clockwise: true,
        label: "Size",
        note: "Make this panel bigger or smaller"
      }, [
        Ie("Big", "big", qe(fe.big) && `Already big;
Small or Own size makes it shorter`, "Taller, to see more of it"),
        Ie("Own size", "fit", j === void 0 && `Already its own height;
Big or Small changes it`, "Back to its own height"),
        Ie("Small", "small", qe(fe.small) && `Already small;
Big or Own size makes it taller`, "Shorter, to make room for others"),
        void 0
      ]);
      return ls({
        count: 8,
        first: 0,
        clockwise: true,
        label: Xr[U].title,
        note: `${Xr[U].about}
Move it, size it, or close it`
      }, [
        Ie("Up", "up", dt, "Up past the panel above"),
        Ie("Close", "close", false, "Close this panel"),
        {
          label: "Size",
          about: "Big, small, or its own size",
          submenu: Ue
        },
        void 0,
        Ie("Down", "down", J, "Down past the panel below"),
        Ie("Bottom", "bottom", J, "To the bottom of the stack"),
        {
          label: "Panels",
          about: "Open or close any panel",
          submenu: o(_e2)
        },
        Ie("Top", "top", dt, "To the top of the stack")
      ]);
    }
    const T = {};
    function L(U) {
      var _a2;
      return ((_a2 = o(n)) == null ? void 0 : _a2.querySelector(`[data-stack-panel="${U}"] .body`)) ?? null;
    }
    function k(U) {
      const ne = L(U), Y = ft.entries.find((Ie) => Ie.panel === U);
      ne && (Y == null ? void 0 : Y.height) === void 0 && (T[U] = ne.getBoundingClientRect().height);
      const Oe = T[U] ?? (Y == null ? void 0 : Y.height) ?? 200;
      return {
        own: Oe,
        big: Math.round(Math.min(bf, Oe * 1.75)),
        small: Math.round(Math.max(yf + 20, Oe * 0.5))
      };
    }
    function D(U) {
      bi().then(() => {
        var _a2, _b2;
        return (_b2 = (_a2 = o(n)) == null ? void 0 : _a2.querySelector(`[data-stack-panel="${U}"]`)) == null ? void 0 : _b2.scrollIntoView({
          block: "nearest",
          behavior: "smooth"
        });
      });
    }
    ht(() => {
      if (o(x)) return Uo();
    });
    function M(U, ne) {
      U.button !== 0 && U.button !== 2 || U.target.closest("button") || (U.preventDefault(), U.currentTarget.setPointerCapture(U.pointerId), C(x, {
        id: ne,
        pie: m(ne),
        at: {
          x: U.clientX,
          y: U.clientY
        },
        pressed: true
      }, true));
    }
    function I(U, ne) {
      if (U.key !== "Enter" && U.key !== " " || U.target !== U.currentTarget) return;
      U.preventDefault();
      const Y = U.currentTarget.getBoundingClientRect();
      C(x, {
        id: ne,
        pie: m(ne),
        at: {
          x: Y.left + Y.width / 2,
          y: Y.top + Y.height / 2
        },
        pressed: false
      }, true);
    }
    function N(U, ne) {
      var _a2;
      const Y = (_a2 = o(x)) == null ? void 0 : _a2.id;
      if (C(x, null), !(!Y || typeof (ne == null ? void 0 : ne.action) != "string")) switch (Ro(), ne.action) {
        case "up":
          zu(Y, -1);
          break;
        case "down":
          zu(Y, 1);
          break;
        case "top":
          Hu(Y, "top");
          break;
        case "bottom":
          Hu(Y, "bottom");
          break;
        case "fit":
          es(Y, null), D(Y);
          break;
        case "big":
          es(Y, k(Y).big), D(Y);
          break;
        case "small":
          es(Y, k(Y).small), D(Y);
          break;
        default:
          ne.action.startsWith("toggle:") && za(ne.action.slice(7));
        case "close":
          Ti(Y, false);
          break;
      }
    }
    function B() {
      C(x, null), Lo();
    }
    function z(U, ne) {
      var _a2;
      const Y = U.currentTarget, Oe = (_a2 = Y.parentElement) == null ? void 0 : _a2.querySelector(".body");
      if (!Oe) return;
      U.preventDefault(), Y.setPointerCapture(U.pointerId);
      const Ie = U.clientY, dt = Oe.getBoundingClientRect().height, J = (j) => es(ne, dt + (j.clientY - Ie)), fe = () => {
        Y.removeEventListener("pointermove", J), Y.removeEventListener("pointerup", fe);
      };
      Y.addEventListener("pointermove", J), Y.addEventListener("pointerup", fe);
    }
    const pe = 60, be = 6;
    let ke = K(null), te = K(false);
    function me(U, ne = false) {
      C(te, true);
      const Y = U.currentTarget;
      Y.setPointerCapture(U.pointerId);
      const Oe = U.clientX, Ie = U.clientY, dt = ft.width, J = dt <= Ts && !ne;
      C(ke, J ? "close" : null, true);
      let fe = false;
      const j = (Ue) => {
        if (!fe && Math.abs(Ue.clientX - Oe) < 4) return;
        fe = true;
        const ze = dt + (Oe - Ue.clientX);
        C(ke, J ? ze > Ts + be ? null : "close" : ze < Ts - pe ? "close" : null, true), Zi(ze);
      }, qe = () => {
        Y.removeEventListener("pointermove", j), Y.removeEventListener("pointerup", qe), Y.removeEventListener("pointercancel", qe), o(ke) === "close" && (Zi(dt), po(false)), C(ke, null), C(te, false), ne && !fe && C(Z, {
          at: {
            x: Oe,
            y: Ie
          },
          pressed: false
        }, true);
      };
      Y.addEventListener("pointermove", j), Y.addEventListener("pointerup", qe), Y.addEventListener("pointercancel", qe);
    }
    function ie(U) {
      const ne = U.target;
      if (!(ne !== U.currentTarget && !ne.classList.contains("panels") && !ne.closest(".panels-space"))) {
        if (U.preventDefault(), U.button === 2) {
          U.currentTarget.setPointerCapture(U.pointerId), C(Z, {
            at: {
              x: U.clientX,
              y: U.clientY
            },
            pressed: true
          }, true);
          return;
        }
        U.button === 0 && me(U, true);
      }
    }
    let Z = K(null);
    const _e2 = ye(() => ls({
      count: ft.entries.length,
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
    }, ft.entries.map((U) => ({
      label: Xr[U.panel].title,
      action: `toggle:${U.panel}`,
      checked: U.open,
      about: `${U.open ? "Close" : "Open"} ${Xr[U.panel].title}
${Xr[U.panel].about}`
    }))));
    function G(U, ne) {
      C(Z, null), Ro();
      const Y = typeof (ne == null ? void 0 : ne.action) == "string" ? ne.action.replace(/^toggle:/, "") : "";
      Y && za(Y);
    }
    function ce() {
      C(Z, null), Lo();
    }
    ht(() => {
      if (o(Z)) return Uo();
    });
    function Se(U) {
      if (ft.shown) return;
      C(te, true);
      const ne = U.currentTarget;
      ne.setPointerCapture(U.pointerId);
      const Y = U.clientX;
      Zi(Ts), po(true), C(ke, "open");
      const Oe = (dt) => {
        Zi(Math.max(Ts, Y - dt.clientX));
      }, Ie = () => {
        ne.removeEventListener("pointermove", Oe), ne.removeEventListener("pointerup", Ie), ne.removeEventListener("pointercancel", Ie), C(ke, null), C(te, false);
      };
      ne.addEventListener("pointermove", Oe), ne.addEventListener("pointerup", Ie), ne.addEventListener("pointercancel", Ie);
    }
    var Ce = Lk(), we = gt(Ce);
    let q;
    var re = A(we, 2);
    {
      var Te = (U) => {
        var ne = Rk();
        let Y, Oe;
        var Ie = P(ne);
        {
          var dt = (Re) => {
            var $e = Ak(), ut = A(P($e), 4, true);
            S($e), ve(() => oe(ut, o(ke) === "open" ? "Open" : "Close")), V(Re, $e);
          };
          Le(Ie, (Re) => {
            o(ke) && Re(dt);
          });
        }
        var J = A(Ie, 2);
        let fe;
        var j = A(J, 2);
        let qe, Ue;
        var ze = A(P(j), 2);
        Hn(ze, (Re, $e) => Qn == null ? void 0 : Qn(Re, $e), () => `The panel pie: every panel around the pointer, checked when open. Flick toward one to open or close it.
\u2022 Click a panel's name here to open or close it.
\u2022 Press a panel's title bar for its own pie: move it, size it, close it.
\u2022 Drag this column's edge or empty background to make it wider; drag or click it closed for more map.
\u2022 Click the city's name, money, date or bars at the top to peek at a panel; click again to put it away.
\u2022 Right-click empty space here for this pie anywhere.`);
        var Je = A(ze, 2);
        lt(Je, 17, () => ft.entries, (Re) => Re.panel, (Re, $e) => {
          var ut = Pk(), Jt = P(ut, true);
          S(ut), ve(() => {
            he(ut, "aria-pressed", o($e).open), oe(Jt, Xr[o($e).panel].title);
          }), se("click", ut, () => za(o($e).panel)), V(Re, ut);
        }), S(j), ln(j, (Re) => C(u, Re), () => o(u));
        var Ze = A(j, 2);
        {
          var X = (Re) => {
            var $e = Mk();
            let ut;
            var Jt = P($e);
            S($e), ve(() => {
              ut = et($e, 1, "strip-release svelte-f6d2vr", null, ut, {
                opening: o(g) === "open"
              }), oe(Jt, `Release to ${o(g) === "open" ? "Open" : "Close"}`);
            }), V(Re, $e);
          };
          Le(Ze, (Re) => {
            o(g) && Re(X);
          });
        }
        var Ae = A(Ze, 2);
        let He;
        var je = A(Ae, 2);
        let ct;
        var wt = P(je);
        lt(wt, 19, () => ft.entries, (Re) => Re.panel, (Re, $e) => {
          var ut = Bn(), Jt = gt(ut);
          {
            var yt = (sn) => {
              const It = ye(() => Xr[o($e).panel]);
              var Xt = Ck();
              let it;
              var dn = P(Xt), mn = P(dn), fn = P(mn, true);
              S(mn);
              var ot = A(mn, 2);
              S(dn);
              var Wt = A(dn, 2);
              let wn, on;
              var Wn = P(Wt);
              pm(Wn, () => o(It).body, (nt, Fe) => {
                Fe(nt, {});
              }), S(Wt);
              var gn = A(Wt, 2);
              S(Xt), ve(() => {
                it = et(Xt, 1, "panel svelte-f6d2vr", null, it, {
                  flash: o(r) === o($e).panel
                }), he(Xt, "data-shake", o($e).panel !== "egg" || void 0), he(Xt, "data-stack-panel", o($e).panel), he(Xt, "aria-label", o(It).title), he(dn, "aria-label", `${o(It).title ?? ""}: panel menu`), oe(fn, o(It).title), he(ot, "aria-label", `Close ${o(It).title ?? ""}`), wn = et(Wt, 1, "body svelte-f6d2vr", null, wn, {
                  sized: o($e).height !== void 0
                }), on = At(Wt, "", on, {
                  height: o($e).height !== void 0 ? `${o($e).height}px` : null
                }), he(gn, "aria-label", `Resize ${o(It).title ?? ""}`);
              }), se("pointerdown", dn, (nt) => M(nt, o($e).panel)), se("keydown", dn, (nt) => I(nt, o($e).panel)), se("contextmenu", dn, (nt) => nt.preventDefault()), se("click", ot, () => Ti(o($e).panel, false)), se("pointerdown", gn, (nt) => z(nt, o($e).panel)), se("dblclick", gn, () => es(o($e).panel, null)), V(sn, Xt);
            };
            Le(Jt, (sn) => {
              o($e).open && sn(yt);
            });
          }
          V(Re, ut);
        }), nn(2), S(je), ln(je, (Re) => C(_, Re), () => o(_)), S(ne), ln(ne, (Re) => C(n, Re), () => o(n)), ve(() => {
          Y = et(ne, 1, "stack svelte-f6d2vr", null, Y, {
            closing: o(ke) === "close",
            opening: o(ke) === "open"
          }), he(ne, "aria-label", `${ft.name ?? ""} panels`), Oe = At(ne, "", Oe, {
            width: `${ft.width ?? ""}px`
          }), fe = et(J, 1, "resize svelte-f6d2vr", null, fe, {
            active: o(te)
          }), qe = et(j, 1, "strip svelte-f6d2vr", null, qe, {
            hidden: o(c) === 0,
            releasing: o(g) === "close"
          }), Ue = At(j, "", Ue, {
            height: o(c) !== null ? `${o(c)}px` : null
          }), He = et(Ae, 1, "strip-edge svelte-f6d2vr", null, He, {
            active: o(f)
          }), ct = et(je, 1, "panels svelte-f6d2vr", null, ct, {
            "strip-low": o(y)
          });
        }), se("pointerdown", ne, ie), se("pointerdown", J, me), se("pointerdown", ze, (Re) => {
          Re.preventDefault(), Re.currentTarget.setPointerCapture(Re.pointerId), C(Z, {
            at: {
              x: Re.clientX,
              y: Re.clientY
            },
            pressed: true
          }, true);
        }), se("contextmenu", ze, (Re) => Re.preventDefault()), se("keydown", ze, (Re) => {
          if (Re.key !== "Enter" && Re.key !== " ") return;
          Re.preventDefault();
          const $e = Re.currentTarget.getBoundingClientRect();
          C(Z, {
            at: {
              x: $e.left + $e.width / 2,
              y: $e.top + $e.height / 2
            },
            pressed: false
          }, true);
        }), se("pointerdown", Ae, v), An("wheel", je, function(...Re) {
          ow == null ? void 0 : ow.apply(this, Re);
        }), V(U, ne);
      };
      Le(re, (U) => {
        ft.shown && U(Te);
      });
    }
    var Ee = A(re, 2), le = P(Ee, true);
    S(Ee);
    var Ne = A(Ee, 2);
    {
      var Ve = (U) => {
        {
          let ne = ye(() => $o && o(Z).pressed);
          Do(U, {
            get pie() {
              return o(_e2);
            },
            get at() {
              return o(Z).at;
            },
            get pressed() {
              return o(Z).pressed;
            },
            get lock() {
              return o(ne);
            },
            onchoose: G,
            oncancel: ce,
            onhighlight: (Y, Oe) => Co(Oe)
          });
        }
      };
      Le(Ne, (U) => {
        o(Z) && U(Ve);
      });
    }
    var Ye = A(Ne, 2);
    {
      var Q = (U) => {
        {
          let ne = ye(() => $o && o(x).pressed);
          Do(U, {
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
              return o(ne);
            },
            onchoose: N,
            oncancel: B,
            onhighlight: (Y, Oe) => Co(Oe)
          });
        }
      };
      Le(Ye, (U) => {
        o(x) && U(Q);
      });
    }
    ve(() => {
      q = et(we, 1, "grip svelte-f6d2vr", null, q, {
        active: o(te),
        open: ft.shown
      }), he(Ee, "aria-expanded", ft.shown), he(Ee, "title", ft.shown ? "Hide the panels" : "Show the panels"), he(Ee, "aria-label", ft.shown ? "Hide the panels" : "Show the panels"), oe(le, ft.shown ? "\xBB" : "\xAB");
    }), se("pointerdown", we, Se), se("click", Ee, () => po(!ft.shown)), V(t, Ce), kt();
  }
  rn([
    "pointerdown",
    "contextmenu",
    "keydown",
    "click",
    "dblclick"
  ]);
  var Ok = ae('<div class="release svelte-1dqac8y" role="status">Release<br/>to<br/> </div>'), Fk = ae('<div class="tool-group-label svelte-1dqac8y"> </div>'), Nk = ae('<button type="button"><span class="tool-key svelte-1dqac8y"> </span> <span class="tool-name svelte-1dqac8y"> </span> <span class="tool-price svelte-1dqac8y"> </span></button>'), Dk = ae("<!> <!>", 1), Uk = ae('<nav aria-label="City tools" data-shake=""><!> <div role="separator" aria-orientation="vertical" aria-label="Resize the tools" title="Drag to resize; double-click for its own width"></div> <h2><button type="button" class="pie-button svelte-1dqac8y" aria-label="Open the tool pie">\u{1F967}</button> Tools</h2> <div></div> <a class="support svelte-1dqac8y" href="https://www.patreon.com/DonHopkins" target="_blank" rel="noopener noreferrer" title="Don Hopkins on Patreon: Micropolis is free software"><span aria-hidden="true">\u{1F64F}</span> Please Support<br/>Free Software <span class="heart svelte-1dqac8y" aria-hidden="true">\u2665</span></a> <div class="info svelte-1dqac8y"><a target="_blank" rel="noopener" class="svelte-1dqac8y">About</a> <a target="_blank" rel="noopener" class="svelte-1dqac8y">License</a></div></nav>'), $k = ae('<div role="separator" aria-orientation="vertical" aria-label="Pull out the tools" title="Pull out the tools"></div> <button type="button" class="toggle svelte-1dqac8y" data-shake=""> </button> <!>', 1);
  function Bk(t, e) {
    _t(e, true);
    function n(N) {
      Rt.setActiveTool(N);
    }
    const r = 4, s = 6;
    let a = K(null), c = K(false), u = K(null), f = K(null), h = K(null), g = K(false), v = K(false);
    ht(() => {
      const N = o(f);
      if (!N) return;
      const B = () => {
        const pe = N.offsetWidth - N.clientWidth;
        if (C(g, pe <= 0 && N.scrollHeight > N.clientHeight, true), pe <= 0) {
          C(h, null);
          return;
        }
        const be = N.style.width;
        N.style.width = "max-content";
        const ke = N.getBoundingClientRect().width;
        N.style.width = be, C(h, Math.ceil(ke + pe), true);
      }, z = new ResizeObserver(B);
      return z.observe(N), B(), () => z.disconnect();
    });
    function y(N) {
      var _a2;
      C(c, true);
      const B = N.currentTarget;
      B.setPointerCapture(N.pointerId);
      const z = N.clientX, pe = tn.width, be = ((_a2 = o(u)) == null ? void 0 : _a2.getBoundingClientRect().width) ?? Fr, ke = be <= Fr + 1;
      C(a, ke ? "close" : null, true);
      const te = (ie) => {
        const Z = be + (ie.clientX - z);
        C(a, ke ? Z > Fr + s ? null : "close" : Z < Fr - r ? "close" : null, true), Ss(Z);
      }, me = () => {
        B.removeEventListener("pointermove", te), B.removeEventListener("pointerup", me), B.removeEventListener("pointercancel", me), o(a) === "close" && (Ss(pe), ho()), C(a, null), C(c, false);
      };
      B.addEventListener("pointermove", te), B.addEventListener("pointerup", me), B.addEventListener("pointercancel", me);
    }
    function _(N) {
      const B = N.target;
      N.button !== 0 || B !== N.currentTarget && !B.classList.contains("tools") || (N.preventDefault(), y(N));
    }
    function x(N) {
      if (tn.shown) return;
      C(c, true);
      const B = N.currentTarget;
      B.setPointerCapture(N.pointerId);
      const z = N.clientX;
      Ss(Fr), ho(), C(a, "open");
      const pe = (ke) => {
        Ss(Math.max(Fr, ke.clientX - z));
      }, be = () => {
        B.removeEventListener("pointermove", pe), B.removeEventListener("pointerup", be), B.removeEventListener("pointercancel", be), C(a, null), C(c, false);
      };
      B.addEventListener("pointermove", pe), B.addEventListener("pointerup", be), B.addEventListener("pointercancel", be);
    }
    var m = $k(), T = gt(m);
    let L;
    var k = A(T, 2), D = P(k, true);
    S(k);
    var M = A(k, 2);
    {
      var I = (N) => {
        var B = Uk();
        let z, pe;
        var be = P(B);
        {
          var ke = (re) => {
            var Te = Ok(), Ee = A(P(Te), 4, true);
            S(Te), ve(() => oe(Ee, o(a) === "open" ? "Open" : "Close")), V(re, Te);
          };
          Le(be, (re) => {
            o(a) && re(ke);
          });
        }
        var te = A(be, 2);
        let me;
        var ie = A(te, 2);
        let Z;
        var _e2 = P(ie);
        Hn(_e2, (re, Te) => Qn == null ? void 0 : Qn(re, Te), () => `The tool pie: every tool around the pointer. Press the right button anywhere on the map, flick toward a tool, let go.
\u2022 Shift-drag (or middle-drag) moves the map.
\u2022 Hold Ctrl to draw straight.
\u2022 Wheel zooms.
\u2022 Space pauses, 1 to 9 set the speed.
\u2022 Know the pie? Drag this palette's edge closed for more map. Press ? for every key.`), nn(), S(ie);
        var G = A(ie, 2);
        let ce;
        lt(G, 21, () => uc, (re) => re.id, (re, Te) => {
          var Ee = Dk(), le = gt(Ee);
          {
            var Ne = (Ye) => {
              var Q = Fk(), U = P(Q, true);
              S(Q), ve(() => oe(U, o(Te).label)), V(Ye, Q);
            };
            Le(le, (Ye) => {
              o(Te).label && Ye(Ne);
            });
          }
          var Ve = A(le, 2);
          lt(Ve, 17, () => o(Te).tools, (Ye) => Ye.id, (Ye, Q) => {
            var U = Nk();
            let ne;
            var Y = P(U), Oe = P(Y, true);
            S(Y);
            var Ie = A(Y, 2), dt = P(Ie, true);
            S(Ie);
            var J = A(Ie, 2), fe = P(J, true);
            S(J), S(U), ve((j, qe) => {
              ne = et(U, 1, "tool-item svelte-1dqac8y", null, ne, {
                active: Rt.activeToolId === o(Q).id
              }), U.disabled = o(Q).disabled, he(U, "title", j), oe(Oe, o(Q).shortcut ? `${o(Q).shortcut}:` : ""), oe(dt, o(Q).label), oe(fe, qe);
            }, [
              () => o(Q).disabled ? `${o(Q).label}: not yet` : `${o(Q).shortcut}: ${Wd(o(Q))}`,
              () => fc(o(Q))
            ]), se("click", U, () => n(o(Q).id)), V(Ye, U);
          }), V(re, Ee);
        }), S(G), ln(G, (re) => C(f, re), () => o(f));
        var Se = A(G, 2), Ce = A(Se, 2), we = P(Ce), q = A(we, 2);
        S(Ce), S(B), ln(B, (re) => C(u, re), () => o(u)), ve((re, Te) => {
          z = et(B, 1, "toolbar svelte-1dqac8y", null, z, {
            closing: o(a) === "close",
            opening: o(a) === "open",
            sized: tn.width !== null
          }), pe = At(B, "", pe, {
            width: tn.width !== null ? `${tn.width}px` : null,
            "min-width": tn.width === null && o(h) ? `${o(h)}px` : null
          }), me = et(te, 1, "resize svelte-1dqac8y", null, me, {
            active: o(c)
          }), Z = et(ie, 1, "title svelte-1dqac8y", null, Z, {
            under: o(v)
          }), ce = et(G, 1, "tools svelte-1dqac8y", null, ce, {
            "overlay-bar": o(g)
          }), he(we, "href", re), he(q, "href", Te);
        }, [
          () => qn("/about.html"),
          () => qn("/license.html")
        ]), se("pointerdown", B, _), se("pointerdown", te, y), se("dblclick", te, () => Ss(null)), se("pointerdown", _e2, (re) => {
          re.preventDefault(), re.currentTarget.setPointerCapture(re.pointerId), Wu(re.clientX, re.clientY);
        }), se("contextmenu", _e2, (re) => re.preventDefault()), se("keydown", _e2, (re) => {
          if (re.key !== "Enter" && re.key !== " ") return;
          re.preventDefault();
          const Te = re.currentTarget.getBoundingClientRect();
          Wu(Te.left + Te.width / 2, Te.top + Te.height / 2);
        }), An("scroll", G, (re) => C(v, re.currentTarget.scrollTop > 0)), se("click", Se, function(...re) {
          uv == null ? void 0 : uv.apply(this, re);
        }), V(N, B);
      };
      Le(M, (N) => {
        tn.shown && N(I);
      });
    }
    ve(() => {
      L = et(T, 1, "grip svelte-1dqac8y", null, L, {
        active: o(c),
        open: tn.shown
      }), he(k, "aria-expanded", tn.shown), he(k, "title", tn.shown ? "Hide the tools (the tool pie has them all)" : "Show the tools"), he(k, "aria-label", tn.shown ? "Hide the tools" : "Show the tools"), oe(D, tn.shown ? "\xAB" : "\xBB");
    }), se("pointerdown", T, x), se("click", k, function(...N) {
      ho == null ? void 0 : ho.apply(this, N);
    }), V(t, m), kt();
  }
  rn([
    "pointerdown",
    "click",
    "dblclick",
    "contextmenu",
    "keydown"
  ]);
  var Wk = ae('<span class="coords svelte-zc36ri"> </span>'), zk = ae('<div data-shake="" aria-live="polite" role="status"><button type="button" class="open svelte-zc36ri" title="Show in the side panel"><span class="message-text svelte-zc36ri"> </span> <!></button></div>');
  function Hk(t, e) {
    _t(e, true);
    function n() {
      const _ = ee.messageIndex;
      _ < 0 || (bh({
        index: _,
        important: ee.messageImportant
      }) && Jn.show(_) ? Ds("notice") : Ds("messages"));
    }
    const r = "Welcome to Micropolis.", s = ye(() => ee.messageIndex >= 0 ? Ns(ee.messageIndex) : r), a = ye(() => ee.messageIndex >= 0 && ee.messageX >= 0);
    var c = zk();
    let u;
    var f = P(c), h = P(f), g = P(h, true);
    S(h);
    var v = A(h, 2);
    {
      var y = (_) => {
        var x = Wk(), m = P(x);
        S(x), ve(() => oe(m, `(${ee.messageX ?? ""}, ${ee.messageY ?? ""})`)), V(_, x);
      };
      Le(v, (_) => {
        o(a) && _(y);
      });
    }
    S(f), S(c), ve(() => {
      u = et(c, 1, "message-bar svelte-zc36ri", null, u, {
        important: ee.messageImportant
      }), f.disabled = ee.messageIndex < 0, oe(g, o(s));
    }), se("click", f, n), V(t, c), kt();
  }
  rn([
    "click"
  ]);
  const hd = [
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
  ], qk = [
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
  ], pd = (t) => hd[t - 1] ?? hd[0], ni = (t) => qk[t - 1] ?? String(t);
  var Vk = ae('<div class="zone-panel svelte-149p5rt" data-shake="" role="dialog"><div class="zone-header svelte-149p5rt"><span class="zone-title svelte-149p5rt"> </span> <span class="zone-tile svelte-149p5rt"> </span> <button type="button" class="zone-close svelte-149p5rt">Close</button></div> <dl class="zone-stats svelte-149p5rt"><div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Density</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Land value</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Crime</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Pollution</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Growth</dt> <dd class="svelte-149p5rt"> </dd></div></dl></div>');
  function Yk(t, e) {
    _t(e, true);
    const n = ye(() => ee.zoneStatus);
    function r() {
      ee.clearZoneStatus();
    }
    var s = Bn(), a = gt(s);
    {
      var c = (u) => {
        var f = Vk(), h = P(f), g = P(h), v = P(g, true);
        S(g);
        var y = A(g, 2), _ = P(y);
        S(y);
        var x = A(y, 2);
        S(h);
        var m = A(h, 2), T = P(m), L = A(P(T), 2), k = P(L, true);
        S(L), S(T);
        var D = A(T, 2), M = A(P(D), 2), I = P(M, true);
        S(M), S(D);
        var N = A(D, 2), B = A(P(N), 2), z = P(B, true);
        S(B), S(N);
        var pe = A(N, 2), be = A(P(pe), 2), ke = P(be, true);
        S(be), S(pe);
        var te = A(pe, 2), me = A(P(te), 2), ie = P(me, true);
        S(me), S(te), S(m), S(f), ve((Z, _e2, G, ce, Se, Ce, we) => {
          he(f, "aria-label", `Zone query: ${Z ?? ""}`), oe(v, _e2), oe(_, `Tile ${o(n).x ?? ""}, ${o(n).y ?? ""}`), oe(k, G), oe(I, ce), oe(z, Se), oe(ke, Ce), oe(ie, we);
        }, [
          () => pd(o(n).tileCategory),
          () => pd(o(n).tileCategory),
          () => ni(o(n).populationDensity),
          () => ni(o(n).landValue),
          () => ni(o(n).crimeRate),
          () => ni(o(n).pollution),
          () => ni(o(n).growthRate)
        ]), se("click", x, r), V(u, f);
      };
      Le(a, (u) => {
        o(n).visible && Rt.activeToolId === "query" && u(c);
      });
    }
    V(t, s), kt();
  }
  rn([
    "click"
  ]);
  class jk {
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
    deposit(e, n, r, s, a, c, u = 6) {
      const [f, h] = this.worldToLayer(e, n), g = Math.max(1, u / this.scale), v = g * g, y = Math.max(0, Math.floor(f - g)), _ = Math.min(this.width - 1, Math.ceil(f + g)), x = Math.max(0, Math.floor(h - g)), m = Math.min(this.height - 1, Math.ceil(h + g));
      for (let T = x; T <= m; T++) for (let L = y; L <= _; L++) {
        const k = L - f, D = T - h;
        if (k * k + D * D > v) continue;
        const M = 1 - Math.sqrt(k * k + D * D) / g, I = (T * this.width + L) * 4, N = c * M;
        this.data[I] = Math.min(255, this.data[I] + r * N), this.data[I + 1] = Math.min(255, this.data[I + 1] + s * N), this.data[I + 2] = Math.min(255, this.data[I + 2] + a * N), this.data[I + 3] = Math.min(255, this.data[I + 3] + N * 255);
      }
    }
    depositHex(e, n, r, s, a) {
      const c = Gk(r);
      this.deposit(e, n, c[0], c[1], c[2], s, a);
    }
    fillFromTileGrid(e, n, r, s, a = 16, c = 16) {
      const u = Xk(e, n * r);
      for (let f = 0; f < this.height; f++) for (let h = 0; h < this.width; h++) {
        const g = (h + 0.5) * this.scale / a, v = (f + 0.5) * this.scale / c, y = Math.min(n - 1, Math.max(0, Math.floor(g))), _ = Math.min(r - 1, Math.max(0, Math.floor(v))), x = e[_ * n + y] ?? 0, m = u > 0 ? x / u : 0, [T, L, k, D] = s(m), M = (f * this.width + h) * 4;
        this.data[M] = T, this.data[M + 1] = L, this.data[M + 2] = k, this.data[M + 3] = D;
      }
    }
    smooth(e = 1) {
      for (let n = 0; n < e; n++) this.diffuse(1);
    }
    step() {
      this.diffuse(this.fade);
    }
    diffuse(e) {
      const { data: n, scratch: r, width: s, height: a, flow: c } = this;
      for (let u = 1; u < a - 1; u++) for (let f = 1; f < s - 1; f++) {
        const h = (u * s + f) * 4;
        for (let g = 0; g < 4; g++) {
          const v = h + g, y = (n[v - 4] + n[v + 4] + n[v - s * 4] + n[v + s * 4] + n[v]) / 5;
          r[v] = Math.min(255, y * c + n[v] * (1 - c) * e);
        }
      }
      n.set(r);
    }
    getCanvas() {
      return this.canvas || (this.canvas = document.createElement("canvas"), this.canvas.width = this.width, this.canvas.height = this.height, this.ctx = this.canvas.getContext("2d")), this.ctx && this.ctx.putImageData(this.createImageData(), 0, 0), this.canvas;
    }
    getPixelAlpha(e, n) {
      const r = Math.floor(e), s = Math.floor(n);
      return r < 0 || s < 0 || r >= this.width || s >= this.height ? 0 : this.data[(s * this.width + r) * 4 + 3];
    }
    getImageData() {
      return this.createImageData();
    }
    createImageData() {
      const e = new Uint8ClampedArray(this.data);
      return new ImageData(e, this.width, this.height);
    }
  }
  function Gk(t) {
    const e = t.replace("#", ""), n = parseInt(e.length === 3 ? e.split("").map((r) => r + r).join("") : e, 16);
    return [
      n >> 16 & 255,
      n >> 8 & 255,
      n & 255
    ];
  }
  function Xk(t, e) {
    let n = 0;
    for (let r = 0; r < e; r++) {
      const s = t[r] ?? 0;
      s > n && (n = s);
    }
    return n;
  }
  const Bs = /* @__PURE__ */ new Map();
  function Kk(t, e, n, r) {
    let s = Bs.get(t);
    return s || (s = {
      layer: new jk(t, {
        worldWidth: e,
        worldHeight: n,
        scale: 2,
        flow: (r == null ? void 0 : r.flow) ?? 0.4,
        fade: (r == null ? void 0 : r.fade) ?? 0.988
      }),
      blend: (r == null ? void 0 : r.blend) ?? "source-over",
      animate: r == null ? void 0 : r.animate
    }, Bs.set(t, s)), s.layer;
  }
  function Jk(t) {
    var _a2;
    return (_a2 = Bs.get(t)) == null ? void 0 : _a2.layer;
  }
  function Qk(t, e, n, r = "source-over") {
    const s = e.getCanvas(), a = n.screenToWorldPixel([
      0,
      0
    ]), c = n.screenToWorldPixel([
      n.screenWidth,
      n.screenHeight
    ]), u = Math.max(0, Math.min(a[0], c[0])), f = Math.max(0, Math.min(a[1], c[1])), h = Math.min(e.worldWidth, Math.max(a[0], c[0])), g = Math.min(e.worldHeight, Math.max(a[1], c[1])), v = Math.floor(u / e.scale), y = Math.floor(f / e.scale), _ = Math.max(1, Math.ceil((h - u) / e.scale)), x = Math.max(1, Math.ceil((g - f) / e.scale)), [m, T] = n.worldPixelToScreen([
      u,
      f
    ]), [L, k] = n.worldPixelToScreen([
      h,
      g
    ]), D = L - m, M = k - T;
    t.save(), t.globalCompositeOperation = r, t.drawImage(s, v, y, _, x, m, T, D, M), t.restore();
  }
  function Zk() {
    for (const t of Bs.values()) t.animate && t.layer.step();
  }
  function eS() {
    return [
      ...Bs.keys()
    ];
  }
  function tS(t) {
    var _a2;
    return ((_a2 = Bs.get(t)) == null ? void 0 : _a2.blend) ?? "source-over";
  }
  var nS = ae('<canvas class="atmospheric-layer-canvas svelte-kh3ffg" aria-hidden="true"></canvas>');
  function rS(t, e) {
    _t(e, true);
    let n = K(null);
    function r() {
      if (!o(n)) return;
      const c = o(n).getContext("2d");
      if (c) {
        c.clearRect(0, 0, o(n).width, o(n).height);
        for (const u of eS()) {
          const f = Jk(u);
          f && Qk(c, f, e.viewport, tS(u));
        }
      }
    }
    ht(() => {
      e.viewport.panX, e.viewport.panY, e.viewport.zoom, e.viewport.screenWidth, e.viewport.screenHeight, r();
    }), ht(() => {
      o(n) && (o(n).width = e.viewport.screenWidth, o(n).height = e.viewport.screenHeight, r());
    });
    var s = {
      refresh: r
    }, a = nS();
    return ln(a, (c) => C(n, c), () => o(n)), V(t, a), kt(s);
  }
  function sS(t, e) {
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
    const s = [];
    for (let a = 0; a < r.length; a++) {
      const c = r[a];
      if (!c || c.frame === 0) continue;
      const u = Ny(e, c.type);
      u && s.push({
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
    return s;
  }
  const md = {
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
  }, iS = 6, oS = 2;
  function _h(t, e, n, r) {
    const s = [];
    let a = e;
    const c = t.toUpperCase();
    for (const u of c) {
      const f = md[u] ?? md[" "];
      for (const h of f) {
        for (const [g, v] of h) s.push({
          x: a + g * r,
          y: n + v * r
        });
        if (s.length > 0) {
          const g = s[s.length - 1];
          s.push({
            x: g.x,
            y: g.y
          });
        }
      }
      a += (iS + oS) * r;
    }
    return s;
  }
  function kh(t, e) {
    const n = [];
    for (let r = 0; r < t.length - 1; r++) {
      const s = t[r], a = t[r + 1], c = a.x - s.x, u = a.y - s.y, f = Math.hypot(c, u);
      if (f < 0.5) continue;
      const h = Math.atan2(u, c), g = Math.max(1, Math.ceil(f / e));
      for (let v = 0; v < g; v++) {
        const y = v / g;
        n.push({
          x: s.x + c * y,
          y: s.y + u * y,
          heading: h
        });
      }
    }
    if (t.length > 0) {
      const r = t[t.length - 1], s = n[n.length - 1];
      n.push({
        x: r.x,
        y: r.y,
        heading: (s == null ? void 0 : s.heading) ?? 0
      });
    }
    return n;
  }
  const aS = [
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
  ], lS = "skywriting-smoke", oo = 14, cS = 0.55, uS = 8, dS = 2;
  let Sr = K(false), Tr = K(960), xr = K(320), Ms = K(0), Dc = K("#ff6688"), $r = K(false), Dn = K(null);
  const gd = /* @__PURE__ */ new Set();
  function Sh() {
    const t = ee.wasmModule, e = 16;
    return {
      w: ((t == null ? void 0 : t.WORLD_W) ?? 120) * e,
      h: ((t == null ? void 0 : t.WORLD_H) ?? 100) * e
    };
  }
  function fS() {
    const { w: t, h: e } = Sh();
    return Kk(lS, t, e, {
      animate: true
    });
  }
  function vd(t, e, n) {
    fS().depositHex(t, e, n, cS, uS);
  }
  function Th() {
    return C(Sr, !o(Sr)), o(Sr) && C(Dn, null), o(Sr);
  }
  function yd() {
    return o(Sr);
  }
  function hS(t) {
    if (!o(Sr) || t.target instanceof HTMLInputElement || t.target instanceof HTMLTextAreaElement) return false;
    const e = t.key;
    return e === "ArrowLeft" ? (C(Tr, o(Tr) - oo), C(Ms, Math.PI, true), C($r, true), t.preventDefault(), true) : e === "ArrowRight" ? (C(Tr, o(Tr) + oo), C(Ms, 0), C($r, true), t.preventDefault(), true) : e === "ArrowUp" ? (C(xr, o(xr) - oo), C(Ms, -Math.PI / 2), C($r, true), t.preventDefault(), true) : e === "ArrowDown" ? (C(xr, o(xr) + oo), C(Ms, Math.PI / 2), C($r, true), t.preventDefault(), true) : e === " " ? (C($r, true), t.preventDefault(), true) : e.length === 1 && /[a-zA-Z0-9!?.\- ]/.test(e) ? (mS(e), t.preventDefault(), true) : false;
  }
  function pS(t) {
    return o(Sr) ? t.key === " " ? (C($r, false), true) : [
      "ArrowLeft",
      "ArrowRight",
      "ArrowUp",
      "ArrowDown"
    ].includes(t.key) ? (C($r, false), true) : false : false;
  }
  function mS(t) {
    const n = _h(t, o(Tr), o(xr), 12), r = kh(n, 4);
    r.length !== 0 && C(Dn, {
      text: t,
      color: o(Dc),
      path: r,
      index: 0
    }, true);
  }
  function xh(t, e = {}) {
    const { w: n, h: r } = Sh(), s = e.pixelScale ?? 12, a = _h(t, e.centerWorldX ?? n * 0.15, e.centerWorldY ?? r * 0.2, s), c = kh(a, 4);
    c.length !== 0 && (C(Tr, c[0].x, true), C(xr, c[0].y, true), C(Dn, {
      text: t,
      color: e.color ?? o(Dc),
      path: c,
      index: 0
    }, true), Eh());
  }
  function gS() {
    if (Zk(), o(Sr) && o($r) && vd(o(Tr), o(xr), o(Dc)), o(Dn)) {
      for (let t = 0; t < dS && o(Dn).index < o(Dn).path.length; t++) {
        const e = o(Dn).path[o(Dn).index];
        o(Dn).index += 1, C(Tr, e.x, true), C(xr, e.y, true), C(Ms, e.heading, true), vd(e.x, e.y, o(Dn).color);
      }
      o(Dn).index >= o(Dn).path.length && C(Dn, null);
    }
    Eh();
  }
  function Eh() {
    const t = [];
    (o(Sr) || o(Dn)) && t.push({
      id: "skywriting-airplane",
      source: "plugin",
      manifestId: "airplane",
      packId: "classic",
      frame: 2,
      worldX: o(Tr),
      worldY: o(xr),
      heading: o(Ms),
      zIndex: 100
    }), xg(t);
  }
  function vS() {
    const t = ee.cityPop;
    for (const e of aS) t >= e.pop && !gd.has(e.pop) && (gd.add(e.pop), xh(e.message, {
      color: e.color
    }));
  }
  var yS = ae("<!> <!>", 1), bS = ae('<div class="software-sprite-layer svelte-ulsoaj" aria-hidden="true"><!></div>');
  function wS(t, e) {
    _t(e, true);
    let n = Ct(e, "simulator", 3, null), r = Ct(e, "draw", 3, true), s = K(null);
    const a = ye(wi), c = ye(() => e.getViewport() ?? null);
    function u() {
      var _a2, _b2;
      const _ = ((_a2 = n()) == null ? void 0 : _a2.micropolis) ?? null;
      _ && Tg(sS(_, "classic")), vS(), gS(), (_b2 = o(s)) == null ? void 0 : _b2.refresh();
    }
    function f(_) {
      if (_.key === "`" || _.key === "F9") {
        const x = Th();
        console.info(`Skywriting pilot: ${x ? "ON" : "OFF"} (arrows + space = smoke, type letters to paint)`), _.preventDefault();
        return;
      }
      yd() && hS(_);
    }
    function h(_) {
      yd() && pS(_);
    }
    ht(() => {
      ee.cityPop, ee.mapRevision, u();
    }), ht(() => {
      if (typeof requestAnimationFrame > "u") return;
      let _ = 0;
      const x = () => {
        u(), _ = requestAnimationFrame(x);
      };
      return _ = requestAnimationFrame(x), () => cancelAnimationFrame(_);
    });
    var g = bS();
    An("keydown", zr, f), An("keyup", zr, h);
    var v = P(g);
    {
      var y = (_) => {
        var x = yS(), m = gt(x);
        ln(rS(m, {
          get viewport() {
            return o(c);
          }
        }), (k) => C(s, k, true), () => o(s));
        var T = A(m, 2);
        {
          var L = (k) => {
            var D = Bn(), M = gt(D);
            lt(M, 17, () => o(a), (I) => I.id, (I, N) => {
              wh(I, {
                get instance() {
                  return o(N);
                },
                get viewport() {
                  return o(c);
                }
              });
            }), V(k, D);
          };
          Le(T, (k) => {
            r() && k(L);
          });
        }
        V(_, x);
      };
      Le(v, (_) => {
        o(c) && _(y);
      });
    }
    S(g), V(t, g), kt();
  }
  var _S = ae("<div></div>"), kS = ae('<div class="cursor-label svelte-fhhs4o"> </div>'), SS = ae('<div class="cursor-avatar svelte-fhhs4o" aria-hidden="true"></div>'), TS = ae("<!> <!> <!>", 1), xS = ae('<div class="cursor-layer-root" aria-hidden="true"></div>'), ES = ae('<div class="cursor-layer-dev svelte-fhhs4o" aria-hidden="true"></div>'), AS = ae("<!> <!>", 1);
  function PS(t, e) {
    _t(e, true);
    let n = Ct(e, "backend", 3, "dom"), r = Ct(e, "presences", 19, () => []), s = Ct(e, "dev", 3, false), a = Ct(e, "domFrameRects", 19, () => ({}));
    const c = ye(() => n() === "webgpu" || n() === "both"), u = ye(() => n() === "dom" || n() === "svg" || n() === "both");
    ht(() => {
      o(c) && e.sink && e.sink.setPresences(r());
    });
    const f = Lt(Xm()), h = ye(() => r().filter((I) => {
      var _a2;
      return I.visible ? (((_a2 = I.representations.dom) == null ? void 0 : _a2.length) ?? 0) > 0 ? true : o(u) && I.anchorSpace === "world-tile" : false;
    }));
    function g(I) {
      var _a2;
      const N = I.playerId, B = [];
      return I.anchorSpace === "world-tile" && B.push(`editing-tool-cursor/${N}/inner/bounds`, `editing-tool-cursor/${N}/outer/bounds`), (I.anchorSpace === "screen" || ((_a2 = I.avatar) == null ? void 0 : _a2.attachTo) === "pointer") && B.push(`pointer-cursors/${N}/hotspot/point`), I.avatar && B.push(`player-avatars/${N}/icon/bounds`), B;
    }
    function v() {
      return [
        ...new Set(r().flatMap((I) => g(I)))
      ];
    }
    function y(I) {
      return I.representations.dom ?? [];
    }
    function _() {
      const I = {};
      for (const N of r()) N.visible && (N.anchorSpace === "world-tile" && N.tile && (I[`editing-tool-cursor/${N.playerId}`] = {
        toolId: N.toolId,
        tileX: N.tile.x,
        tileY: N.tile.y,
        tw: N.tile.w ?? 1,
        th: N.tile.h ?? 1,
        styleId: N.styleId,
        rimPolicy: N.rimPolicy ?? (N.local ? "fat" : "thin")
      }), N.anchorSpace === "world-pixel" && N.worldPx && (I[`world-strokes/${N.playerId}`] = {
        toolId: N.toolId,
        x: N.worldPx.x,
        y: N.worldPx.y,
        stroke: N.stroke
      }), N.screen && (I[`pointer-cursors/${N.playerId}`] = {
        x: N.screen.x,
        y: N.screen.y,
        visible: N.visible
      }), N.avatar && (I[`player-avatars/${N.playerId}`] = {
        spriteId: N.avatar.spriteId,
        attachTo: N.avatar.attachTo
      }));
      return I;
    }
    function x() {
      if (!o(c) || !e.stage) return;
      const I = _();
      Object.keys(I).length > 0 && e.stage.measureWrite({
        op: "write",
        schema_version: 1,
        patches: I
      }), e.stage.render();
      const N = v();
      if (N.length > 0) {
        const B = e.stage.measurePatch(N, f.frame);
        Gm(f, B);
      }
    }
    function m(I) {
      return f.values[I];
    }
    ht(() => {
      r(), e.localPointer, x();
    });
    var T = AS(), L = gt(T);
    {
      var k = (I) => {
        var N = xS();
        lt(N, 21, () => o(h), (B) => B.playerId, (B, z) => {
          var pe = TS(), be = gt(pe);
          {
            var ke = (Se) => {
              const Ce = ye(() => a()[o(z).playerId]), we = ye(() => m(`editing-tool-cursor/${o(z).playerId}/outer/bounds`));
              var q = Bn(), re = gt(q);
              {
                var Te = (Ee) => {
                  const le = ye(() => o(Ce) ?? o(we).bounds);
                  var Ne = _S();
                  let Ve;
                  ve(() => {
                    Ve = et(Ne, 1, "cursor-tool-frame svelte-fhhs4o", null, Ve, {
                      local: o(z).local
                    }), At(Ne, `left:${o(le).x ?? ""}px; top:${o(le).y ?? ""}px; width:${o(le).w ?? ""}px; height:${o(le).h ?? ""}px;`);
                  }), V(Ee, Ne);
                };
                Le(re, (Ee) => {
                  var _a2;
                  (o(Ce) || ((_a2 = o(we)) == null ? void 0 : _a2.bounds)) && Ee(Te);
                });
              }
              V(Se, q);
            }, te = ye(() => y(o(z)).includes("label") || y(o(z)).length === 0 && o(z).anchorSpace === "world-tile");
            Le(be, (Se) => {
              o(te) && Se(ke);
            });
          }
          var me = A(be, 2);
          {
            var ie = (Se) => {
              const Ce = ye(() => m(`editing-tool-cursor/${o(z).playerId}/outer/bounds`));
              var we = Bn(), q = gt(we);
              {
                var re = (Te) => {
                  var Ee = kS(), le = P(Ee, true);
                  S(Ee), ve(() => {
                    At(Ee, `left:${o(Ce).bounds.x ?? ""}px; top:${o(Ce).bounds.y + o(Ce).bounds.h}px;`), oe(le, o(z).toolId);
                  }), V(Te, Ee);
                };
                Le(q, (Te) => {
                  var _a2;
                  ((_a2 = o(Ce)) == null ? void 0 : _a2.bounds) && Te(re);
                });
              }
              V(Se, we);
            }, Z = ye(() => y(o(z)).includes("label"));
            Le(me, (Se) => {
              o(Z) && Se(ie);
            });
          }
          var _e2 = A(me, 2);
          {
            var G = (Se) => {
              const Ce = ye(() => m(`player-avatars/${o(z).playerId}/icon/bounds`));
              var we = Bn(), q = gt(we);
              {
                var re = (Te) => {
                  var Ee = SS();
                  ve(() => At(Ee, `left:${o(Ce).bounds.x ?? ""}px; top:${o(Ce).bounds.y ?? ""}px; width:${o(Ce).bounds.w ?? ""}px; height:${o(Ce).bounds.h ?? ""}px;`)), V(Te, Ee);
                };
                Le(q, (Te) => {
                  var _a2;
                  ((_a2 = o(Ce)) == null ? void 0 : _a2.bounds) && Te(re);
                });
              }
              V(Se, we);
            }, ce = ye(() => y(o(z)).includes("avatar") && o(z).avatar);
            Le(_e2, (Se) => {
              o(ce) && Se(G);
            });
          }
          V(B, pe);
        }), S(N), V(I, N);
      };
      Le(L, (I) => {
        o(u) && I(k);
      });
    }
    var D = A(L, 2);
    {
      var M = (I) => {
        var N = ES();
        ve(() => At(N, `left:${e.localPointer.x ?? ""}px; top:${e.localPointer.y ?? ""}px;`)), V(I, N);
      };
      Le(D, (I) => {
        s() && e.localPointer && !e.stage && I(M);
      });
    }
    V(t, T), kt();
  }
  const Kl = "SNAPSHOT.yml", Jl = "programs/micropolis/city.mop", Ah = "programs/micropolis/city.yml", bd = new TextEncoder(), wd = new TextDecoder();
  function MS(t, e, n, r = {}, s = "micropolis") {
    const a = {
      format: "snapshot",
      version: 1,
      id: s,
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
          Kl,
          bd.encode(jl(a))
        ],
        [
          Jl,
          mo(t, e)
        ],
        [
          Ah,
          bd.encode(jl(c))
        ]
      ]
    };
  }
  function CS(t, e, n) {
    var _a2;
    const r = (h) => {
      var _a3;
      return (_a3 = n.find(([g]) => g === h)) == null ? void 0 : _a3[1];
    }, s = r(Kl);
    if (!s) throw new Error(`a snapshot has ${Kl}`);
    const a = Is(wd.decode(s));
    if ((a == null ? void 0 : a.format) !== "snapshot" || a.version !== 1 || ((_a2 = a.requires) == null ? void 0 : _a2.program) !== "micropolis") throw new Error("not a Micropolis snapshot");
    const c = r(Jl);
    if (!c) throw new Error(`the snapshot has no ${Jl}`);
    if (!Bl(t, e, c)) throw new Error("the engine could not load the snapshot's city");
    const u = r(Ah), f = u ? Is(wd.decode(u)) : {};
    return f.name && e.setCityName(f.name), {
      header: a,
      sidecar: f
    };
  }
  function RS(t, e, n, r) {
    const s = {
      take() {
        const a = r.get();
        return MS(t.micropolisengine, t.micropolis, t.ticks, {
          ...a ? {
            view: a
          } : {},
          tool: r.tool(),
          speed: t.speed.id,
          paused: t.paused,
          ...LS()
        });
      },
      put(a) {
        const c = a instanceof Map ? [
          ...a
        ] : a, { header: u, sidecar: f } = CS(t.micropolisengine, t.micropolis, c);
        return t.ticks = u.cycles, f.view && r.set(f.view), f.speed && t.setSpeed(Ws(f.speed)), f.ui && yh({
          ui: f.ui
        }), t.syncMapViews(), t.render(), f;
      },
      commands: e,
      log: n,
      ticks: () => t.ticks,
      onMessage(a) {
        return ee.onCityMessage((c) => a({
          ...c,
          month: c.month + 1,
          text: Ns(c.index)
        }));
      },
      stats() {
        const a = t.micropolis;
        return {
          name: String(a.cityName),
          ticks: t.ticks,
          year: Number(a.cityYear),
          month: Number(a.cityMonth) + 1,
          funds: Number(a.totalFunds),
          population: Number(a.cityPop),
          score: Number(a.cityScore),
          tax: Number(a.cityTax),
          paused: t.paused
        };
      },
      restart(a) {
        t.setPaused(true);
        const c = t.micropolis;
        c.seedRandom(a), c.loadCity(t.cityFileName), c.seedRandom(a), c.speedCycle = 0, c.simLoops = 0, t.ticks = 0, t.syncMapViews(), t.drawViews();
      },
      step(a) {
        var _a2;
        const c = t.micropolis, u = c.simPaused;
        c.simPaused = false, c.setSpeed(t.speed.engineSpeed), c.setPasses(t.speed.passes);
        for (let f = 0; f < a; f++) t.ticks % (((_a2 = t.speed) == null ? void 0 : _a2.every) ?? 1) === 0 && c.simTick(), t.ticks += 1, c.animateTiles();
        c.simPaused = u, t.syncMapViews(), t.drawViews();
      }
    };
    return globalThis.micropolisPort = s, OS(s), s;
  }
  function LS() {
    const { ui: t, messages: e } = Xl("", "snapshot");
    return {
      ui: t,
      messages: e
    };
  }
  function IS(t) {
    try {
      const { hostname: e, protocol: n } = new URL(t);
      return e === "localhost" || e === "127.0.0.1" ? true : n === "https:" && (e === "hyperties.org" || e.endsWith(".hyperties.org"));
    } catch {
      return false;
    }
  }
  let _d = false, kd = false;
  function OS(t) {
    typeof window > "u" || _d || (_d = true, window.addEventListener("message", async (e) => {
      const n = e.data;
      if (!n || n.micropolis !== "call" || !IS(e.origin) || !e.source) return;
      const r = (s) => e.source.postMessage({
        micropolis: "reply",
        id: n.id,
        ...s
      }, e.origin);
      !kd && e.source === window.parent && (kd = true, t.onMessage((s) => window.parent.postMessage({
        micropolis: "event",
        kind: "message",
        message: s
      }, e.origin)));
      try {
        const s = Array.isArray(n.args) ? n.args : [];
        let a;
        if (n.method === "take") a = t.take();
        else if (n.method === "put") a = t.put(s[0]);
        else if (n.method === "ticks") a = t.ticks();
        else if (n.method === "stats") a = t.stats();
        else if (n.method === "restart") a = t.restart(Number(s[0] ?? 1));
        else if (n.method === "step") a = t.step(Number(s[0] ?? 1));
        else if (n.method === "dispatch") a = await t.commands.dispatch(String(s[0]), {
          source: "panel",
          ...s[1] ?? {}
        });
        else throw new Error(`no such call: ${n.method}`);
        r({
          ok: true,
          result: structuredClone(a)
        });
      } catch (s) {
        r({
          ok: false,
          error: s instanceof Error ? s.message : String(s)
        });
      }
    }), window.parent !== window && window.parent.postMessage({
      micropolis: "ready"
    }, "*"));
  }
  var FS = ae('<div class="view-container svelte-1cyu9st" role="application" aria-label="Micropolis"><!> <div class="play-main svelte-1cyu9st"><div class="map-stack svelte-1cyu9st"><!> <!> <!> <!> <!> <!> <!></div> <!></div> <!> <!> <!></div>');
  KS = function(t, e) {
    _t(e, true);
    let n = null, r = K(null), s = null, a = K(false);
    const c = t0();
    let u = K(null), f = K(false);
    ht(() => {
      const le = () => C(f, !!document.pointerLockElement);
      return document.addEventListener("pointerlockchange", le), () => document.removeEventListener("pointerlockchange", le);
    });
    const h = ye(() => {
      var _a2;
      return Br.open > 0 && (((_a2 = o(r)) == null ? void 0 : _a2.drawsPointer()) ?? false);
    });
    ht(() => {
      if (o(u)) return Uo();
    }), ht(() => {
      var _a2;
      (_a2 = o(r)) == null ? void 0 : _a2.liftPointer(o(h)), document.body.classList.toggle("pointer-lifted", o(h));
    });
    function g(le, Ne) {
      C(u, {
        x: le,
        y: Ne
      }, true);
    }
    Bu(g);
    function v(le, Ne) {
      Ro(), typeof (Ne == null ? void 0 : Ne.action) == "string" && Rt.setActiveTool(Ne.action), C(u, null);
    }
    function y() {
      Lo(), C(u, null);
    }
    function _(le) {
      const Ne = le.target;
      if (!Ne || Ne.tagName === "CANVAS" || Ne.isContentEditable || Ne.tagName === "TEXTAREA" || Ne.tagName === "SELECT") return true;
      if (Ne.tagName === "INPUT") {
        const Ve = Ne.type;
        if (![
          "range",
          "checkbox",
          "radio",
          "button",
          "submit",
          "reset"
        ].includes(Ve) || Ve === "range" && /^(Arrow|Page|Home|End)/.test(le.key)) return true;
      }
      return !!((le.key === " " || le.key === "Enter") && Ne.closest('input, button, [role="button"], a'));
    }
    function x(le) {
      var _a2;
      le.defaultPrevented || _(le) || !nl() || ((_a2 = o(r)) == null ? void 0 : _a2.onkeydown(le));
    }
    function m(le) {
      var _a2, _b2;
      ((_a2 = le.target) == null ? void 0 : _a2.tagName) === "CANVAS" || !nl() || ((_b2 = o(r)) == null ? void 0 : _b2.onkeyup(le));
    }
    ht(() => Lb((le) => {
      ee.shakeFor(le), le <= 0 && hv();
    })), ht(() => Rb(fv)), ht(() => ee.onCityReplaced(() => Tb(ee.simulator)));
    let T = K(null);
    ht(() => {
      const le = ee.quake;
      if (!(!le.strength || !o(T))) return vb(o(T), le.strength, le.at);
    });
    function L(le) {
      var _a2;
      ((_a2 = le.target) == null ? void 0 : _a2.closest('input:not([type=range]):not([type=checkbox]):not([type=radio]), textarea, [contenteditable="true"]')) || le.preventDefault();
    }
    function k() {
      var _a2;
      return ((_a2 = o(r)) == null ? void 0 : _a2.getMapViewport()) ?? null;
    }
    const D = "local", M = ye(() => {
      Rt.toolRevision, Rt.hoverRevision;
      const le = Rt.hoverTile, Ne = Rt.activeToolId;
      if (!le) return [];
      const Ve = Mo(le[0], le[1], Ne);
      return [
        {
          playerId: D,
          local: true,
          toolId: Ne,
          anchorSpace: "world-tile",
          visible: true,
          tile: Ve,
          rimPolicy: "fat",
          representations: {
            dom: []
          }
        }
      ];
    }), I = ye(() => {
      var _a2, _b2;
      ee.mapCameraRevision, Rt.toolRevision, Rt.hoverRevision;
      const le = Rt.hoverTile, Ne = Rt.activeToolId, Ve = (_b2 = (_a2 = o(r)) == null ? void 0 : _a2.getMapViewport) == null ? void 0 : _b2.call(_a2);
      if (!le || !Ve || Ve.screenWidth <= 0 || Ve.screenHeight <= 0) return {};
      const Ye = Mo(le[0], le[1], Ne), Q = Ig(Ve, Ye.x, Ye.y, Ye.w, Ye.h);
      return Q.w <= 0 || Q.h <= 0 ? {} : {
        [D]: Q
      };
    });
    let N = null, B = null;
    Hr(async () => {
      var _a2;
      if (console.log("MicropolisView: onMount: initializing micropolisengine..."), N = ov(), B = gw(), s = () => {
        var _a3, _b2;
        (_b2 = (_a3 = o(r)) == null ? void 0 : _a3.render) == null ? void 0 : _b2.call(_a3);
      }, n = await Im(ee.engineCallback, s), ee.attach(n), n.setPaused(true), n.syncMapViews(), await o(r).initialize(n), C(a, ((_a2 = o(r)) == null ? void 0 : _a2.drawsOverlays()) ?? false, true), RS(n, qt, nb, {
        get: () => {
          var _a3;
          return ((_a3 = o(r)) == null ? void 0 : _a3.getView()) ?? null;
        },
        set: (le) => {
          var _a3;
          return (_a3 = o(r)) == null ? void 0 : _a3.setView(le);
        },
        tool: () => Rt.activeToolId
      }), n.setPaused(false), console.log("MicropolisView: onMount:", "micropolisSimulator:", n), typeof window < "u") {
        const le = window;
        le.micropolisSkywrite = xh, le.micropolisSkyPilot = Th;
      }
    }), Ql(() => {
      console.log("MicropolisView: onDestroy"), N == null ? void 0 : N(), B == null ? void 0 : B(), ee.registerMapPan(null), ee.registerMapCamera(null), Bu(null), ee.registerEarthquake(null), ee.detach(), Om(s || void 0);
    });
    var z = FS();
    An("keydown", zr, x), An("keyup", zr, m);
    var pe = P(z);
    Bk(pe, {});
    var be = A(pe, 2), ke = P(be), te = P(ke);
    ln(jb(te, {
      onpie: g
    }), (le) => C(r, le, true), () => o(r));
    var me = A(te, 2);
    {
      let le = ye(() => !o(a));
      wS(me, {
        getViewport: k,
        get simulator() {
          return n;
        },
        get draw() {
          return o(le);
        }
      });
    }
    var ie = A(me, 2);
    {
      var Z = (le) => {
        PS(le, {
          backend: "dom",
          get presences() {
            return o(M);
          },
          get domFrameRects() {
            return o(I);
          }
        });
      };
      Le(ie, (le) => {
        o(a) || le(Z);
      });
    }
    var _e2 = A(ie, 2);
    _w(_e2, {});
    var G = A(_e2, 2);
    Yk(G, {});
    var ce = A(G, 2);
    Ew(ce, {});
    var Se = A(ce, 2);
    {
      var Ce = (le) => {
        Do(le, {
          get pie() {
            return c;
          },
          get at() {
            return o(u);
          },
          pressed: true,
          get lock() {
            return $o;
          },
          onchoose: v,
          oncancel: y,
          onhighlight: (Ne, Ve) => Co(Ve)
        });
      };
      Le(Se, (le) => {
        o(u) && le(Ce);
      });
    }
    S(ke);
    var we = A(ke, 2);
    Hk(we, {}), S(be);
    var q = A(be, 2);
    Ik(q, {});
    var re = A(q, 2);
    r0(re, {});
    var Te = A(re, 2);
    {
      var Ee = (le) => {
        {
          let Ne = ye(() => ({
            x: Br.x,
            y: Br.y
          }));
          e0(le, {
            get rows() {
              return ba.rows;
            },
            get hotX() {
              return ba.hotX;
            },
            get hotY() {
              return ba.hotY;
            },
            get at() {
              return o(Ne);
            }
          });
        }
      };
      Le(Te, (le) => {
        o(h) && !o(f) && le(Ee);
      });
    }
    S(z), ln(z, (le) => C(T, le), () => o(T)), An("dragstart", z, (le) => le.preventDefault()), se("contextmenu", z, L), V(t, z), kt();
  };
  rn([
    "contextmenu"
  ]);
})();
export {
  KS as M,
  __tla
};
