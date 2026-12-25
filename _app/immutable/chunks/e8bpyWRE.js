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
import { d as im, a as j, f as ne, c as Wn, e as ur, t as lu } from "./B2n41Y6H.js";
import { o as Pr, a as tc } from "./BDiDAp2H.js";
import { aX as om, U as am, h as Fs, d as lm, q as Pd, v as vr, u as Cd, G as cm, aY as um, aP as dm, aZ as fm, a_ as hm, a$ as pm, b0 as Rd, Q as Ur, Y as cu, b1 as mm, r as _, b as vm, m as gm, aw as _i, a8 as J, ae as It, w as i, a9 as C, b2 as Wt, p as _t, B as pt, f as vt, a as kt, t as fe, s as x, c as T, x as we, aL as en, b3 as Hr, b4 as _a, y as ym, ak as bm } from "./CA2ViqGK.js";
import { d as tn, a as ie, e as Tn, s as Z } from "./nlfkhrBh.js";
import { B as wm, i as Le } from "./qttXzvwW.js";
import { b as sn } from "./CWS0aOqh.js";
import { _ as _m, p as At, c as km } from "./wQEP9J7G.js";
import { t as Sm, s as Ze, c as pr } from "./B0Vp23SB.js";
import { D as xm, C as uu, c as Tm, t as Yi, p as Em, a as Am, d as Mm, r as Pm, b as Cm, P as ka } from "./BtSAfBMJ.js";
import { s as ce, r as Lt, a as Un, b as In } from "./D-ZxpiCb.js";
import { e as rt, i as ci } from "./98dOq9ol.js";
import { i as nc } from "./PcqeKypV.js";
let M2;
let __tla = (async () => {
  var _e, _t2;
  const Rm = Symbol("NaN");
  function Lm(t, e, n) {
    Fs && lm();
    var r = new wm(t), s = !om();
    am(() => {
      var o = e();
      o !== o && (o = Rm), s && o !== null && typeof o == "object" && (o = {}), r.ensure(o, n);
    });
  }
  function Vn(t, e, n) {
    Pd(() => {
      var r = vr(() => e(t, n == null ? void 0 : n()) || {});
      if (n && (r == null ? void 0 : r.update)) {
        var s = false, o = {};
        Cd(() => {
          var l = n();
          cm(l), s && um(o, l) && (o = l, r.update(l));
        }), s = true;
      }
      if (r == null ? void 0 : r.destroy) return () => r.destroy();
    });
  }
  function Sa(t, e = {}, n, r) {
    for (var s in n) {
      var o = n[s];
      e[s] !== o && (n[s] == null ? t.style.removeProperty(s) : t.style.setProperty(s, o, r));
    }
  }
  function Mt(t, e, n, r) {
    var s = t.__style;
    if (Fs || s !== e) {
      var o = Sm(e, r);
      (!Fs || o !== t.getAttribute("style")) && (o == null ? t.removeAttribute("style") : t.style.cssText = o), t.__style = e;
    } else r && (Array.isArray(r) ? (Sa(t, n == null ? void 0 : n[0], r[0]), Sa(t, n == null ? void 0 : n[1], r[1], "important")) : Sa(t, n, r));
    return r;
  }
  function Pi(t, e, n = false) {
    if (t.multiple) {
      if (e == null) return;
      if (!fm(e)) return hm();
      for (var r of t.options) r.selected = e.includes(ui(r));
      return;
    }
    for (r of t.options) {
      var s = ui(r);
      if (pm(s, e)) {
        r.selected = true;
        return;
      }
    }
    (!n || e !== void 0) && (t.selectedIndex = -1);
  }
  function qo(t) {
    var e = new MutationObserver(() => {
      Pi(t, t.__value);
    });
    e.observe(t, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: [
        "value"
      ]
    }), dm(() => {
      e.disconnect();
    });
  }
  function Im(t, e, n = e) {
    var r = /* @__PURE__ */ new WeakSet(), s = true;
    Rd(t, "change", (o) => {
      var l = o ? "[selected]" : ":checked", u;
      if (t.multiple) u = [].map.call(t.querySelectorAll(l), ui);
      else {
        var f = t.querySelector(l) ?? t.querySelector("option:not([disabled])");
        u = f && ui(f);
      }
      n(u), t.__value = u, Ur !== null && r.add(Ur);
    }), Pd(() => {
      var o = e();
      if (t === document.activeElement) {
        var l = Ur;
        if (r.has(l)) return;
      }
      if (Pi(t, o, s), s && o === void 0) {
        var u = t.querySelector(":checked");
        u !== null && (o = ui(u), n(o));
      }
      t.__value = o, s = false;
    }), qo(t);
  }
  function ui(t) {
    return "__value" in t ? t.__value : t.value;
  }
  let xa = null;
  function Om() {
    var _a2, _b2;
    if (xa === null) {
      var t = gm("select");
      t.innerHTML = im("<option><span>t</span></option>"), xa = ((_b2 = (_a2 = t.firstChild) == null ? void 0 : _a2.firstChild) == null ? void 0 : _b2.nodeType) === 1;
    }
    return xa;
  }
  function Fm(t, e) {
    var n = Fs;
    Om() || (cu(false), t.textContent = "", t.append(mm("")));
    try {
      e();
    } finally {
      n && (Fs ? _(t) : (cu(true), vm(t)));
    }
  }
  function Ld(t, e, n = e) {
    var r = /* @__PURE__ */ new WeakSet();
    Rd(t, "input", async (s) => {
      var o = s ? t.defaultValue : t.value;
      if (o = Ta(t) ? Ea(o) : o, n(o), Ur !== null && r.add(Ur), await _i(), o !== (o = e())) {
        var l = t.selectionStart, u = t.selectionEnd, f = t.value.length;
        if (t.value = o ?? "", u !== null) {
          var h = t.value.length;
          l === u && u === f && h > f ? (t.selectionStart = h, t.selectionEnd = h) : (t.selectionStart = l, t.selectionEnd = Math.min(u, h));
        }
      }
    }), (Fs && t.defaultValue !== t.value || vr(e) == null && t.value) && (n(Ta(t) ? Ea(t.value) : t.value), Ur !== null && r.add(Ur)), Cd(() => {
      var s = e();
      if (t === document.activeElement) {
        var o = Ur;
        if (r.has(o)) return;
      }
      Ta(t) && s === Ea(t.value) || t.type === "date" && !s && !t.value || s !== t.value && (t.value = s ?? "");
    });
  }
  function Ta(t) {
    var e = t.type;
    return e === "number" || e === "range";
  }
  function Ea(t) {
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
  ], Yo = "normal";
  function Ws(t) {
    return cr.find((e) => e.id === t) ?? cr.find((e) => e.id === Yo);
  }
  function Id(t) {
    const e = t.engineSpeed === 3 ? 1 : t.engineSpeed === 2 ? 0.3333333333333333 : 0.2;
    return t.ticksPerSecond * t.passes * e / (t.every ?? 1);
  }
  async function Nm(t = {}) {
    var _a2, _b2, _c2, _d2, _e3, _f2;
    var e;
    (function() {
      var _a3;
      function a($) {
        $ = $.split("-")[0];
        for (var be = $.split(".").slice(0, 3); be.length < 3; ) be.push("00");
        return be = be.map((Ce, Ve, He) => Ce.padStart(2, "0")), be.join("");
      }
      var c = ($) => [
        $ / 1e4 | 0,
        ($ / 100 | 0) % 100,
        $ % 100
      ].join("."), d = 2147483647, p = typeof process < "u" && ((_a3 = process.versions) == null ? void 0 : _a3.node) ? a(process.versions.node) : d;
      if (p < 180300) throw new Error(`This emscripten-generated code requires node v${c(180300)} (detected v${c(p)})`);
      var w = typeof navigator < "u" && navigator.userAgent;
      if (w) {
        var P = w.includes("Safari/") && !w.includes("Chrome/") && w.match(/Version\/(\d+\.?\d*\.?\d*)/) ? a(w.match(/Version\/(\d+\.?\d*\.?\d*)/)[1]) : d;
        if (P < 15e4) throw new Error(`This emscripten-generated code requires Safari v${c(15e4)} (detected v${P})`);
        var L = w.match(/Firefox\/(\d+(?:\.\d+)?)/) ? parseFloat(w.match(/Firefox\/(\d+(?:\.\d+)?)/)[1]) : d;
        if (L < 79) throw new Error(`This emscripten-generated code requires Firefox v79 (detected v${L})`);
        var D = w.match(/Chrome\/(\d+(?:\.\d+)?)/) ? parseFloat(w.match(/Chrome\/(\d+(?:\.\d+)?)/)[1]) : d;
        if (D < 85) throw new Error(`This emscripten-generated code requires Chrome v85 (detected v${D})`);
      }
    })();
    var n = t, r = !!globalThis.window, s = !!globalThis.WorkerGlobalScope, o = ((_b2 = (_a2 = globalThis.process) == null ? void 0 : _a2.versions) == null ? void 0 : _b2.node) && ((_c2 = globalThis.process) == null ? void 0 : _c2.type) != "renderer", l = !r && !o && !s;
    if (o) {
      const { createRequire: a } = await _m(async () => {
        const { createRequire: c } = await import("./98dOq9ol.js").then((d) => d._);
        return {
          createRequire: c
        };
      }, __vite__mapDeps([0,1]), import.meta.url);
      var u = a(import.meta.url);
    }
    n.expectedDataFileDownloads || (n.expectedDataFileDownloads = 0), n.expectedDataFileDownloads++, (() => {
      var a = typeof ENVIRONMENT_IS_PTHREAD < "u" && ENVIRONMENT_IS_PTHREAD, c = typeof ENVIRONMENT_IS_WASM_WORKER < "u" && ENVIRONMENT_IS_WASM_WORKER;
      if (a || c) return;
      var d = globalThis.process && globalThis.process.versions && globalThis.process.versions.node && globalThis.process.type != "renderer";
      async function p(w) {
        typeof window == "object" ? window.encodeURIComponent(window.location.pathname.substring(0, window.location.pathname.lastIndexOf("/")) + "/") : typeof process > "u" && typeof location < "u" && encodeURIComponent(location.pathname.substring(0, location.pathname.lastIndexOf("/")) + "/");
        var P = "build/micropolisengine.data", L = "micropolisengine.data", D = n.locateFile ? n.locateFile(L, "") : L, $ = w.remote_package_size;
        async function be(Re, Qe) {
          if (d) {
            var mt = u("fs").readFileSync(Re);
            return new Uint8Array(mt).buffer;
          }
          n.dataFileDownloads || (n.dataFileDownloads = {});
          try {
            var Ct = await fetch(Re);
          } catch (ir) {
            throw new Error(`Network Error: ${Re}`, {
              e: ir
            });
          }
          if (!Ct.ok) throw new Error(`${Ct.status}: ${Ct.url}`);
          const Et = [], $t = Ct.headers, Jt = Number($t.get("Content-Length") || Qe);
          let bn = 0;
          n.setStatus && n.setStatus("Downloading data...");
          const Nn = Ct.body.getReader();
          for (; ; ) {
            var { done: Zt, value: gs } = await Nn.read();
            if (Zt) break;
            Et.push(gs), bn += gs.length, n.dataFileDownloads[Re] = {
              loaded: bn,
              total: Jt
            };
            let ir = 0, qi = 0;
            for (const au of Object.values(n.dataFileDownloads)) ir += au.loaded, qi += au.total;
            n.setStatus && n.setStatus(`Downloading data... (${ir}/${qi})`);
          }
          const Xs = new Uint8Array(Et.map((ir) => ir.length).reduce((ir, qi) => ir + qi, 0));
          let ou = 0;
          for (const ir of Et) Xs.set(ir, ou), ou += ir.length;
          return Xs.buffer;
        }
        var Ce, Ve = n.getPreloadedPackage && n.getPreloadedPackage(D, $);
        Ve || (Ce = be(D, $));
        async function He(Re) {
          function Qe($t, Jt) {
            if (!$t) throw new Error(Jt);
          }
          Re.FS_createPath("/", "cities", true, true);
          for (var mt of w.files) {
            var Ct = mt.filename;
            Re.addRunDependency(`fp ${Ct}`);
          }
          async function Et($t) {
            Qe($t, "Loading data file failed."), Qe($t.constructor.name === ArrayBuffer.name, "bad input to processPackageData " + $t.constructor.name);
            var Jt = new Uint8Array($t);
            for (var bn of w.files) {
              var Nn = bn.filename, Zt = Jt.subarray(bn.start, bn.end);
              Re.FS_createDataFile(Nn, null, Zt, true, true, true), Re.removeRunDependency(`fp ${Nn}`);
            }
            Re.removeRunDependency("datafile_build/micropolisengine.data");
          }
          Re.addRunDependency("datafile_build/micropolisengine.data"), Re.preloadResults || (Re.preloadResults = {}), Re.preloadResults[P] = {
            fromCache: false
          }, Ve || (Ve = await Ce), Et(Ve);
        }
        n.calledRun ? He(n) : (n.preRun || (n.preRun = []), n.preRun.push(He));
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
    f.forEach((a) => {
      if (n.preRun.indexOf(a) < 0) throw "All preRun tasks that exist before user pre-js code should remain after; did you replace Module or modify Module.preRun?";
    });
    var h = (a, c) => {
      throw c;
    }, v = import.meta.url, g = "";
    function y(a) {
      return n.locateFile ? n.locateFile(a, g) : g + a;
    }
    var k, A;
    if (o) {
      if (!(((_e3 = (_d2 = globalThis.process) == null ? void 0 : _d2.versions) == null ? void 0 : _e3.node) && ((_f2 = globalThis.process) == null ? void 0 : _f2.type) != "renderer")) throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");
      var m = u("node:fs");
      v.startsWith("file:") && (g = u("node:path").dirname(u("node:url").fileURLToPath(v)) + "/"), A = (c) => {
        c = I(c) ? new URL(c) : c;
        var d = m.readFileSync(c);
        return M(Buffer.isBuffer(d)), d;
      }, k = async (c, d = true) => {
        c = I(c) ? new URL(c) : c;
        var p = m.readFileSync(c, d ? void 0 : "utf8");
        return M(d ? Buffer.isBuffer(p) : typeof p == "string"), p;
      }, process.argv.length > 1 && process.argv[1].replace(/\\/g, "/"), process.argv.slice(2), h = (c, d) => {
        throw process.exitCode = c, d;
      };
    } else if (!l) if (r || s) {
      try {
        g = new URL(".", v).href;
      } catch {
      }
      if (!(globalThis.window || globalThis.WorkerGlobalScope)) throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");
      s && (A = (a) => {
        var c = new XMLHttpRequest();
        return c.open("GET", a, false), c.responseType = "arraybuffer", c.send(null), new Uint8Array(c.response);
      }), k = async (a) => {
        M(!I(a), "readAsync does not work with file:// URLs");
        var c = await fetch(a, {
          credentials: "same-origin"
        });
        if (c.ok) return c.arrayBuffer();
        throw new Error(c.status + " : " + c.url);
      };
    } else throw new Error("environment detection error");
    var E = console.log.bind(console), R = console.error.bind(console);
    M(!l, "shell environment detected but not enabled at build time.  Add `shell` to `-sENVIRONMENT` to enable.");
    var S;
    globalThis.WebAssembly || R("no native wasm support detected");
    var O = false;
    function M(a, c) {
      a || ge("Assertion failed" + (c ? ": " + c : ""));
    }
    var I = (a) => a.startsWith("file://");
    function N() {
      var a = ya();
      M((a & 3) == 0), a == 0 && (a += 4), q[a >> 2] = 34821223, q[a + 4 >> 2] = 2310721022, q[0] = 1668509029;
    }
    function U() {
      if (!O) {
        var a = ya();
        a == 0 && (a += 4);
        var c = q[a >> 2], d = q[a + 4 >> 2];
        (c != 34821223 || d != 2310721022) && ge(`Stack overflow! Stack cookie has been overwritten at ${qe(a)}, expected hex dwords 0x89BACDFE and 0x2135467, but received ${qe(d)} ${qe(c)}`), q[0] != 1668509029 && ge("Runtime error: The application has corrupted its heap memory area (address zero)!");
      }
    }
    (() => {
      var a = new Int16Array(1), c = new Int8Array(a.buffer);
      a[0] = 25459, (c[0] !== 115 || c[1] !== 99) && ge("Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)");
    })();
    function W(a) {
      Object.getOwnPropertyDescriptor(n, a) || Object.defineProperty(n, a, {
        configurable: true,
        set() {
          ge(`Attempt to set \`Module.${a}\` after it has already been processed.  This can happen, for example, when code is injected via '--post-js' rather than '--pre-js'`);
        }
      });
    }
    function me(a) {
      return () => M(false, `call to '${a}' via reference taken before Wasm module initialization`);
    }
    function ye(a) {
      Object.getOwnPropertyDescriptor(n, a) && ge(`\`Module.${a}\` was supplied but \`${a}\` not included in INCOMING_MODULE_JS_API`);
    }
    function _e2(a) {
      return a === "FS_createPath" || a === "FS_createDataFile" || a === "FS_createPreloadedFile" || a === "FS_preloadFile" || a === "FS_unlink" || a === "addRunDependency" || a === "FS_createLazyFile" || a === "FS_createDevice" || a === "removeRunDependency";
    }
    function re(a) {
      ve(a);
    }
    function ve(a) {
      Object.getOwnPropertyDescriptor(n, a) || Object.defineProperty(n, a, {
        configurable: true,
        get() {
          var c = `'${a}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)`;
          _e2(a) && (c += ". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"), ge(c);
        }
      });
    }
    var le, ee, ke = false;
    function K() {
      var a = ji.buffer;
      Oe = new Int8Array(a), oe = new Int16Array(a), Be = new Uint8Array(a), n.HEAPU16 = te = new Uint16Array(a), G = new Int32Array(a), q = new Uint32Array(a), it = new Float32Array(a), V = new Float64Array(a), Ne = new BigInt64Array(a), Ue = new BigUint64Array(a);
    }
    M(globalThis.Int32Array && globalThis.Float64Array && Int32Array.prototype.subarray && Int32Array.prototype.set, "JS engine does not provide full typed array support");
    function de() {
      if (n.preRun) for (typeof n.preRun == "function" && (n.preRun = [
        n.preRun
      ]); n.preRun.length; ) Ee(n.preRun.shift());
      W("preRun"), De(X);
    }
    function Se() {
      M(!ke), ke = true, U(), !n.noFSInit && !b.initialized && b.init(), vs.__wasm_call_ctors(), b.ignorePermissions = false;
    }
    function Pe() {
      if (U(), n.postRun) for (typeof n.postRun == "function" && (n.postRun = [
        n.postRun
      ]); n.postRun.length; ) Xe(n.postRun.shift());
      W("postRun"), De(Ge);
    }
    function ge(a) {
      var _a3;
      (_a3 = n.onAbort) == null ? void 0 : _a3.call(n, a), a = `Aborted(${a})`, R(a), O = true;
      var c = new WebAssembly.RuntimeError(a);
      throw ee == null ? void 0 : ee(c), c;
    }
    function Y(a, c) {
      return (...d) => {
        M(ke, `native function \`${a}\` called before runtime initialization`);
        var p = vs[a];
        return M(p, `exported native function \`${a}\` not found`), M(d.length <= c, `native function \`${a}\` called with ${d.length} args but expects ${c}`), p(...d);
      };
    }
    var ae;
    function xe() {
      return n.locateFile ? y("micropolisengine.wasm") : new URL("" + new URL("../assets/micropolisengine.B441rtZA.wasm", import.meta.url).href, import.meta.url).href;
    }
    function Me(a) {
      if (a == ae && S) return new Uint8Array(S);
      if (A) return A(a);
      throw "both async and sync fetching of the wasm failed";
    }
    async function ue(a) {
      if (!S) try {
        var c = await k(a);
        return new Uint8Array(c);
      } catch {
      }
      return Me(a);
    }
    async function Fe(a, c) {
      try {
        var d = await ue(a), p = await WebAssembly.instantiate(d, c);
        return p;
      } catch (w) {
        R(`failed to asynchronously prepare wasm: ${w}`), I(a) && R(`warning: Loading from a file URI (${a}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`), ge(w);
      }
    }
    async function je(a, c, d) {
      if (!a && !o) try {
        var p = fetch(c, {
          credentials: "same-origin"
        }), w = await WebAssembly.instantiateStreaming(p, d);
        return w;
      } catch (P) {
        R(`wasm streaming compile failed: ${P}`), R("falling back to ArrayBuffer instantiation");
      }
      return Fe(c, d);
    }
    function Ye() {
      var a = {
        env: su,
        wasi_snapshot_preview1: su
      };
      return a;
    }
    async function Q() {
      function a(L, D) {
        return vs = L.exports, nm(vs), K(), vs;
      }
      var c = n;
      function d(L) {
        return M(n === c, "the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?"), c = null, a(L.instance);
      }
      var p = Ye();
      if (n.instantiateWasm) return new Promise((L, D) => {
        try {
          n.instantiateWasm(p, ($, be) => {
            L(a($, be));
          });
        } catch ($) {
          R(`Module.instantiateWasm callback failed with error: ${$}`), D($);
        }
      });
      ae ?? (ae = xe());
      var w = await je(S, ae, p), P = d(w);
      return P;
    }
    class B {
      constructor(c) {
        __publicField(this, "name", "ExitStatus");
        this.message = `Program terminated with exit(${c})`, this.status = c;
      }
    }
    var oe, G, Ne, Oe, it, V, te, q, Ue, Be, De = (a) => {
      for (; a.length > 0; ) a.shift()(n);
    }, Ge = [], Xe = (a) => Ge.push(a), X = [], Ee = (a) => X.push(a), We = true;
    function qe(a) {
      return M(typeof a == "number", `ptrToString expects a number, got ${typeof a}`), a >>>= 0, "0x" + a.toString(16).padStart(8, "0");
    }
    var ot = (a) => {
      ot.shown || (ot.shown = {}), ot.shown[a] || (ot.shown[a] = 1, o && (a = "warning: " + a), R(a));
    }, et = globalThis.TextDecoder && new TextDecoder(), Ae = (a, c, d, p) => {
      var w = c + d;
      if (p) return w;
      for (; a[c] && !(c >= w); ) ++c;
      return c;
    }, Ie = (a, c = 0, d, p) => {
      var w = Ae(a, c, d, p);
      if (w - c > 16 && a.buffer && et) return et.decode(a.subarray(c, w));
      for (var P = ""; c < w; ) {
        var L = a[c++];
        if (!(L & 128)) {
          P += String.fromCharCode(L);
          continue;
        }
        var D = a[c++] & 63;
        if ((L & 224) == 192) {
          P += String.fromCharCode((L & 31) << 6 | D);
          continue;
        }
        var $ = a[c++] & 63;
        if ((L & 240) == 224 ? L = (L & 15) << 12 | D << 6 | $ : ((L & 248) != 240 && ot(`Invalid UTF-8 leading byte ${qe(L)} encountered when deserializing a UTF-8 string in wasm memory to a JS string!`), L = (L & 7) << 18 | D << 12 | $ << 6 | a[c++] & 63), L < 65536) P += String.fromCharCode(L);
        else {
          var be = L - 65536;
          P += String.fromCharCode(55296 | be >> 10, 56320 | be & 1023);
        }
      }
      return P;
    }, tt = (a, c, d) => (M(typeof a == "number", `UTF8ToString expects a number (got ${typeof a})`), a ? Ie(Be, a, c, d) : ""), qt = (a, c, d, p) => ge(`Assertion failed: ${tt(a)}, at: ` + [
      c ? tt(c) : "unknown filename",
      d,
      p ? tt(p) : "unknown function"
    ]);
    class yt {
      constructor(c) {
        this.excPtr = c, this.ptr = c - 24;
      }
      set_type(c) {
        q[this.ptr + 4 >> 2] = c;
      }
      get_type() {
        return q[this.ptr + 4 >> 2];
      }
      set_destructor(c) {
        q[this.ptr + 8 >> 2] = c;
      }
      get_destructor() {
        return q[this.ptr + 8 >> 2];
      }
      set_caught(c) {
        c = c ? 1 : 0, Oe[this.ptr + 12] = c;
      }
      get_caught() {
        return Oe[this.ptr + 12] != 0;
      }
      set_rethrown(c) {
        c = c ? 1 : 0, Oe[this.ptr + 13] = c;
      }
      get_rethrown() {
        return Oe[this.ptr + 13] != 0;
      }
      init(c, d) {
        this.set_adjusted_ptr(0), this.set_type(c), this.set_destructor(d);
      }
      set_adjusted_ptr(c) {
        q[this.ptr + 16 >> 2] = c;
      }
      get_adjusted_ptr() {
        return q[this.ptr + 16 >> 2];
      }
    }
    var on = (a, c, d) => {
      var p = new yt(a);
      p.init(c, d), M(false, "Exception thrown, but exception catching is not enabled. Compile with -sNO_DISABLE_EXCEPTION_CATCHING or -sEXCEPTION_CATCHING_ALLOWED=[..] to catch.");
    }, Ot = () => {
      M(Tt.varargs != null);
      var a = G[+Tt.varargs >> 2];
      return Tt.varargs += 4, a;
    }, Kt = Ot, ut = {
      isAbs: (a) => a.charAt(0) === "/",
      splitPath: (a) => {
        var c = /^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;
        return c.exec(a).slice(1);
      },
      normalizeArray: (a, c) => {
        for (var d = 0, p = a.length - 1; p >= 0; p--) {
          var w = a[p];
          w === "." ? a.splice(p, 1) : w === ".." ? (a.splice(p, 1), d++) : d && (a.splice(p, 1), d--);
        }
        if (c) for (; d; d--) a.unshift("..");
        return a;
      },
      normalize: (a) => {
        var c = ut.isAbs(a), d = a.slice(-1) === "/";
        return a = ut.normalizeArray(a.split("/").filter((p) => !!p), !c).join("/"), !a && !c && (a = "."), a && d && (a += "/"), (c ? "/" : "") + a;
      },
      dirname: (a) => {
        var c = ut.splitPath(a), d = c[0], p = c[1];
        return !d && !p ? "." : (p && (p = p.slice(0, -1)), d + p);
      },
      basename: (a) => a && a.match(/([^\/]+|\/)\/*$/)[1],
      join: (...a) => ut.normalize(a.join("/")),
      join2: (a, c) => ut.normalize(a + "/" + c)
    }, dn = () => {
      if (o) {
        var a = u("node:crypto");
        return (c) => a.randomFillSync(c);
      }
      return (c) => (crypto.getRandomValues(c), 0);
    }, mn = (a) => (mn = dn())(a), fn = {
      resolve: (...a) => {
        for (var c = "", d = false, p = a.length - 1; p >= -1 && !d; p--) {
          var w = p >= 0 ? a[p] : b.cwd();
          if (typeof w != "string") throw new TypeError("Arguments to path.resolve must be strings");
          if (!w) return "";
          c = w + "/" + c, d = ut.isAbs(w);
        }
        return c = ut.normalizeArray(c.split("/").filter((P) => !!P), !d).join("/"), (d ? "/" : "") + c || ".";
      },
      relative: (a, c) => {
        a = fn.resolve(a).slice(1), c = fn.resolve(c).slice(1);
        function d(be) {
          for (var Ce = 0; Ce < be.length && be[Ce] === ""; Ce++) ;
          for (var Ve = be.length - 1; Ve >= 0 && be[Ve] === ""; Ve--) ;
          return Ce > Ve ? [] : be.slice(Ce, Ve - Ce + 1);
        }
        for (var p = d(a.split("/")), w = d(c.split("/")), P = Math.min(p.length, w.length), L = P, D = 0; D < P; D++) if (p[D] !== w[D]) {
          L = D;
          break;
        }
        for (var $ = [], D = L; D < p.length; D++) $.push("..");
        return $ = $.concat(w.slice(L)), $.join("/");
      }
    }, dt = [], zt = (a) => {
      for (var c = 0, d = 0; d < a.length; ++d) {
        var p = a.charCodeAt(d);
        p <= 127 ? c++ : p <= 2047 ? c += 2 : p >= 55296 && p <= 57343 ? (c += 4, ++d) : c += 3;
      }
      return c;
    }, wn = (a, c, d, p) => {
      if (M(typeof a == "string", `stringToUTF8Array expects a string (got ${typeof a})`), !(p > 0)) return 0;
      for (var w = d, P = d + p - 1, L = 0; L < a.length; ++L) {
        var D = a.codePointAt(L);
        if (D <= 127) {
          if (d >= P) break;
          c[d++] = D;
        } else if (D <= 2047) {
          if (d + 1 >= P) break;
          c[d++] = 192 | D >> 6, c[d++] = 128 | D & 63;
        } else if (D <= 65535) {
          if (d + 2 >= P) break;
          c[d++] = 224 | D >> 12, c[d++] = 128 | D >> 6 & 63, c[d++] = 128 | D & 63;
        } else {
          if (d + 3 >= P) break;
          D > 1114111 && ot(`Invalid Unicode code point ${qe(D)} encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF).`), c[d++] = 240 | D >> 18, c[d++] = 128 | D >> 12 & 63, c[d++] = 128 | D >> 6 & 63, c[d++] = 128 | D & 63, L++;
        }
      }
      return c[d] = 0, d - w;
    }, an = (a, c, d) => {
      var p = zt(a) + 1, w = new Array(p), P = wn(a, w, 0, w.length);
      return w.length = P, w;
    }, zn = () => {
      var _a3;
      if (!dt.length) {
        var a = null;
        if (o) {
          var c = 256, d = Buffer.alloc(c), p = 0, w = process.stdin.fd;
          try {
            p = m.readSync(w, d, 0, c);
          } catch (P) {
            if (P.toString().includes("EOF")) p = 0;
            else throw P;
          }
          p > 0 && (a = d.slice(0, p).toString("utf-8"));
        } else ((_a3 = globalThis.window) == null ? void 0 : _a3.prompt) && (a = window.prompt("Input: "), a !== null && (a += `
`));
        if (!a) return null;
        dt = an(a);
      }
      return dt.shift();
    }, vn = {
      ttys: [],
      init() {
      },
      shutdown() {
      },
      register(a, c) {
        vn.ttys[a] = {
          input: [],
          output: [],
          ops: c
        }, b.registerDevice(a, vn.stream_ops);
      },
      stream_ops: {
        open(a) {
          var c = vn.ttys[a.node.rdev];
          if (!c) throw new b.ErrnoError(43);
          a.tty = c, a.seekable = false;
        },
        close(a) {
          a.tty.ops.fsync(a.tty);
        },
        fsync(a) {
          a.tty.ops.fsync(a.tty);
        },
        read(a, c, d, p, w) {
          if (!a.tty || !a.tty.ops.get_char) throw new b.ErrnoError(60);
          for (var P = 0, L = 0; L < p; L++) {
            var D;
            try {
              D = a.tty.ops.get_char(a.tty);
            } catch {
              throw new b.ErrnoError(29);
            }
            if (D === void 0 && P === 0) throw new b.ErrnoError(6);
            if (D == null) break;
            P++, c[d + L] = D;
          }
          return P && (a.node.atime = Date.now()), P;
        },
        write(a, c, d, p, w) {
          if (!a.tty || !a.tty.ops.put_char) throw new b.ErrnoError(60);
          try {
            for (var P = 0; P < p; P++) a.tty.ops.put_char(a.tty, c[d + P]);
          } catch {
            throw new b.ErrnoError(29);
          }
          return p && (a.node.mtime = a.node.ctime = Date.now()), P;
        }
      },
      default_tty_ops: {
        get_char(a) {
          return zn();
        },
        put_char(a, c) {
          c === null || c === 10 ? (E(Ie(a.output)), a.output = []) : c != 0 && a.output.push(c);
        },
        fsync(a) {
          var _a3;
          ((_a3 = a.output) == null ? void 0 : _a3.length) > 0 && (E(Ie(a.output)), a.output = []);
        },
        ioctl_tcgets(a) {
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
        ioctl_tcsets(a, c, d) {
          return 0;
        },
        ioctl_tiocgwinsz(a) {
          return [
            24,
            80
          ];
        }
      },
      default_tty1_ops: {
        put_char(a, c) {
          c === null || c === 10 ? (R(Ie(a.output)), a.output = []) : c != 0 && a.output.push(c);
        },
        fsync(a) {
          var _a3;
          ((_a3 = a.output) == null ? void 0 : _a3.length) > 0 && (R(Ie(a.output)), a.output = []);
        }
      }
    }, at = (a) => {
      ge("internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported");
    }, $e = {
      ops_table: null,
      mount(a) {
        return $e.createNode(null, "/", 16895, 0);
      },
      createNode(a, c, d, p) {
        if (b.isBlkdev(d) || b.isFIFO(d)) throw new b.ErrnoError(63);
        $e.ops_table || ($e.ops_table = {
          dir: {
            node: {
              getattr: $e.node_ops.getattr,
              setattr: $e.node_ops.setattr,
              lookup: $e.node_ops.lookup,
              mknod: $e.node_ops.mknod,
              rename: $e.node_ops.rename,
              unlink: $e.node_ops.unlink,
              rmdir: $e.node_ops.rmdir,
              readdir: $e.node_ops.readdir,
              symlink: $e.node_ops.symlink
            },
            stream: {
              llseek: $e.stream_ops.llseek
            }
          },
          file: {
            node: {
              getattr: $e.node_ops.getattr,
              setattr: $e.node_ops.setattr
            },
            stream: {
              llseek: $e.stream_ops.llseek,
              read: $e.stream_ops.read,
              write: $e.stream_ops.write,
              mmap: $e.stream_ops.mmap,
              msync: $e.stream_ops.msync
            }
          },
          link: {
            node: {
              getattr: $e.node_ops.getattr,
              setattr: $e.node_ops.setattr,
              readlink: $e.node_ops.readlink
            },
            stream: {}
          },
          chrdev: {
            node: {
              getattr: $e.node_ops.getattr,
              setattr: $e.node_ops.setattr
            },
            stream: b.chrdev_stream_ops
          }
        });
        var w = b.createNode(a, c, d, p);
        return b.isDir(w.mode) ? (w.node_ops = $e.ops_table.dir.node, w.stream_ops = $e.ops_table.dir.stream, w.contents = {}) : b.isFile(w.mode) ? (w.node_ops = $e.ops_table.file.node, w.stream_ops = $e.ops_table.file.stream, w.usedBytes = 0, w.contents = $e.emptyFileContents ?? ($e.emptyFileContents = new Uint8Array(0))) : b.isLink(w.mode) ? (w.node_ops = $e.ops_table.link.node, w.stream_ops = $e.ops_table.link.stream) : b.isChrdev(w.mode) && (w.node_ops = $e.ops_table.chrdev.node, w.stream_ops = $e.ops_table.chrdev.stream), w.atime = w.mtime = w.ctime = Date.now(), a && (a.contents[c] = w, a.atime = a.mtime = a.ctime = w.atime), w;
      },
      getFileDataAsTypedArray(a) {
        return M(b.isFile(a.mode), "getFileDataAsTypedArray called on non-file"), a.contents.subarray(0, a.usedBytes);
      },
      expandFileStorage(a, c) {
        var d = a.contents.length;
        if (!(d >= c)) {
          var p = 1024 * 1024;
          c = Math.max(c, d * (d < p ? 2 : 1.125) >>> 0), d && (c = Math.max(c, 256));
          var w = $e.getFileDataAsTypedArray(a);
          a.contents = new Uint8Array(c), a.contents.set(w);
        }
      },
      resizeFileStorage(a, c) {
        if (a.usedBytes != c) {
          var d = a.contents;
          a.contents = new Uint8Array(c), a.contents.set(d.subarray(0, Math.min(c, a.usedBytes))), a.usedBytes = c;
        }
      },
      node_ops: {
        getattr(a) {
          var c = {};
          return c.dev = b.isChrdev(a.mode) ? a.id : 1, c.ino = a.id, c.mode = a.mode, c.nlink = 1, c.uid = 0, c.gid = 0, c.rdev = a.rdev, b.isDir(a.mode) ? c.size = 4096 : b.isFile(a.mode) ? c.size = a.usedBytes : b.isLink(a.mode) ? c.size = a.link.length : c.size = 0, c.atime = new Date(a.atime), c.mtime = new Date(a.mtime), c.ctime = new Date(a.ctime), c.blksize = 4096, c.blocks = Math.ceil(c.size / c.blksize), c;
        },
        setattr(a, c) {
          for (const d of [
            "mode",
            "atime",
            "mtime",
            "ctime"
          ]) c[d] != null && (a[d] = c[d]);
          c.size !== void 0 && $e.resizeFileStorage(a, c.size);
        },
        lookup(a, c) {
          throw new b.ErrnoError(44);
        },
        mknod(a, c, d, p) {
          return $e.createNode(a, c, d, p);
        },
        rename(a, c, d) {
          var p;
          try {
            p = b.lookupNode(c, d);
          } catch {
          }
          if (p) {
            if (b.isDir(a.mode)) for (var w in p.contents) throw new b.ErrnoError(55);
            b.hashRemoveNode(p);
          }
          delete a.parent.contents[a.name], c.contents[d] = a, a.name = d, c.ctime = c.mtime = a.parent.ctime = a.parent.mtime = Date.now();
        },
        unlink(a, c) {
          delete a.contents[c], a.ctime = a.mtime = Date.now();
        },
        rmdir(a, c) {
          var d = b.lookupNode(a, c);
          for (var p in d.contents) throw new b.ErrnoError(55);
          delete a.contents[c], a.ctime = a.mtime = Date.now();
        },
        readdir(a) {
          return [
            ".",
            "..",
            ...Object.keys(a.contents)
          ];
        },
        symlink(a, c, d) {
          var p = $e.createNode(a, c, 41471, 0);
          return p.link = d, p;
        },
        readlink(a) {
          if (!b.isLink(a.mode)) throw new b.ErrnoError(28);
          return a.link;
        }
      },
      stream_ops: {
        read(a, c, d, p, w) {
          var P = a.node.contents;
          if (w >= a.node.usedBytes) return 0;
          var L = Math.min(a.node.usedBytes - w, p);
          return M(L >= 0), c.set(P.subarray(w, w + L), d), L;
        },
        write(a, c, d, p, w, P) {
          if (M(c.subarray, "FS.write expects a TypedArray"), c.buffer === Oe.buffer && (P = false), !p) return 0;
          var L = a.node;
          return L.mtime = L.ctime = Date.now(), P ? (M(w === 0, "canOwn must imply no weird position inside the file"), L.contents = c.subarray(d, d + p), L.usedBytes = p) : L.usedBytes === 0 && w === 0 ? (L.contents = c.slice(d, d + p), L.usedBytes = p) : ($e.expandFileStorage(L, w + p), L.contents.set(c.subarray(d, d + p), w), L.usedBytes = Math.max(L.usedBytes, w + p)), p;
        },
        llseek(a, c, d) {
          var p = c;
          if (d === 1 ? p += a.position : d === 2 && b.isFile(a.node.mode) && (p += a.node.usedBytes), p < 0) throw new b.ErrnoError(28);
          return p;
        },
        mmap(a, c, d, p, w) {
          if (!b.isFile(a.node.mode)) throw new b.ErrnoError(43);
          var P, L, D = a.node.contents;
          if (!(w & 2) && D.buffer === Oe.buffer) L = false, P = D.byteOffset;
          else {
            if (L = true, P = at(), !P) throw new b.ErrnoError(48);
            D && ((d > 0 || d + c < D.length) && (D.subarray ? D = D.subarray(d, d + c) : D = Array.prototype.slice.call(D, d, d + c)), Oe.set(D, P));
          }
          return {
            ptr: P,
            allocated: L
          };
        },
        msync(a, c, d, p, w) {
          return $e.stream_ops.write(a, c, 0, p, d, false), 0;
        }
      }
    }, Ft = (a) => {
      if (typeof a != "string") return a;
      var c = {
        r: 0,
        "r+": 2,
        w: 577,
        "w+": 578,
        a: 1089,
        "a+": 1090
      }, d = c[a];
      if (typeof d > "u") throw new Error(`Unknown file open mode: ${a}`);
      return d;
    }, gn = (a) => (typeof a == "string" && (a = an(a)), a.subarray || (a = new Uint8Array(a)), a), nn = (a, c) => {
      var d = 0;
      return a && (d |= 365), c && (d |= 146), d;
    }, jr = (a) => tt(nu(a)), Cr = {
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
    }, ds = async (a) => {
      var c = await k(a);
      return M(c, `Loading data file "${a}" failed (no arrayBuffer).`), new Uint8Array(c);
    }, fs = (...a) => b.createDataFile(...a), z = (a) => {
      for (var c = a; ; ) {
        if (!lt[a]) return a;
        a = c + Math.random();
      }
    }, he = 0, ze = null, lt = {}, ft = null, Ke = (a) => {
      var _a3;
      if (he--, (_a3 = n.monitorRunDependencies) == null ? void 0 : _a3.call(n, he), M(a, "removeRunDependency requires an ID"), M(lt[a]), delete lt[a], he == 0 && (ft !== null && (clearInterval(ft), ft = null), ze)) {
        var c = ze;
        ze = null, c();
      }
    }, wt = (a) => {
      var _a3, _b3;
      he++, (_a3 = n.monitorRunDependencies) == null ? void 0 : _a3.call(n, he), M(a, "addRunDependency requires an ID"), M(!lt[a]), lt[a] = 1, ft === null && globalThis.setInterval && (ft = setInterval(() => {
        if (O) {
          clearInterval(ft), ft = null;
          return;
        }
        var c = false;
        for (var d in lt) c || (c = true, R("still waiting on run dependencies:")), R(`dependency: ${d}`);
        c && R("(end of list)");
      }, 1e4), (_b3 = ft.unref) == null ? void 0 : _b3.call(ft));
    }, St = [], Nt = async (a, c) => {
      typeof Browser < "u" && Browser.init();
      for (var d of St) if (d.canHandle(c)) return M(d.handle.constructor.name === "AsyncFunction", "Filesystem plugin handlers must be async functions (See #24914)"), d.handle(a, c);
      return a;
    }, xt = async (a, c, d, p, w, P, L, D) => {
      var $ = c ? fn.resolve(ut.join2(a, c)) : a, be = z(`cp ${$}`);
      wt(be);
      try {
        var Ce = d;
        typeof d == "string" && (Ce = await ds(d)), Ce = await Nt(Ce, $), D == null ? void 0 : D(), P || fs(a, c, Ce, p, w, L);
      } finally {
        Ke(be);
      }
    }, _n = (a, c, d, p, w, P, L, D, $, be) => {
      xt(a, c, d, p, w, D, $, be).then(P).catch(L);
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
        constructor(a) {
          super(ke ? jr(a) : "");
          __publicField(this, "name", "ErrnoError");
          this.errno = a;
          for (var c in Cr) if (Cr[c] === a) {
            this.code = c;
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
        set object(a) {
          this.node = a;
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
        set flags(a) {
          this.shared.flags = a;
        }
        get position() {
          return this.shared.position;
        }
        set position(a) {
          this.shared.position = a;
        }
      },
      FSNode: class {
        constructor(a, c, d, p) {
          __publicField(this, "node_ops", {});
          __publicField(this, "stream_ops", {});
          __publicField(this, "readMode", 365);
          __publicField(this, "writeMode", 146);
          __publicField(this, "mounted", null);
          a || (a = this), this.parent = a, this.mount = a.mount, this.id = b.nextInode++, this.name = c, this.mode = d, this.rdev = p, this.atime = this.mtime = this.ctime = Date.now();
        }
        get read() {
          return (this.mode & this.readMode) === this.readMode;
        }
        set read(a) {
          a ? this.mode |= this.readMode : this.mode &= ~this.readMode;
        }
        get write() {
          return (this.mode & this.writeMode) === this.writeMode;
        }
        set write(a) {
          a ? this.mode |= this.writeMode : this.mode &= ~this.writeMode;
        }
        get isFolder() {
          return b.isDir(this.mode);
        }
        get isDevice() {
          return b.isChrdev(this.mode);
        }
      },
      lookupPath(a, c = {}) {
        if (!a) throw new b.ErrnoError(44);
        c.follow_mount ?? (c.follow_mount = true), ut.isAbs(a) || (a = b.cwd() + "/" + a);
        e: for (var d = 0; d < 40; d++) {
          for (var p = a.split("/").filter((be) => !!be), w = b.root, P = "/", L = 0; L < p.length; L++) {
            var D = L === p.length - 1;
            if (D && c.parent) break;
            if (p[L] !== ".") {
              if (p[L] === "..") {
                if (P = ut.dirname(P), b.isRoot(w)) {
                  a = P + "/" + p.slice(L + 1).join("/"), d--;
                  continue e;
                } else w = w.parent;
                continue;
              }
              P = ut.join2(P, p[L]);
              try {
                w = b.lookupNode(w, p[L]);
              } catch (be) {
                if ((be == null ? void 0 : be.errno) === 44 && D && c.noent_okay) return {
                  path: P
                };
                throw be;
              }
              if (b.isMountpoint(w) && (!D || c.follow_mount) && (w = w.mounted.root), b.isLink(w.mode) && (!D || c.follow)) {
                if (!w.node_ops.readlink) throw new b.ErrnoError(52);
                var $ = w.node_ops.readlink(w);
                ut.isAbs($) || ($ = ut.dirname(P) + "/" + $), a = $ + "/" + p.slice(L + 1).join("/");
                continue e;
              }
            }
          }
          return {
            path: P,
            node: w
          };
        }
        throw new b.ErrnoError(32);
      },
      getPath(a) {
        for (var c; ; ) {
          if (b.isRoot(a)) {
            var d = a.mount.mountpoint;
            return c ? d[d.length - 1] !== "/" ? `${d}/${c}` : d + c : d;
          }
          c = c ? `${a.name}/${c}` : a.name, a = a.parent;
        }
      },
      hashName(a, c) {
        for (var d = 0, p = 0; p < c.length; p++) d = (d << 5) - d + c.charCodeAt(p) | 0;
        return (a + d >>> 0) % b.nameTable.length;
      },
      hashAddNode(a) {
        var c = b.hashName(a.parent.id, a.name);
        a.name_next = b.nameTable[c], b.nameTable[c] = a;
      },
      hashRemoveNode(a) {
        var c = b.hashName(a.parent.id, a.name);
        if (b.nameTable[c] === a) b.nameTable[c] = a.name_next;
        else for (var d = b.nameTable[c]; d; ) {
          if (d.name_next === a) {
            d.name_next = a.name_next;
            break;
          }
          d = d.name_next;
        }
      },
      lookupNode(a, c) {
        var d = b.mayLookup(a);
        if (d) throw new b.ErrnoError(d);
        for (var p = b.hashName(a.id, c), w = b.nameTable[p]; w; w = w.name_next) {
          var P = w.name;
          if (w.parent.id === a.id && P === c) return w;
        }
        return b.lookup(a, c);
      },
      createNode(a, c, d, p) {
        M(typeof a == "object");
        var w = new b.FSNode(a, c, d, p);
        return b.hashAddNode(w), w;
      },
      destroyNode(a) {
        b.hashRemoveNode(a);
      },
      isRoot(a) {
        return a === a.parent;
      },
      isMountpoint(a) {
        return !!a.mounted;
      },
      isFile(a) {
        return (a & 61440) === 32768;
      },
      isDir(a) {
        return (a & 61440) === 16384;
      },
      isLink(a) {
        return (a & 61440) === 40960;
      },
      isChrdev(a) {
        return (a & 61440) === 8192;
      },
      isBlkdev(a) {
        return (a & 61440) === 24576;
      },
      isFIFO(a) {
        return (a & 61440) === 4096;
      },
      isSocket(a) {
        return (a & 49152) === 49152;
      },
      flagsToPermissionString(a) {
        var c = [
          "r",
          "w",
          "rw"
        ][a & 3];
        return a & 512 && (c += "w"), c;
      },
      nodePermissions(a, c) {
        return b.ignorePermissions ? 0 : c.includes("r") && !(a.mode & 292) || c.includes("w") && !(a.mode & 146) || c.includes("x") && !(a.mode & 73) ? 2 : 0;
      },
      mayLookup(a) {
        if (!b.isDir(a.mode)) return 54;
        var c = b.nodePermissions(a, "x");
        return c || (a.node_ops.lookup ? 0 : 2);
      },
      mayCreate(a, c) {
        if (!b.isDir(a.mode)) return 54;
        try {
          var d = b.lookupNode(a, c);
          return 20;
        } catch {
        }
        return b.nodePermissions(a, "wx");
      },
      mayDelete(a, c, d) {
        var p;
        try {
          p = b.lookupNode(a, c);
        } catch (P) {
          return P.errno;
        }
        var w = b.nodePermissions(a, "wx");
        if (w) return w;
        if (d) {
          if (!b.isDir(p.mode)) return 54;
          if (b.isRoot(p) || b.getPath(p) === b.cwd()) return 10;
        } else if (b.isDir(p.mode)) return 31;
        return 0;
      },
      mayOpen(a, c) {
        if (!a) return 44;
        if (b.isLink(a.mode)) return 32;
        var d = b.flagsToPermissionString(c);
        return b.isDir(a.mode) && (d !== "r" || c & 576) ? 31 : b.nodePermissions(a, d);
      },
      checkOpExists(a, c) {
        if (!a) throw new b.ErrnoError(c);
        return a;
      },
      MAX_OPEN_FDS: 4096,
      nextfd() {
        for (var a = 0; a <= b.MAX_OPEN_FDS; a++) if (!b.streams[a]) return a;
        throw new b.ErrnoError(33);
      },
      getStreamChecked(a) {
        var c = b.getStream(a);
        if (!c) throw new b.ErrnoError(8);
        return c;
      },
      getStream: (a) => b.streams[a],
      createStream(a, c = -1) {
        return M(c >= -1), a = Object.assign(new b.FSStream(), a), c == -1 && (c = b.nextfd()), a.fd = c, b.streams[c] = a, a;
      },
      closeStream(a) {
        b.streams[a] = null;
      },
      dupStream(a, c = -1) {
        var _a3, _b3;
        var d = b.createStream(a, c);
        return (_b3 = (_a3 = d.stream_ops) == null ? void 0 : _a3.dup) == null ? void 0 : _b3.call(_a3, d), d;
      },
      doSetAttr(a, c, d) {
        var p = a == null ? void 0 : a.stream_ops.setattr, w = p ? a : c;
        p ?? (p = c.node_ops.setattr), b.checkOpExists(p, 63), p(w, d);
      },
      chrdev_stream_ops: {
        open(a) {
          var _a3, _b3;
          var c = b.getDevice(a.node.rdev);
          a.stream_ops = c.stream_ops, (_b3 = (_a3 = a.stream_ops).open) == null ? void 0 : _b3.call(_a3, a);
        },
        llseek() {
          throw new b.ErrnoError(70);
        }
      },
      major: (a) => a >> 8,
      minor: (a) => a & 255,
      makedev: (a, c) => a << 8 | c,
      registerDevice(a, c) {
        b.devices[a] = {
          stream_ops: c
        };
      },
      getDevice: (a) => b.devices[a],
      getMounts(a) {
        for (var c = [], d = [
          a
        ]; d.length; ) {
          var p = d.pop();
          c.push(p), d.push(...p.mounts);
        }
        return c;
      },
      syncfs(a, c) {
        typeof a == "function" && (c = a, a = false), b.syncFSRequests++, b.syncFSRequests > 1 && R(`warning: ${b.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);
        var d = b.getMounts(b.root.mount), p = 0;
        function w(D) {
          return M(b.syncFSRequests > 0), b.syncFSRequests--, c(D);
        }
        function P(D) {
          if (D) return P.errored ? void 0 : (P.errored = true, w(D));
          ++p >= d.length && w(null);
        }
        for (var L of d) L.type.syncfs ? L.type.syncfs(L, a, P) : P(null);
      },
      mount(a, c, d) {
        if (typeof a == "string") throw a;
        var p = d === "/", w = !d, P;
        if (p && b.root) throw new b.ErrnoError(10);
        if (!p && !w) {
          var L = b.lookupPath(d, {
            follow_mount: false
          });
          if (d = L.path, P = L.node, b.isMountpoint(P)) throw new b.ErrnoError(10);
          if (!b.isDir(P.mode)) throw new b.ErrnoError(54);
        }
        var D = {
          type: a,
          opts: c,
          mountpoint: d,
          mounts: []
        }, $ = a.mount(D);
        return $.mount = D, D.root = $, p ? b.root = $ : P && (P.mounted = D, P.mount && P.mount.mounts.push(D)), $;
      },
      unmount(a) {
        var c = b.lookupPath(a, {
          follow_mount: false
        });
        if (!b.isMountpoint(c.node)) throw new b.ErrnoError(28);
        var d = c.node, p = d.mounted, w = b.getMounts(p);
        for (var [P, L] of Object.entries(b.nameTable)) for (; L; ) {
          var D = L.name_next;
          w.includes(L.mount) && b.destroyNode(L), L = D;
        }
        d.mounted = null;
        var $ = d.mount.mounts.indexOf(p);
        M($ !== -1), d.mount.mounts.splice($, 1);
      },
      lookup(a, c) {
        return a.node_ops.lookup(a, c);
      },
      mknod(a, c, d) {
        var p = b.lookupPath(a, {
          parent: true
        }), w = p.node, P = ut.basename(a);
        if (!P) throw new b.ErrnoError(28);
        if (P === "." || P === "..") throw new b.ErrnoError(20);
        var L = b.mayCreate(w, P);
        if (L) throw new b.ErrnoError(L);
        if (!w.node_ops.mknod) throw new b.ErrnoError(63);
        return w.node_ops.mknod(w, P, c, d);
      },
      statfs(a) {
        return b.statfsNode(b.lookupPath(a, {
          follow: true
        }).node);
      },
      statfsStream(a) {
        return b.statfsNode(a.node);
      },
      statfsNode(a) {
        var c = {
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
        return a.node_ops.statfs && Object.assign(c, a.node_ops.statfs(a.mount.opts.root)), c;
      },
      create(a, c = 438) {
        return c &= 4095, c |= 32768, b.mknod(a, c, 0);
      },
      mkdir(a, c = 511) {
        return c &= 1023, c |= 16384, b.mknod(a, c, 0);
      },
      mkdirTree(a, c) {
        var d = a.split("/"), p = "";
        for (var w of d) if (w) {
          (p || ut.isAbs(a)) && (p += "/"), p += w;
          try {
            b.mkdir(p, c);
          } catch (P) {
            if (P.errno != 20) throw P;
          }
        }
      },
      mkdev(a, c, d) {
        return typeof d > "u" && (d = c, c = 438), c |= 8192, b.mknod(a, c, d);
      },
      symlink(a, c) {
        if (!fn.resolve(a)) throw new b.ErrnoError(44);
        var d = b.lookupPath(c, {
          parent: true
        }), p = d.node;
        if (!p) throw new b.ErrnoError(44);
        var w = ut.basename(c), P = b.mayCreate(p, w);
        if (P) throw new b.ErrnoError(P);
        if (!p.node_ops.symlink) throw new b.ErrnoError(63);
        return p.node_ops.symlink(p, w, a);
      },
      rename(a, c) {
        var d = ut.dirname(a), p = ut.dirname(c), w = ut.basename(a), P = ut.basename(c), L, D, $;
        if (L = b.lookupPath(a, {
          parent: true
        }), D = L.node, L = b.lookupPath(c, {
          parent: true
        }), $ = L.node, !D || !$) throw new b.ErrnoError(44);
        if (D.mount !== $.mount) throw new b.ErrnoError(75);
        var be = b.lookupNode(D, w), Ce = fn.relative(a, p);
        if (Ce.charAt(0) !== ".") throw new b.ErrnoError(28);
        if (Ce = fn.relative(c, d), Ce.charAt(0) !== ".") throw new b.ErrnoError(55);
        var Ve;
        try {
          Ve = b.lookupNode($, P);
        } catch {
        }
        if (be !== Ve) {
          var He = b.isDir(be.mode), Re = b.mayDelete(D, w, He);
          if (Re) throw new b.ErrnoError(Re);
          if (Re = Ve ? b.mayDelete($, P, He) : b.mayCreate($, P), Re) throw new b.ErrnoError(Re);
          if (!D.node_ops.rename) throw new b.ErrnoError(63);
          if (b.isMountpoint(be) || Ve && b.isMountpoint(Ve)) throw new b.ErrnoError(10);
          if ($ !== D && (Re = b.nodePermissions(D, "w"), Re)) throw new b.ErrnoError(Re);
          b.hashRemoveNode(be);
          try {
            D.node_ops.rename(be, $, P), be.parent = $;
          } catch (Qe) {
            throw Qe;
          } finally {
            b.hashAddNode(be);
          }
        }
      },
      rmdir(a) {
        var c = b.lookupPath(a, {
          parent: true
        }), d = c.node, p = ut.basename(a), w = b.lookupNode(d, p), P = b.mayDelete(d, p, true);
        if (P) throw new b.ErrnoError(P);
        if (!d.node_ops.rmdir) throw new b.ErrnoError(63);
        if (b.isMountpoint(w)) throw new b.ErrnoError(10);
        d.node_ops.rmdir(d, p), b.destroyNode(w);
      },
      readdir(a) {
        var c = b.lookupPath(a, {
          follow: true
        }), d = c.node, p = b.checkOpExists(d.node_ops.readdir, 54);
        return p(d);
      },
      unlink(a) {
        var c = b.lookupPath(a, {
          parent: true
        }), d = c.node;
        if (!d) throw new b.ErrnoError(44);
        var p = ut.basename(a), w = b.lookupNode(d, p), P = b.mayDelete(d, p, false);
        if (P) throw new b.ErrnoError(P);
        if (!d.node_ops.unlink) throw new b.ErrnoError(63);
        if (b.isMountpoint(w)) throw new b.ErrnoError(10);
        d.node_ops.unlink(d, p), b.destroyNode(w);
      },
      readlink(a) {
        var c = b.lookupPath(a), d = c.node;
        if (!d) throw new b.ErrnoError(44);
        if (!d.node_ops.readlink) throw new b.ErrnoError(28);
        return d.node_ops.readlink(d);
      },
      stat(a, c) {
        var d = b.lookupPath(a, {
          follow: !c
        }), p = d.node, w = b.checkOpExists(p.node_ops.getattr, 63);
        return w(p);
      },
      fstat(a) {
        var c = b.getStreamChecked(a), d = c.node, p = c.stream_ops.getattr, w = p ? c : d;
        return p ?? (p = d.node_ops.getattr), b.checkOpExists(p, 63), p(w);
      },
      lstat(a) {
        return b.stat(a, true);
      },
      doChmod(a, c, d, p) {
        b.doSetAttr(a, c, {
          mode: d & 4095 | c.mode & -4096,
          ctime: Date.now(),
          dontFollow: p
        });
      },
      chmod(a, c, d) {
        var p;
        if (typeof a == "string") {
          var w = b.lookupPath(a, {
            follow: !d
          });
          p = w.node;
        } else p = a;
        b.doChmod(null, p, c, d);
      },
      lchmod(a, c) {
        b.chmod(a, c, true);
      },
      fchmod(a, c) {
        var d = b.getStreamChecked(a);
        b.doChmod(d, d.node, c, false);
      },
      doChown(a, c, d) {
        b.doSetAttr(a, c, {
          timestamp: Date.now(),
          dontFollow: d
        });
      },
      chown(a, c, d, p) {
        var w;
        if (typeof a == "string") {
          var P = b.lookupPath(a, {
            follow: !p
          });
          w = P.node;
        } else w = a;
        b.doChown(null, w, p);
      },
      lchown(a, c, d) {
        b.chown(a, c, d, true);
      },
      fchown(a, c, d) {
        var p = b.getStreamChecked(a);
        b.doChown(p, p.node, false);
      },
      doTruncate(a, c, d) {
        if (b.isDir(c.mode)) throw new b.ErrnoError(31);
        if (!b.isFile(c.mode)) throw new b.ErrnoError(28);
        var p = b.nodePermissions(c, "w");
        if (p) throw new b.ErrnoError(p);
        b.doSetAttr(a, c, {
          size: d,
          timestamp: Date.now()
        });
      },
      truncate(a, c) {
        if (c < 0) throw new b.ErrnoError(28);
        var d;
        if (typeof a == "string") {
          var p = b.lookupPath(a, {
            follow: true
          });
          d = p.node;
        } else d = a;
        b.doTruncate(null, d, c);
      },
      ftruncate(a, c) {
        var d = b.getStreamChecked(a);
        if (c < 0 || !(d.flags & 2097155)) throw new b.ErrnoError(28);
        b.doTruncate(d, d.node, c);
      },
      utime(a, c, d) {
        var p = b.lookupPath(a, {
          follow: true
        }), w = p.node, P = b.checkOpExists(w.node_ops.setattr, 63);
        P(w, {
          atime: c,
          mtime: d
        });
      },
      open(a, c, d = 438) {
        if (a === "") throw new b.ErrnoError(44);
        c = Ft(c), c & 64 ? d = d & 4095 | 32768 : d = 0;
        var p, w;
        if (typeof a == "object") p = a;
        else {
          w = a.endsWith("/");
          var P = b.lookupPath(a, {
            follow: !(c & 131072),
            noent_okay: true
          });
          p = P.node, a = P.path;
        }
        var L = false;
        if (c & 64) if (p) {
          if (c & 128) throw new b.ErrnoError(20);
        } else {
          if (w) throw new b.ErrnoError(31);
          p = b.mknod(a, d | 511, 0), L = true;
        }
        if (!p) throw new b.ErrnoError(44);
        if (b.isChrdev(p.mode) && (c &= -513), c & 65536 && !b.isDir(p.mode)) throw new b.ErrnoError(54);
        if (!L) {
          var D = b.mayOpen(p, c);
          if (D) throw new b.ErrnoError(D);
        }
        c & 512 && !L && b.truncate(p, 0), c &= -131713;
        var $ = b.createStream({
          node: p,
          path: b.getPath(p),
          flags: c,
          seekable: true,
          position: 0,
          stream_ops: p.stream_ops,
          ungotten: [],
          error: false
        });
        return $.stream_ops.open && $.stream_ops.open($), L && b.chmod(p, d & 511), $;
      },
      close(a) {
        if (b.isClosed(a)) throw new b.ErrnoError(8);
        a.getdents && (a.getdents = null);
        try {
          a.stream_ops.close && a.stream_ops.close(a);
        } catch (c) {
          throw c;
        } finally {
          b.closeStream(a.fd);
        }
        a.fd = null;
      },
      isClosed(a) {
        return a.fd === null;
      },
      llseek(a, c, d) {
        if (b.isClosed(a)) throw new b.ErrnoError(8);
        if (!a.seekable || !a.stream_ops.llseek) throw new b.ErrnoError(70);
        if (d != 0 && d != 1 && d != 2) throw new b.ErrnoError(28);
        return a.position = a.stream_ops.llseek(a, c, d), a.ungotten = [], a.position;
      },
      read(a, c, d, p, w) {
        if (M(d >= 0), p < 0 || w < 0) throw new b.ErrnoError(28);
        if (b.isClosed(a)) throw new b.ErrnoError(8);
        if ((a.flags & 2097155) === 1) throw new b.ErrnoError(8);
        if (b.isDir(a.node.mode)) throw new b.ErrnoError(31);
        if (!a.stream_ops.read) throw new b.ErrnoError(28);
        var P = typeof w < "u";
        if (!P) w = a.position;
        else if (!a.seekable) throw new b.ErrnoError(70);
        var L = a.stream_ops.read(a, c, d, p, w);
        return P || (a.position += L), L;
      },
      write(a, c, d, p, w, P) {
        if (M(d >= 0), M(c.subarray, "FS.write expects a TypedArray"), p < 0 || w < 0) throw new b.ErrnoError(28);
        if (b.isClosed(a)) throw new b.ErrnoError(8);
        if (!(a.flags & 2097155)) throw new b.ErrnoError(8);
        if (b.isDir(a.node.mode)) throw new b.ErrnoError(31);
        if (!a.stream_ops.write) throw new b.ErrnoError(28);
        a.seekable && a.flags & 1024 && b.llseek(a, 0, 2);
        var L = typeof w < "u";
        if (!L) w = a.position;
        else if (!a.seekable) throw new b.ErrnoError(70);
        var D = a.stream_ops.write(a, c, d, p, w, P);
        return L || (a.position += D), D;
      },
      mmap(a, c, d, p, w) {
        if (p & 2 && !(w & 2) && (a.flags & 2097155) !== 2) throw new b.ErrnoError(2);
        if ((a.flags & 2097155) === 1) throw new b.ErrnoError(2);
        if (!a.stream_ops.mmap) throw new b.ErrnoError(43);
        if (!c) throw new b.ErrnoError(28);
        return a.stream_ops.mmap(a, c, d, p, w);
      },
      msync(a, c, d, p, w) {
        return M(d >= 0), a.stream_ops.msync ? a.stream_ops.msync(a, c, d, p, w) : 0;
      },
      ioctl(a, c, d) {
        if (!a.stream_ops.ioctl) throw new b.ErrnoError(59);
        return a.stream_ops.ioctl(a, c, d);
      },
      readFile(a, c = {}) {
        c.flags = c.flags || 0, c.encoding = c.encoding || "binary", c.encoding !== "utf8" && c.encoding !== "binary" && ge(`Invalid encoding type "${c.encoding}"`);
        var d = b.open(a, c.flags), p = b.stat(a), w = p.size, P = new Uint8Array(w);
        return b.read(d, P, 0, w, 0), c.encoding === "utf8" && (P = Ie(P)), b.close(d), P;
      },
      writeFile(a, c, d = {}) {
        d.flags = d.flags || 577;
        var p = b.open(a, d.flags, d.mode);
        c = gn(c), b.write(p, c, 0, c.byteLength, void 0, d.canOwn), b.close(p);
      },
      cwd: () => b.currentPath,
      chdir(a) {
        var c = b.lookupPath(a, {
          follow: true
        });
        if (c.node === null) throw new b.ErrnoError(44);
        if (!b.isDir(c.node.mode)) throw new b.ErrnoError(54);
        var d = b.nodePermissions(c.node, "x");
        if (d) throw new b.ErrnoError(d);
        b.currentPath = c.path;
      },
      createDefaultDirectories() {
        b.mkdir("/tmp"), b.mkdir("/home"), b.mkdir("/home/web_user");
      },
      createDefaultDevices() {
        b.mkdir("/dev"), b.registerDevice(b.makedev(1, 3), {
          read: () => 0,
          write: (p, w, P, L, D) => L,
          llseek: () => 0
        }), b.mkdev("/dev/null", b.makedev(1, 3)), vn.register(b.makedev(5, 0), vn.default_tty_ops), vn.register(b.makedev(6, 0), vn.default_tty1_ops), b.mkdev("/dev/tty", b.makedev(5, 0)), b.mkdev("/dev/tty1", b.makedev(6, 0));
        var a = new Uint8Array(1024), c = 0, d = () => (c === 0 && (mn(a), c = a.byteLength), a[--c]);
        b.createDevice("/dev", "random", d), b.createDevice("/dev", "urandom", d), b.mkdir("/dev/shm"), b.mkdir("/dev/shm/tmp");
      },
      createSpecialDirectories() {
        b.mkdir("/proc");
        var a = b.mkdir("/proc/self");
        b.mkdir("/proc/self/fd"), b.mount({
          mount() {
            var c = b.createNode(a, "fd", 16895, 73);
            return c.stream_ops = {
              llseek: $e.stream_ops.llseek
            }, c.node_ops = {
              lookup(d, p) {
                var w = +p, P = b.getStreamChecked(w), L = {
                  parent: null,
                  mount: {
                    mountpoint: "fake"
                  },
                  node_ops: {
                    readlink: () => P.path
                  },
                  id: w + 1
                };
                return L.parent = L, L;
              },
              readdir() {
                return Array.from(b.streams.entries()).filter(([d, p]) => p).map(([d, p]) => d.toString());
              }
            }, c;
          }
        }, {}, "/proc/self/fd");
      },
      createStandardStreams(a, c, d) {
        a ? b.createDevice("/dev", "stdin", a) : b.symlink("/dev/tty", "/dev/stdin"), c ? b.createDevice("/dev", "stdout", null, c) : b.symlink("/dev/tty", "/dev/stdout"), d ? b.createDevice("/dev", "stderr", null, d) : b.symlink("/dev/tty1", "/dev/stderr");
        var p = b.open("/dev/stdin", 0), w = b.open("/dev/stdout", 1), P = b.open("/dev/stderr", 1);
        M(p.fd === 0, `invalid handle for stdin (${p.fd})`), M(w.fd === 1, `invalid handle for stdout (${w.fd})`), M(P.fd === 2, `invalid handle for stderr (${P.fd})`);
      },
      staticInit() {
        b.nameTable = new Array(4096), b.mount($e, {}, "/"), b.createDefaultDirectories(), b.createDefaultDevices(), b.createSpecialDirectories(), b.filesystems = {
          MEMFS: $e
        };
      },
      init(a, c, d) {
        M(!b.initialized, "FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)"), b.initialized = true, a ?? (a = n.stdin), c ?? (c = n.stdout), d ?? (d = n.stderr), b.createStandardStreams(a, c, d);
      },
      quit() {
        b.initialized = false, ga(0);
        for (var a of b.streams) a && b.close(a);
      },
      findObject(a, c) {
        var d = b.analyzePath(a, c);
        return d.exists ? d.object : null;
      },
      analyzePath(a, c) {
        try {
          var d = b.lookupPath(a, {
            follow: !c
          });
          a = d.path;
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
          var d = b.lookupPath(a, {
            parent: true
          });
          p.parentExists = true, p.parentPath = d.path, p.parentObject = d.node, p.name = ut.basename(a), d = b.lookupPath(a, {
            follow: !c
          }), p.exists = true, p.path = d.path, p.object = d.node, p.name = d.node.name, p.isRoot = d.path === "/";
        } catch (w) {
          p.error = w.errno;
        }
        return p;
      },
      createPath(a, c, d, p) {
        a = typeof a == "string" ? a : b.getPath(a);
        for (var w = c.split("/").reverse(); w.length; ) {
          var P = w.pop();
          if (P) {
            var L = ut.join2(a, P);
            try {
              b.mkdir(L);
            } catch (D) {
              if (D.errno != 20) throw D;
            }
            a = L;
          }
        }
        return L;
      },
      createFile(a, c, d, p, w) {
        var P = ut.join2(typeof a == "string" ? a : b.getPath(a), c), L = nn(p, w);
        return b.create(P, L);
      },
      createDataFile(a, c, d, p, w, P) {
        var L = c;
        a && (a = typeof a == "string" ? a : b.getPath(a), L = c ? ut.join2(a, c) : a);
        var D = nn(p, w), $ = b.create(L, D);
        if (d) {
          d = gn(d), b.chmod($, D | 146);
          var be = b.open($, 577);
          b.write(be, d, 0, d.length, 0, P), b.close(be), b.chmod($, D);
        }
      },
      createDevice(a, c, d, p) {
        var _a3;
        var w = ut.join2(typeof a == "string" ? a : b.getPath(a), c), P = nn(!!d, !!p);
        (_a3 = b.createDevice).major ?? (_a3.major = 64);
        var L = b.makedev(b.createDevice.major++, 0);
        return b.registerDevice(L, {
          open(D) {
            D.seekable = false;
          },
          close(D) {
            var _a4;
            ((_a4 = p == null ? void 0 : p.buffer) == null ? void 0 : _a4.length) && p(10);
          },
          read(D, $, be, Ce, Ve) {
            for (var He = 0, Re = 0; Re < Ce; Re++) {
              var Qe;
              try {
                Qe = d();
              } catch {
                throw new b.ErrnoError(29);
              }
              if (Qe === void 0 && He === 0) throw new b.ErrnoError(6);
              if (Qe == null) break;
              He++, $[be + Re] = Qe;
            }
            return He && (D.node.atime = Date.now()), He;
          },
          write(D, $, be, Ce, Ve) {
            for (var He = 0; He < Ce; He++) try {
              p($[be + He]);
            } catch {
              throw new b.ErrnoError(29);
            }
            return Ce && (D.node.mtime = D.node.ctime = Date.now()), He;
          }
        }), b.mkdev(w, P, L);
      },
      forceLoadFile(a) {
        if (a.isDevice || a.isFolder || a.link || a.contents) return true;
        if (globalThis.XMLHttpRequest) ge("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");
        else try {
          a.contents = A(a.url);
        } catch {
          throw new b.ErrnoError(29);
        }
      },
      createLazyFile(a, c, d, p, w) {
        class P {
          constructor() {
            __publicField(this, "lengthKnown", false);
            __publicField(this, "chunks", []);
          }
          get(He) {
            if (!(He > this.length - 1 || He < 0)) {
              var Re = He % this.chunkSize, Qe = He / this.chunkSize | 0;
              return this.getter(Qe)[Re];
            }
          }
          setDataGetter(He) {
            this.getter = He;
          }
          cacheLength() {
            var He = new XMLHttpRequest();
            He.open("HEAD", d, false), He.send(null), He.status >= 200 && He.status < 300 || He.status === 304 || ge("Couldn't load " + d + ". Status: " + He.status);
            var Re = Number(He.getResponseHeader("Content-length")), Qe, mt = (Qe = He.getResponseHeader("Accept-Ranges")) && Qe === "bytes", Ct = (Qe = He.getResponseHeader("Content-Encoding")) && Qe === "gzip", Et = 1024 * 1024;
            mt || (Et = Re);
            var $t = (bn, Nn) => {
              bn > Nn && ge("invalid range (" + bn + ", " + Nn + ") or no bytes requested!"), Nn > Re - 1 && ge("only " + Re + " bytes available! programmer error!");
              var Zt = new XMLHttpRequest();
              return Zt.open("GET", d, false), Re !== Et && Zt.setRequestHeader("Range", "bytes=" + bn + "-" + Nn), Zt.responseType = "arraybuffer", Zt.overrideMimeType && Zt.overrideMimeType("text/plain; charset=x-user-defined"), Zt.send(null), Zt.status >= 200 && Zt.status < 300 || Zt.status === 304 || ge("Couldn't load " + d + ". Status: " + Zt.status), Zt.response !== void 0 ? new Uint8Array(Zt.response || []) : an(Zt.responseText || "");
            }, Jt = this;
            Jt.setDataGetter((bn) => {
              var Nn = bn * Et, Zt = (bn + 1) * Et - 1;
              return Zt = Math.min(Zt, Re - 1), typeof Jt.chunks[bn] > "u" && (Jt.chunks[bn] = $t(Nn, Zt)), typeof Jt.chunks[bn] > "u" && ge("doXHR failed!"), Jt.chunks[bn];
            }), (Ct || !Re) && (Et = Re = 1, Re = this.getter(0).length, Et = Re, E("LazyFiles on gzip forces download of the whole file when length is accessed")), this._length = Re, this._chunkSize = Et, this.lengthKnown = true;
          }
          get length() {
            return this.lengthKnown || this.cacheLength(), this._length;
          }
          get chunkSize() {
            return this.lengthKnown || this.cacheLength(), this._chunkSize;
          }
        }
        if (globalThis.XMLHttpRequest) {
          s || ge("Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc");
          var L = new P(), D = {
            isDevice: false,
            contents: L
          };
        } else var D = {
          isDevice: false,
          url: d
        };
        var $ = b.createFile(a, c, D, p, w);
        D.contents ? $.contents = D.contents : D.url && ($.contents = null, $.url = D.url), Object.defineProperties($, {
          usedBytes: {
            get: function() {
              return this.contents.length;
            }
          }
        });
        var be = {};
        for (const [Ve, He] of Object.entries($.stream_ops)) be[Ve] = (...Re) => (b.forceLoadFile($), He(...Re));
        function Ce(Ve, He, Re, Qe, mt) {
          var Ct = Ve.node.contents;
          if (mt >= Ct.length) return 0;
          var Et = Math.min(Ct.length - mt, Qe);
          if (M(Et >= 0), Ct.slice) for (var $t = 0; $t < Et; $t++) He[Re + $t] = Ct[mt + $t];
          else for (var $t = 0; $t < Et; $t++) He[Re + $t] = Ct.get(mt + $t);
          return Et;
        }
        return be.read = (Ve, He, Re, Qe, mt) => (b.forceLoadFile($), Ce(Ve, He, Re, Qe, mt)), be.mmap = (Ve, He, Re, Qe, mt) => {
          b.forceLoadFile($);
          var Ct = at();
          if (!Ct) throw new b.ErrnoError(48);
          return Ce(Ve, Oe, Ct, He, Re), {
            ptr: Ct,
            allocated: true
          };
        }, $.stream_ops = be, $;
      }
    }, Tt = {
      calculateAt(a, c, d) {
        if (ut.isAbs(c)) return c;
        var p;
        if (a === -100) p = b.cwd();
        else {
          var w = Tt.getStreamFromFD(a);
          p = w.path;
        }
        if (c.length == 0) {
          if (!d) throw new b.ErrnoError(44);
          return p;
        }
        return p + "/" + c;
      },
      writeStat(a, c) {
        q[a >> 2] = c.dev, q[a + 4 >> 2] = c.mode, q[a + 8 >> 2] = c.nlink, q[a + 12 >> 2] = c.uid, q[a + 16 >> 2] = c.gid, q[a + 20 >> 2] = c.rdev, Ne[a + 24 >> 3] = BigInt(c.size), G[a + 32 >> 2] = 4096, G[a + 36 >> 2] = c.blocks;
        var d = c.atime.getTime(), p = c.mtime.getTime(), w = c.ctime.getTime();
        return Ne[a + 40 >> 3] = BigInt(Math.floor(d / 1e3)), q[a + 48 >> 2] = d % 1e3 * 1e3 * 1e3, Ne[a + 56 >> 3] = BigInt(Math.floor(p / 1e3)), q[a + 64 >> 2] = p % 1e3 * 1e3 * 1e3, Ne[a + 72 >> 3] = BigInt(Math.floor(w / 1e3)), q[a + 80 >> 2] = w % 1e3 * 1e3 * 1e3, Ne[a + 88 >> 3] = BigInt(c.ino), 0;
      },
      writeStatFs(a, c) {
        q[a + 4 >> 2] = c.bsize, q[a + 60 >> 2] = c.bsize, Ne[a + 8 >> 3] = BigInt(c.blocks), Ne[a + 16 >> 3] = BigInt(c.bfree), Ne[a + 24 >> 3] = BigInt(c.bavail), Ne[a + 32 >> 3] = BigInt(c.files), Ne[a + 40 >> 3] = BigInt(c.ffree), q[a + 48 >> 2] = c.fsid, q[a + 64 >> 2] = c.flags, q[a + 56 >> 2] = c.namelen;
      },
      doMsync(a, c, d, p, w) {
        if (!b.isFile(c.node.mode)) throw new b.ErrnoError(43);
        if (p & 2) return 0;
        var P = Be.slice(a, a + d);
        b.msync(c, P, w, d, p);
      },
      getStreamFromFD(a) {
        var c = b.getStreamChecked(a);
        return c;
      },
      varargs: void 0,
      getStr(a) {
        var c = tt(a);
        return c;
      }
    };
    function hn(a, c, d) {
      Tt.varargs = d;
      try {
        var p = Tt.getStreamFromFD(a);
        switch (c) {
          case 0: {
            var w = Ot();
            if (w < 0) return -28;
            for (; b.streams[w]; ) w++;
            var P;
            return P = b.dupStream(p, w), P.fd;
          }
          case 1:
          case 2:
            return 0;
          case 3:
            return p.flags;
          case 4: {
            var w = Ot();
            return p.flags |= w, 0;
          }
          case 12: {
            var w = Kt(), L = 0;
            return oe[w + L >> 1] = 2, 0;
          }
          case 13:
          case 14:
            return 0;
        }
        return -28;
      } catch (D) {
        if (typeof b > "u" || D.name !== "ErrnoError") throw D;
        return -D.errno;
      }
    }
    function Hn(a, c, d) {
      Tt.varargs = d;
      try {
        var p = Tt.getStreamFromFD(a);
        switch (c) {
          case 21509:
            return p.tty ? 0 : -59;
          case 21505: {
            if (!p.tty) return -59;
            if (p.tty.ops.ioctl_tcgets) {
              var w = p.tty.ops.ioctl_tcgets(p), P = Kt();
              G[P >> 2] = w.c_iflag || 0, G[P + 4 >> 2] = w.c_oflag || 0, G[P + 8 >> 2] = w.c_cflag || 0, G[P + 12 >> 2] = w.c_lflag || 0;
              for (var L = 0; L < 32; L++) Oe[P + L + 17] = w.c_cc[L] || 0;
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
              for (var P = Kt(), D = G[P >> 2], $ = G[P + 4 >> 2], be = G[P + 8 >> 2], Ce = G[P + 12 >> 2], Ve = [], L = 0; L < 32; L++) Ve.push(Oe[P + L + 17]);
              return p.tty.ops.ioctl_tcsets(p.tty, c, {
                c_iflag: D,
                c_oflag: $,
                c_cflag: be,
                c_lflag: Ce,
                c_cc: Ve
              });
            }
            return 0;
          }
          case 21519: {
            if (!p.tty) return -59;
            var P = Kt();
            return G[P >> 2] = 0, 0;
          }
          case 21520:
            return p.tty ? -28 : -59;
          case 21537:
          case 21531: {
            var P = Kt();
            return b.ioctl(p, c, P);
          }
          case 21523: {
            if (!p.tty) return -59;
            if (p.tty.ops.ioctl_tiocgwinsz) {
              var He = p.tty.ops.ioctl_tiocgwinsz(p.tty), P = Kt();
              oe[P >> 1] = He[0], oe[P + 2 >> 1] = He[1];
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
      } catch (Re) {
        if (typeof b > "u" || Re.name !== "ErrnoError") throw Re;
        return -Re.errno;
      }
    }
    function qn(a, c, d, p) {
      Tt.varargs = p;
      try {
        c = Tt.getStr(c), c = Tt.calculateAt(a, c);
        var w = p ? Ot() : 0;
        return b.open(c, d, w).fd;
      } catch (P) {
        if (typeof b > "u" || P.name !== "ErrnoError") throw P;
        return -P.errno;
      }
    }
    var yn = () => ge("native code called abort()"), Yt = (a) => {
      for (var c = ""; ; ) {
        var d = Be[a++];
        if (!d) return c;
        c += String.fromCharCode(d);
      }
    }, Yn = {}, Cn = {}, Rr = {}, fr = class extends Error {
      constructor(c) {
        super(c), this.name = "BindingError";
      }
    }, ct = (a) => {
      throw new fr(a);
    };
    function qr(a, c, d = {}) {
      var p = c.name;
      if (a || ct(`type "${p}" must have a positive integer typeid pointer`), Cn.hasOwnProperty(a)) {
        if (d.ignoreDuplicateRegistrations) return;
        ct(`Cannot register type '${p}' twice`);
      }
      if (Cn[a] = c, delete Rr[a], Yn.hasOwnProperty(a)) {
        var w = Yn[a];
        delete Yn[a], w.forEach((P) => P());
      }
    }
    function kn(a, c, d = {}) {
      return qr(a, c, d);
    }
    var Yr = (a, c, d) => {
      switch (c) {
        case 1:
          return d ? (p) => Oe[p] : (p) => Be[p];
        case 2:
          return d ? (p) => oe[p >> 1] : (p) => te[p >> 1];
        case 4:
          return d ? (p) => G[p >> 2] : (p) => q[p >> 2];
        case 8:
          return d ? (p) => Ne[p >> 3] : (p) => Ue[p >> 3];
        default:
          throw new TypeError(`invalid integer width (${c}): ${a}`);
      }
    }, Gn = (a) => {
      if (a === null) return "null";
      var c = typeof a;
      return c === "object" || c === "array" || c === "function" ? a.toString() : "" + a;
    }, yr = (a, c, d, p) => {
      if (c < d || c > p) throw new TypeError(`Passing a number "${Gn(c)}" from JS side to C/C++ side to an argument of type "${a}", which is outside the valid range [${d}, ${p}]!`);
    }, Ys = (a, c, d, p, w) => {
      c = Yt(c);
      const P = p === 0n;
      let L = (D) => D;
      if (P) {
        const D = d * 8;
        L = ($) => BigInt.asUintN(D, $), w = L(w);
      }
      kn(a, {
        name: c,
        fromWireType: L,
        toWireType: (D, $) => {
          if (typeof $ == "number") $ = BigInt($);
          else if (typeof $ != "bigint") throw new TypeError(`Cannot convert "${Gn($)}" to ${c}`);
          return yr(c, $, p, w), $;
        },
        readValueFromPointer: Yr(c, d, !P),
        destructorFunction: null
      });
    }, hs = (a, c, d, p) => {
      c = Yt(c), kn(a, {
        name: c,
        fromWireType: function(w) {
          return !!w;
        },
        toWireType: function(w, P) {
          return P ? d : p;
        },
        readValueFromPointer: function(w) {
          return this.fromWireType(Be[w]);
        },
        destructorFunction: null
      });
    }, F = (a) => ({
      count: a.count,
      deleteScheduled: a.deleteScheduled,
      preservePointerOnDelete: a.preservePointerOnDelete,
      ptr: a.ptr,
      ptrType: a.ptrType,
      smartPtr: a.smartPtr,
      smartPtrType: a.smartPtrType
    }), H = (a) => {
      function c(d) {
        return d.$$.ptrType.registeredClass.name;
      }
      ct(c(a) + " instance already deleted");
    }, pe = false, Te = (a) => {
    }, nt = (a) => {
      a.smartPtr ? a.smartPtrType.rawDestructor(a.smartPtr) : a.ptrType.registeredClass.rawDestructor(a.ptr);
    }, Je = (a) => {
      a.count.value -= 1;
      var c = a.count.value === 0;
      c && nt(a);
    }, Dt = (a, c, d) => {
      if (c === d) return a;
      if (d.baseClass === void 0) return null;
      var p = Dt(a, c, d.baseClass);
      return p === null ? null : d.downcast(p);
    }, bt = {}, Bt = {}, Ut = (a, c) => {
      for (c === void 0 && ct("ptr should not be undefined"); a.baseClass; ) c = a.upcast(c), a = a.baseClass;
      return c;
    }, Mn = (a, c) => (c = Ut(a, c), Bt[c]), Qt = class extends Error {
      constructor(c) {
        super(c), this.name = "InternalError";
      }
    }, En = (a) => {
      throw new Qt(a);
    }, Xn = (a, c) => {
      (!c.ptrType || !c.ptr) && En("makeClassHandle requires ptr and ptrType");
      var d = !!c.smartPtrType, p = !!c.smartPtr;
      return d !== p && En("Both smartPtrType and smartPtr must be specified"), c.count = {
        value: 1
      }, rr(Object.create(a, {
        $$: {
          value: c,
          writable: true
        }
      }));
    };
    function $i(a) {
      var c = this.getPointee(a);
      if (!c) return this.destructor(a), null;
      var d = Mn(this.registeredClass, c);
      if (d !== void 0) {
        if (d.$$.count.value === 0) return d.$$.ptr = c, d.$$.smartPtr = a, d.clone();
        var p = d.clone();
        return this.destructor(a), p;
      }
      function w() {
        return this.isSmartPointer ? Xn(this.registeredClass.instancePrototype, {
          ptrType: this.pointeeType,
          ptr: c,
          smartPtrType: this,
          smartPtr: a
        }) : Xn(this.registeredClass.instancePrototype, {
          ptrType: this,
          ptr: a
        });
      }
      var P = this.registeredClass.getActualType(c), L = bt[P];
      if (!L) return w.call(this);
      var D;
      this.isConst ? D = L.constPointerType : D = L.pointerType;
      var $ = Dt(c, this.registeredClass, D.registeredClass);
      return $ === null ? w.call(this) : this.isSmartPointer ? Xn(D.registeredClass.instancePrototype, {
        ptrType: D,
        ptr: $,
        smartPtrType: this,
        smartPtr: a
      }) : Xn(D.registeredClass.instancePrototype, {
        ptrType: D,
        ptr: $
      });
    }
    var rr = (a) => globalThis.FinalizationRegistry ? (pe = new FinalizationRegistry((c) => {
      console.warn(c.leakWarning), Je(c.$$);
    }), rr = (c) => {
      var d = c.$$, p = !!d.smartPtr;
      if (p) {
        var w = {
          $$: d
        }, P = d.ptrType.registeredClass, L = new Error(`Embind found a leaked C++ instance ${P.name} <${qe(d.ptr)}>.
We'll free it automatically in this case, but this functionality is not reliable across various environments.
Make sure to invoke .delete() manually once you're done with the instance instead.
Originally allocated`);
        "captureStackTrace" in Error && Error.captureStackTrace(L, $i), w.leakWarning = L.stack.replace(/^Error: /, ""), pe.register(c, w, c);
      }
      return c;
    }, Te = (c) => pe.unregister(c), rr(a)) : (rr = (c) => c, a), ca = () => {
      let a = ps.prototype;
      Object.assign(a, {
        isAliasOf(d) {
          if (!(this instanceof ps) || !(d instanceof ps)) return false;
          var p = this.$$.ptrType.registeredClass, w = this.$$.ptr;
          d.$$ = d.$$;
          for (var P = d.$$.ptrType.registeredClass, L = d.$$.ptr; p.baseClass; ) w = p.upcast(w), p = p.baseClass;
          for (; P.baseClass; ) L = P.upcast(L), P = P.baseClass;
          return p === P && w === L;
        },
        clone() {
          if (this.$$.ptr || H(this), this.$$.preservePointerOnDelete) return this.$$.count.value += 1, this;
          var d = rr(Object.create(Object.getPrototypeOf(this), {
            $$: {
              value: F(this.$$)
            }
          }));
          return d.$$.count.value += 1, d.$$.deleteScheduled = false, d;
        },
        delete() {
          this.$$.ptr || H(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && ct("Object already scheduled for deletion"), Te(this), Je(this.$$), this.$$.preservePointerOnDelete || (this.$$.smartPtr = void 0, this.$$.ptr = void 0);
        },
        isDeleted() {
          return !this.$$.ptr;
        },
        deleteLater() {
          return this.$$.ptr || H(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && ct("Object already scheduled for deletion"), this.$$.deleteScheduled = true, this;
        }
      });
      const c = Symbol.dispose;
      c && (a[c] = a.delete);
    };
    function ps() {
    }
    var Wi = (a, c) => Object.defineProperty(c, "name", {
      value: a
    }), zc = (a, c, d) => {
      if (a[c].overloadTable === void 0) {
        var p = a[c];
        a[c] = function(...w) {
          return a[c].overloadTable.hasOwnProperty(w.length) || ct(`Function '${d}' called with an invalid number of arguments (${w.length}) - expects one of (${a[c].overloadTable})!`), a[c].overloadTable[w.length].apply(this, w);
        }, a[c].overloadTable = [], a[c].overloadTable[p.argCount] = p;
      }
    }, Gs = (a, c, d) => {
      n.hasOwnProperty(a) ? ((d === void 0 || n[a].overloadTable !== void 0 && n[a].overloadTable[d] !== void 0) && ct(`Cannot register public name '${a}' twice`), zc(n, a, a), n[a].overloadTable.hasOwnProperty(d) && ct(`Cannot register multiple overloads of a function with the same number of arguments (${d})!`), n[a].overloadTable[d] = c) : (n[a] = c, n[a].argCount = d);
    }, Nh = 48, Dh = 57, Bh = (a) => {
      M(typeof a == "string"), a = a.replace(/[^a-zA-Z0-9_]/g, "$");
      var c = a.charCodeAt(0);
      return c >= Nh && c <= Dh ? `_${a}` : a;
    };
    function Uh(a, c, d, p, w, P, L, D) {
      this.name = a, this.constructor = c, this.instancePrototype = d, this.rawDestructor = p, this.baseClass = w, this.getActualType = P, this.upcast = L, this.downcast = D, this.pureVirtualFunctions = [];
    }
    var zi = (a, c, d) => {
      for (; c !== d; ) c.upcast || ct(`Expected null or instance of ${d.name}, got an instance of ${c.name}`), a = c.upcast(a), c = c.baseClass;
      return a;
    };
    function $h(a, c) {
      if (c === null) return this.isReference && ct(`null is not a valid ${this.name}`), 0;
      c.$$ || ct(`Cannot pass "${Gn(c)}" as a ${this.name}`), c.$$.ptr || ct(`Cannot pass deleted object as a pointer of type ${this.name}`);
      var d = c.$$.ptrType.registeredClass, p = zi(c.$$.ptr, d, this.registeredClass);
      return p;
    }
    function Wh(a, c) {
      var d;
      if (c === null) return this.isReference && ct(`null is not a valid ${this.name}`), this.isSmartPointer ? (d = this.rawConstructor(), a !== null && a.push(this.rawDestructor, d), d) : 0;
      (!c || !c.$$) && ct(`Cannot pass "${Gn(c)}" as a ${this.name}`), c.$$.ptr || ct(`Cannot pass deleted object as a pointer of type ${this.name}`), !this.isConst && c.$$.ptrType.isConst && ct(`Cannot convert argument of type ${c.$$.smartPtrType ? c.$$.smartPtrType.name : c.$$.ptrType.name} to parameter type ${this.name}`);
      var p = c.$$.ptrType.registeredClass;
      if (d = zi(c.$$.ptr, p, this.registeredClass), this.isSmartPointer) switch (c.$$.smartPtr === void 0 && ct("Passing raw pointer to smart pointer is illegal"), this.sharingPolicy) {
        case 0:
          c.$$.smartPtrType === this ? d = c.$$.smartPtr : ct(`Cannot convert argument of type ${c.$$.smartPtrType ? c.$$.smartPtrType.name : c.$$.ptrType.name} to parameter type ${this.name}`);
          break;
        case 1:
          d = c.$$.smartPtr;
          break;
        case 2:
          if (c.$$.smartPtrType === this) d = c.$$.smartPtr;
          else {
            var w = c.clone();
            d = this.rawShare(d, Kn.toHandle(() => w.delete())), a !== null && a.push(this.rawDestructor, d);
          }
          break;
        default:
          ct("Unsupported sharing policy");
      }
      return d;
    }
    function zh(a, c) {
      if (c === null) return this.isReference && ct(`null is not a valid ${this.name}`), 0;
      c.$$ || ct(`Cannot pass "${Gn(c)}" as a ${this.name}`), c.$$.ptr || ct(`Cannot pass deleted object as a pointer of type ${this.name}`), c.$$.ptrType.isConst && ct(`Cannot convert argument of type ${c.$$.ptrType.name} to parameter type ${this.name}`);
      var d = c.$$.ptrType.registeredClass, p = zi(c.$$.ptr, d, this.registeredClass);
      return p;
    }
    function Hi(a) {
      return this.fromWireType(q[a >> 2]);
    }
    var Hh = () => {
      Object.assign(Vi.prototype, {
        getPointee(a) {
          return this.rawGetPointee && (a = this.rawGetPointee(a)), a;
        },
        destructor(a) {
          var _a3;
          (_a3 = this.rawDestructor) == null ? void 0 : _a3.call(this, a);
        },
        readValueFromPointer: Hi,
        fromWireType: $i
      });
    };
    function Vi(a, c, d, p, w, P, L, D, $, be, Ce) {
      this.name = a, this.registeredClass = c, this.isReference = d, this.isConst = p, this.isSmartPointer = w, this.pointeeType = P, this.sharingPolicy = L, this.rawGetPointee = D, this.rawConstructor = $, this.rawShare = be, this.rawDestructor = Ce, !w && c.baseClass === void 0 ? p ? (this.toWireType = $h, this.destructorFunction = null) : (this.toWireType = zh, this.destructorFunction = null) : this.toWireType = Wh;
    }
    var Hc = (a, c, d) => {
      n.hasOwnProperty(a) || En("Replacing nonexistent public symbol"), n[a].overloadTable !== void 0 && d !== void 0 ? n[a].overloadTable[d] = c : (n[a] = c, n[a].argCount = d);
    }, Vc = [], Vh = (a) => {
      var c = Vc[a];
      return c || (Vc[a] = c = ba.get(a)), M(ba.get(a) == c, "JavaScript-side Wasm function table mirror is out of date!"), c;
    }, br = (a, c, d = false) => {
      M(!d, "Async bindings are only supported with JSPI."), a = Yt(a);
      function p() {
        var P = Vh(c);
        return P;
      }
      var w = p();
      return typeof w != "function" && ct(`unknown function pointer with signature ${a}: ${c}`), w;
    };
    class jh extends Error {
    }
    var jc = (a) => {
      var c = tu(a), d = Yt(c);
      return Lr(c), d;
    }, ms = (a, c) => {
      var d = [], p = {};
      function w(P) {
        if (!p[P] && !Cn[P]) {
          if (Rr[P]) {
            Rr[P].forEach(w);
            return;
          }
          d.push(P), p[P] = true;
        }
      }
      throw c.forEach(w), new jh(`${a}: ` + d.map(jc).join([
        ", "
      ]));
    }, wr = (a, c, d) => {
      a.forEach((D) => Rr[D] = c);
      function p(D) {
        var $ = d(D);
        $.length !== a.length && En("Mismatched type converter count");
        for (var be = 0; be < a.length; ++be) kn(a[be], $[be]);
      }
      var w = new Array(c.length), P = [], L = 0;
      for (let [D, $] of c.entries()) Cn.hasOwnProperty($) ? w[D] = Cn[$] : (P.push($), Yn.hasOwnProperty($) || (Yn[$] = []), Yn[$].push(() => {
        w[D] = Cn[$], ++L, L === P.length && p(w);
      }));
      P.length === 0 && p(w);
    }, qh = (a, c, d, p, w, P, L, D, $, be, Ce, Ve, He) => {
      Ce = Yt(Ce), P = br(w, P), D && (D = br(L, D)), be && (be = br($, be)), He = br(Ve, He);
      var Re = Bh(Ce);
      Gs(Re, function() {
        ms(`Cannot construct ${Ce} due to unbound types`, [
          p
        ]);
      }), wr([
        a,
        c,
        d
      ], p ? [
        p
      ] : [], (Qe) => {
        var _a3;
        Qe = Qe[0];
        var mt, Ct;
        p ? (mt = Qe.registeredClass, Ct = mt.instancePrototype) : Ct = ps.prototype;
        var Et = Wi(Ce, function(...gs) {
          if (Object.getPrototypeOf(this) !== $t) throw new fr(`Use 'new' to construct ${Ce}`);
          if (Jt.constructor_body === void 0) throw new fr(`${Ce} has no accessible constructor`);
          var Xs = Jt.constructor_body[gs.length];
          if (Xs === void 0) throw new fr(`Tried to invoke ctor of ${Ce} with invalid number of parameters (${gs.length}) - expected (${Object.keys(Jt.constructor_body).toString()}) parameters instead!`);
          return Xs.apply(this, gs);
        }), $t = Object.create(Ct, {
          constructor: {
            value: Et
          }
        });
        Et.prototype = $t;
        var Jt = new Uh(Ce, Et, $t, He, mt, P, D, be);
        Jt.baseClass && ((_a3 = Jt.baseClass).__derivedClasses ?? (_a3.__derivedClasses = []), Jt.baseClass.__derivedClasses.push(Jt));
        var bn = new Vi(Ce, Jt, true, false, false), Nn = new Vi(Ce + "*", Jt, false, false, false), Zt = new Vi(Ce + " const*", Jt, false, true, false);
        return bt[a] = {
          pointerType: Nn,
          constPointerType: Zt
        }, Hc(Re, Et), [
          bn,
          Nn,
          Zt
        ];
      });
    }, ua = (a, c) => {
      for (var d = [], p = 0; p < a; p++) d.push(q[c + p * 4 >> 2]);
      return d;
    }, da = (a) => {
      for (; a.length; ) {
        var c = a.pop(), d = a.pop();
        d(c);
      }
    };
    function qc(a) {
      for (var c = 1; c < a.length; ++c) if (a[c] !== null && a[c].destructorFunction === void 0) return true;
      return false;
    }
    function Yh(a, c, d, p, w) {
      if (a < c || a > d) {
        var P = c == d ? c : `${c} to ${d}`;
        w(`function ${p} called with ${a} arguments, expected ${P}`);
      }
    }
    function Gh(a, c, d, p) {
      var w = qc(a), P = a.length - 2, L = [], D = [
        "fn"
      ];
      c && D.push("thisWired");
      for (var $ = 0; $ < P; ++$) L.push(`arg${$}`), D.push(`arg${$}Wired`);
      L = L.join(","), D = D.join(",");
      var be = `return function (${L}) {
`;
      be += `checkArgCount(arguments.length, minArgs, maxArgs, humanName, throwBindingError);
`, w && (be += `var destructors = [];
`);
      var Ce = w ? "destructors" : "null", Ve = [
        "humanName",
        "throwBindingError",
        "invoker",
        "fn",
        "runDestructors",
        "fromRetWire",
        "toClassParamWire"
      ];
      c && (be += `var thisWired = toClassParamWire(${Ce}, this);
`);
      for (var $ = 0; $ < P; ++$) {
        var He = `toArg${$}Wire`;
        be += `var arg${$}Wired = ${He}(${Ce}, arg${$});
`, Ve.push(He);
      }
      if (be += (d || p ? "var rv = " : "") + `invoker(${D});
`, w) be += `runDestructors(destructors);
`;
      else for (var $ = c ? 1 : 2; $ < a.length; ++$) {
        var Re = $ === 1 ? "thisWired" : "arg" + ($ - 2) + "Wired";
        a[$].destructorFunction !== null && (be += `${Re}_dtor(${Re});
`, Ve.push(`${Re}_dtor`));
      }
      return d && (be += `var ret = fromRetWire(rv);
return ret;
`), be += `}
`, Ve.push("checkArgCount", "minArgs", "maxArgs"), be = `if (arguments.length !== ${Ve.length}){ throw new Error(humanName + "Expected ${Ve.length} closure arguments " + arguments.length + " given."); }
${be}`, new Function(Ve, be);
    }
    function Xh(a) {
      for (var c = a.length - 2, d = a.length - 1; d >= 2 && a[d].optional; --d) c--;
      return c;
    }
    function fa(a, c, d, p, w, P) {
      var L = c.length;
      L < 2 && ct("argTypes array size mismatch! Must at least get return value and 'this' types!"), M(!P, "Async bindings are only supported with JSPI.");
      for (var D = c[1] !== null && d !== null, $ = qc(c), be = !c[0].isVoid, Ce = L - 2, Ve = Xh(c), He = c[0], Re = c[1], Qe = [
        a,
        ct,
        p,
        w,
        da,
        He.fromWireType.bind(He),
        Re == null ? void 0 : Re.toWireType.bind(Re)
      ], mt = 2; mt < L; ++mt) {
        var Ct = c[mt];
        Qe.push(Ct.toWireType.bind(Ct));
      }
      if (!$) for (var mt = D ? 1 : 2; mt < c.length; ++mt) c[mt].destructorFunction !== null && Qe.push(c[mt].destructorFunction);
      Qe.push(Yh, Ve, Ce);
      var $t = Gh(c, D, be, P)(...Qe);
      return Wi(a, $t);
    }
    var Kh = (a, c, d, p, w, P) => {
      M(c > 0);
      var L = ua(c, d);
      w = br(p, w), wr([], [
        a
      ], (D) => {
        D = D[0];
        var $ = `constructor ${D.name}`;
        if (D.registeredClass.constructor_body === void 0 && (D.registeredClass.constructor_body = []), D.registeredClass.constructor_body[c - 1] !== void 0) throw new fr(`Cannot register multiple constructors with identical number of parameters (${c - 1}) for class '${D.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);
        return D.registeredClass.constructor_body[c - 1] = () => {
          ms(`Cannot construct ${D.name} due to unbound types`, L);
        }, wr([], L, (be) => (be.splice(1, 0, null), D.registeredClass.constructor_body[c - 1] = fa($, be, null, w, P), [])), [];
      });
    }, Yc = (a) => {
      a = a.trim();
      const c = a.indexOf("(");
      return c === -1 ? a : (M(a.endsWith(")"), "Parentheses for argument names should match."), a.slice(0, c));
    }, Jh = (a, c, d, p, w, P, L, D, $, be) => {
      var Ce = ua(d, p);
      c = Yt(c), c = Yc(c), P = br(w, P, $), wr([], [
        a
      ], (Ve) => {
        Ve = Ve[0];
        var He = `${Ve.name}.${c}`;
        c.startsWith("@@") && (c = Symbol[c.substring(2)]), D && Ve.registeredClass.pureVirtualFunctions.push(c);
        function Re() {
          ms(`Cannot call ${He} due to unbound types`, Ce);
        }
        var Qe = Ve.registeredClass.instancePrototype, mt = Qe[c];
        return mt === void 0 || mt.overloadTable === void 0 && mt.className !== Ve.name && mt.argCount === d - 2 ? (Re.argCount = d - 2, Re.className = Ve.name, Qe[c] = Re) : (zc(Qe, c, He), Qe[c].overloadTable[d - 2] = Re), wr([], Ce, (Ct) => {
          var Et = fa(He, Ct, Ve, P, L, $);
          return Qe[c].overloadTable === void 0 ? (Et.argCount = d - 2, Qe[c] = Et) : Qe[c].overloadTable[d - 2] = Et, [];
        }), [];
      });
    }, Gc = (a, c, d) => (a instanceof Object || ct(`${d} with invalid "this": ${a}`), a instanceof c.registeredClass.constructor || ct(`${d} incompatible with "this" of type ${a.constructor.name}`), a.$$.ptr || ct(`cannot call emscripten binding method ${d} on deleted object`), zi(a.$$.ptr, a.$$.ptrType.registeredClass, c.registeredClass)), Qh = (a, c, d, p, w, P, L, D, $, be) => {
      c = Yt(c), w = br(p, w), wr([], [
        a
      ], (Ce) => {
        Ce = Ce[0];
        var Ve = `${Ce.name}.${c}`, He = {
          get() {
            ms(`Cannot access ${Ve} due to unbound types`, [
              d,
              L
            ]);
          },
          enumerable: true,
          configurable: true
        };
        return $ ? He.set = () => ms(`Cannot access ${Ve} due to unbound types`, [
          d,
          L
        ]) : He.set = (Re) => ct(Ve + " is a read-only property"), Object.defineProperty(Ce.registeredClass.instancePrototype, c, He), wr([], $ ? [
          d,
          L
        ] : [
          d
        ], (Re) => {
          var Qe = Re[0], mt = {
            get() {
              var Et = Gc(this, Ce, Ve + " getter");
              return Qe.fromWireType(w(P, Et));
            },
            enumerable: true
          };
          if ($) {
            $ = br(D, $);
            var Ct = Re[1];
            mt.set = function(Et) {
              var $t = Gc(this, Ce, Ve + " setter"), Jt = [];
              $(be, $t, Ct.toWireType(Jt, Et)), da(Jt);
            };
          }
          return Object.defineProperty(Ce.registeredClass.instancePrototype, c, mt), [];
        }), [];
      });
    }, Zh = (a, c, d) => {
      a = Yt(a), wr([], [
        c
      ], (p) => (p = p[0], n[a] = p.fromWireType(d), []));
    }, Xc = [], sr = [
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
    ], ha = (a) => {
      a > 9 && --sr[a + 1] === 0 && (M(sr[a] !== void 0, "Decref for unallocated handle."), sr[a], sr[a] = void 0, Xc.push(a));
    }, Kn = {
      toValue: (a) => (a || ct(`Cannot use deleted val. handle = ${a}`), M(a === 2 || sr[a] !== void 0 && a % 2 === 0, `invalid handle: ${a}`), sr[a]),
      toHandle: (a) => {
        switch (a) {
          case void 0:
            return 2;
          case null:
            return 4;
          case true:
            return 6;
          case false:
            return 8;
          default: {
            const c = Xc.pop() || sr.length;
            return sr[c] = a, sr[c + 1] = 1, c;
          }
        }
      }
    }, ep = {
      name: "emscripten::val",
      fromWireType: (a) => {
        var c = Kn.toValue(a);
        return ha(a), c;
      },
      toWireType: (a, c) => Kn.toHandle(c),
      readValueFromPointer: Hi,
      destructorFunction: null
    }, tp = (a) => kn(a, ep), pa = (a, c, d) => {
      switch (c) {
        case 1:
          return d ? function(p) {
            return this.fromWireType(Oe[p]);
          } : function(p) {
            return this.fromWireType(Be[p]);
          };
        case 2:
          return d ? function(p) {
            return this.fromWireType(oe[p >> 1]);
          } : function(p) {
            return this.fromWireType(te[p >> 1]);
          };
        case 4:
          return d ? function(p) {
            return this.fromWireType(G[p >> 2]);
          } : function(p) {
            return this.fromWireType(q[p >> 2]);
          };
        default:
          throw new TypeError(`invalid integer width (${c}): ${a}`);
      }
    };
    function np(a) {
      return a === 0 ? "object" : a === 1 ? "number" : "string";
    }
    var rp = (a, c, d, p, w) => {
      c = Yt(c);
      const P = np(w);
      switch (P) {
        case "object": {
          let be = function() {
          };
          be.values = {}, kn(a, {
            name: c,
            constructor: be,
            valueType: P,
            fromWireType: function(Ce) {
              return this.constructor.values[Ce];
            },
            toWireType: (Ce, Ve) => Ve.value,
            readValueFromPointer: pa(c, d, p),
            destructorFunction: null
          }), Gs(c, be);
          break;
        }
        case "number": {
          var L = {};
          kn(a, {
            name: c,
            keysMap: L,
            valueType: P,
            fromWireType: (be) => be,
            toWireType: (be, Ce) => Ce,
            readValueFromPointer: pa(c, d, p),
            destructorFunction: null
          }), Gs(c, L), delete n[c].argCount;
          break;
        }
        case "string": {
          var D = {}, $ = {}, L = {};
          kn(a, {
            name: c,
            valuesMap: D,
            reverseMap: $,
            keysMap: L,
            valueType: P,
            fromWireType: function(Ce) {
              return this.reverseMap[Ce];
            },
            toWireType: function(Ce, Ve) {
              return this.valuesMap[Ve];
            },
            readValueFromPointer: pa(c, d, p),
            destructorFunction: null
          }), Gs(c, L), delete n[c].argCount;
          break;
        }
      }
    }, Kc = (a, c) => {
      var d = Cn[a];
      return d === void 0 && ct(`${c} has unknown type ${jc(a)}`), d;
    }, sp = (a, c, d) => {
      var p = Kc(a, "enum");
      switch (c = Yt(c), p.valueType) {
        case "object": {
          var w = p.constructor, P = Object.create(p.constructor.prototype, {
            value: {
              value: d
            },
            constructor: {
              value: Wi(`${p.name}_${c}`, function() {
              })
            }
          });
          w.values[d] = P, w[c] = P;
          break;
        }
        case "number": {
          p.keysMap[c] = d;
          break;
        }
        case "string": {
          p.valuesMap[c] = d, p.reverseMap[d] = c, p.keysMap[c] = c;
          break;
        }
      }
    }, ip = (a, c) => {
      switch (c) {
        case 4:
          return function(d) {
            return this.fromWireType(it[d >> 2]);
          };
        case 8:
          return function(d) {
            return this.fromWireType(V[d >> 3]);
          };
        default:
          throw new TypeError(`invalid float width (${c}): ${a}`);
      }
    }, op = (a, c, d) => {
      c = Yt(c), kn(a, {
        name: c,
        fromWireType: (p) => p,
        toWireType: (p, w) => {
          if (typeof w != "number" && typeof w != "boolean") throw new TypeError(`Cannot convert ${Gn(w)} to ${c}`);
          return w;
        },
        readValueFromPointer: ip(c, d),
        destructorFunction: null
      });
    }, ap = (a, c, d, p, w, P, L, D) => {
      var $ = ua(c, d);
      a = Yt(a), a = Yc(a), w = br(p, w, L), Gs(a, function() {
        ms(`Cannot call ${a} due to unbound types`, $);
      }, c - 1), wr([], $, (be) => {
        var Ce = [
          be[0],
          null
        ].concat(be.slice(1));
        return Hc(a, fa(a, Ce, null, w, P, L), c - 1), [];
      });
    }, lp = (a, c, d, p, w) => {
      c = Yt(c);
      const P = p === 0;
      let L = ($) => $;
      if (P) {
        var D = 32 - 8 * d;
        L = ($) => $ << D >>> D, w = L(w);
      }
      kn(a, {
        name: c,
        fromWireType: L,
        toWireType: ($, be) => {
          if (typeof be != "number" && typeof be != "boolean") throw new TypeError(`Cannot convert "${Gn(be)}" to ${c}`);
          return yr(c, be, p, w), be;
        },
        readValueFromPointer: Yr(c, d, p !== 0),
        destructorFunction: null
      });
    }, cp = (a, c, d) => {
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
      ], w = p[c];
      function P(L) {
        var D = q[L >> 2], $ = q[L + 4 >> 2];
        return new w(Oe.buffer, $, D);
      }
      d = Yt(d), kn(a, {
        name: d,
        fromWireType: P,
        readValueFromPointer: P
      }, {
        ignoreDuplicateRegistrations: true
      });
    }, up = (a, c, d) => (M(typeof d == "number", "stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), wn(a, Be, c, d)), dp = (a, c) => {
      c = Yt(c), kn(a, {
        name: c,
        fromWireType(d) {
          var p = q[d >> 2], w = d + 4, P;
          return P = tt(w, p, true), Lr(d), P;
        },
        toWireType(d, p) {
          p instanceof ArrayBuffer && (p = new Uint8Array(p));
          var w, P = typeof p == "string";
          P || ArrayBuffer.isView(p) && p.BYTES_PER_ELEMENT == 1 || ct("Cannot pass non-string to std::string"), P ? w = zt(p) : w = p.length;
          var L = va(4 + w + 1), D = L + 4;
          return q[L >> 2] = w, P ? up(p, D, w + 1) : Be.set(p, D), d !== null && d.push(Lr, L), L;
        },
        readValueFromPointer: Hi,
        destructorFunction(d) {
          Lr(d);
        }
      });
    }, Jc = globalThis.TextDecoder ? new TextDecoder("utf-16le") : void 0, fp = (a, c, d) => {
      M(a % 2 == 0, "Pointer passed to UTF16ToString must be aligned to two bytes!");
      var p = a >> 1, w = Ae(te, p, c / 2, d);
      if (w - p > 16 && Jc) return Jc.decode(te.subarray(p, w));
      for (var P = "", L = p; L < w; ++L) {
        var D = te[L];
        P += String.fromCharCode(D);
      }
      return P;
    }, hp = (a, c, d) => {
      if (M(c % 2 == 0, "Pointer passed to stringToUTF16 must be aligned to two bytes!"), M(typeof d == "number", "stringToUTF16(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), d ?? (d = 2147483647), d < 2) return 0;
      d -= 2;
      for (var p = c, w = d < a.length * 2 ? d / 2 : a.length, P = 0; P < w; ++P) {
        var L = a.charCodeAt(P);
        oe[c >> 1] = L, c += 2;
      }
      return oe[c >> 1] = 0, c - p;
    }, pp = (a) => a.length * 2, mp = (a, c, d) => {
      M(a % 4 == 0, "Pointer passed to UTF32ToString must be aligned to four bytes!");
      for (var p = "", w = a >> 2, P = 0; !(P >= c / 4); P++) {
        var L = q[w + P];
        if (!L && !d) break;
        p += String.fromCodePoint(L);
      }
      return p;
    }, vp = (a, c, d) => {
      if (M(c % 4 == 0, "Pointer passed to stringToUTF32 must be aligned to four bytes!"), M(typeof d == "number", "stringToUTF32(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), d ?? (d = 2147483647), d < 4) return 0;
      for (var p = c, w = p + d - 4, P = 0; P < a.length; ++P) {
        var L = a.codePointAt(P);
        if (L > 65535 && P++, G[c >> 2] = L, c += 4, c + 4 > w) break;
      }
      return G[c >> 2] = 0, c - p;
    }, gp = (a) => {
      for (var c = 0, d = 0; d < a.length; ++d) {
        var p = a.codePointAt(d);
        p > 65535 && d++, c += 4;
      }
      return c;
    }, yp = (a, c, d) => {
      d = Yt(d);
      var p, w, P;
      c === 2 ? (p = fp, w = hp, P = pp) : (M(c === 4, "only 2-byte and 4-byte strings are currently supported"), p = mp, w = vp, P = gp), kn(a, {
        name: d,
        fromWireType: (L) => {
          var D = q[L >> 2], $ = p(L + 4, D * c, true);
          return Lr(L), $;
        },
        toWireType: (L, D) => {
          typeof D != "string" && ct(`Cannot pass non-string to C++ string type ${d}`);
          var $ = P(D), be = va(4 + $ + c);
          return q[be >> 2] = $ / c, w(D, be + 4, $ + c), L !== null && L.push(Lr, be), be;
        },
        readValueFromPointer: Hi,
        destructorFunction(L) {
          Lr(L);
        }
      });
    }, bp = (a, c) => {
      c = Yt(c), kn(a, {
        isVoid: true,
        name: c,
        fromWireType: () => {
        },
        toWireType: (d, p) => {
        }
      });
    }, ma = [], wp = (a) => {
      var c = ma.length;
      return ma.push(a), c;
    }, _p = (a, c) => {
      for (var d = new Array(a), p = 0; p < a; ++p) d[p] = Kc(q[c + p * 4 >> 2], `parameter ${p}`);
      return d;
    }, kp = (a, c, d) => {
      var p = [], w = a(p, d);
      return p.length && (q[c >> 2] = Kn.toHandle(p)), w;
    }, Sp = {}, Qc = (a) => {
      var c = Sp[a];
      return c === void 0 ? Yt(a) : c;
    }, xp = (a, c, d) => {
      var p = 8, [w, ...P] = _p(a, c), L = w.toWireType.bind(w), D = P.map((Re) => Re.readValueFromPointer.bind(Re));
      a--;
      var $ = {
        toValue: Kn.toValue
      }, be = D.map((Re, Qe) => {
        var mt = `argFromPtr${Qe}`;
        return $[mt] = Re, `${mt}(args${Qe ? "+" + Qe * p : ""})`;
      }), Ce;
      switch (d) {
        case 0:
          Ce = "toValue(handle)";
          break;
        case 2:
          Ce = "new (toValue(handle))";
          break;
        case 3:
          Ce = "";
          break;
        case 1:
          $.getStringOrSymbol = Qc, Ce = "toValue(handle)[getStringOrSymbol(methodName)]";
          break;
      }
      Ce += `(${be})`, w.isVoid || ($.toReturnWire = L, $.emval_returnValue = kp, Ce = `return emval_returnValue(toReturnWire, destructorsRef, ${Ce})`), Ce = `return function (handle, methodName, destructorsRef, args) {
${Ce}
}`;
      var Ve = new Function(Object.keys($), Ce)(...Object.values($)), He = `methodCaller<(${P.map((Re) => Re.name)}) => ${w.name}>`;
      return wp(Wi(He, Ve));
    }, Tp = (a) => {
      a > 9 && (sr[a + 1] += 1);
    }, Ep = (a, c, d, p, w) => ma[a](c, d, p, w), Ap = () => Kn.toHandle([]), Mp = (a) => Kn.toHandle(Qc(a)), Pp = () => Kn.toHandle({}), Cp = (a) => {
      var c = Kn.toValue(a);
      da(c), ha(a);
    }, Rp = (a, c, d) => {
      a = Kn.toValue(a), c = Kn.toValue(c), d = Kn.toValue(d), a[c] = d;
    }, Lp = () => Date.now(), Ip = () => 2147483648, Op = (a, c) => (M(c, "alignment argument is required"), Math.ceil(a / c) * c), Fp = (a) => {
      var c = ji.buffer.byteLength, d = (a - c + 65535) / 65536 | 0;
      try {
        return ji.grow(d), K(), 1;
      } catch (p) {
        R(`growMemory: Attempted to grow heap from ${c} bytes to ${a} bytes, but got error: ${p}`);
      }
    }, Np = (a) => {
      var c = Be.length;
      a >>>= 0, M(a > c);
      var d = Ip();
      if (a > d) return R(`Cannot enlarge memory, requested ${a} bytes, but the limit is ${d} bytes!`), false;
      for (var p = 1; p <= 4; p *= 2) {
        var w = c * (1 + 0.2 / p);
        w = Math.min(w, a + 100663296);
        var P = Math.min(d, Op(Math.max(a, w), 65536)), L = Fp(P);
        if (L) return true;
      }
      return R(`Failed to grow the heap from ${c} bytes to ${P} bytes, not enough memory!`), false;
    }, Zc = 0, eu = () => We || Zc > 0, Dp = (a) => {
      var _a3;
      eu() || ((_a3 = n.onExit) == null ? void 0 : _a3.call(n, a), O = true), h(a, new B(a));
    }, Bp = (a, c) => {
      if (sm(), eu() && !c) {
        var d = `program exited (with status: ${a}), but keepRuntimeAlive() is set (counter=${Zc}) due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)`;
        ee == null ? void 0 : ee(d), R(d);
      }
      Dp(a);
    }, Up = Bp;
    function $p(a) {
      try {
        var c = Tt.getStreamFromFD(a);
        return b.close(c), 0;
      } catch (d) {
        if (typeof b > "u" || d.name !== "ErrnoError") throw d;
        return d.errno;
      }
    }
    var Wp = (a, c, d, p) => {
      for (var w = 0, P = 0; P < d; P++) {
        var L = q[c >> 2], D = q[c + 4 >> 2];
        c += 8;
        var $ = b.read(a, Oe, L, D, p);
        if ($ < 0) return -1;
        if (w += $, $ < D) break;
      }
      return w;
    };
    function zp(a, c, d, p) {
      try {
        var w = Tt.getStreamFromFD(a), P = Wp(w, c, d);
        return q[p >> 2] = P, 0;
      } catch (L) {
        if (typeof b > "u" || L.name !== "ErrnoError") throw L;
        return L.errno;
      }
    }
    var Hp = 9007199254740992, Vp = -9007199254740992, jp = (a) => a < Vp || a > Hp ? NaN : Number(a);
    function qp(a, c, d, p) {
      c = jp(c);
      try {
        if (isNaN(c)) return 61;
        var w = Tt.getStreamFromFD(a);
        return b.llseek(w, c, d), Ne[p >> 3] = BigInt(w.position), w.getdents && c === 0 && d === 0 && (w.getdents = null), 0;
      } catch (P) {
        if (typeof b > "u" || P.name !== "ErrnoError") throw P;
        return P.errno;
      }
    }
    var Yp = (a, c, d, p) => {
      for (var w = 0, P = 0; P < d; P++) {
        var L = q[c >> 2], D = q[c + 4 >> 2];
        c += 8;
        var $ = b.write(a, Oe, L, D, p);
        if ($ < 0) return -1;
        if (w += $, $ < D) break;
      }
      return w;
    };
    function Gp(a, c, d, p) {
      try {
        var w = Tt.getStreamFromFD(a), P = Yp(w, c, d);
        return q[p >> 2] = P, 0;
      } catch (L) {
        if (typeof b > "u" || L.name !== "ErrnoError") throw L;
        return L.errno;
      }
    }
    var Xp = (...a) => b.createPath(...a), Kp = (...a) => b.unlink(...a), Jp = (...a) => b.createLazyFile(...a), Qp = (...a) => b.createDevice(...a);
    b.createPreloadedFile = _n, b.preloadFile = xt, b.staticInit(), ca(), Hh(), M(sr.length === 5 * 2);
    {
      if (n.noExitRuntime && (We = n.noExitRuntime), n.preloadPlugins && (St = n.preloadPlugins), n.print && (E = n.print), n.printErr && (R = n.printErr), n.wasmBinary && (S = n.wasmBinary), tm(), n.arguments && n.arguments, n.thisProgram && n.thisProgram, M(typeof n.memoryInitializerPrefixURL > "u", "Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead"), M(typeof n.pthreadMainPrefixURL > "u", "Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead"), M(typeof n.cdInitializerPrefixURL > "u", "Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead"), M(typeof n.filePackagePrefixURL > "u", "Module.filePackagePrefixURL option was removed, use Module.locateFile instead"), M(typeof n.read > "u", "Module.read option was removed"), M(typeof n.readAsync > "u", "Module.readAsync option was removed (modify readAsync in JS)"), M(typeof n.readBinary > "u", "Module.readBinary option was removed (modify readBinary in JS)"), M(typeof n.setWindowTitle > "u", "Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)"), M(typeof n.TOTAL_MEMORY > "u", "Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY"), M(typeof n.ENVIRONMENT > "u", "Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)"), M(typeof n.STACK_SIZE > "u", "STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time"), M(typeof n.wasmMemory > "u", "Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally"), M(typeof n.INITIAL_MEMORY > "u", "Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically"), n.preInit) for (typeof n.preInit == "function" && (n.preInit = [
        n.preInit
      ]); n.preInit.length > 0; ) n.preInit.shift()();
      W("preInit");
    }
    n.addRunDependency = wt, n.removeRunDependency = Ke, n.FS_preloadFile = xt, n.FS_unlink = Kp, n.FS_createPath = Xp, n.FS_createDevice = Qp, n.FS = b, n.FS_createDataFile = fs, n.FS_createLazyFile = Jp;
    var Zp = [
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
    Zp.forEach(re);
    var em = [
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
    em.forEach(ve);
    function tm() {
      ye("fetchSettings"), ye("logReadFiles"), ye("loadSplitModule"), ye("onMalloc"), ye("onRealloc"), ye("onFree"), ye("onSbrkGrow");
    }
    var tu = me("___getTypeName"), va = me("_malloc"), Lr = me("_free"), ga = me("_fflush"), ya = me("_emscripten_stack_get_end"), nu = me("_strerror"), ru = me("_emscripten_stack_init"), ji = me("wasmMemory"), ba = me("wasmTable");
    function nm(a) {
      M(typeof a.__getTypeName < "u", "missing Wasm export: __getTypeName"), M(typeof a.malloc < "u", "missing Wasm export: malloc"), M(typeof a.free < "u", "missing Wasm export: free"), M(typeof a.fflush < "u", "missing Wasm export: fflush"), M(typeof a.emscripten_stack_get_end < "u", "missing Wasm export: emscripten_stack_get_end"), M(typeof a.emscripten_stack_get_base < "u", "missing Wasm export: emscripten_stack_get_base"), M(typeof a.strerror < "u", "missing Wasm export: strerror"), M(typeof a.emscripten_stack_init < "u", "missing Wasm export: emscripten_stack_init"), M(typeof a.emscripten_stack_get_free < "u", "missing Wasm export: emscripten_stack_get_free"), M(typeof a._emscripten_stack_restore < "u", "missing Wasm export: _emscripten_stack_restore"), M(typeof a._emscripten_stack_alloc < "u", "missing Wasm export: _emscripten_stack_alloc"), M(typeof a.emscripten_stack_get_current < "u", "missing Wasm export: emscripten_stack_get_current"), M(typeof a.memory < "u", "missing Wasm export: memory"), M(typeof a.__indirect_function_table < "u", "missing Wasm export: __indirect_function_table"), tu = Y("__getTypeName", 1), va = Y("malloc", 1), Lr = Y("free", 1), ga = Y("fflush", 1), ya = a.emscripten_stack_get_end, a.emscripten_stack_get_base, nu = Y("strerror", 1), ru = a.emscripten_stack_init, a.emscripten_stack_get_free, a._emscripten_stack_restore, a._emscripten_stack_alloc, a.emscripten_stack_get_current, ji = n.wasmMemory = a.memory, ba = a.__indirect_function_table;
    }
    var su = {
      __assert_fail: qt,
      __cxa_throw: on,
      __syscall_fcntl64: hn,
      __syscall_ioctl: Hn,
      __syscall_openat: qn,
      _abort_js: yn,
      _embind_register_bigint: Ys,
      _embind_register_bool: hs,
      _embind_register_class: qh,
      _embind_register_class_constructor: Kh,
      _embind_register_class_function: Jh,
      _embind_register_class_property: Qh,
      _embind_register_constant: Zh,
      _embind_register_emval: tp,
      _embind_register_enum: rp,
      _embind_register_enum_value: sp,
      _embind_register_float: op,
      _embind_register_function: ap,
      _embind_register_integer: lp,
      _embind_register_memory_view: cp,
      _embind_register_std_string: dp,
      _embind_register_std_wstring: yp,
      _embind_register_void: bp,
      _emval_create_invoker: xp,
      _emval_decref: ha,
      _emval_incref: Tp,
      _emval_invoke: Ep,
      _emval_new_array: Ap,
      _emval_new_cstring: Mp,
      _emval_new_object: Pp,
      _emval_run_destructors: Cp,
      _emval_set_property: Rp,
      emscripten_date_now: Lp,
      emscripten_resize_heap: Np,
      exit: Up,
      fd_close: $p,
      fd_read: zp,
      fd_seek: qp,
      fd_write: Gp
    }, iu;
    function rm() {
      ru(), N();
    }
    function wa() {
      if (he > 0) {
        ze = wa;
        return;
      }
      if (rm(), de(), he > 0) {
        ze = wa;
        return;
      }
      function a() {
        var _a3;
        M(!iu), iu = true, n.calledRun = true, !O && (Se(), le == null ? void 0 : le(n), (_a3 = n.onRuntimeInitialized) == null ? void 0 : _a3.call(n), W("onRuntimeInitialized"), M(!n._main, 'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]'), Pe());
      }
      n.setStatus ? (n.setStatus("Running..."), setTimeout(() => {
        setTimeout(() => n.setStatus(""), 1), a();
      }, 1)) : a(), U();
    }
    function sm() {
      var _a3;
      var a = E, c = R, d = false;
      E = R = ($) => {
        d = true;
      };
      try {
        ga(0);
        for (var p of [
          "stdout",
          "stderr"
        ]) {
          var w = b.analyzePath("/dev/" + p);
          if (!w) return;
          var P = w.object, L = P.rdev, D = vn.ttys[L];
          ((_a3 = D == null ? void 0 : D.output) == null ? void 0 : _a3.length) && (d = true);
        }
      } catch {
      }
      E = a, R = c, d && ot("stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.");
    }
    var vs;
    vs = await Q(), wa(), ke ? e = n : e = new Promise((a, c) => {
      le = a, ee = c;
    });
    for (const a of Object.keys(n)) a in t || Object.defineProperty(t, a, {
      configurable: true,
      get() {
        ge(`Access to module property ('${a}') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.`);
      }
    });
    return e;
  }
  const jn = (t) => t;
  function il(t) {
    return true;
  }
  let Gi = null;
  function Dm() {
    return Gi || (Gi = Nm({
      print: (t) => console.log("micropolisengine:", t),
      printErr: (t) => console.error("micropolisengine: ERROR:", t),
      setStatus: (t) => console.log("micropolisengine: status:", t),
      locateFile: (t) => jn(t.startsWith("/") ? t : `/${t}`),
      onRuntimeInitialized: () => console.log("micropolisengine: runtime initialized")
    }), Gi);
  }
  function Od(t) {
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
  function du(t, e) {
    const n = Od(t);
    if (!n) return null;
    const r = e.getMapAddress() / 2, s = r + e.getMapSize() / 2, o = n.subarray(r, s), l = e.getMopAddress() / 2, u = l + e.getMopSize() / 2, f = n.subarray(l, u);
    return {
      mapData: o,
      mopData: f
    };
  }
  let _r = null, Dn = null;
  const Aa = "__MICROPOLIS_SINGLETON__";
  function rc() {
    const t = globalThis;
    return t[Aa] || (t[Aa] = {
      simulator: null,
      engine: null,
      viewCount: 0
    }), t[Aa];
  }
  async function Bm() {
    const t = rc();
    return t.engine ? (_r = t.engine, _r) : _r ? (t.engine = _r, _r) : (_r = await Dm(), t.engine = _r, _r);
  }
  class Um {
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
      __publicField(this, "speed", Ws(Yo));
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
      if (this.disposed = false, this.micropolisengine = await Bm(), this.micropolisengine === null) {
        console.warn("MicropolisSimulator: error loading engine module.");
        return;
      }
      if (this.micropolis = new _r.Micropolis(), this.micropolis === null) {
        console.warn("MicropolisSimulator: error creating Micropolis instance.");
        return;
      }
      e ? (this.callback = new this.micropolisengine.JSCallback(e), this.micropolis.setCallback(this.callback, this)) : this.callback = null, this.render = n || (() => {
      });
      const r = du(this.micropolisengine, this.micropolis);
      r ? (this.mapData = r.mapData, this.mopData = r.mopData) : console.warn("MicropolisSimulator: HEAPU16 view unavailable; mapData/mopData left null"), this.micropolis.init(), this.isInitialized = true;
    }
    syncMapViews() {
      if (!this.micropolisengine || !this.micropolis) return false;
      const e = du(this.micropolisengine, this.micropolis);
      return e ? (this.mapData = e.mapData, this.mopData = e.mopData, true) : false;
    }
    fillMopTiles(e) {
      if (this.mopData) for (let n = 0; n < this.mopData.length; n++) this.mopData[n] = e;
    }
    rotateMapTiles(e) {
      if (!this.mapData || !this.micropolisengine) return;
      const n = 1023, r = this.micropolisengine.WORLD_W * this.micropolisengine.WORLD_H;
      for (let s = 0; s < this.mapData.length; s++) {
        let o = this.mapData[s], l = o & n;
        l += e + 10 * r, l %= r, o = o & ~n | l & n, this.mapData[s] = o;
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
  async function $m(t, e) {
    const n = rc();
    if (n.simulator && (Dn = n.simulator), Dn ? Dn.registerRenderCallback(e || (() => {
    })) : (Dn = new Um(), await Dn.initialize(t, e), Dn.registerRenderCallback(e || (() => {
    })), Dn.loadDefaultCityOnce(), Dn.micropolis.enableDisasters = true, Dn.setSpeed(Dn.speed), Dn.setPaused(false), n.simulator = Dn), n.viewCount = (n.viewCount || 0) + 1, n.viewCount === 1) try {
      Dn.setPaused(false);
    } catch {
    }
    return Dn;
  }
  function Wm(t) {
    const e = rc();
    if (e.simulator && (t && e.simulator.unregisterRenderCallback(t), e.viewCount = Math.max(0, (e.viewCount || 0) - 1), e.viewCount, e.viewCount === 0)) try {
      e.simulator.setPaused(true);
    } catch {
    }
  }
  const zm = {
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
    return t < 0 ? "" : zm[t] ?? `City message #${t}`;
  }
  const Fd = /* @__PURE__ */ new Set([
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
  ]), Hm = /* @__PURE__ */ new Set([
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
  ], Nd = "micropolis-tile-set";
  function Vm() {
    var _a2;
    try {
      const t = Number((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Nd));
      return Number.isInteger(t) && t >= 0 && t < lr.length ? t : 0;
    } catch {
      return 0;
    }
  }
  function sc(t) {
    var _a2;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem(Nd, String(t));
    } catch {
    }
  }
  let Gt = J(null);
  function Sn() {
    var _a2;
    const t = (_a2 = i(Gt)) == null ? void 0 : _a2.micropolis;
    if (!t) throw new Error("micropolisReactive: attach MicropolisSimulator before engine access");
    return t;
  }
  let So = J(0), ts = J(0), ns = J(0), xo = J(""), ol = J(""), al = J(0), ll = J(0), cl = J(0), To = J(0), Eo = J(0), Ao = J(1), di = J(false), Ma = J(It(Yo)), ul = J(0), Pa = J(0), Mo = J(0), An = J(0), fu = J(0), hu = J(It({
    x: 0,
    y: 0,
    w: 0,
    h: 0
  })), Po = J(0), fo = J(0), dl = J(0), fl = J(-1), hl = J(0), pl = J(0), ml = J(false), vl = J(false), si = J(false), ho = J(It({
    visible: false
  })), gl = J(0), yl = J(0), bl = J(0);
  function Ht() {
    var _a2, _b2;
    const t = (_a2 = i(Gt)) == null ? void 0 : _a2.micropolis;
    t && (C(So, t.totalFunds, true), C(ts, t.cityYear, true), C(ns, t.cityMonth, true), C(xo, t.cityName, true), C(ol, t.cityFileName, true), C(To, ((_b2 = t.gameLevel) == null ? void 0 : _b2.value) ?? Number(t.gameLevel), true), C(Eo, t.simSpeed, true), C(Ao, t.simPasses, true), C(di, t.simPaused, true), C(Mo, t.cityTax, true), C(gl, t.cityPop, true), C(yl, t.cityScore, true), C(bl, t.cityTime, true));
  }
  let Ca = null, Co = J(null), Dd = null, Bd = null, wl = null;
  const _l = /* @__PURE__ */ new Set();
  function Ra() {
    for (const t of _l) try {
      t();
    } catch (e) {
      console.warn("a city-replaced listener failed:", e);
    }
  }
  const kl = /* @__PURE__ */ new Set();
  let Sl = J(It({
    strength: 0,
    at: 0
  }));
  const pu = 2e3;
  let Kr = It([]);
  class jm {
    autoGoto(e, n, r, s, o) {
      var _a2;
      (_a2 = i(Co)) == null ? void 0 : _a2(r, s, true);
    }
    didGenerateMap(e, n, r) {
      Ht(), Wt(An), Ra();
    }
    didLoadCity(e, n, r) {
      Ht(), Wt(An), Ra();
    }
    didLoadScenario(e, n, r, s) {
      Ht(), Ra();
    }
    didLoseGame(e, n) {
      Ht();
    }
    didSaveCity(e, n, r) {
      Ht();
    }
    didTool(e, n, r, s, o) {
      Wt(An);
    }
    didWinGame(e, n) {
      Ht();
    }
    didntLoadCity(e, n, r) {
    }
    didntSaveCity(e, n, r) {
    }
    makeSound(e, n, r, s, o, l) {
      Dd == null ? void 0 : Dd(r, s, o, l);
    }
    newGame(e, n) {
      Ht(), Wt(An);
    }
    saveCityAs(e, n, r) {
      Ht();
    }
    sendMessage(e, n, r, s, o, l, u) {
      var _a2, _b2, _c2;
      C(fl, r, true), C(hl, s, true), C(pl, o, true), C(ml, l, true), C(vl, u, true);
      const f = Kr[Kr.length - 1];
      if (r > 0 && !(f && f.index === r && f.year === i(ts) && f.month === i(ns))) {
        Kr.push({
          index: r,
          x: s,
          y: o,
          picture: l,
          important: u,
          year: i(ts),
          month: i(ns)
        });
        for (const h of kl) try {
          h({
            index: r,
            x: s,
            y: o,
            important: u,
            year: i(ts),
            month: i(ns)
          });
        } catch (v) {
          console.warn("a city message listener failed:", v);
        }
        s >= 0 && o >= 0 && Fd.has(r) && ((_b2 = (_a2 = i(Gt)) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.autoGoto) && ((_c2 = i(Co)) == null ? void 0 : _c2(s, o, true)), Kr.length > pu && Kr.splice(0, Kr.length - pu);
      }
    }
    showBudgetAndWait(e, n) {
      C(si, true), Wt(Po), Bd == null ? void 0 : Bd();
    }
    showZoneStatus(e, n, r, s, o, l, u, f, h, v) {
      C(ho, {
        visible: true,
        tileCategory: r,
        populationDensity: s,
        landValue: o,
        crimeRate: l,
        pollution: u,
        growthRate: f,
        x: h,
        y: v
      }, true);
    }
    simulateRobots(e, n) {
    }
    simulateChurch(e, n, r, s, o) {
    }
    startEarthquake(e, n, r) {
      Wt(An), C(Sl, {
        strength: r,
        at: performance.now()
      }, true), wl == null ? void 0 : wl(r);
    }
    startGame(e, n) {
      Ht();
    }
    startScenario(e, n, r) {
      Ht();
    }
    updateBudget(e, n) {
      Wt(Po);
    }
    updateCityName(e, n, r) {
      C(xo, r, true);
    }
    updateDate(e, n, r, s) {
      C(ts, r, true), C(ns, s, true);
    }
    updateDemand(e, n, r, s, o) {
      C(al, r, true), C(ll, s, true), C(cl, o, true);
    }
    updateEvaluation(e, n) {
      Wt(fo);
    }
    updateFunds(e, n, r) {
      C(So, r, true);
    }
    updateGameLevel(e, n, r) {
      C(To, r, true);
    }
    updateHistory(e, n) {
      Wt(dl);
    }
    updateMap(e, n) {
      Wt(An);
    }
    updateOptions(e, n) {
      Wt(ul), Ht();
    }
    updatePasses(e, n, r) {
      C(Ao, r, true);
    }
    updatePaused(e, n, r) {
      C(di, r, true);
    }
    updateSpeed(e, n, r) {
      C(Eo, r, true);
    }
    updateTaxRate(e, n, r) {
      C(Mo, r, true);
    }
    delete() {
    }
  }
  const qm = new jm();
  function Ym() {
    var _a2, _b2, _c2;
    const t = (_a2 = i(Gt)) == null ? void 0 : _a2.micropolis;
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
  function Ud() {
    var _a2;
    const t = (_a2 = i(Gt)) == null ? void 0 : _a2.micropolisengine;
    return t ? {
      w: t.WORLD_W,
      h: t.WORLD_H
    } : null;
  }
  function La(t, e) {
    const n = Ud();
    return !n || t < 0 || e < 0 || t >= n.w || e >= n.h ? null : e * n.w + t;
  }
  const se = {
    get engineCallback() {
      return qm;
    },
    attach(t) {
      var _a2;
      C(Gt, t, true), t.onPausedChange = (e) => {
        C(di, e, true);
      }, t.onSpeedChange = (e) => {
        C(Ma, e.id, true);
      }, t.onTileSetChange = (e) => {
        C(Pa, e, true), sc(e);
      }, C(Pa, t.tileSet ?? 0, true), C(Ma, ((_a2 = t.speed) == null ? void 0 : _a2.id) ?? Yo, true), Ht();
    },
    detach() {
      i(Gt) && (i(Gt).onPausedChange = null, i(Gt).onSpeedChange = null, i(Gt).onTileSetChange = null), C(Gt, null);
    },
    syncFromEngine: Ht,
    get quake() {
      return i(Sl);
    },
    get simulator() {
      return i(Gt);
    },
    get wasmModule() {
      var _a2;
      return ((_a2 = i(Gt)) == null ? void 0 : _a2.micropolisengine) ?? null;
    },
    memory: {
      get mapU16() {
        var _a2;
        return ((_a2 = i(Gt)) == null ? void 0 : _a2.mapData) ?? null;
      },
      get mopU16() {
        var _a2;
        return ((_a2 = i(Gt)) == null ? void 0 : _a2.mopData) ?? null;
      },
      get heapU16() {
        var _a2;
        const t = (_a2 = i(Gt)) == null ? void 0 : _a2.micropolisengine;
        return t ? Od(t) : null;
      },
      get mapWordLength() {
        var _a2;
        const t = (_a2 = i(Gt)) == null ? void 0 : _a2.micropolis;
        return t ? t.getMapSize() / 2 : 0;
      },
      get mopWordLength() {
        var _a2;
        const t = (_a2 = i(Gt)) == null ? void 0 : _a2.micropolis;
        return t ? t.getMopSize() / 2 : 0;
      },
      bounds: Ud,
      tileLinearIndex: La,
      mapByteAddress() {
        var _a2, _b2;
        return ((_b2 = (_a2 = i(Gt)) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.getMapAddress()) ?? 0;
      },
      mopByteAddress() {
        var _a2, _b2;
        return ((_b2 = (_a2 = i(Gt)) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.getMopAddress()) ?? 0;
      }
    },
    peek: {
      scalars: Ym,
      tile(t, e) {
        var _a2;
        const n = (_a2 = i(Gt)) == null ? void 0 : _a2.micropolis;
        return !n || La(t, e) === null ? null : n.getTile(t, e);
      }
    },
    poke: {
      setTile(t, e, n) {
        const r = Sn();
        La(t, e) !== null && (r.setTile(t, e, n), Wt(An));
      },
      setFunds(t) {
        Sn().setFunds(t), Ht();
      },
      setCityTax(t) {
        Sn().setCityTax(t), Ht();
      },
      setPasses(t) {
        Sn().setPasses(t), Ht();
      },
      setSpeed(t) {
        Sn().setSpeed(t), Ht();
      },
      setGameLevel(t) {
        Sn().setGameLevel(t), Ht();
      },
      pause() {
        Sn().pause(), Ht();
      },
      resume() {
        Sn().resume(), Ht();
      },
      doTool(t, e, n) {
        const r = Sn().doTool(t, e, n);
        return Wt(An), r;
      },
      loadCity(t) {
        const e = Sn().loadCity(t);
        return Ht(), Wt(An), e;
      },
      generateSomeRandomCity() {
        Sn().generateSomeRandomCity(), Ht(), Wt(An);
      },
      clearMap() {
        Sn().clearMap(), Ht(), Wt(An);
      },
      generateMap(t) {
        Sn().generateMap(t), Ht(), Wt(An);
      },
      updateMaps() {
        Sn().updateMaps(), Wt(An);
      },
      updateEvaluation() {
        Sn().updateEvaluation(), Wt(fo);
      },
      updateFundsFromEngine() {
        Sn().updateFunds(), Ht();
      },
      doBudget() {
        Sn().doBudget(), Ht(), C(si, false);
      },
      setAutoBudget(t) {
        Sn().setAutoBudget(t), Ht();
      },
      bumpMap() {
        Wt(An);
      }
    },
    registerMapPan(t) {
      C(Co, t, true);
    },
    registerEarthquake(t) {
      wl = t;
    },
    onCityReplaced(t) {
      return _l.add(t), () => void _l.delete(t);
    },
    onCityMessage(t) {
      return kl.add(t), () => void kl.delete(t);
    },
    shakeFor(t) {
      Wt(An), C(Sl, {
        strength: t,
        at: performance.now()
      }, true), wl == null ? void 0 : wl(t);
    },
    registerBudgetWait(t) {
      Bd = t;
    },
    get messageLog() {
      return Kr;
    },
    registerMapCamera(t) {
      Ca = t;
    },
    get mapCamera() {
      return (Ca == null ? void 0 : Ca.get()) ?? null;
    },
    setMapCamera(t) {
      Ca == null ? void 0 : Ca.set(t);
    },
    panMapTo(t, e, n = false) {
      var _a2;
      (_a2 = i(Co)) == null ? void 0 : _a2(t, e, n);
    },
    registerSound(t) {
      Dd = t;
    },
    clearBudgetModalRequest() {
      C(si, false);
    },
    clearZoneStatus() {
      C(ho, {
        visible: false
      }, true);
    },
    get attachedSimulator() {
      return i(Gt);
    },
    get totalFunds() {
      return i(So);
    },
    get cityYear() {
      return i(ts);
    },
    get cityMonth() {
      return i(ns);
    },
    get cityName() {
      return i(xo);
    },
    get cityFileName() {
      return i(ol);
    },
    get demandR() {
      return i(al);
    },
    get demandC() {
      return i(ll);
    },
    get demandI() {
      return i(cl);
    },
    get gameLevel() {
      return i(To);
    },
    get simSpeed() {
      return i(Eo);
    },
    get simPasses() {
      return i(Ao);
    },
    get simPaused() {
      return i(di);
    },
    get speedId() {
      return i(Ma);
    },
    get tileSet() {
      return i(Pa);
    },
    get optionsRevision() {
      return i(ul);
    },
    bumpOptions() {
      Wt(ul);
    },
    get cityTax() {
      return i(Mo);
    },
    get mapRevision() {
      return i(An);
    },
    get mapCameraRevision() {
      return i(fu);
    },
    bumpMapCameraRevision() {
      Wt(fu);
    },
    get mapView() {
      return i(hu);
    },
    setMapView(t, e, n, r) {
      C(hu, {
        x: t,
        y: e,
        w: n,
        h: r
      }, true);
    },
    get budgetRevision() {
      return i(Po);
    },
    get evaluationRevision() {
      return i(fo);
    },
    get historyRevision() {
      return i(dl);
    },
    get messageIndex() {
      return i(fl);
    },
    get messageX() {
      return i(hl);
    },
    get messageY() {
      return i(pl);
    },
    get messagePicture() {
      return i(ml);
    },
    get messageImportant() {
      return i(vl);
    },
    get budgetModalRequested() {
      return i(si);
    },
    get zoneStatus() {
      return i(ho);
    },
    get cityPop() {
      return i(gl);
    },
    get cityScore() {
      return i(yl);
    },
    get cityTime() {
      return i(bl);
    },
    get worldWidth() {
      var _a2, _b2;
      return ((_b2 = (_a2 = i(Gt)) == null ? void 0 : _a2.micropolisengine) == null ? void 0 : _b2.WORLD_W) ?? 0;
    },
    get worldHeight() {
      var _a2, _b2;
      return ((_b2 = (_a2 = i(Gt)) == null ? void 0 : _a2.micropolisengine) == null ? void 0 : _b2.WORLD_H) ?? 0;
    },
    getSnapshot() {
      var _a2, _b2, _c2, _d2;
      return {
        totalFunds: i(So),
        cityYear: i(ts),
        cityMonth: i(ns),
        cityName: i(xo),
        cityFileName: i(ol),
        demandR: i(al),
        demandC: i(ll),
        demandI: i(cl),
        gameLevel: i(To),
        simSpeed: i(Eo),
        simPasses: i(Ao),
        simPaused: i(di),
        cityTax: i(Mo),
        mapRevision: i(An),
        budgetRevision: i(Po),
        evaluationRevision: i(fo),
        historyRevision: i(dl),
        messageIndex: i(fl),
        messageX: i(hl),
        messageY: i(pl),
        messagePicture: i(ml),
        messageImportant: i(vl),
        budgetModalRequested: i(si),
        zoneStatus: i(ho),
        cityPop: i(gl),
        cityScore: i(yl),
        cityTime: i(bl),
        worldWidth: ((_b2 = (_a2 = i(Gt)) == null ? void 0 : _a2.micropolisengine) == null ? void 0 : _b2.WORLD_W) ?? 0,
        worldHeight: ((_d2 = (_c2 = i(Gt)) == null ? void 0 : _c2.micropolisengine) == null ? void 0 : _d2.WORLD_H) ?? 0
      };
    }
  }, ys = 1e-6;
  function Ia(t, e, n) {
    return Math.max(e, Math.min(n, t));
  }
  class Gm {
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
      this.panX = Ia(e, this.panXMin, this.panXMax), this.panY = Ia(n, this.panYMin, this.panYMax);
    }
    panBy(e, n) {
      this.panTo(this.panX + e, this.panY + n);
    }
    panToKeepWorldAtScreen(e, n) {
      const r = this.effectiveZoom();
      if (Math.abs(r) < ys || Math.abs(this.tileWidth) < ys || Math.abs(this.tileHeight) < ys) return;
      const [s, o] = e, [l, u] = n, f = s - (l - this.screenWidth * this.screenAnchorX) / (r * this.tileWidth), h = o - (u - this.screenHeight * this.screenAnchorY) / (r * this.tileHeight);
      this.panTo(f, h);
    }
    zoomTo(e) {
      this.zoom = Ia(e, this.zoomMin, this.zoomMax);
    }
    zoomBy(e) {
      this.zoomTo(this.zoom * e);
    }
    screenToWorldTile(e) {
      const [n, r] = e, s = n - this.screenWidth * this.screenAnchorX, o = r - this.screenHeight * this.screenAnchorY, l = s / this.effectiveZoom(), u = o / this.effectiveZoom(), f = l / this.tileWidth + this.panX, h = u / this.tileHeight + this.panY;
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
      const [n, r] = e, s = n - this.panX, o = r - this.panY, l = this.effectiveZoom(), u = s * l * this.tileWidth + this.screenWidth * this.screenAnchorX, f = o * l * this.tileHeight + this.screenHeight * this.screenAnchorY;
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
      const n = e ?? new Float32Array(9), r = this.effectiveZoom(), s = this.tileWidth, o = this.tileHeight;
      return n[0] = r * s, n[1] = 0, n[2] = 0, n[3] = 0, n[4] = r * o, n[5] = 0, n[6] = this.screenWidth * this.screenAnchorX - this.panX * r * s, n[7] = this.screenHeight * this.screenAnchorY - this.panY * r * o, n[8] = 1, n;
    }
    screenToWorldTileMatrix(e) {
      const n = e ?? new Float32Array(9), r = this.effectiveZoom(), s = this.tileWidth, o = this.tileHeight;
      if (Math.abs(r) < ys || Math.abs(s) < ys || Math.abs(o) < ys) return n.fill(0), n[8] = 1, n;
      const l = 1 / (r * s), u = 1 / (r * o);
      return n[0] = l, n[1] = 0, n[2] = 0, n[3] = 0, n[4] = u, n[5] = 0, n[6] = this.panX - this.screenWidth * this.screenAnchorX * l, n[7] = this.panY - this.screenHeight * this.screenAnchorY * u, n[8] = 1, n;
    }
    transformWorldTileToScreen(e, n) {
      const [r, s] = e, o = this.worldTileToScreenMatrix(), l = n ?? [
        0,
        0
      ];
      return l[0] = o[0] * r + o[3] * s + o[6], l[1] = o[1] * r + o[4] * s + o[7], l;
    }
    worldTileToScreenRect(e, n, r, s) {
      const [o, l] = this.worldTileToScreen([
        e,
        n
      ]), [u, f] = this.worldTileToScreen([
        e + r,
        n + s
      ]), h = Math.min(o, u), v = Math.min(l, f);
      return {
        x: h,
        y: v,
        w: Math.abs(u - o),
        h: Math.abs(f - l)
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
      let n = 1 / 0, r = 1 / 0, s = -1 / 0, o = -1 / 0;
      for (const l of e) {
        const [u, f] = this.screenToWorldTile(l);
        n = Math.min(n, u), r = Math.min(r, f), s = Math.max(s, u), o = Math.max(o, f);
      }
      return {
        minX: n,
        minY: r,
        maxX: s,
        maxY: o
      };
    }
  }
  const Xm = [
    "ok",
    "space",
    "bounds",
    "points",
    "_constraints",
    "_meta"
  ];
  function Km(t) {
    return Xm.includes(t);
  }
  function Jm(t) {
    return t ? Object.keys(t).filter((e) => !Km(e)) : [];
  }
  function Qm(t) {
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
  function Zm(t, e) {
    return Qm({
      ok: (t == null ? void 0 : t.ok) ?? true,
      space: (t == null ? void 0 : t.space) ?? "screen",
      bounds: t == null ? void 0 : t.bounds,
      points: t == null ? void 0 : t.points,
      _constraints: t == null ? void 0 : t._constraints,
      _meta: t == null ? void 0 : t._meta,
      ...ev(t),
      ...e
    });
  }
  function ev(t) {
    if (!t) return {};
    const e = {};
    for (const n of Jm(t)) e[n] = t[n];
    return e;
  }
  function tv(t, e) {
    let n = false;
    e.frame > t.frame && (t.frame = e.frame);
    for (const r of e.removed ?? []) r in t.values && (delete t.values[r], n = true);
    for (const [r, s] of Object.entries(e.updates ?? {})) {
      const o = t.values[r];
      (!o || JSON.stringify(o) !== JSON.stringify(s)) && (t.values[r] = s, n = true);
    }
    for (const [r, s] of Object.entries(e.propUpdates ?? {})) {
      const o = Zm(t.values[r], s), l = t.values[r];
      (!l || JSON.stringify(l) !== JSON.stringify(o)) && (t.values[r] = o, n = true);
    }
    for (const [r, s] of Object.entries(e.propRemoved ?? {})) {
      const o = t.values[r];
      if (!o) continue;
      let l = false;
      for (const u of s) u in o && (delete o[u], l = true);
      l && (n = true);
    }
    return n;
  }
  function nv(t) {
    return {
      frame: 0,
      values: {}
    };
  }
  function rv(t, e, n) {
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
  class ic {
    constructor() {
      __publicField(this, "canvas");
      __publicField(this, "context");
      __publicField(this, "mapData", new Uint16Array(1));
      __publicField(this, "mopData", new Uint16Array(1));
      __publicField(this, "mapWidth", 120);
      __publicField(this, "mapHeight", 100);
      __publicField(this, "viewport", new Gm());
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
    async initialize(e, n, r, s, o, l, u, f, h) {
      this.canvas = e, this.context = n, this.mapData = r, this.mopData = s, this.mapWidth = o, this.mapHeight = l, this.atlasTileWidth = u, this.atlasTileHeight = f, this.tileLayers = h.map((v) => rv(v, u, f)), this.tileTextureURLs = this.tileLayers.map((v) => v.url), this.panXMax = this.mapWidth, this.panYMax = this.mapHeight, this.syncViewportMapSize();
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
      const o = this.atlasTileWidth * 4 * this.zoom / r;
      this.viewport.configure({
        tileWidth: 1,
        tileHeight: 1,
        screenZoomFactor: o / s
      }), n && this.updatePanBounds();
    }
    devicePixelsPerTile() {
      return this.atlasTileWidth * 4 * this.zoom;
    }
    worldTileToDevice(e, n) {
      var _a2, _b2;
      const r = ((_a2 = this.canvas) == null ? void 0 : _a2.width) ?? 0, s = ((_b2 = this.canvas) == null ? void 0 : _b2.height) ?? 0, o = this.atlasTileWidth * 4 * this.zoom, l = this.atlasTileHeight * 4 * this.zoom;
      return [
        r / 2 + (e - this.panX) * o,
        s / 2 + (n - this.panY) * l
      ];
    }
    worldPixelToDevice(e, n) {
      return this.worldTileToDevice(e / this.atlasTileWidth, n / this.atlasTileHeight);
    }
    updatePanBounds() {
      if (this.cssPixelsPerTile() <= 0 || this.viewport.screenWidth <= 0 || this.viewport.screenHeight <= 0) return;
      const n = 0, r = this.mapWidth, s = 0, o = this.mapHeight;
      this.viewport.configure({
        panXMin: n,
        panXMax: r,
        panYMin: s,
        panYMax: o
      }), (this.viewport.panX < n || this.viewport.panX > r || this.viewport.panY < s || this.viewport.panY > o) && this.viewport.panTo(this.viewport.panX, this.viewport.panY);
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
  class oc {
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
  function ac(t, e, n) {
    console.warn(`[${t}] sprite sheet ${e} did not load; its sprites will be missing:`, n);
  }
  const Ks = 24, sv = [
    1,
    1,
    1,
    1
  ], Oa = "", iv = `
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
  class ov {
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
        code: iv
      }), s = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT, o = e.createBindGroupLayout({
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
            o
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
              ].map((l) => ({
                shaderLocation: l,
                offset: l * 16,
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
      }), this.upload(Oa, 1, 1, new Uint8Array([
        255,
        255,
        255,
        255
      ]));
    }
    encode(e, n, r, s, o = 0) {
      const l = s.flatMap((y) => y.quads);
      if (!l.length) return;
      this.device.queue.writeBuffer(this.screenBuffer, 0, new Float32Array([
        n,
        r,
        0,
        0
      ]));
      const u = new Float32Array(l.length * Ks), f = [];
      let h = 0;
      for (const y of l) {
        const k = y.sheetUrl ?? Oa, A = this.sheet(k);
        if (typeof A == "string") continue;
        const m = k !== Oa;
        let E = m ? y.srcX ?? 0 : 0, R = m ? y.srcY ?? 0 : 0, S = m ? y.srcW ?? A.width : 1, O = m ? y.srcH ?? A.height : 1;
        y.flipX && ([E, S] = [
          E + S,
          -S
        ]), y.flipY && ([R, O] = [
          R + O,
          -O
        ]);
        const M = y.color ?? sv, I = h * Ks;
        u.set([
          y.x,
          y.y,
          y.w,
          y.h,
          E,
          R,
          S,
          O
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
        N && N.bindGroup === A.bindGroup ? N.count++ : f.push({
          bindGroup: A.bindGroup,
          first: h,
          count: 1
        }), h++;
      }
      if (!h) return;
      const v = h * Ks * 4;
      let g = this.buffers[o] ?? null;
      (!g || g.size < v) && (g == null ? void 0 : g.destroy(), g = this.buffers[o] = this.device.createBuffer({
        size: Math.max(1024, 2 ** Math.ceil(Math.log2(v))),
        usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
      })), this.device.queue.writeBuffer(g, 0, u, 0, h * Ks), e.setPipeline(this.pipeline), e.setVertexBuffer(0, g);
      for (const y of f) e.setBindGroup(0, y.bindGroup), e.draw(6, y.count, 0, y.first);
    }
    upload(e, n, r, s) {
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
      }, s, {
        bytesPerRow: n * 4,
        rowsPerImage: r
      }, [
        n,
        r,
        1
      ]);
      const l = this.device.createBindGroup({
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
        bindGroup: l,
        width: n,
        height: r
      });
    }
    sheet(e) {
      const n = this.sheets.get(e);
      return n || (this.sheets.set(e, "loading"), lc(e).then(({ width: r, height: s, data: o }) => {
        var _a2;
        this.upload(e, r, s, o), (_a2 = this.onSheetLoaded) == null ? void 0 : _a2.call(this);
      }).catch((r) => {
        ac("WebGPUTileRenderer", e, r), this.sheets.set(e, "failed");
      }), "loading");
    }
  }
  async function lc(t) {
    const e = await fetch(t);
    if (!e.ok) throw new Error(`sprite sheet ${t}: ${e.status}`);
    const n = await createImageBitmap(await e.blob(), {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none"
    }), s = new OffscreenCanvas(n.width, n.height).getContext("2d");
    s.drawImage(n, 0, 0);
    const o = s.getImageData(0, 0, n.width, n.height);
    return av(o.data), {
      width: o.width,
      height: o.height,
      data: o.data
    };
  }
  function av(t) {
    for (let s = 3; s < t.length; s += 4) if (t[s] < 255) return;
    const [e, n, r] = [
      t[0],
      t[1],
      t[2]
    ];
    for (let s = 0; s < t.length; s += 4) t[s] === e && t[s + 1] === n && t[s + 2] === r && (t[s + 3] = 0);
  }
  function po(t) {
    return `rgba(${Math.round(t[0] * 255)},${Math.round(t[1] * 255)},${Math.round(t[2] * 255)},${t[3]})`;
  }
  function lv(t) {
    return !t || t[0] >= 1 && t[1] >= 1 && t[2] >= 1;
  }
  class cv {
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
        const o = r.rotation ?? 0;
        if (o) {
          const l = r.pivotX ?? r.x + r.w / 2, u = r.pivotY ?? r.y + r.h / 2;
          e.translate(l, u), e.rotate(o), e.translate(-l, -u);
        }
        e.globalAlpha = s, r.sheetUrl ? this.drawSheetQuad(e, r) : r.dash && r.color2 ? this.drawDashedQuad(e, r) : (e.fillStyle = po(r.color ?? [
          1,
          1,
          1,
          1
        ]), e.fillRect(r.x, r.y, r.w, r.h)), e.restore();
      }
    }
    drawFrames(e, n, r) {
      for (const s of n) dv(e, s, r);
    }
    drawSheetQuad(e, n) {
      const r = this.sheet(n.sheetUrl);
      if (typeof r == "string") return;
      const s = n.srcX ?? 0, o = n.srcY ?? 0, l = n.srcW ?? r.width, u = n.srcH ?? r.height;
      let f = r, h = s, v = o;
      const g = n.color;
      if (!lv(g)) {
        const y = this.scratch ?? (this.scratch = document.createElement("canvas"));
        (y.width < l || y.height < u) && (y.width = Math.max(y.width, l), y.height = Math.max(y.height, u));
        const k = y.getContext("2d");
        k.globalCompositeOperation = "copy", k.drawImage(r, s, o, l, u, 0, 0, l, u), k.globalCompositeOperation = "multiply", k.fillStyle = po([
          g[0],
          g[1],
          g[2],
          1
        ]), k.fillRect(0, 0, l, u), k.globalCompositeOperation = "destination-in", k.drawImage(r, s, o, l, u, 0, 0, l, u), k.globalCompositeOperation = "source-over", f = y, h = 0, v = 0;
      }
      g && g[3] < 1 && (e.globalAlpha *= g[3]), e.imageSmoothingEnabled = false, e.translate(n.x + (n.flipX ? n.w : 0), n.y + (n.flipY ? n.h : 0)), e.scale(n.flipX ? -1 : 1, n.flipY ? -1 : 1), e.drawImage(f, h, v, l, u, 0, 0, n.w, n.h);
    }
    drawDashedQuad(e, n) {
      const r = n.axis === "y", s = r ? n.y : n.x, o = r ? n.h : n.w, l = n.dash, u = n.origin ?? 0, f = n.offset ?? 0, h = (v) => {
        const g = Math.floor((s + v + 0.5 - u + f) / l);
        return g - 2 * Math.floor(g / 2) > 0.5 ? n.color2 : n.color ?? [
          1,
          1,
          1,
          1
        ];
      };
      uv(Math.ceil(o), h, (v, g, y) => {
        e.fillStyle = po(y), r ? e.fillRect(n.x, n.y + v, n.w, g) : e.fillRect(n.x + v, n.y, g, n.h);
      });
    }
    sheet(e) {
      const n = this.sheets.get(e);
      return n || (this.sheets.set(e, "loading"), lc(e).then(({ width: r, height: s, data: o }) => {
        var _a2;
        const l = document.createElement("canvas");
        l.width = r, l.height = s, l.getContext("2d").putImageData(new ImageData(o, r, s), 0, 0), this.sheets.set(e, l), (_a2 = this.onSheetLoaded) == null ? void 0 : _a2.call(this);
      }).catch((r) => {
        ac("CanvasTileRenderer", e, r), this.sheets.set(e, "failed");
      }), "loading");
    }
  }
  function uv(t, e, n) {
    let r = 0;
    for (; r < t; ) {
      const s = e(r);
      let o = r + 1;
      for (; o < t && e(o) === s; ) o++;
      n(r, o - r, s), r = o;
    }
  }
  function dv(t, e, n) {
    const { l: r, t: s, r: o, b: l } = e, u = e.inner, f = e.code, h = e.outer, v = u + f + h;
    if (v <= 0) return;
    const g = u + f, y = r - g, k = s - g, A = o + g, m = l + g, E = A - y, R = m - k, S = (e.march ?? 0) * n, O = (U, W) => {
      const me = U + 0.5, ye = W + 0.5, _e2 = Math.floor(Math.max(r - me, me - o, s - ye, ye - l));
      if (_e2 < 0 || _e2 >= v) return null;
      const re = ye < s, ve = ye > l, le = !re && !ve && me < r, ee = re || le;
      if (_e2 < u) return ee ? e.innerTL : e.innerBR;
      if (_e2 < g) {
        if (e.dash <= 0) return e.code1;
        let ke;
        re ? ke = me - y : !le && !ve ? ke = E + (ye - k) : ve ? ke = E + R + (A - me) : ke = 2 * E + R + (m - ye);
        const K = Math.floor((ke - S) / e.dash);
        return K - 2 * Math.floor(K / 2) > 0.5 ? e.code2 : e.code1;
      }
      return ee ? e.outerTL : e.outerBR;
    }, M = (U, W, me, ye, _e2) => {
      !ye || ye[3] <= 0 || (t.fillStyle = po(ye), _e2 ? t.fillRect(U, W, 1, me) : t.fillRect(U, W, me, 1));
    }, I = (U) => {
      const W = r - v;
      let me = 0;
      const ye = o - r + 2 * v;
      for (; me < ye; ) {
        const _e2 = O(W + me, U);
        let re = me + 1;
        for (; re < ye && O(W + re, U) === _e2; ) re++;
        M(W + me, U, re - me, _e2, false), me = re;
      }
    };
    for (let U = s - v; U < s; U++) I(U);
    for (let U = l; U < l + v; U++) I(U);
    const N = (U) => {
      let W = 0;
      const me = l - s;
      for (; W < me; ) {
        const ye = O(U, s + W);
        let _e2 = W + 1;
        for (; _e2 < me && O(U, s + _e2) === ye; ) _e2++;
        M(U, s + W, _e2 - W, ye, true), W = _e2;
      }
    };
    for (let U = r - v; U < r; U++) N(U);
    for (let U = o; U < o + v; U++) N(U);
  }
  function cc() {
    return {
      sprites: [],
      extra: [],
      tileCursors: [],
      pointers: [],
      cursorScale: "auto",
      cursorSteps: xm,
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
  const fv = 0.6;
  function Go(t, e) {
    return t.cursorScale !== "auto" ? Math.max(1, Math.round(t.cursorScale)) : Am(e.devicePixelsPerTile(), t.cursorSteps);
  }
  function uc(t) {
    return t.show.tileCursors && t.tileCursors.some((e) => !!e.march || !!e.throb);
  }
  function dc(t, e, n) {
    if (!t.show.tileCursors) return [];
    const r = uu[t.palette] ?? uu.x11, s = Go(t, e), o = t.cursorStyle, l = 0.5 - 0.5 * Math.cos(2 * Math.PI * n / fv);
    return t.tileCursors.map((u) => {
      const [f, h] = e.worldTileToDevice(u.tileX, u.tileY), [v, g] = e.worldTileToDevice(u.tileX + u.tilesW, u.tileY + u.tilesH), y = s + Math.round((u.throb ?? 0) * s * l), k = Tm(u, r, o.look ?? "bevel");
      return {
        l: Yi(f),
        t: Yi(h),
        r: Yi(v),
        b: Yi(g),
        inner: (o.inner ?? 1) * y,
        code: (o.color ?? 1) * y,
        outer: (o.outer ?? 1) * y,
        dash: k.dashed ? (o.dash ?? 4) * s : 0,
        march: (u.march ?? 0) * s,
        ...k
      };
    });
  }
  function fc(t, e) {
    if (!t.show.pointers) return [];
    const n = t.pointerScale === "auto" ? Math.max(1, Math.round(e.backingStoreScale())) : t.pointerScale;
    return t.pointers.flatMap((r) => Em(r, n));
  }
  class $d extends ic {
    constructor() {
      super();
      __publicField(this, "atlases", []);
      __publicField(this, "overlayCanvas", new cv());
      __publicField(this, "drawnTiles", null);
      __publicField(this, "drawnKey", "");
      __publicField(this, "drawnAtlas", null);
      __publicField(this, "drawnMap", null);
      __publicField(this, "drawnMop", null);
      __publicField(this, "overlays", cc());
      __publicField(this, "onNeedsRender", null);
      this.overlayCanvas.onSheetLoaded = () => {
        var _a2;
        return (_a2 = this.onNeedsRender) == null ? void 0 : _a2.call(this);
      };
    }
    cursorUnit() {
      return Go(this.overlays, this);
    }
    animating() {
      return uc(this.overlays);
    }
    async initialize(e, n, r, s, o, l, u, f, h) {
      await super.initialize(e, n, r, s, o, l, u, f, h), this.context = n, this.zoom = 1, this.atlases = await Promise.all(this.tileLayers.map((v) => v.url ? hv(v) : null));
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
      ].join(","), r = !mu(this.drawnMap, this.mapData) || !mu(this.drawnMop, this.mopData);
      if (!this.drawnTiles || n !== this.drawnKey || e !== this.drawnAtlas || r) {
        const s = Mm({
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
        const o = Pm(s, this.mapData, e, this.mopData), l = new Uint8ClampedArray(o.data), u = this.drawnTiles ?? (this.drawnTiles = document.createElement("canvas"));
        u.width = o.width, u.height = o.height, u.getContext("2d").putImageData(new ImageData(l, o.width, o.height), 0, 0), this.drawnKey = n, this.drawnAtlas = e, this.drawnMap = vu(this.drawnMap, this.mapData), this.drawnMop = vu(this.drawnMop, this.mopData);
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
      this.overlayCanvas.drawFrames(e, dc(n, this, r), r), this.overlayCanvas.drawQuads(e, fc(n, this)), e.restore();
    }
  }
  function mu(t, e) {
    if (!t || !e || t.length !== e.length) return false;
    for (let n = 0; n < t.length; n++) if (t[n] !== e[n]) return false;
    return true;
  }
  function vu(t, e) {
    return e ? ((!t || t.length !== e.length) && (t = new Uint16Array(e.length)), t.set(e), t) : null;
  }
  async function hv(t) {
    const e = await pv(t.url), n = document.createElement("canvas");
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
  function pv(t) {
    return new Promise((e, n) => {
      const r = new Image();
      r.crossOrigin = "anonymous", r.onload = () => e(r), r.onerror = () => n(new Error(`Failed to load tile atlas: ${t}`)), r.src = t;
    });
  }
  const mv = `
vec2 hash2(uvec3 seed) {
	uvec3 v = seed * 1664525u + 1013904223u;
	v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
	v ^= v >> uvec3(16u);
	v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
	return vec2(v.xy) / 4294967296.0;
}`, vv = `#version 300 es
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
}`, gv = `#version 300 es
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
${mv}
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
}`, yv = `#version 300 es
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
}`, bv = `#version 300 es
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
}`, wv = `#version 300 es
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
}`, _v = `#version 300 es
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
}`, Js = 24, Xi = 36, kv = [
    1,
    1,
    1,
    1
  ], Fa = "";
  function Sv(t, e, n) {
    const r = t.atlasWidth ?? e - t.atlasX, s = t.atlasHeight ?? n - t.atlasY, o = Math.max(1, Math.floor(r / t.strideX)), l = Math.max(1, Math.floor(s / t.strideY)), u = o * l, f = t.tileCount ?? u, h = t.tilesPerSet ?? f, v = t.rowsPerSet ?? Math.max(1, Math.ceil(h / o)), g = Math.max(1, Math.floor(s / (v * t.strideY)));
    return {
      tilesPerRow: o,
      tilesPerSet: h,
      rowsPerSet: v,
      setsPerTexture: g,
      tileCount: f
    };
  }
  const xv = {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    premultipliedAlpha: true,
    preserveDrawingBuffer: false,
    powerPreference: "high-performance"
  };
  class xl extends ic {
    constructor() {
      super(...arguments);
      __publicField(this, "dither", true);
      __publicField(this, "ditherFrame", 0);
      __publicField(this, "overlays", cc());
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
      __publicField(this, "errors", new oc("[WebGLTileRenderer]"));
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
    async initialize(e, n, r, s, o, l, u, f, h) {
      await super.initialize(e, n, r, s, o, l, u, f, h), this.context = n, this.gl = n, this.zoom = 1, this.tileImages = await Promise.all(this.tileLayers.map((v) => v.url ? Tv(v.url) : null)), this.createResources(), e.addEventListener("webglcontextlost", (v) => {
        v.preventDefault(), this.lost = true, !this.destroyed && (console.warn("[WebGLTileRenderer] WebGL context lost; waiting for the browser to give it back"), this.lostTimer = setTimeout(() => this.fail("WebGL context lost and not restored within 5 seconds"), 5e3));
      }), e.addEventListener("webglcontextrestored", () => {
        var _a2;
        if (this.lostTimer && clearTimeout(this.lostTimer), this.lostTimer = null, !this.destroyed) {
          console.warn("[WebGLTileRenderer] WebGL context restored; making its textures and shaders again");
          try {
            this.lost = false, this.sheets = /* @__PURE__ */ new Map(), this.createResources(), (_a2 = this.onNeedsRender) == null ? void 0 : _a2.call(this);
          } catch (v) {
            this.fail(`could not start again after the context came back: ${v instanceof Error ? v.message : String(v)}`);
          }
        }
      });
    }
    cursorUnit() {
      return Go(this.overlays, this);
    }
    animating() {
      return uc(this.overlays);
    }
    render() {
      const e = this.gl;
      if (!e || !this.canvas || !this.tileProgram || !this.mapTexture || !this.mopTexture) throw new Error("WebGLTileRenderer is not initialized.");
      if (this.lost || this.destroyed || this.failure !== null || e.isContextLost()) return;
      const n = this.tileLayersGl[this.tileLayer] ?? this.tileLayersGl.find((g) => g !== null);
      if (!n) throw new Error("WebGLTileRenderer requires at least one tile texture.");
      this.syncViewportScreenScale(false);
      const r = this.canvas.width, s = this.canvas.height;
      e.viewport(0, 0, r, s), e.disable(e.BLEND), e.clearColor(0, 0, 0, 1), e.clear(e.COLOR_BUFFER_BIT), this.uploadMap(this.mapTexture, this.mapData), this.uploadMap(this.mopTexture, this.mopData);
      const o = this.tileProgram;
      e.useProgram(o.program);
      const l = n.layer.sampling === "linear";
      e.activeTexture(e.TEXTURE0), e.bindTexture(e.TEXTURE_2D, this.mapTexture), e.activeTexture(e.TEXTURE1), e.bindTexture(e.TEXTURE_2D, this.mopTexture), e.activeTexture(e.TEXTURE2), e.bindTexture(e.TEXTURE_2D, n.texture), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, l ? e.LINEAR : e.NEAREST), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MAG_FILTER, l ? e.LINEAR : e.NEAREST), e.uniform1i(o.uniforms.u_mapTexture, 0), e.uniform1i(o.uniforms.u_mopTexture, 1), e.uniform1i(o.uniforms.u_tiles, 2);
      const u = n.layer, f = n.info;
      e.uniform4f(o.uniforms.u_screen, r, s, this.panX, this.panY), e.uniform4f(o.uniforms.u_map, this.mapWidth, this.mapHeight, this.tileWidth, this.tileHeight), e.uniform4f(o.uniforms.u_atlas, u.tileWidth, u.tileHeight, u.strideX, u.strideY), e.uniform4f(o.uniforms.u_sets, f.tilesPerRow, f.tilesPerSet, f.rowsPerSet, f.setsPerTexture), e.uniform4f(o.uniforms.u_atlasRect, u.atlasX, u.atlasY, u.atlasWidth ?? n.width - u.atlasX, u.atlasHeight ?? n.height - u.atlasY), e.uniform4f(o.uniforms.u_policy, f.tileCount, u.wrap === "repeat" ? 1 : 0, u.opacity, 0), this.ditherFrame = (this.ditherFrame + 1) % 65536, e.uniform4f(o.uniforms.u_params, 4 * this.zoom, this.tileRotate, this.dither ? 1 : 0, this.ditherFrame), e.bindVertexArray(this.vao), e.drawArrays(e.TRIANGLES, 0, 6), e.enable(e.BLEND), e.blendFunc(e.ONE, e.ONE_MINUS_SRC_ALPHA);
      const h = this.overlays;
      this.drawQuads([
        ...h.show.sprites ? h.sprites : [],
        ...h.extra.flatMap((g) => g.quads)
      ], r, s);
      const v = performance.now() / 1e3;
      if (this.drawFrames(dc(h, this, v), r, s, v), this.drawQuads(fc(h, this), r, s), e.bindVertexArray(null), ++this.framesSinceErrorCheck >= 120) {
        this.framesSinceErrorCheck = 0;
        for (let g = e.getError(), y = 0; g !== e.NO_ERROR && y < 8 && g !== e.CONTEXT_LOST_WEBGL; g = e.getError(), y++) this.errors.report(`WebGL error 0x${g.toString(16)} while drawing`);
      }
    }
    createResources() {
      const e = this.gl;
      e.pixelStorei(e.UNPACK_ALIGNMENT, 1), e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false), e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL, false), e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL, e.NONE), this.tileProgram = Na(e, vv, gv), this.quadProgram = Na(e, yv, bv), this.frameProgram = Na(e, wv, _v), this.vao = e.createVertexArray(), [this.quadVao, this.quadBuffer] = yu(e, Js / 4), [this.frameVao, this.frameBuffer] = yu(e, Xi / 4), this.mapTexture = this.createMapTexture(), this.mopTexture = this.createMapTexture(), this.tileLayersGl = this.tileLayers.map((n, r) => {
        const s = this.tileImages[r];
        return s ? {
          layer: n,
          texture: Da(e, s),
          width: s.width,
          height: s.height,
          info: Sv(n, s.width, s.height)
        } : null;
      }), this.sheets.set(Fa, {
        texture: Da(e, new Uint8Array([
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
      const s = this.gl, o = this.quadProgram, l = new Float32Array(e.length * Js), u = [];
      let f = 0;
      for (const h of e) {
        const v = h.sheetUrl ?? Fa, g = this.sheet(v);
        if (typeof g == "string") continue;
        const y = v !== Fa;
        let k = y ? h.srcX ?? 0 : 0, A = y ? h.srcY ?? 0 : 0, m = y ? h.srcW ?? g.width : 1, E = y ? h.srcH ?? g.height : 1;
        h.flipX && ([k, m] = [
          k + m,
          -m
        ]), h.flipY && ([A, E] = [
          A + E,
          -E
        ]);
        const R = h.color ?? kv, S = f * Js;
        l.set([
          h.x,
          h.y,
          h.w,
          h.h,
          k,
          A,
          m,
          E
        ], S), l.set(R, S + 8), l.set(h.color2 ?? R, S + 12), l.set([
          h.dash ?? 0,
          h.axis === "y" ? 1 : 0,
          h.origin ?? 0,
          h.offset ?? 0
        ], S + 16), l.set([
          h.opacity ?? 1,
          h.rotation ?? 0,
          h.pivotX ?? h.x + h.w / 2,
          h.pivotY ?? h.y + h.h / 2
        ], S + 20);
        const O = u[u.length - 1];
        O && O.texture === g.texture ? O.count++ : u.push({
          texture: g.texture,
          first: f,
          count: 1
        }), f++;
      }
      if (f) {
        s.useProgram(o.program), s.uniform4f(o.uniforms.u_size, n, r, 0, 0), s.uniform1i(o.uniforms.u_sheet, 0), s.bindVertexArray(this.quadVao), s.bindBuffer(s.ARRAY_BUFFER, this.quadBuffer), s.bufferData(s.ARRAY_BUFFER, l.subarray(0, f * Js), s.STREAM_DRAW), s.activeTexture(s.TEXTURE0);
        for (const h of u) s.bindTexture(s.TEXTURE_2D, h.texture), bu(s, Js / 4, h.first), s.drawArraysInstanced(s.TRIANGLES, 0, 6, h.count);
      }
    }
    drawFrames(e, n, r, s) {
      if (!e.length) return;
      const o = this.gl, l = this.frameProgram, u = new Float32Array(e.length * Xi);
      e.forEach((f, h) => {
        const v = h * Xi;
        u.set([
          f.l,
          f.t,
          f.r,
          f.b,
          f.inner,
          f.code,
          f.outer,
          f.dash
        ], v), u.set(f.innerTL, v + 8), u.set(f.innerBR, v + 12), u.set(f.code1, v + 16), u.set(f.code2, v + 20), u.set(f.outerTL, v + 24), u.set(f.outerBR, v + 28), u.set([
          f.march ?? 0,
          0,
          0,
          0
        ], v + 32);
      }), o.useProgram(l.program), o.uniform4f(l.uniforms.u_size, n, r, s, 0), o.bindVertexArray(this.frameVao), o.bindBuffer(o.ARRAY_BUFFER, this.frameBuffer), o.bufferData(o.ARRAY_BUFFER, u, o.STREAM_DRAW), bu(o, Xi / 4, 0), o.drawArraysInstanced(o.TRIANGLES, 0, 6, e.length);
    }
    sheet(e) {
      const n = this.sheets.get(e);
      return n || (this.sheets.set(e, "loading"), lc(e).then(({ width: r, height: s, data: o }) => {
        var _a2;
        !this.gl || this.gl.isContextLost() || (this.sheets.set(e, {
          texture: Da(this.gl, new Uint8Array(o.buffer, o.byteOffset, o.byteLength), r, s),
          width: r,
          height: s
        }), (_a2 = this.onNeedsRender) == null ? void 0 : _a2.call(this));
      }).catch((r) => {
        ac("WebGLTileRenderer", e, r), this.sheets.set(e, "failed");
      }), "loading");
    }
  }
  function gu(t, e, n) {
    const r = t.createShader(e);
    if (t.shaderSource(r, n), t.compileShader(r), !t.getShaderParameter(r, t.COMPILE_STATUS) && !t.isContextLost()) throw new Error(`WebGLTileRenderer: shader: ${t.getShaderInfoLog(r)}`);
    return r;
  }
  function Na(t, e, n) {
    const r = t.createProgram();
    if (t.attachShader(r, gu(t, t.VERTEX_SHADER, e)), t.attachShader(r, gu(t, t.FRAGMENT_SHADER, n)), t.linkProgram(r), !t.getProgramParameter(r, t.LINK_STATUS) && !t.isContextLost()) throw new Error(`WebGLTileRenderer: program: ${t.getProgramInfoLog(r)}`);
    const s = {}, o = t.getProgramParameter(r, t.ACTIVE_UNIFORMS);
    for (let l = 0; l < o; l++) {
      const u = t.getActiveUniform(r, l).name;
      s[u] = t.getUniformLocation(r, u);
    }
    return {
      program: r,
      uniforms: s
    };
  }
  function yu(t, e) {
    const n = t.createVertexArray(), r = t.createBuffer();
    t.bindVertexArray(n), t.bindBuffer(t.ARRAY_BUFFER, r);
    for (let s = 0; s < e; s++) t.enableVertexAttribArray(s), t.vertexAttribPointer(s, 4, t.FLOAT, false, e * 16, s * 16), t.vertexAttribDivisor(s, 1);
    return t.bindVertexArray(null), [
      n,
      r
    ];
  }
  function bu(t, e, n) {
    const r = e * 16;
    for (let s = 0; s < e; s++) t.vertexAttribPointer(s, 4, t.FLOAT, false, r, n * r + s * 16);
  }
  function Da(t, e, n, r) {
    const s = t.createTexture();
    return t.bindTexture(t.TEXTURE_2D, s), e instanceof Uint8Array ? t.texImage2D(t.TEXTURE_2D, 0, t.RGBA8, n, r, 0, t.RGBA, t.UNSIGNED_BYTE, e) : t.texImage2D(t.TEXTURE_2D, 0, t.RGBA8, t.RGBA, t.UNSIGNED_BYTE, e), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MIN_FILTER, t.NEAREST), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MAG_FILTER, t.NEAREST), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_S, t.CLAMP_TO_EDGE), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_T, t.CLAMP_TO_EDGE), s;
  }
  async function Tv(t) {
    const e = await new Promise((n, r) => {
      const s = new Image();
      s.crossOrigin = "anonymous", s.onload = () => n(s), s.onerror = () => r(new Error(`Failed to load tile texture: ${t}`)), s.src = t;
    });
    return createImageBitmap(e, {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none"
    });
  }
  const Wd = 9, Ba = Wd * 4, Ev = `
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
  class Av {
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
        code: Ev
      });
      this.pipeline = e.createRenderPipeline({
        layout: "auto",
        vertex: {
          module: r,
          entryPoint: "vs",
          buffers: [
            {
              arrayStride: Ba * 4,
              stepMode: "instance",
              attributes: Array.from({
                length: Wd
              }, (s, o) => ({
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
    encode(e, n, r, s, o) {
      var _a2;
      if (!o.length) return;
      this.device.queue.writeBuffer(this.frameBuffer, 0, new Float32Array([
        n,
        r,
        s,
        0
      ]));
      const l = new Float32Array(o.length * Ba);
      o.forEach((f, h) => {
        const v = h * Ba;
        l.set([
          f.l,
          f.t,
          f.r,
          f.b,
          f.inner,
          f.code,
          f.outer,
          f.dash
        ], v), l.set(f.innerTL, v + 8), l.set(f.innerBR, v + 12), l.set(f.code1, v + 16), l.set(f.code2, v + 20), l.set(f.outerTL, v + 24), l.set(f.outerBR, v + 28), l.set([
          f.march ?? 0,
          0,
          0,
          0
        ], v + 32);
      });
      const u = l.byteLength;
      (!this.buffer || this.buffer.size < u) && ((_a2 = this.buffer) == null ? void 0 : _a2.destroy(), this.buffer = this.device.createBuffer({
        size: Math.max(1024, 2 ** Math.ceil(Math.log2(u))),
        usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
      })), this.device.queue.writeBuffer(this.buffer, 0, l), e.setPipeline(this.pipeline), e.setBindGroup(0, this.bindGroup), e.setVertexBuffer(0, this.buffer), e.draw(6, o.length);
    }
  }
  function Mv(t, e, n) {
    const r = t.atlasWidth ?? e - t.atlasX, s = t.atlasHeight ?? n - t.atlasY, o = Math.max(1, Math.floor(r / t.strideX)), l = Math.max(1, Math.floor(s / t.strideY)), u = o * l, f = t.tileCount ?? u, h = t.tilesPerSet ?? f, v = t.rowsPerSet ?? Math.max(1, Math.ceil(h / o)), g = Math.max(1, Math.floor(s / (v * t.strideY)));
    return {
      tilesPerRow: o,
      tilesPerSet: h,
      rowsPerSet: v,
      setsPerTexture: g,
      tileCount: f
    };
  }
  class Tl extends ic {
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
      __publicField(this, "overlays", cc());
      __publicField(this, "onNeedsRender", null);
      __publicField(this, "failure", null);
      __publicField(this, "onFailure", null);
      __publicField(this, "errors", new oc("[WebGPUTileRenderer]"));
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
    async initialize(e, n, r, s, o, l, u, f, h) {
      await super.initialize(e, n, r, s, o, l, u, f, h), this.zoom = 1;
      const v = navigator.gpu;
      if (!v) throw new Error("WebGPU is not available in this browser.");
      const g = await v.requestAdapter();
      if (!g) throw new Error("WebGPU adapter unavailable.");
      this.device = await g.requestDevice();
      const y = this.device;
      y.addEventListener("uncapturederror", (E) => {
        var _a2;
        const R = E.error, S = `${((_a2 = R.constructor) == null ? void 0 : _a2.name) ?? "GPUError"}: ${R.message || "(no message)"}`;
        this.errors.report(S), this.fail(S);
      }), y.lost.then((E) => {
        this.destroyed || (console.error(`[WebGPUTileRenderer] device lost (${E.reason}): ${E.message}`), this.fail(`device lost (${E.reason}): ${E.message}`));
      }), y.pushErrorScope("out-of-memory"), y.pushErrorScope("validation"), this.presentationFormat = v.getPreferredCanvasFormat(), this.context = n, this.context.configure({
        device: this.device,
        format: this.presentationFormat,
        alphaMode: "opaque"
      }), this.uniformBuffer = this.device.createBuffer({
        size: 7 * 16,
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }), this.mapTexture = this.createUint16Texture(this.mapHeight, this.mapWidth), this.mopTexture = this.createUint16Texture(this.mapHeight, this.mapWidth), this.pipeline = this.createPipeline(), this.overlayGpu = new ov(this.device, this.presentationFormat), this.frameGpu = new Av(this.device, this.presentationFormat), this.overlayGpu.onSheetLoaded = () => {
        var _a2;
        return (_a2 = this.onNeedsRender) == null ? void 0 : _a2.call(this);
      }, this.tileLayersGpu = await Promise.all(this.tileLayers.map((E) => E.url ? this.loadTileLayer(E) : null));
      const k = await y.popErrorScope(), A = await y.popErrorScope(), m = k ?? A;
      if (m) throw this.destroy(), new Error(`WebGPU refused the renderer while starting: ${m.message}`);
    }
    render() {
      var _a2, _b2, _c2;
      if (!this.canvas || !this.context || !this.device || !this.pipeline || !this.uniformBuffer || !this.mapTexture || !this.mopTexture) throw new Error("WebGPUTileRenderer is not initialized.");
      if (this.failure !== null || this.destroyed) return;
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
      }), s = this.device.createCommandEncoder(), o = s.beginRenderPass({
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
      const l = this.overlays, u = this.canvas.width, f = this.canvas.height;
      (_a2 = this.overlayGpu) == null ? void 0 : _a2.encode(o, u, f, [
        {
          name: "sprites",
          quads: l.show.sprites ? l.sprites : []
        },
        ...l.extra
      ], 0);
      const h = performance.now() / 1e3;
      (_b2 = this.frameGpu) == null ? void 0 : _b2.encode(o, u, f, h, dc(l, this, h)), (_c2 = this.overlayGpu) == null ? void 0 : _c2.encode(o, u, f, [
        {
          name: "pointers",
          quads: fc(l, this)
        }
      ], 1), o.end(), this.device.queue.submit([
        s.finish()
      ]);
    }
    cursorUnit() {
      return Go(this.overlays, this);
    }
    animating() {
      return uc(this.overlays);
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
      const o = Pv(r * 2, 256), l = new Uint8Array(o * s), u = new Uint8Array(n.buffer, n.byteOffset, n.byteLength);
      for (let f = 0; f < s; f += 1) l.set(u.subarray(f * r * 2, (f + 1) * r * 2), f * o);
      this.device.queue.writeTexture({
        texture: e
      }, l, {
        bytesPerRow: o,
        rowsPerImage: s
      }, [
        r,
        s,
        1
      ]);
    }
    async loadTileLayer(e) {
      const n = await Cv(e.url), r = this.device.createTexture({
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
        info: Mv(e, n.width, n.height)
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
  function Pv(t, e) {
    return Math.ceil(t / e) * e;
  }
  async function Cv(t) {
    const e = await new Promise((n, r) => {
      const s = new Image();
      s.crossOrigin = "anonymous", s.onload = () => n(s), s.onerror = () => r(new Error(`Failed to load tile texture: ${t}`)), s.src = t;
    });
    return createImageBitmap(e);
  }
  const mo = [
    "webgpu",
    "webgl",
    "canvas"
  ];
  function zd(t, e = {}) {
    const n = e.prefer ?? mo;
    for (const r of n) {
      if (r === "webgpu" && typeof navigator < "u" && navigator.gpu) {
        const s = t.getContext("webgpu");
        if (s) return {
          backend: "webgpu",
          renderer: new Tl(),
          context: s,
          webglContext: null
        };
      }
      if (r === "webgl") {
        const s = t.getContext("webgl2", xv);
        if (s) return {
          backend: "webgl",
          renderer: new xl(),
          context: s,
          webglContext: s
        };
      }
      if (r === "canvas") {
        const s = t.getContext("2d");
        if (s) return {
          backend: "canvas",
          renderer: new $d(),
          context: s,
          webglContext: null
        };
      }
    }
    return null;
  }
  let Hd = J(It([])), Vd = J(It([]));
  function Rv(t) {
    C(Vd, t, true);
  }
  function Lv(t) {
    C(Hd, t, true);
  }
  function ki() {
    return [
      ...i(Vd),
      ...i(Hd)
    ].sort((t, e) => (t.zIndex ?? 0) - (e.zIndex ?? 0));
  }
  const Iv = [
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
  function Ov(t, e) {
    let n = e.year - t.year;
    n < 0 && (n = 1), n > 9 && (n = 9);
    let r = e.month - t.month + 12 * n;
    r > 11 && (r = 11), (r === 1 || r < 0) && (r = 0);
    const s = [];
    for (let l = 0, u = t.month; l < r; l++, u = (u + 1) % 12) s.push(u);
    const o = [];
    if (r && e.year !== t.year) for (let l = Math.max(t.year, e.year - 10); l < e.year; l++) o.push(l);
    return {
      months: s,
      years: o
    };
  }
  const Xo = {
    fullSpeedScreenPxPerSec: 2400,
    rampMs: 2e3,
    minFactor: 0.15,
    curve: "smoothstep"
  };
  function Fv(t, e) {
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
  function Nv(t, e = Xo) {
    if (e.rampMs <= 0) return 1;
    const n = Fv(t / e.rampMs, e.curve);
    return e.minFactor + (1 - e.minFactor) * n;
  }
  const Dv = {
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
  function Bv(t, e, n, r = Xo) {
    const s = Nv(e, r), o = r.fullSpeedScreenPxPerSec * s, [l, u] = Dv[t];
    return {
      screenDx: l * o * n,
      screenDy: u * o * n
    };
  }
  function Uv(t, e, n = Xo) {
    let r = 0, s = 0;
    for (const o of Object.keys(t)) {
      const l = t[o];
      if (l == null) continue;
      const u = Bv(o, l, e, n);
      r += u.screenDx, s += u.screenDy;
    }
    return {
      screenDx: r,
      screenDy: s
    };
  }
  function $v(t, e, n, r = 1, s = 1) {
    const o = t.worldTileToScreenRect(e, n, r, s);
    return {
      x: o.x,
      y: o.y,
      w: o.w,
      h: o.h
    };
  }
  const Wv = {
    edgePx: 64,
    maxVelocityPxPerSec: 1200,
    ramp: (t) => t * t
  };
  function Ki(t, e) {
    return t >= e.edgePx ? 0 : e.ramp(Math.min(1, Math.max(0, (e.edgePx - t) / e.edgePx)));
  }
  function zv(t, e, n, r, s = Wv) {
    const o = (Ki(n - t, s) - Ki(t, s)) * s.maxVelocityPxPerSec, l = (Ki(r - e, s) - Ki(e, s)) * s.maxVelocityPxPerSec;
    return {
      vx: o,
      vy: l
    };
  }
  let Ro = null, wu = false;
  function Hv() {
    const t = globalThis;
    return t.AudioContext ?? t.webkitAudioContext;
  }
  function jd() {
    const t = Hv();
    if (!t) return null;
    try {
      Ro ?? (Ro = new t());
    } catch (r) {
      return console.warn("[SamplePlayer] could not make an AudioContext:", r), null;
    }
    const e = Ro, n = e.state;
    if ((n === "suspended" || n === "interrupted") && e.resume().catch((r) => console.warn(`[SamplePlayer] could not resume audio (${n}):`, r)), !wu) try {
      const r = e.createBufferSource();
      r.buffer = e.createBuffer(1, 1, 22050), r.connect(e.destination), r.start(0), wu = true;
    } catch (r) {
      console.warn("[SamplePlayer] could not start the silent unlocking sound:", r);
    }
    return e;
  }
  const _u = [
    "pointerdown",
    "pointerup",
    "mousedown",
    "mouseup",
    "click",
    "touchend",
    "keydown"
  ];
  function Vv(t = globalThis) {
    const e = () => {
      (Ro == null ? void 0 : Ro.state) !== "running" && jd();
    };
    for (const n of _u) t.addEventListener(n, e, {
      capture: true
    });
    return () => {
      for (const n of _u) t.removeEventListener(n, e, {
        capture: true
      });
    };
  }
  class qd {
    constructor(e) {
      this.urlOf = e, this.buffers = /* @__PURE__ */ new Map(), this.volume = 1, this.enabled = true, this.cutSource = null, this.cutAsked = 0, this.sounding = /* @__PURE__ */ new Set(), this.hushes = 0;
    }
    get context() {
      return Ro;
    }
    unlock() {
      jd();
    }
    buffer(e) {
      let n = this.buffers.get(e);
      if (!n) {
        const r = this.context, s = this.urlOf(e);
        n = fetch(s).then((o) => o.ok ? o.arrayBuffer() : Promise.reject(new Error(`HTTP ${o.status}`))).then((o) => new Promise((l, u) => {
          const f = r.decodeAudioData(o, l, u);
          f && typeof f.then == "function" && f.then(l, u);
        })).catch((o) => (console.warn(`[SamplePlayer] sample "${e}" (${s}) did not load or decode; it will be silent:`, o), null)), this.buffers.set(e, n);
      }
      return n;
    }
    play(e, n = {}) {
      if (!this.enabled || !this.context) return Promise.resolve(false);
      const r = this.context, s = r.state;
      if (s === "closed") return Promise.resolve(false);
      if (s !== "running") return r.resume().then(() => r.state === "running" ? this.play(e, n) : false, () => false);
      const o = n.cut ? ++this.cutAsked : 0, l = this.hushes;
      return n.cut && this.stopCut(), this.buffer(e).then((u) => {
        if (!u || n.cut && o !== this.cutAsked || l !== this.hushes) return false;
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
  const El = "cabinet-voice", ku = [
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
  ], Su = [
    ...ku.map((t) => new RegExp(`^${t} \\((Premium|Enhanced)\\)`)),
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
    ...ku.map((t) => new RegExp(`^${t}\\b`)),
    /^Microsoft (Zira|Hazel|Susan)\b/
  ], jv = /^(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Deranged|Good News|Hysterical|Jester|Junior|Organ|Pipe Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Ralph|Fred|Grandma|Grandpa|Eddy|Flo|Reed|Rocko|Sandy|Shelley)\b/, xu = (t) => {
    const e = Su.findIndex((r) => r.test(t.name)), n = e < 0 ? Su.length + (jv.test(t.name) ? 1 : 0) : e;
    return (t.localService === false ? 1e3 : 0) + n;
  }, Tu = [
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
  ], Al = "cabinet-voice-you", os = {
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
  }, Pt = It({
    name: "",
    you: "",
    voices: [],
    volume: os.volume.normal,
    rate: os.rate.normal,
    pitch: os.pitch.normal
  });
  let Eu = false;
  function Au() {
    var _a2;
    const t = ((_a2 = globalThis.speechSynthesis) == null ? void 0 : _a2.getVoices()) ?? [];
    Pt.voices = t.filter((e) => /^en\b/i.test(e.lang)).sort((e, n) => xu(e) - xu(n) || e.name.localeCompare(n.name));
  }
  function Vr() {
    if (!(Eu || typeof window > "u" || !globalThis.speechSynthesis)) {
      Eu = true, Pt.name = localStorage.getItem(El) ?? "", Pt.you = localStorage.getItem(Al) ?? "";
      for (const [t, e] of Object.entries(os)) {
        const n = Number(localStorage.getItem(e.key) ?? NaN);
        Pt[t] = Number.isFinite(n) ? Math.min(e.max, Math.max(e.min, n)) : e.normal;
      }
      Au(), speechSynthesis.addEventListener("voiceschanged", Au);
    }
  }
  function Mu(t, e) {
    const n = os[t];
    Pt[t] = Math.min(n.max, Math.max(n.min, e)), Pt[t] === n.normal ? localStorage.removeItem(n.key) : localStorage.setItem(n.key, String(Pt[t]));
  }
  function qv() {
    return Vr(), {
      volume: Pt.volume,
      rate: Pt.rate,
      pitch: Pt.pitch
    };
  }
  function Yv(t) {
    Pt.name = t, t ? localStorage.setItem(El, t) : localStorage.removeItem(El);
  }
  function Ml() {
    return Vr(), Pt.voices.find((t) => t.name === Pt.name) ?? Pt.voices[0] ?? null;
  }
  function Pu() {
    return Vr(), Pt.voices.find((t) => t.localService !== false) ?? null;
  }
  const Gv = () => {
    var _a2;
    return ((_a2 = Pt.voices[0]) == null ? void 0 : _a2.name) ?? "";
  }, Xv = () => {
    var _a2;
    return ((_a2 = Yd()) == null ? void 0 : _a2.name) ?? "";
  };
  function Kv(t) {
    Pt.you = t, t ? localStorage.setItem(Al, t) : localStorage.removeItem(Al);
  }
  function Yd() {
    var _a2;
    Vr();
    const t = (_a2 = Ml()) == null ? void 0 : _a2.name, e = Pt.voices.filter((r) => r.name !== t), n = (r) => {
      const s = Tu.findIndex((o) => o.test(r.name));
      return s < 0 ? Tu.length : s;
    };
    return [
      ...e
    ].sort((r, s) => n(r) - n(s))[0] ?? Ml();
  }
  function Jv() {
    return Vr(), Pt.voices.find((t) => t.name === Pt.you) ?? Yd();
  }
  function Si(t, e = Ml()) {
    const n = new SpeechSynthesisUtterance(t);
    return e && (n.voice = e, n.lang = e.lang), Object.assign(n, qv()), n;
  }
  const Qv = (t) => Si(t, Jv()), hc = [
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
  ], pc = hc.flatMap((t) => t.tools), Ci = Object.fromEntries(pc.map((t) => [
    t.id,
    t
  ])), Zv = Object.fromEntries(pc.filter((t) => t.shortcut && !t.disabled).map((t) => [
    t.shortcut.toLowerCase(),
    t.id
  ]));
  function mc(t) {
    return "$" + t.cost.toLocaleString("en-US");
  }
  function Gd(t) {
    return `${t.label} ${mc(t)}`;
  }
  function eg(t, e) {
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
  const Xd = {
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
  }, tg = {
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
  function ng(t, e, n, r) {
    const s = tg[t];
    if (!s) return false;
    const o = Lo(e, n, t);
    for (let l = o.y; l < o.y + o.h; l++) for (let u = o.x; u < o.x + o.w; u++) {
      const f = r(u, l);
      if (f !== null && f >= s[0] && f <= s[1]) return true;
    }
    return false;
  }
  const rg = (t) => Xd[t] ?? 1;
  function Lo(t, e, n) {
    const r = Xd[n];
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
  function sg(t, e, n = false) {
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
  function ig(t, e, n, r, s = false) {
    const o = typeof e == "number" ? e : e.value, l = t.ToolResult;
    if (s && o !== l.TOOLRESULT_NO_MONEY.value) return null;
    if (o === l.TOOLRESULT_NO_MONEY.value) return "Not enough money";
    if (o === l.TOOLRESULT_NEED_BULLDOZE.value) return "Bulldoze first";
    if (o !== l.TOOLRESULT_FAILED.value || n === "query") return null;
    if (n === "bulldoze") {
      const u = t.Tiles;
      return r === void 0 || r === u.DIRT.value ? null : r >= u.WATER_LOW.value && r <= u.WATER_HIGH.value ? "Can't bulldoze water" : null;
    }
    return "Can't build here";
  }
  const Kd = "micropolis-sound";
  function og() {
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
      const e = JSON.parse(((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Kd)) ?? "{}");
      return typeof e.speakPies == "boolean" && e.speech === void 0 && (e.speech = e.speakPies), delete e.speakPies, {
        ...t,
        ...e
      };
    } catch {
      return t;
    }
  }
  const Vt = It(og()), tr = new qd((t) => jn(`/sounds/${t}.mp3`)), xi = new qd((t) => jn(`/sounds/${t}.mp3`)), ag = {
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
  }, lg = {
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
  function cg(t) {
    return lg[t] ?? null;
  }
  const vc = (t) => `tools.${t}.label`;
  function ug(t) {
    return typeof t.action == "string" && t.action in Ci ? vc(t.action) : t.submenu && t.label ? `pies.${t.label.toLowerCase()}.label` : null;
  }
  const mr = It({
    last: ""
  });
  function dg() {
    if (!Vt.speech) {
      mr.last = "Speech is off";
      return;
    }
    if (Vt.speechSource === "synth" && !globalThis.speechSynthesis) {
      mr.last = "This browser has no speech synthesizer";
      return;
    }
    mr.last = "Trying\u2026", Er = {
      token: "",
      at: 0,
      heard: false
    }, gc(vc("road"), "Road"), setTimeout(() => {
      mr.last === "Trying\u2026" && (mr.last = "Nothing started in two seconds: the synthesizer may be stuck. Reloading the page usually frees it.");
    }, 2e3);
  }
  let Er = {
    token: "",
    at: 0,
    heard: false
  };
  const fg = 2e3;
  function gc(t, e, n = 1) {
    if (!Vt.speech || !e) return;
    xi.stopCut();
    const r = {
      token: t ?? e,
      at: performance.now(),
      heard: false
    };
    Er = r;
    const s = Vt.speechSource === "custom" && t ? cg(t) : null;
    if (!s) return Pl(e, n, r);
    Jd(), xi.play(s, {
      cut: true,
      volume: Pt.volume * n
    }).then((o) => {
      Er === r && (o ? (r.heard = true, mr.last = `Recording said "${e}"`) : Pl(e, n, r));
    });
  }
  function Jd() {
    const t = globalThis.speechSynthesis;
    return !t || !(t.speaking || t.pending) ? false : (t.cancel(), true);
  }
  function Pl(t, e, n) {
    const r = globalThis.speechSynthesis;
    if (!r) return;
    const s = (o = false) => {
      if (Er !== n) return;
      const l = o ? Si(t, Pu() ?? void 0) : Si(t);
      l.onend = () => {
      }, l.volume *= e, l.onstart = () => {
        n.heard = true, mr.last = `Synthesizer said "${t}"${l.voice ? ` (${l.voice.name})` : ""}`;
      }, l.onerror = (u) => {
        u.error !== "interrupted" && u.error !== "canceled" && (mr.last = `Synthesizer could not say "${t}": ${u.error}`);
      }, r.paused && r.resume(), r.speak(l), !o && l.voice && l.voice.localService === false && Pu() && setTimeout(() => {
        Er !== n || n.heard || (r.cancel(), setTimeout(() => s(true), 30));
      }, 1e3);
    };
    Jd() ? setTimeout(() => s(), 30) : s();
  }
  function Qd() {
    var _a2;
    tr.enabled = Vt.effects, tr.volume = Vt.volume, xi.enabled = Vt.speech;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem(Kd, JSON.stringify(Vt));
    } catch {
    }
  }
  function Gr(t) {
    var _a2;
    Object.assign(Vt, t), Qd(), (t.speech === false || t.speechSource) && ((_a2 = globalThis.speechSynthesis) == null ? void 0 : _a2.cancel(), xi.stopCut());
  }
  function hg() {
    Qd(), Vr();
    const t = Vv();
    return se.registerSound((e, n) => {
      tr.play(n.replace("-", ""));
    }), () => {
      t(), se.registerSound(null);
    };
  }
  function pg(t) {
    const e = ag[t];
    e && tr.play(e[0], {
      speed: e[1] / 100
    });
  }
  function mg(t) {
    var _a2;
    const e = vc(t);
    Er.token === e && Er.heard && performance.now() - Er.at < fg || gc(e, ((_a2 = Ci[t]) == null ? void 0 : _a2.label) ?? t);
  }
  const Cu = 0.6, vg = 1.8;
  function Zd() {
    if (!Vt.sorry) {
      tr.play("bop", {
        volume: 0.5,
        speed: 0.6
      });
      return;
    }
    const t = Cu * (vg / Cu) ** Math.random();
    tr.play("Sorry", {
      speed: t
    });
  }
  function Io(t) {
    if (!t) return;
    if (!Vt.speech) {
      tr.play("woosh", {
        volume: 0.4
      });
      return;
    }
    const e = t.label ?? "";
    gc(ug(t), t.submenu && e ? `${e}?` : e, t.disabled ? Vt.disabledVolume : 1);
  }
  function gg() {
    const t = {
      token: "thanks",
      at: performance.now(),
      heard: false
    };
    Er = t, xi.stopCut(), Pl("Thank you!", 1, t);
  }
  function yg() {
    tr.play("bop", {
      volume: 0.8,
      speed: 0.7
    });
  }
  function Oo() {
    tr.play("bop", {
      volume: 0.6
    });
  }
  function Fo() {
    tr.play("oop", {
      volume: 0.8
    });
  }
  function bg(t) {
    t <= 0.02 || tr.play("ExplosionLow", {
      volume: Math.min(1, t),
      speed: 0.55 + 0.25 * t
    });
  }
  function wg() {
    tr.stopAll();
  }
  function _g(t, e, n = 1) {
    const [r, s] = t, [o, l] = e, u = o - r, f = l - s;
    if (u === 0 && f === 0) return [];
    const h = [];
    if (n <= 1) {
      let g = r, y = s;
      const k = Math.sign(u), A = Math.sign(f), m = Math.abs(u), E = Math.abs(f);
      let R = 0, S = 0;
      for (; R < m || S < E; ) S >= E || R < m && (R + 0.5) / m < (S + 0.5) / E ? (g += k, R++) : (y += A, S++), h.push([
        g,
        y
      ]);
      return h;
    }
    const v = Math.ceil(Math.max(Math.abs(u), Math.abs(f)) / n);
    for (let g = 1; g <= v; g++) {
      const y = g / v, k = [
        Math.round(r + u * y),
        Math.round(s + f * y)
      ], A = h[h.length - 1];
      (!A || A[0] !== k[0] || A[1] !== k[1]) && h.push(k);
    }
    return h;
  }
  const Ji = {
    webgpu: "WebGPU",
    webgl: "WebGL 2",
    canvas: "Canvas 2D"
  }, Ru = {
    webgpu: "webgpu",
    webgl: "webgl",
    canvas: "canvas2d"
  };
  class kg {
    constructor() {
      __privateAdd(this, _e, J(null));
      __privateAdd(this, _t2, J(false));
    }
    get backend() {
      return i(__privateGet(this, _e));
    }
    set backend(e) {
      C(__privateGet(this, _e), e, true);
    }
    get forced() {
      return i(__privateGet(this, _t2));
    }
    set forced(e) {
      C(__privateGet(this, _t2), e, true);
    }
  }
  _e = new WeakMap();
  _t2 = new WeakMap();
  const fi = new kg(), yc = "smoke-puff", Sg = 1, xg = "airplane", Tg = 3, Eg = "x11-sprite-plane.png", Ag = 48, Mg = 48, Pg = {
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
  }, Cg = [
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
  ], Rg = {
    schema_version: Sg,
    id: xg,
    engineType: Tg,
    sheet: Eg,
    frameWidth: Ag,
    frameHeight: Mg,
    defaultMeasurements: Pg,
    frames: Cg
  }, Lg = 1, Ig = "helicopter", Og = 2, Fg = "x11-sprite-chopper.png", Ng = 32, Dg = 32, Bg = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: -8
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
  ], $g = {
    schema_version: Lg,
    id: Ig,
    engineType: Og,
    sheet: Fg,
    frameWidth: Ng,
    frameHeight: Dg,
    defaultMeasurements: Bg,
    frames: Ug
  }, Wg = 1, zg = "train", Hg = 1, Vg = "x11-sprite-train.png", jg = 32, qg = 32, Yg = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: -8
    }
  }, Gg = [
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
  ], Xg = {
    schema_version: Wg,
    id: zg,
    engineType: Hg,
    sheet: Vg,
    frameWidth: jg,
    frameHeight: qg,
    defaultMeasurements: Yg,
    frames: Gg
  }, Kg = 1, Jg = "ship", Qg = 4, Zg = "x11-sprite-ship.png", ey = 48, ty = 48, ny = {
    hotspot: {
      kind: "attachment",
      x: 48,
      y: 0
    }
  }, ry = [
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
  ], sy = {
    schema_version: Kg,
    id: Jg,
    engineType: Qg,
    sheet: Zg,
    frameWidth: ey,
    frameHeight: ty,
    defaultMeasurements: ny,
    frames: ry
  }, iy = 1, oy = "monster", ay = 5, ly = "x11-sprite-monster.png", cy = 48, uy = 48, dy = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 16
    }
  }, fy = [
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
  ], hy = {
    schema_version: iy,
    id: oy,
    engineType: ay,
    sheet: ly,
    frameWidth: cy,
    frameHeight: uy,
    defaultMeasurements: dy,
    frames: fy
  }, py = 1, my = "tornado", vy = 6, gy = "x11-sprite-tornado.png", yy = 48, by = 48, wy = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 36
    }
  }, _y = [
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
  ], ky = {
    schema_version: py,
    id: my,
    engineType: vy,
    sheet: gy,
    frameWidth: yy,
    frameHeight: by,
    defaultMeasurements: wy,
    frames: _y
  }, Sy = 1, xy = "explosion", Ty = 7, Ey = "x11-sprite-explode.png", Ay = 48, My = 48, Py = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 16
    }
  }, Cy = [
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
  ], Ry = {
    schema_version: Sy,
    id: xy,
    engineType: Ty,
    sheet: Ey,
    frameWidth: Ay,
    frameHeight: My,
    defaultMeasurements: Py,
    frames: Cy
  }, Ly = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAhAAAAAwCAYAAABAM0OWAAAOXElEQVR42u1d7XXjKhAd3tkmsg2kDEtlpAGnDKQynAZchlAZbiApg/cjHi3GfAgJoUGee05Odp3EBsTM3LnAAMBgMBgMBoORCMFDwGDkwzAMuus6aJpmek0pBUqN0DSnp9e7roO2bdkOGQwGw8TpdNI8CoxXgvZASqmHYXh6fRgGthEGg1El/tuaPDCJYLwSlFLO103lgXH8xAm/eDQYjBWZGGdY7FBiONoccSkNtgIxDEPVtsF2Hbd3rbU+nU5aSsljxWCkOtBXD5xSygdHwgTCP1eOGJBchKF24nD0Z5aLQGittZFHMYlgMFIczD1Y6mEYXtJ4pJST80BHwgTC7WiPHIyQMKACcTRixHM6njwwiWAwFmYor0ggTPKAZIqdh588HJlAYD+P1D97iYZJhNsHoO0ziWAwEh3M+fz9kgTCRR5eVYV5dfIAAHA+fx+yj0wi5pMIe6yO6gseOgmgD9OfA/RlK2x2CuPr6+9LOoyu6wDg3278rutAKQV93/NZfwDQGrTvpMKRHKmLNB5pGcOGUgq0pulo9VNsK4O+74VSCq7X94fTOV3XQS4SQSnAoe9DQ68dU38084fiBOJ8/qbv6Cf724Y8oOMoSR4oZwG/Wap+cDRKqUMXUjoqkW7bVthBEUDTPLZtmPhDkCtEIt7eLtC2bTYSYSoaEyvX+0c5+6gyhTbl7A+rJqxAPE7uyf7WSeku8tC2Lby9XYorD1SzgNPppE1VprQj3ws1EOkcc86c/5RIhB3E9ggKfd8LKeUqJQL3UQ3DoH19qD1gk48XrJqUAfU9EDoAbO9cJ2jvecC+79VnVw0CCuTBN9ZHlPT1r/lqKaU290BIKQ+1nupa36e2J4JS5c+7T5i9JwKPfvuqmFLbV+Fr41Hmdy1trn3cscgM6U2UZuCPEQmfM3SRB7gHDkpGTM2p2DURco4XBcOx9kA8zKc9A1jOsTE3CPqIxN7kkGKbkFT6SEQKaaC2Cdk8fXcEAmHHiBo2Ch9i7Gs5hZFioDaZoKY8UMwC7LaYioNZrU9Kqa26GasNnooDshWIvTPxNW0w3wPH2rQJF5HYmzCZ7aASbENKRCyxoXyXiq/ttZ7QoajyzCX2VY99DQpEKonwGTkV5YFqFhCqvmiSCBzbpe19eo4ElgpcCsQujtDyhUuCjusZ+dQ5ChU3fctmVHxRSIlI8UUl7HQtgdhzOXdNn+z+GAUSmfSwAhGf+D5joKg81JoFuArtpBIAqmuvVBSItZkrEpCaJN2QTVNqo0+JmIOt7HBpwA0lY3vM/bVF3Hx32uzRj7lEqMZll+oJhM/JziEPVJSHWD9qUoFSlAifs6UUICgtYaTOCV9Qo7z5FR3uVnaQU2FZokRsMY9s37bGjqnsPcE+remPa0mudFBO6Yfd5hpUkyfjNe/BSD3VQDVr2VJ5yO2QfBknxWdgr1GnOMlQxkNlPlHbA7FkrFzkgfImrZAdr7WxnOvLVpXaWSRiq0CcgyBSOykSIEX/Nv7e/50yj0rHs1QCUXLc/+QkDk3TAH59fv4AwG36+b0io1ZKwTiOJAsH9X0vmqZ5Omdtn3MH+K3zIKWEpmlAKaXX9AmrVeIEWFNYyXdGHJ/LOI6kxhzH9j6OU/vv4619dTSklN7z8JQqXX59/YXLZf84a46tayxD42wX/rKeEbkExtXPUP/X2NpaezLbdL2+A8Dj+Nq+Z4eia3oYhn/tbVtQw+BsR2yMS9ul+XlN0zh9q7r3zRecXW1GXwozl1m7rlsV88w23PsA5jOZ016llPbZ65r2/cllsMagTo7z42NwDjxlItG2rTCLtbjIw/X6PpGHXI6oRMDIQXa2IG0AoLu+h0brWSQiVExnKyertdZIdOzPM0mQ/frPz2eQ+Pj+3vyZEELknte2A2ma5sm5esmDENBJSbI8u+2HctpYaN6tsXv8rtQF2raHYRjA5X+2HG878BgBF9YGXHOeQcLepvWBd5zGDhOU3M8wJU4u7Qu2Hcc2JPwtTaqGYdBLxvvPmgFxEQfEbwW+W9DIqRKJtm0Fyj4h5WGLzN7HlHOQEqoqRN/3AqTUnScLM0lEzAFsmeW4GLwvG8fXbQXCtpdQNp/b0YUyRHveucjD9foOTQNkyYNPfZg7P4Zh0Jhhm76gRFvnKBHbZuvjkxL4e7/JvurZ0sD2O6Yn6LrnMS6phLRtC6fTaRWJwOfRNM2kVqMKYRI8+/+u111/syYeJBOIueuePgXC838NAFkyrS0Chk95ML9vmdmbbD8kIc6RESmqEEgi+r4HKaW+Xj+dJCIWVE2WvjV842y/7itl7fr7LWR21/iESIRNnE3y8PZ2ASHKEIfT6aSXBs3QHLg7Yq8PUx5p2EVc1841nz/0KREQWNJbn7j8C7aWX9sriZsC79Lga5J1s4z++/sVvr7+TraJ1y6cz9/T6ymv+X7ncnmD0+k0EcA1CgQ+i3EcRdM0WkoJSimQUj7MR58yju1A0uAgGNsuYaRumAopELHP2JtI+O62cJGHHJliQD4UPgcX2lATM/pUKTGHnJhCJKQEJ4mIBZRN1SwhHurLh4KwTaRdeyBmy+wZTWEcR6GUimbpPvJQQnVA4uBa0tkDWmttElMzO1dqXPx45syfmBqXl0A0ziW49/frNI/NgLsmsPrew/xuBjycuxlIifjt60X/Bt4L+vv7b1wAX//n62/3RPhmJMQ3uN1O8PFh/+zxd5S6TX3ItQfiHh8fSIAZJ1wbJo0Yln3eRN9QA+glF3OYnTQlmBSHLWa0rwR5QAfqIg+m011q2FqD7jr5JB8mj9mGQPmsFJG4b+x7yMJiROK+PLNp21KJ9OfnD1wubw/Z/9xnugWRNi81c81hx02pIAstWeDOdhyncRyBwkGP0HgtmW9IkkLzwNj34LSBvu+F1lrnmiOuJau2bQXu/VlDiubYbizor+mTY1/UtDE0pOiGNmqX8oNmsjhnLPB3TeVly7bGFQjLgNOk21v097zvqXXW7CsWFIQQIqQ8zMkcli4N+OTDHDIpFTlxmRIhdWxn+lzVJZ8Q8TspU5byUk9hbK3AuezNRR5wya7UfodxHIVNIpCExTLWOVnt3O92xn27dQ+b8SzCujrbdz0fHHOfDaCCqAF07kTLDLh2thtZQo2qWyVPkYSWNM12+trkShi3Dsg5xsxu767L1XohwKoDkVoyutQZc1eVPV+dh63OObvOYGPdhvP5W5/P3xoAnv699vuc38Hz7mabSqpBc8/I71VjIXbxkV0HwlWYZq9z5ZEiUdoY/+KwL+qa82XO09AX9mvOl92mHHMu5EdcS5Nzik3lmMe+mglzS8TXcGPo2udUW1Xlrf1KfAlj4fG1z88f+Pi4PWSHexxfmyNH+45qutZ9tzhC6JMPzZ8vYZ85pcTS2QOOM2YRPz+f8PFx8y5nlFi+iDlg16kkIQTo+/FUcwkD/79HhmAuY/iUB3PJrvSzX9OvOftkfIrKnFMYZrBesmwZ8h+h95NS6pgNrPGXJmlY+qxNm3X59BrmUMwvl1Yf1rZ5b7+4uBNA/DKtNRUmc1e6i5WRfbgyOVA5Dd9rTqZWE/OPVeujVOnUViRcCsTe7cU2hpQH+5puyqWr59pmrB+YYYdU0LWVKNcorqGqrRSqglK7CyNXjKipD3Ypa6gRpuRGmUC4yEOqMedYeoldZGNLiKHPqF1GDJXiDkm5FLNhLOm+11JFyjibxNkmDzU5UN89GDmJ0Jr3WmOTUsrJ/lOeTanbUUO2W2scq+1iqurJAwUFYo7BeMlDwuVYuS5yymngsQttKBtBjPzElAiK/aFyF0aMPPiUB8q3WZZSCLfKaJe0x/ZbthIXyka37n9tNwGn+qPa2lw1gdhLgXAZjG00pnxrG1lqW6ldJV2rjJh6pXoNSgRFArFEeahNxdr6Ns7FBMLiEEuDublkYauXoWe4NXmi5gtzJaI19WOy78Q6P6xARCayy7gMmRmy7qre8eHVdhvnHOWhViUCM3sqBGKt8lCTLB0ipHu2a4t5in4s9PxK2L5P/ayZQFSfzbMCsdyofI4Pg2lOo8p5pCqHg6ola0wJWLiHAJ8bdSWCkgIRUh7MIJRy5JoyifDZP4W5sYWPMFWXvdbuXfOm9jjGBKKwYdjZobn7fG8nYi5bbGFUFCZaTeuQc3bM26QhpHZRCxRUFIiQ8hDKaOeQCcrLGUfa0JcawPGZl7T7oxEICoryaxGI3/qR2qVA7PUQkETEjkoe0YlQNuS5xCFV8aIU3CgoEDHlYY79zCES1G2htuOoeey+rM+15xpHRMZiBcImEPvufoaXyURqWofMmSFSVCL2ViBSlYejkNPQHHsVArGH4khlHxijHP7b6o3x9jUKEAIElUupSsGqhkiyEpkQQuB9J+KOpdXq7ndnwPX6/lD/vus62JNE+K7zLkEect9t0bYtPiYxGRbRufVKsKtb7lV9UJjY4SJExoEIxF6O04f7PeoPRnbkpYxaIO5+J8d79X0v3t4u0LYtGRKxB5H2lEbPeiV3LUHCnlsULqfbOnGornQxg+EgEEWqn6UiVvWxdvA6JJ09EXvsgVi75+GIiJWnPoICcfS9XYwXUyButw+SHR7HURw5C3m4TOhF1WVUIjAj2zP7vFzein6e2Ufse07loUaIJ3X9WGjbVtR4WRWDEWTFFDZQhtrHT+n4SoRxZLd4MS37s7dWAVBdA4CpsNArKw8MBmNzcr6N48Tsx876mCUzSpMIzMZRnSm1Rox2YKogW342kiO8dhgAXlp5YDAYlakOrkIz9nlszv4ZpYHFkUofbyu532avPjIYDEZ28uC6rOoVijkxGBzUGQzG0ZFtE6WvzsLRj00xGCHgkgUfrWMwGEfDn1xvhOuu9q53pUZoGvX0+sNpAQbjBUgEg8FgMBgMBoPBYLw0/gcTjWyen08+0AAAAABJRU5ErkJggg==", Iy = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAAgCAYAAAD9qabkAAAHjklEQVR42u1d7XXzKgwWPVkiXcb2GO8C6RiYMZIF7hg4y6Rj6P5IlCgEgzBg0zack1O3tUGgr0cSJgoWNARA398VgIJ3+7MNEVCptwz8TuYCIH1y7nm339u01m++/7C2kyq/xLvze6TP5BqlNxJ5t7/ojCU6WH2wms/+dSSC2D7t1lrUWiP9/Ak0/wYUnqsfvH2U8Pwha1RSCYke+oTGpc8aRoAveinjoxSonwSpjTFqHHWzhqo1/ubIfkznUmT/I0f5tdYYE9JSSrjUGNUyAlwQ+KK7DMgRFmOMatmrDsOg+r5vHqVM0/SSn4it6xr8bVb2JQ/drCoCAEo81dahRGkkssYz5LlC6zvnndb0UETnWsYqZb4UnlCoElvPNfnbrOzHHrgtIHZddzcCt+viE9lacbcyZK7QcuWSKvlahiAXYtfM/fA8hdTzt5LzWkP2P1LgBi0iwb7z+T8AuIiEYQkcKV1JyA0H1sqJ8DWcpgmstff6ujQPwuPBmt4JAbAfhqqJ19zcT9/3MAyD0loH9ym0lPNaS/Z3KZ1M0/T0e9f9g/P5HLxnDe8zDIO60vNAIefzWdUQwlKMCPU1DINyDam1FvthgJxYsAT9XIioP86DuXu2in+n23peNykZ1QJ/c5tPzl0eVIEdWmvsug6pWWuRx1hd12EsXi0Jf2gsRHwKR2IhyRIksnVshwBorUVE3AyixuLsliA1yaakjxb4K33elXOeg1uS29ilEnazOAgAMI4jPIcEZ9X3/SqJIK01TtMEpBBXJHIBgM9VEUho0Ql6lkIfFuA+Z6WUcukwxkRDgqXeKfbcOI5gjCk2pvQZ37x5qJrrkamKMNdia14X9TzknfQhJAeitYghAPK45HXJ60usUCkE4NKBiDQ+AlyKIgDJve5YsYRoSt/uPXfPdmuHwwUlxqgmApIgk9Jr7s73cLjck30+emLJw9I8roV8Hgjgcvf+HIVn66BE8a67vp5DAFqQ2gbApcE1RAwaifpGhPviudcSmrkBcg1SbJ/EUnhK684NgWT9ayjj4XC508GNUc64KeEfd0Bzyh/qMybvvo/r9EobgdhzZASIlq7rxHro9p0cAnRdhwT9XbgLlUtOBG84DRye8U0pPjjqhUUKFADd+4BPoccPhwsej/sXCOxAwyR4npqMpbnS9TRNMI4jGmNUqfEkUHS/PwLAdfzjsYfTqX6CjMsBrUPpDUm3MfjvXjkjRfv+/oLT6VPFkBIleXP576OF66FUDlQK46lDsrBECP0MDZrK+ND97vjuwhhjVCgrOte3r4TZDwNM1opoJiMwjiMMw+DGaC/xYmxN5v5/OFxwvz8+Md+97vs+GJ9K+CHdDcqV0M1NpPYZ+z/FuqG5f319e5XR17fvb8/Kf+WhtfaJv6FGcsf75rmEmFLGSvHXqgaizyDExnD7/kixPNSpj8kPz2mqvolHMNOdNDdGWutFJRHezzAMivrg1y00Em4f4+majGDNxKcPZpJg1niPwVqLxhjFDY7PEMQ8ce1GoYh77dK7pNF+hpAB5HoSaztotM3BxeNx7xX8aZrgfD5HYU/IutLizSk7/Z088NzzD/rmvX8u/OXQv+97cEMiX6WgJPwPJcFC/8sJA0j4aa25R3ZDgZwwiCHZOw9preeaD3UgwIsjkhjG2BoRfUoppbVGmj/Rd70+ini6W8qkr69vOB6vg35/f8Ejjl4GJXNiIanySwQsxQNzhrqwlMeMJVGRE2ah61GoHNd1XVUDTeVg3/g1y8G+3A7RQGOXyIHQOs+FemR8JEYWEZDelBxHAwAa6XrpCUpcDqZpQu4QaE2kebDF2UiqBNTIhPqedSsPa5TAErKyIg+YQoe0IsNLQVCoFJoyNmWiqcX4sbQk5yuB8bZkXKk81OJx7rNuKdTdpBfrc5cDRUpkkaXjIyLy+PxmB5PgXg0kwiApOl4JS20ECnkAbvmvFn/9zVDrt08AuIAxn0+b0ZZ4/piM8+Sdj8fSZFupEDiEBE6nT0VVGNKXe9Iwh55QTX4OAZR+k8ln0WpY1NpzSe1T+GYmOHsgggigBPqYq7/TnoS6COAxv5Sk45K9AFvLTJbc3pBAEVrm3vbiSln6jTDajJM7iZ98nkDq24MEx3N3QkpCAM/r4Cg9w2Dp2L75SRxDzphbO4xc2ecbx3Id6Yui13oNlASIE7z1QQ1bGJKtvFPoHuLHc0x+eTIAISFbUxlLzXlLfpWQfb5dmCP3jyXE8PeuJ2tB8m56quenOjYvvUiPYXKPcypF1xbnCdQ6VzFn3Ne8xid03T8AAHjN06SP3+Kc18h5SWhLORSUaEG8liN5xSY7N8XheS3P71qrLZBIDWv8m9AHzz2UgOIteOSWjgRLkXtJ2FZMX30QvVTMz8cIGYAt2xbHk2+RB5EagVrnQm6V+/mNx88XPbPR9dS1lLRF5d8SifwV9NGSR27hWPDSektt8VZgvqOpZmtpD34oPltzLOmRW3RfLn2t7AeJzbnkUWRb8bd2o6Pms7/D8f09cG2jj1Zq27W/k+H9fZR5bfdegp/dWkQftTzxb/TIDcjP8oTC+6ug3+jjraA/u/0P+rggDXgUNLkAAAAASUVORK5CYII=", Oy = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKAAAAAgCAYAAACVf3P1AAACr0lEQVR42u1bUXKEIAxNOnsv4GTRkwEnoz8bG6nbKqgLbN5Mp2tbnUieL3nBAigUCoVCoXgDsOZk732Sx8451CVV3ALvfUopJQBIAJCMMctnXR3FLeRjAubIlVGheIVH6YkhBCajKOgIkNJwD1v+s5ZbDY7XOVfdYjWdFP4yxgyrgHmb0fr9ycok4255jb9q1G+apqHbDGstWGvBGLNSeWsttEZCjhfwt+gRUbMkfNReYGQSokhm4tbi+Z1J2EI5Xsgn4usFX0q+PxP7S/UlWlDCFfk2ckNEY5oQeaNbybnSBJTiiFqFEMBaC0QE1loIIWze6zuVsHfyVZsQY8yVJmRzxFODow25MSZ57xMRLfeaN/rvMiav4uBYiWj5PGwJvqoMczKXJxgrxUWcfyQhMUacpglYZVgBt1TnznL8n/JJFY8x4rAEvJp88zyf01g/z1+52YMkZPJxCX5XT/gX+TgmbhlaJ1+zCggAP+Q7ETHG0vOaUMKRlK8bF4yIi/LwXK7kGCvLeIwRpRG5Wwn3Kh/H2oufaHYO6L0H5xwQ0SrhkmBHjrmfrHHs8zwjAKTcFV/tjvcqn4ixG2DpguSLnZeA0oXna18x2jmrNBFRyokuS/RZa7FH+eTveiNfcQmW5DhbAZ1zKBPGSZbJ/i+2rb8/sy+a5xll8l/2hPXbdpvbayMoX7UC3DAHbB5754RQ9kLA5hy0tzlfty64B+xxx1vlc0/Z5W1Aub49u917XDDix5JQki/GCIhY7bx5Fppfq6c53yUElE/188XHZ9H4zBehpRKGEFYvMcQYiwbg+TrLfd1RyFftglfkg9XuxUf+c5J0x7Vkyftoec2RDEcxAXlBeMditXX2oQRkY5KrY80IRhJwRKeLNU/7qxEFKBR3uWAln0KhUCgUCoVCoTiCb0mdhBMUJkvTAAAAAElFTkSuQmCC", Fy = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAYAAAAAwCAYAAAAYeq1+AAANKElEQVR42u1d25Xbug6FvPKbAq4bSAPzL00Bp4BpYBpIAbIKSAPTQAo4Bcj6nwbSgG8BKQDnw6YMQSBFUnx5TKzlNY7lyHxsABsgSAFUqVKlSpUqVapUqVKlSpUqVapUqVKlyrPKBesY1PGrsl/w9qpSpRo+q++UYjyrEa9jsdP4f/bv+Nm/P6sTcOh3CMNRpUqVSn7t5BC7823bzv+g759h4tu2xc/+HT77d7ADwbHZNvq671T29Tjt3duXlGNRCcdO8kv1v7ixjOYA8NbZX90P+Hn+A+r9E0QBs+G/9TeA8imj/+jKuKf91PGlGIe9vzG3F9evvU48Jgng/fb5rUfFqdTuMH0xO4J84/Ut1o0pavYbwtJBc2xUtEP7+vP8Z2ffufKZlPGC5UcHodqXop+7fwOV4nN5GT6QqcgXm6NHjVKldlPy5d8vZQsUHm4YuJlKft90uhwlAlDsX0r5fI000ColMzN+Fe1Qx0c/i9eWZ00NlRe9mPC/TwdqOibNfErX/PSLZT/mz+TUcHpdjuIAGmIAqfEjjBgfGzCLCULK8iTGP01T4hC9dEMRMgceq6/+qZBmI/K114EQ6ZhUqY+SMedq0MONs6T7FBdLJ6BLc16ipYyCOwBkwKadfexU0BoU4zjiOI5Gzx+e/dsY/EdIBYVaD4jVV7/7YlByk2oeTamPkG3N5SS22ha3XSZb8Ld7g3EcYRxHtMd4ONJ3yGsIHiWkVe28t7fvewQAOJ/P8Ld703p5xQAwGcBTsOPgSskXSquUrY+W81UKMdnSiTjtQhYFcAL8t3uD8/kMyo4om+I3P359+FaQEShEAUxs6PqXGv+u625/3+D7+ffif70MHzQtkIHN6RaXUi0yWf3OIoX28/wHpmlClk3xvXdWkYjBLAQbgcYxuj62bYvTNK0WtvWL2jnmRxqrFBHjWm46j8oW0HFTxl/ZDwCA0+kEAIDDMDR2RI/rsu69sY3hU0DNPUWi/d7r62tTrhLr26WM/+l0UhNGnEA3OwFq/DGpAyjVUIrtQKlKhhrPK05y9tFNqSj+27adMaLXgbLxDnddRgBYkRxGdjLotI7UlIF7igeAa85fMv4rfqB1AsGdVNiJ8FOA4tkcMiew+kLXdaAU5GXN7gqNdNwZQ0BjYzT+VEFSKUNohVfVPgobbkpejk70fY8SydE7gSom+6GIMWX+1E6ez2e+eNw46pb1d6JFAH3fwzAM0LatpwKkZj7awZtL+qZpAuwBmuHuBNTkqcnkq/5u7D+X0mf53dW+CV1oXAZW/BifhP9hGAokBjIGaF56ywmkdQCp05n+7UQ4ioOiw4ayMcrmhMGKPE6HsBMigpzmt1bvpf+bTuxyg2wiFv3jxp9GB1fjf/Fsj9OYbC3KbVyX1griCx9Tg/EHfdsfqzae6QXmNk4G/CNc89ELZqrmhq9vvDitaYRo83JdLqw++Nk8nU43AA0KGYRpmiScL/Qj3J4R2b41YSbkfnMTAxqGYWEg07I673THPJDKM9N+hWH+Vh4bpRBShYsKKOq9GvOt6xkjssVO2Q3jb8mG8q8FbOFfYHclslfkY071lkcCzPg7pLX2zZdUNUPxQvVStd90ves6eH19tbCRLu2+f5djg2OEpn6ordlvq/XtDRABaBdLxYnhXi4dk3OvBOj7fj7Mbsv4r5k/7Dy/536WDD1UjufNFWCmaZrfn7tp5Zh012lEdlvoQ0hYlvkyfMC/8L9FOZwuWthmQzFTAW740eHfnrXljWyo8Ue25KWMP2f+6GwrnEjY/GrbFtWiNM0mKAfL8W57XZErqmtt2xId8Nmpu8i3GyOBrutmjDfDfdz7vrcoEfXLLEStAtKlT1SnZMYZisWFYxfUM9szf5/fX7N+aaFUhd+qDRTYCjy0rVvXKbMDWFd63EozY2AGKU54OwAATjBwJpSZNZtzzxL+KU7CMrtoOrKKeqlDo07ab7HSLQqR1ol4O6iD5VhX65Gm6yb8E0fXhBhn20hAs0YQFC/fchjaK6iGyCzOK9RECigODBr+UuavwLVk/j798KvI6fteHE8a3pqu6xbplfH/1f0AuJ9rhKFSF7R4XAGet0kxIWU0EQBOfY/5KmiOzvNLjSTrT+YFf3nRlxIG7nyFCpXVXO6Fheuhijy6om3mxl+6Hl+W43yLBGYnoNrIsa8pHsCQDjdJCoiyO8aAEoW89safpnwocLquE5m/bPyTtNeYcuAMf+u6TiRFtH++gVl4SEzTVWqc27adjSb2iwF2WNROLybDwhl12nTo5qLp3EYaKVoYf4ecuF4HTYcquo61+nzrehqnq8c+tTM0HaRLXxF7uhsnh9Adk7yyZGTW+dxQSuuvPKZqHxpymnP+sRXYrAht284vPu6666a9GjpnEEps86LUIPGFPMhSTWOeY4obbmhkw5PyoT+Lti+ID2fL0gKlGfthyI0t1hR2OeE0jbl0PU0EsMq/Z6gOgtD5R7cqoO0qiGx1vZmqfcxtslkDCCVSDpSH32Q9IGgljkuFhMZpF4Ejmyq4wvYBIF/wlbDvz/yd52EzBZQS/0pi7nHIVx2UYSOYUA1RQriOapBtqn220z5Bjc9KIf52b1K52m5R5aUbi8COc2Y/FlJeVEpV5V8Y3i4DLRP/8nEcnPjwBV/K/OOkPPVkTLcIfDqdAh+zLuN/m/CE0YMt7EtOgJS25rChcgiMQslW3/d4q6qZ/4LTKYLxZBzHuX2k5Gtud9u2i8/VC9NtSkLTi47nnvcOr6hpONT8LscR9su5kMvk0qfi0LLdy/LCPO2lbaLjKenDNvbD9gMtsJgY+4HmR3+PLezT+VBz1Pc9ro+SzhlPahrPJ86+rjWqUswDSEEvGX/aB0yvuFjAKxrwTRii484VgRouN0zFI0Jb+Dc7gHRtpU7JxtjYG//0jiDmS9/fODpvg31u/Mn3nOWwD0j6QWA7fhfX7DbFKImWx0W1+4+uuvtV+8Ro44WXezWZrH4TJk1hf9yETYUEXxhmrDYhidiugpNy1aHTFy5t1TlKXc7fLuUZR3ebzNjXp7l8+rZtN12qg6jt8q3MO+wDvX4QTEael1jmkn/g//D9/HvlBOyrfWIYGf1uw+YGyJSv1IZTUgRqUKVdk1ROp5Ng4FKdcirjX9oHQBx7Ikd1vTc9znzL+NtjP/743jF5gcfFvt0eEpvqIJvTWS3HNXwIs38nZNwKjlt4u1pYpTtrpRxMk7zSJGUlS6rTFd3uv1UhoZPbuS5NuvOB9Ph32wkfV8ZxRF31jHu1Tyln8Jf/cKAQtpRjnxt/tXdimibrsdiZAtILPzxK6oQdOwzPiqZpWlUWqEhAMxEaBYgNumPg5zWYPjs2JfbJtlaaMtrlPB6zRDEU/9v7AGKvIc33R55GUONmx/y3TphMbYR10XLJj0W9WC8oc+xzgsOZ/6/uh3Nq8RBLiTmL9t94kQ5U38+/V+22r3WOm1LYf49jIY/sc1fUrbwoNWTsNNFEhuCCtviX9SCJ08XP/n2V7lTHmdvl/I/ZNzvajVueR0CGTAOZnMA0TbvSPgEcgJ9cz6SBRUool9Ct5oYQzDLnf2zSgVtSPpdFuJIYkb2i+uRFlwtjx2zrGcrQ0ocIJZ6XeUMhX/Nyz/lfEoxnDOJ08ajcK0NXTJFAZgfgPkCMAWXKF0IzTdPKCdB/bzP/nApgCr23WPUj5EplXJkiAd2iWKhzi1zbzJm++YFIUedltZtcl+5cM/9HxM+x2aczKfrqnqLiTkAisMvdytb3DYy2YM9E5QMWZTLQjfXTtuR6+HUVadekbhezUhaXhbGQ+M/9TOy2bVF3ro7aUauODNfj/ythb6sv5fdVtzgMHgU1wbf0+ylAzInI8eDz6hRi94srwTiOWuP/q/uR7Hm1tF3KKbljPyz7Nx2nTI/5iHy8wxfBYok659+mJqMCZEoBhWLzlZHnBjd3AtLBeXJ4HK+t9AHguvYkfHg6WoyJxvg/C75z9zNlRmH9Gwf3G9jL9/Nv7asM8Sl9zL0I9lgPQQ83R+u+87woNWg8Rxrq+Fz7tuafT95nOibV+LvM2SXi7vJQ5dd2D6jnnxziA/yrGbxctc4556Dcsdc5Ac1xwvgIfQrF/nUPVpGNf8rnEXwFJ1FqeambBC8DDZ9DjMWqSmXS1eDbj9H1r+QEXJ4oFRb/Fy3rtik9Di3cEeqZf8XZM0b0UfYB4Abgb59nrcvWPaUn/2RVRXQPmy9IDw0DuJaGckeQqm24jjxmYxwf+7K+vQwfi8VeuJ2rUzYZerbo4pL01F1LIHovUiCAvBDmtwiWMy9ZF3wfTTSlck3aJqzxn3ABmHIxgfFXqQLwzZ1tuTmXl+EDwVsRqeEN+cxg13tV4/9oktvQIQO5qRQz7jDk8X5VHoNkHuJ1ZoE7/spoeKsxr5LOAakUVK70T5VHkTx26aA34D75KF4ieSniMX0BnVmVKk5+gJ55lfv8qypVCjOe1bhWeQrJ8PjHKlWqVKlSpUoVjfwHayNAk4W2lYEAAAAASUVORK5CYII=", Ny = "" + new URL("../assets/x11-sprite-monster.CQ0rjkuc.png", import.meta.url).href, Dy = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJAAAAAwCAYAAAD+WvNWAAAE20lEQVR42u1c7ZKrIAwNTt9LeDL1ydQn4/4xTjY3+NEaSHbLTGcr1e054eQDpAJ827dpt77v8zAMeRiGvHVl7Me/+JKuxfNbtHme7353pnwOOP24RtP273x2di49puN4F9+LGzulFKQTY4wwjiP0fZ9jjBBjzOM47p+v6xo2Q+a+73/0UxHhMen/0bb/81gr8MkAEAjfHTPyQBwoIo4LsW/9QUtA+L3DMORlWbhNRUHEGGGaph/n0GvWdQ10HD6xfSh57bIsME3T/vkwDDnGCMuyQIxxHxwEhX0AAEgUz6ef4/GZwTQi0TiOovE3g8MwDLAsC6zrCn3f/zcQxOgAAHyAdntKgrsbdej19HvGcQR0XG7zcRz3MaHnvSvajwREjylgBIpCQkFQYdGIRY+PxIOD9rSA0JjU+PSYi17iciZ6DSfA6Ij4ERPFjFyobT8UDtyNpl0hvENKKSBwFAASWJZlFxIVCBobX1IaRKCcpIZ45nn+LxJw3Gh0jvmKaDaDn/Z9knolwXDHpoJHQUl25320H3HfrYPCUfri3suB88h0pV2IRI+nMOTEIww1PMd0lHKPvPwp/LQepSkUswOPPKX3d6L/Ozw6SfkkUoQrnlBSOY8667rCNE37e8n478wEztJwSilIKZdHHu69JVFJTvX0jAzTF7UHFQ+3+VHUKYmHjEFAwWCB/VENhJGHe4DkhVIdwQfrJLyrzWBoHUELYCyWpRRAa42zwp/UbaqpuFTPHY3HEX4+DmwG+vksrLSGgCGUguTGx4E5CPEShqwppNIMR5osUFGd1UIFLirrQBQzFQsvpGndWgP72UW5VCfxviOwFyJRFfGU1oKucrHAA/GmlC5j18TdPRGhjmogPiU21MKdVWorPLCsuCMeTdzhU08orZuUZgSGItBtLi1SmHXM4UkiV0KoVHi2FpBXHhYwv7RJ8vUIjEhIZPubLYjoKgeh0MVBMcFDwivYvG0Ke6ewJjcDSySCpShknYMFvF3NAcIIhOsOfPUTGm77uDtZELD/SbyPCSilFPjWCX6/hd+ZtzYQpa0sZ8sUrSKoBbxqWyeuTjFrr07/Nuyt8Xa1PYOT7PvedDqQagqK3VIN1wJv15JsjLF4Y9V6XWEB99WFUE28oSbBs/029O6w1TUhi7hb4u1aejElZEU8vw23Nt5qAiqtT1hv3nDXxqsqIFpMH214slZEe8PdEm+zCFTIyeY92gvukohcFdFSkcc3OwlL7GZqCY+4b2D2UQMhoZIns7BqTjyecEuY6funxVNFQJifjzZ5W0wFXnFTzDXwvloS9DQb84ab71XXSrWvlgStbSr7ALvZwl8bq7qAeF4WPDd4EIx17K3s3Gwl+uli7ou9Ddauhld4bEfYrS18XsCqNg5VaiC6pcCL9/LfXVnG3xJrp+0VdBeip20bnvGznaDZpYCk2YDH2ZYn/C3wdjVIeRSPNDBeNtLXxKsiIJqP6eNdvDXEbp0D2rsF3k7bC7w26RcmViNQ6Rcx2jMwtVlYSimwp4q6TF/eZo8t8KqmMDJzcScebxzmecbHL1d9iohqET1Nk9vCmXFwlXJrYlZdSHzyR/wtBoSuBXngQZ8dtKWzrPW4vSoC+rb24gfy1H13KcxzI14M2l6sVb+5H4Avhy+Hv+0FXx6n7R/TxFVLNfJEQgAAAABJRU5ErkJggg==", By = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAASAAAAAwCAYAAACxIqevAAAIBklEQVR42u1dWXbsKgzEd33Zx10GyTKyj7c/7kfifhhrBAnobukcn87goexGRUkInFJYWFhYWFhYWFhYWJiJlZRKSanEkwgLexKHFe+bUzm3+vfAPw9//dn+LLUjmn2Ye8NGGubx1df+Sk7lPPY8d/v76DVQx8w/56wxeD43y2uUlMox0ednPKOwlY5dUimlv9ccPV7TO156/VRtgl6zJoBLj8uEOL2K4oIv0dfT4P/OH1MUTo+SsTpf2BuSUC/xeJBPt7MLyaIlsBGiofBo9tHi5/4GkZ8H+fTgDwtDcwmi3qzY9o4m+IUkVPIvcTaKCFVahvg59SJx/IcyrBQRid8wiT1LfYV6evG8ySgJzVI9avwCEjr3o8jHijyp43ucGToGusa5X0tWns/f0tr7DAJ6M8IiHbjYhyweSojdJ+8VMtROZ600RsKxnZRSENGbhGJonqHsM9xLqjhEBZVC39/OivWmCgjls0vopMUfNqORTUzc1oli6TXPHEnbSFaQTzd+IBSzUG7aY0fwW4Zp4fRhtwY5m+TE+Z1TIZQqJyR03np/aOvFL8lPtaNZZvgzvPV0Mhr8EgLBckKP+y2pnEnq7/xRtKOF2/lPhGA2pOBJQK1SuVXLFpkjtQ5M1c7cHBdzsqIb5SE3IX5pY4bw30aWCl+xiw2H7xIacfkgMHR9R8d/NpaWOATmiNOGqvM9LMFwQ0TGqobB8Ex0nZqESl/tTPszVNSoLU1owyfu3rT1R+RzSfrRLquk9Cj+MEuFk2W9/40EZuaFIBIqBDml/z/b43vCk9GGitW3oESa4BqZ27mM7oEtQBSGWL25HFUie5Gy2ZqMsPzBDhW3ovAKIRcoBFt5bxwRPX5u8yAJDuUsGhVGFD2KU/sMrPBjUz56jC1cNCbLFcSwFRlx5PNMRIQpHOoep4+QIUnjG0kieSTvBkTN8r5gYJ7dlBCXmOOF4afajYWNVl6Lw6vy5OEV1JAwlbDN/CMBibSJTY6IZmLnlBCoioQVxFzuaTSHJcmhYfVAZJFiwkeu2NCQycO0BN5LkJb4tSHYSrXifm1WIeS9wrHbyBBDQFxINjUHlK6kghbtlXs4Rqo9QcJ6tNFxlcyaMI4kuQTnmTQq6Ny/ViJQoppSKuf/6s/e0bOVs9bb+3iavM+uOSGUSPKdVERqaeH8Ku75SsJiqv7H8juT1jFRf2dJtxphu5C143fUzt/qIo8CEN4k/M8dgj0hAXHhI7sBimJ1zgpqrC3mS16IqCmyTlBrcg8WyWCwhsrgfi7kIMQPqQdONZ2bNf5ZhhZZeuDXJGh3HBXrJqHiN5zNKoKC/50Lf6XFjEvwG4QZVslZiii0+FtVo/0/2F6T30JyI/gt8mGuCmiVYnBRc3mN8rn0KlzolZERs4zX2HgT/e2ZaxOqaSxP1XufKCEl//COUlkRhj0ZAVGJ2ZFtShI6X5PkoMzVhpNONUHUwutStSNdXsRL1VELx0uGysmixJJKN4mmOQvLafFr7bB0atEFjzkLeku+lOMrHSfu4/j5+fxUPcTjd0H03+Nd1c8ngwW4p8sOn81new+Di7pDjnEuhA7hh87fLjSPfXf1c7HCD91Djb9uv6dz/v3679A6NXVMfQ/g8/nFxy0w77UIPYd/qaLgRmG2UUBM4eFtS8xIkrMaassDWCVKfR/Zr6qby/tAy6pqVAwafjmrUO7c0tfraEMnMARLa3J3Zuf3wC8NvXZLQEsxk0PYE+aHUQR0wZIAAsowCVEVvqMNFzs3hl+LAyxUnISfIqfv/EF+948h+5TcVlH0yHN5YvUjorz3nDCyijvLcz4ezoydi8VHzAeDCMgVN5B4pvBrek2uhKCnV8aKEVlsBR89kswJkxCHp+NHjdFOpKko5JuFDXQ8hgRb5YPNx+J6dE3PKjmXFL8k3OTISRUiMktc3Gajj6otRiV5Lba/mrRiaQ+kd4OmZ1Bx/oovGs3rYAuMZfjeoHyQVz5Fi1+lgpT3JVFAOzjxqhKPFcrpz7sSEDaK0pKSVo6b48RGd+rRttz0Lp/N/5U90HGkw2o074b/83c7KkLJd/IEz5V+RqBuRJTgZ+NWxY0UA0Lzx3qfP7Qved40fzoQ10ZC7UgbUubXAN5hNrF0EmkbdpFLlU6siIaeqQh/ZvAn2eTWXgXErfQoydFA+7UTXaFjdkv6osWYQTavn6eCnBZyTIiAsIYyS+5TKzGy+DO91rMFAY3mMTTXl76kcFenluIPe5GkmKR+iiIbbkH2GQoIWrcZ3AfBT63DTFVMQ2s5e6kAyXeibYce+Gf6RhDTiygfqiGPvo7Zew4Y9yYMboIlN19MSkCjyq13lULJcSteMb0qjxT2RgQkfqle8ZldfXkVT9G/Dueh/hSz3C+jggPv0moX9Jc6OYSfIyYP/N3fWxBRmAUxaF8ouEL9iELP1B/CWKmHZ8QfqYywtyE7LnwZ6Y3FdUIOC9tLr00t1TGCf0V9UiiisCAggjyoXNFuzjeCfwfy8bY/4XZhXnL8LPY8P61kOrTEhGUIwBUaShQbRRwa/D3LaayaxhFzysKGYnSvBmShgERvXbVWcAmvMWrDL2iW+yj+Wepn5G0dEboFkbwkfpXjepYRpOb980n2eh/p8L12lcWwsLBO9TJKPtjL+zzxX4bUhTkZbOi+HV5f0aFo8Ie6CQuVJiAIa8eoc0AQaVgrq1mOPYM0gpjCwhY61G4OuDshxChYWJiheSwCHxYWFhbmYP8A30eM9u9EhssAAAAASUVORK5CYII=", Uy = {
    "x11-sprite-plane.png": Ly,
    "x11-sprite-chopper.png": Iy,
    "x11-sprite-train.png": Oy,
    "x11-sprite-ship.png": Fy,
    "x11-sprite-monster.png": Ny,
    "x11-sprite-tornado.png": Dy,
    "x11-sprite-explode.png": By
  }, ef = [
    Rg,
    $g,
    Xg,
    sy,
    hy,
    ky,
    Ry
  ];
  function $y(t) {
    const e = t.sheet ? Uy[t.sheet] ?? t.sheet : "";
    return {
      ...t,
      sheetUrl: e
    };
  }
  const Wy = ef.map($y), zy = Object.fromEntries(ef.filter((t) => t.engineType != null).map((t) => [
    t.engineType,
    t.id
  ]));
  function tf(t, e) {
    return t !== "classic" ? null : Wy.find((n) => n.id === e) ?? null;
  }
  function Hy(t, e) {
    const n = zy[e];
    return n ? tf(t, n) : null;
  }
  function Vy() {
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
  function jy(t) {
    return t.zoom * t.tileWidth;
  }
  function qy(t) {
    return t.zoom * t.tileHeight;
  }
  function Yy(t, e) {
    return t.frames.find((n) => n.index === e) ?? t.frames[0];
  }
  function Ua(t, e) {
    const n = Yy(t, e);
    return {
      ...t.defaultMeasurements,
      ...n == null ? void 0 : n.measurements
    };
  }
  function Ko(t, e) {
    return e === yc ? Vy() : tf(t, e);
  }
  function Gy(t, e) {
    var _a2, _b2;
    const n = Ko(e.packId, e.manifestId);
    if (!n) return null;
    const r = jy(t), s = qy(t), o = e.xHot ?? ((_a2 = Ua(n, e.frame).hotspot) == null ? void 0 : _a2.x) ?? 0, l = e.yHot ?? ((_b2 = Ua(n, e.frame).hotspot) == null ? void 0 : _b2.y) ?? 0, u = e.scale ?? 1, f = n.frameWidth * r * u, h = n.frameHeight * s * u, [v, g] = t.worldPixelToScreen([
      e.worldX,
      e.worldY
    ]), y = {
      x: v - o * r * u,
      y: g - l * s * u,
      w: f,
      h
    }, k = Ua(n, e.frame), A = Object.entries(k).map(([m, E]) => ({
      id: m,
      x: y.x + E.x * r * u,
      y: y.y + E.y * s * u
    }));
    return {
      bounds: y,
      attachments: A
    };
  }
  function Xy(t, e) {
    const n = /^#([0-9a-f]{6})$/i.exec(t ?? "#ffffff"), r = n ? parseInt(n[1], 16) : 16777215;
    return [
      (r >> 16 & 255) / 255,
      (r >> 8 & 255) / 255,
      (r & 255) / 255,
      e
    ];
  }
  function Ky(t, e) {
    var _a2, _b2;
    const n = e.devicePixelsPerTile() / e.tileWidth, r = [];
    for (const s of t) {
      const o = Ko(s.packId, s.manifestId);
      if (!o) continue;
      const l = o.frames.find((R) => R.index === s.frame) ?? o.frames[0], u = {
        ...o.defaultMeasurements,
        ...l == null ? void 0 : l.measurements
      }, f = s.xHot ?? ((_a2 = u.hotspot) == null ? void 0 : _a2.x) ?? 0, h = s.yHot ?? ((_b2 = u.hotspot) == null ? void 0 : _b2.y) ?? 0, v = n * (s.scale ?? 1), [g, y] = e.worldPixelToDevice(s.worldX, s.worldY), k = g - f * v, A = y - h * v, m = o.frameWidth * v, E = o.frameHeight * v;
      if (s.manifestId === yc) {
        r.push({
          x: Math.round(k + m / 4),
          y: Math.round(A + E / 4),
          w: Math.round(m / 2),
          h: Math.round(E / 2),
          color: Xy(s.tint, s.opacity ?? 0.7)
        });
        continue;
      }
      !o.sheetUrl || !l || r.push({
        sheetUrl: o.sheetUrl,
        x: Math.round(k),
        y: Math.round(A),
        w: Math.round(m),
        h: Math.round(E),
        srcX: l.atlas.x,
        srcY: l.atlas.y,
        srcW: o.frameWidth,
        srcH: o.frameHeight,
        opacity: s.opacity,
        rotation: s.heading
      });
    }
    return r;
  }
  const Jy = (t) => t.flag === true || t.type === "boolean";
  function Qy(t, e = []) {
    const n = (r) => {
      const s = r.oneOf ? r.oneOf.join("|") : r.name.toUpperCase(), o = Jy(r) ? r.type === "boolean" ? `--${r.name}` : `--${r.name} ${s}` : s;
      return r.optional ? `[${o}]` : o;
    };
    return [
      t,
      ...e.map(n)
    ].join(" ");
  }
  function Zy(t) {
    const e = t.startsWith("$") ? /^\$[0-9a-f]+$/i.test(t) ? parseInt(t.slice(1), 16) : NaN : t.trim() === "" ? NaN : Number(t);
    if (!Number.isFinite(e)) throw new Error(`${t} is not a number`);
    return e;
  }
  function eb(t, e, n = {}) {
    const r = {};
    for (const s of Object.keys(n)) if (!e.some((o) => o.name === s)) throw new Error(`${t} has no ${s}`);
    for (const s of e) {
      const o = n[s.name];
      if (o == null) {
        if (!s.optional) throw new Error(`${s.name} is missing: ${Qy(t, e)}`);
        continue;
      }
      if (s.type === "boolean") {
        if (typeof o != "boolean") throw new Error(`${s.name} is true or false`);
        r[s.name] = o;
      } else if (s.type === "number" || s.type === "integer") {
        const l = typeof o == "number" ? o : Zy(String(o));
        if (s.type === "integer" && !Number.isInteger(l)) throw new Error(`${s.name} is a whole number`);
        r[s.name] = l;
      } else r[s.name] = String(o);
      if (s.oneOf && !s.oneOf.includes(String(o))) throw new Error(`${s.name} is one of ${s.oneOf.join(", ")}`);
    }
    return r;
  }
  function $a(t, e) {
    return `commands.${t}.${e}`;
  }
  class tb {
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
      const n = nb(e);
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
        s = eb(e, r.args, n.args ?? {});
      } catch (v) {
        return {
          handled: false,
          message: v.message
        };
      }
      const o = {
        ...n,
        ...s ? {
          args: s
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
      const l = await r.run(o), u = this.normalizeResult(l), f = u.undo ?? ((_a2 = r.undo) == null ? void 0 : _a2.call(r, o));
      f && this.undoStack.push(f);
      const h = {
        command: r,
        context: o,
        result: u
      };
      return this.emit(h), u;
    }
    async dispatchShortcut(e, n = {}) {
      const r = this.shortcuts.get(Cl(e));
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
      const o = await this.preview(e, s), l = {
        id: rb(e),
        commandId: e,
        label: r.label,
        labelKey: r.labelKey,
        icon: r.icon,
        actor: s.actor,
        reason: s.reason,
        context: s,
        preview: o,
        status: "pending",
        createdAt: Date.now()
      };
      return this.proposals.set(l.id, l), l;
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
      for (const r of n) this.shortcuts.set(Cl(r), e.id);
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
  function Cl(t) {
    return t === " " ? "space" : t === "+" ? "plus" : t.split("+").map((e) => e.trim()).filter(Boolean).map((e) => {
      const n = e.toLowerCase();
      return n === "cmd" || n === "command" ? "meta" : n === "ctrl" ? "control" : n === "esc" ? "escape" : n === "space" ? "space" : n === "plus" ? "plus" : e.length === 1 ? e : n;
    }).sort((e, n) => Iu(e) - Iu(n) || e.localeCompare(n)).join("+");
  }
  function nb(t) {
    return {
      ...t,
      labelKey: t.labelKey ?? $a(t.id, "label"),
      descriptionKey: t.descriptionKey ?? (t.description ? $a(t.id, "description") : void 0),
      groupKey: t.groupKey ?? (t.group ? $a(t.id, "group") : void 0)
    };
  }
  function Lu(t) {
    const e = [];
    return t.altKey && e.push("alt"), t.ctrlKey && e.push("control"), t.metaKey && e.push("meta"), t.shiftKey && e.push("shift"), t.key === " " ? e.push("space") : t.key === "+" ? e.push("plus") : e.push(t.key.length === 1 ? t.key : t.key.toLowerCase()), Cl(e.join("+"));
  }
  function Iu(t) {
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
  function rb(t) {
    const e = Math.random().toString(36).slice(2, 8);
    return `${t}:${Date.now().toString(36)}:${e}`;
  }
  function sb(t, e, n = {}) {
    return {
      stream: t,
      timebase: e,
      devices: n,
      events: []
    };
  }
  const ib = /* @__PURE__ */ new Map();
  function Jo(t) {
    return ib.set(t.name, t), t;
  }
  Jo({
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
  Jo({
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
  Jo({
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
  const nf = "command";
  Jo({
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
  function ob(t, e) {
    return t.subscribe(({ command: n, context: r, result: s }) => {
      r.source === "replay" || (s == null ? void 0 : s.handled) === false || e(nf, "do", n.id, JSON.stringify(r.args ?? {}), String(r.source ?? ""), String(r.actor ?? ""));
    });
  }
  class ab {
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
      return (_a2 = this.stop) == null ? void 0 : _a2.call(this), this.stop = ob(e, (n, r, ...s) => {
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
      const n = sb(e, this.timebase, {
        [nf]: {
          dialect: "command"
        }
      });
      return n.events = [
        ...this.events
      ], n;
    }
  }
  const jt = new tb();
  let rf = () => 0;
  function lb(t) {
    rf = t;
  }
  const cb = new ab(() => rf(), 1).attach(jt), Ti = [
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
  ], sf = Object.fromEntries(Ti.map((t) => [
    t.id,
    t
  ])), of = 1023, ub = 816, db = 0, fb = 2, hb = 20, pb = 48, Ou = 4096, Fu = 8192, mb = 42;
  function vb(t, e, n) {
    const r = Math.floor(e.length / n), s = (g) => g === db || (g & (Ou | Fu)) === (Ou | Fu), o = (g, y) => {
      if (g < 0 || y < 0 || g >= r || y >= n) return false;
      const k = e[g * n + y] & of;
      return k >= fb && k <= hb;
    }, l = [], u = [];
    for (let g = 0; g < r; g++) for (let y = 0; y < n; y++) s(e[g * n + y]) && (u.push([
      g,
      y
    ]), (o(g - 1, y) || o(g + 1, y) || o(g, y - 1) || o(g, y + 1)) && l.push([
      g,
      y
    ]));
    const f = l.length ? l : u;
    if (!f.length) return {
      ok: false,
      why: "There is nowhere here that can flood"
    };
    const [h, v] = f[Math.floor(Math.random() * f.length)];
    return t.setTile(h, v, pb), t.floodCount = 30, t.sendMessage(mb, h, v, true, true), {
      ok: true
    };
  }
  const gb = 5, yb = 6, Nu = (t, e) => {
    try {
      return (t.getActiveSprites() ?? []).some((n) => n.type === e && n.frame !== 0);
    } catch {
      return false;
    }
  }, Du = (t) => {
    if (!t) return 0;
    let e = 0;
    for (let n = 0; n < t.length; n++) e = e * 31 + t[n] | 0;
    return e;
  };
  function Bu(t, e, n, r) {
    if (!t) return n(), {
      ok: true
    };
    const s = Du(t);
    for (let o = 0; o < e; o++) if (n(), Du(t) !== s) return {
      ok: true
    };
    return {
      ok: false,
      why: r
    };
  }
  const Qi = {
    ok: true
  }, Rl = [
    {
      id: "monster",
      label: "Monster",
      make: (t) => Nu(t, gb) ? {
        ok: false,
        busy: true,
        why: "The monster is still about"
      } : (t.makeMonster(), Qi)
    },
    {
      id: "fire",
      label: "Fire",
      make: (t, e) => Bu(e, 40, () => t.makeFire(), "Nothing here will burn")
    },
    {
      id: "flood",
      label: "Flood",
      make: (t, e, n) => {
        const r = Bu(e, 20, () => t.makeFlood(), "");
        return r.ok || !e ? r : vb(t, e, n);
      }
    },
    {
      id: "meltdown",
      label: "Meltdown",
      make: (t, e) => e && !e.some((n) => (n & of) === ub) ? {
        ok: false,
        why: "There is no nuclear power plant to melt down"
      } : (t.makeMeltdown(), Qi)
    },
    {
      id: "tornado",
      label: "Tornado",
      make: (t) => Nu(t, yb) ? {
        ok: false,
        busy: true,
        why: "The tornado is still about"
      } : (t.makeTornado(), Qi)
    },
    {
      id: "earthquake",
      label: "Earthquake",
      make: (t) => (t.makeEarthquake(), Qi)
    }
  ], No = [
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
  function Fr(t, e = false) {
    if (typeof t.syncViewportScreenScale == "function") {
      t.syncViewportScreenScale(e);
      return;
    }
    const n = t.canvas;
    if (!n) return;
    const r = n.getBoundingClientRect(), s = r.width > 0 ? r.width : n.clientWidth, o = r.height > 0 ? r.height : n.clientHeight;
    if (s <= 0 || o <= 0) return;
    const l = n.width / s;
    if (typeof t.setScreenSize == "function" && t.setScreenSize.length >= 3) {
      t.setScreenSize(s, o, l, e);
      return;
    }
    const u = t.viewport.zoom;
    if (u <= 0 || l <= 0) return;
    const f = t.atlasTileWidth * 4 * t.zoom / l;
    t.viewport.setScreenSize(s, o), t.viewport.configure({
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
  function bb(t, e, n) {
    if (typeof t.panToKeepWorldAtScreen == "function") {
      t.panToKeepWorldAtScreen(e, n);
      return;
    }
    t.viewport.panToKeepWorldAtScreen(e, n);
  }
  const Do = 3, wb = 9, af = 2e3, lf = (t) => t >= af ? Math.min(10, t / 600) : Math.max(0.4, Math.min(1.5, t / 600)), cf = 10, _b = 4, kb = 2;
  let uf = cf;
  function Sb(t) {
    uf = Math.max(3, Math.min(30, t));
  }
  const df = (t) => t >= af ? uf : Do, Uu = (t) => {
    const e = Math.max(0, Math.min(1, t));
    return e * e * e * (e * (e * 6 - 15) + 10);
  };
  function ii(t, e = Do) {
    if (t < 0 || t >= e) return 0;
    if (e <= Do) return Math.sin(Math.PI * t / e);
    const n = Math.min(_b, e * 0.4), r = Math.min(kb, e * 0.25);
    return Math.min(Uu(t / n) ** 2, Uu((e - t) / r));
  }
  function ff(t, e, n = 0, r = Do) {
    if (t < 0 || t >= r) return null;
    const s = wb * e * ii(t, r), o = 1 + 0.25 * Math.sin(n * 2.399), l = n * 1.618, u = 0.6 * Math.sin(2 * Math.PI * 13 * o * t + l) + 0.4 * Math.sin(2 * Math.PI * 21 * t + 1.3 + 2 * l), f = 0.6 * Math.sin(2 * Math.PI * 11 * o * t + 0.7 + 3 * l) + 0.4 * Math.sin(2 * Math.PI * 17 * t + 2.1 + l);
    return [
      s * u,
      s * f
    ];
  }
  function bc(t, e, n = performance.now(), r = 0) {
    const s = lf(e), o = df(e);
    let l = 0;
    const u = () => {
      const f = ff((performance.now() - n) / 1e3, s, r, o);
      if (!f) {
        t.style.transform = "", l = 0;
        return;
      }
      t.style.transform = `translate(${f[0].toFixed(2)}px, ${f[1].toFixed(2)}px)`, l = requestAnimationFrame(u);
    };
    return l = requestAnimationFrame(u), () => {
      cancelAnimationFrame(l), t.style.transform = "";
    };
  }
  function xb(t, e, n) {
    const r = [
      ...t.querySelectorAll("[data-shake]")
    ].map((s, o) => bc(s, e, n, o + 1));
    return () => r.forEach((s) => s());
  }
  const hf = [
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
  ], Ri = [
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
  ], Ts = 128, hi = 960, pf = 10, gt = {
    melting: false,
    rule: "melt",
    flow: -7,
    edges: "wrap",
    steps: 1,
    offset: 0,
    quakeEnergy: 10,
    quakeSeconds: cf,
    quaking: false
  }, Ll = /* @__PURE__ */ new Set();
  function Tb(t) {
    return Ll.add(t), t({
      ...gt
    }), () => void Ll.delete(t);
  }
  const On = () => Ll.forEach((t) => t({
    ...gt
  }));
  function Eb(t, e) {
    var _a2;
    const n = t == null ? void 0 : t.micropolis;
    n && (gt.melting = n.heatSteps > 0, gt.rule = n.heatRule === 1 ? "eco" : "melt", gt.flow = n.heatFlow, gt.edges = ((_a2 = Ri.find((r) => r.wrap === n.heatWrap)) == null ? void 0 : _a2.id) ?? "wrap", n.heatSteps > 0 && (gt.steps = n.heatSteps), On());
  }
  const Qo = (t, e, n) => Math.max(e, Math.min(n, Math.round(t)));
  function Ab(t, e) {
    gt.flow = Qo(e, -Ts, Ts), t.micropolis.heatFlow = gt.flow, On();
  }
  function Mb(t, e) {
    gt.edges = e, t.micropolis.heatWrap = Ri.find((n) => n.id === e).wrap, On();
  }
  function Pb(t, e) {
    gt.steps = Qo(e, 1, pf), gt.melting && (t.micropolis.heatSteps = gt.steps), On();
  }
  function Cb(t, e, n) {
    gt.offset = (Math.round(n) % hi + hi) % hi, gt.melting && e && mf(t, e, gt.offset), On();
  }
  function mf(t, e, n) {
    e.tileRotate && t.rotateMapTiles(e.tileRotate), e.tileRotate = n, pi = n ? e : null, n && t.rotateMapTiles(-n), t.render();
  }
  let pi = null;
  function Rb(t) {
    pi && (pi.tileRotate = 0), pi = null;
    const e = t == null ? void 0 : t.micropolis;
    e && (e.heatSteps = 0), gt.melting && (gt.melting = false, On());
  }
  function Lb(t, e, n) {
    const r = t.micropolis;
    gt.rule = e, !gt.melting && n && mf(t, n, gt.offset), r.heatRule = e === "eco" ? 1 : 0, r.heatFlow = gt.flow, r.heatWrap = Ri.find((s) => s.id === gt.edges).wrap, r.heatSteps = gt.steps, gt.melting = true, t.render(), On();
  }
  function Ib(t, e) {
    const n = t.micropolis;
    (e == null ? void 0 : e.tileRotate) && (t.rotateMapTiles(e.tileRotate), e.tileRotate = 0), pi = null, n.heatSteps = 0, gt.melting = false, t.render(), On();
  }
  const Ob = [
    1e4,
    1e5,
    1e6
  ], Fb = 2e9;
  function vf(t, e) {
    const n = t.micropolis, r = Math.max(0, Math.min(Fb, Number(n.totalFunds) + Math.round(e)));
    return n.setFunds(r), t.render(), r;
  }
  const Nb = 1e4;
  function Db(t, e = Math.random) {
    const n = vf(t, Nb), r = e() < 0.25;
    return r && t.micropolis.makeEarthquake(), {
      funds: n,
      quake: r
    };
  }
  const mi = /* @__PURE__ */ new Set(), Il = /* @__PURE__ */ new Set();
  function Bb(t) {
    return Il.add(t), () => void Il.delete(t);
  }
  function Ub(t) {
    return mi.add(t), () => void mi.delete(t);
  }
  function $b(t) {
    gt.quakeEnergy = Qo(t, 1, 10), On();
  }
  function Wb(t) {
    gt.quakeSeconds = Qo(t, 3, 30), On();
  }
  let Jr = null;
  function zb() {
    Jr == null ? void 0 : Jr();
  }
  const Hb = (t) => 2e3 + 400 * t, $u = 1023, Wu = 20, Vb = 44, jb = 56, qb = 2048, Yb = 4096;
  function Gb(t, e = Math.random, n = setInterval, r = clearInterval, s = () => Date.now()) {
    const o = t.micropolis, l = t.mapData, u = gt.quakeSeconds, f = 0.3 + 0.7 * (gt.quakeEnergy - 1) / 9;
    if (Sb(u), gt.quaking = true, On(), o.makeEarthquake(), mi.forEach((S) => S(Hb(gt.quakeEnergy))), !l) {
      const S = setTimeout(() => {
        Jr = null, gt.quaking = false, On();
      }, u * 1e3);
      return Jr = () => {
        clearTimeout(S), Jr = null, gt.quaking = false, mi.forEach((O) => O(0)), On();
      }, 0;
    }
    const h = [];
    for (let S = 0; S < l.length; S++) (l[S] & $u) > Wu && h.push(S);
    for (let S = h.length - 1; S > 0; S--) {
      const O = Math.floor(e() * (S + 1));
      [h[S], h[O]] = [
        h[O],
        h[S]
      ];
    }
    const v = 0.05, g = Array.from({
      length: Math.ceil(u / v)
    }, (S, O) => ii(O * v, u)).reduce((S, O) => S + O, 0), y = (S) => {
      let O = 0;
      for (let M = 0; M * v < Math.min(S, u); M++) O += ii(M * v, u);
      return f * (S >= u ? 1 : O / g);
    }, k = s();
    let A = 0, m = -1, E;
    return Jr = () => {
      r(E), Jr = null, gt.quaking = false, mi.forEach((S) => S(0)), On();
    }, E = n(() => {
      const S = (s() - k) / 1e3;
      if (S - m >= 0.8 && S < u) {
        m = S;
        const M = ii(S, u);
        Il.forEach((I) => I(M));
      }
      const O = Math.floor(h.length * y(S));
      for (; A < O; A++) {
        const M = h[A];
        if ((l[M] & $u) <= Wu) continue;
        const I = e() < 0.15 + 0.3 * ii(S, u);
        l[M] = I ? jb + Math.floor(e() * 8) | qb : Vb + Math.floor(e() * 4) | Yb;
      }
      t.syncMapViews(), t.render(), S >= u && (r(E), Jr = null, gt.quaking = false, On());
    }, 100), Math.floor(h.length * f);
  }
  let Wa = false;
  function Xb() {
    if (!Wa) {
      if (jt.get("sim.toggle-pause")) {
        Wa = true;
        return;
      }
      jt.registerAll(Kb()), Wa = true;
    }
  }
  function Kb() {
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
            oneOf: pc.filter((t) => !t.disabled).map((t) => t.id)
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
          const e = t.simulator.micropolis, n = t.simulator.micropolisengine, r = t.args, s = e.getTile(r.x, r.y) & 1023, o = n.WORLD_W, l = n.WORLD_H, u = ng(r.tool, r.x, r.y, (g, y) => g < 0 || y < 0 || g >= o || y >= l ? null : e.getTile(g, y) & 1023), f = e.doTool(eg(n, r.tool), r.x, r.y);
          t.simulator.render();
          const h = ig(n, f, r.tool, s, u);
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
        enabled: za,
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
        description: `Run the city at ${t.label}: about ${Math.round(Id(t))} steps a second`,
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
        enabled: za,
        run: ({ simulator: e }) => {
          e && (e.setSpeed(t), e.setPaused(false));
        }
      })),
      ...Rl.map((t) => ({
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
            oneOf: Ti.map((t) => t.id)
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
          const e = (_a2 = t.simulator) == null ? void 0 : _a2.micropolis, n = t.args, r = sf[n.option];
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
            oneOf: No.map((t) => t.label.toLowerCase())
          }
        ],
        policy: {
          risk: "reversible",
          allowLLM: true
        },
        enabled: pn,
        run: (t) => {
          var _a2;
          const e = (_a2 = t.simulator) == null ? void 0 : _a2.micropolis, n = t.args, r = No.find((s) => s.label.toLowerCase() === n.level);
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
        enabled: za,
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
            oneOf: hf.map((t) => t.id)
          }
        ],
        policy: {
          risk: "destructive",
          allowLLM: true,
          requiresApproval: true
        },
        enabled: pn,
        run: (t) => Lb(t.simulator, t.args.rule, t.tileRenderer)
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
        run: (t) => Ib(t.simulator, t.tileRenderer)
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
        run: (t) => Cb(t.simulator, t.tileRenderer, t.args.offset)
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
          message: `Funds: $${vf(t.simulator, t.args.amount).toLocaleString()}`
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
          const e = Db(t.simulator);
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
          const e = t.micropolis, n = ((_a2 = t.micropolisengine) == null ? void 0 : _a2.WORLD_H) ?? 100, r = Rl.map((s) => [
            s.label,
            s.make(e, t.mapData, n)
          ]).filter(([, s]) => !s.ok).map(([s, o]) => `${s}: ${o.why || "not now"}`);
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
          message: `${Gb(t.simulator).toLocaleString()} tiles going`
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
        run: () => (zb(), {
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
        run: (t) => $b(t.args.energy)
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
        run: (t) => Wb(t.args.seconds)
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
        run: (t) => Ab(t.simulator, t.args.flow)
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
            oneOf: Ri.map((t) => t.id)
          }
        ],
        policy: {
          risk: "reversible",
          allowLLM: true
        },
        enabled: pn,
        run: (t) => Mb(t.simulator, t.args.edges)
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
        run: (t) => Pb(t.simulator, t.args.steps)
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
        run: (t) => Zi(t, -1, 0)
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
        run: (t) => Zi(t, 1, 0)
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
        run: (t) => Zi(t, 0, -1)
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
        run: (t) => Zi(t, 0, 1)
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
        run: (t) => Hu(t, zu(t, 1.025))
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
        run: (t) => Hu(t, zu(t, 0.975))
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
  function za(t) {
    return !!t.simulator;
  }
  function pn(t) {
    var _a2;
    return !!((_a2 = t.simulator) == null ? void 0 : _a2.micropolis);
  }
  function hr(t) {
    return !!t.simulator && !!t.tileRenderer;
  }
  function Zi(t, e, n) {
    var _a2;
    const { simulator: r, tileRenderer: s } = t;
    if (!r || !s) return;
    Fr(s, false);
    const o = ks(s);
    if (o <= 0) return;
    const l = 48 * Number(((_a2 = t.args) == null ? void 0 : _a2.scale) ?? 1);
    s.panBy(e * l / o, n * l / o), r.render();
  }
  function zu(t, e) {
    var _a2;
    const n = Number((_a2 = t.args) == null ? void 0 : _a2.factor);
    return Number.isFinite(n) && n > 0.5 && n < 2 ? n : e;
  }
  function Hu(t, e) {
    const { simulator: n, tileRenderer: r } = t;
    !n || !r || (r.zoomBy(e), n.render());
  }
  let eo = J("road"), bs = J(null), Ha = J(null), Va = J(0), Qs = J(0);
  const Rt = {
    get activeToolId() {
      return i(eo);
    },
    get toolRevision() {
      return i(Va);
    },
    setActiveTool(t) {
      var _a2;
      ((_a2 = Ci[t]) == null ? void 0 : _a2.disabled) || i(eo) !== t && (i(eo) === "query" && se.clearZoneStatus(), C(eo, t, true), C(Ha, null), C(Va, i(Va) + 1), mg(t));
    },
    get hoverTile() {
      return i(bs);
    },
    get hoverRevision() {
      return i(Qs);
    },
    setHoverTile(t) {
      var _a2, _b2;
      if (t === null) {
        i(bs) !== null && (C(bs, null), C(Qs, i(Qs) + 1));
        return;
      }
      const e = Math.floor(t[0]), n = Math.floor(t[1]);
      ((_a2 = i(bs)) == null ? void 0 : _a2[0]) === e && ((_b2 = i(bs)) == null ? void 0 : _b2[1]) === n || (C(bs, [
        e,
        n
      ], true), C(Qs, i(Qs) + 1));
    },
    get lastToolFeedback() {
      return i(Ha);
    },
    setLastToolFeedback(t) {
      C(Ha, t, true);
    }
  }, gf = "" + new URL("../assets/all.BfktESpU.png", import.meta.url).href;
  var Jb = ne('<canvas class="tileview-canvas svelte-1ogsnyu" tabindex="0"></canvas>'), Qb = ne('<div class="renderer-problem svelte-1ogsnyu" role="alert"> </div>'), Zb = ne("<!> <!>", 1);
  function ew(t, e) {
    _t(e, true);
    const n = {
      ...Xo
    }, r = [
      {
        url: gf,
        tileCount: 960,
        tilesPerSet: 960,
        rowsPerSet: 32
      }
    ], s = 16, o = 16;
    let l = J(null);
    const u = new oc("TileView.svelte:");
    let f = null, h = J(null);
    function v(F) {
      switch ((F ?? "").toLowerCase()) {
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
    function g(F) {
      return F.addEventListener("wheel", Cn, {
        passive: false
      }), {
        destroy: () => F.removeEventListener("wheel", Cn)
      };
    }
    let y = J(0), k = null, A = null, m = null, E = false, R = false, S = J(false), O = J(null), M = null, I = false, N = false, U = J(false);
    function W(F) {
      return F instanceof Tl || F instanceof xl || F instanceof $d ? F : null;
    }
    let me = true, ye = 0, _e2 = null, re = false, ve = null;
    function le(F, H) {
      if (!re || !ve) return [
        F,
        H
      ];
      const pe = F - ve[0], Te = H - ve[1];
      return Math.abs(pe) >= Math.abs(Te) ? [
        F,
        ve[1]
      ] : [
        ve[0],
        H
      ];
    }
    function ee(F) {
      if (!re || !Se) return F;
      const H = F[0] - Se[0], pe = F[1] - Se[1];
      return Math.abs(H) >= Math.abs(pe) ? [
        F[0],
        Se[1]
      ] : [
        Se[0],
        F[1]
      ];
    }
    let ke = J(false), K = [
      0,
      0
    ], de = [
      0,
      0
    ], Se = [
      0,
      0
    ], Pe = false, ge = false, Y = false, ae = false, xe = false, Me = false, ue = 0.05, Fe = null, je = 1e3 / 60, Ye = [], Q = null, B = 0;
    const oe = {};
    let G = null, Ne = null, Oe = "";
    function it(F) {
      if (!i(l)) return [
        0,
        0
      ];
      const H = i(l).getBoundingClientRect();
      return [
        F.clientX - H.left,
        F.clientY - H.top
      ];
    }
    function V(F) {
      !m || !i(S) || !M || (Fr(m, false), K = it(F), re = F.ctrlKey, F.shiftKey !== i(ke) && C(ke, F.shiftKey, true), bb(m, M, ee(K)), Ot(), dt(), Be());
    }
    let te = 0, q = 0;
    function Ue() {
      if (!i(l)) return {
        vx: 0,
        vy: 0
      };
      const F = i(l).getBoundingClientRect();
      return zv(K[0], K[1], F.width, F.height);
    }
    function Be() {
      if (te || !(I || i(S)) || !m) return;
      const F = Ue();
      !F.vx && !F.vy || (q = performance.now(), te = requestAnimationFrame(De));
    }
    function De(F) {
      if (te = 0, !(I || i(S)) || !m) return;
      const H = Ue();
      if (re && i(S) && Se && (Math.abs(K[0] - Se[0]) >= Math.abs(K[1] - Se[1]) ? H.vy = 0 : H.vx = 0), !H.vx && !H.vy) return;
      const pe = Math.min(0.05, Math.max(0, (F - q) / 1e3));
      q = F, Fr(m, false);
      const Te = ks(m);
      if (Te > 0) {
        const nt = i(S) ? -1 : 1;
        m.panBy(nt * H.vx * pe / Te, nt * H.vy * pe / Te), i(S) ? M = m.viewport.screenToWorldTile(K) : (de = nn(), Rt.setHoverTile(de), _n(de[0], de[1])), Ot(), dt();
      }
      te = requestAnimationFrame(De);
    }
    function Ge(F) {
      i(S) && (F && i(O) !== null && F.button !== i(O) || (C(S, false), C(O, null), M = null, window.removeEventListener("mousemove", V), window.removeEventListener("mouseup", Ge), dt()));
    }
    function Xe() {
      window.addEventListener("mousemove", V), window.addEventListener("mouseup", Ge);
    }
    function X() {
      return {
        source: "keyboard",
        simulator: G,
        tileRenderer: m,
        tileLayersLength: r.length,
        args: {}
      };
    }
    function Ee() {
      return Pe || ge || Y || ae;
    }
    function We(F) {
      const H = {};
      return Pe && oe.left != null && (H.left = F - oe.left), ge && oe.right != null && (H.right = F - oe.right), Y && oe.up != null && (H.up = F - oe.up), ae && oe.down != null && (H.down = F - oe.down), H;
    }
    function qe(F, H = performance.now()) {
      if (!m || !G || F <= 0) return false;
      const pe = We(H);
      if (Object.keys(pe).length === 0) return false;
      Fr(m, false);
      const Te = ks(m);
      if (Te <= 0) return false;
      const { screenDx: nt, screenDy: Je } = Uv(pe, F, n);
      return nt === 0 && Je === 0 ? false : (m.panBy(nt / Te, Je / Te), Ot(), dt(), true);
    }
    function ot(F) {
      if (!Ee() || !m || !G) {
        Q = null, B = 0;
        return;
      }
      Q = requestAnimationFrame(ot);
      const H = B;
      B = F, !(H <= 0) && qe(Math.min((F - H) / 1e3, 0.05), F);
    }
    function et() {
      typeof window > "u" || Q === null && (B = 0, Q = requestAnimationFrame(ot));
    }
    function Ae() {
      Q !== null && typeof window < "u" && (cancelAnimationFrame(Q), Q = null), B = 0;
    }
    function Ie(F) {
      Ft();
      const H = performance.now();
      oe[F] = H, qe(1 / 60, H), et();
    }
    function tt(F) {
      delete oe[F], Ee() || Ae();
    }
    function qt(F) {
      Ye.indexOf(F) < 0 && Ye.push(F), Fe === null && (Fe = setInterval(on, je));
    }
    function yt(F) {
      F === null ? Ye = [] : Ye.indexOf(F) >= 0 && Ye.splice(Ye.indexOf(F), 1), Ye.length === 0 && Fe !== null && (clearInterval(Fe), Fe = null);
    }
    function on() {
      if (!m || !G) return;
      const F = X();
      xe && jt.dispatch("view.zoom-in", F), Me && jt.dispatch("view.zoom-out", F);
    }
    function Ot() {
      const F = m == null ? void 0 : m.viewport;
      if (!F) return;
      const H = `${F.panX},${F.panY},${F.zoom},${F.screenWidth},${F.screenHeight},${F.screenZoomFactor}`;
      if (H === Oe) return;
      Oe = H;
      const pe = m ? ks(m) : 0;
      pe > 0 && se.setMapView(F.panX, F.panY, F.screenWidth / pe, F.screenHeight / pe), se.bumpMapCameraRevision();
    }
    Xb(), pt(() => {
      se.mapRevision, R && m && dt();
    });
    async function Kt(F) {
      var _a2, _b2;
      const H = G == null ? void 0 : G.micropolisengine;
      if (!H || !G) return null;
      let pe = [
        ...F
      ];
      for (; pe.length && i(l); ) {
        const Te = zd(i(l), {
          prefer: pe
        });
        if (Te == null) {
          console.warn(`TileView.svelte: this browser offers none of ${pe.join(", ")}`);
          break;
        }
        try {
          return await Te.renderer.initialize(i(l), Te.context, G.mapData, G.mopData, H.WORLD_W, H.WORLD_H, s, o, r), {
            renderer: Te.renderer,
            backend: Te.backend,
            webglContext: Te.webglContext
          };
        } catch (nt) {
          const Je = pe.slice(pe.indexOf(Te.backend) + 1);
          console.warn(`TileView.svelte: the ${Te.backend} renderer did not start${Je.length ? `, trying ${Je[0]}` : ""}:`, nt), (_b2 = (_a2 = Te.renderer).destroy) == null ? void 0 : _b2.call(_a2), pe = Je, C(y, i(y) + 1), await _i();
        }
      }
      return null;
    }
    function ut(F, H, pe) {
      m = F, A = H, k = pe, console.log(`TileView.svelte: using ${H} tile renderer`), fi.backend = H, fi.forced = f !== null, F.zoomMin = 1 / 64;
      const Te = W(F);
      Te && (Te.onNeedsRender = () => dt()), (F instanceof Tl || F instanceof xl) && (F.onFailure = (nt) => void mn(F, H, nt), F.failure !== null && mn(F, H, F.failure)), G && jt.setDefaultContext({
        simulator: G,
        tileRenderer: F
      });
    }
    let dn = false;
    async function mn(F, H, pe) {
      var _a2;
      if (!(dn || F !== m)) {
        dn = true;
        try {
          const Te = Ke(), nt = F.tileLayer;
          R = false, m = null, (_a2 = F.destroy) == null ? void 0 : _a2.call(F);
          const Je = f ? [] : mo.slice(mo.indexOf(H) + 1);
          if (console.warn(`TileView.svelte: the ${H} renderer failed (${pe})${Je.length ? `; moving to ${Je[0]}` : ""}`), !Je.length) {
            C(h, `The ${H} renderer stopped working: ${pe}`);
            return;
          }
          C(y, i(y) + 1), await _i();
          const Dt = await Kt(Je);
          if (!Dt) {
            C(h, `The ${H} renderer stopped working, and no other would start. (${pe})`), console.error(`TileView.svelte: no renderer would start after ${H} failed`);
            return;
          }
          ut(Dt.renderer, Dt.backend, Dt.webglContext), Dt.renderer.tileLayer = nt, Te && (Dt.renderer.zoomTo(Te.zoom), Dt.renderer.panTo(Te.panX, Te.panY)), R = true, Nt(), dt(), ct();
        } finally {
          dn = false;
        }
      }
    }
    async function fn(F) {
      var _a2;
      console.log("TileView.svelte: initialize:", "micropolisSimulator:", F), G = F;
      const H = F;
      if (lb(() => H.ticks), !G || !i(l)) return;
      if (E && m) {
        console.log("TileView.svelte: initialize skipped (already initialized)"), Nt();
        return;
      }
      if (i(l) == null) {
        console.log("TileView.svelte: initialize: canvasGL is null!");
        return;
      }
      const pe = v(new URLSearchParams(location.search).get("renderer"));
      f = pe;
      const Te = pe ? [
        pe
      ] : mo, nt = new URLSearchParams(location.search), Je = (Qt, En) => {
        if (!nt.has(Qt)) return En;
        const Xn = nt.get(Qt);
        return Xn !== "0" && Xn !== "off" && Xn !== "false";
      }, Dt = Je("pointer", true), bt = Je("ghost", false);
      me = Je("ants", true);
      const Bt = G.micropolisengine;
      if (!Bt) return;
      const Ut = await Kt(Te);
      if (!Ut || !i(l)) {
        const Qt = pe ? `?renderer=${pe} was asked for, and this browser can't run it.` : "This browser offers none of WebGPU, WebGL 2 or a 2D canvas.";
        console.error(`TileView.svelte: no map renderer: ${Qt}`), C(h, Qt, true);
        return;
      }
      if (ut(Ut.renderer, Ut.backend, Ut.webglContext), C(U, Dt && W(Ut.renderer) !== null, true), bt) {
        const Qt = Math.floor(Bt.WORLD_W / 2), En = Math.floor(Bt.WORLD_H / 2);
        Cr = [
          {
            tileX: Qt + 3,
            tileY: En - 1,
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
      if (R = true, Ut.renderer.panTo(Bt.WORLD_W * 0.5, Bt.WORLD_H * 0.5), Ut.renderer.zoomTo(1), Ut.renderer.tileLayer = 0, G.setTileSet(Vm()), se.registerEarthquake((Qt) => vn(Qt)), se.registerMapCamera({
        get: Ke,
        set: wt
      }), se.registerMapPan((Qt, En, Xn) => {
        Xn ? gn(Qt, En) : (Ft(), m == null ? void 0 : m.panTo(Qt, En), dt());
      }), E = true, Nt(), ct(), typeof document < "u") {
        const Qt = () => {
          const En = document.hidden;
          G && G.setPaused(En), En || requestAnimationFrame(() => {
            Nt(), dt();
          });
        };
        document.addEventListener("visibilitychange", Qt);
      }
      const Mn = (_a2 = i(l)) == null ? void 0 : _a2.parentElement;
      Mn && typeof ResizeObserver < "u" ? (Ne = new ResizeObserver((Qt) => {
        requestAnimationFrame(Nt);
      }), Ne.observe(Mn), console.log("TileView.svelte: ResizeObserver attached to parent."), requestAnimationFrame(Nt)) : (console.warn("TileView.svelte: ResizeObserver not supported or parentElement not found. Falling back to window resize."), typeof window < "u" && window.addEventListener("resize", kn), requestAnimationFrame(Nt));
    }
    function dt() {
      if (!R || !m || !G || !G.syncMapViews()) return;
      m.mapData = G.mapData, m.mopData = G.mopData;
      const F = W(m);
      F && ft(F);
      try {
        const H = jr();
        H && (m.panX += H[0], m.panY += H[1]), m.render(), H && (m.panX -= H[0], m.panY -= H[1]), Ot(), F && F.animating() && !ye && (ye = requestAnimationFrame(() => {
          ye = 0, dt();
        }));
      } catch (H) {
        u.report(`render failed: ${H instanceof Error ? H.message : String(H)}`);
      }
    }
    let zt = 0, wn = 0, an = 0, zn = 0;
    function vn(F = 600) {
      if (F <= 0) {
        zt = 0;
        return;
      }
      zt = performance.now(), wn = lf(F), an = df(F), zn || (zn = requestAnimationFrame(at));
    }
    function at() {
      zn = 0, m && Rt.hoverTile !== null && !i(S) && (de = nn(), Rt.setHoverTile(de), I && _n(de[0], de[1])), dt(), performance.now() - zt < an * 1e3 && (zn = requestAnimationFrame(at));
    }
    let $e = 0;
    function Ft() {
      $e && cancelAnimationFrame($e), $e = 0;
    }
    function gn(F, H) {
      if (!m) return;
      Ft();
      const pe = m.panX, Te = m.panY, nt = ks(m) || 1, Je = Math.hypot(F - pe, H - Te) * nt / Math.max(1, Math.min(m.viewport.screenWidth, m.viewport.screenHeight)), Dt = Math.max(350, Math.min(1400, 350 + 450 * Math.sqrt(Je))), bt = performance.now(), Bt = () => {
        if (!m) return;
        const Ut = Math.min(1, (performance.now() - bt) / Dt), Mn = Ut < 0.5 ? 4 * Ut * Ut * Ut : 1 - (-2 * Ut + 2) ** 3 / 2;
        m.panTo(pe + (F - pe) * Mn, Te + (H - Te) * Mn), dt(), $e = Ut < 1 ? requestAnimationFrame(Bt) : 0;
      };
      $e = requestAnimationFrame(Bt);
    }
    function nn() {
      const F = m.viewport.screenToWorldTile(K), H = jr();
      return H ? [
        F[0] + H[0],
        F[1] + H[1]
      ] : F;
    }
    function jr() {
      if (!zt || !m) return null;
      const F = (performance.now() - zt) / 1e3;
      if (F >= an) return zt = 0, null;
      const H = ks(m), pe = ff(F, wn, 0, an);
      return H <= 0 || !pe ? null : [
        pe[0] / H,
        pe[1] / H
      ];
    }
    let Cr = [], ds = [];
    function fs(F, H = []) {
      Cr = F, ds = H, dt();
    }
    function z() {
      return i(U);
    }
    let he = false;
    function ze(F) {
      he = F, dt();
    }
    function lt() {
      return W(m) !== null;
    }
    function ft(F) {
      var _a2;
      const H = F.overlays;
      H.sprites = Ky(ki(), {
        worldPixelToDevice: (bt, Bt) => F.worldPixelToDevice(bt, Bt),
        devicePixelsPerTile: () => F.devicePixelsPerTile(),
        tileWidth: s
      });
      const pe = Cr.map((bt) => ({
        march: 8,
        ...bt
      })), Te = Rt.hoverTile, nt = Rt.activeToolId;
      if (Te && !i(S) && !i(ke)) {
        const bt = Lo(Te[0], Te[1], nt), Ut = (((_a2 = Ci[nt]) == null ? void 0 : _a2.cost) ?? 0) > se.totalFunds ? Cm : {};
        H.tileCursors = [
          ...pe,
          {
            tileX: bt.x,
            tileY: bt.y,
            tilesW: bt.w,
            tilesH: bt.h,
            tool: nt,
            pressed: N,
            ...N ? {
              throb: 1
            } : {},
            ...me ? {
              march: 8
            } : {},
            ...Ut
          }
        ];
      } else H.tileCursors = pe;
      const Je = F.backingStoreScale(), Dt = ds.map((bt) => ({
        ...bt,
        x: bt.x * Je,
        y: bt.y * Je
      }));
      H.pointers = i(U) && Te && !he ? [
        ...Dt,
        {
          x: K[0] * Je,
          y: K[1] * Je,
          shape: i(S) ? "hand" : i(ke) ? "open-hand" : "arrow"
        }
      ] : Dt;
    }
    pt(() => {
      ki(), vr(() => {
        W(m) && dt();
      });
    });
    function Ke() {
      return m ? {
        panX: m.panX,
        panY: m.panY,
        zoom: m.zoom
      } : null;
    }
    function wt(F) {
      m && (m.zoomTo(F.zoom), m.panTo(F.panX, F.panY), dt());
    }
    function St() {
      return m && Fr(m, false), (m == null ? void 0 : m.viewport) ?? null;
    }
    function Nt() {
      if (!i(l) || !m) return;
      const F = i(l).getBoundingClientRect(), H = F.width, pe = F.height, Te = window.devicePixelRatio || 1, nt = Math.round(H * Te), Je = Math.round(pe * Te);
      if (i(l).width !== nt || i(l).height !== Je || nt < 100 || Je < 100) {
        const Dt = Math.max(nt, 100), bt = Math.max(Je, 100);
        if (i(l).width = Dt, i(l).height = bt, console.log(`TileView.svelte: Resized canvas drawing buffer to ${i(l).width}x${i(l).height}`), k && k.viewport(0, 0, i(l).width, i(l).height), A === "canvas") {
          const Ut = i(l).getContext("2d");
          Ut && (m.context = Ut);
        }
        const Bt = H > 0 ? i(l).width / H : Te;
        m.setScreenSize(H, pe, Bt, true), dt();
      } else {
        const Dt = H > 0 ? i(l).width / H : Te;
        m.setScreenSize(H, pe, Dt, true), dt();
      }
    }
    function xt(F) {
      K = it(F), re = F.ctrlKey, F.shiftKey !== i(ke) && C(ke, F.shiftKey, true), m != null && (Fr(m, false), de = nn(), Rt.setHoverTile(de));
    }
    function _n(F, H) {
      if (!(G == null ? void 0 : G.micropolis)) return;
      _e2 || (ve = [
        Math.floor(F),
        Math.floor(H)
      ]);
      const [pe, Te] = le(Math.floor(F), Math.floor(H));
      if ((_e2 == null ? void 0 : _e2[0]) === pe && _e2[1] === Te) return;
      const nt = Rt.activeToolId, Je = _e2 ? _g(_e2, [
        pe,
        Te
      ], rg(nt)) : [
        [
          pe,
          Te
        ]
      ];
      if (_e2 = [
        pe,
        Te
      ], !Je.length) return;
      const Dt = G;
      (async () => {
        let bt = false, Bt = null;
        for (const [Ut, Mn] of Je) {
          const Qt = await jt.dispatch("tool.apply", {
            source: "pointer",
            simulator: Dt,
            tileRenderer: m,
            args: {
              tool: nt,
              x: Ut,
              y: Mn
            }
          });
          Qt.message ? Bt = Qt.message : Qt.handled !== false && (bt = true);
        }
        Rt.setLastToolFeedback(bt ? null : Bt), bt ? pg(nt) : Bt && Zd(), se.poke.bumpMap();
      })();
    }
    function b(F) {
      return F === 1 || F === 2 && !e.onpie;
    }
    function Tt(F) {
      return i(ke) || b(F.button) || F.button === 0 && F.shiftKey;
    }
    function hn(F) {
      if (m) {
        if (Ft(), xt(F), F.button === 2 && e.onpie && !F.shiftKey) {
          F.preventDefault(), e.onpie(F.clientX, F.clientY);
          return;
        }
        if (Tt(F)) {
          F.preventDefault(), Fr(m, false), C(S, true), C(O, F.button, true), Se = K, m.panX, m.panY, M = m.viewport.screenToWorldTile(K), Xe();
          return;
        }
        F.button === 0 && (_e2 = null, I = true, N = true, _n(de[0], de[1]), dt());
      }
    }
    function Hn(F) {
      m && (xt(F), !i(S) && (I && F.buttons & 1 && (_n(de[0], de[1]), Be()), W(m) && dt()));
    }
    function qn(F) {
      i(S) && Ge(F), F.button === 0 && (I = false, N = false, _e2 = null, dt());
    }
    function yn(F) {
      if (!G || !G.micropolis || !m || !G) return;
      const H = F.key;
      if (H === "Shift" && (C(ke, true), dt()), H === "Control" && (re = true), H.length === 1 && !F.ctrlKey && !F.metaKey && !F.altKey) {
        const pe = Zv[H.toLowerCase()];
        if (pe) {
          Rt.setActiveTool(pe);
          return;
        }
      }
      switch (H) {
        case " ":
          F.preventDefault(), jt.dispatchShortcut(Lu(F), Yt(F));
          break;
        case "ArrowLeft":
          Pe || (Pe = true, Ie("left"));
          break;
        case "ArrowRight":
          ge || (ge = true, Ie("right"));
          break;
        case "ArrowUp":
          Y || (Y = true, Ie("up"));
          break;
        case "ArrowDown":
          ae || (ae = true, Ie("down"));
          break;
        case ",":
          xe || (xe = true, jt.dispatch("view.zoom-in", X()), qt(H));
          break;
        case ".":
          Me || (Me = true, jt.dispatch("view.zoom-out", X()), qt(H));
          break;
        case "+":
          F.preventDefault(), jt.dispatch("tile-layer.next", Yt(F));
          break;
        case "_":
          F.preventDefault(), jt.dispatch("tile-layer.previous", Yt(F));
          break;
        default:
          jt.dispatchShortcut(Lu(F), Yt(F));
          break;
      }
    }
    function Yt(F, H = {}) {
      return {
        source: "keyboard",
        event: F,
        target: F.target,
        simulator: G,
        tileRenderer: m,
        tileLayersLength: r.length,
        args: H
      };
    }
    function Yn(F) {
      const H = F.key;
      switch (H === "Shift" && (C(ke, false), dt()), H === "Control" && (re = false), H) {
        case "ArrowLeft":
          Pe = false, tt("left");
          break;
        case "ArrowRight":
          ge = false, tt("right");
          break;
        case "ArrowDown":
          ae = false, tt("down");
          break;
        case "ArrowUp":
          Y = false, tt("up");
          break;
        case ",":
          xe = false, yt(H);
          break;
        case ".":
          Me = false, yt(H);
          break;
      }
    }
    function Cn(F) {
      if (!m || !G) return;
      F.preventDefault(), F.stopPropagation();
      const pe = 1 + (F.deltaY > 0 ? -ue : ue);
      m.zoomBy(pe), G.render();
    }
    function Rr(F) {
      G && G.setTileSet(F);
    }
    function fr(F) {
      !m || !G || (m.tileLayer = F, G.render());
    }
    function ct() {
      i(l) && document.activeElement !== i(l) && i(l).focus();
    }
    function qr(F) {
      if (F.rotationRate) {
        const { alpha: H, beta: pe, gamma: Te } = F.rotationRate;
        console.log(`TileView: handleDeviceMotion: event: ${F} alpha: ${H} beta: ${pe} gamma: ${Te}`);
      }
    }
    Pr(() => {
      if (console.log("TileView.svelte: onMount"), typeof window < "u" && (window.addEventListener("devicemotion", qr, false), i(l))) {
        const F = i(l);
        F.addEventListener("mouseenter", () => {
          F.focus();
        });
      }
    }), tc(() => {
      if (console.log("TileView.svelte: onDestroy"), yt(null), Ae(), typeof window < "u") {
        if (window.removeEventListener("mousemove", V), window.removeEventListener("mouseup", Ge), window.removeEventListener("devicemotion", qr), i(l)) {
          const F = i(l);
          F.removeEventListener("wheel", Cn), F.removeEventListener("mouseenter", () => {
            F.focus();
          });
        }
        window.removeEventListener("resize", kn);
      }
      E = false, R = false, m = null, Ne && (Ne.disconnect(), console.log("TileView.svelte: ResizeObserver disconnected."));
    });
    function kn() {
      requestAnimationFrame(Nt);
    }
    var Yr = {
      initialize: fn,
      render: dt,
      shake: vn,
      setRemoteCursors: fs,
      drawsPointer: z,
      liftPointer: ze,
      drawsOverlays: lt,
      getView: Ke,
      setView: wt,
      getMapViewport: St,
      trackMouse: xt,
      onmousedown: hn,
      onmousemove: Hn,
      onmouseup: qn,
      onkeydown: yn,
      onkeyup: Yn,
      onwheel: Cn,
      setTileSet: Rr,
      setTileLayer: fr,
      refocusCanvas: ct
    }, Gn = Zb(), yr = vt(Gn);
    Lm(yr, () => i(y), (F) => {
      var H = Jb();
      let pe;
      Vn(H, (Te) => g == null ? void 0 : g(Te)), sn(H, (Te) => C(l, Te), () => i(l)), fe((Te) => pe = Mt(H, "", pe, Te), [
        () => ({
          cursor: i(U) ? "none" : sg(Rt.activeToolId, i(S), i(ke))
        })
      ]), ie("mousedown", H, hn), ie("mousemove", H, Hn), ie("mouseup", H, qn), ie("keydown", H, yn), ie("keyup", H, Yn), Tn("mouseleave", H, () => {
        i(S) || (I = false, N = false, _e2 = null, Rt.setHoverTile(null), dt());
      }), ie("contextmenu", H, (Te) => Te.preventDefault()), j(F, H);
    });
    var Ys = x(yr, 2);
    {
      var hs = (F) => {
        var H = Qb(), pe = T(H, true);
        _(H), fe(() => Z(pe, i(h))), j(F, H);
      };
      Le(Ys, (F) => {
        i(h) && F(hs);
      });
    }
    return j(t, Gn), kt(Yr);
  }
  tn([
    "mousedown",
    "mousemove",
    "mouseup",
    "keydown",
    "keyup",
    "contextmenu"
  ]);
  const Ol = "micropolis-tools-shown", Fl = "micropolis-tools-width", Nr = 110, yf = 360;
  function tw() {
    var _a2;
    try {
      return ((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Ol)) !== "0";
    } catch {
      return true;
    }
  }
  function nw() {
    var _a2;
    try {
      const t = Number((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Fl));
      return Number.isFinite(t) && t > 0 ? Math.max(Nr, Math.min(yf, t)) : null;
    } catch {
      return null;
    }
  }
  const rn = It({
    shown: tw(),
    width: nw()
  });
  function Ss(t) {
    rn.width = t === null ? null : Math.round(Math.max(Nr, Math.min(yf, t)));
    try {
      rn.width === null ? localStorage.removeItem(Fl) : localStorage.setItem(Fl, String(rn.width));
    } catch {
    }
  }
  function vo() {
    rn.shown = !rn.shown;
    try {
      rn.shown ? localStorage.removeItem(Ol) : localStorage.setItem(Ol, "0");
    } catch {
    }
  }
  let bf = null;
  function Vu(t) {
    bf = t;
  }
  function ju(t, e) {
    bf == null ? void 0 : bf(t, e);
  }
  var rw = ne('<span class="ghost svelte-1r4g0cb" aria-hidden="true"> </span>'), sw = ne('<span class="afterimage svelte-1r4g0cb" data-part="afterimage"><!> <span class="now svelte-1r4g0cb"> </span></span>');
  function Nl(t, e) {
    _t(e, true);
    let n = At(e, "ghosts", 19, () => []), r = At(e, "linger", 3, 240), s = J(It([])), o = J(0), l = null, u = 0;
    pt(() => {
      const k = e.value, A = n();
      if (l !== null && l !== k) {
        const m = performance.now(), E = [
          l,
          ...A
        ].filter((S) => S !== k), R = vr(() => i(s).filter((S) => m - S.at < r()));
        C(s, [
          ...R,
          ...E.map((S) => ({
            text: S,
            at: m,
            id: u++
          }))
        ], true);
      }
      l = k;
    }), pt(() => {
      if (!i(s).length) return;
      let k = requestAnimationFrame(function A(m) {
        C(o, m, true), i(s).some((E) => m - E.at < r()) ? k = requestAnimationFrame(A) : C(s, [], true);
      });
      return () => cancelAnimationFrame(k);
    });
    const f = (k) => Math.max(0, 1 - (i(o) - k.at) / r());
    var h = sw(), v = T(h);
    rt(v, 17, () => i(s), (k) => k.id, (k, A) => {
      var m = rw();
      let E;
      var R = T(m, true);
      _(m), fe((S) => {
        E = Mt(m, "", E, S), Z(R, i(A).text);
      }, [
        () => ({
          "--fade": f(i(A))
        })
      ]), j(k, m);
    });
    var g = x(v, 2), y = T(g, true);
    _(g), _(h), fe(() => Z(y, e.value)), j(t, h), kt();
  }
  var iw = ne('<span class="date svelte-12d2vi7" data-part="date"><!> <!></span>');
  function ow(t, e) {
    _t(e, true);
    let n = At(e, "monthNames", 3, Iv), r = At(e, "linger", 3, 240), s = null;
    const o = we(() => {
      const v = {
        month: e.month,
        year: e.year
      }, g = s ? Ov(s, v) : {
        months: [],
        years: []
      };
      return s = v, g;
    }), l = (v) => n()[(v % 12 + 12) % 12] ?? "";
    var u = iw(), f = T(u);
    {
      let v = we(() => l(e.month)), g = we(() => i(o).months.map(l));
      Nl(f, {
        get value() {
          return i(v);
        },
        get ghosts() {
          return i(g);
        },
        get linger() {
          return r();
        }
      });
    }
    var h = x(f, 2);
    {
      let v = we(() => String(e.year)), g = we(() => i(o).years.map(String));
      Nl(h, {
        get value() {
          return i(v);
        },
        get ghosts() {
          return i(g);
        },
        get linger() {
          return r();
        }
      });
    }
    _(u), j(t, u), kt();
  }
  var aw = ne('<div class="gauge svelte-14mg002" role="meter"><div class="track svelte-14mg002"><div class="bar svelte-14mg002"></div> <div class="zero svelte-14mg002"></div></div> <span class="key svelte-14mg002"> </span></div>'), lw = ne('<div data-panel-body="demand"></div>');
  function wf(t, e) {
    _t(e, true);
    let n = At(e, "compact", 3, false);
    const r = we(() => {
      var _a2, _b2;
      se.demandR, se.demandC, se.demandI, se.cityTime;
      const u = ((_b2 = (_a2 = se.attachedSimulator) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.getDemands()) ?? {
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
    var s = lw();
    let o;
    rt(s, 21, () => i(r), (l) => l.key, (l, u) => {
      var f = aw();
      ce(f, "aria-valuemin", -100), ce(f, "aria-valuemax", 100);
      var h = T(f), v = T(h);
      let g;
      en(2), _(h);
      var y = x(h, 2), k = T(y, true);
      _(y), _(f), fe((A, m) => {
        ce(f, "aria-label", `${i(u).name ?? ""} demand`), ce(f, "aria-valuenow", A), g = Mt(v, "", g, m), Z(k, i(u).key);
      }, [
        () => Math.round(i(u).value * 100),
        () => ({
          background: i(u).colour,
          height: `${Math.abs(i(u).value) * 50}%`,
          bottom: i(u).value >= 0 ? "50%" : `${50 - Math.abs(i(u).value) * 50}%`
        })
      ]), j(l, f);
    }), _(s), fe(() => o = Ze(s, 1, "demand svelte-14mg002", null, o, {
      compact: n()
    })), j(t, s), kt();
  }
  const Bo = It({
    open: false
  });
  function _f() {
    Bo.open = !Bo.open;
  }
  const Pn = It({
    text: "",
    x: 0,
    y: 0,
    below: 0
  });
  function Zs() {
    Pn.text = "";
  }
  function Qn(t, e) {
    let n = e;
    const r = () => {
      const s = t.getBoundingClientRect();
      Pn.text = n, Pn.x = s.left + s.width / 2, Pn.y = s.bottom + 6, Pn.below = s.top;
    };
    return t.addEventListener("pointerenter", r), t.addEventListener("pointerleave", Zs), t.addEventListener("pointerdown", Zs), {
      update(s) {
        n = s, Pn.text && r();
      },
      destroy() {
        t.removeEventListener("pointerenter", r), t.removeEventListener("pointerleave", Zs), t.removeEventListener("pointerdown", Zs), Zs();
      }
    };
  }
  const Dl = [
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
    "jukebox",
    "egg",
    "about"
  ], cw = (t) => typeof t == "string" && Dl.includes(t), kf = "micropolis-stack", xs = 220, uw = 640;
  function Bl() {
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
          panel: "jukebox",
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
  function Sf(t) {
    const e = Bl();
    if (!t || typeof t != "object") return e;
    const n = t;
    if (n.format !== "micropolis-stack") return e;
    const r = /* @__PURE__ */ new Set(), s = [];
    for (const o of Array.isArray(n.entries) ? n.entries : []) {
      if (!o || !cw(o.panel) || r.has(o.panel)) continue;
      r.add(o.panel);
      const l = typeof o.height == "number" ? Af(o.height) : void 0;
      s.push(l === void 0 ? {
        panel: o.panel,
        open: !!o.open
      } : {
        panel: o.panel,
        open: !!o.open,
        height: l
      });
    }
    return Dl.forEach((o, l) => {
      if (r.has(o)) return;
      const u = Dl.slice(0, l).reverse().find((h) => r.has(h)), f = u ? s.findIndex((h) => h.panel === u) + 1 : s.length;
      s.splice(f, 0, {
        panel: o,
        open: false
      }), r.add(o);
    }), {
      ...e,
      name: typeof n.name == "string" ? n.name : e.name,
      shown: typeof n.shown == "boolean" ? n.shown : e.shown,
      width: typeof n.width == "number" ? xf(n.width) : e.width,
      entries: s
    };
  }
  const xf = (t) => Math.round(Math.max(xs, Math.min(uw, t))), Tf = 40, Ef = 2e3, Af = (t) => Math.round(Math.max(Tf, Math.min(Ef, t)));
  function dw() {
    var _a2;
    try {
      const t = (_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(kf);
      return t ? Sf(JSON.parse(t)) : Bl();
    } catch {
      return Bl();
    }
  }
  const ht = It(dw()), Uo = It({
    panel: null,
    at: 0
  });
  function us() {
    var _a2;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem(kf, JSON.stringify(ht));
    } catch {
    }
  }
  function wc(t) {
    return ht.entries.find((e) => e.panel === t);
  }
  function Ei(t, e) {
    const n = wc(t);
    n && (n.open = e, us());
  }
  function ja(t) {
    const e = wc(t);
    e && Ei(t, !e.open);
  }
  function Ul(t, e) {
    const n = ht.entries.findIndex((r) => r.panel === t);
    if (n < 0) return -1;
    for (let r = n + e; r >= 0 && r < ht.entries.length; r += e) if (ht.entries[r].open) return r;
    return -1;
  }
  function qu(t, e) {
    const n = ht.entries.findIndex((o) => o.panel === t), r = Ul(t, e);
    if (n < 0 || r < 0) return;
    const [s] = ht.entries.splice(n, 1);
    ht.entries.splice(r, 0, s), us();
  }
  function es(t, e) {
    const n = wc(t);
    n && (e === null ? delete n.height : n.height = Af(e), us());
  }
  function Yu(t, e) {
    const n = ht.entries.findIndex((s) => s.panel === t);
    if (n < 0) return;
    const [r] = ht.entries.splice(n, 1);
    e === "top" ? ht.entries.unshift(r) : ht.entries.push(r), us();
  }
  function go(t) {
    ht.shown = t, us();
  }
  function to(t) {
    ht.width = xf(t), us();
  }
  function Ds(t) {
    ht.shown = true, Ei(t, true), Uo.panel = t, Uo.at = Date.now();
  }
  let $l = null;
  function Gu(t) {
    $l = t;
  }
  let Qr = null;
  const Xu = () => JSON.stringify({
    shown: ht.shown,
    entries: ht.entries
  });
  function fw(t, e) {
    if (Qr && Qr.key === t && Qr.after === Xu()) {
      const o = Qr;
      if (Qr = null, !o.shown) go(false);
      else if (o.opened.length) for (const l of o.opened) Ei(l, false);
      else $l == null ? void 0 : $l.set(o.scroll);
      return;
    }
    const n = ht.shown, r = ($l == null ? void 0 : $l.get()) ?? 0, s = e.filter((o) => {
      var _a2;
      return !((_a2 = ht.entries.find((l) => l.panel === o)) == null ? void 0 : _a2.open);
    });
    for (const o of e) Ds(o);
    Qr = {
      key: t,
      shown: n,
      opened: s,
      scroll: r,
      after: Xu()
    };
  }
  function hw() {
    Qr = null;
  }
  const pw = () => JSON.stringify(ht, null, 2);
  function mw(t) {
    const e = Sf(JSON.parse(t));
    Object.assign(ht, e), us();
  }
  const Mf = [
    "road",
    "police",
    "fire"
  ], vw = {
    road: 0,
    police: 1,
    fire: 2
  }, gw = {
    road: "Transportation",
    police: "Police",
    fire: "Fire"
  };
  let as = null, Ar = J(false), Li = J(0);
  function Ii() {
    var _a2;
    return ((_a2 = se.attachedSimulator) == null ? void 0 : _a2.micropolis) ?? null;
  }
  function yw() {
    se.budgetRevision, se.totalFunds, se.cityTax;
    const t = Ii(), e = (f) => {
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
    }, n = e("road"), r = e("police"), s = e("fire"), o = t ? Number(t.taxFund) : 0, l = t ? Number(t.totalFunds) : 0, u = o - n.granted - r.granted - s.granted;
    return {
      tax: (t == null ? void 0 : t.cityTax) ?? 0,
      road: n,
      police: r,
      fire: s,
      collected: o,
      cashFlow: u,
      previous: l - (i(Ar) ? u : 0),
      current: l,
      auto: (t == null ? void 0 : t.autoBudget) ?? true,
      waiting: i(Ar)
    };
  }
  function _c(t) {
    Ii() && (se.poke.setCityTax(Math.max(0, Math.min(20, Math.round(t)))), Wt(Li));
  }
  function Pf(t, e) {
    const n = Ii();
    n && (n.setFundingPercent(vw[t], Math.max(0, Math.min(1, e))), Wt(Li));
  }
  function bw(t) {
    Ii() && (se.poke.setAutoBudget(t), Wt(Li));
  }
  function ww() {
    const t = se.attachedSimulator;
    t && as && !as.wasPaused && t.setPaused(false), se.syncFromEngine();
  }
  function Cf() {
    i(Ar) && (C(Ar, false), se.clearBudgetModalRequest(), ww(), as = null, Wt(Li));
  }
  function _w() {
    if (!(!i(Ar) || !as)) {
      _c(as.tax);
      for (const t of Mf) Pf(t, as.percents[t]);
      Cf();
    }
  }
  function kw() {
    const t = Ii(), e = se.attachedSimulator;
    !t || !e || (i(Ar) || (as = {
      tax: t.cityTax,
      percents: {
        road: t.roadPercent,
        police: t.policePercent,
        fire: t.firePercent
      },
      wasPaused: e.paused
    }), C(Ar, true), queueMicrotask(() => {
      i(Ar) && (e.setPaused(true), se.syncFromEngine());
    }), Wt(Li));
  }
  function Sw() {
    return se.registerBudgetWait(kw), () => se.registerBudgetWait(null);
  }
  function xw() {
    return i(Ar);
  }
  var Tw = ne('<div class="scrub svelte-15fxgtu" role="group"><div class="scrub-head svelte-15fxgtu"><span> </span><span class="scrub-value svelte-15fxgtu"> </span></div> <input type="range" step="1" class="svelte-15fxgtu"/> <div class="scrub-ends svelte-15fxgtu"><span> </span><span> </span></div></div>'), Ew = ne('<div class="hud-feedback svelte-15fxgtu"> </div>'), Aw = ne('<div data-shake="" aria-live="polite"><div class="hud-row hud-row-primary svelte-15fxgtu"><button type="button" class="hot hud-funds svelte-15fxgtu"><!></button> <span class="hud-date svelte-15fxgtu"><button type="button" class="hot svelte-15fxgtu"><!></button> \xB7 <button type="button" class="hot svelte-15fxgtu"> </button></span></div> <div class="hud-row hud-meta svelte-15fxgtu"><button type="button" class="hot hud-rci svelte-15fxgtu"><!></button> <button type="button" class="hot hud-tax svelte-15fxgtu"> </button> <button type="button"> </button> <button type="button" class="hot hud-help svelte-15fxgtu" aria-label="Keys and help">?</button></div> <!> <!></div>');
  function Mw(t, e) {
    _t(e, true);
    const n = we(() => se.totalFunds), r = we(() => `${se.cityMonth}/${se.cityYear} \xB7 ${se.cityName || "Micropolis"}`), s = we(() => se.simPaused ? "Paused" : Ws(se.speedId).label), o = we(() => `Tax: ${se.cityTax}%`);
    let l = J(null), u = J(null), f = J(false);
    const h = (Q, B) => {
      const oe = B == null ? void 0 : B.getBoundingClientRect();
      return !!oe && Q.clientX >= oe.left && Q.clientX <= oe.right && Q.clientY >= oe.top && Q.clientY <= oe.bottom;
    };
    pt(() => {
      const Q = (B) => {
        C(f, h(B, i(l)) || i(y) !== null, true);
      };
      return addEventListener("pointermove", Q, {
        passive: true
      }), () => removeEventListener("pointermove", Q);
    });
    const v = (...Q) => fw(`hud-${Q.join("+")}`, Q), g = 240;
    let y = J(null);
    const k = (Q) => Q === "tax" ? {
      min: 0,
      max: 20
    } : {
      min: 0,
      max: cr.length - 1
    }, A = (Q) => Q === "tax" ? se.cityTax : Math.max(0, cr.findIndex((B) => B.id === se.speedId));
    function m(Q, B) {
      if (Q === "tax") B !== se.cityTax && _c(B);
      else {
        const oe = cr[B];
        oe && oe.id !== se.speedId && jt.dispatch(`sim.speed.${oe.id}`, {
          source: "panel"
        });
      }
    }
    const E = we(() => i(y) ? A(i(y).kind) : 0), R = we(() => {
      var _a2;
      return i(y) ? i(y).kind === "tax" ? `${i(E)}%` : ((_a2 = cr[i(E)]) == null ? void 0 : _a2.label) ?? "" : "";
    });
    function S(Q, B) {
      if (Q.button !== 0) return;
      Q.preventDefault();
      const oe = Q.currentTarget;
      oe.setPointerCapture(Q.pointerId);
      const { min: G, max: Ne } = k(B), Oe = A(B), it = oe.getBoundingClientRect(), V = Math.max(4, Math.min(innerWidth - g - 4, Q.clientX - (Oe - G) / (Ne - G) * g));
      C(y, {
        kind: B,
        left: V,
        top: it.bottom + 6,
        startX: Q.clientX,
        start: Oe,
        dragging: true,
        moved: false
      }, true);
    }
    function O(Q) {
      var _a2;
      if (!((_a2 = i(y)) == null ? void 0 : _a2.dragging)) return;
      const { min: B, max: oe } = k(i(y).kind);
      Math.abs(Q.clientX - i(y).startX) > 3 && (i(y).moved = true);
      const G = Math.max(B, Math.min(oe, Math.round(i(y).start + (Q.clientX - i(y).startX) / g * (oe - B))));
      m(i(y).kind, G);
    }
    function M() {
      if (!i(y)) return;
      const { kind: Q, moved: B } = i(y);
      C(y, null), B || v(Q === "tax" ? "budget" : "speed");
    }
    function I(Q) {
      var _a2;
      !i(y) || i(y).dragging || ((_a2 = Q.target) == null ? void 0 : _a2.closest(".scrub, .hud-tax, .hud-speed")) || C(y, null);
    }
    function N(Q) {
      if (!i(y)) return;
      if (Q.key === "Escape") {
        C(y, null);
        return;
      }
      const B = Q.key === "ArrowRight" || Q.key === "ArrowUp" ? 1 : Q.key === "ArrowLeft" || Q.key === "ArrowDown" ? -1 : 0;
      if (!B) return;
      Q.preventDefault(), Q.stopPropagation();
      const { min: oe, max: G } = k(i(y).kind);
      m(i(y).kind, Math.max(oe, Math.min(G, A(i(y).kind) + B)));
    }
    var U = Aw();
    Tn("pointerdown", Hr, I), Tn("keydown", Hr, N, true);
    let W;
    var me = T(U), ye = T(me), _e2 = T(ye);
    {
      let Q = we(() => `$${i(n).toLocaleString()}`);
      Nl(_e2, {
        get value() {
          return i(Q);
        }
      });
    }
    _(ye), Vn(ye, (Q, B) => Qn == null ? void 0 : Qn(Q, B), () => "Money: click to see the Budget; click again to put it away");
    var re = x(ye, 2), ve = T(re), le = T(ve);
    ow(le, {
      get month() {
        return se.cityMonth;
      },
      get year() {
        return se.cityYear;
      }
    }), _(ve), Vn(ve, (Q, B) => Qn == null ? void 0 : Qn(Q, B), () => "The date: click to see the Graphs; click again to put them away");
    var ee = x(ve, 2), ke = T(ee, true);
    _(ee), Vn(ee, (Q, B) => Qn == null ? void 0 : Qn(Q, B), () => "The city: click to see how it is doing, its Evaluation; click again to put it away"), _(re), _(me);
    var K = x(me, 2), de = T(K), Se = T(de);
    wf(Se, {
      compact: true
    }), _(de), Vn(de, (Q, B) => Qn == null ? void 0 : Qn(Q, B), () => "Demand for residential, commercial and industrial zones: click to see the Demand panel");
    var Pe = x(de, 2), ge = T(Pe, true);
    _(Pe), Vn(Pe, (Q, B) => Qn == null ? void 0 : Qn(Q, B), () => "Tax: press and drag right for higher, left for lower. Click to see the Budget; click again to put it away");
    var Y = x(Pe, 2);
    let ae;
    var xe = T(Y, true);
    _(Y), Vn(Y, (Q, B) => Qn == null ? void 0 : Qn(Q, B), () => "Speed: press and drag right for faster, left for slower. Click to see the Speed panel; click again to put it away");
    var Me = x(Y, 2);
    sn(Me, (Q) => C(u, Q), () => i(u)), Vn(Me, (Q, B) => Qn == null ? void 0 : Qn(Q, B), () => "Keys and help (or press ?)"), _(K);
    var ue = x(K, 2);
    {
      var Fe = (Q) => {
        const B = we(() => k(i(y).kind));
        var oe = Tw();
        let G;
        var Ne = T(oe), Oe = T(Ne), it = T(Oe, true);
        _(Oe);
        var V = x(Oe), te = T(V, true);
        _(V), _(Ne);
        var q = x(Ne, 2);
        Lt(q);
        var Ue = x(q, 2), Be = T(Ue), De = T(Be, true);
        _(Be);
        var Ge = x(Be), Xe = T(Ge, true);
        _(Ge), _(Ue), _(oe), fe(() => {
          ce(oe, "aria-label", i(y).kind === "tax" ? "Tax rate" : "Speed"), G = Mt(oe, "", G, {
            left: `${i(y).left ?? ""}px`,
            top: `${i(y).top ?? ""}px`,
            width: "240px"
          }), Z(it, i(y).kind === "tax" ? "Tax" : "Speed"), Z(te, i(R)), ce(q, "min", i(B).min), ce(q, "max", i(B).max), Un(q, i(E)), ce(q, "aria-label", i(y).kind === "tax" ? "Tax rate" : "Speed"), Z(De, i(y).kind === "tax" ? "lower" : "slower"), Z(Xe, i(y).kind === "tax" ? "higher" : "faster");
        }), ie("input", q, (X) => i(y) && m(i(y).kind, Number(X.currentTarget.value))), j(Q, oe);
      };
      Le(ue, (Q) => {
        i(y) && Q(Fe);
      });
    }
    var je = x(ue, 2);
    {
      var Ye = (Q) => {
        var B = Ew(), oe = T(B, true);
        _(B), fe(() => Z(oe, Rt.lastToolFeedback)), j(Q, B);
      };
      Le(je, (Q) => {
        Rt.lastToolFeedback && Q(Ye);
      });
    }
    _(U), sn(U, (Q) => C(l, Q), () => i(l)), fe(() => {
      W = Ze(U, 1, "game-hud svelte-15fxgtu", null, W, {
        "beside-toggle": !rn.shown,
        "see-through": i(f)
      }), ce(re, "title", i(r)), Z(ke, se.cityName || "Micropolis"), Z(ge, i(o)), ae = Ze(Y, 1, "hot hud-speed svelte-15fxgtu", null, ae, {
        paused: se.simPaused
      }), Z(xe, i(s));
    }), ie("click", ye, () => v("budget")), ie("click", ve, () => v("graph")), ie("click", ee, () => v("evaluation")), ie("click", de, () => v("demand")), ie("pointerdown", Pe, (Q) => S(Q, "tax")), ie("pointermove", Pe, O), ie("pointerup", Pe, M), Tn("pointercancel", Pe, M), ie("pointerdown", Y, (Q) => S(Q, "speed")), ie("pointermove", Y, O), ie("pointerup", Y, M), Tn("pointercancel", Y, M), ie("click", Me, function(...Q) {
      _f == null ? void 0 : _f.apply(this, Q);
    }), j(t, U), kt();
  }
  tn([
    "click",
    "pointerdown",
    "pointermove",
    "pointerup",
    "input"
  ]);
  const Pw = [
    {
      title: "Tools",
      rows: hc.flatMap((t) => t.tools.filter((e) => e.shortcut).map((e) => ({
        keys: e.shortcut,
        action: Gd(e)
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
  var Cw = ne('<div class="help-row svelte-11f9ikf"><dt class="svelte-11f9ikf"><kbd class="svelte-11f9ikf"> </kbd></dt> <dd class="svelte-11f9ikf"> </dd></div>'), Rw = ne('<section class="help-section svelte-11f9ikf"><h3 class="svelte-11f9ikf"> </h3> <dl class="help-list svelte-11f9ikf"></dl></section>'), Lw = ne('<div class="help-backdrop svelte-11f9ikf" role="presentation"></div> <div class="help-modal svelte-11f9ikf" role="dialog" aria-labelledby="help-title" aria-modal="true"><header class="help-header svelte-11f9ikf"><h2 id="help-title" class="svelte-11f9ikf">Keyboard shortcuts</h2> <button type="button" class="help-close svelte-11f9ikf" aria-label="Close help">\xD7</button></header> <div class="help-body svelte-11f9ikf"></div> <section class="help-section help-more svelte-11f9ikf"><h3 class="svelte-11f9ikf">Read more</h3> <ul class="svelte-11f9ikf"><li><a target="_blank" rel="noopener" class="svelte-11f9ikf">Playing Micropolis</a>: this screen, its panels and keys</li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">Tutorial</a>: build a city step by step</li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">Reference</a>: every tool, window and menu</li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">Inside the simulator</a>: how the city works</li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">The whole manual</a></li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">About Micropolis</a></li></ul></section> <p class="help-footer svelte-11f9ikf">Micropolis in WebAssembly \u2014 classic SimCity lineage, ported by Don Hopkins. <a href="https://github.com/SimHacker/MicropolisCore" target="_blank" rel="noopener noreferrer" class="svelte-11f9ikf">GitHub</a></p></div>', 1);
  function Iw(t, e) {
    _t(e, true);
    const n = we(() => Bo.open);
    function r() {
      Bo.open = false;
    }
    const s = _f;
    function o(h) {
      return h.key === "?" || h.key === "/" && h.shiftKey;
    }
    Pr(() => {
      const h = (v) => {
        if (!(!i(n) && !il())) {
          if (o(v)) {
            v.preventDefault(), v.stopImmediatePropagation(), s();
            return;
          }
          if (i(n)) {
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
    var l = Wn(), u = vt(l);
    {
      var f = (h) => {
        var v = Lw(), g = vt(v), y = x(g, 2), k = T(y), A = x(T(k), 2);
        _(k);
        var m = x(k, 2);
        rt(m, 21, () => Pw, (le) => le.title, (le, ee) => {
          var ke = Rw(), K = T(ke), de = T(K, true);
          _(K);
          var Se = x(K, 2);
          rt(Se, 21, () => i(ee).rows, (Pe) => Pe.keys + Pe.action, (Pe, ge) => {
            var Y = Cw(), ae = T(Y), xe = T(ae), Me = T(xe, true);
            _(xe), _(ae);
            var ue = x(ae, 2), Fe = T(ue, true);
            _(ue), _(Y), fe(() => {
              Z(Me, i(ge).keys), Z(Fe, i(ge).action);
            }), j(Pe, Y);
          }), _(Se), _(ke), fe(() => Z(de, i(ee).title)), j(le, ke);
        }), _(m);
        var E = x(m, 2), R = x(T(E), 2), S = T(R), O = T(S);
        en(), _(S);
        var M = x(S, 2), I = T(M);
        en(), _(M);
        var N = x(M, 2), U = T(N);
        en(), _(N);
        var W = x(N, 2), me = T(W);
        en(), _(W);
        var ye = x(W, 2), _e2 = T(ye);
        _(ye);
        var re = x(ye, 2), ve = T(re);
        _(re), _(R), _(E), en(2), _(y), fe((le, ee, ke, K, de, Se) => {
          ce(O, "href", le), ce(I, "href", ee), ce(U, "href", ke), ce(me, "href", K), ce(_e2, "href", de), ce(ve, "href", Se);
        }, [
          () => jn("/guide.html"),
          () => jn("/manual/tutorial.html"),
          () => jn("/manual/reference.html"),
          () => jn("/manual/inside.html"),
          () => jn("/manual/index.html"),
          () => jn("/about.html")
        ]), ie("click", g, r), ie("click", A, r), j(h, v);
      };
      Le(u, (h) => {
        i(n) && h(f);
      });
    }
    j(t, l), kt();
  }
  tn([
    "click"
  ]);
  const xn = "center", $n = (t) => (t % 360 + 360) % 360, kc = (t, e) => $n(Math.atan2(t, -e) * 180 / Math.PI), Sc = (t) => {
    const e = t * Math.PI / 180;
    return {
      x: Math.sin(e),
      y: -Math.cos(e)
    };
  }, rs = (t, e) => {
    const n = Math.abs($n(t) - $n(e));
    return n > 180 ? 360 - n : n;
  }, Wl = 1e-9, Rf = (t, e) => t.subtend >= 360 || rs(e, t.direction) <= t.subtend / 2 + Wl, Lf = (t, e) => e.inner ?? t.center.radius, Ow = (t, e, n) => n >= Lf(t, e) && (e.outer == null || n < e.outer);
  function Fw(t, e, n) {
    const r = Math.hypot(e, n);
    if (r < t.center.radius) return t.center.target ? xn : null;
    const s = kc(e, n);
    let o = null;
    for (const l of t.slices) l.enabled === false || !Ow(t, l, r) || !Rf(l, s) || (!o || rs(s, l.direction) < rs(s, o.direction) - Wl || Math.abs(rs(s, l.direction) - rs(s, o.direction)) <= Wl && (l.ring ?? 0) < (o.ring ?? 0)) && (o = l);
    return (o == null ? void 0 : o.id) ?? null;
  }
  function Ku(t, e, n) {
    for (let r = t.length - 1; r >= 0; r--) {
      const s = t[r];
      if (e >= s.x && e < s.x + s.w && n >= s.y && n < s.y + s.h) return s.id;
    }
    return null;
  }
  function zl(t, e, n) {
    const r = t.slices.filter((l) => l.enabled !== false);
    if (!r.length) return null;
    const s = Math.min(...r.map((l) => l.ring ?? 0));
    let o = null;
    for (const l of r) (l.ring ?? 0) !== s || !Rf(l, e) || (!o || rs(e, l.direction) < rs(e, o.direction)) && (o = l);
    return (o == null ? void 0 : o.id) ?? null;
  }
  function Ju(t, e, n) {
    const r = Lf(t, e), s = e.outer ?? n, o = (g) => +g.toFixed(3);
    if (e.subtend >= 360) {
      const g = (y) => `M ${o(y)} 0 A ${o(y)} ${o(y)} 0 1 1 ${o(-y)} 0 A ${o(y)} ${o(y)} 0 1 1 ${o(y)} 0 Z`;
      return r > 0 ? `${g(s)} ${g(r)}` : g(s);
    }
    const l = e.direction - e.subtend / 2, u = e.direction + e.subtend / 2, f = (g, y) => {
      const k = Sc(g);
      return `${o(k.x * y)} ${o(k.y * y)}`;
    }, h = e.subtend > 180 ? 1 : 0, v = r > 0 ? `L ${f(u, r)} A ${o(r)} ${o(r)} 0 ${h} 0 ${f(l, r)}` : "L 0 0";
    return `M ${f(l, s)} A ${o(s)} ${o(s)} 0 ${h} 1 ${f(u, s)} ${v} Z`;
  }
  function If(t) {
    const { count: e, first: n = 0, clockwise: r = true, gap: s = 0, inner: o, outer: l, ring: u } = t;
    if (!(e >= 1)) return [];
    const f = 360 / e, h = t.prefix ?? (u ? `r${u}s` : "s");
    return Array.from({
      length: e
    }, (v, g) => {
      var _a2;
      const y = {
        id: ((_a2 = t.ids) == null ? void 0 : _a2[g]) ?? `${h}${g}`,
        direction: $n(n + (r ? 1 : -1) * g * f),
        subtend: Math.max(0, f - s)
      };
      return o !== void 0 && (y.inner = o), l !== void 0 && (y.outer = l), u !== void 0 && (y.ring = u), y;
    });
  }
  function Nw(t, e = {}) {
    const n = [
      ...t
    ].map((o) => ({
      ...o,
      direction: $n(o.direction)
    })).sort((o, l) => o.direction - l.direction), r = n.length, s = e.gap ?? 0;
    return n.map((o, l) => {
      const u = n[(l + r - 1) % r].direction, f = n[(l + 1) % r].direction, h = r === 1 ? 180 : $n(o.direction - u) / 2, v = r === 1 ? 180 : $n(f - o.direction) / 2, g = {
        id: o.id,
        direction: $n(o.direction + (v - h) / 2),
        subtend: Math.max(0, h + v - s)
      };
      return e.inner !== void 0 && (g.inner = e.inner), e.outer !== void 0 && (g.outer = e.outer), e.ring !== void 0 && (g.ring = e.ring), g;
    });
  }
  const qa = 10;
  function Dw(t, e, n = false, r = {}) {
    const s = $n(t), o = Sc(s), l = s <= qa || s >= 360 - qa, u = Math.abs(s - 180) <= qa;
    if (n) {
      const A = s < 180;
      return {
        x: o.x * e,
        y: o.y * e,
        anchor: A ? "start" : "end",
        baseline: "middle",
        rotate: A ? s - 90 : s + 90,
        justify: "first",
        flow: "down"
      };
    }
    const f = {
      x: o.x * e,
      y: o.y * e,
      rotate: 0
    };
    if (l) return {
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
    const h = s < 180, v = Math.abs(s - 90) <= 22.5 || Math.abs(s - 270) <= 22.5, g = s < 90 || s > 270, y = r.justify === "away" ? v ? "middle" : g ? "bottom" : "top" : "first", k = r.flow === "away" ? h ? "right" : "left" : y === "bottom" ? "up" : "down";
    return {
      ...f,
      anchor: h ? "start" : "end",
      baseline: "middle",
      justify: y,
      flow: k
    };
  }
  function Bw(t, e, n = {}) {
    if (!t.length) return If({
      ...n,
      count: e.length,
      ids: e
    });
    const r = [
      ...t
    ].map((A) => ({
      ...A,
      direction: $n(A.direction)
    })).sort((A, m) => A.direction - m.direction), s = r.map((A, m) => {
      const E = r[(m + 1) % r.length], R = r.length === 1 ? 360 : $n(E.direction - A.direction) || 360;
      return {
        from: A.direction,
        size: R,
        count: 0,
        share: 0
      };
    }), o = s.reduce((A, m) => A + m.size, 0);
    for (const A of s) A.share = e.length * A.size / o, A.count = Math.floor(A.share);
    let l = e.length - s.reduce((A, m) => A + m.count, 0);
    for (const A of [
      ...s
    ].sort((m, E) => E.share - E.count - (m.share - m.count))) {
      if (l-- <= 0) break;
      A.count++;
    }
    const u = r.map((A) => ({
      ...A,
      pinned: true
    }));
    let f = 0;
    for (const A of s) for (let m = 1; m <= A.count; m++) u.push({
      id: e[f++],
      direction: $n(A.from + A.size * m / (A.count + 1)),
      pinned: false
    });
    u.sort((A, m) => A.direction - m.direction);
    const h = u.length;
    if (h === 1) return Nw(u, n);
    const v = (A) => $n(u[(A + 1) % h].direction - u[A].direction) || 360, g = u.map((A, m) => v(m) / 2), y = u.map((A, m) => v((m + h - 1) % h) / 2);
    u.forEach((A, m) => {
      if (!A.pinned) return;
      const E = Math.min(y[m], g[m]);
      y[m] = g[m] = E, g[(m + h - 1) % h] = v((m + h - 1) % h) - E, y[(m + 1) % h] = v(m) - E;
    });
    const k = n.gap ?? 0;
    return u.map((A, m) => {
      const E = A.direction - y[m], R = A.direction + g[m], S = {
        id: A.id,
        direction: $n((E + R) / 2),
        subtend: Math.max(0, R - E - k)
      };
      return n.inner !== void 0 && (S.inner = n.inner), n.outer !== void 0 && (S.outer = n.outer), n.ring !== void 0 && (S.ring = n.ring), S;
    });
  }
  function Uw(t, e, n, r = {}) {
    const s = r.gap ?? 4, o = r.step ?? 2, l = r.max ?? n + 240, u = (f) => {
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
        const y = h[v], k = h[g];
        if (y.left < k.right + s && k.left < y.right + s && y.top < k.bottom + s && k.top < y.bottom + s) return true;
      }
      return false;
    };
    for (let f = n; f < l; f += o) if (!u(f)) return f;
    return l;
  }
  const $w = 12;
  function ls(t, e = []) {
    const n = t.count ?? e.length, r = t.evenify === false ? 0 : t.evenify === "always" ? 1 / 0 : t.evenify === true || t.evenify === void 0 ? $w : t.evenify, s = n % 2 === 1 && n + 1 <= r ? n + 1 : n, o = If({
      ...t,
      count: s
    }), l = {};
    return o.forEach((u, f) => {
      const h = e[f];
      h && (l[u.id] = h);
    }), {
      kind: "pie",
      label: t.label,
      shape: {
        center: t.center ?? {
          radius: 12
        },
        slices: o
      },
      items: l,
      labels: t.labels ?? {
        radius: 60
      },
      ...t.note ? {
        note: t.note
      } : {}
    };
  }
  const Qu = (t) => !!t && t.kind !== "linear";
  function Rn(t, e) {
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
  const vi = "back";
  function Ww(t, e, n = "Back") {
    if (t.keepShape) return t;
    const r = t.shape.slices.map((u) => t.items[u.id]).filter((u) => !!u), s = r.map((u, f) => `i${f}`), o = Bw([
      {
        id: vi,
        direction: e + 180
      }
    ], s), l = {
      [vi]: {
        label: n,
        action: vi
      }
    };
    return r.forEach((u, f) => l[s[f]] = u), {
      ...t,
      shape: {
        ...t.shape,
        slices: o
      },
      items: l
    };
  }
  const Zu = {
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
  function ed(t) {
    return t ? Object.keys(Zu).filter((e) => t[e]).map((e) => `${Zu[e]}:${t[e]}`).join(";") : "";
  }
  const zw = {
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
  class Hw {
    constructor(e, n = {}) {
      this.pie = e, this.phase = "closed", this.current = null, this.targets = [], this.x = 0, this.y = 0, this.movedAt = 0, this.furthest = 0, this.sx = 0, this.sy = 0, this.visible = false, this.restX = 0, this.restY = 0, this.nudged = 0, this.policy = {
        ...zw,
        ...n
      };
    }
    get open() {
      return this.phase !== "closed";
    }
    get pulled() {
      var _a2, _b2;
      const e = this.current;
      if (e === null || e === xn) return 0;
      const n = (_a2 = Rn(this.pie, e)) == null ? void 0 : _a2.pull;
      if (!n) return 1;
      const s = (((_b2 = this.pie.shape.slices.find((v) => v.id === e.split(".")[0])) == null ? void 0 : _b2.direction) ?? 0) * Math.PI / 180, o = (v, g) => v * Math.sin(s) - g * Math.cos(s), l = n.most ?? 1 / 0, [u, f] = [
        this.pullFrom(e),
        this.pie.shape.center.radius
      ], h = this.visible && Math.hypot(this.x, this.y) >= f ? o(this.x, this.y) - u : 0;
      return n.smooth ? Math.min(l, Math.max(0, 1 + h / (h > 0 ? n.step : Math.max(1, u - f)) + this.nudged / 10)) : Math.min(l, Math.max(1, 1 + Math.max(0, Math.floor(h / n.step)) + this.nudged));
    }
    pullFrom(e) {
      var _a2, _b2;
      const r = (((_a2 = this.pie.shape.slices.find((o) => o.id === e.split(".")[0])) == null ? void 0 : _a2.direction) ?? 0) * Math.PI / 180, s = this.targets.find((o) => o.id === e);
      return s ? Math.max(...[
        s.x,
        s.x + s.w
      ].flatMap((o) => [
        s.y,
        s.y + s.h
      ].map((l) => o * Math.sin(r) - l * Math.cos(r)))) : (((_b2 = this.pie.labels) == null ? void 0 : _b2.radius) ?? 60) + 40;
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
      this.phase = "pressed", this.movedAt = e, this.visible = false, this.nudged = 0, this.x = this.y = this.sx = this.sy = this.furthest = this.restX = this.restY = 0, this.current = this.pie.shape.center.target && !this.pie.linear ? xn : null, this.pie.linear && (this.visible = true), this.clock(e);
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
      const o = this.current;
      this.current = this.pick(), this.current !== o && (this.nudged = 0);
    }
    aim(e, n) {
      if (this.phase === "closed") return;
      const r = this.current;
      this.current = zl(this.pie.shape, e) ?? this.current, this.current !== r && (this.nudged = 0), this.visible = true, this.clock(n);
    }
    choices() {
      var _a2, _b2;
      const e = this.pie.shape.center.target ? [
        xn
      ] : [];
      for (const n of this.pie.shape.slices) {
        const r = this.pie.items[n.id];
        n.enabled === false || !r || ((r.label || !((_a2 = r.list) == null ? void 0 : _a2.length)) && e.push(n.id), (_b2 = r.list) == null ? void 0 : _b2.forEach((s, o) => e.push(`${n.id}.${o}`)));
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
      if (this.pie.linear) return Ku(this.targets, this.x, this.y);
      const e = this.pie.shape, n = () => Math.hypot(this.sx, this.sy) >= this.policy.minMotion ? zl(e, kc(this.sx, this.sy)) : this.current;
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
      return Ku(this.targets, this.x, this.y) ?? Fw(this.pie.shape, this.x, this.y);
    }
    choosable(e) {
      if (e === null) return false;
      if (e === xn) return !!this.pie.shape.center.target;
      const n = Rn(this.pie, e);
      return n && n.list && !n.label ? false : n ? !n.disabled && (!(n.readout || n.info) || !!n.submenu) : this.policy.chooseEmpty;
    }
    release(e) {
      if (this.clock(e), this.phase === "closed") return null;
      if (this.phase === "pressed" && this.furthest <= this.policy.clickRadius && (this.current !== xn || !this.policy.clickChoosesCenter) && this.policy.stayOpenOnClick) return this.phase = "clicked", this.visible = true, null;
      const r = this.current;
      if (this.readable(r)) return this.stayToRead(r);
      const s = r !== null && r !== xn ? Rn(this.pie, r) : void 0;
      return (s == null ? void 0 : s.tap) && !s.disabled && this.pulled <= 1 ? (s.tap(e), this.phase = "clicked", this.visible = true, {
        tapped: r
      }) : (this.close(), this.choosable(r) ? {
        chosen: r
      } : {
        cancelled: true
      });
    }
    readable(e) {
      if (e === null || e === xn) return false;
      const n = Rn(this.pie, e);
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
  var Vw = ne('<span class="state svelte-aa7qmt" aria-hidden="true"> </span>'), jw = ne('<span class="mark svelte-aa7qmt" aria-hidden="true"> </span>'), qw = ne('<span tabindex="-1"><!> <!></span>'), Yw = ur('<circle class="shadow svelte-aa7qmt"></circle>'), Gw = ur("<path></path>"), Xw = ur('<path class="lit svelte-aa7qmt"></path>'), Kw = ur('<line class="edge svelte-aa7qmt"></line>'), Jw = ur("<line></line>"), Qw = ur('<line class="notch passed svelte-aa7qmt"></line>'), Zw = ne("<div><!> <!></div>"), e0 = ne('<span class="title svelte-aa7qmt"> </span>'), t0 = ne("<span> </span>"), n0 = ne('<div role="menu"><svg width="2" height="2" viewBox="-1 -1 2 2" overflow="visible" aria-hidden="true" class="svelte-aa7qmt"><defs><radialGradient gradientUnits="userSpaceOnUse" cx="0" cy="0"><stop offset="0"></stop><stop></stop><stop></stop><stop offset="1" stop-opacity="0"></stop></radialGradient></defs><!><!><!><!><!><!><circle></circle></svg> <!> <!> <!> <span class="spoken svelte-aa7qmt" aria-live="assertive"> </span> <span class="spoken svelte-aa7qmt" aria-live="polite"> </span></div>'), r0 = ur('<svg class="virtual-pointer svelte-aa7qmt" width="13" height="20" viewBox="0 0 13 20" aria-hidden="true"><path d="M1 1 L1 16 L5 12 L8 19 L10 18 L7 11 L12 11 Z" fill="#000" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"></path></svg>'), s0 = ne("<!>  <!>", 1);
  function $o(t, e) {
    _t(e, true);
    const n = (z, he = _a, ze = _a, lt = _a) => {
      const ft = we(() => he().radio ? "menuitemradio" : he().checked !== void 0 ? "menuitemcheckbox" : "menuitem");
      var Ke = qw(), wt = T(Ke);
      {
        var St = (Tt) => {
          var hn = Vw(), Hn = T(hn, true);
          _(hn), fe(() => Z(Hn, he().radio ? he().checked ? "\u25C9" : "\u25CB" : he().checked ? "\u2611" : "\u2610")), j(Tt, hn);
        };
        Le(wt, (Tt) => {
          i(ft) !== "menuitem" && Tt(St);
        });
      }
      var Nt = x(wt, 1, true), xt = x(Nt);
      {
        var _n = (Tt) => {
          var hn = jw(), Hn = T(hn, true);
          _(hn), fe((qn) => Z(Hn, qn), [
            () => E(he())
          ]), j(Tt, hn);
        }, b = we(() => E(he()));
        Le(xt, (Tt) => {
          i(b) && Tt(_n);
        });
      }
      _(Ke), fe((Tt, hn) => {
        Ze(Ke, 1, pr([
          "label",
          {
            entry: lt(),
            current: i(I) === ze(),
            off: he().disabled,
            readout: he().readout,
            info: he().info || he().readout,
            wrap: he().wrap
          }
        ]), "svelte-aa7qmt"), ce(Ke, "role", i(ft)), ce(Ke, "aria-checked", i(ft) === "menuitem" ? void 0 : !!he().checked), Mt(Ke, Tt), ce(Ke, "aria-disabled", he().disabled || void 0), ce(Ke, "aria-haspopup", he().submenu ? "menu" : void 0), ce(Ke, "aria-roledescription", he().info || he().readout ? "information" : void 0), ce(Ke, "title", he().about), ce(Ke, "data-target", ze()), Z(Nt, hn);
      }, [
        () => ed(he().colors),
        () => dn(he(), ze())
      ]), ie("click", Ke, () => zn(ze())), j(z, Ke);
    }, r = {
      pie: "\u{1F967}",
      menu: "\u2630",
      command: ""
    };
    let s = At(e, "pressed", 3, true), o = At(e, "pinned", 3, false), l = At(e, "policy", 19, () => ({})), u = At(e, "shadow", 19, () => ({})), f = At(e, "lock", 3, false), h = At(e, "backSlice", 3, false), v = At(e, "title", 3, true), g = At(e, "describe", 3, true), y = At(e, "edgeSlide", 3, false), k = At(e, "marks", 3, r), A = At(e, "layout", 19, () => ({})), m = null;
    const E = (z) => {
      if (!k()) return "";
      const he = {
        ...r,
        ...k()
      };
      return z.submenu ? Qu(z.submenu) ? he.pie : he.menu : z.info || z.readout || z.disabled ? "" : he.command;
    };
    let R = J(It([]));
    const S = we(() => i(R).length ? i(R)[i(R).length - 1].pie : e.pie), O = we(() => i(R).length ? i(R)[i(R).length - 1].at : e.at);
    let M = {
      x: 0,
      y: 0
    }, I = J(null), N = J(false), U = J(0), W = J(0), me = 0, ye = J(void 0), _e2 = J(null);
    const re = we(() => {
      var _a2;
      return ((_a2 = i(S).labels) == null ? void 0 : _a2.radius) ?? 60;
    }), ve = we(() => i(_e2) && i(_e2).pie === i(S) ? i(_e2).radius : i(re)), le = we(() => e.radius ?? i(ve) + 44), ee = we(() => i(S).shape.center.radius), ke = we(() => e.edge ?? i(ee) + Math.max(12, (i(ve) - i(ee)) * 0.55)), K = we(() => u().radius ?? i(ve) + 64), de = we(() => i(K) + 96), Se = we(() => u().opacity ?? 0.72), Pe = we(() => i(Se) * 0.55), ge = we(() => i(S).linear ? 4 : 10), Y = we(() => !!i(S).linear), ae = 96;
    let xe = J(It({
      top: -(i(ve) + 24),
      bottom: i(ve) + 24
    }));
    const Me = (z, he) => {
      const ze = z * Math.PI / 180;
      return {
        x: +(Math.sin(ze) * he).toFixed(3),
        y: +(-Math.cos(ze) * he).toFixed(3)
      };
    }, ue = we(() => i(S).shape.slices.length < 2 ? [] : i(S).shape.slices.map((z) => z.direction - z.subtend / 2)), Fe = we(() => i(I) && i(I) !== xn ? i(S).shape.slices.find((z) => (z.id === i(I) || i(I).startsWith(`${z.id}.`)) && !!i(S).items[z.id]) : void 0), je = `pie-shadow-${Math.random().toString(36).slice(2, 9)}`, Ye = {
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
    function B(z, he) {
      Q && Q.item !== z && oe(), !(!(z == null ? void 0 : z.preview) || z.disabled || (Q == null ? void 0 : Q.n) === he) && (Q = {
        item: z,
        n: he
      }, z.preview(he));
    }
    function oe() {
      var _a2, _b2;
      const z = Q;
      Q = null, (_b2 = z == null ? void 0 : (_a2 = z.item).preview) == null ? void 0 : _b2.call(_a2, null);
    }
    function G() {
      var _a2;
      if (m) {
        if (C(U, m.pulled, true), m.open) {
          const z = m.current && m.current !== xn ? Rn(i(S), m.current) : void 0;
          (z == null ? void 0 : z.pull) && C(W, m.pullFrom(m.current), true), B(z, i(U));
        }
        m.current !== i(I) && (C(I, m.current, true), (_a2 = e.onhighlight) == null ? void 0 : _a2.call(e, i(I), i(I) ? Rn(i(S), i(I)) : void 0)), C(N, o() || m.visible, true);
      }
    }
    function Ne(z, he = false) {
      var _a2, _b2;
      if (G(), !!z) {
        if ("read" in z) {
          gn(z.read);
          return;
        }
        if (!("tapped" in z)) {
          if ("cancelled" in z && !he && i(R).length && (z = {
            chosen: vi
          }), "chosen" in z) {
            const ze = z.chosen, lt = ze === xn ? void 0 : Rn(i(S), ze);
            if ((lt == null ? void 0 : lt.preview) && ((Q == null ? void 0 : Q.item) !== lt && B(lt, 1), Q = null), ze === vi && i(R).length) {
              C(R, i(R).slice(0, -1).map((ft, Ke, wt) => Ke === wt.length - 1 ? {
                ...ft,
                at: {
                  ...M
                }
              } : ft), true), i(R).length || C(Oe, {
                ...M
              }, true), on(false);
              return;
            }
            if (lt && Qu(lt.submenu)) {
              const ft = i(S).shape.slices.find((Ke) => Ke.id === ze.split(".")[0]);
              C(R, [
                ...i(R),
                {
                  pie: h() ? Ww(lt.submenu, (ft == null ? void 0 : ft.direction) ?? 0) : lt.submenu,
                  at: {
                    ...M
                  }
                }
              ], true), on(false);
              return;
            }
            Ot(), C(R, [], true), Xe(), (_a2 = e.onchoose) == null ? void 0 : _a2.call(e, ze, lt);
            return;
          }
          Ot(), C(R, [], true), Xe(), (_b2 = e.oncancel) == null ? void 0 : _b2.call(e);
        }
      }
    }
    let Oe = J(null);
    const it = we(() => i(Oe) ?? e.at);
    let V = J(It({
      x: 0,
      y: 0
    }));
    const te = we(() => {
      const z = (i(R).length ? i(O) : i(it)) ?? e.at;
      return z ? {
        x: z.x + i(V).x,
        y: z.y + i(V).y
      } : null;
    });
    let q = J(null), Ue = false, Be = false;
    const De = () => typeof document < "u" && !!document.pointerLockElement;
    function Ge() {
      var _a2, _b2;
      if (De() || typeof document > "u") return;
      const z = document.documentElement;
      try {
        const he = (_a2 = z.requestPointerLock) == null ? void 0 : _a2.call(z);
        Be = true, (_b2 = he == null ? void 0 : he.catch) == null ? void 0 : _b2.call(he, () => Be = false);
      } catch {
        Be = false;
      }
    }
    function Xe() {
      Be && (Be = false, typeof document < "u" && document.pointerLockElement === document.documentElement && document.exitPointerLock());
    }
    function X() {
      const z = i(te);
      m && z && De() && C(q, {
        x: z.x + m.x,
        y: z.y + m.y
      }, true);
    }
    pt(() => (i(te), vr(X), document.addEventListener("pointerlockchange", X), () => document.removeEventListener("pointerlockchange", X)));
    function Ee(z) {
      M = {
        x: z.clientX,
        y: z.clientY
      };
      const he = i(te);
      if (z.clientX, z.clientY, !m || !he) return;
      const ze = !!document.pointerLockElement;
      ze ? m.motion(z.movementX, z.movementY, z.timeStamp) : m.pointer(z.clientX - he.x, z.clientY - he.y, z.timeStamp), C(q, ze ? {
        x: he.x + m.x,
        y: he.y + m.y
      } : null, true), G();
    }
    function We(z) {
      !m || o() || (z.preventDefault(), z.stopPropagation());
    }
    function qe() {
      const z = (lt) => {
        lt.preventDefault(), lt.stopPropagation(), he();
      }, he = () => {
        window.removeEventListener("click", z, true), clearTimeout(ze);
      };
      window.addEventListener("click", z, true);
      const ze = setTimeout(he, 400);
    }
    function ot(z) {
      !m || o() || (z.preventDefault(), z.stopPropagation(), m.press(z.timeStamp), G());
    }
    function et(z) {
      !m || o() || (z.preventDefault(), z.stopPropagation(), Ue = false, De() || C(q, null), Ne(m.release(z.timeStamp)), m || qe());
    }
    const Ae = /* @__PURE__ */ new Set(), Ie = {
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
    function tt(z) {
      Ae.delete(z.key);
    }
    function qt(z) {
      var _a2, _b2;
      if (!m) return;
      if (z.key === "Escape") {
        z.preventDefault(), Ne(m.cancel(), true);
        return;
      }
      if (Ie[z.key] && i(Y)) {
        z.preventDefault(), z.stopPropagation(), m.step(z.key === "ArrowDown" || z.key === "ArrowRight" ? 1 : -1, z.timeStamp), G();
        return;
      }
      if (Ie[z.key]) {
        z.preventDefault(), z.stopPropagation(), Ae.add(z.key);
        let lt = 0, ft = 0;
        for (const Ke of Ae) lt += Ie[Ke][0], ft += Ie[Ke][1];
        (lt || ft) && m.aim(kc(lt, ft), z.timeStamp), G();
        return;
      }
      if (z.key === "Tab") {
        z.preventDefault(), z.stopPropagation(), m.step(z.shiftKey ? -1 : 1, z.timeStamp), G();
        return;
      }
      if (z.key === "Enter" || z.key === " ") {
        z.preventDefault(), z.stopPropagation(), Ne(m.choose(z.timeStamp), true);
        return;
      }
      if ((z.key === "+" || z.key === "=" || z.key === "-") && i(I) && ((_a2 = Rn(i(S), i(I))) == null ? void 0 : _a2.pull)) {
        z.preventDefault(), z.stopPropagation(), m.nudge(z.key === "-" ? -1 : 1), G();
        return;
      }
      const he = Ye[z.code];
      if (he === void 0) return;
      z.preventDefault();
      const ze = he === "center" ? i(S).shape.center.target ? xn : null : zl(i(S).shape, he);
      ze && (ze === xn || i(S).items[ze] && !((_b2 = i(S).items[ze]) == null ? void 0 : _b2.disabled)) && Ne({
        chosen: ze
      });
    }
    function yt() {
      m && (m.tick(performance.now()), G(), i(N) || (me = requestAnimationFrame(yt)));
    }
    function on(z = s()) {
      if (Ot(), !e.at) return;
      C(V, {
        x: 0,
        y: 0
      }, true), C(q, null), i(R).length || i(Oe) ? {
        ...M
      } : {
        ...e.at
      }, m = new Hw(i(S), l());
      const he = performance.now();
      Ue = z && !o(), Ue && !i(R).length && !i(Oe) && ({
        ...e.at
      }, f() && Ge()), z && !o() ? m.press(he) : m.openClicked(he), G(), X(), window.addEventListener("pointermove", Ee, true), window.addEventListener("pointerdown", ot, true), window.addEventListener("pointerup", et, true), window.addEventListener("keydown", qt, true), window.addEventListener("keyup", tt, true);
      for (const ze of [
        "mousedown",
        "mouseup",
        "click",
        "auxclick",
        "contextmenu"
      ]) window.addEventListener(ze, We, true);
      i(N) || (me = requestAnimationFrame(yt));
    }
    function Ot() {
      if (oe(), m = null, C(I, null), C(U, 0), C(N, false), !(typeof window > "u")) {
        cancelAnimationFrame(me), window.removeEventListener("pointermove", Ee, true), window.removeEventListener("pointerdown", ot, true), window.removeEventListener("pointerup", et, true), window.removeEventListener("keydown", qt, true), window.removeEventListener("keyup", tt, true);
        for (const z of [
          "mousedown",
          "mouseup",
          "click",
          "auxclick",
          "contextmenu"
        ]) window.removeEventListener(z, We, true);
        Ae.clear();
      }
    }
    pt(() => (e.at, e.pie, o(), vr(() => {
      C(R, [], true), C(Oe, null), on();
    }), () => vr(Ot))), tc(() => {
      Ot(), Xe();
    }), pt(() => {
      if (!i(N) || !i(ye) || !e.at) return;
      const z = i(ye), he = i(te) ?? e.at, ze = i(ve), lt = requestAnimationFrame(() => {
        var _a2, _b2;
        if (!m) return;
        const ft = (_a2 = i(S).labels) == null ? void 0 : _a2.fit;
        if (ft && !i(Y)) {
          const wt = [
            ...z.querySelectorAll(".group[data-dir]")
          ].map((xt) => {
            const _n = xt.getBoundingClientRect(), b = Sc(Number(xt.dataset.dir));
            return {
              left: _n.left - he.x,
              right: _n.right - he.x,
              top: _n.top - he.y,
              bottom: _n.bottom - he.y,
              dx: b.x,
              dy: b.y
            };
          }), St = typeof ft == "object" ? ft : {}, Nt = Uw(wt, ze, i(re), St);
          if (Nt !== ze) {
            C(_e2, {
              pie: i(S),
              radius: Nt
            });
            return;
          }
        }
        const Ke = [
          ...z.querySelectorAll(".group")
        ].map((wt) => wt.getBoundingClientRect());
        if (Ke.length) {
          const wt = i(Y) ? -1 / 0 : i(ke), St = Math.round(Math.min(-wt, ...Ke.map((xt) => xt.top - he.y))), Nt = Math.round(Math.max(wt, ...Ke.map((xt) => xt.bottom - he.y)));
          (St !== i(xe).top || Nt !== i(xe).bottom) && C(xe, {
            top: St,
            bottom: Nt
          }, true);
        }
        if (Ke.length && !i(V).x && !i(V).y && !Kt && typeof innerWidth == "number") {
          const St = (_b2 = z.querySelector(".title")) == null ? void 0 : _b2.getBoundingClientRect(), xt = g() && (!!i(S).note || Object.values(i(S).items).some((yn) => yn == null ? void 0 : yn.about)) ? [
            ...Ke,
            {
              left: he.x,
              right: he.x,
              top: he.y + i(xe).bottom + i(ge),
              bottom: he.y + i(xe).bottom + i(ge) + ae
            }
          ] : [
            ...Ke
          ];
          St && xt.push({
            left: he.x - St.width / 2,
            right: he.x + St.width / 2,
            top: he.y + i(xe).top - i(ge) - St.height,
            bottom: he.y + i(xe).top - i(ge)
          });
          const _n = Math.min(...xt.map((yn) => yn.left)), b = Math.max(...xt.map((yn) => yn.right)), Tt = Math.min(...xt.map((yn) => yn.top)), hn = Math.max(...xt.map((yn) => yn.bottom)), Hn = _n < 4 ? 4 - _n : b > innerWidth - 4 ? innerWidth - 4 - b : 0, qn = Tt < 4 ? 4 - Tt : hn > innerHeight - 4 ? innerHeight - 4 - hn : 0;
          if (Hn || qn) {
            const yn = {
              x: Math.round(Hn),
              y: Math.round(qn)
            };
            y() ? ut(yn) : C(V, yn, true);
            return;
          }
        }
        m.targets = [
          ...z.querySelectorAll("[data-target]")
        ].map((wt) => {
          const St = wt.getBoundingClientRect();
          return {
            id: wt.dataset.target ?? "",
            x: St.left - he.x,
            y: St.top - he.y,
            w: St.width,
            h: St.height
          };
        });
      });
      return () => cancelAnimationFrame(lt);
    });
    let Kt = false;
    function ut(z) {
      Kt = true;
      const he = performance.now(), ze = 180, lt = (ft) => {
        const Ke = Math.min(1, (ft - he) / ze), wt = 1 - (1 - Ke) ** 3;
        C(V, {
          x: Math.round(z.x * wt),
          y: Math.round(z.y * wt)
        }, true);
        const St = i(te);
        m && St && De() && C(q, {
          x: St.x + m.x,
          y: St.y + m.y
        }, true), Ke < 1 && m ? requestAnimationFrame(lt) : Kt = false;
      };
      requestAnimationFrame(lt);
    }
    const dn = (z, he) => {
      var _a2;
      return ((_a2 = z == null ? void 0 : z.pull) == null ? void 0 : _a2.text) && i(I) === he && i(U) ? z.pull.text(i(U)) : z == null ? void 0 : z.label;
    }, mn = we(() => {
      const z = i(I) && i(I) !== xn ? Rn(i(S), i(I)) : void 0, he = (z == null ? void 0 : z.pull) && i(S).shape.slices.find((ft) => {
        var _a2;
        return ft.id === ((_a2 = i(I)) == null ? void 0 : _a2.split(".")[0]);
      });
      if (!(z == null ? void 0 : z.pull) || !he) return [];
      const { step: ze, most: lt = 1 / 0 } = z.pull;
      return Array.from({
        length: Math.max(0, Math.min(lt, Math.floor(i(U)) + Math.ceil(120 / ze), 400) - 1)
      }, (ft, Ke) => {
        const wt = Me(he.direction, i(W) + (Ke + 1) * ze), [St, Nt] = [
          Me(he.direction + 90, 1).x,
          Me(he.direction + 90, 1).y
        ], xt = (Ke + 2) % 10 && ze < 10 ? 4 : 9;
        return {
          x1: wt.x - St * xt,
          y1: wt.y - Nt * xt,
          x2: wt.x + St * xt,
          y2: wt.y + Nt * xt,
          passed: Ke + 2 <= i(U)
        };
      });
    }), fn = we(() => {
      var _a2;
      const z = i(I) && i(I) !== xn ? Rn(i(S), i(I)) : void 0, he = ((_a2 = z == null ? void 0 : z.pull) == null ? void 0 : _a2.smooth) && i(S).shape.slices.find((ze) => {
        var _a3;
        return ze.id === ((_a3 = i(I)) == null ? void 0 : _a3.split(".")[0]);
      });
      return !(z == null ? void 0 : z.pull) || !he ? null : {
        a: Me(he.direction, i(ee)),
        b: Me(he.direction, i(U) <= 1 ? i(ee) + (i(W) - i(ee)) * i(U) : i(W) + (i(U) - 1) * z.pull.step)
      };
    });
    let dt = J(null), zt = J(0);
    pt(() => {
      i(an), i(te), i(V);
      const z = i(dt);
      if (!z || typeof innerWidth != "number") return;
      const he = requestAnimationFrame(() => {
        const ze = z.getBoundingClientRect(), lt = 4, ft = ze.left - i(zt), Ke = ze.right - i(zt);
        C(zt, ft < lt ? lt - ft : Ke > innerWidth - lt ? innerWidth - lt - Ke : 0, true);
      });
      return () => cancelAnimationFrame(he);
    });
    const wn = we(() => {
      var _a2;
      return i(I) && i(I) !== xn ? ((_a2 = Rn(i(S), i(I))) == null ? void 0 : _a2.about) ?? "" : "";
    }), an = we(() => i(wn) || (i(I) ? "" : i(S).note ?? ""));
    function zn(z) {
      var _a2;
      const he = Rn(i(S), z);
      !o() || !he || he.disabled || ((he.info || he.readout) && !he.submenu ? gn(z) : (_a2 = e.onchoose) == null ? void 0 : _a2.call(e, z, he));
    }
    function vn(z) {
      const he = {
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
      }[z.anchor], ze = {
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
      }[z.justify], ft = z.flow === "up" || z.flow === "down" ? {
        start: "flex-start",
        middle: "center",
        end: "flex-end"
      }[z.anchor] : {
        first: "flex-start",
        top: "flex-start",
        middle: "center",
        bottom: "flex-end"
      }[z.justify];
      return {
        translate: `${he[0]} ${ze[0]}`,
        origin: `${he[1]} ${ze[1]}`,
        align: ft
      };
    }
    const at = (z) => (z ?? "").replace(/\s*\n\s*/g, " "), $e = (z) => z ? z.submenu ? ", submenu" : z.info || z.readout ? ", information" : z.disabled ? ", unavailable" : z.radio || z.checked !== void 0 ? z.checked ? ", checked" : ", not checked" : "" : "";
    let Ft = J("");
    function gn(z) {
      var _a2;
      const he = Rn(i(S), z), ze = [
        at(he == null ? void 0 : he.label),
        he == null ? void 0 : he.about
      ].filter(Boolean).join(". ");
      C(Ft, i(Ft) === ze ? `${ze} ` : ze, true), (_a2 = e.onread) == null ? void 0 : _a2.call(e, z, he);
    }
    var nn = s0(), jr = vt(nn);
    {
      var Cr = (z) => {
        const he = we(() => i(te) ?? e.at);
        var ze = n0();
        let lt;
        var ft = T(ze), Ke = T(ft), wt = T(Ke), St = T(wt);
        Mt(St, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var Nt = x(St);
        Mt(Nt, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var xt = x(Nt);
        Mt(xt, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var _n = x(xt);
        Mt(_n, "", {}, {
          "stop-color": "var(--pie-shadow)"
        }), _(wt), _(Ke);
        var b = x(Ke);
        {
          var Tt = (H) => {
            var pe = Yw();
            fe(() => {
              ce(pe, "r", i(de)), ce(pe, "fill", `url(#${je})`);
            }), j(H, pe);
          };
          Le(b, (H) => {
            i(Y) || H(Tt);
          });
        }
        var hn = x(b);
        {
          var Hn = (H) => {
            var pe = Wn(), Te = vt(pe);
            rt(Te, 17, () => i(S).shape.slices, (nt) => nt.id, (nt, Je) => {
              const Dt = we(() => i(S).items[i(Je).id]);
              var bt = Gw();
              fe((Bt) => {
                var _a2;
                ce(bt, "d", Bt), ce(bt, "data-slot", i(Je).id), Ze(bt, 0, pr([
                  "hit",
                  {
                    off: !i(Dt) || i(Je).enabled === false || ((_a2 = i(Dt)) == null ? void 0 : _a2.disabled)
                  }
                ]), "svelte-aa7qmt");
              }, [
                () => Ju(i(S).shape, i(Je), i(le))
              ]), ie("click", bt, () => zn(i(Je).id)), j(nt, bt);
            }), j(H, pe);
          };
          Le(hn, (H) => {
            o() && !i(Y) && H(Hn);
          });
        }
        var qn = x(hn);
        {
          var yn = (H) => {
            var pe = Xw();
            fe((Te) => ce(pe, "d", Te), [
              () => Ju(i(S).shape, i(Fe), i(ke))
            ]), j(H, pe);
          };
          Le(qn, (H) => {
            i(Fe) && !i(Y) && H(yn);
          });
        }
        var Yt = x(qn);
        rt(Yt, 17, () => i(Y) ? [] : i(ue), ci, (H, pe) => {
          const Te = we(() => Me(i(pe), i(ee))), nt = we(() => Me(i(pe), i(ke)));
          var Je = Kw();
          fe(() => {
            ce(Je, "x1", i(Te).x), ce(Je, "y1", i(Te).y), ce(Je, "x2", i(nt).x), ce(Je, "y2", i(nt).y);
          }), j(H, Je);
        });
        var Yn = x(Yt);
        rt(Yn, 17, () => i(mn), ci, (H, pe) => {
          var Te = Jw();
          fe(() => {
            ce(Te, "x1", i(pe).x1), ce(Te, "y1", i(pe).y1), ce(Te, "x2", i(pe).x2), ce(Te, "y2", i(pe).y2), Ze(Te, 0, pr([
              "notch",
              {
                passed: i(pe).passed
              }
            ]), "svelte-aa7qmt");
          }), j(H, Te);
        });
        var Cn = x(Yn);
        {
          var Rr = (H) => {
            var pe = Qw();
            fe(() => {
              ce(pe, "x1", i(fn).a.x), ce(pe, "y1", i(fn).a.y), ce(pe, "x2", i(fn).b.x), ce(pe, "y2", i(fn).b.y);
            }), j(H, pe);
          };
          Le(Cn, (H) => {
            i(fn) && H(Rr);
          });
        }
        var fr = x(Cn);
        _(ft);
        var ct = x(ft, 2);
        rt(ct, 17, () => i(S).shape.slices, (H) => H.id, (H, pe) => {
          const Te = we(() => i(S).items[i(pe).id]);
          var nt = Wn(), Je = vt(nt);
          {
            var Dt = (bt) => {
              const Bt = we(() => {
                var _a2;
                return Dw(i(pe).direction, i(ve), (_a2 = i(S).labels) == null ? void 0 : _a2.rotate, {
                  ...A(),
                  ...i(S).labels,
                  ...i(Te).layout
                });
              }), Ut = we(() => vn(i(Bt)));
              var Mn = Zw();
              let Qt;
              var En = T(Mn);
              {
                var Xn = (rr) => {
                  n(rr, () => i(Te), () => i(pe).id, () => false);
                };
                Le(En, (rr) => {
                  i(Te).label && rr(Xn);
                });
              }
              var $i = x(En, 2);
              rt($i, 17, () => i(Te).list ?? [], ci, (rr, ca, ps) => {
                n(rr, () => i(ca), () => `${i(pe).id}.${ps}`, () => true);
              }), _(Mn), fe(() => {
                Ze(Mn, 1, pr([
                  "group",
                  `flow-${i(Bt).flow}`
                ]), "svelte-aa7qmt"), ce(Mn, "data-dir", i(pe).direction), Qt = Mt(Mn, "", Qt, {
                  left: `${i(Bt).x ?? ""}px`,
                  top: `${i(Bt).y ?? ""}px`,
                  translate: i(Ut).translate,
                  "transform-origin": i(Ut).origin,
                  "align-items": i(Y) ? "stretch" : i(Ut).align,
                  transform: i(Bt).rotate ? `rotate(${i(Bt).rotate}deg)` : void 0
                });
              }), j(bt, Mn);
            };
            Le(Je, (bt) => {
              var _a2;
              i(Te) && (i(Te).label || ((_a2 = i(Te).list) == null ? void 0 : _a2.length)) && bt(Dt);
            });
          }
          j(H, nt);
        });
        var qr = x(ct, 2);
        {
          var kn = (H) => {
            var pe = e0();
            let Te;
            var nt = T(pe, true);
            _(pe), fe(() => {
              Te = Mt(pe, "", Te, {
                "--t": `${i(xe).top - i(ge)}px`
              }), Z(nt, i(S).label);
            }), j(H, pe);
          };
          Le(qr, (H) => {
            v() && i(S).label && H(kn);
          });
        }
        var Yr = x(qr, 2);
        {
          var Gn = (H) => {
            var pe = t0();
            let Te;
            var nt = T(pe, true);
            _(pe), sn(pe, (Je) => C(dt, Je), () => i(dt)), fe(() => {
              Ze(pe, 1, pr([
                "about",
                {
                  note: !i(wn)
                }
              ]), "svelte-aa7qmt"), Te = Mt(pe, "", Te, {
                "--d": `${i(xe).bottom + i(ge)}px`,
                "--dw": "416px",
                "--dh": "96px",
                "--ds": `${i(zt) ?? ""}px`
              }), Z(nt, i(an));
            }), j(H, pe);
          };
          Le(Yr, (H) => {
            g() && i(an) && H(Gn);
          });
        }
        var yr = x(Yr, 2), Ys = T(yr, true);
        _(yr);
        var hs = x(yr, 2), F = T(hs, true);
        _(hs), _(ze), sn(ze, (H) => C(ye, H), () => i(ye)), fe((H, pe) => {
          Ze(ze, 1, pr([
            "pie",
            {
              pinned: o(),
              linear: i(Y)
            }
          ]), "svelte-aa7qmt"), lt = Mt(ze, H, lt, {
            left: `${i(he).x ?? ""}px`,
            top: `${i(he).y ?? ""}px`
          }), ce(ze, "aria-label", i(S).label ?? "Pie menu"), ce(wt, "id", je), ce(wt, "r", i(de)), ce(St, "stop-opacity", i(Pe)), ce(Nt, "offset", 0.55 * i(ve) / i(de)), ce(Nt, "stop-opacity", i(Pe)), ce(xt, "offset", i(K) / i(de)), ce(xt, "stop-opacity", i(Se)), ce(fr, "r", i(Y) ? 0 : i(ee)), Ze(fr, 0, pr([
            "center",
            {
              current: i(I) === xn,
              target: i(S).shape.center.target
            }
          ]), "svelte-aa7qmt"), Z(Ys, pe), Z(F, i(Ft));
        }, [
          () => ed({
            ...e.colors,
            ...i(S).colors
          }),
          () => i(I) === xn ? "Centre" : i(I) ? `${at(dn(Rn(i(S), i(I)), i(I)))}${$e(Rn(i(S), i(I)))}${i(wn) ? `. ${i(wn)}` : ""}` : ""
        ]), j(z, ze);
      };
      Le(jr, (z) => {
        e.at && i(N) && z(Cr);
      });
    }
    var ds = x(jr, 2);
    {
      var fs = (z) => {
        var he = r0();
        let ze;
        fe(() => ze = Mt(he, "", ze, {
          left: `${i(q).x ?? ""}px`,
          top: `${i(q).y ?? ""}px`
        })), j(z, he);
      };
      Le(ds, (z) => {
        i(q) && z(fs);
      });
    }
    j(t, nn), kt();
  }
  tn([
    "click"
  ]);
  var i0 = ur('<rect height="1"></rect>'), o0 = ur('<svg class="svg-pointer svelte-psqoir" data-part="pointer" aria-hidden="true" shape-rendering="crispEdges"></svg>');
  function a0(t, e) {
    _t(e, true);
    let n = At(e, "hotX", 3, 0), r = At(e, "hotY", 3, 0), s = At(e, "at", 19, () => ({
      x: 0,
      y: 0
    })), o = At(e, "scale", 3, 1), l = At(e, "dark", 3, "#000"), u = At(e, "light", 3, "#fff"), f = J(It(s().x)), h = J(It(s().y));
    const v = we(() => {
      const m = [];
      return e.rows.forEach((E, R) => {
        let S = 0;
        for (; S < E.length; ) {
          const O = E[S];
          if (O !== "X" && O !== ".") {
            S++;
            continue;
          }
          let M = S;
          for (; M < E.length && E[M] === O; ) M++;
          m.push({
            x: S,
            y: R,
            w: M - S,
            dark: O === "X"
          }), S = M;
        }
      }), m;
    }), g = we(() => Math.max(...e.rows.map((m) => m.length)));
    function y(m) {
      C(f, m.clientX, true), C(h, m.clientY, true);
    }
    var k = o0();
    Tn("pointermove", Hr, y), Tn("pointerdown", Hr, y);
    let A;
    rt(k, 21, () => i(v), ci, (m, E) => {
      var R = i0();
      fe(() => {
        ce(R, "x", i(E).x), ce(R, "y", i(E).y), ce(R, "width", i(E).w), ce(R, "fill", i(E).dark ? l() : u());
      }), j(m, R);
    }), _(k), fe(() => {
      ce(k, "width", i(g) * o()), ce(k, "height", e.rows.length * o()), ce(k, "viewBox", `0 0 ${i(g) ?? ""} ${e.rows.length ?? ""}`), A = Mt(k, "", A, {
        left: `${i(f) - n() * o()}px`,
        top: `${i(h) - r() * o()}px`
      });
    }), j(t, k), kt();
  }
  const td = {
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
  function Ir(t) {
    const e = Ci[t];
    return {
      label: e.label,
      about: e.disabled ? [
        `${e.label}: not ready yet`,
        td[t]
      ].filter(Boolean).join(`
`) : [
        `${e.label}, ${mc(e)}`,
        td[t]
      ].filter(Boolean).join(`
`),
      action: t,
      ...e.disabled ? {
        disabled: true
      } : {}
    };
  }
  const Ya = (t) => ((90 - t) % 360 + 360) % 360;
  function l0() {
    const t = ls({
      count: 6,
      first: Ya(270),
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
    ].map(Ir)), e = ls({
      count: 6,
      first: Ya(270),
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
    ].map(Ir));
    return ls({
      count: 8,
      first: Ya(0),
      clockwise: false,
      label: "Tools",
      note: `Every tool, around the pointer:
point at one and let go,
or flick without looking`
    }, [
      Ir("road"),
      Ir("bulldoze"),
      {
        label: "Zone",
        about: "Zones, police, fire, query",
        submenu: t
      },
      Ir("wire"),
      Ir("rail"),
      Ir("chalk"),
      {
        label: "Build",
        about: "Power, ports, stadium, park",
        submenu: e
      },
      Ir("eraser")
    ]);
  }
  var c0 = ne('<div class="instant-tip svelte-g597px" role="tooltip"> </div>');
  function u0(t, e) {
    _t(e, true);
    let n = J(null), r = J(0), s = J(0);
    pt(() => {
      if (Pn.text, Pn.x, Pn.y, !i(n) || !Pn.text) return;
      const f = i(n).getBoundingClientRect();
      C(r, Math.max(6, Math.min(innerWidth - f.width - 6, Pn.x - f.width / 2)), true), C(s, Pn.y + f.height > innerHeight - 6 ? Math.max(6, Pn.below - f.height - 6) : Pn.y, true);
    });
    var o = Wn(), l = vt(o);
    {
      var u = (f) => {
        var h = c0();
        let v;
        var g = T(h, true);
        _(h), sn(h, (y) => C(n, y), () => i(n)), fe(() => {
          v = Mt(h, "", v, {
            left: `${i(r) ?? ""}px`,
            top: `${i(s) ?? ""}px`
          }), Z(g, Pn.text);
        }), j(f, h);
      };
      Le(l, (f) => {
        Pn.text && f(u);
      });
    }
    j(t, o), kt();
  }
  const Wr = It({
    open: 0,
    x: 0,
    y: 0
  });
  if (typeof window < "u") {
    const t = (e) => {
      Wr.x = e.clientX, Wr.y = e.clientY;
    };
    addEventListener("pointermove", t, {
      capture: true,
      passive: true
    }), addEventListener("pointerdown", t, {
      capture: true,
      passive: true
    });
  }
  function Wo() {
    return vr(() => Wr.open++), () => {
      vr(() => Wr.open = Math.max(0, Wr.open - 1));
    };
  }
  const zo = typeof location > "u" ? false : new URLSearchParams(location.search).get("lock") === "1", d0 = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  }), Of = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  }), Dr = (t) => (t < 0 ? "-$" : "$") + d0.format(Math.abs(t)), gi = (t) => Of.format(t), nd = (t) => (t > 0 ? "+" : "") + Of.format(t), f0 = [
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
  ], xc = (t, e) => `${f0[t] ?? ""} ${e}`;
  var h0 = ne('<p class="waiting svelte-16u5g1o" role="status">The year is waiting for its budget.</p>'), p0 = ne('<div class="service indent svelte-16u5g1o"><label class="slider svelte-16u5g1o"><span class="name svelte-16u5g1o"> </span> <input type="range" min="0" max="100" step="1" class="svelte-16u5g1o"/> <span class="num svelte-16u5g1o"> </span></label> <div class="detail svelte-16u5g1o"> </div></div>'), m0 = ne('<button type="button" class="svelte-16u5g1o">Cancel</button>'), v0 = ne('<div data-panel-body="budget"><!> <section class="group"><h3 class="group-title">Taxes</h3> <label class="slider indent svelte-16u5g1o"><span class="name svelte-16u5g1o">Tax rate:</span> <input type="range" min="0" max="20" step="1" class="svelte-16u5g1o"/> <span class="num svelte-16u5g1o"> </span></label></section> <section class="group"><h3 class="group-title">Funding</h3> <!></section> <section class="group"><h3 class="group-title">This year</h3> <dl class="rows"><dt>Taxes collected</dt> <dd> </dd> <dt>Cash flow</dt> <dd> </dd> <dt>Previous funds</dt> <dd> </dd> <dt>Current funds</dt> <dd> </dd></dl></section> <div class="controls svelte-16u5g1o"><label class="check svelte-16u5g1o"><input type="checkbox"/> Auto-budget</label> <label class="check svelte-16u5g1o"><input type="checkbox"/> Pause</label></div> <div class="actions svelte-16u5g1o"><!> <button type="button" class="continue svelte-16u5g1o"> </button></div></div>');
  function g0(t, e) {
    _t(e, true);
    const n = we(yw), r = we(() => se.simPaused), s = () => void jt.dispatch("sim.toggle-pause", {
      source: "panel"
    });
    function o() {
      i(n).waiting && Cf(), se.simPaused && s();
    }
    var l = v0(), u = T(l);
    {
      var f = (ge) => {
        var Y = h0();
        j(ge, Y);
      };
      Le(u, (ge) => {
        i(n).waiting && ge(f);
      });
    }
    var h = x(u, 2), v = x(T(h), 2), g = x(T(v), 2);
    Lt(g);
    var y = x(g, 2), k = T(y);
    _(y), _(v), _(h);
    var A = x(h, 2), m = x(T(A), 2);
    rt(m, 16, () => Mf, (ge) => ge, (ge, Y) => {
      const ae = we(() => i(n)[Y]);
      var xe = p0(), Me = T(xe), ue = T(Me), Fe = T(ue);
      _(ue);
      var je = x(ue, 2);
      Lt(je);
      var Ye = x(je, 2), Q = T(Ye);
      _(Ye), _(Me);
      var B = x(Me, 2), oe = T(B);
      _(B), _(xe), fe((G, Ne, Oe, it) => {
        Z(Fe, `${gw[Y] ?? ""}:`), Un(je, G), Z(Q, `${Ne ?? ""}%`), Z(oe, `${Oe ?? ""} of ${it ?? ""} requested`);
      }, [
        () => Math.round(i(ae).percent * 100),
        () => Math.round(i(ae).percent * 100),
        () => Dr(i(ae).granted),
        () => Dr(i(ae).requested)
      ]), ie("input", je, (G) => Pf(Y, Number(G.currentTarget.value) / 100)), j(ge, xe);
    }), _(A);
    var E = x(A, 2), R = x(T(E), 2), S = x(T(R), 2), O = T(S, true);
    _(S);
    var M = x(S, 4);
    let I;
    var N = T(M, true);
    _(M);
    var U = x(M, 4), W = T(U, true);
    _(U);
    var me = x(U, 4), ye = T(me, true);
    _(me), _(R), _(E);
    var _e2 = x(E, 2), re = T(_e2), ve = T(re);
    Lt(ve), en(), _(re);
    var le = x(re, 2), ee = T(le);
    Lt(ee), en(), _(le), _(_e2);
    var ke = x(_e2, 2), K = T(ke);
    {
      var de = (ge) => {
        var Y = m0();
        ie("click", Y, function(...ae) {
          _w == null ? void 0 : _w.apply(this, ae);
        }), j(ge, Y);
      };
      Le(K, (ge) => {
        i(n).waiting && ge(de);
      });
    }
    var Se = x(K, 2), Pe = T(Se, true);
    _(Se), _(ke), _(l), fe((ge, Y, ae, xe) => {
      Un(g, i(n).tax), Z(k, `${i(n).tax ?? ""}%`), Z(O, ge), I = Ze(M, 1, "", null, I, {
        negative: i(n).cashFlow < 0,
        positive: i(n).cashFlow > 0
      }), Z(N, Y), Z(W, ae), Z(ye, xe), In(ve, i(n).auto), In(ee, i(r)), Se.disabled = !i(r) && !i(n).waiting, Z(Pe, i(n).waiting ? "Accept and continue" : "Continue");
    }, [
      () => Dr(i(n).collected),
      () => Dr(i(n).cashFlow),
      () => Dr(i(n).previous),
      () => Dr(i(n).current)
    ]), ie("input", g, (ge) => _c(Number(ge.currentTarget.value))), ie("change", ve, (ge) => bw(ge.currentTarget.checked)), ie("change", ee, s), ie("click", Se, o), j(t, l), kt();
  }
  tn([
    "input",
    "change",
    "click"
  ]);
  const Cs = "/tmp/micropolis-scratch.cty";
  function Ff(t) {
    const e = t.FS;
    if (!e) throw new Error("the engine was built without its file system exported (makefile EXPORTED_RUNTIME_METHODS)");
    try {
      e.mkdir("/tmp");
    } catch {
    }
    return e;
  }
  function yo(t, e) {
    const n = Ff(t);
    if (!e.saveFile(Cs)) throw new Error("the engine could not save the city");
    const r = n.readFile(Cs).slice();
    return n.unlink(Cs), r;
  }
  function Hl(t, e, n) {
    const r = Ff(t);
    r.writeFile(Cs, n);
    const s = e.loadCity(Cs);
    return r.unlink(Cs), s;
  }
  const y0 = "micropolis", Ho = "cities";
  function b0() {
    return new Promise((t, e) => {
      const n = indexedDB.open(y0, 1);
      n.onupgradeneeded = () => {
        n.result.objectStoreNames.contains(Ho) || n.result.createObjectStore(Ho, {
          keyPath: "id"
        });
      }, n.onsuccess = () => t(n.result), n.onerror = () => e(n.error);
    });
  }
  async function Zo(t, e) {
    const n = await b0();
    try {
      return await new Promise((r, s) => {
        const o = e(n.transaction(Ho, t).objectStore(Ho));
        o.onsuccess = () => r(o.result), o.onerror = () => s(o.error);
      });
    } finally {
      n.close();
    }
  }
  async function w0() {
    return (await Zo("readonly", (e) => e.getAll())).map(({ bytes: e, game: n, ...r }) => r).sort((e, n) => n.savedAt - e.savedAt);
  }
  async function _0(t) {
    const e = {
      ...t,
      id: t.id ?? crypto.randomUUID(),
      savedAt: Date.now()
    };
    await Zo("readwrite", (o) => o.put(e));
    const { bytes: n, game: r, ...s } = e;
    return s;
  }
  async function Ga(t) {
    return Zo("readonly", (e) => e.get(t));
  }
  async function k0(t) {
    await Zo("readwrite", (e) => e.delete(t));
  }
  function no(t, e) {
    const n = URL.createObjectURL(new Blob([
      t
    ], {
      type: "application/octet-stream"
    })), r = document.createElement("a");
    r.href = n, r.download = e, r.click(), setTimeout(() => URL.revokeObjectURL(n), 1e3);
  }
  const S0 = (t) => `${t.trim().replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "city"}.cty`, Tc = Symbol.for("yaml.alias"), Vl = Symbol.for("yaml.document"), zr = Symbol.for("yaml.map"), Nf = Symbol.for("yaml.pair"), gr = Symbol.for("yaml.scalar"), zs = Symbol.for("yaml.seq"), nr = Symbol.for("yaml.node.type"), Hs = (t) => !!t && typeof t == "object" && t[nr] === Tc, Oi = (t) => !!t && typeof t == "object" && t[nr] === Vl, Fi = (t) => !!t && typeof t == "object" && t[nr] === zr, un = (t) => !!t && typeof t == "object" && t[nr] === Nf, Xt = (t) => !!t && typeof t == "object" && t[nr] === gr, Ni = (t) => !!t && typeof t == "object" && t[nr] === zs;
  function ln(t) {
    if (t && typeof t == "object") switch (t[nr]) {
      case zr:
      case zs:
        return true;
    }
    return false;
  }
  function cn(t) {
    if (t && typeof t == "object") switch (t[nr]) {
      case Tc:
      case zr:
      case gr:
      case zs:
        return true;
    }
    return false;
  }
  const Df = (t) => (Xt(t) || ln(t)) && !!t.anchor, Zr = Symbol("break visit"), x0 = Symbol("skip children"), yi = Symbol("remove node");
  function Vs(t, e) {
    const n = T0(e);
    Oi(t) ? Es(null, t.contents, n, Object.freeze([
      t
    ])) === yi && (t.contents = null) : Es(null, t, n, Object.freeze([]));
  }
  Vs.BREAK = Zr;
  Vs.SKIP = x0;
  Vs.REMOVE = yi;
  function Es(t, e, n, r) {
    const s = E0(t, e, n, r);
    if (cn(s) || un(s)) return A0(t, r, s), Es(t, s, n, r);
    if (typeof s != "symbol") {
      if (ln(e)) {
        r = Object.freeze(r.concat(e));
        for (let o = 0; o < e.items.length; ++o) {
          const l = Es(o, e.items[o], n, r);
          if (typeof l == "number") o = l - 1;
          else {
            if (l === Zr) return Zr;
            l === yi && (e.items.splice(o, 1), o -= 1);
          }
        }
      } else if (un(e)) {
        r = Object.freeze(r.concat(e));
        const o = Es("key", e.key, n, r);
        if (o === Zr) return Zr;
        o === yi && (e.key = null);
        const l = Es("value", e.value, n, r);
        if (l === Zr) return Zr;
        l === yi && (e.value = null);
      }
    }
    return s;
  }
  function T0(t) {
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
  function E0(t, e, n, r) {
    var _a2, _b2, _c2, _d2, _e2;
    if (typeof n == "function") return n(t, e, r);
    if (Fi(e)) return (_a2 = n.Map) == null ? void 0 : _a2.call(n, t, e, r);
    if (Ni(e)) return (_b2 = n.Seq) == null ? void 0 : _b2.call(n, t, e, r);
    if (un(e)) return (_c2 = n.Pair) == null ? void 0 : _c2.call(n, t, e, r);
    if (Xt(e)) return (_d2 = n.Scalar) == null ? void 0 : _d2.call(n, t, e, r);
    if (Hs(e)) return (_e2 = n.Alias) == null ? void 0 : _e2.call(n, t, e, r);
  }
  function A0(t, e, n) {
    const r = e[e.length - 1];
    if (ln(r)) r.items[t] = n;
    else if (un(r)) t === "key" ? r.key = n : r.value = n;
    else if (Oi(r)) r.contents = n;
    else {
      const s = Hs(r) ? "alias" : "scalar";
      throw new Error(`Cannot replace node with ${s} parent`);
    }
  }
  const M0 = {
    "!": "%21",
    ",": "%2C",
    "[": "%5B",
    "]": "%5D",
    "{": "%7B",
    "}": "%7D"
  }, P0 = (t) => t.replace(/[!,[\]{}]/g, (e) => M0[e]);
  class Ln {
    constructor(e, n) {
      this.docStart = null, this.docEnd = false, this.yaml = Object.assign({}, Ln.defaultYaml, e), this.tags = Object.assign({}, Ln.defaultTags, n);
    }
    clone() {
      const e = new Ln(this.yaml, this.tags);
      return e.docStart = this.docStart, e;
    }
    atDocument() {
      const e = new Ln(this.yaml, this.tags);
      switch (this.yaml.version) {
        case "1.1":
          this.atNextDocument = true;
          break;
        case "1.2":
          this.atNextDocument = false, this.yaml = {
            explicit: Ln.defaultYaml.explicit,
            version: "1.2"
          }, this.tags = Object.assign({}, Ln.defaultTags);
          break;
      }
      return e;
    }
    add(e, n) {
      this.atNextDocument && (this.yaml = {
        explicit: Ln.defaultYaml.explicit,
        version: "1.1"
      }, this.tags = Object.assign({}, Ln.defaultTags), this.atNextDocument = false);
      const r = e.trim().split(/[ \t]+/), s = r.shift();
      switch (s) {
        case "%TAG": {
          if (r.length !== 2 && (n(0, "%TAG directive should contain exactly two parts"), r.length < 2)) return false;
          const [o, l] = r;
          return this.tags[o] = l, true;
        }
        case "%YAML": {
          if (this.yaml.explicit = true, r.length !== 1) return n(0, "%YAML directive should contain exactly one part"), false;
          const [o] = r;
          if (o === "1.1" || o === "1.2") return this.yaml.version = o, true;
          {
            const l = /^\d+\.\d+$/.test(o);
            return n(6, `Unsupported YAML version ${o}`, l), false;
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
        const l = e.slice(2, -1);
        return l === "!" || l === "!!" ? (n(`Verbatim tags aren't resolved, so ${e} is invalid.`), null) : (e[e.length - 1] !== ">" && n("Verbatim tags must end with a >"), l);
      }
      const [, r, s] = e.match(/^(.*!)([^!]*)$/s);
      s || n(`The ${e} tag has no suffix`);
      const o = this.tags[r];
      if (o) try {
        return o + decodeURIComponent(s);
      } catch (l) {
        return n(String(l)), null;
      }
      return r === "!" ? e : (n(`Could not resolve tag: ${e}`), null);
    }
    tagString(e) {
      for (const [n, r] of Object.entries(this.tags)) if (e.startsWith(r)) return n + P0(e.substring(r.length));
      return e[0] === "!" ? e : `!<${e}>`;
    }
    toString(e) {
      const n = this.yaml.explicit ? [
        `%YAML ${this.yaml.version || "1.2"}`
      ] : [], r = Object.entries(this.tags);
      let s;
      if (e && r.length > 0 && cn(e.contents)) {
        const o = {};
        Vs(e.contents, (l, u) => {
          cn(u) && u.tag && (o[u.tag] = true);
        }), s = Object.keys(o);
      } else s = [];
      for (const [o, l] of r) o === "!!" && l === "tag:yaml.org,2002:" || (!e || s.some((u) => u.startsWith(l))) && n.push(`%TAG ${o} ${l}`);
      return n.join(`
`);
    }
  }
  Ln.defaultYaml = {
    explicit: false,
    version: "1.2"
  };
  Ln.defaultTags = {
    "!!": "tag:yaml.org,2002:"
  };
  function Bf(t) {
    if (/[\x00-\x19\s,[\]{}]/.test(t)) {
      const n = `Anchor must not contain whitespace or control characters: ${JSON.stringify(t)}`;
      throw new Error(n);
    }
    return true;
  }
  function Uf(t) {
    const e = /* @__PURE__ */ new Set();
    return Vs(t, {
      Value(n, r) {
        r.anchor && e.add(r.anchor);
      }
    }), e;
  }
  function $f(t, e) {
    for (let n = 1; ; ++n) {
      const r = `${t}${n}`;
      if (!e.has(r)) return r;
    }
  }
  function C0(t, e) {
    const n = [], r = /* @__PURE__ */ new Map();
    let s = null;
    return {
      onAnchor: (o) => {
        n.push(o), s ?? (s = Uf(t));
        const l = $f(e, s);
        return s.add(l), l;
      },
      setAnchors: () => {
        for (const o of n) {
          const l = r.get(o);
          if (typeof l == "object" && l.anchor && (Xt(l.node) || ln(l.node))) l.node.anchor = l.anchor;
          else {
            const u = new Error("Failed to resolve repeated object (this should not happen)");
            throw u.source = o, u;
          }
        }
      },
      sourceObjects: r
    };
  }
  function As(t, e, n, r) {
    if (r && typeof r == "object") if (Array.isArray(r)) for (let s = 0, o = r.length; s < o; ++s) {
      const l = r[s], u = As(t, r, String(s), l);
      u === void 0 ? delete r[s] : u !== l && (r[s] = u);
    }
    else if (r instanceof Map) for (const s of Array.from(r.keys())) {
      const o = r.get(s), l = As(t, r, s, o);
      l === void 0 ? r.delete(s) : l !== o && r.set(s, l);
    }
    else if (r instanceof Set) for (const s of Array.from(r)) {
      const o = As(t, r, s, s);
      o === void 0 ? r.delete(s) : o !== s && (r.delete(s), r.add(o));
    }
    else for (const [s, o] of Object.entries(r)) {
      const l = As(t, r, s, o);
      l === void 0 ? delete r[s] : l !== o && (r[s] = l);
    }
    return t.call(e, n, r);
  }
  function er(t, e, n) {
    if (Array.isArray(t)) return t.map((r, s) => er(r, String(s), n));
    if (t && typeof t.toJSON == "function") {
      if (!n || !Df(t)) return t.toJSON(e, n);
      const r = {
        aliasCount: 0,
        count: 1,
        res: void 0
      };
      n.anchors.set(t, r), n.onCreate = (o) => {
        r.res = o, delete n.onCreate;
      };
      const s = t.toJSON(e, n);
      return n.onCreate && n.onCreate(s), s;
    }
    return typeof t == "bigint" && !(n == null ? void 0 : n.keep) ? Number(t) : t;
  }
  class Ec {
    constructor(e) {
      Object.defineProperty(this, nr, {
        value: e
      });
    }
    clone() {
      const e = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
      return this.range && (e.range = this.range.slice()), e;
    }
    toJS(e, { mapAsMap: n, maxAliasCount: r, onAnchor: s, reviver: o } = {}) {
      if (!Oi(e)) throw new TypeError("A document argument is required");
      const l = {
        anchors: /* @__PURE__ */ new Map(),
        doc: e,
        keep: true,
        mapAsMap: n === true,
        mapKeyWarned: false,
        maxAliasCount: typeof r == "number" ? r : 100
      }, u = er(this, "", l);
      if (typeof s == "function") for (const { count: f, res: h } of l.anchors.values()) s(h, f);
      return typeof o == "function" ? As(o, {
        "": u
      }, "", u) : u;
    }
  }
  class Ac extends Ec {
    constructor(e) {
      super(Tc), this.source = e, Object.defineProperty(this, "tag", {
        set() {
          throw new Error("Alias nodes cannot have tags");
        }
      });
    }
    resolve(e, n) {
      if ((n == null ? void 0 : n.maxAliasCount) === 0) throw new ReferenceError("Alias resolution is disabled");
      let r;
      (n == null ? void 0 : n.aliasResolveCache) ? r = n.aliasResolveCache : (r = [], Vs(e, {
        Node: (o, l) => {
          (Hs(l) || Df(l)) && r.push(l);
        }
      }), n && (n.aliasResolveCache = r));
      let s;
      for (const o of r) {
        if (o === this) break;
        o.anchor === this.source && (s = o);
      }
      return s;
    }
    toJSON(e, n) {
      if (!n) return {
        source: this.source
      };
      const { anchors: r, doc: s, maxAliasCount: o } = n, l = this.resolve(s, n);
      if (!l) {
        const f = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
        throw new ReferenceError(f);
      }
      let u = r.get(l);
      if (u || (er(l, null, n), u = r.get(l)), (u == null ? void 0 : u.res) === void 0) {
        const f = "This should not happen: Alias anchor was not resolved?";
        throw new ReferenceError(f);
      }
      if (o >= 0 && (u.count += 1, u.aliasCount === 0 && (u.aliasCount = bo(s, l, r)), u.count * u.aliasCount > o)) {
        const f = "Excessive alias count indicates a resource exhaustion attack";
        throw new ReferenceError(f);
      }
      return u.res;
    }
    toString(e, n, r) {
      const s = `*${this.source}`;
      if (e) {
        if (Bf(this.source), e.options.verifyAliasOrder && !e.anchors.has(this.source)) {
          const o = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
          throw new Error(o);
        }
        if (e.implicitKey) return `${s} `;
      }
      return s;
    }
  }
  function bo(t, e, n) {
    if (Hs(e)) {
      const r = e.resolve(t), s = n && r && n.get(r);
      return s ? s.count * s.aliasCount : 0;
    } else if (ln(e)) {
      let r = 0;
      for (const s of e.items) {
        const o = bo(t, s, n);
        o > r && (r = o);
      }
      return r;
    } else if (un(e)) {
      const r = bo(t, e.key, n), s = bo(t, e.value, n);
      return Math.max(r, s);
    }
    return 1;
  }
  const Wf = (t) => !t || typeof t != "function" && typeof t != "object";
  class st extends Ec {
    constructor(e) {
      super(gr), this.value = e;
    }
    toJSON(e, n) {
      return (n == null ? void 0 : n.keep) ? this.value : er(this.value, e, n);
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
  const R0 = "tag:yaml.org,2002:";
  function L0(t, e, n) {
    if (e) {
      const r = n.filter((o) => o.tag === e), s = r.find((o) => !o.format) ?? r[0];
      if (!s) throw new Error(`Tag ${e} not found`);
      return s;
    }
    return n.find((r) => {
      var _a2;
      return ((_a2 = r.identify) == null ? void 0 : _a2.call(r, t)) && !r.format;
    });
  }
  function Ai(t, e, n) {
    var _a2, _b2, _c2;
    if (Oi(t) && (t = t.contents), cn(t)) return t;
    if (un(t)) {
      const g = (_b2 = (_a2 = n.schema[zr]).createNode) == null ? void 0 : _b2.call(_a2, n.schema, null, n);
      return g.items.push(t), g;
    }
    (t instanceof String || t instanceof Number || t instanceof Boolean || typeof BigInt < "u" && t instanceof BigInt) && (t = t.valueOf());
    const { aliasDuplicateObjects: r, onAnchor: s, onTagObj: o, schema: l, sourceObjects: u } = n;
    let f;
    if (r && t && typeof t == "object") {
      if (f = u.get(t), f) return f.anchor ?? (f.anchor = s(t)), new Ac(f.anchor);
      f = {
        anchor: null,
        node: null
      }, u.set(t, f);
    }
    (e == null ? void 0 : e.startsWith("!!")) && (e = R0 + e.slice(2));
    let h = L0(t, e, l.tags);
    if (!h) {
      if (t && typeof t.toJSON == "function" && (t = t.toJSON()), !t || typeof t != "object") {
        const g = new st(t);
        return f && (f.node = g), g;
      }
      h = t instanceof Map ? l[zr] : Symbol.iterator in Object(t) ? l[zs] : l[zr];
    }
    o && (o(h), delete n.onTagObj);
    const v = (h == null ? void 0 : h.createNode) ? h.createNode(n.schema, t, n) : typeof ((_c2 = h == null ? void 0 : h.nodeClass) == null ? void 0 : _c2.from) == "function" ? h.nodeClass.from(n.schema, t, n) : new st(t);
    return e ? v.tag = e : h.default || (v.tag = h.tag), f && (f.node = v), v;
  }
  function Vo(t, e, n) {
    let r = n;
    for (let s = e.length - 1; s >= 0; --s) {
      const o = e[s];
      if (typeof o == "number" && Number.isInteger(o) && o >= 0) {
        const l = [];
        l[o] = r, r = l;
      } else r = /* @__PURE__ */ new Map([
        [
          o,
          r
        ]
      ]);
    }
    return Ai(r, void 0, {
      aliasDuplicateObjects: false,
      keepUndefined: false,
      onAnchor: () => {
        throw new Error("This should not happen, please report a bug.");
      },
      schema: t,
      sourceObjects: /* @__PURE__ */ new Map()
    });
  }
  const oi = (t) => t == null || typeof t == "object" && !!t[Symbol.iterator]().next().done;
  class zf extends Ec {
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
      if (oi(e)) this.add(n);
      else {
        const [r, ...s] = e, o = this.get(r, true);
        if (ln(o)) o.addIn(s, n);
        else if (o === void 0 && this.schema) this.set(r, Vo(this.schema, s, n));
        else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${s}`);
      }
    }
    deleteIn(e) {
      const [n, ...r] = e;
      if (r.length === 0) return this.delete(n);
      const s = this.get(n, true);
      if (ln(s)) return s.deleteIn(r);
      throw new Error(`Expected YAML collection at ${n}. Remaining path: ${r}`);
    }
    getIn(e, n) {
      const [r, ...s] = e, o = this.get(r, true);
      return s.length === 0 ? !n && Xt(o) ? o.value : o : ln(o) ? o.getIn(s, n) : void 0;
    }
    hasAllNullValues(e) {
      return this.items.every((n) => {
        if (!un(n)) return false;
        const r = n.value;
        return r == null || e && Xt(r) && r.value == null && !r.commentBefore && !r.comment && !r.tag;
      });
    }
    hasIn(e) {
      const [n, ...r] = e;
      if (r.length === 0) return this.has(n);
      const s = this.get(n, true);
      return ln(s) ? s.hasIn(r) : false;
    }
    setIn(e, n) {
      const [r, ...s] = e;
      if (s.length === 0) this.set(r, n);
      else {
        const o = this.get(r, true);
        if (ln(o)) o.setIn(s, n);
        else if (o === void 0 && this.schema) this.set(r, Vo(this.schema, s, n));
        else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${s}`);
      }
    }
  }
  const I0 = (t) => t.replace(/^(?!$)(?: $)?/gm, "#");
  function kr(t, e) {
    return /^\n+$/.test(t) ? t.substring(1) : e ? t.replace(/^(?! *$)/gm, e) : t;
  }
  const ss = (t, e, n) => t.endsWith(`
`) ? kr(n, e) : n.includes(`
`) ? `
` + kr(n, e) : (t.endsWith(" ") ? "" : " ") + n, Hf = "flow", jl = "block", wo = "quoted";
  function ea(t, e, n = "flow", { indentAtStart: r, lineWidth: s = 80, minContentWidth: o = 20, onFold: l, onOverflow: u } = {}) {
    if (!s || s < 0) return t;
    s < o && (o = 0);
    const f = Math.max(1 + o, 1 + s - e.length);
    if (t.length <= f) return t;
    const h = [], v = {};
    let g = s - e.length;
    typeof r == "number" && (r > s - Math.max(2, o) ? h.push(0) : g = s - r);
    let y, k, A = false, m = -1, E = -1, R = -1;
    n === jl && (m = rd(t, m, e.length), m !== -1 && (g = m + f));
    for (let O; O = t[m += 1]; ) {
      if (n === wo && O === "\\") {
        switch (E = m, t[m + 1]) {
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
        R = m;
      }
      if (O === `
`) n === jl && (m = rd(t, m, e.length)), g = m + e.length + f, y = void 0;
      else {
        if (O === " " && k && k !== " " && k !== `
` && k !== "	") {
          const M = t[m + 1];
          M && M !== " " && M !== `
` && M !== "	" && (y = m);
        }
        if (m >= g) if (y) h.push(y), g = y + f, y = void 0;
        else if (n === wo) {
          for (; k === " " || k === "	"; ) k = O, O = t[m += 1], A = true;
          const M = m > R + 1 ? m - 2 : E - 1;
          if (v[M]) return t;
          h.push(M), v[M] = true, g = M + f, y = void 0;
        } else A = true;
      }
      k = O;
    }
    if (A && u && u(), h.length === 0) return t;
    l && l();
    let S = t.slice(0, h[0]);
    for (let O = 0; O < h.length; ++O) {
      const M = h[O], I = h[O + 1] || t.length;
      M === 0 ? S = `
${e}${t.slice(0, I)}` : (n === wo && v[M] && (S += `${t[M]}\\`), S += `
${e}${t.slice(M + 1, I)}`);
    }
    return S;
  }
  function rd(t, e, n) {
    let r = e, s = e + 1, o = t[s];
    for (; o === " " || o === "	"; ) if (e < s + n) o = t[++e];
    else {
      do
        o = t[++e];
      while (o && o !== `
`);
      r = e, s = e + 1, o = t[s];
    }
    return r;
  }
  const ta = (t, e) => ({
    indentAtStart: e ? t.indent.length : t.indentAtStart,
    lineWidth: t.options.lineWidth,
    minContentWidth: t.options.minContentWidth
  }), na = (t) => /^(%|---|\.\.\.)/m.test(t);
  function O0(t, e, n) {
    if (!e || e < 0) return false;
    const r = e - n, s = t.length;
    if (s <= r) return false;
    for (let o = 0, l = 0; o < s; ++o) if (t[o] === `
`) {
      if (o - l > r) return true;
      if (l = o + 1, s - l <= r) return false;
    }
    return true;
  }
  function bi(t, e) {
    const n = JSON.stringify(t);
    if (e.options.doubleQuotedAsJSON) return n;
    const { implicitKey: r } = e, s = e.options.doubleQuotedMinMultiLineLength, o = e.indent || (na(t) ? "  " : "");
    let l = "", u = 0;
    for (let f = 0, h = n[f]; h; h = n[++f]) if (h === " " && n[f + 1] === "\\" && n[f + 2] === "n" && (l += n.slice(u, f) + "\\ ", f += 1, u = f, h = "\\"), h === "\\") switch (n[f + 1]) {
      case "u":
        {
          l += n.slice(u, f);
          const v = n.substr(f + 2, 4);
          switch (v) {
            case "0000":
              l += "\\0";
              break;
            case "0007":
              l += "\\a";
              break;
            case "000b":
              l += "\\v";
              break;
            case "001b":
              l += "\\e";
              break;
            case "0085":
              l += "\\N";
              break;
            case "00a0":
              l += "\\_";
              break;
            case "2028":
              l += "\\L";
              break;
            case "2029":
              l += "\\P";
              break;
            default:
              v.substr(0, 2) === "00" ? l += "\\x" + v.substr(2) : l += n.substr(f, 6);
          }
          f += 5, u = f + 1;
        }
        break;
      case "n":
        if (r || n[f + 2] === '"' || n.length < s) f += 1;
        else {
          for (l += n.slice(u, f) + `

`; n[f + 2] === "\\" && n[f + 3] === "n" && n[f + 4] !== '"'; ) l += `
`, f += 2;
          l += o, n[f + 2] === " " && (l += "\\"), f += 1, u = f + 1;
        }
        break;
      default:
        f += 1;
    }
    return l = u ? l + n.slice(u) : n, r ? l : ea(l, o, wo, ta(e, false));
  }
  function ql(t, e) {
    if (e.options.singleQuote === false || e.implicitKey && t.includes(`
`) || /[ \t]\n|\n[ \t]/.test(t)) return bi(t, e);
    const n = e.indent || (na(t) ? "  " : ""), r = "'" + t.replace(/'/g, "''").replace(/\n+/g, `$&
${n}`) + "'";
    return e.implicitKey ? r : ea(r, n, Hf, ta(e, false));
  }
  function Ms(t, e) {
    const { singleQuote: n } = e.options;
    let r;
    if (n === false) r = bi;
    else {
      const s = t.includes('"'), o = t.includes("'");
      s && !o ? r = ql : o && !s ? r = bi : r = n ? ql : bi;
    }
    return r(t, e);
  }
  let Yl;
  try {
    Yl = new RegExp(`(^|(?<!
))
+(?!
|$)`, "g");
  } catch {
    Yl = /\n+(?!\n|$)/g;
  }
  function _o({ comment: t, type: e, value: n }, r, s, o) {
    const { blockQuote: l, commentString: u, lineWidth: f } = r.options;
    if (!l || /\n[\t ]+$/.test(n)) return Ms(n, r);
    const h = r.indent || (r.forceBlockIndent || na(n) ? "  " : ""), v = l === "literal" ? true : l === "folded" || e === st.BLOCK_FOLDED ? false : e === st.BLOCK_LITERAL ? true : !O0(n, f, h.length);
    if (!n) return v ? `|
` : `>
`;
    let g, y;
    for (y = n.length; y > 0; --y) {
      const I = n[y - 1];
      if (I !== `
` && I !== "	" && I !== " ") break;
    }
    let k = n.substring(y);
    const A = k.indexOf(`
`);
    A === -1 ? g = "-" : n === k || A !== k.length - 1 ? (g = "+", o && o()) : g = "", k && (n = n.slice(0, -k.length), k[k.length - 1] === `
` && (k = k.slice(0, -1)), k = k.replace(Yl, `$&${h}`));
    let m = false, E, R = -1;
    for (E = 0; E < n.length; ++E) {
      const I = n[E];
      if (I === " ") m = true;
      else if (I === `
`) R = E;
      else break;
    }
    let S = n.substring(0, R < E ? R + 1 : E);
    S && (n = n.substring(S.length), S = S.replace(/\n+/g, `$&${h}`));
    let M = (m ? h ? "2" : "1" : "") + g;
    if (t && (M += " " + u(t.replace(/ ?[\r\n]+/g, " ")), s && s()), !v) {
      const I = n.replace(/\n+/g, `
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g, "$1$2").replace(/\n+/g, `$&${h}`);
      let N = false;
      const U = ta(r, true);
      l !== "folded" && e !== st.BLOCK_FOLDED && (U.onOverflow = () => {
        N = true;
      });
      const W = ea(`${S}${I}${k}`, h, jl, U);
      if (!N) return `>${M}
${h}${W}`;
    }
    return n = n.replace(/\n+/g, `$&${h}`), `|${M}
${h}${S}${n}${k}`;
  }
  function F0(t, e, n, r) {
    const { type: s, value: o } = t, { actualString: l, implicitKey: u, indent: f, indentStep: h, inFlow: v } = e;
    if (u && o.includes(`
`) || v && /[[\]{},]/.test(o)) return Ms(o, e);
    if (/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(o)) return u || v || !o.includes(`
`) ? Ms(o, e) : _o(t, e, n, r);
    if (!u && !v && s !== st.PLAIN && o.includes(`
`)) return _o(t, e, n, r);
    if (na(o)) {
      if (f === "") return e.forceBlockIndent = true, _o(t, e, n, r);
      if (u && f === h) return Ms(o, e);
    }
    const g = o.replace(/\n+/g, `$&
${f}`);
    if (l) {
      const y = (m) => {
        var _a2;
        return m.default && m.tag !== "tag:yaml.org,2002:str" && ((_a2 = m.test) == null ? void 0 : _a2.test(g));
      }, { compat: k, tags: A } = e.doc.schema;
      if (A.some(y) || (k == null ? void 0 : k.some(y))) return Ms(o, e);
    }
    return u ? g : ea(g, f, Hf, ta(e, false));
  }
  function Mc(t, e, n, r) {
    const { implicitKey: s, inFlow: o } = e, l = typeof t.value == "string" ? t : Object.assign({}, t, {
      value: String(t.value)
    });
    let { type: u } = t;
    u !== st.QUOTE_DOUBLE && /[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(l.value) && (u = st.QUOTE_DOUBLE);
    const f = (v) => {
      switch (v) {
        case st.BLOCK_FOLDED:
        case st.BLOCK_LITERAL:
          return s || o ? Ms(l.value, e) : _o(l, e, n, r);
        case st.QUOTE_DOUBLE:
          return bi(l.value, e);
        case st.QUOTE_SINGLE:
          return ql(l.value, e);
        case st.PLAIN:
          return F0(l, e, n, r);
        default:
          return null;
      }
    };
    let h = f(u);
    if (h === null) {
      const { defaultKeyType: v, defaultStringType: g } = e.options, y = s && v || g;
      if (h = f(y), h === null) throw new Error(`Unsupported default string type ${y}`);
    }
    return h;
  }
  function Vf(t, e) {
    const n = Object.assign({
      blockQuote: true,
      commentString: I0,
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
  function N0(t, e) {
    var _a2;
    if (e.tag) {
      const s = t.filter((o) => o.tag === e.tag);
      if (s.length > 0) return s.find((o) => o.format === e.format) ?? s[0];
    }
    let n, r;
    if (Xt(e)) {
      r = e.value;
      let s = t.filter((o) => {
        var _a3;
        return (_a3 = o.identify) == null ? void 0 : _a3.call(o, r);
      });
      if (s.length > 1) {
        const o = s.filter((l) => l.test);
        o.length > 0 && (s = o);
      }
      n = s.find((o) => o.format === e.format) ?? s.find((o) => !o.format);
    } else r = e, n = t.find((s) => s.nodeClass && r instanceof s.nodeClass);
    if (!n) {
      const s = ((_a2 = r == null ? void 0 : r.constructor) == null ? void 0 : _a2.name) ?? (r === null ? "null" : typeof r);
      throw new Error(`Tag not resolved for ${s} value`);
    }
    return n;
  }
  function D0(t, e, { anchors: n, doc: r }) {
    if (!r.directives) return "";
    const s = [], o = (Xt(t) || ln(t)) && t.anchor;
    o && Bf(o) && (n.add(o), s.push(`&${o}`));
    const l = t.tag ?? (e.default ? null : e.tag);
    return l && s.push(r.directives.tagString(l)), s.join(" ");
  }
  function Bs(t, e, n, r) {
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
    const o = cn(t) ? t : e.doc.createNode(t, {
      onTagObj: (f) => s = f
    });
    s ?? (s = N0(e.doc.schema.tags, o));
    const l = D0(o, s, e);
    l.length > 0 && (e.indentAtStart = (e.indentAtStart ?? 0) + l.length + 1);
    const u = typeof s.stringify == "function" ? s.stringify(o, e, n, r) : Xt(o) ? Mc(o, e, n, r) : o.toString(e, n, r);
    return l ? Xt(o) || u[0] === "{" || u[0] === "[" ? `${l} ${u}` : `${l}
${e.indent}${u}` : u;
  }
  function B0({ key: t, value: e }, n, r, s) {
    const { allNullValues: o, doc: l, indent: u, indentStep: f, options: { commentString: h, indentSeq: v, simpleKeys: g } } = n;
    let y = cn(t) && t.comment || null;
    if (g) {
      if (y) throw new Error("With simple keys, key nodes cannot have comments");
      if (ln(t) || !cn(t) && typeof t == "object") {
        const U = "With simple keys, collection cannot be used as a key value";
        throw new Error(U);
      }
    }
    let k = !g && (!t || y && e == null && !n.inFlow || ln(t) || (Xt(t) ? t.type === st.BLOCK_FOLDED || t.type === st.BLOCK_LITERAL : typeof t == "object"));
    n = Object.assign({}, n, {
      allNullValues: false,
      implicitKey: !k && (g || !o),
      indent: u + f
    });
    let A = false, m = false, E = Bs(t, n, () => A = true, () => m = true);
    if (!k && !n.inFlow && E.length > 1024) {
      if (g) throw new Error("With simple keys, single line scalar must not span more than 1024 characters");
      k = true;
    }
    if (n.inFlow) {
      if (o || e == null) return A && r && r(), E === "" ? "?" : k ? `? ${E}` : E;
    } else if (o && !g || e == null && k) return E = `? ${E}`, y && !A ? E += ss(E, n.indent, h(y)) : m && s && s(), E;
    A && (y = null), k ? (y && (E += ss(E, n.indent, h(y))), E = `? ${E}
${u}:`) : (E = `${E}:`, y && (E += ss(E, n.indent, h(y))));
    let R, S, O;
    cn(e) ? (R = !!e.spaceBefore, S = e.commentBefore, O = e.comment) : (R = false, S = null, O = null, e && typeof e == "object" && (e = l.createNode(e))), n.implicitKey = false, !k && !y && Xt(e) && (n.indentAtStart = E.length + 1), m = false, !v && f.length >= 2 && !n.inFlow && !k && Ni(e) && !e.flow && !e.tag && !e.anchor && (n.indent = n.indent.substring(2));
    let M = false;
    const I = Bs(e, n, () => M = true, () => m = true);
    let N = " ";
    if (y || R || S) {
      if (N = R ? `
` : "", S) {
        const U = h(S);
        N += `
${kr(U, n.indent)}`;
      }
      I === "" && !n.inFlow ? N === `
` && O && (N = `

`) : N += `
${n.indent}`;
    } else if (!k && ln(e)) {
      const U = I[0], W = I.indexOf(`
`), me = W !== -1, ye = n.inFlow ?? e.flow ?? e.items.length === 0;
      if (me || !ye) {
        let _e2 = false;
        if (me && (U === "&" || U === "!")) {
          let re = I.indexOf(" ");
          U === "&" && re !== -1 && re < W && I[re + 1] === "!" && (re = I.indexOf(" ", re + 1)), (re === -1 || W < re) && (_e2 = true);
        }
        _e2 || (N = `
${n.indent}`);
      }
    } else (I === "" || I[0] === `
`) && (N = "");
    return E += N + I, n.inFlow ? M && r && r() : O && !M ? E += ss(E, n.indent, h(O)) : m && s && s(), E;
  }
  function jf(t, e) {
    (t === "debug" || t === "warn") && console.warn(e);
  }
  const ro = "<<", Mr = {
    identify: (t) => t === ro || typeof t == "symbol" && t.description === ro,
    default: "key",
    tag: "tag:yaml.org,2002:merge",
    test: /^<<$/,
    resolve: () => Object.assign(new st(Symbol(ro)), {
      addToJSMap: qf
    }),
    stringify: () => ro
  }, U0 = (t, e) => (Mr.identify(e) || Xt(e) && (!e.type || e.type === st.PLAIN) && Mr.identify(e.value)) && (t == null ? void 0 : t.doc.schema.tags.some((n) => n.tag === Mr.tag && n.default));
  function qf(t, e, n) {
    const r = Yf(t, n);
    if (Ni(r)) for (const s of r.items) Xa(t, e, s);
    else if (Array.isArray(r)) for (const s of r) Xa(t, e, s);
    else Xa(t, e, r);
  }
  function Xa(t, e, n) {
    const r = Yf(t, n);
    if (!Fi(r)) throw new Error("Merge sources must be maps or map aliases");
    const s = r.toJSON(null, t, Map);
    for (const [o, l] of s) e instanceof Map ? e.has(o) || e.set(o, l) : e instanceof Set ? e.add(o) : Object.prototype.hasOwnProperty.call(e, o) || Object.defineProperty(e, o, {
      value: l,
      writable: true,
      enumerable: true,
      configurable: true
    });
    return e;
  }
  function Yf(t, e) {
    return t && Hs(e) ? e.resolve(t.doc, t) : e;
  }
  function Gf(t, e, { key: n, value: r }) {
    if (cn(n) && n.addToJSMap) n.addToJSMap(t, e, r);
    else if (U0(t, n)) qf(t, e, r);
    else {
      const s = er(n, "", t);
      if (e instanceof Map) e.set(s, er(r, s, t));
      else if (e instanceof Set) e.add(s);
      else {
        const o = $0(n, s, t), l = er(r, o, t);
        o in e ? Object.defineProperty(e, o, {
          value: l,
          writable: true,
          enumerable: true,
          configurable: true
        }) : e[o] = l;
      }
    }
    return e;
  }
  function $0(t, e, n) {
    if (e === null) return "";
    if (typeof e != "object") return String(e);
    if (cn(t) && (n == null ? void 0 : n.doc)) {
      const r = Vf(n.doc, {});
      r.anchors = /* @__PURE__ */ new Set();
      for (const o of n.anchors.keys()) r.anchors.add(o.anchor);
      r.inFlow = true, r.inStringifyKey = true;
      const s = t.toString(r);
      if (!n.mapKeyWarned) {
        let o = JSON.stringify(s);
        o.length > 40 && (o = o.substring(0, 36) + '..."'), jf(n.doc.options.logLevel, `Keys with collection values will be stringified due to JS Object restrictions: ${o}. Set mapAsMap: true to use object keys.`), n.mapKeyWarned = true;
      }
      return s;
    }
    return JSON.stringify(e);
  }
  function Pc(t, e, n) {
    const r = Ai(t, void 0, n), s = Ai(e, void 0, n);
    return new Fn(r, s);
  }
  class Fn {
    constructor(e, n = null) {
      Object.defineProperty(this, nr, {
        value: Nf
      }), this.key = e, this.value = n;
    }
    clone(e) {
      let { key: n, value: r } = this;
      return cn(n) && (n = n.clone(e)), cn(r) && (r = r.clone(e)), new Fn(n, r);
    }
    toJSON(e, n) {
      const r = (n == null ? void 0 : n.mapAsMap) ? /* @__PURE__ */ new Map() : {};
      return Gf(n, r, this);
    }
    toString(e, n, r) {
      return (e == null ? void 0 : e.doc) ? B0(this, e, n, r) : JSON.stringify(this);
    }
  }
  function Xf(t, e, n) {
    return (e.inFlow ?? t.flow ? z0 : W0)(t, e, n);
  }
  function W0({ comment: t, items: e }, n, { blockItemPrefix: r, flowChars: s, itemIndent: o, onChompKeep: l, onComment: u }) {
    const { indent: f, options: { commentString: h } } = n, v = Object.assign({}, n, {
      indent: o,
      type: null
    });
    let g = false;
    const y = [];
    for (let A = 0; A < e.length; ++A) {
      const m = e[A];
      let E = null;
      if (cn(m)) !g && m.spaceBefore && y.push(""), jo(n, y, m.commentBefore, g), m.comment && (E = m.comment);
      else if (un(m)) {
        const S = cn(m.key) ? m.key : null;
        S && (!g && S.spaceBefore && y.push(""), jo(n, y, S.commentBefore, g));
      }
      g = false;
      let R = Bs(m, v, () => E = null, () => g = true);
      E && (R += ss(R, o, h(E))), g && E && (g = false), y.push(r + R);
    }
    let k;
    if (y.length === 0) k = s.start + s.end;
    else {
      k = y[0];
      for (let A = 1; A < y.length; ++A) {
        const m = y[A];
        k += m ? `
${f}${m}` : `
`;
      }
    }
    return t ? (k += `
` + kr(h(t), f), u && u()) : g && l && l(), k;
  }
  function z0({ items: t }, e, { flowChars: n, itemIndent: r }) {
    const { indent: s, indentStep: o, flowCollectionPadding: l, options: { commentString: u } } = e;
    r += o;
    const f = Object.assign({}, e, {
      indent: r,
      inFlow: true,
      type: null
    });
    let h = false, v = 0;
    const g = [];
    for (let A = 0; A < t.length; ++A) {
      const m = t[A];
      let E = null;
      if (cn(m)) m.spaceBefore && g.push(""), jo(e, g, m.commentBefore, false), m.comment && (E = m.comment);
      else if (un(m)) {
        const S = cn(m.key) ? m.key : null;
        S && (S.spaceBefore && g.push(""), jo(e, g, S.commentBefore, false), S.comment && (h = true));
        const O = cn(m.value) ? m.value : null;
        O ? (O.comment && (E = O.comment), O.commentBefore && (h = true)) : m.value == null && (S == null ? void 0 : S.comment) && (E = S.comment);
      }
      E && (h = true);
      let R = Bs(m, f, () => E = null);
      h || (h = g.length > v || R.includes(`
`)), A < t.length - 1 ? R += "," : e.options.trailingComma && (e.options.lineWidth > 0 && (h || (h = g.reduce((S, O) => S + O.length + 2, 2) + (R.length + 2) > e.options.lineWidth)), h && (R += ",")), E && (R += ss(R, r, u(E))), g.push(R), v = g.length;
    }
    const { start: y, end: k } = n;
    if (g.length === 0) return y + k;
    if (!h) {
      const A = g.reduce((m, E) => m + E.length + 2, 2);
      h = e.options.lineWidth > 0 && A > e.options.lineWidth;
    }
    if (h) {
      let A = y;
      for (const m of g) A += m ? `
${o}${s}${m}` : `
`;
      return `${A}
${s}${k}`;
    } else return `${y}${l}${g.join(" ")}${l}${k}`;
  }
  function jo({ indent: t, options: { commentString: e } }, n, r, s) {
    if (r && s && (r = r.replace(/^\n+/, "")), r) {
      const o = kr(e(r), t);
      n.push(o.trimStart());
    }
  }
  function is(t, e) {
    const n = Xt(e) ? e.value : e;
    for (const r of t) if (un(r) && (r.key === e || r.key === n || Xt(r.key) && r.key.value === n)) return r;
  }
  class Zn extends zf {
    static get tagName() {
      return "tag:yaml.org,2002:map";
    }
    constructor(e) {
      super(zr, e), this.items = [];
    }
    static from(e, n, r) {
      const { keepUndefined: s, replacer: o } = r, l = new this(e), u = (f, h) => {
        if (typeof o == "function") h = o.call(n, f, h);
        else if (Array.isArray(o) && !o.includes(f)) return;
        (h !== void 0 || s) && l.items.push(Pc(f, h, r));
      };
      if (n instanceof Map) for (const [f, h] of n) u(f, h);
      else if (n && typeof n == "object") for (const f of Object.keys(n)) u(f, n[f]);
      return typeof e.sortMapEntries == "function" && l.items.sort(e.sortMapEntries), l;
    }
    add(e, n) {
      var _a2;
      let r;
      un(e) ? r = e : !e || typeof e != "object" || !("key" in e) ? r = new Fn(e, e == null ? void 0 : e.value) : r = new Fn(e.key, e.value);
      const s = is(this.items, r.key), o = (_a2 = this.schema) == null ? void 0 : _a2.sortMapEntries;
      if (s) {
        if (!n) throw new Error(`Key ${r.key} already set`);
        Xt(s.value) && Wf(r.value) ? s.value.value = r.value : s.value = r.value;
      } else if (o) {
        const l = this.items.findIndex((u) => o(r, u) < 0);
        l === -1 ? this.items.push(r) : this.items.splice(l, 0, r);
      } else this.items.push(r);
    }
    delete(e) {
      const n = is(this.items, e);
      return n ? this.items.splice(this.items.indexOf(n), 1).length > 0 : false;
    }
    get(e, n) {
      var _a2;
      const s = (_a2 = is(this.items, e)) == null ? void 0 : _a2.value;
      return (!n && Xt(s) ? s.value : s) ?? void 0;
    }
    has(e) {
      return !!is(this.items, e);
    }
    set(e, n) {
      this.add(new Fn(e, n), true);
    }
    toJSON(e, n, r) {
      const s = r ? new r() : (n == null ? void 0 : n.mapAsMap) ? /* @__PURE__ */ new Map() : {};
      (n == null ? void 0 : n.onCreate) && n.onCreate(s);
      for (const o of this.items) Gf(n, s, o);
      return s;
    }
    toString(e, n, r) {
      if (!e) return JSON.stringify(this);
      for (const s of this.items) if (!un(s)) throw new Error(`Map items must all be pairs; found ${JSON.stringify(s)} instead`);
      return !e.allNullValues && this.hasAllNullValues(false) && (e = Object.assign({}, e, {
        allNullValues: true
      })), Xf(this, e, {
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
  const js = {
    collection: "map",
    default: true,
    nodeClass: Zn,
    tag: "tag:yaml.org,2002:map",
    resolve(t, e) {
      return Fi(t) || e("Expected a mapping for this tag"), t;
    },
    createNode: (t, e, n) => Zn.from(t, e, n)
  };
  class cs extends zf {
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
      const n = so(e);
      return typeof n != "number" ? false : this.items.splice(n, 1).length > 0;
    }
    get(e, n) {
      const r = so(e);
      if (typeof r != "number") return;
      const s = this.items[r];
      return !n && Xt(s) ? s.value : s;
    }
    has(e) {
      const n = so(e);
      return typeof n == "number" && n < this.items.length;
    }
    set(e, n) {
      const r = so(e);
      if (typeof r != "number") throw new Error(`Expected a valid index, not ${e}.`);
      const s = this.items[r];
      Xt(s) && Wf(n) ? s.value = n : this.items[r] = n;
    }
    toJSON(e, n) {
      const r = [];
      (n == null ? void 0 : n.onCreate) && n.onCreate(r);
      let s = 0;
      for (const o of this.items) r.push(er(o, String(s++), n));
      return r;
    }
    toString(e, n, r) {
      return e ? Xf(this, e, {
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
      const { replacer: s } = r, o = new this(e);
      if (n && Symbol.iterator in Object(n)) {
        let l = 0;
        for (let u of n) {
          if (typeof s == "function") {
            const f = n instanceof Set ? u : String(l++);
            u = s.call(n, f, u);
          }
          o.items.push(Ai(u, void 0, r));
        }
      }
      return o;
    }
  }
  function so(t) {
    let e = Xt(t) ? t.value : t;
    return e && typeof e == "string" && (e = Number(e)), typeof e == "number" && Number.isInteger(e) && e >= 0 ? e : null;
  }
  const qs = {
    collection: "seq",
    default: true,
    nodeClass: cs,
    tag: "tag:yaml.org,2002:seq",
    resolve(t, e) {
      return Ni(t) || e("Expected a sequence for this tag"), t;
    },
    createNode: (t, e, n) => cs.from(t, e, n)
  }, ra = {
    identify: (t) => typeof t == "string",
    default: true,
    tag: "tag:yaml.org,2002:str",
    resolve: (t) => t,
    stringify(t, e, n, r) {
      return e = Object.assign({
        actualString: true
      }, e), Mc(t, e, n, r);
    }
  }, sa = {
    identify: (t) => t == null,
    createNode: () => new st(null),
    default: true,
    tag: "tag:yaml.org,2002:null",
    test: /^(?:~|[Nn]ull|NULL)?$/,
    resolve: () => new st(null),
    stringify: ({ source: t }, e) => typeof t == "string" && sa.test.test(t) ? t : e.options.nullStr
  }, Cc = {
    identify: (t) => typeof t == "boolean",
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,
    resolve: (t) => new st(t[0] === "t" || t[0] === "T"),
    stringify({ source: t, value: e }, n) {
      if (t && Cc.test.test(t)) {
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
    let o = Object.is(r, -0) ? "-0" : JSON.stringify(r);
    if (!t && e && (!n || n === "tag:yaml.org,2002:float") && /^-?\d/.test(o) && !o.includes("e")) {
      let l = o.indexOf(".");
      l < 0 && (l = o.length, o += ".");
      let u = e - (o.length - l - 1);
      for (; u-- > 0; ) o += "0";
    }
    return o;
  }
  const Kf = {
    identify: (t) => typeof t == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
    resolve: (t) => t.slice(-3).toLowerCase() === "nan" ? NaN : t[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
    stringify: dr
  }, Jf = {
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
  }, Qf = {
    identify: (t) => typeof t == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,
    resolve(t) {
      const e = new st(parseFloat(t)), n = t.indexOf(".");
      return n !== -1 && t[t.length - 1] === "0" && (e.minFractionDigits = t.length - n - 1), e;
    },
    stringify: dr
  }, ia = (t) => typeof t == "bigint" || Number.isInteger(t), Rc = (t, e, n, { intAsBigInt: r }) => r ? BigInt(t) : parseInt(t.substring(e), n);
  function Zf(t, e, n) {
    const { value: r } = t;
    return ia(r) && r >= 0 ? n + r.toString(e) : dr(t);
  }
  const eh = {
    identify: (t) => ia(t) && t >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^0o[0-7]+$/,
    resolve: (t, e, n) => Rc(t, 2, 8, n),
    stringify: (t) => Zf(t, 8, "0o")
  }, th = {
    identify: ia,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9]+$/,
    resolve: (t, e, n) => Rc(t, 0, 10, n),
    stringify: dr
  }, nh = {
    identify: (t) => ia(t) && t >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^0x[0-9a-fA-F]+$/,
    resolve: (t, e, n) => Rc(t, 2, 16, n),
    stringify: (t) => Zf(t, 16, "0x")
  }, H0 = [
    js,
    qs,
    ra,
    sa,
    Cc,
    eh,
    th,
    nh,
    Kf,
    Jf,
    Qf
  ];
  function sd(t) {
    return typeof t == "bigint" || Number.isInteger(t);
  }
  const io = ({ value: t }) => JSON.stringify(t), V0 = [
    {
      identify: (t) => typeof t == "string",
      default: true,
      tag: "tag:yaml.org,2002:str",
      resolve: (t) => t,
      stringify: io
    },
    {
      identify: (t) => t == null,
      createNode: () => new st(null),
      default: true,
      tag: "tag:yaml.org,2002:null",
      test: /^null$/,
      resolve: () => null,
      stringify: io
    },
    {
      identify: (t) => typeof t == "boolean",
      default: true,
      tag: "tag:yaml.org,2002:bool",
      test: /^true$|^false$/,
      resolve: (t) => t === "true",
      stringify: io
    },
    {
      identify: sd,
      default: true,
      tag: "tag:yaml.org,2002:int",
      test: /^-?(?:0|[1-9][0-9]*)$/,
      resolve: (t, e, { intAsBigInt: n }) => n ? BigInt(t) : parseInt(t, 10),
      stringify: ({ value: t }) => sd(t) ? t.toString() : JSON.stringify(t)
    },
    {
      identify: (t) => typeof t == "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      test: /^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,
      resolve: (t) => parseFloat(t),
      stringify: io
    }
  ], j0 = {
    default: true,
    tag: "",
    test: /^/,
    resolve(t, e) {
      return e(`Unresolved plain scalar ${JSON.stringify(t)}`), t;
    }
  }, q0 = [
    js,
    qs
  ].concat(V0, j0), Lc = {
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
    stringify({ comment: t, type: e, value: n }, r, s, o) {
      if (!n) return "";
      const l = n;
      let u;
      if (typeof btoa == "function") {
        let f = "";
        for (let h = 0; h < l.length; ++h) f += String.fromCharCode(l[h]);
        u = btoa(f);
      } else throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");
      if (e ?? (e = st.BLOCK_LITERAL), e !== st.QUOTE_DOUBLE) {
        const f = Math.max(r.options.lineWidth - r.indent.length, r.options.minContentWidth), h = Math.ceil(u.length / f), v = new Array(h);
        for (let g = 0, y = 0; g < h; ++g, y += f) v[g] = u.substr(y, f);
        u = v.join(e === st.BLOCK_LITERAL ? `
` : " ");
      }
      return Mc({
        comment: t,
        type: e,
        value: u
      }, r, s, o);
    }
  };
  function rh(t, e) {
    if (Ni(t)) for (let n = 0; n < t.items.length; ++n) {
      let r = t.items[n];
      if (!un(r)) {
        if (Fi(r)) {
          r.items.length > 1 && e("Each pair must have its own sequence indicator");
          const s = r.items[0] || new Fn(new st(null));
          if (r.commentBefore && (s.key.commentBefore = s.key.commentBefore ? `${r.commentBefore}
${s.key.commentBefore}` : r.commentBefore), r.comment) {
            const o = s.value ?? s.key;
            o.comment = o.comment ? `${r.comment}
${o.comment}` : r.comment;
          }
          r = s;
        }
        t.items[n] = un(r) ? r : new Fn(r);
      }
    }
    else e("Expected a sequence for this tag");
    return t;
  }
  function sh(t, e, n) {
    const { replacer: r } = n, s = new cs(t);
    s.tag = "tag:yaml.org,2002:pairs";
    let o = 0;
    if (e && Symbol.iterator in Object(e)) for (let l of e) {
      typeof r == "function" && (l = r.call(e, String(o++), l));
      let u, f;
      if (Array.isArray(l)) if (l.length === 2) u = l[0], f = l[1];
      else throw new TypeError(`Expected [key, value] tuple: ${l}`);
      else if (l && l instanceof Object) {
        const h = Object.keys(l);
        if (h.length === 1) u = h[0], f = l[u];
        else throw new TypeError(`Expected tuple with one key, not ${h.length} keys`);
      } else u = l;
      s.items.push(Pc(u, f, n));
    }
    return s;
  }
  const Ic = {
    collection: "seq",
    default: false,
    tag: "tag:yaml.org,2002:pairs",
    resolve: rh,
    createNode: sh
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
        let o, l;
        if (un(s) ? (o = er(s.key, "", n), l = er(s.value, o, n)) : o = er(s, "", n), r.has(o)) throw new Error("Ordered maps must not include duplicate keys");
        r.set(o, l);
      }
      return r;
    }
    static from(e, n, r) {
      const s = sh(e, n, r), o = new this();
      return o.items = s.items, o;
    }
  }
  Rs.tag = "tag:yaml.org,2002:omap";
  const Oc = {
    collection: "seq",
    identify: (t) => t instanceof Map,
    nodeClass: Rs,
    default: false,
    tag: "tag:yaml.org,2002:omap",
    resolve(t, e) {
      const n = rh(t, e), r = [];
      for (const { key: s } of n.items) Xt(s) && (r.includes(s.value) ? e(`Ordered maps must not include duplicate keys: ${s.value}`) : r.push(s.value));
      return Object.assign(new Rs(), n);
    },
    createNode: (t, e, n) => Rs.from(t, e, n)
  };
  function ih({ value: t, source: e }, n) {
    return e && (t ? oh : ah).test.test(e) ? e : t ? n.options.trueStr : n.options.falseStr;
  }
  const oh = {
    identify: (t) => t === true,
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,
    resolve: () => new st(true),
    stringify: ih
  }, ah = {
    identify: (t) => t === false,
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,
    resolve: () => new st(false),
    stringify: ih
  }, Y0 = {
    identify: (t) => typeof t == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
    resolve: (t) => t.slice(-3).toLowerCase() === "nan" ? NaN : t[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
    stringify: dr
  }, G0 = {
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
  }, X0 = {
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
    stringify: dr
  }, Di = (t) => typeof t == "bigint" || Number.isInteger(t);
  function oa(t, e, n, { intAsBigInt: r }) {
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
      const l = BigInt(t);
      return s === "-" ? BigInt(-1) * l : l;
    }
    const o = parseInt(t, n);
    return s === "-" ? -1 * o : o;
  }
  function Fc(t, e, n) {
    const { value: r } = t;
    if (Di(r)) {
      const s = r.toString(e);
      return r < 0 ? "-" + n + s.substr(1) : n + s;
    }
    return dr(t);
  }
  const K0 = {
    identify: Di,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "BIN",
    test: /^[-+]?0b[0-1_]+$/,
    resolve: (t, e, n) => oa(t, 2, 2, n),
    stringify: (t) => Fc(t, 2, "0b")
  }, J0 = {
    identify: Di,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^[-+]?0[0-7_]+$/,
    resolve: (t, e, n) => oa(t, 1, 8, n),
    stringify: (t) => Fc(t, 8, "0")
  }, Q0 = {
    identify: Di,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9][0-9_]*$/,
    resolve: (t, e, n) => oa(t, 0, 10, n),
    stringify: dr
  }, Z0 = {
    identify: Di,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^[-+]?0x[0-9a-fA-F_]+$/,
    resolve: (t, e, n) => oa(t, 2, 16, n),
    stringify: (t) => Fc(t, 16, "0x")
  };
  class Ls extends Zn {
    constructor(e) {
      super(e), this.tag = Ls.tag;
    }
    add(e) {
      let n;
      un(e) ? n = e : e && typeof e == "object" && "key" in e && "value" in e && e.value === null ? n = new Fn(e.key, null) : n = new Fn(e, null), is(this.items, n.key) || this.items.push(n);
    }
    get(e, n) {
      const r = is(this.items, e);
      return !n && un(r) ? Xt(r.key) ? r.key.value : r.key : r;
    }
    set(e, n) {
      if (typeof n != "boolean") throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof n}`);
      const r = is(this.items, e);
      r && !n ? this.items.splice(this.items.indexOf(r), 1) : !r && n && this.items.push(new Fn(e));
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
      const { replacer: s } = r, o = new this(e);
      if (n && Symbol.iterator in Object(n)) for (let l of n) typeof s == "function" && (l = s.call(n, l, l)), o.items.push(Pc(l, null, r));
      return o;
    }
  }
  Ls.tag = "tag:yaml.org,2002:set";
  const Nc = {
    collection: "map",
    identify: (t) => t instanceof Set,
    nodeClass: Ls,
    default: false,
    tag: "tag:yaml.org,2002:set",
    createNode: (t, e, n) => Ls.from(t, e, n),
    resolve(t, e) {
      if (Fi(t)) {
        if (t.hasAllNullValues(true)) return Object.assign(new Ls(), t);
        e("Set items must all have null values");
      } else e("Expected a mapping for this tag");
      return t;
    }
  };
  function Dc(t, e) {
    const n = t[0], r = n === "-" || n === "+" ? t.substring(1) : t, s = (l) => e ? BigInt(l) : Number(l), o = r.replace(/_/g, "").split(":").reduce((l, u) => l * s(60) + s(u), s(0));
    return n === "-" ? s(-1) * o : o;
  }
  function lh(t) {
    let { value: e } = t, n = (l) => l;
    if (typeof e == "bigint") n = (l) => BigInt(l);
    else if (isNaN(e) || !isFinite(e)) return dr(t);
    let r = "";
    e < 0 && (r = "-", e *= n(-1));
    const s = n(60), o = [
      e % s
    ];
    return e < 60 ? o.unshift(0) : (e = (e - o[0]) / s, o.unshift(e % s), e >= 60 && (e = (e - o[0]) / s, o.unshift(e))), r + o.map((l) => String(l).padStart(2, "0")).join(":").replace(/000000\d*$/, "");
  }
  const ch = {
    identify: (t) => typeof t == "bigint" || Number.isInteger(t),
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "TIME",
    test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,
    resolve: (t, e, { intAsBigInt: n }) => Dc(t, n),
    stringify: lh
  }, uh = {
    identify: (t) => typeof t == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "TIME",
    test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,
    resolve: (t) => Dc(t, false),
    stringify: lh
  }, aa = {
    identify: (t) => t instanceof Date,
    default: true,
    tag: "tag:yaml.org,2002:timestamp",
    test: RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),
    resolve(t) {
      const e = t.match(aa.test);
      if (!e) throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");
      const [, n, r, s, o, l, u] = e.map(Number), f = e[7] ? Number((e[7] + "00").substr(1, 3)) : 0;
      let h = Date.UTC(n, r - 1, s, o || 0, l || 0, u || 0, f);
      const v = e[8];
      if (v && v !== "Z") {
        let g = Dc(v, false);
        Math.abs(g) < 30 && (g *= 60), h -= 6e4 * g;
      }
      return new Date(h);
    },
    stringify: ({ value: t }) => (t == null ? void 0 : t.toISOString().replace(/(T00:00:00)?\.000Z$/, "")) ?? ""
  }, id = [
    js,
    qs,
    ra,
    sa,
    oh,
    ah,
    K0,
    J0,
    Q0,
    Z0,
    Y0,
    G0,
    X0,
    Lc,
    Mr,
    Oc,
    Ic,
    Nc,
    ch,
    uh,
    aa
  ], od = /* @__PURE__ */ new Map([
    [
      "core",
      H0
    ],
    [
      "failsafe",
      [
        js,
        qs,
        ra
      ]
    ],
    [
      "json",
      q0
    ],
    [
      "yaml11",
      id
    ],
    [
      "yaml-1.1",
      id
    ]
  ]), ad = {
    binary: Lc,
    bool: Cc,
    float: Qf,
    floatExp: Jf,
    floatNaN: Kf,
    floatTime: uh,
    int: th,
    intHex: nh,
    intOct: eh,
    intTime: ch,
    map: js,
    merge: Mr,
    null: sa,
    omap: Oc,
    pairs: Ic,
    seq: qs,
    set: Nc,
    timestamp: aa
  }, e1 = {
    "tag:yaml.org,2002:binary": Lc,
    "tag:yaml.org,2002:merge": Mr,
    "tag:yaml.org,2002:omap": Oc,
    "tag:yaml.org,2002:pairs": Ic,
    "tag:yaml.org,2002:set": Nc,
    "tag:yaml.org,2002:timestamp": aa
  };
  function Ka(t, e, n) {
    const r = od.get(e);
    if (r && !t) return n && !r.includes(Mr) ? r.concat(Mr) : r.slice();
    let s = r;
    if (!s) if (Array.isArray(t)) s = [];
    else {
      const o = Array.from(od.keys()).filter((l) => l !== "yaml11").map((l) => JSON.stringify(l)).join(", ");
      throw new Error(`Unknown schema "${e}"; use one of ${o} or define customTags array`);
    }
    if (Array.isArray(t)) for (const o of t) s = s.concat(o);
    else typeof t == "function" && (s = t(s.slice()));
    return n && (s = s.concat(Mr)), s.reduce((o, l) => {
      const u = typeof l == "string" ? ad[l] : l;
      if (!u) {
        const f = JSON.stringify(l), h = Object.keys(ad).map((v) => JSON.stringify(v)).join(", ");
        throw new Error(`Unknown custom tag ${f}; use one of ${h}`);
      }
      return o.includes(u) || o.push(u), o;
    }, []);
  }
  const t1 = (t, e) => t.key < e.key ? -1 : t.key > e.key ? 1 : 0;
  class Bc {
    constructor({ compat: e, customTags: n, merge: r, resolveKnownTags: s, schema: o, sortMapEntries: l, toStringDefaults: u }) {
      this.compat = Array.isArray(e) ? Ka(e, "compat") : e ? Ka(null, e) : null, this.name = typeof o == "string" && o || "core", this.knownTags = s ? e1 : {}, this.tags = Ka(n, this.name, r), this.toStringOptions = u ?? null, Object.defineProperty(this, zr, {
        value: js
      }), Object.defineProperty(this, gr, {
        value: ra
      }), Object.defineProperty(this, zs, {
        value: qs
      }), this.sortMapEntries = typeof l == "function" ? l : l === true ? t1 : null;
    }
    clone() {
      const e = Object.create(Bc.prototype, Object.getOwnPropertyDescriptors(this));
      return e.tags = this.tags.slice(), e;
    }
  }
  function n1(t, e) {
    var _a2;
    const n = [];
    let r = e.directives === true;
    if (e.directives !== false && t.directives) {
      const f = t.directives.toString(t);
      f ? (n.push(f), r = true) : t.directives.docStart && (r = true);
    }
    r && n.push("---");
    const s = Vf(t, e), { commentString: o } = s.options;
    if (t.commentBefore) {
      n.length !== 1 && n.unshift("");
      const f = o(t.commentBefore);
      n.unshift(kr(f, ""));
    }
    let l = false, u = null;
    if (t.contents) {
      if (cn(t.contents)) {
        if (t.contents.spaceBefore && r && n.push(""), t.contents.commentBefore) {
          const v = o(t.contents.commentBefore);
          n.push(kr(v, ""));
        }
        s.forceBlockIndent = !!t.comment, u = t.contents.comment;
      }
      const f = u ? void 0 : () => l = true;
      let h = Bs(t.contents, s, () => u = null, f);
      u && (h += ss(h, "", o(u))), (h[0] === "|" || h[0] === ">") && n[n.length - 1] === "---" ? n[n.length - 1] = `--- ${h}` : n.push(h);
    } else n.push(Bs(t.contents, s));
    if ((_a2 = t.directives) == null ? void 0 : _a2.docEnd) if (t.comment) {
      const f = o(t.comment);
      f.includes(`
`) ? (n.push("..."), n.push(kr(f, ""))) : n.push(`... ${f}`);
    } else n.push("...");
    else {
      let f = t.comment;
      f && l && (f = f.replace(/^\n+/, "")), f && ((!l || u) && n[n.length - 1] !== "" && n.push(""), n.push(kr(o(f), "")));
    }
    return n.join(`
`) + `
`;
  }
  class Bi {
    constructor(e, n, r) {
      this.commentBefore = null, this.comment = null, this.errors = [], this.warnings = [], Object.defineProperty(this, nr, {
        value: Vl
      });
      let s = null;
      typeof n == "function" || Array.isArray(n) ? s = n : r === void 0 && n && (r = n, n = void 0);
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
      let { version: l } = o;
      (r == null ? void 0 : r._directives) ? (this.directives = r._directives.atDocument(), this.directives.yaml.explicit && (l = this.directives.yaml.version)) : this.directives = new Ln({
        version: l
      }), this.setSchema(l, r), this.contents = e === void 0 ? null : this.createNode(e, s, r);
    }
    clone() {
      const e = Object.create(Bi.prototype, {
        [nr]: {
          value: Vl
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
        const r = Uf(this);
        e.anchor = !n || r.has(n) ? $f(n || "a", r) : n;
      }
      return new Ac(e.anchor);
    }
    createNode(e, n, r) {
      let s;
      if (typeof n == "function") e = n.call({
        "": e
      }, "", e), s = n;
      else if (Array.isArray(n)) {
        const E = (S) => typeof S == "number" || S instanceof String || S instanceof Number, R = n.filter(E).map(String);
        R.length > 0 && (n = n.concat(R)), s = n;
      } else r === void 0 && n && (r = n, n = void 0);
      const { aliasDuplicateObjects: o, anchorPrefix: l, flow: u, keepUndefined: f, onTagObj: h, tag: v } = r ?? {}, { onAnchor: g, setAnchors: y, sourceObjects: k } = C0(this, l || "a"), A = {
        aliasDuplicateObjects: o ?? true,
        keepUndefined: f ?? false,
        onAnchor: g,
        onTagObj: h,
        replacer: s,
        schema: this.schema,
        sourceObjects: k
      }, m = Ai(e, v, A);
      return u && ln(m) && (m.flow = true), y(), m;
    }
    createPair(e, n, r = {}) {
      const s = this.createNode(e, null, r), o = this.createNode(n, null, r);
      return new Fn(s, o);
    }
    delete(e) {
      return ws(this.contents) ? this.contents.delete(e) : false;
    }
    deleteIn(e) {
      return oi(e) ? this.contents == null ? false : (this.contents = null, true) : ws(this.contents) ? this.contents.deleteIn(e) : false;
    }
    get(e, n) {
      return ln(this.contents) ? this.contents.get(e, n) : void 0;
    }
    getIn(e, n) {
      return oi(e) ? !n && Xt(this.contents) ? this.contents.value : this.contents : ln(this.contents) ? this.contents.getIn(e, n) : void 0;
    }
    has(e) {
      return ln(this.contents) ? this.contents.has(e) : false;
    }
    hasIn(e) {
      return oi(e) ? this.contents !== void 0 : ln(this.contents) ? this.contents.hasIn(e) : false;
    }
    set(e, n) {
      this.contents == null ? this.contents = Vo(this.schema, [
        e
      ], n) : ws(this.contents) && this.contents.set(e, n);
    }
    setIn(e, n) {
      oi(e) ? this.contents = n : this.contents == null ? this.contents = Vo(this.schema, Array.from(e), n) : ws(this.contents) && this.contents.setIn(e, n);
    }
    setSchema(e, n = {}) {
      typeof e == "number" && (e = String(e));
      let r;
      switch (e) {
        case "1.1":
          this.directives ? this.directives.yaml.version = "1.1" : this.directives = new Ln({
            version: "1.1"
          }), r = {
            resolveKnownTags: false,
            schema: "yaml-1.1"
          };
          break;
        case "1.2":
        case "next":
          this.directives ? this.directives.yaml.version = e : this.directives = new Ln({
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
      else if (r) this.schema = new Bc(Object.assign(r, n));
      else throw new Error("With a null YAML version, the { schema: Schema } option is required");
    }
    toJS({ json: e, jsonArg: n, mapAsMap: r, maxAliasCount: s, onAnchor: o, reviver: l } = {}) {
      const u = {
        anchors: /* @__PURE__ */ new Map(),
        doc: this,
        keep: !e,
        mapAsMap: r === true,
        mapKeyWarned: false,
        maxAliasCount: typeof s == "number" ? s : 100
      }, f = er(this.contents, n ?? "", u);
      if (typeof o == "function") for (const { count: h, res: v } of u.anchors.values()) o(v, h);
      return typeof l == "function" ? As(l, {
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
      return n1(this, e);
    }
  }
  function ws(t) {
    if (ln(t)) return true;
    throw new Error("Expected a YAML collection as document contents");
  }
  class dh extends Error {
    constructor(e, n, r, s) {
      super(), this.name = e, this.code = r, this.message = s, this.pos = n;
    }
  }
  class ai extends dh {
    constructor(e, n, r) {
      super("YAMLParseError", e, n, r);
    }
  }
  class r1 extends dh {
    constructor(e, n, r) {
      super("YAMLWarning", e, n, r);
    }
  }
  const ld = (t, e) => (n) => {
    if (n.pos[0] === -1) return;
    n.linePos = n.pos.map((u) => e.linePos(u));
    const { line: r, col: s } = n.linePos[0];
    n.message += ` at line ${r}, column ${s}`;
    let o = s - 1, l = t.substring(e.lineStarts[r - 1], e.lineStarts[r]).replace(/[\n\r]+$/, "");
    if (o >= 60 && l.length > 80) {
      const u = Math.min(o - 39, l.length - 79);
      l = "\u2026" + l.substring(u), o -= u - 1;
    }
    if (l.length > 80 && (l = l.substring(0, 79) + "\u2026"), r > 1 && /^ *$/.test(l.substring(0, o))) {
      let u = t.substring(e.lineStarts[r - 2], e.lineStarts[r - 1]);
      u.length > 80 && (u = u.substring(0, 79) + `\u2026
`), l = u + l;
    }
    if (/[^ ]/.test(l)) {
      let u = 1;
      const f = n.linePos[1];
      (f == null ? void 0 : f.line) === r && f.col > s && (u = Math.max(1, Math.min(f.col - s, 80 - o)));
      const h = " ".repeat(o) + "^".repeat(u);
      n.message += `:

${l}
${h}
`;
    }
  };
  function Us(t, { flow: e, indicator: n, next: r, offset: s, onError: o, parentIndent: l, startOnNewline: u }) {
    let f = false, h = u, v = u, g = "", y = "", k = false, A = false, m = null, E = null, R = null, S = null, O = null, M = null, I = null;
    for (const W of t) switch (A && (W.type !== "space" && W.type !== "newline" && W.type !== "comma" && o(W.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), A = false), m && (h && W.type !== "comment" && W.type !== "newline" && o(m, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), m = null), W.type) {
      case "space":
        !e && (n !== "doc-start" || (r == null ? void 0 : r.type) !== "flow-collection") && W.source.includes("	") && (m = W), v = true;
        break;
      case "comment": {
        v || o(W, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
        const me = W.source.substring(1) || " ";
        g ? g += y + me : g = me, y = "", h = false;
        break;
      }
      case "newline":
        h ? g ? g += W.source : (!M || n !== "seq-item-ind") && (f = true) : y += W.source, h = true, k = true, (E || R) && (S = W), v = true;
        break;
      case "anchor":
        E && o(W, "MULTIPLE_ANCHORS", "A node can have at most one anchor"), W.source.endsWith(":") && o(W.offset + W.source.length - 1, "BAD_ALIAS", "Anchor ending in : is ambiguous", true), E = W, I ?? (I = W.offset), h = false, v = false, A = true;
        break;
      case "tag": {
        R && o(W, "MULTIPLE_TAGS", "A node can have at most one tag"), R = W, I ?? (I = W.offset), h = false, v = false, A = true;
        break;
      }
      case n:
        (E || R) && o(W, "BAD_PROP_ORDER", `Anchors and tags must be after the ${W.source} indicator`), M && o(W, "UNEXPECTED_TOKEN", `Unexpected ${W.source} in ${e ?? "collection"}`), M = W, h = n === "seq-item-ind" || n === "explicit-key-ind", v = false;
        break;
      case "comma":
        if (e) {
          O && o(W, "UNEXPECTED_TOKEN", `Unexpected , in ${e}`), O = W, h = false, v = false;
          break;
        }
      default:
        o(W, "UNEXPECTED_TOKEN", `Unexpected ${W.type} token`), h = false, v = false;
    }
    const N = t[t.length - 1], U = N ? N.offset + N.source.length : s;
    return A && r && r.type !== "space" && r.type !== "newline" && r.type !== "comma" && (r.type !== "scalar" || r.source !== "") && o(r.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), m && (h && m.indent <= l || (r == null ? void 0 : r.type) === "block-map" || (r == null ? void 0 : r.type) === "block-seq") && o(m, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), {
      comma: O,
      found: M,
      spaceBefore: f,
      comment: g,
      hasNewline: k,
      anchor: E,
      tag: R,
      newlineAfterProp: S,
      end: U,
      start: I ?? U
    };
  }
  function Mi(t) {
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
          if (Mi(e.key) || Mi(e.value)) return true;
        }
        return false;
      default:
        return true;
    }
  }
  function Gl(t, e, n) {
    if ((e == null ? void 0 : e.type) === "flow-collection") {
      const r = e.end[0];
      r.indent === t && (r.source === "]" || r.source === "}") && Mi(e) && n(r, "BAD_INDENT", "Flow end indicator should be more indented than parent", true);
    }
  }
  function fh(t, e, n) {
    const { uniqueKeys: r } = t.options;
    if (r === false) return false;
    const s = typeof r == "function" ? r : (o, l) => o === l || Xt(o) && Xt(l) && o.value === l.value;
    return e.some((o) => s(o.key, n));
  }
  const cd = "All mapping items must start at the same column";
  function s1({ composeNode: t, composeEmptyNode: e }, n, r, s, o) {
    var _a2;
    const l = (o == null ? void 0 : o.nodeClass) ?? Zn, u = new l(n.schema);
    n.atRoot && (n.atRoot = false);
    let f = r.offset, h = null;
    for (const v of r.items) {
      const { start: g, key: y, sep: k, value: A } = v, m = Us(g, {
        indicator: "explicit-key-ind",
        next: y ?? (k == null ? void 0 : k[0]),
        offset: f,
        onError: s,
        parentIndent: r.indent,
        startOnNewline: true
      }), E = !m.found;
      if (E) {
        if (y && (y.type === "block-seq" ? s(f, "BLOCK_AS_IMPLICIT_KEY", "A block sequence may not be used as an implicit map key") : "indent" in y && y.indent !== r.indent && s(f, "BAD_INDENT", cd)), !m.anchor && !m.tag && !k) {
          h = m.end, m.comment && (u.comment ? u.comment += `
` + m.comment : u.comment = m.comment);
          continue;
        }
        (m.newlineAfterProp || Mi(y)) && s(y ?? g[g.length - 1], "MULTILINE_IMPLICIT_KEY", "Implicit keys need to be on a single line");
      } else ((_a2 = m.found) == null ? void 0 : _a2.indent) !== r.indent && s(f, "BAD_INDENT", cd);
      n.atKey = true;
      const R = m.end, S = y ? t(n, y, m, s) : e(n, R, g, null, m, s);
      n.schema.compat && Gl(r.indent, y, s), n.atKey = false, fh(n, u.items, S) && s(R, "DUPLICATE_KEY", "Map keys must be unique");
      const O = Us(k ?? [], {
        indicator: "map-value-ind",
        next: A,
        offset: S.range[2],
        onError: s,
        parentIndent: r.indent,
        startOnNewline: !y || y.type === "block-scalar"
      });
      if (f = O.end, O.found) {
        E && ((A == null ? void 0 : A.type) === "block-map" && !O.hasNewline && s(f, "BLOCK_AS_IMPLICIT_KEY", "Nested mappings are not allowed in compact mappings"), n.options.strict && m.start < O.found.offset - 1024 && s(S.range, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));
        const M = A ? t(n, A, O, s) : e(n, f, k, null, O, s);
        n.schema.compat && Gl(r.indent, A, s), f = M.range[2];
        const I = new Fn(S, M);
        n.options.keepSourceTokens && (I.srcToken = v), u.items.push(I);
      } else {
        E && s(S.range, "MISSING_CHAR", "Implicit map keys need to be followed by map values"), O.comment && (S.comment ? S.comment += `
` + O.comment : S.comment = O.comment);
        const M = new Fn(S);
        n.options.keepSourceTokens && (M.srcToken = v), u.items.push(M);
      }
    }
    return h && h < f && s(h, "IMPOSSIBLE", "Map comment with trailing content"), u.range = [
      r.offset,
      f,
      h ?? f
    ], u;
  }
  function i1({ composeNode: t, composeEmptyNode: e }, n, r, s, o) {
    const l = (o == null ? void 0 : o.nodeClass) ?? cs, u = new l(n.schema);
    n.atRoot && (n.atRoot = false), n.atKey && (n.atKey = false);
    let f = r.offset, h = null;
    for (const { start: v, value: g } of r.items) {
      const y = Us(v, {
        indicator: "seq-item-ind",
        next: g,
        offset: f,
        onError: s,
        parentIndent: r.indent,
        startOnNewline: true
      });
      if (!y.found) if (y.anchor || y.tag || g) (g == null ? void 0 : g.type) === "block-seq" ? s(y.end, "BAD_INDENT", "All sequence items must start at the same column") : s(f, "MISSING_CHAR", "Sequence item without - indicator");
      else {
        h = y.end, y.comment && (u.comment = y.comment);
        continue;
      }
      const k = g ? t(n, g, y, s) : e(n, y.end, v, null, y, s);
      n.schema.compat && Gl(r.indent, g, s), f = k.range[2], u.items.push(k);
    }
    return u.range = [
      r.offset,
      f,
      h ?? f
    ], u;
  }
  function Ui(t, e, n, r) {
    let s = "";
    if (t) {
      let o = false, l = "";
      for (const u of t) {
        const { source: f, type: h } = u;
        switch (h) {
          case "space":
            o = true;
            break;
          case "comment": {
            n && !o && r(u, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
            const v = f.substring(1) || " ";
            s ? s += l + v : s = v, l = "";
            break;
          }
          case "newline":
            s && (l += f), o = true;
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
  const Ja = "Block collections are not allowed within flow collections", Qa = (t) => t && (t.type === "block-map" || t.type === "block-seq");
  function o1({ composeNode: t, composeEmptyNode: e }, n, r, s, o) {
    var _a2;
    const l = r.start.source === "{", u = l ? "flow map" : "flow sequence", f = (o == null ? void 0 : o.nodeClass) ?? (l ? Zn : cs), h = new f(n.schema);
    h.flow = true;
    const v = n.atRoot;
    v && (n.atRoot = false), n.atKey && (n.atKey = false);
    let g = r.offset + r.start.source.length;
    for (let E = 0; E < r.items.length; ++E) {
      const R = r.items[E], { start: S, key: O, sep: M, value: I } = R, N = Us(S, {
        flow: u,
        indicator: "explicit-key-ind",
        next: O ?? (M == null ? void 0 : M[0]),
        offset: g,
        onError: s,
        parentIndent: r.indent,
        startOnNewline: false
      });
      if (!N.found) {
        if (!N.anchor && !N.tag && !M && !I) {
          E === 0 && N.comma ? s(N.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${u}`) : E < r.items.length - 1 && s(N.start, "UNEXPECTED_TOKEN", `Unexpected empty item in ${u}`), N.comment && (h.comment ? h.comment += `
` + N.comment : h.comment = N.comment), g = N.end;
          continue;
        }
        !l && n.options.strict && Mi(O) && s(O, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
      }
      if (E === 0) N.comma && s(N.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${u}`);
      else if (N.comma || s(N.start, "MISSING_CHAR", `Missing , between ${u} items`), N.comment) {
        let U = "";
        e: for (const W of S) switch (W.type) {
          case "comma":
          case "space":
            break;
          case "comment":
            U = W.source.substring(1);
            break e;
          default:
            break e;
        }
        if (U) {
          let W = h.items[h.items.length - 1];
          un(W) && (W = W.value ?? W.key), W.comment ? W.comment += `
` + U : W.comment = U, N.comment = N.comment.substring(U.length + 1);
        }
      }
      if (!l && !M && !N.found) {
        const U = I ? t(n, I, N, s) : e(n, N.end, M, null, N, s);
        h.items.push(U), g = U.range[2], Qa(I) && s(U.range, "BLOCK_IN_FLOW", Ja);
      } else {
        n.atKey = true;
        const U = N.end, W = O ? t(n, O, N, s) : e(n, U, S, null, N, s);
        Qa(O) && s(W.range, "BLOCK_IN_FLOW", Ja), n.atKey = false;
        const me = Us(M ?? [], {
          flow: u,
          indicator: "map-value-ind",
          next: I,
          offset: W.range[2],
          onError: s,
          parentIndent: r.indent,
          startOnNewline: false
        });
        if (me.found) {
          if (!l && !N.found && n.options.strict) {
            if (M) for (const re of M) {
              if (re === me.found) break;
              if (re.type === "newline") {
                s(re, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
                break;
              }
            }
            N.start < me.found.offset - 1024 && s(me.found, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit flow sequence key");
          }
        } else I && ("source" in I && ((_a2 = I.source) == null ? void 0 : _a2[0]) === ":" ? s(I, "MISSING_CHAR", `Missing space after : in ${u}`) : s(me.start, "MISSING_CHAR", `Missing , or : between ${u} items`));
        const ye = I ? t(n, I, me, s) : me.found ? e(n, me.end, M, null, me, s) : null;
        ye ? Qa(I) && s(ye.range, "BLOCK_IN_FLOW", Ja) : me.comment && (W.comment ? W.comment += `
` + me.comment : W.comment = me.comment);
        const _e2 = new Fn(W, ye);
        if (n.options.keepSourceTokens && (_e2.srcToken = R), l) {
          const re = h;
          fh(n, re.items, W) && s(U, "DUPLICATE_KEY", "Map keys must be unique"), re.items.push(_e2);
        } else {
          const re = new Zn(n.schema);
          re.flow = true, re.items.push(_e2);
          const ve = (ye ?? W).range;
          re.range = [
            W.range[0],
            ve[1],
            ve[2]
          ], h.items.push(re);
        }
        g = ye ? ye.range[2] : me.end;
      }
    }
    const y = l ? "}" : "]", [k, ...A] = r.end;
    let m = g;
    if ((k == null ? void 0 : k.source) === y) m = k.offset + k.source.length;
    else {
      const E = u[0].toUpperCase() + u.substring(1), R = v ? `${E} must end with a ${y}` : `${E} in block collection must be sufficiently indented and end with a ${y}`;
      s(g, v ? "MISSING_CHAR" : "BAD_INDENT", R), k && k.source.length !== 1 && A.unshift(k);
    }
    if (A.length > 0) {
      const E = Ui(A, m, n.options.strict, s);
      E.comment && (h.comment ? h.comment += `
` + E.comment : h.comment = E.comment), h.range = [
        r.offset,
        m,
        E.offset
      ];
    } else h.range = [
      r.offset,
      m,
      m
    ];
    return h;
  }
  function Za(t, e, n, r, s, o) {
    const l = n.type === "block-map" ? s1(t, e, n, r, o) : n.type === "block-seq" ? i1(t, e, n, r, o) : o1(t, e, n, r, o), u = l.constructor;
    return s === "!" || s === u.tagName ? (l.tag = u.tagName, l) : (s && (l.tag = s), l);
  }
  function a1(t, e, n, r, s) {
    var _a2;
    const o = r.tag, l = o ? e.directives.tagName(o.source, (y) => s(o, "TAG_RESOLVE_FAILED", y)) : null;
    if (n.type === "block-seq") {
      const { anchor: y, newlineAfterProp: k } = r, A = y && o ? y.offset > o.offset ? y : o : y ?? o;
      A && (!k || k.offset < A.offset) && s(A, "MISSING_CHAR", "Missing newline after block sequence props");
    }
    const u = n.type === "block-map" ? "map" : n.type === "block-seq" ? "seq" : n.start.source === "{" ? "map" : "seq";
    if (!o || !l || l === "!" || l === Zn.tagName && u === "map" || l === cs.tagName && u === "seq") return Za(t, e, n, s, l);
    let f = e.schema.tags.find((y) => y.tag === l && y.collection === u);
    if (!f) {
      const y = e.schema.knownTags[l];
      if ((y == null ? void 0 : y.collection) === u) e.schema.tags.push(Object.assign({}, y, {
        default: false
      })), f = y;
      else return y ? s(o, "BAD_COLLECTION_TYPE", `${y.tag} used for ${u} collection, but expects ${y.collection ?? "scalar"}`, true) : s(o, "TAG_RESOLVE_FAILED", `Unresolved tag: ${l}`, true), Za(t, e, n, s, l);
    }
    const h = Za(t, e, n, s, l, f), v = ((_a2 = f.resolve) == null ? void 0 : _a2.call(f, h, (y) => s(o, "TAG_RESOLVE_FAILED", y), e.options)) ?? h, g = cn(v) ? v : new st(v);
    return g.range = h.range, g.tag = l, (f == null ? void 0 : f.format) && (g.format = f.format), g;
  }
  function l1(t, e, n) {
    const r = e.offset, s = c1(e, t.options.strict, n);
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
    const o = s.mode === ">" ? st.BLOCK_FOLDED : st.BLOCK_LITERAL, l = e.source ? u1(e.source) : [];
    let u = l.length;
    for (let m = l.length - 1; m >= 0; --m) {
      const E = l[m][1];
      if (E === "" || E === "\r") u = m;
      else break;
    }
    if (u === 0) {
      const m = s.chomp === "+" && l.length > 0 ? `
`.repeat(Math.max(1, l.length - 1)) : "";
      let E = r + s.length;
      return e.source && (E += e.source.length), {
        value: m,
        type: o,
        comment: s.comment,
        range: [
          r,
          E,
          E
        ]
      };
    }
    let f = e.indent + s.indent, h = e.offset + s.length, v = 0;
    for (let m = 0; m < u; ++m) {
      const [E, R] = l[m];
      if (R === "" || R === "\r") s.indent === 0 && E.length > f && (f = E.length);
      else {
        E.length < f && n(h + E.length, "MISSING_CHAR", "Block scalars with more-indented leading empty lines must use an explicit indentation indicator"), s.indent === 0 && (f = E.length), v = m, f === 0 && !t.atRoot && n(h, "BAD_INDENT", "Block scalar values in collections must be indented");
        break;
      }
      h += E.length + R.length + 1;
    }
    for (let m = l.length - 1; m >= u; --m) l[m][0].length > f && (u = m + 1);
    let g = "", y = "", k = false;
    for (let m = 0; m < v; ++m) g += l[m][0].slice(f) + `
`;
    for (let m = v; m < u; ++m) {
      let [E, R] = l[m];
      h += E.length + R.length + 1;
      const S = R[R.length - 1] === "\r";
      if (S && (R = R.slice(0, -1)), R && E.length < f) {
        const M = `Block scalar lines must not be less indented than their ${s.indent ? "explicit indentation indicator" : "first line"}`;
        n(h - R.length - (S ? 2 : 1), "BAD_INDENT", M), E = "";
      }
      o === st.BLOCK_LITERAL ? (g += y + E.slice(f) + R, y = `
`) : E.length > f || R[0] === "	" ? (y === " " ? y = `
` : !k && y === `
` && (y = `

`), g += y + E.slice(f) + R, y = `
`, k = true) : R === "" ? y === `
` ? g += `
` : y = `
` : (g += y + R, y = " ", k = false);
    }
    switch (s.chomp) {
      case "-":
        break;
      case "+":
        for (let m = u; m < l.length; ++m) g += `
` + l[m][0].slice(f);
        g[g.length - 1] !== `
` && (g += `
`);
        break;
      default:
        g += `
`;
    }
    const A = r + s.length + e.source.length;
    return {
      value: g,
      type: o,
      comment: s.comment,
      range: [
        r,
        A,
        A
      ]
    };
  }
  function c1({ offset: t, props: e }, n, r) {
    if (e[0].type !== "block-scalar-header") return r(e[0], "IMPOSSIBLE", "Block scalar header not found"), null;
    const { source: s } = e[0], o = s[0];
    let l = 0, u = "", f = -1;
    for (let y = 1; y < s.length; ++y) {
      const k = s[y];
      if (!u && (k === "-" || k === "+")) u = k;
      else {
        const A = Number(k);
        !l && A ? l = A : f === -1 && (f = t + y);
      }
    }
    f !== -1 && r(f, "UNEXPECTED_TOKEN", `Block scalar header includes extra characters: ${s}`);
    let h = false, v = "", g = s.length;
    for (let y = 1; y < e.length; ++y) {
      const k = e[y];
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
          const A = `Unexpected token in block scalar header: ${k.type}`;
          r(k, "UNEXPECTED_TOKEN", A);
          const m = k.source;
          m && typeof m == "string" && (g += m.length);
        }
      }
    }
    return {
      mode: o,
      indent: l,
      chomp: u,
      comment: v,
      length: g
    };
  }
  function u1(t) {
    const e = t.split(/\n( *)/), n = e[0], r = n.match(/^( *)/), o = [
      (r == null ? void 0 : r[1]) ? [
        r[1],
        n.slice(r[1].length)
      ] : [
        "",
        n
      ]
    ];
    for (let l = 1; l < e.length; l += 2) o.push([
      e[l],
      e[l + 1]
    ]);
    return o;
  }
  function d1(t, e, n) {
    const { offset: r, type: s, source: o, end: l } = t;
    let u, f;
    const h = (y, k, A) => n(r + y, k, A);
    switch (s) {
      case "scalar":
        u = st.PLAIN, f = f1(o, h);
        break;
      case "single-quoted-scalar":
        u = st.QUOTE_SINGLE, f = h1(o, h);
        break;
      case "double-quoted-scalar":
        u = st.QUOTE_DOUBLE, f = p1(o, h);
        break;
      default:
        return n(t, "UNEXPECTED_TOKEN", `Expected a flow scalar value, but found: ${s}`), {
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
    const v = r + o.length, g = Ui(l, v, e, n);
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
  function f1(t, e) {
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
    return n && e(0, "BAD_SCALAR_START", `Plain value cannot start with ${n}`), hh(t);
  }
  function h1(t, e) {
    return (t[t.length - 1] !== "'" || t.length === 1) && e(t.length, "MISSING_CHAR", "Missing closing 'quote"), hh(t.slice(1, -1)).replace(/''/g, "'");
  }
  function hh(t) {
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
    let s = r[1], o = " ", l = e.lastIndex;
    for (n.lastIndex = l; r = n.exec(t); ) r[1] === "" ? o === `
` ? s += o : o = `
` : (s += o + r[1], o = " "), l = n.lastIndex;
    const u = /[ \t]*(.*)/sy;
    return u.lastIndex = l, r = u.exec(t), s + o + ((r == null ? void 0 : r[1]) ?? "");
  }
  function p1(t, e) {
    let n = "";
    for (let r = 1; r < t.length - 1; ++r) {
      const s = t[r];
      if (!(s === "\r" && t[r + 1] === `
`)) if (s === `
`) {
        const { fold: o, offset: l } = m1(t, r);
        n += o, r = l;
      } else if (s === "\\") {
        let o = t[++r];
        const l = v1[o];
        if (l) n += l;
        else if (o === `
`) for (o = t[r + 1]; o === " " || o === "	"; ) o = t[++r + 1];
        else if (o === "\r" && t[r + 1] === `
`) for (o = t[++r + 1]; o === " " || o === "	"; ) o = t[++r + 1];
        else if (o === "x" || o === "u" || o === "U") {
          const u = o === "x" ? 2 : o === "u" ? 4 : 8;
          n += g1(t, r + 1, u, e), r += u;
        } else {
          const u = t.substr(r - 1, 2);
          e(r - 1, "BAD_DQ_ESCAPE", `Invalid escape sequence ${u}`), n += u;
        }
      } else if (s === " " || s === "	") {
        const o = r;
        let l = t[r + 1];
        for (; l === " " || l === "	"; ) l = t[++r + 1];
        l !== `
` && !(l === "\r" && t[r + 2] === `
`) && (n += r > o ? t.slice(o, r + 1) : s);
      } else n += s;
    }
    return (t[t.length - 1] !== '"' || t.length === 1) && e(t.length, "MISSING_CHAR", 'Missing closing "quote'), n;
  }
  function m1(t, e) {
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
  const v1 = {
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
  function g1(t, e, n, r) {
    const s = t.substr(e, n), l = s.length === n && /^[0-9a-fA-F]+$/.test(s) ? parseInt(s, 16) : NaN;
    try {
      return String.fromCodePoint(l);
    } catch {
      const u = t.substr(e - 2, n + 2);
      return r(e - 2, "BAD_DQ_ESCAPE", `Invalid escape sequence ${u}`), u;
    }
  }
  function ph(t, e, n, r) {
    const { value: s, type: o, comment: l, range: u } = e.type === "block-scalar" ? l1(t, e, r) : d1(e, t.options.strict, r), f = n ? t.directives.tagName(n.source, (g) => r(n, "TAG_RESOLVE_FAILED", g)) : null;
    let h;
    t.options.stringKeys && t.atKey ? h = t.schema[gr] : f ? h = y1(t.schema, s, f, n, r) : e.type === "scalar" ? h = b1(t, s, e, r) : h = t.schema[gr];
    let v;
    try {
      const g = h.resolve(s, (y) => r(n ?? e, "TAG_RESOLVE_FAILED", y), t.options);
      v = Xt(g) ? g : new st(g);
    } catch (g) {
      const y = g instanceof Error ? g.message : String(g);
      r(n ?? e, "TAG_RESOLVE_FAILED", y), v = new st(s);
    }
    return v.range = u, v.source = s, o && (v.type = o), f && (v.tag = f), h.format && (v.format = h.format), l && (v.comment = l), v;
  }
  function y1(t, e, n, r, s) {
    var _a2;
    if (n === "!") return t[gr];
    const o = [];
    for (const u of t.tags) if (!u.collection && u.tag === n) if (u.default && u.test) o.push(u);
    else return u;
    for (const u of o) if ((_a2 = u.test) == null ? void 0 : _a2.test(e)) return u;
    const l = t.knownTags[n];
    return l && !l.collection ? (t.tags.push(Object.assign({}, l, {
      default: false,
      test: void 0
    })), l) : (s(r, "TAG_RESOLVE_FAILED", `Unresolved tag: ${n}`, n !== "tag:yaml.org,2002:str"), t[gr]);
  }
  function b1({ atKey: t, directives: e, schema: n }, r, s, o) {
    const l = n.tags.find((u) => {
      var _a2;
      return (u.default === true || t && u.default === "key") && ((_a2 = u.test) == null ? void 0 : _a2.test(r));
    }) || n[gr];
    if (n.compat) {
      const u = n.compat.find((f) => {
        var _a2;
        return f.default && ((_a2 = f.test) == null ? void 0 : _a2.test(r));
      }) ?? n[gr];
      if (l.tag !== u.tag) {
        const f = e.tagString(l.tag), h = e.tagString(u.tag), v = `Value may be parsed as either ${f} or ${h}`;
        o(s, "TAG_RESOLVE_FAILED", v, true);
      }
    }
    return l;
  }
  function w1(t, e, n) {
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
  const _1 = {
    composeNode: mh,
    composeEmptyNode: Uc
  };
  function mh(t, e, n, r) {
    const s = t.atKey, { spaceBefore: o, comment: l, anchor: u, tag: f } = n;
    let h, v = true;
    switch (e.type) {
      case "alias":
        h = k1(t, e, r), (u || f) && r(e, "ALIAS_PROPS", "An alias node must not specify any properties");
        break;
      case "scalar":
      case "single-quoted-scalar":
      case "double-quoted-scalar":
      case "block-scalar":
        h = ph(t, e, f, r), u && (h.anchor = u.source.substring(1));
        break;
      case "block-map":
      case "block-seq":
      case "flow-collection":
        try {
          h = a1(_1, t, e, n, r), u && (h.anchor = u.source.substring(1));
        } catch (g) {
          const y = g instanceof Error ? g.message : String(g);
          r(e, "RESOURCE_EXHAUSTION", y);
        }
        break;
      default: {
        const g = e.type === "error" ? e.message : `Unsupported token (type: ${e.type})`;
        r(e, "UNEXPECTED_TOKEN", g), v = false;
      }
    }
    return h ?? (h = Uc(t, e.offset, void 0, null, n, r)), u && h.anchor === "" && r(u, "BAD_ALIAS", "Anchor cannot be an empty string"), s && t.options.stringKeys && (!Xt(h) || typeof h.value != "string" || h.tag && h.tag !== "tag:yaml.org,2002:str") && r(f ?? e, "NON_STRING_KEY", "With stringKeys, all keys must be strings"), o && (h.spaceBefore = true), l && (e.type === "scalar" && e.source === "" ? h.comment = l : h.commentBefore = l), t.options.keepSourceTokens && v && (h.srcToken = e), h;
  }
  function Uc(t, e, n, r, { spaceBefore: s, comment: o, anchor: l, tag: u, end: f }, h) {
    const v = {
      type: "scalar",
      offset: w1(e, n, r),
      indent: -1,
      source: ""
    }, g = ph(t, v, u, h);
    return l && (g.anchor = l.source.substring(1), g.anchor === "" && h(l, "BAD_ALIAS", "Anchor cannot be an empty string")), s && (g.spaceBefore = true), o && (g.comment = o, g.range[2] = f), g;
  }
  function k1({ options: t }, { offset: e, source: n, end: r }, s) {
    const o = new Ac(n.substring(1));
    o.source === "" && s(e, "BAD_ALIAS", "Alias cannot be an empty string"), o.source.endsWith(":") && s(e + n.length - 1, "BAD_ALIAS", "Alias ending in : is ambiguous", true);
    const l = e + n.length, u = Ui(r, l, t.strict, s);
    return o.range = [
      e,
      l,
      u.offset
    ], u.comment && (o.comment = u.comment), o;
  }
  function S1(t, e, { offset: n, start: r, value: s, end: o }, l) {
    const u = Object.assign({
      _directives: e
    }, t), f = new Bi(void 0, u), h = {
      atKey: false,
      atRoot: true,
      directives: f.directives,
      options: f.options,
      schema: f.schema
    }, v = Us(r, {
      indicator: "doc-start",
      next: s ?? (o == null ? void 0 : o[0]),
      offset: n,
      onError: l,
      parentIndent: 0,
      startOnNewline: true
    });
    v.found && (f.directives.docStart = true, s && (s.type === "block-map" || s.type === "block-seq") && !v.hasNewline && l(v.end, "MISSING_CHAR", "Block collection cannot start on same line with directives-end marker")), f.contents = s ? mh(h, s, v, l) : Uc(h, v.end, r, null, v, l);
    const g = f.contents.range[2], y = Ui(o, g, false, l);
    return y.comment && (f.comment = y.comment), f.range = [
      n,
      g,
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
  function ud(t) {
    var _a2;
    let e = "", n = false, r = false;
    for (let s = 0; s < t.length; ++s) {
      const o = t[s];
      switch (o[0]) {
        case "#":
          e += (e === "" ? "" : r ? `

` : `
`) + (o.substring(1) || " "), n = true, r = false;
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
  class x1 {
    constructor(e = {}) {
      this.doc = null, this.atDirectives = false, this.prelude = [], this.errors = [], this.warnings = [], this.onError = (n, r, s, o) => {
        const l = ei(n);
        o ? this.warnings.push(new r1(l, r, s)) : this.errors.push(new ai(l, r, s));
      }, this.directives = new Ln({
        version: e.version || "1.2"
      }), this.options = e;
    }
    decorate(e, n) {
      const { comment: r, afterEmptyLine: s } = ud(this.prelude);
      if (r) {
        const o = e.contents;
        if (n) e.comment = e.comment ? `${e.comment}
${r}` : r;
        else if (s || e.directives.docStart || !o) e.commentBefore = r;
        else if (ln(o) && !o.flow && o.items.length > 0) {
          let l = o.items[0];
          un(l) && (l = l.key);
          const u = l.commentBefore;
          l.commentBefore = u ? `${r}
${u}` : r;
        } else {
          const l = o.commentBefore;
          o.commentBefore = l ? `${r}
${l}` : r;
        }
      }
      n ? (Array.prototype.push.apply(e.errors, this.errors), Array.prototype.push.apply(e.warnings, this.warnings)) : (e.errors = this.errors, e.warnings = this.warnings), this.prelude = [], this.errors = [], this.warnings = [];
    }
    streamInfo() {
      return {
        comment: ud(this.prelude).comment,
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
            const o = ei(e);
            o[0] += n, this.onError(o, "BAD_DIRECTIVE", r, s);
          }), this.prelude.push(e.source), this.atDirectives = true;
          break;
        case "document": {
          const n = S1(this.options, this.directives, e, this.onError);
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
          const n = e.source ? `${e.message}: ${JSON.stringify(e.source)}` : e.message, r = new ai(ei(e), "UNEXPECTED_TOKEN", n);
          this.atDirectives || !this.doc ? this.errors.push(r) : this.doc.errors.push(r);
          break;
        }
        case "doc-end": {
          if (!this.doc) {
            const r = "Unexpected doc-end without preceding document";
            this.errors.push(new ai(ei(e), "UNEXPECTED_TOKEN", r));
            break;
          }
          this.doc.directives.docEnd = true;
          const n = Ui(e.end, e.offset + e.source.length, this.doc.options.strict, this.onError);
          if (this.decorate(this.doc, true), n.comment) {
            const r = this.doc.comment;
            this.doc.comment = r ? `${r}
${n.comment}` : n.comment;
          }
          this.doc.range[2] = n.offset;
          break;
        }
        default:
          this.errors.push(new ai(ei(e), "UNEXPECTED_TOKEN", `Unsupported token ${e.type}`));
      }
    }
    *end(e = false, n = -1) {
      if (this.doc) this.decorate(this.doc, true), yield this.doc, this.doc = null;
      else if (e) {
        const r = Object.assign({
          _directives: this.directives
        }, this.options), s = new Bi(void 0, r);
        this.atDirectives && this.onError(n, "MISSING_CHAR", "Missing directives-end indicator line"), s.range = [
          0,
          n,
          n
        ], this.decorate(s, false), yield s;
      }
    }
  }
  const vh = "\uFEFF", gh = "", yh = "", Xl = "";
  function T1(t) {
    switch (t) {
      case vh:
        return "byte-order-mark";
      case gh:
        return "doc-mode";
      case yh:
        return "flow-error-end";
      case Xl:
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
  const dd = new Set("0123456789ABCDEFabcdef"), E1 = new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"), oo = new Set(",[]{}"), A1 = new Set(` ,[]{}
\r	`), el = (t) => !t || A1.has(t);
  class M1 {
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
      if (e[0] === vh && (yield* this.pushCount(1), e = e.substring(1)), e[0] === "%") {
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
        const s = (yield* this.pushCount(n)) + (yield* this.pushSpaces(true));
        return yield* this.pushCount(e.length - s), this.pushNewline(), "stream";
      }
      if (this.atLineEnd()) {
        const n = yield* this.pushSpaces(true);
        return yield* this.pushCount(e.length - n), yield* this.pushNewline(), "stream";
      }
      return yield gh, yield* this.parseLineStart();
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
          return yield* this.pushUntil(el), "doc";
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
      if ((r !== -1 && r < this.indentNext && s[0] !== "#" || r === 0 && (s.startsWith("---") || s.startsWith("...")) && or(s[3])) && !(r === this.indentNext - 1 && this.flowLevel === 1 && (s[0] === "]" || s[0] === "}"))) return this.flowLevel = 0, yield yh, yield* this.parseLineStart();
      let o = 0;
      for (; s[o] === ","; ) o += yield* this.pushCount(1), o += yield* this.pushSpaces(true), this.flowKey = false;
      switch (o += yield* this.pushIndicators(), s[o]) {
        case void 0:
          return "flow";
        case "#":
          return yield* this.pushCount(s.length - o), "flow";
        case "{":
        case "[":
          return yield* this.pushCount(1), this.flowKey = false, this.flowLevel += 1, "flow";
        case "}":
        case "]":
          return yield* this.pushCount(1), this.flowKey = true, this.flowLevel -= 1, this.flowLevel ? "flow" : "doc";
        case "*":
          return yield* this.pushUntil(el), "flow";
        case '"':
        case "'":
          return this.flowKey = true, yield* this.parseQuotedScalar();
        case ":": {
          const l = this.charAt(1);
          if (this.flowKey || or(l) || l === ",") return this.flowKey = false, yield* this.pushCount(1), yield* this.pushSpaces(true), "flow";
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
      let s = r.indexOf(`
`, this.pos);
      if (s !== -1) {
        for (; s !== -1; ) {
          const o = this.continueScalar(s + 1);
          if (o === -1) break;
          s = r.indexOf(`
`, o);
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
      e: for (let o = this.pos; r = this.buffer[o]; ++o) switch (r) {
        case " ":
          n += 1;
          break;
        case `
`:
          e = o, n = 0;
          break;
        case "\r": {
          const l = this.buffer[o + 1];
          if (!l && !this.atEnd) return this.setNext("block-scalar");
          if (l === `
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
      let s = e + 1;
      for (r = this.buffer[s]; r === " "; ) r = this.buffer[++s];
      if (r === "	") {
        for (; r === "	" || r === " " || r === "\r" || r === `
`; ) r = this.buffer[++s];
        e = s - 1;
      } else if (!this.blockScalarKeep) do {
        let o = e - 1, l = this.buffer[o];
        l === "\r" && (l = this.buffer[--o]);
        const u = o;
        for (; l === " "; ) l = this.buffer[--o];
        if (l === `
` && o >= this.pos && o + 1 + n > u) e = o;
        else break;
      } while (true);
      return yield Xl, yield* this.pushToIndex(e + 1, true), yield* this.parseLineStart();
    }
    *parsePlainScalar() {
      const e = this.flowLevel > 0;
      let n = this.pos - 1, r = this.pos - 1, s;
      for (; s = this.buffer[++r]; ) if (s === ":") {
        const o = this.buffer[r + 1];
        if (or(o) || e && oo.has(o)) break;
        n = r;
      } else if (or(s)) {
        let o = this.buffer[r + 1];
        if (s === "\r" && (o === `
` ? (r += 1, s = `
`, o = this.buffer[r + 1]) : n = r), o === "#" || e && oo.has(o)) break;
        if (s === `
`) {
          const l = this.continueScalar(r + 1);
          if (l === -1) break;
          r = Math.max(r, l - 2);
        }
      } else {
        if (e && oo.has(s)) break;
        n = r;
      }
      return !s && !this.atEnd ? this.setNext("plain-scalar") : (yield Xl, yield* this.pushToIndex(n + 1, true), e ? "flow" : "doc");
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
          return (yield* this.pushUntil(el)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
        case "-":
        case "?":
        case ":": {
          const e = this.flowLevel > 0, n = this.charAt(1);
          if (or(n) || e && oo.has(n)) return e ? this.flowKey && (this.flowKey = false) : this.indentNext = this.indentValue + 1, (yield* this.pushCount(1)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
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
        for (; n; ) if (E1.has(n)) n = this.buffer[++e];
        else if (n === "%" && dd.has(this.buffer[e + 1]) && dd.has(this.buffer[e + 2])) n = this.buffer[e += 3];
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
  class P1 {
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
        const s = this.lineStarts[n - 1];
        return {
          line: n,
          col: e - s + 1
        };
      };
    }
  }
  function Br(t, e) {
    for (let n = 0; n < t.length; ++n) if (t[n].type === e) return true;
    return false;
  }
  function fd(t) {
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
  function bh(t) {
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
  function ao(t) {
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
  function hd(t) {
    if (t.start.type === "flow-seq-start") for (const e of t.items) e.sep && !e.value && !Br(e.start, "explicit-key-ind") && !Br(e.sep, "map-value-ind") && (e.key && (e.value = e.key), delete e.key, bh(e.value) ? e.value.end ? Array.prototype.push.apply(e.value.end, e.sep) : e.value.end = e.sep : Array.prototype.push.apply(e.start, e.sep), delete e.sep);
  }
  class C1 {
    constructor(e) {
      this.atNewLine = true, this.atScalar = false, this.indent = 0, this.offset = 0, this.onKeyLine = false, this.stack = [], this.source = "", this.type = "", this.lexer = new M1(), this.onNewLine = e;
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
      const n = T1(e);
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
        switch (n.type === "block-scalar" ? n.indent = "indent" in r ? r.indent : 0 : n.type === "flow-collection" && r.type === "document" && (n.indent = 0), n.type === "flow-collection" && hd(n), r.type) {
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
          s && !s.sep && !s.value && s.start.length > 0 && fd(s.start) === -1 && (n.indent === 0 || s.start.every((o) => o.type !== "comment" || o.indent < n.indent)) && (r.type === "document" ? r.end = s.start : r.items.push({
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
          fd(e.start) !== -1 ? (yield* this.pop(), yield* this.step()) : e.start.push(this.sourceToken);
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
        const n = ao(this.peek(2)), r = _s(n);
        let s;
        e.end ? (s = e.end, s.push(this.sourceToken), delete e.end) : s = [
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
              sep: s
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
        let o = [];
        if (s && n.sep && !n.value) {
          const l = [];
          for (let u = 0; u < n.sep.length; ++u) {
            const f = n.sep[u];
            switch (f.type) {
              case "newline":
                l.push(u);
                break;
              case "space":
                break;
              case "comment":
                f.indent > e.indent && (l.length = 0);
                break;
              default:
                l.length = 0;
            }
          }
          l.length >= 2 && (o = n.sep.splice(l[1]));
        }
        switch (this.type) {
          case "anchor":
          case "tag":
            s || n.value ? (o.push(this.sourceToken), e.items.push({
              start: o
            }), this.onKeyLine = true) : n.sep ? n.sep.push(this.sourceToken) : n.start.push(this.sourceToken);
            return;
          case "explicit-key-ind":
            !n.sep && !n.explicitKey ? (n.start.push(this.sourceToken), n.explicitKey = true) : s || n.value ? (o.push(this.sourceToken), e.items.push({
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
            else if (Br(n.sep, "map-value-ind")) this.stack.push({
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
            else if (bh(n.key) && !Br(n.sep, "newline")) {
              const l = _s(n.start), u = n.key, f = n.sep;
              f.push(this.sourceToken), delete n.key, delete n.sep, this.stack.push({
                type: "block-map",
                offset: this.offset,
                indent: this.indent,
                items: [
                  {
                    start: l,
                    key: u,
                    sep: f
                  }
                ]
              });
            } else o.length > 0 ? n.sep = n.sep.concat(o, this.sourceToken) : n.sep.push(this.sourceToken);
            else if (Br(n.start, "newline")) Object.assign(n, {
              key: null,
              sep: [
                this.sourceToken
              ]
            });
            else {
              const l = _s(n.start);
              this.stack.push({
                type: "block-map",
                offset: this.offset,
                indent: this.indent,
                items: [
                  {
                    start: l,
                    key: null,
                    sep: [
                      this.sourceToken
                    ]
                  }
                ]
              });
            }
            else n.sep ? n.value || s ? e.items.push({
              start: o,
              key: null,
              sep: [
                this.sourceToken
              ]
            }) : Br(n.sep, "map-value-ind") ? this.stack.push({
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
            const l = this.flowScalar(this.type);
            s || n.value ? (e.items.push({
              start: o,
              key: l,
              sep: []
            }), this.onKeyLine = true) : n.sep ? this.stack.push(l) : (Object.assign(n, {
              key: l,
              sep: []
            }), this.onKeyLine = true);
            return;
          }
          default: {
            const l = this.startBlockValue(e);
            if (l) {
              if (l.type === "block-seq") {
                if (!n.explicitKey && n.sep && !Br(n.sep, "newline")) {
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
              this.stack.push(l);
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
          n.value || Br(n.start, "seq-item-ind") ? e.items.push({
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
          const s = ao(r), o = _s(s);
          hd(e);
          const l = e.end.splice(1, e.end.length);
          l.push(this.sourceToken);
          const u = {
            type: "block-map",
            offset: e.offset,
            indent: e.indent,
            items: [
              {
                start: o,
                key: e,
                sep: l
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
          const n = ao(e), r = _s(n);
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
          const n = ao(e), r = _s(n);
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
  function R1(t) {
    const e = t.prettyErrors !== false;
    return {
      lineCounter: t.lineCounter || e && new P1() || null,
      prettyErrors: e
    };
  }
  function L1(t, e = {}) {
    const { lineCounter: n, prettyErrors: r } = R1(e), s = new C1(n == null ? void 0 : n.addNewLine), o = new x1(e);
    let l = null;
    for (const u of o.compose(s.parse(t), true, t.length)) if (!l) l = u;
    else if (l.options.logLevel !== "silent") {
      l.errors.push(new ai(u.range.slice(0, 2), "MULTIPLE_DOCS", "Source contains multiple documents; please use YAML.parseAllDocuments()"));
      break;
    }
    return r && n && (l.errors.forEach(ld(t, n)), l.warnings.forEach(ld(t, n))), l;
  }
  function Is(t, e, n) {
    let r;
    const s = L1(t, n);
    if (!s) return null;
    if (s.warnings.forEach((o) => jf(s.options.logLevel, o)), s.errors.length > 0) {
      if (s.options.logLevel !== "silent") throw s.errors[0];
      s.errors = [];
    }
    return s.toJS(Object.assign({
      reviver: r
    }, n));
  }
  function Kl(t, e, n) {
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
    return Oi(t) && !r ? t.toString(n) : new Bi(t, r, n).toString(n);
  }
  const I1 = (() => {
    const t = new Uint32Array(256);
    for (let e = 0; e < 256; e++) {
      let n = e;
      for (let r = 0; r < 8; r++) n = n & 1 ? 3988292384 ^ n >>> 1 : n >>> 1;
      t[e] = n >>> 0;
    }
    return t;
  })();
  function O1(t) {
    let e = 4294967295;
    for (let n = 0; n < t.length; n++) e = I1[(e ^ t[n]) & 255] ^ e >>> 8;
    return (e ^ 4294967295) >>> 0;
  }
  function F1(t) {
    const e = t.getHours() << 11 | t.getMinutes() << 5 | Math.floor(t.getSeconds() / 2), n = Math.max(1980, t.getFullYear()) - 1980 << 9 | t.getMonth() + 1 << 5 | t.getDate();
    return [
      e,
      n
    ];
  }
  function N1(t, e = /* @__PURE__ */ new Date()) {
    const n = new TextEncoder(), [r, s] = F1(e), o = [], l = [];
    let u = 0;
    for (const [k, A] of t) {
      const m = n.encode(k), E = O1(A), R = new Uint8Array(30 + m.length), S = new DataView(R.buffer);
      S.setUint32(0, 67324752, true), S.setUint16(4, 20, true), S.setUint16(6, 2048, true), S.setUint16(8, 0, true), S.setUint16(10, r, true), S.setUint16(12, s, true), S.setUint32(14, E, true), S.setUint32(18, A.length, true), S.setUint32(22, A.length, true), S.setUint16(26, m.length, true), R.set(m, 30);
      const O = new Uint8Array(46 + m.length), M = new DataView(O.buffer);
      M.setUint32(0, 33639248, true), M.setUint16(4, 20, true), M.setUint16(6, 20, true), M.setUint16(8, 2048, true), M.setUint16(10, 0, true), M.setUint16(12, r, true), M.setUint16(14, s, true), M.setUint32(16, E, true), M.setUint32(20, A.length, true), M.setUint32(24, A.length, true), M.setUint16(28, m.length, true), M.setUint32(42, u, true), O.set(m, 46), o.push(R, A), l.push(O), u += R.length + A.length;
    }
    const f = l.reduce((k, A) => k + A.length, 0), h = new Uint8Array(22), v = new DataView(h.buffer);
    v.setUint32(0, 101010256, true), v.setUint16(8, t.length, true), v.setUint16(10, t.length, true), v.setUint32(12, f, true), v.setUint32(16, u, true);
    const g = new Uint8Array(u + f + h.length);
    let y = 0;
    for (const k of [
      ...o,
      ...l,
      h
    ]) g.set(k, y), y += k.length;
    return g;
  }
  const wh = (t) => t.length > 4 && t[0] === 80 && t[1] === 75 && t[2] === 3 && t[3] === 4;
  async function D1(t) {
    const e = new Blob([
      t
    ]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
    return new Uint8Array(await new Response(e).arrayBuffer());
  }
  async function B1(t) {
    const e = new DataView(t.buffer, t.byteOffset, t.byteLength);
    let n = -1;
    for (let u = t.length - 22; u >= Math.max(0, t.length - 22 - 65535); u--) if (e.getUint32(u, true) === 101010256) {
      n = u;
      break;
    }
    if (n < 0) throw new Error("not a zip file");
    const r = e.getUint16(n + 10, true);
    let s = e.getUint32(n + 16, true);
    const o = new TextDecoder(), l = /* @__PURE__ */ new Map();
    for (let u = 0; u < r && e.getUint32(s, true) === 33639248; u++) {
      const f = e.getUint16(s + 10, true), h = e.getUint32(s + 20, true), v = e.getUint16(s + 28, true), g = e.getUint16(s + 30, true), y = e.getUint16(s + 32, true), k = e.getUint32(s + 42, true), A = o.decode(t.subarray(s + 46, s + 46 + v)), m = k + 30 + e.getUint16(k + 26, true) + e.getUint16(k + 28, true), E = t.subarray(m, m + h);
      A.endsWith("/") || (f === 0 ? l.set(A, E.slice()) : f === 8 && l.set(A, await D1(E))), s += 46 + v + g + y;
    }
    return l;
  }
  const _h = "MICROPOLIS-GAME.yml", kh = "city.cty", Sh = "city.mop", xh = 27120, U1 = `# MICROPOLIS-GAME.yml: a Micropolis game, saved with everything about how it was being played.
# It is an instance of the micropolis-game skill (skills/micropolis-game in MicropolisCore): the
# city is city.cty, the standard SimCity file any SimCity plays; city.mop adds each tile's tile
# set. Recorded play, snapshots and the journal go in the folders this file names.
`, $1 = (t) => U1 + Kl(t, {
    lineWidth: 100
  });
  function W1(t, e, n = []) {
    const r = new TextEncoder();
    return [
      [
        _h,
        r.encode($1(t))
      ],
      [
        kh,
        e.slice(0, xh)
      ],
      [
        Sh,
        e
      ],
      ...n
    ];
  }
  const tl = (t, e, n = []) => N1(W1(t, e, n));
  async function nl(t) {
    var _a2, _b2;
    if (!wh(t)) return {
      game: null,
      city: t,
      files: /* @__PURE__ */ new Map()
    };
    const e = await B1(t), n = e.get(_h), r = n ? Is(new TextDecoder().decode(n)) : null, s = e.get(((_a2 = r == null ? void 0 : r.city) == null ? void 0 : _a2.tiles) ?? Sh) ?? e.get(((_b2 = r == null ? void 0 : r.city) == null ? void 0 : _b2.file) ?? kh) ?? null;
    return {
      game: r,
      city: s,
      files: e
    };
  }
  const rl = (t) => `${t.trim().replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "city"}.micropolis.zip`, ko = [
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
  ], la = (t) => ko.find((e) => e.id === t) ?? null;
  function z1(t, e) {
    const n = e.width * e.height, r = new Float32Array(n);
    let s = typeof t.range == "number" ? t.range : 0;
    if (t.range === "max") {
      for (let o = 0; o < n; o++) s = Math.max(s, Math.abs(e.data[o]));
      s = Math.max(s, t.floor ?? 1);
    }
    for (let o = 0; o < n; o++) {
      const l = e.data[o] / s;
      r[o] = t.signed ? Math.max(-1, Math.min(1, l)) : Math.max(0, Math.min(1, l));
    }
    return r;
  }
  const H1 = 0.5;
  function pd(t) {
    const e = parseInt(t.slice(1), 16), n = e >> 16 & 255, r = e >> 8 & 255, s = e & 255;
    return (255 << 24 | s << 16 | r << 8 | n) >>> 0;
  }
  const Jl = "micropolis-map-overlay";
  function V1() {
    var _a2, _b2;
    try {
      return ((_b2 = la((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Jl))) == null ? void 0 : _b2.id) ?? "";
    } catch {
      return "";
    }
  }
  const ar = It({
    id: V1()
  });
  function li(t) {
    var _a2;
    ar.id = ((_a2 = la(t)) == null ? void 0 : _a2.id) ?? "";
    try {
      ar.id ? localStorage.setItem(Jl, ar.id) : localStorage.removeItem(Jl);
    } catch {
    }
  }
  const j1 = "Micropolis City - Don Hopkins' Web Edition";
  function Ql(t, e = crypto.randomUUID(), n) {
    var _a2;
    const r = se, s = (_a2 = r.simulator) == null ? void 0 : _a2.micropolis, o = r.mapCamera, l = {
      ...o ? {
        view: {
          panX: sl(o.panX),
          panY: sl(o.panY),
          zoom: sl(o.zoom, 4)
        }
      } : {},
      tool: Rt.activeToolId,
      speed: r.speedId,
      paused: r.simPaused,
      tile_set: r.tileSet,
      overlay: ar.id || void 0,
      panels: JSON.parse(pw()),
      tool_palette: {
        shown: rn.shown,
        width: rn.width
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
      saved_by: j1,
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
      ui: l,
      messages: u,
      recordings: (n == null ? void 0 : n.recordings) ?? [],
      snapshots: (n == null ? void 0 : n.snapshots) ?? [],
      journal: (n == null ? void 0 : n.journal) ?? []
    };
  }
  const sl = (t, e = 2) => Math.round(t * 10 ** e) / 10 ** e;
  function Th(t) {
    const e = t.ui ?? {}, n = se.simulator;
    if (e.panels) try {
      mw(JSON.stringify(e.panels));
    } catch {
    }
    e.tool_palette && (e.tool_palette.shown !== rn.shown && vo(), Ss(e.tool_palette.width ?? null)), typeof e.tile_set == "number" && n && (n.setTileSet(e.tile_set), sc(e.tile_set)), e.overlay !== void 0 && li(e.overlay ?? ""), e.tool && Rt.setActiveTool(e.tool), e.speed && Ws(e.speed).id === e.speed && jt.dispatch(`sim.speed.${e.speed}`, {
      source: "panel"
    }), typeof e.paused == "boolean" && n && n.setPaused(e.paused), e.view && se.setMapCamera(e.view);
  }
  var q1 = ne('<li class="svelte-1m9rd6u"><button type="button" role="option" title="Click to see it; double-click to load it"><span class="city-name svelte-1m9rd6u"> </span> <span class="facts svelte-1m9rd6u"> </span></button></li>'), Y1 = ne("<dt>Score</dt><dd> </dd>", 1), G1 = ne("<dt>Level</dt><dd> </dd>", 1), X1 = ne("<dt>Speed</dt><dd> </dd>", 1), K1 = ne("<dt>Tile set</dt><dd> </dd>", 1), J1 = ne("<dt>Overlay</dt><dd> </dd>", 1), Q1 = ne("<dt>Messages</dt><dd> </dd>", 1), Z1 = ne("<!> <!> <!> <!> <!> <!>", 1), e_ = ne('<div class="detail svelte-1m9rd6u"><dl class="rows"><dt>Saved</dt> <dd> </dd> <!></dl> <div class="buttons svelte-1m9rd6u"><button type="button" class="primary svelte-1m9rd6u">Load</button> <button type="button" class="svelte-1m9rd6u">Overwrite</button> <button type="button" class="svelte-1m9rd6u">Download</button> <button type="button" class="danger svelte-1m9rd6u">Delete</button></div></div>'), t_ = ne('<ul class="saved svelte-1m9rd6u" role="listbox" aria-label="Saved games"></ul> <!>', 1), n_ = ne('<p class="none">No games saved yet.</p>'), r_ = ne("<option> </option>"), s_ = ne("<option> </option>"), i_ = ne('<option>Load scenario or city\u2026</option><optgroup label="Scenarios"></optgroup><hr/><optgroup label="Cities"></optgroup>', 1), o_ = ne('<p class="note svelte-1m9rd6u" role="status"> </p>'), a_ = ne('<div data-panel-body="city"><section class="group"><h3 class="group-title">This city</h3> <div class="indent stack svelte-1m9rd6u"><label class="name-row svelte-1m9rd6u"><span>Name:</span> <input type="text" class="svelte-1m9rd6u"/></label> <div class="buttons svelte-1m9rd6u"><button type="button" class="primary svelte-1m9rd6u" title="Save the game in this browser, as a new saved game">Save in browser</button> <button type="button" title="The city as a standard .cty file, which any SimCity plays" class="svelte-1m9rd6u">Download City</button> <button type="button" title="The whole game as a zip: the city, the panels, the view and the rest, as you have it now" class="svelte-1m9rd6u">Download Game</button> <button type="button" class="svelte-1m9rd6u">Open file\u2026</button></div> <input type="file" accept=".cty,.mop,.zip,application/zip,application/octet-stream" hidden=""/></div></section> <section class="group"><h3 class="group-title">Saved in this browser</h3> <!></section> <section class="group"><h3 class="group-title">Start over</h3> <div class="indent stack svelte-1m9rd6u"><select aria-label="Load scenario or city" class="svelte-1m9rd6u"><!></select> <button type="button" class="svelte-1m9rd6u">New random city</button></div></section> <!></div>');
  function l_(t, e) {
    _t(e, true);
    let n = J(It([])), r = J(""), s = J(null), o = J(null), l = J("");
    const u = () => se.attachedSimulator, f = we(() => {
      var _a2;
      return (((_a2 = u()) == null ? void 0 : _a2.cityFileNames) ?? []).map((V) => {
        const te = V.split("/").pop().replace(/\.cty$/, ""), q = te.startsWith("scenario_"), Ue = te.replace(/^scenario_/, "").replace(/_/g, " ").replace(/\b\w/g, (Be) => Be.toUpperCase());
        return {
          path: V,
          name: Ue,
          scenario: q
        };
      }).sort((V, te) => Number(te.scenario) - Number(V.scenario) || V.name.localeCompare(te.name));
    }), h = we(() => i(f).filter((V) => V.scenario)), v = we(() => i(f).filter((V) => !V.scenario));
    async function g() {
      try {
        C(n, await w0(), true);
      } catch {
        C(s, "This browser will not keep cities.");
      }
    }
    Pr(() => {
      g(), C(r, se.cityName || "", true);
    });
    function y(V, te) {
      const q = u();
      q && (te && q.micropolis && q.micropolis.setCityName(te), q.syncMapViews(), q.render(), se.syncFromEngine(), se.poke.bumpMap(), C(r, se.cityName || i(r), true), C(s, `Loaded ${V}.`));
    }
    let k = null;
    const A = () => i(r).trim() || se.cityName || "My City";
    function m() {
      const V = A(), te = Ql(V, k == null ? void 0 : k.id, k);
      return k = te, te;
    }
    function E(V, te) {
      const q = new Set(i(n).filter((De) => De.id !== te).map((De) => De.name.toLowerCase()));
      if (!q.has(V.toLowerCase())) return V;
      const Ue = V.replace(/\s+\d+$/, "");
      let Be = 2;
      for (; q.has(`${Ue} ${Be}`.toLowerCase()); ) Be++;
      return `${Ue} ${Be}`;
    }
    async function R(V) {
      const te = u();
      if (!(te == null ? void 0 : te.micropolis) || !te.micropolisengine) return;
      const q = te.micropolis, Ue = V ? V.name : E(A()), Be = {
        ...m(),
        name: Ue
      }, De = await _0({
        ...V ? {
          id: V.id
        } : {},
        name: Ue,
        year: se.cityYear,
        month: se.cityMonth,
        population: Number(q.cityPop),
        funds: Number(q.totalFunds),
        bytes: tl(Be, yo(te.micropolisengine, q))
      });
      C(s, V ? `Saved over ${Ue}.` : `Saved ${Ue} in this browser.`, true), await g(), await N(De.id);
    }
    const S = () => R();
    let O = J(null), M = J(null);
    const I = we(() => i(n).find((V) => V.id === i(O)) ?? null);
    async function N(V) {
      C(O, V, true), C(M, null);
      const te = await Ga(V);
      !te || i(O) !== V || C(M, te.game ? Is(te.game) : (await nl(te.bytes)).game, true);
    }
    async function U() {
      var _a2;
      if (!i(O)) return;
      const V = (_a2 = i(I)) == null ? void 0 : _a2.name;
      await k0(i(O)), C(O, null), C(M, null), await g(), C(s, `Deleted ${V}.`);
    }
    async function W(V) {
      const te = u(), q = await Ga(V);
      if (!(te == null ? void 0 : te.micropolis) || !te.micropolisengine || !q) return;
      const Ue = await nl(q.bytes), Be = Ue.game ?? (q.game ? Is(q.game) : null);
      if (!Ue.city || !Hl(te.micropolisengine, te.micropolis, Ue.city)) {
        C(s, `Could not load ${q.name}.`);
        return;
      }
      y(q.name, q.name), me(Be);
    }
    function me(V) {
      k = V, V && Th(V);
    }
    async function ye(V) {
      const te = await Ga(V);
      te && (wh(te.bytes) ? no(te.bytes, rl(te.name)) : no(tl(te.game ? Is(te.game) : Ql(te.name), te.bytes), rl(te.name)));
    }
    function _e2() {
      const V = u();
      !(V == null ? void 0 : V.micropolis) || !V.micropolisengine || no(yo(V.micropolisengine, V.micropolis).slice(0, xh), S0(A()));
    }
    function re() {
      const V = u();
      !(V == null ? void 0 : V.micropolis) || !V.micropolisengine || no(tl(m(), yo(V.micropolisengine, V.micropolis)), rl(A()));
    }
    async function ve(V) {
      var _a2;
      const te = u();
      if (!V || !(te == null ? void 0 : te.micropolis) || !te.micropolisengine) return;
      let q;
      try {
        q = await nl(new Uint8Array(await V.arrayBuffer()));
      } catch {
        C(s, `${V.name} is not a city or a game.`);
        return;
      }
      const Ue = ((_a2 = q.game) == null ? void 0 : _a2.name) ?? V.name.replace(/(\.micropolis)?\.(zip|cty|mop)$/i, "").replace(/[_-]+/g, " ");
      if (!q.city || !Hl(te.micropolisengine, te.micropolis, q.city)) {
        C(s, `${V.name} is not a city or a game.`);
        return;
      }
      y(V.name, Ue), me(q.game);
    }
    function le(V) {
      const te = u();
      if (!(te == null ? void 0 : te.micropolis) || !V) return;
      const q = i(f).find((Be) => Be.path === V), Ue = q ? q.scenario ? `the ${q.name} scenario` : q.name : V;
      k = null, te.micropolis.loadCity(V) ? y(Ue, q == null ? void 0 : q.name) : C(s, `Could not load ${V}.`), C(l, "");
    }
    async function ee() {
      k = null, await jt.dispatch("city.generate-random", {
        source: "panel"
      }), y("a new random city");
    }
    var ke = a_(), K = T(ke), de = x(T(K), 2), Se = T(de), Pe = x(T(Se), 2);
    Lt(Pe), _(Se);
    var ge = x(Se, 2), Y = T(ge), ae = x(Y, 2), xe = x(ae, 2), Me = x(xe, 2);
    _(ge);
    var ue = x(ge, 2);
    sn(ue, (V) => C(o, V), () => i(o)), _(de), _(K);
    var Fe = x(K, 2), je = x(T(Fe), 2);
    {
      var Ye = (V) => {
        var te = t_(), q = vt(te);
        rt(q, 21, () => i(n), (De) => De.id, (De, Ge) => {
          var Xe = q1(), X = T(Xe);
          let Ee;
          var We = T(X), qe = T(We, true);
          _(We);
          var ot = x(We, 2), et = T(ot);
          _(ot), _(X), _(Xe), fe((Ae, Ie, tt) => {
            Ee = Ze(X, 1, "open svelte-1m9rd6u", null, Ee, {
              selected: i(O) === i(Ge).id
            }), ce(X, "aria-selected", i(O) === i(Ge).id), Z(qe, i(Ge).name), Z(et, `${Ae ?? ""} \xB7 pop. ${Ie ?? ""} \xB7 ${tt ?? ""}`);
          }, [
            () => xc(i(Ge).month, i(Ge).year),
            () => gi(i(Ge).population),
            () => Dr(i(Ge).funds)
          ]), ie("click", X, () => N(i(Ge).id)), ie("dblclick", X, () => W(i(Ge).id)), j(De, Xe);
        }), _(q);
        var Ue = x(q, 2);
        {
          var Be = (De) => {
            var Ge = e_(), Xe = T(Ge), X = x(T(Xe), 2), Ee = T(X, true);
            _(X);
            var We = x(X, 2);
            {
              var qe = (qt) => {
                const yt = we(() => i(M));
                var on = Z1(), Ot = vt(on);
                {
                  var Kt = (at) => {
                    var $e = Y1(), Ft = x(vt($e)), gn = T(Ft, true);
                    _(Ft), fe((nn) => Z(gn, nn), [
                      () => gi(i(yt).city.score)
                    ]), j(at, $e);
                  };
                  Le(Ot, (at) => {
                    i(yt).city.score !== void 0 && at(Kt);
                  });
                }
                var ut = x(Ot, 2);
                {
                  var dn = (at) => {
                    var $e = G1(), Ft = x(vt($e)), gn = T(Ft, true);
                    _(Ft), fe((nn) => Z(gn, nn), [
                      () => {
                        var _a2;
                        return ((_a2 = No.find((nn) => nn.value === i(yt).city.level)) == null ? void 0 : _a2.label) ?? i(yt).city.level;
                      }
                    ]), j(at, $e);
                  };
                  Le(ut, (at) => {
                    i(yt).city.level !== void 0 && at(dn);
                  });
                }
                var mn = x(ut, 2);
                {
                  var fn = (at) => {
                    var $e = X1(), Ft = x(vt($e)), gn = T(Ft);
                    _(Ft), fe((nn) => Z(gn, `${nn ?? ""}${i(yt).ui.paused ? ", paused" : ""}`), [
                      () => Ws(i(yt).ui.speed).label
                    ]), j(at, $e);
                  };
                  Le(mn, (at) => {
                    var _a2;
                    ((_a2 = i(yt).ui) == null ? void 0 : _a2.speed) && at(fn);
                  });
                }
                var dt = x(mn, 2);
                {
                  var zt = (at) => {
                    var $e = K1(), Ft = x(vt($e)), gn = T(Ft, true);
                    _(Ft), fe(() => {
                      var _a2;
                      return Z(gn, ((_a2 = lr[i(yt).ui.tile_set]) == null ? void 0 : _a2.label) ?? i(yt).ui.tile_set);
                    }), j(at, $e);
                  };
                  Le(dt, (at) => {
                    var _a2;
                    ((_a2 = i(yt).ui) == null ? void 0 : _a2.tile_set) !== void 0 && at(zt);
                  });
                }
                var wn = x(dt, 2);
                {
                  var an = (at) => {
                    var $e = J1(), Ft = x(vt($e)), gn = T(Ft, true);
                    _(Ft), fe((nn) => Z(gn, nn), [
                      () => {
                        var _a2;
                        return ((_a2 = la(i(yt).ui.overlay)) == null ? void 0 : _a2.label) ?? i(yt).ui.overlay;
                      }
                    ]), j(at, $e);
                  };
                  Le(wn, (at) => {
                    var _a2;
                    ((_a2 = i(yt).ui) == null ? void 0 : _a2.overlay) && at(an);
                  });
                }
                var zn = x(wn, 2);
                {
                  var vn = (at) => {
                    var $e = Q1(), Ft = x(vt($e)), gn = T(Ft, true);
                    _(Ft), fe((nn) => Z(gn, nn), [
                      () => gi(i(yt).messages.length)
                    ]), j(at, $e);
                  };
                  Le(zn, (at) => {
                    var _a2;
                    ((_a2 = i(yt).messages) == null ? void 0 : _a2.length) && at(vn);
                  });
                }
                j(qt, on);
              };
              Le(We, (qt) => {
                i(M) && qt(qe);
              });
            }
            _(Xe);
            var ot = x(Xe, 2), et = T(ot), Ae = x(et, 2), Ie = x(Ae, 2), tt = x(Ie, 2);
            _(ot), _(Ge), fe((qt) => {
              Z(Ee, qt), ce(Ae, "title", `Save the game as it is now over ${i(I).name ?? ""}`);
            }, [
              () => new Date(i(I).savedAt).toLocaleString()
            ]), ie("click", et, () => W(i(I).id)), ie("click", Ae, () => R(i(I))), ie("click", Ie, () => ye(i(I).id)), ie("click", tt, U), j(De, Ge);
          };
          Le(Ue, (De) => {
            i(I) && De(Be);
          });
        }
        j(V, te);
      }, Q = (V) => {
        var te = n_();
        j(V, te);
      };
      Le(je, (V) => {
        i(n).length ? V(Ye) : V(Q, -1);
      });
    }
    _(Fe);
    var B = x(Fe, 2), oe = x(T(B), 2), G = T(oe);
    Fm(G, () => {
      var V = T(G), te = i_(), q = vt(te);
      q.value = q.__value = "";
      var Ue = x(q);
      rt(Ue, 21, () => i(h), (De) => De.path, (De, Ge) => {
        var Xe = r_(), X = T(Xe, true);
        _(Xe);
        var Ee = {};
        fe(() => {
          Z(X, i(Ge).name), Ee !== (Ee = i(Ge).path) && (Xe.value = (Xe.__value = i(Ge).path) ?? "");
        }), j(De, Xe);
      }), _(Ue);
      var Be = x(Ue, 2);
      rt(Be, 21, () => i(v), (De) => De.path, (De, Ge) => {
        var Xe = s_(), X = T(Xe, true);
        _(Xe);
        var Ee = {};
        fe(() => {
          Z(X, i(Ge).name), Ee !== (Ee = i(Ge).path) && (Xe.value = (Xe.__value = i(Ge).path) ?? "");
        }), j(De, Xe);
      }), _(Be), j(V, te);
    });
    var Ne = x(G, 2);
    _(oe), _(B);
    var Oe = x(B, 2);
    {
      var it = (V) => {
        var te = o_(), q = T(te, true);
        _(te), fe(() => Z(q, i(s))), j(V, te);
      };
      Le(Oe, (V) => {
        i(s) && V(it);
      });
    }
    _(ke), fe(() => ce(Pe, "placeholder", se.cityName || "My City")), Ld(Pe, () => i(r), (V) => C(r, V)), ie("click", Y, S), ie("click", ae, _e2), ie("click", xe, re), ie("click", Me, () => {
      var _a2;
      return (_a2 = i(o)) == null ? void 0 : _a2.click();
    }), ie("change", ue, (V) => {
      var _a2;
      return ve((_a2 = V.currentTarget.files) == null ? void 0 : _a2[0]);
    }), ie("change", G, () => le(i(l))), Im(G, () => i(l), (V) => C(l, V)), ie("click", Ne, ee), j(t, ke), kt();
  }
  tn([
    "click",
    "change",
    "dblclick"
  ]);
  const Os = {
    helicopter: 2,
    monster: 5,
    tornado: 6
  }, c_ = {
    21: Os.monster,
    22: Os.tornado,
    41: Os.helicopter
  }, u_ = (t) => c_[t.index] ?? null, Eh = (t) => t.important || Hm.has(t.index), d_ = (t) => Fd.has(t.index), ti = () => se.messageLog.filter(Eh), Or = It({
    at: null
  }), Jn = {
    get list() {
      return ti();
    },
    get index() {
      const t = ti().length;
      return Or.at === null ? t - 1 : Math.min(Or.at, t - 1);
    },
    get current() {
      return ti()[this.index] ?? null;
    },
    get following() {
      return Or.at === null;
    },
    previous() {
      const t = this.index;
      t > 0 && (Or.at = t - 1);
    },
    next() {
      const t = this.index, e = ti().length;
      Or.at = t + 1 >= e - 1 ? null : t + 1;
    },
    newest() {
      Or.at = null;
    },
    hold(t) {
      t >= 0 && (Or.at = t);
    },
    show(t) {
      const e = ti();
      for (let n = e.length - 1; n >= 0; n--) if (e[n].index === t) return Or.at = n === e.length - 1 ? null : n, true;
      return false;
    }
  };
  var f_ = ne('<button type="button" class="svelte-1dqtq2z"> </button>'), h_ = ne('<div data-panel-body="disasters"><section class="group"><h3 class="group-title">Do not click!</h3> <div class="indent buttons svelte-1dqtq2z"></div></section> <label class="check svelte-1dqtq2z"><input type="checkbox"/> Disasters also happen on their own</label></div>');
  function p_(t, e) {
    _t(e, true);
    const n = we(() => {
      var _a2;
      se.optionsRevision;
      const g = (_a2 = se.attachedSimulator) == null ? void 0 : _a2.micropolis;
      return g ? sf.disasters.get(g) : false;
    }), r = {
      monster: 21,
      tornado: 22
    };
    async function s(g) {
      var _a2;
      const y = await jt.dispatch(`disaster.${g}`, {
        source: "panel"
      });
      if (y.handled !== false) {
        const k = se.messageX, A = se.messageY;
        k >= 0 && A >= 0 && se.panMapTo(k, A, true), Ds("notice");
        return;
      }
      if ((_a2 = y.data) == null ? void 0 : _a2.busy) {
        yg(), r[g] !== void 0 && Jn.show(r[g]) && Ds("notice"), Rt.setLastToolFeedback(y.message ?? null);
        return;
      }
      y.message && (Zd(), Rt.setLastToolFeedback(y.message));
    }
    async function o(g) {
      await jt.dispatch("options.set", {
        source: "panel",
        args: {
          option: "disasters",
          on: g
        }
      }), se.bumpOptions();
    }
    var l = h_(), u = T(l), f = x(T(u), 2);
    rt(f, 21, () => Rl, (g) => g.id, (g, y) => {
      var k = f_(), A = T(k, true);
      _(k), fe(() => Z(A, i(y).label)), ie("click", k, () => s(i(y).id)), j(g, k);
    }), _(f), _(u);
    var h = x(u, 2), v = T(h);
    Lt(v), en(), _(h), _(l), fe(() => In(v, i(n))), ie("change", v, (g) => o(g.currentTarget.checked)), j(t, l), kt();
  }
  tn([
    "click",
    "change"
  ]);
  const m_ = [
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
  function v_() {
    try {
      for (const t of m_) localStorage.removeItem(t);
    } catch {
    }
    location.reload();
  }
  function g_(t) {
    for (const e of Ti) e.set(t, e.normal);
  }
  var y_ = ne('<label class="check svelte-1kbrrw1"><input type="checkbox"/> <span> </span></label>'), b_ = ne("<option> </option>"), w_ = ne('<label class="check svelte-1kbrrw1"><input type="radio" name="game-level"/> </label>'), __ = ne('<a target="_blank" rel="noopener" class="svelte-1kbrrw1"> </a>'), k_ = ne('<div data-panel-body="options"><section class="group"><h3 class="group-title">Options</h3> <div class="indent list svelte-1kbrrw1"></div></section> <section class="group"><h3 class="group-title">Tile set</h3> <div class="indent"><select aria-label="Tile set" class="svelte-1kbrrw1"></select></div></section> <section class="group"><h3 class="group-title">Game level</h3> <div class="indent levels svelte-1kbrrw1" role="radiogroup" aria-label="Game level"></div></section> <section class="group"><h3 class="group-title">Map drawing</h3> <div class="indent"><p class="renderer-now svelte-1kbrrw1"><!></p> <p class="renderer-try svelte-1kbrrw1">Try another in a new tab; this city stays here.</p> <div class="renderer-links svelte-1kbrrw1"><a target="_blank" rel="noopener" title="WebGPU, else WebGL 2, else Canvas 2D" class="svelte-1kbrrw1">Best</a> <!></div></div></section> <section class="group"><h3 class="group-title">Start fresh</h3> <div class="indent resets svelte-1kbrrw1"><button type="button" title="The options above to their starting values, and the tile set to Classic; the level stays">Reset Options</button> <button type="button" title="Panels, tool palette, overlay, sound and voice as a new player finds them; saved games are kept. Adding ?reset to the address does the same.">Reset Interface</button></div></section></div>');
  function S_(t, e) {
    _t(e, true);
    function n(le) {
      const ee = new URL(location.href);
      return le ? ee.searchParams.set("renderer", Ru[le]) : ee.searchParams.delete("renderer"), ee.toString();
    }
    function r() {
      const le = se.attachedSimulator;
      (le == null ? void 0 : le.micropolis) && (g_(le.micropolis), le.setTileSet(0), sc(0), se.bumpOptions());
    }
    function s() {
      confirm("Reset the interface? The panels, the tool palette, the overlay, sound and the voice go back to how a new player finds them. Your saved games are kept.") && v_();
    }
    const o = we(() => {
      var _a2;
      se.optionsRevision, se.gameLevel;
      const le = (_a2 = se.attachedSimulator) == null ? void 0 : _a2.micropolis;
      return {
        on: Object.fromEntries(Ti.map((ee) => [
          ee.id,
          le ? ee.get(le) : false
        ])),
        level: se.gameLevel
      };
    });
    async function l(le, ee) {
      await jt.dispatch("options.set", {
        source: "panel",
        args: {
          option: le,
          on: ee
        }
      }), se.bumpOptions();
    }
    async function u(le) {
      await jt.dispatch("options.level", {
        source: "panel",
        args: {
          level: le.toLowerCase()
        }
      }), se.syncFromEngine();
    }
    var f = k_(), h = T(f), v = x(T(h), 2);
    rt(v, 21, () => Ti, (le) => le.id, (le, ee) => {
      var ke = y_(), K = T(ke);
      Lt(K);
      var de = x(K, 2), Se = T(de, true);
      _(de), _(ke), fe(() => {
        ce(ke, "title", i(ee).about), In(K, i(o).on[i(ee).id]), Z(Se, i(ee).label);
      }), ie("change", K, (Pe) => l(i(ee).id, Pe.currentTarget.checked)), j(le, ke);
    }), _(v), _(h);
    var g = x(h, 2), y = x(T(g), 2), k = T(y);
    rt(k, 21, () => lr, (le) => le.id, (le, ee) => {
      var ke = b_(), K = T(ke, true);
      _(ke);
      var de = {};
      fe(() => {
        Z(K, i(ee).label), de !== (de = i(ee).id) && (ke.value = (ke.__value = i(ee).id) ?? "");
      }), j(le, ke);
    }), _(k);
    var A;
    qo(k), _(y), _(g);
    var m = x(g, 2), E = x(T(m), 2);
    rt(E, 21, () => No, (le) => le.value, (le, ee) => {
      var ke = w_(), K = T(ke);
      Lt(K);
      var de = x(K);
      _(ke), fe(() => {
        In(K, i(o).level === i(ee).value), Z(de, ` ${i(ee).label ?? ""}`);
      }), ie("change", K, () => u(i(ee).label)), j(le, ke);
    }), _(E), _(m);
    var R = x(m, 2), S = x(T(R), 2), O = T(S), M = T(O);
    {
      var I = (le) => {
        var ee = lu();
        fe(() => Z(ee, `Drawn with ${Ji[fi.backend] ?? ""}${fi.forced ? ", as the address asks" : ", the best this browser offers"}.`)), j(le, ee);
      }, N = (le) => {
        var ee = lu("Not drawn yet.");
        j(le, ee);
      };
      Le(M, (le) => {
        fi.backend ? le(I) : le(N, -1);
      });
    }
    _(O);
    var U = x(O, 4), W = T(U), me = x(W, 2);
    rt(me, 16, () => Object.keys(Ji), (le) => le, (le, ee) => {
      var ke = __(), K = T(ke, true);
      _(ke), fe((de) => {
        ce(ke, "href", de), ce(ke, "title", `?renderer=${Ru[ee]}: ${Ji[ee]} only, no fallback`), Z(K, Ji[ee]);
      }, [
        () => n(ee)
      ]), j(le, ke);
    }), _(U), _(S), _(R);
    var ye = x(R, 2), _e2 = x(T(ye), 2), re = T(_e2), ve = x(re, 2);
    _(_e2), _(ye), _(f), fe((le) => {
      var _a2, _b2, _c2;
      A !== (A = (_a2 = lr[se.tileSet]) == null ? void 0 : _a2.id) && (k.value = (k.__value = (_b2 = lr[se.tileSet]) == null ? void 0 : _b2.id) ?? "", Pi(k, (_c2 = lr[se.tileSet]) == null ? void 0 : _c2.id)), ce(W, "href", le);
    }, [
      () => n(null)
    ]), ie("change", k, (le) => void jt.dispatch("tile-set.set", {
      source: "panel",
      args: {
        set: le.currentTarget.value
      }
    })), ie("click", re, r), ie("click", ve, s), j(t, f), kt();
  }
  tn([
    "change",
    "click"
  ]);
  var x_ = ne("<span> </span>"), T_ = ne('<div data-panel-body="speed"><section class="group"><h3 class="group-title">Speed</h3> <label class="indent speed svelte-pp38xc"><span class="name"> </span> <span class="rate svelte-pp38xc" title="Simulation steps a second"> </span> <kbd title="Its key" class="svelte-pp38xc"> </kbd> <input type="range" min="0" step="1" class="svelte-pp38xc"/> <span class="notches svelte-pp38xc" aria-hidden="true"></span></label></section> <label class="pause svelte-pp38xc"><input type="checkbox"/> Pause <kbd class="svelte-pp38xc">0</kbd></label></div>');
  function E_(t, e) {
    _t(e, true);
    const n = we(() => Ws(se.speedId)), r = we(() => cr.indexOf(i(n))), s = (O) => {
      const M = cr[O];
      M && M.id !== se.speedId && jt.dispatch(`sim.speed.${M.id}`, {
        source: "panel"
      });
    }, o = () => void jt.dispatch("sim.toggle-pause", {
      source: "panel"
    });
    var l = T_(), u = T(l), f = x(T(u), 2), h = T(f), v = T(h, true);
    _(h);
    var g = x(h, 2), y = T(g);
    _(g);
    var k = x(g, 2), A = T(k, true);
    _(k);
    var m = x(k, 2);
    Lt(m);
    var E = x(m, 2);
    rt(E, 23, () => cr, (O) => O.id, (O, M, I) => {
      var N = x_();
      let U;
      var W = T(N, true);
      _(N), fe(() => {
        ce(N, "title", i(M).label), U = Ze(N, 1, "svelte-pp38xc", null, U, {
          on: i(I) === i(r)
        }), Z(W, i(M).key);
      }), j(O, N);
    }), _(E), _(f), _(u);
    var R = x(u, 2), S = T(R);
    Lt(S), en(2), _(R), _(l), fe((O) => {
      Z(v, i(n).label), Z(y, `${O ?? ""} steps/s`), Z(A, i(n).key), ce(m, "max", cr.length - 1), Un(m, i(r)), ce(m, "aria-valuetext", i(n).label), In(S, se.simPaused);
    }, [
      () => Math.round(Id(i(n)))
    ]), ie("input", m, (O) => s(Number(O.currentTarget.value))), ie("change", S, o), j(t, l), kt();
  }
  tn([
    "input",
    "change"
  ]);
  const A_ = [
    "Crime",
    "Pollution",
    "Housing costs",
    "Taxes",
    "Traffic",
    "Unemployment",
    "Fires"
  ], M_ = [
    "Village",
    "Town",
    "City",
    "Capital",
    "Metropolis",
    "Megalopolis"
  ], P_ = [
    "Easy",
    "Medium",
    "Hard"
  ], md = (t) => (t == null ? void 0 : t.value) ?? Number(t);
  function C_() {
    var _a2;
    se.evaluationRevision, se.cityPop, se.cityScore;
    const t = ((_a2 = se.attachedSimulator) == null ? void 0 : _a2.micropolis) ?? null;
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
      const o = t.getProblemNumber(s);
      if (o < 0) break;
      e.push({
        name: A_[o] ?? `Problem ${o}`,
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
      cityClass: M_[md(t.cityClass)] ?? "",
      gameLevel: P_[md(t.gameLevel)] ?? "",
      score: t.cityScore,
      scoreChange: t.cityScoreDelta
    };
  }
  var R_ = ne("<dt> </dt> <dd> </dd>", 1), L_ = ne('<dl class="rows"></dl>'), I_ = ne('<p class="none">No complaints yet.</p>'), O_ = ne('<div data-panel-body="evaluation"><section class="group"><h3 class="group-title">Public opinion</h3> <p class="question indent">Is the mayor doing a good job?</p> <dl class="rows"><dt>Yes</dt> <dd> </dd> <dt>No</dt> <dd> </dd></dl></section> <section class="group"><h3 class="group-title">Worst problems</h3> <!></section> <section class="group"><h3 class="group-title">Statistics</h3> <dl class="rows"><dt>Population</dt> <dd> </dd> <dt>Net migration</dt> <dd> </dd> <dt>Assessed value</dt> <dd> </dd> <dt>Category</dt> <dd> </dd> <dt>Game level</dt> <dd> </dd></dl></section> <section class="group"><h3 class="group-title">Score</h3> <dl class="rows"><dt>Overall</dt> <dd> </dd> <dt>Annual change</dt> <dd> </dd></dl></section></div>');
  function F_(t, e) {
    _t(e, true);
    const n = we(C_);
    var r = O_(), s = T(r), o = x(T(s), 4), l = x(T(o), 2), u = T(l);
    _(l);
    var f = x(l, 4), h = T(f);
    _(f), _(o), _(s);
    var v = x(s, 2), g = x(T(v), 2);
    {
      var y = (de) => {
        var Se = L_();
        rt(Se, 21, () => i(n).problems, (Pe) => Pe.name, (Pe, ge) => {
          var Y = R_(), ae = vt(Y), xe = T(ae, true);
          _(ae);
          var Me = x(ae, 2), ue = T(Me);
          _(Me), fe(() => {
            Z(xe, i(ge).name), Z(ue, `${i(ge).percent ?? ""}%`);
          }), j(Pe, Y);
        }), _(Se), j(de, Se);
      }, k = (de) => {
        var Se = I_();
        j(de, Se);
      };
      Le(g, (de) => {
        i(n).problems.length ? de(y) : de(k, -1);
      });
    }
    _(v);
    var A = x(v, 2), m = x(T(A), 2), E = x(T(m), 2), R = T(E, true);
    _(E);
    var S = x(E, 4);
    let O;
    var M = T(S, true);
    _(S);
    var I = x(S, 4), N = T(I, true);
    _(I);
    var U = x(I, 4), W = T(U, true);
    _(U);
    var me = x(U, 4), ye = T(me, true);
    _(me), _(m), _(A);
    var _e2 = x(A, 2), re = x(T(_e2), 2), ve = x(T(re), 2), le = T(ve, true);
    _(ve);
    var ee = x(ve, 4);
    let ke;
    var K = T(ee, true);
    _(ee), _(re), _(_e2), _(r), fe((de, Se, Pe, ge, Y) => {
      Z(u, `${i(n).yes ?? ""}%`), Z(h, `${i(n).no ?? ""}%`), Z(R, de), O = Ze(S, 1, "", null, O, {
        positive: i(n).migration > 0,
        negative: i(n).migration < 0
      }), Z(M, Se), Z(N, Pe), Z(W, i(n).cityClass), Z(ye, i(n).gameLevel), Z(le, ge), ke = Ze(ee, 1, "", null, ke, {
        positive: i(n).scoreChange > 0,
        negative: i(n).scoreChange < 0
      }), Z(K, Y);
    }, [
      () => gi(i(n).population),
      () => nd(i(n).migration),
      () => Dr(i(n).assessedValue),
      () => gi(i(n).score),
      () => nd(i(n).scoreChange)
    ]), j(t, r), kt();
  }
  const wi = [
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
  ], N_ = {
    ten: "10 years",
    "hundred-twenty": "120 years"
  }, D_ = {
    ten: 0,
    "hundred-twenty": 1
  }, vd = [
    "res",
    "com",
    "ind"
  ];
  function B_(t) {
    var _a2;
    se.historyRevision, se.cityTime;
    const e = ((_a2 = se.attachedSimulator) == null ? void 0 : _a2.micropolis) ?? null;
    if (!e) return [];
    const n = /* @__PURE__ */ new Map();
    for (const o of wi) {
      const l = e.getHistorySeries(o.type, D_[t]);
      n.set(o.id, l.slice().reverse());
    }
    const r = Math.max(...vd.flatMap((o) => n.get(o))), s = r > 128 ? 128 / r : 1;
    return wi.map((o) => {
      const l = vd.includes(o.id) ? s : 1;
      return {
        info: o,
        values: n.get(o.id).map((u) => Math.max(0, Math.min(255, u * l)) / 256)
      };
    });
  }
  var U_ = ur('<line x1="0" stroke="#a0a0a0" stroke-width="0.5" vector-effect="non-scaling-stroke"></line>'), $_ = ur('<polyline fill="none" stroke-width="2" vector-effect="non-scaling-stroke"></polyline>'), W_ = ne('<label class="svelte-13wj123"><input type="radio" name="graph-scale"/> </label>'), z_ = ne('<span class="shown-count svelte-13wj123"> </span>'), H_ = ne('<label class="key svelte-13wj123"><input type="checkbox"/> <span class="swatch svelte-13wj123"></span> </label>'), V_ = ne('<div class="legend svelte-13wj123"></div>'), j_ = ne('<div class="graph svelte-13wj123" data-panel-body="graph"><svg preserveAspectRatio="none" role="img" aria-label="City history graph" class="svelte-13wj123"><rect fill="#bfbfbf"></rect><!><!></svg> <div role="separator" aria-orientation="horizontal" aria-label="Make the graph taller or shorter" title="Drag to make the graph taller or shorter; double-click for its own height"></div> <div class="scales svelte-13wj123" role="radiogroup" aria-label="Time span"></div> <button type="button" class="fold svelte-13wj123"><span aria-hidden="true">\u25B8</span> Histories <!></button> <!></div>');
  function q_(t, e) {
    var _a2;
    _t(e, true);
    let n = J(false);
    const r = "micropolis-graph-histories-folded";
    let s = J(((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(r)) === "1");
    function o() {
      C(s, !i(s));
      try {
        i(s) ? localStorage.setItem(r, "1") : localStorage.removeItem(r);
      } catch {
      }
    }
    function l(re) {
      if (re.button !== 0) return;
      const ve = re.currentTarget, le = ve.closest(".body");
      if (!le) return;
      re.preventDefault(), ve.setPointerCapture(re.pointerId), C(n, true);
      const ee = re.clientY, ke = le.getBoundingClientRect().height, K = (Se) => es("graph", ke + (Se.clientY - ee)), de = () => {
        C(n, false), ve.removeEventListener("pointermove", K), ve.removeEventListener("pointerup", de), ve.removeEventListener("pointercancel", de);
      };
      ve.addEventListener("pointermove", K), ve.addEventListener("pointerup", de), ve.addEventListener("pointercancel", de);
    }
    let u = J("ten"), f = It({
      res: true,
      com: true,
      ind: true,
      money: true,
      crime: true,
      pollution: true
    });
    const h = we(() => B_(i(u))), v = 240, g = 128;
    function y(re) {
      const ve = re.length > 1 ? v / (re.length - 1) : v;
      return re.map((le, ee) => `${(ee * ve).toFixed(1)},${(g - le * g).toFixed(1)}`).join(" ");
    }
    var k = j_(), A = T(k);
    ce(A, "viewBox", "0 0 240 128");
    var m = T(A);
    ce(m, "width", v), ce(m, "height", g);
    var E = x(m);
    rt(E, 16, () => [
      0.25,
      0.5,
      0.75
    ], (re) => re, (re, ve) => {
      var le = U_();
      ce(le, "x2", v), fe(() => {
        ce(le, "y1", g * ve), ce(le, "y2", g * ve);
      }), j(re, le);
    });
    var R = x(E);
    rt(R, 17, () => i(h), (re) => re.info.id, (re, ve) => {
      var le = Wn(), ee = vt(le);
      {
        var ke = (K) => {
          var de = $_();
          fe((Se) => {
            ce(de, "points", Se), ce(de, "stroke", i(ve).info.colour);
          }, [
            () => y(i(ve).values)
          ]), j(K, de);
        };
        Le(ee, (K) => {
          f[i(ve).info.id] && K(ke);
        });
      }
      j(re, le);
    }), _(A);
    var S = x(A, 2);
    let O;
    var M = x(S, 2);
    rt(M, 21, () => Object.entries(N_), ([re, ve]) => re, (re, ve) => {
      var le = we(() => ym(i(ve), 2));
      let ee = () => i(le)[0], ke = () => i(le)[1];
      var K = W_(), de = T(K);
      Lt(de);
      var Se = x(de);
      _(K), fe(() => {
        Un(de, ee()), In(de, i(u) === ee()), Z(Se, ` ${ke() ?? ""}`);
      }), ie("change", de, () => C(u, ee(), true)), j(re, K);
    }), _(M);
    var I = x(M, 2), N = T(I);
    let U;
    var W = x(N, 2);
    {
      var me = (re) => {
        var ve = z_(), le = T(ve);
        _(ve), fe((ee) => Z(le, `${ee ?? ""} of ${wi.length ?? ""} shown`), [
          () => wi.filter((ee) => f[ee.id]).length
        ]), j(re, ve);
      };
      Le(W, (re) => {
        i(s) && re(me);
      });
    }
    _(I);
    var ye = x(I, 2);
    {
      var _e2 = (re) => {
        var ve = V_();
        rt(ve, 21, () => wi, (le) => le.id, (le, ee) => {
          var ke = H_(), K = T(ke);
          Lt(K);
          var de = x(K, 2);
          let Se;
          var Pe = x(de);
          _(ke), fe(() => {
            In(K, f[i(ee).id]), Se = Mt(de, "", Se, {
              background: i(ee).colour
            }), Z(Pe, ` ${i(ee).label ?? ""}`);
          }), ie("change", K, (ge) => f[i(ee).id] = ge.currentTarget.checked), j(le, ke);
        }), _(ve), j(re, ve);
      };
      Le(ye, (re) => {
        i(s) || re(_e2);
      });
    }
    _(k), fe(() => {
      O = Ze(S, 1, "split svelte-13wj123", null, O, {
        active: i(n)
      }), ce(I, "aria-expanded", !i(s)), ce(I, "title", i(s) ? "Show the histories to choose from" : "Fold the histories away"), U = Ze(N, 1, "chevron svelte-13wj123", null, U, {
        open: !i(s)
      });
    }), ie("pointerdown", S, l), ie("dblclick", S, () => es("graph", null)), ie("click", I, o), j(t, k), kt();
  }
  tn([
    "pointerdown",
    "dblclick",
    "change",
    "click"
  ]);
  var Y_ = ne('<button type="button" class="text place svelte-61lacj" title="Go there"> </button>'), G_ = ne('<span class="text svelte-61lacj"> </span>'), X_ = ne('<li><span class="when svelte-61lacj"> </span> <!></li>'), K_ = ne('<ol class="svelte-61lacj"></ol>'), J_ = ne('<p class="none svelte-61lacj">No messages yet.</p>'), Q_ = ne('<div class="messages svelte-61lacj" data-panel-body="messages"><!></div>');
  function Z_(t, e) {
    _t(e, true);
    const n = we(() => [
      ...se.messageLog
    ].reverse());
    var r = Q_(), s = T(r);
    {
      var o = (u) => {
        var f = K_();
        rt(f, 23, () => i(n), (h, v) => i(n).length - v, (h, v) => {
          var g = X_();
          let y;
          var k = T(g), A = T(k, true);
          _(k);
          var m = x(k, 2);
          {
            var E = (S) => {
              var O = Y_(), M = T(O, true);
              _(O), fe((I) => Z(M, I), [
                () => Ns(i(v).index)
              ]), ie("click", O, () => se.panMapTo(i(v).x, i(v).y, true)), j(S, O);
            }, R = (S) => {
              var O = G_(), M = T(O, true);
              _(O), fe((I) => Z(M, I), [
                () => Ns(i(v).index)
              ]), j(S, O);
            };
            Le(m, (S) => {
              i(v).x >= 0 && i(v).y >= 0 ? S(E) : S(R, -1);
            });
          }
          _(g), fe((S) => {
            y = Ze(g, 1, "svelte-61lacj", null, y, {
              important: i(v).important
            }), Z(A, S);
          }, [
            () => xc(i(v).month, i(v).year)
          ]), j(h, g);
        }), _(f), j(u, f);
      }, l = (u) => {
        var f = J_();
        j(u, f);
      };
      Le(s, (u) => {
        i(n).length ? u(o) : u(l, -1);
      });
    }
    _(r), j(t, r), kt();
  }
  tn([
    "click"
  ]);
  const ek = "" + new URL("../assets/tilessm.CqZprp4v.png", import.meta.url).href;
  var tk = ne("<option> </option>"), nk = ne('<span class="swatch svelte-6tafd5" title="Falling"></span>'), rk = ne('<span class="swatch svelte-6tafd5" title="More of it, more of these pixels"></span> <!>', 1), sk = ne('<div data-panel-body="map" class="map-panel svelte-6tafd5"><label class="choose svelte-6tafd5"><span>Overlay:</span> <button type="button" class="pie-button svelte-6tafd5" title="Choose an overlay from a pie menu" aria-label="Choose an overlay from a pie menu">\u{1F967}</button> <select class="svelte-6tafd5"><option>None</option><!></select> <!></label> <div class="map svelte-6tafd5" role="img" aria-label="The whole city; press or drag to move the map there"><canvas></canvas> <canvas class="over svelte-6tafd5"></canvas></div></div> <!>', 1);
  function ik(t, e) {
    _t(e, true);
    const n = ls({
      count: 10,
      first: 0,
      clockwise: true,
      label: "Overlay",
      note: `Point to see one on the map,
let go to keep it`
    }, [
      ...ko.slice(0, 5).map((X) => ({
        label: X.label,
        about: X.about,
        action: `overlay:${X.id}`
      })),
      {
        label: "None",
        about: "Just the city",
        action: "overlay:"
      },
      ...ko.slice(5).map((X) => ({
        label: X.label,
        about: X.about,
        action: `overlay:${X.id}`
      }))
    ]);
    let r = J(null);
    pt(() => {
      if (i(r)) return Wo();
    });
    let s = J(true), o = "";
    function l(X) {
      Io(X), li(typeof (X == null ? void 0 : X.action) == "string" ? X.action.replace(/^overlay:/, "") : o);
    }
    function u(X) {
      o = ar.id, X.preventDefault(), X.currentTarget.setPointerCapture(X.pointerId), C(s, true), C(r, {
        x: X.clientX,
        y: X.clientY
      }, true);
    }
    function f(X) {
      if (X.key !== "Enter" && X.key !== " ") return;
      X.preventDefault();
      const Ee = X.currentTarget.getBoundingClientRect();
      o = ar.id, C(s, false), C(r, {
        x: Ee.left + Ee.width / 2,
        y: Ee.top + Ee.height / 2
      }, true);
    }
    function h(X, Ee) {
      C(r, null), Oo(), typeof (Ee == null ? void 0 : Ee.action) == "string" && li(Ee.action.replace(/^overlay:/, ""));
    }
    function v() {
      C(r, null), li(o), Fo();
    }
    const g = 3, y = 1023, k = 250, A = 100;
    let m = J(null), E = J(null), R = J(null), S = J(120), O = J(100), M = J(It({
      left: 0,
      top: 0,
      width: 0,
      height: 0
    }));
    const I = we(() => la(ar.id));
    let N = null, U = 0, W = null;
    async function me() {
      const X = new Image();
      X.crossOrigin = "anonymous", X.src = ek, await X.decode();
      const Ee = document.createElement("canvas");
      Ee.width = X.width, Ee.height = X.height;
      const We = Ee.getContext("2d");
      We.drawImage(X, 0, 0);
      const qe = new Uint32Array(We.getImageData(0, 0, X.width, X.height).data.buffer);
      U = Math.floor(X.height / g), N = new Uint32Array(U * g * g);
      for (let ot = 0; ot < U; ot++) for (let et = 0; et < g; et++) for (let Ae = 0; Ae < g; Ae++) N[ot * 9 + et * g + Ae] = qe[(ot * g + et) * X.width + Ae];
    }
    function ye() {
      const X = se.memory.mapU16, Ee = se.memory.bounds();
      if (!X || !Ee || !N || !i(E)) return;
      (Ee.w !== i(S) || Ee.h !== i(O)) && (C(S, Ee.w, true), C(O, Ee.h, true));
      const We = i(S) * g, qe = i(O) * g;
      (!W || W.width !== We || W.height !== qe) && (W = new ImageData(We, qe));
      const ot = new Uint32Array(W.data.buffer);
      for (let et = 0; et < i(S); et++) for (let Ae = 0; Ae < i(O); Ae++) {
        let Ie = X[et * i(O) + Ae] & y;
        Ie >= U && (Ie = 0);
        const tt = Ie * 9, qt = Ae * g * We + et * g;
        for (let yt = 0; yt < g; yt++) for (let on = 0; on < g; on++) ot[qt + yt * We + on] = N[tt + yt * g + on];
      }
      (i(E).width !== We || i(E).height !== qe) && (i(E).width = We, i(E).height = qe, _e2()), i(E).getContext("2d").putImageData(W, 0, 0);
    }
    function _e2() {
      if (!i(m) || !i(E) || !i(R) || !i(E).width) return;
      const X = i(m).getBoundingClientRect(), Ee = Math.min(X.width / i(E).width, X.height / i(E).height), We = i(E).width * Ee, qe = i(E).height * Ee;
      C(M, {
        left: (X.width - We) / 2,
        top: (X.height - qe) / 2,
        width: We,
        height: qe
      }, true), C(Se, Ee < 1);
      const ot = window.devicePixelRatio || 1, et = Math.max(1, Math.round(We * ot)), Ae = Math.max(1, Math.round(qe * ot));
      (i(R).width !== et || i(R).height !== Ae) && (i(R).width = et, i(R).height = Ae), de();
    }
    let re = null, ve = null, le = null, ee = 2654435769;
    function ke() {
      return ee ^= ee << 13, ee ^= ee >>> 17, ee ^= ee << 5, (ee >>> 0) / 4294967296;
    }
    function K() {
      var _a2;
      const X = (_a2 = se.simulator) == null ? void 0 : _a2.micropolis;
      if (!i(I) || !(X == null ? void 0 : X.getDataMap)) {
        re = null;
        return;
      }
      const Ee = X.getDataMap(i(I).which);
      (Ee == null ? void 0 : Ee.data) && (ve = {
        data: [],
        blockSize: Ee.blockSize,
        width: Ee.width,
        height: Ee.height
      }, re = z1(i(I), Ee));
    }
    function de() {
      if (!i(R) || !i(R).width) return;
      const X = i(R).getContext("2d"), Ee = i(R).width, We = i(R).height;
      if (X.clearRect(0, 0, Ee, We), i(I) && re && ve) {
        (!le || le.width !== Ee || le.height !== We) && (le = new ImageData(Ee, We));
        const qt = new Uint32Array(le.data.buffer);
        qt.fill(0);
        const yt = pd(i(I).color), on = pd(i(I).negative ?? i(I).color), Ot = ve.blockSize, Kt = ve.height, ut = i(S) / Ee, dn = i(O) / We;
        for (let mn = 0; mn < We; mn++) {
          const fn = Math.floor((mn + 0.5) * dn / Ot), dt = mn * Ee;
          for (let zt = 0; zt < Ee; zt++) {
            const wn = Math.floor((zt + 0.5) * ut / Ot), an = re[wn * Kt + fn];
            an !== 0 && ke() < Math.abs(an) * H1 && (qt[dt + zt] = an > 0 ? yt : on);
          }
        }
        X.putImageData(le, 0, 0);
      }
      const qe = se.mapView;
      if (qe.w <= 0) return;
      const ot = Ee / i(S), et = We / i(O), Ae = window.devicePixelRatio || 1, Ie = (qe.x - qe.w / 2) * ot, tt = (qe.y - qe.h / 2) * et;
      X.lineWidth = 2 * Ae, X.strokeStyle = "rgba(0, 0, 0, 0.7)", X.strokeRect(Ie + Ae, tt + Ae, qe.w * ot, qe.h * et), X.lineWidth = 1.5 * Ae, X.strokeStyle = "#ffffff", X.strokeRect(Ie, tt, qe.w * ot, qe.h * et);
    }
    pt(() => {
      se.mapView, de();
    }), pt(() => {
      se.mapRevision, ye(), K();
    }), pt(() => {
      ar.id, K(), de();
    });
    let Se = J(false);
    pt(() => {
      const X = se.quake;
      if (!(!X.strength || !i(m))) return bc(i(m), X.strength, X.at);
    }), Pr(() => {
      const X = new ResizeObserver(_e2);
      i(m) && X.observe(i(m));
      let Ee = 0, We = 0;
      return me().then(() => {
        ye(), K(), _e2(), Ee = window.setInterval(() => {
          ye(), K();
        }, k), We = window.setInterval(() => {
          i(I) && de();
        }, A);
      }), () => {
        clearInterval(Ee), clearInterval(We), X.disconnect();
      };
    });
    function Pe(X) {
      if (!i(m) || i(M).width <= 0) return null;
      const Ee = i(m).getBoundingClientRect(), We = (X.clientX - Ee.left - i(M).left) / i(M).width * i(S), qe = (X.clientY - Ee.top - i(M).top) / i(M).height * i(O);
      return [
        Math.max(0, Math.min(i(S), We)),
        Math.max(0, Math.min(i(O), qe))
      ];
    }
    function ge(X) {
      X.preventDefault();
      const Ee = Math.exp(-X.deltaY * (X.deltaMode === 1 ? 0.05 : 15e-4)), We = Math.max(0.8, Math.min(1.25, Ee));
      jt.dispatch(We > 1 ? "view.zoom-in" : "view.zoom-out", {
        source: "panel",
        args: {
          factor: We
        }
      });
    }
    let Y = false;
    function ae(X) {
      const Ee = Pe(X);
      Ee && se.panMapTo(Ee[0], Ee[1]);
    }
    function xe(X) {
      var _a2;
      X.button === 0 && (Y = true, (_a2 = i(m)) == null ? void 0 : _a2.setPointerCapture(X.pointerId), ae(X));
    }
    function Me(X) {
      Y && ae(X);
    }
    function ue(X) {
      var _a2;
      Y = false, (_a2 = i(m)) == null ? void 0 : _a2.releasePointerCapture(X.pointerId);
    }
    var Fe = sk(), je = vt(Fe), Ye = T(je), Q = x(T(Ye), 2), B = x(Q, 2), oe = T(B);
    oe.value = oe.__value = "";
    var G = x(oe);
    rt(G, 17, () => ko, (X) => X.id, (X, Ee) => {
      var We = tk(), qe = T(We, true);
      _(We);
      var ot = {};
      fe(() => {
        Z(qe, i(Ee).label), ot !== (ot = i(Ee).id) && (We.value = (We.__value = i(Ee).id) ?? "");
      }), j(X, We);
    }), _(B);
    var Ne;
    qo(B);
    var Oe = x(B, 2);
    {
      var it = (X) => {
        var Ee = rk(), We = vt(Ee);
        let qe;
        var ot = x(We, 2);
        {
          var et = (Ae) => {
            var Ie = nk();
            let tt;
            fe(() => tt = Mt(Ie, "", tt, {
              background: i(I).negative
            })), j(Ae, Ie);
          };
          Le(ot, (Ae) => {
            i(I).negative && Ae(et);
          });
        }
        fe(() => qe = Mt(We, "", qe, {
          background: i(I).color
        })), j(X, Ee);
      };
      Le(Oe, (X) => {
        i(I) && X(it);
      });
    }
    _(Ye);
    var V = x(Ye, 2);
    let te;
    var q = T(V);
    let Ue;
    sn(q, (X) => C(E, X), () => i(E));
    var Be = x(q, 2);
    let De;
    sn(Be, (X) => C(R, X), () => i(R)), _(V), sn(V, (X) => C(m, X), () => i(m)), _(je);
    var Ge = x(je, 2);
    {
      var Xe = (X) => {
        {
          let Ee = we(() => zo && i(s));
          $o(X, {
            get pie() {
              return n;
            },
            get at() {
              return i(r);
            },
            get pressed() {
              return i(s);
            },
            get lock() {
              return i(Ee);
            },
            onchoose: h,
            oncancel: v,
            onhighlight: (We, qe) => l(qe)
          });
        }
      };
      Le(Ge, (X) => {
        i(r) && X(Xe);
      });
    }
    fe(() => {
      Ne !== (Ne = ar.id) && (B.value = (B.__value = ar.id) ?? "", Pi(B, ar.id)), te = Mt(V, "", te, {
        "aspect-ratio": `${i(S) ?? ""} / ${i(O) ?? ""}`
      }), Ue = Ze(q, 1, "city svelte-6tafd5", null, Ue, {
        shrunk: i(Se)
      }), De = Mt(Be, "", De, {
        left: `${i(M).left ?? ""}px`,
        top: `${i(M).top ?? ""}px`,
        width: `${i(M).width ?? ""}px`,
        height: `${i(M).height ?? ""}px`
      });
    }), ie("pointerdown", Q, u), ie("contextmenu", Q, (X) => X.preventDefault()), ie("keydown", Q, f), ie("change", B, (X) => li(X.currentTarget.value)), ie("pointerdown", V, xe), ie("pointermove", V, Me), ie("pointerup", V, ue), Tn("pointercancel", V, ue), Tn("wheel", V, ge), j(t, Fe), kt();
  }
  tn([
    "pointerdown",
    "contextmenu",
    "keydown",
    "change",
    "pointermove",
    "pointerup"
  ]);
  var ok = ne('<div class="sprite-smoke svelte-1mg280h"></div>'), ak = ne('<div class="sprite-sheet svelte-1mg280h"></div>');
  function Ah(t, e) {
    _t(e, true);
    const n = we(() => Gy(e.viewport, e.instance)), r = we(() => Ko(e.instance.packId, e.instance.manifestId)), s = we(() => {
      var _a2, _b2;
      return ((_a2 = i(r)) == null ? void 0 : _a2.frames.find((h) => h.index === e.instance.frame)) ?? ((_b2 = i(r)) == null ? void 0 : _b2.frames[0]);
    }), o = we(() => e.instance.manifestId === yc);
    var l = Wn(), u = vt(l);
    {
      var f = (h) => {
        var v = Wn(), g = vt(v);
        {
          var y = (A) => {
            var m = ok();
            let E;
            fe(() => E = Mt(m, "", E, {
              left: `${i(n).bounds.x + i(n).bounds.w * 0.25}px`,
              top: `${i(n).bounds.y + i(n).bounds.h * 0.25}px`,
              width: `${i(n).bounds.w * 0.5}px`,
              height: `${i(n).bounds.h * 0.5}px`,
              "background-color": e.instance.tint ?? "#ffffff",
              opacity: e.instance.opacity ?? 0.7,
              "z-index": e.instance.zIndex ?? 50
            })), j(A, m);
          }, k = (A) => {
            var m = ak();
            let E;
            fe(() => {
              var _a2, _b2;
              return E = Mt(m, "", E, {
                left: `${i(n).bounds.x ?? ""}px`,
                top: `${i(n).bounds.y ?? ""}px`,
                width: `${i(n).bounds.w ?? ""}px`,
                height: `${i(n).bounds.h ?? ""}px`,
                "background-image": `url(${i(r).sheetUrl ?? ""})`,
                "background-position": `-${(((_a2 = i(s)) == null ? void 0 : _a2.atlas.x) ?? 0) * (i(n).bounds.w / i(r).frameWidth)}px -${(((_b2 = i(s)) == null ? void 0 : _b2.atlas.y) ?? 0) * (i(n).bounds.h / i(r).frameHeight)}px`,
                "background-size": `${(i(r).frames.length > 0 ? (i(r).frames[i(r).frames.length - 1].atlas.x + i(r).frameWidth) * (i(n).bounds.w / i(r).frameWidth) : i(n).bounds.w) ?? ""}px ${i(n).bounds.h ?? ""}px`,
                opacity: e.instance.opacity ?? 1,
                "z-index": e.instance.zIndex ?? 10,
                transform: e.instance.heading != null ? `rotate(${e.instance.heading}rad)` : void 0,
                "transform-origin": "center center"
              });
            }), j(A, m);
          };
          Le(g, (A) => {
            i(o) ? A(y) : A(k, -1);
          });
        }
        j(h, v);
      };
      Le(u, (h) => {
        i(n) && i(r) && h(f);
      });
    }
    j(t, l), kt();
  }
  var lk = ne('<div class="head svelte-1qhr7s7"><button type="button" class="step svelte-1qhr7s7" title="Earlier notice">\u2039</button> <span class="count svelte-1qhr7s7"> </span> <button type="button" class="step svelte-1qhr7s7" title="Later notice">\u203A</button> <span class="when svelte-1qhr7s7"> </span></div> <p class="text svelte-1qhr7s7"> </p>', 1), ck = ne('<p class="none">No notices yet. Disasters and other news show here, with a view of the place.</p>'), uk = ne('<div class="sprites svelte-1qhr7s7" aria-hidden="true"></div>'), dk = ne('<span class="follow svelte-1qhr7s7"> </span>'), fk = ne('<div data-panel-body="notice" class="notice svelte-1qhr7s7"><!> <div><canvas aria-label="A live view of the place; press to take the map there" class="svelte-1qhr7s7"></canvas> <!> <!></div></div>');
  function hk(t, e) {
    _t(e, true);
    const n = 16, r = 0, s = {
      23: r,
      42: 9,
      20: 18,
      21: 30,
      22: 30,
      41: 30
    }, o = 24, l = we(() => Jn.current), u = we(() => Jn.list.length), f = we(() => Jn.index), h = we(() => i(l) !== null && i(l).x >= 0 && i(l).y >= 0), v = we(() => i(l) ? u_(i(l)) : null), g = we(() => i(v) === Os.monster ? "the monster" : i(v) === Os.tornado ? "the tornado" : i(v) === Os.helicopter ? "the helicopter" : null);
    let y = J(null), k = J(null), A = null, m = o, E = J(false);
    pt(() => {
      const Y = i(l) ? s[i(l).index] ?? o : o;
      C(E, Y === r), i(E) || (m = Y), N(), U();
    });
    let R = {
      x: 0,
      y: 0
    }, S = J(false), O = J(null);
    const M = we(() => i(O) ? ki() : []);
    function I() {
      if (i(v) === null) return null;
      const Y = ki().find((ue) => ue.id.startsWith(`engine-${i(v)}-`));
      if (!Y) return null;
      const ae = Ko(Y.packId, Y.manifestId), xe = (ae == null ? void 0 : ae.frameWidth) ?? 0, Me = (ae == null ? void 0 : ae.frameHeight) ?? 0;
      return [
        (Y.worldX - (Y.xHot ?? 0) + xe / 2) / n,
        (Y.worldY - (Y.yHot ?? 0) + Me / 2) / n
      ];
    }
    function N() {
      var _a2;
      if (!A || !i(k)) return;
      const Y = i(k).getBoundingClientRect();
      if (Y.width <= 0 || Y.height <= 0) return;
      const ae = window.devicePixelRatio || 1;
      if (i(E)) {
        const ue = (_a2 = se.simulator) == null ? void 0 : _a2.micropolisengine, Fe = (ue == null ? void 0 : ue.WORLD_W) ?? 120, je = (ue == null ? void 0 : ue.WORLD_H) ?? 100;
        m = Math.min(Y.width / Fe, Y.height / je);
      }
      const xe = Math.round(Y.width * ae), Me = Math.round(Y.height * ae);
      (i(k).width !== xe || i(k).height !== Me) && (i(k).width = xe, i(k).height = Me), A.setScreenSize(Y.width, Y.height, ae, false), A.zoomTo(m * ae / (A.atlasTileWidth * 4)), Fr(A, false);
    }
    function U() {
      const Y = se.simulator;
      if (!A || !Y || !i(h) || !i(l) || !Y.syncMapViews()) return;
      A.mapData = Y.mapData, A.mopData = Y.mopData;
      const ae = I();
      C(S, ae !== null);
      const xe = Y.micropolisengine;
      R = ae ? {
        x: ae[0],
        y: ae[1]
      } : i(E) && xe ? {
        x: xe.WORLD_W / 2,
        y: xe.WORLD_H / 2
      } : {
        x: i(l).x + 0.5,
        y: i(l).y + 0.5
      }, A.panTo(R.x, R.y), A.render();
      const Me = i(k).getBoundingClientRect(), ue = m / n, Fe = R.x * n, je = R.y * n;
      C(O, {
        zoom: ue,
        tileWidth: 1,
        tileHeight: 1,
        worldPixelToScreen: ([Ye, Q]) => [
          (Ye - Fe) * ue + Me.width / 2,
          (Q - je) * ue + Me.height / 2
        ]
      }, true);
    }
    let W = Jn.list.length;
    pt(() => {
      const Y = Jn.list;
      Y.length > W && Y.slice(W).some(d_) ? Jn.newest() : Y.length > W && Jn.following && Jn.hold(W - 1), W = Y.length;
    }), pt(() => {
      const Y = se.quake;
      if (!(!Y.strength || !i(y))) return bc(i(y), Y.strength, Y.at);
    }), Pr(() => {
      let Y = 0, ae = 0, xe = false;
      const Me = new ResizeObserver(() => {
        N(), U();
      });
      i(y) && Me.observe(i(y));
      let ue = false;
      async function Fe() {
        const Ye = se.simulator, Q = Ye == null ? void 0 : Ye.micropolisengine;
        if (!i(k) || !Ye || !Q || !Ye.syncMapViews()) return;
        ue = true;
        const B = zd(i(k), {
          prefer: [
            "canvas"
          ]
        });
        B && (await B.renderer.initialize(i(k), B.context, Ye.mapData, Ye.mopData, Q.WORLD_W, Q.WORLD_H, n, n, [
          {
            url: gf,
            tileCount: 960,
            tilesPerSet: 960,
            rowsPerSet: 32
          }
        ]), !xe && (A = B.renderer, N()));
      }
      const je = (Ye) => {
        !A && !ue && Fe(), A && Ye - ae > 50 && (ae = Ye, U()), Y = requestAnimationFrame(je);
      };
      return Y = requestAnimationFrame(je), () => {
        xe = true, cancelAnimationFrame(Y), Me.disconnect();
      };
    });
    function me() {
      se.panMapTo(R.x, R.y, true);
    }
    function ye(Y) {
      Y.preventDefault(), C(E, false), m = Math.max(2, Math.min(64, m * (Y.deltaY > 0 ? 0.9 : 1.1))), N(), U();
    }
    var _e2 = fk(), re = T(_e2);
    {
      var ve = (Y) => {
        var ae = lk(), xe = vt(ae), Me = T(xe), ue = x(Me, 2), Fe = T(ue);
        _(ue);
        var je = x(ue, 2), Ye = x(je, 2), Q = T(Ye, true);
        _(Ye), _(xe);
        var B = x(xe, 2), oe = T(B, true);
        _(B), fe((G, Ne) => {
          Me.disabled = i(f) <= 0, Z(Fe, `${i(f) + 1} of ${i(u) ?? ""}`), je.disabled = i(f) >= i(u) - 1, Z(Q, G), Z(oe, Ne);
        }, [
          () => xc(i(l).month, i(l).year),
          () => Ns(i(l).index)
        ]), ie("click", Me, () => Jn.previous()), ie("click", je, () => Jn.next()), j(Y, ae);
      }, le = (Y) => {
        var ae = ck();
        j(Y, ae);
      };
      Le(re, (Y) => {
        i(l) ? Y(ve) : Y(le, -1);
      });
    }
    var ee = x(re, 2);
    let ke;
    var K = T(ee);
    sn(K, (Y) => C(k, Y), () => i(k));
    var de = x(K, 2);
    {
      var Se = (Y) => {
        var ae = uk();
        rt(ae, 21, () => i(M), (xe) => xe.id, (xe, Me) => {
          Ah(xe, {
            get instance() {
              return i(Me);
            },
            get viewport() {
              return i(O);
            }
          });
        }), _(ae), j(Y, ae);
      };
      Le(de, (Y) => {
        i(O) && Y(Se);
      });
    }
    var Pe = x(de, 2);
    {
      var ge = (Y) => {
        var ae = dk(), xe = T(ae, true);
        _(ae), fe((Me) => Z(xe, Me), [
          () => i(S) ? `Following ${i(g)}` : `${i(g)[0].toUpperCase()}${i(g).slice(1)} is gone`
        ]), j(Y, ae);
      };
      Le(Pe, (Y) => {
        i(g) && Y(ge);
      });
    }
    _(ee), sn(ee, (Y) => C(y, Y), () => i(y)), _(_e2), fe(() => ke = Ze(ee, 1, "view svelte-1qhr7s7", null, ke, {
      hidden: !i(h)
    })), ie("pointerdown", K, me), Tn("wheel", K, ye), j(t, _e2), kt();
  }
  tn([
    "click",
    "pointerdown"
  ]);
  var pk = ne("<option> </option>"), mk = ne('<select class="voice svelte-gb7ov"><option> </option><!></select>');
  function vk(t, e) {
    _t(e, true);
    let n = At(e, "sample", 3, ""), r = At(e, "yours", 3, false);
    Pr(Vr);
    function s(f) {
      r() ? Kv(f) : Yv(f), speechSynthesis.cancel();
      const h = n() || (r() ? "This is how you will sound." : "This is how the Machine Room will sound.");
      speechSynthesis.speak(r() ? Qv(h) : Si(h));
    }
    var o = Wn(), l = vt(o);
    {
      var u = (f) => {
        var h = mk(), v = T(h), g = T(v);
        _(v), v.value = v.__value = "";
        var y = x(v);
        rt(y, 17, () => Pt.voices, (A) => A.voiceURI, (A, m) => {
          var E = pk(), R = T(E);
          _(E);
          var S = {};
          fe(() => {
            Z(R, `${i(m).name ?? ""}${i(m).localService ? "" : " (online)"}`), S !== (S = i(m).name) && (E.value = (E.__value = i(m).name) ?? "");
          }), j(A, E);
        }), _(h);
        var k;
        qo(h), fe((A) => {
          ce(h, "aria-label", r() ? "Your voice" : "Voice"), ce(h, "title", r() ? "The voice that says what you type, when the machine reads aloud" : "The voice the Machine Room speaks with, on every page"), Z(g, `Default (${A ?? ""})`), k !== (k = r() ? Pt.you : Pt.name) && (h.value = (h.__value = r() ? Pt.you : Pt.name) ?? "", Pi(h, r() ? Pt.you : Pt.name));
        }, [
          () => r() ? Xv() : Gv()
        ]), ie("change", h, (A) => s(A.currentTarget.value)), j(f, h);
      };
      Le(l, (f) => {
        Pt.voices.length && f(u);
      });
    }
    j(t, o), kt();
  }
  tn([
    "change"
  ]);
  var gk = ne('<label class="svelte-1vahjyp"> <input type="range" class="svelte-1vahjyp"/> <output class="svelte-1vahjyp"> </output></label>'), yk = ne('<span class="tone svelte-1vahjyp" role="group" aria-label="Volume, speed and pitch"></span>');
  function bk(t, e) {
    _t(e, false), Pr(Vr);
    const n = Object.keys(os);
    function r() {
      const o = speechSynthesis.speaking || speechSynthesis.pending;
      o && speechSynthesis.cancel();
      const l = () => speechSynthesis.speak(Si("This is how the Machine Room will sound."));
      o ? setTimeout(l, 30) : l();
    }
    nc();
    var s = yk();
    rt(s, 5, () => n, (o) => o, (o, l) => {
      const u = bm(() => os[i(l)]);
      var f = gk(), h = T(f), v = x(h);
      Lt(v);
      var g = x(v, 2), y = T(g, true);
      _(g), _(f), fe((k) => {
        ce(f, "title", `${i(u).label ?? ""} of every voice, ${i(u).min ?? ""} to ${i(u).max ?? ""}; ${i(u).normal ?? ""} is normal. Double-click to set it back.`), Z(h, `${i(u).label ?? ""} `), ce(v, "min", i(u).min), ce(v, "max", i(u).max), ce(v, "step", i(u).step), Un(v, Pt[i(l)]), Z(y, k);
      }, [
        () => Pt[i(l)].toFixed(2)
      ]), ie("input", v, (k) => Mu(i(l), Number(k.currentTarget.value))), ie("change", v, r), ie("dblclick", v, () => {
        Mu(i(l), i(u).normal), r();
      }), j(o, f);
    }), _(s), j(t, s), kt();
  }
  tn([
    "input",
    "change",
    "dblclick"
  ]);
  var wk = ne('<span class="status svelte-2nsgm5"> </span>'), _k = ne(`<div class="sound-settings" data-part="sound-settings" data-panel-body="sound" role="group" aria-label="Sound and speech"><section class="group"><h3 class="group-title">Effects</h3> <div class="indent stack svelte-2nsgm5"><label class="check svelte-2nsgm5"><input type="checkbox"/> Play sound effects</label> <label title="Polite Canadian sorrow: off, a refusal is a quiet boop instead"><input type="checkbox"/> Say "Sorry" when a tool can't</label> <label><span>Volume:</span> <input type="range" min="0" max="1" step="0.05" class="svelte-2nsgm5"/></label></div></section> <section class="group"><h3 class="group-title">Speech</h3> <div class="indent stack svelte-2nsgm5"><label class="check svelte-2nsgm5"><input type="checkbox"/> Speak names of tools and pie items</label> <label><span>Disabled items:</span> <input type="range" min="0" max="1" step="0.05" title="How loud the names of items you cannot choose are" class="svelte-2nsgm5"/></label> <fieldset class="source svelte-2nsgm5"><legend class="svelte-2nsgm5">Spoken with:</legend> <label class="check indent svelte-2nsgm5"><input type="radio" name="speech-source" value="custom"/> Recordings, else the synthesizer</label> <label class="check indent svelte-2nsgm5"><input type="radio" name="speech-source" value="synth"/> The synthesizer only</label></fieldset> <div class="try indent svelte-2nsgm5"><button type="button">Try it</button> <!></div></div></section> <section class="group"><h3 class="group-title">Voice</h3> <div class="indent stack voice svelte-2nsgm5"><!> <!></div></section></div>`);
  function kk(t, e) {
    _t(e, false), nc();
    var n = _k(), r = T(n), s = x(T(r), 2), o = T(s), l = T(o);
    Lt(l), en(), _(o);
    var u = x(o, 2);
    let f;
    var h = T(u);
    Lt(h), en(), _(u);
    var v = x(u, 2);
    let g;
    var y = x(T(v), 2);
    Lt(y), _(v), _(s), _(r);
    var k = x(r, 2), A = x(T(k), 2), m = T(A), E = T(m);
    Lt(E), en(), _(m);
    var R = x(m, 2);
    let S;
    var O = x(T(R), 2);
    Lt(O), _(R);
    var M = x(R, 2), I = x(T(M), 2), N = T(I);
    Lt(N), en(), _(I);
    var U = x(I, 2), W = T(U);
    Lt(W), en(), _(U), _(M);
    var me = x(M, 2), ye = T(me), _e2 = x(ye, 2);
    {
      var re = (K) => {
        var de = wk(), Se = T(de, true);
        _(de), fe(() => Z(Se, mr.last)), j(K, de);
      };
      Le(_e2, (K) => {
        mr.last && K(re);
      });
    }
    _(me), _(A), _(k);
    var ve = x(k, 2), le = x(T(ve), 2), ee = T(le);
    vk(ee, {
      sample: "Residential"
    });
    var ke = x(ee, 2);
    bk(ke, {}), _(le), _(ve), _(n), fe(() => {
      In(l, Vt.effects), f = Ze(u, 1, "check svelte-2nsgm5", null, f, {
        off: !Vt.effects
      }), In(h, Vt.sorry), h.disabled = !Vt.effects, g = Ze(v, 1, "slider svelte-2nsgm5", null, g, {
        off: !Vt.effects
      }), Un(y, Vt.volume), y.disabled = !Vt.effects, In(E, Vt.speech), S = Ze(R, 1, "slider svelte-2nsgm5", null, S, {
        off: !Vt.speech
      }), Un(O, Vt.disabledVolume), O.disabled = !Vt.speech, M.disabled = !Vt.speech, In(N, Vt.speechSource === "custom"), In(W, Vt.speechSource === "synth"), ye.disabled = !Vt.speech;
    }), ie("change", l, (K) => Gr({
      effects: K.currentTarget.checked
    })), ie("change", h, (K) => Gr({
      sorry: K.currentTarget.checked
    })), ie("input", y, (K) => Gr({
      volume: Number(K.currentTarget.value)
    })), ie("change", E, (K) => Gr({
      speech: K.currentTarget.checked
    })), ie("input", O, (K) => Gr({
      disabledVolume: Number(K.currentTarget.value)
    })), ie("change", N, () => Gr({
      speechSource: "custom"
    })), ie("change", W, () => Gr({
      speechSource: "synth"
    })), ie("click", ye, function(...K) {
      dg == null ? void 0 : dg.apply(this, K);
    }), j(t, n), kt();
  }
  tn([
    "change",
    "input",
    "click"
  ]);
  function lo(t, e) {
    let n = 0, r = t.length - 1, s = -1;
    for (; n <= r; ) {
      const o = n + r >> 1;
      t[o] <= e ? (s = o, n = o + 1) : r = o - 1;
    }
    return s;
  }
  function Sk(t, e) {
    var _a2, _b2;
    const n = lo(t.beats, e), r = t.beats[n] ?? 0, s = t.beats[n + 1] ?? r + 60 / (t.tempo.bpm || 120), o = Math.max(1e-3, s - r), l = t.beats.slice(Math.max(0, n - 4), Math.max(0, n - 4) + 9), u = l.slice(1).map((E, R) => E - l[R]).sort((E, R) => E - R), f = u.length ? 60 / u[u.length >> 1] : t.tempo.bpm, h = lo(t.downbeats, r + 1e-3), v = h >= 0 && Math.abs(t.downbeats[h] - r) < 1e-3, g = t.downbeats[h] ?? 0, y = h >= 0 ? Math.max(0, n - lo(t.beats, g + 1e-3)) % 4 : n % 4, k = Math.min(t.curves.energy.length - 1, Math.max(0, Math.floor(e * t.curves.hz))), A = Math.min(t.curves.onset_density.length - 1, Math.max(0, Math.floor(e * t.curves.onset_density_hz))), m = lo(t.sections, e);
    return {
      t: e,
      beat: Math.max(0, n),
      beatPhase: n < 0 ? 0 : Math.min(1, (e - r) / o),
      bpm: f,
      downbeat: v,
      barBeat: y,
      energy: t.curves.energy[k] ?? 0,
      brightness: t.curves.brightness[k] ?? 0,
      density: t.curves.onset_density[A] ?? 0,
      danceability: ((_b2 = t.curves.danceability) == null ? void 0 : _b2[Math.min((((_a2 = t.curves.danceability) == null ? void 0 : _a2.length) ?? 1) - 1, Math.max(0, Math.floor((e - 4) * (t.curves.danceability_hz ?? 0.5))))]) ?? t.danceability,
      loudnessDb: t.curves.loudness_db[k] ?? -60,
      section: m + 1,
      sectionTime: e - (t.sections[m] ?? 0),
      analysis: t
    };
  }
  function Mh(t, e) {
    var _a2, _b2;
    const n = t.trim();
    let r;
    try {
      r = new URL(n);
    } catch {
      return {
        kind: "page",
        url: n,
        title: e || n
      };
    }
    const s = r.hostname.replace(/^www\.|^m\./, ""), o = e || "";
    if (s === "youtube.com" || s === "youtu.be" || s === "music.youtube.com" || s === "youtube-nocookie.com") {
      const l = r.searchParams.get("list"), u = s === "youtu.be" ? r.pathname.slice(1) : r.searchParams.get("v") ?? ((_a2 = r.pathname.match(/\/(?:embed|shorts|live)\/([\w-]{6,})/)) == null ? void 0 : _a2[1]) ?? null, f = Number(((_b2 = r.searchParams.get("t")) == null ? void 0 : _b2.replace(/s$/, "")) ?? r.searchParams.get("start") ?? 0) || void 0;
      if (l && !u) return {
        kind: "youtube-list",
        listId: l,
        title: o || "YouTube playlist"
      };
      if (u) return {
        kind: "youtube",
        videoId: u,
        title: o || "YouTube video",
        start: f
      };
      if (l) return {
        kind: "youtube-list",
        listId: l,
        title: o || "YouTube playlist"
      };
    }
    if (s.endsWith("bandcamp.com")) {
      const l = r.pathname.startsWith("/EmbeddedPlayer") ? n : "";
      return {
        kind: "bandcamp",
        embed: l,
        page: l ? "" : n,
        title: o || "Bandcamp"
      };
    }
    return /\.(mp3|m4a|aac|ogg|oga|opus|wav|flac)$/i.test(r.pathname) ? {
      kind: "audio",
      url: n,
      title: o || decodeURIComponent(r.pathname.split("/").pop() ?? n)
    } : {
      kind: "page",
      url: n,
      title: o || s
    };
  }
  class $c {
    constructor() {
      this.fns = /* @__PURE__ */ new Set();
    }
    on(e) {
      return this.fns.add(e), () => this.fns.delete(e);
    }
    emit(e) {
      for (const n of this.fns) n(e);
    }
  }
  class xk extends $c {
    constructor() {
      super(), this.kind = "audio", this.controllable = true, this.el = new Audio(), this.el.preload = "auto", this.el.addEventListener("playing", () => this.emit({
        type: "playing"
      })), this.el.addEventListener("pause", () => {
        this.el.ended || this.emit({
          type: "paused"
        });
      }), this.el.addEventListener("ended", () => this.emit({
        type: "ended"
      })), this.el.addEventListener("waiting", () => this.emit({
        type: "waiting"
      })), this.el.addEventListener("stalled", () => this.emit({
        type: "waiting"
      })), this.el.addEventListener("error", () => {
        var _a2, _b2;
        const e = ((_a2 = this.el.error) == null ? void 0 : _a2.code) ?? 0;
        this.emit({
          type: "error",
          message: `audio error ${e}${((_b2 = this.el.error) == null ? void 0 : _b2.message) ? `: ${this.el.error.message}` : ""}`,
          fatal: e === 3 || e === 4
        });
      });
    }
    async load(e, n = 0) {
      const r = e.kind === "track" ? e.track.audio : e.kind === "audio" ? e.url : "";
      if (!r) throw new Error(`An audio source cannot play ${e.kind}`);
      if (this.el.src !== r && (this.el.src = r), n > 0) {
        const s = () => {
          try {
            this.el.currentTime = n;
          } catch {
          }
        };
        this.el.readyState >= 1 ? s() : this.el.addEventListener("loadedmetadata", s, {
          once: true
        });
      }
    }
    play() {
      this.el.play().catch((e) => {
        this.emit(e.name === "NotAllowedError" ? {
          type: "paused"
        } : {
          type: "error",
          message: e.message,
          fatal: false
        });
      });
    }
    pause() {
      this.el.pause();
    }
    position() {
      return this.el.currentTime || 0;
    }
    duration() {
      return Number.isFinite(this.el.duration) ? this.el.duration : 0;
    }
    setVolume(e) {
      this.el.volume = Math.max(0, Math.min(1, e));
    }
    destroy() {
      this.el.pause(), this.el.removeAttribute("src"), this.el.load();
    }
  }
  let ni = null;
  function Tk() {
    var _a2;
    return ((_a2 = window.YT) == null ? void 0 : _a2.Player) ? Promise.resolve() : ni || (ni = new Promise((t, e) => {
      const n = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        n == null ? void 0 : n(), t();
      };
      const r = document.createElement("script");
      r.src = "https://www.youtube.com/iframe_api", r.onerror = () => {
        ni = null, e(new Error("YouTube did not load: offline, or blocked"));
      }, document.head.appendChild(r);
    }), ni);
  }
  class Ek extends $c {
    constructor(e) {
      super(), this.host = e, this.kind = "youtube", this.controllable = true, this.player = null, this.ready = null, this.volume = 100, this.inList = false, this.title = "";
    }
    make() {
      return this.ready ? this.ready : (this.ready = Tk().then(() => new Promise((e) => {
        const n = document.createElement("div");
        this.host.replaceChildren(n), this.player = new window.YT.Player(n, {
          width: "100%",
          height: "100%",
          playerVars: {
            playsinline: 1,
            rel: 0,
            modestbranding: 1
          },
          events: {
            onReady: () => {
              var _a2;
              (_a2 = this.player) == null ? void 0 : _a2.setVolume(this.volume), e();
            },
            onStateChange: (r) => {
              var _a2, _b2, _c2;
              if (r.data === 1) this.title = ((_b2 = (_a2 = this.player) == null ? void 0 : _a2.getVideoData) == null ? void 0 : _b2.call(_a2).title) ?? this.title, this.emit({
                type: "playing"
              });
              else if (r.data === 2) this.emit({
                type: "paused"
              });
              else if (r.data === 3) this.emit({
                type: "waiting"
              });
              else if (r.data === 0) {
                const s = (_c2 = this.player) == null ? void 0 : _c2.getPlaylist();
                (!this.inList || !s || this.player.getPlaylistIndex() >= s.length - 1) && this.emit({
                  type: "ended"
                });
              }
            },
            onError: (r) => {
              const s = r.data === 100 ? "the video is gone" : r.data === 101 || r.data === 150 ? "its owner does not allow it to play here" : `YouTube error ${r.data}`;
              this.inList && this.nextWithin() || this.emit({
                type: "error",
                message: s,
                fatal: true
              });
            }
          }
        });
      })), this.ready);
    }
    async load(e, n = 0) {
      if (await this.make(), e.kind === "youtube") this.inList = false, this.player.loadVideoById({
        videoId: e.videoId,
        startSeconds: n || e.start || 0
      });
      else if (e.kind === "youtube-list") this.inList = true, this.player.loadPlaylist({
        list: e.listId,
        listType: "playlist"
      });
      else throw new Error(`YouTube cannot play ${e.kind}`);
    }
    play() {
      var _a2;
      (_a2 = this.player) == null ? void 0 : _a2.playVideo();
    }
    pause() {
      var _a2;
      (_a2 = this.player) == null ? void 0 : _a2.pauseVideo();
    }
    position() {
      var _a2, _b2;
      return ((_b2 = (_a2 = this.player) == null ? void 0 : _a2.getCurrentTime) == null ? void 0 : _b2.call(_a2)) ?? 0;
    }
    duration() {
      var _a2, _b2;
      return ((_b2 = (_a2 = this.player) == null ? void 0 : _a2.getDuration) == null ? void 0 : _b2.call(_a2)) ?? 0;
    }
    setVolume(e) {
      var _a2;
      this.volume = Math.round(Math.max(0, Math.min(1, e)) * 100), (_a2 = this.player) == null ? void 0 : _a2.setVolume(this.volume);
    }
    nextWithin() {
      var _a2;
      const e = (_a2 = this.player) == null ? void 0 : _a2.getPlaylist();
      return !this.player || !e || this.player.getPlaylistIndex() >= e.length - 1 ? false : (this.player.nextVideo(), true);
    }
    destroy() {
      var _a2;
      (_a2 = this.player) == null ? void 0 : _a2.destroy(), this.player = null, this.ready = null, this.host.replaceChildren();
    }
  }
  class Ak extends $c {
    constructor(e) {
      super(), this.host = e, this.kind = "bandcamp", this.controllable = false;
    }
    async load(e) {
      if (e.kind !== "bandcamp") throw new Error(`Bandcamp cannot play ${e.kind}`);
      if (!e.embed) {
        this.host.replaceChildren(), window.open(e.page, "_blank", "noopener");
        return;
      }
      const n = document.createElement("iframe");
      n.src = e.embed, n.style.cssText = "border:0;width:100%;height:120px", n.allow = "autoplay", this.host.replaceChildren(n);
    }
    play() {
    }
    pause() {
    }
    position() {
      return 0;
    }
    duration() {
      return 0;
    }
    setVolume() {
    }
    destroy() {
      this.host.replaceChildren();
    }
  }
  const gd = 15, Mk = 0.15;
  function yd(t) {
    return t.kind === "track" ? `${t.track.title} \xB7 ${t.track.artist}` : t.title;
  }
  function Pk(t, e) {
    const n = [];
    for (const r of t) if ("album" in r) {
      const s = e.find((o) => o.id === r.album);
      if (s) for (const o of s.tracks) n.push({
        kind: "track",
        track: o,
        album: s
      });
    } else n.push(Mh(r.url, r.title));
    return n;
  }
  class Ck {
    constructor(e = null) {
      this.host = e, this.items = [], this.index = -1, this.state = "stopped", this.automatic = true, this.shuffle = false, this.volume = 0.8, this.note = "", this.sources = {}, this.source = null, this.offSource = null, this.failures = 0, this.retries = 0, this.lastPos = -1, this.stillFor = 0, this.watchdog = null, this.holds = /* @__PURE__ */ new Map(), this.holdId = 0, this.resumeAfterHold = false, this.listeners = /* @__PURE__ */ new Set(), this.history = [], this.analysis = null, this.analyses = /* @__PURE__ */ new Map(), this.wentOffline = () => {
        (this.state === "playing" || this.state === "waiting" || this.state === "loading") && (this.note = "Offline: the music carries on when the network is back", this.setState("offline"));
      }, this.cameOnline = () => {
        var _a2;
        this.state === "offline" && this.index >= 0 && (this.note = "Back online", this.playAt(this.index, false, ((_a2 = this.source) == null ? void 0 : _a2.position()) ?? 0));
      }, typeof window < "u" && (window.addEventListener("offline", this.wentOffline), window.addEventListener("online", this.cameOnline)), this.watchdog = setInterval(() => this.watch(), 1e3);
    }
    setHost(e) {
      this.host = e;
    }
    setItems(e) {
      this.items = e.map((n) => ({
        item: n,
        on: true
      })), this.index = -1, this.changed();
    }
    add(e, n = false) {
      this.items.push({
        item: e,
        on: true
      }), n ? this.playAt(this.items.length - 1) : this.changed();
    }
    addUrl(e, n = true) {
      this.add(Mh(e), n);
    }
    remove(e) {
      e === this.index && this.stop(), this.items.splice(e, 1), this.index > e && this.index--, this.changed();
    }
    setOn(e, n) {
      const r = this.items[e];
      r && (r.on = n), this.changed();
    }
    setAutomatic(e) {
      this.automatic = e, this.note = e ? "Automatic: on to the next piece by itself" : "Manual: stops at the end of each piece", this.changed();
    }
    setShuffle(e) {
      this.shuffle = e, this.changed();
    }
    setVolume(e) {
      this.volume = Math.max(0, Math.min(1, e)), this.applyVolume(), this.changed();
    }
    play() {
      if (this.holds.size) {
        this.resumeAfterHold = true, this.changed();
        return;
      }
      if (this.index < 0 || !this.source) {
        this.next();
        return;
      }
      this.state === "failed" && (this.failures = 0), this.source.play();
    }
    pause() {
      var _a2;
      this.resumeAfterHold = false, (_a2 = this.source) == null ? void 0 : _a2.pause(), this.source && !this.source.controllable && this.setState("paused");
    }
    toggle() {
      this.state === "playing" || this.state === "loading" || this.state === "waiting" ? this.pause() : this.play();
    }
    stop() {
      var _a2;
      (_a2 = this.source) == null ? void 0 : _a2.pause(), this.setState("stopped");
    }
    async next() {
      var _a2, _b2;
      if ((_b2 = (_a2 = this.source) == null ? void 0 : _a2.nextWithin) == null ? void 0 : _b2.call(_a2)) return;
      const e = this.pick(1);
      if (e < 0) {
        this.note = "Nothing to play: check some pieces", this.setState("stopped");
        return;
      }
      await this.playAt(e);
    }
    async prev() {
      if (this.source && this.source.position() > 4) {
        await this.playAt(this.index);
        return;
      }
      const e = this.history.pop();
      if (e !== void 0 && e !== this.index) {
        await this.playAt(e, false);
        return;
      }
      const n = this.pick(-1);
      n >= 0 && await this.playAt(n, false);
    }
    pick(e) {
      const n = this.items.map((s, o) => s.on ? o : -1).filter((s) => s >= 0);
      if (!n.length) return -1;
      if (this.shuffle && e > 0) {
        const s = n.filter((l) => l !== this.index), o = s.length ? s : n;
        return o[Math.floor(Math.random() * o.length)];
      }
      const r = this.items.length;
      for (let s = 1; s <= r; s++) {
        const o = ((this.index + e * s) % r + r) % r;
        if (this.items[o].on) return o;
      }
      return -1;
    }
    async playAt(e, n = true, r = 0) {
      var _a2, _b2;
      const s = this.items[e];
      if (!s) return;
      n && this.index >= 0 && this.index !== e && this.history.push(this.index), this.history.length > 100 && this.history.shift(), this.index = e, this.retries = 0, this.stillFor = 0, this.lastPos = -1;
      const o = s.item;
      if (this.analysis = null, o.kind === "track" && o.track.analysis && this.fetchAnalysis(o.track.analysis, e), o.kind === "page") {
        window.open(o.url, "_blank", "noopener"), this.note = `${o.title} opened in a tab of its own: it does not play inside another page`, this.setState("paused");
        return;
      }
      const l = this.sourceFor(o);
      l !== this.source && ((_a2 = this.source) == null ? void 0 : _a2.pause(), (_b2 = this.offSource) == null ? void 0 : _b2.call(this), this.source = l, this.offSource = l.on((u) => this.heard(u))), this.setState("loading");
      try {
        if (await l.load(o, r), this.applyVolume(), !l.controllable) {
          this.note = "Press play in the player below. The Jukebox cannot start or stop it, so it waits for you to choose the next piece.", this.setState("paused");
          return;
        }
        if (this.holds.size) {
          this.resumeAfterHold = true, l.pause(), this.setState("paused");
          return;
        }
        l.play();
      } catch (u) {
        this.heard({
          type: "error",
          message: u.message,
          fatal: !!navigator.onLine
        });
      }
    }
    fetchAnalysis(e, n) {
      let r = this.analyses.get(e);
      return r || (r = fetch(e).then((s) => s.ok ? s.json() : null).catch(() => null), this.analyses.set(e, r)), r.then((s) => (this.index === n && (this.analysis = s, this.changed()), s));
    }
    music() {
      var _a2;
      return !this.analysis || this.state !== "playing" ? null : Sk(this.analysis, ((_a2 = this.source) == null ? void 0 : _a2.position()) ?? 0);
    }
    sourceFor(e) {
      const n = e.kind === "track" || e.kind === "audio" ? "audio" : e.kind === "bandcamp" ? "bandcamp" : "youtube";
      let r = this.sources[n];
      if (!r) {
        const s = this.host ?? document.createElement("div");
        r = n === "audio" ? new xk() : n === "bandcamp" ? new Ak(s) : new Ek(s), this.sources[n] = r;
      }
      return r;
    }
    heard(e) {
      var _a2;
      switch (e.type) {
        case "playing": {
          this.failures = 0, this.retries = 0, /^(Offline|Back online)|trying again/.test(this.note) && (this.note = "");
          const n = (_a2 = this.items[this.index]) == null ? void 0 : _a2.item, r = this.source;
          n && (n.kind === "youtube" || n.kind === "youtube-list") && r.title && /^YouTube (video|playlist)$/.test(n.title) && (n.title = r.title), this.setState("playing");
          break;
        }
        case "paused":
          this.state !== "stopped" && this.setState("paused");
          break;
        case "waiting":
          this.setState(navigator.onLine ? "waiting" : "offline");
          break;
        case "ended":
          this.automatic && !this.holds.size ? this.next() : this.setState("stopped");
          break;
        case "error":
          this.recover(e.message, e.fatal);
          break;
      }
    }
    async recover(e, n) {
      var _a2;
      if (!navigator.onLine) {
        this.note = "Offline: the music carries on when the network is back", this.setState("offline");
        return;
      }
      const r = this.items[this.index] ? yd(this.items[this.index].item) : "the piece";
      if (!n && this.retries < 3) {
        this.retries++;
        const o = 1e3 * 2 ** this.retries;
        this.note = `${r}: ${e}; trying again in ${o / 1e3} s`, this.setState("waiting");
        const l = ((_a2 = this.source) == null ? void 0 : _a2.position()) ?? 0, u = this.index;
        setTimeout(() => {
          this.index === u && this.state === "waiting" && this.playAt(u, false, l);
        }, o);
        return;
      }
      this.failures++;
      const s = this.items.filter((o) => o.on).length;
      if (this.failures >= Math.max(1, s)) {
        this.note = `Stopped: none of the pieces would play (last: ${r}, ${e})`, this.setState("failed");
        return;
      }
      this.note = `Skipped ${r}: ${e}`, this.automatic ? await this.next() : this.setState("stopped");
    }
    watch() {
      var _a2;
      if (this.state !== "playing" && this.state !== "waiting") {
        this.stillFor = 0;
        return;
      }
      const e = ((_a2 = this.source) == null ? void 0 : _a2.position()) ?? 0;
      Math.abs(e - this.lastPos) < 0.05 ? this.stillFor++ : this.stillFor = 0, this.lastPos = e, this.stillFor >= gd && (this.stillFor = 0, this.recover(`stuck for ${gd} s`, this.retries >= 2)), this.changed();
    }
    interrupt(e = "pause") {
      var _a2;
      const n = ++this.holdId, r = this.state === "playing" || this.state === "loading" || this.state === "waiting";
      return this.holds.size || (this.resumeAfterHold = r), this.holds.set(n, e), e === "pause" && ((_a2 = this.source) == null ? void 0 : _a2.pause()), this.applyVolume(), this.changed(), () => {
        var _a3;
        this.holds.delete(n) && (this.applyVolume(), !this.holds.size && this.resumeAfterHold && ((_a3 = this.source) == null ? void 0 : _a3.play()), this.changed());
      };
    }
    applyVolume() {
      var _a2;
      const e = [
        ...this.holds.values()
      ].includes("duck");
      (_a2 = this.source) == null ? void 0 : _a2.setVolume(e ? this.volume * Mk : this.volume);
    }
    setState(e) {
      this.state = e, this.changed();
    }
    get view() {
      var _a2, _b2, _c2, _d2;
      const e = [
        ...this.holds.values()
      ];
      return {
        state: this.state,
        automatic: this.automatic,
        shuffle: this.shuffle,
        index: this.index,
        items: this.items.map((n) => ({
          item: n.item,
          on: n.on,
          label: yd(n.item)
        })),
        current: ((_a2 = this.items[this.index]) == null ? void 0 : _a2.item) ?? null,
        position: ((_b2 = this.source) == null ? void 0 : _b2.position()) ?? 0,
        duration: ((_c2 = this.source) == null ? void 0 : _c2.duration()) || (((_d2 = this.items[this.index]) == null ? void 0 : _d2.item.kind) === "track" ? this.items[this.index].item.track.seconds ?? 0 : 0),
        volume: this.volume,
        note: this.note,
        interrupted: e.includes("pause") ? "pause" : e.length ? "duck" : null,
        manual: !!this.source && !this.source.controllable
      };
    }
    subscribe(e) {
      return this.listeners.add(e), e(this.view), () => this.listeners.delete(e);
    }
    changed() {
      const e = this.view;
      for (const n of this.listeners) n(e);
    }
    destroy() {
      this.watchdog && clearInterval(this.watchdog), window.removeEventListener("offline", this.wentOffline), window.removeEventListener("online", this.cameOnline);
      for (const e of Object.values(this.sources)) e == null ? void 0 : e.destroy();
      this.listeners.clear();
    }
  }
  let co = null;
  function Rk(t) {
    return co || (co = new Ck(), co.setItems(t())), co;
  }
  const Lk = [
    {
      id: "jerry-martin/be-tonal",
      title: "Be Tonal",
      artist: "Jerry Martin",
      year: 2024,
      genre: "jazz fusion",
      cover: "https://raw.githubusercontent.com/SimHacker/MicropolisCore/main/content/music/jerry-martin/be-tonal/cover.jpg",
      about: `Jerry Martin was the audio director and lead composer at Maxis from 1996 to 2004: the music of The
Sims and its expansions, SimCity 3000, SimCity 4, SimCopter, SimTunes and SimPark. Before that he
wrote jazz for television commercials, and after it founded Jerry Martin Music. Be Tonal is his own
album of 2024: ten jazz pieces made with Marc Russo and Rock Hendricks on saxophone, Eddie Ramirez
on trumpet, John R. Burr on piano, Abou Diarrassouba on drums, Richard Harrington on sarod and
Richard De Graffenreid on percussion, with Jerry on guitar, bass and virtual instruments.`,
      permission: `Jerry Martin gave permission by email on 25 December 2026 to use anything from Be Tonal; it was a
personal project of his. No license is named yet. The Jukebox credits him and every musician, and
links to where the album is sold.`,
      links: [
        {
          title: "Buy Be Tonal from Jerry Martin (MP3, FLAC, WAV)",
          url: "https://boombamboom.com/be-tonal-get/"
        },
        {
          title: "Jerry Martin Music",
          url: "https://jerrymartinmusic.com/"
        },
        {
          title: "BoomBamBoom",
          url: "https://boombamboom.com/"
        },
        {
          title: "Jerry Martin on Wikipedia",
          url: "https://en.wikipedia.org/wiki/Jerry_Martin_(composer)"
        },
        {
          title: "Jerry Martin on MusicBrainz",
          url: "https://musicbrainz.org/artist/a5f1a171-993c-4f51-b860-062f920806fd"
        }
      ],
      tracks: [
        {
          id: "jerry-martin/be-tonal/01-spider-bite",
          title: "Spider Bite",
          artist: "Jerry Martin",
          album: "Be Tonal",
          track: 1,
          year: 2024,
          seconds: 360.5,
          audio: "https://hyperties.org/packs/music/jerry-martin/be-tonal/01-spider-bite.mp3",
          musicians: [
            {
              name: "Marc Russo",
              plays: "sax"
            },
            {
              name: "Jerry Martin",
              plays: "virtual instruments"
            }
          ],
          note: null,
          links: [
            {
              title: "Buy Be Tonal from Jerry Martin (MP3, FLAC, WAV)",
              url: "https://boombamboom.com/be-tonal-get/"
            },
            {
              title: "Jerry Martin Music",
              url: "https://jerrymartinmusic.com/"
            },
            {
              title: "BoomBamBoom, Jerry's music outlet",
              url: "https://boombamboom.com/"
            },
            {
              title: "The album's credits (PDF)",
              url: "https://boombamboom.com/wp-content/uploads/2024/04/Be-Tonal-Credits.pdf"
            }
          ],
          analysis: "https://raw.githubusercontent.com/SimHacker/MicropolisCore/main/content/music/jerry-martin/be-tonal/analysis/01-spider-bite.json"
        },
        {
          id: "jerry-martin/be-tonal/02-open-doors",
          title: "Open Doors",
          artist: "Jerry Martin",
          album: "Be Tonal",
          track: 2,
          year: 2024,
          seconds: 265.8,
          audio: "https://hyperties.org/packs/music/jerry-martin/be-tonal/02-open-doors.mp3",
          musicians: [
            {
              name: "Eddie Ramirez",
              plays: "trumpet"
            },
            {
              name: "Rock Hendricks",
              plays: "sax"
            },
            {
              name: "John R. Burr",
              plays: "piano"
            },
            {
              name: "Abou Diarrassouba",
              plays: "drums"
            },
            {
              name: "Jerry Martin",
              plays: "virtual acoustic bass"
            }
          ],
          note: null,
          links: [
            {
              title: "Buy Be Tonal from Jerry Martin (MP3, FLAC, WAV)",
              url: "https://boombamboom.com/be-tonal-get/"
            },
            {
              title: "Jerry Martin Music",
              url: "https://jerrymartinmusic.com/"
            },
            {
              title: "BoomBamBoom, Jerry's music outlet",
              url: "https://boombamboom.com/"
            },
            {
              title: "The album's credits (PDF)",
              url: "https://boombamboom.com/wp-content/uploads/2024/04/Be-Tonal-Credits.pdf"
            }
          ],
          analysis: "https://raw.githubusercontent.com/SimHacker/MicropolisCore/main/content/music/jerry-martin/be-tonal/analysis/02-open-doors.json"
        },
        {
          id: "jerry-martin/be-tonal/03-noise-of-art",
          title: "Noise Of Art",
          artist: "Jerry Martin",
          album: "Be Tonal",
          track: 3,
          year: 2024,
          seconds: 288.2,
          audio: "https://hyperties.org/packs/music/jerry-martin/be-tonal/03-noise-of-art.mp3",
          musicians: [
            {
              name: "Eddie Ramirez",
              plays: "trumpet"
            },
            {
              name: "Jerry Martin",
              plays: "virtual instruments"
            }
          ],
          note: null,
          links: [
            {
              title: "Buy Be Tonal from Jerry Martin (MP3, FLAC, WAV)",
              url: "https://boombamboom.com/be-tonal-get/"
            },
            {
              title: "Jerry Martin Music",
              url: "https://jerrymartinmusic.com/"
            },
            {
              title: "BoomBamBoom, Jerry's music outlet",
              url: "https://boombamboom.com/"
            },
            {
              title: "The album's credits (PDF)",
              url: "https://boombamboom.com/wp-content/uploads/2024/04/Be-Tonal-Credits.pdf"
            }
          ],
          analysis: "https://raw.githubusercontent.com/SimHacker/MicropolisCore/main/content/music/jerry-martin/be-tonal/analysis/03-noise-of-art.json"
        },
        {
          id: "jerry-martin/be-tonal/04-too-funky",
          title: "Too Funky",
          artist: "Jerry Martin",
          album: "Be Tonal",
          track: 4,
          year: 2024,
          seconds: 293.1,
          audio: "https://hyperties.org/packs/music/jerry-martin/be-tonal/04-too-funky.mp3",
          musicians: [
            {
              name: "Marc Russo",
              plays: "sax"
            },
            {
              name: "Jerry Martin",
              plays: "electric guitar, virtual instruments"
            }
          ],
          note: null,
          links: [
            {
              title: "Buy Be Tonal from Jerry Martin (MP3, FLAC, WAV)",
              url: "https://boombamboom.com/be-tonal-get/"
            },
            {
              title: "Jerry Martin Music",
              url: "https://jerrymartinmusic.com/"
            },
            {
              title: "BoomBamBoom, Jerry's music outlet",
              url: "https://boombamboom.com/"
            },
            {
              title: "The album's credits (PDF)",
              url: "https://boombamboom.com/wp-content/uploads/2024/04/Be-Tonal-Credits.pdf"
            }
          ],
          analysis: "https://raw.githubusercontent.com/SimHacker/MicropolisCore/main/content/music/jerry-martin/be-tonal/analysis/04-too-funky.json"
        },
        {
          id: "jerry-martin/be-tonal/05-it-was-such-a-beautiful-life",
          title: "It Was Such A Beautiful Life",
          artist: "Jerry Martin",
          album: "Be Tonal",
          track: 5,
          year: 2024,
          seconds: 304.4,
          audio: "https://hyperties.org/packs/music/jerry-martin/be-tonal/05-it-was-such-a-beautiful-life.mp3",
          musicians: [
            {
              name: "Eddie Ramirez",
              plays: "trumpet"
            },
            {
              name: "Jerry Martin",
              plays: "virtual instruments"
            }
          ],
          note: null,
          links: [
            {
              title: "Buy Be Tonal from Jerry Martin (MP3, FLAC, WAV)",
              url: "https://boombamboom.com/be-tonal-get/"
            },
            {
              title: "Jerry Martin Music",
              url: "https://jerrymartinmusic.com/"
            },
            {
              title: "BoomBamBoom, Jerry's music outlet",
              url: "https://boombamboom.com/"
            },
            {
              title: "The album's credits (PDF)",
              url: "https://boombamboom.com/wp-content/uploads/2024/04/Be-Tonal-Credits.pdf"
            }
          ],
          analysis: "https://raw.githubusercontent.com/SimHacker/MicropolisCore/main/content/music/jerry-martin/be-tonal/analysis/05-it-was-such-a-beautiful-life.json"
        },
        {
          id: "jerry-martin/be-tonal/06-chill-resolve",
          title: "Chill Resolve",
          artist: "Jerry Martin",
          album: "Be Tonal",
          track: 6,
          year: 2024,
          seconds: 414.8,
          audio: "https://hyperties.org/packs/music/jerry-martin/be-tonal/06-chill-resolve.mp3",
          musicians: [
            {
              name: "Marc Russo",
              plays: "sax"
            },
            {
              name: "Jerry Martin",
              plays: "virtual instruments"
            }
          ],
          note: "The first piece Jerry offered for Micropolis, before opening the whole album to it.",
          links: [
            {
              title: "Buy Be Tonal from Jerry Martin (MP3, FLAC, WAV)",
              url: "https://boombamboom.com/be-tonal-get/"
            },
            {
              title: "Jerry Martin Music",
              url: "https://jerrymartinmusic.com/"
            },
            {
              title: "BoomBamBoom, Jerry's music outlet",
              url: "https://boombamboom.com/"
            },
            {
              title: "The album's credits (PDF)",
              url: "https://boombamboom.com/wp-content/uploads/2024/04/Be-Tonal-Credits.pdf"
            }
          ],
          analysis: "https://raw.githubusercontent.com/SimHacker/MicropolisCore/main/content/music/jerry-martin/be-tonal/analysis/06-chill-resolve.json"
        },
        {
          id: "jerry-martin/be-tonal/07-the-couple",
          title: "The Couple",
          artist: "Jerry Martin",
          album: "Be Tonal",
          track: 7,
          year: 2024,
          seconds: 308,
          audio: "https://hyperties.org/packs/music/jerry-martin/be-tonal/07-the-couple.mp3",
          musicians: [
            {
              name: "Eddie Ramirez",
              plays: "trumpet"
            },
            {
              name: "Marc Russo",
              plays: "sax"
            },
            {
              name: "John R. Burr",
              plays: "piano"
            },
            {
              name: "Abou Diarrassouba",
              plays: "drums"
            },
            {
              name: "Jerry Martin",
              plays: "virtual acoustic bass"
            }
          ],
          note: "Shares its name with VitaMoo's two-Sim scene, The Couple.",
          links: [
            {
              title: "Buy Be Tonal from Jerry Martin (MP3, FLAC, WAV)",
              url: "https://boombamboom.com/be-tonal-get/"
            },
            {
              title: "Jerry Martin Music",
              url: "https://jerrymartinmusic.com/"
            },
            {
              title: "BoomBamBoom, Jerry's music outlet",
              url: "https://boombamboom.com/"
            },
            {
              title: "The album's credits (PDF)",
              url: "https://boombamboom.com/wp-content/uploads/2024/04/Be-Tonal-Credits.pdf"
            }
          ],
          analysis: "https://raw.githubusercontent.com/SimHacker/MicropolisCore/main/content/music/jerry-martin/be-tonal/analysis/07-the-couple.json"
        },
        {
          id: "jerry-martin/be-tonal/08-space-walk",
          title: "Space Walk",
          artist: "Jerry Martin",
          album: "Be Tonal",
          track: 8,
          year: 2024,
          seconds: 363.1,
          audio: "https://hyperties.org/packs/music/jerry-martin/be-tonal/08-space-walk.mp3",
          musicians: [
            {
              name: "Eddie Ramirez",
              plays: "trumpet"
            },
            {
              name: "Marc Russo",
              plays: "sax"
            },
            {
              name: "John R. Burr",
              plays: "piano"
            },
            {
              name: "Abou Diarrassouba",
              plays: "drums"
            },
            {
              name: "Jerry Martin",
              plays: "virtual acoustic bass"
            }
          ],
          note: "Ready-made for the moonwalk.",
          links: [
            {
              title: "Buy Be Tonal from Jerry Martin (MP3, FLAC, WAV)",
              url: "https://boombamboom.com/be-tonal-get/"
            },
            {
              title: "Jerry Martin Music",
              url: "https://jerrymartinmusic.com/"
            },
            {
              title: "BoomBamBoom, Jerry's music outlet",
              url: "https://boombamboom.com/"
            },
            {
              title: "The album's credits (PDF)",
              url: "https://boombamboom.com/wp-content/uploads/2024/04/Be-Tonal-Credits.pdf"
            }
          ],
          analysis: "https://raw.githubusercontent.com/SimHacker/MicropolisCore/main/content/music/jerry-martin/be-tonal/analysis/08-space-walk.json"
        },
        {
          id: "jerry-martin/be-tonal/09-unexplored-forest",
          title: "Unexplored Forest",
          artist: "Jerry Martin",
          album: "Be Tonal",
          track: 9,
          year: 2024,
          seconds: 332.4,
          audio: "https://hyperties.org/packs/music/jerry-martin/be-tonal/09-unexplored-forest.mp3",
          musicians: [
            {
              name: "Eddie Ramirez",
              plays: "trumpet"
            },
            {
              name: "Richard Harrington",
              plays: "sarod"
            },
            {
              name: "Jerry Martin",
              plays: "virtual instruments"
            }
          ],
          note: null,
          links: [
            {
              title: "Buy Be Tonal from Jerry Martin (MP3, FLAC, WAV)",
              url: "https://boombamboom.com/be-tonal-get/"
            },
            {
              title: "Jerry Martin Music",
              url: "https://jerrymartinmusic.com/"
            },
            {
              title: "BoomBamBoom, Jerry's music outlet",
              url: "https://boombamboom.com/"
            },
            {
              title: "The album's credits (PDF)",
              url: "https://boombamboom.com/wp-content/uploads/2024/04/Be-Tonal-Credits.pdf"
            }
          ],
          analysis: "https://raw.githubusercontent.com/SimHacker/MicropolisCore/main/content/music/jerry-martin/be-tonal/analysis/09-unexplored-forest.json"
        },
        {
          id: "jerry-martin/be-tonal/10-be-tonal",
          title: "Be Tonal",
          artist: "Jerry Martin",
          album: "Be Tonal",
          track: 10,
          year: 2024,
          seconds: 401.2,
          audio: "https://hyperties.org/packs/music/jerry-martin/be-tonal/10-be-tonal.mp3",
          musicians: [
            {
              name: "Eddie Ramirez",
              plays: "trumpet"
            },
            {
              name: "Marc Russo",
              plays: "sax"
            },
            {
              name: "Abou Diarrassouba",
              plays: "drums"
            },
            {
              name: "Richard De Graffenreid",
              plays: "percussion"
            },
            {
              name: "Jerry Martin",
              plays: "electric guitar, virtual instruments"
            }
          ],
          note: null,
          links: [
            {
              title: "Buy Be Tonal from Jerry Martin (MP3, FLAC, WAV)",
              url: "https://boombamboom.com/be-tonal-get/"
            },
            {
              title: "Jerry Martin Music",
              url: "https://jerrymartinmusic.com/"
            },
            {
              title: "BoomBamBoom, Jerry's music outlet",
              url: "https://boombamboom.com/"
            },
            {
              title: "The album's credits (PDF)",
              url: "https://boombamboom.com/wp-content/uploads/2024/04/Be-Tonal-Credits.pdf"
            }
          ],
          analysis: "https://raw.githubusercontent.com/SimHacker/MicropolisCore/main/content/music/jerry-martin/be-tonal/analysis/10-be-tonal.json"
        }
      ]
    }
  ], Ik = [
    {
      album: "jerry-martin/be-tonal"
    }
  ];
  var Ok = ne('<img class="cover svelte-197vs7s"/>'), Fk = ne('<div class="by svelte-197vs7s"> <i> </i> </div>'), Nk = ne('<p class="note svelte-197vs7s"> </p>'), Dk = ne("<span><b> </b> </span>"), Bk = ne('<p class="tnote svelte-197vs7s"> </p>'), Uk = ne('<a target="_blank" rel="noopener" class="svelte-197vs7s"> </a>'), $k = ne('<div class="credits"><div class="musicians svelte-197vs7s"></div> <!> <div class="links svelte-197vs7s"></div> <details class="svelte-197vs7s"><summary> </summary> <p class="svelte-197vs7s"> </p> <p class="perm svelte-197vs7s"> </p></details></div>'), Wk = ne('<button type="button" class="x svelte-197vs7s" title="Take it off the list">\xD7</button>'), zk = ne('<li><input type="checkbox" class="svelte-197vs7s"/> <button type="button" class="pick svelte-197vs7s"> </button> <!></li>'), Hk = ne(`<div class="now svelte-197vs7s"><!> <div class="what svelte-197vs7s"><div class="title svelte-197vs7s"> </div> <!> <div class="state svelte-197vs7s"><span class="clock svelte-197vs7s"> </span> </div></div></div> <div class="controls svelte-197vs7s"><button type="button" title="Back: the start of this piece, or the one before" class="svelte-197vs7s">\u23EE</button> <button type="button" class="big svelte-197vs7s"> </button> <button type="button" title="Next piece" class="svelte-197vs7s">\u23ED</button> <button type="button"> </button> <button type="button">\u{1F500}</button> <input type="range" min="0" max="1" step="0.01" aria-label="Volume" title="Volume" class="svelte-197vs7s"/></div> <!> <!> <ol class="list svelte-197vs7s"></ol> <form class="add svelte-197vs7s"><input type="url" placeholder="A YouTube video or playlist, a Bandcamp embed, an MP3\u2026" aria-label="Add music by its address" class="svelte-197vs7s"/> <button type="submit">Add</button></form> <p class="tribute svelte-197vs7s">The Infinite Jukebox is named for Paul Lamere's <a href="https://musicmachinery.com/2012/11/12/the-infinite-jukebox/" target="_blank" rel="noopener" class="svelte-197vs7s">Infinite Jukebox</a> (2012), built on The Echo Nest's analysis of music by Tristan Jehan, Brian Whitman and their colleagues.</p>`, 1), Vk = ne("<div><div></div> <!></div>");
  function jk(t, e) {
    _t(e, true);
    let n = At(e, "jukebox", 3, null), r = At(e, "compact", 3, false), s = J(void 0), o = J(null), l = J(""), u = null;
    Pr(() => {
      u = n() ?? Rk(() => Pk(Ik, Lk)), u.setHost(i(s) ?? null);
      const O = u.subscribe((M) => C(o, M, true));
      return () => {
        O(), u == null ? void 0 : u.setHost(null);
      };
    });
    const f = (O) => Number.isFinite(O) && O > 0 ? `${Math.floor(O / 60)}:${String(Math.floor(O % 60)).padStart(2, "0")}` : "0:00", h = (O) => O.state === "playing" || O.state === "loading" || O.state === "waiting";
    function v(O) {
      return (O == null ? void 0 : O.kind) === "track" ? O : null;
    }
    function g() {
      !i(l).trim() || !u || (u.addUrl(i(l).trim(), true), C(l, ""));
    }
    const y = {
      stopped: "Stopped",
      loading: "Loading\u2026",
      playing: "Playing",
      paused: "Paused",
      waiting: "Buffering\u2026",
      offline: "Offline",
      failed: "Nothing would play"
    };
    var k = Vk();
    let A;
    var m = T(k);
    let E;
    sn(m, (O) => C(s, O), () => i(s));
    var R = x(m, 2);
    {
      var S = (O) => {
        const M = we(() => v(i(o).current)), I = we(() => {
          var _a2;
          return i(o).current ? i(M) ? i(M).track.title : (_a2 = i(o).items[i(o).index]) == null ? void 0 : _a2.label : "Nothing playing";
        });
        var N = Hk(), U = vt(N), W = T(U);
        {
          var me = (V) => {
            var te = Ok();
            fe(() => {
              ce(te, "src", i(M).album.cover), ce(te, "alt", `${i(M).album.title ?? ""} cover`);
            }), j(V, te);
          };
          Le(W, (V) => {
            var _a2;
            ((_a2 = i(M)) == null ? void 0 : _a2.album.cover) && V(me);
          });
        }
        var ye = x(W, 2), _e2 = T(ye), re = T(_e2, true);
        _(_e2);
        var ve = x(_e2, 2);
        {
          var le = (V) => {
            var te = Fk(), q = T(te), Ue = x(q), Be = T(Ue, true);
            _(Ue);
            var De = x(Ue);
            _(te), fe(() => {
              ce(te, "title", `${i(M).track.artist ?? ""}, ${i(M).album.title ?? ""} (${i(M).album.year ?? ""}), track ${i(M).track.track ?? ""}`), Z(q, `${i(M).track.artist ?? ""} \xB7 `), Z(Be, i(M).album.title), Z(De, ` (${i(M).album.year ?? ""}) \xB7 track ${i(M).track.track ?? ""}`);
            }), j(V, te);
          };
          Le(ve, (V) => {
            i(M) && V(le);
          });
        }
        var ee = x(ve, 2), ke = T(ee), K = T(ke);
        _(ke);
        var de = x(ke);
        _(ee), _(ye), _(U);
        var Se = x(U, 2), Pe = T(Se), ge = x(Pe, 2), Y = T(ge, true);
        _(ge);
        var ae = x(ge, 2), xe = x(ae, 2);
        let Me;
        var ue = T(xe, true);
        _(xe);
        var Fe = x(xe, 2);
        let je;
        var Ye = x(Fe, 2);
        Lt(Ye), _(Se);
        var Q = x(Se, 2);
        {
          var B = (V) => {
            var te = Nk(), q = T(te, true);
            _(te), fe(() => Z(q, i(o).note)), j(V, te);
          };
          Le(Q, (V) => {
            i(o).note && V(B);
          });
        }
        var oe = x(Q, 2);
        {
          var G = (V) => {
            var te = $k(), q = T(te);
            rt(q, 21, () => i(M).track.musicians, (et) => et.name + et.plays, (et, Ae) => {
              var Ie = Dk(), tt = T(Ie), qt = T(tt, true);
              _(tt);
              var yt = x(tt);
              _(Ie), fe(() => {
                Z(qt, i(Ae).name), Z(yt, ` ${i(Ae).plays ?? ""}`);
              }), j(et, Ie);
            }), _(q);
            var Ue = x(q, 2);
            {
              var Be = (et) => {
                var Ae = Bk(), Ie = T(Ae, true);
                _(Ae), fe(() => Z(Ie, i(M).track.note)), j(et, Ae);
              };
              Le(Ue, (et) => {
                i(M).track.note && et(Be);
              });
            }
            var De = x(Ue, 2);
            rt(De, 21, () => i(M).track.links, (et) => et.url, (et, Ae) => {
              var Ie = Uk(), tt = T(Ie, true);
              _(Ie), fe(() => {
                ce(Ie, "href", i(Ae).url), Z(tt, i(Ae).title);
              }), j(et, Ie);
            }), _(De);
            var Ge = x(De, 2), Xe = T(Ge), X = T(Xe);
            _(Xe);
            var Ee = x(Xe, 2), We = T(Ee, true);
            _(Ee);
            var qe = x(Ee, 2), ot = T(qe, true);
            _(qe), _(Ge), _(te), fe(() => {
              Z(X, `About ${i(M).album.artist ?? ""} and ${i(M).album.title ?? ""}`), Z(We, i(M).album.about), Z(ot, i(M).album.permission);
            }), j(V, te);
          };
          Le(oe, (V) => {
            i(M) && !r() && V(G);
          });
        }
        var Ne = x(oe, 2);
        rt(Ne, 21, () => i(o).items, ci, (V, te, q) => {
          var Ue = zk();
          let Be;
          var De = T(Ue);
          Lt(De);
          var Ge = x(De, 2), Xe = T(Ge, true);
          _(Ge);
          var X = x(Ge, 2);
          {
            var Ee = (We) => {
              var qe = Wk();
              ie("click", qe, () => u == null ? void 0 : u.remove(q)), j(We, qe);
            };
            Le(X, (We) => {
              i(te).item.kind !== "track" && We(Ee);
            });
          }
          _(Ue), fe(() => {
            Be = Ze(Ue, 1, "svelte-197vs7s", null, Be, {
              current: q === i(o).index
            }), In(De, i(te).on), ce(De, "aria-label", `Play ${i(te).label ?? ""}`), ce(Ge, "title", `Play ${i(te).label ?? ""}`), Z(Xe, i(te).label);
          }), ie("change", De, (We) => u == null ? void 0 : u.setOn(q, We.currentTarget.checked)), ie("click", Ge, () => void (u == null ? void 0 : u.playAt(q))), j(V, Ue);
        }), _(Ne);
        var Oe = x(Ne, 2), it = T(Oe);
        Lt(it), en(2), _(Oe), en(2), fe((V, te, q, Ue) => {
          ce(_e2, "title", i(I)), Z(re, i(I)), ce(ee, "title", `${y[i(o).state] ?? i(o).state ?? ""}${i(o).interrupted === "pause" ? ", held by the game" : i(o).interrupted === "duck" ? ", quietened by the game" : ""}`), Z(K, `${V ?? ""} / ${te ?? ""}`), Z(de, ` \xB7 ${y[i(o).state] ?? i(o).state ?? ""}${i(o).interrupted === "pause" ? " (held)" : i(o).interrupted === "duck" ? " (quiet)" : ""}`), ce(ge, "title", q), Z(Y, Ue), ce(xe, "aria-pressed", i(o).automatic), ce(xe, "title", i(o).automatic ? "Automatic: on to the next piece by itself. Press for manual." : "Manual: stops at the end of each piece. Press for automatic."), Me = Ze(xe, 1, "svelte-197vs7s", null, Me, {
            on: i(o).automatic
          }), Z(ue, i(o).automatic ? "Auto" : "Manual"), ce(Fe, "aria-pressed", i(o).shuffle), ce(Fe, "title", i(o).shuffle ? "At random. Press for in turn." : "In turn. Press for at random."), je = Ze(Fe, 1, "svelte-197vs7s", null, je, {
            on: i(o).shuffle
          }), Un(Ye, i(o).volume);
        }, [
          () => f(i(o).position),
          () => f(i(o).duration),
          () => h(i(o)) ? "Pause" : "Play",
          () => h(i(o)) ? "\u23F8" : "\u25B6"
        ]), ie("click", Pe, () => void (u == null ? void 0 : u.prev())), ie("click", ge, () => u == null ? void 0 : u.toggle()), ie("click", ae, () => void (u == null ? void 0 : u.next())), ie("click", xe, () => {
          var _a2;
          return u == null ? void 0 : u.setAutomatic(!((_a2 = i(o)) == null ? void 0 : _a2.automatic));
        }), ie("click", Fe, () => {
          var _a2;
          return u == null ? void 0 : u.setShuffle(!((_a2 = i(o)) == null ? void 0 : _a2.shuffle));
        }), ie("input", Ye, (V) => u == null ? void 0 : u.setVolume(V.currentTarget.valueAsNumber)), Tn("submit", Oe, (V) => {
          V.preventDefault(), g();
        }), Ld(it, () => i(l), (V) => C(l, V)), j(O, N);
      };
      Le(R, (O) => {
        i(o) && O(S);
      });
    }
    _(k), fe(() => {
      var _a2;
      A = Ze(k, 1, "jukebox svelte-197vs7s", null, A, {
        compact: r()
      }), E = Ze(m, 1, "player svelte-197vs7s", null, E, {
        shown: !!((_a2 = i(o)) == null ? void 0 : _a2.current) && (i(o).current.kind === "youtube" || i(o).current.kind === "youtube-list" || i(o).current.kind === "bandcamp")
      });
    }), j(t, k), kt();
  }
  tn([
    "click",
    "input",
    "change"
  ]);
  var qk = ne('<div class="panel-body"><!></div>');
  function Yk(t) {
    var e = qk(), n = T(e);
    jk(n, {}), _(e), j(t, e);
  }
  var Gk = ne('<li class="svelte-3b2j92"><a target="_blank" rel="noopener" class="svelte-3b2j92"> </a> <span class="svelte-3b2j92"> </span></li>'), Xk = ne('<section class="svelte-3b2j92"><h3 class="svelte-3b2j92"> </h3> <p class="for svelte-3b2j92"> </p> <ul class="svelte-3b2j92"></ul></section>'), Kk = ne(`<div class="about svelte-3b2j92"><p class="lead svelte-3b2j92">Micropolis is SimCity's own simulator. Will Wright designed SimCity at Maxis in 1989; Electronic Arts released its code under the GPL in 2008,
		as Micropolis, for the One Laptop per Child project. Don Hopkins made this web edition: the engine compiled to WebAssembly, with pie menus,
		panels and speech.</p> <p class="credits svelte-3b2j92"><b>Simulation:</b> Will Wright. <b>Unix version, interface, multi-player:</b> Don Hopkins. <b>Code cleanup and documentation:</b> Albert Hofkamp. <b>Graphic and multi-player game design:</b> Tom Tjon a Loi. <b>Motherboard tiles:</b> Corey Jackson. <a target="_blank" rel="noopener" class="svelte-3b2j92">Everyone else</a>.</p> <!> <p class="support svelte-3b2j92">Micropolis is free software. <a href="https://www.patreon.com/DonHopkins" target="_blank" rel="noopener noreferrer" class="svelte-3b2j92">Support its work on Patreon</a>.</p></div>`);
  function Jk(t, e) {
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
    nc();
    var s = Kk(), o = x(T(s), 2), l = x(T(o), 10);
    en(), _(o);
    var u = x(o, 2);
    rt(u, 1, () => r, (f) => f.title, (f, h) => {
      var v = Xk(), g = T(v), y = T(g, true);
      _(g);
      var k = x(g, 2), A = T(k, true);
      _(k);
      var m = x(k, 2);
      rt(m, 5, () => i(h).links, (E) => E.href, (E, R) => {
        var S = Gk(), O = T(S), M = T(O, true);
        _(O);
        var I = x(O, 2), N = T(I, true);
        _(I), _(S), fe((U) => {
          ce(O, "href", U), Z(M, i(R).label), Z(N, i(R).about);
        }, [
          () => i(R).href.startsWith("/") ? jn(i(R).href) : i(R).href
        ]), j(E, S);
      }), _(m), _(v), fe(() => {
        Z(y, i(h).title), Z(A, i(h).for);
      }), j(f, v);
    }), en(2), _(s), fe((f) => ce(l, "href", f), [
      () => jn("/manual/credits.html")
    ]), j(t, s), kt();
  }
  var Qk = ne('<label class="svelte-176qx86"><input type="radio" name="zap-edges"/> <span> <small class="svelte-176qx86"> </small></span></label>'), Zk = ne('<div class="controls svelte-176qx86"><label class="slider svelte-176qx86"><span class="name">Flow: added at every tile, every step</span> <output class="svelte-176qx86"> </output> <button type="button" class="dice svelte-176qx86" aria-label="A random flow">\u{1F3B2}</button> <input type="range" step="1" class="svelte-176qx86"/> <span class="ends svelte-176qx86" aria-hidden="true"><span> </span><button type="button" class="svelte-176qx86">0</button><span> </span></span></label> <label class="slider svelte-176qx86"><span class="name">Tile map offset: shifts every tile number</span> <output class="svelte-176qx86"> </output> <button type="button" class="dice svelte-176qx86" aria-label="A random offset">\u{1F3B2}</button> <input type="range" min="0" step="1" class="svelte-176qx86"/></label> <label class="slider svelte-176qx86"><span class="name">Speed: steps each tick</span> <output class="svelte-176qx86"> </output> <span></span> <input type="range" min="1" step="1" class="svelte-176qx86"/></label> <fieldset class="edges svelte-176qx86"><legend>Edges</legend> <!></fieldset></div>'), eS = ne('<div><div class="head svelte-176qx86"><button type="button"> </button> <span class="about svelte-176qx86"> </span></div> <!></div>'), tS = ne('<button type="button" class="svelte-176qx86"> </button>'), nS = ne('<p class="said svelte-176qx86" role="status"> </p>'), rS = ne(`<div data-panel-body="egg"><p class="warn svelte-176qx86">Most of these change the city for good. Save it first in the City panel if you want it back.</p> <section class="group"><h3 class="group-title">Zap</h3> <!></section> <section class="group"><h3 class="group-title">Money</h3> <div class="row svelte-176qx86"><button type="button" class="fund svelte-176qx86">FUND</button> <span class="about svelte-176qx86">SimCity's own cheat, typed on its map: $10,000, and one time in four an earthquake to pay for it</span></div> <div class="gifts svelte-176qx86"></div></section> <section class="group"><h3 class="group-title">Mayhem</h3> <div class="row svelte-176qx86"><button type="button" class="svelte-176qx86">All Disasters</button> <span class="about svelte-176qx86">The monster, fire, flood, meltdown, tornado and earthquake, at once</span></div> <div class="row svelte-176qx86"><button type="button">Mega Earthquake</button> <span class="about svelte-176qx86">Rises, pounds and falls, scattering fires as it shakes; at full energy nothing solid is left. Press it again to stop it at once</span></div> <div class="quake svelte-176qx86"><label class="slider svelte-176qx86"><span class="name">Energy: how hard it shakes, and how much falls</span> <output class="svelte-176qx86"> </output> <span></span> <input type="range" min="1" max="10" step="1" class="svelte-176qx86"/></label> <label class="slider svelte-176qx86"><span class="name">Duration</span> <output class="svelte-176qx86"> </output> <span></span> <input type="range" min="3" max="30" step="1" class="svelte-176qx86"/></label></div></section> <!></div>`);
  function sS(t, e) {
    _t(e, true);
    const n = (K) => {
      var de = Zk(), Se = T(de), Pe = x(T(Se), 2), ge = T(Pe);
      _(Pe);
      var Y = x(Pe, 2);
      Vn(Y, (Be, De) => Qn == null ? void 0 : Qn(Be, De), () => "A random flow");
      var ae = x(Y, 2);
      Lt(ae);
      var xe = x(ae, 2), Me = T(xe), ue = T(Me);
      _(Me);
      var Fe = x(Me), je = x(Fe), Ye = T(je);
      _(je), _(xe), _(Se);
      var Q = x(Se, 2), B = x(T(Q), 2), oe = T(B, true);
      _(B);
      var G = x(B, 2);
      Vn(G, (Be, De) => Qn == null ? void 0 : Qn(Be, De), () => "A random offset");
      var Ne = x(G, 2);
      Lt(Ne), _(Q);
      var Oe = x(Q, 2), it = x(T(Oe), 2), V = T(it, true);
      _(it);
      var te = x(it, 4);
      Lt(te), _(Oe);
      var q = x(Oe, 2), Ue = x(T(q), 2);
      rt(Ue, 17, () => Ri, (Be) => Be.id, (Be, De) => {
        var Ge = Qk(), Xe = T(Ge);
        Lt(Xe);
        var X = x(Xe, 2), Ee = T(X, true), We = x(Ee), qe = T(We, true);
        _(We), _(X), _(Ge), fe(() => {
          In(Xe, i(r).edges === i(De).id), Z(Ee, i(De).label), Z(qe, i(De).about);
        }), ie("change", Xe, () => l("egg.edges", {
          edges: i(De).id
        })), j(Be, Ge);
      }), _(q), _(de), fe(() => {
        Z(ge, `${i(r).flow > 0 ? "+" : ""}${i(r).flow ?? ""}`), ce(ae, "min", -Ts), ce(ae, "max", Ts), Un(ae, i(r).flow), Z(ue, `\u2212${Ts}`), Z(Ye, `+${Ts}`), Z(oe, i(r).offset), ce(Ne, "max", hi - 1), Un(Ne, i(r).offset), Z(V, i(r).steps), ce(te, "max", pf), Un(te, i(r).steps);
      }), ie("click", Y, f), ie("input", ae, (Be) => l("egg.flow", {
        flow: Number(Be.currentTarget.value)
      })), ie("click", Fe, () => l("egg.flow", {
        flow: 0
      })), ie("click", G, h), ie("input", Ne, (Be) => l("egg.offset", {
        offset: Number(Be.currentTarget.value)
      })), ie("input", te, (Be) => l("egg.steps", {
        steps: Number(Be.currentTarget.value)
      })), j(K, de);
    };
    let r = J(It({
      ...gt
    }));
    pt(() => Tb((K) => C(r, K, true))), pt(() => Eb(se.simulator));
    let s = J("");
    const o = [
      "An apology.",
      "Nothing in physics can stop an earthquake halfway, and we regret any impression to the contrary. Press this button again while it shakes and the earthquake stops at once, as if nothing had happened, except for everything it broke and set on fire.",
      'We make this concession to reality for the sake of usability and accessibility. As Will Wright said of SimCity, "I just kind of optimized for game play."',
      "Any suggestion that a ruler who promises total annihilation, starts it, calls it off halfway and declares a great victory has anything to do with President Trump's war in Iran is fake news. Totally false. Very unfair. Many people are saying so. Nobody has ever stopped an earthquake better."
    ].join(`

`), l = async (K, de = {}) => {
      const Se = await jt.dispatch(K, {
        source: "panel",
        args: de
      });
      C(s, Se.message ?? "", true);
    }, u = (K) => l("egg.zap", {
      rule: K
    }), f = () => l("egg.flow", {
      flow: Math.round((Math.random() * 2 - 1) * (Math.random() < 0.75 ? 4 : 100))
    }), h = () => l("egg.offset", {
      offset: Math.floor(Math.random() * hi)
    });
    var v = rS(), g = x(T(v), 2), y = x(T(g), 2);
    rt(y, 17, () => hf, (K) => K.id, (K, de) => {
      const Se = we(() => i(r).melting && i(r).rule === i(de).id);
      var Pe = eS(), ge = T(Pe), Y = T(ge), ae = T(Y, true);
      _(Y);
      var xe = x(Y, 2), Me = T(xe, true);
      _(xe), _(ge);
      var ue = x(ge, 2);
      {
        var Fe = (je) => {
          n(je);
        };
        Le(ue, (je) => {
          i(Se) && je(Fe);
        });
      }
      _(Pe), fe(() => {
        Ze(Pe, 1, pr([
          "rule",
          {
            on: i(Se)
          }
        ]), "svelte-176qx86"), Ze(Y, 1, pr([
          "go",
          {
            stop: i(Se)
          }
        ]), "svelte-176qx86"), ce(Y, "aria-label", i(Se) ? "Stop the zap and go back to simulating the city" : i(de).label), Z(ae, i(Se) ? "Stop" : i(de).label), Z(Me, i(de).about);
      }), ie("click", Y, () => i(Se) ? l("egg.stop") : u(i(de).id)), j(K, Pe);
    }), _(g);
    var k = x(g, 2), A = x(T(k), 2), m = T(A);
    en(2), _(A);
    var E = x(A, 2);
    rt(E, 20, () => Ob, (K) => K, (K, de) => {
      var Se = tS(), Pe = T(Se);
      _(Se), Vn(Se, (ge, Y) => Qn == null ? void 0 : Qn(ge, Y), () => "No strings attached"), fe((ge) => Z(Pe, `+$${ge ?? ""}`), [
        () => de.toLocaleString()
      ]), ie("click", Se, () => l("egg.money", {
        amount: de
      })), j(K, Se);
    }), _(E), _(k);
    var R = x(k, 2), S = x(T(R), 2), O = T(S);
    en(2), _(S);
    var M = x(S, 2), I = T(M);
    en(2), _(M);
    var N = x(M, 2), U = T(N), W = x(T(U), 2), me = T(W, true);
    _(W);
    var ye = x(W, 4);
    Lt(ye), _(U);
    var _e2 = x(U, 2), re = x(T(_e2), 2), ve = T(re);
    _(re);
    var le = x(re, 4);
    Lt(le), _(_e2), _(N), _(R);
    var ee = x(R, 2);
    {
      var ke = (K) => {
        var de = nS(), Se = T(de, true);
        _(de), fe(() => Z(Se, i(s))), j(K, de);
      };
      Le(ee, (K) => {
        i(s) && K(ke);
      });
    }
    _(v), fe(() => {
      Ze(I, 1, pr([
        "mega",
        {
          quaking: i(r).quaking
        }
      ]), "svelte-176qx86"), ce(I, "title", o), Z(me, i(r).quakeEnergy), Un(ye, i(r).quakeEnergy), Z(ve, `${i(r).quakeSeconds ?? ""} s`), Un(le, i(r).quakeSeconds);
    }), ie("click", m, () => l("egg.fund")), ie("click", O, () => l("egg.all-disasters")), ie("click", I, () => l(i(r).quaking ? "egg.stop-quake" : "egg.mega-quake")), ie("input", ye, (K) => l("egg.quake-energy", {
      energy: Number(K.currentTarget.value)
    })), ie("input", le, (K) => l("egg.quake-duration", {
      seconds: Number(K.currentTarget.value)
    })), j(t, v), kt();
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
      body: ik
    },
    city: {
      id: "city",
      title: "City",
      about: "Save, load, download and start cities",
      body: l_
    },
    speed: {
      id: "speed",
      title: "Speed",
      about: "How fast time goes, and pause",
      body: E_
    },
    demand: {
      id: "demand",
      title: "Demand",
      about: "What the city wants built next",
      body: wf
    },
    budget: {
      id: "budget",
      title: "Budget",
      about: "Taxes and what the city spends",
      body: g0
    },
    evaluation: {
      id: "evaluation",
      title: "Evaluation",
      about: `How the city is doing,
and what people think`,
      body: F_
    },
    graph: {
      id: "graph",
      title: "Graphs",
      about: "The city over ten or 120 years",
      body: q_
    },
    notice: {
      id: "notice",
      title: "Notice",
      about: "The latest news, with a live view of it",
      body: hk
    },
    messages: {
      id: "messages",
      title: "Messages",
      about: "Everything the city has said",
      body: Z_
    },
    options: {
      id: "options",
      title: "Options",
      about: "The city options, tile set and level",
      body: S_
    },
    disasters: {
      id: "disasters",
      title: "Disasters",
      about: "Make one happen, if you dare",
      body: p_
    },
    sound: {
      id: "sound",
      title: "Sound",
      about: "Sounds, speech and the voice",
      body: kk
    },
    jukebox: {
      id: "jukebox",
      title: "Infinite Jukebox",
      about: "Recorded music: Jerry Martin's Be Tonal, and any YouTube or Bandcamp link",
      body: Yk
    },
    egg: {
      id: "egg",
      title: "Eggs",
      about: "Hidden things: zaps, money cheats, mayhem",
      body: sS
    },
    about: {
      id: "about",
      title: "About",
      about: "Who made Micropolis, and where to read more",
      body: Jk
    }
  };
  var iS = ne('<div class="release svelte-f6d2vr" role="status">Release<br/>to<br/> </div>'), oS = ne('<button type="button" class="chip svelte-f6d2vr"> </button>'), aS = ne('<div role="status"> </div>'), lS = ne(`<section><header role="button" tabindex="0" aria-haspopup="menu" title="Press for the panel's pie: up, down, top, bottom, fit, close" class="svelte-f6d2vr"><h2 class="svelte-f6d2vr"> </h2> <button type="button" class="close svelte-f6d2vr" title="Close">\xD7</button></header> <div><!></div> <div class="edge svelte-f6d2vr" role="separator" aria-orientation="horizontal" title="Drag to resize; double-click for its own height"></div></section>`), cS = ne('<aside><!> <div role="separator" aria-orientation="vertical" aria-label="Resize panels"></div> <nav aria-label="Panels" data-shake=""><span class="corner svelte-f6d2vr" aria-hidden="true"></span> <button type="button" class="pie-button svelte-f6d2vr" aria-label="Open the panel pie">\u{1F967}</button> <!></nav> <!> <div role="separator" aria-orientation="horizontal" aria-label="Make the panel buttons shorter or taller" title="Click to hide the panel buttons or bring them back; drag to make them shorter or taller"></div> <div><!> <div class="panels-space svelte-f6d2vr" aria-hidden="true">Click here for the menu of panels</div></div></aside>'), uS = ne('<div role="separator" aria-orientation="vertical" aria-label="Pull out the panels" title="Pull out the panels"></div> <!> <button type="button" class="toggle svelte-f6d2vr" data-shake=""> </button> <!> <!>', 1);
  function dS(t, e) {
    _t(e, true);
    let n = J(null);
    pt(() => {
      xw() && vr(() => Ds("budget"));
    });
    let r = J(null);
    pt(() => {
      const B = Uo.panel;
      Uo.at, B && _i().then(() => {
        var _a2;
        const oe = (_a2 = i(n)) == null ? void 0 : _a2.querySelector(`[data-stack-panel="${B}"]`);
        oe == null ? void 0 : oe.scrollIntoView({
          block: "nearest",
          behavior: "smooth"
        }), oe == null ? void 0 : oe.animate([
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
        }), C(r, B, true), setTimeout(() => C(r, null), 1200);
      });
    });
    const s = "micropolis-strip-height";
    function o() {
      try {
        const B = Number(localStorage.getItem(s));
        return localStorage.getItem(s) !== null && Number.isFinite(B) && B >= 0 ? B : null;
      } catch {
        return null;
      }
    }
    let l = J(It(o())), u = J(null), f = J(false);
    function h(B) {
      C(l, B === null ? null : Math.max(0, Math.round(B)), true);
      try {
        i(l) === null ? localStorage.removeItem(s) : localStorage.setItem(s, String(i(l)));
      } catch {
      }
    }
    let v = J(null);
    function g(B) {
      if (B.button !== 0 || !i(u)) return;
      B.preventDefault();
      const oe = B.currentTarget;
      oe.setPointerCapture(B.pointerId), C(f, true);
      const G = B.clientY, Ne = i(u).getBoundingClientRect().height, Oe = i(u).scrollHeight;
      C(v, i(l) === 0 ? "open" : "close", true);
      let it = false;
      const V = (q) => {
        if (!it && Math.abs(q.clientY - G) < 4) return;
        it = true, C(v, null);
        const Ue = Ne + (q.clientY - G);
        h(Ue >= Oe ? null : Ue);
      }, te = () => {
        i(v) === "close" ? h(0) : i(v) === "open" && h(null), C(v, null), C(f, false), oe.removeEventListener("pointermove", V), oe.removeEventListener("pointerup", te), oe.removeEventListener("pointercancel", te);
      };
      oe.addEventListener("pointermove", V), oe.addEventListener("pointerup", te), oe.addEventListener("pointercancel", te);
    }
    const y = we(() => i(l) !== null && i(l) < 30);
    let k = J(null);
    pt(() => (Gu({
      get: () => {
        var _a2;
        return ((_a2 = i(k)) == null ? void 0 : _a2.scrollTop) ?? 0;
      },
      set: (B) => {
        var _a2;
        return (_a2 = i(k)) == null ? void 0 : _a2.scrollTo({
          top: B,
          behavior: "smooth"
        });
      }
    }), () => Gu(null)));
    let A = J(null);
    function m(B) {
      var _a2;
      const oe = Ul(B, -1) < 0, G = Ul(B, 1) < 0, Ne = ht.entries.findIndex((De) => De.panel === B), Oe = (De, Ge, Xe, X) => ({
        label: De,
        action: Ge,
        about: Xe ? `${X}
${Xe}` : X,
        ...Xe ? {
          disabled: true
        } : {}
      }), it = oe && `Already at the top;
move a panel above it first`, V = G && `Already at the bottom;
move a panel below it first`, te = S(B), q = (_a2 = ht.entries[Ne]) == null ? void 0 : _a2.height, Ue = (De) => q !== void 0 && Math.abs(q - De) <= 2, Be = ls({
        count: 4,
        first: 0,
        clockwise: true,
        label: "Size",
        note: "Make this panel bigger or smaller"
      }, [
        Oe("Big", "big", Ue(te.big) && `Already big;
Small or Own size makes it shorter`, "Taller, to see more of it"),
        Oe("Own size", "fit", q === void 0 && `Already its own height;
Big or Small changes it`, "Back to its own height"),
        Oe("Small", "small", Ue(te.small) && `Already small;
Big or Own size makes it taller`, "Shorter, to make room for others"),
        void 0
      ]);
      return ls({
        count: 8,
        first: 0,
        clockwise: true,
        label: Xr[B].title,
        note: `${Xr[B].about}
Move it, size it, or close it`
      }, [
        Oe("Up", "up", it, "Up past the panel above"),
        Oe("Close", "close", false, "Close this panel"),
        {
          label: "Size",
          about: "Big, small, or its own size",
          submenu: Be
        },
        void 0,
        Oe("Down", "down", V, "Down past the panel below"),
        Oe("Bottom", "bottom", V, "To the bottom of the stack"),
        {
          label: "Panels",
          about: "Open or close any panel",
          submenu: i(ke)
        },
        Oe("Top", "top", it, "To the top of the stack")
      ]);
    }
    const E = {};
    function R(B) {
      var _a2;
      return ((_a2 = i(n)) == null ? void 0 : _a2.querySelector(`[data-stack-panel="${B}"] .body`)) ?? null;
    }
    function S(B) {
      const oe = R(B), G = ht.entries.find((Oe) => Oe.panel === B);
      oe && (G == null ? void 0 : G.height) === void 0 && (E[B] = oe.getBoundingClientRect().height);
      const Ne = E[B] ?? (G == null ? void 0 : G.height) ?? 200;
      return {
        own: Ne,
        big: Math.round(Math.min(Ef, Ne * 1.75)),
        small: Math.round(Math.max(Tf + 20, Ne * 0.5))
      };
    }
    function O(B) {
      _i().then(() => {
        var _a2, _b2;
        return (_b2 = (_a2 = i(n)) == null ? void 0 : _a2.querySelector(`[data-stack-panel="${B}"]`)) == null ? void 0 : _b2.scrollIntoView({
          block: "nearest",
          behavior: "smooth"
        });
      });
    }
    pt(() => {
      if (i(A)) return Wo();
    });
    function M(B, oe) {
      B.button !== 0 && B.button !== 2 || B.target.closest("button") || (B.preventDefault(), B.currentTarget.setPointerCapture(B.pointerId), C(A, {
        id: oe,
        pie: m(oe),
        at: {
          x: B.clientX,
          y: B.clientY
        },
        pressed: true
      }, true));
    }
    function I(B, oe) {
      if (B.key !== "Enter" && B.key !== " " || B.target !== B.currentTarget) return;
      B.preventDefault();
      const G = B.currentTarget.getBoundingClientRect();
      C(A, {
        id: oe,
        pie: m(oe),
        at: {
          x: G.left + G.width / 2,
          y: G.top + G.height / 2
        },
        pressed: false
      }, true);
    }
    function N(B, oe) {
      var _a2;
      const G = (_a2 = i(A)) == null ? void 0 : _a2.id;
      if (C(A, null), !(!G || typeof (oe == null ? void 0 : oe.action) != "string")) switch (Oo(), oe.action) {
        case "up":
          qu(G, -1);
          break;
        case "down":
          qu(G, 1);
          break;
        case "top":
          Yu(G, "top");
          break;
        case "bottom":
          Yu(G, "bottom");
          break;
        case "fit":
          es(G, null), O(G);
          break;
        case "big":
          es(G, S(G).big), O(G);
          break;
        case "small":
          es(G, S(G).small), O(G);
          break;
        default:
          oe.action.startsWith("toggle:") && ja(oe.action.slice(7));
        case "close":
          Ei(G, false);
          break;
      }
    }
    function U() {
      C(A, null), Fo();
    }
    function W(B, oe) {
      var _a2;
      const G = B.currentTarget, Ne = (_a2 = G.parentElement) == null ? void 0 : _a2.querySelector(".body");
      if (!Ne) return;
      B.preventDefault(), G.setPointerCapture(B.pointerId);
      const Oe = B.clientY, it = Ne.getBoundingClientRect().height, V = (q) => es(oe, it + (q.clientY - Oe)), te = () => {
        G.removeEventListener("pointermove", V), G.removeEventListener("pointerup", te);
      };
      G.addEventListener("pointermove", V), G.addEventListener("pointerup", te);
    }
    const me = 60, ye = 6;
    let _e2 = J(null), re = J(false);
    function ve(B, oe = false) {
      C(re, true);
      const G = B.currentTarget;
      G.setPointerCapture(B.pointerId);
      const Ne = B.clientX, Oe = B.clientY, it = ht.width, V = it <= xs && !oe;
      C(_e2, V ? "close" : null, true);
      let te = false;
      const q = (Be) => {
        if (!te && Math.abs(Be.clientX - Ne) < 4) return;
        te = true;
        const De = it + (Ne - Be.clientX);
        C(_e2, V ? De > xs + ye ? null : "close" : De < xs - me ? "close" : null, true), to(De);
      }, Ue = () => {
        G.removeEventListener("pointermove", q), G.removeEventListener("pointerup", Ue), G.removeEventListener("pointercancel", Ue), i(_e2) === "close" && (to(it), go(false)), C(_e2, null), C(re, false), oe && !te && C(ee, {
          at: {
            x: Ne,
            y: Oe
          },
          pressed: false
        }, true);
      };
      G.addEventListener("pointermove", q), G.addEventListener("pointerup", Ue), G.addEventListener("pointercancel", Ue);
    }
    function le(B) {
      const oe = B.target;
      if (!(oe !== B.currentTarget && !oe.classList.contains("panels") && !oe.closest(".panels-space"))) {
        if (B.preventDefault(), B.button === 2) {
          B.currentTarget.setPointerCapture(B.pointerId), C(ee, {
            at: {
              x: B.clientX,
              y: B.clientY
            },
            pressed: true
          }, true);
          return;
        }
        B.button === 0 && ve(B, true);
      }
    }
    let ee = J(null);
    const ke = we(() => ls({
      count: ht.entries.length,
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
    }, ht.entries.map((B) => ({
      label: Xr[B.panel].title,
      action: `toggle:${B.panel}`,
      checked: B.open,
      about: `${B.open ? "Close" : "Open"} ${Xr[B.panel].title}
${Xr[B.panel].about}`
    }))));
    function K(B, oe) {
      C(ee, null), Oo();
      const G = typeof (oe == null ? void 0 : oe.action) == "string" ? oe.action.replace(/^toggle:/, "") : "";
      G && ja(G);
    }
    function de() {
      C(ee, null), Fo();
    }
    pt(() => {
      if (i(ee)) return Wo();
    });
    function Se(B) {
      if (ht.shown) return;
      C(re, true);
      const oe = B.currentTarget;
      oe.setPointerCapture(B.pointerId);
      const G = B.clientX;
      to(xs), go(true), C(_e2, "open");
      const Ne = (it) => {
        to(Math.max(xs, G - it.clientX));
      }, Oe = () => {
        oe.removeEventListener("pointermove", Ne), oe.removeEventListener("pointerup", Oe), oe.removeEventListener("pointercancel", Oe), C(_e2, null), C(re, false);
      };
      oe.addEventListener("pointermove", Ne), oe.addEventListener("pointerup", Oe), oe.addEventListener("pointercancel", Oe);
    }
    var Pe = uS(), ge = vt(Pe);
    let Y;
    var ae = x(ge, 2);
    {
      var xe = (B) => {
        var oe = cS();
        let G, Ne;
        var Oe = T(oe);
        {
          var it = (Ae) => {
            var Ie = iS(), tt = x(T(Ie), 4, true);
            _(Ie), fe(() => Z(tt, i(_e2) === "open" ? "Open" : "Close")), j(Ae, Ie);
          };
          Le(Oe, (Ae) => {
            i(_e2) && Ae(it);
          });
        }
        var V = x(Oe, 2);
        let te;
        var q = x(V, 2);
        let Ue, Be;
        var De = x(T(q), 2);
        Vn(De, (Ae, Ie) => Qn == null ? void 0 : Qn(Ae, Ie), () => `The panel pie: every panel around the pointer, checked when open. Flick toward one to open or close it.
\u2022 Click a panel's name here to open or close it.
\u2022 Press a panel's title bar for its own pie: move it, size it, close it.
\u2022 Drag this column's edge or empty background to make it wider; drag or click it closed for more map.
\u2022 Click the city's name, money, date or bars at the top to peek at a panel; click again to put it away.
\u2022 Right-click empty space here for this pie anywhere.`);
        var Ge = x(De, 2);
        rt(Ge, 17, () => ht.entries, (Ae) => Ae.panel, (Ae, Ie) => {
          var tt = oS(), qt = T(tt, true);
          _(tt), fe(() => {
            ce(tt, "aria-pressed", i(Ie).open), Z(qt, Xr[i(Ie).panel].title);
          }), ie("click", tt, () => ja(i(Ie).panel)), j(Ae, tt);
        }), _(q), sn(q, (Ae) => C(u, Ae), () => i(u));
        var Xe = x(q, 2);
        {
          var X = (Ae) => {
            var Ie = aS();
            let tt;
            var qt = T(Ie);
            _(Ie), fe(() => {
              tt = Ze(Ie, 1, "strip-release svelte-f6d2vr", null, tt, {
                opening: i(v) === "open"
              }), Z(qt, `Release to ${i(v) === "open" ? "Open" : "Close"}`);
            }), j(Ae, Ie);
          };
          Le(Xe, (Ae) => {
            i(v) && Ae(X);
          });
        }
        var Ee = x(Xe, 2);
        let We;
        var qe = x(Ee, 2);
        let ot;
        var et = T(qe);
        rt(et, 19, () => ht.entries, (Ae) => Ae.panel, (Ae, Ie) => {
          var tt = Wn(), qt = vt(tt);
          {
            var yt = (on) => {
              const Ot = we(() => Xr[i(Ie).panel]);
              var Kt = lS();
              let ut;
              var dn = T(Kt), mn = T(dn), fn = T(mn, true);
              _(mn);
              var dt = x(mn, 2);
              _(dn);
              var zt = x(dn, 2);
              let wn, an;
              var zn = T(zt);
              km(zn, () => i(Ot).body, (at, $e) => {
                $e(at, {});
              }), _(zt);
              var vn = x(zt, 2);
              _(Kt), fe(() => {
                ut = Ze(Kt, 1, "panel svelte-f6d2vr", null, ut, {
                  flash: i(r) === i(Ie).panel
                }), ce(Kt, "data-shake", i(Ie).panel !== "egg" || void 0), ce(Kt, "data-stack-panel", i(Ie).panel), ce(Kt, "aria-label", i(Ot).title), ce(dn, "aria-label", `${i(Ot).title ?? ""}: panel menu`), Z(fn, i(Ot).title), ce(dt, "aria-label", `Close ${i(Ot).title ?? ""}`), wn = Ze(zt, 1, "body svelte-f6d2vr", null, wn, {
                  sized: i(Ie).height !== void 0
                }), an = Mt(zt, "", an, {
                  height: i(Ie).height !== void 0 ? `${i(Ie).height}px` : null
                }), ce(vn, "aria-label", `Resize ${i(Ot).title ?? ""}`);
              }), ie("pointerdown", dn, (at) => M(at, i(Ie).panel)), ie("keydown", dn, (at) => I(at, i(Ie).panel)), ie("contextmenu", dn, (at) => at.preventDefault()), ie("click", dt, () => Ei(i(Ie).panel, false)), ie("pointerdown", vn, (at) => W(at, i(Ie).panel)), ie("dblclick", vn, () => es(i(Ie).panel, null)), j(on, Kt);
            };
            Le(qt, (on) => {
              i(Ie).open && on(yt);
            });
          }
          j(Ae, tt);
        }), en(2), _(qe), sn(qe, (Ae) => C(k, Ae), () => i(k)), _(oe), sn(oe, (Ae) => C(n, Ae), () => i(n)), fe(() => {
          G = Ze(oe, 1, "stack svelte-f6d2vr", null, G, {
            closing: i(_e2) === "close",
            opening: i(_e2) === "open"
          }), ce(oe, "aria-label", `${ht.name ?? ""} panels`), Ne = Mt(oe, "", Ne, {
            width: `${ht.width ?? ""}px`
          }), te = Ze(V, 1, "resize svelte-f6d2vr", null, te, {
            active: i(re)
          }), Ue = Ze(q, 1, "strip svelte-f6d2vr", null, Ue, {
            hidden: i(l) === 0,
            releasing: i(v) === "close"
          }), Be = Mt(q, "", Be, {
            height: i(l) !== null ? `${i(l)}px` : null
          }), We = Ze(Ee, 1, "strip-edge svelte-f6d2vr", null, We, {
            active: i(f)
          }), ot = Ze(qe, 1, "panels svelte-f6d2vr", null, ot, {
            "strip-low": i(y)
          });
        }), ie("pointerdown", oe, le), ie("pointerdown", V, ve), ie("pointerdown", De, (Ae) => {
          Ae.preventDefault(), Ae.currentTarget.setPointerCapture(Ae.pointerId), C(ee, {
            at: {
              x: Ae.clientX,
              y: Ae.clientY
            },
            pressed: true
          }, true);
        }), ie("contextmenu", De, (Ae) => Ae.preventDefault()), ie("keydown", De, (Ae) => {
          if (Ae.key !== "Enter" && Ae.key !== " ") return;
          Ae.preventDefault();
          const Ie = Ae.currentTarget.getBoundingClientRect();
          C(ee, {
            at: {
              x: Ie.left + Ie.width / 2,
              y: Ie.top + Ie.height / 2
            },
            pressed: false
          }, true);
        }), ie("pointerdown", Ee, g), Tn("wheel", qe, function(...Ae) {
          hw == null ? void 0 : hw.apply(this, Ae);
        }), j(B, oe);
      };
      Le(ae, (B) => {
        ht.shown && B(xe);
      });
    }
    var Me = x(ae, 2), ue = T(Me, true);
    _(Me);
    var Fe = x(Me, 2);
    {
      var je = (B) => {
        {
          let oe = we(() => zo && i(ee).pressed);
          $o(B, {
            get pie() {
              return i(ke);
            },
            get at() {
              return i(ee).at;
            },
            get pressed() {
              return i(ee).pressed;
            },
            get lock() {
              return i(oe);
            },
            onchoose: K,
            oncancel: de,
            onhighlight: (G, Ne) => Io(Ne)
          });
        }
      };
      Le(Fe, (B) => {
        i(ee) && B(je);
      });
    }
    var Ye = x(Fe, 2);
    {
      var Q = (B) => {
        {
          let oe = we(() => zo && i(A).pressed);
          $o(B, {
            get pie() {
              return i(A).pie;
            },
            get at() {
              return i(A).at;
            },
            get pressed() {
              return i(A).pressed;
            },
            get lock() {
              return i(oe);
            },
            onchoose: N,
            oncancel: U,
            onhighlight: (G, Ne) => Io(Ne)
          });
        }
      };
      Le(Ye, (B) => {
        i(A) && B(Q);
      });
    }
    fe(() => {
      Y = Ze(ge, 1, "grip svelte-f6d2vr", null, Y, {
        active: i(re),
        open: ht.shown
      }), ce(Me, "aria-expanded", ht.shown), ce(Me, "title", ht.shown ? "Hide the panels" : "Show the panels"), ce(Me, "aria-label", ht.shown ? "Hide the panels" : "Show the panels"), Z(ue, ht.shown ? "\xBB" : "\xAB");
    }), ie("pointerdown", ge, Se), ie("click", Me, () => go(!ht.shown)), j(t, Pe), kt();
  }
  tn([
    "pointerdown",
    "contextmenu",
    "keydown",
    "click",
    "dblclick"
  ]);
  var fS = ne('<div class="release svelte-1dqac8y" role="status">Release<br/>to<br/> </div>'), hS = ne('<div class="tool-group-label svelte-1dqac8y"> </div>'), pS = ne('<button type="button"><span class="tool-key svelte-1dqac8y"> </span> <span class="tool-name svelte-1dqac8y"> </span> <span class="tool-price svelte-1dqac8y"> </span></button>'), mS = ne("<!> <!>", 1), vS = ne('<nav aria-label="City tools" data-shake=""><!> <div role="separator" aria-orientation="vertical" aria-label="Resize the tools" title="Drag to resize; double-click for its own width"></div> <h2><button type="button" class="pie-button svelte-1dqac8y" aria-label="Open the tool pie">\u{1F967}</button> Tools</h2> <div></div> <a class="support svelte-1dqac8y" href="https://www.patreon.com/DonHopkins" target="_blank" rel="noopener noreferrer" title="Don Hopkins on Patreon: Micropolis is free software"><span aria-hidden="true">\u{1F64F}</span> Please Support<br/>Free Software <span class="heart svelte-1dqac8y" aria-hidden="true">\u2665</span></a> <div class="info svelte-1dqac8y"><a target="_blank" rel="noopener" class="svelte-1dqac8y">About</a> <a target="_blank" rel="noopener" class="svelte-1dqac8y">License</a></div></nav>'), gS = ne('<div role="separator" aria-orientation="vertical" aria-label="Pull out the tools" title="Pull out the tools"></div> <button type="button" class="toggle svelte-1dqac8y" data-shake=""> </button> <!>', 1);
  function yS(t, e) {
    _t(e, true);
    function n(N) {
      Rt.setActiveTool(N);
    }
    const r = 4, s = 6;
    let o = J(null), l = J(false), u = J(null), f = J(null), h = J(null), v = J(false), g = J(false);
    pt(() => {
      const N = i(f);
      if (!N) return;
      const U = () => {
        const me = N.offsetWidth - N.clientWidth;
        if (C(v, me <= 0 && N.scrollHeight > N.clientHeight, true), me <= 0) {
          C(h, null);
          return;
        }
        const ye = N.style.width;
        N.style.width = "max-content";
        const _e2 = N.getBoundingClientRect().width;
        N.style.width = ye, C(h, Math.ceil(_e2 + me), true);
      }, W = new ResizeObserver(U);
      return W.observe(N), U(), () => W.disconnect();
    });
    function y(N) {
      var _a2;
      C(l, true);
      const U = N.currentTarget;
      U.setPointerCapture(N.pointerId);
      const W = N.clientX, me = rn.width, ye = ((_a2 = i(u)) == null ? void 0 : _a2.getBoundingClientRect().width) ?? Nr, _e2 = ye <= Nr + 1;
      C(o, _e2 ? "close" : null, true);
      const re = (le) => {
        const ee = ye + (le.clientX - W);
        C(o, _e2 ? ee > Nr + s ? null : "close" : ee < Nr - r ? "close" : null, true), Ss(ee);
      }, ve = () => {
        U.removeEventListener("pointermove", re), U.removeEventListener("pointerup", ve), U.removeEventListener("pointercancel", ve), i(o) === "close" && (Ss(me), vo()), C(o, null), C(l, false);
      };
      U.addEventListener("pointermove", re), U.addEventListener("pointerup", ve), U.addEventListener("pointercancel", ve);
    }
    function k(N) {
      const U = N.target;
      N.button !== 0 || U !== N.currentTarget && !U.classList.contains("tools") || (N.preventDefault(), y(N));
    }
    function A(N) {
      if (rn.shown) return;
      C(l, true);
      const U = N.currentTarget;
      U.setPointerCapture(N.pointerId);
      const W = N.clientX;
      Ss(Nr), vo(), C(o, "open");
      const me = (_e2) => {
        Ss(Math.max(Nr, _e2.clientX - W));
      }, ye = () => {
        U.removeEventListener("pointermove", me), U.removeEventListener("pointerup", ye), U.removeEventListener("pointercancel", ye), C(o, null), C(l, false);
      };
      U.addEventListener("pointermove", me), U.addEventListener("pointerup", ye), U.addEventListener("pointercancel", ye);
    }
    var m = gS(), E = vt(m);
    let R;
    var S = x(E, 2), O = T(S, true);
    _(S);
    var M = x(S, 2);
    {
      var I = (N) => {
        var U = vS();
        let W, me;
        var ye = T(U);
        {
          var _e2 = (ae) => {
            var xe = fS(), Me = x(T(xe), 4, true);
            _(xe), fe(() => Z(Me, i(o) === "open" ? "Open" : "Close")), j(ae, xe);
          };
          Le(ye, (ae) => {
            i(o) && ae(_e2);
          });
        }
        var re = x(ye, 2);
        let ve;
        var le = x(re, 2);
        let ee;
        var ke = T(le);
        Vn(ke, (ae, xe) => Qn == null ? void 0 : Qn(ae, xe), () => `The tool pie: every tool around the pointer. Press the right button anywhere on the map, flick toward a tool, let go.
\u2022 Shift-drag (or middle-drag) moves the map.
\u2022 Hold Ctrl to draw straight.
\u2022 Wheel zooms.
\u2022 Space pauses, 1 to 9 set the speed.
\u2022 Know the pie? Drag this palette's edge closed for more map. Press ? for every key.`), en(), _(le);
        var K = x(le, 2);
        let de;
        rt(K, 21, () => hc, (ae) => ae.id, (ae, xe) => {
          var Me = mS(), ue = vt(Me);
          {
            var Fe = (Ye) => {
              var Q = hS(), B = T(Q, true);
              _(Q), fe(() => Z(B, i(xe).label)), j(Ye, Q);
            };
            Le(ue, (Ye) => {
              i(xe).label && Ye(Fe);
            });
          }
          var je = x(ue, 2);
          rt(je, 17, () => i(xe).tools, (Ye) => Ye.id, (Ye, Q) => {
            var B = pS();
            let oe;
            var G = T(B), Ne = T(G, true);
            _(G);
            var Oe = x(G, 2), it = T(Oe, true);
            _(Oe);
            var V = x(Oe, 2), te = T(V, true);
            _(V), _(B), fe((q, Ue) => {
              oe = Ze(B, 1, "tool-item svelte-1dqac8y", null, oe, {
                active: Rt.activeToolId === i(Q).id
              }), B.disabled = i(Q).disabled, ce(B, "title", q), Z(Ne, i(Q).shortcut ? `${i(Q).shortcut}:` : ""), Z(it, i(Q).label), Z(te, Ue);
            }, [
              () => i(Q).disabled ? `${i(Q).label}: not yet` : `${i(Q).shortcut}: ${Gd(i(Q))}`,
              () => mc(i(Q))
            ]), ie("click", B, () => n(i(Q).id)), j(Ye, B);
          }), j(ae, Me);
        }), _(K), sn(K, (ae) => C(f, ae), () => i(f));
        var Se = x(K, 2), Pe = x(Se, 2), ge = T(Pe), Y = x(ge, 2);
        _(Pe), _(U), sn(U, (ae) => C(u, ae), () => i(u)), fe((ae, xe) => {
          W = Ze(U, 1, "toolbar svelte-1dqac8y", null, W, {
            closing: i(o) === "close",
            opening: i(o) === "open",
            sized: rn.width !== null
          }), me = Mt(U, "", me, {
            width: rn.width !== null ? `${rn.width}px` : null,
            "min-width": rn.width === null && i(h) ? `${i(h)}px` : null
          }), ve = Ze(re, 1, "resize svelte-1dqac8y", null, ve, {
            active: i(l)
          }), ee = Ze(le, 1, "title svelte-1dqac8y", null, ee, {
            under: i(g)
          }), de = Ze(K, 1, "tools svelte-1dqac8y", null, de, {
            "overlay-bar": i(v)
          }), ce(ge, "href", ae), ce(Y, "href", xe);
        }, [
          () => jn("/about.html"),
          () => jn("/license.html")
        ]), ie("pointerdown", U, k), ie("pointerdown", re, y), ie("dblclick", re, () => Ss(null)), ie("pointerdown", ke, (ae) => {
          ae.preventDefault(), ae.currentTarget.setPointerCapture(ae.pointerId), ju(ae.clientX, ae.clientY);
        }), ie("contextmenu", ke, (ae) => ae.preventDefault()), ie("keydown", ke, (ae) => {
          if (ae.key !== "Enter" && ae.key !== " ") return;
          ae.preventDefault();
          const xe = ae.currentTarget.getBoundingClientRect();
          ju(xe.left + xe.width / 2, xe.top + xe.height / 2);
        }), Tn("scroll", K, (ae) => C(g, ae.currentTarget.scrollTop > 0)), ie("click", Se, function(...ae) {
          gg == null ? void 0 : gg.apply(this, ae);
        }), j(N, U);
      };
      Le(M, (N) => {
        rn.shown && N(I);
      });
    }
    fe(() => {
      R = Ze(E, 1, "grip svelte-1dqac8y", null, R, {
        active: i(l),
        open: rn.shown
      }), ce(S, "aria-expanded", rn.shown), ce(S, "title", rn.shown ? "Hide the tools (the tool pie has them all)" : "Show the tools"), ce(S, "aria-label", rn.shown ? "Hide the tools" : "Show the tools"), Z(O, rn.shown ? "\xAB" : "\xBB");
    }), ie("pointerdown", E, A), ie("click", S, function(...N) {
      vo == null ? void 0 : vo.apply(this, N);
    }), j(t, m), kt();
  }
  tn([
    "pointerdown",
    "click",
    "dblclick",
    "contextmenu",
    "keydown"
  ]);
  var bS = ne('<span class="coords svelte-zc36ri"> </span>'), wS = ne('<div data-shake="" aria-live="polite" role="status"><button type="button" class="open svelte-zc36ri" title="Show in the side panel"><span class="message-text svelte-zc36ri"> </span> <!></button></div>');
  function _S(t, e) {
    _t(e, true);
    function n() {
      const k = se.messageIndex;
      k < 0 || (Eh({
        index: k,
        important: se.messageImportant
      }) && Jn.show(k) ? Ds("notice") : Ds("messages"));
    }
    const r = "Welcome to Micropolis.", s = we(() => se.messageIndex >= 0 ? Ns(se.messageIndex) : r), o = we(() => se.messageIndex >= 0 && se.messageX >= 0);
    var l = wS();
    let u;
    var f = T(l), h = T(f), v = T(h, true);
    _(h);
    var g = x(h, 2);
    {
      var y = (k) => {
        var A = bS(), m = T(A);
        _(A), fe(() => Z(m, `(${se.messageX ?? ""}, ${se.messageY ?? ""})`)), j(k, A);
      };
      Le(g, (k) => {
        i(o) && k(y);
      });
    }
    _(f), _(l), fe(() => {
      u = Ze(l, 1, "message-bar svelte-zc36ri", null, u, {
        important: se.messageImportant
      }), f.disabled = se.messageIndex < 0, Z(v, i(s));
    }), ie("click", f, n), j(t, l), kt();
  }
  tn([
    "click"
  ]);
  const bd = [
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
  ], kS = [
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
  ], wd = (t) => bd[t - 1] ?? bd[0], ri = (t) => kS[t - 1] ?? String(t);
  var SS = ne('<div class="zone-panel svelte-149p5rt" data-shake="" role="dialog"><div class="zone-header svelte-149p5rt"><span class="zone-title svelte-149p5rt"> </span> <span class="zone-tile svelte-149p5rt"> </span> <button type="button" class="zone-close svelte-149p5rt">Close</button></div> <dl class="zone-stats svelte-149p5rt"><div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Density</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Land value</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Crime</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Pollution</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Growth</dt> <dd class="svelte-149p5rt"> </dd></div></dl></div>');
  function xS(t, e) {
    _t(e, true);
    const n = we(() => se.zoneStatus);
    function r() {
      se.clearZoneStatus();
    }
    var s = Wn(), o = vt(s);
    {
      var l = (u) => {
        var f = SS(), h = T(f), v = T(h), g = T(v, true);
        _(v);
        var y = x(v, 2), k = T(y);
        _(y);
        var A = x(y, 2);
        _(h);
        var m = x(h, 2), E = T(m), R = x(T(E), 2), S = T(R, true);
        _(R), _(E);
        var O = x(E, 2), M = x(T(O), 2), I = T(M, true);
        _(M), _(O);
        var N = x(O, 2), U = x(T(N), 2), W = T(U, true);
        _(U), _(N);
        var me = x(N, 2), ye = x(T(me), 2), _e2 = T(ye, true);
        _(ye), _(me);
        var re = x(me, 2), ve = x(T(re), 2), le = T(ve, true);
        _(ve), _(re), _(m), _(f), fe((ee, ke, K, de, Se, Pe, ge) => {
          ce(f, "aria-label", `Zone query: ${ee ?? ""}`), Z(g, ke), Z(k, `Tile ${i(n).x ?? ""}, ${i(n).y ?? ""}`), Z(S, K), Z(I, de), Z(W, Se), Z(_e2, Pe), Z(le, ge);
        }, [
          () => wd(i(n).tileCategory),
          () => wd(i(n).tileCategory),
          () => ri(i(n).populationDensity),
          () => ri(i(n).landValue),
          () => ri(i(n).crimeRate),
          () => ri(i(n).pollution),
          () => ri(i(n).growthRate)
        ]), ie("click", A, r), j(u, f);
      };
      Le(o, (u) => {
        i(n).visible && Rt.activeToolId === "query" && u(l);
      });
    }
    j(t, s), kt();
  }
  tn([
    "click"
  ]);
  class TS {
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
    deposit(e, n, r, s, o, l, u = 6) {
      const [f, h] = this.worldToLayer(e, n), v = Math.max(1, u / this.scale), g = v * v, y = Math.max(0, Math.floor(f - v)), k = Math.min(this.width - 1, Math.ceil(f + v)), A = Math.max(0, Math.floor(h - v)), m = Math.min(this.height - 1, Math.ceil(h + v));
      for (let E = A; E <= m; E++) for (let R = y; R <= k; R++) {
        const S = R - f, O = E - h;
        if (S * S + O * O > g) continue;
        const M = 1 - Math.sqrt(S * S + O * O) / v, I = (E * this.width + R) * 4, N = l * M;
        this.data[I] = Math.min(255, this.data[I] + r * N), this.data[I + 1] = Math.min(255, this.data[I + 1] + s * N), this.data[I + 2] = Math.min(255, this.data[I + 2] + o * N), this.data[I + 3] = Math.min(255, this.data[I + 3] + N * 255);
      }
    }
    depositHex(e, n, r, s, o) {
      const l = ES(r);
      this.deposit(e, n, l[0], l[1], l[2], s, o);
    }
    fillFromTileGrid(e, n, r, s, o = 16, l = 16) {
      const u = AS(e, n * r);
      for (let f = 0; f < this.height; f++) for (let h = 0; h < this.width; h++) {
        const v = (h + 0.5) * this.scale / o, g = (f + 0.5) * this.scale / l, y = Math.min(n - 1, Math.max(0, Math.floor(v))), k = Math.min(r - 1, Math.max(0, Math.floor(g))), A = e[k * n + y] ?? 0, m = u > 0 ? A / u : 0, [E, R, S, O] = s(m), M = (f * this.width + h) * 4;
        this.data[M] = E, this.data[M + 1] = R, this.data[M + 2] = S, this.data[M + 3] = O;
      }
    }
    smooth(e = 1) {
      for (let n = 0; n < e; n++) this.diffuse(1);
    }
    step() {
      this.diffuse(this.fade);
    }
    diffuse(e) {
      const { data: n, scratch: r, width: s, height: o, flow: l } = this;
      for (let u = 1; u < o - 1; u++) for (let f = 1; f < s - 1; f++) {
        const h = (u * s + f) * 4;
        for (let v = 0; v < 4; v++) {
          const g = h + v, y = (n[g - 4] + n[g + 4] + n[g - s * 4] + n[g + s * 4] + n[g]) / 5;
          r[g] = Math.min(255, y * l + n[g] * (1 - l) * e);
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
  function ES(t) {
    const e = t.replace("#", ""), n = parseInt(e.length === 3 ? e.split("").map((r) => r + r).join("") : e, 16);
    return [
      n >> 16 & 255,
      n >> 8 & 255,
      n & 255
    ];
  }
  function AS(t, e) {
    let n = 0;
    for (let r = 0; r < e; r++) {
      const s = t[r] ?? 0;
      s > n && (n = s);
    }
    return n;
  }
  const $s = /* @__PURE__ */ new Map();
  function MS(t, e, n, r) {
    let s = $s.get(t);
    return s || (s = {
      layer: new TS(t, {
        worldWidth: e,
        worldHeight: n,
        scale: 2,
        flow: (r == null ? void 0 : r.flow) ?? 0.4,
        fade: (r == null ? void 0 : r.fade) ?? 0.988
      }),
      blend: (r == null ? void 0 : r.blend) ?? "source-over",
      animate: r == null ? void 0 : r.animate
    }, $s.set(t, s)), s.layer;
  }
  function PS(t) {
    var _a2;
    return (_a2 = $s.get(t)) == null ? void 0 : _a2.layer;
  }
  function CS(t, e, n, r = "source-over") {
    const s = e.getCanvas(), o = n.screenToWorldPixel([
      0,
      0
    ]), l = n.screenToWorldPixel([
      n.screenWidth,
      n.screenHeight
    ]), u = Math.max(0, Math.min(o[0], l[0])), f = Math.max(0, Math.min(o[1], l[1])), h = Math.min(e.worldWidth, Math.max(o[0], l[0])), v = Math.min(e.worldHeight, Math.max(o[1], l[1])), g = Math.floor(u / e.scale), y = Math.floor(f / e.scale), k = Math.max(1, Math.ceil((h - u) / e.scale)), A = Math.max(1, Math.ceil((v - f) / e.scale)), [m, E] = n.worldPixelToScreen([
      u,
      f
    ]), [R, S] = n.worldPixelToScreen([
      h,
      v
    ]), O = R - m, M = S - E;
    t.save(), t.globalCompositeOperation = r, t.drawImage(s, g, y, k, A, m, E, O, M), t.restore();
  }
  function RS() {
    for (const t of $s.values()) t.animate && t.layer.step();
  }
  function LS() {
    return [
      ...$s.keys()
    ];
  }
  function IS(t) {
    var _a2;
    return ((_a2 = $s.get(t)) == null ? void 0 : _a2.blend) ?? "source-over";
  }
  var OS = ne('<canvas class="atmospheric-layer-canvas svelte-kh3ffg" aria-hidden="true"></canvas>');
  function FS(t, e) {
    _t(e, true);
    let n = J(null);
    function r() {
      if (!i(n)) return;
      const l = i(n).getContext("2d");
      if (l) {
        l.clearRect(0, 0, i(n).width, i(n).height);
        for (const u of LS()) {
          const f = PS(u);
          f && CS(l, f, e.viewport, IS(u));
        }
      }
    }
    pt(() => {
      e.viewport.panX, e.viewport.panY, e.viewport.zoom, e.viewport.screenWidth, e.viewport.screenHeight, r();
    }), pt(() => {
      i(n) && (i(n).width = e.viewport.screenWidth, i(n).height = e.viewport.screenHeight, r());
    });
    var s = {
      refresh: r
    }, o = OS();
    return sn(o, (l) => C(n, l), () => i(n)), j(t, o), kt(s);
  }
  function NS(t, e) {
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
    for (let o = 0; o < r.length; o++) {
      const l = r[o];
      if (!l || l.frame === 0) continue;
      const u = Hy(e, l.type);
      u && s.push({
        id: `engine-${l.type}-${o}`,
        source: "engine",
        manifestId: u.id,
        packId: e,
        frame: l.frame - 1,
        worldX: l.x + (l.xOffset ?? 0),
        worldY: l.y + (l.yOffset ?? 0),
        xHot: 0,
        yHot: 0
      });
    }
    return s;
  }
  const _d = {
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
  }, DS = 6, BS = 2;
  function Ph(t, e, n, r) {
    const s = [];
    let o = e;
    const l = t.toUpperCase();
    for (const u of l) {
      const f = _d[u] ?? _d[" "];
      for (const h of f) {
        for (const [v, g] of h) s.push({
          x: o + v * r,
          y: n + g * r
        });
        if (s.length > 0) {
          const v = s[s.length - 1];
          s.push({
            x: v.x,
            y: v.y
          });
        }
      }
      o += (DS + BS) * r;
    }
    return s;
  }
  function Ch(t, e) {
    const n = [];
    for (let r = 0; r < t.length - 1; r++) {
      const s = t[r], o = t[r + 1], l = o.x - s.x, u = o.y - s.y, f = Math.hypot(l, u);
      if (f < 0.5) continue;
      const h = Math.atan2(u, l), v = Math.max(1, Math.ceil(f / e));
      for (let g = 0; g < v; g++) {
        const y = g / v;
        n.push({
          x: s.x + l * y,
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
  const US = [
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
  ], $S = "skywriting-smoke", uo = 14, WS = 0.55, zS = 8, HS = 2;
  let Sr = J(false), xr = J(960), Tr = J(320), Ps = J(0), Wc = J("#ff6688"), $r = J(false), Bn = J(null);
  const kd = /* @__PURE__ */ new Set();
  function Rh() {
    const t = se.wasmModule, e = 16;
    return {
      w: ((t == null ? void 0 : t.WORLD_W) ?? 120) * e,
      h: ((t == null ? void 0 : t.WORLD_H) ?? 100) * e
    };
  }
  function VS() {
    const { w: t, h: e } = Rh();
    return MS($S, t, e, {
      animate: true
    });
  }
  function Sd(t, e, n) {
    VS().depositHex(t, e, n, WS, zS);
  }
  function Lh() {
    return C(Sr, !i(Sr)), i(Sr) && C(Bn, null), i(Sr);
  }
  function xd() {
    return i(Sr);
  }
  function jS(t) {
    if (!i(Sr) || t.target instanceof HTMLInputElement || t.target instanceof HTMLTextAreaElement) return false;
    const e = t.key;
    return e === "ArrowLeft" ? (C(xr, i(xr) - uo), C(Ps, Math.PI, true), C($r, true), t.preventDefault(), true) : e === "ArrowRight" ? (C(xr, i(xr) + uo), C(Ps, 0), C($r, true), t.preventDefault(), true) : e === "ArrowUp" ? (C(Tr, i(Tr) - uo), C(Ps, -Math.PI / 2), C($r, true), t.preventDefault(), true) : e === "ArrowDown" ? (C(Tr, i(Tr) + uo), C(Ps, Math.PI / 2), C($r, true), t.preventDefault(), true) : e === " " ? (C($r, true), t.preventDefault(), true) : e.length === 1 && /[a-zA-Z0-9!?.\- ]/.test(e) ? (YS(e), t.preventDefault(), true) : false;
  }
  function qS(t) {
    return i(Sr) ? t.key === " " ? (C($r, false), true) : [
      "ArrowLeft",
      "ArrowRight",
      "ArrowUp",
      "ArrowDown"
    ].includes(t.key) ? (C($r, false), true) : false : false;
  }
  function YS(t) {
    const n = Ph(t, i(xr), i(Tr), 12), r = Ch(n, 4);
    r.length !== 0 && C(Bn, {
      text: t,
      color: i(Wc),
      path: r,
      index: 0
    }, true);
  }
  function Ih(t, e = {}) {
    const { w: n, h: r } = Rh(), s = e.pixelScale ?? 12, o = Ph(t, e.centerWorldX ?? n * 0.15, e.centerWorldY ?? r * 0.2, s), l = Ch(o, 4);
    l.length !== 0 && (C(xr, l[0].x, true), C(Tr, l[0].y, true), C(Bn, {
      text: t,
      color: e.color ?? i(Wc),
      path: l,
      index: 0
    }, true), Oh());
  }
  function GS() {
    if (RS(), i(Sr) && i($r) && Sd(i(xr), i(Tr), i(Wc)), i(Bn)) {
      for (let t = 0; t < HS && i(Bn).index < i(Bn).path.length; t++) {
        const e = i(Bn).path[i(Bn).index];
        i(Bn).index += 1, C(xr, e.x, true), C(Tr, e.y, true), C(Ps, e.heading, true), Sd(e.x, e.y, i(Bn).color);
      }
      i(Bn).index >= i(Bn).path.length && C(Bn, null);
    }
    Oh();
  }
  function Oh() {
    const t = [];
    (i(Sr) || i(Bn)) && t.push({
      id: "skywriting-airplane",
      source: "plugin",
      manifestId: "airplane",
      packId: "classic",
      frame: 2,
      worldX: i(xr),
      worldY: i(Tr),
      heading: i(Ps),
      zIndex: 100
    }), Lv(t);
  }
  function XS() {
    const t = se.cityPop;
    for (const e of US) t >= e.pop && !kd.has(e.pop) && (kd.add(e.pop), Ih(e.message, {
      color: e.color
    }));
  }
  var KS = ne("<!> <!>", 1), JS = ne('<div class="software-sprite-layer svelte-ulsoaj" aria-hidden="true"><!></div>');
  function QS(t, e) {
    _t(e, true);
    let n = At(e, "simulator", 3, null), r = At(e, "draw", 3, true), s = J(null);
    const o = we(ki), l = we(() => e.getViewport() ?? null);
    function u() {
      var _a2, _b2;
      const k = ((_a2 = n()) == null ? void 0 : _a2.micropolis) ?? null;
      k && Rv(NS(k, "classic")), XS(), GS(), (_b2 = i(s)) == null ? void 0 : _b2.refresh();
    }
    function f(k) {
      if (k.key === "`" || k.key === "F9") {
        const A = Lh();
        console.info(`Skywriting pilot: ${A ? "ON" : "OFF"} (arrows + space = smoke, type letters to paint)`), k.preventDefault();
        return;
      }
      xd() && jS(k);
    }
    function h(k) {
      xd() && qS(k);
    }
    pt(() => {
      se.cityPop, se.mapRevision, u();
    }), pt(() => {
      if (typeof requestAnimationFrame > "u") return;
      let k = 0;
      const A = () => {
        u(), k = requestAnimationFrame(A);
      };
      return k = requestAnimationFrame(A), () => cancelAnimationFrame(k);
    });
    var v = JS();
    Tn("keydown", Hr, f), Tn("keyup", Hr, h);
    var g = T(v);
    {
      var y = (k) => {
        var A = KS(), m = vt(A);
        sn(FS(m, {
          get viewport() {
            return i(l);
          }
        }), (S) => C(s, S, true), () => i(s));
        var E = x(m, 2);
        {
          var R = (S) => {
            var O = Wn(), M = vt(O);
            rt(M, 17, () => i(o), (I) => I.id, (I, N) => {
              Ah(I, {
                get instance() {
                  return i(N);
                },
                get viewport() {
                  return i(l);
                }
              });
            }), j(S, O);
          };
          Le(E, (S) => {
            r() && S(R);
          });
        }
        j(k, A);
      };
      Le(g, (k) => {
        i(l) && k(y);
      });
    }
    _(v), j(t, v), kt();
  }
  var ZS = ne("<div></div>"), e2 = ne('<div class="cursor-label svelte-fhhs4o"> </div>'), t2 = ne('<div class="cursor-avatar svelte-fhhs4o" aria-hidden="true"></div>'), n2 = ne("<!> <!> <!>", 1), r2 = ne('<div class="cursor-layer-root" aria-hidden="true"></div>'), s2 = ne('<div class="cursor-layer-dev svelte-fhhs4o" aria-hidden="true"></div>'), i2 = ne("<!> <!>", 1);
  function o2(t, e) {
    _t(e, true);
    let n = At(e, "backend", 3, "dom"), r = At(e, "presences", 19, () => []), s = At(e, "dev", 3, false), o = At(e, "domFrameRects", 19, () => ({}));
    const l = we(() => n() === "webgpu" || n() === "both"), u = we(() => n() === "dom" || n() === "svg" || n() === "both");
    pt(() => {
      i(l) && e.sink && e.sink.setPresences(r());
    });
    const f = It(nv()), h = we(() => r().filter((I) => {
      var _a2;
      return I.visible ? (((_a2 = I.representations.dom) == null ? void 0 : _a2.length) ?? 0) > 0 ? true : i(u) && I.anchorSpace === "world-tile" : false;
    }));
    function v(I) {
      var _a2;
      const N = I.playerId, U = [];
      return I.anchorSpace === "world-tile" && U.push(`editing-tool-cursor/${N}/inner/bounds`, `editing-tool-cursor/${N}/outer/bounds`), (I.anchorSpace === "screen" || ((_a2 = I.avatar) == null ? void 0 : _a2.attachTo) === "pointer") && U.push(`pointer-cursors/${N}/hotspot/point`), I.avatar && U.push(`player-avatars/${N}/icon/bounds`), U;
    }
    function g() {
      return [
        ...new Set(r().flatMap((I) => v(I)))
      ];
    }
    function y(I) {
      return I.representations.dom ?? [];
    }
    function k() {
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
    function A() {
      if (!i(l) || !e.stage) return;
      const I = k();
      Object.keys(I).length > 0 && e.stage.measureWrite({
        op: "write",
        schema_version: 1,
        patches: I
      }), e.stage.render();
      const N = g();
      if (N.length > 0) {
        const U = e.stage.measurePatch(N, f.frame);
        tv(f, U);
      }
    }
    function m(I) {
      return f.values[I];
    }
    pt(() => {
      r(), e.localPointer, A();
    });
    var E = i2(), R = vt(E);
    {
      var S = (I) => {
        var N = r2();
        rt(N, 21, () => i(h), (U) => U.playerId, (U, W) => {
          var me = n2(), ye = vt(me);
          {
            var _e2 = (Se) => {
              const Pe = we(() => o()[i(W).playerId]), ge = we(() => m(`editing-tool-cursor/${i(W).playerId}/outer/bounds`));
              var Y = Wn(), ae = vt(Y);
              {
                var xe = (Me) => {
                  const ue = we(() => i(Pe) ?? i(ge).bounds);
                  var Fe = ZS();
                  let je;
                  fe(() => {
                    je = Ze(Fe, 1, "cursor-tool-frame svelte-fhhs4o", null, je, {
                      local: i(W).local
                    }), Mt(Fe, `left:${i(ue).x ?? ""}px; top:${i(ue).y ?? ""}px; width:${i(ue).w ?? ""}px; height:${i(ue).h ?? ""}px;`);
                  }), j(Me, Fe);
                };
                Le(ae, (Me) => {
                  var _a2;
                  (i(Pe) || ((_a2 = i(ge)) == null ? void 0 : _a2.bounds)) && Me(xe);
                });
              }
              j(Se, Y);
            }, re = we(() => y(i(W)).includes("label") || y(i(W)).length === 0 && i(W).anchorSpace === "world-tile");
            Le(ye, (Se) => {
              i(re) && Se(_e2);
            });
          }
          var ve = x(ye, 2);
          {
            var le = (Se) => {
              const Pe = we(() => m(`editing-tool-cursor/${i(W).playerId}/outer/bounds`));
              var ge = Wn(), Y = vt(ge);
              {
                var ae = (xe) => {
                  var Me = e2(), ue = T(Me, true);
                  _(Me), fe(() => {
                    Mt(Me, `left:${i(Pe).bounds.x ?? ""}px; top:${i(Pe).bounds.y + i(Pe).bounds.h}px;`), Z(ue, i(W).toolId);
                  }), j(xe, Me);
                };
                Le(Y, (xe) => {
                  var _a2;
                  ((_a2 = i(Pe)) == null ? void 0 : _a2.bounds) && xe(ae);
                });
              }
              j(Se, ge);
            }, ee = we(() => y(i(W)).includes("label"));
            Le(ve, (Se) => {
              i(ee) && Se(le);
            });
          }
          var ke = x(ve, 2);
          {
            var K = (Se) => {
              const Pe = we(() => m(`player-avatars/${i(W).playerId}/icon/bounds`));
              var ge = Wn(), Y = vt(ge);
              {
                var ae = (xe) => {
                  var Me = t2();
                  fe(() => Mt(Me, `left:${i(Pe).bounds.x ?? ""}px; top:${i(Pe).bounds.y ?? ""}px; width:${i(Pe).bounds.w ?? ""}px; height:${i(Pe).bounds.h ?? ""}px;`)), j(xe, Me);
                };
                Le(Y, (xe) => {
                  var _a2;
                  ((_a2 = i(Pe)) == null ? void 0 : _a2.bounds) && xe(ae);
                });
              }
              j(Se, ge);
            }, de = we(() => y(i(W)).includes("avatar") && i(W).avatar);
            Le(ke, (Se) => {
              i(de) && Se(K);
            });
          }
          j(U, me);
        }), _(N), j(I, N);
      };
      Le(R, (I) => {
        i(u) && I(S);
      });
    }
    var O = x(R, 2);
    {
      var M = (I) => {
        var N = s2();
        fe(() => Mt(N, `left:${e.localPointer.x ?? ""}px; top:${e.localPointer.y ?? ""}px;`)), j(I, N);
      };
      Le(O, (I) => {
        s() && e.localPointer && !e.stage && I(M);
      });
    }
    j(t, E), kt();
  }
  const Zl = "SNAPSHOT.yml", ec = "programs/micropolis/city.mop", Fh = "programs/micropolis/city.yml", Td = new TextEncoder(), Ed = new TextDecoder();
  function a2(t, e, n, r = {}, s = "micropolis") {
    const o = {
      format: "snapshot",
      version: 1,
      id: s,
      requires: {
        program: "micropolis"
      },
      cycles: n
    }, l = {
      name: e.cityName,
      ...r
    };
    return {
      cycles: n,
      files: [
        [
          Zl,
          Td.encode(Kl(o))
        ],
        [
          ec,
          yo(t, e)
        ],
        [
          Fh,
          Td.encode(Kl(l))
        ]
      ]
    };
  }
  function l2(t, e, n) {
    var _a2;
    const r = (h) => {
      var _a3;
      return (_a3 = n.find(([v]) => v === h)) == null ? void 0 : _a3[1];
    }, s = r(Zl);
    if (!s) throw new Error(`a snapshot has ${Zl}`);
    const o = Is(Ed.decode(s));
    if ((o == null ? void 0 : o.format) !== "snapshot" || o.version !== 1 || ((_a2 = o.requires) == null ? void 0 : _a2.program) !== "micropolis") throw new Error("not a Micropolis snapshot");
    const l = r(ec);
    if (!l) throw new Error(`the snapshot has no ${ec}`);
    if (!Hl(t, e, l)) throw new Error("the engine could not load the snapshot's city");
    const u = r(Fh), f = u ? Is(Ed.decode(u)) : {};
    return f.name && e.setCityName(f.name), {
      header: o,
      sidecar: f
    };
  }
  function c2(t, e, n, r) {
    const s = {
      take() {
        const o = r.get();
        return a2(t.micropolisengine, t.micropolis, t.ticks, {
          ...o ? {
            view: o
          } : {},
          tool: r.tool(),
          speed: t.speed.id,
          paused: t.paused,
          ...u2()
        });
      },
      put(o) {
        const l = o instanceof Map ? [
          ...o
        ] : o, { header: u, sidecar: f } = l2(t.micropolisengine, t.micropolis, l);
        return t.ticks = u.cycles, f.view && r.set(f.view), f.speed && t.setSpeed(Ws(f.speed)), f.ui && Th({
          ui: f.ui
        }), t.syncMapViews(), t.render(), f;
      },
      commands: e,
      log: n,
      ticks: () => t.ticks,
      onMessage(o) {
        return se.onCityMessage((l) => o({
          ...l,
          month: l.month + 1,
          text: Ns(l.index)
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
        const l = t.micropolis;
        l.seedRandom(o), l.loadCity(t.cityFileName), l.seedRandom(o), l.speedCycle = 0, l.simLoops = 0, t.ticks = 0, t.syncMapViews(), t.drawViews();
      },
      step(o) {
        var _a2;
        const l = t.micropolis, u = l.simPaused;
        l.simPaused = false, l.setSpeed(t.speed.engineSpeed), l.setPasses(t.speed.passes);
        for (let f = 0; f < o; f++) t.ticks % (((_a2 = t.speed) == null ? void 0 : _a2.every) ?? 1) === 0 && l.simTick(), t.ticks += 1, l.animateTiles();
        l.simPaused = u, t.syncMapViews(), t.drawViews();
      }
    };
    return globalThis.micropolisPort = s, f2(s), s;
  }
  function u2() {
    const { ui: t, messages: e } = Ql("", "snapshot");
    return {
      ui: t,
      messages: e
    };
  }
  function d2(t) {
    try {
      const { hostname: e, protocol: n } = new URL(t);
      return e === "localhost" || e === "127.0.0.1" ? true : n === "https:" && (e === "hyperties.org" || e.endsWith(".hyperties.org"));
    } catch {
      return false;
    }
  }
  let Ad = false, Md = false;
  function f2(t) {
    typeof window > "u" || Ad || (Ad = true, window.addEventListener("message", async (e) => {
      const n = e.data;
      if (!n || n.micropolis !== "call" || !d2(e.origin) || !e.source) return;
      const r = (s) => e.source.postMessage({
        micropolis: "reply",
        id: n.id,
        ...s
      }, e.origin);
      !Md && e.source === window.parent && (Md = true, t.onMessage((s) => window.parent.postMessage({
        micropolis: "event",
        kind: "message",
        message: s
      }, e.origin)));
      try {
        const s = Array.isArray(n.args) ? n.args : [];
        let o;
        if (n.method === "take") o = t.take();
        else if (n.method === "put") o = t.put(s[0]);
        else if (n.method === "ticks") o = t.ticks();
        else if (n.method === "stats") o = t.stats();
        else if (n.method === "restart") o = t.restart(Number(s[0] ?? 1));
        else if (n.method === "step") o = t.step(Number(s[0] ?? 1));
        else if (n.method === "dispatch") o = await t.commands.dispatch(String(s[0]), {
          source: "panel",
          ...s[1] ?? {}
        });
        else throw new Error(`no such call: ${n.method}`);
        r({
          ok: true,
          result: structuredClone(o)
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
  var h2 = ne('<div class="view-container svelte-1cyu9st" role="application" aria-label="Micropolis"><!> <div class="play-main svelte-1cyu9st"><div class="map-stack svelte-1cyu9st"><!> <!> <!> <!> <!> <!> <!></div> <!></div> <!> <!> <!></div>');
  M2 = function(t, e) {
    _t(e, true);
    let n = null, r = J(null), s = null, o = J(false);
    const l = l0();
    let u = J(null), f = J(false);
    pt(() => {
      const ue = () => C(f, !!document.pointerLockElement);
      return document.addEventListener("pointerlockchange", ue), () => document.removeEventListener("pointerlockchange", ue);
    });
    const h = we(() => {
      var _a2;
      return Wr.open > 0 && (((_a2 = i(r)) == null ? void 0 : _a2.drawsPointer()) ?? false);
    });
    pt(() => {
      if (i(u)) return Wo();
    }), pt(() => {
      var _a2;
      (_a2 = i(r)) == null ? void 0 : _a2.liftPointer(i(h)), document.body.classList.toggle("pointer-lifted", i(h));
    });
    function v(ue, Fe) {
      C(u, {
        x: ue,
        y: Fe
      }, true);
    }
    Vu(v);
    function g(ue, Fe) {
      Oo(), typeof (Fe == null ? void 0 : Fe.action) == "string" && Rt.setActiveTool(Fe.action), C(u, null);
    }
    function y() {
      Fo(), C(u, null);
    }
    function k(ue) {
      const Fe = ue.target;
      if (!Fe || Fe.tagName === "CANVAS" || Fe.isContentEditable || Fe.tagName === "TEXTAREA" || Fe.tagName === "SELECT") return true;
      if (Fe.tagName === "INPUT") {
        const je = Fe.type;
        if (![
          "range",
          "checkbox",
          "radio",
          "button",
          "submit",
          "reset"
        ].includes(je) || je === "range" && /^(Arrow|Page|Home|End)/.test(ue.key)) return true;
      }
      return !!((ue.key === " " || ue.key === "Enter") && Fe.closest('input, button, [role="button"], a'));
    }
    function A(ue) {
      var _a2;
      ue.defaultPrevented || k(ue) || !il() || ((_a2 = i(r)) == null ? void 0 : _a2.onkeydown(ue));
    }
    function m(ue) {
      var _a2, _b2;
      ((_a2 = ue.target) == null ? void 0 : _a2.tagName) === "CANVAS" || !il() || ((_b2 = i(r)) == null ? void 0 : _b2.onkeyup(ue));
    }
    pt(() => Ub((ue) => {
      se.shakeFor(ue), ue <= 0 && wg();
    })), pt(() => Bb(bg)), pt(() => se.onCityReplaced(() => Rb(se.simulator)));
    let E = J(null);
    pt(() => {
      const ue = se.quake;
      if (!(!ue.strength || !i(E))) return xb(i(E), ue.strength, ue.at);
    });
    function R(ue) {
      var _a2;
      ((_a2 = ue.target) == null ? void 0 : _a2.closest('input:not([type=range]):not([type=checkbox]):not([type=radio]), textarea, [contenteditable="true"]')) || ue.preventDefault();
    }
    function S() {
      var _a2;
      return ((_a2 = i(r)) == null ? void 0 : _a2.getMapViewport()) ?? null;
    }
    const O = "local", M = we(() => {
      Rt.toolRevision, Rt.hoverRevision;
      const ue = Rt.hoverTile, Fe = Rt.activeToolId;
      if (!ue) return [];
      const je = Lo(ue[0], ue[1], Fe);
      return [
        {
          playerId: O,
          local: true,
          toolId: Fe,
          anchorSpace: "world-tile",
          visible: true,
          tile: je,
          rimPolicy: "fat",
          representations: {
            dom: []
          }
        }
      ];
    }), I = we(() => {
      var _a2, _b2;
      se.mapCameraRevision, Rt.toolRevision, Rt.hoverRevision;
      const ue = Rt.hoverTile, Fe = Rt.activeToolId, je = (_b2 = (_a2 = i(r)) == null ? void 0 : _a2.getMapViewport) == null ? void 0 : _b2.call(_a2);
      if (!ue || !je || je.screenWidth <= 0 || je.screenHeight <= 0) return {};
      const Ye = Lo(ue[0], ue[1], Fe), Q = $v(je, Ye.x, Ye.y, Ye.w, Ye.h);
      return Q.w <= 0 || Q.h <= 0 ? {} : {
        [O]: Q
      };
    });
    let N = null, U = null;
    Pr(async () => {
      var _a2;
      if (console.log("MicropolisView: onMount: initializing micropolisengine..."), N = hg(), U = Sw(), s = () => {
        var _a3, _b2;
        (_b2 = (_a3 = i(r)) == null ? void 0 : _a3.render) == null ? void 0 : _b2.call(_a3);
      }, n = await $m(se.engineCallback, s), se.attach(n), n.setPaused(true), n.syncMapViews(), await i(r).initialize(n), C(o, ((_a2 = i(r)) == null ? void 0 : _a2.drawsOverlays()) ?? false, true), c2(n, jt, cb, {
        get: () => {
          var _a3;
          return ((_a3 = i(r)) == null ? void 0 : _a3.getView()) ?? null;
        },
        set: (ue) => {
          var _a3;
          return (_a3 = i(r)) == null ? void 0 : _a3.setView(ue);
        },
        tool: () => Rt.activeToolId
      }), n.setPaused(false), console.log("MicropolisView: onMount:", "micropolisSimulator:", n), typeof window < "u") {
        const ue = window;
        ue.micropolisSkywrite = Ih, ue.micropolisSkyPilot = Lh;
      }
    }), tc(() => {
      console.log("MicropolisView: onDestroy"), N == null ? void 0 : N(), U == null ? void 0 : U(), se.registerMapPan(null), se.registerMapCamera(null), Vu(null), se.registerEarthquake(null), se.detach(), Wm(s || void 0);
    });
    var W = h2();
    Tn("keydown", Hr, A), Tn("keyup", Hr, m);
    var me = T(W);
    yS(me, {});
    var ye = x(me, 2), _e2 = T(ye), re = T(_e2);
    sn(ew(re, {
      onpie: v
    }), (ue) => C(r, ue, true), () => i(r));
    var ve = x(re, 2);
    {
      let ue = we(() => !i(o));
      QS(ve, {
        getViewport: S,
        get simulator() {
          return n;
        },
        get draw() {
          return i(ue);
        }
      });
    }
    var le = x(ve, 2);
    {
      var ee = (ue) => {
        o2(ue, {
          backend: "dom",
          get presences() {
            return i(M);
          },
          get domFrameRects() {
            return i(I);
          }
        });
      };
      Le(le, (ue) => {
        i(o) || ue(ee);
      });
    }
    var ke = x(le, 2);
    Mw(ke, {});
    var K = x(ke, 2);
    xS(K, {});
    var de = x(K, 2);
    Iw(de, {});
    var Se = x(de, 2);
    {
      var Pe = (ue) => {
        $o(ue, {
          get pie() {
            return l;
          },
          get at() {
            return i(u);
          },
          pressed: true,
          get lock() {
            return zo;
          },
          onchoose: g,
          oncancel: y,
          onhighlight: (Fe, je) => Io(je)
        });
      };
      Le(Se, (ue) => {
        i(u) && ue(Pe);
      });
    }
    _(_e2);
    var ge = x(_e2, 2);
    _S(ge, {}), _(ye);
    var Y = x(ye, 2);
    dS(Y, {});
    var ae = x(Y, 2);
    u0(ae, {});
    var xe = x(ae, 2);
    {
      var Me = (ue) => {
        {
          let Fe = we(() => ({
            x: Wr.x,
            y: Wr.y
          }));
          a0(ue, {
            get rows() {
              return ka.rows;
            },
            get hotX() {
              return ka.hotX;
            },
            get hotY() {
              return ka.hotY;
            },
            get at() {
              return i(Fe);
            }
          });
        }
      };
      Le(xe, (ue) => {
        i(h) && !i(f) && ue(Me);
      });
    }
    _(W), sn(W, (ue) => C(E, ue), () => i(E)), Tn("dragstart", W, (ue) => ue.preventDefault()), ie("contextmenu", W, R), j(t, W), kt();
  };
  tn([
    "contextmenu"
  ]);
})();
export {
  M2 as M,
  __tla
};
