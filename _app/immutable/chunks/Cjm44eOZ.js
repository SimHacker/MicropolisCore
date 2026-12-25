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
import { d as dm, a as H, f as Z, c as Hn, e as fr, t as du } from "./B2n41Y6H.js";
import { o as Lr, a as sc } from "./BDiDAp2H.js";
import { aX as hm, U as fm, h as Ds, d as pm, q as Fd, v as br, u as Nd, G as mm, aY as gm, aP as vm, aZ as ym, a_ as bm, a$ as wm, b0 as Dd, Q as zr, Y as hu, b1 as _m, r as _, b as km, m as Sm, aw as Si, a8 as K, ae as qt, w as i, a9 as R, b2 as Qt, p as Et, B as mt, f as wt, a as At, t as fe, s as E, c as A, x as be, aL as cn, b3 as Yr, b4 as _a, y as al, ak as xm } from "./CA2ViqGK.js";
import { d as un, a as re, e as En, s as X } from "./nlfkhrBh.js";
import { B as Tm, i as Ie } from "./qttXzvwW.js";
import { b as hn } from "./CWS0aOqh.js";
import { _ as Em, p as Lt, c as Am } from "./wQEP9J7G.js";
import { t as Mm, s as Qe, c as vr } from "./B0Vp23SB.js";
import { D as Pm, C as fu, c as Cm, t as Gi, p as Rm, a as Lm, d as Im, r as Om, b as Fm, P as ka } from "./BtSAfBMJ.js";
import { s as ce, r as It, a as Rn, b as Ln } from "./D-ZxpiCb.js";
import { e as Ze, i as di } from "./98dOq9ol.js";
import { i as ic } from "./PcqeKypV.js";
let VS;
let __tla = (async () => {
  var _e, _t;
  const Nm = Symbol("NaN");
  function Dm(n, e, t) {
    Ds && pm();
    var r = new Tm(n), s = !hm();
    fm(() => {
      var o = e();
      o !== o && (o = Nm), s && o !== null && typeof o == "object" && (o = {}), r.ensure(o, t);
    });
  }
  function qn(n, e, t) {
    Fd(() => {
      var r = br(() => e(n, t == null ? void 0 : t()) || {});
      if (t && (r == null ? void 0 : r.update)) {
        var s = false, o = {};
        Nd(() => {
          var l = t();
          mm(l), s && gm(o, l) && (o = l, r.update(l));
        }), s = true;
      }
      if (r == null ? void 0 : r.destroy) return () => r.destroy();
    });
  }
  function Sa(n, e = {}, t, r) {
    for (var s in t) {
      var o = t[s];
      e[s] !== o && (t[s] == null ? n.style.removeProperty(s) : n.style.setProperty(s, o, r));
    }
  }
  function Ut(n, e, t, r) {
    var s = n.__style;
    if (Ds || s !== e) {
      var o = Mm(e, r);
      (!Ds || o !== n.getAttribute("style")) && (o == null ? n.removeAttribute("style") : n.style.cssText = o), n.__style = e;
    } else r && (Array.isArray(r) ? (Sa(n, t == null ? void 0 : t[0], r[0]), Sa(n, t == null ? void 0 : t[1], r[1], "important")) : Sa(n, t, r));
    return r;
  }
  function jr(n, e, t = false) {
    if (n.multiple) {
      if (e == null) return;
      if (!ym(e)) return bm();
      for (var r of n.options) r.selected = e.includes(hi(r));
      return;
    }
    for (r of n.options) {
      var s = hi(r);
      if (wm(s, e)) {
        r.selected = true;
        return;
      }
    }
    (!t || e !== void 0) && (n.selectedIndex = -1);
  }
  function cs(n) {
    var e = new MutationObserver(() => {
      jr(n, n.__value);
    });
    e.observe(n, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: [
        "value"
      ]
    }), vm(() => {
      e.disconnect();
    });
  }
  function Bm(n, e, t = e) {
    var r = /* @__PURE__ */ new WeakSet(), s = true;
    Dd(n, "change", (o) => {
      var l = o ? "[selected]" : ":checked", u;
      if (n.multiple) u = [].map.call(n.querySelectorAll(l), hi);
      else {
        var h = n.querySelector(l) ?? n.querySelector("option:not([disabled])");
        u = h && hi(h);
      }
      t(u), n.__value = u, zr !== null && r.add(zr);
    }), Fd(() => {
      var o = e();
      if (n === document.activeElement) {
        var l = zr;
        if (r.has(l)) return;
      }
      if (jr(n, o, s), s && o === void 0) {
        var u = n.querySelector(":checked");
        u !== null && (o = hi(u), t(o));
      }
      n.__value = o, s = false;
    }), cs(n);
  }
  function hi(n) {
    return "__value" in n ? n.__value : n.value;
  }
  let xa = null;
  function $m() {
    var _a2, _b2;
    if (xa === null) {
      var n = Sm("select");
      n.innerHTML = dm("<option><span>t</span></option>"), xa = ((_b2 = (_a2 = n.firstChild) == null ? void 0 : _a2.firstChild) == null ? void 0 : _b2.nodeType) === 1;
    }
    return xa;
  }
  function Um(n, e) {
    var t = Ds;
    $m() || (hu(false), n.textContent = "", n.append(_m("")));
    try {
      e();
    } finally {
      t && (Ds ? _(n) : (hu(true), km(n)));
    }
  }
  function Bd(n, e, t = e) {
    var r = /* @__PURE__ */ new WeakSet();
    Dd(n, "input", async (s) => {
      var o = s ? n.defaultValue : n.value;
      if (o = Ta(n) ? Ea(o) : o, t(o), zr !== null && r.add(zr), await Si(), o !== (o = e())) {
        var l = n.selectionStart, u = n.selectionEnd, h = n.value.length;
        if (n.value = o ?? "", u !== null) {
          var f = n.value.length;
          l === u && u === h && f > h ? (n.selectionStart = f, n.selectionEnd = f) : (n.selectionStart = l, n.selectionEnd = Math.min(u, f));
        }
      }
    }), (Ds && n.defaultValue !== n.value || br(e) == null && n.value) && (t(Ta(n) ? Ea(n.value) : n.value), zr !== null && r.add(zr)), Nd(() => {
      var s = e();
      if (n === document.activeElement) {
        var o = zr;
        if (r.has(o)) return;
      }
      Ta(n) && s === Ea(n.value) || n.type === "date" && !s && !n.value || s !== n.value && (n.value = s ?? "");
    });
  }
  function Ta(n) {
    var e = n.type;
    return e === "number" || e === "range";
  }
  function Ea(n) {
    return n === "" ? null : +n;
  }
  const hr = [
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
  function Hs(n) {
    return hr.find((e) => e.id === n) ?? hr.find((e) => e.id === Yo);
  }
  function $d(n) {
    const e = n.engineSpeed === 3 ? 1 : n.engineSpeed === 2 ? 0.3333333333333333 : 0.2;
    return n.ticksPerSecond * n.passes * e / (n.every ?? 1);
  }
  async function Wm(n = {}) {
    var _a2, _b2, _c2, _d2, _e3, _f2;
    var e;
    (function() {
      var _a3;
      function a(z) {
        z = z.split("-")[0];
        for (var ke = z.split(".").slice(0, 3); ke.length < 3; ) ke.push("00");
        return ke = ke.map((Le, Ve, He) => Le.padStart(2, "0")), ke.join("");
      }
      var c = (z) => [
        z / 1e4 | 0,
        (z / 100 | 0) % 100,
        z % 100
      ].join("."), d = 2147483647, p = typeof process < "u" && ((_a3 = process.versions) == null ? void 0 : _a3.node) ? a(process.versions.node) : d;
      if (p < 180300) throw new Error(`This emscripten-generated code requires node v${c(180300)} (detected v${c(p)})`);
      var w = typeof navigator < "u" && navigator.userAgent;
      if (w) {
        var P = w.includes("Safari/") && !w.includes("Chrome/") && w.match(/Version\/(\d+\.?\d*\.?\d*)/) ? a(w.match(/Version\/(\d+\.?\d*\.?\d*)/)[1]) : d;
        if (P < 15e4) throw new Error(`This emscripten-generated code requires Safari v${c(15e4)} (detected v${P})`);
        var I = w.match(/Firefox\/(\d+(?:\.\d+)?)/) ? parseFloat(w.match(/Firefox\/(\d+(?:\.\d+)?)/)[1]) : d;
        if (I < 79) throw new Error(`This emscripten-generated code requires Firefox v79 (detected v${I})`);
        var B = w.match(/Chrome\/(\d+(?:\.\d+)?)/) ? parseFloat(w.match(/Chrome\/(\d+(?:\.\d+)?)/)[1]) : d;
        if (B < 85) throw new Error(`This emscripten-generated code requires Chrome v85 (detected v${B})`);
      }
    })();
    var t = n, r = !!globalThis.window, s = !!globalThis.WorkerGlobalScope, o = ((_b2 = (_a2 = globalThis.process) == null ? void 0 : _a2.versions) == null ? void 0 : _b2.node) && ((_c2 = globalThis.process) == null ? void 0 : _c2.type) != "renderer", l = !r && !o && !s;
    if (o) {
      const { createRequire: a } = await Em(async () => {
        const { createRequire: c } = await import("./98dOq9ol.js").then((d) => d._);
        return {
          createRequire: c
        };
      }, __vite__mapDeps([0,1]), import.meta.url);
      var u = a(import.meta.url);
    }
    t.expectedDataFileDownloads || (t.expectedDataFileDownloads = 0), t.expectedDataFileDownloads++, (() => {
      var a = typeof ENVIRONMENT_IS_PTHREAD < "u" && ENVIRONMENT_IS_PTHREAD, c = typeof ENVIRONMENT_IS_WASM_WORKER < "u" && ENVIRONMENT_IS_WASM_WORKER;
      if (a || c) return;
      var d = globalThis.process && globalThis.process.versions && globalThis.process.versions.node && globalThis.process.type != "renderer";
      async function p(w) {
        typeof window == "object" ? window.encodeURIComponent(window.location.pathname.substring(0, window.location.pathname.lastIndexOf("/")) + "/") : typeof process > "u" && typeof location < "u" && encodeURIComponent(location.pathname.substring(0, location.pathname.lastIndexOf("/")) + "/");
        var P = "build/micropolisengine.data", I = "micropolisengine.data", B = t.locateFile ? t.locateFile(I, "") : I, z = w.remote_package_size;
        async function ke(Fe, rt) {
          if (d) {
            var bt = u("fs").readFileSync(Fe);
            return new Uint8Array(bt).buffer;
          }
          t.dataFileDownloads || (t.dataFileDownloads = {});
          try {
            var jt = await fetch(Fe);
          } catch (lr) {
            throw new Error(`Network Error: ${Fe}`, {
              e: lr
            });
          }
          if (!jt.ok) throw new Error(`${jt.status}: ${jt.url}`);
          const $t = [], Jt = jt.headers, on = Number(Jt.get("Content-Length") || rt);
          let _n = 0;
          t.setStatus && t.setStatus("Downloading data...");
          const $n = jt.body.getReader();
          for (; ; ) {
            var { done: ln, value: bs } = await $n.read();
            if (ln) break;
            $t.push(bs), _n += bs.length, t.dataFileDownloads[Fe] = {
              loaded: _n,
              total: on
            };
            let lr = 0, Yi = 0;
            for (const uu of Object.values(t.dataFileDownloads)) lr += uu.loaded, Yi += uu.total;
            t.setStatus && t.setStatus(`Downloading data... (${lr}/${Yi})`);
          }
          const Js = new Uint8Array($t.map((lr) => lr.length).reduce((lr, Yi) => lr + Yi, 0));
          let cu = 0;
          for (const lr of $t) Js.set(lr, cu), cu += lr.length;
          return Js.buffer;
        }
        var Le, Ve = t.getPreloadedPackage && t.getPreloadedPackage(B, z);
        Ve || (Le = ke(B, z));
        async function He(Fe) {
          function rt(Jt, on) {
            if (!Jt) throw new Error(on);
          }
          Fe.FS_createPath("/", "cities", true, true);
          for (var bt of w.files) {
            var jt = bt.filename;
            Fe.addRunDependency(`fp ${jt}`);
          }
          async function $t(Jt) {
            rt(Jt, "Loading data file failed."), rt(Jt.constructor.name === ArrayBuffer.name, "bad input to processPackageData " + Jt.constructor.name);
            var on = new Uint8Array(Jt);
            for (var _n of w.files) {
              var $n = _n.filename, ln = on.subarray(_n.start, _n.end);
              Fe.FS_createDataFile($n, null, ln, true, true, true), Fe.removeRunDependency(`fp ${$n}`);
            }
            Fe.removeRunDependency("datafile_build/micropolisengine.data");
          }
          Fe.addRunDependency("datafile_build/micropolisengine.data"), Fe.preloadResults || (Fe.preloadResults = {}), Fe.preloadResults[P] = {
            fromCache: false
          }, Ve || (Ve = await Le), $t(Ve);
        }
        t.calledRun ? He(t) : (t.preRun || (t.preRun = []), t.preRun.push(He));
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
    h.forEach((a) => {
      if (t.preRun.indexOf(a) < 0) throw "All preRun tasks that exist before user pre-js code should remain after; did you replace Module or modify Module.preRun?";
    });
    var f = (a, c) => {
      throw c;
    }, g = import.meta.url, v = "";
    function y(a) {
      return t.locateFile ? t.locateFile(a, v) : v + a;
    }
    var x, T;
    if (o) {
      if (!(((_e3 = (_d2 = globalThis.process) == null ? void 0 : _d2.versions) == null ? void 0 : _e3.node) && ((_f2 = globalThis.process) == null ? void 0 : _f2.type) != "renderer")) throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");
      var m = u("node:fs");
      g.startsWith("file:") && (v = u("node:path").dirname(u("node:url").fileURLToPath(g)) + "/"), T = (c) => {
        c = F(c) ? new URL(c) : c;
        var d = m.readFileSync(c);
        return M(Buffer.isBuffer(d)), d;
      }, x = async (c, d = true) => {
        c = F(c) ? new URL(c) : c;
        var p = m.readFileSync(c, d ? void 0 : "utf8");
        return M(d ? Buffer.isBuffer(p) : typeof p == "string"), p;
      }, process.argv.length > 1 && process.argv[1].replace(/\\/g, "/"), process.argv.slice(2), f = (c, d) => {
        throw process.exitCode = c, d;
      };
    } else if (!l) if (r || s) {
      try {
        v = new URL(".", g).href;
      } catch {
      }
      if (!(globalThis.window || globalThis.WorkerGlobalScope)) throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");
      s && (T = (a) => {
        var c = new XMLHttpRequest();
        return c.open("GET", a, false), c.responseType = "arraybuffer", c.send(null), new Uint8Array(c.response);
      }), x = async (a) => {
        M(!F(a), "readAsync does not work with file:// URLs");
        var c = await fetch(a, {
          credentials: "same-origin"
        });
        if (c.ok) return c.arrayBuffer();
        throw new Error(c.status + " : " + c.url);
      };
    } else throw new Error("environment detection error");
    var k = console.log.bind(console), C = console.error.bind(console);
    M(!l, "shell environment detected but not enabled at build time.  Add `shell` to `-sENVIRONMENT` to enable.");
    var S;
    globalThis.WebAssembly || C("no native wasm support detected");
    var O = false;
    function M(a, c) {
      a || _e2("Assertion failed" + (c ? ": " + c : ""));
    }
    var F = (a) => a.startsWith("file://");
    function L() {
      var a = ya();
      M((a & 3) == 0), a == 0 && (a += 4), G[a >> 2] = 34821223, G[a + 4 >> 2] = 2310721022, G[0] = 1668509029;
    }
    function U() {
      if (!O) {
        var a = ya();
        a == 0 && (a += 4);
        var c = G[a >> 2], d = G[a + 4 >> 2];
        (c != 34821223 || d != 2310721022) && _e2(`Stack overflow! Stack cookie has been overwritten at ${Be(a)}, expected hex dwords 0x89BACDFE and 0x2135467, but received ${Be(d)} ${Be(c)}`), G[0] != 1668509029 && _e2("Runtime error: The application has corrupted its heap memory area (address zero)!");
      }
    }
    (() => {
      var a = new Int16Array(1), c = new Int8Array(a.buffer);
      a[0] = 25459, (c[0] !== 115 || c[1] !== 99) && _e2("Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)");
    })();
    function D(a) {
      Object.getOwnPropertyDescriptor(t, a) || Object.defineProperty(t, a, {
        configurable: true,
        set() {
          _e2(`Attempt to set \`Module.${a}\` after it has already been processed.  This can happen, for example, when code is injected via '--post-js' rather than '--pre-js'`);
        }
      });
    }
    function V(a) {
      return () => M(false, `call to '${a}' via reference taken before Wasm module initialization`);
    }
    function le(a) {
      Object.getOwnPropertyDescriptor(t, a) && _e2(`\`Module.${a}\` was supplied but \`${a}\` not included in INCOMING_MODULE_JS_API`);
    }
    function de(a) {
      return a === "FS_createPath" || a === "FS_createDataFile" || a === "FS_createPreloadedFile" || a === "FS_preloadFile" || a === "FS_unlink" || a === "addRunDependency" || a === "FS_createLazyFile" || a === "FS_createDevice" || a === "removeRunDependency";
    }
    function ee(a) {
      me(a);
    }
    function me(a) {
      Object.getOwnPropertyDescriptor(t, a) || Object.defineProperty(t, a, {
        configurable: true,
        get() {
          var c = `'${a}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)`;
          de(a) && (c += ". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"), _e2(c);
        }
      });
    }
    var ae, se, Se = false;
    function Q() {
      var a = qi.buffer;
      De = new Int8Array(a), ie = new Int16Array(a), Ue = new Uint8Array(a), t.HEAPU16 = we = new Uint16Array(a), Y = new Int32Array(a), G = new Uint32Array(a), lt = new Float32Array(a), te = new Float64Array(a), Ne = new BigInt64Array(a), Xe = new BigUint64Array(a);
    }
    M(globalThis.Int32Array && globalThis.Float64Array && Int32Array.prototype.subarray && Int32Array.prototype.set, "JS engine does not provide full typed array support");
    function pe() {
      if (t.preRun) for (typeof t.preRun == "function" && (t.preRun = [
        t.preRun
      ]); t.preRun.length; ) ye(t.preRun.shift());
      D("preRun"), je(J);
    }
    function xe() {
      M(!Se), Se = true, U(), !t.noFSInit && !b.initialized && b.init(), ys.__wasm_call_ctors(), b.ignorePermissions = false;
    }
    function Ce() {
      if (U(), t.postRun) for (typeof t.postRun == "function" && (t.postRun = [
        t.postRun
      ]); t.postRun.length; ) st(t.postRun.shift());
      D("postRun"), je(et);
    }
    function _e2(a) {
      var _a3;
      (_a3 = t.onAbort) == null ? void 0 : _a3.call(t, a), a = `Aborted(${a})`, C(a), O = true;
      var c = new WebAssembly.RuntimeError(a);
      throw se == null ? void 0 : se(c), c;
    }
    function q(a, c) {
      return (...d) => {
        M(Se, `native function \`${a}\` called before runtime initialization`);
        var p = ys[a];
        return M(p, `exported native function \`${a}\` not found`), M(d.length <= c, `native function \`${a}\` called with ${d.length} args but expects ${c}`), p(...d);
      };
    }
    var he;
    function Ee() {
      return t.locateFile ? y("micropolisengine.wasm") : new URL("" + new URL("../assets/micropolisengine.B441rtZA.wasm", import.meta.url).href, import.meta.url).href;
    }
    function Pe(a) {
      if (a == he && S) return new Uint8Array(S);
      if (T) return T(a);
      throw "both async and sync fetching of the wasm failed";
    }
    async function ue(a) {
      if (!S) try {
        var c = await x(a);
        return new Uint8Array(c);
      } catch {
      }
      return Pe(a);
    }
    async function $e(a, c) {
      try {
        var d = await ue(a), p = await WebAssembly.instantiate(d, c);
        return p;
      } catch (w) {
        C(`failed to asynchronously prepare wasm: ${w}`), F(a) && C(`warning: Loading from a file URI (${a}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`), _e2(w);
      }
    }
    async function Ge(a, c, d) {
      if (!a && !o) try {
        var p = fetch(c, {
          credentials: "same-origin"
        }), w = await WebAssembly.instantiateStreaming(p, d);
        return w;
      } catch (P) {
        C(`wasm streaming compile failed: ${P}`), C("falling back to ArrayBuffer instantiation");
      }
      return $e(c, d);
    }
    function Ye() {
      var a = {
        env: au,
        wasi_snapshot_preview1: au
      };
      return a;
    }
    async function ne() {
      function a(I, B) {
        return ys = I.exports, lm(ys), Q(), ys;
      }
      var c = t;
      function d(I) {
        return M(t === c, "the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?"), c = null, a(I.instance);
      }
      var p = Ye();
      if (t.instantiateWasm) return new Promise((I, B) => {
        try {
          t.instantiateWasm(p, (z, ke) => {
            I(a(z, ke));
          });
        } catch (z) {
          C(`Module.instantiateWasm callback failed with error: ${z}`), B(z);
        }
      });
      he ?? (he = Ee());
      var w = await Ge(S, he, p), P = d(w);
      return P;
    }
    class $ {
      constructor(c) {
        __publicField(this, "name", "ExitStatus");
        this.message = `Program terminated with exit(${c})`, this.status = c;
      }
    }
    var ie, Y, Ne, De, lt, te, we, G, Xe, Ue, je = (a) => {
      for (; a.length > 0; ) a.shift()(t);
    }, et = [], st = (a) => et.push(a), J = [], ye = (a) => J.push(a), Te = true;
    function Be(a) {
      return M(typeof a == "number", `ptrToString expects a number, got ${typeof a}`), a >>>= 0, "0x" + a.toString(16).padStart(8, "0");
    }
    var Ke = (a) => {
      Ke.shown || (Ke.shown = {}), Ke.shown[a] || (Ke.shown[a] = 1, o && (a = "warning: " + a), C(a));
    }, ut = globalThis.TextDecoder && new TextDecoder(), Ae = (a, c, d, p) => {
      var w = c + d;
      if (p) return w;
      for (; a[c] && !(c >= w); ) ++c;
      return c;
    }, Oe = (a, c = 0, d, p) => {
      var w = Ae(a, c, d, p);
      if (w - c > 16 && a.buffer && ut) return ut.decode(a.subarray(c, w));
      for (var P = ""; c < w; ) {
        var I = a[c++];
        if (!(I & 128)) {
          P += String.fromCharCode(I);
          continue;
        }
        var B = a[c++] & 63;
        if ((I & 224) == 192) {
          P += String.fromCharCode((I & 31) << 6 | B);
          continue;
        }
        var z = a[c++] & 63;
        if ((I & 240) == 224 ? I = (I & 15) << 12 | B << 6 | z : ((I & 248) != 240 && Ke(`Invalid UTF-8 leading byte ${Be(I)} encountered when deserializing a UTF-8 string in wasm memory to a JS string!`), I = (I & 7) << 18 | B << 12 | z << 6 | a[c++] & 63), I < 65536) P += String.fromCharCode(I);
        else {
          var ke = I - 65536;
          P += String.fromCharCode(55296 | ke >> 10, 56320 | ke & 1023);
        }
      }
      return P;
    }, Je = (a, c, d) => (M(typeof a == "number", `UTF8ToString expects a number (got ${typeof a})`), a ? Oe(Ue, a, c, d) : ""), Ot = (a, c, d, p) => _e2(`Assertion failed: ${Je(a)}, at: ` + [
      c ? Je(c) : "unknown filename",
      d,
      p ? Je(p) : "unknown function"
    ]);
    class ot {
      constructor(c) {
        this.excPtr = c, this.ptr = c - 24;
      }
      set_type(c) {
        G[this.ptr + 4 >> 2] = c;
      }
      get_type() {
        return G[this.ptr + 4 >> 2];
      }
      set_destructor(c) {
        G[this.ptr + 8 >> 2] = c;
      }
      get_destructor() {
        return G[this.ptr + 8 >> 2];
      }
      set_caught(c) {
        c = c ? 1 : 0, De[this.ptr + 12] = c;
      }
      get_caught() {
        return De[this.ptr + 12] != 0;
      }
      set_rethrown(c) {
        c = c ? 1 : 0, De[this.ptr + 13] = c;
      }
      get_rethrown() {
        return De[this.ptr + 13] != 0;
      }
      init(c, d) {
        this.set_adjusted_ptr(0), this.set_type(c), this.set_destructor(d);
      }
      set_adjusted_ptr(c) {
        G[this.ptr + 16 >> 2] = c;
      }
      get_adjusted_ptr() {
        return G[this.ptr + 16 >> 2];
      }
    }
    var _t2 = (a, c, d) => {
      var p = new ot(a);
      p.init(c, d), M(false, "Exception thrown, but exception catching is not enabled. Compile with -sNO_DISABLE_EXCEPTION_CATCHING or -sEXCEPTION_CATCHING_ALLOWED=[..] to catch.");
    }, kt = () => {
      M(Bt.varargs != null);
      var a = Y[+Bt.varargs >> 2];
      return Bt.varargs += 4, a;
    }, Wt = kt, qe = {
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
        var c = qe.isAbs(a), d = a.slice(-1) === "/";
        return a = qe.normalizeArray(a.split("/").filter((p) => !!p), !c).join("/"), !a && !c && (a = "."), a && d && (a += "/"), (c ? "/" : "") + a;
      },
      dirname: (a) => {
        var c = qe.splitPath(a), d = c[0], p = c[1];
        return !d && !p ? "." : (p && (p = p.slice(0, -1)), d + p);
      },
      basename: (a) => a && a.match(/([^\/]+|\/)\/*$/)[1],
      join: (...a) => qe.normalize(a.join("/")),
      join2: (a, c) => qe.normalize(a + "/" + c)
    }, Ct = () => {
      if (o) {
        var a = u("node:crypto");
        return (c) => a.randomFillSync(c);
      }
      return (c) => (crypto.getRandomValues(c), 0);
    }, Rt = (a) => (Rt = Ct())(a), Mt = {
      resolve: (...a) => {
        for (var c = "", d = false, p = a.length - 1; p >= -1 && !d; p--) {
          var w = p >= 0 ? a[p] : b.cwd();
          if (typeof w != "string") throw new TypeError("Arguments to path.resolve must be strings");
          if (!w) return "";
          c = w + "/" + c, d = qe.isAbs(w);
        }
        return c = qe.normalizeArray(c.split("/").filter((P) => !!P), !d).join("/"), (d ? "/" : "") + c || ".";
      },
      relative: (a, c) => {
        a = Mt.resolve(a).slice(1), c = Mt.resolve(c).slice(1);
        function d(ke) {
          for (var Le = 0; Le < ke.length && ke[Le] === ""; Le++) ;
          for (var Ve = ke.length - 1; Ve >= 0 && ke[Ve] === ""; Ve--) ;
          return Le > Ve ? [] : ke.slice(Le, Ve - Le + 1);
        }
        for (var p = d(a.split("/")), w = d(c.split("/")), P = Math.min(p.length, w.length), I = P, B = 0; B < P; B++) if (p[B] !== w[B]) {
          I = B;
          break;
        }
        for (var z = [], B = I; B < p.length; B++) z.push("..");
        return z = z.concat(w.slice(I)), z.join("/");
      }
    }, it = [], Ft = (a) => {
      for (var c = 0, d = 0; d < a.length; ++d) {
        var p = a.charCodeAt(d);
        p <= 127 ? c++ : p <= 2047 ? c += 2 : p >= 55296 && p <= 57343 ? (c += 4, ++d) : c += 3;
      }
      return c;
    }, pn = (a, c, d, p) => {
      if (M(typeof a == "string", `stringToUTF8Array expects a string (got ${typeof a})`), !(p > 0)) return 0;
      for (var w = d, P = d + p - 1, I = 0; I < a.length; ++I) {
        var B = a.codePointAt(I);
        if (B <= 127) {
          if (d >= P) break;
          c[d++] = B;
        } else if (B <= 2047) {
          if (d + 1 >= P) break;
          c[d++] = 192 | B >> 6, c[d++] = 128 | B & 63;
        } else if (B <= 65535) {
          if (d + 2 >= P) break;
          c[d++] = 224 | B >> 12, c[d++] = 128 | B >> 6 & 63, c[d++] = 128 | B & 63;
        } else {
          if (d + 3 >= P) break;
          B > 1114111 && Ke(`Invalid Unicode code point ${Be(B)} encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF).`), c[d++] = 240 | B >> 18, c[d++] = 128 | B >> 12 & 63, c[d++] = 128 | B >> 6 & 63, c[d++] = 128 | B & 63, I++;
        }
      }
      return c[d] = 0, d - w;
    }, dn = (a, c, d) => {
      var p = Ft(a) + 1, w = new Array(p), P = pn(a, w, 0, w.length);
      return w.length = P, w;
    }, gt = () => {
      var _a3;
      if (!it.length) {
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
        it = dn(a);
      }
      return it.shift();
    }, yt = {
      ttys: [],
      init() {
      },
      shutdown() {
      },
      register(a, c) {
        yt.ttys[a] = {
          input: [],
          output: [],
          ops: c
        }, b.registerDevice(a, yt.stream_ops);
      },
      stream_ops: {
        open(a) {
          var c = yt.ttys[a.node.rdev];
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
          for (var P = 0, I = 0; I < p; I++) {
            var B;
            try {
              B = a.tty.ops.get_char(a.tty);
            } catch {
              throw new b.ErrnoError(29);
            }
            if (B === void 0 && P === 0) throw new b.ErrnoError(6);
            if (B == null) break;
            P++, c[d + I] = B;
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
          return gt();
        },
        put_char(a, c) {
          c === null || c === 10 ? (k(Oe(a.output)), a.output = []) : c != 0 && a.output.push(c);
        },
        fsync(a) {
          var _a3;
          ((_a3 = a.output) == null ? void 0 : _a3.length) > 0 && (k(Oe(a.output)), a.output = []);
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
          c === null || c === 10 ? (C(Oe(a.output)), a.output = []) : c != 0 && a.output.push(c);
        },
        fsync(a) {
          var _a3;
          ((_a3 = a.output) == null ? void 0 : _a3.length) > 0 && (C(Oe(a.output)), a.output = []);
        }
      }
    }, ze = (a) => {
      _e2("internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported");
    }, Re = {
      ops_table: null,
      mount(a) {
        return Re.createNode(null, "/", 16895, 0);
      },
      createNode(a, c, d, p) {
        if (b.isBlkdev(d) || b.isFIFO(d)) throw new b.ErrnoError(63);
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
            stream: b.chrdev_stream_ops
          }
        });
        var w = b.createNode(a, c, d, p);
        return b.isDir(w.mode) ? (w.node_ops = Re.ops_table.dir.node, w.stream_ops = Re.ops_table.dir.stream, w.contents = {}) : b.isFile(w.mode) ? (w.node_ops = Re.ops_table.file.node, w.stream_ops = Re.ops_table.file.stream, w.usedBytes = 0, w.contents = Re.emptyFileContents ?? (Re.emptyFileContents = new Uint8Array(0))) : b.isLink(w.mode) ? (w.node_ops = Re.ops_table.link.node, w.stream_ops = Re.ops_table.link.stream) : b.isChrdev(w.mode) && (w.node_ops = Re.ops_table.chrdev.node, w.stream_ops = Re.ops_table.chrdev.stream), w.atime = w.mtime = w.ctime = Date.now(), a && (a.contents[c] = w, a.atime = a.mtime = a.ctime = w.atime), w;
      },
      getFileDataAsTypedArray(a) {
        return M(b.isFile(a.mode), "getFileDataAsTypedArray called on non-file"), a.contents.subarray(0, a.usedBytes);
      },
      expandFileStorage(a, c) {
        var d = a.contents.length;
        if (!(d >= c)) {
          var p = 1024 * 1024;
          c = Math.max(c, d * (d < p ? 2 : 1.125) >>> 0), d && (c = Math.max(c, 256));
          var w = Re.getFileDataAsTypedArray(a);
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
          c.size !== void 0 && Re.resizeFileStorage(a, c.size);
        },
        lookup(a, c) {
          throw new b.ErrnoError(44);
        },
        mknod(a, c, d, p) {
          return Re.createNode(a, c, d, p);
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
          var p = Re.createNode(a, c, 41471, 0);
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
          var I = Math.min(a.node.usedBytes - w, p);
          return M(I >= 0), c.set(P.subarray(w, w + I), d), I;
        },
        write(a, c, d, p, w, P) {
          if (M(c.subarray, "FS.write expects a TypedArray"), c.buffer === De.buffer && (P = false), !p) return 0;
          var I = a.node;
          return I.mtime = I.ctime = Date.now(), P ? (M(w === 0, "canOwn must imply no weird position inside the file"), I.contents = c.subarray(d, d + p), I.usedBytes = p) : I.usedBytes === 0 && w === 0 ? (I.contents = c.slice(d, d + p), I.usedBytes = p) : (Re.expandFileStorage(I, w + p), I.contents.set(c.subarray(d, d + p), w), I.usedBytes = Math.max(I.usedBytes, w + p)), p;
        },
        llseek(a, c, d) {
          var p = c;
          if (d === 1 ? p += a.position : d === 2 && b.isFile(a.node.mode) && (p += a.node.usedBytes), p < 0) throw new b.ErrnoError(28);
          return p;
        },
        mmap(a, c, d, p, w) {
          if (!b.isFile(a.node.mode)) throw new b.ErrnoError(43);
          var P, I, B = a.node.contents;
          if (!(w & 2) && B.buffer === De.buffer) I = false, P = B.byteOffset;
          else {
            if (I = true, P = ze(), !P) throw new b.ErrnoError(48);
            B && ((d > 0 || d + c < B.length) && (B.subarray ? B = B.subarray(d, d + c) : B = Array.prototype.slice.call(B, d, d + c)), De.set(B, P));
          }
          return {
            ptr: P,
            allocated: I
          };
        },
        msync(a, c, d, p, w) {
          return Re.stream_ops.write(a, c, 0, p, d, false), 0;
        }
      }
    }, ft = (a) => {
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
    }, xt = (a) => (typeof a == "string" && (a = dn(a)), a.subarray || (a = new Uint8Array(a)), a), zt = (a, c) => {
      var d = 0;
      return a && (d |= 365), c && (d |= 146), d;
    }, Bn = (a) => Je(iu(a)), jn = {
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
    }, Ir = async (a) => {
      var c = await x(a);
      return M(c, `Loading data file "${a}" failed (no arrayBuffer).`), new Uint8Array(c);
    }, ir = (...a) => b.createDataFile(...a), W = (a) => {
      for (var c = a; ; ) {
        if (!dt[a]) return a;
        a = c + Math.random();
      }
    }, ge = 0, We = null, dt = {}, pt = null, tt = (a) => {
      var _a3;
      if (ge--, (_a3 = t.monitorRunDependencies) == null ? void 0 : _a3.call(t, ge), M(a, "removeRunDependency requires an ID"), M(dt[a]), delete dt[a], ge == 0 && (pt !== null && (clearInterval(pt), pt = null), We)) {
        var c = We;
        We = null, c();
      }
    }, Pt = (a) => {
      var _a3, _b3;
      ge++, (_a3 = t.monitorRunDependencies) == null ? void 0 : _a3.call(t, ge), M(a, "addRunDependency requires an ID"), M(!dt[a]), dt[a] = 1, pt === null && globalThis.setInterval && (pt = setInterval(() => {
        if (O) {
          clearInterval(pt), pt = null;
          return;
        }
        var c = false;
        for (var d in dt) c || (c = true, C("still waiting on run dependencies:")), C(`dependency: ${d}`);
        c && C("(end of list)");
      }, 1e4), (_b3 = pt.unref) == null ? void 0 : _b3.call(pt));
    }, Nt = [], Yt = async (a, c) => {
      typeof Browser < "u" && Browser.init();
      for (var d of Nt) if (d.canHandle(c)) return M(d.handle.constructor.name === "AsyncFunction", "Filesystem plugin handlers must be async functions (See #24914)"), d.handle(a, c);
      return a;
    }, Dt = async (a, c, d, p, w, P, I, B) => {
      var z = c ? Mt.resolve(qe.join2(a, c)) : a, ke = W(`cp ${z}`);
      Pt(ke);
      try {
        var Le = d;
        typeof d == "string" && (Le = await Ir(d)), Le = await Yt(Le, z), B == null ? void 0 : B(), P || ir(a, c, Le, p, w, I);
      } finally {
        tt(ke);
      }
    }, kn = (a, c, d, p, w, P, I, B, z, ke) => {
      Dt(a, c, d, p, w, B, z, ke).then(P).catch(I);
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
          super(Se ? Bn(a) : "");
          __publicField(this, "name", "ErrnoError");
          this.errno = a;
          for (var c in jn) if (jn[c] === a) {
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
        c.follow_mount ?? (c.follow_mount = true), qe.isAbs(a) || (a = b.cwd() + "/" + a);
        e: for (var d = 0; d < 40; d++) {
          for (var p = a.split("/").filter((ke) => !!ke), w = b.root, P = "/", I = 0; I < p.length; I++) {
            var B = I === p.length - 1;
            if (B && c.parent) break;
            if (p[I] !== ".") {
              if (p[I] === "..") {
                if (P = qe.dirname(P), b.isRoot(w)) {
                  a = P + "/" + p.slice(I + 1).join("/"), d--;
                  continue e;
                } else w = w.parent;
                continue;
              }
              P = qe.join2(P, p[I]);
              try {
                w = b.lookupNode(w, p[I]);
              } catch (ke) {
                if ((ke == null ? void 0 : ke.errno) === 44 && B && c.noent_okay) return {
                  path: P
                };
                throw ke;
              }
              if (b.isMountpoint(w) && (!B || c.follow_mount) && (w = w.mounted.root), b.isLink(w.mode) && (!B || c.follow)) {
                if (!w.node_ops.readlink) throw new b.ErrnoError(52);
                var z = w.node_ops.readlink(w);
                qe.isAbs(z) || (z = qe.dirname(P) + "/" + z), a = z + "/" + p.slice(I + 1).join("/");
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
        typeof a == "function" && (c = a, a = false), b.syncFSRequests++, b.syncFSRequests > 1 && C(`warning: ${b.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);
        var d = b.getMounts(b.root.mount), p = 0;
        function w(B) {
          return M(b.syncFSRequests > 0), b.syncFSRequests--, c(B);
        }
        function P(B) {
          if (B) return P.errored ? void 0 : (P.errored = true, w(B));
          ++p >= d.length && w(null);
        }
        for (var I of d) I.type.syncfs ? I.type.syncfs(I, a, P) : P(null);
      },
      mount(a, c, d) {
        if (typeof a == "string") throw a;
        var p = d === "/", w = !d, P;
        if (p && b.root) throw new b.ErrnoError(10);
        if (!p && !w) {
          var I = b.lookupPath(d, {
            follow_mount: false
          });
          if (d = I.path, P = I.node, b.isMountpoint(P)) throw new b.ErrnoError(10);
          if (!b.isDir(P.mode)) throw new b.ErrnoError(54);
        }
        var B = {
          type: a,
          opts: c,
          mountpoint: d,
          mounts: []
        }, z = a.mount(B);
        return z.mount = B, B.root = z, p ? b.root = z : P && (P.mounted = B, P.mount && P.mount.mounts.push(B)), z;
      },
      unmount(a) {
        var c = b.lookupPath(a, {
          follow_mount: false
        });
        if (!b.isMountpoint(c.node)) throw new b.ErrnoError(28);
        var d = c.node, p = d.mounted, w = b.getMounts(p);
        for (var [P, I] of Object.entries(b.nameTable)) for (; I; ) {
          var B = I.name_next;
          w.includes(I.mount) && b.destroyNode(I), I = B;
        }
        d.mounted = null;
        var z = d.mount.mounts.indexOf(p);
        M(z !== -1), d.mount.mounts.splice(z, 1);
      },
      lookup(a, c) {
        return a.node_ops.lookup(a, c);
      },
      mknod(a, c, d) {
        var p = b.lookupPath(a, {
          parent: true
        }), w = p.node, P = qe.basename(a);
        if (!P) throw new b.ErrnoError(28);
        if (P === "." || P === "..") throw new b.ErrnoError(20);
        var I = b.mayCreate(w, P);
        if (I) throw new b.ErrnoError(I);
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
          (p || qe.isAbs(a)) && (p += "/"), p += w;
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
        if (!Mt.resolve(a)) throw new b.ErrnoError(44);
        var d = b.lookupPath(c, {
          parent: true
        }), p = d.node;
        if (!p) throw new b.ErrnoError(44);
        var w = qe.basename(c), P = b.mayCreate(p, w);
        if (P) throw new b.ErrnoError(P);
        if (!p.node_ops.symlink) throw new b.ErrnoError(63);
        return p.node_ops.symlink(p, w, a);
      },
      rename(a, c) {
        var d = qe.dirname(a), p = qe.dirname(c), w = qe.basename(a), P = qe.basename(c), I, B, z;
        if (I = b.lookupPath(a, {
          parent: true
        }), B = I.node, I = b.lookupPath(c, {
          parent: true
        }), z = I.node, !B || !z) throw new b.ErrnoError(44);
        if (B.mount !== z.mount) throw new b.ErrnoError(75);
        var ke = b.lookupNode(B, w), Le = Mt.relative(a, p);
        if (Le.charAt(0) !== ".") throw new b.ErrnoError(28);
        if (Le = Mt.relative(c, d), Le.charAt(0) !== ".") throw new b.ErrnoError(55);
        var Ve;
        try {
          Ve = b.lookupNode(z, P);
        } catch {
        }
        if (ke !== Ve) {
          var He = b.isDir(ke.mode), Fe = b.mayDelete(B, w, He);
          if (Fe) throw new b.ErrnoError(Fe);
          if (Fe = Ve ? b.mayDelete(z, P, He) : b.mayCreate(z, P), Fe) throw new b.ErrnoError(Fe);
          if (!B.node_ops.rename) throw new b.ErrnoError(63);
          if (b.isMountpoint(ke) || Ve && b.isMountpoint(Ve)) throw new b.ErrnoError(10);
          if (z !== B && (Fe = b.nodePermissions(B, "w"), Fe)) throw new b.ErrnoError(Fe);
          b.hashRemoveNode(ke);
          try {
            B.node_ops.rename(ke, z, P), ke.parent = z;
          } catch (rt) {
            throw rt;
          } finally {
            b.hashAddNode(ke);
          }
        }
      },
      rmdir(a) {
        var c = b.lookupPath(a, {
          parent: true
        }), d = c.node, p = qe.basename(a), w = b.lookupNode(d, p), P = b.mayDelete(d, p, true);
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
        var p = qe.basename(a), w = b.lookupNode(d, p), P = b.mayDelete(d, p, false);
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
        c = ft(c), c & 64 ? d = d & 4095 | 32768 : d = 0;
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
        var I = false;
        if (c & 64) if (p) {
          if (c & 128) throw new b.ErrnoError(20);
        } else {
          if (w) throw new b.ErrnoError(31);
          p = b.mknod(a, d | 511, 0), I = true;
        }
        if (!p) throw new b.ErrnoError(44);
        if (b.isChrdev(p.mode) && (c &= -513), c & 65536 && !b.isDir(p.mode)) throw new b.ErrnoError(54);
        if (!I) {
          var B = b.mayOpen(p, c);
          if (B) throw new b.ErrnoError(B);
        }
        c & 512 && !I && b.truncate(p, 0), c &= -131713;
        var z = b.createStream({
          node: p,
          path: b.getPath(p),
          flags: c,
          seekable: true,
          position: 0,
          stream_ops: p.stream_ops,
          ungotten: [],
          error: false
        });
        return z.stream_ops.open && z.stream_ops.open(z), I && b.chmod(p, d & 511), z;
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
        var I = a.stream_ops.read(a, c, d, p, w);
        return P || (a.position += I), I;
      },
      write(a, c, d, p, w, P) {
        if (M(d >= 0), M(c.subarray, "FS.write expects a TypedArray"), p < 0 || w < 0) throw new b.ErrnoError(28);
        if (b.isClosed(a)) throw new b.ErrnoError(8);
        if (!(a.flags & 2097155)) throw new b.ErrnoError(8);
        if (b.isDir(a.node.mode)) throw new b.ErrnoError(31);
        if (!a.stream_ops.write) throw new b.ErrnoError(28);
        a.seekable && a.flags & 1024 && b.llseek(a, 0, 2);
        var I = typeof w < "u";
        if (!I) w = a.position;
        else if (!a.seekable) throw new b.ErrnoError(70);
        var B = a.stream_ops.write(a, c, d, p, w, P);
        return I || (a.position += B), B;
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
        c.flags = c.flags || 0, c.encoding = c.encoding || "binary", c.encoding !== "utf8" && c.encoding !== "binary" && _e2(`Invalid encoding type "${c.encoding}"`);
        var d = b.open(a, c.flags), p = b.stat(a), w = p.size, P = new Uint8Array(w);
        return b.read(d, P, 0, w, 0), c.encoding === "utf8" && (P = Oe(P)), b.close(d), P;
      },
      writeFile(a, c, d = {}) {
        d.flags = d.flags || 577;
        var p = b.open(a, d.flags, d.mode);
        c = xt(c), b.write(p, c, 0, c.byteLength, void 0, d.canOwn), b.close(p);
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
          write: (p, w, P, I, B) => I,
          llseek: () => 0
        }), b.mkdev("/dev/null", b.makedev(1, 3)), yt.register(b.makedev(5, 0), yt.default_tty_ops), yt.register(b.makedev(6, 0), yt.default_tty1_ops), b.mkdev("/dev/tty", b.makedev(5, 0)), b.mkdev("/dev/tty1", b.makedev(6, 0));
        var a = new Uint8Array(1024), c = 0, d = () => (c === 0 && (Rt(a), c = a.byteLength), a[--c]);
        b.createDevice("/dev", "random", d), b.createDevice("/dev", "urandom", d), b.mkdir("/dev/shm"), b.mkdir("/dev/shm/tmp");
      },
      createSpecialDirectories() {
        b.mkdir("/proc");
        var a = b.mkdir("/proc/self");
        b.mkdir("/proc/self/fd"), b.mount({
          mount() {
            var c = b.createNode(a, "fd", 16895, 73);
            return c.stream_ops = {
              llseek: Re.stream_ops.llseek
            }, c.node_ops = {
              lookup(d, p) {
                var w = +p, P = b.getStreamChecked(w), I = {
                  parent: null,
                  mount: {
                    mountpoint: "fake"
                  },
                  node_ops: {
                    readlink: () => P.path
                  },
                  id: w + 1
                };
                return I.parent = I, I;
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
        b.nameTable = new Array(4096), b.mount(Re, {}, "/"), b.createDefaultDirectories(), b.createDefaultDevices(), b.createSpecialDirectories(), b.filesystems = {
          MEMFS: Re
        };
      },
      init(a, c, d) {
        M(!b.initialized, "FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)"), b.initialized = true, a ?? (a = t.stdin), c ?? (c = t.stdout), d ?? (d = t.stderr), b.createStandardStreams(a, c, d);
      },
      quit() {
        b.initialized = false, va(0);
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
          p.parentExists = true, p.parentPath = d.path, p.parentObject = d.node, p.name = qe.basename(a), d = b.lookupPath(a, {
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
            var I = qe.join2(a, P);
            try {
              b.mkdir(I);
            } catch (B) {
              if (B.errno != 20) throw B;
            }
            a = I;
          }
        }
        return I;
      },
      createFile(a, c, d, p, w) {
        var P = qe.join2(typeof a == "string" ? a : b.getPath(a), c), I = zt(p, w);
        return b.create(P, I);
      },
      createDataFile(a, c, d, p, w, P) {
        var I = c;
        a && (a = typeof a == "string" ? a : b.getPath(a), I = c ? qe.join2(a, c) : a);
        var B = zt(p, w), z = b.create(I, B);
        if (d) {
          d = xt(d), b.chmod(z, B | 146);
          var ke = b.open(z, 577);
          b.write(ke, d, 0, d.length, 0, P), b.close(ke), b.chmod(z, B);
        }
      },
      createDevice(a, c, d, p) {
        var _a3;
        var w = qe.join2(typeof a == "string" ? a : b.getPath(a), c), P = zt(!!d, !!p);
        (_a3 = b.createDevice).major ?? (_a3.major = 64);
        var I = b.makedev(b.createDevice.major++, 0);
        return b.registerDevice(I, {
          open(B) {
            B.seekable = false;
          },
          close(B) {
            var _a4;
            ((_a4 = p == null ? void 0 : p.buffer) == null ? void 0 : _a4.length) && p(10);
          },
          read(B, z, ke, Le, Ve) {
            for (var He = 0, Fe = 0; Fe < Le; Fe++) {
              var rt;
              try {
                rt = d();
              } catch {
                throw new b.ErrnoError(29);
              }
              if (rt === void 0 && He === 0) throw new b.ErrnoError(6);
              if (rt == null) break;
              He++, z[ke + Fe] = rt;
            }
            return He && (B.node.atime = Date.now()), He;
          },
          write(B, z, ke, Le, Ve) {
            for (var He = 0; He < Le; He++) try {
              p(z[ke + He]);
            } catch {
              throw new b.ErrnoError(29);
            }
            return Le && (B.node.mtime = B.node.ctime = Date.now()), He;
          }
        }), b.mkdev(w, P, I);
      },
      forceLoadFile(a) {
        if (a.isDevice || a.isFolder || a.link || a.contents) return true;
        if (globalThis.XMLHttpRequest) _e2("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");
        else try {
          a.contents = T(a.url);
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
              var Fe = He % this.chunkSize, rt = He / this.chunkSize | 0;
              return this.getter(rt)[Fe];
            }
          }
          setDataGetter(He) {
            this.getter = He;
          }
          cacheLength() {
            var He = new XMLHttpRequest();
            He.open("HEAD", d, false), He.send(null), He.status >= 200 && He.status < 300 || He.status === 304 || _e2("Couldn't load " + d + ". Status: " + He.status);
            var Fe = Number(He.getResponseHeader("Content-length")), rt, bt = (rt = He.getResponseHeader("Accept-Ranges")) && rt === "bytes", jt = (rt = He.getResponseHeader("Content-Encoding")) && rt === "gzip", $t = 1024 * 1024;
            bt || ($t = Fe);
            var Jt = (_n, $n) => {
              _n > $n && _e2("invalid range (" + _n + ", " + $n + ") or no bytes requested!"), $n > Fe - 1 && _e2("only " + Fe + " bytes available! programmer error!");
              var ln = new XMLHttpRequest();
              return ln.open("GET", d, false), Fe !== $t && ln.setRequestHeader("Range", "bytes=" + _n + "-" + $n), ln.responseType = "arraybuffer", ln.overrideMimeType && ln.overrideMimeType("text/plain; charset=x-user-defined"), ln.send(null), ln.status >= 200 && ln.status < 300 || ln.status === 304 || _e2("Couldn't load " + d + ". Status: " + ln.status), ln.response !== void 0 ? new Uint8Array(ln.response || []) : dn(ln.responseText || "");
            }, on = this;
            on.setDataGetter((_n) => {
              var $n = _n * $t, ln = (_n + 1) * $t - 1;
              return ln = Math.min(ln, Fe - 1), typeof on.chunks[_n] > "u" && (on.chunks[_n] = Jt($n, ln)), typeof on.chunks[_n] > "u" && _e2("doXHR failed!"), on.chunks[_n];
            }), (jt || !Fe) && ($t = Fe = 1, Fe = this.getter(0).length, $t = Fe, k("LazyFiles on gzip forces download of the whole file when length is accessed")), this._length = Fe, this._chunkSize = $t, this.lengthKnown = true;
          }
          get length() {
            return this.lengthKnown || this.cacheLength(), this._length;
          }
          get chunkSize() {
            return this.lengthKnown || this.cacheLength(), this._chunkSize;
          }
        }
        if (globalThis.XMLHttpRequest) {
          s || _e2("Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc");
          var I = new P(), B = {
            isDevice: false,
            contents: I
          };
        } else var B = {
          isDevice: false,
          url: d
        };
        var z = b.createFile(a, c, B, p, w);
        B.contents ? z.contents = B.contents : B.url && (z.contents = null, z.url = B.url), Object.defineProperties(z, {
          usedBytes: {
            get: function() {
              return this.contents.length;
            }
          }
        });
        var ke = {};
        for (const [Ve, He] of Object.entries(z.stream_ops)) ke[Ve] = (...Fe) => (b.forceLoadFile(z), He(...Fe));
        function Le(Ve, He, Fe, rt, bt) {
          var jt = Ve.node.contents;
          if (bt >= jt.length) return 0;
          var $t = Math.min(jt.length - bt, rt);
          if (M($t >= 0), jt.slice) for (var Jt = 0; Jt < $t; Jt++) He[Fe + Jt] = jt[bt + Jt];
          else for (var Jt = 0; Jt < $t; Jt++) He[Fe + Jt] = jt.get(bt + Jt);
          return $t;
        }
        return ke.read = (Ve, He, Fe, rt, bt) => (b.forceLoadFile(z), Le(Ve, He, Fe, rt, bt)), ke.mmap = (Ve, He, Fe, rt, bt) => {
          b.forceLoadFile(z);
          var jt = ze();
          if (!jt) throw new b.ErrnoError(48);
          return Le(Ve, De, jt, He, Fe), {
            ptr: jt,
            allocated: true
          };
        }, z.stream_ops = ke, z;
      }
    }, Bt = {
      calculateAt(a, c, d) {
        if (qe.isAbs(c)) return c;
        var p;
        if (a === -100) p = b.cwd();
        else {
          var w = Bt.getStreamFromFD(a);
          p = w.path;
        }
        if (c.length == 0) {
          if (!d) throw new b.ErrnoError(44);
          return p;
        }
        return p + "/" + c;
      },
      writeStat(a, c) {
        G[a >> 2] = c.dev, G[a + 4 >> 2] = c.mode, G[a + 8 >> 2] = c.nlink, G[a + 12 >> 2] = c.uid, G[a + 16 >> 2] = c.gid, G[a + 20 >> 2] = c.rdev, Ne[a + 24 >> 3] = BigInt(c.size), Y[a + 32 >> 2] = 4096, Y[a + 36 >> 2] = c.blocks;
        var d = c.atime.getTime(), p = c.mtime.getTime(), w = c.ctime.getTime();
        return Ne[a + 40 >> 3] = BigInt(Math.floor(d / 1e3)), G[a + 48 >> 2] = d % 1e3 * 1e3 * 1e3, Ne[a + 56 >> 3] = BigInt(Math.floor(p / 1e3)), G[a + 64 >> 2] = p % 1e3 * 1e3 * 1e3, Ne[a + 72 >> 3] = BigInt(Math.floor(w / 1e3)), G[a + 80 >> 2] = w % 1e3 * 1e3 * 1e3, Ne[a + 88 >> 3] = BigInt(c.ino), 0;
      },
      writeStatFs(a, c) {
        G[a + 4 >> 2] = c.bsize, G[a + 60 >> 2] = c.bsize, Ne[a + 8 >> 3] = BigInt(c.blocks), Ne[a + 16 >> 3] = BigInt(c.bfree), Ne[a + 24 >> 3] = BigInt(c.bavail), Ne[a + 32 >> 3] = BigInt(c.files), Ne[a + 40 >> 3] = BigInt(c.ffree), G[a + 48 >> 2] = c.fsid, G[a + 64 >> 2] = c.flags, G[a + 56 >> 2] = c.namelen;
      },
      doMsync(a, c, d, p, w) {
        if (!b.isFile(c.node.mode)) throw new b.ErrnoError(43);
        if (p & 2) return 0;
        var P = Ue.slice(a, a + d);
        b.msync(c, P, w, d, p);
      },
      getStreamFromFD(a) {
        var c = b.getStreamChecked(a);
        return c;
      },
      varargs: void 0,
      getStr(a) {
        var c = Je(a);
        return c;
      }
    };
    function yn(a, c, d) {
      Bt.varargs = d;
      try {
        var p = Bt.getStreamFromFD(a);
        switch (c) {
          case 0: {
            var w = kt();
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
            var w = kt();
            return p.flags |= w, 0;
          }
          case 12: {
            var w = Wt(), I = 0;
            return ie[w + I >> 1] = 2, 0;
          }
          case 13:
          case 14:
            return 0;
        }
        return -28;
      } catch (B) {
        if (typeof b > "u" || B.name !== "ErrnoError") throw B;
        return -B.errno;
      }
    }
    function Vn(a, c, d) {
      Bt.varargs = d;
      try {
        var p = Bt.getStreamFromFD(a);
        switch (c) {
          case 21509:
            return p.tty ? 0 : -59;
          case 21505: {
            if (!p.tty) return -59;
            if (p.tty.ops.ioctl_tcgets) {
              var w = p.tty.ops.ioctl_tcgets(p), P = Wt();
              Y[P >> 2] = w.c_iflag || 0, Y[P + 4 >> 2] = w.c_oflag || 0, Y[P + 8 >> 2] = w.c_cflag || 0, Y[P + 12 >> 2] = w.c_lflag || 0;
              for (var I = 0; I < 32; I++) De[P + I + 17] = w.c_cc[I] || 0;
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
              for (var P = Wt(), B = Y[P >> 2], z = Y[P + 4 >> 2], ke = Y[P + 8 >> 2], Le = Y[P + 12 >> 2], Ve = [], I = 0; I < 32; I++) Ve.push(De[P + I + 17]);
              return p.tty.ops.ioctl_tcsets(p.tty, c, {
                c_iflag: B,
                c_oflag: z,
                c_cflag: ke,
                c_lflag: Le,
                c_cc: Ve
              });
            }
            return 0;
          }
          case 21519: {
            if (!p.tty) return -59;
            var P = Wt();
            return Y[P >> 2] = 0, 0;
          }
          case 21520:
            return p.tty ? -28 : -59;
          case 21537:
          case 21531: {
            var P = Wt();
            return b.ioctl(p, c, P);
          }
          case 21523: {
            if (!p.tty) return -59;
            if (p.tty.ops.ioctl_tiocgwinsz) {
              var He = p.tty.ops.ioctl_tiocgwinsz(p.tty), P = Wt();
              ie[P >> 1] = He[0], ie[P + 2 >> 1] = He[1];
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
      } catch (Fe) {
        if (typeof b > "u" || Fe.name !== "ErrnoError") throw Fe;
        return -Fe.errno;
      }
    }
    function Gn(a, c, d, p) {
      Bt.varargs = p;
      try {
        c = Bt.getStr(c), c = Bt.calculateAt(a, c);
        var w = p ? kt() : 0;
        return b.open(c, d, w).fd;
      } catch (P) {
        if (typeof b > "u" || P.name !== "ErrnoError") throw P;
        return -P.errno;
      }
    }
    var wn = () => _e2("native code called abort()"), nn = (a) => {
      for (var c = ""; ; ) {
        var d = Ue[a++];
        if (!d) return c;
        c += String.fromCharCode(d);
      }
    }, Xn = {}, In = {}, Or = {}, mr = class extends Error {
      constructor(c) {
        super(c), this.name = "BindingError";
      }
    }, ht = (a) => {
      throw new mr(a);
    };
    function Xr(a, c, d = {}) {
      var p = c.name;
      if (a || ht(`type "${p}" must have a positive integer typeid pointer`), In.hasOwnProperty(a)) {
        if (d.ignoreDuplicateRegistrations) return;
        ht(`Cannot register type '${p}' twice`);
      }
      if (In[a] = c, delete Or[a], Xn.hasOwnProperty(a)) {
        var w = Xn[a];
        delete Xn[a], w.forEach((P) => P());
      }
    }
    function Sn(a, c, d = {}) {
      return Xr(a, c, d);
    }
    var Kr = (a, c, d) => {
      switch (c) {
        case 1:
          return d ? (p) => De[p] : (p) => Ue[p];
        case 2:
          return d ? (p) => ie[p >> 1] : (p) => we[p >> 1];
        case 4:
          return d ? (p) => Y[p >> 2] : (p) => G[p >> 2];
        case 8:
          return d ? (p) => Ne[p >> 3] : (p) => Xe[p >> 3];
        default:
          throw new TypeError(`invalid integer width (${c}): ${a}`);
      }
    }, Kn = (a) => {
      if (a === null) return "null";
      var c = typeof a;
      return c === "object" || c === "array" || c === "function" ? a.toString() : "" + a;
    }, _r = (a, c, d, p) => {
      if (c < d || c > p) throw new TypeError(`Passing a number "${Kn(c)}" from JS side to C/C++ side to an argument of type "${a}", which is outside the valid range [${d}, ${p}]!`);
    }, Xs = (a, c, d, p, w) => {
      c = nn(c);
      const P = p === 0n;
      let I = (B) => B;
      if (P) {
        const B = d * 8;
        I = (z) => BigInt.asUintN(B, z), w = I(w);
      }
      Sn(a, {
        name: c,
        fromWireType: I,
        toWireType: (B, z) => {
          if (typeof z == "number") z = BigInt(z);
          else if (typeof z != "bigint") throw new TypeError(`Cannot convert "${Kn(z)}" to ${c}`);
          return _r(c, z, p, w), z;
        },
        readValueFromPointer: Kr(c, d, !P),
        destructorFunction: null
      });
    }, ms = (a, c, d, p) => {
      c = nn(c), Sn(a, {
        name: c,
        fromWireType: function(w) {
          return !!w;
        },
        toWireType: function(w, P) {
          return P ? d : p;
        },
        readValueFromPointer: function(w) {
          return this.fromWireType(Ue[w]);
        },
        destructorFunction: null
      });
    }, N = (a) => ({
      count: a.count,
      deleteScheduled: a.deleteScheduled,
      preservePointerOnDelete: a.preservePointerOnDelete,
      ptr: a.ptr,
      ptrType: a.ptrType,
      smartPtr: a.smartPtr,
      smartPtrType: a.smartPtrType
    }), j = (a) => {
      function c(d) {
        return d.$$.ptrType.registeredClass.name;
      }
      ht(c(a) + " instance already deleted");
    }, ve = false, Me = (a) => {
    }, at = (a) => {
      a.smartPtr ? a.smartPtrType.rawDestructor(a.smartPtr) : a.ptrType.registeredClass.rawDestructor(a.ptr);
    }, nt = (a) => {
      a.count.value -= 1;
      var c = a.count.value === 0;
      c && at(a);
    }, Gt = (a, c, d) => {
      if (c === d) return a;
      if (d.baseClass === void 0) return null;
      var p = Gt(a, c, d.baseClass);
      return p === null ? null : d.downcast(p);
    }, Tt = {}, Xt = {}, Kt = (a, c) => {
      for (c === void 0 && ht("ptr should not be undefined"); a.baseClass; ) c = a.upcast(c), a = a.baseClass;
      return c;
    }, Pn = (a, c) => (c = Kt(a, c), Xt[c]), an = class extends Error {
      constructor(c) {
        super(c), this.name = "InternalError";
      }
    }, An = (a) => {
      throw new an(a);
    }, Jn = (a, c) => {
      (!c.ptrType || !c.ptr) && An("makeClassHandle requires ptr and ptrType");
      var d = !!c.smartPtrType, p = !!c.smartPtr;
      return d !== p && An("Both smartPtrType and smartPtr must be specified"), c.count = {
        value: 1
      }, or(Object.create(a, {
        $$: {
          value: c,
          writable: true
        }
      }));
    };
    function Wi(a) {
      var c = this.getPointee(a);
      if (!c) return this.destructor(a), null;
      var d = Pn(this.registeredClass, c);
      if (d !== void 0) {
        if (d.$$.count.value === 0) return d.$$.ptr = c, d.$$.smartPtr = a, d.clone();
        var p = d.clone();
        return this.destructor(a), p;
      }
      function w() {
        return this.isSmartPointer ? Jn(this.registeredClass.instancePrototype, {
          ptrType: this.pointeeType,
          ptr: c,
          smartPtrType: this,
          smartPtr: a
        }) : Jn(this.registeredClass.instancePrototype, {
          ptrType: this,
          ptr: a
        });
      }
      var P = this.registeredClass.getActualType(c), I = Tt[P];
      if (!I) return w.call(this);
      var B;
      this.isConst ? B = I.constPointerType : B = I.pointerType;
      var z = Gt(c, this.registeredClass, B.registeredClass);
      return z === null ? w.call(this) : this.isSmartPointer ? Jn(B.registeredClass.instancePrototype, {
        ptrType: B,
        ptr: z,
        smartPtrType: this,
        smartPtr: a
      }) : Jn(B.registeredClass.instancePrototype, {
        ptrType: B,
        ptr: z
      });
    }
    var or = (a) => globalThis.FinalizationRegistry ? (ve = new FinalizationRegistry((c) => {
      console.warn(c.leakWarning), nt(c.$$);
    }), or = (c) => {
      var d = c.$$, p = !!d.smartPtr;
      if (p) {
        var w = {
          $$: d
        }, P = d.ptrType.registeredClass, I = new Error(`Embind found a leaked C++ instance ${P.name} <${Be(d.ptr)}>.
We'll free it automatically in this case, but this functionality is not reliable across various environments.
Make sure to invoke .delete() manually once you're done with the instance instead.
Originally allocated`);
        "captureStackTrace" in Error && Error.captureStackTrace(I, Wi), w.leakWarning = I.stack.replace(/^Error: /, ""), ve.register(c, w, c);
      }
      return c;
    }, Me = (c) => ve.unregister(c), or(a)) : (or = (c) => c, a), ca = () => {
      let a = gs.prototype;
      Object.assign(a, {
        isAliasOf(d) {
          if (!(this instanceof gs) || !(d instanceof gs)) return false;
          var p = this.$$.ptrType.registeredClass, w = this.$$.ptr;
          d.$$ = d.$$;
          for (var P = d.$$.ptrType.registeredClass, I = d.$$.ptr; p.baseClass; ) w = p.upcast(w), p = p.baseClass;
          for (; P.baseClass; ) I = P.upcast(I), P = P.baseClass;
          return p === P && w === I;
        },
        clone() {
          if (this.$$.ptr || j(this), this.$$.preservePointerOnDelete) return this.$$.count.value += 1, this;
          var d = or(Object.create(Object.getPrototypeOf(this), {
            $$: {
              value: N(this.$$)
            }
          }));
          return d.$$.count.value += 1, d.$$.deleteScheduled = false, d;
        },
        delete() {
          this.$$.ptr || j(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && ht("Object already scheduled for deletion"), Me(this), nt(this.$$), this.$$.preservePointerOnDelete || (this.$$.smartPtr = void 0, this.$$.ptr = void 0);
        },
        isDeleted() {
          return !this.$$.ptr;
        },
        deleteLater() {
          return this.$$.ptr || j(this), this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && ht("Object already scheduled for deletion"), this.$$.deleteScheduled = true, this;
        }
      });
      const c = Symbol.dispose;
      c && (a[c] = a.delete);
    };
    function gs() {
    }
    var zi = (a, c) => Object.defineProperty(c, "name", {
      value: a
    }), Vc = (a, c, d) => {
      if (a[c].overloadTable === void 0) {
        var p = a[c];
        a[c] = function(...w) {
          return a[c].overloadTable.hasOwnProperty(w.length) || ht(`Function '${d}' called with an invalid number of arguments (${w.length}) - expects one of (${a[c].overloadTable})!`), a[c].overloadTable[w.length].apply(this, w);
        }, a[c].overloadTable = [], a[c].overloadTable[p.argCount] = p;
      }
    }, Ks = (a, c, d) => {
      t.hasOwnProperty(a) ? ((d === void 0 || t[a].overloadTable !== void 0 && t[a].overloadTable[d] !== void 0) && ht(`Cannot register public name '${a}' twice`), Vc(t, a, a), t[a].overloadTable.hasOwnProperty(d) && ht(`Cannot register multiple overloads of a function with the same number of arguments (${d})!`), t[a].overloadTable[d] = c) : (t[a] = c, t[a].argCount = d);
    }, zf = 48, Hf = 57, jf = (a) => {
      M(typeof a == "string"), a = a.replace(/[^a-zA-Z0-9_]/g, "$");
      var c = a.charCodeAt(0);
      return c >= zf && c <= Hf ? `_${a}` : a;
    };
    function Vf(a, c, d, p, w, P, I, B) {
      this.name = a, this.constructor = c, this.instancePrototype = d, this.rawDestructor = p, this.baseClass = w, this.getActualType = P, this.upcast = I, this.downcast = B, this.pureVirtualFunctions = [];
    }
    var Hi = (a, c, d) => {
      for (; c !== d; ) c.upcast || ht(`Expected null or instance of ${d.name}, got an instance of ${c.name}`), a = c.upcast(a), c = c.baseClass;
      return a;
    };
    function qf(a, c) {
      if (c === null) return this.isReference && ht(`null is not a valid ${this.name}`), 0;
      c.$$ || ht(`Cannot pass "${Kn(c)}" as a ${this.name}`), c.$$.ptr || ht(`Cannot pass deleted object as a pointer of type ${this.name}`);
      var d = c.$$.ptrType.registeredClass, p = Hi(c.$$.ptr, d, this.registeredClass);
      return p;
    }
    function Yf(a, c) {
      var d;
      if (c === null) return this.isReference && ht(`null is not a valid ${this.name}`), this.isSmartPointer ? (d = this.rawConstructor(), a !== null && a.push(this.rawDestructor, d), d) : 0;
      (!c || !c.$$) && ht(`Cannot pass "${Kn(c)}" as a ${this.name}`), c.$$.ptr || ht(`Cannot pass deleted object as a pointer of type ${this.name}`), !this.isConst && c.$$.ptrType.isConst && ht(`Cannot convert argument of type ${c.$$.smartPtrType ? c.$$.smartPtrType.name : c.$$.ptrType.name} to parameter type ${this.name}`);
      var p = c.$$.ptrType.registeredClass;
      if (d = Hi(c.$$.ptr, p, this.registeredClass), this.isSmartPointer) switch (c.$$.smartPtr === void 0 && ht("Passing raw pointer to smart pointer is illegal"), this.sharingPolicy) {
        case 0:
          c.$$.smartPtrType === this ? d = c.$$.smartPtr : ht(`Cannot convert argument of type ${c.$$.smartPtrType ? c.$$.smartPtrType.name : c.$$.ptrType.name} to parameter type ${this.name}`);
          break;
        case 1:
          d = c.$$.smartPtr;
          break;
        case 2:
          if (c.$$.smartPtrType === this) d = c.$$.smartPtr;
          else {
            var w = c.clone();
            d = this.rawShare(d, Qn.toHandle(() => w.delete())), a !== null && a.push(this.rawDestructor, d);
          }
          break;
        default:
          ht("Unsupported sharing policy");
      }
      return d;
    }
    function Gf(a, c) {
      if (c === null) return this.isReference && ht(`null is not a valid ${this.name}`), 0;
      c.$$ || ht(`Cannot pass "${Kn(c)}" as a ${this.name}`), c.$$.ptr || ht(`Cannot pass deleted object as a pointer of type ${this.name}`), c.$$.ptrType.isConst && ht(`Cannot convert argument of type ${c.$$.ptrType.name} to parameter type ${this.name}`);
      var d = c.$$.ptrType.registeredClass, p = Hi(c.$$.ptr, d, this.registeredClass);
      return p;
    }
    function ji(a) {
      return this.fromWireType(G[a >> 2]);
    }
    var Xf = () => {
      Object.assign(Vi.prototype, {
        getPointee(a) {
          return this.rawGetPointee && (a = this.rawGetPointee(a)), a;
        },
        destructor(a) {
          var _a3;
          (_a3 = this.rawDestructor) == null ? void 0 : _a3.call(this, a);
        },
        readValueFromPointer: ji,
        fromWireType: Wi
      });
    };
    function Vi(a, c, d, p, w, P, I, B, z, ke, Le) {
      this.name = a, this.registeredClass = c, this.isReference = d, this.isConst = p, this.isSmartPointer = w, this.pointeeType = P, this.sharingPolicy = I, this.rawGetPointee = B, this.rawConstructor = z, this.rawShare = ke, this.rawDestructor = Le, !w && c.baseClass === void 0 ? p ? (this.toWireType = qf, this.destructorFunction = null) : (this.toWireType = Gf, this.destructorFunction = null) : this.toWireType = Yf;
    }
    var qc = (a, c, d) => {
      t.hasOwnProperty(a) || An("Replacing nonexistent public symbol"), t[a].overloadTable !== void 0 && d !== void 0 ? t[a].overloadTable[d] = c : (t[a] = c, t[a].argCount = d);
    }, Yc = [], Kf = (a) => {
      var c = Yc[a];
      return c || (Yc[a] = c = ba.get(a)), M(ba.get(a) == c, "JavaScript-side Wasm function table mirror is out of date!"), c;
    }, kr = (a, c, d = false) => {
      M(!d, "Async bindings are only supported with JSPI."), a = nn(a);
      function p() {
        var P = Kf(c);
        return P;
      }
      var w = p();
      return typeof w != "function" && ht(`unknown function pointer with signature ${a}: ${c}`), w;
    };
    class Jf extends Error {
    }
    var Gc = (a) => {
      var c = su(a), d = nn(c);
      return Fr(c), d;
    }, vs = (a, c) => {
      var d = [], p = {};
      function w(P) {
        if (!p[P] && !In[P]) {
          if (Or[P]) {
            Or[P].forEach(w);
            return;
          }
          d.push(P), p[P] = true;
        }
      }
      throw c.forEach(w), new Jf(`${a}: ` + d.map(Gc).join([
        ", "
      ]));
    }, Sr = (a, c, d) => {
      a.forEach((B) => Or[B] = c);
      function p(B) {
        var z = d(B);
        z.length !== a.length && An("Mismatched type converter count");
        for (var ke = 0; ke < a.length; ++ke) Sn(a[ke], z[ke]);
      }
      var w = new Array(c.length), P = [], I = 0;
      for (let [B, z] of c.entries()) In.hasOwnProperty(z) ? w[B] = In[z] : (P.push(z), Xn.hasOwnProperty(z) || (Xn[z] = []), Xn[z].push(() => {
        w[B] = In[z], ++I, I === P.length && p(w);
      }));
      P.length === 0 && p(w);
    }, Qf = (a, c, d, p, w, P, I, B, z, ke, Le, Ve, He) => {
      Le = nn(Le), P = kr(w, P), B && (B = kr(I, B)), ke && (ke = kr(z, ke)), He = kr(Ve, He);
      var Fe = jf(Le);
      Ks(Fe, function() {
        vs(`Cannot construct ${Le} due to unbound types`, [
          p
        ]);
      }), Sr([
        a,
        c,
        d
      ], p ? [
        p
      ] : [], (rt) => {
        var _a3;
        rt = rt[0];
        var bt, jt;
        p ? (bt = rt.registeredClass, jt = bt.instancePrototype) : jt = gs.prototype;
        var $t = zi(Le, function(...bs) {
          if (Object.getPrototypeOf(this) !== Jt) throw new mr(`Use 'new' to construct ${Le}`);
          if (on.constructor_body === void 0) throw new mr(`${Le} has no accessible constructor`);
          var Js = on.constructor_body[bs.length];
          if (Js === void 0) throw new mr(`Tried to invoke ctor of ${Le} with invalid number of parameters (${bs.length}) - expected (${Object.keys(on.constructor_body).toString()}) parameters instead!`);
          return Js.apply(this, bs);
        }), Jt = Object.create(jt, {
          constructor: {
            value: $t
          }
        });
        $t.prototype = Jt;
        var on = new Vf(Le, $t, Jt, He, bt, P, B, ke);
        on.baseClass && ((_a3 = on.baseClass).__derivedClasses ?? (_a3.__derivedClasses = []), on.baseClass.__derivedClasses.push(on));
        var _n = new Vi(Le, on, true, false, false), $n = new Vi(Le + "*", on, false, false, false), ln = new Vi(Le + " const*", on, false, true, false);
        return Tt[a] = {
          pointerType: $n,
          constPointerType: ln
        }, qc(Fe, $t), [
          _n,
          $n,
          ln
        ];
      });
    }, ua = (a, c) => {
      for (var d = [], p = 0; p < a; p++) d.push(G[c + p * 4 >> 2]);
      return d;
    }, da = (a) => {
      for (; a.length; ) {
        var c = a.pop(), d = a.pop();
        d(c);
      }
    };
    function Xc(a) {
      for (var c = 1; c < a.length; ++c) if (a[c] !== null && a[c].destructorFunction === void 0) return true;
      return false;
    }
    function Zf(a, c, d, p, w) {
      if (a < c || a > d) {
        var P = c == d ? c : `${c} to ${d}`;
        w(`function ${p} called with ${a} arguments, expected ${P}`);
      }
    }
    function ep(a, c, d, p) {
      var w = Xc(a), P = a.length - 2, I = [], B = [
        "fn"
      ];
      c && B.push("thisWired");
      for (var z = 0; z < P; ++z) I.push(`arg${z}`), B.push(`arg${z}Wired`);
      I = I.join(","), B = B.join(",");
      var ke = `return function (${I}) {
`;
      ke += `checkArgCount(arguments.length, minArgs, maxArgs, humanName, throwBindingError);
`, w && (ke += `var destructors = [];
`);
      var Le = w ? "destructors" : "null", Ve = [
        "humanName",
        "throwBindingError",
        "invoker",
        "fn",
        "runDestructors",
        "fromRetWire",
        "toClassParamWire"
      ];
      c && (ke += `var thisWired = toClassParamWire(${Le}, this);
`);
      for (var z = 0; z < P; ++z) {
        var He = `toArg${z}Wire`;
        ke += `var arg${z}Wired = ${He}(${Le}, arg${z});
`, Ve.push(He);
      }
      if (ke += (d || p ? "var rv = " : "") + `invoker(${B});
`, w) ke += `runDestructors(destructors);
`;
      else for (var z = c ? 1 : 2; z < a.length; ++z) {
        var Fe = z === 1 ? "thisWired" : "arg" + (z - 2) + "Wired";
        a[z].destructorFunction !== null && (ke += `${Fe}_dtor(${Fe});
`, Ve.push(`${Fe}_dtor`));
      }
      return d && (ke += `var ret = fromRetWire(rv);
return ret;
`), ke += `}
`, Ve.push("checkArgCount", "minArgs", "maxArgs"), ke = `if (arguments.length !== ${Ve.length}){ throw new Error(humanName + "Expected ${Ve.length} closure arguments " + arguments.length + " given."); }
${ke}`, new Function(Ve, ke);
    }
    function tp(a) {
      for (var c = a.length - 2, d = a.length - 1; d >= 2 && a[d].optional; --d) c--;
      return c;
    }
    function ha(a, c, d, p, w, P) {
      var I = c.length;
      I < 2 && ht("argTypes array size mismatch! Must at least get return value and 'this' types!"), M(!P, "Async bindings are only supported with JSPI.");
      for (var B = c[1] !== null && d !== null, z = Xc(c), ke = !c[0].isVoid, Le = I - 2, Ve = tp(c), He = c[0], Fe = c[1], rt = [
        a,
        ht,
        p,
        w,
        da,
        He.fromWireType.bind(He),
        Fe == null ? void 0 : Fe.toWireType.bind(Fe)
      ], bt = 2; bt < I; ++bt) {
        var jt = c[bt];
        rt.push(jt.toWireType.bind(jt));
      }
      if (!z) for (var bt = B ? 1 : 2; bt < c.length; ++bt) c[bt].destructorFunction !== null && rt.push(c[bt].destructorFunction);
      rt.push(Zf, Ve, Le);
      var Jt = ep(c, B, ke, P)(...rt);
      return zi(a, Jt);
    }
    var np = (a, c, d, p, w, P) => {
      M(c > 0);
      var I = ua(c, d);
      w = kr(p, w), Sr([], [
        a
      ], (B) => {
        B = B[0];
        var z = `constructor ${B.name}`;
        if (B.registeredClass.constructor_body === void 0 && (B.registeredClass.constructor_body = []), B.registeredClass.constructor_body[c - 1] !== void 0) throw new mr(`Cannot register multiple constructors with identical number of parameters (${c - 1}) for class '${B.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);
        return B.registeredClass.constructor_body[c - 1] = () => {
          vs(`Cannot construct ${B.name} due to unbound types`, I);
        }, Sr([], I, (ke) => (ke.splice(1, 0, null), B.registeredClass.constructor_body[c - 1] = ha(z, ke, null, w, P), [])), [];
      });
    }, Kc = (a) => {
      a = a.trim();
      const c = a.indexOf("(");
      return c === -1 ? a : (M(a.endsWith(")"), "Parentheses for argument names should match."), a.slice(0, c));
    }, rp = (a, c, d, p, w, P, I, B, z, ke) => {
      var Le = ua(d, p);
      c = nn(c), c = Kc(c), P = kr(w, P, z), Sr([], [
        a
      ], (Ve) => {
        Ve = Ve[0];
        var He = `${Ve.name}.${c}`;
        c.startsWith("@@") && (c = Symbol[c.substring(2)]), B && Ve.registeredClass.pureVirtualFunctions.push(c);
        function Fe() {
          vs(`Cannot call ${He} due to unbound types`, Le);
        }
        var rt = Ve.registeredClass.instancePrototype, bt = rt[c];
        return bt === void 0 || bt.overloadTable === void 0 && bt.className !== Ve.name && bt.argCount === d - 2 ? (Fe.argCount = d - 2, Fe.className = Ve.name, rt[c] = Fe) : (Vc(rt, c, He), rt[c].overloadTable[d - 2] = Fe), Sr([], Le, (jt) => {
          var $t = ha(He, jt, Ve, P, I, z);
          return rt[c].overloadTable === void 0 ? ($t.argCount = d - 2, rt[c] = $t) : rt[c].overloadTable[d - 2] = $t, [];
        }), [];
      });
    }, Jc = (a, c, d) => (a instanceof Object || ht(`${d} with invalid "this": ${a}`), a instanceof c.registeredClass.constructor || ht(`${d} incompatible with "this" of type ${a.constructor.name}`), a.$$.ptr || ht(`cannot call emscripten binding method ${d} on deleted object`), Hi(a.$$.ptr, a.$$.ptrType.registeredClass, c.registeredClass)), sp = (a, c, d, p, w, P, I, B, z, ke) => {
      c = nn(c), w = kr(p, w), Sr([], [
        a
      ], (Le) => {
        Le = Le[0];
        var Ve = `${Le.name}.${c}`, He = {
          get() {
            vs(`Cannot access ${Ve} due to unbound types`, [
              d,
              I
            ]);
          },
          enumerable: true,
          configurable: true
        };
        return z ? He.set = () => vs(`Cannot access ${Ve} due to unbound types`, [
          d,
          I
        ]) : He.set = (Fe) => ht(Ve + " is a read-only property"), Object.defineProperty(Le.registeredClass.instancePrototype, c, He), Sr([], z ? [
          d,
          I
        ] : [
          d
        ], (Fe) => {
          var rt = Fe[0], bt = {
            get() {
              var $t = Jc(this, Le, Ve + " getter");
              return rt.fromWireType(w(P, $t));
            },
            enumerable: true
          };
          if (z) {
            z = kr(B, z);
            var jt = Fe[1];
            bt.set = function($t) {
              var Jt = Jc(this, Le, Ve + " setter"), on = [];
              z(ke, Jt, jt.toWireType(on, $t)), da(on);
            };
          }
          return Object.defineProperty(Le.registeredClass.instancePrototype, c, bt), [];
        }), [];
      });
    }, ip = (a, c, d) => {
      a = nn(a), Sr([], [
        c
      ], (p) => (p = p[0], t[a] = p.fromWireType(d), []));
    }, Qc = [], ar = [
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
    ], fa = (a) => {
      a > 9 && --ar[a + 1] === 0 && (M(ar[a] !== void 0, "Decref for unallocated handle."), ar[a], ar[a] = void 0, Qc.push(a));
    }, Qn = {
      toValue: (a) => (a || ht(`Cannot use deleted val. handle = ${a}`), M(a === 2 || ar[a] !== void 0 && a % 2 === 0, `invalid handle: ${a}`), ar[a]),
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
            const c = Qc.pop() || ar.length;
            return ar[c] = a, ar[c + 1] = 1, c;
          }
        }
      }
    }, op = {
      name: "emscripten::val",
      fromWireType: (a) => {
        var c = Qn.toValue(a);
        return fa(a), c;
      },
      toWireType: (a, c) => Qn.toHandle(c),
      readValueFromPointer: ji,
      destructorFunction: null
    }, ap = (a) => Sn(a, op), pa = (a, c, d) => {
      switch (c) {
        case 1:
          return d ? function(p) {
            return this.fromWireType(De[p]);
          } : function(p) {
            return this.fromWireType(Ue[p]);
          };
        case 2:
          return d ? function(p) {
            return this.fromWireType(ie[p >> 1]);
          } : function(p) {
            return this.fromWireType(we[p >> 1]);
          };
        case 4:
          return d ? function(p) {
            return this.fromWireType(Y[p >> 2]);
          } : function(p) {
            return this.fromWireType(G[p >> 2]);
          };
        default:
          throw new TypeError(`invalid integer width (${c}): ${a}`);
      }
    };
    function lp(a) {
      return a === 0 ? "object" : a === 1 ? "number" : "string";
    }
    var cp = (a, c, d, p, w) => {
      c = nn(c);
      const P = lp(w);
      switch (P) {
        case "object": {
          let ke = function() {
          };
          ke.values = {}, Sn(a, {
            name: c,
            constructor: ke,
            valueType: P,
            fromWireType: function(Le) {
              return this.constructor.values[Le];
            },
            toWireType: (Le, Ve) => Ve.value,
            readValueFromPointer: pa(c, d, p),
            destructorFunction: null
          }), Ks(c, ke);
          break;
        }
        case "number": {
          var I = {};
          Sn(a, {
            name: c,
            keysMap: I,
            valueType: P,
            fromWireType: (ke) => ke,
            toWireType: (ke, Le) => Le,
            readValueFromPointer: pa(c, d, p),
            destructorFunction: null
          }), Ks(c, I), delete t[c].argCount;
          break;
        }
        case "string": {
          var B = {}, z = {}, I = {};
          Sn(a, {
            name: c,
            valuesMap: B,
            reverseMap: z,
            keysMap: I,
            valueType: P,
            fromWireType: function(Le) {
              return this.reverseMap[Le];
            },
            toWireType: function(Le, Ve) {
              return this.valuesMap[Ve];
            },
            readValueFromPointer: pa(c, d, p),
            destructorFunction: null
          }), Ks(c, I), delete t[c].argCount;
          break;
        }
      }
    }, Zc = (a, c) => {
      var d = In[a];
      return d === void 0 && ht(`${c} has unknown type ${Gc(a)}`), d;
    }, up = (a, c, d) => {
      var p = Zc(a, "enum");
      switch (c = nn(c), p.valueType) {
        case "object": {
          var w = p.constructor, P = Object.create(p.constructor.prototype, {
            value: {
              value: d
            },
            constructor: {
              value: zi(`${p.name}_${c}`, function() {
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
    }, dp = (a, c) => {
      switch (c) {
        case 4:
          return function(d) {
            return this.fromWireType(lt[d >> 2]);
          };
        case 8:
          return function(d) {
            return this.fromWireType(te[d >> 3]);
          };
        default:
          throw new TypeError(`invalid float width (${c}): ${a}`);
      }
    }, hp = (a, c, d) => {
      c = nn(c), Sn(a, {
        name: c,
        fromWireType: (p) => p,
        toWireType: (p, w) => {
          if (typeof w != "number" && typeof w != "boolean") throw new TypeError(`Cannot convert ${Kn(w)} to ${c}`);
          return w;
        },
        readValueFromPointer: dp(c, d),
        destructorFunction: null
      });
    }, fp = (a, c, d, p, w, P, I, B) => {
      var z = ua(c, d);
      a = nn(a), a = Kc(a), w = kr(p, w, I), Ks(a, function() {
        vs(`Cannot call ${a} due to unbound types`, z);
      }, c - 1), Sr([], z, (ke) => {
        var Le = [
          ke[0],
          null
        ].concat(ke.slice(1));
        return qc(a, ha(a, Le, null, w, P, I), c - 1), [];
      });
    }, pp = (a, c, d, p, w) => {
      c = nn(c);
      const P = p === 0;
      let I = (z) => z;
      if (P) {
        var B = 32 - 8 * d;
        I = (z) => z << B >>> B, w = I(w);
      }
      Sn(a, {
        name: c,
        fromWireType: I,
        toWireType: (z, ke) => {
          if (typeof ke != "number" && typeof ke != "boolean") throw new TypeError(`Cannot convert "${Kn(ke)}" to ${c}`);
          return _r(c, ke, p, w), ke;
        },
        readValueFromPointer: Kr(c, d, p !== 0),
        destructorFunction: null
      });
    }, mp = (a, c, d) => {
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
      function P(I) {
        var B = G[I >> 2], z = G[I + 4 >> 2];
        return new w(De.buffer, z, B);
      }
      d = nn(d), Sn(a, {
        name: d,
        fromWireType: P,
        readValueFromPointer: P
      }, {
        ignoreDuplicateRegistrations: true
      });
    }, gp = (a, c, d) => (M(typeof d == "number", "stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), pn(a, Ue, c, d)), vp = (a, c) => {
      c = nn(c), Sn(a, {
        name: c,
        fromWireType(d) {
          var p = G[d >> 2], w = d + 4, P;
          return P = Je(w, p, true), Fr(d), P;
        },
        toWireType(d, p) {
          p instanceof ArrayBuffer && (p = new Uint8Array(p));
          var w, P = typeof p == "string";
          P || ArrayBuffer.isView(p) && p.BYTES_PER_ELEMENT == 1 || ht("Cannot pass non-string to std::string"), P ? w = Ft(p) : w = p.length;
          var I = ga(4 + w + 1), B = I + 4;
          return G[I >> 2] = w, P ? gp(p, B, w + 1) : Ue.set(p, B), d !== null && d.push(Fr, I), I;
        },
        readValueFromPointer: ji,
        destructorFunction(d) {
          Fr(d);
        }
      });
    }, eu = globalThis.TextDecoder ? new TextDecoder("utf-16le") : void 0, yp = (a, c, d) => {
      M(a % 2 == 0, "Pointer passed to UTF16ToString must be aligned to two bytes!");
      var p = a >> 1, w = Ae(we, p, c / 2, d);
      if (w - p > 16 && eu) return eu.decode(we.subarray(p, w));
      for (var P = "", I = p; I < w; ++I) {
        var B = we[I];
        P += String.fromCharCode(B);
      }
      return P;
    }, bp = (a, c, d) => {
      if (M(c % 2 == 0, "Pointer passed to stringToUTF16 must be aligned to two bytes!"), M(typeof d == "number", "stringToUTF16(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), d ?? (d = 2147483647), d < 2) return 0;
      d -= 2;
      for (var p = c, w = d < a.length * 2 ? d / 2 : a.length, P = 0; P < w; ++P) {
        var I = a.charCodeAt(P);
        ie[c >> 1] = I, c += 2;
      }
      return ie[c >> 1] = 0, c - p;
    }, wp = (a) => a.length * 2, _p = (a, c, d) => {
      M(a % 4 == 0, "Pointer passed to UTF32ToString must be aligned to four bytes!");
      for (var p = "", w = a >> 2, P = 0; !(P >= c / 4); P++) {
        var I = G[w + P];
        if (!I && !d) break;
        p += String.fromCodePoint(I);
      }
      return p;
    }, kp = (a, c, d) => {
      if (M(c % 4 == 0, "Pointer passed to stringToUTF32 must be aligned to four bytes!"), M(typeof d == "number", "stringToUTF32(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"), d ?? (d = 2147483647), d < 4) return 0;
      for (var p = c, w = p + d - 4, P = 0; P < a.length; ++P) {
        var I = a.codePointAt(P);
        if (I > 65535 && P++, Y[c >> 2] = I, c += 4, c + 4 > w) break;
      }
      return Y[c >> 2] = 0, c - p;
    }, Sp = (a) => {
      for (var c = 0, d = 0; d < a.length; ++d) {
        var p = a.codePointAt(d);
        p > 65535 && d++, c += 4;
      }
      return c;
    }, xp = (a, c, d) => {
      d = nn(d);
      var p, w, P;
      c === 2 ? (p = yp, w = bp, P = wp) : (M(c === 4, "only 2-byte and 4-byte strings are currently supported"), p = _p, w = kp, P = Sp), Sn(a, {
        name: d,
        fromWireType: (I) => {
          var B = G[I >> 2], z = p(I + 4, B * c, true);
          return Fr(I), z;
        },
        toWireType: (I, B) => {
          typeof B != "string" && ht(`Cannot pass non-string to C++ string type ${d}`);
          var z = P(B), ke = ga(4 + z + c);
          return G[ke >> 2] = z / c, w(B, ke + 4, z + c), I !== null && I.push(Fr, ke), ke;
        },
        readValueFromPointer: ji,
        destructorFunction(I) {
          Fr(I);
        }
      });
    }, Tp = (a, c) => {
      c = nn(c), Sn(a, {
        isVoid: true,
        name: c,
        fromWireType: () => {
        },
        toWireType: (d, p) => {
        }
      });
    }, ma = [], Ep = (a) => {
      var c = ma.length;
      return ma.push(a), c;
    }, Ap = (a, c) => {
      for (var d = new Array(a), p = 0; p < a; ++p) d[p] = Zc(G[c + p * 4 >> 2], `parameter ${p}`);
      return d;
    }, Mp = (a, c, d) => {
      var p = [], w = a(p, d);
      return p.length && (G[c >> 2] = Qn.toHandle(p)), w;
    }, Pp = {}, tu = (a) => {
      var c = Pp[a];
      return c === void 0 ? nn(a) : c;
    }, Cp = (a, c, d) => {
      var p = 8, [w, ...P] = Ap(a, c), I = w.toWireType.bind(w), B = P.map((Fe) => Fe.readValueFromPointer.bind(Fe));
      a--;
      var z = {
        toValue: Qn.toValue
      }, ke = B.map((Fe, rt) => {
        var bt = `argFromPtr${rt}`;
        return z[bt] = Fe, `${bt}(args${rt ? "+" + rt * p : ""})`;
      }), Le;
      switch (d) {
        case 0:
          Le = "toValue(handle)";
          break;
        case 2:
          Le = "new (toValue(handle))";
          break;
        case 3:
          Le = "";
          break;
        case 1:
          z.getStringOrSymbol = tu, Le = "toValue(handle)[getStringOrSymbol(methodName)]";
          break;
      }
      Le += `(${ke})`, w.isVoid || (z.toReturnWire = I, z.emval_returnValue = Mp, Le = `return emval_returnValue(toReturnWire, destructorsRef, ${Le})`), Le = `return function (handle, methodName, destructorsRef, args) {
${Le}
}`;
      var Ve = new Function(Object.keys(z), Le)(...Object.values(z)), He = `methodCaller<(${P.map((Fe) => Fe.name)}) => ${w.name}>`;
      return Ep(zi(He, Ve));
    }, Rp = (a) => {
      a > 9 && (ar[a + 1] += 1);
    }, Lp = (a, c, d, p, w) => ma[a](c, d, p, w), Ip = () => Qn.toHandle([]), Op = (a) => Qn.toHandle(tu(a)), Fp = () => Qn.toHandle({}), Np = (a) => {
      var c = Qn.toValue(a);
      da(c), fa(a);
    }, Dp = (a, c, d) => {
      a = Qn.toValue(a), c = Qn.toValue(c), d = Qn.toValue(d), a[c] = d;
    }, Bp = () => Date.now(), $p = () => 2147483648, Up = (a, c) => (M(c, "alignment argument is required"), Math.ceil(a / c) * c), Wp = (a) => {
      var c = qi.buffer.byteLength, d = (a - c + 65535) / 65536 | 0;
      try {
        return qi.grow(d), Q(), 1;
      } catch (p) {
        C(`growMemory: Attempted to grow heap from ${c} bytes to ${a} bytes, but got error: ${p}`);
      }
    }, zp = (a) => {
      var c = Ue.length;
      a >>>= 0, M(a > c);
      var d = $p();
      if (a > d) return C(`Cannot enlarge memory, requested ${a} bytes, but the limit is ${d} bytes!`), false;
      for (var p = 1; p <= 4; p *= 2) {
        var w = c * (1 + 0.2 / p);
        w = Math.min(w, a + 100663296);
        var P = Math.min(d, Up(Math.max(a, w), 65536)), I = Wp(P);
        if (I) return true;
      }
      return C(`Failed to grow the heap from ${c} bytes to ${P} bytes, not enough memory!`), false;
    }, nu = 0, ru = () => Te || nu > 0, Hp = (a) => {
      var _a3;
      ru() || ((_a3 = t.onExit) == null ? void 0 : _a3.call(t, a), O = true), f(a, new $(a));
    }, jp = (a, c) => {
      if (um(), ru() && !c) {
        var d = `program exited (with status: ${a}), but keepRuntimeAlive() is set (counter=${nu}) due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)`;
        se == null ? void 0 : se(d), C(d);
      }
      Hp(a);
    }, Vp = jp;
    function qp(a) {
      try {
        var c = Bt.getStreamFromFD(a);
        return b.close(c), 0;
      } catch (d) {
        if (typeof b > "u" || d.name !== "ErrnoError") throw d;
        return d.errno;
      }
    }
    var Yp = (a, c, d, p) => {
      for (var w = 0, P = 0; P < d; P++) {
        var I = G[c >> 2], B = G[c + 4 >> 2];
        c += 8;
        var z = b.read(a, De, I, B, p);
        if (z < 0) return -1;
        if (w += z, z < B) break;
      }
      return w;
    };
    function Gp(a, c, d, p) {
      try {
        var w = Bt.getStreamFromFD(a), P = Yp(w, c, d);
        return G[p >> 2] = P, 0;
      } catch (I) {
        if (typeof b > "u" || I.name !== "ErrnoError") throw I;
        return I.errno;
      }
    }
    var Xp = 9007199254740992, Kp = -9007199254740992, Jp = (a) => a < Kp || a > Xp ? NaN : Number(a);
    function Qp(a, c, d, p) {
      c = Jp(c);
      try {
        if (isNaN(c)) return 61;
        var w = Bt.getStreamFromFD(a);
        return b.llseek(w, c, d), Ne[p >> 3] = BigInt(w.position), w.getdents && c === 0 && d === 0 && (w.getdents = null), 0;
      } catch (P) {
        if (typeof b > "u" || P.name !== "ErrnoError") throw P;
        return P.errno;
      }
    }
    var Zp = (a, c, d, p) => {
      for (var w = 0, P = 0; P < d; P++) {
        var I = G[c >> 2], B = G[c + 4 >> 2];
        c += 8;
        var z = b.write(a, De, I, B, p);
        if (z < 0) return -1;
        if (w += z, z < B) break;
      }
      return w;
    };
    function em(a, c, d, p) {
      try {
        var w = Bt.getStreamFromFD(a), P = Zp(w, c, d);
        return G[p >> 2] = P, 0;
      } catch (I) {
        if (typeof b > "u" || I.name !== "ErrnoError") throw I;
        return I.errno;
      }
    }
    var tm = (...a) => b.createPath(...a), nm = (...a) => b.unlink(...a), rm = (...a) => b.createLazyFile(...a), sm = (...a) => b.createDevice(...a);
    b.createPreloadedFile = kn, b.preloadFile = Dt, b.staticInit(), ca(), Xf(), M(ar.length === 5 * 2);
    {
      if (t.noExitRuntime && (Te = t.noExitRuntime), t.preloadPlugins && (Nt = t.preloadPlugins), t.print && (k = t.print), t.printErr && (C = t.printErr), t.wasmBinary && (S = t.wasmBinary), am(), t.arguments && t.arguments, t.thisProgram && t.thisProgram, M(typeof t.memoryInitializerPrefixURL > "u", "Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead"), M(typeof t.pthreadMainPrefixURL > "u", "Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead"), M(typeof t.cdInitializerPrefixURL > "u", "Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead"), M(typeof t.filePackagePrefixURL > "u", "Module.filePackagePrefixURL option was removed, use Module.locateFile instead"), M(typeof t.read > "u", "Module.read option was removed"), M(typeof t.readAsync > "u", "Module.readAsync option was removed (modify readAsync in JS)"), M(typeof t.readBinary > "u", "Module.readBinary option was removed (modify readBinary in JS)"), M(typeof t.setWindowTitle > "u", "Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)"), M(typeof t.TOTAL_MEMORY > "u", "Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY"), M(typeof t.ENVIRONMENT > "u", "Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)"), M(typeof t.STACK_SIZE > "u", "STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time"), M(typeof t.wasmMemory > "u", "Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally"), M(typeof t.INITIAL_MEMORY > "u", "Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically"), t.preInit) for (typeof t.preInit == "function" && (t.preInit = [
        t.preInit
      ]); t.preInit.length > 0; ) t.preInit.shift()();
      D("preInit");
    }
    t.addRunDependency = Pt, t.removeRunDependency = tt, t.FS_preloadFile = Dt, t.FS_unlink = nm, t.FS_createPath = tm, t.FS_createDevice = sm, t.FS = b, t.FS_createDataFile = ir, t.FS_createLazyFile = rm;
    var im = [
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
    im.forEach(ee);
    var om = [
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
    om.forEach(me);
    function am() {
      le("fetchSettings"), le("logReadFiles"), le("loadSplitModule"), le("onMalloc"), le("onRealloc"), le("onFree"), le("onSbrkGrow");
    }
    var su = V("___getTypeName"), ga = V("_malloc"), Fr = V("_free"), va = V("_fflush"), ya = V("_emscripten_stack_get_end"), iu = V("_strerror"), ou = V("_emscripten_stack_init"), qi = V("wasmMemory"), ba = V("wasmTable");
    function lm(a) {
      M(typeof a.__getTypeName < "u", "missing Wasm export: __getTypeName"), M(typeof a.malloc < "u", "missing Wasm export: malloc"), M(typeof a.free < "u", "missing Wasm export: free"), M(typeof a.fflush < "u", "missing Wasm export: fflush"), M(typeof a.emscripten_stack_get_end < "u", "missing Wasm export: emscripten_stack_get_end"), M(typeof a.emscripten_stack_get_base < "u", "missing Wasm export: emscripten_stack_get_base"), M(typeof a.strerror < "u", "missing Wasm export: strerror"), M(typeof a.emscripten_stack_init < "u", "missing Wasm export: emscripten_stack_init"), M(typeof a.emscripten_stack_get_free < "u", "missing Wasm export: emscripten_stack_get_free"), M(typeof a._emscripten_stack_restore < "u", "missing Wasm export: _emscripten_stack_restore"), M(typeof a._emscripten_stack_alloc < "u", "missing Wasm export: _emscripten_stack_alloc"), M(typeof a.emscripten_stack_get_current < "u", "missing Wasm export: emscripten_stack_get_current"), M(typeof a.memory < "u", "missing Wasm export: memory"), M(typeof a.__indirect_function_table < "u", "missing Wasm export: __indirect_function_table"), su = q("__getTypeName", 1), ga = q("malloc", 1), Fr = q("free", 1), va = q("fflush", 1), ya = a.emscripten_stack_get_end, a.emscripten_stack_get_base, iu = q("strerror", 1), ou = a.emscripten_stack_init, a.emscripten_stack_get_free, a._emscripten_stack_restore, a._emscripten_stack_alloc, a.emscripten_stack_get_current, qi = t.wasmMemory = a.memory, ba = a.__indirect_function_table;
    }
    var au = {
      __assert_fail: Ot,
      __cxa_throw: _t2,
      __syscall_fcntl64: yn,
      __syscall_ioctl: Vn,
      __syscall_openat: Gn,
      _abort_js: wn,
      _embind_register_bigint: Xs,
      _embind_register_bool: ms,
      _embind_register_class: Qf,
      _embind_register_class_constructor: np,
      _embind_register_class_function: rp,
      _embind_register_class_property: sp,
      _embind_register_constant: ip,
      _embind_register_emval: ap,
      _embind_register_enum: cp,
      _embind_register_enum_value: up,
      _embind_register_float: hp,
      _embind_register_function: fp,
      _embind_register_integer: pp,
      _embind_register_memory_view: mp,
      _embind_register_std_string: vp,
      _embind_register_std_wstring: xp,
      _embind_register_void: Tp,
      _emval_create_invoker: Cp,
      _emval_decref: fa,
      _emval_incref: Rp,
      _emval_invoke: Lp,
      _emval_new_array: Ip,
      _emval_new_cstring: Op,
      _emval_new_object: Fp,
      _emval_run_destructors: Np,
      _emval_set_property: Dp,
      emscripten_date_now: Bp,
      emscripten_resize_heap: zp,
      exit: Vp,
      fd_close: qp,
      fd_read: Gp,
      fd_seek: Qp,
      fd_write: em
    }, lu;
    function cm() {
      ou(), L();
    }
    function wa() {
      if (ge > 0) {
        We = wa;
        return;
      }
      if (cm(), pe(), ge > 0) {
        We = wa;
        return;
      }
      function a() {
        var _a3;
        M(!lu), lu = true, t.calledRun = true, !O && (xe(), ae == null ? void 0 : ae(t), (_a3 = t.onRuntimeInitialized) == null ? void 0 : _a3.call(t), D("onRuntimeInitialized"), M(!t._main, 'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]'), Ce());
      }
      t.setStatus ? (t.setStatus("Running..."), setTimeout(() => {
        setTimeout(() => t.setStatus(""), 1), a();
      }, 1)) : a(), U();
    }
    function um() {
      var _a3;
      var a = k, c = C, d = false;
      k = C = (z) => {
        d = true;
      };
      try {
        va(0);
        for (var p of [
          "stdout",
          "stderr"
        ]) {
          var w = b.analyzePath("/dev/" + p);
          if (!w) return;
          var P = w.object, I = P.rdev, B = yt.ttys[I];
          ((_a3 = B == null ? void 0 : B.output) == null ? void 0 : _a3.length) && (d = true);
        }
      } catch {
      }
      k = a, C = c, d && Ke("stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.");
    }
    var ys;
    ys = await ne(), wa(), Se ? e = t : e = new Promise((a, c) => {
      ae = a, se = c;
    });
    for (const a of Object.keys(t)) a in n || Object.defineProperty(n, a, {
      configurable: true,
      get() {
        _e2(`Access to module property ('${a}') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.`);
      }
    });
    return e;
  }
  const Yn = (n) => n;
  function ll(n) {
    return true;
  }
  let Xi = null;
  function zm() {
    return Xi || (Xi = Wm({
      print: (n) => console.log("micropolisengine:", n),
      printErr: (n) => console.error("micropolisengine: ERROR:", n),
      setStatus: (n) => console.log("micropolisengine: status:", n),
      locateFile: (n) => Yn(n.startsWith("/") ? n : `/${n}`),
      onRuntimeInitialized: () => console.log("micropolisengine: runtime initialized")
    }), Xi);
  }
  function Ud(n) {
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
  function pu(n, e) {
    const t = Ud(n);
    if (!t) return null;
    const r = e.getMapAddress() / 2, s = r + e.getMapSize() / 2, o = t.subarray(r, s), l = e.getMopAddress() / 2, u = l + e.getMopSize() / 2, h = t.subarray(l, u);
    return {
      mapData: o,
      mopData: h
    };
  }
  let xr = null, Un = null;
  const Aa = "__MICROPOLIS_SINGLETON__";
  function oc() {
    const n = globalThis;
    return n[Aa] || (n[Aa] = {
      simulator: null,
      engine: null,
      viewCount: 0
    }), n[Aa];
  }
  async function Hm() {
    const n = oc();
    return n.engine ? (xr = n.engine, xr) : xr ? (n.engine = xr, xr) : (xr = await zm(), n.engine = xr, xr);
  }
  class jm {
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
      __publicField(this, "speed", Hs(Yo));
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
      if (this.disposed = false, this.micropolisengine = await Hm(), this.micropolisengine === null) {
        console.warn("MicropolisSimulator: error loading engine module.");
        return;
      }
      if (this.micropolis = new xr.Micropolis(), this.micropolis === null) {
        console.warn("MicropolisSimulator: error creating Micropolis instance.");
        return;
      }
      e ? (this.callback = new this.micropolisengine.JSCallback(e), this.micropolis.setCallback(this.callback, this)) : this.callback = null, this.render = t || (() => {
      });
      const r = pu(this.micropolisengine, this.micropolis);
      r ? (this.mapData = r.mapData, this.mopData = r.mopData) : console.warn("MicropolisSimulator: HEAPU16 view unavailable; mapData/mopData left null"), this.micropolis.init(), this.isInitialized = true;
    }
    syncMapViews() {
      if (!this.micropolisengine || !this.micropolis) return false;
      const e = pu(this.micropolisengine, this.micropolis);
      return e ? (this.mapData = e.mapData, this.mopData = e.mopData, true) : false;
    }
    fillMopTiles(e) {
      if (this.mopData) for (let t = 0; t < this.mopData.length; t++) this.mopData[t] = e;
    }
    rotateMapTiles(e) {
      if (!this.mapData || !this.micropolisengine) return;
      const t = 1023, r = this.micropolisengine.WORLD_W * this.micropolisengine.WORLD_H;
      for (let s = 0; s < this.mapData.length; s++) {
        let o = this.mapData[s], l = o & t;
        l += e + 10 * r, l %= r, o = o & ~t | l & t, this.mapData[s] = o;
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
  async function Vm(n, e) {
    const t = oc();
    if (t.simulator && (Un = t.simulator), Un ? Un.registerRenderCallback(e || (() => {
    })) : (Un = new jm(), await Un.initialize(n, e), Un.registerRenderCallback(e || (() => {
    })), Un.loadDefaultCityOnce(), Un.micropolis.enableDisasters = true, Un.setSpeed(Un.speed), Un.setPaused(false), t.simulator = Un), t.viewCount = (t.viewCount || 0) + 1, t.viewCount === 1) try {
      Un.setPaused(false);
    } catch {
    }
    return Un;
  }
  function qm(n) {
    const e = oc();
    if (e.simulator && (n && e.simulator.unregisterRenderCallback(n), e.viewCount = Math.max(0, (e.viewCount || 0) - 1), e.viewCount, e.viewCount === 0)) try {
      e.simulator.setPaused(true);
    } catch {
    }
  }
  const Ym = {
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
  function Bs(n) {
    return n < 0 ? "" : Ym[n] ?? `City message #${n}`;
  }
  const Wd = /* @__PURE__ */ new Set([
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
  ]), Gm = /* @__PURE__ */ new Set([
    20,
    23,
    41,
    42
  ]), dr = [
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
  ], zd = "micropolis-tile-set";
  function Xm() {
    var _a2;
    try {
      const n = Number((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(zd));
      return Number.isInteger(n) && n >= 0 && n < dr.length ? n : 0;
    } catch {
      return 0;
    }
  }
  function ac(n) {
    var _a2;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem(zd, String(n));
    } catch {
    }
  }
  let rn = K(null);
  function xn() {
    var _a2;
    const n = (_a2 = i(rn)) == null ? void 0 : _a2.micropolis;
    if (!n) throw new Error("micropolisReactive: attach MicropolisSimulator before engine access");
    return n;
  }
  let xo = K(0), ss = K(0), is = K(0), To = K(""), cl = K(""), ul = K(0), dl = K(0), hl = K(0), Eo = K(0), Ao = K(0), Mo = K(1), fi = K(false), Ma = K(qt(Yo)), fl = K(0), Pa = K(0), Po = K(0), Mn = K(0), mu = K(0), gu = K(qt({
    x: 0,
    y: 0,
    w: 0,
    h: 0
  })), Co = K(0), fo = K(0), pl = K(0), ml = K(-1), gl = K(0), vl = K(0), yl = K(false), bl = K(false), oi = K(false), po = K(qt({
    visible: false
  })), wl = K(0), _l = K(0), kl = K(0);
  function Zt() {
    var _a2, _b2;
    const n = (_a2 = i(rn)) == null ? void 0 : _a2.micropolis;
    n && (R(xo, n.totalFunds, true), R(ss, n.cityYear, true), R(is, n.cityMonth, true), R(To, n.cityName, true), R(cl, n.cityFileName, true), R(Eo, ((_b2 = n.gameLevel) == null ? void 0 : _b2.value) ?? Number(n.gameLevel), true), R(Ao, n.simSpeed, true), R(Mo, n.simPasses, true), R(fi, n.simPaused, true), R(Po, n.cityTax, true), R(wl, n.cityPop, true), R(_l, n.cityScore, true), R(kl, n.cityTime, true));
  }
  let Ca = null, Ro = K(null), Hd = null, jd = null, Sl = null;
  const xl = /* @__PURE__ */ new Set();
  function Ra() {
    for (const n of xl) try {
      n();
    } catch (e) {
      console.warn("a city-replaced listener failed:", e);
    }
  }
  const Tl = /* @__PURE__ */ new Set();
  let El = K(qt({
    strength: 0,
    at: 0
  }));
  const vu = 2e3;
  let Zr = qt([]);
  class Km {
    autoGoto(e, t, r, s, o) {
      var _a2;
      (_a2 = i(Ro)) == null ? void 0 : _a2(r, s, true);
    }
    didGenerateMap(e, t, r) {
      Zt(), Qt(Mn), Ra();
    }
    didLoadCity(e, t, r) {
      Zt(), Qt(Mn), Ra();
    }
    didLoadScenario(e, t, r, s) {
      Zt(), Ra();
    }
    didLoseGame(e, t) {
      Zt();
    }
    didSaveCity(e, t, r) {
      Zt();
    }
    didTool(e, t, r, s, o) {
      Qt(Mn);
    }
    didWinGame(e, t) {
      Zt();
    }
    didntLoadCity(e, t, r) {
    }
    didntSaveCity(e, t, r) {
    }
    makeSound(e, t, r, s, o, l) {
      Hd == null ? void 0 : Hd(r, s, o, l);
    }
    newGame(e, t) {
      Zt(), Qt(Mn);
    }
    saveCityAs(e, t, r) {
      Zt();
    }
    sendMessage(e, t, r, s, o, l, u) {
      var _a2, _b2, _c2;
      R(ml, r, true), R(gl, s, true), R(vl, o, true), R(yl, l, true), R(bl, u, true);
      const h = Zr[Zr.length - 1];
      if (r > 0 && !(h && h.index === r && h.year === i(ss) && h.month === i(is))) {
        Zr.push({
          index: r,
          x: s,
          y: o,
          picture: l,
          important: u,
          year: i(ss),
          month: i(is)
        });
        for (const f of Tl) try {
          f({
            index: r,
            x: s,
            y: o,
            important: u,
            year: i(ss),
            month: i(is)
          });
        } catch (g) {
          console.warn("a city message listener failed:", g);
        }
        s >= 0 && o >= 0 && Wd.has(r) && ((_b2 = (_a2 = i(rn)) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.autoGoto) && ((_c2 = i(Ro)) == null ? void 0 : _c2(s, o, true)), Zr.length > vu && Zr.splice(0, Zr.length - vu);
      }
    }
    showBudgetAndWait(e, t) {
      R(oi, true), Qt(Co), jd == null ? void 0 : jd();
    }
    showZoneStatus(e, t, r, s, o, l, u, h, f, g) {
      R(po, {
        visible: true,
        tileCategory: r,
        populationDensity: s,
        landValue: o,
        crimeRate: l,
        pollution: u,
        growthRate: h,
        x: f,
        y: g
      }, true);
    }
    simulateRobots(e, t) {
    }
    simulateChurch(e, t, r, s, o) {
    }
    startEarthquake(e, t, r) {
      Qt(Mn), R(El, {
        strength: r,
        at: performance.now()
      }, true), Sl == null ? void 0 : Sl(r);
    }
    startGame(e, t) {
      Zt();
    }
    startScenario(e, t, r) {
      Zt();
    }
    updateBudget(e, t) {
      Qt(Co);
    }
    updateCityName(e, t, r) {
      R(To, r, true);
    }
    updateDate(e, t, r, s) {
      R(ss, r, true), R(is, s, true);
    }
    updateDemand(e, t, r, s, o) {
      R(ul, r, true), R(dl, s, true), R(hl, o, true);
    }
    updateEvaluation(e, t) {
      Qt(fo);
    }
    updateFunds(e, t, r) {
      R(xo, r, true);
    }
    updateGameLevel(e, t, r) {
      R(Eo, r, true);
    }
    updateHistory(e, t) {
      Qt(pl);
    }
    updateMap(e, t) {
      Qt(Mn);
    }
    updateOptions(e, t) {
      Qt(fl), Zt();
    }
    updatePasses(e, t, r) {
      R(Mo, r, true);
    }
    updatePaused(e, t, r) {
      R(fi, r, true);
    }
    updateSpeed(e, t, r) {
      R(Ao, r, true);
    }
    updateTaxRate(e, t, r) {
      R(Po, r, true);
    }
    delete() {
    }
  }
  const Jm = new Km();
  function Qm() {
    var _a2, _b2, _c2;
    const n = (_a2 = i(rn)) == null ? void 0 : _a2.micropolis;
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
  function Vd() {
    var _a2;
    const n = (_a2 = i(rn)) == null ? void 0 : _a2.micropolisengine;
    return n ? {
      w: n.WORLD_W,
      h: n.WORLD_H
    } : null;
  }
  function La(n, e) {
    const t = Vd();
    return !t || n < 0 || e < 0 || n >= t.w || e >= t.h ? null : e * t.w + n;
  }
  const oe = {
    get engineCallback() {
      return Jm;
    },
    attach(n) {
      var _a2;
      R(rn, n, true), n.onPausedChange = (e) => {
        R(fi, e, true);
      }, n.onSpeedChange = (e) => {
        R(Ma, e.id, true);
      }, n.onTileSetChange = (e) => {
        R(Pa, e, true), ac(e);
      }, R(Pa, n.tileSet ?? 0, true), R(Ma, ((_a2 = n.speed) == null ? void 0 : _a2.id) ?? Yo, true), Zt();
    },
    detach() {
      i(rn) && (i(rn).onPausedChange = null, i(rn).onSpeedChange = null, i(rn).onTileSetChange = null), R(rn, null);
    },
    syncFromEngine: Zt,
    get quake() {
      return i(El);
    },
    get simulator() {
      return i(rn);
    },
    get wasmModule() {
      var _a2;
      return ((_a2 = i(rn)) == null ? void 0 : _a2.micropolisengine) ?? null;
    },
    memory: {
      get mapU16() {
        var _a2;
        return ((_a2 = i(rn)) == null ? void 0 : _a2.mapData) ?? null;
      },
      get mopU16() {
        var _a2;
        return ((_a2 = i(rn)) == null ? void 0 : _a2.mopData) ?? null;
      },
      get heapU16() {
        var _a2;
        const n = (_a2 = i(rn)) == null ? void 0 : _a2.micropolisengine;
        return n ? Ud(n) : null;
      },
      get mapWordLength() {
        var _a2;
        const n = (_a2 = i(rn)) == null ? void 0 : _a2.micropolis;
        return n ? n.getMapSize() / 2 : 0;
      },
      get mopWordLength() {
        var _a2;
        const n = (_a2 = i(rn)) == null ? void 0 : _a2.micropolis;
        return n ? n.getMopSize() / 2 : 0;
      },
      bounds: Vd,
      tileLinearIndex: La,
      mapByteAddress() {
        var _a2, _b2;
        return ((_b2 = (_a2 = i(rn)) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.getMapAddress()) ?? 0;
      },
      mopByteAddress() {
        var _a2, _b2;
        return ((_b2 = (_a2 = i(rn)) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.getMopAddress()) ?? 0;
      }
    },
    peek: {
      scalars: Qm,
      tile(n, e) {
        var _a2;
        const t = (_a2 = i(rn)) == null ? void 0 : _a2.micropolis;
        return !t || La(n, e) === null ? null : t.getTile(n, e);
      }
    },
    poke: {
      setTile(n, e, t) {
        const r = xn();
        La(n, e) !== null && (r.setTile(n, e, t), Qt(Mn));
      },
      setFunds(n) {
        xn().setFunds(n), Zt();
      },
      setCityTax(n) {
        xn().setCityTax(n), Zt();
      },
      setPasses(n) {
        xn().setPasses(n), Zt();
      },
      setSpeed(n) {
        xn().setSpeed(n), Zt();
      },
      setGameLevel(n) {
        xn().setGameLevel(n), Zt();
      },
      pause() {
        xn().pause(), Zt();
      },
      resume() {
        xn().resume(), Zt();
      },
      doTool(n, e, t) {
        const r = xn().doTool(n, e, t);
        return Qt(Mn), r;
      },
      loadCity(n) {
        const e = xn().loadCity(n);
        return Zt(), Qt(Mn), e;
      },
      generateSomeRandomCity() {
        xn().generateSomeRandomCity(), Zt(), Qt(Mn);
      },
      clearMap() {
        xn().clearMap(), Zt(), Qt(Mn);
      },
      generateMap(n) {
        xn().generateMap(n), Zt(), Qt(Mn);
      },
      updateMaps() {
        xn().updateMaps(), Qt(Mn);
      },
      updateEvaluation() {
        xn().updateEvaluation(), Qt(fo);
      },
      updateFundsFromEngine() {
        xn().updateFunds(), Zt();
      },
      doBudget() {
        xn().doBudget(), Zt(), R(oi, false);
      },
      setAutoBudget(n) {
        xn().setAutoBudget(n), Zt();
      },
      bumpMap() {
        Qt(Mn);
      }
    },
    registerMapPan(n) {
      R(Ro, n, true);
    },
    registerEarthquake(n) {
      Sl = n;
    },
    onCityReplaced(n) {
      return xl.add(n), () => void xl.delete(n);
    },
    onCityMessage(n) {
      return Tl.add(n), () => void Tl.delete(n);
    },
    shakeFor(n) {
      Qt(Mn), R(El, {
        strength: n,
        at: performance.now()
      }, true), Sl == null ? void 0 : Sl(n);
    },
    registerBudgetWait(n) {
      jd = n;
    },
    get messageLog() {
      return Zr;
    },
    registerMapCamera(n) {
      Ca = n;
    },
    get mapCamera() {
      return (Ca == null ? void 0 : Ca.get()) ?? null;
    },
    setMapCamera(n) {
      Ca == null ? void 0 : Ca.set(n);
    },
    panMapTo(n, e, t = false) {
      var _a2;
      (_a2 = i(Ro)) == null ? void 0 : _a2(n, e, t);
    },
    registerSound(n) {
      Hd = n;
    },
    clearBudgetModalRequest() {
      R(oi, false);
    },
    clearZoneStatus() {
      R(po, {
        visible: false
      }, true);
    },
    get attachedSimulator() {
      return i(rn);
    },
    get totalFunds() {
      return i(xo);
    },
    get cityYear() {
      return i(ss);
    },
    get cityMonth() {
      return i(is);
    },
    get cityName() {
      return i(To);
    },
    get cityFileName() {
      return i(cl);
    },
    get demandR() {
      return i(ul);
    },
    get demandC() {
      return i(dl);
    },
    get demandI() {
      return i(hl);
    },
    get gameLevel() {
      return i(Eo);
    },
    get simSpeed() {
      return i(Ao);
    },
    get simPasses() {
      return i(Mo);
    },
    get simPaused() {
      return i(fi);
    },
    get speedId() {
      return i(Ma);
    },
    get tileSet() {
      return i(Pa);
    },
    get optionsRevision() {
      return i(fl);
    },
    bumpOptions() {
      Qt(fl);
    },
    get cityTax() {
      return i(Po);
    },
    get mapRevision() {
      return i(Mn);
    },
    get mapCameraRevision() {
      return i(mu);
    },
    bumpMapCameraRevision() {
      Qt(mu);
    },
    get mapView() {
      return i(gu);
    },
    setMapView(n, e, t, r) {
      R(gu, {
        x: n,
        y: e,
        w: t,
        h: r
      }, true);
    },
    get budgetRevision() {
      return i(Co);
    },
    get evaluationRevision() {
      return i(fo);
    },
    get historyRevision() {
      return i(pl);
    },
    get messageIndex() {
      return i(ml);
    },
    get messageX() {
      return i(gl);
    },
    get messageY() {
      return i(vl);
    },
    get messagePicture() {
      return i(yl);
    },
    get messageImportant() {
      return i(bl);
    },
    get budgetModalRequested() {
      return i(oi);
    },
    get zoneStatus() {
      return i(po);
    },
    get cityPop() {
      return i(wl);
    },
    get cityScore() {
      return i(_l);
    },
    get cityTime() {
      return i(kl);
    },
    get worldWidth() {
      var _a2, _b2;
      return ((_b2 = (_a2 = i(rn)) == null ? void 0 : _a2.micropolisengine) == null ? void 0 : _b2.WORLD_W) ?? 0;
    },
    get worldHeight() {
      var _a2, _b2;
      return ((_b2 = (_a2 = i(rn)) == null ? void 0 : _a2.micropolisengine) == null ? void 0 : _b2.WORLD_H) ?? 0;
    },
    getSnapshot() {
      var _a2, _b2, _c2, _d2;
      return {
        totalFunds: i(xo),
        cityYear: i(ss),
        cityMonth: i(is),
        cityName: i(To),
        cityFileName: i(cl),
        demandR: i(ul),
        demandC: i(dl),
        demandI: i(hl),
        gameLevel: i(Eo),
        simSpeed: i(Ao),
        simPasses: i(Mo),
        simPaused: i(fi),
        cityTax: i(Po),
        mapRevision: i(Mn),
        budgetRevision: i(Co),
        evaluationRevision: i(fo),
        historyRevision: i(pl),
        messageIndex: i(ml),
        messageX: i(gl),
        messageY: i(vl),
        messagePicture: i(yl),
        messageImportant: i(bl),
        budgetModalRequested: i(oi),
        zoneStatus: i(po),
        cityPop: i(wl),
        cityScore: i(_l),
        cityTime: i(kl),
        worldWidth: ((_b2 = (_a2 = i(rn)) == null ? void 0 : _a2.micropolisengine) == null ? void 0 : _b2.WORLD_W) ?? 0,
        worldHeight: ((_d2 = (_c2 = i(rn)) == null ? void 0 : _c2.micropolisengine) == null ? void 0 : _d2.WORLD_H) ?? 0
      };
    }
  }, ws = 1e-6;
  function Ia(n, e, t) {
    return Math.max(e, Math.min(t, n));
  }
  class Zm {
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
      this.panX = Ia(e, this.panXMin, this.panXMax), this.panY = Ia(t, this.panYMin, this.panYMax);
    }
    panBy(e, t) {
      this.panTo(this.panX + e, this.panY + t);
    }
    panToKeepWorldAtScreen(e, t) {
      const r = this.effectiveZoom();
      if (Math.abs(r) < ws || Math.abs(this.tileWidth) < ws || Math.abs(this.tileHeight) < ws) return;
      const [s, o] = e, [l, u] = t, h = s - (l - this.screenWidth * this.screenAnchorX) / (r * this.tileWidth), f = o - (u - this.screenHeight * this.screenAnchorY) / (r * this.tileHeight);
      this.panTo(h, f);
    }
    zoomTo(e) {
      this.zoom = Ia(e, this.zoomMin, this.zoomMax);
    }
    zoomBy(e) {
      this.zoomTo(this.zoom * e);
    }
    screenToWorldTile(e) {
      const [t, r] = e, s = t - this.screenWidth * this.screenAnchorX, o = r - this.screenHeight * this.screenAnchorY, l = s / this.effectiveZoom(), u = o / this.effectiveZoom(), h = l / this.tileWidth + this.panX, f = u / this.tileHeight + this.panY;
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
      const [t, r] = e, s = t - this.panX, o = r - this.panY, l = this.effectiveZoom(), u = s * l * this.tileWidth + this.screenWidth * this.screenAnchorX, h = o * l * this.tileHeight + this.screenHeight * this.screenAnchorY;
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
      const t = e ?? new Float32Array(9), r = this.effectiveZoom(), s = this.tileWidth, o = this.tileHeight;
      return t[0] = r * s, t[1] = 0, t[2] = 0, t[3] = 0, t[4] = r * o, t[5] = 0, t[6] = this.screenWidth * this.screenAnchorX - this.panX * r * s, t[7] = this.screenHeight * this.screenAnchorY - this.panY * r * o, t[8] = 1, t;
    }
    screenToWorldTileMatrix(e) {
      const t = e ?? new Float32Array(9), r = this.effectiveZoom(), s = this.tileWidth, o = this.tileHeight;
      if (Math.abs(r) < ws || Math.abs(s) < ws || Math.abs(o) < ws) return t.fill(0), t[8] = 1, t;
      const l = 1 / (r * s), u = 1 / (r * o);
      return t[0] = l, t[1] = 0, t[2] = 0, t[3] = 0, t[4] = u, t[5] = 0, t[6] = this.panX - this.screenWidth * this.screenAnchorX * l, t[7] = this.panY - this.screenHeight * this.screenAnchorY * u, t[8] = 1, t;
    }
    transformWorldTileToScreen(e, t) {
      const [r, s] = e, o = this.worldTileToScreenMatrix(), l = t ?? [
        0,
        0
      ];
      return l[0] = o[0] * r + o[3] * s + o[6], l[1] = o[1] * r + o[4] * s + o[7], l;
    }
    worldTileToScreenRect(e, t, r, s) {
      const [o, l] = this.worldTileToScreen([
        e,
        t
      ]), [u, h] = this.worldTileToScreen([
        e + r,
        t + s
      ]), f = Math.min(o, u), g = Math.min(l, h);
      return {
        x: f,
        y: g,
        w: Math.abs(u - o),
        h: Math.abs(h - l)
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
      let t = 1 / 0, r = 1 / 0, s = -1 / 0, o = -1 / 0;
      for (const l of e) {
        const [u, h] = this.screenToWorldTile(l);
        t = Math.min(t, u), r = Math.min(r, h), s = Math.max(s, u), o = Math.max(o, h);
      }
      return {
        minX: t,
        minY: r,
        maxX: s,
        maxY: o
      };
    }
  }
  const eg = [
    "ok",
    "space",
    "bounds",
    "points",
    "_constraints",
    "_meta"
  ];
  function tg(n) {
    return eg.includes(n);
  }
  function ng(n) {
    return n ? Object.keys(n).filter((e) => !tg(e)) : [];
  }
  function rg(n) {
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
  function sg(n, e) {
    return rg({
      ok: (n == null ? void 0 : n.ok) ?? true,
      space: (n == null ? void 0 : n.space) ?? "screen",
      bounds: n == null ? void 0 : n.bounds,
      points: n == null ? void 0 : n.points,
      _constraints: n == null ? void 0 : n._constraints,
      _meta: n == null ? void 0 : n._meta,
      ...ig(n),
      ...e
    });
  }
  function ig(n) {
    if (!n) return {};
    const e = {};
    for (const t of ng(n)) e[t] = n[t];
    return e;
  }
  function og(n, e) {
    let t = false;
    e.frame > n.frame && (n.frame = e.frame);
    for (const r of e.removed ?? []) r in n.values && (delete n.values[r], t = true);
    for (const [r, s] of Object.entries(e.updates ?? {})) {
      const o = n.values[r];
      (!o || JSON.stringify(o) !== JSON.stringify(s)) && (n.values[r] = s, t = true);
    }
    for (const [r, s] of Object.entries(e.propUpdates ?? {})) {
      const o = sg(n.values[r], s), l = n.values[r];
      (!l || JSON.stringify(l) !== JSON.stringify(o)) && (n.values[r] = o, t = true);
    }
    for (const [r, s] of Object.entries(e.propRemoved ?? {})) {
      const o = n.values[r];
      if (!o) continue;
      let l = false;
      for (const u of s) u in o && (delete o[u], l = true);
      l && (t = true);
    }
    return t;
  }
  function ag(n) {
    return {
      frame: 0,
      values: {}
    };
  }
  function lg(n, e, t) {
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
    const r = n.tileWidth ?? e, s = n.tileHeight ?? t;
    return {
      id: n.id,
      url: n.url,
      atlasX: n.atlasX ?? 0,
      atlasY: n.atlasY ?? 0,
      atlasWidth: n.atlasWidth,
      atlasHeight: n.atlasHeight,
      tileWidth: r,
      tileHeight: s,
      strideX: n.strideX ?? r,
      strideY: n.strideY ?? s,
      tileCount: n.tileCount,
      tilesPerSet: n.tilesPerSet,
      rowsPerSet: n.rowsPerSet,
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
  class lc {
    constructor() {
      __publicField(this, "canvas");
      __publicField(this, "context");
      __publicField(this, "mapData", new Uint16Array(1));
      __publicField(this, "mopData", new Uint16Array(1));
      __publicField(this, "mapWidth", 120);
      __publicField(this, "mapHeight", 100);
      __publicField(this, "viewport", new Zm());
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
    async initialize(e, t, r, s, o, l, u, h, f) {
      this.canvas = e, this.context = t, this.mapData = r, this.mopData = s, this.mapWidth = o, this.mapHeight = l, this.atlasTileWidth = u, this.atlasTileHeight = h, this.tileLayers = f.map((g) => lg(g, u, h)), this.tileTextureURLs = this.tileLayers.map((g) => g.url), this.panXMax = this.mapWidth, this.panYMax = this.mapHeight, this.syncViewportMapSize();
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
    setScreenSize(e, t, r, s = false) {
      this.viewport.setScreenSize(e, t), this.applyViewportScreenScale(r, s);
    }
    syncViewportScreenScale(e = false) {
      const { width: t, height: r, backingStoreScale: s } = this.cssLayoutSize();
      t <= 0 || r <= 0 || this.setScreenSize(t, r, s, e);
    }
    applyViewportScreenScale(e, t = false) {
      const r = e && e > 0 ? e : this.backingStoreScale(), s = this.viewport.zoom;
      if (s <= 0 || r <= 0) return;
      const o = this.atlasTileWidth * 4 * this.zoom / r;
      this.viewport.configure({
        tileWidth: 1,
        tileHeight: 1,
        screenZoomFactor: o / s
      }), t && this.updatePanBounds();
    }
    devicePixelsPerTile() {
      return this.atlasTileWidth * 4 * this.zoom;
    }
    worldTileToDevice(e, t) {
      var _a2, _b2;
      const r = ((_a2 = this.canvas) == null ? void 0 : _a2.width) ?? 0, s = ((_b2 = this.canvas) == null ? void 0 : _b2.height) ?? 0, o = this.atlasTileWidth * 4 * this.zoom, l = this.atlasTileHeight * 4 * this.zoom;
      return [
        r / 2 + (e - this.panX) * o,
        s / 2 + (t - this.panY) * l
      ];
    }
    worldPixelToDevice(e, t) {
      return this.worldTileToDevice(e / this.atlasTileWidth, t / this.atlasTileHeight);
    }
    updatePanBounds() {
      if (this.cssPixelsPerTile() <= 0 || this.viewport.screenWidth <= 0 || this.viewport.screenHeight <= 0) return;
      const t = 0, r = this.mapWidth, s = 0, o = this.mapHeight;
      this.viewport.configure({
        panXMin: t,
        panXMax: r,
        panYMin: s,
        panYMax: o
      }), (this.viewport.panX < t || this.viewport.panX > r || this.viewport.panY < s || this.viewport.panY > o) && this.viewport.panTo(this.viewport.panX, this.viewport.panY);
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
  class cc {
    constructor(e) {
      __publicField(this, "counts", /* @__PURE__ */ new Map());
      this.prefix = e;
    }
    report(e, t = "error") {
      const r = (this.counts.get(e) ?? 0) + 1;
      if (this.counts.set(e, r), r === 1 || Math.log10(r) % 1 === 0) {
        const s = `${this.prefix} ${e}${r > 1 ? ` (seen ${r} times)` : ""}`;
        t === "error" ? console.error(s) : console.warn(s);
      }
      return r;
    }
  }
  function uc(n, e, t) {
    console.warn(`[${n}] sprite sheet ${e} did not load; its sprites will be missing:`, t);
  }
  const Qs = 24, cg = [
    1,
    1,
    1,
    1
  ], Oa = "", ug = `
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
  class dg {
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
        code: ug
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
              arrayStride: Qs * 4,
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
      }), this.upload(Oa, 1, 1, new Uint8Array([
        255,
        255,
        255,
        255
      ]));
    }
    encode(e, t, r, s, o = 0) {
      const l = s.flatMap((y) => y.quads);
      if (!l.length) return;
      this.device.queue.writeBuffer(this.screenBuffer, 0, new Float32Array([
        t,
        r,
        0,
        0
      ]));
      const u = new Float32Array(l.length * Qs), h = [];
      let f = 0;
      for (const y of l) {
        const x = y.sheetUrl ?? Oa, T = this.sheet(x);
        if (typeof T == "string") continue;
        const m = x !== Oa;
        let k = m ? y.srcX ?? 0 : 0, C = m ? y.srcY ?? 0 : 0, S = m ? y.srcW ?? T.width : 1, O = m ? y.srcH ?? T.height : 1;
        y.flipX && ([k, S] = [
          k + S,
          -S
        ]), y.flipY && ([C, O] = [
          C + O,
          -O
        ]);
        const M = y.color ?? cg, F = f * Qs;
        u.set([
          y.x,
          y.y,
          y.w,
          y.h,
          k,
          C,
          S,
          O
        ], F), u.set(M, F + 8), u.set(y.color2 ?? M, F + 12), u.set([
          y.dash ?? 0,
          y.axis === "y" ? 1 : 0,
          y.origin ?? 0,
          y.offset ?? 0
        ], F + 16), u.set([
          y.opacity ?? 1,
          y.rotation ?? 0,
          y.pivotX ?? y.x + y.w / 2,
          y.pivotY ?? y.y + y.h / 2
        ], F + 20);
        const L = h[h.length - 1];
        L && L.bindGroup === T.bindGroup ? L.count++ : h.push({
          bindGroup: T.bindGroup,
          first: f,
          count: 1
        }), f++;
      }
      if (!f) return;
      const g = f * Qs * 4;
      let v = this.buffers[o] ?? null;
      (!v || v.size < g) && (v == null ? void 0 : v.destroy(), v = this.buffers[o] = this.device.createBuffer({
        size: Math.max(1024, 2 ** Math.ceil(Math.log2(g))),
        usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
      })), this.device.queue.writeBuffer(v, 0, u, 0, f * Qs), e.setPipeline(this.pipeline), e.setVertexBuffer(0, v);
      for (const y of h) e.setBindGroup(0, y.bindGroup), e.draw(6, y.count, 0, y.first);
    }
    upload(e, t, r, s) {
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
      }, s, {
        bytesPerRow: t * 4,
        rowsPerImage: r
      }, [
        t,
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
        width: t,
        height: r
      });
    }
    sheet(e) {
      const t = this.sheets.get(e);
      return t || (this.sheets.set(e, "loading"), dc(e).then(({ width: r, height: s, data: o }) => {
        var _a2;
        this.upload(e, r, s, o), (_a2 = this.onSheetLoaded) == null ? void 0 : _a2.call(this);
      }).catch((r) => {
        uc("WebGPUTileRenderer", e, r), this.sheets.set(e, "failed");
      }), "loading");
    }
  }
  async function dc(n) {
    const e = await fetch(n);
    if (!e.ok) throw new Error(`sprite sheet ${n}: ${e.status}`);
    const t = await createImageBitmap(await e.blob(), {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none"
    }), s = new OffscreenCanvas(t.width, t.height).getContext("2d");
    s.drawImage(t, 0, 0);
    const o = s.getImageData(0, 0, t.width, t.height);
    return hg(o.data), {
      width: o.width,
      height: o.height,
      data: o.data
    };
  }
  function hg(n) {
    for (let s = 3; s < n.length; s += 4) if (n[s] < 255) return;
    const [e, t, r] = [
      n[0],
      n[1],
      n[2]
    ];
    for (let s = 0; s < n.length; s += 4) n[s] === e && n[s + 1] === t && n[s + 2] === r && (n[s + 3] = 0);
  }
  function mo(n) {
    return `rgba(${Math.round(n[0] * 255)},${Math.round(n[1] * 255)},${Math.round(n[2] * 255)},${n[3]})`;
  }
  function fg(n) {
    return !n || n[0] >= 1 && n[1] >= 1 && n[2] >= 1;
  }
  class pg {
    constructor() {
      __publicField(this, "sheets", /* @__PURE__ */ new Map());
      __publicField(this, "scratch", null);
      __publicField(this, "onSheetLoaded", null);
    }
    drawQuads(e, t) {
      for (const r of t) {
        const s = r.opacity ?? 1;
        if (s <= 0) continue;
        e.save();
        const o = r.rotation ?? 0;
        if (o) {
          const l = r.pivotX ?? r.x + r.w / 2, u = r.pivotY ?? r.y + r.h / 2;
          e.translate(l, u), e.rotate(o), e.translate(-l, -u);
        }
        e.globalAlpha = s, r.sheetUrl ? this.drawSheetQuad(e, r) : r.dash && r.color2 ? this.drawDashedQuad(e, r) : (e.fillStyle = mo(r.color ?? [
          1,
          1,
          1,
          1
        ]), e.fillRect(r.x, r.y, r.w, r.h)), e.restore();
      }
    }
    drawFrames(e, t, r) {
      for (const s of t) gg(e, s, r);
    }
    drawSheetQuad(e, t) {
      const r = this.sheet(t.sheetUrl);
      if (typeof r == "string") return;
      const s = t.srcX ?? 0, o = t.srcY ?? 0, l = t.srcW ?? r.width, u = t.srcH ?? r.height;
      let h = r, f = s, g = o;
      const v = t.color;
      if (!fg(v)) {
        const y = this.scratch ?? (this.scratch = document.createElement("canvas"));
        (y.width < l || y.height < u) && (y.width = Math.max(y.width, l), y.height = Math.max(y.height, u));
        const x = y.getContext("2d");
        x.globalCompositeOperation = "copy", x.drawImage(r, s, o, l, u, 0, 0, l, u), x.globalCompositeOperation = "multiply", x.fillStyle = mo([
          v[0],
          v[1],
          v[2],
          1
        ]), x.fillRect(0, 0, l, u), x.globalCompositeOperation = "destination-in", x.drawImage(r, s, o, l, u, 0, 0, l, u), x.globalCompositeOperation = "source-over", h = y, f = 0, g = 0;
      }
      v && v[3] < 1 && (e.globalAlpha *= v[3]), e.imageSmoothingEnabled = false, e.translate(t.x + (t.flipX ? t.w : 0), t.y + (t.flipY ? t.h : 0)), e.scale(t.flipX ? -1 : 1, t.flipY ? -1 : 1), e.drawImage(h, f, g, l, u, 0, 0, t.w, t.h);
    }
    drawDashedQuad(e, t) {
      const r = t.axis === "y", s = r ? t.y : t.x, o = r ? t.h : t.w, l = t.dash, u = t.origin ?? 0, h = t.offset ?? 0, f = (g) => {
        const v = Math.floor((s + g + 0.5 - u + h) / l);
        return v - 2 * Math.floor(v / 2) > 0.5 ? t.color2 : t.color ?? [
          1,
          1,
          1,
          1
        ];
      };
      mg(Math.ceil(o), f, (g, v, y) => {
        e.fillStyle = mo(y), r ? e.fillRect(t.x, t.y + g, t.w, v) : e.fillRect(t.x + g, t.y, v, t.h);
      });
    }
    sheet(e) {
      const t = this.sheets.get(e);
      return t || (this.sheets.set(e, "loading"), dc(e).then(({ width: r, height: s, data: o }) => {
        var _a2;
        const l = document.createElement("canvas");
        l.width = r, l.height = s, l.getContext("2d").putImageData(new ImageData(o, r, s), 0, 0), this.sheets.set(e, l), (_a2 = this.onSheetLoaded) == null ? void 0 : _a2.call(this);
      }).catch((r) => {
        uc("CanvasTileRenderer", e, r), this.sheets.set(e, "failed");
      }), "loading");
    }
  }
  function mg(n, e, t) {
    let r = 0;
    for (; r < n; ) {
      const s = e(r);
      let o = r + 1;
      for (; o < n && e(o) === s; ) o++;
      t(r, o - r, s), r = o;
    }
  }
  function gg(n, e, t) {
    const { l: r, t: s, r: o, b: l } = e, u = e.inner, h = e.code, f = e.outer, g = u + h + f;
    if (g <= 0) return;
    const v = u + h, y = r - v, x = s - v, T = o + v, m = l + v, k = T - y, C = m - x, S = (e.march ?? 0) * t, O = (U, D) => {
      const V = U + 0.5, le = D + 0.5, de = Math.floor(Math.max(r - V, V - o, s - le, le - l));
      if (de < 0 || de >= g) return null;
      const ee = le < s, me = le > l, ae = !ee && !me && V < r, se = ee || ae;
      if (de < u) return se ? e.innerTL : e.innerBR;
      if (de < v) {
        if (e.dash <= 0) return e.code1;
        let Se;
        ee ? Se = V - y : !ae && !me ? Se = k + (le - x) : me ? Se = k + C + (T - V) : Se = 2 * k + C + (m - le);
        const Q = Math.floor((Se - S) / e.dash);
        return Q - 2 * Math.floor(Q / 2) > 0.5 ? e.code2 : e.code1;
      }
      return se ? e.outerTL : e.outerBR;
    }, M = (U, D, V, le, de) => {
      !le || le[3] <= 0 || (n.fillStyle = mo(le), de ? n.fillRect(U, D, 1, V) : n.fillRect(U, D, V, 1));
    }, F = (U) => {
      const D = r - g;
      let V = 0;
      const le = o - r + 2 * g;
      for (; V < le; ) {
        const de = O(D + V, U);
        let ee = V + 1;
        for (; ee < le && O(D + ee, U) === de; ) ee++;
        M(D + V, U, ee - V, de, false), V = ee;
      }
    };
    for (let U = s - g; U < s; U++) F(U);
    for (let U = l; U < l + g; U++) F(U);
    const L = (U) => {
      let D = 0;
      const V = l - s;
      for (; D < V; ) {
        const le = O(U, s + D);
        let de = D + 1;
        for (; de < V && O(U, s + de) === le; ) de++;
        M(U, s + D, de - D, le, true), D = de;
      }
    };
    for (let U = r - g; U < r; U++) L(U);
    for (let U = o; U < o + g; U++) L(U);
  }
  function hc() {
    return {
      sprites: [],
      extra: [],
      tileCursors: [],
      pointers: [],
      cursorScale: "auto",
      cursorSteps: Pm,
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
  const vg = 0.6;
  function Go(n, e) {
    return n.cursorScale !== "auto" ? Math.max(1, Math.round(n.cursorScale)) : Lm(e.devicePixelsPerTile(), n.cursorSteps);
  }
  function fc(n) {
    return n.show.tileCursors && n.tileCursors.some((e) => !!e.march || !!e.throb);
  }
  function pc(n, e, t) {
    if (!n.show.tileCursors) return [];
    const r = fu[n.palette] ?? fu.x11, s = Go(n, e), o = n.cursorStyle, l = 0.5 - 0.5 * Math.cos(2 * Math.PI * t / vg);
    return n.tileCursors.map((u) => {
      const [h, f] = e.worldTileToDevice(u.tileX, u.tileY), [g, v] = e.worldTileToDevice(u.tileX + u.tilesW, u.tileY + u.tilesH), y = s + Math.round((u.throb ?? 0) * s * l), x = Cm(u, r, o.look ?? "bevel");
      return {
        l: Gi(h),
        t: Gi(f),
        r: Gi(g),
        b: Gi(v),
        inner: (o.inner ?? 1) * y,
        code: (o.color ?? 1) * y,
        outer: (o.outer ?? 1) * y,
        dash: x.dashed ? (o.dash ?? 4) * s : 0,
        march: (u.march ?? 0) * s,
        ...x
      };
    });
  }
  function mc(n, e) {
    if (!n.show.pointers) return [];
    const t = n.pointerScale === "auto" ? Math.max(1, Math.round(e.backingStoreScale())) : n.pointerScale;
    return n.pointers.flatMap((r) => Rm(r, t));
  }
  class qd extends lc {
    constructor() {
      super();
      __publicField(this, "atlases", []);
      __publicField(this, "overlayCanvas", new pg());
      __publicField(this, "drawnTiles", null);
      __publicField(this, "drawnKey", "");
      __publicField(this, "drawnAtlas", null);
      __publicField(this, "drawnMap", null);
      __publicField(this, "drawnMop", null);
      __publicField(this, "overlays", hc());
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
      return fc(this.overlays);
    }
    async initialize(e, t, r, s, o, l, u, h, f) {
      await super.initialize(e, t, r, s, o, l, u, h, f), this.context = t, this.zoom = 1, this.atlases = await Promise.all(this.tileLayers.map((g) => g.url ? yg(g) : null));
    }
    render() {
      var _a2;
      if (!this.canvas || !this.context) throw new Error("CanvasTileRenderer requires an initialized canvas and 2D context.");
      const e = this.atlases[this.tileLayer] ?? this.atlases.find((s) => s !== null);
      if (!e) return;
      this.syncViewportScreenScale(false);
      const t = [
        this.canvas.width,
        this.canvas.height,
        this.panX,
        this.panY,
        this.zoom,
        this.tileLayer,
        this.tileWidth,
        this.tileHeight
      ].join(","), r = !yu(this.drawnMap, this.mapData) || !yu(this.drawnMop, this.mopData);
      if (!this.drawnTiles || t !== this.drawnKey || e !== this.drawnAtlas || r) {
        const s = Im({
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
        const o = Om(s, this.mapData, e, this.mopData), l = new Uint8ClampedArray(o.data), u = this.drawnTiles ?? (this.drawnTiles = document.createElement("canvas"));
        u.width = o.width, u.height = o.height, u.getContext("2d").putImageData(new ImageData(l, o.width, o.height), 0, 0), this.drawnKey = t, this.drawnAtlas = e, this.drawnMap = bu(this.drawnMap, this.mapData), this.drawnMop = bu(this.drawnMop, this.mopData);
      }
      this.context.save(), this.context.globalCompositeOperation = "copy", this.context.imageSmoothingEnabled = false, this.context.drawImage(this.drawnTiles, 0, 0), this.context.restore(), this.drawOverlays(this.context);
    }
    drawOverlays(e) {
      const t = this.overlays;
      e.save(), e.imageSmoothingEnabled = false, e.globalCompositeOperation = "source-over", this.overlayCanvas.drawQuads(e, [
        ...t.show.sprites ? t.sprites : [],
        ...t.extra.flatMap((s) => s.quads)
      ]);
      const r = performance.now() / 1e3;
      this.overlayCanvas.drawFrames(e, pc(t, this, r), r), this.overlayCanvas.drawQuads(e, mc(t, this)), e.restore();
    }
  }
  function yu(n, e) {
    if (!n || !e || n.length !== e.length) return false;
    for (let t = 0; t < n.length; t++) if (n[t] !== e[t]) return false;
    return true;
  }
  function bu(n, e) {
    return e ? ((!n || n.length !== e.length) && (n = new Uint16Array(e.length)), n.set(e), n) : null;
  }
  async function yg(n) {
    const e = await bg(n.url), t = document.createElement("canvas");
    t.width = e.width, t.height = e.height;
    const r = t.getContext("2d");
    if (!r) throw new Error("Could not create temporary 2D context for tile atlas.");
    r.drawImage(e, 0, 0);
    const s = r.getImageData(0, 0, e.width, e.height);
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
      rowsPerSet: n.rowsPerSet,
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
      data: s.data
    };
  }
  function bg(n) {
    return new Promise((e, t) => {
      const r = new Image();
      r.crossOrigin = "anonymous", r.onload = () => e(r), r.onerror = () => t(new Error(`Failed to load tile atlas: ${n}`)), r.src = n;
    });
  }
  const wg = `
vec2 hash2(uvec3 seed) {
	uvec3 v = seed * 1664525u + 1013904223u;
	v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
	v ^= v >> uvec3(16u);
	v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
	return vec2(v.xy) / 4294967296.0;
}`, _g = `#version 300 es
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
}`, kg = `#version 300 es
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
${wg}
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
}`, Sg = `#version 300 es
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
}`, xg = `#version 300 es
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
}`, Tg = `#version 300 es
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
}`, Eg = `#version 300 es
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
}`, Zs = 24, Ki = 36, Ag = [
    1,
    1,
    1,
    1
  ], Fa = "";
  function Mg(n, e, t) {
    const r = n.atlasWidth ?? e - n.atlasX, s = n.atlasHeight ?? t - n.atlasY, o = Math.max(1, Math.floor(r / n.strideX)), l = Math.max(1, Math.floor(s / n.strideY)), u = o * l, h = n.tileCount ?? u, f = n.tilesPerSet ?? h, g = n.rowsPerSet ?? Math.max(1, Math.ceil(f / o)), v = Math.max(1, Math.floor(s / (g * n.strideY)));
    return {
      tilesPerRow: o,
      tilesPerSet: f,
      rowsPerSet: g,
      setsPerTexture: v,
      tileCount: h
    };
  }
  const Pg = {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    premultipliedAlpha: true,
    preserveDrawingBuffer: false,
    powerPreference: "high-performance"
  };
  class Al extends lc {
    constructor() {
      super(...arguments);
      __publicField(this, "dither", true);
      __publicField(this, "ditherFrame", 0);
      __publicField(this, "overlays", hc());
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
      __publicField(this, "errors", new cc("[WebGLTileRenderer]"));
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
    async initialize(e, t, r, s, o, l, u, h, f) {
      await super.initialize(e, t, r, s, o, l, u, h, f), this.context = t, this.gl = t, this.zoom = 1, this.tileImages = await Promise.all(this.tileLayers.map((g) => g.url ? Cg(g.url) : null)), this.createResources(), e.addEventListener("webglcontextlost", (g) => {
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
      return Go(this.overlays, this);
    }
    animating() {
      return fc(this.overlays);
    }
    render() {
      const e = this.gl;
      if (!e || !this.canvas || !this.tileProgram || !this.mapTexture || !this.mopTexture) throw new Error("WebGLTileRenderer is not initialized.");
      if (this.lost || this.destroyed || this.failure !== null || e.isContextLost()) return;
      const t = this.tileLayersGl[this.tileLayer] ?? this.tileLayersGl.find((v) => v !== null);
      if (!t) throw new Error("WebGLTileRenderer requires at least one tile texture.");
      this.syncViewportScreenScale(false);
      const r = this.canvas.width, s = this.canvas.height;
      e.viewport(0, 0, r, s), e.disable(e.BLEND), e.clearColor(0, 0, 0, 1), e.clear(e.COLOR_BUFFER_BIT), this.uploadMap(this.mapTexture, this.mapData), this.uploadMap(this.mopTexture, this.mopData);
      const o = this.tileProgram;
      e.useProgram(o.program);
      const l = t.layer.sampling === "linear";
      e.activeTexture(e.TEXTURE0), e.bindTexture(e.TEXTURE_2D, this.mapTexture), e.activeTexture(e.TEXTURE1), e.bindTexture(e.TEXTURE_2D, this.mopTexture), e.activeTexture(e.TEXTURE2), e.bindTexture(e.TEXTURE_2D, t.texture), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, l ? e.LINEAR : e.NEAREST), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MAG_FILTER, l ? e.LINEAR : e.NEAREST), e.uniform1i(o.uniforms.u_mapTexture, 0), e.uniform1i(o.uniforms.u_mopTexture, 1), e.uniform1i(o.uniforms.u_tiles, 2);
      const u = t.layer, h = t.info;
      e.uniform4f(o.uniforms.u_screen, r, s, this.panX, this.panY), e.uniform4f(o.uniforms.u_map, this.mapWidth, this.mapHeight, this.tileWidth, this.tileHeight), e.uniform4f(o.uniforms.u_atlas, u.tileWidth, u.tileHeight, u.strideX, u.strideY), e.uniform4f(o.uniforms.u_sets, h.tilesPerRow, h.tilesPerSet, h.rowsPerSet, h.setsPerTexture), e.uniform4f(o.uniforms.u_atlasRect, u.atlasX, u.atlasY, u.atlasWidth ?? t.width - u.atlasX, u.atlasHeight ?? t.height - u.atlasY), e.uniform4f(o.uniforms.u_policy, h.tileCount, u.wrap === "repeat" ? 1 : 0, u.opacity, 0), this.ditherFrame = (this.ditherFrame + 1) % 65536, e.uniform4f(o.uniforms.u_params, 4 * this.zoom, this.tileRotate, this.dither ? 1 : 0, this.ditherFrame), e.bindVertexArray(this.vao), e.drawArrays(e.TRIANGLES, 0, 6), e.enable(e.BLEND), e.blendFunc(e.ONE, e.ONE_MINUS_SRC_ALPHA);
      const f = this.overlays;
      this.drawQuads([
        ...f.show.sprites ? f.sprites : [],
        ...f.extra.flatMap((v) => v.quads)
      ], r, s);
      const g = performance.now() / 1e3;
      if (this.drawFrames(pc(f, this, g), r, s, g), this.drawQuads(mc(f, this), r, s), e.bindVertexArray(null), ++this.framesSinceErrorCheck >= 120) {
        this.framesSinceErrorCheck = 0;
        for (let v = e.getError(), y = 0; v !== e.NO_ERROR && y < 8 && v !== e.CONTEXT_LOST_WEBGL; v = e.getError(), y++) this.errors.report(`WebGL error 0x${v.toString(16)} while drawing`);
      }
    }
    createResources() {
      const e = this.gl;
      e.pixelStorei(e.UNPACK_ALIGNMENT, 1), e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false), e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL, false), e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL, e.NONE), this.tileProgram = Na(e, _g, kg), this.quadProgram = Na(e, Sg, xg), this.frameProgram = Na(e, Tg, Eg), this.vao = e.createVertexArray(), [this.quadVao, this.quadBuffer] = _u(e, Zs / 4), [this.frameVao, this.frameBuffer] = _u(e, Ki / 4), this.mapTexture = this.createMapTexture(), this.mopTexture = this.createMapTexture(), this.tileLayersGl = this.tileLayers.map((t, r) => {
        const s = this.tileImages[r];
        return s ? {
          layer: t,
          texture: Da(e, s),
          width: s.width,
          height: s.height,
          info: Mg(t, s.width, s.height)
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
      const e = this.gl, t = e.createTexture();
      return e.bindTexture(e.TEXTURE_2D, t), e.texStorage2D(e.TEXTURE_2D, 1, e.R16UI, this.mapHeight, this.mapWidth), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, e.NEAREST), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MAG_FILTER, e.NEAREST), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE), t;
    }
    uploadMap(e, t) {
      const r = this.gl;
      r.bindTexture(r.TEXTURE_2D, e), r.texSubImage2D(r.TEXTURE_2D, 0, 0, 0, this.mapHeight, this.mapWidth, r.RED_INTEGER, r.UNSIGNED_SHORT, t);
    }
    drawQuads(e, t, r) {
      if (!e.length) return;
      const s = this.gl, o = this.quadProgram, l = new Float32Array(e.length * Zs), u = [];
      let h = 0;
      for (const f of e) {
        const g = f.sheetUrl ?? Fa, v = this.sheet(g);
        if (typeof v == "string") continue;
        const y = g !== Fa;
        let x = y ? f.srcX ?? 0 : 0, T = y ? f.srcY ?? 0 : 0, m = y ? f.srcW ?? v.width : 1, k = y ? f.srcH ?? v.height : 1;
        f.flipX && ([x, m] = [
          x + m,
          -m
        ]), f.flipY && ([T, k] = [
          T + k,
          -k
        ]);
        const C = f.color ?? Ag, S = h * Zs;
        l.set([
          f.x,
          f.y,
          f.w,
          f.h,
          x,
          T,
          m,
          k
        ], S), l.set(C, S + 8), l.set(f.color2 ?? C, S + 12), l.set([
          f.dash ?? 0,
          f.axis === "y" ? 1 : 0,
          f.origin ?? 0,
          f.offset ?? 0
        ], S + 16), l.set([
          f.opacity ?? 1,
          f.rotation ?? 0,
          f.pivotX ?? f.x + f.w / 2,
          f.pivotY ?? f.y + f.h / 2
        ], S + 20);
        const O = u[u.length - 1];
        O && O.texture === v.texture ? O.count++ : u.push({
          texture: v.texture,
          first: h,
          count: 1
        }), h++;
      }
      if (h) {
        s.useProgram(o.program), s.uniform4f(o.uniforms.u_size, t, r, 0, 0), s.uniform1i(o.uniforms.u_sheet, 0), s.bindVertexArray(this.quadVao), s.bindBuffer(s.ARRAY_BUFFER, this.quadBuffer), s.bufferData(s.ARRAY_BUFFER, l.subarray(0, h * Zs), s.STREAM_DRAW), s.activeTexture(s.TEXTURE0);
        for (const f of u) s.bindTexture(s.TEXTURE_2D, f.texture), ku(s, Zs / 4, f.first), s.drawArraysInstanced(s.TRIANGLES, 0, 6, f.count);
      }
    }
    drawFrames(e, t, r, s) {
      if (!e.length) return;
      const o = this.gl, l = this.frameProgram, u = new Float32Array(e.length * Ki);
      e.forEach((h, f) => {
        const g = f * Ki;
        u.set([
          h.l,
          h.t,
          h.r,
          h.b,
          h.inner,
          h.code,
          h.outer,
          h.dash
        ], g), u.set(h.innerTL, g + 8), u.set(h.innerBR, g + 12), u.set(h.code1, g + 16), u.set(h.code2, g + 20), u.set(h.outerTL, g + 24), u.set(h.outerBR, g + 28), u.set([
          h.march ?? 0,
          0,
          0,
          0
        ], g + 32);
      }), o.useProgram(l.program), o.uniform4f(l.uniforms.u_size, t, r, s, 0), o.bindVertexArray(this.frameVao), o.bindBuffer(o.ARRAY_BUFFER, this.frameBuffer), o.bufferData(o.ARRAY_BUFFER, u, o.STREAM_DRAW), ku(o, Ki / 4, 0), o.drawArraysInstanced(o.TRIANGLES, 0, 6, e.length);
    }
    sheet(e) {
      const t = this.sheets.get(e);
      return t || (this.sheets.set(e, "loading"), dc(e).then(({ width: r, height: s, data: o }) => {
        var _a2;
        !this.gl || this.gl.isContextLost() || (this.sheets.set(e, {
          texture: Da(this.gl, new Uint8Array(o.buffer, o.byteOffset, o.byteLength), r, s),
          width: r,
          height: s
        }), (_a2 = this.onNeedsRender) == null ? void 0 : _a2.call(this));
      }).catch((r) => {
        uc("WebGLTileRenderer", e, r), this.sheets.set(e, "failed");
      }), "loading");
    }
  }
  function wu(n, e, t) {
    const r = n.createShader(e);
    if (n.shaderSource(r, t), n.compileShader(r), !n.getShaderParameter(r, n.COMPILE_STATUS) && !n.isContextLost()) throw new Error(`WebGLTileRenderer: shader: ${n.getShaderInfoLog(r)}`);
    return r;
  }
  function Na(n, e, t) {
    const r = n.createProgram();
    if (n.attachShader(r, wu(n, n.VERTEX_SHADER, e)), n.attachShader(r, wu(n, n.FRAGMENT_SHADER, t)), n.linkProgram(r), !n.getProgramParameter(r, n.LINK_STATUS) && !n.isContextLost()) throw new Error(`WebGLTileRenderer: program: ${n.getProgramInfoLog(r)}`);
    const s = {}, o = n.getProgramParameter(r, n.ACTIVE_UNIFORMS);
    for (let l = 0; l < o; l++) {
      const u = n.getActiveUniform(r, l).name;
      s[u] = n.getUniformLocation(r, u);
    }
    return {
      program: r,
      uniforms: s
    };
  }
  function _u(n, e) {
    const t = n.createVertexArray(), r = n.createBuffer();
    n.bindVertexArray(t), n.bindBuffer(n.ARRAY_BUFFER, r);
    for (let s = 0; s < e; s++) n.enableVertexAttribArray(s), n.vertexAttribPointer(s, 4, n.FLOAT, false, e * 16, s * 16), n.vertexAttribDivisor(s, 1);
    return n.bindVertexArray(null), [
      t,
      r
    ];
  }
  function ku(n, e, t) {
    const r = e * 16;
    for (let s = 0; s < e; s++) n.vertexAttribPointer(s, 4, n.FLOAT, false, r, t * r + s * 16);
  }
  function Da(n, e, t, r) {
    const s = n.createTexture();
    return n.bindTexture(n.TEXTURE_2D, s), e instanceof Uint8Array ? n.texImage2D(n.TEXTURE_2D, 0, n.RGBA8, t, r, 0, n.RGBA, n.UNSIGNED_BYTE, e) : n.texImage2D(n.TEXTURE_2D, 0, n.RGBA8, n.RGBA, n.UNSIGNED_BYTE, e), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_MIN_FILTER, n.NEAREST), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_MAG_FILTER, n.NEAREST), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_WRAP_S, n.CLAMP_TO_EDGE), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_WRAP_T, n.CLAMP_TO_EDGE), s;
  }
  async function Cg(n) {
    const e = await new Promise((t, r) => {
      const s = new Image();
      s.crossOrigin = "anonymous", s.onload = () => t(s), s.onerror = () => r(new Error(`Failed to load tile texture: ${n}`)), s.src = n;
    });
    return createImageBitmap(e, {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none"
    });
  }
  const Yd = 9, Ba = Yd * 4, Rg = `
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
  class Lg {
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
        code: Rg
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
                length: Yd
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
    encode(e, t, r, s, o) {
      var _a2;
      if (!o.length) return;
      this.device.queue.writeBuffer(this.frameBuffer, 0, new Float32Array([
        t,
        r,
        s,
        0
      ]));
      const l = new Float32Array(o.length * Ba);
      o.forEach((h, f) => {
        const g = f * Ba;
        l.set([
          h.l,
          h.t,
          h.r,
          h.b,
          h.inner,
          h.code,
          h.outer,
          h.dash
        ], g), l.set(h.innerTL, g + 8), l.set(h.innerBR, g + 12), l.set(h.code1, g + 16), l.set(h.code2, g + 20), l.set(h.outerTL, g + 24), l.set(h.outerBR, g + 28), l.set([
          h.march ?? 0,
          0,
          0,
          0
        ], g + 32);
      });
      const u = l.byteLength;
      (!this.buffer || this.buffer.size < u) && ((_a2 = this.buffer) == null ? void 0 : _a2.destroy(), this.buffer = this.device.createBuffer({
        size: Math.max(1024, 2 ** Math.ceil(Math.log2(u))),
        usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
      })), this.device.queue.writeBuffer(this.buffer, 0, l), e.setPipeline(this.pipeline), e.setBindGroup(0, this.bindGroup), e.setVertexBuffer(0, this.buffer), e.draw(6, o.length);
    }
  }
  function Ig(n, e, t) {
    const r = n.atlasWidth ?? e - n.atlasX, s = n.atlasHeight ?? t - n.atlasY, o = Math.max(1, Math.floor(r / n.strideX)), l = Math.max(1, Math.floor(s / n.strideY)), u = o * l, h = n.tileCount ?? u, f = n.tilesPerSet ?? h, g = n.rowsPerSet ?? Math.max(1, Math.ceil(f / o)), v = Math.max(1, Math.floor(s / (g * n.strideY)));
    return {
      tilesPerRow: o,
      tilesPerSet: f,
      rowsPerSet: g,
      setsPerTexture: v,
      tileCount: h
    };
  }
  class Ml extends lc {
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
      __publicField(this, "overlays", hc());
      __publicField(this, "onNeedsRender", null);
      __publicField(this, "failure", null);
      __publicField(this, "onFailure", null);
      __publicField(this, "errors", new cc("[WebGPUTileRenderer]"));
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
    async initialize(e, t, r, s, o, l, u, h, f) {
      await super.initialize(e, t, r, s, o, l, u, h, f), this.zoom = 1;
      const g = navigator.gpu;
      if (!g) throw new Error("WebGPU is not available in this browser.");
      const v = await g.requestAdapter();
      if (!v) throw new Error("WebGPU adapter unavailable.");
      this.device = await v.requestDevice();
      const y = this.device;
      y.addEventListener("uncapturederror", (k) => {
        var _a2;
        const C = k.error, S = `${((_a2 = C.constructor) == null ? void 0 : _a2.name) ?? "GPUError"}: ${C.message || "(no message)"}`;
        this.errors.report(S), this.fail(S);
      }), y.lost.then((k) => {
        this.destroyed || (console.error(`[WebGPUTileRenderer] device lost (${k.reason}): ${k.message}`), this.fail(`device lost (${k.reason}): ${k.message}`));
      }), y.pushErrorScope("out-of-memory"), y.pushErrorScope("validation"), this.presentationFormat = g.getPreferredCanvasFormat(), this.context = t, this.context.configure({
        device: this.device,
        format: this.presentationFormat,
        alphaMode: "opaque"
      }), this.uniformBuffer = this.device.createBuffer({
        size: 7 * 16,
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }), this.mapTexture = this.createUint16Texture(this.mapHeight, this.mapWidth), this.mopTexture = this.createUint16Texture(this.mapHeight, this.mapWidth), this.pipeline = this.createPipeline(), this.overlayGpu = new dg(this.device, this.presentationFormat), this.frameGpu = new Lg(this.device, this.presentationFormat), this.overlayGpu.onSheetLoaded = () => {
        var _a2;
        return (_a2 = this.onNeedsRender) == null ? void 0 : _a2.call(this);
      }, this.tileLayersGpu = await Promise.all(this.tileLayers.map((k) => k.url ? this.loadTileLayer(k) : null));
      const x = await y.popErrorScope(), T = await y.popErrorScope(), m = x ?? T;
      if (m) throw this.destroy(), new Error(`WebGPU refused the renderer while starting: ${m.message}`);
    }
    render() {
      var _a2, _b2, _c2;
      if (!this.canvas || !this.context || !this.device || !this.pipeline || !this.uniformBuffer || !this.mapTexture || !this.mopTexture) throw new Error("WebGPUTileRenderer is not initialized.");
      if (this.failure !== null || this.destroyed) return;
      const e = this.tileLayersGpu[this.tileLayer] ?? this.tileLayersGpu.find((g) => g !== null);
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
      const l = this.overlays, u = this.canvas.width, h = this.canvas.height;
      (_a2 = this.overlayGpu) == null ? void 0 : _a2.encode(o, u, h, [
        {
          name: "sprites",
          quads: l.show.sprites ? l.sprites : []
        },
        ...l.extra
      ], 0);
      const f = performance.now() / 1e3;
      (_b2 = this.frameGpu) == null ? void 0 : _b2.encode(o, u, h, f, pc(l, this, f)), (_c2 = this.overlayGpu) == null ? void 0 : _c2.encode(o, u, h, [
        {
          name: "pointers",
          quads: mc(l, this)
        }
      ], 1), o.end(), this.device.queue.submit([
        s.finish()
      ]);
    }
    cursorUnit() {
      return Go(this.overlays, this);
    }
    animating() {
      return fc(this.overlays);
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
    uploadUint16Texture(e, t, r, s) {
      const o = Og(r * 2, 256), l = new Uint8Array(o * s), u = new Uint8Array(t.buffer, t.byteOffset, t.byteLength);
      for (let h = 0; h < s; h += 1) l.set(u.subarray(h * r * 2, (h + 1) * r * 2), h * o);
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
      const t = await Fg(e.url), r = this.device.createTexture({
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
        info: Ig(e, t.width, t.height)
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
  function Og(n, e) {
    return Math.ceil(n / e) * e;
  }
  async function Fg(n) {
    const e = await new Promise((t, r) => {
      const s = new Image();
      s.crossOrigin = "anonymous", s.onload = () => t(s), s.onerror = () => r(new Error(`Failed to load tile texture: ${n}`)), s.src = n;
    });
    return createImageBitmap(e);
  }
  const go = [
    "webgpu",
    "webgl",
    "canvas"
  ];
  function Gd(n, e = {}) {
    const t = e.prefer ?? go;
    for (const r of t) {
      if (r === "webgpu" && typeof navigator < "u" && navigator.gpu) {
        const s = n.getContext("webgpu");
        if (s) return {
          backend: "webgpu",
          renderer: new Ml(),
          context: s,
          webglContext: null
        };
      }
      if (r === "webgl") {
        const s = n.getContext("webgl2", Pg);
        if (s) return {
          backend: "webgl",
          renderer: new Al(),
          context: s,
          webglContext: s
        };
      }
      if (r === "canvas") {
        const s = n.getContext("2d");
        if (s) return {
          backend: "canvas",
          renderer: new qd(),
          context: s,
          webglContext: null
        };
      }
    }
    return null;
  }
  let Xd = K(qt([])), Kd = K(qt([]));
  function Ng(n) {
    R(Kd, n, true);
  }
  function Dg(n) {
    R(Xd, n, true);
  }
  function xi() {
    return [
      ...i(Kd),
      ...i(Xd)
    ].sort((n, e) => (n.zIndex ?? 0) - (e.zIndex ?? 0));
  }
  const Bg = [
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
  function $g(n, e) {
    let t = e.year - n.year;
    t < 0 && (t = 1), t > 9 && (t = 9);
    let r = e.month - n.month + 12 * t;
    r > 11 && (r = 11), (r === 1 || r < 0) && (r = 0);
    const s = [];
    for (let l = 0, u = n.month; l < r; l++, u = (u + 1) % 12) s.push(u);
    const o = [];
    if (r && e.year !== n.year) for (let l = Math.max(n.year, e.year - 10); l < e.year; l++) o.push(l);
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
  function Ug(n, e) {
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
  function Wg(n, e = Xo) {
    if (e.rampMs <= 0) return 1;
    const t = Ug(n / e.rampMs, e.curve);
    return e.minFactor + (1 - e.minFactor) * t;
  }
  const zg = {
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
  function Hg(n, e, t, r = Xo) {
    const s = Wg(e, r), o = r.fullSpeedScreenPxPerSec * s, [l, u] = zg[n];
    return {
      screenDx: l * o * t,
      screenDy: u * o * t
    };
  }
  function jg(n, e, t = Xo) {
    let r = 0, s = 0;
    for (const o of Object.keys(n)) {
      const l = n[o];
      if (l == null) continue;
      const u = Hg(o, l, e, t);
      r += u.screenDx, s += u.screenDy;
    }
    return {
      screenDx: r,
      screenDy: s
    };
  }
  function Vg(n, e, t, r = 1, s = 1) {
    const o = n.worldTileToScreenRect(e, t, r, s);
    return {
      x: o.x,
      y: o.y,
      w: o.w,
      h: o.h
    };
  }
  const qg = {
    edgePx: 64,
    maxVelocityPxPerSec: 1200,
    ramp: (n) => n * n
  };
  function Ji(n, e) {
    return n >= e.edgePx ? 0 : e.ramp(Math.min(1, Math.max(0, (e.edgePx - n) / e.edgePx)));
  }
  function Yg(n, e, t, r, s = qg) {
    const o = (Ji(t - n, s) - Ji(n, s)) * s.maxVelocityPxPerSec, l = (Ji(r - e, s) - Ji(e, s)) * s.maxVelocityPxPerSec;
    return {
      vx: o,
      vy: l
    };
  }
  let Lo = null, Su = false;
  function Gg() {
    const n = globalThis;
    return n.AudioContext ?? n.webkitAudioContext;
  }
  function Jd() {
    const n = Gg();
    if (!n) return null;
    try {
      Lo ?? (Lo = new n());
    } catch (r) {
      return console.warn("[SamplePlayer] could not make an AudioContext:", r), null;
    }
    const e = Lo, t = e.state;
    if ((t === "suspended" || t === "interrupted") && e.resume().catch((r) => console.warn(`[SamplePlayer] could not resume audio (${t}):`, r)), !Su) try {
      const r = e.createBufferSource();
      r.buffer = e.createBuffer(1, 1, 22050), r.connect(e.destination), r.start(0), Su = true;
    } catch (r) {
      console.warn("[SamplePlayer] could not start the silent unlocking sound:", r);
    }
    return e;
  }
  const xu = [
    "pointerdown",
    "pointerup",
    "mousedown",
    "mouseup",
    "click",
    "touchend",
    "keydown"
  ];
  function Xg(n = globalThis) {
    const e = () => {
      (Lo == null ? void 0 : Lo.state) !== "running" && Jd();
    };
    for (const t of xu) n.addEventListener(t, e, {
      capture: true
    });
    return () => {
      for (const t of xu) n.removeEventListener(t, e, {
        capture: true
      });
    };
  }
  class Qd {
    constructor(e) {
      this.urlOf = e, this.buffers = /* @__PURE__ */ new Map(), this.volume = 1, this.enabled = true, this.cutSource = null, this.cutAsked = 0, this.sounding = /* @__PURE__ */ new Set(), this.hushes = 0;
    }
    get context() {
      return Lo;
    }
    unlock() {
      Jd();
    }
    buffer(e) {
      let t = this.buffers.get(e);
      if (!t) {
        const r = this.context, s = this.urlOf(e);
        t = fetch(s).then((o) => o.ok ? o.arrayBuffer() : Promise.reject(new Error(`HTTP ${o.status}`))).then((o) => new Promise((l, u) => {
          const h = r.decodeAudioData(o, l, u);
          h && typeof h.then == "function" && h.then(l, u);
        })).catch((o) => (console.warn(`[SamplePlayer] sample "${e}" (${s}) did not load or decode; it will be silent:`, o), null)), this.buffers.set(e, t);
      }
      return t;
    }
    play(e, t = {}) {
      if (!this.enabled || !this.context) return Promise.resolve(false);
      const r = this.context, s = r.state;
      if (s === "closed") return Promise.resolve(false);
      if (s !== "running") return r.resume().then(() => r.state === "running" ? this.play(e, t) : false, () => false);
      const o = t.cut ? ++this.cutAsked : 0, l = this.hushes;
      return t.cut && this.stopCut(), this.buffer(e).then((u) => {
        if (!u || t.cut && o !== this.cutAsked || l !== this.hushes) return false;
        const h = r.createBufferSource();
        h.buffer = u, h.playbackRate.value = t.speed ?? 1;
        const f = r.createGain();
        return f.gain.value = Math.max(0, Math.min(1, (t.volume ?? 1) * this.volume)), h.connect(f).connect(r.destination), h.start(), this.sounding.add(h), h.onended = () => this.sounding.delete(h), t.cut && (this.cutSource = h), true;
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
  const Pl = "cabinet-voice", Tu = [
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
  ], Eu = [
    ...Tu.map((n) => new RegExp(`^${n} \\((Premium|Enhanced)\\)`)),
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
    ...Tu.map((n) => new RegExp(`^${n}\\b`)),
    /^Microsoft (Zira|Hazel|Susan)\b/
  ], Kg = /^(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Deranged|Good News|Hysterical|Jester|Junior|Organ|Pipe Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Ralph|Fred|Grandma|Grandpa|Eddy|Flo|Reed|Rocko|Sandy|Shelley)\b/, Au = (n) => {
    const e = Eu.findIndex((r) => r.test(n.name)), t = e < 0 ? Eu.length + (Kg.test(n.name) ? 1 : 0) : e;
    return (n.localService === false ? 1e3 : 0) + t;
  }, Mu = [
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
  ], Cl = "cabinet-voice-you", us = {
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
  }, Ht = qt({
    name: "",
    you: "",
    voices: [],
    volume: us.volume.normal,
    rate: us.rate.normal,
    pitch: us.pitch.normal
  });
  let Pu = false;
  function Cu() {
    var _a2;
    const n = ((_a2 = globalThis.speechSynthesis) == null ? void 0 : _a2.getVoices()) ?? [];
    Ht.voices = n.filter((e) => /^en\b/i.test(e.lang)).sort((e, t) => Au(e) - Au(t) || e.name.localeCompare(t.name));
  }
  function Gr() {
    if (!(Pu || typeof window > "u" || !globalThis.speechSynthesis)) {
      Pu = true, Ht.name = localStorage.getItem(Pl) ?? "", Ht.you = localStorage.getItem(Cl) ?? "";
      for (const [n, e] of Object.entries(us)) {
        const t = Number(localStorage.getItem(e.key) ?? NaN);
        Ht[n] = Number.isFinite(t) ? Math.min(e.max, Math.max(e.min, t)) : e.normal;
      }
      Cu(), speechSynthesis.addEventListener("voiceschanged", Cu);
    }
  }
  function Ru(n, e) {
    const t = us[n];
    Ht[n] = Math.min(t.max, Math.max(t.min, e)), Ht[n] === t.normal ? localStorage.removeItem(t.key) : localStorage.setItem(t.key, String(Ht[n]));
  }
  function Jg() {
    return Gr(), {
      volume: Ht.volume,
      rate: Ht.rate,
      pitch: Ht.pitch
    };
  }
  function Qg(n) {
    Ht.name = n, n ? localStorage.setItem(Pl, n) : localStorage.removeItem(Pl);
  }
  function Rl() {
    return Gr(), Ht.voices.find((n) => n.name === Ht.name) ?? Ht.voices[0] ?? null;
  }
  function Lu() {
    return Gr(), Ht.voices.find((n) => n.localService !== false) ?? null;
  }
  const Zg = () => {
    var _a2;
    return ((_a2 = Ht.voices[0]) == null ? void 0 : _a2.name) ?? "";
  }, ev = () => {
    var _a2;
    return ((_a2 = Zd()) == null ? void 0 : _a2.name) ?? "";
  };
  function tv(n) {
    Ht.you = n, n ? localStorage.setItem(Cl, n) : localStorage.removeItem(Cl);
  }
  function Zd() {
    var _a2;
    Gr();
    const n = (_a2 = Rl()) == null ? void 0 : _a2.name, e = Ht.voices.filter((r) => r.name !== n), t = (r) => {
      const s = Mu.findIndex((o) => o.test(r.name));
      return s < 0 ? Mu.length : s;
    };
    return [
      ...e
    ].sort((r, s) => t(r) - t(s))[0] ?? Rl();
  }
  function nv() {
    return Gr(), Ht.voices.find((n) => n.name === Ht.you) ?? Zd();
  }
  function Ti(n, e = Rl()) {
    const t = new SpeechSynthesisUtterance(n);
    return e && (t.voice = e, t.lang = e.lang), Object.assign(t, Jg()), t;
  }
  const rv = (n) => Ti(n, nv()), gc = [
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
  ], vc = gc.flatMap((n) => n.tools), Ri = Object.fromEntries(vc.map((n) => [
    n.id,
    n
  ])), sv = Object.fromEntries(vc.filter((n) => n.shortcut && !n.disabled).map((n) => [
    n.shortcut.toLowerCase(),
    n.id
  ]));
  function yc(n) {
    return "$" + n.cost.toLocaleString("en-US");
  }
  function eh(n) {
    return `${n.label} ${yc(n)}`;
  }
  function iv(n, e) {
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
  const th = {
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
  }, ov = {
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
  function av(n, e, t, r) {
    const s = ov[n];
    if (!s) return false;
    const o = Io(e, t, n);
    for (let l = o.y; l < o.y + o.h; l++) for (let u = o.x; u < o.x + o.w; u++) {
      const h = r(u, l);
      if (h !== null && h >= s[0] && h <= s[1]) return true;
    }
    return false;
  }
  const lv = (n) => th[n] ?? 1;
  function Io(n, e, t) {
    const r = th[t];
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
  function cv(n, e, t = false) {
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
  function uv(n, e, t, r, s = false) {
    const o = typeof e == "number" ? e : e.value, l = n.ToolResult;
    if (s && o !== l.TOOLRESULT_NO_MONEY.value) return null;
    if (o === l.TOOLRESULT_NO_MONEY.value) return "Not enough money";
    if (o === l.TOOLRESULT_NEED_BULLDOZE.value) return "Bulldoze first";
    if (o !== l.TOOLRESULT_FAILED.value || t === "query") return null;
    if (t === "bulldoze") {
      const u = n.Tiles;
      return r === void 0 || r === u.DIRT.value ? null : r >= u.WATER_LOW.value && r <= u.WATER_HIGH.value ? "Can't bulldoze water" : null;
    }
    return "Can't build here";
  }
  const nh = "micropolis-sound";
  function dv() {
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
      const e = JSON.parse(((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(nh)) ?? "{}");
      return typeof e.speakPies == "boolean" && e.speech === void 0 && (e.speech = e.speakPies), delete e.speakPies, {
        ...n,
        ...e
      };
    } catch {
      return n;
    }
  }
  const en = qt(dv()), rr = new Qd((n) => Yn(`/sounds/${n}.mp3`)), Ei = new Qd((n) => Yn(`/sounds/${n}.mp3`)), hv = {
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
  }, fv = {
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
  function pv(n) {
    return fv[n] ?? null;
  }
  const bc = (n) => `tools.${n}.label`;
  function mv(n) {
    return typeof n.action == "string" && n.action in Ri ? bc(n.action) : n.submenu && n.label ? `pies.${n.label.toLowerCase()}.label` : null;
  }
  const yr = qt({
    last: ""
  });
  function gv() {
    if (!en.speech) {
      yr.last = "Speech is off";
      return;
    }
    if (en.speechSource === "synth" && !globalThis.speechSynthesis) {
      yr.last = "This browser has no speech synthesizer";
      return;
    }
    yr.last = "Trying\u2026", Pr = {
      token: "",
      at: 0,
      heard: false
    }, wc(bc("road"), "Road"), setTimeout(() => {
      yr.last === "Trying\u2026" && (yr.last = "Nothing started in two seconds: the synthesizer may be stuck. Reloading the page usually frees it.");
    }, 2e3);
  }
  let Pr = {
    token: "",
    at: 0,
    heard: false
  };
  const vv = 2e3;
  function wc(n, e, t = 1) {
    if (!en.speech || !e) return;
    Ei.stopCut();
    const r = {
      token: n ?? e,
      at: performance.now(),
      heard: false
    };
    Pr = r;
    const s = en.speechSource === "custom" && n ? pv(n) : null;
    if (!s) return Ll(e, t, r);
    rh(), Ei.play(s, {
      cut: true,
      volume: Ht.volume * t
    }).then((o) => {
      Pr === r && (o ? (r.heard = true, yr.last = `Recording said "${e}"`) : Ll(e, t, r));
    });
  }
  function rh() {
    const n = globalThis.speechSynthesis;
    return !n || !(n.speaking || n.pending) ? false : (n.cancel(), true);
  }
  function Ll(n, e, t) {
    const r = globalThis.speechSynthesis;
    if (!r) return;
    const s = (o = false) => {
      if (Pr !== t) return;
      const l = o ? Ti(n, Lu() ?? void 0) : Ti(n);
      l.onend = () => {
      }, l.volume *= e, l.onstart = () => {
        t.heard = true, yr.last = `Synthesizer said "${n}"${l.voice ? ` (${l.voice.name})` : ""}`;
      }, l.onerror = (u) => {
        u.error !== "interrupted" && u.error !== "canceled" && (yr.last = `Synthesizer could not say "${n}": ${u.error}`);
      }, r.paused && r.resume(), r.speak(l), !o && l.voice && l.voice.localService === false && Lu() && setTimeout(() => {
        Pr !== t || t.heard || (r.cancel(), setTimeout(() => s(true), 30));
      }, 1e3);
    };
    rh() ? setTimeout(() => s(), 30) : s();
  }
  function sh() {
    var _a2;
    rr.enabled = en.effects, rr.volume = en.volume, Ei.enabled = en.speech;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem(nh, JSON.stringify(en));
    } catch {
    }
  }
  function Jr(n) {
    var _a2;
    Object.assign(en, n), sh(), (n.speech === false || n.speechSource) && ((_a2 = globalThis.speechSynthesis) == null ? void 0 : _a2.cancel(), Ei.stopCut());
  }
  function yv() {
    sh(), Gr();
    const n = Xg();
    return oe.registerSound((e, t) => {
      rr.play(t.replace("-", ""));
    }), () => {
      n(), oe.registerSound(null);
    };
  }
  function bv(n) {
    const e = hv[n];
    e && rr.play(e[0], {
      speed: e[1] / 100
    });
  }
  function wv(n) {
    var _a2;
    const e = bc(n);
    Pr.token === e && Pr.heard && performance.now() - Pr.at < vv || wc(e, ((_a2 = Ri[n]) == null ? void 0 : _a2.label) ?? n);
  }
  const Iu = 0.6, _v = 1.8;
  function ih() {
    if (!en.sorry) {
      rr.play("bop", {
        volume: 0.5,
        speed: 0.6
      });
      return;
    }
    const n = Iu * (_v / Iu) ** Math.random();
    rr.play("Sorry", {
      speed: n
    });
  }
  function Oo(n) {
    if (!n) return;
    if (!en.speech) {
      rr.play("woosh", {
        volume: 0.4
      });
      return;
    }
    const e = n.label ?? "";
    wc(mv(n), n.submenu && e ? `${e}?` : e, n.disabled ? en.disabledVolume : 1);
  }
  function kv() {
    const n = {
      token: "thanks",
      at: performance.now(),
      heard: false
    };
    Pr = n, Ei.stopCut(), Ll("Thank you!", 1, n);
  }
  function Sv() {
    rr.play("bop", {
      volume: 0.8,
      speed: 0.7
    });
  }
  function Fo() {
    rr.play("bop", {
      volume: 0.6
    });
  }
  function No() {
    rr.play("oop", {
      volume: 0.8
    });
  }
  function xv(n) {
    n <= 0.02 || rr.play("ExplosionLow", {
      volume: Math.min(1, n),
      speed: 0.55 + 0.25 * n
    });
  }
  function Tv() {
    rr.stopAll();
  }
  function Ev(n, e, t = 1) {
    const [r, s] = n, [o, l] = e, u = o - r, h = l - s;
    if (u === 0 && h === 0) return [];
    const f = [];
    if (t <= 1) {
      let v = r, y = s;
      const x = Math.sign(u), T = Math.sign(h), m = Math.abs(u), k = Math.abs(h);
      let C = 0, S = 0;
      for (; C < m || S < k; ) S >= k || C < m && (C + 0.5) / m < (S + 0.5) / k ? (v += x, C++) : (y += T, S++), f.push([
        v,
        y
      ]);
      return f;
    }
    const g = Math.ceil(Math.max(Math.abs(u), Math.abs(h)) / t);
    for (let v = 1; v <= g; v++) {
      const y = v / g, x = [
        Math.round(r + u * y),
        Math.round(s + h * y)
      ], T = f[f.length - 1];
      (!T || T[0] !== x[0] || T[1] !== x[1]) && f.push(x);
    }
    return f;
  }
  const Qi = {
    webgpu: "WebGPU",
    webgl: "WebGL 2",
    canvas: "Canvas 2D"
  }, Ou = {
    webgpu: "webgpu",
    webgl: "webgl",
    canvas: "canvas2d"
  };
  class Av {
    constructor() {
      __privateAdd(this, _e, K(null));
      __privateAdd(this, _t, K(false));
    }
    get backend() {
      return i(__privateGet(this, _e));
    }
    set backend(e) {
      R(__privateGet(this, _e), e, true);
    }
    get forced() {
      return i(__privateGet(this, _t));
    }
    set forced(e) {
      R(__privateGet(this, _t), e, true);
    }
  }
  _e = new WeakMap();
  _t = new WeakMap();
  const pi = new Av(), _c = "smoke-puff", Mv = 1, Pv = "airplane", Cv = 3, Rv = "x11-sprite-plane.png", Lv = 48, Iv = 48, Ov = {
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
  }, Fv = [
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
  ], Nv = {
    schema_version: Mv,
    id: Pv,
    engineType: Cv,
    sheet: Rv,
    frameWidth: Lv,
    frameHeight: Iv,
    defaultMeasurements: Ov,
    frames: Fv
  }, Dv = 1, Bv = "helicopter", $v = 2, Uv = "x11-sprite-chopper.png", Wv = 32, zv = 32, Hv = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: -8
    }
  }, jv = [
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
  ], Vv = {
    schema_version: Dv,
    id: Bv,
    engineType: $v,
    sheet: Uv,
    frameWidth: Wv,
    frameHeight: zv,
    defaultMeasurements: Hv,
    frames: jv
  }, qv = 1, Yv = "train", Gv = 1, Xv = "x11-sprite-train.png", Kv = 32, Jv = 32, Qv = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: -8
    }
  }, Zv = [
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
  ], ey = {
    schema_version: qv,
    id: Yv,
    engineType: Gv,
    sheet: Xv,
    frameWidth: Kv,
    frameHeight: Jv,
    defaultMeasurements: Qv,
    frames: Zv
  }, ty = 1, ny = "ship", ry = 4, sy = "x11-sprite-ship.png", iy = 48, oy = 48, ay = {
    hotspot: {
      kind: "attachment",
      x: 48,
      y: 0
    }
  }, ly = [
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
  ], cy = {
    schema_version: ty,
    id: ny,
    engineType: ry,
    sheet: sy,
    frameWidth: iy,
    frameHeight: oy,
    defaultMeasurements: ay,
    frames: ly
  }, uy = 1, dy = "monster", hy = 5, fy = "x11-sprite-monster.png", py = 48, my = 48, gy = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 16
    }
  }, vy = [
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
  ], yy = {
    schema_version: uy,
    id: dy,
    engineType: hy,
    sheet: fy,
    frameWidth: py,
    frameHeight: my,
    defaultMeasurements: gy,
    frames: vy
  }, by = 1, wy = "tornado", _y = 6, ky = "x11-sprite-tornado.png", Sy = 48, xy = 48, Ty = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 36
    }
  }, Ey = [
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
  ], Ay = {
    schema_version: by,
    id: wy,
    engineType: _y,
    sheet: ky,
    frameWidth: Sy,
    frameHeight: xy,
    defaultMeasurements: Ty,
    frames: Ey
  }, My = 1, Py = "explosion", Cy = 7, Ry = "x11-sprite-explode.png", Ly = 48, Iy = 48, Oy = {
    hotspot: {
      kind: "attachment",
      x: 40,
      y: 16
    }
  }, Fy = [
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
  ], Ny = {
    schema_version: My,
    id: Py,
    engineType: Cy,
    sheet: Ry,
    frameWidth: Ly,
    frameHeight: Iy,
    defaultMeasurements: Oy,
    frames: Fy
  }, Dy = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAhAAAAAwCAYAAABAM0OWAAAOXElEQVR42u1d7XXjKhAd3tkmsg2kDEtlpAGnDKQynAZchlAZbiApg/cjHi3GfAgJoUGee05Odp3EBsTM3LnAAMBgMBgMBoORCMFDwGDkwzAMuus6aJpmek0pBUqN0DSnp9e7roO2bdkOGQwGw8TpdNI8CoxXgvZASqmHYXh6fRgGthEGg1El/tuaPDCJYLwSlFLO103lgXH8xAm/eDQYjBWZGGdY7FBiONoccSkNtgIxDEPVtsF2Hbd3rbU+nU5aSsljxWCkOtBXD5xSygdHwgTCP1eOGJBchKF24nD0Z5aLQGittZFHMYlgMFIczD1Y6mEYXtJ4pJST80BHwgTC7WiPHIyQMKACcTRixHM6njwwiWAwFmYor0ggTPKAZIqdh588HJlAYD+P1D97iYZJhNsHoO0ziWAwEh3M+fz9kgTCRR5eVYV5dfIAAHA+fx+yj0wi5pMIe6yO6gseOgmgD9OfA/RlK2x2CuPr6+9LOoyu6wDg3278rutAKQV93/NZfwDQGrTvpMKRHKmLNB5pGcOGUgq0pulo9VNsK4O+74VSCq7X94fTOV3XQS4SQSnAoe9DQ68dU38084fiBOJ8/qbv6Cf724Y8oOMoSR4oZwG/Wap+cDRKqUMXUjoqkW7bVthBEUDTPLZtmPhDkCtEIt7eLtC2bTYSYSoaEyvX+0c5+6gyhTbl7A+rJqxAPE7uyf7WSeku8tC2Lby9XYorD1SzgNPppE1VprQj3ws1EOkcc86c/5RIhB3E9ggKfd8LKeUqJQL3UQ3DoH19qD1gk48XrJqUAfU9EDoAbO9cJ2jvecC+79VnVw0CCuTBN9ZHlPT1r/lqKaU290BIKQ+1nupa36e2J4JS5c+7T5i9JwKPfvuqmFLbV+Fr41Hmdy1trn3cscgM6U2UZuCPEQmfM3SRB7gHDkpGTM2p2DURco4XBcOx9kA8zKc9A1jOsTE3CPqIxN7kkGKbkFT6SEQKaaC2Cdk8fXcEAmHHiBo2Ch9i7Gs5hZFioDaZoKY8UMwC7LaYioNZrU9Kqa26GasNnooDshWIvTPxNW0w3wPH2rQJF5HYmzCZ7aASbENKRCyxoXyXiq/ttZ7QoajyzCX2VY99DQpEKonwGTkV5YFqFhCqvmiSCBzbpe19eo4ElgpcCsQujtDyhUuCjusZ+dQ5ChU3fctmVHxRSIlI8UUl7HQtgdhzOXdNn+z+GAUSmfSwAhGf+D5joKg81JoFuArtpBIAqmuvVBSItZkrEpCaJN2QTVNqo0+JmIOt7HBpwA0lY3vM/bVF3Hx32uzRj7lEqMZll+oJhM/JziEPVJSHWD9qUoFSlAifs6UUICgtYaTOCV9Qo7z5FR3uVnaQU2FZokRsMY9s37bGjqnsPcE+remPa0mudFBO6Yfd5hpUkyfjNe/BSD3VQDVr2VJ5yO2QfBknxWdgr1GnOMlQxkNlPlHbA7FkrFzkgfImrZAdr7WxnOvLVpXaWSRiq0CcgyBSOykSIEX/Nv7e/50yj0rHs1QCUXLc/+QkDk3TAH59fv4AwG36+b0io1ZKwTiOJAsH9X0vmqZ5Omdtn3MH+K3zIKWEpmlAKaXX9AmrVeIEWFNYyXdGHJ/LOI6kxhzH9j6OU/vv4619dTSklN7z8JQqXX59/YXLZf84a46tayxD42wX/rKeEbkExtXPUP/X2NpaezLbdL2+A8Dj+Nq+Z4eia3oYhn/tbVtQw+BsR2yMS9ul+XlN0zh9q7r3zRecXW1GXwozl1m7rlsV88w23PsA5jOZ016llPbZ65r2/cllsMagTo7z42NwDjxlItG2rTCLtbjIw/X6PpGHXI6oRMDIQXa2IG0AoLu+h0brWSQiVExnKyertdZIdOzPM0mQ/frPz2eQ+Pj+3vyZEELknte2A2ma5sm5esmDENBJSbI8u+2HctpYaN6tsXv8rtQF2raHYRjA5X+2HG878BgBF9YGXHOeQcLepvWBd5zGDhOU3M8wJU4u7Qu2Hcc2JPwtTaqGYdBLxvvPmgFxEQfEbwW+W9DIqRKJtm0Fyj4h5WGLzN7HlHOQEqoqRN/3AqTUnScLM0lEzAFsmeW4GLwvG8fXbQXCtpdQNp/b0YUyRHveucjD9foOTQNkyYNPfZg7P4Zh0Jhhm76gRFvnKBHbZuvjkxL4e7/JvurZ0sD2O6Yn6LrnMS6phLRtC6fTaRWJwOfRNM2kVqMKYRI8+/+u111/syYeJBOIueuePgXC838NAFkyrS0Chk95ML9vmdmbbD8kIc6RESmqEEgi+r4HKaW+Xj+dJCIWVE2WvjV842y/7itl7fr7LWR21/iESIRNnE3y8PZ2ASHKEIfT6aSXBs3QHLg7Yq8PUx5p2EVc1841nz/0KREQWNJbn7j8C7aWX9sriZsC79Lga5J1s4z++/sVvr7+TraJ1y6cz9/T6ymv+X7ncnmD0+k0EcA1CgQ+i3EcRdM0WkoJSimQUj7MR58yju1A0uAgGNsuYaRumAopELHP2JtI+O62cJGHHJliQD4UPgcX2lATM/pUKTGHnJhCJKQEJ4mIBZRN1SwhHurLh4KwTaRdeyBmy+wZTWEcR6GUimbpPvJQQnVA4uBa0tkDWmttElMzO1dqXPx45syfmBqXl0A0ziW49/frNI/NgLsmsPrew/xuBjycuxlIifjt60X/Bt4L+vv7b1wAX//n62/3RPhmJMQ3uN1O8PFh/+zxd5S6TX3ItQfiHh8fSIAZJ1wbJo0Yln3eRN9QA+glF3OYnTQlmBSHLWa0rwR5QAfqIg+m011q2FqD7jr5JB8mj9mGQPmsFJG4b+x7yMJiROK+PLNp21KJ9OfnD1wubw/Z/9xnugWRNi81c81hx02pIAstWeDOdhyncRyBwkGP0HgtmW9IkkLzwNj34LSBvu+F1lrnmiOuJau2bQXu/VlDiubYbizor+mTY1/UtDE0pOiGNmqX8oNmsjhnLPB3TeVly7bGFQjLgNOk21v097zvqXXW7CsWFIQQIqQ8zMkcli4N+OTDHDIpFTlxmRIhdWxn+lzVJZ8Q8TspU5byUk9hbK3AuezNRR5wya7UfodxHIVNIpCExTLWOVnt3O92xn27dQ+b8SzCujrbdz0fHHOfDaCCqAF07kTLDLh2thtZQo2qWyVPkYSWNM12+trkShi3Dsg5xsxu767L1XohwKoDkVoyutQZc1eVPV+dh63OObvOYGPdhvP5W5/P3xoAnv699vuc38Hz7mabSqpBc8/I71VjIXbxkV0HwlWYZq9z5ZEiUdoY/+KwL+qa82XO09AX9mvOl92mHHMu5EdcS5Nzik3lmMe+mglzS8TXcGPo2udUW1Xlrf1KfAlj4fG1z88f+Pi4PWSHexxfmyNH+45qutZ9tzhC6JMPzZ8vYZ85pcTS2QOOM2YRPz+f8PFx8y5nlFi+iDlg16kkIQTo+/FUcwkD/79HhmAuY/iUB3PJrvSzX9OvOftkfIrKnFMYZrBesmwZ8h+h95NS6pgNrPGXJmlY+qxNm3X59BrmUMwvl1Yf1rZ5b7+4uBNA/DKtNRUmc1e6i5WRfbgyOVA5Dd9rTqZWE/OPVeujVOnUViRcCsTe7cU2hpQH+5puyqWr59pmrB+YYYdU0LWVKNcorqGqrRSqglK7CyNXjKipD3Ypa6gRpuRGmUC4yEOqMedYeoldZGNLiKHPqF1GDJXiDkm5FLNhLOm+11JFyjibxNkmDzU5UN89GDmJ0Jr3WmOTUsrJ/lOeTanbUUO2W2scq+1iqurJAwUFYo7BeMlDwuVYuS5yymngsQttKBtBjPzElAiK/aFyF0aMPPiUB8q3WZZSCLfKaJe0x/ZbthIXyka37n9tNwGn+qPa2lw1gdhLgXAZjG00pnxrG1lqW6ldJV2rjJh6pXoNSgRFArFEeahNxdr6Ns7FBMLiEEuDublkYauXoWe4NXmi5gtzJaI19WOy78Q6P6xARCayy7gMmRmy7qre8eHVdhvnHOWhViUCM3sqBGKt8lCTLB0ipHu2a4t5in4s9PxK2L5P/ayZQFSfzbMCsdyofI4Pg2lOo8p5pCqHg6ola0wJWLiHAJ8bdSWCkgIRUh7MIJRy5JoyifDZP4W5sYWPMFWXvdbuXfOm9jjGBKKwYdjZobn7fG8nYi5bbGFUFCZaTeuQc3bM26QhpHZRCxRUFIiQ8hDKaOeQCcrLGUfa0JcawPGZl7T7oxEICoryaxGI3/qR2qVA7PUQkETEjkoe0YlQNuS5xCFV8aIU3CgoEDHlYY79zCES1G2htuOoeey+rM+15xpHRMZiBcImEPvufoaXyURqWofMmSFSVCL2ViBSlYejkNPQHHsVArGH4khlHxijHP7b6o3x9jUKEAIElUupSsGqhkiyEpkQQuB9J+KOpdXq7ndnwPX6/lD/vus62JNE+K7zLkEect9t0bYtPiYxGRbRufVKsKtb7lV9UJjY4SJExoEIxF6O04f7PeoPRnbkpYxaIO5+J8d79X0v3t4u0LYtGRKxB5H2lEbPeiV3LUHCnlsULqfbOnGornQxg+EgEEWqn6UiVvWxdvA6JJ09EXvsgVi75+GIiJWnPoICcfS9XYwXUyButw+SHR7HURw5C3m4TOhF1WVUIjAj2zP7vFzein6e2Ufse07loUaIJ3X9WGjbVtR4WRWDEWTFFDZQhtrHT+n4SoRxZLd4MS37s7dWAVBdA4CpsNArKw8MBmNzcr6N48Tsx876mCUzSpMIzMZRnSm1Rox2YKogW342kiO8dhgAXlp5YDAYlakOrkIz9nlszv4ZpYHFkUofbyu532avPjIYDEZ28uC6rOoVijkxGBzUGQzG0ZFtE6WvzsLRj00xGCHgkgUfrWMwGEfDn1xvhOuu9q53pUZoGvX0+sNpAQbjBUgEg8FgMBgMBoPBYLw0/gcTjWyen08+0AAAAABJRU5ErkJggg==", By = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAAgCAYAAAD9qabkAAAHjklEQVR42u1d7XXzKgwWPVkiXcb2GO8C6RiYMZIF7hg4y6Rj6P5IlCgEgzBg0zack1O3tUGgr0cSJgoWNARA398VgIJ3+7MNEVCptwz8TuYCIH1y7nm339u01m++/7C2kyq/xLvze6TP5BqlNxJ5t7/ojCU6WH2wms/+dSSC2D7t1lrUWiP9/Ak0/wYUnqsfvH2U8Pwha1RSCYke+oTGpc8aRoAveinjoxSonwSpjTFqHHWzhqo1/ubIfkznUmT/I0f5tdYYE9JSSrjUGNUyAlwQ+KK7DMgRFmOMatmrDsOg+r5vHqVM0/SSn4it6xr8bVb2JQ/drCoCAEo81dahRGkkssYz5LlC6zvnndb0UETnWsYqZb4UnlCoElvPNfnbrOzHHrgtIHZddzcCt+viE9lacbcyZK7QcuWSKvlahiAXYtfM/fA8hdTzt5LzWkP2P1LgBi0iwb7z+T8AuIiEYQkcKV1JyA0H1sqJ8DWcpgmstff6ujQPwuPBmt4JAbAfhqqJ19zcT9/3MAyD0loH9ym0lPNaS/Z3KZ1M0/T0e9f9g/P5HLxnDe8zDIO60vNAIefzWdUQwlKMCPU1DINyDam1FvthgJxYsAT9XIioP86DuXu2in+n23peNykZ1QJ/c5tPzl0eVIEdWmvsug6pWWuRx1hd12EsXi0Jf2gsRHwKR2IhyRIksnVshwBorUVE3AyixuLsliA1yaakjxb4K33elXOeg1uS29ilEnazOAgAMI4jPIcEZ9X3/SqJIK01TtMEpBBXJHIBgM9VEUho0Ql6lkIfFuA+Z6WUcukwxkRDgqXeKfbcOI5gjCk2pvQZ37x5qJrrkamKMNdia14X9TzknfQhJAeitYghAPK45HXJ60usUCkE4NKBiDQ+AlyKIgDJve5YsYRoSt/uPXfPdmuHwwUlxqgmApIgk9Jr7s73cLjck30+emLJw9I8roV8Hgjgcvf+HIVn66BE8a67vp5DAFqQ2gbApcE1RAwaifpGhPviudcSmrkBcg1SbJ/EUnhK684NgWT9ayjj4XC508GNUc64KeEfd0Bzyh/qMybvvo/r9EobgdhzZASIlq7rxHro9p0cAnRdhwT9XbgLlUtOBG84DRye8U0pPjjqhUUKFADd+4BPoccPhwsej/sXCOxAwyR4npqMpbnS9TRNMI4jGmNUqfEkUHS/PwLAdfzjsYfTqX6CjMsBrUPpDUm3MfjvXjkjRfv+/oLT6VPFkBIleXP576OF66FUDlQK46lDsrBECP0MDZrK+ND97vjuwhhjVCgrOte3r4TZDwNM1opoJiMwjiMMw+DGaC/xYmxN5v5/OFxwvz8+Md+97vs+GJ9K+CHdDcqV0M1NpPYZ+z/FuqG5f319e5XR17fvb8/Kf+WhtfaJv6FGcsf75rmEmFLGSvHXqgaizyDExnD7/kixPNSpj8kPz2mqvolHMNOdNDdGWutFJRHezzAMivrg1y00Em4f4+majGDNxKcPZpJg1niPwVqLxhjFDY7PEMQ8ce1GoYh77dK7pNF+hpAB5HoSaztotM3BxeNx7xX8aZrgfD5HYU/IutLizSk7/Z088NzzD/rmvX8u/OXQv+97cEMiX6WgJPwPJcFC/8sJA0j4aa25R3ZDgZwwiCHZOw9preeaD3UgwIsjkhjG2BoRfUoppbVGmj/Rd70+ini6W8qkr69vOB6vg35/f8Ejjl4GJXNiIanySwQsxQNzhrqwlMeMJVGRE2ah61GoHNd1XVUDTeVg3/g1y8G+3A7RQGOXyIHQOs+FemR8JEYWEZDelBxHAwAa6XrpCUpcDqZpQu4QaE2kebDF2UiqBNTIhPqedSsPa5TAErKyIg+YQoe0IsNLQVCoFJoyNmWiqcX4sbQk5yuB8bZkXKk81OJx7rNuKdTdpBfrc5cDRUpkkaXjIyLy+PxmB5PgXg0kwiApOl4JS20ECnkAbvmvFn/9zVDrt08AuIAxn0+b0ZZ4/piM8+Sdj8fSZFupEDiEBE6nT0VVGNKXe9Iwh55QTX4OAZR+k8ln0WpY1NpzSe1T+GYmOHsgggigBPqYq7/TnoS6COAxv5Sk45K9AFvLTJbc3pBAEVrm3vbiSln6jTDajJM7iZ98nkDq24MEx3N3QkpCAM/r4Cg9w2Dp2L75SRxDzphbO4xc2ecbx3Id6Yui13oNlASIE7z1QQ1bGJKtvFPoHuLHc0x+eTIAISFbUxlLzXlLfpWQfb5dmCP3jyXE8PeuJ2tB8m56quenOjYvvUiPYXKPcypF1xbnCdQ6VzFn3Ne8xid03T8AAHjN06SP3+Kc18h5SWhLORSUaEG8liN5xSY7N8XheS3P71qrLZBIDWv8m9AHzz2UgOIteOSWjgRLkXtJ2FZMX30QvVTMz8cIGYAt2xbHk2+RB5EagVrnQm6V+/mNx88XPbPR9dS1lLRF5d8SifwV9NGSR27hWPDSektt8VZgvqOpZmtpD34oPltzLOmRW3RfLn2t7AeJzbnkUWRb8bd2o6Pms7/D8f09cG2jj1Zq27W/k+H9fZR5bfdegp/dWkQftTzxb/TIDcjP8oTC+6ug3+jjraA/u/0P+rggDXgUNLkAAAAASUVORK5CYII=", $y = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKAAAAAgCAYAAACVf3P1AAACr0lEQVR42u1bUXKEIAxNOnsv4GTRkwEnoz8bG6nbKqgLbN5Mp2tbnUieL3nBAigUCoVCoXgDsOZk732Sx8451CVV3ALvfUopJQBIAJCMMctnXR3FLeRjAubIlVGheIVH6YkhBCajKOgIkNJwD1v+s5ZbDY7XOVfdYjWdFP4yxgyrgHmb0fr9ycok4255jb9q1G+apqHbDGstWGvBGLNSeWsttEZCjhfwt+gRUbMkfNReYGQSokhm4tbi+Z1J2EI5Xsgn4usFX0q+PxP7S/UlWlDCFfk2ckNEY5oQeaNbybnSBJTiiFqFEMBaC0QE1loIIWze6zuVsHfyVZsQY8yVJmRzxFODow25MSZ57xMRLfeaN/rvMiav4uBYiWj5PGwJvqoMczKXJxgrxUWcfyQhMUacpglYZVgBt1TnznL8n/JJFY8x4rAEvJp88zyf01g/z1+52YMkZPJxCX5XT/gX+TgmbhlaJ1+zCggAP+Q7ETHG0vOaUMKRlK8bF4yIi/LwXK7kGCvLeIwRpRG5Wwn3Kh/H2oufaHYO6L0H5xwQ0SrhkmBHjrmfrHHs8zwjAKTcFV/tjvcqn4ixG2DpguSLnZeA0oXna18x2jmrNBFRyokuS/RZa7FH+eTveiNfcQmW5DhbAZ1zKBPGSZbJ/i+2rb8/sy+a5xll8l/2hPXbdpvbayMoX7UC3DAHbB5754RQ9kLA5hy0tzlfty64B+xxx1vlc0/Z5W1Aub49u917XDDix5JQki/GCIhY7bx5Fppfq6c53yUElE/188XHZ9H4zBehpRKGEFYvMcQYiwbg+TrLfd1RyFftglfkg9XuxUf+c5J0x7Vkyftoec2RDEcxAXlBeMditXX2oQRkY5KrY80IRhJwRKeLNU/7qxEFKBR3uWAln0KhUCgUCoVCoTiCb0mdhBMUJkvTAAAAAElFTkSuQmCC", Uy = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAYAAAAAwCAYAAAAYeq1+AAANKElEQVR42u1d25Xbug6FvPKbAq4bSAPzL00Bp4BpYBpIAbIKSAPTQAo4Bcj6nwbSgG8BKQDnw6YMQSBFUnx5TKzlNY7lyHxsABsgSAFUqVKlSpUqVapUqVKlSpUqVapUqVKlyrPKBesY1PGrsl/w9qpSpRo+q++UYjyrEa9jsdP4f/bv+Nm/P6sTcOh3CMNRpUqVSn7t5BC7823bzv+g759h4tu2xc/+HT77d7ADwbHZNvq671T29Tjt3duXlGNRCcdO8kv1v7ixjOYA8NbZX90P+Hn+A+r9E0QBs+G/9TeA8imj/+jKuKf91PGlGIe9vzG3F9evvU48Jgng/fb5rUfFqdTuMH0xO4J84/Ut1o0pavYbwtJBc2xUtEP7+vP8Z2ffufKZlPGC5UcHodqXop+7fwOV4nN5GT6QqcgXm6NHjVKldlPy5d8vZQsUHm4YuJlKft90uhwlAlDsX0r5fI000ColMzN+Fe1Qx0c/i9eWZ00NlRe9mPC/TwdqOibNfErX/PSLZT/mz+TUcHpdjuIAGmIAqfEjjBgfGzCLCULK8iTGP01T4hC9dEMRMgceq6/+qZBmI/K114EQ6ZhUqY+SMedq0MONs6T7FBdLJ6BLc16ipYyCOwBkwKadfexU0BoU4zjiOI5Gzx+e/dsY/EdIBYVaD4jVV7/7YlByk2oeTamPkG3N5SS22ha3XSZb8Ld7g3EcYRxHtMd4ONJ3yGsIHiWkVe28t7fvewQAOJ/P8Ld703p5xQAwGcBTsOPgSskXSquUrY+W81UKMdnSiTjtQhYFcAL8t3uD8/kMyo4om+I3P359+FaQEShEAUxs6PqXGv+u625/3+D7+ffif70MHzQtkIHN6RaXUi0yWf3OIoX28/wHpmlClk3xvXdWkYjBLAQbgcYxuj62bYvTNK0WtvWL2jnmRxqrFBHjWm46j8oW0HFTxl/ZDwCA0+kEAIDDMDR2RI/rsu69sY3hU0DNPUWi/d7r62tTrhLr26WM/+l0UhNGnEA3OwFq/DGpAyjVUIrtQKlKhhrPK05y9tFNqSj+27adMaLXgbLxDnddRgBYkRxGdjLotI7UlIF7igeAa85fMv4rfqB1AsGdVNiJ8FOA4tkcMiew+kLXdaAU5GXN7gqNdNwZQ0BjYzT+VEFSKUNohVfVPgobbkpejk70fY8SydE7gSom+6GIMWX+1E6ez2e+eNw46pb1d6JFAH3fwzAM0LatpwKkZj7awZtL+qZpAuwBmuHuBNTkqcnkq/5u7D+X0mf53dW+CV1oXAZW/BifhP9hGAokBjIGaF56ywmkdQCp05n+7UQ4ioOiw4ayMcrmhMGKPE6HsBMigpzmt1bvpf+bTuxyg2wiFv3jxp9GB1fjf/Fsj9OYbC3KbVyX1griCx9Tg/EHfdsfqzae6QXmNk4G/CNc89ELZqrmhq9vvDitaYRo83JdLqw++Nk8nU43AA0KGYRpmiScL/Qj3J4R2b41YSbkfnMTAxqGYWEg07I673THPJDKM9N+hWH+Vh4bpRBShYsKKOq9GvOt6xkjssVO2Q3jb8mG8q8FbOFfYHclslfkY071lkcCzPg7pLX2zZdUNUPxQvVStd90ves6eH19tbCRLu2+f5djg2OEpn6ordlvq/XtDRABaBdLxYnhXi4dk3OvBOj7fj7Mbsv4r5k/7Dy/536WDD1UjufNFWCmaZrfn7tp5Zh012lEdlvoQ0hYlvkyfMC/8L9FOZwuWthmQzFTAW740eHfnrXljWyo8Ue25KWMP2f+6GwrnEjY/GrbFtWiNM0mKAfL8W57XZErqmtt2xId8Nmpu8i3GyOBrutmjDfDfdz7vrcoEfXLLEStAtKlT1SnZMYZisWFYxfUM9szf5/fX7N+aaFUhd+qDRTYCjy0rVvXKbMDWFd63EozY2AGKU54OwAATjBwJpSZNZtzzxL+KU7CMrtoOrKKeqlDo07ab7HSLQqR1ol4O6iD5VhX65Gm6yb8E0fXhBhn20hAs0YQFC/fchjaK6iGyCzOK9RECigODBr+UuavwLVk/j798KvI6fteHE8a3pqu6xbplfH/1f0AuJ9rhKFSF7R4XAGet0kxIWU0EQBOfY/5KmiOzvNLjSTrT+YFf3nRlxIG7nyFCpXVXO6Fheuhijy6om3mxl+6Hl+W43yLBGYnoNrIsa8pHsCQDjdJCoiyO8aAEoW89safpnwocLquE5m/bPyTtNeYcuAMf+u6TiRFtH++gVl4SEzTVWqc27adjSb2iwF2WNROLybDwhl12nTo5qLp3EYaKVoYf4ecuF4HTYcquo61+nzrehqnq8c+tTM0HaRLXxF7uhsnh9Adk7yyZGTW+dxQSuuvPKZqHxpymnP+sRXYrAht284vPu6666a9GjpnEEps86LUIPGFPMhSTWOeY4obbmhkw5PyoT+Lti+ID2fL0gKlGfthyI0t1hR2OeE0jbl0PU0EsMq/Z6gOgtD5R7cqoO0qiGx1vZmqfcxtslkDCCVSDpSH32Q9IGgljkuFhMZpF4Ejmyq4wvYBIF/wlbDvz/yd52EzBZQS/0pi7nHIVx2UYSOYUA1RQriOapBtqn220z5Bjc9KIf52b1K52m5R5aUbi8COc2Y/FlJeVEpV5V8Y3i4DLRP/8nEcnPjwBV/K/OOkPPVkTLcIfDqdAh+zLuN/m/CE0YMt7EtOgJS25rChcgiMQslW3/d4q6qZ/4LTKYLxZBzHuX2k5Gtud9u2i8/VC9NtSkLTi47nnvcOr6hpONT8LscR9su5kMvk0qfi0LLdy/LCPO2lbaLjKenDNvbD9gMtsJgY+4HmR3+PLezT+VBz1Pc9ro+SzhlPahrPJ86+rjWqUswDSEEvGX/aB0yvuFjAKxrwTRii484VgRouN0zFI0Jb+Dc7gHRtpU7JxtjYG//0jiDmS9/fODpvg31u/Mn3nOWwD0j6QWA7fhfX7DbFKImWx0W1+4+uuvtV+8Ro44WXezWZrH4TJk1hf9yETYUEXxhmrDYhidiugpNy1aHTFy5t1TlKXc7fLuUZR3ebzNjXp7l8+rZtN12qg6jt8q3MO+wDvX4QTEael1jmkn/g//D9/HvlBOyrfWIYGf1uw+YGyJSv1IZTUgRqUKVdk1ROp5Ng4FKdcirjX9oHQBx7Ikd1vTc9znzL+NtjP/743jF5gcfFvt0eEpvqIJvTWS3HNXwIs38nZNwKjlt4u1pYpTtrpRxMk7zSJGUlS6rTFd3uv1UhoZPbuS5NuvOB9Ph32wkfV8ZxRF31jHu1Tyln8Jf/cKAQtpRjnxt/tXdimibrsdiZAtILPzxK6oQdOwzPiqZpWlUWqEhAMxEaBYgNumPg5zWYPjs2JfbJtlaaMtrlPB6zRDEU/9v7AGKvIc33R55GUONmx/y3TphMbYR10XLJj0W9WC8oc+xzgsOZ/6/uh3Nq8RBLiTmL9t94kQ5U38+/V+22r3WOm1LYf49jIY/sc1fUrbwoNWTsNNFEhuCCtviX9SCJ08XP/n2V7lTHmdvl/I/ZNzvajVueR0CGTAOZnMA0TbvSPgEcgJ9cz6SBRUool9Ct5oYQzDLnf2zSgVtSPpdFuJIYkb2i+uRFlwtjx2zrGcrQ0ocIJZ6XeUMhX/Nyz/lfEoxnDOJ08ajcK0NXTJFAZgfgPkCMAWXKF0IzTdPKCdB/bzP/nApgCr23WPUj5EplXJkiAd2iWKhzi1zbzJm++YFIUedltZtcl+5cM/9HxM+x2aczKfrqnqLiTkAisMvdytb3DYy2YM9E5QMWZTLQjfXTtuR6+HUVadekbhezUhaXhbGQ+M/9TOy2bVF3ro7aUauODNfj/ythb6sv5fdVtzgMHgU1wbf0+ylAzInI8eDz6hRi94srwTiOWuP/q/uR7Hm1tF3KKbljPyz7Nx2nTI/5iHy8wxfBYok659+mJqMCZEoBhWLzlZHnBjd3AtLBeXJ4HK+t9AHguvYkfHg6WoyJxvg/C75z9zNlRmH9Gwf3G9jL9/Nv7asM8Sl9zL0I9lgPQQ83R+u+87woNWg8Rxrq+Fz7tuafT95nOibV+LvM2SXi7vJQ5dd2D6jnnxziA/yrGbxctc4556Dcsdc5Ac1xwvgIfQrF/nUPVpGNf8rnEXwFJ1FqeambBC8DDZ9DjMWqSmXS1eDbj9H1r+QEXJ4oFRb/Fy3rtik9Di3cEeqZf8XZM0b0UfYB4Abgb59nrcvWPaUn/2RVRXQPmy9IDw0DuJaGckeQqm24jjxmYxwf+7K+vQwfi8VeuJ2rUzYZerbo4pL01F1LIHovUiCAvBDmtwiWMy9ZF3wfTTSlck3aJqzxn3ABmHIxgfFXqQLwzZ1tuTmXl+EDwVsRqeEN+cxg13tV4/9oktvQIQO5qRQz7jDk8X5VHoNkHuJ1ZoE7/spoeKsxr5LOAakUVK70T5VHkTx26aA34D75KF4ieSniMX0BnVmVKk5+gJ55lfv8qypVCjOe1bhWeQrJ8PjHKlWqVKlSpUoVjfwHayNAk4W2lYEAAAAASUVORK5CYII=", Wy = "" + new URL("../assets/x11-sprite-monster.CQ0rjkuc.png", import.meta.url).href, zy = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJAAAAAwCAYAAAD+WvNWAAAE20lEQVR42u1c7ZKrIAwNTt9LeDL1ydQn4/4xTjY3+NEaSHbLTGcr1e054eQDpAJ827dpt77v8zAMeRiGvHVl7Me/+JKuxfNbtHme7353pnwOOP24RtP273x2di49puN4F9+LGzulFKQTY4wwjiP0fZ9jjBBjzOM47p+v6xo2Q+a+73/0UxHhMen/0bb/81gr8MkAEAjfHTPyQBwoIo4LsW/9QUtA+L3DMORlWbhNRUHEGGGaph/n0GvWdQ10HD6xfSh57bIsME3T/vkwDDnGCMuyQIxxHxwEhX0AAEgUz6ef4/GZwTQi0TiOovE3g8MwDLAsC6zrCn3f/zcQxOgAAHyAdntKgrsbdej19HvGcQR0XG7zcRz3MaHnvSvajwREjylgBIpCQkFQYdGIRY+PxIOD9rSA0JjU+PSYi17iciZ6DSfA6Ij4ERPFjFyobT8UDtyNpl0hvENKKSBwFAASWJZlFxIVCBobX1IaRKCcpIZ45nn+LxJw3Gh0jvmKaDaDn/Z9knolwXDHpoJHQUl25320H3HfrYPCUfri3suB88h0pV2IRI+nMOTEIww1PMd0lHKPvPwp/LQepSkUswOPPKX3d6L/Ozw6SfkkUoQrnlBSOY8667rCNE37e8n478wEztJwSilIKZdHHu69JVFJTvX0jAzTF7UHFQ+3+VHUKYmHjEFAwWCB/VENhJGHe4DkhVIdwQfrJLyrzWBoHUELYCyWpRRAa42zwp/UbaqpuFTPHY3HEX4+DmwG+vksrLSGgCGUguTGx4E5CPEShqwppNIMR5osUFGd1UIFLirrQBQzFQsvpGndWgP72UW5VCfxviOwFyJRFfGU1oKucrHAA/GmlC5j18TdPRGhjmogPiU21MKdVWorPLCsuCMeTdzhU08orZuUZgSGItBtLi1SmHXM4UkiV0KoVHi2FpBXHhYwv7RJ8vUIjEhIZPubLYjoKgeh0MVBMcFDwivYvG0Ke6ewJjcDSySCpShknYMFvF3NAcIIhOsOfPUTGm77uDtZELD/SbyPCSilFPjWCX6/hd+ZtzYQpa0sZ8sUrSKoBbxqWyeuTjFrr07/Nuyt8Xa1PYOT7PvedDqQagqK3VIN1wJv15JsjLF4Y9V6XWEB99WFUE28oSbBs/029O6w1TUhi7hb4u1aejElZEU8vw23Nt5qAiqtT1hv3nDXxqsqIFpMH214slZEe8PdEm+zCFTIyeY92gvukohcFdFSkcc3OwlL7GZqCY+4b2D2UQMhoZIns7BqTjyecEuY6funxVNFQJifjzZ5W0wFXnFTzDXwvloS9DQb84ab71XXSrWvlgStbSr7ALvZwl8bq7qAeF4WPDd4EIx17K3s3Gwl+uli7ou9Ddauhld4bEfYrS18XsCqNg5VaiC6pcCL9/LfXVnG3xJrp+0VdBeip20bnvGznaDZpYCk2YDH2ZYn/C3wdjVIeRSPNDBeNtLXxKsiIJqP6eNdvDXEbp0D2rsF3k7bC7w26RcmViNQ6Rcx2jMwtVlYSimwp4q6TF/eZo8t8KqmMDJzcScebxzmecbHL1d9iohqET1Nk9vCmXFwlXJrYlZdSHzyR/wtBoSuBXngQZ8dtKWzrPW4vSoC+rb24gfy1H13KcxzI14M2l6sVb+5H4Avhy+Hv+0FXx6n7R/TxFVLNfJEQgAAAABJRU5ErkJggg==", Hy = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAASAAAAAwCAYAAACxIqevAAAIBklEQVR42u1dWXbsKgzEd33Zx10GyTKyj7c/7kfifhhrBAnobukcn87goexGRUkInFJYWFhYWFhYWFhYWJiJlZRKSanEkwgLexKHFe+bUzm3+vfAPw9//dn+LLUjmn2Ye8NGGubx1df+Sk7lPPY8d/v76DVQx8w/56wxeD43y2uUlMox0ednPKOwlY5dUimlv9ccPV7TO156/VRtgl6zJoBLj8uEOL2K4oIv0dfT4P/OH1MUTo+SsTpf2BuSUC/xeJBPt7MLyaIlsBGiofBo9tHi5/4GkZ8H+fTgDwtDcwmi3qzY9o4m+IUkVPIvcTaKCFVahvg59SJx/IcyrBQRid8wiT1LfYV6evG8ySgJzVI9avwCEjr3o8jHijyp43ucGToGusa5X0tWns/f0tr7DAJ6M8IiHbjYhyweSojdJ+8VMtROZ600RsKxnZRSENGbhGJonqHsM9xLqjhEBZVC39/OivWmCgjls0vopMUfNqORTUzc1oli6TXPHEnbSFaQTzd+IBSzUG7aY0fwW4Zp4fRhtwY5m+TE+Z1TIZQqJyR03np/aOvFL8lPtaNZZvgzvPV0Mhr8EgLBckKP+y2pnEnq7/xRtKOF2/lPhGA2pOBJQK1SuVXLFpkjtQ5M1c7cHBdzsqIb5SE3IX5pY4bw30aWCl+xiw2H7xIacfkgMHR9R8d/NpaWOATmiNOGqvM9LMFwQ0TGqobB8Ex0nZqESl/tTPszVNSoLU1owyfu3rT1R+RzSfrRLquk9Cj+MEuFk2W9/40EZuaFIBIqBDml/z/b43vCk9GGitW3oESa4BqZ27mM7oEtQBSGWL25HFUie5Gy2ZqMsPzBDhW3ovAKIRcoBFt5bxwRPX5u8yAJDuUsGhVGFD2KU/sMrPBjUz56jC1cNCbLFcSwFRlx5PNMRIQpHOoep4+QIUnjG0kieSTvBkTN8r5gYJ7dlBCXmOOF4afajYWNVl6Lw6vy5OEV1JAwlbDN/CMBibSJTY6IZmLnlBCoioQVxFzuaTSHJcmhYfVAZJFiwkeu2NCQycO0BN5LkJb4tSHYSrXifm1WIeS9wrHbyBBDQFxINjUHlK6kghbtlXs4Rqo9QcJ6tNFxlcyaMI4kuQTnmTQq6Ny/ViJQoppSKuf/6s/e0bOVs9bb+3iavM+uOSGUSPKdVERqaeH8Ku75SsJiqv7H8juT1jFRf2dJtxphu5C143fUzt/qIo8CEN4k/M8dgj0hAXHhI7sBimJ1zgpqrC3mS16IqCmyTlBrcg8WyWCwhsrgfi7kIMQPqQdONZ2bNf5ZhhZZeuDXJGh3HBXrJqHiN5zNKoKC/50Lf6XFjEvwG4QZVslZiii0+FtVo/0/2F6T30JyI/gt8mGuCmiVYnBRc3mN8rn0KlzolZERs4zX2HgT/e2ZaxOqaSxP1XufKCEl//COUlkRhj0ZAVGJ2ZFtShI6X5PkoMzVhpNONUHUwutStSNdXsRL1VELx0uGysmixJJKN4mmOQvLafFr7bB0atEFjzkLeku+lOMrHSfu4/j5+fxUPcTjd0H03+Nd1c8ngwW4p8sOn81new+Di7pDjnEuhA7hh87fLjSPfXf1c7HCD91Djb9uv6dz/v3679A6NXVMfQ/g8/nFxy0w77UIPYd/qaLgRmG2UUBM4eFtS8xIkrMaassDWCVKfR/Zr6qby/tAy6pqVAwafjmrUO7c0tfraEMnMARLa3J3Zuf3wC8NvXZLQEsxk0PYE+aHUQR0wZIAAsowCVEVvqMNFzs3hl+LAyxUnISfIqfv/EF+948h+5TcVlH0yHN5YvUjorz3nDCyijvLcz4ezoydi8VHzAeDCMgVN5B4pvBrek2uhKCnV8aKEVlsBR89kswJkxCHp+NHjdFOpKko5JuFDXQ8hgRb5YPNx+J6dE3PKjmXFL8k3OTISRUiMktc3Gajj6otRiV5Lba/mrRiaQ+kd4OmZ1Bx/oovGs3rYAuMZfjeoHyQVz5Fi1+lgpT3JVFAOzjxqhKPFcrpz7sSEDaK0pKSVo6b48RGd+rRttz0Lp/N/5U90HGkw2o074b/83c7KkLJd/IEz5V+RqBuRJTgZ+NWxY0UA0Lzx3qfP7Qved40fzoQ10ZC7UgbUubXAN5hNrF0EmkbdpFLlU6siIaeqQh/ZvAn2eTWXgXErfQoydFA+7UTXaFjdkv6osWYQTavn6eCnBZyTIiAsIYyS+5TKzGy+DO91rMFAY3mMTTXl76kcFenluIPe5GkmKR+iiIbbkH2GQoIWrcZ3AfBT63DTFVMQ2s5e6kAyXeibYce+Gf6RhDTiygfqiGPvo7Zew4Y9yYMboIlN19MSkCjyq13lULJcSteMb0qjxT2RgQkfqle8ZldfXkVT9G/Dueh/hSz3C+jggPv0moX9Jc6OYSfIyYP/N3fWxBRmAUxaF8ouEL9iELP1B/CWKmHZ8QfqYywtyE7LnwZ6Y3FdUIOC9tLr00t1TGCf0V9UiiisCAggjyoXNFuzjeCfwfy8bY/4XZhXnL8LPY8P61kOrTEhGUIwBUaShQbRRwa/D3LaayaxhFzysKGYnSvBmShgERvXbVWcAmvMWrDL2iW+yj+Wepn5G0dEboFkbwkfpXjepYRpOb980n2eh/p8L12lcWwsLBO9TJKPtjL+zzxX4bUhTkZbOi+HV5f0aFo8Ie6CQuVJiAIa8eoc0AQaVgrq1mOPYM0gpjCwhY61G4OuDshxChYWJiheSwCHxYWFhbmYP8A30eM9u9EhssAAAAASUVORK5CYII=", jy = {
    "x11-sprite-plane.png": Dy,
    "x11-sprite-chopper.png": By,
    "x11-sprite-train.png": $y,
    "x11-sprite-ship.png": Uy,
    "x11-sprite-monster.png": Wy,
    "x11-sprite-tornado.png": zy,
    "x11-sprite-explode.png": Hy
  }, oh = [
    Nv,
    Vv,
    ey,
    cy,
    yy,
    Ay,
    Ny
  ];
  function Vy(n) {
    const e = n.sheet ? jy[n.sheet] ?? n.sheet : "";
    return {
      ...n,
      sheetUrl: e
    };
  }
  const qy = oh.map(Vy), Yy = Object.fromEntries(oh.filter((n) => n.engineType != null).map((n) => [
    n.engineType,
    n.id
  ]));
  function ah(n, e) {
    return n !== "classic" ? null : qy.find((t) => t.id === e) ?? null;
  }
  function Gy(n, e) {
    const t = Yy[e];
    return t ? ah(n, t) : null;
  }
  function Xy() {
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
  function Ky(n) {
    return n.zoom * n.tileWidth;
  }
  function Jy(n) {
    return n.zoom * n.tileHeight;
  }
  function Qy(n, e) {
    return n.frames.find((t) => t.index === e) ?? n.frames[0];
  }
  function $a(n, e) {
    const t = Qy(n, e);
    return {
      ...n.defaultMeasurements,
      ...t == null ? void 0 : t.measurements
    };
  }
  function Ko(n, e) {
    return e === _c ? Xy() : ah(n, e);
  }
  function Zy(n, e) {
    var _a2, _b2;
    const t = Ko(e.packId, e.manifestId);
    if (!t) return null;
    const r = Ky(n), s = Jy(n), o = e.xHot ?? ((_a2 = $a(t, e.frame).hotspot) == null ? void 0 : _a2.x) ?? 0, l = e.yHot ?? ((_b2 = $a(t, e.frame).hotspot) == null ? void 0 : _b2.y) ?? 0, u = e.scale ?? 1, h = t.frameWidth * r * u, f = t.frameHeight * s * u, [g, v] = n.worldPixelToScreen([
      e.worldX,
      e.worldY
    ]), y = {
      x: g - o * r * u,
      y: v - l * s * u,
      w: h,
      h: f
    }, x = $a(t, e.frame), T = Object.entries(x).map(([m, k]) => ({
      id: m,
      x: y.x + k.x * r * u,
      y: y.y + k.y * s * u
    }));
    return {
      bounds: y,
      attachments: T
    };
  }
  function eb(n, e) {
    const t = /^#([0-9a-f]{6})$/i.exec(n ?? "#ffffff"), r = t ? parseInt(t[1], 16) : 16777215;
    return [
      (r >> 16 & 255) / 255,
      (r >> 8 & 255) / 255,
      (r & 255) / 255,
      e
    ];
  }
  function tb(n, e) {
    var _a2, _b2;
    const t = e.devicePixelsPerTile() / e.tileWidth, r = [];
    for (const s of n) {
      const o = Ko(s.packId, s.manifestId);
      if (!o) continue;
      const l = o.frames.find((C) => C.index === s.frame) ?? o.frames[0], u = {
        ...o.defaultMeasurements,
        ...l == null ? void 0 : l.measurements
      }, h = s.xHot ?? ((_a2 = u.hotspot) == null ? void 0 : _a2.x) ?? 0, f = s.yHot ?? ((_b2 = u.hotspot) == null ? void 0 : _b2.y) ?? 0, g = t * (s.scale ?? 1), [v, y] = e.worldPixelToDevice(s.worldX, s.worldY), x = v - h * g, T = y - f * g, m = o.frameWidth * g, k = o.frameHeight * g;
      if (s.manifestId === _c) {
        r.push({
          x: Math.round(x + m / 4),
          y: Math.round(T + k / 4),
          w: Math.round(m / 2),
          h: Math.round(k / 2),
          color: eb(s.tint, s.opacity ?? 0.7)
        });
        continue;
      }
      !o.sheetUrl || !l || r.push({
        sheetUrl: o.sheetUrl,
        x: Math.round(x),
        y: Math.round(T),
        w: Math.round(m),
        h: Math.round(k),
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
  const nb = (n) => n.flag === true || n.type === "boolean";
  function rb(n, e = []) {
    const t = (r) => {
      const s = r.oneOf ? r.oneOf.join("|") : r.name.toUpperCase(), o = nb(r) ? r.type === "boolean" ? `--${r.name}` : `--${r.name} ${s}` : s;
      return r.optional ? `[${o}]` : o;
    };
    return [
      n,
      ...e.map(t)
    ].join(" ");
  }
  function sb(n) {
    const e = n.startsWith("$") ? /^\$[0-9a-f]+$/i.test(n) ? parseInt(n.slice(1), 16) : NaN : n.trim() === "" ? NaN : Number(n);
    if (!Number.isFinite(e)) throw new Error(`${n} is not a number`);
    return e;
  }
  function ib(n, e, t = {}) {
    const r = {};
    for (const s of Object.keys(t)) if (!e.some((o) => o.name === s)) throw new Error(`${n} has no ${s}`);
    for (const s of e) {
      const o = t[s.name];
      if (o == null) {
        if (!s.optional) throw new Error(`${s.name} is missing: ${rb(n, e)}`);
        continue;
      }
      if (s.type === "boolean") {
        if (typeof o != "boolean") throw new Error(`${s.name} is true or false`);
        r[s.name] = o;
      } else if (s.type === "number" || s.type === "integer") {
        const l = typeof o == "number" ? o : sb(String(o));
        if (s.type === "integer" && !Number.isInteger(l)) throw new Error(`${s.name} is a whole number`);
        r[s.name] = l;
      } else r[s.name] = String(o);
      if (s.oneOf && !s.oneOf.includes(String(o))) throw new Error(`${s.name} is one of ${s.oneOf.join(", ")}`);
    }
    return r;
  }
  function Ua(n, e) {
    return `commands.${n}.${e}`;
  }
  class ob {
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
      const t = ab(e);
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
      let s = t.args;
      if (r.args) try {
        s = ib(e, r.args, t.args ?? {});
      } catch (g) {
        return {
          handled: false,
          message: g.message
        };
      }
      const o = {
        ...t,
        ...s ? {
          args: s
        } : {},
        commandId: e,
        now: t.now ?? Date.now()
      };
      if (!this.isEnabled(e, o)) return {
        handled: false,
        message: `Command disabled: ${e}`
      };
      if (t.source === "llm" && this.requiresApproval(r, o)) {
        const g = await this.propose(e, o);
        return {
          handled: true,
          message: `Command proposal queued for approval: ${g.id}`,
          data: g
        };
      }
      const l = await r.run(o), u = this.normalizeResult(l), h = u.undo ?? ((_a2 = r.undo) == null ? void 0 : _a2.call(r, o));
      h && this.undoStack.push(h);
      const f = {
        command: r,
        context: o,
        result: u
      };
      return this.emit(f), u;
    }
    async dispatchShortcut(e, t = {}) {
      const r = this.shortcuts.get(Il(e));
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
      const s = {
        ...t,
        commandId: e,
        source: t.source ?? "llm",
        now: t.now ?? Date.now()
      };
      if (s.source === "llm" && ((_a2 = r.policy) == null ? void 0 : _a2.allowLLM) === false) throw new Error(`Command does not allow LLM proposals: ${e}`);
      const o = await this.preview(e, s), l = {
        id: lb(e),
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
      const s = await this.dispatch(r.commandId, {
        ...r.context,
        ...t,
        source: t.source ?? "button",
        approvedProposalId: r.id
      });
      return r.status = s.handled === false ? "approved" : "executed", r.result = s, s;
    }
    subscribe(e) {
      return this.listeners.add(e), () => this.listeners.delete(e);
    }
    registerShortcuts(e) {
      const t = Array.isArray(e.shortcut) ? e.shortcut : e.shortcut ? [
        e.shortcut
      ] : [];
      for (const r of t) this.shortcuts.set(Il(r), e.id);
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
  function Il(n) {
    return n === " " ? "space" : n === "+" ? "plus" : n.split("+").map((e) => e.trim()).filter(Boolean).map((e) => {
      const t = e.toLowerCase();
      return t === "cmd" || t === "command" ? "meta" : t === "ctrl" ? "control" : t === "esc" ? "escape" : t === "space" ? "space" : t === "plus" ? "plus" : e.length === 1 ? e : t;
    }).sort((e, t) => Nu(e) - Nu(t) || e.localeCompare(t)).join("+");
  }
  function ab(n) {
    return {
      ...n,
      labelKey: n.labelKey ?? Ua(n.id, "label"),
      descriptionKey: n.descriptionKey ?? (n.description ? Ua(n.id, "description") : void 0),
      groupKey: n.groupKey ?? (n.group ? Ua(n.id, "group") : void 0)
    };
  }
  function Fu(n) {
    const e = [];
    return n.altKey && e.push("alt"), n.ctrlKey && e.push("control"), n.metaKey && e.push("meta"), n.shiftKey && e.push("shift"), n.key === " " ? e.push("space") : n.key === "+" ? e.push("plus") : e.push(n.key.length === 1 ? n.key : n.key.toLowerCase()), Il(e.join("+"));
  }
  function Nu(n) {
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
  function lb(n) {
    const e = Math.random().toString(36).slice(2, 8);
    return `${n}:${Date.now().toString(36)}:${e}`;
  }
  function cb(n, e, t = {}) {
    return {
      stream: n,
      timebase: e,
      devices: t,
      events: []
    };
  }
  const ub = /* @__PURE__ */ new Map();
  function Jo(n) {
    return ub.set(n.name, n), n;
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
  const lh = "command";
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
  function db(n, e) {
    return n.subscribe(({ command: t, context: r, result: s }) => {
      r.source === "replay" || (s == null ? void 0 : s.handled) === false || e(lh, "do", t.id, JSON.stringify(r.args ?? {}), String(r.source ?? ""), String(r.actor ?? ""));
    });
  }
  class hb {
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
      return (_a2 = this.stop) == null ? void 0 : _a2.call(this), this.stop = db(e, (t, r, ...s) => {
        this.events.push([
          this.now(),
          t,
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
      const t = cb(e, this.timebase, {
        [lh]: {
          dialect: "command"
        }
      });
      return t.events = [
        ...this.events
      ], t;
    }
  }
  const tn = new ob();
  let ch = () => 0;
  function fb(n) {
    ch = n;
  }
  const pb = new hb(() => ch(), 1).attach(tn), Ai = [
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
  ], uh = Object.fromEntries(Ai.map((n) => [
    n.id,
    n
  ])), dh = 1023, mb = 816, gb = 0, vb = 2, yb = 20, bb = 48, Du = 4096, Bu = 8192, wb = 42;
  function _b(n, e, t) {
    const r = Math.floor(e.length / t), s = (v) => v === gb || (v & (Du | Bu)) === (Du | Bu), o = (v, y) => {
      if (v < 0 || y < 0 || v >= r || y >= t) return false;
      const x = e[v * t + y] & dh;
      return x >= vb && x <= yb;
    }, l = [], u = [];
    for (let v = 0; v < r; v++) for (let y = 0; y < t; y++) s(e[v * t + y]) && (u.push([
      v,
      y
    ]), (o(v - 1, y) || o(v + 1, y) || o(v, y - 1) || o(v, y + 1)) && l.push([
      v,
      y
    ]));
    const h = l.length ? l : u;
    if (!h.length) return {
      ok: false,
      why: "There is nowhere here that can flood"
    };
    const [f, g] = h[Math.floor(Math.random() * h.length)];
    return n.setTile(f, g, bb), n.floodCount = 30, n.sendMessage(wb, f, g, true, true), {
      ok: true
    };
  }
  const kb = 5, Sb = 6, $u = (n, e) => {
    try {
      return (n.getActiveSprites() ?? []).some((t) => t.type === e && t.frame !== 0);
    } catch {
      return false;
    }
  }, Uu = (n) => {
    if (!n) return 0;
    let e = 0;
    for (let t = 0; t < n.length; t++) e = e * 31 + n[t] | 0;
    return e;
  };
  function Wu(n, e, t, r) {
    if (!n) return t(), {
      ok: true
    };
    const s = Uu(n);
    for (let o = 0; o < e; o++) if (t(), Uu(n) !== s) return {
      ok: true
    };
    return {
      ok: false,
      why: r
    };
  }
  const Zi = {
    ok: true
  }, Ol = [
    {
      id: "monster",
      label: "Monster",
      make: (n) => $u(n, kb) ? {
        ok: false,
        busy: true,
        why: "The monster is still about"
      } : (n.makeMonster(), Zi)
    },
    {
      id: "fire",
      label: "Fire",
      make: (n, e) => Wu(e, 40, () => n.makeFire(), "Nothing here will burn")
    },
    {
      id: "flood",
      label: "Flood",
      make: (n, e, t) => {
        const r = Wu(e, 20, () => n.makeFlood(), "");
        return r.ok || !e ? r : _b(n, e, t);
      }
    },
    {
      id: "meltdown",
      label: "Meltdown",
      make: (n, e) => e && !e.some((t) => (t & dh) === mb) ? {
        ok: false,
        why: "There is no nuclear power plant to melt down"
      } : (n.makeMeltdown(), Zi)
    },
    {
      id: "tornado",
      label: "Tornado",
      make: (n) => $u(n, Sb) ? {
        ok: false,
        busy: true,
        why: "The tornado is still about"
      } : (n.makeTornado(), Zi)
    },
    {
      id: "earthquake",
      label: "Earthquake",
      make: (n) => (n.makeEarthquake(), Zi)
    }
  ], Do = [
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
  function Br(n, e = false) {
    if (typeof n.syncViewportScreenScale == "function") {
      n.syncViewportScreenScale(e);
      return;
    }
    const t = n.canvas;
    if (!t) return;
    const r = t.getBoundingClientRect(), s = r.width > 0 ? r.width : t.clientWidth, o = r.height > 0 ? r.height : t.clientHeight;
    if (s <= 0 || o <= 0) return;
    const l = t.width / s;
    if (typeof n.setScreenSize == "function" && n.setScreenSize.length >= 3) {
      n.setScreenSize(s, o, l, e);
      return;
    }
    const u = n.viewport.zoom;
    if (u <= 0 || l <= 0) return;
    const h = n.atlasTileWidth * 4 * n.zoom / l;
    n.viewport.setScreenSize(s, o), n.viewport.configure({
      tileWidth: 1,
      tileHeight: 1,
      screenZoomFactor: h / u
    });
  }
  function xs(n) {
    if (typeof n.cssPixelsPerTile == "function") return n.cssPixelsPerTile();
    const e = n.canvas;
    if (!e) return 0;
    const t = e.getBoundingClientRect(), r = t.width > 0 ? t.width : e.clientWidth;
    return r <= 0 ? 0 : n.atlasTileWidth * 4 * n.zoom / (e.width / r);
  }
  function xb(n, e, t) {
    if (typeof n.panToKeepWorldAtScreen == "function") {
      n.panToKeepWorldAtScreen(e, t);
      return;
    }
    n.viewport.panToKeepWorldAtScreen(e, t);
  }
  const Bo = 3, Tb = 9, hh = 2e3, fh = (n) => n >= hh ? Math.min(10, n / 600) : Math.max(0.4, Math.min(1.5, n / 600)), ph = 10, Eb = 4, Ab = 2;
  let mh = ph;
  function Mb(n) {
    mh = Math.max(3, Math.min(30, n));
  }
  const gh = (n) => n >= hh ? mh : Bo, zu = (n) => {
    const e = Math.max(0, Math.min(1, n));
    return e * e * e * (e * (e * 6 - 15) + 10);
  };
  function ai(n, e = Bo) {
    if (n < 0 || n >= e) return 0;
    if (e <= Bo) return Math.sin(Math.PI * n / e);
    const t = Math.min(Eb, e * 0.4), r = Math.min(Ab, e * 0.25);
    return Math.min(zu(n / t) ** 2, zu((e - n) / r));
  }
  function vh(n, e, t = 0, r = Bo) {
    if (n < 0 || n >= r) return null;
    const s = Tb * e * ai(n, r), o = 1 + 0.25 * Math.sin(t * 2.399), l = t * 1.618, u = 0.6 * Math.sin(2 * Math.PI * 13 * o * n + l) + 0.4 * Math.sin(2 * Math.PI * 21 * n + 1.3 + 2 * l), h = 0.6 * Math.sin(2 * Math.PI * 11 * o * n + 0.7 + 3 * l) + 0.4 * Math.sin(2 * Math.PI * 17 * n + 2.1 + l);
    return [
      s * u,
      s * h
    ];
  }
  function kc(n, e, t = performance.now(), r = 0) {
    const s = fh(e), o = gh(e);
    let l = 0;
    const u = () => {
      const h = vh((performance.now() - t) / 1e3, s, r, o);
      if (!h) {
        n.style.transform = "", l = 0;
        return;
      }
      n.style.transform = `translate(${h[0].toFixed(2)}px, ${h[1].toFixed(2)}px)`, l = requestAnimationFrame(u);
    };
    return l = requestAnimationFrame(u), () => {
      cancelAnimationFrame(l), n.style.transform = "";
    };
  }
  function Pb(n, e, t) {
    const r = [
      ...n.querySelectorAll("[data-shake]")
    ].map((s, o) => kc(s, e, t, o + 1));
    return () => r.forEach((s) => s());
  }
  const yh = [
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
  ], Li = [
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
  ], As = 128, mi = 960, bh = 10, St = {
    melting: false,
    rule: "melt",
    flow: -7,
    edges: "wrap",
    steps: 1,
    offset: 0,
    quakeEnergy: 10,
    quakeSeconds: ph,
    quaking: false
  }, Fl = /* @__PURE__ */ new Set();
  function Cb(n) {
    return Fl.add(n), n({
      ...St
    }), () => void Fl.delete(n);
  }
  const Nn = () => Fl.forEach((n) => n({
    ...St
  }));
  function Rb(n, e) {
    var _a2;
    const t = n == null ? void 0 : n.micropolis;
    t && (St.melting = t.heatSteps > 0, St.rule = t.heatRule === 1 ? "eco" : "melt", St.flow = t.heatFlow, St.edges = ((_a2 = Li.find((r) => r.wrap === t.heatWrap)) == null ? void 0 : _a2.id) ?? "wrap", t.heatSteps > 0 && (St.steps = t.heatSteps), Nn());
  }
  const Qo = (n, e, t) => Math.max(e, Math.min(t, Math.round(n)));
  function Lb(n, e) {
    St.flow = Qo(e, -As, As), n.micropolis.heatFlow = St.flow, Nn();
  }
  function Ib(n, e) {
    St.edges = e, n.micropolis.heatWrap = Li.find((t) => t.id === e).wrap, Nn();
  }
  function Ob(n, e) {
    St.steps = Qo(e, 1, bh), St.melting && (n.micropolis.heatSteps = St.steps), Nn();
  }
  function Fb(n, e, t) {
    St.offset = (Math.round(t) % mi + mi) % mi, St.melting && e && wh(n, e, St.offset), Nn();
  }
  function wh(n, e, t) {
    e.tileRotate && n.rotateMapTiles(e.tileRotate), e.tileRotate = t, gi = t ? e : null, t && n.rotateMapTiles(-t), n.render();
  }
  let gi = null;
  function Nb(n) {
    gi && (gi.tileRotate = 0), gi = null;
    const e = n == null ? void 0 : n.micropolis;
    e && (e.heatSteps = 0), St.melting && (St.melting = false, Nn());
  }
  function Db(n, e, t) {
    const r = n.micropolis;
    St.rule = e, !St.melting && t && wh(n, t, St.offset), r.heatRule = e === "eco" ? 1 : 0, r.heatFlow = St.flow, r.heatWrap = Li.find((s) => s.id === St.edges).wrap, r.heatSteps = St.steps, St.melting = true, n.render(), Nn();
  }
  function Bb(n, e) {
    const t = n.micropolis;
    (e == null ? void 0 : e.tileRotate) && (n.rotateMapTiles(e.tileRotate), e.tileRotate = 0), gi = null, t.heatSteps = 0, St.melting = false, n.render(), Nn();
  }
  const $b = [
    1e4,
    1e5,
    1e6
  ], Ub = 2e9;
  function _h(n, e) {
    const t = n.micropolis, r = Math.max(0, Math.min(Ub, Number(t.totalFunds) + Math.round(e)));
    return t.setFunds(r), n.render(), r;
  }
  const Wb = 1e4;
  function zb(n, e = Math.random) {
    const t = _h(n, Wb), r = e() < 0.25;
    return r && n.micropolis.makeEarthquake(), {
      funds: t,
      quake: r
    };
  }
  const vi = /* @__PURE__ */ new Set(), Nl = /* @__PURE__ */ new Set();
  function Hb(n) {
    return Nl.add(n), () => void Nl.delete(n);
  }
  function jb(n) {
    return vi.add(n), () => void vi.delete(n);
  }
  function Vb(n) {
    St.quakeEnergy = Qo(n, 1, 10), Nn();
  }
  function qb(n) {
    St.quakeSeconds = Qo(n, 3, 30), Nn();
  }
  let es = null;
  function Yb() {
    es == null ? void 0 : es();
  }
  const Gb = (n) => 2e3 + 400 * n, Hu = 1023, ju = 20, Xb = 44, Kb = 56, Jb = 2048, Qb = 4096;
  function Zb(n, e = Math.random, t = setInterval, r = clearInterval, s = () => Date.now()) {
    const o = n.micropolis, l = n.mapData, u = St.quakeSeconds, h = 0.3 + 0.7 * (St.quakeEnergy - 1) / 9;
    if (Mb(u), St.quaking = true, Nn(), o.makeEarthquake(), vi.forEach((S) => S(Gb(St.quakeEnergy))), !l) {
      const S = setTimeout(() => {
        es = null, St.quaking = false, Nn();
      }, u * 1e3);
      return es = () => {
        clearTimeout(S), es = null, St.quaking = false, vi.forEach((O) => O(0)), Nn();
      }, 0;
    }
    const f = [];
    for (let S = 0; S < l.length; S++) (l[S] & Hu) > ju && f.push(S);
    for (let S = f.length - 1; S > 0; S--) {
      const O = Math.floor(e() * (S + 1));
      [f[S], f[O]] = [
        f[O],
        f[S]
      ];
    }
    const g = 0.05, v = Array.from({
      length: Math.ceil(u / g)
    }, (S, O) => ai(O * g, u)).reduce((S, O) => S + O, 0), y = (S) => {
      let O = 0;
      for (let M = 0; M * g < Math.min(S, u); M++) O += ai(M * g, u);
      return h * (S >= u ? 1 : O / v);
    }, x = s();
    let T = 0, m = -1, k;
    return es = () => {
      r(k), es = null, St.quaking = false, vi.forEach((S) => S(0)), Nn();
    }, k = t(() => {
      const S = (s() - x) / 1e3;
      if (S - m >= 0.8 && S < u) {
        m = S;
        const M = ai(S, u);
        Nl.forEach((F) => F(M));
      }
      const O = Math.floor(f.length * y(S));
      for (; T < O; T++) {
        const M = f[T];
        if ((l[M] & Hu) <= ju) continue;
        const F = e() < 0.15 + 0.3 * ai(S, u);
        l[M] = F ? Kb + Math.floor(e() * 8) | Jb : Xb + Math.floor(e() * 4) | Qb;
      }
      n.syncMapViews(), n.render(), S >= u && (r(k), es = null, St.quaking = false, Nn());
    }, 100), Math.floor(f.length * h);
  }
  let Wa = false;
  function ew() {
    if (!Wa) {
      if (tn.get("sim.toggle-pause")) {
        Wa = true;
        return;
      }
      tn.registerAll(tw()), Wa = true;
    }
  }
  function tw() {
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
            oneOf: vc.filter((n) => !n.disabled).map((n) => n.id)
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
        enabled: bn,
        run: (n) => {
          const e = n.simulator.micropolis, t = n.simulator.micropolisengine, r = n.args, s = e.getTile(r.x, r.y) & 1023, o = t.WORLD_W, l = t.WORLD_H, u = av(r.tool, r.x, r.y, (v, y) => v < 0 || y < 0 || v >= o || y >= l ? null : e.getTile(v, y) & 1023), h = e.doTool(iv(t, r.tool), r.x, r.y);
          n.simulator.render();
          const f = uv(t, h, r.tool, s, u);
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
        enabled: za,
        preview: ({ simulator: n }) => ({
          label: (n == null ? void 0 : n.paused) ? "Resume simulation" : "Pause simulation"
        }),
        run: ({ simulator: n }) => {
          n && n.setPaused(!n.paused);
        }
      },
      ...hr.map((n) => ({
        id: `sim.speed.${n.id}`,
        label: n.label,
        description: `Run the city at ${n.label}: about ${Math.round($d(n))} steps a second`,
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
        enabled: za,
        run: ({ simulator: e }) => {
          e && (e.setSpeed(n), e.setPaused(false));
        }
      })),
      ...Ol.map((n) => ({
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
        enabled: bn,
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
            oneOf: Ai.map((n) => n.id)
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
        enabled: bn,
        run: (n) => {
          var _a2;
          const e = (_a2 = n.simulator) == null ? void 0 : _a2.micropolis, t = n.args, r = uh[t.option];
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
            oneOf: Do.map((n) => n.label.toLowerCase())
          }
        ],
        policy: {
          risk: "reversible",
          allowLLM: true
        },
        enabled: bn,
        run: (n) => {
          var _a2;
          const e = (_a2 = n.simulator) == null ? void 0 : _a2.micropolis, t = n.args, r = Do.find((s) => s.label.toLowerCase() === t.level);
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
        enabled: bn,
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
          "pie-menu"
        ],
        policy: {
          risk: "safe",
          allowLLM: true
        },
        enabled: gr,
        run: ({ simulator: n }) => {
          n && n.setTileSet((n.tileSet + 1) % dr.length);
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
        enabled: gr,
        run: ({ simulator: n }) => {
          n && n.setTileSet((n.tileSet + dr.length - 1) % dr.length);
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
            oneOf: dr.map((n) => n.id)
          }
        ],
        policy: {
          risk: "safe",
          allowLLM: true
        },
        enabled: za,
        run: (n) => {
          const e = dr.findIndex((t) => t.id === n.args.set);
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
          "pie-menu"
        ],
        policy: {
          risk: "safe",
          allowLLM: true
        },
        enabled: gr,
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
          "pie-menu"
        ],
        policy: {
          risk: "safe",
          allowLLM: true
        },
        enabled: gr,
        run: ({ simulator: n, tileRenderer: e, tileLayersLength: t }) => {
          !n || !e || !t || (e.tileLayer = (e.tileLayer + t - 1) % t, n.render());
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
            oneOf: yh.map((n) => n.id)
          }
        ],
        policy: {
          risk: "destructive",
          allowLLM: true,
          requiresApproval: true
        },
        enabled: bn,
        run: (n) => Db(n.simulator, n.args.rule, n.tileRenderer)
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
        enabled: bn,
        run: (n) => Bb(n.simulator, n.tileRenderer)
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
        enabled: bn,
        run: (n) => Fb(n.simulator, n.tileRenderer, n.args.offset)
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
        enabled: bn,
        run: (n) => ({
          handled: true,
          message: `Funds: $${_h(n.simulator, n.args.amount).toLocaleString()}`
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
        enabled: bn,
        run: (n) => {
          const e = zb(n.simulator);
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
        enabled: bn,
        run: ({ simulator: n }) => {
          var _a2;
          const e = n.micropolis, t = ((_a2 = n.micropolisengine) == null ? void 0 : _a2.WORLD_H) ?? 100, r = Ol.map((s) => [
            s.label,
            s.make(e, n.mapData, t)
          ]).filter(([, s]) => !s.ok).map(([s, o]) => `${s}: ${o.why || "not now"}`);
          return n.render(), {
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
        enabled: bn,
        run: (n) => ({
          handled: true,
          message: `${Zb(n.simulator).toLocaleString()} tiles going`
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
        enabled: bn,
        run: () => (Yb(), {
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
        enabled: bn,
        run: (n) => Vb(n.args.energy)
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
        enabled: bn,
        run: (n) => qb(n.args.seconds)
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
        enabled: bn,
        run: (n) => Lb(n.simulator, n.args.flow)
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
            oneOf: Li.map((n) => n.id)
          }
        ],
        policy: {
          risk: "reversible",
          allowLLM: true
        },
        enabled: bn,
        run: (n) => Ib(n.simulator, n.args.edges)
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
        enabled: bn,
        run: (n) => Ob(n.simulator, n.args.steps)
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
        enabled: gr,
        run: (n) => eo(n, -1, 0)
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
        enabled: gr,
        run: (n) => eo(n, 1, 0)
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
        enabled: gr,
        run: (n) => eo(n, 0, -1)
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
        enabled: gr,
        run: (n) => eo(n, 0, 1)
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
        enabled: gr,
        run: (n) => qu(n, Vu(n, 1.025))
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
        enabled: gr,
        run: (n) => qu(n, Vu(n, 0.975))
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
        enabled: bn,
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
        enabled: bn,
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
  function za(n) {
    return !!n.simulator;
  }
  function bn(n) {
    var _a2;
    return !!((_a2 = n.simulator) == null ? void 0 : _a2.micropolis);
  }
  function gr(n) {
    return !!n.simulator && !!n.tileRenderer;
  }
  function eo(n, e, t) {
    var _a2;
    const { simulator: r, tileRenderer: s } = n;
    if (!r || !s) return;
    Br(s, false);
    const o = xs(s);
    if (o <= 0) return;
    const l = 48 * Number(((_a2 = n.args) == null ? void 0 : _a2.scale) ?? 1);
    s.panBy(e * l / o, t * l / o), r.render();
  }
  function Vu(n, e) {
    var _a2;
    const t = Number((_a2 = n.args) == null ? void 0 : _a2.factor);
    return Number.isFinite(t) && t > 0.5 && t < 2 ? t : e;
  }
  function qu(n, e) {
    const { simulator: t, tileRenderer: r } = n;
    !t || !r || (r.zoomBy(e), t.render());
  }
  let to = K("road"), _s = K(null), Ha = K(null), ja = K(0), ei = K(0);
  const Vt = {
    get activeToolId() {
      return i(to);
    },
    get toolRevision() {
      return i(ja);
    },
    setActiveTool(n) {
      var _a2;
      ((_a2 = Ri[n]) == null ? void 0 : _a2.disabled) || i(to) !== n && (i(to) === "query" && oe.clearZoneStatus(), R(to, n, true), R(Ha, null), R(ja, i(ja) + 1), wv(n));
    },
    get hoverTile() {
      return i(_s);
    },
    get hoverRevision() {
      return i(ei);
    },
    setHoverTile(n) {
      var _a2, _b2;
      if (n === null) {
        i(_s) !== null && (R(_s, null), R(ei, i(ei) + 1));
        return;
      }
      const e = Math.floor(n[0]), t = Math.floor(n[1]);
      ((_a2 = i(_s)) == null ? void 0 : _a2[0]) === e && ((_b2 = i(_s)) == null ? void 0 : _b2[1]) === t || (R(_s, [
        e,
        t
      ], true), R(ei, i(ei) + 1));
    },
    get lastToolFeedback() {
      return i(Ha);
    },
    setLastToolFeedback(n) {
      R(Ha, n, true);
    }
  }, kh = "" + new URL("../assets/all.BfktESpU.png", import.meta.url).href;
  var nw = Z('<canvas class="tileview-canvas svelte-1ogsnyu" tabindex="0"></canvas>'), rw = Z('<div class="renderer-problem svelte-1ogsnyu" role="alert"> </div>'), sw = Z("<!> <!>", 1);
  function iw(n, e) {
    Et(e, true);
    const t = {
      ...Xo
    }, r = [
      {
        url: kh,
        tileCount: 960,
        tilesPerSet: 960,
        rowsPerSet: 32
      }
    ], s = 16, o = 16;
    let l = K(null);
    const u = new cc("TileView.svelte:");
    let h = null, f = K(null);
    function g(N) {
      switch ((N ?? "").toLowerCase()) {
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
    function v(N) {
      return N.addEventListener("wheel", In, {
        passive: false
      }), {
        destroy: () => N.removeEventListener("wheel", In)
      };
    }
    let y = K(0), x = null, T = null, m = null, k = false, C = false, S = K(false), O = K(null), M = null, F = false, L = false, U = K(false);
    function D(N) {
      return N instanceof Ml || N instanceof Al || N instanceof qd ? N : null;
    }
    let V = true, le = 0, de = null, ee = false, me = null;
    function ae(N, j) {
      if (!ee || !me) return [
        N,
        j
      ];
      const ve = N - me[0], Me = j - me[1];
      return Math.abs(ve) >= Math.abs(Me) ? [
        N,
        me[1]
      ] : [
        me[0],
        j
      ];
    }
    function se(N) {
      if (!ee || !xe) return N;
      const j = N[0] - xe[0], ve = N[1] - xe[1];
      return Math.abs(j) >= Math.abs(ve) ? [
        N[0],
        xe[1]
      ] : [
        xe[0],
        N[1]
      ];
    }
    let Se = K(false), Q = [
      0,
      0
    ], pe = [
      0,
      0
    ], xe = [
      0,
      0
    ], Ce = false, _e2 = false, q = false, he = false, Ee = false, Pe = false, ue = 0.05, $e = null, Ge = 1e3 / 60, Ye = [], ne = null, $ = 0;
    const ie = {};
    let Y = null, Ne = null, De = "";
    function lt(N) {
      if (!i(l)) return [
        0,
        0
      ];
      const j = i(l).getBoundingClientRect();
      return [
        N.clientX - j.left,
        N.clientY - j.top
      ];
    }
    function te(N) {
      !m || !i(S) || !M || (Br(m, false), Q = lt(N), ee = N.ctrlKey, N.shiftKey !== i(Se) && R(Se, N.shiftKey, true), xb(m, M, se(Q)), kt(), it(), Ue());
    }
    let we = 0, G = 0;
    function Xe() {
      if (!i(l)) return {
        vx: 0,
        vy: 0
      };
      const N = i(l).getBoundingClientRect();
      return Yg(Q[0], Q[1], N.width, N.height);
    }
    function Ue() {
      if (we || !(F || i(S)) || !m) return;
      const N = Xe();
      !N.vx && !N.vy || (G = performance.now(), we = requestAnimationFrame(je));
    }
    function je(N) {
      if (we = 0, !(F || i(S)) || !m) return;
      const j = Xe();
      if (ee && i(S) && xe && (Math.abs(Q[0] - xe[0]) >= Math.abs(Q[1] - xe[1]) ? j.vy = 0 : j.vx = 0), !j.vx && !j.vy) return;
      const ve = Math.min(0.05, Math.max(0, (N - G) / 1e3));
      G = N, Br(m, false);
      const Me = xs(m);
      if (Me > 0) {
        const at = i(S) ? -1 : 1;
        m.panBy(at * j.vx * ve / Me, at * j.vy * ve / Me), i(S) ? M = m.viewport.screenToWorldTile(Q) : (pe = zt(), Vt.setHoverTile(pe), kn(pe[0], pe[1])), kt(), it();
      }
      we = requestAnimationFrame(je);
    }
    function et(N) {
      i(S) && (N && i(O) !== null && N.button !== i(O) || (R(S, false), R(O, null), M = null, window.removeEventListener("mousemove", te), window.removeEventListener("mouseup", et), it()));
    }
    function st() {
      window.addEventListener("mousemove", te), window.addEventListener("mouseup", et);
    }
    function J() {
      return {
        source: "keyboard",
        simulator: Y,
        tileRenderer: m,
        tileLayersLength: r.length,
        args: {}
      };
    }
    function ye() {
      return Ce || _e2 || q || he;
    }
    function Te(N) {
      const j = {};
      return Ce && ie.left != null && (j.left = N - ie.left), _e2 && ie.right != null && (j.right = N - ie.right), q && ie.up != null && (j.up = N - ie.up), he && ie.down != null && (j.down = N - ie.down), j;
    }
    function Be(N, j = performance.now()) {
      if (!m || !Y || N <= 0) return false;
      const ve = Te(j);
      if (Object.keys(ve).length === 0) return false;
      Br(m, false);
      const Me = xs(m);
      if (Me <= 0) return false;
      const { screenDx: at, screenDy: nt } = jg(ve, N, t);
      return at === 0 && nt === 0 ? false : (m.panBy(at / Me, nt / Me), kt(), it(), true);
    }
    function Ke(N) {
      if (!ye() || !m || !Y) {
        ne = null, $ = 0;
        return;
      }
      ne = requestAnimationFrame(Ke);
      const j = $;
      $ = N, !(j <= 0) && Be(Math.min((N - j) / 1e3, 0.05), N);
    }
    function ut() {
      typeof window > "u" || ne === null && ($ = 0, ne = requestAnimationFrame(Ke));
    }
    function Ae() {
      ne !== null && typeof window < "u" && (cancelAnimationFrame(ne), ne = null), $ = 0;
    }
    function Oe(N) {
      ft();
      const j = performance.now();
      ie[N] = j, Be(1 / 60, j), ut();
    }
    function Je(N) {
      delete ie[N], ye() || Ae();
    }
    function Ot(N) {
      Ye.indexOf(N) < 0 && Ye.push(N), $e === null && ($e = setInterval(_t2, Ge));
    }
    function ot(N) {
      N === null ? Ye = [] : Ye.indexOf(N) >= 0 && Ye.splice(Ye.indexOf(N), 1), Ye.length === 0 && $e !== null && (clearInterval($e), $e = null);
    }
    function _t2() {
      if (!m || !Y) return;
      const N = J();
      Ee && tn.dispatch("view.zoom-in", N), Pe && tn.dispatch("view.zoom-out", N);
    }
    function kt() {
      const N = m == null ? void 0 : m.viewport;
      if (!N) return;
      const j = `${N.panX},${N.panY},${N.zoom},${N.screenWidth},${N.screenHeight},${N.screenZoomFactor}`;
      if (j === De) return;
      De = j;
      const ve = m ? xs(m) : 0;
      ve > 0 && oe.setMapView(N.panX, N.panY, N.screenWidth / ve, N.screenHeight / ve), oe.bumpMapCameraRevision();
    }
    ew(), mt(() => {
      oe.mapRevision, C && m && it();
    });
    async function Wt(N) {
      var _a2, _b2;
      const j = Y == null ? void 0 : Y.micropolisengine;
      if (!j || !Y) return null;
      let ve = [
        ...N
      ];
      for (; ve.length && i(l); ) {
        const Me = Gd(i(l), {
          prefer: ve
        });
        if (Me == null) {
          console.warn(`TileView.svelte: this browser offers none of ${ve.join(", ")}`);
          break;
        }
        try {
          return await Me.renderer.initialize(i(l), Me.context, Y.mapData, Y.mopData, j.WORLD_W, j.WORLD_H, s, o, r), {
            renderer: Me.renderer,
            backend: Me.backend,
            webglContext: Me.webglContext
          };
        } catch (at) {
          const nt = ve.slice(ve.indexOf(Me.backend) + 1);
          console.warn(`TileView.svelte: the ${Me.backend} renderer did not start${nt.length ? `, trying ${nt[0]}` : ""}:`, at), (_b2 = (_a2 = Me.renderer).destroy) == null ? void 0 : _b2.call(_a2), ve = nt, R(y, i(y) + 1), await Si();
        }
      }
      return null;
    }
    function qe(N, j, ve) {
      m = N, T = j, x = ve, console.log(`TileView.svelte: using ${j} tile renderer`), pi.backend = j, pi.forced = h !== null, N.zoomMin = 1 / 64;
      const Me = D(N);
      Me && (Me.onNeedsRender = () => it()), (N instanceof Ml || N instanceof Al) && (N.onFailure = (at) => void Rt(N, j, at), N.failure !== null && Rt(N, j, N.failure)), Y && tn.setDefaultContext({
        simulator: Y,
        tileRenderer: N
      });
    }
    let Ct = false;
    async function Rt(N, j, ve) {
      var _a2;
      if (!(Ct || N !== m)) {
        Ct = true;
        try {
          const Me = tt(), at = N.tileLayer;
          C = false, m = null, (_a2 = N.destroy) == null ? void 0 : _a2.call(N);
          const nt = h ? [] : go.slice(go.indexOf(j) + 1);
          if (console.warn(`TileView.svelte: the ${j} renderer failed (${ve})${nt.length ? `; moving to ${nt[0]}` : ""}`), !nt.length) {
            R(f, `The ${j} renderer stopped working: ${ve}`);
            return;
          }
          R(y, i(y) + 1), await Si();
          const Gt = await Wt(nt);
          if (!Gt) {
            R(f, `The ${j} renderer stopped working, and no other would start. (${ve})`), console.error(`TileView.svelte: no renderer would start after ${j} failed`);
            return;
          }
          qe(Gt.renderer, Gt.backend, Gt.webglContext), Gt.renderer.tileLayer = at, Me && (Gt.renderer.zoomTo(Me.zoom), Gt.renderer.panTo(Me.panX, Me.panY)), C = true, Yt(), it(), ht();
        } finally {
          Ct = false;
        }
      }
    }
    async function Mt(N) {
      var _a2;
      console.log("TileView.svelte: initialize:", "micropolisSimulator:", N), Y = N;
      const j = N;
      if (fb(() => j.ticks), !Y || !i(l)) return;
      if (k && m) {
        console.log("TileView.svelte: initialize skipped (already initialized)"), Yt();
        return;
      }
      if (i(l) == null) {
        console.log("TileView.svelte: initialize: canvasGL is null!");
        return;
      }
      const ve = g(new URLSearchParams(location.search).get("renderer"));
      h = ve;
      const Me = ve ? [
        ve
      ] : go, at = new URLSearchParams(location.search), nt = (an, An) => {
        if (!at.has(an)) return An;
        const Jn = at.get(an);
        return Jn !== "0" && Jn !== "off" && Jn !== "false";
      }, Gt = nt("pointer", true), Tt = nt("ghost", false);
      V = nt("ants", true);
      const Xt = Y.micropolisengine;
      if (!Xt) return;
      const Kt = await Wt(Me);
      if (!Kt || !i(l)) {
        const an = ve ? `?renderer=${ve} was asked for, and this browser can't run it.` : "This browser offers none of WebGPU, WebGL 2 or a 2D canvas.";
        console.error(`TileView.svelte: no map renderer: ${an}`), R(f, an, true);
        return;
      }
      if (qe(Kt.renderer, Kt.backend, Kt.webglContext), R(U, Gt && D(Kt.renderer) !== null, true), Tt) {
        const an = Math.floor(Xt.WORLD_W / 2), An = Math.floor(Xt.WORLD_H / 2);
        jn = [
          {
            tileX: an + 3,
            tileY: An - 1,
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
      if (C = true, Kt.renderer.panTo(Xt.WORLD_W * 0.5, Xt.WORLD_H * 0.5), Kt.renderer.zoomTo(1), Kt.renderer.tileLayer = 0, Y.setTileSet(Xm()), oe.registerEarthquake((an) => yt(an)), oe.registerMapCamera({
        get: tt,
        set: Pt
      }), oe.registerMapPan((an, An, Jn) => {
        Jn ? xt(an, An) : (ft(), m == null ? void 0 : m.panTo(an, An), it());
      }), k = true, Yt(), ht(), typeof document < "u") {
        const an = () => {
          const An = document.hidden;
          Y && Y.setPaused(An), An || requestAnimationFrame(() => {
            Yt(), it();
          });
        };
        document.addEventListener("visibilitychange", an);
      }
      const Pn = (_a2 = i(l)) == null ? void 0 : _a2.parentElement;
      Pn && typeof ResizeObserver < "u" ? (Ne = new ResizeObserver((an) => {
        requestAnimationFrame(Yt);
      }), Ne.observe(Pn), console.log("TileView.svelte: ResizeObserver attached to parent."), requestAnimationFrame(Yt)) : (console.warn("TileView.svelte: ResizeObserver not supported or parentElement not found. Falling back to window resize."), typeof window < "u" && window.addEventListener("resize", Sn), requestAnimationFrame(Yt));
    }
    function it() {
      if (!C || !m || !Y || !Y.syncMapViews()) return;
      m.mapData = Y.mapData, m.mopData = Y.mopData;
      const N = D(m);
      N && pt(N);
      try {
        const j = Bn();
        j && (m.panX += j[0], m.panY += j[1]), m.render(), j && (m.panX -= j[0], m.panY -= j[1]), kt(), N && N.animating() && !le && (le = requestAnimationFrame(() => {
          le = 0, it();
        }));
      } catch (j) {
        u.report(`render failed: ${j instanceof Error ? j.message : String(j)}`);
      }
    }
    let Ft = 0, pn = 0, dn = 0, gt = 0;
    function yt(N = 600) {
      if (N <= 0) {
        Ft = 0;
        return;
      }
      Ft = performance.now(), pn = fh(N), dn = gh(N), gt || (gt = requestAnimationFrame(ze));
    }
    function ze() {
      gt = 0, m && Vt.hoverTile !== null && !i(S) && (pe = zt(), Vt.setHoverTile(pe), F && kn(pe[0], pe[1])), it(), performance.now() - Ft < dn * 1e3 && (gt = requestAnimationFrame(ze));
    }
    let Re = 0;
    function ft() {
      Re && cancelAnimationFrame(Re), Re = 0;
    }
    function xt(N, j) {
      if (!m) return;
      ft();
      const ve = m.panX, Me = m.panY, at = xs(m) || 1, nt = Math.hypot(N - ve, j - Me) * at / Math.max(1, Math.min(m.viewport.screenWidth, m.viewport.screenHeight)), Gt = Math.max(350, Math.min(1400, 350 + 450 * Math.sqrt(nt))), Tt = performance.now(), Xt = () => {
        if (!m) return;
        const Kt = Math.min(1, (performance.now() - Tt) / Gt), Pn = Kt < 0.5 ? 4 * Kt * Kt * Kt : 1 - (-2 * Kt + 2) ** 3 / 2;
        m.panTo(ve + (N - ve) * Pn, Me + (j - Me) * Pn), it(), Re = Kt < 1 ? requestAnimationFrame(Xt) : 0;
      };
      Re = requestAnimationFrame(Xt);
    }
    function zt() {
      const N = m.viewport.screenToWorldTile(Q), j = Bn();
      return j ? [
        N[0] + j[0],
        N[1] + j[1]
      ] : N;
    }
    function Bn() {
      if (!Ft || !m) return null;
      const N = (performance.now() - Ft) / 1e3;
      if (N >= dn) return Ft = 0, null;
      const j = xs(m), ve = vh(N, pn, 0, dn);
      return j <= 0 || !ve ? null : [
        ve[0] / j,
        ve[1] / j
      ];
    }
    let jn = [], Ir = [];
    function ir(N, j = []) {
      jn = N, Ir = j, it();
    }
    function W() {
      return i(U);
    }
    let ge = false;
    function We(N) {
      ge = N, it();
    }
    function dt() {
      return D(m) !== null;
    }
    function pt(N) {
      var _a2;
      const j = N.overlays;
      j.sprites = tb(xi(), {
        worldPixelToDevice: (Tt, Xt) => N.worldPixelToDevice(Tt, Xt),
        devicePixelsPerTile: () => N.devicePixelsPerTile(),
        tileWidth: s
      });
      const ve = jn.map((Tt) => ({
        march: 8,
        ...Tt
      })), Me = Vt.hoverTile, at = Vt.activeToolId;
      if (Me && !i(S) && !i(Se)) {
        const Tt = Io(Me[0], Me[1], at), Kt = (((_a2 = Ri[at]) == null ? void 0 : _a2.cost) ?? 0) > oe.totalFunds ? Fm : {};
        j.tileCursors = [
          ...ve,
          {
            tileX: Tt.x,
            tileY: Tt.y,
            tilesW: Tt.w,
            tilesH: Tt.h,
            tool: at,
            pressed: L,
            ...L ? {
              throb: 1
            } : {},
            ...V ? {
              march: 8
            } : {},
            ...Kt
          }
        ];
      } else j.tileCursors = ve;
      const nt = N.backingStoreScale(), Gt = Ir.map((Tt) => ({
        ...Tt,
        x: Tt.x * nt,
        y: Tt.y * nt
      }));
      j.pointers = i(U) && Me && !ge ? [
        ...Gt,
        {
          x: Q[0] * nt,
          y: Q[1] * nt,
          shape: i(S) ? "hand" : i(Se) ? "open-hand" : "arrow"
        }
      ] : Gt;
    }
    mt(() => {
      xi(), br(() => {
        D(m) && it();
      });
    });
    function tt() {
      return m ? {
        panX: m.panX,
        panY: m.panY,
        zoom: m.zoom
      } : null;
    }
    function Pt(N) {
      m && (m.zoomTo(N.zoom), m.panTo(N.panX, N.panY), it());
    }
    function Nt() {
      return m && Br(m, false), (m == null ? void 0 : m.viewport) ?? null;
    }
    function Yt() {
      if (!i(l) || !m) return;
      const N = i(l).getBoundingClientRect(), j = N.width, ve = N.height, Me = window.devicePixelRatio || 1, at = Math.round(j * Me), nt = Math.round(ve * Me);
      if (i(l).width !== at || i(l).height !== nt || at < 100 || nt < 100) {
        const Gt = Math.max(at, 100), Tt = Math.max(nt, 100);
        if (i(l).width = Gt, i(l).height = Tt, console.log(`TileView.svelte: Resized canvas drawing buffer to ${i(l).width}x${i(l).height}`), x && x.viewport(0, 0, i(l).width, i(l).height), T === "canvas") {
          const Kt = i(l).getContext("2d");
          Kt && (m.context = Kt);
        }
        const Xt = j > 0 ? i(l).width / j : Me;
        m.setScreenSize(j, ve, Xt, true), it();
      } else {
        const Gt = j > 0 ? i(l).width / j : Me;
        m.setScreenSize(j, ve, Gt, true), it();
      }
    }
    function Dt(N) {
      Q = lt(N), ee = N.ctrlKey, N.shiftKey !== i(Se) && R(Se, N.shiftKey, true), m != null && (Br(m, false), pe = zt(), Vt.setHoverTile(pe));
    }
    function kn(N, j) {
      if (!(Y == null ? void 0 : Y.micropolis)) return;
      de || (me = [
        Math.floor(N),
        Math.floor(j)
      ]);
      const [ve, Me] = ae(Math.floor(N), Math.floor(j));
      if ((de == null ? void 0 : de[0]) === ve && de[1] === Me) return;
      const at = Vt.activeToolId, nt = de ? Ev(de, [
        ve,
        Me
      ], lv(at)) : [
        [
          ve,
          Me
        ]
      ];
      if (de = [
        ve,
        Me
      ], !nt.length) return;
      const Gt = Y;
      (async () => {
        let Tt = false, Xt = null;
        for (const [Kt, Pn] of nt) {
          const an = await tn.dispatch("tool.apply", {
            source: "pointer",
            simulator: Gt,
            tileRenderer: m,
            args: {
              tool: at,
              x: Kt,
              y: Pn
            }
          });
          an.message ? Xt = an.message : an.handled !== false && (Tt = true);
        }
        Vt.setLastToolFeedback(Tt ? null : Xt), Tt ? bv(at) : Xt && ih(), oe.poke.bumpMap();
      })();
    }
    function b(N) {
      return N === 1 || N === 2 && !e.onpie;
    }
    function Bt(N) {
      return i(Se) || b(N.button) || N.button === 0 && N.shiftKey;
    }
    function yn(N) {
      if (m) {
        if (ft(), Dt(N), N.button === 2 && e.onpie && !N.shiftKey) {
          N.preventDefault(), e.onpie(N.clientX, N.clientY);
          return;
        }
        if (Bt(N)) {
          N.preventDefault(), Br(m, false), R(S, true), R(O, N.button, true), xe = Q, m.panX, m.panY, M = m.viewport.screenToWorldTile(Q), st();
          return;
        }
        N.button === 0 && (de = null, F = true, L = true, kn(pe[0], pe[1]), it());
      }
    }
    function Vn(N) {
      m && (Dt(N), !i(S) && (F && N.buttons & 1 && (kn(pe[0], pe[1]), Ue()), D(m) && it()));
    }
    function Gn(N) {
      i(S) && et(N), N.button === 0 && (F = false, L = false, de = null, it());
    }
    function wn(N) {
      if (!Y || !Y.micropolis || !m || !Y) return;
      const j = N.key;
      if (j === "Shift" && (R(Se, true), it()), j === "Control" && (ee = true), j.length === 1 && !N.ctrlKey && !N.metaKey && !N.altKey) {
        const ve = sv[j.toLowerCase()];
        if (ve) {
          Vt.setActiveTool(ve);
          return;
        }
      }
      switch (j) {
        case " ":
          N.preventDefault(), tn.dispatchShortcut(Fu(N), nn(N));
          break;
        case "ArrowLeft":
          Ce || (Ce = true, Oe("left"));
          break;
        case "ArrowRight":
          _e2 || (_e2 = true, Oe("right"));
          break;
        case "ArrowUp":
          q || (q = true, Oe("up"));
          break;
        case "ArrowDown":
          he || (he = true, Oe("down"));
          break;
        case ",":
          Ee || (Ee = true, tn.dispatch("view.zoom-in", J()), Ot(j));
          break;
        case ".":
          Pe || (Pe = true, tn.dispatch("view.zoom-out", J()), Ot(j));
          break;
        case "+":
          N.preventDefault(), tn.dispatch("tile-layer.next", nn(N));
          break;
        case "_":
          N.preventDefault(), tn.dispatch("tile-layer.previous", nn(N));
          break;
        default:
          tn.dispatchShortcut(Fu(N), nn(N));
          break;
      }
    }
    function nn(N, j = {}) {
      return {
        source: "keyboard",
        event: N,
        target: N.target,
        simulator: Y,
        tileRenderer: m,
        tileLayersLength: r.length,
        args: j
      };
    }
    function Xn(N) {
      const j = N.key;
      switch (j === "Shift" && (R(Se, false), it()), j === "Control" && (ee = false), j) {
        case "ArrowLeft":
          Ce = false, Je("left");
          break;
        case "ArrowRight":
          _e2 = false, Je("right");
          break;
        case "ArrowDown":
          he = false, Je("down");
          break;
        case "ArrowUp":
          q = false, Je("up");
          break;
        case ",":
          Ee = false, ot(j);
          break;
        case ".":
          Pe = false, ot(j);
          break;
      }
    }
    function In(N) {
      if (!m || !Y) return;
      N.preventDefault(), N.stopPropagation();
      const ve = 1 + (N.deltaY > 0 ? -ue : ue);
      m.zoomBy(ve), Y.render();
    }
    function Or(N) {
      Y && Y.setTileSet(N);
    }
    function mr(N) {
      !m || !Y || (m.tileLayer = N, Y.render());
    }
    function ht() {
      i(l) && document.activeElement !== i(l) && i(l).focus();
    }
    function Xr(N) {
      if (N.rotationRate) {
        const { alpha: j, beta: ve, gamma: Me } = N.rotationRate;
        console.log(`TileView: handleDeviceMotion: event: ${N} alpha: ${j} beta: ${ve} gamma: ${Me}`);
      }
    }
    Lr(() => {
      if (console.log("TileView.svelte: onMount"), typeof window < "u" && (window.addEventListener("devicemotion", Xr, false), i(l))) {
        const N = i(l);
        N.addEventListener("mouseenter", () => {
          N.focus();
        });
      }
    }), sc(() => {
      if (console.log("TileView.svelte: onDestroy"), ot(null), Ae(), typeof window < "u") {
        if (window.removeEventListener("mousemove", te), window.removeEventListener("mouseup", et), window.removeEventListener("devicemotion", Xr), i(l)) {
          const N = i(l);
          N.removeEventListener("wheel", In), N.removeEventListener("mouseenter", () => {
            N.focus();
          });
        }
        window.removeEventListener("resize", Sn);
      }
      k = false, C = false, m = null, Ne && (Ne.disconnect(), console.log("TileView.svelte: ResizeObserver disconnected."));
    });
    function Sn() {
      requestAnimationFrame(Yt);
    }
    var Kr = {
      initialize: Mt,
      render: it,
      shake: yt,
      setRemoteCursors: ir,
      drawsPointer: W,
      liftPointer: We,
      drawsOverlays: dt,
      getView: tt,
      setView: Pt,
      getMapViewport: Nt,
      trackMouse: Dt,
      onmousedown: yn,
      onmousemove: Vn,
      onmouseup: Gn,
      onkeydown: wn,
      onkeyup: Xn,
      onwheel: In,
      setTileSet: Or,
      setTileLayer: mr,
      refocusCanvas: ht
    }, Kn = sw(), _r = wt(Kn);
    Dm(_r, () => i(y), (N) => {
      var j = nw();
      let ve;
      qn(j, (Me) => v == null ? void 0 : v(Me)), hn(j, (Me) => R(l, Me), () => i(l)), fe((Me) => ve = Ut(j, "", ve, Me), [
        () => ({
          cursor: i(U) ? "none" : cv(Vt.activeToolId, i(S), i(Se))
        })
      ]), re("mousedown", j, yn), re("mousemove", j, Vn), re("mouseup", j, Gn), re("keydown", j, wn), re("keyup", j, Xn), En("mouseleave", j, () => {
        i(S) || (F = false, L = false, de = null, Vt.setHoverTile(null), it());
      }), re("contextmenu", j, (Me) => Me.preventDefault()), H(N, j);
    });
    var Xs = E(_r, 2);
    {
      var ms = (N) => {
        var j = rw(), ve = A(j, true);
        _(j), fe(() => X(ve, i(f))), H(N, j);
      };
      Ie(Xs, (N) => {
        i(f) && N(ms);
      });
    }
    return H(n, Kn), At(Kr);
  }
  un([
    "mousedown",
    "mousemove",
    "mouseup",
    "keydown",
    "keyup",
    "contextmenu"
  ]);
  const Dl = "micropolis-tools-shown", Bl = "micropolis-tools-width", $r = 110, Sh = 360;
  function ow() {
    var _a2;
    try {
      return ((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Dl)) !== "0";
    } catch {
      return true;
    }
  }
  function aw() {
    var _a2;
    try {
      const n = Number((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Bl));
      return Number.isFinite(n) && n > 0 ? Math.max($r, Math.min(Sh, n)) : null;
    } catch {
      return null;
    }
  }
  const fn = qt({
    shown: ow(),
    width: aw()
  });
  function Ts(n) {
    fn.width = n === null ? null : Math.round(Math.max($r, Math.min(Sh, n)));
    try {
      fn.width === null ? localStorage.removeItem(Bl) : localStorage.setItem(Bl, String(fn.width));
    } catch {
    }
  }
  function vo() {
    fn.shown = !fn.shown;
    try {
      fn.shown ? localStorage.removeItem(Dl) : localStorage.setItem(Dl, "0");
    } catch {
    }
  }
  let xh = null;
  function Yu(n) {
    xh = n;
  }
  function Gu(n, e) {
    xh == null ? void 0 : xh(n, e);
  }
  var lw = Z('<span class="ghost svelte-1r4g0cb" aria-hidden="true"> </span>'), cw = Z('<span class="afterimage svelte-1r4g0cb" data-part="afterimage"><!> <span class="now svelte-1r4g0cb"> </span></span>');
  function $l(n, e) {
    Et(e, true);
    let t = Lt(e, "ghosts", 19, () => []), r = Lt(e, "linger", 3, 240), s = K(qt([])), o = K(0), l = null, u = 0;
    mt(() => {
      const x = e.value, T = t();
      if (l !== null && l !== x) {
        const m = performance.now(), k = [
          l,
          ...T
        ].filter((S) => S !== x), C = br(() => i(s).filter((S) => m - S.at < r()));
        R(s, [
          ...C,
          ...k.map((S) => ({
            text: S,
            at: m,
            id: u++
          }))
        ], true);
      }
      l = x;
    }), mt(() => {
      if (!i(s).length) return;
      let x = requestAnimationFrame(function T(m) {
        R(o, m, true), i(s).some((k) => m - k.at < r()) ? x = requestAnimationFrame(T) : R(s, [], true);
      });
      return () => cancelAnimationFrame(x);
    });
    const h = (x) => Math.max(0, 1 - (i(o) - x.at) / r());
    var f = cw(), g = A(f);
    Ze(g, 17, () => i(s), (x) => x.id, (x, T) => {
      var m = lw();
      let k;
      var C = A(m, true);
      _(m), fe((S) => {
        k = Ut(m, "", k, S), X(C, i(T).text);
      }, [
        () => ({
          "--fade": h(i(T))
        })
      ]), H(x, m);
    });
    var v = E(g, 2), y = A(v, true);
    _(v), _(f), fe(() => X(y, e.value)), H(n, f), At();
  }
  var uw = Z('<span class="date svelte-12d2vi7" data-part="date"><!> <!></span>');
  function dw(n, e) {
    Et(e, true);
    let t = Lt(e, "monthNames", 3, Bg), r = Lt(e, "linger", 3, 240), s = null;
    const o = be(() => {
      const g = {
        month: e.month,
        year: e.year
      }, v = s ? $g(s, g) : {
        months: [],
        years: []
      };
      return s = g, v;
    }), l = (g) => t()[(g % 12 + 12) % 12] ?? "";
    var u = uw(), h = A(u);
    {
      let g = be(() => l(e.month)), v = be(() => i(o).months.map(l));
      $l(h, {
        get value() {
          return i(g);
        },
        get ghosts() {
          return i(v);
        },
        get linger() {
          return r();
        }
      });
    }
    var f = E(h, 2);
    {
      let g = be(() => String(e.year)), v = be(() => i(o).years.map(String));
      $l(f, {
        get value() {
          return i(g);
        },
        get ghosts() {
          return i(v);
        },
        get linger() {
          return r();
        }
      });
    }
    _(u), H(n, u), At();
  }
  var hw = Z('<div class="gauge svelte-14mg002" role="meter"><div class="track svelte-14mg002"><div class="bar svelte-14mg002"></div> <div class="zero svelte-14mg002"></div></div> <span class="key svelte-14mg002"> </span></div>'), fw = Z('<div data-panel-body="demand"></div>');
  function Th(n, e) {
    Et(e, true);
    let t = Lt(e, "compact", 3, false);
    const r = be(() => {
      var _a2, _b2;
      oe.demandR, oe.demandC, oe.demandI, oe.cityTime;
      const u = ((_b2 = (_a2 = oe.attachedSimulator) == null ? void 0 : _a2.micropolis) == null ? void 0 : _b2.getDemands()) ?? {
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
    var s = fw();
    let o;
    Ze(s, 21, () => i(r), (l) => l.key, (l, u) => {
      var h = hw();
      ce(h, "aria-valuemin", -100), ce(h, "aria-valuemax", 100);
      var f = A(h), g = A(f);
      let v;
      cn(2), _(f);
      var y = E(f, 2), x = A(y, true);
      _(y), _(h), fe((T, m) => {
        ce(h, "aria-label", `${i(u).name ?? ""} demand`), ce(h, "aria-valuenow", T), v = Ut(g, "", v, m), X(x, i(u).key);
      }, [
        () => Math.round(i(u).value * 100),
        () => ({
          background: i(u).colour,
          height: `${Math.abs(i(u).value) * 50}%`,
          bottom: i(u).value >= 0 ? "50%" : `${50 - Math.abs(i(u).value) * 50}%`
        })
      ]), H(l, h);
    }), _(s), fe(() => o = Qe(s, 1, "demand svelte-14mg002", null, o, {
      compact: t()
    })), H(n, s), At();
  }
  const $o = qt({
    open: false
  });
  function Eh() {
    $o.open = !$o.open;
  }
  const Cn = qt({
    text: "",
    x: 0,
    y: 0,
    below: 0
  });
  function ti() {
    Cn.text = "";
  }
  function er(n, e) {
    let t = e;
    const r = () => {
      const s = n.getBoundingClientRect();
      Cn.text = t, Cn.x = s.left + s.width / 2, Cn.y = s.bottom + 6, Cn.below = s.top;
    };
    return n.addEventListener("pointerenter", r), n.addEventListener("pointerleave", ti), n.addEventListener("pointerdown", ti), {
      update(s) {
        t = s, Cn.text && r();
      },
      destroy() {
        n.removeEventListener("pointerenter", r), n.removeEventListener("pointerleave", ti), n.removeEventListener("pointerdown", ti), ti();
      }
    };
  }
  const Ul = [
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
  ], pw = (n) => typeof n == "string" && Ul.includes(n), Ah = "micropolis-stack", Es = 220, mw = 640;
  function Wl() {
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
  function Mh(n) {
    const e = Wl();
    if (!n || typeof n != "object") return e;
    const t = n;
    if (t.format !== "micropolis-stack") return e;
    const r = /* @__PURE__ */ new Set(), s = [];
    for (const o of Array.isArray(t.entries) ? t.entries : []) {
      if (!o || !pw(o.panel) || r.has(o.panel)) continue;
      r.add(o.panel);
      const l = typeof o.height == "number" ? Lh(o.height) : void 0;
      s.push(l === void 0 ? {
        panel: o.panel,
        open: !!o.open
      } : {
        panel: o.panel,
        open: !!o.open,
        height: l
      });
    }
    return Ul.forEach((o, l) => {
      if (r.has(o)) return;
      const u = Ul.slice(0, l).reverse().find((f) => r.has(f)), h = u ? s.findIndex((f) => f.panel === u) + 1 : s.length;
      s.splice(h, 0, {
        panel: o,
        open: false
      }), r.add(o);
    }), {
      ...e,
      name: typeof t.name == "string" ? t.name : e.name,
      shown: typeof t.shown == "boolean" ? t.shown : e.shown,
      width: typeof t.width == "number" ? Ph(t.width) : e.width,
      entries: s
    };
  }
  const Ph = (n) => Math.round(Math.max(Es, Math.min(mw, n))), Ch = 40, Rh = 2e3, Lh = (n) => Math.round(Math.max(Ch, Math.min(Rh, n)));
  function gw() {
    var _a2;
    try {
      const n = (_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(Ah);
      return n ? Mh(JSON.parse(n)) : Wl();
    } catch {
      return Wl();
    }
  }
  const vt = qt(gw()), Uo = qt({
    panel: null,
    at: 0
  });
  function ps() {
    var _a2;
    try {
      (_a2 = globalThis.localStorage) == null ? void 0 : _a2.setItem(Ah, JSON.stringify(vt));
    } catch {
    }
  }
  function Sc(n) {
    return vt.entries.find((e) => e.panel === n);
  }
  function Mi(n, e) {
    const t = Sc(n);
    t && (t.open = e, ps());
  }
  function Va(n) {
    const e = Sc(n);
    e && Mi(n, !e.open);
  }
  function zl(n, e) {
    const t = vt.entries.findIndex((r) => r.panel === n);
    if (t < 0) return -1;
    for (let r = t + e; r >= 0 && r < vt.entries.length; r += e) if (vt.entries[r].open) return r;
    return -1;
  }
  function Xu(n, e) {
    const t = vt.entries.findIndex((o) => o.panel === n), r = zl(n, e);
    if (t < 0 || r < 0) return;
    const [s] = vt.entries.splice(t, 1);
    vt.entries.splice(r, 0, s), ps();
  }
  function rs(n, e) {
    const t = Sc(n);
    t && (e === null ? delete t.height : t.height = Lh(e), ps());
  }
  function Ku(n, e) {
    const t = vt.entries.findIndex((s) => s.panel === n);
    if (t < 0) return;
    const [r] = vt.entries.splice(t, 1);
    e === "top" ? vt.entries.unshift(r) : vt.entries.push(r), ps();
  }
  function yo(n) {
    vt.shown = n, ps();
  }
  function no(n) {
    vt.width = Ph(n), ps();
  }
  function $s(n) {
    vt.shown = true, Mi(n, true), Uo.panel = n, Uo.at = Date.now();
  }
  let Hl = null;
  function Ju(n) {
    Hl = n;
  }
  let ts = null;
  const Qu = () => JSON.stringify({
    shown: vt.shown,
    entries: vt.entries
  });
  function vw(n, e) {
    if (ts && ts.key === n && ts.after === Qu()) {
      const o = ts;
      if (ts = null, !o.shown) yo(false);
      else if (o.opened.length) for (const l of o.opened) Mi(l, false);
      else Hl == null ? void 0 : Hl.set(o.scroll);
      return;
    }
    const t = vt.shown, r = (Hl == null ? void 0 : Hl.get()) ?? 0, s = e.filter((o) => {
      var _a2;
      return !((_a2 = vt.entries.find((l) => l.panel === o)) == null ? void 0 : _a2.open);
    });
    for (const o of e) $s(o);
    ts = {
      key: n,
      shown: t,
      opened: s,
      scroll: r,
      after: Qu()
    };
  }
  function yw() {
    ts = null;
  }
  const bw = () => JSON.stringify(vt, null, 2);
  function ww(n) {
    const e = Mh(JSON.parse(n));
    Object.assign(vt, e), ps();
  }
  const Ih = [
    "road",
    "police",
    "fire"
  ], _w = {
    road: 0,
    police: 1,
    fire: 2
  }, kw = {
    road: "Transportation",
    police: "Police",
    fire: "Fire"
  };
  let ds = null, Cr = K(false), Ii = K(0);
  function Oi() {
    var _a2;
    return ((_a2 = oe.attachedSimulator) == null ? void 0 : _a2.micropolis) ?? null;
  }
  function Sw() {
    oe.budgetRevision, oe.totalFunds, oe.cityTax;
    const n = Oi(), e = (h) => {
      if (!n) return {
        percent: 1,
        requested: 0,
        granted: 0
      };
      const f = n[`${h}Percent`], g = Number(n[`${h}Fund`]);
      return {
        percent: f,
        requested: g,
        granted: Math.floor(g * f)
      };
    }, t = e("road"), r = e("police"), s = e("fire"), o = n ? Number(n.taxFund) : 0, l = n ? Number(n.totalFunds) : 0, u = o - t.granted - r.granted - s.granted;
    return {
      tax: (n == null ? void 0 : n.cityTax) ?? 0,
      road: t,
      police: r,
      fire: s,
      collected: o,
      cashFlow: u,
      previous: l - (i(Cr) ? u : 0),
      current: l,
      auto: (n == null ? void 0 : n.autoBudget) ?? true,
      waiting: i(Cr)
    };
  }
  function xc(n) {
    Oi() && (oe.poke.setCityTax(Math.max(0, Math.min(20, Math.round(n)))), Qt(Ii));
  }
  function Oh(n, e) {
    const t = Oi();
    t && (t.setFundingPercent(_w[n], Math.max(0, Math.min(1, e))), Qt(Ii));
  }
  function xw(n) {
    Oi() && (oe.poke.setAutoBudget(n), Qt(Ii));
  }
  function Tw() {
    const n = oe.attachedSimulator;
    n && ds && !ds.wasPaused && n.setPaused(false), oe.syncFromEngine();
  }
  function Fh() {
    i(Cr) && (R(Cr, false), oe.clearBudgetModalRequest(), Tw(), ds = null, Qt(Ii));
  }
  function Ew() {
    if (!(!i(Cr) || !ds)) {
      xc(ds.tax);
      for (const n of Ih) Oh(n, ds.percents[n]);
      Fh();
    }
  }
  function Aw() {
    const n = Oi(), e = oe.attachedSimulator;
    !n || !e || (i(Cr) || (ds = {
      tax: n.cityTax,
      percents: {
        road: n.roadPercent,
        police: n.policePercent,
        fire: n.firePercent
      },
      wasPaused: e.paused
    }), R(Cr, true), queueMicrotask(() => {
      i(Cr) && (e.setPaused(true), oe.syncFromEngine());
    }), Qt(Ii));
  }
  function Mw() {
    return oe.registerBudgetWait(Aw), () => oe.registerBudgetWait(null);
  }
  function Pw() {
    return i(Cr);
  }
  var Cw = Z('<div class="scrub svelte-15fxgtu" role="group"><div class="scrub-head svelte-15fxgtu"><span> </span><span class="scrub-value svelte-15fxgtu"> </span></div> <input type="range" step="1" class="svelte-15fxgtu"/> <div class="scrub-ends svelte-15fxgtu"><span> </span><span> </span></div></div>'), Rw = Z('<div class="hud-feedback svelte-15fxgtu"> </div>'), Lw = Z('<div data-shake="" aria-live="polite"><div class="hud-row hud-row-primary svelte-15fxgtu"><button type="button" class="hot hud-funds svelte-15fxgtu"><!></button> <span class="hud-date svelte-15fxgtu"><button type="button" class="hot svelte-15fxgtu"><!></button> \xB7 <button type="button" class="hot svelte-15fxgtu"> </button></span></div> <div class="hud-row hud-meta svelte-15fxgtu"><button type="button" class="hot hud-rci svelte-15fxgtu"><!></button> <button type="button" class="hot hud-tax svelte-15fxgtu"> </button> <button type="button"> </button> <button type="button" class="hot hud-help svelte-15fxgtu" aria-label="Keys and help">?</button></div> <!> <!></div>');
  function Iw(n, e) {
    Et(e, true);
    const t = be(() => oe.totalFunds), r = be(() => `${oe.cityMonth}/${oe.cityYear} \xB7 ${oe.cityName || "Micropolis"}`), s = be(() => oe.simPaused ? "Paused" : Hs(oe.speedId).label), o = be(() => `Tax: ${oe.cityTax}%`);
    let l = K(null), u = K(null), h = K(false);
    const f = (ne, $) => {
      const ie = $ == null ? void 0 : $.getBoundingClientRect();
      return !!ie && ne.clientX >= ie.left && ne.clientX <= ie.right && ne.clientY >= ie.top && ne.clientY <= ie.bottom;
    };
    mt(() => {
      const ne = ($) => {
        R(h, f($, i(l)) || i(y) !== null, true);
      };
      return addEventListener("pointermove", ne, {
        passive: true
      }), () => removeEventListener("pointermove", ne);
    });
    const g = (...ne) => vw(`hud-${ne.join("+")}`, ne), v = 240;
    let y = K(null);
    const x = (ne) => ne === "tax" ? {
      min: 0,
      max: 20
    } : {
      min: 0,
      max: hr.length - 1
    }, T = (ne) => ne === "tax" ? oe.cityTax : Math.max(0, hr.findIndex(($) => $.id === oe.speedId));
    function m(ne, $) {
      if (ne === "tax") $ !== oe.cityTax && xc($);
      else {
        const ie = hr[$];
        ie && ie.id !== oe.speedId && tn.dispatch(`sim.speed.${ie.id}`, {
          source: "panel"
        });
      }
    }
    const k = be(() => i(y) ? T(i(y).kind) : 0), C = be(() => {
      var _a2;
      return i(y) ? i(y).kind === "tax" ? `${i(k)}%` : ((_a2 = hr[i(k)]) == null ? void 0 : _a2.label) ?? "" : "";
    });
    function S(ne, $) {
      if (ne.button !== 0) return;
      ne.preventDefault();
      const ie = ne.currentTarget;
      ie.setPointerCapture(ne.pointerId);
      const { min: Y, max: Ne } = x($), De = T($), lt = ie.getBoundingClientRect(), te = Math.max(4, Math.min(innerWidth - v - 4, ne.clientX - (De - Y) / (Ne - Y) * v));
      R(y, {
        kind: $,
        left: te,
        top: lt.bottom + 6,
        startX: ne.clientX,
        start: De,
        dragging: true,
        moved: false
      }, true);
    }
    function O(ne) {
      var _a2;
      if (!((_a2 = i(y)) == null ? void 0 : _a2.dragging)) return;
      const { min: $, max: ie } = x(i(y).kind);
      Math.abs(ne.clientX - i(y).startX) > 3 && (i(y).moved = true);
      const Y = Math.max($, Math.min(ie, Math.round(i(y).start + (ne.clientX - i(y).startX) / v * (ie - $))));
      m(i(y).kind, Y);
    }
    function M() {
      if (!i(y)) return;
      const { kind: ne, moved: $ } = i(y);
      R(y, null), $ || g(ne === "tax" ? "budget" : "speed");
    }
    function F(ne) {
      var _a2;
      !i(y) || i(y).dragging || ((_a2 = ne.target) == null ? void 0 : _a2.closest(".scrub, .hud-tax, .hud-speed")) || R(y, null);
    }
    function L(ne) {
      if (!i(y)) return;
      if (ne.key === "Escape") {
        R(y, null);
        return;
      }
      const $ = ne.key === "ArrowRight" || ne.key === "ArrowUp" ? 1 : ne.key === "ArrowLeft" || ne.key === "ArrowDown" ? -1 : 0;
      if (!$) return;
      ne.preventDefault(), ne.stopPropagation();
      const { min: ie, max: Y } = x(i(y).kind);
      m(i(y).kind, Math.max(ie, Math.min(Y, T(i(y).kind) + $)));
    }
    var U = Lw();
    En("pointerdown", Yr, F), En("keydown", Yr, L, true);
    let D;
    var V = A(U), le = A(V), de = A(le);
    {
      let ne = be(() => `$${i(t).toLocaleString()}`);
      $l(de, {
        get value() {
          return i(ne);
        }
      });
    }
    _(le), qn(le, (ne, $) => er == null ? void 0 : er(ne, $), () => "Money: click to see the Budget; click again to put it away");
    var ee = E(le, 2), me = A(ee), ae = A(me);
    dw(ae, {
      get month() {
        return oe.cityMonth;
      },
      get year() {
        return oe.cityYear;
      }
    }), _(me), qn(me, (ne, $) => er == null ? void 0 : er(ne, $), () => "The date: click to see the Graphs; click again to put them away");
    var se = E(me, 2), Se = A(se, true);
    _(se), qn(se, (ne, $) => er == null ? void 0 : er(ne, $), () => "The city: click to see how it is doing, its Evaluation; click again to put it away"), _(ee), _(V);
    var Q = E(V, 2), pe = A(Q), xe = A(pe);
    Th(xe, {
      compact: true
    }), _(pe), qn(pe, (ne, $) => er == null ? void 0 : er(ne, $), () => "Demand for residential, commercial and industrial zones: click to see the Demand panel");
    var Ce = E(pe, 2), _e2 = A(Ce, true);
    _(Ce), qn(Ce, (ne, $) => er == null ? void 0 : er(ne, $), () => "Tax: press and drag right for higher, left for lower. Click to see the Budget; click again to put it away");
    var q = E(Ce, 2);
    let he;
    var Ee = A(q, true);
    _(q), qn(q, (ne, $) => er == null ? void 0 : er(ne, $), () => "Speed: press and drag right for faster, left for slower. Click to see the Speed panel; click again to put it away");
    var Pe = E(q, 2);
    hn(Pe, (ne) => R(u, ne), () => i(u)), qn(Pe, (ne, $) => er == null ? void 0 : er(ne, $), () => "Keys and help (or press ?)"), _(Q);
    var ue = E(Q, 2);
    {
      var $e = (ne) => {
        const $ = be(() => x(i(y).kind));
        var ie = Cw();
        let Y;
        var Ne = A(ie), De = A(Ne), lt = A(De, true);
        _(De);
        var te = E(De), we = A(te, true);
        _(te), _(Ne);
        var G = E(Ne, 2);
        It(G);
        var Xe = E(G, 2), Ue = A(Xe), je = A(Ue, true);
        _(Ue);
        var et = E(Ue), st = A(et, true);
        _(et), _(Xe), _(ie), fe(() => {
          ce(ie, "aria-label", i(y).kind === "tax" ? "Tax rate" : "Speed"), Y = Ut(ie, "", Y, {
            left: `${i(y).left ?? ""}px`,
            top: `${i(y).top ?? ""}px`,
            width: "240px"
          }), X(lt, i(y).kind === "tax" ? "Tax" : "Speed"), X(we, i(C)), ce(G, "min", i($).min), ce(G, "max", i($).max), Rn(G, i(k)), ce(G, "aria-label", i(y).kind === "tax" ? "Tax rate" : "Speed"), X(je, i(y).kind === "tax" ? "lower" : "slower"), X(st, i(y).kind === "tax" ? "higher" : "faster");
        }), re("input", G, (J) => i(y) && m(i(y).kind, Number(J.currentTarget.value))), H(ne, ie);
      };
      Ie(ue, (ne) => {
        i(y) && ne($e);
      });
    }
    var Ge = E(ue, 2);
    {
      var Ye = (ne) => {
        var $ = Rw(), ie = A($, true);
        _($), fe(() => X(ie, Vt.lastToolFeedback)), H(ne, $);
      };
      Ie(Ge, (ne) => {
        Vt.lastToolFeedback && ne(Ye);
      });
    }
    _(U), hn(U, (ne) => R(l, ne), () => i(l)), fe(() => {
      D = Qe(U, 1, "game-hud svelte-15fxgtu", null, D, {
        "beside-toggle": !fn.shown,
        "see-through": i(h)
      }), ce(ee, "title", i(r)), X(Se, oe.cityName || "Micropolis"), X(_e2, i(o)), he = Qe(q, 1, "hot hud-speed svelte-15fxgtu", null, he, {
        paused: oe.simPaused
      }), X(Ee, i(s));
    }), re("click", le, () => g("budget")), re("click", me, () => g("graph")), re("click", se, () => g("evaluation")), re("click", pe, () => g("demand")), re("pointerdown", Ce, (ne) => S(ne, "tax")), re("pointermove", Ce, O), re("pointerup", Ce, M), En("pointercancel", Ce, M), re("pointerdown", q, (ne) => S(ne, "speed")), re("pointermove", q, O), re("pointerup", q, M), En("pointercancel", q, M), re("click", Pe, function(...ne) {
      Eh == null ? void 0 : Eh.apply(this, ne);
    }), H(n, U), At();
  }
  un([
    "click",
    "pointerdown",
    "pointermove",
    "pointerup",
    "input"
  ]);
  const Ow = [
    {
      title: "Tools",
      rows: gc.flatMap((n) => n.tools.filter((e) => e.shortcut).map((e) => ({
        keys: e.shortcut,
        action: eh(e)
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
  var Fw = Z('<div class="help-row svelte-11f9ikf"><dt class="svelte-11f9ikf"><kbd class="svelte-11f9ikf"> </kbd></dt> <dd class="svelte-11f9ikf"> </dd></div>'), Nw = Z('<section class="help-section svelte-11f9ikf"><h3 class="svelte-11f9ikf"> </h3> <dl class="help-list svelte-11f9ikf"></dl></section>'), Dw = Z('<div class="help-backdrop svelte-11f9ikf" role="presentation"></div> <div class="help-modal svelte-11f9ikf" role="dialog" aria-labelledby="help-title" aria-modal="true"><header class="help-header svelte-11f9ikf"><h2 id="help-title" class="svelte-11f9ikf">Keyboard shortcuts</h2> <button type="button" class="help-close svelte-11f9ikf" aria-label="Close help">\xD7</button></header> <div class="help-body svelte-11f9ikf"></div> <section class="help-section help-more svelte-11f9ikf"><h3 class="svelte-11f9ikf">Read more</h3> <ul class="svelte-11f9ikf"><li><a target="_blank" rel="noopener" class="svelte-11f9ikf">Playing Micropolis</a>: this screen, its panels and keys</li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">Tutorial</a>: build a city step by step</li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">Reference</a>: every tool, window and menu</li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">Inside the simulator</a>: how the city works</li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">The whole manual</a></li> <li><a target="_blank" rel="noopener" class="svelte-11f9ikf">About Micropolis</a></li></ul></section> <p class="help-footer svelte-11f9ikf">Micropolis in WebAssembly \u2014 classic SimCity lineage, ported by Don Hopkins. <a href="https://github.com/SimHacker/MicropolisCore" target="_blank" rel="noopener noreferrer" class="svelte-11f9ikf">GitHub</a></p></div>', 1);
  function Bw(n, e) {
    Et(e, true);
    const t = be(() => $o.open);
    function r() {
      $o.open = false;
    }
    const s = Eh;
    function o(f) {
      return f.key === "?" || f.key === "/" && f.shiftKey;
    }
    Lr(() => {
      const f = (g) => {
        if (!(!i(t) && !ll())) {
          if (o(g)) {
            g.preventDefault(), g.stopImmediatePropagation(), s();
            return;
          }
          if (i(t)) {
            if (g.key === "Escape") {
              g.preventDefault(), g.stopImmediatePropagation(), r();
              return;
            }
            g.stopImmediatePropagation();
          }
        }
      };
      return window.addEventListener("keydown", f, true), () => window.removeEventListener("keydown", f, true);
    });
    var l = Hn(), u = wt(l);
    {
      var h = (f) => {
        var g = Dw(), v = wt(g), y = E(v, 2), x = A(y), T = E(A(x), 2);
        _(x);
        var m = E(x, 2);
        Ze(m, 21, () => Ow, (ae) => ae.title, (ae, se) => {
          var Se = Nw(), Q = A(Se), pe = A(Q, true);
          _(Q);
          var xe = E(Q, 2);
          Ze(xe, 21, () => i(se).rows, (Ce) => Ce.keys + Ce.action, (Ce, _e2) => {
            var q = Fw(), he = A(q), Ee = A(he), Pe = A(Ee, true);
            _(Ee), _(he);
            var ue = E(he, 2), $e = A(ue, true);
            _(ue), _(q), fe(() => {
              X(Pe, i(_e2).keys), X($e, i(_e2).action);
            }), H(Ce, q);
          }), _(xe), _(Se), fe(() => X(pe, i(se).title)), H(ae, Se);
        }), _(m);
        var k = E(m, 2), C = E(A(k), 2), S = A(C), O = A(S);
        cn(), _(S);
        var M = E(S, 2), F = A(M);
        cn(), _(M);
        var L = E(M, 2), U = A(L);
        cn(), _(L);
        var D = E(L, 2), V = A(D);
        cn(), _(D);
        var le = E(D, 2), de = A(le);
        _(le);
        var ee = E(le, 2), me = A(ee);
        _(ee), _(C), _(k), cn(2), _(y), fe((ae, se, Se, Q, pe, xe) => {
          ce(O, "href", ae), ce(F, "href", se), ce(U, "href", Se), ce(V, "href", Q), ce(de, "href", pe), ce(me, "href", xe);
        }, [
          () => Yn("/guide.html"),
          () => Yn("/manual/tutorial.html"),
          () => Yn("/manual/reference.html"),
          () => Yn("/manual/inside.html"),
          () => Yn("/manual/index.html"),
          () => Yn("/about.html")
        ]), re("click", v, r), re("click", T, r), H(f, g);
      };
      Ie(u, (f) => {
        i(t) && f(h);
      });
    }
    H(n, l), At();
  }
  un([
    "click"
  ]);
  const Tn = "center", zn = (n) => (n % 360 + 360) % 360, Tc = (n, e) => zn(Math.atan2(n, -e) * 180 / Math.PI), Ec = (n) => {
    const e = n * Math.PI / 180;
    return {
      x: Math.sin(e),
      y: -Math.cos(e)
    };
  }, os = (n, e) => {
    const t = Math.abs(zn(n) - zn(e));
    return t > 180 ? 360 - t : t;
  }, jl = 1e-9, Nh = (n, e) => n.subtend >= 360 || os(e, n.direction) <= n.subtend / 2 + jl, Dh = (n, e) => e.inner ?? n.center.radius, $w = (n, e, t) => t >= Dh(n, e) && (e.outer == null || t < e.outer);
  function Uw(n, e, t) {
    const r = Math.hypot(e, t);
    if (r < n.center.radius) return n.center.target ? Tn : null;
    const s = Tc(e, t);
    let o = null;
    for (const l of n.slices) l.enabled === false || !$w(n, l, r) || !Nh(l, s) || (!o || os(s, l.direction) < os(s, o.direction) - jl || Math.abs(os(s, l.direction) - os(s, o.direction)) <= jl && (l.ring ?? 0) < (o.ring ?? 0)) && (o = l);
    return (o == null ? void 0 : o.id) ?? null;
  }
  function Zu(n, e, t) {
    for (let r = n.length - 1; r >= 0; r--) {
      const s = n[r];
      if (e >= s.x && e < s.x + s.w && t >= s.y && t < s.y + s.h) return s.id;
    }
    return null;
  }
  function Vl(n, e, t) {
    const r = n.slices.filter((l) => l.enabled !== false);
    if (!r.length) return null;
    const s = Math.min(...r.map((l) => l.ring ?? 0));
    let o = null;
    for (const l of r) (l.ring ?? 0) !== s || !Nh(l, e) || (!o || os(e, l.direction) < os(e, o.direction)) && (o = l);
    return (o == null ? void 0 : o.id) ?? null;
  }
  function ed(n, e, t) {
    const r = Dh(n, e), s = e.outer ?? t, o = (v) => +v.toFixed(3);
    if (e.subtend >= 360) {
      const v = (y) => `M ${o(y)} 0 A ${o(y)} ${o(y)} 0 1 1 ${o(-y)} 0 A ${o(y)} ${o(y)} 0 1 1 ${o(y)} 0 Z`;
      return r > 0 ? `${v(s)} ${v(r)}` : v(s);
    }
    const l = e.direction - e.subtend / 2, u = e.direction + e.subtend / 2, h = (v, y) => {
      const x = Ec(v);
      return `${o(x.x * y)} ${o(x.y * y)}`;
    }, f = e.subtend > 180 ? 1 : 0, g = r > 0 ? `L ${h(u, r)} A ${o(r)} ${o(r)} 0 ${f} 0 ${h(l, r)}` : "L 0 0";
    return `M ${h(l, s)} A ${o(s)} ${o(s)} 0 ${f} 1 ${h(u, s)} ${g} Z`;
  }
  function Bh(n) {
    const { count: e, first: t = 0, clockwise: r = true, gap: s = 0, inner: o, outer: l, ring: u } = n;
    if (!(e >= 1)) return [];
    const h = 360 / e, f = n.prefix ?? (u ? `r${u}s` : "s");
    return Array.from({
      length: e
    }, (g, v) => {
      var _a2;
      const y = {
        id: ((_a2 = n.ids) == null ? void 0 : _a2[v]) ?? `${f}${v}`,
        direction: zn(t + (r ? 1 : -1) * v * h),
        subtend: Math.max(0, h - s)
      };
      return o !== void 0 && (y.inner = o), l !== void 0 && (y.outer = l), u !== void 0 && (y.ring = u), y;
    });
  }
  function Ww(n, e = {}) {
    const t = [
      ...n
    ].map((o) => ({
      ...o,
      direction: zn(o.direction)
    })).sort((o, l) => o.direction - l.direction), r = t.length, s = e.gap ?? 0;
    return t.map((o, l) => {
      const u = t[(l + r - 1) % r].direction, h = t[(l + 1) % r].direction, f = r === 1 ? 180 : zn(o.direction - u) / 2, g = r === 1 ? 180 : zn(h - o.direction) / 2, v = {
        id: o.id,
        direction: zn(o.direction + (g - f) / 2),
        subtend: Math.max(0, f + g - s)
      };
      return e.inner !== void 0 && (v.inner = e.inner), e.outer !== void 0 && (v.outer = e.outer), e.ring !== void 0 && (v.ring = e.ring), v;
    });
  }
  const qa = 10;
  function zw(n, e, t = false, r = {}) {
    const s = zn(n), o = Ec(s), l = s <= qa || s >= 360 - qa, u = Math.abs(s - 180) <= qa;
    if (t) {
      const T = s < 180;
      return {
        x: o.x * e,
        y: o.y * e,
        anchor: T ? "start" : "end",
        baseline: "middle",
        rotate: T ? s - 90 : s + 90,
        justify: "first",
        flow: "down"
      };
    }
    const h = {
      x: o.x * e,
      y: o.y * e,
      rotate: 0
    };
    if (l) return {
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
    const f = s < 180, g = Math.abs(s - 90) <= 22.5 || Math.abs(s - 270) <= 22.5, v = s < 90 || s > 270, y = r.justify === "away" ? g ? "middle" : v ? "bottom" : "top" : "first", x = r.flow === "away" ? f ? "right" : "left" : y === "bottom" ? "up" : "down";
    return {
      ...h,
      anchor: f ? "start" : "end",
      baseline: "middle",
      justify: y,
      flow: x
    };
  }
  function Hw(n, e, t = {}) {
    if (!n.length) return Bh({
      ...t,
      count: e.length,
      ids: e
    });
    const r = [
      ...n
    ].map((T) => ({
      ...T,
      direction: zn(T.direction)
    })).sort((T, m) => T.direction - m.direction), s = r.map((T, m) => {
      const k = r[(m + 1) % r.length], C = r.length === 1 ? 360 : zn(k.direction - T.direction) || 360;
      return {
        from: T.direction,
        size: C,
        count: 0,
        share: 0
      };
    }), o = s.reduce((T, m) => T + m.size, 0);
    for (const T of s) T.share = e.length * T.size / o, T.count = Math.floor(T.share);
    let l = e.length - s.reduce((T, m) => T + m.count, 0);
    for (const T of [
      ...s
    ].sort((m, k) => k.share - k.count - (m.share - m.count))) {
      if (l-- <= 0) break;
      T.count++;
    }
    const u = r.map((T) => ({
      ...T,
      pinned: true
    }));
    let h = 0;
    for (const T of s) for (let m = 1; m <= T.count; m++) u.push({
      id: e[h++],
      direction: zn(T.from + T.size * m / (T.count + 1)),
      pinned: false
    });
    u.sort((T, m) => T.direction - m.direction);
    const f = u.length;
    if (f === 1) return Ww(u, t);
    const g = (T) => zn(u[(T + 1) % f].direction - u[T].direction) || 360, v = u.map((T, m) => g(m) / 2), y = u.map((T, m) => g((m + f - 1) % f) / 2);
    u.forEach((T, m) => {
      if (!T.pinned) return;
      const k = Math.min(y[m], v[m]);
      y[m] = v[m] = k, v[(m + f - 1) % f] = g((m + f - 1) % f) - k, y[(m + 1) % f] = g(m) - k;
    });
    const x = t.gap ?? 0;
    return u.map((T, m) => {
      const k = T.direction - y[m], C = T.direction + v[m], S = {
        id: T.id,
        direction: zn((k + C) / 2),
        subtend: Math.max(0, C - k - x)
      };
      return t.inner !== void 0 && (S.inner = t.inner), t.outer !== void 0 && (S.outer = t.outer), t.ring !== void 0 && (S.ring = t.ring), S;
    });
  }
  function jw(n, e, t, r = {}) {
    const s = r.gap ?? 4, o = r.step ?? 2, l = r.max ?? t + 240, u = (h) => {
      const f = n.map((g) => {
        const v = h - e;
        return {
          left: g.left + g.dx * v,
          right: g.right + g.dx * v,
          top: g.top + g.dy * v,
          bottom: g.bottom + g.dy * v
        };
      });
      for (let g = 0; g < f.length; g++) for (let v = g + 1; v < f.length; v++) {
        const y = f[g], x = f[v];
        if (y.left < x.right + s && x.left < y.right + s && y.top < x.bottom + s && x.top < y.bottom + s) return true;
      }
      return false;
    };
    for (let h = t; h < l; h += o) if (!u(h)) return h;
    return l;
  }
  const Vw = 12;
  function hs(n, e = []) {
    const t = n.count ?? e.length, r = n.evenify === false ? 0 : n.evenify === "always" ? 1 / 0 : n.evenify === true || n.evenify === void 0 ? Vw : n.evenify, s = t % 2 === 1 && t + 1 <= r ? t + 1 : t, o = Bh({
      ...n,
      count: s
    }), l = {};
    return o.forEach((u, h) => {
      const f = e[h];
      f && (l[u.id] = f);
    }), {
      kind: "pie",
      label: n.label,
      shape: {
        center: n.center ?? {
          radius: 12
        },
        slices: o
      },
      items: l,
      labels: n.labels ?? {
        radius: 60
      },
      ...n.note ? {
        note: n.note
      } : {}
    };
  }
  const td = (n) => !!n && n.kind !== "linear";
  function On(n, e) {
    var _a2;
    const t = e.lastIndexOf(".");
    if (t < 0 || n.items[e]) return n.items[e];
    const r = n.items[e.slice(0, t)], s = Number(e.slice(t + 1));
    return Number.isInteger(s) ? (_a2 = r == null ? void 0 : r.list) == null ? void 0 : _a2[s] : void 0;
  }
  Object.fromEntries(Array.from({
    length: 12
  }, (n, e) => [
    String(e === 0 ? 12 : e),
    e * 30
  ]));
  const yi = "back";
  function qw(n, e, t = "Back") {
    if (n.keepShape) return n;
    const r = n.shape.slices.map((u) => n.items[u.id]).filter((u) => !!u), s = r.map((u, h) => `i${h}`), o = Hw([
      {
        id: yi,
        direction: e + 180
      }
    ], s), l = {
      [yi]: {
        label: t,
        action: yi
      }
    };
    return r.forEach((u, h) => l[s[h]] = u), {
      ...n,
      shape: {
        ...n.shape,
        slices: o
      },
      items: l
    };
  }
  const nd = {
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
  function rd(n) {
    return n ? Object.keys(nd).filter((e) => n[e]).map((e) => `${nd[e]}:${n[e]}`).join(";") : "";
  }
  const Yw = {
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
  class Gw {
    constructor(e, t = {}) {
      this.pie = e, this.phase = "closed", this.current = null, this.targets = [], this.x = 0, this.y = 0, this.movedAt = 0, this.furthest = 0, this.sx = 0, this.sy = 0, this.visible = false, this.restX = 0, this.restY = 0, this.nudged = 0, this.policy = {
        ...Yw,
        ...t
      };
    }
    get open() {
      return this.phase !== "closed";
    }
    get pulled() {
      var _a2, _b2;
      const e = this.current;
      if (e === null || e === Tn) return 0;
      const t = (_a2 = On(this.pie, e)) == null ? void 0 : _a2.pull;
      if (!t) return 1;
      const s = (((_b2 = this.pie.shape.slices.find((g) => g.id === e.split(".")[0])) == null ? void 0 : _b2.direction) ?? 0) * Math.PI / 180, o = (g, v) => g * Math.sin(s) - v * Math.cos(s), l = t.most ?? 1 / 0, [u, h] = [
        this.pullFrom(e),
        this.pie.shape.center.radius
      ], f = this.visible && Math.hypot(this.x, this.y) >= h ? o(this.x, this.y) - u : 0;
      return t.smooth ? Math.min(l, Math.max(0, 1 + f / (f > 0 ? t.step : Math.max(1, u - h)) + this.nudged / 10)) : Math.min(l, Math.max(1, 1 + Math.max(0, Math.floor(f / t.step)) + this.nudged));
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
      this.phase = "pressed", this.movedAt = e, this.visible = false, this.nudged = 0, this.x = this.y = this.sx = this.sy = this.furthest = this.restX = this.restY = 0, this.current = this.pie.shape.center.target && !this.pie.linear ? Tn : null, this.pie.linear && (this.visible = true), this.clock(e);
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
      const s = this.policy.smoothing;
      this.sx = this.sx * s + e * (1 - s), this.sy = this.sy * s + t * (1 - s);
      const o = this.current;
      this.current = this.pick(), this.current !== o && (this.nudged = 0);
    }
    aim(e, t) {
      if (this.phase === "closed") return;
      const r = this.current;
      this.current = Vl(this.pie.shape, e) ?? this.current, this.current !== r && (this.nudged = 0), this.visible = true, this.clock(t);
    }
    choices() {
      var _a2, _b2;
      const e = this.pie.shape.center.target ? [
        Tn
      ] : [];
      for (const t of this.pie.shape.slices) {
        const r = this.pie.items[t.id];
        t.enabled === false || !r || ((r.label || !((_a2 = r.list) == null ? void 0 : _a2.length)) && e.push(t.id), (_b2 = r.list) == null ? void 0 : _b2.forEach((s, o) => e.push(`${t.id}.${o}`)));
      }
      return e.filter((t) => this.choosable(t));
    }
    step(e, t) {
      if (this.phase === "closed") return;
      const r = this.choices();
      if (!r.length) return;
      const s = this.current === null ? -1 : r.indexOf(this.current);
      this.current = r[(s + e + r.length) % r.length] ?? this.current, this.nudged = 0, this.visible = true, this.clock(t);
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
      if (this.pie.linear) return Zu(this.targets, this.x, this.y);
      const e = this.pie.shape, t = () => Math.hypot(this.sx, this.sy) >= this.policy.minMotion ? Vl(e, Tc(this.sx, this.sy)) : this.current;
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
      return Zu(this.targets, this.x, this.y) ?? Uw(this.pie.shape, this.x, this.y);
    }
    choosable(e) {
      if (e === null) return false;
      if (e === Tn) return !!this.pie.shape.center.target;
      const t = On(this.pie, e);
      return t && t.list && !t.label ? false : t ? !t.disabled && (!(t.readout || t.info) || !!t.submenu) : this.policy.chooseEmpty;
    }
    release(e) {
      if (this.clock(e), this.phase === "closed") return null;
      if (this.phase === "pressed" && this.furthest <= this.policy.clickRadius && (this.current !== Tn || !this.policy.clickChoosesCenter) && this.policy.stayOpenOnClick) return this.phase = "clicked", this.visible = true, null;
      const r = this.current;
      if (this.readable(r)) return this.stayToRead(r);
      const s = r !== null && r !== Tn ? On(this.pie, r) : void 0;
      return (s == null ? void 0 : s.tap) && !s.disabled && this.pulled <= 1 ? (s.tap(e), this.phase = "clicked", this.visible = true, {
        tapped: r
      }) : (this.close(), this.choosable(r) ? {
        chosen: r
      } : {
        cancelled: true
      });
    }
    readable(e) {
      if (e === null || e === Tn) return false;
      const t = On(this.pie, e);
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
  var Xw = Z('<span class="state svelte-aa7qmt" aria-hidden="true"> </span>'), Kw = Z('<span class="mark svelte-aa7qmt" aria-hidden="true"> </span>'), Jw = Z('<span tabindex="-1"><!> <!></span>'), Qw = fr('<circle class="shadow svelte-aa7qmt"></circle>'), Zw = fr("<path></path>"), e0 = fr('<path class="lit svelte-aa7qmt"></path>'), t0 = fr('<line class="edge svelte-aa7qmt"></line>'), n0 = fr("<line></line>"), r0 = fr('<line class="notch passed svelte-aa7qmt"></line>'), s0 = Z("<div><!> <!></div>"), i0 = Z('<span class="title svelte-aa7qmt"> </span>'), o0 = Z("<span> </span>"), a0 = Z('<div role="menu"><svg width="2" height="2" viewBox="-1 -1 2 2" overflow="visible" aria-hidden="true" class="svelte-aa7qmt"><defs><radialGradient gradientUnits="userSpaceOnUse" cx="0" cy="0"><stop offset="0"></stop><stop></stop><stop></stop><stop offset="1" stop-opacity="0"></stop></radialGradient></defs><!><!><!><!><!><!><circle></circle></svg> <!> <!> <!> <span class="spoken svelte-aa7qmt" aria-live="assertive"> </span> <span class="spoken svelte-aa7qmt" aria-live="polite"> </span></div>'), l0 = fr('<svg class="virtual-pointer svelte-aa7qmt" width="13" height="20" viewBox="0 0 13 20" aria-hidden="true"><path d="M1 1 L1 16 L5 12 L8 19 L10 18 L7 11 L12 11 Z" fill="#000" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"></path></svg>'), c0 = Z("<!>  <!>", 1);
  function Wo(n, e) {
    Et(e, true);
    const t = (W, ge = _a, We = _a, dt = _a) => {
      const pt = be(() => ge().radio ? "menuitemradio" : ge().checked !== void 0 ? "menuitemcheckbox" : "menuitem");
      var tt = Jw(), Pt = A(tt);
      {
        var Nt = (Bt) => {
          var yn = Xw(), Vn = A(yn, true);
          _(yn), fe(() => X(Vn, ge().radio ? ge().checked ? "\u25C9" : "\u25CB" : ge().checked ? "\u2611" : "\u2610")), H(Bt, yn);
        };
        Ie(Pt, (Bt) => {
          i(pt) !== "menuitem" && Bt(Nt);
        });
      }
      var Yt = E(Pt, 1, true), Dt = E(Yt);
      {
        var kn = (Bt) => {
          var yn = Kw(), Vn = A(yn, true);
          _(yn), fe((Gn) => X(Vn, Gn), [
            () => k(ge())
          ]), H(Bt, yn);
        }, b = be(() => k(ge()));
        Ie(Dt, (Bt) => {
          i(b) && Bt(kn);
        });
      }
      _(tt), fe((Bt, yn) => {
        Qe(tt, 1, vr([
          "label",
          {
            entry: dt(),
            current: i(F) === We(),
            off: ge().disabled,
            readout: ge().readout,
            info: ge().info || ge().readout,
            wrap: ge().wrap
          }
        ]), "svelte-aa7qmt"), ce(tt, "role", i(pt)), ce(tt, "aria-checked", i(pt) === "menuitem" ? void 0 : !!ge().checked), Ut(tt, Bt), ce(tt, "aria-disabled", ge().disabled || void 0), ce(tt, "aria-haspopup", ge().submenu ? "menu" : void 0), ce(tt, "aria-roledescription", ge().info || ge().readout ? "information" : void 0), ce(tt, "title", ge().about), ce(tt, "data-target", We()), X(Yt, yn);
      }, [
        () => rd(ge().colors),
        () => Ct(ge(), We())
      ]), re("click", tt, () => gt(We())), H(W, tt);
    }, r = {
      pie: "\u{1F967}",
      menu: "\u2630",
      command: ""
    };
    let s = Lt(e, "pressed", 3, true), o = Lt(e, "pinned", 3, false), l = Lt(e, "policy", 19, () => ({})), u = Lt(e, "shadow", 19, () => ({})), h = Lt(e, "lock", 3, false), f = Lt(e, "backSlice", 3, false), g = Lt(e, "title", 3, true), v = Lt(e, "describe", 3, true), y = Lt(e, "edgeSlide", 3, false), x = Lt(e, "marks", 3, r), T = Lt(e, "layout", 19, () => ({})), m = null;
    const k = (W) => {
      if (!x()) return "";
      const ge = {
        ...r,
        ...x()
      };
      return W.submenu ? td(W.submenu) ? ge.pie : ge.menu : W.info || W.readout || W.disabled ? "" : ge.command;
    };
    let C = K(qt([]));
    const S = be(() => i(C).length ? i(C)[i(C).length - 1].pie : e.pie), O = be(() => i(C).length ? i(C)[i(C).length - 1].at : e.at);
    let M = {
      x: 0,
      y: 0
    }, F = K(null), L = K(false), U = K(0), D = K(0), V = 0, le = K(void 0), de = K(null);
    const ee = be(() => {
      var _a2;
      return ((_a2 = i(S).labels) == null ? void 0 : _a2.radius) ?? 60;
    }), me = be(() => i(de) && i(de).pie === i(S) ? i(de).radius : i(ee)), ae = be(() => e.radius ?? i(me) + 44), se = be(() => i(S).shape.center.radius), Se = be(() => e.edge ?? i(se) + Math.max(12, (i(me) - i(se)) * 0.55)), Q = be(() => u().radius ?? i(me) + 64), pe = be(() => i(Q) + 96), xe = be(() => u().opacity ?? 0.72), Ce = be(() => i(xe) * 0.55), _e2 = be(() => i(S).linear ? 4 : 10), q = be(() => !!i(S).linear), he = 96;
    let Ee = K(qt({
      top: -(i(me) + 24),
      bottom: i(me) + 24
    }));
    const Pe = (W, ge) => {
      const We = W * Math.PI / 180;
      return {
        x: +(Math.sin(We) * ge).toFixed(3),
        y: +(-Math.cos(We) * ge).toFixed(3)
      };
    }, ue = be(() => i(S).shape.slices.length < 2 ? [] : i(S).shape.slices.map((W) => W.direction - W.subtend / 2)), $e = be(() => i(F) && i(F) !== Tn ? i(S).shape.slices.find((W) => (W.id === i(F) || i(F).startsWith(`${W.id}.`)) && !!i(S).items[W.id]) : void 0), Ge = `pie-shadow-${Math.random().toString(36).slice(2, 9)}`, Ye = {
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
    let ne = null;
    function $(W, ge) {
      ne && ne.item !== W && ie(), !(!(W == null ? void 0 : W.preview) || W.disabled || (ne == null ? void 0 : ne.n) === ge) && (ne = {
        item: W,
        n: ge
      }, W.preview(ge));
    }
    function ie() {
      var _a2, _b2;
      const W = ne;
      ne = null, (_b2 = W == null ? void 0 : (_a2 = W.item).preview) == null ? void 0 : _b2.call(_a2, null);
    }
    function Y() {
      var _a2;
      if (m) {
        if (R(U, m.pulled, true), m.open) {
          const W = m.current && m.current !== Tn ? On(i(S), m.current) : void 0;
          (W == null ? void 0 : W.pull) && R(D, m.pullFrom(m.current), true), $(W, i(U));
        }
        m.current !== i(F) && (R(F, m.current, true), (_a2 = e.onhighlight) == null ? void 0 : _a2.call(e, i(F), i(F) ? On(i(S), i(F)) : void 0)), R(L, o() || m.visible, true);
      }
    }
    function Ne(W, ge = false) {
      var _a2, _b2;
      if (Y(), !!W) {
        if ("read" in W) {
          xt(W.read);
          return;
        }
        if (!("tapped" in W)) {
          if ("cancelled" in W && !ge && i(C).length && (W = {
            chosen: yi
          }), "chosen" in W) {
            const We = W.chosen, dt = We === Tn ? void 0 : On(i(S), We);
            if ((dt == null ? void 0 : dt.preview) && ((ne == null ? void 0 : ne.item) !== dt && $(dt, 1), ne = null), We === yi && i(C).length) {
              R(C, i(C).slice(0, -1).map((pt, tt, Pt) => tt === Pt.length - 1 ? {
                ...pt,
                at: {
                  ...M
                }
              } : pt), true), i(C).length || R(De, {
                ...M
              }, true), _t2(false);
              return;
            }
            if (dt && td(dt.submenu)) {
              const pt = i(S).shape.slices.find((tt) => tt.id === We.split(".")[0]);
              R(C, [
                ...i(C),
                {
                  pie: f() ? qw(dt.submenu, (pt == null ? void 0 : pt.direction) ?? 0) : dt.submenu,
                  at: {
                    ...M
                  }
                }
              ], true), _t2(false);
              return;
            }
            kt(), R(C, [], true), st(), (_a2 = e.onchoose) == null ? void 0 : _a2.call(e, We, dt);
            return;
          }
          kt(), R(C, [], true), st(), (_b2 = e.oncancel) == null ? void 0 : _b2.call(e);
        }
      }
    }
    let De = K(null);
    const lt = be(() => i(De) ?? e.at);
    let te = K(qt({
      x: 0,
      y: 0
    }));
    const we = be(() => {
      const W = (i(C).length ? i(O) : i(lt)) ?? e.at;
      return W ? {
        x: W.x + i(te).x,
        y: W.y + i(te).y
      } : null;
    });
    let G = K(null), Xe = false, Ue = false;
    const je = () => typeof document < "u" && !!document.pointerLockElement;
    function et() {
      var _a2, _b2;
      if (je() || typeof document > "u") return;
      const W = document.documentElement;
      try {
        const ge = (_a2 = W.requestPointerLock) == null ? void 0 : _a2.call(W);
        Ue = true, (_b2 = ge == null ? void 0 : ge.catch) == null ? void 0 : _b2.call(ge, () => Ue = false);
      } catch {
        Ue = false;
      }
    }
    function st() {
      Ue && (Ue = false, typeof document < "u" && document.pointerLockElement === document.documentElement && document.exitPointerLock());
    }
    function J() {
      const W = i(we);
      m && W && je() && R(G, {
        x: W.x + m.x,
        y: W.y + m.y
      }, true);
    }
    mt(() => (i(we), br(J), document.addEventListener("pointerlockchange", J), () => document.removeEventListener("pointerlockchange", J)));
    function ye(W) {
      M = {
        x: W.clientX,
        y: W.clientY
      };
      const ge = i(we);
      if (W.clientX, W.clientY, !m || !ge) return;
      const We = !!document.pointerLockElement;
      We ? m.motion(W.movementX, W.movementY, W.timeStamp) : m.pointer(W.clientX - ge.x, W.clientY - ge.y, W.timeStamp), R(G, We ? {
        x: ge.x + m.x,
        y: ge.y + m.y
      } : null, true), Y();
    }
    function Te(W) {
      !m || o() || (W.preventDefault(), W.stopPropagation());
    }
    function Be() {
      const W = (dt) => {
        dt.preventDefault(), dt.stopPropagation(), ge();
      }, ge = () => {
        window.removeEventListener("click", W, true), clearTimeout(We);
      };
      window.addEventListener("click", W, true);
      const We = setTimeout(ge, 400);
    }
    function Ke(W) {
      !m || o() || (W.preventDefault(), W.stopPropagation(), m.press(W.timeStamp), Y());
    }
    function ut(W) {
      !m || o() || (W.preventDefault(), W.stopPropagation(), Xe = false, je() || R(G, null), Ne(m.release(W.timeStamp)), m || Be());
    }
    const Ae = /* @__PURE__ */ new Set(), Oe = {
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
    function Je(W) {
      Ae.delete(W.key);
    }
    function Ot(W) {
      var _a2, _b2;
      if (!m) return;
      if (W.key === "Escape") {
        W.preventDefault(), Ne(m.cancel(), true);
        return;
      }
      if (Oe[W.key] && i(q)) {
        W.preventDefault(), W.stopPropagation(), m.step(W.key === "ArrowDown" || W.key === "ArrowRight" ? 1 : -1, W.timeStamp), Y();
        return;
      }
      if (Oe[W.key]) {
        W.preventDefault(), W.stopPropagation(), Ae.add(W.key);
        let dt = 0, pt = 0;
        for (const tt of Ae) dt += Oe[tt][0], pt += Oe[tt][1];
        (dt || pt) && m.aim(Tc(dt, pt), W.timeStamp), Y();
        return;
      }
      if (W.key === "Tab") {
        W.preventDefault(), W.stopPropagation(), m.step(W.shiftKey ? -1 : 1, W.timeStamp), Y();
        return;
      }
      if (W.key === "Enter" || W.key === " ") {
        W.preventDefault(), W.stopPropagation(), Ne(m.choose(W.timeStamp), true);
        return;
      }
      if ((W.key === "+" || W.key === "=" || W.key === "-") && i(F) && ((_a2 = On(i(S), i(F))) == null ? void 0 : _a2.pull)) {
        W.preventDefault(), W.stopPropagation(), m.nudge(W.key === "-" ? -1 : 1), Y();
        return;
      }
      const ge = Ye[W.code];
      if (ge === void 0) return;
      W.preventDefault();
      const We = ge === "center" ? i(S).shape.center.target ? Tn : null : Vl(i(S).shape, ge);
      We && (We === Tn || i(S).items[We] && !((_b2 = i(S).items[We]) == null ? void 0 : _b2.disabled)) && Ne({
        chosen: We
      });
    }
    function ot() {
      m && (m.tick(performance.now()), Y(), i(L) || (V = requestAnimationFrame(ot)));
    }
    function _t2(W = s()) {
      if (kt(), !e.at) return;
      R(te, {
        x: 0,
        y: 0
      }, true), R(G, null), i(C).length || i(De) ? {
        ...M
      } : {
        ...e.at
      }, m = new Gw(i(S), l());
      const ge = performance.now();
      Xe = W && !o(), Xe && !i(C).length && !i(De) && ({
        ...e.at
      }, h() && et()), W && !o() ? m.press(ge) : m.openClicked(ge), Y(), J(), window.addEventListener("pointermove", ye, true), window.addEventListener("pointerdown", Ke, true), window.addEventListener("pointerup", ut, true), window.addEventListener("keydown", Ot, true), window.addEventListener("keyup", Je, true);
      for (const We of [
        "mousedown",
        "mouseup",
        "click",
        "auxclick",
        "contextmenu"
      ]) window.addEventListener(We, Te, true);
      i(L) || (V = requestAnimationFrame(ot));
    }
    function kt() {
      if (ie(), m = null, R(F, null), R(U, 0), R(L, false), !(typeof window > "u")) {
        cancelAnimationFrame(V), window.removeEventListener("pointermove", ye, true), window.removeEventListener("pointerdown", Ke, true), window.removeEventListener("pointerup", ut, true), window.removeEventListener("keydown", Ot, true), window.removeEventListener("keyup", Je, true);
        for (const W of [
          "mousedown",
          "mouseup",
          "click",
          "auxclick",
          "contextmenu"
        ]) window.removeEventListener(W, Te, true);
        Ae.clear();
      }
    }
    mt(() => (e.at, e.pie, o(), br(() => {
      R(C, [], true), R(De, null), _t2();
    }), () => br(kt))), sc(() => {
      kt(), st();
    }), mt(() => {
      if (!i(L) || !i(le) || !e.at) return;
      const W = i(le), ge = i(we) ?? e.at, We = i(me), dt = requestAnimationFrame(() => {
        var _a2, _b2;
        if (!m) return;
        const pt = (_a2 = i(S).labels) == null ? void 0 : _a2.fit;
        if (pt && !i(q)) {
          const Pt = [
            ...W.querySelectorAll(".group[data-dir]")
          ].map((Dt) => {
            const kn = Dt.getBoundingClientRect(), b = Ec(Number(Dt.dataset.dir));
            return {
              left: kn.left - ge.x,
              right: kn.right - ge.x,
              top: kn.top - ge.y,
              bottom: kn.bottom - ge.y,
              dx: b.x,
              dy: b.y
            };
          }), Nt = typeof pt == "object" ? pt : {}, Yt = jw(Pt, We, i(ee), Nt);
          if (Yt !== We) {
            R(de, {
              pie: i(S),
              radius: Yt
            });
            return;
          }
        }
        const tt = [
          ...W.querySelectorAll(".group")
        ].map((Pt) => Pt.getBoundingClientRect());
        if (tt.length) {
          const Pt = i(q) ? -1 / 0 : i(Se), Nt = Math.round(Math.min(-Pt, ...tt.map((Dt) => Dt.top - ge.y))), Yt = Math.round(Math.max(Pt, ...tt.map((Dt) => Dt.bottom - ge.y)));
          (Nt !== i(Ee).top || Yt !== i(Ee).bottom) && R(Ee, {
            top: Nt,
            bottom: Yt
          }, true);
        }
        if (tt.length && !i(te).x && !i(te).y && !Wt && typeof innerWidth == "number") {
          const Nt = (_b2 = W.querySelector(".title")) == null ? void 0 : _b2.getBoundingClientRect(), Dt = v() && (!!i(S).note || Object.values(i(S).items).some((wn) => wn == null ? void 0 : wn.about)) ? [
            ...tt,
            {
              left: ge.x,
              right: ge.x,
              top: ge.y + i(Ee).bottom + i(_e2),
              bottom: ge.y + i(Ee).bottom + i(_e2) + he
            }
          ] : [
            ...tt
          ];
          Nt && Dt.push({
            left: ge.x - Nt.width / 2,
            right: ge.x + Nt.width / 2,
            top: ge.y + i(Ee).top - i(_e2) - Nt.height,
            bottom: ge.y + i(Ee).top - i(_e2)
          });
          const kn = Math.min(...Dt.map((wn) => wn.left)), b = Math.max(...Dt.map((wn) => wn.right)), Bt = Math.min(...Dt.map((wn) => wn.top)), yn = Math.max(...Dt.map((wn) => wn.bottom)), Vn = kn < 4 ? 4 - kn : b > innerWidth - 4 ? innerWidth - 4 - b : 0, Gn = Bt < 4 ? 4 - Bt : yn > innerHeight - 4 ? innerHeight - 4 - yn : 0;
          if (Vn || Gn) {
            const wn = {
              x: Math.round(Vn),
              y: Math.round(Gn)
            };
            y() ? qe(wn) : R(te, wn, true);
            return;
          }
        }
        m.targets = [
          ...W.querySelectorAll("[data-target]")
        ].map((Pt) => {
          const Nt = Pt.getBoundingClientRect();
          return {
            id: Pt.dataset.target ?? "",
            x: Nt.left - ge.x,
            y: Nt.top - ge.y,
            w: Nt.width,
            h: Nt.height
          };
        });
      });
      return () => cancelAnimationFrame(dt);
    });
    let Wt = false;
    function qe(W) {
      Wt = true;
      const ge = performance.now(), We = 180, dt = (pt) => {
        const tt = Math.min(1, (pt - ge) / We), Pt = 1 - (1 - tt) ** 3;
        R(te, {
          x: Math.round(W.x * Pt),
          y: Math.round(W.y * Pt)
        }, true);
        const Nt = i(we);
        m && Nt && je() && R(G, {
          x: Nt.x + m.x,
          y: Nt.y + m.y
        }, true), tt < 1 && m ? requestAnimationFrame(dt) : Wt = false;
      };
      requestAnimationFrame(dt);
    }
    const Ct = (W, ge) => {
      var _a2;
      return ((_a2 = W == null ? void 0 : W.pull) == null ? void 0 : _a2.text) && i(F) === ge && i(U) ? W.pull.text(i(U)) : W == null ? void 0 : W.label;
    }, Rt = be(() => {
      const W = i(F) && i(F) !== Tn ? On(i(S), i(F)) : void 0, ge = (W == null ? void 0 : W.pull) && i(S).shape.slices.find((pt) => {
        var _a2;
        return pt.id === ((_a2 = i(F)) == null ? void 0 : _a2.split(".")[0]);
      });
      if (!(W == null ? void 0 : W.pull) || !ge) return [];
      const { step: We, most: dt = 1 / 0 } = W.pull;
      return Array.from({
        length: Math.max(0, Math.min(dt, Math.floor(i(U)) + Math.ceil(120 / We), 400) - 1)
      }, (pt, tt) => {
        const Pt = Pe(ge.direction, i(D) + (tt + 1) * We), [Nt, Yt] = [
          Pe(ge.direction + 90, 1).x,
          Pe(ge.direction + 90, 1).y
        ], Dt = (tt + 2) % 10 && We < 10 ? 4 : 9;
        return {
          x1: Pt.x - Nt * Dt,
          y1: Pt.y - Yt * Dt,
          x2: Pt.x + Nt * Dt,
          y2: Pt.y + Yt * Dt,
          passed: tt + 2 <= i(U)
        };
      });
    }), Mt = be(() => {
      var _a2;
      const W = i(F) && i(F) !== Tn ? On(i(S), i(F)) : void 0, ge = ((_a2 = W == null ? void 0 : W.pull) == null ? void 0 : _a2.smooth) && i(S).shape.slices.find((We) => {
        var _a3;
        return We.id === ((_a3 = i(F)) == null ? void 0 : _a3.split(".")[0]);
      });
      return !(W == null ? void 0 : W.pull) || !ge ? null : {
        a: Pe(ge.direction, i(se)),
        b: Pe(ge.direction, i(U) <= 1 ? i(se) + (i(D) - i(se)) * i(U) : i(D) + (i(U) - 1) * W.pull.step)
      };
    });
    let it = K(null), Ft = K(0);
    mt(() => {
      i(dn), i(we), i(te);
      const W = i(it);
      if (!W || typeof innerWidth != "number") return;
      const ge = requestAnimationFrame(() => {
        const We = W.getBoundingClientRect(), dt = 4, pt = We.left - i(Ft), tt = We.right - i(Ft);
        R(Ft, pt < dt ? dt - pt : tt > innerWidth - dt ? innerWidth - dt - tt : 0, true);
      });
      return () => cancelAnimationFrame(ge);
    });
    const pn = be(() => {
      var _a2;
      return i(F) && i(F) !== Tn ? ((_a2 = On(i(S), i(F))) == null ? void 0 : _a2.about) ?? "" : "";
    }), dn = be(() => i(pn) || (i(F) ? "" : i(S).note ?? ""));
    function gt(W) {
      var _a2;
      const ge = On(i(S), W);
      !o() || !ge || ge.disabled || ((ge.info || ge.readout) && !ge.submenu ? xt(W) : (_a2 = e.onchoose) == null ? void 0 : _a2.call(e, W, ge));
    }
    function yt(W) {
      const ge = {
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
      }[W.anchor], We = {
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
      }[W.justify], pt = W.flow === "up" || W.flow === "down" ? {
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
        translate: `${ge[0]} ${We[0]}`,
        origin: `${ge[1]} ${We[1]}`,
        align: pt
      };
    }
    const ze = (W) => (W ?? "").replace(/\s*\n\s*/g, " "), Re = (W) => W ? W.submenu ? ", submenu" : W.info || W.readout ? ", information" : W.disabled ? ", unavailable" : W.radio || W.checked !== void 0 ? W.checked ? ", checked" : ", not checked" : "" : "";
    let ft = K("");
    function xt(W) {
      var _a2;
      const ge = On(i(S), W), We = [
        ze(ge == null ? void 0 : ge.label),
        ge == null ? void 0 : ge.about
      ].filter(Boolean).join(". ");
      R(ft, i(ft) === We ? `${We} ` : We, true), (_a2 = e.onread) == null ? void 0 : _a2.call(e, W, ge);
    }
    var zt = c0(), Bn = wt(zt);
    {
      var jn = (W) => {
        const ge = be(() => i(we) ?? e.at);
        var We = a0();
        let dt;
        var pt = A(We), tt = A(pt), Pt = A(tt), Nt = A(Pt);
        Ut(Nt, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var Yt = E(Nt);
        Ut(Yt, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var Dt = E(Yt);
        Ut(Dt, "", {}, {
          "stop-color": "var(--pie-shadow)"
        });
        var kn = E(Dt);
        Ut(kn, "", {}, {
          "stop-color": "var(--pie-shadow)"
        }), _(Pt), _(tt);
        var b = E(tt);
        {
          var Bt = (j) => {
            var ve = Qw();
            fe(() => {
              ce(ve, "r", i(pe)), ce(ve, "fill", `url(#${Ge})`);
            }), H(j, ve);
          };
          Ie(b, (j) => {
            i(q) || j(Bt);
          });
        }
        var yn = E(b);
        {
          var Vn = (j) => {
            var ve = Hn(), Me = wt(ve);
            Ze(Me, 17, () => i(S).shape.slices, (at) => at.id, (at, nt) => {
              const Gt = be(() => i(S).items[i(nt).id]);
              var Tt = Zw();
              fe((Xt) => {
                var _a2;
                ce(Tt, "d", Xt), ce(Tt, "data-slot", i(nt).id), Qe(Tt, 0, vr([
                  "hit",
                  {
                    off: !i(Gt) || i(nt).enabled === false || ((_a2 = i(Gt)) == null ? void 0 : _a2.disabled)
                  }
                ]), "svelte-aa7qmt");
              }, [
                () => ed(i(S).shape, i(nt), i(ae))
              ]), re("click", Tt, () => gt(i(nt).id)), H(at, Tt);
            }), H(j, ve);
          };
          Ie(yn, (j) => {
            o() && !i(q) && j(Vn);
          });
        }
        var Gn = E(yn);
        {
          var wn = (j) => {
            var ve = e0();
            fe((Me) => ce(ve, "d", Me), [
              () => ed(i(S).shape, i($e), i(Se))
            ]), H(j, ve);
          };
          Ie(Gn, (j) => {
            i($e) && !i(q) && j(wn);
          });
        }
        var nn = E(Gn);
        Ze(nn, 17, () => i(q) ? [] : i(ue), di, (j, ve) => {
          const Me = be(() => Pe(i(ve), i(se))), at = be(() => Pe(i(ve), i(Se)));
          var nt = t0();
          fe(() => {
            ce(nt, "x1", i(Me).x), ce(nt, "y1", i(Me).y), ce(nt, "x2", i(at).x), ce(nt, "y2", i(at).y);
          }), H(j, nt);
        });
        var Xn = E(nn);
        Ze(Xn, 17, () => i(Rt), di, (j, ve) => {
          var Me = n0();
          fe(() => {
            ce(Me, "x1", i(ve).x1), ce(Me, "y1", i(ve).y1), ce(Me, "x2", i(ve).x2), ce(Me, "y2", i(ve).y2), Qe(Me, 0, vr([
              "notch",
              {
                passed: i(ve).passed
              }
            ]), "svelte-aa7qmt");
          }), H(j, Me);
        });
        var In = E(Xn);
        {
          var Or = (j) => {
            var ve = r0();
            fe(() => {
              ce(ve, "x1", i(Mt).a.x), ce(ve, "y1", i(Mt).a.y), ce(ve, "x2", i(Mt).b.x), ce(ve, "y2", i(Mt).b.y);
            }), H(j, ve);
          };
          Ie(In, (j) => {
            i(Mt) && j(Or);
          });
        }
        var mr = E(In);
        _(pt);
        var ht = E(pt, 2);
        Ze(ht, 17, () => i(S).shape.slices, (j) => j.id, (j, ve) => {
          const Me = be(() => i(S).items[i(ve).id]);
          var at = Hn(), nt = wt(at);
          {
            var Gt = (Tt) => {
              const Xt = be(() => {
                var _a2;
                return zw(i(ve).direction, i(me), (_a2 = i(S).labels) == null ? void 0 : _a2.rotate, {
                  ...T(),
                  ...i(S).labels,
                  ...i(Me).layout
                });
              }), Kt = be(() => yt(i(Xt)));
              var Pn = s0();
              let an;
              var An = A(Pn);
              {
                var Jn = (or) => {
                  t(or, () => i(Me), () => i(ve).id, () => false);
                };
                Ie(An, (or) => {
                  i(Me).label && or(Jn);
                });
              }
              var Wi = E(An, 2);
              Ze(Wi, 17, () => i(Me).list ?? [], di, (or, ca, gs) => {
                t(or, () => i(ca), () => `${i(ve).id}.${gs}`, () => true);
              }), _(Pn), fe(() => {
                Qe(Pn, 1, vr([
                  "group",
                  `flow-${i(Xt).flow}`
                ]), "svelte-aa7qmt"), ce(Pn, "data-dir", i(ve).direction), an = Ut(Pn, "", an, {
                  left: `${i(Xt).x ?? ""}px`,
                  top: `${i(Xt).y ?? ""}px`,
                  translate: i(Kt).translate,
                  "transform-origin": i(Kt).origin,
                  "align-items": i(q) ? "stretch" : i(Kt).align,
                  transform: i(Xt).rotate ? `rotate(${i(Xt).rotate}deg)` : void 0
                });
              }), H(Tt, Pn);
            };
            Ie(nt, (Tt) => {
              var _a2;
              i(Me) && (i(Me).label || ((_a2 = i(Me).list) == null ? void 0 : _a2.length)) && Tt(Gt);
            });
          }
          H(j, at);
        });
        var Xr = E(ht, 2);
        {
          var Sn = (j) => {
            var ve = i0();
            let Me;
            var at = A(ve, true);
            _(ve), fe(() => {
              Me = Ut(ve, "", Me, {
                "--t": `${i(Ee).top - i(_e2)}px`
              }), X(at, i(S).label);
            }), H(j, ve);
          };
          Ie(Xr, (j) => {
            g() && i(S).label && j(Sn);
          });
        }
        var Kr = E(Xr, 2);
        {
          var Kn = (j) => {
            var ve = o0();
            let Me;
            var at = A(ve, true);
            _(ve), hn(ve, (nt) => R(it, nt), () => i(it)), fe(() => {
              Qe(ve, 1, vr([
                "about",
                {
                  note: !i(pn)
                }
              ]), "svelte-aa7qmt"), Me = Ut(ve, "", Me, {
                "--d": `${i(Ee).bottom + i(_e2)}px`,
                "--dw": "416px",
                "--dh": "96px",
                "--ds": `${i(Ft) ?? ""}px`
              }), X(at, i(dn));
            }), H(j, ve);
          };
          Ie(Kr, (j) => {
            v() && i(dn) && j(Kn);
          });
        }
        var _r = E(Kr, 2), Xs = A(_r, true);
        _(_r);
        var ms = E(_r, 2), N = A(ms, true);
        _(ms), _(We), hn(We, (j) => R(le, j), () => i(le)), fe((j, ve) => {
          Qe(We, 1, vr([
            "pie",
            {
              pinned: o(),
              linear: i(q)
            }
          ]), "svelte-aa7qmt"), dt = Ut(We, j, dt, {
            left: `${i(ge).x ?? ""}px`,
            top: `${i(ge).y ?? ""}px`
          }), ce(We, "aria-label", i(S).label ?? "Pie menu"), ce(Pt, "id", Ge), ce(Pt, "r", i(pe)), ce(Nt, "stop-opacity", i(Ce)), ce(Yt, "offset", 0.55 * i(me) / i(pe)), ce(Yt, "stop-opacity", i(Ce)), ce(Dt, "offset", i(Q) / i(pe)), ce(Dt, "stop-opacity", i(xe)), ce(mr, "r", i(q) ? 0 : i(se)), Qe(mr, 0, vr([
            "center",
            {
              current: i(F) === Tn,
              target: i(S).shape.center.target
            }
          ]), "svelte-aa7qmt"), X(Xs, ve), X(N, i(ft));
        }, [
          () => rd({
            ...e.colors,
            ...i(S).colors
          }),
          () => i(F) === Tn ? "Centre" : i(F) ? `${ze(Ct(On(i(S), i(F)), i(F)))}${Re(On(i(S), i(F)))}${i(pn) ? `. ${i(pn)}` : ""}` : ""
        ]), H(W, We);
      };
      Ie(Bn, (W) => {
        e.at && i(L) && W(jn);
      });
    }
    var Ir = E(Bn, 2);
    {
      var ir = (W) => {
        var ge = l0();
        let We;
        fe(() => We = Ut(ge, "", We, {
          left: `${i(G).x ?? ""}px`,
          top: `${i(G).y ?? ""}px`
        })), H(W, ge);
      };
      Ie(Ir, (W) => {
        i(G) && W(ir);
      });
    }
    H(n, zt), At();
  }
  un([
    "click"
  ]);
  var u0 = fr('<rect height="1"></rect>'), d0 = fr('<svg class="svg-pointer svelte-psqoir" data-part="pointer" aria-hidden="true" shape-rendering="crispEdges"></svg>');
  function h0(n, e) {
    Et(e, true);
    let t = Lt(e, "hotX", 3, 0), r = Lt(e, "hotY", 3, 0), s = Lt(e, "at", 19, () => ({
      x: 0,
      y: 0
    })), o = Lt(e, "scale", 3, 1), l = Lt(e, "dark", 3, "#000"), u = Lt(e, "light", 3, "#fff"), h = K(qt(s().x)), f = K(qt(s().y));
    const g = be(() => {
      const m = [];
      return e.rows.forEach((k, C) => {
        let S = 0;
        for (; S < k.length; ) {
          const O = k[S];
          if (O !== "X" && O !== ".") {
            S++;
            continue;
          }
          let M = S;
          for (; M < k.length && k[M] === O; ) M++;
          m.push({
            x: S,
            y: C,
            w: M - S,
            dark: O === "X"
          }), S = M;
        }
      }), m;
    }), v = be(() => Math.max(...e.rows.map((m) => m.length)));
    function y(m) {
      R(h, m.clientX, true), R(f, m.clientY, true);
    }
    var x = d0();
    En("pointermove", Yr, y), En("pointerdown", Yr, y);
    let T;
    Ze(x, 21, () => i(g), di, (m, k) => {
      var C = u0();
      fe(() => {
        ce(C, "x", i(k).x), ce(C, "y", i(k).y), ce(C, "width", i(k).w), ce(C, "fill", i(k).dark ? l() : u());
      }), H(m, C);
    }), _(x), fe(() => {
      ce(x, "width", i(v) * o()), ce(x, "height", e.rows.length * o()), ce(x, "viewBox", `0 0 ${i(v) ?? ""} ${e.rows.length ?? ""}`), T = Ut(x, "", T, {
        left: `${i(h) - t() * o()}px`,
        top: `${i(f) - r() * o()}px`
      });
    }), H(n, x), At();
  }
  const sd = {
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
  function Nr(n) {
    const e = Ri[n];
    return {
      label: e.label,
      about: e.disabled ? [
        `${e.label}: not ready yet`,
        sd[n]
      ].filter(Boolean).join(`
`) : [
        `${e.label}, ${yc(e)}`,
        sd[n]
      ].filter(Boolean).join(`
`),
      action: n,
      ...e.disabled ? {
        disabled: true
      } : {}
    };
  }
  const Ya = (n) => ((90 - n) % 360 + 360) % 360;
  function f0() {
    const n = hs({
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
    ].map(Nr)), e = hs({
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
    ].map(Nr));
    return hs({
      count: 8,
      first: Ya(0),
      clockwise: false,
      label: "Tools",
      note: `Every tool, around the pointer:
point at one and let go,
or flick without looking`
    }, [
      Nr("road"),
      Nr("bulldoze"),
      {
        label: "Zone",
        about: "Zones, police, fire, query",
        submenu: n
      },
      Nr("wire"),
      Nr("rail"),
      Nr("chalk"),
      {
        label: "Build",
        about: "Power, ports, stadium, park",
        submenu: e
      },
      Nr("eraser")
    ]);
  }
  var p0 = Z('<div class="instant-tip svelte-g597px" role="tooltip"> </div>');
  function m0(n, e) {
    Et(e, true);
    let t = K(null), r = K(0), s = K(0);
    mt(() => {
      if (Cn.text, Cn.x, Cn.y, !i(t) || !Cn.text) return;
      const h = i(t).getBoundingClientRect();
      R(r, Math.max(6, Math.min(innerWidth - h.width - 6, Cn.x - h.width / 2)), true), R(s, Cn.y + h.height > innerHeight - 6 ? Math.max(6, Cn.below - h.height - 6) : Cn.y, true);
    });
    var o = Hn(), l = wt(o);
    {
      var u = (h) => {
        var f = p0();
        let g;
        var v = A(f, true);
        _(f), hn(f, (y) => R(t, y), () => i(t)), fe(() => {
          g = Ut(f, "", g, {
            left: `${i(r) ?? ""}px`,
            top: `${i(s) ?? ""}px`
          }), X(v, Cn.text);
        }), H(h, f);
      };
      Ie(l, (h) => {
        Cn.text && h(u);
      });
    }
    H(n, o), At();
  }
  const Vr = qt({
    open: 0,
    x: 0,
    y: 0
  });
  if (typeof window < "u") {
    const n = (e) => {
      Vr.x = e.clientX, Vr.y = e.clientY;
    };
    addEventListener("pointermove", n, {
      capture: true,
      passive: true
    }), addEventListener("pointerdown", n, {
      capture: true,
      passive: true
    });
  }
  function zo() {
    return br(() => Vr.open++), () => {
      br(() => Vr.open = Math.max(0, Vr.open - 1));
    };
  }
  const Ho = typeof location > "u" ? false : new URLSearchParams(location.search).get("lock") === "1", g0 = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  }), $h = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  }), Ur = (n) => (n < 0 ? "-$" : "$") + g0.format(Math.abs(n)), bi = (n) => $h.format(n), id = (n) => (n > 0 ? "+" : "") + $h.format(n), v0 = [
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
  ], Ac = (n, e) => `${v0[n] ?? ""} ${e}`;
  var y0 = Z('<p class="waiting svelte-16u5g1o" role="status">The year is waiting for its budget.</p>'), b0 = Z('<div class="service indent svelte-16u5g1o"><label class="slider svelte-16u5g1o"><span class="name svelte-16u5g1o"> </span> <input type="range" min="0" max="100" step="1" class="svelte-16u5g1o"/> <span class="num svelte-16u5g1o"> </span></label> <div class="detail svelte-16u5g1o"> </div></div>'), w0 = Z('<button type="button" class="svelte-16u5g1o">Cancel</button>'), _0 = Z('<div data-panel-body="budget"><!> <section class="group"><h3 class="group-title">Taxes</h3> <label class="slider indent svelte-16u5g1o"><span class="name svelte-16u5g1o">Tax rate:</span> <input type="range" min="0" max="20" step="1" class="svelte-16u5g1o"/> <span class="num svelte-16u5g1o"> </span></label></section> <section class="group"><h3 class="group-title">Funding</h3> <!></section> <section class="group"><h3 class="group-title">This year</h3> <dl class="rows"><dt>Taxes collected</dt> <dd> </dd> <dt>Cash flow</dt> <dd> </dd> <dt>Previous funds</dt> <dd> </dd> <dt>Current funds</dt> <dd> </dd></dl></section> <div class="controls svelte-16u5g1o"><label class="check svelte-16u5g1o"><input type="checkbox"/> Auto-budget</label> <label class="check svelte-16u5g1o"><input type="checkbox"/> Pause</label></div> <div class="actions svelte-16u5g1o"><!> <button type="button" class="continue svelte-16u5g1o"> </button></div></div>');
  function k0(n, e) {
    Et(e, true);
    const t = be(Sw), r = be(() => oe.simPaused), s = () => void tn.dispatch("sim.toggle-pause", {
      source: "panel"
    });
    function o() {
      i(t).waiting && Fh(), oe.simPaused && s();
    }
    var l = _0(), u = A(l);
    {
      var h = (_e2) => {
        var q = y0();
        H(_e2, q);
      };
      Ie(u, (_e2) => {
        i(t).waiting && _e2(h);
      });
    }
    var f = E(u, 2), g = E(A(f), 2), v = E(A(g), 2);
    It(v);
    var y = E(v, 2), x = A(y);
    _(y), _(g), _(f);
    var T = E(f, 2), m = E(A(T), 2);
    Ze(m, 16, () => Ih, (_e2) => _e2, (_e2, q) => {
      const he = be(() => i(t)[q]);
      var Ee = b0(), Pe = A(Ee), ue = A(Pe), $e = A(ue);
      _(ue);
      var Ge = E(ue, 2);
      It(Ge);
      var Ye = E(Ge, 2), ne = A(Ye);
      _(Ye), _(Pe);
      var $ = E(Pe, 2), ie = A($);
      _($), _(Ee), fe((Y, Ne, De, lt) => {
        X($e, `${kw[q] ?? ""}:`), Rn(Ge, Y), X(ne, `${Ne ?? ""}%`), X(ie, `${De ?? ""} of ${lt ?? ""} requested`);
      }, [
        () => Math.round(i(he).percent * 100),
        () => Math.round(i(he).percent * 100),
        () => Ur(i(he).granted),
        () => Ur(i(he).requested)
      ]), re("input", Ge, (Y) => Oh(q, Number(Y.currentTarget.value) / 100)), H(_e2, Ee);
    }), _(T);
    var k = E(T, 2), C = E(A(k), 2), S = E(A(C), 2), O = A(S, true);
    _(S);
    var M = E(S, 4);
    let F;
    var L = A(M, true);
    _(M);
    var U = E(M, 4), D = A(U, true);
    _(U);
    var V = E(U, 4), le = A(V, true);
    _(V), _(C), _(k);
    var de = E(k, 2), ee = A(de), me = A(ee);
    It(me), cn(), _(ee);
    var ae = E(ee, 2), se = A(ae);
    It(se), cn(), _(ae), _(de);
    var Se = E(de, 2), Q = A(Se);
    {
      var pe = (_e2) => {
        var q = w0();
        re("click", q, function(...he) {
          Ew == null ? void 0 : Ew.apply(this, he);
        }), H(_e2, q);
      };
      Ie(Q, (_e2) => {
        i(t).waiting && _e2(pe);
      });
    }
    var xe = E(Q, 2), Ce = A(xe, true);
    _(xe), _(Se), _(l), fe((_e2, q, he, Ee) => {
      Rn(v, i(t).tax), X(x, `${i(t).tax ?? ""}%`), X(O, _e2), F = Qe(M, 1, "", null, F, {
        negative: i(t).cashFlow < 0,
        positive: i(t).cashFlow > 0
      }), X(L, q), X(D, he), X(le, Ee), Ln(me, i(t).auto), Ln(se, i(r)), xe.disabled = !i(r) && !i(t).waiting, X(Ce, i(t).waiting ? "Accept and continue" : "Continue");
    }, [
      () => Ur(i(t).collected),
      () => Ur(i(t).cashFlow),
      () => Ur(i(t).previous),
      () => Ur(i(t).current)
    ]), re("input", v, (_e2) => xc(Number(_e2.currentTarget.value))), re("change", me, (_e2) => xw(_e2.currentTarget.checked)), re("change", se, s), re("click", xe, o), H(n, l), At();
  }
  un([
    "input",
    "change",
    "click"
  ]);
  const Ls = "/tmp/micropolis-scratch.cty";
  function Uh(n) {
    const e = n.FS;
    if (!e) throw new Error("the engine was built without its file system exported (makefile EXPORTED_RUNTIME_METHODS)");
    try {
      e.mkdir("/tmp");
    } catch {
    }
    return e;
  }
  function bo(n, e) {
    const t = Uh(n);
    if (!e.saveFile(Ls)) throw new Error("the engine could not save the city");
    const r = t.readFile(Ls).slice();
    return t.unlink(Ls), r;
  }
  function ql(n, e, t) {
    const r = Uh(n);
    r.writeFile(Ls, t);
    const s = e.loadCity(Ls);
    return r.unlink(Ls), s;
  }
  const S0 = "micropolis", jo = "cities";
  function x0() {
    return new Promise((n, e) => {
      const t = indexedDB.open(S0, 1);
      t.onupgradeneeded = () => {
        t.result.objectStoreNames.contains(jo) || t.result.createObjectStore(jo, {
          keyPath: "id"
        });
      }, t.onsuccess = () => n(t.result), t.onerror = () => e(t.error);
    });
  }
  async function Zo(n, e) {
    const t = await x0();
    try {
      return await new Promise((r, s) => {
        const o = e(t.transaction(jo, n).objectStore(jo));
        o.onsuccess = () => r(o.result), o.onerror = () => s(o.error);
      });
    } finally {
      t.close();
    }
  }
  async function T0() {
    return (await Zo("readonly", (e) => e.getAll())).map(({ bytes: e, game: t, ...r }) => r).sort((e, t) => t.savedAt - e.savedAt);
  }
  async function E0(n) {
    const e = {
      ...n,
      id: n.id ?? crypto.randomUUID(),
      savedAt: Date.now()
    };
    await Zo("readwrite", (o) => o.put(e));
    const { bytes: t, game: r, ...s } = e;
    return s;
  }
  async function Ga(n) {
    return Zo("readonly", (e) => e.get(n));
  }
  async function A0(n) {
    await Zo("readwrite", (e) => e.delete(n));
  }
  function ro(n, e) {
    const t = URL.createObjectURL(new Blob([
      n
    ], {
      type: "application/octet-stream"
    })), r = document.createElement("a");
    r.href = t, r.download = e, r.click(), setTimeout(() => URL.revokeObjectURL(t), 1e3);
  }
  const M0 = (n) => `${n.trim().replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "city"}.cty`, Mc = Symbol.for("yaml.alias"), Yl = Symbol.for("yaml.document"), qr = Symbol.for("yaml.map"), Wh = Symbol.for("yaml.pair"), wr = Symbol.for("yaml.scalar"), js = Symbol.for("yaml.seq"), sr = Symbol.for("yaml.node.type"), Vs = (n) => !!n && typeof n == "object" && n[sr] === Mc, Fi = (n) => !!n && typeof n == "object" && n[sr] === Yl, Ni = (n) => !!n && typeof n == "object" && n[sr] === qr, vn = (n) => !!n && typeof n == "object" && n[sr] === Wh, sn = (n) => !!n && typeof n == "object" && n[sr] === wr, Di = (n) => !!n && typeof n == "object" && n[sr] === js;
  function mn(n) {
    if (n && typeof n == "object") switch (n[sr]) {
      case qr:
      case js:
        return true;
    }
    return false;
  }
  function gn(n) {
    if (n && typeof n == "object") switch (n[sr]) {
      case Mc:
      case qr:
      case wr:
      case js:
        return true;
    }
    return false;
  }
  const zh = (n) => (sn(n) || mn(n)) && !!n.anchor, ns = Symbol("break visit"), P0 = Symbol("skip children"), wi = Symbol("remove node");
  function qs(n, e) {
    const t = C0(e);
    Fi(n) ? Ms(null, n.contents, t, Object.freeze([
      n
    ])) === wi && (n.contents = null) : Ms(null, n, t, Object.freeze([]));
  }
  qs.BREAK = ns;
  qs.SKIP = P0;
  qs.REMOVE = wi;
  function Ms(n, e, t, r) {
    const s = R0(n, e, t, r);
    if (gn(s) || vn(s)) return L0(n, r, s), Ms(n, s, t, r);
    if (typeof s != "symbol") {
      if (mn(e)) {
        r = Object.freeze(r.concat(e));
        for (let o = 0; o < e.items.length; ++o) {
          const l = Ms(o, e.items[o], t, r);
          if (typeof l == "number") o = l - 1;
          else {
            if (l === ns) return ns;
            l === wi && (e.items.splice(o, 1), o -= 1);
          }
        }
      } else if (vn(e)) {
        r = Object.freeze(r.concat(e));
        const o = Ms("key", e.key, t, r);
        if (o === ns) return ns;
        o === wi && (e.key = null);
        const l = Ms("value", e.value, t, r);
        if (l === ns) return ns;
        l === wi && (e.value = null);
      }
    }
    return s;
  }
  function C0(n) {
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
  function R0(n, e, t, r) {
    var _a2, _b2, _c2, _d2, _e2;
    if (typeof t == "function") return t(n, e, r);
    if (Ni(e)) return (_a2 = t.Map) == null ? void 0 : _a2.call(t, n, e, r);
    if (Di(e)) return (_b2 = t.Seq) == null ? void 0 : _b2.call(t, n, e, r);
    if (vn(e)) return (_c2 = t.Pair) == null ? void 0 : _c2.call(t, n, e, r);
    if (sn(e)) return (_d2 = t.Scalar) == null ? void 0 : _d2.call(t, n, e, r);
    if (Vs(e)) return (_e2 = t.Alias) == null ? void 0 : _e2.call(t, n, e, r);
  }
  function L0(n, e, t) {
    const r = e[e.length - 1];
    if (mn(r)) r.items[n] = t;
    else if (vn(r)) n === "key" ? r.key = t : r.value = t;
    else if (Fi(r)) r.contents = t;
    else {
      const s = Vs(r) ? "alias" : "scalar";
      throw new Error(`Cannot replace node with ${s} parent`);
    }
  }
  const I0 = {
    "!": "%21",
    ",": "%2C",
    "[": "%5B",
    "]": "%5D",
    "{": "%7B",
    "}": "%7D"
  }, O0 = (n) => n.replace(/[!,[\]{}]/g, (e) => I0[e]);
  class Fn {
    constructor(e, t) {
      this.docStart = null, this.docEnd = false, this.yaml = Object.assign({}, Fn.defaultYaml, e), this.tags = Object.assign({}, Fn.defaultTags, t);
    }
    clone() {
      const e = new Fn(this.yaml, this.tags);
      return e.docStart = this.docStart, e;
    }
    atDocument() {
      const e = new Fn(this.yaml, this.tags);
      switch (this.yaml.version) {
        case "1.1":
          this.atNextDocument = true;
          break;
        case "1.2":
          this.atNextDocument = false, this.yaml = {
            explicit: Fn.defaultYaml.explicit,
            version: "1.2"
          }, this.tags = Object.assign({}, Fn.defaultTags);
          break;
      }
      return e;
    }
    add(e, t) {
      this.atNextDocument && (this.yaml = {
        explicit: Fn.defaultYaml.explicit,
        version: "1.1"
      }, this.tags = Object.assign({}, Fn.defaultTags), this.atNextDocument = false);
      const r = e.trim().split(/[ \t]+/), s = r.shift();
      switch (s) {
        case "%TAG": {
          if (r.length !== 2 && (t(0, "%TAG directive should contain exactly two parts"), r.length < 2)) return false;
          const [o, l] = r;
          return this.tags[o] = l, true;
        }
        case "%YAML": {
          if (this.yaml.explicit = true, r.length !== 1) return t(0, "%YAML directive should contain exactly one part"), false;
          const [o] = r;
          if (o === "1.1" || o === "1.2") return this.yaml.version = o, true;
          {
            const l = /^\d+\.\d+$/.test(o);
            return t(6, `Unsupported YAML version ${o}`, l), false;
          }
        }
        default:
          return t(0, `Unknown directive ${s}`, true), false;
      }
    }
    tagName(e, t) {
      if (e === "!") return "!";
      if (e[0] !== "!") return t(`Not a valid tag: ${e}`), null;
      if (e[1] === "<") {
        const l = e.slice(2, -1);
        return l === "!" || l === "!!" ? (t(`Verbatim tags aren't resolved, so ${e} is invalid.`), null) : (e[e.length - 1] !== ">" && t("Verbatim tags must end with a >"), l);
      }
      const [, r, s] = e.match(/^(.*!)([^!]*)$/s);
      s || t(`The ${e} tag has no suffix`);
      const o = this.tags[r];
      if (o) try {
        return o + decodeURIComponent(s);
      } catch (l) {
        return t(String(l)), null;
      }
      return r === "!" ? e : (t(`Could not resolve tag: ${e}`), null);
    }
    tagString(e) {
      for (const [t, r] of Object.entries(this.tags)) if (e.startsWith(r)) return t + O0(e.substring(r.length));
      return e[0] === "!" ? e : `!<${e}>`;
    }
    toString(e) {
      const t = this.yaml.explicit ? [
        `%YAML ${this.yaml.version || "1.2"}`
      ] : [], r = Object.entries(this.tags);
      let s;
      if (e && r.length > 0 && gn(e.contents)) {
        const o = {};
        qs(e.contents, (l, u) => {
          gn(u) && u.tag && (o[u.tag] = true);
        }), s = Object.keys(o);
      } else s = [];
      for (const [o, l] of r) o === "!!" && l === "tag:yaml.org,2002:" || (!e || s.some((u) => u.startsWith(l))) && t.push(`%TAG ${o} ${l}`);
      return t.join(`
`);
    }
  }
  Fn.defaultYaml = {
    explicit: false,
    version: "1.2"
  };
  Fn.defaultTags = {
    "!!": "tag:yaml.org,2002:"
  };
  function Hh(n) {
    if (/[\x00-\x19\s,[\]{}]/.test(n)) {
      const t = `Anchor must not contain whitespace or control characters: ${JSON.stringify(n)}`;
      throw new Error(t);
    }
    return true;
  }
  function jh(n) {
    const e = /* @__PURE__ */ new Set();
    return qs(n, {
      Value(t, r) {
        r.anchor && e.add(r.anchor);
      }
    }), e;
  }
  function Vh(n, e) {
    for (let t = 1; ; ++t) {
      const r = `${n}${t}`;
      if (!e.has(r)) return r;
    }
  }
  function F0(n, e) {
    const t = [], r = /* @__PURE__ */ new Map();
    let s = null;
    return {
      onAnchor: (o) => {
        t.push(o), s ?? (s = jh(n));
        const l = Vh(e, s);
        return s.add(l), l;
      },
      setAnchors: () => {
        for (const o of t) {
          const l = r.get(o);
          if (typeof l == "object" && l.anchor && (sn(l.node) || mn(l.node))) l.node.anchor = l.anchor;
          else {
            const u = new Error("Failed to resolve repeated object (this should not happen)");
            throw u.source = o, u;
          }
        }
      },
      sourceObjects: r
    };
  }
  function Ps(n, e, t, r) {
    if (r && typeof r == "object") if (Array.isArray(r)) for (let s = 0, o = r.length; s < o; ++s) {
      const l = r[s], u = Ps(n, r, String(s), l);
      u === void 0 ? delete r[s] : u !== l && (r[s] = u);
    }
    else if (r instanceof Map) for (const s of Array.from(r.keys())) {
      const o = r.get(s), l = Ps(n, r, s, o);
      l === void 0 ? r.delete(s) : l !== o && r.set(s, l);
    }
    else if (r instanceof Set) for (const s of Array.from(r)) {
      const o = Ps(n, r, s, s);
      o === void 0 ? r.delete(s) : o !== s && (r.delete(s), r.add(o));
    }
    else for (const [s, o] of Object.entries(r)) {
      const l = Ps(n, r, s, o);
      l === void 0 ? delete r[s] : l !== o && (r[s] = l);
    }
    return n.call(e, t, r);
  }
  function nr(n, e, t) {
    if (Array.isArray(n)) return n.map((r, s) => nr(r, String(s), t));
    if (n && typeof n.toJSON == "function") {
      if (!t || !zh(n)) return n.toJSON(e, t);
      const r = {
        aliasCount: 0,
        count: 1,
        res: void 0
      };
      t.anchors.set(n, r), t.onCreate = (o) => {
        r.res = o, delete t.onCreate;
      };
      const s = n.toJSON(e, t);
      return t.onCreate && t.onCreate(s), s;
    }
    return typeof n == "bigint" && !(t == null ? void 0 : t.keep) ? Number(n) : n;
  }
  class Pc {
    constructor(e) {
      Object.defineProperty(this, sr, {
        value: e
      });
    }
    clone() {
      const e = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
      return this.range && (e.range = this.range.slice()), e;
    }
    toJS(e, { mapAsMap: t, maxAliasCount: r, onAnchor: s, reviver: o } = {}) {
      if (!Fi(e)) throw new TypeError("A document argument is required");
      const l = {
        anchors: /* @__PURE__ */ new Map(),
        doc: e,
        keep: true,
        mapAsMap: t === true,
        mapKeyWarned: false,
        maxAliasCount: typeof r == "number" ? r : 100
      }, u = nr(this, "", l);
      if (typeof s == "function") for (const { count: h, res: f } of l.anchors.values()) s(f, h);
      return typeof o == "function" ? Ps(o, {
        "": u
      }, "", u) : u;
    }
  }
  class Cc extends Pc {
    constructor(e) {
      super(Mc), this.source = e, Object.defineProperty(this, "tag", {
        set() {
          throw new Error("Alias nodes cannot have tags");
        }
      });
    }
    resolve(e, t) {
      if ((t == null ? void 0 : t.maxAliasCount) === 0) throw new ReferenceError("Alias resolution is disabled");
      let r;
      (t == null ? void 0 : t.aliasResolveCache) ? r = t.aliasResolveCache : (r = [], qs(e, {
        Node: (o, l) => {
          (Vs(l) || zh(l)) && r.push(l);
        }
      }), t && (t.aliasResolveCache = r));
      let s;
      for (const o of r) {
        if (o === this) break;
        o.anchor === this.source && (s = o);
      }
      return s;
    }
    toJSON(e, t) {
      if (!t) return {
        source: this.source
      };
      const { anchors: r, doc: s, maxAliasCount: o } = t, l = this.resolve(s, t);
      if (!l) {
        const h = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
        throw new ReferenceError(h);
      }
      let u = r.get(l);
      if (u || (nr(l, null, t), u = r.get(l)), (u == null ? void 0 : u.res) === void 0) {
        const h = "This should not happen: Alias anchor was not resolved?";
        throw new ReferenceError(h);
      }
      if (o >= 0 && (u.count += 1, u.aliasCount === 0 && (u.aliasCount = wo(s, l, r)), u.count * u.aliasCount > o)) {
        const h = "Excessive alias count indicates a resource exhaustion attack";
        throw new ReferenceError(h);
      }
      return u.res;
    }
    toString(e, t, r) {
      const s = `*${this.source}`;
      if (e) {
        if (Hh(this.source), e.options.verifyAliasOrder && !e.anchors.has(this.source)) {
          const o = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
          throw new Error(o);
        }
        if (e.implicitKey) return `${s} `;
      }
      return s;
    }
  }
  function wo(n, e, t) {
    if (Vs(e)) {
      const r = e.resolve(n), s = t && r && t.get(r);
      return s ? s.count * s.aliasCount : 0;
    } else if (mn(e)) {
      let r = 0;
      for (const s of e.items) {
        const o = wo(n, s, t);
        o > r && (r = o);
      }
      return r;
    } else if (vn(e)) {
      const r = wo(n, e.key, t), s = wo(n, e.value, t);
      return Math.max(r, s);
    }
    return 1;
  }
  const qh = (n) => !n || typeof n != "function" && typeof n != "object";
  class ct extends Pc {
    constructor(e) {
      super(wr), this.value = e;
    }
    toJSON(e, t) {
      return (t == null ? void 0 : t.keep) ? this.value : nr(this.value, e, t);
    }
    toString() {
      return String(this.value);
    }
  }
  ct.BLOCK_FOLDED = "BLOCK_FOLDED";
  ct.BLOCK_LITERAL = "BLOCK_LITERAL";
  ct.PLAIN = "PLAIN";
  ct.QUOTE_DOUBLE = "QUOTE_DOUBLE";
  ct.QUOTE_SINGLE = "QUOTE_SINGLE";
  const N0 = "tag:yaml.org,2002:";
  function D0(n, e, t) {
    if (e) {
      const r = t.filter((o) => o.tag === e), s = r.find((o) => !o.format) ?? r[0];
      if (!s) throw new Error(`Tag ${e} not found`);
      return s;
    }
    return t.find((r) => {
      var _a2;
      return ((_a2 = r.identify) == null ? void 0 : _a2.call(r, n)) && !r.format;
    });
  }
  function Pi(n, e, t) {
    var _a2, _b2, _c2;
    if (Fi(n) && (n = n.contents), gn(n)) return n;
    if (vn(n)) {
      const v = (_b2 = (_a2 = t.schema[qr]).createNode) == null ? void 0 : _b2.call(_a2, t.schema, null, t);
      return v.items.push(n), v;
    }
    (n instanceof String || n instanceof Number || n instanceof Boolean || typeof BigInt < "u" && n instanceof BigInt) && (n = n.valueOf());
    const { aliasDuplicateObjects: r, onAnchor: s, onTagObj: o, schema: l, sourceObjects: u } = t;
    let h;
    if (r && n && typeof n == "object") {
      if (h = u.get(n), h) return h.anchor ?? (h.anchor = s(n)), new Cc(h.anchor);
      h = {
        anchor: null,
        node: null
      }, u.set(n, h);
    }
    (e == null ? void 0 : e.startsWith("!!")) && (e = N0 + e.slice(2));
    let f = D0(n, e, l.tags);
    if (!f) {
      if (n && typeof n.toJSON == "function" && (n = n.toJSON()), !n || typeof n != "object") {
        const v = new ct(n);
        return h && (h.node = v), v;
      }
      f = n instanceof Map ? l[qr] : Symbol.iterator in Object(n) ? l[js] : l[qr];
    }
    o && (o(f), delete t.onTagObj);
    const g = (f == null ? void 0 : f.createNode) ? f.createNode(t.schema, n, t) : typeof ((_c2 = f == null ? void 0 : f.nodeClass) == null ? void 0 : _c2.from) == "function" ? f.nodeClass.from(t.schema, n, t) : new ct(n);
    return e ? g.tag = e : f.default || (g.tag = f.tag), h && (h.node = g), g;
  }
  function Vo(n, e, t) {
    let r = t;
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
    return Pi(r, void 0, {
      aliasDuplicateObjects: false,
      keepUndefined: false,
      onAnchor: () => {
        throw new Error("This should not happen, please report a bug.");
      },
      schema: n,
      sourceObjects: /* @__PURE__ */ new Map()
    });
  }
  const li = (n) => n == null || typeof n == "object" && !!n[Symbol.iterator]().next().done;
  class Yh extends Pc {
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
      return e && (t.schema = e), t.items = t.items.map((r) => gn(r) || vn(r) ? r.clone(e) : r), this.range && (t.range = this.range.slice()), t;
    }
    addIn(e, t) {
      if (li(e)) this.add(t);
      else {
        const [r, ...s] = e, o = this.get(r, true);
        if (mn(o)) o.addIn(s, t);
        else if (o === void 0 && this.schema) this.set(r, Vo(this.schema, s, t));
        else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${s}`);
      }
    }
    deleteIn(e) {
      const [t, ...r] = e;
      if (r.length === 0) return this.delete(t);
      const s = this.get(t, true);
      if (mn(s)) return s.deleteIn(r);
      throw new Error(`Expected YAML collection at ${t}. Remaining path: ${r}`);
    }
    getIn(e, t) {
      const [r, ...s] = e, o = this.get(r, true);
      return s.length === 0 ? !t && sn(o) ? o.value : o : mn(o) ? o.getIn(s, t) : void 0;
    }
    hasAllNullValues(e) {
      return this.items.every((t) => {
        if (!vn(t)) return false;
        const r = t.value;
        return r == null || e && sn(r) && r.value == null && !r.commentBefore && !r.comment && !r.tag;
      });
    }
    hasIn(e) {
      const [t, ...r] = e;
      if (r.length === 0) return this.has(t);
      const s = this.get(t, true);
      return mn(s) ? s.hasIn(r) : false;
    }
    setIn(e, t) {
      const [r, ...s] = e;
      if (s.length === 0) this.set(r, t);
      else {
        const o = this.get(r, true);
        if (mn(o)) o.setIn(s, t);
        else if (o === void 0 && this.schema) this.set(r, Vo(this.schema, s, t));
        else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${s}`);
      }
    }
  }
  const B0 = (n) => n.replace(/^(?!$)(?: $)?/gm, "#");
  function Tr(n, e) {
    return /^\n+$/.test(n) ? n.substring(1) : e ? n.replace(/^(?! *$)/gm, e) : n;
  }
  const as = (n, e, t) => n.endsWith(`
`) ? Tr(t, e) : t.includes(`
`) ? `
` + Tr(t, e) : (n.endsWith(" ") ? "" : " ") + t, Gh = "flow", Gl = "block", _o = "quoted";
  function ea(n, e, t = "flow", { indentAtStart: r, lineWidth: s = 80, minContentWidth: o = 20, onFold: l, onOverflow: u } = {}) {
    if (!s || s < 0) return n;
    s < o && (o = 0);
    const h = Math.max(1 + o, 1 + s - e.length);
    if (n.length <= h) return n;
    const f = [], g = {};
    let v = s - e.length;
    typeof r == "number" && (r > s - Math.max(2, o) ? f.push(0) : v = s - r);
    let y, x, T = false, m = -1, k = -1, C = -1;
    t === Gl && (m = od(n, m, e.length), m !== -1 && (v = m + h));
    for (let O; O = n[m += 1]; ) {
      if (t === _o && O === "\\") {
        switch (k = m, n[m + 1]) {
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
        C = m;
      }
      if (O === `
`) t === Gl && (m = od(n, m, e.length)), v = m + e.length + h, y = void 0;
      else {
        if (O === " " && x && x !== " " && x !== `
` && x !== "	") {
          const M = n[m + 1];
          M && M !== " " && M !== `
` && M !== "	" && (y = m);
        }
        if (m >= v) if (y) f.push(y), v = y + h, y = void 0;
        else if (t === _o) {
          for (; x === " " || x === "	"; ) x = O, O = n[m += 1], T = true;
          const M = m > C + 1 ? m - 2 : k - 1;
          if (g[M]) return n;
          f.push(M), g[M] = true, v = M + h, y = void 0;
        } else T = true;
      }
      x = O;
    }
    if (T && u && u(), f.length === 0) return n;
    l && l();
    let S = n.slice(0, f[0]);
    for (let O = 0; O < f.length; ++O) {
      const M = f[O], F = f[O + 1] || n.length;
      M === 0 ? S = `
${e}${n.slice(0, F)}` : (t === _o && g[M] && (S += `${n[M]}\\`), S += `
${e}${n.slice(M + 1, F)}`);
    }
    return S;
  }
  function od(n, e, t) {
    let r = e, s = e + 1, o = n[s];
    for (; o === " " || o === "	"; ) if (e < s + t) o = n[++e];
    else {
      do
        o = n[++e];
      while (o && o !== `
`);
      r = e, s = e + 1, o = n[s];
    }
    return r;
  }
  const ta = (n, e) => ({
    indentAtStart: e ? n.indent.length : n.indentAtStart,
    lineWidth: n.options.lineWidth,
    minContentWidth: n.options.minContentWidth
  }), na = (n) => /^(%|---|\.\.\.)/m.test(n);
  function $0(n, e, t) {
    if (!e || e < 0) return false;
    const r = e - t, s = n.length;
    if (s <= r) return false;
    for (let o = 0, l = 0; o < s; ++o) if (n[o] === `
`) {
      if (o - l > r) return true;
      if (l = o + 1, s - l <= r) return false;
    }
    return true;
  }
  function _i(n, e) {
    const t = JSON.stringify(n);
    if (e.options.doubleQuotedAsJSON) return t;
    const { implicitKey: r } = e, s = e.options.doubleQuotedMinMultiLineLength, o = e.indent || (na(n) ? "  " : "");
    let l = "", u = 0;
    for (let h = 0, f = t[h]; f; f = t[++h]) if (f === " " && t[h + 1] === "\\" && t[h + 2] === "n" && (l += t.slice(u, h) + "\\ ", h += 1, u = h, f = "\\"), f === "\\") switch (t[h + 1]) {
      case "u":
        {
          l += t.slice(u, h);
          const g = t.substr(h + 2, 4);
          switch (g) {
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
              g.substr(0, 2) === "00" ? l += "\\x" + g.substr(2) : l += t.substr(h, 6);
          }
          h += 5, u = h + 1;
        }
        break;
      case "n":
        if (r || t[h + 2] === '"' || t.length < s) h += 1;
        else {
          for (l += t.slice(u, h) + `

`; t[h + 2] === "\\" && t[h + 3] === "n" && t[h + 4] !== '"'; ) l += `
`, h += 2;
          l += o, t[h + 2] === " " && (l += "\\"), h += 1, u = h + 1;
        }
        break;
      default:
        h += 1;
    }
    return l = u ? l + t.slice(u) : t, r ? l : ea(l, o, _o, ta(e, false));
  }
  function Xl(n, e) {
    if (e.options.singleQuote === false || e.implicitKey && n.includes(`
`) || /[ \t]\n|\n[ \t]/.test(n)) return _i(n, e);
    const t = e.indent || (na(n) ? "  " : ""), r = "'" + n.replace(/'/g, "''").replace(/\n+/g, `$&
${t}`) + "'";
    return e.implicitKey ? r : ea(r, t, Gh, ta(e, false));
  }
  function Cs(n, e) {
    const { singleQuote: t } = e.options;
    let r;
    if (t === false) r = _i;
    else {
      const s = n.includes('"'), o = n.includes("'");
      s && !o ? r = Xl : o && !s ? r = _i : r = t ? Xl : _i;
    }
    return r(n, e);
  }
  let Kl;
  try {
    Kl = new RegExp(`(^|(?<!
))
+(?!
|$)`, "g");
  } catch {
    Kl = /\n+(?!\n|$)/g;
  }
  function ko({ comment: n, type: e, value: t }, r, s, o) {
    const { blockQuote: l, commentString: u, lineWidth: h } = r.options;
    if (!l || /\n[\t ]+$/.test(t)) return Cs(t, r);
    const f = r.indent || (r.forceBlockIndent || na(t) ? "  " : ""), g = l === "literal" ? true : l === "folded" || e === ct.BLOCK_FOLDED ? false : e === ct.BLOCK_LITERAL ? true : !$0(t, h, f.length);
    if (!t) return g ? `|
` : `>
`;
    let v, y;
    for (y = t.length; y > 0; --y) {
      const F = t[y - 1];
      if (F !== `
` && F !== "	" && F !== " ") break;
    }
    let x = t.substring(y);
    const T = x.indexOf(`
`);
    T === -1 ? v = "-" : t === x || T !== x.length - 1 ? (v = "+", o && o()) : v = "", x && (t = t.slice(0, -x.length), x[x.length - 1] === `
` && (x = x.slice(0, -1)), x = x.replace(Kl, `$&${f}`));
    let m = false, k, C = -1;
    for (k = 0; k < t.length; ++k) {
      const F = t[k];
      if (F === " ") m = true;
      else if (F === `
`) C = k;
      else break;
    }
    let S = t.substring(0, C < k ? C + 1 : k);
    S && (t = t.substring(S.length), S = S.replace(/\n+/g, `$&${f}`));
    let M = (m ? f ? "2" : "1" : "") + v;
    if (n && (M += " " + u(n.replace(/ ?[\r\n]+/g, " ")), s && s()), !g) {
      const F = t.replace(/\n+/g, `
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g, "$1$2").replace(/\n+/g, `$&${f}`);
      let L = false;
      const U = ta(r, true);
      l !== "folded" && e !== ct.BLOCK_FOLDED && (U.onOverflow = () => {
        L = true;
      });
      const D = ea(`${S}${F}${x}`, f, Gl, U);
      if (!L) return `>${M}
${f}${D}`;
    }
    return t = t.replace(/\n+/g, `$&${f}`), `|${M}
${f}${S}${t}${x}`;
  }
  function U0(n, e, t, r) {
    const { type: s, value: o } = n, { actualString: l, implicitKey: u, indent: h, indentStep: f, inFlow: g } = e;
    if (u && o.includes(`
`) || g && /[[\]{},]/.test(o)) return Cs(o, e);
    if (/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(o)) return u || g || !o.includes(`
`) ? Cs(o, e) : ko(n, e, t, r);
    if (!u && !g && s !== ct.PLAIN && o.includes(`
`)) return ko(n, e, t, r);
    if (na(o)) {
      if (h === "") return e.forceBlockIndent = true, ko(n, e, t, r);
      if (u && h === f) return Cs(o, e);
    }
    const v = o.replace(/\n+/g, `$&
${h}`);
    if (l) {
      const y = (m) => {
        var _a2;
        return m.default && m.tag !== "tag:yaml.org,2002:str" && ((_a2 = m.test) == null ? void 0 : _a2.test(v));
      }, { compat: x, tags: T } = e.doc.schema;
      if (T.some(y) || (x == null ? void 0 : x.some(y))) return Cs(o, e);
    }
    return u ? v : ea(v, h, Gh, ta(e, false));
  }
  function Rc(n, e, t, r) {
    const { implicitKey: s, inFlow: o } = e, l = typeof n.value == "string" ? n : Object.assign({}, n, {
      value: String(n.value)
    });
    let { type: u } = n;
    u !== ct.QUOTE_DOUBLE && /[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(l.value) && (u = ct.QUOTE_DOUBLE);
    const h = (g) => {
      switch (g) {
        case ct.BLOCK_FOLDED:
        case ct.BLOCK_LITERAL:
          return s || o ? Cs(l.value, e) : ko(l, e, t, r);
        case ct.QUOTE_DOUBLE:
          return _i(l.value, e);
        case ct.QUOTE_SINGLE:
          return Xl(l.value, e);
        case ct.PLAIN:
          return U0(l, e, t, r);
        default:
          return null;
      }
    };
    let f = h(u);
    if (f === null) {
      const { defaultKeyType: g, defaultStringType: v } = e.options, y = s && g || v;
      if (f = h(y), f === null) throw new Error(`Unsupported default string type ${y}`);
    }
    return f;
  }
  function Xh(n, e) {
    const t = Object.assign({
      blockQuote: true,
      commentString: B0,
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
  function W0(n, e) {
    var _a2;
    if (e.tag) {
      const s = n.filter((o) => o.tag === e.tag);
      if (s.length > 0) return s.find((o) => o.format === e.format) ?? s[0];
    }
    let t, r;
    if (sn(e)) {
      r = e.value;
      let s = n.filter((o) => {
        var _a3;
        return (_a3 = o.identify) == null ? void 0 : _a3.call(o, r);
      });
      if (s.length > 1) {
        const o = s.filter((l) => l.test);
        o.length > 0 && (s = o);
      }
      t = s.find((o) => o.format === e.format) ?? s.find((o) => !o.format);
    } else r = e, t = n.find((s) => s.nodeClass && r instanceof s.nodeClass);
    if (!t) {
      const s = ((_a2 = r == null ? void 0 : r.constructor) == null ? void 0 : _a2.name) ?? (r === null ? "null" : typeof r);
      throw new Error(`Tag not resolved for ${s} value`);
    }
    return t;
  }
  function z0(n, e, { anchors: t, doc: r }) {
    if (!r.directives) return "";
    const s = [], o = (sn(n) || mn(n)) && n.anchor;
    o && Hh(o) && (t.add(o), s.push(`&${o}`));
    const l = n.tag ?? (e.default ? null : e.tag);
    return l && s.push(r.directives.tagString(l)), s.join(" ");
  }
  function Us(n, e, t, r) {
    var _a2;
    if (vn(n)) return n.toString(e, t, r);
    if (Vs(n)) {
      if (e.doc.directives) return n.toString(e);
      if ((_a2 = e.resolvedAliases) == null ? void 0 : _a2.has(n)) throw new TypeError("Cannot stringify circular structure without alias nodes");
      e.resolvedAliases ? e.resolvedAliases.add(n) : e.resolvedAliases = /* @__PURE__ */ new Set([
        n
      ]), n = n.resolve(e.doc);
    }
    let s;
    const o = gn(n) ? n : e.doc.createNode(n, {
      onTagObj: (h) => s = h
    });
    s ?? (s = W0(e.doc.schema.tags, o));
    const l = z0(o, s, e);
    l.length > 0 && (e.indentAtStart = (e.indentAtStart ?? 0) + l.length + 1);
    const u = typeof s.stringify == "function" ? s.stringify(o, e, t, r) : sn(o) ? Rc(o, e, t, r) : o.toString(e, t, r);
    return l ? sn(o) || u[0] === "{" || u[0] === "[" ? `${l} ${u}` : `${l}
${e.indent}${u}` : u;
  }
  function H0({ key: n, value: e }, t, r, s) {
    const { allNullValues: o, doc: l, indent: u, indentStep: h, options: { commentString: f, indentSeq: g, simpleKeys: v } } = t;
    let y = gn(n) && n.comment || null;
    if (v) {
      if (y) throw new Error("With simple keys, key nodes cannot have comments");
      if (mn(n) || !gn(n) && typeof n == "object") {
        const U = "With simple keys, collection cannot be used as a key value";
        throw new Error(U);
      }
    }
    let x = !v && (!n || y && e == null && !t.inFlow || mn(n) || (sn(n) ? n.type === ct.BLOCK_FOLDED || n.type === ct.BLOCK_LITERAL : typeof n == "object"));
    t = Object.assign({}, t, {
      allNullValues: false,
      implicitKey: !x && (v || !o),
      indent: u + h
    });
    let T = false, m = false, k = Us(n, t, () => T = true, () => m = true);
    if (!x && !t.inFlow && k.length > 1024) {
      if (v) throw new Error("With simple keys, single line scalar must not span more than 1024 characters");
      x = true;
    }
    if (t.inFlow) {
      if (o || e == null) return T && r && r(), k === "" ? "?" : x ? `? ${k}` : k;
    } else if (o && !v || e == null && x) return k = `? ${k}`, y && !T ? k += as(k, t.indent, f(y)) : m && s && s(), k;
    T && (y = null), x ? (y && (k += as(k, t.indent, f(y))), k = `? ${k}
${u}:`) : (k = `${k}:`, y && (k += as(k, t.indent, f(y))));
    let C, S, O;
    gn(e) ? (C = !!e.spaceBefore, S = e.commentBefore, O = e.comment) : (C = false, S = null, O = null, e && typeof e == "object" && (e = l.createNode(e))), t.implicitKey = false, !x && !y && sn(e) && (t.indentAtStart = k.length + 1), m = false, !g && h.length >= 2 && !t.inFlow && !x && Di(e) && !e.flow && !e.tag && !e.anchor && (t.indent = t.indent.substring(2));
    let M = false;
    const F = Us(e, t, () => M = true, () => m = true);
    let L = " ";
    if (y || C || S) {
      if (L = C ? `
` : "", S) {
        const U = f(S);
        L += `
${Tr(U, t.indent)}`;
      }
      F === "" && !t.inFlow ? L === `
` && O && (L = `

`) : L += `
${t.indent}`;
    } else if (!x && mn(e)) {
      const U = F[0], D = F.indexOf(`
`), V = D !== -1, le = t.inFlow ?? e.flow ?? e.items.length === 0;
      if (V || !le) {
        let de = false;
        if (V && (U === "&" || U === "!")) {
          let ee = F.indexOf(" ");
          U === "&" && ee !== -1 && ee < D && F[ee + 1] === "!" && (ee = F.indexOf(" ", ee + 1)), (ee === -1 || D < ee) && (de = true);
        }
        de || (L = `
${t.indent}`);
      }
    } else (F === "" || F[0] === `
`) && (L = "");
    return k += L + F, t.inFlow ? M && r && r() : O && !M ? k += as(k, t.indent, f(O)) : m && s && s(), k;
  }
  function Kh(n, e) {
    (n === "debug" || n === "warn") && console.warn(e);
  }
  const so = "<<", Rr = {
    identify: (n) => n === so || typeof n == "symbol" && n.description === so,
    default: "key",
    tag: "tag:yaml.org,2002:merge",
    test: /^<<$/,
    resolve: () => Object.assign(new ct(Symbol(so)), {
      addToJSMap: Jh
    }),
    stringify: () => so
  }, j0 = (n, e) => (Rr.identify(e) || sn(e) && (!e.type || e.type === ct.PLAIN) && Rr.identify(e.value)) && (n == null ? void 0 : n.doc.schema.tags.some((t) => t.tag === Rr.tag && t.default));
  function Jh(n, e, t) {
    const r = Qh(n, t);
    if (Di(r)) for (const s of r.items) Xa(n, e, s);
    else if (Array.isArray(r)) for (const s of r) Xa(n, e, s);
    else Xa(n, e, r);
  }
  function Xa(n, e, t) {
    const r = Qh(n, t);
    if (!Ni(r)) throw new Error("Merge sources must be maps or map aliases");
    const s = r.toJSON(null, n, Map);
    for (const [o, l] of s) e instanceof Map ? e.has(o) || e.set(o, l) : e instanceof Set ? e.add(o) : Object.prototype.hasOwnProperty.call(e, o) || Object.defineProperty(e, o, {
      value: l,
      writable: true,
      enumerable: true,
      configurable: true
    });
    return e;
  }
  function Qh(n, e) {
    return n && Vs(e) ? e.resolve(n.doc, n) : e;
  }
  function Zh(n, e, { key: t, value: r }) {
    if (gn(t) && t.addToJSMap) t.addToJSMap(n, e, r);
    else if (j0(n, t)) Jh(n, e, r);
    else {
      const s = nr(t, "", n);
      if (e instanceof Map) e.set(s, nr(r, s, n));
      else if (e instanceof Set) e.add(s);
      else {
        const o = V0(t, s, n), l = nr(r, o, n);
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
  function V0(n, e, t) {
    if (e === null) return "";
    if (typeof e != "object") return String(e);
    if (gn(n) && (t == null ? void 0 : t.doc)) {
      const r = Xh(t.doc, {});
      r.anchors = /* @__PURE__ */ new Set();
      for (const o of t.anchors.keys()) r.anchors.add(o.anchor);
      r.inFlow = true, r.inStringifyKey = true;
      const s = n.toString(r);
      if (!t.mapKeyWarned) {
        let o = JSON.stringify(s);
        o.length > 40 && (o = o.substring(0, 36) + '..."'), Kh(t.doc.options.logLevel, `Keys with collection values will be stringified due to JS Object restrictions: ${o}. Set mapAsMap: true to use object keys.`), t.mapKeyWarned = true;
      }
      return s;
    }
    return JSON.stringify(e);
  }
  function Lc(n, e, t) {
    const r = Pi(n, void 0, t), s = Pi(e, void 0, t);
    return new Dn(r, s);
  }
  class Dn {
    constructor(e, t = null) {
      Object.defineProperty(this, sr, {
        value: Wh
      }), this.key = e, this.value = t;
    }
    clone(e) {
      let { key: t, value: r } = this;
      return gn(t) && (t = t.clone(e)), gn(r) && (r = r.clone(e)), new Dn(t, r);
    }
    toJSON(e, t) {
      const r = (t == null ? void 0 : t.mapAsMap) ? /* @__PURE__ */ new Map() : {};
      return Zh(t, r, this);
    }
    toString(e, t, r) {
      return (e == null ? void 0 : e.doc) ? H0(this, e, t, r) : JSON.stringify(this);
    }
  }
  function ef(n, e, t) {
    return (e.inFlow ?? n.flow ? Y0 : q0)(n, e, t);
  }
  function q0({ comment: n, items: e }, t, { blockItemPrefix: r, flowChars: s, itemIndent: o, onChompKeep: l, onComment: u }) {
    const { indent: h, options: { commentString: f } } = t, g = Object.assign({}, t, {
      indent: o,
      type: null
    });
    let v = false;
    const y = [];
    for (let T = 0; T < e.length; ++T) {
      const m = e[T];
      let k = null;
      if (gn(m)) !v && m.spaceBefore && y.push(""), qo(t, y, m.commentBefore, v), m.comment && (k = m.comment);
      else if (vn(m)) {
        const S = gn(m.key) ? m.key : null;
        S && (!v && S.spaceBefore && y.push(""), qo(t, y, S.commentBefore, v));
      }
      v = false;
      let C = Us(m, g, () => k = null, () => v = true);
      k && (C += as(C, o, f(k))), v && k && (v = false), y.push(r + C);
    }
    let x;
    if (y.length === 0) x = s.start + s.end;
    else {
      x = y[0];
      for (let T = 1; T < y.length; ++T) {
        const m = y[T];
        x += m ? `
${h}${m}` : `
`;
      }
    }
    return n ? (x += `
` + Tr(f(n), h), u && u()) : v && l && l(), x;
  }
  function Y0({ items: n }, e, { flowChars: t, itemIndent: r }) {
    const { indent: s, indentStep: o, flowCollectionPadding: l, options: { commentString: u } } = e;
    r += o;
    const h = Object.assign({}, e, {
      indent: r,
      inFlow: true,
      type: null
    });
    let f = false, g = 0;
    const v = [];
    for (let T = 0; T < n.length; ++T) {
      const m = n[T];
      let k = null;
      if (gn(m)) m.spaceBefore && v.push(""), qo(e, v, m.commentBefore, false), m.comment && (k = m.comment);
      else if (vn(m)) {
        const S = gn(m.key) ? m.key : null;
        S && (S.spaceBefore && v.push(""), qo(e, v, S.commentBefore, false), S.comment && (f = true));
        const O = gn(m.value) ? m.value : null;
        O ? (O.comment && (k = O.comment), O.commentBefore && (f = true)) : m.value == null && (S == null ? void 0 : S.comment) && (k = S.comment);
      }
      k && (f = true);
      let C = Us(m, h, () => k = null);
      f || (f = v.length > g || C.includes(`
`)), T < n.length - 1 ? C += "," : e.options.trailingComma && (e.options.lineWidth > 0 && (f || (f = v.reduce((S, O) => S + O.length + 2, 2) + (C.length + 2) > e.options.lineWidth)), f && (C += ",")), k && (C += as(C, r, u(k))), v.push(C), g = v.length;
    }
    const { start: y, end: x } = t;
    if (v.length === 0) return y + x;
    if (!f) {
      const T = v.reduce((m, k) => m + k.length + 2, 2);
      f = e.options.lineWidth > 0 && T > e.options.lineWidth;
    }
    if (f) {
      let T = y;
      for (const m of v) T += m ? `
${o}${s}${m}` : `
`;
      return `${T}
${s}${x}`;
    } else return `${y}${l}${v.join(" ")}${l}${x}`;
  }
  function qo({ indent: n, options: { commentString: e } }, t, r, s) {
    if (r && s && (r = r.replace(/^\n+/, "")), r) {
      const o = Tr(e(r), n);
      t.push(o.trimStart());
    }
  }
  function ls(n, e) {
    const t = sn(e) ? e.value : e;
    for (const r of n) if (vn(r) && (r.key === e || r.key === t || sn(r.key) && r.key.value === t)) return r;
  }
  class tr extends Yh {
    static get tagName() {
      return "tag:yaml.org,2002:map";
    }
    constructor(e) {
      super(qr, e), this.items = [];
    }
    static from(e, t, r) {
      const { keepUndefined: s, replacer: o } = r, l = new this(e), u = (h, f) => {
        if (typeof o == "function") f = o.call(t, h, f);
        else if (Array.isArray(o) && !o.includes(h)) return;
        (f !== void 0 || s) && l.items.push(Lc(h, f, r));
      };
      if (t instanceof Map) for (const [h, f] of t) u(h, f);
      else if (t && typeof t == "object") for (const h of Object.keys(t)) u(h, t[h]);
      return typeof e.sortMapEntries == "function" && l.items.sort(e.sortMapEntries), l;
    }
    add(e, t) {
      var _a2;
      let r;
      vn(e) ? r = e : !e || typeof e != "object" || !("key" in e) ? r = new Dn(e, e == null ? void 0 : e.value) : r = new Dn(e.key, e.value);
      const s = ls(this.items, r.key), o = (_a2 = this.schema) == null ? void 0 : _a2.sortMapEntries;
      if (s) {
        if (!t) throw new Error(`Key ${r.key} already set`);
        sn(s.value) && qh(r.value) ? s.value.value = r.value : s.value = r.value;
      } else if (o) {
        const l = this.items.findIndex((u) => o(r, u) < 0);
        l === -1 ? this.items.push(r) : this.items.splice(l, 0, r);
      } else this.items.push(r);
    }
    delete(e) {
      const t = ls(this.items, e);
      return t ? this.items.splice(this.items.indexOf(t), 1).length > 0 : false;
    }
    get(e, t) {
      var _a2;
      const s = (_a2 = ls(this.items, e)) == null ? void 0 : _a2.value;
      return (!t && sn(s) ? s.value : s) ?? void 0;
    }
    has(e) {
      return !!ls(this.items, e);
    }
    set(e, t) {
      this.add(new Dn(e, t), true);
    }
    toJSON(e, t, r) {
      const s = r ? new r() : (t == null ? void 0 : t.mapAsMap) ? /* @__PURE__ */ new Map() : {};
      (t == null ? void 0 : t.onCreate) && t.onCreate(s);
      for (const o of this.items) Zh(t, s, o);
      return s;
    }
    toString(e, t, r) {
      if (!e) return JSON.stringify(this);
      for (const s of this.items) if (!vn(s)) throw new Error(`Map items must all be pairs; found ${JSON.stringify(s)} instead`);
      return !e.allNullValues && this.hasAllNullValues(false) && (e = Object.assign({}, e, {
        allNullValues: true
      })), ef(this, e, {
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
  const Ys = {
    collection: "map",
    default: true,
    nodeClass: tr,
    tag: "tag:yaml.org,2002:map",
    resolve(n, e) {
      return Ni(n) || e("Expected a mapping for this tag"), n;
    },
    createNode: (n, e, t) => tr.from(n, e, t)
  };
  class fs extends Yh {
    static get tagName() {
      return "tag:yaml.org,2002:seq";
    }
    constructor(e) {
      super(js, e), this.items = [];
    }
    add(e) {
      this.items.push(e);
    }
    delete(e) {
      const t = io(e);
      return typeof t != "number" ? false : this.items.splice(t, 1).length > 0;
    }
    get(e, t) {
      const r = io(e);
      if (typeof r != "number") return;
      const s = this.items[r];
      return !t && sn(s) ? s.value : s;
    }
    has(e) {
      const t = io(e);
      return typeof t == "number" && t < this.items.length;
    }
    set(e, t) {
      const r = io(e);
      if (typeof r != "number") throw new Error(`Expected a valid index, not ${e}.`);
      const s = this.items[r];
      sn(s) && qh(t) ? s.value = t : this.items[r] = t;
    }
    toJSON(e, t) {
      const r = [];
      (t == null ? void 0 : t.onCreate) && t.onCreate(r);
      let s = 0;
      for (const o of this.items) r.push(nr(o, String(s++), t));
      return r;
    }
    toString(e, t, r) {
      return e ? ef(this, e, {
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
      const { replacer: s } = r, o = new this(e);
      if (t && Symbol.iterator in Object(t)) {
        let l = 0;
        for (let u of t) {
          if (typeof s == "function") {
            const h = t instanceof Set ? u : String(l++);
            u = s.call(t, h, u);
          }
          o.items.push(Pi(u, void 0, r));
        }
      }
      return o;
    }
  }
  function io(n) {
    let e = sn(n) ? n.value : n;
    return e && typeof e == "string" && (e = Number(e)), typeof e == "number" && Number.isInteger(e) && e >= 0 ? e : null;
  }
  const Gs = {
    collection: "seq",
    default: true,
    nodeClass: fs,
    tag: "tag:yaml.org,2002:seq",
    resolve(n, e) {
      return Di(n) || e("Expected a sequence for this tag"), n;
    },
    createNode: (n, e, t) => fs.from(n, e, t)
  }, ra = {
    identify: (n) => typeof n == "string",
    default: true,
    tag: "tag:yaml.org,2002:str",
    resolve: (n) => n,
    stringify(n, e, t, r) {
      return e = Object.assign({
        actualString: true
      }, e), Rc(n, e, t, r);
    }
  }, sa = {
    identify: (n) => n == null,
    createNode: () => new ct(null),
    default: true,
    tag: "tag:yaml.org,2002:null",
    test: /^(?:~|[Nn]ull|NULL)?$/,
    resolve: () => new ct(null),
    stringify: ({ source: n }, e) => typeof n == "string" && sa.test.test(n) ? n : e.options.nullStr
  }, Ic = {
    identify: (n) => typeof n == "boolean",
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,
    resolve: (n) => new ct(n[0] === "t" || n[0] === "T"),
    stringify({ source: n, value: e }, t) {
      if (n && Ic.test.test(n)) {
        const r = n[0] === "t" || n[0] === "T";
        if (e === r) return n;
      }
      return e ? t.options.trueStr : t.options.falseStr;
    }
  };
  function pr({ format: n, minFractionDigits: e, tag: t, value: r }) {
    if (typeof r == "bigint") return String(r);
    const s = typeof r == "number" ? r : Number(r);
    if (!isFinite(s)) return isNaN(s) ? ".nan" : s < 0 ? "-.inf" : ".inf";
    let o = Object.is(r, -0) ? "-0" : JSON.stringify(r);
    if (!n && e && (!t || t === "tag:yaml.org,2002:float") && /^-?\d/.test(o) && !o.includes("e")) {
      let l = o.indexOf(".");
      l < 0 && (l = o.length, o += ".");
      let u = e - (o.length - l - 1);
      for (; u-- > 0; ) o += "0";
    }
    return o;
  }
  const tf = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
    resolve: (n) => n.slice(-3).toLowerCase() === "nan" ? NaN : n[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
    stringify: pr
  }, nf = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "EXP",
    test: /^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,
    resolve: (n) => parseFloat(n),
    stringify(n) {
      const e = Number(n.value);
      return isFinite(e) ? e.toExponential() : pr(n);
    }
  }, rf = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,
    resolve(n) {
      const e = new ct(parseFloat(n)), t = n.indexOf(".");
      return t !== -1 && n[n.length - 1] === "0" && (e.minFractionDigits = n.length - t - 1), e;
    },
    stringify: pr
  }, ia = (n) => typeof n == "bigint" || Number.isInteger(n), Oc = (n, e, t, { intAsBigInt: r }) => r ? BigInt(n) : parseInt(n.substring(e), t);
  function sf(n, e, t) {
    const { value: r } = n;
    return ia(r) && r >= 0 ? t + r.toString(e) : pr(n);
  }
  const of = {
    identify: (n) => ia(n) && n >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^0o[0-7]+$/,
    resolve: (n, e, t) => Oc(n, 2, 8, t),
    stringify: (n) => sf(n, 8, "0o")
  }, af = {
    identify: ia,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9]+$/,
    resolve: (n, e, t) => Oc(n, 0, 10, t),
    stringify: pr
  }, lf = {
    identify: (n) => ia(n) && n >= 0,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^0x[0-9a-fA-F]+$/,
    resolve: (n, e, t) => Oc(n, 2, 16, t),
    stringify: (n) => sf(n, 16, "0x")
  }, G0 = [
    Ys,
    Gs,
    ra,
    sa,
    Ic,
    of,
    af,
    lf,
    tf,
    nf,
    rf
  ];
  function ad(n) {
    return typeof n == "bigint" || Number.isInteger(n);
  }
  const oo = ({ value: n }) => JSON.stringify(n), X0 = [
    {
      identify: (n) => typeof n == "string",
      default: true,
      tag: "tag:yaml.org,2002:str",
      resolve: (n) => n,
      stringify: oo
    },
    {
      identify: (n) => n == null,
      createNode: () => new ct(null),
      default: true,
      tag: "tag:yaml.org,2002:null",
      test: /^null$/,
      resolve: () => null,
      stringify: oo
    },
    {
      identify: (n) => typeof n == "boolean",
      default: true,
      tag: "tag:yaml.org,2002:bool",
      test: /^true$|^false$/,
      resolve: (n) => n === "true",
      stringify: oo
    },
    {
      identify: ad,
      default: true,
      tag: "tag:yaml.org,2002:int",
      test: /^-?(?:0|[1-9][0-9]*)$/,
      resolve: (n, e, { intAsBigInt: t }) => t ? BigInt(n) : parseInt(n, 10),
      stringify: ({ value: n }) => ad(n) ? n.toString() : JSON.stringify(n)
    },
    {
      identify: (n) => typeof n == "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      test: /^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,
      resolve: (n) => parseFloat(n),
      stringify: oo
    }
  ], K0 = {
    default: true,
    tag: "",
    test: /^/,
    resolve(n, e) {
      return e(`Unresolved plain scalar ${JSON.stringify(n)}`), n;
    }
  }, J0 = [
    Ys,
    Gs
  ].concat(X0, K0), Fc = {
    identify: (n) => n instanceof Uint8Array,
    default: false,
    tag: "tag:yaml.org,2002:binary",
    resolve(n, e) {
      if (typeof atob == "function") {
        const t = atob(n.replace(/[\n\r]/g, "")), r = new Uint8Array(t.length);
        for (let s = 0; s < t.length; ++s) r[s] = t.charCodeAt(s);
        return r;
      } else return e("This environment does not support reading binary tags; either Buffer or atob is required"), n;
    },
    stringify({ comment: n, type: e, value: t }, r, s, o) {
      if (!t) return "";
      const l = t;
      let u;
      if (typeof btoa == "function") {
        let h = "";
        for (let f = 0; f < l.length; ++f) h += String.fromCharCode(l[f]);
        u = btoa(h);
      } else throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");
      if (e ?? (e = ct.BLOCK_LITERAL), e !== ct.QUOTE_DOUBLE) {
        const h = Math.max(r.options.lineWidth - r.indent.length, r.options.minContentWidth), f = Math.ceil(u.length / h), g = new Array(f);
        for (let v = 0, y = 0; v < f; ++v, y += h) g[v] = u.substr(y, h);
        u = g.join(e === ct.BLOCK_LITERAL ? `
` : " ");
      }
      return Rc({
        comment: n,
        type: e,
        value: u
      }, r, s, o);
    }
  };
  function cf(n, e) {
    if (Di(n)) for (let t = 0; t < n.items.length; ++t) {
      let r = n.items[t];
      if (!vn(r)) {
        if (Ni(r)) {
          r.items.length > 1 && e("Each pair must have its own sequence indicator");
          const s = r.items[0] || new Dn(new ct(null));
          if (r.commentBefore && (s.key.commentBefore = s.key.commentBefore ? `${r.commentBefore}
${s.key.commentBefore}` : r.commentBefore), r.comment) {
            const o = s.value ?? s.key;
            o.comment = o.comment ? `${r.comment}
${o.comment}` : r.comment;
          }
          r = s;
        }
        n.items[t] = vn(r) ? r : new Dn(r);
      }
    }
    else e("Expected a sequence for this tag");
    return n;
  }
  function uf(n, e, t) {
    const { replacer: r } = t, s = new fs(n);
    s.tag = "tag:yaml.org,2002:pairs";
    let o = 0;
    if (e && Symbol.iterator in Object(e)) for (let l of e) {
      typeof r == "function" && (l = r.call(e, String(o++), l));
      let u, h;
      if (Array.isArray(l)) if (l.length === 2) u = l[0], h = l[1];
      else throw new TypeError(`Expected [key, value] tuple: ${l}`);
      else if (l && l instanceof Object) {
        const f = Object.keys(l);
        if (f.length === 1) u = f[0], h = l[u];
        else throw new TypeError(`Expected tuple with one key, not ${f.length} keys`);
      } else u = l;
      s.items.push(Lc(u, h, t));
    }
    return s;
  }
  const Nc = {
    collection: "seq",
    default: false,
    tag: "tag:yaml.org,2002:pairs",
    resolve: cf,
    createNode: uf
  };
  class Is extends fs {
    constructor() {
      super(), this.add = tr.prototype.add.bind(this), this.delete = tr.prototype.delete.bind(this), this.get = tr.prototype.get.bind(this), this.has = tr.prototype.has.bind(this), this.set = tr.prototype.set.bind(this), this.tag = Is.tag;
    }
    toJSON(e, t) {
      if (!t) return super.toJSON(e);
      const r = /* @__PURE__ */ new Map();
      (t == null ? void 0 : t.onCreate) && t.onCreate(r);
      for (const s of this.items) {
        let o, l;
        if (vn(s) ? (o = nr(s.key, "", t), l = nr(s.value, o, t)) : o = nr(s, "", t), r.has(o)) throw new Error("Ordered maps must not include duplicate keys");
        r.set(o, l);
      }
      return r;
    }
    static from(e, t, r) {
      const s = uf(e, t, r), o = new this();
      return o.items = s.items, o;
    }
  }
  Is.tag = "tag:yaml.org,2002:omap";
  const Dc = {
    collection: "seq",
    identify: (n) => n instanceof Map,
    nodeClass: Is,
    default: false,
    tag: "tag:yaml.org,2002:omap",
    resolve(n, e) {
      const t = cf(n, e), r = [];
      for (const { key: s } of t.items) sn(s) && (r.includes(s.value) ? e(`Ordered maps must not include duplicate keys: ${s.value}`) : r.push(s.value));
      return Object.assign(new Is(), t);
    },
    createNode: (n, e, t) => Is.from(n, e, t)
  };
  function df({ value: n, source: e }, t) {
    return e && (n ? hf : ff).test.test(e) ? e : n ? t.options.trueStr : t.options.falseStr;
  }
  const hf = {
    identify: (n) => n === true,
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,
    resolve: () => new ct(true),
    stringify: df
  }, ff = {
    identify: (n) => n === false,
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,
    resolve: () => new ct(false),
    stringify: df
  }, Q0 = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
    resolve: (n) => n.slice(-3).toLowerCase() === "nan" ? NaN : n[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
    stringify: pr
  }, Z0 = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "EXP",
    test: /^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,
    resolve: (n) => parseFloat(n.replace(/_/g, "")),
    stringify(n) {
      const e = Number(n.value);
      return isFinite(e) ? e.toExponential() : pr(n);
    }
  }, e1 = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,
    resolve(n) {
      const e = new ct(parseFloat(n.replace(/_/g, ""))), t = n.indexOf(".");
      if (t !== -1) {
        const r = n.substring(t + 1).replace(/_/g, "");
        r[r.length - 1] === "0" && (e.minFractionDigits = r.length);
      }
      return e;
    },
    stringify: pr
  }, Bi = (n) => typeof n == "bigint" || Number.isInteger(n);
  function oa(n, e, t, { intAsBigInt: r }) {
    const s = n[0];
    if ((s === "-" || s === "+") && (e += 1), n = n.substring(e).replace(/_/g, ""), r) {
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
      const l = BigInt(n);
      return s === "-" ? BigInt(-1) * l : l;
    }
    const o = parseInt(n, t);
    return s === "-" ? -1 * o : o;
  }
  function Bc(n, e, t) {
    const { value: r } = n;
    if (Bi(r)) {
      const s = r.toString(e);
      return r < 0 ? "-" + t + s.substr(1) : t + s;
    }
    return pr(n);
  }
  const t1 = {
    identify: Bi,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "BIN",
    test: /^[-+]?0b[0-1_]+$/,
    resolve: (n, e, t) => oa(n, 2, 2, t),
    stringify: (n) => Bc(n, 2, "0b")
  }, n1 = {
    identify: Bi,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "OCT",
    test: /^[-+]?0[0-7_]+$/,
    resolve: (n, e, t) => oa(n, 1, 8, t),
    stringify: (n) => Bc(n, 8, "0")
  }, r1 = {
    identify: Bi,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^[-+]?[0-9][0-9_]*$/,
    resolve: (n, e, t) => oa(n, 0, 10, t),
    stringify: pr
  }, s1 = {
    identify: Bi,
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "HEX",
    test: /^[-+]?0x[0-9a-fA-F_]+$/,
    resolve: (n, e, t) => oa(n, 2, 16, t),
    stringify: (n) => Bc(n, 16, "0x")
  };
  class Os extends tr {
    constructor(e) {
      super(e), this.tag = Os.tag;
    }
    add(e) {
      let t;
      vn(e) ? t = e : e && typeof e == "object" && "key" in e && "value" in e && e.value === null ? t = new Dn(e.key, null) : t = new Dn(e, null), ls(this.items, t.key) || this.items.push(t);
    }
    get(e, t) {
      const r = ls(this.items, e);
      return !t && vn(r) ? sn(r.key) ? r.key.value : r.key : r;
    }
    set(e, t) {
      if (typeof t != "boolean") throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof t}`);
      const r = ls(this.items, e);
      r && !t ? this.items.splice(this.items.indexOf(r), 1) : !r && t && this.items.push(new Dn(e));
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
      const { replacer: s } = r, o = new this(e);
      if (t && Symbol.iterator in Object(t)) for (let l of t) typeof s == "function" && (l = s.call(t, l, l)), o.items.push(Lc(l, null, r));
      return o;
    }
  }
  Os.tag = "tag:yaml.org,2002:set";
  const $c = {
    collection: "map",
    identify: (n) => n instanceof Set,
    nodeClass: Os,
    default: false,
    tag: "tag:yaml.org,2002:set",
    createNode: (n, e, t) => Os.from(n, e, t),
    resolve(n, e) {
      if (Ni(n)) {
        if (n.hasAllNullValues(true)) return Object.assign(new Os(), n);
        e("Set items must all have null values");
      } else e("Expected a mapping for this tag");
      return n;
    }
  };
  function Uc(n, e) {
    const t = n[0], r = t === "-" || t === "+" ? n.substring(1) : n, s = (l) => e ? BigInt(l) : Number(l), o = r.replace(/_/g, "").split(":").reduce((l, u) => l * s(60) + s(u), s(0));
    return t === "-" ? s(-1) * o : o;
  }
  function pf(n) {
    let { value: e } = n, t = (l) => l;
    if (typeof e == "bigint") t = (l) => BigInt(l);
    else if (isNaN(e) || !isFinite(e)) return pr(n);
    let r = "";
    e < 0 && (r = "-", e *= t(-1));
    const s = t(60), o = [
      e % s
    ];
    return e < 60 ? o.unshift(0) : (e = (e - o[0]) / s, o.unshift(e % s), e >= 60 && (e = (e - o[0]) / s, o.unshift(e))), r + o.map((l) => String(l).padStart(2, "0")).join(":").replace(/000000\d*$/, "");
  }
  const mf = {
    identify: (n) => typeof n == "bigint" || Number.isInteger(n),
    default: true,
    tag: "tag:yaml.org,2002:int",
    format: "TIME",
    test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,
    resolve: (n, e, { intAsBigInt: t }) => Uc(n, t),
    stringify: pf
  }, gf = {
    identify: (n) => typeof n == "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    format: "TIME",
    test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,
    resolve: (n) => Uc(n, false),
    stringify: pf
  }, aa = {
    identify: (n) => n instanceof Date,
    default: true,
    tag: "tag:yaml.org,2002:timestamp",
    test: RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),
    resolve(n) {
      const e = n.match(aa.test);
      if (!e) throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");
      const [, t, r, s, o, l, u] = e.map(Number), h = e[7] ? Number((e[7] + "00").substr(1, 3)) : 0;
      let f = Date.UTC(t, r - 1, s, o || 0, l || 0, u || 0, h);
      const g = e[8];
      if (g && g !== "Z") {
        let v = Uc(g, false);
        Math.abs(v) < 30 && (v *= 60), f -= 6e4 * v;
      }
      return new Date(f);
    },
    stringify: ({ value: n }) => (n == null ? void 0 : n.toISOString().replace(/(T00:00:00)?\.000Z$/, "")) ?? ""
  }, ld = [
    Ys,
    Gs,
    ra,
    sa,
    hf,
    ff,
    t1,
    n1,
    r1,
    s1,
    Q0,
    Z0,
    e1,
    Fc,
    Rr,
    Dc,
    Nc,
    $c,
    mf,
    gf,
    aa
  ], cd = /* @__PURE__ */ new Map([
    [
      "core",
      G0
    ],
    [
      "failsafe",
      [
        Ys,
        Gs,
        ra
      ]
    ],
    [
      "json",
      J0
    ],
    [
      "yaml11",
      ld
    ],
    [
      "yaml-1.1",
      ld
    ]
  ]), ud = {
    binary: Fc,
    bool: Ic,
    float: rf,
    floatExp: nf,
    floatNaN: tf,
    floatTime: gf,
    int: af,
    intHex: lf,
    intOct: of,
    intTime: mf,
    map: Ys,
    merge: Rr,
    null: sa,
    omap: Dc,
    pairs: Nc,
    seq: Gs,
    set: $c,
    timestamp: aa
  }, i1 = {
    "tag:yaml.org,2002:binary": Fc,
    "tag:yaml.org,2002:merge": Rr,
    "tag:yaml.org,2002:omap": Dc,
    "tag:yaml.org,2002:pairs": Nc,
    "tag:yaml.org,2002:set": $c,
    "tag:yaml.org,2002:timestamp": aa
  };
  function Ka(n, e, t) {
    const r = cd.get(e);
    if (r && !n) return t && !r.includes(Rr) ? r.concat(Rr) : r.slice();
    let s = r;
    if (!s) if (Array.isArray(n)) s = [];
    else {
      const o = Array.from(cd.keys()).filter((l) => l !== "yaml11").map((l) => JSON.stringify(l)).join(", ");
      throw new Error(`Unknown schema "${e}"; use one of ${o} or define customTags array`);
    }
    if (Array.isArray(n)) for (const o of n) s = s.concat(o);
    else typeof n == "function" && (s = n(s.slice()));
    return t && (s = s.concat(Rr)), s.reduce((o, l) => {
      const u = typeof l == "string" ? ud[l] : l;
      if (!u) {
        const h = JSON.stringify(l), f = Object.keys(ud).map((g) => JSON.stringify(g)).join(", ");
        throw new Error(`Unknown custom tag ${h}; use one of ${f}`);
      }
      return o.includes(u) || o.push(u), o;
    }, []);
  }
  const o1 = (n, e) => n.key < e.key ? -1 : n.key > e.key ? 1 : 0;
  class Wc {
    constructor({ compat: e, customTags: t, merge: r, resolveKnownTags: s, schema: o, sortMapEntries: l, toStringDefaults: u }) {
      this.compat = Array.isArray(e) ? Ka(e, "compat") : e ? Ka(null, e) : null, this.name = typeof o == "string" && o || "core", this.knownTags = s ? i1 : {}, this.tags = Ka(t, this.name, r), this.toStringOptions = u ?? null, Object.defineProperty(this, qr, {
        value: Ys
      }), Object.defineProperty(this, wr, {
        value: ra
      }), Object.defineProperty(this, js, {
        value: Gs
      }), this.sortMapEntries = typeof l == "function" ? l : l === true ? o1 : null;
    }
    clone() {
      const e = Object.create(Wc.prototype, Object.getOwnPropertyDescriptors(this));
      return e.tags = this.tags.slice(), e;
    }
  }
  function a1(n, e) {
    var _a2;
    const t = [];
    let r = e.directives === true;
    if (e.directives !== false && n.directives) {
      const h = n.directives.toString(n);
      h ? (t.push(h), r = true) : n.directives.docStart && (r = true);
    }
    r && t.push("---");
    const s = Xh(n, e), { commentString: o } = s.options;
    if (n.commentBefore) {
      t.length !== 1 && t.unshift("");
      const h = o(n.commentBefore);
      t.unshift(Tr(h, ""));
    }
    let l = false, u = null;
    if (n.contents) {
      if (gn(n.contents)) {
        if (n.contents.spaceBefore && r && t.push(""), n.contents.commentBefore) {
          const g = o(n.contents.commentBefore);
          t.push(Tr(g, ""));
        }
        s.forceBlockIndent = !!n.comment, u = n.contents.comment;
      }
      const h = u ? void 0 : () => l = true;
      let f = Us(n.contents, s, () => u = null, h);
      u && (f += as(f, "", o(u))), (f[0] === "|" || f[0] === ">") && t[t.length - 1] === "---" ? t[t.length - 1] = `--- ${f}` : t.push(f);
    } else t.push(Us(n.contents, s));
    if ((_a2 = n.directives) == null ? void 0 : _a2.docEnd) if (n.comment) {
      const h = o(n.comment);
      h.includes(`
`) ? (t.push("..."), t.push(Tr(h, ""))) : t.push(`... ${h}`);
    } else t.push("...");
    else {
      let h = n.comment;
      h && l && (h = h.replace(/^\n+/, "")), h && ((!l || u) && t[t.length - 1] !== "" && t.push(""), t.push(Tr(o(h), "")));
    }
    return t.join(`
`) + `
`;
  }
  class $i {
    constructor(e, t, r) {
      this.commentBefore = null, this.comment = null, this.errors = [], this.warnings = [], Object.defineProperty(this, sr, {
        value: Yl
      });
      let s = null;
      typeof t == "function" || Array.isArray(t) ? s = t : r === void 0 && t && (r = t, t = void 0);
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
      (r == null ? void 0 : r._directives) ? (this.directives = r._directives.atDocument(), this.directives.yaml.explicit && (l = this.directives.yaml.version)) : this.directives = new Fn({
        version: l
      }), this.setSchema(l, r), this.contents = e === void 0 ? null : this.createNode(e, s, r);
    }
    clone() {
      const e = Object.create($i.prototype, {
        [sr]: {
          value: Yl
        }
      });
      return e.commentBefore = this.commentBefore, e.comment = this.comment, e.errors = this.errors.slice(), e.warnings = this.warnings.slice(), e.options = Object.assign({}, this.options), this.directives && (e.directives = this.directives.clone()), e.schema = this.schema.clone(), e.contents = gn(this.contents) ? this.contents.clone(e.schema) : this.contents, this.range && (e.range = this.range.slice()), e;
    }
    add(e) {
      ks(this.contents) && this.contents.add(e);
    }
    addIn(e, t) {
      ks(this.contents) && this.contents.addIn(e, t);
    }
    createAlias(e, t) {
      if (!e.anchor) {
        const r = jh(this);
        e.anchor = !t || r.has(t) ? Vh(t || "a", r) : t;
      }
      return new Cc(e.anchor);
    }
    createNode(e, t, r) {
      let s;
      if (typeof t == "function") e = t.call({
        "": e
      }, "", e), s = t;
      else if (Array.isArray(t)) {
        const k = (S) => typeof S == "number" || S instanceof String || S instanceof Number, C = t.filter(k).map(String);
        C.length > 0 && (t = t.concat(C)), s = t;
      } else r === void 0 && t && (r = t, t = void 0);
      const { aliasDuplicateObjects: o, anchorPrefix: l, flow: u, keepUndefined: h, onTagObj: f, tag: g } = r ?? {}, { onAnchor: v, setAnchors: y, sourceObjects: x } = F0(this, l || "a"), T = {
        aliasDuplicateObjects: o ?? true,
        keepUndefined: h ?? false,
        onAnchor: v,
        onTagObj: f,
        replacer: s,
        schema: this.schema,
        sourceObjects: x
      }, m = Pi(e, g, T);
      return u && mn(m) && (m.flow = true), y(), m;
    }
    createPair(e, t, r = {}) {
      const s = this.createNode(e, null, r), o = this.createNode(t, null, r);
      return new Dn(s, o);
    }
    delete(e) {
      return ks(this.contents) ? this.contents.delete(e) : false;
    }
    deleteIn(e) {
      return li(e) ? this.contents == null ? false : (this.contents = null, true) : ks(this.contents) ? this.contents.deleteIn(e) : false;
    }
    get(e, t) {
      return mn(this.contents) ? this.contents.get(e, t) : void 0;
    }
    getIn(e, t) {
      return li(e) ? !t && sn(this.contents) ? this.contents.value : this.contents : mn(this.contents) ? this.contents.getIn(e, t) : void 0;
    }
    has(e) {
      return mn(this.contents) ? this.contents.has(e) : false;
    }
    hasIn(e) {
      return li(e) ? this.contents !== void 0 : mn(this.contents) ? this.contents.hasIn(e) : false;
    }
    set(e, t) {
      this.contents == null ? this.contents = Vo(this.schema, [
        e
      ], t) : ks(this.contents) && this.contents.set(e, t);
    }
    setIn(e, t) {
      li(e) ? this.contents = t : this.contents == null ? this.contents = Vo(this.schema, Array.from(e), t) : ks(this.contents) && this.contents.setIn(e, t);
    }
    setSchema(e, t = {}) {
      typeof e == "number" && (e = String(e));
      let r;
      switch (e) {
        case "1.1":
          this.directives ? this.directives.yaml.version = "1.1" : this.directives = new Fn({
            version: "1.1"
          }), r = {
            resolveKnownTags: false,
            schema: "yaml-1.1"
          };
          break;
        case "1.2":
        case "next":
          this.directives ? this.directives.yaml.version = e : this.directives = new Fn({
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
      if (t.schema instanceof Object) this.schema = t.schema;
      else if (r) this.schema = new Wc(Object.assign(r, t));
      else throw new Error("With a null YAML version, the { schema: Schema } option is required");
    }
    toJS({ json: e, jsonArg: t, mapAsMap: r, maxAliasCount: s, onAnchor: o, reviver: l } = {}) {
      const u = {
        anchors: /* @__PURE__ */ new Map(),
        doc: this,
        keep: !e,
        mapAsMap: r === true,
        mapKeyWarned: false,
        maxAliasCount: typeof s == "number" ? s : 100
      }, h = nr(this.contents, t ?? "", u);
      if (typeof o == "function") for (const { count: f, res: g } of u.anchors.values()) o(g, f);
      return typeof l == "function" ? Ps(l, {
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
      return a1(this, e);
    }
  }
  function ks(n) {
    if (mn(n)) return true;
    throw new Error("Expected a YAML collection as document contents");
  }
  class vf extends Error {
    constructor(e, t, r, s) {
      super(), this.name = e, this.code = r, this.message = s, this.pos = t;
    }
  }
  class ci extends vf {
    constructor(e, t, r) {
      super("YAMLParseError", e, t, r);
    }
  }
  class l1 extends vf {
    constructor(e, t, r) {
      super("YAMLWarning", e, t, r);
    }
  }
  const dd = (n, e) => (t) => {
    if (t.pos[0] === -1) return;
    t.linePos = t.pos.map((u) => e.linePos(u));
    const { line: r, col: s } = t.linePos[0];
    t.message += ` at line ${r}, column ${s}`;
    let o = s - 1, l = n.substring(e.lineStarts[r - 1], e.lineStarts[r]).replace(/[\n\r]+$/, "");
    if (o >= 60 && l.length > 80) {
      const u = Math.min(o - 39, l.length - 79);
      l = "\u2026" + l.substring(u), o -= u - 1;
    }
    if (l.length > 80 && (l = l.substring(0, 79) + "\u2026"), r > 1 && /^ *$/.test(l.substring(0, o))) {
      let u = n.substring(e.lineStarts[r - 2], e.lineStarts[r - 1]);
      u.length > 80 && (u = u.substring(0, 79) + `\u2026
`), l = u + l;
    }
    if (/[^ ]/.test(l)) {
      let u = 1;
      const h = t.linePos[1];
      (h == null ? void 0 : h.line) === r && h.col > s && (u = Math.max(1, Math.min(h.col - s, 80 - o)));
      const f = " ".repeat(o) + "^".repeat(u);
      t.message += `:

${l}
${f}
`;
    }
  };
  function Ws(n, { flow: e, indicator: t, next: r, offset: s, onError: o, parentIndent: l, startOnNewline: u }) {
    let h = false, f = u, g = u, v = "", y = "", x = false, T = false, m = null, k = null, C = null, S = null, O = null, M = null, F = null;
    for (const D of n) switch (T && (D.type !== "space" && D.type !== "newline" && D.type !== "comma" && o(D.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), T = false), m && (f && D.type !== "comment" && D.type !== "newline" && o(m, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), m = null), D.type) {
      case "space":
        !e && (t !== "doc-start" || (r == null ? void 0 : r.type) !== "flow-collection") && D.source.includes("	") && (m = D), g = true;
        break;
      case "comment": {
        g || o(D, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
        const V = D.source.substring(1) || " ";
        v ? v += y + V : v = V, y = "", f = false;
        break;
      }
      case "newline":
        f ? v ? v += D.source : (!M || t !== "seq-item-ind") && (h = true) : y += D.source, f = true, x = true, (k || C) && (S = D), g = true;
        break;
      case "anchor":
        k && o(D, "MULTIPLE_ANCHORS", "A node can have at most one anchor"), D.source.endsWith(":") && o(D.offset + D.source.length - 1, "BAD_ALIAS", "Anchor ending in : is ambiguous", true), k = D, F ?? (F = D.offset), f = false, g = false, T = true;
        break;
      case "tag": {
        C && o(D, "MULTIPLE_TAGS", "A node can have at most one tag"), C = D, F ?? (F = D.offset), f = false, g = false, T = true;
        break;
      }
      case t:
        (k || C) && o(D, "BAD_PROP_ORDER", `Anchors and tags must be after the ${D.source} indicator`), M && o(D, "UNEXPECTED_TOKEN", `Unexpected ${D.source} in ${e ?? "collection"}`), M = D, f = t === "seq-item-ind" || t === "explicit-key-ind", g = false;
        break;
      case "comma":
        if (e) {
          O && o(D, "UNEXPECTED_TOKEN", `Unexpected , in ${e}`), O = D, f = false, g = false;
          break;
        }
      default:
        o(D, "UNEXPECTED_TOKEN", `Unexpected ${D.type} token`), f = false, g = false;
    }
    const L = n[n.length - 1], U = L ? L.offset + L.source.length : s;
    return T && r && r.type !== "space" && r.type !== "newline" && r.type !== "comma" && (r.type !== "scalar" || r.source !== "") && o(r.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), m && (f && m.indent <= l || (r == null ? void 0 : r.type) === "block-map" || (r == null ? void 0 : r.type) === "block-seq") && o(m, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), {
      comma: O,
      found: M,
      spaceBefore: h,
      comment: v,
      hasNewline: x,
      anchor: k,
      tag: C,
      newlineAfterProp: S,
      end: U,
      start: F ?? U
    };
  }
  function Ci(n) {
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
          if (Ci(e.key) || Ci(e.value)) return true;
        }
        return false;
      default:
        return true;
    }
  }
  function Jl(n, e, t) {
    if ((e == null ? void 0 : e.type) === "flow-collection") {
      const r = e.end[0];
      r.indent === n && (r.source === "]" || r.source === "}") && Ci(e) && t(r, "BAD_INDENT", "Flow end indicator should be more indented than parent", true);
    }
  }
  function yf(n, e, t) {
    const { uniqueKeys: r } = n.options;
    if (r === false) return false;
    const s = typeof r == "function" ? r : (o, l) => o === l || sn(o) && sn(l) && o.value === l.value;
    return e.some((o) => s(o.key, t));
  }
  const hd = "All mapping items must start at the same column";
  function c1({ composeNode: n, composeEmptyNode: e }, t, r, s, o) {
    var _a2;
    const l = (o == null ? void 0 : o.nodeClass) ?? tr, u = new l(t.schema);
    t.atRoot && (t.atRoot = false);
    let h = r.offset, f = null;
    for (const g of r.items) {
      const { start: v, key: y, sep: x, value: T } = g, m = Ws(v, {
        indicator: "explicit-key-ind",
        next: y ?? (x == null ? void 0 : x[0]),
        offset: h,
        onError: s,
        parentIndent: r.indent,
        startOnNewline: true
      }), k = !m.found;
      if (k) {
        if (y && (y.type === "block-seq" ? s(h, "BLOCK_AS_IMPLICIT_KEY", "A block sequence may not be used as an implicit map key") : "indent" in y && y.indent !== r.indent && s(h, "BAD_INDENT", hd)), !m.anchor && !m.tag && !x) {
          f = m.end, m.comment && (u.comment ? u.comment += `
` + m.comment : u.comment = m.comment);
          continue;
        }
        (m.newlineAfterProp || Ci(y)) && s(y ?? v[v.length - 1], "MULTILINE_IMPLICIT_KEY", "Implicit keys need to be on a single line");
      } else ((_a2 = m.found) == null ? void 0 : _a2.indent) !== r.indent && s(h, "BAD_INDENT", hd);
      t.atKey = true;
      const C = m.end, S = y ? n(t, y, m, s) : e(t, C, v, null, m, s);
      t.schema.compat && Jl(r.indent, y, s), t.atKey = false, yf(t, u.items, S) && s(C, "DUPLICATE_KEY", "Map keys must be unique");
      const O = Ws(x ?? [], {
        indicator: "map-value-ind",
        next: T,
        offset: S.range[2],
        onError: s,
        parentIndent: r.indent,
        startOnNewline: !y || y.type === "block-scalar"
      });
      if (h = O.end, O.found) {
        k && ((T == null ? void 0 : T.type) === "block-map" && !O.hasNewline && s(h, "BLOCK_AS_IMPLICIT_KEY", "Nested mappings are not allowed in compact mappings"), t.options.strict && m.start < O.found.offset - 1024 && s(S.range, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));
        const M = T ? n(t, T, O, s) : e(t, h, x, null, O, s);
        t.schema.compat && Jl(r.indent, T, s), h = M.range[2];
        const F = new Dn(S, M);
        t.options.keepSourceTokens && (F.srcToken = g), u.items.push(F);
      } else {
        k && s(S.range, "MISSING_CHAR", "Implicit map keys need to be followed by map values"), O.comment && (S.comment ? S.comment += `
` + O.comment : S.comment = O.comment);
        const M = new Dn(S);
        t.options.keepSourceTokens && (M.srcToken = g), u.items.push(M);
      }
    }
    return f && f < h && s(f, "IMPOSSIBLE", "Map comment with trailing content"), u.range = [
      r.offset,
      h,
      f ?? h
    ], u;
  }
  function u1({ composeNode: n, composeEmptyNode: e }, t, r, s, o) {
    const l = (o == null ? void 0 : o.nodeClass) ?? fs, u = new l(t.schema);
    t.atRoot && (t.atRoot = false), t.atKey && (t.atKey = false);
    let h = r.offset, f = null;
    for (const { start: g, value: v } of r.items) {
      const y = Ws(g, {
        indicator: "seq-item-ind",
        next: v,
        offset: h,
        onError: s,
        parentIndent: r.indent,
        startOnNewline: true
      });
      if (!y.found) if (y.anchor || y.tag || v) (v == null ? void 0 : v.type) === "block-seq" ? s(y.end, "BAD_INDENT", "All sequence items must start at the same column") : s(h, "MISSING_CHAR", "Sequence item without - indicator");
      else {
        f = y.end, y.comment && (u.comment = y.comment);
        continue;
      }
      const x = v ? n(t, v, y, s) : e(t, y.end, g, null, y, s);
      t.schema.compat && Jl(r.indent, v, s), h = x.range[2], u.items.push(x);
    }
    return u.range = [
      r.offset,
      h,
      f ?? h
    ], u;
  }
  function Ui(n, e, t, r) {
    let s = "";
    if (n) {
      let o = false, l = "";
      for (const u of n) {
        const { source: h, type: f } = u;
        switch (f) {
          case "space":
            o = true;
            break;
          case "comment": {
            t && !o && r(u, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
            const g = h.substring(1) || " ";
            s ? s += l + g : s = g, l = "";
            break;
          }
          case "newline":
            s && (l += h), o = true;
            break;
          default:
            r(u, "UNEXPECTED_TOKEN", `Unexpected ${f} at node end`);
        }
        e += h.length;
      }
    }
    return {
      comment: s,
      offset: e
    };
  }
  const Ja = "Block collections are not allowed within flow collections", Qa = (n) => n && (n.type === "block-map" || n.type === "block-seq");
  function d1({ composeNode: n, composeEmptyNode: e }, t, r, s, o) {
    var _a2;
    const l = r.start.source === "{", u = l ? "flow map" : "flow sequence", h = (o == null ? void 0 : o.nodeClass) ?? (l ? tr : fs), f = new h(t.schema);
    f.flow = true;
    const g = t.atRoot;
    g && (t.atRoot = false), t.atKey && (t.atKey = false);
    let v = r.offset + r.start.source.length;
    for (let k = 0; k < r.items.length; ++k) {
      const C = r.items[k], { start: S, key: O, sep: M, value: F } = C, L = Ws(S, {
        flow: u,
        indicator: "explicit-key-ind",
        next: O ?? (M == null ? void 0 : M[0]),
        offset: v,
        onError: s,
        parentIndent: r.indent,
        startOnNewline: false
      });
      if (!L.found) {
        if (!L.anchor && !L.tag && !M && !F) {
          k === 0 && L.comma ? s(L.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${u}`) : k < r.items.length - 1 && s(L.start, "UNEXPECTED_TOKEN", `Unexpected empty item in ${u}`), L.comment && (f.comment ? f.comment += `
` + L.comment : f.comment = L.comment), v = L.end;
          continue;
        }
        !l && t.options.strict && Ci(O) && s(O, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
      }
      if (k === 0) L.comma && s(L.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${u}`);
      else if (L.comma || s(L.start, "MISSING_CHAR", `Missing , between ${u} items`), L.comment) {
        let U = "";
        e: for (const D of S) switch (D.type) {
          case "comma":
          case "space":
            break;
          case "comment":
            U = D.source.substring(1);
            break e;
          default:
            break e;
        }
        if (U) {
          let D = f.items[f.items.length - 1];
          vn(D) && (D = D.value ?? D.key), D.comment ? D.comment += `
` + U : D.comment = U, L.comment = L.comment.substring(U.length + 1);
        }
      }
      if (!l && !M && !L.found) {
        const U = F ? n(t, F, L, s) : e(t, L.end, M, null, L, s);
        f.items.push(U), v = U.range[2], Qa(F) && s(U.range, "BLOCK_IN_FLOW", Ja);
      } else {
        t.atKey = true;
        const U = L.end, D = O ? n(t, O, L, s) : e(t, U, S, null, L, s);
        Qa(O) && s(D.range, "BLOCK_IN_FLOW", Ja), t.atKey = false;
        const V = Ws(M ?? [], {
          flow: u,
          indicator: "map-value-ind",
          next: F,
          offset: D.range[2],
          onError: s,
          parentIndent: r.indent,
          startOnNewline: false
        });
        if (V.found) {
          if (!l && !L.found && t.options.strict) {
            if (M) for (const ee of M) {
              if (ee === V.found) break;
              if (ee.type === "newline") {
                s(ee, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
                break;
              }
            }
            L.start < V.found.offset - 1024 && s(V.found, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit flow sequence key");
          }
        } else F && ("source" in F && ((_a2 = F.source) == null ? void 0 : _a2[0]) === ":" ? s(F, "MISSING_CHAR", `Missing space after : in ${u}`) : s(V.start, "MISSING_CHAR", `Missing , or : between ${u} items`));
        const le = F ? n(t, F, V, s) : V.found ? e(t, V.end, M, null, V, s) : null;
        le ? Qa(F) && s(le.range, "BLOCK_IN_FLOW", Ja) : V.comment && (D.comment ? D.comment += `
` + V.comment : D.comment = V.comment);
        const de = new Dn(D, le);
        if (t.options.keepSourceTokens && (de.srcToken = C), l) {
          const ee = f;
          yf(t, ee.items, D) && s(U, "DUPLICATE_KEY", "Map keys must be unique"), ee.items.push(de);
        } else {
          const ee = new tr(t.schema);
          ee.flow = true, ee.items.push(de);
          const me = (le ?? D).range;
          ee.range = [
            D.range[0],
            me[1],
            me[2]
          ], f.items.push(ee);
        }
        v = le ? le.range[2] : V.end;
      }
    }
    const y = l ? "}" : "]", [x, ...T] = r.end;
    let m = v;
    if ((x == null ? void 0 : x.source) === y) m = x.offset + x.source.length;
    else {
      const k = u[0].toUpperCase() + u.substring(1), C = g ? `${k} must end with a ${y}` : `${k} in block collection must be sufficiently indented and end with a ${y}`;
      s(v, g ? "MISSING_CHAR" : "BAD_INDENT", C), x && x.source.length !== 1 && T.unshift(x);
    }
    if (T.length > 0) {
      const k = Ui(T, m, t.options.strict, s);
      k.comment && (f.comment ? f.comment += `
` + k.comment : f.comment = k.comment), f.range = [
        r.offset,
        m,
        k.offset
      ];
    } else f.range = [
      r.offset,
      m,
      m
    ];
    return f;
  }
  function Za(n, e, t, r, s, o) {
    const l = t.type === "block-map" ? c1(n, e, t, r, o) : t.type === "block-seq" ? u1(n, e, t, r, o) : d1(n, e, t, r, o), u = l.constructor;
    return s === "!" || s === u.tagName ? (l.tag = u.tagName, l) : (s && (l.tag = s), l);
  }
  function h1(n, e, t, r, s) {
    var _a2;
    const o = r.tag, l = o ? e.directives.tagName(o.source, (y) => s(o, "TAG_RESOLVE_FAILED", y)) : null;
    if (t.type === "block-seq") {
      const { anchor: y, newlineAfterProp: x } = r, T = y && o ? y.offset > o.offset ? y : o : y ?? o;
      T && (!x || x.offset < T.offset) && s(T, "MISSING_CHAR", "Missing newline after block sequence props");
    }
    const u = t.type === "block-map" ? "map" : t.type === "block-seq" ? "seq" : t.start.source === "{" ? "map" : "seq";
    if (!o || !l || l === "!" || l === tr.tagName && u === "map" || l === fs.tagName && u === "seq") return Za(n, e, t, s, l);
    let h = e.schema.tags.find((y) => y.tag === l && y.collection === u);
    if (!h) {
      const y = e.schema.knownTags[l];
      if ((y == null ? void 0 : y.collection) === u) e.schema.tags.push(Object.assign({}, y, {
        default: false
      })), h = y;
      else return y ? s(o, "BAD_COLLECTION_TYPE", `${y.tag} used for ${u} collection, but expects ${y.collection ?? "scalar"}`, true) : s(o, "TAG_RESOLVE_FAILED", `Unresolved tag: ${l}`, true), Za(n, e, t, s, l);
    }
    const f = Za(n, e, t, s, l, h), g = ((_a2 = h.resolve) == null ? void 0 : _a2.call(h, f, (y) => s(o, "TAG_RESOLVE_FAILED", y), e.options)) ?? f, v = gn(g) ? g : new ct(g);
    return v.range = f.range, v.tag = l, (h == null ? void 0 : h.format) && (v.format = h.format), v;
  }
  function f1(n, e, t) {
    const r = e.offset, s = p1(e, n.options.strict, t);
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
    const o = s.mode === ">" ? ct.BLOCK_FOLDED : ct.BLOCK_LITERAL, l = e.source ? m1(e.source) : [];
    let u = l.length;
    for (let m = l.length - 1; m >= 0; --m) {
      const k = l[m][1];
      if (k === "" || k === "\r") u = m;
      else break;
    }
    if (u === 0) {
      const m = s.chomp === "+" && l.length > 0 ? `
`.repeat(Math.max(1, l.length - 1)) : "";
      let k = r + s.length;
      return e.source && (k += e.source.length), {
        value: m,
        type: o,
        comment: s.comment,
        range: [
          r,
          k,
          k
        ]
      };
    }
    let h = e.indent + s.indent, f = e.offset + s.length, g = 0;
    for (let m = 0; m < u; ++m) {
      const [k, C] = l[m];
      if (C === "" || C === "\r") s.indent === 0 && k.length > h && (h = k.length);
      else {
        k.length < h && t(f + k.length, "MISSING_CHAR", "Block scalars with more-indented leading empty lines must use an explicit indentation indicator"), s.indent === 0 && (h = k.length), g = m, h === 0 && !n.atRoot && t(f, "BAD_INDENT", "Block scalar values in collections must be indented");
        break;
      }
      f += k.length + C.length + 1;
    }
    for (let m = l.length - 1; m >= u; --m) l[m][0].length > h && (u = m + 1);
    let v = "", y = "", x = false;
    for (let m = 0; m < g; ++m) v += l[m][0].slice(h) + `
`;
    for (let m = g; m < u; ++m) {
      let [k, C] = l[m];
      f += k.length + C.length + 1;
      const S = C[C.length - 1] === "\r";
      if (S && (C = C.slice(0, -1)), C && k.length < h) {
        const M = `Block scalar lines must not be less indented than their ${s.indent ? "explicit indentation indicator" : "first line"}`;
        t(f - C.length - (S ? 2 : 1), "BAD_INDENT", M), k = "";
      }
      o === ct.BLOCK_LITERAL ? (v += y + k.slice(h) + C, y = `
`) : k.length > h || C[0] === "	" ? (y === " " ? y = `
` : !x && y === `
` && (y = `

`), v += y + k.slice(h) + C, y = `
`, x = true) : C === "" ? y === `
` ? v += `
` : y = `
` : (v += y + C, y = " ", x = false);
    }
    switch (s.chomp) {
      case "-":
        break;
      case "+":
        for (let m = u; m < l.length; ++m) v += `
` + l[m][0].slice(h);
        v[v.length - 1] !== `
` && (v += `
`);
        break;
      default:
        v += `
`;
    }
    const T = r + s.length + e.source.length;
    return {
      value: v,
      type: o,
      comment: s.comment,
      range: [
        r,
        T,
        T
      ]
    };
  }
  function p1({ offset: n, props: e }, t, r) {
    if (e[0].type !== "block-scalar-header") return r(e[0], "IMPOSSIBLE", "Block scalar header not found"), null;
    const { source: s } = e[0], o = s[0];
    let l = 0, u = "", h = -1;
    for (let y = 1; y < s.length; ++y) {
      const x = s[y];
      if (!u && (x === "-" || x === "+")) u = x;
      else {
        const T = Number(x);
        !l && T ? l = T : h === -1 && (h = n + y);
      }
    }
    h !== -1 && r(h, "UNEXPECTED_TOKEN", `Block scalar header includes extra characters: ${s}`);
    let f = false, g = "", v = s.length;
    for (let y = 1; y < e.length; ++y) {
      const x = e[y];
      switch (x.type) {
        case "space":
          f = true;
        case "newline":
          v += x.source.length;
          break;
        case "comment":
          t && !f && r(x, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters"), v += x.source.length, g = x.source.substring(1);
          break;
        case "error":
          r(x, "UNEXPECTED_TOKEN", x.message), v += x.source.length;
          break;
        default: {
          const T = `Unexpected token in block scalar header: ${x.type}`;
          r(x, "UNEXPECTED_TOKEN", T);
          const m = x.source;
          m && typeof m == "string" && (v += m.length);
        }
      }
    }
    return {
      mode: o,
      indent: l,
      chomp: u,
      comment: g,
      length: v
    };
  }
  function m1(n) {
    const e = n.split(/\n( *)/), t = e[0], r = t.match(/^( *)/), o = [
      (r == null ? void 0 : r[1]) ? [
        r[1],
        t.slice(r[1].length)
      ] : [
        "",
        t
      ]
    ];
    for (let l = 1; l < e.length; l += 2) o.push([
      e[l],
      e[l + 1]
    ]);
    return o;
  }
  function g1(n, e, t) {
    const { offset: r, type: s, source: o, end: l } = n;
    let u, h;
    const f = (y, x, T) => t(r + y, x, T);
    switch (s) {
      case "scalar":
        u = ct.PLAIN, h = v1(o, f);
        break;
      case "single-quoted-scalar":
        u = ct.QUOTE_SINGLE, h = y1(o, f);
        break;
      case "double-quoted-scalar":
        u = ct.QUOTE_DOUBLE, h = b1(o, f);
        break;
      default:
        return t(n, "UNEXPECTED_TOKEN", `Expected a flow scalar value, but found: ${s}`), {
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
    const g = r + o.length, v = Ui(l, g, e, t);
    return {
      value: h,
      type: u,
      comment: v.comment,
      range: [
        r,
        g,
        v.offset
      ]
    };
  }
  function v1(n, e) {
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
    return t && e(0, "BAD_SCALAR_START", `Plain value cannot start with ${t}`), bf(n);
  }
  function y1(n, e) {
    return (n[n.length - 1] !== "'" || n.length === 1) && e(n.length, "MISSING_CHAR", "Missing closing 'quote"), bf(n.slice(1, -1)).replace(/''/g, "'");
  }
  function bf(n) {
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
    let s = r[1], o = " ", l = e.lastIndex;
    for (t.lastIndex = l; r = t.exec(n); ) r[1] === "" ? o === `
` ? s += o : o = `
` : (s += o + r[1], o = " "), l = t.lastIndex;
    const u = /[ \t]*(.*)/sy;
    return u.lastIndex = l, r = u.exec(n), s + o + ((r == null ? void 0 : r[1]) ?? "");
  }
  function b1(n, e) {
    let t = "";
    for (let r = 1; r < n.length - 1; ++r) {
      const s = n[r];
      if (!(s === "\r" && n[r + 1] === `
`)) if (s === `
`) {
        const { fold: o, offset: l } = w1(n, r);
        t += o, r = l;
      } else if (s === "\\") {
        let o = n[++r];
        const l = _1[o];
        if (l) t += l;
        else if (o === `
`) for (o = n[r + 1]; o === " " || o === "	"; ) o = n[++r + 1];
        else if (o === "\r" && n[r + 1] === `
`) for (o = n[++r + 1]; o === " " || o === "	"; ) o = n[++r + 1];
        else if (o === "x" || o === "u" || o === "U") {
          const u = o === "x" ? 2 : o === "u" ? 4 : 8;
          t += k1(n, r + 1, u, e), r += u;
        } else {
          const u = n.substr(r - 1, 2);
          e(r - 1, "BAD_DQ_ESCAPE", `Invalid escape sequence ${u}`), t += u;
        }
      } else if (s === " " || s === "	") {
        const o = r;
        let l = n[r + 1];
        for (; l === " " || l === "	"; ) l = n[++r + 1];
        l !== `
` && !(l === "\r" && n[r + 2] === `
`) && (t += r > o ? n.slice(o, r + 1) : s);
      } else t += s;
    }
    return (n[n.length - 1] !== '"' || n.length === 1) && e(n.length, "MISSING_CHAR", 'Missing closing "quote'), t;
  }
  function w1(n, e) {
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
  const _1 = {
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
  function k1(n, e, t, r) {
    const s = n.substr(e, t), l = s.length === t && /^[0-9a-fA-F]+$/.test(s) ? parseInt(s, 16) : NaN;
    try {
      return String.fromCodePoint(l);
    } catch {
      const u = n.substr(e - 2, t + 2);
      return r(e - 2, "BAD_DQ_ESCAPE", `Invalid escape sequence ${u}`), u;
    }
  }
  function wf(n, e, t, r) {
    const { value: s, type: o, comment: l, range: u } = e.type === "block-scalar" ? f1(n, e, r) : g1(e, n.options.strict, r), h = t ? n.directives.tagName(t.source, (v) => r(t, "TAG_RESOLVE_FAILED", v)) : null;
    let f;
    n.options.stringKeys && n.atKey ? f = n.schema[wr] : h ? f = S1(n.schema, s, h, t, r) : e.type === "scalar" ? f = x1(n, s, e, r) : f = n.schema[wr];
    let g;
    try {
      const v = f.resolve(s, (y) => r(t ?? e, "TAG_RESOLVE_FAILED", y), n.options);
      g = sn(v) ? v : new ct(v);
    } catch (v) {
      const y = v instanceof Error ? v.message : String(v);
      r(t ?? e, "TAG_RESOLVE_FAILED", y), g = new ct(s);
    }
    return g.range = u, g.source = s, o && (g.type = o), h && (g.tag = h), f.format && (g.format = f.format), l && (g.comment = l), g;
  }
  function S1(n, e, t, r, s) {
    var _a2;
    if (t === "!") return n[wr];
    const o = [];
    for (const u of n.tags) if (!u.collection && u.tag === t) if (u.default && u.test) o.push(u);
    else return u;
    for (const u of o) if ((_a2 = u.test) == null ? void 0 : _a2.test(e)) return u;
    const l = n.knownTags[t];
    return l && !l.collection ? (n.tags.push(Object.assign({}, l, {
      default: false,
      test: void 0
    })), l) : (s(r, "TAG_RESOLVE_FAILED", `Unresolved tag: ${t}`, t !== "tag:yaml.org,2002:str"), n[wr]);
  }
  function x1({ atKey: n, directives: e, schema: t }, r, s, o) {
    const l = t.tags.find((u) => {
      var _a2;
      return (u.default === true || n && u.default === "key") && ((_a2 = u.test) == null ? void 0 : _a2.test(r));
    }) || t[wr];
    if (t.compat) {
      const u = t.compat.find((h) => {
        var _a2;
        return h.default && ((_a2 = h.test) == null ? void 0 : _a2.test(r));
      }) ?? t[wr];
      if (l.tag !== u.tag) {
        const h = e.tagString(l.tag), f = e.tagString(u.tag), g = `Value may be parsed as either ${h} or ${f}`;
        o(s, "TAG_RESOLVE_FAILED", g, true);
      }
    }
    return l;
  }
  function T1(n, e, t) {
    if (e) {
      t ?? (t = e.length);
      for (let r = t - 1; r >= 0; --r) {
        let s = e[r];
        switch (s.type) {
          case "space":
          case "comment":
          case "newline":
            n -= s.source.length;
            continue;
        }
        for (s = e[++r]; (s == null ? void 0 : s.type) === "space"; ) n += s.source.length, s = e[++r];
        break;
      }
    }
    return n;
  }
  const E1 = {
    composeNode: _f,
    composeEmptyNode: zc
  };
  function _f(n, e, t, r) {
    const s = n.atKey, { spaceBefore: o, comment: l, anchor: u, tag: h } = t;
    let f, g = true;
    switch (e.type) {
      case "alias":
        f = A1(n, e, r), (u || h) && r(e, "ALIAS_PROPS", "An alias node must not specify any properties");
        break;
      case "scalar":
      case "single-quoted-scalar":
      case "double-quoted-scalar":
      case "block-scalar":
        f = wf(n, e, h, r), u && (f.anchor = u.source.substring(1));
        break;
      case "block-map":
      case "block-seq":
      case "flow-collection":
        try {
          f = h1(E1, n, e, t, r), u && (f.anchor = u.source.substring(1));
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
    return f ?? (f = zc(n, e.offset, void 0, null, t, r)), u && f.anchor === "" && r(u, "BAD_ALIAS", "Anchor cannot be an empty string"), s && n.options.stringKeys && (!sn(f) || typeof f.value != "string" || f.tag && f.tag !== "tag:yaml.org,2002:str") && r(h ?? e, "NON_STRING_KEY", "With stringKeys, all keys must be strings"), o && (f.spaceBefore = true), l && (e.type === "scalar" && e.source === "" ? f.comment = l : f.commentBefore = l), n.options.keepSourceTokens && g && (f.srcToken = e), f;
  }
  function zc(n, e, t, r, { spaceBefore: s, comment: o, anchor: l, tag: u, end: h }, f) {
    const g = {
      type: "scalar",
      offset: T1(e, t, r),
      indent: -1,
      source: ""
    }, v = wf(n, g, u, f);
    return l && (v.anchor = l.source.substring(1), v.anchor === "" && f(l, "BAD_ALIAS", "Anchor cannot be an empty string")), s && (v.spaceBefore = true), o && (v.comment = o, v.range[2] = h), v;
  }
  function A1({ options: n }, { offset: e, source: t, end: r }, s) {
    const o = new Cc(t.substring(1));
    o.source === "" && s(e, "BAD_ALIAS", "Alias cannot be an empty string"), o.source.endsWith(":") && s(e + t.length - 1, "BAD_ALIAS", "Alias ending in : is ambiguous", true);
    const l = e + t.length, u = Ui(r, l, n.strict, s);
    return o.range = [
      e,
      l,
      u.offset
    ], u.comment && (o.comment = u.comment), o;
  }
  function M1(n, e, { offset: t, start: r, value: s, end: o }, l) {
    const u = Object.assign({
      _directives: e
    }, n), h = new $i(void 0, u), f = {
      atKey: false,
      atRoot: true,
      directives: h.directives,
      options: h.options,
      schema: h.schema
    }, g = Ws(r, {
      indicator: "doc-start",
      next: s ?? (o == null ? void 0 : o[0]),
      offset: t,
      onError: l,
      parentIndent: 0,
      startOnNewline: true
    });
    g.found && (h.directives.docStart = true, s && (s.type === "block-map" || s.type === "block-seq") && !g.hasNewline && l(g.end, "MISSING_CHAR", "Block collection cannot start on same line with directives-end marker")), h.contents = s ? _f(f, s, g, l) : zc(f, g.end, r, null, g, l);
    const v = h.contents.range[2], y = Ui(o, v, false, l);
    return y.comment && (h.comment = y.comment), h.range = [
      t,
      v,
      y.offset
    ], h;
  }
  function ni(n) {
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
  function fd(n) {
    var _a2;
    let e = "", t = false, r = false;
    for (let s = 0; s < n.length; ++s) {
      const o = n[s];
      switch (o[0]) {
        case "#":
          e += (e === "" ? "" : r ? `

` : `
`) + (o.substring(1) || " "), t = true, r = false;
          break;
        case "%":
          ((_a2 = n[s + 1]) == null ? void 0 : _a2[0]) !== "#" && (s += 1), t = false;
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
  class P1 {
    constructor(e = {}) {
      this.doc = null, this.atDirectives = false, this.prelude = [], this.errors = [], this.warnings = [], this.onError = (t, r, s, o) => {
        const l = ni(t);
        o ? this.warnings.push(new l1(l, r, s)) : this.errors.push(new ci(l, r, s));
      }, this.directives = new Fn({
        version: e.version || "1.2"
      }), this.options = e;
    }
    decorate(e, t) {
      const { comment: r, afterEmptyLine: s } = fd(this.prelude);
      if (r) {
        const o = e.contents;
        if (t) e.comment = e.comment ? `${e.comment}
${r}` : r;
        else if (s || e.directives.docStart || !o) e.commentBefore = r;
        else if (mn(o) && !o.flow && o.items.length > 0) {
          let l = o.items[0];
          vn(l) && (l = l.key);
          const u = l.commentBefore;
          l.commentBefore = u ? `${r}
${u}` : r;
        } else {
          const l = o.commentBefore;
          o.commentBefore = l ? `${r}
${l}` : r;
        }
      }
      t ? (Array.prototype.push.apply(e.errors, this.errors), Array.prototype.push.apply(e.warnings, this.warnings)) : (e.errors = this.errors, e.warnings = this.warnings), this.prelude = [], this.errors = [], this.warnings = [];
    }
    streamInfo() {
      return {
        comment: fd(this.prelude).comment,
        directives: this.directives,
        errors: this.errors,
        warnings: this.warnings
      };
    }
    *compose(e, t = false, r = -1) {
      for (const s of e) yield* this.next(s);
      yield* this.end(t, r);
    }
    *next(e) {
      switch (e.type) {
        case "directive":
          this.directives.add(e.source, (t, r, s) => {
            const o = ni(e);
            o[0] += t, this.onError(o, "BAD_DIRECTIVE", r, s);
          }), this.prelude.push(e.source), this.atDirectives = true;
          break;
        case "document": {
          const t = M1(this.options, this.directives, e, this.onError);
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
          const t = e.source ? `${e.message}: ${JSON.stringify(e.source)}` : e.message, r = new ci(ni(e), "UNEXPECTED_TOKEN", t);
          this.atDirectives || !this.doc ? this.errors.push(r) : this.doc.errors.push(r);
          break;
        }
        case "doc-end": {
          if (!this.doc) {
            const r = "Unexpected doc-end without preceding document";
            this.errors.push(new ci(ni(e), "UNEXPECTED_TOKEN", r));
            break;
          }
          this.doc.directives.docEnd = true;
          const t = Ui(e.end, e.offset + e.source.length, this.doc.options.strict, this.onError);
          if (this.decorate(this.doc, true), t.comment) {
            const r = this.doc.comment;
            this.doc.comment = r ? `${r}
${t.comment}` : t.comment;
          }
          this.doc.range[2] = t.offset;
          break;
        }
        default:
          this.errors.push(new ci(ni(e), "UNEXPECTED_TOKEN", `Unsupported token ${e.type}`));
      }
    }
    *end(e = false, t = -1) {
      if (this.doc) this.decorate(this.doc, true), yield this.doc, this.doc = null;
      else if (e) {
        const r = Object.assign({
          _directives: this.directives
        }, this.options), s = new $i(void 0, r);
        this.atDirectives && this.onError(t, "MISSING_CHAR", "Missing directives-end indicator line"), s.range = [
          0,
          t,
          t
        ], this.decorate(s, false), yield s;
      }
    }
  }
  const kf = "\uFEFF", Sf = "", xf = "", Ql = "";
  function C1(n) {
    switch (n) {
      case kf:
        return "byte-order-mark";
      case Sf:
        return "doc-mode";
      case xf:
        return "flow-error-end";
      case Ql:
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
  function cr(n) {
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
  const pd = new Set("0123456789ABCDEFabcdef"), R1 = new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"), ao = new Set(",[]{}"), L1 = new Set(` ,[]{}
\r	`), el = (n) => !n || L1.has(n);
  class I1 {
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
          const s = this.buffer[r + e + 1];
          if (s === `
` || !s && !this.atEnd) return e + r + 1;
        }
        return t === `
` || r >= this.indentNext || !t && !this.atEnd ? e + r : -1;
      }
      if (t === "-" || t === ".") {
        const r = this.buffer.substr(e, 3);
        if ((r === "---" || r === "...") && cr(this.buffer[e + 3])) return -1;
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
      if (e[0] === kf && (yield* this.pushCount(1), e = e.substring(1)), e[0] === "%") {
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
        const s = (yield* this.pushCount(t)) + (yield* this.pushSpaces(true));
        return yield* this.pushCount(e.length - s), this.pushNewline(), "stream";
      }
      if (this.atLineEnd()) {
        const t = yield* this.pushSpaces(true);
        return yield* this.pushCount(e.length - t), yield* this.pushNewline(), "stream";
      }
      return yield Sf, yield* this.parseLineStart();
    }
    *parseLineStart() {
      const e = this.charAt(0);
      if (!e && !this.atEnd) return this.setNext("line-start");
      if (e === "-" || e === ".") {
        if (!this.atEnd && !this.hasChars(4)) return this.setNext("line-start");
        const t = this.peek(3);
        if ((t === "---" || t === "...") && cr(this.charAt(3))) return yield* this.pushCount(3), this.indentValue = 0, this.indentNext = 0, t === "---" ? "doc" : "stream";
      }
      return this.indentValue = yield* this.pushSpaces(false), this.indentNext > this.indentValue && !cr(this.charAt(1)) && (this.indentNext = this.indentValue), yield* this.parseBlockStart();
    }
    *parseBlockStart() {
      const [e, t] = this.peek(2);
      if (!t && !this.atEnd) return this.setNext("block-start");
      if ((e === "-" || e === "?" || e === ":") && cr(t)) {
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
          return yield* this.pushUntil(el), "doc";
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
      const s = this.getLine();
      if (s === null) return this.setNext("flow");
      if ((r !== -1 && r < this.indentNext && s[0] !== "#" || r === 0 && (s.startsWith("---") || s.startsWith("...")) && cr(s[3])) && !(r === this.indentNext - 1 && this.flowLevel === 1 && (s[0] === "]" || s[0] === "}"))) return this.flowLevel = 0, yield xf, yield* this.parseLineStart();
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
          if (this.flowKey || cr(l) || l === ",") return this.flowKey = false, yield* this.pushCount(1), yield* this.pushSpaces(true), "flow";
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
      let s = r.indexOf(`
`, this.pos);
      if (s !== -1) {
        for (; s !== -1; ) {
          const o = this.continueScalar(s + 1);
          if (o === -1) break;
          s = r.indexOf(`
`, o);
        }
        s !== -1 && (t = s - (r[s - 1] === "\r" ? 2 : 1));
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
      return yield* this.pushUntil((t) => cr(t) || t === "#");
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
          const l = this.buffer[o + 1];
          if (!l && !this.atEnd) return this.setNext("block-scalar");
          if (l === `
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
` && o >= this.pos && o + 1 + t > u) e = o;
        else break;
      } while (true);
      return yield Ql, yield* this.pushToIndex(e + 1, true), yield* this.parseLineStart();
    }
    *parsePlainScalar() {
      const e = this.flowLevel > 0;
      let t = this.pos - 1, r = this.pos - 1, s;
      for (; s = this.buffer[++r]; ) if (s === ":") {
        const o = this.buffer[r + 1];
        if (cr(o) || e && ao.has(o)) break;
        t = r;
      } else if (cr(s)) {
        let o = this.buffer[r + 1];
        if (s === "\r" && (o === `
` ? (r += 1, s = `
`, o = this.buffer[r + 1]) : t = r), o === "#" || e && ao.has(o)) break;
        if (s === `
`) {
          const l = this.continueScalar(r + 1);
          if (l === -1) break;
          r = Math.max(r, l - 2);
        }
      } else {
        if (e && ao.has(s)) break;
        t = r;
      }
      return !s && !this.atEnd ? this.setNext("plain-scalar") : (yield Ql, yield* this.pushToIndex(t + 1, true), e ? "flow" : "doc");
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
          return (yield* this.pushUntil(el)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
        case "-":
        case "?":
        case ":": {
          const e = this.flowLevel > 0, t = this.charAt(1);
          if (cr(t) || e && ao.has(t)) return e ? this.flowKey && (this.flowKey = false) : this.indentNext = this.indentValue + 1, (yield* this.pushCount(1)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
        }
      }
      return 0;
    }
    *pushTag() {
      if (this.charAt(1) === "<") {
        let e = this.pos + 2, t = this.buffer[e];
        for (; !cr(t) && t !== ">"; ) t = this.buffer[++e];
        return yield* this.pushToIndex(t === ">" ? e + 1 : e, false);
      } else {
        let e = this.pos + 1, t = this.buffer[e];
        for (; t; ) if (R1.has(t)) t = this.buffer[++e];
        else if (t === "%" && pd.has(this.buffer[e + 1]) && pd.has(this.buffer[e + 2])) t = this.buffer[e += 3];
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
      const s = t - this.pos;
      return s > 0 && (yield this.buffer.substr(this.pos, s), this.pos = t), s;
    }
    *pushUntil(e) {
      let t = this.pos, r = this.buffer[t];
      for (; !e(r); ) r = this.buffer[++t];
      return yield* this.pushToIndex(t, false);
    }
  }
  class O1 {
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
        const s = this.lineStarts[t - 1];
        return {
          line: t,
          col: e - s + 1
        };
      };
    }
  }
  function Wr(n, e) {
    for (let t = 0; t < n.length; ++t) if (n[t].type === e) return true;
    return false;
  }
  function md(n) {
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
  function Tf(n) {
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
  function lo(n) {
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
  function Ss(n) {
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
  function gd(n) {
    if (n.start.type === "flow-seq-start") for (const e of n.items) e.sep && !e.value && !Wr(e.start, "explicit-key-ind") && !Wr(e.sep, "map-value-ind") && (e.key && (e.value = e.key), delete e.key, Tf(e.value) ? e.value.end ? Array.prototype.push.apply(e.value.end, e.sep) : e.value.end = e.sep : Array.prototype.push.apply(e.start, e.sep), delete e.sep);
  }
  class F1 {
    constructor(e) {
      this.atNewLine = true, this.atScalar = false, this.indent = 0, this.offset = 0, this.onKeyLine = false, this.stack = [], this.source = "", this.type = "", this.lexer = new I1(), this.onNewLine = e;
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
      const t = C1(e);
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
        switch (t.type === "block-scalar" ? t.indent = "indent" in r ? r.indent : 0 : t.type === "flow-collection" && r.type === "document" && (t.indent = 0), t.type === "flow-collection" && gd(t), r.type) {
          case "document":
            r.value = t;
            break;
          case "block-scalar":
            r.props.push(t);
            break;
          case "block-map": {
            const s = r.items[r.items.length - 1];
            if (s.value) {
              r.items.push({
                start: [],
                key: t,
                sep: []
              }), this.onKeyLine = true;
              return;
            } else if (s.sep) s.value = t;
            else {
              Object.assign(s, {
                key: t,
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
              value: t
            }) : s.value = t;
            break;
          }
          case "flow-collection": {
            const s = r.items[r.items.length - 1];
            !s || s.value ? r.items.push({
              start: [],
              key: t,
              sep: []
            }) : s.sep ? s.value = t : Object.assign(s, {
              key: t,
              sep: []
            });
            return;
          }
          default:
            yield* this.pop(), yield* this.pop(t);
        }
        if ((r.type === "document" || r.type === "block-map" || r.type === "block-seq") && (t.type === "block-map" || t.type === "block-seq")) {
          const s = t.items[t.items.length - 1];
          s && !s.sep && !s.value && s.start.length > 0 && md(s.start) === -1 && (t.indent === 0 || s.start.every((o) => o.type !== "comment" || o.indent < t.indent)) && (r.type === "document" ? r.end = s.start : r.items.push({
            start: s.start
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
          md(e.start) !== -1 ? (yield* this.pop(), yield* this.step()) : e.start.push(this.sourceToken);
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
        const t = lo(this.peek(2)), r = Ss(t);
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
              const s = (_c2 = (_b2 = e.items[e.items.length - 2]) == null ? void 0 : _b2.value) == null ? void 0 : _c2.end;
              if (Array.isArray(s)) {
                Array.prototype.push.apply(s, t.start), s.push(this.sourceToken), e.items.pop();
                return;
              }
            }
            t.start.push(this.sourceToken);
          }
          return;
      }
      if (this.indent >= e.indent) {
        const r = !this.onKeyLine && this.indent === e.indent, s = r && (t.sep || t.explicitKey) && this.type !== "seq-item-ind";
        let o = [];
        if (s && t.sep && !t.value) {
          const l = [];
          for (let u = 0; u < t.sep.length; ++u) {
            const h = t.sep[u];
            switch (h.type) {
              case "newline":
                l.push(u);
                break;
              case "space":
                break;
              case "comment":
                h.indent > e.indent && (l.length = 0);
                break;
              default:
                l.length = 0;
            }
          }
          l.length >= 2 && (o = t.sep.splice(l[1]));
        }
        switch (this.type) {
          case "anchor":
          case "tag":
            s || t.value ? (o.push(this.sourceToken), e.items.push({
              start: o
            }), this.onKeyLine = true) : t.sep ? t.sep.push(this.sourceToken) : t.start.push(this.sourceToken);
            return;
          case "explicit-key-ind":
            !t.sep && !t.explicitKey ? (t.start.push(this.sourceToken), t.explicitKey = true) : s || t.value ? (o.push(this.sourceToken), e.items.push({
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
            else if (Wr(t.sep, "map-value-ind")) this.stack.push({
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
            else if (Tf(t.key) && !Wr(t.sep, "newline")) {
              const l = Ss(t.start), u = t.key, h = t.sep;
              h.push(this.sourceToken), delete t.key, delete t.sep, this.stack.push({
                type: "block-map",
                offset: this.offset,
                indent: this.indent,
                items: [
                  {
                    start: l,
                    key: u,
                    sep: h
                  }
                ]
              });
            } else o.length > 0 ? t.sep = t.sep.concat(o, this.sourceToken) : t.sep.push(this.sourceToken);
            else if (Wr(t.start, "newline")) Object.assign(t, {
              key: null,
              sep: [
                this.sourceToken
              ]
            });
            else {
              const l = Ss(t.start);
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
            else t.sep ? t.value || s ? e.items.push({
              start: o,
              key: null,
              sep: [
                this.sourceToken
              ]
            }) : Wr(t.sep, "map-value-ind") ? this.stack.push({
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
            const l = this.flowScalar(this.type);
            s || t.value ? (e.items.push({
              start: o,
              key: l,
              sep: []
            }), this.onKeyLine = true) : t.sep ? this.stack.push(l) : (Object.assign(t, {
              key: l,
              sep: []
            }), this.onKeyLine = true);
            return;
          }
          default: {
            const l = this.startBlockValue(e);
            if (l) {
              if (l.type === "block-seq") {
                if (!t.explicitKey && t.sep && !Wr(t.sep, "newline")) {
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
              const s = (_c2 = (_b2 = e.items[e.items.length - 2]) == null ? void 0 : _b2.value) == null ? void 0 : _c2.end;
              if (Array.isArray(s)) {
                Array.prototype.push.apply(s, t.start), s.push(this.sourceToken), e.items.pop();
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
          t.value || Wr(t.start, "seq-item-ind") ? e.items.push({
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
            const s = this.flowScalar(this.type);
            !t || t.value ? e.items.push({
              start: [],
              key: s,
              sep: []
            }) : t.sep ? this.stack.push(s) : Object.assign(t, {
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
          const s = lo(r), o = Ss(s);
          gd(e);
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
          const t = lo(e), r = Ss(t);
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
          const t = lo(e), r = Ss(t);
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
  function N1(n) {
    const e = n.prettyErrors !== false;
    return {
      lineCounter: n.lineCounter || e && new O1() || null,
      prettyErrors: e
    };
  }
  function D1(n, e = {}) {
    const { lineCounter: t, prettyErrors: r } = N1(e), s = new F1(t == null ? void 0 : t.addNewLine), o = new P1(e);
    let l = null;
    for (const u of o.compose(s.parse(n), true, n.length)) if (!l) l = u;
    else if (l.options.logLevel !== "silent") {
      l.errors.push(new ci(u.range.slice(0, 2), "MULTIPLE_DOCS", "Source contains multiple documents; please use YAML.parseAllDocuments()"));
      break;
    }
    return r && t && (l.errors.forEach(dd(n, t)), l.warnings.forEach(dd(n, t))), l;
  }
  function Fs(n, e, t) {
    let r;
    const s = D1(n, t);
    if (!s) return null;
    if (s.warnings.forEach((o) => Kh(s.options.logLevel, o)), s.errors.length > 0) {
      if (s.options.logLevel !== "silent") throw s.errors[0];
      s.errors = [];
    }
    return s.toJS(Object.assign({
      reviver: r
    }, t));
  }
  function Zl(n, e, t) {
    let r = null;
    if (typeof e == "function" || Array.isArray(e) ? r = e : t === void 0 && e && (t = e), typeof t == "string" && (t = t.length), typeof t == "number") {
      const s = Math.round(t);
      t = s < 1 ? void 0 : s > 8 ? {
        indent: 8
      } : {
        indent: s
      };
    }
    if (n === void 0) {
      const { keepUndefined: s } = t ?? e ?? {};
      if (!s) return;
    }
    return Fi(n) && !r ? n.toString(t) : new $i(n, r, t).toString(t);
  }
  const B1 = (() => {
    const n = new Uint32Array(256);
    for (let e = 0; e < 256; e++) {
      let t = e;
      for (let r = 0; r < 8; r++) t = t & 1 ? 3988292384 ^ t >>> 1 : t >>> 1;
      n[e] = t >>> 0;
    }
    return n;
  })();
  function $1(n) {
    let e = 4294967295;
    for (let t = 0; t < n.length; t++) e = B1[(e ^ n[t]) & 255] ^ e >>> 8;
    return (e ^ 4294967295) >>> 0;
  }
  function U1(n) {
    const e = n.getHours() << 11 | n.getMinutes() << 5 | Math.floor(n.getSeconds() / 2), t = Math.max(1980, n.getFullYear()) - 1980 << 9 | n.getMonth() + 1 << 5 | n.getDate();
    return [
      e,
      t
    ];
  }
  function W1(n, e = /* @__PURE__ */ new Date()) {
    const t = new TextEncoder(), [r, s] = U1(e), o = [], l = [];
    let u = 0;
    for (const [x, T] of n) {
      const m = t.encode(x), k = $1(T), C = new Uint8Array(30 + m.length), S = new DataView(C.buffer);
      S.setUint32(0, 67324752, true), S.setUint16(4, 20, true), S.setUint16(6, 2048, true), S.setUint16(8, 0, true), S.setUint16(10, r, true), S.setUint16(12, s, true), S.setUint32(14, k, true), S.setUint32(18, T.length, true), S.setUint32(22, T.length, true), S.setUint16(26, m.length, true), C.set(m, 30);
      const O = new Uint8Array(46 + m.length), M = new DataView(O.buffer);
      M.setUint32(0, 33639248, true), M.setUint16(4, 20, true), M.setUint16(6, 20, true), M.setUint16(8, 2048, true), M.setUint16(10, 0, true), M.setUint16(12, r, true), M.setUint16(14, s, true), M.setUint32(16, k, true), M.setUint32(20, T.length, true), M.setUint32(24, T.length, true), M.setUint16(28, m.length, true), M.setUint32(42, u, true), O.set(m, 46), o.push(C, T), l.push(O), u += C.length + T.length;
    }
    const h = l.reduce((x, T) => x + T.length, 0), f = new Uint8Array(22), g = new DataView(f.buffer);
    g.setUint32(0, 101010256, true), g.setUint16(8, n.length, true), g.setUint16(10, n.length, true), g.setUint32(12, h, true), g.setUint32(16, u, true);
    const v = new Uint8Array(u + h + f.length);
    let y = 0;
    for (const x of [
      ...o,
      ...l,
      f
    ]) v.set(x, y), y += x.length;
    return v;
  }
  const Ef = (n) => n.length > 4 && n[0] === 80 && n[1] === 75 && n[2] === 3 && n[3] === 4;
  async function z1(n) {
    const e = new Blob([
      n
    ]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
    return new Uint8Array(await new Response(e).arrayBuffer());
  }
  async function H1(n) {
    const e = new DataView(n.buffer, n.byteOffset, n.byteLength);
    let t = -1;
    for (let u = n.length - 22; u >= Math.max(0, n.length - 22 - 65535); u--) if (e.getUint32(u, true) === 101010256) {
      t = u;
      break;
    }
    if (t < 0) throw new Error("not a zip file");
    const r = e.getUint16(t + 10, true);
    let s = e.getUint32(t + 16, true);
    const o = new TextDecoder(), l = /* @__PURE__ */ new Map();
    for (let u = 0; u < r && e.getUint32(s, true) === 33639248; u++) {
      const h = e.getUint16(s + 10, true), f = e.getUint32(s + 20, true), g = e.getUint16(s + 28, true), v = e.getUint16(s + 30, true), y = e.getUint16(s + 32, true), x = e.getUint32(s + 42, true), T = o.decode(n.subarray(s + 46, s + 46 + g)), m = x + 30 + e.getUint16(x + 26, true) + e.getUint16(x + 28, true), k = n.subarray(m, m + f);
      T.endsWith("/") || (h === 0 ? l.set(T, k.slice()) : h === 8 && l.set(T, await z1(k))), s += 46 + g + v + y;
    }
    return l;
  }
  const Af = "MICROPOLIS-GAME.yml", Mf = "city.cty", Pf = "city.mop", Cf = 27120, j1 = `# MICROPOLIS-GAME.yml: a Micropolis game, saved with everything about how it was being played.
# It is an instance of the micropolis-game skill (skills/micropolis-game in MicropolisCore): the
# city is city.cty, the standard SimCity file any SimCity plays; city.mop adds each tile's tile
# set. Recorded play, snapshots and the journal go in the folders this file names.
`, V1 = (n) => j1 + Zl(n, {
    lineWidth: 100
  });
  function q1(n, e, t = []) {
    const r = new TextEncoder();
    return [
      [
        Af,
        r.encode(V1(n))
      ],
      [
        Mf,
        e.slice(0, Cf)
      ],
      [
        Pf,
        e
      ],
      ...t
    ];
  }
  const tl = (n, e, t = []) => W1(q1(n, e, t));
  async function nl(n) {
    var _a2, _b2;
    if (!Ef(n)) return {
      game: null,
      city: n,
      files: /* @__PURE__ */ new Map()
    };
    const e = await H1(n), t = e.get(Af), r = t ? Fs(new TextDecoder().decode(t)) : null, s = e.get(((_a2 = r == null ? void 0 : r.city) == null ? void 0 : _a2.tiles) ?? Pf) ?? e.get(((_b2 = r == null ? void 0 : r.city) == null ? void 0 : _b2.file) ?? Mf) ?? null;
    return {
      game: r,
      city: s,
      files: e
    };
  }
  const rl = (n) => `${n.trim().replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "city"}.micropolis.zip`, So = [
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
  ], la = (n) => So.find((e) => e.id === n) ?? null;
  function Y1(n, e) {
    const t = e.width * e.height, r = new Float32Array(t);
    let s = typeof n.range == "number" ? n.range : 0;
    if (n.range === "max") {
      for (let o = 0; o < t; o++) s = Math.max(s, Math.abs(e.data[o]));
      s = Math.max(s, n.floor ?? 1);
    }
    for (let o = 0; o < t; o++) {
      const l = e.data[o] / s;
      r[o] = n.signed ? Math.max(-1, Math.min(1, l)) : Math.max(0, Math.min(1, l));
    }
    return r;
  }
  const G1 = 0.5;
  function vd(n) {
    const e = parseInt(n.slice(1), 16), t = e >> 16 & 255, r = e >> 8 & 255, s = e & 255;
    return (255 << 24 | s << 16 | r << 8 | t) >>> 0;
  }
  const ec = "micropolis-map-overlay";
  function X1() {
    var _a2, _b2;
    try {
      return ((_b2 = la((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(ec))) == null ? void 0 : _b2.id) ?? "";
    } catch {
      return "";
    }
  }
  const ur = qt({
    id: X1()
  });
  function ui(n) {
    var _a2;
    ur.id = ((_a2 = la(n)) == null ? void 0 : _a2.id) ?? "";
    try {
      ur.id ? localStorage.setItem(ec, ur.id) : localStorage.removeItem(ec);
    } catch {
    }
  }
  const K1 = "Micropolis City - Don Hopkins' Web Edition";
  function tc(n, e = crypto.randomUUID(), t) {
    var _a2;
    const r = oe, s = (_a2 = r.simulator) == null ? void 0 : _a2.micropolis, o = r.mapCamera, l = {
      ...o ? {
        view: {
          panX: sl(o.panX),
          panY: sl(o.panY),
          zoom: sl(o.zoom, 4)
        }
      } : {},
      tool: Vt.activeToolId,
      speed: r.speedId,
      paused: r.simPaused,
      tile_set: r.tileSet,
      overlay: ur.id || void 0,
      panels: JSON.parse(bw()),
      tool_palette: {
        shown: fn.shown,
        width: fn.width
      }
    }, u = r.messageLog.slice(-500).map((h) => ({
      year: h.year,
      month: h.month,
      index: h.index,
      text: Bs(h.index),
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
      saved_by: K1,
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
      music: (t == null ? void 0 : t.music) ?? null,
      ui: l,
      messages: u,
      recordings: (t == null ? void 0 : t.recordings) ?? [],
      snapshots: (t == null ? void 0 : t.snapshots) ?? [],
      journal: (t == null ? void 0 : t.journal) ?? []
    };
  }
  const sl = (n, e = 2) => Math.round(n * 10 ** e) / 10 ** e;
  function Rf(n) {
    const e = n.ui ?? {}, t = oe.simulator;
    if (e.panels) try {
      ww(JSON.stringify(e.panels));
    } catch {
    }
    e.tool_palette && (e.tool_palette.shown !== fn.shown && vo(), Ts(e.tool_palette.width ?? null)), typeof e.tile_set == "number" && t && (t.setTileSet(e.tile_set), ac(e.tile_set)), e.overlay !== void 0 && ui(e.overlay ?? ""), e.tool && Vt.setActiveTool(e.tool), e.speed && Hs(e.speed).id === e.speed && tn.dispatch(`sim.speed.${e.speed}`, {
      source: "panel"
    }), typeof e.paused == "boolean" && t && t.setPaused(e.paused), e.view && oe.setMapCamera(e.view);
  }
  var J1 = Z('<li class="svelte-1m9rd6u"><button type="button" role="option" title="Click to see it; double-click to load it"><span class="city-name svelte-1m9rd6u"> </span> <span class="facts svelte-1m9rd6u"> </span></button></li>'), Q1 = Z("<dt>Score</dt><dd> </dd>", 1), Z1 = Z("<dt>Level</dt><dd> </dd>", 1), e_ = Z("<dt>Speed</dt><dd> </dd>", 1), t_ = Z("<dt>Tile set</dt><dd> </dd>", 1), n_ = Z("<dt>Overlay</dt><dd> </dd>", 1), r_ = Z("<dt>Messages</dt><dd> </dd>", 1), s_ = Z("<!> <!> <!> <!> <!> <!>", 1), i_ = Z('<div class="detail svelte-1m9rd6u"><dl class="rows"><dt>Saved</dt> <dd> </dd> <!></dl> <div class="buttons svelte-1m9rd6u"><button type="button" class="primary svelte-1m9rd6u">Load</button> <button type="button" class="svelte-1m9rd6u">Overwrite</button> <button type="button" class="svelte-1m9rd6u">Download</button> <button type="button" class="danger svelte-1m9rd6u">Delete</button></div></div>'), o_ = Z('<ul class="saved svelte-1m9rd6u" role="listbox" aria-label="Saved games"></ul> <!>', 1), a_ = Z('<p class="none">No games saved yet.</p>'), l_ = Z("<option> </option>"), c_ = Z("<option> </option>"), u_ = Z('<option>Load scenario or city\u2026</option><optgroup label="Scenarios"></optgroup><hr/><optgroup label="Cities"></optgroup>', 1), d_ = Z('<p class="note svelte-1m9rd6u" role="status"> </p>'), h_ = Z('<div data-panel-body="city"><section class="group"><h3 class="group-title">This city</h3> <div class="indent stack svelte-1m9rd6u"><label class="name-row svelte-1m9rd6u"><span>Name:</span> <input type="text" class="svelte-1m9rd6u"/></label> <div class="buttons svelte-1m9rd6u"><button type="button" class="primary svelte-1m9rd6u" title="Save the game in this browser, as a new saved game">Save in browser</button> <button type="button" title="The city as a standard .cty file, which any SimCity plays" class="svelte-1m9rd6u">Download City</button> <button type="button" title="The whole game as a zip: the city, the panels, the view and the rest, as you have it now" class="svelte-1m9rd6u">Download Game</button> <button type="button" class="svelte-1m9rd6u">Open file\u2026</button></div> <input type="file" accept=".cty,.mop,.zip,application/zip,application/octet-stream" hidden=""/></div></section> <section class="group"><h3 class="group-title">Saved in this browser</h3> <!></section> <section class="group"><h3 class="group-title">Start over</h3> <div class="indent stack svelte-1m9rd6u"><select aria-label="Load scenario or city" class="svelte-1m9rd6u"><!></select> <button type="button" class="svelte-1m9rd6u">New random city</button></div></section> <!></div>');
  function f_(n, e) {
    Et(e, true);
    let t = K(qt([])), r = K(""), s = K(null), o = K(null), l = K("");
    const u = () => oe.attachedSimulator, h = be(() => {
      var _a2;
      return (((_a2 = u()) == null ? void 0 : _a2.cityFileNames) ?? []).map((te) => {
        const we = te.split("/").pop().replace(/\.cty$/, ""), G = we.startsWith("scenario_"), Xe = we.replace(/^scenario_/, "").replace(/_/g, " ").replace(/\b\w/g, (Ue) => Ue.toUpperCase());
        return {
          path: te,
          name: Xe,
          scenario: G
        };
      }).sort((te, we) => Number(we.scenario) - Number(te.scenario) || te.name.localeCompare(we.name));
    }), f = be(() => i(h).filter((te) => te.scenario)), g = be(() => i(h).filter((te) => !te.scenario));
    async function v() {
      try {
        R(t, await T0(), true);
      } catch {
        R(s, "This browser will not keep cities.");
      }
    }
    Lr(() => {
      v(), R(r, oe.cityName || "", true);
    });
    function y(te, we) {
      const G = u();
      G && (we && G.micropolis && G.micropolis.setCityName(we), G.syncMapViews(), G.render(), oe.syncFromEngine(), oe.poke.bumpMap(), R(r, oe.cityName || i(r), true), R(s, `Loaded ${te}.`));
    }
    let x = null;
    const T = () => i(r).trim() || oe.cityName || "My City";
    function m() {
      const te = T(), we = tc(te, x == null ? void 0 : x.id, x);
      return x = we, we;
    }
    function k(te, we) {
      const G = new Set(i(t).filter((je) => je.id !== we).map((je) => je.name.toLowerCase()));
      if (!G.has(te.toLowerCase())) return te;
      const Xe = te.replace(/\s+\d+$/, "");
      let Ue = 2;
      for (; G.has(`${Xe} ${Ue}`.toLowerCase()); ) Ue++;
      return `${Xe} ${Ue}`;
    }
    async function C(te) {
      const we = u();
      if (!(we == null ? void 0 : we.micropolis) || !we.micropolisengine) return;
      const G = we.micropolis, Xe = te ? te.name : k(T()), Ue = {
        ...m(),
        name: Xe
      }, je = await E0({
        ...te ? {
          id: te.id
        } : {},
        name: Xe,
        year: oe.cityYear,
        month: oe.cityMonth,
        population: Number(G.cityPop),
        funds: Number(G.totalFunds),
        bytes: tl(Ue, bo(we.micropolisengine, G))
      });
      R(s, te ? `Saved over ${Xe}.` : `Saved ${Xe} in this browser.`, true), await v(), await L(je.id);
    }
    const S = () => C();
    let O = K(null), M = K(null);
    const F = be(() => i(t).find((te) => te.id === i(O)) ?? null);
    async function L(te) {
      R(O, te, true), R(M, null);
      const we = await Ga(te);
      !we || i(O) !== te || R(M, we.game ? Fs(we.game) : (await nl(we.bytes)).game, true);
    }
    async function U() {
      var _a2;
      if (!i(O)) return;
      const te = (_a2 = i(F)) == null ? void 0 : _a2.name;
      await A0(i(O)), R(O, null), R(M, null), await v(), R(s, `Deleted ${te}.`);
    }
    async function D(te) {
      const we = u(), G = await Ga(te);
      if (!(we == null ? void 0 : we.micropolis) || !we.micropolisengine || !G) return;
      const Xe = await nl(G.bytes), Ue = Xe.game ?? (G.game ? Fs(G.game) : null);
      if (!Xe.city || !ql(we.micropolisengine, we.micropolis, Xe.city)) {
        R(s, `Could not load ${G.name}.`);
        return;
      }
      y(G.name, G.name), V(Ue);
    }
    function V(te) {
      x = te, te && Rf(te);
    }
    async function le(te) {
      const we = await Ga(te);
      we && (Ef(we.bytes) ? ro(we.bytes, rl(we.name)) : ro(tl(we.game ? Fs(we.game) : tc(we.name), we.bytes), rl(we.name)));
    }
    function de() {
      const te = u();
      !(te == null ? void 0 : te.micropolis) || !te.micropolisengine || ro(bo(te.micropolisengine, te.micropolis).slice(0, Cf), M0(T()));
    }
    function ee() {
      const te = u();
      !(te == null ? void 0 : te.micropolis) || !te.micropolisengine || ro(tl(m(), bo(te.micropolisengine, te.micropolis)), rl(T()));
    }
    async function me(te) {
      var _a2;
      const we = u();
      if (!te || !(we == null ? void 0 : we.micropolis) || !we.micropolisengine) return;
      let G;
      try {
        G = await nl(new Uint8Array(await te.arrayBuffer()));
      } catch {
        R(s, `${te.name} is not a city or a game.`);
        return;
      }
      const Xe = ((_a2 = G.game) == null ? void 0 : _a2.name) ?? te.name.replace(/(\.micropolis)?\.(zip|cty|mop)$/i, "").replace(/[_-]+/g, " ");
      if (!G.city || !ql(we.micropolisengine, we.micropolis, G.city)) {
        R(s, `${te.name} is not a city or a game.`);
        return;
      }
      y(te.name, Xe), V(G.game);
    }
    function ae(te) {
      const we = u();
      if (!(we == null ? void 0 : we.micropolis) || !te) return;
      const G = i(h).find((Ue) => Ue.path === te), Xe = G ? G.scenario ? `the ${G.name} scenario` : G.name : te;
      x = null, we.micropolis.loadCity(te) ? y(Xe, G == null ? void 0 : G.name) : R(s, `Could not load ${te}.`), R(l, "");
    }
    async function se() {
      x = null, await tn.dispatch("city.generate-random", {
        source: "panel"
      }), y("a new random city");
    }
    var Se = h_(), Q = A(Se), pe = E(A(Q), 2), xe = A(pe), Ce = E(A(xe), 2);
    It(Ce), _(xe);
    var _e2 = E(xe, 2), q = A(_e2), he = E(q, 2), Ee = E(he, 2), Pe = E(Ee, 2);
    _(_e2);
    var ue = E(_e2, 2);
    hn(ue, (te) => R(o, te), () => i(o)), _(pe), _(Q);
    var $e = E(Q, 2), Ge = E(A($e), 2);
    {
      var Ye = (te) => {
        var we = o_(), G = wt(we);
        Ze(G, 21, () => i(t), (je) => je.id, (je, et) => {
          var st = J1(), J = A(st);
          let ye;
          var Te = A(J), Be = A(Te, true);
          _(Te);
          var Ke = E(Te, 2), ut = A(Ke);
          _(Ke), _(J), _(st), fe((Ae, Oe, Je) => {
            ye = Qe(J, 1, "open svelte-1m9rd6u", null, ye, {
              selected: i(O) === i(et).id
            }), ce(J, "aria-selected", i(O) === i(et).id), X(Be, i(et).name), X(ut, `${Ae ?? ""} \xB7 pop. ${Oe ?? ""} \xB7 ${Je ?? ""}`);
          }, [
            () => Ac(i(et).month, i(et).year),
            () => bi(i(et).population),
            () => Ur(i(et).funds)
          ]), re("click", J, () => L(i(et).id)), re("dblclick", J, () => D(i(et).id)), H(je, st);
        }), _(G);
        var Xe = E(G, 2);
        {
          var Ue = (je) => {
            var et = i_(), st = A(et), J = E(A(st), 2), ye = A(J, true);
            _(J);
            var Te = E(J, 2);
            {
              var Be = (Ot) => {
                const ot = be(() => i(M));
                var _t2 = s_(), kt = wt(_t2);
                {
                  var Wt = (ze) => {
                    var Re = Q1(), ft = E(wt(Re)), xt = A(ft, true);
                    _(ft), fe((zt) => X(xt, zt), [
                      () => bi(i(ot).city.score)
                    ]), H(ze, Re);
                  };
                  Ie(kt, (ze) => {
                    i(ot).city.score !== void 0 && ze(Wt);
                  });
                }
                var qe = E(kt, 2);
                {
                  var Ct = (ze) => {
                    var Re = Z1(), ft = E(wt(Re)), xt = A(ft, true);
                    _(ft), fe((zt) => X(xt, zt), [
                      () => {
                        var _a2;
                        return ((_a2 = Do.find((zt) => zt.value === i(ot).city.level)) == null ? void 0 : _a2.label) ?? i(ot).city.level;
                      }
                    ]), H(ze, Re);
                  };
                  Ie(qe, (ze) => {
                    i(ot).city.level !== void 0 && ze(Ct);
                  });
                }
                var Rt = E(qe, 2);
                {
                  var Mt = (ze) => {
                    var Re = e_(), ft = E(wt(Re)), xt = A(ft);
                    _(ft), fe((zt) => X(xt, `${zt ?? ""}${i(ot).ui.paused ? ", paused" : ""}`), [
                      () => Hs(i(ot).ui.speed).label
                    ]), H(ze, Re);
                  };
                  Ie(Rt, (ze) => {
                    var _a2;
                    ((_a2 = i(ot).ui) == null ? void 0 : _a2.speed) && ze(Mt);
                  });
                }
                var it = E(Rt, 2);
                {
                  var Ft = (ze) => {
                    var Re = t_(), ft = E(wt(Re)), xt = A(ft, true);
                    _(ft), fe(() => {
                      var _a2;
                      return X(xt, ((_a2 = dr[i(ot).ui.tile_set]) == null ? void 0 : _a2.label) ?? i(ot).ui.tile_set);
                    }), H(ze, Re);
                  };
                  Ie(it, (ze) => {
                    var _a2;
                    ((_a2 = i(ot).ui) == null ? void 0 : _a2.tile_set) !== void 0 && ze(Ft);
                  });
                }
                var pn = E(it, 2);
                {
                  var dn = (ze) => {
                    var Re = n_(), ft = E(wt(Re)), xt = A(ft, true);
                    _(ft), fe((zt) => X(xt, zt), [
                      () => {
                        var _a2;
                        return ((_a2 = la(i(ot).ui.overlay)) == null ? void 0 : _a2.label) ?? i(ot).ui.overlay;
                      }
                    ]), H(ze, Re);
                  };
                  Ie(pn, (ze) => {
                    var _a2;
                    ((_a2 = i(ot).ui) == null ? void 0 : _a2.overlay) && ze(dn);
                  });
                }
                var gt = E(pn, 2);
                {
                  var yt = (ze) => {
                    var Re = r_(), ft = E(wt(Re)), xt = A(ft, true);
                    _(ft), fe((zt) => X(xt, zt), [
                      () => bi(i(ot).messages.length)
                    ]), H(ze, Re);
                  };
                  Ie(gt, (ze) => {
                    var _a2;
                    ((_a2 = i(ot).messages) == null ? void 0 : _a2.length) && ze(yt);
                  });
                }
                H(Ot, _t2);
              };
              Ie(Te, (Ot) => {
                i(M) && Ot(Be);
              });
            }
            _(st);
            var Ke = E(st, 2), ut = A(Ke), Ae = E(ut, 2), Oe = E(Ae, 2), Je = E(Oe, 2);
            _(Ke), _(et), fe((Ot) => {
              X(ye, Ot), ce(Ae, "title", `Save the game as it is now over ${i(F).name ?? ""}`);
            }, [
              () => new Date(i(F).savedAt).toLocaleString()
            ]), re("click", ut, () => D(i(F).id)), re("click", Ae, () => C(i(F))), re("click", Oe, () => le(i(F).id)), re("click", Je, U), H(je, et);
          };
          Ie(Xe, (je) => {
            i(F) && je(Ue);
          });
        }
        H(te, we);
      }, ne = (te) => {
        var we = a_();
        H(te, we);
      };
      Ie(Ge, (te) => {
        i(t).length ? te(Ye) : te(ne, -1);
      });
    }
    _($e);
    var $ = E($e, 2), ie = E(A($), 2), Y = A(ie);
    Um(Y, () => {
      var te = A(Y), we = u_(), G = wt(we);
      G.value = G.__value = "";
      var Xe = E(G);
      Ze(Xe, 21, () => i(f), (je) => je.path, (je, et) => {
        var st = l_(), J = A(st, true);
        _(st);
        var ye = {};
        fe(() => {
          X(J, i(et).name), ye !== (ye = i(et).path) && (st.value = (st.__value = i(et).path) ?? "");
        }), H(je, st);
      }), _(Xe);
      var Ue = E(Xe, 2);
      Ze(Ue, 21, () => i(g), (je) => je.path, (je, et) => {
        var st = c_(), J = A(st, true);
        _(st);
        var ye = {};
        fe(() => {
          X(J, i(et).name), ye !== (ye = i(et).path) && (st.value = (st.__value = i(et).path) ?? "");
        }), H(je, st);
      }), _(Ue), H(te, we);
    });
    var Ne = E(Y, 2);
    _(ie), _($);
    var De = E($, 2);
    {
      var lt = (te) => {
        var we = d_(), G = A(we, true);
        _(we), fe(() => X(G, i(s))), H(te, we);
      };
      Ie(De, (te) => {
        i(s) && te(lt);
      });
    }
    _(Se), fe(() => ce(Ce, "placeholder", oe.cityName || "My City")), Bd(Ce, () => i(r), (te) => R(r, te)), re("click", q, S), re("click", he, de), re("click", Ee, ee), re("click", Pe, () => {
      var _a2;
      return (_a2 = i(o)) == null ? void 0 : _a2.click();
    }), re("change", ue, (te) => {
      var _a2;
      return me((_a2 = te.currentTarget.files) == null ? void 0 : _a2[0]);
    }), re("change", Y, () => ae(i(l))), Bm(Y, () => i(l), (te) => R(l, te)), re("click", Ne, se), H(n, Se), At();
  }
  un([
    "click",
    "change",
    "dblclick"
  ]);
  const Ns = {
    helicopter: 2,
    monster: 5,
    tornado: 6
  }, p_ = {
    21: Ns.monster,
    22: Ns.tornado,
    41: Ns.helicopter
  }, m_ = (n) => p_[n.index] ?? null, Lf = (n) => n.important || Gm.has(n.index), g_ = (n) => Wd.has(n.index), ri = () => oe.messageLog.filter(Lf), Dr = qt({
    at: null
  }), Zn = {
    get list() {
      return ri();
    },
    get index() {
      const n = ri().length;
      return Dr.at === null ? n - 1 : Math.min(Dr.at, n - 1);
    },
    get current() {
      return ri()[this.index] ?? null;
    },
    get following() {
      return Dr.at === null;
    },
    previous() {
      const n = this.index;
      n > 0 && (Dr.at = n - 1);
    },
    next() {
      const n = this.index, e = ri().length;
      Dr.at = n + 1 >= e - 1 ? null : n + 1;
    },
    newest() {
      Dr.at = null;
    },
    hold(n) {
      n >= 0 && (Dr.at = n);
    },
    show(n) {
      const e = ri();
      for (let t = e.length - 1; t >= 0; t--) if (e[t].index === n) return Dr.at = t === e.length - 1 ? null : t, true;
      return false;
    }
  };
  var v_ = Z('<button type="button" class="svelte-1dqtq2z"> </button>'), y_ = Z('<div data-panel-body="disasters"><section class="group"><h3 class="group-title">Do not click!</h3> <div class="indent buttons svelte-1dqtq2z"></div></section> <label class="check svelte-1dqtq2z"><input type="checkbox"/> Disasters also happen on their own</label></div>');
  function b_(n, e) {
    Et(e, true);
    const t = be(() => {
      var _a2;
      oe.optionsRevision;
      const v = (_a2 = oe.attachedSimulator) == null ? void 0 : _a2.micropolis;
      return v ? uh.disasters.get(v) : false;
    }), r = {
      monster: 21,
      tornado: 22
    };
    async function s(v) {
      var _a2;
      const y = await tn.dispatch(`disaster.${v}`, {
        source: "panel"
      });
      if (y.handled !== false) {
        const x = oe.messageX, T = oe.messageY;
        x >= 0 && T >= 0 && oe.panMapTo(x, T, true), $s("notice");
        return;
      }
      if ((_a2 = y.data) == null ? void 0 : _a2.busy) {
        Sv(), r[v] !== void 0 && Zn.show(r[v]) && $s("notice"), Vt.setLastToolFeedback(y.message ?? null);
        return;
      }
      y.message && (ih(), Vt.setLastToolFeedback(y.message));
    }
    async function o(v) {
      await tn.dispatch("options.set", {
        source: "panel",
        args: {
          option: "disasters",
          on: v
        }
      }), oe.bumpOptions();
    }
    var l = y_(), u = A(l), h = E(A(u), 2);
    Ze(h, 21, () => Ol, (v) => v.id, (v, y) => {
      var x = v_(), T = A(x, true);
      _(x), fe(() => X(T, i(y).label)), re("click", x, () => s(i(y).id)), H(v, x);
    }), _(h), _(u);
    var f = E(u, 2), g = A(f);
    It(g), cn(), _(f), _(l), fe(() => Ln(g, i(t))), re("change", g, (v) => o(v.currentTarget.checked)), H(n, l), At();
  }
  un([
    "click",
    "change"
  ]);
  const w_ = [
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
  function __() {
    try {
      for (const n of w_) localStorage.removeItem(n);
    } catch {
    }
    location.reload();
  }
  function k_(n) {
    for (const e of Ai) e.set(n, e.normal);
  }
  var S_ = Z('<label class="check svelte-1kbrrw1"><input type="checkbox"/> <span> </span></label>'), x_ = Z("<option> </option>"), T_ = Z('<label class="check svelte-1kbrrw1"><input type="radio" name="game-level"/> </label>'), E_ = Z('<a target="_blank" rel="noopener" class="svelte-1kbrrw1"> </a>'), A_ = Z('<div data-panel-body="options"><section class="group"><h3 class="group-title">Options</h3> <div class="indent list svelte-1kbrrw1"></div></section> <section class="group"><h3 class="group-title">Tile set</h3> <div class="indent"><select aria-label="Tile set" class="svelte-1kbrrw1"></select></div></section> <section class="group"><h3 class="group-title">Game level</h3> <div class="indent levels svelte-1kbrrw1" role="radiogroup" aria-label="Game level"></div></section> <section class="group"><h3 class="group-title">Map drawing</h3> <div class="indent"><p class="renderer-now svelte-1kbrrw1"><!></p> <p class="renderer-try svelte-1kbrrw1">Try another in a new tab; this city stays here.</p> <div class="renderer-links svelte-1kbrrw1"><a target="_blank" rel="noopener" title="WebGPU, else WebGL 2, else Canvas 2D" class="svelte-1kbrrw1">Best</a> <!></div></div></section> <section class="group"><h3 class="group-title">Start fresh</h3> <div class="indent resets svelte-1kbrrw1"><button type="button" title="The options above to their starting values, and the tile set to Classic; the level stays">Reset Options</button> <button type="button" title="Panels, tool palette, overlay, sound and voice as a new player finds them; saved games are kept. Adding ?reset to the address does the same.">Reset Interface</button></div></section></div>');
  function M_(n, e) {
    Et(e, true);
    function t(ae) {
      const se = new URL(location.href);
      return ae ? se.searchParams.set("renderer", Ou[ae]) : se.searchParams.delete("renderer"), se.toString();
    }
    function r() {
      const ae = oe.attachedSimulator;
      (ae == null ? void 0 : ae.micropolis) && (k_(ae.micropolis), ae.setTileSet(0), ac(0), oe.bumpOptions());
    }
    function s() {
      confirm("Reset the interface? The panels, the tool palette, the overlay, sound and the voice go back to how a new player finds them. Your saved games are kept.") && __();
    }
    const o = be(() => {
      var _a2;
      oe.optionsRevision, oe.gameLevel;
      const ae = (_a2 = oe.attachedSimulator) == null ? void 0 : _a2.micropolis;
      return {
        on: Object.fromEntries(Ai.map((se) => [
          se.id,
          ae ? se.get(ae) : false
        ])),
        level: oe.gameLevel
      };
    });
    async function l(ae, se) {
      await tn.dispatch("options.set", {
        source: "panel",
        args: {
          option: ae,
          on: se
        }
      }), oe.bumpOptions();
    }
    async function u(ae) {
      await tn.dispatch("options.level", {
        source: "panel",
        args: {
          level: ae.toLowerCase()
        }
      }), oe.syncFromEngine();
    }
    var h = A_(), f = A(h), g = E(A(f), 2);
    Ze(g, 21, () => Ai, (ae) => ae.id, (ae, se) => {
      var Se = S_(), Q = A(Se);
      It(Q);
      var pe = E(Q, 2), xe = A(pe, true);
      _(pe), _(Se), fe(() => {
        ce(Se, "title", i(se).about), Ln(Q, i(o).on[i(se).id]), X(xe, i(se).label);
      }), re("change", Q, (Ce) => l(i(se).id, Ce.currentTarget.checked)), H(ae, Se);
    }), _(g), _(f);
    var v = E(f, 2), y = E(A(v), 2), x = A(y);
    Ze(x, 21, () => dr, (ae) => ae.id, (ae, se) => {
      var Se = x_(), Q = A(Se, true);
      _(Se);
      var pe = {};
      fe(() => {
        X(Q, i(se).label), pe !== (pe = i(se).id) && (Se.value = (Se.__value = i(se).id) ?? "");
      }), H(ae, Se);
    }), _(x);
    var T;
    cs(x), _(y), _(v);
    var m = E(v, 2), k = E(A(m), 2);
    Ze(k, 21, () => Do, (ae) => ae.value, (ae, se) => {
      var Se = T_(), Q = A(Se);
      It(Q);
      var pe = E(Q);
      _(Se), fe(() => {
        Ln(Q, i(o).level === i(se).value), X(pe, ` ${i(se).label ?? ""}`);
      }), re("change", Q, () => u(i(se).label)), H(ae, Se);
    }), _(k), _(m);
    var C = E(m, 2), S = E(A(C), 2), O = A(S), M = A(O);
    {
      var F = (ae) => {
        var se = du();
        fe(() => X(se, `Drawn with ${Qi[pi.backend] ?? ""}${pi.forced ? ", as the address asks" : ", the best this browser offers"}.`)), H(ae, se);
      }, L = (ae) => {
        var se = du("Not drawn yet.");
        H(ae, se);
      };
      Ie(M, (ae) => {
        pi.backend ? ae(F) : ae(L, -1);
      });
    }
    _(O);
    var U = E(O, 4), D = A(U), V = E(D, 2);
    Ze(V, 16, () => Object.keys(Qi), (ae) => ae, (ae, se) => {
      var Se = E_(), Q = A(Se, true);
      _(Se), fe((pe) => {
        ce(Se, "href", pe), ce(Se, "title", `?renderer=${Ou[se]}: ${Qi[se]} only, no fallback`), X(Q, Qi[se]);
      }, [
        () => t(se)
      ]), H(ae, Se);
    }), _(U), _(S), _(C);
    var le = E(C, 2), de = E(A(le), 2), ee = A(de), me = E(ee, 2);
    _(de), _(le), _(h), fe((ae) => {
      var _a2, _b2, _c2;
      T !== (T = (_a2 = dr[oe.tileSet]) == null ? void 0 : _a2.id) && (x.value = (x.__value = (_b2 = dr[oe.tileSet]) == null ? void 0 : _b2.id) ?? "", jr(x, (_c2 = dr[oe.tileSet]) == null ? void 0 : _c2.id)), ce(D, "href", ae);
    }, [
      () => t(null)
    ]), re("change", x, (ae) => void tn.dispatch("tile-set.set", {
      source: "panel",
      args: {
        set: ae.currentTarget.value
      }
    })), re("click", ee, r), re("click", me, s), H(n, h), At();
  }
  un([
    "change",
    "click"
  ]);
  var P_ = Z("<span> </span>"), C_ = Z('<div data-panel-body="speed"><section class="group"><h3 class="group-title">Speed</h3> <label class="indent speed svelte-pp38xc"><span class="name"> </span> <span class="rate svelte-pp38xc" title="Simulation steps a second"> </span> <kbd title="Its key" class="svelte-pp38xc"> </kbd> <input type="range" min="0" step="1" class="svelte-pp38xc"/> <span class="notches svelte-pp38xc" aria-hidden="true"></span></label></section> <label class="pause svelte-pp38xc"><input type="checkbox"/> Pause <kbd class="svelte-pp38xc">0</kbd></label></div>');
  function R_(n, e) {
    Et(e, true);
    const t = be(() => Hs(oe.speedId)), r = be(() => hr.indexOf(i(t))), s = (O) => {
      const M = hr[O];
      M && M.id !== oe.speedId && tn.dispatch(`sim.speed.${M.id}`, {
        source: "panel"
      });
    }, o = () => void tn.dispatch("sim.toggle-pause", {
      source: "panel"
    });
    var l = C_(), u = A(l), h = E(A(u), 2), f = A(h), g = A(f, true);
    _(f);
    var v = E(f, 2), y = A(v);
    _(v);
    var x = E(v, 2), T = A(x, true);
    _(x);
    var m = E(x, 2);
    It(m);
    var k = E(m, 2);
    Ze(k, 23, () => hr, (O) => O.id, (O, M, F) => {
      var L = P_();
      let U;
      var D = A(L, true);
      _(L), fe(() => {
        ce(L, "title", i(M).label), U = Qe(L, 1, "svelte-pp38xc", null, U, {
          on: i(F) === i(r)
        }), X(D, i(M).key);
      }), H(O, L);
    }), _(k), _(h), _(u);
    var C = E(u, 2), S = A(C);
    It(S), cn(2), _(C), _(l), fe((O) => {
      X(g, i(t).label), X(y, `${O ?? ""} steps/s`), X(T, i(t).key), ce(m, "max", hr.length - 1), Rn(m, i(r)), ce(m, "aria-valuetext", i(t).label), Ln(S, oe.simPaused);
    }, [
      () => Math.round($d(i(t)))
    ]), re("input", m, (O) => s(Number(O.currentTarget.value))), re("change", S, o), H(n, l), At();
  }
  un([
    "input",
    "change"
  ]);
  const L_ = [
    "Crime",
    "Pollution",
    "Housing costs",
    "Taxes",
    "Traffic",
    "Unemployment",
    "Fires"
  ], I_ = [
    "Village",
    "Town",
    "City",
    "Capital",
    "Metropolis",
    "Megalopolis"
  ], O_ = [
    "Easy",
    "Medium",
    "Hard"
  ], yd = (n) => (n == null ? void 0 : n.value) ?? Number(n);
  function F_() {
    var _a2;
    oe.evaluationRevision, oe.cityPop, oe.cityScore;
    const n = ((_a2 = oe.attachedSimulator) == null ? void 0 : _a2.micropolis) ?? null;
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
    for (let s = 0; s < t; s++) {
      const o = n.getProblemNumber(s);
      if (o < 0) break;
      e.push({
        name: L_[o] ?? `Problem ${o}`,
        percent: n.getProblemVotes(s)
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
      cityClass: I_[yd(n.cityClass)] ?? "",
      gameLevel: O_[yd(n.gameLevel)] ?? "",
      score: n.cityScore,
      scoreChange: n.cityScoreDelta
    };
  }
  var N_ = Z("<dt> </dt> <dd> </dd>", 1), D_ = Z('<dl class="rows"></dl>'), B_ = Z('<p class="none">No complaints yet.</p>'), $_ = Z('<div data-panel-body="evaluation"><section class="group"><h3 class="group-title">Public opinion</h3> <p class="question indent">Is the mayor doing a good job?</p> <dl class="rows"><dt>Yes</dt> <dd> </dd> <dt>No</dt> <dd> </dd></dl></section> <section class="group"><h3 class="group-title">Worst problems</h3> <!></section> <section class="group"><h3 class="group-title">Statistics</h3> <dl class="rows"><dt>Population</dt> <dd> </dd> <dt>Net migration</dt> <dd> </dd> <dt>Assessed value</dt> <dd> </dd> <dt>Category</dt> <dd> </dd> <dt>Game level</dt> <dd> </dd></dl></section> <section class="group"><h3 class="group-title">Score</h3> <dl class="rows"><dt>Overall</dt> <dd> </dd> <dt>Annual change</dt> <dd> </dd></dl></section></div>');
  function U_(n, e) {
    Et(e, true);
    const t = be(F_);
    var r = $_(), s = A(r), o = E(A(s), 4), l = E(A(o), 2), u = A(l);
    _(l);
    var h = E(l, 4), f = A(h);
    _(h), _(o), _(s);
    var g = E(s, 2), v = E(A(g), 2);
    {
      var y = (pe) => {
        var xe = D_();
        Ze(xe, 21, () => i(t).problems, (Ce) => Ce.name, (Ce, _e2) => {
          var q = N_(), he = wt(q), Ee = A(he, true);
          _(he);
          var Pe = E(he, 2), ue = A(Pe);
          _(Pe), fe(() => {
            X(Ee, i(_e2).name), X(ue, `${i(_e2).percent ?? ""}%`);
          }), H(Ce, q);
        }), _(xe), H(pe, xe);
      }, x = (pe) => {
        var xe = B_();
        H(pe, xe);
      };
      Ie(v, (pe) => {
        i(t).problems.length ? pe(y) : pe(x, -1);
      });
    }
    _(g);
    var T = E(g, 2), m = E(A(T), 2), k = E(A(m), 2), C = A(k, true);
    _(k);
    var S = E(k, 4);
    let O;
    var M = A(S, true);
    _(S);
    var F = E(S, 4), L = A(F, true);
    _(F);
    var U = E(F, 4), D = A(U, true);
    _(U);
    var V = E(U, 4), le = A(V, true);
    _(V), _(m), _(T);
    var de = E(T, 2), ee = E(A(de), 2), me = E(A(ee), 2), ae = A(me, true);
    _(me);
    var se = E(me, 4);
    let Se;
    var Q = A(se, true);
    _(se), _(ee), _(de), _(r), fe((pe, xe, Ce, _e2, q) => {
      X(u, `${i(t).yes ?? ""}%`), X(f, `${i(t).no ?? ""}%`), X(C, pe), O = Qe(S, 1, "", null, O, {
        positive: i(t).migration > 0,
        negative: i(t).migration < 0
      }), X(M, xe), X(L, Ce), X(D, i(t).cityClass), X(le, i(t).gameLevel), X(ae, _e2), Se = Qe(se, 1, "", null, Se, {
        positive: i(t).scoreChange > 0,
        negative: i(t).scoreChange < 0
      }), X(Q, q);
    }, [
      () => bi(i(t).population),
      () => id(i(t).migration),
      () => Ur(i(t).assessedValue),
      () => bi(i(t).score),
      () => id(i(t).scoreChange)
    ]), H(n, r), At();
  }
  const ki = [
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
  ], W_ = {
    ten: "10 years",
    "hundred-twenty": "120 years"
  }, z_ = {
    ten: 0,
    "hundred-twenty": 1
  }, bd = [
    "res",
    "com",
    "ind"
  ];
  function H_(n) {
    var _a2;
    oe.historyRevision, oe.cityTime;
    const e = ((_a2 = oe.attachedSimulator) == null ? void 0 : _a2.micropolis) ?? null;
    if (!e) return [];
    const t = /* @__PURE__ */ new Map();
    for (const o of ki) {
      const l = e.getHistorySeries(o.type, z_[n]);
      t.set(o.id, l.slice().reverse());
    }
    const r = Math.max(...bd.flatMap((o) => t.get(o))), s = r > 128 ? 128 / r : 1;
    return ki.map((o) => {
      const l = bd.includes(o.id) ? s : 1;
      return {
        info: o,
        values: t.get(o.id).map((u) => Math.max(0, Math.min(255, u * l)) / 256)
      };
    });
  }
  var j_ = fr('<line x1="0" stroke="#a0a0a0" stroke-width="0.5" vector-effect="non-scaling-stroke"></line>'), V_ = fr('<polyline fill="none" stroke-width="2" vector-effect="non-scaling-stroke"></polyline>'), q_ = Z('<label class="svelte-13wj123"><input type="radio" name="graph-scale"/> </label>'), Y_ = Z('<span class="shown-count svelte-13wj123"> </span>'), G_ = Z('<label class="key svelte-13wj123"><input type="checkbox"/> <span class="swatch svelte-13wj123"></span> </label>'), X_ = Z('<div class="legend svelte-13wj123"></div>'), K_ = Z('<div class="graph svelte-13wj123" data-panel-body="graph"><svg preserveAspectRatio="none" role="img" aria-label="City history graph" class="svelte-13wj123"><rect fill="#bfbfbf"></rect><!><!></svg> <div role="separator" aria-orientation="horizontal" aria-label="Make the graph taller or shorter" title="Drag to make the graph taller or shorter; double-click for its own height"></div> <div class="scales svelte-13wj123" role="radiogroup" aria-label="Time span"></div> <button type="button" class="fold svelte-13wj123"><span aria-hidden="true">\u25B8</span> Histories <!></button> <!></div>');
  function J_(n, e) {
    var _a2;
    Et(e, true);
    let t = K(false);
    const r = "micropolis-graph-histories-folded";
    let s = K(((_a2 = globalThis.localStorage) == null ? void 0 : _a2.getItem(r)) === "1");
    function o() {
      R(s, !i(s));
      try {
        i(s) ? localStorage.setItem(r, "1") : localStorage.removeItem(r);
      } catch {
      }
    }
    function l(ee) {
      if (ee.button !== 0) return;
      const me = ee.currentTarget, ae = me.closest(".body");
      if (!ae) return;
      ee.preventDefault(), me.setPointerCapture(ee.pointerId), R(t, true);
      const se = ee.clientY, Se = ae.getBoundingClientRect().height, Q = (xe) => rs("graph", Se + (xe.clientY - se)), pe = () => {
        R(t, false), me.removeEventListener("pointermove", Q), me.removeEventListener("pointerup", pe), me.removeEventListener("pointercancel", pe);
      };
      me.addEventListener("pointermove", Q), me.addEventListener("pointerup", pe), me.addEventListener("pointercancel", pe);
    }
    let u = K("ten"), h = qt({
      res: true,
      com: true,
      ind: true,
      money: true,
      crime: true,
      pollution: true
    });
    const f = be(() => H_(i(u))), g = 240, v = 128;
    function y(ee) {
      const me = ee.length > 1 ? g / (ee.length - 1) : g;
      return ee.map((ae, se) => `${(se * me).toFixed(1)},${(v - ae * v).toFixed(1)}`).join(" ");
    }
    var x = K_(), T = A(x);
    ce(T, "viewBox", "0 0 240 128");
    var m = A(T);
    ce(m, "width", g), ce(m, "height", v);
    var k = E(m);
    Ze(k, 16, () => [
      0.25,
      0.5,
      0.75
    ], (ee) => ee, (ee, me) => {
      var ae = j_();
      ce(ae, "x2", g), fe(() => {
        ce(ae, "y1", v * me), ce(ae, "y2", v * me);
      }), H(ee, ae);
    });
    var C = E(k);
    Ze(C, 17, () => i(f), (ee) => ee.info.id, (ee, me) => {
      var ae = Hn(), se = wt(ae);
      {
        var Se = (Q) => {
          var pe = V_();
          fe((xe) => {
            ce(pe, "points", xe), ce(pe, "stroke", i(me).info.colour);
          }, [
            () => y(i(me).values)
          ]), H(Q, pe);
        };
        Ie(se, (Q) => {
          h[i(me).info.id] && Q(Se);
        });
      }
      H(ee, ae);
    }), _(T);
    var S = E(T, 2);
    let O;
    var M = E(S, 2);
    Ze(M, 21, () => Object.entries(W_), ([ee, me]) => ee, (ee, me) => {
      var ae = be(() => al(i(me), 2));
      let se = () => i(ae)[0], Se = () => i(ae)[1];
      var Q = q_(), pe = A(Q);
      It(pe);
      var xe = E(pe);
      _(Q), fe(() => {
        Rn(pe, se()), Ln(pe, i(u) === se()), X(xe, ` ${Se() ?? ""}`);
      }), re("change", pe, () => R(u, se(), true)), H(ee, Q);
    }), _(M);
    var F = E(M, 2), L = A(F);
    let U;
    var D = E(L, 2);
    {
      var V = (ee) => {
        var me = Y_(), ae = A(me);
        _(me), fe((se) => X(ae, `${se ?? ""} of ${ki.length ?? ""} shown`), [
          () => ki.filter((se) => h[se.id]).length
        ]), H(ee, me);
      };
      Ie(D, (ee) => {
        i(s) && ee(V);
      });
    }
    _(F);
    var le = E(F, 2);
    {
      var de = (ee) => {
        var me = X_();
        Ze(me, 21, () => ki, (ae) => ae.id, (ae, se) => {
          var Se = G_(), Q = A(Se);
          It(Q);
          var pe = E(Q, 2);
          let xe;
          var Ce = E(pe);
          _(Se), fe(() => {
            Ln(Q, h[i(se).id]), xe = Ut(pe, "", xe, {
              background: i(se).colour
            }), X(Ce, ` ${i(se).label ?? ""}`);
          }), re("change", Q, (_e2) => h[i(se).id] = _e2.currentTarget.checked), H(ae, Se);
        }), _(me), H(ee, me);
      };
      Ie(le, (ee) => {
        i(s) || ee(de);
      });
    }
    _(x), fe(() => {
      O = Qe(S, 1, "split svelte-13wj123", null, O, {
        active: i(t)
      }), ce(F, "aria-expanded", !i(s)), ce(F, "title", i(s) ? "Show the histories to choose from" : "Fold the histories away"), U = Qe(L, 1, "chevron svelte-13wj123", null, U, {
        open: !i(s)
      });
    }), re("pointerdown", S, l), re("dblclick", S, () => rs("graph", null)), re("click", F, o), H(n, x), At();
  }
  un([
    "pointerdown",
    "dblclick",
    "change",
    "click"
  ]);
  var Q_ = Z('<button type="button" class="text place svelte-61lacj" title="Go there"> </button>'), Z_ = Z('<span class="text svelte-61lacj"> </span>'), ek = Z('<li><span class="when svelte-61lacj"> </span> <!></li>'), tk = Z('<ol class="svelte-61lacj"></ol>'), nk = Z('<p class="none svelte-61lacj">No messages yet.</p>'), rk = Z('<div class="messages svelte-61lacj" data-panel-body="messages"><!></div>');
  function sk(n, e) {
    Et(e, true);
    const t = be(() => [
      ...oe.messageLog
    ].reverse());
    var r = rk(), s = A(r);
    {
      var o = (u) => {
        var h = tk();
        Ze(h, 23, () => i(t), (f, g) => i(t).length - g, (f, g) => {
          var v = ek();
          let y;
          var x = A(v), T = A(x, true);
          _(x);
          var m = E(x, 2);
          {
            var k = (S) => {
              var O = Q_(), M = A(O, true);
              _(O), fe((F) => X(M, F), [
                () => Bs(i(g).index)
              ]), re("click", O, () => oe.panMapTo(i(g).x, i(g).y, true)), H(S, O);
            }, C = (S) => {
              var O = Z_(), M = A(O, true);
              _(O), fe((F) => X(M, F), [
                () => Bs(i(g).index)
              ]), H(S, O);
            };
            Ie(m, (S) => {
              i(g).x >= 0 && i(g).y >= 0 ? S(k) : S(C, -1);
            });
          }
          _(v), fe((S) => {
            y = Qe(v, 1, "svelte-61lacj", null, y, {
              important: i(g).important
            }), X(T, S);
          }, [
            () => Ac(i(g).month, i(g).year)
          ]), H(f, v);
        }), _(h), H(u, h);
      }, l = (u) => {
        var h = nk();
        H(u, h);
      };
      Ie(s, (u) => {
        i(t).length ? u(o) : u(l, -1);
      });
    }
    _(r), H(n, r), At();
  }
  un([
    "click"
  ]);
  const ik = "" + new URL("../assets/tilessm.CqZprp4v.png", import.meta.url).href;
  var ok = Z("<option> </option>"), ak = Z('<span class="swatch svelte-6tafd5" title="Falling"></span>'), lk = Z('<span class="swatch svelte-6tafd5" title="More of it, more of these pixels"></span> <!>', 1), ck = Z('<div data-panel-body="map" class="map-panel svelte-6tafd5"><label class="choose svelte-6tafd5"><span>Overlay:</span> <button type="button" class="pie-button svelte-6tafd5" title="Choose an overlay from a pie menu" aria-label="Choose an overlay from a pie menu">\u{1F967}</button> <select class="svelte-6tafd5"><option>None</option><!></select> <!></label> <div class="map svelte-6tafd5" role="img" aria-label="The whole city; press or drag to move the map there"><canvas></canvas> <canvas class="over svelte-6tafd5"></canvas></div></div> <!>', 1);
  function uk(n, e) {
    Et(e, true);
    const t = hs({
      count: 10,
      first: 0,
      clockwise: true,
      label: "Overlay",
      note: `Point to see one on the map,
let go to keep it`
    }, [
      ...So.slice(0, 5).map((J) => ({
        label: J.label,
        about: J.about,
        action: `overlay:${J.id}`
      })),
      {
        label: "None",
        about: "Just the city",
        action: "overlay:"
      },
      ...So.slice(5).map((J) => ({
        label: J.label,
        about: J.about,
        action: `overlay:${J.id}`
      }))
    ]);
    let r = K(null);
    mt(() => {
      if (i(r)) return zo();
    });
    let s = K(true), o = "";
    function l(J) {
      Oo(J), ui(typeof (J == null ? void 0 : J.action) == "string" ? J.action.replace(/^overlay:/, "") : o);
    }
    function u(J) {
      o = ur.id, J.preventDefault(), J.currentTarget.setPointerCapture(J.pointerId), R(s, true), R(r, {
        x: J.clientX,
        y: J.clientY
      }, true);
    }
    function h(J) {
      if (J.key !== "Enter" && J.key !== " ") return;
      J.preventDefault();
      const ye = J.currentTarget.getBoundingClientRect();
      o = ur.id, R(s, false), R(r, {
        x: ye.left + ye.width / 2,
        y: ye.top + ye.height / 2
      }, true);
    }
    function f(J, ye) {
      R(r, null), Fo(), typeof (ye == null ? void 0 : ye.action) == "string" && ui(ye.action.replace(/^overlay:/, ""));
    }
    function g() {
      R(r, null), ui(o), No();
    }
    const v = 3, y = 1023, x = 250, T = 100;
    let m = K(null), k = K(null), C = K(null), S = K(120), O = K(100), M = K(qt({
      left: 0,
      top: 0,
      width: 0,
      height: 0
    }));
    const F = be(() => la(ur.id));
    let L = null, U = 0, D = null;
    async function V() {
      const J = new Image();
      J.crossOrigin = "anonymous", J.src = ik, await J.decode();
      const ye = document.createElement("canvas");
      ye.width = J.width, ye.height = J.height;
      const Te = ye.getContext("2d");
      Te.drawImage(J, 0, 0);
      const Be = new Uint32Array(Te.getImageData(0, 0, J.width, J.height).data.buffer);
      U = Math.floor(J.height / v), L = new Uint32Array(U * v * v);
      for (let Ke = 0; Ke < U; Ke++) for (let ut = 0; ut < v; ut++) for (let Ae = 0; Ae < v; Ae++) L[Ke * 9 + ut * v + Ae] = Be[(Ke * v + ut) * J.width + Ae];
    }
    function le() {
      const J = oe.memory.mapU16, ye = oe.memory.bounds();
      if (!J || !ye || !L || !i(k)) return;
      (ye.w !== i(S) || ye.h !== i(O)) && (R(S, ye.w, true), R(O, ye.h, true));
      const Te = i(S) * v, Be = i(O) * v;
      (!D || D.width !== Te || D.height !== Be) && (D = new ImageData(Te, Be));
      const Ke = new Uint32Array(D.data.buffer);
      for (let ut = 0; ut < i(S); ut++) for (let Ae = 0; Ae < i(O); Ae++) {
        let Oe = J[ut * i(O) + Ae] & y;
        Oe >= U && (Oe = 0);
        const Je = Oe * 9, Ot = Ae * v * Te + ut * v;
        for (let ot = 0; ot < v; ot++) for (let _t2 = 0; _t2 < v; _t2++) Ke[Ot + ot * Te + _t2] = L[Je + ot * v + _t2];
      }
      (i(k).width !== Te || i(k).height !== Be) && (i(k).width = Te, i(k).height = Be, de()), i(k).getContext("2d").putImageData(D, 0, 0);
    }
    function de() {
      if (!i(m) || !i(k) || !i(C) || !i(k).width) return;
      const J = i(m).getBoundingClientRect(), ye = Math.min(J.width / i(k).width, J.height / i(k).height), Te = i(k).width * ye, Be = i(k).height * ye;
      R(M, {
        left: (J.width - Te) / 2,
        top: (J.height - Be) / 2,
        width: Te,
        height: Be
      }, true), R(xe, ye < 1);
      const Ke = window.devicePixelRatio || 1, ut = Math.max(1, Math.round(Te * Ke)), Ae = Math.max(1, Math.round(Be * Ke));
      (i(C).width !== ut || i(C).height !== Ae) && (i(C).width = ut, i(C).height = Ae), pe();
    }
    let ee = null, me = null, ae = null, se = 2654435769;
    function Se() {
      return se ^= se << 13, se ^= se >>> 17, se ^= se << 5, (se >>> 0) / 4294967296;
    }
    function Q() {
      var _a2;
      const J = (_a2 = oe.simulator) == null ? void 0 : _a2.micropolis;
      if (!i(F) || !(J == null ? void 0 : J.getDataMap)) {
        ee = null;
        return;
      }
      const ye = J.getDataMap(i(F).which);
      (ye == null ? void 0 : ye.data) && (me = {
        data: [],
        blockSize: ye.blockSize,
        width: ye.width,
        height: ye.height
      }, ee = Y1(i(F), ye));
    }
    function pe() {
      if (!i(C) || !i(C).width) return;
      const J = i(C).getContext("2d"), ye = i(C).width, Te = i(C).height;
      if (J.clearRect(0, 0, ye, Te), i(F) && ee && me) {
        (!ae || ae.width !== ye || ae.height !== Te) && (ae = new ImageData(ye, Te));
        const Ot = new Uint32Array(ae.data.buffer);
        Ot.fill(0);
        const ot = vd(i(F).color), _t2 = vd(i(F).negative ?? i(F).color), kt = me.blockSize, Wt = me.height, qe = i(S) / ye, Ct = i(O) / Te;
        for (let Rt = 0; Rt < Te; Rt++) {
          const Mt = Math.floor((Rt + 0.5) * Ct / kt), it = Rt * ye;
          for (let Ft = 0; Ft < ye; Ft++) {
            const pn = Math.floor((Ft + 0.5) * qe / kt), dn = ee[pn * Wt + Mt];
            dn !== 0 && Se() < Math.abs(dn) * G1 && (Ot[it + Ft] = dn > 0 ? ot : _t2);
          }
        }
        J.putImageData(ae, 0, 0);
      }
      const Be = oe.mapView;
      if (Be.w <= 0) return;
      const Ke = ye / i(S), ut = Te / i(O), Ae = window.devicePixelRatio || 1, Oe = (Be.x - Be.w / 2) * Ke, Je = (Be.y - Be.h / 2) * ut;
      J.lineWidth = 2 * Ae, J.strokeStyle = "rgba(0, 0, 0, 0.7)", J.strokeRect(Oe + Ae, Je + Ae, Be.w * Ke, Be.h * ut), J.lineWidth = 1.5 * Ae, J.strokeStyle = "#ffffff", J.strokeRect(Oe, Je, Be.w * Ke, Be.h * ut);
    }
    mt(() => {
      oe.mapView, pe();
    }), mt(() => {
      oe.mapRevision, le(), Q();
    }), mt(() => {
      ur.id, Q(), pe();
    });
    let xe = K(false);
    mt(() => {
      const J = oe.quake;
      if (!(!J.strength || !i(m))) return kc(i(m), J.strength, J.at);
    }), Lr(() => {
      const J = new ResizeObserver(de);
      i(m) && J.observe(i(m));
      let ye = 0, Te = 0;
      return V().then(() => {
        le(), Q(), de(), ye = window.setInterval(() => {
          le(), Q();
        }, x), Te = window.setInterval(() => {
          i(F) && pe();
        }, T);
      }), () => {
        clearInterval(ye), clearInterval(Te), J.disconnect();
      };
    });
    function Ce(J) {
      if (!i(m) || i(M).width <= 0) return null;
      const ye = i(m).getBoundingClientRect(), Te = (J.clientX - ye.left - i(M).left) / i(M).width * i(S), Be = (J.clientY - ye.top - i(M).top) / i(M).height * i(O);
      return [
        Math.max(0, Math.min(i(S), Te)),
        Math.max(0, Math.min(i(O), Be))
      ];
    }
    function _e2(J) {
      J.preventDefault();
      const ye = Math.exp(-J.deltaY * (J.deltaMode === 1 ? 0.05 : 15e-4)), Te = Math.max(0.8, Math.min(1.25, ye));
      tn.dispatch(Te > 1 ? "view.zoom-in" : "view.zoom-out", {
        source: "panel",
        args: {
          factor: Te
        }
      });
    }
    let q = false;
    function he(J) {
      const ye = Ce(J);
      ye && oe.panMapTo(ye[0], ye[1]);
    }
    function Ee(J) {
      var _a2;
      J.button === 0 && (q = true, (_a2 = i(m)) == null ? void 0 : _a2.setPointerCapture(J.pointerId), he(J));
    }
    function Pe(J) {
      q && he(J);
    }
    function ue(J) {
      var _a2;
      q = false, (_a2 = i(m)) == null ? void 0 : _a2.releasePointerCapture(J.pointerId);
    }
    var $e = ck(), Ge = wt($e), Ye = A(Ge), ne = E(A(Ye), 2), $ = E(ne, 2), ie = A($);
    ie.value = ie.__value = "";
    var Y = E(ie);
    Ze(Y, 17, () => So, (J) => J.id, (J, ye) => {
      var Te = ok(), Be = A(Te, true);
      _(Te);
      var Ke = {};
      fe(() => {
        X(Be, i(ye).label), Ke !== (Ke = i(ye).id) && (Te.value = (Te.__value = i(ye).id) ?? "");
      }), H(J, Te);
    }), _($);
    var Ne;
    cs($);
    var De = E($, 2);
    {
      var lt = (J) => {
        var ye = lk(), Te = wt(ye);
        let Be;
        var Ke = E(Te, 2);
        {
          var ut = (Ae) => {
            var Oe = ak();
            let Je;
            fe(() => Je = Ut(Oe, "", Je, {
              background: i(F).negative
            })), H(Ae, Oe);
          };
          Ie(Ke, (Ae) => {
            i(F).negative && Ae(ut);
          });
        }
        fe(() => Be = Ut(Te, "", Be, {
          background: i(F).color
        })), H(J, ye);
      };
      Ie(De, (J) => {
        i(F) && J(lt);
      });
    }
    _(Ye);
    var te = E(Ye, 2);
    let we;
    var G = A(te);
    let Xe;
    hn(G, (J) => R(k, J), () => i(k));
    var Ue = E(G, 2);
    let je;
    hn(Ue, (J) => R(C, J), () => i(C)), _(te), hn(te, (J) => R(m, J), () => i(m)), _(Ge);
    var et = E(Ge, 2);
    {
      var st = (J) => {
        {
          let ye = be(() => Ho && i(s));
          Wo(J, {
            get pie() {
              return t;
            },
            get at() {
              return i(r);
            },
            get pressed() {
              return i(s);
            },
            get lock() {
              return i(ye);
            },
            onchoose: f,
            oncancel: g,
            onhighlight: (Te, Be) => l(Be)
          });
        }
      };
      Ie(et, (J) => {
        i(r) && J(st);
      });
    }
    fe(() => {
      Ne !== (Ne = ur.id) && ($.value = ($.__value = ur.id) ?? "", jr($, ur.id)), we = Ut(te, "", we, {
        "aspect-ratio": `${i(S) ?? ""} / ${i(O) ?? ""}`
      }), Xe = Qe(G, 1, "city svelte-6tafd5", null, Xe, {
        shrunk: i(xe)
      }), je = Ut(Ue, "", je, {
        left: `${i(M).left ?? ""}px`,
        top: `${i(M).top ?? ""}px`,
        width: `${i(M).width ?? ""}px`,
        height: `${i(M).height ?? ""}px`
      });
    }), re("pointerdown", ne, u), re("contextmenu", ne, (J) => J.preventDefault()), re("keydown", ne, h), re("change", $, (J) => ui(J.currentTarget.value)), re("pointerdown", te, Ee), re("pointermove", te, Pe), re("pointerup", te, ue), En("pointercancel", te, ue), En("wheel", te, _e2), H(n, $e), At();
  }
  un([
    "pointerdown",
    "contextmenu",
    "keydown",
    "change",
    "pointermove",
    "pointerup"
  ]);
  var dk = Z('<div class="sprite-smoke svelte-1mg280h"></div>'), hk = Z('<div class="sprite-sheet svelte-1mg280h"></div>');
  function If(n, e) {
    Et(e, true);
    const t = be(() => Zy(e.viewport, e.instance)), r = be(() => Ko(e.instance.packId, e.instance.manifestId)), s = be(() => {
      var _a2, _b2;
      return ((_a2 = i(r)) == null ? void 0 : _a2.frames.find((f) => f.index === e.instance.frame)) ?? ((_b2 = i(r)) == null ? void 0 : _b2.frames[0]);
    }), o = be(() => e.instance.manifestId === _c);
    var l = Hn(), u = wt(l);
    {
      var h = (f) => {
        var g = Hn(), v = wt(g);
        {
          var y = (T) => {
            var m = dk();
            let k;
            fe(() => k = Ut(m, "", k, {
              left: `${i(t).bounds.x + i(t).bounds.w * 0.25}px`,
              top: `${i(t).bounds.y + i(t).bounds.h * 0.25}px`,
              width: `${i(t).bounds.w * 0.5}px`,
              height: `${i(t).bounds.h * 0.5}px`,
              "background-color": e.instance.tint ?? "#ffffff",
              opacity: e.instance.opacity ?? 0.7,
              "z-index": e.instance.zIndex ?? 50
            })), H(T, m);
          }, x = (T) => {
            var m = hk();
            let k;
            fe(() => {
              var _a2, _b2;
              return k = Ut(m, "", k, {
                left: `${i(t).bounds.x ?? ""}px`,
                top: `${i(t).bounds.y ?? ""}px`,
                width: `${i(t).bounds.w ?? ""}px`,
                height: `${i(t).bounds.h ?? ""}px`,
                "background-image": `url(${i(r).sheetUrl ?? ""})`,
                "background-position": `-${(((_a2 = i(s)) == null ? void 0 : _a2.atlas.x) ?? 0) * (i(t).bounds.w / i(r).frameWidth)}px -${(((_b2 = i(s)) == null ? void 0 : _b2.atlas.y) ?? 0) * (i(t).bounds.h / i(r).frameHeight)}px`,
                "background-size": `${(i(r).frames.length > 0 ? (i(r).frames[i(r).frames.length - 1].atlas.x + i(r).frameWidth) * (i(t).bounds.w / i(r).frameWidth) : i(t).bounds.w) ?? ""}px ${i(t).bounds.h ?? ""}px`,
                opacity: e.instance.opacity ?? 1,
                "z-index": e.instance.zIndex ?? 10,
                transform: e.instance.heading != null ? `rotate(${e.instance.heading}rad)` : void 0,
                "transform-origin": "center center"
              });
            }), H(T, m);
          };
          Ie(v, (T) => {
            i(o) ? T(y) : T(x, -1);
          });
        }
        H(f, g);
      };
      Ie(u, (f) => {
        i(t) && i(r) && f(h);
      });
    }
    H(n, l), At();
  }
  var fk = Z('<div class="head svelte-1qhr7s7"><button type="button" class="step svelte-1qhr7s7" title="Earlier notice">\u2039</button> <span class="count svelte-1qhr7s7"> </span> <button type="button" class="step svelte-1qhr7s7" title="Later notice">\u203A</button> <span class="when svelte-1qhr7s7"> </span></div> <p class="text svelte-1qhr7s7"> </p>', 1), pk = Z('<p class="none">No notices yet. Disasters and other news show here, with a view of the place.</p>'), mk = Z('<div class="sprites svelte-1qhr7s7" aria-hidden="true"></div>'), gk = Z('<span class="follow svelte-1qhr7s7"> </span>'), vk = Z('<div data-panel-body="notice" class="notice svelte-1qhr7s7"><!> <div><canvas aria-label="A live view of the place; press to take the map there" class="svelte-1qhr7s7"></canvas> <!> <!></div></div>');
  function yk(n, e) {
    Et(e, true);
    const t = 16, r = 0, s = {
      23: r,
      42: 9,
      20: 18,
      21: 30,
      22: 30,
      41: 30
    }, o = 24, l = be(() => Zn.current), u = be(() => Zn.list.length), h = be(() => Zn.index), f = be(() => i(l) !== null && i(l).x >= 0 && i(l).y >= 0), g = be(() => i(l) ? m_(i(l)) : null), v = be(() => i(g) === Ns.monster ? "the monster" : i(g) === Ns.tornado ? "the tornado" : i(g) === Ns.helicopter ? "the helicopter" : null);
    let y = K(null), x = K(null), T = null, m = o, k = K(false);
    mt(() => {
      const q = i(l) ? s[i(l).index] ?? o : o;
      R(k, q === r), i(k) || (m = q), L(), U();
    });
    let C = {
      x: 0,
      y: 0
    }, S = K(false), O = K(null);
    const M = be(() => i(O) ? xi() : []);
    function F() {
      if (i(g) === null) return null;
      const q = xi().find((ue) => ue.id.startsWith(`engine-${i(g)}-`));
      if (!q) return null;
      const he = Ko(q.packId, q.manifestId), Ee = (he == null ? void 0 : he.frameWidth) ?? 0, Pe = (he == null ? void 0 : he.frameHeight) ?? 0;
      return [
        (q.worldX - (q.xHot ?? 0) + Ee / 2) / t,
        (q.worldY - (q.yHot ?? 0) + Pe / 2) / t
      ];
    }
    function L() {
      var _a2;
      if (!T || !i(x)) return;
      const q = i(x).getBoundingClientRect();
      if (q.width <= 0 || q.height <= 0) return;
      const he = window.devicePixelRatio || 1;
      if (i(k)) {
        const ue = (_a2 = oe.simulator) == null ? void 0 : _a2.micropolisengine, $e = (ue == null ? void 0 : ue.WORLD_W) ?? 120, Ge = (ue == null ? void 0 : ue.WORLD_H) ?? 100;
        m = Math.min(q.width / $e, q.height / Ge);
      }
      const Ee = Math.round(q.width * he), Pe = Math.round(q.height * he);
      (i(x).width !== Ee || i(x).height !== Pe) && (i(x).width = Ee, i(x).height = Pe), T.setScreenSize(q.width, q.height, he, false), T.zoomTo(m * he / (T.atlasTileWidth * 4)), Br(T, false);
    }
    function U() {
      const q = oe.simulator;
      if (!T || !q || !i(f) || !i(l) || !q.syncMapViews()) return;
      T.mapData = q.mapData, T.mopData = q.mopData;
      const he = F();
      R(S, he !== null);
      const Ee = q.micropolisengine;
      C = he ? {
        x: he[0],
        y: he[1]
      } : i(k) && Ee ? {
        x: Ee.WORLD_W / 2,
        y: Ee.WORLD_H / 2
      } : {
        x: i(l).x + 0.5,
        y: i(l).y + 0.5
      }, T.panTo(C.x, C.y), T.render();
      const Pe = i(x).getBoundingClientRect(), ue = m / t, $e = C.x * t, Ge = C.y * t;
      R(O, {
        zoom: ue,
        tileWidth: 1,
        tileHeight: 1,
        worldPixelToScreen: ([Ye, ne]) => [
          (Ye - $e) * ue + Pe.width / 2,
          (ne - Ge) * ue + Pe.height / 2
        ]
      }, true);
    }
    let D = Zn.list.length;
    mt(() => {
      const q = Zn.list;
      q.length > D && q.slice(D).some(g_) ? Zn.newest() : q.length > D && Zn.following && Zn.hold(D - 1), D = q.length;
    }), mt(() => {
      const q = oe.quake;
      if (!(!q.strength || !i(y))) return kc(i(y), q.strength, q.at);
    }), Lr(() => {
      let q = 0, he = 0, Ee = false;
      const Pe = new ResizeObserver(() => {
        L(), U();
      });
      i(y) && Pe.observe(i(y));
      let ue = false;
      async function $e() {
        const Ye = oe.simulator, ne = Ye == null ? void 0 : Ye.micropolisengine;
        if (!i(x) || !Ye || !ne || !Ye.syncMapViews()) return;
        ue = true;
        const $ = Gd(i(x), {
          prefer: [
            "canvas"
          ]
        });
        $ && (await $.renderer.initialize(i(x), $.context, Ye.mapData, Ye.mopData, ne.WORLD_W, ne.WORLD_H, t, t, [
          {
            url: kh,
            tileCount: 960,
            tilesPerSet: 960,
            rowsPerSet: 32
          }
        ]), !Ee && (T = $.renderer, L()));
      }
      const Ge = (Ye) => {
        !T && !ue && $e(), T && Ye - he > 50 && (he = Ye, U()), q = requestAnimationFrame(Ge);
      };
      return q = requestAnimationFrame(Ge), () => {
        Ee = true, cancelAnimationFrame(q), Pe.disconnect();
      };
    });
    function V() {
      oe.panMapTo(C.x, C.y, true);
    }
    function le(q) {
      q.preventDefault(), R(k, false), m = Math.max(2, Math.min(64, m * (q.deltaY > 0 ? 0.9 : 1.1))), L(), U();
    }
    var de = vk(), ee = A(de);
    {
      var me = (q) => {
        var he = fk(), Ee = wt(he), Pe = A(Ee), ue = E(Pe, 2), $e = A(ue);
        _(ue);
        var Ge = E(ue, 2), Ye = E(Ge, 2), ne = A(Ye, true);
        _(Ye), _(Ee);
        var $ = E(Ee, 2), ie = A($, true);
        _($), fe((Y, Ne) => {
          Pe.disabled = i(h) <= 0, X($e, `${i(h) + 1} of ${i(u) ?? ""}`), Ge.disabled = i(h) >= i(u) - 1, X(ne, Y), X(ie, Ne);
        }, [
          () => Ac(i(l).month, i(l).year),
          () => Bs(i(l).index)
        ]), re("click", Pe, () => Zn.previous()), re("click", Ge, () => Zn.next()), H(q, he);
      }, ae = (q) => {
        var he = pk();
        H(q, he);
      };
      Ie(ee, (q) => {
        i(l) ? q(me) : q(ae, -1);
      });
    }
    var se = E(ee, 2);
    let Se;
    var Q = A(se);
    hn(Q, (q) => R(x, q), () => i(x));
    var pe = E(Q, 2);
    {
      var xe = (q) => {
        var he = mk();
        Ze(he, 21, () => i(M), (Ee) => Ee.id, (Ee, Pe) => {
          If(Ee, {
            get instance() {
              return i(Pe);
            },
            get viewport() {
              return i(O);
            }
          });
        }), _(he), H(q, he);
      };
      Ie(pe, (q) => {
        i(O) && q(xe);
      });
    }
    var Ce = E(pe, 2);
    {
      var _e2 = (q) => {
        var he = gk(), Ee = A(he, true);
        _(he), fe((Pe) => X(Ee, Pe), [
          () => i(S) ? `Following ${i(v)}` : `${i(v)[0].toUpperCase()}${i(v).slice(1)} is gone`
        ]), H(q, he);
      };
      Ie(Ce, (q) => {
        i(v) && q(_e2);
      });
    }
    _(se), hn(se, (q) => R(y, q), () => i(y)), _(de), fe(() => Se = Qe(se, 1, "view svelte-1qhr7s7", null, Se, {
      hidden: !i(f)
    })), re("pointerdown", Q, V), En("wheel", Q, le), H(n, de), At();
  }
  un([
    "click",
    "pointerdown"
  ]);
  var bk = Z("<option> </option>"), wk = Z('<select class="voice svelte-gb7ov"><option> </option><!></select>');
  function _k(n, e) {
    Et(e, true);
    let t = Lt(e, "sample", 3, ""), r = Lt(e, "yours", 3, false);
    Lr(Gr);
    function s(h) {
      r() ? tv(h) : Qg(h), speechSynthesis.cancel();
      const f = t() || (r() ? "This is how you will sound." : "This is how the Machine Room will sound.");
      speechSynthesis.speak(r() ? rv(f) : Ti(f));
    }
    var o = Hn(), l = wt(o);
    {
      var u = (h) => {
        var f = wk(), g = A(f), v = A(g);
        _(g), g.value = g.__value = "";
        var y = E(g);
        Ze(y, 17, () => Ht.voices, (T) => T.voiceURI, (T, m) => {
          var k = bk(), C = A(k);
          _(k);
          var S = {};
          fe(() => {
            X(C, `${i(m).name ?? ""}${i(m).localService ? "" : " (online)"}`), S !== (S = i(m).name) && (k.value = (k.__value = i(m).name) ?? "");
          }), H(T, k);
        }), _(f);
        var x;
        cs(f), fe((T) => {
          ce(f, "aria-label", r() ? "Your voice" : "Voice"), ce(f, "title", r() ? "The voice that says what you type, when the machine reads aloud" : "The voice the Machine Room speaks with, on every page"), X(v, `Default (${T ?? ""})`), x !== (x = r() ? Ht.you : Ht.name) && (f.value = (f.__value = r() ? Ht.you : Ht.name) ?? "", jr(f, r() ? Ht.you : Ht.name));
        }, [
          () => r() ? ev() : Zg()
        ]), re("change", f, (T) => s(T.currentTarget.value)), H(h, f);
      };
      Ie(l, (h) => {
        Ht.voices.length && h(u);
      });
    }
    H(n, o), At();
  }
  un([
    "change"
  ]);
  var kk = Z('<label class="svelte-1vahjyp"> <input type="range" class="svelte-1vahjyp"/> <output class="svelte-1vahjyp"> </output></label>'), Sk = Z('<span class="tone svelte-1vahjyp" role="group" aria-label="Volume, speed and pitch"></span>');
  function xk(n, e) {
    Et(e, false), Lr(Gr);
    const t = Object.keys(us);
    function r() {
      const o = speechSynthesis.speaking || speechSynthesis.pending;
      o && speechSynthesis.cancel();
      const l = () => speechSynthesis.speak(Ti("This is how the Machine Room will sound."));
      o ? setTimeout(l, 30) : l();
    }
    ic();
    var s = Sk();
    Ze(s, 5, () => t, (o) => o, (o, l) => {
      const u = xm(() => us[i(l)]);
      var h = kk(), f = A(h), g = E(f);
      It(g);
      var v = E(g, 2), y = A(v, true);
      _(v), _(h), fe((x) => {
        ce(h, "title", `${i(u).label ?? ""} of every voice, ${i(u).min ?? ""} to ${i(u).max ?? ""}; ${i(u).normal ?? ""} is normal. Double-click to set it back.`), X(f, `${i(u).label ?? ""} `), ce(g, "min", i(u).min), ce(g, "max", i(u).max), ce(g, "step", i(u).step), Rn(g, Ht[i(l)]), X(y, x);
      }, [
        () => Ht[i(l)].toFixed(2)
      ]), re("input", g, (x) => Ru(i(l), Number(x.currentTarget.value))), re("change", g, r), re("dblclick", g, () => {
        Ru(i(l), i(u).normal), r();
      }), H(o, h);
    }), _(s), H(n, s), At();
  }
  un([
    "input",
    "change",
    "dblclick"
  ]);
  var Tk = Z('<span class="status svelte-2nsgm5"> </span>'), Ek = Z(`<div class="sound-settings" data-part="sound-settings" data-panel-body="sound" role="group" aria-label="Sound and speech"><section class="group"><h3 class="group-title">Effects</h3> <div class="indent stack svelte-2nsgm5"><label class="check svelte-2nsgm5"><input type="checkbox"/> Play sound effects</label> <label title="Polite Canadian sorrow: off, a refusal is a quiet boop instead"><input type="checkbox"/> Say "Sorry" when a tool can't</label> <label><span>Volume:</span> <input type="range" min="0" max="1" step="0.05" class="svelte-2nsgm5"/></label></div></section> <section class="group"><h3 class="group-title">Speech</h3> <div class="indent stack svelte-2nsgm5"><label class="check svelte-2nsgm5"><input type="checkbox"/> Speak names of tools and pie items</label> <label><span>Disabled items:</span> <input type="range" min="0" max="1" step="0.05" title="How loud the names of items you cannot choose are" class="svelte-2nsgm5"/></label> <fieldset class="source svelte-2nsgm5"><legend class="svelte-2nsgm5">Spoken with:</legend> <label class="check indent svelte-2nsgm5"><input type="radio" name="speech-source" value="custom"/> Recordings, else the synthesizer</label> <label class="check indent svelte-2nsgm5"><input type="radio" name="speech-source" value="synth"/> The synthesizer only</label></fieldset> <div class="try indent svelte-2nsgm5"><button type="button">Try it</button> <!></div></div></section> <section class="group"><h3 class="group-title">Voice</h3> <div class="indent stack voice svelte-2nsgm5"><!> <!></div></section></div>`);
  function Ak(n, e) {
    Et(e, false), ic();
    var t = Ek(), r = A(t), s = E(A(r), 2), o = A(s), l = A(o);
    It(l), cn(), _(o);
    var u = E(o, 2);
    let h;
    var f = A(u);
    It(f), cn(), _(u);
    var g = E(u, 2);
    let v;
    var y = E(A(g), 2);
    It(y), _(g), _(s), _(r);
    var x = E(r, 2), T = E(A(x), 2), m = A(T), k = A(m);
    It(k), cn(), _(m);
    var C = E(m, 2);
    let S;
    var O = E(A(C), 2);
    It(O), _(C);
    var M = E(C, 2), F = E(A(M), 2), L = A(F);
    It(L), cn(), _(F);
    var U = E(F, 2), D = A(U);
    It(D), cn(), _(U), _(M);
    var V = E(M, 2), le = A(V), de = E(le, 2);
    {
      var ee = (Q) => {
        var pe = Tk(), xe = A(pe, true);
        _(pe), fe(() => X(xe, yr.last)), H(Q, pe);
      };
      Ie(de, (Q) => {
        yr.last && Q(ee);
      });
    }
    _(V), _(T), _(x);
    var me = E(x, 2), ae = E(A(me), 2), se = A(ae);
    _k(se, {
      sample: "Residential"
    });
    var Se = E(se, 2);
    xk(Se, {}), _(ae), _(me), _(t), fe(() => {
      Ln(l, en.effects), h = Qe(u, 1, "check svelte-2nsgm5", null, h, {
        off: !en.effects
      }), Ln(f, en.sorry), f.disabled = !en.effects, v = Qe(g, 1, "slider svelte-2nsgm5", null, v, {
        off: !en.effects
      }), Rn(y, en.volume), y.disabled = !en.effects, Ln(k, en.speech), S = Qe(C, 1, "slider svelte-2nsgm5", null, S, {
        off: !en.speech
      }), Rn(O, en.disabledVolume), O.disabled = !en.speech, M.disabled = !en.speech, Ln(L, en.speechSource === "custom"), Ln(D, en.speechSource === "synth"), le.disabled = !en.speech;
    }), re("change", l, (Q) => Jr({
      effects: Q.currentTarget.checked
    })), re("change", f, (Q) => Jr({
      sorry: Q.currentTarget.checked
    })), re("input", y, (Q) => Jr({
      volume: Number(Q.currentTarget.value)
    })), re("change", k, (Q) => Jr({
      speech: Q.currentTarget.checked
    })), re("input", O, (Q) => Jr({
      disabledVolume: Number(Q.currentTarget.value)
    })), re("change", L, () => Jr({
      speechSource: "custom"
    })), re("change", D, () => Jr({
      speechSource: "synth"
    })), re("click", le, function(...Q) {
      gv == null ? void 0 : gv.apply(this, Q);
    }), H(n, t), At();
  }
  un([
    "change",
    "input",
    "click"
  ]);
  function co(n, e) {
    let t = 0, r = n.length - 1, s = -1;
    for (; t <= r; ) {
      const o = t + r >> 1;
      n[o] <= e ? (s = o, t = o + 1) : r = o - 1;
    }
    return s;
  }
  function Mk(n, e) {
    var _a2, _b2;
    const t = co(n.beats, e), r = n.beats[t] ?? 0, s = n.beats[t + 1] ?? r + 60 / (n.tempo.bpm || 120), o = Math.max(1e-3, s - r), l = n.beats.slice(Math.max(0, t - 4), Math.max(0, t - 4) + 9), u = l.slice(1).map((k, C) => k - l[C]).sort((k, C) => k - C), h = u.length ? 60 / u[u.length >> 1] : n.tempo.bpm, f = co(n.downbeats, r + 1e-3), g = f >= 0 && Math.abs(n.downbeats[f] - r) < 1e-3, v = n.downbeats[f] ?? 0, y = f >= 0 ? Math.max(0, t - co(n.beats, v + 1e-3)) % 4 : t % 4, x = Math.min(n.curves.energy.length - 1, Math.max(0, Math.floor(e * n.curves.hz))), T = Math.min(n.curves.onset_density.length - 1, Math.max(0, Math.floor(e * n.curves.onset_density_hz))), m = co(n.sections, e);
    return {
      t: e,
      beat: Math.max(0, t),
      beatPhase: t < 0 ? 0 : Math.min(1, (e - r) / o),
      bpm: h,
      downbeat: g,
      barBeat: y,
      energy: n.curves.energy[x] ?? 0,
      brightness: n.curves.brightness[x] ?? 0,
      density: n.curves.onset_density[T] ?? 0,
      danceability: ((_b2 = n.curves.danceability) == null ? void 0 : _b2[Math.min((((_a2 = n.curves.danceability) == null ? void 0 : _a2.length) ?? 1) - 1, Math.max(0, Math.floor((e - 4) * (n.curves.danceability_hz ?? 0.5))))]) ?? n.danceability,
      loudnessDb: n.curves.loudness_db[x] ?? -60,
      section: m + 1,
      sectionTime: e - (n.sections[m] ?? 0),
      analysis: n
    };
  }
  function Of(n, e) {
    var _a2, _b2;
    const t = n.trim();
    let r;
    try {
      r = new URL(t);
    } catch {
      return {
        kind: "page",
        url: t,
        title: e || t
      };
    }
    const s = r.hostname.replace(/^www\.|^m\./, ""), o = e || "";
    if (s === "youtube.com" || s === "youtu.be" || s === "music.youtube.com" || s === "youtube-nocookie.com") {
      const l = r.searchParams.get("list"), u = s === "youtu.be" ? r.pathname.slice(1) : r.searchParams.get("v") ?? ((_a2 = r.pathname.match(/\/(?:embed|shorts|live)\/([\w-]{6,})/)) == null ? void 0 : _a2[1]) ?? null, h = Number(((_b2 = r.searchParams.get("t")) == null ? void 0 : _b2.replace(/s$/, "")) ?? r.searchParams.get("start") ?? 0) || void 0;
      if (l && !u) return {
        kind: "youtube-list",
        listId: l,
        title: o || "YouTube playlist"
      };
      if (u) return {
        kind: "youtube",
        videoId: u,
        title: o || "YouTube video",
        start: h
      };
      if (l) return {
        kind: "youtube-list",
        listId: l,
        title: o || "YouTube playlist"
      };
    }
    if (s.endsWith("bandcamp.com")) {
      const l = r.pathname.startsWith("/EmbeddedPlayer") ? t : "";
      return {
        kind: "bandcamp",
        embed: l,
        page: l ? "" : t,
        title: o || "Bandcamp"
      };
    }
    return /\.(mp3|m4a|aac|ogg|oga|opus|wav|flac)$/i.test(r.pathname) ? {
      kind: "audio",
      url: t,
      title: o || decodeURIComponent(r.pathname.split("/").pop() ?? t)
    } : {
      kind: "page",
      url: t,
      title: o || s
    };
  }
  class Hc {
    constructor() {
      this.fns = /* @__PURE__ */ new Set();
    }
    on(e) {
      return this.fns.add(e), () => this.fns.delete(e);
    }
    emit(e) {
      for (const t of this.fns) t(e);
    }
  }
  class Pk extends Hc {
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
    async load(e, t = 0) {
      const r = e.kind === "track" ? e.track.audio : e.kind === "audio" ? e.url : "";
      if (!r) throw new Error(`An audio source cannot play ${e.kind}`);
      if (this.el.src !== r && (this.el.src = r), t > 0) {
        const s = () => {
          try {
            this.el.currentTime = t;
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
  let si = null;
  function Ck() {
    var _a2;
    return ((_a2 = window.YT) == null ? void 0 : _a2.Player) ? Promise.resolve() : si || (si = new Promise((n, e) => {
      const t = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        t == null ? void 0 : t(), n();
      };
      const r = document.createElement("script");
      r.src = "https://www.youtube.com/iframe_api", r.onerror = () => {
        si = null, e(new Error("YouTube did not load: offline, or blocked"));
      }, document.head.appendChild(r);
    }), si);
  }
  class Rk extends Hc {
    constructor(e) {
      super(), this.host = e, this.kind = "youtube", this.controllable = true, this.player = null, this.ready = null, this.volume = 100, this.inList = false, this.title = "";
    }
    make() {
      return this.ready ? this.ready : (this.ready = Ck().then(() => new Promise((e) => {
        const t = document.createElement("div");
        this.host.replaceChildren(t), this.player = new window.YT.Player(t, {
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
    async load(e, t = 0) {
      if (await this.make(), e.kind === "youtube") this.inList = false, this.player.loadVideoById({
        videoId: e.videoId,
        startSeconds: t || e.start || 0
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
  class Lk extends Hc {
    constructor(e) {
      super(), this.host = e, this.kind = "bandcamp", this.controllable = false;
    }
    async load(e) {
      if (e.kind !== "bandcamp") throw new Error(`Bandcamp cannot play ${e.kind}`);
      if (!e.embed) {
        this.host.replaceChildren(), window.open(e.page, "_blank", "noopener");
        return;
      }
      const t = document.createElement("iframe");
      t.src = e.embed, t.style.cssText = "border:0;width:100%;height:120px", t.allow = "autoplay", this.host.replaceChildren(t);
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
  const wd = {
    on: true,
    length: 0,
    stay: 0.6,
    jumpiness: 0.5,
    novelty: 0.5,
    guide: 0.6,
    noise: 0.3,
    dither: 3,
    minBeats: 8,
    target: {
      energy: null,
      brightness: null,
      danceability: null
    }
  }, Ik = 2.5, Ok = 100, il = 8e-3, _d = 16;
  let ol = null;
  function Fk() {
    return ol || (ol = new AudioContext()), ol;
  }
  class kd {
    constructor(e) {
      this.analysisFor = e, this.kind = "track", this.controllable = true, this.settings = {
        ...wd,
        target: {
          ...wd.target
        }
      }, this.fns = /* @__PURE__ */ new Set(), this.ctx = null, this.out = null, this.buffer = null, this.url = "", this.analysis = null, this.graph = null, this.from = /* @__PURE__ */ new Map(), this.mood = {
        energy: [],
        brightness: [],
        danceability: []
      }, this.voice = null, this.voices = [], this.anchors = [], this.next = -1, this.nextAt = 0, this.since = 0, this.recent = [], this.jumpCount = 0, this.jumpLog = [], this.playedBefore = 0, this.startedAt = 0, this.playing = false, this.pausedAt = 0, this.timer = null, this.volume = 0.8, this.forced = null, this.loadId = 0;
    }
    on(e) {
      return this.fns.add(e), () => this.fns.delete(e);
    }
    emit(e) {
      for (const t of this.fns) t(e);
    }
    async load(e, t = 0) {
      if (e.kind !== "track") throw new Error(`The Infinite Jukebox plays our own pieces, not ${e.kind}`);
      const r = ++this.loadId;
      if (this.halt(), this.emit({
        type: "waiting"
      }), this.ctx = Fk(), this.out || (this.out = this.ctx.createGain(), this.out.connect(this.ctx.destination)), this.out.gain.value = this.volume, this.url !== e.track.audio || !this.buffer) {
        this.buffer = null;
        const o = await fetch(e.track.audio);
        if (!o.ok) throw new Error(`${o.status} ${o.statusText} for ${e.track.audio}`);
        const l = await o.arrayBuffer();
        if (r !== this.loadId) return;
        this.buffer = await this.ctx.decodeAudioData(l), this.url = e.track.audio;
      }
      const s = e.track.analysis ? await this.analysisFor(e.track.analysis) : null;
      r === this.loadId && (this.useAnalysis(s), this.playedBefore = 0, this.jumpCount = 0, this.jumpLog = [], this.recent = [], this.since = 0, this.pausedAt = Math.max(0, Math.min(t, this.buffer.duration - 0.05)));
    }
    useAnalysis(e) {
      var _a2, _b2;
      this.analysis = e, this.graph = (e == null ? void 0 : e.infinite) ?? null, this.from = /* @__PURE__ */ new Map();
      for (const [l, u, h] of ((_a2 = this.graph) == null ? void 0 : _a2.jumps) ?? []) {
        let f = this.from.get(l);
        f || this.from.set(l, f = []), f.push([
          u,
          h
        ]);
      }
      const t = ((_b2 = this.graph) == null ? void 0 : _b2.beats) ?? 0, r = [], s = [], o = [];
      if (e) {
        const l = e.curves;
        for (let u = 0; u < t; u++) {
          const h = e.beats[u], f = Math.min(l.energy.length - 1, Math.floor(h * l.hz));
          r.push(l.energy[f] ?? 0), s.push(l.brightness[f] ?? 0);
          const g = l.danceability, v = g ? Math.min(g.length - 1, Math.max(0, Math.floor((h - 4) * (l.danceability_hz ?? 0.5)))) : 0;
          o.push(Math.min(1, ((g == null ? void 0 : g[v]) ?? e.danceability) / 2.5));
        }
      }
      this.mood = {
        energy: r,
        brightness: s,
        danceability: o
      };
    }
    play() {
      !this.ctx || !this.buffer || this.playing || (this.ctx.resume().then(() => {
        if (this.ctx.state !== "running") {
          this.emit({
            type: "paused"
          });
          return;
        }
      }), this.startFrom(this.pausedAt), this.playing = true, this.timer = setInterval(() => this.schedule(), Ok), this.emit({
        type: "playing"
      }));
    }
    pause() {
      this.playing && (this.pausedAt = this.position(), this.playedBefore = this.played(), this.halt(), this.emit({
        type: "paused"
      }));
    }
    halt() {
      var _a2;
      this.playing = false, this.timer && clearInterval(this.timer), this.timer = null;
      const e = ((_a2 = this.ctx) == null ? void 0 : _a2.currentTime) ?? 0;
      for (const t of this.voices) this.stopVoice(t, e);
      this.voices = [], this.voice = null, this.anchors = [];
    }
    stopVoice(e, t) {
      if (e) try {
        if (e.start > t) {
          e.node.onended = null, e.node.stop(), e.node.disconnect(), this.voices = this.voices.filter((r) => r !== e);
          return;
        }
        e.gain.gain.cancelScheduledValues(t), e.gain.gain.setValueAtTime(e.gain.gain.value, t), e.gain.gain.linearRampToValueAtTime(0, t + il), e.node.stop(t + il + 0.01);
      } catch {
      }
    }
    startVoice(e, t) {
      const r = this.ctx, s = r.createBufferSource();
      s.buffer = this.buffer;
      const o = r.createGain();
      o.gain.setValueAtTime(0, e), o.gain.linearRampToValueAtTime(1, e + il), s.connect(o).connect(this.out), s.start(e, t);
      const l = {
        node: s,
        gain: o,
        start: e
      };
      return this.voices.push(l), s.onended = () => {
        var _a2;
        this.voices = this.voices.filter((u) => u !== l), ((_a2 = this.voice) == null ? void 0 : _a2.node) === s && this.playing && this.next < 0 && (this.playing = false, this.timer && clearInterval(this.timer), this.timer = null, this.pausedAt = 0, this.emit({
          type: "ended"
        }));
      }, l;
    }
    startFrom(e) {
      var _a2;
      const r = this.ctx.currentTime + 0.05;
      this.startedAt = r, this.voice = this.startVoice(r, e);
      const s = ((_a2 = this.analysis) == null ? void 0 : _a2.beats) ?? [], o = this.graph ? this.graph.beats : 0;
      let l = 0;
      for (; l < o && s[l] < e + 1e-3; ) l++;
      this.anchors = [
        {
          ctx: r,
          song: e,
          beat: l - 1
        }
      ], this.next = l < o ? l : -1, this.nextAt = l < o ? r + (s[l] - e) : 0, this.schedule();
    }
    schedule() {
      var _a2, _b2;
      if (!this.ctx || !this.playing) return;
      const e = ((_a2 = this.analysis) == null ? void 0 : _a2.beats) ?? [], t = ((_b2 = this.graph) == null ? void 0 : _b2.beats) ?? 0;
      let r = 0;
      for (; this.next >= 0 && this.nextAt < this.ctx.currentTime + Ik && r++ < 64; ) {
        const o = this.next, l = this.choose(o), u = this.nextAt;
        l !== o ? (this.stopVoice(this.voice, u), this.voice = this.startVoice(u, e[l]), this.jumpCount++, this.jumpLog.push({
          from: o,
          to: l,
          at: u,
          played: this.playedAt(u)
        }), this.jumpLog.length > 32 && this.jumpLog.shift(), this.since = 0) : this.since++, this.anchors.push({
          ctx: u,
          song: e[l],
          beat: l
        }), this.anchors.length > 64 && this.anchors.splice(0, this.anchors.length - 64), this.recent.push(l), this.recent.length > 96 && this.recent.shift();
        const h = l + 1 < t ? e[l + 1] : -1;
        if (h < 0) {
          this.next = -1;
          break;
        }
        this.nextAt = u + (h - e[l]), this.next = l + 1;
      }
      const s = this.ctx.currentTime;
      for (; this.anchors.length > 2 && this.anchors[1].ctx <= s - 1; ) this.anchors.shift();
    }
    choose(e) {
      if (this.forced !== null) {
        const T = this.forced;
        return this.forced = null, T;
      }
      const t = this.settings, r = this.from.get(e) ?? [], s = t.length > 0 && this.playedAt(this.nextAt) >= t.length;
      if (!t.on || s || !r.length || !this.graph) return e;
      const o = this.graph.last_jump_back, l = t.length === 0 && o !== null && e >= o;
      if (this.since < t.minBeats && !l) return e;
      const u = Math.min(2, this.since / 32), h = this.moodGap(e), f = [];
      if (!l) {
        let T = t.stay * (1 - 0.3 * u) + t.guide * (h - this.moodGap(e + 1, _d)) * 2;
        f.push([
          e,
          T
        ]);
      }
      for (const [T, m] of r) {
        if (l && T >= e) continue;
        const k = this.recentness(T);
        let C = t.jumpiness * (0.4 + 0.6 * m) * (0.5 + u);
        C += t.novelty * (0.5 - k), C += t.guide * (h - this.moodGap(T, _d)) * 2, f.push([
          T,
          C
        ]);
      }
      if (!f.length) return e;
      for (const T of f) T[1] = T[1] * (1 + t.noise * (Math.random() * 2 - 1)) + t.noise * 0.3 * Math.random();
      f.sort((T, m) => m[1] - T[1]);
      const g = f.slice(0, Math.max(1, Math.round(t.dither))), v = Math.min(...g.map((T) => T[1])), y = g.map((T) => T[1] - v + 0.05);
      let x = Math.random() * y.reduce((T, m) => T + m, 0);
      for (let T = 0; T < g.length; T++) if (x -= y[T], x <= 0) return g[T][0];
      return g[0][0];
    }
    moodGap(e, t = 1) {
      const r = this.settings.target, s = [
        "energy",
        "brightness",
        "danceability"
      ].filter((h) => r[h] !== null);
      if (!s.length) return 0;
      let o = 0, l = 0;
      const u = this.mood.energy.length;
      for (let h = e; h < Math.min(u, e + t); h++) for (const f of s) o += Math.abs((this.mood[f][h] ?? 0) - r[f]), l++;
      return l ? o / l : 1;
    }
    recentness(e) {
      for (let t = this.recent.length - 1; t >= 0; t--) if (Math.abs(this.recent[t] - e) < 4) return 1 - (this.recent.length - 1 - t) / this.recent.length;
      return 0;
    }
    position() {
      if (!this.playing || !this.ctx) return this.pausedAt;
      const e = this.ctx.currentTime;
      let t = this.anchors[0];
      for (const r of this.anchors) r.ctx <= e && (t = r);
      return t ? Math.max(0, t.song + (e - t.ctx)) : this.pausedAt;
    }
    played() {
      return this.playing && this.ctx ? this.playedAt(this.ctx.currentTime) : this.playedBefore;
    }
    playedAt(e) {
      return this.playedBefore + Math.max(0, e - this.startedAt);
    }
    duration() {
      var _a2;
      return ((_a2 = this.buffer) == null ? void 0 : _a2.duration) ?? 0;
    }
    setVolume(e) {
      this.volume = Math.max(0, Math.min(1, e)), this.out && this.ctx && this.out.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.05);
    }
    goTo(e) {
      var _a2, _b2;
      const t = ((_a2 = this.graph) == null ? void 0 : _a2.beats) ?? 0;
      if (e < 0 || e >= t || !this.ctx) return;
      if (!this.playing) {
        this.pausedAt = ((_b2 = this.analysis) == null ? void 0 : _b2.beats[e]) ?? 0;
        return;
      }
      const s = this.ctx.currentTime + 0.03, o = this.anchors.findIndex((f) => f.ctx > s);
      if (o <= 0) {
        this.forced = e;
        return;
      }
      const l = this.anchors[o - 1], u = this.anchors[o].ctx;
      for (const f of [
        ...this.voices
      ]) f.start > s && this.stopVoice(f, s);
      const h = this.jumpLog.filter((f) => f.at > s).length;
      this.jumpLog = this.jumpLog.filter((f) => f.at <= s), this.jumpCount -= h, this.voice = this.voices.filter((f) => f.start <= s).pop() ?? null, this.anchors = this.anchors.slice(0, o), this.next = l.beat + 1, this.nextAt = u, this.forced = e, this.schedule();
    }
    setSettings(e) {
      this.settings = {
        ...this.settings,
        ...e,
        target: {
          ...this.settings.target,
          ...e.target ?? {}
        }
      };
    }
    state() {
      var _a2, _b2, _c2;
      const e = this.position(), t = ((_a2 = this.analysis) == null ? void 0 : _a2.beats) ?? [];
      let r = 0;
      for (; r + 1 < t.length && t[r + 1] <= e; ) r++;
      const s = ((_b2 = this.ctx) == null ? void 0 : _b2.currentTime) ?? 0, o = this.playing ? this.jumpLog.filter((u) => u.at <= s) : this.jumpLog, l = this.jumpLog.length - o.length;
      return {
        beat: r,
        beats: ((_c2 = this.graph) == null ? void 0 : _c2.beats) ?? 0,
        jumps: this.jumpCount - l,
        played: this.played(),
        lastJump: o[o.length - 1] ?? null,
        ending: this.settings.length > 0 && this.played() >= this.settings.length,
        graph: this.graph,
        beatTimes: t
      };
    }
    destroy() {
      this.halt(), this.buffer = null, this.fns.clear();
    }
  }
  const Sd = 15, Nk = 0.15;
  function xd(n) {
    return n.kind === "track" ? `${n.track.title} \xB7 ${n.track.artist}` : n.title;
  }
  function Dk(n, e) {
    const t = [];
    for (const r of n) if ("album" in r) {
      const s = e.find((o) => o.id === r.album);
      if (s) for (const o of s.tracks) t.push({
        kind: "track",
        track: o,
        album: s
      });
    } else t.push(Of(r.url, r.title));
    return t;
  }
  class Bk {
    constructor(e = null) {
      this.host = e, this.items = [], this.index = -1, this.state = "stopped", this.automatic = true, this.shuffle = false, this.volume = 0.8, this.note = "", this.sources = {}, this.infiniteOn = false, this.source = null, this.offSource = null, this.failures = 0, this.retries = 0, this.lastPos = -1, this.stillFor = 0, this.watchdog = null, this.holds = /* @__PURE__ */ new Map(), this.holdId = 0, this.resumeAfterHold = false, this.listeners = /* @__PURE__ */ new Set(), this.history = [], this.analysis = null, this.analyses = /* @__PURE__ */ new Map(), this.wentOffline = () => {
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
      this.items = e.map((t) => ({
        item: t,
        on: true
      })), this.index = -1, this.changed();
    }
    add(e, t = false) {
      this.items.push({
        item: e,
        on: true
      }), t ? this.playAt(this.items.length - 1) : this.changed();
    }
    addUrl(e, t = true) {
      this.add(Of(e), t);
    }
    remove(e) {
      e === this.index && this.stop(), this.items.splice(e, 1), this.index > e && this.index--, this.changed();
    }
    setOn(e, t) {
      const r = this.items[e];
      r && (r.on = t), this.changed();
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
    setInfinite(e) {
      var _a2, _b2, _c2;
      if (e === this.infiniteOn) return;
      this.infiniteOn = e, this.note = e ? "Infinite: our pieces play on, jumping between beats that sound alike" : "Infinite off: each piece plays straight through";
      const t = (_a2 = this.items[this.index]) == null ? void 0 : _a2.item, r = this.state === "playing" || this.state === "loading" || this.state === "waiting";
      if ((t == null ? void 0 : t.kind) === "track") {
        const s = ((_b2 = this.source) == null ? void 0 : _b2.position()) ?? 0;
        (_c2 = this.source) == null ? void 0 : _c2.pause(), r ? this.playAt(this.index, false, s) : this.changed();
      } else this.changed();
    }
    infinite() {
      return this.sources.infinite ?? null;
    }
    infiniteSettings(e) {
      const t = this.infiniteSource();
      return e && (t.setSettings(e), this.changed()), t.settings;
    }
    infiniteSource() {
      let e = this.sources.infinite;
      return e || (e = new kd((t) => this.analysisAt(t)), this.sources.infinite = e), e;
    }
    analysisAt(e) {
      let t = this.analyses.get(e);
      return t || (t = fetch(e).then((r) => r.ok ? r.json() : null).catch(() => null), this.analyses.set(e, t)), t;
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
      const t = this.pick(-1);
      t >= 0 && await this.playAt(t, false);
    }
    pick(e) {
      const t = this.items.map((s, o) => s.on ? o : -1).filter((s) => s >= 0);
      if (!t.length) return -1;
      if (this.shuffle && e > 0) {
        const s = t.filter((l) => l !== this.index), o = s.length ? s : t;
        return o[Math.floor(Math.random() * o.length)];
      }
      const r = this.items.length;
      for (let s = 1; s <= r; s++) {
        const o = ((this.index + e * s) % r + r) % r;
        if (this.items[o].on) return o;
      }
      return -1;
    }
    async playAt(e, t = true, r = 0) {
      var _a2, _b2;
      const s = this.items[e];
      if (!s) return;
      t && this.index >= 0 && this.index !== e && this.history.push(this.index), this.history.length > 100 && this.history.shift(), this.index = e, this.retries = 0, this.stillFor = 0, this.lastPos = -1;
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
    fetchAnalysis(e, t) {
      return this.analysisAt(e).then((r) => (this.index === t && (this.analysis = r, this.changed()), r));
    }
    music() {
      var _a2;
      return !this.analysis || this.state !== "playing" ? null : Mk(this.analysis, ((_a2 = this.source) == null ? void 0 : _a2.position()) ?? 0);
    }
    sourceFor(e) {
      if (this.infiniteOn && e.kind === "track" && e.track.analysis) return this.infiniteSource();
      const t = e.kind === "track" || e.kind === "audio" ? "audio" : e.kind === "bandcamp" ? "bandcamp" : "youtube";
      let r = this.sources[t];
      if (!r) {
        const s = this.host ?? document.createElement("div");
        r = t === "audio" ? new Pk() : t === "bandcamp" ? new Lk(s) : new Rk(s), this.sources[t] = r;
      }
      return r;
    }
    heard(e) {
      var _a2;
      switch (e.type) {
        case "playing": {
          this.failures = 0, this.retries = 0, /^(Offline|Back online)|trying again/.test(this.note) && (this.note = "");
          const t = (_a2 = this.items[this.index]) == null ? void 0 : _a2.item, r = this.source;
          t && (t.kind === "youtube" || t.kind === "youtube-list") && r.title && /^YouTube (video|playlist)$/.test(t.title) && (t.title = r.title), this.setState("playing");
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
    async recover(e, t) {
      var _a2;
      if (!navigator.onLine) {
        this.note = "Offline: the music carries on when the network is back", this.setState("offline");
        return;
      }
      const r = this.items[this.index] ? xd(this.items[this.index].item) : "the piece";
      if (!t && this.retries < 3) {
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
      Math.abs(e - this.lastPos) < 0.05 ? this.stillFor++ : this.stillFor = 0, this.lastPos = e, this.stillFor >= Sd && (this.stillFor = 0, this.recover(`stuck for ${Sd} s`, this.retries >= 2)), this.changed();
    }
    interrupt(e = "pause") {
      var _a2;
      const t = ++this.holdId, r = this.state === "playing" || this.state === "loading" || this.state === "waiting";
      return this.holds.size || (this.resumeAfterHold = r), this.holds.set(t, e), e === "pause" && ((_a2 = this.source) == null ? void 0 : _a2.pause()), this.applyVolume(), this.changed(), () => {
        var _a3;
        this.holds.delete(t) && (this.applyVolume(), !this.holds.size && this.resumeAfterHold && ((_a3 = this.source) == null ? void 0 : _a3.play()), this.changed());
      };
    }
    applyVolume() {
      var _a2;
      const e = [
        ...this.holds.values()
      ].includes("duck");
      (_a2 = this.source) == null ? void 0 : _a2.setVolume(e ? this.volume * Nk : this.volume);
    }
    setState(e) {
      this.state = e, this.changed();
    }
    get view() {
      var _a2, _b2, _c2, _d2, _e2;
      const e = [
        ...this.holds.values()
      ];
      return {
        state: this.state,
        automatic: this.automatic,
        shuffle: this.shuffle,
        index: this.index,
        items: this.items.map((t) => ({
          item: t.item,
          on: t.on,
          label: xd(t.item)
        })),
        current: ((_a2 = this.items[this.index]) == null ? void 0 : _a2.item) ?? null,
        position: ((_b2 = this.source) == null ? void 0 : _b2.position()) ?? 0,
        duration: ((_c2 = this.source) == null ? void 0 : _c2.duration()) || (((_d2 = this.items[this.index]) == null ? void 0 : _d2.item.kind) === "track" ? this.items[this.index].item.track.seconds ?? 0 : 0),
        volume: this.volume,
        note: this.note,
        interrupted: e.includes("pause") ? "pause" : e.length ? "duck" : null,
        manual: !!this.source && !this.source.controllable,
        infinite: this.infiniteOn,
        played: this.source instanceof kd ? this.source.played() : ((_e2 = this.source) == null ? void 0 : _e2.position()) ?? 0
      };
    }
    subscribe(e) {
      return this.listeners.add(e), e(this.view), () => this.listeners.delete(e);
    }
    changed() {
      const e = this.view;
      for (const t of this.listeners) t(e);
    }
    destroy() {
      this.watchdog && clearInterval(this.watchdog), window.removeEventListener("offline", this.wentOffline), window.removeEventListener("online", this.cameOnline);
      for (const e of Object.values(this.sources)) e == null ? void 0 : e.destroy();
      this.listeners.clear();
    }
  }
  let uo = null;
  function $k(n) {
    return uo || (uo = new Bk(), uo.setItems(n())), uo;
  }
  const Uk = [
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
  ], Wk = [
    {
      album: "jerry-martin/be-tonal"
    }
  ];
  var zk = Z(`<canvas class="infinite-map svelte-eean8a" title="The Infinite Jukebox's map: the piece's beats round the circle, colored by their sound, and the jumps between beats that sound alike. Click a beat to go there."></canvas>`);
  function Hk(n, e) {
    Et(e, true);
    let t = Lt(e, "size", 3, 260), r = K(null), s = null, o = "", l = 0;
    const u = (k, C) => {
      const S = C / 2, O = C / 2 - 2, M = O - Math.max(8, C * 0.06);
      return {
        c: S,
        rOut: O,
        rIn: M,
        ang: (L) => -Math.PI / 2 + 2 * Math.PI * (L + 0.5) / k
      };
    };
    function h(k, C) {
      const S = parseInt(k.slice(1), 16);
      return `rgba(${S >> 16 & 255},${S >> 8 & 255},${S & 255},${C})`;
    }
    function f(k, C, S, O) {
      const M = C.rIn - 1, F = C.ang(S), L = C.ang(O), U = C.c + M * Math.cos(F), D = C.c + M * Math.sin(F), V = C.c + M * Math.cos(L), le = C.c + M * Math.sin(L);
      let de = Math.abs(F - L);
      de > Math.PI && (de = 2 * Math.PI - de);
      const ee = 0.15 + 0.5 * (1 - de / Math.PI), me = C.c + ((U + V) / 2 - C.c) * ee, ae = C.c + ((D + le) / 2 - C.c) * ee;
      k.beginPath(), k.moveTo(U, D), k.quadraticCurveTo(me, ae, V, le), k.stroke();
    }
    function g(k, C, S) {
      var _a2, _b2, _c2;
      const O = k.graph;
      s = document.createElement("canvas"), s.width = s.height = C * S;
      const M = s.getContext("2d");
      M.scale(S, S);
      const F = O.beats, L = u(F, C);
      M.lineWidth = 1;
      const U = /* @__PURE__ */ new Map();
      for (const le of O.jumps) {
        const de = U.get(le[0]);
        (!de || le[2] > de[2]) && U.set(le[0], le);
      }
      const D = /* @__PURE__ */ new Set();
      for (const [le, de, ee] of U.values()) {
        const me = le < de ? `${le}:${de}` : `${de}:${le}`;
        if (D.has(me)) continue;
        D.add(me);
        const ae = M.createLinearGradient(L.c + L.rIn * Math.cos(L.ang(le)), L.c + L.rIn * Math.sin(L.ang(le)), L.c + L.rIn * Math.cos(L.ang(de)), L.c + L.rIn * Math.sin(L.ang(de)));
        ae.addColorStop(0, h(((_a2 = O.colors) == null ? void 0 : _a2[le]) ?? "#888888", 0.25 + 0.45 * ee)), ae.addColorStop(1, h(((_b2 = O.colors) == null ? void 0 : _b2[de]) ?? "#888888", 0.25 + 0.45 * ee)), M.strokeStyle = ae, f(M, L, le, de);
      }
      const V = 2 * Math.PI / F;
      for (let le = 0; le < F; le++) {
        const de = L.ang(le);
        M.beginPath(), M.arc(L.c, L.c, L.rOut, de - V / 2, de + V / 2 + 2e-3), M.arc(L.c, L.c, L.rIn, de + V / 2 + 2e-3, de - V / 2, true), M.closePath(), M.fillStyle = ((_c2 = O.colors) == null ? void 0 : _c2[le]) ?? "#888", M.fill();
      }
    }
    let v = "";
    function y() {
      l = requestAnimationFrame(y);
      try {
        x();
      } catch (k) {
        const C = k.message;
        C !== v && (v = C, console.error("Infinite Jukebox map:", k));
      }
    }
    function x() {
      var _a2, _b2;
      if (!i(r)) return;
      const k = i(r).getContext("2d");
      if (!k) return;
      const C = window.devicePixelRatio || 1, S = t();
      i(r).width !== S * C && (i(r).width = i(r).height = S * C, o = ""), k.setTransform(1, 0, 0, 1, 0, 0), k.clearRect(0, 0, i(r).width, i(r).height);
      const O = (_a2 = e.source) == null ? void 0 : _a2.state();
      if (!(O == null ? void 0 : O.graph)) {
        k.scale(C, C), k.fillStyle = "rgba(255,255,255,0.5)", k.font = "12px system-ui, sans-serif", k.textAlign = "center", k.fillText(e.source ? "No map for this piece" : "Play one of our pieces", S / 2, S / 2);
        return;
      }
      const M = `${O.beatTimes.length}:${O.graph.jumps.length}:${(_b2 = O.graph.colors) == null ? void 0 : _b2[0]}:${S}:${C}`;
      (M !== o || !s) && (g(O, S, C), o = M), k.drawImage(s, 0, 0), k.scale(C, C);
      const F = O.graph.beats, L = u(F, S);
      k.lineWidth = 1.6;
      for (const [D, V] of O.graph.jumps) D === O.beat + 1 && (k.strokeStyle = "rgba(255,255,255,0.55)", f(k, L, D, V));
      if (O.lastJump) {
        const D = O.played - O.lastJump.played, V = Math.max(0.25, 1 - D / 4);
        k.lineWidth = 4, k.strokeStyle = `rgba(60,255,40,${V})`, f(k, L, O.lastJump.from, O.lastJump.to);
      }
      if (O.beat >= 0 && O.beat < F) {
        const D = L.ang(O.beat), V = 2 * Math.PI / F;
        k.beginPath(), k.arc(L.c, L.c, L.rOut + 1, D - V, D + V), k.arc(L.c, L.c, L.rIn - 3, D + V, D - V, true), k.closePath(), k.fillStyle = "#ffffff", k.fill();
      }
      k.fillStyle = "rgba(255,255,255,0.75)", k.font = "11px system-ui, sans-serif", k.textAlign = "center";
      const U = (D) => `${Math.floor(D / 60)}:${String(Math.floor(D % 60)).padStart(2, "0")}`;
      k.fillText(`${O.jumps} jump${O.jumps === 1 ? "" : "s"} \xB7 ${U(O.played)} played`, S / 2, S / 2 - 2), k.fillStyle = "rgba(255,255,255,0.5)", k.fillText(O.ending ? "heading for the ending" : `beat ${O.beat + 1} of ${F}`, S / 2, S / 2 + 13);
    }
    mt(() => (l = requestAnimationFrame(y), () => cancelAnimationFrame(l)));
    function T(k) {
      var _a2, _b2;
      const C = (_a2 = e.source) == null ? void 0 : _a2.state();
      if (!(C == null ? void 0 : C.graph) || !i(r)) return;
      const S = i(r).getBoundingClientRect(), O = k.clientX - S.left - S.width / 2, M = k.clientY - S.top - S.height / 2, F = Math.hypot(O, M) / (S.width / t()), L = u(C.graph.beats, t());
      if (F < L.rIn - 12 || F > L.rOut + 6) return;
      let U = Math.atan2(M, O) + Math.PI / 2;
      U < 0 && (U += 2 * Math.PI), (_b2 = e.source) == null ? void 0 : _b2.goTo(Math.floor(U / (2 * Math.PI) * C.graph.beats));
    }
    var m = zk();
    hn(m, (k) => R(r, k), () => i(r)), fe(() => Ut(m, `width: ${t() ?? ""}px; height: ${t() ?? ""}px`)), re("click", m, T), H(n, m), At();
  }
  un([
    "click"
  ]);
  var jk = Z('<img class="cover svelte-197vs7s"/>'), Vk = Z('<div class="by svelte-197vs7s"> <i> </i> </div>'), qk = Z('<p class="note svelte-197vs7s"> </p>'), Yk = Z("<option> </option>"), Gk = Z("<option> </option>"), Xk = Z("<option> </option>"), Kk = Z('<label class="inf-slider svelte-197vs7s"><span class="svelte-197vs7s"> </span> <input type="range" min="0" max="1" step="0.01"/></label>'), Jk = Z('<label class="inf-slider svelte-197vs7s"><span class="svelte-197vs7s"><input type="checkbox"/> </span> <input type="range" min="0" max="1" step="0.01"/></label>'), Qk = Z(`<div class="inf-row svelte-197vs7s"><label title="How long to play before heading for the piece's own ending" class="svelte-197vs7s">Length <select></select></label> <label title="Pick at random among the best this many choices, weighted by score (1: always the best)" class="svelte-197vs7s">Best of <select></select></label> <label title="Beats to play after a jump before the next" class="svelte-197vs7s">Gap <select></select></label></div> <details class="inf-more svelte-197vs7s"><summary class="svelte-197vs7s">How it chooses</summary> <p class="inf-gloss svelte-197vs7s">At every beat each choice, carrying on or one of the jumps from here, gets a score from these rules, each as strong as its slider. Noise is added, and one of the best is picked.</p> <!> <p class="inf-gloss svelte-197vs7s">The mood to head for (Essentia's measures of the piece, low to high):</p> <!></details>`, 1), Zk = Z('<div class="infinite svelte-197vs7s"><!> <!></div>'), e2 = Z("<span><b> </b> </span>"), t2 = Z('<p class="tnote svelte-197vs7s"> </p>'), n2 = Z('<a target="_blank" rel="noopener" class="svelte-197vs7s"> </a>'), r2 = Z('<div class="credits"><div class="musicians svelte-197vs7s"></div> <!> <div class="links svelte-197vs7s"></div> <details class="svelte-197vs7s"><summary> </summary> <p class="svelte-197vs7s"> </p> <p class="perm svelte-197vs7s"> </p></details></div>'), s2 = Z('<button type="button" class="x svelte-197vs7s" title="Take it off the list">\xD7</button>'), i2 = Z('<li><input type="checkbox" class="svelte-197vs7s"/> <button type="button" class="pick svelte-197vs7s"> </button> <!></li>'), o2 = Z(`<div class="now svelte-197vs7s"><!> <div class="what svelte-197vs7s"><div class="title svelte-197vs7s"> </div> <!> <div class="state svelte-197vs7s"><span class="clock svelte-197vs7s"> </span> </div></div></div> <div class="controls svelte-197vs7s"><button type="button" title="Back: the start of this piece, or the one before" class="svelte-197vs7s">\u23EE</button> <button type="button" class="big svelte-197vs7s"> </button> <button type="button" title="Next piece" class="svelte-197vs7s">\u23ED</button> <button type="button"> </button> <button type="button">\u221E</button> <button type="button">\u{1F500}</button> <input type="range" min="0" max="1" step="0.01" aria-label="Volume" title="Volume" class="svelte-197vs7s"/></div> <!> <!> <!> <ol class="list svelte-197vs7s"></ol> <form class="add svelte-197vs7s"><input type="url" placeholder="A YouTube video or playlist, a Bandcamp embed, an MP3\u2026" aria-label="Add music by its address" class="svelte-197vs7s"/> <button type="submit">Add</button></form> <p class="tribute svelte-197vs7s">The Infinite Jukebox is named for Paul Lamere's <a href="https://musicmachinery.com/2012/11/12/the-infinite-jukebox/" target="_blank" rel="noopener" class="svelte-197vs7s">Infinite Jukebox</a> (2012), built on The Echo Nest's analysis of music by Tristan Jehan, Brian Whitman and their colleagues.</p>`, 1), a2 = Z("<div><div></div> <!></div>");
  function l2(n, e) {
    Et(e, true);
    let t = Lt(e, "jukebox", 3, null), r = Lt(e, "compact", 3, false), s = K(void 0), o = K(null), l = K(""), u = null;
    Lr(() => {
      u = t() ?? $k(() => Dk(Wk, Uk)), u.setHost(i(s) ?? null);
      const D = u.subscribe((V) => R(o, V, true));
      return () => {
        D(), u == null ? void 0 : u.setHost(null);
      };
    });
    const h = (D) => Number.isFinite(D) && D > 0 ? `${Math.floor(D / 60)}:${String(Math.floor(D % 60)).padStart(2, "0")}` : "0:00", f = (D) => D.state === "playing" || D.state === "loading" || D.state === "waiting";
    function g(D) {
      return (D == null ? void 0 : D.kind) === "track" ? D : null;
    }
    function v() {
      !i(l).trim() || !u || (u.addUrl(i(l).trim(), true), R(l, ""));
    }
    let y = K(null);
    function x(D) {
      u && R(y, structuredClone(u.infiniteSettings(D)), true);
    }
    function T(D, V) {
      x({
        target: {
          [D]: V ? 0.5 : null
        }
      });
    }
    const m = [
      {
        key: "jumpiness",
        label: "Jump",
        about: "How strongly it wants to jump: more the longer since the last jump, and more for a closer match"
      },
      {
        key: "stay",
        label: "Stay",
        about: "How strongly it wants to carry on as the piece goes"
      },
      {
        key: "novelty",
        label: "Novelty",
        about: "How strongly it prefers to land somewhere it has not played lately"
      },
      {
        key: "guide",
        label: "Mood",
        about: "How strongly it heads toward the mood set below, looking a few bars ahead on each path"
      },
      {
        key: "noise",
        label: "Noise",
        about: "Randomness added to every choice's score, so it never settles into a rut"
      }
    ], k = [
      [
        0,
        "Forever"
      ],
      [
        180,
        "3 min"
      ],
      [
        300,
        "5 min"
      ],
      [
        600,
        "10 min"
      ],
      [
        1200,
        "20 min"
      ],
      [
        1800,
        "30 min"
      ],
      [
        3600,
        "1 hour"
      ]
    ], C = {
      stopped: "Stopped",
      loading: "Loading\u2026",
      playing: "Playing",
      paused: "Paused",
      waiting: "Buffering\u2026",
      offline: "Offline",
      failed: "Nothing would play"
    };
    var S = a2();
    let O;
    var M = A(S);
    let F;
    hn(M, (D) => R(s, D), () => i(s));
    var L = E(M, 2);
    {
      var U = (D) => {
        const V = be(() => g(i(o).current)), le = be(() => {
          var _a2;
          return i(o).current ? i(V) ? i(V).track.title : (_a2 = i(o).items[i(o).index]) == null ? void 0 : _a2.label : "Nothing playing";
        });
        var de = o2(), ee = wt(de), me = A(ee);
        {
          var ae = (ye) => {
            var Te = jk();
            fe(() => {
              ce(Te, "src", i(V).album.cover), ce(Te, "alt", `${i(V).album.title ?? ""} cover`);
            }), H(ye, Te);
          };
          Ie(me, (ye) => {
            var _a2;
            ((_a2 = i(V)) == null ? void 0 : _a2.album.cover) && ye(ae);
          });
        }
        var se = E(me, 2), Se = A(se), Q = A(Se, true);
        _(Se);
        var pe = E(Se, 2);
        {
          var xe = (ye) => {
            var Te = Vk(), Be = A(Te), Ke = E(Be), ut = A(Ke, true);
            _(Ke);
            var Ae = E(Ke);
            _(Te), fe(() => {
              ce(Te, "title", `${i(V).track.artist ?? ""}, ${i(V).album.title ?? ""} (${i(V).album.year ?? ""}), track ${i(V).track.track ?? ""}`), X(Be, `${i(V).track.artist ?? ""} \xB7 `), X(ut, i(V).album.title), X(Ae, ` (${i(V).album.year ?? ""}) \xB7 track ${i(V).track.track ?? ""}`);
            }), H(ye, Te);
          };
          Ie(pe, (ye) => {
            i(V) && ye(xe);
          });
        }
        var Ce = E(pe, 2), _e2 = A(Ce), q = A(_e2);
        _(_e2);
        var he = E(_e2);
        _(Ce), _(se), _(ee);
        var Ee = E(ee, 2), Pe = A(Ee), ue = E(Pe, 2), $e = A(ue, true);
        _(ue);
        var Ge = E(ue, 2), Ye = E(Ge, 2);
        let ne;
        var $ = A(Ye, true);
        _(Ye);
        var ie = E(Ye, 2);
        let Y;
        var Ne = E(ie, 2);
        let De;
        var lt = E(Ne, 2);
        It(lt), _(Ee);
        var te = E(Ee, 2);
        {
          var we = (ye) => {
            var Te = qk(), Be = A(Te, true);
            _(Te), fe(() => X(Be, i(o).note)), H(ye, Te);
          };
          Ie(te, (ye) => {
            i(o).note && ye(we);
          });
        }
        var G = E(te, 2);
        {
          var Xe = (ye) => {
            const Te = be(() => i(y) ?? (u == null ? void 0 : u.infiniteSettings()) ?? null);
            var Be = Zk(), Ke = A(Be);
            {
              let Oe = be(() => (u == null ? void 0 : u.infinite()) ?? null), Je = be(() => r() ? 180 : 250);
              Hk(Ke, {
                get source() {
                  return i(Oe);
                },
                get size() {
                  return i(Je);
                }
              });
            }
            var ut = E(Ke, 2);
            {
              var Ae = (Oe) => {
                var Je = Qk(), Ot = wt(Je), ot = A(Ot), _t2 = E(A(ot));
                Ze(_t2, 21, () => k, ([gt, yt]) => gt, (gt, yt) => {
                  var ze = be(() => al(i(yt), 2));
                  let Re = () => i(ze)[0], ft = () => i(ze)[1];
                  var xt = Yk(), zt = A(xt, true);
                  _(xt);
                  var Bn = {};
                  fe(() => {
                    X(zt, ft()), Bn !== (Bn = Re()) && (xt.value = (xt.__value = Re()) ?? "");
                  }), H(gt, xt);
                }), _(_t2);
                var kt;
                cs(_t2), _(ot);
                var Wt = E(ot, 2), qe = E(A(Wt));
                Ze(qe, 20, () => [
                  1,
                  2,
                  3,
                  4,
                  5
                ], (gt) => gt, (gt, yt) => {
                  var ze = Gk(), Re = A(ze, true);
                  _(ze);
                  var ft = {};
                  fe(() => {
                    X(Re, yt), ft !== (ft = yt) && (ze.value = (ze.__value = yt) ?? "");
                  }), H(gt, ze);
                }), _(qe);
                var Ct;
                cs(qe), _(Wt);
                var Rt = E(Wt, 2), Mt = E(A(Rt));
                Ze(Mt, 20, () => [
                  4,
                  8,
                  16,
                  32,
                  64
                ], (gt) => gt, (gt, yt) => {
                  var ze = Xk(), Re = A(ze, true);
                  _(ze);
                  var ft = {};
                  fe(() => {
                    X(Re, yt), ft !== (ft = yt) && (ze.value = (ze.__value = yt) ?? "");
                  }), H(gt, ze);
                }), _(Mt);
                var it;
                cs(Mt), _(Rt), _(Ot);
                var Ft = E(Ot, 2), pn = E(A(Ft), 4);
                Ze(pn, 17, () => m, (gt) => gt.key, (gt, yt) => {
                  var ze = Kk(), Re = A(ze), ft = A(Re, true);
                  _(Re);
                  var xt = E(Re, 2);
                  It(xt), _(ze), fe(() => {
                    ce(ze, "title", i(yt).about), X(ft, i(yt).label), Rn(xt, i(Te)[i(yt).key]);
                  }), re("input", xt, (zt) => x({
                    [i(yt).key]: zt.currentTarget.valueAsNumber
                  })), H(gt, ze);
                });
                var dn = E(pn, 4);
                Ze(dn, 16, () => [
                  [
                    "energy",
                    "Energy"
                  ],
                  [
                    "brightness",
                    "Brightness"
                  ],
                  [
                    "danceability",
                    "Danceability"
                  ]
                ], ([gt, yt]) => gt, (gt, yt) => {
                  var ze = be(() => al(yt, 2));
                  let Re = () => i(ze)[0], ft = () => i(ze)[1];
                  const xt = be(Re);
                  var zt = Jk(), Bn = A(zt), jn = A(Bn);
                  It(jn);
                  var Ir = E(jn);
                  _(Bn);
                  var ir = E(Bn, 2);
                  It(ir), _(zt), fe((W) => {
                    ce(zt, "title", `Head for ${W ?? ""} this high; unchecked, any`), Ln(jn, i(Te).target[i(xt)] !== null), X(Ir, ` ${ft() ?? ""}`), ir.disabled = i(Te).target[i(xt)] === null, Rn(ir, i(Te).target[i(xt)] ?? 0.5);
                  }, [
                    () => ft().toLowerCase()
                  ]), re("change", jn, (W) => T(i(xt), W.currentTarget.checked)), re("input", ir, (W) => x({
                    target: {
                      [i(xt)]: W.currentTarget.valueAsNumber
                    }
                  })), H(gt, zt);
                }), _(Ft), fe(() => {
                  kt !== (kt = i(Te).length) && (_t2.value = (_t2.__value = i(Te).length) ?? "", jr(_t2, i(Te).length)), Ct !== (Ct = i(Te).dither) && (qe.value = (qe.__value = i(Te).dither) ?? "", jr(qe, i(Te).dither)), it !== (it = i(Te).minBeats) && (Mt.value = (Mt.__value = i(Te).minBeats) ?? "", jr(Mt, i(Te).minBeats));
                }), re("change", _t2, (gt) => x({
                  length: Number(gt.currentTarget.value)
                })), re("change", qe, (gt) => x({
                  dither: Number(gt.currentTarget.value)
                })), re("change", Mt, (gt) => x({
                  minBeats: Number(gt.currentTarget.value)
                })), H(Oe, Je);
              };
              Ie(ut, (Oe) => {
                i(Te) && Oe(Ae);
              });
            }
            _(Be), H(ye, Be);
          };
          Ie(G, (ye) => {
            var _a2;
            i(o).infinite && ((_a2 = i(o).current) == null ? void 0 : _a2.kind) === "track" && ye(Xe);
          });
        }
        var Ue = E(G, 2);
        {
          var je = (ye) => {
            var Te = r2(), Be = A(Te);
            Ze(Be, 21, () => i(V).track.musicians, (qe) => qe.name + qe.plays, (qe, Ct) => {
              var Rt = e2(), Mt = A(Rt), it = A(Mt, true);
              _(Mt);
              var Ft = E(Mt);
              _(Rt), fe(() => {
                X(it, i(Ct).name), X(Ft, ` ${i(Ct).plays ?? ""}`);
              }), H(qe, Rt);
            }), _(Be);
            var Ke = E(Be, 2);
            {
              var ut = (qe) => {
                var Ct = t2(), Rt = A(Ct, true);
                _(Ct), fe(() => X(Rt, i(V).track.note)), H(qe, Ct);
              };
              Ie(Ke, (qe) => {
                i(V).track.note && qe(ut);
              });
            }
            var Ae = E(Ke, 2);
            Ze(Ae, 21, () => i(V).track.links, (qe) => qe.url, (qe, Ct) => {
              var Rt = n2(), Mt = A(Rt, true);
              _(Rt), fe(() => {
                ce(Rt, "href", i(Ct).url), X(Mt, i(Ct).title);
              }), H(qe, Rt);
            }), _(Ae);
            var Oe = E(Ae, 2), Je = A(Oe), Ot = A(Je);
            _(Je);
            var ot = E(Je, 2), _t2 = A(ot, true);
            _(ot);
            var kt = E(ot, 2), Wt = A(kt, true);
            _(kt), _(Oe), _(Te), fe(() => {
              X(Ot, `About ${i(V).album.artist ?? ""} and ${i(V).album.title ?? ""}`), X(_t2, i(V).album.about), X(Wt, i(V).album.permission);
            }), H(ye, Te);
          };
          Ie(Ue, (ye) => {
            i(V) && !r() && ye(je);
          });
        }
        var et = E(Ue, 2);
        Ze(et, 21, () => i(o).items, di, (ye, Te, Be) => {
          var Ke = i2();
          let ut;
          var Ae = A(Ke);
          It(Ae);
          var Oe = E(Ae, 2), Je = A(Oe, true);
          _(Oe);
          var Ot = E(Oe, 2);
          {
            var ot = (_t2) => {
              var kt = s2();
              re("click", kt, () => u == null ? void 0 : u.remove(Be)), H(_t2, kt);
            };
            Ie(Ot, (_t2) => {
              i(Te).item.kind !== "track" && _t2(ot);
            });
          }
          _(Ke), fe(() => {
            ut = Qe(Ke, 1, "svelte-197vs7s", null, ut, {
              current: Be === i(o).index
            }), Ln(Ae, i(Te).on), ce(Ae, "aria-label", `Play ${i(Te).label ?? ""}`), ce(Oe, "title", `Play ${i(Te).label ?? ""}`), X(Je, i(Te).label);
          }), re("change", Ae, (_t2) => u == null ? void 0 : u.setOn(Be, _t2.currentTarget.checked)), re("click", Oe, () => void (u == null ? void 0 : u.playAt(Be))), H(ye, Ke);
        }), _(et);
        var st = E(et, 2), J = A(st);
        It(J), cn(2), _(st), cn(2), fe((ye, Te, Be, Ke) => {
          ce(Se, "title", i(le)), X(Q, i(le)), ce(Ce, "title", `${C[i(o).state] ?? i(o).state ?? ""}${i(o).interrupted === "pause" ? ", held by the game" : i(o).interrupted === "duck" ? ", quieted by the game" : ""}`), X(q, `${ye ?? ""} / ${Te ?? ""}`), X(he, ` \xB7 ${C[i(o).state] ?? i(o).state ?? ""}${i(o).interrupted === "pause" ? " (held)" : i(o).interrupted === "duck" ? " (quiet)" : ""}`), ce(ue, "title", Be), X($e, Ke), ce(Ye, "aria-pressed", i(o).automatic), ce(Ye, "title", i(o).automatic ? "Automatic: on to the next piece by itself. Press for manual." : "Manual: stops at the end of each piece. Press for automatic."), ne = Qe(Ye, 1, "svelte-197vs7s", null, ne, {
            on: i(o).automatic
          }), X($, i(o).automatic ? "Auto" : "Manual"), ce(ie, "aria-pressed", i(o).infinite), ce(ie, "title", i(o).infinite ? "Infinite: our pieces play on as long as you like, jumping between beats that sound alike. Press to play them straight through." : "Press for the Infinite Jukebox: our pieces play on as long as you like, jumping between beats that sound alike"), Y = Qe(ie, 1, "svelte-197vs7s", null, Y, {
            on: i(o).infinite
          }), ce(Ne, "aria-pressed", i(o).shuffle), ce(Ne, "title", i(o).shuffle ? "At random. Press for in turn." : "In turn. Press for at random."), De = Qe(Ne, 1, "svelte-197vs7s", null, De, {
            on: i(o).shuffle
          }), Rn(lt, i(o).volume);
        }, [
          () => h(i(o).position),
          () => h(i(o).duration),
          () => f(i(o)) ? "Pause" : "Play",
          () => f(i(o)) ? "\u23F8" : "\u25B6"
        ]), re("click", Pe, () => void (u == null ? void 0 : u.prev())), re("click", ue, () => u == null ? void 0 : u.toggle()), re("click", Ge, () => void (u == null ? void 0 : u.next())), re("click", Ye, () => {
          var _a2;
          return u == null ? void 0 : u.setAutomatic(!((_a2 = i(o)) == null ? void 0 : _a2.automatic));
        }), re("click", ie, () => {
          var _a2;
          u == null ? void 0 : u.setInfinite(!((_a2 = i(o)) == null ? void 0 : _a2.infinite)), !i(y) && u && R(y, structuredClone(u.infiniteSettings()), true);
        }), re("click", Ne, () => {
          var _a2;
          return u == null ? void 0 : u.setShuffle(!((_a2 = i(o)) == null ? void 0 : _a2.shuffle));
        }), re("input", lt, (ye) => u == null ? void 0 : u.setVolume(ye.currentTarget.valueAsNumber)), En("submit", st, (ye) => {
          ye.preventDefault(), v();
        }), Bd(J, () => i(l), (ye) => R(l, ye)), H(D, de);
      };
      Ie(L, (D) => {
        i(o) && D(U);
      });
    }
    _(S), fe(() => {
      var _a2;
      O = Qe(S, 1, "jukebox svelte-197vs7s", null, O, {
        compact: r()
      }), F = Qe(M, 1, "player svelte-197vs7s", null, F, {
        shown: !!((_a2 = i(o)) == null ? void 0 : _a2.current) && (i(o).current.kind === "youtube" || i(o).current.kind === "youtube-list" || i(o).current.kind === "bandcamp")
      });
    }), H(n, S), At();
  }
  un([
    "click",
    "input",
    "change"
  ]);
  var c2 = Z('<div class="panel-body"><!></div>');
  function u2(n) {
    var e = c2(), t = A(e);
    l2(t, {}), _(e), H(n, e);
  }
  var d2 = Z('<li class="svelte-3b2j92"><a target="_blank" rel="noopener" class="svelte-3b2j92"> </a> <span class="svelte-3b2j92"> </span></li>'), h2 = Z('<section class="svelte-3b2j92"><h3 class="svelte-3b2j92"> </h3> <p class="for svelte-3b2j92"> </p> <ul class="svelte-3b2j92"></ul></section>'), f2 = Z(`<div class="about svelte-3b2j92"><p class="lead svelte-3b2j92">Micropolis is SimCity's own simulator. Will Wright designed SimCity at Maxis in 1989; Electronic Arts released its code under the GPL in 2008,
		as Micropolis, for the One Laptop per Child project. Don Hopkins made this web edition: the engine compiled to WebAssembly, with pie menus,
		panels and speech.</p> <p class="credits svelte-3b2j92"><b>Simulation:</b> Will Wright. <b>Unix version, interface, multi-player:</b> Don Hopkins. <b>Code cleanup and documentation:</b> Albert Hofkamp. <b>Graphic and multi-player game design:</b> Tom Tjon a Loi. <b>Motherboard tiles:</b> Corey Jackson. <a target="_blank" rel="noopener" class="svelte-3b2j92">Everyone else</a>.</p> <!> <p class="support svelte-3b2j92">Micropolis is free software. <a href="https://www.patreon.com/DonHopkins" target="_blank" rel="noopener noreferrer" class="svelte-3b2j92">Support its work on Patreon</a>.</p></div>`);
  function p2(n, e) {
    Et(e, false);
    const t = "https://github.com/SimHacker/MicropolisCore", r = [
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
            href: `${t}/blob/main/skills/pie-menu-design/PRINCIPLES.md`,
            label: "Why pie menus work",
            about: "Fitts' law, direct manipulation, an interface to agency"
          },
          {
            href: `${t}/blob/main/skills/pie-menu-design/EXAMPLES.md`,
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
            href: t,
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
    ic();
    var s = f2(), o = E(A(s), 2), l = E(A(o), 10);
    cn(), _(o);
    var u = E(o, 2);
    Ze(u, 1, () => r, (h) => h.title, (h, f) => {
      var g = h2(), v = A(g), y = A(v, true);
      _(v);
      var x = E(v, 2), T = A(x, true);
      _(x);
      var m = E(x, 2);
      Ze(m, 5, () => i(f).links, (k) => k.href, (k, C) => {
        var S = d2(), O = A(S), M = A(O, true);
        _(O);
        var F = E(O, 2), L = A(F, true);
        _(F), _(S), fe((U) => {
          ce(O, "href", U), X(M, i(C).label), X(L, i(C).about);
        }, [
          () => i(C).href.startsWith("/") ? Yn(i(C).href) : i(C).href
        ]), H(k, S);
      }), _(m), _(g), fe(() => {
        X(y, i(f).title), X(T, i(f).for);
      }), H(h, g);
    }), cn(2), _(s), fe((h) => ce(l, "href", h), [
      () => Yn("/manual/credits.html")
    ]), H(n, s), At();
  }
  var m2 = Z('<label class="svelte-176qx86"><input type="radio" name="zap-edges"/> <span> <small class="svelte-176qx86"> </small></span></label>'), g2 = Z('<div class="controls svelte-176qx86"><label class="slider svelte-176qx86"><span class="name">Flow: added at every tile, every step</span> <output class="svelte-176qx86"> </output> <button type="button" class="dice svelte-176qx86" aria-label="A random flow">\u{1F3B2}</button> <input type="range" step="1" class="svelte-176qx86"/> <span class="ends svelte-176qx86" aria-hidden="true"><span> </span><button type="button" class="svelte-176qx86">0</button><span> </span></span></label> <label class="slider svelte-176qx86"><span class="name">Tile map offset: shifts every tile number</span> <output class="svelte-176qx86"> </output> <button type="button" class="dice svelte-176qx86" aria-label="A random offset">\u{1F3B2}</button> <input type="range" min="0" step="1" class="svelte-176qx86"/></label> <label class="slider svelte-176qx86"><span class="name">Speed: steps each tick</span> <output class="svelte-176qx86"> </output> <span></span> <input type="range" min="1" step="1" class="svelte-176qx86"/></label> <fieldset class="edges svelte-176qx86"><legend>Edges</legend> <!></fieldset></div>'), v2 = Z('<div><div class="head svelte-176qx86"><button type="button"> </button> <span class="about svelte-176qx86"> </span></div> <!></div>'), y2 = Z('<button type="button" class="svelte-176qx86"> </button>'), b2 = Z('<p class="said svelte-176qx86" role="status"> </p>'), w2 = Z(`<div data-panel-body="egg"><p class="warn svelte-176qx86">Most of these change the city for good. Save it first in the City panel if you want it back.</p> <section class="group"><h3 class="group-title">Zap</h3> <!></section> <section class="group"><h3 class="group-title">Money</h3> <div class="row svelte-176qx86"><button type="button" class="fund svelte-176qx86">FUND</button> <span class="about svelte-176qx86">SimCity's own cheat, typed on its map: $10,000, and one time in four an earthquake to pay for it</span></div> <div class="gifts svelte-176qx86"></div></section> <section class="group"><h3 class="group-title">Mayhem</h3> <div class="row svelte-176qx86"><button type="button" class="svelte-176qx86">All Disasters</button> <span class="about svelte-176qx86">The monster, fire, flood, meltdown, tornado and earthquake, at once</span></div> <div class="row svelte-176qx86"><button type="button">Mega Earthquake</button> <span class="about svelte-176qx86">Rises, pounds and falls, scattering fires as it shakes; at full energy nothing solid is left. Press it again to stop it at once</span></div> <div class="quake svelte-176qx86"><label class="slider svelte-176qx86"><span class="name">Energy: how hard it shakes, and how much falls</span> <output class="svelte-176qx86"> </output> <span></span> <input type="range" min="1" max="10" step="1" class="svelte-176qx86"/></label> <label class="slider svelte-176qx86"><span class="name">Duration</span> <output class="svelte-176qx86"> </output> <span></span> <input type="range" min="3" max="30" step="1" class="svelte-176qx86"/></label></div></section> <!></div>`);
  function _2(n, e) {
    Et(e, true);
    const t = (Q) => {
      var pe = g2(), xe = A(pe), Ce = E(A(xe), 2), _e2 = A(Ce);
      _(Ce);
      var q = E(Ce, 2);
      qn(q, (Ue, je) => er == null ? void 0 : er(Ue, je), () => "A random flow");
      var he = E(q, 2);
      It(he);
      var Ee = E(he, 2), Pe = A(Ee), ue = A(Pe);
      _(Pe);
      var $e = E(Pe), Ge = E($e), Ye = A(Ge);
      _(Ge), _(Ee), _(xe);
      var ne = E(xe, 2), $ = E(A(ne), 2), ie = A($, true);
      _($);
      var Y = E($, 2);
      qn(Y, (Ue, je) => er == null ? void 0 : er(Ue, je), () => "A random offset");
      var Ne = E(Y, 2);
      It(Ne), _(ne);
      var De = E(ne, 2), lt = E(A(De), 2), te = A(lt, true);
      _(lt);
      var we = E(lt, 4);
      It(we), _(De);
      var G = E(De, 2), Xe = E(A(G), 2);
      Ze(Xe, 17, () => Li, (Ue) => Ue.id, (Ue, je) => {
        var et = m2(), st = A(et);
        It(st);
        var J = E(st, 2), ye = A(J, true), Te = E(ye), Be = A(Te, true);
        _(Te), _(J), _(et), fe(() => {
          Ln(st, i(r).edges === i(je).id), X(ye, i(je).label), X(Be, i(je).about);
        }), re("change", st, () => l("egg.edges", {
          edges: i(je).id
        })), H(Ue, et);
      }), _(G), _(pe), fe(() => {
        X(_e2, `${i(r).flow > 0 ? "+" : ""}${i(r).flow ?? ""}`), ce(he, "min", -As), ce(he, "max", As), Rn(he, i(r).flow), X(ue, `\u2212${As}`), X(Ye, `+${As}`), X(ie, i(r).offset), ce(Ne, "max", mi - 1), Rn(Ne, i(r).offset), X(te, i(r).steps), ce(we, "max", bh), Rn(we, i(r).steps);
      }), re("click", q, h), re("input", he, (Ue) => l("egg.flow", {
        flow: Number(Ue.currentTarget.value)
      })), re("click", $e, () => l("egg.flow", {
        flow: 0
      })), re("click", Y, f), re("input", Ne, (Ue) => l("egg.offset", {
        offset: Number(Ue.currentTarget.value)
      })), re("input", we, (Ue) => l("egg.steps", {
        steps: Number(Ue.currentTarget.value)
      })), H(Q, pe);
    };
    let r = K(qt({
      ...St
    }));
    mt(() => Cb((Q) => R(r, Q, true))), mt(() => Rb(oe.simulator));
    let s = K("");
    const o = [
      "An apology.",
      "Nothing in physics can stop an earthquake halfway, and we regret any impression to the contrary. Press this button again while it shakes and the earthquake stops at once, as if nothing had happened, except for everything it broke and set on fire.",
      'We make this concession to reality for the sake of usability and accessibility. As Will Wright said of SimCity, "I just kind of optimized for game play."',
      "Any suggestion that a ruler who promises total annihilation, starts it, calls it off halfway and declares a great victory has anything to do with President Trump's war in Iran is fake news. Totally false. Very unfair. Many people are saying so. Nobody has ever stopped an earthquake better."
    ].join(`

`), l = async (Q, pe = {}) => {
      const xe = await tn.dispatch(Q, {
        source: "panel",
        args: pe
      });
      R(s, xe.message ?? "", true);
    }, u = (Q) => l("egg.zap", {
      rule: Q
    }), h = () => l("egg.flow", {
      flow: Math.round((Math.random() * 2 - 1) * (Math.random() < 0.75 ? 4 : 100))
    }), f = () => l("egg.offset", {
      offset: Math.floor(Math.random() * mi)
    });
    var g = w2(), v = E(A(g), 2), y = E(A(v), 2);
    Ze(y, 17, () => yh, (Q) => Q.id, (Q, pe) => {
      const xe = be(() => i(r).melting && i(r).rule === i(pe).id);
      var Ce = v2(), _e2 = A(Ce), q = A(_e2), he = A(q, true);
      _(q);
      var Ee = E(q, 2), Pe = A(Ee, true);
      _(Ee), _(_e2);
      var ue = E(_e2, 2);
      {
        var $e = (Ge) => {
          t(Ge);
        };
        Ie(ue, (Ge) => {
          i(xe) && Ge($e);
        });
      }
      _(Ce), fe(() => {
        Qe(Ce, 1, vr([
          "rule",
          {
            on: i(xe)
          }
        ]), "svelte-176qx86"), Qe(q, 1, vr([
          "go",
          {
            stop: i(xe)
          }
        ]), "svelte-176qx86"), ce(q, "aria-label", i(xe) ? "Stop the zap and go back to simulating the city" : i(pe).label), X(he, i(xe) ? "Stop" : i(pe).label), X(Pe, i(pe).about);
      }), re("click", q, () => i(xe) ? l("egg.stop") : u(i(pe).id)), H(Q, Ce);
    }), _(v);
    var x = E(v, 2), T = E(A(x), 2), m = A(T);
    cn(2), _(T);
    var k = E(T, 2);
    Ze(k, 20, () => $b, (Q) => Q, (Q, pe) => {
      var xe = y2(), Ce = A(xe);
      _(xe), qn(xe, (_e2, q) => er == null ? void 0 : er(_e2, q), () => "No strings attached"), fe((_e2) => X(Ce, `+$${_e2 ?? ""}`), [
        () => pe.toLocaleString()
      ]), re("click", xe, () => l("egg.money", {
        amount: pe
      })), H(Q, xe);
    }), _(k), _(x);
    var C = E(x, 2), S = E(A(C), 2), O = A(S);
    cn(2), _(S);
    var M = E(S, 2), F = A(M);
    cn(2), _(M);
    var L = E(M, 2), U = A(L), D = E(A(U), 2), V = A(D, true);
    _(D);
    var le = E(D, 4);
    It(le), _(U);
    var de = E(U, 2), ee = E(A(de), 2), me = A(ee);
    _(ee);
    var ae = E(ee, 4);
    It(ae), _(de), _(L), _(C);
    var se = E(C, 2);
    {
      var Se = (Q) => {
        var pe = b2(), xe = A(pe, true);
        _(pe), fe(() => X(xe, i(s))), H(Q, pe);
      };
      Ie(se, (Q) => {
        i(s) && Q(Se);
      });
    }
    _(g), fe(() => {
      Qe(F, 1, vr([
        "mega",
        {
          quaking: i(r).quaking
        }
      ]), "svelte-176qx86"), ce(F, "title", o), X(V, i(r).quakeEnergy), Rn(le, i(r).quakeEnergy), X(me, `${i(r).quakeSeconds ?? ""} s`), Rn(ae, i(r).quakeSeconds);
    }), re("click", m, () => l("egg.fund")), re("click", O, () => l("egg.all-disasters")), re("click", F, () => l(i(r).quaking ? "egg.stop-quake" : "egg.mega-quake")), re("input", le, (Q) => l("egg.quake-energy", {
      energy: Number(Q.currentTarget.value)
    })), re("input", ae, (Q) => l("egg.quake-duration", {
      seconds: Number(Q.currentTarget.value)
    })), H(n, g), At();
  }
  un([
    "click",
    "input",
    "change"
  ]);
  const Qr = {
    map: {
      id: "map",
      title: "Map",
      about: "The whole city small, with overlays",
      body: uk
    },
    city: {
      id: "city",
      title: "City",
      about: "Save, load, download and start cities",
      body: f_
    },
    speed: {
      id: "speed",
      title: "Speed",
      about: "How fast time goes, and pause",
      body: R_
    },
    demand: {
      id: "demand",
      title: "Demand",
      about: "What the city wants built next",
      body: Th
    },
    budget: {
      id: "budget",
      title: "Budget",
      about: "Taxes and what the city spends",
      body: k0
    },
    evaluation: {
      id: "evaluation",
      title: "Evaluation",
      about: `How the city is doing,
and what people think`,
      body: U_
    },
    graph: {
      id: "graph",
      title: "Graphs",
      about: "The city over ten or 120 years",
      body: J_
    },
    notice: {
      id: "notice",
      title: "Notice",
      about: "The latest news, with a live view of it",
      body: yk
    },
    messages: {
      id: "messages",
      title: "Messages",
      about: "Everything the city has said",
      body: sk
    },
    options: {
      id: "options",
      title: "Options",
      about: "The city options, tile set and level",
      body: M_
    },
    disasters: {
      id: "disasters",
      title: "Disasters",
      about: "Make one happen, if you dare",
      body: b_
    },
    sound: {
      id: "sound",
      title: "Sound",
      about: "Sounds, speech and the voice",
      body: Ak
    },
    jukebox: {
      id: "jukebox",
      title: "Infinite Jukebox",
      about: "Recorded music: Jerry Martin's Be Tonal, and any YouTube or Bandcamp link",
      body: u2
    },
    egg: {
      id: "egg",
      title: "Eggs",
      about: "Hidden things: zaps, money cheats, mayhem",
      body: _2
    },
    about: {
      id: "about",
      title: "About",
      about: "Who made Micropolis, and where to read more",
      body: p2
    }
  };
  var k2 = Z('<div class="release svelte-f6d2vr" role="status">Release<br/>to<br/> </div>'), S2 = Z('<button type="button" class="chip svelte-f6d2vr"> </button>'), x2 = Z('<div role="status"> </div>'), T2 = Z(`<section><header role="button" tabindex="0" aria-haspopup="menu" title="Press for the panel's pie: up, down, top, bottom, fit, close" class="svelte-f6d2vr"><h2 class="svelte-f6d2vr"> </h2> <button type="button" class="close svelte-f6d2vr" title="Close">\xD7</button></header> <div><!></div> <div class="edge svelte-f6d2vr" role="separator" aria-orientation="horizontal" title="Drag to resize; double-click for its own height"></div></section>`), E2 = Z('<aside><!> <div role="separator" aria-orientation="vertical" aria-label="Resize panels"></div> <nav aria-label="Panels" data-shake=""><span class="corner svelte-f6d2vr" aria-hidden="true"></span> <button type="button" class="pie-button svelte-f6d2vr" aria-label="Open the panel pie">\u{1F967}</button> <!></nav> <!> <div role="separator" aria-orientation="horizontal" aria-label="Make the panel buttons shorter or taller" title="Click to hide the panel buttons or bring them back; drag to make them shorter or taller"></div> <div><!> <div class="panels-space svelte-f6d2vr" aria-hidden="true">Click here for the menu of panels</div></div></aside>'), A2 = Z('<div role="separator" aria-orientation="vertical" aria-label="Pull out the panels" title="Pull out the panels"></div> <!> <button type="button" class="toggle svelte-f6d2vr" data-shake=""> </button> <!> <!>', 1);
  function M2(n, e) {
    Et(e, true);
    let t = K(null);
    mt(() => {
      Pw() && br(() => $s("budget"));
    });
    let r = K(null);
    mt(() => {
      const $ = Uo.panel;
      Uo.at, $ && Si().then(() => {
        var _a2;
        const ie = (_a2 = i(t)) == null ? void 0 : _a2.querySelector(`[data-stack-panel="${$}"]`);
        ie == null ? void 0 : ie.scrollIntoView({
          block: "nearest",
          behavior: "smooth"
        }), ie == null ? void 0 : ie.animate([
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
        }), R(r, $, true), setTimeout(() => R(r, null), 1200);
      });
    });
    const s = "micropolis-strip-height";
    function o() {
      try {
        const $ = Number(localStorage.getItem(s));
        return localStorage.getItem(s) !== null && Number.isFinite($) && $ >= 0 ? $ : null;
      } catch {
        return null;
      }
    }
    let l = K(qt(o())), u = K(null), h = K(false);
    function f($) {
      R(l, $ === null ? null : Math.max(0, Math.round($)), true);
      try {
        i(l) === null ? localStorage.removeItem(s) : localStorage.setItem(s, String(i(l)));
      } catch {
      }
    }
    let g = K(null);
    function v($) {
      if ($.button !== 0 || !i(u)) return;
      $.preventDefault();
      const ie = $.currentTarget;
      ie.setPointerCapture($.pointerId), R(h, true);
      const Y = $.clientY, Ne = i(u).getBoundingClientRect().height, De = i(u).scrollHeight;
      R(g, i(l) === 0 ? "open" : "close", true);
      let lt = false;
      const te = (G) => {
        if (!lt && Math.abs(G.clientY - Y) < 4) return;
        lt = true, R(g, null);
        const Xe = Ne + (G.clientY - Y);
        f(Xe >= De ? null : Xe);
      }, we = () => {
        i(g) === "close" ? f(0) : i(g) === "open" && f(null), R(g, null), R(h, false), ie.removeEventListener("pointermove", te), ie.removeEventListener("pointerup", we), ie.removeEventListener("pointercancel", we);
      };
      ie.addEventListener("pointermove", te), ie.addEventListener("pointerup", we), ie.addEventListener("pointercancel", we);
    }
    const y = be(() => i(l) !== null && i(l) < 30);
    let x = K(null);
    mt(() => (Ju({
      get: () => {
        var _a2;
        return ((_a2 = i(x)) == null ? void 0 : _a2.scrollTop) ?? 0;
      },
      set: ($) => {
        var _a2;
        return (_a2 = i(x)) == null ? void 0 : _a2.scrollTo({
          top: $,
          behavior: "smooth"
        });
      }
    }), () => Ju(null)));
    let T = K(null);
    function m($) {
      var _a2;
      const ie = zl($, -1) < 0, Y = zl($, 1) < 0, Ne = vt.entries.findIndex((je) => je.panel === $), De = (je, et, st, J) => ({
        label: je,
        action: et,
        about: st ? `${J}
${st}` : J,
        ...st ? {
          disabled: true
        } : {}
      }), lt = ie && `Already at the top;
move a panel above it first`, te = Y && `Already at the bottom;
move a panel below it first`, we = S($), G = (_a2 = vt.entries[Ne]) == null ? void 0 : _a2.height, Xe = (je) => G !== void 0 && Math.abs(G - je) <= 2, Ue = hs({
        count: 4,
        first: 0,
        clockwise: true,
        label: "Size",
        note: "Make this panel bigger or smaller"
      }, [
        De("Big", "big", Xe(we.big) && `Already big;
Small or Own size makes it shorter`, "Taller, to see more of it"),
        De("Own size", "fit", G === void 0 && `Already its own height;
Big or Small changes it`, "Back to its own height"),
        De("Small", "small", Xe(we.small) && `Already small;
Big or Own size makes it taller`, "Shorter, to make room for others"),
        void 0
      ]);
      return hs({
        count: 8,
        first: 0,
        clockwise: true,
        label: Qr[$].title,
        note: `${Qr[$].about}
Move it, size it, or close it`
      }, [
        De("Up", "up", lt, "Up past the panel above"),
        De("Close", "close", false, "Close this panel"),
        {
          label: "Size",
          about: "Big, small, or its own size",
          submenu: Ue
        },
        void 0,
        De("Down", "down", te, "Down past the panel below"),
        De("Bottom", "bottom", te, "To the bottom of the stack"),
        {
          label: "Panels",
          about: "Open or close any panel",
          submenu: i(Se)
        },
        De("Top", "top", lt, "To the top of the stack")
      ]);
    }
    const k = {};
    function C($) {
      var _a2;
      return ((_a2 = i(t)) == null ? void 0 : _a2.querySelector(`[data-stack-panel="${$}"] .body`)) ?? null;
    }
    function S($) {
      const ie = C($), Y = vt.entries.find((De) => De.panel === $);
      ie && (Y == null ? void 0 : Y.height) === void 0 && (k[$] = ie.getBoundingClientRect().height);
      const Ne = k[$] ?? (Y == null ? void 0 : Y.height) ?? 200;
      return {
        own: Ne,
        big: Math.round(Math.min(Rh, Ne * 1.75)),
        small: Math.round(Math.max(Ch + 20, Ne * 0.5))
      };
    }
    function O($) {
      Si().then(() => {
        var _a2, _b2;
        return (_b2 = (_a2 = i(t)) == null ? void 0 : _a2.querySelector(`[data-stack-panel="${$}"]`)) == null ? void 0 : _b2.scrollIntoView({
          block: "nearest",
          behavior: "smooth"
        });
      });
    }
    mt(() => {
      if (i(T)) return zo();
    });
    function M($, ie) {
      $.button !== 0 && $.button !== 2 || $.target.closest("button") || ($.preventDefault(), $.currentTarget.setPointerCapture($.pointerId), R(T, {
        id: ie,
        pie: m(ie),
        at: {
          x: $.clientX,
          y: $.clientY
        },
        pressed: true
      }, true));
    }
    function F($, ie) {
      if ($.key !== "Enter" && $.key !== " " || $.target !== $.currentTarget) return;
      $.preventDefault();
      const Y = $.currentTarget.getBoundingClientRect();
      R(T, {
        id: ie,
        pie: m(ie),
        at: {
          x: Y.left + Y.width / 2,
          y: Y.top + Y.height / 2
        },
        pressed: false
      }, true);
    }
    function L($, ie) {
      var _a2;
      const Y = (_a2 = i(T)) == null ? void 0 : _a2.id;
      if (R(T, null), !(!Y || typeof (ie == null ? void 0 : ie.action) != "string")) switch (Fo(), ie.action) {
        case "up":
          Xu(Y, -1);
          break;
        case "down":
          Xu(Y, 1);
          break;
        case "top":
          Ku(Y, "top");
          break;
        case "bottom":
          Ku(Y, "bottom");
          break;
        case "fit":
          rs(Y, null), O(Y);
          break;
        case "big":
          rs(Y, S(Y).big), O(Y);
          break;
        case "small":
          rs(Y, S(Y).small), O(Y);
          break;
        default:
          ie.action.startsWith("toggle:") && Va(ie.action.slice(7));
        case "close":
          Mi(Y, false);
          break;
      }
    }
    function U() {
      R(T, null), No();
    }
    function D($, ie) {
      var _a2;
      const Y = $.currentTarget, Ne = (_a2 = Y.parentElement) == null ? void 0 : _a2.querySelector(".body");
      if (!Ne) return;
      $.preventDefault(), Y.setPointerCapture($.pointerId);
      const De = $.clientY, lt = Ne.getBoundingClientRect().height, te = (G) => rs(ie, lt + (G.clientY - De)), we = () => {
        Y.removeEventListener("pointermove", te), Y.removeEventListener("pointerup", we);
      };
      Y.addEventListener("pointermove", te), Y.addEventListener("pointerup", we);
    }
    const V = 60, le = 6;
    let de = K(null), ee = K(false);
    function me($, ie = false) {
      R(ee, true);
      const Y = $.currentTarget;
      Y.setPointerCapture($.pointerId);
      const Ne = $.clientX, De = $.clientY, lt = vt.width, te = lt <= Es && !ie;
      R(de, te ? "close" : null, true);
      let we = false;
      const G = (Ue) => {
        if (!we && Math.abs(Ue.clientX - Ne) < 4) return;
        we = true;
        const je = lt + (Ne - Ue.clientX);
        R(de, te ? je > Es + le ? null : "close" : je < Es - V ? "close" : null, true), no(je);
      }, Xe = () => {
        Y.removeEventListener("pointermove", G), Y.removeEventListener("pointerup", Xe), Y.removeEventListener("pointercancel", Xe), i(de) === "close" && (no(lt), yo(false)), R(de, null), R(ee, false), ie && !we && R(se, {
          at: {
            x: Ne,
            y: De
          },
          pressed: false
        }, true);
      };
      Y.addEventListener("pointermove", G), Y.addEventListener("pointerup", Xe), Y.addEventListener("pointercancel", Xe);
    }
    function ae($) {
      const ie = $.target;
      if (!(ie !== $.currentTarget && !ie.classList.contains("panels") && !ie.closest(".panels-space"))) {
        if ($.preventDefault(), $.button === 2) {
          $.currentTarget.setPointerCapture($.pointerId), R(se, {
            at: {
              x: $.clientX,
              y: $.clientY
            },
            pressed: true
          }, true);
          return;
        }
        $.button === 0 && me($, true);
      }
    }
    let se = K(null);
    const Se = be(() => hs({
      count: vt.entries.length,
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
    }, vt.entries.map(($) => ({
      label: Qr[$.panel].title,
      action: `toggle:${$.panel}`,
      checked: $.open,
      about: `${$.open ? "Close" : "Open"} ${Qr[$.panel].title}
${Qr[$.panel].about}`
    }))));
    function Q($, ie) {
      R(se, null), Fo();
      const Y = typeof (ie == null ? void 0 : ie.action) == "string" ? ie.action.replace(/^toggle:/, "") : "";
      Y && Va(Y);
    }
    function pe() {
      R(se, null), No();
    }
    mt(() => {
      if (i(se)) return zo();
    });
    function xe($) {
      if (vt.shown) return;
      R(ee, true);
      const ie = $.currentTarget;
      ie.setPointerCapture($.pointerId);
      const Y = $.clientX;
      no(Es), yo(true), R(de, "open");
      const Ne = (lt) => {
        no(Math.max(Es, Y - lt.clientX));
      }, De = () => {
        ie.removeEventListener("pointermove", Ne), ie.removeEventListener("pointerup", De), ie.removeEventListener("pointercancel", De), R(de, null), R(ee, false);
      };
      ie.addEventListener("pointermove", Ne), ie.addEventListener("pointerup", De), ie.addEventListener("pointercancel", De);
    }
    var Ce = A2(), _e2 = wt(Ce);
    let q;
    var he = E(_e2, 2);
    {
      var Ee = ($) => {
        var ie = E2();
        let Y, Ne;
        var De = A(ie);
        {
          var lt = (Ae) => {
            var Oe = k2(), Je = E(A(Oe), 4, true);
            _(Oe), fe(() => X(Je, i(de) === "open" ? "Open" : "Close")), H(Ae, Oe);
          };
          Ie(De, (Ae) => {
            i(de) && Ae(lt);
          });
        }
        var te = E(De, 2);
        let we;
        var G = E(te, 2);
        let Xe, Ue;
        var je = E(A(G), 2);
        qn(je, (Ae, Oe) => er == null ? void 0 : er(Ae, Oe), () => `The panel pie: every panel around the pointer, checked when open. Flick toward one to open or close it.
\u2022 Click a panel's name here to open or close it.
\u2022 Press a panel's title bar for its own pie: move it, size it, close it.
\u2022 Drag this column's edge or empty background to make it wider; drag or click it closed for more map.
\u2022 Click the city's name, money, date or bars at the top to peek at a panel; click again to put it away.
\u2022 Right-click empty space here for this pie anywhere.`);
        var et = E(je, 2);
        Ze(et, 17, () => vt.entries, (Ae) => Ae.panel, (Ae, Oe) => {
          var Je = S2(), Ot = A(Je, true);
          _(Je), fe(() => {
            ce(Je, "aria-pressed", i(Oe).open), X(Ot, Qr[i(Oe).panel].title);
          }), re("click", Je, () => Va(i(Oe).panel)), H(Ae, Je);
        }), _(G), hn(G, (Ae) => R(u, Ae), () => i(u));
        var st = E(G, 2);
        {
          var J = (Ae) => {
            var Oe = x2();
            let Je;
            var Ot = A(Oe);
            _(Oe), fe(() => {
              Je = Qe(Oe, 1, "strip-release svelte-f6d2vr", null, Je, {
                opening: i(g) === "open"
              }), X(Ot, `Release to ${i(g) === "open" ? "Open" : "Close"}`);
            }), H(Ae, Oe);
          };
          Ie(st, (Ae) => {
            i(g) && Ae(J);
          });
        }
        var ye = E(st, 2);
        let Te;
        var Be = E(ye, 2);
        let Ke;
        var ut = A(Be);
        Ze(ut, 19, () => vt.entries, (Ae) => Ae.panel, (Ae, Oe) => {
          var Je = Hn(), Ot = wt(Je);
          {
            var ot = (_t2) => {
              const kt = be(() => Qr[i(Oe).panel]);
              var Wt = T2();
              let qe;
              var Ct = A(Wt), Rt = A(Ct), Mt = A(Rt, true);
              _(Rt);
              var it = E(Rt, 2);
              _(Ct);
              var Ft = E(Ct, 2);
              let pn, dn;
              var gt = A(Ft);
              Am(gt, () => i(kt).body, (ze, Re) => {
                Re(ze, {});
              }), _(Ft);
              var yt = E(Ft, 2);
              _(Wt), fe(() => {
                qe = Qe(Wt, 1, "panel svelte-f6d2vr", null, qe, {
                  flash: i(r) === i(Oe).panel
                }), ce(Wt, "data-shake", i(Oe).panel !== "egg" || void 0), ce(Wt, "data-stack-panel", i(Oe).panel), ce(Wt, "aria-label", i(kt).title), ce(Ct, "aria-label", `${i(kt).title ?? ""}: panel menu`), X(Mt, i(kt).title), ce(it, "aria-label", `Close ${i(kt).title ?? ""}`), pn = Qe(Ft, 1, "body svelte-f6d2vr", null, pn, {
                  sized: i(Oe).height !== void 0
                }), dn = Ut(Ft, "", dn, {
                  height: i(Oe).height !== void 0 ? `${i(Oe).height}px` : null
                }), ce(yt, "aria-label", `Resize ${i(kt).title ?? ""}`);
              }), re("pointerdown", Ct, (ze) => M(ze, i(Oe).panel)), re("keydown", Ct, (ze) => F(ze, i(Oe).panel)), re("contextmenu", Ct, (ze) => ze.preventDefault()), re("click", it, () => Mi(i(Oe).panel, false)), re("pointerdown", yt, (ze) => D(ze, i(Oe).panel)), re("dblclick", yt, () => rs(i(Oe).panel, null)), H(_t2, Wt);
            };
            Ie(Ot, (_t2) => {
              i(Oe).open && _t2(ot);
            });
          }
          H(Ae, Je);
        }), cn(2), _(Be), hn(Be, (Ae) => R(x, Ae), () => i(x)), _(ie), hn(ie, (Ae) => R(t, Ae), () => i(t)), fe(() => {
          Y = Qe(ie, 1, "stack svelte-f6d2vr", null, Y, {
            closing: i(de) === "close",
            opening: i(de) === "open"
          }), ce(ie, "aria-label", `${vt.name ?? ""} panels`), Ne = Ut(ie, "", Ne, {
            width: `${vt.width ?? ""}px`
          }), we = Qe(te, 1, "resize svelte-f6d2vr", null, we, {
            active: i(ee)
          }), Xe = Qe(G, 1, "strip svelte-f6d2vr", null, Xe, {
            hidden: i(l) === 0,
            releasing: i(g) === "close"
          }), Ue = Ut(G, "", Ue, {
            height: i(l) !== null ? `${i(l)}px` : null
          }), Te = Qe(ye, 1, "strip-edge svelte-f6d2vr", null, Te, {
            active: i(h)
          }), Ke = Qe(Be, 1, "panels svelte-f6d2vr", null, Ke, {
            "strip-low": i(y)
          });
        }), re("pointerdown", ie, ae), re("pointerdown", te, me), re("pointerdown", je, (Ae) => {
          Ae.preventDefault(), Ae.currentTarget.setPointerCapture(Ae.pointerId), R(se, {
            at: {
              x: Ae.clientX,
              y: Ae.clientY
            },
            pressed: true
          }, true);
        }), re("contextmenu", je, (Ae) => Ae.preventDefault()), re("keydown", je, (Ae) => {
          if (Ae.key !== "Enter" && Ae.key !== " ") return;
          Ae.preventDefault();
          const Oe = Ae.currentTarget.getBoundingClientRect();
          R(se, {
            at: {
              x: Oe.left + Oe.width / 2,
              y: Oe.top + Oe.height / 2
            },
            pressed: false
          }, true);
        }), re("pointerdown", ye, v), En("wheel", Be, function(...Ae) {
          yw == null ? void 0 : yw.apply(this, Ae);
        }), H($, ie);
      };
      Ie(he, ($) => {
        vt.shown && $(Ee);
      });
    }
    var Pe = E(he, 2), ue = A(Pe, true);
    _(Pe);
    var $e = E(Pe, 2);
    {
      var Ge = ($) => {
        {
          let ie = be(() => Ho && i(se).pressed);
          Wo($, {
            get pie() {
              return i(Se);
            },
            get at() {
              return i(se).at;
            },
            get pressed() {
              return i(se).pressed;
            },
            get lock() {
              return i(ie);
            },
            onchoose: Q,
            oncancel: pe,
            onhighlight: (Y, Ne) => Oo(Ne)
          });
        }
      };
      Ie($e, ($) => {
        i(se) && $(Ge);
      });
    }
    var Ye = E($e, 2);
    {
      var ne = ($) => {
        {
          let ie = be(() => Ho && i(T).pressed);
          Wo($, {
            get pie() {
              return i(T).pie;
            },
            get at() {
              return i(T).at;
            },
            get pressed() {
              return i(T).pressed;
            },
            get lock() {
              return i(ie);
            },
            onchoose: L,
            oncancel: U,
            onhighlight: (Y, Ne) => Oo(Ne)
          });
        }
      };
      Ie(Ye, ($) => {
        i(T) && $(ne);
      });
    }
    fe(() => {
      q = Qe(_e2, 1, "grip svelte-f6d2vr", null, q, {
        active: i(ee),
        open: vt.shown
      }), ce(Pe, "aria-expanded", vt.shown), ce(Pe, "title", vt.shown ? "Hide the panels" : "Show the panels"), ce(Pe, "aria-label", vt.shown ? "Hide the panels" : "Show the panels"), X(ue, vt.shown ? "\xBB" : "\xAB");
    }), re("pointerdown", _e2, xe), re("click", Pe, () => yo(!vt.shown)), H(n, Ce), At();
  }
  un([
    "pointerdown",
    "contextmenu",
    "keydown",
    "click",
    "dblclick"
  ]);
  var P2 = Z('<div class="release svelte-1dqac8y" role="status">Release<br/>to<br/> </div>'), C2 = Z('<div class="tool-group-label svelte-1dqac8y"> </div>'), R2 = Z('<button type="button"><span class="tool-key svelte-1dqac8y"> </span> <span class="tool-name svelte-1dqac8y"> </span> <span class="tool-price svelte-1dqac8y"> </span></button>'), L2 = Z("<!> <!>", 1), I2 = Z('<nav aria-label="City tools" data-shake=""><!> <div role="separator" aria-orientation="vertical" aria-label="Resize the tools" title="Drag to resize; double-click for its own width"></div> <h2><button type="button" class="pie-button svelte-1dqac8y" aria-label="Open the tool pie">\u{1F967}</button> Tools</h2> <div></div> <a class="support svelte-1dqac8y" href="https://www.patreon.com/DonHopkins" target="_blank" rel="noopener noreferrer" title="Don Hopkins on Patreon: Micropolis is free software"><span aria-hidden="true">\u{1F64F}</span> Please Support<br/>Free Software <span class="heart svelte-1dqac8y" aria-hidden="true">\u2665</span></a> <div class="info svelte-1dqac8y"><a target="_blank" rel="noopener" class="svelte-1dqac8y">About</a> <a target="_blank" rel="noopener" class="svelte-1dqac8y">License</a></div></nav>'), O2 = Z('<div role="separator" aria-orientation="vertical" aria-label="Pull out the tools" title="Pull out the tools"></div> <button type="button" class="toggle svelte-1dqac8y" data-shake=""> </button> <!>', 1);
  function F2(n, e) {
    Et(e, true);
    function t(L) {
      Vt.setActiveTool(L);
    }
    const r = 4, s = 6;
    let o = K(null), l = K(false), u = K(null), h = K(null), f = K(null), g = K(false), v = K(false);
    mt(() => {
      const L = i(h);
      if (!L) return;
      const U = () => {
        const V = L.offsetWidth - L.clientWidth;
        if (R(g, V <= 0 && L.scrollHeight > L.clientHeight, true), V <= 0) {
          R(f, null);
          return;
        }
        const le = L.style.width;
        L.style.width = "max-content";
        const de = L.getBoundingClientRect().width;
        L.style.width = le, R(f, Math.ceil(de + V), true);
      }, D = new ResizeObserver(U);
      return D.observe(L), U(), () => D.disconnect();
    });
    function y(L) {
      var _a2;
      R(l, true);
      const U = L.currentTarget;
      U.setPointerCapture(L.pointerId);
      const D = L.clientX, V = fn.width, le = ((_a2 = i(u)) == null ? void 0 : _a2.getBoundingClientRect().width) ?? $r, de = le <= $r + 1;
      R(o, de ? "close" : null, true);
      const ee = (ae) => {
        const se = le + (ae.clientX - D);
        R(o, de ? se > $r + s ? null : "close" : se < $r - r ? "close" : null, true), Ts(se);
      }, me = () => {
        U.removeEventListener("pointermove", ee), U.removeEventListener("pointerup", me), U.removeEventListener("pointercancel", me), i(o) === "close" && (Ts(V), vo()), R(o, null), R(l, false);
      };
      U.addEventListener("pointermove", ee), U.addEventListener("pointerup", me), U.addEventListener("pointercancel", me);
    }
    function x(L) {
      const U = L.target;
      L.button !== 0 || U !== L.currentTarget && !U.classList.contains("tools") || (L.preventDefault(), y(L));
    }
    function T(L) {
      if (fn.shown) return;
      R(l, true);
      const U = L.currentTarget;
      U.setPointerCapture(L.pointerId);
      const D = L.clientX;
      Ts($r), vo(), R(o, "open");
      const V = (de) => {
        Ts(Math.max($r, de.clientX - D));
      }, le = () => {
        U.removeEventListener("pointermove", V), U.removeEventListener("pointerup", le), U.removeEventListener("pointercancel", le), R(o, null), R(l, false);
      };
      U.addEventListener("pointermove", V), U.addEventListener("pointerup", le), U.addEventListener("pointercancel", le);
    }
    var m = O2(), k = wt(m);
    let C;
    var S = E(k, 2), O = A(S, true);
    _(S);
    var M = E(S, 2);
    {
      var F = (L) => {
        var U = I2();
        let D, V;
        var le = A(U);
        {
          var de = (he) => {
            var Ee = P2(), Pe = E(A(Ee), 4, true);
            _(Ee), fe(() => X(Pe, i(o) === "open" ? "Open" : "Close")), H(he, Ee);
          };
          Ie(le, (he) => {
            i(o) && he(de);
          });
        }
        var ee = E(le, 2);
        let me;
        var ae = E(ee, 2);
        let se;
        var Se = A(ae);
        qn(Se, (he, Ee) => er == null ? void 0 : er(he, Ee), () => `The tool pie: every tool around the pointer. Press the right button anywhere on the map, flick toward a tool, let go.
\u2022 Shift-drag (or middle-drag) moves the map.
\u2022 Hold Ctrl to draw straight.
\u2022 Wheel zooms.
\u2022 Space pauses, 1 to 9 set the speed.
\u2022 Know the pie? Drag this palette's edge closed for more map. Press ? for every key.`), cn(), _(ae);
        var Q = E(ae, 2);
        let pe;
        Ze(Q, 21, () => gc, (he) => he.id, (he, Ee) => {
          var Pe = L2(), ue = wt(Pe);
          {
            var $e = (Ye) => {
              var ne = C2(), $ = A(ne, true);
              _(ne), fe(() => X($, i(Ee).label)), H(Ye, ne);
            };
            Ie(ue, (Ye) => {
              i(Ee).label && Ye($e);
            });
          }
          var Ge = E(ue, 2);
          Ze(Ge, 17, () => i(Ee).tools, (Ye) => Ye.id, (Ye, ne) => {
            var $ = R2();
            let ie;
            var Y = A($), Ne = A(Y, true);
            _(Y);
            var De = E(Y, 2), lt = A(De, true);
            _(De);
            var te = E(De, 2), we = A(te, true);
            _(te), _($), fe((G, Xe) => {
              ie = Qe($, 1, "tool-item svelte-1dqac8y", null, ie, {
                active: Vt.activeToolId === i(ne).id
              }), $.disabled = i(ne).disabled, ce($, "title", G), X(Ne, i(ne).shortcut ? `${i(ne).shortcut}:` : ""), X(lt, i(ne).label), X(we, Xe);
            }, [
              () => i(ne).disabled ? `${i(ne).label}: not yet` : `${i(ne).shortcut}: ${eh(i(ne))}`,
              () => yc(i(ne))
            ]), re("click", $, () => t(i(ne).id)), H(Ye, $);
          }), H(he, Pe);
        }), _(Q), hn(Q, (he) => R(h, he), () => i(h));
        var xe = E(Q, 2), Ce = E(xe, 2), _e2 = A(Ce), q = E(_e2, 2);
        _(Ce), _(U), hn(U, (he) => R(u, he), () => i(u)), fe((he, Ee) => {
          D = Qe(U, 1, "toolbar svelte-1dqac8y", null, D, {
            closing: i(o) === "close",
            opening: i(o) === "open",
            sized: fn.width !== null
          }), V = Ut(U, "", V, {
            width: fn.width !== null ? `${fn.width}px` : null,
            "min-width": fn.width === null && i(f) ? `${i(f)}px` : null
          }), me = Qe(ee, 1, "resize svelte-1dqac8y", null, me, {
            active: i(l)
          }), se = Qe(ae, 1, "title svelte-1dqac8y", null, se, {
            under: i(v)
          }), pe = Qe(Q, 1, "tools svelte-1dqac8y", null, pe, {
            "overlay-bar": i(g)
          }), ce(_e2, "href", he), ce(q, "href", Ee);
        }, [
          () => Yn("/about.html"),
          () => Yn("/license.html")
        ]), re("pointerdown", U, x), re("pointerdown", ee, y), re("dblclick", ee, () => Ts(null)), re("pointerdown", Se, (he) => {
          he.preventDefault(), he.currentTarget.setPointerCapture(he.pointerId), Gu(he.clientX, he.clientY);
        }), re("contextmenu", Se, (he) => he.preventDefault()), re("keydown", Se, (he) => {
          if (he.key !== "Enter" && he.key !== " ") return;
          he.preventDefault();
          const Ee = he.currentTarget.getBoundingClientRect();
          Gu(Ee.left + Ee.width / 2, Ee.top + Ee.height / 2);
        }), En("scroll", Q, (he) => R(v, he.currentTarget.scrollTop > 0)), re("click", xe, function(...he) {
          kv == null ? void 0 : kv.apply(this, he);
        }), H(L, U);
      };
      Ie(M, (L) => {
        fn.shown && L(F);
      });
    }
    fe(() => {
      C = Qe(k, 1, "grip svelte-1dqac8y", null, C, {
        active: i(l),
        open: fn.shown
      }), ce(S, "aria-expanded", fn.shown), ce(S, "title", fn.shown ? "Hide the tools (the tool pie has them all)" : "Show the tools"), ce(S, "aria-label", fn.shown ? "Hide the tools" : "Show the tools"), X(O, fn.shown ? "\xAB" : "\xBB");
    }), re("pointerdown", k, T), re("click", S, function(...L) {
      vo == null ? void 0 : vo.apply(this, L);
    }), H(n, m), At();
  }
  un([
    "pointerdown",
    "click",
    "dblclick",
    "contextmenu",
    "keydown"
  ]);
  var N2 = Z('<span class="coords svelte-zc36ri"> </span>'), D2 = Z('<div data-shake="" aria-live="polite" role="status"><button type="button" class="open svelte-zc36ri" title="Show in the side panel"><span class="message-text svelte-zc36ri"> </span> <!></button></div>');
  function B2(n, e) {
    Et(e, true);
    function t() {
      const x = oe.messageIndex;
      x < 0 || (Lf({
        index: x,
        important: oe.messageImportant
      }) && Zn.show(x) ? $s("notice") : $s("messages"));
    }
    const r = "Welcome to Micropolis.", s = be(() => oe.messageIndex >= 0 ? Bs(oe.messageIndex) : r), o = be(() => oe.messageIndex >= 0 && oe.messageX >= 0);
    var l = D2();
    let u;
    var h = A(l), f = A(h), g = A(f, true);
    _(f);
    var v = E(f, 2);
    {
      var y = (x) => {
        var T = N2(), m = A(T);
        _(T), fe(() => X(m, `(${oe.messageX ?? ""}, ${oe.messageY ?? ""})`)), H(x, T);
      };
      Ie(v, (x) => {
        i(o) && x(y);
      });
    }
    _(h), _(l), fe(() => {
      u = Qe(l, 1, "message-bar svelte-zc36ri", null, u, {
        important: oe.messageImportant
      }), h.disabled = oe.messageIndex < 0, X(g, i(s));
    }), re("click", h, t), H(n, l), At();
  }
  un([
    "click"
  ]);
  const Td = [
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
  ], $2 = [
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
  ], Ed = (n) => Td[n - 1] ?? Td[0], ii = (n) => $2[n - 1] ?? String(n);
  var U2 = Z('<div class="zone-panel svelte-149p5rt" data-shake="" role="dialog"><div class="zone-header svelte-149p5rt"><span class="zone-title svelte-149p5rt"> </span> <span class="zone-tile svelte-149p5rt"> </span> <button type="button" class="zone-close svelte-149p5rt">Close</button></div> <dl class="zone-stats svelte-149p5rt"><div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Density</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Land value</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Crime</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Pollution</dt> <dd class="svelte-149p5rt"> </dd></div> <div class="stat svelte-149p5rt"><dt class="svelte-149p5rt">Growth</dt> <dd class="svelte-149p5rt"> </dd></div></dl></div>');
  function W2(n, e) {
    Et(e, true);
    const t = be(() => oe.zoneStatus);
    function r() {
      oe.clearZoneStatus();
    }
    var s = Hn(), o = wt(s);
    {
      var l = (u) => {
        var h = U2(), f = A(h), g = A(f), v = A(g, true);
        _(g);
        var y = E(g, 2), x = A(y);
        _(y);
        var T = E(y, 2);
        _(f);
        var m = E(f, 2), k = A(m), C = E(A(k), 2), S = A(C, true);
        _(C), _(k);
        var O = E(k, 2), M = E(A(O), 2), F = A(M, true);
        _(M), _(O);
        var L = E(O, 2), U = E(A(L), 2), D = A(U, true);
        _(U), _(L);
        var V = E(L, 2), le = E(A(V), 2), de = A(le, true);
        _(le), _(V);
        var ee = E(V, 2), me = E(A(ee), 2), ae = A(me, true);
        _(me), _(ee), _(m), _(h), fe((se, Se, Q, pe, xe, Ce, _e2) => {
          ce(h, "aria-label", `Zone query: ${se ?? ""}`), X(v, Se), X(x, `Tile ${i(t).x ?? ""}, ${i(t).y ?? ""}`), X(S, Q), X(F, pe), X(D, xe), X(de, Ce), X(ae, _e2);
        }, [
          () => Ed(i(t).tileCategory),
          () => Ed(i(t).tileCategory),
          () => ii(i(t).populationDensity),
          () => ii(i(t).landValue),
          () => ii(i(t).crimeRate),
          () => ii(i(t).pollution),
          () => ii(i(t).growthRate)
        ]), re("click", T, r), H(u, h);
      };
      Ie(o, (u) => {
        i(t).visible && Vt.activeToolId === "query" && u(l);
      });
    }
    H(n, s), At();
  }
  un([
    "click"
  ]);
  class z2 {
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
    deposit(e, t, r, s, o, l, u = 6) {
      const [h, f] = this.worldToLayer(e, t), g = Math.max(1, u / this.scale), v = g * g, y = Math.max(0, Math.floor(h - g)), x = Math.min(this.width - 1, Math.ceil(h + g)), T = Math.max(0, Math.floor(f - g)), m = Math.min(this.height - 1, Math.ceil(f + g));
      for (let k = T; k <= m; k++) for (let C = y; C <= x; C++) {
        const S = C - h, O = k - f;
        if (S * S + O * O > v) continue;
        const M = 1 - Math.sqrt(S * S + O * O) / g, F = (k * this.width + C) * 4, L = l * M;
        this.data[F] = Math.min(255, this.data[F] + r * L), this.data[F + 1] = Math.min(255, this.data[F + 1] + s * L), this.data[F + 2] = Math.min(255, this.data[F + 2] + o * L), this.data[F + 3] = Math.min(255, this.data[F + 3] + L * 255);
      }
    }
    depositHex(e, t, r, s, o) {
      const l = H2(r);
      this.deposit(e, t, l[0], l[1], l[2], s, o);
    }
    fillFromTileGrid(e, t, r, s, o = 16, l = 16) {
      const u = j2(e, t * r);
      for (let h = 0; h < this.height; h++) for (let f = 0; f < this.width; f++) {
        const g = (f + 0.5) * this.scale / o, v = (h + 0.5) * this.scale / l, y = Math.min(t - 1, Math.max(0, Math.floor(g))), x = Math.min(r - 1, Math.max(0, Math.floor(v))), T = e[x * t + y] ?? 0, m = u > 0 ? T / u : 0, [k, C, S, O] = s(m), M = (h * this.width + f) * 4;
        this.data[M] = k, this.data[M + 1] = C, this.data[M + 2] = S, this.data[M + 3] = O;
      }
    }
    smooth(e = 1) {
      for (let t = 0; t < e; t++) this.diffuse(1);
    }
    step() {
      this.diffuse(this.fade);
    }
    diffuse(e) {
      const { data: t, scratch: r, width: s, height: o, flow: l } = this;
      for (let u = 1; u < o - 1; u++) for (let h = 1; h < s - 1; h++) {
        const f = (u * s + h) * 4;
        for (let g = 0; g < 4; g++) {
          const v = f + g, y = (t[v - 4] + t[v + 4] + t[v - s * 4] + t[v + s * 4] + t[v]) / 5;
          r[v] = Math.min(255, y * l + t[v] * (1 - l) * e);
        }
      }
      t.set(r);
    }
    getCanvas() {
      return this.canvas || (this.canvas = document.createElement("canvas"), this.canvas.width = this.width, this.canvas.height = this.height, this.ctx = this.canvas.getContext("2d")), this.ctx && this.ctx.putImageData(this.createImageData(), 0, 0), this.canvas;
    }
    getPixelAlpha(e, t) {
      const r = Math.floor(e), s = Math.floor(t);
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
  function H2(n) {
    const e = n.replace("#", ""), t = parseInt(e.length === 3 ? e.split("").map((r) => r + r).join("") : e, 16);
    return [
      t >> 16 & 255,
      t >> 8 & 255,
      t & 255
    ];
  }
  function j2(n, e) {
    let t = 0;
    for (let r = 0; r < e; r++) {
      const s = n[r] ?? 0;
      s > t && (t = s);
    }
    return t;
  }
  const zs = /* @__PURE__ */ new Map();
  function V2(n, e, t, r) {
    let s = zs.get(n);
    return s || (s = {
      layer: new z2(n, {
        worldWidth: e,
        worldHeight: t,
        scale: 2,
        flow: (r == null ? void 0 : r.flow) ?? 0.4,
        fade: (r == null ? void 0 : r.fade) ?? 0.988
      }),
      blend: (r == null ? void 0 : r.blend) ?? "source-over",
      animate: r == null ? void 0 : r.animate
    }, zs.set(n, s)), s.layer;
  }
  function q2(n) {
    var _a2;
    return (_a2 = zs.get(n)) == null ? void 0 : _a2.layer;
  }
  function Y2(n, e, t, r = "source-over") {
    const s = e.getCanvas(), o = t.screenToWorldPixel([
      0,
      0
    ]), l = t.screenToWorldPixel([
      t.screenWidth,
      t.screenHeight
    ]), u = Math.max(0, Math.min(o[0], l[0])), h = Math.max(0, Math.min(o[1], l[1])), f = Math.min(e.worldWidth, Math.max(o[0], l[0])), g = Math.min(e.worldHeight, Math.max(o[1], l[1])), v = Math.floor(u / e.scale), y = Math.floor(h / e.scale), x = Math.max(1, Math.ceil((f - u) / e.scale)), T = Math.max(1, Math.ceil((g - h) / e.scale)), [m, k] = t.worldPixelToScreen([
      u,
      h
    ]), [C, S] = t.worldPixelToScreen([
      f,
      g
    ]), O = C - m, M = S - k;
    n.save(), n.globalCompositeOperation = r, n.drawImage(s, v, y, x, T, m, k, O, M), n.restore();
  }
  function G2() {
    for (const n of zs.values()) n.animate && n.layer.step();
  }
  function X2() {
    return [
      ...zs.keys()
    ];
  }
  function K2(n) {
    var _a2;
    return ((_a2 = zs.get(n)) == null ? void 0 : _a2.blend) ?? "source-over";
  }
  var J2 = Z('<canvas class="atmospheric-layer-canvas svelte-kh3ffg" aria-hidden="true"></canvas>');
  function Q2(n, e) {
    Et(e, true);
    let t = K(null);
    function r() {
      if (!i(t)) return;
      const l = i(t).getContext("2d");
      if (l) {
        l.clearRect(0, 0, i(t).width, i(t).height);
        for (const u of X2()) {
          const h = q2(u);
          h && Y2(l, h, e.viewport, K2(u));
        }
      }
    }
    mt(() => {
      e.viewport.panX, e.viewport.panY, e.viewport.zoom, e.viewport.screenWidth, e.viewport.screenHeight, r();
    }), mt(() => {
      i(t) && (i(t).width = e.viewport.screenWidth, i(t).height = e.viewport.screenHeight, r());
    });
    var s = {
      refresh: r
    }, o = J2();
    return hn(o, (l) => R(t, l), () => i(t)), H(n, o), At(s);
  }
  function Z2(n, e) {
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
    const s = [];
    for (let o = 0; o < r.length; o++) {
      const l = r[o];
      if (!l || l.frame === 0) continue;
      const u = Gy(e, l.type);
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
  const Ad = {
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
  }, eS = 6, tS = 2;
  function Ff(n, e, t, r) {
    const s = [];
    let o = e;
    const l = n.toUpperCase();
    for (const u of l) {
      const h = Ad[u] ?? Ad[" "];
      for (const f of h) {
        for (const [g, v] of f) s.push({
          x: o + g * r,
          y: t + v * r
        });
        if (s.length > 0) {
          const g = s[s.length - 1];
          s.push({
            x: g.x,
            y: g.y
          });
        }
      }
      o += (eS + tS) * r;
    }
    return s;
  }
  function Nf(n, e) {
    const t = [];
    for (let r = 0; r < n.length - 1; r++) {
      const s = n[r], o = n[r + 1], l = o.x - s.x, u = o.y - s.y, h = Math.hypot(l, u);
      if (h < 0.5) continue;
      const f = Math.atan2(u, l), g = Math.max(1, Math.ceil(h / e));
      for (let v = 0; v < g; v++) {
        const y = v / g;
        t.push({
          x: s.x + l * y,
          y: s.y + u * y,
          heading: f
        });
      }
    }
    if (n.length > 0) {
      const r = n[n.length - 1], s = t[t.length - 1];
      t.push({
        x: r.x,
        y: r.y,
        heading: (s == null ? void 0 : s.heading) ?? 0
      });
    }
    return t;
  }
  const nS = [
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
  ], rS = "skywriting-smoke", ho = 14, sS = 0.55, iS = 8, oS = 2;
  let Er = K(false), Ar = K(960), Mr = K(320), Rs = K(0), jc = K("#ff6688"), Hr = K(false), Wn = K(null);
  const Md = /* @__PURE__ */ new Set();
  function Df() {
    const n = oe.wasmModule, e = 16;
    return {
      w: ((n == null ? void 0 : n.WORLD_W) ?? 120) * e,
      h: ((n == null ? void 0 : n.WORLD_H) ?? 100) * e
    };
  }
  function aS() {
    const { w: n, h: e } = Df();
    return V2(rS, n, e, {
      animate: true
    });
  }
  function Pd(n, e, t) {
    aS().depositHex(n, e, t, sS, iS);
  }
  function Bf() {
    return R(Er, !i(Er)), i(Er) && R(Wn, null), i(Er);
  }
  function Cd() {
    return i(Er);
  }
  function lS(n) {
    if (!i(Er) || n.target instanceof HTMLInputElement || n.target instanceof HTMLTextAreaElement) return false;
    const e = n.key;
    return e === "ArrowLeft" ? (R(Ar, i(Ar) - ho), R(Rs, Math.PI, true), R(Hr, true), n.preventDefault(), true) : e === "ArrowRight" ? (R(Ar, i(Ar) + ho), R(Rs, 0), R(Hr, true), n.preventDefault(), true) : e === "ArrowUp" ? (R(Mr, i(Mr) - ho), R(Rs, -Math.PI / 2), R(Hr, true), n.preventDefault(), true) : e === "ArrowDown" ? (R(Mr, i(Mr) + ho), R(Rs, Math.PI / 2), R(Hr, true), n.preventDefault(), true) : e === " " ? (R(Hr, true), n.preventDefault(), true) : e.length === 1 && /[a-zA-Z0-9!?.\- ]/.test(e) ? (uS(e), n.preventDefault(), true) : false;
  }
  function cS(n) {
    return i(Er) ? n.key === " " ? (R(Hr, false), true) : [
      "ArrowLeft",
      "ArrowRight",
      "ArrowUp",
      "ArrowDown"
    ].includes(n.key) ? (R(Hr, false), true) : false : false;
  }
  function uS(n) {
    const t = Ff(n, i(Ar), i(Mr), 12), r = Nf(t, 4);
    r.length !== 0 && R(Wn, {
      text: n,
      color: i(jc),
      path: r,
      index: 0
    }, true);
  }
  function $f(n, e = {}) {
    const { w: t, h: r } = Df(), s = e.pixelScale ?? 12, o = Ff(n, e.centerWorldX ?? t * 0.15, e.centerWorldY ?? r * 0.2, s), l = Nf(o, 4);
    l.length !== 0 && (R(Ar, l[0].x, true), R(Mr, l[0].y, true), R(Wn, {
      text: n,
      color: e.color ?? i(jc),
      path: l,
      index: 0
    }, true), Uf());
  }
  function dS() {
    if (G2(), i(Er) && i(Hr) && Pd(i(Ar), i(Mr), i(jc)), i(Wn)) {
      for (let n = 0; n < oS && i(Wn).index < i(Wn).path.length; n++) {
        const e = i(Wn).path[i(Wn).index];
        i(Wn).index += 1, R(Ar, e.x, true), R(Mr, e.y, true), R(Rs, e.heading, true), Pd(e.x, e.y, i(Wn).color);
      }
      i(Wn).index >= i(Wn).path.length && R(Wn, null);
    }
    Uf();
  }
  function Uf() {
    const n = [];
    (i(Er) || i(Wn)) && n.push({
      id: "skywriting-airplane",
      source: "plugin",
      manifestId: "airplane",
      packId: "classic",
      frame: 2,
      worldX: i(Ar),
      worldY: i(Mr),
      heading: i(Rs),
      zIndex: 100
    }), Dg(n);
  }
  function hS() {
    const n = oe.cityPop;
    for (const e of nS) n >= e.pop && !Md.has(e.pop) && (Md.add(e.pop), $f(e.message, {
      color: e.color
    }));
  }
  var fS = Z("<!> <!>", 1), pS = Z('<div class="software-sprite-layer svelte-ulsoaj" aria-hidden="true"><!></div>');
  function mS(n, e) {
    Et(e, true);
    let t = Lt(e, "simulator", 3, null), r = Lt(e, "draw", 3, true), s = K(null);
    const o = be(xi), l = be(() => e.getViewport() ?? null);
    function u() {
      var _a2, _b2;
      const x = ((_a2 = t()) == null ? void 0 : _a2.micropolis) ?? null;
      x && Ng(Z2(x, "classic")), hS(), dS(), (_b2 = i(s)) == null ? void 0 : _b2.refresh();
    }
    function h(x) {
      if (x.key === "`" || x.key === "F9") {
        const T = Bf();
        console.info(`Skywriting pilot: ${T ? "ON" : "OFF"} (arrows + space = smoke, type letters to paint)`), x.preventDefault();
        return;
      }
      Cd() && lS(x);
    }
    function f(x) {
      Cd() && cS(x);
    }
    mt(() => {
      oe.cityPop, oe.mapRevision, u();
    }), mt(() => {
      if (typeof requestAnimationFrame > "u") return;
      let x = 0;
      const T = () => {
        u(), x = requestAnimationFrame(T);
      };
      return x = requestAnimationFrame(T), () => cancelAnimationFrame(x);
    });
    var g = pS();
    En("keydown", Yr, h), En("keyup", Yr, f);
    var v = A(g);
    {
      var y = (x) => {
        var T = fS(), m = wt(T);
        hn(Q2(m, {
          get viewport() {
            return i(l);
          }
        }), (S) => R(s, S, true), () => i(s));
        var k = E(m, 2);
        {
          var C = (S) => {
            var O = Hn(), M = wt(O);
            Ze(M, 17, () => i(o), (F) => F.id, (F, L) => {
              If(F, {
                get instance() {
                  return i(L);
                },
                get viewport() {
                  return i(l);
                }
              });
            }), H(S, O);
          };
          Ie(k, (S) => {
            r() && S(C);
          });
        }
        H(x, T);
      };
      Ie(v, (x) => {
        i(l) && x(y);
      });
    }
    _(g), H(n, g), At();
  }
  var gS = Z("<div></div>"), vS = Z('<div class="cursor-label svelte-fhhs4o"> </div>'), yS = Z('<div class="cursor-avatar svelte-fhhs4o" aria-hidden="true"></div>'), bS = Z("<!> <!> <!>", 1), wS = Z('<div class="cursor-layer-root" aria-hidden="true"></div>'), _S = Z('<div class="cursor-layer-dev svelte-fhhs4o" aria-hidden="true"></div>'), kS = Z("<!> <!>", 1);
  function SS(n, e) {
    Et(e, true);
    let t = Lt(e, "backend", 3, "dom"), r = Lt(e, "presences", 19, () => []), s = Lt(e, "dev", 3, false), o = Lt(e, "domFrameRects", 19, () => ({}));
    const l = be(() => t() === "webgpu" || t() === "both"), u = be(() => t() === "dom" || t() === "svg" || t() === "both");
    mt(() => {
      i(l) && e.sink && e.sink.setPresences(r());
    });
    const h = qt(ag()), f = be(() => r().filter((F) => {
      var _a2;
      return F.visible ? (((_a2 = F.representations.dom) == null ? void 0 : _a2.length) ?? 0) > 0 ? true : i(u) && F.anchorSpace === "world-tile" : false;
    }));
    function g(F) {
      var _a2;
      const L = F.playerId, U = [];
      return F.anchorSpace === "world-tile" && U.push(`editing-tool-cursor/${L}/inner/bounds`, `editing-tool-cursor/${L}/outer/bounds`), (F.anchorSpace === "screen" || ((_a2 = F.avatar) == null ? void 0 : _a2.attachTo) === "pointer") && U.push(`pointer-cursors/${L}/hotspot/point`), F.avatar && U.push(`player-avatars/${L}/icon/bounds`), U;
    }
    function v() {
      return [
        ...new Set(r().flatMap((F) => g(F)))
      ];
    }
    function y(F) {
      return F.representations.dom ?? [];
    }
    function x() {
      const F = {};
      for (const L of r()) L.visible && (L.anchorSpace === "world-tile" && L.tile && (F[`editing-tool-cursor/${L.playerId}`] = {
        toolId: L.toolId,
        tileX: L.tile.x,
        tileY: L.tile.y,
        tw: L.tile.w ?? 1,
        th: L.tile.h ?? 1,
        styleId: L.styleId,
        rimPolicy: L.rimPolicy ?? (L.local ? "fat" : "thin")
      }), L.anchorSpace === "world-pixel" && L.worldPx && (F[`world-strokes/${L.playerId}`] = {
        toolId: L.toolId,
        x: L.worldPx.x,
        y: L.worldPx.y,
        stroke: L.stroke
      }), L.screen && (F[`pointer-cursors/${L.playerId}`] = {
        x: L.screen.x,
        y: L.screen.y,
        visible: L.visible
      }), L.avatar && (F[`player-avatars/${L.playerId}`] = {
        spriteId: L.avatar.spriteId,
        attachTo: L.avatar.attachTo
      }));
      return F;
    }
    function T() {
      if (!i(l) || !e.stage) return;
      const F = x();
      Object.keys(F).length > 0 && e.stage.measureWrite({
        op: "write",
        schema_version: 1,
        patches: F
      }), e.stage.render();
      const L = v();
      if (L.length > 0) {
        const U = e.stage.measurePatch(L, h.frame);
        og(h, U);
      }
    }
    function m(F) {
      return h.values[F];
    }
    mt(() => {
      r(), e.localPointer, T();
    });
    var k = kS(), C = wt(k);
    {
      var S = (F) => {
        var L = wS();
        Ze(L, 21, () => i(f), (U) => U.playerId, (U, D) => {
          var V = bS(), le = wt(V);
          {
            var de = (xe) => {
              const Ce = be(() => o()[i(D).playerId]), _e2 = be(() => m(`editing-tool-cursor/${i(D).playerId}/outer/bounds`));
              var q = Hn(), he = wt(q);
              {
                var Ee = (Pe) => {
                  const ue = be(() => i(Ce) ?? i(_e2).bounds);
                  var $e = gS();
                  let Ge;
                  fe(() => {
                    Ge = Qe($e, 1, "cursor-tool-frame svelte-fhhs4o", null, Ge, {
                      local: i(D).local
                    }), Ut($e, `left:${i(ue).x ?? ""}px; top:${i(ue).y ?? ""}px; width:${i(ue).w ?? ""}px; height:${i(ue).h ?? ""}px;`);
                  }), H(Pe, $e);
                };
                Ie(he, (Pe) => {
                  var _a2;
                  (i(Ce) || ((_a2 = i(_e2)) == null ? void 0 : _a2.bounds)) && Pe(Ee);
                });
              }
              H(xe, q);
            }, ee = be(() => y(i(D)).includes("label") || y(i(D)).length === 0 && i(D).anchorSpace === "world-tile");
            Ie(le, (xe) => {
              i(ee) && xe(de);
            });
          }
          var me = E(le, 2);
          {
            var ae = (xe) => {
              const Ce = be(() => m(`editing-tool-cursor/${i(D).playerId}/outer/bounds`));
              var _e2 = Hn(), q = wt(_e2);
              {
                var he = (Ee) => {
                  var Pe = vS(), ue = A(Pe, true);
                  _(Pe), fe(() => {
                    Ut(Pe, `left:${i(Ce).bounds.x ?? ""}px; top:${i(Ce).bounds.y + i(Ce).bounds.h}px;`), X(ue, i(D).toolId);
                  }), H(Ee, Pe);
                };
                Ie(q, (Ee) => {
                  var _a2;
                  ((_a2 = i(Ce)) == null ? void 0 : _a2.bounds) && Ee(he);
                });
              }
              H(xe, _e2);
            }, se = be(() => y(i(D)).includes("label"));
            Ie(me, (xe) => {
              i(se) && xe(ae);
            });
          }
          var Se = E(me, 2);
          {
            var Q = (xe) => {
              const Ce = be(() => m(`player-avatars/${i(D).playerId}/icon/bounds`));
              var _e2 = Hn(), q = wt(_e2);
              {
                var he = (Ee) => {
                  var Pe = yS();
                  fe(() => Ut(Pe, `left:${i(Ce).bounds.x ?? ""}px; top:${i(Ce).bounds.y ?? ""}px; width:${i(Ce).bounds.w ?? ""}px; height:${i(Ce).bounds.h ?? ""}px;`)), H(Ee, Pe);
                };
                Ie(q, (Ee) => {
                  var _a2;
                  ((_a2 = i(Ce)) == null ? void 0 : _a2.bounds) && Ee(he);
                });
              }
              H(xe, _e2);
            }, pe = be(() => y(i(D)).includes("avatar") && i(D).avatar);
            Ie(Se, (xe) => {
              i(pe) && xe(Q);
            });
          }
          H(U, V);
        }), _(L), H(F, L);
      };
      Ie(C, (F) => {
        i(u) && F(S);
      });
    }
    var O = E(C, 2);
    {
      var M = (F) => {
        var L = _S();
        fe(() => Ut(L, `left:${e.localPointer.x ?? ""}px; top:${e.localPointer.y ?? ""}px;`)), H(F, L);
      };
      Ie(O, (F) => {
        s() && e.localPointer && !e.stage && F(M);
      });
    }
    H(n, k), At();
  }
  const nc = "SNAPSHOT.yml", rc = "programs/micropolis/city.mop", Wf = "programs/micropolis/city.yml", Rd = new TextEncoder(), Ld = new TextDecoder();
  function xS(n, e, t, r = {}, s = "micropolis") {
    const o = {
      format: "snapshot",
      version: 1,
      id: s,
      requires: {
        program: "micropolis"
      },
      cycles: t
    }, l = {
      name: e.cityName,
      ...r
    };
    return {
      cycles: t,
      files: [
        [
          nc,
          Rd.encode(Zl(o))
        ],
        [
          rc,
          bo(n, e)
        ],
        [
          Wf,
          Rd.encode(Zl(l))
        ]
      ]
    };
  }
  function TS(n, e, t) {
    var _a2;
    const r = (f) => {
      var _a3;
      return (_a3 = t.find(([g]) => g === f)) == null ? void 0 : _a3[1];
    }, s = r(nc);
    if (!s) throw new Error(`a snapshot has ${nc}`);
    const o = Fs(Ld.decode(s));
    if ((o == null ? void 0 : o.format) !== "snapshot" || o.version !== 1 || ((_a2 = o.requires) == null ? void 0 : _a2.program) !== "micropolis") throw new Error("not a Micropolis snapshot");
    const l = r(rc);
    if (!l) throw new Error(`the snapshot has no ${rc}`);
    if (!ql(n, e, l)) throw new Error("the engine could not load the snapshot's city");
    const u = r(Wf), h = u ? Fs(Ld.decode(u)) : {};
    return h.name && e.setCityName(h.name), {
      header: o,
      sidecar: h
    };
  }
  function ES(n, e, t, r) {
    const s = {
      take() {
        const o = r.get();
        return xS(n.micropolisengine, n.micropolis, n.ticks, {
          ...o ? {
            view: o
          } : {},
          tool: r.tool(),
          speed: n.speed.id,
          paused: n.paused,
          ...AS()
        });
      },
      put(o) {
        const l = o instanceof Map ? [
          ...o
        ] : o, { header: u, sidecar: h } = TS(n.micropolisengine, n.micropolis, l);
        return n.ticks = u.cycles, h.view && r.set(h.view), h.speed && n.setSpeed(Hs(h.speed)), h.ui && Rf({
          ui: h.ui
        }), n.syncMapViews(), n.render(), h;
      },
      commands: e,
      log: t,
      ticks: () => n.ticks,
      onMessage(o) {
        return oe.onCityMessage((l) => o({
          ...l,
          month: l.month + 1,
          text: Bs(l.index)
        }));
      },
      stats() {
        const o = n.micropolis;
        return {
          name: String(o.cityName),
          ticks: n.ticks,
          year: Number(o.cityYear),
          month: Number(o.cityMonth) + 1,
          funds: Number(o.totalFunds),
          population: Number(o.cityPop),
          score: Number(o.cityScore),
          tax: Number(o.cityTax),
          paused: n.paused
        };
      },
      restart(o) {
        n.setPaused(true);
        const l = n.micropolis;
        l.seedRandom(o), l.loadCity(n.cityFileName), l.seedRandom(o), l.speedCycle = 0, l.simLoops = 0, n.ticks = 0, n.syncMapViews(), n.drawViews();
      },
      step(o) {
        var _a2;
        const l = n.micropolis, u = l.simPaused;
        l.simPaused = false, l.setSpeed(n.speed.engineSpeed), l.setPasses(n.speed.passes);
        for (let h = 0; h < o; h++) n.ticks % (((_a2 = n.speed) == null ? void 0 : _a2.every) ?? 1) === 0 && l.simTick(), n.ticks += 1, l.animateTiles();
        l.simPaused = u, n.syncMapViews(), n.drawViews();
      }
    };
    return globalThis.micropolisPort = s, PS(s), s;
  }
  function AS() {
    const { ui: n, messages: e } = tc("", "snapshot");
    return {
      ui: n,
      messages: e
    };
  }
  function MS(n) {
    try {
      const { hostname: e, protocol: t } = new URL(n);
      return e === "localhost" || e === "127.0.0.1" ? true : t === "https:" && (e === "hyperties.org" || e.endsWith(".hyperties.org"));
    } catch {
      return false;
    }
  }
  let Id = false, Od = false;
  function PS(n) {
    typeof window > "u" || Id || (Id = true, window.addEventListener("message", async (e) => {
      const t = e.data;
      if (!t || t.micropolis !== "call" || !MS(e.origin) || !e.source) return;
      const r = (s) => e.source.postMessage({
        micropolis: "reply",
        id: t.id,
        ...s
      }, e.origin);
      !Od && e.source === window.parent && (Od = true, n.onMessage((s) => window.parent.postMessage({
        micropolis: "event",
        kind: "message",
        message: s
      }, e.origin)));
      try {
        const s = Array.isArray(t.args) ? t.args : [];
        let o;
        if (t.method === "take") o = n.take();
        else if (t.method === "put") o = n.put(s[0]);
        else if (t.method === "ticks") o = n.ticks();
        else if (t.method === "stats") o = n.stats();
        else if (t.method === "restart") o = n.restart(Number(s[0] ?? 1));
        else if (t.method === "step") o = n.step(Number(s[0] ?? 1));
        else if (t.method === "dispatch") o = await n.commands.dispatch(String(s[0]), {
          source: "panel",
          ...s[1] ?? {}
        });
        else throw new Error(`no such call: ${t.method}`);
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
  var CS = Z('<div class="view-container svelte-1cyu9st" role="application" aria-label="Micropolis"><!> <div class="play-main svelte-1cyu9st"><div class="map-stack svelte-1cyu9st"><!> <!> <!> <!> <!> <!> <!></div> <!></div> <!> <!> <!></div>');
  VS = function(n, e) {
    Et(e, true);
    let t = null, r = K(null), s = null, o = K(false);
    const l = f0();
    let u = K(null), h = K(false);
    mt(() => {
      const ue = () => R(h, !!document.pointerLockElement);
      return document.addEventListener("pointerlockchange", ue), () => document.removeEventListener("pointerlockchange", ue);
    });
    const f = be(() => {
      var _a2;
      return Vr.open > 0 && (((_a2 = i(r)) == null ? void 0 : _a2.drawsPointer()) ?? false);
    });
    mt(() => {
      if (i(u)) return zo();
    }), mt(() => {
      var _a2;
      (_a2 = i(r)) == null ? void 0 : _a2.liftPointer(i(f)), document.body.classList.toggle("pointer-lifted", i(f));
    });
    function g(ue, $e) {
      R(u, {
        x: ue,
        y: $e
      }, true);
    }
    Yu(g);
    function v(ue, $e) {
      Fo(), typeof ($e == null ? void 0 : $e.action) == "string" && Vt.setActiveTool($e.action), R(u, null);
    }
    function y() {
      No(), R(u, null);
    }
    function x(ue) {
      const $e = ue.target;
      if (!$e || $e.tagName === "CANVAS" || $e.isContentEditable || $e.tagName === "TEXTAREA" || $e.tagName === "SELECT") return true;
      if ($e.tagName === "INPUT") {
        const Ge = $e.type;
        if (![
          "range",
          "checkbox",
          "radio",
          "button",
          "submit",
          "reset"
        ].includes(Ge) || Ge === "range" && /^(Arrow|Page|Home|End)/.test(ue.key)) return true;
      }
      return !!((ue.key === " " || ue.key === "Enter") && $e.closest('input, button, [role="button"], a'));
    }
    function T(ue) {
      var _a2;
      ue.defaultPrevented || x(ue) || !ll() || ((_a2 = i(r)) == null ? void 0 : _a2.onkeydown(ue));
    }
    function m(ue) {
      var _a2, _b2;
      ((_a2 = ue.target) == null ? void 0 : _a2.tagName) === "CANVAS" || !ll() || ((_b2 = i(r)) == null ? void 0 : _b2.onkeyup(ue));
    }
    mt(() => jb((ue) => {
      oe.shakeFor(ue), ue <= 0 && Tv();
    })), mt(() => Hb(xv)), mt(() => oe.onCityReplaced(() => Nb(oe.simulator)));
    let k = K(null);
    mt(() => {
      const ue = oe.quake;
      if (!(!ue.strength || !i(k))) return Pb(i(k), ue.strength, ue.at);
    });
    function C(ue) {
      var _a2;
      ((_a2 = ue.target) == null ? void 0 : _a2.closest('input:not([type=range]):not([type=checkbox]):not([type=radio]), textarea, [contenteditable="true"]')) || ue.preventDefault();
    }
    function S() {
      var _a2;
      return ((_a2 = i(r)) == null ? void 0 : _a2.getMapViewport()) ?? null;
    }
    const O = "local", M = be(() => {
      Vt.toolRevision, Vt.hoverRevision;
      const ue = Vt.hoverTile, $e = Vt.activeToolId;
      if (!ue) return [];
      const Ge = Io(ue[0], ue[1], $e);
      return [
        {
          playerId: O,
          local: true,
          toolId: $e,
          anchorSpace: "world-tile",
          visible: true,
          tile: Ge,
          rimPolicy: "fat",
          representations: {
            dom: []
          }
        }
      ];
    }), F = be(() => {
      var _a2, _b2;
      oe.mapCameraRevision, Vt.toolRevision, Vt.hoverRevision;
      const ue = Vt.hoverTile, $e = Vt.activeToolId, Ge = (_b2 = (_a2 = i(r)) == null ? void 0 : _a2.getMapViewport) == null ? void 0 : _b2.call(_a2);
      if (!ue || !Ge || Ge.screenWidth <= 0 || Ge.screenHeight <= 0) return {};
      const Ye = Io(ue[0], ue[1], $e), ne = Vg(Ge, Ye.x, Ye.y, Ye.w, Ye.h);
      return ne.w <= 0 || ne.h <= 0 ? {} : {
        [O]: ne
      };
    });
    let L = null, U = null;
    Lr(async () => {
      var _a2;
      if (console.log("MicropolisView: onMount: initializing micropolisengine..."), L = yv(), U = Mw(), s = () => {
        var _a3, _b2;
        (_b2 = (_a3 = i(r)) == null ? void 0 : _a3.render) == null ? void 0 : _b2.call(_a3);
      }, t = await Vm(oe.engineCallback, s), oe.attach(t), t.setPaused(true), t.syncMapViews(), await i(r).initialize(t), R(o, ((_a2 = i(r)) == null ? void 0 : _a2.drawsOverlays()) ?? false, true), ES(t, tn, pb, {
        get: () => {
          var _a3;
          return ((_a3 = i(r)) == null ? void 0 : _a3.getView()) ?? null;
        },
        set: (ue) => {
          var _a3;
          return (_a3 = i(r)) == null ? void 0 : _a3.setView(ue);
        },
        tool: () => Vt.activeToolId
      }), t.setPaused(false), console.log("MicropolisView: onMount:", "micropolisSimulator:", t), typeof window < "u") {
        const ue = window;
        ue.micropolisSkywrite = $f, ue.micropolisSkyPilot = Bf;
      }
    }), sc(() => {
      console.log("MicropolisView: onDestroy"), L == null ? void 0 : L(), U == null ? void 0 : U(), oe.registerMapPan(null), oe.registerMapCamera(null), Yu(null), oe.registerEarthquake(null), oe.detach(), qm(s || void 0);
    });
    var D = CS();
    En("keydown", Yr, T), En("keyup", Yr, m);
    var V = A(D);
    F2(V, {});
    var le = E(V, 2), de = A(le), ee = A(de);
    hn(iw(ee, {
      onpie: g
    }), (ue) => R(r, ue, true), () => i(r));
    var me = E(ee, 2);
    {
      let ue = be(() => !i(o));
      mS(me, {
        getViewport: S,
        get simulator() {
          return t;
        },
        get draw() {
          return i(ue);
        }
      });
    }
    var ae = E(me, 2);
    {
      var se = (ue) => {
        SS(ue, {
          backend: "dom",
          get presences() {
            return i(M);
          },
          get domFrameRects() {
            return i(F);
          }
        });
      };
      Ie(ae, (ue) => {
        i(o) || ue(se);
      });
    }
    var Se = E(ae, 2);
    Iw(Se, {});
    var Q = E(Se, 2);
    W2(Q, {});
    var pe = E(Q, 2);
    Bw(pe, {});
    var xe = E(pe, 2);
    {
      var Ce = (ue) => {
        Wo(ue, {
          get pie() {
            return l;
          },
          get at() {
            return i(u);
          },
          pressed: true,
          get lock() {
            return Ho;
          },
          onchoose: v,
          oncancel: y,
          onhighlight: ($e, Ge) => Oo(Ge)
        });
      };
      Ie(xe, (ue) => {
        i(u) && ue(Ce);
      });
    }
    _(de);
    var _e2 = E(de, 2);
    B2(_e2, {}), _(le);
    var q = E(le, 2);
    M2(q, {});
    var he = E(q, 2);
    m0(he, {});
    var Ee = E(he, 2);
    {
      var Pe = (ue) => {
        {
          let $e = be(() => ({
            x: Vr.x,
            y: Vr.y
          }));
          h0(ue, {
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
              return i($e);
            }
          });
        }
      };
      Ie(Ee, (ue) => {
        i(f) && !i(h) && ue(Pe);
      });
    }
    _(D), hn(D, (ue) => R(k, ue), () => i(k)), En("dragstart", D, (ue) => ue.preventDefault()), re("contextmenu", D, C), H(n, D), At();
  };
  un([
    "contextmenu"
  ]);
})();
export {
  VS as M,
  __tla
};
